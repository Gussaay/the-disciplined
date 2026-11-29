// The Shadowly shadowing studio, inside the English lesson.
//
// One line at a time, exactly like Shadowly: listen to the line (at 1x,
// 0.75x or 0.5x, optionally with the text hidden in blind mode), then tap
// the mic and shadow it. The recording is transcribed by the app's AI and
// the TEXT is compared with the target by lib/shadow.js — per-word
// green/amber/red, a score, a pass at 70%, and the words to rescue.
// The audio itself is never stored.
import { useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Eye, EyeOff, Mic, Square, Volume2 } from 'lucide-react';
import { useLang } from '../i18n';
import { aiAvailable, transcribe } from '../lib/ai';
import { recordingSupported, startRecording } from '../lib/voice';
import { scoreShadow } from '../lib/shadow';
import { AiSetupNote } from './Ai';

const SPEEDS = [1, 0.75, 0.5];
const STATUS_COLOR = { good: '#2F7D4F', close: '#B97F10', miss: '#BC3B30' };

function speakLine(text, speed = 1) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB';
    u.rate = speed === 1 ? 0.95 : speed;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch { /* no speech on this device */ }
}

const targetOf = (line) => line.en.replace(/^[A-Za-z]+:\s*/, '');

export default function ShadowStudio({ lines, onAllPassed }) {
  const { L } = useLang();
  const [idx, setIdx] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [blind, setBlind] = useState(false);
  const [phase, setPhase] = useState('idle'); // idle | recording | scoring
  const [results, setResults] = useState({}); // idx -> scoreShadow result
  const [passed, setPassed] = useState(() => new Set());
  const [err, setErr] = useState('');
  const recRef = useRef(null);
  const firedRef = useRef(false);

  const line = lines[idx];
  const target = targetOf(line);
  const result = results[idx];
  const canRecord = aiAvailable() && recordingSupported();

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

  const stop = async () => {
    const rec = recRef.current;
    recRef.current = null;
    if (!rec) { setPhase('idle'); return; }
    setPhase('scoring');
    try {
      const audio = await rec.stop();
      const heard = await transcribe(audio, 'en');
      const r = scoreShadow(target, heard);
      setResults((m) => ({ ...m, [idx]: r }));
      if (r.passed) {
        setPassed((prev) => {
          const next = new Set(prev);
          next.add(idx);
          if (next.size === lines.length && !firedRef.current) {
            firedRef.current = true;
            onAllPassed?.();
          }
          return next;
        });
      }
    } catch (e) {
      setErr(e?.message || L('Could not score that take. Try again.', 'تعذّر تقييم هذه المحاولة. حاول مجدداً.'));
    } finally {
      setPhase('idle');
    }
  };

  const go = (d) => {
    setIdx((i) => Math.min(lines.length - 1, Math.max(0, i + d)));
    setErr('');
  };

  return (
    <div className="mt-3 rounded-xl bg-white p-3 dark:bg-[#12201F]" dir="rtl">
      <div className="flex items-center justify-between gap-2">
        <p className="font-extrabold">{L('Shadowing studio', 'استوديو المحاكاة')}</p>
        <p className="muted tabular text-sm">
          {L(`Line ${idx + 1} of ${lines.length}`, `السطر ${idx + 1} من ${lines.length}`)}
          {passed.size > 0 && <> · {L(`${passed.size} passed`, `ناجحة ${passed.size}`)}</>}
        </p>
      </div>

      {/* The line itself — one at a time, like Shadowly. */}
      <div className="mt-2 rounded-lg bg-brand-900/5 p-3 dark:bg-white/5">
        {result ? (
          <p className="text-lg leading-loose" dir="ltr" lang="en">
            {result.items.map((it, i) => (
              <span key={i} style={{ color: STATUS_COLOR[it.status], fontWeight: it.status === 'good' ? 400 : 700 }}>
                {it.raw}{' '}
              </span>
            ))}
          </p>
        ) : (
          <p className={`text-lg leading-relaxed ${blind ? 'select-none blur-sm' : ''}`} dir="ltr" lang="en">{target}</p>
        )}
        {!blind && <p className="muted mt-1 text-sm">{line.ar}</p>}
        {result && (
          <div className="mt-2 flex flex-wrap items-center gap-2" dir="rtl">
            <span
              className="rounded-full px-3 py-1 text-sm font-extrabold text-white"
              style={{ background: result.passed ? '#2F7D4F' : '#BC3B30' }}
            >
              {Math.round(result.score * 100)}% {result.passed ? L('· Passed', '· ناجح') : L('· Try again', '· حاول مجدداً')}
            </span>
            {result.missedWords.length > 0 && (
              <span className="muted text-sm">{L('Rescue:', 'أنقذ:')}</span>
            )}
            {result.missedWords.map((w, i) => (
              <button
                key={i}
                onClick={() => speakLine(w, 0.5)}
                className="rounded-full bg-amber-100 px-2.5 py-1 text-sm font-bold text-amber-900 dark:bg-amber-500/15 dark:text-amber-200"
                aria-label={L(`Hear the word ${w}`, `اسمع كلمة ${w}`)}
              >
                {w} 🔊
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Controls: listen, speed, blind, record. */}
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

        {canRecord ? (
          phase === 'recording' ? (
            <button onClick={stop} className="flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 text-sm font-extrabold text-white">
              <Square size={15} /> {L('Stop & score', 'أوقف وقيّم')}
            </button>
          ) : (
            <button
              onClick={record}
              disabled={phase === 'scoring'}
              className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold text-white disabled:opacity-50"
              style={{ background: '#0E9384' }}
            >
              <Mic size={16} /> {phase === 'scoring' ? L('Scoring…', 'جارٍ التقييم…') : L('Shadow it', 'حاكِ الآن')}
            </button>
          )
        ) : null}

        <span className="ms-auto flex items-center gap-1">
          <button onClick={() => go(-1)} disabled={idx === 0} className="muted flex h-9 w-9 items-center justify-center disabled:opacity-30" aria-label={L('Previous line', 'السطر السابق')}>
            <ChevronRight size={18} />
          </button>
          <button onClick={() => go(1)} disabled={idx === lines.length - 1} className="muted flex h-9 w-9 items-center justify-center disabled:opacity-30" aria-label={L('Next line', 'السطر التالي')}>
            <ChevronLeft size={18} />
          </button>
        </span>
      </div>

      {!canRecord && (
        <div className="mt-2">
          <AiSetupNote />
          <p className="muted mt-1 text-sm">{L('Listening and blind mode work now; the mic scoring needs your AI key.', 'الاستماع والوضع الأعمى يعملان الآن؛ تقييم الميكروفون يحتاج مفتاح الذكاء الاصطناعي.')}</p>
        </div>
      )}
      {phase === 'recording' && <p className="mt-2 text-sm font-bold text-red-600">{L('Recording… shadow the line now, then tap Stop.', 'جارٍ التسجيل… حاكِ السطر الآن ثم اضغط أوقف.')}</p>}
      {err && <p className="mt-2 text-sm font-bold text-red-600">{err}</p>}
      {passed.size === lines.length && (
        <p className="mt-2 flex items-center gap-1.5 font-extrabold" style={{ color: '#2F7D4F' }}>
          <Check size={17} /> {L('Every line passed — exercise complete.', 'كل السطور ناجحة — اكتمل التمرين.')}
        </p>
      )}
    </div>
  );
}
