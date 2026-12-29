"""Rectify licensed university sign details. Run from repo root with Pillow.

Only the small finished WebPs are needed at runtime. See the adjacent credits.
"""
from io import BytesIO
from pathlib import Path
from urllib.request import Request, urlopen

from PIL import Image, ImageFilter, ImageOps

out = Path('web/assets/universities')
out.mkdir(exist_ok=True)


def source(path, size=None):
    name = path.split('/')[-1]
    url = f'https://thumb.wikimedia.org/wikipedia/commons/thumb/{path}/960px-{name}'
    req = Request(url, headers={'User-Agent': 'OpenTehran/1.0 (architectural research, local 3D city)'})
    with urlopen(req, timeout=40) as response:
        im = Image.open(BytesIO(response.read())).convert('RGB')
    return im.resize(size, Image.Resampling.LANCZOS) if size else im


def save(name, img):
    img.save(out / (name + '.webp'), quality=95, method=6)


def rect(img, size, quad):
    return img.transform(size, Image.Transform.QUAD, quad, Image.Resampling.BICUBIC)


# The sign in the older Azadi street photograph has hand-lettered curves.
sign = source('7/7e/Sharif_univ.JPG', (960, 720))
sign = rect(sign, (1280, 256), (121, 251, 121, 371, 795, 356, 795, 229))
save('sharif', sign.filter(ImageFilter.UnsharpMask(2, 114, 5)))

seal = source('4/42/Sharif-University-of-Technology.jpg', (640, 640))
white = Image.new('RGBA', seal.size, '#fdfbf1')
white.putalpha(seal.getchannel('R').point(lambda c: (c-38)*1.44))
save('sharif-seal', white)

sbu = source('1/1e/Sbu-logo.jpg', (640, 640)).crop((35, 38, 604, 601))
ink = Image.new('RGBA', sbu.size, '#281e1c')
ink.putalpha(ImageOps.invert(sbu.getchannel('R')).point(lambda c: (c-54)*1.62))
save('beheshti', ink)

aut = source('b/b8/AUT2.JPG', (960, 720))
aut = rect(aut, (256, 512), (703, 244, 708, 466, 839, 467, 824, 218))
bronze = Image.new('RGBA', aut.size, '#624325')
bronze.putalpha(aut.convert('L').filter(ImageFilter.MedianFilter(3)).point(lambda c: (72-c)*9))
save('amirkabir', bronze)

ut = source('9/91/Central_Library_of_the_University_of_Tehran.jpg', (694, 860))
save('library', rect(ut, (256, 256), (286, 338, 286, 466, 419, 467, 419, 343)))
save('clock', rect(ut, (192, 256), (289, 162, 289, 263, 350, 263, 350, 165)))
