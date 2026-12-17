// Agenda-style layout on Home (original design/wording): time left
// today, daily habits with checkbox + play timer, week matrix,
// rewards that unlock at a completion %, and a habit detail sheet.
import { useEffect, useMemo, useState } from 'react';
import { Check, Gift, Hourglass, Lock, Play, Plus, Square, X } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Sheet } from './ui';
import { dayKey, uid } from '../lib/dates';
import {
  DEFAULT_HABITS, addSession, formatClock, habitStats, timeLeftToday,
  todayPercent, toggleHabit, weekKeys,
} from '../lib/agenda';

const EMPTY = [];
const DEFAULT_REWARDS = [{ id: 'film', titleEn: 'A film', titleAr: 'فيلم', threshold: 100 }];

function Ring({ value }) {
  const r = 52; const c = 2 * Math.PI * r;
  return (
    <span className="relative mx-auto block h-32 w-32">
      <svg viewBox="0 0 128 128" className="h-32 w-32 -rotate-90" aria-hidden="true">
        <circle cx="64" cy="64" r={r} fill="none" stroke="#E2E8F0" strokeWidth="12" />
        <circle cx="64" cy="64" r={r} fill="none" stroke="#2563EB" strokeWidth="12" strokeLinecap="round"
          strokeDasharray={`${c * Math.min(1, value / 100)} ${c}`} />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-3xl font-extrabold">{value}%</span>
    </span>
  );
}

