"""Export Tehran Metro stop order, interchange identities and track geometry.

python tools/metro.py iran.osm.pbf [optional intermediate JSON]
Requires pyosmium, shapely. Route members, rather than proximity, determine
service: parallel tracks, nearby stations and proposed stops are not transfers.
"""
import heapq
import json
import math
import re
import subprocess
import sys
import tempfile
from collections import defaultdict
from pathlib import Path

import osmium as osm
from shapely import LineString
from extract import project

ROUTES = {
    '1': (19967673, '#df302a'), '2': (2431321, '#185caa'),
    '3': (5366249, '#1ba9ce'), '4': (443307, '#f3bd12'),
    '5': (7735261, '#159354'), '6': (5697303, '#ec5796'),
    '7': (7429356, '#9348af'), '1A': (6151834, '#df302a'),
    '4A': (7683584, '#f3bd12'),
}


def extract(src):
    relations, nodes, ways = {}, {}, {}
    ids = {v[0] for v in ROUTES.values()}
    for r in osm.FileProcessor(src, osm.osm.RELATION).with_filter(osm.filter.IdFilter(list(ids))):
        relations[str(r.id)] = [(m.type, str(m.ref), m.role) for m in r.members]
    wanted = {int(i) for ms in relations.values() for _, i, _ in ms}
    for o in (osm.FileProcessor(src, osm.osm.NODE | osm.osm.WAY)
              .with_locations('sparse_mem_array')
              .with_filter(osm.filter.KeyFilter('railway', 'public_transport'))):
        if o.is_node():
            if o.id in wanted or o.tags.get('railway') == 'subway_entrance':
                nodes[str(o.id)] = [dict(o.tags), *project(o.location)]
        elif o.id in wanted:
            ways[str(o.id)] = [project(n.location) for n in o.nodes]
    return relations, nodes, ways


def path(graph, start, end):
    a,b = (min(graph,key=lambda p:math.dist(p,q)) for q in (start,end))
    parent, cost = {a: None}, {a: 0}
    queue = [(0,a)]
    while queue:
        d, v = heapq.heappop(queue)
        if v == b:
            result = [end]
            while v is not None:
                result.append(v)
                v = parent[v]
            return list(LineString([start]+result[::-1]).simplify(3).coords)
        if d > cost[v]:
            continue
        for u in graph[v]:
            new = d+math.dist(v,u)
            if new < cost.get(u,math.inf):
                cost[u],parent[u] = new,v
                heapq.heappush(queue,(new,u))
    print('Direct connection between stops',start,end)
    return [start,end]


def build(relations, nodes, ways):
    lines, stations, by_name = [], [], {}
    entrances = [(x,z) for t,x,z in nodes.values() if t.get('railway')=='subway_entrance']
    for label,(osm_id,color) in ROUTES.items():
        ids, stops, graph = [], [], defaultdict(set)
        for kind,ref,role in relations[str(osm_id)]:
            if kind=='w' and not role and ref in ways:
                pts = [tuple(p) for p in ways[ref]]
                for a,b in zip(pts,pts[1:]):
                    graph[a].add(b)
                    graph[b].add(a)
            elif kind=='n' and role.startswith('stop') and 'inactive' not in role:
                t,x,z = nodes[ref]
                en = re.sub(' metro station$', '', t['name:en'],flags=re.I)
                en = en.replace('Sharak-e Ekbatan','Shahrak-e Ekbatan')
                fa = (t.get('name:fa') or t['name']).removeprefix('ایستگاه مترو ')
                if en not in by_name:
                    by_name[en] = len(stations)
                    door = min(entrances,key=lambda p:math.dist(p,(x,z)))
                    if math.dist(door,(x,z)) > 240:
                        door = (x,z)
                    if en=='Meydan-e Azadi':
                        door = (-6078,13)  # Existing custom station exterior
                    stations.append(dict(en=en,fa=fa,p=[x,z],door=door))
                ids.append(by_name[en])
                stops.append((x,z))
        tracks = [path(graph,a,b) for a,b in zip(stops,stops[1:])]
        lines.append(dict(id=label,color=color,osm=osm_id,stops=ids,tracks=tracks))
        print(label,len(ids),stations[ids[0]]['en'],'to',stations[ids[-1]]['en'],
              round(sum(LineString(p).length for p in tracks)/1000,1),'km')
    print(len(stations),'unique stations')
    output = Path('web/assets/metro.json')
    with tempfile.TemporaryDirectory(dir=output.parent) as stage:
        candidate = Path(stage) / output.name
        candidate.write_text(json.dumps(dict(lines=lines, stations=stations),
                                        ensure_ascii=False, separators=(',', ':')))
        subprocess.run(['node', 'tools/check_doors.mjs', candidate], check=True)
        candidate.replace(output)


if __name__ == '__main__':
    cache = Path(sys.argv[2]) if len(sys.argv)>2 else None
    if cache and cache.exists():
        raw = json.loads(cache.read_text())
    else:
        raw = extract(sys.argv[1])
        if cache:
            cache.write_text(json.dumps(raw,ensure_ascii=False))
    build(*raw)
