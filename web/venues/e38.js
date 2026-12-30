// Book Exchange Center / مرکز تبادل کتاب, Enghelab at Mozaffar North, Tehran.
// Studied official gallery photos (tabadolketab.com/gallery: images 004, 006, 018, 020,
// 025, 030, 039, 045, 050, 055, 064, 071, 074, 083, 087, 102, 106, 109, 112, 116, 121,
// 124, 127, 147) and the panoramic interior banner on the official home page.
export const venue = {
  name: 'Book Exchange Center',
  fa: 'مرکز تبادل کتاب',
  photos: [
    'https://tabadolketab.com/gallery/',
    'https://tabadolketab.com/wp-content/uploads/2025/04/Slider-1-min-1-scaled.jpg',
  ],
  observed: 'Official site and gallery of the Book Exchange Center at the start of Mozaffar North off Enghelab, Tehran; the gallery shows the bookstore hall: cream stone floor, white modular bookcases on oak reading decks with diamond-plate edging, oak-clad square columns, glossy white grid ceiling with square and louvered panel lights and hundreds of hanging books, a curved white reception counter with gold Persian lettering on a raised oak platform, white cubby shelving behind it, category lightboxes, stacked horizontal books, trailing pothos, glass terrariums, a wall of stacked book spines with a floating dark timber bench, study tables with wooden chairs and snake plants, white round pedestal tables, turquoise-cloth staff desk, black cone pendants, and a wood-framed glazed frontage with white upper panels.',
  estimated: 'The hall is much larger than the modelled 11.6 x 14 m bay; the central reception platform, front seating/study zones, right-hand book-spine bench feature and perimeter shelf runs are compressed into one coherent module while preserving relative heights and materials. Exact column grid, rear corner layout, ceiling light spacing, book titles and the unobserved exterior beyond the glazed entrance are inferred. Sign text is limited to observed genre names and the centre name.',
  width: 11.6, depth: 14.0, entry: -0.5,
  eye: [-0.35, -0.55, 0.02], aim: [0.05, -8.5],
  solids: [
    [-5.75,-7,.08,7],[5.75,-7,.08,7],[0,-13.95,5.8,.08],
    [-3.675,-.05,2.125,.08],[3.175,-.05,2.625,.08],
    [-5.10,-7,.66,7],[5.10,-7,.66,7],[0,-7.85,3.15,2.75],
    [3.25,-3.86,1.25,.11],[3.20,-3.16,.94,.25],[4.15,-2.62,.27,.27],
    [1.35,-2.45,.48,.68],[.78,-2.45,.24,.24],[1.92,-2.45,.24,.24],[1.35,-1.35,.24,.24],
    [-2.55,-2.25,.47,.47],[-3.25,-2.25,.25,.25],[-1.85,-2.25,.25,.25],
    [-2.55,-2.95,.25,.25],[-2.55,-1.55,.25,.25],[-3.95,-1.05,.30,.30],
    [-2.45,-4.52,1.0,.28],[-1.12,-4.32,.30,.30],
    [-4.62,-1.9,.26,.26],[-4.62,-5.7,.26,.26],[-4.62,-9.5,.26,.26],[-4.62,-12.5,.26,.26],
    [4.62,-1.9,.26,.26],[4.62,-5.7,.26,.26],[4.62,-9.5,.26,.26],[4.62,-12.5,.26,.26],
    [-2.15,-11.8,.26,.26],[2.15,-11.8,.26,.26],
  ],
};

const { sin, cos, PI } = Math;
const palette = ['#204a6b','#7a2b2a','#c7a14a','#2f6450','#e6dcc5','#262d32','#703b5a',
  '#bf6a31','#3f7590','#8b1e2d','#d5b06a','#355f3b','#4f3e34','#d9d3c4','#1d3b5c',
  '#a8473d','#e8e3d2','#6a5a3b','#2d6d6e','#b04b5b'];
const leafCols = ['#3f6b35','#5b8b43','#78a04f','#315a39','#8eab5c','#244f35'];
const pothosCols = ['#7da34e','#a2be59','#628c3d','#b5c76b','#4f7c3a'];
const stoneCols = ['stone:#d9ccb2','stone:#d6c6a8','stone:#ddd1b9','stone:#d2c2a5','stone:#e0d5be'];

// Orthogonal local frame helper; rot is a multiple of PI/2.
function frame(cx, cz, rot) {
  const c = cos(rot), s = sin(rot);
  return {
    p(lx, y, lz) { return [cx + lx * c + lz * s, y, cz - lx * s + lz * c]; },
    box(key, lx, y, lz, lw, lh, ld) {
      if (Math.abs(rot) < .01) return [cx + lx, y, cz + lz, lw, lh, ld];
      if (Math.abs(rot - PI / 2) < .01) return [cx + lz, y, cz - lx, ld, lh, lw];
      if (Math.abs(rot + PI / 2) < .01) return [cx - lz, y, cz + lx, ld, lh, lw];
      return [cx - lx, y, cz - lz, lw, lh, ld];
    },
  };
}

// White laminate bookcase with grey tiled plinth, adjustable shelves, spine-filled bays
// and an illuminated category header. Local +Z is the front.
function bookcase(box, quad, cx, cz, rot, w, d, bodyH, baseY, cols, rows, seed, headerGlow) {
  const F = frame(cx, cz, rot);
  const ob = (key, lx, y, lz, lw, lh, ld) => box(key, ...F.box(key, lx, y, lz, lw, lh, ld));
  const yb = baseY + .10, yt = yb + bodyH;
  ob('tile:#c2c2b9', 0, baseY, 0, w - .02, .10, d - .02);
  ob('#f3f1e9', 0, yb + bodyH / 2, -d / 2 + .025, w, bodyH, .05);
  for (const s of [-1, 1]) ob('#f3f1e9', s * (w / 2 - .028), yb + bodyH / 2, 0, .056, bodyH, d);
  ob('#f3f1e9', 0, yt - .025, 0, w, .05, d);
  ob('#f3f1e9', 0, yb + .025, 0, w, .05, d);
  const bayW = (w - .112 - (cols - 1) * .045) / cols;
  const compH = (bodyH - .10 - (rows - 1) * .03) / rows;
  let state = (seed * 9301 + 49297) >>> 0;
  const rnd = () => { state = (state * 1664525 + 1013904223) >>> 0; return state / 4294967296; };
  for (let k = 0; k < cols; k++) {
    const bayL = -w / 2 + .056 + k * (bayW + .045), bayR = bayL + bayW;
    if (k < cols - 1) ob('#f3f1e9', bayR + .0225, yb + bodyH / 2, 0, .045, bodyH - .08, d - .04);
    for (let r = 0; r < rows; r++) {
      const yFloor = yb + .05 + r * (compH + .03);
      if (r > 0) {
        quad('#f3f1e9', F.p(-w / 2 + .05, yFloor, -d / 2 + .05), F.p(w / 2 - .05, yFloor, -d / 2 + .05),
          F.p(w / 2 - .05, yFloor, d / 2 - .02), F.p(-w / 2 + .05, yFloor, d / 2 - .02));
        quad('#e4e1d6', F.p(-w / 2 + .05, yFloor - .03, d / 2 - .02), F.p(w / 2 - .05, yFloor - .03, d / 2 - .02),
          F.p(w / 2 - .05, yFloor, d / 2 - .02), F.p(-w / 2 + .05, yFloor, d / 2 - .02));
      }
      let cur = bayL + .022, guard = 0;
      while (cur < bayR - .035 && guard++ < 70) {
        const rv = rnd();
        if (rv < .26) { cur += .04 + rnd() * .12; continue; }
        if (rv < .30 && bayR - cur > .23) {
          const sw = Math.min(.23, bayR - cur - .02), n = 2 + Math.floor(rnd() * 3);
          const zf = d / 2 - .028 - rnd() * .015;
          let yy = yFloor;
          for (let h = 0; h < n; h++) {
            const th = .024 + rnd() * .016, col = palette[Math.floor(rnd() * palette.length)];
            quad(col, F.p(cur, yy, zf), F.p(cur + sw, yy, zf), F.p(cur + sw, yy + th, zf), F.p(cur, yy + th, zf));
            yy += th;
          }
          cur += sw + .024;
          continue;
        }
        const bw = .027 + rnd() * .044;
        if (cur + bw > bayR - .02) break;
        const bh = compH * (.56 + rnd() * .37);
        const zf = d / 2 - .034 - rnd() * .022;
        const col = palette[Math.floor(rnd() * palette.length)];
        quad(col, F.p(cur, yFloor, zf), F.p(cur + bw - .004, yFloor, zf),
          F.p(cur + bw - .004, yFloor + bh, zf), F.p(cur, yFloor + bh, zf));
        if (rnd() < .05) quad('#eadfc2', F.p(cur, yFloor + bh, zf), F.p(cur + bw - .004, yFloor + bh, zf),
          F.p(cur + bw - .004, yFloor + bh, zf - .07), F.p(cur, yFloor + bh, zf - .07));
        if (rnd() < .02) quad('#fbfaf4', F.p(cur, yFloor - .012, zf + .038), F.p(cur + .052, yFloor - .012, zf + .038),
          F.p(cur + .052, yFloor + .022, zf + .038), F.p(cur, yFloor + .022, zf + .038));
        cur += bw + .003;
      }
      if (rnd() < .07 && bayW > .45) {
        const cw = Math.min(.15, bayW * .32), chh = Math.min(.215, compH * .74);
        const cx0 = bayL + bayW * .5 - cw / 2, y0 = yFloor + (compH - chh) * .42;
        const zf = d / 2 - .018;
        quad('#f7f4e8', F.p(cx0 - .012, y0 - .012, zf), F.p(cx0 + cw + .012, y0 - .012, zf),
          F.p(cx0 + cw + .012, y0 + chh + .012, zf), F.p(cx0 - .012, y0 + chh + .012, zf));
        const cc = palette[Math.floor(rnd() * palette.length)];
        quad(cc, F.p(cx0, y0, zf + .004), F.p(cx0 + cw, y0, zf + .004),
          F.p(cx0 + cw, y0 + chh, zf + .004), F.p(cx0, y0 + chh, zf + .004));
      }
    }
  }
  if (headerGlow) ob(headerGlow, 0, yt + .15, d / 2 - .05, w - .10, .26, .04);
  return yt;
}

