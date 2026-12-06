// The assessment: a handful of answers become a level and a ready weekly
// programme, generated from the gym catalogue — no waiting for a coach to
// write one. Pure functions; the page collects the answers, this file does
// the thinking. The programme day is a list of catalogue tools, each with
// the one exercise of that tool the day is built around (exerciseId rides
// along so a session can start from the day directly).
import { EQUIPMENT, EXERCISES } from '../data/equipment.js';
import { addSet, newSession } from './gymSession.js';

export const LEVELS = ['beginner', 'intermediate', 'advanced'];

// Points per answer: training history counts most, current strength backs
// it up. Experience 'never' always starts as a beginner, however fit —
// gym movements are a skill of their own.
const EXPERIENCE_POINTS = { never: 0, lt6: 1, m6_24: 2, gt24: 3 };
const PUSHUP_POINTS = { none: 0, some: 1, many: 2, lots: 3 };

/** Answers -> { level, score }. Missing answers read as a fresh beginner. */
export function assessLevel(answers) {
  const a = answers || {};
  const score = (EXPERIENCE_POINTS[a.experience] ?? 0) + (PUSHUP_POINTS[a.pushups] ?? 0);
  let level = score >= 5 ? 'advanced' : score >= 3 ? 'intermediate' : 'beginner';
  if (!a.experience || a.experience === 'never') level = 'beginner';
  return { level, score };
}

// Sets x rep range per goal; the level trims a set for beginners and adds
// one for advanced lifters on the heavy goals.
const GOAL_WORK = {
  strength: { sets: 4, reps: '4–6' },
  muscle: { sets: 4, reps: '8–12' },
  fat: { sets: 3, reps: '12–15' },
  fitness: { sets: 3, reps: '10–15' },
};

export function workFor(goal, level) {
  const base = GOAL_WORK[goal] || GOAL_WORK.muscle;
  let sets = base.sets;
  if (level === 'beginner') sets -= 1;
  if (level === 'advanced' && (goal === 'strength' || goal === 'muscle')) sets += 1;
  return { sets: Math.min(5, Math.max(2, sets)), reps: base.reps };
}

// Which catalogue tools each equipment answer can use. Anything else in
// the gym answer means the whole catalogue.
const GEAR_TOOLS = {
  gym: null,
  dumbbells: ['dumbbells', 'bodyweight', 'bands'],
  bodyweight: ['bodyweight', 'bands'],
};

// Exercises kept out when a body area needs care: heavy spinal loading
// for a bad back, deep knee work for bad knees, pressing overhead or
// heavy chest/shoulder loading for bad shoulders. Conservative on
// purpose — the safe exercise on the same tool is used instead.
export const RISKY = {
  back: ['squat', 'deadlift', 'barbell_row', 'rdl', 'kb_swing', 'tbar_row', 'ohp'],
  knees: ['squat', 'smith_squat', 'goblet_squat', 'bw_squat', 'lunge', 'leg_press', 'leg_extension', 'burpee', 'stairs'],
  shoulders: ['ohp', 'db_shoulder', 'machine_shoulder_press', 'bench_press', 'incline_bench', 'smith_bench', 'dip', 'assisted_dip', 'lateral_raise', 'skull_crusher'],
};

/**
 * The usable (tool, exercise) pairs for an equipment answer and a list of
 * limitations, in catalogue order. Timed and cardio pieces are skipped —
 * a programme day is built from sets and reps.
 */
export function candidatePool(gear, limitations) {
  const allowed = GEAR_TOOLS[gear] || null;
  const banned = new Set((limitations || []).flatMap((key) => RISKY[key] || []));
  const pool = [];
  for (const tool of EQUIPMENT) {
    if (allowed && !allowed.includes(tool.id)) continue;
    for (const exercise of tool.exercises) {
      if (exercise.unit === 'cardio' || exercise.unit === 'time') continue;
      if (banned.has(exercise.id)) continue;
      pool.push({ toolId: tool.id, exerciseId: exercise.id, muscle: exercise.muscle });
    }
  }
  return pool;
}

// Muscle groups per kind of day, in picking order (big muscles first).
const FOCUS_MUSCLES = {
  full: ['legs', 'back', 'chest', 'glutes', 'shoulders', 'biceps', 'triceps', 'core'],
  push: ['chest', 'shoulders', 'triceps'],
  pull: ['back', 'biceps', 'shoulders'],
  legs: ['legs', 'glutes', 'core'],
  upper: ['chest', 'back', 'shoulders', 'biceps', 'triceps'],
  lower: ['legs', 'glutes', 'core'],
};

const DAY_NAMES = {
  push: { nameEn: 'Push', nameAr: 'دفع' },
  pull: { nameEn: 'Pull', nameAr: 'سحب' },
  legs: { nameEn: 'Legs', nameAr: 'أرجل' },
  upper: { nameEn: 'Upper', nameAr: 'علوي' },
  lower: { nameEn: 'Lower', nameAr: 'سفلي' },
};
const LETTERS = [['A', 'أ'], ['B', 'ب'], ['C', 'ج']];

