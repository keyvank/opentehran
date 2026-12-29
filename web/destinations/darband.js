import * as T from '../vendor/three.module.min.js';
import { height } from '../terrain.js';
import { beam } from '../architecture.js';
import { frame, lift, pylons } from './darband-plan.js';
import { Craft, palette, lit } from './darband-craft.js';
import { cafes } from './darband-cafes.js';
import { walk } from './darband-walk.js';

const steel = 0x384555, coral = 0xb73728, cream = 0xffe6bc;
const { atan2, cos, sin, hypot, min, max, PI } = Math;

function station(b, u, high, angle) {
  const [x, z] = lift.at(u, 0), f = frame(x, z, angle), q = b.local(f);
  const depth = 4;
  for (const s of [-1, 1]) for (const a of [-1, 1]) {
    const h = q.base(s * 3.92, a * 3.67) - 0.1;
    q.box(steel, s * 3.92, h, a * 3.67, 0.21, high + 1.21 - h, 0.21);
    q.box(coral, s * 3.92, h, a * 3.67, 0.36, 1.32, 0.36);
  }
  q.box(coral, 0, high + 0.5, 0, 9.2, 0.98, 9.2);
  q.floor(steel, 0, 0, 9.2, 9.2, high + 0.5);
  q.box(lit(0xffdf8b), 0, high + 0.41, depth, 8.31, 0.09, 0.084);
  q.sign('lift', 0, high + 0.67, 4.7, 7.13);
  q.lathe(steel, 0, 0, high, [[0.33, 0.4], [1.73, 0.2], [1.73, -0.22], [0.26, -0.22]], 20);
  b.floor('flags', x, z, 12, 12, 0.122, 3.36);
  b.floor('lampPool', x, z, 12, 12, 0.236);
}

// One swept line and one instanced draw for the moving twin seats. Keep each
// chair vertical as it follows the sag, including the two bullwheel turns.
function chairlift(root, materials) {
  const b = new Craft(), { length } = lift;
  const spans = pylons.map((u, i) => {
    const [x, z] = lift.at(u, 0);
    const high = [6, 14, 32, 16, 16, 14, 13, 14, 17, 18, 13, 7][i];
    const y = height(x, z);
    b.box(steel, x, y, z, 0.77, high, 0.77);
    b.box(0xa6a39a, x, y - 0.51, z, 1.13, 1.34, 1.13);
    const p = (v, h) => {
      const [x, z] = lift.at(u, v);
      return [x, y + high + h, z];
    };
    beam(b, coral, p(-2.28, 0), p(2.28, 0), 0.54, 0.33);
    for (const v of [-1.72, 1.72]) {
      beam(b, steel, p(v, -0.06), p(0, -2.22), 0.19);
      const [x, h, z] = p(v, -0.06);
      b.box(steel, x, h, z, 0.51, 0.36, 0.96);
    }
    if (u === 0 || u === length) {
      const angle = atan2(-lift.c, lift.s) * 180 / PI;
      station(b, u, high, angle + (u === length ? 180 : 0));
    }
    return { u, y: y + high };
  });
  const cable = (u, v) => {
    let i = 1;
    while (i + 1 < spans.length && spans[i].u < u) i++;
    const a = spans[i - 1], b = spans[i];
    const t = (u - a.u) / (b.u - a.u), [x, z] = lift.at(u, v);
    return [x, a.y + (b.y - a.y) * t - t * (1 - t) * (b.u - a.u) * 0.085, z];
  };
  for (const v of [-1.72, 1.72]) for (let i = 1; i < spans.length; i++) {
    const a = spans[i - 1].u, d = (spans[i].u - a) / 10;
    for (let k = 0; k < 10; k++) beam(b, steel, cable(a + k * d, v), cable(a + (k + 1) * d, v), 0.051);
  }
  b.finish(root, materials);

  const seat = new Craft();
  seat.box(steel, 0, -2.21, -0.17, 0.096, 2.25, 0.1);
  seat.box(coral, 0, -2.41, 0.13, 1.43, 0.16, 0.55);
  seat.box(cream, 0, -2.28, -0.18, 1.43, 0.67, 0.11);
  seat.box(coral, 0, -1.73, -0.18, 1.45, 0.15, 0.15);
  for (const x of [-0.66, 0.66]) {
    seat.box(steel, x, -2.39, 0.25, 0.057, 0.47, 0.068);
    seat.box(steel, x, -1.99, 0.06, 0.06, 0.095, 0.59);
  }
  const count = 54, chairs = new T.InstancedMesh(seat.geom('paint'), materials.paint, count);
  chairs.name = 'Darband chairlift';
  chairs.frustumCulled = false;
  chairs.instanceMatrix.setUsage(T.DynamicDrawUsage);
  root.add(chairs);
  const matrix = new T.Matrix4(), turn = PI * 1.72, total = length * 2 + 2 * turn;
  const angle = atan2(lift.c, -lift.s);
  return ms => {
    for (let i = 0; i < count; i++) {
      const d = (ms * 0.002 + i * total / count) % total;
      const half = d >= length + turn;
      const u = d - (half ? length + turn : 0);
      const t = max(0, u - length) / 1.72;
      const a = half ? PI + t : t;
      const [x, y, z] = cable(half ? max(0, length - u) : min(u, length), 1.72 * cos(a));
      const delta = 1.72 * sin(a);
      matrix.makeRotationY(angle + a).setPosition(x + delta * lift.c, y, z - delta * lift.s);
      chairs.setMatrixAt(i, matrix);
    }
    chairs.instanceMatrix.needsUpdate = true;
  };
}

// Stream the river in reaches, not as one 3 km batch. Retain the small
// generated assets between visits, with no global materials or frame loops.
export function build(game) {
  let materials;
  const sections = [
    [2350, -14340, 2440, -14170],
    [2320, -14590, 2420, -14330],
    [2200, -14950, 2465, -14580],
    [2070, -15200, 2225, -14915],
    [2600, -17250, 2720, -17125],
    [2150, -14815, 2385, -14200],
  ].map(([l, n, r, s]) => ({ l, n, r, s }));
  return (x, z, ms) => {
    let running = false;
    for (let i = 0; i < sections.length; i++) {
      const q = sections[i];
      const range = hypot(max(q.l - x, 0, x - q.r), max(q.n - z, 0, z - q.s));
      if (range > (i === 5 ? 210 : 118)) {
        if (q.root) q.root.visible = false;
        continue;
      }
      if (!q.root) {
        materials ??= palette();
        const group = new T.Group();
        group.name = 'Darband · ' + ['Sarband', 'Gardens', 'River', 'Pas Ghaleh', 'Shirpala', 'Lift'][i];
        if (i === 5) q.move = chairlift(group, materials);
        else {
          const b = new Craft();
          walk(b, i);
          cafes(b, i);
          b.finish(group, materials);
        }
        q.root = group;
        game.scene.add(group);
      }
      q.root.visible = true;
      if (i === 0) continue;
      q.move?.(ms);
      running = true;
    }
    if (running) materials.current.map.offset.y = (ms * 0.00032) % 1;
    return running;
  };
}
