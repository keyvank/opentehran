import * as T from './vendor/three.module.min.js';
import { Batch, mats } from './scenery.js';
import { groundGroup } from './terrain.js';
import { paving } from './district.js';
import { beam, plaque } from './architecture.js';
import { pedestrians } from './pedestrians.js';
import { streetFleet } from './traffic.js';
import { nearTarasht, toStreet } from './tarasht-plan.js';
import { sharifTower } from './sharif.js';
import { updateBlocks } from './tarasht-blocks.js';
import { tarashtGardens, campusGates } from './tarasht-gardens.js';

const pi = Math.PI;
const pavingMaterials = () => [
  mats.roadway,
  mats.sidewalk,
  mats.wear,
  mats.grass,
  mats.pavers,
  mats.lampPool,
  mats.ruts,
  mats.walk,
  mats.shadow,
  mats.street,
  mats.turf,
];

export function lamp(b, x, z, dx, dz) {
  b.box('metal', x, 0.04, z, 0.156, 8.34, 0.156);
  b.box('iron', x, 0.04, z, 0.29, 0.88, 0.29);
  for (const s of [-1, 1]) {
    const u = x + 2.55 * s * dx,
      v = z + 2.55 * s * dz;
    beam(b, 'metal', [x, 8.32, z], [u, 8.95, v], 0.128);
    b.box('metal', u, 8.92, v, 0.38 + 0.53 * Math.abs(dx), 0.13, 0.38 + 0.53 * Math.abs(dz));
    b.box('light', u, 8.9, v, 0.28 + 0.52 * Math.abs(dx), 0.042, 0.28 + 0.52 * Math.abs(dz));
    b.floor('lampPool', u, v, 17, 17, 0.169);
  }
}

export function roads(parent, data) {
  const surfaces = new T.Group();
  parent.add(surfaces);
  paving(surfaces, data.road, 0.072, mats.roadway, 6.6);
  paving(surfaces, data.walk, 0.152, mats.sidewalk, 3.8);
  const paint = new Batch();
  for (const [path, width, lanes] of data.paths) {
    let d = 0;
    for (let i = 1; i < path.length; i++) {
      const [x, z] = path[i - 1],
        [u, v] = path[i],
        l = Math.hypot(u - x, v - z);
      if (l < 0.05) continue;
      const c = (u - x) / l,
        s = (v - z) / l;
      const p = (a, r, y) => [x + c * a - s * r, y, z + s * a + c * r];
      const stripe = (mat, a, t, r, w, y) =>
        paint.quad(mat, p(a, r + w, y), p(t, r + w, y), p(t, r - w, y), p(a, r - w, y));
      for (let j = 0; j < lanes; j++) {
        const off = width * (j / lanes - 0.5);
        stripe('ruts', 0, l, off + width / lanes / 2, width / lanes / 2, 0.077);
        if (j)
          for (let k = -(d % 8); k < l; k += 8) {
            const a = Math.max(0, k),
              t = Math.min(l, k + 3.16);
            if (t > a) stripe('wear', a, t, off, 0.064, 0.085);
          }
      }
      d += l;
    }
  }
  paint.finish(surfaces);
  groundGroup(surfaces, 0, 0, pavingMaterials());
  const cells = new Map();
  for (const loop of data.kerbs) {
    let d = 0;
    for (let i = 1; i < loop.length; i++) {
      const [x, z] = loop[i - 1],
        [u, v] = loop[i],
        l = Math.hypot(u - x, v - z);
      if (l < 0.015) continue;
      const c = (u - x) / l,
        s = (v - z) / l;
      const p = (a, r, y) => [x + c * a - s * r, y, z + s * a + c * r];
      for (let a = 0; a < l;) {
        const t = Math.min(l, a + 1.52 - (d % 1.52) + 0.0001);
        const q = Math.floor((x + c * a) / 180),
          r = Math.floor((z + s * a) / 180),
          key = q + ':' + r;
        if (!cells.has(key)) cells.set(key, { x: 180 * q + 90, z: 180 * r + 90, b: new Batch() });
        const b = cells.get(key).b,
          color = Math.floor(d / 1.52) % 2 ? 'curbo' : 'curb';
        b.quad(color, p(a, -0.135, 0.206), p(t, -0.135, 0.206), p(t, 0.135, 0.206), p(a, 0.135, 0.206));
        for (const y of [-0.135, 0.135])
          b.quad(color, p(a, y, 0.065), p(t, y, 0.065), p(t, y, 0.206), p(a, y, 0.206));
        d += t - a;
        a = t;
      }
    }
  }
  for (const cell of cells.values()) {
    cell.group = new T.Group();
    cell.b.finish(cell.group);
    delete cell.b;
    groundGroup(cell.group, 0, 0, []);
    parent.add(cell.group);
  }
  return (x, z) => {
    for (const c of cells.values()) c.group.visible = Math.hypot(x - c.x, z - c.z) < 294;
  };
}

