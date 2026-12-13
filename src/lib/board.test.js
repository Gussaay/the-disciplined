import { test } from 'node:test';
import assert from 'node:assert';
import { MANAGERS, boardPrompt, transcriptOf } from './board.js';

test('five managers, prompts carry topic and transcript', () => {
  assert.equal(MANAGERS.length, 5);
  const p = boardPrompt(MANAGERS[0], 'pricing', 'Research Manager: gates first');
  assert.match(p.prompt, /pricing/);
  assert.match(p.prompt, /gates first/);
  assert.equal(transcriptOf([{ name: 'A', text: 'hi' }]), 'A: hi');
});
