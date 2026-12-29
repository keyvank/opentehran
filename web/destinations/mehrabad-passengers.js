import * as T from '../vendor/three.module.min.js';
import { height } from '../terrain.js';
import { Kit } from './mehrabad-kit.js';

const ink = 0x182b3f, dark = 0x222632, cream = 0xf0ebdc, metal = 0xa2adb7;
const yellow = 0xffc124, teal = 0x088481, wood = 0x965039;
const cases = [0x2587a4, 0x91364c, 0x29615f, 0xb46c27, 0x304562, 0x703757];

function suitcase(b, x, y, z, color) {
  b.box(color, x, y + 0.06, z, 0.51, 0.59, 0.33);
  b.box(dark, x, y + 0.1, z, 0.53, 0.55, 0.027);
  for (const s of [-1, 1]) {
    b.box(dark, x + s * 0.18, y, z, 0.08, 0.1, 0.27);
    b.box(metal, x + s * 0.09, y + 0.64, z, 0.023, 0.12, 0.03);
  }
  b.box(dark, x, y + 0.74, z, 0.22, 0.035, 0.044);
  b.box(cream, x + 0.1, y + 0.46, z - 0.17, 0.088, 0.16, 0.013);
}

function porter(b, x, z, seed) {
  const coat = [0x283854, 0x87243a, 0x485c65, 0x9b6849][seed % 4];
  const skin = seed % 3 ? 0xcd8b64 : 0xe7ab78;
  for (const s of [-1, 1]) {
    b.box(dark, x + s * 0.105, 0.14, z - 0.03, 0.143, 0.09, 0.28);
    b.box(ink, x + s * 0.105, 0.21, z, 0.15, 0.74, 0.17);
    b.rod(coat, [x + s * 0.18, 1.45, z], [x + s * 0.25, 0.97, z - 0.15], 0.1, 0.073, 5);
    b.box(skin, x + s * 0.25, 0.88, z - 0.15, 0.106, 0.14, 0.1);
  }
  b.lathe(coat, x, z, 0, [[0.255, 0.8], [0.2, 1.38], [0.12, 1.51]], 7, 0.72);
  b.ball(skin, x, 1.64, z, 0.128, 0.164, 0.142, 7);
  b.lathe(seed % 2 ? ink : 0x33211b, x, z, 1.66,
    [[0.15, 0], [0.128, 0.105], [0.06, 0.149], [0, 0.15]], 7);
  if (seed % 2) {
    b.box(ink, x, 1.39, z + 0.084, 0.28, 0.31, 0.18);
    b.box(ink, x, 1.42, z - 0.12, 0.26, 0.092, 0.08);
  }
  b.floor('shadow', x, z, 1.7, 1.44, 0.165);
}

function trolley(b, x, z) {
  for (let j = 0; j < 2; j++) {
    const u = x + j * 0.73 - 0.36;
    b.box(metal, u, 0.32, z, 0.65, 0.055, 0.94);
    for (const s of [-1, 1]) {
      for (const t of [-1, 1])
        b.box(ink, u + s * 0.24, 0.15, z + t * 0.36, 0.08, 0.17, 0.19);
      b.box(metal, u + s * 0.29, 0.34, z + 0.39, 0.035, 0.87, 0.04);
    }
    b.box(ink, u, 1.19, z + 0.39, 0.65, 0.05, 0.064);
    b.box(teal, u, 0.86, z + 0.35, 0.59, 0.25, 0.027);
    if (!j) suitcase(b, u, 0.375, z, cases[Math.abs(Math.round(x)) % cases.length]);
  }
}

