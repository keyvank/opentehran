// Small insets in roadside.js's herringbone and verges.js's open joob.
import { graphic, inside, lambert, mats } from '../scenery.js';
import { height } from '../terrain.js';
import { nearTajrish } from '../tajrish-plan.js';

const widths = [0, 2, 5, 7, 9, 11, 13, 15, 16, 23, 4, 6];
const GRATE = 4, HATCH = 6;
const fits = (p, d) => Math.floor((p - d) / 32) === Math.floor((p + d) / 32);

// Eight 256 x 128 stamps. Bake the joints, handles and relief once, rather
// than adding a strip of geometry per tile, anti-slip ridge or grate slot.
function finishes(c) {
  const rect = (ink, x, y, w, h) => {
    c.fillStyle = ink;
    c.fillRect(x, y, w, h);
  };
  const recess = '#292926';
  for (let id = 0; id < 8; id++) {
    c.save();
    c.translate((id & 1) * 256, (id >> 1) * 128);
    rect('#554e44', 0, 0, 256, 128);
    if (id < 2) {
      // Small precast squares with an inlaid lozenge course.
      const accent = id ? '#58776e' : '#a05942';
      for (let y = 0; y < 128; y += 32) for (let x = 0; x < 256; x += 32) {
        const band = y === 32 || y === 64;
        rect('#d6c6ab', x + 1, y + 1, 30, 30);
        rect(band ? accent : '#ad9f89', x + 2, y + 3, 29, 28);
        c.save();
        c.translate(x + 16, y + 16);
        c.rotate(Math.PI / 4);
        rect(band ? '#e5d7ba' : '#bcae97', -10, -10, 20, 20);
        if (band) rect(accent, -5, -5, 10, 10);
        c.restore();
      }
    } else if (id < GRATE) {
      // Replaced slabs: grooved traction blocks or a patched cement pour.
      for (let x = 0; x < 256; x += 64) for (const y of [0, 64]) {
        rect('#ccc1ac', x + 1, y + 1, 62, 62);
        rect(x === 64 && y ? '#94877a' : '#ada596', x + 3, y + 3, 60, 60);
        if (id === 2) for (let i = 9; i < 62; i += 9) {
          rect('#7e7567', x + i, y + 6, 3, 52);
          rect('#cdc4b2', x + i + 3, y + 6, 2, 52);
        }
      }
      if (id === 3) {
        c.beginPath();
        c.moveTo(184, 0);
        for (const [x, y] of [[167, 24], [170, 29], [141, 45], [137, 55], [128, 62],
          [141, 56], [144, 48], [174, 30], [170, 23]]) c.lineTo(x, y);
        c.fillStyle = '#514c43';
        c.fill();
      }
    } else if (id < HATCH) {
      const steel = id === GRATE ? '#6d7069' : '#885f46';
      rect(steel, 4, 4, 248, 120);
      for (const y of [11, 68]) for (let x = 12; x < 242; x += 13) {
        rect('#afa995', x, y, 9, 50);
        rect('#181a19', x, y, 7, 47);
      }
      rect('#c1ae92', 5, 62, 246, 2);
    } else {
      // Twin cast service doors in a stone surround, off the asphalt.
      rect('#b9b1a1', 3, 3, 250, 122);
      rect(recess, 11, 10, 234, 108);
      for (const x of [15, 130]) {
        rect(id === HATCH ? '#515956' : '#67554b', x, 14, 111, 100);
        for (let i = 0; i < 8; i++) for (let j = 0; j < 7; j++) {
          const u = x + 6 + 13 * i, v = 19 + 10 * j + (i % 2) * 4;
          rect('#292b28', u, v, 8, 5);
          rect('#878477', u, v, 8, 3);
        }
        rect('#989383', x + 38, 95, 35, 11);
        rect(recess, x + 38, 95, 35, 8);
      }
    }
    c.restore();
  }
  c.globalCompositeOperation = 'multiply';
  c.globalAlpha = 0.31;
  c.drawImage(mats.walk.map.image, 0, 0, 512, 512);
}

// The footprint bins and the terrain use the same grid. Index other ways
// (including their paving) and existing tree trunks in it, without mutating it.
function obstacles(roads, trees) {
  const grid = new Map();
  function add(a, b, pad) {
    const dx = b[0] - a[0], dz = b[1] - a[1];
    const line = { a, b, pad, dx, dz, inv: 1 / (dx * dx + dz * dz || 1) };
    const l = Math.floor((Math.min(a[0], b[0]) - pad) / 32);
    const t = Math.floor((Math.min(a[1], b[1]) - pad) / 32);
    for (let i = l; i * 32 <= Math.max(a[0], b[0]) + pad; i++) {
      for (let j = t; j * 32 <= Math.max(a[1], b[1]) + pad; j++) {
        const key = i * 2048 + j;
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key).push(line);
      }
    }
  }
  for (const [a, b, k] of roads) {
    const margin = k >= 3 && k <= 6 ? 1.8 + (k - 3) * 0.48 : 0.9;
    add(a, b, widths[k] / 2 + margin);
  }
  for (const tree of trees ?? []) add(tree, tree, 0.23);
  return grid;
}

