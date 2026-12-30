import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { Museum, finishes } from './music-kit.js';
import { villa, interior } from './music-villa.js';
import { exhibits } from './music-exhibits.js';
import { X, Z, world, fence, gates, benches, lamps, trees, fountain } from './music-plan.js';

const sides = [-1, 1], { sin, cos, PI } = Math;

function boundary(p) {
  for (let i = 1; i < fence.length; i++) {
    const [x, z] = fence[i - 1], [a, b] = fence[i];
    const dist = Math.hypot(a - x, b - z), yaw = Math.atan2(z - b, a - x);
    // Single paving field with continuous tile coordinates through the gates.
    const pts = [[0, 0], [x, z], [a, b], [0, 0]];
    p.quad('paving', ...pts.map(([u, v]) => [u, 0.102, v]));
    p.parts.paving.uv.splice(-8, 8, ...pts.flat().map(n => n / 2.95));
    if (gates.includes(i - 1)) {
      const top = 3.42 + Math.max(p.base(x, z), p.base(a, b));
      for (const [u, v] of [[x, z], [a, b]]) {
        const h = p.base(u, v);
        p.box('ashlar', u, h - 0.06, v, 0.59, top - h + 0.12, 0.59);
        p.box('biscuit', u, top, v, 0.76, 0.14, 0.76);
        p.ball('glint', u, top + 0.38, v, 0.206, 0.25, 0.206, 8);
      }
      p.at((x + a) / 2, top, (z + b) / 2, yaw, () => {
        p.box('iron', 0, -0.74, 0, dist, 0.82, 0.31);
        p.box('brass', 0, 0.08, 0, dist, 0.068, 0.39);
        p.sign('museum', 0, -0.712, 0.161, 3.47, 0.78);
      });
      continue;
    }
    const n = Math.ceil(dist / 3.9);
    const pt = (t, h) => {
      const u = x + (a - x) * t, v = z + (b - z) * t;
      return [u, p.base(u, v) + h, v];
    };
    for (let j = 0; j < n; j++) {
      const t = j / n, d = (j + 1) / n;
      const [u, h, v] = pt(t, 0);
      if (j > 0 || !gates.includes(i - 2)) {
        p.box('stone', u, h - 0.06, v, 0.391, 1.99, 0.391);
        p.box('cream', u, h + 1.93, v, 0.49, 0.11, 0.49);
      }
      for (const k of sides) {
        const fix = ([x, y, z]) => [x + 0.134 * k * sin(yaw), y, z + 0.134 * k * cos(yaw)];
        p.quad('ashlar', ...[pt(t, -0.08), pt(d, -0.08), pt(d, 1), pt(t, 1)].map(fix), dist / n / 3.8, 0.27);
      }
      beam(p, 'cream', pt(t, 1), pt(d, 1), 0.36, 0.108);
      beam(p, 'iron', pt(t, 1.78), pt(d, 1.78), 0.066);
      for (let l = 0; l < 9; l++) {
        const [u, y, v] = pt(t + (l + 0.5) / (9 * n), 1.04);
        p.box('iron', u, y, v, 0.035, 0.84, 0.035);
      }
    }
  }
}

function border(p, x, z, w, d) {
  // Low rose borders leave the lawn and the paths walkable.
  const n = Math.ceil(Math.hypot(w, d) * 5);
  for (let j = 0; j < n; j++) {
    const u = x + j / n * w + 0.127 * sin(7 * j), v = z + j / n * d + 0.124 * cos(4 * j);
    const h = p.base(u, v) + 0.364 + 0.075 * cos(3 * j);
    const key = j % 4 === 2 ? 'cream' : j % 2 ? 'lemon' : 'rose';
    for (const k of sides) {
      p.quad(j % 3 ? 'leaf' : 'moss', [u - 0.14, h - 0.21, v + k * 0.12],
        [u + 0.15, h - 0.21, v - k * 0.12], [u + 0.26, h, v - k * 0.24], [u - 0.25, h + 0.013, v + k * 0.24]);
      p.quad(key, [u - 0.077, h + 0.116, v + k * 0.05], [u - 0.033, h - 0.019, v + k * 0.025],
        [u + 0.033, h - 0.019, v - k * 0.025], [u + 0.077, h + 0.116, v - k * 0.05]);
    }
  }
}

