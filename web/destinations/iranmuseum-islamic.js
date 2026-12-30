import { tau } from '../plaza.js';
import { wings, both } from './iranmuseum-plan.js';
import { brass, ink, slate, black, plaster, walnut, bone, teal } from './iranmuseum-kit.js';

const { cos, sin, PI } = Math;
const gold = 0xffc971, blue = 0x18446e, glaze = 0x26bcb9;

// Black cases and low labels follow the museum's gallery photographs.
export function vitrine(b, key, w, d, h = 2.2, base = .94) {
  b.floor('shadow', 0, 0, w + 1.4, d + 1.6, .166);
  b.box(slate, 0, .1, 0, w - .29, .23, d - .19);
  b.box(black, 0, .33, 0, w, base - .33, d);
  b.box(brass, 0, base - .05, 0, w + .02, .026, d + .02);
  b.box(0x484449, 0, base, 0, w, .05, d);
  b.box('glazing', 0, base + .05, 0, w - .04, h - base - .05, d - .04);
  for (const k of both) {
    b.at(0, 0, k > 0 ? 0 : PI, () => {
      b.panel(key, 0, base * .69, d * .5 + .012, Math.min(1.59, w * .78));
      b.box(teal, 0, h, d * .5 - .018, w, .024, .022);
      b.box(teal, w * .5 - .016, h, 0, .029, .028, d);
    });
  }
  b.floor('lampPool', 0, 0, w + 3, 5, .18);
}

function ewer(b, x, color, pierced) {
  b.lathe(color, x, 0, .99, [[.2, 0], [.2, .06], [.15, .09], [.29, .23], [.32, .39],
    [.29, .54], [.105, .69], [.116, 1], [.21, 1.06], [.16, 1.075], [.08, 1.01]], 12);
  b.lathe(blue, x, 0, .99, [[.114, .9], [.121, .95]], 12);
  b.rod(color, [x + .16, 1.41, 0], [x + .42, 1.92, 0], .087, .035);
  b.rod(color, [x - .22, 1.48, 0], [x - .4, 1.88, 0], .045);
  b.rod(color, [x - .4, 1.88, 0], [x - .065, 1.93, 0], .046);
  if (pierced) for (let i = 0; i < 12; i++) {
    const p = (t, r, h) => [x + r * cos(t * tau / 12), h, r * sin(t * tau / 12)];
    for (const k of both) b.rod(blue, p(i, .34, 1.31), p(i + k, .31, 1.53), .022, .02, 4);
    b.rod(glaze, p(i, .26, 1.14), p(i, .34, 1.31), .028, .023, 4);
  }
}
function candle(b, x) {
  b.lathe(brass, x, 0, .99, [[.28, 0], [.29, .09], [.19, .39], [.27, .45],
    [.28, .51], [.09, .54], [.08, .73], [.15, .81], [0, .86]], 10);
  for (const y of [1.12, 1.45]) b.disc(bone, x, 0, y, .273, .273, .03);
}
function dish(b, x, r, color, stand) {
  if (stand) {
    b.box(brass, x, .99, -.16, .08, .56, .09);
    const p = (t, f) => [x + r * f * cos(t), 1.11 + r * (1 + f * sin(t)), r * f * (.28 - .14 * sin(t))];
    b.circle('bowl', p);
    for (let i = 0; i < 28; i++)
      b.rod(color, p(i * tau / 28, 1), p((i + 1) * tau / 28, 1), .024, .024, 4);
  } else {
    b.lathe(color, x, 0, .99, [[r * .34, 0], [r * .34, .087], [r * .82, .18],
      [r, .32], [r * .9, .32], [r * .74, .19], [0, .14]], 12);
    b.lathe(gold, x, 0, .99, [[r, .29], [r * 1.02, .32]], 12);
    b.circle('bowl', (t, f) => [x + f * .88 * r * cos(t), 1.158 + .155 * f, f * .88 * r * sin(t)], 12);
  }
}

function display(b, key) {
  vitrine(b, key, 4.2, 1.65);
  if (key === 'jug' || key === 'glass') {
    for (const x of [-1.23, 0, 1.23]) ewer(b, x, x ? glaze : 0x69d8cd, key === 'jug');
  } else if (key === 'metal') {
    for (const x of [-1.24, 0, 1.24]) candle(b, x);
  } else if (key === 'tiles') {
    b.box(ink, 0, 1, -.16, 3.73, 1.02, .21);
    b.panel('arabesque', 0, 1.52, -.042, 3.68);
  } else {
    for (const k of both) dish(b, 1.25 * k, .44, key === 'blue' ? blue : brass, false);
    dish(b, 0, .48, key === 'blue' ? bone : glaze, true);
  }
}

