// Agenda-style daily habits: pure helpers (original implementation).
import { addDays, dayKey, daysBetween, fromKey, lastDays } from './dates.js';

export const DEFAULT_HABITS = [
  { id: 'wird', icon: '📖', en: 'Quran wird', ar: 'ورد القرآن', log: {} },
  { id: 'azkar', icon: '🤲', en: 'Morning azkar', ar: 'أذكار الصباح', log: {} },
  { id: 'walk', icon: '🚶', en: 'Daily walk', ar: 'المشي يومياً', log: {} },
  { id: 'plan', icon: '📝', en: 'Plan the day', ar: 'التخطيط لليوم', log: {} },
  { id: 'water', icon: '💧', en: 'Drink water', ar: 'شرب ماء', log: {} },
];

export function timeLeftToday(now = new Date()) {
  const end = new Date(now); end.setHours(24, 0, 0, 0);
  const ms = Math.max(0, end - now);
  return { hours: Math.floor(ms / 3600000), minutes: Math.floor((ms % 3600000) / 60000) };
}

export function weekKeys(today = dayKey()) {
  // Sunday-start week containing today, like the reference layout.
  const d = new Date(`${today}T12:00:00`);
  const start = addDays(today, -d.getDay());
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}

export function habitStats(habit, today = dayKey()) {
  const log = habit?.log || {};
  const keys = Object.keys(log).sort();
  const completed = keys.filter((k) => log[k]?.done).length;
  const missed = keys.filter((k) => k < today && !log[k]?.done).length;
  const seconds = keys.reduce((s, k) => s + (Number(log[k]?.seconds) || 0), 0);
  const sessions = keys.filter((k) => (Number(log[k]?.seconds) || 0) > 0).length;
  const due = completed + missed;
  return {
    completed, missed, seconds,
    averageSeconds: sessions ? Math.round(seconds / sessions) : 0,
    percent: due ? Math.round((completed / due) * 100) : (log[today]?.done ? 100 : 0),
    doneToday: Boolean(log[today]?.done),
  };
}

export function todayPercent(habits, today = dayKey()) {
  if (!habits?.length) return 0;
  return Math.round((habits.filter((h) => h.log?.[today]?.done).length / habits.length) * 100);
}

export function toggleHabit(habits, id, today = dayKey(), seconds = 0) {
  return habits.map((h) => {
    if (h.id !== id) return h;
    const cur = h.log?.[today] || {};
    return { ...h, log: { ...h.log, [today]: { ...cur, done: !cur.done, seconds: (Number(cur.seconds) || 0) + seconds } } };
  });
}

export function addSession(habits, id, seconds, today = dayKey()) {
  return habits.map((h) => {
    if (h.id !== id) return h;
    const cur = h.log?.[today] || {};
    return { ...h, log: { ...h.log, [today]: { ...cur, seconds: (Number(cur.seconds) || 0) + Math.max(0, Math.round(seconds)) } } };
  });
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.round(seconds || 0));
  const p = (n) => String(n).padStart(2, '0');
  return `${p(Math.floor(s / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`;
}

// The focus plan only applies to a habit that is recorded here. Water,
// Quran and azkar have other trackers, and this agenda cannot infer prayer
// times, exemptions or observance from its checkboxes.
const SEPARATE_TRACKERS = new Set(['wird', 'azkar', 'water']);
const AGENDA_BUILT_INS = new Set(DEFAULT_HABITS.map(({ id }) => id));

export function canFocusOnHabit(habit) {
  return Boolean(habit && !SEPARATE_TRACKERS.has(habit.id));
}

function activePlan(habit, focus) {
  const plan = focus?.plan;
  return canFocusOnHabit(habit) && plan?.habitId === habit.id && plan.startedOn
    && (AGENDA_BUILT_INS.has(habit.id) || plan.agendaOnly) ? plan : null;
}

function plannedOn(plan, key) {
  return key >= plan.startedOn && plan.weekdays.includes(fromKey(key).getDay());
}

// The old agenda marks a full session only with the checkbox. A timer
// entry is real activity but does not in itself mean the full goal was met.
export function focusDayStatus(habit, focus, key) {
  const entry = habit?.log?.[key];
  const outcome = focus?.outcomes?.[habit?.id]?.[key];
  if (entry?.done) return 'full';
  if (outcome === 'reduced') return 'reduced';
  if (Number(entry?.seconds) > 0) return 'timed';
  if (outcome === 'skipped' || outcome === 'rest') return outcome;
  return 'unlogged';
}

