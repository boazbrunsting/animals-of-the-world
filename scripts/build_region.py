#!/usr/bin/env python3
"""Add a region's species to species.json (built first for India).

One species is ONE entry in species.json, however many regions it lives in:

    {"id": "leopard", ..., "regions": {
        "southern-africa": {"subcategory": "Cats", "map": {...}},
        "india":           {"subcategory": "Cats", "map": {...}, "note": "..."}}}

For every species in the region's CSV that has a researched text in
scripts/data/<region>_facts.json, this script

  * looks for an existing entry of the same species (GBIF species, with the
    exceptions in <region>_matches.json) and extends it; its id, photos and
    description are never touched. Otherwise it adds a new entry;
  * photo: lead image of the Wikipedia article, from Wikimedia Commons;
  * mammals: spoor and droppings from GBIF, if a clearly tagged one exists;
  * map: GBIF records since 1980 in the region's country, as a presence grid;
  * marks the map "approximate" if iNaturalist hides the exact locations of
    most of its records of the species there.

New pictures are saved as WebP, at most 480 pixels and under 50 KB each.
Then it refreshes the download sizes in regions.json.

    python3 scripts/build_region.py india               # everything not built yet
    python3 scripts/build_region.py india --only tiger,lion --force
    python3 scripts/build_region.py india --texts       # only re-read <region>_facts.json
    python3 scripts/build_region.py india --maps        # only redraw the maps
    python3 scripts/build_region.py --sizes             # only refresh sizes

Needs: requests, Pillow, matplotlib, mapbox-vector-tile.
Wikimedia limits requests from shared addresses strictly, so its API is asked
about many species at once and photos are fetched slowly, already resized.
"""
import argparse
import csv
import functools
import hashlib
import io
import json
import sys
import time

import requests
from PIL import Image, ImageOps

import build_species as bs

ROOT, DATA_DIR, IMAGES_DIR = bs.ROOT, bs.DATA_DIR, bs.IMAGES_DIR
REGIONS_PATH = ROOT / "regions.json"
INAT_API = "https://api.inaturalist.org/v1/observations"
INAT_TAXA = "https://api.inaturalist.org/v1/taxa"
ADHOC_API = "https://api.gbif.org/v2/map/occurrence/adhoc/4/%d/%d.mvt"
DENSITY_API = "https://api.gbif.org/v2/map/occurrence/density/2/%d/%d.mvt"

# How to build a region; what the app itself needs to know is in regions.json.
BUILD = {
    "india": {
        "csv": "species_india.csv",
        "country": "IN",
        "inat_place": 6681,
        # GBIF map tiles (zoom 2, 45 degrees each) that cover the region
        "tiles": [(5, 1), (6, 1)],
    },
}
TILE = 45               # degrees covered by one map tile, 4096 units wide
CELL = 64               # units per square on the map, 0.7 degrees
SEA_LIMIT = 3.4         # degrees, about 200 nautical miles
SINCE = 1980            # older records say little about where a species lives now
MAX_BYTES = 50_000      # per photo
PHOTO_ROLES = ("primary", "secondary", "spoor", "droppings", "thumb")


def read_json(path, default=None):
    return json.loads(path.read_text()) if path.exists() else default


def get_patiently(url, params=None):
    """GET that waits as long as the server asks when it is rate limiting."""
    for attempt in range(10):
        try:
            resp = bs.session.get(url, params=params, timeout=60)
        except requests.RequestException as e:
            if attempt == 9 or "403 Forbidden" in str(e):   # a host the proxy doesn't allow
                raise
            time.sleep(5)
            continue
        if resp.status_code != 429 and resp.status_code < 500:
            return resp
        wait = min(int(resp.headers.get("retry-after") or 5 * (attempt + 1)), 120)
        print(f"    (waiting {wait}s for {url.split('/')[2]})")
        time.sleep(wait + 1)
    resp.raise_for_status()
    return resp


# ---------------------------------------------------------------- photos
def wiki_query(api, **params):
    raw = json.dumps([api, params], sort_keys=True)
    cache = bs.WIKI_CACHE_DIR / f"q-{hashlib.sha1(raw.encode()).hexdigest()}.json"
    if cache.exists():
        return json.loads(cache.read_text())
    resp = get_patiently(api, {"action": "query", "format": "json", **params})
    resp.raise_for_status()
    data = resp.json().get("query", {})
    cache.write_text(json.dumps(data))
    return data


