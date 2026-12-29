import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { polygon } from '../scenery.js';
import { halls } from './mehrabad-plan.js';
import { Kit, palette } from './mehrabad-kit.js';
import { passengers } from './mehrabad-passengers.js';
import { fleet, flybys, parked } from './mehrabad-air.js';

const cream = 0xf0e6cf, stone = 0xcbbfa6, sand = 0xd4c59f, steel = 0xb9c7ce;
const ink = 0x1d3248, glass = 0x244458, teal = 0x09636a, gold = 0xe7a735, red = 0xa73035;
const sides = [-1, 1], woodTone = 0x693e35;

function hanging(b, key, x, y, z, width, back, high = width / 4) {
  const top = b.frame.roof;
  for (const s of sides) b.box(ink, x + s * width * 0.39, y, z, 0.043, top - y, 0.055);
  b.slab(ink, x, y - high / 2 - 0.05, z, width + 0.11, high + 0.1, 0.28);
  b.sign(key, x, y, z - 0.155, width, high);
  if (back) b.sign(back, x, y, z + 0.155, width, high, Math.PI);
}

function frontage(b, a, end, style) {
  const h = b.frame, roof = h.roof, curved = style === 'curve';
  const dx = end[0] - a[0], dz = end[1] - a[1], length = Math.hypot(dx, dz);
  const n = Math.max(1, Math.round(length / (style === 'front' ? 2.6 : 3.6)));
  const at = (u, r = 0) => [a[0] + dx * u + dz / length * r, a[1] + dz * u - dx / length * r];
  const front = style === 'front' || curved;
  const band = (paint, y, height, r = 0) => b.wall(paint, at(0, r), at(1, r), y, height);
  if (curved) {
    // Paired recessed glass and a projecting, vertically jointed cornice.
    const p = (t, r, y) => [at(t, r)[0], y, at(t, r)[1]];
    b.quad(steel, p(0, 0, roof - 2), p(1, 0, roof - 2), p(1, 1.65, roof - 2), p(0, 1.65, roof - 2));
    band(cream, roof - 2, 2.2, 1.65);
    band('warm', roof - 2.05, 0.1, 1.67);
    band(steel, 4.8, 1.35, 0.18);
  }
  for (let i = 0; i < n; i++) {
    const l = at(i / n), r = at((i + 1) / n);
    const window = style === 'window' || front;
    b.wall(h.id === 1 ? stone : steel, l, r, -0.08, 0.58);
    if (window) {
      b.wall('glass', l, r, 0.5, (front ? 4.8 : roof - 0.5) - 0.5);
      if (front) b.wall(glass, l, r, 4.8, roof - 4.8);
    } else {
      b.wall(i % 5 === 0 ? stone : cream, l, r, 0.5, roof - 0.5);
    }
    b.box(front ? steel : ink, l[0], 0, l[1], 0.125, roof, 0.145);
    if (front && h.id === 1 && i % 2 === 0)
      b.box(cream, l[0], 4.9, l[1] - 0.2, 0.22, roof - 4.9, 0.49);
  }
  if (front) {
    band(steel, 4.75, 0.14, 0.024);
    band(steel, 7.83, 0.116, 0.04);
    band(steel, 7.62, 0.065, 0.04);
    band(cream, roof - 0.75, 0.78, 0.06);
  } else if (style === 'window') {
    band(steel, 4.83, 0.12, 0.05);
    band(ink, roof - 0.54, 0.6);
  } else {
    for (const r of [-0.08, 0.08]) {
      band(glass, 4.7, 2.62, r);
      band(steel, 5.3, 0.09, r * 1.1);
      band(h.id === 6 ? teal : stone, 2.64, 0.37, r);
    }
  }
}

