// Focus sessions with the cat (the Cat on Chair idea, applied to The
// Disciplined): a Pomodoro timer with a companion — the cat sits with you
// while you focus, and every finished session earns a gift she brings
// you, kept in a collection. This module is the pure logic: the gift
// pool and its weighted draw, the countdown maths over the stored
// session (so it survives navigation and the app being backgrounded),
// and the stats. The timer itself lives in pages/Focus.jsx.
import { dayKey, addDays } from './dates.js';

export const FOCUS_DEFAULTS = {
  focusMin: 25,
  breakMin: 5,
  // A running session: { phase: 'focus' | 'break', endAt, totalSec, tag,
  // paused, remainingMs }. endAt is a wall-clock timestamp, so the
  // countdown is right whenever the page comes back to it.
  active: null,
  history: [], // { key, minutes, tag, at }
  gifts: {}, // giftId -> count collected
  pendingGift: null, // a giftId the cat brought, waiting to be collected
};

export const FOCUS_TAGS = [
  { id: 'study', en: 'Study', ar: 'مذاكرة' },
  { id: 'work', en: 'Work', ar: 'عمل' },
  { id: 'quran', en: 'Quran', ar: 'قرآن' },
  { id: 'english', en: 'English', ar: 'إنجليزية' },
  { id: 'reading', en: 'Reading', ar: 'قراءة' },
];

// The cat's gift pool. `icon` names a lucide component the page maps.
// Weights: commons 18, rares 7, legendaries 2 (of 125) — a crown should
// feel like an event.
export const GIFTS = [
  { id: 'fish', en: 'Fish', ar: 'سمكة', icon: 'Fish', rarity: 'common', weight: 18 },
  { id: 'milk', en: 'Bowl of milk', ar: 'صحن حليب', icon: 'Milk', rarity: 'common', weight: 18 },
  { id: 'cookie', en: 'Cookie', ar: 'بسكويتة', icon: 'Cookie', rarity: 'common', weight: 18 },
  { id: 'bell', en: 'Little bell', ar: 'جرس صغير', icon: 'Bell', rarity: 'common', weight: 18 },
  { id: 'flower', en: 'Flower', ar: 'وردة', icon: 'Flower2', rarity: 'common', weight: 18 },
  { id: 'heart', en: 'Heart', ar: 'قلب', icon: 'Heart', rarity: 'rare', weight: 7 },
  { id: 'star', en: 'Star', ar: 'نجمة', icon: 'Star', rarity: 'rare', weight: 7 },
  { id: 'coffee', en: 'Coffee', ar: 'قهوة', icon: 'Coffee', rarity: 'rare', weight: 7 },
  { id: 'book', en: 'Book', ar: 'كتاب', icon: 'BookOpen', rarity: 'rare', weight: 7 },
  { id: 'moon', en: 'Moon', ar: 'قمر', icon: 'Moon', rarity: 'rare', weight: 7 },
  { id: 'crown', en: 'Crown', ar: 'تاج', icon: 'Crown', rarity: 'legendary', weight: 2 },
  { id: 'gem', en: 'Gem', ar: 'جوهرة', icon: 'Gem', rarity: 'legendary', weight: 2 },
  { id: 'trophy', en: 'Trophy', ar: 'كأس', icon: 'Trophy', rarity: 'legendary', weight: 2 },
];

export const giftById = (id) => GIFTS.find((g) => g.id === id) || null;

/** Draws one gift from the pool; `rand` is injectable for tests. */
export function pickGift(rand = Math.random) {
  const total = GIFTS.reduce((sum, g) => sum + g.weight, 0);
  let roll = rand() * total;
  for (const g of GIFTS) {
    roll -= g.weight;
    if (roll < 0) return g;
  }
  return GIFTS[GIFTS.length - 1];
}

/** Milliseconds left in the stored session (0 when it has run out). */
export function remainingMs(active, now = Date.now()) {
  if (!active) return 0;
  if (active.paused) return Math.max(0, active.remainingMs || 0);
  return Math.max(0, (active.endAt || 0) - now);
}

/** 0..1 of the current phase still to go (what the ring shows). */
export function phaseLeft(active, now = Date.now()) {
  if (!active?.totalSec) return 0;
  return Math.min(1, remainingMs(active, now) / (active.totalSec * 1000));
}

export function formatClock(ms) {
  const sec = Math.ceil(Math.max(0, ms) / 1000);
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** Today / last-7-days minutes and sessions, and the day streak. */
export function focusStats(history = [], now = new Date()) {
  const todayKey = dayKey(now);
  const weekKeys = new Set();
  for (let i = 0; i < 7; i += 1) weekKeys.add(addDays(todayKey, -i));
  let todayMin = 0;
  let todaySessions = 0;
  let weekMin = 0;
  const daysWith = new Set();
  history.forEach((h) => {
    daysWith.add(h.key);
    if (weekKeys.has(h.key)) weekMin += h.minutes || 0;
    if (h.key === todayKey) {
      todayMin += h.minutes || 0;
      todaySessions += 1;
    }
  });
  let key = todayKey;
  if (!daysWith.has(key)) key = addDays(key, -1);
  let streak = 0;
  while (daysWith.has(key)) {
    streak += 1;
    key = addDays(key, -1);
  }
  return { todayMin, todaySessions, weekMin, streak, totalSessions: history.length };
}
