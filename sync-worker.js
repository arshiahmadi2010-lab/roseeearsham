import { DurableObject } from "cloudflare:workers";

const APP_ORIGIN = "https://planner-arshia-test.pages.dev";
const MAX_BODY_BYTES = 8 * 1024 * 1024;
const HISTORY_DAYS = 30;
const SCHEMA = [
  "CREATE TABLE IF NOT EXISTS sync_accounts (account_id TEXT PRIMARY KEY, current_revision INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS sync_devices (device_id TEXT PRIMARY KEY, account_id TEXT NOT NULL, device_name TEXT NOT NULL, token_hash TEXT NOT NULL UNIQUE, created_at INTEGER NOT NULL, last_seen INTEGER NOT NULL, revoked_at INTEGER, FOREIGN KEY(account_id) REFERENCES sync_accounts(account_id))",
  "CREATE INDEX IF NOT EXISTS sync_devices_account_idx ON sync_devices(account_id, revoked_at)",
  "CREATE TABLE IF NOT EXISTS sync_snapshots (account_id TEXT NOT NULL, revision INTEGER NOT NULL, iv TEXT NOT NULL, ciphertext TEXT NOT NULL, checksum TEXT NOT NULL, app_ts INTEGER NOT NULL, device_id TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY(account_id, revision), FOREIGN KEY(account_id) REFERENCES sync_accounts(account_id))",
  "CREATE INDEX IF NOT EXISTS sync_snapshots_created_idx ON sync_snapshots(account_id, created_at)",
  "CREATE TABLE IF NOT EXISTS sync_pairing_codes (pair_id TEXT PRIMARY KEY, account_id TEXT NOT NULL, secret_hash TEXT NOT NULL, expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL, used_at INTEGER, used_by_device TEXT, FOREIGN KEY(account_id) REFERENCES sync_accounts(account_id))",
  "CREATE TABLE IF NOT EXISTS sync_socket_tickets (ticket_hash TEXT PRIMARY KEY, account_id TEXT NOT NULL, device_id TEXT NOT NULL, expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL, used_at INTEGER, FOREIGN KEY(account_id) REFERENCES sync_accounts(account_id))"
].join(";");

const jsonHeaders = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store, max-age=0",
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer"
};

function reply(body, status = 200, origin = APP_ORIGIN) {
  const headers = new Headers(jsonHeaders);
  if (origin) {
    headers.set("access-control-allow-origin", origin);
    headers.set("vary", "Origin");
    headers.set("access-control-allow-headers", "authorization, content-type");
    headers.set("access-control-allow-methods", "GET, POST, PUT, OPTIONS");
    headers.set("access-control-max-age", "600");
  }
  return new Response(JSON.stringify(body), { status, headers });
}

