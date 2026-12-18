import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BANK_KEY, BANK_META_KEY, INTERVALS, MAX_BOX, addWord, addWords, bankId, bankWordSet,
  dueWords, migrate, migrateWordBank, newWords, removeWord, reviewWord, withMeaning,
  wordStats, wordsFromText,
} from './wordBank.js';
import { read, resetStore, write } from './store.js';

// The three old stores, in the shapes the app actually wrote them.
const OLD_WORDS = {
  'A2:journey': { id: 'A2:journey', word: 'journey', ar: 'رحلة', ex: 'The journey was long.', box: 3, due: '2026-12-20', seen: 4 },
  'A2:healthy': { id: 'A2:healthy', word: 'healthy', ar: 'صحي', ex: 'Eat healthy food.', box: 2, due: '2026-12-19', seen: 2 },
  'my:improve': { id: 'my:improve', word: 'improve', ar: 'يحسّن', ex: '', box: 1, due: '2026-12-18', seen: 1 },
};
const OLD_BANK = [
  { id: 'bank:healthy', word: 'healthy', meaning: '', example: '', addedAt: '2026-12-01', dueAt: '2026-12-10', box: 1 },
  { id: 'bank:weight', word: 'weight', meaning: 'وزن', example: 'What is your weight?', addedAt: '2026-12-02', dueAt: '2026-12-11', box: 2 },
];
const OLD_KNOWN = { weight: true, finish: true, improve: false };
const TODAY = '2026-12-18';

test('1. every word of the old list is in the bank once, with its box and due date', () => {
  const bank = migrate({ words: OLD_WORDS, today: TODAY });
  for (const old of Object.values(OLD_WORDS)) {
    const hits = bank.filter((e) => e.id === bankId(old.word));
    assert.equal(hits.length, 1, `${old.word} appears once`);
    assert.equal(hits[0].word, old.word);
    assert.equal(hits[0].box, old.box, `${old.word} keeps its box`);
    assert.equal(hits[0].dueAt, old.due, `${old.word} keeps its due date`);
    assert.equal(hits[0].meaning, old.ar);
    assert.equal(hits[0].seen, old.seen);
  }
  // the id prefix decides the source: a level list is a starter, "my:" is his own
  assert.equal(bank.find((e) => e.word === 'journey').source, 'starter');
  assert.equal(bank.find((e) => e.word === 'improve').source, 'own');
});

test('2. every word of the old bank is in the bank once, with its box and due date', () => {
  const bank = migrate({ wordsBank: OLD_BANK, today: TODAY });
  for (const old of OLD_BANK) {
    const hits = bank.filter((e) => e.id === bankId(old.word));
    assert.equal(hits.length, 1, `${old.word} appears once`);
    assert.equal(hits[0].box, old.box);
    assert.equal(hits[0].dueAt, old.dueAt);
    assert.equal(hits[0].meaning, old.meaning);
    assert.equal(hits[0].source, 'saved');
  }
});

test('3. the ✓ ticks come in: new ones at box 2 due in two days, existing ones untouched', () => {
  const bank = migrate({ words: OLD_WORDS, wordsBank: OLD_BANK, core4000Known: OLD_KNOWN, today: TODAY });
  // finish was only a tick: it enters at box 2, due today + 2, with no meaning
  const finish = bank.find((e) => e.word === 'finish');
  assert.ok(finish, 'a ticked word is in the bank');
  assert.equal(finish.box, 2);
  assert.equal(finish.dueAt, '2026-12-20');
  assert.equal(finish.source, 'core4000');
  assert.equal(finish.meaning, '');
  assert.equal(finish.example, '');
  // weight was already in the old bank at box 2, due 12-11: a tick must not move it
  const weight = bank.find((e) => e.word === 'weight');
  assert.equal(weight.box, 2);
  assert.equal(weight.dueAt, '2026-12-11');
  // a false tick is not a word
  assert.equal(bank.filter((e) => e.word === 'improve').length, 1);
});

test('4. a word in more than one store is one entry, at the highest box', () => {
  const bank = migrate({ words: OLD_WORDS, wordsBank: OLD_BANK, core4000Known: OLD_KNOWN, today: TODAY });
  const healthy = bank.filter((e) => e.id === bankId('healthy'));
  assert.equal(healthy.length, 1, 'healthy is one entry');
  assert.equal(healthy[0].box, 2, 'the highest box wins (words had 2, the old bank had 1)');
  assert.equal(healthy[0].dueAt, '2026-12-19', 'and the due date is the one that box had');
  assert.equal(healthy[0].meaning, 'صحي', 'the first non-empty meaning wins, and words is read first');
  assert.equal(healthy[0].example, 'Eat healthy food.');

  // equal boxes keep the nearer due date
  const tie = migrate({
    words: { 'A1:go': { word: 'go', ar: '', ex: '', box: 2, due: '2026-12-25' } },
    wordsBank: [{ word: 'go', meaning: '', example: '', box: 2, dueAt: '2026-12-19' }],
    today: TODAY,
  });
  assert.equal(tie.length, 1);
  assert.equal(tie[0].dueAt, '2026-12-19');
});

