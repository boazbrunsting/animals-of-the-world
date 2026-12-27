#!/usr/bin/env python3
"""Build maps/<region>.json, the offline basemaps for "Map View" on the My
Sightings screen.

Source: Natural Earth 1:10m vectors (public domain, no attribution required),
https://www.naturalearthdata.com/. The layers are downloaded on each run,
clipped to the region's box and simplified so the result stays small enough to
be cached with the app itself.

Standard library only:  python3 scripts/build_basemap.py <region> [folder-with-layers]

"world" builds maps/world.json, the coarse map (1:110m) behind the regions. It
comes with the app itself, so changing that one only needs a CACHE_VERSION bump.

The app never fetches a saved map again, so when changing an existing map give
it a new filename (here and in regions.json).
"""
import json
import sys
import urllib.request
from pathlib import Path

SOURCE = ("https://raw.githubusercontent.com/nvkelso/natural-earth-vector/"
          "master/geojson/ne_%s_%s.geojson")
MAPS_DIR = Path(__file__).resolve().parent.parent / "maps"

TOLERANCE = 0.01   # degrees, about 1 km
DECIMALS = 3

# box: west, south, east, north. provinces: country whose provinces are drawn.
# countries: (name, lat, lng) label positions, placed by eye.
REGIONS = {
    "world": {"box": (-180.0, -60.0, 180.0, 85.0), "scale": "110m"},
    "southern-africa": {
        "box": (8.0, -37.0, 52.0, 0.0),
        "provinces": "ZAF",
        "countries": [
            ("South Africa", -30.6, 22.6), ("Namibia", -21.6, 16.9),
            ("Botswana", -22.4, 23.8), ("Zimbabwe", -18.9, 29.6),
            ("Mozambique", -17.0, 37.2), ("Zambia", -14.2, 26.6),
            ("Angola", -12.4, 17.6), ("Malawi", -13.3, 33.7),
            ("Tanzania", -6.4, 34.8), ("DR Congo", -5.0, 23.5),
            ("Madagascar", -19.4, 46.6), ("Lesotho", -29.6, 28.2),
            ("Eswatini", -26.6, 31.5),
        ],
    },
    "india": {
        "box": (62.0, 4.0, 100.0, 39.0),
        "provinces": "IND",
        "countries": [
            ("India", 22.3, 78.8), ("Pakistan", 29.6, 67.2),
            ("Nepal", 28.3, 83.9), ("Bhutan", 27.5, 90.4),
            ("Bangladesh", 24.2, 90.0), ("Sri Lanka", 7.6, 80.7),
            ("Myanmar", 21.6, 96.0), ("China", 33.6, 88.5),
            ("Afghanistan", 33.6, 65.6),
        ],
    },
}


def load(layer, folder, scale="10m"):
    if folder:
        return json.loads((Path(folder) / f"ne_{scale}_{layer}.geojson").read_text())["features"]
    with urllib.request.urlopen(SOURCE % (scale, layer)) as res:
        return json.load(res)["features"]


def simplify(pts):
    """Douglas-Peucker, iterative."""
    if len(pts) < 3:
        return pts
    keep = {0, len(pts) - 1}
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        (ax, ay), (bx, by) = pts[a], pts[b]
        dx, dy = bx - ax, by - ay
        length2 = dx * dx + dy * dy
        worst, index = 0, None
        for i in range(a + 1, b):
            px, py = pts[i]
            t = max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / length2)) if length2 else 0
            d = (px - ax - t * dx) ** 2 + (py - ay - t * dy) ** 2
            if d > worst:
                worst, index = d, i
        if worst > TOLERANCE ** 2:
            keep.add(index)
            stack += [(a, index), (index, b)]
    return [pts[i] for i in sorted(keep)]


def cross(p, q, axis, value):
    t = (value - p[axis]) / (q[axis] - p[axis])
    point = [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]
    point[axis] = value
    return point


EDGES = []   # (axis, value, sign) of the region's box, set in main


def clip_ring(ring):
    """Sutherland-Hodgman against the region's box."""
    for axis, value, sign in EDGES:
        out = []
        for i, q in enumerate(ring):
            p = ring[i - 1]
            p_in = sign * (p[axis] - value) >= 0
            q_in = sign * (q[axis] - value) >= 0
            if p_in != q_in:
                out.append(cross(p, q, axis, value))
            if q_in:
                out.append(q)
        ring = out
        if not ring:
            break
    return ring


