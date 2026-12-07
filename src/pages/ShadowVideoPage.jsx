// One shadow video, full page: a small title line above a centred
// player that stays on screen (sticky) while the practice card sits
// right under it — video and recording in one view. The full
// transcript is below; tap any line to practise from it. There is no
// Start button and no automatic jump: practice begins at the first
// line not yet passed, and the learner moves on with the arrows.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Check, ExternalLink } from 'lucide-react';
import { Page, Section } from '../components/ui';
import ShadowPractice from '../components/ShadowPractice';
import { SaveWordButton } from '../components/WordsBank';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { BUILT_IN_VIDEOS } from '../data/shadowLibrary';
import { asArray, useContent } from '../lib/content';
import { shadowPassedCount } from '../lib/shadow';
import { newWordsFromText } from '../lib/wordsBank';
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
  const [searchParams] = useSearchParams();
  const { L } = useLang();
  const remote = useContent('shadowVideos', null);
  const [userVideos] = useStore('shadowVideos', EMPTY_ARR);
  const [book] = useStore('shadowScores', EMPTY_OBJ);
  const [bank] = useStore('wordsBank', EMPTY_ARR);
  const [index, setIndex] = useState(0);
  const [playerReady, setPlayerReady] = useState(false);
  const [playerFailed, setPlayerFailed] = useState(false);
  const mountRef = useRef(null);
  const playerRef = useRef(null);
  const clampRef = useRef(null);
  const placedRef = useRef(false);

  const shelf = remote ? asArray(remote.videos).map((v) => ({ ...v, builtin: true })) : BUILT_IN_VIDEOS;
  const all = [...shelf, ...(Array.isArray(userVideos) ? userVideos : [])];
  const video = all.find((v) => v.id === key || v.youtubeId === key);
  const cues = video?.cues || EMPTY_ARR;
  const passed = video ? shadowPassedCount(book, video.id, cues.length) : 0;

  // The boundary watcher below always works from the current line.
  const indexRef = useRef(0);
  indexRef.current = index;
  const cuesRef = useRef(cues);
  cuesRef.current = cues;

  // Open at the first line not yet passed — no Start button to press.
  // A ?cue= link (from the difficult-lines list) opens at that line.
  useEffect(() => {
    if (!video || placedRef.current) return;
    placedRef.current = true;
    const wanted = Number(searchParams.get('cue'));
    if (Number.isInteger(wanted) && wanted >= 0 && wanted < cues.length) {
      setIndex(wanted);
      return;
    }
    const first = cues.findIndex((_, i) => !book[video.id]?.[i]?.passed);
    setIndex(first === -1 ? 0 : first);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [video?.id]);

  useEffect(() => {
    if (!video) return undefined;
    let dead = false;
    loadYtApi()
      .then((YT) => {
        if (dead || !mountRef.current) return;
        playerRef.current = new YT.Player(mountRef.current, {
          videoId: video.youtubeId,
          width: '100%',
          height: '100%',
          playerVars: { rel: 0, modestbranding: 1, playsinline: 1 },
          events: {
            onReady: () => !dead && setPlayerReady(true),
            // However playback starts — the Listen button or a tap on
            // the video itself — it belongs to the current line: a
            // playhead outside the line's section is pulled back to
            // the line's start.
            onStateChange: (e) => {
              if (e.data !== YT.PlayerState.PLAYING) return;
              const p = playerRef.current;
              const c = cuesRef.current[indexRef.current];
              if (!p?.getCurrentTime || !c) return;
              try {
                const t = p.getCurrentTime();
                if (t < c.start - 0.25 || t >= c.end) p.seekTo(c.start + 0.01, true);
              } catch { /* the watcher still guards the end */ }
            },
          },
        });
        // The boundary watcher: while anything is playing, the video
        // stops at the current line's end — even when the play button
        // inside the video was tapped, which no button of ours sees.
        clampRef.current = setInterval(() => {
          const p = playerRef.current;
          const c = cuesRef.current[indexRef.current];
          if (!p?.getCurrentTime || !c) return;
          try {
            if (p.getPlayerState() === YT.PlayerState.PLAYING && p.getCurrentTime() >= c.end - 0.02) p.pauseVideo();
          } catch { /* player not ready yet */ }
        }, 200);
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
    p.seekTo(c.start + 0.01, true);
    p.setPlaybackRate(rate);
    p.playVideo();
  };

  const jumpTo = (i) => {
    setIndex(i);
    setTimeout(() => playCue(i), 150);
  };

  const newWords = useMemo(
    () => newWordsFromText(cues.map((c) => c.text), bank),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [video?.id, bank],
  );

  if (!video) {
    return (
      <Page title={L('Shadow video', 'فيديو المحاكاة')} back="/english">
        <div className="card text-center">
          <p className="font-extrabold">{L('This video is not in the library.', 'هذا الفيديو غير موجود في المكتبة.')}</p>
          <p className="muted mt-1 text-sm">{L('It may have been removed. Pick another one from the English page.', 'ربما حُذف. اختر فيديو آخر من صفحة الإنجليزية.')}</p>
        </div>
      </Page>
    );
  }

  return (
    <Page title={L('Shadow video', 'فيديو المحاكاة')} back="/english">
      <div className="flex items-center gap-2 px-1">
        <h2 className="min-w-0 flex-1 truncate text-sm font-bold" dir="ltr" lang="en">{video.title}</h2>
        <span className="chip shrink-0" style={{ background: '#4B5FC4', color: '#fff' }}>{video.level}</span>
      </div>

      <div className="sticky top-[50px] z-10">
        <div className="card overflow-hidden p-0 shadow-lg">
          <div className="yt-fill relative aspect-video w-full bg-black">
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
        <div className="mt-2 flex items-center gap-3 px-1">
          <span className="muted text-sm font-bold">{L(`${cues.length} lines`, `${cues.length} سطراً`)}</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-brand-900/10 dark:bg-white/10">
            <div className="h-full rounded-full transition-all" style={{ width: `${cues.length ? (passed / cues.length) * 100 : 0}%`, background: '#2F7D4F' }} />
          </div>
          <span className="text-sm font-bold" style={{ color: '#2F7D4F' }}>{L(`${passed} passed`, `ناجحة ${passed}`)}</span>
        </div>
      </div>

      <ShadowPractice
        items={cues.map((c) => ({ text: c.text }))}
        scoreKey={video.id}
        index={index}
        onIndex={setIndex}
        onPlay={playCue}
      />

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

      {newWords.length > 0 && (
        <Section title={L('New words in this video', 'كلمات جديدة في هذا الفيديو')}>
          <div className="card divide-y divide-black/5 p-0 dark:divide-white/5">
            {newWords.map(({ word, count }) => (
              <div key={word} className="flex items-center gap-2 px-3.5 py-2">
                <span className="min-w-0 flex-1 font-bold" dir="ltr" lang="en">{word}</span>
                <span className="muted tabular text-xs">×{count}</span>
                <SaveWordButton word={word} />
              </div>
            ))}
          </div>
          <p className="muted px-1 text-xs">
            {L('Save the words worth learning: the meaning is fetched once, and the word joins your reviews in the Words tab.', 'احفظ الكلمات التي تستحق التعلم: يُجلب معناها مرة واحدة، وتنضم الكلمة إلى مراجعاتك في تبويب الكلمات.')}
          </p>
        </Section>
      )}
    </Page>
  );
}
