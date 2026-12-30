import * as T from './vendor/three.module.min.js';
import { AZADI, mats } from './scenery.js';
import { height } from './terrain.js';
import { tailor } from './pedestrian-tailor.js';
import { attributes, peopleMaterial } from './pedestrian-pose.js';

const ROOT = '/assets/azadi/';
const loader = new T.TextureLoader();

// Each lane is a pair of safe pavement endpoints and the height of that
// surface above the DEM. Walkers slow, turn, then retrace the same path.
const paths = [
  [-77, 12.37, -31, 12.37, 0.07],
  [-29, 11.31, -79, 11.31, 0.07],
  [-76, -10.84, -33, -10.84, 0.07],
  [-18, 1.8, 29, 1.8, 0.07],
  [24, -3, -34, -3, 0.07],
  [-14, -6, 16, -6, 0.07],
  [34, 4.42, 89, 3.33, 0.07],
  [96, -5.7, 33, -4.58, 0.07],
  [1.32, -49, 1.32, 43, 0.07],
  [-1.42, 40, -1.42, -56, 0.07],
  [420, 11.16, 448, 10.43, 0.134],
  [449, 12.46, 421, 13.09, 0.134],
  [398, 12, 410, 11.9, 0.134],
  [492, 7.36, 536, 6.41, 0.134],
  [548, 6.61, 640, 4.99, 0.134],
  [470, -33.5, 414, -33.6, 0.134],
  [-443, -14.5, -382, -16.13, 0.14],
  [-390, -15.08, -438, -13.68, 0.14],
  [-488, -9.41, -454, -9.41, 0.15],
  [-472, -14.8, -472, -8.25, 0.15],
  [-169, -268, -122, -268, 0.125],
  [-126, -270.7, -168, -270.7, 0.24],
  [39, -275.45, 69, -275.45, 0.29],
  [67, -277.69, 40, -277.69, 0.29],
];
const waiting = [
  [-66, 7.44, 1.91],
  [-64.95, 7.1, -1.4],
  [-44, 10.2, -1.68],
  [-41, 10.78, 1.97],
  [-22, -5.55, 0.76],
  [-21.08, -4.87, -2.16],
  [-13, 4.33, 1.44],
  [-11.8, 4.74, -2.06],
  [6, -4.51, 2.14],
  [13, 5.09, 1.95],
  [14.23, 4.57, -1.1],
  [12.35, 4.05, 0.94],
  [53, -3.36, 0.1],
  [61, 5.3, -1.6],
  [40, -4.24, -1.85],
  [423, 14.4, 0],
  [437, 13.54, 0.18],
  [444, 14.5, -0.4],
  [505, 9.53, 1.52],
  [-469, -12.59, -1.7],
  [-470.19, -12.91, 1.48],
  [-464, -10.67, -1.38],
  [-417, -15.93, 2.85],
  [-428, -15.2, 2.85],
  [-402, -16.14, -1.6],
  [-134, -266, 2.56],
  [-143, -266.7, -2.3],
  [-145, -266.8, 1.77],
  [36, -274.2, 1.57],
  [49, -273.6, 0.7],
  [61, -273.92, -0.73],
  [71, -273.6, -1.2],
];

// Districts share static geometry, textures and shaders. Only the compacted
// instance streams are private to each call (including the metro scene).
let templates;
async function loadPeople() {
  const names = ['male02', 'female02'];
  const models = await Promise.all(names.map(name => Promise.all([
    fetch(ROOT + name + '.bin').then(r => r.arrayBuffer()),
    loader.loadAsync(ROOT + name + '-variants.webp'),
  ])));
  return models.flatMap(([body, map], i) => {
    map.colorSpace = T.SRGBColorSpace;
    const material = peopleMaterial(names[i], map);
    return [false, true].map(far => ({
      name: names[i] + (far ? ' · distant' : ''),
      geometry: tailor(body, models[0][0], !!i, far),
      material,
    }));
  });
}

function peopleMesh({ name, geometry, material }, n) {
  const g = new T.BufferGeometry();
  g.setIndex(geometry.index);
  for (const [key, a] of Object.entries(geometry.attributes)) g.setAttribute(key, a);
  for (const key of attributes)
    g.setAttribute(key, new T.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(T.DynamicDrawUsage));
  const m = new T.InstancedMesh(g, material, n);
  m.name = 'Pedestrians · ' + name;
  m.count = 0;
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);
  m.frustumCulled = false;
  m.receiveShadow = true;
  return m;
}

