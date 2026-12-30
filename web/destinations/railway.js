import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { cars, model, shadowGeometry } from '../cars.js';
import { pedestrians } from '../pedestrians.js';
import { height } from '../terrain.js';
import { finishes, RailBatch } from './railway-finishes.js';
import { rollingStock } from './railway-stock.js';
import {
  origin, angle, world, local, tracks, trains, islands, crossing, bays,
  beds, lamps, benches, carts, taxiBays,
} from './railway-plan.js';

const sides = [-1, 1], floor = 0.21, ochre = '#dfaa35', dark = '#27343a', steel = '#b7bdc1';
const stone = '#e2d4b8', enamel = '#174662', cream = '#fff3d4';

function trackBed(g, v, lo, hi) {
  const u = (lo + hi) / 2, length = hi - lo;
  g.quad('sleepers', [lo, 0.081, v + 2], [hi, 0.081, v + 2],
    [hi, 0.081, v - 2], [lo, 0.081, v - 2], length / 5.2);
  for (const s of sides) {
    const z = v + 0.7175 * s;
    g.box('earth', u, 0.08, z, length, 0.067, 0.067);
    g.box('steel', u, 0.146, z, length, 0.027, 0.082);
  }
}

function platforms(g) {
  for (const [i, v] of tracks.entries())
    trackBed(g, v, -301, i === 9 ? 63 : i > 5 ? 119 : i === 3 ? 103 : 145);
  // Two short west sidings passing the baggage platform.
  trackBed(g, -7.08, -286, -158);
  trackBed(g, -2.05, -286, -158);
  for (const [t, end, n] of trains) {
    const length = n * 24 + 20;
    for (let i = 0; i < 4; i++)
      g.floor('shadow', end - length * (i + 0.5) / 4, tracks[t], length * 0.41, 5.1, 0.097);
  }
  for (const [v, w, a, end] of islands) {
    const u = (a + end) / 2, length = end - a;
    g.floor('porcelain', u, v, length, 2 * w, floor, 2.45);
    for (const sign of sides) {
      g.box('steel', u, 0.04, v + sign * (w - 0.085), length, 0.174, 0.17);
      g.floor('yellow', u, v + sign * (w - 0.57), length, 0.16, floor + 0.011);
      g.floor('slate', u, v + sign * (w - 0.73), length, 0.047, floor + 0.01);
    }
  }
  // A continuous pedestrian route at the east end, beyond all stopping marks.
  g.floor('walk', crossing, 43.6, 4.45, 85.2, floor + 0.018, 2.6);
  for (const s of sides)
    g.floor('yellow', crossing + s * 2.1, 43.6, 0.15, 85.2, floor + 0.027);
  for (const v of tracks.slice(0, -1))
    for (const s of sides) g.floor('slate', crossing, v + 0.7175 * s, 4.44, 0.1, floor + 0.028);
}

function caseBag(b, x, z, y, color, w = 0.61, h = 0.59) {
  b.box(color, x, y, z, w, h, 0.36);
  for (const sign of sides) {
    b.box('#c39057', x + sign * w * 0.31, y - 0.007, z, 0.046, h + 0.016, 0.38);
    b.box(dark, x + sign * 0.095, y + h, z, 0.036, 0.081, 0.039);
  }
  b.box(dark, x, y + h + 0.065, z, 0.22, 0.03, 0.039);
}

function trolley(b, u, v) {
  for (const s of sides) {
    for (const d of sides)
      b.box('#232730', u + s * 0.76, floor, v + d * 0.41, 0.31, 0.29, 0.14);
    b.box(ochre, u - 1.01, 0.54, v + s * 0.46, 0.068, 0.86, 0.068);
  }
  b.box('#55463a', u, 0.46, v, 2.18, 0.14, 1.09);
  b.box(ochre, u - 1.01, 1.36, v, 0.07, 0.07, 0.97);
  for (const d of sides) {
    caseBag(b, u - 0.53, v + d * 0.25, 0.6, '#803c2e', 0.8, 0.48);
    caseBag(b, u + 0.44, v + d * 0.25, 0.6, d > 0 ? enamel : '#526157', 0.83, 0.64);
  }
  caseBag(b, u - 0.54, v, 1.15, '#ad683a', 0.73, 0.36);
  b.floor('shadow', u, v, 3.9, 2.2, floor + 0.012);
}

function islandBench(b, x, v) {
  for (const s of sides) {
    b.box(dark, x + 0.82 * s, floor, v, 0.087, 0.54, 0.51);
    b.box('#98512c', x, 0.65, v + s * 0.14, 2.16, 0.078, 0.25);
  }
  b.box('#ad6638', x, 0.72, v, 2.08, 0.36, 0.061);
}

