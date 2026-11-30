// Guided pelvic-floor (Kegel) training, on the standard physiotherapy
// pattern: slow squeezes held for a few seconds with the same time to
// relax, plus quick flicks (one second on, one second off), in levels
// that grow the hold from 3 to 10 seconds. Pure functions, tested.

export const KEGEL_LEVELS = [
  { name: { en: 'Foundation', ar: 'الأساس' }, hold: 3, rest: 3, slow: 8, quick: 5 },
  { name: { en: 'Strength', ar: 'القوة' }, hold: 5, rest: 5, slow: 10, quick: 10 },
  { name: { en: 'Endurance', ar: 'التحمّل' }, hold: 8, rest: 8, slow: 10, quick: 10 },
  { name: { en: 'Mastery', ar: 'الإتقان' }, hold: 10, rest: 10, slow: 12, quick: 15 },
];

/**
 * One guided session as a list of phases:
 * [{ kind: 'hold' | 'rest' | 'quick-hold' | 'quick-rest', seconds }].
 * Slow squeezes first (hold, then the same time resting), then the
 * quick flicks, then a final rest so the muscle fully lets go.
 */
export function kegelPlan(levelIndex) {
  const level = KEGEL_LEVELS[Math.max(0, Math.min(KEGEL_LEVELS.length - 1, levelIndex || 0))];
  const phases = [];
  for (let i = 0; i < level.slow; i += 1) {
    phases.push({ kind: 'hold', seconds: level.hold });
    phases.push({ kind: 'rest', seconds: level.rest });
  }
  for (let i = 0; i < level.quick; i += 1) {
    phases.push({ kind: 'quick-hold', seconds: 1 });
    phases.push({ kind: 'quick-rest', seconds: 1 });
  }
  phases.push({ kind: 'rest', seconds: 10 });
  return phases;
}

export const planSeconds = (plan) => (plan || []).reduce((sum, p) => sum + (p.seconds || 0), 0);

/** Consecutive days with at least one finished session, ending today (or yesterday). */
export function kegelStreak(log, todayKey, dayBefore) {
  let streak = 0;
  let cursor = (log || {})[todayKey] ? todayKey : dayBefore(todayKey);
  while (cursor && (log || {})[cursor]) {
    streak += 1;
    cursor = dayBefore(cursor);
  }
  return streak;
}
