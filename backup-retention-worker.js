const RETENTION_MS = 24 * 60 * 60 * 1000;

async function purgeExpired(env) {
  const cutoff = Date.now() - RETENTION_MS;
  const db = await env.BACKUP_DB.prepare(
    "DELETE FROM backup_versions WHERE created_at <= ?"
  ).bind(cutoff).run();

  let cursor;
  let deletedLegacy = 0;
  do {
    const page = await env.BACKUPS.list({ prefix: "backup:", cursor, limit: 1000 });
    for (const key of page.keys || []) {
      const raw = await env.BACKUPS.get(key.name);
      if (!raw) continue;
      let savedAt = 0;
      try {
        const item = JSON.parse(raw);
        savedAt = Number(item?.ts || item?.createdAt || 0);
      } catch {}
      if (!Number.isFinite(savedAt) || savedAt <= cutoff) {
        await env.BACKUPS.delete(key.name);
        deletedLegacy++;
      }
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);

  return { deletedVersions: db.meta?.changes || 0, deletedLegacy };
}

export default {
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(purgeExpired(env));
  },
  async fetch() {
    return new Response("Backup retention worker is active.", {
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }
};
