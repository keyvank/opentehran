import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { mats } from '../scenery.js';
import { both, board, path, stone, turn, umbrella } from './darabad-kit.js';
import { bridge } from './darabad-village.js';

const { cos, sin } = Math;

// Keep conifers and ledges to the outside of the path, including the
// switchbacks. The footway is draped on the original 32 m terrain lattice.
function hillside(g, p, spacing = 12) {
  path(g, p, 2.63, 'walk', 0.097);
  for (let i = 1; i < p.length; i++) {
    const [x, z] = p[i - 1], dx = p[i][0] - x, dz = p[i][1] - z;
    const n = Math.hypot(dx, dz);
    for (let d = 5; d < n - 1; d += spacing) for (const k of both) {
      const a = i * 19.71 + d * k * 0.32;
      const r = k * (6.2 + 2.88 * cos(a));
      const u = x + (d * dx - r * dz) / n, v = z + (d * dz + r * dx) / n;
      if (sin(a * 2.41) > -0.5) g.tree(u, v, 6.43 + 2.15 * sin(a), cos(a) > -0.1 ? 'cedar' : 'plane');
      else stone(g, u, -0.15, v, 1.8, 1.4, 1.34);
    }
  }
}

function cottage(b, w, d, h, key) {
  b.box('bond', 0, -4.4, 0, w, h + 4.4, d);
  for (const k of both) {
    const x = k * (w * 0.5 + 0.61);
    b.quad(key, [0, h + 1.8, -d / 2 - 0.7], [x, h, -d / 2 - 0.7],
      [x, h, d / 2 + 0.82], [0, h + 1.8, d / 2 + 0.82]);
    for (const j of both) {
      const z = j * (d / 2);
      b.quad('earth', [x * 0.9, h, z], [0, h + 1.8, z], [0, h, z], [0, h, z]);
      beam(b, 'ivory', [x, h, z + j * 0.71], [0, h + 1.8, z + j * 0.71], 0.23, 0.21);
    }
    b.box('umber', k * w * 0.31, h - 2.42, d / 2 + 0.04, w * 0.23, 1.47, 0.15);
    b.box('light', k * w * 0.31, h - 2.29, d / 2 + 0.15, w * 0.2, 1.2, 0.09);
    b.box('earth', k * w * 0.31, h - 2.33, d / 2 + 0.23, 0.071, 1.31, 0.11);
    b.box('earth', k * w * 0.31, h - 1.7, d / 2 + 0.23, w * 0.22, 0.068, 0.11);
    for (let i = 0; i < 3; i++)
      b.box('slate', w / 2 * k, h - 2.5, (i - 1) * d / 3, 0.15, 1.6, d * 0.19);
  }
  b.box('umber', 0, -2.63, d / 2 + 0.08, 1.42, h + 1.89, 0.18);
  b.box('iron', -w * 0.21, h, -d / 4, 0.38, 2.46, 0.4);
  b.box('steel', -w * 0.21, h + 2.41, -d / 4, 0.61, 0.1, 0.61);
}

export function forest(yard) {
  const g = yard.ground;
  hillside(g, [[7680, -13857], [7693, -13865], [7702, -13870], [7706, -13886],
    [7718, -13903], [7722, -13926], [7717, -13941], [7723, -13960]], 7);
  path(g, [[7723, -13960], [7734, -13958], [7746, -13955]], 3.17);
  yard.at(7746, -13960, b => {
    cottage(b, 8.44, 7, 4.09, 'teal');
    b.sign(0, 3.94, 3.77, 4.24, 'جنگلبانی رحمان‌آباد', 'RAHMANABAD FORESTRY');
  });
  board(yard, 7728, -13962, 'مسیر جنگلی', 'FOREST TRAIL', -0.58);
  for (let i = 0; i < 28; i++) {
    const x = 7732 + 1.82 * i, z = -13967 - 9 * sin(i * 5.61) - (i % 3) * 5;
    g.tree(x, z, 7.68 + 4.04 * cos(i), i % 4 ? 'cedar' : 'plane');
  }
  g.bench(7731, -13960, 0.14);
  g.flagpole(7752, -13958, 8);
}

