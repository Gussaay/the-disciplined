// Agenda-style daily habits: pure helpers (original implementation).
import { addDays, dayKey } from './dates.js';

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
