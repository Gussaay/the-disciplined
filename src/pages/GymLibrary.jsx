// Devices & exercises — its own tab in the training section: browse
// every machine, see what to do on it and how, manage your keywords for
// it, and start a workout from any exercise (or add it to the workout
// already in progress).
import { useNavigate } from 'react-router-dom';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Page } from '../components/ui';
import GymTabs from '../components/GymTabs';
import ExercisePicker from '../components/ExercisePicker';
import { EQUIPMENT } from '../data/equipment';
import { newSession } from '../lib/gymSession';

/** The machine an exercise belongs to, so the workout opens on it. */
const toolOf = (exercise) => (exercise?.custom ? null : EQUIPMENT.find((e) => e.exercises.some((x) => x.id === exercise.id)) || null);

const EMPTY = [];

export default function GymLibrary() {
  const { L, pick } = useLang();
  const navigate = useNavigate();
  const [sessions] = useStore('gymSessions', EMPTY);
  const [active, setActive] = useStore('gymActive', null);

  const start = (name, exercises) => {
    const tool = toolOf(exercises[0]);
    setActive({ ...newSession(name, exercises, sessions), ...(tool ? { openToolId: tool.id } : {}) });
    navigate('/gym/session');
  };

  return (
    <Page goal="gym" title={L('Devices & exercises', 'الأجهزة والتمارين')} back="/gym">
      <GymTabs />
      <p className="muted px-1 text-sm">
        {L(
          'Pick a machine, or take a photo of it, to see what to do on it and how. Your own keywords for each machine live here too — they make search find it by your words.',
          'اختر جهازاً أو التقط صورة له لتعرف ماذا تتمرن عليه وكيف. وكلماتك الخاصة لكل جهاز هنا أيضاً — تجعل البحث يجده بكلماتك.',
        )}
      </p>
      <ExercisePicker
        addLabel={active ? L('Add', 'إضافة') : L('Start', 'ابدأ')}
        onAdd={(exercise) => {
          if (active) {
            const tool = toolOf(exercise);
            setActive({ ...active, exercises: [...active.exercises, ...newSession('', [exercise], sessions).exercises], ...(tool ? { openToolId: tool.id } : {}) });
            navigate('/gym/session');
          } else {
            start(exercise.custom ? exercise.name : pick(exercise.name), [exercise]);
          }
        }}
      />
    </Page>
  );
}