export function climb(yard) {
  const g = yard.ground;
  hillside(g, [[8290, -13746], [8298, -13769], [8302, -13789], [8302, -13800],
    [8292, -13835], [8289, -13877]], 10);
  hillside(g, [[8287, -13906], [8264, -13920], [8259, -13940], [8265, -13957],
    [8281, -13947], [8306, -13926], [8310, -13961], [8323, -14030],
    [8315, -14051], [8312, -14069], [8296, -14074], [8315, -14084], [8316, -14087],
    [8307, -14097], [8294, -14102], [8314, -14106], [8301, -14126]], 13);
  bridge(yard, 8288, -13891, -turn - 0.05, 'earth', 14);
  yard.at(8287, -13899, b => {
    for (const k of both) {
      b.box('bond', k * 2.18, -1.65, 0, 0.78, 4.92, 0.9);
      beam(b, 'earth', [k * 2.99, 4.29, 0], [0, 5.71, 0], 1.5, 0.23);
      b.ball('goldLight', k * 2.18, 3.7, 0.64, 0.19, 0.34);
    }
    b.box('umber', 0, 3.15, 0, 5.37, 1.43, 0.51);
    b.sign(0, 3.86, 0.28, 5.19, 'کوه دارآباد', 'DARABAD MOUNTAIN');
  });
  for (const k of both) for (let i = 0; i < 9; i++) {
    stone(g, 8288 + 5.9 * k + sin(i) * 0.47, 0.06, -13900 + 2.6 * i,
      1.72, 1.32 + sin(i * 5.4) * 0.5, 1.5);
  }
  board(yard, 8268, -13937, 'قله دارآباد', 'SUMMIT  ↑', -0.41);
  // Tea stop on the mapped small building just east of the fork.
  yard.at(8329, -14118, b => {
    cottage(b, 8.32, 6.6, 4.33, 'cherry');
    b.sign(0, 4.08, 3.64, 4.29, 'سربند غلاک', 'SARBAND GHALAK', '#5a3126');
  }, 0.76);
  yard.at(8324, -14116, b => {
    b.box('earth', 0, -0.6, 0, 2.63, 1.5, 0.89);
    b.lathe('bronze', 0, 0, 0.9,
      [[0.38, 0], [0.24, 0.22], [0.47, 0.43], [0.47, 1], [0.26, 1.23], [0.31, 1.32], [0, 1.34]], 12);
    b.rod('bronze', [0, 1.44, 0.42], [0, 1.37, 0.81], 0.038);
    b.ball('iron', 0, 2.26, 0, 0.092);
    for (const k of both) {
      b.box('iron', k * 0.58, 1.77, 0, 0.38, 0.06, 0.12);
      b.disc('ivory', k * 0.86, 0, 0.91, 0.14, 0.14, 0.23, 9);
    }
  }, 0.96);
  yard.at(8325, -14126, b => umbrella(b, 0, 0, 'cherry'), 0, true);
  g.floor('pavers', 8322, -14121, 12, 14, 0.11, 3.8);
  for (const [x, z] of [[8313, -14134], [8339, -14120], [8336, -14127], [8326, -14108], [8332, -14133]])
    g.tree(x, z, 8.9, 'plane');
}

export function ridge(yard) {
  const g = yard.ground;
  hillside(g, [[8306, -14136], [8345, -14154], [8397, -14181], [8414, -14204],
    [8415, -14214], [8424, -14225], [8427, -14236], [8428, -14320], [8424, -14331]], 17);
  path(g, [[8424, -14331], [8426, -14351], [8424, -14367], [8404, -14369]], 2.38, 'walk');
  path(g, [[8424, -14367], [8437, -14373]], 2.51, 'walk');
  // Low stone lookout; the valley itself falls steeply to the west.
  for (let i = 0; i < 13; i++) {
    const z = -14383 + 2.15 * i, x = 8411.5 + 0.015 * (z + 14369) ** 2;
    stone(g, x, 0.02, z, 1.08, 0.75 + 0.11 * sin(i), 1.38);
    if (i % 3 === 0) g.tree(x - 6, z, 5.7, 'cedar');
  }
  board(yard, 8420, -14373, 'دره زردبند', 'ZARDBAND VALLEY', -1.05, 3.51);
  g.bench(8423, -14364, turn);
  g.flagpole(8417, -14362, 5.71, 1.35);
}

