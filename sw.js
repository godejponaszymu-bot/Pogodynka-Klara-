// ZMIENIAJ TĘ WERSJĘ PRZY KAŻDEJ AKTUALIZACJI APLIKACJI!
// Np. na 'pogoda-klara-cache-v2', 'pogoda-klara-cache-v3' itd.
const CACHE_NAME = 'pogoda-klara-cache-v5';

const assetsToCache = [
  '/',
  'index.html',
  'https://fonts.googleapis.com/css2?family=Quicksand:wght@400;600;700&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.1.1/css/all.min.css',
  'https://fonts.gstatic.com/s/quicksand/v37/6xK-dSZaM9iE8KbpRA_LJ3z8mH9BOJvgkP8o58a-wg.woff2'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(assetsToCache);
      })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

self.addEventListener('fetch', event => {
  if (event.request.url.includes('api.weatherapi.com')) {
    return;
  }
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});