export function street(batch, roads, eligible, clear, bins) {
  if (!eligible.length || !bins.size) return;
  const nearby = obstacles(roads, batch.trees);
  let left = 500;
  for (const [a, b, k, w] of eligible) {
    if (k < 2 || k > 6 || w < widths[k] || nearTajrish(...a)) continue;
    const dx = b[0] - a[0], dz = b[1] - a[1], length = Math.hypot(dx, dz);
    const avenue = k >= 4, inset = avenue ? 6.7 : k === 2 ? 3.2 : 4.7;
    const end = length - inset;
    if (end <= inset + 5) continue;
    const c = dx / length, s = dz / length;
    const seed = Math.imul(a[0], 19349663) ^ Math.imul(a[1], 73856093);
    const district = (Math.floor(a[0] / 480) ^ Math.floor(a[1] / 480)) & 1;
    const wetSide = Math.abs(c) > Math.abs(s) ? Math.sign(c) : -Math.sign(s);

    for (const sign of [-1, 1]) {
      const drain = avenue || sign === wetSide;
      const stamp = (id, t, offset, span, depth) => {
        if (!left) return;
        const r = sign * (w / 2 + offset);
        const x = a[0] + c * t - s * r, z = a[1] + s * t + c * r;
        // This atlas isn't in groundGroup's drape list. Keep the four corners
        // in one terrain triangle, including the SW–NE diagonal on steep roads.
        const u = span / 2, v = depth / 2;
        if (!fits(x, Math.abs(c) * u + Math.abs(s) * v) ||
            !fits(z, Math.abs(s) * u + Math.abs(c) * v) ||
            !fits(x + z, Math.abs(c + s) * u + Math.abs(c - s) * v)) return;
        const key = Math.floor(x / 32) * 2048 + Math.floor(z / 32);
        const radius = Math.hypot(u, v);
        for (const way of nearby.get(key) ?? []) {
          if (way.a === a && way.b === b) continue;
          const dx = x - way.a[0], dz = z - way.a[1];
          const f = Math.max(0, Math.min(1, (dx * way.dx + dz * way.dz) * way.inv));
          if ((dx - f * way.dx) ** 2 + (dz - f * way.dz) ** 2 < (way.pad + radius) ** 2) return;
        }
        let y = 0.022;
        if (id >= GRATE && id < HATCH) {
          // The long kerb faces interpolate between their endpoints. Omit
          // the grate if they diverge from the draped bed over a crest.
          const grade = d => height(x + c * (d - t), z + s * (d - t));
          const f = (t - inset) / (end - inset);
          const delta = grade(inset) * (1 - f) + grade(end) * f - height(x, z);
          if (Math.abs(delta) > 0.04) return;
          y = 0.104 + delta;
        }
        const p = (i, j) => [x + c * i - s * j, y, z + s * i + c * j];
        const corners = [p(-u, v), p(u, v), p(u, -v), p(-u, -v)];
        for (const lot of bins.get(key) ?? []) {
          if (inside(x, z, lot) || corners.some(([u, , v]) => inside(u, v, lot))) return;
        }
        if (!clear(x, z)) return;
        mats.footways ??= lambert(0xffffff, graphic(512, 512, finishes));
        // Crop to half a panel beside the guide. Inset every UV by two texels.
        const h = id < GRATE && depth < 0.6 ? 60 : 124;
        const bottom = 1 - ((1 + (id >> 1)) * 128 - 2) / 512;
        batch.quad('footways', ...corners, 252 / 512, h / 512, ((id & 1) * 256 + 2) / 512);
        const uv = batch.parts.footways.uv;
        for (let i = uv.length - 7; i < uv.length; i += 2) uv[i] += bottom;
        left--;
      };

      // One treatment per selected 13 m bay. Keep the 1.8 m aprons on the
      // bridge centreline, the grates in open water and hatches to one side.
      for (let t = inset + 4; t < end - 1; t += 13) {
        if (!left) return;
        const roll = Math.imul(seed + sign * 71 + Math.floor(t * 43), 0x9e3779b1) >>> 16;
        const pick = roll % 10, variant = (roll >> 6) & 1;
        if (drain && (k === 2 || pick < 3)) {
          if (pick < 5) stamp(GRATE + variant, t - 2.2, 0.36, 0.83, 0.36);
        } else if (pick === 3 || pick === 4) {
          stamp(HATCH + variant, t - 2, avenue ? 1.98 : drain ? 1.29 : 0.47, 0.84, 0.45);
        } else if (pick >= 5 && pick < 9) {
          const colour = (roll >> 9) % 4 === 0 ? 1 - district : district;
          const tile = roll & 256 ? 2 + variant : colour;
          if (avenue) {
            // Leave the existing single/double yellow guide completely clear.
            stamp(tile, t, 1.04, 1.8, 0.54);
            stamp(tile, t, k === 4 ? 1.99 : 2.2, 1.8, k === 4 ? 0.5 : 0.94);
          } else if (drain) stamp(tile, t, 1.24, 1.8, 0.94);
          else stamp(tile, t - 1.1, 0.46, 1.55, 0.8);
        }
      }
    }
  }
}
