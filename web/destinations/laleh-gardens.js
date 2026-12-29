import { inside, polygon } from '../scenery.js';
import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { birds, gazeboPosts, ponds } from './laleh-plan.js';

const { cos, sin, PI } = Math;

export function english(b) {
  b.at(-589, -1117);
  b.ring('pavers', 0, 0, 0.079, 8, 8, 8);
  b.ring('walk', 0, 0, 0.068, 18, 18, 3.2, 72);
  for (const [w, d] of [[4, 42], [49, 4]]) b.floor('walk', 0, 0, w, d, 0.067, 3);
  b.ring('porcelain', 0, 0, 0.092, 5.37, 5.37, 0.36);
  for (let i = 0; i < 8; i++) {
    const t = i * PI / 4 + PI / 8;
    b.lamp(17.6 * cos(t), 17.6 * sin(t));
    b.seat(18.86 * cos(t), 18.86 * sin(t), t + PI / 2);
    b.tree(22 * cos(t), 22 * sin(t), 9 + sin(i) * 2, i % 2 ? 'plane' : 'cedar');
    b.tree(20.3 * cos(t), 20.3 * sin(t), 1.65, 'hedge');
    for (let j = 0; j < 5; j++) {
      const a = t + (j - 2) * 0.13;
      const r = 11 + 1.36 * sin(a * 4);
      b.flowers(r * cos(a), r * sin(a), 1.65, 2.45, i % 4, a + PI / 2);
      b.tree(13.71 * cos(a), 13.71 * sin(a), 1.1 + 0.17 * cos(a * 8), 'hedge');
    }
  }
  b.sign('english', -3.2, 11.6, 3.8, -0.29);
  b.at(-589, -1117, 0, true);
  const pt = (i, y, r = 4.25) => [r * cos((i + 0.5) * PI / 4), y, r * sin((i + 0.5) * PI / 4)];
  for (const [i, [x, z]] of gazeboPosts.entries()) {
    b.lathe('ivory', x + 589, z + 1117, 0,
      [[0.19, -0.18], [0.19, 0.43], [0.1, 0.57], [0.1, 3.04], [0.23, 3.23]], 8);
    beam(b, 'ivory', pt(i, 3.22), pt(i + 1, 3.22), 0.25, 0.22);
    for (const s of [-1, 1]) b.rod('ivory', pt(i, 2.51), pt(i + 0.19 * s, 3.2), 0.069);
    b.quad(i % 2 ? 'teal' : 'pond', pt(i, 3.25, 4.93), pt(i + 1, 3.25, 4.93),
      pt(i + 1, 5, 1.12), pt(i, 5, 1.12));
    b.rod('jade', pt(i, 3.25, 4.96), pt(i, 5, 1.12), 0.06, 0.05, 5);
    b.rod('glow', pt(i, 3.09), pt(i + 1, 3.09), 0.025, 0.025, 4);
    b.rod('ivory', pt(i, 4.96, 1.02), pt(i, 5.64, 1.02), 0.06);
  }
  b.lathe('teal', 0, 0, 5.56, [[1.29, 0], [0.61, 0.39], [0, 0.87]], 8);
  b.ball('gilded', 0, 6.43, 0, 0.146);
  b.rod('iron', [0, 5.62, 0], [0, 3.42, 0], 0.033);
  b.ball('glow', 0, 3.22, 0, 0.29, 0.39);
  b.floor('lampPool', 0, 0, 12, 12, 0.21);
}

function lantern(b, x, z, h) {
  b.lathe('grey', x, z, 0, [[0.4, 0], [0.29, 0.25], [0.13, 0.32],
    [0.115, h], [0.34, h + 0.14]], 6);
  b.lathe('glow', x, z, h, [[0.22, 0.14], [0.25, 0.49]], 6);
  b.lathe('slate', x, z, h + 0.49, [[0.5, 0], [0.19, 0.18], [0.15, 0.32], [0, 0.42]], 6);
  b.floor('lampPool', x, z, 6, 6, 0.14);
}

function maple(b, x, z, r) {
  b.at(x, z, 0, true);
  b.rod('umber', [0, -0.27, 0], [0.21, 2.12, -0.13], 0.19, 0.106);
  for (let i = 0; i < 7; i++) {
    const c = cos(i * 2.4), s = sin(i * 2.4), d = r * (1 - 0.123 * i);
    const h = 2.1 + 0.29 * i;
    b.rod('wood', [0.16, 1.38 + i * 0.117, 0], [d * c, h, d * s], 0.086, 0.031, 5);
    b.lathe(i % 2 ? 'raspberry' : 'lacquer', d * c, d * s, h,
      [[0, -0.39], [r * 0.57, -0.16], [r * 0.74, 0], [r * 0.49, 0.42], [0, 0.61]], 10, 0.91, 0.17);
    for (let j = 0; j < 8; j++) {
      const u = d * c + 0.56 * r * cos(j * 2.4), v = d * s + 0.56 * r * sin(j * 2.4);
      b.lathe(j % 3 ? 'coral' : 'poppy', u, v, h,
        [[0, -0.19], [0.59, 0.16], [0, 0.38 + j * 0.04]], 5, 0.84);
    }
  }
  b.floor('shadow', 0, 0, 8, 8, 0.16);
}

