"""Bake Tehran roof colours from Sentinel-2 L2A true colour into an offline lookup."""
from pathlib import Path
import struct

import numpy as np
import rasterio
from rasterio.transform import from_bounds
from rasterio.warp import reproject, Resampling
from rasterio.windows import Window
import shapely as geo

from scenery import detail_tiles, features, points

SOURCE = ('https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/'
          '39/S/WV/2026/7/S2B_39SWV_20260710_0_L2A/TCI.tif')
CACHE = Path('target/footprints/tehran-tci.tif')


def image():
    if not CACHE.exists():
        CACHE.parent.mkdir(parents=True, exist_ok=True)
        with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', GDAL_HTTP_MAX_RETRY=2), \
                rasterio.open(SOURCE) as src:
            window = Window(512, 2048, 6400, 5376)
            rgb = src.read(window=window)
            with rasterio.open(CACHE, 'w', driver='GTiff', width=window.width, height=window.height,
                               count=3, dtype='uint8', crs=src.crs, compress='deflate',
                               transform=src.window_transform(window)) as out:
                out.write(rgb)
    # UTM 39N -> game grid. Do not treat UTM north as game north.
    rgb = np.empty((3, 4720, 6040), dtype='uint8')
    dx, dz = 30200 / 90500, 23600 / 110950
    with rasterio.open(CACHE) as src:
        reproject(rasterio.band(src, (1, 2, 3)), rgb, dst_crs='EPSG:4326',
                  dst_transform=from_bounds(51.4-dx, 35.7-dz, 51.4+dx, 35.7+dz, 6040, 4720),
                  resampling=Resampling.bilinear, num_threads=4)
    return rgb.transpose(1, 2, 0)


def sample(rgb, roofs):
    shapes = np.array(roofs)
    x, z = geo.get_coordinates(geo.point_on_surface(shapes)).T
    total = np.zeros((len(x), 3))
    weight = np.zeros(len(x))
    # Sample inside larger footprints at the native 10 m spacing. Suppress
    # foliage and very deep shadow; use neighbourhood colour for tiny lots.
    local = np.zeros_like(total)
    for dx in (-10, 0, 10):
        for dz in (-10, 0, 10):
            u, v = x + dx, z + dz
            pixels = rgb[np.clip((v // 10 + 2360).astype(int), 0, 4719),
                         np.clip((u // 10 + 3020).astype(int), 0, 6039)].astype(float)
            r, g, b = pixels.T
            local += pixels / 9
            inside = geo.contains_xy(shapes, u, v) if dx or dz else np.ones(len(x), bool)
            use = inside & (g < r + 10) & (g > 46)
            total[use] += pixels[use]
            weight += use
    return np.rint((total + local * 0.4) / (weight[:, None] + 0.4)).astype('uint8')


def main():
    rgb = image()
    keys, colors = [], []
    for _, data, _ in detail_tiles():
        roofs = []
        for k, _, record in features(data):
            if k not in (16, 18):
                continue
            ring = points(record)
            # The first corner is identical in detail.pack and scene.pack.
            x, z = ring[0]
            keys.append((x + 32768) * 65536 + z + 32768)
            roofs.append(geo.Polygon(ring))
        if roofs:
            colors.append(sample(rgb, roofs))
    colors = np.vstack(colors)
    anchors, inverse, counts = np.unique(np.array(keys, dtype='<u4'),
                                        return_inverse=True, return_counts=True)
    # Adjacent polygons may share the same first corner. Blend those samples.
    tones = np.column_stack([np.bincount(inverse, weights=c) / counts for c in colors.T])
    assert len(tones) and np.all(tones.max(axis=1) > 0), 'Incomplete imagery'
    with Path('web/assets/roof-tones.bin').open('wb') as out:
        out.write(struct.pack('<I', len(anchors)))
        out.write(anchors.tobytes())
        out.write(np.rint(tones).astype('uint8').tobytes())
    print(len(colors), 'footprints,', len(anchors), 'roof palettes')


if __name__ == '__main__':
    main()
