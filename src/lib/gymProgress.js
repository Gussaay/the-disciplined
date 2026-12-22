// Progression extras on top of gym.js: richer per-exercise records
// (heaviest weight, reps at that weight, best estimated 1RM, best single
// set volume), the next-session suggestion with repeat/deload branches,
// swapping a busy machine for another that trains the same muscles, and
// muscle recovery read from the training history. Pure functions over
// the finished sessions list; the body-map region resolver is passed in
// so this file stays free of catalogue data.
import { dayKey, daysBetween } from './dates.js';
import { doneSets, oneRepMax } from './gym.js';
import { makeExercise } from './gymSession.js';
import { primaryMuscle, toolEntries, toolExerciseIds } from './gymTools.js';
import { setVolume } from './dumbbellWeights.js';

const n = (v) => Number(v) || 0;

/**
 * Everything worth celebrating per exercise: the heaviest weight and the
 * most reps done at it, the best estimated 1RM, the biggest single set
 * (weight x reps), and the plain rep/second bests for the other units.
 */
export function exerciseRecords(sessions) {
  const records = {};
  for (const s of sessions || []) {
    for (const e of s.exercises || []) {
      for (const set of doneSets(e)) {
        const r = (records[e.exerciseId] ||= { maxWeight: 0, repsAtMax: 0, best1rm: 0, bestSetVolume: 0, maxReps: 0, maxSeconds: 0, date: s.date });
        const w = n(set.weight);
        const reps = n(set.reps);
        if (w > r.maxWeight) {
          r.maxWeight = w;
          r.repsAtMax = reps;
        } else if (w === r.maxWeight && reps > r.repsAtMax) {
          r.repsAtMax = reps;
        }
        r.best1rm = Math.max(r.best1rm, oneRepMax(w, reps));
        r.bestSetVolume = Math.max(r.bestSetVolume, setVolume(e, set));
        r.maxReps = Math.max(r.maxReps, reps);
        r.maxSeconds = Math.max(r.maxSeconds, n(set.seconds));
        if (s.date > r.date) r.date = s.date;
      }
    }
  }
  return records;
}

/**
 * Does this set beat the exercise's standing record? Returns what kind
 * of record it is — 'weight' (heavier than ever), 'reps' (more reps at
 * the record weight, or a bodyweight rep best), '1rm' (best estimated
 * one-rep max) — or null. A first-ever weighted/rep set counts.
 */
export function checkRecord(record, set) {
  const w = n(set?.weight);
  const reps = n(set?.reps);
  if (!record) {
    if (w > 0 && reps > 0) return 'weight';
    if (reps > 0) return 'reps';
    return null;
  }
  if (w > 0 && reps > 0) {
    if (w > record.maxWeight) return 'weight';
    if (w === record.maxWeight && reps > record.repsAtMax) return 'reps';
    if (oneRepMax(w, reps) > record.best1rm) return '1rm';
    return null;
  }
  if (reps > 0 && reps > record.maxReps) return 'reps';
  return null;
}

/**
 * What to aim for next time, from the last performance. Reaching the top
 * of the rep range on every working set raises the weight one step;
 * nearly there adds a rep; a clear shortfall repeats the same target to
 * consolidate; a bad shortfall drops one step and rebuilds the reps.
 */
export function nextSuggestion(last, { top = 12, step = 2.5 } = {}) {
  if (!last?.sets?.length) return null;
  const weight = Math.max(...last.sets.map((s) => n(s.weight)));
  const atWeight = last.sets.filter((s) => n(s.weight) === weight);
  const minReps = Math.min(...atWeight.map((s) => n(s.reps)));
  if (!weight) return { weight: 0, reps: minReps + 1, kind: 'build' };
  if (minReps >= top) return { weight: weight + step, reps: Math.max(6, top - 4), kind: 'raise' };
  if (minReps >= top - 3) return { weight, reps: minReps + 1, kind: 'build' };
  if (minReps * 2 >= top) return { weight, reps: minReps, kind: 'repeat' };
  if (weight - step <= 0) return { weight, reps: minReps, kind: 'repeat' };
  return { weight: weight - step, reps: Math.max(6, top - 4), kind: 'deload' };
}

