import assert from 'node:assert/strict';
import test from 'node:test';
import { SYNC_KEYS } from './store.js';

// Every kind of data the person records must be in SYNC_KEYS, so it is kept
// on the phone (localStorage) AND mirrored to Firebase — never held only in
// app memory or only on the device. `device` (this phone's watch pairing)
// is the one deliberate exception.
test('all recorded data keys are synced to the cloud', () => {
  const recorded = [
    'profile', 'gymSessions', 'gymActive', 'gymPhotos', 'gymPlan', 'program', 'gymKeywords',
    'foodLog', 'foodCustom', 'foodPlan', 'foodMeals', 'foodMemory', 'trainerPlan',
    'weightLog', 'scales', 'water', 'tasks', 'taskSettings',
    'watch', 'watchLog', 'watchSettings',
    'prayerLog', 'prayerSettings', 'quran', 'azkarLog', 'tasbih', 'contacts',
    'english', 'words', 'difficultLines', 'wordsBank', 'speakingLog', 'ownText',
    'engCharacter', 'shadowScores', 'shadowVideos', 'ieltsProgress', 'ieltsResults',
    'kegelLog', 'kegelLevel', 'aiKeys', 'settings',
  ];
  for (const key of recorded) assert.ok(SYNC_KEYS.includes(key), `${key} must be in SYNC_KEYS`);
  assert.ok(!SYNC_KEYS.includes('device'), 'device pairing stays on the phone');
  assert.equal(new Set(SYNC_KEYS).size, SYNC_KEYS.length, 'no duplicate sync keys');
});