function taxi(b, x, z, id) {
  b.floor('shadow', x, z, 6.2, 3.45, 0.143);
  b.box(dark, x, 0.34, z, 4.5, 0.16, 1.73);
  b.box(yellow, x, 0.48, z, 4.46, 0.48, 1.75);
  b.box(yellow, x - 0.24, 1.45, z, 1.88, 0.092, 1.41);
  for (const s of [-1, 1]) {
    const v = z + 0.888 * s;
    b.quad(ink, [x - 1.7, 0.96, v], [x + 1.34, 0.96, v],
      [x + 0.7, 1.45, z + s * 0.7], [x - 1.17, 1.45, z + s * 0.7]);
    b.box(yellow, x - 0.26, 0.97, z + 0.777 * s, 0.12, 0.49, 0.23);
    for (let i = 0; i < 13; i++)
      b.box(i % 2 ? cream : dark, x - 1.06 + i * 0.17, 0.7, v, 0.17, 0.12, 0.026);
    b.box(yellow, x + 1, 0.99, z + s * 0.98, 0.18, 0.12, 0.21);
    b.quad(0x2d4556, [x + (s === 1 ? 1.34 : -1.7), 0.96, z - 0.89],
      [x + (s === 1 ? 1.34 : -1.7), 0.96, z + 0.89],
      [x + (s === 1 ? 0.7 : -1.17), 1.45, z + 0.7], [x + (s === 1 ? 0.7 : -1.17), 1.45, z - 0.7]);
    for (const u of [x - 1.42, x + 1.41]) {
      const axis = (r, color, a, end) => b.rod(color, [u, 0.45, v + s * a],
        [u, 0.45, v + s * (a + 0.03)], r, end, 10);
      axis(0.318, dark, -0.02, 0.32);
      axis(0.32, dark, 0.01, 0.18);
      axis(0.18, metal, 0.04, 0);
    }
    b.box('warm', x + 2.24, 0.69, z + 0.59 * s, 0.043, 0.16, 0.4);
    b.box('ruby', x - 2.24, 0.65, z + 0.6 * s, 0.043, 0.16, 0.37);
    b.box(cream, x + 2.25 * s, 0.5, z, 0.048, 0.13, 0.47);
  }
  b.box('warm', x - 0.21, 1.54, z, 0.56, 0.22, 0.29);
  b.sign('cab', x - 0.21, 1.65, z - 0.154, 0.56, 0.22);
  b.sign('cab', x - 0.21, 1.65, z + 0.154, 0.56, 0.22, Math.PI);
  // Individual marked bays, offset from the drive lanes.
  for (const s of [-1, 1]) b.floor(yellow, x, z + s * 1.45, 5.85, 0.095, 0.115);
  b.floor(yellow, x + 2.94, z, 0.1, 2.96, 0.115);
  if (id === 2) {
    porter(b, x - 1.5, z + 1.92, id);
    suitcase(b, x - 0.9, 0.16, z + 1.83, cases[id]);
  }
}

function shuttle(b, x, z) {
  b.floor('shadow', x, z, 14, 5.5, 0.135);
  b.box(cream, x, 0.49, z, 10.4, 2.76, 2.6);
  b.box(ink, x, 1.58, z, 10.46, 1.39, 2.66);
  b.box(teal, x, 0.6, z, 10.48, 0.64, 2.65);
  b.box(cream, x - 0.7, 3.26, z, 4, 0.26, 2.1);
  for (const s of [-1, 1]) {
    const v = z + 1.34 * s;
    b.sign('city', x, 2.36, v, 3.7, 0.86, s > 0 ? Math.PI : 0);
    for (const i of [-4, -2.35, 2.35, 4]) b.box(metal, x + i, 1.56, v, 0.084, 1.45, 0.06);
    for (const i of [-3.25, 3.25]) {
      b.rod(dark, [x + i, 0.66, v - s * 0.19], [x + i, 0.66, v], 0.55, 0.55, 12);
      b.rod(ink, [x + i, 0.66, v], [x + i, 0.66, v + s * 0.02], 0.55, 0, 12);
    }
    b.box('warm', x + 5.26, 0.98, z + s * 0.94, 0.07, 0.18, 0.48);
  }
  b.sign('thr', x + 5.25, 2.66, z, 2.2, 0.48, Math.PI / 2);
}

function seating(b, x, z, reverse) {
  const sign = reverse ? -1 : 1;
  b.box(ink, x, 0.48, z, 6, 0.094, 0.14);
  for (const u of [x - 2.46, x, x + 2.46]) b.box(metal, u, 0.1, z, 0.11, 0.4, 0.55);
  for (let i = 0; i < 8; i++) {
    const u = x - 2.59 + i * 0.74, color = i === 6 ? 0xe7a735 : reverse ? 0x0b7780 : 0x275286;
    b.box(color, u, 0.55, z, 0.668, 0.086, 0.58);
    b.box(color, u, 0.632, z + 0.27 * sign, 0.66, 0.58, 0.089);
    b.box(metal, u + 0.35, 0.8, z, 0.053, 0.062, 0.51);
  }
  b.floor('shadow', x, z, 8, 2.4, 0.169);
  if (reverse) suitcase(b, x + 2.8, 0.14, z + 0.48, cases[Math.abs(Math.round(x)) % 6]);
}

