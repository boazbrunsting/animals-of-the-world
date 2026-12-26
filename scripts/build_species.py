#!/usr/bin/env python3
"""Build the Southern Africa part of species.json + images/ from species.csv
(other regions: build_region.py), using the
public GBIF API (api.gbif.org) for taxon matching and occurrence coordinates
(distribution maps, spoor/droppings), and Wikipedia/Wikimedia Commons as the
primary photo source (GBIF/iNaturalist occurrence photos as fallback, and
for the dimorphic male/female pair) -- GBIF occurrence photos include things
like roadkill and hunting-trophy shots with no metadata flagging them as
such, whereas a Wikipedia species article's lead image is community-curated
specifically to be a clear, live, well-composed reference photo.

Usage:
    .venv/bin/python scripts/build_species.py --limit 20
    .venv/bin/python scripts/build_species.py --start 20          # continue
    .venv/bin/python scripts/build_species.py --only lion,leopard
    .venv/bin/python scripts/build_species.py --force lion         # re-fetch one

Is idempotent / resumable: species already present in species.json are
skipped unless named in --force (or --force-all). GBIF responses are cached
on disk under cache/gbif/ so re-runs don't hammer the API.
"""
import argparse
import csv
import hashlib
import json
import re
import sys
import time
import unicodedata
import urllib.parse
from io import BytesIO
from pathlib import Path

import requests
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
CSV_PATH = ROOT / "species.csv"
IMAGES_DIR = ROOT / "images"
OUT_PATH = ROOT / "species.json"
CACHE_DIR = ROOT / "cache" / "gbif"
WIKI_CACHE_DIR = ROOT / "cache" / "wiki"
REGION = "southern-africa"
DATA_DIR = Path(__file__).resolve().parent / "data"
DESCRIPTIONS_PATH = DATA_DIR / "descriptions.json"
DIMORPHIC_PATH = DATA_DIR / "dimorphic.json"
BASEMAP_PATH = DATA_DIR / "southern_africa_basemap.json"
BLOCKLIST_PATH = DATA_DIR / "blocklist.json"
NAME_CORRECTIONS_PATH = DATA_DIR / "name_corrections.json"

GBIF_API = "https://api.gbif.org/v1"
WIKIPEDIA_SUMMARY_API = "https://en.wikipedia.org/api/rest_v1/page/summary"
WIKIPEDIA_ACTION_API = "https://en.wikipedia.org/w/api.php"
COMMONS_ACTION_API = "https://commons.wikimedia.org/w/api.php"
USER_AGENT = "WildLog-hobby-app/0.1 (personal, non-commercial)"
MIN_REQUEST_INTERVAL = 0.4  # seconds, be polite to GBIF
MAX_IMAGE_DIM = 480
JPEG_QUALITY = 80

# Southern Africa: country filter for "this is a local photo" preference, and
# bounding box for both the occurrence geometry filter and the map extent.
SA_COUNTRIES = ["ZA", "NA", "BW", "ZW", "MZ", "ZM", "LS", "SZ", "AO", "MW"]
MAP_BBOX = (10.0, -35.5, 41.0, -8.0)  # lon_min, lat_min, lon_max, lat_max

SPOOR_KEYWORDS = ["track", "tracks", "spoor", "footprint", "footprints", "pugmark", "pug mark"]
DROPPINGS_KEYWORDS = ["scat", "dung", "droppings", "dropping", "faeces", "feces", "midden"]
# "track"/"tracks" are common English words unrelated to animal sign ("horse
# racing track", "off the beaten track") -- fine as an exact match against the
# structured evidenceOfPresence field, too ambiguous to trust in free prose.
SPOOR_TEXT_SAFE_KEYWORDS = ["spoor", "footprint", "footprints", "pugmark", "pug mark"]
DROPPINGS_TEXT_SAFE_KEYWORDS = DROPPINGS_KEYWORDS

# Hosts found dead/offline during review -- their GBIF-linked images 404 or
# time out no matter which record references them, so skip by prefix rather
# than blocklisting every individual URL from the same defunct site.
DEAD_HOST_PREFIXES = ["http://houses.dicombe.com/"]

# ---------------------------------------------------------------- subcategories
# User-specified order -- do NOT alphabetise. The app shows the order in
# regions.json; keep the two the same.
MAMMAL_SUBCATEGORIES = [
    "Cats", "Canids & hyenas", "Other carnivores", "Pangolins", "Elephants & hyraxes",
    "Rhinos & horses", "Antelope & other ungulates", "Pigs & hippos",
    "Primates", "Rodents & small mammals", "Bats & shrews",
    "Whales, dolphins & seals", "Other",
]
BIRD_SUBCATEGORIES = [
    "Raptors", "Owls & nightjars", "Gamebirds", "Waterfowl", "Waders",
    "Herons, storks & ibises", "Bustards & secretary bird",
    "Kingfishers, bee-eaters & rollers", "Hornbills, hoopoes & woodpeckers",
    "Pigeons, parrots & cuckoos", "Larks & pipits", "Other large/medium passerines",
    "Weavers, bishops & finches", "Sunbirds & other small passerines", "Other",
]

