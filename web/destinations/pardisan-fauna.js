import { both, cream, iron, bark } from './pardisan-kit.js';
import { stags } from './pardisan-plan.js';

const { cos, sin } = Math;
const dark = '#251c1c', bronze = '#594c3a';

// Elliptical sections along the spine. Tapered haunches, brisket, neck and
// muzzle read in silhouette both in the small vitrines and up on the rock.
function body(b, coat, rings) {
  const p = ([x, y, h, r], i) => [x, y + h * cos(i * Math.PI / 4), r * sin(i * Math.PI / 4)];
  for (let j = 1; j < rings.length; j++) for (let i = 0; i < 8; i++) {
    const a = rings[j - 1], d = rings[j];
    b.quad(coat, p(a, i), p(a, i + 1), p(d, i + 1), p(d, i));
  }
}
function limb(b, colour, points) {
  for (let i = 1; i < points.length; i++) {
    const p = points[i - 1], q = points[i];
    b.rod(colour, p.slice(0, 3), q.slice(0, 3), p[3], q[3], 5);
  }
}

export function stag(b, pose, goat = false) {
  const cast = !!pose, high = pose === 'rearing', low = pose === 'bowed';
  const fur = cast ? bronze : goat ? '#a28469' : '#bc6334', horn = cast ? '#685a41' : '#583927';
  const shoulder = high ? 1.47 : 1, head = high ? 2.19 : low ? 0.79 : 1.52;
  const muzzle = high ? 0.43 : 0.91, leg = high ? 0.13 : 0.42;
  body(b, fur, [
    [-0.73, 1, 0, 0], [-0.61, 0.98, 0.215, 0.18], [-0.43, 0.99, 0.28, 0.22],
    [-0.15, high ? 1.2 : 0.96, 0.26, 0.21], [leg, shoulder, 0.32, 0.23],
    [leg + 0.18, shoulder + 0.08, 0.19, 0.14], [leg + 0.24, shoulder + 0.19, 0, 0],
  ]);
  b.rod(fur, [leg, shoulder, 0], [muzzle - 0.09, head, 0], 0.26, 0.112, 8);
  b.rod(fur, [-0.61, 1.1, 0], [-0.79, 0.92, 0], 0.07, 0.023, 5);
  const tip = head + (high ? 0.066 : low ? -0.15 : -0.085);
  b.ball(fur, muzzle, head, 0, 0.172, 0.145, 0.112, 7);
  b.rod(fur, [muzzle, head, 0], [muzzle + 0.235, tip, 0], 0.118, 0.071);
  b.ball(dark, muzzle + 0.238, tip, 0, 0.045, 0.05, 0.064, 5);
  for (const s of both) {
    const d = s * 0.14, step = 0.125 * s;
    limb(b, fur, [[-0.48, 1, d, 0.122], [-0.4, 0.67, d, 0.083],
      [-0.64 + step, 0.37, d, 0.057], [-0.51 + step, 0.08, d, 0.034]]);
    const foot = high ? 0.64 + step : leg + step, lift = high ? 1.1 + step : 0.08;
    limb(b, fur, [[leg, shoulder, d, 0.115], [high ? 0.55 : leg - 0.024, high ? 1.47 : 0.57, d, 0.066],
      [foot, lift, d, 0.032]]);
    for (const [x, y] of [[-0.51 + step, 0.08], [foot, lift]])
      b.rod(dark, [x, y, d], [x + 0.025, y - 0.08, d], 0.033, 0.053, 5);
    b.ball(dark, muzzle + 0.06, head + 0.035, s * 0.105, 0.022, 0.022, 0.014, 4);
    b.rod(fur, [muzzle - 0.076, head + 0.08, s * 0.04],
      [muzzle - 0.17, head + 0.197, s * 0.18], 0.06, 0.012, 5);
    const antler = [[muzzle - 0.044, head + 0.1, s * 0.056, 0.044]];
    for (let j = 1; j <= 6; j++) {
      const t = j / 6, l = (low ? 0.42 : -0.5) * t;
      const x = muzzle - 0.04 + l, y = head + 0.1 + (goat ? 0.47 * sin(2.44 * t) : 0.47 * Math.sqrt(t));
      antler.push([x, y, s * (0.055 + 0.24 * t), 0.045 - 0.04 * t]);
      if (!goat && j % 2 && j < 6)
        b.rod(horn, antler.at(-1).slice(0, 3), [x + 0.057, y + 0.15, s * (0.072 + 0.27 * t)], 0.024, 0.003, 5);
    }
    limb(b, horn, antler);
    if (!cast && !goat) for (let j = 0; j < 10; j++) {
      const x = -0.42 + j * 0.08, y = 1.02 + 0.081 * (j % 2), z = s * (j % 2 ? 0.181 : 0.205);
      b.ball(cream, x, y, z, 0.025, 0.021, 0.016, 4);
    }
  }
}

