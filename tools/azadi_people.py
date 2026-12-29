"""Fit the two Reallusion OBJ examples to a walking rest pose.

Usage: python tools/azadi_people.py path/to/three.js/examples/models/obj
See web/assets/azadi/credits.txt for the two sources. Input positions are cm.
"""
import math
import struct
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps

ROOT = Path(sys.argv[1])
OUT = Path('web/assets/azadi')


def clamp(x):
    return max(0, min(1, x))


def pack(name, female):
    path = ROOT / name
    files = sorted(path.glob('*.JPG'))
    body, head = (2, 1) if female else (1, 2)
    atlas = Image.new('RGB', (1024, 512), (110, 110, 110))
    for i, rect in [(body, (0, 0)), (head, (512, 0)), (0, (512, 256))]:
        image = Image.open(files[i]).convert('RGB')
        atlas.paste(image, rect)
    # Fabric sample for the extra sleeves, trousers and wrapped scarf.
    sample = ImageOps.grayscale(atlas.crop((55, 134, 184, 231))).resize((256, 512))
    atlas.paste(sample.point(lambda v: min(230, 74 + 1.77*v)).convert('RGB'), (768, 0))
    atlas.save(OUT / (name + '.webp'), quality=94)

    textures = {}
    for line in (path / (name + '.mtl')).read_text().splitlines():
        if line.startswith('newmtl '):
            material = line.split()[1]
        if line.startswith('map_Kd '):
            textures[material] = files.index(path / line.split()[1])

    # The source legs are crossed or splayed. Bring each ankle under its
    # corresponding hip before applying the run-time knee and hip rotations.
    def vertex(index, tex, material):
        x, y, z = points[index]
        u, v = coords[tex]
        if material.startswith('FrontColor'):
            u, v = u % 1, v % 1
        texture = textures[material]
        sign = 1 if x > 0 else -1
        arm = leg = 0
        # palette: neutral, outerwear, trousers, hair, scarf, skin
        slot = 0
        if texture == 0:
            slot = 3
            u, v = .505 + .24*(u % 1), .016 + .46*(v % 1)
        elif texture == head:
            slot = 5
            u, v = .5 + .25*u, .5 + .5*v
        else:
            u *= .5
        if female:
            x -= 3
            z -= 5
            if 1814 <= index < 1984 or 2650 <= index < 2820:
                leg = 1 if index < 1984 else -1
                fade = clamp((80-y)/56)
                if leg > 0:
                    x += 6*fade
                    z -= 2.4*fade
                else:
                    x -= 8.6*fade
                    z += 19.8*clamp((52-y)/40)
                    y -= 3*clamp((26-y)/15)
                if y > 11:
                    x += .24*(x-leg*7)*fade
                    slot = 2
                else:
                    slot = 0
            elif 1148 <= index < 1814 or 1984 <= index < 2650:
                arm = (1 if index < 1814 else -1) * clamp((134-y)/18)
                if index < 1814:
                    x += 4*clamp((112-y)/10)
                    slot = 1 if y > 104 else 5
                else:
                    slot = 1 if y > 92 else 5
            elif texture == body:
                slot = 1
                if y > 121 and v > .825:
                    slot = 4
            if slot in [2, 4] or slot == 1 and arm:
                u, v = .765 + .203*((x+31)/62), .1+.76*y/170
        else:
            if y < 87 and index < 1635:
                leg = sign*clamp((87-y)/16)
                x -= sign*18.6*clamp((89-y)/83)
                z += 6*clamp((79-y)/64)
            if texture == body:
                if index >= 2314:
                    slot = 5
                elif index < 1518:
                    slot = 1 if v >= .505 else 2
                if y > 78 and abs(x-2) > 17 and index < 1518 or index >= 2314:
                    arm = sign*clamp((152-y)/22)
            x -= 2
        return x, max(y, 0), z, u, v, slot, leg, arm

    points, coords, verts, indices, cache = [], [], [], [], {}
    for line in (path / (name + '.obj')).read_text().splitlines():
        tokens = line.split()
        if not tokens:
            continue
        if tokens[0] == 'v':
            points.append(list(map(float, tokens[1:4])))
        if tokens[0] == 'vt':
            coords.append(list(map(float, tokens[1:3])))
        if tokens[0] == 'usemtl':
            material = tokens[1]
        if tokens[0] == 'f':
            for corner in tokens[1:]:
                a, b = [int(i)-1 for i in corner.split('/')[:2]]
                key = (a, b, material)
                if key not in cache:
                    cache[key] = len(verts)
                    verts.append(vertex(*key))
                indices.append(cache[key])

    if female:
        # Scarf folds wrap the back and sides of the head, leaving the
        # face open. The ends flare out over the shoulders.
        n = 32
        start = len(verts)
        rings = [(168.9, 1.4, 3, 0), (166, 9.7, 9, 0), (161, 11.6, 12, .68),
                 (154, 11.8, 12.6, .77), (146, 12.1, 12.4, .58),
                 (141, 13.7, 13.3, .25), (137, 16, 15, 0), (130, 20.7, 17.1, 0),
                 (125, 21.3, 17.2, 0)]
        for j, (y, rx, rz, gap) in enumerate(rings):
            for i in range(n+1):
                a = gap+(math.tau-2*gap)*i/n
                fold = math.sin(7*a+j*.61)*j*.154
                x = 1.9+(rx+fold)*math.sin(a)
                z = 1+(rz+fold)*math.cos(a)
                drop = (1+math.cos(a))**4*clamp((j-5)/3)
                verts.append((x, y-drop, z, .77+.21*i/n, .9-.1*j, 4, 0, 0))
                if i and j:
                    k = start + j*(n+1)+i
                    indices.extend([k-n-2, k-1, k, k-n-2, k, k-n-1])

    v = np.array(verts)
    v[:, :3] *= 100  # hundredths of a centimetre
    v[:, 3:5] *= 16384
    v[:, 6:] *= 100
    assert np.abs(v).max() < 32768
    with (OUT / (name+'.bin')).open('wb') as out:
        out.write(struct.pack('<II', len(verts), len(indices)))
        np.round(v).astype('<i2').tofile(out)
        np.array(indices, '<u2').tofile(out)
    print(name, len(verts), len(indices)//3, 'triangles')


pack('male02', False)
pack('female02', True)
