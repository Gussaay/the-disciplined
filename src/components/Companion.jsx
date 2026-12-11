// Companion capture card: think out loud, the router remembers,
// answers from your notes, or proposes a task for your approval.
import { useRef, useState } from 'react';
import { Check, Mic, Send, Square, X } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { aiAvailable, askAI, transcribe } from '../lib/ai';
import { recordingSupported, startRecording } from '../lib/voice';
import { applyTasks } from '../lib/quickAdd';
import { companionEntry, companionPrompt, readCompanion } from '../lib/companion';
import { dayKey } from '../lib/dates';

const EMPTY = [];
const ICON = { remember: '🧠', ask: '💬', do: '⚙️' };

export default function Companion() {
  const { L, lang } = useLang();
  const [log, setLog] = useStore('companionLog', EMPTY);
  const [tasks, setTasks] = useStore('tasks', EMPTY);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [recording, setRecording] = useState(false);
  const [err, setErr] = useState('');
  const recRef = useRef(null);

  const memories = (log || []).filter((e) => e.intent === 'remember');
  const pending = (log || []).filter((e) => e.status === 'needs-approval');

  const submit = async (value) => {
    const thought = (value ?? text).trim();
    if (!thought || busy) return;
    setBusy(true);
    setErr('');
    try {
      const json = await askAI({ ...companionPrompt(thought, memories, lang), json: true });
      const routed = readCompanion(json);
      if (!routed) throw new Error(L('Could not route that thought.', 'تعذّر تصنيف الفكرة.'));
      setLog((cur) => [...(cur || []), companionEntry(thought, routed)].slice(-200));
      setText('');
    } catch (e) {
      setErr(e?.message || L('Something went wrong.', 'حدث خطأ.'));
    } finally {
      setBusy(false);
    }
  };

  const toggleMic = async () => {
    if (recording) {
      const rec = recRef.current;
      recRef.current = null;
      setRecording(false);
      setBusy(true);
      try {
        const heard = await transcribe(await rec.stop(), lang === 'ar' ? 'ar' : 'en');
        setBusy(false);
        if (heard) submit(heard);
      } catch {
        setBusy(false);
        setErr(L('Could not hear that.', 'تعذّر سماع ذلك.'));
      }
    } else {
      try {
        recRef.current = await startRecording();
        setRecording(true);
      } catch {
        setErr(L('Microphone is not available.', 'الميكروفون غير متاح.'));
      }
    }
  };

  const approve = (entry) => {
    const { tasks: next } = applyTasks(
      [{ kind: 'task', title: entry.taskTitle || entry.title || entry.text }],
      { tasks, today: dayKey() },
    );
    setTasks(next);
    setLog((cur) => (cur || []).map((e) => (e.id === entry.id ? { ...e, status: 'approved' } : e)));
  };
  const reject = (entry) =>
    setLog((cur) => (cur || []).map((e) => (e.id === entry.id ? { ...e, status: 'rejected' } : e)));

  if (!aiAvailable()) return null;

  return (
    <div className="card">
      <p className="font-extrabold">{L('Companion capture', 'رفيقك — التقط فكرة')}</p>
      <p className="muted mt-1 text-sm">
        {L('Think out loud: it remembers, answers from your notes, or proposes a task — nothing runs without your approval.',
           'فكّر بصوت عالٍ: يتذكّر، أو يجيب من ملاحظاتك، أو يقترح مهمة — ولا شيء يُنفَّذ دون موافقتك.')}
      </p>
      <div className="mt-3 flex items-center gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder={L('Say or type a thought…', 'قل أو اكتب فكرة…')}
          className="min-w-0 flex-1 rounded-full border border-slate-300 px-4 py-2.5 text-sm"
        />
        {recordingSupported() && (
          <button onClick={toggleMic} aria-label="Record thought"
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white ${recording ? 'animate-pulse bg-red-600' : 'bg-slate-700'}`}>
            {recording ? <Square size={17} /> : <Mic size={18} />}
          </button>
        )}
        <button onClick={() => submit()} disabled={busy || !text.trim()} aria-label="Send thought"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-700 text-white disabled:opacity-40">
          <Send size={17} />
        </button>
      </div>
      {busy && <p className="mt-2 text-sm text-slate-500">{L('Routing…', 'جارٍ التصنيف…')}</p>}
      {err && <p className="mt-2 text-sm text-red-600">{err}</p>}

      {pending.map((e) => (
        <div key={e.id} className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-sm">
          <p>⚙️ <span className="font-bold">{e.taskTitle || e.title}</span></p>
          <p className="text-slate-500">{L('Proposed from your thought — approve to add it as a task.', 'مقترحة من فكرتك — وافق لإضافتها كمهمة.')}</p>
          <div className="mt-2 flex gap-2">
            <button onClick={() => approve(e)} className="flex items-center gap-1 rounded-full bg-teal-700 px-3 py-1.5 font-semibold text-white">
              <Check size={14} /> {L('Approve', 'موافقة')}
            </button>
            <button onClick={() => reject(e)} className="flex items-center gap-1 rounded-full border border-slate-300 px-3 py-1.5 font-semibold">
              <X size={14} /> {L('Reject', 'رفض')}
            </button>
          </div>
        </div>
      ))}

      {(log || []).slice(-3).reverse().map((e) => (
        <div key={e.id} className="mt-2 rounded-xl bg-slate-50 px-3 py-2 text-sm">
          <p>{ICON[e.intent]} <span className="font-semibold">{e.title || e.text}</span></p>
          {e.answer && <p className="text-slate-600">{e.answer}</p>}
          <p className="text-xs text-slate-400">{new Date(e.at).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}