// This angle of the roof is shared with the long, glazed wing of T1.
function envelope(b) {
  const h = b.frame, { outline, roof, half: r } = h;
  polygon(b, 'tile', outline, 0.118, 3.4);
  b.level = true;
  const cap = outline.map(([x, z]) => [x, roof, z]);
  for (const [i, j, k] of T.ShapeUtils.triangulateShape(outline.map(p => new T.Vector2(...p)), []))
    b.quad(cream, cap[i], cap[j], cap[k], cap[k]);
  for (const wall of h.walls) frontage(b, ...wall);
  if (h === halls[0]) b.wall(stone, [r, 18], [r, 26], 5.2, roof - 5.2);
  // Open double-leaf doorway, recessed aluminium rails and a lit lintel.
  for (const s of sides) {
    b.box(steel, 3 * s, 0, 0, 0.18, 4.9, 0.39);
    b.box(steel, 5.7 * s, 0, -0.15, 0.096, 3.4, 0.14);
    b.box(h.id === 6 ? teal : gold, s * 4.35, 1.19, -0.12, 2.65, 0.14, 0.064);
    b.box(ink, s * 3.11, 0.98, -0.17, 0.057, 0.73, 0.07);
  }
  b.box(glass, 0, 4.12, 0, 6, roof - 4.12, 0.16);
  b.slab(steel, 0, 3.32, 0, 6.27, 0.89, 0.54);
  b.sign(h.id === 6 ? 'arrivals' : 'dep', 0, 3.76, -0.29, 4.8, 0.82);
  b.sign('exit', 0, 3.76, 0.29, 4.8, 0.82, Math.PI);
  b.box('white', 0, 3.21, 0, 5.94, 0.07, 0.32);
  b.floor('lampPool', 0, -0.6, 12, 11, 0.182);
}

function portico(b, depth, width, color) {
  b.slab(color, 0, 4.83, -depth / 2 + 0.3, width, 0.95, depth + 0.6);
  b.slab(steel, 0, 5.76, -depth / 2 + 0.3, width + 0.6, 0.16, depth + 1.1);
  b.box('warm', 0, 4.86, -depth - 0.036, width - 0.6, 0.08, 0.07);
  for (let x = -width / 2 + 3; x < width / 2; x += 6)
    b.floor('white', x, -depth / 2, 0.23, depth * 0.7, 4.81);
}

function historic(b) {
  portico(b, 7.7, 96, cream);
  for (const s of sides) {
    // Stepped flanks and the wide cream parapet above the ribbon windows.
    b.box(stone, s * 38, 4.8, -0.7, 20, 7.98, 1.3);
    for (let i = 0; i < 4; i++)
      b.box(cream, s * (26.4 + i * 0.85), 5, -0.8, 0.85, 10.77 - i * 0.86, 1.63);
    b.slab(cream, s * 15, 4.98, -7.75, 18, 1.94, 0.37);
    b.sign(1, s * 15, 5.96, -7.96, 11.6, 1.86);
    for (let i = 0; i < 3; i++)
      b.box(steel, s * (29 + 4.25 * i), 8.19, -1.42, 3.62, 2.7, 0.2);
  }
  b.box(sand, 0, 11.29, -0.73, 53.1, 4.34, 1.44);
  b.sign('airport', 0, 13.41, -1.47, 21.8, 4.01);
  // An original wing-and-orbit medallion flanks the bilingual name.
  for (const s of sides) {
    const x = s * 16;
    const at = (i, r) => [x + r * Math.cos(i * Math.PI / 12), 13.44 + r * Math.sin(i * Math.PI / 12), -1.48];
    for (let j = 0; j < 24; j++)
      b.quad(ink, at(j, 1.55), at(j + 1, 1.55), at(j + 1, 1.69), at(j, 1.69));
    for (const q of [-1, 1]) b.quad(ink, [x, 13.44, -1.5], [x, 13.44 + q * 0.86, -1.5],
      [x + q * 3.2, 14 - q * 1.72, -1.5], [x + q * 1.04, 13.45 - q * 0.77, -1.5]);
  }
  b.sign('historic', -33, 8.47, -1.56, 9.5, 2.42);
  b.sign('to2', 33, 8.47, -1.56, 9.5, 2.42);
  b.sign('to2', 47.96, 6.31, 22, 7.6, 1.83, -Math.PI / 2);
  b.sign('to1', 48.04, 6.31, 22, 7.6, 1.83, Math.PI / 2);
}

