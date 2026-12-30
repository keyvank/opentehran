import { mats } from '../scenery.js';
import { height } from '../terrain.js';
import { tau } from '../plaza.js';
import { courts, world } from './heritage-plan.js';
import { Court, heritageMaterials, setSky, turn } from './heritage-craft.js';
import { sepah, fakhr, yahya } from './heritage-iwans.js';
import { mary, sarkis, peter, joseph, nicholas, greek } from './heritage-churches.js';
import { adorian, hayim } from './heritage-gardens.js';

const builders = { sepah, sarkis, mary, adorian, hayim, peter, joseph, nicholas, fakhr, yahya, greek };

function basin(b, [x, z, a, d]) {
  const big = a > 6, n = big ? 8 : 32;
  b.disc('marble', x, z, 0.13, a, d, 0.41, n);
  b.ring('heritageDome', x, z, 0.56, a - 0.09, d - 0.09, 0.22, n);
  const p = i => [x + (a - 0.38) * Math.cos(tau * i / n), 0.562, z + (d - 0.38) * Math.sin(tau * i / n)];
  for (let i = 0; i < n; i++) {
    const c = [x, 0.562, z];
    b.quad('heritageWater', p(i), p(i + 1), c, c);
    const uv = b.parts.heritageWater.uv;
    let j = uv.length - 8;
    for (const [u, , v] of [p(i), p(i + 1), c, c]) {
      uv[j++] = u / 3.8;
      uv[j++] = v / 3.8;
    }
  }
  b.lathe('marble', x, z, 0.54, [[0.59, 0], [0.39, 0.21], [0.21, 0.63],
    [0.76, 0.77], [0.78, 0.91], [0, 0.92]], 12);
  b.disc('heritageDome', x, z, 1.46, 0.65, 0.65, 0.01, 12);
  for (let i = 0; i < (big ? 8 : 4); i++) {
    const t = tau * i / (big ? 8 : 4), high = big ? 1.62 : 0.72;
    const jet = f => {
      const r = len => 0.59 + f * (len * 0.62 - 0.59);
      return [x + r(a) * Math.cos(t), 1.5 - f * 0.96 + 4 * high * f * (1 - f), z + r(d) * Math.sin(t)];
    };
    for (let j = 0; j < 8; j++) b.rod('spray', jet(j / 8), jet((j + 1) / 8), 0.028, 0.04, 4);
  }
}

function model(q) {
  const b = new Court(q);
  for (const [i, [x, z, w, d]] of q.yards.entries())
    b.floor('lanePaving', x, z, w, d, 0.154 + 0.007 * i, 3.6);
  for (const [x, z, h, kind] of q.trees) {
    b.tree(x, z, h, kind);
    if (q.id === 'yahya' && h > 10) continue;
    const r = q.id === 'sepah' ? 2.45 : 1.16;
    b.disc('granite', x, z, 0.14, r, r, 0.18, 12);
    b.ring('cream', x, z, 0.34, r, r, 0.14, 12);
    b.flowerBed(x, z, r - 0.12, r - 0.12, h > 7 ? 'rose' : 'honey');
  }
  for (const [x, z] of q.lamps) b.lamp(x, z, q.id === 'sepah' ? 4.5 : 3.18);
  for (const [x, z, angle] of q.benches) b.bench(x, z, angle * turn);
  if (q.pool) basin(b, q.pool);
  builders[q.id](b);
  return b.complete();
}

function release(scene, group) {
  scene.remove(group);
  for (const mesh of group.children) {
    mesh.geometry.dispose();
    // Only the freestanding label planes own a material and texture.
    if (mesh.geometry.type === 'PlaneGeometry') {
      mesh.material.map.dispose();
      mesh.material.dispose();
    }
  }
}

export function build(game) {
  const active = new Map(), { scene } = game;
  let sky;
  return (x, z, timeMs) => {
    let visible = false, flowing = false;
    for (const q of courts) {
      const distance = Math.hypot(x - q.x, z - q.z);
      const range = q.id === 'sepah' ? 418 : 273;
      let group = active.get(q);
      if (distance > range) {
        if (group) {
          group.visible = false;
          if (distance > range + 164) {
            release(scene, group);
            active.delete(q);
          }
        }
        continue;
      }
      if (!group) {
        heritageMaterials();
        group = model(q);
        active.set(q, group);
        scene.add(group);
      }
      visible = group.visible = true;
      if (q.pool && distance < 56) {
        const [u, v] = world(q, q.pool[0], q.pool[1]);
        const angle = (game.heading || 0) + (game.yaw || 0);
        const ahead = (u - x) * Math.sin(angle) - (v - z) * Math.cos(angle);
        const d = Math.hypot(u - x, v - z, height(u, v) - height(x, z));
        if (d < 42 && ahead + q.pool[2] > d * 0.58) flowing = true;
      }
    }
    if (visible && sky !== (scene.userData.sky || 'day')) {
      sky = scene.userData.sky || 'day';
      setSky(sky);
    }
    if (flowing) mats.heritageWater.map.offset.set(timeMs * 0.000024, timeMs * 0.000013);
    return flowing;
  };
}
