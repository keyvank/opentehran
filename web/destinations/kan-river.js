import { beam } from '../architecture.js';
import { sides } from './kan-workshop.js';

// Kind 11 centreline, in downstream order. Keep the two 3D roads in the
// city's bridges system; their layer-one decks supply the walkable surface.
const bend = [
  [-12539,-9322], [-12561,-9309], [-12563,-9286], [-12552,-9260], [-12528,-9222],
  [-12508,-9200], [-12471,-9172], [-12453,-9147], [-12438,-9120], [-12427,-9075],
  [-12414,-9047], [-12397,-9027], [-12388,-9003], [-12389,-8970], [-12407,-8937],
  [-12419,-8904], [-12422,-8873], [-12418,-8846], [-12402,-8832], [-12378,-8822],
  [-12316,-8810], [-12272,-8796], [-12246,-8786], [-12219,-8768], [-12213,-8752],
  [-12203,-8716], [-12212,-8678], [-12227,-8646], [-12243,-8627], [-12263,-8604],
  [-12278,-8565], [-12273,-8543], [-12263,-8535], [-12240,-8526], [-12206,-8525],
  [-12168,-8507], [-12152,-8481], [-12148,-8445], [-12138,-8413], [-12114,-8388],
  [-12105,-8366], [-12100,-8332], [-12106,-8297], [-12110,-8280], [-12114,-8263],
  [-12140,-8226], [-12164,-8174], [-12199,-8132], [-12233,-8073],
];
const upper = [
  [-12930,-11527], [-12957,-11489], [-12963,-11479], [-12966,-11464],
  [-12970,-11451], [-12958,-11431], [-12950,-11417], [-12946,-11407],
  [-12952,-11387], [-12955,-11378], [-12956,-11375], [-12965,-11364],
  [-12970,-11354], [-12967,-11338], [-12968,-11304],
];

export const stretches = [];
for (const path of [bend, upper]) {
  let distance = 0;
  const normal = (i, j) => {
    const [x, z] = path[i], [u, v] = path[j], d = Math.hypot(u - x, v - z);
    return [(v - z) / d, (x - u) / d];
  };
  const nodes = path.map(([x, z], i) => {
    if (i) distance += Math.hypot(x - path[i - 1][0], z - path[i - 1][1]);
    const [a, b] = normal(Math.max(0, i - 1), Math.max(1, i));
    const [c, d] = normal(Math.min(path.length - 2, i), Math.min(path.length - 1, i + 1));
    const m = 1 + a * c + b * d;
    return { x, z, nx: (a + c) / m, nz: (b + d) / m, distance };
  });
  for (let i = 0; i < nodes.length - 1; i += 6) {
    const section = nodes.slice(i, i + 7);
    const { x, z } = section[Math.floor(section.length / 2)];
    stretches.push({ id: 'bank', x, z, angle: 0, c: 1, s: 0, section, upper: path === upper });
  }
}

export function rock(b, x, z, r, h) {
  const ink = [0x807065, 0x9c8b7b, 0x675e55, 0xb69f87][Math.floor(b.rand() * 4)];
  b.level(x, z);
  b.lathe(ink, x, z, 0, [[r, -h * 0.6 - 0.2], [r * 0.84, h * 0.66],
    [r * 0.52, h], [0, h * 0.96]], 6, 0.59 + b.rand() * 0.64, 0.27);
}

function reeds(b, x, z) {
  b.level(x, z);
  for (let i = 0; i < 10; i++) {
    const u = x + b.rand() * 0.7 - 0.35, v = z + b.rand() * 0.7 - 0.35;
    const y = 0.32 + b.rand() * 0.59;
    b.quad(i % 3 ? 0x739331 : 0xbb9e59, [u, 0.05, v], [u + 0.091, 0.05, v],
      [u + 0.15, y, v + 0.2], [u + 0.13, y, v + 0.2]);
  }
}

function bank(b) {
  const { section, x, z, upper } = b.site;
  for (let i = 1; i < section.length; i++) {
    const a = section[i - 1], c = section[i], length = c.distance - a.distance;
    const strip = (key, left, right, y, repeat) => {
      const p = (n, v) => [n.x - x + n.nx * v, y, n.z - z + n.nz * v];
      b.ground.quad(key, p(a, left), p(c, left), p(c, right), p(a, right),
        length / repeat, key === 'kanStream' ? 1 : Math.abs(left - right) / repeat, a.distance / repeat);
    };
    // Soil and banks sit under the street pavement; the towpath follows
    // the inside and outside of each bend on the same side of the water.
    strip('grass', upper ? -5 : -8, 12, 0.019, 6);
    strip('ground', -4.85, 5.29, 0.022, 3.1);
    strip('kanStream', -3.49, 3.49, 0.068, 7.4);
    strip('walk', 5.96, 8.29, 0.078, 3.5);
    if (!upper) strip('ground', -6.73, -4.97, 0.071, 3.2);
    for (let u = 0.7; u < length; u += 1.77 + b.rand() * 2.43) {
      const t = u / length, s = b.rand() < 0.5 ? 1 : -1;
      const X = a.x + t * (c.x - a.x), Z = a.z + t * (c.z - a.z);
      // Avoid the existing abutments and the road pinching the west bank.
      if (Z > -9021 && Z < -8954 || Z > -8292 && Z < -8221 ||
          Z > -8767 && Z < -8740 || s < 0 && Z > -8865 && Z < -8828) continue;
      const p = d => [X - x + d * (a.nx + t * (c.nx - a.nx)), Z - z + d * (a.nz + t * (c.nz - a.nz))];
      rock(b, ...p(s * (2.79 + b.rand() * 1.35)), 0.27 + b.rand() * 0.61, 0.16 + b.rand() * 0.46);
      if (b.rand() > 0.35) reeds(b, ...p(s * 4.3));
      if (b.rand() < 0.27) {
        const [u, v] = p(s * (10.4 + b.rand() * 3.62));
        if ((!upper || s > 0) && !(s < 0 && Z > -8908 && Z < -8780))
          b.tree(u, v, 7 + b.rand() * 7, b.rand() < 0.12 ? 'cypress' : 'plane');
      }
    }
  }
}

