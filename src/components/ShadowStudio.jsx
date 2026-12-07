// The Shadowly shadowing studio, inside the English lesson — and the
// shared pieces (recorder hook, result view) the shadow-videos player
// reuses, so a lesson line and a video cue are shadowed identically.
//
// One line at a time, exactly like Shadowly: listen to the line (at 1x,
// 0.75x or 0.5x, optionally with the text hidden in blind mode), then tap
// the mic and shadow it. The recording is transcribed by the app's AI and
// the TEXT is compared with the target by lib/shadow.js — per-word
// green/amber/red, a score, a pass at 70%, and the words to rescue.
// Results live in the synced `shadowScores` store: passed on one device,
// passed on all of them. The audio itself is never stored.
import { useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Eye, EyeOff, Mic, Square, Volume2 } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { aiAvailable, transcribe } from '../lib/ai';
import { recordingSupported, startRecording } from '../lib/voice';
import { mergeShadowResult, scoreShadow } from '../lib/shadow';
import { AiSetupNote } from './Ai';
import { SaveWordButton } from './WordsBank';
import WordFixSheet from './WordFix';

const EMPTY = {};
const SPEEDS = [1, 0.75, 0.5];
const STATUS_COLOR = { good: '#2F7D4F', close: '#B97F10', miss: '#BC3B30' };

let speakTimer = null;

/** An English voice, when the device offers one — Android WebViews are
 *  often silent until a concrete voice is chosen. */
function pickEnVoice() {
  try {
    const vs = window.speechSynthesis.getVoices() || [];
    return (
      vs.find((v) => /^en[-_]gb/i.test(v.lang || '')) ||
      vs.find((v) => /^en/i.test(v.lang || '')) ||
      null
    );
  } catch { return null; }
}

/**
 * Speaks a line with the device voice. Returns false when speech is
 * not available on this device at all, so callers can show a note
 * instead of leaving a dead Listen button; true when queued.
 * Two Android WebView traps are handled: cancel() immediately before
 * speak() silently drops the new utterance (so a busy synth is given a
 * beat after cancelling), and no voice is left implicit.
 */
export function speakLine(text, speed = 1) {
  try {
    const synth = window.speechSynthesis;
    if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return false;
    const u = new SpeechSynthesisUtterance(String(text || ''));
    u.lang = 'en-GB';
    u.rate = speed === 1 ? 0.95 : speed;
    const voice = pickEnVoice();
    if (voice) u.voice = voice;
    if (speakTimer) { clearTimeout(speakTimer); speakTimer = null; }
    if (synth.speaking || synth.pending) {
      synth.cancel();
      speakTimer = setTimeout(() => {
        speakTimer = null;
        try { synth.speak(u); } catch { /* the caller already saw it queued */ }
      }, 80);
    } else {
      synth.speak(u);
    }
    return true;
  } catch { return false; }
}

/** Record → transcribe → score one target line. Shared by both studios. */
export function useShadowScorer() {
  const { L } = useLang();
  const [phase, setPhase] = useState('idle'); // idle | recording | scoring
  const [err, setErr] = useState('');
  const recRef = useRef(null);

  useEffect(() => () => { recRef.current?.cancel?.(); }, []);

  const record = async () => {
    setErr('');
    try {
      recRef.current = await startRecording();
      setPhase('recording');
    } catch {
      setErr(L('Microphone is not available on this device.', 'الميكروفون غير متاح على هذا الجهاز.'));
    }
  };

  const stopAndScore = async (target) => {
    const rec = recRef.current;
    recRef.current = null;
    if (!rec) { setPhase('idle'); return null; }
    setPhase('scoring');
    try {
      const audio = await rec.stop();
      const heard = await transcribe(audio, 'en');
      return scoreShadow(target, heard);
    } catch (e) {
      setErr(e?.message || L('Could not score that take. Try again.', 'تعذّر تقييم هذه المحاولة. حاول مجدداً.'));
      return null;
    } finally {
      setPhase('idle');
    }
  };

  return { phase, err, setErr, record, stopAndScore, canRecord: aiAvailable() && recordingSupported() };
}