function validHex(value, length) {
  return typeof value === "string" && new RegExp("^[a-f0-9]{" + length + "}$").test(value);
}
function validDeviceName(value) {
  return typeof value === "string" && value.trim().length > 0 && value.length <= 80;
}
function validCipher(payload) {
  return payload && typeof payload.iv === "string" && /^[A-Za-z0-9+/_=-]{16,32}$/.test(payload.iv) &&
    typeof payload.ciphertext === "string" && /^[A-Za-z0-9+/_=-]{24,7500000}$/.test(payload.ciphertext) &&
    validHex(payload.checksum, 64) && Number.isFinite(Number(payload.appTs));
}
async function sha256(value) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(value)));
  return [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, "0")).join("");
}
async function randomHex(bytes = 32) {
  const data = crypto.getRandomValues(new Uint8Array(bytes));
  return [...data].map(x => x.toString(16).padStart(2, "0")).join("");
}
async function readJson(request) {
  const len = Number(request.headers.get("content-length") || 0);
  if (len > MAX_BODY_BYTES) throw Object.assign(new Error("درخواست بیش از حد بزرگ است."), { status: 413 });
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) throw Object.assign(new Error("درخواست بیش از حد بزرگ است."), { status: 413 });
  try { return JSON.parse(raw); }
  catch { throw Object.assign(new Error("ساختار درخواست معتبر نیست."), { status: 400 }); }
}
async function ensureSchema(db) {
  await db.exec(SCHEMA);
}
async function currentSnapshot(db, accountId) {
  return db.prepare(
    "SELECT s.revision, s.iv, s.ciphertext, s.checksum, s.app_ts AS appTs, s.created_at AS createdAt " +
    "FROM sync_snapshots s JOIN sync_accounts a ON a.account_id=s.account_id AND a.current_revision=s.revision " +
    "WHERE s.account_id=? LIMIT 1"
  ).bind(accountId).first();
}
async function authenticatedDevice(request, db) {
  const authorization = request.headers.get("authorization") || "";
  const match = /^Bearer ([a-f0-9]{64})$/.exec(authorization);
  if (!match) return null;
  const tokenHash = await sha256(match[1]);
  const device = await db.prepare(
    "SELECT d.device_id AS deviceId, d.account_id AS accountId, d.device_name AS deviceName " +
    "FROM sync_devices d JOIN sync_accounts a ON a.account_id=d.account_id " +
    "WHERE d.token_hash=? AND d.revoked_at IS NULL LIMIT 1"
  ).bind(tokenHash).first();
  if (device) {
    await db.prepare("UPDATE sync_devices SET last_seen=? WHERE device_id=? AND last_seen<?")
      .bind(Date.now(), device.deviceId, Date.now() - 60000).run();
  }
  return device || null;
}
async function notifyDevices(env, accountId, revision) {
  try {
    const id = env.SYNC_HUB.idFromName(accountId);
    const stub = env.SYNC_HUB.get(id);
    await stub.fetch("https://sync-hub/broadcast", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ revision })
    });
  } catch (error) {
    console.warn("Realtime notification unavailable; clients will poll:", error?.message || error);
  }
}