function pointed(b, x, y, z, w, h, key) {
  for (const k of both) {
    const p = t => [x + k * w * (1 - t * t), y + h * t, z];
    for (let i = 0; i < 8; i++) b.rod(key, p(i / 8), p((i + 1) / 8), .047, .047, 5);
  }
}
function paradise(b) {
  b.box(plaster, 0, .09, 0, 6.8, 5.84, .82);
  b.box(ink, 0, .1, .41, 4.17, 5.61, .22);
  b.panel('niche', 0, 2.98, .55, 3.37, 5.05);
  b.box(black, 0, .13, .57, 4.14, .33, .29);
  b.panel('gate', 0, .298, .731, 1.64, .29);
  for (const k of both) {
    b.box(brass, k * 1.7, .45, .57, .07, 5.08, .12);
    for (const r of [.49, .99]) {
      const h = r > .6 ? 2.79 : 1.44;
      b.lathe(r > .6 ? brass : 0x967555, k * r, .59, .46, [[.125, 0], [.125, .11],
        [.079, .2], [.079, h - .19], [.124, h - .14], [.117, h], [0, h]], 10);
      b.box(blue, k * r, h + .45, .589, .18, .066, .19);
    }
    const x = k * 2.66;
    b.print('stars', [x - .48, 1.23, .427], [x - .48, 4.81, .427],
      [x + .48, 4.81, .427], [x + .48, 1.23, .427]);
  }
  pointed(b, 0, 3.26, .618, .99, 1.4, blue);
  pointed(b, 0, 1.91, .635, .49, .67, gold);
  b.at(0, 0, PI, () => {
    b.panel('arabesque', 0, 3.18, .436, 6.68);
    b.panel('gate', 0, 1.76, .436, 3.4);
  });
}
function astrolabe(b) {
  vitrine(b, 'star', 3.5, 1.62, 3.78, .82);
  const y = 2.09, r = 1.058;
  b.box(black, 0, .87, -.14, .18, 1.42, .15);
  b.box(brass, 0, 2.97, -.03, .4, .28, .092);
  for (const [cy, a, tube, n] of [[y, r, .046, 48], [3.43, .195, .031, 18]]) {
    const p = t => [a * sin(t), cy + a * cos(t), 0];
    for (let i = 0; i < n; i++) b.rod(brass, p(i * tau / n), p((i + 1) * tau / n), tube, tube, 5);
  }
  b.circle('dial', (t, f) => [r * f * cos(t), y + r * f * sin(t), .008], 52);
  for (let j = 0; j < 11; j++) {
    const t = j * tau / 11;
    const p = (a, v) => [a * sin(v), y + a * cos(v), .047];
    b.rod(gold, p(.15, t + .37), p(.62, t), .012, .023, 4);
    b.rod(gold, p(.62, t), p(.8, t + .19), .023, .004, 4);
  }
  b.rod(bone, [-.78, y - .63, .115], [.78, y + .63, .115], .036, .031);
  b.ball(brass, 0, y, .138, .084);
}

function manuscript(b) {
  b.box(ink, 0, .09, 0, 3.7, .36, 1.62);
  b.box(brass, 0, .45, 0, 3.57, .07, 1.49);
  b.box(walnut, 0, .52, 0, 2.66, 3.94, .46);
  b.box('glazing', 0, .52, 0, 3.45, 4.2, 1.32);
  for (const k of both) {
    b.box(brass, 1.29 * k, .52, 0, .07, 3.94, .51);
    b.at(0, 0, k > 0 ? 0 : PI, () => {
      b.panel('page', 0, 2.49, .244, 2.33, 3.69);
      b.panel('folio', 0, .365, .822, 2.04, .39);
    });
  }
}

function hub(b) {
  b.floor('parquet', 0, 0, 20.43, 20.43, .132, 4);
  for (const r of [3.55, 4, 7.36]) b.ring('bronze', 0, 0, .155, r, r, .08, 16);
  // The perimeter of the central hall rises to a ribbed lantern.
  for (let j = 0; j < 32; j++) {
    const a = j * tau / 32, d = (j + 1) * tau / 32;
    const p = (t, r, y) => [r * sin(t), y, r * cos(t)];
    for (const [r, y, r2, y2, key] of [[9, 6, 9, 7, teal], [9, 7, 9, 9.5, ink],
      [9, 9.5, 7.5, 11.1, plaster], [7.5, 11.1, 3.8, 12.62, 0xdeba83], [3.8, 12.62, 0, 13, blue]])
      b.quad(key, p(a, r, y), p(d, r, y), p(d, r2, y2), p(a, r2, y2));
    b.quad('goldLight', p(a + .015, 8.86, 7.27), p(d - .015, 8.86, 7.27),
      p(d - .015, 8.86, 9.27), p(a + .015, 8.86, 9.27));
    b.rod(brass, p(a, 9, 9.42), p(a, 3.76, 12.55), .06, .105, 5);
    for (const y of [6.26, 6.76, 9.43]) b.rod(brass, p(a, 8.91, y), p(d, 8.91, y), .067, .067, 4);
    // Close the square-to-circle transition without capping the dome.
    const edge = t => 10.36 / Math.max(Math.abs(sin(t)), Math.abs(cos(t)));
    b.quad(plaster, p(a, 9, 6), p(d, 9, 6), p(d, edge(d), 6), p(a, edge(a), 6));
  }
}