const chipWord = (raw) => String(raw || '').replace(/[^A-Za-z'-]/g, '');

/** The coloured-words verdict for one scored line, with fix-it chips.
 *  `hidePill` lets the host show the score pill itself (once, above the
 *  box) instead of inside the verdict. With `onFixWord`, every wrong
 *  word — in the line itself and in the chips — opens the word-fix
 *  card; without it the chips fall back to just speaking the word.
 *  `onHearSentence` is the host's own way of playing the sentence (the
 *  video cue, or the page's speakLine): the fix card uses it for its
 *  "Hear it in the sentence" button so the card always plays through
 *  the host's audio, and a returned false surfaces a note in the card. */
export function ShadowResult({ result, hidePill = false, onFixWord = null, sentence = '', fontClass = 'text-lg', onHearSentence = null }) {
  const { L } = useLang();
  const missedItems = result.items.filter((it) => it.status !== 'good' && !it.auto && chipWord(it.raw));
  const openFix = (it) => onFixWord?.({ word: chipWord(it.raw), heard: it.heard, sentence, onHearSentence: onHearSentence || undefined });
  return (
    <>
      <p className={`${fontClass} leading-loose`} dir="ltr" lang="en">
        {result.items.map((it, i) => {
          const style = { color: STATUS_COLOR[it.status], fontWeight: it.status === 'good' ? 400 : 700 };
          return onFixWord && it.status !== 'good' && !it.auto && chipWord(it.raw) ? (
            <span key={i}>
              <button
                type="button"
                onClick={() => openFix(it)}
                style={style}
                className="underline decoration-dotted underline-offset-4"
                aria-label={L(`Why is the word ${chipWord(it.raw)} wrong?`, `لماذا كلمة ${chipWord(it.raw)} خاطئة؟`)}
              >
                {it.raw}
              </button>{' '}
            </span>
          ) : (
            <span key={i} style={style}>
              {it.raw}{' '}
            </span>
          );
        })}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-2" dir="rtl">
        {!hidePill && (
          <span
            className="rounded-full px-3 py-1 text-sm font-extrabold text-white"
            style={{ background: result.passed ? '#2F7D4F' : '#BC3B30' }}
          >
            {Math.round(result.score * 100)}% {result.passed ? L('· Passed', '· ناجح') : L('· Try again', '· حاول مجدداً')}
          </span>
        )}
        {missedItems.length > 0 && <span className="muted text-sm">{L('Fix these:', 'صحّح هذه:')}</span>}
        {missedItems.map((it, i) => {
          const w = chipWord(it.raw);
          return (
            <span key={i} className="inline-flex items-center gap-1">
              <button
                onClick={() => (onFixWord ? openFix(it) : speakLine(w, 0.5))}
                className="rounded-full bg-amber-100 px-2.5 py-1 text-sm font-bold text-amber-900 dark:bg-amber-500/15 dark:text-amber-200"
                aria-label={onFixWord ? L(`Fix the word ${w}`, `صحّح كلمة ${w}`) : L(`Hear the word ${w}`, `اسمع كلمة ${w}`)}
              >
                {w} {onFixWord ? '🛠' : '🔊'}
              </button>
              <SaveWordButton word={w} />
            </span>
          );
        })}
      </div>
    </>
  );
}

const targetOf = (line) => line.en.replace(/^[A-Za-z]+:\s*/, '');

export default function ShadowStudio({ lines, scoreKey, onAllPassed }) {
  const { L } = useLang();
  const [book, setBook] = useStore('shadowScores', EMPTY);
  const [idx, setIdx] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [blind, setBlind] = useState(false);
  const [fresh, setFresh] = useState({}); // idx -> this session's result
  const [fixWord, setFixWord] = useState(null);
  const scorer = useShadowScorer();
  const firedRef = useRef(false);

  const line = lines[idx];
  const target = targetOf(line);
  const result = fresh[idx] || book[scoreKey]?.[idx];
  const passedCount = lines.reduce((n, _l, i) => n + (book[scoreKey]?.[i]?.passed || fresh[i]?.passed ? 1 : 0), 0);

  useEffect(() => {
    if (passedCount === lines.length && lines.length > 0 && !firedRef.current) {
      firedRef.current = true;
      onAllPassed?.();
    }
  }, [passedCount, lines.length, onAllPassed]);

  const stop = async () => {
    const r = await scorer.stopAndScore(target);
    if (!r) return;
    setFresh((m) => ({ ...m, [idx]: r }));
    setBook(mergeShadowResult(book, scoreKey, idx, r));
  };

  const go = (d) => {
    setIdx((i) => Math.min(lines.length - 1, Math.max(0, i + d)));
    scorer.setErr('');
  };

  return (
    <div className="mt-3 rounded-xl bg-white p-3 dark:bg-[#12201F]" dir="rtl">
      <div className="flex items-center justify-between gap-2">
        <p className="font-extrabold">{L('Shadowing studio', 'استوديو المحاكاة')}</p>
        <p className="muted tabular text-sm">
          {L(`Line ${idx + 1} of ${lines.length}`, `السطر ${idx + 1} من ${lines.length}`)}
          {passedCount > 0 && <> · {L(`${passedCount} passed`, `ناجحة ${passedCount}`)}</>}
        </p>
      </div>

      <div className="mt-2 rounded-lg bg-brand-900/5 p-3 dark:bg-white/5">
        {result ? (
          <ShadowResult result={result} onFixWord={setFixWord} sentence={target} onHearSentence={() => speakLine(target, speed)} />
        ) : (
          <>
            <p className={`text-lg leading-relaxed ${blind ? 'select-none blur-sm' : ''}`} dir="ltr" lang="en">{target}</p>
            {!blind && <p className="muted mt-1 text-sm">{line.ar}</p>}
          </>
        )}
        {result && !blind && <p className="muted mt-1 text-sm">{line.ar}</p>}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          onClick={() => speakLine(target, speed)}
          className="flex items-center gap-1.5 rounded-full bg-brand-900 px-3.5 py-2 text-sm font-bold text-white dark:bg-white dark:text-brand-900"
        >
          <Volume2 size={16} /> {L('Listen', 'استمع')}
        </button>
        <button
          onClick={() => setSpeed((s) => SPEEDS[(SPEEDS.indexOf(s) + 1) % SPEEDS.length])}
          className="rounded-full bg-brand-900/5 px-3 py-2 text-sm font-bold dark:bg-white/10"
          aria-label={L('Playback speed', 'سرعة التشغيل')}
        >
          {speed}×
        </button>
        <button
          onClick={() => setBlind((b) => !b)}
          className="flex items-center gap-1.5 rounded-full bg-brand-900/5 px-3 py-2 text-sm font-bold dark:bg-white/10"
          aria-pressed={blind}
        >
          {blind ? <Eye size={16} /> : <EyeOff size={16} />} {L('Blind', 'أعمى')}
        </button>

        {scorer.canRecord && (
          scorer.phase === 'recording' ? (
            <button onClick={stop} className="flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 text-sm font-extrabold text-white">
              <Square size={15} /> {L('Stop & score', 'أوقف وقيّم')}
            </button>
          ) : (
            <button
              onClick={scorer.record}
              disabled={scorer.phase === 'scoring'}
              className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold text-white disabled:opacity-50"
              style={{ background: '#0E9384' }}
            >
              <Mic size={16} /> {scorer.phase === 'scoring' ? L('Scoring…', 'جارٍ التقييم…') : L('Shadow it', 'حاكِ الآن')}
            </button>
          )
        )}

        <span className="ms-auto flex items-center gap-1">
          <button onClick={() => go(-1)} disabled={idx === 0} className="muted flex h-9 w-9 items-center justify-center disabled:opacity-30" aria-label={L('Previous line', 'السطر السابق')}>
            <ChevronRight size={18} />
          </button>
          <button onClick={() => go(1)} disabled={idx === lines.length - 1} className="muted flex h-9 w-9 items-center justify-center disabled:opacity-30" aria-label={L('Next line', 'السطر التالي')}>
            <ChevronLeft size={18} />
          </button>
        </span>
      </div>

      {!scorer.canRecord && (
        <div className="mt-2">
          <AiSetupNote />
          <p className="muted mt-1 text-sm">{L('Listening and blind mode work now; the mic scoring needs your AI key.', 'الاستماع والوضع الأعمى يعملان الآن؛ تقييم الميكروفون يحتاج مفتاح الذكاء الاصطناعي.')}</p>
        </div>
      )}
      {scorer.phase === 'recording' && <p className="mt-2 text-sm font-bold text-red-600">{L('Recording… shadow the line now, then tap Stop.', 'جارٍ التسجيل… حاكِ السطر الآن ثم اضغط أوقف.')}</p>}
      {scorer.err && <p className="mt-2 text-sm font-bold text-red-600">{scorer.err}</p>}
      {passedCount === lines.length && lines.length > 0 && (
        <p className="mt-2 flex items-center gap-1.5 font-extrabold" style={{ color: '#2F7D4F' }}>
          <Check size={17} /> {L('Every line passed — exercise complete.', 'كل السطور ناجحة — اكتمل التمرين.')}
        </p>
      )}
      <WordFixSheet fix={fixWord} onClose={() => setFixWord(null)} />
    </div>
  );
}
