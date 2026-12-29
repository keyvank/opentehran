"""Prepare branch sprays. Argument: ez-tree 1.1.0 package/src/lib/assets."""
from pathlib import Path
import random
import sys

from PIL import Image, ImageEnhance

src = Path(sys.argv[1])
dest = Path('web/assets/azadi')
rng = random.Random(2324)
for name in ['oak','ash','pine']:
    leaves = Image.open(src/'leaves'/(name+'_color.png')).convert('RGBA')
    # Each texture represents one terminal shoot with overlapping leaflets.
    # Rotate about the twig base so the painted stems meet the branch tip.
    cluster = Image.new('RGBA',(768,768))
    for angle, size in [(-52,420),(48,397),(6,588),(-23,505),(28,478),(3,446)]:
        sprig = leaves.resize((size,size),Image.Resampling.LANCZOS)
        sprig = ImageEnhance.Brightness(sprig).enhance(rng.uniform(.78,1.14))
        canvas = Image.new('RGBA',cluster.size)
        canvas.paste(sprig,(384-size//2,692-size))
        cluster.alpha_composite(canvas.rotate(angle,center=(384,691),resample=Image.Resampling.BICUBIC))
    cluster.crop((0,48,768,704)).resize((512,512),Image.Resampling.LANCZOS).save(
        dest/(name+'-spray.webp'),quality=92)
for key in ['color','normal']:
    Image.open(src/'bark'/('oak_'+key+'_1k.jpg')).resize((512,512)).save(dest/('bark-'+key+'.webp'),quality=91)
