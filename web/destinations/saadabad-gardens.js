import { beam } from '../architecture.js';
import { polygon } from '../scenery.js';
import { tau } from '../plaza.js';
import { green, arts, brook, pools, props, trails } from './saadabad-plan.js';
import { both, ink, brass, pearl, wood, street } from './saadabad-kit.js';

const { cos, sin, PI } = Math;

function blooms(b, w, d, colour, y = 0.19) {
  const cols = Math.ceil(w / 0.62), rows = Math.ceil(d / 0.59);
  b.block('shrub', 0, 0, w, d, -0.07, y + 0.17, 1.8);
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const seed = i * 7.59 + j * 2.71, a = seed % PI;
    const x = w * ((i + 0.5) / cols - 0.5), z = d * ((j + 0.5) / rows - 0.5);
    for (const t of [a, a + PI / 2]) {
      const u = 0.45 * cos(t), v = 0.45 * sin(t);
      b.wall('petal', [x - u, z - v], [x + u, z + v], y, 0.65 + 0.094 * sin(seed), 0.332, 1, colour / 3);
    }
  }
}

function lantern(b, ornate) {
  b.lathe(ink, 0, 0, -0.08, [[0.227,0],[0.227,0.28],[0.145,0.36],[0.107,0.69],
    [0.118,0.78],[0.064,0.84],[0.057,3.21],[0.219,3.34]], 8);
  b.lathe('light', 0, 0, 3.23, [[0.16,0],[0.27,0.47],[0.245,0.58]], 8);
  b.lathe(ink, 0, 0, 3.78, [[0.34,0],[0.32,0.13],[0.096,0.23],[0,0.43]], 8);
  for (let i = 0; i < 4; i++) {
    const x = cos(PI * i / 2), z = sin(PI * i / 2);
    b.rod(ink, [x * 0.16,3.23,z * 0.16], [x * 0.304,3.86,z * 0.304], 0.017, 0.021, 4);
    if (!ornate) continue;
    // Patinated masks and scroll feet on the lamp castings by the palace.
    b.ball(0x584735, x * 0.12, 0.46, z * 0.12, 0.126, 0.185, 0.126, 7);
    b.ball(brass, x * 0.227, 0.42, z * 0.227, 0.054, 0.078, 0.054, 6);
    b.rod(ink, [x * 0.15,0.34,z * 0.15], [x * 0.21,0.1,z * 0.21], 0.055, 0.094, 6);
  }
  b.lathe(brass, 0, 0, 3.14, [[0.134,0],[0.153,0.091]], 8);
  b.floor('lampPool', 0, 0, 10.1, 10.1, 0.218);
}

function board(b, id, width) {
  for (const s of both) {
    b.box(ink, s * width * 0.39, -0.36, 0, 0.082, 2.08, 0.082);
    b.ball(brass, s * width * 0.39, 1.76, 0, 0.081);
  }
  b.box(ink, 0, 0.995, 0, width + 0.073, 0.738, 0.127);
  for (const angle of [0, PI]) b.turn(0, 0, angle, () => b.card('label', id, 0, 1.04, 0.067, width, 0.65));
}

export function grounds(b, f) {
  for (const [kind, at, w, d, extra] of props.get(f) || []) {
    b.at(at);
    if (kind === 'tree') {
      (b.trees ??= []).push([at.x, at.z, ...extra, 0.013]);
      b.floor('shadow', 0, 0, extra[0] * 0.9, extra[0] * 0.9, 0.155);
    } else if (kind === 'bed') {
      blooms(b, w, d, extra);
      for (const side of both) b.box(0xb69b77, 0, 0.04, d / 2 * side, w, 0.147, 0.08);
    } else {
      b.datum = b.level(0, 0);
      if (kind === 'lamp') lantern(b, f === green);
      if (kind === 'sign') board(b, extra, w);
      if (kind === 'seat') {
        for (const s of both) {
          b.box(ink, s * 0.76, -0.23, 0, 0.091, 0.774, 0.41);
          b.rod(ink, [s * 0.76,0.39,-0.23], [s * 0.76,1.08,-0.34], 0.048, 0.048, 5);
          b.box(ink, s * 0.76, 0.72, 0, 0.089, 0.051, 0.67);
        }
        for (let i = 0; i < 4; i++) b.box(0x985e38, 0, 0.526, i * 0.14 - 0.196, 2.04, 0.052, 0.119);
        for (const y of [0.812,0.979]) b.box(wood, 0, y, -0.295, 2.04, 0.135, 0.067);
        b.floor('shadow', 0, 0, 3.27, 1.8, 0.149);
      }
    }
  }
  b.at(street);
  for (const path of trails.get(f) || []) for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], q = path[i];
    b.road(a, q, 3.61, 0.065 + 0.004 * (i % 2), 'pavers');
    b.road(a, q, 3.14, 0.082 + 0.004 * (i % 2), 'walk');
  }
}

