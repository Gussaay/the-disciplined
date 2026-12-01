// Matching a meal's logged entries back to the trainer-plan option the
// learner picked for that meal: for every added item, what was the plan
// target and what was actually eaten — and which items are not on the
// plan at all. Pure and tested; the Food page renders the result.
import { optionItems } from '../data/trainerPlan.js';

// Plan food key -> food-database ids that count as the same food, so a
// manually added food can match the plan item it belongs to.
export const PLAN_KEY_FOOD_IDS = {
  egg: ['egg'],
  baladi: ['bread_arabic'],
  qareesh: ['cottage_cheese'],
  foul: ['ful'],
  milk: ['milk_full', 'milk_low'],
  cheese: ['white_cheese', 'cheddar'],
  toast: ['bread_white'],
  chicken: ['chicken_breast', 'chicken_thigh'],
  meat: ['beef_lean', 'minced_beef'],
  rice: ['rice_white', 'rice_brown'],
  pasta: ['pasta'],
  fish: ['fish_white'],
  kofta: ['kofta'],
  liver: ['liver'],
  potatoOven: ['potato', 'sweet_potato'],
  potatoMash: ['potato'],
  banana: ['banana'],
  peanuts: ['peanuts'],
  orangeJuice: ['orange_juice'],
  juice: ['orange_juice'],
  honey: ['honey'],
  peanutButter: ['peanut_butter'],
  yoghurt: ['yogurt', 'greek_yogurt', 'laban'],
  cornflakes: ['cornflakes'],
  apple: ['apple'],
  tuna: ['tuna_can'],
  salad: ['tomato', 'cucumber'],
  veg: ['tomato', 'cucumber'],
};

const norm = (s) => String(s || '').trim().toLowerCase();
const namesOf = (name) => (typeof name === 'string' ? [norm(name)] : [norm(name?.en), norm(name?.ar)]).filter(Boolean);

/**
 * @param option  one TRAINER_PLAN option ({ items: [[key, grams], ...] })
 * @param entries the food-log entries of that one meal
 * @returns { plan, actual, entryPlan, missing }
 *   plan:      the option's items with target grams
 *   actual:    Map planIndex -> total grams logged for it
 *   entryPlan: Map entryId -> planIndex (entries absent here are off-plan)
 *   missing:   plan items with nothing logged ([{ name, grams }])
 */
export function matchPlanItems(option, entries) {
  const plan = optionItems(option);
  const actual = new Map();
  const entryPlan = new Map();
  for (const e of entries || []) {
    let idx = plan.findIndex((p) => e.key && p.key === e.key);
    if (idx < 0 && e.foodId) idx = plan.findIndex((p) => (PLAN_KEY_FOOD_IDS[p.key] || []).includes(e.foodId));
    if (idx < 0) {
      const names = namesOf(e.name);
      idx = plan.findIndex((p) => namesOf(p.name).some((n) => names.includes(n)));
    }
    if (idx >= 0) {
      entryPlan.set(e.id, idx);
      actual.set(idx, (actual.get(idx) || 0) + (Number(e.grams) || 0));
    }
  }
  const missing = plan.filter((p, i) => !actual.has(i)).map((p) => ({ name: p.name, grams: p.grams }));
  return { plan, actual, entryPlan, missing };
}
