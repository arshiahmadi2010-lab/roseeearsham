/* Planner PWA update manager · fast silent updates */
if ('serviceWorker' in navigator) {
 (() => {
  const VERSION = '1.0.63';
  let reg = null, reloading = false, checking = false, lastCheck = 0;
  let hadController = !!navigator.serviceWorker.controller;
  const $ = s => document.querySelector(s);

  function status(message, kind = '') {
   const el = $('.planner-update-status');
   if (!el) return;
   el.textContent = message;
   el.dataset.state = kind;
  }

  function showUpdatedNotice() {
   let updated = false;
   try {
    updated = sessionStorage.getItem('planner-update-complete') === '1';
    if (updated) sessionStorage.removeItem('planner-update-complete');
   } catch (error) { console.warn('Update notice storage:', error); }
   if (!updated || document.querySelector('.planner-update-toast')) return;
   const toast = document.createElement('div');
   toast.className = 'planner-update-toast';
   toast.setAttribute('role', 'status');
   toast.setAttribute('aria-live', 'polite');
   toast.innerHTML = '<span class="planner-update-toast-icon" aria-hidden="true">✓</span><span><b>برنامه به‌روز شد</b><small>آخرین نسخه با موفقیت بارگذاری شد.</small></span>';
   document.body.appendChild(toast);
   requestAnimationFrame(() => toast.classList.add('is-visible'));
   window.setTimeout(() => {
    toast.classList.remove('is-visible');
    window.setTimeout(() => toast.remove(), 300);
   }, 4500);
  }
  function mountVersionTools() {
   const box = $('.planner-update-controls');
   if (!box) return;
   const btn = box.querySelector('.planner-update-check');
   if (btn && !btn.dataset.bound) {
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => checkForUpdate(true));
   }
  }
  async function checkForUpdate(manual = false) {
   if (!reg || checking) return;
   const now = Date.now();
   if (!manual && now - lastCheck < 15000) return;
   checking = true;
   lastCheck = now;
   const btn = $('.planner-update-check');
   if (manual && btn) { btn.disabled = true; btn.textContent = 'در حال بررسی…'; }
   if (manual) status('در حال بررسی نسخهٔ جدید…');
   try {
    await reg.update();
    if (reg.waiting || reg.installing) {
     status('نسخهٔ جدید در حال آماده‌سازی است…', 'ready');
    } else if (manual) {
     status('برنامه به‌روز است ✓', 'ok');
    }
   } catch (error) {
    console.warn('PWA update check:', error);
    if (manual) status('بررسی ناموفق بود؛ اتصال را چک کن', 'error');
   } finally {
    checking = false;
    const current = $('.planner-update-check');
    if (current) { current.disabled = false; current.textContent = 'بررسی آپدیت'; }
   }
  }
  navigator.serviceWorker.addEventListener('controllerchange', async () => {
   if (!hadController || reloading) return;
   reloading = true;
   try { sessionStorage.setItem('planner-update-complete', '1'); } catch (error) { console.warn('Update notice marker:', error); }
   try { if (typeof save === 'function') await Promise.resolve(save()); }
   catch (error) { console.warn('Save before automatic update:', error); }
   location.reload();
  });
  async function boot() {
   try {
    reg = await navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' });
    hadController = hadController || !!navigator.serviceWorker.controller;
    reg.addEventListener('updatefound', () => {
     const worker = reg.installing;
     if (!worker) return;
     worker.addEventListener('statechange', () => {
      if (worker.state === 'installed' && navigator.serviceWorker.controller) {
       status('نسخهٔ جدید آماده شد؛ در حال بارگذاری…', 'ready');
      }
     });
    });
    mountVersionTools();
    showUpdatedNotice();
    await checkForUpdate(false);
    if (window.MutationObserver && $('#app')) {
     new MutationObserver(mountVersionTools).observe($('#app'), { childList: true, subtree: true });
    }
    // Check periodically while the app remains open; no repeated dialogs.
    window.setInterval(() => {
     if (document.visibilityState === 'visible') checkForUpdate(false);
    }, 60000);
   } catch (error) {
    console.warn('PWA registration/update:', error);
    status('سامانهٔ آپدیت در دسترس نیست', 'error');
   }
  }
  window.addEventListener('load', boot, { once: true });
  window.addEventListener('focus', () => checkForUpdate(false));
  window.addEventListener('online', () => checkForUpdate(false));
  document.addEventListener('visibilitychange', () => {
   if (document.visibilityState === 'visible') checkForUpdate(false);
  });
 })();
}