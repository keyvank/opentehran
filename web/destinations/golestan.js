import * as T from '../vendor/three.module.min.js';
import { groundGroup, height } from '../terrain.js';
import { mats } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { Court, sides, turn } from './golestan-craft.js';
import { finishes, light } from './golestan-tiles.js';
import { east } from './golestan-east.js';
import { badgir } from './golestan-badgir.js';
import { basin, benches, borders, lamps, pots, trees } from './golestan-plan.js';

const { cos, sin } = Math;

function paving(group) {
  const b = new Plaza({});
  // Follow the bends in the paths in the street packet rather than making
  // a radial plaza that cuts across the beds at the corners.
  for (const [i, [a, c]] of [
    [[1870, 2257], [1910, 2256]], [[1910, 2256], [1956, 2254]], [[1956, 2254], [1977, 2254]],
    [[1910, 2256], [1911, 2278]], [[1912, 2296], [1912, 2314]],
    [[1873, 2286], [1903, 2286]], [[1920, 2286], [1973, 2284]],
    [[1953, 2193], [1956, 2254]], [[1870, 2221], [1976, 2221]],
  ].entries()) {
    b.road(a, c, 5.1, 0.102 + i * 0.004, 'walk');
  }
  b.road([1939, 2296.7], [1979, 2286.2], 5.6, 0.146, 'walk');
  b.road([1957, 2275], [1962, 2317], 7.3, 0.152, 'walk');
  b.floor('pavers', 1960, 2288, 24, 18, 0.16, 3.2);
  b.ring('porcelain', 1959, 2289, 0.175, 4.85, 4.85, 0.26, 8);
  b.ring('porcelain', 1959, 2289, 0.177, 4.85, 4.85, 0.26, 8, tau / 16);
  b.floor('pavers', 1979.6, 2217, 11.8, 56, 0.151, 3.2);
  b.floor('pavers', 1982.7, 2278, 18.6, 69, 0.16, 3.2);
  b.floor('pavers', 1960, 2314, 44, 10.4, 0.136, 3.2);
  b.floor('porcelain', 1962, 2316.5, 17.4, 5.3, 0.158, 2.5);
  for (const x of [1974.9, 1983.2]) b.floor('porcelain', x, 2217, 0.43, 56, 0.163, 1.78);
  b.ring('pavers', ...basin, 0.155, 10.4, 10.4, 6.1, 32);
  for (const r of [6.11, 9.89]) b.ring('porcelain', ...basin, 0.163, r, r, 0.31, 32);
  for (const [x, z, h, kind] of trees) b.tree(x, z, h, kind || 'cypress');
  for (const [x, z] of lamps) b.floor('lampPool', x, z, 10.5, 10.5, 0.19);
  for (const [x, z] of pots) b.floor('shadow', x, z, 1.73, 1.73, 0.18);
  b.finish(group);
  groundGroup(group, 0, 0, [mats.pavers, mats.walk, mats.porcelain, mats.shadow, mats.lampPool]);
}

function gardenLamp(b, x, z) {
  b.lathe('pine', x, z, 0.06, [[0.24, -0.07], [0.21, 0.63], [0.09, 0.74],
    [0.056, 3.41], [0.16, 3.6]], 7);
  b.lathe('light', x, z, 3.66, [[0.14, 0], [0.27, 0.37], [0.22, 0.57]], 6);
  b.lathe('pine', x, z, 4.23, [[0.36, 0], [0.09, 0.18], [0, 0.37]], 6);
  b.disc('gold', x, z, 3.56, 0.17, 0.17, 0.11, 8);
}

function urn(b, x, z, i) {
  b.lathe(i % 3 ? 'ochre' : 'sea', x, z, 0.11, [[0.34, -0.12], [0.26, 0.13],
    [0.53, 0.47], [0.49, 0.56], [0, 0.56]], 10);
  b.lathe('gold', x, z, 0.55, [[0.52, 0], [0.56, 0.05]], 10);
  if (i % 3 === 0) {
    for (let j = 0; j < 19; j++) {
      const a = j * 2.4, r = 0.39 + 0.032 * j;
      const p = (t, v, h) => [x + cos(a) * t - sin(a) * v, h, z + sin(a) * t + cos(a) * v];
      b.quad(j % 2 ? 'leaf' : 'sage', p(0, 0, 0.61), p(r / 2, -0.11, 1.25),
        p(r, 0, 2.08 - j * 0.07), p(r / 2, 0.11, 1.24));
    }
  } else {
    b.at(x, z, 0, () => {
      b.lathe('leaf', 0, 0, 0.65, [[0.45, 0], [0.56, 0.18], [0, 0.33]], 8);
      for (let j = 0; j < 19; j++) {
        const r = 0.13 * Math.sqrt(j), u = r * cos(j * 2.4), v = r * sin(j * 2.4);
        const h = 1.01 - 0.31 * r + 0.063 * sin(j * 4.68);
        for (const s of sides) b.quad(j % 4 === 1 ? 'white' : i % 2 ? 'rose' : 'honey',
          [u - 0.11, h + 0.07, v - 0.09 * s], [u - 0.035, h - 0.14, v - 0.03 * s],
          [u + 0.035, h - 0.14, v + 0.03 * s], [u + 0.11, h + 0.07, v + 0.09 * s]);
      }
    }, height(x, z));
  }
}

