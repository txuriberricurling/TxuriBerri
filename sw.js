// Service worker: permite instalar la app. Siempre intenta cargar la versión más nueva.
const CACHE = 'txuriberri-v21b';
const BASE = ['./', 'index.html', 'app.js', 'config.js', 'manifest.json', 'logo.png', 'icon-192.png', 'icon-512.png', 'seguro.pdf'];
const EXTRA = ['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE.map(x => new Request(x, { cache: 'reload' }))).then(() => Promise.all(EXTRA.map(u => c.add(u).catch(() => { })))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !EXTRA.includes(u.href))) return;
  e.respondWith(fetch(u.origin === location.origin ? u.href : e.request, { cache: 'no-cache' }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