function rotunda(b) {
  portico(b, 5.8, 72, steel);
  b.box(cream, 0, 8.46, -0.61, 72.2, 3.48, 1.2);
  b.sign('airport', 14, 10.12, -1.238, 20, 3.13);
  b.sign(2, -15, 10.12, -1.238, 12, 3.13);
  b.sign('tehran', 0, 5.39, -5.84, 6.4, 0.78);
  // Y-braces under the rolled return around the food court.
  const arcs = b.frame.walls.filter(w => w[2] === 'curve');
  for (let j = 3; j < arcs.length; j += 6) {
    const [[a, c], [d, f]] = arcs[j];
    const l = Math.hypot(d - a, f - c), dx = (d - a) / l, dz = (f - c) / l;
    const x = a + 1.09 * dz, z = c - 1.09 * dx;
    b.box(cream, x, 0, z, 0.29, 8.76, 0.29);
    for (const s of sides) beam(b, cream, [x, 8.45, z], [x + s * dx * 1.35, 10, z + s * dz * 1.35], 0.23);
  }
  b.box(steel, -74, 11.75, 63, 24, 0.58, 61);
  for (const z of [30, 51, 72]) {
    b.floor('white', -68, z, 39, 0.28, 11.39);
    b.floor('lampPool', -68, z, 31, 17, 0.179);
  }
}

function departures(b) {
  // Ribbed barrel lights and folded canopy mark the east departures hall.
  portico(b, 7, 102, ink);
  for (const x of [-34, 0, 34]) {
    const arc = (i, z, r = 0) => [x - (17 + r) * Math.cos(i * Math.PI / 18),
      10.88 + (x ? 3.2 : 6.6) * Math.sin(i * Math.PI / 18) + r, z];
    for (let i = 0; i < 18; i++) {
      b.quad(glass, arc(i, 0), arc(i + 1, 0), [arc(i + 1, 0)[0], 10.85, 0], [arc(i, 0)[0], 10.85, 0]);
      b.quad(i % 3 ? steel : ink, arc(i, -1.67), arc(i + 1, -1.67), arc(i + 1, 93), arc(i, 93));
      b.quad(cream, arc(i, -1.67), arc(i + 1, -1.67), arc(i + 1, -1.67, 0.43), arc(i, -1.67, 0.43));
      b.quad('ice', arc(i, -1.71), arc(i + 1, -1.71), arc(i + 1, -1.71, 0.11), arc(i, -1.71, 0.11));
    }
    b.slab(ink, x, 6.04, -0.34, 26, 4.64, 0.66);
    b.sign(x ? 'airport' : 4, x, 8.28, -0.71, x ? 21 : 18, 4.32);
  }
  b.sign('dep', 0, 5.33, -7.05, 6, 0.82);
}

function arrivals(b) {
  portico(b, 6.9, 38.6, teal);
  for (let j = -2; j <= 2; j++) {
    const x = j * 7.6;
    for (const s of sides) {
      const a = [x, 10.5, -2.35], p = [x + s * 3.8, 12.57, -2.35];
      b.quad(steel, a, p, [p[0], p[1], 72], [x, a[1], 72]);
      beam(b, 'warm', a, p, 0.13, 0.13);
    }
  }
  b.box(teal, 0, 6.14, -0.74, 37.85, 4.26, 1.47);
  b.sign(6, 0, 8.29, -1.49, 12, 3.76);
  for (const s of sides) b.sign('arrivals', s * 12.52, 8.16, -1.49, 11.38, 2.92);
  b.sign('welcome', 0, 5.36, -6.94, 7, 0.8);
}