function hanging(b, id, u, v, y, width, h) {
  b.box(dark, u, y - h / 2 - 0.04, v, 0.17, h + 0.08, width + 0.08);
  b.box(dark, u, y + h / 2, v, 0.08, 6.88 - y - h / 2, 0.08);
  for (const s of sides) b.label(id, u + s * 0.097, y, v, width, h, s, 0);
}

function trainShed(b, i) {
  const [v, w, a, , end] = islands[i], edge = w + 1.03;
  // Space-frame roof. Open strips of sky between the islands; repeated
  // inverted pyramids and a central line of clocks as in the station photos.
  for (let x = a; x < end; x += 9) {
    const u = Math.min(end, x + 9), mid = (x + u) / 2;
    b.box('#c3c4ba', mid, 6.85, v, u - x, 0.22, edge * 2);
    b.floor('#a9aba0', mid, v, u - x, edge * 2, 6.84);
    for (const s of sides) {
      const z = v + s * edge;
      b.wall(enamel, [x, z + s * 0.012], [u, z + s * 0.012], 6.71, 0.37);
      beam(b, '#858d8b', [x, 5.86, z], [u, 5.86, z], 0.1);
      beam(b, '#717775', [x, 5.86, v + s * 2.7], [u, 5.86, v + s * 2.7], 0.091);
      for (let k = 0; k < 4; k++) {
        const from = x + (u - x) * k / 4, to = x + (u - x) * (k + 1) / 4;
        const y = k % 2 ? 5.86 : 6.86;
        b.quad(cream, [from, y, z], [to, 12.72 - y, z],
          [to, 12.82 - y, z], [from, y + 0.1, z]);
      }
      beam(b, '#949e9d', [x, 5.86, z], [mid, 6.88, v], 0.069);
      beam(b, '#9ca7a5', [mid, 6.88, v], [u, 5.86, z], 0.069);
    }
    beam(b, '#929992', [x, 5.86, v - edge], [x, 5.86, v + edge], 0.11);
  }
  for (const [j, u] of bays[i].entries()) {
    b.box('#5d6568', u, floor, v, 0.72, 0.41, 0.72);
    b.box(ochre, u, 0.62, v, 0.39, 3.6, 0.39);
    b.box('#364348', u, 4.17, v, 0.61, 0.28, 0.61);
    for (const s of sides) {
      const z = v + s * edge;
      beam(b, '#b8c5c6', [u, 4.35, v], [u, 5.88, z], 0.17, 0.19);
      for (const d of sides)
        beam(b, '#b8c5c6', [u, 4.32, v], [u + d * 4.5, 6.87, v + s * 3.6], 0.11);
      b.box('light', u + 4, 5.74, v + s * 2.7, 3.6, 0.13, 0.18);
    }
    b.floor('lampPool', u + 4, v, 15, 10.1, floor + 0.023);
    if (j % 2 === 0) islandBench(b, u + 3.2, v);
    if (j % 3 === 1) caseBag(b, u - 2, v, floor, j % 2 ? '#803e35' : '#21675e');
    if (j % 3 === 0) {
      for (const s of sides) hanging(b, 'p' + i, u, v + s * 2.88, 3.97, 1.09, 1.09);
    }
    if (j % 3 === 2) hanging(b, 'clock', u + 9, v, 4.31, 1.23, 1.23);
  }
  if (i < 2) {
    // Narrow awnings on the mapped east extensions leave the cab fronts visible.
    b.box('#698490', 35, 4.85, v, 25, 0.23, 3.42);
    for (const u of [26, 44]) {
      b.box('#566368', u, floor, v, 0.29, 4.66, 0.29);
      for (const s of sides) {
        beam(b, steel, [u, 3.89, v], [u, 4.88, v + s * 1.5], 0.11);
        b.label('p' + i, u + s * 0.17, 3.09, v, 0.86, 0.86, s, 0);
      }
    }
  }
}

function board(b, x, y, z, w, id) {
  const h = w * 0.5;
  b.box(dark, x, y - h / 2 - 0.084, z, w + 0.19, h + 0.17, 0.29);
  for (const s of sides) b.label(id, x, y, z + s * 0.161, w, h, 0, s);
}