function garden(p) {
  boundary(p);
  for (const k of sides) {
    for (const [x, z, w, d] of [[9.55, 9.45, 10.1, 4], [10, 18.21, 12.62, 6.42],
      [10.08, 26.55, 12, 2.62], [18.96, 17.5, 3.26, 7.24]])
      p.floor('grass', k * x, z, w, d, 0.132, 3.6);
    border(p, k * 4.68, 11.25, k * 9.65, 0);
    border(p, k * 3.87, 15.26, 0, 6.1);
    border(p, k * 3.88, 15.26, k * 9.3, 0);
    border(p, k * 3.88, 21.23, k * 10.3, 0);
    border(p, k * 4.33, 25.45, k * 8.6, 0);
    for (const [u, z, h] of [[6.8, 9.4, 1.77], [10.1, 9.4, 1.19], [5.5, 16.4, 1.07], [5.5, 20.45, 1.05]]) {
      const x = k * u, y = p.base(x, z);
      p.floor('shadow', x, z, 2.45, 2.32, 0.147);
      p.rod('walnut', [x, y + 0.1, z], [x, y + h, z], 0.096, 0.05, 6);
      p.ball('moss', x, y + h, z, 0.564, 0.536, 0.536, 8);
      p.ball('leaf', x, y + h + 0.211, z, 0.497, 0.397, 0.514, 8);
    }
  }
  p.floor('grass', 21.4, 1, 5.34, 17.7, 0.132, 3.8);
  p.floor('grass', -18.92, 7.96, 3.71, 5.29, 0.132, 3.8);
  p.floor('grass', 10.21, -12.56, 7.68, 6.85, 0.132, 3.8);
  for (const [x, z] of benches) {
    p.at(x, p.base(x, z), z, z < 17 ? 0 : PI, () => {
      for (const k of sides) {
        p.box('iron', k * 0.788, 0.05, 0, 0.091, 0.46, 0.56);
        p.rod('iron', [k * 0.788, 0.47, -0.16], [k * 0.788, 1.02, -0.326], 0.039);
      }
      for (let j = 0; j < 4; j++) p.box('mulberry', 0, 0.488, j * 0.132 - 0.18, 2, 0.066, 0.111);
      for (let j = 0; j < 3; j++) p.box('cedar', 0, 0.65 + j * 0.122, -0.17 - j * 0.039, 2, 0.105, 0.065);
    });
    p.floor('shadow', x, z, 3.24, 1.58, 0.151);
  }
  for (const [x, z] of lamps) {
    const h = p.base(x, z);
    p.lathe('iron', x, z, h, [[0.185, 0.086], [0.125, 0.389], [0.063, 0.59],
      [0.043, 2.662], [0.21, 2.84]], 8);
    p.lathe('glint', x, z, h, [[0.194, 2.821], [0.214, 3.24]], 6);
    p.lathe('iron', x, z, h, [[0.29, 3.225], [0.058, 3.444], [0, 3.527]], 6);
    for (const k of sides) p.box('iron', x + k * 0.186, h + 2.82, z, 0.039, 0.426, 0.037);
    p.floor('lampPool', x, z, 8.5, 8.5, 0.156);
  }
  for (const [x, z, h] of trees) {
    const shade = Math.min(5.2, h * 0.86);
    p.floor('shadow', x, z, shade, shade, 0.15);
  }
  const [x, z] = fountain, h = p.base(x, z);
  p.floor('shadow', x, z, 5.57, 5.57, 0.136);
  p.lathe('biscuit', x, z, h, [[1.41, -0.146], [1.41, 0.26], [1.27, 0.31],
    [1.38, 0.48], [1.39, 0.542], [1.244, 0.55], [1.244, 0.45]], 40);
  p.ring('cream', x, z, h + 0.552, 1.385, 1.385, 0.129, 40);
  p.disc('water', x, z, h + 0.43, 1.257, 1.257, 0.05, 40);
  p.lathe('cream', x, z, h, [[0.39, 0.461], [0.34, 0.591], [0.21, 0.626], [0.16, 0.74],
    [0.19, 0.83], [0.116, 0.9], [0.094, 1.229], [0.184, 1.257], [0.081, 1.31],
    [0.104, 1.62], [0.279, 1.74], [0.217, 1.799], [0.15, 1.879], [0, 1.938]], 16);
  p.disc('brass', x, z, h + 1.895, 0.058, 0.058, 0.13, 10);
  p.floor('lampPool', x, z, 5.8, 5.8, 0.141);
  p.floor('lampPool', 0, 7.85, 11.1, 7.8, 0.11);
}

function ripples(parent, material) {
  const p = new Museum();
  for (let j = 0; j < 9; j++) {
    const r = 0.48 + j * 0.086;
    p.ring('glint', 0, 0, 0, r, r, 0.018, 6, 1.84 * j, 0.51);
  }
  const rigid = p.finish(parent, material);
  const [x, z] = world(...fountain);
  rigid.position.set(x - X, height(x, z) + 0.488, z - Z);
  return rigid;
}

export function build(game) {
  let group, rooms, surface, material;
  const [fx, fz] = world(...fountain);
  return (x, z, ms) => {
    const d = Math.hypot(x - X, z - Z);
    if (d > 335) {
      if (group) group.visible = false;
      return false;
    }
    if (!group) {
      group = new T.Group();
      group.name = 'Music Museum of Iran';
      group.position.set(X, 0, Z);
      material = finishes();
      const p = new Museum();
      villa(p);
      garden(p);
      p.finish(group, material);
      group.userData.trees = trees.map(([u, v, h]) => {
        const [a, b] = world(u, v);
        return [a - X, b - Z, h, h <= 7 ? 'cypress' : 'plane', 0.141];
      });
      surface = ripples(group, material);
      game.scene.add(group);
    }
    group.visible = true;
    material.light(game.scene.userData.sky);
    if (!rooms && d < 73) {
      const p = new Museum(true);
      interior(p);
      exhibits(p);
      rooms = new T.Group();
      p.finish(rooms, material);
      group.add(rooms);
    }
    if (rooms) rooms.visible = d < 73;
    const nearWater = Math.hypot(x - fx, z - fz) < 11;
    if (nearWater) {
      surface.rotation.y = ms * 0.00027;
      surface.scale.setScalar(0.963 + 0.047 * sin(ms * 0.00185));
    }
    return nearWater;
  };
}
