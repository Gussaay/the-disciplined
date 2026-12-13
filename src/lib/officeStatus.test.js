import { test } from 'node:test';
import assert from 'node:assert';
import { daysAgo, statusBlock, fetchOfficeStatus } from './officeStatus.js';

test('daysAgo and status block', () => {
  assert.equal(daysAgo(new Date(Date.now() - 2 * 86400000).toISOString()), 2);
  const b = statusBlock({ pedia: { siteUp: true, lastPush: new Date().toISOString(), openIssues: 3 } });
  assert.match(b, /pedia: site up, live version unknown, last code push today, open issues 3/);
});
test('fetch status with stub', async () => {
  const stub = async (url) => url.includes('api.github.com')
    ? { ok: true, json: async () => ({ pushed_at: new Date().toISOString(), open_issues_count: 1 }) }
    : { ok: true };
  const s = await fetchOfficeStatus(stub);
  assert.equal(s.research.siteUp, true);
  assert.equal(s.research.openIssues, 1);
});
