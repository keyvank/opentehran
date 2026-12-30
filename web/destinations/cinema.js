import * as T from '../vendor/three.module.min.js';
import { Batch, graphic, lambert, mats, mesh } from '../scenery.js';
import { height, groundGroup } from '../terrain.js';
import { Plaza, tau } from '../plaza.js';
import { angle, origin, world, trees, benches, lamps, rills } from './cinema-plan.js';
import { printMap, panel, dawnTrain } from './cinema-print.js';
import { cameraGallery, ticketCourt, gardenScreen, cafe } from './cinema-courts.js';

const colors = {
  ink: 0x182029, iron: 0x31343b, zinc: 0x94a2a3, silver: 0xd4d7cb, brass: 0xd9a34f,
  wood: 0x995539, dark: 0x482623, sand: 0xd5b494, stucco: 0xfff0d7, clay: 0xc4764f,
  crimson: 0x992d31, orangeRed: 0xd54d2e, pine: 0x174042, jade: 0x29857e, blue: 0x126c87,
  leaf: 0x427332, shade: 0x285235, rose: 0xe44561, honey: 0xf6b535, ivory: 0xfff5dc,
};
const paint = Object.fromEntries(Object.entries(colors).map(([k, v]) => [k, new T.Color(v)]));
const floorAt = (x, z) => height(...world(x, z)) + 0.125;
const { sin, cos } = Math;

