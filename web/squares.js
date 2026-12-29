import * as T from './vendor/three.module.min.js';
import { mats } from './scenery.js';
import { groundGroup } from './terrain.js';
import { beam, plaque, arch } from './architecture.js';
import { squares } from './square-plan.js';
import { Plaza, plazaMaterials, tau } from './plaza.js';
import { sculpture } from './square-art.js';

const { cos, sin, abs, min, max } = Math;
const sides = [-1, 1];

function garden(b) {
  const { a, b: depth, u, v, design: d } = b.q;
  const r = min(a, depth);
  const plaza = ['market', 'fruit', 'kiosk', 'taxi', 'procession', 'terrace', 'rail',
    'climber', 'metro', 'junction', 'gate', 'bazaarGate', 'chandeliers'].includes(d);
  const n = r < 8 ? 32 : 80;
  b.disc('porcelain', 0, 0, -0.07, a, depth, 0.228, n);
  b.disc(plaza ? 'pavers' : 'grass', 0, 0, 0.156, a - 0.34, depth - 0.34, 0.024, n);
  for (let i = 0; i < n; i++) {
    const p = (i, y) => [a * cos(tau * i / n), y, depth * sin(tau * i / n)];
    b.quad(i % 2 ? 'white' : 'green', p(i, 0), p(i + 1, 0), p(i + 1, 0.185), p(i, 0.185));
  }
  const width = min(r * 0.12, 2.45);
  b.ring('porcelain', 0, 0, 0.199, a - 0.29, depth - 0.29, width, n);
  b.ring('teal', 0, 0, 0.202, a - 0.34, depth - 0.34, 0.074, n);
  if (r > 7 && d !== 'terrace') {
    const paths = ['vanak', 'garden', 'column', 'relief'].includes(d) ? 8 : 4;
    for (let i = 0; i < paths; i++) {
      const t = i * tau / paths;
      const w = min(1.16, r * 0.094);
      const p = (f, s) => [f * a * cos(t) - w * s * sin(t), 0.19, f * depth * sin(t) + w * s * cos(t)];
      b.quad('porcelain', p(0, -1), p(0.94, -1), p(0.94, 1), p(0, 1), Math.hypot(a * cos(t), depth * sin(t)) / 3, 0.91);
    }
  }
  if (d === 'terrace') return;
  const count = r < 6 ? 4 : min(36, 4 * Math.ceil((a + depth) / 17));
  const camera = Math.atan2(v / depth, u / a);
  for (let i = 0; i < count; i++) {
    const t = tau * (i + 0.5) / count;
    if (cos(t - camera) > 0.927) continue;
    const x = (a - width - 0.51) * cos(t), z = (depth - width - 0.51) * sin(t);
    if (i % 3 === 0) b.lamp(x, z, r > 20 ? 4.65 : 3.35);
    else if (r > 8 && i % 3 === 1) b.bench(x, z, t + tau / 4);
    else if (!plaza && r > 6) {
      const kind = ['niavaran', 'leaves', 'column', 'cedars'].includes(d) ? 'cypress' : 'plane';
      b.tree(x, z, 5.2 + 2.64 * abs(cos(i * 35)), kind, 0.18);
    }
    if (r > 6.4 && !plaza && (i % 2 || count < 10)) {
      const flower = ['tulips', 'roses', 'mother'].includes(d) ? 'rose' : ['honey', 'red', 'plum'][i % 3];
      b.flowerBed(a * 0.67 * cos(t), depth * 0.67 * sin(t), min(a * 0.093, 2.1),
        min(depth * 0.087, 1.8), flower);
    }
    if (r > 10 && !plaza) b.tree(0.87 * x, 0.87 * z, 1.26, 'hedge', 0.19);
  }
}

