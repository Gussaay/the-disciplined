import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Search } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { Meter, Page, Segmented } from '../components/ui';
import { dayKey, lastDays, streak } from '../lib/dates';
import { JUZ_STARTS, daysToFinish, finishKhatma, khatmaProgress } from '../lib/quranProgress';
import surahs from '../data/surahs.json';

const NONE = {};

export default function Quran() {
  const { L, lang } = useLang();
  const [quran, setQuran] = useStore('quran', NONE);
  const [query, setQuery] = useState('');
  const today = dayKey();
  const goal = Number(quran.goal) || 20;
  const read = Number(quran.log?.[today]) || 0;
  const last = quran.last && surahs[quran.last.s - 1];
  const days = streak((key) => (Number(quran.log?.[key]) || 0) >= goal, today);
  const weekTotal = lastDays(7, today).reduce((s, key) => s + (Number(quran.log?.[key]) || 0), 0);
  const khatma = khatmaProgress(quran);
  const eta = daysToFinish(khatma.remaining, goal);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return surahs;
    return surahs.filter((s) => `${s.id} ${s.name} ${s.tr} ${s.en}`.toLowerCase().includes(q));
  }, [query]);

  return (
    <Page title={L('The Noble Quran', 'القرآن الكريم')} back="/prayer">
      <div className="card space-y-3">
        <Meter label={L('Today’s reading', 'ورد اليوم')} value={read} target={goal} unit={L('verses', 'آية')} color="#1D6059" />
        <p className="muted text-sm">
          {L(`${weekTotal} verses this week · ${days} days at your goal in a row`, `${weekTotal} آية هذا الأسبوع · ${days} أيام متتالية على هدفك`)}
        </p>
        <div>
          <p className="label">{L('Daily goal, verses', 'الهدف اليومي، بالآيات')}</p>
          <Segmented value={goal} onChange={(g) => setQuran({ ...quran, goal: g })} options={[10, 20, 50, 100].map((n) => ({ value: n, label: String(n) }))} />
        </div>
        {last && (
          <Link to={`/prayer/quran/${quran.last.s}`} className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-l from-brand-700 to-brand-900 px-4 py-3 font-extrabold text-white">
            <span className="absolute -top-1 end-4 rounded-b-lg bg-gold-400 px-2 pb-2 pt-1 text-[11px] font-extrabold text-brand-900">🔖 {L('I stopped here', 'وقفتي هنا')}</span>
            <Bookmark size={18} />
            {L(`Continue: ${last.tr}, verse ${quran.last.a}`, `تابع: سورة ${last.name}، الآية ${quran.last.a}`)}
          </Link>
        )}
      </div>

      <div className="card space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-bold">{L('Your khatma', 'ختمتك')}</p>
          {khatma.khatmas > 0 && (
            <span className="rounded-full bg-gold-400/20 px-2 py-0.5 text-xs font-bold text-gold-600 dark:text-gold-300">
              {khatma.khatmas === 1 ? L('One khatma completed', 'أتممت ختمة واحدة') : L(`${khatma.khatmas} khatmas completed`, `أتممت ${khatma.khatmas} ختمات`)}
            </span>
          )}
        </div>
        <Meter
          label={L(`Juz ${khatma.juz} of 30 · ${khatma.juzName}`, `الجزء ${khatma.juz} من ٣٠ · ${khatma.juzName}`)}
          value={khatma.read}
          target={khatma.total}
          unit={L('verses', 'آية')}
          color="#C9A227"
        />
        <div className="grid grid-cols-10 gap-1">
          {JUZ_STARTS.map(([s], i) => {
            const j = i + 1;
            const state = khatma.done || j < khatma.juz ? 'done' : j === khatma.juz ? 'current' : 'todo';
            return (
              <Link
                key={j}
                to={`/prayer/quran/${s}`}
                aria-label={L(`Juz ${j}`, `الجزء ${j}`)}
                className={`tabular flex h-8 items-center justify-center rounded-lg text-xs font-bold ${
                  state === 'done'
                    ? 'bg-brand-600 text-white dark:bg-brand-500'
                    : state === 'current'
                      ? 'bg-gold-400/25 text-gold-600 ring-2 ring-gold-400 dark:text-gold-300'
                      : 'muted bg-brand-900/5 dark:bg-white/5'
                }`}
              >
                {j}
              </Link>
            );
          })}
        </div>
        {khatma.done ? (
          <>
            <p className="text-sm font-medium">
              {L('You reached the end of An-Nas — the khatma is complete. May it be accepted. 🎉', 'وصلت إلى آخر سورة الناس — اكتملت الختمة، تقبلها الله. 🎉')}
            </p>
            <button className="btn-primary w-full" onClick={() => setQuran(finishKhatma(quran, today))}>
              {L('Start a new khatma', 'ابدأ ختمة جديدة')}
            </button>
          </>
        ) : (
          <>
            <p className="muted text-sm">
              {L(
                `${khatma.percent}% of the Qur’an · ${khatma.juzPercent}% through juz ${khatma.juz} · ${khatma.remaining} verses to go${eta ? ` · about ${eta} days at your daily goal` : ''}`,
                `${khatma.percent}٪ من القرآن · أنجزت ${khatma.juzPercent}٪ من الجزء ${khatma.juz} · تبقّى ${khatma.remaining} آية${eta ? ` · نحو ${eta} يوم على هدفك اليومي` : ''}`,
              )}
            </p>
            {!last && (
              <Link to="/prayer/quran/1" className="btn-primary w-full">
                <Bookmark size={18} />
                {L('Begin: Al-Fatihah', 'ابدأ: سورة الفاتحة')}
              </Link>
            )}
          </>
        )}
      </div>

      <label className="relative block">
        <Search size={18} className="muted pointer-events-none absolute start-3 top-1/2 -translate-y-1/2" />
        <input className="input !ps-10" placeholder={L('Search by name or number', 'ابحث بالاسم أو الرقم')} value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>

      <div className="card divide-y divide-brand-900/10 !py-0 dark:divide-white/10">
        {list.map((s) => (
          <Link key={s.id} to={`/prayer/quran/${s.id}`} className="flex items-center gap-3 py-3">
            <span className="tabular flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-800 dark:bg-white/10 dark:text-brand-100">{s.id}</span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold">{lang === 'ar' ? `سورة ${s.name}` : s.tr}</span>
              <span className="muted block text-sm">
                {lang === 'ar' ? '' : `${s.en} · `}
                {s.type === 'meccan' ? L('Meccan', 'مكية') : L('Medinan', 'مدنية')} · {L(`${s.n} verses`, `${s.n} آية`)}
              </span>
            </span>
            {lang !== 'ar' && <span className="quran shrink-0 text-xl" lang="ar">{s.name}</span>}
            {quran.last?.s === s.id && <Bookmark size={16} className="shrink-0 fill-gold-400 text-gold-500" />}
          </Link>
        ))}
      </div>
      <p className="muted px-1 text-xs">
        {L(
          'Text: Uthmani script from the Noble Qur’an Encyclopedia (quranenc.com). Translation: Saheeh International, via tanzil.net.',
          'النص: الرسم العثماني من موسوعة القرآن الكريم (quranenc.com). الترجمة: صحيح إنترناشيونال عن tanzil.net.',
        )}
      </p>
    </Page>
  );
}
