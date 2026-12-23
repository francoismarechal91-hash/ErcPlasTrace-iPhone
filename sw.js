/* ErcPlasTracé iPhone : toute l'app est gardée dans le téléphone (marche sans réseau). Nouvelle version = nouveau cache, d'un seul bloc. */
const C = 'ercplastrace-7c50dfeb25cb', FICHIERS = ["./", "app.bin", "icone-180.png", "icone-192.png", "icone-512.png", "manifest.json"];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FICHIERS.map(u => new Request(u, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('ercplastrace-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'maj') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(C).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