function reception(b, { x, z, w, d, type, detail }) {
  const check = type === 'check', lounge = type === 'lounge';
  const name = check ? ({
    1: ['kish', 'zagros'], 2: ['iran', 'qeshm'], 4: ['mahan', 'aseman'],
  })[b.frame.id][detail > 0 ? 1 : 0] : detail || (type === 'gate' ? 'gate' : type);
  const color = lounge ? wood : check ? 0x1a5b81 : teal;
  b.box(color, x, 0.12, z, w, 1, d * 0.68);
  b.box(cream, x, 1.12, z, w + 0.11, 0.087, d * 0.72);
  b.box('warm', x, 0.22, z - d * 0.35, w - 0.1, 0.043, 0.044);
  if (lounge) {
    b.box(0x442f30, x, 0.12, z + 1.35, w + 0.5, 4.95, 0.2);
    for (let j = -11; j <= 11; j++)
      b.box(wood, x + j * 0.65, 0.12, z + 1.2, 0.15, 4.95, 0.16);
  }
  const n = check ? 4 : 1;
  for (let j = 0; j < n; j++) {
    const u = x + (j + 0.5 - n / 2) * w / n;
    b.box(ink, u - 0.2, 1.2, z - 0.14, 0.13, 0.27, 0.1);
    b.box(dark, u - 0.2, 1.34, z - 0.14, 0.63, 0.39, 0.081);
    if (check) {
      b.box(metal, u + 1, 0.14, z - 0.89, 1.1, 0.39, 0.85);
      b.box(dark, u + 1, 0.53, z - 0.89, 0.9, 0.05, 0.81);
      if (j % 2 === 0) suitcase(b, u + 1, 0.59, z - 1.05, cases[j + 1]);
    }
    if (j % 3 === 0) porter(b, u + 0.22, z + d * 0.36 + 0.23, j);
    b.box(ink, u, 1, z + 0.5, 0.06, 2.76, 0.079);
    const width = check ? 3.32 : lounge ? 8 : 4;
    b.box(dark, u, 2.78, z + 0.38, width + 0.08, 1.06, 0.18);
    b.sign(name, u, 3.31, z + 0.27, width, 1.01);
    b.sign(name, u, 0.73, z - d * 0.35 - 0.01, check ? 1.52 : 2.59, 0.5);
  }
}

function food(b, { x, z, w, d, detail }) {
  const trim = detail === 'sinar' ? teal : wood, small = w < 8;
  const front = z - d / 2;
  b.box(0x472d28, x, 0.12, z, w, 3.98, d);
  b.box(trim, x, 0.14, front, w, 0.95, 0.33);
  b.box(cream, x, 1.09, front, w + 0.12, 0.1, 0.52);
  b.slab(trim, x, 2.84, z - 0.18, w + 0.24, 1.42, d + 0.46);
  b.sign(detail, x, 3.53, front - 0.42, small ? 5 : 6, 1.32);
  b.box('warm', x, 2.75, front - 0.076, w, 0.059, 0.14);
  for (const s of [-1, 1]) {
    if (!small) b.sign('tea', x + s * 5, 2.08, front - 0.02, 3.25, 0.98);
    for (let i = 0; i < 5; i++)
      b.box(cream, x + s * (0.28 + i * 0.47), 1.19, front - 0.14, 0.14, 0.2, 0.13);
    for (let i = 0; i < 8; i++) {
      b.box(i % 2 ? yellow : 0xce5441, x + s * (0.2 + i * 0.33), 1.78, front - 0.05, 0.25, 0.35, 0.15);
      b.box(metal, x + s * (0.2 + i * 0.33), 1.71, front - 0.05, 0.32, 0.067, 0.2);
    }
    b.rod(ink, [x + s * 2.7, 2.82, front - 0.31], [x + s * 2.7, 2.45, front - 0.31], 0.022);
    b.ball('warm', x + s * 2.7, 2.4, front - 0.31, 0.136, 0.14, 0.14, 6);
  }
  b.floor('lampPool', x, front - 1.95, 10, 5, 0.183);
}

