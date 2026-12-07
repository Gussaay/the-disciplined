// The IELTS section: a home with the four skills and the person's
// expected bands, vocabulary & grammar units with the five-step study
// loop (Learn → Shadow → Make sentences → Quiz → IELTS task), the
// skill rooms (in IeltsSkills.jsx), and My results — every saved score
// in one list, which is also where the expected bands come from
// (lib/ielts.js: the most recent result per skill).
import { useMemo, useState } from 'react';
import { BookOpen, Check, ChevronLeft, ChevronRight, GraduationCap, Headphones, PenLine, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Section, Segmented, useToast } from './ui';
import { AiSetupNote, useAiError } from './Ai';
import { aiAvailable, askAI } from '../lib/ai';
import { coachFeedbackPrompt, correctionPrompt, readCoachFeedback, readCorrection } from '../lib/aiPrompts';
import { addResult, buildVocabQuiz, expectedBands, markUnitStep, recordQuizScore, stepsDone, unitProgress, UNIT_STEPS } from '../lib/ielts';
import { characterById, DEFAULT_CHARACTER_ID } from '../lib/characters';
import { VOCAB_UNITS } from '../data/ieltsVocab';
import { GRAMMAR_UNITS } from '../data/ieltsGrammar';
import { LISTENING_PARTS, QUESTION_TYPES, READING_PASSAGES } from '../data/ieltsPractice';
import ShadowPractice from './ShadowPractice';
import { speakLine } from './ShadowStudio';
import TalkingCharacter from './TalkingCharacter';
import { IELTS_COLOR, ListeningView, MockView, ReadingView, RecordButton, SpeakingTestView, useAnswerRecorder, WritingView } from './IeltsSkills';

const EMPTY_OBJ = {};
const EMPTY_ARR = [];
const STEP_LABELS = {
  learn: { en: 'Learn', ar: 'تعلّم' },
  shadow: { en: 'Shadow', ar: 'حاكِ' },
  make: { en: 'Make sentences', ar: 'كوّن جملاً' },
  quiz: { en: 'Quiz', ar: 'اختبار' },
  task: { en: 'IELTS task', ar: 'مهمة آيلتس' },
};

function BandChip({ band }) {
  return (
    <span className="tabular rounded-full px-3 py-1 text-lg font-extrabold text-white" style={{ background: band ? IELTS_COLOR : '#9AA3B2' }} dir="ltr">
      {band ?? '—'}
    </span>
  );
}

