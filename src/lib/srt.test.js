import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mergeCues, parseSrt, youtubeId } from './srt.js';

const SRT = `1
00:00:01,000 --> 00:00:03,500
Good evening, and welcome

2
00:00:03,500 --> 00:00:06,000
to the <i>news</i> tonight.

3
00:00:06,200 --> 00:00:09,000
Our top story:
hospitals are changing.
`;

test('parseSrt reads cues with seconds and clean text', () => {
  const cues = parseSrt(SRT);
  assert.equal(cues.length, 3);
  assert.deepEqual(cues[0], { start: 1, end: 3.5, text: 'Good evening, and welcome' });
  assert.equal(cues[1].text, 'to the news tonight.');
  assert.equal(cues[2].text, 'Our top story: hospitals are changing.');
});

test('parseSrt tolerates junk and hour stamps', () => {
  const cues = parseSrt('garbage block\n\n00:01:00,000 --> 01:00:02,500\nLong video line');
  assert.equal(cues.length, 1);
  assert.equal(cues[0].start, 60);
  assert.equal(cues[0].end, 3602.5);
});

test('mergeCues joins fragments until a sentence ends', () => {
  const merged = mergeCues(parseSrt(SRT));
  assert.equal(merged.length, 2);
  assert.equal(merged[0].text, 'Good evening, and welcome to the news tonight.');
  assert.equal(merged[0].end, 6);
  assert.equal(merged[1].text, 'Our top story: hospitals are changing.');
});

test('mergeCues respects the time cap', () => {
  const cues = [
    { start: 0, end: 6, text: 'a long slow fragment' },
    { start: 6, end: 12, text: 'that keeps going' },
  ];
  assert.equal(mergeCues(cues).length, 2);
});

test('youtubeId extracts ids from every link shape', () => {
  assert.equal(youtubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=4s'), 'dQw4w9WgXcQ');
  assert.equal(youtubeId('https://youtu.be/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(youtubeId('https://www.youtube.com/shorts/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(youtubeId('dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(youtubeId('https://example.com/nope'), null);
});
