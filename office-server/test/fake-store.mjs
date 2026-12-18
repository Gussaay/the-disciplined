// Stand-in store for the office-server tests. Mirrors the parts of Firestore
// the server relies on: documents kept in memory, ordering by `at`, a page
// limit, document ids, the 1,500-byte limit on a string used in a query, and a
// switch that makes every call fail (so "the store is down" can be tested
// without Firestore).
//
// Control file (JSON, re-read on every call):
//   { "fail": true }            every call throws
//   { "seed": 501 }             prefill `seed` replies, oldest first
//   { "failWrites": true }      only add()/remove() throw
import { readFileSync } from 'node:fs';

export function createStore() {
  const state = { inbox: [], replies: [], seeded: false };
  let seq = 0;
  const control = () => {
    try { return JSON.parse(readFileSync(process.env.FAKE_STORE_CONTROL, 'utf8')); } catch { return {}; }
  };
  const name = (n) => (n === 'inbox' ? 'inbox' : 'replies');

  function seed(n) {
    if (state.seeded) return;
    state.seeded = true;
    for (let i = 0; i < n; i++) {
      const at = new Date(Date.UTC(2026, 0, 1) + i * 60_000).toISOString();
      state.replies.push({ id: 'seed' + (++seq), msg: { at, text: `seeded ${i}`, from: 'seed' } });
    }
  }

  function check(ctl, write) {
    if (ctl.fail) throw new Error('fake store down');
    if (write && ctl.failWrites) throw new Error('fake store refuses writes');
  }

  return {
    name: 'fake',
    status: () => ({ storage: 'fake', last: { ok: true, at: new Date().toISOString(), error: null } }),
    async list(n) {
      const ctl = control();
      check(ctl, false);
      if (ctl.seed) seed(ctl.seed);
      const rows = [...state[name(n)]].sort((a, b) => (a.msg.at < b.msg.at ? -1 : a.msg.at > b.msg.at ? 1 : 0));
      const page = rows.slice(-500);            // newest page, like the fixed query
      return { items: page.map((d) => ({ ...d.msg, _id: d.id })), truncated: rows.length > page.length };
    },
    async add(n, msg) {
      const ctl = control();
      check(ctl, true);
      if (ctl.seed) seed(ctl.seed);
      state[name(n)].push({ id: 'doc' + (++seq), msg });
    },
    async remove(n, { id, at, text }) {
      const ctl = control();
      check(ctl, true);
      const arr = state[name(n)];
      if (id) {
        const i = arr.findIndex((d) => d.id === id);
        if (i < 0) return false;
        arr.splice(i, 1);
        return true;
      }
      // Firestore does not index a string longer than 1,500 bytes, so a query
      // filtering on it is refused. The old server turned that into
      // "deleted: false" and an in-memory fallback.
      if (Buffer.byteLength(String(text ?? ''), 'utf8') > 1500) {
        throw new Error('firestore 400: value of field text is longer than 1500 bytes');
      }
      const i = arr.findIndex((d) => d.msg.at === at && String(d.msg.text ?? '') === text);
      if (i < 0) return false;
      arr.splice(i, 1);
      return true;
    },
  };
}
