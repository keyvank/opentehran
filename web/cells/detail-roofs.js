import { inside } from '../scenery.js';
import { detailQuad, tiles } from './detail-atlas.js';

// A re-entrant corner can pass through the middle of a proposed roof room
// even if all four corners test inside. Check the nearest edge as well.
function fits(points, x, z, radius) {
  if (!inside(x, z, points)) return false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const u = x - points[j][0], v = z - points[j][1];
    const dx = points[i][0] - points[j][0], dz = points[i][1] - points[j][1];
    const f = Math.max(0, Math.min(1, (u * dx + v * dz) / (dx * dx + dz * dz || 1)));
    if ((u - dx * f) ** 2 + (v - dz * f) ** 2 < radius * radius) return false;
  }
  return true;
}

const octagon = Array.from({ length: 8 }, (_, i) => [
  0.66 * Math.sin(i * Math.PI / 4), 0.66 * Math.cos(i * Math.PI / 4),
]);

export function roofPlant(batch, points, x, z, y, style) {
  // Choose at most one installation per roof, including on narrow parcels.
  const kind = style % 9;
  if (kind === 1 || kind === 4) return;
  if (kind % 3 === 0) {
    if (!fits(points, x, z, 2.34)) return;
    batch.box('laneCoping', x, y, z, 3.2, 2.16, 3);
    batch.box('metal', x, y + 2.16, z, 3.38, 0.14, 3.2);
    const s = style & 1 ? 1 : -1;
    const p = (a, b) => [x + a * s, y + b, z + 1.52 * s];
    detailQuad(batch, tiles.door, p(-0.88, 0.02), p(0.25, 0.02), p(0.25, 2.02), p(-0.88, 2.02));
  } else if (kind === 7) {
    if (!fits(points, x, z, 0.94)) return;
    batch.box('metal', x, y, z, 1.29, 0.25, 1.29);
    const bottom = octagon.map(([u, v]) => [x + u, y + 0.25, z + v]);
    const top = octagon.map(([u, v]) => [x + u, y + 1.84, z + v]);
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      detailQuad(batch, tiles.tank, bottom[i], bottom[j], top[j], top[i]);
    }
    for (const i of [1, 3, 5]) batch.quad('laneCoping', top[0], top[i], top[i + 1], top[i + 2]);
    batch.floor('metal', x, z, 0.46, 0.46, y + 1.86);
  } else {
    const duct = !!(style & 32);
    if (!fits(points, x, z, duct ? 1.72 : 0.92)) return;
    batch.box('metal', x, y, z, 1.27, 0.35, 1.27);
    // Koler-e abi: blue louvred sides, pale cap and a short return duct.
    const low = y + 0.35, high = y + 1.47;
    for (const s of [-1, 1]) {
      const u = x + s * 0.57, v = z + s * 0.57;
      const a = x - s * 0.57, b = z - s * 0.57;
      detailQuad(batch, tiles.cooler, [a, low, v], [u, low, v], [u, high, v], [a, high, v]);
      detailQuad(batch, tiles.cooler, [u, low, v], [u, low, b], [u, high, b], [u, high, v]);
    }
    batch.floor('laneCoping', x, z, 1.23, 1.23, high);
    if (duct) batch.box('laneCoping', x + 1.08, y, z, 1.04, 0.86, 0.65);
  }
}
