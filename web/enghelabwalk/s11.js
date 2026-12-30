import { walks } from './street.js';

// 5.0–5.165 km: the last stretch of Enghelab and the diagonal approach to
// Imam Hossein Square. The two wall frames below follow mapped building
// edges in local OSM scene.pack (10 m block 4192–4244/-180–-202, and the
// 11 m corner block 4259–4241/-242–-268). The tilework, mihrab-like
// windows, grilles and paving motifs are original interpretations of the
// square's tiled religious architecture; proportions and colours are estimates.

const GROUND = 0.177;

// Wall frame: u runs left to right, d projects out towards the pavement;
// edges are ordered so (-s,c) is outside the building.
function face(b, x, z, a, t) {
  const w = Math.hypot(a - x, t - z), c = (a - x) / w, s = (t - z) / w;
  const p = (u, y, d) => [x + c * u - s * d, y, z + s * u + c * d];
  const quad = (key, u0, u1, y0, y1, d) =>
    b.quad(key, p(u0, y0, d), p(u1, y0, d), p(u1, y1, d), p(u0, y1, d));
  // A shallow prism: face at `out`, returned to `back` so raking views
  // read the moulding rather than a paper-thin sheet.
  function trim(key, u, y, width, h, out, back = 0) {
    const l = u - width / 2, r = u + width / 2;
    quad(key, l, r, y, y + h, out);
    if (out <= back) return;
    b.quad(key, p(l, y, back), p(r, y, back), p(r, y, out), p(l, y, out));
    b.quad(key, p(l, y + h, out), p(r, y + h, out), p(r, y + h, back), p(l, y + h, back));
    b.quad(key, p(l, y, out), p(l, y + h, out), p(l, y + h, back), p(l, y, back));
    b.quad(key, p(r, y, back), p(r, y + h, back), p(r, y + h, out), p(r, y, out));
  }
  return { b, w, p, quad, trim };
}

// Flat eight-kite star on a wall or paving plane (16 triangles).
function star(b, p, u, y, d, r, light, dark, phase = 0) {
  const pt = (i, rad) => p(
    u + r * rad * Math.cos(phase + i * Math.PI / 8),
    y + r * rad * Math.sin(phase + i * Math.PI / 8), d);
  for (let i = 0; i < 16; i += 2)
    b.quad(i % 4 ? light : dark, pt(0, 0), pt(i - 1, .52), pt(i, 1), pt(i + 1, .52));
}

function downpipe(e, u, y0, y1) {
  const { b, p } = e;
  b.rod('bronze', p(u, y0, .235), p(u, y1, .235), .045, .045, 7);
  b.rod('bronze', p(u, y0, .235), p(u, y0 - .15, .045), .045, .032, 6);
  for (let y = y0 + .55; y < y1 - .25; y += 1.18)
    b.rod('steel', p(u, y, .025), p(u, y, .241), .028, .028, 5);
}

// Two-storey tile-clad upper front on the mapped h=10 block. Its generic
// lower storey is left untouched; the new order begins above the first
// balcony/condenser head at 4.86 m.
function glazedFace(e, n, variant = 0) {
  const { b, w, p, quad, trim } = e, bay = w / n;
  trim('stoneRose', w / 2, 4.86, w, .26, .12);
  trim('bronze', w / 2, 5.12, w, .05, .175);
  trim('bronze', w / 2, 9.02, w, .05, .175);
  trim('stoneRose', w / 2, 9.07, w, .28, .13);
  trim('brick', w / 2, 9.35, w, .32, .10);
  trim('ivory', w / 2, 9.67, w, .07, .14);

  for (let i = 1; i < n; i++) {
    trim('stoneRose', i * bay, 5.14, .16, 3.88, .12, .02);
    trim('bronze', i * bay, 5.18, .05, 3.80, .155);
  }

  for (let i = 0; i < n; i++) {
    const uc = (i + .5) * bay, closed = (i + variant * 2) % 4 === 1;
    quad(variant ? 'faience' : 'teal', uc - 1.05, uc + 1.05, 5.44, 8.62, .07);
    quad(variant ? 'cobalt' : 'faience', uc - .91, uc + .91, 5.57, 8.49, .088);
    // Thin glazed fillets framing the stepped pointed opening.
    quad(variant ? 'jade' : 'azure', uc - .82, uc - .75, 5.60, 8.36, .096);
    quad(variant ? 'jade' : 'azure', uc + .75, uc + .82, 5.60, 8.36, .096);
    quad(variant ? 'jade' : 'azure', uc - .27, uc + .27, 8.25, 8.46, .096);
    // Stepped arch silhouette, three plain quads with no degenerate edge.
    quad('slate', uc - .68, uc + .68, 5.76, 7.42, .108);
    quad('slate', uc - .49, uc + .49, 7.42, 7.86, .108);
    quad('slate', uc - .29, uc + .29, 7.86, 8.20, .108);

    // Horizontal bronze lattice, then uprights a little further out.
    const bars = [[6.04, .68], [6.44, .68], [6.84, .68], [7.24, .68],
      [7.58, .48], [7.98, .28]];
    for (const [y, half] of bars)
      quad('bronze', uc - half, uc + half, y, y + .028, .116);

    if (closed) {
      // Paired timber shutters behind the arch grille, divided into slats.
      quad('umber', uc - .65, uc - .025, 5.78, 7.39, .112);
      quad('umber', uc + .025, uc + .65, 5.78, 7.39, .112);
      for (const x of [-.34, .34]) for (let k = 0; k < 5; k++) {
        const y = 5.94 + k * .27;
        quad('earth', uc + x - .25, uc + x + .25, y, y + .065, .115);
      }
    }

    quad('bronze', uc - .34, uc - .306, 5.77, 7.86, .124);
    quad('bronze', uc - .017, uc + .017, 5.77, 8.19, .124);
    quad('bronze', uc + .306, uc + .34, 5.77, 7.86, .124);

    if (!closed && i % 3 === 0) {
      // Warm lamp glimmer low behind the lattice.
      const lit = .112;
      b.quad('honey', p(uc, 6.72, lit), p(uc + .072, 6.52, lit),
        p(uc, 6.32, lit), p(uc - .072, 6.52, lit));
    }

    const light = ['teal', 'jade', 'cobalt', 'azure'][(i + variant) % 4];
    const dark = ['cobalt', 'teal', 'jade', 'teal'][(i + variant) % 4];
    star(b, p, uc, 8.82, .12, .19, light, dark, (i % 2) * Math.PI / 8);
  }
  downpipe(e, w - bay * .5, 5.2, 9.6);
}

