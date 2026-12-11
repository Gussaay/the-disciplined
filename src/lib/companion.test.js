import test from 'node:test';
import assert from 'node:assert/strict';
import { companionEntry, readCompanion } from './companion.js';

test('routes intents and gates DO behind approval', () => {
  const routed = readCompanion('{"intent":"do","title":"Call trainer","taskTitle":"Call the trainer"}');
  assert.equal(routed.intent, 'do');
  const entry = companionEntry('call my trainer tomorrow', routed, 123);
  assert.equal(entry.status, 'needs-approval');
  assert.equal(entry.source, 'companion-capture');
  assert.equal(readCompanion('{"intent":"hack"}'), null);
});
