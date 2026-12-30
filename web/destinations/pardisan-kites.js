import * as T from '../vendor/three.module.min.js';
import { height } from '../terrain.js';
import { field, flyers, world } from './pardisan-plan.js';
import { both, iron, oak, cream } from './pardisan-kit.js';

const { cos, sin } = Math;
const colours = ['#fa423e', '#ffbc21', '#078c9b', '#582988', '#ed417d', '#20acd3', '#ff672b'];
// Flight centres in the same east-looking frame as the walk-up. Leave low
// kites in view as well as a few high ones above the ridge.
const flight = [
  [-1, 10.1, -6, 1.48], [10, 7.5, -12, 1.28], [-11, 13.8, -15, 1.74],
  [5, 23.2, -28, 1.95], [21, 17.4, -26, 1.84], [-21, 8, -30, 1.28], [-4, 17, -45, 1.75],
];

function player(b, i) {
  const shirt = colours[(i + 2) % colours.length], hair = '#482d26', skin = '#cf8a5c';
  for (const s of both) {
    const z = s * 0.1;
    b.rod(iron, [s * 0.107, 0.82, 0], [s * 0.16, 0.12, z], 0.091, 0.064, 6);
    b.box(cream, s * 0.16, 0.055, z - 0.053, 0.16, 0.11, 0.25);
    const h = s === 1 ? 1.61 : 1.22;
    b.rod(shirt, [0.18 * s, 1.23, 0], [0.287 * s, h - 0.19, -0.216], 0.08, 0.063, 6);
    b.rod(shirt, [0.287 * s, h - 0.19, -0.216], [s * 0.17, h, -0.39], 0.07, 0.049, 6);
    b.ball(skin, s * 0.17, h, -0.413, 0.057, 0.061, 0.057, 5);
  }
  b.lathe(shirt, 0, 0, 0, [[0.227, 0.69], [0.194, 0.99], [0.23, 1.246], [0.09, 1.33]], 7, 0.69);
  b.rod(skin, [0, 1.28, 0], [0, 1.41, 0], 0.072);
  b.ball(skin, 0, 1.476, 0, 0.13, 0.16, 0.14, 7);
  b.ball(hair, 0, 1.508, 0.045, 0.14, 0.14, 0.135, 7);
  b.lathe(colours[i], 0, 0, 1.53, [[0.16, 0], [0.14, 0.102], [0, 0.15]], 7);
  b.box(colours[i], 0, 1.54, -0.13, 0.21, 0.033, 0.166);
  b.rod(cream, [-0.17, 1.22, -0.41], [0.17, 1.61, -0.413], 0.009, 0.009, 3);
  b.disc('#ff9836', -0.17, -0.431, 1.129, 0.09, 0.09, 0.174, 7);
}

