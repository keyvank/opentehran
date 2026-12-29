"""Prepare Azadi material maps and garden beds. See AZADI.md for sources.

python tools/azadi_assets.py /path/to/sources /path/to/tehran.cache
"""
import json
import pickle
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw
from shapely import LineString, Point, box, polygonize, unary_union
from shapely.affinity import scale

OUT = Path('web/assets/azadi')
SRC = Path(sys.argv[1])
rng = np.random.default_rng(411)


def image(name):
    return np.asarray(Image.open(SRC / (name+'.jpg')).convert('RGB'))


def noise(h, w, rows, columns):
    # Periodic multiscale wear, without seams at texture wraps.
    x=np.arange(w,dtype='f')/w*columns
    y=np.arange(h,dtype='f')/h*rows
    return cv2.remap(rng.normal(size=(rows,columns)).astype('f'),*np.meshgrid(x,y),
                     cv2.INTER_CUBIC,borderMode=cv2.BORDER_WRAP)


def save(name,array,q=92):
    Image.fromarray(array.clip(0,255).astype('uint8')).save(OUT/(name+'.webp'),quality=q)


def cladding():
    # Rectify one of the mosaic panels from ZarlokX's underside photograph.
    sample=image('t127-0')[1850:3060,2800:4110]
    crop=np.float32([[232,119],[357,148],[453,277],[304,234]])*[1310/750,1210/570]
    warp=cv2.getPerspectiveTransform(crop.astype('f'),np.float32([[0,0],[255,0],[255,255],[0,255]]))
    mosaic=cv2.warpPerspective(sample,warp,(256,256))
    mosaic=cv2.resize(mosaic[16:235,5:218],(256,256))
    save('mosaic',mosaic.astype('f')*[1.32,1.32,1.3]+14)
    # Offset, taper and weather the joints between the facing slabs.
    for tall in [False,True]:
        h,w=(2048,768) if tall else (1024,1024)
        texture=np.zeros((h,w),np.float32)
        for rows,cols,amplitude in [(3,6,3),(4,95,2),(27,122,1.6),(72,76,3),(450,381,5),(h,w,12)]:
            texture+=noise(h,w,rows,cols)*amplitude
        texture+=rng.choice([0,-55],(h,w),p=[.995,.005])
        a=Image.new('L',(w,h),128)
        draw=ImageDraw.Draw(a)
        lanes=3 if tall else 5
        rows=10 if tall else 5
        def corner(i,j):
            low=j%2==1 and i%2==1
            return (int((i+.11*(low-.5))*w/lanes),int((j+.2*(i%2))*h/rows))
        for y in range(-1,rows+1):
            for x in range(-1,lanes+1):
                draw.polygon([corner(x,y),corner(x+1,y),corner(x+1,y+1),corner(x,y+1)],
                             fill=int(rng.normal(128,3.3)),outline=46)
        joints=np.array(a).astype('f')-128
        texture+=joints+.51*cv2.GaussianBlur(np.minimum(joints,0),(11,11),2)
        if tall:
            texture-=np.exp(-np.minimum(np.arange(w),np.arange(w)[::-1])/14)*37
        save('strips' if tall else 'stone',np.array([219,215,208])+texture[:,:,None])
    faience=np.array([19,151,166])+rng.normal(size=(256,256,1))*12
    for i in range(8):
        for j in range(8):
            faience[i*32:(i+1)*32,j*32:(j+1)*32]+=rng.normal(0,11)
    faience[::32]*=.75
    faience[:,::32]*=.75
    save('faience',faience)
    base=image('concrete_pavement_02-diff').astype('f')
    base=(base-[134,123,111])*1.15+[181,173,161]
    base+=noise(2048,2048,22,22)[:,:,None]*5
    for j in range(6):
        base[round(j*2048/6):round(j*2048/6)+3]*=.68
        base[:,round(j*2048/6):round(j*2048/6)+3]*=.68
    save('paving',base,89)
    save('normal',cv2.resize(image('concrete_pavement_02-nor_gl'),(1024,1024),interpolation=cv2.INTER_AREA))
    # Isolate a cedar in the square, removing sky and distant buildings.
    tree=cv2.resize(image('t30-0'),(2160,2700))[262*3:471*3,20*3:398*3].astype('f')
    r,g,b=tree.transpose(2,0,1)
    alpha=np.clip((158-g)*.04,0,1)*np.clip((g-r+10)*.096,0,1)
    alpha*=np.clip((g-b+8)*.11,0,1)
    alpha*=np.clip((148-r)*.08,0,1)
    mask=Image.new('L',(1134,627))
    pts=[(21,381),(37,307),(201,262),(299,273),(358,362),(397,396),(352,448),(232,435),
         (215,466),(187,470),(197,423),(115,440),(56,428)]
    ImageDraw.Draw(mask).polygon([((x-20)*3,(y-262)*3)for x,y in pts],fill=1)
    alpha*=np.array(mask)
    tree=tree*[1.35,1.45,.99]+[9,11,5]
    save('cedar',np.dstack([tree,alpha*255]))


