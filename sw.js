const CACHE = 'marche-plus-v05-2-20261217';
const ROOT = new URL('./', self.location.href).href;
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(url => new Request(url, {cache:'reload'})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('marche-plus-v05-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', event => {
 const req = event.request;
 if (req.method !== 'GET' || !req.url.startsWith(ROOT)) return;
 if (req.mode === 'navigate') {
  event.respondWith(fetch(req).catch(() => caches.open(CACHE).then(cache => cache.match(new URL('index.html', ROOT).href))));
 } else {
  event.respondWith(caches.open(CACHE).then(cache => cache.match(req)).then(hit => hit || fetch(req)));
 }
});
