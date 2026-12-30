import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { Plaza, tau } from '../plaza.js';
import { height } from '../terrain.js';
import { benches, channels, forecourt, gallery, jets, lamps, library, museum,
  palace, pavilion, trees, world } from './niavaran-plan.js';
import { cream, gold, iron, sides, stone } from './niavaran-kit.js';

function paths(b, points, width, y) {
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], t = points[i], h = y + (i % 3) * 0.003;
    b.road(a, t, width + 0.77, h, 'pavers');
    b.road(a, t, width, h + 0.014, 'walk');
  }
}

function trough(b, w, d, y) {
  b.box(stone, 0, -0.5, 0, w, y + 0.5, d);
  b.floor('poolTile', 0, 0, w - 0.29, d - 0.29, y + 0.009, 1.94);
  for (const k of sides) {
    b.box(cream, k * (w - 0.125) / 2, y, 0, 0.125, 0.052, d);
    b.box(cream, 0, y, k * (d - 0.125) / 2, w - 0.25, 0.052, 0.125);
  }
}

function fountain(b) {
  // Eight-pointed basin, alternating raised battens and blue tiles.
  const p = (i, d, y) => {
    const a = tau * i / 16, r = (i % 2 ? 3.09 : 3.86) - d;
    return [r * Math.cos(a), y, r * Math.sin(a)];
  };
  for (let i = 0; i < 16; i++) {
    const a = p(i, 0, 0.79), u = p(i + 1, 0, 0.79);
    b.quad('faience', p(i, 0, -0.2), p(i + 1, 0, -0.2), u, a, 2, 1);
    beam(b, cream, a, u, 0.28, 0.12);
    b.quad('poolTile', p(i, 0, 0.734), p(i + 1, 0, 0.734), [0, 0.734, 0], [0, 0.734, 0]);
    if (i % 2 === 0) {
      const [x, , z] = p(i, 1.13, 0);
      b.disc(gold, x, z, 0.73, 0.16, 0.16, 0.12, 8);
    }
  }
  b.lathe('#278781', 0, 0, 0.73, [[0.66, 0], [0.46, 0.23], [0.27, 0.31],
    [0.16, 0.66], [0.23, 0.93], [0.78, 1.17], [0.85, 1.31]], 24, 1, 0.21);
  b.disc(gold, 0, 0, 2.04, 0.88, 0.88, 0.076, 24);
  b.disc('poolTile', 0, 0, 2.116, 0.82, 0.82, 0.025, 24);
  for (const s of sides) {
    b.rod(gold, [s * 1.18, 0.81, 3.25], [s * 1.18, 1.37, 3.25], 0.044, 0.044);
  }
  b.sign(5, 0, 1.04, 3.28, 2.88);
}

// Keep the water jet animation local to the fountain. The scale pivot
// is at water level and no shared texture or city material is changed.
export function spray(parent) {
  const group = new T.Group(), b = new Plaza({});
  const [x, z] = world(pavilion, 24.5, 28);
  group.position.set(x, height(x, z) + 0.734, z);
  group.rotation.y = -pavilion[2];
  for (let j = 0; j < 8; j++) {
    const a = j * tau / 8;
    const p = t => [(2.73 - t * 1.98) * Math.cos(a), 0.08 + 1.23 * t + 5.2 * t * (1 - t),
      (2.73 - t * 1.98) * Math.sin(a)];
    for (let i = 0; i < 10; i++) b.rod('spray', p(i / 10), p((i + 1) / 10), 0.036, 0.043, 4);
    for (let k = 1; k < 7; k++) {
      const [u, y, v] = p(k / 7);
      b.rod('spray', [u + 0.09, y, v], [u + 0.09, y - 0.086, v], 0.016, 0.031, 4);
    }
    b.rod('spray', [0, 1.12, 0], [0.16 * Math.cos(a), 3.1 + 0.27 * Math.sin(j * 14), 0.16 * Math.sin(a)],
      0.091, 0.022, 5);
  }
  b.finish(group);
  parent.add(group);
  return (u, v, t) => {
    if ((u - x) ** 2 + (v - z) ** 2 > 76 ** 2) return false;
    group.scale.y = 1 + 0.055 * Math.sin(t * 0.0039) + 0.027 * Math.sin(t * 0.008);
    return true;
  };
}