# Assigned by GBIF family (occasionally order, for families spread across
# multiple of the user's buckets isn't a concern here -- each family maps to
# exactly one subcategory). Anything not listed falls through to "Other"
# rather than being forced into a poor-fitting bucket.
MAMMAL_FAMILY_SUBCAT = {
    "Felidae": "Cats",
    "Canidae": "Canids & hyenas", "Hyaenidae": "Canids & hyenas",
    "Herpestidae": "Other carnivores", "Viverridae": "Other carnivores",
    "Mustelidae": "Other carnivores", "Manidae": "Pangolins",
    "Elephantidae": "Elephants & hyraxes", "Procaviidae": "Elephants & hyraxes",
    "Rhinocerotidae": "Rhinos & horses", "Equidae": "Rhinos & horses",
    "Bovidae": "Antelope & other ungulates", "Giraffidae": "Antelope & other ungulates",
    "Suidae": "Pigs & hippos", "Hippopotamidae": "Pigs & hippos",
    "Cercopithecidae": "Primates", "Galagidae": "Primates",
    "Muridae": "Rodents & small mammals", "Sciuridae": "Rodents & small mammals",
    "Nesomyidae": "Rodents & small mammals", "Leporidae": "Rodents & small mammals",
    "Hystricidae": "Rodents & small mammals", "Pedetidae": "Rodents & small mammals",
    "Gliridae": "Rodents & small mammals", "Bathyergidae": "Rodents & small mammals",
    "Thryonomyidae": "Rodents & small mammals", "Macroscelididae": "Rodents & small mammals",
    "Chrysochloridae": "Rodents & small mammals",
    "Pteropodidae": "Bats & shrews", "Nycteridae": "Bats & shrews",
    "Vespertilionidae": "Bats & shrews", "Emballonuridae": "Bats & shrews",
    "Molossidae": "Bats & shrews", "Rhinolophidae": "Bats & shrews",
    "Hipposideridae": "Bats & shrews", "Soricidae": "Bats & shrews",
    "Erinaceidae": "Bats & shrews",
    "Delphinidae": "Whales, dolphins & seals", "Balaenidae": "Whales, dolphins & seals",
    "Otariidae": "Whales, dolphins & seals",
}
BIRD_FAMILY_SUBCAT = {
    "Accipitridae": "Raptors", "Falconidae": "Raptors", "Pandionidae": "Raptors",
    "Strigidae": "Owls & nightjars", "Tytonidae": "Owls & nightjars", "Caprimulgidae": "Owls & nightjars",
    "Phasianidae": "Gamebirds", "Numididae": "Gamebirds",
    "Anatidae": "Waterfowl",
    "Scolopacidae": "Waders", "Charadriidae": "Waders", "Recurvirostridae": "Waders",
    "Burhinidae": "Waders", "Glareolidae": "Waders", "Jacanidae": "Waders", "Haematopodidae": "Waders",
    "Ardeidae": "Herons, storks & ibises", "Ciconiidae": "Herons, storks & ibises",
    "Threskiornithidae": "Herons, storks & ibises", "Scopidae": "Herons, storks & ibises",
    "Otididae": "Bustards & secretary bird", "Sagittariidae": "Bustards & secretary bird",
    "Alcedinidae": "Kingfishers, bee-eaters & rollers", "Meropidae": "Kingfishers, bee-eaters & rollers",
    "Coraciidae": "Kingfishers, bee-eaters & rollers",
    "Bucerotidae": "Hornbills, hoopoes & woodpeckers", "Bucorvidae": "Hornbills, hoopoes & woodpeckers",
    "Upupidae": "Hornbills, hoopoes & woodpeckers", "Picidae": "Hornbills, hoopoes & woodpeckers",
    "Phoeniculidae": "Hornbills, hoopoes & woodpeckers", "Indicatoridae": "Hornbills, hoopoes & woodpeckers",
    "Lybiidae": "Hornbills, hoopoes & woodpeckers",
    "Columbidae": "Pigeons, parrots & cuckoos", "Psittacidae": "Pigeons, parrots & cuckoos",
    "Cuculidae": "Pigeons, parrots & cuckoos",
    "Alaudidae": "Larks & pipits", "Motacillidae": "Larks & pipits",
    "Corvidae": "Other large/medium passerines", "Sturnidae": "Other large/medium passerines",
    "Turdidae": "Other large/medium passerines", "Leiothrichidae": "Other large/medium passerines",
    "Pycnonotidae": "Other large/medium passerines", "Dicruridae": "Other large/medium passerines",
    "Oriolidae": "Other large/medium passerines", "Laniidae": "Other large/medium passerines",
    "Malaconotidae": "Other large/medium passerines", "Prionopidae": "Other large/medium passerines",
    "Campephagidae": "Other large/medium passerines", "Buphagidae": "Other large/medium passerines",
    "Monarchidae": "Other large/medium passerines",
    "Ploceidae": "Weavers, bishops & finches", "Passeridae": "Weavers, bishops & finches",
    "Estrildidae": "Weavers, bishops & finches", "Viduidae": "Weavers, bishops & finches",
    "Fringillidae": "Weavers, bishops & finches", "Emberizidae": "Weavers, bishops & finches",
    "Nectariniidae": "Sunbirds & other small passerines", "Cisticolidae": "Sunbirds & other small passerines",
    "Macrosphenidae": "Sunbirds & other small passerines", "Sylviidae": "Sunbirds & other small passerines",
    "Acrocephalidae": "Sunbirds & other small passerines", "Phylloscopidae": "Sunbirds & other small passerines",
    "Zosteropidae": "Sunbirds & other small passerines", "Remizidae": "Sunbirds & other small passerines",
    "Paridae": "Sunbirds & other small passerines", "Platysteiridae": "Sunbirds & other small passerines",
    "Stenostiridae": "Sunbirds & other small passerines", "Hirundinidae": "Sunbirds & other small passerines",
    "Muscicapidae": "Sunbirds & other small passerines", "Promeropidae": "Sunbirds & other small passerines",
}


