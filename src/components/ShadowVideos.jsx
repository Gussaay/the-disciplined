// Shadow videos: the library list on the English page. Each video has
// a level (A1–C2) and a timed transcript; tapping one opens its full
// page (player + details + transcript + practice). Add your own exactly
// like Shadowly: paste the YouTube link, paste the video's subtitles as
// an SRT (download them from a subtitle site such as DownSub), pick the
// level. The built-in shelf is live database content when published
// (content/shadowVideos) with the bundled list as the offline fallback;
// user videos and all scores live in synced store keys.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Play, Plus, Trash2 } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Field, Section, Segmented, useToast } from './ui';
import { shadowPassedCount } from '../lib/shadow';
import { mergeCues, parseSrt, youtubeId } from '../lib/srt';
import { BUILT_IN_VIDEOS } from '../data/shadowLibrary';
import { asArray, useContent } from '../lib/content';
import { uid } from '../lib/dates';

const EMPTY_OBJ = {};
const EMPTY_ARR = [];
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export default function ShadowVideos() {
  const { L } = useLang();
  const navigate = useNavigate();
  const toast = useToast();
  const [videos, setVideos] = useStore('shadowVideos', EMPTY_ARR);
  const [book] = useStore('shadowScores', EMPTY_OBJ);
  const [filter, setFilter] = useState('all');
  const [adding, setAdding] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [form, setForm] = useState({ title: '', link: '', level: 'B2', srt: '' });
  const [formErr, setFormErr] = useState('');

  const remote = useContent('shadowVideos', null);
  const builtins = remote?.videos ? asArray(remote.videos).map((v) => ({ ...v, builtin: true, cues: asArray(v.cues) })) : BUILT_IN_VIDEOS;
  const library = [...builtins, ...(Array.isArray(videos) ? videos : EMPTY_ARR)];
  const shown = library.filter((v) => filter === 'all' || v.level === filter);

  const add = () => {
    const yt = youtubeId(form.link);
    if (!yt) { setFormErr(L('That link does not look like a YouTube video.', 'هذا الرابط لا يبدو رابط فيديو يوتيوب.')); return; }
    const cues = mergeCues(parseSrt(form.srt));
    if (!cues.length) { setFormErr(L('No subtitles found in the pasted text — paste the full SRT file content.', 'لا توجد ترجمة في النص الملصوق — الصق محتوى ملف SRT كاملاً.')); return; }
    const video = { id: uid(), youtubeId: yt, title: form.title.trim() || L('Untitled video', 'فيديو بلا عنوان'), level: form.level, cues, addedAt: Date.now() };
    setVideos([video, ...videos]);
    setForm({ title: '', link: '', level: 'B2', srt: '' });
    setFormErr('');
    setAdding(false);
    toast(L(`Added — ${cues.length} cues to shadow`, `أُضيف — ${cues.length} مقطعاً للمحاكاة`));
    navigate(`/english/video/${video.id}`);
  };

  const remove = (v) => {
    setVideos(videos.filter((x) => x.id !== v.id));
    setConfirmDelete(null);
  };

  return (
    <Section title={L('Shadow videos', 'فيديوهات المحاكاة')}>
      <div className="flex flex-wrap items-center gap-1.5">
        {['all', ...LEVELS].map((lv) => (
          <button
            key={lv}
            onClick={() => setFilter(lv)}
            className={`rounded-full px-3 py-1.5 text-sm font-bold ${filter === lv ? 'text-white' : 'bg-brand-900/5 dark:bg-white/10'}`}
            style={filter === lv ? { background: '#4B5FC4' } : undefined}
          >
            {lv === 'all' ? L('All levels', 'كل المستويات') : lv}
          </button>
        ))}
        <button onClick={() => setAdding((a) => !a)} className="ms-auto flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-extrabold text-white" style={{ background: '#4B5FC4' }}>
          <Plus size={15} /> {L('Add video', 'أضف فيديو')}
        </button>
      </div>

      {adding && (
        <div className="card mt-3 space-y-3">
          <p className="text-sm leading-relaxed">
            {L('Paste the YouTube link, download the video subtitles as an SRT file (for example from DownSub), paste the SRT content here, and pick the level.', 'الصق رابط يوتيوب، حمّل ترجمة الفيديو كملف SRT (من موقع مثل DownSub)، الصق محتوى الملف هنا، واختر المستوى.')}
          </p>
          <Field label={L('Title', 'العنوان')}>
            <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder={L('e.g. BBC News report', 'مثال: تقرير بي بي سي')} />
          </Field>
          <Field label={L('YouTube link', 'رابط يوتيوب')}>
            <input className="input" dir="ltr" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} placeholder="https://www.youtube.com/watch?v=…" />
          </Field>
          <Field label={L('Level', 'المستوى')}>
            <Segmented value={form.level} onChange={(level) => setForm({ ...form, level })} options={LEVELS.map((lv) => ({ value: lv, label: lv }))} />
          </Field>
          <Field label={L('Subtitles (SRT)', 'الترجمة (SRT)')}>
            <textarea className="input min-h-28" dir="ltr" value={form.srt} onChange={(e) => setForm({ ...form, srt: e.target.value })} placeholder={'1\n00:00:01,000 --> 00:00:04,000\nFirst line of subtitles…'} />
          </Field>
          {formErr && <p className="text-sm font-bold text-red-600">{formErr}</p>}
          <button onClick={add} className="btn-primary w-full">{L('Add to my library', 'أضف إلى مكتبتي')}</button>
        </div>
      )}

      {shown.length === 0 && !adding && (
        <div className="card mt-3 space-y-2 text-center">
          <p className="text-4xl">🎬</p>
          <p className="font-extrabold">{L('No shadow videos at this level yet', 'لا توجد فيديوهات محاكاة في هذا المستوى بعد')}</p>
          <p className="muted text-sm leading-relaxed">{L('Add any YouTube video with its SRT subtitles and shadow it line by line, scored like the lessons — on every device you sign in on.', 'أضف أي فيديو يوتيوب مع ترجمته SRT وحاكِه سطراً سطراً بتقييم مثل الدروس — على كل جهاز تسجّل فيه.')}</p>
        </div>
      )}

      <div className="mt-3 space-y-2">
        {shown.map((v) => {
          const passed = shadowPassedCount(book, v.id, v.cues.length);
          return (
            <div key={v.id} className="card flex items-center gap-3">
              <img
                src={`https://i.ytimg.com/vi/${v.youtubeId}/mqdefault.jpg`}
                alt=""
                className="h-14 w-24 shrink-0 rounded-lg object-cover"
                loading="lazy"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-extrabold">{v.title}</p>
                <p className="muted tabular text-sm">
                  <span className="font-bold" style={{ color: '#4B5FC4' }}>{v.level}</span>
                  {v.builtin && <> · {L('Built-in', 'جاهز')}</>}
                  {' · '}{L(`${v.cues.length} cues`, `${v.cues.length} مقطعاً`)}
                  {passed > 0 && <> · {L(`${passed} passed`, `ناجحة ${passed}`)}</>}
                </p>
                {passed > 0 && (
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-brand-900/10 dark:bg-white/10">
                    <div className="h-full rounded-full" style={{ width: `${(passed / v.cues.length) * 100}%`, background: '#2F7D4F' }} />
                  </div>
                )}
              </div>
              {!v.builtin && (confirmDelete === v.id ? (
                <button onClick={() => remove(v)} className="shrink-0 rounded-full bg-red-600 px-3 py-1.5 text-sm font-extrabold text-white">
                  {L('Delete?', 'حذف؟')}
                </button>
              ) : (
                <button onClick={() => setConfirmDelete(v.id)} className="muted flex h-9 w-9 shrink-0 items-center justify-center" aria-label={L('Delete video', 'حذف الفيديو')}>
                  <Trash2 size={16} />
                </button>
              ))}
              <button
                onClick={() => navigate(`/english/video/${v.id}`)}
                className="flex shrink-0 items-center gap-1 rounded-full px-3.5 py-2 text-sm font-extrabold text-white"
                style={{ background: '#4B5FC4' }}
              >
                <Play size={15} /> {L('Open', 'افتح')}
                <ChevronLeft size={14} className="flip-rtl" />
              </button>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
