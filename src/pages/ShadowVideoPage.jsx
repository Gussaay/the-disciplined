// One shadow video, full page: the player in a clear card, the video's
// details, the full transcript (tap any line to practise from it), and
// the practice card. Navigation is simple: Start Shadowing begins at
// the first line, the arrows move line by line, and passing a line
// moves on by itself — the flow learners know, in this app's design.
import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Check, ExternalLink, Play } from 'lucide-react';
import { Page, Section } from '../components/ui';
import ShadowPractice from '../components/ShadowPractice';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { BUILT_IN_VIDEOS } from '../data/shadowLibrary';
import { asArray, useContent } from '../lib/content';
import { shadowPassedCount } from '../lib/shadow';
import { openUrl } from '../lib/native';

const EMPTY_OBJ = {};
const EMPTY_ARR = [];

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

const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export default function ShadowVideoPage() {
  const { key } = useParams();
  const { L } = useLang();
  const remote = useContent('shadowVideos', null);
  const [userVideos] = useStore('shadowVideos', EMPTY_ARR);
  const [book] = useStore('shadowScores', EMPTY_OBJ);
  const [index, setIndex] = useState(0);
  const [playerReady, setPlayerReady] = useState(false);
  const [playerFailed, setPlayerFailed] = useState(false);
  const mountRef = useRef(null);
  const playerRef = useRef(null);
  const clampRef = useRef(null);
  const practiceRef = useRef(null);

  const shelf = remote ? asArray(remote.videos).map((v) => ({ ...v, builtin: true })) : BUILT_IN_VIDEOS;
  const all = [...shelf, ...(Array.isArray(userVideos) ? userVideos : [])];
  const video = all.find((v) => v.id === key || v.youtubeId === key);
  const cues = video?.cues || EMPTY_ARR;
  const passed = video ? shadowPassedCount(book, video.id, cues.length) : 0;

  useEffect(() => {
    if (!video) return undefined;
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
  }, [video?.id]);

  const playCue = (i, rate = 1) => {
    const p = playerRef.current;
    const c = cues[i];
    if (!p?.seekTo || !c) return;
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

  const jumpTo = (i) => {
    setIndex(i);
    practiceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => playCue(i), 350);
  };

  if (!video) {
    return (
      <Page title={L('Shadow video', 'فيديو المحاكاة')} back="/english" goal="english">
        <div className="px-4 pt-6">
          <div className="card text-center">
            <p className="font-extrabold">{L('This video is not in the library.', 'هذا الفيديو غير موجود في المكتبة.')}</p>
            <p className="muted mt-1 text-sm">{L('It may have been removed. Pick another one from the English page.', 'ربما حُذف. اختر فيديو آخر من صفحة الإنجليزية.')}</p>
          </div>
        </div>
      </Page>
    );
  }

  return (
    <Page title={L('Shadow video', 'فيديو المحاكاة')} back="/english" goal="english">
      <div className="space-y-4 px-4 pt-4">
        <div className="card overflow-hidden p-0">
          <div className="relative aspect-video w-full bg-black">
            <div ref={mountRef} className="absolute inset-0 h-full w-full" />
            {!playerReady && !playerFailed && (
              <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white/70">
                {L('Loading the video…', 'جارٍ تحميل الفيديو…')}
              </div>
            )}
          </div>
          {playerFailed && (
            <div className="p-3 text-center">
              <p className="text-sm font-bold">{L('The player could not load here.', 'تعذّر تحميل المشغّل هنا.')}</p>
              <button onClick={() => openUrl(`https://www.youtube.com/watch?v=${video.youtubeId}`)} className="btn-soft mt-2">
                <ExternalLink size={15} /> {L('Open in YouTube', 'افتح في يوتيوب')}
              </button>
            </div>
          )}
        </div>

        <div className="card">
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-extrabold leading-snug" dir="ltr" lang="en">{video.title}</h2>
              <p className="muted mt-0.5 text-sm">{video.channel || 'YouTube'}</p>
            </div>
            <span className="chip shrink-0" style={{ background: '#4B5FC4', color: '#fff' }}>{video.level}</span>
          </div>
          <div className="mt-3 flex items-center gap-4 text-sm font-bold">
            <span className="muted">{L(`${cues.length} lines`, `${cues.length} سطراً`)}</span>
            <span style={{ color: '#2F7D4F' }}>{L(`${passed} passed`, `ناجحة ${passed}`)}</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-brand-900/10 dark:bg-white/10">
            <div className="h-full rounded-full transition-all" style={{ width: `${cues.length ? (passed / cues.length) * 100 : 0}%`, background: '#2F7D4F' }} />
          </div>
          <button onClick={() => jumpTo(passed < cues.length ? passed : 0)} className="btn-primary mt-4 w-full">
            <Play size={18} /> {passed > 0 && passed < cues.length ? L(`Continue shadowing · line ${passed + 1}`, `واصل المحاكاة · السطر ${passed + 1}`) : L('Start Shadowing', 'ابدأ المحاكاة')}
          </button>
        </div>

        <div ref={practiceRef} className="scroll-mt-20">
          <ShadowPractice
            items={cues.map((c) => ({ text: c.text }))}
            scoreKey={video.id}
            index={index}
            onIndex={setIndex}
            onPlay={playCue}
            autoPlay={playerReady}
          />
        </div>

        <Section title={L('Transcript · tap a line to practise it', 'النص · انقر أي سطر للتدرب عليه')}>
          <div className="card divide-y divide-black/5 p-0 dark:divide-white/5">
            {cues.map((c, i) => {
              const done = Boolean(book[video.id]?.[i]?.passed);
              const current = i === index;
              return (
                <button
                  key={i}
                  onClick={() => jumpTo(i)}
                  className={`flex w-full items-start gap-3 px-3.5 py-2.5 text-start ${current ? 'bg-brand-900/5 dark:bg-white/5' : ''}`}
                >
                  <span className="muted tabular w-10 shrink-0 pt-0.5 text-sm font-bold" dir="ltr">{mmss(c.start)}</span>
                  <span className="min-w-0 flex-1 leading-relaxed" dir="ltr" lang="en">{c.text}</span>
                  {done && <Check size={16} className="mt-1 shrink-0" style={{ color: '#2F7D4F' }} />}
                </button>
              );
            })}
          </div>
        </Section>
      </div>
    </Page>
  );
}
