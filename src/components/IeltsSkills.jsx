// The IELTS skill rooms: Listening and Reading practice sets with
// reasons for every answer, Writing Tasks 1 & 2 with AI examiner
// feedback, the full Speaking test with the chosen character as
// examiner, and the Mock exam that runs three sections back to back.
// Bands from practice sets come from lib/ielts.js's approximate
// conversion; writing and speaking bands are AI estimates — the UI
// says so wherever they appear.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronRight, Flag, Mic, Play, Sparkles, Square, Timer, Volume2, X } from 'lucide-react';
import { useLang } from '../i18n';
import { Section, Segmented, useToast } from './ui';
import { AiSetupNote, useAiError } from './Ai';
import { aiAvailable, askAI, transcribe } from '../lib/ai';
import { recordingSupported, startRecording } from '../lib/voice';
import { ieltsSpeakingPrompt, ieltsWritingPrompt, readIeltsSpeaking, readIeltsWriting } from '../lib/aiPrompts';
import { roundBand, scoreToBand } from '../lib/ielts';
import { LISTENING_PARTS, READING_PASSAGES, SPEAKING_TEST_SETS, WRITING_TASK1, WRITING_TASK2 } from '../data/ieltsPractice';
import TalkingCharacter, { speakInCharacter, stopCharacterSpeech } from './TalkingCharacter';

export const IELTS_COLOR = '#4B5FC4';
const CHART_COLORS = ['#4B5FC4', '#0E9384', '#D9622B', '#C44E6D', '#B97F10'];

// --- shared small pieces -------------------------------------------------

/** Record → transcribe, the same little state machine the Speak tab uses. */
export function useAnswerRecorder() {
  const { L } = useLang();
  const [phase, setPhase] = useState('idle');
  const [err, setErr] = useState('');
  const recRef = useRef(null);
  const start = async () => {
    setErr('');
    try {
      recRef.current = await startRecording();
      setPhase('recording');
    } catch {
      setErr(L('Microphone is not available on this device.', 'الميكروفون غير متاح على هذا الجهاز.'));
    }
  };
  const stop = async () => {
    const rec = recRef.current;
    recRef.current = null;
    if (!rec) { setPhase('idle'); return null; }
    setPhase('busy');
    try {
      const audio = await rec.stop();
      return await transcribe(audio, 'en');
    } catch (e) {
      setErr(e?.message || L('Could not hear that. Try again.', 'تعذّر سماع ذلك. حاول مجدداً.'));
      return null;
    } finally {
      setPhase('idle');
    }
  };
  return { phase, err, start, stop, canRecord: aiAvailable() && recordingSupported() };
}

