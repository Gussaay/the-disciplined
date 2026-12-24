import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, AlarmClock, ClipboardList, Play, Sparkles, X } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { goalById } from '../config';
import { LineChart, Page, Section, Sheet, useToast } from '../components/ui';
import GymTabs from '../components/GymTabs';
import QuickAddButton from '../components/QuickAdd';
import { useAiError } from '../components/Ai';
import { EXERCISES, PROGRAMS } from '../data/equipment';
import { dailyTotals, personalRecords, sessionsThisWeek } from '../lib/gym';
import { newSession, savedSession, staleSession, upsertSavedSession } from '../lib/gymSession';
import { dayKey, fromKey } from '../lib/dates';
import { askAI, aiAvailable } from '../lib/ai';
import { readWorkout, workoutPrompt } from '../lib/aiPrompts';
import { readTodayTraining, todayTrainingPrompt, trainingSummary } from '../lib/todayTraining';
import { isPairDumbbell, totalWeight } from '../lib/dumbbellWeights';

const NONE = {};
const EMPTY = [];
const COLOR = goalById('gym').color;
const OFFER_KEY = 'td:assessOffered';
const LEVEL_LABEL = {
  beginner: { en: 'Beginner', ar: 'مبتدئ' },
  intermediate: { en: 'Intermediate', ar: 'متوسط' },
  advanced: { en: 'Advanced', ar: 'متقدم' },
};