export function cat(b, tiger) {
  const fur = tiger ? '#df772c' : '#dcaa59';
  body(b, fur, [[-0.78, 0.74, 0, 0], [-0.59, 0.76, 0.235, 0.21],
    [-0.21, 0.79, 0.164, 0.164], [0.24, 0.71, 0.224, 0.193],
    [0.51, 0.724, 0.237, 0.2], [0.82, 0.84, 0.125, 0.12], [0.86, 0.86, 0, 0]]);
  limb(b, fur, [[-0.62, 0.85, 0, 0.065], [-1, 0.7, 0, 0.043],
    [-1.22, 0.29, -0.1, 0.037], [-1.51, 0.12, -0.18, 0.034]]);
  for (let j = 0; j < 3; j++) b.rod(dark, [-1.24 - 0.104 * j, 0.28 - 0.06 * j, -0.105 - 0.03 * j],
    [-1.29 - 0.104 * j, 0.25 - 0.06 * j, -0.12 - 0.03 * j], 0.041);
  b.ball(fur, 0.89, 0.9, 0, 0.198, 0.181, 0.17, 8);
  b.ball(cream, 1.025, 0.855, 0, 0.109, 0.088, 0.115, 6);
  b.ball(dark, 1.116, 0.89, 0, 0.042, 0.032, 0.043, 5);
  for (const s of both) {
    b.ball(dark, 0.805, 1.039, s * 0.116, 0.049, 0.075, 0.051, 5);
    b.ball(dark, 1.005, 0.952, s * 0.123, 0.026, 0.026, 0.02, 4);
    b.rod(dark, [1.01, 0.95, s * 0.12], [1.061, 0.82, s * 0.082], 0.016, 0.012, 4);
    for (const rear of [false, true]) {
      const x = rear ? -0.55 : 0.47, z = s * 0.123, dx = rear ? -0.144 : 0.144;
      limb(b, fur, [[x, 0.75, z, 0.105], [x + (rear ? 0.12 : -0.06), 0.47, z, 0.076],
        [x + s * dx, 0.24, z, 0.055], [x + s * dx, 0.08, z, 0.051]]);
      b.ball(fur, x + s * dx + 0.034, 0.059, z, 0.102, 0.062, 0.064, 5);
    }
    for (let j = 0; j < 14; j++) {
      const x = -0.54 + 0.078 * j, z = s * (0.176 + 0.045 * Math.abs(x)), h = 0.75 + 0.024 * sin(j);
      if (tiger) {
        b.quad(dark, [x, h + 0.18, z * 0.56], [x + 0.054, h + 0.18, z * 0.56],
          [x + 0.08, h, z], [x + 0.023, h - 0.09, z]);
      } else for (const y of [h, h + 0.075])
        b.quad(dark, [x, y, z], [x + 0.021, y + 0.027, z], [x + 0.042, y, z], [x + 0.021, y - 0.023, z]);
    }
  }
}

export function wader(b) {
  const pink = '#ffae99';
  for (const s of both) b.rod('#e06153', [s * 0.075, 0, 0], [s * 0.1, 0.77, 0], 0.019, 0.023, 5);
  b.ball(pink, 0, 0.83, 0, 0.32, 0.145, 0.136, 7);
  b.rod('#f66d60', [0, 0.86, 0], [-0.395, 0.75, 0], 0.116, 0.034, 6);
  limb(b, pink, [[0.21, 0.82, 0, 0.08], [0.39, 1, 0, 0.038], [0.24, 1.31, 0, 0.036],
    [0.29, 1.47, 0, 0.042], [0.34, 1.5, 0, 0.053]]);
  b.ball(pink, 0.36, 1.49, 0, 0.1, 0.078, 0.07, 6);
  limb(b, dark, [[0.42, 1.49, 0, 0.041], [0.515, 1.45, 0, 0.036], [0.53, 1.37, 0, 0.015]]);
}

export function monument(sector) {
  sector.add(stags, b => {
    b.floor('shadow', 0, 0, 13, 9, 0.163);
    b.rock(0, 0.04, 0, 4.55, 1.88, 2.8, '#938773');
    for (let i = 0; i < 13; i++) {
      const x = 3.17 * cos(i * 2.4), z = 1.83 * sin(i * 2.4);
      b.rock(x, -0.12, z, 0.87 + 0.32 * sin(i), 0.86 + 0.51 * cos(i * 5), 0.89, i % 2 ? '#b9aa89' : '#786f61');
    }
    b.rock(-1.7, 1.19, 0, 1.83, 0.6, 1.38);
    b.rock(1.7, 1.19, 0, 1.83, 0.6, 1.38);
    b.at(-1.49, 1.7, 0.18, 0, () => stag(b, 'bowed'), 1.72);
    b.at(1.24, 1.7, 0, Math.PI, () => stag(b, 'rearing'), 1.72);
  }, true);
  sector.add(stags, b => {
    b.board('deer', 4.1, 3.8, 2.58);
    for (const s of both) {
      b.patch(3.4 * s, 1.7, 1.55, 58);
      b.patch(5 * s, -0.58, 1.6, 34, cream);
      b.lantern(s * 7.5, 2);
      for (let j = 0; j < 8; j++) b.tree(s * (9 + j * 1.7), -7 - 12 * sin(j * 2.4),
        5.2 + j % 4, j % 3 ? 'cypress' : 'plane');
    }
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 2.15;
      b.box(iron, x, 0.04, 2.93, 0.3, 0.16, 0.21);
      b.box('light', x, 0.2, 2.93, 0.21, 0.03, 0.15);
      b.floor('lampPool', x, 1.66, 6.5, 5.6, 0.165);
    }
    b.road([-4, 8], [5, 8], 5.6, 0.075, 'pavers');
    b.road([5, 8], [28, 3], 3.3, 0.081, 'walk');
    b.road([28, 3], [50, -8], 3.3, 0.082, 'walk');
  });
}