export function sign(parent, b, x, z, fa, en, yaw) {
  b.box('metal', x, 0.12, z, 0.086, 3.04, 0.086);
  const dx = 1.41 * Math.cos(yaw),
    dz = -1.41 * Math.sin(yaw);
  beam(b, 'steel', [x - dx, 2.88, z - dz], [x + dx, 2.88, z + dz], 0.097, 0.74);
  for (const a of [yaw, yaw + pi])
    plaque(
      parent,
      x + 0.056 * Math.sin(a),
      2.88,
      z + 0.056 * Math.cos(a),
      2.75,
      0.675,
      fa,
      en,
      '#164c88',
      '#ffffff',
      a,
    );
}
function salehi(parent, b, lanes) {
  // The turning loop at x=-4753 interrupts the clipped hedge. Keep both
  // carriageways open, with gaps at crossings and under the lamp brackets.
  for (const [from, to] of [
    [-4930, -4817],
    [-4803, -4761],
    [-4751, -4732],
    [-4698, -4614],
  ]) {
    const middle = (x) => -756.14 - Math.max(0, x + 4716) * 0.021;
    const a = middle(from),
      t = middle(to);
    b.road([from, a], [to, t], 1.27, 0.214, 'grass');
    beam(b, 'bed', [from, 0.38, a], [to, 0.38, t], 0.88, 0.41);
    for (let x = from + 0.63; x < to; x += 1.34)
      b.tree(x, middle(x), 1.22 + 0.12 * Math.sin(x), 'hedge', 0.31);
    for (let x = from + 4.3; x < to; x += 32) lamp(b, x, middle(x), 0, 1);
  }
  for (const z of [-750.46, -761.83]) {
    for (let i = 0; i < 9; i++) b.floor('wear', -4809.45, z - 4.05 + i * 1.011, 3.53, 0.47, 0.091, 1.19);
    b.floor('wear', z > -756 ? -4812.23 : -4806.86, z, 0.29, 9, 0.094, 1.4);
  }
  for (let i = 0; i < 8; i++) {
    b.floor('wear', -4726.45 + i * 1.047, -700, 0.52, 3.92, 0.097, 1.25);
    b.floor('wear', -4711.83 + i * 1.047, -700, 0.52, 3.92, 0.097, 1.25);
  }
  for (let i = 0; i < 16; i++) {
    const z = -730 + i * 8.01,
      x = -4715.49 - (z + 730) * 0.04;
    b.tree(x, z, i % 3 === 0 ? 6.6 : 4.89, i % 3 ? 'cypress' : 'plane', 0.164);
    if (i % 4 === 0) lamp(b, x, z + 4, 1, 0);
    for (let n = 0; n < 4; n++) b.tree(x + 0.74, z - 2 + n * 1.66, 1.07, 'hedge', 0.21);
  }
  b.road([-4715.34, -736], [-4720.56, -605], 3.24, 0.185, 'grass');
  for (const [x, z, dx, dz, n] of [
    [-4925, -743, 11, -0.032, 10],
    [-4927, -770, 12, 0.043, 9],
    [-4693, -744, 11, -0.2, 9],
    [-4692, -770.46, 12, -0.38, 8],
    [-5230, -742, 12, -0.04, 21],
    [-5195, -773, 13, 0.104, 19],
    [-4700, -701, -0.51, 11, 9],
    [-4730, -690, -0.37, 11, 9],
    [-4817, -731, -0.23, 9, 5],
    [-4819, -703, -12, 0.87, 6],
  ]) {
    for (let i = 0; i < n; i++) {
      const u = x + dx * i,
        v = z + dz * i;
      b.tree(u, v, 5.86 + 1.62 * Math.sin(x * i), i % 4 ? 'plane' : 'cedar', 0.15);
    }
  }
  sign(parent, b, -4760, -743.12, 'بلوار شهید حمید صالحی', 'Salehi Blvd.', pi);
  sign(parent, b, -4730.1, -713.18, 'بلوار شهید جواد اکبری', 'Akbari Blvd.', pi / 2);
  sign(parent, b, -4816.36, -737.34, 'کوچه آزاده', 'Azadeh Alley', 0);
  sign(parent, b, -4942.8, -742.19, 'شهدای طرشت', 'Shohaday Tarasht', pi);
  // Apartments facing north Salehi: paved apron, retaining wall and a
  // strip of individual clipped round crowns along the street.
  b.floor('pavers', -4741, -779.17, 86, 20.54, 0.119, 3.11);
  for (const x of [-4779, -4762, -4727, -4716, -4704]) {
    b.tree(x, -770.7, 4.56, 'plane', 0.171);
    b.floor('bed', x, -770.7, 1.61, 1.63, 0.179);
  }
  for (let i = 0; i < 18; i++) b.floor('wear', -4755 + i * 2.88, -784.4, 0.091, 5.42, 0.132, 1.5);
  lanes.push(
    [-4780, -768.84, -4700, -768.69, 0.16],
    [-4897, -743.72, -4821, -744.2, 0.155],
    [-5135, -743.98, -5172, -744.92, 0.16],
    [-4698, -742, -4644, -743, 0.16],
    [-4729, -713, -4732, -646, 0.162],
    [-4815.36, -732, -4816, -703, 0.161],
    [-4817, -694, -4863, -689.5, 0.127],
  );
}