/** The week's shape: which kind of day in which order. */
function daySpecs(daysPerWeek, level) {
  const named = (focus, n) => ({
    focus,
    nameEn: n ? `${DAY_NAMES[focus].nameEn} ${n}` : DAY_NAMES[focus].nameEn,
    nameAr: n ? `${DAY_NAMES[focus].nameAr} ${n}` : DAY_NAMES[focus].nameAr,
  });
  const full = (i) => ({ focus: 'full', nameEn: `Full body ${LETTERS[i][0]}`, nameAr: `الجسم كامل ${LETTERS[i][1]}` });
  switch (daysPerWeek) {
    case 2: return [full(0), full(1)];
    case 4: return [named('upper', 1), named('lower', 1), named('upper', 2), named('lower', 2)];
    case 5: return [named('push'), named('pull'), named('legs'), named('upper'), named('lower')];
    default: return level === 'advanced' ? [named('push'), named('pull'), named('legs')] : [full(0), full(1), full(2)];
  }
}

/**
 * Pick one day's items: one exercise per focus muscle first, then second
 * picks until the day is full. Exercises used on the previous day of the
 * same focus (and the day before) are avoided while alternatives exist,
 * and a tool already picked today is passed over for a fresh one.
 */
function pickDay(pool, focus, count, avoid) {
  const byMuscle = new Map();
  for (const c of pool) {
    if (!byMuscle.has(c.muscle)) byMuscle.set(c.muscle, []);
    byMuscle.get(c.muscle).push(c);
  }
  const items = [];
  const usedExercises = new Set();
  const usedTools = new Set();
  const take = (muscle) => {
    const options = (byMuscle.get(muscle) || []).filter((c) => !usedExercises.has(c.exerciseId));
    if (!options.length) return false;
    const ranked = [...options].sort((x, y) =>
      (usedTools.has(x.toolId) - usedTools.has(y.toolId)) || (avoid.has(x.exerciseId) - avoid.has(y.exerciseId)));
    const pick = ranked[0];
    usedExercises.add(pick.exerciseId);
    usedTools.add(pick.toolId);
    items.push(pick);
    return true;
  };
  const muscles = FOCUS_MUSCLES[focus] || FOCUS_MUSCLES.full;
  for (const muscle of muscles) {
    if (items.length >= count) break;
    take(muscle);
  }
  for (const muscle of muscles) {
    if (items.length >= count) break;
    take(muscle);
  }
  return items;
}

/** Answers -> the saved programme object for the `program` store. */
export function generateProgram(answers, now = Date.now()) {
  const a = answers || {};
  const { level } = assessLevel(a);
  const daysPerWeek = [2, 3, 4, 5].includes(a.days) ? a.days : 3;
  const goal = GOAL_WORK[a.goal] ? a.goal : 'muscle';
  const gear = GEAR_TOOLS[a.gear] !== undefined ? a.gear : 'gym';
  const limitations = (Array.isArray(a.limitations) ? a.limitations : []).filter((key) => RISKY[key]);
  const work = workFor(goal, level);
  const pool = candidatePool(gear, limitations);
  const perDay = level === 'beginner' ? 4 : level === 'advanced' ? 6 : 5;
  const lastByFocus = {};
  let previous = new Set();
  const days = daySpecs(daysPerWeek, level).map((spec) => {
    const avoid = new Set([...(lastByFocus[spec.focus] || []), ...previous]);
    const picked = pickDay(pool, spec.focus, perDay, avoid);
    const ids = picked.map((c) => c.exerciseId);
    lastByFocus[spec.focus] = ids;
    previous = new Set(ids);
    return {
      nameEn: spec.nameEn,
      nameAr: spec.nameAr,
      items: picked.map((c) => ({ toolId: c.toolId, exerciseId: c.exerciseId, sets: work.sets, reps: work.reps })),
    };
  });
  return { level, goal, daysPerWeek, equipment: gear, limitations, days, nextDayIndex: 0, createdAt: now };
}

/**
 * A workout ready to start from one programme day: the day's exercises at
 * the prescribed number of sets (weights pre-filled from last time by the
 * usual session builder), each entry carrying its rep target, and the day
 * index riding on the session so finishing it moves the programme on.
 */
export function startProgramDay(program, dayIndex, sessions) {
  const day = program?.days?.[dayIndex];
  if (!day) return null;
  const exercises = day.items.map((item) => EXERCISES[item.exerciseId]).filter(Boolean);
  if (!exercises.length) return null;
  const session = newSession({ en: day.nameEn, ar: day.nameAr }, exercises, sessions || []);
  const byId = new Map(day.items.map((item) => [item.exerciseId, item]));
  session.exercises = session.exercises.map((entry) => {
    const item = byId.get(entry.exerciseId);
    if (!item) return entry;
    let next = entry;
    while (next.sets.length < item.sets) next = addSet(next);
    if (next.sets.length > item.sets) next = { ...next, sets: next.sets.slice(0, Math.max(1, item.sets)) };
    return { ...next, targetReps: item.reps };
  });
  return { ...session, programDay: dayIndex };
}
