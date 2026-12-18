// Easy Medical Services office server (Cloud Run).
// Mailbox between the Office page and Musa: minutes, decisions, replies.
// Protected by a shared secret header x-office-secret.
// Storage: Firestore (persistent) via REST + Cloud Run metadata token.
//
// Fixed 2026-12-18 (diagnosis in docs/office-server-fix.md). Four faults, all
// of them able to make a message the board said it saved disappear:
//   1. the body was decoded chunk by chunk (`body += chunk`), so any Arabic
//      letter straddling a TCP chunk became U+FFFD (the "mangled" report);
//   2. JSON.parse on the body was not guarded, so one malformed request threw
//      an unhandled rejection and killed the whole instance (Node 20+);
//   3. withStore() turned any Firestore error into an in-memory write with a
//      200 answer, and into an EMPTY list on read: the message looked saved,
//      lived in one instance's RAM, and vanished at scale-to-zero; the board
//      looked wiped whenever Firestore hiccuped;
//   4. list() asked for the OLDEST 500 documents (orderBy at ASCENDING,
//      limit 500), so past 500 messages every new one became invisible.
// This file keeps the same HTTP contract and the same Firestore collections.
import { createServer as createHttpServer } from 'node:http';
import { pathToFileURL } from 'node:url';

const PAGE = 500;                      // documents per read
const MAX_BODY = 1024 * 1024;          // Firestore's document limit is 1 MiB
const coll = (name) => (name === 'inbox' ? 'office_inbox' : 'office_replies');

class BodyTooLarge extends Error {}

async function readBody(req, limit = MAX_BODY) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new BodyTooLarge('body over ' + limit + ' bytes');
    chunks.push(chunk);
  }
  // Decode ONCE, as bytes. Decoding per chunk breaks a multi-byte character
  // that straddles a chunk boundary.
  return Buffer.concat(chunks).toString('utf8');
}

function parseJson(body) {
  if (!body) return {};
  const value = JSON.parse(body);
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('body must be a JSON object');
  }
  return value;
}

// Firestore orders strings by code point; keep every `at` in one ISO form so
// ordering stays true even if a client sends an offset or a number.
function normalizeAt(value) {
  if (typeof value === 'string' && value && !Number.isNaN(Date.parse(value))) {
    return new Date(value).toISOString();
  }
  if (typeof value === 'number' && Number.isFinite(value)) return new Date(value).toISOString();
  return new Date().toISOString();
}

export function firestoreStore({ project, fetchImpl = fetch }) {
  const fsBase = `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents`;
  let cached = { token: null, expiresAt: 0 };
  let last = { ok: null, at: null, error: null };

  async function token() {
    if (cached.token && Date.now() < cached.expiresAt - 60_000) return cached.token;
    const r = await fetchImpl('http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token',
      { headers: { 'Metadata-Flavor': 'Google' }, signal: AbortSignal.timeout(3000) });
    if (!r.ok) throw new Error('metadata token ' + r.status);
    const j = await r.json();
    cached = { token: j.access_token, expiresAt: Date.now() + (Number(j.expires_in || 3000) * 1000) };
    return cached.token;
  }

  async function fsFetch(path, opts = {}) {
    try {
      const t = await token();
      const r = await fetchImpl(fsBase + path, {
        ...opts,
        headers: { authorization: 'Bearer ' + t, 'content-type': 'application/json', ...(opts.headers || {}) },
        signal: AbortSignal.timeout(8000),
      });
      if (!r.ok) throw new Error('firestore ' + r.status + ' ' + (await r.text()).slice(0, 300));
      last = { ok: true, at: new Date().toISOString(), error: null };
      return r.json();
    } catch (e) {
      last = { ok: false, at: new Date().toISOString(), error: e.message };
      throw e;
    }
  }

  return {
    name: 'firestore',
    status: () => ({ storage: 'firestore', last: last }),
    async list(name) {
      // Newest page first, then reversed: the newest message is always in the
      // window. Asking ASC + limit returned the OLDEST 500 and hid everything
      // posted after that.
      const q = {
        structuredQuery: {
          from: [{ collectionId: coll(name) }],
          orderBy: [{ field: { fieldPath: 'at' }, direction: 'DESCENDING' }],
          limit: PAGE,
        },
      };
      const rows = await fsFetch(':runQuery', { method: 'POST', body: JSON.stringify(q) });
      const docs = rows.filter((r) => r.document);
      const items = [];
      for (const r of docs) {
        const payload = r.document.fields?.payload?.stringValue;
        if (!payload) continue;                     // one unreadable document
        try {
          // _id is the Firestore document id, added on read only: a delete by
          // id works for every message, while a delete by text cannot match a
          // message over 1,500 bytes (Firestore does not index long strings).
          items.push({ ...JSON.parse(payload), _id: r.document.name.split('/').pop() });
        } catch { /* must not empty the board */ }
      }
      return { items: items.reverse(), truncated: docs.length >= PAGE };
    },
    async add(name, msg) {
      await fsFetch('/' + coll(name), {
        method: 'POST',
        body: JSON.stringify({
          fields: {
            at: { stringValue: msg.at },
            text: { stringValue: String(msg.text ?? '') },
            payload: { stringValue: JSON.stringify(msg) },
          },
        }),
      });
    },
    async remove(name, { id, at, text }) {
      if (id) {
        await fsFetch('/' + coll(name) + '/' + encodeURIComponent(id), { method: 'DELETE' });
        return true;
      }
      const q = {
        structuredQuery: {
          from: [{ collectionId: coll(name) }],
          where: {
            compositeFilter: {
              op: 'AND',
              filters: [
                { fieldFilter: { field: { fieldPath: 'at' }, op: 'EQUAL', value: { stringValue: at } } },
                { fieldFilter: { field: { fieldPath: 'text' }, op: 'EQUAL', value: { stringValue: text } } },
              ],
            },
          },
          limit: 1,
        },
      };
      const rows = await fsFetch(':runQuery', { method: 'POST', body: JSON.stringify(q) });
      const doc = rows.find((r) => r.document)?.document;
      if (!doc) return false;
      await fsFetch('/' + doc.name.split('/documents/')[1], { method: 'DELETE' });
      return true;
    },
  };
}