function tower(b, d) {
  if (d === 'column') {
    for (let j = 0; j < 5; j++) b.disc('stoneRose', 0, 0, 0.19 + j * 0.26, 4.3 - j * 0.48, 4.3 - j * 0.48, 0.26);
    b.lathe('carved', 0, 0, 1.44, [[2.3, 0], [1.19, 2.2], [1.03, 21], [1.68, 22], [2, 22.89]], 32, 1, 0.09);
    for (const y of [5, 15, 23.2, 24.44, 25.25])
      b.disc('goldLight', 0, 0, y, y > 20 ? 2 : 1.28, y > 20 ? 2 : 1.28, 0.11);
    b.lathe('metal', 0, 0, 24, [[2, 0], [1.59, 2.3], [0.29, 3.9], [0, 5]], 12);
    return;
  }
  const h = d === 'clock' ? 12 : 5.8;
  const key = d === 'clock' ? 'carved' : 'teal';
  for (let i = 0; i < 4; i++) {
    const w = 3.72 - 0.46 * i;
    b.box(key, 0, h * i / 4, 0, w, h / 4, w);
  }
  b.box('ivory', 0, h - 1.5, 0, 2.99, 2.96, 2.99);
  for (let j = 0; j < 4; j++) {
    const t = tau * j / 4;
    const p = (x, y, v) => [x * cos(t) + v * sin(t), y + h, v * cos(t) - x * sin(t)];
    const q = (a, r, v) => p(r * sin(a), r * cos(a), v);
    for (let i = 0; i < 48; i++) {
      const a = i * tau / 48, u = (i + 1) * tau / 48;
      b.quad('teal', q(a, 1.24, 1.51), q(u, 1.24, 1.51), q(u, 1, 1.51), q(a, 1, 1.51));
      if (i % 4 === 0) b.rod('slate', q(a, 0.71, 1.53), q(a, 0.96, 1.53), 0.041);
    }
    for (const [a, r] of [[-1.08, 0.6], [1.08, 0.89]])
      b.rod('iron', p(0, 0, 1.56), q(a, r, 1.56), 0.072, 0.046);
  }
  b.box(key, 0, h + 1.42, 0, 3.58, 0.38, 3.58);
  b.lathe('carved', 0, 0, h + 1.79, [[1.63, 0], [0.38, 1.19], [0, 2.08]], 8);
}

function pavilion(b, x, z, r, key) {
  for (let j = 0; j < 8; j++) {
    const t = j * tau / 8;
    const u = x + cos(t) * r, v = z + sin(t) * r;
    b.rod('ivory', [u, 0.2, v], [u, 3.71, v], 0.176, 0.12);
    b.solid(u, v, 0.29);
  }
  b.disc('faience', x, z, 3.63, r + 0.45, r + 0.45, 0.52, 8);
  b.lathe(key, x, z, 4.14, [[r + 0.66, 0], [r * 0.44, 1.12], [0.24, 2.12], [0, 2.7]], 8);
  b.ball('goldLight', x, 3.45, z, 0.32);
}

function market(b, d) {
  const { a, b: depth } = b.q;
  const cafe = d === 'cafe';
  if (cafe) {
    b.pool(0, 0, 5, 4);
    for (const i of sides) b.pool(i * 11, 0, 2.4, 2.4, 4, 0.9);
  }
  const along = a > depth;
  const n = Math.floor(max(a, depth) / 5.6);
  for (let i = -n; i <= n; i++) {
    const x = along ? i * 4.14 : ((i % 2) ? -1 : 1) * min(7, a * 0.49);
    const z = along ? -depth * 0.39 : i * 4.22;
    const dye = ['teal', 'cherry', 'orange', 'leaf'][abs(i + n) % 4];
    if (cafe) {
      b.disc('earth', x, z, 0.18, 0.12, 0.12, 0.9, 8);
      b.disc('ivory', x, z, 1.04, 0.83, 0.83, 0.08, 12);
      for (const s of sides) b.bench(x + 1.35 * s, z, s * tau / 4);
    } else {
      b.box('earth', x, 0.18, z, 3.22, 0.74, 1.61);
      for (let k = 0; k < 18; k++)
        b.ball(['red', 'honey', 'leaf'][k % 3], x + (k % 6 - 2.5) * 0.49, 1.04, z + (Math.floor(k / 6) - 1) * 0.43, 0.225, 0.2, 0.23, 6);
    }
    b.solid(x, z, 1.77, 1.04);
    b.rod('iron', [x, 0.21, z], [x, 3.11, z], 0.049);
    for (let j = 0; j < 12; j++) {
      const p = t => [x + 1.91 * cos(tau * t / 12), 2.29, z + 1.86 * sin(tau * t / 12)];
      b.quad(j % 2 ? dye : 'white', p(j), p(j + 1), [x, 3.11, z], [x, 3.11, z]);
    }
  }
}

