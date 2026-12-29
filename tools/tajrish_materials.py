"""Rebuild Tajrish materials with Pillow. See web/assets/tajrish/credits.txt.

python3 tools/tajrish_materials.py path/to/source-files
Name Commons originals taj<id>.jpg, Poly Haven maps <asset>.jpg,
<asset>_nor_gl.jpg and <asset>_rough.jpg. Coordinates are normalized to
398x276 reference sheets, not tied to the Commons download resolution.
"""
import sys
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter

src = Path(sys.argv[1])
dest = Path('web/assets/tajrish')
dest.mkdir(exist_ok=True)


def crop(key, corners, size):
    with Image.open(src / f'taj{key}.jpg') as photo:
        if len(corners) == 4:
            a, b, c, d = corners
            corners = [a, b, a, d, c, d, c, b]
        coords = [n * (photo.width / 398 if i % 2 == 0 else photo.height / 276)
                  for i, n in enumerate(corners)]
        return photo.convert('RGB').transform(size, Image.Transform.QUAD, coords,
                                              Image.Resampling.BICUBIC)


# Shelves, tile headers, dark wood clerestory, crates, nuts and street details.
samples = [
    ('b34', (8,44, 13,192, 193,164, 194,86)),
    ('b36', (0,10, 4,185, 153,145, 171,14)),
    ('b7', (103,75,279,192)), ('b89', (3,61, 2,245, 104,135, 101,67)),
    ('b24', (85,38,243,120)), ('b92', (191,64,320,109)),
    ('b36', (299,103,397,243)), ('b7', (24,10,224,69)),
    ('b81', (0,0,117,49)), ('b81', (140,2,242,51)),
    ('b81', (266,4,386,56)), ('b67', (72,1, 69,59, 347,51, 346,1)),
    ('b86', (0,0,396,47)), ('b97', (6,52, 6,107, 162,108, 162,58)),
    ('b29', (98,20,294,57)), ('b75', (243,85, 247,182, 372,131, 373,6)),
    ('b37', (142,54,257,159)), ('b37', (207,168,361,272)),
    ('b93', (289,82,395,274)), ('b93', (4,2,172,78)),
    ('b90', (58,172,339,259)), ('b24', (11,125,190,224)),
    ('b21', (233,73,342,153)), ('b93', (1,95,160,262)),
    ('b95', (121,117,242,163)), ('b7', (67,168,304,258)),
    ('b34', (43,83, 43,195, 175,165, 181,104)), ('b36', (51,94,171,153)),
    ('b51', (88,48, 91,98, 188,96, 188,48)), ('b57', (275,133, 278,215, 308,204, 307,131)),
    ('b41', (172,110,246,124)), ('a4', (61,123,246,142)),
]
sheet = Image.new('RGB', (2048,2048))
for i, (key, pts) in enumerate(samples):
    tile = crop(key, pts, (512,256)).filter(ImageFilter.UnsharpMask(1.7,85,3))
    sheet.paste(tile, ((i % 4)*512, (i // 4)*256))
sheet.save(dest / 'bazaar.webp', quality=92)

relief = crop('a13', (103,64, 87,199, 300,196, 286,67), (768,640))
ImageEnhance.Contrast(relief).enhance(1.24).save(dest/'relief.webp', quality=94)

for name, key, res in [('brick_wall_09','brick',768), ('floor_tiles_08','flagstone',1024),
                       ('dark_wooden_planks','wood',768), ('corrugated_iron_02','ribs',512),
                       ('cobblestone_pavement','pavers',768), ('large_floor_tiles_02','slab',512)]:
    for channel in ['', '_nor_gl', '_rough']:
        with Image.open(src / f'{name}{channel}.jpg') as image:
            n = res if not channel else 512
            image.resize((n,n),Image.Resampling.LANCZOS).save(
                dest / f'{key}{channel}.webp', quality=88 if channel != '_rough' else 76)
