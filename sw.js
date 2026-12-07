// Always load the newest version of the app (no stale copies), then fall back to the
// browser's copy only if there's no signal.
const V = '2026-12-07c';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req, { cache: 'no-store' }).catch(() => caches.match(req).then((r) => r || fetch(req))));
});
