// hors ligne : réseau d'abord, copie locale sinon. la base n'est jamais mise en cache.
const C = 'vida-6', F = ['./', 'index.html', 'style.css', 'js/config.js', 'js/contenu.js', 'js/canciones.js', 'js/dibujos.js', 'js/app.js', 'fonts/gabarito.woff2', 'icons/icon-192.png', 'manifest.json'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('vida-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('admin.html')) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
