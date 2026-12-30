import { houses } from './oudlajan-plan.js';
import { House, finishes, both, walnut, pine, ink, brass, limestone, ivory, jade, shade } from './oudlajan-craft.js';

const { cos, sin, PI } = Math;
const brick = 'masonry', leaves = [0x34582d, 0x4d762f, 0x668d38, 0x315328];

function ceiling(b, x, z, y, w, d, h) {
  b.box(brick, x, y, z, w, h, d);
  b.floor(ivory, x, z, w, d, y);
}

function lantern(b, x, z, top, drop = .55) {
  const y = top - drop;
  b.rod(ink, [x, y + .14, z], [x, top, z], .018, .018, 4);
  b.lathe(brass, x, z, y, [[.015, -.29], [.15, -.17], [.11, .13], [.22, .16], [.02, .29]], 6);
  b.lathe('goldLight', x, z, y, [[.14, -.13], [.19, .12]], 6);
  b.floor('lampPool', x, z, 4.5, 4.5, .164);
}

// Deep paired cheeks, one open gate leaf and the house name on both sides.
function gate(b) {
  const [x, z, turn] = b.q.gate;
  b.at(x, z, turn, () => {
    ceiling(b, 0, 0, 3.48, 2.9, .6, 1.24);
    b.box(limestone, 0, 4.72, 0, 3.93, .16, 1.12);
    for (const k of both) {
      b.box(brick, 1.58 * k, .1, 0, .45, 4.62, .94);
      b.box('faience', 1.58 * k, .68, 0, .22, 3.6, .99);
      b.at(0, .31 * k, k < 0 ? 2 : 0, () => {
        b.arch(0, 0, 2.72, 2.42, 1.04, 3.5);
        b.sign(0, 3.72, .07, 3.01);
      });
    }
    b.box(walnut, -1.32, .15, -.6, .09, 2.32, 1.2);
    for (let j = 0; j < 4; j++) b.box(pine, -1.26, .24 + j * .54, -.6, .07, .47, 1.02);
    b.ball(brass, -1.21, 1.27, -1.06, .058);
    lantern(b, 0, -.2, 3.45);
  });
}

function shell(b) {
  const q = b.q;
  for (const [l, t, r, f] of [q.court, ...(q.wings || [])]) {
    b.floor('pavers', (l + r) / 2, (t + f) / 2, r - l, f - t, .135, 4.4);
  }
  for (const [l, t, r, f, h] of q.walls) {
    const x = (l + r) / 2, z = (f + t) / 2, w = r - l, d = f - t;
    b.box(brick, x, -.15, z, w, h + .15, d);
    b.box(shade, x, .1, z, w + .08, .42, d + .08);
    b.box(limestone, x, .52, z, w + .13, .09, d + .13);
    if (h < 3) continue;
    b.box(shade, x, h - .24, z, w + .11, .11, d + .11);
    b.box(limestone, x, h - .13, z, w + .28, .18, d + .28);
  }
  gate(b);
  for (const [x, z] of q.pots || []) pot(b, x, z, .14, .3);
}

function pot(b, x, z, y, r) {
  const azur = b.q.i === 1;
  b.floor('shadow', x, z, 1.65, 1.65, .148);
  b.lathe(azur ? jade : 0xad5032, x, z, y, [
    [r * .62, 0], [r * .94, r * 1.27], [r, r * 1.29], [r, r * 1.48], [.001, r * 1.49],
  ], 9);
  for (let j = 0; j < 7; j++) {
    const t = 2.4 * j, a = x + r * cos(t) * .75, c = z + r * sin(t) * .75;
    const h = y + r * (2.12 + .34 * cos(j));
    b.rod(leaves[j % 4], [x, y + r * 1.43, z], [a, h, c], r * .27, r * .21, 4);
    b.lathe(j % 4 ? 0xdf254b : 0xffc857, a, c, h, [[r * .11, 0], [r * .34, r * .27], [.001, r * .38]], 5);
  }
}

