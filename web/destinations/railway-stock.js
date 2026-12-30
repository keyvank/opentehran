import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { RailBatch } from './railway-finishes.js';
import { world, tracks, trains, shuttle } from './railway-plan.js';

// Rigid bodies in metres: x along the track, +x toward the cab. The axle
// centres, not the midpoint of the carriage, set the pitch on the city DEM.
const sides = [-1, 1], rubber = '#181e24', steel = '#9eabb0', glass = '#173342';
const red = '#bf362b', white = '#f6f1dc', railHeight = 0.173;
const liveries = [
  ['#13437a', '#f4edcc', '#dcac52'],
  ['#eee7d7', '#336d6a', '#e19a4e'],
  ['#d7e1e2', '#534463', '#b5655d'],
];

function truck(b, x) {
  b.box('#29343a', x, 0.39, 0, 3.85, 0.4, 1.97);
  for (const sign of sides) {
    const z = sign * 1.08;
    b.box('#3d474e', x, 0.42, z, 3.93, 0.26, 0.21);
    for (const u of [x - 1.22, x + 1.22]) {
      const p = (t, r) => [u + r * Math.cos(t), 0.44 + r * Math.sin(t), sign * 0.84];
      for (let j = 0; j < 10; j++) {
        const t = j * Math.PI / 5, a = t + Math.PI / 5;
        b.quad(rubber, p(t, 0.44), p(a, 0.44), p(a, 0), p(t, 0));
      }
      b.box('#545b60', u, 0.27, sign * 1.18, 0.52, 0.35, 0.18);
      b.box(steel, u, 0.36, sign * 1.28, 0.2, 0.15, 0.04);
    }
  }
}

function underframe(b, length, wheelbase) {
  for (const sign of sides) truck(b, wheelbase * sign);
  b.box(rubber, 0, 0.85, 0, length - 0.35, 0.24, 2.71);
  b.box('#31404a', 0, 0.28, 0, wheelbase * 2 - 7, 0.68, 2.34);
  for (const s of sides) {
    b.box('#616769', s * (wheelbase - 2.95), 0.49, 0, 1.58, 0.43, 2.41);
    b.box(rubber, s * (length / 2 - 0.45), 0.73, 0, 0.88, 0.25, 0.31);
  }
}

function vault(b, lo, hi, y) {
  const p = (x, i) => [x, y + 0.39 * Math.sin(i * Math.PI / 6), 1.47 * Math.cos(i * Math.PI / 6)];
  for (let i = 0; i < 6; i++) {
    b.quad(steel, p(lo, i), p(hi, i), p(hi, i + 1), p(lo, i + 1));
    for (const x of [lo, hi])
      b.quad('#899699', p(x, i), p(x, i + 1), [x, y, 0], [x, y, 0]);
  }
  for (let x = lo + 3; x < hi - 1; x += 3)
    b.box('#657583', x, y + 0.31, 0, 0.74, 0.19, 0.91);
}

function door(b, x, s, color) {
  b.box(rubber, x, 1, s * 1.47, 1.07, 2.43, 0.035);
  b.box(color, x, 1.055, s * 1.49, 0.96, 2.31, 0.018);
  b.box(steel, x, 2.15, s * 1.51, 0.62, 1, 0.02);
  b.box(glass, x, 2.2, s * 1.52, 0.53, 0.91, 0.02);
  for (const d of sides)
    b.box('#dbe3e4', x + d * 0.57, 1.02, s * 1.55, 0.04, 1.28, 0.05);
  for (let i = 0; i < 3; i++)
    b.box(steel, x, 0.44 + i * 0.22, s * 1.43, 1, 0.055, 0.29);
}

function coach(b, scheme, city) {
  const [body, skirt, trim] = liveries[scheme];
  underframe(b, 24, 8.3);
  b.box(body, 0, 1, 0, 23.38, 2.62, 2.94);
  vault(b, -11.69, 11.69, 3.62);
  for (const s of sides) {
    b.box(rubber, s * 11.84, 1, 0, 0.3, 2.5, 1.68);
    for (const x of [11.77, 11.91]) b.box('#3a434c', s * x, 1, 0, 0.05, 2.57, 1.78);
    const z = (s * 1.475);
    for (const [y, h, color] of [
      [1.01, 0.24, skirt], [1.43, 0.62, skirt], [2.05, 0.057, trim], [3.41, 0.08, trim],
    ]) b.wall(color, [-11.68, z], [11.68, z], y, h);
    for (let i = 0; i < 10; i++) {
      const x = (i - 4.5) * 1.85;
      b.wall(steel, [x - 0.745, z], [x + 0.745, z], 2.15, 1.15);
      b.label('window' + ((i + scheme) % 4), x, 2.725, s * 1.49, 1.39, 1.06, 0, s);
    }
    for (const x of [-10.48, 10.48]) door(b, x, s, body);
    b.label(city, s * 7.3, 1.74, s * 1.49, 0.95, 0.52, 0, s);
    b.label('rail', -s * 3.52, 1.74, s * 1.49, 0.82, 0.52, 0, s);
  }
}

