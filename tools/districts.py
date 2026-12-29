"""Extract Tehran municipal boundaries from the same OSM snapshot as the map."""
import json
import sys
import osmium as osm
from shapely import LineString, polygonize, unary_union
from extract import project

src=sys.argv[1]
relations={}
for r in osm.FileProcessor(src,osm.osm.RELATION).with_filter(osm.filter.TagFilter(('admin_level','9'))):
    en=r.tags.get('name:en','')
    if en.startswith('District ') and 'شهر تهران' in r.tags.get('name',''):
        relations[int(en.split()[1])]=[m.ref for m in r.members if m.type=='w' and m.role=='outer']
assert sorted(relations)==list(range(1,23))
ways={}
ids={ref for members in relations.values() for ref in members}
for w in (osm.FileProcessor(src,osm.osm.NODE|osm.osm.WAY)
          .with_locations("sparse_mem_array").with_filter(osm.filter.EntityFilter(osm.osm.WAY))
          .with_filter(osm.filter.IdFilter(list(ids)))):
    ways[w.id]=LineString([project(n.location) for n in w.nodes])
result=[]
for i,members in sorted(relations.items()):
    shape=unary_union(list(polygonize([ways[ref] for ref in members]).geoms)).simplify(4)
    if shape.is_empty:raise ValueError(f'No outer polygon for {i}')
    p=shape.centroid
    if not shape.contains(p):p=shape.representative_point()
    result.append(dict(id=i,center=[round(p.x),round(p.y)],
                       rings=[[[round(x),round(y)] for x,y in a.exterior.coords] for a in getattr(shape,'geoms',[shape])]))
with open('web/assets/districts.json','w') as f:json.dump(result,f,separators=(',',':'))
