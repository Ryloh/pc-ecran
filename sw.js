// Service worker minimal : sert uniquement a rendre la page installable. Rien n'est mis en cache,
// ce qui garantit que l'adresse du PC est toujours relue.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(function () { return new Response('Hors ligne', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }));
});
