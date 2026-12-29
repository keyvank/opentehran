"""Rebuild the Salehi streetscape from the same Iran PBF as scene.pack.

python tools/tarasht.py iran.osm.pbf  (osmium, shapely >= 2)
Work in the game's metre grid. Keep the two carriageways separate; buffering
one centreline would obliterate the U-turn and the planted traffic islands.
"""
import json
import sys
from pathlib import Path

from shapely import LineString, box, unary_union


def ways(path, bounds=(51.323, 35.696, 51.373, 35.742)):
    if path.suffix == '.json':  # optional local [way id, tags, projected points] cache
        yield from json.loads(path.read_text())
        return
    import osmium as osm
    reader = osm.FileProcessor(path).with_locations('sparse_mem_array')
    for way in reader.with_filter(osm.filter.EntityFilter(osm.osm.WAY)).with_filter(
            osm.filter.KeyFilter('highway', 'leisure', 'landuse', 'building','natural','amenity','waterway')):
        if not way.nodes:
            continue
        p = way.nodes[0].location
        if not p.valid() or not (bounds[0] < p.lon < bounds[2] and bounds[1] < p.lat < bounds[3]):
            continue
        points = [[round((n.lon - 51.4) * 90500, 2), round((35.7 - n.lat) * 110950, 2)]
                  for n in way.nodes if n.location.valid()]
        yield way.id, dict(way.tags), points


def parts(g):
    if hasattr(g, 'geoms'):
        for item in g.geoms:
            yield from parts(item)
    elif not g.is_empty:
        yield g


def line(g):
    return [[round(x, 2), round(y, 2)] for x, y in g.coords]


def rings(geometry):
    return [[line(p.exterior)[:-1]] + [line(h)[:-1] for h in p.interiors]
            for p in parts(geometry.simplify(.11)) if p.area > .4]


def compile_area(rows):
    # Azadi's own continuous surface reaches x=-4596 and z=-690.
    area = unary_union([
        box(-5340, -1000, -4090, -690), box(-4596, -690, -4090, -40),
        box(-5290, -1310, -4850, -1000), box(-5260, -1880, -4980, -1600),
    ])
    sites = {1108121954: 'tower', 203193350: 'park', 203193332: 'razzaghi',
             202037375: 'football', 1102167460: 'dorms'}
    paths, surfaces, walks, contours, records = [], [], [], {}, {}
    for key, tags, points in rows:
        if len(points) < 2:
            continue
        if key in sites:
            contours[sites[key]] = points[:-1]
        if key == 1108121954:
            assert tags['height'] == '40'
        kind = tags.get('highway', '')
        if not kind or 'tunnel' in tags or 'bridge' in tags:
            continue
        if key in (4316764, 892671625, 4292765, 892671626, 465869543,
                   4316765, 1421531700, 177769878, 4316282, 182328358):
            records[key] = points
        shape = LineString(points)
        if not area.intersects(shape):
            continue
        if kind in ('footway', 'pedestrian', 'path', 'steps'):
            walks.append(shape.buffer(1.15, quad_segs=2))
            continue
        if kind not in ('residential', 'service', 'tertiary', 'tertiary_link',
                        'unclassified', 'living_street'):
            continue
        # Two parked-car margins along the boulevards; allow for the
        # narrower measured gap (11.2 m) between the lines on Salehi.
        n = tags.get('lanes', '')
        lanes = int(n) if n.isdigit() else (2 if kind == 'tertiary' else 1)
        width = 4.65 if kind in ('service', 'tertiary_link') else 6.7
        if kind == 'tertiary':
            width = 9.35 if lanes == 3 else 7.3
        if key == 73834092:
            width = 5.85
        surfaces.append(shape.buffer(width / 2, quad_segs=4))
        if kind == 'tertiary':
            for segment in parts(shape.intersection(area)):
                if segment.length > 1:
                    paths.append([line(segment), width, lanes])
    assert len(records) == 10 and len(contours) == len(sites)
    network = unary_union(surfaces).simplify(.09)
    walk = network.buffer(3.25, quad_segs=3).union(unary_union(walks))
    kerbs = []
    for segment in parts(network.buffer(.14, quad_segs=2).boundary.intersection(area).simplify(.16)):
        if segment.length > 3:
            kerbs.append(line(segment))
    return dict(sites=contours, ways=records, paths=paths, kerbs=kerbs,
                road=rings(network.intersection(area)),
                walk=rings(walk.difference(network.buffer(.05)).intersection(area)))


if __name__ == '__main__':
    result = compile_area(ways(Path(sys.argv[1])))
    Path('web/assets/tarasht.json').write_text(json.dumps(result, separators=(',', ':')) + '\n')
    print({k: len(v) for k, v in result.items()})