function avenue(yard) {
  yard.floor(pavilion, b => {
    paths(b, [[-19, 16], [45, 16]], 3.87, 0.068);
    paths(b, [[-27, 29], [45, 29]], 3.77, 0.084);
    paths(b, [[0, 29], [0, 80], [4, 101]], 4.9, 0.058);
    paths(b, [[24.5, 11], [24.5, 79]], 4.14, 0.051);
    b.floor('porcelain', 0, 22, 19.9, 10.83, 0.107, 3);
    b.floor('walk', 0, 14.72, 4.55, 6.34, 0.123, 4);
    b.disc('walk', 24.5, 28, 0.117, 6.19, 6.19, 0.012, 40);
    b.ring('pavers', 24.5, 28, 0.139, 5.5, 5.5, 0.42, 48);
    for (const s of sides) {
      paths(b, [[24.5 + 4.93 * s, 33], [24.5 + 4.93 * s, 79]], 1.81, 0.079);
      for (const z of [40, 54, 68]) {
        b.flowerBed(s * 4.92, z, 1.26, 3.94, z === 54 ? 'honey' : 'rose');
        b.flowerBed(24.5 + s * 6.76, z - 1, 0.62, 1.81, z === 40 ? 'rose' : 'honey');
      }
      for (const z of [11.77, 18.37, 25.56])
        b.flowerBed((z < 12 ? 4.6 : 8.19) * s, z, 1.67, 0.83, 'rose');
      for (const x of [3.84, 5.3, 6.83]) b.tree(s * x, 10.99, 1.97, 'hedge');
      for (const z of [33.8, 48, 62, 76]) b.tree(5.03 * s, z, 4.6, 'cypress');
    }
  });
  yard.at(pavilion, b => {
    trough(b, 11.16, 5.62, 0.457);
    for (let j = -2; j <= 2; j++) {
      const x = j * 2.05;
      b.ring('spray', x, 0, 0.478, 0.49, 0.49, 0.019, 18);
      b.ring('spray', x, 0, 0.478, 0.74, 0.74, 0.021, 18);
      b.rod('spray', [x, 0.47, 0], [x, 0.93 - 0.12 * Math.abs(j), 0], 0.036, 0.022, 6);
    }
  }, 0, 22);
  for (const s of sides) for (const z of channels) {
    yard.at(pavilion, b => {
      trough(b, 1.62, 4.98, 0.47);
      if (z !== channels.at(-1)) {
        b.box(gold, 0, 0.493, 2.45, 0.61, 0.045, 0.19);
        b.wall('spray', [-0.27, 2.61], [0.27, 2.61], -0.093, 0.62);
      }
      b.ring('spray', 0, -1.85, 0.488, 0.38, 0.35, 0.026, 14);
    }, 24.5 + s * 2.95, z);
  }
  yard.at(pavilion, fountain, 24.5, 28);
}