def assign_subcategory(category, family):
    fam_map = MAMMAL_FAMILY_SUBCAT if category == "mammals" else BIRD_FAMILY_SUBCAT
    return fam_map.get(family, "Other")

CACHE_DIR.mkdir(parents=True, exist_ok=True)
WIKI_CACHE_DIR.mkdir(parents=True, exist_ok=True)
IMAGES_DIR.mkdir(parents=True, exist_ok=True)

session = requests.Session()
session.headers["User-Agent"] = USER_AGENT
_last_request_t = [0.0]


# ---------------------------------------------------------------- HTTP/cache
def _cache_key(url, params):
    raw = url + "?" + json.dumps(params or {}, sort_keys=True)
    return hashlib.sha1(raw.encode()).hexdigest()


def _cached_get_json(url, params, cache_dir, label, timeout=20):
    key = _cache_key(url, params)
    cache_file = cache_dir / f"{key}.json"
    if cache_file.exists():
        return json.loads(cache_file.read_text())

    wait = MIN_REQUEST_INTERVAL - (time.time() - _last_request_t[0])
    if wait > 0:
        time.sleep(wait)

    last_err = None
    for attempt in range(4):
        try:
            resp = session.get(url, params=params, timeout=timeout)
            _last_request_t[0] = time.time()
            if resp.status_code == 404:
                return None
            if resp.status_code == 429 or resp.status_code >= 500:
                time.sleep(1.5 * (attempt + 1))
                continue
            resp.raise_for_status()
            data = resp.json()
            cache_file.write_text(json.dumps(data))
            return data
        except requests.RequestException as e:
            last_err = e
            time.sleep(1.0 * (attempt + 1))
    print(f"    ! {label} request failed after retries: {url} {params} ({last_err})", file=sys.stderr)
    return None


def gbif_get(path, params=None, timeout=20):
    return _cached_get_json(f"{GBIF_API}{path}", params, CACHE_DIR, "GBIF", timeout)


def wiki_get(url, params=None, timeout=20):
    return _cached_get_json(url, params, WIKI_CACHE_DIR, "Wikipedia/Commons", timeout)


def download_bytes(url, max_bytes=8_000_000, timeout=20):
    wait = MIN_REQUEST_INTERVAL - (time.time() - _last_request_t[0])
    if wait > 0:
        time.sleep(wait)
    try:
        resp = session.get(url, timeout=timeout, stream=True)
        _last_request_t[0] = time.time()
        resp.raise_for_status()
        buf = BytesIO()
        for chunk in resp.iter_content(65536):
            buf.write(chunk)
            if buf.tell() > max_bytes:
                return None
        return buf.getvalue()
    except requests.RequestException:
        return None


# ---------------------------------------------------------------- utilities
def slugify(name):
    name = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode()
    name = re.sub(r"[^a-zA-Z0-9]+", "-", name).strip("-").lower()
    return name


def clean_sci_name(raw):
    """Returns (name_to_match, rank_hint, note)."""
    s = raw.strip()
    rank = None
    note = None
    if s.startswith("Family "):
        rank = "FAMILY"
        s = s[len("Family "):].strip()
    if " & " in s:
        note = f"CSV lists multiple species: {raw}"
        s = s.split(" & ")[0].strip()
    s = re.sub(r"\s*\([^)]*\)\s*", " ", s).strip()
    s = re.sub(r"\s+", " ", s)
    return s, rank, note


def bbox_wkt(bbox):
    lon_min, lat_min, lon_max, lat_max = bbox
    return (f"POLYGON(({lon_min} {lat_min}, {lon_max} {lat_min}, "
            f"{lon_max} {lat_max}, {lon_min} {lat_max}, {lon_min} {lat_min}))")


LICENSE_OK_PATTERNS = ["creativecommons.org/publicdomain", "creativecommons.org/licenses", "cc0", "public domain"]
LICENSE_BAD_PATTERNS = ["all rights reserved", "copyright"]


def license_is_open(license_str):
    if not license_str:
        return False
    low = license_str.lower()
    if any(p in low for p in LICENSE_BAD_PATTERNS):
        return False
    return any(p in low for p in LICENSE_OK_PATTERNS)


def license_label(license_str):
    low = license_str.lower()
    if "publicdomain/zero" in low or "cc0" in low:
        return "CC0 (Public Domain)"
    if "publicdomain/mark" in low:
        return "Public Domain Mark"
    m = re.search(r"licenses/([a-z-]+)/([\d.]+)", low)
    if m:
        return f"CC {m.group(1).upper()} {m.group(2)}"
    return license_str


# ---------------------------------------------------------------- GBIF logic
def match_taxon(sci_name, rank_hint=None):
    params = {"name": sci_name, "strict": "false"}
    if rank_hint:
        params["rank"] = rank_hint
    data = gbif_get("/species/match", params)
    if not data or data.get("matchType") in (None, "NONE"):
        return None
    return data


