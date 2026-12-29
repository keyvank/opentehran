// Build street-level starting points from the same OSM packets used in-game.
// This is an automated placement pass, independent of the reviewed-cell ledger.
import { readFile, writeFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { SIZE, TOTAL, WIDTH, HEIGHT, centerOf, centerOut, cellAt, ringOf } from '../web/grid.js';
import { collisionLots, inside } from '../web/scenery.js';
import { spansPackets } from '../web/cells/grounds.js';

const pack = await readFile(new URL('../data/scene.pack', import.meta.url));
const [, places] = JSON.parse(gunzipSync(await readFile(new URL('../data/search.gz', import.meta.url))));
const widths = [0, 2, 5, 7, 9, 11, 13, 15, 16, 23, 4, 6];
const cells = Array.from({ length: TOTAL }, () => ({ roads: [], lots: [], waters: [], names: [] }));
// Count each source footprint once, at its packet anchor. The collision
// register below intentionally counts a lot in every work cell it crosses.
const footprints = Buffer.alloc(TOTAL * 4);
const grounds = [];
for (const place of places) {
  const [en, fa, x, z, kind] = place;
  const cell = cells[cellAt(x, z)];
  if (cell && (en || fa) && kind !== 'district' && kind !== 'place') cell.names.push(place);
  if (en === 'Faculty of literature and humanities' && x === -308 && z === -394)
    cell.names.push([en, fa, x, z, 'university']);
}

// Register every intersected cell. A single streamed feature often spans more
// than one work cell; indexing it only by its first vertex misses crossings.
function register(points, type, record, pad = 0) {
  let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
  for (const [x, z] of points) {
    x0 = Math.min(x0, x);
    z0 = Math.min(z0, z);
    x1 = Math.max(x1, x);
    z1 = Math.max(z1, z);
  }
  const col = (x) => Math.min(SIZE - 1, Math.max(0, Math.floor(x / WIDTH + SIZE / 2)));
  const row = (z) => Math.min(SIZE - 1, Math.max(0, Math.floor(z / HEIGHT + SIZE / 2)));
  for (let r = row(z0 - pad); r <= row(z1 + pad); r++)
    for (let c = col(x0 - pad); c <= col(x1 + pad); c++) cells[r * SIZE + c][type].push(record);
}
for (let offset = 0; offset < pack.length;) {
  const length = pack.readUInt32LE(offset + 8);
  const data = gunzipSync(pack.subarray(offset + 12, offset + 12 + length));
  offset += 12 + length;
  const words = new Int16Array(data.buffer, data.byteOffset, data.byteLength / 2);
  for (const p of collisionLots(words)) register(p, 'lots', p);
  for (let i = 0; i < words.length;) {
    const kind = words[i] & 255, extra = words[i++] >>> 8, n = words[i++];
    if (kind === 16 || kind === 18) {
      const k = cellAt(words[i], words[i + 1]);
      assert.ok(k >= 0);
      const offset = k * 4 + (kind === 18 ? 2 : 0);
      footprints.writeUInt16LE(footprints.readUInt16LE(offset) + 1, offset);
    } else if (kind === 14 || kind === 15) {
      const p = Array.from({ length: n }, (_, j) => [words[i + j * 2], words[i + j * 2 + 1]]);
      if (kind === 15) register(p, 'waters', p);
      if (spansPackets(p)) grounds.push([kind, p]);
    } else if (kind <= 11) {
      const x = words[i], z = words[i + 1], a = words[i + 2], b = words[i + 3];
      const dx = a - x, dz = b - z, len = Math.hypot(dx, dz);
      if (len) {
        const half = widths[kind] * (extra && kind < 9 ? 0.73 : 1) / 2;
        register([[x, z], [a, b]], 'roads', { x, z, dx: dx / len, dz: dz / len, len, kind, half }, half + 1);
      }
    }
    i += n * 2;
  }
}

function roadDistance(r, x, z) {
  const t = Math.min(r.len, Math.max(0, (x - r.x) * r.dx + (z - r.z) * r.dz));
  return Math.hypot(x - r.x - t * r.dx, z - r.z - t * r.dz);
}
function clear(cell, x, z) {
  return Math.abs(x) < 30149 && Math.abs(z) < 23549 &&
    !cell.lots.some((p) => inside(x, z, p)) &&
    !cell.waters.some((p) => inside(x, z, p)) &&
    !cell.roads.some((r) => r.kind >= 7 && roadDistance(r, x, z) <= r.half);
}
function walkable(cell, k, x, z, dx, dz) {
  if (cellAt(x, z) !== k || cellAt(x + dx * 11, z + dz * 11) !== k) return false;
  for (let d = 0; d <= 11; d += 0.5)
    if (!clear(cell, x + d * dx, z + d * dz)) return false;
  return true;
}

function plan(k) {
  const cell = cells[k], [cx, cz] = centerOf(k);
  const paths = [];
  for (const r of cell.roads) {
    if (r.kind > 6 || r.len < 12) continue;
    const t = Math.max(6, Math.min(r.len - 6, (cx - r.x) * r.dx + (cz - r.z) * r.dz));
    const x = r.x + t * r.dx, z = r.z + t * r.dz;
    const score = Math.hypot(x - cx, z - cz) - Math.min(42, r.len) + (r.kind > 4 ? 12 : 0);
    paths.push({ r, t, score });
  }
  paths.sort((a, b) => a.score - b.score);
  // Store decimetre offsets from the cell centre and heading in milliradians.
  const record = (x, z, a, kind) => [
    Math.round(10 * (x - cx)), Math.round(10 * (z - cz)), Math.round(a * 1000), kind,
    cell.roads.length, cell.lots.length,
  ];
  let fallback;
  for (const { r, t } of paths) {
    for (const sign of [1, -1]) {
      const dx = r.dx * sign, dz = r.dz * sign;
      const x = r.x + r.dx * t - dx * 5.5, z = r.z + r.dz * t - dz * 5.5;
      const entry = record(x, z, Math.atan2(dx, -dz), r.kind);
      const angle = entry[2] / 1000;
      if (!walkable(cell, k, cx + entry[0] / 10, cz + entry[1] / 10, Math.sin(angle), -Math.cos(angle))) continue;
      fallback ??= entry;
      if (!cell.names.length) return fallback;
      if (r.kind < 2 || (sign === 1 ? r.len - t : t) < 10) continue;
      for (const side of [-1, 1]) {
        const u = Math.round(x + dx * 14 - side * dz * (r.half + 1.65));
        const v = Math.round(z + dz * 14 + side * dx * (r.half + 1.65));
        if (cellAt(u, v) !== k || !clear(cell, u, v)) continue;
        if (cell.roads.some((a) => roadDistance(a, u, v) < a.half + 0.75)) continue;
        let best, score = Infinity;
        for (const p of cell.names) {
          const d = Math.hypot(p[2] - u, p[3] - v);
          if (p[4] === 'street' && roadDistance(r, p[2], p[3]) > 7) continue;
          const cost = d + (p[4] === 'street' ? 45 : 0);
          if (cost < score) { best = p; score = cost; }
        }
        if (best) return [...entry, u, v, ...best];
      }
    }
  }
  if (fallback) return fallback;
  // Open terrain and isolated courtyards: seek a dry, clear sight line.
  for (let i = 0; i < 128; i++) {
    const angle = i * 2.399963, r = Math.sqrt(i / 128);
    const x = cx + Math.round(103 * r * Math.cos(angle));
    const z = cz + Math.round(80 * r * Math.sin(angle));
    const a = Math.round((i % 8) * Math.PI * 250) / 1000;
    if (walkable(cell, k, x, z, Math.sin(a), -Math.cos(a))) return record(x, z, a, 0);
  }
  // For a completely enclosed lot or water cell don't promise a land route.
  return record(cx, cz, 0, -1);
}
const atlas = new Array(TOTAL);
// Match public-facing businesses to one nearby building, never to the
// approximate street sign position. Do not assign multiple owners to a wall.
const shops = new Map();
const uses = new Set(['cafe', 'food', 'hotel', 'shop', 'hospital', 'cinema', 'theater', 'museum']);
function matchBusinesses(k) {
  const { names, lots } = cells[k];
  for (const [en, fa, x, z, kind] of names) {
    if (!uses.has(kind)) continue;
    let best = 12, selected;
    for (const lot of lots) {
      if (lot.length < 3) continue;
      const inLot = inside(x, z, lot);
      for (let i = 0; i < lot.length; i++) {
        const [u, v] = lot[i], [a, b] = lot[(i + 1) % lot.length];
        const dx = a - u, dz = b - v, l = dx * dx + dz * dz;
        if (l < 25) continue;
        const t = Math.min(1, Math.max(0, ((x - u) * dx + (z - v) * dz) / l));
        const score = Math.hypot(u + dx * t - x, v + dz * t - z) - (inLot ? 15 : 0);
        if (score < best) {
          best = score;
          selected = `${lot[0]},${lot[1]},${lot.length}`;
        }
      }
    }
    if (selected && (!shops.has(selected) || shops.get(selected).score > best))
      shops.set(selected, { score: best, label: [en, fa, kind] });
  }
}
let roads = 0, signed = 0, dry = 0;
for (const k of centerOut()) {
  const entry = atlas[k] = plan(k);
  if (ringOf(k) > 4) matchBusinesses(k);
  const [cx, cz] = centerOf(k);
  assert.equal(cellAt(cx + entry[0] / 10, cz + entry[1] / 10), k);
  if (entry[3] > 0) roads++;
  if (entry[3] >= 0) dry++;
  if (entry.length > 6) signed++;
}
await writeFile(new URL('../web/assets/cell-atlas.json', import.meta.url), JSON.stringify(atlas));
await writeFile(new URL('../web/assets/grid-buildings.bin', import.meta.url), footprints);
await writeFile(new URL('../web/assets/large-areas.json', import.meta.url), JSON.stringify(grounds));
const fronts = Object.fromEntries([...shops].map(([key, { label }]) => [key, label]));
await writeFile(new URL('../web/assets/shop-signs.json', import.meta.url), JSON.stringify(fronts));
console.log({ cells: atlas.length, roads, signed, dry, enclosed: TOTAL - dry, grounds: grounds.length, shops: shops.size });
