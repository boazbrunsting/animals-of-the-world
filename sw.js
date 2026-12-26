/* Service worker for "Animals of Southern Africa".
 *
 * Two caches:
 *  - SHELL_CACHE: the app itself (HTML/manifest/icons) + species.json + every
 *    species' small thumbnail + distribution map. All precached on install
 *    so browsing/searching the whole guide works offline immediately.
 *  - PHOTO_CACHE: the larger primary/secondary/spoor/droppings photos,
 *    cache-first and filled in on demand as species pages are viewed (or all
 *    at once via the "Download everything for offline" button in Settings,
 *    which just fetches every photo URL -- this fetch handler does the
 *    actual caching either way).
 *
 * Bump CACHE_VERSION on any deploy that changes cached files; old-versioned
 * caches are removed on activate.
 */
const CACHE_VERSION = 'v4';
const SHELL_CACHE = `wildlog-shell-${CACHE_VERSION}`;
const PHOTO_CACHE = `wildlog-photos-${CACHE_VERSION}`;

// Relative (no leading "/") so this works whether the site is hosted at a
// domain root or a sub-path like username.github.io/reponame/.
const SHELL_FILES = [
  './',
  'index.html',
  'manifest.json',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-header.png',
  'maps/southern-africa.json',
  'vendor/leaflet/leaflet.js',
  'vendor/leaflet/leaflet.css',
  'vendor/leaflet/images/marker-icon.png',
  'vendor/leaflet/images/marker-icon-2x.png',
  'vendor/leaflet/images/marker-shadow.png',
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await cache.addAll(SHELL_FILES);
    try {
      const res = await fetch('species.json');
      await cache.put('species.json', res.clone());
      const data = await res.json();
      const smallUrls = new Set();
      for (const s of data) {
        const imgs = s.images || {};
        if (imgs.thumb && imgs.thumb.file) smallUrls.add(imgs.thumb.file);
        if (imgs.map && imgs.map.file) smallUrls.add(imgs.map.file);
      }
      const urls = [...smallUrls];
      const BATCH = 16;
      for (let i = 0; i < urls.length; i += BATCH) {
        await Promise.all(urls.slice(i, i + BATCH).map(u => cache.add(u).catch(() => {})));
      }
    } catch (e) {
      // offline install, or species.json hiccup -- shell/icons are still
      // cached, thumbnails/maps just won't be until the next successful load
    }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(k => k !== SHELL_CACHE && k !== PHOTO_CACHE)
      .map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const shellHit = await caches.match(req, {cacheName: SHELL_CACHE});
    if (shellHit) return shellHit;
    const photoHit = await caches.match(req, {cacheName: PHOTO_CACHE});
    if (photoHit) return photoHit;

    try {
      const res = await fetch(req);
      if (res && res.ok && url.pathname.includes('/images/')) {
        const cache = await caches.open(PHOTO_CACHE);
        cache.put(req, res.clone());
      }
      return res;
    } catch (err) {
      if (req.mode === 'navigate') {
        const fallback = await caches.match('index.html', {cacheName: SHELL_CACHE});
        if (fallback) return fallback;
      }
      throw err;
    }
  })());
});
