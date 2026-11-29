// Shadow videos: the Shadowly content model inside the English page.
//
// A library of YouTube videos, each with a level (A1–C2) and a timed
// transcript. Add your own exactly like Shadowly: paste the YouTube link,
// paste the video's subtitles as an SRT (download them from a subtitle
// site such as DownSub), pick the level. The player clamps playback to
// one cue at a time (seek to the cue start, poll, hard-pause at its end),
// then the same mic scoring as the lesson studio takes over. The library
// and all scores live in synced store keys, so they follow the account
// across devices.
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, EyeOff, ExternalLink, Mic, Play, Plus, Square, Trash2, X } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Field, Section, Segmented, useToast } from './ui';
import { ShadowResult, useShadowScorer } from './ShadowStudio';
import { mergeShadowResult, shadowPassedCount } from '../lib/shadow';
import { mergeCues, parseSrt, youtubeId } from '../lib/srt';
import { BUILT_IN_VIDEOS } from '../data/shadowLibrary';
import { asArray, useContent } from '../lib/content';
import { uid } from '../lib/dates';
import { openUrl } from '../lib/native';

const EMPTY_OBJ = {};
const EMPTY_ARR = [];
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const SPEEDS = [1, 0.75, 0.5];

// The YouTube IFrame API, loaded once.
let ytApiPromise = null;
function loadYtApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev?.(); resolve(window.YT); };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.onerror = () => reject(new Error('api'));
    document.head.appendChild(tag);
    setTimeout(() => { if (!window.YT?.Player) reject(new Error('timeout')); }, 10000);
  });
  return ytApiPromise;
}

