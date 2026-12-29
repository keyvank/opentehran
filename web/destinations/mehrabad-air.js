import * as T from '../vendor/three.module.min.js';
import { height } from '../terrain.js';
import { Kit } from './mehrabad-kit.js';

const shell = 0xfffcf4, silver = 0xc3cfda, dark = 0x142436;
const tau = 2 * Math.PI;

// Original short-haul silhouettes. Nose is -Z, main wheel contact is Y=0.
// The same little fleet serves the waiting-room view and the sky.
function airliner(materials, id) {
  const b = new Kit(), paint = [0x193e81, 0x10726b, 0xb94229][id];
  const profile = [
    [-18.6, 3.13, 0.03], [-18.15, 3.23, 0.76], [-17.2, 3.42, 1.35],
    [-15.6, 3.82, 1.82], [-13, 3.94, 2.01], [9, 3.94, 2.01],
    [12, 4.12, 1.82], [15, 4.56, 1.32], [18.5, 5.14, 0.4], [19, 5.21, 0.06],
  ];
  const point = ([z, y, r], i) => [r * Math.sin(i * tau / 20), y + r * Math.cos(i * tau / 20), z];
  for (let j = 1; j < profile.length; j++) for (let i = 0; i < 20; i++) {
    const a = profile[j - 1], p = profile[j];
    const cockpit = j === 3 && (i < 3 || i > 16);
    const stripe = j >= 4 && (i === 5 || i === 14);
    b.quad(cockpit ? dark : stripe ? paint : i > 6 && i < 13 ? silver : shell,
      point(a, i), point(a, i + 1), point(p, i + 1), point(p, i));
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 33; i++) {
      const z = i * 0.65 - 12;
      if (i === 15 || i === 16 || i === 31) {
        b.box(silver, s * 1.99, 3.32, z, 0.05, 1.46, 0.56);
        b.box(dark, s * 2.03, 4.2, z, 0.03, 0.24, 0.2);
      } else {
        b.wall(dark, [s * 2, z - 0.13], [s * 2, z + 0.13], 4.19, 0.35);
        b.wall('warm', [s * 2.01, z - 0.1], [s * 2.01, z + 0.1], 4.23, 0.22);
      }
    }
    // Paired swept wings, flaps, winglets, and the horizontal stabilisers.
    const wing = (a, c, tip, y, length, rise) => {
      const edge = (u, v) => [u * s, y + v, a];
      b.quad(silver, edge(0, 0), [s * length, y + rise, tip], [s * length, y + rise, tip + 1.25], [0, y, c]);
      b.quad(shell, edge(0, 0), [s * length, y + rise, tip],
        [s * length, y + rise - 0.13, tip], [0, y - 0.38, a]);
      b.quad(0x899aa7, [0, y - 0.38, a], [s * length, y + rise - 0.13, tip],
        [s * length, y + rise, tip + 1.25], [0, y, c]);
    };
    wing(-4, 4.8, 6, 3.08, 17.4, 1.16);
    wing(11.9, 16.8, 16.3, 5.18, 7.1, 0.7);
    b.quad(paint, [s * 17.4, 4.2, 6], [s * 17.85, 6.4, 7.2],
      [s * 17.85, 6.4, 7.64], [s * 17.4, 4.2, 7.25]);
    b.box(s < 0 ? 'ruby' : 'jade', s * 17.42, 4.18, 6, 0.18, 0.19, 0.28);
    const x = s * 5.9;
    b.box(silver, x, 2.68, 0.65, 0.48, 0.83, 2.3);
    const tube = (m, r, a, end, c) => b.rod(m, [x, 1.92, a], [x, 1.92, c], r, end, 16);
    tube(paint, 1.23, -3.2, 1.15, -0.02);
    tube(silver, 1.23, -3.21, 1.23, -3.53);
    tube(silver, 1.24, -3.53, 1, -3.54);
    tube(dark, 1, -3.53, 0, -3.23);
    tube(silver, 0.16, -3.57, 0.26, -3.3);
    tube(dark, 1.16, -0.04, 0.45, 1.02);
    b.quad(paint, [s * 0.22, 5.42, 9.5], [s * 0.08, 12.22, 15.1],
      [s * 0.08, 12.22, 17.38], [s * 0.22, 5.1, 17.74]);
    for (const k of [0, 1]) b.quad(k ? shell : 0xf3b348,
      [s * 0.23, 7 + k, 12.85 + k * 0.6], [s * 0.22, 7.6 + k, 13.35 + k * 0.6],
      [s * 0.22, 9.7 + k, 17.49], [s * 0.22, 8.86 + k, 17.5]);
  }
  const plane = new T.Group();
  b.add(plane, materials);
  const under = new Kit(), wheels = new T.Group();
  for (const [x, z] of [[-3.1, 1.7], [3.1, 1.7], [0, -13.1]]) {
    under.box(silver, x, 0.52, z, 0.19, 2.42, 0.23);
    for (const s of [-1, 1]) {
      under.rod(dark, [x + s * 0.08, 0.53, z], [x + s * 0.46, 0.53, z], 0.53, 0.53, 10);
      under.rod(dark, [x + s * 0.46, 0.53, z], [x + s * 0.47, 0.53, z], 0.53, 0.02, 10);
    }
  }
  under.add(wheels, materials);
  const beacon = new Kit(), flash = new T.Group();
  beacon.box('ruby', 0, 5.94, 1, 0.38, 0.27, 0.38);
  for (const x of [-17.41, 17.41]) beacon.box('white', x, 4.13, 6.02, 0.43, 0.37, 0.4);
  beacon.add(flash, materials);
  plane.add(wheels, flash);
  return plane;
}