// A raked, chamfered six-sided nose. Each band has its own projection,
// half-width, knuckle and slope so the glazing sits in the cab shell.
function nose(b, start, end, paint, stripe, commuter) {
  const rings = [
    [0.87, -0.46, 1.27, rubber], [1.1, -0.26, 1.43, '#414955'],
    [1.63, -0.03, 1.46, paint], [1.79, 0, 1.46, stripe],
    [2.25, -0.05, 1.46, paint], [2.38, -0.1, 1.46, rubber],
    [3.46, -0.57, 1.42, glass], [3.67, -0.67, 1.38, rubber],
    [3.89, -0.88, 1.18, paint], [4, -1.02, 0.85, steel],
  ];
  const point = ([y, dx, w], i) => [
    i === 2 ? start : end + dx - (i === 1 ? 0.36 : 0), y, w - (i === 0 ? 0.39 : 0),
  ];
  for (const s of sides) {
    for (let j = 1; j < rings.length; j++) {
      const a = rings[j - 1], h = rings[j];
      const p = (q, i) => {
        const [x, y, z] = point(q, i);
        return [x, y, s * z];
      };
      if (s > 0) {
        const front = (q, sign) => [end + q[1], q[0], sign * (q[2] - 0.39)];
        b.quad(h[3], front(a, 1), front(a, -1), front(h, -1), front(h, 1));
      }
      for (const i of [0, 1]) b.quad(h[3], p(a, i), p(a, i + 1), p(h, i + 1), p(h, i));
    }
    beam(b, rubber, [end - 0.07, 2.38, s * 1.07], [end - 0.54, 3.46, s * 1.03], 0.1);
    beam(b, rubber, [end - 0.13, 2.56, s * 0.91], [end - 0.31, 2.98, s * 0.31], 0.032);
    b.box('#232630', end - 0.035, 1.22, s * 0.86, 0.14, 0.31, 0.51);
    for (const offset of [-0.11, 0.11])
      b.box('light', end + 0.04, 1.29, s * 0.86 + offset, 0.04, 0.15, 0.15);
    b.box(rubber, end - 0.21, 0.79, s * 0.9, 0.56, 0.15, 0.23);
    b.box('#495057', end + 0.075, 0.69, s * 0.9, 0.08, 0.31, 0.43);
    b.box(steel, start + 0.51, 3.95, s * 0.39, 0.54, 0.18, 0.16);
    b.box('#151e28', start + 0.8, 3.93, s * 0.39, 0.06, 0.22, 0.22);
  }
  beam(b, '#11171d', [end - 0.06, 2.34, 0], [end - 0.53, 3.49, 0], 0.085);
  b.box(steel, (start + end - 1.02) / 2, 3.83, 0, end - start - 1.02, 0.17, 1.68);
  b.box(rubber, end - 0.14, 0.46, 0, 0.13, 0.28, 2.47);
  b.box('#42403e', end, 0.66, 0, 0.34, 0.32, 0.33);
  b.box(paint, end - 0.68, 3.62, 0, 0.19, 0.33, 1.09);
  b.box('light', end - 0.57, 3.68, 0, 0.09, 0.17, 0.54);
  b.label(commuter ? 'Qom' : 'cab', end + 0.011, 2.01, 0, 0.68, 0.39, 1, 0);
}

function diesel(b) {
  underframe(b, 20, 6.05);
  b.box('#ebe5d6', 0, 1, 0, 14.6, 2.65, 2.92);
  vault(b, -7.3, 7.3, 3.65);
  for (const s of sides) {
    b.wall(red, [-7.3, s * 1.467], [7.3, s * 1.467], 1, 0.63);
    b.wall(red, [-7.3, s * 1.467], [7.3, s * 1.467], 3.38, 0.27);
    for (const x of [-6.48, 6.48]) {
      door(b, x, s, red);
      const u = x * 0.76;
      b.quad(red, [u - 0.66, 1.63, s * 1.47], [u, 1.63, s * 1.47],
        [u + 1.1, 3.38, s * 1.47], [u + 0.44, 3.38, s * 1.47]);
    }
    b.label('rail', 0, 2.51, s * 1.48, 1.42, 0.96, 0, s);
    for (const x of [-2.57, 2.57]) {
      b.box('#283344', x, 2.02, s * 1.47, 2.61, 1.17, 0.04);
      for (let i = 0; i < 9; i++)
        b.wall('#7e8582', [x - 1.29, s * 1.5], [x + 1.29, s * 1.5], 2.06 + i * 0.13, 0.037);
    }
  }
  nose(b, 7.3, 9.79, red, white, false);
  // The second cab is the same tooling, rotated about the locomotive centre.
  const tail = new RailBatch();
  nose(tail, 7.3, 9.79, red, white, false);
  for (const [key, { pos, uv, idx, tint }] of Object.entries(tail.parts)) {
    const out = b.parts[key], base = out.pos.length / 3;
    for (let i = 0; i < pos.length; i += 3) out.pos.push(-pos[i], pos[i + 1], -pos[i + 2]);
    out.idx.push(...idx.map(i => i + base));
    out.uv.push(...uv);
    if (tint) out.tint.push(...tint);
  }
}

