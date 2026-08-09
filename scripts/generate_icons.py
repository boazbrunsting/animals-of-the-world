#!/usr/bin/env python3
"""Generate the PWA app icon: a silhouette of mainland Africa in sand colour
on a dark green background, at the sizes the manifest/apple-touch-icon need.
Also drops a small copy for the in-app header logo.

Source geometry: Natural Earth 110m country outlines (already used for the
distribution-map basemap). Not committed to the repo (large, one-time input)
-- re-fetch with scripts/extract_basemap.py's download step if missing.

Usage: .venv/bin/python scripts/generate_icons.py
"""
import json
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
GEOJSON_PATH = Path(__file__).parent / "data" / "ne_110m_countries.geojson"
ICONS_DIR = ROOT / "icons"

BG_COLOR = (0x14, 0x26, 0x1A)      # dark green, matches app theme
FG_COLOR = (0xD8, 0xB9, 0x8A)      # warm sand
MASTER_SIZE = 1024
MARGIN_FRAC = 0.14                  # padding around the silhouette (maskable-safe)

SIZES = [180, 192, 512]


def load_africa_polygons():
    data = json.loads(GEOJSON_PATH.read_text())
    polys = []
    for feat in data["features"]:
        props = feat["properties"]
        if props.get("CONTINENT") != "Africa":
            continue
        if props.get("NAME") == "Madagascar":
            continue  # mainland silhouette only, matches the classic "Africa" icon shape
        geom = feat["geometry"]
        rings = []
        if geom["type"] == "Polygon":
            rings = [geom["coordinates"][0]]
        elif geom["type"] == "MultiPolygon":
            rings = [part[0] for part in geom["coordinates"]]
        for ring in rings:
            polys.append(ring)
    return polys


def render_master(polys):
    lons = [p[0] for ring in polys for p in ring]
    lats = [p[1] for ring in polys for p in ring]
    lon_min, lon_max = min(lons), max(lons)
    lat_min, lat_max = min(lats), max(lats)

    margin = MASTER_SIZE * MARGIN_FRAC
    draw_w = draw_h = MASTER_SIZE - 2 * margin
    span = max(lon_max - lon_min, lat_max - lat_min)
    scale = draw_w / span
    # centre the (possibly non-square) bbox within the square drawing area
    off_x = margin + (draw_w - (lon_max - lon_min) * scale) / 2
    off_y = margin + (draw_h - (lat_max - lat_min) * scale) / 2

    def to_px(lon, lat):
        x = off_x + (lon - lon_min) * scale
        y = off_y + (lat_max - lat) * scale  # flip: lat increases north, y increases down
        return (x, y)

    im = Image.new("RGB", (MASTER_SIZE, MASTER_SIZE), BG_COLOR)
    draw = ImageDraw.Draw(im)
    for ring in polys:
        pts = [to_px(lon, lat) for lon, lat in ring]
        if len(pts) >= 3:
            draw.polygon(pts, fill=FG_COLOR)
    return im


def main():
    polys = load_africa_polygons()
    print(f"{len(polys)} polygon rings (mainland Africa, Madagascar excluded)")
    master = render_master(polys)

    ICONS_DIR.mkdir(exist_ok=True)
    for size in SIZES:
        im = master.resize((size, size), Image.LANCZOS)
        dest = ICONS_DIR / f"icon-{size}.png"
        im.save(dest, "PNG", optimize=True)
        print(f"wrote {dest} ({dest.stat().st_size} bytes)")

    # small crisp header logo, shown next to the app title
    header = master.resize((96, 96), Image.LANCZOS)
    header_dest = ICONS_DIR / "icon-header.png"
    header.save(header_dest, "PNG", optimize=True)
    print(f"wrote {header_dest} ({header_dest.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