// Woven trunk / Hanging leaf helpers
function leaf(b, key, base, tip, side, width, bend = 0) {
  const mx = (base[0] + tip[0]) / 2 + bend, my = (base[1] + tip[1]) / 2, mz = (base[2] + tip[2]) / 2;
  b.quad(key, base, [mx + side[0] * width, my + side[1] * width, mz + side[2] * width], tip,
    [mx - side[0] * width, my - side[1] * width, mz - side[2] * width]);
}

function pothos(box, quad, lathe, rod, ball, x, topY, z, dx, dz, seed, drop = 1.1) {
  // small pot on shelf top; vines fall down the front face in direction (dx,dz)
  lathe(seed % 2 ? '#f2efe4' : '#2f302f', x, z, topY, [[.065, 0], [.075, .14]], 8);
  lathe('#4c3b2c', x, z, topY + .13, [[.064, 0], [.060, .012]], 6);
  for (let s = 0; s < 3; s++) {
    const ox = ((s * 37 + seed * 13) % 11 - 5) / 90, oz = ((s * 23 + seed * 7) % 9 - 4) / 110;
    const len = drop * (.55 + ((s * 17 + seed) % 10) / 17);
    const sx = x + ox, sz = z + oz;
    const pts = [];
    for (let j = 0; j <= 3; j++) {
      const u = j / 3, out = .075 + .10 * sin(u * PI * .75), down = topY + .13 - len * u;
      const wob = .035 * sin(j * 1.7 + seed + s);
      pts.push([sx + dx * out + dz * wob, down, sz + dz * out - dx * wob]);
    }
    for (let j = 0; j < 3; j++) rod('#5c7c3c', pts[j], pts[j + 1], .007, .005, 3);
    for (let j = 0; j < 4; j++) {
      const u = .18 + j * .22, p0 = [
        sx + dx * (.075 + .10 * sin(u * PI * .75)) + dz * .03 * sin(j + seed),
        topY - .10 - len * .82 * u,
        sz + dz * (.075 + .10 * sin(u * PI * .75)) - dx * .03 * sin(j + seed),
      ];
      const lc = pothosCols[(seed + s * 2 + j) % pothosCols.length];
      quad(lc, p0, [p0[0] + .06 * dx + .055 * dz, p0[1] + .045, p0[2] + .06 * dz - .055 * dx],
        [p0[0] + .115 * dx, p0[1] + .025, p0[2] + .115 * dz], [p0[0] + .05 * dx - .055 * dz, p0[1] + .008, p0[2] + .05 * dz + .055 * dx]);
    }
  }
}

function palm(box, quad, lathe, rod, ball, x, z, yBase, height, potKey, seed) {
  lathe(potKey, x, z, yBase, [[.19, 0], [.27, .10], [.28, .42], [.25, .46]], 10);
  lathe('#4b3d2d', x, z, yBase + .42, [[.245, 0], [.24, .035]], 8);
  const nStem = 4;
  for (let s = 0; s < nStem; s++) {
    const a = s * 2.399 + seed, ca = cos(a), sa = sin(a);
    const lean = .22 + .10 * ((s + seed) % 3);
    const p1 = [x + ca * .09, yBase + height * .55, z + sa * .09];
    const p2 = [x + ca * lean, yBase + height * .86, z + sa * lean];
    const p3 = [x + ca * (lean + .13), yBase + height, z + sa * (lean + .13)];
    rod('#7a8d4c', [x + ca * .03, yBase + .45, z + sa * .03], p1, .025, .020, 4);
    rod('#7a884c', p1, p2, .020, .014, 4);
    rod('#6c7c45', p2, p3, .014, .008, 3);
    for (let f = 0; f < 5; f++) {
      const fa = a + f * 1.25, fl = .50 + .15 * ((f + s) % 3);
      const base = p3;
      const tip = [base[0] + cos(fa) * fl, base[1] + .18 - .18 * (f % 3) / 2 + fl * .36, base[2] + sin(fa) * fl];
      const side = [-sin(fa), .22, cos(fa)];
      const col = leafCols[(seed + s + f) % leafCols.length];
      leaf({ quad }, col, base, tip, side, .115, .04);
    }
  }
}

function snakePlant(quad, lathe, x, yBase, z, scale, seed, potKey = '#4f504b') {
  lathe(potKey, x, z, yBase, [[.13 * scale, 0], [.17 * scale, .05], [.18 * scale, .30 * scale], [.17 * scale, .32 * scale]], 12);
  lathe('#3d3529', x, z, yBase + .30 * scale, [[.165 * scale, 0], [.16 * scale, .02]], 10);
  for (let i = 0; i < 13; i++) {
    const a = i * 1.37 + seed, rr = .04 + .075 * ((i * 7) % 5) / 5;
    const h = (.42 + .28 * ((i * 5 + seed) % 7) / 7) * scale;
    const bx = x + cos(a) * rr, bz = z + sin(a) * rr;
    const tx = x + cos(a) * (rr + .07 + .09 * ((i * 3) % 4) / 4), tz = z + sin(a) * (rr + .07);
    const w = .047 * scale, py = yBase + .30 * scale;
    const side = [-sin(a) * w, 0, cos(a) * w];
    const col = i % 3 ? '#3f6a3a' : '#6f9349';
    quad(col, [bx - side[0], py, bz - side[2]], [bx + side[0], py, bz + side[2]],
      [tx + side[0] * .35, py + h, tz + side[2] * .35], [tx - side[0] * .35, py + h, tz - side[2] * .35]);
    if (i % 2 === 0) quad('#a9bd62', [bx, py + .02, bz], [bx + .014 * scale, py + .02, bz + .014 * scale],
      [tx + .004, py + h * .92, tz + .004], [tx - .004, py + h * .92, tz - .004]);
  }
}

