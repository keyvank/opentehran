import * as T from './vendor/three.module.min.js';
import { Batch, mats, lambert } from './scenery.js';
import { beam, plaque, textMap, arch } from './architecture.js';
import { pedestrians } from './pedestrians.js';
import { height } from './terrain.js';
import { stations } from './transit.js';

// Local platform coordinates: x runs along the rails, z=0 is the edge.
// The stair continues to z=33 at street level. A separate scene keeps the
// city terrain from occluding deep stations or leaking sunlight into trains.
export const rise = (z) => Math.min(12, Math.max(0, z - 8) * 0.5);
export const doorAt = (x) => Math.round(x / 6.6) * 6.6;
export function entrances(scene) {
  const all = [];
  return (x, z) => {
    for (const s of stations) {
      if (!s.street || s.en === 'Meydan-e Azadi') continue;
      const [u, v] = s.door,
        near = Math.hypot(u - x, v - z) < 320;
      if (!near) continue;
      if (!s.gate) {
        const root = new T.Group(),
          b = new Batch(),
          taj = s.en === 'Tajrish';
        root.position.set(u, height(u, v), v);
        const w = taj ? 6.6 : 4.5;
        b.box('granite', 0, -1, -5.7, w * 2, 5.3, 0.55);
        b.wall('metroHall', [-3.4, -5.38], [3.4, -5.38], 0, 3.8);
        b.box('cladding', 0, 3.72, -2.8, w * 2, 1.3, 6.6);
        b.floor('white', 0, -2.6, w * 2, 6.4, 3.72);
        for (const i of [-1, 1]) {
          b.box('cladding', (i * (w + 3.1)) / 2, -0.8, -2.8, w - 3.1, 4.7, 6.1);
          b.box('granite', i * 3.1, -0.8, 0, 0.4, 4.55, 0.7);
          b.box('fluorescent', i * 2, 3.62, -2.6, 0.18, 0.1, 5);
        }
        b.box('steel', w + 0.8, 0, 0.4, 0.13, 4.4, 0.13);
        b.box('iron', w + 0.8, 4, 0.4, 1.45, 1.45, 1.45);
        b.wall('metroLogo', [w + 0.09, 1.14], [w + 1.51, 1.14], 4.01, 1.43);
        if (taj) {
          b.box('ivory', 0, 4.96, -2.8, 13.2, 3.3, 6.6);
          for (let j = 0; j < 5; j++)
            arch(
              b,
              j % 2 ? 'brick' : 'stoneRose',
              0,
              2.1,
              0.81 - j * 0.075,
              3 + j * 0.26,
              3.85 + j * 0.26,
              0.28,
              1.55,
            );
          for (const i of [-1, 1]) b.box('ivory', i * 5.36, 0, 0.36, 2.5, 7.7, 0.58);
        }
        plaque(root, 0, taj ? 7.53 : 4.39, 0.55, 6.3, 1.05, s.fa, s.en, '#dfddd2', '#242635');
        b.finish(root);
        scene.add(root);
        s.gate = root;
        all.push(s);
      }
    }
    for (const s of all) s.gate.visible = Math.hypot(s.door[0] - x, s.door[1] - z) < 320;
  };
}

