"""Merge Microsoft imagery footprints into the offline OSM detail tiles.

Run from the project root, after compile_map.py. Safe to rerun on the
shipped pack: replace only kind 18, preserving OSM records and label bytes.
"""
import gzip
import itertools
import json
import struct
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import duckdb
import numpy as np
import shapely as geo

from building_sources import CACHE, FILES, sources
from compile_map import TILE
from scenery import ROOT, SHELLS, SIZE, WIDTHS, detail_tiles, features, points, segments, write_pack

ORIGIN = np.array([51.4, 35.7])
SCALE = np.array([90500, -110950])
EXTENT = geo.box(-30200, -23600, 30200, 23600)
ASSETS = Path('web/assets')
CHUNK = 32768


def project(shapes):
    shapes = geo.transform(shapes, lambda xy: (xy - ORIGIN) * SCALE)
    shapes = shapes[geo.intersects(shapes, EXTENT)]
    bad = ~geo.is_valid(shapes)
    shapes[bad] = geo.buffer(shapes[bad], 0)
    edges = ~geo.covered_by(shapes, EXTENT)
    shapes[edges] = geo.intersection(shapes[edges], EXTENT)
    return geo.get_parts(shapes)


def detections():
    current = []
    for name in FILES:
        if not name.endswith('.gz'):
            continue
        with gzip.open(CACHE / name) as f:
            while rows := list(itertools.islice(f, CHUNK)):
                current.append(project(geo.from_geojson(rows)))
    current = np.concatenate(current)
    print(len(current), 'current detections intersect the map', flush=True)

    # The current mosaic has gaps, including strips across the inner city.
    # Only use older imagery where it does not touch a current detection.
    latest = geo.STRtree(current)
    older = []
    with duckdb.connect() as db:
        db.execute('SET enable_geoparquet_conversion=false')
        db.execute('SET threads=1')
        for name in FILES:
            if not name.endswith('.parquet'):
                continue
            db.execute('SELECT geometry FROM read_parquet(?)', [str(CACHE / name)])
            while rows := db.fetchmany(CHUNK):
                shapes = project(geo.from_wkb([bytes(g) for g, in rows]))
                touched, _ = latest.query(shapes, predicate='dwithin', distance=1)
                older.append(np.delete(shapes, touched))
    print(sum(map(len, older)), 'additional archive detections', flush=True)
    return np.concatenate([current, *older])


def reservations():
    # A single spatial index spans both source quadkeys and all game tiles.
    # Querying only the owning cell lets roofs cross roads at tile edges.
    masks = [geo.Polygon(ring).buffer(1.5) for _, *ring in SHELLS]
    for radius, pts in json.loads(subprocess.check_output(['node', 'tools/building_clearance.mjs'])):
        if not radius:
            masks.append(geo.Polygon(pts))
        else:
            path = geo.Point(pts[0]) if len(pts) == 1 else geo.LineString(pts)
            masks.append(path.buffer(radius, quad_segs=4))
    for station in json.loads((ASSETS / 'metro.json').read_text())['stations']:
        x, z = station['door']
        masks.append(geo.box(x - 6, z - 7, x + 6, z + 12))
    masks.extend([
        geo.Point(-2236, -4950).buffer(34),  # Milad
        geo.box(-5880, -110, -5390, 170),  # Azadi gardens
        geo.box(-6110, -89, -5960, 52),    # market and metro
        geo.box(-5330, -85, -4780, 119),   # modeled Azadi Avenue shops
        geo.box(-4809, -746, -4731, -680),  # Sharif tower
        geo.box(2629, -11712, 2731, -11629),  # Tajrish shrine
        geo.box(533, -10305, 578, -10260),  # Velenjak fuel stop
        geo.box(-349, -10660, -206, -10606),  # SBU gate
    ])
    for district in ('saadat', 'velenjak'):
        survey = json.loads((ASSETS / (district + '.json')).read_text())
        masks.extend(geo.LineString(p).buffer(2) for p in survey['ways'].values())
        if district == 'saadat':
            masks.append(geo.Polygon(survey['sites']['parsian']))

    # Leave space for quantization and for pedestrians along the curb.
    for _, flags, lanes, *_, line in json.loads((ASSETS / 'expressways.json').read_text()):
        if flags & 8:  # tunnel
            continue
        half = lanes * (3.48 if flags & 1 else 3.26) / 2
        if flags & 2:
            half = (2.4 if lanes == 1 else lanes * 1.9) + 1.6
        path = geo.LineString(np.asarray(line).reshape(-1, 3)[:, :2] / 10)
        masks.append(path.buffer(half + 2.5, quad_segs=3))

    def base(data):
        for k, h, record in features(data):
            if k <= 11:
                # Keep the very same bends as the streamed road ribbons.
                line = points(record)
                path = [line[0], *(b for _, b in segments(line))]
                if len(path) < 2:
                    continue
                width = WIDTHS[k] * (0.73 if h and k < 9 else 1)
                masks.append(geo.LineString(path).buffer(width / 2 + 1.5, quad_segs=4))
            elif k in (14, 15, 16):
                # Leave room for metre rounding on oblique shared walls.
                mask = geo.Polygon(points(record))
                masks.append(mask.buffer(1.5, quad_segs=2) if k == 16 else mask)

    base(gzip.decompress((ROOT / 'overview.gz').read_bytes()))
    # compile_map and subsequent imagery builds may order packets differently.
    # The order of cuts must remain stable at intersecting boundaries.
    for _, data, _ in sorted(detail_tiles()):
        base(data)
    return geo.STRtree(geo.buffer(masks, 0))


