const APP_VERSION = '1.2.0';
const CACHE_VERSION = `toms-guide-shell-v${APP_VERSION}`;
const BASE = new URL('./', self.registration.scope);
const asset = path => new URL(path, BASE).href;

const APP_SHELL_PATHS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './version.json',
  './src/app-config.js',
  './src/app-render.js',
  './src/app-state.js',
  './src/app-update.js',
  './src/content-extra.js',
  './src/content-lessons-1.js',
  './src/content-lessons-2.js',
  './src/content-lessons-3.js',
  './src/view-dashboard.js',
  './src/view-learning.js',
  './src/view-safety.js',
  './src/view-support.js',
  './src/styles-01.css',
  './src/styles-02.css',
  './src/styles-03.css',
  './src/styles-04.css',
  './src/styles-05.css',
  './icons/icon.svg',
  './icons/maskable.svg',
  './icons/tom-avatar.svg'
];
const APP_SHELL = APP_SHELL_PATHS.map(asset);
const APP_SHELL_SET = new Set(APP_SHELL.map(url => {
  const normalized = new URL(url);
  normalized.search = '';
  normalized.hash = '';
  return normalized.href;
}));

async function precacheShell() {
  const cache = await caches.open(CACHE_VERSION);
  await Promise.all(APP_SHELL.map(async url => {
    const response = await fetch(url, { cache: 'reload', credentials: 'same-origin' });
    if (!response.ok) throw new Error(`Precache failed: ${response.status} ${url}`);
    await cache.put(url, response);
  }));
}

self.addEventListener('install', event => {
  event.waitUntil(precacheShell());
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('toms-guide-') && key !== CACHE_VERSION)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
  if (event.data?.type === 'GET_VERSION' && event.source) {
    event.source.postMessage({ type: 'APP_VERSION', version: APP_VERSION });
  }
});

function normalizedHref(url) {
  const normalized = new URL(url);
  normalized.search = '';
  normalized.hash = '';
  return normalized.href;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;
  if (!requestUrl.pathname.startsWith(BASE.pathname)) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request, { cache: 'no-store', credentials: 'same-origin' });
        if (response.ok) {
          const cache = await caches.open(CACHE_VERSION);
          await cache.put(asset('./index.html'), response.clone());
        }
        return response;
      } catch {
        return (await caches.match(asset('./index.html'))) || Response.error();
      }
    })());
    return;
  }

  const href = normalizedHref(request.url);
  if (!APP_SHELL_SET.has(href)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const response = await fetch(request, { cache: 'no-store', credentials: 'same-origin' });
    if (response.ok) await cache.put(request, response.clone());
    return response;
  })());
});
