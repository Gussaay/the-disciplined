import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_HABITS, addSession, agendaRecommendation, focusDayStatus, focusReview, formatClock, habitStats, nextAgendaAction,
  recoveryOffer, setFocusOutcome, setFocusPlan, timeLeftToday, todayHabitSummary, todayPercent, toggleHabit, weekKeys,
} from './agenda.js';

test('agenda helpers', () => {
  assert.deepEqual(timeLeftToday(new Date(2026, 11, 17, 17, 24)), { hours: 6, minutes: 36 });
  assert.equal(weekKeys('2026-12-17')[0], '2026-12-13');
  const h = { id: 'x', log: { '2026-12-15': { done: true, seconds: 60 }, '2026-12-16': { done: false }, '2026-12-17': { done: true, seconds: 120 } } };
  const s = habitStats(h, '2026-12-17');
  assert.equal(s.completed, 2); assert.equal(s.missed, 1); assert.equal(s.percent, 67);
  assert.equal(s.seconds, 180); assert.equal(s.averageSeconds, 90);
  assert.equal(todayPercent([h], '2026-12-17'), 100);
  assert.equal(toggleHabit([h], 'x', '2026-12-17')[0].log['2026-12-17'].done, false);
  assert.equal(formatClock(3661), '01:01:01');
});

const firstSeenOn = '2026-12-14'; // Monday
const today = '2026-12-17'; // Thursday
const earlier = '2026-12-16';
const walk = DEFAULT_HABITS.find(({ id }) => id === 'walk');
const daily = { weekdays: [0, 1, 2, 3, 4, 5, 6], minutes: 10, minimum: 'امشِ ٥ دقايق اليوم' };
const optedIn = (fields = daily, start = firstSeenOn, habit = walk) => setFocusPlan({ firstSeenOn }, habit, fields, start);

test('recovery never treats first install, legacy defaults or pre-opt-in dates as missed', () => {
  assert.equal(recoveryOffer(walk, {}, today), null);
  assert.equal(recoveryOffer(walk, optedIn(), firstSeenOn), null);
  assert.equal(recoveryOffer(walk, optedIn(), earlier), null); // First visit day doesn't count.
  assert.equal(recoveryOffer(walk, optedIn(daily, earlier), today), null);
});

test('recovery disappears after real activity today or a recent full or timed log', () => {
  for (const day of [earlier, today]) {
    for (const entry of [{ done: true }, { seconds: 23, done: false }]) {
      assert.equal(recoveryOffer({ ...walk, log: { [day]: entry } }, optedIn(), today), null);
    }
  }
  const offDayFull = { ...walk, log: { '2026-12-18': { done: true } } };
  assert.equal(recoveryOffer(offDayFull, optedIn({ ...daily, weekdays: [2, 3, 4, 6] }), '2026-12-19'), null);
});

test('recovery excludes off-plan weekdays, explicit skips and rest', () => {
  assert.equal(recoveryOffer(walk, optedIn({ ...daily, weekdays: [1, 3, 4] }), today), null);
  assert.equal(recoveryOffer(walk, optedIn({ ...daily, weekdays: [2, 3, 5] }), today), null); // Today is off-plan.
  for (const outcome of ['skipped', 'rest']) {
    const later = setFocusOutcome(optedIn(), walk, earlier, outcome);
    assert.equal(recoveryOffer(walk, later, today), null);
  }
  const sparse = optedIn({ ...daily, weekdays: [2, 4, 6] });
  assert.ok(recoveryOffer(walk, sparse, '2026-12-19')); // Tuesday and Thursday, not the intervening off-days.
  const offDay = setFocusOutcome(sparse, walk, earlier, 'rest');
  assert.equal(offDay, sparse);
});

test('exactly one recovery offer after two eligible unlogged days, stable after a storage round-trip', () => {
  const focus = optedIn();
  const offer = { habitId: walk.id, today, minimum: daily.minimum };
  assert.deepEqual(recoveryOffer(walk, focus, today), offer);
  assert.deepEqual(recoveryOffer(walk, JSON.parse(JSON.stringify(focus)), today), offer);
  const skipped = setFocusOutcome(focus, walk, today, 'skipped');
  assert.equal(recoveryOffer(walk, JSON.parse(JSON.stringify(skipped)), today), null);
  assert.deepEqual(recoveryOffer(walk, setFocusOutcome(skipped, walk, today, null), today), offer);
});

test('reduced completion is a separate local outcome and respects the full target', () => {
  const log = Object.freeze({ [firstSeenOn]: Object.freeze({ done: true, seconds: 60 }) });
  const habit = Object.freeze({ ...walk, log });
  const focus = optedIn();
  const reduced = setFocusOutcome(focus, habit, today, 'reduced');
  assert.deepEqual(reduced.outcomes, { walk: { [today]: 'reduced' } });
  assert.equal(reduced.plan, focus.plan);
  assert.equal(habit.log, log);
  assert.equal(log[today], undefined);
  assert.equal(habitStats(habit, today).completed, 1);
  assert.equal(recoveryOffer(habit, JSON.parse(JSON.stringify(reduced)), today), null);
  assert.equal(recoveryOffer(habit, reduced, '2026-12-18'), null);
  assert.equal(setFocusOutcome(reduced, habit, today, 'rest'), reduced);
  const [full] = toggleHabit([habit], habit.id, today);
  assert.equal(focusDayStatus(full, reduced, today), 'full');
});

