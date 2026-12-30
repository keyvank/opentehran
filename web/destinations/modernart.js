import * as T from '../vendor/three.module.min.js';
import { height } from '../terrain.js';
import {
  angle, books, cafe, court, gallery, markers, returns, sculpture, seats, walls,
} from './modernart-plan.js';
import { palette, scoop, Studio } from './modernart-kit.js';
import { courtWorks, garden, marker, vanes } from './modernart-garden.js';
import { bookshop, coffee } from './modernart-interiors.js';

const { PI, sin } = Math;
const rooms = [gallery, cafe, books];
const heights = [4.6, 3.75, 4.1];

function exterior(b) {
  for (const [i, [u, v, w, d]] of rooms.entries()) {
    const h = heights[i];
    b.place(u, v);
    b.box('cement', 0, h, 0, w + 0.77, 0.55, d + 0.77);
    b.box('iron', 0, h + 0.55, 0, w + 0.85, 0.087, d + 0.85);
    b.floor('porcelain', 0, 0, w, d, 0.101, i === 0 ? 6.4 : 3.7);
    b.floor(i ? 'slate' : 'ink', 0, 0, w, d, h);
    b.floor('lampPool', 0, 0, w, d, 0.125);
    for (let x = -w / 2 + 1; x < w / 2; x += 2)
      b.box('iron', x, h - 0.054, 0, 0.062, 0.06, d);
    for (let z = -d / 2 + 1; z < d / 2; z += 2)
      b.box('iron', 0, h - 0.054, z, w, 0.06, 0.062);
  }
  for (const [u, v, w, a, i] of walls) {
    b.place(u, v, a, height(...court(...rooms[i])));
    b.stone(0, 0, w, 0.64, heights[i] - 0.13, -0.75);
    // Board-formed corner piers, projecting just beyond the rough face.
    for (const t of [-1, 1]) b.box('cement', t * (w / 2 - 0.17), -0.65, 0, 0.36, heights[i] + 0.66, 0.72);
  }
  const top = i => heights[i] + 0.68;
  for (const [i, side] of [[1, 0], [2, PI]]) {
    const [u, v, w, d] = rooms[i], datum = height(...court(u, v));
    const dir = i === 1 ? 1 : -1;
    b.place(u, v + dir * d / 2, side, datum);
    const gap = i === 1 ? 2.12 : 2.245;
    for (const t of [-1, 1]) {
      const end = w / 2;
      b.wall('clear', [gap * t, 0], [end * t, 0], -0.48, 3.62);
      b.box('iron', t * (end + gap) / 2, 0.19, 0, end - gap, 0.12, 0.13);
      for (let j = 0; j <= 4; j++)
        b.box('iron', t * (gap + (end - gap) * j / 4), -0.51, 0, 0.099, 3.76, 0.14);
      b.box('cement', (end - 0.12) * t, -0.5, 0, 0.49, heights[i] + 0.51, 0.77);
      b.box('iron', gap * t, 0.75, 0.17, 0.05, 0.73, 0.06);
    }
    b.box('iron', 0, 3.06, 0, w, heights[i] - 3.06, 0.48);
    b.label(i === 1 ? 'cafe' : 'books', 0, i === 1 ? 3.35 : 3.53, 0.282, i === 1 ? 2.95 : 3.85);
    b.box('glow', 0, 3.01, 0, w, 0.056, 0.4);
    // High frontal monitor flanked by the profiles of the lower pair.
    scoop(b, u, v - 1.24 * dir, top(i), i === 1 ? 4.86 : 4.26, side, datum);
    for (const t of [-1, 1]) {
      scoop(b, u + 5.02 * t, v + dir * (d / 2 - 2.16), top(i), 3.84, t * PI / 2, datum);
      scoop(b, u + 4.72 * t, v - dir * (d / 2 - 2.16), top(i), 3.07, side, datum);
    }
  }
  const datum = height(...court(...gallery));
  for (const v of [4.6, 12.9, 21.3]) scoop(b, 14.1, v, top(0), 4.83, PI / 2, datum);
  for (const [u, v, a, w, id] of [[17, 25, 0, 4, 'show'], [10, 6.7, PI / 2, 5, 'hall']]) {
    b.place(u, v, a, datum);
    b.box('cement', 0, 3.04, 0, w + 0.12, 1.56, 0.68);
    b.label(id, 0, 3.86, 0.39, 3.98);
    for (const x of [-1, 1])
      b.box('ink', x * w / 2, -0.5, 0, 0.16, 3.54, 0.76);
    b.box('glow', 0, 2.98, 0, w, 0.06, 0.76);
    b.floor('lampPool', 0, 0, 7, 6, 0.124);
  }
  for (const t of [-1, 1]) {
    b.place(17 + 4.5 * t, 25, 0, datum);
    b.box('ink', 0, 0.83, 0.38, 2.36, 3.19, 0.1);
    b.panel(t < 0 ? 3 : 1, 0, 2.77, 0.44, 2.25, 2.38);
    b.panel('show', 0, 1.2, 0.44, 2.25);
  }
}

