import assert from 'node:assert/strict';
import { onRequestPost } from '../functions/api/sync.js';

const rows = new Map();
const env = {
  BACKUP_DB: {
    prepare(sql) {
      return {
        bind(...params) {
          return {
            async first() {
              if (sql.startsWith('SELECT version, updated_at')) return rows.get(params[0]) || null;
              if (sql.startsWith('SELECT version FROM')) {
                const row = rows.get(params[0]);
                return row ? { version: row.version } : null;
              }
              if (sql.startsWith('INSERT INTO sync_states')) {
                const [id, updated_at, source_ts, iv, data, checksum, base] = params;
                const old = rows.get(id);
                if (old && old.version !== base) return null;
                if (!old && base !== 0) return null;
                const row = { version: (old?.version || 0) + 1, updated_at, source_ts, iv, data, checksum };
                rows.set(id, row);
                return { version: row.version, updated_at };
              }
              return null;
            }
          };
        }
      };
    }
  }
};
const request = (body, originHeader = 'https://planner-arshia-test.pages.dev') => new Request('https://planner-arshia-test.pages.dev/api/sync', {
  method: 'POST',
  headers: { 'content-type': 'application/json', Origin: originHeader },
  body: JSON.stringify(body)
});
const code = '0123456789ABCDEF0123456789ABCDEF';
const id = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code)))]
  .map(x => x.toString(16).padStart(2, '0')).join('');
const payload = { id, iv: 'A'.repeat(16), data: 'A'.repeat(24), ts: Date.now() };

let res = await onRequestPost({ request: request({ action: 'pull', code }), env });
assert.equal(res.status, 200);
assert.equal((await res.json()).exists, false);

res = await onRequestPost({ request: request({ action: 'push', code, baseVersion: 0, payload }), env });
assert.equal(res.status, 200);
assert.equal((await res.json()).version, 1);

res = await onRequestPost({ request: request({ action: 'pull', code }), env });
assert.equal(res.status, 200);
assert.equal((await res.json()).version, 1);

res = await onRequestPost({ request: request({ action: 'push', code, baseVersion: 0, payload }), env });
assert.equal(res.status, 409, 'stale writers must not overwrite newer data');

res = await onRequestPost({ request: request({ action: 'push', code: 'bad', baseVersion: 1, payload }), env });
assert.equal(res.status, 401);

res = await onRequestPost({ request: request({ action: 'push', code, baseVersion: 1, payload: { ...payload, id: 'f'.repeat(64) } }), env });
assert.equal(res.status, 400);

res = await onRequestPost({ request: request({ action: 'pull', code }, 'https://evil.example'), env });
assert.equal(res.status, 403);
console.log('Planner sync API tests passed');
