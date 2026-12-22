// Building and editing the workout in progress. The draft lives under
// `gymActive`; every completed set is also written at once into
// `gymSessions` on this device, then mirrored by the normal cloud sync.
import { dayKey, uid } from './dates.js';
import { lastPerformance } from './gym.js';
import { pairDumbbellFields } from './dumbbellWeights.js';

const blank = (unit) =>
  unit === 'cardio' ? { minutes: '', km: '', done: false }
    : unit === 'time' ? { seconds: '', done: false }
      : { weight: '', reps: '', done: false };

/**
 * An exercise ready to log. Sets start from what was done last time (same
 * number of sets, same weights) so the person only confirms or improves.
 */
export function makeExercise(exercise, sessions) {
  const unit = exercise.unit || 'kg';
  const last = lastPerformance(sessions, exercise.id);
  const sets = last
    ? last.sets.map((s) => ({ ...blank(unit), ...(unit === 'cardio' || unit === 'time' ? {} : { weight: s.weight ?? '' }) }))
    : Array.from({ length: unit === 'cardio' ? 1 : 3 }, () => blank(unit));
  return {
    exerciseId: exercise.id,
    unit,
    muscle: exercise.muscle,
    ...pairDumbbellFields(exercise),
    // Exercises that are not in the catalogue (described by the AI) carry their own texts.
    ...(exercise.custom ? { name: exercise.name, how: exercise.how } : {}),
    sets,
  };
}

export function newSession(name, exercises, sessions) {
  const now = Date.now();
  return { id: uid(), date: dayKey(new Date(now)), startedAt: now, name, exercises: exercises.map((e) => makeExercise(e, sessions)) };
}

export const addSet = (exercise) => {
  const prev = exercise.sets[exercise.sets.length - 1];
  const next = { ...blank(exercise.unit), ...(prev && 'weight' in prev ? { weight: prev.weight, reps: prev.reps } : {}) };
  return { ...exercise, sets: [...exercise.sets, { ...next, done: false }] };
};

/** A set counts when it has what its kind needs (reps, seconds or minutes). */
export function setComplete(set, unit) {
  if (unit === 'cardio') return Number(set.minutes) > 0;
  if (unit === 'time') return Number(set.seconds) > 0;
  return Number(set.reps) > 0;
}

const completedSets = (exercise) =>
  (exercise?.sets || []).filter((s) => s.done && setComplete(s, exercise.unit));

const latestTime = (values) => Math.max(0, ...values.map((v) => Number(v) || 0));

/** When an exercise was completed, if every planned set is done or it was
 * explicitly marked finished. Partial work still saves set by set. */
export function exerciseCompletedAt(exercise, markedFinished = false) {
  const done = completedSets(exercise);
  if (!done.length) return 0;
  const allDone = exercise.sets.length > 0 && exercise.sets.every((s) => s.done && setComplete(s, exercise.unit));
  if (!allDone && !markedFinished && !exercise.completedAt) return 0;
  return latestTime([exercise.completedAt, ...done.map((s) => s.completedAt)]);
}

/**
 * The history record for the workout so far. It is written immediately on
 * the device (and then synced) whenever a set/exercise is completed, so
 * forgetting the final Finish button cannot lose work or leave a timer
 * running for days. `endedAt` is the last completed work, not the time
 * somebody remembered to close the screen.
 */
export function savedSession(session, hr, now = Date.now()) {
  if (!session) return null;
  const doneTools = new Set(session.doneTools || []);
  const exercises = (session.exercises || [])
    .map((e) => {
      const sets = completedSets(e);
      if (!sets.length) return null;
      const marked = doneTools.has(e.exerciseId);
      const completedAt = exerciseCompletedAt(e, marked);
      const savedAt = latestTime(sets.map((s) => s.completedAt)) || now;
      return { ...e, sets, savedAt, ...(completedAt ? { completedAt } : { completedAt: undefined }) };
    })
    .filter(Boolean);
  if (!exercises.length) return null;
  const endedAt = latestTime(exercises.flatMap((e) => [e.completedAt, e.savedAt, ...e.sets.map((s) => s.completedAt)])) || now;
  const { openToolId, doneTools: _doneTools, ...rest } = session;
  return {
    ...rest,
    exercises,
    endedAt,
    savedAt: now,
    ...(hr?.n ? { hr: { avg: hr.avg, max: hr.max } } : {}),
  };
}

/** Insert/update the one history record for this workout; never duplicate it. */
export function upsertSavedSession(sessions, saved, sessionId = saved?.id) {
  const rest = (sessions || []).filter((s) => s.id !== sessionId);
  return saved ? [saved, ...rest] : rest;
}

/** Drops unfinished sets and empty exercises. Closing late does not move
 * the end time past the last completed exercise. */
export function finishSession(session, hr, now = Date.now()) {
  return savedSession(session, hr, now) || { ...session, exercises: [], endedAt: now };
}

/** A draft from a previous day is closed at its last completed work. */
export function staleSession(session, now = Date.now()) {
  if (!session) return false;
  const date = session.date || (session.startedAt ? dayKey(new Date(session.startedAt)) : '');
  return Boolean(date && date < dayKey(new Date(now)));
}

export function customExercise(name, muscle, how) {
  return { id: `custom:${name.trim().toLowerCase()}`, custom: true, name, muscle: muscle || '', how: how || '', unit: 'kg' };
}
