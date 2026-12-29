"""Rectify licensed source details into tileable wall and shop-window materials.

Usage: python tools/azadi_textures.py PATH_TO_SOURCE_PHOTOS
Source keys, authors and licenses are listed in AZADI.md.
"""
import sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image,ImageDraw

root=Path(sys.argv[1])
out=Path('web/assets/azadi')

def rectify(key,width,coords,size):
    a=np.asarray(Image.open(root/(key+'-0.jpg')).convert('RGB'))
    x,y=size
    corners=np.array(coords,'f')*(a.shape[1]/width)
    m=cv2.getPerspectiveTransform(corners,np.float32([[0,0],[x,0],[x,y],[0,y]]))
    return Image.fromarray(cv2.warpPerspective(a,m,size))

def detail(key,width,box,size):
    x,y,u,v=box
    return rectify(key,width,[(x,y),(u,y),(u,v),(x,v)],size)

def save(name,im):
    im.save(out/(name+'.webp'),quality=94)

save('balcony',rectify('m25',816,[(341,80),(728,92),(728,333),(341,321)],(736,480)))
save('office',rectify('m21',1000,[(49,151),(251,159),(251,299),(49,299)],(672,480)))
save('metro',rectify('o5',675,[(0,218),(528,218),(528,324),(0,309)],(1280,242)))
save('metro-logo',rectify('o5',675,[(547,178),(603,149),(601,250),(544,254)],(256,256)))
save('hall',rectify('o5',675,[(79,360),(457,364),(457,543),(79,537)],(1080,472)))
save('tileglass',rectify('m21',1000,[(326,162),(453,168),(453,247),(326,244)],(512,320)))

# The lower panels are behind the actual 3D windows, not flat building fronts.
display=Image.new('RGB',(2048,2048))
for i,a in enumerate([
    detail('d98',1000,(457,100,620,305),(512,512)),
    detail('d98',1000,(161,148,488,423),(512,512)),
    detail('d114',800,(0,0,800,550),(512,512)),
    detail('d118',800,(50,12,656,548),(512,512)),
    detail('d135',1000,(445,142,714,507),(512,512)),
    detail('d135',1000,(314,194,443,543),(512,512)),
    detail('d27',750,(144,106,300,368),(512,512)),
    detail('d27',750,(378,43,614,180),(512,512)),
    detail('d133',1000,(517,362,673,561),(512,512)),
    detail('d133',1000,(229,379,399,515),(512,512)),
    detail('d23',800,(0,193,145,408),(512,512)),
    detail('d23',800,(737,198,799,435),(512,512)),
    detail('d145',1000,(65,277,236,476),(512,512)),
    detail('d145',1000,(217,272,312,434),(512,512)),
    detail('o5',675,(140,362,281,519),(512,512)),
    detail('m25',816,(380,122,517,218),(512,512)),
]):
    display.paste(a,(i%4*512,i//4*512))
save('displays',display)

def cutout(key,box,polygon,name):
    im=Image.open(root/(key+'-0.jpg')).crop(box).convert('RGBA')
    mask=Image.new('L',im.size)
    ImageDraw.Draw(mask).polygon(polygon,fill=255)
    im.putalpha(mask)
    save(name,im)

cutout('d135',(37,268,181,579),
       [(12,181),(13,142),(30,72),(53,55),(55,38),(53,20),(64,8),(80,9),(96,21),
        (96,46),(90,54),(120,72),(135,154),(128,179),(111,144),(114,213),(108,278),
        (120,299),(98,308),(85,287),(77,225),(65,179),(64,222),(83,263),(65,276),(44,248),
        (30,175),(35,143),(33,130),(23,159),(23,183)],'shopper')
