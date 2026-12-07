// My Words Bank: words the learner picks up from the videos and lessons
// and saves for himself. Each entry is
//   { id, word, meaning, example, addedAt, dueAt, box }
// with the meaning and example fetched from the AI once and cached on
// the entry. Review runs on a small Leitner ladder: boxes 1–5, a known
// word climbs a box, a forgotten one falls back to box 1, and the box
// sets the days until the word is due again (1 / 2 / 4 / 7 / 15).
import { addDays, dayKey } from './dates.js';
import { shadowWords } from './shadow.js';

export const BANK_INTERVALS = { 1: 1, 2: 2, 3: 4, 4: 7, 5: 15 };
export const BANK_MAX_BOX = 5;

export const bankId = (word) => `bank:${String(word || '').trim().toLowerCase()}`;

const asBank = (bank) => (Array.isArray(bank) ? bank : []);

/** Adds a word (due today, box 1). Adding an existing word is a no-op
 *  that returns the same array, so callers can tell it was a duplicate. */
export function addBankWord(bank, word, at = dayKey()) {
  const arr = asBank(bank);
  const w = String(word || '').trim().replace(/\s+/g, ' ');
  if (!w) return arr;
  const id = bankId(w);
  if (arr.some((e) => e.id === id)) return arr;
  return [...arr, { id, word: w, meaning: '', example: '', addedAt: at, dueAt: at, box: 1 }];
}

/** Caches the AI-fetched meaning and example on an entry. */
export function withBankMeaning(bank, id, { meaning, example }) {
  return asBank(bank).map((e) =>
    e.id === id ? { ...e, meaning: String(meaning || ''), example: String(example || '') } : e,
  );
}

export const removeBankWord = (bank, id) => asBank(bank).filter((e) => e.id !== id);

/** One flashcard verdict: known climbs a box, forgotten restarts at 1. */
export function reviewBankWord(bank, id, known, today = dayKey()) {
  return asBank(bank).map((e) => {
    if (e.id !== id) return e;
    const box = known ? Math.min(BANK_MAX_BOX, (e.box || 1) + 1) : 1;
    return { ...e, box, dueAt: addDays(today, BANK_INTERVALS[box]) };
  });
}

/** Words whose review day has come, oldest due first. */
export function dueBankWords(bank, today = dayKey()) {
  return asBank(bank)
    .filter((e) => e.dueAt && e.dueAt <= today)
    .sort((a, b) => (a.dueAt < b.dueAt ? -1 : a.dueAt > b.dueAt ? 1 : 0) || (a.addedAt < b.addedAt ? -1 : 1));
}

export const bankWordSet = (bank) => new Set(asBank(bank).map((e) => e.word.toLowerCase()));

// The everyday glue words of English: never worth a place in the bank,
// however long the video is. Content words are what remains.
const STOPWORDS = new Set((
  'the a an and or but if then else when while at by for with about against between into through during before after above below to from up down in out on off over under again further once here there all any both each few more most other some such no nor not only own same so than too very can will just should now ' +
  'i you he she it we they me him her us them my your his its our their mine yours ours theirs this that these those am is are was were be been being have has had having do does did doing would could shall may might must ' +
  'what which who whom whose where why how isnt dont doesnt didnt cant couldnt wont wouldnt shouldnt wasnt werent havent hasnt hadnt ' +
  'one two three four five six seven eight nine ten first second third get got gets getting go goes going gone come comes came see sees saw know knows knew take takes took make makes made way ways thing things really actually quite rather instead also however therefore although though because since until per via etc yes yeah okay well'
).split(/\s+/));

/**
 * Candidate "new words" in a set of transcript lines: content words that
 * are not in the bank and not everyday glue. Longest first (long words
 * are usually the specific, learnable ones), rarest first on ties.
 */
export function newWordsFromText(texts, bank, limit = 12) {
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
