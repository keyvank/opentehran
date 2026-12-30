import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { world, seating } from './vahdat-plan.js';
import { both, north } from './vahdat-kit.js';

// Farhang runs almost north/south, with its long red brick elevation
// facing Hafez. Enter through the short, garden end of the building.
function envelope(b) {
  for (const k of both) {
    b.box('brick', k * 7.25, -1.4, -20.5, .5, 10.83, 49);
    b.box('brick', k * 4.85, -1.4, 3.7, 5.3, 10.83, .6);
    b.box('sand', k * 2.26, -.8, 4.09, .27, 5.63, .28);
    b.box('brass', k * 2.24, -.8, 4.25, .085, 5.63, .09);
    b.plate(k < 0 ? 8 : 10, k * 4.62, 1.68, 4.08, 1.72, 3.44);
    b.box('bulb', k * 4.62, 5.22, 4.14, 1.81, .08, .27);
    b.box('brick', k * 6.9, -.8, 4.1, .6, 9.84, .6);
    b.box('sand', k * 4.83, -.75, 4.03, 5.22, 1.92, .16);
  }
  b.box('brick', 0, 4.77, 3.7, 4.4, 4.66, .6);
  b.box('brick', 0, -1.42, -44.62, 14.03, 10.85, .76);
  b.box('sand', 0, 4.66, 4.46, 8.19, .23, 1.72);
  b.box('brass', 0, 4.88, 5.32, 8.23, .12, .18);
  b.plate(0, 0, 5.29, 4.16, 5.67);
  b.box('stone', 0, 9.4, -20.5, 15.58, .24, 49.7);
  b.box('brick', 0, 9.64, -21.2, 12.51, 1.49, 45.4);
  b.box('ink', 0, 11.13, -21.2, 12.96, .18, 45.84);
  b.floor('lampPool', 0, 4.17, 8.4, 5.6, .209);
  b.floor('tiles', 0, 17.5, 7.32, 29, .137, 2.7);
}

function hafezFace(b) {
  b.box('sand', -20.5, -.8, .044, 48.95, 1.52, .12);
  b.box('walnut', -20.5, 8.23, .19, 49.11, .38, .44);
  b.box('brass', -20.5, 8.18, .42, 49.17, .086, .08);
  for (let i = 0; i < 10; i++) {
    const x = -41.7 + 4.69 * i;
    b.box('brick', x - 2.36, -.78, .152, .55, 9, .347);
    if (!i) {
      b.box('walnut', x, -.7, .16, 2.95, 6.86, .16);
      b.plate(0, x, 6.25, .287, 3.15);
      for (let j = -2; j <= 2; j++) b.box('ink', x + .56 * j, -.67, .27, .49, 6.35, .08);
      for (const y of [2.83, 4.28]) b.box('brass', x, y, .352, 2.98, .091, .073);
    } else {
      b.box('sand', x, .58, .16, 1.89, 6.14, .25);
      b.box('walnut', x, .58, .285, 1.67, 6.01, .086);
      b.wall('brick', [x - .77, .35], [x + .77, .35], .6, 5.91, .8, 3.8);
      b.box('amber', x, .7, .39, 1.35, .07, .04);
    }
  }
}

// Cap each row separately at the local grade. The folded chair shells
// are continuous strips with individually piped, clipped-corner backs.
function stalls(b) {
  for (const z0 of seating) for (let i = 0; i < 8; i++) for (const k of both) {
    const z = z0 + i * 1.08, v = 119 - k * 3.58;
    b.at(z, v, north);
    b.box('black', 0, .04, 0, 4.24, .45, .54);
    b.box('wine', 0, .49, -.04, 4.26, .17, .54);
    for (let j = -3; j <= 3; j++) {
      const x = j * .61;
      const p = (a, h) => [x + a, h, .213 + .12 * (h - .45)];
      b.quad('berry', p(-.295, .48), p(.295, .48), p(.295, 1.16), p(-.295, 1.16));
      b.quad('wine', p(-.295, 1.16), p(.295, 1.16), p(.233, 1.23), p(-.233, 1.23));
      b.quad('plush', p(-.233, 1.23), p(.233, 1.23), [x + .245, 1.23, .183], [x - .245, 1.23, .183]);
      b.quad('wine', [x - .245, 1.23, .183], [x + .245, 1.23, .183],
        [x + .287, .65, .115], [x - .287, .65, .115]);
      const piping = (a, h) => [x + a, h, p(a, h)[2] + .009];
      b.quad('brass', piping(.264, .5), piping(.294, .5), piping(.294, 1.16), piping(.264, 1.16));
      b.floor('walnut', x + .282, -.043, .066, .47, .77);
    }
    b.box('amber', -k * 2.136, .35, .04, .025, .058, .23);
  }
}

