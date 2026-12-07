import test from 'node:test';
import assert from 'node:assert/strict';
import { CHARACTERS, DEFAULT_CHARACTER_ID, characterById, pitchFor, reactionForFeedback } from './characters.js';

test('four original characters: two men, two women, unique ids', () => {
  assert.equal(CHARACTERS.length, 4);
  assert.equal(new Set(CHARACTERS.map((c) => c.id)).size, 4);
  assert.equal(CHARACTERS.filter((c) => c.gender === 'male').length, 2);
  assert.equal(CHARACTERS.filter((c) => c.gender === 'female').length, 2);
  for (const c of CHARACTERS) {
    assert.ok(c.name.en && c.name.ar, `${c.id} has both names`);
    assert.ok(c.skin && c.hair && c.shirt, `${c.id} has a palette`);
  }
});

test('the stored choice resolves, and anything unknown falls back to the default', () => {
  assert.equal(characterById('nour').name.en, 'Nour');
  assert.equal(characterById(undefined).id, DEFAULT_CHARACTER_ID);
  assert.equal(characterById('nobody').id, DEFAULT_CHARACTER_ID);
  assert.equal(characterById(DEFAULT_CHARACTER_ID).id, DEFAULT_CHARACTER_ID);
});

test('feedback reaction: few fixes is happy, a long list is encouraging, never negative', () => {
  assert.equal(reactionForFeedback(0), 'happy');
  assert.equal(reactionForFeedback(2), 'happy');
  assert.equal(reactionForFeedback(3), 'encouraging');
  assert.equal(reactionForFeedback(9), 'encouraging');
  assert.equal(reactionForFeedback(undefined), 'happy');
});

test('pitch follows gender: women higher, men lower', () => {
  assert.ok(pitchFor(characterById('sara')) > 1);
  assert.ok(pitchFor(characterById('omar')) < 1);
});