def clip_line(line):
    """Split a line into the parts inside the region's box."""
    parts = [line]
    for axis, value, sign in EDGES:
        result = []
        for part in parts:
            current = []
            for i, q in enumerate(part):
                q_in = sign * (q[axis] - value) >= 0
                if i:
                    p = part[i - 1]
                    p_in = sign * (p[axis] - value) >= 0
                    if p_in != q_in:
                        current.append(cross(p, q, axis, value))
                        if p_in:
                            result.append(current)
                            current = []
                if q_in:
                    current.append(q)
            if len(current) > 1:
                result.append(current)
        parts = result
    return parts


def rounded(pts):
    out = []
    for x, y in pts:
        p = [round(x, DECIMALS), round(y, DECIMALS)]
        if not out or out[-1] != p:
            out.append(p)
    return out


def polygons(features):
    out = []
    for f in features:
        g = f["geometry"]
        groups = [g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]
        for rings in groups:
            polygon = []
            for n, ring in enumerate(rings):
                ring = clip_ring([p[:2] for p in ring[:-1]])
                if not ring:
                    if n == 0:
                        break
                    continue
                ring = rounded(simplify(ring + ring[:1]))
                if len(ring) >= 4:
                    polygon.append(ring)
                elif n == 0:
                    break
            if polygon:
                out.append(polygon)
    return out


def lines(features):
    out = []
    for f in features:
        g = f["geometry"]
        if not g:
            continue
        groups = [g["coordinates"]] if g["type"] == "LineString" else g["coordinates"]
        for line in groups:
            for part in clip_line([p[:2] for p in line]):
                part = rounded(simplify(part))
                if len(part) > 1:
                    out.append(part)
    return out


def main():
    if len(sys.argv) < 2 or sys.argv[1] not in REGIONS:
        sys.exit("usage: build_basemap.py " + "|".join(REGIONS) + " [folder-with-layers]")
    region = REGIONS[sys.argv[1]]
    folder = sys.argv[2] if len(sys.argv) > 2 else None
    out = MAPS_DIR / f"{sys.argv[1]}.json"
    west, south, east, north = region["box"]
    EDGES[:] = [(0, west, 1), (0, east, -1), (1, south, 1), (1, north, -1)]
    if "scale" in region:
        write(out, world_map(region, folder))
        return
    inside = lambda p: west < p["longitude"] < east and south < p["latitude"] < north

    provinces = [f for f in load("admin_1_states_provinces_lines", folder)
                 if f["properties"]["ADM0_A3"] == region["provinces"]]
    rivers = [f for f in load("rivers_lake_centerlines", folder)
              if f["properties"]["scalerank"] <= 6]
    lakes = [f for f in load("lakes", folder) if f["properties"]["scalerank"] <= 6]
    # [name, lat, lng, importance]: 1 capitals and big cities ... 3 small towns
    towns = []
    for f in load("populated_places_simple", folder):
        p = f["properties"]
        if inside(p):
            level = 1 if p["min_zoom"] <= 4 else 2 if p["min_zoom"] <= 6 else 3
            towns.append([p["name"], round(p["latitude"], DECIMALS),
                          round(p["longitude"], DECIMALS), level])
    towns.sort(key=lambda t: (t[3], t[0]))

    write(out, {
        "source": "Natural Earth 1:10m (public domain)",
        "bounds": [[south, west], [north, east]],
        "land": polygons(load("land", folder)),
        "lakes": polygons(lakes),
        "rivers": lines(rivers),
        "provinces": lines(provinces),
        "borders": lines(load("admin_0_boundary_lines_land", folder)),
        "countries": [list(c) for c in region["countries"]],
        "towns": towns,
    })


def world_map(region, folder):
    west, south, east, north = region["box"]
    scale = region["scale"]
    # The names of the bigger countries, the most important first.
    names = [(p["LABELRANK"], p["NAME"], round(p["LABEL_Y"], 1), round(p["LABEL_X"], 1))
             for p in (f["properties"] for f in load("admin_0_countries", folder, scale))
             if p["LABELRANK"] <= 4 and p["NAME"] != "Antarctica"]
    return {
        "source": "Natural Earth 1:110m (public domain)",
        "bounds": [[south, west], [north, east]],
        "land": polygons(load("land", folder, scale)),
        "lakes": polygons(load("lakes", folder, scale)),
        "rivers": [],
        "provinces": [],
        "borders": lines(load("admin_0_boundary_lines_land", folder, scale)),
        "countries": [list(n[1:]) for n in sorted(names)],
        "towns": [],
    }


def write(out, data):
    MAPS_DIR.mkdir(exist_ok=True)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"{out.name}: {out.stat().st_size / 1024:.0f} KB")
    for key, value in data.items():
        if isinstance(value, list):
            print(f"  {key}: {len(value)}")


if __name__ == "__main__":
    main()
