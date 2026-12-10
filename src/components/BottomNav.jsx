// The five sections in a floating pill bar: the active section sits in
// a filled capsule, the rest stay quiet — one thumb, one glance.
import { NavLink } from 'react-router-dom';
import { BookA, Dumbbell, Home, ListChecks, MoonStar } from 'lucide-react';
import { useLang } from '../i18n';

const ITEMS = [
  { to: '/', icon: Home, en: 'Today', ar: 'اليوم', end: true },
  { to: '/english', icon: BookA, en: 'English', ar: 'الإنجليزية' },
  { to: '/tasks', icon: ListChecks, en: 'Tasks', ar: 'المهام' },
  { to: '/prayer', icon: MoonStar, en: 'Prayer', ar: 'الصلاة' },
  { to: '/training', icon: Dumbbell, en: 'Food & Gym', ar: 'الغذاء والتمرين' },
];

export default function BottomNav() {
  const { L } = useLang();
  return (
    <nav className="pb-safe pointer-events-none fixed inset-x-0 bottom-0 z-30 px-4">
      <div className="pointer-events-auto mx-auto mb-3 grid max-w-md grid-cols-5 gap-1 rounded-full border border-brand-900/10 bg-white/95 p-1.5 shadow-[0_16px_40px_-14px_rgba(15,61,62,0.45)] backdrop-blur dark:border-white/10 dark:bg-[#12201F]/95">
        {ITEMS.map(({ to, icon: Icon, en, ar, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-full px-0.5 text-[11px] font-bold transition ${
                isActive ? 'bg-brand-800 text-white shadow-md dark:bg-brand-500' : 'text-slate-500 hover:text-brand-800 dark:text-slate-400'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={20} strokeWidth={isActive ? 2.4 : 2} />
                <span className="max-w-full truncate">{L(en, ar)}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
