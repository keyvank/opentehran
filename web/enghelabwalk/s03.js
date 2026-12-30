import { walks } from './street.js';

// Enghelab, 1000–1500 m (Valiasr Crossroads quarter). Wall runs and storey
// heights are the local OSM/scene.pack footprints in target/enghelabwalk
// lots.json; the shop/cafe/theatre pins are from roster.txt (Hamoun, Saba
// Garden & Mansion, Valiasr, Rooberoo, Ghadir/Ghandriz, Eastgah). The
// playbill tickets, Saba tile chain and Valiasr cross inlays are original
// interpretations, not surveyed paving; the tiled friezes, gereh timber
// screens, louvers and copper rain goods are likewise estimated upper-storey
// treatments placed on those mapped walls, clear of the authored street level.
const grade = .177;

function wall(x, z, a, t, towardZ) {
  let dx = a - x, dz = t - z;
  const len = Math.hypot(dx, dz);
  let c = dx / len, s = dz / len;
  if (c * towardZ < 0) {
    [x, a] = [a, x];
    [z, t] = [t, z];
    c = -c;
    s = -s;
  }
  return { len, p: (u, y, v) => [x + c * u - s * v, y, z + s * u + c * v] };
}

function face(b, p, key, l, r, y, h, v) {
  b.quad(key, p(l, y, v), p(r, y, v), p(r, y + h, v), p(l, y + h, v));
}

// Shallow projecting joinery attached to a real wall plane (five faces).
function notch(b, p, key, l, r, y, h, d) {
  face(b, p, key, l, r, y, h, d);
  b.quad(key, p(l, y, 0), p(r, y, 0), p(r, y, d), p(l, y, d));
  b.quad(key, p(l, y + h, 0), p(l, y + h, d), p(r, y + h, d), p(r, y + h, 0));
  b.quad(key, p(l, y, 0), p(l, y, d), p(l, y + h, d), p(l, y + h, 0));
  b.quad(key, p(r, y, 0), p(r, y + h, 0), p(r, y + h, d), p(r, y, d));
}

function diamondWall(b, p, key, u, y, ru, ry, v) {
  b.quad(key, p(u, y + ry, v), p(u - ru, y, v), p(u, y - ry, v), p(u + ru, y, v));
}

function frieze(b, p, a, t, y, h, step, palette, back = 'brick') {
  face(b, p, back, a, t, y, h, .07);
  face(b, p, 'bronze', a, t, y, .045, .12);
  face(b, p, 'bronze', a, t, y + h - .045, .045, .12);
  const clear = .11, n = Math.max(1, Math.floor((t - a - clear) / step));
  const pitch = (t - a - clear) / n;
  for (let i = 0; i < n; i++) {
    const u = a + clear / 2 + (i + .5) * pitch;
    const yc = y + h / 2, ru = pitch * .29, ry = h * .28;
    const key = palette[i % palette.length];
    diamondWall(b, p, key, u, yc, ru, ry, .105);
    diamondWall(b, p, i % 3 === 0 ? 'ivory' : palette[(i + 2) % palette.length],
      u, yc, ru * .38, ry * .38, .118);
  }
}

function course(b, p, a, t, y, h, d) {
  notch(b, p, 'ivory', a + .025, t - .025, y, h, d);
  face(b, p, 'stoneRose', a + .055, t - .055, y + h * .29, h * .34, d + .012);
}

// Elevated timber lattice screen with a projecting stone sill and hood.
function screen(b, p, u, y, w, h, wood = 'earth', accent = 'cherry') {
  const l = u - w / 2, r = u + w / 2;
  face(b, p, 'slate', l + .07, r - .07, y + .07, h - .14, .075);
  face(b, p, wood, l, l + .085, y, h, .14);
  face(b, p, wood, r - .085, r, y, h, .14);
  face(b, p, wood, l + .085, r - .085, y, .085, .14);
  face(b, p, wood, l + .085, r - .085, y + h - .085, .085, .14);
  notch(b, p, 'stoneRose', l - .07, r + .07, y - .14, .095, .20);
  notch(b, p, 'ivory', l - .05, r + .05, y + h, .085, .16);
  face(b, p, 'bronze', l + .1, r - .1, y + .1, .032, .155);
  face(b, p, 'bronze', l + .1, r - .1, y + h - .132, .032, .155);
  const n = Math.max(4, Math.round(w / .21)), span = w - .27;
  for (let i = 0; i < n; i++) {
    const x = u - span / 2 + span * i / (n - 1);
    face(b, p, i % 3 === 0 ? accent : wood, x - .023, x + .023, y + .14, h - .28, .132);
  }
  for (const k of [.36, .68])
    face(b, p, 'umber', l + .1, r - .1, y + h * k - .022, .044, .158);
}

