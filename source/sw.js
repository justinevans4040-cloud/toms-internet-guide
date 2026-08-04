const CACHE_VERSION = 'toms-guide-v1.1.0';
const RUNTIME_CACHE = 'toms-guide-runtime-v1.1.0';
const BASE = new URL('./', self.registration.scope);
const asset = path => new URL(path, BASE).href;

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './src/app.js',
  './src/content.js',
  './src/styles.css',
  './src/assets/tom-avatar.png',
  './src/assets/fontawesome/css/all.min.css',
  './src/assets/fontawesome/webfonts/fa-regular-400.woff2',
  './src/assets/fontawesome/webfonts/fa-solid-900.woff2',
  './src/assets/fontawesome/webfonts/fa-brands-400.woff2',
  './src/assets/fontawesome/webfonts/fa-v4compatibility.woff2',
  './icons/icon-32.png',
  './icons/icon-152.png',
  './icons/icon-167.png',
  './icons/apple-touch-icon-180.png',
  './icons/icon-192.png',
  './icons/icon-384.png',
  './icons/icon-512.png',
  './icons/maskable-192.png',
  './icons/maskable-512.png'
].map(asset);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => ![CACHE_VERSION, RUNTIME_CACHE].includes(key)).map(key => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) caches.open(RUNTIME_CACHE).then(cache => cache.put(request, response.clone()));
          return response;
        })
        .catch(async () => (await caches.match(request)) || caches.match(asset('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      const network = fetch(request).then(response => {
        if (response.ok) caches.open(RUNTIME_CACHE).then(cache => cache.put(request, response.clone()));
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
