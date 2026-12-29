"""Rebuild Kaj–Farhang street, park and curb geometry from the Iran PBF.

python tools/saadat.py iran.osm.pbf  (osmium, shapely >= 2)
"""
import json
import math
import sys
from pathlib import Path

from shapely import LineString, Point, Polygon, box, unary_union, prepare
from tarasht import ways, parts, rings, line


area = box(-2640, -10015, -1190, -8830)
sites = {
    498496208: 'kaj', 451707242: 'farhang', 36543491: 'shaghayegh',
    553543581: 'pond', 547724475: 'pedar', 220519654: 'farhangPark',
    160102355: 'saadat', 220510597: 'parsian', 206608469: 'rocky',
    684883991: 'sarvGreen',
}
routes = {
    'kaj': [4354758, 1547038866, 1295301442, 1547038868, 1294575364, 1547038867],
    'farhang': [4413930],
    'east': [1231642767, 61650167, 1231642768],
    'west': [31844380, 1231642766],
    'north': [93213592, 1221430730],
    'south': [1221430728, 379416430],
    'farhangN': [4549349], 'farhangS': [1122235240],
    'behzad': [379416422], 'avenue': [4413927],
    'allameh': [203035669], 'third': [36542988],
}


def compile_area(rows, area=area, sites=sites, routes=routes, *, hillside=False):
    left, top, right, bottom = area.bounds
    shapes, edges, streets, trails, roads, houses, lines = {}, {}, [], [], [], [], []
    major = {k for route in routes.values() for k in route}
    for key, tags, pts in rows:
        if len(pts) < 2:
            continue
        if key in major:
            edges[key] = pts
        if key in sites:
            shapes[sites[key]] = pts[:-1]
        if not any(left-100 < x < right+100 and top-130 < z < bottom+130 for x, z in pts):
            continue
        if 'building' in tags and len(pts) > 3:
            houses.append(Polygon(pts).buffer(.6))
        kind = tags.get('highway', '')
        if not kind or 'tunnel' in tags or 'bridge' in tags:
            continue
        path = LineString(pts)
        if not path.intersects(area):
            continue
        if kind in ('footway', 'pedestrian', 'steps', 'path'):
            trails.append(path)
            continue
        if kind not in ('secondary', 'secondary_link', 'tertiary', 'tertiary_link',
                        'residential', 'living_street', 'service', 'unclassified'):
            continue
        boulevard = kind in ('secondary', 'tertiary')
        circular = tags.get('junction') == 'roundabout'
        if circular:
            width = 10.4 if key == 4413930 else 11.6
        elif boulevard:
            width = 8.25 if kind == 'tertiary' else 9.35
            if 'سرو شرقی' in tags.get('name', ''):
                width = 8.26
            if tags.get('lanes') == '3':
                width = 9.95
            if hillside and 'اردبیلی' in tags.get('name', ''):
                width = 5.65 if tags.get('oneway') == 'yes' else 9.5
        else:
            width = 7.6 if kind == 'residential' else 4.7
        roads.append(path.buffer(width/2, quad_segs=4))
        for segment in parts(path.intersection(area)):
            if segment.length < .5:
                continue
            if boulevard:
                streets.append([line(segment), width, 3 if width > 9.6 else 2])
            if not circular and (boulevard or kind == 'residential'):
                lines.append((key, segment, width, boulevard, tags.get('oneway') == 'yes'))
    assert len(shapes) == len(sites)
    network = unary_union(roads).simplify(.09)
    solids = unary_union(houses + [Polygon(shapes['station' if hillside else 'parsian'])])
    walk = network.buffer(3.47, quad_segs=3).union(unary_union([p.buffer(1.33, quad_segs=2) for p in trails]))
    walk = walk.difference(network.buffer(.05)).intersection(area)
    kerbs = [line(p) for p in parts(network.buffer(.12, quad_segs=2).boundary.intersection(area).simplify(.15))
             if p.length > 3]
    islands = [Polygon(shapes[k]) for k in (['square'] if hillside else ['kaj','farhang'])]
    for shape in [network, solids, walk]:
        prepare(shape)
    # Test the curb and both ends of a parking bay against the joined network
    # to avoid traffic islands, intersections, corner ramps and driveways.
    plants, parking, lanes = [], [], []
    used = set()
    for key, path, width, boulevard, oneway in lines:
        interval = 10 if boulevard else 13
        for d in range(6, int(path.length)-4, interval):
            p = path.interpolate(d)
            q = path.interpolate(d+1)
            dx, dz = q.x-p.x, q.y-p.y
            if math.hypot(dx, dz) < .96:
                continue
            for side in ([1] if oneway else [1, -1]):
                def at(r, along=0):
                    return Point(p.x-dz*r*side+dx*along, p.y+dx*r*side+dz*along)
                edge = width/2
                u = at(edge+1.02)
                if not walk.contains(u) or solids.contains(u) or any(t.distance(u)<3 for t in islands):
                    continue
                if any(network.contains(at(edge+.84, l)) for l in [-4, 4]):
                    continue
                cell = (int(u.x/6), int(u.y/6))
                if cell not in used:
                    used.add(cell)
                    plants.append([round(u.x,1),round(u.y,1),int(boulevard)])
                if (d+key)%7==1 and path.length-d > 24:
                    a, b = at(edge+2.35,-3), at(edge+2.35,21)
                    trail = LineString([a,b])
                    if walk.covers(trail) and not solids.intersects(trail):
                        lanes.append(line(trail))
                if key in major or boulevard or (d+key)%4 != 0:
                    continue
                v = at(edge-1.11)
                parking.append([round(v.x,2),round(v.y,2),round(math.atan2(-dx*side,-dz*side),4)])
    paths = {}
    for name, ids in routes.items():
        path = []
        for key in ids:
            if path:
                assert path[-1] == edges[key][0], name
            path.extend(edges[key][1:] if path else edges[key])
        paths[name] = path
    return dict(sites=shapes, ways=paths, road=rings(network.intersection(area)),
                walk=rings(walk), kerbs=kerbs, paths=streets, plants=plants,
                parking=parking, lanes=lanes)


if __name__ == '__main__':
    result = compile_area(ways(Path(sys.argv[1]), (51.342, 35.757, 51.397, 35.808)))
    Path('web/assets/saadat.json').write_text(json.dumps(result, separators=(',', ':')) + '\n')
    print({k:len(v) for k,v in result.items()})