function coffeeArcade(b) {
  const h = b.frame;
  b.floor('tile', 0, 5.5, 16, 11, 0.122, 3);
  b.floor('walk', 17, -2.83, 98, 5.8, 0.11, 4);
  b.level = true;
  for (const [a, p, style] of h.walls) {
    b.wall(style === 'front' ? 'glass' : cream, a, p, 0, 4.38);
    b.box(steel, a[0], 0, a[1], 0.2, 4.38, 0.2);
  }
  // Parking deck, open side slots, guardrails and bank kiosks.
  for (const p of h.props) {
    if (p.type !== 'parking') continue;
    b.box(cream, p.x, 0, p.z, p.w, 4.66, p.d);
    if (p.detail) {
      b.box(glass, p.x, 0.26, -0.14, p.w - 1, 3.42, 0.29);
      for (let j = 0; j < p.w - 1; j += 3)
        b.box(steel, p.x - p.w / 2 + j + 0.43, 0, -0.4, 0.16, 4.2, 0.25);
      b.sign(p.detail, p.x, 3.14, -0.51, 7, 1.42);
    }
  }
  b.slab(woodTone, 0, 3.53, -1, 16, 1.13, 2.3);
  b.sign('mita', 0, 4.1, -2.18, 6, 1.09);
  for (const s of sides) b.floor('warm', s * 3, 4, 1.1, 8.5, 4.54);
  b.box(glass, 17, 4.62, 15, 98, 10.74, 30);
  for (let j = 0; j < 4; j++) {
    const y = 4.61 + j * 3.48;
    b.box(stone, 17, y, 15, 98.45, 1.57, 30.72);
    b.box(cream, 17, y + 1.37, -0.4, 98.33, 0.24, 0.3);
    if (j < 3) b.box('warm', 17, y + 3.25, -0.02, 97, 0.07, 0.08);
  }
  for (let u = -31; u < 66; u += 6) b.box(cream, u, 4.4, -0.44, 0.51, 11.86, 0.52);
  b.sign('parking', 15, 11.19, -0.82, 16, 3.2);
  b.floor('lampPool', 0, 1, 15, 10, 0.16);
  b.level = false;
}

function interior(b) {
  const h = b.frame, { roof, half: r, depth: d } = h;
  const n = Math.floor(d / 10);
  b.level = true;
  for (let j = 0; j < n; j++) {
    const z = 5 + j * 10;
    b.slab(steel, 0, roof - 0.79, z, 2 * r, 0.62, 0.48);
    for (const s of sides) {
      b.floor(j % 3 ? 'white' : 'warm', s * r * 0.49, z, r - 2, 0.26, roof - 0.818);
      b.floor('lampPool', s * r * 0.43, z, r * 1.6, 16, 0.176);
    }
  }
  hanging(b, h.id === 6 ? 'meet' : 'check', 0, 4.35, 11.34, 6.83, 'metro');
  hanging(b, h.id === 6 ? 'bags' : 'gate', 0, 4.41, h.id === 6 ? 26 : 34, 7.6, 'exit');
  for (const s of sides) {
    const x = s * (h.id === 6 ? 9 : 18);
    hanging(b, h.id === 6 ? 'inbound' : 'flights', x, 5.73, 18.5, 7.5, 'tehran', 3.66);
  }
  b.level = false;
  // Polished terrazzo inlays and a brass border lead all the way to the glass.
  for (const s of sides) for (let j = 0; j < d; j += 4) {
    const size = Math.min(4, d - j);
    b.floor(teal, s * 3.94, j + size / 2, 0.31, size, 0.15);
    b.floor(gold, s * 3.63, j + size / 2, 0.068, size, 0.15);
  }
}

function garden(b, x, z, w, d) {
  b.box(cream, x, 0.14, z, w, 0.55, d);
  b.box(0x45653a, x, 0.69, z, w - 0.41, 0.076, d - 0.53);
  for (let i = 0; i < 26; i++) {
    const u = x + 1.45 * Math.sin(i * 4), v = z - d * 0.45 + i * 0.9 * d / 26;
    b.box(i % 3 ? 0xb73541 : gold, u, 0.78, v, 0.19, 0.13, 0.18);
  }
  for (const s of sides) beam(b, stone, [x + s * w * 0.49, 1.35, z + d / 2],
    [x + s * w * 0.49, 0.64, z - d / 2], 0.16, 0.22);
}