function Home({ english, bands, go, vocabDone, grammarDone }) {
  const { L, pick } = useLang();
  const [charId] = useStore('engCharacter', DEFAULT_CHARACTER_ID);
  const character = characterById(charId);
  const skills = [
    { key: 'listening', label: L('Listening', 'الاستماع'), icon: '🎧', view: 'listening' },
    { key: 'reading', label: L('Reading', 'القراءة'), icon: '📖', view: 'reading' },
    { key: 'writing', label: L('Writing', 'الكتابة'), icon: '✍️', view: 'writing' },
    { key: 'speaking', label: L('Speaking', 'المحادثة'), icon: '🗣️', view: 'speaking' },
  ];
  return (
    <>
      <div className="card flex items-center gap-3">
        <TalkingCharacter character={character} size={64} state="happy" />
        <div className="min-w-0 flex-1">
          <p className="font-extrabold">{L('IELTS preparation', 'التحضير للآيلتس')}</p>
          <p className="muted text-sm">
            {bands.overall
              ? L(`Your expected overall band is ${bands.overall} — from your saved results.`, `باندك العام المتوقع ${bands.overall} — من نتائجك المحفوظة.`)
              : L('Practise a skill and your expected band will appear here. Bands are approximate, for training.', 'تدرّب على مهارة وسيظهر باندك المتوقع هنا. الباندات تقريبية، للتدريب.')}
          </p>
        </div>
        {bands.overall && <BandChip band={bands.overall} />}
      </div>

      <div className="grid grid-cols-2 gap-2">
        {skills.map((s) => (
          <button key={s.key} onClick={() => go(s.view)} className="card !p-3 text-start">
            <p className="text-xl" aria-hidden>{s.icon}</p>
            <p className="mt-1 font-extrabold">{s.label}</p>
            <p className="muted text-xs">{L('Expected band', 'الباند المتوقع')}</p>
            <p className="tabular text-2xl font-extrabold" style={{ color: IELTS_COLOR }} dir="ltr">{bands[s.key] ?? '—'}</p>
          </button>
        ))}
      </div>

      <Section title={L('Vocabulary & grammar units', 'وحدات المفردات والقواعد')}>
        <div className="grid gap-2">
          <button onClick={() => go('vocab')} className="card flex items-center gap-3 !p-3 text-start">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl text-white" style={{ background: IELTS_COLOR }}><BookOpen size={20} /></span>
            <span className="min-w-0 flex-1">
              <span className="block font-extrabold">{L('Vocabulary units', 'وحدات المفردات')}</span>
              <span className="muted block text-sm">{L(`${VOCAB_UNITS.length} topics · ${vocabDone} steps done`, `${VOCAB_UNITS.length} موضوعات · ${vocabDone} خطوة منجزة`)}</span>
            </span>
            <ChevronLeft size={18} className="muted flip-rtl" />
          </button>
          <button onClick={() => go('grammar')} className="card flex items-center gap-3 !p-3 text-start">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl text-white" style={{ background: '#0E9384' }}><PenLine size={20} /></span>
            <span className="min-w-0 flex-1">
              <span className="block font-extrabold">{L('Grammar units', 'وحدات القواعد')}</span>
              <span className="muted block text-sm">{L(`${GRAMMAR_UNITS.length} structures · ${grammarDone} steps done`, `${GRAMMAR_UNITS.length} تراكيب · ${grammarDone} خطوة منجزة`)}</span>
            </span>
            <ChevronLeft size={18} className="muted flip-rtl" />
          </button>
        </div>
      </Section>

      <div className="grid gap-2">
        <button onClick={() => go('mock')} className="card flex items-center gap-3 !p-3 text-start">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl text-white" style={{ background: '#B97F10' }}><GraduationCap size={20} /></span>
          <span className="min-w-0 flex-1">
            <span className="block font-extrabold">{L('Mock exam', 'اختبار تجريبي')}</span>
            <span className="muted block text-sm">{L('Listening + Reading + Writing, back to back', 'استماع + قراءة + كتابة، على التوالي')}</span>
          </span>
          <ChevronLeft size={18} className="muted flip-rtl" />
        </button>
        <button onClick={() => go('results')} className="card flex items-center gap-3 !p-3 text-start">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl text-white" style={{ background: '#2F7D4F' }}><Trophy size={20} /></span>
          <span className="min-w-0 flex-1">
            <span className="block font-extrabold">{L('My results', 'نتائجي')}</span>
            <span className="muted block text-sm">{L('Every band and score you have saved', 'كل الباندات والنتائج التي حفظتها')}</span>
          </span>
          <ChevronLeft size={18} className="muted flip-rtl" />
        </button>
      </div>
    </>
  );
}

function UnitList({ units, kind, progress, go }) {
  const { L, pick } = useLang();
  return (
    <div className="space-y-2">
      {units.map((u) => {
        const done = stepsDone(progress, u.id);
        const best = unitProgress(progress, u.id).bestQuiz;
        return (
          <button key={u.id} onClick={() => go({ name: 'unit', unit: u, kind })} className="card flex w-full items-center gap-3 !p-3 text-start">
            <span className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl text-white" style={{ background: done === 5 ? '#2F7D4F' : IELTS_COLOR }}>
              {done === 5 ? <Check size={20} /> : <span className="tabular text-sm font-extrabold">{done}/5</span>}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-extrabold" dir="auto">{pick(kind === 'vocab' ? u.topic : u.title)}</span>
              <span className="muted block text-sm">
                {kind === 'vocab'
                  ? L(`${u.words.length} words`, `${u.words.length} كلمات`)
                  : L('rule, examples, quiz', 'القاعدة والأمثلة والاختبار')}
                {best > 0 && <> · {L(`best quiz ${best}/8`, `أفضل اختبار ${best}/8`)}</>}
              </span>
            </span>
            <ChevronLeft size={18} className="muted flip-rtl shrink-0" />
          </button>
        );
      })}
    </div>
  );
}