function railcar(b, cab) {
  const a = -10.8, d = cab ? 8.1 : 10.8;
  underframe(b, 22, 7.35);
  b.box(white, (a + d) / 2, 1, 0, d - a, 2.61, 2.92);
  vault(b, a, d, 3.61);
  if (cab) nose(b, d, 10.8, '#eb6828', white, true);
  for (const s of sides) {
    const z = s * 1.467;
    if (s < 0 || !cab) b.box(rubber, s * 10.9, 1, 0, 0.2, 2.59, 1.71);
    b.wall(glass, [a, z], [d, z], 2, 1.41);
    b.wall('#ed6e25', [a, z], [d, z], 1, 0.48);
    b.wall('#ef9927', [a, z], [d, z], 1.57, 0.16);
    for (let i = 0; i < (cab ? 8 : 9); i++)
      b.label('window' + (i % 4), a + 3.1 + i * 1.94, 2.69, s * 1.48, 1.58, 1.1, 0, s);
    for (const x of [a + 1.15, d - 1.05]) door(b, x, s, '#f39a27');
    b.label('Qom', 0, 1.75, s * 1.49, 0.76, 0.43, 0, s);
  }
}

function pose(matrix, u, v, direction, span) {
  const west = height(...world(u - span, v)), east = height(...world(u + span, v));
  matrix.makeRotationZ(Math.atan((east - west) / (span * 2)));
  if (direction < 0) matrix.scale(new T.Vector3(-1, 1, -1));
  matrix.setPosition(u, (west + east) / 2 + railHeight, v);
}

// Per-type instancing keeps the number of draws independent of train length.
function stock(root, materials, name, draw, count, moving = false) {
  const b = new RailBatch(), meshes = [], matrix = new T.Matrix4();
  draw(b);
  b.pieces(materials, (g, m) => {
    const part = new T.InstancedMesh(g, m, count);
    part.name = name;
    part.receiveShadow = true;
    part.frustumCulled = !moving;
    meshes.push(part);
    root.add(part);
  });
  return (i, u, v, direction, span) => {
    pose(matrix, u, v, direction, span);
    for (const m of meshes) {
      m.setMatrixAt(i, matrix);
      if (moving) m.instanceMatrix.needsUpdate = true;
    }
  };
}

export function rollingStock(root, materials) {
  const loco = stock(root, materials, 'Tehran · diesel', diesel, trains.length);
  for (const [i, [track, end, n, east, name, scheme]] of trains.entries()) {
    const v = tracks[track], dir = east ? 1 : -1;
    const u = end - 10 - (east ? 0 : n * 24);
    loco(i, u, v, dir, 6.05);
    const car = stock(root, materials, 'Tehran – ' + name, b => coach(b, scheme, name), n);
    for (let j = 0; j < n; j++) car(j, u - dir * (22 + j * 24), v, dir, 8.3);
  }
  const cab = stock(root, materials, 'Qom · cab', b => railcar(b, true), 2, true);
  const trailer = stock(root, materials, 'Qom · trailer', b => railcar(b, false), 2, true);
  const { east, west, track, length } = shuttle;
  return time => {
    // Both cabs stay on their rails throughout the turnback; no respawning.
    const phase = (time * 0.001 + 14) % 86;
    const p = Math.min(1, (phase % 43) / 32);
    const t = (1 - Math.cos(p * Math.PI)) / 2;
    const head = west + (east - west) * (phase < 43 ? t : 1 - t);
    const v = tracks[track];
    cab(0, head - 11, v, 1, 7.35);
    cab(1, head - length + 11, v, -1, 7.35);
    trailer(0, head - 33, v, 1, 7.35);
    trailer(1, head - 55, v, 1, 7.35);
    return p < 1;
  };
}
