import { beam, arch } from './architecture.js';
import { tau } from './plaza.js';
const { cos, sin } = Math;

function figure(b, x, y, z, size, role) {
  const stone = role === 'poet', climber = role === 'climber', rider = role === 'rider';
  const k = stone ? 'carved' : climber ? 'bronze' : 'patina';
  const p = (a, h, c) => [x + a * size, y + h * size, z + c * size];
  const ball = (a, h, c, r, v, w, mat = k) =>
    b.ball(mat, ...p(a, h, c), r * size, v * size, w * size, 14);
  const limb = (a, v, r, t) => b.rod(k, p(...a), p(...v), r * size, t * size, 12);
  ball(0, 0.665, 0, 0.153, 0.166, 0.094);
  limb([0, 0.42, 0], [0, 0.71, 0], 0.115, 0.132);
  limb([0, 0.74, 0], [0, 0.93, 0.011], 0.066, 0.05);
  ball(0, 0.902, 0.023, 0.071, 0.098, 0.074);
  ball(0, 0.91, 0.09, 0.014, 0.023, 0.021);
  ball(0, 0.952, 0.019, climber ? 0.073 : 0.085, 0.055, 0.081);
  if (!climber && !rider) {
    ball(0, 0.837, 0.062, 0.053, 0.065, 0.043);
    b.lathe(k, x, z, y, [[0.174 * size, 0], [0.147 * size, size * 0.27],
      [0.118 * size, size * 0.48], [0.148 * size, size * 0.72]], 40, 0.78, 0.084);
    for (let i = 0; i < 5; i++)
      ball(0, 0.947 + i * 0.011, 0.016, 0.092 - i * 0.004, 0.019, 0.084);
  }
  for (const i of [-1, 1]) {
    const knee = [i * (rider ? 0.17 : 0.082), climber && i > 0 ? 0.42 : 0.24, 0.086];
    const ankle = [i * (rider ? 0.176 : 0.096), climber && i > 0 ? 0.186 : 0.041, 0.022];
    limb([i * 0.063, 0.45, 0], knee, 0.075, 0.056);
    limb(knee, ankle, 0.058, 0.038);
    ball(...knee, 0.058, 0.057, 0.057);
    ball(ankle[0], ankle[1], 0.063, 0.05, 0.038, 0.09);
    const hand = (climber || rider) && i < 0 ? [-0.237, rider ? 1.06 : 0.69, 0.122] :
      [i * 0.061, i > 0 ? 0.643 : 0.568, 0.18];
    const elbow = [i * 0.174, hand[1] > 0.9 ? 0.89 : 0.519, 0.049];
    limb([0.123 * i, 0.72, 0], elbow, 0.065, 0.048);
    limb(elbow, hand, 0.049, 0.027);
    ball(...elbow, 0.049, 0.052, 0.053);
    ball(...hand, 0.032, 0.043, 0.033);
  }
  if (climber || rider) {
    limb([-0.37, -0.02, 0.12], [-0.18, rider ? 1.64 : 0.77, 0.12], 0.012, 0.009);
    if (climber) ball(0, 0.643, -0.105, 0.131, 0.177, 0.099);
  } else b.box(stone ? 'ivory' : 'cast', x, y + 0.55 * size, z + 0.163 * size,
    0.167 * size, 0.19 * size, 0.049 * size);
}

