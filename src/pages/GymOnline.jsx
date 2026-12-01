// Train Online: real training videos from YouTube — one search per
// machine ("how do I train on this, with proper form?") and full
// no-equipment routines that can also be started as a real workout in
// the app, exercise by exercise.
import { Link, useNavigate } from 'react-router-dom';
import { Clock, Play } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Page, Section, useToast } from '../components/ui';
import GymTabs from '../components/GymTabs';
import { useMachinePhotos } from '../components/ExercisePicker';
import { EQUIPMENT } from '../data/equipment';
import { BODYWEIGHT_ROUTINES } from '../data/bodyweight';
import { customExercise, newSession } from '../lib/gymSession';

const EMPTY = [];

export default function GymOnline() {
  const { L, pick } = useLang();
  const navigate = useNavigate();
  const toast = useToast();
  const { photoOf } = useMachinePhotos();
  const [sessions] = useStore('gymSessions', EMPTY);
  const [active, setActive] = useStore('gymActive', null);

  const startRoutine = (routine) => {
    if (active) {
      toast(L('Finish your current workout first — opening it.', 'أنهِ تمرينك الحالي أولاً — جارٍ فتحه.'));
      navigate('/gym/session');
      return;
    }
    const exercises = routine.exercises.map((x) => ({ ...customExercise(pick(x.name), x.muscle, pick(x.how)), id: x.id, unit: x.unit }));
    setActive(newSession(pick(routine.name), exercises, sessions));
    navigate('/gym/session');
  };

  return (
    <Page goal="gym" title={L('Train online', 'تدرّب أونلاين')} back="/gym">
      <GymTabs />

      <Section title={L('Your machines — watch how it is done', 'أجهزتك — شاهد كيف يُؤدّى')}>
        <p className="muted px-1 text-sm">
          {L('Tap a machine: its training video plays inside the app, with the detailed how-to and the muscles it builds below it.', 'اضغط أي جهاز: يعمل فيديو التدريب الخاص به داخل التطبيق، وتحته شرح مفصل وعضلاته التي يبنيها.')}
        </p>
        <div className="card divide-y divide-brand-900/10 !py-0 dark:divide-white/10">
          {EQUIPMENT.map((t) => (
            <Link key={t.id} to={`/gym/online/machine/${t.id}`} className="flex items-center gap-3 py-2.5">
              {photoOf(t.id)
                ? <img src={photoOf(t.id)} alt="" loading="lazy" className="h-12 w-16 shrink-0 rounded-lg object-cover" />
                : <span className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg bg-brand-50/70 text-2xl dark:bg-white/5" aria-hidden>{t.icon}</span>}
              <span className="min-w-0 flex-1">
                <span className="block truncate font-bold leading-tight">{pick(t.name)}</span>
                <span className="muted block text-xs">{L(`${t.exercises.length} exercises`, `${t.exercises.length} تمارين`)}</span>
              </span>
              <span className="btn-soft !min-h-[40px] !px-3 text-sm">
                <Play size={16} /> {L('Watch', 'شاهد')}
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section title={L('No equipment — train anywhere', 'بدون أجهزة — تدرّب في أي مكان')}>
        <div className="space-y-3">
          {BODYWEIGHT_ROUTINES.map((r) => (
            <div key={r.id} className="card space-y-2">
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <p className="font-extrabold leading-tight">{pick(r.name)}</p>
                  <p className="muted flex items-center gap-2 text-xs">
                    <span>{pick(r.level)}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {L(`about ${r.minutes} min`, `نحو ${r.minutes} دقيقة`)}</span>
                  </p>
                </div>
                <Link className="btn-soft !min-h-[40px] !px-3 text-sm" to={`/gym/online/routine/${r.id}`}>
                  <Play size={16} /> {L('Watch inside', 'شاهد بالداخل')}
                </Link>
              </div>
              <div className="divide-y divide-brand-900/5 dark:divide-white/5">
                {r.exercises.map((x) => (
                  <div key={x.id} className="flex items-center gap-2 py-1.5">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold leading-tight">{pick(x.name)}</span>
                      <span className="muted block text-xs">{L(`${x.sets} sets × ${x.dose.en}`, `${x.sets} مجموعات × ${x.dose.ar}`)}</span>
                    </span>
                    <Link className="btn-ghost !min-h-[36px] !px-2 text-xs" to={`/gym/online/routine/${r.id}?ex=${x.id}`}>
                      <Play size={14} /> {L('Form', 'الأداء')}
                    </Link>
                  </div>
                ))}
              </div>
              <button className="btn-primary w-full" onClick={() => startRoutine(r)}>
                <Play size={16} /> {L('Start this workout in the app', 'ابدأ هذا التمرين في التطبيق')}
              </button>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  );
}
