// Explaining ONE wrong word, without any AI: what the learner said
// (the scorer's aligned transcript word), and a short honest reason
// built from simple rules. The categories stay deliberately plain —
// the AI explanation in the card gives the full story; this is the
// instant, offline answer:
//   missing — the word was not said at all;
//   number  — the same number in the other form (10 for ten): the
//             recogniser's spelling choice, counted as the same word;
//   form    — a different form of the same word (meet for met,
//             walked for walk): same stem after stripping common
//             suffixes, or the same consonant skeleton;
//   close   — almost the word: spelled or sounding very near it;
//   wrong   — a different word was said instead.
import { shadowWords, similarity, soundex } from './shadow.js';
import { numberValue, numbersEqual, phraseValues } from './numbers.js';

const SUFFIXES = ['ingly', 'edly', 'ing', 'ed', 'es', 'ly', 'er', 'est', 'ness', 'ment', 'd', 's', 'e'];

/** A rough stem: common endings stripped (with doubled letters undone,
 *  so stopped → stop and bigger → big), never shorter than 3 letters. */
export function stemOf(word) {
  let w = String(word || '').toLowerCase().replace(/[^a-z]/g, '');
  for (let guard = 0; guard < 4; guard++) {
    let stripped = false;
    for (const suf of SUFFIXES) {
      if (w.length - suf.length < 3 || !w.endsWith(suf)) continue;
      if (suf === 's' && w.endsWith('ss')) continue; // class is not cla + s
      w = w.slice(0, -suf.length);
      if (w.length > 3 && /(.)\1$/.test(w) && !'aeiou'.includes(w[w.length - 1])) w = w.slice(0, -1);
      stripped = true;
      break;
    }
    if (!stripped) break;
  }
  return w;
}

/** First letter + consonants: meet and met share "mt", sing/sang "sng". */
export function skeletonOf(word) {
  const w = String(word || '').toLowerCase().replace(/[^a-z]/g, '');
  if (!w) return '';
  return w[0] + w.slice(1).replace(/[aeiou]/g, '');
}

/** True when two different words look like forms of one root word. */
export function sameRootForm(a, b) {
  const x = String(a || '').toLowerCase();
  const y = String(b || '').toLowerCase();
  if (!x || !y || x === y) return false;
  const sx = stemOf(x);
  const sy = stemOf(y);
  if (sx.length >= 3 && sx === sy) return true;
  if (sx.length >= 3 && sy.length >= 3 && (sx.startsWith(sy) || sy.startsWith(sx))) return true;
  const kx = skeletonOf(x);
  return kx.length >= 2 && kx === skeletonOf(y) && Math.min(x.length, y.length) >= 3;
}

const single = (w) => shadowWords(w)[0] || String(w || '').toLowerCase().replace(/[^a-z'-]/g, '');

/**
 * The local verdict for one wrong word. `heard` is the scorer's aligned
 * transcript word, or null when the word was not said.
 * Returns { kind: 'missing'|'number'|'form'|'close'|'wrong', target, heard }.
 */
export function wordFixReason(target, heard) {
  const t = single(target);
  const h = heard ? single(heard) : null;
  if (!h) return { kind: 'missing', target: t, heard: null };
  // Digits and number words are the same word ("10" for "ten") — never
  // call that "a different word entirely".
  if (numbersEqual(t, h)) return { kind: 'number', target: t, heard: h };
  if (sameRootForm(t, h)) return { kind: 'form', target: t, heard: h };
  if (similarity(t, h) >= 0.55 || (soundex(t) && soundex(t) === soundex(h))) {
    return { kind: 'close', target: t, heard: h };
  }
  return { kind: 'wrong', target: t, heard: h };
}

/**
 * The say-the-word drill: did this transcript say the target word?
 * Compares normalised tokens; a number word also passes when the
 * recogniser wrote it as digits (and the reverse). On a miss, `heard`
 * is the closest token the mic picked up — any token it heard, even an
 * unrelated one, so the card can name it; null is reserved for a
 * genuinely empty transcript ("nothing was heard").
 */
export function checkWordAttempt(target, transcript) {
  const t = single(target);
  const heardWords = shadowWords(transcript);
  if (!t) return { ok: false, heard: null };
  if (heardWords.includes(t)) return { ok: true, heard: t };
  const tv = numberValue(t);
  if (tv !== null && phraseValues(heardWords).has(tv)) return { ok: true, heard: t };
  let best = null;
  let bestSim = -1; // -1: the closest heard token wins even at 0 similarity
  for (const h of heardWords) {
    const s = similarity(t, h);
    if (s > bestSim) {
      bestSim = s;
      best = h;
    }
  }
  return { ok: false, heard: best };
}
