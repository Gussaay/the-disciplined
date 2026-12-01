// The full-page shadowing practice card — the heart of the video, story
// and lesson pages. The idea follows the flow learners know from
// shadowing apps (one sentence at a time, a big clear card, listen →
// speak → instant per-word verdict), in this app's own design.
//
// The host page owns playback: `onPlay(index, speed)` plays the current
// item (a clamped video slice, or a spoken line). This card owns the
// practice state: Speak mode (mic → AI transcription → score) and Write
// mode (type what you heard → same scoring), blind mode, font size, and
// the synced results book. A pass advances to the next item on its own.
import { useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Eye, EyeOff, Mic, PenLine, RotateCcw, Square, Volume2 } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { mergeShadowResult, scoreShadow, shadowPassedCount } from '../lib/shadow';
import { ShadowResult, useShadowScorer } from './ShadowStudio';
import { AiSetupNote } from './Ai';

const EMPTY = {};
const SPEEDS = [1, 0.75, 0.5];
const FONT_CLASSES = ['text-lg leading-relaxed', 'text-2xl leading-relaxed', 'text-[2rem] leading-snug'];
const stripSpeaker = (text) => String(text || '').replace(/^[A-Za-z]+:\s*/, '');

export default function ShadowPractice({
  items, // [{ text, sub? }]
  scoreKey,
  index,
  onIndex,
  onPlay, // (index, speed) => void
  autoPlay = false,
  targetOf = stripSpeaker,
  onAllPassed,
}) {
  const { L } = useLang();
  const [book, setBook] = useStore('shadowScores', EMPTY);
  const [speed, setSpeed] = useState(1);
  const [blind, setBlind] = useState(false);
  const [fontStep, setFontStep] = useState(1);
  const [mode, setMode] = useState('speak'); // speak | write
  const [typed, setTyped] = useState('');
  const [fresh, setFresh] = useState({});
  const scorer = useShadowScorer();
  const firedRef = useRef(false);
  const startedRef = useRef(false);

  const item = items[index];
  const target = targetOf(item?.text || '');
  const result = fresh[index] || book[scoreKey]?.[index];
  const passedCount = shadowPassedCount({ [scoreKey]: { ...(book[scoreKey] || {}), ...fresh } }, scoreKey, items.length);

  useEffect(() => {
    if (passedCount === items.length && items.length > 0 && !firedRef.current) {
      firedRef.current = true;
      onAllPassed?.();
    }
  }, [passedCount, items.length, onAllPassed]);

  // Autoplay: when the host asks for it (the video page), each new item
  // plays its section as soon as it becomes current — but only after the
  // learner has pressed play once, so nothing shouts uninvited.
  useEffect(() => {
    if (!autoPlay || !startedRef.current) return undefined;
    const t = setTimeout(() => onPlay?.(index, speed), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const play = () => {
    startedRef.current = true;
    onPlay?.(index, speed);
  };

  const go = (d) => {
    onIndex(Math.min(items.length - 1, Math.max(0, index + d)));
    scorer.setErr('');
    setTyped('');
  };

  const save = (r) => {
    // The verdict stays on screen until the learner chooses to move —
    // no automatic jump to the next line after a check.
    setFresh((m) => ({ ...m, [index]: r }));
    setBook(mergeShadowResult(book, scoreKey, index, r));
  };

  const stop = async () => {
    const r = await scorer.stopAndScore(target);
    if (r) save(r);
  };

  // Straight back into recording from the verdict itself — the big mic
  // button sits far below a tall correction, so the retry lives here.
  const retry = () => {
    setMode('speak');
    scorer.setErr('');
    scorer.record();
  };

  const checkTyped = () => {
    if (!typed.trim()) return;
    save(scoreShadow(target, typed));
  };

  if (!item) return null;

  return (
    <div className="card" dir="rtl">
      <div className="flex items-center justify-between gap-2">
        <p className="muted tabular font-extrabold">
          {index + 1} / {items.length}
          {passedCount > 0 && <span style={{ color: '#2F7D4F' }}> · {L(`${passedCount} passed`, `ناجحة ${passedCount}`)}</span>}
        </p>
        <div className="flex items-center gap-1.5">
          <button onClick={() => setFontStep((s) => Math.max(0, s - 1))} disabled={fontStep === 0} className="rounded-full bg-brand-900/5 px-3 py-1.5 text-sm font-extrabold disabled:opacity-30 dark:bg-white/10" aria-label={L('Smaller text', 'خط أصغر')}>A-</button>
          <button onClick={() => setFontStep((s) => Math.min(FONT_CLASSES.length - 1, s + 1))} disabled={fontStep === FONT_CLASSES.length - 1} className="rounded-full bg-brand-900/5 px-3 py-1.5 text-sm font-extrabold disabled:opacity-30 dark:bg-white/10" aria-label={L('Bigger text', 'خط أكبر')}>A+</button>
          <button onClick={() => setBlind((b) => !b)} className="flex items-center gap-1 rounded-full bg-brand-900/5 px-3 py-1.5 text-sm font-extrabold dark:bg-white/10" aria-pressed={blind}>
            {blind ? <Eye size={15} /> : <EyeOff size={15} />} {L('Blind', 'أعمى')}
          </button>
        </div>
      </div>

      <div className="mt-3 rounded-2xl bg-brand-900/5 p-4 dark:bg-white/5">
        {result ? (
          <ShadowResult result={result} />
        ) : (
          <p className={`${FONT_CLASSES[fontStep]} font-semibold ${blind ? 'select-none blur-md' : ''}`} dir="ltr" lang="en">{target}</p>
        )}
        {item.sub && !blind && <p className="muted mt-2 leading-relaxed">{item.sub}</p>}
      </div>

      {result && (
        <div className="mt-3 flex gap-2">
          {scorer.canRecord && (
            <button
              onClick={retry}
              disabled={scorer.phase === 'recording' || scorer.phase === 'scoring'}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-extrabold text-white shadow disabled:opacity-50"
              style={{ background: '#D9622B' }}
            >
              <Mic size={16} /> {result.passed ? L('Practise again', 'تدرّب مرة أخرى') : L('Record again', 'سجّل مرة أخرى')}
            </button>
          )}
          <button onClick={() => go(1)} disabled={index === items.length - 1} className="flex flex-1 items-center justify-center gap-1 rounded-full bg-brand-900/5 px-4 py-2.5 text-sm font-extrabold disabled:opacity-40 dark:bg-white/10">
            {L('Next line', 'السطر التالي')} <ChevronLeft size={16} />
          </button>
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button onClick={play} className="flex items-center gap-1.5 rounded-full bg-brand-900 px-4 py-2 text-sm font-bold text-white dark:bg-white dark:text-brand-900">
          <Volume2 size={16} /> {L('Listen', 'استمع')}
        </button>
        <button onClick={() => { const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]; setSpeed(next); if (startedRef.current) onPlay?.(index, next); }} className="rounded-full bg-brand-900/5 px-3.5 py-2 text-sm font-extrabold dark:bg-white/10" aria-label={L('Playback speed', 'سرعة التشغيل')}>
          {speed}×
        </button>
        <button onClick={play} className="flex items-center gap-1.5 rounded-full bg-brand-900/5 px-3.5 py-2 text-sm font-bold dark:bg-white/10">
          <RotateCcw size={15} /> {L('Replay', 'إعادة')}
        </button>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-1 rounded-full bg-brand-900/5 p-1 dark:bg-white/10" role="tablist" aria-label={L('Practice mode', 'وضع التدريب')}>
        <button onClick={() => setMode('speak')} className={`flex items-center justify-center gap-1 rounded-full px-3 py-2 text-sm font-extrabold ${mode === 'speak' ? 'bg-white shadow dark:bg-brand-900' : 'muted'}`} aria-pressed={mode === 'speak'}>
          <Mic size={14} /> {L('Speak', 'تحدّث')}
        </button>
        <button onClick={() => setMode('write')} className={`flex items-center justify-center gap-1 rounded-full px-3 py-2 text-sm font-extrabold ${mode === 'write' ? 'bg-white shadow dark:bg-brand-900' : 'muted'}`} aria-pressed={mode === 'write'}>
          <PenLine size={14} /> {L('Write', 'اكتب')}
        </button>
      </div>

      {mode === 'speak' ? (
        <div className="mt-4 flex items-center justify-between">
          <button onClick={() => go(-1)} disabled={index === 0} className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-900/5 disabled:opacity-30 dark:bg-white/10" aria-label={L('Previous', 'السابق')}>
            <ChevronRight size={22} />
          </button>
          {scorer.canRecord ? (
            scorer.phase === 'recording' ? (
              <button onClick={stop} className="flex h-20 w-20 animate-pulse items-center justify-center rounded-full bg-red-600 text-white shadow-lg" aria-label={L('Stop and score', 'أوقف وقيّم')}>
                <Square size={30} />
              </button>
            ) : (
              <button onClick={scorer.record} disabled={scorer.phase === 'scoring'} className="flex h-20 w-20 items-center justify-center rounded-full text-white shadow-lg disabled:opacity-50" style={{ background: '#D9622B' }} aria-label={L('Record and shadow', 'سجّل وحاكِ')}>
                <Mic size={34} />
              </button>
            )
          ) : (
            <div className="max-w-[70%]"><AiSetupNote /></div>
          )}
          <button onClick={() => go(1)} disabled={index === items.length - 1} className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow disabled:opacity-30" style={{ background: '#D9622B' }} aria-label={L('Next', 'التالي')}>
            <ChevronLeft size={22} />
          </button>
        </div>
      ) : (
        <div className="mt-4" dir="ltr">
          <textarea
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            rows={2}
            dir="ltr"
            lang="en"
            placeholder={L('Listen, then type the sentence here…', 'استمع ثم اكتب الجملة هنا…')}
            className="input w-full"
          />
          <button onClick={checkTyped} disabled={!typed.trim()} className="btn-primary mt-2 w-full disabled:opacity-50">
            <Check size={17} /> {L('Check', 'تحقق')}
          </button>
          <div className="mt-2 flex items-center justify-between" dir="rtl">
            <button onClick={() => go(-1)} disabled={index === 0} className="muted flex h-10 w-10 items-center justify-center disabled:opacity-30" aria-label={L('Previous', 'السابق')}><ChevronRight size={20} /></button>
            <button onClick={() => go(1)} disabled={index === items.length - 1} className="muted flex h-10 w-10 items-center justify-center disabled:opacity-30" aria-label={L('Next', 'التالي')}><ChevronLeft size={20} /></button>
          </div>
        </div>
      )}

      {scorer.phase === 'recording' && <p className="mt-2 text-center text-sm font-bold text-red-600">{L('Recording… shadow the line now, then tap stop.', 'جارٍ التسجيل… حاكِ الجملة الآن ثم اضغط إيقاف.')}</p>}
      {scorer.phase === 'scoring' && <p className="muted mt-2 text-center text-sm font-bold">{L('Scoring…', 'جارٍ التقييم…')}</p>}
      {scorer.err && <p className="mt-2 text-center text-sm font-bold text-red-600">{scorer.err}</p>}
      {passedCount === items.length && items.length > 0 && (
        <p className="mt-3 flex items-center justify-center gap-1.5 font-extrabold" style={{ color: '#2F7D4F' }}>
          <Check size={17} /> {L('Completed — every line passed.', 'اكتمل — كل الجمل ناجحة.')}
        </p>
      )}
    </div>
  );
}
