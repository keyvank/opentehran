import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { Court, palette, light } from './mosalla-craft.js';
import { chamber, sanctuary } from './mosalla-iwan.js';
import { bookFair, halls, marquees } from './mosalla-fair.js';
import { angle, local, sides, beds, seats, lights, banners } from './mosalla-plan.js';

const { cos, sin, PI } = Math;

function paving(b) {
  b.floor('porcelain', -5, -130, 332, 256, 0.151, 4.65);
  b.floor('porcelain', 0, -280.5, 210, 45, 0.151, 4.65);
  b.floor('porcelain', 0, 31, 172, 66, 0.151, 4.65);
  b.floor('porcelain', 0, 111.5, 84, 95, 0.151, 4.65);
  for (const dir of sides) {
    for (const x of [31.5, 76, 100]) {
      b.floor('inlay', dir * x, -129, 1.15, 242, 0.161, 2.8);
      b.floor('inlay', dir * (x + 1.32), -129, 0.24, 242, 0.161, 2.8);
    }
    for (const z of [-167, -103, -42, -27])
      b.floor('inlay', dir * 55, z, 110, 0.67, 0.169, 2.8);
    b.floor('pavers', dir * 59, -130, 58, 12, 0.158, 3.2);
    for (const z of [-136, -124]) b.floor('faience', dir * 70, z, 80, 0.6, 0.179, 1.2);
    b.floor('pavers', dir * 10, -201, 1.83, 74, 0.16, 2.8);
    b.floor('faience', dir * 6.7, -201, 0.58, 74, 0.176, 1.2);
    b.floor('inlay', dir * 7.5, 5, 0.7, 192, 0.171, 2.8);
    for (const z of [-56, -130, -197]) {
      b.ring('inlay', dir * 62, z, 0.177, 12, 12, 1.15, 16);
      b.ring('faience', dir * 62, z, 0.181, 9.4, 9.4, 0.8, 16);
    }
  }
  for (const z of [-65, 16, 56]) b.ring('faience', 0, z, 0.18, 8, 8, 0.53, 16);
}

function fountain(b) {
  // The paving and the pool meet the same terrain triangles. Segment the
  // low limestone rim as well, especially at the high north-west corner.
  b.floor('pool', 0, -135, 55.35, 53.35, 0.535, 6);
  for (let k = 0; k < 4; k++) b.at(0, -135, k * PI / 2, () => {
    const n = k % 2 ? 27 : 28, z = (k % 2 ? 28 : 27) - 0.22;
    for (let i = 0; i < n; i++) {
      const x = 1 - n + i * 2;
      b.box('alabaster', x, 0.12, z, 2, 0.51, 0.44);
      b.wall('tile', [x - 1, z + 0.23], [x + 1, z + 0.23], 0.235, 0.27, 2.3, 0.34);
      if (i % 4 === 1) b.box('pearl', x, 0.633, z, 0.39, 0.014, 0.15);
    }
  });
  b.at(28, -140, -PI / 2, () => b.sign(2, 0, 0.403, 0.035, 2.34, 0.4));
  b.lathe('brass', 0, -135, 0.51, [[1.14, 0], [1.01, 0.23], [0.53, 0.32], [0.39, 0.61]], 16);
  for (let i = 0; i < 16; i++) {
    const t = i * tau / 16, a = i % 2 ? 2.6 : 5.2;
    const jet = f => {
      const r = 0.38 + a * f;
      return [cos(t) * r, 0.93 - 0.42 * f + 2.6 * a * f * (1 - f), -135 + sin(t) * r];
    };
    for (let j = 0; j < 8; j++)
      b.rod('spray', jet(j / 8), jet((j + 1) / 8), 0.049, 0.084, 4);
    b.rod('pearl', jet(0), jet(0.034), 0.05, 0.037, 4);
    const [x, , z] = jet(1);
    b.ring('spray', x, z, 0.564, 0.81, 0.81, 0.059, 10);
  }
  b.lathe('spray', 0, -135, 0.85, [[0.35, 0], [0.23, 3.6], [0.58, 5.65], [0.3, 6.14],
    [0, 6.38]], 12, 1, 0.4);
}

function poles(b) {
  for (const [x, z] of lights) {
    if (Math.abs(x) === 57) {
      b.lathe('tin', x, z, 0, [[0.56, 0], [0.34, 3], [0.2, 17], [2, 18.4]], 8);
      for (let i = 0; i < 8; i++) {
        const t = tau * i / 8;
        b.at(x - 1.8 * sin(t), z + 1.8 * cos(t), t, () => {
          b.box('basalt', 0, 17.99, 0, 1.44, 1, 0.28);
          b.quad('pearl', [-0.56, 18.13, 0.17], [0.56, 18.13, 0.17],
            [0.56, 18.87, 0.42], [-0.56, 18.87, 0.42]);
        });
      }
    } else {
      b.lathe('bronze', x, z, 0, [[0.25, 0], [0.17, 0.82], [0.078, 1],
        [0.068, 4.25], [0.19, 4.5]], 6);
      for (const dir of [-1, 0, 1]) {
        const a = x + dir * 0.59, y = dir ? 4.32 : 4.79;
        if (dir) b.rod('bronze', [x, 3.46, z], [a, y - 0.14, z], 0.063, 0.043, 5);
        b.lathe('pearl', a, z, y, [[0, -0.29], [0.24, -0.13], [0.26, 0.12], [0, 0.29]], 7);
      }
      b.floor('lampPool', x, z, 10, 10, 0.216);
    }
  }
  for (const [x, z] of banners) {
    b.disc('sand', x, z, 0, 0.34, 0.34, 0.54, 8);
    b.rod('tin', [x, 0.4, z], [x, 8.5, z], 0.083, 0.048, 5);
    b.at(x, z, Math.sign(x) * PI / 2, () => {
      for (let i = 0; i < 6; i++) {
        const a = i * 0.51, v = 0.22 * sin(i);
        for (const [j, key] of ['pine', 'chalk', 'berry'].entries()) {
          const y = 8.4 - j * 0.59;
          b.quad(key, [a, y, v], [a, y - 0.59, v], [a + 0.51, y - 0.59, 0.22 * sin(i + 1)],
            [a + 0.51, y, 0.22 * sin(i + 1)]);
        }
      }
    });
  }
}

