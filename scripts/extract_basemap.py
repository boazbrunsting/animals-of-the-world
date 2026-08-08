"""One-off: extract a simplified Southern Africa basemap (country outlines)
from the Natural Earth 110m countries dataset for use as a backdrop in the
per-species distribution map thumbnails.

Run once; writes scripts/data/southern_africa_basemap.json.
"""
import json
from pathlib import Path

HERE = Path(__file__).parent
SRC = HERE / "data" / "ne_110m_countries.geojson"
OUT = HERE / "data" / "southern_africa_basemap.json"

# ISO A3 codes for the countries we want as map context. Occurrence points
# are restricted to the MAP_BBOX below regardless, so it's fine to include
# neighbours even if no species occurs there.
COUNTRIES = {
    "ZAF", "NAM", "BWA", "ZWE", "MOZ", "ZMB", "LSO", "SWZ", "AGO", "MWI", "SWA",
}

# Bounding box used both for clipping the basemap and for the GBIF occurrence
# geometry filter: lon_min, lat_min, lon_max, lat_max
MAP_BBOX = (10.0, -35.5, 41.0, -8.0)


def simplify_ring(coords, tolerance=0.08):
    """Very small Douglas-Peucker-ish thinning: drop points closer than
    `tolerance` degrees to the running last-kept point. Good enough for a
    thumbnail-sized outline."""
    if len(coords) < 3:
        return coords
    out = [coords[0]]
    for pt in coords[1:]:
        lx, ly = out[-1]
        if abs(pt[0] - lx) + abs(pt[1] - ly) >= tolerance:
            out.append(pt)
    if out[-1] != coords[-1]:
        out.append(coords[-1])
    return out


def main():
    data = json.loads(SRC.read_text())
    polys = []
    for feat in data["features"]:
        props = feat["properties"]
        iso = props.get("ISO_A3") or props.get("ADM0_A3")
        if iso not in COUNTRIES:
            continue
        geom = feat["geometry"]
        rings = []
        if geom["type"] == "Polygon":
            rings = [geom["coordinates"][0]]
        elif geom["type"] == "MultiPolygon":
            rings = [poly[0] for poly in geom["coordinates"]]
        for ring in rings:
            simplified = simplify_ring([[round(x, 3), round(y, 3)] for x, y in ring])
            polys.append(simplified)

    out = {"bbox": list(MAP_BBOX), "polygons": polys}
    OUT.write_text(json.dumps(out))
    n_pts = sum(len(p) for p in polys)
    print(f"Wrote {OUT} — {len(polys)} polygons, {n_pts} points, {OUT.stat().st_size} bytes")


if __name__ == "__main__":
    main()
