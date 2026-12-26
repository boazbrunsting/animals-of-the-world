#!/usr/bin/env python3
"""Generate the icons, sand on dark green:

  icons/globe-<size>.png     app icon, a globe showing Africa and India
  icons/header-world.png     top-left logo on the region screen
  icons/header-<region>.png  top-left logo inside a region (its silhouette)

Source geometry: Natural Earth 1:110m land and countries, and 1:50m countries
for India (public domain). Not in the repo; put these files in one folder:
ne_110m_land.geojson, ne_110m_admin_0_countries.geojson,
ne_50m_admin_0_countries.geojson from
https://github.com/nvkelso/natural-earth-vector/tree/master/geojson

Usage: python3 scripts/generate_icons.py folder-with-layers
"""
import json
import math
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ICONS_DIR = Path(__file__).resolve().parent.parent / "icons"
BG_COLOR = (0x14, 0x26, 0x1A)      # dark green, matches app theme
FG_COLOR = (0xD8, 0xB9, 0x8A)      # warm sand
SEA_COLOR = (0x24, 0x40, 0x2C)     # a little lighter than the background
MASTER_SIZE = 1024
MARGIN_FRAC = 0.14                 # padding around the drawing (maskable-safe)
GLOBE_CENTRE = (48.0, 8.0)         # lon, lat: Africa left, India right
APP_SIZES = [180, 192, 512]
HEADER_SIZE = 96


def outer_rings(path, keep=lambda props: True):
    rings = []
    for feature in json.loads(path.read_text())["features"]:
        if keep(feature["properties"]):
            geom = feature["geometry"]
            parts = [geom["coordinates"]] if geom["type"] == "Polygon" else geom["coordinates"]
            rings += [part[0] for part in parts]
    return rings


def silhouette(rings):
    lons, lats = [p[0] for r in rings for p in r], [p[1] for r in rings for p in r]
    squeeze = math.cos(math.radians((min(lats) + max(lats)) / 2))
    width, height = (max(lons) - min(lons)) * squeeze, max(lats) - min(lats)
    room = MASTER_SIZE * (1 - 2 * MARGIN_FRAC)
    scale = room / max(width, height)
    left, top = (MASTER_SIZE - width * scale) / 2, (MASTER_SIZE - height * scale) / 2
    im = Image.new("RGB", (MASTER_SIZE, MASTER_SIZE), BG_COLOR)
    draw = ImageDraw.Draw(im)
    for ring in rings:
        draw.polygon([(left + (x - min(lons)) * squeeze * scale, top + (max(lats) - y) * scale)
                      for x, y in (p[:2] for p in ring)], fill=FG_COLOR)
    return im


def globe(land_rings):
    """Orthographic view: look up every pixel of the disc in a flat land mask."""
    per_degree = 8
    flat = Image.new("1", (360 * per_degree, 180 * per_degree))
    draw = ImageDraw.Draw(flat)
    for ring in land_rings:
        draw.polygon([((p[0] + 180) * per_degree, (90 - p[1]) * per_degree) for p in ring], fill=1)
    mask = flat.load()
    im = Image.new("RGB", (MASTER_SIZE, MASTER_SIZE), BG_COLOR)
    out = im.load()
    radius, middle = MASTER_SIZE * (0.5 - MARGIN_FRAC), MASTER_SIZE / 2
    lon0, lat0 = map(math.radians, GLOBE_CENTRE)
    rim = 0.955                    # sand ring around the sea
    for py in range(MASTER_SIZE):
        for px in range(MASTER_SIZE):
            x, y = (px + .5 - middle) / radius, (middle - py - .5) / radius
            r = math.hypot(x, y)
            if r > 1:
                continue
            if r > rim:
                out[px, py] = FG_COLOR
                continue
            x, y = x / rim, y / rim
            z = math.sqrt(max(0, 1 - x * x - y * y))
            lat = math.asin(y * math.cos(lat0) + z * math.sin(lat0))
            lon = lon0 + math.atan2(x, z * math.cos(lat0) - y * math.sin(lat0))
            column = int((math.degrees(lon) + 180) % 360 * per_degree)
            row = min(int((90 - math.degrees(lat)) * per_degree), flat.height - 1)
            out[px, py] = FG_COLOR if mask[column, row] else SEA_COLOR
    return im


def save(master, name, size):
    dest = ICONS_DIR / f"{name}.png"
    master.resize((size, size), Image.LANCZOS).save(dest, "PNG", optimize=True)
    print(f"wrote {dest.name} ({dest.stat().st_size} bytes)")


def main():
    layers = Path(sys.argv[1])
    world = globe(outer_rings(layers / "ne_110m_land.geojson"))
    for size in APP_SIZES:
        save(world, f"globe-{size}", size)
    save(world, "header-world", HEADER_SIZE)
    africa = outer_rings(layers / "ne_110m_admin_0_countries.geojson",
                         lambda p: p["CONTINENT"] == "Africa" and p["NAME"] != "Madagascar")
    save(silhouette(africa), "header-southern-africa", HEADER_SIZE)
    india = outer_rings(layers / "ne_50m_admin_0_countries.geojson", lambda p: p["ADM0_A3"] == "IND")
    # mainland only: the island groups are specks at this size and shift it off-centre
    save(silhouette([max(india, key=len)]), "header-india", HEADER_SIZE)


if __name__ == "__main__":
    main()
