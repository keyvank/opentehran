// Street sections in the ordinary (non-landmark) neighbourhoods. Work from
// real road tangents and test the verge against intersecting ways and lots.
import { inside } from '../scenery.js';
import { height } from '../terrain.js';
import { nearTajrish } from '../tajrish-plan.js';

const widths = [0, 2, 5, 7, 9, 11, 13, 15, 16, 23, 4, 6];
export function verges(batch, roads, bins, eligible, clear, walks) {
  const spaces = [];
  if (!bins.size) return spaces;
  for (const [a, b, k, w] of eligible) {
    const dx = b[0] - a[0], dz = b[1] - a[1], length = Math.hypot(dx, dz);
    if (length < 11 || w < widths[k] || nearTajrish(...a)) continue;
    const c = dx / length, s = dz / length, half = w / 2;
    const seed = Math.abs(Math.imul(a[0], 19349663) ^ Math.imul(a[1], 73856093));
    const p = (t, r, h) => [a[0] + c * t - s * r, h, a[1] + s * t + c * r];
    const free = (t, r, margin = 0.34) => {
      const [x, , z] = p(t, r, 0);
      const lots = bins.get(Math.floor(x / 32) * 2048 + Math.floor(z / 32));
      if (lots?.some(poly => inside(x, z, poly))) return false;
      for (const [u, v, kind] of roads) {
        if (u === a && v === b) continue;
        const pad = widths[kind] / 2 + margin;
        if (x < Math.min(u[0], v[0]) - pad || x > Math.max(u[0], v[0]) + pad ||
            z < Math.min(u[1], v[1]) - pad || z > Math.max(u[1], v[1]) + pad) continue;
        const x1 = v[0] - u[0], z1 = v[1] - u[1];
        const f = Math.max(0, Math.min(1, ((x - u[0]) * x1 + (z - u[1]) * z1) / (x1*x1 + z1*z1 || 1)));
        if (Math.hypot(x - u[0] - x1*f, z - u[1] - z1*f) < pad) return false;
      }
      return true;
    };
    const strip = (key, l, end, r, width, y, rep = 2.8) => {
      const a = r - width / 2, b = r + width / 2;
      batch.quad(key, p(l,b,y), p(end,b,y), p(end,a,y), p(l,a,y), (end-l)/rep, 1);
    };
    const fence = (key, l, end, r, y, h, rep = 2.8) =>
      batch.quad(key, p(l,r,y), p(end,r,y), p(end,r,h), p(l,r,h), (end-l)/rep, 1);
    const avenue = k >= 4;
    const inset = avenue ? 6.7 : k === 2 ? 3.2 : 4.7;
    const end = length - inset;
    if (end < inset + 2) continue;
    for (const sign of [-1, 1]) {
      const drain = avenue || sign === (Math.abs(c) > Math.abs(s) ? Math.sign(c) : -Math.sign(s));
      const channel = sign * (half + 0.36);
      const stone = avenue ? 'avenueKerb' : 'laneKerb';
      // Recessed joob: pale concrete lips, dark narrow bed and small
      // driveway bridges. Keep the ends open for the junction mouths.
      if (drain) {
        strip('joob', inset, end, channel, 0.45, 0.025);
        for (const r of [channel - 0.26, channel + 0.26]) {
          strip(stone, inset, end, r, 0.15, 0.131);
          for (const edge of [-0.074, 0.074]) fence(stone, inset, end, r + edge, 0, 0.13);
        }
        for (let t = inset + 4; t < end - 1; t += 13) {
          strip('laneCoping', t - 0.9, t + 0.9, channel, 0.81, 0.145);
          fence('laneCoping', t - 0.9, t + 0.9, sign * (half - 0.045), 0.025, 0.144);
        }
      }
      if (length < 20) continue;
      const side = sign * (half + (avenue ? 1.09 : 0.87));
      // Pick a length of pavement on the building side of the tree and
      // utility line. Keep each walker on one block, out of junctions.
      if (walks && k >= 3 && sign === (seed % 2 ? 1 : -1) && end - inset >= 10) {
        const lateral = sign * (half + (avenue ? 2.02 : 1.76));
        const start = inset + 0.9 + (seed % 5) * 0.21;
        const [x, , z] = p(start, lateral, 0);
        const h = height(x, z);
        let last = start;
        for (let t = start; t < Math.min(end, start + 35); t += 1.5) {
          const [u, , v] = p(t, lateral, 0);
          if (!free(t, lateral, 0.62) || !clear(u, v) || Math.abs(height(u, v) - h) > (t - start) * 0.15 + 0.08)
            break;
          last = t;
        }
        if (last > start + 7) {
          const [u, , v] = p(last, lateral, 0);
          walks.push([x, z, u, v, 0.14]);
        }
      }
      // Mature street trees along the avenue, occasional smaller trees
      // in front of residential gardens. Avoid planting in the carriageway.
      const spacing = avenue ? 11 : 23;
      if (avenue || (seed + sign) % 3 !== 0) {
        for (let t = inset + 3 + seed % 5; t < end - 1; t += spacing) {
          if (!free(t, side)) continue;
          const [x, , z] = p(t, side, 0);
          if (clear(x, z)) batch.tree(x, z, (avenue ? 10 : 6) + ((seed + t) % 4), 'plane');
        }
      }
      if (avenue && k >= 5 && sign === -1 && seed % 3 !== 2) {
        // Painted steel pedestrian railing, like the Valiasr BRT rail.
        const r = sign * (half + 0.09);
        for (let t = inset; t + 3 <= end; t += 3) {
          if (!free(t + 1.5, r)) continue;
          for (const y of [0.31, 1.06]) fence('laneIron', t, t + 3, r, y, y + 0.073);
          fence('laneIron', t, t + 0.1, r, 0, 1.16);
          for (const j of [0, 1.5]) {
            const u = t + j;
            batch.quad('laneIron', p(u,r,1.1), p(u+0.08,r,1.1), p(u+0.83,r,0.31), p(u+0.75,r,0.31));
            batch.quad('laneIron', p(u+1.42,r,1.1), p(u+1.5,r,1.1), p(u+0.75,r,0.31), p(u+0.67,r,0.31));
          }
        }
      }
      if (!avenue && drain && seed % 4 !== 1) {
        // Sagging telecom drops in the narrow side streets. Only connect
        // supported spans and keep the lowest cable above vehicle height.
        const spans = Math.ceil((end - inset) / 33);
        let last;
        for (let j = 0; j <= spans; j++) {
          const t = inset + (end - inset) * j / spans;
          const [x, , z] = p(t, side, 0);
          if (!free(t, side) || !clear(x, z)) { last = undefined; continue; }
          batch.box('laneCoping', x, -0.1, z, 0.22, 7.72, 0.22);
          batch.box('metal', x, 6.93, z, 0.68, 0.09, 0.68);
          batch.box('metal', x, 2.3, z, 0.35, 0.51, 0.27);
          if (last !== undefined) for (const [r, h, sag] of [[side, 7.37, 0.59], [side + 0.17, 7, 0.86]]) {
            const wire = (f, y) => p(last + f * (t - last), r, h + y - 4 * sag * f * (1 - f));
            for (let m = 0; m < 5; m++) {
              const a = m / 5, b = (m + 1) / 5;
              batch.quad('wire', wire(a, 0), wire(b, 0), wire(b, 0.034), wire(a, 0.034));
            }
          }
          last = t;
        }
      }
      if (k < 3 || k > 5 || length < 27 || (seed + sign) % 4 === 0) continue;
      const r = sign * (half - 1.13);
      for (let t = inset + 4 + ((seed + sign * 2) & 7); t < end - 4; t += 12 + seed % 7) {
        if (![t - 2.3, t, t + 2.3].every(d => free(d, r, 1.25))) continue;
        const [x, , z] = p(t, r, 0);
        if (!clear(x, z)) continue;
        const slope = Math.atan((height(x+c, z+s) - height(x-c, z-s)) * 0.5);
        spaces.push({ x, z, c, s, yaw: Math.atan2(-sign*c, -sign*s), pitch: sign*slope,
          seed: (seed + Math.floor(t * 43) + sign) >>> 0 });
      }
    }
  }
  return spaces;
}
