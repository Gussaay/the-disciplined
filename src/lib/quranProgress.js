// Moving the bookmark and counting the day's verses. Reading forward inside a
// surah adds the verses passed; opening another surah counts from its start.
// Moving the bookmark backwards never takes verses away.
export function moveBookmark(quran = {}, surah, ayah, today) {
  const last = quran.last;
  const gained = last && last.s === surah ? Math.max(0, ayah - last.a) : ayah;
  return {
    ...quran,
    last: { s: surah, a: ayah },
    log: { ...(quran.log || {}), [today]: (Number(quran.log?.[today]) || 0) + gained },
  };
}

// The khatma: one full reading of the Qur'an, tracked by where the bookmark
// stands. The verse counts and the 30 juz boundaries are the standard Ḥafṣ /
// Madinah muṣḥaf reference data (the same division published in Tanzil's
// metadata) — reference facts, implemented here in the app's own code.
export const SURAHS_N = [
  7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128, 111, 110, 98, 135,
  112, 78, 118, 64, 77, 227, 93, 88, 69, 60, 34, 30, 73, 54, 45, 83, 182, 88, 75, 85, 54, 53,
  89, 59, 37, 35, 38, 29, 18, 45, 60, 49, 62, 55, 78, 96, 29, 22, 24, 13, 14, 11, 11, 18, 12,
  12, 30, 52, 52, 44, 28, 28, 20, 56, 40, 31, 50, 40, 46, 42, 29, 19, 36, 25, 22, 17, 19, 26,
  30, 20, 15, 21, 11, 8, 8, 19, 5, 8, 8, 11, 11, 8, 3, 9, 5, 4, 7, 3, 6, 3, 5, 4, 5, 6,
];

export const TOTAL_VERSES = SURAHS_N.reduce((s, n) => s + n, 0);

// [surah, ayah] at which each of the 30 ajza begins.
export const JUZ_STARTS = [
  [1, 1], [2, 142], [2, 253], [3, 93], [4, 24], [4, 148], [5, 82], [6, 111], [7, 88], [8, 41],
  [9, 93], [11, 6], [12, 53], [15, 1], [17, 1], [18, 75], [21, 1], [23, 1], [25, 21], [27, 56],
  [29, 46], [33, 31], [36, 28], [39, 32], [41, 47], [46, 1], [51, 31], [58, 1], [67, 1], [78, 1],
];

// The traditional name of each juz, from its opening words.
export const JUZ_NAMES = [
  'آلم', 'سيقول', 'تلك الرسل', 'لن تنالوا', 'والمحصنات', 'لا يحب الله', 'وإذا سمعوا', 'ولو أننا',
  'قال الملأ', 'واعلموا', 'يعتذرون', 'وما من دابة', 'وما أبرئ', 'ربما', 'سبحان الذي', 'قال ألم',
  'اقترب للناس', 'قد أفلح', 'وقال الذين', 'أمن خلق', 'اتل ما أوحي', 'ومن يقنت', 'وما لي',
  'فمن أظلم', 'إليه يرد', 'حم', 'قال فما خطبكم', 'قد سمع الله', 'تبارك الذي', 'عم يتساءلون',
];

const BEFORE = [0];
for (const n of SURAHS_N) BEFORE.push(BEFORE[BEFORE.length - 1] + n);

/** Verses in all the surahs before `surah` (1-based). */
export function versesBefore(surah) {
  return BEFORE[Math.min(Math.max(surah, 1), 114) - 1] || 0;
}

/** Verses read when the bookmark stands at this verse (ayah 0 = not started). */
export function positionIndex(surah, ayah) {
  return versesBefore(surah) + Math.max(0, ayah || 0);
}

// Absolute verse index (1-based) at which each juz begins.
const JUZ_START_IDX = JUZ_STARTS.map(([s, a]) => positionIndex(s, a - 1) + 1);

/** The juz (1–30) a verse belongs to. */
export function juzOf(surah, ayah) {
  const idx = Math.max(1, positionIndex(surah, ayah));
  let juz = 1;
  for (let j = 0; j < 30; j += 1) if (idx >= JUZ_START_IDX[j]) juz = j + 1;
  return juz;
}

/**
 * Where the current khatma stands, from the bookmark. `read` counts the verses
 * up to the bookmark; standing at the last verse of An-Nas completes it.
 */
export function khatmaProgress(quran = {}) {
  const last = quran.last;
  const read = last ? positionIndex(last.s, last.a) : 0;
  const juz = last ? juzOf(last.s, Math.max(1, last.a)) : 1;
  const juzStart = JUZ_START_IDX[juz - 1];
  const juzEnd = juz < 30 ? JUZ_START_IDX[juz] - 1 : TOTAL_VERSES;
  const inJuz = Math.max(0, read - (juzStart - 1));
  const juzSize = juzEnd - juzStart + 1;
  return {
    read,
    total: TOTAL_VERSES,
    percent: Math.round((read / TOTAL_VERSES) * 1000) / 10,
    juz,
    juzName: JUZ_NAMES[juz - 1],
    inJuz,
    juzSize,
    juzPercent: Math.round((inJuz / juzSize) * 100),
    remaining: TOTAL_VERSES - read,
    done: read >= TOTAL_VERSES,
    khatmas: Array.isArray(quran.khatmas) ? quran.khatmas.length : 0,
  };
}

/** Whole days of reading left at `goalPerDay` verses a day. */
export function daysToFinish(remaining, goalPerDay) {
  const goal = Number(goalPerDay) || 0;
  if (remaining <= 0) return 0;
  return goal > 0 ? Math.ceil(remaining / goal) : null;
}

/** Record a finished khatma and clear the bookmark for the next one. */
export function finishKhatma(quran = {}, today) {
  return {
    ...quran,
    last: null,
    khatmas: [...(Array.isArray(quran.khatmas) ? quran.khatmas : []), today],
  };
}