def search_occurrences(taxon_key, *, media_only=True, sex=None, q=None,
                        countries=None, use_geometry=True, limit=50, human_observation_only=False):
    params = {"taxonKey": taxon_key, "limit": limit}
    if media_only:
        params["mediaType"] = "StillImage"
    if human_observation_only:
        # Exclude PRESERVED_SPECIMEN etc: museum specimen records on GBIF often
        # attach scanned collection-ledger pages rather than live photos.
        params["basisOfRecord"] = "HUMAN_OBSERVATION"
    if sex:
        params["sex"] = sex
    if q:
        params["q"] = q
    if use_geometry:
        params["geometry"] = bbox_wkt(MAP_BBOX)
    if countries:
        params_multi = params.copy()
        # requests supports list values for repeated params
        params_multi["country"] = countries
        data = gbif_get("/occurrence/search", params_multi)
        if data and data.get("results"):
            return data["results"]
        return []
    data = gbif_get("/occurrence/search", params)
    return data.get("results", []) if data else []


def evidence_of_presence(rec):
    """iNaturalist-style structured field: what evidence the observer used to
    ID the species (e.g. "track", "scat", "organism"). When present it's a
    much more reliable signal than free-text remarks."""
    dp = rec.get("dynamicProperties")
    if not dp:
        return set()
    try:
        obj = json.loads(dp) if isinstance(dp, str) else dp
    except (ValueError, TypeError):
        return set()
    val = obj.get("evidenceOfPresence") or obj.get("evidence_of_presence")
    if not val:
        return set()
    if isinstance(val, str):
        return {val.strip().lower()}
    if isinstance(val, list):
        return {str(v).strip().lower() for v in val}
    return set()


def pick_licensed_media(records, keyword_filter=None, text_safe_keywords=None, exclude_identifiers=()):
    """Scan occurrence records' media for an open-licensed still image.
    If keyword_filter given (a list of sign/evidence terms, e.g. "track",
    "scat"), only accept records whose structured evidenceOfPresence field
    names one of them -- and critically, does NOT also include "organism"
    (meaning the observer saw the animal itself), since then the attached
    photo(s) usually show the animal, not its track/scat. Falls back to a
    word-boundary text search of occurrence remarks using the narrower
    `text_safe_keywords` (free prose is ambiguous -- "horse racing track" is
    not animal spoor -- so words like bare "track" should only be trusted via
    the structured field, not this fallback). Returns (media, record,
    matched_keyword)."""
    for rec in records:
        evidence = evidence_of_presence(rec)
        matched = None
        if keyword_filter:
            if "organism" in evidence:
                continue
            structured_hit = evidence & set(keyword_filter)
            if structured_hit:
                matched = next(iter(structured_hit))
            else:
                remarks = " ".join(str(rec.get(f, "")) for f in
                                    ("occurrenceRemarks", "eventRemarks")).lower()
                safe_words = text_safe_keywords if text_safe_keywords is not None else keyword_filter
                matched = next((k for k in safe_words if re.search(rf"\b{re.escape(k)}\b", remarks)), None)
            if not matched:
                continue
        if keyword_filter and len(rec.get("media", [])) > 2:
            # ambiguous: this observation has several photos and we can only
            # tell that *one of them* shows the sign, not which -- the first
            # StillImage we'd grab might just as easily be of the animal
            # itself, or of something unrelated (e.g. its burrow). Skip
            # rather than risk mislabelling.
            continue
        for media in rec.get("media", []):
            if media.get("type") != "StillImage":
                continue
            ident = media.get("identifier")
            if not ident or ident in exclude_identifiers:
                continue
            if any(ident.startswith(p) for p in DEAD_HOST_PREFIXES):
                continue
            # xeno-canto (and sometimes other audio archives) index a sound
            # recording's spectrogram as GBIF media type "StillImage" -- it's
            # technically an image, but a graph, not a photo of the animal.
            if "spectrogram" in ident.lower() or "xeno-canto.org/sounds/" in ident.lower():
                continue
            lic = media.get("license") or rec.get("license")
            if not license_is_open(lic):
                continue
            return media, rec, matched
    return None, None, None


def fetch_photo_role(taxon_key, *, sex=None, keyword_filter=None, text_safe_keywords=None, exclude_identifiers=()):
    countries_records = search_occurrences(taxon_key, sex=sex, countries=SA_COUNTRIES, limit=100,
                                            human_observation_only=True)
    media, rec, kw = pick_licensed_media(countries_records, keyword_filter, text_safe_keywords, exclude_identifiers)
    if not media and not keyword_filter:
        # fall back to global (still same species, just not necessarily local photo)
        global_records = search_occurrences(taxon_key, sex=sex, countries=None, use_geometry=False, limit=100,
                                             human_observation_only=True)
        media, rec, kw = pick_licensed_media(global_records, keyword_filter, text_safe_keywords, exclude_identifiers)
    if not media and keyword_filter:
        # one extra try: dedicated keyword text search (only the unambiguous
        # words -- querying GBIF's full-text q= for a word like "track" pulls
        # in a lot of noise), SA-wide then global
        for kw_query in (text_safe_keywords or keyword_filter)[:3]:
            recs = search_occurrences(taxon_key, sex=sex, q=kw_query, countries=SA_COUNTRIES, limit=30,
                                       human_observation_only=True)
            media, rec, kw = pick_licensed_media(recs, keyword_filter, text_safe_keywords, exclude_identifiers)
            if media:
                break
    if not media:
        return None
    return {"media": media, "record": rec, "matched_keyword": kw}


