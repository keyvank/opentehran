import * as T from './vendor/three.module.min.js';
import { cars, model } from './cars.js';
import { Panels, dark, chrome, plastic, enamel, lens, glass } from './motor-pool.js';

const amber = [0xff9d22, 0, 0.29, 0.16, 3];
const red = [0xb81d17, 0, 0.27, 0.13, 1];
const reflector = [0xf8e8c3, 0, 0.34, 0.2, 0];
const sides = [-1, 1];

// Canvas stretched over two unequal stacks in the bed of a Nissan Abi.
// The webbing follows the same samples as the fabric, down to the side rails.
function cargo(b, detail) {
  const canvas = [0x76877b, 0, 0.91, 0, 0];
  const tape = [0xd6a761, 0, 0.68, 0, 0];
  const rows = detail ? 16 : 4;
  const cover = (u, t, lift = 0) => {
    const a = u * Math.PI;
    const fold = Math.sin(t * Math.PI * 8);
    const h = 0.57 + 0.11 * Math.sin(t * 5) - 0.035 * fold;
    return [
      (0.778 + lift) * Math.cos(a),
      1.58 + (h + lift) * Math.sin(a) ** 0.55,
      0.29 + t * 1.978,
    ];
  };
  b.patch(canvas, 8, rows, (u, v) => cover(u, v));
  for (const end of [0, 1]) {
    b.patch(canvas, 8, 1, (u, v) => {
      const p = cover(u, end);
      if (!v) p[1] = 1.55;
      return p;
    });
  }
  for (const t of [0.25, 0.5, 0.75]) {
    b.patch(tape, 8, 1, (u, v) => cover(u, t + (v - 0.5) * 0.024, 0.017));
    if (detail) for (const s of sides) {
      const z = 0.29 + t * 1.978;
      b.box(tape, s * 0.849, 1.41, z, 0.013, 0.54, 0.045);
      b.box(chrome, s * 0.86, 1.25, z, 0.025, 0.084, 0.062);
    }
  }
}

function pickup(b, detail) {
  const { L } = cars.zamyad;
  for (const s of sides) {
    // The Z24 has round chrome bowls instead of the saloons' lens panels.
    b.patch(lens, detail ? 14 : 8, 1, (u, v) => [
      0.707 * s + 0.073 * v * Math.cos(2 * Math.PI * u),
      0.625 + 0.073 * v * Math.sin(2 * Math.PI * u),
      -L - 0.041 + v * 0.008,
    ], 'head');
    b.box(amber, s * 0.68, 0.444, -L - 0.04, 0.152, 0.058, 0.028);
    b.box(reflector, s * 0.66, 1.562, L + 0.002, 0.235, 0.057, 0.012);
    b.box(red, s * 0.715, 1.562, L + 0.009, 0.114, 0.057, 0.008);
    if (!detail) continue;
    b.box(chrome, s * 0.645, 1.151, L, 0.21, 0.076, 0.035);
    b.box(plastic, s * 0.733, 1.443, L, 0.062, 0.119, 0.026);
    b.box(chrome, s * 0.733, 1.465, L + 0.024, 0.127, 0.027, 0.024);
  }
}