// Lotfali Khani and its narrow connections to Salehi. Keep the two sides
// of the curved street separate so the gutters follow the bend.
function lanesOfTarasht(root, b, lanes) {
  // Bridge the last few metres of the clipped Azadi paving at z=-690.
  b.road([-5157.7, -694.94], [-5146.94, -688.71], 6.82, 0.137, 'roadway');
  const path = [
    [-5220.87, -730.25],
    [-5201.03, -721.54],
    [-5185.64, -712.84],
    [-5163.53, -698.31],
    [-5146.94, -688.71],
    [-5136.03, -683.16],
    [-5117.2, -676.41],
    [-5108.53, -674.32],
    [-4996.8, -661.84],
  ];
  let pole;
  for (let i = 1; i < path.length; i++) {
    const [x, z] = path[i - 1],
      [u, v] = path[i],
      l = Math.hypot(u - x, v - z);
    const c = (u - x) / l,
      s = (v - z) / l;
    const p = (d, r, y) => [x + d * c - s * r, y, z + d * s + r * c];
    for (const side of [-1, 1]) {
      const xy = (d, r) => {
        const [a, , t] = p(d, r * side, 0);
        return [a, t];
      };
      const strip = (key, a, t, r, w, y) =>
        b.quad(
          key,
          p(a, (r - w) * side, y),
          p(t, (r - w) * side, y),
          p(t, (r + w) * side, y),
          p(a, (r + w) * side, y),
          (t - a) / 2,
          w,
        );
      strip('sidewalk', -0.24, l + 0.24, 5.51, 1.77, 0.165);
      strip('iron', 0.28, l - 0.28, 3.55, 0.18, 0.122);
      strip('curb', 0.13, l - 0.13, 3.81, 0.074, 0.2);
      strip('curb', 0.13, l - 0.13, 3.31, 0.074, 0.2);
      if (i % 2 === 0 || l > 24) lanes.push([...xy(1.43, 5.82), ...xy(l - 1.42, 5.82), 0.167]);
      for (let d = 3; d < l - 2; d += 8.7) {
        const [a, t] = xy(d, 4.49);
        b.tree(a, t, 5.72 + 1.84 * Math.sin(a), d > 20 && i % 2 ? 'cypress' : 'plane', 0.166);
        b.floor('bed', a, t, 1.21, 1.21, 0.183);
        strip('iron', d - 0.48, d + 0.48, 3.55, 0.238, 0.204);
        for (let j = 0; j < 10; j++)
          strip('metal', d - 0.458 + j * 0.096, d - 0.411 + j * 0.096, 3.55, 0.228, 0.214);
      }
    }
    if (i === 2 || i === 5 || i === 7) continue;
    for (let d = l > 40 ? 12 : 4; d < l; d += 24) {
      const [a, , t] = p(d, -4.78, 0);
      b.box('curb', a, 0.04, t, 0.22, 7.23, 0.22);
      b.box('metal', a, 6.68, t, 1.48, 0.093, 0.122);
      b.box('iron', a, 0.36, t, 0.26, 0.7, 0.25);
      b.box('steel', a, 2.1, t, 0.49, 0.59, 0.32);
      beam(b, 'metal', [a, 5.65, t], [a - s * 2, 6.08, t + c * 2], 0.062);
      b.box('light', a - s * 2, 6.04, t + c * 2, 0.53, 0.06, 0.36);
      b.floor('lampPool', a - s * 2, t + c * 2, 10, 10, 0.185);
      if (pole)
        for (let k = -1; k <= 1; k++) {
          const point = (j) => [
            pole[0] + ((a - pole[0]) * j) / 9 + k * 0.51,
            6.85 - (k ? 0.53 : 0.91) * Math.sin((j * pi) / 9),
            pole[1] + ((t - pole[1]) * j) / 9,
          ];
          for (let j = 0; j < 9; j++) beam(b, 'iron', point(j), point(j + 1), 0.027);
        }
      pole = [a, t];
    }
  }
  sign(root, b, -5144.34, -692.69, 'خیابان لطفعلی خانی', 'Lotfali Khani St.', -0.93);
  b.floor('pavers', -5134, -716.28, 37, 22, 0.114, 3.24);
  b.floor('pavers', -5100, -714.72, 33.96, 32, 0.115, 3.24);
  b.floor('roadway', -5120, -717.44, 68, 6.51, 0.121, 5.8);
  for (let j = 0; j < 9; j++) {
    const x = -5147.23 + 7.13 * j;
    b.tree(x, -722.49, 6.2 + Math.cos(j * 2.35) * 1.49, 'plane', 0.185);
    b.box('curb', x, 0.105, -722.49, 1.64, 0.27, 1.64);
    b.floor('bed', x, -722.49, 1.42, 1.42, 0.393);
    for (const s of [-1, 1]) {
      b.box('curb', x + s * 1.33, 0.102, -721.13, 0.27, 0.68, 0.27);
      b.box('metal', x + s * 1.33, 0.675, -721.13, 0.292, 0.061, 0.292);
    }
  }
  for (let j = 0; j < 6; j++) {
    const x = -5149 + j * 9.68,
      z = -714.19;
    lanes.push([x, z + (j % 2) * 0.68, x + 12, z + 0.18, 0.135]);
  }
  // Fenced planting and narrow path on the back of the storefront row.
  for (let j = 0; j < 5; j++) {
    const x = -5135 + j * 7.9,
      z = -710.35 + j * 2.57;
    b.tree(x, z, 5.1, 'plane', 0.21);
    b.box('curb', x, 0.154, z, 1.45, 0.16, 1.45);
    for (const d of [-2.7, -1.47, 1.48, 2.7]) b.tree(x + d, z + d * 0.33, 1.18, 'hedge', 0.15);
  }
  for (let j = 0; j < 2; j++) {
    const x = -5104 + j * 9.46;
    for (let i = 0; i < 34; i++) b.box('metal', x + i * 0.178, 0.174, -707, 0.034, 1.48, 0.034);
    for (const y of [0.34, 1.47]) b.box('steel', x + 2.94, y, -707, 6.05, 0.062, 0.059);
  }
}