test('5. running the migration twice changes nothing, and the old stores are never written', () => {
  resetStore();
  write('words', OLD_WORDS);
  write('wordsBank', OLD_BANK);
  write('core4000Known', OLD_KNOWN);

  assert.equal(migrateWordBank({ today: TODAY }), true, 'the first run migrates');
  const once = read(BANK_KEY);
  const wordsBefore = read('words');
  const bankBefore = read('wordsBank');
  const knownBefore = read('core4000Known');
  assert.ok(once.length > 0);
  assert.ok(read(BANK_META_KEY).migratedAt, 'the flag is written');

  assert.equal(migrateWordBank({ today: TODAY }), false, 'the second run does nothing');
  assert.deepEqual(read(BANK_KEY), once, 'the bank is unchanged');
  assert.deepEqual(read('words'), wordsBefore, 'the old words store is untouched');
  assert.deepEqual(read('wordsBank'), bankBefore, 'the old bank store is untouched');
  assert.deepEqual(read('core4000Known'), knownBefore, 'the old ticks are untouched');
});

test('6. review, due, new and stats give the old answers on the old shape', () => {
  // the ladder is the one english.js had: known climbs, anything else restarts
  assert.deepEqual(INTERVALS, [0, 1, 2, 4, 7, 15, 30]);
  assert.equal(MAX_BOX, 6);
  let card = { id: bankId('journey'), word: 'journey', box: 0, dueAt: TODAY, seen: 0 };
  card = reviewWord(card, true, TODAY);
  assert.equal(card.box, 1);
  assert.equal(card.dueAt, '2026-12-19');
  card = reviewWord(card, true, '2026-12-19');
  assert.equal(card.box, 2);
  assert.equal(card.dueAt, '2026-12-21');
  card = reviewWord({ ...card, box: MAX_BOX }, true, TODAY);
  assert.equal(card.box, MAX_BOX, 'the top box is the ceiling');
  card = reviewWord(card, false, TODAY);
  assert.equal(card.box, 1, 'a forgotten word restarts at box 1');
  assert.equal(card.dueAt, '2026-12-19');

  // due: only what the day has come for, lowest box first
  let bank = addWord([], 'apple', { dueAt: '2026-12-01' });
  bank = addWord(bank, 'banana', { dueAt: '2026-12-01' });
  bank = bank.map((e) => (e.word === 'banana' ? reviewWord(e, true, '2026-12-01') : e));
  assert.deepEqual(dueWords(bank, '2026-12-01').map((e) => e.word), ['apple']);
  assert.deepEqual(dueWords(bank, '2026-12-03').map((e) => e.word), ['apple', 'banana']);
  assert.deepEqual(dueWords(null, '2026-12-03'), []);

  // new: the level's list minus what the bank has, five by default
  const list = Array.from({ length: 9 }, (_, i) => ({ id: `A2:w${i}`, word: `word${i}`, ar: 'x', ex: '' }));
  assert.equal(newWords(list, [], 5).length, 5, 'five new words a day, unchanged');
  assert.equal(newWords(list, addWord([], 'word0'), 10).length, 8, 'the bank word is not offered again');
  assert.ok(!newWords(list, addWord([], 'word0')).some((w) => w.word === 'word0'));

  // stats: the same thresholds as before
  const stats = wordStats([
    { box: 0 }, { box: 3 }, { box: 4 }, { box: 6 }, { box: 6 },
  ]);
  assert.deepEqual(stats, { total: 5, learning: 2, known: 3, mastered: 2 });
});

// --- the parts carried over from wordsBank.test.js -------------------------

test('adding a word creates a box-1 entry due today; duplicates are a no-op', () => {
  const bank = addWord([], 'Journey', { addedAt: '2026-12-01' });
  assert.equal(bank.length, 1);
  assert.equal(bank[0].id, bankId('journey'));
  assert.equal(bank[0].word, 'Journey');
  assert.equal(bank[0].box, 1);
  assert.equal(bank[0].dueAt, '2026-12-01');
  assert.equal(bank[0].source, 'own');
  assert.equal(addWord(bank, 'journey', { addedAt: '2026-12-02' }), bank, 'same array back for a duplicate');
  assert.deepEqual(addWord([], '   '), []);
});

test('a word added with a source and a box keeps both', () => {
  const bank = addWords([], [{ word: 'healthy', ar: 'صحي', ex: 'Eat healthy.' }], { source: 'starter', box: 0, dueAt: '2026-12-18' });
  assert.equal(bank[0].source, 'starter');
  assert.equal(bank[0].box, 0);
  assert.equal(bank[0].dueAt, '2026-12-18');
  assert.equal(bank[0].meaning, 'صحي');
  assert.equal(bank[0].example, 'Eat healthy.');
});

test('the meaning fetched once is cached on the entry', () => {
  let bank = addWord([], 'journey', { addedAt: '2026-12-01' });
  bank = withMeaning(bank, bankId('journey'), { meaning: 'رحلة', example: 'The journey was long.' });
  assert.equal(bank[0].meaning, 'رحلة');
  assert.equal(bank[0].example, 'The journey was long.');
});

test('removing a word drops only it', () => {
  let bank = addWord([], 'apple');
  bank = addWord(bank, 'banana');
  assert.deepEqual(removeWord(bank, bankId('apple')).map((e) => e.word), ['banana']);
  assert.equal(bankWordSet(bank).has('banana'), true);
});

test('new words from a transcript: content words only, longest first, bank words excluded', () => {
  const bank = addWord([], 'beautiful');
  const found = wordsFromText(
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
  assert.equal(wordsFromText(many, [], 3).length, 3);
  assert.deepEqual(wordsFromText(null, null), []);
  assert.deepEqual(wordsFromText(['the and or but'], []), []);
});
