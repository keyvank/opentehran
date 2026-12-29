"""Bake the wide, elevated view from Milad using the existing city sources."""
import gzip
import math
import struct
from pathlib import Path
import numpy as np
import rasterio
from rasterio.warp import reproject, Resampling
from rasterio.transform import from_bounds

root = Path('web/assets')
cx, cz, radius = -2240, -4960, 6080
rgb = np.empty((3, 1216, 1216), dtype='uint8')
with rasterio.open('target/footprints/tehran-tci.tif') as src:
    reproject(rasterio.band(src, (1, 2, 3)), rgb, dst_crs='EPSG:4326',
              dst_transform=from_bounds(51.4 + (cx-radius)/90500, 35.7 - (cz+radius)/110950,
                                        51.4 + (cx+radius)/90500, 35.7 - (cz-radius)/110950, 1216, 1216),
              resampling=Resampling.bilinear)
with rasterio.open(root / 'milad-ground.webp', 'w', driver='WEBP', width=1216,
                   height=1216, count=3, dtype='uint8', quality=89) as dst:
    dst.write(rgb)

# Only large and tall buildings need independent silhouettes at a distance.
# Pick the dominant outline per angular-resolution cell. Near the player
# the game's normal street pack supplies the detailed buildings.
blocks = {}
with open('data/scene.pack', 'rb') as f:
    while header := f.read(12):
        x, z, size = struct.unpack('<iiI', header)
        buf = f.read(size)
        if math.hypot(x*384+192-cx, z*384+192-cz) > radius + 280:
            continue
        data, i = gzip.decompress(buf), 0
        while i < len(data):
            k, h, count = struct.unpack_from('<BBH', data, i)
            i += 4
            if k >= 16 and h >= 6:
                outline = struct.iter_unpack('<hh', data[i:i+4*count])
                x, z = zip(*outline)
                w, l = max(x)-min(x), max(z)-min(z)
                a, b = min(x)+w//2, min(z)+l//2
                d = math.hypot(a-cx, b-cz)
                if 500 < d < radius and 3 < min(w, l) and max(w, l) < 154:
                    step = 18 if d < 1450 else 36 if d < 3100 else 76
                    key = (step, a//step, b//step)
                    score = h * (w*l)**0.26
                    if key not in blocks or blocks[key][0] < score:
                        blocks[key] = (score, a, b, w, l, h)
            i += count * 4
with open(root / 'milad-view.bin', 'wb') as f:
    for _, x, z, w, l, h in blocks.values():
        f.write(struct.pack('<hhBBBB', x, z, w, l, h, abs(x*7+z*13) % 4))
print(len(blocks), 'skyline blocks')