function garden(b) {
  for (const [x, z] of lamps) gardenLamp(b, x, z);
  pots.forEach(([x, z], i) => urn(b, x, z, i));
  for (const [x, z, a] of benches) b.bench(x, z, a * turn);
  b.at(1900, 2292, turn, () => {
    b.box('pine', 0, 0.04, 0, 0.32, 1.04, 0.24);
    b.sign(3, 0, 0.86, 0.18, 2.88);
  });
  for (const [x, z, w, d] of borders) {
    const n = Math.ceil(Math.max(w, d) / 3.5);
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n - 0.5;
      const u = x + (w > d ? w * t : 0), v = z + (w > d ? 0 : d * t);
      const a = w > d ? w / n : w, h = d > w ? d / n : d;
      b.box('stone', u, 0.04, v, a, 0.22, h);
      b.box('leaf', u, 0.26, v, a - 0.05, 0.32 + 0.04 * sin(i), h - 0.05);
      for (let j = 0; j < 6; j++) {
        const px = u + a * (j / 6 - 0.42), pz = v + 0.29 * h * sin(j * 7.94);
        for (const side of sides)
          b.quad(j % 2 ? 'rose' : 'honey', [px - 0.13, 0.72, pz - side * 0.1],
            [px - 0.05, 0.52, pz - side * 0.04], [px + 0.05, 0.52, pz + side * 0.04],
            [px + 0.13, 0.72, pz + side * 0.1]);
      }
    }
  }
}

function fountain(b) {
  // Level water; bury the foot of the stone curb on the downhill side.
  b.at(...basin, 0, () => {
    b.disc('shadowStone', 0, 0, -0.07, 5.03, 5.03, 0.48, 16);
    b.lathe('sea', 0, 0, 0.36, [[5.04, 0], [5.04, 0.09], [4.67, 0.09]], 16);
    b.lathe('cream', 0, 0, 0.44, [[5.12, 0], [5.12, 0.11], [4.68, 0.11], [4.68, 0]], 16);
    b.ring('indigo', 0, 0, 0.561, 4.97, 4.97, 0.07, 16);
    for (let i = 0; i < 16; i++) {
      const point = j => [4.72 * cos(j * tau / 16), 0.471, 4.72 * sin(j * tau / 16)];
      const c = [0, 0.471, 0], a = point(i), d = point(i + 1);
      b.quad('rill', c, a, d, c, 1, 1, 0, [0, 0, a[0] / 3, a[2] / 3, d[0] / 3, d[2] / 3, 0, 0]);
    }
    b.lathe('stone', 0, 0, 0.47, [[0.77, 0], [0.43, 0.23], [0.27, 0.49],
      [0.98, 0.78], [1, 0.9], [0, 0.91]], 16);
    b.disc('sea', 0, 0, 1.39, 0.89, 0.89, 0.015);
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * tau / 8;
      const jet = t => {
        const d = 3.68 - 3.03 * t;
        return [cos(a) * d, 0.49 + 0.93 * t + 3.6 * t * (1 - t), sin(a) * d];
      };
      for (let j = 0; j < 8; j++) b.rod('spray', jet(j / 8), jet((j + 1) / 8), 0.025, 0.038, 4);
      b.disc('light', 3.68 * cos(a), 3.68 * sin(a), 0.48, 0.093, 0.093, 0.067, 6);
      b.rod('spray', [0, 1.39, 0], [0.17 * cos(a), 2.67 - i % 3 * 0.13, 0.17 * sin(a)], 0.063, 0.021, 4);
    }
  }, height(...basin));
}

function model(m) {
  const group = new T.Group(), b = new Court();
  group.name = 'Golestan · East garden';
  paving(group);
  garden(b);
  fountain(b);
  east(b);
  badgir(b);
  b.complete(group, m);
  return group;
}

export function build(game) {
  let group, m, sky;
  const { scene } = game;
  return (x, z, timeMs) => {
    const distance = Math.hypot(x - 1940, z - 2260);
    if (distance > 395) {
      if (group) {
        group.visible = false;
        if (distance > 640) {
          scene.remove(group);
          for (const o of group.children) o.geometry.dispose();
          for (const mat of Object.values(m)) {
            mat.map?.dispose();
            mat.dispose();
          }
          group = m = sky = undefined;
        }
      }
      return false;
    }
    if (!group) {
      m = finishes();
      group = model(m);
      scene.add(group);
    }
    group.visible = true;
    if (sky !== (scene.userData.sky || 'day')) {
      sky = scene.userData.sky || 'day';
      light(m, sky);
    }
    const dx = basin[0] - x, dz = z - basin[1], d = Math.hypot(dx, dz);
    const a = (game.heading || 0) + (game.yaw || 0);
    if (d > 30 || dx * sin(a) + dz * cos(a) + 5 < d * 0.56) return false;
    m.rill.map.offset.set(timeMs * 0.000046, timeMs * 0.000019);
    return true;
  };
}
