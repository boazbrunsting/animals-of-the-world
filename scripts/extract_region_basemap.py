#!/usr/bin/env python3
"""One-off: outline of a country and its neighbours, the backdrop of the small
distribution maps drawn by build_region.py. (Southern Africa's older backdrop
comes from extract_basemap.py.)

Source: Natural Earth 1:50m countries (public domain), downloaded by hand:
https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson

Usage: python3 scripts/extract_region_basemap.py india path/to/ne_50m_admin_0_countries.geojson
"""
import json
import sys
from pathlib import Path

from extract_basemap import simplify_ring

# bbox: west, south, east, north of the drawn map
REGIONS = {"india": {"country": "IND", "bbox": (67.0, 5.5, 98.5, 37.5)}}


def main():
    name, source = sys.argv[1], Path(sys.argv[2])
    cfg = REGIONS[name]
    west, south, east, north = cfg["bbox"]
    own, neighbours = [], []
    for feature in json.loads(source.read_text())["features"]:
        geom = feature["geometry"]
        parts = [geom["coordinates"]] if geom["type"] == "Polygon" else geom["coordinates"]
        for part in parts:
            ring = part[0]
            xs, ys = [p[0] for p in ring], [p[1] for p in ring]
            if max(xs) < west or min(xs) > east or max(ys) < south or min(ys) > north:
                continue
            ring = simplify_ring([[round(x, 2), round(y, 2)] for x, y in ring])
            if len(ring) >= 4:
                (own if feature["properties"]["ADM0_A3"] == cfg["country"] else neighbours).append(ring)
    out = Path(__file__).parent / "data" / f"{name}_basemap.json"
    out.write_text(json.dumps({"bbox": list(cfg["bbox"]), "polygons": own, "neighbours": neighbours},
                              separators=(",", ":")))
    print(f"{out.name}: {len(own)} + {len(neighbours)} outlines, {out.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
