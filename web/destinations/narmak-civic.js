import { arch, beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { layout } from './narmak-plan.js';

const sides = [-1, 1];
const { cos, sin } = Math;

function dome(b, x, z, y, r, h, tile) {
  const profile = [[1, 0], [1.01, 0.13], [0.98, 0.3], [0.84, 0.54],
    [0.67, 0.69], [0.42, 0.82], [0.13, 0.94], [0, 1]];
  b.lathe(tile, x, z, y, profile.map(([a, v]) => [a * r, v * h]), 24);
  for (let j = 0; j < 12; j++) {
    const t = j * tau / 12;
    const p = ([a, v]) => [x + a * r * cos(t), y + v * h, z + a * r * sin(t)];
    for (let i = 1; i < profile.length; i++) b.rod('jade', p(profile[i - 1]), p(profile[i]), 0.014 * r, 0.011 * r, 4);
  }
  b.rod('bronze', [x, y + h, z], [x, y + h * 1.24, z], r * 0.029, 0.014);
  b.ball('goldLight', x, y + h * 1.085, z, r * 0.058);
}

function minaret(b, x) {
  const z = -1.5;
  b.lathe('bond', x, z, 0, [[1.21, 0], [1.21, 2.1], [1, 2.46], [0.69, 13.6]], 16);
  for (let j = 0; j < 4; j++) {
    const y = 2.5 + j * 2.95, r = 1.015 - j * 0.079;
    b.lathe('faience', x, z, y, [[r, 0], [r, 0.64]], 16);
    b.ring('ivory', x, z, y + 0.66, r + 0.03, r + 0.03, 0.16, 16);
  }
  b.lathe('faience', x, z, 13.5, [[0.7, 0], [1.17, 0.71], [1.24, 1.12], [0.84, 1.33]], 16);
  b.disc('goldLight', x, z, 14.56, 1.19, 1.19, 0.08, 16);
  for (let j = 0; j < 8; j++) {
    const a = j * tau / 8;
    b.box('ivory', x + 0.77 * cos(a), 14.78, z + 0.77 * sin(a), 0.15, 2, 0.15);
  }
  b.box('light', x, 14.86, z, 0.29, 1.42, 0.29);
  b.lathe('teal', x, z, 16.65, [[1.04, 0], [1.04, 0.23], [0.91, 0.69], [0, 1.71]], 16);
  b.rod('bronze', [x, 18.29, z], [x, 19.17, z], 0.047);
  b.ball('goldLight', x, 18.63, z, 0.11);
}

// Pointed soffit and the two solid spandrels above a real opening. Used
// both across the entrance and turned through 90° for the side arcades.
function vault(b, pt, r, spring, h, top, tile) {
  const edge = f => spring + h * (1 - Math.abs(f) ** 1.3) ** 0.53;
  for (let j = -12; j < 12; j++) {
    const a = j / 12, c = (j + 1) / 12;
    const p = (f, y, d) => pt(f * r, y, d);
    for (const s of [0, 1]) b.quad(tile, p(a, edge(a), s), p(c, edge(c), s),
      p(c, top, s), p(a, top, s), 0.16, 0.9);
    b.quad('faience', p(a, edge(a), 0), p(c, edge(c), 0), p(c, edge(c), 1), p(a, edge(a), 1), 0.24, 1);
    b.rod('ivory', p(a, edge(a), 0), p(c, edge(c), 0), 0.074, 0.074, 5);
  }
}

function jameh(b, q) {
  b.floor('porcelain', 0, 0, 39, 48, 0.116, 2.6);
  for (const [x, z, w, d] of layout(q).walls) {
    const h = z > 0 ? 5.4 : 9;
    b.box('bond', x, -0.07, z, 2 * w, h, 2 * d);
    b.box('ivory', x, h - 0.1, z, w * 2 + 0.18, 0.22, d * 2 + 0.18);
  }
  // Open prayer hall, a patterned qibla niche and a chandelier under the drum.
  b.floor('cherry', 0, -12.75, 20.95, 16.5, 0.154);
  for (let j = 0; j < 9; j++)
    b.floor('faience', 0, -5.3 - j * 1.88, 20.8, 0.27, 0.19, 0.68);
  b.box('ivory', 0, 8.8, -12.36, 22.09, 0.33, 18.22);
  b.floor('carved', 0, -12.36, 22.08, 18.22, 8.79, 3.2);
  b.disc('faience', 0, -12.4, 9.09, 7.6, 7.6, 2.34, 24);
  dome(b, 0, -12.4, 11.42, 7.55, 7.6, 'azure');
  b.wall('teal', [-4.3, -20.94], [4.3, -20.94], 0.13, 8.49);
  b.wall('faience', [-2.7, -20.9], [2.7, -20.9], 0.16, 6.66, 3, 4);
  arch(b, 'ivory', 0, 3.8, -20.83, 2.88, 3.03, 0.33, 1.53);
  b.rod('bronze', [0, 6.29, -12], [0, 9.01, -12], 0.036);
  b.rig(0, 6.31, -12, m => {
    for (let i = 0; i < 10; i++) {
      const a = i * tau / 10;
      const p = [1.72 * sin(a), -1.51, 1.72 * cos(a)];
      m.rod('bronze', [0, 0, 0], p, 0.028);
      m.ball('goldLight', p[0], p[1], p[2], 0.17, 0.27);
    }
    m.lathe('bronze', 0, 0, -1.58, [[1.7, 0], [1.76, 0.18]], 20);
  }, (o, t) => { o.rotation.y = 0.31 * sin(t * 0.62); });
  b.floor('lampPool', 0, -12, 13, 13, 0.24);

  vault(b, (x, y, d) => [x, y, -1.94 - d * 2.56], 4, 4.65, 5.22, 11.9, 'teal');
  b.box('ivory', 0, 11.88, -3.2, 11.94, 0.28, 2.8);
  b.box('faience', 0, 10.1, -3.15, 9.67, 1.63, 2.52);
  b.sign(0, 10.84, -1.84, 6.48, 1.49, q.place[1], q.place[0], '#113e53');
  for (const s of sides) {
    minaret(b, 10.3 * s);
    b.box('faience', s * 4.77, -0.06, -2.35, 1.47, 11.97, 0.85);
    b.box('carved', s * 5.62, 0, -2.43, 0.31, 11.85, 1.17);
    b.box('goldLight', s * 4.05, 0.2, -1.89, 0.08, 4.45, 0.08);
    b.box('carved', s * 15.93, 5.12, 10.4, 6.76, 0.36, 25.24);
    b.floor('walk', s * 15.93, 10.4, 6.76, 25.24, 5.11, 3);
    for (let j = 0; j < 5; j++) {
      const z = -1.6 + j * 6;
      b.box('carved', 12.9 * s, 0, z, 0.84, 5.25, 0.84);
      b.box('teal', 12.9 * s, 0.26, z, 0.89, 0.61, 0.89);
      if (j === 4) continue;
      vault(b, (u, y, d) => [s * (12.48 + 0.84 * d), y, z + 3 + u], 2.58, 2.91, 1.77, 5.22, 'bond');
      b.box('teal', s * 17.86, 0.41, z + 3, 0.18, 3.39, 3.33);
      for (let k = -4; k <= 4; k++) b.box('bronze', s * 17.74, 0.59, z + 3 + 0.35 * k, 0.11, 3.04, 0.08);
      b.ball('light', s * 15.36, 4.85, z + 3, 0.23, 0.36);
      b.floor('lampPool', s * 15.36, z + 3, 7.8, 7.8, 0.168);
    }
    b.box('carved', s * 7.3, 0.12, 9.6, 3.9, 0.26, 12.6);
    b.floor('poolTile', s * 7.3, 9.6, 3.42, 12.1, 0.402, 3);
    for (let j = 0; j < 5; j++) {
      const z = 5.3 + j * 2.17;
      b.rod('spray', [7.3 * s, 0.41, z], [7.3 * s, 1.21, z], 0.079, 0.022);
      b.ring('spray', 7.3 * s, z, 0.426, 0.46, 0.46, 0.04, 12);
    }
  }
}

function fadak(b) {
  // Leave the central footway at pavement level and the circular path open.
  b.disc('carved', 0, 0, 0.05, 12.22, 12.22, 0.135, 36);
  b.disc('poolTile', 0, 0, 0.184, 11.92, 11.92, 0.026, 36);
  b.ring('porcelain', 0, 0, 0.232, 12.46, 12.46, 0.63);
  b.ring('pavers', 0, 0, 0.116, 18, 18, 3.3, 64);
  for (let j = -27; j <= 27; j++) b.box(j % 3 ? 'earth' : 'bronze', 0, 0.16, j * 0.46, 3.75, 0.114, 0.438);
  for (const s of sides) {
    for (let j = -9; j <= 9; j++) {
      const z = j * 1.37, x = 1.75 * s;
      b.box('umber', x, 0.14, z, 0.182, 1.23, 0.182);
      b.box(j % 3 ? 'bronze' : 'goldLight', x, 1.36, z, 0.23, 0.11, 0.23);
      if (j < 9) {
        b.box('earth', x, 1.21, z + 0.68, 0.15, 0.11, 1.38);
        for (const k of sides) beam(b, 'bronze', [x, 0.78 + k * 0.35, z], [x, 0.78 - k * 0.35, z + 1.37], 0.062, 0.065);
      }
    }
    for (const k of sides) {
      b.flowerBed(13.45 * s, 3.34 * k, 0.81, 1.45, 'honey');
      b.flowerBed(15.7 * s, 13.79 * k, 1.45, 1, 'rose');
    }
    const x = 6.36 * s, z = s === 1 ? -5.2 : 1;
    b.disc('faience', x, z, 0.16, 1.6, 1.6, 0.19, 12);
    b.rig(x, 0.34, z, m => {
      for (let i = 0; i < 10; i++) {
        const a = i * tau / 10;
        const p = f => [(0.8 + f * 2.2) * sin(a), f * (6.6 - 6.76 * f), (0.8 + f * 2.2) * cos(a)];
        for (let j = 0; j < 7; j++) m.rod('spray', p(j / 7), p((j + 1) / 7), 0.032, 0.046, 4);
        m.rod('spray', [0.3 * sin(a), 0, 0.3 * cos(a)], [0.46 * sin(a), 3.1 + sin(i) * 0.5, 0.46 * cos(a)], 0.079, 0.023, 5);
      }
    }, (o, t) => { o.scale.y = 0.96 + 0.16 * sin(2 * t + s); });
  }
  // Eight low stones beneath the small memorial canopy on the east side.
  const x = 7.1, z = 4;
  b.disc('ivory', x, z, 0.18, 3.53, 3.53, 0.31, 8);
  for (const s of sides) for (let j = -1.5; j <= 1.5; j++) {
    b.box('slate', x + s * 1.11, 0.49, z + j * 1.12, 1.69, 0.12, 0.88);
    b.box('carved', x + s * 1.11, 0.61, z + j * 1.12, 1.51, 0.04, 0.72);
  }
  for (let j = 0; j < 8; j++) {
    const a = j * tau / 8;
    b.rod('ivory', [x + 3.23 * cos(a), 0.36, z + 3.23 * sin(a)], [x + 2.54 * cos(a), 3.93, z + 2.54 * sin(a)], 0.16, 0.11);
  }
  b.lathe('faience', x, z, 3.85, [[2.93, 0], [3.11, 0.53], [2.39, 0.67]], 8);
  dome(b, x, z, 4.52, 2.41, 2.1, 'teal');
  b.ball('goldLight', x, 3.8, z, 0.32);
  b.floor('lampPool', 0, 0, 4, 20, 0.316);
}

function mini(b) {
  b.floor('pavers', 0, 5.7, 43, 6, 0.12, 2.6);
  for (const s of sides) {
    b.floor('porcelain', 7 * s, -5, 2.1, 25, 0.137, 2);
    for (let i = -2; i <= 2; i++) b.flowerBed(s * 21, i * 4.6, 1, 1.55, i % 2 ? 'rose' : 'honey');
  }
  // Octagonal drum of Soltaniyeh with eight corner turrets.
  b.disc('teal', 0, -4, 0.12, 5.13, 5.13, 0.45, 16);
  b.disc('bond', 0, -4, 0.55, 3.93, 3.93, 3.29, 8);
  for (let i = 0; i < 8; i++) {
    const a = i * tau / 8, x = 3.83 * cos(a), z = -4 + 3.83 * sin(a);
    b.lathe('bond', x, z, 0.48, [[0.35, 0], [0.25, 3.46], [0.21, 5.47]], 8);
    b.disc('azure', x, z, 5.89, 0.27, 0.27, 0.26, 8);
    for (let k = -1; k < 2; k++) {
      const p = t => [3.66 * cos(a + tau / 16) - t * sin(a + tau / 16), -4 + 3.66 * sin(a + tau / 16) + t * cos(a + tau / 16)];
      b.wall('umber', p(k * 0.83 - 0.29), p(k * 0.83 + 0.29), 1.06, 1.65);
      b.wall('teal', p(k * 0.83 - 0.25), p(k * 0.83 + 0.25), 3.02, 0.59);
    }
  }
  b.disc('faience', 0, -4, 3.81, 3.83, 3.83, 0.48, 8);
  dome(b, 0, -4, 4.27, 3.32, 4.58, 'azure');
  // Stepped earthen ziggurat and the terraced columns at Persepolis.
  b.box('earth', -13.5, 0.05, -2, 10.5, 0.46, 9.6);
  for (let i = 0; i < 5; i++) {
    const w = 9.13 - i * 1.61, y = 0.51 + i * 0.71;
    b.box('bond', -13.5, y, -2, w, 0.72, w);
    for (let j = 0; j < w; j++)
      b.box('stoneRose', -13.5 + j + 0.31 - w / 2, y, -2 + w / 2, 0.17, 0.68, 0.14);
    for (let k = 0; k < 5; k++) b.box('stoneRose', -13.5, y, -2 + w / 2 + 0.66 - k * 0.16, 1.21, k * 0.14 + 0.14, 0.17);
  }
  b.box('carved', 14, 0.04, -3, 11.2, 0.49, 8.6);
  for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) {
    const x = 14 + i * 2.01, z = -3 + j * 2.91, h = i === -2 && j !== 1 ? 1 : 3.67;
    b.lathe('carved', x, z, 0.53, [[0.42, 0], [0.36, 0.25], [0.2, 0.33], [0.14, h]], 10, 1, 0.1);
    b.box('bronze', x, h + 0.52, z, 0.54, 0.18, 0.48);
    if (h > 2) for (const s of sides) {
      b.box('carved', x + s * 0.29, h + 0.66, z, 0.58, 0.23, 0.27);
      b.ball('carved', x + s * 0.56, h + 0.92, z, 0.15, 0.22, 0.15, 6);
    }
  }
  for (const [x, z, fa, en] of [[-13.5, 2.82, 'چغازنبیل', 'Chogha Zanbil'], [0, 1.18, 'گنبد سلطانیه', 'Soltaniyeh'],
    [14, 1.34, 'تخت جمشید', 'Persepolis']]) {
    b.sign(x, 0.67, z, 2.34, 0.57, fa, en, '#513726');
    b.box('bronze', x, 0.18, z - 0.08, 2.41, 0.83, 0.12);
    b.floor('lampPool', x, z, 8, 6, 0.186);
  }
  b.rig(0, 9.7, -3, m => {
    for (let j = -1; j <= 1; j++) for (const s of sides)
      m.quad('slate', [j, 0, j * 0.63], [j, 0, j * 0.63 + 0.28], [j + s * 0.45, 0.23, j * 0.63 + 0.16], [j + s * 0.24, 0.21, j * 0.63]);
  }, (o, t) => {
    o.rotation.y = t * 0.44;
    o.position.x = 11 * cos(o.rotation.y);
    o.position.z = -3 - 10 * sin(o.rotation.y);
    o.position.y += 0.8 * cos(t);
  });
}

export function civic(b, q) {
  if (q.id === 'fadak') fadak(b);
  else if (q.id === 'jameh') jameh(b, q);
  else mini(b);
}
