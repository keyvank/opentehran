"""Repaint the local Reallusion pedestrian atlases. Run with Python 3 + Pillow.

Head coordinates are in pixels of the individual 256 px maps (origin top left).
For attribution, UV conventions and row selection see docs/destinations/faces.md.
"""
import math
import random
from dataclasses import dataclass
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

ASSETS = Path(__file__).resolve().parents[1] / 'web/assets/azadi'
S = 4  # Paint fine detail above the atlas resolution, then antialias once.
BRUSH = Image.radial_gradient('L').point(lambda v: 255 * (1-v/255)**2)


@dataclass(frozen=True)
class Look:
    cheek: str
    hair: str
    iris: str
    brow: float      # thickness
    arch: float      # lift at the outer third
    aperture: float
    smile: float     # lift at the corners of the mouth
    age: float = 0   # strength of fine lines
    beard: str = ''
    frames: str = ''
    lips: str = ''
    freckles: bool = False
    part: int = 0   # side of the part or loose lock


MEN = [
    Look('cd9974', 'ink', '66432a', 5.2, 2, 1, 2.8, .2, 'shadow', part=-1),
    Look('a66f4c', 'ebony', '543527', 4, 3.5, .99, 3, frames='black'),
    Look('d6a57d', 'ebony', '774b29', 5.7, 3, .92, .4, .45, 'boxed', part=1),
    Look('dfb593', 'silver', '807047', 4.7, 1, .9, 3.2, .95, 'short', 'wire'),
    Look('bf8966', 'coffee', '4b2d21', 5, 4.4, .94, 1.3, .65, 'moustache'),
    Look('e6bca3', 'walnut', '837042', 3.9, 2, 1.03, 3.4, freckles=True, part=-1),
    Look('b97d58', 'ink', '67402c', 4.5, 1.3, 1.05, 2.5, .25, 'goatee'),
    Look('d09d81', 'slate', '68402a', 5.1, 2.8, .88, 1, .88, 'pepper'),
]
WOMEN = [
    Look('d5a07b', 'ebony', '704128', 4.4, 2.2, .95, 1.6, .2, lips='a24e45', part=1),
    Look('e3bda1', 'chestnut', '816834', 3.6, 3.6, .9, 3.5, lips='b36f66', freckles=True, part=-1),
    Look('a77150', 'ink', '563326', 4, 4.5, 1, .7, frames='plum', lips='813636'),
    Look('c59578', 'silver', '684833', 4.4, 1.2, .78, 3.2, .98, lips='a46653'),
    Look('b9825c', 'coffee', '623924', 5.2, 3.5, .97, 2.7, .27, lips='9b4942', part=-1),
    Look('dfb999', 'slate', '72723e', 3.2, 3.2, .85, 1.5, .68, frames='wire', lips='a5554e'),
    Look('dfaf93', 'ink', '61402a', 3.6, 5, 1.01, .5, lips='933444'),
    Look('cb9974', 'walnut', '774a30', 4.7, 1.6, .85, 3.9, .45, lips='ac6958', part=1),
]

# Shadow, midtone and reflected light. These are final sRGB values, including
# the highlights on the hair cards; no additional dark hair tint in the shader.
HAIR = {
    'ink':      ('0e0b0d', '242126', '59565a'),
    'ebony':    ('120e10', '292122', '63534e'),
    'coffee':   ('170f10', '352520', '795747'),
    'walnut':   ('1c1312', '47332a', '9c795c'),
    'chestnut': ('231517', '59342a', 'ad7755'),
    'slate':    ('181619', '444041', '9d9891'),
    'silver':   ('292426', '736c69', 'd4cfca'),
}


def rgb(color):
    return tuple(bytes.fromhex(color)) if isinstance(color, str) else color


def mix(a, b, t):
    return tuple(round(x + t * (y - x)) for x, y in zip(rgb(a), rgb(b)))


def pixels(points):
    return [(round(x * S), round(y * S)) for x, y in points]


def arc(a, b, c):
    return [tuple((1-t)**2*x + 2*t*(1-t)*y + t*t*z for x, y, z in zip(a, b, c))
            for t in (i / 18 for i in range(19))]


def grain(rng, size, amplitude):
    return Image.frombytes('L', size, rng.randbytes(math.prod(size))).point(
        lambda x: 128 + (x - 128) * amplitude / 128)


