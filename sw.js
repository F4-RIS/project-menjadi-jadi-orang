const CACHE = 'sambung-alquran-v5';
const FONT = 'https://fonts.googleapis.com/css2?family=Amiri+Quran&display=swap';
// Al-Fatihah dan Juz 30
const SURAHS = [1, ...Array.from({ length: 37 }, (_, i) => 78 + i)];

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(['./', ...SURAHS.map(n => 'https://equran.id/api/v2/surat/' + n)]);
  await cache.add(FONT);
  const css = await (await cache.match(FONT)).text();
  await cache.addAll([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]));
  await self.skipWaiting();
})()));

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

// Ambil dari simpanan dulu, baru dari internet
self.addEventListener('fetch', event => {
  event.respondWith(caches.match(event.request, { ignoreVary: true })
    .then(hit => hit || fetch(event.request)));
});