function VideoStudio({ video, onClose }) {
  const { L } = useLang();
  const [book, setBook] = useStore('shadowScores', EMPTY_OBJ);
  const [cueIdx, setCueIdx] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [blind, setBlind] = useState(false);
  const [fresh, setFresh] = useState({});
  const [playerReady, setPlayerReady] = useState(false);
  const [playerFailed, setPlayerFailed] = useState(false);
  const mountRef = useRef(null);
  const playerRef = useRef(null);
  const clampRef = useRef(null);
  const scorer = useShadowScorer();

  const cues = video.cues;
  const cue = cues[cueIdx];
  const result = fresh[cueIdx] || book[video.id]?.[cueIdx];
  const passedCount = cues.reduce((n, _c, i) => n + (book[video.id]?.[i]?.passed || fresh[i]?.passed ? 1 : 0), 0);

  useEffect(() => {
    let dead = false;
    loadYtApi()
      .then((YT) => {
        if (dead || !mountRef.current) return;
        playerRef.current = new YT.Player(mountRef.current, {
          videoId: video.youtubeId,
          playerVars: { rel: 0, modestbranding: 1, playsinline: 1 },
          events: { onReady: () => !dead && setPlayerReady(true) },
        });
      })
      .catch(() => !dead && setPlayerFailed(true));
    return () => {
      dead = true;
      clearInterval(clampRef.current);
      try { playerRef.current?.destroy?.(); } catch { /* already gone */ }
      playerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [video.id]);

  const playCue = (i = cueIdx, rate = speed) => {
    const p = playerRef.current;
    if (!p?.seekTo) return;
    const c = cues[i];
    clearInterval(clampRef.current);
    p.seekTo(c.start + 0.01, true);
    p.setPlaybackRate(rate);
    p.playVideo();
    clampRef.current = setInterval(() => {
      try {
        if (p.getCurrentTime() >= c.end - 0.03) {
          p.pauseVideo();
          clearInterval(clampRef.current);
        }
      } catch { clearInterval(clampRef.current); }
    }, 100);
  };

  // Like Shadowly, the video plays the current cue's section on its own:
  // whenever a cue becomes current — on open, on next/previous, and after
  // a pass advances — its slice plays automatically and stops at its end.
  useEffect(() => {
    if (!playerReady) return undefined;
    const t = setTimeout(() => playCue(cueIdx), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playerReady, cueIdx]);

  const go = (d) => {
    setCueIdx((i) => Math.min(cues.length - 1, Math.max(0, i + d)));
    scorer.setErr('');
  };

  const stop = async () => {
    // Speaker labels ("Feifei:", "Rob:") are stage directions, not speech:
    // they never count in the score.
    const target = cue.text.replace(/(^|\s)[A-Z][a-z]+:\s*/g, '$1');
    const r = await scorer.stopAndScore(target);
    if (!r) return;
    setFresh((m) => ({ ...m, [cueIdx]: r }));
    setBook(mergeShadowResult(book, video.id, cueIdx, r));
    if (r.passed && cueIdx < cues.length - 1) {
      setTimeout(() => { setCueIdx(cueIdx + 1); scorer.setErr(''); }, 1100);
    }
  };

  return (
    <div className="mt-3 rounded-xl bg-white p-3 dark:bg-[#12201F]">
      <div className="flex items-start justify-between gap-2">
        <p className="min-w-0 flex-1 font-extrabold">{video.title} <span className="muted text-sm font-normal">· {video.level}</span></p>
        <button onClick={onClose} className="muted flex h-8 w-8 shrink-0 items-center justify-center" aria-label={L('Close', 'إغلاق')}>
          <X size={17} />
        </button>
      </div>

      <div className="mt-2 overflow-hidden rounded-lg bg-black">
        {playerFailed ? (
          <div className="flex aspect-video flex-col items-center justify-center gap-2 p-4 text-center text-white">
            <p className="text-sm">{L('The video player could not load (connection?). You can still open it on YouTube.', 'تعذّر تحميل مشغّل الفيديو (الاتصال؟). يمكنك فتحه في يوتيوب.')}</p>
            <button onClick={() => openUrl(`https://www.youtube.com/watch?v=${video.youtubeId}`)} className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-black">
              <ExternalLink size={15} /> YouTube
            </button>
          </div>
        ) : (
          <div className="aspect-video w-full [&>iframe]:h-full [&>iframe]:w-full">
            <div ref={mountRef} />
          </div>
        )}
      </div>

      <p className="muted tabular mt-2 text-sm">
        {L(`Cue ${cueIdx + 1} of ${cues.length}`, `المقطع ${cueIdx + 1} من ${cues.length}`)}
        {passedCount > 0 && <> · {L(`${passedCount} passed`, `ناجحة ${passedCount}`)}</>}
      </p>

      <div className="mt-1.5 rounded-lg bg-brand-900/5 p-3 dark:bg-white/5">
        {result ? (
          <ShadowResult result={result} />
        ) : (
          <p className={`text-lg leading-relaxed ${blind ? 'select-none blur-sm' : ''}`} dir="ltr" lang="en">{cue.text}</p>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          onClick={() => playCue()}
          disabled={!playerReady}
          className="flex items-center gap-1.5 rounded-full bg-brand-900 px-3.5 py-2 text-sm font-bold text-white disabled:opacity-40 dark:bg-white dark:text-brand-900"
        >
          <Play size={16} /> {L('Play cue', 'شغّل المقطع')}
        </button>
        <button
          onClick={() => { const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]; setSpeed(next); }}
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

        {scorer.canRecord && (
          scorer.phase === 'recording' ? (
            <button onClick={stop} className="flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 text-sm font-extrabold text-white">
              <Square size={15} /> {L('Stop & score', 'أوقف وقيّم')}
            </button>
          ) : (
            <button
              onClick={scorer.record}
              disabled={scorer.phase === 'scoring'}
              className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold text-white disabled:opacity-50"
              style={{ background: '#0E9384' }}
            >
              <Mic size={16} /> {scorer.phase === 'scoring' ? L('Scoring…', 'جارٍ التقييم…') : L('Shadow it', 'حاكِ الآن')}
            </button>
          )
        )}

        <span className="ms-auto flex items-center gap-1">
          <button onClick={() => go(-1)} disabled={cueIdx === 0} className="muted flex h-9 w-9 items-center justify-center disabled:opacity-30" aria-label={L('Previous cue', 'المقطع السابق')}>
            <ChevronRight size={18} />
          </button>
          <button onClick={() => go(1)} disabled={cueIdx === cues.length - 1} className="muted flex h-9 w-9 items-center justify-center disabled:opacity-30" aria-label={L('Next cue', 'المقطع التالي')}>
            <ChevronLeft size={18} />
          </button>
        </span>
      </div>
      {scorer.phase === 'recording' && <p className="mt-2 text-sm font-bold text-red-600">{L('Recording… shadow the cue now, then tap Stop.', 'جارٍ التسجيل… حاكِ المقطع الآن ثم اضغط أوقف.')}</p>}
      {scorer.err && <p className="mt-2 text-sm font-bold text-red-600">{scorer.err}</p>}
      <p className="muted mt-2 text-xs">{L('Tip: tap a gold word in the result to hear it slowly.', 'تلميح: اضغط أي كلمة ذهبية في النتيجة لسماعها ببطء.')}</p>
    </div>
  );
}

export default function ShadowVideos() {
  const { L } = useLang();
  const toast = useToast();
  const [videos, setVideos] = useStore('shadowVideos', EMPTY_ARR);
  const [book] = useStore('shadowScores', EMPTY_OBJ);
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(null);
  const [adding, setAdding] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [form, setForm] = useState({ title: '', link: '', level: 'B2', srt: '' });
  const [formErr, setFormErr] = useState('');

  // The built-in shelf is live content (Realtime Database `content/
  // shadowVideos`), so it can grow without an app update; the bundled
  // list is the first-run/offline fallback.
  const remote = useContent('shadowVideos', null);
  const builtins = remote?.videos ? asArray(remote.videos).map((v) => ({ ...v, builtin: true, cues: asArray(v.cues) })) : BUILT_IN_VIDEOS;
  const library = [...builtins, ...videos];
  const shown = library.filter((v) => filter === 'all' || v.level === filter);
  const selected = library.find((v) => v.id === selectedId);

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
    setSelectedId(video.id);
    toast(L(`Added — ${cues.length} cues to shadow`, `أُضيف — ${cues.length} مقطعاً للمحاكاة`));
  };

  const remove = (v) => {
    setVideos(videos.filter((x) => x.id !== v.id));
    if (selectedId === v.id) setSelectedId(null);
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
            {L('Like Shadowly: paste the YouTube link, download the video subtitles as an SRT file (for example from DownSub), paste the SRT content here, and pick the level.', 'مثل Shadowly: الصق رابط يوتيوب، حمّل ترجمة الفيديو كملف SRT (من موقع مثل DownSub)، الصق محتوى الملف هنا، واختر المستوى.')}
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
          <p className="font-extrabold">{L('No shadow videos yet', 'لا توجد فيديوهات محاكاة بعد')}</p>
          <p className="muted text-sm leading-relaxed">{L('Add any YouTube video with its SRT subtitles and shadow it cue by cue, scored like the lessons — on every device you sign in on.', 'أضف أي فيديو يوتيوب مع ترجمته SRT وحاكِه مقطعاً مقطعاً بتقييم مثل الدروس — على كل جهاز تسجّل فيه.')}</p>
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
                onClick={() => setSelectedId(selectedId === v.id ? null : v.id)}
                className="flex shrink-0 items-center gap-1 rounded-full px-3.5 py-2 text-sm font-extrabold text-white"
                style={{ background: '#4B5FC4' }}
              >
                <Play size={15} /> {L('Shadow', 'حاكِ')}
              </button>
            </div>
          );
        })}
      </div>

      {selected && <VideoStudio video={selected} onClose={() => setSelectedId(null)} />}
    </Section>
  );
}