// Trace the coping and water as a fan around one point inside the pool.
// The sub-surface continues below the grade on the uphill side.
function basin(b, x, z, path, y = .43) {
  const p = (i, h, scale = 1) => [x + path[i][0] * scale, h, z + path[i][1] * scale];
  b.level(x, z, () => {
    for (let i = 0; i < path.length; i++) {
      const j = (i + 1) % path.length;
      b.quad(limestone, p(i, -.08), p(j, -.08), p(j, y), p(i, y));
      b.quad(ivory, p(i, y), p(j, y), p(j, y, .92), p(i, y, .92));
      b.quad(jade, p(i, y, .92), p(j, y, .92), p(j, y - .07, .92), p(i, y - .07, .92));
      const a = p(i, y - .07, .92), c = p(j, y - .07, .92), m = [x, y - .07, z];
      b.quad('water', a, c, m, m);
      // Continuous UVs across the radial seams.
      b.parts.water.uv.splice(-8, 8, a[0] / 3, a[2] / 3, c[0] / 3, c[2] / 3, x / 3, z / 3, x / 3, z / 3);
    }
    b.lathe(brass, x, z, y - .1, [[.17, 0], [.12, .24], [.19, .26], [.03, .3]], 10);
    for (const r of [.32, .55, .81]) b.ring('spray', x, z, y - .054, r, r, .024, 20);
    for (let i = 0; i < 5; i++) {
      const t = i * 1.257, point = u => [x + .58 * cos(t) * u, y + .18 + 1.38 * u * (1 - u) - .25 * u, z + .58 * sin(t) * u];
      for (let j = 0; j < 5; j++) b.rod('spray', point(j / 5), point((j + 1) / 5), .018, .021, 4);
    }
  });
}

function windcatcher(b, x, z, y, top, openings) {
  b.box(brick, x, y, z, 2.1, top - y, 2.1);
  for (const h of [y + .24, top - 2.62, top - .38]) b.box(limestone, x, h, z, 2.33, .13, 2.33);
  b.box(shade, x, top - .12, z, 2.44, .14, 2.44);
  b.box(limestone, x, top, z, 2.56, .12, 2.56);
  for (let j = 0; j < 4; j++) b.at(x, z, j, () => {
    b.wall(ink, [-.88, 1.06], [.88, 1.06], top - 2.43, 1.96);
    for (let k = 0; k <= openings; k++) {
      const u = (k / openings - .5) * 1.78;
      b.box(limestone, u, top - 2.49, 1.12, .115, 2.08, .22);
      b.box(limestone, u, top - .66, 1.13, .22, .22, .25);
    }
    for (const k of both) b.box(limestone, .86 * k, y + .3, 1.075, .1, top - y - 2.94, .08);
  });
}

function rug(b, x, z, w, d) {
  b.picture(6, [x - w, .15, z + d], [x + w, .15, z + d], [x + w, .15, z - d], [x - w, .15, z - d]);
}

