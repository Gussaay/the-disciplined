import { test } from 'node:test';
import assert from 'node:assert';
import { parseIssues, writingScore, applyFix, segments } from './grammar.js';

test('parse issues from AI JSON', () => {
  const r = parseIssues('[{"original":"he go","correction":"he goes","type":"grammar","reason":"third person"}]');
  assert.equal(r.length, 1); assert.equal(r[0].type, 'grammar');
  assert.deepEqual(parseIssues('no json'), []);
});
test('score and apply', () => {
  const text = 'He go to school every day and he study hard.';
  const issues = parseIssues('[{"original":"He go","correction":"He goes","type":"grammar"}]');
  assert.ok(writingScore(text, issues) < 100);
  assert.equal(applyFix(text, issues[0]), 'He goes to school every day and he study hard.');
  assert.equal(segments(text, issues).filter(s => s.issue).length, 1);
});
