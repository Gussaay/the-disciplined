// Digit strings and English number words are the SAME word when speech
// is compared with text: a recogniser freely writes "10" for a spoken
// "ten" (and "two" for a written "2"), and that is the transcriber's
// spelling choice, not the learner's pronunciation. This module maps
// both forms to one value so the scorer (lib/shadow.js) and the word
// drill (lib/wordFix.js) can treat them as equal.
//
// Coverage: cardinals 0–1000+ (units, tens, hundred, thousand, and
// compounds — "twenty-one", "twenty one" and the hyphen-stripped
// "twentyone" the normaliser produces) and the common ordinals
// (first/1st, second/2nd, third/3rd, fifth, eighth, ninth, twelfth,
// the -ieth tens…). Only exact digit↔number-word mappings count:
// homophones are NOT equated ("one" ≠ "won", "two" ≠ "to/too",
// "eight" ≠ "ate") — those words simply have no number value here.

const UNITS = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
  eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13,
  fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18,
  nineteen: 19,
};

const TENS = {
  twenty: 20, thirty: 30, forty: 40, fifty: 50,
  sixty: 60, seventy: 70, eighty: 80, ninety: 90,
};

const ORDINAL_UNITS = {
  first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6,
  seventh: 7, eighth: 8, ninth: 9, tenth: 10, eleventh: 11, twelfth: 12,
  thirteenth: 13, fourteenth: 14, fifteenth: 15, sixteenth: 16,
  seventeenth: 17, eighteenth: 18, nineteenth: 19,
};

const ORDINAL_TENS = {
  twentieth: 20, thirtieth: 30, fortieth: 40, fiftieth: 50,
  sixtieth: 60, seventieth: 70, eightieth: 80, ninetieth: 90,
};

// word -> [value, kind], kind drives the compound arithmetic below.
const LEXICON = new Map();
for (const [w, v] of Object.entries(UNITS)) LEXICON.set(w, [v, 'unit']);
for (const [w, v] of Object.entries(ORDINAL_UNITS)) LEXICON.set(w, [v, 'unit']);
for (const [w, v] of Object.entries(TENS)) LEXICON.set(w, [v, 'ten']);
for (const [w, v] of Object.entries(ORDINAL_TENS)) LEXICON.set(w, [v, 'ten']);
LEXICON.set('hundred', [100, 'hundred']);
LEXICON.set('thousand', [1000, 'thousand']);

// Longest first, so "sixteen" wins over "six" and "eighty" over "eight".
const LEXICON_WORDS = [...LEXICON.keys()].sort((a, b) => b.length - a.length);

/**
 * Splits one (already normalised) token into number atoms by greedy
 * longest-prefix matching: "twentyone" → [20, 1], "onehundred" →
 * [1, ×100]. Returns null when any part of the token is not a number
 * word — so "tenant" (ten + residue) and "often" are not numbers.
 */
function parseAtoms(token) {
  let rest = token;
  const atoms = [];
  while (rest.length) {
    const hit = LEXICON_WORDS.find((w) => rest.startsWith(w));
    if (!hit) return null;
    atoms.push(LEXICON.get(hit));
    rest = rest.slice(hit.length);
  }
  return atoms.length ? atoms : null;
}

/** Standard compound arithmetic over atoms: units/tens add, hundred
 *  multiplies the running group, thousand closes it. */
function combineAtoms(atoms) {
  let total = 0;
  let current = 0;
  for (const [v, kind] of atoms) {
    if (kind === 'unit' || kind === 'ten') current += v;
    else if (kind === 'hundred') current = (current || 1) * 100;
    else if (kind === 'thousand') { total += (current || 1) * 1000; current = 0; }
  }
  return total + current;
}

/** The value of a pure digit token ("21", "1,000", "3.5", "1st"), or null. */
function digitValue(token) {
  const ord = token.match(/^(\d{1,6})(st|nd|rd|th)$/);
  if (ord) return parseInt(ord[1], 10);
  if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(token) || /^\d+(\.\d+)?$/.test(token)) {
    return parseFloat(token.replace(/,/g, ''));
  }
  return null;
}

/**
 * The numeric value of ONE normalised token — a digit string or a
 * number word (compounds included) — or null when the token is not a
 * number in either form.
 */
export function numberValue(token) {
  const t = String(token ?? '').toLowerCase().trim();
  if (!t) return null;
  const dv = digitValue(t);
  if (dv !== null) return dv;
  const atoms = parseAtoms(t);
  return atoms ? combineAtoms(atoms) : null;
}

/** True when both tokens are numbers (in either form) with one value. */
export function numbersEqual(a, b) {
  const x = numberValue(a);
  const y = numberValue(b);
  return x !== null && y !== null && x === y;
}

/**
 * For each token, the value of the number phrase it belongs to, or
 * null. A phrase is a digit token standing alone, or a maximal run of
 * number-word tokens ("twenty one", "one hundred five"); digit tokens
 * never join a word phrase. Non-number tokens get null.
 */
export function phraseSpans(tokens) {
  const spans = new Array(tokens.length).fill(null);
  let i = 0;
  while (i < tokens.length) {
    const dv = digitValue(String(tokens[i] ?? ''));
    if (dv !== null) { spans[i] = dv; i++; continue; }
    let atoms = parseAtoms(String(tokens[i] ?? ''));
    if (!atoms) { i++; continue; }
    let j = i + 1;
    while (j < tokens.length) {
      const next = parseAtoms(String(tokens[j] ?? ''));
      if (!next) break;
      atoms = atoms.concat(next);
      j++;
    }
    const v = combineAtoms(atoms);
    for (let k = i; k < j; k++) spans[k] = v;
    i = j;
  }
  return spans;
}

/** The set of every number-phrase value in a token list. */
export function phraseValues(tokens) {
  return new Set(phraseSpans(tokens).filter((v) => v !== null));
}