function table(b, x, z) {
  b.box(ink, x, 0.1, z, 0.13, 0.79, 0.13);
  b.box(wood, x, 0.9, z, 1.14, 0.082, 1.13);
  for (const sign of [-1, 1]) {
    b.box(metal, x + sign * 0.85, 0.12, z, 0.11, 0.47, 0.37);
    b.box(teal, x + sign * 0.85, 0.59, z, 0.48, 0.09, 0.48);
    b.box(teal, x + sign * 1.08, 0.67, z, 0.08, 0.51, 0.48);
    b.box(cream, x + sign * 0.36, 0.98, z, 0.104, 0.12, 0.104);
  }
  b.floor('shadow', x, z, 3.6, 2.8, 0.156);
}

// Stadium-shaped carousel. One instanced draw for all its circulating bags.
function baggage(b, x, z, parent, materials) {
  const { frame } = b;
  const r = 1.66, a = 6.2, half = a * 2 + r * Math.PI;
  const at = distance => {
    const s = distance < half ? 1 : -1, t = distance % half;
    if (t <= a * 2) return [x + s * (t - a), z - r * s, s, 0];
    const f = (t - a * 2) / r;
    return [x + s * (a + r * Math.sin(f)), z - s * r * Math.cos(f), s * Math.cos(f), s * Math.sin(f)];
  };
  const point = (p, width, y) => [p[0] + p[3] * width, y, p[1] - p[2] * width];
  for (let j = 0; j < 76; j++) {
    const p = at(half * j / 38), q = at(half * (j + 1) / 38);
    b.quad(j % 2 ? dark : 0x373f4a, point(p, 0.52, 0.67), point(q, 0.52, 0.67),
      point(q, -0.52, 0.67), point(p, -0.52, 0.67));
    for (const side of [-1, 1]) {
      const w = 0.61 * side;
      b.quad(metal, point(p, w, 0.13), point(q, w, 0.13), point(q, w, 0.68), point(p, w, 0.68));
      b.quad(cream, point(p, w, 0.68), point(q, w, 0.68), point(q, w * 0.83, 0.68), point(p, w * 0.83, 0.68));
    }
  }
  for (const s of [-1, 1]) {
    b.box(ink, x + s * 2, 0.13, z, 0.12, 3.85, 0.12);
    b.sign('bags', x, 3.34, z + s * 0.17, 5, 1.22, s > 0 ? Math.PI : 0);
  }
  b.box(dark, x, 2.69, z, 5.13, 1.3, 0.31);
  const unit = new Kit();
  suitcase(unit, 0, 0, 0, 0xffffff);
  const items = new T.InstancedMesh(unit.geometry('paint'), materials.paint, 12);
  items.frustumCulled = false;
  for (let i = 0; i < items.count; i++) items.setColorAt(i, new T.Color(cases[i % cases.length]));
  parent.add(items);
  const pose = new T.Object3D();
  return time => {
    for (let i = 0; i < items.count; i++) {
      const [u, v, c, s] = at((time / 1250 + i * 2 * half / items.count) % (half * 2));
      const [px, pz] = frame.world(u, v);
      pose.position.set(px, height(px, pz) + 0.685, pz);
      pose.rotation.y = -frame.angle - Math.atan2(s, c);
      pose.scale.set(1 + i % 3 * 0.18, 0.77 + (i % 4) * 0.12, 1);
      pose.updateMatrix();
      items.setMatrixAt(i, pose.matrix);
    }
    items.instanceMatrix.needsUpdate = true;
  };
}

export function passengers(b, parent, materials) {
  let convey;
  for (const p of b.frame.props) {
    const { type, x, z, detail } = p;
    switch (type) {
      case 'passenger':
        porter(b, x - 0.21, z, detail);
        suitcase(b, x + 0.33, 0.13, z + 0.15, cases[detail]);
        break;
      case 'rope':
        for (const v of [z - 2.6, z, z + 2.6]) {
          b.box(metal, x, 0.1, v, 0.072, 1, 0.072);
          b.box(ink, x, 0.126, v, 0.25, 0.066, 0.25);
        }
        b.box(0x175c8e, x, 1, z, 0.033, 0.087, 5.2);
        break;
      case 'taxi': taxi(b, x, z, detail); break;
      case 'bus': shuttle(b, x, z); break;
      case 'cart': trolley(b, x, z); break;
      case 'seat': seating(b, x, z, detail); break;
      case 'check': case 'gate': case 'desk': case 'lounge': reception(b, p); break;
      case 'food': food(b, p); break;
      case 'table': table(b, x, z); break;
      case 'belt': convey = baggage(b, x, z, parent, materials); break;
    }
  }
  return convey;
}
