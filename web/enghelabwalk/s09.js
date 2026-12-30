import { walks } from './street.js';

// Enghelab, 4.0–4.5 km: Pol-e Choobi to the Fire Station approach.
// Wall edges and storey bytes are scene.pack lots facing the measured avenue;
// local suppliers/pins from search.gz include Jafari Trading (3422,-151),
// Bank Melli (3501,-191), the barbari bakery (3538,-195), the woven-mat shop
// (3505,-198), and the Post Bank / pharmacy pair north of the road. The timber
// orosi screens, tile spandrels, corbelled cornices and woven-bridge pavement
// borders are original interpretations of Tehran's brick-and-tile shop rows
// and the old wooden-bridge name; dimensions and patterns are estimates.

const GRADE = .177;

// Work in the plane of one actual map edge. (-dz,dx) must point to the street;
// v projects out from the wall into the pavement air above y=3.5.
function wall(ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz);
  const c = dx / len, s = dz / len, nx = -s, nz = c;
  return {
    len,
    p: (u, y, v) => [ax + c * u + nx * v, y, az + s * u + nz * v],
  };
}

const front = (b, w, key, u0, u1, y0, y1, v, back = v) => {
  const { p } = w;
  b.quad(key, p(u0, y0, v), p(u1, y0, v), p(u1, y1, v), p(u0, y1, v));
  if (back === v) return;
  b.quad(key, p(u0, y0, back), p(u1, y0, back), p(u1, y0, v), p(u0, y0, v));
  b.quad(key, p(u0, y1, back), p(u1, y1, back), p(u1, y1, v), p(u0, y1, v));
  b.quad(key, p(u0, y0, back), p(u0, y0, v), p(u0, y1, v), p(u0, y1, back));
  b.quad(key, p(u1, y0, back), p(u1, y0, v), p(u1, y1, v), p(u1, y1, back));
};

// A shallow projecting trim box. Usually only the sill, hood and cornice
// courses need closed returns; flat frames use the front() helper above.
function trim(b, w, key, u0, u1, y0, y1, out, back = 0) {
  front(b, w, key, u0, u1, y0, y1, out, back);
}

// A kite/lozenge on a wall plane from centre, half-width and half-height.
function lozenge(b, w, key, u, y, hu, hv, v) {
  const { p } = w;
  b.quad(key, p(u, y + hv, v), p(u + hu, y, v), p(u, y - hv, v), p(u - hu, y, v));
}

// Brick dentil cornice just below the packet parapet. All walls in this
// section are high enough for the bed to clear the first-floor attached
// balconies (highest rail about y=4.8); no existing shop sign is touched.
function cornice(b, w, h) {
  const l = .10, r = w.len - .10, top = h - .40;
  trim(b, w, 'brick', l, r, top - .46, top - .28, .105, 0);
  const n = Math.max(2, Math.round((r - l) / .70)), step = (r - l) / n;
  const dw = Math.min(.24, step * .45);
  for (let i = 0; i < n; i++) {
    const u = l + (i + .5) * step;
    front(b, w, i % 3 ? 'stoneRose' : 'ivory',
      u - dw / 2, u + dw / 2, top - .34, top - .15, .200);
  }
  trim(b, w, 'stoneRose', l - .04, r + .04, top - .13, top - .02, .240, 0);
  trim(b, w, 'ivory', l - .08, r + .08, top - .02, top + .09, .310, 0);
  front(b, w, 'bronze', l - .08, r + .08, top + .09, top + .12, .316);
}

