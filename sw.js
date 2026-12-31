const V = 'g27-v2';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'fonts/commissioner-greek-wght-normal.woff2', 'fonts/commissioner-latin-wght-normal.woff2', 'fonts/commissioner-latin-ext-wght-normal.woff2', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  ...['adjar','ananuri','bath','bridge','chron','cliff','fall','food','gud_pano','jvari','lift','para1','para2','peaks','piste','sameba','skybike','sveti'].map(n => 'img/' + n + '.jpg')];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); } return r; }).catch(() => hit || caches.match('index.html'));
    return hit || net;
  }));
});