function gardenBatch(root) {
  const ground = new Batch(), parts = {};
  const local = {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    print: new T.MeshBasicMaterial({ map: printMap() }),
    movie: new T.MeshBasicMaterial({ map: graphic(640, 320, c => dawnTrain(c, 3.2)) }),
  };
  local.movie.map.generateMipmaps = false;
  local.movie.map.minFilter = T.LinearFilter;

  // Furniture, frames and pools are level in their own local frames; only
  // the ground ribbons and shadow footprints follow the terrain triangles.
  function at(u, v, yaw, draw, h = floorAt(u, v)) {
    const b = new Plaza({}), c = cos(yaw), s = sin(yaw);
    draw(b);
    for (const [k, { pos, uv, idx }] of Object.entries(b.parts)) {
      const rgb = paint[k], key = rgb ? 'paint' : k;
      const out = parts[key] ??= { pos: [], uv: [], idx: [], tint: [] };
      const offset = out.pos.length / 3;
      for (let i = 0; i < pos.length; i += 3) {
        const x = pos[i], z = pos[i + 2];
        out.pos.push(u + x * c + z * s, h + pos[i + 1], v - x * s + z * c);
        if (rgb) out.tint.push(rgb.r, rgb.g, rgb.b);
      }
      for (const n of idx) out.idx.push(offset + n);
      for (const n of uv) out.uv.push(n);
    }
    return h;
  }
  function finish() {
    const paving = new T.Group(), props = new T.Group();
    root.add(paving, props);
    ground.finish(paving);
    for (const m of paving.children) m.geometry.rotateY(angle);
    groundGroup(paving, ...origin, paving.children.map(m => m.material));
    props.rotation.y = angle;
    for (const [key, p] of Object.entries(parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(p.pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(p.uv, 2));
      if (p.tint.length) g.setAttribute('color', new T.Float32BufferAttribute(p.tint, 3));
      g.setIndex(p.idx);
      g.computeVertexNormals();
      const m = mesh(props, g, local[key] || mats[key]);
      m.name = 'Ferdows · ' + key;
      m.castShadow = key === 'paint' || key === 'bond';
    }
    root.userData.trees = trees.map(([x, z, h, kind]) => [
      x * cos(angle) + z * sin(angle), z * cos(angle) - x * sin(angle), h, kind,
    ]);
  }
  return { ground, at, finish, local };
}

function lantern(b) {
  b.lathe('iron', 0, 0, -0.15, [[0.21, 0], [0.19, 0.4], [0.09, 0.55],
    [0.055, 2.45], [0.1, 2.53], [0, 2.66]], 8);
  b.disc('brass', 0, 0, 2.29, 0.11, 0.11, 0.07, 8);
  for (const s of [-1, 1]) {
    const arc = i => [s * (0.27 - 0.27 * cos(i * Math.PI / 5)), 2.34 + 0.25 * sin(i * Math.PI / 5), 0];
    for (let i = 0; i < 5; i++) b.rod('iron', arc(i), arc(i + 1), 0.033, 0.033, 4);
    const x = 0.54 * s;
    b.lathe('iron', x, 0, 2.15, [[0.21, 0], [0.048, 0.16], [0.035, 0.23]], 6);
    b.lathe('light', x, 0, 1.86, [[0.1, 0], [0.16, 0.29]], 6);
    b.lathe('iron', x, 0, 1.76, [[0.02, 0], [0.13, 0.1]], 6);
  }
}

function paths({ ground: p, at }) {
  p.floor('pavers', 0, -0.5, 68, 3.7, 0.079, 3);
  p.floor('pavers', 0, 26.65, 66, 4.9, 0.081, 3);
  p.floor('pavers', 0, 0, 10.65, 63.8, 0.088, 3.1);
  p.floor('porcelain', 0, 0, 7.6, 63.8, 0.105, 2.95);
  p.floor('pavers', 0, 28.3, 21.3, 7.1, 0.111, 3.1);
  p.floor('porcelain', 0, 28.2, 17.4, 6.7, 0.124, 3);
  for (const z of [-12, 0, 15.9]) {
    p.floor('pavers', 0, z, 22.8, 3.2, 0.092, 3);
    p.floor('porcelain', 0, z, 21.6, 2.55, 0.112, 2.6);
  }
  for (const s of [-1, 1]) {
    p.floor('pavers', s * 10.9, -1, 2.55, 60, 0.083, 2.75);
    p.floor('pavers', s * 29.5, -1, 1.85, 55, 0.085, 2.75);
    for (const x of [1.01, 3.54]) p.floor('teal', s * x, 0, 0.072, 62, 0.134, 1);
    for (const [a, end] of [[-28, -14.3], [-9.7, -2.25], [2.25, 13.7], [17.35, 23]]) {
      const n = Math.round((end - a) / 1.5), d = (end - a) / n;
      for (let i = 0; i < n; i++) {
        const x = 5.85 * s, z = a + d * (i + 0.5);
        at(x, z, 0, b => {
          b.box('shade', 0, -0.17, 0, 0.79, 0.55, d + 0.02);
          // Scalloped clipped hedges, streaked with small beds of red flowers.
          b.lathe('leaf', 0, 0, 0.31, [[0.44, 0], [0.39, 0.23], [0.24, 0.31], [0, 0.32]],
            8, d * 1.44, 0.08);
          for (let j = 0; j < 7; j++) {
            const u = -s * 0.36, v = d * (j / 7 - 0.48), h = 0.49 + 0.08 * sin(j * i + z);
            b.quad((i + j) % 4 ? 'rose' : 'honey', [u, h, v], [u, h, v + 0.068],
              [u - s * 0.12, h + 0.13, v + 0.109], [u - s * 0.12, h + 0.14, v - 0.05]);
          }
        });
      }
    }
  }
  for (const [x, z, h, kind] of trees) {
    const w = h * (kind === 'cypress' ? 0.34 : 0.71);
    p.floor('shadow', x, z, w, w, 0.144);
  }
  for (const [x, z] of lamps) {
    at(x, z, Math.PI / 2, lantern);
    p.floor('lampPool', x, z, 7.6, 7.6, 0.165);
  }
  for (const [x, z, a] of benches) {
    at(x, z, a, b => {
      for (const u of [-0.75, 0.75]) {
        b.box('iron', u, -0.12, 0, 0.086, 0.53, 0.43);
        b.rod('iron', [u, 0.36, -0.21], [u, 0.95, -0.34], 0.04);
      }
      for (let i = 0; i < 4; i++) b.box('wood', 0, 0.4, -0.21 + 0.14 * i, 2, 0.046, 0.12);
      for (const y of [0.68, 0.84]) b.box('wood', 0, y, -0.26, 2, 0.137, 0.05);
    });
    p.floor('shadow', x, z, 1.7, 3.3, 0.15);
  }
  at(-4.38, -25.6, 0, b => {
    b.box('iron', 0, 0.99, -0.13, 2.15, 0.59, 0.11);
    panel(b, 'garden', 0, 1.285, -0.191, 2.06, 0.51, Math.PI);
  });
}

function water({ at }) {
  for (const [a, end, steps] of rills) {
    const d = (end - a) / steps;
    for (let i = 0; i < steps; i++) {
      const z = a + d * (i + 0.5);
      at(0, z, 0, b => {
        b.box('blue', 0, -0.19, 0, 1.45, 0.396, d);
        b.floor('poolTile', 0, 0, 1.27, d, 0.216, 1.54);
        for (const s of [-1, 1]) {
          b.box('sand', 0.705 * s, -0.19, 0, 0.17, 0.49, d);
          b.box('stucco', 0.705 * s, 0.3, 0, 0.2, 0.052, d);
          for (const v of [-0.61, 0.54]) {
            const point = t => [s * (0.55 - 0.49 * t), 0.218 + 1.16 * t * (1 - t), v + t * 0.34];
            b.disc('brass', s * 0.55, v, 0.21, 0.047, 0.047, 0.046, 6);
            for (let j = 0; j < 5; j++) b.rod('spray', point(j / 5), point((j + 1) / 5), 0.013, 0.017, 4);
          }
        }
        for (const v of [-0.27, 0.88]) b.ring('spray', 0, v, 0.228, 0.19, 0.12, 0.016, 10);
        if (!i) b.box('stucco', 0, 0.11, -d / 2, 1.27, 0.24, 0.13);
        if (i === steps - 1) b.box('stucco', 0, -0.18, d / 2, 1.47, 0.48, 0.13);
        else b.wall('spray', [-0.61, d / 2 + 0.02], [0.61, d / 2 + 0.02], -0.047, 0.267);
      });
    }
  }
  at(0, 20.8, 0, b => {
    b.disc('sand', 0, 0, -0.47, 3.15, 3.15, 0.95, 16);
    b.ring('stucco', 0, 0, 0.493, 3.16, 3.16, 0.31, 16);
    b.ring('blue', 0, 0, 0.491, 2.86, 2.86, 0.12, 16);
    b.disc('poolTile', 0, 0, 0.482, 2.76, 2.76, 0.013, 16);
    for (let i = 0; i < 12; i++) {
      const a = i * tau / 12;
      const jet = t => [(2.5 - t * 2.1) * cos(a), 0.51 + t * (1 - t) * (i % 2 ? 3.3 : 5),
        (2.5 - t * 2.1) * sin(a)];
      const [x, , z] = jet(0);
      b.disc('light', x, z, 0.49, 0.079, 0.079, 0.055, 7);
      for (let j = 0; j < 9; j++) b.rod('spray', jet(j / 9), jet((j + 1) / 9), 0.024, 0.03, 4);
    }
    b.lathe('jade', 0, 0, 0.5, [[0.28, 0], [0.09, 0.3], [0.49, 0.45], [0.53, 0.5], [0, 0.51]], 12);
    b.lathe('spray', 0, 0, 1, [[0.064, 0], [0.04, 0.97], [0.12, 1.18], [0, 1.27]], 8);
  });
}

function install(scene) {
  const root = new T.Group();
  root.position.set(origin[0], 0, origin[1]);
  root.name = 'Ferdows Garden · Cinema courtyards';
  const batch = gardenBatch(root);
  paths(batch);
  water(batch);
  cameraGallery(batch);
  cafe(batch);
  gardenScreen(batch);
  ticketCourt(batch);
  batch.finish();
  scene.add(root);
  return { root, ...batch.local };
}

export function build({ scene }) {
  let garden, last = -1;
  return (x, z, time) => {
    const d = Math.hypot(x - origin[0], z - origin[1]);
    if (d > 260) {
      if (garden) garden.root.visible = false;
      return false;
    }
    garden ??= install(scene);
    garden.root.visible = true;
    const night = scene.userData.sky === 'night';
    garden.paint.emissive.setHex(night ? 0x110b09 : 0);
    garden.print.color.setScalar(night ? 1.12 : 0.91);
    if (d > 72) return false;
    const frame = Math.floor(time * 0.012);
    if (frame !== last) {
      const { map } = garden.movie;
      dawnTrain(map.image.getContext('2d'), frame / 12);
      map.needsUpdate = true;
      last = frame;
    }
    return true;
  };
}
