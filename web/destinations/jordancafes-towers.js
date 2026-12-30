import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { room, sides } from './jordancafes-kit.js';

function lobby(p, black) {
  const { w, d } = p.site, wall = black ? 'iron' : 'limestone';
  const y = black ? 7.12 : 6.46, trim = black ? 'nickel' : 'brass';
  room(p, y, wall, trim);
  p.box(wall, 0, -2, -3.2, 2 * w, y + 2.08, 2 * (d - 3.2));
  p.box(trim, 0, 3.98, d, 2 * w, 0.21, 0.36);
  p.box(wall, 0, 4.12, d, 8.31, 1.91, 0.43);
  p.sign(black ? 'meshki' : 'bime', 0, 4.26, d + 0.232, 7.9, 1.61);
  for (const s of sides) {
    p.box(trim, s * 7.25, -1.2, d - 3.2, 0.87, y + 1.29, 0.87);
    p.box(black ? 'frost' : 'glow', s * 7.25, 0.91, d - 2.74, 0.11, 5.29, 0.055);
    p.box(wall, s * (w - 0.21), -1.6, d, 0.65, y + 1.61, 0.67);
    for (let i = 0; i < 4; i++) {
      const x = s * (4.11 + 1.5 * i);
      p.box(trim, x, -1.35, d - 6.33, 0.28, 7.76, 0.18);
      p.box('glow', x, y - 0.11, d - 3.15, 0.13, 0.16, 5.83);
    }
    p.floor('lampPool', s * 3.4, d - 2.1, 10.36, 7.6, 0.143);
  }
  if (black) {
    p.sign(3, 0, 0.77, d - 6.32, 4.17, 4.17);
    p.box('led', 0, 5.67, d - 6.27, 7.9, 0.099, 0.08);
  } else {
    p.sign('bime', 0, 1.38, d - 6.33, 7.38);
    p.arch([-3.67,d-6.28], [3.67,d-6.28], 3.25, 2.31, 6, null, null, 'glow');
  }
}

export function meshki(p) {
  lobby(p, true);
  // Smoked curtain wall, bright vertical joints on the Taheri side, and
  // deep black horizontal spandrels wrapping the corner at every level.
  p.upper('smoke', 0, 7.14, 0, 20.89, 15.26, 76.9, 21);
  for (let i = 0; i <= 21; i++) {
    const y = 7.14 + 76.9 * i / 21;
    p.box('coal', 0, y, 0, 21.04, 0.59, 15.45);
    if (i % 7 === 0) p.box('led', 0, y + 0.59, 0, 21.11, 0.067, 15.52);
  }
  for (const s of sides) {
    for (let i = -4; i <= 4; i++)
      p.box('iron', 2.53 * i, 7.3, s * 7.78, 0.19, 77.95, 0.23);
    for (let i = -3; i <= 3; i++) {
      p.box('coal', s * 10.54, 7.3, i * 2.43, 0.21, 77.89, 0.39);
      p.box('slate', s * 10.657, 7.3, i * 2.43, 0.067, 77.93, 0.13);
    }
    p.box('led', s * 10.13, 7.35, 7.925, 0.067, 77.46, 0.03);
  }
  p.box('coal', 0, 84.01, 0, 21.36, 1.22, 15.93);
  p.box('slate', 0, 85.22, 0, 16.23, 3.33, 11.59);
  p.box('iron', 0, 88.53, 0, 16.6, 0.34, 11.95);
  for (let i = 0; i < 5; i++)
    p.box('coal', 0, 85.4 + i * 0.56, 0, 16.4, 0.26, 11.75);
  p.rod('nickel', [6,88.82,-4], [6,90,-4], 0.095, 0.044);
}