function stair(b) {
  for (let i = 0; i < 60; i++) {
    const z = 8 + i * 0.4,
      y = i * 0.2;
    b.box('porcelain', 0, y - 0.2, z + 0.2, 6, 0.4, 0.4);
    b.floor('metal', 0, z + 0.04, 6, 0.045, y + 0.205);
    if (i % 10 === 0) {
      b.box('fluorescent', 0, y + 4.42, z, 4.75, 0.09, 0.24);
      b.box('metal', 0, y + 4.51, z, 5.95, 0.11, 0.46);
    }
  }
  b.floor('porcelain', 0, 33, 6, 2, 12, 2);
  b.wall('metroHall', [3, 34], [-3, 34], 12, 5);
  for (const s of [-1, 1]) {
    const x = s * 3;
    b.quad('porcelain', [x, 0, 8], [x, 12, 32], [x, 17, 32], [x, 5, 8], 10, 2);
    b.box('porcelain', x, 12, 33, 0.2, 5, 2.1);
    for (const y of [0.51, 1.12, 2.64]) {
      beam(
        b,
        y > 2 ? 'railColor' : 'steel',
        [x * 0.94, y, 8],
        [x * 0.94, y + 12, 32],
        0.12,
        y > 2 ? 0.24 : 0.09,
      );
    }
  }
  b.quad('slate', [-3, 4.7, 8], [3, 4.7, 8], [3, 16.7, 32], [-3, 16.7, 32]);
  b.floor('slate', 0, 33, 6, 2, 16.7);
}
function station(platform) {
  const b = new Batch();
  stair(b);
  b.box('granite', 0, -1.25, 4, 150, 1.24, 8);
  b.floor('porcelain', 0, 4, 150, 8, 0, 3);
  b.floor('tactile', 0, 0.52, 150, 0.49, 0.012, 0.5);
  b.floor('yellow', 0, 0.12, 150, 0.15, 0.018);
  b.floor('slate', 0, 1.07, 150, 0.19, 0.012);
  b.floor('panel', 0, 1, 150, 14, 4.85, 3.7);
  b.floor('slate', 0, -2.4, 150, 6.6, 4.4);
  for (const s of [-1, 1]) {
    b.box('panel', 39 * s, 0, 8.2, 72, 5, 0.44);
    b.box('slate', 39 * s, 0.08, 7.94, 72, 0.48, 0.12);
    b.box('railColor', 39 * s, 2.81, 7.94, 72, 0.2, 0.12);
  }
  b.box('panel', 0, -1.32, -5.5, 150, 6.2, 0.51);
  b.box('iron', 0, -1.3, -5.13, 150, 1.65, 0.27);
  for (const y of [0.35, 2.85]) b.box('railColor', 0, y, -5.18, 150, 0.18, 0.2);
  for (let j = -9; j <= 9; j++) {
    const x = 7.8 * j;
    for (const z of [-4.6, 0.4, 3.4, 6.93]) {
      b.box('metal', x, 4.16, z, 7.8, 0.24, 0.46);
      b.box('fluorescent', x, 4.08, z, 7.53, 0.1, 0.19);
    }
    b.box('metal', x, 4.43, 1, 0.25, 0.4, 14);
    if (j) {
      b.box('panel', x, 0, 5.75, 0.83, 4.8, 0.83);
      b.box('railColor', x, 1.6, 5.75, 0.87, 0.24, 0.87);
      b.box('slate', x, 0.01, 5.75, 0.9, 0.29, 0.9);
      for (let n = -2; n <= 2; n++) {
        b.box('steel', x + n * 0.51, 0.43, 7.08, 0.48, 0.08, 0.51);
        b.box('steel', x + n * 0.51, 0.5, 7.33, 0.48, 0.46, 0.075);
      }
      for (const s of [-1, 1]) b.box('metal', x + s * 0.82, 0, 7.18, 0.1, 0.43, 0.28);
    }
    for (const z of [-5.03, 7.91]) {
      const s = z < 0 ? 1 : -1;
      b.wall('railName', [x - 2 * s, z], [x + 2 * s, z], 1.22, 1);
      b.wall('railDirection', [x - 2 * s, z], [x + 2 * s, z], 0.92, 0.29);
    }
    for (const s of [-1, 1]) {
      const u = x + s * 2.7;
      b.box('iron', u, 1, -5.15, 0.88, 1.48, 0.15);
      b.wall('faience', [u - 0.39, -5.06], [u + 0.39, -5.06], 1.08, 1.32);
    }
  }
  b.wall('railDirection', [-2.85, 7.65], [2.85, 7.65], 3.08, 0.63);
  b.finish(platform);
  plaque(platform, 0, 3.46, 7.89, 4.25, 0.78, 'خروج', '↑  EXIT', '#146949', '#fff', Math.PI);
}

