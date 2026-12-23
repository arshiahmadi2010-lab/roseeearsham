import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const source = read('../sync-client.js');
const worker = read('../sync-worker.js');

const stable = value => {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') {
    const out = {};
    Object.keys(value).sort().forEach(key => { out[key] = stable(value[key]); });
    return out;
  }
  return value;
};
const same = (left, right) => JSON.stringify(stable(left)) === JSON.stringify(stable(right));
const clone = value => value === undefined ? undefined : JSON.parse(JSON.stringify(value));
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const start = source.indexOf('  function mergeStates(');
const end = source.indexOf('\n  async function archiveConflicts', start);
assert.ok(start >= 0 && end > start, 'mergeStates function must exist');
const mergeSource = source.slice(start, end);
const mergeStates = new Function('clone', 'isObject', 'same', mergeSource + '; return mergeStates;')(clone, isObject, same);

test('merge preserves independent edits from both devices', () => {
  const base = {
    courses: [{ id: 'bio', name: 'Bio', topics: [{ id: 'cell', name: 'Cell' }] }],
    logs: [],
    prefs: { theme: 'dark', density: 'normal' }
  };
  const local = clone(base);
  local.courses[0].name = 'Biology';
  local.logs.push({ id: 'local-log', min: 45 });
  local.prefs.density = 'compact';
  const remote = clone(base);
  remote.logs.push({ id: 'remote-log', min: 60 });
  remote.prefs.theme = 'light';

  const result = mergeStates(base, local, remote);
  assert.equal(result.conflicts.length, 0);
  assert.equal(result.value.courses[0].name, 'Biology');
  assert.equal(result.value.prefs.theme, 'light');
  assert.equal(result.value.prefs.density, 'compact');
  assert.deepEqual(result.value.logs.map(item => item.id).sort(), ['local-log', 'remote-log']);
});

test('same-field edits are surfaced as conflicts instead of silently overwritten', () => {
  const base = { prefs: { theme: 'dark' } };
  const local = { prefs: { theme: 'light' } };
  const remote = { prefs: { theme: 'blue' } };
  const result = mergeStates(base, local, remote);
  assert.equal(result.value.prefs.theme, 'light');
  assert.equal(result.conflicts.length, 1);
  assert.equal(result.conflicts[0].path, 'prefs.theme');
  assert.equal(result.conflicts[0].remote, 'blue');
});

test('delete-versus-edit is retained in the conflict archive', () => {
  const base = { courses: [{ id: 'bio', name: 'Bio' }] };
  const local = { courses: [] };
  const remote = { courses: [{ id: 'bio', name: 'Biology' }] };
  const result = mergeStates(base, local, remote);
  assert.deepEqual(result.value.courses, []);
  assert.equal(result.conflicts.length, 1);
  assert.equal(result.conflicts[0].remote.name, 'Biology');
});

test('sync API uses per-device tokens, encrypted payloads, revisions and one-time pairing', () => {
  assert.match(worker, /token_hash TEXT NOT NULL UNIQUE/);
  assert.match(worker, /ciphertext TEXT NOT NULL/);
  assert.match(worker, /UPDATE sync_accounts SET current_revision=current_revision\+1/);
  assert.match(worker, /409/);
  assert.match(worker, /sync_pairing_codes/);
  assert.match(worker, /used_at IS NULL/);
  assert.match(worker, /sync_socket_tickets/);
  assert.match(worker, /acceptWebSocket/);
  assert.match(worker, /Access-Control-Allow-Origin/i);
  assert.match(source, /PBKDF2|AES-GCM/);
  assert.match(source, /credentials:\s*"omit"/);
  assert.match(source, /setLocal\("pending"/);
  assert.match(source, /additionalData/);
});


test('pairing takes the primary planner as canonical and does not union phone defaults', () => {
  const start = source.indexOf('  async function claimPairCode()');
  const end = source.indexOf('  async function resumePendingJoin()', start);
  const pairing = source.slice(start, end);
  assert.match(pairing, /applyState\(remoteState, localState\)/);
  assert.doesNotMatch(pairing, /mergeStates\(/);
  assert.match(pairing, /setBaseline\(remoteState, remote\.revision, account\)/);
});

test('missing baseline restores the cloud canonical state instead of merging unrelated schedules', () => {
  const start = source.indexOf('  async function syncCycle()');
  const end = source.indexOf('  function syncNow()', start);
  const cycle = source.slice(start, end);
  assert.match(cycle, /if \(!baselineRecord\?\.snapshot\)/);
  assert.match(cycle, /applyState\(remoteState, localState\)/);
  assert.doesNotMatch(cycle.slice(0, cycle.indexOf('const baseline = await getBaseline(account);')), /mergeStates\(/);
});

test('primary repair is restricted to the first registered device and uses revision checks', () => {
  assert.match(source, /async function repairCloudFromPrimary\(\)/);
  assert.match(source, /primary\.deviceId !== account\.deviceId/);
  assert.match(source, /expectedRevision: latest\.revision/);
  assert.match(source, /before-primary-sync-repair/);
});
