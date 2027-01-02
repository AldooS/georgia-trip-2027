const V = 'g27-v20', TILES = 'g27-tiles';
importScripts('data.js?v=20');
const pics = [...new Set([...Object.values(GAL).flat(), ...Object.values(XPIC), ...DAYS.map(d => d.img), ...STORY.map(s => s.img), 'food', 'adjar', 'piste', 'para1', 'wPowder', 'gud_pano'])];
const FILES = ['./', 'style.css?v=20', 'app.js?v=20', 'data.js?v=20', 'resort.js?v=20', 'trip.js?v=20', 'plan.js?v=20', 'runs.js?v=20', 'prep.js?v=20', 'fonts/noto-georgian.woff2', 'img/tmap.webp', 'weather.js?v=20', 'img/gmap.webp', 't/gmap.webp', 'lib/leaflet.js', 'lib/leaflet.css', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  ...['greek', 'latin', 'latin-ext'].map(n => `fonts/commissioner-${n}-wght-normal.woff2`), ...pics.map(p => `img/${p}.webp`), ...pics.map(p => `t/${p}.webp`)];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x !== TILES).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.hostname === 'tile.openstreetmap.org') return e.respondWith(caches.open(TILES).then(c => c.match(e.request).then(h => h || fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; }))));
  if (u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') return e.respondWith(new Promise(res => {
    const old = () => caches.match('./', { cacheName: V }), t = setTimeout(() => old().then(h => h && res(h)), 2500);
    fetch(e.request).then(r => { clearTimeout(t); if (r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put('./', cp)); } res(r); }).catch(() => { clearTimeout(t); old().then(h => res(h || Response.error())); });
  }));
  e.respondWith(caches.match(e.request).then(h => h || fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); } return r; })));
});
