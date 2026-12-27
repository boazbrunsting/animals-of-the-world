/* Service worker for "Animals of the World".
 *
 * Three caches:
 *  - SHELL_CACHE: the app itself (HTML/manifest/icons/fonts) + species.json,
 *    regions.json, the world map and the regions' cover photos. Replaced as
 *    a whole whenever CACHE_VERSION changes.
 *  - IMAGE_CACHE: the pictures and offline basemaps of regions. Nothing is
 *    fetched for a region until the user opens or downloads it. From then on
 *    its thumbnails, distribution maps, basemap and the photos on the category
 *    tiles are fetched, and any that failed are retried on later app starts.
 *    Other photos are added as they are viewed, or all at once via the buttons in Settings.
 *  - STATE_CACHE: the list of opened regions, written by the page.
 *
 * Bump CACHE_VERSION on any deploy that changes the app, species.json or
 * regions.json.
 *
 * IMAGE_CACHE is deliberately NOT versioned: people download photos before
 * heading out of signal range, and an app update must not wipe them. A picture
 * or basemap is therefore never re-fetched once saved, so when replacing an
 * existing one, give the new one a new filename.
 */
const CACHE_VERSION = 'v14';
const SHELL_CACHE = `wildlog-shell-${CACHE_VERSION}`;
const IMAGE_CACHE = 'wildlog-images'; // same names as in index.html
const STATE_CACHE = 'wildlog-state';
const OPENED_REGIONS_URL = new URL('/wildlog-opened-regions', self.location.origin).href;

// Relative (no leading "/") so this works whether the site is hosted at a
// domain root or a sub-path like username.github.io/reponame/.
const SHELL_FILES = [
  './',
  'index.html',
  'storage.js',
  'backup.js',
  'manifest.json',
  'species.json',
  'regions.json',
  'icons/globe-180.png',
  'icons/globe-192.png',
  'icons/globe-512.png',
  'fonts/newsreader-latin-opsz-normal.woff2',
  'fonts/newsreader-latin-wght-italic.woff2',
  'maps/world.json',
  // The cover photo of each region, for the start screen (see regions.json).
  'images/elephant/primary.jpg',
  'images/tiger/primary.jpg',
  'vendor/leaflet/leaflet.js',
  'vendor/leaflet/leaflet.css',
  'vendor/leaflet/images/marker-icon.png',
  'vendor/leaflet/images/marker-icon-2x.png',
  'vendor/leaflet/images/marker-shadow.png',
];

const SHELL_URLS = new Set(SHELL_FILES.map(f => new URL(f, self.registration.scope).href));

const SAVED_FOLDERS = ['images/', 'maps/'].map(f => new URL(f, self.registration.scope).href);
const isSavedKind = url => SAVED_FOLDERS.some(f => url.startsWith(f));

// Bring pictures that are already on the device into IMAGE_CACHE under their
// current address, so that they aren't lost or downloaded again:
//  - saved by earlier versions of the app, in other caches;
//  - saved when the app was hosted in a differently named folder.
async function adoptOldImages() {
  const images = await caches.open(IMAGE_CACHE);
  const have = new Set((await images.keys()).map(r => r.url));
  for (const name of await caches.keys()) {
    if (!/^wildlog-(shell|photos)-/.test(name) || name === SHELL_CACHE) continue;
    const old = await caches.open(name);
    for (const req of await old.keys()) {
      if (!isSavedKind(req.url) || SHELL_URLS.has(req.url) || have.has(req.url)) continue;
      const res = await old.match(req);
      if (res) {
        await images.put(req.url, res);
        have.add(req.url);
      }
    }
  }
  for (const url of [...have]) {
    const file = !isSavedKind(url) && url.match(/\/((?:images|maps)\/.+)$/);
    if (!file) continue;
    const here = new URL(file[1], self.registration.scope).href;
    if (!have.has(here)) await images.put(here, await images.match(url));
    await images.delete(url);
  }
}

async function openedRegions() {
  const saved = await caches.match(OPENED_REGIONS_URL, {cacheName: STATE_CACHE});
  if (saved) return saved.json();
  // No list yet: any saved pictures are from before there were regions.
  const images = await caches.open(IMAGE_CACHE);
  return (await images.keys()).length ? ['southern-africa'] : [];
}

// Fetch whichever thumbnails, maps and tile photos of opened regions aren't saved yet.
// Failures are left for the next app start.
async function fillSmallImages() {
  const opened = await openedRegions();
  const shell = await caches.open(SHELL_CACHE);
  const [species, config] = await Promise.all(['species.json', 'regions.json'].map(f => shell.match(f)));
  if (!opened.length || !species || !config) return;
  const files = new Set();
  for (const r of (await config.json()).regions) {
    if (!opened.includes(r.id)) continue;
    files.add(r.basemap);
    for (const cover of Object.values(r.category_covers)) {
      for (const f of [cover.file, ...Object.values(cover.subcategories)]) files.add(f);
    }
  }
  for (const s of await species.json()) {
    for (const id of opened) {
      if (!s.regions[id]) continue;
      for (const img of [s.images.thumb, s.regions[id].map]) if (img && img.file) files.add(img.file);
    }
  }
  const images = await caches.open(IMAGE_CACHE);
  const have = new Set((await images.keys()).map(r => r.url));
  const urls = [...files].map(f => new URL(f, self.registration.scope).href).filter(u => !have.has(u));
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
        // other sites on the same address (username.github.io) have caches too
        .filter(k => k.startsWith('wildlog-') && ![SHELL_CACHE, IMAGE_CACHE, STATE_CACHE].includes(k))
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
      if (res && res.ok && isSavedKind(url.href)) {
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