test('next action is one link target and never re-offers an already logged or excused action', () => {
  const focus = optedIn();
  assert.deepEqual(nextAgendaAction(walk, focus, today), { habitId: 'walk', minutes: 10 });
  assert.equal(nextAgendaAction(walk, {}, today), null);
  assert.equal(nextAgendaAction(DEFAULT_HABITS.find(({ id }) => id === 'plan'), focus, today), null);
  assert.equal(nextAgendaAction(walk, optedIn({ ...daily, weekdays: [1] }), today), null);
  assert.equal(nextAgendaAction(toggleHabit([walk], walk.id, today)[0], focus, today), null);
  assert.equal(nextAgendaAction(addSession([walk], walk.id, 60, today)[0], focus, today), null);
  for (const status of ['reduced', 'skipped', 'rest']) {
    assert.equal(nextAgendaAction(walk, setFocusOutcome(focus, walk, today, status), today), null);
  }
});

test('setup excludes separate trackers and requires an explicit agenda-only custom habit', () => {
  const focus = optedIn();
  for (const id of ['wird', 'azkar', 'water']) {
    const habit = DEFAULT_HABITS.find((h) => h.id === id);
    assert.equal(setFocusPlan(focus, habit, daily, today), focus);
    const invalid = { ...focus, plan: { ...focus.plan, habitId: id } };
    assert.equal(nextAgendaAction(habit, invalid, today), null);
    assert.equal(recoveryOffer(habit, invalid, today), null);
  }
  const custom = { id: 'custom', log: {} };
  assert.equal(setFocusPlan(focus, custom, daily, today), focus);
  assert.equal(setFocusPlan(focus, walk, { ...daily, weekdays: [] }, today), focus);
  assert.equal(setFocusPlan(focus, walk, { ...daily, minimum: '   ' }, today), focus);
  const next = setFocusPlan(focus, custom, { ...daily, agendaOnly: true }, today);
  assert.deepEqual(nextAgendaAction(custom, next, today), { habitId: 'custom', minutes: 10 });
});

test('review begins after seven closed days and separates actual log types without changing earlier logs', () => {
  const dailyFocus = optedIn();
  const reduced = setFocusOutcome(dailyFocus, walk, today, 'reduced');
  const skipped = setFocusOutcome(reduced, walk, '2026-12-19', 'skipped');
  const focus = setFocusOutcome(skipped, walk, '2026-12-20', 'rest');
  const habit = { ...walk, log: {
    [firstSeenOn]: { done: true }, '2026-12-18': { seconds: 20 }, '2026-12-21': { done: true },
  } };
  assert.equal(focusReview(habit, focus, '2026-12-20'), null);
  assert.deepEqual(focusReview(habit, focus, '2026-12-21'), {
    start: firstSeenOn, end: '2026-12-20', planned: 7, logged: 3,
    counts: { full: 1, reduced: 1, timed: 1, skipped: 1, rest: 1, unlogged: 2 },
  });
  const threeDays = optedIn({ ...daily, weekdays: [1, 4, 6] });
  const sample = { ...walk, log: { [firstSeenOn]: { done: true }, [today]: { done: true }, '2026-12-18': { done: true } } };
  assert.equal(focusReview(sample, threeDays, '2026-12-21').planned, 3);
  assert.equal(focusReview(sample, threeDays, '2026-12-21').logged, 2);
  assert.equal(setFocusPlan(focus, habit, daily, '2026-12-21'), focus);
  const revised = setFocusPlan(focus, habit, { ...daily, minutes: 12 }, '2026-12-21');
  assert.equal(revised.plan.startedOn, '2026-12-21');
  assert.equal(revised.outcomes, focus.outcomes);
  assert.equal(focusReview(habit, revised, '2026-12-21'), null);
});


test('the recovery recommendation replaces the regular next action, then clears after a lighter session', () => {
  const focus = optedIn();
  assert.equal(agendaRecommendation(walk, focus, firstSeenOn)?.kind, 'planned');
  assert.deepEqual(agendaRecommendation(walk, focus, today), {
    kind: 'recovery', habitId: walk.id, today, minimum: daily.minimum,
  });
  assert.equal(agendaRecommendation(walk, setFocusOutcome(focus, walk, today, 'reduced'), today), null);
});

test('a reduced session is acknowledged in Today without counting as full or changing the full score', () => {
  const habits = DEFAULT_HABITS;
  const focus = optedIn();
  assert.deepEqual(todayHabitSummary(habits, focus, today), { full: 0, reduced: 0, remaining: 5 });
  const marked = setFocusOutcome(focus, walk, today, 'reduced');
  assert.deepEqual(todayHabitSummary(habits, marked, today), { full: 0, reduced: 1, remaining: 4 });
  assert.equal(todayPercent(habits, today), 0);
  const full = toggleHabit(habits, walk.id, today);
  assert.deepEqual(todayHabitSummary(full, marked, today), { full: 1, reduced: 0, remaining: 4 });
});