def grade(image, source, target):
    # Keep the source shading and warm/cool variation, anchoring each channel
    # at a sampled mid-cheek or hand value. Leave headroom for speculars.
    curves = []
    for a, b in zip(source, rgb(target)):
        curves.extend(round(b * (x / a)**1.12) for x in range(256))
    return image.point(curves)


def hair_cards(hair, look, female, rng):
    ramps = [rgb(c) for c in HAIR[look.hair]]
    base = hair.convert('L').point(lambda x: x * (1.84 if female else 1.17))
    light = base.filter(ImageFilter.UnsharpMask(1.3, 145, 1))
    # The card UVs run along the grain. Add finer overlapping locks, including
    # stray grey strands; changing the phase breaks up the repeated highlights.
    draw = ImageDraw.Draw(light)
    for _ in range(370):
        x, y = rng.randrange(256), rng.randrange(-128, 256)
        tone = 231 if rng.random() < .08 + look.age**3 * .32 else rng.randrange(10, 124)
        points = arc((x, y), (x + rng.uniform(-12, 12), y + 85), (x + rng.uniform(-6, 6), y + 178))
        draw.line(points, fill=tone)
    light = Image.blend(base, light, .28)
    return ImageOps.colorize(light, ramps[0], ramps[2], ramps[1], midpoint=84, whitepoint=205)


