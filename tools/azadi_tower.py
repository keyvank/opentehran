"""Build the Azadi arch, ribbed shells and muqarnas for Three.js.

Axes are east, up, south; metres. Generate real, recessed tile coffers,
then ray-trace a static afternoon light field on the mesh and paving.
Requires numpy, embreex, Pillow. No DCC application or runtime ray tracer.
"""
import math
import struct
from pathlib import Path

import numpy as np
from embreex.mesh_construction import TriangleMesh
from embreex.rtcore_scene import EmbreeScene
from PIL import Image, ImageFilter

OUT = Path('web/assets/azadi')
SUN = np.array([-.83, .67, -.55], dtype='f')
SUN /= np.linalg.norm(SUN)
ATLAS = ['stone', 'strips', 'mosaic', 'faience', 'glass']
parts = {k: [] for k in ATLAS}


def patch(key, corners, hint, uv=None, tint=1.):
    """Quad with a hint pointing towards the air side of the surface."""
    if uv is None:
        u, v = math.dist(corners[0], corners[1])/3.6, math.dist(corners[1], corners[2])/3.6
        uv = [(0, 0), (u, 0), (u, v), (0, v)]
    parts[key].append((corners, hint, uv, tint))


def strip(key, fn, heights, count, hint, repeats, tint=1.):
    last = None
    for y in heights:
        row = [fn(j/count, y) for j in range(count+1)]
        if last:
            for j in range(count):
                uv = [(u/count*repeats[0], h*repeats[1]) for u, h in
                      [(j,lo), (j+1,lo), (j+1,y), (j,y)]]
                patch(key, [last[j],last[j+1],row[j+1],row[j]],hint,uv,tint)
        last,lo = row,y


def blend(a,b,t):
    return tuple(x+(y-x)*t for x,y in zip(a,b))


def vault(u,v):
    """Cross-vault: pointed on its two faces, becoming round at midspan."""
    t,s=abs(u),abs(v)
    low=20.85-10.45*(1-math.cos(t*math.pi/2))
    high=31.2-11*t-9.8*t*t
    y=low+(high-low)*s**2.15
    z=(5.72+.65*s**2)*math.sin(u*math.pi/2)+1.55*u**3
    return (v*(7.04+.9*t), y, z)


def vault_edge(y):
    if y<10.4:
        return (7.94+.28*(1-y/10.4),y,7.92+1.92*(1-y/10.4))
    t=(math.sqrt(121+39.2*max(0,31.2-y))-11)/19.6
    x,_,z=vault(t,1)
    return (x,y,z)


def coffers():
    # Staggered diamond centres; the partial diamonds at the springing
    # lines die into the transverse portal. Four stone reveals per recess.
    nu,nv=10,11
    for i in range(-nu,nu+1):
        for j in range(-nv,nv+1):
            if (i+j)%2:continue
            coords=[(i-1,j),(i,j-1),(i+1,j),(i,j+1)]
            ring=[vault(x/nu,y/nv) for x,y in coords if abs(x)<=nu and abs(y)<=nv]
            if len(ring)<3:continue
            hint=(.5*j/nv,-1+abs(i/nu)*.9,-i/nu)
            if len(ring)==3:
                # Insert boundary point in cyclic order rather than folding
                # the last triangle in on itself.
                p=vault(i/nu,j/nv)
                ring=[vault(x/nu,y/nv) if abs(x)<=nu and abs(y)<=nv else p for x,y in coords]
                patch('stone',ring,hint)
                continue
            ring=np.array(ring)
            center=ring.mean(axis=0)
            n=np.cross(ring[2]-ring[0],ring[3]-ring[1])
            n=n/np.linalg.norm(n)*np.sign(n@hint)
            lip=center+.846*(ring-center)
            inset=center+.826*(ring-center)-n*.242
            for k in range(4):
                a,b=k,(k+1)%4
                patch('stone',[ring[a],ring[b],lip[b],lip[a]],hint)
                patch('stone',[lip[a],lip[b],inset[b],inset[a]],center-lip[a],tint=.87)
            patch('mosaic',inset,hint,[(0,0),(1,0),(1,1),(0,1)],1.15)


def door(y):
    if y<5.4:return 3.24-.033*y
    t=(9.4-y)/4
    return 3.062*math.sin(math.pi*.5*max(0,t)**1.17)


def side_inner(u,y):
    """Springline of the vault over each smaller pedestrian passage."""
    x=door(y)+(7.94+.28*(1-y/10.4)-door(y))*u
    z=7.27+.65*(x/7.94)**2+(1-y/10.4)*(4.83-3.0*u)
    return (x,y,z)


