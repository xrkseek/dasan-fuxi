const CACHE = 'fenzi-toulu-v3';
const ASSETS = ["./", "index.html", "../gate.js", "img/t01.jpg", "img/t02.jpg", "img/t03.jpg", "img/t04.jpg", "img/t05.jpg", "img/t06.jpg", "img/t07.jpg", "img/t08.jpg", "img/t09.jpg", "img/t10.jpg", "img/t11.jpg", "img/t12.jpg", "img/t13.jpg", "img/t14.jpg", "img/t15.jpg", "img/t16.jpg", "img/t17.jpg", "img/t18.jpg", "img/t19.jpg", "img/t20.jpg"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r && r.ok && new URL(e.request.url).origin === location.origin) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.match('index.html'))));
});
