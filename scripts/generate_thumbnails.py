#!/usr/bin/env python3
"""Generate tiny row-list thumbnails from each species' existing primary
photo, and record them in species.json as images.thumb. Pure local image
resizing, no network calls -- safe/fast to re-run any time primary photos
change.

These are deliberately a separate, much smaller asset from the ~480px
primary/secondary/spoor/droppings photos: the service worker precaches
every thumbnail + map up front (a few MB total) so browsing/searching the
guide works offline immediately after first load, while the full-size
photos are cached on demand as each species page is actually viewed.

Usage: .venv/bin/python scripts/generate_thumbnails.py
"""
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT_PATH = ROOT / "species.json"
IMAGES_DIR = ROOT / "images"

THUMB_MAX_DIM = 120
THUMB_QUALITY = 62


def main():
    species = json.loads(OUT_PATH.read_text())
    made = 0
    for s in species:
        primary = s.get("images", {}).get("primary")
        if not primary or not primary.get("file"):
            s["images"].pop("thumb", None)
            continue
        src = ROOT / primary["file"]
        dest = IMAGES_DIR / s["id"] / "thumb.jpg"
        im = Image.open(src).convert("RGB")
        w, h = im.size
        if max(w, h) > THUMB_MAX_DIM:
            r = THUMB_MAX_DIM / max(w, h)
            im = im.resize((max(1, round(w * r)), max(1, round(h * r))), Image.LANCZOS)
        im.save(dest, "JPEG", quality=THUMB_QUALITY, optimize=True)
        s["images"]["thumb"] = {"file": str(dest.relative_to(ROOT))}
        made += 1

    OUT_PATH.write_text(json.dumps(species, indent=2))
    total_bytes = sum((IMAGES_DIR / s["id"] / "thumb.jpg").stat().st_size
                       for s in species if "thumb" in s.get("images", {}))
    print(f"generated {made} thumbnails, {total_bytes/1024:.0f} KB total")


if __name__ == "__main__":
    main()
