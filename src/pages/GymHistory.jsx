// Training by day, the way food is logged: move between days with the
// arrows, and each day shows its workouts. A finished day is locked —
// tap "Edit this day" to open it, then sets can be changed, exercises
// added or removed, and whole workouts deleted or added, all saved
// under that day. Today is always open.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Lock, LockOpen, Plus, Trash2, X } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { goalById } from '../config';
import { Bars, NumberInput, Page, Section } from '../components/ui';
import GymTabs from '../components/GymTabs';
import ExercisePicker from '../components/ExercisePicker';
import { EXERCISES, MUSCLES } from '../data/equipment';
import { dailyTotals, muscleBalance, personalRecords, sessionMinutes, sessionSets, sessionVolume } from '../lib/gym';
import { addSessionForDay, addSetToExercise, appendExercise, patchSet, removeExercise, removeSession, removeSet } from '../lib/gymEdit';
import { makeExercise } from '../lib/gymSession';
import { isPairDumbbell, totalWeight } from '../lib/dumbbellWeights';
import { addDays, dayKey, fromKey, lastDays } from '../lib/dates';

const EMPTY = [];
const COLOR = goalById('gym').color;

function EditSetRow({ index, set, unit, pairDumbbell = false, onChange, onRemove }) {
  const { L } = useLang();
  return (
    <div className="flex items-center gap-2 rounded-xl px-1 py-1">
      <span className="muted tabular w-6 text-center text-sm font-bold">{index + 1}</span>
      {unit === 'cardio' ? (
        <>
          <NumberInput className="!min-h-[40px] flex-1 text-center" placeholder={L('min', 'دقيقة')} aria-label={L('Minutes', 'الدقائق')} value={set.minutes} onChange={(minutes) => onChange({ minutes })} />
          <NumberInput className="!min-h-[40px] flex-1 text-center" placeholder={L('km', 'كم')} aria-label={L('Kilometres', 'الكيلومترات')} value={set.km} onChange={(km) => onChange({ km })} />
        </>
      ) : unit === 'time' ? (
        <NumberInput className="!min-h-[40px] flex-1 text-center" placeholder={L('seconds', 'ثانية')} aria-label={L('Seconds', 'الثواني')} value={set.seconds} onChange={(seconds) => onChange({ seconds })} />
      ) : (
        <>
          <NumberInput className="!min-h-[40px] flex-1 text-center" placeholder={unit === 'bw' ? L('+kg', '+كجم') : pairDumbbell ? L('kg each', 'كجم للواحد') : L('kg', 'كجم')} aria-label={pairDumbbell ? L('Weight of one dumbbell in kg', 'وزن الدمبل الواحد بالكيلوجرام') : L('Weight in kg', 'الوزن بالكيلوجرام')} value={set.weight} onChange={(weight) => onChange({ weight })} />
          <span className="muted">×</span>
          <NumberInput className="!min-h-[40px] flex-1 text-center" placeholder={L('reps', 'تكرار')} aria-label={L('Repetitions', 'التكرارات')} value={set.reps} onChange={(reps) => onChange({ reps })} />
        </>
      )}
      <button onClick={onRemove} aria-label={L('Remove set', 'حذف المجموعة')} className="muted flex h-10 w-8 shrink-0 items-center justify-center">
        <X size={16} />
      </button>
    </div>
  );
}