function branchTree(box, quad, lathe, rod, ball, x, z, yBase, potH, scale) {
  lathe('#efece2', x, z, yBase, [[.17, 0], [.24, .10], [.28, .42], [.26, .47]], 14);
  lathe('#4a4033', x, z, yBase + .45, [[.245, 0], [.235, .04]], 12);
  const y0 = yBase + .44;
  const trunk = [[x, y0, z], [x + .025, y0 + .55 * scale, z - .02], [x - .03, y0 + 1.05 * scale, z + .01]];
  for (let i = 0; i < 2; i++) rod('#6f5942', trunk[i], trunk[i + 1], .042 - i * .012, .034 - i * .012, 6);
  const branch = (p, dx, dy, dz, len, r, depth) => {
    const q = [p[0] + dx * len, p[1] + dy * len, p[2] + dz * len];
    rod('#6f5942', p, q, r, r * .65, 5);
    if (depth <= 0) {
      for (let i = 0; i < 4; i++) {
        const a = i * 1.57 + dx * 9, bx = q[0] + cos(a) * .09, bz = q[2] + sin(a) * .09;
        quad(i % 2 ? '#efb7c4' : '#f6d7dc', [bx - .032, q[1] + .03, bz], [bx, q[1] + .055, bz + .03],
          [bx + .032, q[1] + .03, bz], [bx, q[1] + .008, bz - .03]);
        quad(i % 2 ? '#f4cdd7' : '#efb7c4', [bx, q[1] + .03, bz - .032], [bx + .03, q[1] + .05, bz],
          [bx, q[1] + .03, bz + .032], [bx - .03, q[1] + .01, bz]);
      }
      return;
    }
    for (let j = 0; j < 2; j++) {
      const s = j ? 1 : -1;
      branch(q, dx + s * .34, dy + .22, dz + s * .22, len * .63, r * .65, depth - 1);
    }
  };
  const top = trunk[2];
  branch(top, .28, .86, .10, .44 * scale, .024, 2);
  branch(top, -.34, .78, -.16, .40 * scale, .022, 2);
  branch(top, .02, .95, -.35, .36 * scale, .020, 1);
  branch(top, .48, .50, .32, .28 * scale, .018, 1);
}

function woodChair(box, x, z, rot, tone = '#c69a5e', baseY = 0) {
  const F = frame(x, z, rot);
  const ob = (key, lx, y, lz, lw, lh, ld) => box(key, ...F.box(key, lx, y + baseY, lz, lw, lh, ld));
  for (const a of [-1, 1]) for (const c of [-1, 1]) ob(tone, a * .18, 0, c * .18, .036, .44, .036);
  ob(tone, 0, .44, 0, .42, .045, .42);
  for (const a of [-1, 1]) ob(tone, a * .185, .46, -.19, .036, .44, .036);
  ob(tone, 0, .66, -.19, .38, .075, .027);
  ob(tone, 0, .80, -.17, .38, .075, .027);
  ob('#b1854f', 0, .43, .19, .38, .03, .025);
}

function foldingChair(rod, quad, x, z, rot, fabric = '#6e4a38') {
  const F = frame(x, z, rot);
  const P = (lx, y, lz) => F.p(lx, y, lz);
  for (const s of [-1, 1]) {
    rod('metal:#b9bbb8', P(s * .21, 0, .19), P(s * .17, .82, -.19), .012, .012, 5);
    rod('metal:#a9aba8', P(s * .21, 0, -.18), P(s * .17, .45, .18), .013, .013, 5);
    rod('metal:#a9aba8', P(s * .21, .24, -.02), P(s * .19, .44, .17), .010, .010, 4);
    rod('metal:#9b9d9a', P(s * .20, .43, .20), P(s * .20, .43, -.20), .009, .009, 4);
  }
  quad(fabric, P(-.19, .44, .18), P(.19, .44, .18), P(.19, .44, -.18), P(-.19, .44, -.18));
  quad('#5a3c2e', P(-.18, .64, -.16), P(.18, .64, -.16), P(.17, .85, -.20), P(-.17, .85, -.20));
  quad(fabric, P(-.18, .62, -.15), P(.18, .62, -.15), P(.19, .45, -.06), P(-.19, .45, -.06));
}

function roundTable(box, disc, lathe, x, z, yBase, r, h, topKey, pedKey = '#f2f0e7') {
  lathe(pedKey, x, z, yBase, [[.22, 0], [.12, .04], [.045, .20], [.043, h - .08], [r - .04, h - .05]], 14);
  disc(topKey, x, z, yBase + h - .035, r, r, .035, 20);
}

function conePendant(lathe, disc, rod, x, z, yBottom, H) {
  rod('#262725', [x, H - .01, z], [x, yBottom + .34, z], .006, .006, 4);
  lathe('#202222', x, z, yBottom, [[.155, 0], [.148, .03], [.050, .29], [.028, .34]], 14);
  disc('glow:#ffd88a', x, z, yBottom - .005, .135, .135, .012, 14);
  lathe('#c4924d', x, z, yBottom + .015, [[.105, 0], [.095, .025]], 12);
}

function bookSpineWall(quad, box, x0, x1, zFront, y0, y1, seedBase) {
  for (let r = 0; r < 16; r++) {
    const y = y0 + r * .102, h = .088;
    let x = x0, guard = 0, seed = seedBase + r * 37;
    const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    while (x < x1 - .03 && guard++ < 40) {
      let bw = .14 + rnd() * .29;
      if (x + bw > x1) bw = x1 - x;
      const col = palette[Math.floor(rnd() * palette.length)];
      const depth = (rnd() - .5) * .014;
      const zf = zFront + depth;
      quad(col, [x, y, zf], [x + bw - .009, y, zf], [x + bw - .009, y + h, zf], [x, y + h, zf]);
      quad('#e7dcc0', [x + bw - .009, y, zf], [x + bw, y, zf], [x + bw, y + h, zf], [x + bw - .009, y + h, zf]);
      if (rnd() < .16) {
        box(col, x + bw * .5, y + .004, zf + .022, bw * .58, h - .008, .045);
        quad('#efe5ca', [x + bw * .5 - bw * .28, y + h - .003, zf + .045], [x + bw * .5 + bw * .28, y + h - .003, zf + .045],
          [x + bw * .5 + bw * .28, y + h - .003, zf + .002], [x + bw * .5 - bw * .28, y + h - .003, zf + .002]);
      }
      x += bw;
    }
  }
}

