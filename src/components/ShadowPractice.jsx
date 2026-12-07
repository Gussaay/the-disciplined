// The full-page shadowing practice card — the heart of the video, story
// and lesson pages. The idea follows the flow learners know from
// shadowing apps (one sentence at a time, a big clear card, listen →
// speak → instant per-word verdict), in this app's own design.
//
// The host page owns playback: `onPlay(index, speed)` plays the current
// item (a clamped video slice, or a spoken line). This card owns the
// practice state: speaking only (mic → AI transcription → strict score;
// the Write mode was removed at Easy's request), blind mode, font size,
// and the synced results book. Nothing auto-plays and nothing advances
// on its own — the learner presses Listen and Next.
import { useEffect, useRef, useState } from 'react';
import { Bookmark, Check, ChevronLeft, ChevronRight, Eye, EyeOff, Mic, Minus, Plus, RotateCcw, Square, Volume2 } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { mergeShadowResult, shadowPassedCount } from '../lib/shadow';
import { recordDifficultLine } from '../lib/difficult';
import { DRILL_MODES, drillMaxStep, drillTokens, practiceView, slowSpeed } from '../lib/drills';
import { ShadowResult, speakLine, useShadowScorer } from './ShadowStudio';
import { AiSetupNote } from './Ai';
import { useSaveWord } from './WordsBank';
import WordFixSheet from './WordFix';

const EMPTY = {};
const EMPTY_ARR = [];
const SPEEDS = [1, 0.75, 0.5];
const FONT_CLASSES = ['text-lg leading-relaxed', 'text-2xl leading-relaxed', 'text-[2rem] leading-snug'];
const FONT_SIZES = ['text-lg', 'text-2xl', 'text-[2rem]'];
const stripSpeaker = (text) => String(text || '').replace(/^[A-Za-z]+:\s*/, '');