function statue(b, role) {
  if (role === 'climber') {
    for (let j = 0; j < 11; j++) {
      const r = j ? 0.95 : 0;
      b.ball('metal', r * cos(j * 2.4), j ? 0.52 : 0.89, r * sin(j * 2.4),
        j ? 0.62 : 1.14, j ? 0.7 : 0.94, 0.87, 7);
    }
    b.ball('iron', 0.28, 1.77, 0.03, 0.51, 0.59, 0.64);
    figure(b, 0, 1.72, 0, 3.08, role);
    return;
  }
  const h = { physician: 6.7, horse: 6.1, poet: 3.64, mother: 2.99, parliament: 2.37 }[role];
  const stone = role === 'horse' ? 'metal' : 'carved';
  const r = role === 'horse' ? 2.6 : 1.87;
  b.lathe('stoneRose', 0, 0, 0.18, [[r + 1, 0], [r + 1, 0.29], [r + 0.4, 0.29],
    [r + 0.4, 0.62], [r, 0.62], [r, 0.96], [0, 0.96]], 8);
  b.lathe(stone, 0, 0, 1.14, [[r, 0], [r * 0.82, 0.42], [r * 0.68, h - 1.39],
    [r * 0.84, h - 1.34], [r * 0.84, h - 1.14], [0, h - 1.14]], 56, 1, 0.046);
  b.box('bronze', 0, 1.41, r * 0.8, 1.14, 0.68, 0.082);
  if (role === 'horse') {
    b.ball('cast', 0, h + 1.93, 0, 1.96, 0.76, 0.73, 16);
    b.rod('patina', [1.1, h + 2.12, 0], [1.73, h + 3.62, 0], 0.73, 0.33, 14);
    b.ball('cast', 2, h + 3.54, 0, 0.77, 0.4, 0.37);
    for (const i of [-1, 1]) {
      b.rod('cast', [1.74, h + 3.79, i * 0.15], [1.8, h + 4.12, i * 0.2], 0.1, 0);
      b.rod('cast', [-1.21, h + 1.97, i * 0.4], [-1.42 + i * 0.44, h, i * 0.48], 0.38, 0.122);
      const knee = [1.78, h + 1.86 + i * 0.16, i * 0.41];
      b.rod('cast', [0.91, h + 1.96, i * 0.38], knee, 0.284, 0.151);
      b.rod('cast', knee, [1.53 + i * 0.18, h + 1.12, i * 0.4], 0.157, 0.11);
    }
    b.rod('patina', [-1.71, h + 2.12, 0], [-2.7, h + 0.76, 0], 0.26, 0.073);
    for (let j = 0; j < 19; j++)
      b.ball('patina', 0.23 * j - 1.6, h + 0.16 + 0.52 * Math.abs(sin(j / 4)), 0.78, 0.25, 0.18, 0.2);
    figure(b, -0.21, h + 0.91, 0, 3.55, 'rider');
  } else if (role === 'mother') {
    b.lathe('patina', 0, 0, h, [[1.45, 0], [1.24, 1.32], [0.81, 2.76],
      [0.5, 3.38], [0.18, 3.53], [0, 3.55]], 32, 0.73, 0.09);
    b.ball('cast', 0, h + 2.89, 0.45, 0.33, 0.43, 0.36);
    b.ball('cast', -0.21, h + 1.82, 0.91, 0.42, 0.62, 0.33);
    b.ball('bronze', -0.39, h + 2.36, 0.87, 0.27);
    for (const i of [-1, 1])
      b.rod('patina', [i * 0.86, h + 2.1, 0.29], [0, h + 1.53, 1.23], 0.31, 0.143);
  } else figure(b, 0, h, 0, role === 'poet' ? 5.86 : 4.45, role);
}

function relief(b) {
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    const p = (u, y, v) => [u * cos(a) - v * sin(a), y, u * sin(a) + v * cos(a)];
    for (const [w, y, h, key] of [[8.9, 0.18, 0.42, 'carved'], [8, 0.6, 0.62, 'stoneRose'],
      [6.8, 1.22, 1.44, 'umber'], [6.9, 2.66, 10.36, 'patina']]) {
      b.quad(key, p(-w, y, w), p(w, y, w), p(w, y + h, w), p(-w, y + h, w), 4, 3);
      b.quad(key, p(-w, y + h, w), p(w, y + h, w), p(0, y + h, 0), p(0, y + h, 0));
    }
    for (let j = 0; j < 39; j++) {
      const x = (j % 13 - 6) * 1.01 + sin(j * 4) * 0.39;
      const y = 4.53 + Math.floor(j / 13) * 2.74 + 0.84 * sin(j * 1.84 + i);
      const key = j % 3 ? 'cast' : 'bronze';
      b.ball(key, ...p(x, y, 6.96), 0.31, 0.44, 0.31);
      for (const k of [-1, 1]) {
        const q = p(x + k * 0.39, y - 0.51, 7.07);
        b.rod(key, p(x, y - 1.11, 6.99), q, 0.22, 0.143);
        b.rod(key, q, p(x + k * 0.67, y + 0.91 * cos(j), 7.04), 0.136, 0.092);
      }
    }
    for (let j = 0; j < 19; j++) {
      const line = k => p(-6.7 + k * 0.69, 10.5 + 2 * cos(k * 0.38 + a), 7.09);
      b.rod('bronze', line(j), line(j + 1), 0.15, 0.116);
    }
  }
}