function crescent(b, radius, elevation, start, span) {
  const p = (a, r, y) => [r * cos(a), y, r * sin(a)];
  for (let j = 0; j < 52; j++) {
    const a = start + span * j / 52, u = start + span * (j + 1) / 52;
    const r = radius;
    b.quad('clear', p(a, r, elevation), p(u, r, elevation),
      p(u, r, elevation + 1.28), p(a, r, elevation + 1.28));
    beam(b, 'steel', p(a, r, elevation + 1.29), p(u, r, elevation + 1.29), 0.094);
    b.rod('metal', p(a, r, elevation), p(a, r, elevation + 1.27), 0.045);
  }
}

function waterGarden(b, d) {
  const { a, b: depth } = b.q;
  const r = min(a, depth);
  switch (d) {
    case 'cannon':
      b.pool(0, 0, 49, 9.1, 0);
      for (let i = -8; i <= 8; i++) for (const s of sides) {
        const x = i * 5, z = 2.5 * s;
        b.rod('spray', [x, 0.55, z], [x, 2.24 + 1.59 * cos(i * 0.73), z], 0.104, 0.015);
        b.ring('spray', x, z, 0.591, 0.97, 0.93, 0.09, 16);
      }
      for (const s of sides) {
        const x = 53 * s;
        for (const i of sides) b.ball('earth', x + i * 0.75, 0.91, 0, 0.12, 0.85, 0.85);
        b.rod('patina', [x, 0.98, -1.32], [x, 1.83, 2.61], 0.47, 0.26);
        b.flagpole(s * 38, -9.1, 12, 3.2);
      }
      break;
    case 'terrace':
      b.disc('slate', 0, 0, 0.17, 22, 22, 0.08, 88);
      b.pool(0, 0, 13, 13, 19, 4.2);
      for (let j = 0; j < 6; j++) {
        const r = 22 + j * 1.27;
        b.ring('porcelain', 0, 0, 0.77 - j * 0.1, r + 1.28, r + 1.28, 1.28, 96);
        b.lathe('carved', 0, 0, 0.16, [[r, 0], [r, 0.61 - j * 0.1]], 96);
        b.ring('goldLight', 0, 0, 0.78 - j * 0.1, r + 0.09, r + 0.09, 0.092, 96);
      }
      crescent(b, 22.4, 0.78, 0, tau);
      for (let j = 0; j < 24; j++) {
        const t = j * tau / 24;
        b.flowerBed(32 * cos(t), 32 * sin(t), 2.91, 2.32, j % 2 ? 'honey' : 'rose');
        if (j % 2) b.lamp(35 * cos(t), 35 * sin(t));
      }
      break;
    case 'trio':
      for (let i = -1; i <= 1; i++) b.pool(i * 11.6, (i % 2) * 3, i ? 4.77 : 6);
      break;
    case 'twin': case 'roses':
      for (const s of sides) {
        b.pool(s * a * 0.43, 0, d === 'twin' ? 4.1 : 8, depth * 0.54, 6, 1.27);
        b.flowerBed(s * a * 0.16, 0, 3.4, 1.52, 'rose');
      }
      break;
    case 'sevenPools': case 'aqueduct':
      for (let i = -3; i <= 3; i++) {
        if (!i && d === 'aqueduct') {
          pavilion(b, 0, 0, 5.99, 'teal');
          continue;
        }
        const z = i * depth * 0.252;
        b.pool(0, z, i % 2 ? 6 : 8.39, min(7.5, depth * 0.103), 12, i ? 1.86 : 4.71);
        for (const s of sides) {
          b.flagpole(s * 11.9, z, 7.3);
          b.tree(s * 14, z - 1.6, 6.44, 'cypress', 0.18);
        }
      }
      break;
    case 'citadel':
      b.pool(0, 0, 3.9, 19, 12, 1.55);
      for (const s of sides) for (let i = -2; i <= 2; i++) {
        b.tree(8.76 * s, i * 9.27, 8.2, 'cypress', 0.21);
        b.lamp(6.7 * s, i * 9.27);
      }
      break;
    case 'pines': case 'plane': case 'spring': case 'trail':
      b.pool(0, 0, r * 0.48, r * 0.34, 4, 0.95);
      if (d === 'plane') b.tree(0, -2.35, 10.77, 'plane', 0.28);
      if (d === 'pines') for (const i of sides) b.tree(i * 2.16, -2.1, 5.44, 'cypress', 0.18);
      if (d === 'spring' || d === 'trail') for (let i = 0; i < 10; i++)
        b.ball('metal', 1.41 * cos(i * 2.4), 0.65 + 0.46 * sin(i), -1.76, 0.63, 0.56, 0.56, 7);
      break;
    default: {
      const radius = r * (d === 'pond' ? 0.57 : 0.39);
      b.pool(0, 0, radius, radius, d === 'shell' ? 17 : 12, min(3.92, r * 0.31));
      if (d === 'vanak' || d === 'garden' || d === 'tulips' || d === 'star' || d === 'pond') {
        for (let j = 0; j < 12; j++) {
          const t = j * tau / 12;
          b.ring('ivory', 0, 0, 0.241, radius * 1.2, radius * 1.2, 0.44, 7, t, tau / 15);
          const rr = r * 0.73;
          b.flowerBed(rr * cos(t), rr * sin(t), r * 0.115, r * 0.073, j % 2 ? 'honey' : 'rose');
        }
      }
      if (d === 'flags') for (let j = 0; j < 8; j++)
        b.flagpole(r * 0.66 * cos(j * tau / 8), r * 0.66 * sin(j * tau / 8), 5.75);
      if (d === 'shell') for (let i = -4; i <= 4; i++)
        b.rod('ivory', [0, 0.63, 0], [i * 0.51, 4 - 0.081 * i * i, -0.64], 0.119, 0.22);
    }
  }
}

