/* Service worker for "Animals of Southern Africa".
 *
 * Two caches:
 *  - SHELL_CACHE: the app itself (HTML/manifest/icons) + species.json.
 *    Replaced as a whole whenever CACHE_VERSION changes.
 *  - IMAGE_CACHE: every species image. Thumbnails and distribution maps are
 *    fetched on install, and any that failed are retried on later app starts.
 *    Larger photos are added as species pages are viewed, or all at once via
 *    the download button in Settings.
 *
 * Bump CACHE_VERSION on any deploy that changes the app or species.json.
 *
 * IMAGE_CACHE is deliberately NOT versioned: people download photos before
 * heading out of signal range, and an app update must not wipe them. An image
 * is therefore never re-fetched once saved, so when replacing an existing
 * image, give the new one a new filename.
 */
const CACHE_VERSION = 'v8';
const SHELL_CACHE = `wildlog-shell-${CACHE_VERSION}`;
const IMAGE_CACHE = 'wildlog-images'; // same name as in index.html

// Relative (no leading "/") so this works whether the site is hosted at a
// domain root or a sub-path like username.github.io/reponame/.
const SHELL_FILES = [
  './',
  'index.html',
  'manifest.json',
  'species.json',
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

const IMAGE_ROOT = new URL('images/', self.registration.scope).href;

// Copy images saved by earlier versions of the app into IMAGE_CACHE, so that
// updating doesn't lose them.
async function adoptOldImages() {
  const images = await caches.open(IMAGE_CACHE);
  const have = new Set((await images.keys()).map(r => r.url));
  for (const name of await caches.keys()) {
    if (!/^wildlog-(shell|photos)-/.test(name) || name === SHELL_CACHE) continue;
    const old = await caches.open(name);
    for (const req of await old.keys()) {
      if (!req.url.startsWith(IMAGE_ROOT) || have.has(req.url)) continue;
      const res = await old.match(req);
      if (res) {
        await images.put(req.url, res);
        have.add(req.url);
      }
    }
  }
}

// Fetch whichever thumbnails and maps aren't saved yet. Failures are left for
// the next app start.
async function fillSmallImages() {
  const shell = await caches.open(SHELL_CACHE);
  const res = await shell.match('species.json');
  if (!res) return;
  const images = await caches.open(IMAGE_CACHE);
  const have = new Set((await images.keys()).map(r => r.url));
  const missing = new Set();
  for (const s of await res.json()) {
    const imgs = s.images || {};
    for (const img of [imgs.thumb, imgs.map]) {
      if (!img || !img.file) continue;
      const url = new URL(img.file, self.registration.scope).href;
      if (!have.has(url)) missing.add(url);
    }
  }
  const urls = [...missing];
  const BATCH = 16;
  for (let i = 0; i < urls.length; i += BATCH) {
    await Promise.all(urls.slice(i, i + BATCH).map(u => images.add(u).catch(() => {})));
  }
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    // 'reload' skips the browser's own HTTP cache, which could otherwise store
    // a recently loaded old copy of the app under the new version.
    await cache.addAll(SHELL_FILES.map(u => new Request(u, {cache: 'reload'})));
    try {
      await adoptOldImages();
      await fillSmallImages();
    } catch (e) {
      // e.g. storage full -- the app itself still works, images are retried later
    }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // Again, for photos the previous version saved while this one installed.
    // If it fails, keep the old caches rather than lose the photos.
    let adopted = true;
    try { await adoptOldImages(); } catch (e) { adopted = false; }
    if (adopted) {
      const keys = await caches.keys();
      await Promise.all(keys
        .filter(k => k !== SHELL_CACHE && k !== IMAGE_CACHE)
        .map(k => caches.delete(k)));
    }
    await self.clients.claim();
  })());
});

// Sent by the page each time the app starts.
self.addEventListener('message', event => {
  if (event.data === 'fill-images') event.waitUntil(fillSmallImages().catch(() => {}));
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const shellHit = await caches.match(req, {cacheName: SHELL_CACHE});
    if (shellHit) return shellHit;
    const imageHit = await caches.match(req, {cacheName: IMAGE_CACHE});
    if (imageHit) return imageHit;

    try {
      const res = await fetch(req);
      if (res && res.ok && url.href.startsWith(IMAGE_ROOT)) {
        const copy = res.clone();
        event.waitUntil(caches.open(IMAGE_CACHE)
          .then(cache => cache.put(req, copy))
          .catch(() => {})); // e.g. storage full -- still show the photo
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