function plant(b, x, z) {
  b.lathe(stone, x, z, 0.1, [[0.43, 0], [0.64, 0.73], [0.62, 0.82], [0.04, 0.85]], 10);
  for (let j = 0; j < 10; j++) {
    const u = Math.sin(j * 2.4), v = Math.cos(j * 2.4);
    const y = 1.84 + Math.sin(j) * 0.43;
    b.quad(j % 2 ? 0x55823e : 0x205d43, [x, 0.96, z],
      [x + u * 0.45 - v * 0.18, y, z + v * 0.45 + u * 0.18],
      [x + u, y + 0.12, z + v], [x + u * 0.45 + v * 0.18, y, z + v * 0.45 - u * 0.18]);
  }
}

function court(b) {
  const h = b.frame, taxi = h.id === 1 ? -34.2 : h.id === 2 ? -6.5 : h.id === 4 ? -21 : -13;
  const apron = { 1: 37, 2: 8, 4: 52, 6: 21 }[h.id];
  const width = h.id === 4 ? 72 : h.id === 6 ? 39 : h.half * 2;
  // Supplemental paving only up to the edge of the road packet.
  if (h.id === 4) {
    b.floor('walk', 0, -5, h.half * 2, 10, 0.101, 4);
    b.floor('walk', 0, -33.8, width, 34, 0.101, 4);
    b.road([0, -51], [16, -93], 4.65, 0.096, 'walk');
  } else {
    b.floor('walk', 0, -apron / 2, width, apron, 0.101, 4);
  }
  if (h.id !== 2) {
    const lane = h.id === 6 ? 30 : width - 2;
    b.floor('street', h.id === 6 ? 11 : 0, taxi, lane, 4.89, 0.108, 6);
    const curb = taxi + (h.id === 4 ? -2.52 : 2.52);
    const left = h.id === 6 ? -2 : -width / 2 + 1;
    for (let j = 0; j < lane / 1.5 - 1; j++) {
      const x = left + j * 1.5;
      if (Math.abs(x) > 4)
        b.box(j % 2 ? cream : red, x, 0.09, curb, 1.49, 0.134, 0.31);
    }
    for (let j = -3; j < 4; j++) b.floor(cream, j * 0.89, taxi, 0.43, 4.62, 0.14);
  }
  // Match the centre and width of the existing kerbside lanes.
  for (const z of h.id === 2 ? [-11.6, -19.8, -28] : h.id === 4 ? [-13.6] : [])
    for (let j = -3; j < 4; j++) b.floor(cream, j * 0.86, z, 0.42, 4.52, 0.078);
}

function wayfinder(b, x, z, next) {
  const heading = Math.atan2(next[0] - x, z - next[1]);
  const dx = Math.sin(heading), dz = -Math.cos(heading);
  b.box(ink, x, 0, z, 0.4, 3.9, 0.4);
  b.box('warm', x, 0.67, z, 0.41, 0.1, 0.41);
  b.box(gold, x, 3.93, z, 0.45, 0.16, 0.45);
  for (const sign of sides) {
    const key = sign < 0 ? 'metro' : b.frame.id;
    b.sign(key, x + sign * dx * 0.3, 3, z + sign * dz * 0.3, 4, 1, heading + (sign < 0 ? Math.PI : 0));
    const q = (a, c) => [x + a * dx - sign * c * dz, 0.155, z + a * dz + sign * c * dx];
    for (const v of [1.2, 1.8])
      b.quad(gold, q(v, 0), q(v - 0.34, 0.45), q(v - 0.12, 0.45), q(v + 0.22, 0));
  }
  b.floor('lampPool', x, z, 5.5, 5.5, 0.172);
}

