(() => {
  "use strict";

  const API = "https://planner-sync-gateway.aharshiah.workers.dev";
  const VERSION = 1;
  let syncTimer = null;
  let pollTimer = null;
  let socket = null;
  let reconnectTimer = null;
  let reconnectDelay = 1000;
  let activeSync = null;
  let syncAgain = false;
  let lastStatus = "";
  let stopped = false;

  const $ = (selector) => document.querySelector(selector);
  const clone = (value) => value === undefined ? undefined : JSON.parse(JSON.stringify(value));
  const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const stable = (value) => {
    if (Array.isArray(value)) return value.map(stable);
    if (isObject(value)) {
      const out = {};
      Object.keys(value).sort().forEach((key) => { out[key] = stable(value[key]); });
      return out;
    }
    return value;
  };
  const same = (left, right) => JSON.stringify(stable(left)) === JSON.stringify(stable(right));
  const toB64 = (bytes) => {
    let binary = "";
    for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(binary);
  };
  const fromB64 = (value) => Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
  const toB64Url = (bytes) => toB64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  const fromB64Url = (value) => fromB64(value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - value.length % 4) % 4));
  const randomHex = (length = 32) => {
    const bytes = crypto.getRandomValues(new Uint8Array(length));
    return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  };
  const sha256 = async (value) => {
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(value)));
    return [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  };
  const deviceName = () => {
    const ua = navigator.userAgent || "";
    const platform = /Android/i.test(ua) ? "Android" :
      /iPhone|iPad|iPod/i.test(ua) ? "iPhone/iPad" :
      /Windows/i.test(ua) ? "Windows" :
      /Macintosh|Mac OS/i.test(ua) ? "macOS" :
      /Linux/i.test(ua) ? "Linux" : "مرورگر";
    const browser = /Edg\//i.test(ua) ? "Edge" :
      /Firefox\//i.test(ua) ? "Firefox" :
      /CriOS|Chrome\//i.test(ua) ? "Chrome" :
      /Safari\//i.test(ua) ? "Safari" : "Browser";
    return (browser + " · " + platform).slice(0, 80);
  };

  function setStatus(message, state = "normal") {
    lastStatus = message;
    const label = $("#plannerSyncStatus");
    if (label) {
      label.textContent = message;
      label.dataset.state = state;
    }
    const header = $("#sync");
    if (header) header.textContent = message;
  }

  async function localStore() {
    if (typeof bgDB !== "function") throw new Error("فضای ذخیره‌سازی محلی آماده نیست.");
    const db = await bgDB();
    if (!db.objectStoreNames.contains("syncState")) throw new Error("فضای امن همگام‌سازی ایجاد نشده است؛ صفحه را تازه‌سازی کن.");
    return db;
  }
  async function getLocal(key) {
    const db = await localStore();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("syncState", "readonly");
      const req = tx.objectStore("syncState").get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => reject(req.error || new Error("خواندن وضعیت همگام‌سازی ناموفق بود."));
    });
  }
  async function setLocal(key, value) {
    const db = await localStore();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("syncState", "readwrite");
      tx.objectStore("syncState").put(value, key);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error || new Error("ذخیرهٔ وضعیت همگام‌سازی ناموفق بود."));
      tx.onabort = () => reject(tx.error || new Error("ذخیرهٔ وضعیت همگام‌سازی لغو شد."));
    });
  }
  async function removeLocal(key) {
    const db = await localStore();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("syncState", "readwrite");
      tx.objectStore("syncState").delete(key);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error || new Error("پاک‌کردن وضعیت همگام‌سازی ناموفق بود."));
    });
  }
  const getAccount = () => getLocal("account");
  const saveAccount = (account) => setLocal("account", account);

  async function importDataKey(encoded) {
    const raw = fromB64Url(encoded);
    if (raw.length !== 32) throw new Error("کلید رمزگذاری حساب معتبر نیست.");
    return crypto.subtle.importKey("raw", raw, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
  }
  async function encryptSnapshot(state, accountId, dataKey) {
    const key = await importDataKey(dataKey);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const plaintext = new TextEncoder().encode(JSON.stringify(state));
    const encrypted = await crypto.subtle.encrypt({
      name: "AES-GCM",
      iv,
      additionalData: new TextEncoder().encode(accountId + "|planner-sync-v" + VERSION),
      tagLength: 128
    }, key, plaintext);
    const ciphertext = toB64(new Uint8Array(encrypted));
    return {
      iv: toB64(iv),
      ciphertext,
      checksum: await sha256(ciphertext),
      appTs: Number(state?.ts) || Date.now()
    };
  }
  async function decryptSnapshot(snapshot, account) {
    if (!snapshot || typeof snapshot.iv !== "string" || typeof snapshot.ciphertext !== "string") {
      throw new Error("نسخهٔ ابری ساختار معتبری ندارد.");
    }
    if (await sha256(snapshot.ciphertext) !== snapshot.checksum) throw new Error("صحت نسخهٔ ابری تأیید نشد.");
    const key = await importDataKey(account.dataKey);
    const clear = await crypto.subtle.decrypt({
      name: "AES-GCM",
      iv: fromB64(snapshot.iv),
      additionalData: new TextEncoder().encode(account.accountId + "|planner-sync-v" + VERSION),
      tagLength: 128
    }, key, fromB64(snapshot.ciphertext));
    const parsed = JSON.parse(new TextDecoder().decode(clear));
    if (!parsed || !Array.isArray(parsed.courses)) throw new Error("ساختار اطلاعات همگام‌شده معتبر نیست.");
    return parsed;
  }

  async function api(path, options = {}, account = null) {
    const headers = new Headers(options.headers || {});
    if (options.body !== undefined) headers.set("content-type", "application/json");
    if (account?.token) headers.set("authorization", "Bearer " + account.token);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(API + path, {
        method: options.method || "GET",
        headers,
        body: options.body === undefined ? undefined : JSON.stringify(options.body),
        cache: "no-store",
        credentials: "omit",
        mode: "cors",
        redirect: "error",
        signal: controller.signal
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        const error = new Error(result.error || ("خطای سرویس همگام‌سازی (" + response.status + ")"));
        error.status = response.status;
        error.payload = result;
        throw error;
      }
      return result;
    } catch (error) {
      if (error.name === "AbortError") throw new Error("پاسخ سرور دیر رسید؛ اطلاعات محلی حفظ شده و دوباره تلاش می‌شود.");
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }

  function mergeStates(base, local, remote) {
    const conflicts = [];
    const conflict = (path, left, right) => {
      conflicts.push({ path: path || "(root)", local: clone(left), remote: clone(right) });
      return clone(left);
    };
    const hasId = (list) => list.length > 0 && list.every((item) => isObject(item) && typeof item.id === "string" && item.id.length > 0);
    const merge = (b, l, r, path) => {
      if (same(l, b)) return clone(r);
      if (same(r, b)) return clone(l);
      if (same(l, r)) return clone(l);
      // A record created on only one device has no base value; keep it rather than treating it as a deletion.
      if (b === undefined) {
        if (l === undefined) return clone(r);
        if (r === undefined) return clone(l);
        if (isObject(l) && isObject(r)) return merge({}, l, r, path);
        if (Array.isArray(l) && Array.isArray(r)) return merge([], l, r, path);
        return conflict(path, l, r);
      }
      if (path === "ts" && Number.isFinite(Number(l)) && Number.isFinite(Number(r))) return Math.max(Number(l), Number(r));
      if (l === undefined && r === undefined) return undefined;
      if (l === undefined) {
        if (same(r, b)) return undefined;
        conflict(path, l, r);
        return undefined;
      }
      if (r === undefined) {
        if (same(l, b)) return undefined;
        conflict(path, l, r);
        return clone(l);
      }
      if (Array.isArray(b) && Array.isArray(l) && Array.isArray(r)) {
        if (hasId(b) || hasId(l) || hasId(r)) {
          const bm = new Map((b || []).filter((x) => x && typeof x.id === "string").map((x) => [x.id, x]));
          const lm = new Map((l || []).filter((x) => x && typeof x.id === "string").map((x) => [x.id, x]));
          const rm = new Map((r || []).filter((x) => x && typeof x.id === "string").map((x) => [x.id, x]));
          const order = [...new Set([...(r || []).map((x) => x?.id).filter(Boolean), ...(l || []).map((x) => x?.id).filter(Boolean), ...(b || []).map((x) => x?.id).filter(Boolean)])];
          const out = [];
          for (const id of order) {
            const value = merge(bm.get(id), lm.get(id), rm.get(id), path + "[" + id + "]");
            if (value !== undefined) out.push(value);
          }
          return out;
        }
        if ([...b, ...l, ...r].every((item) => Array.isArray(item)) && b.length <= 31 && l.length <= 31 && r.length <= 31) {
          const count = Math.max(b.length, l.length, r.length);
          return Array.from({ length: count }, (_, index) => merge(b[index], l[index], r[index], path + "[" + index + "]"));
        }
        const primitive = [...b, ...l, ...r].every((item) => item === null || ["string", "number", "boolean"].includes(typeof item));
        if (primitive) {
          const out = [];
          const items = [...l, ...r, ...b];
          for (const item of items) {
            if (out.some((saved) => same(saved, item))) continue;
            const existed = b.some((saved) => same(saved, item));
            const inLocal = l.some((saved) => same(saved, item));
            const inRemote = r.some((saved) => same(saved, item));
            if ((!existed && (inLocal || inRemote)) || (existed && inLocal && inRemote)) out.push(clone(item));
          }
          return out;
        }
      }
      if (isObject(b) && isObject(l) && isObject(r)) {
        const out = {};
        const keys = new Set([...Object.keys(b), ...Object.keys(l), ...Object.keys(r)]);
        for (const key of keys) {
          const value = merge(b[key], l[key], r[key], path ? path + "." + key : key);
          if (value !== undefined) out[key] = value;
        }
        return out;
      }
      return conflict(path, l, r);
    };
    return { value: merge(base, local, remote, ""), conflicts };
  }

  async function archiveConflicts(conflicts, revision) {
    if (!conflicts.length) return;
    const current = await getLocal("conflicts");
    const list = Array.isArray(current) ? current.slice() : [];
    list.push({
      id: randomHex(8),
      at: Date.now(),
      revision,
      conflicts: conflicts.slice(0, 100).map((item) => ({
        path: item.path,
        local: item.local === undefined ? "[حذف‌شده در این دستگاه]" : item.local,
        remote: item.remote === undefined ? "[حذف‌شده در دستگاه دیگر]" : item.remote
      }))
    });
    await setLocal("conflicts", list.slice(-50));
  }

  function canApplyRemote() {
    const active = document.activeElement;
    const typing = active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName);
    return !typing && !(typeof M !== "undefined" && M) && !(typeof TSCREEN !== "undefined" && TSCREEN);
  }

  async function applyState(value, expectedCurrent = null) {
    if (!canApplyRemote()) return false;
    if (expectedCurrent && !same(clone(S), expectedCurrent)) return false;
    const previousState = clone(S);
    const currentRaw = localStorage.getItem("planner-v1");
    if (currentRaw && typeof saveLocalSnapshot === "function") {
      await saveLocalSnapshot(currentRaw, "before-device-sync");
    }
    if (!canApplyRemote() || (expectedCurrent && !same(clone(S), expectedCurrent))) return false;
    S = clone(value);
    if (typeof save === "function") save(true);
    const saved = localStorage.getItem("planner-v1");
    let storedState = null;
    try { storedState = JSON.parse(saved || "null"); } catch {}
    if (!storedState || !Array.isArray(storedState.courses) || !same(storedState, S)) {
      S = previousState;
      throw new Error("ذخیرهٔ محلی نسخهٔ دریافتی تأیید نشد؛ نسخهٔ قبلی حفظ شد.");
    }
    if (typeof render === "function") render();
    return true;
  }

  async function getBaseline(account) {
    const saved = await getLocal("baseline");
    if (!saved || !saved.snapshot) return null;
    return decryptSnapshot(saved.snapshot, account);
  }
  async function setBaseline(state, revision, account) {
    const snapshot = await encryptSnapshot(state, account.accountId, account.dataKey);
    await setLocal("baseline", { revision, snapshot, updatedAt: Date.now() });
  }
  async function clearPending() {
    await removeLocal("pending").catch(() => {});
  }

  async function syncCycle() {
    const account = await getAccount();
    if (!account) return;
    if (!navigator.onLine) {
      setStatus("آفلاین؛ تغییرات روی دستگاه ذخیره می‌شوند و در صف می‌مانند.", "pending");
      return;
    }
    for (let attempt = 0; attempt < 4; attempt++) {
      const remote = await api("/api/state", {}, account);
      const remoteState = await decryptSnapshot(remote, account);
      const localState = clone(S);
      if (remote.revision < Number(account.revision || 0)) {
        setStatus("نسخهٔ سرور قدیمی‌تر گزارش شد؛ اطلاعات محلی تغییر نکرد.", "warning");
        return;
      }

      // Without a verified three-way baseline, never union two unrelated schedules.
      // The cloud snapshot is canonical for a connected device; preserve local state
      // in the emergency snapshot before replacing it.
      const baselineRecord = await getLocal("baseline");
      if (!baselineRecord?.snapshot) {
        if (!same(localState, remoteState)) {
          const applied = await applyState(remoteState, localState);
          if (!applied) {
            setStatus("نسخهٔ اصلی دریافت شده؛ پس از پایان ویرایش، جایگزینی امن انجام می‌شود.", "pending");
            return;
          }
        }
        account.revision = remote.revision;
        account.lastSyncAt = Date.now();
        await saveAccount(account);
        await setBaseline(remoteState, remote.revision, account);
        await clearPending();
        await updateUI();
        setStatus("نسخهٔ اصلی برنامه دریافت و مبنای همگام‌سازی بازسازی شد · نسخه " + remote.revision, "ok");
        return;
      }

      const baseline = await getBaseline(account);
      const merged = mergeStates(baseline, localState, remoteState);

      if ((remote.revision > Number(account.revision || 0) || !await getLocal("baseline")) &&
          !same(merged.value, localState) && !canApplyRemote()) {
        setStatus("تغییر جدید روی دستگاه دیگر رسیده؛ پس از پایان ویرایش، ادغام می‌شود.", "pending");
        return;
      }

      if (!same(merged.value, localState)) {
        if (!same(clone(S), localState)) {
          setStatus("در حین دریافت نسخهٔ جدید، تغییر تازه‌ای در همین دستگاه انجام شد؛ برای جلوگیری از حذف آن، ادغام دوباره انجام می‌شود.", "pending");
          schedule(S);
          return;
        }
        const applied = await applyState(merged.value, localState);
        if (!applied) {
          setStatus("تغییر جدید دریافت شده؛ برای جلوگیری از قطع ویرایش فعلی، اعمال آن موقتاً متوقف شد.", "pending");
          return;
        }
      }

      if (merged.conflicts.length) {
        await archiveConflicts(merged.conflicts, remote.revision);
      }

      account.revision = remote.revision;
      account.lastSyncAt = Date.now();
      await saveAccount(account);
      await setBaseline(remoteState, remote.revision, account);

      const currentState = clone(S);
      if (same(currentState, remoteState)) {
        await clearPending();
        await updateUI();
        const suffix = merged.conflicts.length ? " · " + merged.conflicts.length + " تعارض برای بازبینی نگهداری شد" : "";
        setStatus("همگام و به‌روز · نسخه " + remote.revision + suffix, merged.conflicts.length ? "warning" : "ok");
        return;
      }

      const statePayload = await encryptSnapshot(currentState, account.accountId, account.dataKey);
      const result = await api("/api/state", {
        method: "PUT",
        body: { expectedRevision: remote.revision, state: statePayload }
      }, account).catch((error) => {
        if (error.status === 409) return { conflict: true };
        throw error;
      });
      if (result.conflict) continue;

      account.revision = result.revision;
      account.lastSyncAt = Date.now();
      await saveAccount(account);
      await setBaseline(currentState, result.revision, account);
      const latest = clone(S);
      if (same(latest, currentState)) await clearPending();
      else schedule(S);
      await updateUI();
      setStatus("همگام‌سازی زنده انجام شد · نسخه " + result.revision +
        (merged.conflicts.length ? " · تعارض‌ها برای بازبینی نگهداری شدند" : ""), merged.conflicts.length ? "warning" : "ok");
      return;
    }
    setStatus("تغییر هم‌زمان روی دستگاه دیگر رخ داد؛ نسخه‌ها حفظ شده‌اند و دوباره تلاش می‌شود.", "pending");
    setTimeout(() => syncNow(), 1800);
  }

  function syncNow() {
    if (activeSync) {
      syncAgain = true;
      return activeSync;
    }
    activeSync = (async () => {
      do {
        syncAgain = false;
        try {
          await syncCycle();
        } catch (error) {
          const status = error.status === 401
            ? "اتصال این دستگاه تأیید نشد؛ وضعیت محلی حفظ شده است."
            : "همگام‌سازی موقتاً ناموفق بود؛ داده‌ها محلی و در صف باقی مانده‌اند.";
          setStatus(status + " " + (error.message || ""), "warning");
          console.warn("Planner device sync:", error);
        }
      } while (syncAgain);
    })().finally(() => { activeSync = null; });
    return activeSync;
  }

  async function queueLatestState() {
    const account = await getAccount();
    if (!account) return;
    const current = clone(S);
    const snapshot = await encryptSnapshot(current, account.accountId, account.dataKey);
    await setLocal("pending", { snapshot, savedAt: Date.now(), appTs: Number(current.ts) || Date.now() });
    if (navigator.onLine) await syncNow();
    else setStatus("آفلاین؛ تغییرات روی دستگاه امن ذخیره و برای اتصال بعدی صف شدند.", "pending");
  }
  function schedule() {
    if (stopped) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      queueLatestState().catch((error) => {
        setStatus("صف محلی همگام‌سازی آماده نشد؛ ذخیرهٔ اصلی برنامه همچنان فعال است.", "warning");
        console.warn("Planner sync outbox:", error);
      });
    }, 650);
  }

  function startPolling() {
    clearInterval(pollTimer);
    pollTimer = setInterval(() => {
      if (!document.hidden && navigator.onLine) syncNow();
    }, 5000);
  }

  async function openSocket() {
    const account = await getAccount();
    if (!account || !navigator.onLine || stopped || socket?.readyState === WebSocket.OPEN) return;
    if (socket?.readyState === WebSocket.CONNECTING) return;
    try {
      const ticket = await api("/api/socket-ticket", { method: "POST", body: {} }, account);
      const wsUrl = API.replace(/^https:/, "wss:") + "/live?account=" +
        encodeURIComponent(account.accountId) + "&ticket=" + encodeURIComponent(ticket.ticket);
      const ws = new WebSocket(wsUrl);
      socket = ws;
      ws.onopen = () => {
        reconnectDelay = 1000;
        syncNow();
      };
      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          if (message.type === "revision") {
            const currentRevision = Number(account.revision || 0);
            if (Number(message.revision) > currentRevision) syncNow();
          }
        } catch {}
      };
      ws.onclose = () => {
        if (socket === ws) socket = null;
        if (!stopped && navigator.onLine) {
          clearTimeout(reconnectTimer);
          reconnectTimer = setTimeout(openSocket, reconnectDelay + Math.floor(Math.random() * 500));
          reconnectDelay = Math.min(30000, reconnectDelay * 2);
        }
      };
      ws.onerror = () => { try { ws.close(); } catch {} };
    } catch (error) {
      console.warn("Planner sync live channel:", error);
      if (!stopped && navigator.onLine) {
        clearTimeout(reconnectTimer);
        reconnectTimer = setTimeout(openSocket, reconnectDelay);
        reconnectDelay = Math.min(30000, reconnectDelay * 2);
      }
    }
  }

  async function updateUI() {
    const account = await getAccount();
    const setup = $("#plannerSyncSetup");
    const pair = $("#plannerSyncMakePair");
    const devices = $("#plannerSyncDevicesButton");
    const disconnect = $("#plannerSyncDisconnect");
    if (setup) setup.hidden = !!account;
    if (pair) pair.hidden = !account;
    if (devices) devices.hidden = !account;
    if (disconnect) disconnect.hidden = !account;
    const panel = $("#plannerSyncAccountInfo");
    if (panel) panel.textContent = account ? ("شناسهٔ حساب: " + account.accountId.slice(0, 8) + "…" + account.accountId.slice(-4)) : "هنوز دستگاهی به حساب همگام‌سازی وصل نشده است.";
    const conflictButton = $("#plannerSyncShowConflicts");
    const conflicts = await getLocal("conflicts");
    const count = Array.isArray(conflicts) ? conflicts.length : 0;
    if (conflictButton) {
      conflictButton.hidden = !count;
      conflictButton.textContent = "بازبینی تعارض‌ها (" + count + ")";
    }
  }

  async function repairCloudFromPrimary() {
    const account = await getAccount();
    if (!account) throw new Error("این دستگاه به حساب همگام‌سازی وصل نیست.");
    const deviceInfo = await api("/api/devices", {}, account);
    const primary = Array.isArray(deviceInfo.devices) ? deviceInfo.devices[0] : null;
    if (!primary || primary.deviceId !== account.deviceId) {
      throw new Error("بازسازی نسخهٔ ابری فقط از دستگاه اصلی (اولین دستگاه ثبت‌شده، معمولاً لپ‌تاپ) مجاز است.");
    }
    if (!confirm("نسخهٔ فعلی همین دستگاه به‌عنوان نسخهٔ اصلی جایگزین نسخهٔ ابری می‌شود. نسخهٔ قبلی ابری در تاریخچه باقی می‌ماند و قبل از تغییر، یک نسخهٔ اضطراری محلی هم ساخته می‌شود. ادامه می‌دهی؟")) return;
    const currentState = clone(S);
    const currentRaw = localStorage.getItem("planner-v1");
    if (currentRaw && typeof saveLocalSnapshot === "function") {
      await saveLocalSnapshot(currentRaw, "before-primary-sync-repair");
    }
    for (let attempt = 0; attempt < 4; attempt++) {
      const latest = await api("/api/state", {}, account);
      const payload = await encryptSnapshot(currentState, account.accountId, account.dataKey);
      const result = await api("/api/state", {
        method: "PUT",
        body: { expectedRevision: latest.revision, state: payload }
      }, account).catch((error) => {
        if (error.status === 409) return { conflict: true };
        throw error;
      });
      if (result.conflict) continue;
      account.revision = result.revision;
      account.lastSyncAt = Date.now();
      await saveAccount(account);
      await setBaseline(currentState, result.revision, account);
      await clearPending();
      await updateUI();
      setStatus("نسخهٔ ابری دقیقاً با برنامهٔ این دستگاه اصلی جایگزین شد · نسخه " + result.revision, "ok");
      return;
    }
    throw new Error("هم‌زمانی تغییرات ادامه داشت؛ هیچ نسخه‌ای جایگزین نشد. دوباره تلاش کن.");
  }

  async function makePairCode() {
    const account = await getAccount();
    if (!account) throw new Error("ابتدا همگام‌سازی را روی دستگاه اصلی راه‌اندازی کن.");
    const result = await api("/api/pair/create", { method: "POST", body: {} }, account);
    const packageData = {
      version: VERSION,
      accountId: account.accountId,
      pairId: result.pairId,
      pairSecret: result.pairSecret,
      dataKey: account.dataKey,
      expiresAt: result.expiresAt
    };
    const encoded = toB64Url(new TextEncoder().encode(JSON.stringify(packageData)));
    const output = $("#syncPairOutput");
    if (output) output.value = encoded;
    setStatus("کد اتصال یک‌بارمصرف ساخته شد؛ فقط ۱۰ دقیقه اعتبار دارد.", "ok");
  }

  async function claimPairCode() {
    const input = $("#syncPairInput");
    const raw = input?.value?.trim() || "";
    if (!raw) throw new Error("کد اتصال دستگاه اصلی را وارد کن.");
    let code;
    try { code = JSON.parse(new TextDecoder().decode(fromB64Url(raw))); }
    catch { throw new Error("کد اتصال قابل خواندن نیست؛ متن کامل را دوباره جای‌گذاری کن."); }
    if (code.version !== VERSION || !/^[a-f0-9]{32}$/.test(code.accountId || "") ||
        !/^[a-f0-9]{64}$/.test(code.pairSecret || "") || typeof code.pairId !== "string" ||
        typeof code.dataKey !== "string" || Number(code.expiresAt) <= Date.now()) {
      throw new Error("کد اتصال نامعتبر یا منقضی شده است.");
    }
    await importDataKey(code.dataKey);
    const localState = clone(S);
    const token = randomHex(32);
    const deviceId = randomHex(16);
    const account = {
      accountId: code.accountId,
      deviceId,
      token,
      dataKey: code.dataKey,
      revision: 0,
      deviceName: deviceName(),
      pairedAt: Date.now()
    };
    await setLocal("join-pending", { account, pair: { pairId: code.pairId, pairSecret: code.pairSecret }, localState });
    const body = {
      accountId: code.accountId,
      pairId: code.pairId,
      pairSecret: code.pairSecret,
      deviceId,
      tokenHash: await sha256(token),
      deviceName: account.deviceName
    };
    await api("/api/pair/claim", { method: "POST", body });
    await saveAccount(account);
    const remote = await api("/api/state", {}, account);
    const remoteState = await decryptSnapshot(remote, account);
    // Pairing means joining the primary device's planner, not merging in a fresh
    // phone's generated/default schedule. applyState snapshots the phone first.
    const applied = await applyState(remoteState, localState);
    if (!applied) throw new Error("برای تکمیل اتصال، از صفحهٔ ویرایش خارج شو و دوباره اتصال را انجام بده؛ اطلاعات قبلی حفظ شده‌اند.");
    account.revision = remote.revision;
    account.lastSyncAt = Date.now();
    await saveAccount(account);
    await setBaseline(remoteState, remote.revision, account);
    await removeLocal("join-pending");
    setStatus("این دستگاه به نسخهٔ اصلی برنامه متصل شد؛ اطلاعات قبلی گوشی در نسخهٔ اضطراری محلی حفظ شدند.", "ok");
    await updateUI();
    startPolling();
    openSocket();
    await loadDevices();
  }

  async function resumePendingJoin() {
    const pending = await getLocal("join-pending");
    if (!pending?.account) return;
    try {
      let remote;
      try {
        remote = await api("/api/state", {}, pending.account);
      } catch (authError) {
        if (!pending.pair) throw authError;
        const body = {
          accountId: pending.account.accountId,
          pairId: pending.pair.pairId,
          pairSecret: pending.pair.pairSecret,
          deviceId: pending.account.deviceId,
          tokenHash: await sha256(pending.account.token),
          deviceName: pending.account.deviceName
        };
        await api("/api/pair/claim", { method: "POST", body });
        remote = await api("/api/state", {}, pending.account);
      }
      await saveAccount(pending.account);
      const remoteState = await decryptSnapshot(remote, pending.account);
      const currentState = clone(S);
      if (!same(currentState, pending.localState || currentState)) {
        throw new Error("هنگام تکمیل اتصال، اطلاعات محلی تغییر کرده‌اند؛ نسخهٔ قبلی حفظ شد. صفحه را تازه‌سازی و وضعیت را بررسی کن.");
      }
      const applied = await applyState(remoteState, currentState);
      if (!applied) throw new Error("برای تکمیل اتصال از صفحهٔ ویرایش خارج شو؛ نسخهٔ محلی حفظ شده است.");
      pending.account.revision = remote.revision;
      pending.account.lastSyncAt = Date.now();
      await saveAccount(pending.account);
      await setBaseline(remoteState, remote.revision, pending.account);
      await removeLocal("join-pending");
      setStatus("اتصال قبلی تکمیل شد؛ نسخهٔ اصلی برنامه بدون ادغام پارت‌های پیش‌فرض اعمال شد.", "ok");
    } catch (error) {
      console.warn("Pending device pairing:", error);
      setStatus("اتصال دستگاه تکمیل نشده؛ کد را دوباره وارد نکن تا وضعیت فعلی بررسی شود.", "warning");
    }
  }

  async function setupThisDevice() {
    let pending = await getLocal("setup-pending");
    const initial = clone(S);
    let account;
    if (pending?.account && pending?.snapshot) {
      account = pending.account;
    } else {
      const dataKey = toB64Url(crypto.getRandomValues(new Uint8Array(32)));
      account = {
        accountId: randomHex(16),
        deviceId: randomHex(16),
        token: randomHex(32),
        dataKey,
        revision: 0,
        deviceName: deviceName(),
        pairedAt: Date.now()
      };
      const snapshot = await encryptSnapshot(initial, account.accountId, account.dataKey);
      pending = { account, snapshot, initialState: initial, createdAt: Date.now() };
      await setLocal("setup-pending", pending);
    }
    await api("/api/setup", {
      method: "POST",
      body: {
        accountId: account.accountId,
        deviceId: account.deviceId,
        tokenHash: await sha256(account.token),
        deviceName: account.deviceName,
        state: pending.snapshot
      }
    });
    account.revision = 1;
    await saveAccount(account);
    await setBaseline(pending.initialState, 1, account);
    await removeLocal("setup-pending");
    setStatus("همگام‌سازی این دستگاه فعال شد؛ اطلاعات فعلی به‌صورت رمزگذاری‌شده ثبت شدند.", "ok");
    if (!same(clone(S), pending.initialState)) schedule(S);
    await updateUI();
    startPolling();
    openSocket();
    await loadDevices();
  }

  async function resumePendingSetup() {
    const pending = await getLocal("setup-pending");
    if (!pending?.account || !pending?.snapshot) return;
    try {
      await api("/api/setup", {
        method: "POST",
        body: {
          accountId: pending.account.accountId,
          deviceId: pending.account.deviceId,
          tokenHash: await sha256(pending.account.token),
          deviceName: pending.account.deviceName,
          state: pending.snapshot
        }
      });
      pending.account.revision = 1;
      await saveAccount(pending.account);
      await setBaseline(pending.initialState, 1, pending.account);
      await removeLocal("setup-pending");
      setStatus("راه‌اندازی نیمه‌تمام تکمیل شد.", "ok");
      if (!same(clone(S), pending.initialState)) schedule(S);
    } catch (error) {
      console.warn("Pending sync setup:", error);
      setStatus("راه‌اندازی نیمه‌تمام است؛ اطلاعات محلی حفظ شده‌اند. دوباره تلاش کن.", "warning");
    }
  }

  async function loadDevices() {
    const account = await getAccount();
    if (!account) return;
    const host = $("#plannerSyncDeviceList");
    try {
      const result = await api("/api/devices", {}, account);
      if (!host) return;
      host.replaceChildren();
      (result.devices || []).forEach((device) => {
        const row = document.createElement("div");
        row.className = "backup-history-row";
        const info = document.createElement("div");
        info.className = "backup-history-info";
        const name = document.createElement("b");
        name.textContent = device.deviceName + (device.deviceId === result.currentDeviceId ? " · این دستگاه" : "");
        const meta = document.createElement("small");
        meta.textContent = device.revokedAt ? "اتصال لغوشده" :
          ("آخرین فعالیت: " + (device.lastSeen ? new Date(device.lastSeen).toLocaleString("fa-IR") : "نامشخص"));
        info.append(name, meta);
        row.append(info);
        if (!device.revokedAt && device.deviceId !== result.currentDeviceId) {
          const button = document.createElement("button");
          button.className = "btn";
          button.textContent = "لغو اتصال";
          button.dataset.syncAction = "revoke";
          button.dataset.deviceId = device.deviceId;
          row.append(button);
        }
        host.append(row);
      });
      if (!result.devices?.length) host.textContent = "هنوز دستگاهی ثبت نشده است.";
    } catch (error) {
      if (host) host.textContent = error.message || "فهرست دستگاه‌ها دریافت نشد.";
    }
  }

  async function loadHistory() {
    const account = await getAccount();
    const host = $("#plannerSyncHistoryList");
    if (!account || !host) return;
    host.textContent = "در حال دریافت تاریخچهٔ نسخه‌ها…";
    try {
      const result = await api("/api/history", {}, account);
      host.replaceChildren();
      const items = Array.isArray(result.items) ? result.items : [];
      if (!items.length) {
        host.textContent = "هنوز نسخه‌ای در تاریخچهٔ همگام‌سازی ثبت نشده است.";
        return;
      }
      items.forEach((item) => {
        const row = document.createElement("div");
        row.className = "backup-history-row";
        const info = document.createElement("div");
        info.className = "backup-history-info";
        const title = document.createElement("b");
        title.textContent = "نسخهٔ " + item.revision + (item.current ? " · نسخهٔ فعلی" : "");
        const date = document.createElement("small");
        date.textContent = item.createdAt ? new Date(item.createdAt).toLocaleString("fa-IR") : "زمان نامشخص";
        info.append(title, date);
        row.append(info);
        if (!item.current) {
          const button = document.createElement("button");
          button.className = "btn";
          button.textContent = "بازیابی این نسخه";
          button.dataset.syncAction = "restore-history";
          button.dataset.revision = String(item.revision);
          row.append(button);
        }
        host.append(row);
      });
    } catch (error) {
      host.textContent = error.message || "تاریخچهٔ همگام‌سازی دریافت نشد.";
    }
  }

  async function restoreHistoricalRevision(revision) {
    const account = await getAccount();
    const sourceRevision = Number(revision);
    if (!account || !Number.isSafeInteger(sourceRevision) || sourceRevision < 1) {
      throw new Error("حساب یا شمارهٔ نسخه معتبر نیست.");
    }
    if (!confirm("این نسخه به‌صورت یک نسخهٔ جدید و بدون حذف نسخه‌های فعلی بازیابی می‌شود. تغییرات محلی نیز پیش از ادغام حفظ می‌شوند. ادامه می‌دهی؟")) return;
    const latest = await api("/api/state", {}, account);
    const result = await api("/api/state/restore", {
      method: "POST",
      body: { sourceRevision, expectedRevision: latest.revision }
    }, account);
    setStatus("نسخهٔ " + sourceRevision + " به‌عنوان نسخهٔ جدید بازیابی شد؛ در حال هماهنگ‌کردن این دستگاه…", "pending");
    await syncNow();
    await loadHistory();
    if (result.revision) setStatus("بازیابی نسخه انجام شد؛ نسخهٔ قبلی هم در تاریخچه باقی ماند.", "ok");
  }

  async function revokeDevice(deviceId) {
    const account = await getAccount();
    if (!account) throw new Error("این دستگاه به حساب وصل نیست.");
    if (!confirm("دسترسی این دستگاه به همگام‌سازی لغو شود؟ داده‌های ذخیره‌شده روی آن دستگاه پاک نمی‌شوند، اما دیگر به‌روز نخواهند شد.")) return;
    await api("/api/devices/revoke", { method: "POST", body: { deviceId } }, account);
    await loadDevices();
    setStatus("اتصال دستگاه انتخاب‌شده لغو شد.", "ok");
  }

  async function disconnectThisDevice() {
    if (!confirm("اتصال این دستگاه از حساب همگام‌سازی برداشته شود؟ اطلاعات برنامه و نسخه‌های پشتیبان حذف نمی‌شوند.")) return;
    const account = await getAccount();
    if (account && !navigator.onLine) {
      throw new Error("برای لغو امن دسترسی این دستگاه، ابتدا اتصال اینترنت را برقرار کن. اطلاعات محلی تغییری نمی‌کنند.");
    }
    if (account) {
      await api("/api/devices/revoke", { method: "POST", body: { deviceId: account.deviceId } }, account);
    }
    stopped = true;
    clearTimeout(syncTimer);
    clearTimeout(pollTimer);
    clearTimeout(reconnectTimer);
    try { socket?.close(); } catch {}
    socket = null;
    for (const key of ["account", "baseline", "pending", "conflicts", "setup-pending", "join-pending"]) {
      await removeLocal(key).catch(() => {});
    }
    stopped = false;
    setStatus("این دستگاه از همگام‌سازی جدا شد؛ اطلاعات محلی باقی ماندند.", "normal");
    await updateUI();
  }

  async function showConflicts() {
    const items = await getLocal("conflicts");
    const panel = $("#plannerSyncConflictPanel");
    if (!panel) return;
    panel.hidden = false;
    panel.replaceChildren();
    if (!Array.isArray(items) || !items.length) {
      panel.textContent = "تعارضی برای بازبینی وجود ندارد.";
      return;
    }
    const heading = document.createElement("b");
    heading.textContent = "مواردی که هم‌زمان در هر دو دستگاه تغییر کرده‌اند";
    const pre = document.createElement("pre");
    pre.style.cssText = "white-space:pre-wrap;overflow-wrap:anywhere;direction:ltr;text-align:left;max-height:320px;overflow:auto";
    pre.textContent = JSON.stringify(items, null, 2);
    panel.append(heading, pre);
  }

  async function handleAction(action, button) {
    if (button) button.disabled = true;
    try {
      if (action === "setup") {
        if (!confirm("این دستگاه به‌عنوان دستگاه اصلی ثبت می‌شود و وضعیت فعلی برنامه به‌شکل رمزگذاری‌شده به فضای ابری منتقل خواهد شد. اطلاعات محلی حذف یا جایگزین نمی‌شوند. ادامه می‌دهی؟")) return;
        setStatus("در حال راه‌اندازی همگام‌سازی…", "pending");
        await setupThisDevice();
      } else if (action === "repair-primary") {
        await repairCloudFromPrimary();
      } else if (action === "make-pair") {
        await makePairCode();
      } else if (action === "copy-pair") {
        const text = $("#syncPairOutput")?.value || "";
        if (!text) throw new Error("ابتدا کد اتصال را بساز.");
        await navigator.clipboard.writeText(text);
        setStatus("کد اتصال کپی شد؛ آن را فقط به‌صورت خصوصی برای دستگاه خودت بفرست.", "ok");
      } else if (action === "claim-pair") {
        if (!confirm("این دستگاه به حساب موجود وصل می‌شود و نسخهٔ اصلی لپ‌تاپ دقیقاً روی گوشی اعمال می‌شود. اطلاعات قبلی گوشی پیش از جایگزینی در نسخهٔ اضطراری محلی حفظ می‌شوند. ادامه می‌دهی؟")) return;
        setStatus("در حال اتصال دستگاه…", "pending");
        await claimPairCode();
      } else if (action === "list-devices") {
        await loadDevices();
      } else if (action === "load-history") {
        await loadHistory();
      } else if (action === "restore-history") {
        await restoreHistoricalRevision(button?.dataset.revision);
      } else if (action === "revoke") {
        await revokeDevice(button?.dataset.deviceId || "");
      } else if (action === "disconnect") {
        await disconnectThisDevice();
      } else if (action === "show-conflicts") {
        await showConflicts();
      } else if (action === "hide-conflicts") {
        const panel = $("#plannerSyncConflictPanel");
        if (panel) panel.hidden = true;
      }
    } catch (error) {
      setStatus(error.message || "عملیات همگام‌سازی ناموفق بود.", "warning");
      console.warn("Planner sync action:", error);
      alert(error.message || "عملیات همگام‌سازی ناموفق بود.");
    } finally {
      if (button?.isConnected) button.disabled = false;
      await updateUI().catch(() => {});
    }
  }

  async function init() {
    try {
      const account = await getAccount();
      await resumePendingSetup();
      if (!account) await resumePendingJoin();
      const current = await getAccount();
      if (!current) {
        setStatus("همگام‌سازی هنوز فعال نشده؛ دستگاه اصلی را یک‌بار راه‌اندازی کن.", "normal");
      } else {
        setStatus("در حال بررسی نسخهٔ ابری…", "pending");
        await syncNow();
        openSocket();
        startPolling();
      }
      await updateUI();
    } catch (error) {
      setStatus("آماده‌سازی همگام‌سازی ناموفق بود؛ اطلاعات محلی دست‌نخورده است.", "warning");
      console.warn("Planner sync initialization:", error);
    }
  }

  document.addEventListener("click", (event) => {
    const button = event.target?.closest?.("[data-sync-action]");
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    handleAction(button.dataset.syncAction, button);
  }, true);

  window.addEventListener("online", () => {
    syncNow();
    openSocket();
  });
  window.addEventListener("focus", () => {
    syncNow();
    openSocket();
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      syncNow();
      openSocket();
    }
  });

  const appRoot = $("#app");
  if (appRoot && "MutationObserver" in window) {
    const observer = new MutationObserver((records) => {
      const inserted = records.some((record) => [...record.addedNodes].some((node) =>
        node.nodeType === 1 && (node.id === "plannerDeviceSyncCard" || node.querySelector?.("#plannerDeviceSyncCard"))
      ));
      if (inserted) updateUI().catch(() => {});
    });
    observer.observe(appRoot, { childList: true, subtree: true });
  }

  window.PlannerSync = {
    init,
    schedule,
    syncNow,
    mergeStates,
    status: () => lastStatus,
    refreshDevices: loadDevices
  };

  // The client is loaded after app-core.js, so its local model and IndexedDB helpers exist.
  init();
})();