"""Verify the shipped navigator, collision packets and coverage grid offline."""
import json
import struct
from collections import Counter

import numpy as np
import shapely as geo

from scenery import ROOT, SHELLS, SIZE, detail_tiles, features, packets, points


def check():
    pending = Counter()
    counts = np.zeros((256, 256, 2), dtype=int)
    anchors = set()
    for _, data, _ in detail_tiles():
        for kind, _, record in features(data):
            if kind in (16, 18):
                pending[record] += 1
                x, z = struct.unpack_from('<hh', record, 4)
                anchors.add((x + 32768) * 65536 + z + 32768)
                col = min(255, (x + 30200) * 256 // 60400)
                row = min(255, (z + 23600) * 256 // 47200)
                counts[row, col, int(kind == 18)] += 1
    grid = np.fromfile('web/assets/grid-buildings.bin', dtype='<u2').reshape(counts.shape)
    np.testing.assert_array_equal(grid, counts)
    with open('web/assets/roof-tones.bin', 'rb') as f:
        n = struct.unpack('<I', f.read(4))[0]
        assert n == len(anchors), 'Roof palette is for another map'
        np.testing.assert_array_equal(np.fromfile(f, dtype='<u4', count=n), sorted(anchors))
        rgb = np.fromfile(f, dtype='u1').reshape(n, 3)
        assert np.all(rgb.max(axis=1) > 0) and rgb.std() > 5, 'Missing roof samples'

    shells = Counter((h, *map(tuple, ring)) for h, *ring in SHELLS)
    imagery, roads = [], []
    for key, data in packets(ROOT / 'scene.pack'):
        for kind, h, record in features(data):
            if kind <= 11:
                roads.append(points(record))
            elif kind == 17:
                shell = (h, *points(record))
                assert shells[shell] > 0, ('Unexpected infill', key)
                shells[shell] -= 1
            elif kind >= 16:
                assert pending[record] > 0, ('No matching map building', key)
                pending[record] -= 1
                x, z = struct.unpack_from('<hh', record, 4)
                assert (x // SIZE, z // SIZE) == key
                if kind == 18:
                    assert 3 <= h <= 65
                    ring = points(record)
                    assert all(abs(a // SIZE - key[0]) <= 1 and abs(b // SIZE - key[1]) <= 1
                               for a, b in ring), 'Footprint extends past streamed neighborhood'
                    imagery.append(geo.Polygon(ring))
    assert not pending.total() and not shells.total(), 'Missing street geometry'
    assert len(imagery) > 400000, 'Missing citywide detections'
    assert geo.is_valid(imagery).all()
    assert geo.covered_by(imagery, geo.box(-30200, -23600, 30200, 23600)).all()
    tree = geo.STRtree(geo.linestrings(roads))
    blocked, _ = tree.query(imagery, predicate='intersects')
    assert not len(blocked), f'Road crosses a new wall: {imagery[blocked[0]]}'
    centers = geo.centroid(imagery)
    with open('web/assets/districts.json') as f:
        districts = json.load(f)
    assert len(districts) == 22
    for district in districts:
        district_shape = geo.Polygon(district['rings'][0])
        geo.prepare(district_shape)
        total = np.count_nonzero(geo.contains(district_shape, centers))
        assert total > 0, ('No satellite coverage in district', district['id'])
    print(f'{counts[:,:,0].sum():,} OSM + {len(imagery):,} satellite footprints · '
          f'{len(districts)} districts · {np.count_nonzero(counts.sum(axis=2)):,} occupied cells')


if __name__ == '__main__':
    check()
