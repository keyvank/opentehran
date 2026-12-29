"""Rebuild deterministic broadleaf and cypress foliage cutouts using Pillow."""
from PIL import Image,ImageDraw
from math import sin,cos,pi,sqrt
import random as r
r.seed(627)
for kind in ['plane','cypress']:
    im=Image.new('RGBA',(768,1024))
    d=ImageDraw.Draw(im)
    crowns=[]
    def branch(x,y,angle,length,level):
        x1=x+length*sin(angle)
        y1=y-length*cos(angle)
        w=1.5**level
        d.line((x,y,x1,y1),(56,48,37),int(w*1.6)+1)
        d.line((x-w*.5,y,x1-w*.4,y1),(99,89,72),int(.3*w)+1)
        if level>0:
            for i in [-1,1]:
                branch(x1,y1,angle*.76+i*r.uniform(.22,1),length*r.uniform(.59,.87),level-1)
        else:
            crowns.append((x1,y1,r.uniform(18,67)))
    def cluster(x,y,w):
        brightness=r.uniform(.48,1.3)*(1.32-y/1140)
        for i in range(310):
            a=r.random()*pi*2;rad=sqrt(r.random())*w
            u=x+rad*cos(a);v=y+rad*sin(a)
            lum=r.uniform(.5,1.7)*brightness*(1-(v-y)/w*.52)
            if kind=='plane': col=(int(100*lum),int(120*lum),int(51*lum))
            else: col=(int(68*lum),int(92*lum),int(56*lum))
            size=r.uniform(1,6)
            d.ellipse((u-size,v-size,u+size,v+size*1.35),col)
    if kind=='plane':
        branch(384,1025,.024,234,7)
        branch(384,1025,-.05,208,7)
        for i in range(200):
            a=r.random()*pi*2;rad=sqrt(r.random())*284
            crowns.append((390+rad*cos(a),415+rad*sin(a)*1.13,r.uniform(33,71)))
    else:
        d.line((384,1025,384,38),(53,44,31),26)
        for i in range(340):
            y=r.uniform(55,906);w=sin((y-55)/1050*pi)**.66*107
            crowns.append((384+r.uniform(-w,w),y,r.uniform(14,32)))
    for x,y,w in sorted(crowns,key=lambda p:-p[1]+r.uniform(-100,100)):
        if w<x<768-w and w<y<930-w:cluster(x,y,w)
    im.resize((480,640),Image.Resampling.LANCZOS).save(f'web/assets/{kind}.webp',quality=90)
