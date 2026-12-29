"""Rebuild OpenTehran's road cross sections from the Geofabrik Iran PBF.

python tools/expressways.py iran.osm.pbf [temporary-cache]
The optional cache contains only road records, to speed up local iterations.
"""
import json
import math
import re
import heapq
import sys
from pathlib import Path
from collections import Counter
from scipy.spatial import cKDTree
from extract import inside, project
import osmium as osm
import numpy as np

ROAD = {'motorway', 'trunk', 'primary', 'secondary', 'tertiary',
        'residential', 'service', 'unclassified', 'living_street', 'road'}


def extract(src):
    rows = []
    stream = (osm.FileProcessor(src, osm.osm.NODE | osm.osm.WAY)
              .with_locations('sparse_mem_array')
              .with_filter(osm.filter.EntityFilter(osm.osm.WAY))
              .with_filter(osm.filter.KeyFilter('highway')))
    for w in stream:
        road = w.tags.get('highway', '').removesuffix('_link')
        if road not in ROAD or len(w.nodes) < 2:
            continue
        if not (inside(w.nodes[0].location) or inside(w.nodes[-1].location)):
            continue
        tags = dict(w.tags)
        pts = []
        for node in w.nodes:
            if inside(node.location):
                point = project(node.location)
                if not pts or point != pts[-1][:2]:
                    pts.append((*point, node.ref))
            elif pts:
                break
        if len(pts) > 1:
            rows.append((w.id, tags, pts))
    # Keep local-street access to underpasses too. The graph needs their
    # approach nodes even though the rest of the block uses scene.pack.
    portals = [q[:2] for _, t, pts in rows if t.get('tunnel') == 'yes' for q in (pts[0],pts[-1])]
    tree = cKDTree(portals)
    ends = np.array([[p[0][:2],p[-1][:2]] for _,t,p in rows])
    near = tree.query(ends, distance_upper_bound=165)[0].min(axis=1)
    return [r for r,d in zip(rows,near) if d<165 or
            r[1]['highway'].removesuffix('_link') in ('motorway','trunk','primary','secondary','tertiary')
            or 'tunnel' in r[1]]


def numeric(value, default):
    match = re.match(r'^-?\d+', value or '')
    return int(match[0]) if match else default


def clearance(ways, xyz, offsets, graph):
    """Space twin bores to fit the mapped lane count, preserving shared
    endpoints. OSM sometimes draws the directions just a few metres apart.
    Find opposing carriageways by direction and grade, not just proximity.
    """
    segments=[]
    for _,flags,n,_,_,_,ids,_ in ways:
        if not flags&1 or flags&18:continue
        half=n*1.74+(1.013 if flags&8 else 1.44 if flags&32 else .896)
        segments.extend((i,j,half) for i,j in zip(ids,ids[1:]))
    seg=np.asarray(segments)
    a,b=seg[:,:2].astype(int).T
    pos=np.array(xyz)[:,:2]
    vectors=pos[b]-pos[a]
    lengths=np.linalg.norm(vectors,axis=1)
    vectors/=lengths[:,None]
    normal=np.column_stack((-vectors[:,1],vectors[:,0]))
    tree=cKDTree((pos[a]+pos[b])/2)
    shift=np.zeros_like(pos)
    for start in range(0,len(a),8000):
        i=np.arange(start,min(start+8000,len(a)))
        pairs=tree.query_ball_point(pos[a[i]],23)
        p=np.repeat(i,[len(q) for q in pairs])
        q=np.concatenate(pairs).astype(int)
        delta=pos[a[q]]-pos[a[p]]
        across=(delta*normal[p]).sum(axis=1)
        along=-(delta*vectors[q]).sum(axis=1)
        mask=((vectors[p]*vectors[q]).sum(axis=1)<-.91)&(across<-.35)&(
            abs(offsets[a[p]]-offsets[a[q]])<2.2)&(along>-.25)&(along<lengths[q]+.25)
        p,q,along=p[mask],q[mask],along[mask]
        gap=-((pos[a[q]]+along[:,None]*vectors[q]-pos[a[p]])*normal[p]).sum(axis=1)
        correction=np.clip((seg[p,2]+seg[q,2]+1.02-gap)*.5,0,5.75)
        shift[a[p]]=normal[p]*correction[:,None]
    # Ease any lateral correction into adjacent sections over several samples.
    src=np.array([i for i in range(len(xyz)) for _ in graph[i]])
    dst=np.array([q for adj in graph for q,_ in adj])
    counts=np.bincount(src,minlength=len(xyz)).clip(1)
    for _ in range(3):
        avg=np.column_stack([np.bincount(src,weights=v[dst],minlength=len(xyz))/counts for v in shift.T])
        shift=.57*shift+.43*avg
    return pos+shift