def subtract(shapes, masks, i, j):
    """Subtract only intersecting masks, vectorizing one cut per lot at a time."""
    order = np.lexsort((j, i))
    i, j = i[order], j[order]
    while len(i):
        first = np.r_[True, i[1:] != i[:-1]]
        k = i[first]
        shapes[k] = geo.difference(shapes[k], masks[j[first]])
        i, j = i[~first], j[~first]
    return shapes


def separate(shapes):
    """Resolve overlaps within the ML mosaic, including at the tile seam."""
    i, j = geo.STRtree(shapes).query(shapes, predicate='intersects')
    # Keep common walls. Only carve into the later outline if the interiors
    # actually overlap. Newer observations precede archive observations.
    left = i > j
    i, j = i[left], j[left]
    overlap = geo.relate_pattern(shapes[i], shapes[j], 'T********')
    i, j = i[overlap], j[overlap]
    if not len(i):
        return shapes
    index, local = np.unique(i, return_inverse=True)
    # Work in floating point with a one-metre setback so that rounding
    # the cut back to the packet grid cannot recreate the overlap.
    masks = geo.buffer(geo.set_precision(shapes[j], 0), 1, quad_segs=2)
    remainder = subtract(geo.set_precision(shapes[index], 0), masks, local, np.arange(len(j)))
    remainder = geo.set_precision(remainder, 1)
    ok = ((geo.get_type_id(remainder) == geo.GeometryType.POLYGON) &
          (geo.get_num_interior_rings(remainder) == 0) &
          (geo.area(remainder) >= np.maximum(9, geo.area(shapes[index]) * 0.35)))
    shapes[index[ok]] = remainder[ok]
    return np.delete(shapes, index[~ok])


def clean(shapes, tree):
    area = geo.area(shapes)
    i, j = tree.query(shapes, predicate='intersects')
    cut = subtract(shapes, tree.geometries, i, j)
    # Reject duplicate detections leaving only a sliver alongside a mapped
    # lot. Keep substantial wings when a merged roof crosses several parcels.
    keep = geo.area(cut) >= np.minimum(0.35 * area, 120)
    cut = geo.set_precision(cut[keep], 1)
    parts = geo.get_parts(cut)
    parts = parts[geo.get_type_id(parts) == geo.GeometryType.POLYGON]
    parts = geo.simplify(parts, 0.5)
    # The street packet has one exterior per extrusion. Never fill a
    # courtyard containing an OSM building, street or public entrance.
    area = geo.area(parts)
    return parts[(geo.get_num_interior_rings(parts) == 0) &
                 (area >= 9) & (area >= geo.length(parts) * 0.75)]


def heights(centers, raster):
    """Sample the WSF3D neighbourhood mean in decimetres, ignoring nodata."""
    grid, transform = raster
    lon, lat = (centers / SCALE + ORIGIN).T
    col, row = transform * (lon, lat)
    u, v = col - 0.5, row - 0.5
    x, y = u.astype(int), v.astype(int)
    total, weights = np.zeros_like(u), np.zeros_like(u)
    for dx, dy in itertools.product(range(2), repeat=2):
        samples = grid[y + dy, x + dx]
        w = (1 - abs(u - x - dx)) * (1 - abs(v - y - dy))
        w[(samples <= 0) | (samples > 650)] = 0
        total += samples * w
        weights += w
    # Missing observations use a modest two-storey estimate.
    print(np.count_nonzero(weights), 'with satellite height support', flush=True)
    metres = np.divide(total, weights * 10, out=np.full_like(u, 6), where=weights > 0)
    return np.clip(np.rint(metres), 3, 65).astype(int)


def publish(shapes, raster):
    labels, tiles = {}, {}
    for key, data, text in detail_tiles():
        labels[key] = text
        tiles[key] = bytearray().join(record for k, _, record in features(data) if k != 18)
    centers = geo.get_coordinates(geo.centroid(shapes))
    rise = heights(centers, raster)
    # One owner per footprint. Both renderers see identical vertex order,
    # including footprints crossing either tiling scheme's boundaries.
    xy, offsets = geo.to_ragged_array(shapes)[1:]
    xy = xy.astype('<i2')
    bounds = geo.bounds(shapes)
    wide = np.any(bounds[:, 2:] - bounds[:, :2] >= SIZE, axis=1)
    for i, (x, z) in enumerate(np.floor_divide(centers, TILE).astype(int)):
        ring = xy[offsets[0][i]:offsets[0][i+1]-1]
        if wide[i]:
            # Anchor long industrial sheds so every occupied packet can
            # see the owner in its 3 × 3 streaming neighborhood.
            cells = ring // SIZE
            first = next(j for j, p in enumerate(cells) if np.max(abs(p - cells)) <= 1)
            ring = np.roll(ring, -first, axis=0)
        tile = tiles.setdefault((x, z), bytearray())
        tile.extend(struct.pack('<BBH', 18, rise[i], len(ring)))
        tile.extend(ring.tobytes())
    write_pack(ROOT / 'detail.pack', (
        (key, struct.pack('<I', len(tile)) + tile + labels.get(key, b'[]'))
        for key, tile in sorted(tiles.items()) if tile or labels.get(key, b'[]') != b'[]'
    ), 6)


def clip_city(raw):
    masks = reservations()
    print(len(masks), 'reserved features', flush=True)
    # GEOS releases the GIL. Each slice owns its polygons; only the
    # read-only reservation index is shared. Keep the source order stable.
    with ThreadPoolExecutor(max_workers=4) as pool:
        jobs = [pool.submit(clean, raw[i:i + CHUNK], masks) for i in range(0, len(raw), CHUNK)]
        return np.concatenate([job.result() for job in jobs])


def main():
    raster = sources()
    shapes = separate(clip_city(detections()))
    print(len(shapes), 'clipped lots', flush=True)
    publish(shapes, raster)


if __name__ == '__main__':
    main()
