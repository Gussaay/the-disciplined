import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { runDiscussion } from '../lib/officeChat';
import { activeManagers } from '../lib/managers';
import { fetchOfficeStatus, statusBlock } from '../lib/officeStatus';
import { tasksBlock, qualityReviewPrompt, contextBlock, specialistsBlock, meetingAssistantPrompt, tasksFromMinutes } from '../lib/team';
import { askAI } from '../lib/ai';

// Board of directors (approved 2026-12-14): Dr Qusay, Musa, Ghassan
// (Instinct), Omar (Claude). WhatsApp-style, latest at bottom, date and
// time on every message, notification for each new message.
const SERVER = 'https://us-central1-disciplined-3e309.cloudfunctions.net/office';
const MEMBERS = {
  qusay: { ar: 'د. قصي', emoji: '👨‍⚕️', color: '#0f766e' },
  musa: { ar: 'موسى', emoji: '🧭', color: '#0f766e' },
  ghassan: { ar: 'غسان', emoji: '🦉', color: '#7c3aed' },
  instinct: { ar: 'غسان', emoji: '🦉', color: '#7c3aed' },
  omar: { ar: 'عمر', emoji: '✳️', color: '#d97706' },
  claude: { ar: 'عمر', emoji: '✳️', color: '#d97706' },
  nadir: { ar: 'نادر', emoji: '♊', color: '#2563eb' },
  gemini: { ar: 'نادر', emoji: '♊', color: '#2563eb' },
};
const who = (m) => MEMBERS[String(m.from || 'musa').toLowerCase()] || MEMBERS.musa;
export default function BoardDirectors() {
  const { L } = useLang();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [officeSecret] = useStore('officeSecret', '');
  const [archive, setArchive] = useStore('boardArchive', []);
  const [customManagers] = useStore('officeManagers', []);
  const [agentMemory, setAgentMemory] = useStore('agentMemory', {});
  const [officeTasks, setOfficeTasks] = useStore('officeTasks', []);
  const [emergencyStop] = useStore('officeEmergencyStop', false);
  const [officeContext] = useStore('officeContext', {});
  const [running, setRunning] = useState(false);
  const bottomRef = useRef(null);
  const seenRef = useRef(0);
  const firstLoadRef = useRef(true);
  const [open, setOpen] = useState({});
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission();
  }, []);
  useEffect(() => {
    if (messages.length && firstLoadRef.current) {
      firstLoadRef.current = false;
      bottomRef.current?.scrollIntoView();
    }
  }, [messages]);
  useEffect(() => { if (archive?.length) setMessages(archive); }, []);
  useEffect(() => {
    if (!officeSecret) return undefined;
    const load = async () => {
      try {
        const headers = { 'x-office-secret': officeSecret };
        const [r, i] = await Promise.all([
          fetch(`${SERVER}/replies`, { headers }).then(x => x.json()),
          fetch(`${SERVER}/inbox`, { headers }).then(x => x.json()),
        ]);
        const all = [
          ...(r.replies || []).map(m => ({ ...m, at: m.at || new Date().toISOString() })),
          ...(i.inbox || []).filter(m => m.type === 'board').map(m => ({ ...m, from: m.from || 'qusay' })),
        ].sort((a, b) => new Date(a.at) - new Date(b.at));
        if (seenRef.current && all.length > seenRef.current && document.hidden
          && 'Notification' in window && Notification.permission === 'granted') {
          const last = all[all.length - 1];
          new Notification(`اجتماع مجلس الإدارة — ${who(last).ar}`, { body: String(last.text || '').slice(0, 120) });
        }
        seenRef.current = all.length;
        setArchive(prev => {
          const map = new Map([...(prev || []), ...all].map(m => [`${m.at}|${m.from}|${m.text}`, m]));
          const merged = [...map.values()].sort((a, b) => new Date(a.at) - new Date(b.at));
          setMessages(merged);
          return merged.slice(-500);
        });
      } catch { /* keep last */ }
    };
    load();
    const t = setInterval(load, 15000);
    return () => clearInterval(t);
  }, [officeSecret]);
  const send = async () => {
    const text = input.trim();
    if (!text || !officeSecret) return;
    setInput('');
    setMessages(m => [...m, { from: 'qusay', text, at: new Date().toISOString() }]);
    await fetch(`${SERVER}/inbox`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-office-secret': officeSecret },
      body: JSON.stringify({ type: 'board', from: 'qusay', text, at: new Date().toISOString() }),
    }).catch(() => {});
  };
  const remove = async (m) => {
    if (!officeSecret || !window.confirm(L('Delete this message?', 'تمسح الرسالة دي؟'))) return;
    setMessages(list => list.filter(x => !(x.at === m.at && x.text === m.text)));
    const path = String(m.from || '').toLowerCase() === 'qusay' ? '/inbox' : '/replies';
    await fetch(`${SERVER}${path}`, {
      method: 'DELETE',
      headers: { 'content-type': 'application/json', 'x-office-secret': officeSecret },
      body: JSON.stringify({ at: m.at, text: m.text }),
    }).catch(() => {});
  };
  const voice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = 'ar-EG';
    rec.onresult = (e) => setInput(e.results[0][0].transcript);
    rec.start();
  };
  let lastDay = '';
  return (
    <div className="flex min-h-[85vh] flex-col pb-24">
      <header className="sticky top-0 z-10 flex items-center gap-3 p-3 text-white" style={{ background: 'linear-gradient(135deg,#064e3b,#0f766e)' }}>
        <Link to="/office" className="text-xl">→</Link>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-lg">👑</div>
        <div className="flex-1">
          <p className="font-extrabold">{L('Board of directors', 'اجتماع مجلس الإدارة')}</p>
          <p className="text-xs opacity-80">د. قصي، موسى، غسان، عمر، نادر</p>
        </div>
        <button disabled={running} className="rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-black" onClick={async () => {
          if (emergencyStop) { window.alert(L('Emergency stop is on — resume the team in Manager administration.', 'الإيقاف الطارئ شغال — شغّل الفريق من إدارة المديرين.')); return; }
          const topic = input.trim() || L('Board meeting now', 'اجتماع مجلس الإدارة الآن');
          setInput(''); setRunning(true);
          const post = async (from, text) => {
            const msg = { type: 'board', from, text, at: new Date().toISOString() };
            setMessages(m => [...m, msg]);
            setArchive(prev => [...(prev || []), msg].slice(-500));
            await fetch(`${SERVER}/inbox`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-office-secret': officeSecret }, body: JSON.stringify(msg) }).catch(() => {});
          };
          await post('qusay', `📣 ${topic}`);
          let extra = '';
          try { extra = statusBlock(await fetchOfficeStatus()); } catch { /* no live status */ }
          const memoryBlock = Object.entries(agentMemory || {}).map(([k, v]) => `${k}: ${v}`).join(' | ');
          await runDiscussion(topic, { managers: activeManagers(customManagers), extra: ` Live status (code-computed, use only these numbers): ${extra} Agent memory: ${memoryBlock}${tasksBlock(officeTasks, activeManagers(customManagers))}${contextBlock(officeContext)}${specialistsBlock()}`,
            onMessage: async (msg) => { await post(msg.name?.toLowerCase() || 'musa', msg.text);
              setAgentMemory(prev => ({ ...(prev || {}), [msg.ar]: String(msg.text).slice(0, 300) })); } })
            .then(async (spoken) => {
              try {
                const qp = qualityReviewPrompt(topic, spoken.map(m => `${m.ar}: ${m.text}`).join('\n'), extra);
                const review = await askAI({ system: qp.system, prompt: qp.prompt });
                await post('musa', `🛡️ ${String(review).trim()}`);
                const mp = meetingAssistantPrompt(topic, spoken.map(m => `${m.ar}: ${m.text}`).join('\n'));
                const minutes = await askAI({ system: mp.system, prompt: mp.prompt });
                await post('musa', `📋 مساعد الاجتماع:\n${String(minutes).trim()}`);
                const auto = tasksFromMinutes(String(minutes), activeManagers(customManagers));
                if (auto.length) setOfficeTasks(prev => [...(prev || []), ...auto]);
              } catch { /* review optional */ }
            });
          setRunning(false);
        }}>{running ? L('Meeting running…', 'الاجتماع شغال…') : L('Start meeting', 'ابدأ اجتماع')}</button>
      </header>
      <div className="flex-1 space-y-2 p-3" style={{ background: 'rgba(0,0,0,0.03)' }}>
        {!officeSecret && <p className="text-sm">{L('Set the office secret in Office → More first.', 'حط كلمة سر المكتب في المكتب ← المزيد أولاً.')}</p>}
        {messages.map((m, i) => {
          const d = new Date(m.at);
          const day = d.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
          const showDay = day !== lastDay;
          lastDay = day;
          const mine = String(m.from || '').toLowerCase() === 'qusay';
          const member = who(m);
          return (
            <div key={i}>
              {showDay && <p className="mx-auto my-2 w-fit rounded-full bg-black/10 px-3 py-1 text-xs font-bold">{day}</p>}
              <div className={`flex ${mine ? 'justify-start' : 'justify-end'}`}>
                <div className="max-w-[85%] overflow-hidden rounded-2xl p-3 shadow-sm" style={{ background: mine ? '#d1fae5' : '#fff', border: '1px solid rgba(0,0,0,0.06)', color: '#111' }}>
                  {!mine && <p className="text-xs font-extrabold" style={{ color: member.color }}>{member.emoji} {member.ar}</p>}
                  <p className="whitespace-pre-wrap break-all text-sm leading-6">
                    {String(m.text || '').length > 300 && !open[i]
                      ? `${String(m.text).slice(0, 300)}…`
                      : m.text || ''}
                  </p>
                  {String(m.text || '').length > 300 && (
                    <button className="text-xs font-bold" style={{ color: member.color }}
                      onClick={() => setOpen(o => ({ ...o, [i]: !o[i] }))}>
                      {open[i] ? L('Show less', 'إظهار أقل') : L('Read more', 'اقرأ المزيد')}
                    </button>
                  )}
                  <button className="float-start text-[10px] opacity-40" onClick={() => remove(m)}>🗑</button>
                  <p className="mt-1 text-end text-[10px] opacity-50">
                    {d.toLocaleDateString('ar-EG')} · {d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>
      <div className="sticky bottom-20 flex items-center gap-2 p-2" style={{ background: 'rgba(0,0,0,0.05)' }}>
        <button className="btn-ghost" onClick={voice}>🎤</button>
        <input className="input flex-1 rounded-full" value={input} onChange={(e) => setInput(e.target.value)}
          placeholder={L('Message the board…', 'رسالة لمجلس الإدارة…')} onKeyDown={(e) => e.key === 'Enter' && send()} />
        <button className="flex h-11 w-11 items-center justify-center rounded-full text-white" style={{ background: 'linear-gradient(135deg,#064e3b,#0f766e)' }}
          disabled={!input.trim()} onClick={send}>➤</button>
      </div>
    </div>
  );
}