function bubbling(b, x, z, y, h, spread) {
  b.disc(brass, x, z, y, 0.098, 0.098, 0.059, 8);
  for (let i = 0; i < 9; i++) {
    const a = tau * i / 9, r = spread * (0.71 + 0.28 * sin(i * 5));
    const p = t => [x + r * cos(a) * t, y + t * (1 - t) * (3.4 + 0.55 * sin(i * 2)) * h, z + r * sin(a) * t];
    for (let j = 0; j < 5; j++) b.rod('spray', p(j / 5), p((j + 1) / 5), 0.021, 0.025, 4);
  }
}

export function royalGarden(b) {
  b.at(green);
  // The actual paired footways diverge slightly from the axis of the door.
  for (const s of both) {
    b.road([s * 4.65,15.66],[s < 0 ? -7.5 : 0.3,96], 3.52, 0.081, 'walk');
    b.floor('walk', s * 17.45, -1.32, 4.89, 29.74, 0.08, 3.3);
    b.floor('pavers', s * 12.22, 12.12, 10.1, 4.62, 0.089, 3.62);
  }
  b.floor('walk', 0, 14.26, 17.3, 5.57, 0.101, 3.2);
  b.floor('walk', 0, -15.36, 39.4, 6.62, 0.096, 3.2);
  b.floor('walk', 0, 21.3, 9.1, 8.86, 0.088, 3.2);
  b.floor('shadow', 0, 21.3, 9.32, 9.32, 0.152);
  // A level waterline over the sloping court, with a deeper downhill plinth.
  b.datum = b.level(0, 21.3);
  b.lathe(0xbfaa89, 0, 21.3, 0, [[3.06,-0.55],[3,0.43],[3.09,0.5],[3.09,0.63],
    [2.83,0.63],[2.83,0.47]], 40);
  b.ring(pearl, 0, 21.3, 0.637, 3.1, 3.1, 0.24);
  const edge = i => [2.858 * cos(tau * i / 40), 0.52, 21.3 + 2.858 * sin(tau * i / 40)];
  for (let i = 0; i < 40; i += 2) {
    const points = [edge(i), edge(i + 1), edge(i + 2), [0,0.52,21.3]];
    b.quad('ripple', ...points);
    b.parts.ripple.uv.splice(-8, 8, ...points.flatMap(([x,,z]) => [x * 0.31, z * 0.31]));
  }
  for (const r of [0.54,0.71,1.21,1.84]) b.ring('spray', 0, 21.3, 0.544, r, r, 0.024, 24);
  for (const s of both) {
    b.lathe(pearl, s * 2.93, 21.3, 0.52, [[0.25,0],[0.21,0.19],[0.17,0.64],
      [0.27,0.7],[0.27,0.77],[0,0.77]], 8);
    b.ball(brass, s * 2.93, 1.13, 21.3, 0.126, 0.17);
  }
  bubbling(b, 0, 21.3, 0.54, 0.78, 0.61);
}