/** Two unanswered planned days, without assuming anything about blank matrix cells. */
export function recoveryOffer(habit, focus, today = dayKey()) {
  const plan = activePlan(habit, focus);
  if (!plan || !focus.firstSeenOn || today <= focus.firstSeenOn
      || !plannedOn(plan, today) || focusDayStatus(habit, focus, today) !== 'unlogged') return null;
  let empty = 0;
  for (let key = addDays(today, -1); key >= plan.startedOn && key > focus.firstSeenOn; key = addDays(key, -1)) {
    const status = focusDayStatus(habit, focus, key);
    // Real activity since the gap, even on an off day, ends the recovery need.
    if (status === 'full' || status === 'reduced' || status === 'timed') return null;
    if (status === 'unlogged' && plannedOn(plan, key) && ++empty === 2) {
      return { habitId: habit.id, today, minimum: plan.minimum };
    }
  }
  return null;
}

/** A single action for an opted-in habit; it points back to its real log. */
export function nextAgendaAction(habit, focus, today = dayKey()) {
  const plan = activePlan(habit, focus);
  return plan && plannedOn(plan, today) && focusDayStatus(habit, focus, today) === 'unlogged'
    ? { habitId: habit.id, minutes: plan.minutes }
    : null;
}

/** Recovery is the one next action on a recovery day, not a second option. */
export function agendaRecommendation(habit, focus, today = dayKey()) {
  const recovery = recoveryOffer(habit, focus, today);
  if (recovery) return { kind: 'recovery', ...recovery };
  const next = nextAgendaAction(habit, focus, today);
  return next ? { kind: 'planned', ...next } : null;
}

/** A lighter session counts as handled without becoming a full completion. */
export function todayHabitSummary(habits, focus, today = dayKey()) {
  let full = 0;
  let reduced = 0;
  for (const habit of habits) {
    const status = focusDayStatus(habit, focus, today);
    if (status === 'full') full += 1;
    if (status === 'reduced') reduced += 1;
  }
  return { full, reduced, remaining: habits.length - full - reduced };
}

/** Separate local annotations by habit and day. Never write to the habit log. */
export function setFocusOutcome(focus, habit, key, outcome) {
  const plan = activePlan(habit, focus);
  if (!plan || !plannedOn(plan, key)) return focus;
  const current = focusDayStatus(habit, focus, key);
  const excused = current === 'skipped' || current === 'rest';
  if (outcome === 'reduced') {
    if (!recoveryOffer(habit, focus, key)) return focus;
  } else if (outcome == null) {
    if (!excused) return focus;
  } else if (!(outcome === 'skipped' || outcome === 'rest') || !(excused || current === 'unlogged')) return focus;
  const history = { ...focus.outcomes?.[habit.id] };
  if (outcome == null) delete history[key];
  else history[key] = outcome;
  return { ...focus, outcomes: { ...focus.outcomes, [habit.id]: history } };
}

/** Save explicit constraints. A changed plan starts a new review period. */
export function setFocusPlan(focus, habit, fields, today = dayKey()) {
  if (!canFocusOnHabit(habit) || (!AGENDA_BUILT_INS.has(habit.id) && !fields.agendaOnly)) return focus;
  const weekdays = [...new Set(fields.weekdays)].filter((d) => Number.isInteger(d) && d >= 0 && d < 7).sort();
  const minutes = Number(fields.minutes);
  const minimum = fields.minimum.trim();
  if (!weekdays.length || !Number.isInteger(minutes) || minutes < 1 || minutes > 1440 || !minimum) return focus;
  const agendaOnly = !AGENDA_BUILT_INS.has(habit.id);
  const old = focus.plan;
  if (old?.habitId === habit.id && old.weekdays.join() === weekdays.join()
      && old.minutes === minutes && old.minimum === minimum && Boolean(old.agendaOnly) === agendaOnly) return focus;
  return { ...focus, firstSeenOn: focus.firstSeenOn || today, plan: { habitId: habit.id, weekdays, minutes, minimum, agendaOnly, startedOn: today } };
}

/** Review the seven complete calendar days before today, after a week on this plan. */
export function focusReview(habit, focus, today = dayKey()) {
  const plan = activePlan(habit, focus);
  if (!plan || daysBetween(plan.startedOn, today) < 7) return null;
  const keys = lastDays(7, addDays(today, -1));
  const counts = { full: 0, reduced: 0, timed: 0, skipped: 0, rest: 0, unlogged: 0 };
  let planned = 0;
  for (const key of keys) {
    if (!plannedOn(plan, key)) continue;
    planned += 1;
    counts[focusDayStatus(habit, focus, key)] += 1;
  }
  return { start: keys[0], end: keys[6], planned, logged: counts.full + counts.reduced + counts.timed, counts };
}
