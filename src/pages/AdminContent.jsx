// Content admin: the dashboard for the app's shared content.
//
// Content lives in the Realtime Database (`content/<key>`), not in the
// app bundle, so it can be updated from here — or pasted in as a JSON
// batch prepared elsewhere — with no app release. Only accounts listed
// under `admins/<uid>` may publish; the first admin claims the seat from
// this page while no admin exists (the database rules enforce both).
// Phase 1 manages the shadow-video library; lessons, gym and food
// content plug into the same screen as they move over.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Database, LogIn, Plus, ShieldCheck, Smartphone, Trash2, Upload } from 'lucide-react';
import { useLang } from '../i18n';
import { useAuth } from '../hooks/useAuth';
import { useStore } from '../hooks/useStore';
import { Field, Page, Section, Segmented, useToast } from '../components/ui';
import { asArray, claimAdmin, publishContent, useContent, useIsAdmin } from '../lib/content';
import { BUILT_IN_VIDEOS } from '../data/shadowLibrary';
import { mergeCues, parseSrt, youtubeId } from '../lib/srt';
import { uid } from '../lib/dates';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const NONE = {};

/** Every field of one device store, editable. Saving writes to the phone
 * and — because every store key syncs — straight on to Firebase. Nested
 * values are shown read-only so nothing in the store is hidden. */
function DeviceFields({ storeKey, title }) {
  const { L } = useLang();
  const [obj, setObj] = useStore(storeKey, NONE);
  const entries = Object.entries(obj || {});
  const set = (k, v) => setObj({ ...(obj || {}), [k]: v });
  return (
    <div className="card space-y-3">
      <p className="flex items-center gap-2 font-extrabold"><Smartphone size={17} /> {title}</p>
      {!entries.length && <p className="muted text-sm">{L('Nothing stored yet.', 'لا شيء محفوظاً بعد.')}</p>}
      {entries.map(([k, v]) => {
        if (typeof v === 'boolean') {
          return (
            <div key={k} className="flex items-center justify-between gap-3">
              <span className="text-sm font-bold" dir="ltr">{k}</span>
              <button className="btn-soft" onClick={() => set(k, !v)}>{v ? L('On', 'مفعّل') : L('Off', 'موقوف')}</button>
            </div>
          );
        }
        if (typeof v === 'number') {
          return (
            <Field key={k} label={k}>
              <input className="input" dir="ltr" type="number" value={v} onChange={(e) => set(k, e.target.value === '' ? 0 : Number(e.target.value))} />
            </Field>
          );
        }
        if (typeof v === 'string') {
          return (
            <Field key={k} label={k}>
              <input className="input" dir="ltr" type={/key/i.test(k) ? 'password' : 'text'} value={v} onChange={(e) => set(k, e.target.value)} />
            </Field>
          );
        }
        return (
          <div key={k}>
            <p className="text-sm font-bold" dir="ltr">{k}</p>
            <p className="muted break-all text-xs" dir="ltr">{JSON.stringify(v)}</p>
          </div>
        );
      })}
    </div>
  );
}

const validVideo = (v) => v && typeof v.youtubeId === 'string' && v.youtubeId.length === 11
  && Array.isArray(v.cues) && v.cues.length > 0
  && v.cues.every((c) => Number.isFinite(c.start) && Number.isFinite(c.end) && typeof c.text === 'string');