const colors = [
  0x29354a, 0x61798b, 0x286b69, 0x995340, 0x36383d, 0xb38b60, 0x88816a, 0x25313c,
  0xcbbdad, 0x4c5f78, 0x2a292c, 0x82464e, 0x414f46, 0x698887, 0x92867e, 0x45495a,
];
const scarves = [0x373136, 0x231e28, 0xa2484b, 0xd5c4aa, 0x476667, 0x72415c, 0x2b354c, 0xafa3ad, 0xb16d46];
const trousers = [0x353942, 0x29394e, 0x3f536b, 0x29292c, 0x526783, 0x74675b, 0x44464a, 0x22242a];
function wardrobe(i, seed) {
  let state = Math.imul(i + 1, 7919) ^ seed;
  const rand = () => ((state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296);
  const pick = (items) => items[Math.floor(rand() * items.length)];
  const tint = (palette, style) => [...new T.Color(pick(palette)).multiplyScalar(.84 + .42 * rand()), style];
  const female = (i + seed) % 7 % 2 === 1;
  const scale = (female ? .845 : .90) + .13 * rand();
  const style = pick([0, 1, 1, 2, 3]);
  const hem = female ? .05 + .32 * rand() : -.041 + .115 * rand();
  const bag = pick([0, 0, 0, 1, 1, 2, 2]);
  return {
    female, scale,
    width: scale * (.91 + .2 * rand()),
    jacket: tint(colors, style),
    scarf: tint(scarves, pick([0, 0, 1, 1, 2])),
    denim: tint(trousers, bag),
    person: [rand(), rand(), pick([0, 0, 1, 1, 2, 3]), rand()],
    fit: [hem, rand(), 1.13 + .22 * rand(), rand()],
  };
}
const angle = (x, z) => Math.atan2(x, z);
const fract = (n) => n - Math.floor(n);
function walker(lane, i) {
  if (typeof lane === 'function') return lane;
  const [x, z, u, v, level, facing] = lane;
  if (facing != null)
    return () => ({ x, z, y: level, yaw: facing, walk: 0, travel: 0 });
  const length = Math.hypot(u - x, v - z);
  const speed = 0.947 + 0.47 * fract(i * 0.618);
  const ramp = Math.min(.38, length / speed);
  const time = length / speed + ramp;
  const pause = 1.6 + fract(i * 0.429) * 2.77;
  return (t) => {
    const cycle = time + pause;
    const at = (t + time * fract(0.24 + i * 0.691)) % (cycle * 2);
    const reverse = at >= cycle;
    const local = at % cycle;
    const edge = Math.max(0, Math.min(local, time - local));
    const travel = edge < ramp
      ? (local < ramp ? 0 : length) + (local < ramp ? 1 : -1) * speed * edge ** 2 / (2 * ramp)
      : speed * (local - ramp * .5);
    const progress = length ? travel / length : 0;
    const s = reverse ? 1 - progress : progress;
    const turn = T.MathUtils.smoothstep(local, time + pause * 0.39, time + pause * 0.97);
    return {
      x: x + s * (u - x),
      z: z + s * (v - z),
      y: level,
      yaw: angle(u - x, v - z) + Math.PI * (Number(reverse) + turn),
      walk: ramp ? Math.min(1, edge / ramp) : 0,
      travel,
    };
  };
}

export async function pedestrians(parent, sites, lanes = paths, origin = AZADI) {
  const bystanders = lanes === paths ? waiting : [];
  const count = bystanders.length + lanes.length + sites.length;
  const models = await (templates ??= loadPeople());
  const groups = models.map(model => peopleMesh(model, count));
  const shade = mats.shadow.clone();
  shade.side = T.FrontSide;
  shade.opacity = .54;
  const shadows = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    shade,
    count * 3,
  );
  shadows.count = 0;
  shadows.instanceMatrix.setUsage(T.DynamicDrawUsage);
  shadows.frustumCulled = false;
  parent.add(...groups, shadows);
  const seed = Math.abs(Math.round((lanes[0]?.[0] || 0) * 37 + (lanes[0]?.[1] || 0) * 113));
  const crowd = [
    ...lanes.map(walker),
    ...bystanders.map(([x, z, yaw]) => () => ({
      x,
      z,
      yaw,
      y: Math.abs(x) < 120 && Math.abs(z) < 90 ? 0.069 : 0.145,
      travel: 0,
      walk: 0,
    })),
    ...sites.map((s) => () => ({
      x: s.x - 0.42 * s.c - 9.17 * s.sn,
      z: s.z + 0.42 * s.sn - 9.17 * s.c,
      yaw: s.angle + 0.14,
      y: 0.28,
      walk: 0,
      travel: 0,
      inside: true,
    })),
  ].map((at, i) => ({ at, ...wardrobe(i, seed) }));
  const temp = new T.Object3D();
  function shadow(x, h, z, yaw, width, length) {
    temp.position.set(x, h + .009, z);
    temp.rotation.y = yaw;
    temp.scale.set(width, 1, length);
    temp.updateMatrix();
    shadows.setMatrixAt(shadows.count++, temp.matrix);
  }
  return (east, south, time) => {
    const t = time * 0.001;
    for (const g of groups) g.count = 0;
    shadows.count = 0;
    for (const p of crowd) {
      const position = p.at(t);
      if (!position) continue;
      const { x, z, y, yaw, walk, travel, inside } = position;
      const distance = Math.hypot(east - x, south - z);
      if (distance > (inside ? 22 : 96)) continue;
      const m = groups[(p.female ? 2 : 0) + Number(distance > 28)],
        index = m.count++,
        attrs = m.geometry.attributes;
      const h = y + (origin ? height(x + origin[0], z + origin[1]) : 0);
      temp.position.set(x, h, z);
      temp.scale.set(p.width, p.scale, p.scale);
      temp.rotation.y = yaw;
      temp.updateMatrix();
      m.setMatrixAt(index, temp.matrix);
      const [, stance, cycle, offset] = p.fit;
      const phase = fract(travel / (cycle * p.scale) + offset);
      const gaze = offset * 31 + t * (.51 + .4 * stance);
      const glance = (Math.sin(gaze) + .36 * Math.sin(gaze * 2.7)) * (.31 - .21 * walk);
      attrs.stride.setXYZW(index, phase, walk, glance, 20 * offset + t * (1.4 + stance));
      for (const key of attributes) if (key !== 'stride') attrs[key].array.set(p[key], index * 4);
      shadow(x + .24, h, z + .16, .982, .78 * p.width, 1.74 * p.scale);
      // Small sole contacts follow the same stance timing as the vertex pose.
      if (distance < 19) {
        const c = Math.cos(yaw), s = Math.sin(yaw);
        for (const side of [-1, 1]) {
          const step = fract(phase + (side < 0 ? .5 : 0));
          const contact = 1 - walk * T.MathUtils.smoothstep(Math.min(step - .54, 1 - step), 0, .13);
          if (contact < .05) continue;
          const u = .1 * side * p.width;
          const v = (.045 + (.27 - step + T.MathUtils.smoothstep(step, .54, 1)) * cycle * walk
            + side * .062 * Math.sin(17 * stance) * (1 - walk)) * p.scale;
          shadow(x + u * c + v * s, h, z - u * s + v * c, yaw, .26 * p.width * contact, .49 * p.scale * contact);
        }
      }
    }
    for (const m of [...groups, shadows]) {
      m.visible = !!m.count;
      if (!m.visible) continue;
      m.instanceMatrix.needsUpdate = true;
      for (const a of Object.values(m.geometry.attributes))
        if (a.isInstancedBufferAttribute) a.needsUpdate = true;
    }
    return shadows.count > 0;
  };
}