function house(b) {
  b.floor('carpet', 0, -13.46, 14.15, 34.92, .165, 3.1);
  b.floor('tiles', 0, -.33, 14, 8.7, .18, 2.3);
  b.box('walnut', 0, 4.41, -1.58, 14.08, .4, 10.04);
  b.box('berry', 0, 4.81, -6.31, 14, .81, .48);
  b.box('sand', 0, 4.63, -6.61, 13.95, .82, .15);
  b.box('bulb', 0, 4.57, -6.72, 13.73, .055, .061);
  b.box('brass', 0, 5.54, -6.61, 14.04, .081, .11);
  for (let i = 0; i < 8; i++) {
    const z = -7 - i * 3.35;
    b.box('walnut', 0, 8.88, z, 14.1, .6, .39);
    b.box('bulb', 0, 8.86, z, 9.25, .035, .14);
    for (const k of both) {
      b.box('oak', k * 6.94, .46, z, .17, 8.47, 3.29);
      b.box('walnut', k * 6.83, 1.11, z, .12, 7.9, .42);
      b.box('brass', k * 6.73, 2.6, z, .16, 2.07, .25);
      b.box('bulb', k * 6.62, 2.89, z, .14, 1.5, .15);
      b.wall('wash', [k * 6.79, z - 1.61], [k * 6.79, z + 1.61], 1.28, 4.64);
      beam(b, 'walnut', [k * 6.86, 7.44, z], [k * 3.81, 8.98, z], .38, .41);
      if (i % 2 === 0) b.floor('lampPool', k * 6.2, z, 4.9, 6.23, .209);
    }
  }
  for (const k of both) {
    b.box('walnut', k * 6.9, -.98, -17.8, .32, 2.72, 26.1);
    b.box('brass', k * 6.72, 1.69, -17.8, .11, .068, 26.2);
    b.box('brass', k * 6.69, 6.44, -17.8, .51, .28, 26.2);
    b.box('amber', k * 6.5, 6.41, -17.8, .12, .07, 26.3);
    for (const i of [-4, 0]) {
      b.box('bulb', k * 3.6, 4.32, i, 1.18, .12, 1.18);
      b.floor('lampPool', k * 3.6, i, 8, 8, .208);
    }
  }
}

function proscenium(b) {
  b.box('walnut', 0, -1.27, -37.9, 14, 2.22, 14.2);
  b.box('oak', 0, .95, -37.9, 14, .088, 14.2);
  b.box('brass', 0, .89, -30.77, 13.88, .068, .075);
  b.box('bulb', 0, .79, -30.72, 13.83, .051, .069);
  b.box('ink', 0, 1, -39.24, 14, 8.1, .38);
  b.box('black', 0, 7.68, -34.34, 14, .25, 9.23);
  b.box('walnut', 0, 7.91, -30.86, 14, 1.52, .8);
  for (const k of both) {
    b.box('sand', k * 6.49, -.77, -30.94, 1.03, 8.96, 1.39);
    b.box('brass', k * 5.98, -.78, -30.18, .14, 8.67, .19);
    b.box('bulb', k * 5.85, 1.25, -30.11, .06, 6.41, .091);
    b.box('black', k * 6.27, 1.03, -35.46, 1.44, 6.9, 7.99);
    for (let i = 0; i < 13; i++) {
      const x = k * (4.39 + i * .125), z = -31.24 + .22 * (i % 2);
      b.quad('curtain', [x + k * .49, 1.04, z], [x + k * .615, 1.04, z + (i % 2 ? -.22 : .22)],
        [x + k * .125, 7.91, z + (i % 2 ? -.22 : .22)], [x, 7.91, z]);
    }
  }
  // Pleated cyclorama and a scalloped pelmet with a fine gold edge.
  for (let i = 0; i < 72; i++) {
    const x = -6 + i / 6, end = x + 1 / 6, z = -38.59 + .24 * (i % 2), dz = i % 2 ? -.24 : .24;
    b.wall('curtain', [x, z], [end, z + dz], 1, 6.7);
    const p = a => [a, 6.76 + .184 * Math.cos(a * Math.PI), -30.33 + .081 * Math.cos(6 * a * Math.PI)];
    const a = p(x), d = p(end);
    b.quad(i % 2 ? 'wine' : 'berry', a, d, [end, 7.91, d[2]], [x, 7.91, a[2]]);
    b.quad('brass', a, d, [end, d[1] - .079, d[2]], [x, a[1] - .079, a[2]]);
  }
  for (let i = -2; i <= 2; i++) {
    const x = i * 2;
    b.wall('wash', [x - 2.31, -38.26], [x + 2.31, -38.26], .96, 7.04);
    b.disc('black', x, -31.25, 6.47, .204, .204, .71, 8);
    b.floor('bulb', x, -31.25, .261, .261, 6.471);
    b.floor('wash', x, -33.64, 5.8, 6.31, 1.052);
    b.box('black', x, 1.04, -31.05, .39, .17, .2);
    b.box('bulb', x, 1.204, -31.05, .31, .035, .14);
  }
  b.box('brass', 0, 7.89, -30.36, 12.15, .16, .28);
}