// Taller pilgrim-hostel / ab-anbar front beside the mosque approach:
// porcelain ground, cobalt frames, turquoise stars and recessed arches.
function shrineFace(e, n) {
  const { b, w, p, quad, trim } = e, bay = w / n;
  trim('stoneRose', w / 2, 4.04, w, .30, .13);
  trim('bronze', w / 2, 4.34, w, .052, .185);
  trim('bronze', w / 2, 9.58, w, .052, .185);
  trim('stoneRose', w / 2, 9.63, w, .19, .14);
  trim('brick', w / 2, 9.82, w, .165, .10);
  trim('ivory', w / 2, 9.985, w, .05, .14);

  for (let i = 1; i < n; i++) {
    trim('brick', i * bay, 4.39, .30, 5.56, .13, .02);
    trim('stoneRose', i * bay, 4.34, .44, .12, .18);
    trim('bronze', i * bay, 4.42, .055, 5.50, .155);
  }

  for (let i = 0; i < n; i++) {
    const uc = (i + .5) * bay, shuttered = i % 4 === 2;
    quad('porcelain', uc - 1.50, uc + 1.50, 4.68, 9.58, .065);
    quad('cobalt', uc - 1.32, uc + 1.32, 4.86, 9.40, .082);
    quad('faience', uc - 1.12, uc + 1.12, 5.03, 9.23, .099);
    quad('jade', uc - .78, uc + .78, 5.28, 8.98, .112);
    // Recessed pointed niche, three stacked quads.
    quad('slate', uc - .60, uc + .60, 5.56, 7.95, .122);
    quad('slate', uc - .43, uc + .43, 7.95, 8.46, .122);
    quad('slate', uc - .25, uc + .25, 8.46, 8.83, .122);
    // Ornamental inner bead around the niche.
    quad('bronze', uc - .66, uc - .60, 5.48, 7.98, .126);
    quad('bronze', uc + .60, uc + .66, 5.48, 7.98, .126);
    quad('bronze', uc - .62, uc + .62, 5.48, 5.56, .126);
    // Bronze lattice; lower part reads as a timber screen on some bays.
    for (const [y, half] of [[5.98, .59], [6.42, .59], [6.86, .59],
      [7.30, .59], [7.72, .59], [8.20, .42], [8.62, .24]])
      quad('bronze', uc - half, uc + half, y, y + .03, .134);
    if (shuttered) {
      quad('earth', uc - .58, uc + .58, 5.59, 6.48, .128);
      for (let k = 0; k < 3; k++) {
        const y = 5.76 + k * .23;
        quad('umber', uc - .57, uc + .57, y, y + .055, .131);
      }
    }
    quad('bronze', uc - .30, uc - .266, 5.57, 8.44, .142);
    quad('bronze', uc - .017, uc + .017, 5.57, 8.82, .142);
    quad('bronze', uc + .266, uc + .30, 5.57, 8.44, .142);

    // Four flanking tile stars, two on each side of the niche.
    for (const side of [-1, 1]) for (const y of [6.15, 7.85]) {
      const light = ['teal', 'cobalt', 'jade', 'azure'][(i + side + 4) % 4];
      star(b, p, uc + side * .955, y, .115, .13,
        light, side > 0 ? 'ivory' : 'teal', (i + (side > 0 ? 1 : 0)) * Math.PI / 8);
    }
    // Small bronze lozenge above the niche crown.
    const cy = 9.10, cd = .116;
    b.quad('goldLight', p(uc, cy + .09, cd), p(uc + .10, cy, cd),
      p(uc, cy - .09, cd), p(uc - .10, cy, cd));
  }
  downpipe(e, bay, 4.45, 9.96);
}