function louver(b, p, u, y, w, h) {
  const l = u - w / 2, r = u + w / 2;
  face(b, p, 'slate', l + .07, r - .07, y + .07, h - .14, .07);
  face(b, p, 'bronze', l, l + .075, y, h, .13);
  face(b, p, 'bronze', r - .075, r, y, h, .13);
  face(b, p, 'bronze', l + .075, r - .075, y, .075, .13);
  face(b, p, 'bronze', l + .075, r - .075, y + h - .075, .075, .13);
  notch(b, p, 'ivory', l - .05, r + .05, y - .12, .08, .17);
  const n = Math.max(5, Math.floor(h / .17));
  for (let i = 0; i < n; i++) {
    const yv = y + .13 + (h - .26) * (i / (n - 1));
    face(b, p, 'steel', l + .11, r - .11, yv - .028, .056, .155);
  }
}

function sabaPanel(b, p, u, y, w, h) {
  const l = u - w / 2, r = u + w / 2;
  face(b, p, 'cobalt', l, r, y, h, .09);
  face(b, p, 'bronze', l, r, y, .075, .13);
  face(b, p, 'bronze', l, r, y + h - .075, .075, .13);
  face(b, p, 'bronze', l, l + .075, y, h, .13);
  face(b, p, 'bronze', r - .075, r, y, h, .13);
  face(b, p, 'ivory', l + .075, r - .075, y + .075, .045, .12);
  face(b, p, 'ivory', l + .075, r - .075, y + h - .12, .045, .12);
  const cx = u, cy = y + h / 2;
  const ru = Math.min(w * .31, h * .62), ry = Math.min(h * .30, ru * .65);
  diamondWall(b, p, 'teal', cx, cy, ru, ry, .115);
  diamondWall(b, p, 'stoneRose', cx, cy, ru * .72, ry * .72, .13);
  diamondWall(b, p, 'goldLight', cx, cy, ru * .38, ry * .38, .145);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const x = u + sx * (w / 2 - .55), yy = cy + sy * (h / 2 - .44);
    diamondWall(b, p, sx * sy > 0 ? 'ivory' : 'teal', x, yy, .17, .22, .125);
    diamondWall(b, p, 'bronze', x, yy, .075, .10, .142);
  }
}

function sashWindow(b, p, u, y, w, h) {
  const l = u - w / 2, r = u + w / 2;
  notch(b, p, 'earth', l - .1, r + .1, y + h, .14, .18);
  notch(b, p, 'stoneRose', l - .14, r + .14, y - .14, .11, .24);
  face(b, p, 'earth', l, l + .1, y, h, .13);
  face(b, p, 'earth', r - .1, r, y, h, .13);
  face(b, p, 'earth', l + .1, r - .1, y, .1, .13);
  face(b, p, 'earth', l + .1, r - .1, y + h - .1, .1, .13);
  face(b, p, 'slate', l + .1, r - .1, y + .1, h - .2, .085);
  face(b, p, 'ivory', u - .025, u + .025, y + .1, h - .2, .115);
  face(b, p, 'ivory', l + .1, r - .1, y + h * .52 - .022, .044, .115);
  face(b, p, 'teal', l - .03, r + .03, y + h + .16, .12, .135);
  face(b, p, 'bronze', u - .16, u + .16, y + h + .28, .07, .15);
}