export function traverse(yard) {
  const g = yard.ground;
  // Continue the Zardband branch down the mapped long traverse to Doab.
  hillside(g, [[8404, -14369], [8407, -14429], [8414, -14446], [8400, -14459],
    [8410, -14461], [8384, -14488], [8368, -14533], [8354, -14540], [8336, -14530],
    [8313, -14535], [8281, -14551], [8286, -14619], [8274, -14625], [8263, -14616],
    [8241, -14627], [8216, -14649], [8171, -14697], [8156, -14736]], 19);
  for (const [x, z] of [[8410, -14431], [8355, -14535], [8287, -14592],
    [8269, -14622], [8211, -14651], [8178, -14694]]) {
    g.box('iron', x, -0.07, z, 0.091, 1.31, 0.091);
    g.box('red', x, 1.18, z, 0.21, 0.17, 0.21);
    g.box('white', x, 1.35, z, 0.21, 0.17, 0.21);
  }
  board(yard, 8289, -14617, 'دوآب سیردرود', '←  DOAB-E SIR DARUD', 0.46);
}

export function fork(yard) {
  const g = yard.ground;
  bridge(yard, 8110, -14731, -0.04, 'teal');
  bridge(yard, 8091, -14737, -0.65, 'earth');
  path(g, [[8084, -14732], [8098, -14742], [8103, -14731], [8116, -14731], [8156, -14736]], 2.28, 'walk');
  hillside(g, [[8084, -14732], [8069, -14759], [8056, -14792], [8053, -14818],
    [8022, -14843], [8004, -14860], [7994, -14876], [8000, -14900], [7971, -14930], [7970, -14956], [7992, -14973]], 19);
  hillside(g, [[8156, -14736], [8187, -14779], [8224, -14806], [8254, -14828],
    [8265, -14849], [8330, -14884], [8391, -14910]], 21);
  board(yard, 8102, -14736, 'دوآب سیردرود', 'DOAB-E SIR DARUD', Math.PI, 3.46);
  for (const [x, z] of [[8104, -14722], [8119, -14734], [8099, -14737], [8106, -14749],
    [8094, -14752], [8125, -14738], [8078, -14736]])
    g.tree(x, z, 7.68 + sin(x), 'plane');
}

export function spring(yard, x, z, angle, seven) {
  yard.at(x, z, b => {
    for (let i = -3; i <= 3; i++) {
      stone(b, i * 1.17, 0, -0.85, 1.32, 3.28 - 0.39 * Math.abs(i), 1.28);
      if (i !== 0 && !seven) continue;
      b.disc('carved', i * 1.17, 0.97, -0.43, 0.58, 0.68, 0.87, 10);
      b.disc('poolTile', i * 1.17, 0.97, 0.44, 0.48, 0.57, 0.02, 10);
      b.rod('bronze', [i * 1.17, 1.34, -0.29], [i * 1.17, 1.29, 0.83], 0.087);
      b.rod('spray', [i * 1.17, 1.29, 0.83], [i * 1.17, 0.47, 1.02], 0.043, 0.057, 6);
    }
    b.sign(0, 2.16, 0.83, 3.53, seven ? 'چشمه هفت حوض' : 'چشمه هدی نارون',
      seven ? 'HAFT HOWZ SPRING' : 'HODA NARVAN SPRING');
  }, angle, true);
  for (const k of both) {
    yard.ground.tree(x + k * 5.45, z - 7, 7 + k, 'plane');
    yard.ground.tree(x - k * 7.41, z - 5, 5.27, 'cedar');
  }
}

