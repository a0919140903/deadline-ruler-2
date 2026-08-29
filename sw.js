/* 極簡快取：讓程式在沒網路時仍打得開。
   改版後把 VERSION 加一，舊快取會自動清掉。 */
const VERSION = 'deadline-ruler-v4';
const ASSETS = [
  './', './index.html', './manifest.json',
  './icon-48.png', './icon-128.png', './icon-192.png', './icon-512.png', './icon.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* 網路優先，失敗才用快取，這樣改版能立刻看到新版 */
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(e.request, copy)).catch(()=>{});
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
