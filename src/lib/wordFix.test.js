import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkWordAttempt, sameRootForm, skeletonOf, stemOf, wordFixReason } from './wordFix.js';

test('stems strip suffixes and undo doubling', () => {
  assert.equal(stemOf('walked'), 'walk');
  assert.equal(stemOf('playing'), 'play');
  assert.equal(stemOf('stopped'), 'stop');
  assert.equal(stemOf('bigger'), 'big');
  assert.equal(stemOf('class'), 'class'); // never cla + s
});

test('skeletons drop vowels after the first letter', () => {
  assert.equal(skeletonOf('meet'), 'mt');
  assert.equal(skeletonOf('met'), 'mt');
  assert.equal(skeletonOf('sing'), skeletonOf('sang'));
});

test('same-root forms are recognised, strangers are not', () => {
  assert.equal(sameRootForm('met', 'meet'), true); // irregular past
  assert.equal(sameRootForm('walk', 'walked'), true);
  assert.equal(sameRootForm('play', 'playing'), true);
  assert.equal(sameRootForm('big', 'bigger'), true);
  assert.equal(sameRootForm('cat', 'dog'), false);
  assert.equal(sameRootForm('met', 'met'), false); // identical is not a "form"
});

test('the local reason sorts missing, form, close and wrong', () => {
  assert.deepEqual(wordFixReason('will', null), { kind: 'missing', target: 'will', heard: null });
  assert.equal(wordFixReason('met', 'meet').kind, 'form');
  assert.equal(wordFixReason('seas', 'seize').kind, 'close'); // Soundex twins
  assert.equal(wordFixReason('phone', 'fone').kind, 'close'); // spelled as it sounds
  assert.equal(wordFixReason('eight', 'banana').kind, 'wrong');
});

test('the say-the-word drill accepts the word inside a phrase', () => {
  assert.deepEqual(checkWordAttempt('met', 'i met him'), { ok: true, heard: 'met' });
  assert.deepEqual(checkWordAttempt('Met', 'met'), { ok: true, heard: 'met' });
});

test('the drill names the closest thing heard, or nothing', () => {
  const miss = checkWordAttempt('met', 'meet');
  assert.equal(miss.ok, false);
  assert.equal(miss.heard, 'meet');
  assert.deepEqual(checkWordAttempt('met', ''), { ok: false, heard: null });
  assert.deepEqual(checkWordAttempt('met', '   '), { ok: false, heard: null });
});
