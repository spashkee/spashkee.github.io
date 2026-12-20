// Retire the earlier network-intercepting worker under this same domain.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
// No fetch interception or browser-storage deletion.
