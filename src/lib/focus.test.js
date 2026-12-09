import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GIFTS, pickGift, remainingMs, phaseLeft, formatClock, focusStats, giftById } from './focus.js';

test('pickGift walks the weights and stays inside the pool', () => {
  assert.equal(pickGift(() => 0).id, 'fish'); // first common
  assert.equal(pickGift(() => 0.999).id, 'trophy'); // last legendary
  const mid = pickGift(() => 0.5);
  assert.ok(GIFTS.some((g) => g.id === mid.id));
  // A legendary needs a roll in the last 4 of 125.
  assert.equal(pickGift(() => 120.9 / 125).rarity, 'legendary');
  assert.equal(pickGift(() => 100 / 125).rarity, 'rare');
  assert.equal(giftById('crown').icon, 'Crown');
  assert.equal(giftById('nope'), null);
});

test('the countdown reads the stored endAt, and pause freezes it', () => {
  const now = 1_700_000_000_000;
  const active = { phase: 'focus', endAt: now + 90_000, totalSec: 1500, paused: false };
  assert.equal(remainingMs(active, now), 90_000);
  assert.equal(remainingMs(active, now + 200_000), 0); // never negative
  assert.ok(Math.abs(phaseLeft(active, now) - 0.06) < 0.001);
  const paused = { ...active, paused: true, remainingMs: 42_000 };
  assert.equal(remainingMs(paused, now + 999_999), 42_000);
  assert.equal(remainingMs(null, now), 0);
});

test('formatClock renders mm:ss with a ceiling second', () => {
  assert.equal(formatClock(25 * 60000), '25:00');
  assert.equal(formatClock(61_000), '01:01');
  assert.equal(formatClock(500), '00:01');
  assert.equal(formatClock(0), '00:00');
});

test('focusStats sums today and the week and counts the streak', () => {
  const now = new Date(2026, 11, 9, 12, 0); // 2026-12-09
  const history = [
    { key: '2026-12-09', minutes: 25 },
    { key: '2026-12-09', minutes: 50 },
    { key: '2026-12-08', minutes: 25 },
    { key: '2026-12-07', minutes: 25 },
    { key: '2026-11-20', minutes: 90 }, // outside the week
  ];
  const s = focusStats(history, now);
  assert.equal(s.todayMin, 75);
  assert.equal(s.todaySessions, 2);
  assert.equal(s.weekMin, 125);
  assert.equal(s.streak, 3);
  assert.equal(s.totalSessions, 5);
  assert.deepEqual(focusStats([], now), { todayMin: 0, todaySessions: 0, weekMin: 0, streak: 0, totalSessions: 0 });
});