export default function AdminContent() {
  const { L } = useLang();
  const toast = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();
  const admin = useIsAdmin(user?.uid);
  const remote = useContent('shadowVideos', null);
  const [list, setList] = useState(null);
  const [form, setForm] = useState({ title: '', link: '', level: 'B2', srt: '' });
  const [importText, setImportText] = useState('');
  const [showExport, setShowExport] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const current = list ?? (remote?.videos
    ? asArray(remote.videos).map((v) => ({ ...v, cues: asArray(v.cues) }))
    : BUILT_IN_VIDEOS.map((v) => ({ ...v })));

  const publish = async () => {
    setBusy(true);
    setErr('');
    try {
      await publishContent('shadowVideos', { videos: current, updatedAt: Date.now() });
      toast(L(`Published — ${current.length} videos are live for everyone`, `نُشر — ${current.length} فيديو متاح الآن للجميع`));
    } catch {
      setErr(L('Publish failed. Only an admin account can publish content.', 'فشل النشر. حساب المشرف فقط يستطيع نشر المحتوى.'));
    } finally {
      setBusy(false);
    }
  };

  const addOne = () => {
    const yt = youtubeId(form.link);
    if (!yt) { setErr(L('That link does not look like a YouTube video.', 'هذا الرابط لا يبدو رابط فيديو يوتيوب.')); return; }
    const cues = mergeCues(parseSrt(form.srt));
    if (!cues.length) { setErr(L('No subtitles found in the pasted SRT.', 'لا توجد ترجمة في ملف SRT الملصوق.')); return; }
    setList([{ id: uid(), youtubeId: yt, title: form.title.trim() || L('Untitled video', 'فيديو بلا عنوان'), level: form.level, cues }, ...current]);
    setForm({ title: '', link: '', level: 'B2', srt: '' });
    setErr('');
  };

  const importJson = () => {
    try {
      const data = JSON.parse(importText);
      const incoming = asArray(data?.videos ?? data).filter(validVideo);
      if (!incoming.length) throw new Error('empty');
      const byId = new Map(current.map((v) => [v.youtubeId, v]));
      for (const v of incoming) byId.set(v.youtubeId, { ...v, id: byId.get(v.youtubeId)?.id || v.id || uid(), cues: asArray(v.cues) });
      setList([...byId.values()]);
      setImportText('');
      toast(L(`Imported ${incoming.length} videos into the editor — publish to make them live`, `استُورد ${incoming.length} فيديو إلى المحرر — انشر ليصبحوا متاحين`));
    } catch {
      setErr(L('That JSON could not be read as a video batch.', 'تعذّرت قراءة هذا النص كدفعة فيديوهات.'));
    }
  };

  if (!user) {
    return (
      <Page goal="english" title={L('Content admin', 'إدارة المحتوى')}>
        <div className="card space-y-3">
          <p className="text-sm">{L('Sign in with the owner account to manage the shared content.', 'سجّل الدخول بحساب المالك لإدارة المحتوى المشترك.')}</p>
          <button className="btn-primary w-full" onClick={() => navigate('/signin')}>
            <LogIn size={18} /> {L('Sign in', 'تسجيل الدخول')}
          </button>
        </div>
      </Page>
    );
  }

  if (!admin) {
    return (
      <Page goal="english" title={L('Content admin', 'إدارة المحتوى')}>
        <div className="card space-y-3">
          <p className="flex items-center gap-2 font-extrabold"><ShieldCheck size={18} /> {L('Admin access', 'صلاحية المشرف')}</p>
          <p className="text-sm leading-relaxed">
            {L('Publishing content needs an admin account. If no admin exists yet, this account can claim the seat — the first claim wins, and after that only admins can add admins.', 'نشر المحتوى يحتاج حساب مشرف. إن لم يوجد مشرف بعد، يستطيع هذا الحساب أخذ المقعد — أول مطالبة تفوز، وبعدها المشرفون فقط يضيفون مشرفين.')}
          </p>
          <button
            className="btn-primary w-full"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                await claimAdmin(user.uid);
                toast(L('You are an admin now', 'أصبحت مشرفاً الآن'));
              } catch {
                setErr(L('Claim failed — an admin already exists. Ask them to add you.', 'فشلت المطالبة — يوجد مشرف بالفعل. اطلب منه إضافتك.'));
              } finally {
                setBusy(false);
              }
            }}
          >
            {L('Claim admin for this account', 'اجعل هذا الحساب مشرفاً')}
          </button>
          {err && <p className="text-sm font-bold text-red-600">{err}</p>}
        </div>
      </Page>
    );
  }

  return (
    <Page goal="english" title={L('Content admin', 'إدارة المحتوى')} subtitle={L('Shadow videos', 'فيديوهات المحاكاة')}>
      <Section title={L(`Library in the editor (${current.length})`, `المكتبة في المحرر (${current.length})`)}>
        <p className="muted text-sm leading-relaxed">
          {remote?.videos
            ? L('Showing the live published library. Edit below, then publish — every device gets the update with no app release.', 'هذه هي المكتبة المنشورة الحية. عدّل بالأسفل ثم انشر — كل الأجهزة تستلم التحديث دون إصدار جديد للتطبيق.')
            : L('Nothing is published yet: the editor starts from the list bundled in the app. Publish once to move the library into the database.', 'لا شيء منشوراً بعد: المحرر يبدأ من القائمة المدمجة في التطبيق. انشر مرة واحدة لنقل المكتبة إلى قاعدة البيانات.')}
        </p>
        <div className="mt-2 space-y-2">
          {current.map((v) => (
            <div key={v.id || v.youtubeId} className="card flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-extrabold">{v.title}</p>
                <p className="muted tabular text-sm"><span className="font-bold" style={{ color: '#4B5FC4' }}>{v.level}</span> · {v.cues.length} {L('cues', 'مقطعاً')} · {v.youtubeId}</p>
              </div>
              <button
                onClick={() => setList(current.filter((x) => (x.id || x.youtubeId) !== (v.id || v.youtubeId)))}
                className="muted flex h-9 w-9 shrink-0 items-center justify-center"
                aria-label={L('Remove from the library', 'إزالة من المكتبة')}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
        <button onClick={publish} disabled={busy} className="btn-primary mt-3 w-full">
          <Upload size={17} /> {busy ? L('Publishing…', 'جارٍ النشر…') : L('Publish the library', 'انشر المكتبة')}
        </button>
        <button
          onClick={async () => {
            setBusy(true);
            setErr('');
            try {
              await publishContent('shadowVideos', { videos: BUILT_IN_VIDEOS, updatedAt: Date.now() });
              setList(BUILT_IN_VIDEOS.map((v) => ({ ...v })));
              toast(L(`Built-in library uploaded — ${BUILT_IN_VIDEOS.length} videos are now in Firebase`, `رُفعت المكتبة المدمجة — ${BUILT_IN_VIDEOS.length} فيديو الآن في قاعدة البيانات`));
            } catch {
              setErr(L('Upload failed. Only an admin account can publish content.', 'فشل الرفع. حساب المشرف فقط يستطيع نشر المحتوى.'));
            } finally {
              setBusy(false);
            }
          }}
          disabled={busy}
          className="btn-soft mt-2 w-full"
        >
          <Database size={17} /> {L(`Upload the built-in library (${BUILT_IN_VIDEOS.length}) to Firebase`, `ارفع المكتبة المدمجة (${BUILT_IN_VIDEOS.length}) إلى قاعدة البيانات`)}
        </button>
        <p className="muted mt-2 text-sm leading-relaxed">
          {L('This pushes the videos bundled inside the app straight into the database. Once published, the app reads the library from the database — a later app update can drop the bundle entirely.', 'هذا يرفع الفيديوهات المدمجة داخل التطبيق مباشرة إلى قاعدة البيانات. بعد النشر يقرأ التطبيق المكتبة من قاعدة البيانات — وتحديث لاحق يستطيع حذف النسخة المدمجة نهائياً.')}
        </p>
        {err && <p className="mt-2 text-sm font-bold text-red-600">{err}</p>}
      </Section>

      <Section title={L('Add one video', 'أضف فيديو واحداً')}>
        <div className="card space-y-3">
          <Field label={L('Title', 'العنوان')}>
            <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </Field>
          <Field label={L('YouTube link', 'رابط يوتيوب')}>
            <input className="input" dir="ltr" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} placeholder="https://www.youtube.com/watch?v=…" />
          </Field>
          <Field label={L('Level', 'المستوى')}>
            <Segmented value={form.level} onChange={(level) => setForm({ ...form, level })} options={LEVELS.map((lv) => ({ value: lv, label: lv }))} />
          </Field>
          <Field label={L('Subtitles (SRT)', 'الترجمة (SRT)')}>
            <textarea className="input min-h-28" dir="ltr" value={form.srt} onChange={(e) => setForm({ ...form, srt: e.target.value })} />
          </Field>
          <button onClick={addOne} className="btn-soft w-full"><Plus size={16} /> {L('Add to the editor', 'أضف إلى المحرر')}</button>
        </div>
      </Section>

      <Section title={L('Devices', 'الأجهزة')}>
        <p className="muted text-sm leading-relaxed">
          {L('Every device setting in the app, fully editable here. Each change saves to the phone and syncs to Firebase at once — nothing is kept in app memory alone.', 'كل إعدادات الأجهزة في التطبيق، قابلة للتعديل الكامل هنا. كل تغيير يُحفظ في الهاتف ويُزامَن إلى قاعدة البيانات فوراً — لا شيء يبقى في ذاكرة التطبيق وحدها.')}
        </p>
        <div className="mt-2 space-y-3">
          <DeviceFields storeKey="device" title={L('Phone & app', 'الهاتف والتطبيق')} />
          <DeviceFields storeKey="watch" title={L('Paired watch', 'الساعة المرتبطة')} />
          <DeviceFields storeKey="watchSettings" title={L('Watch settings', 'إعدادات الساعة')} />
        </div>
      </Section>

      <Section title={L('Import / export a batch (JSON)', 'استيراد / تصدير دفعة (JSON)')}>
        <div className="card space-y-3">
          <p className="muted text-sm leading-relaxed">{L('Paste a batch prepared for you (for example by Musa) and import it — it merges by video, replacing duplicates. Then publish.', 'الصق دفعة مُعدّة لك (من موسى مثلاً) واستوردها — تندمج حسب الفيديو وتستبدل المكرر. ثم انشر.')}</p>
          <textarea className="input min-h-28" dir="ltr" value={importText} onChange={(e) => setImportText(e.target.value)} placeholder='{"videos": […]}' />
          <div className="flex gap-2">
            <button onClick={importJson} className="btn-soft flex-1">{L('Import into the editor', 'استيراد إلى المحرر')}</button>
            <button onClick={() => setShowExport((s) => !s)} className="btn-soft flex-1"><Database size={16} /> {L('Export the editor list', 'تصدير قائمة المحرر')}</button>
          </div>
          {showExport && <textarea className="input min-h-28" dir="ltr" readOnly value={JSON.stringify({ videos: current }, null, 2)} />}
        </div>
      </Section>
    </Page>
  );
}