def save_thumbnail(img_bytes, dest_path, max_dim=MAX_IMAGE_DIM, quality=JPEG_QUALITY):
    try:
        im = Image.open(BytesIO(img_bytes))
        im.load()
    except Exception:
        return False
    if im.mode in ("RGBA", "LA", "P"):
        bg = Image.new("RGB", im.size, (15, 26, 18))
        im = im.convert("RGBA")
        bg.paste(im, mask=im.split()[-1])
        im = bg
    else:
        im = im.convert("RGB")
    w, h = im.size
    if max(w, h) > max_dim:
        ratio = max_dim / max(w, h)
        im = im.resize((max(1, round(w * ratio)), max(1, round(h * ratio))), Image.LANCZOS)
    if min(im.size) < 80:
        return False
    dest_path.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest_path, "JPEG", quality=quality, optimize=True)
    return True


def build_credit(media, rec):
    lic = media.get("license") or rec.get("license") or ""
    creator = media.get("creator") or media.get("rightsHolder") or rec.get("recordedBy") or "Unknown"
    publisher = media.get("publisher") or rec.get("institutionCode") or rec.get("datasetName") or "GBIF"
    return {
        "license": license_label(lic) if lic else "Unknown",
        "license_url": lic,
        "creator": creator,
        "source": f"https://www.gbif.org/occurrence/{rec.get('key')}" if rec.get("key") else media.get("references"),
        "publisher": publisher,
    }


# ---------------------------------------------------------------- Wikipedia/Commons logic
def _strip_html(s):
    return re.sub(r"<[^>]+>", "", s or "").strip()


def _wiki_file_title_from_url(url):
    """Recover the Commons file title from an image URL, which may be a
    /thumb/.../NNNpx-Name.jpg thumbnail rather than the original filename."""
    last = url.split("?")[0].rstrip("/").split("/")[-1]
    m = re.match(r"^\d+px-(.+)$", last)
    if m:
        last = m.group(1)
    return urllib.parse.unquote(last)


WIKI_LICENSE_OK_SUBSTRINGS = ["cc0", "cc by", "public domain", "creative commons", "pd-"]
WIKI_LICENSE_BAD_SUBSTRINGS = ["all rights reserved", "copyrighted", "fair use", "non-free"]


def wiki_license_is_open(license_short_name):
    if not license_short_name:
        return False
    low = license_short_name.lower()
    if any(p in low for p in WIKI_LICENSE_BAD_SUBSTRINGS):
        return False
    return any(p in low for p in WIKI_LICENSE_OK_SUBSTRINGS)


def resolve_wikipedia_title(name):
    """Fuzzy-resolves a name to its Wikipedia article title (handles typos,
    redirects, and scientific-name-vs-common-name mismatches reasonably well)."""
    data = wiki_get(WIKIPEDIA_ACTION_API, {
        "action": "opensearch", "search": name, "limit": 1, "namespace": 0, "format": "json",
    })
    if data and len(data) > 1 and data[1]:
        return data[1][0]
    return None


def commons_imageinfo(file_title, thumb_width=900):
    # Wikipedia's "originalimage" can be a full-res upload tens of MB in
    # size (wasteful bandwidth when we're resizing down to ~480px anyway,
    # and can exceed download_bytes' size cap outright) -- request a
    # properly-sized rendition via iiurlwidth instead of the original.
    data = wiki_get(COMMONS_ACTION_API, {
        "action": "query", "titles": f"File:{file_title}", "prop": "imageinfo",
        "iiprop": "extmetadata|url", "iiurlwidth": thumb_width, "format": "json",
    })
    if not data:
        return None
    for page in data.get("query", {}).get("pages", {}).values():
        infos = page.get("imageinfo")
        if not infos:
            continue
        info = infos[0]
        meta = info.get("extmetadata", {})
        return {
            "url": info.get("thumburl") or info.get("url"),
            "descriptionurl": info.get("descriptionurl"),
            "license": meta.get("LicenseShortName", {}).get("value"),
            "artist": meta.get("Artist", {}).get("value"),
        }
    return None


def fetch_wikipedia_photo(scientific_name, common_name):
    """The species' Wikipedia article lead image, if the article exists and
    the image is openly licensed (which in practice is essentially always,
    since Wikipedia doesn't host non-free lead images). This is a much more
    reliable "clear, live, centred" photo source than raw GBIF/iNaturalist
    occurrence records, which include roadkill and hunting-trophy shots with
    no metadata distinguishing them from a normal sighting photo."""
    title = resolve_wikipedia_title(scientific_name) or resolve_wikipedia_title(common_name)
    if not title:
        return None
    summary = wiki_get(f"{WIKIPEDIA_SUMMARY_API}/{urllib.parse.quote(title)}")
    if not summary:
        return None
    img = summary.get("originalimage") or summary.get("thumbnail")
    if not img or not img.get("source"):
        return None
    file_title = _wiki_file_title_from_url(img["source"])
    info = commons_imageinfo(file_title)
    if not info or not info.get("url"):
        return None
    if not wiki_license_is_open(info.get("license")):
        return None
    return {
        "url": info["url"],
        "license": info["license"],
        "creator": _strip_html(info.get("artist")) or "Unknown",
        "source": info.get("descriptionurl") or f"https://en.wikipedia.org/wiki/{urllib.parse.quote(title)}",
        "publisher": "Wikimedia Commons",
    }