export default function ShadowPractice({
  items, // [{ text, sub? }]
  scoreKey,
  index,
  onIndex,
  onPlay, // (index, speed) => void
  targetOf = stripSpeaker,
  onAllPassed,
  trackDifficult = true, // coach model answers and own texts opt out
}) {
  const { L } = useLang();
  const [book, setBook] = useStore('shadowScores', EMPTY);
  const [, setDifficult] = useStore('difficultLines', EMPTY_ARR);
  const saveWord = useSaveWord();
  const [speed, setSpeed] = useState(1);
  const [blind, setBlind] = useState(false);
  const [fontStep, setFontStep] = useState(1);
  const [fresh, setFresh] = useState({});
  const [drill, setDrill] = useState('normal');
  const [drillStep, setDrillStep] = useState(1);
  const [listens, setListens] = useState(0);
  const [picked, setPicked] = useState(null);
  const [fixWord, setFixWord] = useState(null);
  const [ttsErr, setTtsErr] = useState(false);
  const scorer = useShadowScorer();
  const firedRef = useRef(false);
  const startedRef = useRef(false);

  const item = items[index];
  const target = targetOf(item?.text || '');
  const result = fresh[index] || book[scoreKey]?.[index];
  // A chosen drill owns the sentence box even when a verdict exists —
  // otherwise every display control looks dead on a scored line.
  const view = practiceView(Boolean(result), drill);
  const passedCount = shadowPassedCount({ [scoreKey]: { ...(book[scoreKey] || {}), ...fresh } }, scoreKey, items.length);

  useEffect(() => {
    if (passedCount === items.length && items.length > 0 && !firedRef.current) {
      firedRef.current = true;
      onAllPassed?.();
    }
  }, [passedCount, items.length, onAllPassed]);

  // A new line restarts the drill's reveal and its repeat counter.
  useEffect(() => {
    setDrillStep(1);
    setListens(0);
    setPicked(null);
    setTtsErr(false);
  }, [index]);

  // No autoplay: moving to the next line never starts the video on its
  // own (Easy's rule) — the learner presses Listen when ready. In the
  // slow drill each Listen climbs the speed ladder; in vanish each one
  // hides more of the line.
  // Hosts whose playback is the device voice (stories, own texts)
  // return speakLine's boolean: false means no speech on this phone,
  // which becomes a visible note instead of a silently dead button.
  const playAt = (rate) => {
    const played = onPlay?.(index, rate);
    setTtsErr(played === false);
  };

  const play = () => {
    startedRef.current = true;
    if (drill === 'slow') {
      playAt(slowSpeed(listens));
      setListens((n) => n + 1);
    } else {
      playAt(speed);
      if (drill === 'vanish') setListens((n) => n + 1);
    }
  };

  const go = (d) => {
    onIndex(Math.min(items.length - 1, Math.max(0, index + d)));
    scorer.setErr('');
  };

  const save = (r) => {
    // The verdict stays on screen until the learner chooses to move —
    // no automatic jump to the next line after a check.
    setFresh((m) => ({ ...m, [index]: r }));
    setBook(mergeShadowResult(book, scoreKey, index, r));
    // A missed line joins the difficult-lines list until it is passed.
    if (trackDifficult) {
      setDifficult((cur) => recordDifficultLine(cur, { videoId: scoreKey, index, text: target, score: r.score, passed: r.passed }));
    }
    // Passing a reveal drill opens the next word of the chain.
    if (r.passed && (drill === 'buildup' || drill === 'backchain')) {
      setDrillStep((s) => Math.min(drillMaxStep(target), s + 1));
    }
  };

  const stop = async () => {
    const r = await scorer.stopAndScore(target);
    if (r) save(r);
  };

  // Straight back into recording from the verdict itself — the big mic
  // button sits far below a tall correction, so the retry lives here,
  // and while it records THIS row becomes the stop button, so record
  // and stop are always where the learner's finger already is.
  const retry = () => {
    scorer.setErr('');
    scorer.record();
  };

  if (!item) return null;

  return (
    <div className="card" dir="rtl">
      <div className="flex items-center justify-between gap-2">
        <p className="muted tabular font-extrabold">
          {index + 1} / {items.length}
        </p>
        <div className="flex items-center gap-1.5">
          <button onClick={() => setFontStep((s) => Math.max(0, s - 1))} disabled={fontStep === 0} className="rounded-full bg-brand-900/5 px-3 py-1.5 text-sm font-extrabold disabled:opacity-30 dark:bg-white/10" aria-label={L('Smaller text', 'خط أصغر')}>A-</button>
          <button onClick={() => setFontStep((s) => Math.min(FONT_CLASSES.length - 1, s + 1))} disabled={fontStep === FONT_CLASSES.length - 1} className="rounded-full bg-brand-900/5 px-3 py-1.5 text-sm font-extrabold disabled:opacity-30 dark:bg-white/10" aria-label={L('Bigger text', 'خط أكبر')}>A+</button>
          <button onClick={() => setBlind((b) => !b)} className="flex items-center gap-1 rounded-full bg-brand-900/5 px-3 py-1.5 text-sm font-extrabold dark:bg-white/10" aria-pressed={blind}>
            {blind ? <Eye size={15} /> : <EyeOff size={15} />} {L('Blind', 'أعمى')}
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5" dir="ltr">
        {DRILL_MODES.map((m) => (
          <button
            key={m}
            onClick={() => { setDrill(m); setDrillStep(1); setListens(0); }}
            aria-pressed={drill === m}
            className={`rounded-full px-3 py-1.5 text-xs font-extrabold ${drill === m ? 'text-white' : 'bg-brand-900/5 dark:bg-white/10'}`}
            style={drill === m ? { background: '#4B5FC4' } : undefined}
          >
            {{ normal: L('Normal', 'عادي'), buildup: L('Build-up', 'بناء تدريجي'), backchain: L('Back-chain', 'من النهاية'), vanish: L('Vanishing', 'اختفاء'), slow: L('Slow → fast', 'بطيء ثم سريع') }[m]}
          </button>
        ))}
        {(drill === 'buildup' || drill === 'backchain') && (
          <span className="ms-auto flex items-center gap-1">
            <button onClick={() => setDrillStep((s) => Math.max(1, s - 1))} disabled={drillStep <= 1} className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-900/5 disabled:opacity-30 dark:bg-white/10" aria-label={L('Fewer words', 'كلمات أقل')}>
              <Minus size={14} />
            </button>
            <span className="tabular text-xs font-bold">{Math.min(drillStep, drillMaxStep(target))} / {drillMaxStep(target)}</span>
            <button onClick={() => setDrillStep((s) => Math.min(drillMaxStep(target), s + 1))} disabled={drillStep >= drillMaxStep(target)} className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-900/5 disabled:opacity-30 dark:bg-white/10" aria-label={L('More words', 'كلمات أكثر')}>
              <Plus size={14} />
            </button>
          </span>
        )}
        {drill === 'slow' && <span className="muted ms-auto text-xs font-bold">{L('Next listen', 'الاستماع التالي')} {slowSpeed(listens)}×</span>}
        {drill === 'vanish' && <span className="muted ms-auto text-xs font-bold">{L('Listen again — words vanish', 'استمع مجدداً — الكلمات تختفي')}</span>}
      </div>

      {result && (
        <div className="mt-3 flex justify-center">
          <span
            className="rounded-full px-3.5 py-1 text-sm font-extrabold text-white"
            style={{ background: result.passed ? '#2F7D4F' : '#BC3B30' }}
          >
            {Math.round(result.score * 100)}% {result.passed ? L('· Passed', '· ناجح') : L('· Try again', '· حاول مجدداً')}
          </span>
        </div>
      )}

      <div className="mt-3 rounded-2xl bg-brand-900/5 p-4 dark:bg-white/5">
        <div className={blind ? 'select-none blur-md' : ''}>
        {view === 'result' ? (
          <ShadowResult result={result} hidePill onFixWord={setFixWord} sentence={target} fontClass={FONT_SIZES[fontStep]} onHearSentence={() => onPlay?.(index, 0.85)} />
        ) : view === 'drill' ? (
          <p className={`${FONT_CLASSES[fontStep]} font-semibold`} dir="ltr" lang="en">
            {drillTokens(target, drill, drill === 'vanish' ? Math.min(3, listens) : drillStep).map((t, i) => (
              <span key={i} className={t.shown ? '' : 'select-none text-slate-400/60 dark:text-slate-500/60'}>
                {t.shown ? t.word : '••••'}{' '}
              </span>
            ))}
          </p>
        ) : (
          <p className={`${FONT_CLASSES[fontStep]} font-semibold`} dir="ltr" lang="en">
            {target.split(/\s+/).filter(Boolean).map((w, i) => (
              <span key={i}>
                <button
                  type="button"
                  onClick={() => setPicked((p) => (p === w ? null : w))}
                  className={`rounded px-0.5 ${picked === w ? 'bg-indigo-200 dark:bg-indigo-500/30' : 'hover:bg-brand-900/10 dark:hover:bg-white/10'}`}
                  aria-label={L(`Choose the word ${w}`, `اختر كلمة ${w}`)}
                >
                  {w}
                </button>{' '}
              </span>
            ))}
          </p>
        )}
        </div>
        {item.sub && !blind && <p className="muted mt-2 leading-relaxed">{item.sub}</p>}
      </div>

      {!result && picked && drill === 'normal' && (
        <div className="mt-2 flex flex-wrap items-center gap-2" dir="ltr">
          <span className="font-extrabold" lang="en">{picked.replace(/[^A-Za-z'-]/g, '')}</span>
          <button onClick={() => speakLine(picked, 0.6)} className="chip text-xs">
            <Volume2 size={13} /> {L('Hear it', 'اسمعها')}
          </button>
          <button
            onClick={() => { saveWord(picked); setPicked(null); }}
            className="chip text-xs"
            style={{ background: '#4B5FC4', color: '#fff' }}
          >
            <Bookmark size={13} /> {L('Save to word bank', 'احفظها في بنك الكلمات')}
          </button>
        </div>
      )}

      {result && (
        scorer.phase === 'recording' ? (
          <button onClick={stop} className="mt-3 flex w-full animate-pulse items-center justify-center gap-2 rounded-full bg-red-600 px-4 py-3 text-sm font-extrabold text-white shadow">
            <Square size={16} /> {L('Recording… tap to stop', 'جارٍ التسجيل… اضغط للإيقاف')}
          </button>
        ) : scorer.phase === 'scoring' ? (
          <p className="muted mt-3 py-1 text-center text-sm font-bold">{L('Scoring…', 'جارٍ التقييم…')}</p>
        ) : (
          <div className="mt-3 flex gap-2">
            {scorer.canRecord && (
              <button
                onClick={retry}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-extrabold text-white shadow"
                style={{ background: '#D9622B' }}
              >
                <Mic size={16} /> {result.passed ? L('Practise again', 'تدرّب مرة أخرى') : L('Record again', 'سجّل مرة أخرى')}
              </button>
            )}
            <button onClick={() => go(1)} disabled={index === items.length - 1} className="flex flex-1 items-center justify-center gap-1 rounded-full bg-brand-900/5 px-4 py-2.5 text-sm font-extrabold disabled:opacity-40 dark:bg-white/10">
              {L('Next line', 'السطر التالي')} <ChevronLeft size={16} />
            </button>
          </div>
        )
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button onClick={play} className="flex items-center gap-1.5 rounded-full bg-brand-900 px-4 py-2 text-sm font-bold text-white dark:bg-white dark:text-brand-900">
          <Volume2 size={16} /> {L('Listen', 'استمع')}
        </button>
        {drill === 'slow' ? (
          <span className="rounded-full bg-brand-900/5 px-3.5 py-2 text-sm font-extrabold dark:bg-white/10" aria-label={L('Playback speed', 'سرعة التشغيل')}>
            {slowSpeed(listens)}×
          </span>
        ) : (
          <button onClick={() => { const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]; setSpeed(next); if (startedRef.current) playAt(next); }} className="rounded-full bg-brand-900/5 px-3.5 py-2 text-sm font-extrabold dark:bg-white/10" aria-label={L('Playback speed', 'سرعة التشغيل')}>
            {speed}×
          </button>
        )}
        <button onClick={play} className="flex items-center gap-1.5 rounded-full bg-brand-900/5 px-3.5 py-2 text-sm font-bold dark:bg-white/10">
          <RotateCcw size={15} /> {L('Replay', 'إعادة')}
        </button>
      </div>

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

      {ttsErr && <p className="mt-2 text-center text-sm font-bold text-red-600">{L("The device voice is not available on this phone — check the text-to-speech settings.", 'صوت الجهاز غير متاح على هذا الهاتف — تحقق من إعدادات تحويل النص إلى كلام.')}</p>}
      {scorer.phase === 'recording' && <p className="mt-2 text-center text-sm font-bold text-red-600">{L('Recording… shadow the line now, then tap stop.', 'جارٍ التسجيل… حاكِ الجملة الآن ثم اضغط إيقاف.')}</p>}
      {scorer.phase === 'scoring' && <p className="muted mt-2 text-center text-sm font-bold">{L('Scoring…', 'جارٍ التقييم…')}</p>}
      {scorer.err && <p className="mt-2 text-center text-sm font-bold text-red-600">{scorer.err}</p>}
      {passedCount === items.length && items.length > 0 && (
        <p className="mt-3 flex items-center justify-center gap-1.5 font-extrabold" style={{ color: '#2F7D4F' }}>
          <Check size={17} /> {L('Completed — every line passed.', 'اكتمل — كل الجمل ناجحة.')}
        </p>
      )}
      <WordFixSheet fix={fixWord} onClose={() => setFixWord(null)} />
    </div>
  );
}