def follow(query, title):
    """Title after Wikipedia's normalisation and redirects."""
    steps = {x["from"]: x["to"] for key in ("normalized", "redirects") for x in query.get(key, [])}
    while title in steps:
        title = steps.pop(title)
    return title


def resized_url(info):
    """Address of a resized copy. For a picture that is only little wider than
    500 pixels, or smaller, Commons gives the original, and it blocks shared
    addresses that fetch originals; the next standard size down is fine."""
    url = info["thumburl"].split("?")[0]
    if "/thumb/" in url:
        return url
    folder, name = url.split("/commons/")[1].rsplit("/", 1)
    return f"https://thumb.wikimedia.org/wikipedia/commons/thumb/{folder}/{name}/330px-{name}"


def find_photos(rows, facts):
    """{scientific name: photo info} using a few batched queries. "photo" in the
    facts names another Commons file, or is "gbif" (or "gbif:<record number>") if Commons has no good one."""
    files = {r["scientific_name"]: facts[r["scientific_name"]].get("photo") for r in rows}
    todo = [name for name, file in files.items() if not file]
    for i in range(0, len(todo), 50):
        batch = todo[i:i + 50]
        titles = {name: facts[name].get("wiki_title", name) for name in batch}
        q = wiki_query(bs.WIKIPEDIA_ACTION_API, titles="|".join(titles.values()), redirects=1,
                       prop="pageimages", piprop="name", pilimit=50)
        by_title = {p["title"]: p.get("pageimage") for p in q.get("pages", {}).values()}
        for name in batch:
            files[name] = by_title.get(follow(q, titles[name]))
    photos = {}
    names = [n for n in files if files[n] and not files[n].startswith("gbif")]
    for i in range(0, len(names), 25):
        batch = names[i:i + 25]
        q = wiki_query(bs.COMMONS_ACTION_API, titles="|".join("File:" + files[n] for n in batch),
                       prop="imageinfo", iiprop="extmetadata|url", iiurlwidth=500,
                       iiextmetadatafilter="LicenseShortName|Artist")
        by_title = {p["title"]: p.get("imageinfo") for p in q.get("pages", {}).values()}
        for name in batch:
            info = (by_title.get(follow(q, "File:" + files[name])) or [None])[0]
            if not info:
                continue
            meta = info.get("extmetadata", {})
            licence = meta.get("LicenseShortName", {}).get("value")
            if not bs.wiki_license_is_open(licence):
                continue
            photos[name] = {
                "url": resized_url(info),
                "credit": {
                    "license": licence,
                    "creator": bs._strip_html(meta.get("Artist", {}).get("value")) or "Unknown",
                    "source": info["descriptionurl"],
                    "publisher": "Wikimedia Commons",
                },
            }
    return photos


