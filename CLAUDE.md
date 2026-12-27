# Animals of the World

A wildlife sighting logbook — a Progressive Web App (PWA) for identifying and
recording wildlife, region by region (Southern Africa and India). Think "field guide + personal
Pokédex." Built to work fully offline in the bush and to be shared with friends.

## What it does
- **Regions**: the start screen lists the regions; tapping one opens its guide.
  No toggle or switch between regions, just a back link.
- **Guide**: browse the open region by category → subcategory → species. Each species page shows
  photo(s) with credits, an original "how to recognise it in the wild" description,
  a distribution map, and (where available) spoor and droppings.
- **Log a sighting**: pick a region (defaults to the open one) and a species (dropdown or search), set the location via
  current GPS / pick-on-map / manual lat-long, set date & time, add notes, and
  attach a photo from the camera roll (or camera).
- **Edit/delete** existing sightings.
- **My Sightings**: a Pokédex of species seen, with four views: By Date (full
  log), By Category (species seen, with counts; sections fold), By Region and Map (a dot per
  sighting on an offline, zoomable map, with a drop-down to go to a region or the whole world).
- **Search**: in the guide and on the log screen, within the open/chosen region.
- **Backup**: in Settings, a "Full backup" (.zip with a data file and separate photo
  files) or "Quick backup" (the same without photos). All older backups still import.
- **Light mode**: a switch in Settings, for bright sun. Dark is the default.
- **Offline**: service worker caches the app and data, plus the thumbnails, maps and
  tile photos of regions the user has opened. Settings has "Download all" and a download (with
  its size) and remove button per region. Unopened regions are never downloaded by
  themselves; removing a download never touches sightings.

## Architecture
- `index.html` — the app's screens (inline CSS/JS). (Originally wildlog.html.)
- `storage.js` — `Store`, the only code that reads or saves the user's data. Its
  functions are listed at the top. A future iPhone app (Capacitor) swaps in native
  storage by providing the same functions, so never use IndexedDB or localStorage for
  user data anywhere else.
- `backup.js` — `Backup`, makes and imports backups (format described at the top).
- `regions.json` — the regions: name, accent colour (and a darker one for text in light
  mode), subcategory order, cover photos, map bounds, offline basemap, download size
  (written by the build scripts). Every category and subcategory needs a cover photo
  there, and the region's own cover must also be listed in `sw.js`.
- `fonts/` — Newsreader (SIL Open Font License), the serif for names and titles.
- `species.json` — all species, **one entry per species** however many regions it
  lives in. `regions` in the entry holds what differs per region: subcategory, map,
  and sometimes a local common name or an extra note. Species are matched at species
  level (some names include a subspecies). **Never change an existing `id`**: stored
  sightings and backups refer to it.
- `images/` — bundled, resized images (photos, thumbnails, distribution maps:
  `map.png` for Southern Africa, `map-<region>.png` or `.webp` for others). New ones are
  **WebP, at most 480 px and under 50 KB**; older JPEG/PNG ones stay as they are.
- `scripts/build_species.py` — Southern Africa: reads species.csv, builds from
  Wikimedia Commons (main photos) and GBIF (taxonomy, maps, other photos).
- `scripts/build_region.py` — other regions: reads e.g. species_india.csv and
  `scripts/data/india_facts.json` (researched texts with their source URL and
  `venomous` flag; a species is only built once it is in there; `unsure` says what
  should be double-checked). `--texts`, `--maps`
  and `--sizes` redo just that part. Maps are marked `approximate` when iNaturalist
  hides the exact locations of most records.
- `maps/<region>.json` — offline vector basemaps for Map View, built from
  Natural Earth (public domain) by `scripts/build_basemap.py`. `world.json` is the
  coarse map behind them and comes with the app itself.
- `sw.js` — bump `CACHE_VERSION` when the app, species.json or regions.json changes.
  Saved pictures and maps are never re-fetched: a replaced one needs a new filename.

## Sightings, photos and backups
- They live in the browser on each device (IndexedDB `wildlog`: `sightings`, `photos`
  for details, `files` for the pictures as raw image bytes) — NOT in the repo. Not
  Blobs, because Safari has a history of losing Blobs kept in IndexedDB.
- Until December 2026 everything was one localStorage list, `wildlog_sightings_v1`,
  which failed at about 5 MB. `Store.open()` moves that list over in one step, reads
  everything back, and only then removes it. Keep this upgrade: phones may skip
  versions. A version from before it doesn't see the moved sightings, so going back
  to one means exporting first (it can't read .zip backups either).
- Every sighting has a `region`; ones without (older versions, old backups) are
  Southern Africa. Never drop a sighting with an unknown species id or region. Keep
  the names of the storage keys, database and caches as they are.
- Photos are at most 1600 px and 400 KB. Each has a unique `id`, an empty
  `libraryLink` (for linking to the iPhone photo library later), and from before
  compressing `originalName`, `takenAt`, `originalWidth` and `originalHeight`;
  unknown ones stay blank (always so for photos from older versions).
- Importing only adds. A sighting already on the device stays as it is, and only gets
  its photo from the backup if it has none on the device. If the backup format
  changes, raise `FORMAT` in `backup.js` and keep reading all earlier ones.
- Saving can fail (full device): always tell the user and keep what they entered.

## Hard rules
- **Data sources**: main species photos from **Wikimedia Commons** (the lead image
  of the species' Wikipedia article), because GBIF gave a lot of wrong pictures.
  GBIF photos are only a fallback or an extra photo. Distribution and taxonomy
  from **GBIF** (open data). Use openly licensed images only, keep each image's
  licence + attribution and show a credit line.
- **Descriptions are original** — never copy text from any source. Look up the facts
  first and store the source URL. Mark venomous species clearly.
- **Never** use any content from the original "Wildlife V2" app.
- Offline-first: everything the field user needs must work with no signal (maps for
  *picking* a location are the one online-only feature).
- Paths must be **relative** (hosted from a GitHub Pages sub-path), and nothing may
  depend on the repo name (renamed from "animals-southern-africa" in December 2026).
- No emojis in the UI. Warm charcoal theme (chosen by Boaz, December 2026): sand only for
  buttons, links and what is selected; **green only to mark species the user has seen**;
  each region its own accent (terracotta for Southern Africa, saffron for India). Light
  mode uses darker versions of these, since they are too pale on white. Colours are the
  CSS variables at the top of `index.html`. Large photo tiles for regions and categories,
  full-width photo on species pages. The distribution maps are still dark-green pictures;
  an SVG filter (`setMapColors`) recolours them on screen, so build new ones in the same green.
- The app icon is a sand globe on dark green. (`icons/header-*.png` are no longer shown.)
- Do not commit secrets (relevant once a backend is added — use host env vars).

## Hosting
- Public GitHub repo → **GitHub Pages**, served from `main` / root.
  Live at https://boazbrunsting.github.io/animals-of-the-world/
- Workflow: change → commit → `git push` → live site updates automatically.

## Scope & roadmap
- Southern Africa: **birds and mammals** (370 species). Reptiles, insects and
  plants to be added later by expanding `species.csv` and re-running the build.
- India: **birds, mammals, reptiles and amphibians**, all 593 species of
  `species_india.csv`.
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