function terrace(b) {
  b.at();
  // Keep the museum's original arrival axis and the mapped Kargar walkway.
  b.floor('porcelain', -888, -1236.2, 8.6, 35, 0.06, 4.4);
  b.floor('pavers', -895.5, -1224, 29, 4.2, 0.056, 3.3);
  marker(b, markers[2], 'right');
  // An optical relief at walking height along the east passage. Alternate
  // sides of each fin reveal cool and warm colour bands on the return walk.
  for (let i = 0; i < 8; i++) {
    b.at(-857.39, -1260 - i * 4, -PI / 2, true);
    b.stone(0, 0, 3.98, 0.48, 2.8);
    if (!i || i === 7) b.label(i ? 'tower' : 'garden', 0, 1.81, 0.29, 3.39);
    else for (let j = 0; j < 11; j++) {
      const x = (j - 5) * 0.36, k = i * 11 + j, h = 1.37 + 0.58 * sin(k * 0.26);
      for (const s of [-1, 1]) {
        const key = s > 0 ? ['teal', 'blue', 'jade'][i % 3] : ['coral', 'saffron', 'gilded'][i % 3];
        b.wall(key, [x + 0.146 * s, 0.23], [x, 0.47], 1.52 - h / 2, h);
      }
    }
  }
  b.at(-854, -1243, angle);
  b.floor('porcelain', -0.25, 2, 19.8, 36, 0.075, 4);
  b.floor('porcelain', -3.64, -11.2, 15.4, 9.3, 0.078, 4);
  b.floor('porcelain', 7.5, 27.1, 34, 20.4, 0.084, 4);
  b.floor('pavers', -14.1, 24.9, 16, 12.9, 0.065, 4.4);
  b.floor('porcelain', 7.5, 3, 5.8, 12.8, 0.081, 4);
  b.floor('pavers', -3.78, 4.5, 0.25, 38.8, 0.089, 2.6);
  b.floor('pavers', 1.78, 4.5, 0.25, 38.8, 0.089, 2.6);
  for (const [u, v, d, s] of returns) {
    b.place(u, v, PI / 2 * s);
    b.stone(0, 0, d, 2.8, 1.19);
    b.stone(-s * 1.25, 0, d - 2.5, 2.72, 1.95, 1.308);
    b.box('glow', -s * 1.25, 1.31, 1.37, d - 2.5, 0.032, 0.037);
    scoop(b, u, v - 1.94, 2.08, 2.93, s * PI / 2, b.base);
    b.place(u, v);
    for (let j = 0; j < 3; j++) b.tree(j * 0.58 - 0.59, d / 2 + 0.73, 1.52, 'hedge');
  }
  courtWorks(b);
  for (const p of seats) {
    b.place(...p);
    b.lowSeat();
  }
  b.place(10, 15.85, PI / 2, height(...court(...gallery)));
  b.label('tower', 0, 2.62, 0.39, 4.5);
  b.label('north', 0, 1.38, 0.39, 2.86);
  b.at();
  for (const [x, z, kind] of [[-902,-1237,'plane'], [-904,-1248,'cedar'], [-896,-1250,'cypress'],
    [-889,-1208,'cypress'], [-877,-1246,'plane'], [-837,-1250,'cypress'],
    [-831,-1239,'plane'], [-838,-1213,'plane'], [-850,-1203,'cedar'], [-865,-1198,'cypress']])
    b.tree(x, z, 8.8 + sin(x), kind);
}

