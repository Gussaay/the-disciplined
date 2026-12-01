// The Shadowly method of scoring a shadowed line, as a pure module.
//
// Shadowly never analyses the audio itself: it turns the learner's voice
// into text (there: speech recognition; here: the app's own transcription)
// and compares the TEXT with the target line, forgivingly:
//   - both sides are normalised first (contractions expanded, British
//     spellings Americanised, punctuation and case ignored);
//   - a word counts as said when it appears whole in the transcript, or is
//     at least 80% similar (Levenshtein) to a heard word, or sounds the
//     same (Soundex);
//   - 55–80% similar is "close" (yellow), anything else is a miss (red);
//   - numbers and mid-sentence proper nouns (names) are passed for free;
//   - leniency: when at most a quarter of the line is missed, the misses
//     are downgraded to warnings instead of failures;
//   - the line is passed at 70% correct.

const CONTRACTIONS = {
  "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is', "it's": 'it is',
  "we're": 'we are', "they're": 'they are', "that's": 'that is', "there's": 'there is',
  "what's": 'what is', "let's": 'let us', "i've": 'i have', "we've": 'we have',
  "they've": 'they have', "i'll": 'i will', "you'll": 'you will', "he'll": 'he will',
  "she'll": 'she will', "we'll": 'we will', "they'll": 'they will', "i'd": 'i would',
  "you'd": 'you would', "he'd": 'he would', "she'd": 'she would', "we'd": 'we would',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'can not',
  "couldn't": 'could not', "won't": 'will not', "wouldn't": 'would not',
  "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
  "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not',
  "shouldn't": 'should not', "mustn't": 'must not', "needn't": 'need not',
  "o'clock": 'o clock', "gonna": 'going to', "wanna": 'want to', "gotta": 'got to',
};

const AMERICANIZE = {
  colour: 'color', favourite: 'favorite', behaviour: 'behavior', neighbour: 'neighbor',
  centre: 'center', theatre: 'theater', organise: 'organize', organised: 'organized',
  recognise: 'recognize', travelling: 'traveling', travelled: 'traveled',
  programme: 'program', practise: 'practice', licence: 'license', defence: 'defense',
  realise: 'realize', apologise: 'apologize', finalise: 'finalize', metre: 'meter',
  litre: 'liter', grey: 'gray', cheque: 'check', mum: 'mom',
};

