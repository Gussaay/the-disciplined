// One search across every food source: my foods/mixes, quick list,
// saved meals, and the nutrition database. Pure, so it is tested.
const nameOf = (f) => (typeof f?.name === 'string' ? f.name : `${f?.name?.en || ''} ${f?.name?.ar || ''}`);
const norm = (s) => String(s || '').toLowerCase().replace(/[ً-ٰٟ]/g, '').trim();

export function unifiedFoodSearch(query, { custom = [], foods = [], meals = [], dbFoods = [] } = {}, limit = 8) {
  const q = norm(query);
  if (!q) return { mine: [], list: [], meals: [], database: [], total: 0 };
  const match = (f) => norm(nameOf(f)).includes(q);
  const mine = custom.filter(match).slice(0, limit);
  const list = foods.filter(match).slice(0, limit);
  const mealHits = meals.filter((m) => norm(m.name).includes(q)
    || (m.items || []).some((i) => norm(nameOf(i)).includes(q))).slice(0, limit);
  const database = dbFoods.filter(match).slice(0, limit);
  return {
    mine, list, meals: mealHits, database,
    total: mine.length + list.length + mealHits.length + database.length,
  };
}