export default function AgendaToday({ now }) {
  const { L, num } = useLang();
  const today = dayKey(now);
  const [stored, setStored] = useStore('agendaHabits', EMPTY);
  const [rewards, setRewards] = useStore('agendaRewards', EMPTY);
  const habits = stored.length ? stored : DEFAULT_HABITS;
  const rewardList = rewards.length ? rewards : DEFAULT_REWARDS;
  const [selectedId, setSelectedId] = useState(null);
  const [running, setRunning] = useState(null); // {id, startedAt}
  const [tick, setTick] = useState(0);
  const [newHabit, setNewHabit] = useState('');
  const [newReward, setNewReward] = useState('');

  useEffect(() => {
    if (!running) return undefined;
    const t = setInterval(() => setTick((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  const left = timeLeftToday(now);
  const percent = todayPercent(habits, today);
  const doneCount = habits.filter((h) => h.log?.[today]?.done).length;
  const week = useMemo(() => weekKeys(today), [today]);
  const selected = habits.find((h) => h.id === selectedId);
  const stats = selected ? habitStats(selected, today) : null;
  const elapsed = running ? Math.floor((Date.now() - running.startedAt) / 1000) : 0;

  const save = (next) => setStored(next);
  const toggle = (id) => save(toggleHabit(habits, id, today));
  const playStop = (id) => {
    if (running?.id === id) {
      save(addSession(habits, id, elapsed, today));
      setRunning(null);
    } else {
      if (running) save(addSession(habits, running.id, elapsed, today));
      setRunning({ id, startedAt: Date.now() });
    }
  };

  return (
    <>
      <section className="card flex items-center justify-between p-4" aria-label={L('Time left today', 'الوقت المتبقي اليوم')}>
        <div className="flex items-center gap-3">
          <Hourglass className="text-amber-600" size={26} />
          <div>
            <p className="font-extrabold">{L('Time left today', 'الوقت المتبقي اليوم')}</p>
            <p className="muted text-sm">{L(`${habits.length - doneCount} habits left today`, `${num(habits.length - doneCount)} عادات متبقية اليوم`)}</p>
          </div>
        </div>
        <p className="tabular text-xl font-extrabold text-violet-700">
          {num(left.hours)} {L('h', 'س')} {num(left.minutes)} {L('m', 'د')}
        </p>
      </section>

      <section className="card p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold">🎯 {L('Daily habits', 'العادات اليومية')}</h2>
            <p className="muted text-sm">{L(`${doneCount} of ${habits.length} done today`, `${num(doneCount)} من ${num(habits.length)} مكتملة اليوم`)}</p>
          </div>
          <span className="rounded-full bg-blue-600 px-3 py-1 font-extrabold text-white">{num(percent)}%</span>
        </div>
        <ul className="mt-3 divide-y divide-slate-100 dark:divide-white/10">
          {habits.map((h) => {
            const done = Boolean(h.log?.[today]?.done);
            const isRunning = running?.id === h.id;
            return (
              <li key={h.id} className="flex items-center gap-3 py-3">
                <span className="text-2xl" aria-hidden="true">{h.icon || '🌱'}</span>
                <button type="button" onClick={() => setSelectedId(h.id)} className="min-w-0 flex-1 text-start">
                  <span className={`block truncate font-bold ${done ? 'text-slate-400 line-through' : ''}`}>{L(h.en || h.title, h.ar || h.title)}</span>
                  <span className="muted text-xs">
                    {isRunning ? `${L('Running', 'جارية')} · ${formatClock(elapsed)}` : L('Scheduled today', 'مجدولة اليوم')}
                  </span>
                </button>
                {!done && (
                  <button type="button" onClick={() => playStop(h.id)} aria-label={isRunning ? L('Stop timer', 'إيقاف المؤقت') : L('Start timer', 'بدء المؤقت')}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-emerald-500 text-emerald-600">
                    {isRunning ? <Square size={16} /> : <Play size={18} />}
                  </button>
                )}
                <button type="button" onClick={() => toggle(h.id)} aria-label={L('Mark done', 'تعليم كمنجز')}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border-2 ${done ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 text-transparent'}`}>
                  <Check size={20} strokeWidth={3} />
                </button>
              </li>
            );
          })}
        </ul>
        <form className="mt-2 flex gap-2" onSubmit={(e) => {
          e.preventDefault();
          const title = newHabit.trim(); if (!title) return;
          save([...habits, { id: uid(), icon: '🌱', en: title, ar: title, log: {} }]);
          setNewHabit('');
        }}>
          <input value={newHabit} onChange={(e) => setNewHabit(e.target.value)} placeholder={L('Add a habit…', 'أضف عادة…')}
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-transparent px-3 py-2 dark:border-white/15" />
          <button className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white" aria-label={L('Add habit', 'إضافة عادة')}><Plus /></button>
        </form>
      </section>

      <section className="card overflow-x-auto p-4">
        <h2 className="text-lg font-extrabold">📊 {L('Week matrix', 'مصفوفة الأسبوع')}</h2>
        <p className="muted text-sm">{L('A quick look at your consistency', 'نظرة سريعة على استمراريتك')}</p>
        <table className="mt-3 w-full min-w-[340px] text-center text-sm">
          <thead>
            <tr>
              <th className="text-start font-bold" />
              {week.map((k) => (
                <th key={k} className="py-1 font-bold">
                  <span className="block text-xs text-slate-400">{new Date(`${k}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short' })}</span>
                  {num(Number(k.slice(8)))}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {habits.map((h) => (
              <tr key={h.id}>
                <td className="max-w-[110px] truncate py-1.5 text-start font-semibold">{h.icon} {L(h.en || h.title, h.ar || h.title)}</td>
                {week.map((k) => {
                  const done = Boolean(h.log?.[k]?.done);
                  const missed = k < today && !done && h.log && Object.keys(h.log).length;
                  return (
                    <td key={k} className="py-1.5">
                      {done
                        ? <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white"><Check size={15} strokeWidth={3} /></span>
                        : missed
                          ? <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-red-500 text-white"><X size={15} strokeWidth={3} /></span>
                          : <span className="mx-auto block h-7 w-7 rounded-full border-2 border-slate-200 dark:border-white/15" />}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="rounded-[1.4rem] border border-amber-100 bg-amber-50 p-4 dark:border-white/10 dark:bg-white/5">
        <h2 className="text-lg font-extrabold">🎁 {L("Today's rewards", 'مكافآت اليوم')}</h2>
        <p className="muted text-sm">{L('Add rewards and tie each to a completion %', 'أضف مكافآت واربطها بنسبة الإنجاز')}</p>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-amber-100 dark:bg-white/10">
          <div className="h-full rounded-full bg-amber-500 transition-all" style={{ width: `${percent}%` }} />
        </div>
        <ul className="mt-3 space-y-2">
          {rewardList.map((r) => {
            const unlocked = percent >= r.threshold;
            return (
              <li key={r.id} className="flex items-center justify-between rounded-xl bg-white/70 px-3 py-2 dark:bg-white/5">
                <span className="font-bold">{L(r.titleEn || r.title, r.titleAr || r.title)}</span>
                <span className={`flex items-center gap-1 text-sm font-bold ${unlocked ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {unlocked ? <Gift size={16} /> : <Lock size={16} />}
                  {unlocked ? L('Unlocked', 'مفتوحة') : L(`Unlocks at ${r.threshold}%`, `تفتح عند ${num(r.threshold)}%`)}
                </span>
              </li>
            );
          })}
        </ul>
        <form className="mt-3 flex gap-2" onSubmit={(e) => {
          e.preventDefault();
          const title = newReward.trim(); if (!title) return;
          setRewards([...rewardList, { id: uid(), titleEn: title, titleAr: title, threshold: 100 }]);
          setNewReward('');
        }}>
          <input value={newReward} onChange={(e) => setNewReward(e.target.value)} placeholder={L('Add a reward at 100%…', 'أضف مكافأة عند 100%…')}
            className="min-w-0 flex-1 rounded-xl border border-amber-200 bg-transparent px-3 py-2 dark:border-white/15" />
          <button className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white" aria-label={L('Add reward', 'إضافة مكافأة')}><Plus /></button>
        </form>
      </section>

      <Sheet open={Boolean(selected)} onClose={() => setSelectedId(null)}
        title={selected ? `${selected.icon || '🌱'} ${L(selected.en || selected.title, selected.ar || selected.title)}` : ''}>
        {selected && stats && (
          <div className="space-y-4 pb-2">
            <Ring value={stats.percent} />
            <div className="grid grid-cols-2 rounded-2xl bg-slate-50 py-3 text-center dark:bg-white/5">
              <div><p className="text-2xl font-extrabold text-emerald-600">{num(stats.completed)}</p><p className="muted text-sm">{L('Completed', 'مكتملة')}</p></div>
              <div><p className="text-2xl font-extrabold text-red-500">{num(stats.missed)}</p><p className="muted text-sm">{L('Missed', 'فائتة')}</p></div>
            </div>
            <div className="grid grid-cols-2 text-center">
              <div><p className="tabular font-extrabold">{formatClock(stats.seconds)}</p><p className="muted text-sm">{L('Total time', 'إجمالي الوقت')}</p></div>
              <div><p className="tabular font-extrabold">{formatClock(stats.averageSeconds)}</p><p className="muted text-sm">{L('Average session', 'متوسط الجلسة')}</p></div>
            </div>
            <button type="button" onClick={() => toggle(selected.id)}
              className={`w-full rounded-full py-3.5 font-extrabold text-white ${stats.doneToday ? 'bg-emerald-500' : 'bg-blue-600'}`}>
              {stats.doneToday ? `✓ ${L('Done today · Undo', 'تم الإنجاز اليوم · تراجع')}` : `✓ ${L('I did it today', 'أنجزت اليوم')}`}
            </button>
          </div>
        )}
      </Sheet>
    </>
  );
}