// The three falls use different rock profiles and orientations at the actual
// k=11 stream nodes. Moving highlights share a single small instance buffer.
export function falls(yard, x, z, angle, h, count, fa, en) {
  const g = yard.ground, c = cos(angle), s = sin(angle);
  const world = (u, v) => [x + c * u - s * v, z + s * u + c * v];
  const rills = [];
  yard.at(x, z, b => {
    // At Tangeh Khoshkeh a footpath runs within five metres of the east
    // bank. Pull the outcrop back and keep the path above the chute open.
    const narrow = count === 2;
    for (let j = -4; j <= (narrow ? 0 : 4); j++) {
      const a = h * (1.22 - 0.081 * Math.abs(j) + 0.066 * sin(7 * j));
      for (let i = 0; i < 3; ++i) {
        stone(b, 1.93 * j + sin(i), a * i * 0.26 - 1, -3.48 + 0.094 * j * j - i * 0.66,
          2.43, a * 0.47, 2.58, ['#896a52', '#67584e', '#917961'][(j + i + 6) % 3]);
      }
    }
    stone(b, 0, h * 0.51, -3.72, narrow ? 2.3 : 4.75, h * 0.48, 3.81, '#705d4e');
    for (let j = 0; j < count; ++j) {
      const u = (j - (count - 1) / 2) * 1.24, w = 0.42 + 0.16 * cos(j * 2.61);
      const sample = t => {
        const v = -2.2 + 5.45 * t + sin(t * Math.PI) * 1.24;
        const [a, d] = world(u, v);
        const y = height(a, d) - height(x, z);
        return [u + w * sin(t * 3.5 + j), Math.max(y + 0.23, (1 - t * t) * (h - 0.28 * j) + y * t * t), v];
      };
      rills.push(sample);
      for (let i = 0; i < 9; i++) {
        const point = (k, r) => {
          const [a, y, d] = sample(k / 9);
          return [a + r * w * (0.82 + 0.061 * k), y, d];
        };
        b.quad(j % 2 ? '#77c5d0' : '#9ad9db', point(i, -1), point(i, 1), point(i + 1, 1), point(i + 1, -1));
        b.rod('spray', point(i, 0.61), point(i + 1, 0.61), 0.083, 0.12, 4);
      }
    }
  }, angle);
  yard.at(x, z, b => {
    b.disc('water', 0, 3.61, -0.17, 5, 3.66, 0.33, 24);
    for (let i = 0; i < 18; ++i)
      b.ball('spray', 3.45 * cos(i * 3.7), 0.24, 3.81 + sin(i * 2.7), 0.48, 0.29, 0.54, 6);
    for (let i = 0; i < 18; ++i) {
      const a = i * 0.32;
      stone(b, 5.2 * cos(a), 0.07, 3.6 + 4.24 * sin(a), 1.08, 0.66 + 0.22 * sin(i * 2.1), 0.91);
    }
  }, angle, true);
  board(yard, ...world(6.41, 5.36), fa, en, angle, 3.61);
  for (let i = 0; i < 12; i++) for (const k of both) {
    const [a, d] = world(k * (10.4 + 3.41 * sin(i)), 2.97 * i - 12);
    if (i % 2) stone(g, a, 0, d, 2.53, 2.94, 2.43);
    else g.tree(a, d, 6.7 + 1.34 * cos(i), i % 3 ? 'cedar' : 'plane');
  }
  const drops = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), mats.spray, count * 13);
  const m = new T.Object3D();
  drops.frustumCulled = false;
  yard.root.add(drops);
  return (a, d, time) => {
    drops.visible = Math.hypot(x - a, z - d) < 84;
    if (!drops.visible) return false;
    for (let i = 0; i < drops.count; i++) {
      const t = (time * 0.0007 + i * 0.379) % 1;
      const [u, y, v] = rills[i % count](t), [east, south] = world(u + 0.37 * sin(i * 5.8), v + 0.15);
      m.position.set(east, height(x, z) + y, south);
      m.scale.set(0.055, 0.084 + t * 0.29, 0.066);
      m.updateMatrix();
      drops.setMatrixAt(i, m.matrix);
    }
    drops.instanceMatrix.needsUpdate = true;
    return true;
  };
}

export function summit(yard) {
  const g = yard.ground;
  yard.at(8854, -17913, b => {
    cottage(b, 4.6, 7.5, 3.21, 'red');
    b.sign(0, 3.18, 3.97, 3.08, 'جانپناه دارآباد', 'DARABAD REFUGE', '#642522');
  }, -0.45);
  g.flagpole(8863, -17915, 6.37, 1.75);
  board(yard, 8862, -17913, 'قله دارآباد', 'DARABAD SUMMIT', 0.29, 3.6);
  for (let i = 0; i < 33; ++i) {
    const x = 8856 + (12 + 6 * cos(i)) * cos(i * 2.4), z = -17919 + 10 * sin(i * 2.4);
    if (Math.abs(x - 8859) < 4 || (x > 8856 && z > -17916)) continue;
    stone(g, x, -0.06, z, 1.22, 0.79 + 0.25 * sin(i), 0.88);
  }
  for (let i = 0; i < 6; i++)
    stone(g, 8848, 0.36 * i, -17908, 1.33 - i * 0.19, 0.55, 1.2 - i * 0.17);
}
