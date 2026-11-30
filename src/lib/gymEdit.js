// Editing finished workouts day by day, the way food is logged: open a
// day, change its sets, add or remove exercises, or delete the workout.
// Pure functions over the sessions list — every edit returns a new list.
// A set counts (for volume, records and the dashboard) when it is done;
// here "done" follows the numbers themselves: a set with reps / seconds
// / minutes filled in is done, an emptied set is not.
import { fromKey, uid } from './dates.js';
import { setComplete } from './gymSession.js';

const mapSession = (sessions, sessionId, fn) =>
  (sessions || []).map((s) => (s.id === sessionId ? fn(s) : s));

const mapExercise = (session, exIdx, fn) => ({
  ...session,
  exercises: (session.exercises || []).map((e, i) => (i === exIdx ? fn(e) : e)),
});

const withDone = (set, unit) => ({ ...set, done: setComplete(set, unit) });

/** A finished workout stamped on a chosen day (midday, one hour). */
export function newDaySession(date, name) {
  const start = fromKey(date);
  start.setHours(12, 0, 0, 0);
  return { id: uid(), date, startedAt: start.getTime(), endedAt: start.getTime() + 60 * 60000, name, exercises: [] };
}

/** Adds an empty finished workout to a day; returns the new list. */
export function addSessionForDay(sessions, date, name) {
  return [newDaySession(date, name), ...(sessions || [])];
}

export function removeSession(sessions, sessionId) {
  return (sessions || []).filter((s) => s.id !== sessionId);
}

/** Appends an exercise entry (from makeExercise) to a day's workout. */
export function appendExercise(sessions, sessionId, entry) {
  const normalised = { ...entry, sets: (entry.sets || []).map((set) => withDone(set, entry.unit)) };
  return mapSession(sessions, sessionId, (s) => ({ ...s, exercises: [...(s.exercises || []), normalised] }));
}

export function removeExercise(sessions, sessionId, exIdx) {
  return mapSession(sessions, sessionId, (s) => ({
    ...s,
    exercises: (s.exercises || []).filter((_, i) => i !== exIdx),
  }));
}

/** Adds a set copying the previous one's numbers (blank when none). */
export function addSetToExercise(sessions, sessionId, exIdx) {
  return mapSession(sessions, sessionId, (s) =>
    mapExercise(s, exIdx, (e) => {
      const prev = e.sets[e.sets.length - 1];
      const copy = prev
        ? { ...prev }
        : e.unit === 'cardio' ? { minutes: '', km: '' } : e.unit === 'time' ? { seconds: '' } : { weight: '', reps: '' };
      return { ...e, sets: [...e.sets, withDone(copy, e.unit)] };
    }),
  );
}

export function removeSet(sessions, sessionId, exIdx, setIdx) {
  return mapSession(sessions, sessionId, (s) =>
    mapExercise(s, exIdx, (e) => ({ ...e, sets: e.sets.filter((_, i) => i !== setIdx) })),
  );
}

/** Changes a set's numbers; its done state follows the numbers. */
export function patchSet(sessions, sessionId, exIdx, setIdx, patch) {
  return mapSession(sessions, sessionId, (s) =>
    mapExercise(s, exIdx, (e) => ({
      ...e,
      sets: e.sets.map((set, i) => (i === setIdx ? withDone({ ...set, ...patch }, e.unit) : set)),
    })),
  );
}
