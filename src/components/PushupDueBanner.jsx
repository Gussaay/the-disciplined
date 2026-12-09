// While the push-up alarm is in its ringing window and the day is not
// done, a pulsing banner sits above the bottom bar: one tap takes you
// into the camera challenge. It is the in-app half of the alarm — the
// other half is the notifications (lib/pushup.js, hooks/useReminders.js).
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AlarmClock } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { PUSHUP_DEFAULTS, pushupDue } from '../lib/pushup';

export default function PushupDueBanner() {
  const [cfg] = useStore('pushupAlarm', PUSHUP_DEFAULTS);
  const { L } = useLang();
  const navigate = useNavigate();
  const location = useLocation();
  const [, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 30000);
    return () => clearInterval(t);
  }, []);
  if (location.pathname === '/gym/pushup-alarm') return null;
  if (!pushupDue(cfg).due) return null;
  return (
    <button
      type="button"
      onClick={() => navigate('/gym/pushup-alarm', { state: { ring: true } })}
      className="fixed inset-x-3 bottom-24 z-40 flex animate-pulse items-center gap-3 rounded-2xl bg-red-600 p-4 text-left text-white shadow-lg"
    >
      <AlarmClock size={22} />
      <span className="flex-1">
        <span className="block font-bold">{L('Push-up alarm is ringing', 'منبّه تمارين الضغط يرنّ')}</span>
        <span className="block text-sm text-white/85">
          {L(`${cfg.reps} push-ups stop it — tap to start the camera.`, `${cfg.reps} تمارين ضغط توقفه — اضغط لتشغيل الكاميرا.`)}
        </span>
      </span>
    </button>
  );
}
