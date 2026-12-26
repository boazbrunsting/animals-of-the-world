# Animals of Southern Africa

A wildlife sighting logbook — a Progressive Web App (PWA) for identifying and
recording wildlife and plants of Southern Africa. Think "field guide + personal
Pokédex." Built to work fully offline in the bush and to be shared with friends.

## What it does
- **Guide**: browse by category → subcategory → species. Each species page shows
  photo(s) with credits, an original "how to recognise it in the wild" description,
  a distribution map, and (where available) spoor and droppings.
- **Log a sighting**: pick a species (dropdown or search), set the location via
  current GPS / pick-on-map / manual lat-long, set date & time, add notes, and
  attach a photo from the camera roll (or camera).
- **Edit/delete** existing sightings.
- **My Sightings**: a Pokédex of species seen, with three views: Chronological (full
  log), By Category (species seen, with counts) and Map View (a dot per sighting on an
  offline map).
- **Search**: in the guide and on the log screen.
- **Backup**: JSON export/import in Settings.
- **Offline**: service worker caches the app, data, thumbnails and maps; a
  "Download everything for offline" button pre-fetches all full images.

## Architecture
- `index.html` — the whole app (single file, inline CSS/JS). (Originally wildlog.html.)
- `species.json` — all species data (names, category, subcategory, image filenames,
  credits, description), loaded by the app.
- `images/` — bundled, resized images (photos, thumbnails, distribution maps).
- `scripts/build_species.py` — pipeline that reads species.csv and builds
  species.json + images from Wikimedia Commons (main photos) and GBIF
  (taxonomy, distribution maps, other photos).
- `maps/southern-africa.json` — offline vector basemap for Map View, built from
  Natural Earth (public domain) by `scripts/build_basemap.py`.
- User sightings live in the browser (localStorage/IndexedDB) on each device —
  NOT in the repo.

## Hard rules
- **Data sources**: main species photos from **Wikimedia Commons** (the lead image
  of the species' Wikipedia article), because GBIF gave a lot of wrong pictures.
  GBIF photos are only a fallback or an extra photo. Distribution and taxonomy
  from **GBIF** (open data). Use openly licensed images only, keep each image's
  licence + attribution and show a credit line.
- **Descriptions are original** — never copy text from any source.
- **Never** use any content from the original "Wildlife V2" app.
- Offline-first: everything the field user needs must work with no signal (maps for
  *picking* a location are the one online-only feature).
- Paths must be **relative** (hosted from a GitHub Pages sub-path).
- No emojis in the UI. Dark-green theme; logo is the African continent in sand on
  dark green.
- Do not commit secrets (relevant once a backend is added — use host env vars).

## Hosting
- Public GitHub repo → **GitHub Pages**, served from `main` / root.
- Workflow: change → commit → `git push` → live site updates automatically.

## Scope & roadmap
- Current dataset: **birds and mammals** (~350 species). Reptiles, insects and
  plants to be added later by expanding `species.csv` and re-running the build.
- **Next major feature**: friends following each other — a social "feed" tab to the
  right of My Sightings, showing friends' recent sightings. This needs a backend
  (accounts + database + sync), e.g. Supabase or Firebase. It changes the app from
  purely on-device to partly cloud-synced. Plan the design (accounts, friend
  invites, privacy) before building.

## Conventions
- Commit at sensible milestones with clear messages.
- When unsure about a species' data (e.g. a name that won't match GBIF), flag it
  rather than inventing anything.
- Prefer lightweight, dependency-free solutions; the app should stay fast.