function forecourt(b, lanes) {
  const p = (u, v, h) => {
    const [x, z] = toStreet(u, v);
    return [x, h, z];
  };
  const slab = (key, x, t, z, v, y, scale) =>
    b.quad(key, p(x, v, y), p(t, v, y), p(t, z, y), p(x, z, y), (t - x) / scale, (v - z) / scale);
  slab('walk', -23.56, 23.41, -6.47, 1.7, 0.178, 2.92);
  slab('pavers', 22.2, 31.9, -1.7, 36.16, 0.172, 3.2);
  slab('walk', -22.61, 31.91, 34.41, 40.31, 0.154, 3.3);
  slab('roadway', -22.61, 31.91, 40.3, 52, 0.077, 6.1);
  slab('roadway', 31.89, 52.24, 10.38, 52, 0.074, 6.1);
  for (let i = 0; i < 19; i++) slab('wear', -21 + i * 2.84, -20.909 + i * 2.84, 46.84, 52, 0.103, 1.54);
  for (let i = 0; i < 13; i++) slab('wear', 32, 37.33, 12 + i * 2.83, 12.095 + i * 2.83, 0.106, 1.4);
  for (const s of [-1, 1]) {
    const from = s * 7.42,
      to = s * 21.22;
    for (const u of [from, to]) beam(b, 'curb', p(u, -3.12, 0.346), p(u, -1.52, 0.346), 0.21, 0.36);
    for (const z of [-3.12, -1.52]) beam(b, 'curb', p(from, z, 0.346), p(to, z, 0.346), 0.21, 0.36);
    slab('grass', from, to, -3.1, -1.52, 0.497, 2.38);
    for (let i = 0; i < 11; i++)
      b.tree(...toStreet(s * (7.98 + i * 1.25), -2.27), 1.15 + 0.18 * Math.cos(2.4 * i), 'hedge', 0.51);
    for (const u of [10.33, 18.64])
      b.tree(...toStreet(s * u, -2.36), 4.09 + 0.59 * Math.sin(u * s), 'plane', 0.47);
    for (const u of [3.41, 5.61, 17.92, 20.08]) {
      const [x, z] = toStreet(u * s, -5.95);
      b.box('iron', x, 0.16, z, 0.157, 0.77, 0.157);
      b.box('steel', x, 0.77, z, 0.17, 0.078, 0.17);
    }
    for (const u of [7.6, 14.4, 19.5]) {
      const [x, z] = toStreet(s * u, -6.24);
      b.box('iron', x, 0.163, z, 1.03, 0.026, 0.41);
      for (let i = 0; i < 11; i++) b.box('metal', x - 0.46 + i * 0.092, 0.19, z, 0.026, 0.015, 0.392);
    }
    slab('shadow', s * 3.59, s * 23.42, -5.03, 4.39, 0.191, 19.6);
  }
  // Tree-shaded wedge bounded by the turning lane into Akbari.
  b.quad(
    'grass',
    [-4759, 0.165, -739],
    [-4745, 0.165, -734],
    [-4732, 0.165, -721],
    [-4759, 0.165, -722],
    4,
    5,
  );
  for (let j = 0; j < 8; j++) {
    const x = -4756 + j * 3.23,
      z = -735.55 + j * 1.66;
    b.tree(x, z, 3.84 + (j % 3) * 1.12, j % 3 === 0 ? 'plane' : 'cypress', 0.17);
    for (let i = 0; i < 2; i++) b.tree(x - 1 + i * 1.38, z + 1.28, 1.61, 'hedge', 0.13);
  }
  for (const x of [-4756, -4752, -4748, -4744, -4740, -4736]) {
    b.tree(x, -717.81, 5.1, 'plane', 0.2);
    b.tree(x, -682.41, 3.94, 'cedar', 0.1);
  }
  for (let i = 0; i < 5; i++) {
    const a = toStreet(-22 + i * 1.33, -4.18),
      t = toStreet(21 - i * 2.6, -4.18 - (i % 3) * 0.51);
    lanes.push([...a, ...t, 0.182]);
  }
  lanes.push(
    [...toStreet(0.7, -5.49), ...toStreet(0.7, 1.84), 0.179],
    [...toStreet(2.24, 1.41), 0, 0, 0.184, -1.23],
    [...toStreet(-2.39, 1.76), 0, 0, 0.184, 0.9],
  );
}