export function RecordButton({ recorder, onText, label }) {
  const { L } = useLang();
  if (!recorder.canRecord) return null;
  const toggle = async () => {
    if (recorder.phase === 'recording') {
      const text = await recorder.stop();
      if (text) onText(text);
    } else {
      recorder.start();
    }
  };
  return (
    <button
      onClick={toggle}
      disabled={recorder.phase === 'busy'}
      className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold text-white disabled:opacity-50 ${recorder.phase === 'recording' ? 'animate-pulse bg-red-600' : ''}`}
      style={recorder.phase === 'recording' ? undefined : { background: '#D9622B' }}
      aria-label={label}
    >
      {recorder.phase === 'recording' ? <Square size={15} /> : <Mic size={16} />}
      {recorder.phase === 'recording' ? L('Stop', 'أوقف') : recorder.phase === 'busy' ? L('Listening…', 'جارٍ السماع…') : L('Speak', 'تحدّث')}
    </button>
  );
}

/** A guidance countdown (real IELTS section length). It never blocks:
 *  when it reaches zero it just says time is up. */
export function GuidanceTimer({ minutes }) {
  const { L } = useLang();
  const [left, setLeft] = useState(minutes * 60);
  useEffect(() => {
    setLeft(minutes * 60);
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [minutes]);
  const mm = String(Math.floor(left / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');
  return (
    <span className={`chip tabular text-xs ${left === 0 ? '!bg-red-600 text-white' : ''}`} dir="ltr">
      <Timer size={13} /> {left === 0 ? L('Time up — finish when ready', 'انتهى الوقت — أنهِ عندما تكون جاهزاً') : `${mm}:${ss}`}
    </span>
  );
}

/** A set of multiple-choice questions with check-and-learn grading. */
export function QuestionRunner({ questions, onDone, doneLabel }) {
  const { L } = useLang();
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const score = questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
  const allAnswered = questions.every((_, i) => answers[i] !== undefined);

  const submit = () => {
    setSubmitted(true);
    onDone?.(score, questions.length);
  };

  return (
    <div className="space-y-3">
      {questions.map((q, i) => {
        const chosen = answers[i];
        const right = q.answer;
        return (
          <div key={i} className="card !p-3">
            <p className="text-sm font-bold" dir="ltr" lang="en">
              <span className="muted tabular">{i + 1}.</span> <span className="chip me-1 text-[10px]">{q.type}</span> {q.q}
            </p>
            <div className="mt-2 grid gap-1.5">
              {q.options.map((opt, j) => {
                const isChosen = chosen === j;
                const isRight = right === j;
                const cls = submitted
                  ? isRight
                    ? 'bg-[#2F7D4F] text-white'
                    : isChosen
                      ? 'bg-[#BC3B30] text-white'
                      : 'bg-brand-900/5 dark:bg-white/5 opacity-70'
                  : isChosen
                    ? 'text-white'
                    : 'bg-brand-900/5 dark:bg-white/5';
                return (
                  <button
                    key={j}
                    disabled={submitted}
                    onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2 text-start text-sm font-bold ${cls}`}
                    style={!submitted && isChosen ? { background: IELTS_COLOR } : undefined}
                    dir="ltr" lang="en"
                  >
                    <span className="flex-1">{opt}</span>
                    {submitted && isRight && <Check size={16} />}
                    {submitted && isChosen && !isRight && <X size={16} />}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p className={`mt-2 text-sm ${chosen === right ? 'text-[#2F7D4F]' : 'text-[#BC3B30]'} font-bold`}>
                {chosen === right ? L('Correct.', 'صحيح.') : L(`Answer: ${q.options[right]}`, `الإجابة: ${q.options[right]}`)}
                <span className="muted block font-normal">{q.reason}</span>
              </p>
            )}
          </div>
        );
      })}
      {!submitted ? (
        <button className="btn-primary w-full" disabled={!allAnswered} onClick={submit}>
          <Flag size={17} /> {doneLabel || L('Check my answers', 'صحّح إجاباتي')}
        </button>
      ) : (
        <div className="card text-center">
          <p className="tabular text-2xl font-extrabold" style={{ color: IELTS_COLOR }}>{score} / {questions.length}</p>
          <p className="muted text-sm">{L(`Approximate band ${scoreToBand(score, questions.length)}`, `الباند التقريبي ${scoreToBand(score, questions.length)}`)}</p>
        </div>
      )}
    </div>
  );
}

// --- Writing Task 1 chart ------------------------------------------------