def edges(y):
    # The four feet are thin swept fins, not solid triangular blocks.
    down=max(0,1-y/26)
    a=(8.52+.22*down,y,5.51+4.88*max(0,1-y/31)**1.17)
    flare=max(0,1-y/22.7)
    b=(5.98+11.95*flare**1.17,y,8.74+21.48*flare**1.15)
    c=(6.1+9.2*flare**1.06,y,9.25+22.92*flare**1.04)
    d=(3.63,y,10.64+3.4*down**1.72)
    return a,b,c,d


def quarter(sx,sz):
    def mirror(p):
        return sx*p[0],p[1],sz*p[2]
    sign=lambda x,y,z: (sx*x,y,sz*z)
    cuts=list(np.linspace(0,10.4,15))+list(np.linspace(10.4,31.2,38))[1:]+list(np.arange(32,45))
    portal=list(np.linspace(0,5.4,7))+list(np.linspace(5.4,9.4,14))[1:]
    reveal=portal+[9.8,10.4]
    strip('stone',lambda u,y:mirror(side_inner(u,y)),reveal,9,sign(0,-.16,-1),(1.8,.26))
    def outer_edge(u,y):
        inner=side_inner(0,min(y,10.4))
        p=(door(y),y,inner[2]+(2.2 if y<10 else 2.2+.034*(y-10)))
        return blend(p,edges(y)[3],u)
    strip('stone',lambda u,y:mirror(outer_edge(u,y)),sorted(set(cuts[:-1]+portal)),5,sign(0,0,1),(.98,.24))
    strip('stone',lambda u,y:mirror(blend(side_inner(0,y),outer_edge(0,y),u)),portal,3,sign(-1,-.38,0),(.62,.27),.94)
    def front(u,y):
        return mirror(blend(vault_edge(y),edges(y)[0],u))
    front_cuts=[*cuts[:15],*[vault(k/10,1)[1] for k in range(9,-1,-1)],*range(32,45)]
    strip('stone',front,front_cuts,6,sign(1,0,-.3),(1.17,.23))
    for side in [0,2]:
        # Raking courses of facing stones; the turquoise channels sit
        # below the stone surface and taper as they rise.
        n=7 if side==0 else 5
        normal=sign(1,.21,-.35) if side==0 else sign(-.72,.4,.7)
        def surface(t,y,depth=0.):
            a,b=edges(y)[side:side+2]
            off=(t if side==0 else 1-t)
            cut=y-min(1.0,max(0.,(y-38)/6))*off*1.65
            x,_,z=blend(a,b,t)
            return (sx*(x-depth*(1 if side==0 else -.8)),cut,
                    sz*(z-depth*(-.38 if side==0 else .63)))
        for j in range(n):
            left=(j+(.032 if j else 0))/n
            right=(j+1-(.032 if j+1<n else 0))/n
            strip('strips',lambda u,y:surface(left+u*(right-left),y),
                  cuts,2,normal,(1,1/8),1-.013*(j%3))
            if j:
                l=(j-.032)/n
                strip('faience',lambda u,y:surface(l+u*(left-l),y,.052),
                      cuts,1,normal,(.38,.67),.87)
                for k,lim in enumerate([l,left]):
                    strip('stone',lambda u,y:surface(lim,y,.052*u),cuts,1,
                          sign(-1 if k else 1,0,-1 if k else 1),(.1,.45),.52)
                # Arrow slit above each inlaid band.
                points=[(j/n,42.6),((j-.135)/n,42),((j-.135)/n,39.65),
                        ((j+.135)/n,39.65),((j+.135)/n,42)]
                p=[surface(t,y,-.021) for t,y in points]
                patch('glass',p[1:],normal,tint=.62)
                patch('glass',[p[0],p[1],p[4],p[0]],normal,tint=.5)
    strip('stone',lambda u,y:mirror(blend(edges(y)[1],edges(y)[2],u)),
          [y for y in cuts if y<=42]+[42.35],2,sign(1,.8,1),(1.1,.25))
    # Raised spines at the observation gallery and depressed roof.
    for k in (0,3):
        a=edges(44)[k]
        x,y,z=mirror(a)
        for e in [-1,1]:
            patch('stone',[(x+e*.17,43,z-.24),(x+e*.17,44.38,z-.24),
                           (x+e*.17,44.38,z+.24),(x+e*.17,43,z+.24)],(e,0,0))
        for e in [-1,1]:
            patch('stone',[(x-.17,43,z+e*.24),(x-.17,44.38,z+e*.24),
                           (x+.17,44.38,z+e*.24),(x+.17,43,z+e*.24)],(0,0,e))