function kazemi(b) {
  // The tall three-bay orsi is carried above a low, walk-through reception
  // room. Beside it the straight carriageway links the two outdoor courts.
  ceiling(b, 0, .53, 2.92, 9.2, 10.96, 5.84);
  ceiling(b, -8.35, .5, 3.6, 2.9, 11, 5);
  b.arch(-8.35, 6.01, 2.9, 2.43, 1.14, 3.62);
  b.arch(0, 6.015, 2.84, 1.78, 1.14, 2.95);
  b.at(0, -5.01, 2, () => {
    b.arch(8.35, 0, 2.9, 2.43, 1.14, 3.62);
    b.sign(8.35, 4.15, .12, 3.18);
    for (const x of [-6.4, -3.2, 0, 3.2, 6.4]) {
      b.window(x, .92, 0, 2.1, 1.85, 3, .46);
      b.window(x, 3.53, 0, 2.27, 3.91, 0, 1);
    }
  });
  for (const z of [-3, 2.9]) lantern(b, -8.35, z, 3.6);
  for (const k of both) {
    b.window(k * 3.02, .68, 6.01, 2.24, 1.68, 3, .5);
    b.window(k * 6.74, 3.19, 6.01, 2.51, 2.7, 1, .95);
    b.window(k * 6.74, 6.32, 6.01, 2.58, 1.57, 0);
    for (let j = 0; j < 10; j++) b.box(ink, k * 6.74 + (j - 4.5) * .26, 3.17, 6.18, .025, .76, .03);
    b.box(ink, k * 6.74, 3.92, 6.18, 2.56, .06, .05);
  }
  for (let i = -1; i <= 1; i++) {
    const x = i * 3.28;
    b.window(x, 3.03, 6.02, 2.93, 3.88, 0, 1.36);
    for (const k of both) {
      b.panel(4, x + k * .78, 7.41, 6.04, .53, .53);
      // Drawn-aside muslin below the upper transom.
      const u = x + k * 1.44;
      b.quad(ivory, [u - .17, 2.97, 6.23], [u + .17, 2.97, 6.23],
        [u + .26, 7.13, 6.24], [u - .26, 7.13, 6.24]);
    }
  }
  for (const x of [-4.94, -1.64, 1.64, 4.94]) {
    b.box(limestone, x, .58, 6.095, .22, 7.66, .18);
    for (const y of [2.78, 7.02, 8.23]) b.box(ivory, x, y, 6.15, .39, .13, .25);
  }
  for (const y of [2.82, 7.07, 8.24]) b.box(limestone, 0, y, 6.12, 10.4, .14, .19);
  for (let j = -11; j <= 11; j++) b.box(ivory, .46 * j, 8.49, 6.18, .15, .28, .34);
  b.box(0xb55240, 0, 8.76, .5, 10.74, .26, 11.84);
  for (const k of both) {
    const z = .5 + k * 5.94;
    b.quad(0xad5743, [-5.37, 9, z], [5.37, 9, z], [5.37, 9.78, .5], [-5.37, 9.78, .5]);
    const x = k * 5.37;
    b.quad(shade, [x, 9, -5.44], [x, 9, 6.44], [x, 9.78, .5], [x, 9.78, .5]);
  }
  windcatcher(b, 7.38, 1.72, 8.45, 13.25, 4);
  b.sign(0, 2.22, 6.21, 2.29);

  // Inside: the reversed orsi, a bellows camera and the old city.
  rug(b, 0, .15, 2.1, 3);
  for (const x of [-2.91, 0, 2.91]) b.window(x, .52, -4.49, 2.43, 2.08, 0, .91);
  for (const z of [-2.7, 2.8]) lantern(b, 0, z, 2.92, .4);
  b.at(4.59, .45, 1, () => {
    b.box(walnut, 0, .14, .43, 6.4, .59, .86);
    for (const x of [-1.57, 1.57]) {
      b.box(walnut, x, .86, .025, 2.87, 1.5, .05);
      b.panel(5, x, .93, .06, 2.73, 1.36);
      b.lathe(brass, x, .48, .73, [[.22, 0], [.08, .11], [.25, .31], [.13, .46], [.14, .52]], 10);
    }
  });
  b.at(-3.23, .62, 0, () => {
    for (let j = 0; j < 3; j++) b.rod(pine, [.54 * sin(j * 2.094), .14, .54 * cos(j * 2.094)], [0, 1.25, 0], .04, .06);
    b.box(pine, 0, 1.2, 0, .73, .49, .19);
    for (let j = 0; j < 6; j++) b.box(j % 2 ? ink : walnut, 0, 1.25, .14 + j * .065, .54 - j * .027, .4, .064);
    b.rod(brass, [0, 1.46, .5], [0, 1.46, .69], .17);
    b.rod(ink, [0, 1.46, .692], [0, 1.46, .696], .15, .001, 12);
  });
  for (const k of both) {
    const x = k === 1 ? 8.49 : -10.79;
    b.at(x, 16.65, k, () => {
      for (let i = -2; i <= 2; i++) {
        b.window(3.84 * i, 1.32, 0, 2, 1.99, 1);
        b.box(brick, 3.84 * i + 1.92, .6, .07, .36, 3.54, .12);
      }
    });
  }
  b.at(-1.15, 27.19, 2, () => {
    for (let i = -2; i <= 2; i++) b.window(i * 3.62, 1.01, 0, 2.69, 2.25, 3, .95);
  });
  for (const [x, z, w, d] of b.q.beds) {
    b.floor('shadow', x, z, w * 2.13, d * 1.66, .155);
    b.box(brick, x, .12, z, w, .27, d);
    b.box(0x305026, x, .39, z, w - .2, .37, d - .2);
    for (let i = -2; i <= 2; i++) {
      b.ball(leaves[(i + 2) % 4], x, .79, z + i * .78, .73, .71, .74, 7);
      for (const k of both) for (let j = 0; j < 3; j++)
        b.ball(j === 1 ? 0xf2bb37 : 0xcf334e, x + k * .93, .8, z + i * .78 - .24 + j * .24, .085, .1, .09, 4);
    }
  }
  basin(b, 0, -11.2, [[-3.25, -1.9], [3.25, -1.9], [3.25, 1.9], [-3.25, 1.9]]);
  const outline = [];
  for (const k of both) {
    outline.push([k * 2.8, k * 4.9]);
    for (let i = 0; i <= 10; i++) outline.push([k * .95 * cos(i * PI / 10), k * (4.9 + .8 * sin(i * PI / 10))]);
    outline.push([-k * 2.8, k * 4.9]);
  }
  basin(b, 0, 16.8, outline);
}

