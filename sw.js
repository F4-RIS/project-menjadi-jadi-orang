const CACHE = 'sambung-alquran-v9';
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

self.addEventListener('fetch', event => {
  const request = event.request;
  // Halaman game: ambil yang terbaru dari internet, pakai simpanan kalau offline
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(request.url, { cache: 'no-cache', signal: AbortSignal.timeout(5000) });
        if (!fresh.ok) throw new Error(fresh.status);
        await cache.put('./', fresh.clone());
        return fresh;
      } catch (e) {
        return (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }
  // Ayat dan huruf: ambil dari simpanan dulu, baru dari internet
  event.respondWith(caches.match(request, { ignoreVary: true })
    .then(hit => hit || fetch(request)));
});