// A tile-and-brick spandrel band. Flat graphics sit a few centimetres proud
// of the wall skin, avoiding z-fighting with the packet's rendered masonry.
function tileBand(b, w, y0) {
  const l = .20, r = w.len - .20, y1 = y0 + .60;
  front(b, w, 'brick', l, r, y0, y1, .030);
  front(b, w, 'ivory', l, r, y0, y0 + .045, .050);
  front(b, w, 'ivory', l, r, y1 - .045, y1, .050);
  front(b, w, 'bronze', l, r, y0 + .047, y0 + .060, .056);
  front(b, w, 'bronze', l, r, y1 - .060, y1 - .047, .056);
  const n = Math.max(2, Math.round((r - l) / 1.62)), step = (r - l) / n;
  const cy = (y0 + y1) / 2;
  for (let i = 0; i < n; i++) {
    const u = l + (i + .5) * step;
    if (i % 2 === 0) {
      const hw = Math.min(.32, step * .22);
      front(b, w, 'stoneRose', u - hw - .04, u + hw + .04, y0 + .08, y1 - .08, .055);
      front(b, w, 'faience', u - hw, u + hw, y0 + .115, y1 - .115, .072);
      const s = .072;
      front(b, w, 'goldLight', u - s, u + s, cy - s, cy + s, .090);
    } else {
      const hu = step * .30, hv = (y1 - y0) * .34;
      lozenge(b, w, 'ivory', u, cy, hu, hv, .058);
      lozenge(b, w, i % 4 === 1 ? 'teal' : 'cobalt', u, cy,
        hu * .70, hv * .72, .072);
      lozenge(b, w, i % 4 === 1 ? 'stoneRose' : 'ivory', u, cy,
        hu * .26, hv * .26, .084);
    }
  }
}

// Timber orosi bay: deep reveal, two tall dark glazed leaves, five coloured
// transom lights, brass lozenges and a stone sill with small timber brackets.
function orosi(b, w, u, y0, width, phase) {
  const { p } = w;
  const half = width / 2, l = u - half, r = u + half, y1 = y0 + 1.48;
  const dBack = .082, dPane = .104, dDetail = .116, dWood = .186;
  // Backing reveal and glass planes.
  front(b, w, 'slate', l + .025, r - .025, y0 + .02, y1 - .02, dBack);
  const hinge = l + .15, end = r - .15, mid = u;
  const tTop = y1 - .125, tBot = tTop - .30;
  const bBot = y0 + .125, bTop = tBot - .055;
  const mw = .032;
  front(b, w, 'cobalt', hinge, mid - mw, bBot, bTop, dPane);
  front(b, w, 'cobalt', mid + mw, end, bBot, bTop, dPane);
  // Cut-glass reflections in the tall leaves.
  for (const side of [-1, 1]) {
    const a = side < 0 ? hinge : mid + mw;
    const bEnd = side < 0 ? mid - mw : end;
    const span = bEnd - a;
    front(b, w, side < 0 ? 'azure' : 'teal',
      a + span * .10, a + span * .19, bBot, bBot + (bTop - bBot) * .58, dDetail);
    front(b, w, 'steel',
      a + span * .36, a + span * .405, bBot, bBot + (bTop - bBot) * .74, dDetail);
    front(b, w, 'steel',
      a + span * .66, a + span * .70, bBot + (bTop - bBot) * .3, bTop, dDetail);
    // Brass lozenge in each leaf, proud of the glints.
    const cx = (a + bEnd) / 2, cy = bBot + (bTop - bBot) * .29;
    const hu = (bEnd - a) * .22, hv = .115;
    lozenge(b, w, 'bronze', cx, cy, hu, hv, dDetail + .006);
    lozenge(b, w, 'ivory', cx, cy, hu * .52, hv * .52, dDetail + .016);
  }
  // Coloured fanlight row.
  const lights = 5, span = (end - hinge) / lights;
  const glassKeys = ['stoneRose', 'azure', 'teal', 'jade', 'stoneRose'];
  for (let i = 0; i < lights; i++) {
    const x0 = hinge + i * span, x1 = x0 + span;
    front(b, w, glassKeys[(i + phase) % lights],
      x0 + .012, x1 - .012, tBot + .008, tTop - .008, dPane);
    const cx = (x0 + x1) / 2, cy = (tBot + tTop) / 2;
    lozenge(b, w, 'ivory', cx, cy, (x1 - x0) * .22, .068, dDetail);
  }
  // Thin horizontal brass muntin across the tall lights.
  front(b, w, 'bronze', hinge, end, bBot + (bTop - bBot) * .55,
    bBot + (bTop - bBot) * .55 + .032, dDetail + .024);
  // Timber frame, flat on the projecting plane with visible depth at edges.
  trim(b, w, 'umber', l - .06, l + .055, y0 - .02, y1 - .045, dWood, 0);
  trim(b, w, 'umber', r - .055, r + .06, y0 - .02, y1 - .045, dWood, 0);
  trim(b, w, 'umber', l - .06, r + .06, y1 - .045, y1 + .085, dWood, 0);
  // Split mullion around transom to avoid coplanar overlaps.
  trim(b, w, 'umber', mid - .04, mid + .04, y0 - .02, tBot - .04, dWood, 0);
  trim(b, w, 'umber', mid - .04, mid + .04, tTop + .025, y1 - .045, dWood, 0);
  trim(b, w, 'umber', hinge - .04, end + .04, tBot - .04, tTop + .025, dWood, 0);
  // Projecting stone sill, drip edge and tile hood.
  trim(b, w, 'stoneRose', l - .17, r + .17, y0 - .17, y0 - .02, .235, .015);
  front(b, w, 'bronze', l - .17, r + .17, y0 - .02, y0 + .012, .242);
  trim(b, w, 'ivory', l - .20, r + .20, y1 + .085, y1 + .185, .170, 0);
  front(b, w, 'faience', l + .07, r - .07, y1 + .098, y1 + .174, .178);
  // Small splayed timber brackets under the sill.
  for (const side of [-1, 1]) {
    const s = side < 0 ? l - .10 : r + .10;
    const u0 = s - .17, u1 = s + .17;
    b.quad('umber', p(u0, y0 - .17, .200), p(u1, y0 - .17, .200),
      p(s + .06, y0 - .44, .060), p(s - .06, y0 - .44, .060));
  }
}

