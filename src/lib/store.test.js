import assert from 'node:assert/strict';
import test from 'node:test';
import { AGENDA_FOCUS_KEY, SYNC_KEYS, claimFor, exportAll, importAll, read, resetStore, write } from './store.js';

// These existing keys remain eligible for cloud backup and sync.
test('existing backed-up keys are synced to the cloud', () => {
  const recorded = [
    'profile', 'gymSessions', 'gymActive', 'gymPhotos', 'gymPlan', 'program', 'gymKeywords',
    'foodLog', 'foodCustom', 'foodPlan', 'foodMeals', 'foodMemory', 'trainerPlan',
    'weightLog', 'scales', 'water', 'tasks', 'taskSettings',
    'watch', 'watchLog', 'watchSettings', 'device',
    'prayerLog', 'prayerSettings', 'quran', 'azkarLog', 'tasbih', 'contacts',
    'english', 'words', 'difficultLines', 'wordsBank', 'wordBank', 'speakingLog', 'ownText',
    'engCharacter', 'shadowScores', 'shadowVideos', 'ieltsProgress', 'ieltsResults',
    'kegelLog', 'kegelLevel', 'aiKeys', 'settings',
  ];
  for (const key of recorded) assert.ok(SYNC_KEYS.includes(key), `${key} must be in SYNC_KEYS`);
  assert.equal(new Set(SYNC_KEYS).size, SYNC_KEYS.length, 'no duplicate sync keys');
});


test('private agenda notes stay on this device and do not follow an account switch', () => {
  resetStore();
  const focus = { plan: { minimum: 'A private note' }, outcomes: { walk: { '2026-12-17': 'reduced' } } };
  write(AGENDA_FOCUS_KEY, focus);
  assert.equal(SYNC_KEYS.includes(AGENDA_FOCUS_KEY), false);
  const backup = exportAll();
  assert.equal(Object.hasOwn(backup.data, AGENDA_FOCUS_KEY), false);
  assert.equal(importAll({ ...backup, data: { [AGENDA_FOCUS_KEY]: {} } }), 0);
  assert.equal(claimFor('first'), 'adopt');
  assert.equal(read(AGENDA_FOCUS_KEY), focus);
  assert.equal(claimFor('second'), 'reset');
  assert.equal(read(AGENDA_FOCUS_KEY), undefined);
  resetStore();
});
