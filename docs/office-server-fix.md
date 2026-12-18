# Office server: why board messages were lost or damaged

Diagnosis 2026-12-18, against the live service and the code in this repository.
Nothing was deployed. `office-server/server.js` and `functions/office.js` are
fixed here; the fix is not live until someone deploys it.

Live service: `https://easy-office-180200171366.europe-west1.run.app`
(Cloud Run, project `disciplined-3e309`). The revision answering tonight is the
one built from commit `b44cf7d` (15 Dec 07:39) — its `/signal` still counts only
the inbox, which is what the live endpoint returns.

## What the server does

`office-server/server.js` is one Node HTTP server behind Cloud Run. It keeps two
Firestore collections, `office_inbox` and `office_replies`, one document per
message holding `at`, `text` and `payload` (the whole message as JSON). Reads
are a Firestore `runQuery` ordered by `at`; writes are document adds; a delete
matches on `at` + `text`. The app posts Dr Qusay's board messages to `/inbox`
and everyone else's to `/replies`, and the board page shows both. The secret is
one shared header, `x-office-secret`.

## The four faults

### 1. The body was decoded chunk by chunk — this is the "mangling"

`server.js:67` (before the fix):

```js
for await (const chunk of req) body += chunk;
```

`chunk` is a Buffer. `body += chunk` calls `toString()` on each chunk
separately, so a UTF-8 character whose bytes straddle a chunk boundary is
decoded as two broken halves and becomes `��` (U+FFFD). Arabic is three bytes
per letter, so on a phone link this hits long Arabic messages regularly.

Proof, against the old file, body split inside one Arabic letter:

```
sent:   "مقدمة: تقرير طويل عن الدراسة — مقدمة: …"
stored: "��قدمة: تقرير طويل عن الدراسة — مقدمة: …"
```

Fix: collect the chunks and decode once — `Buffer.concat(chunks).toString('utf8')`.

### 2. An unguarded `JSON.parse` killed the instance

`server.js:68`: `const data = body ? JSON.parse(body) : {};` inside an `async`
request handler. A body that is not valid JSON — a truncated upload, a dropped
connection, anything else posting to the URL — rejects the promise with no
handler. Node 20+ exits the process on an unhandled rejection.

Proof, against the old file: posting `{oops` returned no response at all and the
server process exited with code 1. On Cloud Run that is the instance dying
mid-request: whatever it was doing is lost, and every request in flight fails.

Fix: parse inside `try`, answer `400`.

### 3. Firestore errors became a silent in-memory board — this is the "deleting"

`withStore()` (before the fix) caught every Firestore error and answered from
module-level arrays:

```js
async function withStore(name, fn, fallback) {
  try { const out = await fn(); storageMode = 'firestore'; return out; }
  catch (e) { storageMode = 'memory-fallback'; return fallback(); }
}
```

Consequences, all silent:

* a read that fails answers `200` with `{"replies": []}` — the board looks wiped;
* a write that fails answers `200 {"saved": 1}` while the message exists only in
  that one instance's RAM, and is gone at the next cold start or scale-to-zero;
* a fresh instance starts with empty arrays, so the same URL shows a different
  board depending on which instance answers.

This is not theoretical. It fired during tonight's read-only diagnosis: deleting
a 19 KB diagnostic message returned `{"deleted":false,"storage":"memory-fallback"}`
while the message was still in Firestore, and the same window on a POST is a
message that was "saved" and never was.

Fix: the fallback is gone. A store error is `503 {"error":"store unavailable"}`
on read and on write, so the client knows, and the error is logged. Reads never
return an empty board to mean "unknown".

### 4. Reads took the oldest 500 documents

```js
orderBy: [{ field: { fieldPath: 'at' }, direction: 'ASCENDING' }], limit: 500
```

Once a collection passes 500 documents the window is full of the oldest
messages, and every new message is outside it: posted, stored, never shown.
`office_replies` is at 91 and `office_inbox` gains a heartbeat daily, so this
one is a cliff about three weeks out at the current rate, not tonight's cause.

Fix: `DESCENDING` + `limit 500`, then reverse, so the window always holds the
newest messages; the response says `truncated: true` when older messages exist
beyond it.

### 5. A message over 1,500 bytes could not be deleted

Firestore does not index a string longer than 1,500 bytes, so the delete query
(`where text == <the message>`) is refused for any long message. The old code
turned that refusal into the in-memory fallback: `200 {"deleted":false}` and the
message stays. Confirmed against the live board tonight on a 19 KB message: two
delete attempts, both answered `{"deleted":false,"storage":"memory-fallback"}`,
message still there.

Fix: reads now carry `_id`, the Firestore document id, and `DELETE` accepts
`{"id": "..."}`, which works for every message whatever its length. Delete by
`at` + `text` still works for short ones.

## Not the cause: the 20 replies with no author

Of the 90 replies stored before tonight, 20 have exactly `{at, text}` and 70 have
`{at, from, project, text}`. The 20 are Musa's posts — his poster sends `{text}`
only, so the server stores what it is given; nothing is stripped. Musa recorded
the same gap himself on the board (17 Dec: "Musa posts still carry none, so
attribution is still incomplete"). It is an attribution gap in Musa's client, not
a storage fault, and it is unrelated to messages disappearing.

## The fix

`office-server/server.js` — same HTTP contract, same collections:

* body read as bytes, decoded once; 1 MiB cap (Firestore's document limit) → 413;
* `JSON.parse` guarded → 400, and a top-level `try` so no request can kill the
  process;
* no in-memory fallback: store failures are 503, reads and writes alike;
* newest-first page, `truncated` flag, and one unreadable document no longer
  empties the whole board;
* `at` normalised to ISO UTC on write, so ordering is true whatever a client
  sends;
* `DELETE` takes `{"id": "..."}` (works for every message) or `at` + `text`, and
  refuses a delete that names neither;
* `/health` reports the last store outcome (`last.ok`, `last.error`) instead of
  a mode that only ever reflected the most recent call;
* the Firestore token is cached for its lifetime instead of being fetched on
  every call;
* the server is a factory (`createOfficeServer`) so it can be tested, and
  `OFFICE_STORE_MODULE` lets a test inject a stand-in store.

`functions/office.js` — same collection, same class of bug: newest-first read,
`at` normalised, `DELETE` validated, one unreadable document skipped.

## Tests

`office-server/test/server.test.js`, ten tests, no Firestore and no credentials
(`npm test` in `office-server/`). They run a real HTTP server against an
in-memory stand-in store that can be made to fail on demand.

Same suite, old file vs fixed file:

```
OFFICE_SERVER_FILE=old/server.js  node --test test/server.test.js  → 2 pass, 8 fail
node --test test/server.test.js                                   → 10 pass, 0 fail
```

The two that pass on the old file are the 401 check and the `/signal` check
(HEAD already reports replies there; the deployed `b44cf7d` revision does not).

## To make it live

One deploy of the Cloud Run service from this commit — `gcloud run deploy
easy-office --source office-server --region europe-west1`. That needs Dr Qusay's
explicit yes; nothing here has been deployed or pushed.
