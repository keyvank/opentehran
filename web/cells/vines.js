// Koocheh gardens: rooted climbers and a broken fringe over the wall head.
import { graphic, inside, lambert, mats } from '../scenery.js';
import { shopLabel } from './frontages.js';

// One cutout sheet shared by every district. First the woody climbing stem,
// then three hanging sprays: plain, honeysuckle and orange trumpet vine.
function foliage(c) {
  let state = 385;
  const rand = () => ((state = Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
  const greens = ['#1e3c2a', '#2f5126', '#426b30', '#608536', '#84a342', '#adc45a'];
  const leaf = (x, y, angle, r, color) => {
    const u = Math.cos(angle) * r, v = Math.sin(angle) * r;
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + u * 0.22 - v * 0.8, y + v * 0.22 + u * 0.8, x + u, y + v);
    c.quadraticCurveTo(x + u * 0.34 + v * 0.57, y + v * 0.34 - u * 0.57, x, y);
    c.fill();
  };
  for (let tile = 0; tile < 4; tile++) {
    const mid = 96 + tile * 192, flowers = [];
    for (let i = 0; i < (tile ? 28 : 11); i++) {
      const side = rand() * 2 - 1;
      const start = tile ? rand() * 3 : 193;
      const end = tile ? 61 + rand() * (113 - 64 * side * side) : 12 + rand() * 66;
      let x = mid + side * (tile ? 69 : 6), y = start;
      for (let j = 1; j <= 20; j++) {
        const t = j / 20;
        c.strokeStyle = tile ? '#475228' : '#60472f';
        c.lineWidth = tile ? 1.4 : 3.8 - t * 2.7;
        c.beginPath();
        c.moveTo(x, y);
        x = mid + side * (tile ? 69 : 6 + 62 * t * t) + 5 * Math.sin(i + 8 * t);
        y = start + (end - start) * t;
        c.lineTo(x, y);
        c.stroke();
        if (!tile && t < 0.28 && i % 4) continue;
        const shade = Math.floor(rand() * 3) + (i % 3) + (y < 52 ? 1 : 0);
        leaf(x, y, j % 2 ? rand() * 1.3 : 3.3 - rand() * 1.5, 7 + rand() * 10, greens[shade]);
        if (tile > 1 && j === 8 && i % 3 === 0) flowers.push([x, y]);
      }
    }
    for (const [x, y] of flowers) for (let i = 0; i < 7; i++) {
      const angle = rand() * 4.2 - 0.5;
      leaf(x, y, angle, 6 + rand() * 8, tile === 2 ?
        (i % 2 ? '#f6ce69' : '#fff9ce') : (i % 2 ? '#ff9041' : '#e44329'));
    }
  }
}

function garden(batch, x, z, nx, nz, half, style, planter) {
  mats.vines ??= lambert(0xffffff, graphic(768, 192, foliage), { alphaTest: 0.35 });
  const p = (t, y, d) => [x + nz * t + nx * d, y, z - nx * t + nz * d];
  const h = 2.39 + (style % 5) * 0.09, root = half * (style & 8 ? 0.23 : -0.23);
  const w = Math.min(half * 0.76, 0.94);
  batch.quad('vines', p(root - w, -0.05, 0.07), p(root + w, -0.05, 0.07),
    p(w, h, 0.13), p(-w, h, 0.13), 0.25);
  const bloom = (style >> 5) % 4 === 0 ? (nz > 0 ? 3 : 2) : 1;
  const count = half > 1.35 ? 3 : 2;
  for (let i = 0; i < count; i++) {
    const l = half * (2 * i / count - 1) - (i ? 0.14 : 0);
    const r = half * (2 * (i + 1) / count - 1) + (i + 1 < count ? 0.14 : 0);
    const y = h - ((style >> (i + 2)) & 3) * 0.055;
    const depth = 0.23 + i * 0.057, low = y - 0.92 - ((style >> (i * 3)) & 7) * 0.115;
    const a = p(l, y, depth), b = p(r, y + 0.08, depth);
    const flip = (style >> (i + 11)) & 1;
    const u = flip ? -0.25 : 0.25, off = (flip + (i === 1 ? bloom : 1)) / 4;
    // Fold the top quarter back into the masonry; the remaining three
    // quarters droop down and in. Negative V wraps to the top of the atlas.
    batch.quad('vines', p(l, y - 0.08, 0), p(r, y, 0), b, a, u, -0.25, off);
    batch.quad('vines', p(l, low, 0.09), p(r, low + 0.15, 0.09), b, a, u, 0.75, off);
  }
  if (!planter) return;
  // Shallow, stone-lipped brick planting pocket only on a deep setback.
  const l = root - 0.48, r = root + 0.48;
  batch.quad('laneBrick', p(l, -0.06, 0.31), p(r, -0.06, 0.31), p(r, 0.26, 0.31), p(l, 0.26, 0.31), 0.45, 0.15);
  for (const t of [l, r])
    batch.quad('laneBrick', p(t, -0.06, 0), p(t, -0.06, 0.31), p(t, 0.26, 0.31), p(t, 0.26, 0), 0.15, 0.15);
  batch.quad('laneCoping', p(l, 0.26, 0.33), p(r, 0.26, 0.33), p(r, 0.26, 0), p(l, 0.26, 0));
  batch.quad('laneIron', p(l + 0.06, 0.27, 0.26), p(r - 0.06, 0.27, 0.26), p(r - 0.06, 0.27, 0), p(l + 0.06, 0.27, 0));
  batch.quad('vines', p(l, 0.64, 0.28), p(r, 0.74, 0.23), p(r, 0.22, 0.14), p(l, 0.22, 0.14), 0.25, 1, bloom / 4);
}

const widths = [0, 2, 5, 7, 9, 11, 13, 15, 16, 23, 4, 6];
function junction(roads, a, b, x, z, radius) {
  for (const [u, v, k] of roads) {
    if (u === a && v === b) continue;
    const pad = widths[k] / 2 + radius;
    if (x < Math.min(u[0], v[0]) - pad || x > Math.max(u[0], v[0]) + pad ||
        z < Math.min(u[1], v[1]) - pad || z > Math.max(u[1], v[1]) + pad) continue;
    const dx = v[0] - u[0], dz = v[1] - u[1];
    const t = Math.max(0, Math.min(1, ((x - u[0]) * dx + (z - u[1]) * dz) / (dx*dx + dz*dz || 1)));
    if ((x - u[0] - t*dx) ** 2 + (z - u[1] - t*dz) ** 2 < pad*pad) return true;
  }
  return false;
}

export function street(batch, roads, eligible, clear, bins) {
  if (!bins.size) return;
  const planted = new Set();
  const lot = (x, z) => bins.get(Math.floor(x / 32) * 2048 + Math.floor(z / 32))?.find(p => inside(x, z, p));
  for (const [a, b, k, width] of eligible) {
    if (k !== 2 && k !== 3) continue;
    const dx = b[0] - a[0], dz = b[1] - a[1], length = Math.hypot(dx, dz);
    if (length < 13) continue;
    const c = dx / length, s = dz / length;
    const seed = (Math.imul(a[0], 83492791) ^ Math.imul(b[1], 19349663)) >>> 0;
    const step = k === 2 ? 15 : 22;
    // Sparse probes just inside the building line. Only a hit can support a vine.
    for (let t = 5 + seed % step; t < length - 5; t += step) for (const side of [-1, 1]) {
      const d = side * (width / 2 + 6.5);
      const poly = lot(a[0] + c*t - s*d, a[1] + s*t + c*d);
      if (!poly || planted.has(poly) || shopLabel(poly)) continue;
      const style = Math.imul(Math.abs(poly[0][0] * 73 + poly[0][1] * 13), 0x9e3779b1) >>> 16;
      if (style % 4 === 0) continue;
      for (let i = 0; i < poly.length; i++) {
        let u = poly[i], v = poly[(i + 1) % poly.length];
        const along = (v[0] - u[0]) * c + (v[1] - u[1]) * s;
        if (Math.abs(along) < 8) continue;
        if (along * side > 0) [u, v] = [v, u];
        const w = Math.hypot(v[0] - u[0], v[1] - u[1]);
        if (Math.abs(along) < w * 0.92 || w > 36) continue;
        const nx = (u[1] - v[1]) / w, nz = (v[0] - u[0]) / w;
        // Reserve the gate, intercom, barred light and optional second drive
        // in street-houses.js, even if this turns out to be a side elevation.
        let l = style & 1 ? 4.78 : 2.52, r = w - (style & 1 ? 2.52 : 4.78);
        if (w > 14) {
          if (style & 1) l = w * 0.44 + 3.32;
          else r = w * 0.44 - 0.38;
        }
        if (r - l < 1.8) continue;
        const mid = (l + r) / 2, half = Math.min((r - l) / 2, 1.28 + (style >> 8) % 6 * 0.1);
        const x = u[0] + nz * mid, z = u[1] - nx * mid;
        const pos = (x - a[0]) * c + (z - a[1]) * s;
        const gap = side * ((z - a[1]) * c - (x - a[0]) * s) - width / 2;
        const setback = gap - half * Math.abs(nx*c + nz*s);
        if (Math.abs(pos - t) > 8 || pos < 5 + half || pos > length - 5 - half ||
            gap > 7 || setback < (k === 2 ? 1.4 : 2.45) || !inside(x - nx*0.1, z - nz*0.1, poly)) continue;
        const free = t => {
          const a = x + nz * t, b = z - nx * t;
          // Leave a metre of breathing room in front of recessed corners.
          return !lot(a + nx, b + nz) && !lot(a + nx * 0.05, b + nz * 0.05) && !lot(a + nx * 0.36, b + nz * 0.36) &&
            clear(a, b) && clear(a + nx * 0.36, b + nz * 0.36);
        };
        if (!free(0) || !free(-half) || !free(half) || junction(roads, a, b, x, z, half + 1.4)) continue;
        garden(batch, x, z, nx, nz, half, style, setback > 3 && (style & 16));
        planted.add(poly);
        if (planted.size >= 32) return;
        break;
      }
    }
  }
}