/** The smallest sensible weight step for the tool an exercise belongs to. */
export const suggestionStep = (exercise) => (exercise?.equipment === 'dumbbells' ? 2 : 2.5);

/**
 * Machines that could replace `tool` while it is busy: same primary
 * muscle, and not already part of this session's plan.
 */
export function swapCandidates(tool, equipment, session) {
  if (!tool) return [];
  const muscle = primaryMuscle(tool);
  return (equipment || []).filter(
    (t) => t.id !== tool.id && primaryMuscle(t) === muscle && !toolEntries(session, t).length,
  );
}

/**
 * Replace one tool's entries in the session with the new tool's main
 * exercise (the one most trained on it, else its first), started from
 * its last performance. Every other tool's entries — logged sets
 * included — are carried over untouched.
 */
export function swapTool(session, fromTool, toTool, sessions) {
  if (!session || !fromTool || !toTool || fromTool.id === toTool.id) return session;
  if (!toTool.exercises?.length) return session;
  const fromIds = new Set(toolExerciseIds(fromTool));
  const kept = [];
  let insertAt = -1;
  for (const e of session.exercises || []) {
    if (fromIds.has(e.exerciseId)) {
      if (insertAt < 0) insertAt = kept.length;
    } else {
      kept.push(e);
    }
  }
  const per = {};
  for (const s of sessions || []) {
    for (const e of s.exercises || []) {
      if (toTool.exercises.some((x) => x.id === e.exerciseId)) per[e.exerciseId] = (per[e.exerciseId] || 0) + 1;
    }
  }
  const main = [...toTool.exercises].sort((a, b) => (per[b.id] || 0) - (per[a.id] || 0))[0];
  const exercises = [...kept];
  exercises.splice(insertAt < 0 ? exercises.length : Math.min(insertAt, exercises.length), 0, makeExercise(main, sessions || []));
  return {
    ...session,
    exercises,
    ...(session.doneTools ? { doneTools: session.doneTools.filter((id) => id !== fromTool.id) } : {}),
  };
}

/** Recovery band for a muscle last trained `days` days ago. */
export function recoveryStatus(days) {
  if (days == null || days < 0) return 'never';
  if (days <= 1) return 'recovering';
  if (days <= 3) return 'almost';
  return 'ready';
}

/** Per catalogue muscle: when it was last trained and its recovery band. */
export function muscleRecovery(sessions, exerciseIndex, today = dayKey()) {
  const last = {};
  for (const s of sessions || []) {
    if (!s.endedAt) continue;
    for (const e of s.exercises || []) {
      if (!doneSets(e).length) continue;
      const muscle = exerciseIndex?.[e.exerciseId]?.muscle || e.muscle;
      if (!muscle) continue;
      if (!last[muscle] || s.date > last[muscle]) last[muscle] = s.date;
    }
  }
  const out = {};
  for (const [muscle, date] of Object.entries(last)) {
    const days = daysBetween(date, today);
    out[muscle] = { muscle, lastDate: date, daysSince: days, status: recoveryStatus(days) };
  }
  return out;
}

/**
 * Per body-map region: days since a finished set last worked it as a
 * primary muscle. `targets(exerciseId, muscle)` resolves an exercise to
 * its regions (the catalogue's targetsOf).
 */
export function regionRecovery(sessions, targets, today = dayKey()) {
  const last = {};
  for (const s of sessions || []) {
    if (!s.endedAt) continue;
    for (const e of s.exercises || []) {
      if (!doneSets(e).length) continue;
      const { primary } = targets(e.exerciseId, e.muscle) || {};
      for (const region of primary || []) {
        if (!last[region] || s.date > last[region]) last[region] = s.date;
      }
    }
  }
  const out = {};
  for (const [region, date] of Object.entries(last)) {
    const days = daysBetween(date, today);
    out[region] = { daysSince: days, status: recoveryStatus(days) };
  }
  return out;
}
