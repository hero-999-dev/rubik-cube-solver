// The browser build's service worker: every file of the build is kept on the device when the app
// is installed (or the page first opened), so the app opens with no network at all. tools/web.js
// writes the file list and the build's version in; a new build is a new cache, and the old one
// goes when the new one is ready.
const VERSION = '__VERSION__';
const FILES = __FILES__;
const CACHE = 'rcs-' + VERSION;

// Each file is asked of the site itself: the browser's own copy may be of the build before (GitHub Pages
// lets it be kept ten minutes), and would then stay in this build's cache.
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('rcs-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Kept files come from the device; anything else (and a file missing from the cache) from the network.
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  // The root only leads to the app's page. Kept or fetched, its answer is a followed redirect, and a
  // browser refuses a redirected answer to a page load (ERR_FAILED); so the root answers with the
  // redirect itself, with or without a network.
  if (url.pathname === new URL('./', self.registration.scope).pathname) {
    e.respondWith(Response.redirect(new URL('renderer/', self.registration.scope).href, 302));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const kept = await cache.match(e.request, { ignoreSearch: true });
    if (kept) return kept;
    // The root and the renderer's folder are its index page.
    const page = url.pathname.endsWith('/') ? await cache.match(new URL('index.html', url), { ignoreSearch: true }) : null;
    return page || fetch(e.request);
  }));
});
