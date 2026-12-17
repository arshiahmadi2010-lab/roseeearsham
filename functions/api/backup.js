export async function onRequest({ request, env }) {
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff"
  };
  const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers });
  const url = new URL(request.url);
  const origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) return reply({ error: "Cross-origin request rejected" }, 403);

  if (!env.BACKUPS) return reply({ error: "Legacy backup storage is not configured" }, 503);
  const hostname = url.hostname.toLowerCase();
  const previewPagesHost = hostname.endsWith(".planner-arshia-test.pages.dev") && hostname !== "planner-arshia-test.pages.dev";
  if (env.PREVIEW_MODE === "true" || previewPagesHost) return reply({ error: "Cloud backup is disabled in preview deployments" }, 503);

  const RETENTION_MS = 24 * 60 * 60 * 1000;
  const validId = value => typeof value === "string" && /^[a-f0-9]{64}$/.test(value);
  const pruneExpired = async () => {
    if (env.BACKUP_DB) {
      await env.BACKUP_DB.prepare("DELETE FROM backup_versions WHERE created_at <= ?").bind(Date.now() - RETENTION_MS).run();
    }
  };
  const checksum = async value => {
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
    return [...new Uint8Array(bytes)].map(byte => byte.toString(16).padStart(2, "0")).join("");
  };
  const legacyRead = async id => {
    const raw = await env.BACKUPS.get("backup:" + id);
    if (!raw) return null;
    try {
      const item = JSON.parse(raw);
      if (!item || item.id !== id || typeof item.iv !== "string" || typeof item.data !== "string") return null;
      const savedAt = Number(item.ts || item.createdAt || 0);
      if (!Number.isFinite(savedAt) || savedAt <= Date.now() - RETENTION_MS) {
        await env.BACKUPS.delete("backup:" + id);
        return null;
      }
      return { ...item, version: "legacy", legacy: true };
    } catch { return null; }
  };
  const rowPayload = async row => {
    if (!row) return null;
    const actual = await checksum(row.data);
    if (row.checksum && actual !== row.checksum) throw new Error("Backup integrity check failed");
    return {
      id: row.backup_id,
      version: row.version_id,
      iv: row.iv,
      data: row.data,
      ts: row.source_ts,
      createdAt: row.created_at,
      checksum: actual
    };
  };

  if (request.method === "GET") {
    await pruneExpired();
    const id = url.searchParams.get("id") || "";
    if (!validId(id)) return reply({ error: "Invalid backup id" }, 400);
    const list = url.searchParams.get("list") === "1";
    const version = url.searchParams.get("version") || "";

    if (version === "legacy") {
      const legacy = await legacyRead(id);
      return legacy ? reply(legacy) : reply({ error: "Legacy backup not found" }, 404);
    }

    if (env.BACKUP_DB) {
      if (list) {
        const result = await env.BACKUP_DB.prepare(
          "SELECT version_id, created_at, source_ts, payload_bytes, schema_version FROM backup_versions WHERE backup_id = ? ORDER BY created_at DESC LIMIT 100"
        ).bind(id).all();
        const items = (result.results || []).map(row => ({
          version: row.version_id,
          createdAt: row.created_at,
          ts: row.source_ts,
          bytes: row.payload_bytes,
          schemaVersion: row.schema_version,
          legacy: false
        }));
        const legacy = await legacyRead(id);
        if (legacy) items.push({ version: "legacy", createdAt: legacy.ts, ts: legacy.ts, legacy: true });
        items.sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
        return reply({ items });
      }

      if (version && version !== "legacy") {
        if (!/^[a-f0-9]{32}$/.test(version)) return reply({ error: "Invalid backup version" }, 400);
        const row = await env.BACKUP_DB.prepare(
          "SELECT backup_id, version_id, created_at, source_ts, iv, data, checksum FROM backup_versions WHERE backup_id = ? AND version_id = ? LIMIT 1"
        ).bind(id, version).first();
        if (!row) return reply({ error: "Backup version not found" }, 404);
        try { return reply(await rowPayload(row)); }
        catch { return reply({ error: "Backup integrity check failed" }, 500); }
      }

      const latest = await env.BACKUP_DB.prepare(
        "SELECT backup_id, version_id, created_at, source_ts, iv, data, checksum FROM backup_versions WHERE backup_id = ? ORDER BY created_at DESC LIMIT 1"
      ).bind(id).first();
      if (latest) {
        try { return reply(await rowPayload(latest)); }
        catch { return reply({ error: "Backup integrity check failed" }, 500); }
      }
    }

    const legacy = await legacyRead(id);
    if (!legacy) return reply({ error: "Backup not found" }, 404);
    return reply(legacy);
  }

  if (request.method === "POST") {
    await pruneExpired();
    if (!env.BACKUP_DB) return reply({ error: "Versioned backup storage is not configured" }, 503);
    const declaredLength = Number(request.headers.get("Content-Length") || 0);
    if (declaredLength > 2_000_000) return reply({ error: "Backup too large" }, 413);
    let body;
    try {
      const raw = await request.text();
      if (raw.length > 2_000_000) return reply({ error: "Backup too large" }, 413);
      body = JSON.parse(raw);
    } catch { return reply({ error: "Invalid JSON" }, 400); }

    const { id, iv, data, ts } = body || {};
    if (typeof data === "string" && data.length > 1_800_000) return reply({ error: "Backup too large" }, 413);
    const validIv = typeof iv === "string" && /^[A-Za-z0-9+/]{16}$/.test(iv);
    const validData = typeof data === "string" && data.length >= 24 && data.length <= 1_800_000 &&
      data.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(data);
    if (!validId(id) || !validIv || !validData || !Number.isSafeInteger(ts) || ts <= 0) {
      return reply({ error: "Invalid backup payload" }, 400);
    }

    const version = crypto.randomUUID().replace(/-/g, "");
    const createdAt = Date.now();
    const digest = await checksum(data);
    await env.BACKUP_DB.prepare(
      "INSERT INTO backup_versions (version_id, backup_id, created_at, source_ts, iv, data, payload_bytes, schema_version, checksum) VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)"
    ).bind(version, id, createdAt, ts, iv, data, data.length, digest).run();

    return reply({ ok: true, version, createdAt, checksum: digest });
  }

  return reply({ error: "Method not allowed" }, 405);
}
