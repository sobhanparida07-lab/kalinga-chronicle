const CACHE_NAME = 'kalinga-chronicle-v34';
const PRECACHE_URLS = [
  './',
  './index.html',
  './vedas.html',
  './slides.html',
  './quiz.html',
  './privacy.html',
  './ethos.html',
  './origins.html',
  './technologies.html',
  './landmarks.html',
  './atlas.html',
  './wars.html',
  './paika.html',
  './maritime.html',
  './temples.html',
  './arts-heritage.html',
  './food-culture.html',
  './legends.html',
  './research.html',
  './stories.html',
  './styles.css',
  './i18n.js',
  './audio.js',
  './search.js',
  './data.js',
  './research-data.js',
  './stories-data.js',
  './atlas-data.js',
  './landmarks-data.js',
  './origins-data.js',
  './technologies-data.js',
  './ethos-data.js',
  './quiz-data.js',
  './app.js',
  './pages.js',
  './research.js',
  './stories.js',
  './atlas.js',
  './landmarks.js',
  './origins.js',
  './technologies.js',
  './ethos.js',
  './quiz.js',
  './manifest.webmanifest',
  './assets/hero-kalinga.jpg',
  './assets/jagannath-temple.jpg',
  './assets/real/konark-sun.jpg',
  './assets/real/konark-sun-zoom.jpg',
  './assets/paika-defense.jpg',
  './assets/paika-akhada.jpg',
  './assets/odisha-cuisine.jpg',
  './assets/maritime-ports.jpg',
  './assets/odissi-arts.jpg',
  './assets/raibania-fort.jpg',
  './assets/bhauma-queens.jpg',
  './assets/talapatra-science.jpg',
  './assets/sewn-boita.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  const isCode = /\.(html|js|css)$/i.test(reqUrl.pathname) || reqUrl.pathname.endsWith('/');
  if (isCode) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then(
      (cached) =>
        cached ||
        fetch(event.request).then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
    )
  );
});
