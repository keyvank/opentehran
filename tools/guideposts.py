"""Rebuild bilingual ramp destinations from the shipped Tehran road graphs.

python3 tools/guideposts.py

The expressway extract ends at many surface streets. Follow the driving
graph there, using its one-way flags. No nearest-road matching: overpasses
are often much closer than the ramp's actual destination.
"""
from collections import Counter, defaultdict
import gzip
import json
import math
from pathlib import Path
import re
import struct

assets = Path('web/assets')
roads = json.loads((assets / 'expressways.json').read_text())
names = json.load(gzip.open('data/search.gz'))[0]
graph = gzip.open('data/graph.gz').read()
count = struct.unpack_from('<I', graph)[0]
points = list(struct.iter_unpack('<ii', graph[4:4 + 8 * count]))
index = {p: i for i, p in enumerate(points)}
out = defaultdict(list)
back = defaultdict(list)
i = 4 + 8 * count
while i < len(graph):
    kind, flags, n, name = struct.unpack_from('<BBHI', graph, i)
    ids = struct.unpack_from(f'<{n}I', graph, i + 8)
    i += 8 + n * 4
    for a, b in zip(ids, ids[1:]):
        if flags & 2:
            out[a].append((b, kind, name))
            back[b].append((a, kind, name))
        if flags & 4:
            out[b].append((a, kind, name))
            back[a].append((b, kind, name))


def direction(a, b):
    x, z = b[0] - a[0], b[1] - a[1]
    return ('شرق', 'East') if x > abs(z) else ('غرب', 'West') if -x > abs(z) else (
        ('جنوب', 'South') if z > 0 else ('شمال', 'North'))


def unit(a, b):
    length = max(1, math.dist(a, b))
    return (b[0] - a[0]) / length, (b[1] - a[1]) / length


def lookup(road, reverse=False):
    line = road[7]
    a, b = tuple(line[-6:-4]), tuple(line[-3:-1])
    if reverse:
        a, b = tuple(line[3:5]), tuple(line[:2])
    if b not in index:
        return
    node = index[b]
    seen = {node, index.get(a)}
    for _ in range(100):
        x, z = unit(a, b)
        choices = []
        for nxt, kind, name in (back if reverse else out)[node]:
            if nxt in seen:
                continue
            u, v = unit(b, points[nxt])
            straight = x * u + z * v
            if straight < -0.65:
                continue
            choices.append((straight + 0.1 * kind, nxt, kind, name))
        if not choices:
            return
        _, node, kind, name = max(choices)
        seen.add(node)
        a, b = b, points[node]
        en, fa = names[name]
        if not (en or fa) or (en == road[4] and fa == road[5]) or fa.startswith(('پل ', 'رمپ ')):
            continue
        if kind >= 7 and not reverse:
            df, de = direction(a, b)
            fa = f'{fa} · {df}' if fa else ''
            en = f'{en} · {de}' if en else ''
        return [fa, en]


def key(text):
    return re.sub(r'[\s‌\-]|بزرگراه|شهید|آیتالله|آزادراه|خیابان|بلوار', '', text.replace('‌', '').replace(' ', ''))


translations = {key(fa): en for en, fa in names if en and fa and len(key(fa)) > 2}
for _, flags, _, _, en, fa, *_ in roads:
    if flags & 3 == 1 and en and fa:
        translations[key(fa)] = en


def translate(label):
    fa, en = map(str.strip, label)
    if fa and not en:
        bare = re.sub(r'(شمال|جنوب|شرق|غرب)$', '', fa).strip()
        en = translations.get(key(bare), '')
        if en and bare != fa:
            en += ' · ' + {'شمال': 'North', 'جنوب': 'South', 'شرق': 'East', 'غرب': 'West'}[fa[len(bare):].strip()]
    return [fa, en]


incoming = defaultdict(list)
outgoing = defaultdict(list)
for row in roads:
    incoming[tuple(row[7][-3:-1])].append(row)
    outgoing[tuple(row[7][:2])].append(row)


def through(road, reverse=False):
    seen = set()
    while road[0] not in seen:
        seen.add(road[0])
        line = road[7]
        a, b = tuple(line[-6:-4]), tuple(line[-3:-1])
        if reverse:
            a, b = tuple(line[3:5]), tuple(line[:2])
        x, z = unit(a, b)
        choices = []
        for nxt in (incoming if reverse else outgoing)[b]:
            if nxt[0] in seen:
                continue
            q = nxt[7]
            u, v = unit(b, q[-6:-4] if reverse else q[3:5])
            choices.append((x * u + z * v, nxt))
        if not choices:
            break
        _, road = max(choices, key=lambda p: p[0])
        if road[1] & 3 != 1:
            continue
        en, fa = road[4:6]
        if not (en or fa) or fa.startswith('پل '):
            continue
        if not reverse:
            df, de = direction(b, road[7][-3:-1])
            return [fa + ' · ' + df if fa else '', en + ' · ' + de if en else '']
        return [fa, en]

labels, counts = {}, Counter()
for road in roads:
    rid, flags, _, _, en, fa, sign, line = road
    if not flags & 2:
        continue
    # destination:street is stored on the incoming way. It is unambiguous
    # only if there is just one outgoing link at this split.
    dest = through(road) or lookup(road)
    why = 'downstream'
    if not dest:
        parent = incoming[tuple(line[:2])]
        if sum(bool(r[1] & 2) for r in outgoing[tuple(line[:2])]) == 1:
            dest = next((p[6] for p in parent if p[6]), None)
        dest = dest or sign
        why = 'destination'
    if not dest and (fa or en):
        dest, why = [fa, en], 'mapped name'
    if not dest:
        source = through(road, True) or lookup(road, True)
        if source:
            dest = [('از ' + source[0]) if source[0] else '', ('From ' + source[1]) if source[1] else '']
            why = 'signed origin'
    if dest:
        labels[rid] = translate(dest)
    counts[why if dest else 'unresolved'] += 1
print(counts)
# The two elevated loops share a distributor with the Sardar Jangal
# frontage. The signed through destinations are visible on the Hemmat
# interchange photographs, before that distributor divides.
for rid in (37017343, 563632174, 1545105335, 1361953905, 126467693, 1545105339):
    labels[rid] = ['بزرگراه شهید همت · غرب', 'Hemmat Expressway · West']
for rid in (563632173, 563632172, 700864919):
    labels[rid] = ['بزرگراه اشرفی اصفهانی · جنوب', 'Ashrafi Esfahani Expressway · South']
(assets / 'ramp-destinations.json').write_text(json.dumps(labels, ensure_ascii=False, separators=(',', ':')))
