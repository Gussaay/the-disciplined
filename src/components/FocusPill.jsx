// A small floating pill while a focus session runs (or has finished and
// waits on another page): the countdown from anywhere in the app, one
// tap back to the cat. Hidden on the Focus page itself.
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Cat, Gift } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { FOCUS_DEFAULTS, formatClock, remainingMs } from '../lib/focus';

export default function FocusPill() {
  const [cfg] = useStore('focus', FOCUS_DEFAULTS);
  const { L } = useLang();
  const navigate = useNavigate();
  const location = useLocation();
  const [now, setNow] = useState(() => Date.now());
  const active = cfg.active;
  useEffect(() => {
    if (!active) return undefined;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [active]);
  if (location.pathname === '/focus' || !active) return null;
  const left = remainingMs(active, now);
  const done = !active.paused && left <= 0;
  return (
    <button
      type="button"
      onClick={() => navigate('/focus')}
      className="fixed bottom-24 left-3 z-40 flex items-center gap-2 rounded-full bg-[#1D6059] py-2 pl-3 pr-4 text-sm font-bold text-white shadow-lg"
    >
      {done ? <Gift size={17} /> : <Cat size={17} />}
      {done
        ? L('Session done — your gift is waiting', 'انتهت الجلسة — هديتك تنتظرك')
        : active.phase === 'break'
          ? `${L('Break', 'استراحة')} · ${formatClock(left)}`
          : `${L('Focusing', 'تركيز')} · ${formatClock(left)}`}
    </button>
  );
}