def fetch_map_points(taxon_key, limit=300):
    data = gbif_get("/occurrence/search", {
        "taxonKey": taxon_key,
        "hasCoordinate": "true",
        "geometry": bbox_wkt(MAP_BBOX),
        "limit": limit,
    })
    if not data:
        return []
    pts = []
    for rec in data.get("results", []):
        lat, lon = rec.get("decimalLatitude"), rec.get("decimalLongitude")
        if lat is not None and lon is not None:
            pts.append((lon, lat))
    return pts


_basemap_cache = None


def get_basemap():
    global _basemap_cache
    if _basemap_cache is None:
        _basemap_cache = json.loads(BASEMAP_PATH.read_text())
    return _basemap_cache


MAP_CELL_DEG = 0.9  # ~100km grid cell used to shade the occurrence area


def render_map(points, dest_path, cell_deg=MAP_CELL_DEG):
    import math
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt

    basemap = get_basemap()
    bbox = basemap["bbox"]
    fig, ax = plt.subplots(figsize=(2.6, 2.6), dpi=110)
    fig.patch.set_facecolor("#0f1a12")
    ax.set_facecolor("#0f1a12")
    for poly in basemap["polygons"]:
        xs = [p[0] for p in poly]
        ys = [p[1] for p in poly]
        ax.fill(xs, ys, fc="#20321f", ec="#3a5536", linewidth=0.6, zorder=1)
    # Shade a coarse presence grid rather than plotting individual points --
    # reads as a range area, and (unlike a convex hull) doesn't paint in gaps
    # between disjunct populations that the species doesn't actually occupy.
    cells = set()
    for lon, lat in points:
        cells.add((math.floor(lon / cell_deg) * cell_deg, math.floor(lat / cell_deg) * cell_deg))
    for cx, cy in cells:
        ax.add_patch(plt.Rectangle((cx, cy), cell_deg, cell_deg,
                                    facecolor="#e0a83c", edgecolor="#e0a83c",
                                    linewidth=0.2, alpha=0.55, zorder=2))
    ax.set_xlim(bbox[0], bbox[2])
    ax.set_ylim(bbox[1], bbox[3])
    ax.set_aspect(1.0)
    ax.axis("off")
    dest_path.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(dest_path, bbox_inches="tight", pad_inches=0.02, facecolor=fig.get_facecolor())
    plt.close(fig)
    # shrink the PNG: quantize to a small palette
    im = Image.open(dest_path).convert("RGB")
    im = im.quantize(colors=48, method=Image.MEDIANCUT)
    im.save(dest_path, "PNG", optimize=True)


