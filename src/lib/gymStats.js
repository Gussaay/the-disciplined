// Training tracking over time, for the gym dashboard: how each muscle
// group and each machine (tool) is doing week by week — sets, volume,
// sessions, and whether the recent weeks are trending up or down.
// Pure functions over the finished sessions list.
import { addDays, dayKey, fromKey } from './dates.js';
import { doneSets } from './gym.js';

const n = (v) => Number(v) || 0;

/** The Monday (YYYY-MM-DD) of the week containing `key`. */
export function weekStartKey(key) {
  const d = fromKey(key);
  const mondayOffset = (d.getDay() + 6) % 7; // Mon = 0 … Sun = 6
  return addDays(key, -mondayOffset);
}

/** The last `count` weeks, oldest first: [{ start, end }]. */
export function lastWeeks(count = 8, today = dayKey()) {
  const thisStart = weekStartKey(today);
  const out = [];
  for (let i = count - 1; i >= 0; i--) {
    const start = addDays(thisStart, -7 * i);
    out.push({ start, end: addDays(start, 6) });
  }
  return out;
}

const weekIndexOf = (weeks, date) => weeks.findIndex((w) => date >= w.start && date <= w.end);

const setVolume = (set) => n(set.weight) * n(set.reps);

/**
 * Per-muscle tracking: total sets / volume / sessions over the window,
 * the sets done in each week, and a trend (last half of the window vs
 * the first half, in sets). Sorted by sets, biggest first.
 */
export function muscleStats(sessions, exerciseIndex, { weeks: weekCount = 8, today = dayKey() } = {}) {
  const weeks = lastWeeks(weekCount, today);
  const byMuscle = new Map();
  for (const s of sessions || []) {
    if (!s.endedAt) continue;
    const wi = weekIndexOf(weeks, s.date);
    if (wi < 0) continue;
    const seen = new Set();
    for (const e of s.exercises || []) {
      const done = doneSets(e);
      if (!done.length) continue;
      const muscle = exerciseIndex?.[e.exerciseId]?.muscle || e.muscle || 'other';
      const row = byMuscle.get(muscle) || { muscle, sets: 0, volume: 0, sessions: 0, weeklySets: weeks.map(() => 0) };
      row.sets += done.length;
      row.volume += done.reduce((sum, set) => sum + setVolume(set), 0);
      row.weeklySets[wi] += done.length;
      if (!seen.has(muscle)) { row.sessions += 1; seen.add(muscle); }
      byMuscle.set(muscle, row);
    }
  }
  const half = Math.floor(weekCount / 2);
  return [...byMuscle.values()]
    .map((row) => ({
      ...row,
      trend: row.weeklySets.slice(half).reduce((a, b) => a + b, 0) - row.weeklySets.slice(0, half).reduce((a, b) => a + b, 0),
    }))
    .sort((a, b) => b.sets - a.sets);
}

/**
 * Per-tool (machine) tracking: `tools` = [{ id, exerciseIds }]. Only
 * tools used inside the window are returned, most volume first.
 */
export function toolProgress(sessions, tools, { weeks: weekCount = 8, today = dayKey() } = {}) {
  const weeks = lastWeeks(weekCount, today);
  const toolOf = new Map();
  for (const t of tools || []) for (const id of t.exerciseIds || []) toolOf.set(id, t.id);
  const byTool = new Map();
  for (const s of sessions || []) {
    if (!s.endedAt) continue;
    const wi = weekIndexOf(weeks, s.date);
    if (wi < 0) continue;
    const seen = new Set();
    for (const e of s.exercises || []) {
      const toolId = toolOf.get(e.exerciseId);
      if (!toolId) continue;
      const done = doneSets(e);
      if (!done.length) continue;
      const row = byTool.get(toolId) || { toolId, sessions: 0, sets: 0, volume: 0, minutes: 0, km: 0, lastDate: null, weeklyVolume: weeks.map(() => 0) };
      row.sets += done.length;
      for (const set of done) {
        row.volume += setVolume(set);
        row.minutes += n(set.minutes);
        row.km += n(set.km);
      }
      row.weeklyVolume[wi] += done.reduce((sum, set) => sum + setVolume(set), 0);
      if (!seen.has(toolId)) { row.sessions += 1; seen.add(toolId); }
      if (!row.lastDate || s.date > row.lastDate) row.lastDate = s.date;
      byTool.set(toolId, row);
    }
  }
  return [...byTool.values()]
    .map((row) => ({ ...row, km: Math.round(row.km * 10) / 10 }))
    .sort((a, b) => b.volume - a.volume || b.sets - a.sets);
}

/** Total volume per week across everything, oldest first. */
export function weeklyVolume(sessions, { weeks: weekCount = 8, today = dayKey() } = {}) {
  const weeks = lastWeeks(weekCount, today);
  const out = weeks.map((w) => ({ ...w, volume: 0, sets: 0, sessions: 0 }));
  for (const s of sessions || []) {
    if (!s.endedAt) continue;
    const wi = weekIndexOf(weeks, s.date);
    if (wi < 0) continue;
    out[wi].sessions += 1;
    for (const e of s.exercises || []) {
      const done = doneSets(e);
      out[wi].sets += done.length;
      out[wi].volume += done.reduce((sum, set) => sum + setVolume(set), 0);
    }
  }
  return out;
}