class Portrait:
    def __init__(self, source, look, female, rng):
        self.look, self.female, self.rng = look, female, rng
        self.skin = rgb(look.cheek)
        self.root, self.mid, self.tip = map(rgb, HAIR[look.hair])
        self.cx, self.eye_y, self.mouth_y = (103.8, 103, 154) if female else (129.4, 81.1, 124)
        self.gaze = rng.uniform(-.72, .72)
        self.tilt = rng.uniform(-1.25, .6)
        self.spacing = rng.uniform(-1.0, .75)
        base = (205, 168, 143) if female else (228, 187, 160)
        face = grade(source, base, self.skin).filter(ImageFilter.UnsharpMask(1.65, 72, 3))
        self.im = face.resize((256*S, 256*S), Image.Resampling.BICUBIC)

    def paint(self, path, color, strength, width=0, blur=0):
        """A soft filled shape or brush stroke. Keep the blur local."""
        p = pixels(path)
        xs, ys = zip(*p)
        pad = math.ceil((width + 3*blur)*S) + 1
        x, y = min(xs)-pad, min(ys)-pad
        mask = Image.new('L', (max(xs)-x+pad, max(ys)-y+pad))
        draw = ImageDraw.Draw(mask)
        pts = [(u-x, v-y) for u, v in p]
        if width:
            draw.line(pts, fill=strength, width=round(width*S), joint='curve')
        else:
            draw.polygon(pts, fill=strength)
        if blur:
            mask = mask.filter(ImageFilter.GaussianBlur(blur*S))
        self.im.paste(rgb(color), (x, y, x+mask.width, y+mask.height), mask)

    def dab(self, x, y, w, h, color, strength):
        mask = BRUSH.resize((round(2*w*S), round(2*h*S))).point(lambda v: strength*v/255)
        x, y = round((x-w)*S), round((y-h)*S)
        self.im.paste(rgb(color), (x, y, x+mask.width, y+mask.height), mask)

    def scalp(self):
        # The male back-of-head island folds both sides onto the same UVs.
        # Paint it and the temple hairline so a close crop works without cards.
        x, rng, part = self.cx, self.rng, self.look.part
        locks = random.Random(self.look.cheek)
        if self.female:
            path = [(10, 15), (201, 15), (182, 101), (164, 87), (150, 66),
                    (125, 50), (100, 46), (74, 52), (49, 74), (31, 98)]
            self.paint(path, self.mid, 178, blur=4)
            for side in (-1, 1):
                for _ in range(65):
                    start = rng.uniform(0, 62)
                    y = 42 + .011 * start*start + rng.uniform(-4, 6)
                    a = x + side*start
                    p = arc((a, y), (a+side*7, y-15), (a+side*16, y-25))
                    self.paint(p, rng.choice((self.root, self.tip)), 104, .5, .24)
            if part:
                # The swept fringe on the cards ends at the forehead. Blend a
                # few fine, escaped strands into the underlying skin texture.
                for _ in range(13):
                    offset = locks.uniform(-2.5, 2.5)
                    start = (x+part*(12+offset), 44)
                    bend = (x+part*(29+offset), 59+locks.uniform(0, 9))
                    end = (x+part*(45+offset), locks.uniform(73, 91))
                    self.paint(arc(start, bend, end), self.mid, locks.randrange(47, 150), .5, .32)
            return
        hair = Image.new('RGB', self.im.size, self.mid)
        draw = ImageDraw.Draw(hair, 'RGBA')
        # Slope the grain away from the crown. The back is rotated in UV space.
        for _ in range(47000):
            u, v = rng.uniform(0, 256), rng.uniform(0, 211)
            if v > 100:
                v += 46
                dx, dy = (1, rng.uniform(-.6, .6)) if 100 < u < 218 else (0, 1)
            else:
                dx, dy = .017*(u-x) + rng.uniform(-.85, .85), 1
            length = rng.uniform(.8, 3.4)
            color = self.tip if rng.random() < .29 else self.root
            draw.line(pixels([(u, v), (u+dx*length, v+dy*length)]),
                      fill=(*color, rng.randrange(55, 174)), width=rng.choice((1, 2, 3)))
        mask = Image.new('L', self.im.size)
        peak = 41 - self.look.age*12 + rng.uniform(-4, 4)
        if part:
            for _ in range(145):
                v = locks.uniform(5, peak+8)
                path = arc((x+part*33, v-4), (x-part*13, v-19), (x-part*56, v+10))
                color = locks.choice((self.root, self.root, self.tip))
                draw.line(pixels(path), fill=(*color, locks.randrange(56, 123)), width=2)
            draw.line(pixels([(x+part*27, 8), (x+part*33, peak-4)]),
                      fill=(*self.skin, 88), width=S)
        draw = ImageDraw.Draw(mask)
        edge = [(0, peak), (21, peak-2), (36, peak-4-self.look.age*7), (53, 49), (55, 60),
                (63, 66), (66, 94), (73, 99), (80, 78), (91, 73), (80, 0)]
        draw.polygon(pixels([(x+s*u, v+part*s*u*.07) for s, points in ((1, edge), (-1, edge[::-1]))
                             for u, v in points]), fill=255)
        draw.polygon(pixels([(118, 204), (144, 186), (188, 176), (209, 185),
                             (211, 223), (194, 242), (177, 241), (143, 240)]), fill=255)
        # Fade onto the two small nape sections at the outer edges.
        nape = [(0, 143), (41, 141), (40, 153), (25, 169), (10, 178), (0, 182)]
        for side in (-1, 1):
            draw.polygon(pixels([(x+side*(x-u), v) for u, v in nape]), fill=242)
        self.im.paste(hair, mask=mask.filter(ImageFilter.GaussianBlur(1.45*S)))

    def complexion(self):
        face, rng, x, y = self.look, self.rng, self.cx, self.eye_y
        for side in (-1, 1):
            self.dab(x+side*36, y+21, 29, 21, 'b34944', rng.randrange(52, 94))
            self.dab(x+side*34, y+14, 17, 7, 'ffebcb', 47)
            self.dab(x+side*45, y+34, 22, 21, '52352d', rng.randrange(20, 72))
            self.dab(x+side*26, y+7, 23, 12, '5f3838', 41+int(face.age*70))
            # Nasolabial folds and fine lines in the skin around the eyes.
            if face.age:
                a = self.mouth_y
                path = arc((x+side*14, a-16), (x+side*25, a-6), (x+side*25, a+7))
                self.paint(path, '643725', int(172*face.age), 1.6, 1.35)
                self.paint([(u+side*2, v) for u, v in path], 'ffdec0', int(65*face.age), 1, .9)
                for j in range(3):
                    path = [(x+side*38, y+1+j), (x+side*48, y+j*3-2)]
                    self.paint(path, '4a241f', int(86*face.age), .75, .55)
                path = arc((x+side*15, y+6), (x+side*27, y+17), (x+side*39, y+7))
                self.paint(path, '5c3635', int(96*face.age), 1, .75)
        self.dab(x, y+20, 7, 8, 'ffe5cb', 71)
        if face.age > .5:
            for j in range(3):
                v = y-32+j*4
                path = [(x+i, v+.57*math.sin(i*.26+j)-i*i*.003) for i in range(-23, 24)]
                self.paint(path, '5f3827', int(83*face.age), .65, .56)
                self.paint([(u, v+1) for u, v in path], 'ffe3c3', int(62*face.age), .6, .5)
        for _ in range(96 if face.freckles else int(face.age*36)+8):
            u, v = rng.uniform(-47, 47), rng.uniform(11, 25)
            self.dab(x+u, y+v+rng.gauss(0, 3), rng.uniform(.6, 1.65), 1.3, '66301c', rng.randrange(21, 94))

    def eyes(self, side):
        face, rng, x, y = self.look, self.rng, self.cx, self.eye_y
        center = x + side*((27.6 if self.female else 25.8) + self.spacing)
        # Blend the old heavy angled brows into the brow bone. Paint a soft
        # socket and new tapered brows with hairs sloping out from the nose.
        by = y - (16 if self.female else 10.2)
        self.paint([(x+side*8, by+1.5), (x+side*46, by-1)], self.skin, 246, 11, 2)
        if not self.female:
            self.dab(x+side*14, y-4, 15, 8, self.skin, 169)
        self.dab(center, y-4, 29, 13, '54312a', 96)
        self.dab(center+side*6, by+3, 22, 6, 'ffe6cc', 68)
        base = by + rng.uniform(-.85, .85)

        def brow(t):
            return (x + side*(9+36*t),
                    base - face.arch * math.sin(t*2.8) + max(0, t-.74)**2 * 33)

        tint = mix(self.root, self.mid, .55)
        self.paint([brow(i/25) for i in range(23)], tint, 182, face.brow, 1.22)
        for _ in range(135):
            t = rng.uniform(0, .95)
            u, v = brow(t)
            end = brow(t+.11)
            d = rng.uniform(-.65, .7)*face.brow*(1-t**4)
            self.paint([(u, v+d), (end[0], end[1]+d*.65-2*(1-t)**3)],
                       rng.choice((tint, self.root, self.mid)), rng.randrange(65, 195), .52)

        # The two eye islands differ in scale; clip the iris and its reflection
        # to the lid aperture instead of painting round pupils over the eyelids.
        w, h = (11.6, 4.22) if self.female else (10.1, 3.29)
        h *= face.aperture
        inner, outer = (center-side*w, y+1), (center+side*w, y+self.tilt)
        upper = arc(inner, (center, y-2*h), outer)
        lower = arc(inner, (center+side*1.6, y+2*h-.8), outer)
        self.paint(upper, '421e18', 168, 3.7, 1.4)
        self.paint(lower, '8e4737', 108, 2, 1)
        self.paint([(u, v-3) for u, v in upper[1:-1]], '53261b', 124, .92, .57)
        eye = self.im.copy()
        self.paint(upper+lower[::-1], 'a48a81', 244)
        self.dab(center, y+1, 15, 7, 'f8eee5', 217)
        radius = 5.12 if self.female else 4.32
        center += self.gaze
        draw = ImageDraw.Draw(self.im, 'RGBA')
        for r, color in [(radius, '2e1b18'), (.82*radius, face.iris), (.54*radius, '141319')]:
            draw.ellipse(pixels([(center-r, y-r-.3), (center+r, y+r-.3)]), fill=rgb(color))
        self.paint(upper, '2a1520', 146, 3, 1.25)
        self.dab(center+.85, y+radius*.69, 3, 1.6, 'f7bc72', 95)
        self.dab(center-1.42, y-1.1, 2.15, 2.15, 'fffdf6', 255)
        self.dab(center+1.9, y-.5, 1.15, 1.15, 'e2edf2', 130)
        mask = Image.new('L', self.im.size)
        ImageDraw.Draw(mask).polygon(pixels(upper + lower[::-1]), fill=255)
        eye.paste(self.im, mask=mask)
        self.im = eye
        self.paint(upper, '241515', 211, 1.4 if self.female else 1.08, .33)
        self.paint(lower, '542b22', 161, .7, .32)
        self.paint([(u, v+1.3) for u, v in lower[2:-3]], 'ffe0bf', 106, .85, .53)
        self.paint([(u, v+3) for u, v in lower[1:-1]], '704336', 94, .72, .6)

    def expression(self):
        look, rng, x, y = self.look, self.rng, self.cx, self.mouth_y
        if self.female:
            self.paint([(x-18,y), (x-6,y-5), (x,y-4), (x+6,y-5), (x+18,y),
                        (x+8,y+6), (x,y+7), (x-8,y+6)], look.lips, 136, blur=1.6)
        else:
            self.dab(x, y+.5, 22, 6, '99463f', 89)
        self.paint([(x-20, y+.45), (x-8, y+.6), (x, y), (x+8, y+.6), (x+20, y+.45)],
                   '4f201e', 173, 1, .45)
        self.dab(x, y+3.45, 12, 2.4, 'ffe3cf', 92)

        # Deform only a few texels around the landmarks. The nose, eyelids and
        # lips still need to register to the ridges on the original mesh.
        nose = y-(18 if self.female else 17)
        scale, width = rng.uniform(-.22, .21), rng.uniform(-.17, .18)
        thickness = rng.uniform(-.2, .22)
        asymmetry = rng.uniform(-.7, .7)

        def sample(u, v):
            d = u-x
            n = math.exp(-((v-nose)/10)**2-(d/19)**2)
            m = math.exp(-((v-y)/8)**2-(d/26)**4)
            lift = (look.smile + asymmetry*d/20)*(d/17)**2 - thickness*(v-y)
            return (S*(u-d*(n*scale+m*width)), S*(v+m*lift))

        boxes = []
        for a in range(0, 256, 4):
            for b in range(0, 256, 4):
                src = sample(a,b) + sample(a,b+4) + sample(a+4,b+4) + sample(a+4,b)
                boxes.append(((a*S, b*S, (a+4)*S, (b+4)*S), src))
        self.im = self.im.transform(self.im.size, Image.Transform.MESH, boxes, Image.Resampling.BICUBIC)

    def beard(self):
        style, rng, x = self.look.beard, self.rng, self.cx
        if not style:
            return
        # Areas defined outwards from the centreline of the chin. Keep bare
        # skin at the lip corners and below the lower lip.
        cheek = [(0, 136), (9, 137), (19, 132), (25, 121), (38, 116), (51, 108),
                 (62, 94), (67, 83), (73, 85), (71, 116), (61, 137), (43, 149),
                 (23, 157), (0, 162)]
        chin = [(0, 135), (8, 136), (19, 132), (21, 121), (26, 124), (24, 144),
                (16, 153), (0, 156)]
        moustache = [(0, 115), (6, 111), (12, 112), (19, 116), (23, 120), (24, 124),
                     (18, 121), (10, 119), (5, 118), (0, 119)]
        if style in ('goatee', 'shadow', 'short'):
            moustache = [(0, 116), (7, 113), (15, 115), (21, 119), (20, 121),
                         (12, 118), (5, 118), (0, 117)]
        weights = {'shadow': (.24, .24), 'short': (.48, .54), 'boxed': (.86, .8),
                   'pepper': (.81, .69), 'moustache': (.11, .85), 'goatee': (.12, .68)}
        sides, lip = weights[style]
        regions = [(cheek, sides), (moustache, lip), ([(0, 130), (6, 131), (4, 137), (0, 139)], sides*.79)]
        if style == 'goatee':
            regions.append((chin, .64))
        for shape, density in regions:
            path = [(x+s*u, v) for s, points in ((1, shape), (-1, shape[::-1])) for u, v in points]
            mask = Image.new('L', self.im.size)
            ImageDraw.Draw(mask).polygon(pixels(path), 255)
            mask = mask.filter(ImageFilter.GaussianBlur(S*(2.5 if shape is cheek else 1.25)))
            self.im.paste(mix(self.mid, self.root, .48), (0, 0, *self.im.size),
                          mask.point(lambda p: p*density*.88))
            draw = ImageDraw.Draw(self.im, 'RGBA')
            a, b, c, d = mask.getbbox()
            for _ in range(round((c-a)*(d-b)*density*2.9/S**2)):
                u, v = rng.randrange(a,c), rng.randrange(b,d)
                if rng.randrange(255) >= mask.getpixel((u, v)):
                    continue
                dx = (u/S-x)
                length = rng.uniform(.65, 1.95)*(.42+1.36*density)
                slope = dx*.071 if shape is moustache else -dx*.013
                du = length*(slope + rng.uniform(-.44, .44))
                white = .19 if style == 'pepper' else .05
                color = self.tip if rng.random() < white else rng.choice((self.mid, self.root))
                opacity = round(rng.randrange(69, 188)*min(1, .31+density))
                draw.line([(u, v), (u+S*du, v+S*length)], fill=(*color, opacity),
                          width=rng.choice((1, 2, 3)))

    def glasses(self):
        style, x, y = self.look.frames, self.cx, self.eye_y
        if not style:
            return
        wire = style == 'wire'
        rim = {'wire': '544037', 'black': '201d1c', 'plum': '482434'}[style]
        r = 1.31 if wire else 2.16
        sy = 1.12 if self.female else .86
        for side in (-1, 1):
            # Rounded, slightly flared lenses. Squarer acetate rims, finer
            # metal ones. Shadow and a cool top reflection separate the frame.
            p = []
            exponent = .88 if wire else .54
            for i in range(65):
                t = i*math.tau/64
                u, v = math.cos(t), math.sin(t)
                u, v = math.copysign(abs(u)**exponent, u), math.copysign(abs(v)**exponent, v)
                p.append((x+side*(26+20*u-v*1.4), y+2+sy*(14*v-u*(1.65 if self.female else .4))))
            arm = [(x+side*46, y-6), (x+side*57, y-6), (x+side*73, y-3), (x+side*82, y-3)]
            self.paint([(u, v+2.25) for u,v in p], '391d16', 135, 2.6, 1.2)
            self.paint(p, 'c1d9e8', 24)
            self.paint(p[34:57], 'bdd7e5', 48, 5, 2)
            self.paint(arm, rim, 251, r+1.45, .34)
            self.paint(p, rim, 255, r, .23)
            self.paint(p[32:], rim, 233, r*1.6, .31)
            self.paint([(u, v-.63) for u,v in p[39:57]], 'f7dab9', 160, .55, .28)
            self.paint(p[8:17], 'f5cab3', 102, .52, .31)
            self.dab(x+side*48, y-6.5, 1.9, 1.7, 'ffe4b9', 236)
        bridge = arc((x-6.6, y-1), (x, y-5.8), (x+6.6, y-1))
        self.paint(bridge, rim, 255, r+.75, .28)
        self.paint([(u, v-.7) for u,v in bridge], 'ffebe0', 143, .61, .22)

    def finish(self):
        self.scalp()
        self.complexion()
        for side in (-1, 1):
            self.eyes(side)
        self.expression()
        self.beard()
        self.glasses()
        face = self.im.resize((256, 256), Image.Resampling.LANCZOS)
        pores = grain(self.rng, face.size, 5 + self.look.age*3)
        return ImageChops.add(face, pores.convert('RGB'), offset=-128)