export function draw(b, sign) {
  const box = b.box.bind(b), quad = b.quad.bind(b), floor = b.floor.bind(b);
  const rod = (k, a, c, r, e = r, n = 6) => b.rod(k, a, c, r, e, n);
  const disc = (k, x, z, y, rx, rz, h, n = 16) => b.disc(k, x, z, y, rx, rz, h, n);
  const lathe = (k, x, z, y, p, n = 16) => b.lathe(k, x, z, y, p, n);
  const ball = (k, x, y, z, rx, ry = rx, rz = rx, n = 10) => b.ball(k, x, y, z, rx, ry, rz, n);
  const H = 3.46, hw = 5.8, hd = 7.0;

  // ------------------------------------------------------------------ floor & shell
  box('concrete:#b3a58d', 0, -.16, -7.0, 11.6, .16, 14.0);
  const cols = 12, rows = 14, tw = 11.6 / cols, td = 14.0 / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const k = stoneCols[(i * 7 + j * 11 + i * j * 5) % stoneCols.length];
    floor(k, -hw + (i + .5) * tw, -(j + .5) * td, tw - .012, td - .012, .004);
  }

  // perimeter walls
  box('plaster:#e8e4d8', -5.75, 0, -7, .10, H, 14);
  box('plaster:#e8e4d8', 5.75, 0, -7, .10, H, 14);
  box('plaster:#e8e4d8', 0, 0, -13.95, 11.6, H, .10);

  // ceiling slab, brushed grid and recessed lights
  box('plaster:#ece9df', 0, H, -7, 11.6, .12, 14);
  const gridMat = 'metal:#c8c6bd';
  for (let i = 0; i <= 14; i++) {
    const x = -5.8 + i * (11.6 / 14);
    quad(gridMat, [x - .007, H - .004, -14], [x + .007, H - .004, -14], [x + .007, H - .004, 0], [x - .007, H - .004, 0]);
  }
  for (let j = 0; j <= 18; j++) {
    const z = -j * (14 / 18);
    quad(gridMat, [-5.8, H - .004, z - .007], [5.8, H - .004, z - .007], [5.8, H - .004, z + .007], [-5.8, H - .004, z + .007]);
  }
  const lightX = [-4.1, -2.05, 0, 2.05, 4.1];
  const lightZ = [-1.3, -3.35, -5.4, -7.45, -9.5, -11.8];
  let lIdx = 0;
  for (const z of lightZ) for (const x of lightX) {
    const mode = (lIdx * 7 + 3) % 9; lIdx++;
    if (mode === 0 || mode === 4) {
      // warm louvered 300 x 1200 fitting
      quad('metal:#c9c6bc', [x - .17, H - .009, z - .60], [x + .17, H - .009, z - .60], [x + .17, H - .009, z + .60], [x - .17, H - .009, z + .60]);
      quad('glow:#ffe6a0', [x - .14, H - .012, z - .55], [x + .14, H - .012, z - .55], [x + .14, H - .012, z + .55], [x - .14, H - .012, z + .55]);
      for (let s = -1; s <= 1; s++)
        quad('metal:#b0aea4', [x - .14, H - .016, z + s * .32 - .025], [x + .14, H - .016, z + s * .32 - .025],
          [x + .14, H - .016, z + s * .32 + .025], [x - .14, H - .016, z + s * .32 + .025]);
    } else if (mode !== 7) {
      const k = mode % 2 ? 'glow:#fff7df' : 'glow:#eef7ff';
      quad(k, [x - .29, H - .012, z - .29], [x + .29, H - .012, z - .29], [x + .29, H - .012, z + .29], [x - .29, H - .012, z + .29]);
    }
  }

  // upper-wall vertical ribs on rear and side walls
  for (let x = -5.4; x <= 5.4; x += .45)
    quad('#d7d3c6', [x, 2.60, -13.892], [x + .014, 2.60, -13.892], [x + .014, H - .05, -13.892], [x, H - .05, -13.892]);
  for (const s of [-1, 1]) for (let z = -.7; z > -13.7; z -= .45) {
    const x = s * 5.695;
    quad('#d7d3c6', [x, 2.60, z], [x, 2.60, z - .014], [x, H - .05, z - .014], [x, H - .05, z]);
  }

  // perimeter oak fins above the shelving
  const fin = (cx, cz, rot) => {
    const F = frame(cx, cz, rot), P = (lx, y, lz) => F.p(lx, y, lz);
    const yb = 2.60, wb = .16, wt = .38, depth = .16;
    quad('wood:#b78a54', P(-wb, yb, depth), P(wb, yb, depth), P(wt, H, depth), P(-wt, H, depth));
    quad('wood:#cb9f68', P(-wb * .55, yb + .04, depth + .004), P(-wb * .2, yb + .04, depth + .004),
      P(-wt * .2, H - .02, depth + .004), P(-wt * .55, H - .02, depth + .004));
    for (const s of [-1, 1]) quad('wood:#9e7340', P(s * wb, yb, depth), P(s * wt, H, depth), P(s * wt, H, 0), P(s * wb, yb, 0));
    quad('wood:#9e7340', P(-wb, yb, depth), P(wb, yb, depth), P(wb, yb, 0), P(-wb, yb, 0));
  };
  for (const x of [-4.45, -2.23, 0, 2.23, 4.45]) fin(x, -13.90, 0);
  for (const s of [-1, 1]) for (const z of [-1.2, -3.5, -5.8, -8.1, -10.4, -12.6]) fin(s * 5.70, z, s > 0 ? -PI / 2 : PI / 2);

  // ------------------------------------------------------------------ frontage (inside seen through wood-framed glazing)
  // solid side bays with oak lower wall and white frieze
  for (const s of [-1, 1]) {
    const cx = s * 4.65, w = 2.30;
    box('wood:#c39860', cx, 0, -.05, w, 2.66, .10);
    box('plaster:#ebe7db', cx, 2.66, -.05, w, H - 2.66, .10);
    for (let x = -1.05; x <= 1.06; x += .30)
      box('wood:#ad804a', cx + x, .08, -.10, .022, 2.50, .025);
    box('wood:#a97d48', cx, 2.60, -.105, w, .08, .03);
    // transom slatted blind panel
    for (let j = 0; j < 8; j++) box('wood:#ac7f49', cx, 2.72 + j * .055, -.108, w - .18, .025, .022);
  }
  // central wood-framed glazing, double door opening x -1.55..0.55
  const glass = 'glass:#cfe8ee';
  box('wood:#c1965e', -2.53, .10, -.05, 1.96, .06, .12); // left bottom rail
  box('wood:#c1965e', 2.03, .10, -.05, 2.96, .06, .12); // right bottom rail
  box('wood:#c1965e', 0, 2.79, -.05, 7.0, .14, .14); // head beam
  box('plaster:#ebe7db', 0, 2.93, -.05, 7.0, H - 2.93, .10); // upper frieze
  for (const x of [-3.47, -2.50, -1.58, .58, 1.55, 2.50, 3.47]) {
    box('wood:#c2965e', x, 0, -.05, .09, 2.79, .13);
  }
  // transom rail
  for (const [x, w] of [[-2.53, 1.9], [2.03, 2.9]]) box('wood:#c2965e', x, 2.30, -.05, w, .08, .12);
  // fixed glass panes left and right + transoms above opening
  for (const [x, w] of [[-2.54, 1.76], [2.04, 2.76]]) {
    box(glass, x, .16, -.045, w, 2.10, .018);
    box(glass, x, 2.39, -.045, w, .38, .018);
  }
  box(glass, -.5, 2.31, -.045, 1.98, .45, .018);
  // roll-up wooden blind band on left transom
  for (let j = 0; j < 6; j++) box('wood:#b0834c', -2.54, 2.42 + j * .055, -.068, 1.70, .022, .02);
  // door jamb details and interior-side horizontal door pulls
  for (const x of [-1.57, .57]) {
    box('wood:#b98d56', x, 0, -.12, .10, 2.34, .18);
    rod('metal:#d8d4c8', [x + (x < 0 ? .12 : -.12), 1.02, -.17], [x + (x < 0 ? .12 : -.12), 1.38, -.17], .018, .018, 6);
  }
  box('wood:#c2965e', -.5, 2.24, -.05, 2.24, .07, .14);
  // three wood fins on front upper wall
  for (const x of [-4.5, 0, 4.5]) {
    const yb = 3.02, wb = .12, wt = .26, depth = .14;
    quad('wood:#b88b55', [x - wb, yb, -depth], [x + wb, yb, -depth], [x + wt, H, -depth], [x - wt, H, -depth]);
    for (const s of [-1, 1]) quad('wood:#9c7240', [x + s * wb, yb, -depth], [x + s * wt, H, -depth], [x + s * wt, H, 0], [x + s * wb, yb, 0]);
    quad('wood:#9c7240', [x - wb, yb, -depth], [x + wb, yb, -depth], [x + wb, yb, 0], [x - wb, yb, 0]);
  }

  // ------------------------------------------------------------------ raised oak decks and platform
  for (const s of [-1, 1]) {
    box('wood:#c59a63', s * 5.07, 0, -7, 1.26, .14, 14);
    for (let i = 0; i < 7; i++) {
      const x = s * (4.56 + i * .18);
      quad('wood:#ae814b', [x - .006, .142, 0], [x + .006, .142, 0], [x + .006, .142, -14], [x - .006, .142, -14]);
    }
    box('metal:#b7b9b4', s * 4.44, 0, -7, .11, .155, 14);
    for (let z = -.22; z > -13.9; z -= .24) {
      const x = s * 4.44;
      quad('metal:#dcddd7', [x - .036, .158, z], [x, .158, z + .036], [x + .036, .158, z], [x, .158, z - .036]);
    }
  }
  box('wood:#c49a64', 0, 0, -7.85, 6.30, .18, 5.50);
  for (let z = -5.28; z > -10.55; z -= .19)
    quad('wood:#b58852', [-3.13, .183, z], [3.13, .183, z], [3.13, .183, z - .012], [-3.13, .183, z - .012]);
  box('metal:#b7b9b4', 0, 0, -5.07, 6.38, .19, .10);
  for (const z of [-5.018, -5.022]) {
    for (let x = -3.0; x <= 3.01; x += .22)
      quad('metal:#dadbd5', [x, .135, z], [x + .034, .098, z], [x, .061, z], [x - .034, .098, z]);
  }
  for (const s of [-1, 1]) {
    box('metal:#b7b9b4', s * 3.17, 0, -7.85, .10, .19, 5.50);
    for (let z = -5.28; z > -10.40; z -= .22)
      quad('metal:#dadbd5', [s * 3.222, .135, z], [s * 3.222, .098, z + .034], [s * 3.222, .061, z], [s * 3.222, .098, z - .034]);
  }

  // ------------------------------------------------------------------ columns, speakers, clock, fire points
  const column = (cx, cz, baseY) => {
    box('tile:#c1c2ba', cx, baseY, cz, .46, .09, .46);
    box('wood:#aa7f4a', cx, baseY + .09, cz, .40, .06, .40);
    const yS = baseY + .15, yT = H - .30, hS = yT - yS;
    box('wood:#b98b55', cx, yS, cz, .36, hS, .36);
    // vertical oak grain streaks on all four faces
    const g1 = 'wood:#a27644', g2 = 'wood:#c79d68';
    for (const side of [-1, 1]) {
      const zf = cz + side * .181;
      quad(g1, [cx - .11, yS, zf], [cx - .095, yS, zf], [cx - .095, yT, zf], [cx - .11, yT, zf]);
      quad(g2, [cx + .045, yS, zf], [cx + .067, yS, zf], [cx + .067, yT, zf], [cx + .045, yT, zf]);
      const xf = cx + side * .181;
      quad(g1, [xf, yS, cz - .10], [xf, yS, cz - .082], [xf, yT, cz - .082], [xf, yT, cz - .10]);
      quad(g2, [xf, yS, cz + .055], [xf, yS, cz + .072], [xf, yT, cz + .072], [xf, yT, cz + .055]);
    }
    box('wood:#a97e49', cx, H - .30, cz, .46, .12, .46);
    box('wood:#c39a64', cx, H - .18, cz, .56, .18, .56);
  };
  const colsPos = [[-4.62,-1.9,.14],[-4.62,-5.7,.14],[-4.62,-9.5,.14],[-4.62,-12.5,.14],
    [4.62,-1.9,.14],[4.62,-5.7,.14],[4.62,-9.5,.14],[4.62,-12.5,.14],
    [-2.15,-11.8,0],[2.15,-11.8,0]];
  for (const [cx, cz, by] of colsPos) column(cx, cz, by);
  // black wall speakers on four columns
  for (const [cx, cz, s] of [[-4.62,-1.9,1],[-4.62,-9.5,1],[4.62,-1.9,-1],[4.62,-9.5,-1]]) {
    box('metal:#1e2021', cx + s * .255, 2.26, cz, .12, .22, .15);
    box('metal:#2b2d2e', cx + s * .31, 2.30, cz, .02, .13, .10);
    rod('metal:#3a3b3b', [cx + s * .19, 2.47, cz], [cx + s * .29, 2.50, cz], .012, .012, 4);
  }
  // outlets on shafts
  for (const [cx, cz, s] of [[-4.62,-5.7,1],[4.62,-5.7,-1],[4.62,-9.5,-1]]) {
    box('#f1efe6', cx + s * .187, 1.05, cz + .03, .03, .24, .08);
    for (let j = 0; j < 3; j++) box('#393a39', cx + s * .205, 1.10 + j * .065, cz + .03, .008, .026, .028);
  }
  // wall clock on right aisle column facing the hall
  {
    const cx = 4.62, cz = -5.7, xf = cx - .185, cy = 2.05, rz = .18, n = 14;
    const P = (a, r) => [xf, cy + sin(a) * r, cz + cos(a) * r];
    for (let i = 0; i < n; i++) {
      const a = i * 2 * PI / n, c = (i + 1) * 2 * PI / n;
      quad('metal:#2c2e30', P(a, .205), P(c, .205), P(c, .175), P(a, .175));
      quad('#f7f5ec', P(a, .175), P(c, .175), P(c, .012), P(a, .012));
    }
    rod('metal:#242628', [xf - .006, cy, cz], [xf - .006, cy + .12, cz + .025], .009, .009, 4);
    rod('metal:#242628', [xf - .006, cy, cz], [xf - .006, cy + .02, cz - .095], .007, .007, 4);
  }
  // fire extinguisher by left rear column, steel bin by front left
  lathe('#a42522', -4.32, -9.15, .15, [[.10, 0], [.10, .42], [.055, .50], [.028, .52]], 10);
  lathe('metal:#2b2b2b', -4.32, -9.15, .64, [[.04, 0], [.03, .05]], 8);
  lathe('metal:#aaaca8', -4.18, -5.15, .14, [[.15, 0], [.145, .55], [.16, .57]], 14, 1);
  lathe('#3a3a37', -4.18, -5.15, .70, [[.16, 0], [.155, .035]], 14);

  // ------------------------------------------------------------------ perimeter and island bookcases
  // side runs: 7 modules each side, z centers -1.525 .. -11.275
  const sideZ = [];
  for (let i = 0; i < 7; i++) sideZ.push(-0.65 - (i + .5) * 1.75);
  const headerCols = ['glow:#d6edf1','glow:#eaf5f3','glow:#dff1f2','glow:#f0f6ef'];
  for (let i = 0; i < 7; i++) {
    const z = sideZ[i];
    bookcase(box, quad, -5.50, z, PI / 2, 1.73, .40, 2.00, .14, 2, 4, 101 + i * 7, headerCols[i % 4]);
    bookcase(box, quad, 5.50, z, -PI / 2, 1.73, .40, 2.00, .14, 2, 4, 211 + i * 9, headerCols[(i + 1) % 4]);
  }
  // rear run: 5 modules, x centers -4.30..4.30
  const rearX = [];
  for (let i = 0; i < 5; i++) rearX.push(-4.30 + i * 2.15);
  for (let i = 0; i < 5; i++)
    bookcase(box, quad, rearX[i], -13.70, 0, 2.13, .40, 2.00, 0, 2, 4, 331 + i * 11, headerCols[(i + 2) % 4]);
  // two low shelf islands framing the reception platform
  bookcase(box, quad, -2.72, -7.25, PI / 2, 1.65, .40, 1.50, .18, 2, 3, 451, null);
  bookcase(box, quad, 2.72, -7.25, -PI / 2, 1.65, .40, 1.50, .18, 2, 3, 463, null);
  // low white caps/shelves on island tops
  box('#f3f1e9', -2.72, 1.78, -7.25, .44, .05, 1.70);
  box('#f3f1e9', 2.72, 1.78, -7.25, .44, .05, 1.70);

  // ------------------------------------------------------------------ sign lettering (6 max)
  // reception counter is built below; first the category sign boards
  sign(-5.295, 2.39, sideZ[1], 1.48, .23, 'زبان خارجه', '', 'transparent', '#253a3a', PI / 2);
  sign(5.295, 2.39, sideZ[4], 1.48, .23, 'روانشناسی', '', 'transparent', '#253a3a', -PI / 2);
  sign(rearX[1], 2.25, -13.485, 1.86, .23, 'ادبیات', '', 'transparent', '#253a3a', 0);
  sign(rearX[3], 2.25, -13.485, 1.86, .23, 'فلسفه', '', 'transparent', '#253a3a', 0);
  sign(-5.295, 2.39, sideZ[4], 1.48, .23, 'کودک و نوجوان', '', 'transparent', '#253a3a', PI / 2);
  // (sixth sign is the gold reception lettering placed on the curved counter after it is built)

  // ------------------------------------------------------------------ reception counter on platform
  const zfDesk = x => -9.10 - .18 * Math.pow(x / 2.3, 2);
  const deskY0 = .18, deskY1 = 1.16, deskTh = .075;
  const deskN = 18;
  for (let i = 0; i < deskN; i++) {
    const x0 = -2.3 + 4.6 * i / deskN, x1 = -2.3 + 4.6 * (i + 1) / deskN;
    const z0 = zfDesk(x0), z1 = zfDesk(x1);
    quad('#f4f2e9', [x0, deskY0, z0], [x1, deskY0, z1], [x1, deskY1, z1], [x0, deskY1, z0]);
    quad('#efede3', [x0, deskY0, z0 - deskTh], [x1, deskY0, z1 - deskTh], [x1, deskY1, z1 - deskTh], [x0, deskY1, z0 - deskTh]);
    quad('#fbfaf4', [x0, deskY1, z0], [x1, deskY1, z1], [x1, deskY1, z1 - deskTh], [x0, deskY1, z0 - deskTh]);
  }
  quad('#f4f2e9', [-2.3, deskY0, zfDesk(-2.3)], [-2.3, deskY0, zfDesk(-2.3) - deskTh],
    [-2.3, deskY1, zfDesk(-2.3) - deskTh], [-2.3, deskY1, zfDesk(-2.3)]);
  quad('#f4f2e9', [2.3, deskY0, zfDesk(2.3)], [2.3, deskY0, zfDesk(2.3) - deskTh],
    [2.3, deskY1, zfDesk(2.3) - deskTh], [2.3, deskY1, zfDesk(2.3)]);
  // thin gold border lines and arabesque corner scrolls on the counter front
  const gold = 'metal:#b19a63';
  for (const y of [deskY1 - .065, deskY0 + .055]) {
    for (let i = 0; i < 12; i++) {
      const xa = -2.05 + 4.1 * i / 12, xb = -2.05 + 4.1 * (i + 1) / 12;
      rod(gold, [xa, y, zfDesk(xa) + .012], [xb, y, zfDesk(xb) + .012], .006, .006, 4);
    }
  }
  for (const side of [-1, 1]) {
    const x0 = side * 2.06, x1 = side * 1.28;
    for (let s = 0; s < 5; s++) {
      const yy = deskY0 + .18 + s * .17;
      const pts = [[x0, yy], [x0 - side * .10, yy + .07], [x0 - side * .20, yy + .02],
        [x0 - side * .16, yy - .05], [x0 - side * .075, yy - .015]];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], c = pts[i + 1];
        rod(gold, [a[0], a[1], zfDesk(a[0]) + .014], [c[0], c[1], zfDesk(c[0]) + .014], .0055, .0055, 4);
      }
    }
    rod(gold, [x1, deskY0 + .15, zfDesk(x1) + .014], [x1, deskY1 - .10, zfDesk(x1) + .014], .0055, .0055, 4);
  }
  // main counter lettering
  sign(0.05, .78, -9.045, 2.75, .40, 'مرکز تبادل کتاب', '', 'transparent', '#aa9156', 0);
  // inner work shelf behind counter front
  box('#eceae0', 0, .95, -9.62, 4.2, .06, .62);
  box('#e7e4d9', -2.05, .20, -9.62, .08, .78, .58);
  box('#e7e4d9', 2.05, .20, -9.62, .08, .78, .58);
  // countertop objects: book stack and small POS monitor
  for (let i = 0; i < 4; i++) box(palette[(i * 5 + 2) % palette.length], -1.0, deskY1 + i * .032, -9.22, .24 - i * .015, .03, .18);
  box('#1e2225', 1.35, deskY1 + .18, -9.22, .34, .27, .035);
  box('glow:#bfe1f3', 1.35, deskY1 + .20, -9.198, .28, .20, .012);
  box('#2b2e30', 1.35, deskY1, -9.22, .05, .18, .05);
  box('#282b2d', 1.35, deskY1 + .005, -9.15, .28, .022, .11);

  // white cubby shelving behind the counter
  const cubY = .18, cubH = 1.62, cubX = 2.35, cubZ = -10.44;
  box('#f2f0e7', 0, cubY, cubZ - .12, 4.7, cubH, .04);
  for (let i = 0; i <= 6; i++) {
    const x = -cubX + i * (4.7 / 6);
    box('#f2f0e7', x, cubY, cubZ, .06, cubH, .28);
  }
  box('#f2f0e7', 0, cubY + cubH - .035, cubZ, 4.7, .07, .30);
  box('#f2f0e7', 0, cubY, cubZ, 4.7, .07, .30);
  const cubRows = 4, cubCellH = (cubH - .07) / cubRows;
  for (let r = 1; r < cubRows; r++) box('#f2f0e7', 0, cubY + r * cubCellH - .015, cubZ, 4.7, .035, .27);
  for (let c = 0; c < 6; c++) for (let r = 0; r < cubRows; r++) {
    const seed = 701 + c * 13 + r * 29;
    if (seed % 4 === 0) continue;
    const n = 2 + seed % 5, xL = -cubX + c * (4.7 / 6) + .08, xR = -cubX + (c + 1) * (4.7 / 6) - .08;
    const w = Math.min(.28, xR - xL - .04), cx = (xL + xR) / 2 + ((seed % 3) - 1) * .03;
    for (let j = 0; j < n; j++) {
      const th = .026 + ((seed + j * 7) % 3) * .006;
      box(palette[(seed + j * 3) % palette.length], cx, cubY + r * cubCellH + .02 + j * .034,
        cubZ - .03, w - j * .008, th, .19);
    }
  }
  // blue information screen on a pole and glass terrariums on the cubby top
  rod('metal:#242628', [0.65, cubY + cubH, cubZ], [0.65, 2.18, cubZ], .025, .02, 6);
  box('#1d2124', 0.65, 2.04, cubZ + .02, .74, .42, .05);
  box('glow:#bfe2f4', 0.65, 2.07, cubZ + .05, .66, .35, .012);
  for (let i = 0; i < 3; i++) box(i === 0 ? '#2e83c4' : '#8ab7d2', .65, 2.31, cubZ + .062, .56 - i * .12, .035, .008);
  for (const x of [-1.85, 1.92]) {
    disc('wood:#5c4631', x, cubZ + .05, cubY + cubH + .005, .12, .12, .025, 12);
    ball('glass:#d9ecd8', x, cubY + cubH + .17, cubZ + .05, .125, .16, .125, 10);
    ball('#5d8c48', x, cubY + cubH + .14, cubZ + .05, .07, .07, .07, 7);
  }

  // ------------------------------------------------------------------ front right: book-spine feature wall, bench, tree
  box('wood:#3c3027', 3.25, 0, -3.86, 2.42, 1.80, .14);
  bookSpineWall(quad, box, 2.08, 4.42, -3.785, .15, 1.76, 1401);
  for (const x of [2.02, 4.48]) {
    box('tile:#bebfb8', x, 0, -3.84, .18, .09, .20);
    box('wood:#aa7e49', x, .09, -3.84, .14, 2.28, .18);
    box('wood:#c59b65', x, 2.35, -3.84, .18, .12, .22);
    for (let j = 0; j < 5; j++) quad('wood:#9f7441', [x - .04 + j * .02, .14, -3.928], [x - .034 + j * .02, .14, -3.928],
      [x - .034 + j * .02, 2.30, -3.928], [x - .04 + j * .02, 2.30, -3.928]);
  }
  // dark timber bench on black steel frame
  box('#5e3f2a', 2.56, .43, -3.16, .617, .045, .48); box('#644530', 3.20, .43, -3.16, .617, .045, .48);
  box('#6a4a33', 3.84, .43, -3.16, .617, .045, .48);
  for (const x of [2.32, 4.08]) for (const z of [-3.35, -2.97]) box('metal:#202120', x, 0, z, .05, .43, .05);
  box('metal:#202120', 2.32, .08, -3.16, .04, .04, .40);
  box('metal:#202120', 4.08, .08, -3.16, .04, .04, .40);
  // two square planters on the bench ends
  for (const x of [2.43, 3.97]) {
    box('wood:#9e5b31', x, .475, -3.16, .28, .25, .28);
    box('wood:#2e2620', x, .70, -3.16, .24, .03, .24);
    snakePlant(quad, lathe, x, .71, -3.16, .60, Math.round(x * 10));
  }
  // white ceramic pot with slender flowering tree at the right end
  branchTree(box, quad, lathe, rod, ball, 4.15, -2.62, 0, .47, .92);

  // white study table and wooden chairs in front right
  box('#f4f2e9', 1.35, .72, -2.45, .86, .045, 1.24);
  for (const x of [.96, 1.74]) for (const z of [-3.02, -1.88]) box('#eceae0', x, 0, z, .045, .72, .045);
  box('#efede3', 1.35, .08, -2.45, .72, .035, .06);
  box('#f4f2e9', 1.35, .40, -3.04, .78, .50, .035);
  // two books and loose sheets on table
  box(palette[0], 1.17, .765, -2.72, .19, .022, .26);
  box('#efe5cc', 1.17, .787, -2.72, .18, .004, .25);
  quad('#faf8ef', [1.36, .766, -2.49], [1.68, .766, -2.56], [1.71, .766, -2.25], [1.39, .766, -2.18]);
  quad('#e8e0cb', [1.43, .768, -2.45], [1.63, .768, -2.5], [1.66, .768, -2.28], [1.46, .768, -2.23]);
  woodChair(box, .78, -2.45, PI / 2, '#c89b5f');
  woodChair(box, 1.92, -2.45, -PI / 2, '#c29459');
  snakePlant(quad, lathe, 1.35, 0, -1.35, .95, 311, '#555650');

  // ------------------------------------------------------------------ front left: round seating table and palm
  {
    const x = -2.55, z = -2.25;
    lathe('#f0eee5', x, z, 0, [[.22, 0], [.10, .04], [.055, .20], [.052, .42], [.30, .50]], 14);
    lathe('fabric:#f1dfe2', x, z, .43, [[.22, 0], [.34, .12], [.395, .26], [.405, .31]], 16);
    disc('#f6e7e9', x, z, .71, .41, .41, .035, 20);
    // small tea cups / book on the table
    lathe('#f6f2e8', x - .12, z + .04, .745, [[.035, 0], [.045, .08], [.041, .08]], 8);
    box(palette[9], x + .13, .745, z + .08, .22, .026, .16);
  }
  foldingChair(rod, quad, -3.25, -2.25, PI / 2, '#6f4d3c');
  foldingChair(rod, quad, -1.85, -2.25, -PI / 2, '#7d7a72');
  foldingChair(rod, quad, -2.55, -2.95, 0, '#6d5040');
  foldingChair(rod, quad, -2.55, -1.55, PI, '#5e5c57');
  palm(box, quad, lathe, rod, ball, -3.95, -1.05, 0, 2.20, '#eeeae0', 23);

  // ------------------------------------------------------------------ platform furniture
  // white pedestal tables on left side of platform
  roundTable(box, disc, lathe, -1.75, -5.95, .18, .34, .72, '#f7f4eb');
  woodChair(box, -2.33, -5.95, PI / 2, '#c6975b', .18);
  woodChair(box, -1.18, -6.15, -PI / 2 + .35, '#c6975b', .18);
  box(palette[3], -1.80, .905, -5.92, .18, .022, .24);
  box('#efe6cc', -1.80, .927, -5.92, .17, .004, .23);
  lathe('#f3efe4', -1.58, -5.88, .90, [[.04, 0], [.055, .09], [.05, .09]], 8);
  roundTable(box, disc, lathe, .48, -5.85, .18, .31, .70, '#f7f4eb');
  woodChair(box, .48, -6.40, 0, '#c6975b', .18);
  woodChair(box, 1.02, -5.85, -PI / 2, '#c6975b', .18);

  // turquoise-cloth staff desk with monitor, keyboard, office chair
  {
    const x = 1.86, z = -6.00, y0 = .18;
    lathe('fabric:#1fa5c4', x, z, y0, [[.34, 0], [.375, .70], [.39, .74]], 16);
    disc('fabric:#27aecb', x, z, y0 + .72, .39, .39, .035, 20);
    const top = y0 + .745;
    box('#23282b', x - .02, top + .17, z - .03, .46, .29, .04);
    box('glow:#c4e3f4', x - .02, top + .185, z - .008, .40, .24, .012);
    box('#2c3032', x - .02, top, z - .03, .06, .17, .05);
    box('#25292b', x - .02, top + .01, z + .14, .34, .025, .12);
    box('#202324', x + .30, top + .005, z + .05, .08, .022, .15); // mouse
    // black task chair behind desk
    const cx = 2.42, cz = -6.12;
    lathe('metal:#252728', cx, cz, y0 + .02, [[.23, 0], [.19, .05], [.06, .10]], 10);
    rod('metal:#242627', [cx, y0 + .08, cz], [cx, y0 + .42, cz], .035, .03, 6);
    box('#26292b', cx, y0 + .42, cz, .46, .07, .44);
    box('#242728', cx, y0 + .52, cz - .20, .42, .42, .06);
    box('#2e3234', cx, y0 + .82, cz - .20, .36, .06, .10);
    for (let i = 0; i < 5; i++) {
      const a = i * 2 * PI / 5;
      rod('metal:#252728', [cx, y0 + .10, cz], [cx + cos(a) * .26, y0 + .035, cz + sin(a) * .26], .016, .012, 4);
      disc('metal:#1f2122', cx + cos(a) * .27, cz + sin(a) * .27, y0, .035, .035, .035, 6);
    }
  }
  // three black cone pendants over the right platform
  conePendant(lathe, disc, rod, 1.22, -5.62, 2.06, H);
  conePendant(lathe, disc, rod, 1.86, -6.72, 2.02, H);
  conePendant(lathe, disc, rod, 2.48, -5.72, 2.12, H);

  // tall palms flanking the reception desk on the platform
  palm(box, quad, lathe, rod, ball, -2.80, -9.88, .18, 2.25, '#e9e4d8', 37);
  palm(box, quad, lathe, rod, ball, 2.88, -10.05, .18, 2.10, '#e9e4d8', 41);

  // dark timber bench and snake planters in front of the platform (left of the walkway)
  {
    const x0 = -3.35, x1 = -1.55, z = -4.52, y = .44;
    for (let i = 0; i < 4; i++)
      box(i % 2 ? '#5c3b27' : '#64402a', (x0 + x1) / 2, y, z - .18 + i * .12, x1 - x0, .045, .105);
    for (const x of [x0 + .08, x1 - .08]) {
      box('metal:#202120', x - .03, 0, z - .20, .05, .44, .05);
      box('metal:#202120', x + .03, 0, z + .20, .05, .44, .05);
      box('metal:#202120', x, .08, z, .04, .04, .44);
    }
    for (const x of [-3.05, -1.85]) {
      box('wood:#985b36', x, .465, z + .02, .26, .22, .24);
      box('#2c241d', x, .675, z + .02, .22, .025, .21);
      snakePlant(quad, lathe, x, .69, z + .02, .55, Math.round(-x * 10));
    }
  }
  // white potted flowering tree in front of the platform
  branchTree(box, quad, lathe, rod, ball, -1.10, -4.34, 0, .42, .82);

  // ------------------------------------------------------------------ shelf-top pothos and small plants
  const sidePlantZ = [-1.4, -5.2, -9.6];
  for (let i = 0; i < sidePlantZ.length; i++) {
    pothos(box, quad, lathe, rod, ball, -5.38, 2.24, sidePlantZ[i], 1, 0, 11 + i, 1.05);
    pothos(box, quad, lathe, rod, ball, 5.38, 2.24, sidePlantZ[i] - .9, -1, 0, 31 + i, 1.10);
  }
  for (const [x, s, drop] of [[-3.55, 51, 1.15], [-.95, 53, .95], [1.70, 57, 1.05]])
    pothos(box, quad, lathe, rod, ball, x, 2.10, -13.62, 0, 1, s, drop);
  pothos(box, quad, lathe, rod, ball, -2.72, 1.83, -6.70, 1, 0, 63, .85);
  pothos(box, quad, lathe, rod, ball, 2.72, 1.83, -7.80, -1, 0, 67, .90);
  // tiny potted succulents on a few headers
  for (const [x, y, z, k] of [[-5.42, 2.52, -3.7, 1],[5.42, 2.52, -6.2, 2],[-2.1, 2.38, -13.63, 3]])
    lathe(k % 2 ? '#e8e4d8' : '#a86e4c', x, z, y, [[.045, 0], [.055, .07], [.05, .10]], 8);

  // ------------------------------------------------------------------ hanging book installation
  let hs = 20240738;
  const hr = () => { hs = (hs * 1664525 + 1013904223) >>> 0; return hs / 4294967296; };
  const nearColumn = (x, z) => {
    for (const [cx, cz] of colsPos) if (Math.abs(x - cx) < .43 && Math.abs(z - cz) < .43) return true;
    return false;
  };
  const hangBook = (x, y, z, open, cover, scale) => {
    const yaw = hr() * 2 * PI, tilt = (hr() - .5) * 1.7, roll = (hr() - .5) * 1.4;
    const cy = cos(yaw), sy = sin(yaw), ct = cos(tilt), st = sin(tilt), cr = cos(roll), sr = sin(roll);
    // basis: a along book width, b along book height, n normal
    const a = [cy * cr + sy * st * sr, ct * sr, -sy * cr + cy * st * sr];
    const b = [-cy * sr + sy * st * cr, ct * cr, sy * sr + cy * st * cr];
    const n = [sy * ct, -st, cy * ct];
    const A = (.095 + hr() * .045) * scale, B = (.14 + hr() * .055) * scale;
    if (open) {
      const fold = .12 + hr() * .17, dip = .13 + hr() * .17;
      for (const s of [-1, 1]) {
        const ex = s * A * cos(fold), ey = -A * sin(fold) - dip, ez = s * A * sin(fold) * .35;
        const cR = [x + ex, y + ey, z + ez];
        const sp0 = [x - b[0] * B, y - b[1] * B, z - b[2] * B];
        const sp1 = [x + b[0] * B, y + b[1] * B, z + b[2] * B];
        const out0 = [cR[0] - b[0] * B, cR[1] - b[1] * B, cR[2] - b[2] * B];
        const out1 = [cR[0] + b[0] * B, cR[1] + b[1] * B, cR[2] + b[2] * B];
        quad(cover, sp0, sp1, out1, out0);
        const off = .006;
        quad('#efe4c8', [sp0[0] - n[0] * off, sp0[1] - n[1] * off, sp0[2] - n[2] * off],
          [sp1[0] - n[0] * off, sp1[1] - n[1] * off, sp1[2] - n[2] * off],
          [out1[0] - n[0] * off, out1[1] - n[1] * off, out1[2] - n[2] * off],
          [out0[0] - n[0] * off, out0[1] - n[1] * off, out0[2] - n[2] * off]);
      }
    } else {
      const T = .014 + hr() * .010;
      const P = (sa, sb, sn) => [x + a[0] * sa * A + b[0] * sb * B + n[0] * sn * T,
        y + a[1] * sa * A + b[1] * sb * B + n[1] * sn * T,
        z + a[2] * sa * A + b[2] * sb * B + n[2] * sn * T];
      quad(cover, P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1));
      quad(cover, P(-1, -1, -1), P(1, -1, -1), P(1, 1, -1), P(-1, 1, -1));
      quad('#efe4c8', P(-1, 1, -1), P(1, 1, -1), P(1, 1, 1), P(-1, 1, 1));
      quad('#eadfc1', P(-1, -1, -1), P(1, -1, -1), P(1, -1, 1), P(-1, -1, 1));
      quad('#e8dcc0', P(1, -1, -1), P(1, 1, -1), P(1, 1, 1), P(1, -1, 1));
      quad('#e8dcc0', P(-1, -1, -1), P(-1, 1, -1), P(-1, 1, 1), P(-1, -1, 1));
    }
    const wireTop = [x, H - .015, z];
    rod('metal:#5d5a53', wireTop, [x, y + .09, z], .0042, .0042, 3);
  };
  let placed = 0, tries = 0;
  while (placed < 92 && tries++ < 500) {
    const u = ((placed * 0.6180339887 + tries * 0.137) % 1);
    const v = ((placed * 0.7548776662 + tries * 0.291) % 1);
    const x = -4.55 + 9.1 * u;
    const z = -1.05 - 11.9 * v;
    if (nearColumn(x, z)) continue;
    let y = 2.42 + hr() * .72;
    if (Math.abs(x) < 3.4 && z < -4.5 && z > -11.2) y = 2.40 + hr() * .62;
    const open = hr() < .68;
    const cover = palette[Math.floor(hr() * palette.length)];
    hangBook(x, y, z, open, cover, .82 + hr() * .30);
    placed++;
  }

  // ------------------------------------------------------------------ final small details
  // ceiling security cameras and sensors
  for (const [x, z] of [[-4.9, -1.2], [4.8, -9.2], [-4.7, -12.9]]) {
    box('#f0ede4', x, H - .18, z, .15, .12, .10);
    disc('metal:#242628', x, z + .03, H - .23, .042, .042, .04, 7);
  }
  for (const [x, z] of [[-2.6, -3.4], [1.8, -7.9], [-.3, -11.7]])
    disc('#f0ede4', x, z, H - .055, .055, .055, .035, 10);
  // Persian rug/tapestry panel on rear-left shelf end (simplified geometric motif, mirrored in photos)
  {
    const x = -4.95, z = -12.98, y0 = .28;
    quad('#1f4a4a', [x - .43, y0, z], [x + .43, y0, z], [x + .43, y0 + 1.05, z], [x - .43, y0 + 1.05, z]);
    quad('#d6c48c', [x - .37, y0 + .06, z + .004], [x + .37, y0 + .06, z + .004], [x + .37, y0 + .99, z + .004], [x - .37, y0 + .99, z + .004]);
    quad('#203f47', [x - .34, y0 + .09, z + .008], [x + .34, y0 + .09, z + .008], [x + .34, y0 + .96, z + .008], [x - .34, y0 + .96, z + .008]);
    for (let i = 0; i < 4; i++) {
      const yy = y0 + .16 + i * .20;
      quad('#b9a36c', [x - .22, yy, z + .012], [x + .22, yy, z + .012], [x + .17, yy + .10, z + .012], [x - .17, yy + .10, z + .012]);
      quad('#e6d8ac', [x - .06, yy + .03, z + .016], [x + .06, yy + .03, z + .016], [x + .04, yy + .08, z + .016], [x - .04, yy + .08, z + .016]);
    }
  }
}
