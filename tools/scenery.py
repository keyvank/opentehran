"""Repack the navigator's actual building outlines into 384 m street cells.

16 = OSM, 17 = fixed shells supporting authored façades, 18 = imagery.
The map and street renderer share metre coordinates and height bytes.
"""
import gzip
import json
import math
import struct
from collections import defaultdict
from pathlib import Path

ROOT = Path('data')
SIZE = 384
WIDTHS = [0, 2, 5, 7, 9, 11, 13, 15, 16, 23, 4, 6]
SHELLS = json.loads(Path(__file__).with_name('frontage_shells.json').read_text())


def packets(path):
    with path.open('rb') as f:
        while header := f.read(12):
            x, z, n = struct.unpack('<iiI', header)
            yield (x, z), gzip.decompress(f.read(n))


def detail_tiles():
    for key, data in packets(ROOT / 'detail.pack'):
        end = 4 + struct.unpack_from('<I', data)[0]
        yield key, data[4:end], data[end:]


def features(data):
    i = 0
    while i < len(data):
        k, h, n = struct.unpack_from('<BBH', data, i)
        end = i + 4 + n * 4
        yield k, h, data[i:end]
        i = end


def points(record):
    return list(struct.iter_unpack('<hh', record[4:]))


def segments(line):
    # Long ways must stream in pieces. Reuse these exact rounded centre
    # lines when reserving street corridors in the footprint importer.
    for (x, z), (u, v) in zip(line, line[1:]):
        n = math.ceil(math.hypot(u - x, v - z) / 120)
        a = (x, z)
        for i in range(1, n + 1):
            b = (round(x + (u - x) * i / n), round(z + (v - z) * i / n))
            yield a, b
            a = b


def write_pack(path, records, level):
    tmp = path.with_suffix('.tmp')
    with tmp.open('wb') as out:
        for key, raw in records:
            data = gzip.compress(raw, compresslevel=level, mtime=0)
            out.write(struct.pack('<iiI', *key, len(data)))
            out.write(data)
    tmp.replace(path)


def scenery():
    cells = defaultdict(bytearray)

    def add(data):
        for k, h, record in features(data):
            if k <= 11:
                for (x, z), b in segments(points(record)):
                    cells[x // SIZE, z // SIZE].extend(struct.pack('<BBH4h', k, h, 2, x, z, *b))
            elif k >= 14:
                x, z = struct.unpack_from('<hh', record, 4)
                cells[x // SIZE, z // SIZE].extend(record)

    add(gzip.decompress((ROOT / 'overview.gz').read_bytes()))
    for _, data, _ in detail_tiles():
        add(data)
    # The central shops are modeled against specific, directed wall edges.
    # Keep just those supports rather than seeding boxes along every road.
    for h, *ring in SHELLS:
        add(struct.pack('<BBH8h', 17, h, 4, *(a for p in ring for a in p)))
    write_pack(ROOT / 'scene.pack', sorted(cells.items()), 5)
    print(len(cells), 'scenery tiles')


if __name__ == '__main__':
    scenery()
