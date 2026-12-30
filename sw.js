// Fast starts and offline use. When a version is installed, every file of the
// app is stored together, and from then on the app opens from that copy. The
// browser looks for a new sw.js at each visit; a new one stores its own files,
// replaces the old copy and tells the open page, which offers to reload.
// Nothing else is stored and nothing is sent.
// The version, the mark of the contents and the list are written by
// `npm run offline-list`; Stage 2 fails when they are out of date.
const VERSION = '1.159.0';
const CONTENTS = '72999010bd85';
const FILES = [
  './',
  'css/base.css',
  'css/components.css',
  'css/figures.css',
  'css/fonts.css',
  'css/tokens.css',
  'dist/app.js',
  'dist/problems.js',
  'fonts/barlow-condensed-latin-600-normal.woff2',
  'fonts/barlow-condensed-latin-700-normal.woff2',
  'fonts/barlow-latin-400-normal.woff2',
  'fonts/barlow-latin-600-normal.woff2',
  'fonts/barlow-latin-700-normal.woff2',
  'icons/gcash-qr.png',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon.svg',
  'index.html',
  'js/theme-init.js',
  'manifest.webmanifest',
  'privacy.html',
];

const PREFIX = 'ramboo-cele-app-';
const CACHE = `${PREFIX}${VERSION}-${CONTENTS}`;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // All or nothing, each file checked with the server, so versions never mix.
    await cache.addAll(FILES.map((file) => new Request(file, { cache: 'no-cache' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
    await self.clients.claim();
    for (const page of await self.clients.matchAll({ type: 'window' })) page.postMessage({ version: VERSION });
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const stored = await (await caches.open(CACHE)).match(request, { ignoreSearch: true });
    return stored || fetch(request);
  })());
});