function gutter(b, p, a, t, y, dropU) {
  notch(b, p, 'bronze', a + .07, t - .07, y, .13, .24);
  face(b, p, 'metal', a + .1, t - .1, y + .045, .032, .255);
  const n = Math.max(2, Math.floor((t - a) / 2.4));
  for (let i = 1; i < n; i++) {
    const u = a + (t - a) * i / n;
    face(b, p, 'iron', u - .032, u + .032, y - .16, .29, .135);
    face(b, p, 'iron', u - .032, u + .032, y + .05, .05, .255);
  }
  if (dropU != null) {
    b.rod('bronze', p(dropU, y + .02, .18), p(dropU, 3.55, .13), .055, .055, 5);
    b.rod('metal', p(dropU, y + .12, .17), p(dropU, y - .02, .30), .062, .055, 5);
    notch(b, p, 'bronze', dropU - .13, dropU + .13, y + .12, .18, .26);
    for (const cy of [5.4, 8.1]) {
      if (cy > y - .4) continue;
      face(b, p, 'iron', dropU - .085, dropU + .085, cy, .05, .145);
    }
  }
}

function eave(b, p, a, t, h, dropU) {
  const gy = h - .75;
  course(b, p, a, t, gy - .55, .18, .34);
  gutter(b, p, a, t, gy, dropU);
}

// Flush ground graphics in the clear street-side margin of the authored
// walks (between the tactile strip and the existing grates/kerb).
function groundKit(run, b) {
  const { x, z, c, s, w, side } = run;
  const vc = -.16 * side;
  const g = (u, t) => {
    const v = vc + t;
    return [x + c * u - s * v, grade, z + s * u + c * v];
  };
  const rect = (key, u0, u1, t0, t1) =>
    b => b.quad(key, g(u0, t0), g(u0, t1), g(u1, t1), g(u1, t0));
  const diamond = (b, key, u, t, ru, rt) =>
    b.quad(key, g(u, t + rt), g(u + ru, t), g(u, t - rt), g(u - ru, t));
  const ring = (b, key, u, t, ou, ot, iu, it) => {
    const O = [g(u, t + ot), g(u + ou, t), g(u, t - ot), g(u - ou, t)];
    const I = [g(u, t + it), g(u + iu, t), g(u, t - it), g(u - iu, t)];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      b.quad(key, O[i], O[j], I[j], I[i]);
    }
  };
  const span = w - .34, start = -span / 2;
  for (const t of [-.178, .146]) rect('bronze', start, start + span, t, t + .032)(b);
  return { rect, diamond, ring, span, start };
}

// 1000–1048 m: theatre-ticket lozenges opposite Hamoun/A&M.
function ticketInlay(b, run) {
  const k = groundKit(run, b), { rect, ring, diamond, span, start } = k;
  const n = Math.floor(span / 1.18), step = span / n;
  for (let i = 0; i < n; i++) {
    const u = start + (i + .5) * step;
    rect(i % 2 ? 'stoneRose' : 'steel', u - step / 2 + .03, u - step / 2 + .07, -.13, .13)(b);
    const col = ['cherry', 'enamelBlue', 'teal'][i % 3];
    ring(b, col, u, 0, .232, .14, .128, .077);
    diamond(b, i % 2 ? 'ivory' : 'goldLight', u, 0, .128, .077);
    diamond(b, i % 2 ? 'stoneRose' : 'bronze', u - .365, 0, .06, .105);
    diamond(b, i % 2 ? 'bronze' : 'stoneRose', u + .365, 0, .06, .105);
  }
}

// 1100–1148 m: glazed hasht-bahi / Saba garden diamond chain.
function sabaInlay(b, run) {
  const k = groundKit(run, b), { rect, ring, diamond, span, start } = k;
  const n = Math.floor(span / .82), step = span / n;
  for (let i = 0; i < n; i++) {
    const u = start + (i + .5) * step;
    const col = ['teal', 'cobalt', 'stoneRose', 'enamelBlue'][i % 4];
    ring(b, col, u, 0, .285, .126, .17, .074);
    diamond(b, i % 2 ? 'ivory' : 'goldLight', u, 0, .17, .074);
    if (i < n - 1) {
      const ub = u + step / 2;
      diamond(b, i % 2 ? 'goldLight' : 'stoneRose', ub, 0, .072, .105);
    }
  }
}