export function fleet(materials) {
  const aircraft = [];
  return id => (aircraft[id] ??= airliner(materials, id)).clone();
}

export function parked(b, parent, plane, { x, z, detail }) {
  const h = b.frame, [u, v] = h.world(x, z);
  const scale = detail === 2 ? 0.77 : 1;
  const rise = (height(...h.world(x, z + 6)) - height(...h.world(x, z - 6))) / 12;
  plane.position.set(u, height(u, v) + 0.18, v);
  plane.rotation.set(-Math.atan(rise), -h.angle, 0, 'YXZ');
  plane.scale.setScalar(scale);
  parent.add(plane);
  b.floor('shadow', x, z, 15 * scale, 49 * scale, 0.16);
  b.floor('shadow', x, z + 3, 44 * scale, 13 * scale, 0.165);
  // Use broken expansion joints under the aircraft, preserving mapped roads.
  for (const j of [-2, -1, 0, 1, 2]) {
    b.floor(0x716e69, x + j * 7, z, 0.055, 34, 0.072);
    b.floor(0x716e69, x, z + j * 7, 37, 0.055, 0.074);
  }
}

// A compressed theatrical sky loop behind the two groups of windows.
// No real tracks, procedures or timetables are simulated.
export function flybys(parent, reuse) {
  const planes = [0, 1, 2].map(reuse);
  parent.add(...planes);
  return (x, z, time) => {
    let active = false;
    planes.forEach((plane, i) => {
      const t = (time / 42500 + i / 3 + 0.37) % 1;
      const a = -5620 - 2120 * t, b = 1702 - 747 * t;
      plane.visible = Math.hypot(a - x, b - z) < 510;
      if (!plane.visible) return;
      active = true;
      const depart = i !== 1;
      const f = Math.max(0, depart ? t - 0.29 : 0.78 - t);
      const lift = f * (68 + 194 * f);
      const pitch = (depart ? 1 : -0.48) * Math.min(0.18, f * 1.15);
      plane.position.set(a, height(a, b) + 4 + lift, b);
      plane.rotation.set(pitch, 1.232, 0.11 * Math.sin(t * tau * 2) * Math.min(1, f * 4), 'YXZ');
      const gear = plane.children.at(-2), beacon = plane.children.at(-1);
      gear.scale.y = Math.max(0.02, Math.min(1, (42 - lift) / 18));
      gear.position.y = 2.62 * (1 - gear.scale.y);
      gear.visible = lift < 42;
      beacon.visible = (time + i * 190) % 1250 < 128;
    });
    return active;
  };
}