/** One word, normalised: lowercase, contractions expanded by the caller. */
const normWord = (w) => {
  const x = w.toLowerCase().replace(/['']/g, "'").replace(/[^a-z0-9']/g, '');
  return AMERICANIZE[x] || x;
};

/** Split a sentence into normalised words (contractions become two words). */
export function shadowWords(text) {
  const flat = String(text || '')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .toLowerCase()
    .split(/\s+/)
    .flatMap((tok) => {
      const clean = tok.replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, '');
      if (!clean) return [];
      if (CONTRACTIONS[clean]) return CONTRACTIONS[clean].split(' ');
      return [normWord(clean)];
    })
    .filter(Boolean);
  return flat;
}

/** The display tokens of the target line: original words, in order. */
export function targetTokens(text) {
  return String(text || '').split(/\s+/).filter(Boolean).map((raw) => ({
    raw,
    word: normWord(raw.replace(/['']/g, "'")),
  }));
}

export function levenshtein(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

export const similarity = (a, b) => {
  const max = Math.max(a.length, b.length);
  return max === 0 ? 1 : 1 - levenshtein(a, b) / max;
};

const SOUNDEX_CODE = { b: 1, f: 1, p: 1, v: 1, c: 2, g: 2, j: 2, k: 2, q: 2, s: 2, x: 2, z: 2, d: 3, t: 3, l: 4, m: 5, n: 5, r: 6 };
export function soundex(word) {
  const w = String(word || '').toLowerCase().replace(/[^a-z]/g, '');
  if (!w) return '';
  let out = w[0];
  let prev = SOUNDEX_CODE[w[0]] || 0;
  for (let i = 1; i < w.length && out.length < 4; i++) {
    const c = SOUNDEX_CODE[w[i]] || 0;
    if (c && c !== prev) out += c;
    if (w[i] !== 'h' && w[i] !== 'w') prev = c;
  }
  return (out + '000').slice(0, 4).toUpperCase();
}

const isNumber = (w) => /^[0-9]+([.,][0-9]+)?$/.test(w);

/**
 * Score one shadowed line. `heard` is one transcript or a list of
 * alternatives. Returns per-token statuses ('good' | 'close' | 'miss'),
 * the score 0..1, whether the line passed (>= 0.7), and the missed words.
 */
export function scoreShadow(targetText, heard) {
  const alternatives = (Array.isArray(heard) ? heard : [heard]).filter(Boolean).map(shadowWords);
  const tokens = targetTokens(targetText);
  const heardSets = alternatives.map((ws) => new Set(ws));
  const heardAll = alternatives.flat();

  const items = tokens.map((tok, i) => {
    const w = tok.word;
    if (!w) return { ...tok, status: 'good', auto: true };
    if (isNumber(w)) return { ...tok, status: 'good', auto: true };
    // A capitalised word that is not the first word is a name: free pass.
    if (i > 0 && /^[A-Z]/.test(tok.raw.replace(/^[^A-Za-z]+/, ''))) return { ...tok, status: 'good', auto: true };
    if (heardSets.some((s) => s.has(w))) return { ...tok, status: 'good' };
    let best = 0;
    for (const h of heardAll) {
      if (Math.abs(h.length - w.length) > 3) continue;
      const s = similarity(w, h);
      if (s > best) best = s;
      if (best >= 0.8) break;
    }
    if (best >= 0.8) return { ...tok, status: 'good' };
    if (soundex(w) && heardAll.some((h) => soundex(h) === soundex(w))) return { ...tok, status: 'good' };
    if (best >= 0.55) return { ...tok, status: 'close' };
    return { ...tok, status: 'miss' };
  });

  // Leniency: a mostly-right line warns instead of failing its few misses.
  const misses = items.filter((it) => it.status === 'miss').length;
  if (items.length && misses / items.length <= 0.25) {
    for (const it of items) if (it.status === 'miss') it.status = 'close';
  }
  const good = items.filter((it) => it.status === 'good').length;
  const score = items.length ? good / items.length : 0;
  return {
    items,
    score,
    passed: score >= 0.7,
    missedWords: items.filter((it) => it.status !== 'good').map((it) => it.raw.replace(/[^A-Za-z'-]/g, '')).filter(Boolean),
  };
}

// ---------------------------------------------------------------------------
// The synced score book: { [scoreKey]: { [lineIndex]: result } } lives in
// the `shadowScores` store key, which is cloud-mirrored, so a line passed
// on the phone is passed on every device. The stored entry keeps the best
// attempt's words; once a line is passed it stays passed.

export function mergeShadowResult(book, key, idx, result) {
  const prev = book?.[key]?.[idx];
  const keep = prev && prev.score > result.score ? prev : result;
  return {
    ...(book || {}),
    [key]: {
      ...((book && book[key]) || {}),
      [idx]: { ...keep, passed: Boolean(prev?.passed || result.passed) },
    },
  };
}

/** How many of `total` lines are passed under this score key. */
export function shadowPassedCount(book, key, total) {
  const entry = book?.[key] || {};
  let n = 0;
  for (let i = 0; i < total; i++) if (entry[i]?.passed) n++;
  return n;
}

/**
 * One item's performance for the dashboard: how many of its lines were
 * attempted and passed, and the average of the best scores (0..1).
 */
export function shadowPerformance(book, key, total) {
  const entry = book?.[key] || {};
  let attempted = 0;
  let passed = 0;
  let sum = 0;
  for (let i = 0; i < (total || 0); i++) {
    const r = entry[i];
    if (r && typeof r.score === 'number') {
      attempted++;
      sum += r.score;
      if (r.passed) passed++;
    }
  }
  return { attempted, passed, total: total || 0, avg: attempted ? sum / attempted : 0 };
}
