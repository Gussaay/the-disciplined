// Tests for the office mailbox server. Run: npm test (node --test test/)
//
// They run against a real HTTP server and an in-memory stand-in store, so no
// Firestore and no credentials are needed. Point OFFICE_SERVER_FILE at another
// server.js to run the same tests against a different version, which is how
// each of these was shown failing before the fix.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import net from 'node:net';

const HERE = dirname(fileURLToPath(import.meta.url));
const SERVER_FILE = process.env.OFFICE_SERVER_FILE || join(HERE, '..', 'server.js');
const FAKE_STORE = join(HERE, 'fake-store.mjs');
const SECRET = 'test-secret';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
    s.on('error', reject);
  });
}

async function startServer(control = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'office-test-'));
  const controlPath = join(dir, 'control.json');
  writeFileSync(controlPath, JSON.stringify(control));
  const port = await freePort();
  const proc = spawn(process.execPath, [SERVER_FILE], {
    env: {
      ...process.env,
      OFFICE_SECRET: SECRET,
      PORT: String(port),
      OFFICE_STORE_MODULE: FAKE_STORE,
      FAKE_STORE_CONTROL: controlPath,
      GOOGLE_CLOUD_PROJECT: 'test-project',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let log = '';
  proc.stdout.on('data', (d) => { log += d; });
  proc.stderr.on('data', (d) => { log += d; });
  let exited = null;
  proc.on('exit', (code, signal) => { exited = { code, signal }; });
  const setControl = (c) => writeFileSync(controlPath, JSON.stringify(c));
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 60; i++) {
    if (exited) break;
    try {
      const r = await fetch(`${base}/health`, { signal: AbortSignal.timeout(500) });
      if (r.ok) break;
    } catch { /* not up yet */ }
    await sleep(100);
  }
  const api = (path, { method = 'GET', body, headers = {} } = {}) =>
    fetch(base + path, {
      method,
      headers: { 'content-type': 'application/json', 'x-office-secret': SECRET, ...headers },
      body: body === undefined ? undefined : (typeof body === 'string' ? body : JSON.stringify(body)),
    });
  return {
    port, base, api, setControl, log: () => log, exited: () => exited,
    stop: () => { try { proc.kill('SIGKILL'); } catch { /* gone */ } },
  };
}

// Send a request body in two writes, splitting inside a multi-byte character,
// the way a phone on a slow link does.
function postSplitInCharacter(port, path, obj) {
  return new Promise((resolve) => {
    const buf = Buffer.from(JSON.stringify(obj), 'utf8');
    let splitAt = 1;
    for (let i = 1; i < buf.length; i++) if ((buf[i] & 0xC0) === 0x80) { splitAt = i; break; }
    const sock = net.connect(port, '127.0.0.1');
    let out = '';
    sock.on('connect', async () => {
      sock.write(Buffer.from(
        `POST ${path} HTTP/1.1\r\nHost: x\r\ncontent-type: application/json\r\n` +
        `x-office-secret: ${SECRET}\r\ncontent-length: ${buf.length}\r\nconnection: close\r\n\r\n`));
      sock.write(buf.subarray(0, splitAt));
      await sleep(120);
      sock.write(buf.subarray(splitAt));
    });
    sock.on('data', (d) => { out += d.toString(); });
    sock.on('close', () => resolve(out));
    sock.on('error', () => resolve(out));
    setTimeout(() => { try { sock.destroy(); } catch { /* gone */ } resolve(out); }, 10000);
  });
}

test('Arabic text split across TCP chunks is stored unchanged', async () => {
  const s = await startServer();
  try {
    const text = 'مقدمة: تقرير طويل عن الدراسة — '.repeat(20);
    await postSplitInCharacter(s.port, '/replies', { from: 'instinct', text });
    await sleep(150);
    const j = await (await s.api('/replies')).json();
    const stored = j.replies.map((m) => m.text).find((t) => t.startsWith('مقدمة')) || '';
    assert.equal(stored, text, 'stored text must match byte for byte');
    assert.equal(stored.includes('\uFFFD'), false, 'no replacement characters');
  } finally { s.stop(); }
});

test('malformed JSON is a 400 and the server keeps running', async () => {
  const s = await startServer();
  try {
    const bad = await s.api('/replies', { method: 'POST', body: '{oops' });
    assert.equal(bad.status, 400);
    assert.equal(s.exited(), null, 'server must not exit');
    const ok = await s.api('/replies', { method: 'POST', body: { text: 'بعد الطلب الفاسد' } });
    assert.equal(ok.status, 200);
  } finally { s.stop(); }
});

test('a store failure on read is a 503, never an empty board', async () => {
  const s = await startServer({ fail: true });
  try {
    const r = await s.api('/replies');
    assert.equal(r.status, 503, 'must not answer 200 with an empty list');
  } finally { s.stop(); }
});

test('a store failure on write is an error, never a silent save', async () => {
  const s = await startServer({ failWrites: true });
  try {
    const r = await s.api('/replies', { method: 'POST', body: { text: 'رسالة لن تُحفظ' } });
    assert.ok(r.status >= 500, `expected 5xx, got ${r.status}`);
    const body = await r.json();
    assert.notEqual(body.saved, 1, 'must not claim it was saved');
  } finally { s.stop(); }
});

test('the newest message is returned when the collection is full', async () => {
  const s = await startServer({ seed: 501 });
  try {
    const posted = await s.api('/replies', { method: 'POST', body: { text: 'أحدث رسالة في البورد' } });
    assert.equal(posted.status, 200);
    const j = await (await s.api('/replies')).json();
    assert.ok(j.replies.some((m) => m.text === 'أحدث رسالة في البورد'), 'newest message must be in the window');
    assert.equal(j.truncated, true, 'a full page must say older messages exist');
  } finally { s.stop(); }
});

test('a numeric at is normalised, not dropped by the store', async () => {
  const s = await startServer();
  try {
    const posted = await s.api('/replies', { method: 'POST', body: { text: 'رسالة بطابع زمني رقمي', at: 1766000000000 } });
    assert.equal(posted.status, 200);
    const j = await (await s.api('/replies')).json();
    const m = j.replies.find((x) => x.text === 'رسالة بطابع زمني رقمي');
    assert.ok(m, 'message must be stored');
    assert.equal(m.at, '2025-12-17T19:33:20.000Z');
  } finally { s.stop(); }
});

test('DELETE without text is refused and deletes nothing', async () => {
  const s = await startServer();
  try {
    await s.api('/replies', { method: 'POST', body: { text: 'رسالة يجب ألا تمسح', at: '2026-12-18T10:00:00.000Z' } });
    const bad = await s.api('/replies', { method: 'DELETE', body: { at: '2026-12-18T10:00:00.000Z' } });
    assert.equal(bad.status, 400);
    const j = await (await s.api('/replies')).json();
    assert.ok(j.replies.some((m) => m.text === 'رسالة يجب ألا تمسح'));
  } finally { s.stop(); }
});

test('writes without the secret are refused', async () => {
  const s = await startServer();
  try {
    const r = await fetch(`${s.base}/replies`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-office-secret': 'wrong' },
      body: JSON.stringify({ text: 'x' }),
    });
    assert.equal(r.status, 401);
  } finally { s.stop(); }
});

