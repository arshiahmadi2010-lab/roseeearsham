// Fast network-first PWA release: 2026-12-23 · v1.0.64
const CACHE = 'planner-pwa-v164';
const CACHE_PREFIX = 'planner-pwa-v';
const CORE = ['/', '/index.html', '/manifest.webmanifest', '/icon.svg', '/app.css', '/app-core.js', '/academic-views.js', '/planner-tools.js', '/app-views.js', '/stats-posters.js', '/app-actions.js', '/sync-client.js', '/app-events.js', '/plan-reader.js', '/plan-reader.css', '/pwa-update.js', '/ui-polish.css', '/workspace-design.css', '/pagecraft.css', '/planner-visual-system.css', '/desktop-interactions.js', '/tehran-animated.svg'];

self.addEventListener('install', event => {
 // Do not block activation on downloading the entire app bundle.
 event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
 event.waitUntil((async () => {
  await self.clients.claim();
  // Keep the newest previous cache as an offline fallback while assets refresh.
  const keys = (await caches.keys())
   .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE)
   .sort((a, b) => Number(b.slice(CACHE_PREFIX.length)) - Number(a.slice(CACHE_PREFIX.length)));
  await Promise.all(keys.slice(1).map(key => caches.delete(key)));
 })());
});

self.addEventListener('fetch', event => {
 const request = event.request;
 if (request.method !== 'GET') return;
 const url = new URL(request.url);
 if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
 event.respondWith((async () => {
  try {
   // Always ask the network for the current release; bypass the browser HTTP cache.
   const response = await fetch(new Request(request, { cache: 'no-cache' }));
   if (response.ok) {
    const cache = await caches.open(CACHE);
    await cache.put(request, response.clone());
    if (url.pathname === '/' || url.pathname === '/index.html') {
     await cache.put('/index.html', response.clone());
     await cache.put('/', response.clone());
    }
   }
   return response;
  } catch (error) {
   const cached = await caches.match(request);
   if (cached) return cached;
   if (request.mode === 'navigate') {
    const shell = await caches.match('/index.html');
    if (shell) return shell;
   }
   return new Response('Offline', {
    status: 503,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' }
   });
  }
 })());
});