export function parking() {
  const spaces = [];
  const types = ['pride', '405', '206', 'samand', 'pride', '206', 'zamyad'];
  const park = (i, x, z, yaw, taxi = false) =>
    spaces.push([types[i % types.length], x, z, yaw, taxi, i % 3 ? undefined : 0xf4f3ec, 0.083]);
  for (const [i, x] of [-4819, -4803, -4796, -4790, -4776, -4770, -4764, -4676, -4663, -4656].entries())
    park(i, x, -746.97 - Math.max(x + 4707, 0) * 0.021, -pi / 2, i === 8);
  for (const i of [0, 1, 2, 4, 5, 8, 10, 11, 13, 16]) park(i, -4753.56 + i * 2.88, -784.31, pi);
  for (const i of [0, 2, 3, 4, 6, 9, 11, 15, 16])
    park(i + 2, ...toStreet(-19.64 + i * 2.84, 49.34), 0.01);
  for (const i of [1, 2, 4, 7, 9, 11]) park(i, ...toStreet(34.85, 13.43 + i * 2.83), -pi / 2);
  for (const [i, x] of [-5220, -5191, -5183, -5156, -5134, -5126, -5102, -5078, -5021].entries())
    park(i, x, -747.84 + 0.006 * (x + 5176), -pi / 2, i === 5);
  for (const [i, x] of [-5148, -5131, -5124, -5114, -5093].entries())
    park(i, x, -719.18, -pi / 2, i === 1);
  for (const [i, x, z, yaw] of [
    [4, -5171.76, -706.04, -2.15],
    [3, -5134.17, -680.07, -1.915],
    [6, -5092, -670.22, -1.682],
    [2, -5074, -668.2, -1.682],
  ])
    park(i, x, z, yaw);
  return spaces;
}
function streams(ways) {
  const line = (...chains) =>
    new T.CatmullRomCurve3(
      chains
        .flat()
        .filter(([x, z], i, a) => !i || Math.hypot(a[i - 1][0] - x, a[i - 1][1] - z) > 0.1)
        .map(([x, z]) => new T.Vector3(x, 0, z)),
    );
  const east = line(ways[4292765], ways[892671625], ways[177769878]);
  const west = line(ways[4316282], ways[4316764], ways[892671626]);
  const south = line(
    ways[4292765],
    ways[892671625].slice(0, 3),
    ways[182328358],
    ways[465869543].slice(2, 12),
  );
  const north = line(ways[4316765].slice(-6), ways[1421531700].slice(0, -1));
  return [
    [east, 34, 0, 10.2],
    [east, 27, -3.02, 12.6],
    [west, 31, 0, 11.8],
    [west, 22, 2.99, 9.3],
    [south, 10, 2.81, 7.86],
    [north, 11, 0.16, 9.81],
  ];
}

