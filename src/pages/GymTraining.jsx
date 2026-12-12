// One training, watched INSIDE the app: an embedded YouTube player on
// top (a real, verified video per machine / routine / exercise — see
// data/toolVideos.js), then the detailed how-to for every exercise,
// then the muscles it trains with the science of what each muscle does.
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Clock, Play, Youtube } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Page, Section, useToast } from '../components/ui';
import GymTabs from '../components/GymTabs';
import MuscleMap from '../components/MuscleMap';
import { EQUIPMENT, EXERCISES } from '../data/equipment';
import { BODYWEIGHT_ROUTINES, youtubeSearchUrl } from '../data/bodyweight';
import { REGIONS, targetsOf } from '../data/exerciseGuide';
import { MUSCLE_SCIENCE } from '../data/muscleScience';
import { TOOL_VIDEOS, ROUTINE_VIDEOS, BW_EXERCISE_VIDEOS } from '../data/toolVideos';
import PushupAnatomy from '../components/PushupAnatomy';
import { customExercise, newSession } from '../lib/gymSession';
import { openUrl } from '../lib/native';

const EMPTY = [];

const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function Player({ video, pick }) {
  // seek = a clip timestamp the user tapped; null = the video's own
  // evidenced `start` (where the demonstration begins). Tapping a clip
  // reloads the embed at that second with autoplay.
  const [seek, setSeek] = useState(null);
  const [showAnatomy, setShowAnatomy] = useState(false);
  useEffect(() => { setSeek(null); setShowAnatomy(false); }, [video?.youtubeId]);
  const shown = showAnatomy && video?.anatomy ? video.anatomy : video;
  if (!video) return null;
  const start = seek ?? shown.start;
  const src = `https://www.youtube.com/embed/${shown.youtubeId}?rel=0&playsinline=1`
    + (start ? `&start=${start}` : '')
    + (seek != null ? '&autoplay=1' : '');
  if (showAnatomy && video.anatomy) {
    return (
      <div>
        <PushupAnatomy pick={pick} />
        <button onClick={() => setShowAnatomy(false)} className="btn-ghost mt-2 w-full !min-h-[36px] text-xs">
          ▶ {pick({ en: 'Back to form video', ar: 'عودة لفيديو الأداء' })}
        </button>
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-2xl bg-black shadow">
      <div className="aspect-video w-full">
        <iframe
          key={`${shown.youtubeId}:${start ?? 'top'}:${seek != null ? 'play' : 'idle'}`}
          className="h-full w-full"
          src={src}
          title={shown.title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="bg-brand-900 px-3 py-2 text-white">
        <p className="truncate text-sm font-bold leading-tight">{shown.title}</p>
        <p className="text-xs text-white/60">{shown.channel}</p>
        {video.anatomy && (
          <button onClick={() => { setShowAnatomy(!showAnatomy); setSeek(null); }}
            className="mt-2 rounded-full bg-amber-400/20 px-3 py-1.5 text-xs font-bold text-amber-200">
            {showAnatomy ? '▶ ' + pick({ en: 'Form video', ar: 'فيديو الأداء' }) : '🦴 ' + pick({ en: '3D anatomy — muscles at work', ar: 'تشريح ثلاثي الأبعاد — العضلات العاملة' })}
          </button>
        )}
        {video.clips?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {video.clips.map((c) => (
              <button
                key={c.start}
                onClick={() => setSeek(c.start)}
                className={`rounded-full px-2.5 py-1.5 text-xs font-bold ${seek === c.start
                  ? 'bg-white text-brand-900'
                  : c.caution
                    ? 'bg-amber-400/20 text-amber-200'
                    : 'bg-white/10 text-white'}`}
              >
                {c.caution ? '⚠️ ' : ''}{pick(c)} <span className="opacity-60">{fmtTime(c.start)}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MuscleScience({ exercises, pick, L }) {
  const { primary, secondary } = useMemo(() => {
    const p = new Set();
    const s = new Set();
    for (const x of exercises) {
      const t = targetsOf(x.id, x.muscle);
      t.primary.forEach((r) => p.add(r));
      t.secondary.forEach((r) => { if (!p.has(r)) s.add(r); });
    }
    p.forEach((r) => s.delete(r));
    return { primary: [...p], secondary: [...s] };
  }, [exercises]);
  if (!primary.length) return null;
  const Row = ({ r, main }) => (
    <div className="py-2">
      <p className="flex items-center gap-2 text-sm font-extrabold">
        {pick(REGIONS[r] || { en: r, ar: r })}
        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${main ? 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300' : 'bg-brand-900/5 text-slate-500 dark:bg-white/10 dark:text-slate-300'}`}>
          {main ? L('Main muscle', 'عضلة رئيسية') : L('Helping muscle', 'عضلة مساعدة')}
        </span>
      </p>
      {MUSCLE_SCIENCE[r] && <p className="muted mt-0.5 text-sm leading-relaxed">{pick(MUSCLE_SCIENCE[r])}</p>}
    </div>
  );
  return (
    <Section title={L('The muscles — and the science', 'العضلات — والعلم وراءها')}>
      <div className="card space-y-2">
        <div className="flex justify-center py-1">
          <MuscleMap primary={primary} secondary={secondary} className="h-44" />
        </div>
        <div className="divide-y divide-brand-900/5 dark:divide-white/5">
          {primary.map((r) => <Row key={r} r={r} main />)}
          {secondary.map((r) => <Row key={r} r={r} />)}
        </div>
      </div>
    </Section>
  );
}

export default function GymTraining({ kind }) {
  const { id } = useParams();
  const [params] = useSearchParams();
  const { L, pick } = useLang();
  const navigate = useNavigate();
  const toast = useToast();
  const [sessions] = useStore('gymSessions', EMPTY);
  const [active, setActive] = useStore('gymActive', null);

  const isMachine = kind === 'machine';
  const tool = isMachine ? EQUIPMENT.find((t) => t.id === id) : null;
  const routine = !isMachine ? BODYWEIGHT_ROUTINES.find((r) => r.id === id) : null;
  const exercises = useMemo(() => {
    if (tool) return tool.exercises.map((e) => EXERCISES[e.id] || e);
    if (routine) return routine.exercises;
    return EMPTY;
  }, [tool, routine]);

  // The routine page has one player and several videos: the follow-along
  // plus a form video per exercise; ?ex=<exercise id> preselects one.
  const mainVideo = isMachine ? TOOL_VIDEOS[id] : ROUTINE_VIDEOS[id];
  const firstExVideo = !isMachine && params.get('ex') ? BW_EXERCISE_VIDEOS[params.get('ex')] : null;
  const [selected, setSelected] = useState(firstExVideo || mainVideo);
  const video = isMachine ? mainVideo : (selected || mainVideo);

  if ((isMachine && !tool) || (!isMachine && !routine)) {
    return (
      <Page goal="gym" title={L('Train online', 'تدرّب أونلاين')} back="/gym/online">
        <p className="muted px-1 text-sm">{L('This training was not found.', 'لم يتم العثور على هذا التمرين.')}</p>
      </Page>
    );
  }

  const title = isMachine ? pick(tool.name) : pick(routine.name);
  const searchQuery = isMachine ? `${tool.name.en} machine how to use proper form` : routine.search;

  const playExercise = (x) => {
    const v = BW_EXERCISE_VIDEOS[x.id];
    if (v) {
      setSelected(v);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const startRoutine = () => {
    if (active) {
      toast(L('Finish your current workout first — opening it.', 'أنهِ تمرينك الحالي أولاً — جارٍ فتحه.'));
      navigate('/gym/session');
      return;
    }
    const built = routine.exercises.map((x) => ({ ...customExercise(pick(x.name), x.muscle, pick(x.how)), id: x.id, unit: x.unit }));
    setActive(newSession(pick(routine.name), built, sessions));
    navigate('/gym/session');
  };

  return (
    <Page goal="gym" title={title} back="/gym/online">
      <GymTabs />
      <div className="space-y-4 px-1">
        <div className="sticky top-2 z-10">
          {video
            ? <Player video={video} pick={pick} />
            : (
              <button className="btn-primary w-full" onClick={() => openUrl(youtubeSearchUrl(searchQuery))}>
                <Youtube size={16} /> {L('Watch on YouTube', 'شاهد على يوتيوب')}
              </button>
            )}
        </div>
        {video && (
          <button className="btn-ghost w-full !min-h-[36px] text-xs" onClick={() => openUrl(youtubeSearchUrl(searchQuery))}>
            <Youtube size={14} /> {L('More videos like this on YouTube', 'فيديوهات أخرى مثل هذا على يوتيوب')}
          </button>
        )}
        {!isMachine && (
          <p className="muted flex items-center gap-2 px-1 text-xs">
            <span>{pick(routine.level)}</span>
            <span className="flex items-center gap-1"><Clock size={12} /> {L(`about ${routine.minutes} min`, `نحو ${routine.minutes} دقيقة`)}</span>
          </p>
        )}
      </div>

      <Section title={isMachine ? L('How to use it — exercise by exercise', 'كيف تستخدمه — تمريناً بتمرين') : L('The exercises — in detail', 'التمارين — بالتفصيل')}>
        <div className="card divide-y divide-brand-900/10 !py-0 dark:divide-white/10">
          {exercises.map((x) => (
            <div key={x.id} className="py-3">
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <p className="font-extrabold leading-tight">{pick(x.name)}</p>
                  {!isMachine && <p className="muted text-xs">{L(`${x.sets} sets × ${x.dose.en}`, `${x.sets} مجموعات × ${x.dose.ar}`)}</p>}
                </div>
                {!isMachine && BW_EXERCISE_VIDEOS[x.id] && (
                  <button className="btn-soft !min-h-[36px] !px-2.5 text-xs" onClick={() => playExercise(x)}>
                    <Play size={13} /> {L('Watch form', 'شاهد الأداء')}
                  </button>
                )}
              </div>
              {x.how && <p className="muted mt-1 text-sm leading-relaxed">{pick(x.how)}</p>}
            </div>
          ))}
        </div>
      </Section>

      <MuscleScience exercises={exercises} pick={pick} L={L} />

      {!isMachine && (
        <div className="px-1 pb-2">
          <button className="btn-primary w-full" onClick={startRoutine}>
            <Play size={16} /> {L('Start this workout in the app', 'ابدأ هذا التمرين في التطبيق')}
          </button>
        </div>
      )}
    </Page>
  );
}