function counter(b, u, id) {
  b.box('#bba488', u, floor, -12, 17.7, 3.24, 5.2);
  for (const s of sides) {
    const v = -12 + s * 2.67;
    b.box('#1c3744', u, 1.17, v, 16.8, 1.72, 0.16);
    for (let j = -4; j <= 4; j++) b.box('#b38e61', u + j * 2.07, 1.19, v, 0.086, 1.8, 0.24);
    b.box(cream, u, 1.09, v, 17.7, 0.16, 0.86);
    for (const j of [-3, -1, 1, 3]) {
      const x = u + j * 2.04 + 0.73;
      b.box(id === 'food' ? '#dc9940' : steel, x, 1.26, v + s * 0.11, 0.52, 0.37, 0.11);
    }
  }
  b.box(enamel, u, 3.24, -12, 18.2, 0.43, 6.38);
  board(b, u, 3.74, -12, 3.42, id);
  for (const s of sides) b.label(id, u + 8.86 * s, 2.37, -12, 3, 1.48, s, 0);
}

function concourse(b, g) {
  // Replace the 40 m generic extrusion on the actual passenger hall with an
  // open, walk-through departure gallery, not a second copy of the west site.
  g.floor('porcelain', 1.7, -11.3, 120.5, 27.1, floor, 2.7);
  for (const s of sides) {
    const z = -13 + s * 10;
    for (let i = -4; i <= 4; i++) {
      const x = 12 * i;
      b.box(stone, x, 7.33, z, 12, 1.02, 2.08);
      b.box(cream, x, 8.27, z, 12, 0.21, 2.51);
      b.box('#826342', x, 7.29, z, 12, 0.09, 2.25);
      if (i !== 0) b.box('light', x, 7.12, z, 4.95, 0.18, 0.26);
    }
    for (const x of [6, 18, 30, 42, 54]) {
      const u = s * x;
      for (const v of [-23, -3]) {
        b.box('#93856c', u, floor, v, 1.46, 0.81, 1.46);
        b.box(stone, u, 1, v, 1.14, 6.4, 1.14);
        b.box(cream, u, 7.01, v, 1.51, 0.34, 1.55);
        for (const d of [-0.31, 0, 0.31])
          b.box('#c2ac8b', u + d, 1.06, v, 0.078, 5.91, 1.19);
      }
      b.box('#897a5e', u, 7.45, -13, 0.27, 0.53, 20.25);
    }
    for (const x of [11, 24]) islandBench(b, s * x, -17);
    counter(b, s * 39, s > 0 ? 'tickets' : 'food');
    b.box(steel, s * 3.6, 6.14, -8, 0.088, 2.04, 0.088);
    b.box(dark, s * 15, 5.04, -8, 0.083, 3.14, 0.083);
    board(b, s * 15, 4.41, -8, 3.6, 'way');
  }
  // Ribbed skylight and deep soffits between the two colonnades.
  for (let j = -5; j < 5; j++) {
    const x = j * 12 + 6;
    for (const s of sides) b.box(stone, x, 8.03, -13 + s * 7.4, 12, 0.29, 8.27);
    b.floor('#91aebb', x, -13, 12, 6.6, 8.33);
    for (let k = -2; k <= 2; k++)
      b.box('#6a7678', x + k * 2.4, 8.01, -13, 0.089, 0.49, 6.65);
    b.floor('lampPool', x, -12, 16.2, 19.8, floor + 0.016);
  }
  b.box(dark, 0, 7.2, -24.35, 11.55, 2.19, 0.31);
  b.label('station', 0, 8.29, -24.52, 10.98, 1.98, 0, -1);
  b.box(stone, 0, 8.49, -23.75, 2.6, 3.23, 0.68);
  b.label('clock', 0, 10.41, -24.12, 2.12, 2.12, 0, -1);
  board(b, 0, 4.65, -8, 8.58, 'board');
  b.label('exit', 0, 7.88, -1.92, 3.25, 1.31);
  b.box(dark, 50.7, 5.12, -8, 0.09, 3.13, 0.09);
  board(b, 50.7, 4.12, -8, 4.98, 'board');
  for (const [u, v] of carts) trolley(b, u, v);
}

function lamp(b, x, z) {
  b.lathe(dark, x, z, floor, [[0.21, 0], [0.18, 0.5], [0.094, 0.76], [0.059, 5.32]], 8);
  for (const s of sides) {
    const u = x + s * 1.09;
    b.box(dark, x + s * 0.54, 5.31, z, 1.12, 0.08, 0.105);
    beam(b, dark, [x, 4.93, z], [u, 5.36, z], 0.052);
    b.lathe(dark, u, z, 5.03, [[0.31, 0], [0.14, 0.19], [0.043, 0.33]], 8);
    b.ball('light', u, 5.009, z, 0.241, 0.083, 0.24, 6);
  }
  b.floor('lampPool', x, z, 12, 12, floor + 0.024);
}