export function tarasht(game) {
  let root, tower, vehicles, people, kerbs;
  const { scene, streets } = game;
  return (x, z, t) => {
    for (const tile of streets.tiles.values()) updateBlocks(tile, x, z, scene.userData.sky);
    const active = nearTarasht(x, z) && !!streets.tarashtData;
    if (root) root.visible = active;
    if (!active) return false;
    if (!root) {
      root = new T.Group();
      root.name = 'Tarasht · طرشت';
      scene.add(root);
      const data = streets.tarashtData,
        lanes = [],
        b = new Batch();
      salehi(root, b, lanes);
      lanesOfTarasht(root, b, lanes);
      forecourt(b, lanes);
      tarashtGardens(root, b, data.sites, lanes);
      b.finish(root);
      groundGroup(root, 0, 0, pavingMaterials());
      campusGates(root, data.sites);
      kerbs = roads(root, data);
      tower = sharifTower(root, data.sites.tower);
      vehicles = streetFleet(
        root,
        streets.district.pool,
        game.software,
        [0, 0],
        parking(),
        streams(data.ways),
      );
      streets.tarashtParking = vehicles.blocked;
      pedestrians(root, [], lanes, [0, 0]).then((update) => {
        people = update;
        game.dirty = true;
      });
    }
    tower(x, z, scene.userData.sky);
    kerbs(x, z);
    vehicles.update(x, z, t, game.drive);
    people?.(x, z, t);
    return true;
  };
}
