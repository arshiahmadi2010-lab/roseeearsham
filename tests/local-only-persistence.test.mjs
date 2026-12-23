import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');

test('existing local persistence and backup remain intact alongside device sync', () => {
  const core = read('../app-core.js');
  const views = read('../app-views.js');
  const index = read('../index.html');
  const syncClient = read('../sync-client.js');
  const worker = read('../sync-worker.js');
  const backup = read('../functions/api/backup.js');
  const sw = read('../sw.js');

  assert.match(core, /localStorage\.setItem\(KEY,serialized\)/);
  assert.match(core, /saveLocalSnapshot\(serialized,'auto'\)/);
  assert.match(core, /planner-v1-autobk/);
  assert.match(core, /createObjectStore\('syncState'\)/);
  assert.match(syncClient, /objectStore\(["']syncState["']\)/);
  assert.match(core, /PlannerSync\.schedule\(S\)/);
  assert.match(index, /src="\/sync-client\.js"/);
  assert.match(views, /plannerDeviceSyncCard/);
  assert.match(syncClient, /AES-GCM/);
  assert.match(syncClient, /additionalData/);
  assert.match(worker, /ciphertext TEXT NOT NULL/);
  assert.match(worker, /expectedRevision/);
  assert.match(worker, /current_revision/);
  assert.match(backup, /24 \* 60 \* 60 \* 1000/);
  assert.match(worker, /HISTORY_DAYS = 30/);
  assert.match(sw, /sync-client\.js/);
  assert.match(sw, /planner-pwa-v162/);
});