function focalPoint(b) {
  const { design: d, a, b: depth } = b.q;
  if (sculpture(b, d)) {
    if (d === 'poet') {
      b.pool(-17, 0, 10, 7.8, 11, 1.73);
      for (const i of sides) b.tree(i * 12, -9, 9.26, 'plane', 0.21);
    }
    if (d === 'parliament') {
      for (const i of sides) {
        b.flagpole(i * 8, 0, 9.52, 2.65);
        b.pool(i * 24, 0, 11, 3.51);
        b.box('bond', i * 10, 0.19, -6.54, 4.7, 6.9, 3.24);
        b.box('ivory', i * 10, 7, -6.54, 5.21, 0.35, 3.59);
      }
      for (let i = -22; i <= 22; i++) b.box('iron', i * 0.34, 0.2, -6.54, 0.072, 4.36, 0.084);
    }
    return;
  }
  switch (d) {
    case 'cafe': case 'market': case 'orchard': case 'fruit': market(b, d); break;
    case 'clock': case 'column': case 'rail': tower(b, d); break;
    case 'niavaran': case 'kiosk':
      pavilion(b, 0, 0, d === 'kiosk' ? 3.44 : 6.75, d === 'kiosk' ? 'cherry' : 'teal');
      if (d === 'kiosk') {
        b.box('glass', 0, 0.19, 0, 4.21, 3.43, 4.21);
        b.solid(0, 0, 2.77);
      } else {
        for (const side of sides) for (let i = 0; i < 7; i++)
          b.tree(side * (9 + i * 4.22), -7, 9.34, 'cypress', 0.18);
      }
      break;
    case 'seven': case 'peaks': case 'terraceGarden':
      for (let j = -3; j <= 3; j++) {
        const x = j * a * 0.18, h = d === 'terraceGarden' ? 0.35 : 7 - abs(j);
        if (d === 'peaks' && j % 2) continue;
        b.rod('carved', [x, 0.19, 0], [x * 1.21, h + 0.18, 0.31], 0.85, d === 'peaks' ? 0 : 0.46, 4);
        if (d === 'terraceGarden') b.tree(x, -1.32, 3.85 + sin(j), 'cypress', 0.23);
        b.solid(x, 0, 0.82);
      }
      break;
    case 'mast': case 'cedars': case 'procession':
      if (d === 'mast') b.flagpole(0, 0, 29, 7.38);
      else for (const i of sides) {
        b.flagpole(i * a * 0.43, 0, 13.9, 3.12);
        for (let j = 0; j < 4; j++) {
          const x = i * (3 + j * a * 0.19);
          if (d === 'cedars') b.tree(x, -4.08, 8.7, 'cypress', 0.18);
          else {
            b.lathe('metal', x, -4, 0, [[0.56, 0], [0.34, 7], [0.91, 9.12]], 8);
            b.disc('goldLight', x, -4, 9.1, 0.92, 0.92, 0.44, 8);
          }
        }
      }
      break;
    case 'metro': case 'junction': case 'taxi': case 'arches': case 'book': {
      const w = min(6.5, a * 0.61);
      for (const i of sides) for (const j of sides) {
        b.box('carved', i * w, 0.17, j * 1.48, 0.33, 3.89, 0.35);
        b.solid(i * w, j * 1.48, 0.38);
      }
      if (d === 'book') {
        for (const i of sides) {
          for (let j = 0; j < 5; j++) beam(b, j ? 'ivory' : 'bronze', [0, 1.4 + j * 0.16, 0],
            [i * 4.85, 2.37 + j * 0.28, 0], 5.6, 0.139);
        }
        b.box('stoneRose', 0, 0.18, 0, 4.96, 1.71, 4.08);
      } else if (d === 'arches') {
        for (const j of sides) arch(b, 'stoneRose', 0, 2, j * 1.48, w - 0.21, 3.91, 0.52, 1.44);
      } else {
        b.box(d === 'taxi' ? 'yellow' : 'teal', 0, 3.86, 0, 2 * w + 1, 0.39, 3.99);
        b.box('clear', 0, 0.21, -1.51, 2 * w, 3.64, 0.078);
        b.bench(0, -1.02, 0);
      }
      break;
    }
    case 'cinema': case 'industry': case 'ribbons':
      b.disc('stoneRose', 0, 0, 0.18, 3.11, 3.11, 0.86);
      for (const i of [-1, 0, 1]) {
        const path = t => [i * 2.03 + 2.44 * cos(t), 3.77 + 2.72 * sin(t), i * 1.16 * sin(t)];
        for (let j = 0; j < 40; j++) {
          const t = j * tau / 40;
          b.rod(d === 'ribbons' ? 'azure' : 'bronze', path(t), path(t + tau / 40), 0.211, 0.21);
          if (j % 8 === 0 && d !== 'ribbons')
            b.rod('cast', [i * 2.03, 3.77, 0], path(t), 0.34, 0.119);
        }
      }
      break;
    case 'torch': case 'tulip': case 'leaves': case 'press':
      b.disc('faience', 0, 0, 0.19, 2.67, 2.67, 1.22, 8);
      for (let j = 0; j < 9; j++) {
        const t = j * tau / 9;
        const k = { torch: 'honey', tulip: 'rose', leaves: 'patina', press: 'ivory' }[d];
        const m = [1.35 * cos(t), 4.44, 1.35 * sin(t)];
        b.rod(k, [0, 1.38, 0], m, 0.18, 0.54);
        b.rod(k, m, [2.26 * cos(t + 0.52), 7.29 + 1.31 * sin(t), 2.26 * sin(t + 0.52)], 0.54, 0.011);
      }
      b.rod('bronze', [0, 1.36, 0], [0, 8.51, 0], 0.39, 0.036);
      break;
    case 'marker': case 'beacon': case 'lantern': case 'urns': case 'chandeliers': {
      const sets = d === 'chandeliers' ? 5 : d === 'urns' ? 7 : d === 'lantern' ? 3 : 1;
      for (let i = 0; i < sets; i++) {
        const x = sets > 1 ? 3.2 * cos(i * tau / sets) : 0;
        const z = sets > 1 ? 3.2 * sin(i * tau / sets) : 0;
        const urn = d === 'urns';
        const h = urn ? 1.57 : d === 'chandeliers' ? 6.5 + 2 * cos(i * 6.8) : 4.37;
        b.lathe(urn ? 'patina' : 'faience', x, z, 0.18,
          [[0.79, 0], [0.58, 0.28], [0.44, h * 0.7], [0.81, h - 0.23], [0.74, h], [0, h]], 10);
        if (urn) b.tree(x, z, 1.3, 'hedge', 1.75);
        else for (let j = 0; j < (d === 'chandeliers' ? 4 : 1); j++)
          b.ball('goldLight', x, h + 0.63 + j * 0.98, z, 0.49, 0.65);
        b.solid(x, z, 0.82);
      }
      break;
    }
    default: waterGarden(b, d);
  }
}

