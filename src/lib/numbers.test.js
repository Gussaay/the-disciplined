import { test } from 'node:test';
import assert from 'node:assert/strict';
import { numberValue, numbersEqual, phraseSpans, phraseValues } from './numbers.js';

test('digit strings and number words share one value', () => {
  assert.equal(numberValue('10'), 10);
  assert.equal(numberValue('ten'), 10);
  assert.equal(numberValue('2'), 2);
  assert.equal(numberValue('two'), 2);
  assert.equal(numberValue('zero'), 0);
  assert.equal(numberValue('1000'), 1000);
  assert.equal(numberValue('1,000'), 1000);
});

test('compounds parse, hyphenated-stripped or not', () => {
  assert.equal(numberValue('twentyone'), 21); // "twenty-one" after normalising
  assert.equal(numberValue('twenty'), 20);
  assert.equal(numberValue('onehundred'), 100);
  assert.equal(numberValue('twohundredfiftythree'), 253);
  assert.equal(numberValue('oneway'), null); // "one" + residue is not a number
});

test('ordinals: words and digit forms agree', () => {
  assert.equal(numberValue('first'), 1);
  assert.equal(numberValue('1st'), 1);
  assert.equal(numberValue('second'), 2);
  assert.equal(numberValue('2nd'), 2);
  assert.equal(numberValue('third'), 3);
  assert.equal(numberValue('3rd'), 3);
  assert.equal(numberValue('fifth'), 5);
  assert.equal(numberValue('eighth'), 8);
  assert.equal(numberValue('ninth'), 9);
  assert.equal(numberValue('twelfth'), 12);
  assert.equal(numberValue('twentieth'), 20);
  assert.equal(numberValue('twentyfirst'), 21);
});

test('homophones and look-alikes are NOT numbers', () => {
  assert.equal(numberValue('won'), null); // not "one"
  assert.equal(numberValue('to'), null); // not "two"
  assert.equal(numberValue('too'), null);
  assert.equal(numberValue('ate'), null); // not "eight"
  assert.equal(numberValue('tenant'), null); // "ten" + residue
  assert.equal(numberValue('often'), null);
  assert.equal(numberValue('banana'), null);
  assert.equal(numberValue(''), null);
  assert.equal(numbersEqual('one', 'won'), false);
  assert.equal(numbersEqual('two', 'to'), false);
  assert.equal(numbersEqual('eight', 'ate'), false);
  assert.equal(numbersEqual('ten', '10'), true);
  assert.equal(numbersEqual('ten', 'eleven'), false);
});

test('phrase spans cover multi-token numbers and lone digits', () => {
  assert.deepEqual(phraseSpans(['it', 'costs', 'twenty', 'one', 'pounds']), [null, null, 21, 21, null]);
  assert.deepEqual(phraseSpans(['at', '10', 'pm']), [null, 10, null]);
  assert.deepEqual(phraseSpans(['one', 'hundred', 'years']), [100, 100, null]);
  assert.deepEqual(phraseSpans(['no', 'numbers', 'here']), [null, null, null]);
  assert.deepEqual([...phraseValues(['she', 'has', 'three', 'cats', 'and', '1st', 'prize'])].sort((a, b) => a - b), [1, 3]);
});
