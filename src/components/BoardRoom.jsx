import { useEffect, useState } from 'react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { askAI, aiAvailable } from '../lib/ai';
import { MANAGERS, boardPrompt, summaryPrompt, transcriptOf } from '../lib/board';
import { fetchOfficeStatus, statusBlock, daysAgo } from '../lib/officeStatus';
import { TEMPLATES, SKILLS, skillsBlock, thinkingBlock } from '../lib/officeExtras';

// Easy Medical Services office (approved 2026-12-13): OpenBot-style
// features in one place — board room, manager chats, chief of staff,
// routines, shared memory, saved minutes (artifacts), apps status.
const EMPTY = [];
export default function BoardRoom({ alwaysOpen = false, tab: tabProp, onTabChange }) {
  const { L } = useLang();
  const [open, setOpen] = useState(alwaysOpen);
  const [tabState, setTabState] = useState('board');
  const tab = tabProp || tabState;
  const setTab = (t) => { setTabState(t); onTabChange && onTabChange(t); };
  const [topic, setTopic] = useState('');
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState('');
  const [chatWith, setChatWith] = useState(MANAGERS[0]);
  const [chatText, setChatText] = useState('');
  const [chatLog, setChatLog] = useState([]);
  const [memory, setMemory] = useStore('officeMemory', EMPTY);
  const [memText, setMemText] = useState('');
  const [routines, setRoutines] = useStore('officeRoutines', EMPTY);
  const [routineText, setRoutineText] = useState('');
  const [minutes, setMinutes] = useStore('officeMinutes', EMPTY);
  const [status, setStatus] = useState(null);
  const [skills, setSkills] = useStore('officeSkills', EMPTY);
  const [thinking, setThinking] = useStore('officeThinking', 'normal');
  const [usage, setUsage] = useStore('officeUsage', 0);
  const [decisions, setDecisions] = useStore('officeDecisions', EMPTY);
  const [officeSecret, setOfficeSecret] = useStore('officeSecret', '');
  const [replies, setReplies] = useState([]);
  const [serverMsg, setServerMsg] = useState('');
  const OFFICE_URL = 'https://us-central1-disciplined-3e309.cloudfunctions.net/office';
  const officeFetch = async (path, options = {}) => {
    const r = await fetch(OFFICE_URL + path, { ...options, headers: { 'content-type': 'application/json', 'x-office-secret': officeSecret } });
    if (!r.ok) throw new Error(String(r.status));
    return r.json();
  };
  const sendToMusa = async () => {
    try {
      await officeFetch('/inbox', { method: 'POST', body: JSON.stringify({ minutes, decisions, memory }) });
      const j = await officeFetch('/replies');
      setReplies(j.replies || []);
      setServerMsg(L('Sent to Musa. Replies below.', 'اتبعت لموسى. الردود تحت.'));
    } catch { setServerMsg(L('Server rejected — check the office secret.', 'الخادم رفض — تحقق من كلمة سر المكتب.')); }
  };
  useEffect(() => { if (open && !status) fetchOfficeStatus().then(setStatus).catch(() => {}); }, [open, status]);
  useEffect(() => {
    if (!open || !officeSecret) return undefined;
    const load = () => officeFetch('/replies').then(j => setReplies(j.replies || [])).catch(() => {});
    load();
    const t = setInterval(load, 20000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, officeSecret]);

  const memBlock = (memory.length ? `\nShared office memory:\n- ${memory.join('\n- ')}` : '') + statusBlock(status) + skillsBlock(skills) + thinkingBlock(thinking);
  const runBoard = async (t) => {
    const subject = (t || topic).trim();
    if (!subject || busy) return;
    setMessages([]);
    const spoken = [];
    try {
      for (const m of MANAGERS) {
        setBusy(m.name);
        const p = boardPrompt(m, subject, transcriptOf(spoken));
        const text = await askAI({ system: p.system + memBlock, prompt: p.prompt }); setUsage(u => u + 1);
        spoken.push({ name: m.name, ar: m.ar, emoji: m.emoji, color: m.color, text: String(text).trim() });
        setMessages([...spoken]);
      }
      setBusy('Musa');
      const sum = await askAI(summaryPrompt(subject, transcriptOf(spoken))); setUsage(u => u + 1);
      spoken.push({ name: 'Musa — الخلاصة', emoji: '🧭', color: '#0f766e', text: String(sum).trim() });
      setMessages([...spoken]);
      setMinutes([{ date: new Date().toISOString().slice(0, 10), topic: subject, body: transcriptOf(spoken) }, ...minutes].slice(0, 30));
      setDecisions([{ date: new Date().toISOString().slice(0, 10), topic: subject, state: 'pending' }, ...decisions].slice(0, 30));
      if (officeSecret) {
        try { await officeFetch('/inbox', { method: 'POST', body: JSON.stringify({ topic: subject, transcript: transcriptOf(spoken) }) }); } catch { /* Musa can still be told in chat */ }
      }
    } catch {
      spoken.push({ name: 'Musa', emoji: '🧭', color: '#b91c1c', text: L('AI unavailable — check your key in Settings.', 'الذكاء غير متاح — تحقق من مفتاحك في الإعدادات.') });
      setMessages([...spoken]);
    }
    setBusy('');
  };
  const sendChat = async () => {
    if (!chatText.trim() || busy) return;
    const q = chatText; setChatText(''); setBusy(chatWith.name);
    const log = [...chatLog, { who: 'Easy', text: q }];
    setChatLog(log);
    try {
      const isChief = chatWith.id === 'chief';
      const text = await askAI({
        system: isChief
          ? `You are Chief of Staff at Easy Medical Services, coordinating five managers: ${MANAGERS.map(m => m.name).join(', ')}. Reply in Arabic, short: answer, assign tasks to managers by name, flag decisions for Easy. Never invent numbers.${memBlock}`
          : `You are ${chatWith.name} at Easy Medical Services: ${chatWith.role} Reply in Arabic, short and concrete. Nothing published without owner preview approval.${memBlock}`,
        prompt: q,
      });
      setChatLog([...log, { who: chatWith.ar || chatWith.name, text: String(text).trim() }]);
    } catch {
      setChatLog([...log, { who: chatWith.ar || chatWith.name, text: L('AI unavailable.', 'الذكاء غير متاح.') }]);
    }
    setBusy('');
  };
  const chief = { id: 'chief', name: 'Chief of Staff', ar: 'رئيس الأركان', emoji: '⭐', color: '#b45309' };
  const tabs = [['board', L('Board', 'المجلس')], ['chat', L('Managers', 'المديرون')], ['routines', L('Routines', 'الروتين')], ['memory', L('Memory', 'الذاكرة')], ['minutes', L('Minutes', 'المحاضر')], ['apps', L('Apps', 'التطبيقات')], ['more', L('More', 'المزيد')]];
  return (
    <section className="card p-5">
      {!alwaysOpen && (
        <button className="flex w-full items-center justify-between" onClick={() => setOpen(!open)}>
          <span className="font-extrabold">🏢 {L('Office — Easy Medical Services', 'مكتب Easy Medical Services')}</span>
          <span>{open ? '−' : '+'}</span>
        </button>
      )}
      {open && (
        <div className="mt-3">
          <div className="flex flex-wrap gap-1">
            {tabs.map(([id, label]) => (
              <button key={id} onClick={() => setTab(id)} className={`rounded-full px-3 py-1 text-xs font-bold ${tab === id ? 'bg-brand-600 text-white' : 'bg-brand-900/5 dark:bg-white/10'}`}>{label}</button>
            ))}
          </div>
          {!aiAvailable() && <p className="muted mt-2 text-xs">{L('Needs your AI key (Settings).', 'يحتاج مفتاح الذكاء الخاص بك (الإعدادات).')}</p>}

          {tab === 'board' && (
            <div className="mt-3">
              <div className="flex flex-wrap gap-1">
                {MANAGERS.map(m => <span key={m.id} className="rounded-full px-2 py-1 text-xs font-bold text-white" style={{ background: m.color }}>{m.emoji} {m.ar}</span>)}
              </div>
              <div className="mt-3 flex flex-wrap gap-1">
                {TEMPLATES.map(t => (
                  <button key={t.id} onClick={() => setTopic(t.topic)} className="rounded-full bg-brand-900/5 px-3 py-1 text-xs font-bold dark:bg-white/10">📋 {t.name}</button>
                ))}
              </div>
              <textarea className="input mt-3 min-h-[70px]" value={topic} onChange={(e) => setTopic(e.target.value)}
                placeholder={L('Meeting topic…', 'موضوع الاجتماع… مثال: تسعير التطبيقات الخمسة')} />
              <button className="btn-primary mt-2 w-full" disabled={!!busy || !topic.trim()} onClick={() => runBoard()}>
                {busy ? `${busy} ${L('is speaking…', 'بيتكلم…')}` : L('Start the meeting', 'ابدأ الاجتماع')}
              </button>
              {messages.map((m, i) => (
                <div key={i} className="mt-3 rounded-xl border-s-4 bg-brand-900/5 p-3 dark:bg-white/5" style={{ borderColor: m.color }}>
                  <p className="text-sm font-extrabold" style={{ color: m.color }}>{m.emoji} {m.ar || m.name}</p>
                  <p className="mt-1 whitespace-pre-wrap text-sm leading-6">{m.text}</p>
                </div>
              ))}
              {replies.map((r, i) => (
                <div key={`musa-${i}`} className="mt-3 rounded-xl border-s-4 bg-teal-50 p-3 dark:bg-teal-900/20" style={{ borderColor: '#0f766e' }}>
                  <p className="text-sm font-extrabold" style={{ color: '#0f766e' }}>🧭 {L('Musa — operations manager', 'موسى — مدير العمليات')}</p>
                  <p className="mt-1 whitespace-pre-wrap text-sm leading-6">{r.text || ''}</p>
                </div>
              ))}
            </div>
          )}

          {tab === 'chat' && (
            <div className="mt-3">
              <div className="flex flex-wrap gap-1">
                {[chief, ...MANAGERS].map(m => (
                  <button key={m.id} onClick={() => { setChatWith(m); setChatLog([]); }}
                    className="rounded-full px-2 py-1 text-xs font-bold text-white" style={{ background: m.color, opacity: chatWith.id === m.id ? 1 : 0.45 }}>
                    {m.emoji} {m.ar}
                  </button>
                ))}
              </div>
              {chatLog.map((m, i) => (
                <div key={i} className="mt-2 rounded-xl bg-brand-900/5 p-3 text-sm dark:bg-white/5">
                  <b>{m.who}:</b> <span className="whitespace-pre-wrap">{m.text}</span>
                </div>
              ))}
              <div className="mt-2 flex gap-2">
                <input className="input flex-1" value={chatText} onChange={(e) => setChatText(e.target.value)}
                  placeholder={L('Message…', 'رسالتك…')} onKeyDown={(e) => e.key === 'Enter' && sendChat()} />
                <button className="btn-primary" disabled={!!busy || !chatText.trim()} onClick={sendChat}>{busy ? '…' : L('Send', 'أرسل')}</button>
              </div>
            </div>
          )}

          {tab === 'routines' && (
            <div className="mt-3">
              <p className="muted text-sm">{L('Saved recurring meeting topics — run one any time; it opens a board meeting and saves minutes.', 'مواضيع اجتماعات متكررة محفوظة — شغّل أي واحد، يفتح اجتماع مجلس ويحفظ المحضر.')}</p>
              {routines.map((r, i) => (
                <div key={i} className="mt-2 flex items-center gap-2 rounded-xl bg-brand-900/5 p-3 text-sm dark:bg-white/5">
                  <span className="flex-1">{r}</span>
                  <button className="btn-primary" disabled={!!busy} onClick={() => { setTab('board'); setTopic(r); runBoard(r); }}>{L('Run', 'شغّل')}</button>
                  <button className="btn-ghost" onClick={() => setRoutines(routines.filter((_, j) => j !== i))}>✕</button>
                </div>
              ))}
              <div className="mt-2 flex gap-2">
                <input className="input flex-1" value={routineText} onChange={(e) => setRoutineText(e.target.value)}
                  placeholder={L('e.g. Weekly report: done, pending, decision', 'مثال: التقرير الأسبوعي: تم، معلّق، قرار')} />
                <button className="btn-primary" disabled={!routineText.trim()}
                  onClick={() => { setRoutines([...routines, routineText.trim()]); setRoutineText(''); }}>{L('Add', 'أضف')}</button>
              </div>
            </div>
          )}

          {tab === 'memory' && (
            <div className="mt-3">
              <p className="muted text-sm">{L('Shared facts every manager knows in every meeting and chat.', 'حقائق مشتركة يعرفها كل مدير في كل اجتماع ومحادثة.')}</p>
              {memory.map((m, i) => (
                <div key={i} className="mt-2 flex items-center gap-2 rounded-xl bg-brand-900/5 p-3 text-sm dark:bg-white/5">
                  <span className="flex-1">{m}</span>
                  <button className="btn-ghost" onClick={() => setMemory(memory.filter((_, j) => j !== i))}>✕</button>
                </div>
              ))}
              <div className="mt-2 flex gap-2">
                <input className="input flex-1" value={memText} onChange={(e) => setMemText(e.target.value)}
                  placeholder={L('e.g. Nothing publishes without preview approval', 'مثال: لا نشر بدون معاينة وموافقة')} />
                <button className="btn-primary" disabled={!memText.trim()}
                  onClick={() => { setMemory([...memory, memText.trim()]); setMemText(''); }}>{L('Add', 'أضف')}</button>
              </div>
            </div>
          )}

          {tab === 'minutes' && (
            <div className="mt-3">
              {minutes.length === 0 && <p className="muted text-sm">{L('No meetings yet.', 'لا اجتماعات بعد.')}</p>}
              {minutes.map((m, i) => (
                <details key={i} className="mt-2 rounded-xl bg-brand-900/5 p-3 text-sm dark:bg-white/5">
                  <summary className="cursor-pointer font-bold">{m.date} — {m.topic}</summary>
                  <p className="mt-2 whitespace-pre-wrap leading-6">{m.body}</p>
                  <button className="btn-ghost mt-2" onClick={() => { const text = `${m.date} — ${m.topic}\n${m.body}`; if (navigator.share) navigator.share({ text }).catch(() => {}); else navigator.clipboard?.writeText(text); }}>{L('Share / copy', 'مشاركة / نسخ')}</button>
                </details>
              ))}
            </div>
          )}

          {tab === 'more' && (
            <div className="mt-3 space-y-3 text-sm">
              <div>
                <p className="font-extrabold">{L('Skills', 'المهارات')}</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {SKILLS.map(sk => (
                    <button key={sk.id} onClick={() => setSkills(skills.includes(sk.id) ? skills.filter(x => x !== sk.id) : [...skills, sk.id])}
                      className={`rounded-full px-3 py-1 text-xs font-bold ${skills.includes(sk.id) ? 'bg-brand-600 text-white' : 'bg-brand-900/5 dark:bg-white/10'}`}>{sk.name}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-extrabold">{L('Thinking depth', 'عمق التفكير')}</p>
                <div className="mt-1 flex gap-1">
                  {[['fast', L('Fast', 'سريع')], ['normal', L('Normal', 'عادي')], ['deep', L('Deep', 'عميق')]].map(([id, label]) => (
                    <button key={id} onClick={() => setThinking(id)} className={`rounded-full px-3 py-1 text-xs font-bold ${thinking === id ? 'bg-brand-600 text-white' : 'bg-brand-900/5 dark:bg-white/10'}`}>{label}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-extrabold">{L('Direct link to Musa (Cloud Run)', 'الربط المباشر مع موسى (Cloud Run)')}</p>
                <input className="input mt-1" type="password" value={officeSecret} onChange={(e) => setOfficeSecret(e.target.value)}
                  placeholder={L('Office secret you set on the server', 'كلمة سر المكتب اللي حطيتها على الخادم')} />
                <button className="btn-primary mt-2 w-full" disabled={!officeSecret} onClick={sendToMusa}>
                  {L('Send minutes & decisions to Musa, fetch replies', 'ابعت المحاضر والقرارات لموسى وهات الردود')}
                </button>
                {serverMsg && <p className="muted mt-1">{serverMsg}</p>}
                {replies.map((r, i) => (
                  <div key={i} className="mt-2 rounded-xl bg-brand-900/5 p-3 dark:bg-white/5">
                    <b>🧭 Musa</b> <span className="muted">{String(r.at || '').slice(0, 10)}</span>
                    <p className="mt-1 whitespace-pre-wrap">{r.text || JSON.stringify(r)}</p>
                  </div>
                ))}
              </div>
              <p><b>{L('Usage', 'الاستخدام')}:</b> {usage} {L('AI calls from the office', 'مكالمة ذكاء من المكتب')}</p>
              <div>
                <p className="font-extrabold">{L('Decisions awaiting you', 'قرارات بانتظارك')}</p>
                {decisions.filter(d => d.state === 'pending').length === 0 && <p className="muted">{L('None.', 'لا شيء.')}</p>}
                {decisions.map((d, i) => d.state === 'pending' && (
                  <div key={i} className="mt-2 rounded-xl bg-brand-900/5 p-3 dark:bg-white/5">
                    <p>{d.date} — {d.topic}</p>
                    <div className="mt-2 flex gap-2">
                      <button className="btn-primary flex-1" onClick={() => setDecisions(decisions.map((x, j) => j === i ? { ...x, state: 'approved' } : x))}>{L('Approve', 'موافقة')}</button>
                      <button className="btn-ghost flex-1" onClick={() => setDecisions(decisions.map((x, j) => j === i ? { ...x, state: 'rejected' } : x))}>{L('Reject', 'رفض')}</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'apps' && (
            <div className="mt-3 space-y-2 text-sm">
              {MANAGERS.map(m => (
                <div key={m.id} className="rounded-xl bg-brand-900/5 p-3 dark:bg-white/5">
                  <b style={{ color: m.color }}>{m.emoji} {m.ar}</b>
                  <p className="muted mt-1">{m.role}</p>
                  {status?.[m.id] && (
                    <p className="mt-1 font-bold">
                      {status[m.id].siteUp ? '🟢 ' + L('Site up', 'الموقع شغال') : '🔴 ' + L('Site down', 'الموقع واقع')}
                      {' · '}{L('last push', 'آخر تحديث كود')}: {daysAgo(status[m.id].lastPush) === 0 ? L('today', 'النهارده') : `${daysAgo(status[m.id].lastPush)} ${L('day(s) ago', 'يوم')}`}
                      {' · '}{L('open issues', 'قضايا مفتوحة')}: {status[m.id].openIssues ?? '—'}{status[m.id].version ? ` · ${L('live version', 'النسخة الحية')} ${status[m.id].version}` : ''}
                    </p>
                  )}
                </div>
              ))}
              <p className="muted">{L('Connected tools (GitHub, Gmail, Drive) live with Musa; managers plan and report here, Musa executes and verifies.', 'الأدوات المتصلة (GitHub وGmail وDrive) عند موسى؛ المديرون يخططون ويقررون هنا، وموسى ينفذ ويتحقق.')}</p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