def build(rows):
    """Solve approach profiles on the connected road graph, never on a
    crossing's XY proximity. A tunnel and an overpass can share map pixels.
    """
    field = np.fromfile('web/assets/terrain.bin', '<u2').reshape(1521, 1921)
    field = np.cumsum(field, axis=1, dtype=np.uint16).astype(float)/10
    field -= field[761,785]

    def ground(x, z):
        x, z = x/32+960, z/32+760
        i, j = int(x), int(z)
        u, v = x-i, z-j
        if u+v <= 1:
            return (1-u-v)*field[j,i] + u*field[j,i+1] + v*field[j+1,i]
        return (u+v-1)*field[j+1,i+1]+(1-u)*field[j+1,i]+(1-v)*field[j,i+1]

    ways, nodes, xyz, graph = [], {}, [], []
    high, low = {}, {}
    tunnels, exits = Counter(), {}
    # Each original OSM node has one elevation across all ways using it.
    # The intermediate samples are private to the interval they subdivide.
    def node(x, z, ref=None):
        if ref is not None and ref in nodes:
            return nodes[ref]
        i = len(xyz)
        if ref is not None:
            nodes[ref] = i
        xyz.append((x,z,ground(x,z)))
        graph.append([])
        return i

    for wid,t,points in rows:
        cls = t['highway'].removesuffix('_link')
        major = cls in ('motorway','trunk')
        link = cls != t['highway']
        bridge = t.get('bridge','no') not in ('no','false','0')
        tunnel = t.get('tunnel')=='yes'
        local=cls not in ('motorway','trunk','primary','secondary','tertiary')
        if local and bridge:continue
        if t.get('oneway')=='-1':
            points = points[::-1]
        two = t.get('oneway','yes' if cls=='motorway' else 'no') not in ('yes','true','1','-1')
        lanes = numeric(t.get('lanes'),1 if link or cls=='service' else 3 if major else 2)
        en = t.get('name:en','')
        fa = t.get('name:fa') or t.get('name','')
        if 'Niayesh Tunnel' in en:
            lanes=2
        elif 'Tohid Tunnel' in en:
            lanes=3
        lanes=max(1,min(6,lanes))
        flags = major | (link<<1) | (bridge<<2) | (tunnel<<3) | (two<<4) | ((cls=='motorway')<<5)
        default_speed=50 if link else 80 if major else 50
        speed=numeric(t.get('maxspeed'),default_speed)
        if not 10<=speed<=130:speed=default_speed
        layer=max(1,min(3,numeric(t.get('layer'),1)))
        dest=t.get('destination:street') or t.get('destination') or ''
        if link and dest:
            exits[points[0][2]] = (dest.split(';')[0][:42], t.get('destination:lang:en','').split(';')[0][:40])
        ids=[node(*points[0])]
        for (x,z,_),(u,v,ref) in zip(points,points[1:]):
            length=math.hypot(u-x,v-z)
            n=math.ceil(length/(12 if major or bridge or tunnel else 18))
            for j in range(1,n+1):
                a=ids[-1]
                b=node(u,v,ref) if j==n else node(x+(u-x)*j/n,z+(v-z)*j/n)
                graph[a].append((b,length/n))
                graph[b].append((a,length/n))
                ids.append(b)
        if bridge:
            for i in ids:
                high[i]=max(high.get(i,0),layer*6.45)
        if tunnel:
            # A bore cuts through a ridge. Following the surface down its
            # length produced 40% hills inside the Tehran–North tunnels.
            dist=np.r_[0,np.cumsum(np.linalg.norm(np.diff(
                np.asarray([xyz[i][:2] for i in ids]),axis=0),axis=1))]
            chord=np.interp(dist,[0,dist[-1]],[xyz[ids[0]][2],xyz[ids[-1]][2]])
            for i,y in zip(ids,chord):
                low[i]=max(low.get(i,0),9.15+max(0,xyz[i][2]-y))
            for i in [ids[0],ids[-1]]:
                tunnels[i]+=1
        ways.append((wid, flags, lanes, speed, en, fa, ids, points[-1][2]))

    def propagate(anchors,grade):
        # A crest or sag spills onto the actual connecting ways. This also
        # covers a succession of short OSM splits on one interchange ramp.
        values = np.zeros(len(xyz))
        queue=[]
        for i,v in anchors.items():
            heapq.heappush(queue,(-v,i))
        while queue:
            val,a=heapq.heappop(queue)
            if -val <= values[a]:
                continue
            values[a]=-val
            for b,d in graph[a]:
                nxt=val+grade*d
                if -nxt>values[b]:
                    heapq.heappush(queue,(nxt,b))
        return values

    rise=propagate(high,.083)
    # Spread the approach grade, not mountain overburden, onto adjoining
    # roads. Interpolate directly along the bore between the two portals.
    drop=propagate(dict.fromkeys(low,9.15),.075)
    coords=clearance(ways,xyz,rise-drop,graph)
    terrain=np.array(xyz)[:,2]
    profile=terrain+rise-drop
    for i,depth in low.items():
        profile[i]=terrain[i]-depth
    # Smooth the vertical curves and local DEM noise while keeping a level
    # tie-in at the ends. Use distance weighting on irregular OSM samples.
    active=np.where((rise+drop)>0)[0]
    for _ in range(17):
        new=profile.copy()
        for a in active:
            if len(graph[a])!=2:continue
            (b,u),(c,v)=graph[a]
            avg=(profile[b]*v+profile[c]*u)/(u+v)
            new[a]=profile[a]*.5+avg*.5
            if a in low:new[a]=min(new[a],terrain[a]-8.5)
        profile=new
    table=[]
    counts=Counter()
    for wid,flags,lanes,speed,en,fa,ids,end in ways:
        if not flags&13:
            # Only keep the portion of a minor street carrying the approach.
            affected=[i for i,n in enumerate(ids) if rise[n]+drop[n]>.01]
            if not affected:continue
            ids=ids[max(0,min(affected)-1):max(affected)+2]
        if flags&8:
            flags|=(tunnels[ids[0]]==1)<<6
            flags|=(tunnels[ids[-1]]==1)<<7
        if len(ids)<2:continue
        line=[]
        for i in ids:
            x,z=coords[i]
            y=profile[i]-ground(x,z) if rise[i]+drop[i]>.01 else 0
            line.extend([round(x*10),round(z*10),round(y*100)])
        table.append([wid,flags,lanes,speed,en,fa,exits.get(end),line])
        counts['ways']+=1
        counts['sections']+=len(ids)-1
        counts['tunnels']+=bool(flags&8)
        counts['bridges']+=bool(flags&4)
        counts['exits']+=end in exits
    print(counts)
    Path('web/assets/expressways.json').write_text(json.dumps(table,separators=(',',':'),ensure_ascii=False))


def main():
    cache = Path(sys.argv[2]) if len(sys.argv) > 2 else None
    if cache and cache.exists():
        rows = json.loads(cache.read_text())
    else:
        rows = extract(sys.argv[1])
        if cache:
            cache.write_text(json.dumps(rows, ensure_ascii=False))
    build(rows)


if __name__ == '__main__':
    main()