export function createOfficeServer({ secret, store, project }) {
  const send = (res, code, obj) => {
    res.writeHead(code, {
      'content-type': 'application/json; charset=utf-8',
      'access-control-allow-origin': '*',
      'access-control-allow-headers': 'content-type,x-office-secret',
      'access-control-allow-methods': 'GET,POST,DELETE,OPTIONS',
    });
    res.end(JSON.stringify(obj));
  };
  const storeDown = (res, e) => send(res, 503, { error: 'store unavailable', detail: String(e?.message || e) });

  return createHttpServer(async (req, res) => {
    let path = '/';
    try { path = new URL(req.url, 'http://localhost').pathname.replace(/\/+$/, '') || '/'; } catch { /* keep '/' */ }
    try {
      if (req.method === 'OPTIONS') return send(res, 204, {});

      if (path === '/health') {
        const s = store.status();
        return send(res, 200, { ok: s.last.ok !== false, service: 'easy-office', storage: s.storage, project, last: s.last });
      }

      if (path === '/signal') {
        let inbox, replies;
        try {
          [inbox, replies] = await Promise.all([store.list('inbox'), store.list('replies')]);
        } catch (e) { return storeDown(res, e); }
        const all = [...inbox.items, ...replies.items].map((m) => m.at).filter(Boolean).sort();
        return send(res, 200, { inbox: inbox.items.length, replies: replies.items.length, latest: all.length ? all[all.length - 1] : null });
      }

      if (!secret || req.headers['x-office-secret'] !== secret) return send(res, 401, { error: 'unauthorized' });

      const name = path === '/inbox' ? 'inbox' : path === '/replies' ? 'replies' : null;

      if (req.method === 'POST' && name) {
        let data;
        try { data = parseJson(await readBody(req)); } catch (e) {
          if (e instanceof BodyTooLarge) return send(res, 413, { error: 'too large', detail: e.message });
          return send(res, 400, { error: 'bad json', detail: String(e?.message || e) });
        }
        const msg = { ...data, at: normalizeAt(data.at) };
        try {
          await store.add(name, msg);
        } catch (e) {
          // NOT saved. Say so: the old code answered 200 and kept it in RAM.
          return storeDown(res, e);
        }
        let saved = null;
        try { saved = (await store.list(name)).items.length; } catch { /* count is cosmetic */ }
        return send(res, 200, { saved, at: msg.at, storage: store.name });
      }

      if (req.method === 'GET' && name) {
        let page;
        try { page = await store.list(name); } catch (e) { return storeDown(res, e); }
        return send(res, 200, { [name]: page.items, storage: store.name, truncated: page.truncated });
      }

      if (req.method === 'DELETE' && name) {
        let data;
        try { data = parseJson(await readBody(req)); } catch (e) { return send(res, 400, { error: 'bad json' }); }
        if (typeof data.id === 'string' && data.id) {
          try {
            const deleted = await store.remove(name, { id: data.id });
            return send(res, 200, { deleted, storage: store.name });
          } catch (e) { return storeDown(res, e); }
        }
        if (typeof data.at !== 'string' || !data.at || typeof data.text !== 'string' || !data.text) {
          return send(res, 400, { error: 'id, or at and text, are required' });
        }
        try {
          const deleted = await store.remove(name, { at: data.at, text: data.text });
          return send(res, 200, { deleted, storage: store.name });
        } catch (e) { return storeDown(res, e); }
      }

      // Cloud Scheduler heartbeat: proves background wake-ups reach the server
      // and records them persistently.
      if (req.method === 'POST' && path === '/scheduled/heartbeat') {
        const msg = { at: new Date().toISOString(), from: 'scheduler', text: 'heartbeat' };
        try { await store.add('inbox', msg); } catch (e) { return storeDown(res, e); }
        return send(res, 200, { ok: true, storage: store.name });
      }

      return send(res, 404, { error: 'not found' });
    } catch (e) {
      // Last resort: answer, never die. An unhandled rejection here used to
      // take the whole instance down mid-request.
      console.error('unhandled:', e);
      try { send(res, 500, { error: 'internal', detail: String(e?.message || e) }); } catch { /* socket gone */ }
    }
  });
}

export async function startFromEnv() {
  const secret = process.env.OFFICE_SECRET || '';
  const project = process.env.GOOGLE_CLOUD_PROJECT || process.env.GCLOUD_PROJECT || 'disciplined-3e309';
  const store = process.env.OFFICE_STORE_MODULE
    ? (await import(pathToFileURL(process.env.OFFICE_STORE_MODULE).href)).createStore()
    : firestoreStore({ project });
  const port = Number(process.env.PORT || 8080);
  const server = createOfficeServer({ secret, store, project });
  server.listen(port, () => console.log(`easy-office listening on ${port} (storage: ${store.name})`));
  return server;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  await startFromEnv();
}
