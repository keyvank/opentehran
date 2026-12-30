import * as T from '../vendor/three.module.min.js';
import { BodyBatch } from './batch.js';

// Paykan 1600. The short front overhang, low belt and almost upright glass
// are important here: the rear axle sits well ahead of the end of the boot.
export const spec = {
  name: 'Iran Khodro Paykan 1600',
  L: 2.172,
  W: 0.8,
  H: 1.422,
  R: 0.288,
  axles: [-1.416, 1.073],
  rim: 2,
  accel: 4.65,
};

const sides = [-1, 1];
const mix = (a, b, t) => a + (b - a) * t;
const sat = (x) => Math.min(1, Math.max(0, x));
const bow = (x) => 4 * x * (1 - x);
const blend = (a, b, t) => a.map((x, i) => mix(x, b[i], t));
const profile = (samples, x) => {
  for (let i = 1; i < samples.length; i++) {
    const [a, lo] = samples[i - 1], [b, hi] = samples[i];
    if (x <= b) return mix(lo, hi, sat((x - a) / (b - a)));
  }
  return samples.at(-1)[1];
};

// All printed parts and optical patterns use the same local atlas. The red
// Fresnel pattern also masks the brake emission, keeping the ribs distinct.
const tiles = {
  plate: [0, 0, 768, 160],
  script: [772, 0, 252, 76],
  size: [772, 80, 252, 80],
  head: [0, 164, 384, 264],
  amber: [388, 164, 148, 264],
  stop: [540, 164, 244, 264],
  clear: [788, 164, 236, 264],
  cluster: [0, 432, 584, 80],
  maker: [588, 432, 240, 80],
  radio: [832, 432, 192, 80],
};