// Showcase rows: [ax,az,bx,bz,height,packetStyle,bay indices].
// Edges are ordered with the outward normal toward the carriageway. The
// packet's seeded balconies/coolers were checked and are left clear: their
// bays are omitted, screens begin at y=5.05 above the highest first-floor rail.
const showcase = [
  [3289, -182, 3252, -182, 12, 32298, [0, 1, 3, 4, 7, 9]],
  [3581, -192, 3559, -192, 9, 33145, [1, 2, 4, 5]],
  [3623, -193, 3612, -193, 11, 2568, [0, 2]],
  [3362, -226, 3388, -221, 10, 30413, [0, 1, 2, 4, 5, 7]],
  [3388, -221, 3426, -222, 10, 30413, [0, 2, 4, 5, 6, 9]],
];

// Cornice-only rows: [ax,az,bx,bz,height, addTileBand?]. These mapped walls
// carry first-floor balconies or are short enough that only the parapet
// moulding is added above them.
const cornices = [
  [3429, -183, 3416, -182, 7, 1], // Jafari Trading textile row
  [3408, -184, 3402, -184, 7, 0],
  [3515, -177, 3495, -183, 7, 0],
  [3691, -183, 3671, -183, 8, 0],
  [3221, -219, 3246, -220, 12, 1],
  [3289, -219, 3307, -219, 12, 0],
  [3309, -223, 3333, -221, 12, 0],
  [3346, -225, 3358, -221, 10, 0],
  [3510, -221, 3519, -221, 7, 0],
  [3541, -221, 3556, -222, 8, 0],
  [3554, -186, 3545, -190, 8, 0],
];

