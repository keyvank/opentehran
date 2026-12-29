// The street pack stores a polygon in the packet containing its first vertex.
// Large lakes and parks can extend well beyond the player's loaded 3×3 packets.
import { ShapeUtils, Vector2 } from '../vendor/three.module.min.js';
const TILE = 384;
const patches = new Map(), split = new Set();
const id = (k, p) => `${k}:${p[0]}:${p[1]}:${p.length}`;

export function spansPackets(points) {
  const [x, z] = points[0].map((n) => (Math.floor(n / TILE) + 0.5) * TILE);
  return points.some(([a, b]) => Math.abs(a - x) > 540 || Math.abs(b - z) > 540);
}

export async function loadGrounds() {
  const response = await fetch('/assets/large-areas.json');
  if (!response.ok) return;
  for (const [kind, points] of await response.json()) {
    const triangles = ShapeUtils.triangulateShape(points.map(([x, z]) => new Vector2(x, z)), []);
    if (!triangles.length) continue;
    split.add(id(kind, points));
    for (const indices of triangles) {
      const tri = indices.map((i) => points[i]);
      const xs = tri.map(([x]) => Math.floor(x / TILE));
      const zs = tri.map(([, z]) => Math.floor(z / TILE));
      for (let u = Math.min(...xs); u <= Math.max(...xs); u++) {
        for (let v = Math.min(...zs); v <= Math.max(...zs); v++) {
          const key = `${u},${v}`;
          if (!patches.has(key)) patches.set(key, []);
          patches.get(key).push([kind, tri]);
        }
      }
    }
  }
}

export const segmented = (kind, points) => split.has(id(kind, points));

function clip(poly, axis, edge, sign) {
  const out = [];
  let a = poly.at(-1);
  for (const b of poly) {
    const da = sign * (a[axis] - edge), db = sign * (b[axis] - edge);
    if (da * db < 0) {
      const t = da / (da - db);
      const p = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
      p[axis] = edge;
      out.push(p);
    }
    if (db >= 0) out.push(b);
    a = b;
  }
  return out;
}

export function groundPatches(tile, batch) {
  for (const [kind, triangle] of patches.get(tile.key) || []) {
    let poly = triangle;
    for (const [axis, n] of [tile.u, tile.v].entries()) {
      poly = clip(poly, axis, n * TILE, 1);
      poly = clip(poly, axis, (n + 1) * TILE, -1);
    }
    if (poly.length < 3) continue;
    const key = kind === 14 ? 'grass' : 'water';
    const data = (batch.parts[key] ??= { pos: [], uv: [], idx: [] });
    const start = data.pos.length / 3;
    for (const [x, z] of poly) {
      data.pos.push(x, 0.014, z);
      data.uv.push(x / 6, z / 6);
    }
    for (let i = 2; i < poly.length; i++) data.idx.push(start, start + i, start + i - 1);
  }
}
