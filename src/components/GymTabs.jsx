// The training section's own tab bar: Start (the gym page), the devices
// & exercises library, the tracking dashboard, and the history. Shown on
// every gym page so the four live side by side like tabs.
import { Link, useLocation } from 'react-router-dom';
import { Activity, BarChart3, Dumbbell, History, Play, Youtube } from 'lucide-react';
import { useLang } from '../i18n';

const TABS = [
  { to: '/gym', icon: Play, en: 'Start training', ar: 'ابدأ التدريب' },
  { to: '/gym/library', icon: Dumbbell, en: 'Devices & exercises', ar: 'الأجهزة والتمارين' },
  { to: '/gym/online', icon: Youtube, en: 'Train online', ar: 'تدرّب أونلاين' },
  { to: '/gym/kegel', icon: Activity, en: 'Kegel', ar: 'كيجل' },
  { to: '/gym/dashboard', icon: BarChart3, en: 'Dashboard', ar: 'لوحة المتابعة' },
  { to: '/gym/history', icon: History, en: 'History', ar: 'السجل' },
];

export default function GymTabs() {
  const { L } = useLang();
  const { pathname } = useLocation();
  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1" role="tablist" aria-label={L('Training sections', 'أقسام التمرين')}>
      {TABS.map(({ to, icon: Icon, en, ar }) => {
        const on = pathname === to;
        return (
          <Link
            key={to}
            to={to}
            role="tab"
            aria-selected={on}
            className={`chip shrink-0 ${on ? 'chip-on' : ''}`}
          >
            <Icon size={15} /> {L(en, ar)}
          </Link>
        );
      })}
    </div>
  );
}
