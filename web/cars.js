import * as T from './vendor/three.module.min.js';
import { playerWheel } from './car-wheels.js';
import * as paykan from './garage/paykan.js';
import * as minibus from './garage/minibus.js';
import * as dena from './garage/dena.js';
import * as quik from './garage/quik.js';
import * as renault from './garage/renault.js';
import * as patrol from './garage/patrol.js';
import {
  Panels,
  wheel,
  paint,
  dark,
  rubber,
  plastic,
  chrome,
  glass,
  enamel,
  lens,
  stop,
} from './motor-pool.js';
import { bodywork, shadeBody } from './car-body-shell.js';

// Metres, facing -Z. Axle positions set the wheelbase independently of the
// overhangs. Cabin stations are cowl, roof leading/trailing edge and parcel
// shelf. The four heights describe the shoulder at nose, cowl, shelf, tail.
export const cars = {
  pride: {
    name: 'Saipa Pride 131',
    color: 0xe9e9e3,
    L: 1.975,
    W: 0.803,
    H: 1.455,
    R: 0.277,
    axles: [-1.23, 1.115],
    cabin: [-0.92, -0.28, 0.872, 1.37],
    heights: [0.771, 0.898, 0.974, 0.944],
    bend: 0.135,
    rim: 0,
    accel: 5.1,
  },
  206: {
    name: 'Peugeot 206',
    color: 0x4389a5,
    L: 1.91,
    W: 0.826,
    H: 1.434,
    R: 0.292,
    axles: [-1.11, 1.332],
    cabin: [-1.06, -0.075, 1.219, 1.616],
    heights: [0.65, 0.882, 1.037, 0.966],
    bend: 0.215,
    rim: 1,
    accel: 6.4,
  },
  405: {
    name: 'Peugeot 405 GLX',
    color: 0xd9d8cd,
    L: 2.205,
    W: 0.847,
    H: 1.41,
    R: 0.307,
    axles: [-1.315, 1.355],
    cabin: [-0.989, -0.247, 0.821, 1.562],
    heights: [0.754, 0.871, 0.947, 0.921],
    bend: 0.143,
    rim: 2,
    accel: 6,
  },
  samand: {
    name: 'IKCO Samand',
    color: 0xadaea9,
    L: 2.25,
    W: 0.86,
    H: 1.46,
    R: 0.31,
    axles: [-1.345, 1.326],
    cabin: [-1.019, -0.221, 0.857, 1.55],
    heights: [0.801, 0.93, 1.025, 0.969],
    bend: 0.187,
    rim: 1,
    accel: 5.9,
  },
  zamyad: {
    name: 'Zamyad Z24',
    color: 0x1471af,
    L: 2.345,
    W: 0.845,
    H: 1.755,
    R: 0.362,
    axles: [-1.49, 1.375],
    cabin: [-1.098, -0.782, 0.059, 0.14],
    heights: [0.965, 1.12, 1.12, 1.12],
    bend: 0.079,
    rim: 3,
    accel: 4.5,
  },
  bus: { name: 'City bus', L: 5.8, W: 1.2, H: 3.18, R: 0.51, axles: [-3.36, 3.04], rim: 2 },
};
const additional = { paykan, dena, quik, renault, patrol, minibus };
const rims = { paykan: 'pride', dena: 'samand', quik: '206', renault: '405', patrol: 'zamyad', minibus: 'zamyad' };
export const garage = [['pride'], ['206'], ['405', true], ['samand'], ['zamyad'], ['ferrari'],
  ...Object.keys(additional).map(id => [id])];
const sides = [-1, 1];

