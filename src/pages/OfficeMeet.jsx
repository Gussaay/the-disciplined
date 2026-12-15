import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { activeManagers, speakAs } from '../lib/managers';
import { runDiscussion } from '../lib/officeChat';

// Google Meet-style board meeting (approved preview 2026-12-13):
// tiles, speaking highlight, manager voices, Dr Qusay voice input.
export default function OfficeMeet() {
  const { L } = useLang();
  const [topic, setTopic] = useState('');
  const [speaking, setSpeaking] = useState(null);
  const [caption, setCaption] = useState('');
  const [busy, setBusy] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [camOn, setCamOn] = useState(false);
  const [officeSecret] = useStore('officeSecret', '');
  const [customManagers] = useStore('officeManagers', []);
  const MANAGERS = activeManagers(customManagers);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  useEffect(() => {
    if (!busy) return undefined;
    const t = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [busy]);
  const toggleCam = async () => {
    if (camOn) {
      streamRef.current?.getTracks().forEach(t => t.stop());
      setCamOn(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCamOn(true);
    } catch { setCamOn(false); }
  };
  const start = async () => {
    if (!topic.trim() || busy) return;
    setBusy(true); setSeconds(0);
    if (officeSecret) {
      fetch('https://us-central1-disciplined-3e309.cloudfunctions.net/office/inbox', {
        method: 'POST', headers: { 'content-type': 'application/json', 'x-office-secret': officeSecret },
        body: JSON.stringify({ type: 'meeting-start', topic }),
      }).catch(() => {});
    }
    try {
      await runDiscussion(topic, { managers: MANAGERS,
        onTyping: (m) => { setSpeaking(m); if (m) setCaption(`${m.ar} ${L('is preparing a reply…', 'بيجهز رده…')}`); },
        onMessage: async (msg) => { setCaption(`${msg.ar}: ${msg.text}`); await speakAs(MANAGERS.find(m => m.name === msg.name), msg.text); },
      });
    } catch {
      setCaption(L('AI unavailable — check your key in Settings.', 'الذكاء غير متاح — تحقق من مفتاحك في الإعدادات.'));
    }
    setSpeaking(null); setBusy(false);
  };
  const voice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = 'ar-EG';
    rec.onresult = (e) => setTopic(e.results[0][0].transcript);
    rec.start();
  };
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');
  const tile = (id, emoji, label, color) => (
    <div key={id} className="flex aspect-video flex-col items-center justify-center rounded-2xl"
      style={{ background: '#202124', outline: speaking?.id === id ? '3px solid #34a853' : 'none' }}>
      {MANAGERS.find(m => m.id === id)?.photo
        ? <img src={MANAGERS.find(m => m.id === id).photo} alt="" className="h-14 w-14 rounded-full object-cover" />
        : <div className="flex h-14 w-14 items-center justify-center rounded-full text-2xl" style={{ background: color }}>{emoji}</div>}
      <p className="mt-2 text-sm font-bold text-white">{label}</p>
      {speaking?.id === id && <p className="text-xs text-green-400">🎙️ {L('speaking', 'بيتكلم')}</p>}
    </div>
  );
  return (
    <div className="min-h-[90vh] rounded-2xl p-3 pb-28" style={{ background: '#111' }}>
      <div className="flex items-center justify-between text-white">
        <p className="font-extrabold">📹 {L('Board meeting', 'اجتماع المجلس')}</p>
        <p className="text-sm opacity-80">{mm}:{ss}</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {MANAGERS.map(m => tile(m.id, m.emoji, m.ar, m.color))}
        <div className="relative flex aspect-video flex-col items-center justify-center overflow-hidden rounded-2xl" style={{ background: '#202124' }}>
          {camOn
            ? <video ref={videoRef} autoPlay muted playsInline className="absolute inset-0 h-full w-full object-cover" />
            : <div className="flex h-14 w-14 items-center justify-center rounded-full text-2xl" style={{ background: '#0f766e' }}>👨‍⚕️</div>}
          <p className="relative mt-2 text-sm font-bold text-white">{L('Dr Qusay', 'د. قصي')}</p>
        </div>
      </div>
      {caption && <p className="mt-3 rounded-xl bg-black/60 p-3 text-center text-sm leading-6 text-white">{caption}</p>}
      <div className="mt-3 flex gap-2">
        <input className="input flex-1" value={topic} onChange={(e) => setTopic(e.target.value)}
          placeholder={L('Meeting topic…', 'موضوع الاجتماع…')} />
        <button className="btn-ghost" onClick={voice}>🎤</button>
      </div>
      <div className="mt-3 flex items-center justify-center gap-3">
        <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-xl" onClick={voice} title={L('Microphone', 'ميكروفون')}>🎙️</button>
        <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-xl" onClick={toggleCam} title={L('Camera', 'كاميرا')}>{camOn ? '📹' : '🚫'}</button>
        <button className="rounded-full px-5 py-3 font-extrabold text-white" style={{ background: '#34a853' }}
          disabled={busy || !topic.trim()} onClick={start}>{busy ? L('In meeting…', 'الاجتماع شغال…') : L('Join / start', 'ابدأ الاجتماع')}</button>
        <Link to="/office/chat" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-xl" title={L('Chat', 'محادثة')}>💬</Link>
        <Link to="/office" className="flex h-12 w-12 items-center justify-center rounded-full text-xl text-white" style={{ background: '#ea4335' }} title={L('Leave', 'خروج')}>📞</Link>
      </div>
    </div>
  );
}