def windows():
    for axis,n,width in [(0,9,9.15),(2,5,5.6)]:
        for sign in [-1,1]:
            for j in range(n):
                center=(j-(n-1)/2)*width/n
                def point(u,y,depth):
                    w=center+u
                    if axis==0:return (sign*(7.04+abs(w)*1.48/5.51+depth),y+abs(w)*.084,w)
                    return (w,y+abs(w)*.104,sign*(9.47+.034*(y-10)+abs(w)*(.0-.034*(y-10)+1.17)/3.63+depth))
                hint=(sign,0,0) if axis==0 else (0,0,sign)
                for y0,y1,mat in [(39,39.92,'glass'),(40.27,42.18,'faience')]:
                    corners=[(-.425,y0),(.425,y0),(.425,y1),(0,y1+.38),(-.425,y1)]
                    p=[point(u,y,.035)for u,y in corners]
                    patch(mat,[p[0],p[1],p[2],p[4]],hint,[(0,0),(1,0),(1,1),(0,1)])
                    patch(mat,[p[4],p[2],p[3],p[3]],hint,[(0,0),(1,0),(.5,.2),(.5,.2)])
                    for k in range(5):
                        l=(k+1)%5
                        a=point(*corners[k],.2)
                        b=point(*corners[l],.2)
                        patch('stone',[p[k],p[l],b,a],np.subtract(point(0,y0+.3,.1),a),tint=.78)
                        patch('stone',[a,b,point(*corners[l],-.02),point(*corners[k],-.02)],hint,tint=.87)


def bake():
    layers=[]
    all_faces=[]
    for key in ATLAS:
        points,directions,uv,tint=zip(*parts[key])
        p=np.array(points,dtype='f')
        normals=np.cross(p[:,2]-p[:,0],p[:,3]-p[:,1])
        normals/=np.maximum(np.linalg.norm(normals,axis=1,keepdims=True),1e-8)
        normals[np.sum(normals*directions,axis=1)<0]*=-1
        layers.append((p.reshape(-1,3),normals.repeat(4,0),np.array(uv).reshape(-1,2),np.repeat(tint,4)))
        all_faces.append(p[:,[0,1,2,0,2,3],:].reshape(-1,3,3))
    sc=EmbreeScene()
    triangles=np.concatenate(all_faces)
    TriangleMesh(sc,triangles)
    def rays(origins,vec):
        return sc.run(origins,np.broadcast_to(vec,origins.shape).copy())==-1
    rng=np.random.default_rng(1287)
    directions=rng.normal(size=(144,3)).astype('f')
    directions/=np.linalg.norm(directions,axis=1,keepdims=True)
    with open(OUT/'tower.bin','wb') as out:
        for p,n,uv,tint in layers:
            # Bias samples into their own face to avoid shadow acne on joints.
            centers=p.reshape(-1,4,3).mean(1).repeat(4,0)
            orig=p*.944+centers*.056+n*.015
            light=np.zeros((len(p),3))
            for d in directions:
                albedo=[.29,.245,.21] if d[1]<0 else [.39,.48,.65]
                weight=rays(orig,d)*np.maximum(0,(n*d).sum(axis=1))
                light+=weight[:,None]*albedo
            light=light*(3.52/len(directions))+.045
            cosine=np.maximum(0,(n*SUN).sum(axis=1))
            sun=sum(rays(orig,SUN+rng.normal(0,.014,3).astype('f')).astype(float) for i in range(12))/12
            light+=(sun*cosine)[:,None]*[1.18,1.05,.86]
            if key=='mosaic':
                light*=np.array([.78,1.05,1.22])
            light*=tint[:,None]*(1-.2*np.exp(-np.maximum(p[:,1:2],0)*1.2))
            light=np.sqrt(light)*145
            out.write(struct.pack('<I',len(p)))
            coords=np.concatenate([p*700,uv*680],axis=1)
            out.write(np.rint(coords).astype('<i2').tobytes())
            out.write(light.clip(0,255).astype('u1').tobytes())
    # Orthographic ground light field, independent of chase-camera shadows.
    ground=np.mgrid[0:1280,0:1280].astype('f')*.1-64
    origins=np.stack([ground[1],np.zeros_like(ground[1])+.04,ground[0]],axis=-1).reshape(-1,3)
    shade=np.zeros(len(origins))
    for d in directions[:64]:
        d[1]=abs(d[1])
        shade+=(~rays(origins,d))*d[1]/32
    occlusion=np.minimum(shade*1.2,.9)
    light=np.zeros_like(shade)
    for i in range(12):
        light+=rays(origins,SUN+rng.normal(0,.012,3).astype('f'))/12
    mask=np.stack([1-occlusion,light,np.ones_like(light)],axis=1).reshape(1280,1280,3)
    Image.fromarray((mask*255).astype('u1')).filter(ImageFilter.GaussianBlur(1.1)).save(
        OUT/'shadow.webp',lossless=True)


if __name__=='__main__':
    coffers()
    for x in [-1,1]:
        for z in [-1,1]:quarter(x,z)
    windows()
    bake()