// Mapped packet frontages are used directly; wrap each into the wall helper.
export function detail(b, q) {
  for (const [ax, az, bx, bz, h, style, indices] of showcase) {
    const w = wall(ax, az, bx, bz), L = w.len;
    const bays = Math.max(2, Math.round(L / 3.45)), bay = L / bays;
    const balc = (style & 4) ? (style >> 8) % bays : -1;
    const cond = (style & 32) ? (style >> 8) % bays : -1;
    const condRange = cond < 0 ? null : (cond < bays / 2 ? [L - 1.46, L - .44] : [.44, 1.46]);
    const width = Math.min(2.14, bay * .62), y0 = 5.05;
    for (const i of indices) {
      if (i === balc) continue;
      const u = (i + .5) * bay;
      const l = u - width / 2, r = u + width / 2;
      if (condRange && r > condRange[0] - .08 && l < condRange[1] + .08) continue;
      orosi(b, w, u, y0, width, i + Math.round(ax));
    }
    tileBand(b, w, y0 + 1.48 + .24);
    cornice(b, w, h);
  }

  for (const [ax, az, bx, bz, h, band] of cornices) {
    const w = wall(ax, az, bx, bz);
    if (band) tileBand(b, w, 4.98);
    cornice(b, w, h);
  }

  // Pavement graphics stay flush at GRADE+.177, on the building side of the
  // tactile strip (centre v=side*.65, half-width .17) and studs in the narrow
  // strip between tactile and drain slots. Existing drains and tasks stay clear.
  const weaveKeys = ['teal', 'brick', 'plum'];
  for (const run of walks) {
    if (run.x < q.a[0] || run.x > q.b[0]) continue;
    const { x, z, c, s, w, side } = run;
    const p = (u, v) => [x + c * u - s * v, GRADE, z + s * u + c * v];
    const v = side * .65;
    const n = Math.max(2, Math.round((w - .52) / 1.82));
    const start = -w / 2 + .26, step = (w - .52) / n;
    const diamond = (key, u, vv, hu, hv) =>
      b.quad(key, p(u, vv + hv), p(u + hu, vv), p(u, vv - hv), p(u - hu, vv));
    const ring = (key, u, vv, hu0, hv0, hu1, hv1) => {
      // Four trapezoids between concentric lozenges: no coplanar overlap.
      const ot = p(u, vv + hv0), or = p(u + hu0, vv), ob = p(u, vv - hv0), ol = p(u - hu0, vv);
      const it = p(u, vv + hv1), ir = p(u + hu1, vv), ib = p(u, vv - hv1), il = p(u - hu1, vv);
      b.quad(key, ot, or, ir, it);
      b.quad(key, or, ob, ib, ir);
      b.quad(key, ob, ol, il, ib);
      b.quad(key, ol, ot, it, il);
    };
    const boxHit = (key, u, vv, hu, hv) =>
      b.quad(key, p(u - hu, vv - hv), p(u + hu, vv - hv),
        p(u + hu, vv + hv), p(u - hu, vv + hv));

    for (let i = 0; i < n; i++) {
      const u = start + (i + .5) * step;
      const railL = step * .5 - .035;
      // Twin bronze selvedge rails with a small gap at each joint.
      boxHit('bronze', u, v + .159, railL, .010);
      boxHit('bronze', u, v - .159, railL, .010);
      if (i % 3 === 0) {
        // Woven kilim lozenge of nested non-overlapping dye rings.
        const hu = Math.min(.50, step * .31), hv = .138;
        ring(weaveKeys[(i / 3 + (side > 0 ? 0 : 1)) % 3],
          u, v, hu, hv, hu * .64, hv * .64);
        ring('ivory', u, v, hu * .64, hv * .64, hu * .27, hv * .27);
        diamond((i + (side > 0 ? 1 : 0)) % 2 ? 'goldLight' : 'stoneRose',
          u, v, hu * .27, hv * .27);
        boxHit('brick', u - hu - .09, v, .035, .118);
        boxHit('teal', u + hu + .09, v, .035, .118);
      } else if (i % 3 === 1) {
        // Three parallel slanted loom / kilim stripes crossing the selvedge.
        const lean = .22, uh = .095;
        for (let j = -1; j <= 1; j++) {
          const c0 = u + j * .27;
          const key = j === 0 ? 'ivory' : j < 0 ? 'brick' : 'teal';
          b.quad(key, p(c0 - uh - lean, v - .135), p(c0 + uh - lean, v - .135),
            p(c0 + uh + lean, v + .135), p(c0 - uh + lean, v + .135));
        }
        diamond('bronze', u - .66, v, .065, .100);
        diamond('bronze', u + .66, v, .065, .100);
      } else {
        // Three staggered timber deck boards with brass pegs in the joints, a
        // nod to Pol-e Choobi and the nearby textile / mat sellers.
        for (let j = -1; j <= 1; j++) {
          const uu = u + j * .27;
          boxHit(j === 0 ? 'earth' : j < 0 ? 'umber' : 'stoneRose',
            uu, v, .095, .128);
        }
        for (const du of [-.135, .135]) for (const dv of [-.082, .082])
          boxHit('bronze', u + du, v + dv, .022, .022);
      }
      // Small loom tacks / bridge pegs in the free strip beside the tactile line.
      if (i % 2 === 0) {
        const vv = -side * .16;
        diamond(i % 3 === 0 ? 'bronze' : i % 3 === 1 ? 'earth' : 'steel',
          u, vv, .072, .052);
      }
    }
  }
}
