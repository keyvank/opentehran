"""Extract every tagged bridge way and bridge relation in the playable extent.

python tools/bridges.py iran.osm.pbf
"""
import json
import math
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path
import osmium as osm
from shapely import LineString, box
from extract import LIMIT, project

src=sys.argv[1]
area=box(-LIMIT[0],-LIMIT[1],*LIMIT)
relations={}
members=defaultdict(list)
for r in osm.FileProcessor(src,osm.osm.RELATION).with_filter(osm.filter.KeyFilter('bridge','man_made','type')):
    if r.tags.get('type')=='bridge' or r.tags.get('man_made')=='bridge' or r.tags.get('bridge')=='yes':
        relations[r.id]=dict(r.tags)
        for m in r.members:
            if m.type=='w' and m.role!='inner':members[m.ref].append(r.id)

def numeric(value,default):
    match=re.match(r'^\s*(-?\d+(?:\.\d+)?)',value or '')
    return float(match[1]) if match else default

def describe(t):
    h=t.get('highway','')
    if 'railway' in t:return 'rail',4
    if t.get('bridge')=='aqueduct':return 'aqueduct',2
    if not h:return 'structure',6
    if h in ('steps','cycleway','footway','path','pedestrian','bridleway','corridor'):
        return 'foot',2.8
    lanes=numeric(t.get('lanes'),3 if h in ('trunk','motorway','primary') else 2)
    return ('construction' if h=='construction' else 'road'),max(4.2,3.35*lanes+.7)

bridges=[]
counts=Counter()
seen=set()
def visit(w):
    t=dict(w.tags)
    if not (t.get('bridge','no') not in ('no','false','0') or t.get('man_made')=='bridge' or w.id in members):
        return
    if len(w.nodes)<2 or w.id in seen:return
    a=LineString([project(n.location) for n in w.nodes if n.location.valid()]).intersection(area)
    if a.is_empty or a.length==0:return
    seen.add(w.id)
    for rid in members[w.id]:
        t={**relations[rid],**t}
    kind,nominal=describe(t)
    width=numeric(t.get('width'),nominal)
    en=t.get('bridge:name:en') or t.get('name:en') or ''
    fa=t.get('bridge:name') or t.get('name:fa') or t.get('name') or ''
    layer=int(numeric(t.get('layer'),1))
    for part in getattr(a,'geoms',[a]):
        if part.length==0:continue
        line=[[round(x,1),round(z,1)] for x,z in part.coords]
        if kind=='structure' and line[0]==line[-1]:kind='outline'
        if en=='Tabiat Bridge':width=7.6
        bridges.append(dict(id=w.id,relations=members.get(w.id,[]),kind=kind,en=en,fa=fa,
                            layer=layer,width=round(min(42,max(.9,width)),2),line=line))
        counts[kind]+=1

# Independent of the map compiler's highway whitelist. Include untagged
# members and ways with both endpoints outside the clipping rectangle.
for w in (osm.FileProcessor(src,osm.osm.NODE|osm.osm.WAY)
          .with_locations("sparse_mem_array").with_filter(osm.filter.EntityFilter(osm.osm.WAY))
          .with_filter(osm.filter.KeyFilter('bridge','man_made'))):
    visit(w)
for w in (osm.FileProcessor(src,osm.osm.NODE|osm.osm.WAY)
          .with_locations("sparse_mem_array").with_filter(osm.filter.EntityFilter(osm.osm.WAY))
          .with_filter(osm.filter.IdFilter(list(members)))):
    visit(w)
print(len(seen),'ways, by kind',counts,'relations',sorted({r for b in bridges for r in b['relations']}))
Path('web/assets/bridges.json').write_text(json.dumps(bridges,ensure_ascii=False,separators=(',',':')))