function artwork() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const g = c.getContext('2d');
  const rect = (color, ...p) => {
    g.fillStyle = color;
    g.fillRect(...p);
  };
  const disc = (x, y, r, color) => {
    g.fillStyle = color;
    g.beginPath();
    g.arc(x, y, r, 0, 2 * Math.PI);
    g.fill();
  };
  const text = (value, x, y, font, color, width) => {
    g.textBaseline = 'middle';
    g.textAlign = 'center';
    g.font = font;
    g.fillStyle = color;
    g.fillText(value, x, y, width);
  };
  function tile(id, draw) {
    const [x, y, w, h] = tiles[id];
    g.save();
    g.translate(x, y);
    g.beginPath();
    g.rect(0, 0, w, h);
    g.clip();
    draw(w, h);
    g.restore();
  }
  tile('plate', (w, h) => {
    const ink = '#10141b';
    rect(ink, 0, 0, w, h);
    rect('#fffef3', 7, 7, w - 14, h - 14);
    rect('#084599', 7, 7, 72, h - 14);
    ['#149752', 'white', '#ce2530'].forEach((col, i) => rect(col, 15, 17 + 12 * i, 56, 12));
    disc(43, 35, 4, '#cf2431');
    text('I.R.', 42, 102, 'bold 24px sans-serif', 'white', 60);
    text('IRAN', 42, 132, 'bold 24px sans-serif', 'white', 60);
    text('۴۷', 166, 87, 'bold 126px Vazir, sans-serif', ink, 144);
    text('ب', 300, 84, 'bold 108px Vazir, sans-serif', ink, 102);
    text('۱۸۶', 472, 87, 'bold 126px Vazir, sans-serif', ink, 214);
    rect(ink, 608, 0, 5, h);
    text('ایران', 686, 39, 'bold 45px Vazir, sans-serif', ink, 119);
    text('۱۱', 686, 107, 'bold 95px Vazir, sans-serif', ink, 119);
    for (const x of [92, 591]) {
      disc(x, 83, 6, '#2b3033');
      disc(x - 1, 81, 4, '#adb2b0');
    }
  });
  for (const [id, label, font] of [
    ['script', 'Paykan', 'bold italic 65px Georgia, serif'],
    ['size', '1600', 'bold italic 75px sans-serif'],
    ['maker', 'ایران خودرو', 'bold 58px Vazir, sans-serif'],
  ]) tile(id, (w, h) => {
    g.lineJoin = 'round';
    g.lineWidth = 12;
    g.strokeStyle = '#14171a';
    text(label, w / 2, h * 0.51, font, '#18191b', w - 20);
    g.strokeText(label, w / 2, h * 0.51, w - 20);
    text(label, w / 2, h * 0.48, font, '#fffdf5', w - 20);
  });
  for (const [id, colors] of [
    ['head', ['#393f46', '#adb6bd', '#fffcdd', '#68625e', '#e4e6e2', '#fdfbf1', '#50525a']],
    ['amber', ['#773006', '#ef6905', '#ffb522', '#d85304', '#ff9013', '#832407']],
    ['stop', ['#40040e', '#af0613', '#ed2030', '#96030d', '#de0d13', '#5a0312']],
    ['clear', ['#675d50', '#efeed8', '#abaeac', '#dad7c4', '#faf3cf', '#514a4a']],
  ]) tile(id, (w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h);
    colors.forEach((v, i) => grad.addColorStop(i / (colors.length - 1), v));
    rect(grad, 0, 0, w, h);
    const bulb = g.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, h * 0.47);
    bulb.addColorStop(0, id === 'stop' ? '#ff7042' : '#fffcda');
    bulb.addColorStop(0.19, id === 'stop' ? '#fb2722' : '#fff1aa99');
    bulb.addColorStop(0.5, '#fff4db27');
    bulb.addColorStop(0.86, '#12080751');
    bulb.addColorStop(0.91, '#fffbe347');
    bulb.addColorStop(1, '#ffffff00');
    rect(bulb, 0, 0, w, h);
    for (let x = 0; x < w; x += id === 'head' ? 12 : 7) {
      rect('#19080943', x, 0, 2, h);
      rect('#ffefc942', x + 3, 0, 1.8, h);
    }
    for (let y = 0; y < h; y += id === 'head' ? 40 : 14) {
      rect('#17080051', 0, y, w, 2);
      rect('#fff8d942', 0, y + 3, w, 2);
    }
    g.strokeStyle = '#1907066e';
    g.lineWidth = 12;
    g.strokeRect(0, 0, w, h);
  });
  tile('cluster', (w, h) => {
    rect('#101112', 0, 0, w, h);
    for (let i = 0; i <= 36; i++) {
      const x = 27 + 14.6 * i;
      rect(i > 28 ? '#ea6d38' : '#f3e4bc', x, 10, 3, i % 4 ? 8 : 18);
      if (!(i % 4)) text(i * 5, x, 42, 'bold 20px sans-serif', '#ffefd4', 42);
    }
    text('0 6 7 1 4 9', 282, 65, '17px monospace', '#e2cba8', 130);
    rect('#fb5e31', 189, 6, 5, 65);
  });
  tile('radio', (w, h) => {
    rect('#090a0d', 0, 0, w, h);
    for (let i = 0; i < 30; i++) rect('#e2d0b1', 11 + i * 6, 10, 2, i % 3 ? 9 : 18);
    rect('#ef6a3b', 66, 6, 3, 27);
    for (let i = 0; i < 6; i++) rect('#756b59', 9 + i * 30, 48, 23, 20);
  });
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function build() {
  const b = new BodyBatch(), map = artwork();
  const finish = (color, roughness, metalness = 0, extra = {}) =>
    new T.MeshStandardMaterial({ color, roughness, metalness, side: T.DoubleSide, ...extra });
  const paint = finish(0xefe4c8, 0.27, 0.21);
  const chrome = finish(0xeaeeeb, 0.14, 0.86, { envMapIntensity: 1.25 });
  const steel = finish(0x45474a, 0.39, 0.52);
  const rubber = finish(0x171719, 0.74);
  const vinyl = finish(0x573d30, 0.63);
  const print = finish(0xffffff, 0.32, 0.16, { map, alphaTest: 0.36 });
  const lights = finish(0xf82b30, 0.2, 0.15, {
    map, emissive: 0xd80805, emissiveMap: map, emissiveIntensity: 0.6,
  });
  const glass = finish(0x385358, 0.07, 0.5, {
    transparent: true, opacity: 0.52, depthWrite: false, forceSinglePass: true,
  });

  // Shared vertices within a pressing, split normals at actual panel folds.
  function patch(mat, nx, ny, sample, tile, gridV) {
    const xyz = [], uv = [], index = [];
    const [x, y, w, h] = tile ? tiles[tile] : [0, 0, 1024, 512];
    for (let j = 0; j <= ny; j++) {
      for (let i = 0; i <= nx; i++) {
        const u = i / nx, v = gridV?.[j] ?? j / ny, k = j * (nx + 1) + i;
        xyz.push(...sample(u, v, i, j));
        uv.push((x + 2 + (w - 4) * u) / 1024, 1 - (y + 2 + (h - 4) * (1 - v)) / 512);
        if (i && j) index.push(k - nx - 2, k - nx - 1, k, k, k - 1, k - nx - 2);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setIndex(index);
    geo.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    b.add(mat, geo);
  }

  // Rounded stamps in surface coordinates. A bevel returns the raised face
  // to the underlying panel, including where the indicator wraps a corner.
  function stamp(mat, surface, x, y, w, h, r, out, bevel = 0, tile, nx = 1) {
    const point = (u, v, t) => {
      const inset = bevel * (1 - t);
      const corner = Math.max(0, 1 - Math.min(v, 1 - v) * h / r);
      const trim = r * (1 - Math.sqrt(1 - corner * corner));
      return surface(x + (w / 2 - trim + inset) * (2 * u - 1),
        y + (h / 2 + inset) * (2 * v - 1), out - inset);
    };
    const t = Math.min(r / h, 0.498);
    const grid = r < 0.008 ? [0, t, 1 - t, 1] :
      [0, t * 0.134, t * 0.5, t, 1 - t, 1 - t * 0.5, 1 - t * 0.134, 1];
    const ny = grid.length - 1;
    patch(mat, nx, ny, (u, v) => point(u, v, 1), tile, grid);
    if (bevel) for (const edge of [0, 1]) {
      patch(mat, nx, 1, (u, t) => point(u, edge, t), tile);
      patch(mat, 1, ny, (t, v) => point(edge, v, t), tile, grid);
    }
  }
  const seam = (surface, points, width = 0.006, offset = 0.003, mat = steel) =>
    patch(mat, points.length - 1, 1, (_, v, i) => {
      const a = points[Math.max(0, i - 1)], c = points[Math.min(i + 1, points.length - 1)];
      const dx = c[0] - a[0], dy = c[1] - a[1];
      const n = width * (v - 0.5) / Math.hypot(dx, dy);
      return surface(points[i][0] - dy * n, points[i][1] + dx * n, offset);
    });
  const path = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const oval = (mat, pos, a, h, d) =>
    b.add(mat, new T.SphereGeometry(1, 12, 6).scale(a, h, d), ...pos);
  const plane = (z, dir = 1) => (x, y, out) => [dir * x, y, z + dir * out];

  // The door pressing runs up to the narrow ridge below the handles. Above
  // it the shoulder rolls into the bonnet, cabin sill and boot respectively.
  const end = 2.055, cowl = -0.918, shelf = 1.383;
  const heights = [
    [-end, 0.746], [-2.046, 0.765], [-2.012, 0.785], [-1.945, 0.808],
    [-1.79, 0.842], [-1.57, 0.88], [-1.29, 0.915], [cowl, 0.936],
    [shelf, 0.936], [1.65, 0.921], [1.87, 0.898], [1.966, 0.884],
    [2.002, 0.873], [2.029, 0.853], [2.047, 0.822], [end, 0.78],
  ];
  const top = (z) => profile(heights, z);
  const belt = (z) => 0.765 + 0.011 * z - 0.0085 * z * z;
  const waist = (z) => spec.W - 0.012 * (z / end) ** 4;
  const shoulder = [
    [0, 0], [0.055, 0.009], [0.13, 0.012], [0.5, 0.016],
    [0.72, 0.024], [0.87, 0.038], [0.96, 0.061], [1, 0.083],
  ];
  const width = (z, y) => waist(z) - (y > belt(z)
    ? profile(shoulder, (y - belt(z)) / (top(z) - belt(z)))
    : 0.038 * ((belt(z) - y) / 0.56) ** 2 + 0.029 * sat((0.334 - y) / 0.12) ** 2);
  const setback = (x, y) =>
    0.013 * (x / 0.8) ** 2 + 0.068 * (x / 0.8) ** 30 + 0.124 * sat((0.55 - y) / 0.22) ** 2;
  const face = (s) => (x, y, out = 0) => [s * x, y, s * (end - setback(x, y) + out)];
  const flank = (s) => (z, y, out = 0) => {
    const x = width(z, y);
    return [s * (x + out), y, z - Math.sign(z) * setback(x, y) * sat((Math.abs(z) - 1.79) / (end - 1.79))];
  };
  const deck = (x, z, out = 0) => {
    const u = x / (waist(z) - 0.083), f = z < 0;
    const t = sat((Math.abs(z) - (f ? -cowl : shelf)) / (end - (f ? -cowl : shelf)));
    const crown = (1 - u * u) * (0.03 - 0.023 * t ** 4);
    const rib = f ? Math.sin(Math.PI * t) * (
      0.009 * sat(1 - Math.abs(x) / 0.032) +
      0.008 * sat(1 - Math.abs(Math.abs(x) - 0.412) / 0.046)
    ) : 0;
    return [x, top(z) + crown + rib + out, z + Math.sign(z) * (
      (1 - t) * (1 - u * u) * 0.055 - setback(x, top(z)) * sat((Math.abs(z) - 1.79) / (end - 1.79))
    )];
  };

  // Separate inner arch returns all the way to the chassis. The shared tyres
  // can steer within these openings without crossing a full-width floor.
  const stations = [[-end, 0.376], [-2.046, 0.372], [-2.012, 0.366], [-1.945, 0.35], [-1.83, 0.325]];
  const openings = [];
  for (const [i, axle] of spec.axles.entries()) {
    const cuts = [[axle - 0.375, i ? 0.21 : 0.317]];
    for (let j = 0; j <= 22; j++) {
      const angle = j * Math.PI / 22;
      cuts.push([axle - 0.359 * Math.cos(angle), 0.334 + (i ? 0.306 : 0.326) * Math.sin(angle)]);
    }
    cuts.push([axle + 0.381, i ? 0.286 : 0.21]);
    openings.push(cuts);
    stations.push(...cuts);
    if (!i) for (const z of [cowl, -0.63, -0.29, 0.04, 0.37, 0.63]) stations.push([z, 0.21]);
  }
  stations.push([1.65, 0.3], [1.87, 0.327], [1.966, 0.348], [2.002, 0.357],
    [2.029, 0.366], [2.047, 0.372], [end, 0.376]);
  const rows = [0, 0.08, 0.18, 0.24, 0.45, 0.67, 0.87, 0.976, 1];
  for (const s of sides) {
    const side = flank(s), n = stations.length - 1;
    patch(paint, n, rows.length - 1, (_, v, i, j) => {
      const [z, y] = stations[i];
      return side(z, mix(y, belt(z), rows[j]));
    });
    patch(paint, n, shoulder.length - 1, (_, v, i, j) => {
      const [z] = stations[i];
      return side(z, mix(belt(z), top(z), shoulder[j][0]));
    });
    patch(rubber, n, 1, (_, v, i) => {
      const p = side(...stations[i]);
      return [mix(p[0], s * 0.519, v), p[1], p[2]];
    });
    for (const cuts of openings) {
      patch(paint, cuts.length - 1, 4, (_, v, i) => {
        const a = cuts[Math.max(0, i - 1)], c = cuts[Math.min(i + 1, cuts.length - 1)];
        const dx = c[0] - a[0], dy = c[1] - a[1], t = 0.03 * v / Math.hypot(dx, dy);
        return side(cuts[i][0] - dy * t, cuts[i][1] + dx * t, 0.003 + 0.014 * bow(v));
      });
    }
    const rocker = path(12, (t) => [mix(-1.045, 0.708, t), 0.318]);
    seam(side, rocker, 0.012, 0.005);
    seam(side, rocker, 0.005, 0.006, chrome);
    seam(side, stations.map(([z]) => [z, belt(z) - 0.003]), 0.003, 0.002);
    seam(side, [[-0.912, 0.215], [-0.925, 0.261], [-0.936, 0.316], [-0.963, 0.52],
      [-0.972, 0.683], [-0.968, 0.74], [-0.965, 0.765], [-0.961, 0.818], [-0.947, 0.884],
      [-0.935, 0.916], [-0.925, 0.929], [-0.918, 0.936]]);
    seam(side, [[0.055, 0.318], [0.052, 0.341], [0.053, 0.57], [0.055, 0.758],
      [0.055, 0.775], [0.056, 0.855], [0.058, 0.909], [0.059, 0.932], [0.059, 0.936]]);
    seam(side, [[0.594, 0.318], [0.667, 0.439], [0.75, 0.554], [0.839, 0.668],
      [0.932, 0.759], [0.945, 0.775], [0.968, 0.804], [1.004, 0.866], [1.014, 0.91],
      [1.008, 0.93], [0.999, 0.936]]);
    for (const z of [-0.058, 0.854]) {
      stamp(steel, side, z, 0.836, 0.164, 0.042, 0.018, 0.004);
      stamp(paint, side, z, 0.83, 0.126, 0.027, 0.013, 0.006);
      stamp(chrome, side, z, 0.848, 0.159, 0.019, 0.009, 0.028, 0.008);
      for (const dir of sides) oval(chrome, side(z + dir * 0.073, 0.839, 0.015), 0.019, 0.022, 0.017);
      oval(rubber, side(z + 0.074, 0.834, 0.032), 0.006, 0.011, 0.011);
    }
    oval(chrome, side(0.005, 0.724, 0.003), 0.009, 0.019, 0.018);
    oval(rubber, side(0.005, 0.724, 0.011), 0.003, 0.01, 0.004);
  }
  b.box(rubber, 0, 0.464, 0, 1.072, 0.442, 3.658);
  // The ends close against exactly the same stations as the side pressings.
  for (const s of sides) {
    const z = end * s;
    const levels = rows.map((v) => mix(0.376, belt(z), v));
    for (const [v] of shoulder.slice(1)) levels.push(mix(belt(z), top(z), v));
    patch(paint, 36, 3, (u, v) => {
      const x = (2 * u - 1) * width(z, 0.376);
      const p = face(s)(x, 0.376);
      return [p[0] * (1 - 0.13 * v * v), p[1] - (0.087 - 0.033 * x * x) * v,
        p[2] - s * (0.034 * v + 0.087 * v * v)];
    });
    patch(paint, 36, levels.length - 1, (u, v, i, j) => face(s)((2 * u - 1) * width(z, levels[j]), levels[j]));
    patch(paint, 36, 1, (u, v) => {
      const x = (2 * u - 1) * width(z, top(z));
      return blend(face(s)(x, top(z)), deck(s * x, z), v);
    });
    const zs = heights.map(([p]) => p).filter((p) => s < 0 ? p <= cowl : p >= shelf);
    patch(paint, 38, zs.length - 1, (u, v, i, j) =>
      deck((waist(zs[j]) - 0.083) * (2 * u - 1), zs[j]));
    for (const d of sides)
      seam(deck, zs.map((p) => [d * (s < 0 ? 0.61 : 0.692), p]), 0.005, 0.003);
  }
  seam(deck, path(26, (t) => [mix(-0.61, 0.61, t), -1.029]), 0.005);
  seam(deck, path(26, (t) => [mix(-0.692, 0.692, t), 1.44]), 0.005);
  for (let i = -26; i <= 26; i++) {
    const x = i * 0.018;
    seam(deck, [[x, -1.015], [x, -0.956]], 0.008, 0.004, rubber);
  }
  const aerial = deck(0.646, -1.104);
  oval(chrome, aerial, 0.025, 0.015, 0.025);
  b.rod(steel, aerial, [0.658, 1.322, -1.07], 0.0035, 6);

  // Greenhouse, with open frames (no opaque backing behind any window).
  const aPost = (v) => mix(cowl, -0.455, v) - 0.012 * bow(v);
  const bPost = (v) => mix(0.059, 0.084, v);
  const cPost = (v) => mix(shelf, 0.924, v) + 0.009 * bow(v);
  const vent = (v) => mix(0.999, 0.68, v);
  function cabin(s, z, v, out = 0) {
    const u = (z - aPost(v)) / (cPost(v) - aPost(v));
    const x = mix(waist(z) - 0.083, 0.612 + 0.011 * bow(u), v) + 0.017 * bow(v);
    return [s * (x + out), mix(0.936, 1.352 + 0.022 * bow(u), v), z];
  }
  function screen(s, u, v, out = 0) {
    const [x, y, z] = cabin(1, s < 0 ? aPost(v) : cPost(v), v);
    return [u * x, y + mix(0.03, 0.048, v) * (1 - u * u),
      z + s * (out + (1 - u * u) * (mix(0.055, 0.057, v) + 0.019 * bow(v)))];
  }
  // A rounded opening with rolled metal surround, bright trim, and a
  // separate black weather strip that recesses the transparent centre.
  function windowFrame(sheet, nx, side) {
    const grid = [0, 0.009, 0.028, 0.05, 0.076, 0.19, 0.33, 0.49, 0.65,
      0.77, 0.85, 0.9, 0.949, 0.978, 0.993, 0.998, 1];
    const point = (u, v, t, depth) => {
      const k = sat(1 - (1 - v) / 0.15) + sat(1 - v / 0.076);
      const round = (1 - Math.sqrt(1 - k * k)) * (side ? 0.069 : 0.047);
      const x = (side ? 0.046 : 0.036) * t + round * sat(t * 2);
      return sheet(mix(x, 1 - x, u), mix(0.052 * t, 1 - (side ? 0.097 : 0.064) * t, v), depth);
    };
    const rings = side
      ? [[paint, 0.56, 0.005], [chrome, 0.77, 0.009], [rubber, 1, 0]]
      : [[paint, 0.48, 0.004], [rubber, 0.7, 0.009], [chrome, 0.81, 0.011], [rubber, 1, 0]];
    let t0 = 0, d0 = 0;
    for (const [mat, t1, d1] of rings) {
      for (const e of [0, 1]) {
        patch(mat, nx, 1, (u, v) => point(u, e, mix(t0, t1, v), mix(d0, d1, v)));
        patch(mat, 1, 16, (u, v) => point(e, v, mix(t0, t1, u), mix(d0, d1, u)), null, grid);
      }
      t0 = t1;
      d0 = d1;
    }
    const pane = (u, v, d = 0) => point(u, v, 1, d);
    patch(glass, nx, 16, (u, v) => pane(u, v), null, grid);
    return pane;
  }
  for (const s of sides) {
    for (const [left, right] of [[aPost, bPost], [bPost, vent]]) {
      windowFrame((u, v, d) => cabin(s, mix(left(v), right(v), u), v, d), 9, true);
    }
    patch(paint, 5, 12, (u, v) => cabin(s, mix(vent(v), cPost(v), u), v));
    for (const post of [bPost, vent])
      patch(steel, 1, 8, (u, v) => cabin(s, post(v * 0.955) + 0.005 * (u - 0.5), v * 0.955, 0.004));
    const divider = (u, v, w, d) => cabin(s, 0.61 + 0.02 * v + w * (u - 0.5), mix(0.033, 0.925, v), d);
    patch(rubber, 1, 10, (u, v) => divider(u, v, 0.019, 0.005));
    patch(chrome, 1, 10, (u, v) => divider(u, v, 0.008, 0.008));
    // The three diagonal extractor vents are distinctive on the 1600.
    const pillar = (x, y, d) => cabin(s, vent(y / 0.42) + x, y / 0.42, d);
    stamp(chrome, pillar, 0.094, 0.189, 0.079, 0.295, 0.009, 0.007, 0.004);
    stamp(rubber, pillar, 0.094, 0.189, 0.065, 0.277, 0.006, 0.01);
    for (let j = 0; j < 3; j++) {
      const y = 0.098 + 0.091 * j;
      for (let i = 0; i < 3; i++)
        stamp(steel, pillar, 0.094, y - 0.021 + i * 0.02, 0.055, 0.006, 0.002, 0.014);
      if (j < 2) stamp(chrome, pillar, 0.094, y + 0.045, 0.067, 0.009, 0.002, 0.015);
    }
    // Rain channels over the doors and bright window sills.
    patch(chrome, 16, 2, (u, v) => cabin(s, mix(aPost(1), cPost(1), u), 0.977 + 0.023 * v, 0.009 + 0.006 * bow(v)));
    patch(chrome, 16, 2, (u, v) => cabin(s, mix(cowl, vent(0), u), v * 0.022, 0.003 + 0.007 * bow(v)));
    const pane = windowFrame((u, v, d) => screen(s, u * 2 - 1, v, d), 18, false);
    if (s > 0) {
      for (let j = 1; j <= 9; j++)
        patch(vinyl, 16, 1, (u, v) => pane(0.008 + 0.984 * u, j / 10 + 0.003 * v, 0.001));
    } else {
      for (const start of [0.036, 0.51]) {
        const end = start + 0.392;
        patch(rubber, 9, 1, (u, v) => pane(mix(start, end, u), 0.1 - 0.048 * u + 0.022 * v, 0.017));
        const pivot = pane(end, 0, 0.017);
        b.rod(steel, pivot, pane(start + 0.192, 0.09, 0.027), 0.006);
        oval(rubber, pivot, 0.017, 0.012, 0.016);
      }
    }
    const mirror = (x, y, d) => [s * (0.896 + x), y, -0.707 + d - x * 0.27];
    b.rod(rubber, [s * 0.732, 0.92, -0.712], [s * 0.846, 0.991, -0.724], 0.019);
    stamp(rubber, (x, y, d) => mirror(x, y, -d), 0, 1.009, 0.161, 0.096, 0.033, 0.043, 0.026);
    stamp(rubber, mirror, 0, 1.009, 0.161, 0.096, 0.033, 0.009, 0.026);
    stamp(steel, mirror, 0, 1.009, 0.148, 0.082, 0.027, 0.013, 0.004);
    stamp(chrome, mirror, 0, 1.009, 0.141, 0.075, 0.023, 0.015);
  }
  patch(paint, 24, 18, (u, v) => {
    const t = 2 * u - 1;
    const [x, y, z] = cabin(1, mix(aPost(1), cPost(1), v), 1);
    return [x * t, y + 0.048 * (1 - t * t) + 0.012 * bow(t * t) * bow(v),
      z + 0.057 * (1 - t * t) * (2 * v - 1)];
  });

  // Recessed black grille with an unbroken chrome brow over the large
  // rectangular headlamps. Indicators turn around the outer corners.
  const nose = face(-1), tail = face(1);
  stamp(chrome, nose, 0, 0.632, 1.558, 0.19, 0.019, 0.015, 0.008, null, 36);
  stamp(rubber, nose, 0, 0.632, 1.537, 0.171, 0.017, 0.018, 0, null, 36);
  for (let i = -3; i <= 3; i++)
    b.box(steel, i * 0.112, 0.631, -2.075, 0.006, 0.171, 0.009);
  for (let i = 0; i < 7; i++) {
    const y = 0.559 + i * 0.024;
    b.box(steel, 0, y, -2.083, 0.812, 0.009, 0.017, 0.22);
    b.box(rubber, 0, y - 0.001, -2.091, 0.81, 0.006, 0.003);
  }
  stamp(rubber, plane(-2.093, -1), 0.262, 0.612, 0.151, 0.032, 0.005, 0.004, 0.003);
  stamp(print, plane(-2.093, -1), 0.262, 0.612, 0.145, 0.028, 0.003, 0.006, 0, 'maker');
  for (const s of sides) {
    stamp(chrome, nose, s * 0.54, 0.632, 0.249, 0.16, 0.015, 0.031, 0.012, null, 5);
    stamp(print, nose, s * 0.54, 0.632, 0.227, 0.141, 0.014, 0.037, 0.006, 'head', 5);
    stamp(print, nose, s * 0.722, 0.632, 0.085, 0.156, 0.012, 0.032, 0.011, 'amber', 8);
    for (const dir of sides) {
      const x = dir < 0 ? 0.765 : 0.772, y = dir < 0 ? 0.632 : 0.646;
      const z = end - setback(x, y) + (dir < 0 ? 0.032 : 0.03);
      patch(print, 8, 1, (u, v) => [
        s * (x + (0.798 - x) * Math.sin(u * Math.PI / 2)),
        y + (v - 0.5) * (dir < 0 ? 0.153 : 0.143),
        dir * (z - 0.065 * (1 - Math.cos(u * Math.PI / 2))),
      ], 'amber');
    }
  }

  // Ribbed rear lamp blocks. The white centre section occupies only the
  // lower half; all the upper red sections share the live brake material.
  stamp(chrome, tail, 0, 0.646, 1.556, 0.18, 0.012, 0.013, 0.008, null, 40);
  stamp(rubber, tail, 0, 0.646, 1.542, 0.166, 0.011, 0.017, 0, null, 40);
  stamp(chrome, tail, 0, 0.646, 0.756, 0.157, 0.012, 0.023, 0.005, null, 8);
  stamp(steel, tail, 0, 0.646, 0.738, 0.14, 0.008, 0.025, 0, null, 8);
  stamp(chrome, tail, 0, 0.693, 0.075, 0.054, 0.014, 0.034, 0.008);
  b.rod(rubber, [0, 0.69, 2.088], [0, 0.69, 2.094], 0.019, 16);
  b.rod(chrome, [0, 0.69, 2.094], [0, 0.69, 2.097], 0.014, 16);
  b.box(rubber, 0, 0.69, 2.098, 0.003, 0.015, 0.002);
  for (const s of sides) {
    for (const [x, y, w, h, id] of [
      [0.444, 0.646, 0.103, 0.146, 'stop'],
      [0.549, 0.684, 0.101, 0.07, 'stop'],
      [0.549, 0.609, 0.101, 0.071, 'clear'],
      [0.649, 0.646, 0.094, 0.146, 'stop'],
      [0.735, 0.646, 0.074, 0.146, 'amber'],
    ]) stamp(id === 'stop' ? lights : print, tail, s * x, y, w, h, 0.005, 0.03, 0.007, id, 6);
    for (let j = 0; j < 5; j++) {
      const y = 0.595 + j * 0.0255;
      patch(steel, 13, 1, (u, v) => tail(s * mix(0.393, 0.775, u), y + 0.0023 * v, 0.032));
    }
    stamp(chrome, tail, s * 0.579, 0.542, 0.382, 0.021, 0.004, 0.019, 0.008, null, 16);
  }
  for (const [surface, y] of [[tail, 0.762], [nose, 0.741]])
    stamp(chrome, surface, 0, y, 1.516, 0.014, 0.004, 0.018, 0.006, null, 42);
  for (const [id, x, w] of [['script', -0.591, 0.147], ['maker', 0, 0.148], ['size', 0.613, 0.089]]) {
    patch(print, 5, 6, (u, v) => {
      const p = deck(x + (u - 0.5) * w, 2.046 - (v - 0.5) * 0.016, 0.002);
      return [p[0], p[1], p[2] + 0.003];
    }, id);
  }

  // Folded chrome channel bumpers wrap back onto the wings. The vertical
  // rubber guards, carriage bolts and low-slung plates sit proud of them.
  for (const s of sides) {
    const y = s < 0 ? 0.452 : 0.473;
    const rail = [
      [-0.047, 0.048], [-0.046, 0.012], [-0.038, 0.002], [-0.03, 0],
      [0.024, 0], [0.035, 0.003], [0.042, 0.013], [0.046, 0.087],
      [0.039, 0.097], [-0.035, 0.097], [-0.047, 0.048],
    ];
    for (const d of sides) {
      const route = [
        [0, 2.13, 0, -1], [0.45, 2.13, 0, -1], [0.739, 2.125, 0, -1],
        [0.78, 2.122, -0.18, -0.98], [0.809, 2.109, -0.68, -0.73],
        [0.822, 2.088, -0.97, -0.26], [0.824, 2.045, -1, 0],
        [0.818, s > 0 ? 1.679 : 1.852, -1, 0],
      ];
      const at = (i, j) => {
        const [x, z, dx, dz] = route[i], [h, a] = rail[j];
        return [d * (x + dx * a), y + h, s * (z + dz * a)];
      };
      patch(chrome, route.length - 1, rail.length - 1, (_, v, i, j) => at(i, j));
      const cap = route.at(-1)[1];
      b.box(rubber, d * 0.778, y, s * cap, 0.09, 0.092, 0.024);
      const guard = plane(2.13 * s, s);
      stamp(rubber, guard, d * 0.47, y - 0.009, 0.074, 0.138, 0.01, 0.041, 0.019);
      b.box(rubber, d * 0.47, y - 0.007, s * 2.094, 0.091, 0.13, 0.116);
      for (const x of [0.395, 0.771])
        oval(chrome, [d * x, y - 0.003, s * (x > 0.6 ? 2.126 : 2.132)], 0.014, 0.014, 0.008);
    }
    const plate = plane(s * 2.093, s);
    stamp(rubber, plate, 0, y - 0.108, 0.532, 0.119, 0.007, 0.008, 0.006);
    stamp(print, plate, 0, y - 0.108, 0.52, 0.112, 0.006, 0.01, 0, 'plate');
    b.box(steel, 0, y - 0.106, s * 2.002, 0.406, 0.114, 0.176);
  }
  b.rod(steel, [-0.472, 0.278, 1.62], [-0.472, 0.235, 2.094], 0.026, 18);
  b.rod(chrome, [-0.472, 0.237, 2.075], [-0.472, 0.233, 2.107], 0.027, 18);
  b.rod(rubber, [-0.472, 0.233, 2.103], [-0.472, 0.233, 2.109], 0.023, 18);

  // Period cabin: tobacco vinyl, separate front head restraints, ribbed
  // rear bench, parcel shelf speakers and a long, horizontal speedometer.
  b.box(rubber, 0, 0.449, -0.12, 1.42, 0.076, 1.64);
  b.box(steel, 0, 0.837, 1.234, 1.421, 0.165, 0.362);
  b.box(vinyl, 0, 0.708, 0.817, 1.33, 0.116, 0.499);
  const bench = (x, y, d) => [x, y, 1.001 + 0.28 * (y - 0.712) - d];
  stamp(vinyl, bench, 0, 0.845, 1.274, 0.271, 0.064, 0.04, 0.033);
  for (let i = -8; i <= 8; i++)
    stamp(vinyl, bench, 0.07 * i, 0.86, 0.057, 0.183, 0.016, 0.051, 0.009);
  for (const s of sides) {
    const x = 0.355 * s;
    oval(rubber, [x, 0.921, 1.217], 0.119, 0.016, 0.084);
    b.box(vinyl, 0.695 * s, 0.682, -0.082, 0.045, 0.475, 1.536);
    b.box(vinyl, 0.695 * s, 0.802, 0.884, 0.045, 0.222, 0.403);
    b.box(rubber, 0.7 * s, 0.913, 0.128, 0.048, 0.041, 1.943);
    b.box(vinyl, x, 0.591, -0.089, 0.485, 0.121, 0.494);
    const seat = (u, y, d) => [x + u, y, 0.102 + 0.25 * (y - 0.6) + d];
    stamp(vinyl, seat, 0, 0.803, 0.433, 0.392, 0.069, 0.05, 0.045);
    stamp(vinyl, (u, y, d) => seat(u, y, -d), 0, 0.803, 0.433, 0.392, 0.069, 0.04, 0.045);
    for (const d of sides) {
      b.rod(chrome, [x + 0.082 * d, 0.981, 0.201], [x + 0.082 * d, 1.093, 0.221], 0.008);
      stamp(vinyl, (u, y, h) => [x + u, y, 0.22 + d * h], 0, 1.101, 0.216, 0.107, 0.031, 0.051, 0.051);
    }
    b.box(rubber, x, 1.312, -0.457, 0.381, 0.054, 0.085, -0.18);
  }
  b.box(rubber, 0, 0.796, -0.714, 1.405, 0.23, 0.426);
  b.box(steel, 0, 0.793, -0.492, 1.367, 0.16, 0.032);
  stamp(rubber, plane(-0.492), -0.364, 0.881, 0.433, 0.144, 0.069, 0.058, 0.041);
  stamp(print, plane(-0.432), -0.364, 0.882, 0.382, 0.076, 0.01, 0.001, 0, 'cluster');
  stamp(rubber, plane(-0.482), 0, 0.779, 0.263, 0.202, 0.039, 0.047, 0.023);
  stamp(print, plane(-0.433), 0, 0.756, 0.156, 0.055, 0.004, 0.002, 0, 'radio');
  for (const s of sides) {
    b.rod(steel, [s * 0.098, 0.757, -0.436], [s * 0.098, 0.757, -0.413], 0.015);
    for (let i = 0; i < 4; i++) b.box(steel, s * 0.059, 0.805 + i * 0.013, -0.428, 0.101, 0.006, 0.013);
  }
  b.rod(rubber, [-0.36, 0.756, -0.497], [-0.36, 0.895, -0.273], 0.037);
  b.add(rubber, new T.TorusGeometry(0.178, 0.014, 8, 40), -0.36, 0.895, -0.273, -0.46);
  b.box(steel, -0.36, 0.895, -0.27, 0.336, 0.041, 0.026, -0.46);
  b.box(rubber, -0.36, 0.895, -0.26, 0.109, 0.086, 0.044, -0.46);
  b.box(chrome, -0.36, 0.895, -0.235, 0.029, 0.035, 0.005, -0.46);
  b.rod(steel, [0, 0.502, -0.227], [0, 0.716, -0.145], 0.011);
  oval(rubber, [0, 0.718, -0.143], 0.028, 0.028, 0.028);
  b.rod(rubber, [0, 1.372, -0.425], [0, 1.271, -0.36], 0.011);
  stamp(rubber, plane(-0.36), 0, 1.267, 0.208, 0.059, 0.016, 0.008, 0.011);
  stamp(steel, plane(-0.36), 0, 1.267, 0.196, 0.047, 0.011, 0.01);

  const body = b.finish();
  body.name = 'paykan';
  return { body, lights };
}
