/**
 * Move food entries from one day to another in the food log
 * ({ [dayKey]: [entry, ...] }). Entries are moved unchanged — same object,
 * same meal, grams, source and id — and appended after the target day's
 * existing entries. Returns a new log object; the input is never mutated,
 * and a move that would change nothing returns the input itself.
 */
export function moveEntries(log, fromDay, toDay, ids) {
  if (!log || fromDay === toDay) return log;
  const source = log[fromDay] || [];
  if (!source.length) return log;
  const wanted = new Set(ids);
  const moved = source.filter((e) => wanted.has(e.id));
  if (!moved.length) return log;
  const rest = source.filter((e) => !wanted.has(e.id));
  const target = log[toDay] || [];
  return { ...log, [fromDay]: rest, [toDay]: [...target, ...moved] };
}
