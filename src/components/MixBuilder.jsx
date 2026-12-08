// Premixed foods: build a dish or a drink from its ingredients — a mulah, a
// yogurt-banana-dates juice — and keep it as one food with the full
// calculation done, ready to log by the serving or by grams.
import { useMemo, useState } from 'react';
import { Check, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { FOODS } from '../data/foods';
import { portion } from '../lib/nutrition';
import { normalize, searchFoods } from '../lib/foodDb';
import { buildMixFood, mixTotals, per100Of, upsertCustom } from '../lib/mixes';
import { useFoodDb } from './FoodDatabase';
import { Field, NumberInput, useConfirm, useToast } from './ui';

const EMPTY = [];

function MacroText({ item }) {
  const { L } = useLang();
  return L(
    `${Math.round(item.kcal)} kcal · P ${item.protein} · C ${item.carbs} · F ${item.fat}`,
    `${Math.round(item.kcal)} سعرة · بروتين ${item.protein} · كربوهيدرات ${item.carbs} · دهون ${item.fat}`,
  );
}

export default function MixBuilder({ onAdd }) {
  const { L, pick } = useLang();
  const toast = useToast();
  const confirm = useConfirm();
  const [custom, setCustom] = useStore('foodCustom', EMPTY);
  const { db } = useFoodDb();
  const [editing, setEditing] = useState(null); // null = list, {} = new, food = edit
  const [name, setName] = useState('');
  const [servings, setServings] = useState(1);
  const [ingredients, setIngredients] = useState([]);
  const [query, setQuery] = useState('');

  const mixes = useMemo(() => custom.filter((f) => f.mix), [custom]);

  const openNew = () => {
    setEditing({});
    setName('');
    setServings(1);
    setIngredients([]);
    setQuery('');
  };
  const openEdit = (food) => {
    setEditing(food);
    setName(typeof food.name === 'string' ? food.name : food.name?.en || '');
    setServings(food.mix.servings || 1);
    setIngredients((food.mix.ingredients || []).map((i, j) => ({ key: `${j}`, name: i.name, grams: i.grams, per100: i.per100 })));
    setQuery('');
  };

  const results = useMemo(() => {
    const q = normalize(query);
    if (!q) return { quick: [], db: [] };
    const pool = [...custom.filter((f) => !f.mix || f.id !== editing?.id), ...FOODS];
    const seen = new Set();
    const quick = [];
    for (const f of pool) {
      const text = normalize(typeof f.name === 'string' ? f.name : `${f.name.en} ${f.name.ar}`);
      if (!text.includes(q) || seen.has(f.id)) continue;
      seen.add(f.id);
      quick.push(f);
      if (quick.length >= 8) break;
    }
    return { quick, db: db && query.trim().length >= 2 ? searchFoods(db, query, { limit: 5 }) : [] };
  }, [query, custom, db, editing]);

  const addIngredient = (food) => {
    const grams = food.serving || food.portions?.[0]?.grams || 100;
    setIngredients((list) => [...list, { key: `${Date.now()}-${list.length}`, name: food.name, grams, per100: per100Of(food) }]);
    setQuery('');
  };

  const totals = mixTotals(ingredients);
  const draft = useMemo(
    () => buildMixFood({ id: editing?.id, name: name.trim() || 'mix', ingredients, servings }),
    [editing, name, ingredients, servings],
  );
  const perServing = portion(draft, draft.serving);
  const canSave = name.trim().length > 0 && ingredients.some((i) => Number(i.grams) > 0);

  const save = (addNow) => {
    const food = buildMixFood({ id: editing?.id, name: name.trim(), ingredients, servings });
    setCustom(upsertCustom(custom, food));
    if (addNow) onAdd([{ name: food.name, foodId: food.id, ...portion(food, food.serving), source: 'mix' }]);
    toast(L('Saved to “My foods”', 'حُفظ في «أطعمتي»'));
    setEditing(null);
  };

  if (!editing) {
    return (
      <div className="space-y-3">
        <p className="text-sm">
          {L(
            'A dish or drink you make from several ingredients — a mulah, a juice — saved as one food with its numbers added up for you.',
            'طبق أو مشروب تصنعه من مكونات عدة — ملاح، عصير — يُحفظ كطعام واحد وتُجمع قيمه الغذائية تلقائياً.',
          )}
        </p>
        {mixes.map((food) => (
          <div key={food.id} className="card space-y-2">
            <div className="flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <p className="font-extrabold">{pick(food.name)}</p>
                <p className="muted text-sm">
                  {L(`Makes ${food.mix.servings} serving${food.mix.servings === 1 ? '' : 's'} · 1 serving = ${food.serving} g`, `يكفي ${food.mix.servings} ${food.mix.servings === 1 ? 'حصة' : 'حصص'} · الحصة = ${food.serving} جم`)}
                </p>
                <p className="muted tabular text-sm"><MacroText item={portion(food, food.serving)} /></p>
                <p className="muted mt-1 text-xs">
                  {(food.mix.ingredients || []).map((i) => `${pick(i.name)} ${Math.round(i.grams)} ${L('g', 'جم')}`).join(L(', ', '، '))}
                </p>
              </div>
              <button className="btn-ghost !px-2" aria-label={L('Edit', 'تعديل')} onClick={() => openEdit(food)}>
                <Pencil size={16} />
              </button>
              <button
                className="btn-ghost !px-2"
                aria-label={L('Delete', 'حذف')}
                onClick={async () => {
                  const ok = await confirm({ title: L(`Delete ${pick(food.name)}?`, `حذف ${pick(food.name)}؟`), body: L('The recipe and the food go. Foods already logged keep their numbers.', 'ستُحذف الوصفة والطعام. الأطعمة المسجلة سابقاً تحتفظ بقيمها.') });
                  if (ok) setCustom(custom.filter((f) => f.id !== food.id));
                }}
              >
                <Trash2 size={16} />
              </button>
            </div>
            <button className="btn-primary w-full" onClick={() => onAdd([{ name: food.name, foodId: food.id, ...portion(food, food.serving), source: 'mix' }])}>
              <Plus size={16} /> {L('Add one serving', 'أضف حصة واحدة')}
            </button>
          </div>
        ))}
        <button className="btn-soft w-full" onClick={openNew}>
          <Plus size={18} /> {L('New mix', 'خلطة جديدة')}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Field label={L('Name your mix', 'اسم الخلطة')}>
        <input className="input" placeholder={L('e.g. Mulah, Yogurt banana juice', 'مثال: ملاح، عصير زبادي بالموز والتمر')} value={name} onChange={(e) => setName(e.target.value)} />
      </Field>

      <div>
        <label className="relative block">
          <Search size={18} className="muted pointer-events-none absolute start-3 top-1/2 -translate-y-1/2" />
          <input className="input !ps-10" placeholder={L('Add an ingredient', 'أضف مكوّناً')} value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        {(results.quick.length > 0 || results.db.length > 0) && (
          <div className="card mt-2 divide-y divide-brand-900/10 !py-0 dark:divide-white/10">
            {[...results.quick, ...results.db].map((f) => (
              <button key={f.id} className="flex w-full items-center justify-between gap-3 py-2.5 text-start" onClick={() => addIngredient(f)}>
                <span className="min-w-0 truncate font-medium">{pick(f.name)}</span>
                <span className="muted tabular shrink-0 text-sm">{per100Of(f).kcal} {L('kcal / 100 g', 'سعرة / 100 جم')}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {ingredients.map((ing, i) => (
        <div key={ing.key} className="card flex items-center gap-2 !p-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{pick(ing.name)}</p>
            <p className="muted tabular text-xs"><MacroText item={portion({ ...ing.per100 }, ing.grams)} /></p>
          </div>
          <NumberInput
            className="!min-h-[40px] w-20 text-center"
            value={ing.grams}
            aria-label={L('Grams', 'الجرامات')}
            onChange={(v) => setIngredients((list) => list.map((x, j) => (j === i ? { ...x, grams: Number(v) || 0 } : x)))}
          />
          <span className="muted text-sm">{L('g', 'جم')}</span>
          <button className="btn-ghost !px-2" aria-label={L('Remove', 'حذف')} onClick={() => setIngredients((list) => list.filter((_, j) => j !== i))}>
            <X size={16} />
          </button>
        </div>
      ))}

      {ingredients.length > 0 && (
        <div className="card space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="font-bold">{L('The whole mix', 'الخلطة كاملة')}</p>
            <span className="muted tabular text-sm">{totals.grams} {L('g', 'جم')}</span>
          </div>
          <p className="tabular text-sm"><MacroText item={totals} /></p>
          <div className="flex items-center gap-2">
            <span className="text-sm">{L('Makes', 'تكفي')}</span>
            <NumberInput className="!min-h-[40px] w-20 text-center" value={servings} aria-label={L('Servings', 'الحصص')} onChange={(v) => setServings(Math.max(1, Number(v) || 1))} />
            <span className="text-sm">{L('servings', 'حصص')}</span>
            <span className="muted tabular ms-auto text-sm">{draft.serving} {L('g each', 'جم للحصة')}</span>
          </div>
          <p className="muted text-sm">
            {L('Per serving: ', 'في الحصة: ')}<span className="tabular"><MacroText item={perServing} /></span>
          </p>
        </div>
      )}

      <div className="flex gap-2">
        <button className="btn-soft flex-1" onClick={() => setEditing(null)}>{L('Back', 'رجوع')}</button>
        <button className="btn-soft flex-1" disabled={!canSave} onClick={() => save(false)}>
          <Check size={18} /> {L('Save', 'حفظ')}
        </button>
        <button className="btn-primary flex-[2]" disabled={!canSave} onClick={() => save(true)}>
          <Plus size={18} /> {L('Save & add a serving', 'احفظ وأضف حصة')}
        </button>
      </div>
    </div>
  );
}