function steps(b, x, z, w, n) {
  for (let j = 0; j < n; j++) b.box(limestone, x, .15, z + .15 + .3 * j, w, (n - j) * .18, .3);
  for (const k of both) {
    const a = x + k * (w / 2 - .09);
    b.rod(ink, [a, 1 + .18 * n, z], [a, 1.03, z + n * .3], .048);
    for (let j = 0; j < n; j++)
      b.rod(ink, [a, .26 + (n - j) * .18, z + j * .3 + .15], [a, .99 + (n - j) * .18, z + j * .3 + .15], .023);
  }
}

function modarres(b) {
  const center = -13.85;
  b.at(center, -8.09, 0, () => {
    b.box('faience', 0, 5.59, .08, 11.68, .47, .12);
    b.sign(0, 5.47, .2, 3.26);
    b.window(0, 1.41, 0, 1.87, 3.22, 1, .69);
    steps(b, 0, 0, 2.74, 7);
    for (const k of both) {
      for (const u of [3.85, 7.77]) {
        b.window(k * u, 1.54, 0, 2.76, 2.38);
        b.window(k * u, .34, .058, 2.15, .65, 3);
      }
      for (const u of [1.71, 5.88, 9.51]) b.box(brick, k * u, .64, .1, .34, 5.69, .2);
      for (let i = 0; i < 5; i++) {
        const x = k * 2 + sin(i * 2.4) * .33;
        b.ball(leaves[i % 4], x, 1.16 + i * .36, 1.99, .42, .62, .42, 7);
      }
    }
  });
  // Open steel trusswork above the outdoor exhibition, with strips of
  // daylight between rafters. The smaller domestic court stays open.
  for (let j = -1; j <= 1; j++) {
    const z = j * 6.4 + .25;
    for (const h of [7.54, 8.19]) b.box(0xa6a6a2, -13.85, h, z, 20.86, .09, .11);
    for (let i = 0; i < 24; i++) {
      const x = -24.2 + i * .863;
      b.rod(0x868783, [x, i % 2 ? 7.6 : 8.2, z], [x + .863, i % 2 ? 8.2 : 7.6, z], .035, .035, 4);
    }
    for (const x of [-24.18, -3.43]) b.box(0xbdb6a4, x, 5.42, z, .17, 2.82, .17);
  }
  for (let j = 0; j <= 7; j++) b.box(0xbcbab1, -24.18 + j * 2.96, 8.27, .25, .08, .1, 13.5);
  basin(b, center, -.8, [[-2.8, -1.46], [2.8, -1.46], [2.8, 1.46], [-2.8, 1.46]]);
  b.at(-3.71, -2.6, 1, () => {
    b.box(walnut, 0, 1.93, .07, 8.02, 2.99, .13);
    b.panel(5, 0, 2.05, .15, 7.78, 2.75);
    // The green handcart under the photographic frieze.
    b.box(0x31564a, 0, .91, .69, 2.39, .59, 1.02);
    for (let i = -2; i <= 2; i++) b.box(pine, i * .51, .92, 1.22, .09, .58, .08);
    for (let i = 0; i < 16; i++) {
      const pt = a => [.11 + .66 * cos(a), .82 + .66 * sin(a), 1.39];
      const t = i * PI / 8;
      b.rod(pine, pt(t), pt(t + PI / 8), .058);
      b.rod(brass, [.11, .82, 1.39], pt(t), .022);
    }
  });
  ceiling(b, -3.4, 4.7, 3.42, .6, 2.7, 2.08);
  for (const k of both) b.at(-3.4 + .31 * k, 4.7, -k, () => b.arch(0, 0, 2.7, 2.28, 1.11, 3.45));
  b.at(-24, -.4, -1, () => b.arch(0, 0, 2.8, 2.25, 1.13, 3.41));
  ceiling(b, -24.3, -.4, 3.41, .6, 2.8, 2.19);
  ceiling(b, -27.28, -.4, 3.84, 5.48, 7.1, .47);
  b.at(-29.88, -.4, -1, () => {
    for (const x of [-2.12, 0, 2.12]) {
      b.box(walnut, x, .14, .29, 2.06, 2.78, .56);
      b.panel(7, x, .37, .58, 1.94, 2.33);
    }
    b.box(walnut, 0, .17, 1.88, 2.25, .72, 1.05);
    for (const k of both) {
      b.box(brass, .54 * k, .89, 1.87, .73, .14, .54);
      b.box(ivory, .54 * k, 1.03, 1.87, .71, .04, .52);
      for (let i = 0; i < 8; i++) b.box(ink, .54 * k, 1.07, 1.69 + i * .05, .48 - .1 * sin(i), .004, .011);
    }
    b.lathe(jade, 0, 1.79, .89, [[.085, 0], [.12, .11], [.06, .19]], 8);
    b.rod(pine, [0, 1.08, 1.79], [.18, 1.52, 1.82], .016, .009);
  });
  lantern(b, -27, -.4, 3.84, .89);
  rug(b, -26.91, -.4, 2.27, 2.33);
  // Return through the narrow arch to the columned family loggia.
  ceiling(b, 3.64, -4.58, 4.95, 13.55, 2.5, .65);
  for (const x of [-1.95, 1.8, 5.55, 9.3]) {
    b.box(brick, x, .13, -3.55, .42, 4.83, .42);
    for (const y of [.23, 4.63]) b.box(limestone, x, y, -3.55, .56, .27, .56);
  }
  for (const x of [-.08, 3.67, 7.42]) {
    b.window(x, .56, -5.79, 2.39, 3.3);
    lantern(b, x, -4.47, 4.95, .74);
  }
  for (const k of both) b.at(10.39, 2, 1, () => b.window(3.16 * k, 1, 0, 3.58, 2.77, 3, .82));
  b.at(3.67, 7.79, 2, () => {
    for (const x of [-4, 0, 4]) b.window(x, .82, 0, 2.78, 2.88);
  });
  const [x, z, r] = b.q.circle;
  basin(b, x, z, Array.from({ length: 28 }, (_, i) => [r * cos(PI * i / 14), r * sin(PI * i / 14)]));
}

