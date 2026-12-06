// The assessment and the programme it writes: six quick questions, an
// instant level, and a weekly programme generated from the catalogue —
// ready to train from today, and re-taken whenever life changes.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Check, ClipboardList, Dumbbell, Play, RotateCcw, Trash2 } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Page, Section, useConfirm, useToast } from '../components/ui';
import GymTabs from '../components/GymTabs';
import { EQUIPMENT, EXERCISES } from '../data/equipment';
import { assessLevel, generateProgram, startProgramDay } from '../lib/program';

const NONE = {};
const EMPTY = [];

export const LEVEL_TEXT = {
  beginner: { en: 'Beginner', ar: 'مبتدئ' },
  intermediate: { en: 'Intermediate', ar: 'متوسط' },
  advanced: { en: 'Advanced', ar: 'متقدم' },
};
export const GOAL_TEXT = {
  muscle: { en: 'Build muscle', ar: 'بناء العضلات' },
  fat: { en: 'Lose fat', ar: 'خسارة الدهون' },
  strength: { en: 'Get stronger', ar: 'زيادة القوة' },
  fitness: { en: 'General fitness', ar: 'لياقة عامة' },
};
export const GEAR_TEXT = {
  gym: { en: 'Full gym', ar: 'جيم كامل' },
  dumbbells: { en: 'Dumbbells at home', ar: 'دمبلز في البيت' },
  bodyweight: { en: 'Body weight only', ar: 'وزن الجسم فقط' },
};
const LIMIT_TEXT = {
  back: { en: 'Back', ar: 'الظهر' },
  knees: { en: 'Knees', ar: 'الركب' },
  shoulders: { en: 'Shoulders', ar: 'الأكتاف' },
};

const QUESTIONS = [
  {
    key: 'experience',
    title: { en: 'How long have you been training?', ar: 'منذ متى وأنت تتمرن؟' },
    options: [
      { value: 'never', en: 'Never trained', ar: 'لم أتمرن من قبل' },
      { value: 'lt6', en: 'Less than 6 months', ar: 'أقل من ٦ شهور' },
      { value: 'm6_24', en: '6 months to 2 years', ar: 'من ٦ شهور إلى سنتين' },
      { value: 'gt24', en: 'More than 2 years', ar: 'أكثر من سنتين' },
    ],
  },
  {
    key: 'goal',
    title: { en: 'What is your main goal?', ar: 'ما هدفك الأساسي؟' },
    options: [
      { value: 'muscle', ...GOAL_TEXT.muscle },
      { value: 'fat', ...GOAL_TEXT.fat },
      { value: 'strength', ...GOAL_TEXT.strength },
      { value: 'fitness', ...GOAL_TEXT.fitness },
    ],
  },
  {
    key: 'days',
    title: { en: 'How many days a week can you train?', ar: 'كم يوماً في الأسبوع تستطيع التمرين؟' },
    options: [
      { value: 2, en: '2 days a week', ar: 'يومان أسبوعياً' },
      { value: 3, en: '3 days a week', ar: '٣ أيام أسبوعياً' },
      { value: 4, en: '4 days a week', ar: '٤ أيام أسبوعياً' },
      { value: 5, en: '5 days a week', ar: '٥ أيام أسبوعياً' },
    ],
  },
  {
    key: 'gear',
    title: { en: 'What equipment do you have?', ar: 'ما الأجهزة المتاحة لك؟' },
    options: [
      { value: 'gym', ...GEAR_TEXT.gym },
      { value: 'dumbbells', ...GEAR_TEXT.dumbbells },
      { value: 'bodyweight', ...GEAR_TEXT.bodyweight },
    ],
  },
  {
    key: 'pushups',
    title: { en: 'How many push-ups can you do in one set?', ar: 'كم عدّة ضغط تستطيع في مجموعة واحدة؟' },
    options: [
      { value: 'none', en: 'Not yet', ar: 'لا أستطيع بعد' },
      { value: 'some', en: '1–10', ar: '١–١٠' },
      { value: 'many', en: '11–25', ar: '١١–٢٥' },
      { value: 'lots', en: 'More than 25', ar: 'أكثر من ٢٥' },
    ],
  },
  {
    key: 'limitations',
    multi: true,
    title: { en: 'Anything we should be careful with?', ar: 'هل هناك ما يجب الحذر منه؟' },
    hint: { en: 'Exercises that load the area are left out or swapped for safer ones.', ar: 'تُستبعد التمارين التي تُجهد المنطقة أو تُستبدل بأخرى أكثر أماناً.' },
    options: [
      { value: 'none', en: 'Nothing — all good', ar: 'لا شيء — كل شيء تمام' },
      { value: 'back', ...LIMIT_TEXT.back },
      { value: 'knees', ...LIMIT_TEXT.knees },
      { value: 'shoulders', ...LIMIT_TEXT.shoulders },
    ],
  },
];