def visitors():
    # Rectified photographic cutouts at human scale. Sparse, far-field
    # impostors only; these fade away at conversational distance.
    def person(im,name,outline,brightness):
        mask=Image.new('L',(im.shape[1],im.shape[0]))
        ImageDraw.Draw(mask).polygon(outline,fill=255)
        x,y,w,h=cv2.boundingRect(np.array(mask))
        dst=np.dstack([im.astype('f')*brightness,np.array(mask)])
        save(name,dst[y:y+h,x:x+w])
    people=image('t7-0')[3550:3810,3830:4180]
    person(people,'visitors',[(26,149),(54,77),(62,73),(55,66),(57,46),(71,46),(74,70),(86,85),(99,120),(123,104),(130,90),(143,78),(143,52),(159,51),(161,77),(173,96),(161,185),(164,208),(157,222),(145,222),(131,169),(133,142),(142,137),(141,185),(149,199),(153,180),(157,138),(130,114),(108,138),(88,136),(86,151),(94,190),(93,218),(68,218),(56,170),(50,114),(31,153)],3.5)
    person(people,'friends',[(179,118),(197,77),(195,60),(203,52),(217,54),(216,75),(235,87),(245,77),(242,66),(262,60),(264,79),(273,105),(283,168),(301,207),(267,217),(280,168),(269,142),(260,200),(255,238),(236,238),(229,192),(223,232),(202,231),(190,183),(193,128)],3.2)
    solo=image('t125-0')[3360:3890,614:900]
    person(solo,'visitor',[(151,86),(154,65),(162,51),(175,46),(190,50),(193,63),(181,88),(207,108),(219,149),(211,155),(199,242),(183,284),(179,326),(164,380),(165,390),(143,392),(146,354),(150,314),(153,258),(130,313),(129,358),(134,383),(129,402),(106,406),(112,373),(105,328),(116,271),(107,227),(113,181),(105,142),(115,107)],1.)


def gardens(cache):
    lines=[]
    with open(cache,'rb') as f:
        while True:
            try:tags,p,_=pickle.load(f)
            except EOFError:break
            if len(p)<2 or tags.get('highway')!='footway':continue
            x,y=p[0][0]+5606,p[0][1]-29
            if -280<x<165 and -114<y<114:
                lines.append(LineString([(round(i+5606,1),round(j-29,1)) for i,j in p]))
    boundary=scale(Point(-46,1).buffer(1,64),190,94)
    beds=[]
    excluded=unary_union([box(-245,-9,153,10),box(-22,-36,22,36),
                          box(-3,-96,4,96),box(-65,-14,19,17),box(-34,-29,32,28)])
    for p in polygonize(list(unary_union(lines).geoms)).geoms:
        if p.area<65:continue
        result=p.intersection(boundary).difference(excluded).buffer(-2.2).buffer(1.05,quad_segs=3)
        for q in getattr(result,'geoms',[result]):
            if q.area<24:continue
            beds.append([[round(x,2),round(y,2)] for x,y in list(q.exterior.coords)[:-1]])
    (OUT/'lawns.json').write_text(json.dumps(beds,separators=(',',':')))


cladding()
visitors()
gardens(sys.argv[2])
