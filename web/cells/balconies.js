import { detailQuad, tiles } from './detail-atlas.js';
import { streetFace } from './frontages.js';

// Some shop shells in frontage_shells.json carry a whole bespoke elevation
// (e.g. Keshvardoust and the Roudaki hotel), not just a ground-floor sign.
const dressed = new Set([
  '-214,336', '-301,74', '-38,704', '600,-712', '607,628', '869,-598', '814,-31', '862,212',
]);

// Two diamonds on the short returns. Fold the top border of the kilim
// back over the handrail; leave the fringe on the hanging part.
const ends = tiles.rail.map(([x, y, , h]) => [x, y, 134, h]);
const [kx, ky, kw, kh] = tiles.kilim;
const fold = [kx, ky, kw, 20], rug = [kx, ky + 16, kw, kh - 16];

export function block(batch, points, h, seed, mapped) {
  const levels = mapped?.levels ?? Math.round(h / 3);
  const style = Math.imul(seed, 0x85ebca6b) >>> 0, variant = style >>> 28;
  // Two stacked, four single, four cloth-only and six plain in sixteen.
  if (levels < 3 || variant >= 10 || dressed.has(String(points[0]))) return;
  const face = mapped?.front || streetFace(points, false, batch.parts.street?.pos ?? []);
  if (!face || face.gap < 1.45) return;

  // The same whole number of 1/4-texture bays as the extruded wall, even
  // where the kerb-facing edge runs opposite to the polygon winding.
  const { a, length, nx, nz, gap } = face;
  const bays = Math.max(1, Math.round(length / (mapped ? 3.45 : 3))), bay = length / bays;
  const step = mapped ? (h - mapped.floor) / (levels - 1) : h / levels;
  const mid = (((style >>> 12) % bays) + 0.5) * bay;
  const half = Math.min(1.58, bay * 0.45), l = mid - half, r = mid + half;
  const p = mapped?.p || ((u, y, d) => [a[0] + nz * u + nx * d, y, a[1] - nx * u + nz * d]);
  const art = (tile, left, right, y, top, d) =>
    detailQuad(batch, tile, p(left, y, d), p(right, y, d), p(right, top, d), p(left, top, d));

  // Above the shop fascia and its transom. Leave an extra storey for the
  // fanlights of the taller commercial podiums. A gap of 25 is unverified.
  const first = levels >= 7 ? 3 : 2;
  const count = Math.min(levels - first, variant < 2 || variant >= 8 ? 2 : 1);
  const out = gap === 25 ? 0.48 : style & 64 ? 0.8 : 0.65;
  const pale = a[1] < -3900 ? 3 : a[1] > 2900 ? 1 : 2;
  const iron = ((style >>> 8) & 3) < pale ? 1 : 0;
  const sunny = nz > 0.45 || nx < -0.5;
  const stripe = (style >>> 16) & 3;
  for (let j = 0; j < count; j++) {
    const floor = (first + j) * step + (mapped ? mapped.floor - step : 0);
    if (variant < 6) {
      // Closed stone nosing and dark soffit, visible looking up the alley.
      const base = floor + 0.13, deck = base + 0.19, rail = deck + 1.03;
      batch.quad('metal', p(l, base, 0), p(r, base, 0), p(r, base, out), p(l, base, out));
      batch.quad('laneCoping', p(l, deck, out), p(r, deck, out), p(r, deck, 0), p(l, deck, 0));
      batch.quad('laneCoping', p(l, base, out), p(r, base, out), p(r, deck, out), p(l, deck, out));
      art(tiles.rail[iron], l, r, deck, rail, out);
      for (const u of [l, r]) {
        batch.quad('laneCoping', p(u, base, 0), p(u, base, out), p(u, deck, out), p(u, deck, 0));
        const screen = (style & 128) && u === (style & 32 ? l : r);
        const top = screen ? rail + 0.61 : rail;
        detailQuad(batch, screen ? tiles.glass : ends[iron],
          p(u, deck, 0), p(u, deck, out), p(u, top, out), p(u, top, 0));
      }

      const use = ((style >>> 19) + j * 3) % 8;
      const x = mid + (style & 1024 ? 1 : -1) * (half - 0.66);
      if (use < 3) {
        art(tiles.flowers, x - 0.61, x + 0.61, deck, deck + 1.18, out - 0.16);
      } else if (use < 5) {
        const left = mid - 0.58, right = mid + 0.58, y = rail + 0.024;
        detailQuad(batch, fold, p(left, y, out + 0.04), p(right, y, out + 0.04),
          p(right, y, out - 0.08), p(left, y, out - 0.08));
        art(rug, left, right, y - 1.04, y, out + 0.04);
      } else if (use === 5) {
        art(tiles.rack, mid - 1.04, mid + 1.04, deck, deck + 1.52, out - 0.22);
      }
    }

    // Striped sayeban, usually on a south or west exposure. Only the
    // highest landing needs cloth when another slab shades the lower one.
    if (variant < 6 && (j + 1 < count || (!sunny && !(style & 2048)))) continue;
    const head = floor + step * 0.92, edge = head - (sunny ? 0.47 : 0.31);
    const depth = out + (variant < 6 ? 0.11 : 0);
    detailQuad(batch, tiles.cloth[stripe], p(l, edge, depth), p(r, edge, depth),
      p(r, head, 0), p(l, head, 0));
    art(tiles.hem[stripe], l, r, edge - 0.17, edge, depth);
  }
}
