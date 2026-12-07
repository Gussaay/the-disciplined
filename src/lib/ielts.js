// The IELTS section's pure pieces: band maths, the expected-band
// derivation, unit progress keeping, and the vocabulary quiz builder.
//
// Band conversion is APPROXIMATE by design: real IELTS converts a raw
// score out of 40 with tables that vary slightly by test version. Our
// practice sets are shorter, so scores are first turned into a
// percentage and then mapped with the table below — close to the
// published Academic conversions (e.g. ~75% ≈ band 7 listening), and
// labelled "approximate" everywhere the app shows it.
import { dayKey } from './dates.js';

/** Rounds to the nearest half band, clamped to the 1–9 scale. */
export function roundBand(x) {
  const n = Number(x);
  if (!Number.isFinite(n)) return 0;
  return Math.max(1, Math.min(9, Math.round(n * 2) / 2));
}

// Percentage → band, highest first. Tuned to the usual published
// conversions for Listening and Academic Reading.
const BAND_TABLE = [
  [93, 9], [89, 8.5], [85, 8], [80, 7.5], [74, 7], [67, 6.5],
  [60, 6], [53, 5.5], [46, 5], [39, 4.5], [32, 4], [25, 3.5], [18, 3],
];

/** Approximate band for a percentage score (0–100). */
export function percentToBand(pct) {
  const p = Math.max(0, Math.min(100, Number(pct) || 0));
  for (const [min, band] of BAND_TABLE) if (p >= min) return band;
  return 2.5;
}

/** Approximate band for `score` correct answers out of `total`. */
export function scoreToBand(score, total) {
  const t = Number(total) || 0;
  if (t <= 0) return 0;
  return percentToBand(((Number(score) || 0) / t) * 100);
}

/**
 * Expected band per skill: the band of the person's MOST RECENT saved
 * result in that skill (results are appended in order, so the last
 * matching entry wins). `overall` is the rounded mean of whichever
 * skills have a band. Skills with no result yet come back null.
 */
export function expectedBands(results) {
  const out = { listening: null, reading: null, writing: null, speaking: null, overall: null };
  for (const r of Array.isArray(results) ? results : []) {
    if (r && out[r.skill] !== undefined && Number(r.band) > 0) out[r.skill] = Number(r.band);
  }
  const present = ['listening', 'reading', 'writing', 'speaking'].map((k) => out[k]).filter((b) => b != null);
  if (present.length) out.overall = roundBand(present.reduce((s, b) => s + b, 0) / present.length);
  return out;
}

/** Appends a result, newest last, keeping the list bounded. */
export function addResult(results, entry) {
  const list = Array.isArray(results) ? results : [];
  return [...list, { at: dayKey(), ...entry }].slice(-200);
}

// --- Unit progress (ieltsProgress store) --------------------------------
// Shape: { units: { [unitId]: { steps: { learn, shadow, make, quiz,
// task }, bestQuiz: <0-8> } } }. Every helper returns a new object.

export const UNIT_STEPS = ['learn', 'shadow', 'make', 'quiz', 'task'];

export function unitProgress(progress, unitId) {
  return progress?.units?.[unitId] || { steps: {}, bestQuiz: 0 };
}

export function markUnitStep(progress, unitId, step) {
  const base = progress && typeof progress === 'object' ? progress : {};
  const cur = unitProgress(base, unitId);
  if (cur.steps?.[step]) return base;
  return {
    ...base,
    units: { ...(base.units || {}), [unitId]: { ...cur, steps: { ...(cur.steps || {}), [step]: true } } },
  };
}

/** Keeps the best quiz score per unit; a finished quiz also ticks the step. */
export function recordQuizScore(progress, unitId, score) {
  const base = progress && typeof progress === 'object' ? progress : {};
  const cur = unitProgress(base, unitId);
  const best = Math.max(Number(cur.bestQuiz) || 0, Math.max(0, Math.min(8, Number(score) || 0)));
  return {
    ...base,
    units: {
      ...(base.units || {}),
      [unitId]: { ...cur, bestQuiz: best, steps: { ...(cur.steps || {}), quiz: true } },
    },
  };
}

export function stepsDone(progress, unitId) {
  const steps = unitProgress(progress, unitId).steps || {};
  return UNIT_STEPS.filter((s) => steps[s]).length;
}

// --- Vocabulary quiz builder --------------------------------------------
// Eight questions per unit, built deterministically from the unit's own
// words: four "what does X mean" (Arabic meanings as options) and four
// gap-fills (the word's example sentence with the word blanked). A
// small seeded shuffle keeps the order stable between renders.

function seededRandom(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function shuffled(items, rand) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function hashCode(text) {
  let h = 5381;
  const s = String(text || '');
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h;
}

const blankOut = (sentence, word) =>
  String(sentence || '').replace(new RegExp(word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '_____');

export function buildVocabQuiz(unit) {
  const words = unit?.words || [];
  if (words.length < 4) return [];
  const rand = seededRandom(hashCode(unit.id));
  const picked = shuffled(words, rand).slice(0, 8);
  const questions = picked.map((w, i) => {
    const distractors = shuffled(words.filter((x) => x.w !== w.w), rand).slice(0, 3);
    if (i % 2 === 0) {
      const options = shuffled([w, ...distractors], rand);
      return {
        q: `What does “${w.w}” mean?`,
        options: options.map((o) => o.ar),
        answer: options.indexOf(w),
        why: `${w.w} — ${w.meaning}`,
      };
    }
    const options = shuffled([w, ...distractors], rand);
    return {
      q: blankOut(w.example, w.w),
      options: options.map((o) => o.w),
      answer: options.indexOf(w),
      why: w.example,
    };
  });
  return questions.slice(0, 8);
}
