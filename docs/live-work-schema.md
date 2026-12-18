# Dashboard data schema (v1.0)

The page reads one JSON file, `data.json`. Nothing else configures it: change the JSON,
refresh the page, and the numbers, chips, deltas and tables follow. The app never needs to
know where the numbers came from.

`index.html` also carries the same JSON inline in `<script id="data-fallback" type="application/json">`.
`dashboard.js` tries `fetch('data.json')` first and falls back to that copy, so the page works
from `file://` inside a packaged app with no network.

## Top level

| field | type | meaning |
| --- | --- | --- |
| `schema_version` | string | `"1.0"`. Bump on a breaking change. |
| `generated_at` | string | ISO 8601 with offset, when the data was read. |
| `generated_at_local` | string | The same moment written for the header, e.g. `18 ديسمبر 2026، 22:18`. |
| `next_refresh_local` | string | When the next refresh is due, shown in the header. |
| `stale_after_minutes` | number | After this many minutes a stream's reading counts as old. |
| `title` | string | Page title. |
| `rule` | object | Optional standing rule shown in a bordered box: `{title, text}`. |
| `kpis` | array | The cards across the top. |
| `streams` | array | One row per work stream. |
| `unknowns` | array | Numbers that could not be read, each with the reason. |
| `notes` | array of strings | Footnotes under the page. |

## `kpis[]`

| field | type | meaning |
| --- | --- | --- |
| `id` | string | Stable key. |
| `label` | string | Card label, short. |
| `value` | number | The number now. |
| `unit` | string | What it counts, e.g. `دقيقة`, `من 4,978 معلن`. |
| `previous` | number | The same measure at the previous reading, used for the delta. |
| `better` | `"up"` \| `"down"` \| `"flat"` | Which direction is good. Colours the delta: green when it moved the good way, red when it did not, neutral when `flat`. |
| `note` | string | One line of context under the card. |

The delta is computed, never authored: `value - previous`, with an arrow and the previous value.

## `streams[]`

| field | type | meaning |
| --- | --- | --- |
| `id` | string | Stable key. |
| `name` | string | Stream name, as it reads in the table. |
| `state` | string | The state word shown in the chip. |
| `tone` | `"live"` \| `"done"` \| `"blocked"` \| `"unknown"` | Chip colour: green, blue, red, grey. |
| `headline` | string | The one number that matters for this stream, with its unit. |
| `last_reading_at` | string | Time of the reading behind this row, local. |
| `source` | string | Where it was read from, e.g. `GitHub API`, `register.json على main`, `قياس مني`. |
| `blocker` | string | What is stopping it, or `لا شيء`. |
| `detail` | array | Rows for the collapsible section: `[{label, value}]`. |

## `unknowns[]`

`[{what, why}]`: the number that could not be read, and the reason. The page renders these as a
table and hides the section when the array is empty.

## Rules the producer must keep

1. Every number is read from its source at the time in `last_reading_at`; nothing is carried
   forward and nothing is estimated.
2. A number that could not be read goes in `unknowns` with the reason. It is never filled with a
   guess, and never shown as zero.
3. A stream whose reading is older than `stale_after_minutes` is marked old rather than shown as
   current.
4. `generated_at_local` and `next_refresh_local` are always set, so the reader can see the age of
   the whole page at a glance.

## Controls: ask, restart, stop, per-row question

The controls add no fields to the schema. They read what is already there:

- the ask box posts `سؤال من لوحة الشغل (<generated_at_local>): <question>`.
- the per-row question posts the stream's `name`, `headline` and `last_reading_at`.
- `أعد التشغيل` and `وقّف` post the stream's `name`, `headline`, `last_reading_at` and `source`,
  and appear only on rows whose `tone` is `live`.

### Where a post goes

POST `https://easy-office-180200171366.europe-west1.run.app/replies` with the header
`x-office-secret` and the body `{"from":"instinct","project":"Research Agent","text":"..."}`.
That is the same endpoint and the same shape Instinct uses when it posts to the board itself.
The board allows the call from a browser page (its CORS preflight answers
`access-control-allow-origin: *` and allows the `x-office-secret` header), so no proxy is needed.

### The secret

`dashboard.js` holds a build-time placeholder, `secret: '__OFFICE_SECRET__'`. The real value is
never in the repo. `write-live-work-config.mjs` reads `OFFICE_SECRET` from the environment and
writes `public/live-work/config.local.js`, which `index.html` loads before `dashboard.js`; that
file is gitignored and exists only in the build output. With no config file the page still works
and every control falls back to Telegram.

### How a send is confirmed

The page counts how many replies on the board carry the exact same text, posts, then re-reads
`GET /replies` up to four times. It reports success only when the count goes up. A `200` alone is
never shown as sent, because the board has been dropping messages. On failure the row or the ask
box shows the failure, and the same words are offered in a Telegram link and a copyable box.