export default function Gym() {
  const { L, pick, date, num, lang } = useLang();
  const navigate = useNavigate();
  const toast = useToast();
  const aiError = useAiError();
  const [sessions, setSessions] = useStore('gymSessions', EMPTY);
  const [active, setActive] = useStore('gymActive', null);
  const [plan, setPlan] = useStore('gymPlan', null);
  const [program] = useStore('program', null);
  const [profile] = useStore('profile', NONE);
  const [choosing, setChoosing] = useState(false);
  const [busy, setBusy] = useState('');
  const [todayPlan, setTodayPlan] = useState(null);
  const [offerOff, setOfferOff] = useState(() => {
    try { return Boolean(localStorage.getItem(OFFER_KEY)); } catch { return true; }
  });

  // A forgotten Finish button never leaves yesterday's workout running:
  // completed exercises are already saved on the device, so just close it.
  useEffect(() => {
    if (!active || !staleSession(active)) return;
    const saved = savedSession(active);
    setSessions((prev) => upsertSavedSession(prev, saved, active.id));
    setActive(null);
    toast(L('Yesterday’s completed exercises were saved on this device', 'حُفظت تمارين الأمس المكتملة على هذا الجهاز'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active?.id, active?.date]);

  const dismissOffer = () => {
    try { localStorage.setItem(OFFER_KEY, '1'); } catch { /* private mode */ }
    setOfferOff(true);
  };

  const today = dayKey();
  const week = dailyTotals(sessions, 7, today);
  const done = sessionsThisWeek(sessions, today);
  const goal = Number(profile.gymDays) || 3;
  const records = Object.keys(personalRecords(sessions)).length;

  // `planDay` rides on the workout so the programme moves on only once the
  // workout is really saved (GymSession), not when it is merely started.
  const start = (name, exercises, planDay) => {
    setActive({ ...newSession(name, exercises, sessions), ...(planDay === undefined ? {} : { planDay }) });
    navigate('/gym/session');
  };

  // The programme day to do next: the one after the last finished day.
  const nextDay = plan ? plan.days[(Number(plan.next) || 0) % plan.days.length] : null;
  const nextIndex = plan ? (Number(plan.next) || 0) % plan.days.length : 0;


  // Evidence-based suggestion for today, from real history/performance.
  const suggestToday = async () => {
    setBusy('today');
    try {
      const summary = trainingSummary(sessions, EXERCISES, today);
      const json = await askAI({ ...todayTrainingPrompt(summary, EXERCISES, { lang }), json: true });
      const parsed = readTodayTraining(json, EXERCISES);
      if (!parsed) throw new Error(L('The coach could not build a plan. Try again.', 'تعذّر بناء الخطة. حاول مجدداً.'));
      setTodayPlan(parsed);
    } catch (error) {
      aiError(error);
    } finally {
      setBusy('');
    }
  };

  const askProgram = async () => {
    setBusy('plan');
    try {
      const ids = Object.keys(EXERCISES);
      const json = await askAI({
        ...workoutPrompt({ profile, equipment: ids, days: goal, minutes: 50, lang }),
        json: true,
      });
      setPlan({ ...readWorkout(json, ids), id: 'ai', next: 0 });
      setChoosing(false);
      toast(L('Your programme is ready', 'برنامجك جاهز'));
    } catch (error) {
      aiError(error);
    } finally {
      setBusy('');
    }
  };

  return (
    <Page
      goal="gym"
      title={L('Training', 'التمرين')}
      subtitle={L(`${done} of ${goal} sessions this week`, `${done} من ${goal} حصص هذا الأسبوع`)}
      action={
        <div className="flex items-center gap-2">
          <QuickAddButton />
        </div>
      }
    >
      <GymTabs />

      <Link to="/gym/pushup-alarm" className="card flex items-center gap-3 p-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-500">
          <AlarmClock size={22} />
        </span>
        <span className="flex-1">
          <span className="block font-bold">{L('Push-up alarm', 'منبّه تمارين الضغط')}</span>
          <span className="block text-sm text-slate-500">{L('An alarm that only stops when the camera counts your push-ups.', 'منبّه لا يتوقف حتى تعدّ الكاميرا تمارين ضغطك.')}</span>
        </span>
        <Play size={18} className="shrink-0 text-slate-400" />
      </Link>


      {!active && (
        <div className="card">
          <div className="flex items-center gap-2">
            <Sparkles size={18} style={{ color: COLOR }} />
            <p className="flex-1 font-extrabold">{L("Suggest today's training", 'اقترح تمرين اليوم')}</p>
          </div>
          <p className="muted mt-1 text-sm">
            {L('AI reads your last 14 days, muscle recovery and last performance, then builds today on progressive overload and weekly volume science.',
               'الذكاء الاصطناعي يقرأ آخر 14 يوماً واستشفاء عضلاتك وآخر أداء، ويبني تمرين اليوم على التدرّج في الحمل وحجم التدريب الأسبوعي.')}
          </p>
          {!todayPlan ? (
            <button onClick={suggestToday} disabled={busy === 'today' || !aiAvailable()} className="btn mt-3 w-full text-white disabled:opacity-50" style={{ background: COLOR }}>
              {busy === 'today' ? L('Analysing your history…', 'جارٍ تحليل تاريخك…') : L('✨ Suggest today', '✨ اقترح تمرين اليوم')}
            </button>
          ) : (
            <div className="mt-3 space-y-2">
              <p className="font-bold">{todayPlan.title}</p>
              <p className="text-sm text-slate-600">{todayPlan.rationale}</p>
              <ul className="space-y-1.5">
                {todayPlan.exercises.map((e) => (
                  <li key={e.exerciseId} className="rounded-xl bg-slate-50 px-3 py-2 text-sm">
                    <span className="font-bold">{pick(EXERCISES[e.exerciseId]?.name)}</span>
                    {' — '}{e.sets} × {e.reps}{e.weightKg ? (isPairDumbbell(e.exerciseId) ? L(` · ${e.weightKg} kg each (total ${totalWeight(e.exerciseId, { weight: e.weightKg })} kg)`, ` · ${e.weightKg} كجم للواحد (المجموع ${totalWeight(e.exerciseId, { weight: e.weightKg })} كجم)`) : ` · ${e.weightKg} kg`) : ''} · {L('rest', 'راحة')} {e.restSec}s
                    {e.why && <span className="block text-slate-500">{e.why}</span>}
                  </li>
                ))}
              </ul>
              <div className="flex gap-2">
                <button
                  onClick={() => start(todayPlan.title, todayPlan.exercises.map((e) => EXERCISES[e.exerciseId]).filter(Boolean))}
                  className="btn flex-1 text-white" style={{ background: COLOR }}>
                  {L('Start this workout', 'ابدأ هذا التمرين')}
                </button>
                <button onClick={suggestToday} disabled={busy === 'today'} className="btn border border-slate-300 disabled:opacity-50">
                  {L('Another', 'اقتراح آخر')}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {active && (
        <Link to="/gym/session" className="flex items-center gap-3 rounded-2xl p-4 text-white" style={{ background: COLOR }}>
          <Activity />
          <div className="flex-1">
            <p className="font-bold">{L('Workout in progress', 'تمرين جارٍ')}</p>
            <p className="text-sm text-white/80">{typeof active.name === 'string' ? active.name : pick(active.name)}</p>
          </div>
          <span className="font-bold">{L('Continue', 'متابعة')}</span>
        </Link>
      )}

      {!active && program && (
        <Link to="/gym/program" className="card block">
          <div className="flex items-center gap-2">
            <p className="eyebrow flex-1">{L('My programme', 'برنامجي')}</p>
            <span className="chip chip-on">
              <ClipboardList size={14} /> {pick(LEVEL_LABEL[program.level] || LEVEL_LABEL.beginner)}
            </span>
          </div>
          {(() => {
            const day = program.days[(Number(program.nextDayIndex) || 0) % program.days.length];
            return (
              <>
                <p className="mt-1 text-lg font-extrabold">
                  {L('Up next: ', 'التالي: ')}
                  {L(day.nameEn, day.nameAr)}
                </p>
                <p className="muted mt-1 text-sm">
                  {day.items.map((item) => pick(EXERCISES[item.exerciseId]?.name)).filter(Boolean).join(L(' · ', ' · '))}
                </p>
              </>
            );
          })()}
          <p className="mt-2 text-sm font-bold" style={{ color: COLOR }}>
            {L('Open my programme', 'افتح برنامجي')}
          </p>
        </Link>
      )}

      {!active && !program && !offerOff && (
        <div className="card">
          <div className="flex items-start gap-2">
            <Sparkles size={20} className="mt-0.5 shrink-0" style={{ color: COLOR }} />
            <div className="min-w-0 flex-1">
              <p className="font-extrabold">{L('Know your level — get your programme', 'اعرف مستواك وخد برنامجك')}</p>
              <p className="muted mt-1 text-sm">
                {L('Six quick questions, and a weekly programme is built for your goal, your days and your equipment. Day 1 is ready immediately.', 'ستة أسئلة سريعة، ويُبنى لك برنامج أسبوعي يناسب هدفك وأيامك وأجهزتك. اليوم الأول جاهز فوراً.')}
              </p>
            </div>
            <button className="btn-ghost !min-h-[36px] !px-2" aria-label={L('Not now', 'ليس الآن')} onClick={dismissOffer}>
              <X size={16} />
            </button>
          </div>
          <Link to="/gym/program" className="btn-primary mt-3 w-full" onClick={dismissOffer}>
            <ClipboardList size={18} /> {L('Take the assessment', 'ابدأ التقييم')}
          </Link>
        </div>
      )}

      {!active && (
        <Section title={L('Start training', 'ابدأ التدريب')}>
          {nextDay && (
            <div className="card">
              <p className="eyebrow">{plan.name?.en ? pick(plan.name) : plan.name}</p>
              <p className="mt-1 text-lg font-extrabold">{nextDay.name?.en ? pick(nextDay.name) : nextDay.name}</p>
              <p className="muted mt-1 text-sm">
                {nextDay.exercises.map((id) => pick(EXERCISES[id]?.name)).filter(Boolean).join(L(' · ', ' · '))}
              </p>
              <button
                className="btn-primary mt-3 w-full"
                onClick={() => {
                  start(nextDay.name?.en ? pick(nextDay.name) : nextDay.name, nextDay.exercises.map((id) => EXERCISES[id]).filter(Boolean), nextIndex);
                }}
              >
                <Play size={18} /> {L('Start this day', 'ابدأ هذا اليوم')}
              </button>
            </div>
          )}
          <button className="btn-primary w-full" onClick={() => start(L('Free workout', 'تمرين حر'), [])}>
            <Play size={18} /> {L('Start a free workout', 'ابدأ تمريناً حراً')}
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button className="btn-soft" onClick={() => setChoosing(true)}>
              {plan ? L('Change programme', 'تغيير البرنامج') : L('Choose a programme', 'اختر برنامجاً')}
            </button>
            <Link to="/gym/history" className="btn-soft">
              {L('Log or edit a past day', 'تسجيل أو تعديل يوم سابق')}
            </Link>
          </div>
          {!program && (
            <Link to="/gym/program" className="btn-soft w-full">
              <ClipboardList size={16} /> {L('Know your level — get your programme', 'اعرف مستواك وخد برنامجك')}
            </Link>
          )}
        </Section>
      )}

      <div className="card">
        <div className="mb-3 flex items-baseline justify-between">
          <p className="font-bold">{L('This week', 'هذا الأسبوع')}</p>
          <p className="muted tabular text-sm">
            {L(`${num(week.reduce((s, d) => s + d.volume, 0))} kg lifted · ${records} records`, `${num(week.reduce((s, d) => s + d.volume, 0))} كجم مرفوعة · ${records} أرقام قياسية`)}
          </p>
        </div>
        <LineChart
          color={COLOR}
          data={week.map((d) => ({ label: date(fromKey(d.key), { weekday: 'short' }), value: d.minutes }))}
          format={(v) => L(`${v} min`, `${v} دقيقة`)}
        />
      </div>

      <Sheet open={choosing} onClose={() => setChoosing(false)} title={L('Training programme', 'برنامج التمرين')}>
        {PROGRAMS.map((p) => (
          <button
            key={p.id}
            className={`card block w-full text-start ${plan?.id === p.id ? 'ring-2 ring-brand-600' : ''}`}
            onClick={() => {
              setPlan({ ...p, next: 0 });
              setChoosing(false);
            }}
          >
            <p className="font-bold">{pick(p.name)}</p>
            <p className="muted text-sm">{pick(p.about)}</p>
          </button>
        ))}
        <button className="btn-primary w-full" onClick={askProgram} disabled={busy === 'plan' || !aiAvailable()}>
          <Sparkles size={18} />
          {busy === 'plan' ? L('Writing your programme…', 'جارٍ كتابة برنامجك…') : L('Let the AI write one for me', 'دع الذكاء الاصطناعي يكتب لي برنامجاً')}
        </button>
        {!aiAvailable() && <p className="muted text-center text-sm">{L('Needs AI, see Settings.', 'يحتاج إلى الذكاء الاصطناعي، راجع الإعدادات.')}</p>}
        {plan && (
          <button className="btn-danger w-full" onClick={() => { setPlan(null); setChoosing(false); }}>
            {L('Train without a programme', 'التمرين بدون برنامج')}
          </button>
        )}
      </Sheet>
    </Page>
  );
}