// 1200–1248 m: Valiasr crossroads crosses and milestone diamonds.
function crossInlay(b, run) {
  const k = groundKit(run, b), { rect, diamond, span, start } = k;
  const n = Math.floor(span / .98), step = span / n;
  for (let i = 0; i < n; i++) {
    const u = start + (i + .5) * step;
    rect(i % 2 ? 'ivory' : 'goldLight', u - .078, u + .078, -.075, .075)(b);
    rect('bronze', u - .345, u - .078, -.045, .045)(b);
    rect('stoneRose', u + .078, u + .345, -.045, .045)(b);
    rect(i % 2 ? 'cobalt' : 'teal', u - .045, u + .045, .075, .132)(b);
    rect(i % 2 ? 'teal' : 'cobalt', u - .045, u + .045, -.132, -.075)(b);
    if (i < n - 1) {
      const ub = u + step / 2;
      diamond(b, i % 2 ? 'slate' : 'goldLight', ub, 0, .085, .112);
    }
  }
}

function northFront(b) {
  // Book row: three stacked shop-house walls and the Saba / Valiasr corner.
  let w = wall(305, -113, 262, -112, -1);
  frieze(b, w.p, .16, w.len - .16, 3.74, .62, .76,
    ['cobalt', 'teal', 'stoneRose', 'goldLight', 'ivory'], 'brick');
  course(b, w.p, .02, w.len - .02, 4.46, .14, .24);
  for (const u of [7.2, 21.5, 35.8]) screen(b, w.p, u, 5.38, 3.05, 2.32, 'earth', 'cherry');
  eave(b, w.p, 0, w.len, 13, 2.0);

  w = wall(400, -113, 378, -113, -1);
  frieze(b, w.p, .15, w.len - .15, 3.74, .62, .72,
    ['teal', 'stoneRose', 'goldLight', 'cobalt', 'ivory'], 'brick');
  course(b, w.p, .02, w.len - .02, 4.46, .14, .24);
  for (const u of [5.8, 16.1]) screen(b, w.p, u, 5.4, 3.25, 2.36, 'umber', 'earth');
  eave(b, w.p, 0, w.len, 13, 18.6);

  w = wall(412, -113, 400, -113, -1);
  frieze(b, w.p, .12, w.len - .12, 3.74, .58, .70,
    ['cobalt', 'ivory', 'teal', 'stoneRose'], 'brick');
  course(b, w.p, .02, w.len - .02, 4.42, .13, .22);
  screen(b, w.p, 6.0, 5.28, 3.35, 2.25, 'earth', 'teal');
  eave(b, w.p, 0, w.len, 10, 11.0);

  w = wall(419, -113, 412, -113, -1);
  frieze(b, w.p, .12, w.len - .12, 3.74, .58, .66,
    ['stoneRose', 'teal', 'ivory', 'cobalt'], 'brick');
  course(b, w.p, .02, w.len - .02, 4.42, .13, .22);
  screen(b, w.p, 3.5, 5.28, 3.85, 2.25, 'earth', 'cherry');
  eave(b, w.p, 0, w.len, 10, .85);

  w = wall(419, -113, 426, -114, -1);
  frieze(b, w.p, .1, w.len - .1, 3.74, .58, .66,
    ['teal', 'cobalt', 'goldLight', 'ivory'], 'brick');
  course(b, w.p, .02, w.len - .02, 4.42, .13, .22);
  screen(b, w.p, 3.5, 5.35, 3.75, 2.35, 'umber', 'teal');
  eave(b, w.p, 0, w.len, 16, 6.2);

  // Saba Garden & Mansion: tiled dado, two timber sashes and a garden frieze.
  w = wall(338, -109, 331, -109, -1);
  sabaPanel(b, w.p, 3.5, 3.72, 5.8, 2.8);
  sashWindow(b, w.p, 1.95, 8.35, 1.5, 2.3);
  sashWindow(b, w.p, 5.05, 8.35, 1.5, 2.3);
  frieze(b, w.p, .55, w.len - .55, 11.75, .44, .62,
    ['teal', 'stoneRose', 'goldLight', 'ivory'], 'brick');
  eave(b, w.p, 0, w.len, 16, .45);

  w = wall(678, -116, 664, -116, -1);
  frieze(b, w.p, .14, w.len - .14, 3.74, .62, .72,
    ['cobalt', 'teal', 'ivory', 'goldLight'], 'brick');
  course(b, w.p, .02, w.len - .02, 4.46, .14, .24);
  for (const u of [3.6, 10.4]) screen(b, w.p, u, 5.38, 3.0, 2.32, 'earth', 'teal');
  eave(b, w.p, 0, w.len, 13, 13.1);
}