function UnitQuiz({ unit, onScore }) {
  const { L } = useLang();
  const quiz = useMemo(() => (unit.words ? buildVocabQuiz(unit) : unit.quiz || []), [unit]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const score = quiz.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
  if (!quiz.length) return null;
  return (
    <div className="space-y-2.5">
      {quiz.map((q, i) => (
        <div key={i} className="rounded-xl bg-brand-900/5 p-3 dark:bg-white/5">
          <p className="text-sm font-bold" dir="ltr" lang="en"><span className="muted tabular">{i + 1}.</span> {q.q}</p>
          <div className="mt-2 grid gap-1.5">
            {q.options.map((opt, j) => {
              const chosen = answers[i] === j;
              const cls = submitted
                ? j === q.answer
                  ? 'bg-[#2F7D4F] text-white'
                  : chosen
                    ? 'bg-[#BC3B30] text-white'
                    : 'bg-white dark:bg-[#12201F] opacity-70'
                : chosen
                  ? 'text-white'
                  : 'bg-white dark:bg-[#12201F]';
              return (
                <button
                  key={j}
                  disabled={submitted}
                  onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                  className={`rounded-lg px-3 py-2 text-start text-sm font-bold ${cls}`}
                  style={!submitted && chosen ? { background: IELTS_COLOR } : undefined}
                  dir="auto" lang="en"
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {submitted && <p className="muted mt-1.5 text-xs" dir="ltr" lang="en">{q.why}</p>}
        </div>
      ))}
      {!submitted ? (
        <button
          className="btn-primary w-full"
          disabled={Object.keys(answers).length < quiz.length}
          onClick={() => { setSubmitted(true); onScore(score); }}
        >
          {L('Check my answers', 'صحّح إجاباتي')}
        </button>
      ) : (
        <p className="text-center font-extrabold" style={{ color: IELTS_COLOR }}>
          {L(`You scored ${score} / ${quiz.length}`, `نتيجتك ${score} / ${quiz.length}`)}
        </p>
      )}
    </div>
  );
}

function UnitDetail({ unit, kind, english, progress, setProgress, go }) {
  const { L, pick, lang } = useLang();
  const aiError = useAiError();
  const toast = useToast();
  const [step, setStep] = useState('learn');
  const [shadowIdx, setShadowIdx] = useState(0);
  const [makeWord, setMakeWord] = useState(unit.words?.[0]?.w || '');
  const [sentence, setSentence] = useState('');
  const [correction, setCorrection] = useState(null);
  const [busy, setBusy] = useState(false);
  const [taskText, setTaskText] = useState('');
  const [taskFb, setTaskFb] = useState(null);
  const recorder = useAnswerRecorder();
  const prog = unitProgress(progress, unit.id);
  const examples = unit.words ? unit.words.map((w) => w.example) : unit.examples;
  const mark = (s) => setProgress((p) => markUnitStep(p, unit.id, s));

  const checkSentence = async () => {
    setBusy(true);
    setCorrection(null);
    try {
      const target = kind === 'vocab' ? ` using the word “${makeWord}”` : ` using ${pick(unit.title)}`;
      const out = readCorrection(await askAI({ ...correctionPrompt(`${sentence.trim()} [The learner was asked to write a sentence${target}.]`, 'B2', lang), json: true }));
      setCorrection(out);
      mark('make');
    } catch (error) {
      aiError(error);
    } finally {
      setBusy(false);
    }
  };

  const doTask = async () => {
    setBusy(true);
    setTaskFb(null);
    try {
      if (unit.task.type === 'speaking') {
        const fb = readCoachFeedback(await askAI({
          ...coachFeedbackPrompt({ topic: pick(kind === 'vocab' ? unit.topic : unit.title), question: unit.task.prompt, answer: taskText.trim(), level: 'B2' }),
          json: true,
        }));
        setTaskFb({ kind: 'speaking', fb });
      } else {
        const out = readCorrection(await askAI({ ...correctionPrompt(taskText.trim(), 'B2', lang), json: true }));
        setTaskFb({ kind: 'writing', fb: out });
      }
      mark('task');
      toast(L('Task saved — step complete', 'حُفظت المهمة — اكتملت الخطوة'));
    } catch (error) {
      aiError(error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="card">
        <p className="text-lg font-extrabold" dir="auto">{pick(kind === 'vocab' ? unit.topic : unit.title)}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {UNIT_STEPS.map((s) => (
            <button
              key={s}
              onClick={() => setStep(s)}
              aria-pressed={step === s}
              className={`chip text-xs ${step === s ? 'text-white' : ''}`}
              style={step === s ? { background: IELTS_COLOR } : undefined}
            >
              {prog.steps?.[s] ? '✓ ' : ''}{pick(STEP_LABELS[s])}
            </button>
          ))}
        </div>
        <p className="muted mt-2 text-xs">{L(`${stepsDone(progress, unit.id)} of 5 steps done`, `${stepsDone(progress, unit.id)} من 5 خطوات منجزة`)}{prog.bestQuiz > 0 && <> · {L(`best quiz ${prog.bestQuiz}/8`, `أفضل اختبار ${prog.bestQuiz}/8`)}</>}</p>
      </div>

      {step === 'learn' && (
        <>
          {kind === 'vocab' ? (
            <div className="space-y-2">
              {unit.words.map((w) => (
                <div key={w.w} className="card !p-3">
                  <div className="flex items-start gap-2">
                    <div className="min-w-0 flex-1">
                      <p dir="ltr" lang="en"><b className="text-lg">{w.w}</b> <span className="muted text-xs">{w.pos}</span></p>
                      <p className="text-sm" dir="ltr" lang="en">{w.meaning} · <span lang="ar">{w.ar}</span></p>
                      <p className="muted mt-1 text-sm" dir="ltr" lang="en">“{w.example}”</p>
                      <p className="mt-1 text-xs"><span className="eyebrow">{L('Goes with', 'يأتي مع')}</span> <span dir="ltr" lang="en">{w.collocations}</span></p>
                    </div>
                    <button className="muted flex h-10 w-10 shrink-0 items-center justify-center" aria-label={L(`Hear ${w.w}`, `اسمع ${w.w}`)} onClick={() => speakLine(w.example, 0.9)}>
                      <Volume2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              <div className="card space-y-2">
                <p className="eyebrow">{L('The rule', 'القاعدة')}</p>
                <p className="text-[15px] leading-relaxed" dir="ltr" lang="en">{unit.rule}</p>
                <p className="eyebrow">{L('The form', 'الصيغة')}</p>
                <p className="text-[15px] font-bold leading-relaxed" dir="ltr" lang="en">{unit.form}</p>
              </div>
              <div className="card space-y-1.5">
                <p className="eyebrow">{L('Examples', 'أمثلة')}</p>
                {unit.examples.map((ex, i) => (
                  <p key={i} className="flex items-start gap-2 text-[15px] leading-relaxed" dir="ltr" lang="en">
                    <span className="flex-1">{ex}</span>
                    <button className="muted shrink-0" aria-label={L('Listen', 'استمع')} onClick={() => speakLine(ex, 0.9)}><Volume2 size={15} /></button>
                  </p>
                ))}
              </div>
              <div className="card !p-3 text-sm" style={{ borderInlineStart: '4px solid #BC3B30' }}>
                <p className="eyebrow">{L('The classic mistake', 'الخطأ الشائع')}</p>
                <p className="mt-1" dir="ltr" lang="en"><span className="text-red-600 line-through dark:text-red-400">{unit.mistake.wrong}</span> → <b className="text-brand-700 dark:text-brand-200">{unit.mistake.right}</b></p>
                <p className="muted mt-1">{unit.mistake.why}</p>
              </div>
            </div>
          )}
          <button className="btn-primary w-full" onClick={() => { mark('learn'); setStep('shadow'); }}>
            <Check size={17} /> {L('I have studied these — next: shadow', 'درستها — التالي: المحاكاة')}
          </button>
        </>
      )}

      {step === 'shadow' && (
        <>
          <p className="muted px-1 text-sm">{L('Shadow the unit’s example sentences, one by one. Passing them all completes this step.', 'حاكِ جمل أمثلة الوحدة واحدة تلو الأخرى. نجاحها كلها يكمل هذه الخطوة.')}</p>
          <ShadowPractice
            items={examples.map((text) => ({ text }))}
            scoreKey={`ielts-${unit.id}`}
            index={shadowIdx}
            onIndex={setShadowIdx}
            onPlay={(i, speed) => speakLine(examples[i], speed)}
            onAllPassed={() => mark('shadow')}
            trackDifficult={false}
          />
          {!prog.steps?.shadow && (
            <button className="btn-soft w-full" onClick={() => mark('shadow')}>
              {L('I practised these aloud — mark done', 'تدربت عليها بصوت عالٍ — ضع علامة منجز')}
            </button>
          )}
        </>
      )}

      {step === 'make' && (
        <div className="card space-y-3">
          {kind === 'vocab' ? (
            <>
              <p className="font-bold">{L('Write a sentence using…', 'اكتب جملة مستخدماً…')}</p>
              <div className="flex flex-wrap gap-1.5">
                {unit.words.map((w) => (
                  <button key={w.w} onClick={() => setMakeWord(w.w)} aria-pressed={makeWord === w.w} className={`chip text-xs ${makeWord === w.w ? 'text-white' : ''}`} style={makeWord === w.w ? { background: IELTS_COLOR } : undefined} dir="ltr" lang="en">
                    {w.w}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p className="font-bold">{L(`Write a sentence using ${pick(unit.title)}`, `اكتب جملة مستخدماً ${pick(unit.title)}`)}</p>
          )}
          <textarea className="input min-h-[90px]" dir="ltr" lang="en" placeholder="Your sentence…" aria-label={L('Your sentence', 'جملتك')} value={sentence} onChange={(e) => setSentence(e.target.value)} />
          <button className="btn-primary w-full" disabled={busy || !aiAvailable() || sentence.trim().length < 8} onClick={checkSentence}>
            <Sparkles size={17} /> {busy ? L('Checking…', 'جارٍ التصحيح…') : L('Correct my sentence', 'صحّح جملتي')}
          </button>
          {!aiAvailable() && <AiSetupNote />}
          {correction && (
            <div className="space-y-2">
              <div className="rounded-xl bg-brand-900/5 p-3 dark:bg-white/5">
                <p className="eyebrow">{L('A better version', 'نسخة أفضل')}</p>
                <p className="mt-1 leading-relaxed" dir="ltr" lang="en">{correction.corrected}</p>
                {correction.praise && <p className="mt-1 text-sm font-bold text-brand-700 dark:text-brand-200">👍 {correction.praise}</p>}
              </div>
              {correction.mistakes.map((m, i) => (
                <p key={i} className="text-sm" dir="ltr" lang="en"><span className="text-red-600 line-through dark:text-red-400">{m.wrong}</span> → <b className="text-brand-700 dark:text-brand-200">{m.right}</b>{m.why && <span className="muted"> — {m.why}</span>}</p>
              ))}
            </div>
          )}
        </div>
      )}

      {step === 'quiz' && (
        <UnitQuiz unit={unit} onScore={(score) => setProgress((p) => recordQuizScore(p, unit.id, score))} />
      )}

      {step === 'task' && (
        <div className="card space-y-3">
          <p className="eyebrow">{unit.task.type === 'speaking' ? L('IELTS speaking task', 'مهمة محادثة آيلتس') : L('IELTS writing task', 'مهمة كتابة آيلتس')}</p>
          <p className="text-[15px] font-bold leading-relaxed" dir="ltr" lang="en">{unit.task.prompt}</p>
          <textarea
            className="input min-h-[120px]"
            dir="ltr" lang="en"
            placeholder={unit.task.type === 'speaking' ? L('Your spoken answer appears here…', 'يظهر جوابك المنطوق هنا…') : L('Write your answer here…', 'اكتب إجابتك هنا…')}
            aria-label={L('Your task answer', 'إجابة مهمتك')}
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
          />
          <div className="flex flex-wrap items-center gap-2">
            {unit.task.type === 'speaking' && <RecordButton recorder={recorder} onText={setTaskText} label={L('Answer by voice', 'أجب بصوتك')} />}
            <button className="btn-primary flex-1" disabled={busy || !aiAvailable() || taskText.trim().length < 15} onClick={doTask}>
              <Sparkles size={17} /> {busy ? L('Checking…', 'جارٍ التصحيح…') : L('Get feedback', 'احصل على التقييم')}
            </button>
          </div>
          {recorder.err && <p className="text-sm font-bold text-red-600">{recorder.err}</p>}
          {!aiAvailable() && <AiSetupNote />}
          {taskFb?.kind === 'speaking' && (
            <div className="space-y-2">
              {taskFb.fb.fixes.map((f, i) => (
                <p key={i} className="text-sm" dir="ltr" lang="en"><span className="text-red-600 line-through dark:text-red-400">{f.wrong}</span> → <b className="text-brand-700 dark:text-brand-200">{f.right}</b></p>
              ))}
              <div className="rounded-xl bg-brand-900/5 p-3 dark:bg-white/5">
                <p className="eyebrow">{L('A model answer', 'إجابة نموذجية')}</p>
                <p className="mt-1 leading-relaxed" dir="ltr" lang="en">{taskFb.fb.model}</p>
              </div>
            </div>
          )}
          {taskFb?.kind === 'writing' && (
            <div className="rounded-xl bg-brand-900/5 p-3 dark:bg-white/5">
              <p className="eyebrow">{L('Corrected version', 'النسخة المصححة')}</p>
              <p className="mt-1 leading-relaxed" dir="ltr" lang="en">{taskFb.fb.corrected}</p>
              {taskFb.fb.mistakes.map((m, i) => (
                <p key={i} className="mt-1 text-sm" dir="ltr" lang="en"><span className="text-red-600 line-through dark:text-red-400">{m.wrong}</span> → <b className="text-brand-700 dark:text-brand-200">{m.right}</b></p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function TypeLessons({ skill }) {
  const { L } = useLang();
  const [open, setOpen] = useState(null);
  const types = QUESTION_TYPES.filter((t) => t.skill === skill);
  return (
    <Section title={L('Question types — how to tackle them', 'أنواع الأسئلة — كيف تتعامل معها')}>
      <div className="space-y-2">
        {types.map((t) => (
          <div key={t.type} className="card !p-3">
            <button className="flex w-full items-center gap-2 text-start" onClick={() => setOpen(open === t.type ? null : t.type)} aria-expanded={open === t.type}>
              <span className="min-w-0 flex-1 font-extrabold" dir="ltr" lang="en">{t.type}</span>
              <ChevronRight size={17} className={`muted transition ${open === t.type ? 'rotate-90' : ''}`} />
            </button>
            {open === t.type && (
              <div className="mt-2 space-y-2 text-sm leading-relaxed">
                <ol className="list-decimal space-y-1 ps-5" dir="ltr" lang="en">{t.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
                <p className="eyebrow">{L('Common mistakes', 'أخطاء شائعة')}</p>
                <ul className="list-disc space-y-1 ps-5" dir="ltr" lang="en">{t.mistakes.map((s, i) => <li key={i}>{s}</li>)}</ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

function Results({ results }) {
  const { L, date } = useLang();
  if (!results.length) {
    return <p className="card muted text-center text-sm">{L('No results yet — finish a practice set, a writing task or a test and it will be saved here.', 'لا نتائج بعد — أنهِ تدريباً أو مهمة كتابة أو اختباراً وستُحفظ هنا.')}</p>;
  }
  return (
    <div className="card divide-y divide-brand-900/5 !py-1 dark:divide-white/5">
      {[...results].reverse().map((r, i) => (
        <div key={i} className="flex items-center gap-3 py-2.5">
          <span className="text-xl" aria-hidden>{r.skill === 'listening' ? '🎧' : r.skill === 'reading' ? '📖' : r.skill === 'writing' ? '✍️' : r.skill === 'speaking' ? '🗣️' : '🎓'}</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-bold" dir="auto">{r.label}</span>
            <span className="muted block text-xs">{date(new Date(`${r.at}T12:00:00`), { day: 'numeric', month: 'short', year: 'numeric' })} · {r.kind}</span>
          </span>
          {r.score != null && <span className="tabular shrink-0 text-sm font-bold" dir="ltr">{r.score}/{r.total}</span>}
          {r.band > 0 && <BandChip band={r.band} />}
        </div>
      ))}
    </div>
  );
}

export default function Ielts({ english }) {
  const { L } = useLang();
  const toast = useToast();
  const [view, setView] = useState({ name: 'home' });
  const [progress, setProgress] = useStore('ieltsProgress', EMPTY_OBJ);
  const [results, setResults] = useStore('ieltsResults', EMPTY_ARR);
  const [charId] = useStore('engCharacter', DEFAULT_CHARACTER_ID);
  const character = characterById(charId);
  const [listenIdx, setListenIdx] = useState(0);
  const [readIdx, setReadIdx] = useState(0);
  const bands = expectedBands(results);
  const totalSteps = (units) => units.reduce((s, u) => s + stepsDone(progress, u.id), 0);

  const saveResult = (entry) => {
    if (!entry) return;
    setResults((cur) => addResult(cur, entry));
    toast(L('Saved to My results', 'حُفظ في نتائجي'));
  };
  const go = (name) => setView(typeof name === 'string' ? { name } : name);
  const back = () => setView({ name: view.name === 'unit' ? view.kind : 'home' });

  const titles = {
    home: L('IELTS', 'الآيلتس'),
    vocab: L('Vocabulary units', 'وحدات المفردات'),
    grammar: L('Grammar units', 'وحدات القواعد'),
    unit: '',
    listening: L('Listening', 'الاستماع'),
    reading: L('Reading', 'القراءة'),
    writing: L('Writing', 'الكتابة'),
    speaking: L('Speaking test', 'اختبار المحادثة'),
    mock: L('Mock exam', 'اختبار تجريبي'),
    results: L('My results', 'نتائجي'),
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        {view.name !== 'home' && (
          <button className="btn-soft !px-3" onClick={back} aria-label={L('Back', 'رجوع')}>
            <ChevronRight size={17} className="flip-rtl" />
          </button>
        )}
        <p className="flex items-center gap-2 text-lg font-extrabold">
          <GraduationCap size={20} style={{ color: IELTS_COLOR }} /> {titles[view.name]}
        </p>
        {view.name === 'listening' && <span className="ms-auto"><Headphones size={18} className="muted" /></span>}
      </div>

      {view.name === 'home' && (
        <Home english={english} bands={bands} go={go} vocabDone={totalSteps(VOCAB_UNITS)} grammarDone={totalSteps(GRAMMAR_UNITS)} />
      )}
      {view.name === 'vocab' && <UnitList units={VOCAB_UNITS} kind="vocab" progress={progress} go={go} />}
      {view.name === 'grammar' && <UnitList units={GRAMMAR_UNITS} kind="grammar" progress={progress} go={go} />}
      {view.name === 'unit' && (
        <UnitDetail unit={view.unit} kind={view.kind} english={english} progress={progress} setProgress={setProgress} go={go} />
      )}
      {view.name === 'listening' && (
        <>
          <div className="flex flex-wrap gap-1.5">
            {LISTENING_PARTS.map((p, i) => (
              <button key={p.id} onClick={() => setListenIdx(i)} aria-pressed={listenIdx === i} className={`chip text-xs ${listenIdx === i ? 'text-white' : ''}`} style={listenIdx === i ? { background: IELTS_COLOR } : undefined} dir="ltr" lang="en">
                {p.title}
              </button>
            ))}
          </div>
          <ListeningView key={LISTENING_PARTS[listenIdx].id} part={LISTENING_PARTS[listenIdx]} onResult={saveResult} />
          <TypeLessons skill="listening" />
        </>
      )}
      {view.name === 'reading' && (
        <>
          <div className="flex flex-wrap gap-1.5">
            {READING_PASSAGES.map((p, i) => (
              <button key={p.id} onClick={() => setReadIdx(i)} aria-pressed={readIdx === i} className={`chip text-xs ${readIdx === i ? 'text-white' : ''}`} style={readIdx === i ? { background: IELTS_COLOR } : undefined} dir="ltr" lang="en">
                {p.title}
              </button>
            ))}
          </div>
          <ReadingView key={READING_PASSAGES[readIdx].id} passage={READING_PASSAGES[readIdx]} onResult={saveResult} />
          <TypeLessons skill="reading" />
        </>
      )}
      {view.name === 'writing' && <WritingView english={english} onResult={saveResult} />}
      {view.name === 'speaking' && <SpeakingTestView english={english} character={character} onResult={saveResult} />}
      {view.name === 'mock' && <MockView english={english} character={character} onResult={saveResult} />}
      {view.name === 'results' && <Results results={results} />}
    </div>
  );
}
