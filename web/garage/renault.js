import * as T from '../vendor/three.module.min.js';
import { BodyBatch } from './batch.js';

// First-series, five-door R5. The rear suspension's two offset torsion bars
// gave these cars slightly different left and right wheelbases; use the mean.
export const spec = {
  name: 'SAIPA Renault 5',
  L: 1.761,
  W: 0.763,
  H: 1.41,
  R: 0.274,
  axles: [-1.118, 1.312],
  rim: 2,
  accel: 4.35,
};

const sides = [-1, 1],
  mix = (a, b, t) => a + (b - a) * t,
  sat = (t) => Math.min(1, Math.max(0, t)),
  bow = (t) => 4 * t * (1 - t),
  inset = (t) => 1 - Math.sqrt(1 - (1 - sat(t)) ** 2);

// One small sheet for both registrations, the cast badges, cloth and optics.
// The clear fluted lens doubles as the brake light's emission mask.
const tiles = {
  plate: [0, 0, 768, 164],
  renault: [768, 0, 256, 64],
  saipa: [768, 64, 256, 64],
  head: [0, 164, 384, 260],
  clear: [384, 164, 192, 172],
  amber: [576, 164, 192, 172],
  ruby: [768, 164, 256, 172],
  cloth: [384, 336, 640, 176],
};

