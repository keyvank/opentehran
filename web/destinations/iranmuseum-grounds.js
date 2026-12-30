import { height } from '../terrain.js';
import { arch } from '../architecture.js';
import { tau } from '../plaza.js';
import { beds, pools, lamps, seats, trees, wings, brickWalls, both } from './iranmuseum-plan.js';
import { brass, plaster, slate, ink, bone, teal, walnut } from './iranmuseum-kit.js';

const { sin, cos, PI } = Math;

function palm(b, x, z) {
  b.lathe(0xac573d, x, z, .13, [[.21, 0], [.35, .59], [.39, .6], [.39, .68], [0, .68]], 10);
  b.disc(walnut, x, z, .78, .35, .35, .04);
  b.rod(walnut, [x, .8, z], [x, 1.33, z], .13, .075);
  for (let j = 0; j < 13; j++) {
    const t = j * 2.4, w = .58 + .24 * cos(j), h = 1.9 + .32 * sin(j);
    const p = (r, y, d) => [x + w * r * cos(t) - sin(t) * d, y, z + w * r * sin(t) + cos(t) * d];
    for (const k of both) b.quad(k < 0 ? 0x4c7b36 : 0x65943d,
      p(0, 1.21, 0), p(.52, h, k * .108), p(1, h - .18, 0), p(.47, h + .035, 0));
  }
}

// The black paired piers wrap into the reveals. A glazed strip three
// storeys tall, with the inscription between its upper two windows.
function portal(b, open, main) {
  for (const k of both) {
    b.box('limestone', k * 7.98, -.2, 29.75, 5.04, 18.3, 3.5);
    b.box('limestone', k * 10.05, -.2, 31.52, .9, 18.3, .24);
    b.box(0x958f88, k * 7.98, -.2, 31.62, 5.06, 1.13, .32);
    b.box(bone, k * 7.98, .93, 31.64, 5.08, .1, .34);
    b.box('basalt', k * 3.78, -.21, 28.4, 3.36, 18.32, .8);
    b.wall('basalt', [k * 2.1, 28.8], [k * 3.36, 31.68], 0, 18.1);
    for (const u of [3.84, 4.99])
      b.box('basalt', k * u, -.2, 30.23, 1.08, 18.3, 2.9);
    b.box(ink, k * 4.4, -.1, 30.6, .25, 18.2, 2.04);
    b.box('basalt', k * 2.1, .12, 28.4, .14, 17.98, .98);
    b.box(brass, k * 2.02, .12, 28.84, .075, 17.1, .12);
    if (open) palm(b, k * 5.7, 32.25);
  }
  b.box('basalt', 0, open ? 3.52 : -.15, 28.35, 4.2, open ? 14.58 : 18.25, .75);
  for (const y of [5.82, 11.83]) {
    b.wall(0x74909e, [-1.97, 28.74], [1.97, 28.74], y, 4.93);
    for (let i = -10; i <= 10; i++) {
      const tone = i % 2 ? 0xb9caca : 0xa2b4bb;
      if (Math.abs(i) > 3) b.box(tone, .188 * i, y + .25, 28.76, .17, 4.24, .025);
    }
    for (const h of [0, .44, 1, 4.21, 4.94])
      b.box(brass, 0, y + h, 28.82, 3.96, .064, .06);
  }
  if (!open) b.box(ink, 0, -.12, 28.75, 4.04, 3.9, .1);
  for (const k of both) {
    b.box(brass, .67 * k, 3.54, 28.8, .079, 13.26, .07);
    if (open) {
      b.box(brass, k * 1.92, .1, 28.84, .16, 3.5, .15);
      b.box(brass, k * 1.86, 1.05, 29, .046, .84, .15);
    }
  }
  for (let i = -6; i <= 6; i++) {
    const u = i * .29;
    b.box(brass, u, 3.52, 28.84, .036, 2.16, .055);
    for (const k of both)
      b.rod(brass, [u, 3.85, 28.87], [u + k * .28, 4.69, 28.87], .018, .018, 4);
  }
  b.box(brass, 0, 3.47, 28.85, 4.15, .12, .17);
  b.panel('entry', 0, 11.32, 28.89, 3.96);
  b.floor(0xb7a58d, 0, 30.39, 11.1, 4.02, 17.97);
  b.box('limestone', 0, 18.07, 25.57, 21.68, .68, 12.57);
  b.box('limestone', 0, 18.07, 31.37, 11.24, 1.03, 1.55);
  b.box(0x867969, 0, 18.75, 25.62, 21, .11, 12);
  if (!open) return;
  for (const k of both) {
    // The compressed staircase leaves a flush, continuous central path.
    for (let i = 0; i < 6; i++) {
      const w = 6.8 - i * .41;
      b.box(0xc8b7a0, k * (1.86 + .5 * w), .07, 34.58 - i * .5, w, .06 * i + .072, .5);
    }
    b.floor('lampPool', k * 3.3, 31.5, 7, 12, .184);
    b.wall('lampPool', [k * 7.84 - 2, 31.8], [k * 7.84 + 2, 31.8], .25, 16);
    b.box('goldLight', k * 2.2, 4.16, 29.16, .08, .93, .12);
    b.box(brass, 1.8 * k, .143, 31.4, .055, .02, 6.76);
  }
  b.panel(main ? 'east' : 'entry', 0, 5.06, 28.91, 4.02, 1);
}

