// Office mailbox as a Firebase Function (approved 2026-12-15): CI deploys
// functions automatically on every push, so board automation never waits on
// a manual Cloud Shell deploy again. Same Firestore collections and secret
// header as the old Cloud Run server; the secret hash is bootstrapped once
// by proving the secret against the old server, then only the hash is kept.
import { onRequest } from 'firebase-functions/v2/https';
import { getFirestore } from 'firebase-admin/firestore';
import { createHash, timingSafeEqual } from 'node:crypto';

const OLD_SERVER = 'https://easy-office-180200171366.europe-west1.run.app';
const hash = (s) => createHash('sha256').update(String(s)).digest('hex');
const coll = (name) => (name === 'inbox' ? 'office_inbox' : 'office_replies');

async function list(db, name) {
  const snap = await db.collection(coll(name)).orderBy('at', 'asc').limit(500).get();
  return snap.docs.map((d) => JSON.parse(d.data().payload));
}
async function add(db, name, item) {
  await db.collection(coll(name)).add({ at: item.at, text: item.text || '', payload: JSON.stringify(item) });
}
async function remove(db, name, at, text) {
  const snap = await db.collection(coll(name)).where('at', '==', at).get();
  await Promise.all(snap.docs.filter((d) => d.data().text === text).map((d) => d.ref.delete()));
}
async function authorised(db, secret) {
  if (!secret) return false;
  const ref = db.collection('office_config').doc('auth');
  const doc = await ref.get();
  if (doc.exists) {
    const a = Buffer.from(hash(secret));
    const b = Buffer.from(String(doc.data().secretHash || ''));
    return a.length === b.length && timingSafeEqual(a, b);
  }
  // Bootstrap: accept only a secret the old server accepts, then store hash.
  try {
    const r = await fetch(`${OLD_SERVER}/inbox`, { headers: { 'x-office-secret': secret } });
    if (!r.ok) return false;
  } catch { return false; }
  await ref.set({ secretHash: hash(secret), at: new Date().toISOString() });
  return true;
}

export const office = onRequest({ cors: true }, async (req, res) => {
  const db = getFirestore();
  const path = req.path.replace(/\/+$/, '') || '/';
  try {
    if (path === '/health') return res.json({ ok: true, service: 'easy-office', storage: 'firestore' });
    if (path === '/signal') {
      const [inbox, replies] = await Promise.all([list(db, 'inbox'), list(db, 'replies')]);
      const all = [...inbox, ...replies].map((m) => m.at).filter(Boolean).sort();
      return res.json({ inbox: inbox.length, replies: replies.length, latest: all.length ? all[all.length - 1] : null });
    }
    if (!(await authorised(db, req.get('x-office-secret')))) return res.status(401).json({ error: 'unauthorised' });
    const name = path === '/inbox' ? 'inbox' : path === '/replies' ? 'replies' : null;
    if (path === '/scheduled/heartbeat' && req.method === 'POST') {
      const item = { type: 'heartbeat', from: 'scheduler', text: 'نبض المجدول اليومي', at: new Date().toISOString() };
      await add(db, 'replies', item);
      return res.json({ ok: true });
    }
    if (path === '/webhook' && req.method === 'POST') {
      const payload = req.body || {};
      const dedupeKey = hash(JSON.stringify(payload));
      const ref = db.collection('office_trigger_log').doc(dedupeKey);
      if ((await ref.get()).exists) return res.json({ ok: true, duplicate: true, dedupeKey });
      await ref.set({ payload: JSON.stringify(payload).slice(0, 8000), at: new Date().toISOString(), status: 'received' });
      await add(db, 'inbox', { type: 'webhook', from: 'webhook', text: `Webhook: ${JSON.stringify(payload).slice(0, 500)}`, at: new Date().toISOString() });
      return res.json({ ok: true, dedupeKey });
    }
    if (!name) return res.status(404).json({ error: 'not found' });
    if (req.method === 'GET') return res.json({ [name]: await list(db, name), storage: 'firestore' });
    if (req.method === 'POST') {
      const item = { ...(req.body || {}), at: req.body?.at || new Date().toISOString() };
      await add(db, name, item);
      // Direct email link: queue every board item for Ghassan automatically;
      // Musa's watcher drains the outbox by email, no manual relay.
      const from = String(item.from || '').toLowerCase();
      if (!['ghassan', 'instinct'].includes(from)) {
        const dedupeKey = hash(`${item.at}|${from}|${item.text || ''}`);
        await db.collection('office_email_outbox').doc(dedupeKey).set({
          to: 'czazur@mail.instinct.com', from, text: item.text || '',
          at: item.at, sent: false, dedupeKey,
          boardLink: 'https://disciplined-3e309.web.app/office/board',
        }, { merge: true });
      }
      return res.json({ saved: (await list(db, name)).length, storage: 'firestore' });
    }
    if (req.method === 'DELETE') {
      await remove(db, name, req.body?.at, req.body?.text);
      return res.json({ ok: true, storage: 'firestore' });
    }
    return res.status(405).json({ error: 'method' });
  } catch (e) {
    return res.status(500).json({ error: String(e?.message || e) });
  }
});
