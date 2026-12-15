// Easy Medical Services office server (Cloud Run).
// Mailbox between the Office page and Musa: minutes, decisions, replies.
// Protected by a shared secret header x-office-secret.
// Storage: Firestore (persistent) via REST + Cloud Run metadata token.
// Falls back to in-memory only if Firestore is unreachable, and /health
// reports which storage is live so a silent fallback is visible.
import { createServer } from 'node:http';
const secret = process.env.OFFICE_SECRET || '';
const project = process.env.GOOGLE_CLOUD_PROJECT || process.env.GCLOUD_PROJECT || 'disciplined-3e309';
let inbox = [];   // fallback only
let replies = []; // fallback only
let storageMode = 'unknown';

async function token() {
  const r = await fetch('http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token', { headers: { 'Metadata-Flavor': 'Google' }, signal: AbortSignal.timeout(3000) });
  if (!r.ok) throw new Error('metadata token ' + r.status);
  return (await r.json()).access_token;
}
const fsBase = `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents`;
async function fsFetch(path, opts = {}) {
  const t = await token();
  const r = await fetch(fsBase + path, { ...opts, headers: { authorization: 'Bearer ' + t, 'content-type': 'application/json', ...(opts.headers || {}) }, signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error('firestore ' + r.status + ' ' + (await r.text()).slice(0, 200));
  return r.json();
}
const coll = name => name === 'inbox' ? 'office_inbox' : 'office_replies';
async function list(name) {
  const q = { structuredQuery: { from: [{ collectionId: coll(name) }], orderBy: [{ field: { fieldPath: 'at' }, direction: 'ASCENDING' }], limit: 500 } };
  const rows = await fsFetch(':runQuery', { method: 'POST', body: JSON.stringify(q) });
  return rows.filter(r => r.document).map(r => JSON.parse(r.document.fields.payload.stringValue));
}
async function add(name, msg) {
  await fsFetch('/' + coll(name), { method: 'POST', body: JSON.stringify({ fields: {
    at: { stringValue: msg.at },
    text: { stringValue: String(msg.text || '') },
    payload: { stringValue: JSON.stringify(msg) },
  } }) });
}
async function remove(name, at, text) {
  const q = { structuredQuery: { from: [{ collectionId: coll(name) }], where: { compositeFilter: { op: 'AND', filters: [
    { fieldFilter: { field: { fieldPath: 'at' }, op: 'EQUAL', value: { stringValue: at } } },
    { fieldFilter: { field: { fieldPath: 'text' }, op: 'EQUAL', value: { stringValue: String(text || '') } } },
  ] } }, limit: 1 } };
  const rows = await fsFetch(':runQuery', { method: 'POST', body: JSON.stringify(q) });
  const doc = rows.find(r => r.document)?.document;
  if (!doc) return false;
  await fsFetch('/' + doc.name.split('/documents/')[1], { method: 'DELETE' });
  return true;
}
async function withStore(name, fn, fallback) {
  try { const out = await fn(); storageMode = 'firestore'; return out; }
  catch (e) { storageMode = 'memory-fallback'; console.error('firestore error:', e.message); return fallback(); }
}

const send = (res, code, obj) => { res.writeHead(code, {'content-type':'application/json','access-control-allow-origin':'*','access-control-allow-headers':'content-type,x-office-secret','access-control-allow-methods':'GET,POST,DELETE,OPTIONS'}); res.end(JSON.stringify(obj)); };
createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (req.url === '/health') return send(res, 200, { ok: true, service: 'easy-office', storage: storageMode, project });
  if (req.url === '/signal') {
    const items = await withStore('inbox', () => list('inbox'), () => inbox);
    const reps = await withStore('replies', () => list('replies'), () => replies);
    const all = [...items, ...reps].map(m => m.at).filter(Boolean).sort();
    return send(res, 200, { inbox: items.length, replies: reps.length, latest: all.length ? all[all.length-1] : null });
  }
  if (!secret || req.headers['x-office-secret'] !== secret) return send(res, 401, { error: 'unauthorized' });
  let body = '';
  for await (const chunk of req) body += chunk;
  const data = body ? JSON.parse(body) : {};
  if (req.method === 'POST' && (req.url === '/inbox' || req.url === '/replies')) {
    const name = req.url.slice(1);
    const msg = { at: new Date().toISOString(), ...data };
    const saved = await withStore(name, async () => { await add(name, msg); return (await list(name)).length; },
      () => { (name === 'inbox' ? inbox : replies).push(msg); return (name === 'inbox' ? inbox : replies).length; });
    return send(res, 200, { saved, storage: storageMode });
  }
  if (req.method === 'GET' && (req.url === '/inbox' || req.url === '/replies')) {
    const name = req.url.slice(1);
    const items = await withStore(name, () => list(name), () => name === 'inbox' ? inbox : replies);
    return send(res, 200, { [name]: items, storage: storageMode });
  }
  if (req.method === 'DELETE' && (req.url === '/replies' || req.url === '/inbox')) {
    const name = req.url.slice(1);
    const deleted = await withStore(name, () => remove(name, data.at, data.text), () => {
      const arr = name === 'inbox' ? inbox : replies;
      const idx = arr.findIndex(m => m.at === data.at && String(m.text || '') === String(data.text || ''));
      if (idx >= 0) arr.splice(idx, 1);
      return idx >= 0;
    });
    return send(res, 200, { deleted, storage: storageMode });
  }
  // Cloud Scheduler heartbeat: proves background wake-ups reach the server
  // and records them persistently. Real scheduled agent work builds on this.
  if (req.method === 'POST' && req.url === '/scheduled/heartbeat') {
    const msg = { at: new Date().toISOString(), from: 'scheduler', text: 'heartbeat' };
    await withStore('inbox', () => add('inbox', msg), () => inbox.push(msg));
    return send(res, 200, { ok: true, storage: storageMode });
  }
  return send(res, 404, { error: 'not found' });
}).listen(process.env.PORT || 8080);
