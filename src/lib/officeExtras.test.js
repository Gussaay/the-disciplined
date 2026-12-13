import { test } from 'node:test';
import assert from 'node:assert';
import { TEMPLATES, skillsBlock, thinkingBlock } from './officeExtras.js';

test('templates and blocks', () => {
  assert.ok(TEMPLATES.length >= 5);
  assert.match(skillsBlock(['concise']), /two lines/);
  assert.equal(skillsBlock([]), '');
  assert.match(thinkingBlock('deep'), /alternatives/);
});
