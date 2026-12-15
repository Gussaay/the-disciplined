import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newTask, cycleStatus, openTasks, tasksBlock, knowledgeBlock, qualityReviewPrompt } from './team.js';

test('task lifecycle cycles doing -> review -> done', () => {
  const t = newTask('  راجع البوابة ', 'research');
  assert.equal(t.text, 'راجع البوابة');
  assert.equal(cycleStatus(t).status, 'review');
  assert.equal(cycleStatus(cycleStatus(t)).status, 'done');
  assert.equal(openTasks([t, cycleStatus(cycleStatus(t))]).length, 1);
});
test('tasks block names owners and hides done', () => {
  const managers = [{ id: 'research', ar: 'مدير البحث' }];
  const block = tasksBlock([newTask('أ', 'research'), { ...newTask('ب', 'research'), status: 'done' }], managers);
  assert.match(block, /مدير البحث: أ/);
  assert.doesNotMatch(block, /: ب/);
  assert.equal(tasksBlock([], managers), '');
});
test('knowledge block only when library set', () => {
  assert.equal(knowledgeBlock({}), '');
  assert.match(knowledgeBlock({ knowledge: 'NICE NG51' }), /NICE NG51/);
});
test('quality review prompt forbids invented corrections', () => {
  const p = qualityReviewPrompt('t', 'x', 'y');
  assert.match(p.system, /رقيب الجودة/);
  assert.match(p.system, /Never invent/);
});