function nasir(b) {
  // White triangular pediment, a weathered screen and three turquoise
  // basement grilles beneath the long orsi. Flanking rooms sit further back.
  b.quad(ivory, [-4.4, 8.74, -1.81], [4.4, 8.74, -1.81], [0, 11.82, -1.81], [0, 11.82, -1.81]);
  for (const k of both) {
    const x = k * 4.52;
    b.quad(0x725441, [x, 8.7, -1.63], [0, 11.91, -1.63], [0, 11.91, -8.4], [x, 8.7, -8.4]);
    b.rod(limestone, [x, 8.75, -1.61], [0, 11.94, -1.61], .127, .127, 5);
    b.box(0xc29d71, k * 4.22, .61, -1.72, .24, 8.07, .19);
    windcatcher(b, k * 7.19, -6.29, 8.65, 13.09, 3);
    steps(b, k * 6.85, -3.44, 4.34, 6);
    b.window(k * 6.85, 1.24, -3.44, 2.78, 2.74, 1);
    b.window(k * 6.85, 4.73, -3.44, 4.16, 3.11, 0);
    for (let i = -2; i <= 2; i++) b.box(walnut, k * 6.85 + .92 * i, 4.61, -3.26, .1, 3.47, .16);
    b.box(pine, k * 6.85, 4.39, -3.13, 4.97, .23, .66);
    for (const j of both) {
      const u = k * 6.85 + j * 1.86;
      b.lathe(limestone, u, -2.98, 1.2, [[.22, 0], [.13, .32], [.11, 2.83], [.24, 3.1], [.25, 3.2]], 9);
    }
  }
  b.window(0, 2.06, -1.79, 7.89, 6.03, 2);
  for (let i = -2; i <= 3; i++) b.box(walnut, (i - .5) * 1.58, 2.05, -1.69, .083, 6.05, .1);
  b.box(walnut, 0, 4.45, -1.66, 8.04, .14, .14);
  for (const i of [-1, 0, 1]) b.window(3.06 * i, .55, -1.74, i ? 1.37 : 3.49, 1.08, 3, .48);
  b.box(limestone, 0, 8.39, -1.69, 8.83, .23, .36);

  // One side is an open book arcade; the other is a blind plaster wall.
  ceiling(b, -9.1, 6.11, 4.39, 2.8, 18.17, 1.03);
  b.at(-7.65, 6.2, -1, () => {
    for (let j = -3; j <= 3; j++) b.box(brick, j * 3, .13, -.25, .5, 4.28, .5);
    for (let j = -3; j < 3; j++) {
      const x = j * 3 + 1.5;
      b.arch(x, .01, 2.5, 2.82, 1.18, 4.4);
      if (j % 2) lantern(b, x - 1.5, -1.21, 4.39, .84);
      b.window(x, .74, -2.64, 1.83, 2.66, j % 2 ? 7 : 0, .7);
    }
  });
  b.at(9.39, 6, 1, () => {
    for (let i = -2; i <= 2; i++) {
      const x = 3.68 * i;
      b.box(limestone, x, .75, .035, 3.32, 3.92, .08);
      b.box(brick, x - 1.84, .61, .095, .3, 4.54, .17);
    }
  });
  // Winter plane on the west bank, as in the early restoration photographs.
  const root = [-6.25, .14, 5.94], fork = [-6.14, 4.52, 5.79];
  b.floor('shadow', -6.25, 5.94, 4.3, 5.7, .15);
  b.rod(walnut, root, fork, .36, .24, 9);
  for (let i = 0; i < 8; i++) {
    const t = 2.4 * i, a = [fork[0] + cos(t), 5.2 + .52 * i, fork[2] + sin(t)];
    b.rod(walnut, fork, a, .157, .08);
    for (const k of both) {
      const p = [a[0] + 1.51 * cos(t + .57 * k), a[1] + 1.37, a[2] + 1.44 * sin(t + .57 * k)];
      b.rod(pine, a, p, .09, .038);
      for (const l of both) b.rod(pine, p, [p[0] + .58 * l, p[1] + .56 + .4 * cos(i), p[2] + .5 * k], .04, .009);
    }
  }
  const outline = Array.from({ length: 16 }, (_, i) => {
    const t = i * PI / 8, radius = i % 2 ? .77 : 1;
    return [3.53 * radius * cos(t), 2.41 * radius * sin(t)];
  });
  basin(b, 0, 3.28, outline, .37);
  b.level(0, 10, () => {
    b.box(limestone, 0, .04, 10.03, 2, .22, 9.61);
    b.floor('water', 0, 10, 1.62, 9.25, .273, 3);
    for (const k of both) b.box(ivory, .91 * k, .26, 10.03, .18, .09, 9.61);
  });
  b.sign(-2.01, 2.5, 15.97, 2.79, 3);
}

export function build(game) {
  const sites = houses.map(q => ({ q }));
  let materials;
  return (x, z, timeMs = 0) => {
    let active = false;
    for (const site of sites) {
      const { q } = site, distance = Math.hypot(q.x - x, q.z - z);
      const visible = distance < 178;
      if (visible && !site.group) {
        if (!materials) {
          materials = finishes();
          materials.water.map = materials.water.map.clone();
        }
        const b = new House(q);
        shell(b);
        [kazemi, modarres, nasir][q.i](b);
        site.group = b.group(materials);
        game.scene.add(site.group);
      }
      if (site.group) site.group.visible = visible;
      active ||= distance < 45;
    }
    if (!materials) return false;
    const sky = game.scene.userData.sky, light = sky === 'night' ? 1 : sky === 'sunset' ? .48 : 0;
    materials.masonry.emissiveIntensity = .034 + .15 * light;
    materials.orsi.emissiveIntensity = .29 + .75 * light;
    materials.facing.emissiveIntensity = .09 + .24 * light;
    if (active) materials.water.map.offset.set(.021 * sin(timeMs * .0014), .013 * cos(timeMs * .002));
    return active;
  };
}
