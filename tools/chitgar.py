"""Export the lake relation and the paths beside it. Run from repo root.
python3 tools/chitgar.py [folder containing cached Overpass responses]
"""
import gzip
import json
import math
from pathlib import Path
import struct
import sys
import urllib.parse
import urllib.request

cache = Path(sys.argv[1] if len(sys.argv) > 1 else 'target/lake')
cache.mkdir(parents=True, exist_ok=True)


def fetch(name, query):
    p = cache / f'{name}.json'
    if not p.exists():
        q = '[out:json][timeout:35];' + query + 'out geom;'
        url = 'https://overpass-api.de/api/interpreter?' + urllib.parse.urlencode({'data': q})
        request = urllib.request.Request(url, headers={'User-Agent': 'OpenTehran visual references/1.0'})
        p.write_bytes(urllib.request.urlopen(request, timeout=60).read())
    return {element['id']: element for element in json.loads(p.read_bytes())['elements']}


def points(row):
    return [(round((v['lon'] - 51.4) * 90500, 1),
             round((35.7 - v['lat']) * 110950, 1)) for v in row['geometry']]


lake = fetch('osm', 'relation(8128152);')[8128152]
outer = [points(m) for m in lake['members'] if m['role'] == 'outer']
shore = outer.pop(0)
while outer:
    edge = next(p for p in outer if shore[-1] in (p[0], p[-1]))
    outer.remove(edge)
    if shore[-1] == edge[-1]:
        edge.reverse()
    shore.extend(edge[1:])
assert shore[0] == shore[-1]
walk = 449131428
cycle = [443014004, 902429207, 902429206, 902429209, 902429208]
piers = [688376863, 688376864, 688376865]
bam = [1014272041, 1014272043, 1014272051]
ids = [walk] + cycle + piers + bam
ways = fetch('amenities', 'way(id:' + ','.join(map(str, ids)) + ');')
paths = {i: points(ways[i]) for i in ids}
assert paths[walk][0] == paths[walk][-1]
area = abs(sum(x * v - z * u for (x, z), (u, v) in zip(shore, shore[1:]))) / 2
print(len(shore) - 1, 'shore vertices;', round(area), 'm²;',
      round(sum(math.dist(p, q) for p, q in zip(paths[walk], paths[walk][1:]))), 'm promenade')

# Distant apartment towers are outside the ordinary 3×3 street tile window.
# Reuse the mapped footprints instead of distributing random towers.
towers = []
with open('data/scene.pack', 'rb') as f:
    while header := f.read(12):
        x, z, size = struct.unpack('<iiI', header)
        buf = f.read(size)
        if not (-50 <= x <= -39 and -19 <= z <= -11):
            continue
        data, i = gzip.decompress(buf), 0
        while i < len(data):
            k, h, count = struct.unpack_from('<BBH', data, i)
            i += 4
            if k >= 16 and h >= 36:
                outline = list(struct.iter_unpack('<hh', data[i:i+4*count]))
                a, b = outline[0]
                if math.hypot(a + 16800, b + 5070) < 1980 and -18480 < a < -15000:
                    towers.append((h, outline))
            i += count * 4
asset = dict(shore=shore, walk=paths[walk], towers=towers,
             cycle=[paths[i] for i in cycle], piers=[paths[i] for i in piers],
             bam=[paths[i] for i in bam])
Path('web/assets/chitgar.json').write_text(json.dumps(asset, separators=(',', ':')))