function sideGallery(b, left, right) {
  b.floor('parquet', 0, 19.17, 20.4, 17.94, .132, 4);
  b.floor('parquet', 0, 29.8, 4.3, 3.4, .134, 4);
  b.floor(plaster, 0, 19.53, 20.7, 18.67, 6);
  for (const k of both) {
    const u = k * 9.55;
    b.lathe(plaster, u, 6.7, .09, [[.45, 0], [.45, .36], [.35, .43], [.34, 5.52], [.46, 5.71], [.46, 6]], 10);
    b.disc(brass, u, 6.7, 5.43, .37, .37, .105);
    b.floor('bronze', k * 1.82, 20.76, .054, 20.93, .146);
    b.box(teal, k * 4.25, 5.91, 18.88, .18, .12, 17.6);
    for (const v of [11, 14, 17, 20, 23, 26]) {
      b.box(black, k * 4.25, 5.58, v, .19, .36, .34);
      b.floor('goldLight', k * 4.25, v, .17, .29, 5.57);
    }
    b.at(k * 9.63, 19.14, -k * PI / 2, () => {
      b.wall(plaster, [-9, 0], [9, 0], .08, 6.1);
      b.box(walnut, 0, .06, .057, 18, .32, .14);
      for (let j = -1; j <= 1; j++) {
        b.box(ink, j * 5.84, .93, .047, 4.99, 3.82, .1);
        const key = !j ? 'arabesque' : j * k < 0 ? 'silk' : 'stars';
        b.panel(key, j * 5.84, 2.92, .112, 4.31, j ? 2.27 : 1.41);
        b.box('goldLight', j * 5.84, 4.77, .119, 4.87, .04, .06);
      }
    });
    b.at(6.35 * k, 18, -k * PI / 2, () => display(b, k < 0 ? left : right));
  }
}

export function islamic(b) {
  b.at(1397.5, 1435.5, 0, () => {
    hub(b);
    const groups = [['tiles', 'blue'], ['jug', 'luster'], ['metal', 'glass'], ['plates', 'blue']];
    wings.forEach(([a], i) => b.at(0, 0, a, () => sideGallery(b, ...groups[i])));
    b.at(0, -2.5, 0, () => manuscript(b));
    b.at(-21.2, 0, PI / 2, () => paradise(b));
    b.at(0, -20, 0, () => astrolabe(b));
    b.at(21.8, 0, -PI / 2, () => {
      vitrine(b, 'plates', 5, 1.85, 2.51);
      dish(b, 0, .67, brass, true);
      for (const k of both) dish(b, k * 1.59, .59, glaze, false);
    });
    for (const a of [0, -PI / 2]) b.at(0, 0, a, () => {
      b.box(plaster, 0, .11, -27.96, 19.4, 6.02, .19);
      for (const k of both) {
        b.box(ink, 5.91 * k, .15, -27.8, 6.8, 4.32, .26);
        b.panel(a ? 'stars' : 'arabesque', 5.91 * k, 5.11, -27.72, 6.9, 1.1);
        b.box(0xc39664, 5.91 * k, .6, -27.47, 2.76, 3.15, .12);
        for (let j = -3; j <= 3; j++) b.box(plaster, 5.91 * k + j * .35, 1, -27.38, .14, 2.38, .11);
      }
      if (a) {
        b.box(teal, 0, 0, -27.69, 4.25, 6, .21);
        b.circle('bird', (t, f) => [1.39 * f * cos(t), 3.27 + 1.39 * f * sin(t), -27.54]);
        b.panel('plates', 0, 5.2, -27.52, 2.62);
      } else {
        b.box(0xc69b72, 0, .12, -27.74, 3.62, 5.56, .29);
        b.box(0x5e4430, 0, .28, -27.57, 1.97, 2.9, .12);
        for (const k of both) {
          for (let j = 0; j < 10; j++) {
            const p = i => [k * .985 * (1 - (i / 10) ** 2), 3.18 + .13 * i, -27.51];
            b.quad(0x5e4430, p(j), p(j + 1), [0, 3.18, -27.51], [0, 3.18, -27.51]);
          }
          b.box(bone, k, .27, -27.48, .18, 2.93, .1);
        }
        pointed(b, 0, 3.18, -27.44, 1, 1.3, bone);
        b.panel('stucco', 0, 5.07, -27.48, 1.8);
      }
    });
  });
}