function windowRow(b, z, count, step) {
  for (let j = 0; j < count; j++) {
    const x = step * (j - (count - 1) / 2);
    b.box('limestone', x + step * .47, 1, z, .32, 16.91, .21);
    for (const y of [1.32, 8.6, 14.06]) {
      const h = y < 2 ? 3.6 : .88;
      b.box(0x928775, x, y - .11, z, 1.02, h + .23, .102);
      b.box(slate, x, y, z + .04, .82, h, .065);
      if (y < 2) for (let k = -2; k <= 2; k++) b.box(ink, x + .16 * k, y, z + .08, .026, h, .04);
    }
  }
}

function wing(b, open, main) {
  // Successive setbacks of the Bishapur plan.
  b.box('limestone', 14.85, -.2, 14.85, 9.3, 18.3, 9.3);
  b.box('limestone', 14.85, 18.1, 14.85, 10.05, .62, 10.05);
  b.box(0x958f88, 14.85, -.1, 14.85, 9.52, 1.07, 9.52);
  for (const k of both) b.box('limestone', k * 10.1, -.2, 23.88, .8, 18.3, 8.77);
  b.at(15, 0, 0, () => windowRow(b, 19.5, 3, 2.8));
  b.at(0, 15, PI / 2, () => windowRow(b, 19.5, 3, 2.8));
  for (const k of both) b.at(0, 25.5, k * PI / 2, () => {
    b.box(0x958f88, 0, -.1, 10.5, 12, 1.07, .19);
    windowRow(b, 10.5, 4, 2.74);
  });
  portal(b, open, main);
}

function sash(b, x, z, y, h, outer) {
  const fill = outer ? 0x45535e : 0xbfced0;
  b.wall(fill, [x - 1.16, z], [x + 1.16, z], y, h);
  for (let j = 0; j < 10; j++) {
    const p = i => [x + 1.16 * cos(i * PI / 10), y + h + 1.18 * sin(i * PI / 10), z];
    b.quad(fill, p(j), p(j + 1), [x, y + h, z], [x, y + h, z]);
  }
  for (const k of [-1, 0, 1]) b.box(walnut, x + k * 1.14, y, z, .084, h + (k ? 0 : 1.2), .096);
  for (const dy of [0, h * .64, h]) b.box(walnut, x, y + dy, z, 2.39, .073, .12);
  b.box(outer ? plaster : walnut, x, y - .12, z, 2.67, .14, .26);
}

export function buildings(b) {
  for (const [a, , , open] of wings) b.at(1397.5, 1435.5, a, () => wing(b, open, a === 0));
  b.box('limestone', 1397.5, 18.06, 1435.5, 39.2, .62, 39.2);
  b.lathe('limestone', 1397.5, 1435.5, 18.68, [[11, 0], [11, .38], [8, 1.95], [4, 2.89], [0, 3.45]], 32);

  for (const [x, z, w, d] of brickWalls) b.box('bond', x, -.28, z, w, 13.68, d);
  b.box('bond', 1340.54, 4.33, 1435.5, .92, 9.07, 5.04);
  b.box('bond', 1335.5, 4.33, 1473.55, 5.04, 9.07, .9);
  for (const [x, z, w, d] of [[1324, 1407.25, 34, 33.5], [1335.4, 1449, 11.2, 50]]) {
    b.box(walnut, x, 13.26, z, w + .42, .25, d + .42);
    b.box('bond', x, 13.51, z, w + .7, .48, d + .69);
    b.box(plaster, x, 13.99, z, w + .91, .19, d + .86);
  }
  // Brick bays overlooking the garden. The old facade remains at x≤1329.
  b.at(1341, 1435.5, PI / 2, () => {
    for (let j = -8; j <= 9; j++) {
      const x = j * 4.5;
      if (j) {
        sash(b, x, .065, 1.39, 3.52, true);
        b.box('bond', x + Math.sign(j) * 2.02, 0, .08, .41, 13.34, .25);
      }
      sash(b, x, .065, 7.86, 2.78, true);
    }
    b.box('bond', 3.25, 6.8, .07, 83.5, .39, .33);
  });
  for (const [x, z, a, n] of [[1307, 1407.25, -PI / 2, 7], [1324, 1390.5, PI, 7]]) {
    b.at(x, z, a, () => {
      for (let j = 0; j < n; j++) {
        const u = (j - 3) * 4.6;
        sash(b, u, .06, 2.04, 3.38, true);
        sash(b, u, .06, 7.6, 3.08, true);
      }
    });
  }
  for (const [x, z, a] of [[1341, 1435.5, PI / 2], [1335.5, 1474, 0]]) {
    b.at(x, z, a, () => {
      arch(b, 'bond', 0, 3.4, .24, 2.53, 2.03, .37);
      b.panel('west', 0, 4.99, .32, 4.92, 1.09);
      for (const k of both) {
        b.box('goldLight', k * 3.16, 2.32, .23, .22, .61, .22);
        b.box(walnut, k * 3.16, 2.93, .23, .34, .07, .34);
      }
      b.floor('lampPool', 0, .52, 8, 9, .2);
    });
  }
}

