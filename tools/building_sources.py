"""Pinned inputs for buildings.py. Only needed at build time."""
import hashlib
import json
import shutil
from pathlib import Path
from urllib.request import urlopen

import rasterio

CACHE = Path('target/footprints')
# Both level-9 quadkeys intersecting [51.0663,35.4873,51.7337,35.9127].
# November 2026 distribution index: https://bfppub.blob.core.windows.net/%24web/2026-11-12/dataset-links.csv
CURRENT = 'https://bfppub.z5.web.core.windows.net/2026-11-12/global-buildings.geojsonl/RegionName=Iran'
ARCHIVE = 'https://bingmlbuildings.blob.core.windows.net/footprints/delta/2023-04-25/ml-buildings.parquet/RegionName=Iran'
SAS = 'https://planetarycomputer.microsoft.com/api/sas/v1/token/bingmlbuildings/footprints'
HEIGHT = 'https://download.geoservice.dlr.de/WSF3D/files/global/WSF3D_V02_BuildingHeight.tif'
FILES = {
    '123003002.csv.gz': ('part-00025-4b4e6876-7466-49a9-940f-834dab87ccde.c000.csv.gz',
                         '5d383b07d6fe25863e227d0c0e846ea861afbd545d2c4ab6b4c563d076f8d0b9'),
    '123003003.csv.gz': ('part-00021-4b4e6876-7466-49a9-940f-834dab87ccde.c000.csv.gz',
                         '54028042ca61f757d193978bd8c4b610142acf09d398bea7c77d4f7afc94a3bb'),
    '123003002.parquet': ('part-00432-542f2fd9-5afd-4fe1-9163-8580e23396c6.c000.snappy.parquet',
                          'c4f59f7590fe196d5575d67fa562d0b1ce437c0a263b6ac580a9f9449951e213'),
    '123003003.parquet': ('part-00149-4e01816b-fc8b-413d-b810-7d12c0c8d98b.c000.snappy.parquet',
                          'e788e127e644b8dc5d9953493b2fd9b37beb2fa02293d6d84ed719da7fb2435f'),
}


def sources():
    CACHE.mkdir(parents=True, exist_ok=True)
    for name, (part, digest) in FILES.items():
        path = CACHE / name
        if not path.exists():
            print('Downloading', name, flush=True)
            archive = path.suffix == '.parquet'
            url = f'{ARCHIVE if archive else CURRENT}/quadkey={path.stem.split(".")[0]}/{part}'
            if archive:
                # Planetary Computer issues a short-lived public read URL.
                with urlopen(SAS, timeout=60) as response:
                    url += '?' + json.load(response)['token']
            tmp = path.with_suffix('.part')
            with urlopen(url, timeout=120) as response, tmp.open('wb') as out:
                shutil.copyfileobj(response, out)
            tmp.replace(path)
        if hashlib.sha256(path.read_bytes()).hexdigest() != digest:
            raise ValueError(f'Unexpected footprint file: {path}. Remove it to retry.')
    path = CACHE / 'height.tif'
    if not path.exists():
        # WSF3D is a global cloud-optimized TIFF. Fetch only the Tehran window.
        with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR'), rasterio.open(HEIGHT) as src:
            w = src.window(51.06, 35.48, 51.74, 35.92).round_offsets().round_lengths()
            heights = src.read(1, window=w)
            with rasterio.open(path, 'w', driver='GTiff', width=w.width, height=w.height,
                               count=1, dtype=heights.dtype, crs=src.crs, compress='deflate',
                               transform=src.window_transform(w)) as out:
                out.write(heights, 1)
    with rasterio.open(path) as src:
        grid = src.read(1).astype('<i2')
        if hashlib.sha256(grid.tobytes()).hexdigest() != 'fbce828212aa406f73cc1ca0277043f167e0c11632e6c4b739945967953388df':
            raise ValueError(f'Unexpected WSF3D grid: {path}')
        return grid, ~src.transform
