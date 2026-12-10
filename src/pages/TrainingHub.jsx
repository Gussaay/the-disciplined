// Food & Training, together as one section (the Home hub's fourth
// card): every training tool and every food tool on one organised
// page, each with its icon — the gym's own tab bar (GymTabs) still
// rides on the gym pages themselves.
import { Link } from 'react-router-dom';
import {
  Activity, AlarmClock, BarChart3, ClipboardList, Dumbbell, History, Play, Salad, Scale, Search, Watch as WatchIcon, Youtube,
} from 'lucide-react';
import { useLang } from '../i18n';
import { Page, Section } from '../components/ui';

const TRAINING = [
  { to: '/gym', icon: Play, en: 'Start training', ar: 'ابدأ التدريب', dEn: 'Today\'s session, live', dAr: 'حصة اليوم، مباشرة' },
  { to: '/gym/program', icon: ClipboardList, en: 'My programme', ar: 'برنامجي', dEn: 'Your level and weekly plan', dAr: 'مستواك وخطتك الأسبوعية' },
  { to: '/gym/library', icon: Dumbbell, en: 'Devices & exercises', ar: 'الأجهزة والتمارين', dEn: 'Machines, photos, how-to', dAr: 'الأجهزة والصور والشرح' },
  { to: '/gym/online', icon: Youtube, en: 'Train online', ar: 'تدرّب أونلاين', dEn: 'One verified video per machine', dAr: 'فيديو موثّق لكل جهاز' },
  { to: '/gym/pushup-alarm', icon: AlarmClock, en: 'Push-up alarm', ar: 'منبّه الضغط', dEn: 'The alarm that counts your reps', dAr: 'المنبّه الذي يعدّ عدّاتك' },
  { to: '/gym/kegel', icon: Activity, en: 'Kegel', ar: 'كيجل', dEn: 'Pelvic floor training', dAr: 'تمارين قاع الحوض' },
  { to: '/gym/dashboard', icon: BarChart3, en: 'Dashboard', ar: 'لوحة المتابعة', dEn: 'Records, recovery, progress', dAr: 'الأرقام والاستشفاء والتقدم' },
  { to: '/gym/history', icon: History, en: 'History', ar: 'السجل', dEn: 'Every past session', dAr: 'كل الحصص السابقة' },
  { to: '/weight', icon: Scale, en: 'Weight & body', ar: 'الوزن والجسم', dEn: 'Scale readings and trend', dAr: 'قراءات الميزان والاتجاه' },
  { to: '/watch', icon: WatchIcon, en: 'My watch', ar: 'ساعتي', dEn: 'Steps, heart, sleep', dAr: 'الخطوات والنبض والنوم' },
];

const FOOD = [
  { to: '/food', icon: Salad, en: 'Food log', ar: 'سجل الغذاء', dEn: 'Today\'s meals and targets', dAr: 'وجبات اليوم والأهداف' },
  { to: '/food/database', icon: Search, en: 'Food database', ar: 'قاعدة الأطعمة', dEn: 'Search and add foods', dAr: 'ابحث وأضف الأطعمة' },
];

function HubGrid({ items, L }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map(({ to, icon: Icon, en, ar, dEn, dAr }) => (
        <Link key={to} to={to} className="card flex items-start gap-3 p-3.5 active:scale-[0.98]">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
            <Icon size={20} />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-bold">{L(en, ar)}</span>
            <span className="block text-xs leading-snug text-slate-500">{L(dEn, dAr)}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

export default function TrainingHub() {
  const { L } = useLang();
  return (
    <Page title={L('Food & Training', 'الغذاء والتمرين')} subtitle={L('Your body section — every tool in one place', 'قسم جسمك — كل الأدوات في مكان واحد')} back="/" goal="gym">
      <div className="space-y-4">
        <Section title={L('Training', 'التمرين')}>
          <HubGrid items={TRAINING} L={L} />
        </Section>
        <Section title={L('Food', 'الغذاء')}>
          <HubGrid items={FOOD} L={L} />
        </Section>
      </div>
    </Page>
  );
}
