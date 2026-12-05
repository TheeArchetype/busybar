// Minimal service worker so Chrome on Android offers "Install app". Always uses the network (busyness must be live).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
