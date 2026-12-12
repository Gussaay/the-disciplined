// One search box for every tab: my foods & mixes, quick list, saved
// meals, nutrition database. Not found -> an AI item appears; tapping it
// queues a background AI search that survives closing the app, and the
// result waits here for approval (approval logs it + saves it to the
// personal food database).
import { useMemo, useState } from 'react';
import { Check, Loader2, Search, Sparkles, X } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { FOODS } from '../data/foods';
import { portion } from '../lib/nutrition';
import { logEntry, searchFoods } from '../lib/foodDb';
import { unifiedFoodSearch } from '../lib/foodSearch';
import { queueAiFoodJob, removeJob } from '../lib/aiFoodJobs';
import { aiFoodFromItem, upsertCustom } from '../lib/mixes';
import { useFoodDb } from './FoodDatabase';

const EMPTY = [];

export default function UnifiedFoodSearch({ meal, onAdd }) {
  const { L, pick, lang } = useLang();
  const [query, setQuery] = useState('');
  const [custom, setCustom] = useStore('foodCustom', EMPTY);
  const [meals] = useStore('foodMeals', EMPTY);
  const [jobs] = useStore('aiFoodJobs', EMPTY);
  const { db } = useFoodDb();

  const results = useMemo(() => unifiedFoodSearch(query, {
    custom, foods: FOODS, meals,
    dbFoods: db && query.trim() ? searchFoods(db, query, { limit: 8 }) : [],
  }), [query, custom, meals, db]);

  const foodRow = (f, source, entry) => (
    <button key={`${source}-${f.id}`} className="flex w-full items-center justify-between gap-3 py-2.5 text-start"
      onClick={() => onAdd([entry])}>
      <span className="min-w-0">
        <span className="block truncate font-medium">{pick(f.name)}</span>
        <span className="muted block text-xs">{source}</span>
      </span>
      <span className="muted tabular shrink-0 text-sm">{entry.kcal} {L('kcal', 'سعرة')}</span>
    </button>
  );

  const approveJob = (job) => {
    let nextCustom = custom;
    const entries = (job.items || []).map((item) => {
      const food = aiFoodFromItem(item);
      if (food.name) nextCustom = upsertCustom(nextCustom, food);
      return { ...item, source: 'ai-search' };
    });
    if (nextCustom !== custom) setCustom(nextCustom);
    onAdd(entries);
    removeJob(job.id);
  };

  const activeJobs = jobs.filter((j) => ['pending', 'running', 'ready', 'failed'].includes(j.status));

  return (
    <div className="space-y-2">
      <label className="relative block">
        <Search size={18} className="muted pointer-events-none absolute start-3 top-1/2 -translate-y-1/2" />
        <input
          className="input !ps-10"
          placeholder={L('Search all foods, meals and mixes…', 'ابحث في كل الأطعمة والوجبات والخلطات…')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={(e) => setTimeout(() => e.target.scrollIntoView({ block: 'center', behavior: 'smooth' }), 250)}
        />
      </label>

      {activeJobs.map((job) => (
        <div key={job.id} className="card space-y-2 !py-3">
          <div className="flex items-center gap-2">
            {job.status === 'ready' ? <Sparkles size={16} /> : <Loader2 size={16} className="animate-spin" />}
            <p className="min-w-0 flex-1 truncate font-bold">{job.query}</p>
            <button aria-label={L('Dismiss', 'تجاهل')} onClick={() => removeJob(job.id)}><X size={16} /></button>
          </div>
          {job.status !== 'ready' && job.status !== 'failed' && (
            <p className="muted text-sm">{L('AI is searching in the background — you can close the app, it will finish and wait here.', 'الذكاء يبحث في الخلفية — يمكنك إغلاق التطبيق، سيكمل وينتظرك هنا.')}</p>
          )}
          {job.status === 'failed' && (
            <p className="muted text-sm">{L('AI search failed. Tap the AI item below to retry.', 'فشل بحث الذكاء. اضغط عنصر الذكاء بالأسفل للمحاولة مجدداً.')}</p>
          )}
          {job.status === 'ready' && (
            <>
              {(job.items || []).map((item, i) => (
                <p key={i} className="text-sm">
                  {item.name} · {item.grams} {L('g', 'جم')} · {Math.round(item.kcal)} {L('kcal', 'سعرة')} · {L('P', 'بروتين')} {item.protein}
                </p>
              ))}
              <button className="btn-primary w-full" onClick={() => approveJob(job)}>
                <Check size={18} /> {L('Approve: add & save to my database', 'اعتمد: أضف واحفظ في قاعدة أغذيتك')}
              </button>
            </>
          )}
        </div>
      ))}

      {query.trim() && (
        <div className="card divide-y divide-brand-900/10 !py-0 dark:divide-white/10">
          {results.mine.map((f) => foodRow(f, L('My foods / mixes', 'أطعمتي / خلطاتي'),
            { name: f.name, foodId: f.id, ...portion(f, f.serving || 100), source: 'mine' }))}
          {results.list.map((f) => foodRow(f, L('Quick list', 'القائمة السريعة'),
            { name: f.name, foodId: f.id, ...portion(f, f.serving || 100), source: 'list' }))}
          {results.meals.map((m) => (
            <button key={`meal-${m.id}`} className="flex w-full items-center justify-between gap-3 py-2.5 text-start"
              onClick={() => onAdd(m.items.map((i) => ({ ...i, source: i.source || 'meal' })))}>
              <span className="min-w-0">
                <span className="block truncate font-medium">{m.name}</span>
                <span className="muted block text-xs">{L('My meals', 'وجباتي')}</span>
              </span>
            </button>
          ))}
          {results.database.map((f) => foodRow(f, L('Nutrition database', 'قاعدة الأغذية'),
            { ...logEntry(f, 100), source: 'db' }))}
          <button
            className="flex w-full items-center gap-3 py-3 text-start"
            onClick={() => { queueAiFoodJob(query, { meal, lang }); setQuery(''); }}
          >
            <Sparkles size={18} className="shrink-0" style={{ color: 'var(--accent, #1D6059)' }} />
            <span className="min-w-0">
              <span className="block truncate font-bold">
                {results.total
                  ? L(`Not it? Ask AI about “${query.trim()}”`, `ليس هو؟ اسأل الذكاء عن «${query.trim()}»`)
                  : L(`Not found — search AI for “${query.trim()}”`, `غير موجود — ابحث بالذكاء عن «${query.trim()}»`)}
              </span>
              <span className="muted block text-xs">{L('Runs in the background, even if you close the app', 'يعمل في الخلفية حتى لو أغلقت التطبيق')}</span>
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
