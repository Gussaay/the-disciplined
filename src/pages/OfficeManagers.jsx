import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { effectiveManagers, newManager, speakAs } from '../lib/managers';
import { newTask, cycleStatus, TASK_STATUS_AR, DEFAULT_CONTEXT, SPECIALISTS, effectiveTriggers, HARD_FLOORS, AUTONOMY_TIERS, BUSINESS_STAGES, DEFAULT_APP_STAGES, MATURITY_LADDER, CURRENT_MATURITY } from '../lib/team';

// Manager administration (approved 2026-12-13): names, pictures,
// instructions, voice type from device voice list, pitch, rate, on/off.
const COLORS = ['#0f766e', '#7c3aed', '#db2777', '#d97706', '#2563eb', '#b91c1c', '#15803d', '#334155'];
const EMOJIS = ['🩺', '🔬', '🗂️', '🏋️', '🗣️', '🧑‍💼', '👩‍💼', '👨‍💼', '🦉', '🤖'];
export default function OfficeManagers() {
  const { L } = useLang();
  const [custom, setCustom] = useStore('officeManagers', []);
  const [tasks, setTasks] = useStore('officeTasks', []);
  const [emergencyStop, setEmergencyStop] = useStore('officeEmergencyStop', false);
  const [officeContext, setOfficeContext] = useStore('officeContext', {});
  const ctx = { ...DEFAULT_CONTEXT, ...(officeContext || {}) };
  const [savedTriggers, setSavedTriggers] = useStore('officeTriggers', []);
  const triggers = effectiveTriggers(savedTriggers);
  const [auditLog] = useStore('officeAuditLog', []);
  const [autonomy, setAutonomy] = useStore('officeAutonomy', {});
  const [appStages, setAppStages] = useStore('officeAppStages', {});
  const [taskText, setTaskText] = useState('');
  const [taskManager, setTaskManager] = useState('');
  const [voices, setVoices] = useState([]);
  const managers = effectiveManagers(custom);
  useEffect(() => {
    const load = () => setVoices(window.speechSynthesis?.getVoices() || []);
    load();
    window.speechSynthesis?.addEventListener?.('voiceschanged', load);
    return () => window.speechSynthesis?.removeEventListener?.('voiceschanged', load);
  }, []);
  const update = (id, patch) => setCustom(managers.map(m => (m.id === id ? { ...m, ...patch } : m)));
  const photo = (id, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => update(id, { photo: String(reader.result) });
    reader.readAsDataURL(file);
  };
  return (
    <div className="space-y-3">
      <header className="card flex items-center gap-3 p-4">
        <Link to="/office" className="text-xl">→</Link>
        <div className="flex-1">
          <h1 className="text-lg font-extrabold">{L('Manager administration', 'إدارة المديرين')}</h1>
          <p className="text-sm opacity-70">{L('Names, pictures, instructions and voices — saved and synced.', 'الأسماء والصور والتعليمات والأصوات — تتحفظ وتتزامن.')}</p>
        </div>
        <button className="btn-primary" onClick={() => setCustom([...managers, newManager()])}>＋ {L('Manager', 'مدير')}</button>
      </header>
      <section className="card space-y-3 p-4">
        <h2 className="font-extrabold">{L('Company context files', 'ملفات سياق الشركة')}</h2>
        <p className="text-sm opacity-70">{L('Profile, projects and rules — injected into every meeting. Unknown stays unknown.', 'الملف والمشاريع والقواعد — تدخل كل اجتماع. غير المعروف يبقى غير معروف.')}</p>
        {[['profile', L('Profile', 'الملف الشخصي')], ['projects', L('Projects', 'المشاريع')], ['rules', L('Rules', 'القواعد')]].map(([key, label]) => (
          <label key={key} className="block text-sm font-bold">{label} ({key}.md)
            <textarea className="input mt-1 w-full" rows={3} value={ctx[key] || ''}
              onChange={(e) => setOfficeContext({ ...ctx, [key]: e.target.value })} />
          </label>
        ))}
        <h3 className="font-extrabold">{L('Automation triggers', 'محفزات الأتمتة')}</h3>
        {triggers.map(t => (
          <div key={t.id} className="flex items-center gap-2 text-sm">
            <button className="btn-ghost" onClick={() => setSavedTriggers(triggers.map(x => x.id === t.id ? { ...x, on: !x.on } : x))}>{t.on ? '✅' : '⏸️'}</button>
            <span><b>{t.ar}</b> ← {t.action}</span>
          </div>
        ))}
        <p className="text-xs opacity-70">{L('Webhook: POST /office/webhook with office secret; dedupe key per event, execution log in Firestore.', 'Webhook: POST على /office/webhook بكلمة سر المكتب؛ مفتاح منع تكرار لكل حدث وسجل تنفيذ في Firestore.')}</p>
        <h3 className="font-extrabold">{L('Agent governance', 'حوكمة الوكلاء')}</h3>
        <p className="text-xs font-bold">{L('Hard floors — human only, always', 'حدود صلبة — بشرية دايماً')}</p>
        {HARD_FLOORS.map(f => <p key={f} className="text-sm">⛔ {f}</p>)}
        {managers.filter(m => m.active !== false).map(m => (
          <div key={m.id} className="flex items-center gap-2 text-sm">
            <span className="flex-1">{m.emoji} {m.name}</span>
            <select className="input" value={autonomy[m.id] || 'ask'} onChange={e => setAutonomy({ ...autonomy, [m.id]: e.target.value })}>
              {AUTONOMY_TIERS.map(t => <option key={t.id} value={t.id}>{t.ar}</option>)}
            </select>
          </div>
        ))}
        <p className="text-xs font-bold">{L('Audit log', 'سجل التدقيق')} ({auditLog.length})</p>
        {auditLog.slice(-10).reverse().map(a => <p key={a.id} className="text-xs opacity-80">{a.at?.slice(0, 16)} · {a.by} · {a.action} · {a.decision} · {a.reason}</p>)}
        <h3 className="font-extrabold">{L('Business stages per app', 'مراحل البيزنس لكل تطبيق')}</h3>
        {managers.filter(m => m.active !== false).map(m => {
          const stage = appStages[m.id] ?? DEFAULT_APP_STAGES[m.id] ?? 0;
          return (
            <div key={m.id} className="text-sm">
              <div className="flex items-center gap-2"><span className="flex-1">{m.emoji} {m.name}</span><b>{BUSINESS_STAGES[stage]}</b>
                <button className="btn-ghost" onClick={() => setAppStages({ ...appStages, [m.id]: Math.min(5, stage + 1) })}>⬆️</button>
                <button className="btn-ghost" onClick={() => setAppStages({ ...appStages, [m.id]: Math.max(0, stage - 1) })}>⬇️</button>
              </div>
              <div className="flex gap-1">{BUSINESS_STAGES.map((s2, i) => <span key={s2} className="flex-1 text-center text-[10px] rounded px-1 py-0.5" style={{ background: i <= stage ? '#0d9488' : '#e5e7eb', color: i <= stage ? '#fff' : '#374151' }}>{s2}</span>)}</div>
            </div>
          );
        })}
        <h3 className="font-extrabold">{L('Agent maturity ladder', 'سلّم نضج الوكلاء')}</h3>
        <div className="flex gap-1">{MATURITY_LADDER.map((s2, i) => <span key={s2} className="flex-1 text-center text-[10px] rounded px-1 py-1" style={{ background: i <= CURRENT_MATURITY ? '#0d9488' : '#e5e7eb', color: i <= CURRENT_MATURITY ? '#fff' : '#374151' }}>{i + 1}. {s2}</span>)}</div>
        <p className="text-xs opacity-70">{L('We are at governance and audit; the agent software factory is next.', 'إحنا عند الحوكمة والتدقيق؛ مصنع البرمجيات الوكيل هو اللي جاي.')}</p>
        <h3 className="font-extrabold">{L('Specialist roles', 'الأدوار المتخصصة')}</h3>
        {SPECIALISTS.map(sp => <p key={sp.id} className="text-sm"><b>{sp.ar}:</b> {sp.role}</p>)}
      </section>
      {managers.map(m => (
        <section key={m.id} className="card space-y-3 p-4">
          <div className="flex items-center gap-3">
            {m.photo
              ? <img src={m.photo} alt="" className="h-14 w-14 rounded-full object-cover" />
              : <div className="flex h-14 w-14 items-center justify-center rounded-full text-2xl" style={{ background: m.color }}>{m.emoji}</div>}
            <div className="flex-1">
              <p className="font-extrabold">{m.ar}</p>
              <p className="text-sm opacity-70">{m.name}</p>
            </div>
            <label className="flex items-center gap-1 text-sm">
              <input type="checkbox" checked={m.enabled !== false} onChange={(e) => update(m.id, { enabled: e.target.checked })} />
              {L('Active', 'نشط')}
            </label>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input className="input" value={m.ar} onChange={(e) => update(m.id, { ar: e.target.value })} placeholder={L('Arabic name', 'الاسم بالعربي')} />
            <input className="input" value={m.name} onChange={(e) => update(m.id, { name: e.target.value })} placeholder="English name" />
          </div>
          <textarea className="input w-full" rows={3} value={m.role || ''} onChange={(e) => update(m.id, { role: e.target.value })}
            placeholder={L('Role and instructions…', 'المنصب والتعليمات…')} />
          <label className="text-sm font-bold">📚 {L('Knowledge library', 'مكتبة المعرفة')} {m.knowledge ? '✅' : ''}</label>
          <textarea className="input w-full" rows={3} value={m.knowledge || ''} onChange={(e) => update(m.id, { knowledge: e.target.value })}
            placeholder={L('Sources and experience this manager must stay inside…', 'المصادر والخبرة اللي المدير يلتزم بيها…')} />
          <div className="flex flex-wrap items-center gap-2">
            <label className="btn-ghost cursor-pointer">🖼️ {L('Picture', 'صورة')}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => photo(m.id, e.target.files?.[0])} />
            </label>
            {m.photo && <button className="btn-ghost" onClick={() => update(m.id, { photo: '' })}>✕</button>}
            {EMOJIS.map(e => (
              <button key={e} className="text-xl" style={m.emoji === e ? { outline: '2px solid #0f766e', borderRadius: 8 } : undefined}
                onClick={() => update(m.id, { emoji: e })}>{e}</button>
            ))}
            {COLORS.map(c => (
              <button key={c} className="h-7 w-7 rounded-full" style={{ background: c, outline: m.color === c ? '3px solid #111' : 'none' }}
                onClick={() => update(m.id, { color: c })} />
            ))}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold">🎙️ {L('Voice type', 'نوع الصوت')}</label>
            <div className="flex gap-2">
              <select className="input flex-1" value={m.voiceName || ''} onChange={(e) => update(m.id, { voiceName: e.target.value })}>
                <option value="">{L('Device default Arabic voice', 'صوت الجهاز الافتراضي')}</option>
                {voices.map(v => <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>)}
              </select>
              <button className="btn-ghost" onClick={() => speakAs(m, `أهلاً دكتور قصي، أنا ${m.ar}`)}>▶️ {L('Test', 'تجربة')}</button>
            </div>
            <label className="block text-sm">{L('Pitch', 'درجة الصوت')}: {Number(m.pitch ?? 1).toFixed(1)}
              <input type="range" min="0.5" max="1.8" step="0.1" className="w-full" value={m.pitch ?? 1}
                onChange={(e) => update(m.id, { pitch: Number(e.target.value) })} />
            </label>
            <label className="block text-sm">{L('Speed', 'السرعة')}: {Number(m.rate ?? 1).toFixed(1)}
              <input type="range" min="0.6" max="1.6" step="0.1" className="w-full" value={m.rate ?? 1}
                onChange={(e) => update(m.id, { rate: Number(e.target.value) })} />
            </label>
          </div>
          <button className="text-sm font-bold text-red-600" onClick={() => setCustom(managers.filter(x => x.id !== m.id))}>
            🗑️ {L('Delete manager', 'حذف المدير')}
          </button>
        </section>
      ))}
      <section className="card space-y-3 p-4">
        <h2 className="font-extrabold">🗂️ {L('Delegated task queue', 'قائمة المهام الموزعة')}</h2>
        <div className="flex gap-2">
          <input className="input flex-1" value={taskText} onChange={(e) => setTaskText(e.target.value)}
            placeholder={L('New task…', 'مهمة جديدة…')} />
          <select className="input" value={taskManager || managers[0]?.id || ''} onChange={(e) => setTaskManager(e.target.value)}>
            {managers.map(m => <option key={m.id} value={m.id}>{m.ar}</option>)}
          </select>
          <button className="btn-primary" onClick={() => { if (!taskText.trim()) return;
            setTasks([...(tasks || []), newTask(taskText, taskManager || managers[0]?.id)]); setTaskText(''); }}>＋</button>
        </div>
        {(tasks || []).map(t => (
          <div key={t.id} className="flex items-center gap-2 text-sm">
            <button className="rounded-full bg-black/5 px-2 py-1 text-xs font-bold"
              onClick={() => setTasks(tasks.map(x => x.id === t.id ? cycleStatus(x) : x))}>
              {TASK_STATUS_AR[t.status] || t.status}</button>
            <span className="flex-1">{t.text} — <b>{managers.find(m => m.id === t.managerId)?.ar || t.managerId}</b></span>
            <button className="text-red-600" onClick={() => setTasks(tasks.filter(x => x.id !== t.id))}>🗑️</button>
          </div>
        ))}
        {!(tasks || []).length && <p className="text-sm opacity-60">{L('No tasks yet.', 'لا مهام بعد.')}</p>}
        <p className="text-xs opacity-60">🛡️ {L('Quality reviewer checks manager output before it reaches you.', 'رقيب الجودة يراجع مخرجات المديرين قبل ما توصلك.')}</p>
      </section>
      <button className="w-full rounded-2xl p-3 font-extrabold text-white" style={{ background: emergencyStop ? '#15803d' : '#b91c1c' }}
        onClick={() => setEmergencyStop(!emergencyStop)}>
        {emergencyStop ? L('▶️ Resume the team', '▶️ شغّل الفريق') : L('🛑 Emergency stop — whole team', '🛑 إيقاف طارئ — الفريق كله')}
      </button>
      <button className="btn-ghost w-full" onClick={() => setCustom([])}>↩️ {L('Restore default managers', 'استعادة المديرين الافتراضيين')}</button>
    </div>
  );
}