function forecourt(b, g, trees) {
  g.floor('walk', 0, -49.45, 123, 49.12, floor, 3.4);
  g.floor('street', 0, -80.54, 65, 8.82, 0.09, 4.6);
  g.floor('walk', 0, -75.05, 65, 2.13, floor, 3.4);
  for (const x of taxiBays) {
    g.floor('yellow', x, -78.3, 5.7, 0.095, 0.113);
    g.floor('yellow', x - 2.88, -80, 0.099, 3.5, 0.113);
  }
  for (let i = -3; i <= 3; i++) g.floor('ivory', i, -80.5, 0.49, 8.7, 0.108);
  for (const s of sides) {
    g.floor('earth', 5.1 * s, -49.5, 0.41, 49, floor + 0.013);
    g.floor('yellow', 4.6 * s, -49.5, 0.21, 49, floor + 0.012);
    for (const [x, z, w, d] of beds) {
      const u = s * x, horizontal = w > d;
      b.box('#e2d6c6', u, 0.18, z, w * 2, 0.59, d * 2);
      b.box(cream, u, 0.68, z, 2 * w + 0.12, 0.13, 2 * d + 0.12);
      b.floor('#547533', u, z, 2 * w - 0.31, 2 * d - 0.31, 0.83);
      for (let a = -Math.max(w, d) + 1.2; a < Math.max(w, d) - 0.8; a += 2.42) {
        const cx = horizontal ? u + a : u, cz = horizontal ? z : z + a;
        trees.push([...world(cx, cz), horizontal ? 1.88 : 4.52, 'cypress', 0.78]);
        b.floor('shadow', cx, cz, 1.82, 1.95, 0.86);
      }
    }
    for (const [x, z] of lamps) lamp(b, s * x, z);
    for (const [x, z] of benches) b.bench(s * x, z, 0);
    b.flagpole(s * 10, -31, 8.7, 2.38);
    for (const x of [12, 24]) b.box(dark, s * x, floor, -74, 0.16, 3.16, 0.16);
    b.box(enamel, s * 18, 3.22, -74, 14.5, 0.27, 3.74);
    board(b, s * 18, 3.14, -72.02, 2.13, 'taxi');
    b.box('light', s * 18, 3.14, -74, 6.56, 0.11, 0.15);
  }
}

function baggage(root, materials, b, g) {
  g.floor('walk', -217, -13.1, 145, 7.33, floor, 3.2);
  for (const u of [-261, -175]) {
    const step = u === -261 ? 21 : 18;
    b.box('#527171', u, 4.14, -13.6, step * 2 + 5.5, 0.24, 6.02);
    for (const x of [u - step, u, u + step]) {
      b.box(dark, x, floor, -13.6, 0.26, 4.01, 0.26);
      b.box('light', x, 4.01, -12, 2.34, 0.16, 0.21);
    }
    board(b, u, 3.53, -10.37, 3.15, 'baggage');
  }
  // These details sit on the south-facing portico of the existing site,
  // which has no rotation. Keep the portico itself entirely in sights.js.
  const trim = new RailBatch(), x = -405 - origin[0], z = 4612 - origin[1];
  trim.box('#986e40', x, 8.21, z, 3.2, 3.18, 0.36);
  trim.label('clock', x, 9.79, z + 0.2, 2.92, 2.92);
  for (const s of sides) {
    trim.box('#55432c', x + 1.22 * s, 11.32, z, 0.087, 0.77, 0.11);
    trim.box('#ad8a4c', x + 4.5 * s, 6.1, z, 6, 0.082, 0.12);
    trim.box('#524a3a', x + 8.8 * s, 5.83, z, 0.09, 6.23, 0.095);
    trim.box('light', x + 8.8 * s, 4.86, z, 0.33, 1.08, 0.33);
  }
  trim.ground(root, materials, 0);
}

