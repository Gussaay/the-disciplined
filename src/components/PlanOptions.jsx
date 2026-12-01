// The trainer-plan options for one meal, shown at the top of the AddFood
// sheet: choosing an option writes its foods — with their amounts and
// calories — into today's food log (through `onLogMeal`), choosing
// another replaces them, and tapping the chosen one again (after a
// confirmation) takes them back out. Picks are kept per day in the
// `trainerPlan` store, the same shape the Food page's plan badges read.
import { Check } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { TRAINER_PLAN, optionItems, optionKcal } from '../data/trainerPlan';
import { dayKey } from '../lib/dates';
import { useConfirm } from './ui';

const NONE = {};

export default function PlanOptions({ meal, onLogMeal, onClose }) {
  const { L, pick, num } = useLang();
  const confirm = useConfirm();
  const [days, setDays] = useStore('trainerPlan', NONE);
  const today = dayKey();
  const day = days[today] || {};
  const picks = day.picks || {};
  const planMeal = TRAINER_PLAN.meals.find((m) => m.id === meal);
  if (!planMeal || !onLogMeal) return null;
  const chosen = picks[meal];

  const save = (next) => setDays({ ...days, [today]: next });
  const choose = async (i) => {
    if (chosen === i) {
      // Tapping the chosen option again clears it and its logged foods —
      // that is a delete, so it asks first.
      const ok = await confirm({
        title: L('Take this option off the plan?', 'إزالة هذا الخيار من الخطة؟'),
        body: L(`${pick(planMeal.options[i])} — its foods come out of today’s log.`, `${pick(planMeal.options[i])} — ستخرج أطعمتها من سجل اليوم.`),
      });
      if (!ok) return;
      const nextPicks = { ...picks };
      delete nextPicks[meal];
      const nextDone = { ...(day.done || {}) };
      delete nextDone[meal];
      save({ ...day, picks: nextPicks, done: nextDone });
      onLogMeal(meal, null);
      return;
    }
    save({ ...day, picks: { ...picks, [meal]: i } });
    onLogMeal(meal, optionItems(planMeal.options[i]));
    onClose?.();
  };

  return (
    <div className="space-y-2">
      <p className="eyebrow px-1">{L("From your trainer's plan", 'من جدول مدربك')}</p>
      <div className="card space-y-1 !p-2">
        {planMeal.options.map((option, i) => (
          <button
            key={i}
            onClick={() => choose(i)}
            aria-pressed={chosen === i}
            className={`flex w-full items-start gap-2 rounded-xl px-2 py-2 text-start text-sm ${chosen === i ? 'bg-brand-50 font-bold dark:bg-white/10' : 'active:bg-black/5 dark:active:bg-white/5'}`}
          >
            <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${chosen === i ? 'border-transparent bg-brand-600 text-white' : 'border-brand-900/25 dark:border-white/25'}`}>
              {chosen === i && <Check size={13} />}
            </span>
            <span className="min-w-0 flex-1">{pick(option)}</span>
            <span className="muted tabular shrink-0 text-xs">~{num(optionKcal(option))} {L('kcal', 'سعرة')}</span>
          </button>
        ))}
      </div>
      <div className="px-1">
        <p className="mb-1 text-xs font-bold">💧 {L('Daily rules', 'تعليمات يومية')}</p>
        <ul className="muted list-inside list-disc space-y-0.5 text-xs">
          {TRAINER_PLAN.rules.map((rule, i) => (
            <li key={i}>{pick(rule)}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
