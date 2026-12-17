import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');

test('study data remains device-local; only explicit backup can move it', () => {
  const core = read('../app-core.js');
  const views = read('../app-views.js');
  assert.doesNotMatch(core, /scheduleSyncPush|startSyncPolling|syncApplyRemote|syncPush|pollSync/);
  assert.match(core, /saveLocalSnapshot/);
  assert.match(core, /async function push\(\)/);
  assert.doesNotMatch(views, /همگام‌سازی زنده بین دستگاه‌ها|syncCode|syncStatus/);
  assert.equal(existsSync(new URL('../functions/api/sync.js', import.meta.url)), false);
});
