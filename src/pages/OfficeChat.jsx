import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { activeManagers, speakAs } from '../lib/managers';
import { runDiscussion } from '../lib/officeChat';

// WhatsApp-style board chat (approved preview 2026-12-13).
const EMPTY = [];
export default function OfficeChat() {
  const { L } = useLang();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(null);
  const [busy, setBusy] = useState(false);
  const [officeSecret] = useStore('officeSecret', '');
  const [customManagers] = useStore('officeManagers', []);
  const MANAGERS = activeManagers(customManagers);
  const [replies, setReplies] = useState([]);
  const bottomRef = useRef(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, typing, replies]);
  useEffect(() => {
    if (!officeSecret) return undefined;
    const load = () => fetch('https://us-central1-disciplined-3e309.cloudfunctions.net/office/replies',
      { headers: { 'x-office-secret': officeSecret } })
      .then(r => r.json()).then(j => setReplies(j.replies || [])).catch(() => {});
    load();
    const t = setInterval(load, 20000);
    return () => clearInterval(t);
  }, [officeSecret]);
  const send = async () => {
    const topic = input.trim();
    if (!topic || busy) return;
    setInput(''); setBusy(true);
    setMessages(m => [...m, { mine: true, ar: L('Dr Qusay', 'د. قصي'), text: topic, at: Date.now() }]);
    if (officeSecret) {
      fetch('https://us-central1-disciplined-3e309.cloudfunctions.net/office/inbox', {
        method: 'POST', headers: { 'content-type': 'application/json', 'x-office-secret': officeSecret },
        body: JSON.stringify({ type: 'meeting-start', topic }),
      }).catch(() => {});
    }
    try {
      await runDiscussion(topic, { managers: MANAGERS,
        onTyping: setTyping,
        onMessage: (msg) => setMessages(m => [...m, msg]),
      });
    } catch {
      setMessages(m => [...m, { ar: 'موسى', emoji: '🧭', color: '#b91c1c', text: L('AI unavailable — check your key in Settings.', 'الذكاء غير متاح — تحقق من مفتاحك في الإعدادات.'), at: Date.now() }]);
    }
    setTyping(null); setBusy(false);
  };
  const voice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = 'ar-EG';
    rec.onresult = (e) => setInput(e.results[0][0].transcript);
    rec.start();
  };
  return (
    <div className="flex min-h-[85vh] flex-col pb-24">
      <header className="sticky top-0 z-10 flex items-center gap-3 p-3 text-white" style={{ background: '#075e54' }}>
        <Link to="/office" className="text-xl">→</Link>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-lg">🏢</div>
        <div className="flex-1">
          <p className="font-extrabold">{L('Board — Easy Medical Services', 'مجلس Easy Medical Services')}</p>
          <p className="text-xs opacity-80">{typing ? `${typing.ar} ${L('is typing…', 'بيكتب…')}` : MANAGERS.map(m => m.ar).join('، ') + '، موسى'}</p>
        </div>
        <Link to="/office/meet" className="text-xl" title={L('Meeting', 'اجتماع')}>📹</Link>
      </header>
      <div className="flex-1 space-y-2 p-3" style={{ background: 'var(--chat-bg, rgba(0,0,0,0.03))' }}>
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.mine ? 'justify-start' : 'justify-end'}`}>
            <div className="max-w-[85%] rounded-2xl p-3 shadow-sm" style={{ background: m.mine ? '#dcf8c6' : '#fff', color: '#111' }}>
              {!m.mine && <p className="text-xs font-extrabold" style={{ color: m.color }}>{m.emoji} {m.ar}</p>}
              <p className="whitespace-pre-wrap text-sm leading-6">{m.text}</p>
              <p className="mt-1 text-end text-[10px] opacity-50">{new Date(m.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
          </div>
        ))}
        {replies.map((r, i) => (
          <div key={`musa-${i}`} className="flex justify-end">
            <div className="max-w-[85%] rounded-2xl bg-teal-50 p-3 shadow-sm" style={{ color: '#111' }}>
              <p className="text-xs font-extrabold" style={{ color: '#0f766e' }}>🧭 {L('Musa — operations manager', 'موسى — مدير العمليات')}</p>
              <p className="whitespace-pre-wrap text-sm leading-6">{r.text || ''}</p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="sticky bottom-20 flex items-center gap-2 p-2" style={{ background: 'var(--chat-bar, rgba(0,0,0,0.05))' }}>
        <button className="btn-ghost" onClick={voice} title={L('Voice', 'صوت')}>🎤</button>
        <input className="input flex-1 rounded-full" value={input} onChange={(e) => setInput(e.target.value)}
          placeholder={L('Message the board…', 'رسالة للمجلس…')} onKeyDown={(e) => e.key === 'Enter' && send()} />
        <button className="flex h-11 w-11 items-center justify-center rounded-full text-white" style={{ background: '#075e54' }}
          disabled={busy || !input.trim()} onClick={send}>➤</button>
      </div>
    </div>
  );
}
