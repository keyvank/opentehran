import { detailQuad, tiles } from './detail-atlas.js';

// All measurements are in the chosen street wall's frame. p(u,y,d) uses
// the same absolute floor datum as the shell, even on uphill streets.
export function shopFront({ batch, p, panel, art, ground, projects }, w, floor, style, text, signs) {
  const span = Math.min(w - 0.9, 8.6), left = (w - span) / 2, end = left + span;
  const closed = !text && style % 5 === 0;
  const id = closed ? 14 + ((style >> 5) & 1) : (style >> 4) % 14;
  const crown = Math.min(3.55, floor - 0.04);
  const head = Math.max(2, crown - (text ? 0.74 : 0.62));
  const base = Math.min(0, ground(left), ground(end));
  panel('laneIron', left, end, base, crown, 0.06);
  if (closed) {
    panel('laneShutter', left + 0.08, end - 0.08, base + 0.09, head, 0.1, 1, style & 64 ? 1 : 1.64);
    panel('metal', left, end, head - 0.13, head, 0.15);
  } else {
    // Paired views of the same kind of merchandise on wide shopfronts.
    // Keep on-site names in their own sign batch.
    const panes = !text && span > 5.8 && (id < 6 || id >= 10) ? 2 : 1;
    for (let i = 0; i < panes; i++) {
      const tile = id ^ i;
      const l = left + span * i / panes;
      panel('laneShop', l, l + span / panes, base + 0.15, head, 0.094,
        0.245, 0.245, 0.25 * (tile % 4) + 0.0025);
      const uv = batch.parts.laneShop.uv;
      for (let n = 1; n <= 7; n += 2) uv[uv.length - n] += (3 - Math.floor(tile / 4)) / 4 + 0.0025;
    }
    for (const x of [left, w / 2 - 0.045, end - 0.09])
      panel('laneIron', x, x + 0.09, base, head, 0.13);
    // Crates against the greengrocer's glass, behind the line of the meter.
    if (!text && id <= 1) {
      const x = id && panes === 2 ? w / 2 + 0.22 : left + 0.22;
      const y = Math.min(head - 1.22, ground(x + 0.86) + 0.09);
      art(tiles.fruit, x, x + 1.72, y, y + 1.19, 0.19);
    } else if (!text && panes === 2 && (style & 128)) {
      const l = style & 64 ? left : w / 2;
      panel('laneShutter', l + 0.07, l + span / 2 - 0.07, head - 0.49, head, 0.12, 1, 0.24);
    }
  }
  if (text) {
    signs.push({ text, corners: [
      p(left, head, 0.17), p(end, head, 0.17), p(end, crown, 0.17), p(left, crown, 0.17),
    ] });
  } else {
    const half = Math.min(span / 2 - 0.12, (crown - head) * 3.38);
    art(tiles.trade[id], w / 2 - half, w / 2 + half, head, crown, 0.17);
  }
  // Only cloth and its supporting arms project above the sidewalk.
  const out = style & 256 ? 0.62 : 0.82;
  if (closed || !projects(left, end, head - 0.34, out)) return;
  const stripe = (style >> 6) & 3;
  detailQuad(batch, tiles.cloth[stripe], p(left, head - 0.17, out), p(end, head - 0.17, out),
    p(end, head, 0.13), p(left, head, 0.13));
  art(tiles.hem[stripe], left, end, head - 0.34, head - 0.17, out);
  for (const u of [left + 0.11, end - 0.11])
    batch.quad('metal', p(u, head - 0.32, 0.13), p(u, head - 0.21, out),
      p(u, head - 0.17, out), p(u, head - 0.27, 0.13));
}

// A return cut from the same pattern as the balcony front; do not squeeze
// all six wrought-iron diamonds into a 60 cm end panel.
const returns = tiles.rail.map(([x, y, , h]) => [x, y, 72, h]);

export function upperFront(frame, w, floor, step, levels, style) {
  const { batch, p, panel, art, slab, projects } = frame;
  const bays = Math.round(w / 3.45), bay = w / bays;
  const index = (style >> 8) % bays;
  if (bays >= 2 && (style & 4)) {
    const mid = bay * (index + 0.5), half = Math.min(1.63, bay * 0.44);
    const l = mid - half, r = mid + half, out = style & 8 ? 0.76 : 0.56;
    const iron = (style >> 6) & 1;
    // Keep even the tallest buildings to two furnished landings.
    const count = levels > 2 && (style & 16) ? 2 : 1;
    for (let j = 0; j < count; j++) {
      const y = floor + step * j + 0.09;
      if (!projects(l, r, y - 0.18, out + 0.05)) continue;
      slab('laneCoping', l, r, y, out);
      panel('laneCoping', l, r, y - 0.18, y, out);
      art(tiles.rail[iron], l, r, y, y + 1.06, out);
      for (const u of [l, r]) detailQuad(batch, returns[iron],
        p(u, y, 0), p(u, y, out), p(u, y + 1.06, out), p(u, y + 1.06, 0));
      const use = ((style >> 10) + 3 * j) % 8;
      if (use <= 2) {
        const x = mid + (style & 128 ? -1 : 1) * (half - 0.68);
        art(tiles.flowers, x - 0.62, x + 0.62, y, y + 1.04, out - 0.19);
      } else if (use === 3) {
        art(tiles.kilim, mid - 0.58, mid + 0.58, y + 0.1, y + 1.08, out + 0.04);
      } else if (use === 4) {
        art(tiles.rack, mid - 1.04, mid + 1.04, y, y + 1.47, out - 0.23);
      } else if (use === 5) {
        // Reeded privacy glass set just behind the ironwork.
        art(tiles.glass, l, r, y + 0.03, y + 0.95, out - 0.05);
      }
    }
  }
  // A split-system condenser mounted beside the opposite end window.
  // Keep clear of the gas service pipe at the left jamb.
  if (w < 7 || !(style & 32)) return;
  const l = index < bays / 2 ? w - 1.46 : 0.44;
  const r = l + 1.02, y = floor + (levels > 2 && (style & 512) ? step : 0) + 0.13;
  if (!projects(l, r, y, 0.43)) return;
  art(tiles.fan, l, r, y, y + 0.71, 0.41);
  for (const u of [l, r]) batch.quad('laneCoping', p(u, y, 0), p(u, y, 0.41),
    p(u, y + 0.71, 0.41), p(u, y + 0.71, 0));
  slab('laneCoping', l, r, y + 0.71, 0.41);
  slab('metal', l, r, y, 0.41);
  panel('metal', r + 0.06, r + 0.11, y - 0.09, y + 0.9, 0.06);
  panel('metal', r, r + 0.11, y + 0.09, y + 0.14, 0.06);
}
