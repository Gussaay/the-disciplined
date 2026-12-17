import { useState } from 'react';
import { useLang } from '../i18n';
import { canFocusOnHabit, DEFAULT_HABITS, focusReview, setFocusPlan } from '../lib/agenda';
import { addDays, fromKey } from '../lib/dates';
import { Field, Sheet } from './ui';

const WEEKDAYS = [
  ['Sun', 'الأحد'], ['Mon', 'الإثنين'], ['Tue', 'الثلاثاء'], ['Wed', 'الأربعاء'],
  ['Thu', 'الخميس'], ['Fri', 'الجمعة'], ['Sat', 'السبت'],
];
const COUNTS = [
  ['full', 'Full', 'كاملة'], ['reduced', 'Reduced', 'خفيفة'], ['timed', 'Time only', 'وقت مسجّل فقط'],
  ['skipped', 'Skipped', 'تخطي'], ['rest', 'Rest', 'راحة'], ['unlogged', 'Not logged', 'غير مسجّلة'],
];

export default function AgendaFocusPlan({ habits, focus, setFocus, today }) {
  const { L, num, date } = useLang();
  const [draft, setDraft] = useState(null);
  const title = (h) => L(h.en || h.title, h.ar || h.title);
  const candidates = habits.filter(canFocusOnHabit);
  const plan = focus.plan;
  const priority = candidates.find((h) => h.id === plan?.habitId);
  const review = focusReview(priority, focus, today);
  const draftHabit = candidates.find((h) => h.id === draft?.habitId);
  const isCustom = draftHabit && !DEFAULT_HABITS.some((h) => h.id === draftHabit.id);
  const shortDate = (key) => date(fromKey(key), { month: 'short', day: 'numeric' });
  const startEditing = () => setDraft(priority ? plan : { habitId: '', weekdays: [], minutes: '', minimum: '', agendaOnly: false });

  const submit = (event) => {
    event.preventDefault();
    if (!draftHabit || !draft.weekdays.length || !draft.minimum.trim() || (isCustom && !draft.agendaOnly)) return;
    setFocus((current) => setFocusPlan(current, draftHabit, draft, today));
    setDraft(null);
  };

  return (
    <section className="card p-4" aria-label={L('Focus plan', 'خطة الأولوية')}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h2 className="font-extrabold">{review ? L('Weekly check-in', 'مراجعة الأسبوع') : L('One priority', 'أولوية واحدة')}</h2>
          <p className="muted break-words text-sm">
            {priority ? title(priority) : L('Choose what fits your week and your difficult days.', 'اختَر عادة تناسب أسبوعك، وحدّد نسخة خفيفة للأيام الصعبة.')}
          </p>
        </div>
        <button type="button" className="btn-soft !px-3 text-sm" onClick={startEditing}>
          {priority ? L('Edit plan', 'تعديل الخطة') : L('30-second setup', 'إعداد في ٣٠ ثانية')}
        </button>
      </div>
      {priority && (
        <p className="muted mt-2 text-sm">
          {plan.weekdays.map((d) => L(...WEEKDAYS[d])).join(L(', ', '، '))} · {num(plan.minutes)} {L('min per planned day', 'دقيقة في اليوم المحدّد')}
        </p>
      )}
      {review ? (
        <div className="mt-3 border-t border-brand-900/10 pt-3 dark:border-white/10">
          <p className="text-sm font-bold">{L(`${num(review.logged)} of ${num(review.planned)} planned sessions logged`, `سُجّلت ${num(review.logged)} من ${num(review.planned)} جلسات مخططة`)}</p>
          <p className="muted text-xs">{shortDate(review.start)} {L('to', 'إلى')} {shortDate(review.end)}</p>
          <dl className="mt-2 grid grid-cols-2 gap-1 text-sm sm:grid-cols-3">
            {COUNTS.map(([key, en, ar]) => (
              <div key={key} className="flex items-baseline justify-between gap-2 rounded-lg bg-brand-900/5 px-2 py-1 dark:bg-white/5">
                <dt className="muted">{L(en, ar)}</dt><dd className="font-bold">{num(review.counts[key])}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : priority && (
        <p className="muted mt-1 text-xs">{L('Weekly check-in available on', 'المراجعة الأسبوعية متاحة في')} {shortDate(addDays(plan.startedOn, 7))}</p>
      )}

      <Sheet open={Boolean(draft)} onClose={() => setDraft(null)} title={L('Set one priority', 'حدّد أولوية واحدة')}>
        {draft && (
          <form className="space-y-3" onSubmit={submit}>
            <Field label={L('What matters most this week?', 'شنو أهم عادة ليك الأسبوع ده؟')}>
              <select className="input" value={draft.habitId} required onChange={(e) => {
                const habitId = e.target.value;
                setDraft({ ...draft, habitId, agendaOnly: false, minimum: habitId === 'walk' ? L('Walk for 5 minutes today', 'امشِ ٥ دقايق اليوم') : '' });
              }}>
                <option value="" disabled>{L('Choose a habit', 'اختَر عادة')}</option>
                {candidates.map((habit) => <option key={habit.id} value={habit.id}>{title(habit)}</option>)}
              </select>
            </Field>
            {isCustom && (
              <label className="flex items-start gap-2 text-sm">
                <input className="mt-0.5 h-4 w-4 shrink-0 accent-brand-700" type="checkbox" required checked={draft.agendaOnly} onChange={(e) => setDraft({ ...draft, agendaOnly: e.target.checked })} />
                <span>{L('I log this habit only in this agenda. It is not a prayer or worship practice.', 'أسجّل هذه العادة هنا فقط، وهي ليست صلاة أو عبادة.')}</span>
              </label>
            )}
            <fieldset>
              <legend className="label">{L('Which days can you commit to?', 'شنو الأيام المناسبة ليك؟')}</legend>
              <div className="flex flex-wrap gap-1.5">
                {WEEKDAYS.map(([en, ar], d) => {
                  const chosen = draft.weekdays.includes(d);
                  return <button key={d} type="button" className={`chip ${chosen ? 'chip-on' : ''}`} aria-pressed={chosen} onClick={() => setDraft({ ...draft, weekdays: chosen ? draft.weekdays.filter((i) => i !== d) : [...draft.weekdays, d] })}>{L(en, ar)}</button>;
                })}
              </div>
            </fieldset>
            <Field label={L('Minutes you have on those days', 'كم دقيقة متاحة في الأيام دي؟')}>
              <input className="input" type="number" inputMode="numeric" min="1" max="1440" required value={draft.minutes} onChange={(e) => setDraft({ ...draft, minutes: e.target.value })} />
            </Field>
            <Field label={L('Smallest version for a difficult day', 'أخف نسخة في اليوم الصعب')}>
              <input className="input" dir="auto" maxLength={100} value={draft.minimum} required onChange={(e) => setDraft({ ...draft, minimum: e.target.value })} />
            </Field>
            {priority && <p className="muted text-xs">{L('Changing your plan starts a new review week. Your logs stay as they are.', 'تعديل الخطة يبدأ أسبوع مراجعة جديد، وسجلّك يبقى زي ما هو.')}</p>}
            <button type="submit" className="btn-primary w-full disabled:opacity-50" disabled={!draftHabit || !draft.weekdays.length || !draft.minutes || !draft.minimum.trim() || (isCustom && !draft.agendaOnly)}>{L('Save plan', 'حفظ الخطة')}</button>
          </form>
        )}
      </Sheet>
    </section>
  );
}