function atlas() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const c = canvas.getContext('2d');
  function fill(color, ...rect) {
    c.fillStyle = color;
    c.fillRect(...rect);
  }
  function print(text, x, y, w, size, color, face = 'Arial') {
    c.font = `bold ${size}px ${face}, sans-serif`;
    c.fillStyle = color;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(text, x, y, w);
  }
  const ink = '#15171b';
  fill(ink, 0, 0, 1024, 512);
  fill('#fbfaf1', 7, 7, 754, 150);
  fill('#1045a3', 7, 7, 79, 150);
  for (const [i, color] of ['#129553', 'white', '#d92332'].entries())
    fill(color, 16, 21 + i * 13, 61, 13);
  print('I.R.', 46, 104, 60, 22, 'white');
  print('IRAN', 46, 132, 65, 24, 'white');
  print('۵۲', 171, 83, 136, 123, ink, 'Vazir');
  print('س', 306, 83, 109, 112, ink, 'Vazir');
  print('۳۷۵', 484, 83, 220, 123, ink, 'Vazir');
  fill(ink, 614, 6, 6, 152);
  print('ایران', 690, 34, 111, 44, ink, 'Vazir');
  print('۱۱', 690, 107, 114, 94, ink, 'Vazir');
  for (const [i, text] of ['RENAULT 5', 'S A I P A'].entries()) {
    fill('#98999a', 771, 3 + 64 * i, 250, 58);
    fill('#191a1d', 774, 6 + 64 * i, 244, 52);
    print(text, 896, 34 + 64 * i, 226, 42, '#e1e1dc');
  }
  for (const key of ['head', 'clear', 'amber', 'ruby']) {
    const [x, y, w, h] = tiles[key];
    c.save();
    c.translate(x, y);
    const gradient = c.createLinearGradient(0, 0, 0, h);
    const colors = {
      head: ['#6c777f', '#edece2', '#a8afb1', '#fffdeb', '#939796'],
      clear: ['#545459', '#d6d5cb', '#fff', '#a9a7a5', '#474244'],
      amber: ['#b73700', '#ffca28', '#ff9c02', '#ff7300', '#ab3504'],
      ruby: ['#620517', '#f33035', '#d90a25', '#b8091a', '#520414'],
    }[key];
    colors.forEach((v, i) => gradient.addColorStop(i / 4, v));
    fill(gradient, 0, 0, w, h);
    const bulb = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, h * 0.47);
    bulb.addColorStop(0, '#fffcebeb');
    bulb.addColorStop(0.25, '#fff2ce70');
    bulb.addColorStop(0.68, '#341d1719');
    bulb.addColorStop(0.88, '#fff9e833');
    bulb.addColorStop(1, '#1b0e1400');
    c.globalAlpha = key === 'amber' || key === 'ruby' ? 0.4 : 0.88;
    fill(bulb, 0, 0, w, h);
    c.globalAlpha = 1;
    if (key === 'head') {
      fill('#64687250', 11, 50, w - 22, 6);
      fill('#4b515950', 12, 179, w - 24, 4);
      fill('#fffcf1c0', 13, 184, w - 26, 6);
      fill('#71695645', 20, h - 54, w - 40, 35);
      fill('#fffdfa85', 39, 68, 87, 6);
    }
    for (let j = 0; j < w; j += 8) {
      fill('#0e0e1e35', j, 0, 2, h);
      fill('#fff6e441', j + 2, 0, 1.5, h);
    }
    for (let j = 0; j < h; j += key === 'head' ? 23 : 8) fill('#fffcec45', 0, j, w, 2);
    fill('#fffcecaa', 3, 5, w - 6, 5);
    c.restore();
  }
  fill('#b97949', ...tiles.cloth);
  for (let i = 0; i < 640; i += 32) {
    fill('#40252677', 384 + i, 336, 12, 176);
    fill('#efcc92', 389 + i, 336, 2, 176);
  }
  for (let i = 0; i < 176; i += 16) {
    fill('#46242077', 384, 336 + i, 640, 6);
    fill('#f7d8a87a', 384, 338 + i, 640, 1);
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function build() {
  const b = new BodyBatch(), map = atlas();
  const finish = (color, roughness, metalness = 0, options = {}) =>
    new T.MeshStandardMaterial({ color, roughness, metalness, side: T.DoubleSide, ...options });
  const paint = finish(0xff6c12, 0.2, 0.28),
    rubber = finish(0x171719, 0.76),
    trim = finish(0x343539, 0.45, 0.09),
    resin = finish(0x797977, 0.39, 0.24),
    bright = finish(0xd0d1cb, 0.21, 0.74),
    vinyl = finish(0x7f4e31, 0.74),
    enamel = finish(0xffffff, 0.33, 0.15, { map }),
    glass = finish(0x274351, 0.085, 0.45, {
      transparent: true, opacity: 0.56, depthWrite: false, forceSinglePass: true,
    }),
    lights = finish(0xc70c19, 0.2, 0.16, {
      map, emissive: 0xd10a03, emissiveMap: map, emissiveIntensity: 0.6,
    });

  // Give each stamped panel its own smooth normals. Shared surface functions
  // let the seals, inset lamps, seams and embellishers follow the metal.
  function patch(mat, nx, ny, surface, tile) {
    const positions = [], uv = [], indices = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
      const u = i / nx, v = j / ny;
      positions.push(...surface(u, v, i, j));
      if (tile) {
        const [x, y, w, h] = tiles[tile];
        uv.push((x + 2 + u * (w - 4)) / 1024, 1 - (y + 2 + (1 - v) * (h - 4)) / 512);
      }
      if (i && j) {
        const k = j * (nx + 1) + i;
        indices.push(k - nx - 2, k - nx - 1, k, k - nx - 2, k, k - 1);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    if (tile) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    g.setIndex(indices);
    b.add(mat, g);
  }
  function strip(mat, surface, x0, x1, y0, y1, depth, nx = 10, ny = 1, tile) {
    patch(mat, nx, ny, (u, v) => surface(mix(x0, x1, u), mix(y0, y1, v), depth), tile);
  }
  function seam(surface, path, width = 0.006, depth = 0.004, mat = rubber) {
    patch(mat, path.length - 1, 1, (_, v, i) => {
      const p = path[Math.max(0, i - 1)], q = path[Math.min(i + 1, path.length - 1)];
      const dx = q[0] - p[0], dy = q[1] - p[1];
      const t = width * (v - 0.5) / Math.hypot(dx, dy);
      return surface(path[i][0] - dy * t, path[i][1] + dx * t, depth);
    });
  }
  function oval(mat, x, y, z, w, h, d) {
    b.add(mat, new T.SphereGeometry(1, 12, 7).scale(w, h, d), x, y, z);
  }
  // A rounded panel with a rolled edge. Coordinates are in the host
  // surface's chart, so even the lamp edges turn around the corners.
  function stamp(surface, x, y, w, h, depth, mat, tile, rim = rubber, radius = 0.014) {
    const r = Math.min(radius, h * 0.4, w * 0.3);
    const nx = w > 0.35 ? 8 : 4, ny = h > 0.2 ? 10 : 8;
    const point = (u, a, t) => {
      const v = 0.5 - 0.5 * Math.cos(Math.PI * a);
      const cut = r * inset(Math.min(v, 1 - v) * h / r);
      return surface(x + (u - 0.5) * (w - 2 * cut - 0.012 * t),
        y + (v - 0.5) * (h - 0.01 * t), depth + 0.009 * t);
    };
    for (const edge of [0, 1]) {
      patch(rim, nx, 1, (u, v) => point(u, edge, v));
      patch(rim, ny, 1, (u, v) => point(edge, u, v));
    }
    patch(mat, nx, ny, (u, v) => point(u, v, 1), tile);
  }

  // Below the waist the hatch has a sharp shoulder and a near-vertical
  // closing panel. Above it the glass continues the slope of the number plate.
  const F = -1.582, A = -0.666, B = 0.19, C = 1.398, E = 1.612;
  const tuck = (z) => (E - C) * sat((z - 1.04) / (E - 1.04));
  const belt = (z) => z < A
    ? 0.744 + 0.143 * sat((z - F) / (A - F)) ** 0.64
    : mix(0.887, 0.914, (z - tuck(z) - A) / (C - A));
  const width = (z, y) => {
    const top = sat((y - 0.496) / (belt(z) - 0.496));
    const roll = 0.041 * sat((0.407 - y) / 0.22) ** 2;
    const taper = 0.023 * (Math.abs(z) / 1.612) ** 8;
    const crease = 0.006 * sat(1 - Math.abs(y - 0.493) / 0.057);
    return 0.755 - roll + crease - 0.054 * (0.4 * top + 0.6 * top ** 4) - taper * (1 - top);
  };
  const flank = (s) => (z, y, d = 0) => [
    s * (width(z, y) + d), y,
    z - tuck(z) * sat((y - 0.61) / (belt(z) - 0.61)),
  ];
  const backCurve = (u) => 0.026 * (1 - u * u) + 0.05 * (1 - u ** 12);
  const rear = (u, y, d = 0) => [
    u * width(E, y), y, E - (E - C) * sat((y - 0.61) / 0.304) + backCurve(u) + d,
  ];
  const nose = (u, y, d = 0) => [
    u * width(F, y), y,
    F - (0.064 + 0.032 * sat((0.785 - y) / 0.34)) * (1 - 0.36 * u ** 2 - 0.64 * u ** 12) - d,
  ];
  strip(paint, rear, -1, 1, 0.443, 0.61, 0, 32, 3);
  strip(paint, rear, -1, 1, 0.61, 0.914, 0, 32, 6);
  const crown = (u) => 0.026 * (1 - u * u) + 0.015 * (1 - u ** 10);
  const hoodY = (z, u) => belt(z) + crown(u);
  patch(paint, 32, 8, (u, v) => nose(2 * u - 1, mix(0.416, hoodY(F, 2 * u - 1), v)));
  const hood = (u, z, d = 0) => {
    const t = (z - F) / (A - F);
    const noseZ = nose(u, hoodY(F, u))[2];
    return [u * 0.701, hoodY(z, u) + d, mix(noseZ, A - 0.065 * (1 - u * u), t)];
  };
  patch(paint, 32, 14, (u, v) => hood(2 * u - 1, mix(F, A, v ** 1.6)));
  for (const s of sides) {
    patch(trim, 1, 14, (u, v) => hood(s * (0.832 + 0.007 * u - v * 0.039),
      mix(F, A, v ** 1.6), 0.0025));
    for (let j = 0; j < 3; j++)
      strip(rubber, hood, 0.34 * s, 0.677 * s, A - 0.073 + 0.018 * j, A - 0.064 + 0.018 * j, 0.004);
  }
  strip(trim, hood, -1, 1, A - 0.089, A - 0.084, 0.003, 32);

  // Deliberately dissimilar openings: a full front wheel arch and the
  // distinctive nearly level, cropped rear arch of the original R5.
  const frontCut = [
    [F, 0.424], [-1.566, 0.427], [-1.531, 0.429], [-1.47, 0.431], [-1.406, 0.45], [-1.365, 0.494],
    [-1.319, 0.54], [-1.267, 0.574], [-1.21, 0.598], [-1.15, 0.61],
    [-1.09, 0.611], [-1.03, 0.601], [-0.967, 0.577], [-0.915, 0.543],
    [-0.874, 0.505], [-0.841, 0.458], [-0.816, 0.404], [-0.799, 0.344],
    [-0.793, 0.277], [-0.79, 0.19],
  ];
  const backCut = [
    [0.971, 0.19], [0.976, 0.31], [0.985, 0.391], [1.009, 0.459],
    [1.042, 0.51], [1.082, 0.545], [1.129, 0.564], [1.185, 0.573],
    [1.27, 0.576], [1.356, 0.575], [1.437, 0.57], [1.498, 0.56],
    [1.538, 0.539], [1.568, 0.511], [E, 0.464],
  ];
  const stations = [...frontCut, ...[-0.74, A, -0.5, -0.2, B, 0.51, 0.76, 0.93]
    .map((z) => [z, 0.19]), ...backCut];
  b.box(rubber, 0, 0.232, 0.025, 1.056, 0.11, 3.2);
  for (const s of sides) {
    const side = flank(s);
    patch(paint, stations.length - 1, 12, (_, v, i) => {
      const [z, low] = stations[i];
      return side(z, mix(low, belt(z), v));
    });
    patch(rubber, stations.length - 1, 1, (_, v, i) => {
      const [z, low] = stations[i];
      return side(z, low, -0.258 * v);
    });
    for (const cut of [frontCut, backCut]) {
      patch(paint, cut.length - 1, 3, (_, v, i) => {
        const p = cut[Math.max(0, i - 1)], q = cut[Math.min(cut.length - 1, i + 1)];
        const dz = q[0] - p[0], dy = q[1] - p[1], k = v * 0.038 / Math.hypot(dz, dy);
        return side(cut[i][0] - dy * k, cut[i][1] + dz * k, 0.002 + 0.015 * (1 - v * v));
      });
      patch(trim, cut.length - 1, 1, (_, v, i) => side(...cut[i], 0.017 - 0.027 * v));
      const start = cut[0][0], end = cut.at(-1)[0];
      b.box(rubber, s * 0.51, 0.422, (start + end) / 2, 0.05, 0.47, end - start);
    }
    const joins = [
      [[A, 0.887], [-0.669, 0.822], [-0.658, 0.72], [-0.63, 0.575],
        [-0.615, 0.493], [-0.606, 0.442], [-0.596, 0.278]],
      [[B, belt(B)], [0.194, 0.821], [0.199, 0.74], [0.213, 0.553],
        [0.216, 0.493], [0.219, 0.44], [0.23, 0.278]],
      [[1.035, belt(1.035)], [1.052, 0.824], [1.052, 0.755], [1.029, 0.69],
        [0.97, 0.577], [0.936, 0.493], [0.92, 0.45], [0.881, 0.278]],
    ];
    for (const points of joins) seam(side, points);
    strip(rubber, side, -0.596, 0.881, 0.275, 0.281, 0.004);
    strip(bright, side, -0.78, 0.965, 0.221, 0.231, 0.005);
    // Three separate ribbed protector panels, with a reveal at each door.
    for (const [left, right, slope] of [[-0.779, -0.606, 0], [-0.591, 0.211, 0], [0.226, 0.872, 0.041]]) {
      const moulding = (u, v, d) => side(mix(left, right + v * slope, u), 0.31 + v * 0.146, d);
      patch(resin, 5, 6, (u, v) => moulding(u, v, 0.006 + 0.014 * bow(v) ** 0.4));
      strip(bright, moulding, 0, 1, 0.922, 0.973, 0.016, 4);
      for (let i = 0; i < 5; i++) {
        const t = 0.14 + i * 0.139;
        strip(trim, moulding, 0.016, 0.984, t, t + 0.033, 0.021, 4);
      }
    }
    for (const [i, z] of [0.07, 0.908].entries()) {
      const y = 0.801 + 0.011 * i;
      const [x] = side(z, y);
      oval(trim, x, y, z, 0.012, 0.041, 0.052);
      for (const p of [-0.055, 0.055])
        b.box(rubber, x + s * 0.014, y, z + p, 0.034, 0.022, 0.024);
      b.box(trim, x + s * 0.033, y, z, 0.022, 0.027, 0.146);
      b.box(bright, x + s * 0.044, y + 0.008, z, 0.004, 0.006, 0.131);
      if (!i) {
        const p = side(z + 0.032, y - 0.068, 0.003);
        oval(bright, ...p, 0.008, 0.016, 0.016);
        b.box(rubber, p[0] + s * 0.008, p[1], p[2], 0.003, 0.012, 0.003);
      }
    }
  }
  const filler = flank(1)(1.466, 0.627, 0.005);
  oval(rubber, ...filler, 0.013, 0.054, 0.054);
  oval(bright, filler[0] + 0.009, filler[1], filler[2], 0.011, 0.043, 0.043);
  b.rod(trim, [0.764, 0.623, filler[2] - 0.023], [0.764, 0.631, filler[2] + 0.023], 0.005);

  // The roof, four door frames and both end screens all share their edges.
  const frontZ = (v) => mix(A, -0.252, v) - 0.012 * bow(v);
  const rearZ = (v) => mix(C, 1.102, v);
  const roofW = (v) => 0.701 - 0.078 * v - 0.039 * v * v;
  const sideY = (z, v) => mix(mix(0.887, 0.914, (z - frontZ(v)) / (rearZ(v) - frontZ(v))), 1.357, v);
  const roofCrown = (u) => 0.017 * (2 - u * u - u ** 12);
  const roof = (u, v, d = 0) => [
    u * roofW(1),
    1.357 + roofCrown(u) + 0.019 * (1 - u ** 6) * (1 - (2 * v - 1) ** 8) + d,
    mix(frontZ(1) - 0.065 * (1 - u * u), rearZ(1) + backCurve(u), v),
  ];
  patch(paint, 24, 12, (u, v) => roof(2 * u - 1, v));
  const screen = (s) => (u, v, d = 0) => {
    const z = s > 0 ? rearZ(v) : frontZ(v);
    return [roofW(v) * u, sideY(z, v) + mix(s > 0 ? 0 : crown(u), roofCrown(u), v),
      z + s * (d + (s > 0 ? backCurve(u) : 0.065 * (1 - u * u)) + 0.017 * bow(v) * (1 - u * u))];
  };
  // Glazed openings, not dark decals: the inner cut edges carry concentric
  // rubber and brightwork lips. Cluster the rows at the corner radii.
  function windowPanel(surface, left, right, bottom, top, radius, nx) {
    const t = (v) => 0.5 - 0.5 * Math.cos(Math.PI * v);
    const uv = (u, v, k) => {
      const cut = radius * inset(Math.min(v, 1 - v) / 0.121);
      return [mix(left + cut + k * 0.29 * radius, right - cut - k * 0.29 * radius, u),
        mix(bottom + 0.032 * k, top - 0.032 * k, v)];
    };
    const point = (u, v, k, depth) => surface(...uv(u, v, k), depth);
    for (const edge of [0, 1]) {
      patch(paint, nx, 2, (u, v) => surface(u, mix(edge, edge ? top : bottom, v), 0));
      patch(paint, 5, 16, (u, v) => {
        const [x, y] = uv(edge, t(v), 0);
        return surface(mix(edge, x, u), y, 0);
      });
      for (const [mat, lo, hi, d0, d1] of [
        [rubber, 0, 0.44, 0, 0.01], [bright, 0.44, 0.66, 0.01, 0.01], [rubber, 0.66, 1, 0.01, 0.002],
      ]) {
        patch(mat, nx, 1, (u, v) => point(u, edge, mix(lo, hi, v), mix(d0, d1, v)));
        patch(mat, 16, 1, (u, v) => point(edge, t(u), mix(lo, hi, v), mix(d0, d1, v)));
      }
    }
    patch(glass, nx, 16, (u, v) => point(u, t(v), 1, 0.002));
  }
  for (const s of sides) {
    const pane = screen(s);
    const limit = s > 0 ? 0.745 : 0.939;
    windowPanel((u, v, d) => pane(2 * u - 1, v, d), (1 - limit) / 2, (1 + limit) / 2,
      s > 0 ? 0.032 : 0.038, 0.931, 0.04, 24);
    const divider = (v) => B - 0.072 * v;
    const rearDoor = (v) => 1.035 - 0.141 * v;
    const side = (z, v, d) => [s * (roofW(v) + d), sideY(z, v), z];
    for (const [left, right] of [[frontZ, divider], [divider, rearDoor]]) {
      windowPanel((u, v, d) => side(mix(left(v), right(v), u), v, d),
        0.048, 0.955, 0.022, 0.93, 0.065, 10);
      patch(trim, 1, 10, (u, v) => side(right(v) + (u - 0.5) * 0.007, v, 0.004));
    }
    patch(paint, 5, 10, (u, v) => side(mix(rearDoor(v), rearZ(v), u), v, 0));
    strip(bright, side, A, C, 0.004, 0.022, 0.005);
    b.rod(bright, side(frontZ(1), 1, 0.005), side(rearZ(1), 1, 0.005), 0.008);
    b.rod(trim, side(frontZ(1), 1, 0), side(rearZ(1), 1, 0), 0.009);
    // Door-mounted mirror with a folded stem and a slightly toed-in face.
    const base = side(-0.541, 0.04, 0);
    b.rod(trim, base, [s * 0.802, 0.965, -0.512], 0.015);
    b.rod(bright, base, [s * 0.805, 0.971, -0.512], 0.009);
    const mirror = (u, v, d) => [s * (0.833 + u), 0.99 + v, -0.52 + u * 0.25 + d];
    stamp(mirror, 0, 0, 0.16, 0.105, -0.016, trim, null, trim, 0.028);
    stamp(mirror, 0, 0, 0.154, 0.1, -0.006, bright, null, rubber, 0.024);
  }
  const wind = screen(-1), hatch = screen(1);
  for (const u of [-0.32, 0.43]) {
    b.rod(rubber, wind(u, 0.048, 0.021), wind(u - 0.295, 0.126, 0.023), 0.007);
    patch(rubber, 8, 1, (v, w) => wind(u - 0.545 + 0.59 * v, 0.166 - 0.052 * v + 0.02 * w, 0.017));
  }
  for (let i = 0; i < 9; i++) {
    const h = 0.16 + 0.08 * i;
    strip(vinyl, hatch, -0.707, 0.707, h, h + 0.0038, -0.004, 16);
  }
  oval(trim, ...hatch(0.015, 0.016, 0.018), 0.025, 0.018, 0.022);
  b.rod(rubber, hatch(0.015, 0.016, 0.032), hatch(0.293, 0.139, 0.036), 0.009);
  patch(rubber, 10, 1, (u, v) => hatch(0.03 + 0.624 * u, 0.121 + 0.032 * u + 0.024 * v, 0.023));
  strip(trim, roof, -0.81, 0.81, 0.977, 0.982, 0.003, 20);

  // Renault's vertical tail lamp and extractor form a single slash on
  // either side of the lifting panel, continuing above the waist line.
  for (const s of sides) {
    const x = 0.898 * s;
    strip(rubber, rear, 0.792 * s, 0.802 * s, 0.459, 0.61, 0.004, 1, 4);
    strip(rubber, rear, 0.792 * s, 0.802 * s, 0.61, 0.914, 0.004, 1, 6);
    strip(trim, hatch, 0.792 * s, 0.802 * s, 0, 1, 0.004, 1, 10);
    stamp(rear, x, 0.758, 0.191, 0.298, 0.006, rubber, null, rubber);
    stamp(rear, x, 0.697, 0.177, 0.158, 0.016, lights, 'clear', trim);
    stamp(rear, x, 0.835, 0.177, 0.124, 0.016, enamel, 'amber', trim);
    for (const y of [0.651, 0.789, 0.871]) oval(trim, ...rear(s * 0.863, y, 0.027), 0.005, 0.005, 0.005);
    stamp(hatch, x, 0.466, 0.145, 0.907, 0.003, rubber, null, bright, 0.033);
    for (let k = 0; k < 23; k++) {
      const v = 0.045 + 0.0374 * k;
      strip(trim, hatch, 0.842 * s, 0.954 * s, v, v + 0.012, 0.014, 4);
    }
    stamp(rear, s * 0.594, 0.64, 0.298, 0.045, 0.005, enamel, s < 0 ? 'renault' : 'saipa', trim, 0.005);
  }
  stamp(rear, 0, 0.754, 0.893, 0.178, 0.001, paint, null, paint, 0.028);
  function plate(surface, x, y, w, h, depth) {
    stamp(surface, x, y, w + 0.02, h + 0.013, depth, trim);
    strip(enamel, surface, x - w / 2, x + w / 2, y - h / 2, y + h / 2, depth + 0.011, 16, 3, 'plate');
    for (const s of sides) oval(resin, ...surface(x + s * w * 0.34, y, depth + 0.012), 0.004, 0.004, 0.004);
  }
  plate(rear, 0, 0.754, 0.727, 0.105, 0.013);
  for (const s of sides) {
    stamp(rear, s * 0.467, 0.759, 0.15, 0.099, 0.009, trim, null, rubber, 0.023);
    stamp(rear, s * 0.481, 0.759, 0.1, 0.079, 0.023, enamel, 'clear', trim);
  }
  oval(trim, 0, 0.558, 1.693, 0.03, 0.027, 0.021);
  oval(bright, 0, 0.558, 1.701, 0.02, 0.019, 0.02);
  b.box(rubber, 0, 0.558, 1.721, 0.003, 0.02, 0.003);
  strip(rubber, rear, -0.117, 0.117, 0.48, 0.505, 0.007);
  strip(bright, rear, -0.098, 0.098, 0.5, 0.506, 0.012);

  // Rectangular Cibié-style lamps above two finely slatted grille openings.
  for (const [w, lo, hi] of [[0.964, 0.449, 0.532], [0.573, 0.53, 0.612]]) {
    strip(rubber, nose, -w, w, lo, hi, 0.005, 24);
    for (let i = 0; i < 4; i++) {
      const y = lo + i * 0.019;
      strip(trim, nose, -w, w, y, y + 0.006, 0.012, 24);
    }
    strip(bright, nose, -w, w, lo, lo + 0.009, 0.015, 24);
  }
  for (const s of sides) {
    stamp(nose, s * 0.756, 0.635, 0.4, 0.217, 0.006, bright, null, rubber, 0.033);
    stamp(nose, s * 0.756, 0.635, 0.375, 0.197, 0.018, enamel, 'head', bright, 0.026);
    for (const d of [0.01, 0.025]) {
      const x = 0.05 - (d - 0.01);
      const h = 0.052 - (d - 0.01);
      seam(nose, [[0, 0.675 + h], [s * x, 0.675], [0, 0.675 - h]], 0.016, d, d > 0.02 ? rubber : bright);
    }
  }

  // One continuous moulding around each end: a rounded corner in plan,
  // chamfered lower apron, polished top runner and five recessed ribs.
  for (const s of sides) {
    const front = s < 0, top = front ? 0.456 : 0.479;
    const section = front
      ? [[0.169, -0.091], [0.181, -0.06], [0.27, -0.028], [0.308, -0.011],
         [0.328, -0.005], [0.428, 0], [0.451, -0.013], [top, -0.068]]
      : [[0.251, -0.104], [0.263, -0.063], [0.299, -0.023], [0.338, -0.006],
         [0.45, 0], [0.472, -0.012], [top, -0.078]];
    const bumper = (u, y, out) => {
      const a = Math.abs(u), side = Math.sign(u);
      const wrap = Math.min(Math.PI / 2, Math.max(0, a - 0.632) / 0.132);
      const depth = 0.128 + out;
      const x = Math.min(0.632, a) + depth * Math.sin(wrap);
      const z = 1.602 + depth * Math.cos(wrap) + 0.031 * sat(1 - (a / 0.632) ** 2)
        - Math.max(0, a - 0.632 - 0.132 * Math.PI / 2);
      return [side * x, y, s * z];
    };
    const extent = front ? 0.969 : 0.845;
    patch(resin, 52, section.length - 1, (u, _, i, j) => bumper((2 * u - 1) * extent, ...section[j]));
    for (const edge of sides)
      patch(trim, 1, section.length - 1, (u, v, i, j) => {
        const [y, d] = section[j];
        return bumper(edge * extent, y, mix(d, -0.114, u));
      });
    strip(rubber, bumper, -extent, extent, top - 0.012, top + 0.001, -0.021, 56);
    strip(bright, bumper, -extent, extent, top - 0.034, top - 0.023, 0.002, 56);
    for (let k = 0; k < 5; k++) {
      const y = top - 0.13 + 0.018 * k;
      strip(trim, bumper, -extent, extent, y, y + 0.005, 0.003, 56);
    }
    for (const edge of sides) {
      const x = edge * (front ? 0.548 : 0.51);
      stamp(bumper, x, top - 0.093, front ? 0.196 : 0.145, 0.086, 0.005, rubber);
      if (front) {
        stamp(bumper, x + edge * 0.027, 0.363, 0.118, 0.077, 0.015, enamel, 'amber', trim);
        stamp(bumper, x - edge * 0.059, 0.363, 0.061, 0.077, 0.015, enamel, 'clear', trim);
      } else stamp(bumper, x, 0.386, 0.114, 0.068, 0.015, enamel, 'ruby', trim);
      oval(trim, ...bumper(edge * 0.738, top - 0.085, 0.006), 0.01, 0.01, 0.01);
    }
    if (front) {
      for (const x of [-0.254, -0.085, 0.085, 0.254])
        stamp(bumper, x, 0.365, 0.151, 0.082, 0.005, rubber, null, resin);
      plate((x, y, d) => bumper(-x, y, d - 0.039 + 0.33 * (y - 0.238)), 0, 0.239, 0.519, 0.108, 0.008);
    }
  }
  b.rod(trim, [-0.39, 0.201, 1.37], [-0.39, 0.201, 1.681], 0.036, 16);
  b.rod(bright, [-0.39, 0.201, 1.666], [-0.39, 0.201, 1.739], 0.033, 16);
  b.rod(rubber, [-0.39, 0.201, 1.737], [-0.39, 0.201, 1.741], 0.028, 16);

  // Saddle vinyl with tweed inserts, low rear bench and parcel shelf.
  b.box(trim, 0, 0.327, 0.083, 1.33, 0.08, 1.72);
  b.box(trim, 0, 0.872, 1.193, 1.34, 0.044, 0.398);
  b.box(vinyl, 0, 0.529, 0.737, 1.246, 0.163, 0.466);
  b.box(vinyl, 0, 0.738, 0.953, 1.237, 0.418, 0.124, 0.155);
  for (const s of sides) {
    const x = s * 0.33;
    b.box(trim, s * 0.677, 0.662, 0.148, 0.045, 0.463, 1.62);
    b.box(vinyl, s * 0.639, 0.669, -0.089, 0.081, 0.045, 0.285);
    b.box(vinyl, x, 0.503, -0.074, 0.503, 0.159, 0.481);
    b.box(vinyl, x, 0.767, 0.167, 0.407, 0.51, 0.124, 0.195);
    oval(vinyl, x, 1.006, 0.211, 0.203, 0.046, 0.068);
    for (const dir of sides) {
      oval(vinyl, x + dir * 0.201, 0.78, 0.133, 0.057, 0.258, 0.086);
      b.rod(bright, [x + dir * 0.074, 0.97, 0.211], [x + dir * 0.074, 1.103, 0.221], 0.008);
    }
    patch(enamel, 1, 1, (u, v) => [x + (u - 0.5) * 0.352, 0.584 + v * 0.409, 0.062 + 0.081 * v], 'cloth');
    oval(vinyl, x, 1.104, 0.224, 0.176, 0.093, 0.069);
    patch(enamel, 10, 4, (u, v) => {
      const a = (u - 0.5) * 2.08, h = (v - 0.5) * 1.54;
      return [x + 0.177 * Math.sin(a) * Math.cos(h), 1.104 + 0.094 * Math.sin(h),
        0.224 + 0.071 * Math.cos(a) * Math.cos(h)];
    }, 'cloth');
  }
  b.box(trim, 0, 0.786, -0.584, 1.343, 0.185, 0.282);
  b.box(rubber, -0.337, 0.891, -0.53, 0.372, 0.115, 0.181);
  b.box(resin, 0.012, 0.786, -0.438, 0.181, 0.073, 0.02);
  for (let j = 0; j < 5; j++) b.box(rubber, 0, 0.765 + j * 0.011, -0.425, 0.139, 0.005, 0.007);
  b.rod(trim, [-0.337, 0.778, -0.53], [-0.337, 0.865, -0.324], 0.029);
  b.add(rubber, new T.TorusGeometry(0.161, 0.014, 7, 28), -0.337, 0.865, -0.324, -0.396);
  b.box(trim, -0.337, 0.865, -0.318, 0.322, 0.036, 0.027);
  b.box(rubber, -0.337, 0.865, -0.303, 0.114, 0.064, 0.021);
  b.rod(trim, [0, 0.383, 0.045], [0, 0.634, -0.119], 0.011);
  oval(rubber, 0, 0.634, -0.119, 0.028, 0.033, 0.028);
  b.rod(trim, [0, 1.355, -0.25], [0, 1.244, -0.229], 0.009);
  b.box(trim, 0, 1.244, -0.229, 0.202, 0.065, 0.027);
  b.box(bright, 0, 1.244, -0.213, 0.19, 0.052, 0.006);
  return { body: b.finish(), lights };
}