// A hanging festival set piece, seen through the proscenium. A pair of
// swept wings grows out of the five lines of the musical stave.
function overture(b) {
  const { sin, PI } = Math;
  for (const k of both) {
    b.rod('black', [k * 1.2, 4.54, -37.97], [k * 1.2, 7.76, -37.97], .012, .012, 4);
    for (let i = 0; i < 5; i++) {
      const tip = 1.92 + i * .29;
      const p = (t, r) => [k * (.15 + tip * t),
        3.78 + i * .19 + .81 * t * t + .13 * sin(2 * PI * t) + r * sin(PI * t), -37.88 - i * .008];
      for (let j = 0; j < 12; j++) {
        const a = j / 12, d = (j + 1) / 12;
        b.quad(i % 2 ? 'brass' : 'bulb', p(a, 0), p(d, 0), p(d, .126), p(a, .126));
      }
    }
    b.quad('amber', [0, 3.06, -37.88], [.24 * k, 4.12, -37.88],
      [.11 * k, 4.57, -37.88], [0, 4.81, -37.88]);
  }
  b.wall('wash', [-3.61, -37.81], [3.61, -37.81], 2.08, 4.47);
}

function piano(b) {
  const rim = [[-.78, -.21], [.78, -.21], [.78, -.82], [.54, -1.09], [.36, -1.55],
    [.31, -2.13], [.08, -2.48], [-.24, -2.59], [-.57, -2.47], [-.78, -2.18]];
  const lid = ([x, z]) => [x, 2.02 + .77 * (x + .78), z];
  for (let i = 0; i < rim.length; i++) {
    const a = rim[i], d = rim[(i + 1) % rim.length];
    b.wall('black', a, d, 1.68, .34);
    b.wall('brass', a, d, 2.02, .03);
    b.quad('ink', lid(a), lid(d), lid([-.36, -1.31]), lid([-.36, -1.31]));
    const p = (x, z) => [x, 1.956, z];
    b.quad('copper', p(...a), p(...d), p(-.36, -1.31), p(-.36, -1.31));
    beam(b, 'black', lid(a), lid(d), .05, .058);
  }
  b.rod('black', [.73, 2.01, -.67], [.55, 3.04, -1.01], .031);
  b.box('black', 0, 1.67, -.02, 1.55, .077, .41);
  b.box('paper', 0, 1.75, -.02, 1.43, .036, .37);
  for (let i = 1; i < 52; i++) {
    const x = i * .0274 - .715;
    b.floor('black', x, -.02, .0025, .37, 1.79);
    if (i % 7 && i % 7 !== 3) b.box('black', x, 1.786, -.091, .017, .03, .202);
  }
  for (const [x, z] of [[-.66, -.28], [.66, -.28], [-.27, -2.36]]) {
    b.rod('black', [x, 1.075, z], [x, 1.703, z], .057, .093, 6);
    b.disc('brass', x, z, 1.04, .081, .081, .083, 8);
  }
  b.box('black', 0, 1.08, .66, .12, .42, .22);
  b.box('black', 0, 1.43, .66, .78, .128, .37);
  b.box('black', 0, 1.047, .66, .66, .06, .34);
}

function stands(b) {
  for (const [x, z] of [[.9, -32.96], [2.78, -33.59], [3.61, -35.4], [1.32, -35.52]]) {
    b.disc('black', x, z, 1.04, .25, .25, .047, 8);
    b.rod('black', [x, 1.08, z], [x, 2.24, z], .028);
    b.box('ink', x, 1.99, z, .62, .39, .07);
    for (const k of both) {
      b.box('paper', x + k * .138, 2.03, z - .047, .265, .36, .025);
      b.box('ink', x + k * .19, 1.04, z - .82, .048, .46, .42);
    }
    b.box('berry', x, 1.48, z - .82, .53, .09, .51);
    b.box('wine', x, 1.55, z - 1.035, .51, .36, .074);
  }
}

export function farhang(b) {
  const y = height(...world(-20.5, 119));
  b.at(0, 119, north, y);
  envelope(b);
  house(b);
  proscenium(b);
  overture(b);
  stands(b);
  b.at(-33.34, 121.26, north + .83, y);
  piano(b);
  b.at(0, 126.5, 0, y);
  hafezFace(b);
  stalls(b);
}
