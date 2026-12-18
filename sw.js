// Offline cache: after the first visit the app works with no internet.
const CACHE = 'lwf-v14';
const FILES = ['./', './index.html', './world.html', './bangladesh.html', './measure.html', './puzzle.html', './learn.html','./abc.html','./math2.html','./fun.html','./habits.html','./report.html', './data/bdmap.js', './lib.js', './lib.css', './data/world.js', './data/countries.js', './fonts/hind-siliguri-bengali-400-normal.woff2', './fonts/hind-siliguri-bengali-700-normal.woff2', './fonts/hind-siliguri-latin-400-normal.woff2', './fonts/hind-siliguri-latin-700-normal.woff2', './manifest.json', './images/icon-192.png', './images/icon-512.png', './images/logo.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// Network first (so updates show at once), cache as the offline fallback.
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))); });