function domes(b) {
  // The crossing remains open. Concave shop fronts occupy only the corners.
  for (let q = 0; q < 4; q++) {
    const a = q * tau / 4 + 0.344;
    const point = (t, r, y = 0) => [cos(t) * r, y, sin(t) * r];
    for (let i = 0; i < 10; i++) {
      const t = a + i * 0.088, u = t + 0.088, m = t + 0.044;
      const strip = (key, r, y, h, s = t, e = u) => b.quad(key,
        point(s, r, y), point(e, r, y), point(e, r, y + h), point(s, r, y + h), 1.37, h / 3);
      strip('stoneRose', 37, 0, 12.62);
      strip('glass', 36.87, 0.18, 3.9, t + 0.008, u - 0.008);
      strip('glass', 36.88, 6.61, 3.37, t + 0.014, u - 0.014);
      for (const y of [0.19, 4.25, 5.68, 6.1, 10.62, 11.31, 12.51])
        strip('ivory', 36.4, y, 0.29);
      strip('teal', 36.52, 4.59, 0.97);
      strip('goldLight', 36.3, 5.51, 0.056);
      strip('ivory', 36.51, 6.61, 3.49, m - 0.002, m + 0.002);
      const [x, , z] = point(t, 36.4);
      b.lathe('carved', x, z, 0, [[0.37, 0], [0.31, 0.6], [0.22, 1], [0.22, 4.28],
        [0.32, 4.4], [0.24, 6], [0.19, 10.23], [0.37, 10.62], [0.39, 11.3]], 10);
      for (let j = 0; j < 10; j++) {
        const archPoint = k => point(m + 0.036 * cos(k * tau / 20), 36.58, 9.53 + 1.08 * sin(k * tau / 20));
        beam(b, 'carved', archPoint(j), archPoint(j + 1), 0.17, 0.19);
      }
      b.quad('slate', point(t, 36.32, 12.77), point(u, 36.32, 12.77),
        point(u, 49, 12.77), point(t, 49, 12.77));
      for (const edge of [t, u]) if (edge === a || (i === 9 && edge === u))
        b.quad('stoneRose', point(edge, 37), point(edge, 49), point(edge, 49, 12.77), point(edge, 37, 12.77));
    }
    for (const t of [a + 0.108, a + 0.77]) {
      const [x, , z] = point(t, 40);
      b.disc('ivory', x, z, 12.7, 4.04, 4.04, 1.05, 12);
      const profile = [[4.13, 0], [4, 0.38], [3.7, 1.99], [2.91, 3.19], [1.61, 4.03], [0.5, 4.27]];
      b.lathe('slate', x, z, 13.74, profile, 32);
      for (let j = 0; j < 16; j++) {
        const q = ([r, h]) => [x + r * cos(j * tau / 16), 13.74 + h, z + r * sin(j * tau / 16)];
        for (let k = 1; k < profile.length; k++)
          beam(b, 'steel', q(profile[k - 1]), q(profile[k]), 0.09);
      }
      b.lathe('bronze', x, z, 18, [[0.62, 0], [0.27, 0.45], [0.19, 1.28], [0, 2.45]], 12);
    }
  }
}

function gate(b, large) {
  for (let i = -1; i <= 1; i++) {
    const x = i * 7.44, r = i ? 2.25 : 3.78, y = i ? 2.56 : 4.08, h = i ? 2.86 : 4.46;
    for (const s of [-1, 1]) {
      const a = x + s * (r + 0.48);
      b.box('bond', a, 0, 0, 1.14, y + h, 2.04);
      b.solid(a, 0, 0.8, 1.32);
      arch(b, 'faience', x, y, s * 1.097, r, h, 0.41, 1.73);
      arch(b, 'ivory', x, y, s * 1.15, r + 0.43, h + 0.43, 0.14, 1.73);
    }
    for (let j = 0; j < 24; j++) {
      const edge = (k, z, top) => {
        const f = k / 12 - 1;
        return [x + r * f, top ? y + h + 0.95 : y + h * Math.sqrt(1 - Math.abs(f) ** 1.156), z];
      };
      for (const s of [-1, 1])
        b.quad('bond', edge(j, s, false), edge(j + 1, s, false), edge(j + 1, s, true), edge(j, s, true), 0.13, 2);
      b.quad('stoneRose', edge(j, -1, false), edge(j + 1, -1, false), edge(j + 1, 1, false), edge(j, 1, false));
    }
    b.box('teal', x, y + h + 0.94, 0, r * 2 + 2.2, 0.24, 2.52);
    if (large && i) b.box('earth', x, 0, 0, r * 2, 4.34, 0.23);
  }
  for (const s of [-1, 1]) {
    const x = s * 10.14;
    b.lathe('bond', x, 0, 0, [[0.96, 0], [0.94, 6], [0.57, 12], [0.73, 12.28]], 12);
    for (const y of [6.6, 9.34, 11.41]) b.disc('faience', x, 0, y, 0.92, 0.92, 0.54, 12);
    b.lathe('azure', x, 0, 12.27, [[0.88, 0], [0.63, 0.76], [0.18, 1.19], [0, 1.77]], 12);
  }
}

export function sculpture(b, d) {
  if (['poet', 'physician', 'horse', 'mother', 'climber', 'parliament'].includes(d)) statue(b, d);
  else if (d === 'relief') relief(b);
  else if (d === 'domes') domes(b);
  else if (d === 'gate' || d === 'bazaarGate') gate(b, d === 'bazaarGate');
  else return false;
  return true;
}
