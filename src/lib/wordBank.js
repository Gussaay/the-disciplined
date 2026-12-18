// The one vocabulary store and the one spaced-repetition ladder for the whole
// app. It replaces three stores that each kept their own words:
//   'words'          {id: {word, ar, ex, box, due, seen}}   (lib/english.js)
//   'wordsBank'      [{id, word, meaning, example, addedAt, dueAt, box}]
//   'core4000Known'  {word: true}                            (the "I know it" tick)
// Everything now lives in 'wordBank' as a list of entries
//   {id, word, meaning, example, box, dueAt, addedAt, source, seen}
// and one ladder decides when a word comes back: boxes 0-6 with the gaps
// 0 / 1 / 2 / 4 / 7 / 15 / 30 days. A known word climbs a box, a forgotten one
// restarts at box 1, and the box sets the next due date.
//
// The old stores are never modified or cleared: migrateWordBank() reads them
// once, writes 'wordBank' and records {migratedAt} in 'wordBankMeta'. Cleaning
// them up is a separate step, deliberately not this one.
import { addDays, dayKey } from './dates.js';
import { shadowWords } from './shadow.js';
import { read, write } from './store.js';

export const BANK_KEY = 'wordBank';
export const BANK_META_KEY = 'wordBankMeta';
export const INTERVALS = [0, 1, 2, 4, 7, 15, 30];
export const MAX_BOX = INTERVALS.length - 1;
export const SOURCES = ['starter', 'saved', 'core4000', 'own'];

const asBank = (bank) => (Array.isArray(bank) ? bank : []);
const cleanWord = (raw) => String(raw || '').trim().replace(/\s+/g, ' ');

/** The store key of a word: its text, lowercased, trimmed and space-collapsed. */
export const bankId = (word) => `bank:${cleanWord(word).toLowerCase()}`;

/** A fresh entry for a word. */
export function newEntry(word, { meaning = '', example = '', box = 1, dueAt, addedAt, source = 'own', seen = 0 } = {}) {
  const w = cleanWord(word);
  const at = addedAt || dayKey();
  return {
    id: bankId(w), word: w, meaning: String(meaning || ''), example: String(example || ''),
    box, dueAt: dueAt || at, addedAt: at, source, seen,
  };
}

/** Adds one word. A word already in the bank is left exactly as it is. */
export function addWord(bank, word, opts = {}) {
  const arr = asBank(bank);
  const w = cleanWord(word);
  if (!w) return arr;
  const id = bankId(w);
  if (arr.some((e) => e.id === id)) return arr;
  return [...arr, newEntry(w, opts)];
}

/** Adds several words at once; each one follows addWord's rules. */
export function addWords(bank, list, opts = {}) {
  let out = asBank(bank);
  for (const item of list || []) {
    const word = typeof item === 'string' ? item : item?.word;
    if (!word) continue;
    const extra = typeof item === 'string' ? {} : {
      meaning: item.meaning ?? item.ar ?? '',
      example: item.example ?? item.ex ?? '',
    };
    out = addWord(out, word, { ...extra, ...opts });
  }
  return out;
}

/** Caches the meaning and example fetched from the AI on one entry. */
export function withMeaning(bank, id, { meaning, example } = {}) {
  return asBank(bank).map((e) => (
    e.id === id ? { ...e, meaning: String(meaning || ''), example: String(example || '') } : e
  ));
}

export const removeWord = (bank, id) => asBank(bank).filter((e) => e.id !== id);

/**
 * One flashcard verdict, exactly as the old ladder had it: known climbs a box up
 * to the top, anything else restarts at box 1, and the box sets the next due day.
 */
export function reviewWord(entry, known, today = dayKey()) {
  const box = known ? Math.min(MAX_BOX, (entry?.box || 0) + 1) : 1;
  return { ...entry, box, dueAt: addDays(today, INTERVALS[box]), seen: (entry?.seen || 0) + 1 };
}

/** The words whose day has come: lowest box first, then the earliest due date. */
export const dueWords = (bank, today = dayKey()) => asBank(bank)
  .filter((e) => e.dueAt && e.dueAt <= today)
  .sort((a, b) => (a.box || 0) - (b.box || 0) || (a.dueAt < b.dueAt ? -1 : a.dueAt > b.dueAt ? 1 : 0));

/** Words of a level's list that are not in the bank yet. */
export function newWords(list, bank, limit = 5) {
  const have = bankWordSet(bank);
  return (list || []).filter((w) => w && !have.has(cleanWord(w.word).toLowerCase())).slice(0, limit);
}

export function wordStats(bank) {
  const all = asBank(bank);
  return {
    total: all.length,
    learning: all.filter((e) => (e.box || 0) < 4).length,
    known: all.filter((e) => (e.box || 0) >= 4).length,
    mastered: all.filter((e) => (e.box || 0) >= 6).length,
  };
}

export const bankWordSet = (bank) => new Set(asBank(bank).map((e) => cleanWord(e.word).toLowerCase()));