// Tile frieze above the two balconies on the north face of the same block.
function northFrieze(e) {
  const { b, w, p, quad, trim } = e;
  trim('stoneRose', w / 2, 8.78, w, .18, .12);
  trim('bronze', w / 2, 8.96, w, .05, .17);
  quad('porcelain', .19, w - .19, 9.01, 10.02, .075);
  trim('bronze', w / 2, 9.99, w, .055, .14);
  trim('brick', w / 2, 10.045, w, .30, .10);
  trim('ivory', w / 2, 10.345, w, .06, .14);
  const n = 10, step = w / n;
  for (let i = 0; i < n; i++) {
    const uc = (i + .5) * step;
    const light = ['teal', 'cobalt', 'azure', 'jade'][i % 4];
    star(b, p, uc, 9.52, .115, .27, light,
      i % 2 ? 'ivory' : 'teal', (i % 2) * Math.PI / 8);
    if (i) trim('bronze', i * step, 9.24, .055, .54, .115);
  }
}

// Processional-star paving in the free building-side strip of the one
// existing walk in s11 (5072–5090 m), clear of the tactile band and drains.
function paving(b, { x, z, c, s, w, side }) {
  const v0 = side * .65;
  const p = (u, d) => [x + c * u - s * (v0 + d), GROUND, z + s * u + c * (v0 + d)];
  const poly = (key, pts) => {
    let area = 0;
    for (let i = 0; i < 4; i++) {
      const a = pts[i], t = pts[(i + 1) % 4];
      area += a[0] * t[1] - t[0] * a[1];
    }
    const mapped = pts.map(([u, d]) => p(u, d));
    if (area > 0) mapped.reverse();
    b.quad(key, ...mapped);
  };
  const rect = (key, u0, u1, d0, d1) =>
    poly(key, [[u0, d0], [u0, d1], [u1, d1], [u1, d0]]);

  const margin = .16, usable = w - margin * 2, count = 12, step = usable / count;
  const halfU = step / 2 - .018, halfD = .21, frame = .024;
  const colors = ['teal', 'jade', 'cobalt', 'azure'];
  for (let j = 0; j < count; j++) {
    const uc = -usable / 2 + step * (j + .5);
    const uL = uc - halfU, uR = uc + halfU;
    // Bronze frame with separated corners.
    rect('bronze', uL, uR, halfD - frame, halfD);
    rect('bronze', uL, uR, -halfD, -halfD + frame);
    rect('bronze', uL, uL + frame, -halfD + frame, halfD - frame);
    rect('bronze', uR - frame, uR, -halfD + frame, halfD - frame);

    const hiU = halfU - frame - .012, hiD = halfD - frame - .012;
    const r = .16, light = colors[j % 4], dark = colors[(j + 1) % 4];
    for (let i = 0; i < 16; i += 2) {
      const pt = (k, rad) => [uc + r * rad * Math.cos(k * Math.PI / 8),
        r * rad * Math.sin(k * Math.PI / 8)];
      poly(i % 4 ? light : dark, [pt(0, 0), pt(i - 1, .52), pt(i, 1), pt(i + 1, .52)]);
    }
    // Paired tapered processional blades, each split into three glazed bands.
    const blade = ['brick', 'stoneRose', 'teal'][j % 3];
    for (const sign of [-1, 1]) {
      const uN = sign * (r + .035), uF = sign * (hiU - .006);
      const wN = .085, wF = .018;
      for (let k = 0; k < 3; k++) {
        const f0 = [-1, -.33, .33][k], f1 = [-.33, .33, 1][k];
        poly(k === 1 ? 'ivory' : blade,
          [[uN, f0 * wN], [uF, f0 * wF], [uF, f1 * wF], [uN, f1 * wN]]);
      }
    }
  }
}

export function detail(b, q) {
  for (const run of walks)
    if (run.x > q.a[0] && run.x < q.b[0]) paving(b, run);
  // Same 10 m corner block, south frontage and its return to the side lane.
  glazedFace(face(b, 4228, -202, 4199, -201), 8, 0);
  glazedFace(face(b, 4244, -186, 4228, -202), 6, 1);
  // 11 m corner block facing the mosque approach.
  shrineFace(face(b, 4259, -242, 4258, -268), 6);
  northFrieze(face(b, 4242, -241, 4259, -242));
}
