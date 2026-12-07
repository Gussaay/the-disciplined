import test from 'node:test';
import assert from 'node:assert/strict';
import { difficultId, dueDifficultLines, recordDifficultLine, removeDifficultLine } from './difficult.js';

const attempt = (over = {}) => ({
  videoId: 'video-1', index: 3, text: 'She sells sea shells', score: 0.4, passed: false, at: '2026-12-01', ...over,
});

test('a failed attempt adds the line with its score and text', () => {
  const list = recordDifficultLine([], attempt());
  assert.equal(list.length, 1);
  assert.equal(list[0].id, difficultId('video-1', 3));
  assert.equal(list[0].best, 0.4);
  assert.equal(list[0].text, 'She sells sea shells');
});

test('a repeat failure keeps the BEST score ever seen', () => {
  let list = recordDifficultLine([], attempt({ score: 0.55 }));
  list = recordDifficultLine(list, attempt({ score: 0.3, at: '2026-12-02' }));
  assert.equal(list.length, 1);
  assert.equal(list[0].best, 0.55);
  assert.equal(list[0].at, '2026-12-02');
  list = recordDifficultLine(list, attempt({ score: 0.65, at: '2026-12-03' }));
  assert.equal(list[0].best, 0.65);
});

test('a passed attempt removes the line, and only that line', () => {
  let list = recordDifficultLine([], attempt());
  list = recordDifficultLine(list, attempt({ index: 4, text: 'Another line' }));
  list = recordDifficultLine(list, attempt({ passed: true, score: 0.9 }));
  assert.equal(list.length, 1);
  assert.equal(list[0].index, 4);
});

test('passing a line that was never difficult changes nothing', () => {
  const list = recordDifficultLine([], attempt({ index: 9 }));
  const after = recordDifficultLine(list, attempt({ index: 2, passed: true, score: 1 }));
  assert.deepEqual(after, list);
});

test('manual remove drops the entry by id', () => {
  const list = recordDifficultLine([], attempt());
  assert.deepEqual(removeDifficultLine(list, difficultId('video-1', 3)), []);
  assert.deepEqual(removeDifficultLine(list, 'nope'), list);
});

test('due lines come worst-score first and respect the limit', () => {
  let list = [];
  list = recordDifficultLine(list, attempt({ index: 1, score: 0.6 }));
  list = recordDifficultLine(list, attempt({ index: 2, score: 0.2 }));
  list = recordDifficultLine(list, attempt({ index: 3, score: 0.45 }));
  const due = dueDifficultLines(list, 2);
  assert.deepEqual(due.map((e) => e.index), [2, 3]);
});

test('the list is capped, dropping the stalest entries', () => {
  let list = [];
  for (let i = 0; i < 120; i++) {
    list = recordDifficultLine(list, attempt({ index: i, at: `2026-11-${String(1 + (i % 28)).padStart(2, '0')}` }));
  }
  assert.equal(list.length, 100);
});

test('junk input is treated as an empty list', () => {
  assert.deepEqual(recordDifficultLine(null, attempt()).length, 1);
  assert.deepEqual(dueDifficultLines(undefined), []);
  assert.deepEqual(removeDifficultLine('nope', 'x'), []);
});