def save_webp(im, dest, max_dim, quality):
    """Save at most max_dim pixels wide or high and under MAX_BYTES."""
    im = im.convert("RGB")
    im.thumbnail((max_dim, max_dim), Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    while True:
        im.save(dest, "WEBP", quality=quality, method=6)
        if dest.stat().st_size < MAX_BYTES:
            return
        quality -= 5


def save_from_url(url, dest, max_dim, quality):
    time.sleep(1)
    try:
        resp = get_patiently(url)
        if not resp.ok:
            return False
        im = ImageOps.exif_transpose(Image.open(io.BytesIO(resp.content)))
        if min(im.size) < 80:
            return False
        if "A" in im.getbands() or "transparency" in im.info:
            im = im.convert("RGBA")
            im = Image.alpha_composite(Image.new("RGBA", im.size, (15, 26, 18, 255)), im)
        save_webp(im, dest, max_dim, quality)
    except OSError:                    # includes requests' own errors
        return False
    return True


def gbif_photo(taxon_key, country, exclude, **filters):
    """An openly licensed photo from the region's own records."""
    keywords = filters.pop("keywords", None)
    safe = filters.pop("safe", None)
    records = bs.search_occurrences(taxon_key, countries=[country], use_geometry=False, limit=100,
                                    human_observation_only=True, **filters)
    media, rec, _ = bs.pick_licensed_media(records, keywords, safe, exclude)
    if not media and keywords:
        for word in safe[:3]:
            records = bs.search_occurrences(taxon_key, countries=[country], use_geometry=False,
                                            q=word, limit=30, human_observation_only=True)
            media, rec, _ = bs.pick_licensed_media(records, keywords, safe, exclude)
            if media:
                break
    return (media["identifier"], bs.build_credit(media, rec)) if media else None


def build_images(row, sid, fact, photo, taxon_key, cfg, blocklist, flags):
    images, folder = {}, IMAGES_DIR / sid
    exclude = set(blocklist)

    def add(role, url, credit, max_dim=bs.MAX_IMAGE_DIM, quality=74, **extra):
        dest = folder / f"{role}.webp"
        if save_from_url(url, dest, max_dim, quality):
            images[role] = {**credit, **extra, "file": str(dest.relative_to(ROOT))}
        else:
            flags.append(f"could not download/save {role} image")

    if photo and photo["credit"]["source"] not in exclude:
        add("primary", photo["url"], photo["credit"], quality=78,
            **({"sex": fact["photo_sex"]} if fact.get("photo_sex") else {}))
    if "primary" not in images:
        record = (fact.get("photo") or "").partition("gbif:")[2]
        if record:
            rec = bs.session.get(f"https://api.gbif.org/v1/occurrence/{record}").json()
            found = rec["media"][0]["identifier"], bs.build_credit(rec["media"][0], rec)
        else:
            found = gbif_photo(taxon_key, cfg["country"], exclude)
        if found:
            exclude.add(found[0])
            add("primary", *found)
            flags.append("no Wikimedia photo; used a GBIF photo")
    if "primary" not in images:
        flags.append("no licensed photo found (Wikipedia or GBIF)")

    if fact.get("second_photo_sex"):
        sex = fact["second_photo_sex"]
        found = gbif_photo(taxon_key, cfg["country"], exclude, sex=sex.capitalize())
        if found:
            exclude.add(found[0])
            add("secondary", *found, sex=sex)

    if row["category"] == "mammals":   # unreliable for other classes, see build_species.py
        for role, words, safe in (
                ("spoor", bs.SPOOR_KEYWORDS, bs.SPOOR_TEXT_SAFE_KEYWORDS),
                ("droppings", bs.DROPPINGS_KEYWORDS, bs.DROPPINGS_TEXT_SAFE_KEYWORDS)):
            if role in fact.get("skip_photos", []):
                continue               # looked at by eye and rejected
            found = gbif_photo(taxon_key, cfg["country"], exclude, keywords=words, safe=safe)
            if found:
                exclude.add(found[0])
                add(role, *found, max_dim=360)

    if "primary" in images:
        save_webp(Image.open(folder / "primary.webp"), folder / "thumb.webp", 120, 62)
        images["thumb"] = {"file": f"images/{sid}/thumb.webp"}
    return images


# ---------------------------------------------------------------- map
@functools.lru_cache
def country_test(region):
    """Function telling whether (lon, lat) is in the region's country, or in
    the sea nearer to it than to any neighbour. GBIF's map tiles can't be
    filtered by species and country at once."""
    from matplotlib.path import Path as Outline
    base = read_json(DATA_DIR / f"{region}_basemap.json")
    own, others = ([Outline(p) for p in base[k]] for k in ("polygons", "neighbours"))

    def distance2(outlines, x, y):
        return min(((o.vertices - (x, y)) ** 2).sum(axis=1).min() for o in outlines)

    @functools.lru_cache(maxsize=None)
    def test(x, y):
        if any(o.contains_point((x, y)) for o in own):
            return True
        if any(o.contains_point((x, y)) for o in others):
            return False
        near = distance2(own, x, y)
        return near < SEA_LIMIT ** 2 and near < distance2(others, x, y)
    return test


def density_cells(taxon_key, cfg, inside):
    """[(lon, lat, size, records)]: squares of 0.7 degrees with GBIF records.
    Unlike a page of search results this counts every record."""
    import mapbox_vector_tile
    cells = {}
    for x, y in cfg["tiles"]:
        resp = get_patiently(DENSITY_API % (x, y), {
            "taxonKey": taxon_key, "year": f"{SINCE},{time.gmtime().tm_year}",
            "srs": "EPSG:4326", "bin": "square", "squareSize": 8})
        if resp.status_code == 204 or "missing the expected layer" in resp.text[:80]:
            continue                   # nothing recorded in this tile
        resp.raise_for_status()
        layer = mapbox_vector_tile.decode(resp.content, default_options={"y_coord_down": True})
        for f in layer.get("occurrence", {}).get("features", []):
            ring = f["geometry"]["coordinates"][0]
            left, top = min(p[0] for p in ring), min(p[1] for p in ring)
            if inside(-180 + TILE * (x + (left + 4) / 4096), 90 - TILE * (y + (top + 4) / 4096)):
                key = (x * 4096 + left // CELL * CELL, y * 4096 + top // CELL * CELL)
                cells[key] = cells.get(key, 0) + f["properties"]["total"]
    size = CELL * TILE / 4096
    return [(-180 + left * TILE / 4096, 90 - top * TILE / 4096 - size, size, n)
            for (left, top), n in cells.items()]


def add_named_cells(cells, name, cfg, inside):
    """Add the records that GBIF keeps under a newer name it doesn't recognise
    yet, and so doesn't count for the species. Only the "adhoc" map can search
    by name. It returns loose points, on tiles a quarter of the size."""
    import mapbox_vector_tile
    size, total = CELL * TILE / 4096, {}
    for lon, lat, _, n in cells:
        total[round((lon + 180) / size), round((90 - lat) / size) - 1] = n
    for x, y in ((x * 4 + i, y * 4 + j) for x, y in cfg["tiles"] for i in range(4) for j in range(4)):
        resp = get_patiently(ADHOC_API % (x, y), {
            "verbatimScientificName": name, "year": f"{SINCE},{time.gmtime().tm_year}",
            "srs": "EPSG:4326", "mode": "GEO_CENTROID"})
        if resp.status_code == 204 or not resp.content:
            continue
        resp.raise_for_status()
        layer = mapbox_vector_tile.decode(resp.content, default_options={"y_coord_down": True}).get("occurrence")
        for f in layer["features"] if layer else []:
            px, py = (c / layer["extent"] for c in f["geometry"]["coordinates"])
            if not (0 <= px < 1 and 0 <= py < 1):
                continue               # belongs to the next tile
            lon, down = -180 + TILE / 4 * (x + px), TILE / 4 * (y + py)
            if inside(round(lon, 2), round(90 - down, 2)):
                key = (int((lon + 180) // size), int(down // size))
                total[key] = total.get(key, 0) + f["properties"]["total"]
    return [(-180 + i * size, 90 - (j + 1) * size, size, n) for (i, j), n in total.items()]


def render_map(region, cells, dest):
    """Same look as build_species.render_map, with the region's own outline."""
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt

    base = read_json(DATA_DIR / f"{region}_basemap.json")
    west, south, east, north = base["bbox"]
    fig, ax = plt.subplots(figsize=(2.6, 2.6), dpi=110)
    fig.patch.set_facecolor("#0f1a12")
    for key, fill, edge, z in (("neighbours", "#17251a", "#24372a", 1), ("polygons", "#20321f", "#3a5536", 1.5)):
        for poly in base[key]:
            ax.fill([p[0] for p in poly], [p[1] for p in poly], fc=fill, ec=edge, linewidth=0.6, zorder=z)
    for lon, lat, size, _ in cells:
        ax.add_patch(plt.Rectangle((lon, lat), size, size, facecolor="#e0a83c", edgecolor="#e0a83c",
                                   linewidth=0.2, alpha=0.55, zorder=2))
    ax.set_xlim(west, east)
    ax.set_ylim(south, north)
    ax.set_aspect(1.08)                # 1/cos(latitude) in the middle of India
    ax.axis("off")
    dest.parent.mkdir(parents=True, exist_ok=True)
    drawn = io.BytesIO()
    fig.savefig(drawn, bbox_inches="tight", pad_inches=0.02, facecolor=fig.get_facecolor())
    plt.close(fig)
    im = Image.open(drawn).convert("RGB").quantize(colors=48, method=Image.MEDIANCUT)
    im.convert("RGB").save(dest, "WEBP", lossless=True, method=6)


def inat_counts(name, cfg):
    """(all, hidden) verifiable iNaturalist observations in the region."""
    counts = []
    # By id if possible: a search by name also finds similar names
    time.sleep(1)
    resp = get_patiently(INAT_TAXA, {"q": name, "per_page": 30})
    resp.raise_for_status()
    ids = [t["id"] for t in resp.json()["results"] if t["name"] == name and t["is_active"]]
    taxon = {"taxon_id": ids[0]} if ids else {"taxon_name": name}
    for extra in ({}, {"taxon_geoprivacy": "obscured,private,obscured_private"}):
        time.sleep(1)
        resp = get_patiently(INAT_API, {**taxon, "place_id": cfg["inat_place"],
                                        "verifiable": "true", "per_page": 0, **extra})
        resp.raise_for_status()
        counts.append(resp.json()["total_results"])
    return counts


def build_map(row, region, sid, fact, taxon_key, cfg, flags):
    # "gbif_names_only": GBIF counts e.g. dogs as wolves, the recorded name doesn't
    cells = [] if fact.get("gbif_names_only") else density_cells(taxon_key, cfg, country_test(region))
    for name in fact.get("gbif_names", []):
        cells = add_named_cells(cells, name, cfg, country_test(region))
    if fact.get("map_bounds"):         # drop zoo animals and mistakes outside the known range
        w, s, e, n = fact["map_bounds"]
        cells = [c for c in cells if w <= c[0] + c[2] / 2 <= e and s <= c[1] + c[2] / 2 <= n]
    records = sum(c[3] for c in cells)
    dest = IMAGES_DIR / sid / f"map-{region}.webp"
    render_map(region, cells, dest)
    result = {"file": str(dest.relative_to(ROOT)), "occurrence_count": records}
    total, hidden = inat_counts(fact.get("inat_name", row["scientific_name"]), cfg)
    result["inat_observations"], result["inat_hidden"] = total, hidden
    if total and hidden / total > 0.5:
        result["approximate"] = True
    if total < 0.5 * int(row["observation_count"] or 0):
        flags.append(f"iNaturalist found {total} observations for this name, the CSV says "
                     f"{row['observation_count']}; set inat_name")
    if not records:
        flags.append(f"no records for the {region} map")
    return result


# ---------------------------------------------------------------- sizes
def write_sizes():
    """Download size per region, shown on the buttons in Settings."""
    config = read_json(REGIONS_PATH)
    species = read_json(bs.OUT_PATH)
    every = set()
    for region in config["regions"]:
        files = {region["basemap"]}
        for s in species:
            here = s["regions"].get(region["id"])
            if not here:
                continue
            files.update(s["images"][r]["file"] for r in PHOTO_ROLES if s["images"].get(r))
            if here.get("map"):
                files.add(here["map"]["file"])
        region["download_bytes"] = sum((ROOT / f).stat().st_size for f in files)
        every |= files
        print(f"{region['name']}: {len(files)} files, {region['download_bytes'] / 1e6:.1f} MB")
    config["download_bytes"] = sum((ROOT / f).stat().st_size for f in every)
    print(f"Together: {config['download_bytes'] / 1e6:.1f} MB")
    REGIONS_PATH.write_text(json.dumps(config, indent=2, ensure_ascii=False) + "\n")


# ---------------------------------------------------------------- main
def set_texts(entry, here, fact, shared):
    """Copy the researched texts into a species entry and its region part."""
    if shared:
        for key, value in (("note", fact.get("note")), ("note_source", fact.get("note") and fact["source"])):
            here.pop(key, None)
            if value:
                here[key] = value
        return
    entry["description"], entry["description_source"] = fact["description"], fact["source"]
    entry.pop("venomous", None)
    if fact.get("venomous"):
        entry["venomous"] = fact["venomous"]


def refresh(region, maps, only):
    """Texts or maps only, for species that are already built."""
    cfg = BUILD[region]
    facts = read_json(DATA_DIR / f"{region}_facts.json")
    species = read_json(bs.OUT_PATH)
    with open(ROOT / cfg["csv"], newline="", encoding="utf-8-sig") as f:
        rows = {r["common_name"].lower(): r for r in csv.DictReader(f)}
    for s in species:
        here = s["regions"].get(region)
        if here and (not only or s["id"] in only):
            row = rows[here.get("common_name", s["common_name"]).lower()]
            fact = facts[row["scientific_name"]]
            if maps:
                key = bs.match_taxon(row["scientific_name"])["usageKey"]
                here["map"] = build_map(row, region, s["id"], fact, key, cfg, s["flags"])
            set_texts(s, here, fact, shared=next(iter(s["regions"])) != region)
    bs.OUT_PATH.write_text(json.dumps(species, indent=2))


def build(region, only, force):
    cfg = BUILD[region]
    facts = {k: v for k, v in read_json(DATA_DIR / f"{region}_facts.json").items() if not k.startswith("_")}
    matches = read_json(DATA_DIR / f"{region}_matches.json", {})
    blocklist = read_json(DATA_DIR / "blocklist.json", {})
    allowed = next(r for r in read_json(REGIONS_PATH)["regions"] if r["id"] == region)["subcategories"]
    species = read_json(bs.OUT_PATH)
    by_id = {s["id"]: s for s in species}

    # Existing entries by GBIF species, so names may differ or include a subspecies
    by_gbif = {}
    for s in species:
        m = bs.match_taxon(" ".join(bs.clean_sci_name(s["scientific_name"])[0].split()[:2]))
        if m and m.get("speciesKey"):
            by_gbif.setdefault(m["speciesKey"], s["id"])

    by_name = {s["scientific_name"]: s["id"] for s in species}
    with open(ROOT / cfg["csv"], newline="", encoding="utf-8-sig") as f:
        rows = [r for r in csv.DictReader(f) if r["scientific_name"] in facts]
    todo = []
    for row in rows:
        name = row["scientific_name"]
        if row["subcategory"] not in allowed[row["category"]]:
            sys.exit(f"{name}: subcategory {row['subcategory']!r} is not in regions.json")
        match = bs.match_taxon(name)
        if not match:
            sys.exit(f"{name}: no GBIF match")
        # "matches" settles the cases where GBIF lumps species that are now split
        sid = matches[name] if name in matches else (
            by_name.get(name) or by_gbif.get(match.get("speciesKey")))
        slug = sid or bs.slugify(row["common_name"])
        if not sid and slug in by_id and by_id[slug]["scientific_name"] != name:
            sys.exit(f"{name}: id {slug} is already used by {by_id[slug]['scientific_name']}")
        if only and slug not in only:
            continue
        if slug in by_id and region in by_id[slug]["regions"] and not force:
            continue
        todo.append((row, slug, match))

    def in_other_region(sid):
        return any(r != region for r in by_id.get(sid, {}).get("regions", {}))

    photos = find_photos([row for row, sid, _ in todo if not in_other_region(sid)], facts)
    for row, sid, match in todo:
        name, fact, flags = row["scientific_name"], facts[row["scientific_name"]], []
        print(f"-> {row['common_name']} ({name}) as {sid}")
        # A name GBIF treats as a synonym still has its own records, which keeps
        # e.g. wild gaur apart from the domestic animals under the accepted name.
        taxon_key = match["usageKey"]
        entry = by_id.get(sid)
        shared = in_other_region(sid)
        if not shared:
            entry = {
                "id": sid, "category": row["category"], "common_name": row["common_name"],
                "scientific_name": name,
                "gbif": {"taxon_key": taxon_key, "match_type": match.get("matchType"),
                         "matched_name": match.get("scientificName"), "rank": match.get("rank"),
                         "family": match.get("family")},
                "images": build_images(row, sid, fact, photos.get(name), taxon_key, cfg, blocklist, flags),
                "flags": flags, "regions": {},
            }
        here = {"subcategory": row["subcategory"]}
        if shared:
            if row["common_name"].lower() != entry["common_name"].lower():
                here["common_name"] = row["common_name"]
        set_texts(entry, here, fact, shared)
        here["map"] = build_map(row, region, sid, fact, taxon_key, cfg, flags)
        entry["regions"][region] = here
        if sid not in by_id:
            species.append(entry)
        else:
            species[next(i for i, s in enumerate(species) if s["id"] == sid)] = entry
        by_id[sid] = entry
        bs.OUT_PATH.write_text(json.dumps(species, indent=2))
        for flag in flags:
            print("    !", flag)

    hidden = [s for s in species if s["regions"].get(region, {}).get("map", {}).get("approximate")]
    print(f"\n{len(todo)} built, {sum(region in s['regions'] for s in species)} species in {region}")
    print(f"Approximate maps ({len(hidden)}): " + ", ".join(s["common_name"] for s in hidden))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("region", nargs="?", choices=BUILD)
    ap.add_argument("--only", help="comma-separated species ids")
    ap.add_argument("--force", action="store_true", help="rebuild species that are already there")
    ap.add_argument("--texts", action="store_true", help="only re-read the texts")
    ap.add_argument("--maps", action="store_true", help="only redraw the maps")
    ap.add_argument("--sizes", action="store_true", help="only refresh the download sizes")
    args = ap.parse_args()
    only = set(args.only.split(",")) if args.only else None
    if not args.sizes:
        if not args.region:
            ap.error("name a region, or use --sizes")
        if args.texts or args.maps:
            refresh(args.region, args.maps, only)
        else:
            build(args.region, only, args.force)
    write_sizes()


if __name__ == "__main__":
    main()