# ---------------------------------------------------------------- pipeline
def load_csv():
    rows = []
    with open(CSV_PATH, newline="", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        for row in reader:
            category = row["category"].strip().lower()
            common = row["common name"].strip()
            sci = row["scientific name"].strip()
            rows.append({"category": category, "common_name": common, "scientific_name": sci})
    return rows


def make_unique_ids(rows):
    seen = {}
    for row in rows:
        base = slugify(row["common_name"])
        if base not in seen:
            seen[base] = 0
            row["id"] = base
        else:
            seen[base] += 1
            row["id"] = f"{base}-{seen[base]}"
    return rows


def process_species(row, descriptions, dimorphic, blocklist, name_corrections):
    sid = row["id"]
    common = row["common_name"]
    sci_raw = row["scientific_name"]
    category = row["category"]
    print(f"-> {common} ({sci_raw})")

    flags = []
    sci_clean, rank_hint, note = clean_sci_name(sci_raw)
    if note:
        flags.append(note)
    if sci_raw in name_corrections:
        sci_clean = name_corrections[sci_raw]
        flags.append(f"CSV scientific name looks like a typo; matched against '{sci_clean}' instead")

    match = match_taxon(sci_clean, rank_hint)
    if not match:
        flags.append("no GBIF taxon match found")
        print(f"    ! no taxon match for '{sci_clean}'")
        return {
            "id": sid, "category": category, "common_name": common,
            "scientific_name": sci_raw, "description": descriptions.get(sci_raw, ""),
            "gbif": None, "images": {}, "flags": flags,
            "regions": {REGION: {"subcategory": "Other"}},
        }
    # occurrences are indexed against the accepted taxon, not a synonym's own
    # key, which otherwise silently returns zero results
    taxon_key = match.get("acceptedUsageKey") or match.get("usageKey")
    subcategory = assign_subcategory(category, match.get("family"))
    if match.get("status") == "SYNONYM":
        flags.append(f"CSV name is a GBIF synonym of '{match.get('species') or match.get('scientificName')}' "
                      f"-- used the accepted taxon for occurrence lookups")
    if match.get("matchType") == "FUZZY" or match.get("confidence", 100) < 90:
        flags.append(f"low-confidence GBIF match ({match.get('matchType')}, "
                      f"confidence={match.get('confidence')}) -> {match.get('scientificName')}")

    images = {}
    role_sources = {}
    is_dimorphic = sci_raw in dimorphic

    exclude = set(blocklist)

    # Wikipedia first: a species article's lead image is community-curated
    # to be a clear, live, well-composed reference photo, unlike raw GBIF
    # occurrence photos which can be roadkill or a hunting trophy with
    # nothing in the metadata to say so. Download it right away (rather than
    # deferring to the batch download loop below, like the GBIF-sourced
    # roles) so a failed download doesn't leave "primary" claimed-but-empty
    # and short-circuit the GBIF fallback paths below.
    wiki = fetch_wikipedia_photo(sci_clean, common)
    if wiki and wiki["source"] in blocklist:
        # not every species article's lead image is actually a photo -- e.g.
        # some obscure species only have a distribution-map lead image
        wiki = None
    if wiki:
        wiki_bytes = download_bytes(wiki["url"])
        wiki_dest = IMAGES_DIR / sid / "primary.jpg"
        if wiki_bytes and save_thumbnail(wiki_bytes, wiki_dest):
            images["primary"] = {"license": wiki["license"], "creator": wiki["creator"],
                                  "source": wiki["source"], "publisher": wiki["publisher"],
                                  "file": str(wiki_dest.relative_to(ROOT))}
            exclude.add(wiki["url"])
        else:
            flags.append("Wikipedia photo found but failed to download; fell back to GBIF")

    if is_dimorphic:
        male = fetch_photo_role(taxon_key, sex="Male", exclude_identifiers=exclude)
        female = fetch_photo_role(taxon_key, sex="Female", exclude_identifiers=exclude)
        if "primary" not in images:
            if male:
                images["primary"] = {**build_credit(male["media"], male["record"]),
                                      "sex": "male", "note": dimorphic[sci_raw]}
                role_sources["primary"] = male["media"]["identifier"]
                exclude.add(male["media"]["identifier"])
            if female and (not male or female["media"]["identifier"] != male["media"]["identifier"]):
                images["secondary"] = {**build_credit(female["media"], female["record"]),
                                        "sex": "female", "note": dimorphic[sci_raw]}
                role_sources["secondary"] = female["media"]["identifier"]
                exclude.add(female["media"]["identifier"])
        else:
            # primary already covered by Wikipedia's single lead photo --
            # use whichever GBIF sex-tagged shot is available as a
            # contrasting second photo (prefer female, since a wiki lead
            # image typically already leans toward showing the male when a
            # species is strongly dimorphic)
            chosen, chosen_sex = (female, "female") if female else (male, "male") if male else (None, None)
            if chosen:
                images["secondary"] = {**build_credit(chosen["media"], chosen["record"]),
                                        "sex": chosen_sex, "note": dimorphic[sci_raw]}
                role_sources["secondary"] = chosen["media"]["identifier"]
                exclude.add(chosen["media"]["identifier"])

    if "primary" not in images:
        generic = fetch_photo_role(taxon_key, exclude_identifiers=exclude)
        if generic:
            images["primary"] = build_credit(generic["media"], generic["record"])
            role_sources["primary"] = generic["media"]["identifier"]
            exclude.add(generic["media"]["identifier"])

    if "primary" not in images:
        flags.append("no licensed photo found (Wikipedia or GBIF)")

    # Restricted to mammals: manual review found this reliable for mammals
    # (every mammal spoor/droppings photo checked was genuinely a track/scat
    # shot) but not for birds, where the same evidenceOfPresence signal
    # repeatedly turned out to just be a photo of the bird itself -- observers
    # are evidently less careful about matching the uploaded photo to the
    # declared evidence type for bird sightings than for mammal tracking.
    spoor = fetch_photo_role(taxon_key, keyword_filter=SPOOR_KEYWORDS,
                              text_safe_keywords=SPOOR_TEXT_SAFE_KEYWORDS, exclude_identifiers=exclude) \
        if category == "mammals" else None
    if spoor:
        images["spoor"] = build_credit(spoor["media"], spoor["record"])
        role_sources["spoor"] = spoor["media"]["identifier"]
        exclude.add(spoor["media"]["identifier"])

    droppings = fetch_photo_role(taxon_key, keyword_filter=DROPPINGS_KEYWORDS,
                                  text_safe_keywords=DROPPINGS_TEXT_SAFE_KEYWORDS, exclude_identifiers=exclude) \
        if category == "mammals" else None
    if droppings:
        images["droppings"] = build_credit(droppings["media"], droppings["record"])
        role_sources["droppings"] = droppings["media"]["identifier"]

    for role, url in role_sources.items():
        dest = IMAGES_DIR / sid / f"{role}.jpg"
        img_bytes = download_bytes(url)
        max_dim = MAX_IMAGE_DIM if role in ("primary", "secondary") else 360
        ok = img_bytes and save_thumbnail(img_bytes, dest, max_dim=max_dim, quality=76)
        if not ok:
            flags.append(f"could not download/save {role} image")
            images.pop(role, None)
        else:
            images[role]["file"] = str(dest.relative_to(ROOT))

    # distribution map
    points = fetch_map_points(taxon_key)
    map_dest = IMAGES_DIR / sid / "map.png"
    render_map(points, map_dest)
    region_map = {"file": str(map_dest.relative_to(ROOT)), "occurrence_count": len(points)}
    if not points:
        flags.append("no Southern Africa occurrence coordinates found for map")

    desc = descriptions.get(sci_raw)
    if not desc:
        flags.append("missing description")
        desc = ""

    return {
        "id": sid, "category": category, "common_name": common, "scientific_name": sci_raw,
        "gbif": {"taxon_key": taxon_key, "match_type": match.get("matchType"),
                 "matched_name": match.get("scientificName"), "rank": match.get("rank"),
                 "family": match.get("family")},
        "description": desc, "images": images, "flags": flags,
        "regions": {REGION: {"subcategory": subcategory, "map": region_map}},
    }


def relabel_subcategories():
    """Fast metadata-only pass: recompute each species' subcategory from its
    (already-cached) GBIF family, without touching images. Prints a count
    per subcategory (in the fixed display order) for a quick sanity check."""
    name_corrections = json.loads(NAME_CORRECTIONS_PATH.read_text()) if NAME_CORRECTIONS_PATH.exists() else {}
    name_corrections = {k: v for k, v in name_corrections.items() if not k.startswith("_")}

    results = json.loads(OUT_PATH.read_text())
    for rec in results:
        if REGION not in rec["regions"]:
            continue
        sci_raw = rec["scientific_name"]
        sci_clean, rank_hint, _note = clean_sci_name(sci_raw)
        if sci_raw in name_corrections:
            sci_clean = name_corrections[sci_raw]
        match = match_taxon(sci_clean, rank_hint)
        family = match.get("family") if match else None
        rec["regions"][REGION]["subcategory"] = assign_subcategory(rec["category"], family)
        if rec.get("gbif") is not None:
            rec["gbif"]["family"] = family

    OUT_PATH.write_text(json.dumps(results, indent=2))

    from collections import defaultdict
    counts = defaultdict(lambda: defaultdict(int))
    for rec in results:
        if REGION in rec["regions"]:
            counts[rec["category"]][rec["regions"][REGION]["subcategory"]] += 1

    for cat, subcats in (("mammals", MAMMAL_SUBCATEGORIES), ("birds", BIRD_SUBCATEGORIES)):
        print(f"\n=== {cat} ===")
        total = 0
        for sc in subcats:
            n = counts[cat].get(sc, 0)
            total += n
            print(f"{n:4d}  {sc}")
        print(f"{total:4d}  TOTAL")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--start", type=int, default=0)
    ap.add_argument("--limit", type=int, default=None)
    ap.add_argument("--only", type=str, default=None, help="comma-separated species ids")
    ap.add_argument("--force", type=str, default=None, help="comma-separated species ids to re-fetch")
    ap.add_argument("--force-all", action="store_true")
    ap.add_argument("--relabel-subcategories", action="store_true",
                     help="fast pass: just recompute the subcategory field for existing "
                          "species.json entries from their (cached) GBIF family, no image work")
    args = ap.parse_args()

    if args.relabel_subcategories:
        return relabel_subcategories()

    descriptions = json.loads(DESCRIPTIONS_PATH.read_text()) if DESCRIPTIONS_PATH.exists() else {}
    dimorphic = json.loads(DIMORPHIC_PATH.read_text())
    dimorphic = {k: v for k, v in dimorphic.items() if not k.startswith("_")}
    blocklist = json.loads(BLOCKLIST_PATH.read_text()) if BLOCKLIST_PATH.exists() else {}
    blocklist = {k: v for k, v in blocklist.items() if not k.startswith("_")}
    name_corrections = json.loads(NAME_CORRECTIONS_PATH.read_text()) if NAME_CORRECTIONS_PATH.exists() else {}
    name_corrections = {k: v for k, v in name_corrections.items() if not k.startswith("_")}

    rows = make_unique_ids(load_csv())
    existing = {}
    if OUT_PATH.exists():
        for r in json.loads(OUT_PATH.read_text()):
            existing[r["id"]] = r

    force_ids = set((args.force or "").split(",")) if args.force else set()
    only_ids = set((args.only or "").split(",")) if args.only else None

    window = rows[args.start: args.start + args.limit] if args.limit else rows[args.start:]

    results = list(existing.values())
    results_by_id = {r["id"]: i for i, r in enumerate(results)}

    processed = 0
    for row in window:
        if only_ids is not None and row["id"] not in only_ids:
            continue
        if row["id"] in existing and row["id"] not in force_ids and not args.force_all:
            print(f"   (skip, already built) {row['common_name']}")
            continue
        rec = process_species(row, descriptions, dimorphic, blocklist, name_corrections)
        if row["id"] in results_by_id:
            # keep what other regions added to the same species
            i = results_by_id[row["id"]]
            rec["regions"] = {**results[i]["regions"], **rec["regions"]}
            results[i] = rec
        else:
            results_by_id[row["id"]] = len(results)
            results.append(rec)
        processed += 1

    # keep species.json ordered like the CSV
    order = {row["id"]: i for i, row in enumerate(rows)}
    results.sort(key=lambda r: order.get(r["id"], 10**9))

    OUT_PATH.write_text(json.dumps(results, indent=2))
    print(f"\nProcessed {processed} species this run. species.json now has {len(results)} entries.")


if __name__ == "__main__":
    main()
