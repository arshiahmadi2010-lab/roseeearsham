// Fast automatic update release: 2026-12-15 · v1.0.32
const CACHE = 'planner-pwa-v132';
const CORE = ['/', '/index.html', '/manifest.webmanifest', '/icon.svg', '/app.css', '/app-core.js', '/academic-views.js', '/planner-tools.js', '/app-views.js', '/app-actions.js', '/app-events.js', '/pwa-update.js', '/ui-polish.css', '/desktop-interactions.js', '/tehran-animated.svg'];

async function precacheCore() {
 const cache = await caches.open(CACHE);
 await Promise.all(CORE.map(async path => {
  const response = await fetch(new Request(path, { cache: 'reload' }));
  if (!response.ok) throw new Error('Precache failed: ' + path + ' (' + response.status + ')');
  await cache.put(path, response);
 }));
}

self.addEventListener('install', event => {
 event.waitUntil(precacheCore().then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
 event.waitUntil(
  caches.keys()
   .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
   .then(() => self.clients.claim())
 );
});

self.addEventListener('fetch', event => {
 const request = event.request;
 if (request.method !== 'GET') return;
 const url = new URL(request.url);
 if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
 const isPage = request.mode === 'navigate' || url.pathname === '/' || url.pathname === '/index.html';
 if (isPage) {
  event.respondWith(fetch(request).then(response => {
   if (response.ok) caches.open(CACHE).then(cache => cache.put('/index.html', response.clone()));
   return response;
  }).catch(() => caches.match(request).then(cached => cached || caches.match('/index.html'))));
  return;
 }
 event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
  if (response.ok) caches.open(CACHE).then(cache => cache.put(request, response.clone()));
  return response;
 }).catch(() => new Response('Offline', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } }))));
});