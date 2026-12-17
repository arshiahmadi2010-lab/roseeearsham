import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../functions/api/backup.js', import.meta.url), 'utf8');
const { onRequest } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
const legacyRows = new Map();
const versions = new Map();
const env = {
  BACKUPS: {
    async get(key) { return legacyRows.get(key) ?? null; },
    async put(key, value) { legacyRows.set(key, value); }
  },
  BACKUP_DB: {
    prepare(sql) {
      return {
        bind(...params) {
          return {
            async run() {
              if (sql.startsWith('INSERT INTO backup_versions')) {
                const [version_id, backup_id, created_at, source_ts, iv, data, payload_bytes, checksum] = params;
                versions.set(version_id, { version_id, backup_id, created_at, source_ts, iv, data, payload_bytes, schema_version: 1, checksum });
              }
              return { success: true };
            },
            async all() {
              const [id] = params;
              const results = [...versions.values()]
                .filter(row => row.backup_id === id)
                .sort((a, b) => b.created_at - a.created_at)
                .slice(0, 100)
                .map(({ version_id, created_at, source_ts, payload_bytes, schema_version }) => ({ version_id, created_at, source_ts, payload_bytes, schema_version }));
              return { results };
            },
            async first() {
              if (sql.includes('version_id = ?')) {
                const [id, version] = params;
                const row = versions.get(version);
                return row?.backup_id === id ? row : null;
              }
              const [id] = params;
              return [...versions.values()].filter(row => row.backup_id === id).sort((a, b) => b.created_at - a.created_at)[0] || null;
            }
          };
        }
      };
    }
  }
};
const request = (method, url, body) => new Request(url, {
  method,
  headers: body === undefined ? {} : { 'content-type': 'application/json' },
  body: body === undefined ? undefined : JSON.stringify(body)
});
const id = 'a'.repeat(64);
const payload = { id, iv: 'A'.repeat(16), data: 'A'.repeat(24), ts: Date.now() };

let response = await onRequest({ request: request('POST', 'https://planner-arshia-test.pages.dev/api/backup', payload), env });
assert.equal(response.status, 200, 'Valid encrypted backup is accepted');
const created = await response.json();
assert.equal(created.ok, true);
assert.match(created.version, /^[a-f0-9]{32}$/);

response = await onRequest({ request: request('GET', 'https://planner-arshia-test.pages.dev/api/backup?id=' + id), env });
assert.equal(response.status, 200, 'Latest stored backup can be retrieved');
const latest = await response.json();
assert.equal(latest.id, id);
assert.equal(latest.version, created.version);
assert.equal(latest.iv, payload.iv);
assert.equal(latest.data, payload.data);
assert.equal(latest.ts, payload.ts);
assert.match(latest.checksum, /^[a-f0-9]{64}$/);

response = await onRequest({ request: request('GET', 'https://planner-arshia-test.pages.dev/api/backup?id=' + id + '&list=1'), env });
assert.equal(response.status, 200, 'Backup version history can be listed');
const history = await response.json();
assert.equal(history.items.length, 1);
assert.equal(history.items[0].version, created.version);

response = await onRequest({ request: request('GET', 'https://planner-arshia-test.pages.dev/api/backup?id=' + id + '&version=' + created.version), env });
assert.equal(response.status, 200, 'A specific immutable version can be retrieved');
assert.equal((await response.json()).version, created.version);

response = await onRequest({ request: request('GET', 'https://planner-arshia-test.pages.dev/api/backup?id=bad'), env });
assert.equal(response.status, 400, 'Malformed backup id is rejected');

response = await onRequest({ request: request('GET', 'https://planner-arshia-test.pages.dev/api/backup?id=' + 'b'.repeat(64)), env });
assert.equal(response.status, 404, 'Unknown backup id returns not found');

response = await onRequest({ request: request('POST', 'https://planner-arshia-test.pages.dev/api/backup', { ...payload, iv: 'short' }), env });
assert.equal(response.status, 400, 'Invalid AES-GCM IV is rejected');

response = await onRequest({ request: request('POST', 'https://planner-arshia-test.pages.dev/api/backup', { ...payload, data: 'not base64!!' }), env });
assert.equal(response.status, 400, 'Malformed ciphertext is rejected');

response = await onRequest({ request: request('POST', 'https://planner-arshia-test.pages.dev/api/backup', { ...payload, ts: -1 }), env });
assert.equal(response.status, 400, 'Invalid backup timestamp is rejected');

response = await onRequest({ request: request('PUT', 'https://planner-arshia-test.pages.dev/api/backup', payload), env });
assert.equal(response.status, 405, 'Unsupported methods are rejected');

response = await onRequest({ request: request('GET', 'https://planner-arshia-test.pages.dev/api/backup?id=' + id), env: {} });
assert.equal(response.status, 503, 'Missing legacy binding returns service unavailable');
response = await onRequest({ request: request('GET', 'https://10fbb86a.planner-arshia-test.pages.dev/api/backup?id=' + id), env });
assert.equal(response.status, 503, 'Hashed preview deployment cannot read production backups');
response = await onRequest({ request: request('POST', 'https://10fbb86a.planner-arshia-test.pages.dev/api/backup', payload), env });
assert.equal(response.status, 503, 'Hashed preview deployment cannot write production backups');
response = await onRequest({ request: request('GET', 'https://analytics-engine-v1.planner-arshia-test.pages.dev/api/backup?id=' + id), env });
assert.equal(response.status, 503, 'Branch preview deployment cannot read production backups');
response = await onRequest({ request: request('GET', 'https://planner-arshia-test.pages.dev/api/backup?id=' + id), env: { ...env, PREVIEW_MODE: 'true' } });
assert.equal(response.status, 503, 'Explicit preview mode also disables cloud backup');

legacyRows.set('backup:' + id, JSON.stringify(payload));
response = await onRequest({ request: request('GET', 'https://planner-arshia-test.pages.dev/api/backup?id=' + id + '&version=legacy'), env });
assert.equal(response.status, 200, 'Legacy encrypted backup remains readable');
assert.equal((await response.json()).data, payload.data);
response = await onRequest({ request: request('GET', 'https://planner-arshia-test.pages.dev/api/backup?id=' + id + '&list=1'), env });
assert.equal((await response.json()).items.some(item => item.version === 'legacy'), true, 'Legacy backup remains visible in version history');

response = await onRequest({ request: request('POST', 'https://planner-arshia-test.pages.dev/api/backup', { ...payload, data: 'A'.repeat(1800004) }), env });
assert.equal(response.status, 413, 'Oversized ciphertext is rejected');
assert.equal(versions.size, 1, 'Invalid and preview requests do not create backup versions');

console.log('Cloud backup API tests: 20 route and version-history checks passed');