// Reuse a single instanced crowd across all nine streamed street tiles.
// Retaining the route in the same slot avoids changing the wardrobe or
// restarting a stride when a neighbouring cell streams in.
export async function streetCrowd(game) {
  const slots = Array.from({ length: game.software ? 16 : 32 }, () => ({}));
  const update = await pedestrians(game.scene, [], slots.map(slot => t => slot.at?.(t)), [0, 0]);
  let lastX = Infinity, lastZ = Infinity, cells;
  return (x, z, time) => {
    if (cells !== game.streets.tiles || Math.hypot(lastX - x, lastZ - z) > 24) {
      lastX = x;
      lastZ = z;
      cells = game.streets.tiles;
      const candidates = [];
      for (const tile of cells.values()) for (const path of tile.walks || []) {
        const d = Math.hypot((path[0] + path[2]) / 2 - x, (path[1] + path[3]) / 2 - z);
        if (d < 142) candidates.push({ d, path });
      }
      const chosen = new Set(candidates.sort((a,b) => a.d - b.d).slice(0, slots.length).map(c => c.path));
      for (const slot of slots) {
        if (chosen.delete(slot.path)) continue;
        slot.path = slot.at = null;
      }
      for (const path of chosen) {
        const slot = slots.find(s => !s.path);
        slot.path = path;
        slot.at = walker(path, Math.abs(Math.round(path[0] + 13 * path[1])));
      }
    }
    return update(x, z, time);
  };
}