function garden(b) {
  for (const [x, z, w, d] of beds) {
    b.box('alabaster', x, 0.14, z, w, 0.36, d);
    b.box('pine', x, 0.44, z, w - 0.33, 0.21, d - 0.33);
    const span = Math.max(w, d), count = Math.floor(span / 4);
    for (let i = 0; i < count; i++) {
      const j = span * (i + 0.5) / count;
      const u = w > d ? x - w / 2 + j : x, v = w > d ? z : z - d / 2 + j;
      b.lathe('leaf', u, v, 0.6, [[0.95, 0], [1.25, 0.7], [0.76, 1.43], [0, 1.84]], 8);
      for (const dir of sides) {
        const a = u + (w < d ? dir * 1.46 : 0), e = v + (w < d ? 0 : dir * 1.46);
        for (let k = 0; k < 9; k++) {
          const p = a + (w > d ? k * 0.36 - 1.44 : 0), q = e + (w < d ? k * 0.36 - 1.44 : 0);
          b.quad(k % 3 ? 'petal' : 'mango', [p - 0.2, 0.66, q], [p, 0.63, q - 0.16],
            [p + 0.17, 0.87, q], [p, 0.96, q + 0.24]);
        }
      }
    }
  }
  for (const [x, z] of seats) b.bench(x, z, z < -150 ? 0 : PI);
  // Short pennant lines hung between the three-globe lanterns.
  for (const dir of sides) for (const [start, end] of [[-211, -196], [-196, -180], [-180, -167]]) {
    const point = t => [dir * 9, 3.74 - 0.42 * sin(t * PI), start + t * (end - start)];
    for (let i = 0; i < 14; i++) {
      const a = point(i / 14), d = point((i + 1) / 14);
      beam(b, 'bronze', a, d, 0.016);
      b.quad(['jade', 'berry', 'mango', 'mint'][i % 4], a, d,
        [a[0] + 0.09, d[1] - 0.54, d[2] - 0.41], [a[0] + 0.09, a[1] - 0.54, a[2] + 0.41]);
    }
  }
  // The fair's tall, open white pen nib on the axis above the hauz.
  b.disc('basalt', 0, -202, 0, 2.6, 2.6, 0.83, 20);
  b.lathe('brass', 0, -202, 0, [[2.61, 0.61], [2.61, 0.73]], 20);
  for (const k of sides) {
    const p = (x, y) => [k * x, y, -202];
    beam(b, 'chalk', p(0.15, 0.83), p(0.35, 5.5), 1.14, 1.04);
    b.quad('chalk', p(0.09, 3.6), p(0.84, 3.6), p(1.46, 5.4), p(0.46, 5.7));
    b.quad('chalk', p(0.46, 5.7), p(1.46, 5.4), p(0.04, 8.66), p(0.04, 7.32));
  }
  b.ball('berry', 0, 5.7, -202, 0.43, 0.43, 0.48);
  b.sign(13, 0, 1.54, -201.2, 3.74);
}

function grounds(b) {
  paving(b);
  fountain(b);
  poles(b);
  garden(b);
  marquees(b);
}

function release(scene, groups, materials) {
  for (const g of groups.values()) {
    scene.remove(g);
    g.traverse(o => o.geometry?.dispose());
  }
  groups.clear();
  for (const mat of Object.values(materials)) {
    mat.map?.dispose();
    mat.dispose();
  }
}

export function build(game) {
  const { scene } = game, groups = new Map();
  let materials, sky;
  function show(name, draw, active) {
    let g = groups.get(name);
    if (!g && active) {
      const batch = new Court();
      draw(batch);
      g = batch.complete(name, materials);
      groups.set(name, g);
      scene.add(g);
    }
    if (g) g.visible = active;
  }
  return (x, z, timeMs) => {
    const [u, v] = local(x, z), distance = Math.hypot(u, v + 77);
    if (distance > 660) {
      if (materials && distance > 890) {
        release(scene, groups, materials);
        materials = sky = undefined;
      } else for (const g of groups.values()) g.visible = false;
      return false;
    }
    materials ??= palette();
    if (sky !== (scene.userData.sky || 'day')) {
      sky = scene.userData.sky || 'day';
      light(materials, sky);
    }
    const poolDistance = Math.hypot(u, v + 135);
    show('Iwan and minarets', sanctuary, Math.hypot(u, v - 38) < 585);
    show('Ravaqs and shabestan', halls, Math.hypot(u, v + 149) < 580);
    show('Fountain court', grounds, poolDistance < 426);
    show('Book fair', bookFair, Math.hypot(u, v + 270) < 89);
    show('Dome chamber', chamber, Math.hypot(u, v - 124) < 100);
    if (poolDistance > 82) return false;
    const look = (game.heading || 0) + (game.yaw || 0) - angle;
    const ahead = -u * sin(look) + (v + 135) * cos(look);
    if (ahead < poolDistance * 0.54 - 31 || Math.abs(game.pitch || 0) > 0.78) return false;
    materials.pool.map.offset.set(timeMs * 0.000034, timeMs * 0.000018);
    return true;
  };
}