function southFront(b) {
  // Valiasr corner, Rooberoo block, Ghandriz/Eastgah and the eastern wall.
  let w = wall(389, -155, 402, -155, 1);
  frieze(b, w.p, .12, w.len - .12, 3.74, .58, .70,
    ['teal', 'cobalt', 'stoneRose', 'goldLight', 'ivory'], 'brick');
  course(b, w.p, .02, w.len - .02, 4.42, .13, .22);
  screen(b, w.p, 6.5, 5.4, 3.55, 2.4, 'earth', 'teal');
  eave(b, w.p, 0, w.len, 16, .95);

  w = wall(402, -155, 414, -155, 1);
  frieze(b, w.p, .12, w.len - .12, 3.74, .58, .70,
    ['cobalt', 'stoneRose', 'ivory', 'teal'], 'brick');
  course(b, w.p, .02, w.len - .02, 4.42, .13, .22);
  screen(b, w.p, 6.0, 5.4, 3.4, 2.4, 'umber', 'cherry');
  eave(b, w.p, 0, w.len, 16, 11.0);

  w = wall(414, -155, 421, -155, 1);
  frieze(b, w.p, .1, w.len - .1, 3.74, .58, .68,
    ['stoneRose', 'teal', 'goldLight', 'ivory'], 'brick');
  course(b, w.p, .02, w.len - .02, 4.42, .13, .22);
  screen(b, w.p, 3.5, 5.35, 3.25, 2.35, 'earth', 'stoneRose');
  eave(b, w.p, 0, w.len, 13, 6.25);

  w = wall(427, -154, 444, -154, 1);
  frieze(b, w.p, .16, w.len - .16, 3.74, .62, .72,
    ['stoneRose', 'teal', 'goldLight', 'cobalt', 'ivory'], 'brick');
  course(b, w.p, .02, w.len - .02, 4.46, .14, .24);
  for (const u of [4.4, 12.6]) screen(b, w.p, u, 5.42, 3.4, 2.4, 'earth', 'cherry');
  eave(b, w.p, 0, w.len, 16, 16.0);

  w = wall(573, -164, 588, -164, 1);
  frieze(b, w.p, .12, w.len - .12, 3.74, .58, .70,
    ['plum', 'enamelBlue', 'goldLight', 'stoneRose', 'ivory'], 'ivory');
  course(b, w.p, .02, w.len - .02, 4.42, .13, .22);
  for (const u of [3.8, 11.2]) screen(b, w.p, u, 5.35, 3.05, 2.3, 'umber', 'cherry');
  eave(b, w.p, 0, w.len, 13, 14.3);

  // Eastgah Food Hall: upper tile band and three steel louvered vent bays.
  w = wall(596, -160, 612, -160, 1);
  frieze(b, w.p, .12, w.len - .12, 3.74, .58, .68,
    ['cobalt', 'enamelBlue', 'ivory', 'stoneRose', 'goldLight'], 'brick');
  course(b, w.p, .02, w.len - .02, 4.42, .13, .22);
  for (const u of [3.2, 8.0, 12.8]) louver(b, w.p, u, 5.55, 3.15, 1.35);
  eave(b, w.p, 0, w.len, 13, .85);

  w = wall(671, -161, 699, -161.596, 1);
  frieze(b, w.p, .16, w.len - .16, 3.74, .62, .74,
    ['cobalt', 'teal', 'ivory', 'goldLight', 'stoneRose'], 'brick');
  course(b, w.p, .02, w.len - .02, 4.46, .15, .25);
  course(b, w.p, .02, w.len - .02, 8.18, .14, .26);
  for (const u of [4.8, 14.0, 23.2]) {
    screen(b, w.p, u, 5.5, 3.3, 2.45, 'earth', 'teal');
    screen(b, w.p, u, 9.5, 3.3, 2.35, 'umber', 'cherry');
  }
  eave(b, w.p, 0, w.len, 19, 27.0);
}

export function detail(b, q) {
  for (const run of walks) {
    if (!(run.x > q.a[0] && run.x < q.b[0])) continue;
    if (run.x < 260) ticketInlay(b, run);
    else if (run.x < 380) sabaInlay(b, run);
    else crossInlay(b, run);
  }
  northFront(b);
  southFront(b);
}