export function parterre(b) {
  b.at(arts);
  b.floor('walk', 0, 24.5, 58, 33.02, 0.089, 3.1);
  for (const s of both) {
    b.floor('pavers', -1.5 + s * 8, 28.12, 4.13, 23.68, 0.11, 3.1);
    b.floor('grass', -1.5 + s * 19.8, 28.1, 14.58, 21.3, 0.106, 3.55);
    b.block('marble', -1.5 + s * 2.92, 27.5, 0.81, 13.16, 0.02, 0.32);
    b.floor('ripple', -1.5 + s * 2.92, 27.5, 0.57, 13.03, 0.35, 2.16);
    for (let j = 0; j < 4; j++) b.box(pearl, -1.5 + s * 2.92, 0.32, 21.2 + j * 3.54, 0.8, 0.105, 0.119);
  }
  b.turn(-1.5, 28.89, 0, () => blooms(b, 4.83, 10.45, 1, 0.25));
  b.datum = b.level(-1.5, 21.98);
  b.disc(0x92867d, -1.5, 21.98, -0.18, 1.94, 1.62, 0.89, 12);
  b.ring(pearl, -1.5, 21.98, 0.73, 1.97, 1.65, 0.23, 12);
  b.disc('ripple', -1.5, 21.98, 0.724, 1.74, 1.45, 0.01, 12);
  bubbling(b, -1.5, 21.98, 0.757, 1.17, 0.69);
}

export function crossing(b) {
  b.at(street);
  // The long fall is too steep for level pools: dress the mapped water
  // as a runnel with intermittent stone ledges and foam at the drops.
  for (const poly of pools) {
    polygon(b, 'poolTile', poly, 0.05, 2.8);
    for (let i = 0; i < poly.length; i++) {
      const [x,z] = poly[i], [u,v] = poly[(i + 1) % poly.length];
      const n = Math.ceil(Math.hypot(u - x, v - z) / 1.2);
      for (let j = 0; j < n; j++) {
        const px = x + (u - x) * j / n, pz = z + (v - z) * j / n;
        const [a,d] = brook.local(px, pz);
        if (Math.abs(a) < 2.25 && Math.abs(d) < 8) continue;
        b.lathe(j % 3 ? 0x8c8272 : 0xb9a68c, px, pz, 0,
          [[0.74,-0.12],[0.6,0.18],[0.32,0.31 + 0.16 * sin(j * 9 + x)],[0.01,0.32]], 6, 0.97, 0.14);
        if (j % 4 === 1) {
          for (let k = -3; k <= 3; k++) b.quad(0x586f37,
            [px - 0.054,0.25,pz],[px + 0.051,0.25,pz],
            [px + k * 0.17,0.73 + 0.21 * sin(k),pz + 0.32 * cos(k)],[px,0.52,pz]);
        }
      }
    }
  }
  b.at(brook);
  for (const u of [4,8.2,12.4,16.3,-4.7]) {
    for (let i = -5; i <= 5; i++) {
      const v = 0.68 * i;
      b.lathe(i % 2 ? 0x777263 : 0x6b7066, u, v, 0, [[0.48,0.03],[0.39,0.18],[0,0.25]], 6);
      b.quad('spray', [u,0.23,v - 0.36],[u,0.23,v + 0.36],
        [u - 0.75,0.07,v + 0.41],[u - 0.69,0.07,v - 0.31]);
    }
  }
  // The player follows the terrain under this lightly cambered timber deck.
  const top = v => 0.147 + 0.116 * (1 - (v / 7.2) ** 2);
  for (let i = -24; i < 24; i++) {
    const v = (i + 0.5) * 0.3;
    b.box(i % 3 === 0 ? 0x996342 : 0x885739, 0, top(v) - 0.13, v, 3.88, 0.13, 0.296);
  }
  for (const s of both) {
    const u = 1.79 * s;
    for (let j = -4; j <= 4; j++) {
      const v = j * 1.78;
      b.box(ink, u, top(v) - 0.13, v, 0.164, 1.33, 0.164);
      b.ball(brass, u, top(v) + 1.19, v, 0.113, 0.129, 0.113, 6);
      if (j === 4) continue;
      const p = (t, h) => [u, top(v + t) + h, v + t];
      for (const h of [0.15, 1.07]) beam(b, h > 1 ? wood : ink, p(0,h), p(1.78,h), 0.109, 0.085);
      for (const a of [0, 0.89]) for (const t of both) {
        b.rod(ink, p(a,0.61), p(a + 0.445,0.61 + t * 0.445), 0.034, 0.034, 4);
        b.rod(ink, p(a + 0.445,0.61 + t * 0.445), p(a + 0.89,0.61), 0.034, 0.034, 4);
      }
    }
  }
}