function fixtures(b, parent, reuse) {
  const h = b.frame;
  for (const p of h.props) {
    const { type, x, z, w, d, detail } = p;
    switch (type) {
      case 'metro': wayfinder(b, x, z, detail); break;
      case 'taxiSign':
        b.box(ink, x, 0, z, 0.105, 3.32, 0.105);
        b.box(gold, x, 2.63, z, 3.12, 0.82, 0.13);
        b.sign('taxi', x, 3.05, z - 0.08, 3, 0.76);
        b.sign('taxi', x, 3.05, z + 0.08, 3, 0.76, Math.PI);
        break;
      case 'bed': garden(b, x, z, w, d); break;
      case 'palm': plant(b, x, z); break;
      case 'column': case 'pier': {
        const pier = type === 'pier';
        b.level = true;
        b.box(h.id === 1 ? cream : steel, x, 0, z, w, pier ? 4.85 : h.roof, d);
        b.box(ink, x, 0.12, z, w + 0.08, 0.34, d + 0.08);
        b.box(pier ? 'warm' : teal, x, 2.65, z, w + 0.023, 0.14, d + 0.023);
        if (h.id === 4 && pier) for (const s of sides)
          beam(b, cream, [x, 3.12, z], [x + s * 2.4, 4.83, z], 0.25, 0.23);
        b.floor('shadow', x, z, 3.15, 3, 0.167);
        b.level = false;
        break;
      }
      case 'bollard':
        b.box(steel, x, 0.12, z, w, 0.89, d);
        b.box('warm', x, 0.91, z, w + 0.013, 0.047, d + 0.013);
        break;
      case 'lamp':
        b.box(ink, x, 0, z, 0.17, 7.84, 0.17);
        for (const s of sides) {
          beam(b, ink, [x, 7.23, z], [x + s * 1.38, 8, z], 0.09, 0.16);
          b.slab('white', x + s * 1.4, 7.9, z, 0.89, 0.087, 0.45);
        }
        b.floor('lampPool', x, z, 22, 22, 0.174);
        break;
      case 'aircraft': parked(b, parent, reuse(detail), p); break;
    }
  }
}

function make(h, scene, materials, reuse) {
  const parent = new T.Group(), b = new Kit(h);
  parent.name = h.id ? `Mehrabad T${h.id}` : 'Mehrabad · Mita arcade';
  if (h.id) {
    envelope(b);
    ({ 1: historic, 2: rotunda, 4: departures, 6: arrivals })[h.id](b);
    interior(b);
    court(b);
    fixtures(b, parent, reuse);
  } else coffeeArcade(b);
  const belt = passengers(b, parent, materials);
  b.add(parent, materials);
  scene.add(parent);
  return { parent, belt };
}

export function build({ scene }) {
  const active = new Map();
  let materials, reuse, sky, animateAircraft;
  return (x, z, time) => {
    let visible = false, moving = false;
    for (const h of halls) {
      let site = active.get(h);
      const near = Math.hypot(h.x - x, h.z - z) < (h.id ? 442 : 310);
      if (site) site.parent.visible = near;
      if (!near) continue;
      visible = true;
      if (!materials) {
        materials = palette();
        reuse = fleet(materials);
        sky = new T.Group();
        sky.name = 'Mehrabad · Airliners';
        animateAircraft = flybys(sky, reuse);
        scene.add(sky);
      }
      if (!site) {
        site = make(h, scene, materials, reuse);
        active.set(h, site);
      }
      if (site.belt) {
        site.belt(time);
        moving = true;
      }
    }
    if (sky) sky.visible = visible;
    if (!visible) return false;
    const night = scene.userData.sky === 'night', sunset = scene.userData.sky === 'sunset';
    materials.paint.emissive.setHex(night ? 0x191714 : sunset ? 0x100b06 : 0);
    materials.tile.emissive.setHex(night ? 0x4e4540 : sunset ? 0x23170e : 0);
    return animateAircraft(x, z, time) || moving;
  };
}