// The everyday glue words of English: never worth a place in the bank,
// however long the video is. Content words are what remains.
const STOPWORDS = new Set((
  'the a an and or but if then else when while at by for with about against between into through during before after above below to from up down in out on off over under again further once here there all any both each few more most other some such no nor not only own same so than too very can will just should now ' +
  'i you he she it we they me him her us them my your his its our their mine yours ours theirs this that these those am is are was were be been being have has had having do does did doing would could shall may might must ' +
  'what which who whom whose where why how isnt dont doesnt didnt cant couldnt wont wouldnt shouldnt wasnt werent havent hasnt hadnt ' +
  'one two three four five six seven eight nine ten first second third get got gets getting go goes going gone come comes came see sees saw know knows knew take takes took make makes made way ways thing things really actually quite rather instead also however therefore although though because since until per via etc yes yeah okay well'
).split(/\s+/));

/**
 * Candidate "new words" in a set of transcript lines: content words that are
 * not in the bank and not everyday glue. Longest first, rarest first on ties.
 * (This is the old wordsBank.js newWordsFromText, unchanged.)
 */
export function wordsFromText(texts, bank, limit = 12) {
  const known = bankWordSet(bank);
  const counts = new Map();
  for (const text of texts || []) {
    for (const w of shadowWords(text)) {
      if (w.length < 4 || STOPWORDS.has(w) || known.has(w) || /^[0-9]/.test(w)) continue;
      counts.set(w, (counts.get(w) || 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.word.length - a.word.length || a.count - b.count || (a.word < b.word ? -1 : 1))
    .slice(0, limit);
}

/** True for the ids of the bundled level lists (A1:, A2:, B1:, B2:). */
const isStarterId = (id) => /^(A1|A2|B1|B2):/.test(String(id || ''));

/**
 * The migration, as a pure function: the three old stores in, one bank out.
 * Merging is by bankId, so the same word from two stores becomes one entry:
 * the highest box wins (with that box's due date, or the nearer date when the
 * boxes are equal), the first non-empty meaning and example are kept (the
 * 'words' store is read first, so its meaning wins), and seen is the highest.
 */
export function migrate({ words, wordsBank, core4000Known, bank, today = dayKey() } = {}) {
  const out = new Map();
  const put = (entry) => {
    const id = entry.id;
    const had = out.get(id);
    if (!had) { out.set(id, entry); return; }
    const box = Math.max(had.box || 0, entry.box || 0);
    let dueAt = had.dueAt;
    if ((entry.box || 0) > (had.box || 0)) dueAt = entry.dueAt;
    else if ((entry.box || 0) === (had.box || 0)) dueAt = [had.dueAt, entry.dueAt].filter(Boolean).sort()[0] || had.dueAt;
    out.set(id, {
      ...had,
      box,
      dueAt,
      meaning: had.meaning || entry.meaning,
      example: had.example || entry.example,
      seen: Math.max(Number(had.seen) || 0, Number(entry.seen) || 0),
    });
  };

  // Anything already in 'wordBank' stays, and wins the first-meaning rule.
  for (const e of asBank(bank)) if (e && e.word) put({ ...newEntry(e.word, e), ...e, id: e.id || bankId(e.word) });

  for (const [id, w] of Object.entries(words || {})) {
    if (!w || !w.word) continue;
    put({
      id: bankId(w.word),
      word: cleanWord(w.word),
      meaning: String(w.ar || ''),
      example: String(w.ex || ''),
      box: Number(w.box) || 0,
      dueAt: w.due || today,
      addedAt: w.addedAt || today,
      source: isStarterId(id) ? 'starter' : 'own',
      seen: Number(w.seen) || 0,
    });
  }

  for (const e of asBank(wordsBank)) {
    if (!e || !e.word) continue;
    put({
      id: bankId(e.word),
      word: cleanWord(e.word),
      meaning: String(e.meaning || ''),
      example: String(e.example || ''),
      box: Number(e.box) || 0,
      dueAt: e.dueAt || today,
      addedAt: e.addedAt || today,
      source: 'saved',
      seen: Number(e.seen) || 0,
    });
  }

  // The "I know it" tick is a weaker record than a review, so it only adds
  // words the bank does not have: box 2, due in two days, no meaning yet.
  for (const [word, known] of Object.entries(core4000Known || {})) {
    if (known !== true) continue;
    const w = cleanWord(word);
    if (!w || out.has(bankId(w))) continue;
    out.set(bankId(w), newEntry(w, { box: 2, dueAt: addDays(today, 2), source: 'core4000' }));
  }

  return [...out.values()];
}

/**
 * Runs the migration once. The flag in 'wordBankMeta' is what makes it once:
 * with the flag set nothing is read or written. The three old stores are only
 * read here, never written, never cleared.
 */
export function migrateWordBank({ today = dayKey(), now = new Date().toISOString() } = {}) {
  const meta = read(BANK_META_KEY);
  if (meta && meta.migratedAt) return false;
  const next = migrate({
    words: read('words'),
    wordsBank: read('wordsBank'),
    core4000Known: read('core4000Known'),
    bank: read(BANK_KEY),
    today,
  });
  write(BANK_KEY, next);
  write(BANK_META_KEY, { migratedAt: now });
  return true;
}