export function plazaGeometry(q) {
  const b = new Plaza(q);
  if (q.design !== 'domes') garden(b);
  focalPoint(b);
  return b;
}

function build(q) {
  const group = new T.Group(), b = plazaGeometry(q);
  const yaw = -Math.atan2(q.s, q.c);
  const rotate = (u, v) => [u * q.c - v * q.s, u * q.s + v * q.c];
  if (q.design !== 'domes') {
    const direction = Math.atan2(q.v / q.b, q.u / q.a);
    const t = direction + (q.u < 0 ? 1 : -1) * 0.62;
    const x = 0.865 * q.a * cos(t), z = 0.865 * q.b * sin(t);
    const [u, v] = rotate(x, z);
    const w = min(3.32, 0.42 * min(q.a, q.b));
    b.rod('iron', [x, 0.17, z], [x, 1.97, z], 0.065);
    plaque(group, u, 1.88, v, w, w / 3.84, q.persian, q.name,
      '#134072', '#fffdf5', yaw + Math.atan2(q.u - x, q.v - z));
  }
  b.finish(group);
  for (const m of group.children) {
    if (!m.position.lengthSq()) m.geometry.rotateY(yaw);
    if ([mats.carved, mats.cast, mats.patina, mats.ivory, mats.bond].includes(m.material)) m.castShadow = true;
  }
  for (const t of group.userData.trees || []) [t[0], t[1]] = rotate(t[0], t[1]);
  groundGroup(group, q.x, q.z, [mats.pavers, mats.grass, mats.porcelain, mats.poolTile,
    mats.shadow, mats.lampPool, mats.teal]);
  group.position.set(q.x, 0, q.z);
  return group;
}

export function citySquares(scene) {
  plazaMaterials();
  const active = new Map();
  const sites = squares.filter(q => q.design !== 'azadi' && q.design !== 'taj');
  return (x, z) => {
    for (const q of sites) {
      const range = Math.hypot(x - q.x, z - q.z) - max(q.a, q.b);
      const group = active.get(q);
      if (!group && range < 412) {
        const model = build(q);
        active.set(q, model);
        scene.add(model);
      } else if (group && range > 535) {
        scene.remove(group);
        for (const m of group.children) {
          m.geometry.dispose();
          if (m.position.lengthSq()) {
            m.material.map.dispose();
            m.material.dispose();
          }
        }
        active.delete(q);
      }
    }
  };
}
