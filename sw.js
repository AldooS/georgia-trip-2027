const V = 'g27-v4', EXT = 'g27-ext-v4';
importScripts('data.js');
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'data.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  'fonts/commissioner-greek-wght-normal.woff2', 'fonts/commissioner-latin-wght-normal.woff2', 'fonts/commissioner-latin-ext-wght-normal.woff2',
  ...['adjar','ananuri','bath','bridge','chron','cliff','fall','food','gud_pano','jvari','lift','para1','para2','peaks','piste','sameba','skybike','sveti'].map(n => 'img/' + n + '.jpg')];
const EXT_HOSTS = ['upload.wikimedia.org', 'cdnjs.cloudflare.com', 'tile.openstreetmap.org'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => caches.open(EXT)).then(c =>
    Promise.all(Object.values(PHOTOS).map(p => fetch(p.src, { mode: 'no-cors' }).then(r => c.put(p.src, r)).catch(() => {})))
  ).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x !== EXT).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin === location.origin) {
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
      const net = fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); } return r; }).catch(() => hit || caches.match('index.html'));
      return hit || net;
    }));
  } else if (EXT_HOSTS.some(h => u.hostname.endsWith(h))) {
    e.respondWith(caches.open(EXT).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; }))));
  }
});