function cityBus(b) {
  b.box(paint, 0, 1.618, 0, 2.4, 2.73, 11.58);
  b.box(plastic, 0, 1.97, 0, 2.414, 1.66, 11.62);
  b.box(enamel, 0, 3.037, 0, 2.404, 0.166, 11.624);
  b.box(chrome, 0, 3.205, -0.7, 1.84, 0.216, 3.36);
  b.box(dark, 0, 0.355, 0, 2.418, 0.139, 11.69);
  for (const s of sides) {
    const x = 1.214 * s,
      z = 5.823 * s;
    const window = (a, d, lo, hi, key, style = glass) =>
      b.quad(style, [x, lo, a], [x, lo, d], [x, hi, d], [x, hi, a], key);
    for (let i = 0; i < 9; i++) {
      const a = i * 1.276 - 5.716,
        door = s === 1 && [0, 4, 7].includes(i);
      if (door) {
        b.box(rubber, x, 0.87, a + 0.604, 0.047, 1.246, 1.213);
        for (let j = 0; j < 2; j++) {
          const p = a + 0.61 * j + 0.042;
          b.box(glass, x + s * 0.026, 1.577, p + 0.26, 0.035, 2.23, 0.52);
        }
      } else window(a, a + 1.201, 1.26, 2.748, 'window');
    }
    b.box(chrome, x, 1.094, 0, 0.032, 0.054, 11.5);
    window(-0.33, -2.803, 0.52, 0.888, 'bus', enamel);
    b.quad(glass, [-1.147, 1.201, z], [1.147, 1.201, z], [1.147, 2.76, z], [-1.147, 2.76, z], 'screen');
    b.quad(
      enamel,
      [-s * 0.945, 2.719, z],
      [s * 0.945, 2.719, z],
      [s * 0.945, 2.993, z],
      [-s * 0.945, 2.993, z],
      'route',
    );
    b.box(plastic, 0, 1.95, z, 0.04, 1.523, 0.035);
    for (let i = 0; i < 5; i++) b.box(plastic, 0, 0.58 + i * 0.088, z, 1.222, 0.042, 0.016);
    for (const dir of sides)
      b.quad(
        s < 0 ? lens : stop,
        [dir * 0.694, 0.515, z],
        [dir * 1.12, 0.515, z],
        [dir * 1.12, 0.76, z],
        [dir * 0.694, 0.76, z],
        s < 0 ? 'head' : 'tail',
      );
    b.box(plastic, s * 1.363, 2.21, -5.712, 0.145, 0.43, 0.126);
    b.box(plastic, s * 1.27, 2.432, -5.712, 0.288, 0.053, 0.085);
  }
}

export function model(id, taxi, detail, player = false) {
  const b = new Panels(),
    spec = cars[id];
  if (id === 'bus') cityBus(b);
  else bodywork(b, spec, id, taxi, detail);
  if (!player)
    for (const s of sides)
      for (const z of spec.axles)
        wheel(b, spec.R, spec.rim, detail, s * (spec.W - spec.R * 0.254), spec.R, z, s);
  const geometry = b.geometry(player ? (taxi ? 0xffbe13 : spec.color) : null);
  if (id !== 'bus') shadeBody(geometry, spec);
  return geometry;
}

export function shadowGeometry({ W, L }) {
  return new T.PlaneGeometry(W * 3.13, L * 2.82).rotateX(-Math.PI / 2).translate(0, 0.026, 0);
}
export function driveCar(pool, id, taxi) {
  const spec = cars[id] || additional[id].spec;
  const wheels = [];
  let body, lights;
  if (additional[id]) {
    ({ body, lights } = additional[id].build());
  } else {
    body = new T.Group();
    lights = pool.material.clone();
    lights.onBeforeCompile = pool.material.onBeforeCompile;
    const shell = new T.Mesh(model(id, taxi, true, true), lights);
    shell.receiveShadow = true;
    body.add(shell);
  }
  body.add(new T.Mesh(shadowGeometry(spec), pool.shadow));
  for (const s of sides) {
    for (const z of spec.axles) {
      const tire = playerWheel(rims[id] || id, spec, s);
      tire.position.set(s * (spec.W - spec.R * 0.254), spec.R, z);
      body.add(tire);
      wheels.push(tire);
    }
  }
  return { ...spec, id, name: spec.name + (taxi ? ' Taxi' : ''), body, lights, wheels };
}