function taxis(group, pool) {
  if (!pool) return;
  const n = taxiBays.length, geometry = model('405', true, false);
  const plate = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4);
  geometry.setAttribute('plate', plate);
  const fleet = new T.InstancedMesh(geometry, pool.material, n);
  const shadow = new T.InstancedMesh(shadowGeometry(cars['405']), pool.shadow, n);
  const pose = new T.Object3D();
  for (const [i, u] of taxiBays.entries()) {
    const altitude = (x, z) => height(...world(u + x, -80 + z));
    const dx = (altitude(1, 0) - altitude(-1, 0)) / 2;
    const dz = (altitude(0, 1) - altitude(0, -1)) / 2;
    pose.position.set(u, altitude(0, 0) + 0.096, -80);
    pose.rotation.set(Math.atan(dx), -Math.PI / 2, Math.atan(dz), 'YXZ');
    pose.updateMatrix();
    fleet.setMatrixAt(i, pose.matrix);
    shadow.setMatrixAt(i, pose.matrix);
    fleet.setColorAt(i, new T.Color([0xffc326, 0xe9a61a, 0xffd124][i % 3]));
    plate.setX(i, i + 2);
  }
  fleet.receiveShadow = true;
  group.add(fleet, shadow);
  let sky;
  return (u, v, mode) => {
    fleet.visible = shadow.visible = Math.hypot(u, v + 80) < 169;
    if (mode === sky) return;
    sky = mode;
    for (let i = 0; i < n; i++) plate.setY(i, sky === 'night' ? 1 : sky === 'sunset' ? 0.37 : 0);
    plate.needsUpdate = true;
  };
}

function passengers(game, root) {
  const lanes = [], sparse = game.software || globalThis.innerWidth < 750;
  function walk(u, v, x, z) {
    lanes.push([...world(u, v), ...world(x, z), floor + 0.005]);
  }
  function wait(u, v, yaw) {
    lanes.push([...world(u, v), 0, 0, floor + 0.005, yaw - angle]);
  }
  for (const [i, [v, w, a, end]] of islands.entries()) {
    for (const [j, u] of bays[i].entries()) {
      const s = j % 2 ? 1 : -1;
      if (j % 3 === 1 && (!sparse || i < 3)) {
        wait(u - 2.15, v + 0.67, -1.3);
        wait(u - 2.98, v + 0.45, 1.1);
      }
      if (!sparse && j % 5 === 1) wait(u + 6, v + s * (w - 1.3), s < 0 ? 2.92 : -0.17);
    }
    for (let u = a + 8; u < end - 20; u += 82) {
      const z = v + (i === 1 ? 1.63 : 2.2);
      if (i < 3 || !sparse) walk(u, z, Math.min(end - 4, u + 68), z);
      if (i > 2 || !sparse) walk(Math.min(end - 6, u + 77), v - 2.37, u + 4, v - 2.37);
    }
  }
  for (const s of sides) {
    walk(2.84 * s, -70, 2.84 * s, -5);
    walk(51 * s, -20.5, 3 * s, -20.5);
    walk(2 * s, -64, 29 * s, -64);
    walk(26 * s, -72.3, 8 * s, -72.3);
    wait(16 * s, -75.3, Math.PI);
    wait(19 * s, -75.3, 2.7);
    for (let i = 0; i < 4; i++) wait((33 + i * 2.7) * s, -15.85 - i % 2 * 0.65, 0.12);
    for (const u of [7, 8.2]) wait(u * s, -13, 0.06);
  }
  walk(-235, -10.25, -175, -10.25);
  wait(-224, -12.64, -2);
  wait(-197, -11.9, Math.PI);
  const people = new T.Group();
  root.add(people);
  let update;
  pedestrians(people, [], lanes, [0, 0]).then(draw => {
    update = draw;
    game.dirty = true;
  });
  return (x, z, t) => {
    update?.(x, z, t);
    return !!update && people.children.some(m => m.visible);
  };
}

function station(game, root) {
  const materials = finishes(), b = new RailBatch(), g = new RailBatch(true);
  root.userData.trees = [];
  platforms(g);
  for (let i = 0; i < islands.length; i++) trainShed(b, i);
  concourse(b, g);
  forecourt(b, g, root.userData.trees);
  baggage(root, materials, b, g);
  g.ground(root, materials);
  b.ground(root, materials);
  const vehicles = new T.Group();
  vehicles.position.set(origin[0], 0, origin[1]);
  vehicles.rotation.y = -angle;
  root.add(vehicles);
  const rail = rollingStock(vehicles, materials);
  const cabs = taxis(vehicles, game.streets?.district?.pool);
  const people = passengers(game, root);
  return (x, z, t, u, v) => {
    cabs?.(u, v, game.scene.userData.sky);
    const crowd = people(x, z, t);
    const moving = rail(t);
    return crowd || moving;
  };
}

export function build(game) {
  const root = new T.Group();
  root.name = 'Tehran · Rah Ahan';
  let tick;
  return (x, z, timeMs) => {
    const [u, v] = local(x, z);
    root.visible = Math.hypot(Math.max(-300 - u, u - 145, 0), Math.max(-85 - v, v - 93, 0)) < 265;
    if (!root.visible) return false;
    if (!tick) {
      tick = station(game, root);
      game.scene.add(root);
    }
    return tick(x, z, timeMs, u, v);
  };
}