export class SyncHub extends DurableObject {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/broadcast" && request.method === "POST") {
      let body;
      try { body = await request.json(); } catch { return new Response("Bad request", { status: 400 }); }
      if (!Number.isSafeInteger(body?.revision) || body.revision < 1) return new Response("Bad request", { status: 400 });
      const message = JSON.stringify({ type: "revision", revision: body.revision });
      let sent = 0;
      for (const socket of this.ctx.getWebSockets()) {
        if (socket.readyState === WebSocket.OPEN) {
          try { socket.send(message); sent++; } catch {}
        }
      }
      return Response.json({ ok: true, sent });
    }
    if (url.pathname === "/websocket" && request.headers.get("Upgrade")?.toLowerCase() === "websocket") {
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      this.ctx.acceptWebSocket(server);
      return new Response(null, { status: 101, webSocket: client });
    }
    return new Response("Not found", { status: 404 });
  }

  async webSocketMessage(socket, message) {
    if (message === "ping") {
      try { socket.send(JSON.stringify({ type: "pong", at: Date.now() })); } catch {}
    }
  }

  async webSocketClose(socket, code, reason) {
    try {
      if (code >= 1000 && code < 5000 && ![1004, 1005, 1006, 1015].includes(code)) socket.close(code, reason);
      else socket.close();
    } catch {}
  }

  async webSocketError(socket) {
    try { socket.close(1011, "Connection error"); } catch {}
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");
    if (origin && origin !== APP_ORIGIN) return reply({ error: "Origin is not allowed." }, 403, null);

    if (request.method === "OPTIONS") {
      if (origin && origin !== APP_ORIGIN) return reply({ error: "Origin is not allowed." }, 403, null);
      return new Response(null, { status: 204, headers: {
        "access-control-allow-origin": APP_ORIGIN,
        "access-control-allow-headers": "authorization, content-type",
        "access-control-allow-methods": "GET, POST, PUT, OPTIONS",
        "access-control-max-age": "600",
        "vary": "Origin"
      }});
    }

    if (url.pathname === "/health" && request.method === "GET") {
      return reply({ ok: true, service: "planner-device-sync", version: 1, at: Date.now() }, 200, origin ? APP_ORIGIN : null);
    }

    if (!env.SYNC_DB || !env.SYNC_HUB) return reply({ error: "Sync service is not configured." }, 503, origin ? APP_ORIGIN : null);
    try {
      await ensureSchema(env.SYNC_DB);

      if (url.pathname === "/live" && request.method === "GET") {
        if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") return reply({ error: "WebSocket upgrade is required." }, 400, origin ? APP_ORIGIN : null);
        const accountId = url.searchParams.get("account") || "";
        const ticket = url.searchParams.get("ticket") || "";
        if (!validHex(accountId, 32) || !validHex(ticket, 64)) return reply({ error: "Invalid connection ticket." }, 401, origin ? APP_ORIGIN : null);
        const ticketHash = await sha256(ticket);
        const usedAt = Date.now();
        const claimed = await env.SYNC_DB.prepare(
          "UPDATE sync_socket_tickets SET used_at=? WHERE ticket_hash=? AND account_id=? AND expires_at>? AND used_at IS NULL RETURNING account_id"
        ).bind(usedAt, ticketHash, accountId, usedAt).all();
        if (!claimed.results?.length) return reply({ error: "Connection ticket expired or already used." }, 401, origin ? APP_ORIGIN : null);
        const id = env.SYNC_HUB.idFromName(accountId);
        const socketRequest = new Request("https://sync-hub/websocket", { headers: { "Upgrade": "websocket" } });
        return env.SYNC_HUB.get(id).fetch(socketRequest);
      }

      if (url.pathname === "/api/setup" && request.method === "POST") {
        const body = await readJson(request);
        if (!validHex(body.accountId, 32) || !validHex(body.deviceId, 32) || !validHex(body.tokenHash, 64) ||
            !validDeviceName(body.deviceName) || !validCipher(body.state)) {
          return reply({ error: "اطلاعات راه‌اندازی معتبر نیست." }, 400, origin ? APP_ORIGIN : null);
        }
        const actual = await sha256(body.state.ciphertext);
        if (actual !== body.state.checksum) return reply({ error: "صحت دادهٔ رمزگذاری‌شده تأیید نشد." }, 400, origin ? APP_ORIGIN : null);
        const existing = await env.SYNC_DB.prepare(
          "SELECT device_id FROM sync_devices WHERE device_id=? AND account_id=? AND token_hash=? AND revoked_at IS NULL LIMIT 1"
        ).bind(body.deviceId, body.accountId, body.tokenHash).first();
        if (existing) {
          const latest = await currentSnapshot(env.SYNC_DB, body.accountId);
          if (latest) return reply({ ok: true, revision: latest.revision, alreadyConfigured: true }, 200, origin ? APP_ORIGIN : null);
        }
        const now = Date.now();
        const result = await env.SYNC_DB.batch([
          env.SYNC_DB.prepare("INSERT INTO sync_accounts (account_id,current_revision,created_at,updated_at) VALUES (?,0,?,?)").bind(body.accountId, now, now),
          env.SYNC_DB.prepare("INSERT INTO sync_devices (device_id,account_id,device_name,token_hash,created_at,last_seen,revoked_at) VALUES (?,?,?,?,?,?,NULL)").bind(body.deviceId, body.accountId, body.deviceName.trim(), body.tokenHash, now, now),
          env.SYNC_DB.prepare("INSERT INTO sync_snapshots (account_id,revision,iv,ciphertext,checksum,app_ts,device_id,created_at) VALUES (?,1,?,?,?,?,?,?)").bind(body.accountId, body.state.iv, body.state.ciphertext, body.state.checksum, Number(body.state.appTs), body.deviceId, now),
          env.SYNC_DB.prepare("UPDATE sync_accounts SET current_revision=1,updated_at=? WHERE account_id=?").bind(now, body.accountId)
        ]);
        if (!result?.length) return reply({ error: "راه‌اندازی حساب انجام نشد." }, 500, origin ? APP_ORIGIN : null);
        return reply({ ok: true, revision: 1 }, 201, origin ? APP_ORIGIN : null);
      }

      if (url.pathname === "/api/pair/claim" && request.method === "POST") {
        const body = await readJson(request);
        if (!validHex(body.accountId, 32) || typeof body.pairId !== "string" || body.pairId.length > 50 ||
            !validHex(body.pairSecret, 64) || !validHex(body.deviceId, 32) || !validHex(body.tokenHash, 64) ||
            !validDeviceName(body.deviceName)) {
          return reply({ error: "کد اتصال یا مشخصات دستگاه معتبر نیست." }, 400, origin ? APP_ORIGIN : null);
        }
        const secretHash = await sha256(body.pairSecret);
        const now = Date.now();
        const result = await env.SYNC_DB.batch([
          env.SYNC_DB.prepare(
            "UPDATE sync_pairing_codes SET used_at=?,used_by_device=? WHERE pair_id=? AND account_id=? AND secret_hash=? AND expires_at>? AND used_at IS NULL RETURNING pair_id"
          ).bind(now, body.deviceId, body.pairId, body.accountId, secretHash, now),
          env.SYNC_DB.prepare(
            "INSERT INTO sync_devices (device_id,account_id,device_name,token_hash,created_at,last_seen,revoked_at) " +
            "SELECT ?,?,?,?,?,?,NULL WHERE EXISTS (SELECT 1 FROM sync_pairing_codes WHERE pair_id=? AND account_id=? AND used_at=? AND used_by_device=?)"
          ).bind(body.deviceId, body.accountId, body.deviceName.trim(), body.tokenHash, now, now, body.pairId, body.accountId, now, body.deviceId)
        ]);
        if (!result?.[0]?.results?.length || Number(result?.[1]?.meta?.changes || 0) !== 1) {
          return reply({ error: "کد اتصال منقضی شده یا قبلاً استفاده شده است." }, 409, origin ? APP_ORIGIN : null);
        }
        return reply({ ok: true }, 201, origin ? APP_ORIGIN : null);
      }

      const device = await authenticatedDevice(request, env.SYNC_DB);
      if (!device) return reply({ error: "دسترسی این دستگاه تأیید نشد. دوباره دستگاه را متصل کن." }, 401, origin ? APP_ORIGIN : null);

      if (url.pathname === "/api/state" && request.method === "GET") {
        const snapshot = await currentSnapshot(env.SYNC_DB, device.accountId);
        if (!snapshot) return reply({ error: "نسخهٔ همگام‌سازی پیدا نشد." }, 404, origin ? APP_ORIGIN : null);
        const actual = await sha256(snapshot.ciphertext);
        if (actual !== snapshot.checksum) return reply({ error: "صحت نسخهٔ ابری تأیید نشد." }, 500, origin ? APP_ORIGIN : null);
        return reply({ ok: true, accountId: device.accountId, revision: snapshot.revision, iv: snapshot.iv,
          ciphertext: snapshot.ciphertext, checksum: snapshot.checksum, appTs: snapshot.appTs, createdAt: snapshot.createdAt
        }, 200, origin ? APP_ORIGIN : null);
      }

      if (url.pathname === "/api/history" && request.method === "GET") {
        const current = await currentSnapshot(env.SYNC_DB, device.accountId);
        const result = await env.SYNC_DB.prepare(
          "SELECT revision,created_at AS createdAt,app_ts AS appTs,device_id AS deviceId " +
          "FROM sync_snapshots WHERE account_id=? ORDER BY revision DESC LIMIT 100"
        ).bind(device.accountId).all();
        const items = (result.results || []).map(item => ({
          revision: Number(item.revision),
          createdAt: Number(item.createdAt),
          appTs: Number(item.appTs),
          deviceId: item.deviceId,
          current: Number(item.revision) === Number(current?.revision || 0)
        }));
        return reply({ ok: true, currentRevision: Number(current?.revision || 0), items }, 200, origin ? APP_ORIGIN : null);
      }

      if (url.pathname === "/api/state/restore" && request.method === "POST") {
        const body = await readJson(request);
        const sourceRevision = Number(body.sourceRevision);
        const expectedRevision = Number(body.expectedRevision);
        if (!Number.isSafeInteger(sourceRevision) || sourceRevision < 1 ||
            !Number.isSafeInteger(expectedRevision) || expectedRevision < 1) {
          return reply({ error: "شمارهٔ نسخهٔ درخواستی معتبر نیست." }, 400, origin ? APP_ORIGIN : null);
        }
        const now = Date.now();
        const next = expectedRevision + 1;
        const batch = await env.SYNC_DB.batch([
          env.SYNC_DB.prepare(
            "UPDATE sync_accounts SET current_revision=current_revision+1,updated_at=? " +
            "WHERE account_id=? AND current_revision=? AND EXISTS " +
            "(SELECT 1 FROM sync_snapshots WHERE account_id=? AND revision=?) RETURNING current_revision"
          ).bind(now, device.accountId, expectedRevision, device.accountId, sourceRevision),
          env.SYNC_DB.prepare(
            "INSERT INTO sync_snapshots (account_id,revision,iv,ciphertext,checksum,app_ts,device_id,created_at) " +
            "SELECT ?,?,iv,ciphertext,checksum,app_ts,?,? FROM sync_snapshots " +
            "WHERE account_id=? AND revision=? " +
            "AND EXISTS (SELECT 1 FROM sync_accounts WHERE account_id=? AND current_revision=?) " +
            "AND NOT EXISTS (SELECT 1 FROM sync_snapshots WHERE account_id=? AND revision=?)"
          ).bind(device.accountId, next, device.deviceId, now, device.accountId, sourceRevision,
            device.accountId, next, device.accountId, next),
          env.SYNC_DB.prepare("DELETE FROM sync_snapshots WHERE account_id=? AND created_at<?")
            .bind(device.accountId, now - HISTORY_DAYS * 86400000)
        ]);
        const changed = batch?.[0]?.results?.[0]?.current_revision;
        if (Number(changed) !== next || Number(batch?.[1]?.meta?.changes || 0) !== 1) {
          const latest = await currentSnapshot(env.SYNC_DB, device.accountId);
          return reply({ ok: false, conflict: true, currentRevision: Number(latest?.revision || 0) }, 409, origin ? APP_ORIGIN : null);
        }
        await notifyDevices(env, device.accountId, next);
        return reply({ ok: true, revision: next, restoredFrom: sourceRevision }, 200, origin ? APP_ORIGIN : null);
      }

      if (url.pathname === "/api/state" && request.method === "PUT") {
        const body = await readJson(request);
        const expected = Number(body.expectedRevision);
        if (!Number.isSafeInteger(expected) || expected < 1 || !validCipher(body.state)) {
          return reply({ error: "درخواست ذخیره‌سازی معتبر نیست." }, 400, origin ? APP_ORIGIN : null);
        }
        const actual = await sha256(body.state.ciphertext);
        if (actual !== body.state.checksum) return reply({ error: "صحت دادهٔ ارسالی تأیید نشد." }, 400, origin ? APP_ORIGIN : null);
        const now = Date.now();
        const next = expected + 1;
        const batch = await env.SYNC_DB.batch([
          env.SYNC_DB.prepare(
            "UPDATE sync_accounts SET current_revision=current_revision+1,updated_at=? WHERE account_id=? AND current_revision=? RETURNING current_revision"
          ).bind(now, device.accountId, expected),
          env.SYNC_DB.prepare(
            "INSERT INTO sync_snapshots (account_id,revision,iv,ciphertext,checksum,app_ts,device_id,created_at) " +
            "SELECT ?,?, ?,?,?,?,?,? WHERE EXISTS (SELECT 1 FROM sync_accounts WHERE account_id=? AND current_revision=?) " +
            "AND NOT EXISTS (SELECT 1 FROM sync_snapshots WHERE account_id=? AND revision=?)"
          ).bind(device.accountId, next, body.state.iv, body.state.ciphertext, body.state.checksum,
            Number(body.state.appTs), device.deviceId, now, device.accountId, next, device.accountId, next),
          env.SYNC_DB.prepare("DELETE FROM sync_snapshots WHERE account_id=? AND created_at<?")
            .bind(device.accountId, now - HISTORY_DAYS * 86400000)
        ]);
        const changed = batch?.[0]?.results?.[0]?.current_revision;
        if (Number(changed) !== next || Number(batch?.[1]?.meta?.changes || 0) !== 1) {
          const latest = await currentSnapshot(env.SYNC_DB, device.accountId);
          return reply({ ok: false, conflict: true, currentRevision: Number(latest?.revision || 0) }, 409, origin ? APP_ORIGIN : null);
        }
        await notifyDevices(env, device.accountId, next);
        return reply({ ok: true, revision: next }, 200, origin ? APP_ORIGIN : null);
      }

      if (url.pathname === "/api/pair/create" && request.method === "POST") {
        const pairId = crypto.randomUUID();
        const pairSecret = await randomHex(32);
        const now = Date.now();
        const expiresAt = now + 10 * 60 * 1000;
        await env.SYNC_DB.prepare(
          "INSERT INTO sync_pairing_codes (pair_id,account_id,secret_hash,expires_at,created_at,used_at,used_by_device) VALUES (?,?,?,?,?,NULL,NULL)"
        ).bind(pairId, device.accountId, await sha256(pairSecret), expiresAt, now).run();
        return reply({ ok: true, pairId, pairSecret, expiresAt }, 201, origin ? APP_ORIGIN : null);
      }

      if (url.pathname === "/api/socket-ticket" && request.method === "POST") {
        const ticket = await randomHex(32);
        const now = Date.now();
        await env.SYNC_DB.prepare(
          "INSERT INTO sync_socket_tickets (ticket_hash,account_id,device_id,expires_at,created_at,used_at) VALUES (?,?,?,?,?,NULL)"
        ).bind(await sha256(ticket), device.accountId, device.deviceId, now + 60000, now).run();
        return reply({ ok: true, ticket, expiresAt: now + 60000 }, 201, origin ? APP_ORIGIN : null);
      }

      if (url.pathname === "/api/devices" && request.method === "GET") {
        const list = await env.SYNC_DB.prepare(
          "SELECT device_id AS deviceId,device_name AS deviceName,created_at AS createdAt,last_seen AS lastSeen,revoked_at AS revokedAt " +
          "FROM sync_devices WHERE account_id=? ORDER BY created_at ASC"
        ).bind(device.accountId).all();
        return reply({ ok: true, devices: list.results || [], currentDeviceId: device.deviceId }, 200, origin ? APP_ORIGIN : null);
      }

      if (url.pathname === "/api/devices/revoke" && request.method === "POST") {
        const body = await readJson(request);
        if (!validHex(body.deviceId, 32)) return reply({ error: "شناسهٔ دستگاه معتبر نیست." }, 400, origin ? APP_ORIGIN : null);
        const result = await env.SYNC_DB.prepare(
          "UPDATE sync_devices SET revoked_at=? WHERE device_id=? AND account_id=? AND revoked_at IS NULL"
        ).bind(Date.now(), body.deviceId, device.accountId).run();
        if (Number(result.meta?.changes || 0) !== 1) return reply({ error: "دستگاه پیدا نشد یا قبلاً لغو شده است." }, 404, origin ? APP_ORIGIN : null);
        return reply({ ok: true }, 200, origin ? APP_ORIGIN : null);
      }

      return reply({ error: "مسیر درخواست پیدا نشد." }, 404, origin ? APP_ORIGIN : null);
    } catch (error) {
      const status = Number(error?.status) || 500;
      if (status >= 400 && status < 500) return reply({ error: error.message }, status, origin ? APP_ORIGIN : null);
      console.error("Planner sync request failed:", error?.message || error);
      return reply({ error: "خطای داخلی سرویس همگام‌سازی. اطلاعات دستگاه حذف نشده است." }, 500, origin ? APP_ORIGIN : null);
    }
  }
};
