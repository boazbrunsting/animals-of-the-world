#!/usr/bin/env python3
"""Build maps/southern-africa.json, the offline basemap for "Map View" on the
My Sightings screen.

Source: Natural Earth 1:10m vectors (public domain, no attribution required),
https://www.naturalearthdata.com/. The layers are downloaded on each run,
clipped to the region below and simplified so the result stays small enough to
be cached with the app itself.

Standard library only:  python3 scripts/build_basemap.py [folder-with-layers]
"""
import json
import sys
import urllib.request
from pathlib import Path

SOURCE = ("https://raw.githubusercontent.com/nvkelso/natural-earth-vector/"
          "master/geojson/ne_10m_%s.geojson")
OUT = Path(__file__).resolve().parent.parent / "maps" / "southern-africa.json"

WEST, SOUTH, EAST, NORTH = 8.0, -37.0, 52.0, 0.0
TOLERANCE = 0.01   # degrees, about 1 km
DECIMALS = 3

# (name, lat, lng): label positions, placed by eye inside each country
COUNTRIES = [
    ("South Africa", -30.6, 22.6), ("Namibia", -21.6, 16.9),
    ("Botswana", -22.4, 23.8), ("Zimbabwe", -18.9, 29.6),
    ("Mozambique", -17.0, 37.2), ("Zambia", -14.2, 26.6),
    ("Angola", -12.4, 17.6), ("Malawi", -13.3, 33.7),
    ("Tanzania", -6.4, 34.8), ("DR Congo", -5.0, 23.5),
    ("Madagascar", -19.4, 46.6), ("Lesotho", -29.6, 28.2),
    ("Eswatini", -26.6, 31.5),
]


def load(layer, folder):
    if folder:
        return json.loads((Path(folder) / f"ne_10m_{layer}.geojson").read_text())["features"]
    with urllib.request.urlopen(SOURCE % layer) as res:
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


EDGES = [(0, WEST, 1), (0, EAST, -1), (1, SOUTH, 1), (1, NORTH, -1)]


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
    folder = sys.argv[1] if len(sys.argv) > 1 else None
    inside = lambda p: WEST < p["longitude"] < EAST and SOUTH < p["latitude"] < NORTH

    provinces = [f for f in load("admin_1_states_provinces_lines", folder)
                 if f["properties"]["ADM0_A3"] == "ZAF"]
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

    data = {
        "source": "Natural Earth 1:10m (public domain)",
        "bounds": [[SOUTH, WEST], [NORTH, EAST]],
        "land": polygons(load("land", folder)),
        "lakes": polygons(lakes),
        "rivers": lines(rivers),
        "provinces": lines(provinces),
        "borders": lines(load("admin_0_boundary_lines_land", folder)),
        "countries": [list(c) for c in COUNTRIES],
        "towns": towns,
    }
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"{OUT.name}: {OUT.stat().st_size / 1024:.0f} KB")
    for key, value in data.items():
        if isinstance(value, list):
            print(f"  {key}: {len(value)}")


if __name__ == "__main__":
    main()
