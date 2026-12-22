// Paired-dumbbell exercises are entered by the weight in ONE hand.
// Two 10 kg dumbbells are therefore logged as 10 kg, while volume and
// the displayed total load use both dumbbells (20 kg). Older records
// were entered as the combined total; conversion below halves those
// weights once and stamps the exercise so it can never be halved again.
import { read, write } from './store.js';

export const PAIR_DUMBBELL_EXERCISES = new Set([
  'db_press',
  'db_shoulder',
  'lateral_raise',
  'db_curl',
  'hammer_curl',
  'lunge',
  'rdl',
]);

const idOf = (exercise) => (typeof exercise === 'string' ? exercise : exercise?.exerciseId || exercise?.id);
const n = (value) => Number(value) || 0;
const round2 = (value) => Math.round(value * 100) / 100;

export const isPairDumbbell = (exercise) => PAIR_DUMBBELL_EXERCISES.has(idOf(exercise));

export const loadFactor = (exercise) => (isPairDumbbell(exercise) ? 2 : 1);

export const totalWeight = (exercise, set) => round2(n(set?.weight) * loadFactor(exercise));

export const setVolume = (exercise, set) => totalWeight(exercise, set) * n(set?.reps);

export const pairDumbbellFields = (exercise) =>
  isPairDumbbell(exercise) ? { weightBasis: 'per-dumbbell', loadFactor: 2 } : {};

/**
 * Convert one old exercise entry from combined dumbbell weight to
 * per-dumbbell weight. Single-dumbbell and already-converted entries
 * are returned unchanged (same reference), which lets callers detect
 * whether anything actually changed.
 */
export function convertExerciseWeights(exercise) {
  if (!exercise || !isPairDumbbell(exercise)) return exercise;
  if (exercise.weightBasis === 'per-dumbbell') {
    return exercise.loadFactor === 2 ? exercise : { ...exercise, loadFactor: 2 };
  }
  return {
    ...exercise,
    ...pairDumbbellFields(exercise),
    sets: (exercise.sets || []).map((set) => {
      if (set?.weight === '' || set?.weight == null) return set;
      const weight = Number(set.weight);
      return Number.isFinite(weight) ? { ...set, weight: round2(weight / 2) } : set;
    }),
  };
}

export function convertSessionWeights(session) {
  if (!session?.exercises) return session;
  let changed = false;
  const exercises = session.exercises.map((exercise) => {
    const converted = convertExerciseWeights(exercise);
    if (converted !== exercise) changed = true;
    return converted;
  });
  return changed ? { ...session, exercises } : session;
}

export function convertSessionsWeights(sessions) {
  if (!Array.isArray(sessions)) return sessions;
  let changed = false;
  const converted = sessions.map((session) => {
    const next = convertSessionWeights(session);
    if (next !== session) changed = true;
    return next;
  });
  return changed ? converted : sessions;
}

/** Convert a value arriving for one of the two gym store keys. */
export function convertGymStoreValue(key, value) {
  if (key === 'gymSessions') return convertSessionsWeights(value);
  if (key === 'gymActive') return convertSessionWeights(value);
  return value;
}

/**
 * One-time local migration, run before first render. Writing through
 * the normal store keeps the converted copy on the device immediately
 * and lets cloud sync mirror it when a connection is available.
 */
export function migrateDumbbellWeights() {
  let changed = 0;
  for (const key of ['gymSessions', 'gymActive']) {
    const current = read(key);
    const converted = convertGymStoreValue(key, current);
    if (converted !== current) {
      write(key, converted);
      changed += 1;
    }
  }
  return changed;
}