// A through barrel vault keyed to the real endpoints and the layer lift
// used by Overpasses. Only add the masonry below the deck, never a new top.
function vault(b, small) {
  const half = small ? 13.75 : 32.03, span = small ? 10.1 : 16;
  const y0 = b.rise(-half, 0), y1 = b.rise(half, 0);
  const top = u => Math.max(b.rise(u, 0), y0 + (y1 - y0) * (u / (2 * half) + 0.5)) + 5.71;
  const spring = u => 0.4 + b.rise(u, 0);
  const edge = (u, t) => {
    const f = Math.abs(u / span);
    const y = spring(u) + (top(u) - spring(u) - 0.97) * Math.sqrt(Math.max(0, 1 - f ** 1.54));
    return [u, y, t];
  };
  for (let i = 0; i < 36; i++) {
    const u = span * (i / 18 - 1), v = u + span / 18;
    b.quad('bond', edge(u, -3.78), edge(u, 3.78), edge(v, 3.78), edge(v, -3.78), 4, 0.35);
    for (const s of sides) {
      const z = s * 3.78;
      b.quad('bond', edge(u, z), edge(v, z), [v, top(v), z], [u, top(u), z], 0.31, 1.52);
      const lip = (a, t) => {
        const p = edge(a, z + s * 0.061);
        p[0] += t * a / span * 0.68;
        p[1] += t * (0.66 - 0.26 * Math.abs(a / span));
        return p;
      };
      b.quad(i % 2 ? 0xb98154 : 0xd2a477, lip(u, 0), lip(v, 0), lip(v, 1), lip(u, 1));
      beam(b, 0x987049, [u, top(u), z], [v, top(v), z], 0.3, 0.31);
    }
  }
  for (const s of sides) {
    const w = half - span, x = s * (span + half) / 2;
    for (const t of sides) {
      const z = 3.78 * t, u = s * span, v = s * half;
      b.quad('bond', [u, spring(u) - 3, z], [v, spring(v) - 3, z], [v, top(v), z], [u, top(u), z],
        w / 2.6, 3.7);
      b.quad(0x875b3b, [u, spring(u) - 3, z], [u, spring(u) - 3, 0], [u, spring(u), 0], [u, spring(u), z]);
      beam(b, 0x987049, [u, top(u), z], [v, top(v), z], 0.3, 0.31);
      b.lathe(0x967359, x, z, spring(x) - 2, [[1.05, 0], [0.81, 5.71], [0, 6.63]], 6, 1.26);
    }
    b.wall('bond', [s * half, -3.78], [s * half, 3.78], spring(s * half) - 3, 8.39, 3, 3);
    b.tree(x + s * 2, -11, 12);
    if (small) b.tree(x + s * 4.2, 9.5, 9);
  }
  b.sign(0, top(0) - 0.41, 3.97, 3.26, '#603722');
  for (let i = 0; i < 44; i++) {
    const z = 6 + b.rand() * 17;
    const x = (i % 2 ? 1 : -1) * (3.4 + b.rand() * 2.1) + (small ? 0.11 : 0.39) * z;
    if (i % 3) rock(b, x, z, 0.29 + b.rand() * 0.59, 0.17 + b.rand() * 0.42);
    else reeds(b, x, z);
  }
}

function footbridge(b) {
  for (let i = -20; i < 20; i++) {
    const x = i * 0.42;
    const p = (u, z) => [u, b.rise(u, z) + 0.194, z];
    b.quad(i % 3 ? 0xa47444 : 0xc99763, p(x, 1.52), p(x + 0.406, 1.52),
      p(x + 0.406, -1.52), p(x, -1.52));
  }
  for (const s of sides) {
    const z = s * 1.42;
    const p = (u, h) => [u, b.rise(u, z) + h, z];
    for (let i = -5; i <= 5; i++) {
      const x = i * 1.68;
      b.box(0x57351d, x, b.rise(x, z) - 0.18, z, 0.15, 1.55, 0.15);
      if (i === 5) continue;
      const end = x + 1.68;
      for (const h of [0.18, 1.23]) beam(b, 0x764421, p(x, h), p(end, h), 0.16, 0.12);
      for (const t of sides)
        beam(b, 0x94572b, p(x, 0.68 + t * 0.4), p(end, 0.68 - t * 0.4), 0.074, 0.094);
    }
    b.tree(-10, s * 4, 9 + s);
    b.tree(13, s * 5, 12);
  }
  b.board(8.9, -2.94, 2.9, 0.21);
  for (let i = 0; i < 18; i++) {
    const x = i % 2 ? 3.3 : -3.3, z = (i % 3 ? 1 : -1) * (3.2 + i * 0.58);
    rock(b, x, z, 0.56, 0.37);
    reeds(b, x * 1.3, z);
  }
}

export function river(b) {
  if (b.site.id === 'bank') bank(b);
  else if (b.site.id === 'river') footbridge(b);
  else vault(b, b.site.id === 'bridge');
}
