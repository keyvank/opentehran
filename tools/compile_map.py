"""Compile a local extract.py cache into offline OpenTehran assets.

The pickle cache is an intermediate file; only use one you created yourself.
All map coordinates are metres east/south of (51.4, 35.7).
"""
import collections
import gzip
import json
import math
import pickle
import struct
import sys
from pathlib import Path

from shapely import LineString

OUT = Path("data")
TILE = 2048
CLASSES = {
    'footway': 1, 'steps': 1, 'path': 1, 'pedestrian': 1, 'cycleway': 1,
    'service': 2, 'track': 2, 'living_street': 3, 'unclassified': 3, 'road': 3,
    'residential': 3, 'tertiary': 4, 'secondary': 5, 'primary': 6,
    'trunk': 7, 'motorway': 8
}
KINDS = {
    'museum': 'museum', 'monument': 'landmark', 'attraction': 'landmark',
    'theatre': 'theater', 'cinema': 'cinema', 'castle': 'landmark',
    'stadium': 'stadium', 'hotel': 'hotel', 'park': 'park', 'garden': 'park',
    'hospital': 'hospital', 'university': 'university', 'mall': 'shop',
    'marketplace': 'shop', 'fuel': 'fuel', 'restaurant': 'food',
    'cafe': 'cafe', 'viewpoint': 'view', 'aerodrome': 'airport',
}


def poi_kind(t):
    if t.get('place') in ('neighbourhood', 'suburb', 'city', 'town', 'quarter', 'village'):
        return 'district'
    if t.get('railway') == 'station':
        return 'metro'
    for k in ('historic', 'tourism', 'amenity', 'shop', 'leisure', 'aeroway'):
        if t.get(k) in KINDS:
            return KINDS[t[k]]
    return 'place'


def polygon(t):
    if 'building' in t and t['building'] != 'no':
        return 16
    if t.get('natural') == 'water' or t.get('landuse') in ('reservoir', 'basin'):
        return 15
    if (t.get('leisure') in ('park', 'garden', 'pitch', 'golf_course', 'nature_reserve')
        or t.get('natural') in ('wood', 'grassland', 'scrub')
        or t.get('landuse') in ('forest', 'grass', 'orchard', 'village_green', 'recreation_ground', 'meadow', 'cemetery')):
        return 14
    if t.get('aeroway') in ('aerodrome', 'apron') or t.get('landuse') in ('industrial', 'railway'):
        return 13
    if t.get('landuse') in ('residential', 'commercial', 'retail') or t.get('amenity') in ('hospital', 'university'):
        return 12


def access(t, road):
    denied = ('private', 'no', 'customers')
    walk = road not in ('trunk', 'motorway') or t.get('foot') in ('yes', 'designated')
    walk &= t.get('foot', t.get('access')) not in denied
    drive = CLASSES[road] > 1 and t.get('motorcar', t.get('motor_vehicle', t.get('access'))) not in denied
    oneway = t.get('oneway', 'yes' if road == 'motorway' or t.get('junction') == 'roundabout' else 'no')
    bits = 1 if walk else 0
    if drive:
        bits |= 4 if oneway == '-1' else 2 if oneway in ('yes', 'true', '1') else 6
    return bits


def height(t, x, y):
    try:
        h = float(t['height'].split(' ')[0]) if 'height' in t else float(t['building:levels'])*3.2
        return max(3, min(250, round(h)))
    except (KeyError, ValueError):
        return 4 if t['building'] in ('house', 'garage', 'industrial', 'warehouse') else 7 + (x+y) % 5 * 3


def shape(kind, points, extra=0):
    return struct.pack('<BBH', kind, extra, len(points)) + b''.join(
        struct.pack('<hh', round(x), round(y)) for x, y in points)


def compress(data):
    return gzip.compress(data, compresslevel=6, mtime=0)


def packed(value):
    return json.dumps(value, separators=(',', ':'), ensure_ascii=False).encode()


