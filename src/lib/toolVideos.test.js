import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TOOL_VIDEOS, ROUTINE_VIDEOS, BW_EXERCISE_VIDEOS } from '../data/toolVideos.js';

const ALL = { ...TOOL_VIDEOS, ...ROUTINE_VIDEOS, ...BW_EXERCISE_VIDEOS };
const ID_RE = /^[A-Za-z0-9_-]{11}$/;

test('every training video has a valid YouTube id', () => {
  assert.ok(Object.keys(ALL).length >= 40);
  for (const [key, v] of Object.entries(ALL)) {
    assert.match(v.youtubeId, ID_RE, `${key}: bad youtubeId ${v.youtubeId}`);
    assert.ok(v.title && v.channel, `${key}: missing title/channel`);
  }
});

test('start, when present, is a non-negative integer number of seconds', () => {
  for (const [key, v] of Object.entries(ALL)) {
    if (v.start == null) continue;
    assert.ok(Number.isInteger(v.start) && v.start >= 0, `${key}: bad start ${v.start}`);
  }
});

test('clips are bilingual, integer-timestamped and sorted ascending', () => {
  for (const [key, v] of Object.entries(ALL)) {
    if (!v.clips) continue;
    assert.ok(Array.isArray(v.clips) && v.clips.length > 0, `${key}: empty clips`);
    let prev = -1;
    for (const c of v.clips) {
      assert.ok(Number.isInteger(c.start) && c.start >= 0, `${key}: bad clip start ${c.start}`);
      assert.ok(c.start > prev, `${key}: clips not strictly ascending at ${c.start}`);
      prev = c.start;
      assert.ok(c.en && c.ar, `${key}: clip at ${c.start} missing en/ar label`);
    }
  }
});

test('the must-cover variation clips are present', () => {
  const lat = TOOL_VIDEOS.lat_pulldown;
  assert.equal(lat.start, 10);
  const latLabels = lat.clips.map((c) => c.en);
  assert.ok(latLabels.some((s) => s.includes('Close grip')), 'lat pulldown: close-grip clip');
  assert.ok(latLabels.some((s) => s.includes('Wide grip')), 'lat pulldown: wide-grip clip');
  const db = TOOL_VIDEOS.dumbbells;
  assert.ok(db.clips.some((c) => c.en === 'Dumbbell chest press' && c.start === 56), 'dumbbells: chest press clip');
});