// Each side has six dark vertical lights. The tall central arch above
// the bowed cornice is repeated on the returns, below two circular drums.
function face(p, i) {
  const c = Math.cos(i * tau / 4), s = Math.sin(i * tau / 4);
  const at = (u, r) => [u * c - r * s, u * s + r * c];
  const arch = (x, r, a, h, rise, top) => {
    const l = at(x - a, r), t = at(x + a, r);
    p.wall('iron', l, t, h, top - h - rise);
    p.arch(l, t, top - rise, rise, top + 0.16, null, 'iron', 'brass', 8);
  };
  for (let j = 0; j < 6; j++) {
    const x = (j - 2.5) * 2.48;
    const [u, v] = at(x - 1.24, 10.58);
    p.box('limestone', u, 6.5, v, i % 2 ? 0.59 : 0.82, 34.6, i % 2 ? 0.82 : 0.59);
    arch(x, 10.73, 0.7, 41.79, 0.68, 46.14);
  }
  for (const sign of sides) {
    const [x, z] = at(sign * 8.92, 10.3);
    p.box('sand', x, 6.45, z, i % 2 ? 0.95 : 3.2, 40.3, i % 2 ? 3.2 : 0.95);
    for (let k = 0; k < 12; k++)
      p.wall('iron', at(sign * 8.95 - 0.36, 10.81), at(sign * 8.95 + 0.36, 10.81), 7.2 + k * 3.1, 2.21);
    for (let k = 0; k < 2; k++) arch(sign * (4.36 + k * 1.88), 8.87, 0.74, 51.37, 0.68, 55.8);
  }
  arch(0, 8.91, 2.03, 50.07, 1.96, 56.11);
  for (let j = 0; j < 12; j++) {
    const a = (j / 6 - 1) * 7.39, b = a + 7.39 / 6;
    const h = x => 48.16 + 1.36 * (1 - (x / 7.39) ** 2);
    const point = (x, y) => {
      const [u, v] = at(x, 10.84);
      return [u, y, v];
    };
    p.quad(j % 2 ? 'iron' : 'limestone', point(a,47.63), point(b,47.63), point(b,h(b)), point(a,h(a)));
    beam(p, 'cream', point(a,h(a)), point(b,h(b)), 0.72, 0.51);
  }
}
export function bime(p) {
  lobby(p, false);
  p.upper('smoke', 0, 6.46, 0, 20.83, 20.83, 34.36, 10);
  p.box('limestone', 0, 40.75, 0, 21.33, 8.65, 21.33);
  p.box('limestone', 0, 49.35, 0, 17.68, 7.85, 17.68);
  for (const [y, a] of [[6.37, 22.09], [40.63, 22.27], [46.51, 22.5], [56.65, 19.04]]) {
    p.box('sand', 0, y, 0, a, 0.39, a);
    p.box('glow', 0, y + 0.39, 0, a + 0.14, 0.074, a + 0.14);
    p.box('cream', 0, y + 0.46, 0, a + 0.45, 0.55, a + 0.45);
  }
  for (let i = 0; i < 4; i++) face(p, i);
  for (const [y, r] of [[57.38, 7.91], [60.52, 7.35]]) {
    p.lathe('sand', 0, 0, y, [[r+0.18,0],[r,0.27],[r,2.52],[r+0.59,2.98],[r+0.59,3.24]], 32);
    p.ring('glow', 0, 0, y + 3.24, r + 0.61, r + 0.61, 0.9, 32);
    for (let j = 0; j < 20; j++) {
      const point = k => [(r + 0.16) * Math.sin(k * tau / 20), (r + 0.16) * Math.cos(k * tau / 20)];
      const a = point(j - 0.28), b = point(j + 0.28);
      p.wall('iron', a, b, y + 0.37, 1.21);
      p.arch(a, b, y + 1.58, 0.65, y + 2.28, null, 'iron', null, 6);
    }
  }
  const dome = [[7.25,0],[7.1,1.71],[6.26,3.95],[5.01,5.63],[3.32,6.99],[1.92,7.47]];
  p.lathe('slate', 0, 0, 63.6, dome, 32);
  for (let i = 0; i < 12; i++) {
    const point = ([r,y]) => [r * Math.cos(i*tau/12), 63.61 + y, r * Math.sin(i*tau/12)];
    for (let j = 1; j < dome.length; j++)
      beam(p, 'sand', point(dome[j-1]), point(dome[j]), 0.15, 0.2);
  }
  p.lathe('sand', 0, 0, 70.99, [[2.08,0],[2.12,0.36],[1.71,0.65],[1.71,2.14],[2,2.41],[0.28,3.38],[0.08,4]], 16);
  for (let i = 0; i < 8; i++) {
    const a = i * tau / 8;
    p.box('glow', 1.73 * Math.sin(a), 71.58, 1.73 * Math.cos(a), 0.31, 1.47, 0.31);
  }
}
