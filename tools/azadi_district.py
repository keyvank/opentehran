"""Rebuild street geometry & address records immediately around Azadi Square.

python tools/azadi_district.py tehran.cache
Coordinates are east/south in metres from the tower. OSM lanes are buffered
and merged *before* producing pavements, so a kerb never crosses a junction.
"""
import json
import math
import pickle
import sys
from pathlib import Path

from shapely import LineString, Point, box, unary_union, line_merge
from shapely.affinity import scale

OUT = Path('web/assets/azadi')
EXTENT = box(-835, -719, 1010, 596)
PLAZA = scale(Point(-46, 1).buffer(1, 80), 194, 99)
LANES = {'motorway':5,'trunk':5,'primary':4,'secondary':3,'tertiary':2,
         'residential':2,'unclassified':2,'living_street':1,'service':1,'busway':1}
DEFAULT = {
    'car_repair':'تعمیرگاه', 'convenience':'سوپرمارکت','supermarket':'سوپرمارکت',
    'hairdresser':'آرایشگاه', 'pharmacy':'داروخانه','bakery':'نانوایی',
    'cafe':'کافه','fast_food':'فست فود','restaurant':'رستوران','car_parts':'لوازم یدکی',
    'greengrocer':'میوه و تره بار','clothes':'پوشاک','florist':'گل فروشی',
}
DISPLAY = set(DEFAULT) | {'bank','fuel','books','marketplace','electronics','department_store',
                          'kiosk','photo','travel_agency','notary','copyshop','estate_agent',
                          'confectionery','hardware','insurance','car_wash','stationery','butcher'}


def points(line):
    return [[round(x,2),round(y,2)] for x,y in line.coords]


def polys(g):
    if g.geom_type=='Polygon':
        if g.area>.4:yield g
    elif hasattr(g,'geoms'):
        for item in g.geoms:yield from polys(item)


def clipped_polygons(region):
    return [[points(p.exterior)[:-1]]+[points(r)[:-1] for r in p.interiors]
            for p in polys(region.simplify(.13,preserve_topology=True))]


def local(p):
    return (p[0]+5606,p[1]-29)


def compile_area(cache):
    roads,patches,walks,features=[],[],[],[]
    ring=[]
    while True:
        try:tags,pts,refs=pickle.load(cache)
        except EOFError:break
        x,z=local(pts[0])
        if not (-1350<x<1530 and -1410<z<1100):continue
        if EXTENT.contains(Point(x,z)):
            kind=next((tags[k] for k in ('shop','amenity','office','tourism') if k in tags),None)
            if kind in DISPLAY or 'shop' in tags:
                # Keep the actual OSM position and only use a generic category
                # label when the source has no business name.
                title=tags.get('name:fa') or tags.get('name') or DEFAULT.get(kind)
                if title and not any(t[2]==title and math.hypot(x-t[0],z-t[1])<10 for t in features):
                    features.append([round(x,1),round(z,1),title,kind, bool(tags.get('name'))])
        if not refs or len(pts)<2:continue
        key=tags.get('highway','')
        cls=key.removesuffix('_link')
        if cls not in LANES and cls not in ['footway','pedestrian']:continue
        if tags.get('tunnel')=='yes':continue
        line=LineString([local(p) for p in pts]).intersection(EXTENT)
        if line.is_empty or line.length<.4:continue
        if cls in ['footway','pedestrian']:
            walks.append(line.buffer(1.05,quad_segs=2))
            continue
        try:count=int(tags.get('lanes',1 if cls!=key else LANES[cls]))
        except ValueError:count=LANES[cls]
        count=max(1,min(6,count))
        width={1:4.7,2:7.3}.get(count,count*3.35)
        if tags.get('name:en')=='Azadi Square' and line.distance(Point(0,0))<260:
            ring.append(line)
        patches.append(line.buffer(width/2,quad_segs=3))
        for part in getattr(line,'geoms',[line]):
            if part.length>.5:roads.append([points(part),round(width,2),count,cls])
    network=unary_union(patches).simplify(.12)
    paths=network.buffer(3.55,quad_segs=3).union(unary_union(walks))
    paths=paths.difference(network.buffer(.06)).difference(PLAZA)
    outline=network.difference(PLAZA)
    lightpaths=network.buffer(.2).difference(PLAZA)
    kerbs=[]
    for poly in polys(lightpaths.simplify(.16)):
        for edge in [poly.exterior,*poly.interiors]:
            if edge.length>12:kerbs.append(points(edge))
    return dict(roads=roads,surfaces=clipped_polygons(outline),walks=clipped_polygons(paths),
                kerbs=kerbs,stores=features)


with open(sys.argv[1],'rb') as cache:
    data=compile_area(cache)
(OUT/'district.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')))
print({k:len(v) for k,v in data.items()})