function exhibition(b) {
  const datum = height(...court(...gallery));
  // White picture walls facing inward, with black tracks tucked under the
  // floating ceiling. The lower concrete reveals mark the second room.
  for (const [u, v, a, w] of [[17, 1, 0, 13.35], [24, 13, PI / 2, 23.29],
    [10, 17.1, -PI / 2, 15.16], [10, 2.6, -PI / 2, 2.8],
    [12.42, 25, PI, 4.43], [21.58, 25, PI, 4.43]]) {
    b.place(u, v, a, datum);
    b.wall('plaster', [-w / 2, 0.38], [w / 2, 0.38], -0.3, 4.88, Math.round(w / 3), 1);
    b.box('stone', 0, -0.38, 0.384, w, 0.58, 0.062);
    b.box('glow', 0, 4.54, 0.82, w, 0.04, 0.94);
    b.box('iron', 0, 4.13, 1.71, w, 0.42, 0.21);
    for (let x = 1 - w / 2; x < w / 2; x += 1.7) {
      b.rod('ink', [x, 4.21, 1.66], [x, 3.91, 1.47], 0.13, 0.123, 8);
      b.rod('glow', [x, 3.91, 1.47], [x, 3.86, 1.436], 0.099, 0.02, 8);
    }
  }
  for (const s of [-1, 1]) {
    b.place(17 + s * 5.52, 11.6, 0, datum);
    b.box('cement', 0, -0.46, 0, 2.93, 5.08, 0.67);
    for (let i = -3; i <= 3; i++)
      b.box('stone', i * 0.41, -0.1, 0.34, 0.017, 4.62, 0.01);
    if (s > 0) b.label('show', 0, 2.06, 0.384, 2.36);
  }
  for (const [id, u, v, a, w, h] of [
    [0, 17, 1, 0, 5.3, 2.48], [1, 24, 5.8, PI / 2, 2.91, 2.04],
    [2, 24, 14.5, PI / 2, 2.62, 2.46], [3, 24, 18.5, PI / 2, 2.35, 2.35],
    [4, 24, 22.19, PI / 2, 1.68, 2.44], [5, 10, 14.1, -PI / 2, 2.03, 1.96],
    [6, 10, 18.4, -PI / 2, 4.42, 2.27], [7, 10, 22.82, -PI / 2, 1.77, 2.53],
  ]) {
    b.place(u, v, a, datum);
    b.box('ink', 0, 1.93 - h / 2, 0.438, w + 0.095, h + 0.095, 0.088);
    b.box('bronze', 0, 1.957 - h / 2, 0.488, w + 0.041, h + 0.041, 0.032);
    b.panel(id, 0, 1.98, 0.512, w, h);
    b.panel('title' + id, w / 2 + 0.45, 1.1, 0.393, 0.725);
  }
  b.place(17, 16.65);
  b.floor('shadow', 0, 0, 4.2, 6.7, 0.134);
  // Tufted black double bench with tubular metal ends.
  for (const s of [-1, 1]) {
    for (const z of [-1.76, 0, 1.76]) {
      b.box('steel', 0.62 * s, -0.08, z, 0.059, 0.62, 0.06);
      b.rod('iron', [0, 1.05, z], [s * 0.55, 0.43, z], 0.046);
    }
    for (let j = -3; j <= 3; j++) {
      const z = j * 0.54;
      b.ball('ink', 0.55 * s, 0.522, z, 0.44, 0.134, 0.32, 8);
      b.rod('iron', [0.273 * s, 0.55, z], [0.107 * s, 1.04, z], 0.245, 0.193, 7);
    }
  }
  b.box('ink', 0, 0.92, 0, 0.29, 0.14, 3.82);
}

function light(m, sky) {
  const n = sky === 'night' ? 1 : sky === 'sunset' ? 0.45 : 0;
  m.plaster.emissiveIntensity = 0.38 + n * 0.16;
  m.print.emissiveIntensity = 0.53 + n * 0.17;
  m.alloy.emissive.setHex(0x5e341a);
  m.alloy.emissiveIntensity = n * 0.7;
  m.pool.emissiveIntensity = 0.41 + 1.27 * n;
  m.pool.envMapIntensity = 0.72 - 0.45 * n;
  m.cement.emissive.setHex(0x6a4623);
  m.cement.emissiveIntensity = 0.17 + n * 0.4;
  m.colour.emissive.setHex(0x392207);
  m.colour.emissiveIntensity = 0.08 + n * 0.49;
}

export function build(game) {
  let materials, sky, rotor;
  const groups = [];
  // Share the print atlas and finishes across the wings. Leave small shop
  // goods and the café service behind as the visitor heads up the lawn.
  const sectors = [
    [-873, -1334, 146, garden],
    [-857, -1232, 155, exterior, terrace],
    [-849, -1222, 55, exhibition],
    [-845, -1261, 49, coffee],
    [-877, -1203, 49, bookshop],
  ];
  return (x, z, time = 0) => {
    let active = false;
    for (const [i, [u, v, range, ...draws]] of sectors.entries()) {
      let group = groups[i];
      if (Math.hypot(x - u, z - v) > range + (game.software ? 0 : 28)) {
        if (group) group.visible = false;
        continue;
      }
      if (!group) {
        const batch = new Studio();
        for (const draw of draws) draw(batch);
        group = groups[i] = new T.Group();
        group.name = 'TMoCA · ' + draws[0].name;
        batch.finish(group, materials ??= palette());
        if (!i) {
          rotor = new T.Group();
          vanes(rotor, materials);
          group.add(rotor);
        }
        game.scene.add(group);
      }
      active = group.visible = true;
    }
    if (!active) return false;
    if (sky !== game.scene.userData.sky) light(materials, sky = game.scene.userData.sky);
    if (!groups[0]?.visible || Math.hypot(x - sculpture[1][0], z - sculpture[1][1]) > 75) return false;
    rotor.rotation.y = 0.33 + 0.62 * sin(time * 0.00042) + 0.18 * sin(time * 0.00087);
    return true;
  };
}