export function ChartView({ chart }) {
  const W = 340;
  const H = 210;
  const padL = 34;
  const padB = 26;
  const plotW = W - padL - 8;
  const plotH = H - 14 - padB;
  if (chart.chartType === 'pie') {
    const total = chart.data.slices.reduce((s, x) => s + x.value, 0) || 1;
    let acc = 0;
    const R = 78;
    const cx = 100;
    const cy = 100;
    const paths = chart.data.slices.map((s, i) => {
      const a0 = (acc / total) * Math.PI * 2 - Math.PI / 2;
      acc += s.value;
      const a1 = (acc / total) * Math.PI * 2 - Math.PI / 2;
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const x0 = cx + R * Math.cos(a0);
      const y0 = cy + R * Math.sin(a0);
      const x1 = cx + R * Math.cos(a1);
      const y1 = cy + R * Math.sin(a1);
      return <path key={i} d={`M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`} fill={CHART_COLORS[i % CHART_COLORS.length]} stroke="#fff" strokeWidth={1.5} />;
    });
    return (
      <div className="flex flex-wrap items-center gap-3" dir="ltr">
        <svg width={200} height={200} viewBox="0 0 200 200">{paths}</svg>
        <ul className="space-y-1 text-sm">
          {chart.data.slices.map((s, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
              <span lang="en">{s.label}</span>
              <b className="tabular">{s.value}{chart.data.unit}</b>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  const max = Math.max(...chart.data.series.flatMap((s) => s.values)) * 1.15;
  const y = (v) => 14 + plotH - (v / max) * plotH;
  const grid = [0, 0.5, 1].map((f) => (
    <g key={f}>
      <line x1={padL} x2={W - 8} y1={y(max * f)} y2={y(max * f)} stroke="currentColor" opacity={0.12} />
      <text x={padL - 5} y={y(max * f) + 4} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.6}>{Math.round(max * f)}</text>
    </g>
  ));
  if (chart.chartType === 'line') {
    const x = (i) => padL + (i / (chart.data.labels.length - 1)) * plotW;
    return (
      <div dir="ltr">
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} className="max-w-[420px]">
          {grid}
          {chart.data.series.map((s, si) => (
            <g key={si}>
              <polyline points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={CHART_COLORS[si]} strokeWidth={2.4} />
              {s.values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={3.2} fill={CHART_COLORS[si]} />)}
            </g>
          ))}
          {chart.data.labels.map((l, i) => <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize={10} fill="currentColor">{l}</text>)}
        </svg>
        <ChartLegend chart={chart} />
      </div>
    );
  }
  const groups = chart.data.labels.length;
  const groupW = plotW / groups;
  const barW = Math.min(20, (groupW - 10) / chart.data.series.length);
  return (
    <div dir="ltr">
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} className="max-w-[420px]">
        {grid}
        {chart.data.labels.map((l, gi) => (
          <g key={gi}>
            {chart.data.series.map((s, si) => {
              const bx = padL + gi * groupW + (groupW - barW * chart.data.series.length) / 2 + si * barW;
              return <rect key={si} x={bx} y={y(s.values[gi])} width={barW - 2} height={14 + plotH - y(s.values[gi])} rx={2} fill={CHART_COLORS[si]} />;
            })}
            <text x={padL + gi * groupW + groupW / 2} y={H - 8} textAnchor="middle" fontSize={10} fill="currentColor">{l}</text>
          </g>
        ))}
      </svg>
      <ChartLegend chart={chart} />
    </div>
  );
}

function ChartLegend({ chart }) {
  return (
    <ul className="mt-1 flex flex-wrap gap-3 text-xs" dir="ltr">
      {chart.data.series.map((s, i) => (
        <li key={i} className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
          <span lang="en">{s.name}</span>
        </li>
      ))}
    </ul>
  );
}

// --- Listening ------------------------------------------------------------

function useScriptPlayer(lines) {
  const [playing, setPlaying] = useState(false);
  const stopRef = useRef(false);
  useEffect(() => () => { stopRef.current = true; try { window.speechSynthesis?.cancel(); } catch { /* none */ } }, []);
  const stop = () => {
    stopRef.current = true;
    try { window.speechSynthesis?.cancel(); } catch { /* none */ }
    setPlaying(false);
  };
  const play = () => {
    try {
      const synth = window.speechSynthesis;
      if (!synth) return;
      stopRef.current = false;
      synth.cancel();
      setPlaying(true);
      const speakNext = (i) => {
        if (stopRef.current) { setPlaying(false); return; }
        if (i >= lines.length) { setPlaying(false); return; }
        const u = new SpeechSynthesisUtterance(lines[i]);
        u.lang = 'en-GB';
        u.rate = 0.95;
        u.onend = () => speakNext(i + 1);
        u.onerror = () => speakNext(i + 1);
        synth.speak(u);
      };
      speakNext(0);
    } catch { setPlaying(false); }
  };
  return { playing, play, stop };
}

export function ListeningView({ part, onResult, hidePlayer = false }) {
  const { L } = useLang();
  const player = useScriptPlayer(part.script);
  const [plays, setPlays] = useState(0);
  return (
    <div className="space-y-3">
      <div className="card space-y-2">
        <p className="font-extrabold" dir="ltr" lang="en">{part.title}</p>
        <p className="muted text-sm">{part.intro}</p>
        {!hidePlayer && (
          <div className="flex items-center gap-2">
            {player.playing ? (
              <button className="btn text-white" style={{ background: '#BC3B30' }} onClick={player.stop}>
                <Square size={16} /> {L('Stop', 'أوقف')}
              </button>
            ) : (
              <button className="btn text-white" style={{ background: IELTS_COLOR }} onClick={() => { setPlays((n) => n + 1); player.play(); }}>
                <Play size={16} /> {plays ? L('Listen again', 'استمع مجدداً') : L('Listen', 'استمع')}
              </button>
            )}
            <span className="muted text-xs">{L('In the real test you hear it once — here you may replay to learn.', 'في الاختبار الحقيقي تسمعه مرة واحدة — هنا يمكنك الإعادة للتعلّم.')}</span>
          </div>
        )}
      </div>
      <QuestionRunner
        questions={part.questions}
        onDone={(score, total) => onResult?.({ skill: 'listening', kind: 'practice', label: part.title, score, total, band: scoreToBand(score, total) })}
      />
    </div>
  );
}

export function ReadingView({ passage, onResult }) {
  return (
    <div className="space-y-3">
      <div className="card space-y-2" dir="ltr">
        <p className="text-lg font-extrabold" lang="en">{passage.title}</p>
        {passage.passage.map((p, i) => (
          <p key={i} className="text-[15px] leading-relaxed" lang="en">
            {passage.headings && <b className="tabular me-1">{i + 1}.</b>}{p}
          </p>
        ))}
      </div>
      <QuestionRunner
        questions={passage.questions}
        onDone={(score, total) => onResult?.({ skill: 'reading', kind: 'practice', label: passage.title, score, total, band: scoreToBand(score, total) })}
      />
    </div>
  );
}

// --- Writing ---------------------------------------------------------------

export function WritingFeedbackCard({ fb }) {
  const { L } = useLang();
  const rows = [
    [L('Task achievement / response', 'إنجاز المهمة والاستجابة'), fb.taskResponse],
    [L('Coherence & cohesion', 'التماسك والترابط'), fb.coherence],
    [L('Vocabulary', 'المفردات'), fb.vocabulary],
    [L('Grammar', 'القواعد'), fb.grammar],
  ].filter(([, v]) => v);
  return (
    <div className="space-y-2">
      <div className="card text-center">
        <p className="muted text-xs">{L('Estimated band (AI — approximate)', 'الباند التقديري (ذكاء اصطناعي — تقريبي)')}</p>
        <p className="tabular text-4xl font-extrabold" style={{ color: IELTS_COLOR }}>{fb.band || '—'}</p>
        {fb.tip && <p className="mt-1 text-sm font-bold">💡 {fb.tip}</p>}
      </div>
      {rows.map(([label, text]) => (
        <div key={label} className="card !p-3">
          <p className="eyebrow">{label}</p>
          <p className="mt-1 text-sm leading-relaxed">{text}</p>
        </div>
      ))}
      {fb.corrections.length > 0 && (
        <Section title={L('Corrections', 'التصحيحات')}>
          <div className="space-y-2">
            {fb.corrections.map((c, i) => (
              <div key={i} className="card !p-3 text-sm">
                <p dir="ltr" lang="en"><span className="text-red-600 line-through dark:text-red-400">{c.wrong}</span> → <b className="text-brand-700 dark:text-brand-200">{c.right}</b></p>
              </div>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

export function WritingEditor({ task, prompt, chart, english, onResult, minWords }) {
  const { L, lang } = useLang();
  const aiError = useAiError();
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [fb, setFb] = useState(null);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  const submit = async () => {
    setBusy(true);
    setFb(null);
    try {
      const out = readIeltsWriting(await askAI({ ...ieltsWritingPrompt({ task, prompt, text, lang }), json: true }));
      setFb(out);
      if (out.band) onResult?.({ skill: 'writing', kind: 'writing', label: task === 1 ? 'Writing Task 1' : 'Writing Task 2', band: out.band });
    } catch (error) {
      aiError(error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="card space-y-2">
        <p className="text-[15px] font-bold leading-relaxed" dir="ltr" lang="en">{prompt}</p>
        {chart && <ChartView chart={chart} />}
      </div>
      <textarea
        className="input min-h-[220px]"
        dir="ltr" lang="en"
        placeholder={L('Write your answer here…', 'اكتب إجابتك هنا…')}
        aria-label={L('Your writing', 'كتابتك')}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="flex items-center gap-2">
        <span className={`chip tabular text-xs ${words >= minWords ? '!bg-[#2F7D4F] text-white' : ''}`} dir="ltr">
          {words} / {minWords} {L('words', 'كلمة')}
        </span>
        <button className="btn-primary flex-1" disabled={busy || !aiAvailable() || words < 40} onClick={submit}>
          <Sparkles size={17} /> {busy ? L('Examining…', 'جارٍ التصحيح…') : L('Get my band & feedback', 'احصل على الباند والتقييم')}
        </button>
      </div>
      {!aiAvailable() && <AiSetupNote />}
      {fb && <WritingFeedbackCard fb={fb} />}
    </div>
  );
}

export function WritingView({ english, onResult }) {
  const { L } = useLang();
  const [task, setTask] = useState(1);
  const [t1, setT1] = useState(0);
  const [t2, setT2] = useState(0);
  return (
    <div className="space-y-3">
      <Segmented
        value={task}
        onChange={setTask}
        options={[
          { value: 1, label: L('Task 1 · charts', 'المهمة 1 · الرسوم'), icon: '📊' },
          { value: 2, label: L('Task 2 · essay', 'المهمة 2 · المقال'), icon: '✍️' },
        ]}
      />
      {task === 1 ? (
        <>
          <div className="flex flex-wrap gap-1.5">
            {WRITING_TASK1.map((c, i) => (
              <button key={c.id} onClick={() => setT1(i)} aria-pressed={t1 === i} className={`chip text-xs ${t1 === i ? 'text-white' : ''}`} style={t1 === i ? { background: IELTS_COLOR } : undefined}>
                {c.title}
              </button>
            ))}
          </div>
          <WritingEditor key={WRITING_TASK1[t1].id} task={1} prompt={WRITING_TASK1[t1].prompt} chart={WRITING_TASK1[t1]} english={english} onResult={onResult} minWords={150} />
        </>
      ) : (
        <>
          <div className="flex flex-wrap gap-1.5">
            {WRITING_TASK2.map((c, i) => (
              <button key={c.id} onClick={() => setT2(i)} aria-pressed={t2 === i} className={`chip text-xs ${t2 === i ? 'text-white' : ''}`} style={t2 === i ? { background: IELTS_COLOR } : undefined}>
                {L(`Essay ${i + 1}`, `مقال ${i + 1}`)}
              </button>
            ))}
          </div>
          <WritingEditor key={WRITING_TASK2[t2].id} task={2} prompt={WRITING_TASK2[t2].prompt} english={english} onResult={onResult} minWords={250} />
        </>
      )}
    </div>
  );
}

// --- Speaking test -----------------------------------------------------------

function PrepTimer({ seconds, onDone }) {
  const { L } = useLang();
  const [left, setLeft] = useState(seconds);
  const doneRef = useRef(false);
  useEffect(() => {
    setLeft(seconds);
    doneRef.current = false;
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [seconds]);
  useEffect(() => {
    if (left === 0 && !doneRef.current) {
      doneRef.current = true;
      onDone?.();
    }
  }, [left, onDone]);
  return (
    <div className="card space-y-2 text-center">
      <p className="tabular text-4xl font-extrabold" style={{ color: IELTS_COLOR }} dir="ltr">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</p>
      <p className="muted text-sm">{L('Prepare your answer. You may make notes — speak when the minute ends, or start now.', 'حضّر إجابتك. يمكنك كتابة ملاحظات — تحدّث عندما تنتهي الدقيقة أو ابدأ الآن.')}</p>
      <button className="btn-soft w-full" onClick={onDone}>{L('I am ready — start speaking', 'أنا جاهز — ابدأ الكلام')}</button>
    </div>
  );
}

export function SpeakingTestView({ english, character, onResult }) {
  const { L, lang } = useLang();
  const aiError = useAiError();
  const toast = useToast();
  const [setIdx, setSetIdx] = useState(0);
  const set = SPEAKING_TEST_SETS[setIdx];
  const [stage, setStage] = useState('intro'); // intro | p1 | prep | p2 | p3 | grading | done
  const [qi, setQi] = useState(0);
  const [answers, setAnswers] = useState({ p1: [], p2: [], p3: [] });
  const [draft, setDraft] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [fb, setFb] = useState(null);
  const recorder = useAnswerRecorder();

  useEffect(() => () => stopCharacterSpeech(), []);

  const questions = stage === 'p1' ? set.part1.questions : stage === 'p3' ? set.part3.questions : [];
  const currentQ = stage === 'p2' ? set.part2.cue : questions[qi];

  const ask = (text) => {
    setSpeaking(true);
    speakInCharacter(text, { character, onEnd: () => setSpeaking(false) });
  };

  useEffect(() => {
    if ((stage === 'p1' || stage === 'p3') && currentQ) ask(currentQ);
    if (stage === 'p2') ask(`${set.part2.cue} You should say: ${set.part2.points.join('; ')}.`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, qi, setIdx]);

  const next = () => {
    const key = stage === 'p1' ? 'p1' : stage === 'p2' ? 'p2' : 'p3';
    const entry = { q: currentQ, a: draft.trim() };
    const nextAnswers = { ...answers, [key]: [...answers[key], entry] };
    setAnswers(nextAnswers);
    setDraft('');
    if (stage === 'p1' && qi + 1 < questions.length) { setQi(qi + 1); return; }
    if (stage === 'p1') { setStage('prep'); return; }
    if (stage === 'p2') { setStage('p3'); setQi(0); return; }
    if (stage === 'p3' && qi + 1 < questions.length) { setQi(qi + 1); return; }
    grade(nextAnswers);
  };

  const finalRef = useRef(null);
  const grade = async (finalAnswers) => {
    finalRef.current = finalAnswers;
    setStage('grading');
    try {
      const parts = [
        { label: `Part 1 — ${set.part1.topic}`, items: finalAnswers.p1 },
        { label: 'Part 2 — long turn', items: finalAnswers.p2 },
        { label: 'Part 3 — discussion', items: finalAnswers.p3 },
      ];
      const out = readIeltsSpeaking(await askAI({ ...ieltsSpeakingPrompt({ parts, lang }), json: true }));
      setFb(out);
      setStage('done');
      if (out.band) onResult?.({ skill: 'speaking', kind: 'speaking-test', label: `Speaking test · ${set.part1.topic}`, band: out.band });
    } catch (error) {
      aiError(error);
      setStage('failed');
      toast(L('Grading failed — your answers are kept; you can retry grading without answering again.', 'فشل التقييم — إجاباتك محفوظة؛ يمكنك إعادة التقييم دون الإجابة مجدداً.'));
    }
  };

  const restart = (i) => {
    setSetIdx(i);
    setStage('intro');
    setQi(0);
    setAnswers({ p1: [], p2: [], p3: [] });
    setDraft('');
    setFb(null);
  };

  const charState = stage === 'grading' ? 'thinking' : speaking ? 'speaking' : 'idle';
  const stageLabel = { intro: '', p1: 'Part 1', prep: 'Part 2 · preparation', p2: 'Part 2 · long turn', p3: 'Part 3', grading: '', done: '' }[stage];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {SPEAKING_TEST_SETS.map((s, i) => (
          <button key={s.id} onClick={() => restart(i)} aria-pressed={setIdx === i} className={`chip text-xs ${setIdx === i ? 'text-white' : ''}`} style={setIdx === i ? { background: IELTS_COLOR } : undefined}>
            {L(`Test ${i + 1}`, `اختبار ${i + 1}`)} · <span dir="ltr" lang="en">{s.part1.topic}</span>
          </button>
        ))}
      </div>

      <div className="card flex items-center gap-3">
        <TalkingCharacter character={character} state={charState} size={76} />
        <div className="min-w-0 flex-1">
          <p className="font-extrabold">{L('Your examiner', 'الممتحِن')} · <span dir="ltr" lang="en">{stageLabel}</span></p>
          {stage === 'intro' && <p className="muted text-sm">{L('A full speaking test: Part 1 questions, a Part 2 cue card with one minute to prepare, then Part 3 discussion. Answer by voice or typing.', 'اختبار محادثة كامل: أسئلة الجزء الأول، وبطاقة الجزء الثاني مع دقيقة للتحضير، ثم مناقشة الجزء الثالث. أجب بصوتك أو بالكتابة.')}</p>}
          {(stage === 'p1' || stage === 'p3') && <p className="text-[15px] font-bold" dir="ltr" lang="en">{currentQ}</p>}
          {stage === 'p2' && (
            <div dir="ltr" lang="en">
              <p className="text-[15px] font-bold">{set.part2.cue}</p>
              <p className="muted text-sm">You should say: {set.part2.points.join(' · ')}</p>
            </div>
          )}
          {stage === 'grading' && <p className="muted text-sm">{L('The examiner is grading your test…', 'الممتحِن يقيّم اختبارك…')}</p>}
          {stage === 'done' && <p className="muted text-sm">{L('Test complete — your estimated band is below.', 'اكتمل الاختبار — باندك التقديري بالأسفل.')}</p>}
        </div>
        {(stage === 'p1' || stage === 'p2' || stage === 'p3') && currentQ && (
          <button className="muted flex h-10 w-10 shrink-0 items-center justify-center" aria-label={L('Hear the question again', 'اسمع السؤال مجدداً')} onClick={() => ask(currentQ)}>
            <Volume2 size={19} />
          </button>
        )}
      </div>

      {stage === 'intro' && (
        <button className="btn-primary w-full" disabled={!aiAvailable()} onClick={() => { setStage('p1'); setQi(0); }}>
          {L('Start the test', 'ابدأ الاختبار')} <ChevronRight size={17} className="flip-rtl" />
        </button>
      )}
      {!aiAvailable() && stage === 'intro' && <AiSetupNote />}

      {stage === 'prep' && <PrepTimer seconds={60} onDone={() => setStage('p2')} />}

      {stage === 'failed' && (
        <button className="btn-primary w-full" onClick={() => finalRef.current && grade(finalRef.current)}>
          <Sparkles size={17} /> {L('Try grading again', 'أعد التقييم')}
        </button>
      )}

      {(stage === 'p1' || stage === 'p2' || stage === 'p3') && (
        <div className="card space-y-3">
          <textarea
            className="input min-h-[100px]"
            dir="ltr" lang="en"
            placeholder={L('Your answer appears here — speak it or type it…', 'يظهر جوابك هنا — قُله أو اكتبه…')}
            aria-label={L('Your answer', 'جوابك')}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <div className="flex flex-wrap items-center gap-2">
            <RecordButton recorder={recorder} onText={setDraft} label={L('Answer by voice', 'أجب بصوتك')} />
            <button className="btn-primary flex-1" disabled={!draft.trim()} onClick={next}>
              {stage === 'p3' && qi + 1 >= questions.length ? L('Finish & grade my test', 'أنهِ وقيّم اختباري') : L('Next question', 'السؤال التالي')}
            </button>
          </div>
          {recorder.phase === 'recording' && <p className="text-sm font-bold text-red-600">{L('Recording…', 'جارٍ التسجيل…')}</p>}
          {recorder.err && <p className="text-sm font-bold text-red-600">{recorder.err}</p>}
        </div>
      )}

      {stage === 'done' && fb && (
        <div className="space-y-2">
          <div className="card text-center">
            <p className="muted text-xs">{L('Estimated overall band (AI — approximate)', 'الباند العام التقديري (ذكاء اصطناعي — تقريبي)')}</p>
            <p className="tabular text-4xl font-extrabold" style={{ color: IELTS_COLOR }}>{fb.band || '—'}</p>
            {fb.tip && <p className="mt-1 text-sm font-bold">💡 {fb.tip}</p>}
          </div>
          {[
            [L('Fluency & coherence', 'الطلاقة والتماسك'), fb.fluency],
            [L('Vocabulary', 'المفردات'), fb.vocabulary],
            [L('Grammar', 'القواعد'), fb.grammar],
            [L('Pronunciation', 'النطق'), fb.pronunciation],
          ].filter(([, v]) => v).map(([label, text]) => (
            <div key={label} className="card !p-3">
              <p className="eyebrow">{label}</p>
              <p className="mt-1 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
          <p className="muted px-1 text-xs">{L('Pronunciation note: your answers were graded from a transcript, so treat that part as a rough guide only.', 'ملاحظة النطق: قُيّمت إجاباتك من نص مكتوب، فاعتبر هذا الجزء دليلاً تقريبياً فقط.')}</p>
        </div>
      )}
    </div>
  );
}

// --- Mock exam -----------------------------------------------------------------

export function MockView({ english, character, onResult }) {
  const { L } = useLang();
  const [step, setStep] = useState('intro'); // intro | listening | reading | writing | done
  const [bands, setBands] = useState({});
  const part = LISTENING_PARTS[0];
  const passage = READING_PASSAGES[0];
  const essay = WRITING_TASK2[0];

  // A finished section records its band and waits: the candidate reads
  // the section result, then presses Continue — the mock never yanks
  // the page away mid-review.
  const savedRef = useRef(new Set());
  const recordSection = (skill) => (entry) => {
    if (entry?.band && !savedRef.current.has(skill)) {
      savedRef.current.add(skill);
      setBands((b) => ({ ...b, [skill]: entry.band }));
      onResult?.({ ...entry, kind: 'mock', label: `Mock · ${entry.label || skill}` });
    }
  };
  const nextStep = { listening: 'reading', reading: 'writing', writing: 'done' };

  const present = ['listening', 'reading', 'writing'].map((k) => bands[k]).filter((b) => b != null);
  const overall = present.length ? roundBand(present.reduce((s, b) => s + b, 0) / present.length) : 0;

  return (
    <div className="space-y-3">
      {step !== 'intro' && step !== 'done' && (
        <div className="flex items-center gap-2">
          <span className="chip text-xs" style={{ background: IELTS_COLOR, color: '#fff' }}>
            {step === 'listening' ? L('Section 1 of 3 · Listening', 'القسم 1 من 3 · الاستماع') : step === 'reading' ? L('Section 2 of 3 · Reading', 'القسم 2 من 3 · القراءة') : L('Section 3 of 3 · Writing', 'القسم 3 من 3 · الكتابة')}
          </span>
          <GuidanceTimer minutes={60} key={step} />
        </div>
      )}
      {step === 'intro' && (
        <div className="card space-y-2">
          <p className="font-extrabold">{L('Mock exam', 'اختبار تجريبي')}</p>
          <p className="muted text-sm leading-relaxed">
            {L('Listening, Reading and Writing back to back, like the real day (about 60 minutes each — the timer guides, it never locks you out). Speaking is tested separately in the Speaking test. Your overall band is the average of the three sections.', 'الاستماع والقراءة والكتابة على التوالي كما في اليوم الحقيقي (نحو 60 دقيقة لكل قسم — المؤقّت يرشدك ولا يحبسك أبداً). تُختبر المحادثة منفصلة في اختبار المحادثة. باندك العام هو متوسط الأقسام الثلاثة.')}
          </p>
          <button className="btn-primary w-full" onClick={() => setStep('listening')}>{L('Start the mock exam', 'ابدأ الاختبار التجريبي')}</button>
        </div>
      )}
      {step === 'listening' && <ListeningView part={part} onResult={recordSection('listening')} />}
      {step === 'reading' && <ReadingView passage={passage} onResult={recordSection('reading')} />}
      {step === 'writing' && (
        <>
          <WritingEditor task={2} prompt={essay.prompt} english={english} minWords={250} onResult={recordSection('writing')} />
          {!aiAvailable() && (
            <button className="btn-soft w-full" onClick={() => setStep('done')}>
              {L('Skip writing (no AI key) and see my overall band', 'تخطَّ الكتابة (لا مفتاح ذكاء) واعرض باندي العام')}
            </button>
          )}
        </>
      )}
      {(step === 'listening' || step === 'reading' || step === 'writing') && bands[step] != null && (
        <button className="btn-primary w-full" onClick={() => setStep(nextStep[step])}>
          {step === 'writing' ? L('Finish the mock exam', 'أنهِ الاختبار التجريبي') : L('Continue to the next section', 'تابع إلى القسم التالي')} <ChevronRight size={17} className="flip-rtl" />
        </button>
      )}
      {step === 'done' && (
        <div className="card space-y-2 text-center">
          <p className="eyebrow">{L('Mock exam complete', 'اكتمل الاختبار التجريبي')}</p>
          <p className="tabular text-5xl font-extrabold" style={{ color: IELTS_COLOR }}>{overall || '—'}</p>
          <p className="muted text-sm">{L('Overall band (approximate)', 'الباند العام (تقريبي)')}</p>
          <div className="flex flex-wrap justify-center gap-1.5 pt-1">
            {[['listening', L('Listening', 'الاستماع')], ['reading', L('Reading', 'القراءة')], ['writing', L('Writing', 'الكتابة')]].map(([k, label]) => (
              <span key={k} className="chip text-xs">{label}: <b className="tabular">{bands[k] ?? '—'}</b></span>
            ))}
          </div>
          <button className="btn-soft w-full" onClick={() => { savedRef.current = new Set(); setBands({}); setStep('intro'); }}>{L('Take it again', 'أعد الاختبار')}</button>
        </div>
      )}
    </div>
  );
}
