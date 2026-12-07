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

test('numbers: the reason for digits-vs-words is the number-form note', () => {
  assert.equal(wordFixReason('ten', '10').kind, 'number');
  assert.equal(wordFixReason('10', 'ten').kind, 'number');
  assert.equal(wordFixReason('twenty-one', '21').kind, 'number');
  assert.equal(wordFixReason('first', '1st').kind, 'number');
  // …but a genuinely different number is still a wrong word.
  assert.equal(wordFixReason('ten', '9').kind, 'wrong');
});

test('numbers: the drill accepts the other form of a number', () => {
  assert.deepEqual(checkWordAttempt('ten', '10'), { ok: true, heard: 'ten' });
  assert.deepEqual(checkWordAttempt('10', 'ten'), { ok: true, heard: '10' });
  assert.equal(checkWordAttempt('one', 'won').ok, false); // homophone, not a digit
  assert.equal(checkWordAttempt('two', 'to').ok, false);
});

test('the drill names an unrelated word it heard instead of "nothing"', () => {
  const r = checkWordAttempt('ten', 'banana');
  assert.equal(r.ok, false);
  assert.equal(r.heard, 'banana'); // non-empty transcript: name it
});