def variant(original, look, index, female):
    rng = random.Random(3311 + index + 100*female)
    atlas = original.copy()
    face = Portrait(original.crop((512, 0, 768, 256)), look, female, rng)
    atlas.paste(face.finish(), (512, 0))
    atlas.paste(hair_cards(original.crop((512, 256, 768, 512)), look, female, rng), (512, 256))
    # Regrade the separate hand / forearm islands, excluding the neutral grey
    # background and shoe leather near them. Keep fabric available for tinting.
    rect = (316, 239, 512, 512) if female else (354, 256, 512, 378)
    skin = original.crop(rect)
    red, green, _ = skin.split()
    mask = ImageChops.subtract(red, green).point(lambda v: (v-6)*11)
    if female:
        ImageDraw.Draw(mask).rectangle((0, 88, 78, 272), fill=0)
    atlas.paste(grade(skin, (206, 161, 133), look.cheek), rect, mask)
    return atlas


def main():
    assert len(MEN) == len(WOMEN)
    for name, looks in [('male02', MEN), ('female02', WOMEN)]:
        original = Image.open(ASSETS / f'{name}.webp').convert('RGB')
        assert original.size == (1024, 512)
        result = Image.new('RGB', (1024, 512*len(looks)))
        for i, look in enumerate(looks):
            result.paste(variant(original, look, i, name == 'female02'), (0, i*512))
        output = ASSETS / f'{name}-variants.webp'
        result.save(output, quality=95, method=6)
        print(output.name, result.size, output.stat().st_size, 'bytes')


if __name__ == '__main__':
    main()