export function japanese(b) {
  // Follow the irregular mapped stream polygons on the steep east slope.
  for (const [j, pond] of ponds.entries()) {
    polygon(b, 'stream', pond, 0.082, 3.5);
    for (const [i, [x, z]] of pond.entries()) {
      if (!j && Math.abs(x + 397) < 2) continue;
      const r = 0.4 + (i * 3 % 5) * 0.12;
      b.lathe(i % 3 ? 'grey' : 'smoke', x, z, 0,
        [[r * 0.9, -0.18], [r, r * 0.29], [r * 0.7, r * 0.7], [0, r * 0.84]], 6, 0.74);
      if (i % 3 === 1) b.tree(x, z + (inside(x, z + 0.71, pond) ? -0.71 : 0.71), r * 1.91, 'hedge');
    }
  }
  // The deck stays low enough for the walker's eye height. Only the handrails
  // rise in a full arc. Both bridge ends connect to existing path segments.
  b.at(-397, -1026);
  for (let i = 0; i < 40; i++) {
    const y = 0.069 + 0.105 * sin((i + 0.5) * PI / 40);
    b.box(i % 3 ? 'wood' : 'earth', 0, y, -6.825 + i * 0.35, 3, 0.094, 0.343);
  }
  for (const s of [-1, 1]) {
    const pt = (v, h) => [s * 1.45, h + 0.46 * cos(v * PI / 14), v];
    for (let i = -4; i <= 4; i++) {
      const v = i * 1.75;
      b.box('lacquer', s * 1.45, 0, v, 0.153, pt(v, 1.13)[1], 0.153);
      b.ball('gilded', ...pt(v, 1.18), 0.11, 0.14, 0.11, 7);
      if (i === 4) continue;
      for (const h of [0.43, 0.68, 1.05]) beam(b, 'coral', pt(v, h), pt(v + 1.75, h), 0.098, 0.102);
    }
    for (const t of [-1, 1]) lantern(b, s * 2.14, t * 7.42, 1.04);
  }
  b.at();
  b.sign('japan', -401.3, -1018.6, 3.03, -0.19, 1.4);
  b.road([-397, -1019], [-390, -1007], 2.46, 0.064, 'walk');
  b.road([-397, -1033], [-417, -1040], 2.87, 0.062, 'walk');
  for (const [x, z] of [[-406, -1032], [-389, -1036], [-412, -1017], [-398, -1003], [-430, -1090],
    [-436, -1075], [-406, -1052], [-384, -1013]]) lantern(b, x, z, 0.84);
  for (const [x, z] of [[-405, -1038], [-387, -1031], [-412, -1009], [-429, -1087], [-391, -991]]) {
    b.flowers(x, z, 3.6, 1.72, 2);
    b.seat(x + 1, z + 1.86, 0.13);
  }
  for (const [x, z] of [[-421, -1011], [-419, -1024], [-409, -1034], [-406, -1060], [-418, -1082],
    [-425, -1106], [-449, -1084], [-390, -1014], [-393, -1049], [-408, -985], [-432, -1005]])
    b.tree(x, z, 6.5 + cos(x) * 1.5, 'cedar');
  maple(b, -404, -1029, 2.46);
  maple(b, -389, -1020, 1.88);
  maple(b, -427, -1096, 2.19);
}

function swan(b, x, z, scale) {
  b.at(x, z, 0.37, true);
  const r = scale;
  b.lathe('leafMap', 0, 0, -0.06,
    [[1.25*r, 0], [1.32*r, 0.27], [1.16*r, 0.49], [0, 0.52]], 14);
  b.ball('leafMap', 0, 1.04*r, 0, 1.38*r, 0.84*r, 0.81*r);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      b.rod(j % 2 ? 'hedge' : 'leaf', [-0.28*r, 0.96*r, s*0.49*r],
        [(1.26 + j*0.12)*r, (1.21 + j*0.22)*r, s*0.44*r], 0.37*r, 0.055*r);
    }
  }
  const neck = [[-0.8,1.04],[-1.28,1.45],[-1.28,1.83],[-1.02,2.38],[-1.05,2.69],[-1.33,2.87]];
  const pt = ([u, y]) => [u*r, y*r, 0];
  for (let i = 1; i < neck.length; i++) {
    const w = r * (0.32 - 0.027 * i);
    b.rod('leafMap', pt(neck[i-1]), pt(neck[i]), w + 0.05, w);
    b.ball('leafMap', ...pt(neck[i]), w, w, w, 6);
  }
  b.ball('leafMap', -1.43*r, 2.86*r, 0, 0.34*r, 0.27*r, 0.29*r);
  b.rod('saffron', [-1.62*r, 2.83*r, 0], [-2.06*r, 2.71*r, 0], 0.14*r, 0.033);
  for (const s of [-1, 1]) b.ball('ink', -1.55*r, 2.89*r, s*0.254*r, 0.054, 0.054, 0.054, 6);
}

export function topiary(b) {
  b.at(-629, -1508, 0.59);
  b.floor('walk', 0, 0, 46, 6, 0.064, 3);
  b.ring('pavers', 0, 0, 0.078, 8, 8, 5);
  b.sign('garden', -2.1, 5.37, 3.9, -0.72);
  for (const s of [-1, 1]) {
    for (let j = -3; j <= 3; j++) {
      const x = j * 5.8, z = s * 7.3;
      if (s > 0 && !j) continue;
      b.lamp(x, z + s * 1.5);
      b.flowers(x, z, 4.68, 1.81, (j + 3) % 4);
      b.lathe('leafMap', x, z, 0, [[0.59, 0.12], [0.35, 1.37], [0.1, 3.12]], 9);
      for (let i = 0; i < 16; i++) {
        const p = k => [x + cos(k) * (0.5 - k * 0.024), k * 0.193 + 0.57,
          z + sin(k) * (0.5 - k * 0.024)];
        b.rod('leaf', p(i), p(i + 1), 0.23, 0.19, 5);
      }
    }
  }
  for (const p of birds) swan(b, ...p);
}
