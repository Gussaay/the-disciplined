import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BANK_INTERVALS, addBankWord, bankId, dueBankWords, newWordsFromText,
  removeBankWord, reviewBankWord, withBankMeaning,
} from './wordsBank.js';

test('adding a word creates a box-1 entry due today; duplicates are a no-op', () => {
  const bank = addBankWord([], 'Journey', '2026-12-01');
  assert.equal(bank.length, 1);
  assert.deepEqual(bank[0], {
    id: bankId('journey'), word: 'Journey', meaning: '', example: '',
    addedAt: '2026-12-01', dueAt: '2026-12-01', box: 1,
  });
  assert.equal(addBankWord(bank, 'journey', '2026-12-02'), bank, 'same array back for a duplicate');
  assert.deepEqual(addBankWord([], '   '), []);
});

test('the meaning fetched once is cached on the entry', () => {
  let bank = addBankWord([], 'journey', '2026-12-01');
  bank = withBankMeaning(bank, bankId('journey'), { meaning: 'رحلة', example: 'The journey was long.' });
  assert.equal(bank[0].meaning, 'رحلة');
  assert.equal(bank[0].example, 'The journey was long.');
});

test('the Leitner ladder: known climbs 1→5 with 1/2/4/7/15-day gaps, forgotten restarts', () => {
  assert.deepEqual(BANK_INTERVALS, { 1: 1, 2: 2, 3: 4, 4: 7, 5: 15 });
  let bank = addBankWord([], 'journey', '2026-12-01');
  const id = bankId('journey');
  bank = reviewBankWord(bank, id, true, '2026-12-01');
  assert.equal(bank[0].box, 2);
  assert.equal(bank[0].dueAt, '2026-12-03');
  bank = reviewBankWord(bank, id, true, '2026-12-03');
  assert.equal(bank[0].box, 3);
  assert.equal(bank[0].dueAt, '2026-12-07');
  bank = reviewBankWord(bank, id, true, '2026-12-07');
  bank = reviewBankWord(bank, id, true, '2026-12-14');
  assert.equal(bank[0].box, 5);
  assert.equal(bank[0].dueAt, '2026-12-29');
  bank = reviewBankWord(bank, id, true, '2026-12-29');
  assert.equal(bank[0].box, 5, 'box 5 is the top');
  bank = reviewBankWord(bank, id, false, '2026-12-29');
  assert.equal(bank[0].box, 1);
  assert.equal(bank[0].dueAt, '2026-12-30');
});

test('due words are those whose day has come, oldest first', () => {
  let bank = addBankWord([], 'apple', '2026-12-01');
  bank = addBankWord(bank, 'banana', '2026-12-01');
  bank = reviewBankWord(bank, bankId('banana'), true, '2026-12-01'); // due 12-03
  assert.deepEqual(dueBankWords(bank, '2026-12-01').map((e) => e.word), ['apple']);
  assert.deepEqual(dueBankWords(bank, '2026-12-03').map((e) => e.word), ['apple', 'banana']);
  assert.deepEqual(dueBankWords(null, '2026-12-03'), []);
});

test('removing a word drops only it', () => {
  let bank = addBankWord([], 'apple', '2026-12-01');
  bank = addBankWord(bank, 'banana', '2026-12-01');
  assert.deepEqual(removeBankWord(bank, bankId('apple')).map((e) => e.word), ['banana']);
});

test('new words from a transcript: content words only, longest first, bank words excluded', () => {
  const bank = addBankWord([], 'beautiful', '2026-12-01');
  const found = newWordsFromText(
    ['The beautiful mountains are wonderful and the weather is beautiful', 'Mountains wonderful mountains everywhere'],
    bank,
  );
  const words = found.map((f) => f.word);
  assert.ok(!words.includes('beautiful'), 'already in the bank');
  assert.ok(!words.includes('the') && !words.includes('are'), 'glue words excluded');
  assert.equal(words[0], 'everywhere', 'longest first');
  assert.ok(words.indexOf('wonderful') < words.indexOf('mountains'), 'equal length: rarer first');
  assert.ok(words.includes('wonderful') && words.includes('weather'));
  assert.equal(found.find((f) => f.word === 'mountains').count, 3);
});

test('new words respect the limit and handle junk', () => {
  const many = ['elephant giraffe buffalo kangaroo octopus dolphin penguin leopard'];
  assert.equal(newWordsFromText(many, [], 3).length, 3);
  assert.deepEqual(newWordsFromText(null, null), []);
  assert.deepEqual(newWordsFromText(['the and or but'], []), []);
});