function bus(b, detail) {
  for (const s of sides) {
    const end = (tile, w, y, h, z) => b.quad(enamel,
      [-s * w, y, s * z], [s * w, y, s * z], [s * w, y + h, s * z], [-s * w, y + h, s * z], tile);
    end('plate32', 0.26, 0.427, 0.112, 5.85);
    end('route', 0.95, 2.716, 0.277, 5.845);
    const x = s * 1.218;
    b.quad(enamel, [x, 2.96, s * 1.23], [x, 2.96, -s * 1.23],
      [x, 3.116, -s * 1.23], [x, 3.116, s * 1.23], 'brt');
    b.box(amber, 1.033 * s, 0.822, -5.829, 0.18, 0.067, 0.026);
    b.box(amber, 1.033 * s, 0.822, 5.829, 0.18, 0.067, 0.026);
    b.box(red, 1.031 * s, 2.941, 5.833, 0.105, 0.092, 0.034);
    for (const i of [1, 2, 3, 5, 6, 8]) {
      const z = i * 1.276 - 5.716;
      b.quad(glass, [x, 1.26, z], [x, 1.26, z + 1.2], [x, 2.748, z + 1.2],
        [x, 2.748, z], i % 2 ? 'salon0' : 'salon1');
    }
    if (!detail) continue;
    for (const z of [-4.25, -2.57, 1.73, 4.93])
      b.box(amber, x, 0.481, z, 0.029, 0.062, 0.139);
    for (let j = 0; j < 9; j++)
      b.box(dark, 0.923 * s, 3.203, -2.08 + j * 0.235, 0.024, 0.119, 0.11);
  }
  // The median platforms board on the driver's side. Leave the existing
  // kerb-side doors in place too, as on the dual-sided BRT fleet.
  for (const i of [0, 4, 7]) {
    const z = -5.112 + 1.276 * i;
    b.box(dark, -1.229, 1.495, z, 0.034, 2.51, 1.22);
    for (const s of sides) {
      const p = z + s * 0.3;
      b.quad(glass, [-1.25, 0.49, p - 0.254], [-1.25, 0.49, p + 0.254],
        [-1.25, 2.661, p + 0.254], [-1.25, 2.661, p - 0.254], 'window');
      if (detail) b.box(reflector, -1.257, 1.37, p - s * 0.205, 0.014, 0.67, 0.023);
    }
    b.box(amber, -1.249, 0.335, z, 0.013, 0.053, 1.14);
  }
  b.quad(enamel, [-1.22, 0.52, -2.81], [-1.22, 0.52, -0.33],
    [-1.22, 0.89, -0.33], [-1.22, 0.89, -2.81], 'bus');
}

function saloon(b, id) {
  const { L, H, cabin, heights } = cars[id];
  if (id === '206') {
    // The hatch already has a high stop light, but no separate corner lenses.
    for (const s of sides) {
      b.box(amber, s * 0.585, 0.749, L - 0.042, 0.138, 0.052, 0.067);
      b.box(amber, s * 0.628, 0.659, -L + 0.137, 0.107, 0.045, 0.06);
    }
    return;
  }
  // Third brake light at the base of the sloping rear screen.
  b.patch([0xba211e, 0, 0.26, 0.18, 9], 4, 1, (u, v) => {
    const f = 0.12 + 0.084 * v;
    const y = heights[2] * (1 - f) + (H - 0.062) * f;
    const z = cabin[3] * (1 - f) + cabin[2] * f;
    return [0.304 * (u - 0.5), y + 0.039, z + 0.026 + 0.1 * Math.sin(f * Math.PI)];
  });
}

// Bake the trim once, not as child meshes. Districts share the same static
// vertex/index buffers; each fleet only owns its per-instance data.
const templates = new Map();
export function trafficModel(id, taxi, detail, loaded = false) {
  const key = `${id}:${taxi}:${detail}:${loaded}`;
  let template = templates.get(key);
  if (!template) {
    const trim = new Panels();
    if (id === 'bus') bus(trim, detail);
    else if (id === 'zamyad') {
      pickup(trim, detail);
      if (loaded) cargo(trim, detail);
    } else saloon(trim, id);
    const extra = trim.geometry();
    template = model(id, taxi, detail);
    const count = template.attributes.position.count;
    template.setIndex([...template.index.array, ...extra.index.array.map((i) => i + count)]);
    for (const [name, attr] of Object.entries(template.attributes)) {
      const data = new Float32Array(attr.array.length + extra.attributes[name].array.length);
      data.set(attr.array);
      data.set(extra.attributes[name].array, attr.array.length);
      template.setAttribute(name, new T.BufferAttribute(data, attr.itemSize));
    }
    templates.set(key, template);
  }
  const geometry = new T.BufferGeometry();
  geometry.setIndex(template.index);
  for (const [name, attr] of Object.entries(template.attributes)) geometry.setAttribute(name, attr);
  return geometry;
}