export default function GymHistory() {
  const { L, pick, date, num } = useLang();
  const [sessions, setSessions] = useStore('gymSessions', EMPTY);
  const [active] = useStore('gymActive', null);
  const [day, setDay] = useState(dayKey());
  const [unlockedDay, setUnlockedDay] = useState(null);
  const [addingTo, setAddingTo] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const today = dayKey();
  const isToday = day === today;
  const editing = isToday || unlockedDay === day;
  const daySessions = sessions.filter((s) => s.date === day);

  const days = dailyTotals(sessions, 14, today);
  const records = personalRecords(sessions);
  const recent = sessions.filter((s) => lastDays(30, today).includes(s.date));
  const balance = Object.entries(muscleBalance(recent, EXERCISES)).sort((a, b) => b[1] - a[1]);
  const totalSets = balance.reduce((s, [, n]) => s + n, 0) || 1;
  const name = (e) => (e.name ? (typeof e.name === 'string' ? e.name : pick(e.name)) : pick(EXERCISES[e.exerciseId]?.name) || e.exerciseId);
  const describe = (e, s) =>
    e.unit === 'cardio' ? L(`${s.minutes} min${s.km ? ` · ${s.km} km` : ''}`, `${s.minutes} د${s.km ? ` · ${s.km} كم` : ''}`)
      : e.unit === 'time' ? L(`${s.seconds} s`, `${s.seconds} ث`)
        : isPairDumbbell(e)
          ? L(`${s.weight || 0} kg each × ${s.reps} (total ${totalWeight(e, s)} kg)`, `${s.weight || 0} كجم للواحد × ${s.reps} (المجموع ${totalWeight(e, s)} كجم)`)
          : `${s.weight || 0}×${s.reps}`;

  const goDay = (next) => { setDay(next); setConfirmDelete(null); };

  return (
    <Page title={L('Training history', 'سجل التمرين')} back="/gym">
      <GymTabs />

      <div className="card !py-2">
        <div className="flex items-center justify-between">
          <button className="btn-ghost !px-3" aria-label={L('Previous day', 'اليوم السابق')} onClick={() => goDay(addDays(day, -1))}>
            <ChevronLeft className="flip-rtl" />
          </button>
          <button className="font-bold" onClick={() => goDay(today)}>
            {isToday ? L('Today', 'اليوم') : date(fromKey(day), { weekday: 'short', day: 'numeric', month: 'short' })}
          </button>
          <button className="btn-ghost !px-3" aria-label={L('Next day', 'اليوم التالي')} disabled={day >= today} onClick={() => goDay(addDays(day, 1))}>
            <ChevronRight className="flip-rtl" />
          </button>
        </div>
      </div>

      {isToday && active && (
        <Link to="/gym/session" className="block rounded-2xl px-4 py-3 font-bold text-white" style={{ background: COLOR }}>
          {L('A workout is in progress — tap to continue it', 'يوجد تمرين جارٍ — انقر لمتابعته')}
        </Link>
      )}

      {!isToday && !editing && (
        <div className="card flex items-center gap-3">
          <Lock size={20} className="muted shrink-0" />
          <p className="min-w-0 flex-1 text-sm">
            {L('This day is finished, so its training is locked. Open it only if you need to fix or add something.', 'انتهى هذا اليوم، فتمرينه مقفل. افتحه فقط إن احتجت تصحيح أو إضافة شيء.')}
          </p>
          <button className="btn-primary shrink-0 !min-h-[40px]" onClick={() => setUnlockedDay(day)}>
            {L('Edit this day', 'تعديل اليوم')}
          </button>
        </div>
      )}
      {!isToday && editing && (
        <div className="card flex items-center gap-3">
          <LockOpen size={20} className="shrink-0" style={{ color: COLOR }} />
          <p className="min-w-0 flex-1 text-sm font-bold">{L('Editing is open for this day — everything saves as you type.', 'التعديل مفتوح لهذا اليوم — كل شيء يُحفظ أثناء الكتابة.')}</p>
          <button className="btn-soft shrink-0 !min-h-[40px]" onClick={() => setUnlockedDay(null)}>
            {L('Lock it again', 'اقفله مجدداً')}
          </button>
        </div>
      )}

      {daySessions.map((s) => (
        <div key={s.id} className="card !p-3">
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold">{typeof s.name === 'string' ? s.name : s.name ? pick(s.name) : L('Workout', 'تمرين')}</p>
              <p className="muted tabular text-sm">
                {L(`${sessionMinutes(s)} min · ${sessionSets(s)} sets`, `${sessionMinutes(s)} د · ${sessionSets(s)} مجموعة`)}
                {sessionVolume(s) > 0 && ` · ${L(`${num(sessionVolume(s))} kg`, `${num(sessionVolume(s))} كجم`)}`}
                {s.hr && ` · ♥ ${s.hr.avg}`}
              </p>
            </div>
            {editing && (
              <button
                className={confirmDelete === s.id ? 'btn-danger !min-h-[40px] shrink-0' : 'btn-ghost shrink-0 !px-2'}
                onClick={() => {
                  if (confirmDelete === s.id) { setSessions(removeSession(sessions, s.id)); setConfirmDelete(null); }
                  else setConfirmDelete(s.id);
                }}
              >
                <Trash2 size={16} /> {confirmDelete === s.id && L('Tap again to delete', 'انقر مجدداً للحذف')}
              </button>
            )}
          </div>

          <div className="mt-2 space-y-2 border-t border-brand-900/10 pt-2 dark:border-white/10">
            {(s.exercises || []).map((e, ei) => (
              <div key={ei}>
                <div className="flex items-center gap-2">
                  <p className="min-w-0 flex-1 truncate text-sm font-bold">{name(e)}</p>
                  {editing && (
                    <button onClick={() => setSessions(removeExercise(sessions, s.id, ei))} aria-label={L('Remove exercise', 'حذف التمرين')} className="muted flex h-8 w-8 shrink-0 items-center justify-center">
                      <X size={15} />
                    </button>
                  )}
                </div>
                {editing ? (
                  <>
                    {e.sets.map((set, si) => (
                      <EditSetRow
                        key={si}
                        index={si}
                        set={set}
                        unit={e.unit}
                        pairDumbbell={isPairDumbbell(e)}
                        onChange={(patch) => setSessions(patchSet(sessions, s.id, ei, si, patch))}
                        onRemove={() => setSessions(removeSet(sessions, s.id, ei, si))}
                      />
                    ))}
                    <button className="btn-ghost !min-h-[36px] text-sm" onClick={() => setSessions(addSetToExercise(sessions, s.id, ei))}>
                      <Plus size={15} /> {L('Add set', 'إضافة مجموعة')}
                    </button>
                  </>
                ) : (
                  <p className="muted tabular text-sm">{e.sets.map((set) => describe(e, set)).join(L(', ', '، '))}</p>
                )}
              </div>
            ))}
            {!(s.exercises || []).length && <p className="muted text-sm">{L('No exercises in this workout yet.', 'لا تمارين في هذه الحصة بعد.')}</p>}
            {editing && (
              <button className="btn-soft w-full !min-h-[40px]" onClick={() => setAddingTo(s.id)}>
                <Plus size={16} /> {L('Add exercise', 'إضافة تمرين')}
              </button>
            )}
          </div>
        </div>
      ))}

      {!daySessions.length && (
        <div className="card text-center">
          <p className="font-bold">{L('No workout logged this day.', 'لا تمرين مسجّلاً في هذا اليوم.')}</p>
          {editing && (
            <button className="btn-primary mt-3 w-full" onClick={() => setSessions(addSessionForDay(sessions, day, L('Workout', 'تمرين')))}>
              <Plus size={17} /> {L('Add a workout to this day', 'أضف تمريناً لهذا اليوم')}
            </button>
          )}
        </div>
      )}

      {sessions.length > 0 && (
        <>
          <div className="card">
            <p className="mb-3 font-bold">{L('Weight moved, last 14 days (kg)', 'الوزن المرفوع، آخر 14 يوماً (كجم)')}</p>
            <Bars color={COLOR} data={days.map((d) => ({ label: String(fromKey(d.key).getDate()), value: d.volume }))} format={(v) => num(v)} />
          </div>

          {balance.length > 0 && (
            <Section title={L('Muscles trained, last 30 days', 'العضلات المدرَّبة، آخر 30 يوماً')}>
              <div className="card space-y-2">
                {balance.map(([muscle, sets]) => (
                  <div key={muscle} className="flex items-center gap-3 text-sm">
                    <span className="w-28 shrink-0 truncate">{MUSCLES[muscle] ? pick(MUSCLES[muscle]) : muscle}</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-brand-900/10 dark:bg-white/10">
                      <div className="h-full rounded-full" style={{ width: `${(sets / totalSets) * 100}%`, background: COLOR }} />
                    </div>
                    <span className="muted tabular w-16 text-end">{L(`${sets} sets`, `${sets} مجموعة`)}</span>
                  </div>
                ))}
              </div>
            </Section>
          )}

          <Section title={L('Personal records', 'الأرقام القياسية')}>
            <div className="card divide-y divide-brand-900/10 !py-1 dark:divide-white/10">
              {Object.entries(records)
                .filter(([, r]) => r.best1rm > 0)
                .sort((a, b) => b[1].best1rm - a[1].best1rm)
                .slice(0, 12)
                .map(([id, r]) => (
                  <div key={id} className="flex items-center justify-between gap-3 py-2 text-sm">
                    <span className="min-w-0 truncate font-medium">{pick(EXERCISES[id]?.name) || id.replace('custom:', '')}</span>
                    <span className="tabular shrink-0 text-end">
                      <b>{r.maxWeight} {isPairDumbbell(id) ? L('kg each', 'كجم للواحد') : L('kg', 'كجم')}</b>
                      <span className="muted"> · {L(`est. max ${r.best1rm}${isPairDumbbell(id) ? ' kg each' : ''}`, `الأقصى المقدَّر ${r.best1rm}${isPairDumbbell(id) ? ' كجم للواحد' : ''}`)}</span>
                    </span>
                  </div>
                ))}
              {!Object.values(records).some((r) => r.best1rm > 0) && (
                <p className="muted py-3 text-center text-sm">{L('Log a weighted set to see records.', 'سجّل مجموعة بأوزان لتظهر الأرقام القياسية.')}</p>
              )}
            </div>
          </Section>
        </>
      )}

      <ExercisePicker
        open={Boolean(addingTo)}
        onClose={() => setAddingTo(null)}
        onAdd={(exercise) => {
          setSessions(appendExercise(sessions, addingTo, makeExercise(exercise, sessions)));
          setAddingTo(null);
        }}
      />
    </Page>
  );
}