def compile_map(cache):
    OUT.mkdir(exist_ok=True)
    graph, coords = bytearray(), bytearray()
    overview = collections.defaultdict(bytearray)
    detail = collections.defaultdict(bytearray)
    labels = collections.defaultdict(list)
    streets = set()
    node_idx = {}
    names = {('', ''): 0}
    pois = []
    places = []
    counts = collections.Counter()
    while True:
        try:
            tags, points, refs = pickle.load(cache)
        except EOFError:
            break
        en = tags.get('name:en', '').strip()
        fa = tags.get('name:fa', tags.get('name', '')).strip()
        x, y = [round(sum(b)/len(points)) for b in zip(*points)]
        tile = x//TILE, y//TILE
        road = tags.get('highway', '').removesuffix('_link')
        if refs and road in CLASSES:
            cls = CLASSES[road]
            flags = access(tags, road)
            link = road != tags['highway']
            if flags:
                # Preserve OSM topology, including separated bridge/tunnel crossings.
                idxs = []
                for ref, (px, py) in zip(refs, points):
                    if ref not in node_idx:
                        node_idx[ref] = len(node_idx)
                        coords.extend(struct.pack('<ii', round(px*10), round(py*10)))
                    idxs.append(node_idx[ref])
                nid = names.setdefault((en, fa), len(names))
                graph.extend(struct.pack('<BBHI', min(cls, 4) if link else cls, flags, len(points), nid))
                graph.extend(struct.pack('<%dI' % len(idxs), *idxs))
            if en or fa:
                key = (en, fa, x//1400, y//1400)
                if key not in streets:
                    streets.add(key)
                    pois.append([en, fa, x, y, 'street'])
                if not link:
                    a, b = points[0], points[-1]
                    length = round(math.dist(a, b))
                    if length > 38:
                        angle = round(math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])))
                        labels[tile].append([x, y, angle, length, cls, en or fa])
            if cls < 3:
                detail[tile].extend(shape(cls, points))
            else:
                overview[tile].extend(shape(cls, points, int(link)))
            counts['road_segments'] += len(points)-1
            continue
        if en or fa:
            kind = poi_kind(tags)
            pois.append([en, fa, x, y, kind])
            if kind == 'district' and en and not refs:
                places.append([en, x, y])
        if not refs:
            continue
        if tags.get('aeroway') in ('runway', 'taxiway'):
            overview[tile].extend(shape(9, points, int(tags['aeroway'] == 'runway')))
        if tags.get('railway') == 'rail' and tags.get('tunnel') != 'yes':
            overview[tile].extend(shape(10, points))
        if tags.get('waterway') in ('river', 'stream', 'canal') and tags.get('tunnel') is None:
            overview[tile].extend(shape(11, points))
        if len(points) < 4 or points[0] != points[-1]:
            continue
        kind = polygon(tags)
        if kind == 16:
            detail[tile].extend(shape(16, points[:-1], height(tags, x, y)))
            counts['buildings'] += 1
        elif kind:
            if len(points) > 15:
                points = list(LineString(points).simplify(2.5).coords)
            if len(points) >= 4:
                overview[tile].extend(shape(kind, points[:-1]))
    (OUT/'graph.gz').write_bytes(compress(struct.pack('<I', len(node_idx)) + coords + graph))
    (OUT/'search.gz').write_bytes(compress(packed([list(names), pois])))
    (OUT/'overview.gz').write_bytes(compress(b''.join(overview.values())))
    (OUT/'districts.json').write_bytes(packed(places))
    with (OUT/'detail.pack').open('wb') as out:
        for key in detail.keys() | labels.keys():
            tile = detail[key]
            data = compress(struct.pack('<I', len(tile)) + tile + packed(labels[key]))
            out.write(struct.pack('<iiI', *key, len(data)))
            out.write(data)
    print(dict(counts), "graph nodes", len(node_idx), "places & streets", len(pois))


if __name__ == '__main__':
    with open(sys.argv[1], "rb") as source:
        compile_map(source)
