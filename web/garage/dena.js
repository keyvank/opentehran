import * as T from '../vendor/three.module.min.js';
import { BodyBatch } from './batch.js';

export const spec = {
  name: 'IKCO Dena Plus',
  L: 2.279, W: 0.86, H: 1.46, R: 0.31,
  axles: [-1.368, 1.303],
  rim: 2,
  accel: 5.85,
};

const sides = [-1, 1], { L, W, H, R, axles } = spec;
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (x) => Math.min(1, Math.max(0, x));
const bow = (x) => 4 * x * (1 - x);
const samples = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
function profile(rows, x) {
  for (let i = 1; i < rows.length; i++) {
    const [a, lo] = rows[i - 1], [b, hi] = rows[i];
    if (x <= b) return mix(lo, hi, clamp((x - a) / (b - a)));
  }
  return rows.at(-1)[1];
}

// One small sheet for the cast badges, reflectors, number plates and grille.
// The luminous guides and the outer shapes of the lenses are separate meshes.
const plate = [0, 0, 520, 110], horse = [536, 0, 176, 176];
const ikco = [728, 0, 286, 96], dena = [728, 102, 286, 134];
const guideTint = [0, 118, 520, 118];
const mesh = [0, 244, 1024, 182], head = [0, 434, 516, 212];
const ruby = [524, 434, 500, 330], clear = [0, 654, 400, 114];
function graphics() {
  if (typeof document === 'undefined') return null;
  const sheet = document.createElement('canvas');
  sheet.width = 1024;
  sheet.height = 768;
  const c = sheet.getContext('2d');
  function draw([x, y, w, h], fn) {
    c.save();
    c.translate(x, y);
    c.beginPath();
    c.rect(0, 0, w, h);
    c.clip();
    fn(w, h);
    c.restore();
  }
  function grad(h, ...stops) {
    const g = c.createLinearGradient(0, 0, 0, h);
    stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
    return g;
  }
  function fill(color, ...rect) {
    c.fillStyle = color;
    c.fillRect(...rect);
  }
  function text(label, x, y, size, w, color) {
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = `900 ${size}px Vazir, Arial, sans-serif`;
    c.fillStyle = color;
    c.fillText(label, x, y, w);
  }
  function path(shape, color) {
    c.fillStyle = color;
    c.fill(new Path2D(shape));
  }
  const steel = (h) => grad(h, '#a2acc0', '#fff', '#f7faff', '#757d88', '#f0f3f5');
  draw(plate, (w, h) => {
    const ink = '#11131a';
    fill(ink, 0, 0, w, h);
    fill('#f7f6ec', 6, 6, 508, 98);
    fill('#064898', 5, 5, 51, 100);
    fill('#13824e', 10, 11, 40, 8);
    fill('#fff', 10, 19, 40, 8);
    fill('#dd1624', 10, 27, 40, 8);
    text('I.R.', 30, 70, 16, 37, '#fff');
    text('IRAN', 30, 90, 16, 41, '#fff');
    text('۴۲', 115, 58, 84, 100, ink);
    text('ب', 210, 56, 76, 80, ink);
    text('۵۷۳', 328, 58, 84, 148, ink);
    fill(ink, 411, 0, 4, h);
    text('ایران', 464, 24, 31, 82, ink);
    text('۱۱', 464, 76, 64, 77, ink);
  });
  draw(horse, () => {
    path('M7 26 Q88 -15 169 26 L162 126 L88 172 L14 126Z', steel(174));
    path('M17 33 Q88 0 159 33 L152 120 L88 158 L24 120Z', '#0a192d');
    path('M32 100 L47 79 Q49 65 62 57 L62 39 L76 48 L99 38 L125 43 L148 70 L129 61 Q144 76 139 103 Q121 89 107 92 L114 124 L87 146 Q93 109 70 98 L43 109Z', steel(130));
    path('M46 91 L67 69 L80 68 L71 78 L69 74Z M90 57 Q122 62 126 86Z', '#263546');
  });
  draw(ikco, () => text('IKCO', 143, 50, 106, 277, steel(96)));
  draw(dena, () => {
    text('DENA', 126, 40, 89, 242, steel(74));
    text('+', 264, 24, 61, 40, steel(65));
    c.transform(1, 0, -0.22, 1, 25, 0);
    text('URBO', 136, 108, 61, 172, '#e4e6ed');
    path('M14 78 H224 V85 H49 V129 H34 V85 H14Z', '#fd323e');
  });
  draw(mesh, (w, h) => {
    fill('#06070b', 0, 0, w, h);
    for (let i = 0; i <= 14; i++)
      for (let x = i % 2 ? -13 : 0; x <= w + 13; x += 26) {
        c.save();
        c.translate(x, i * 13);
        path('M-13 0 L-7 -9 H7 L13 0 L6 -5 H-6Z', '#22252b');
        path('M-13 0 L-7 9 H7 L13 0 L6 6 H-6Z', '#51565d');
        c.restore();
      }
  });
  draw(head, (w, h) => {
    fill(grad(h, '#111924', '#89959e', '#2a2e3a', '#11161d'), 0, 0, w, h);
    path('M39 36 H207 L190 147 H48Z', steel(145));
    path('M39 36 L128 94 L48 147Z M207 36 L128 94 L190 147Z', '#495161');
    for (let x = 56; x <= 192; x += 16) fill('#d1e6f776', x, 53, 6, 81);
    fill('#fff', 102, 80, 46, 22);
    path('M30 22 H225 L200 140 L229 157 L196 151Z', steel(104));
    const g = c.createRadialGradient(302, 94, 1, 302, 94, 77);
    for (const [t, color] of [[0, '#779eca'], [0.46, '#23344c'], [0.55, '#161b25'],
      [0.58, '#fff'], [0.72, '#9aafbe'], [0.85, '#373f4e'], [0.88, '#cdd5de'], [1, '#1d2831']])
      g.addColorStop(t, color);
    fill(g, 225, 17, 154, 154);
    path('M276 91 Q277 55 317 68 Q288 74 276 91Z', '#fff');
    path('M387 156 L459 16 L486 14 L401 162 L234 162Z', steel(160));
    fill('#151922', 0, 171, w, 41);
    for (let i = 0; i < 10; i++) fill(steel(208), 60 + 38 * i, 179, 28, 17);
  });
  draw(guideTint, (w, h) => {
    fill(grad(h, '#a7a7a7', '#fff', '#ececec', '#ddd', '#f7f7f7', '#b6b6b6'), 0, 0, w, h);
    for (let x = 0; x < w; x += 17) fill('#aaa5', x, 0, 2, h);
  });
  draw(ruby, (w, h) => {
    fill(grad(h, '#460213', '#ee142b', '#a80718', '#630211', '#320109'), 0, 0, w, h);
    for (let x = 0; x < w; x += 8) fill('#fee3', x, 0, 2, h);
    for (let y = 0; y < h; y += 6) fill('#06020b40', 0, y, w, 2);
    path('M0 22 H500 L490 27 L0 33Z M400 146 L476 89 L422 169Z', '#ff928c84');
  });
  draw(clear, (w, h) => {
    fill(grad(h, '#28282d', '#a6aeb6', '#fff', '#a0988f', '#fff', '#444854'), 0, 0, w, h);
    for (let x = 0; x < w; x += 14) {
      fill('#24304063', x, 0, 4, h);
      fill('#ffffffe6', x + 5, 42, 4, 48);
    }
  });
  const map = new T.CanvasTexture(sheet);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function build() {
  const b = new BodyBatch();
  function finish(color, roughness, metalness, options) {
    return new T.MeshStandardMaterial({ color, roughness, metalness, side: T.DoubleSide, ...options });
  }
  const blue = finish(0x104c96, 0.16, 0.5);
  const rubber = finish(0x0d1016, 0.72, 0.04);
  const graphite = finish(0x252932, 0.46, 0.17);
  const nickel = finish(0xdce3eb, 0.175, 0.71);
  const tint = finish(0x142331, 0.105, 0.34, { transparent: true, opacity: 0.68, depthWrite: false });
  const map = graphics();
  const printed = finish(0xffffff, 0.255, 0.18, { map, alphaTest: 0.34 });
  const lights = finish(0xca1721, 0.19, 0.18, { map, emissiveMap: map, emissive: 0xe2251a, emissiveIntensity: 0.6 });
  const led = finish(0xe4f6ff, 0.16, 0.19, { emissive: 0xc7e4ff, emissiveIntensity: 0.68 });

  // Keep the vertices shared within a stamping for continuous highlights.
  function patch(mat, nx, ny, surface, tile) {
    const pos = [], idx = [], uv = [];
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        const u = i / nx, v = j / ny;
        pos.push(...surface(u, v, i, j));
        if (tile) uv.push((tile[0] + 2 + (tile[2] - 4) * u) / 1024,
          1 - (tile[1] + 2 + (tile[3] - 4) * (1 - v)) / 768);
        if (i && j) {
          const d = j * (nx + 1) + i;
          idx.push(d - nx - 2, d - nx - 1, d, d - nx - 2, d, d - 1);
        }
      }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    if (tile) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    b.add(mat, g);
  }
  function line(mat, points, width, fn, depth = 0.004) {
    patch(mat, points.length - 1, 1, (_, v, i) => {
      const [x, y] = points[i];
      const a = points[Math.max(0, i - 1)], c = points[Math.min(i + 1, points.length - 1)];
      const dx = c[0] - a[0], dy = c[1] - a[1];
      const w = width * (v - 0.5) / Math.hypot(dx, dy);
      return fn(x - dy * w, y + dx * w, depth);
    });
  }
  function oval(mat, x, y, z, w, h, d, power = 1) {
    const p = (t) => Math.sign(t) * Math.pow(Math.abs(t), power);
    patch(mat, 14, 8, (u, v) => {
      const t = u * 2 * Math.PI, a = (v - 0.5) * Math.PI;
      return [x + w * p(Math.cos(t) * Math.cos(a)), y + h * p(Math.sin(a)),
        z + d * p(Math.sin(t) * Math.cos(a))];
    });
  }

  const sill = 0.178, join = 1.85, corner = 1.04;
  const cowl = -0.971, shelf = 1.566;
  const belt = (z) => {
    if (z >= cowl) return 0.934 + 0.028 * (Math.min(z, shelf) - cowl);
    const t = (z + join) / (cowl + join);
    return mix(0.82, 0.934, t) + 0.018 * bow(t);
  };
  const rim = (z) => 0.801 - 0.013 * (z / join) ** 4;
  // The door has two press lines. The upper one climbs steeply off the
  // front wheel, while the lower one dives back into the rear rocker.
  function section(z) {
    const h = belt(z), w = rim(z);
    const k = 0.285 + 0.108 * clamp((z + 1) / 1.58) - 0.097 * clamp((z - 0.53) / 0.47) ** 2;
    const shoulder = Math.min(h - 0.143, 0.716 + 0.085 * z - 0.011 * z ** 2);
    const crease = clamp((1.58 - Math.abs(z - 0.12)) / 0.48);
    return [
      [sill, 0.778], [0.192, 0.813], [0.219, 0.835], [0.25, 0.84], [0.263, 0.827],
      [k, 0.816], [k + 0.024, 0.83], [mix(k, shoulder, 0.55), 0.841],
      [shoulder - 0.036, 0.842], [shoulder - 0.026, 0.845],
      [shoulder, 0.846 + 0.012 * crease], [shoulder + 0.014, 0.848 + 0.003 * crease],
      [h - 0.091, 0.843], [h - 0.05, 0.836], [h - 0.024, 0.825], [h - 0.01, 0.814], [h, w],
    ];
  }
  const flank = (s) => (z, y, d = 0) => [s * (profile(section(z), y) + d), y, z];

  // Roll the stamping round the lips and continue it inwards to a lined
  // wheelhouse. The same arch stations are used on both adjoining panels.
  const stations = [[-join, sill], [-1.83, sill]];
  const arches = [];
  for (const axle of axles) {
    const curve = (radius) => [
      [axle - radius - 0.01, sill],
      ...samples(18, (u) => [axle - radius * Math.cos(Math.PI * u), R + radius * Math.sin(Math.PI * u)]),
      [axle + radius + 0.01, sill],
    ];
    const rings = [0.355, 0.36, 0.374, 0.418, 0.431, 0.442].map(curve);
    arches.push(rings);
    stations.push(...rings.at(-1));
    if (axle < 0) stations.push(...samples(14, (t) => [mix(-0.9, 0.84, t), sill]));
  }
  stations.push([1.79, sill], [join, sill]);
  for (const s of sides) {
    const side = flank(s);
    patch(blue, stations.length - 1, section(0).length - 1, (_, v, i, j) => {
      const [z, cut] = stations[i], rows = section(z);
      // Only compress the rows below the crease as they cross an arch.
      const h = rows[z >= 0 ? 8 : 12][0];
      const y = rows[j][0] + (cut - sill) * clamp((h - rows[j][0]) / (h - sill));
      return [s * profile(rows, y), y, z];
    });
    patch(rubber, stations.length - 1, 1, (_, v, i) => {
      const [z, y] = stations[i];
      return [s * 0.559, mix(sill, y, v), z];
    });
    for (const rings of arches) {
      const n = rings[0].length - 1;
      patch(blue, n, rings.length - 1, (_, v, i, j) => {
        const [z, y] = rings[j][i], x = profile(section(z), y);
        const lip = 0.866 - 0.042 * clamp((0.3 - y) / 0.122);
        return [s * mix(x, lip, [0.65, 0.96, 1, 0.49, 0.14, 0][j]), y, z];
      });
      patch(rubber, n, 1, (_, v, i) => {
        const [z, y] = rings[0][i];
        const lip = 0.866 - 0.042 * clamp((0.3 - y) / 0.122);
        return [s * mix(mix(profile(section(z), y), lip, 0.65), 0.558, v), y, z];
      });
    }
    b.box(rubber, s * 0.66, 0.194, -0.032, 0.245, 0.038, 1.91);
    line(rubber, [[-0.987, 0.259], [0.917, 0.259]], 0.006, side, 0.009);
    for (const [lo, hi, curve] of [[-0.921, cowl, -0.03], [0.103, 0.146, -0.042]]) {
      line(rubber, samples(22, (u) => {
        const z = mix(lo, hi, u) + curve * bow(u);
        return [z, mix(0.256, belt(z), u)];
      }), 0.006, side, 0.005);
    }
    const jamb = [[0.256, 0.84], [0.353, 0.84], [0.434, 0.853], [0.51, 0.887],
      [0.578, 0.943], [0.645, 1.021], [0.706, 1.097], [0.805, 1.167], [belt(1.29), 1.29]];
    line(rubber, samples(32, (u) => {
      const y = mix(0.256, belt(1.29), u);
      return [profile(jamb, y), y];
    }), 0.006, side, 0.006);
    for (const z of [-0.054, 0.986]) {
      const y = 0.814 + 0.051 * z;
      oval(rubber, s * 0.84, y, z, 0.01, 0.045, 0.064);
      oval(nickel, s * 0.865, y, z, 0.022, 0.018, 0.099, 0.65);
      oval(nickel, s * 0.852, y, z + 0.091, 0.024, 0.02, 0.025);
      if (s < 0 && z < 0) oval(rubber, -0.877, y, z + 0.09, 0.003, 0.007, 0.007);
    }
    patch(printed, 2, 1, (u, v) => side(-1.17 + s * (0.5 - u) * 0.089, 0.771 + v * 0.029, 0.006), dena);
    if (s < 0) {
      const power = (x) => Math.sign(x) * Math.abs(x) ** 0.48;
      line(rubber, samples(28, (t) => [1.587 + 0.083 * power(Math.cos(2 * Math.PI * t)),
        0.691 + 0.076 * power(Math.sin(2 * Math.PI * t))]), 0.005, side, 0.006);
    }
  }
  b.box(rubber, 0, 0.253, 0, 1.122, 0.165, 4.263);

  // A developed distance across a bumper, bending through ninety degrees
  // onto the wing. All fascia details follow this same compound curvature.
  const nose = [[sill, 0.106], [0.203, 0.039], [0.238, 0.033], [0.255, 0.042],
    [0.32, 0.033], [0.395, 0.017], [0.465, 0.014], [0.541, 0.021],
    [0.558, 0.029], [0.661, 0.057], [0.735, 0.082], [0.82, 0.121]];
  const tail = [[sill, 0.164], [0.223, 0.101], [0.26, 0.07], [0.308, 0.042],
    [0.362, 0.02], [0.449, 0.002], [0.512, 0.006], [0.552, 0.017],
    [0.582, 0.039], [0.602, 0.059], [0.616, 0.064], [0.632, 0.045],
    [0.693, 0.042], [0.858, 0.054], [0.895, 0.065], [0.968, 0.074], [1.015, 0.103]];
  function face(end, d, y, out = 0) {
    const f = end < 0, a = Math.abs(d), t = Math.max(0, (a - 0.55) / (corner - 0.55)) * Math.PI / 2;
    const k = Math.sin(t), c = Math.cos(t);
    const x = Math.min(a, 0.55) + (W - 0.55) * k;
    const sweep = (f ? 0.052 : 0.026) * (a < 0.55 ? (a / 0.55) ** 2 : 1 + 1.127 * k);
    let setback = profile(f ? nose : tail, y);
    if (!f) {
      // Recess with sloping sides under the chrome boot release.
      const h = clamp((y - 0.665) / 0.196);
      setback += 0.031 * clamp((0.329 + h * 0.087 - a) / 0.036) * clamp(Math.min(h, 1 - h) * 10);
    }
    const w = profile(section(end * join), y);
    return [Math.sign(d) * (x + (w - W) * (x / W) ** 5 + k * out), y,
      end * (join + (L - join - setback - sweep + out) * c)];
  }
  const top = (e, d) => e < 0
    ? 0.758 + 0.062 * (d / corner) ** 2
    : mix(1.015, belt(join), (d / corner) ** 2);
  const edges = (e, v) => e < 0
    ? mix(cowl, -0.234, v) - 0.064 * bow(v)
    : mix(shelf, 0.764, v) + 0.059 * bow(v);
  function windowEdge(z, v, out = 0) {
    const x = rim(z) - 0.128 * v + 0.024 * bow(v);
    const y = mix(belt(z), H - 0.052 - 0.094 * (z - 0.235) ** 2, v) + 0.039 * bow(v);
    return [x + out, y, z];
  }
  function screen(e, u, v, out = 0) {
    const [w, y, z] = windowEdge(edges(e, v), v);
    return [w * u, y + (0.028 + 0.024 * v) * (1 - u * u) + 0.75 * out,
      z + e * ((0.083 - 0.049 * v + 0.024 * bow(v)) * (1 - u * u) + out)];
  }
  for (const e of sides) {
    const rows = (e < 0 ? nose : tail).map(([y]) => y);
    const outer = section(e * join).map(([y]) => y);
    if (e > 0) {
      rows.push(0.665, 0.685, 0.841, 0.861);
      outer.push(0.44, 0.51, 0.59, 0.7);
    } else rows.push(0.215, 0.278, 0.374, 0.498, 0.705);
    rows.sort((a, b) => a - b);
    outer.sort((a, b) => a - b);
    const n = 48;
    patch(blue, n, rows.length - 1, (u, v, i, j) => {
      const d = corner * (u * 2 - 1);
      // The last two columns roll onto the exact side contour at the join.
      const y = j === rows.length - 1 ? top(e, d) : mix(rows[j], outer[j], clamp((Math.abs(d) - 0.944) / 0.096));
      return face(e, d, y);
    });
    patch(rubber, n, 1, (u, v) => {
      const p = face(e, corner * (u * 2 - 1), sill);
      return [p[0], sill, mix(p[2], e * join, v)];
    });
    // Crown the hood and boot in both directions. Two creases flare out
    // from the grille corners and disappear into the scuttle.
    const deck = (d, v, up = 0) => {
      const p = face(e, d, top(e, d));
      const a = d / corner, u = mix(p[0] / rim(e * join), a, 0.41);
      const q = screen(e, u, 0);
      const z = mix(p[2], q[2], v);
      const t = Math.abs(a) - 0.39 - 0.195 * v;
      const ridge = 0.018 * Math.exp(-Math.abs(t) * (t > 0 ? 13 : 65));
      const bulge = e < 0 ? 0.033 - 0.015 * a ** 2 + ridge : 0.023 * (1 - a ** 2);
      return [mix(p[0], q[0], v) + a ** 9 * (rim(z) - mix(rim(e * join), rim(q[2]), v)),
        mix(p[1], q[1], v) + bulge * bow(v) + up, z];
    };
    patch(blue, n, 12, (u, v) => deck((2 * u - 1) * corner, v));
    for (const s of sides) {
      patch(rubber, 1, 14, (u, v) => {
        const a = e < 0 ? 0.812 + 0.109 * v : 0.889 + 0.046 * v;
        return deck(s * (a + 0.008 * u), v, 0.004);
      });
    }
    if (e < 0) patch(rubber, 40, 1, (u, v) => deck((2 * u - 1) * 0.818, 0.007 * v, 0.003));
  }

  const front = (d, y, off) => face(-1, d, y, off);
  const rear = (d, y, off) => face(1, d, y, off);
  const wing = (s, surface) => (d, y, off) => surface(s * d, y, off);
  function badge(surface, tile, x, y, w, h, depth, dir = 1) {
    patch(printed, 6, 3, (u, v) => surface(x + dir * (u - 0.5) * w, y + (v - 0.5) * h, depth), tile);
  }
  for (const e of sides) {
    const y = e < 0 ? 0.451 : 0.761, z = e < 0 ? 2.273 : 2.212;
    b.box(rubber, 0, y, e * (z - 0.013), 0.543, 0.129, 0.024);
    patch(printed, 1, 1, (u, v) => [0.52 * e * (u - 0.5), y + 0.11 * (v - 0.5), e * z], plate);
  }

  // Twin mesh intakes with a solid crosspiece carrying the plate.
  function grille(v) {
    return profile([[0.255, 0.397], [0.262, 0.414], [0.323, 0.457],
      [0.351, 0.451], [0.56, 0.38], [0.711, 0.321], [0.722, 0.313]], v);
  }
  patch(graphite, 16, 8, (u, v) => {
    const y = mix(0.255, 0.722, v);
    return front((2 * u - 1) * grille(y), y, 0.009);
  });
  for (const [lo, hi] of [[0.263, 0.396], [0.564, 0.712]]) {
    patch(printed, 18, 8, (u, v) => {
      const y = mix(lo, hi, v);
      return front((2 * u - 1) * (grille(y) - 0.004), y, 0.013);
    }, mesh);
  }
  badge(front, horse, 0, 0.639, 0.111, 0.113, 0.019, -1);
  for (const s of sides) {
    const f = wing(s, front);
    line(nickel, [[0, 0.717], [0.17, 0.717], [0.31, 0.717], [0.321, 0.712],
      [0.35, 0.64], [0.38, 0.564]], 0.011, f, 0.017);
    line(nickel, [[0, 0.26], [0.21, 0.26], [0.39, 0.26], [0.413, 0.267],
      [0.433, 0.288], [0.457, 0.324]], 0.01, f, 0.018);
    const lamp = (u, v, off) => {
      const d = mix(0.452 - 0.067 * v, 0.757 + 0.128 * v, u);
      const y = mix(0.574 + 0.022 * u, top(-1, d) - 0.009, v);
      return f(d, y, off);
    };
    patch(rubber, 14, 5, (u, v) => lamp(u, v, 0.008));
    patch(printed, 14, 6, (u, v) => lamp(0.024 + 0.951 * u, 0.04 + 0.92 * v, 0.012), head);
    patch(led, 12, 1, (u, v) => lamp(0.026 + 0.92 * u, 0.881 + 0.071 * v, 0.017));
    patch(led, 1, 4, (u, v) => lamp(0.026 + 0.042 * u, 0.21 + 0.673 * v, 0.017));
    patch(graphite, 10, 3, (u, v) => f(mix(0.422 + 0.03 * v, 0.772 + 0.016 * v, u),
      0.251 + 0.093 * v + 0.007 * u, 0.007));
    patch(printed, 6, 3, (u, v) => f(0.617 + 0.129 * u + 0.016 * v,
      0.271 + 0.061 * v, 0.013), clear);
    line(nickel, [[0.463, 0.27], [0.532, 0.27], [0.591, 0.27], [0.625, 0.305]], 0.013, f, 0.014);
  }

  // Swept trapezoidal lamp with an open, C-shaped light guide round the
  // fluted reverse lens, and five individual brake facets below it.
  for (const s of sides) {
    const r = wing(s, rear);
    const lamp = (u, v, off) => {
      const left = 0.42 + 0.145 * v + 0.021 * v ** 15;
      const right = 0.554 + 0.486 * (0.46 * Math.sqrt(v) + 0.54 * v);
      return r(mix(left, right, u), 0.632 + 0.282 * v + 0.019 * u ** 3, off);
    };
    patch(rubber, 14, 12, (u, v) => lamp(u, v, 0.008));
    patch(printed, 16, 14, (u, v) => lamp(0.022 + 0.949 * u, 0.02 + 0.956 * v, 0.012), ruby);
    const guide = (u, v, off) => {
      const x = 0.49 + v * 0.072;
      const right = 0.759 + v * 0.101 - 0.021 * (2 * v - 1) ** 8;
      return r(mix(x, right, u), 0.728 + 0.151 * v + 0.012 * u ** 2, off);
    };
    patch(lights, 12, 8, (u, v) => guide(u, v, 0.018), guideTint);
    patch(printed, 12, 6, (u, v) => guide(0.003 + u * (0.714 - 0.062 * (2 * v - 1) ** 6),
      0.225 + 0.517 * v, 0.022), clear);
    for (let i = 0; i < 5; i++)
      patch(lights, 2, 1, (u, v) => r(0.469 + 0.041 * i + 0.029 * u + 0.02 * v,
        0.676 + 0.032 * v + 0.0023 * i, 0.018), guideTint);
    line(rubber, [[0, 0.618], [0.19, 0.618], [0.36, 0.618], [0.399, 0.62], [0.42, 0.634],
      [0.467, 0.727], [0.525, 0.837], [0.565, 0.903]], 0.007, r, 0.009);
    line(rubber, [[0.767, 0.732], [0.803, 0.685], [0.848, 0.636],
      [0.903, 0.601], [0.951, 0.59], [1.04, 0.584]], 0.005, r, 0.007);
    line(rubber, [[join, 0.584], [1.781, 0.584], [1.72, 0.565], [1.65, 0.531]],
      0.005, flank(s), 0.005);
    for (const x of [0.27, 0.708]) {
      patch(rubber, 14, 1, (u, v) => r(x + (0.012 + v * 0.004) * Math.cos(2 * Math.PI * u),
        0.493 + (0.012 + v * 0.004) * Math.sin(2 * Math.PI * u), 0.005));
    }
  }
  // Chrome release, lock, camera, lettering and central low fog lamp.
  patch(nickel, 18, 4, (u, v) => rear((u - 0.5) * (0.825 - 0.036 * v),
    0.846 + 0.037 * v, 0.012 + 0.01 * bow(v)));
  b.box(rubber, 0, 0.833, 2.216, 0.057, 0.019, 0.043);
  oval(nickel, 0.308, 0.795, 2.197, 0.014, 0.014, 0.009);
  badge(rear, horse, 0, 0.943, 0.093, 0.091, 0.008);
  badge(rear, ikco, -0.469, 0.928, 0.127, 0.037, 0.006);
  badge(rear, dena, 0.465, 0.93, 0.136, 0.058, 0.006);
  patch(graphite, 24, 6, (u, v) => {
    const x = 2 * u - 1;
    return rear(x * (0.762 - 0.077 * v), sill + v * (0.118 - 0.041 * x ** 10), 0.01);
  });
  patch(printed, 6, 3, (u, v) => rear(0.187 * (u - 0.5), 0.222 + 0.052 * v, 0.017), ruby);
  b.add(nickel, new T.CylinderGeometry(0.039, 0.04, 0.221, 16, 1, true), -0.571, 0.178, 2.059, Math.PI / 2);
  oval(rubber, -0.571, 0.178, 2.154, 0.037, 0.037, 0.005);

  // Glazed cabin with actual openings, rolled A and C pillars and an
  // arrow-shaped quarter light. All panes meet at shared curved edges.
  for (const s of sides) {
    const pane = (u, v, d = 0) => screen(s, u, v, d);
    const width = s < 0 ? 0.926 : 0.872;
    patch(tint, 20, 9, (u, v) => pane(width * (2 * u - 1), mix(0.042, 0.957, v)));
    for (const k of sides) {
      patch(blue, 4, 10, (u, v) => pane(k * mix(width + 0.014, 1, u), v));
      patch(rubber, 1, 10, (u, v) => pane(k * (width + 0.014 * u), v));
    }
    for (const lo of [0, 0.957])
      patch(rubber, 20, 1, (u, v) => pane((2 * u - 1) * width, lo + 0.043 * v));
    if (s < 0) {
      for (const x of [-0.846, -0.035])
        patch(rubber, 8, 1, (u, v) => pane(x + 0.787 * u, 0.064 + 0.058 * u + 0.017 * v, 0.008));
    } else {
      for (let i = 0; i < 10; i++)
        patch(graphite, 18, 1, (u, v) => pane((2 * u - 1) * 0.858,
          0.106 + 0.079 * i + v * 0.0027, -0.003));
    }

    const side = (z, v, out = 0) => {
      const [x, y] = windowEdge(z, v, out);
      return [s * x, y, z];
    };
    const a = (v) => edges(-1, v), c = (v) => edges(1, v);
    const left = (v) => a(v) + 0.092 + 0.092 * v ** 15;
    const right = (v) => profile([[0.051, 1.008], [0.077, 1.057], [0.425, 1.209],
      [0.457, 1.209], [0.841, 0.845], [0.9, 0.758], [0.924, 0.68]], v);
    const pillar = (v) => 0.138 + 0.121 * v;
    const quarter = (v) => 0.96 - 0.249 * v;
    const lo = 0.051, hi = 0.898;
    for (const [v0, v1] of [[0, lo], [hi, 1]]) {
      patch(blue, 20, 2, (u, t) => {
        const v = mix(v0, v1, t);
        return side(mix(a(v), c(v), u), v);
      });
    }
    function strip(mat, from, to, n) {
      patch(mat, n, 13, (u, t) => {
        const v = mix(lo, hi, t);
        return side(mix(from(v), to(v), u), v);
      });
    }
    strip(blue, a, left, 2);
    strip(blue, right, c, 4);
    strip(tint, left, (v) => pillar(v) - 0.046, 7);
    strip(rubber, (v) => pillar(v) - 0.046, (v) => pillar(v) + 0.06, 3);
    strip(tint, (v) => pillar(v) + 0.06, quarter, 6);
    strip(rubber, quarter, (v) => quarter(v) + 0.026, 1);
    strip(tint, (v) => quarter(v) + 0.026, right, 2);
    for (const [mat, w, d] of [[rubber, 0.022, 0.004], [nickel, 0.01, 0.008]]) {
      for (const v of [lo, hi])
        patch(mat, 16, 1, (u, k) => side(mix(left(v), right(v), u), v + w * (k - 0.5) * 2.25, d));
      for (const end of [left, right])
        patch(mat, 1, 13, (u, t) => {
          const v = mix(lo, hi, t);
          return side(end(v) + w * 1.8 * (u - 0.5), v, d);
        });
    }
    patch(rubber, 1, 12, (u, v) => side(pillar(v) + u * 0.007, v, 0.003));
    patch(rubber, 1, 12, (u, v) => side(c(v) - 0.276 + 0.127 * v + 0.031 * Math.sin(4 * Math.PI * v) + u * 0.007, v, 0.004));
    // Mirror foot, painted cap, repeater and inset silver glass.
    b.rod(rubber, [s * 0.778, 0.984, -0.759], [s * 0.948, 1.013, -0.694], 0.032);
    oval(rubber, s * 0.957, 1.032, -0.696, 0.112, 0.065, 0.066, 0.76);
    oval(blue, s * 0.959, 1.051, -0.712, 0.115, 0.055, 0.063, 0.8);
    oval(nickel, s * 0.96, 1.039, -0.641, 0.097, 0.049, 0.015, 0.64);
    patch(printed, 8, 1, (u, v) => {
      const a = (u - 0.35) * Math.PI;
      return [s * (0.959 + 0.115 * Math.sin(a)), 1.024 + v * 0.011, -0.711 - 0.066 * Math.cos(a)];
    }, clear);
  }
  function roof(u, v, up = 0) {
    const p = screen(-1, u, 1), q = screen(1, u, 1);
    const z = mix(edges(-1, 1), edges(1, 1), v);
    return [windowEdge(z, 1)[0] * u, windowEdge(z, 1)[1] + 0.052 * (1 - u * u) + up, mix(p[2], q[2], v)];
  }
  patch(blue, 22, 14, (u, v) => roof(2 * u - 1, v));
  for (const s of sides)
    patch(rubber, 1, 12, (u, v) => roof(s * (0.929 + 0.014 * u), v, 0.003));
  patch(rubber, 14, 6, (u, v) => roof((2 * u - 1) * 0.733, 0.098 + 0.472 * v, 0.004));
  patch(tint, 14, 6, (u, v) => roof((2 * u - 1) * 0.717, 0.109 + 0.45 * v, 0.008));
  oval(graphite, 0, 1.443, 0.673, 0.044, 0.02, 0.086);
  for (const s of sides)
    b.quad(blue, [s * 0.032, 1.451, 0.601], [s * 0.032, 1.447, 0.742],
      [0, 1.515, 0.736], [0, 1.515, 0.709]);
  b.quad(blue, [-0.032, 1.447, 0.742], [0.032, 1.447, 0.742], [0, 1.515, 0.736], [0, 1.515, 0.736]);
  b.quad(blue, [0.032, 1.451, 0.601], [-0.032, 1.451, 0.601], [0, 1.515, 0.709], [0, 1.515, 0.709]);

  // Dashboard, rear-view mirror, bucket seats and the parcel shelf visible
  // through the smoke glass. The high stop light uses the same brake circuit.
  b.box(rubber, 0, 0.813, -0.794, 1.492, 0.238, 0.421);
  b.box(graphite, 0, 0.939, 1.293, 1.48, 0.11, 0.507);
  for (const s of sides) {
    b.box(rubber, 0.735 * s, 0.699, 0.254, 0.076, 0.468, 2.31);
    for (const z of [0.111, 1.019]) {
      oval(graphite, 0.386 * s, 0.83, z, 0.265, 0.241, 0.094, 0.57);
      oval(rubber, 0.386 * s, z < 1 ? 1.136 : 1.08, z + 0.037, 0.123, 0.105, 0.072, 0.56);
    }
  }
  b.add(rubber, new T.TorusGeometry(0.171, 0.019, 6, 24), -0.371, 0.914, -0.551, -0.42);
  b.box(graphite, -0.371, 0.904, -0.551, 0.313, 0.042, 0.049);
  b.box(rubber, 0, 1.296, -0.354, 0.231, 0.064, 0.033);
  b.box(rubber, 0, 1.361, -0.352, 0.022, 0.08, 0.018);
  b.box(graphite, 0, 1.017, 1.374, 0.325, 0.045, 0.145);
  patch(lights, 1, 1, (u, v) => [0.303 * (u - 0.5), 1.014 + 0.02 * v, 1.453], guideTint);

  return { body: b.finish(), lights };
}