test('signal reports both collections and the newest timestamp', async () => {
  const s = await startServer();
  try {
    await s.api('/inbox', { method: 'POST', body: { text: 'inbox one', at: '2026-12-18T09:00:00.000Z' } });
    await s.api('/replies', { method: 'POST', body: { text: 'reply one', at: '2026-12-18T11:00:00.000Z' } });
    const j = await (await fetch(`${s.base}/signal`)).json();
    assert.equal(j.inbox, 1);
    assert.equal(j.replies, 1);
    assert.equal(j.latest, '2026-12-18T11:00:00.000Z');
  } finally { s.stop(); }
});

test('a long message can be deleted by id, and refused by text', async () => {
  const s = await startServer();
  try {
    const long = 'فقرة طويلة من تقرير بالعربية مع Latin 123. '.repeat(60); // > 1,500 bytes
    assert.ok(Buffer.byteLength(long, 'utf8') > 1500);
    await s.api('/replies', { method: 'POST', body: { text: long } });
    const j = await (await s.api('/replies')).json();
    const m = j.replies.find((x) => x.text === long);
    assert.ok(m && m._id, 'read must carry the document id');

    const byText = await s.api('/replies', { method: 'DELETE', body: { at: m.at, text: long } });
    assert.equal(byText.status, 503, 'text longer than 1,500 bytes cannot be matched');

    const byId = await s.api('/replies', { method: 'DELETE', body: { id: m._id } });
    assert.equal(byId.status, 200);
    assert.equal((await byId.json()).deleted, true);
    const after = await (await s.api('/replies')).json();
    assert.equal(after.replies.some((x) => x.text === long), false);
  } finally { s.stop(); }
});