function fountain(b, x, z, w, d) {
  // Unlike the walks, the waterline stays level across the 19 m basins.
  const base = height(x, z);
  const old = Object.fromEntries(Object.entries(b.parts).map(([k, p]) => [k, p.pos.length]));
  b.box(0xa58b70, x, -.29, z, w, .74, d);
  b.box(bone, x, .45, z, w, .12, d);
  b.floor('poolTile', x, z, w - .55, d - .55, .578, 4);
  for (const k of both) b.box(teal, x + k * (w * .5 - .28), .571, z, .075, .027, d - .46);
  for (let i = -2; i <= 2; i++) {
    const v = z + i * 3.67;
    b.disc(brass, x, v, .58, .185, .185, .084);
    for (let j = 0; j < 5; j++) {
      const a = j * tau / 5 + i;
      const p = t => [x + 1.07 * t * cos(a), .61 + t * (1 - t) * (i ? 2.74 : 5.1), v + 1.07 * t * sin(a)];
      for (let m = 0; m < 6; m++) b.rod('spray', p(m / 6), p((m + 1) / 6), .026, .035, 4);
      b.lathe('goldLight', x + .18 * cos(a), v + .18 * sin(a), .613, [[.047, -.03], [0, .05]], 4);
    }
  }
  for (const [k, p] of Object.entries(b.parts)) for (let i = old[k] || 0; i < p.pos.length; i += 3)
    p.pos[i + 1] += base - height(p.pos[i], p.pos[i + 2]);
}

export function garden(b) {
  b.floor('pavers', 1353.5, 1445, 24.9, 85.5, .096, 2.68);
  b.floor('pavers', 1397.5, 1471.4, 63, 45, .096, 2.68);
  b.floor('pavers', 1335.3, 1484.4, 61.2, 12.1, .107, 2.68);
  b.floor('walk', 1353.5, 1435.5, 15.6, 71, .128, 4);
  b.floor('walk', 1353.5, 1435.5, 25, 7.4, .135, 4);
  b.floor('walk', 1397.5, 1481.2, 24, 27.1, .122, 4);
  b.floor('walk', 1366.5, 1486.7, 118, 5.5, .136, 4);
  for (const [x, z, w, d] of beds) {
    b.box(0xae9570, x, .05, z, w, .24, d);
    b.box(0x466731, x, .29, z, w - .27, .14, d - .27);
    const long = w > d, len = Math.max(w, d), n = Math.round(len * 3.2);
    for (let j = 0; j < n; j++) {
      const a = (j / n - .5) * (len - 1), v = .81 * sin(j * 2.47);
      const u = x + (long ? a : v), t = z + (long ? v : a);
      const h = .46 + .12 * cos(4.14 * j);
      for (const k of both) b.quad(j % 3 ? 0xe94f52 : j % 2 ? 0xf6b63f : bone,
        [u - .14, h + .16, t - k * .11], [u - .06, h - .08, t - k * .06],
        [u + .06, h - .08, t + k * .06], [u + .14, h + .16, t + k * .11]);
    }
  }
  for (const tree of trees) b.tree(...tree, .12);
  for (const [x, z, dir] of seats) b.bench(x, z, dir * PI / 2);
  for (const p of lamps) b.lamp(...p);
  for (const p of pools) fountain(b, ...p);
  for (const [x, z] of [[1343.6, 1440.8], [1366.7, 1480]]) {
    b.box(teal, x, .1, z, 2.21, 1.98, .28);
    b.box(brass, x, 2.08, z, 2.25, .06, .32);
    b.panel('garden', x, 1.74, z + .15, 2.11);
    b.panel('route', x, 1.12, z + .15, 2.11);
  }
  b.ring(brass, 1353.5, 1435.5, .153, 4.21, 4.21, .078, 16);
  b.ring(teal, 1353.5, 1435.5, .154, 4, 4, .21, 16);
}

export function galleryWindows(b) {
  for (let j = -7; j <= 8; j++) {
    if (j === 0) continue;
    b.at(1340, 1435.5 - j * 4.5, -PI / 2, () => sash(b, 0, 0, 1.11, 3.3, false));
  }
  b.at(1308, 1408, PI / 2, () => {
    for (let i = -2; i <= 2; i++) sash(b, i * 4.63, 0, 1.11, 3.3, false);
  });
}