const toolName = (id) => EQUIPMENT.find((t) => t.id === id)?.name;

function DayItems({ day, pick }) {
  return (
    <ul className="mt-2 space-y-1.5">
      {day.items.map((item) => (
        <li key={item.exerciseId} className="flex items-baseline gap-2 text-sm">
          <span className="min-w-0 flex-1">
            <span className="font-bold">{pick(EXERCISES[item.exerciseId]?.name)}</span>{' '}
            <span className="muted">· {pick(toolName(item.toolId))}</span>
          </span>
          <span className="tabular shrink-0 font-bold">
            {item.sets} × {item.reps}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function GymProgram() {
  const { L, pick } = useLang();
  const navigate = useNavigate();
  const toast = useToast();
  const confirm = useConfirm();
  const [program, setProgram] = useStore('program', null);
  const [sessions] = useStore('gymSessions', EMPTY);
  const [active, setActive] = useStore('gymActive', null);
  const [retaking, setRetaking] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(NONE);
  const [limits, setLimits] = useState(EMPTY);
  const [draft, setDraft] = useState(null);

  const inAssessment = !program || retaking || draft;
  const question = QUESTIONS[step];
  const dayTitle = (day) => L(day.nameEn, day.nameAr);

  const finishAnswers = (finalAnswers) => {
    setDraft(generateProgram(finalAnswers));
  };

  const choose = (q, value) => {
    const next = { ...answers, [q.key]: value };
    setAnswers(next);
    if (step + 1 < QUESTIONS.length) setStep(step + 1);
    else finishAnswers(next);
  };

  const toggleLimit = (value) => {
    if (value === 'none') {
      setLimits(['none']);
      return;
    }
    setLimits((prev) => {
      const without = prev.filter((v) => v !== 'none' && v !== value);
      return prev.includes(value) ? without : [...without, value];
    });
  };

  const continueLimits = () => {
    const chosen = limits.filter((v) => v !== 'none');
    const next = { ...answers, limitations: chosen };
    setAnswers(next);
    finishAnswers(next);
  };

  const restart = () => {
    setStep(0);
    setAnswers(NONE);
    setLimits(EMPTY);
    setDraft(null);
  };

  const saveDraft = () => {
    setProgram(draft);
    setDraft(null);
    setRetaking(false);
    restart();
    toast(L('Your programme is ready', 'برنامجك جاهز'));
  };

  const startDay = (index) => {
    const session = startProgramDay(program, index, sessions);
    if (!session) return;
    setActive(session);
    navigate('/gym/session');
  };

  const retake = async () => {
    const ok = await confirm({
      title: L('Retake the assessment?', 'إعادة التقييم؟'),
      body: L('A new programme replaces the current one.', 'سيحلّ برنامج جديد محل البرنامج الحالي.'),
      yes: L('Retake', 'إعادة'),
      danger: false,
    });
    if (ok) {
      restart();
      setRetaking(true);
    }
  };

  const remove = async () => {
    const ok = await confirm({
      title: L('Remove your programme?', 'حذف برنامجك؟'),
      body: L('You can take the assessment again any time.', 'يمكنك إجراء التقييم مجدداً في أي وقت.'),
      yes: L('Remove', 'حذف'),
    });
    if (ok) {
      setProgram(null);
      setRetaking(false);
    }
  };

  return (
    <Page goal="gym" title={L('My programme', 'برنامجي')} back="/gym">
      <GymTabs />

      {inAssessment && !draft && (
        <Section title={L('Know your level', 'اعرف مستواك')}>
          <div className="card">
            <div className="mb-1 flex items-center justify-between text-sm">
              <p className="font-bold">{pick(question.title)}</p>
              <p className="muted tabular">
                {step + 1} / {QUESTIONS.length}
              </p>
            </div>
            <div className="mb-4 h-2 overflow-hidden rounded-full bg-brand-900/10 dark:bg-white/10">
              <div className="h-full rounded-full bg-brand-600 transition-all" style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }} />
            </div>
            {question.hint && <p className="muted mb-3 text-sm">{pick(question.hint)}</p>}
            <div className="space-y-2">
              {question.options.map((option) => {
                const selected = question.multi ? limits.includes(option.value) : answers[question.key] === option.value;
                return (
                  <button
                    key={String(option.value)}
                    className={`card block w-full text-start ${selected ? 'ring-2 ring-brand-600' : ''}`}
                    onClick={() => (question.multi ? toggleLimit(option.value) : choose(question, option.value))}
                  >
                    <span className="flex items-center gap-2 font-bold">
                      {question.multi && (
                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${selected ? 'border-brand-600 bg-brand-600 text-white' : 'border-brand-900/30'}`}>
                          {selected && <Check size={14} />}
                        </span>
                      )}
                      {pick(option)}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex gap-2">
              {step > 0 && (
                <button className="btn-soft" onClick={() => setStep(step - 1)}>
                  <ArrowLeft size={16} className="flip-rtl" /> {L('Back', 'رجوع')}
                </button>
              )}
              {question.multi && (
                <button className="btn-primary flex-1" disabled={!limits.length} onClick={continueLimits}>
                  {L('See my programme', 'اعرض برنامجي')} <ArrowRight size={16} className="flip-rtl" />
                </button>
              )}
              {retaking && (
                <button className="btn-ghost" onClick={() => { restart(); setRetaking(false); }}>
                  {L('Cancel', 'إلغاء')}
                </button>
              )}
            </div>
          </div>
        </Section>
      )}

      {draft && (
        <Section title={L('Your result', 'نتيجتك')}>
          <div className="card text-center">
            <p className="eyebrow">{L('Your level', 'مستواك')}</p>
            <p className="mt-1 text-3xl font-extrabold">{pick(LEVEL_TEXT[draft.level])}</p>
            <p className="muted mx-auto mt-2 max-w-md text-sm">
              {L(
                `From your answers: ${pick(QUESTIONS[0].options.find((o) => o.value === answers.experience) || QUESTIONS[0].options[0])}, and ${pick(QUESTIONS[4].options.find((o) => o.value === answers.pushups) || QUESTIONS[4].options[0])} push-ups in one set.`,
                `من إجاباتك: ${pick(QUESTIONS[0].options.find((o) => o.value === answers.experience) || QUESTIONS[0].options[0])}، و${pick(QUESTIONS[4].options.find((o) => o.value === answers.pushups) || QUESTIONS[4].options[0])} في مجموعة واحدة.`,
              )}
            </p>
            <p className="muted mx-auto mt-1 max-w-md text-sm">
              {L(
                `So here is a ${draft.daysPerWeek}-day programme for ${pick(GOAL_TEXT[draft.goal]).toLowerCase()}, built from ${pick(GEAR_TEXT[draft.equipment]).toLowerCase()}${draft.limitations.length ? `, careful with your ${draft.limitations.map((x) => pick(LIMIT_TEXT[x])).join(', ')}` : ''}. Day 1 is ready now.`,
                `إليك برنامجاً من ${draft.daysPerWeek} أيام لأجل ${pick(GOAL_TEXT[draft.goal])}، مبنياً على ${pick(GEAR_TEXT[draft.equipment])}${draft.limitations.length ? ` مع الحذر بشأن ${draft.limitations.map((x) => pick(LIMIT_TEXT[x])).join('، ')}` : ''}. اليوم الأول جاهز الآن.`,
              )}
            </p>
          </div>
          {draft.days.map((day) => (
            <div key={day.nameEn} className="card">
              <p className="font-extrabold">{dayTitle(day)}</p>
              <DayItems day={day} pick={pick} />
            </div>
          ))}
          <button className="btn-primary w-full" onClick={saveDraft}>
            <Check size={18} /> {L('Start with this programme', 'ابدأ بهذا البرنامج')}
          </button>
          <button className="btn-soft w-full" onClick={restart}>
            <RotateCcw size={16} /> {L('Answer again', 'أجب من جديد')}
          </button>
        </Section>
      )}

      {program && !inAssessment && (
        <>
          <div className="card">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip chip-on">
                <ClipboardList size={14} /> {pick(LEVEL_TEXT[program.level])}
              </span>
              <span className="chip">
                <CalendarDays size={14} /> {L(`${program.daysPerWeek} days a week`, `${program.daysPerWeek} أيام أسبوعياً`)}
              </span>
              <span className="chip">
                <Dumbbell size={14} /> {pick(GEAR_TEXT[program.equipment])}
              </span>
            </div>
            <p className="muted mt-2 text-sm">
              {pick(GOAL_TEXT[program.goal])}
              {program.limitations?.length
                ? L(` · careful with: ${program.limitations.map((x) => pick(LIMIT_TEXT[x])).join(', ')}`, ` · مع الحذر بشأن: ${program.limitations.map((x) => pick(LIMIT_TEXT[x])).join('، ')}`)
                : ''}
            </p>
          </div>

          {active && (
            <Link to="/gym/session" className="btn-primary w-full">
              <Play size={18} /> {L('Continue the workout in progress', 'متابعة التمرين الجاري')}
            </Link>
          )}

          <Section title={L('Your week', 'أسبوعك')}>
            {program.days.map((day, index) => {
              const isNext = index === (Number(program.nextDayIndex) || 0) % program.days.length;
              return (
                <div key={day.nameEn} className={`card ${isNext ? 'ring-2 ring-brand-600' : ''}`}>
                  <div className="flex items-center gap-2">
                    <p className="flex-1 font-extrabold">{dayTitle(day)}</p>
                    {isNext && <span className="chip chip-on">{L('Up next', 'التالي')}</span>}
                  </div>
                  <DayItems day={day} pick={pick} />
                  {!active && (
                    <button className={isNext ? 'btn-primary mt-3 w-full' : 'btn-soft mt-3 w-full'} onClick={() => startDay(index)}>
                      <Play size={16} /> {isNext ? L("Start today's workout", 'ابدأ تمرين اليوم') : L('Start this day', 'ابدأ هذا اليوم')}
                    </button>
                  )}
                </div>
              );
            })}
          </Section>

          <div className="grid grid-cols-2 gap-2">
            <button className="btn-soft" onClick={retake}>
              <RotateCcw size={16} /> {L('Retake assessment', 'إعادة التقييم')}
            </button>
            <button className="btn-danger" onClick={remove}>
              <Trash2 size={16} /> {L('Remove programme', 'حذف البرنامج')}
            </button>
          </div>
        </>
      )}
    </Page>
  );
}
