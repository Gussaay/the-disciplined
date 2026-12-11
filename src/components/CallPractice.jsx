// Call-style English practice (Dot-inspired UX, original design):
// a phone-call screen with your character, a running timer, a
// who-is-speaking pill, bilingual subtitles for the last line, and
// a shadowing card every few turns. Voice in via record→transcribe,
// partner replies spoken aloud.
import { useEffect, useRef, useState } from 'react';
import { Mic, PhoneOff, Square, Volume2, VolumeX } from 'lucide-react';
import { useLang } from '../i18n';
import { askAI, aiAvailable, transcribe } from '../lib/ai';
import { recordingSupported, startRecording } from '../lib/voice';
import { conversationSystem } from '../lib/aiPrompts';
import { SITUATIONS } from '../data/situations';
import TalkingCharacter, { speakInCharacter, stopCharacterSpeech } from './TalkingCharacter';

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export default function CallPractice({ english, character }) {
  const { L, pick } = useLang();
  const [situation, setSituation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [seconds, setSeconds] = useState(0);
  const [phase, setPhase] = useState('idle'); // idle|recording|busy|speaking
  const [muted, setMuted] = useState(false);
  const [shadow, setShadow] = useState('');
  const [err, setErr] = useState('');
  const recRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => () => { clearInterval(timerRef.current); stopCharacterSpeech(); }, []);

  const lastAssistant = [...messages].reverse().find((m) => m.role === 'assistant');
  const lastUser = [...messages].reverse().find((m) => m.role === 'user');
  const myTurns = messages.filter((m) => m.role === 'user').length;

  const speak = (line) => {
    if (muted) return;
    setPhase('speaking');
    speakInCharacter(line, { character, speed: 0.95, onEnd: () => setPhase('idle') });
  };

  const startCall = (s) => {
    setSituation(s);
    setMessages([{ role: 'assistant', text: s.opener }]);
    setSeconds(0);
    setShadow('');
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setSeconds((v) => v + 1), 1000);
    speak(s.opener);
  };

  const endCall = () => {
    clearInterval(timerRef.current);
    stopCharacterSpeech();
    setSituation(null);
    setMessages([]);
    setPhase('idle');
  };

  const toggleMic = async () => {
    if (phase === 'recording') {
      const rec = recRef.current;
      recRef.current = null;
      setPhase('busy');
      try {
        const mine = (await transcribe(await rec.stop(), 'en')).trim();
        if (!mine) { setPhase('idle'); return; }
        const next = [...messages, { role: 'user', text: mine }];
        setMessages(next);
        const reply = await askAI({
          system: `${conversationSystem(situation, english.level)} Keep replies short like a phone call (1-2 sentences). Every third reply, end with one model sentence for shadowing prefixed exactly "SHADOW: ".`,
          messages: next.slice(-14),
        });
        const shadowMatch = reply.match(/SHADOW:\s*(.+)/);
        setShadow(shadowMatch ? shadowMatch[1].trim() : '');
        const clean = reply.replace(/SHADOW:\s*.+/, '').trim();
        setMessages([...next, { role: 'assistant', text: clean }]);
        speak(clean);
      } catch (e) {
        setErr(e?.message || L('Could not hear that.', 'تعذّر سماع ذلك.'));
        setPhase('idle');
      }
    } else if (phase === 'idle') {
      try {
        recRef.current = await startRecording();
        setPhase('recording');
      } catch {
        setErr(L('Microphone is not available.', 'الميكروفون غير متاح.'));
      }
    }
  };

  if (!aiAvailable()) {
    return <div className="card text-sm">{L('Add your AI key in Settings to start a practice call.', 'أضف مفتاح الذكاء الاصطناعي من الإعدادات لبدء مكالمة تدريب.')}</div>;
  }

  if (!situation) {
    return (
      <div className="card space-y-3">
        <p className="font-extrabold">{L('Practice call · مكالمة تدريب', 'مكالمة تدريب · Practice call')}</p>
        <p className="muted text-sm">{L('Pick a situation and talk like a real phone call — 10 minutes is a great session.', 'اختر موقفاً وتحدث كأنها مكالمة حقيقية — عشر دقائق جلسة ممتازة.')}</p>
        <div className="flex flex-wrap gap-1.5">
          {SITUATIONS.map((s) => (
            <button key={s.id} onClick={() => startCall(s)} className="chip text-xs">{pick(s.title)}</button>
          ))}
        </div>
      </div>
    );
  }

  const status = phase === 'recording' ? L('You are speaking', 'أنت تتحدث')
    : phase === 'busy' ? L('Listening…', 'جارٍ السماع…')
    : phase === 'speaking' ? `${pick(character.name)} ${L('is replying', 'يرد الآن')}`
    : L('Your turn — tap the microphone', 'دورك — اضغط الميكروفون');

  return (
    <div className="overflow-hidden rounded-[1.4rem] bg-gradient-to-b from-sky-700 to-sky-900 p-5 text-white">
      <div className="flex flex-col items-center">
        <TalkingCharacter character={character} size={96} state={phase === 'speaking' ? 'speaking' : phase === 'busy' ? 'thinking' : 'idle'} />
        <p className="mt-1 font-extrabold">{pick(character.name)}</p>
        <p className="mt-3 text-4xl font-bold tabular-nums">{fmt(seconds)}</p>
        <span className="mt-2 rounded-full bg-black/35 px-3 py-1 text-sm font-semibold">
          {phase === 'recording' ? '● ' : ''}{status}
        </span>
      </div>

      {shadow && (
        <div className="mt-4 rounded-2xl bg-black/40 p-4 text-center ring-1 ring-emerald-400/60">
          <p className="text-xs font-bold text-emerald-300">🔁 {L('Shadowing — repeat with me', 'تمرين Shadowing — كرر معنا')}</p>
          <p className="mt-1 text-lg font-bold">“{shadow}”</p>
          <button onClick={() => speak(shadow)} className="mt-2 rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">
            <Volume2 size={14} className="inline" /> {L('Hear it', 'اسمعها')}
          </button>
        </div>
      )}

      <div className="mt-4 space-y-2">
        {lastAssistant && (
          <p className="rounded-2xl bg-black/35 p-3 text-[15px]">{lastAssistant.text}</p>
        )}
        {lastUser && (
          <p className="ms-8 rounded-2xl bg-white/15 p-3 text-[15px]">{lastUser.text}</p>
        )}
      </div>

      {err && <p className="mt-2 text-sm text-amber-200">{err}</p>}
      <p className="mt-3 text-center text-xs text-sky-200">{myTurns} {L('turns', 'دور')} · {pick(situation.title)}</p>

      <div className="mt-4 flex items-end justify-center gap-8">
        <button onClick={() => setMuted(!muted)} aria-label="Mute"
          className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-800">
          {muted ? <VolumeX size={26} /> : <Volume2 size={26} />}
        </button>
        <button onClick={endCall} aria-label="End call"
          className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-red-600 text-white">
          <PhoneOff size={30} />
        </button>
        <button onClick={toggleMic} disabled={!recordingSupported() || phase === 'busy' || phase === 'speaking'}
          aria-label="Speak"
          className={`flex h-16 w-16 items-center justify-center rounded-full text-white disabled:opacity-40 ${phase === 'recording' ? 'animate-pulse bg-red-500' : 'bg-sky-500'}`}>
          {phase === 'recording' ? <Square size={24} /> : <Mic size={26} />}
        </button>
      </div>
      <div className="mt-1 flex justify-center gap-8 text-xs text-sky-100">
        <span className="w-16 text-center">{L('Speaker', 'الصوت')}</span>
        <span className="w-[72px] text-center">{L('End', 'إنهاء')}</span>
        <span className="w-16 text-center">{phase === 'recording' ? L('Stop', 'أوقف') : L('Speak', 'تحدّث')}</span>
      </div>
    </div>
  );
}