// One dynamic vertex buffer for the whole flock. The tether begins at a
// fixed hand while the spars bank together; only the tails get a phase lag.
function sky(root, hands) {
  const coloursRGB = colours.concat([cream, '#17445b', '#71dcab']).map(c => new T.Color(c));
  const coords = [], rgb = [], indices = [], rigs = [];
  function vertex(i, x, y, z, t = 0, fixed = false) {
    const c = coloursRGB[i];
    coords.push([x, y, z, t, fixed]);
    rgb.push(c.r, c.g, c.b);
    return coords.length - 1;
  }
  function face(i, a, b, c) {
    indices.push(vertex(i, ...a), vertex(i, ...b), vertex(i, ...c));
  }
  flight.forEach(([x, y, z, size], i) => {
    const first = coords.length;
    const top = [0, 1.12, -0.14], hub = [0, 0.16, 0.3], delta = i % 3 === 1;
    for (const s of both) {
      const tip = [s * (delta ? 1.57 : 1), delta ? -0.69 : 0.16, 0];
      const edge = [tip[0] * 0.6, 0.46 * top[1] + 0.54 * tip[1], -0.07];
      const base = [0, delta ? -0.31 : -1.32, 0.17];
      const mid = [tip[0] * 0.5, (tip[1] + base[1]) / 2, 0.13];
      face(s > 0 ? i : (i + 1) % 7, top, hub, edge);
      face(7, edge, hub, tip);
      face(s > 0 ? (i + 1) % 7 : i, tip, hub, mid);
      face((i + 2) % 7, mid, hub, base);
      if (s < 0 && !delta) continue;
      const p = (t, dx) => [(delta ? tip[0] : 0) + dx, (delta ? -0.67 : -1.29) - t * 0.36, -0.33 * t, t];
      for (let j = 0; j < 11; j++) {
        const index = (i + (j >> 1)) % 7, w = delta ? 0.056 : 0.04;
        const a = p(j, -w), b = p(j, w), c = p(j + 1, w), d = p(j + 1, -w);
        face(index, a, b, c); face(index, a, c, d);
        if (!delta && j % 2) for (const k of both)
          face(index, p(j, 0), p(j - 0.36, k * 0.26), p(j + 0.36, k * 0.26));
      }
    }
    for (const s of both) {
      const [u, h, v] = hands[i];
      vertex(8, u + s * 0.014, h, v, 0, true);
      vertex(8, s * 0.012, 0.16, 0.3);
    }
    const n = coords.length;
    indices.push(n - 4, n - 2, n - 1, n - 4, n - 1, n - 3);
    rigs.push({ first, end: n, x, y, z, size });
  });
  const g = new T.BufferGeometry();
  const pos = new T.BufferAttribute(new Float32Array(coords.length * 3), 3).setUsage(T.DynamicDrawUsage);
  g.setAttribute('position', pos);
  g.setAttribute('color', new T.Float32BufferAttribute(rgb, 3));
  g.setIndex(indices);
  g.boundingSphere = new T.Sphere(new T.Vector3(0, 11, -18), 50);
  const silk = new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true });
  const kites = new T.Mesh(g, silk);
  kites.position.set(field[0], height(...field), field[1]);
  kites.rotation.y = field[2];
  root.add(kites);
  return (time, light) => {
    silk.color.setScalar(light === 'night' ? 0.41 : light === 'sunset' ? 0.83 : 1);
    for (let i = 0; i < rigs.length; i++) {
      const { first, end, x, y, z, size } = rigs[i];
      const t = time * (0.75 + i * 0.039) + i * 3.9, a = sin(t) * 0.25;
      const bx = x + sin(t * 0.76) * 1.69, by = y + sin(t * 1.23) * 0.72;
      const bz = z + 0.63 * cos(t * 1.23), c = cos(a) * size, s = sin(a) * size;
      for (let j = first; j < end; j++) {
        const [u, h, v, lag, fixed] = coords[j];
        if (fixed) pos.setXYZ(j, u, h, v);
        else {
          const sway = lag ? 0.088 * lag * sin(t * 4.7 - lag * 0.59) : 0;
          pos.setXYZ(j, bx + u * c - h * s + sway, by + h * c + u * s + 0.25 * sway, bz + v * size);
        }
      }
    }
    pos.needsUpdate = true;
  };
}

export function meadow(sector, root) {
  const hands = [];
  flyers.forEach(([u, v], i) => {
    const frame = [...world(field, u, v), field[2]], s = [0.76, 1.05, 0.91, 1, 0.79, 1.04, 0.89][i];
    sector.add(frame, b => {
      b.floor('shadow', 0, 0, 1.47, 1.02, 0.139);
      b.at(0, 0, 0, 0, () => player(b, i), s);
    }, true);
    hands.push([u + 0.17 * s, height(...frame) - height(...field) + 1.61 * s, v - 0.413 * s]);
  });
  sector.add(field, b => {
    b.board('kites', -6, 8.7, 3.14);
    for (const s of both) {
      b.lantern(s * 10, 12.3);
      b.patch(s * 8.5, 12.5, 1.44, 37, '#f0802c');
      for (let j = 0; j < 13; j++)
        b.tree(s * (31 + j % 3 * 5), 27 - 6 * j, 4 + j % 4, j % 2 ? 'plane' : 'cypress');
    }
    // Spare sails standing in a low rack, lines still on their reels.
    b.box(oak, 7.5, 0.34, 10.2, 3.4, 0.09, 0.92);
    for (const s of both) b.box(iron, 7.5 + s * 1.46, 0, 10.2, 0.082, 1.45, 0.12);
    b.box(iron, 7.5, 1.32, 10.2, 2.98, 0.09, 0.11);
    for (let i = 0; i < 3; i++) {
      const x = 6.43 + i * 1.07;
      for (const s of both) b.quad(colours[i * 2 + (s > 0 ? 1 : 0)],
        [x, 0.43, 10.35], [x + 0.52 * s, 1.28, 10.31], [x, 1.84, 10.35], [x, 1.28, 10.43]);
      b.disc(cream, x - 0.28, 10.53, 0.43, 0.094, 0.094, 0.21, 6);
    }
    b.road([-33, 18], [36, 18], 3.55, 0.069, 'walk');
  });
  return sky(root, hands);
}