function rollingStock(train) {
  const b = new Batch(),
    leaves = [new Batch(), new Batch()];
  // Seven coupled cars with through gangways and opposing sliding leaves.
  for (let car = -3; car <= 3; car++) {
    const cx = car * 19.8;
    b.box('slate', cx, -0.96, -1.68, 19.65, 0.93, 3.07);
    b.floor('panel', cx, -1.68, 19.74, 3.05, 0.006, 2.9);
    b.floor('white', cx, -1.68, 19.74, 3.15, 2.58);
    b.box('steel', cx, 2.59, -1.68, 19.74, 0.23, 3.16);
    for (const side of [-1, 1]) {
      const z = -1.68 + side * 1.52;
      b.box('fluorescent', cx, 2.49, -1.68 + side * 0.77, 19.5, 0.075, 0.19);
      b.box('steel', cx, 2.07, -1.68 + side * 0.8, 19.4, 0.038, 0.038);
      b.box('white', cx, 2.16, z, 19.69, 0.55, 0.13);
      b.box('trainBlue', cx, 2.58, z + side * 0.08, 19.7, 0.13, 0.09);
      for (const j of [-1, 0, 1]) {
        const x = cx + j * 6.6;
        b.wall('railDirection', [x - 1.42, z + 0.082], [x + 1.42, z + 0.082], 2.21, 0.29);
        if (side < 0) {
          b.box('white', x, 0, z, 1.6, 0.84, 0.12);
          b.box('clear', x, 0.84, z, 1.6, 1.32, 0.1);
        } else
          for (const [k, s] of [-1, 1].entries()) {
            const d = leaves[k],
              a = x + 0.394 * s;
            d.box('steel', a, 0, -0.045, 0.788, 0.88, 0.062);
            d.box('trainBlue', a, 0.34, -0.009, 0.788, 0.36, 0.025);
            d.box('steel', a, 1.84, -0.045, 0.788, 0.33, 0.062);
            d.box('clear', a, 0.88, -0.045, 0.62, 0.96, 0.04);
            for (const end of [-1, 1]) d.box('iron', a + 0.346 * end, 0.86, -0.045, 0.09, 1, 0.066);
          }
        for (const s of [-1, 1]) {
          const u = x + s * 2.04;
          b.box('white', u, 0, z, 2.5, 0.92, 0.13);
          b.box('trainBlue', u, 0.29, z + side * 0.077, 2.5, 0.52, 0.06);
          b.box('cobalt', u, 0.12, z + side * 0.077, 2.5, 0.17, 0.06);
          b.box('clear', u, 0.91, z, 2.5, 1.25, 0.035);
          for (const i of [-1, 1]) b.box('white', u + i * 1.11, 0.88, z, 0.29, 1.32, 0.13);
          for (const y of [0.92, 1.96]) b.box('iron', u, y, z, 2.02, 0.16, 0.15);
          const inside = z - side * 0.305;
          b.box('cobalt', u, 0.2, inside, 2.23, 0.22, 0.46);
          for (let n = -2; n <= 2; n++) {
            b.box('trainBlue', u + n * 0.45, 0.42, inside, 0.432, 0.08, 0.48);
            b.box('trainBlue', u + n * 0.45, 0.49, inside + side * 0.19, 0.432, 0.41, 0.09);
            const a = u + n * 0.45,
              v = -1.68 + side * 0.8;
            b.box('goldLight', a, 1.88, v, 0.028, 0.21, 0.03);
            b.box('goldLight', a, 1.86, v, 0.16, 0.04, 0.034);
          }
          b.box('steel', x + s * 0.94, 0.01, -1.68 + side * 0.85, 0.046, 2.58, 0.046);
        }
      }
    }
    if (car < 3) {
      const x = cx + 9.9;
      b.box('iron', x, 2.05, -1.68, 0.22, 0.67, 3.1);
      for (const s of [-1, 1]) b.box('iron', x, 0, -1.68 + s * 1.12, 0.22, 2.23, 0.82);
      b.floor('metal', x, -1.68, 0.25, 1.5, 0.01);
    }
  }
  for (const s of [-1, 1]) {
    const x = s * 69.21;
    b.box('white', x, -0.75, -1.68, 0.26, 3.4, 3.1);
    b.box('slate', x + s * 0.16, 1.04, -1.68, 0.08, 1.43, 2.86);
    b.box('red', x + s * 0.15, 0.78, -1.68, 0.1, 0.21, 3.12);
    for (const l of [-1, 1])
      b.box('fluorescent', x + s * 0.18, 0.36, -1.68 + l * 1.15, 0.09, 0.28, 0.46);
  }
  b.finish(train);
  return leaves.map((d) => {
    const group = new T.Group();
    d.finish(group);
    train.add(group);
    return group;
  });
}
export async function platformScene() {
  const scene = new T.Scene(),
    platform = new T.Group(),
    train = new T.Group(),
    tube = new T.Group(),
    outdoors = new T.Group();
  scene.add(platform, train, tube, outdoors, new T.HemisphereLight(0xfffaf5, 0xd3cdd5, 1.86));
  const key = new T.DirectionalLight(0xfffaf1, 1.61);
  key.position.set(-4, 7, 5);
  scene.add(key);
  mats.railColor = lambert(0xffc900);
  for (const key of ['railName', 'railDirection'])
    mats[key] = new T.MeshBasicMaterial({ side: T.DoubleSide });
  station(platform);
  const doors = rollingStock(train),
    rail = new Batch(),
    lining = new Batch(),
    land = new Batch(),
    rear = new Batch(),
    rearWall = new T.Group();
  tube.add(rearWall);
  rail.floor('iron', 0, -1.8, 460, 5.6, -1.32);
  for (const z of [-2.3975, -0.9625]) rail.box('steel', 0, -1.23, z, 460, 0.19, 0.11);
  for (let x = -225; x < 225; x += 0.78) rail.box('slate', x, -1.31, -1.68, 0.22, 0.17, 2.48);
  for (const z of [-6, 9]) {
    const wall = z > 0 ? rear : lining;
    wall.box('iron', 0, -1.52, z, 460, 6.9, 0.26);
    for (let i = -16; i <= 16; i++) {
      const x = i * 14;
      wall.box('metal', x, -1.38, z * 0.97, 0.32, 6.52, 0.12);
      wall.box('fluorescent', x, 1.7, z * 0.96, 1.86, 0.13, 0.16);
      const d = Math.sin(i * 42) * 3;
      land.box('wall' + Math.abs(i % 4), x, -4, z * 3, 13, 9 + d * 2, 6);
      land.box('steel', x, -2, z, 0.14, 9, 0.14);
    }
    for (const y of [0.16, 0.34, 2.36]) wall.box('slate', 0, y, z * 0.95, 460, 0.12, 0.19);
  }
  lining.floor('iron', 0, 0.1, 460, 15.7, 5.35);
  lining.floor('iron', 0, 1, 460, 17, -1.49);
  land.floor('grass', 0, 0, 460, 85, -1.47, 6);
  rail.finish(scene);
  lining.finish(tube);
  rear.finish(rearWall);
  land.finish(outdoors);
  const crowd = await pedestrians(
    platform,
    [],
    Array.from({ length: 15 }, (_, i) => [-52 + i * 6, 2.3 + (i % 3), -34 + i * 6, 2.3 + (i % 3), 0.02]),
    null,
  );
  let last;
  function signs(stop, line, destination) {
    const id = stop.id + ':' + line.id + ':' + destination.id;
    if (last === id) return;
    last = id;
    mats.railColor.color.set(line.color);
    for (const key of ['railName', 'railDirection']) mats[key].map?.dispose();
    mats.railName.map = textMap(
      stop.fa,
      stop.en,
      line.color,
      ['4', '4A'].includes(line.id) ? '#161616' : 'white',
    );
    mats.railDirection.map = textMap(`L${line.id}   •   ${destination.en}  →`, '', '#18202c', 'white');
  }
  const dark = new T.Color(0x101018);
  return (m, t) => {
    const { game: g, dir, line, phase, progress, opened, x, z } = m;
    const moving = phase === 'run',
      atNext = moving && progress > 0.5;
    signs(atNext ? m.next : m.stop, line, m.destination);
    train.position.x =
      phase === 'approach'
        ? -dir * 168 * (1 - progress) ** 2
        : phase === 'leave'
          ? dir * 168 * progress ** 2
          : 0;
    doors[0].position.x = -opened * 0.82;
    doors[1].position.x = opened * 0.82;
    platform.position.x = moving ? dir * ((atNext ? 1 : 0) - progress) * m.length : 0;
    platform.visible = Math.abs(platform.position.x) < 170;
    rearWall.visible = moving && Math.abs(platform.position.x) > 80;
    const outside = line.id === '5' || line.id === '1A' || (line.id === '1' && m.index >= 21);
    outdoors.visible = outside;
    tube.visible = !outside;
    scene.background = outside ? g.scene.background : dark;
    scene.backgroundIntensity = g.scene.backgroundIntensity;
    scene.fog ??= new T.FogExp2(dark, 0.019);
    scene.fog.color.copy(outside ? g.scene.fog.color : dark);
    scene.fog.density = outside ? 0.01 : 0.018;
    tube.position.x = outdoors.position.x = moving ? -dir * ((progress * m.length) % 14) : 0;
    if (platform.visible) crowd(x - platform.position.x, z, t);
    const camera = g.camera;
    camera.position.set(x, 1.62 + rise(z), z);
    camera.rotation.set(g.pitch, -g.heading, 0, 'YXZ');
    g.renderer.render(scene, camera);
  };
}
