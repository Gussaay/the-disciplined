// Log a workout for a day that already passed: pick the day, and the
// normal session page opens with that date stamped on it — add the
// devices and sets there, finish, and it lands in that day's history.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarPlus } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Sheet, useToast } from './ui';
import { newSession } from '../lib/gymSession';
import { addDays, dayKey } from '../lib/dates';

const EMPTY = [];

export default function PastWorkoutButton({ className = 'btn-soft w-full' }) {
  const { L } = useLang();
  const navigate = useNavigate();
  const toast = useToast();
  const [sessions] = useStore('gymSessions', EMPTY);
  const [active, setActive] = useStore('gymActive', null);
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(() => addDays(dayKey(), -1));
  const today = dayKey();

  const begin = () => {
    if (active) {
      toast(L('A workout is already in progress — finish it first.', 'يوجد تمرين جارٍ — أنهِه أولاً.'), 'error');
      return;
    }
    if (!date || date >= today) {
      toast(L('Pick a day before today.', 'اختر يوماً قبل اليوم.'), 'error');
      return;
    }
    setActive({ ...newSession({ en: 'Logged workout', ar: 'تمرين مسجّل' }, [], sessions), date, startedAt: Date.now() });
    setOpen(false);
    navigate('/gym/session');
  };

  return (
    <>
      <button className={className} onClick={() => setOpen(true)}>
        <CalendarPlus size={18} /> {L('Log a past workout', 'سجّل تمرين يوم فات')}
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} title={L('Log a past workout', 'تسجيل تمرين يوم فات')}>
        <p className="muted text-sm">
          {L('Missed logging a day? Pick it here — the training page opens for that day, and everything you add is saved under it.', 'فاتك تسجيل يوم؟ اختره هنا — تُفتح صفحة التمرين لذلك اليوم، وكل ما تضيفه يُحفظ تحته.')}
        </p>
        <input type="date" className="input w-full" value={date} max={addDays(today, -1)} onChange={(e) => setDate(e.target.value)} aria-label={L('Day', 'اليوم')} />
        <button className="btn-primary w-full" onClick={begin}>
          {L('Open that day', 'افتح ذلك اليوم')}
        </button>
      </Sheet>
    </>
  );
}