function lowerCourt(yard) {
  yard.floor(palace, b => {
    b.floor('pavers', 0, -30.5, 49.5, 43.8, 0.085, 4);
    b.floor('walk', 0, -12.64, 69, 6, 0.104, 4.5);
    b.floor('walk', 0, -9.83, 48.21, 2.64, 0.113, 4.5);
    for (let i = 0; i < 16; i++) {
      const t = tau * i / 16;
      b.road([11 * Math.cos(t), -30.5 + 9 * Math.sin(t)],
        [19 * Math.cos(t), -30.5 + 17 * Math.sin(t)], 0.24, 0.096, 'porcelain');
    }
    b.ring('porcelain', 0, -30.5, 0.108, 18.02, 16.02, 0.41, 64);
    b.disc('grass', 0, -30.5, 0.107, 13.7, 9.79, 0.012, 48);
    b.ring('walk', 0, -30.5, 0.126, 13.73, 9.81, 0.19, 48);
    for (const s of sides) {
      b.tree(7.9 * s, -29, s > 0 ? 6.5 : 4.7, 'cedar');
      for (const z of [-35, -25]) b.flowerBed(6.6 * s, z, 2.52, 0.93, 'rose');
      for (const z of [-18, -26, -34, -42, -50]) b.tree(s * 20.25, z, 2.16, 'hedge');
    }
    paths(b, [[-6, -52], [-6, -54], [14, -77]], 4.2, 0.067);
    paths(b, [[1.5, -53], [1.5, -77]], 3.97, 0.054);
    paths(b, [[-41, -76], [35, -76.7]], 4.12, 0.089);
  });
  for (const z of jets) yard.at(palace, b => {
    trough(b, 2.54, 3.12, 0.427);
    b.rod('spray', [0, 0.44, 0], [0, 1.12, 0], 0.07, 0.023, 6);
  }, 0, z);
}

export function gardens(yard) {
  avenue(yard);
  lowerCourt(yard);
  // Continue the existing west ticket path and the east palace forecourt.
  const west = world(gallery, -9.1, 17.4);
  paths(yard.paths, [[6426, -12307], [6457, -12302], [6480, -12292], west,
    world(gallery, -9.1, -34.3)], 3.96, 0.066);
  paths(yard.paths, [[6480, -12292], [6472.4, -12255]], 3.45, 0.095);
  paths(yard.paths, [world(gallery, -9.1, 0), world(gallery, -4.4, 0)], 3.32, 0.091);
  paths(yard.paths, [[6575, -12323], [6592, -12403]], 4.39, 0.046);
  paths(yard.paths, [[6582, -12355], [6613, -12355], [6665, -12355], [6676, -12372],
    world(library, 0, 10.71)], 4.51, 0.074);
  yard.floor(museum, b => b.floor('pavers', 0, -11.71, 23.79, 6.21, 0.108, 3));
  yard.floor(library, b => b.floor('porcelain', 0, 13.4, 21.64, 6.36, 0.111, 3.72));
  yard.floor(forecourt, b => {
    b.floor('porcelain', 0, 37.18, 44.27, 28.84, 0.103, 4.47);
    for (const k of sides) {
      b.floor('walk', k * 11.4, 37.28, 1.04, 28.81, 0.109, 3.2);
      for (const z of [28, 36, 44]) {
        b.flowerBed(k * 8.9, z, 1.36, 2.28, z === 36 ? 'honey' : 'rose');
        b.tree(k * 8.9, z, 2.23, 'hedge', 0.25);
      }
    }
  });
  for (const [site, u, v, h, kind] of trees)
    yard.paths.tree(...world(site, u, v), h, kind);
  for (const [site, u, v, a] of benches) yard.at(site, b => b.bench(0, 0, a), u, v);
  for (const [site, u, v] of lamps) {
    yard.at(site, b => {
      b.lathe(iron, 0, 0, 0, [[0.21, 0], [0.21, 0.49], [0.11, 0.61], [0.077, 3.16],
        [0.21, 3.37]], 8);
      b.disc(gold, 0, 0, 0.63, 0.125, 0.125, 0.066, 8);
      b.lathe('light', 0, 0, 3.37, [[0.16, 0], [0.24, 0.47]], 6);
      b.lathe(iron, 0, 0, 3.84, [[0.34, 0], [0.26, 0.09], [0.08, 0.19], [0, 0.34]], 6);
      for (let j = 0; j < 6; j++) {
        const x = Math.cos(tau * j / 6), z = Math.sin(tau * j / 6);
        b.rod(iron, [x * 0.16, 3.37, z * 0.16], [x * 0.25, 3.85, z * 0.25], 0.021, 0.021, 4);
      }
    }, u, v);
    yard.paths.floor('lampPool', ...world(site, u, v), 10.9, 10.9, 0.184);
  }
}
