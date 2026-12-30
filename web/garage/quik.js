import * as T from '../vendor/three.module.min.js';
import { BodyBatch } from './batch.js';

export const spec = {
  name: 'SAIPA Quik R',
  L: 2.0025,
  W: 0.844,
  H: 1.533,
  R: 0.293,
  axles: [-1.118, 1.294],
  rim: 1,
  accel: 5.3,
};

const { W, L, R, axles } = spec;
const sides = [-1, 1], pi = Math.PI;
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (x) => Math.max(0, Math.min(1, x));
const wave = (t) => Math.sin(pi * t);
const range = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const lerp = (a, b, t) => a.map((v, i) => mix(v, b[i], t));

function sample(rows, x, col = 1) {
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1], b = rows[i];
    if (x <= b[0]) return mix(a[col], b[col], clamp((x - a[0]) / (b[0] - a[0])));
  }
  return rows.at(-1)[col];
}

// The registration, die-cut lettering, hub of the grille and perforations share a map.
function graphics() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const c = canvas.getContext('2d');
  const rect = (color, ...p) => {
    c.fillStyle = color;
    c.fillRect(...p);
  };
  const text = (str, x, y, font, color, w) => {
    c.font = font;
    c.fillStyle = color;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(str, x, y, w);
  };
  rect('#26272b', 0, 0, 768, 168);
  rect('#faf9ee', 5, 5, 758, 158);
  rect('#16459a', 5, 5, 74, 158);
  rect('#1a9953', 11, 18, 62, 14);
  rect('#fff', 11, 32, 62, 14);
  rect('#d42129', 11, 46, 62, 14);
  text('I.R.', 42, 105, 'bold 24px sans-serif', 'white', 62);
  text('IRAN', 42, 136, 'bold 24px sans-serif', 'white', 62);
  const ink = '#12151a';
  for (const [str, x, y, size, w] of [
    ['۲۷', 162, 88, 123, 130], ['ص', 295, 88, 105, 110], ['۴۹۳', 475, 88, 124, 230],
    ['ایران', 690, 36, 44, 113], ['۶۶', 690, 115, 91, 124],
  ]) text(str, x, y, `bold ${size}px Vazir, sans-serif`, ink, w);
  rect(ink, 611, 3, 5, 162);
  for (const x of [89, 602]) rect('#676665', x, 80, 8, 8);

  const chrome = c.createLinearGradient(0, 185, 0, 304);
  ['#35373c', '#ebf1ff', '#7b8087', '#424347', '#c4c6ce'].forEach((col, i) =>
    chrome.addColorStop(i / 4, col));
  for (const [str, x, w, color] of [
    ['QUIK', 174, 326, chrome], ['R', 396, 99, '#db1321'], ['SAIPA', 617, 285, chrome],
  ]) {
    const font = 'italic 900 133px sans-serif';
    text(str, x + 3, 254, font, '#252429', w);
    text(str, x, 248, font, color, w);
  }
  c.save();
  c.translate(891, 126);
  // Three folded, chromed vanes of the SAIPA emblem.
  for (let n = 0; n < 3; n++) {
    c.beginPath();
    c.moveTo(-26, -116);
    c.lineTo(26, -116);
    c.lineTo(26, -30);
    c.lineTo(99, 14);
    c.lineTo(76, 57);
    c.lineTo(0, 14);
    c.lineTo(-26, 0);
    c.closePath();
    const g = c.createLinearGradient(-24, -45, 28, -45);
    ['#696d76', '#fdfdfd', '#a8abb0', '#464951'].forEach((v, i) => g.addColorStop(i / 3, v));
    c.fillStyle = g;
    c.fill();
    c.strokeStyle = '#303036';
    c.lineWidth = 6;
    c.stroke();
    c.rotate((2 * pi) / 3);
  }
  c.restore();
  rect('#101115', 0, 330, 1024, 182);
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x <= 30; x++) {
      c.beginPath();
      for (let i = 0; i <= 6; i++) {
        const a = (pi * (i + 0.5)) / 3;
        c.lineTo(x * 35 + (y % 2) * 17.5 + 20 * Math.cos(a), 330 + y * 23 + 15.3 * Math.sin(a));
      }
      c.strokeStyle = '#424449';
      c.lineWidth = 3;
      c.stroke();
    }
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

// Profiles of the stamped skins. The same coordinates place creases, cut lines,
// lamp lenses, and trim, including where the bumper turns onto a wing.
const nose = -1.55, cowl = -0.873, tail = 1.706, sill = 0.185;
const belt = (z) => sample([
  [nose, 0.834], [-1.24, 0.891], [cowl, 0.935], [0.45, 0.975], [1.32, 1.01], [tail, 1.009],
], z);
function ribs(z) {
  const h = belt(z);
  return [
    [sill, 0.076], [0.208, 0.049], [0.237, 0.033], [0.278, 0.023],
    [0.295 + 0.009 * z, 0.019], [0.35 + 0.021 * z, 0.024], [0.373 + 0.021 * z, 0.03],
    [0.43 + 0.025 * z, 0.033], [0.535 + 0.035 * z, 0.027], [0.645 + 0.04 * z, 0.017],
    [0.693 + 0.04 * z, 0.009], [0.705 + 0.04 * z, 0.008], [0.719 + 0.04 * z, 0.014],
    [0.78 + 0.04 * z, 0.014], [h - 0.08, 0.016], [h - 0.042, 0.025],
    [h - 0.018, 0.043], [h, 0.067],
  ];
}
const width = (z, y) => W - sample(ribs(z), y) - 0.011 * (z / tail) ** 4;
const flank = (s) => (z, y, d = 0) => [s * (width(z, y) + d), y, z];
const plan = [
  [0, 0, 1], [0.28, 0.28, 0.99], [0.45, 0.448, 0.957], [0.6, 0.593, 0.898],
  [0.7, 0.682, 0.814], [0.8, 0.755, 0.66], [0.875, 0.794, 0.499],
  [0.95, 0.815, 0.323], [1.015, 0.824, 0.16], [1.08, 0.826, 0],
];
const chin = [
  [sill, 1.924], [0.213, 1.977], [0.235, 1.987], [0.27, 1.969], [0.333, 1.964],
  [0.411, 1.998], [0.474, L], [0.517, 1.993], [0.541, 1.97], [0.566, 1.925],
  [0.585, 1.916], [0.72, 1.862], [0.761, 1.835], [0.834, 1.788],
];
const hatch = [
  [sill, 1.91], [0.215, 1.962], [0.25, 1.974], [0.34, 1.985], [0.38, 1.993],
  [0.41, 1.998], [0.493, L], [0.535, 1.999], [0.55, 1.99], [0.565, 1.956],
  [0.579, 1.941], [0.608, 1.939], [0.704, 1.944], [0.802, 1.952], [0.819, 1.958],
  [0.844, 1.963], [0.893, 1.948], [0.935, 1.925], [0.976, 1.881], [1.009, 1.842],
];
const brow = (t) => 0.761 + 0.073 * (Math.abs(t) / 1.08) ** 1.35;
const end = (e) => (a, y, d = 0) => {
  const z = e < 0 ? nose : tail, t = Math.abs(a);
  const lip = e < 0 ? 0 : 0.043 * clamp((0.406 - t) / 0.112) *
    clamp((y - 0.59) / 0.048) * clamp((0.822 - y) / 0.024);
  const x = sample(plan, t) * width(z, y) / 0.826;
  const k = sample(plan, t, 2), bend = clamp((t - 0.63) / 0.4) * pi * 0.5;
  return [
    Math.sign(a) * (x + Math.sin(bend) * d), y,
    mix(z, e * (sample(e < 0 ? chin : hatch, y) - lip), k) + e * Math.cos(bend) * d,
  ];
};
const front = end(-1), back = end(1);

export function build() {
  const b = new BodyBatch();
  const finish = (color, roughness, metalness, opts) =>
    new T.MeshStandardMaterial({ color, roughness, metalness, side: T.DoubleSide, ...opts });
  const paint = finish(0xececea, 0.27, 0.19);
  const red = finish(0xc81020, 0.226, 0.26);
  const rubber = finish(0x17181c, 0.67, 0.025);
  const trim = finish(0x35373b, 0.49, 0.1);
  const alloy = finish(0xc7c9cd, 0.238, 0.68);
  const glass = finish(0x1b2b35, 0.125, 0.44, {
    transparent: true, opacity: 0.82, forceSinglePass: true,
  });
  const ruby = finish(0x9c0714, 0.223, 0.28);
  const lights = finish(0xc1141b, 0.208, 0.24, { emissive: 0xca0601, emissiveIntensity: 0.6 });
  const beam = finish(0xe4e9ef, 0.156, 0.42, { emissive: 0xfff3dd, emissiveIntensity: 0.42 });
  const art = finish(0xffffff, 0.43, 0.12, { map: graphics(), alphaTest: 0.42 });
  const plate = [2, 2, 764, 164], logo = [772, 3, 245, 241], grille = [2, 336, 1020, 172];

  // A grid has shared normals within a panel and a hard crease at its boundary.
  function grid(mat, nx, ny, point, uv) {
    if (uv && !art.map) return;
    const pos = [], index = [], tex = [];
    const same = (i, j) => pos[3 * i] === pos[3 * j] && pos[3 * i + 1] === pos[3 * j + 1] &&
      pos[3 * i + 2] === pos[3 * j + 2];
    for (let j = 0; j <= ny; j++) {
      for (let i = 0; i <= nx; i++) {
        const u = i / nx, v = j / ny;
        pos.push(...point(u, v, i, j));
        if (uv) tex.push((uv[0] + uv[2] * u) / 1024, 1 - (uv[1] + uv[3] * (1 - v)) / 512);
        if (i && j) {
          const d = j * (nx + 1) + i, a = d - nx - 2;
          if (!same(a, a + 1) && !same(a + 1, d)) index.push(a, a + 1, d);
          if (!same(d, d - 1) && !same(d - 1, a)) index.push(d, d - 1, a);
        }
      }
    }
    const geo = new T.BufferGeometry();
    geo.setIndex(index);
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    if (uv) geo.setAttribute('uv', new T.Float32BufferAttribute(tex, 2));
    geo.computeVertexNormals();
    b.add(mat, geo);
  }
  function oval(mat, p, x, y, z, rx = 0, ry = 0, rz = 0) {
    const small = Math.max(x, y, z) < 0.1;
    b.add(mat, new T.SphereGeometry(1, small ? 10 : 14, small ? 6 : 8).scale(x, y, z), ...p, rx, ry, rz);
  }
  // Fine cut lines are ribbons on the actual skin, rather than floating rods.
  function line(mat, surface, path, w = 0.006, d = 0.003) {
    grid(mat, path.length - 1, 1, (_, v, i) => {
      const a = path[Math.max(0, i - 1)], h = path[Math.min(i + 1, path.length - 1)];
      const dx = h[0] - a[0], dy = h[1] - a[1], r = (v - 0.5) * w / Math.hypot(dx, dy);
      return surface(path[i][0] - dy * r, path[i][1] + dx * r, d);
    });
  }
  function disk(mat, surface, x, y, rx, ry, d, bulge = 0) {
    grid(mat, 18, 2, (u, v) =>
      surface(x + rx * v * Math.cos(2 * pi * u), y + ry * v * Math.sin(2 * pi * u), d + bulge * (1 - v * v)));
  }
  // Sections [arc length, lower edge, upper edge], measured around a bumper.
  function lens(mat, surf, rows, depth, crown = 0, uv) {
    grid(mat, rows.length - 1, crown ? 5 : 2, (u, v, i) => {
      const [x, y0, y1] = rows[i];
      return surf(x, mix(y0, y1, v), depth + crown * wave(u) * wave(v));
    }, uv);
    if (mat === rubber) {
      for (const edge of [1, 2]) {
        grid(mat, rows.length - 1, 1, (_, v, i) => surf(rows[i][0], rows[i][edge], mix(-0.005, depth, v)));
      }
    }
  }
  function decal(surface, uv, x, y, w, h, d) {
    grid(art, 8, 3, (u, v) => surface(x + (u - 0.5) * w, y + (v - 0.5) * h, d), uv);
  }

  // Front and rear skins, with a lowered number-plate pocket in the liftgate.
  for (const e of sides) {
    const surf = end(e), rows = e < 0 ? chin : hatch, join = ribs(e < 0 ? nose : tail);
    // At the last two columns, change from the bumper stations to the wing's
    // exact cross-section. Otherwise the sharp swages leave slivers of daylight.
    grid(paint, 48, Math.max(rows.length, join.length) - 1, (u, v) => {
      const t = (2 * u - 1) * 1.08;
      const y = mix(rows[Math.round(v * (rows.length - 1))][0],
        join[Math.round(v * (join.length - 1))][0], clamp((Math.abs(t) - 0.99) / 0.09));
      return surf(t, e < 0 ? Math.min(y, brow(t)) : y);
    });
    const y = e > 0 ? 0.713 : 0.455, z = e > 0 ? 1.913 : -2.014;
    b.box(rubber, 0, y, z, 0.542, 0.13, 0.031);
    b.box(paint, 0, y, z + e * 0.016, 0.52, 0.11, 0.003);
    grid(art, 1, 1, (u, v) => [(u - 0.5) * 0.522 * e, y + (v - 0.5) * 0.112, z + e * 0.019], plate);
  }

  // Sides are cut out all the way to the liners so the shared steering tyres
  // have room to move. The textured-plastic lips roll back into each opening.
  const radius = R + 0.045;
  b.box(rubber, 0, 0.228, 0, 1.176, 0.092, 3.78);
  for (const s of sides) {
    const side = flank(s);
    const cuts = [[nose, sill], [tail, sill]];
    for (const z of axles) {
      const arch = (i, r) => {
        const a = pi * (i - 1) / 24;
        if (i === 0 || i === 26) return [z + (i ? r : -r), sill];
        return [z - Math.cos(a) * r, R + 0.012 + Math.sin(a) * r];
      };
      for (let i = 0; i <= 26; i++) cuts.push(arch(i, radius));
      const edge = [[0, -0.01], [0, 0.012], [0.006, 0.021], [0.031, 0.019], [0.046, 0.008], [0.049, 0]];
      grid(trim, 26, edge.length - 1, (u, v, i, j) =>
        side(...arch(i, radius + edge[j][0]), edge[j][1]));
      b.box(rubber, s * 0.59, 0.429, z, 0.022, 0.453, 0.688);
      b.box(trim, s * 0.73, 0.192, z + radius + 0.012, 0.158, 0.15, 0.022, -0.085);
    }
    for (const z of [-0.72, -0.46, -0.21, 0.04, 0.27, 0.55, 0.74, 0.88]) cuts.push([z, sill]);
    cuts.sort(([a], [b]) => a - b);
    grid(paint, cuts.length - 1, ribs(0).length - 1, (u, v, i, j) => {
      const [z, cut] = cuts[i];
      return side(z, Math.max(cut, ribs(z)[j][0]));
    });
    grid(rubber, cuts.length - 1, 1, (u, v, i) => side(...cuts[i], -v * 0.24));
    const sillEdge = [[0.171, -0.014], [0.183, 0.044], [0.206, 0.049], [0.249, 0.026], [0.264, 0.003]];
    grid(trim, 12, 4, (u, v, i, j) => side(mix(-0.78, 0.956, u), ...sillEdge[j]));
    line(red, side, range(16, u => [mix(-0.716, 0.899, u), 0.219]), 0.014, 0.045);
    lens(trim, side, [[-0.7, 0.29, 0.291], [-0.42, 0.309, 0.332], [0.49, 0.334, 0.378],
      [0.816, 0.362, 0.398], [0.89, 0.391, 0.393]], 0.004);
    line(red, side, [[0.505, 0.334], [0.559, 0.377]], 0.018, 0.006);
    // Doors: shut lines, twist into the rear arch and recessed black pulls.
    for (const [z, foot] of [[-0.851, -0.709], [0.164, 0.126]]) {
      line(trim, side, range(26, t => [mix(foot, z, t ** 0.52) - 0.015 * wave(t),
        mix(0.274, belt(z), t)]));
    }
    line(trim, side, range(25, t => [mix(-0.709, 0.909, t), 0.274 + 0.011 * t]));
    line(trim, side, [[0.909, 0.285], [0.911, 0.372], [0.935, 0.456], [0.991, 0.54],
      [1.08, 0.629], [1.159, 0.692], [1.202, 0.728], [1.231, 0.746], [1.253, 0.758],
      [1.29, 0.777], [1.354, 0.843], [1.395, 0.917], [1.418, 0.97], [1.425, belt(1.425)]]);
    for (const z of [-0.023, 1.082]) {
      const y = belt(z) - 0.105;
      disk(trim, side, z, y, 0.065, 0.035, 0.005);
      for (const a of sides) oval(rubber, side(z + 0.066 * a, y, 0.012), 0.022, 0.018, 0.027);
      oval(rubber, side(z, y, 0.036), 0.018, 0.019, 0.091, -0.035);
      if (z < 0 && s < 0) disk(alloy, side, z + 0.069, y, 0.009, 0.009, 0.048);
    }
    line(trim, side, [[nose, 0.555], [-1.428, 0.532]], 0.005, 0.005);
    line(trim, side, [[tail, 0.587], [1.587, 0.559]], 0.005, 0.005);
    lens(alloy, side, [[-1.051, 0.712, 0.721], [-0.966, 0.7, 0.74], [-0.959, 0.712, 0.736]], 0.006, 0.006);
    line(beam, side, [[-1.03, 0.718], [-0.973, 0.726]], 0.012, 0.014);
    if (s < 0) {
      line(trim, side, range(36, t => [1.486 + 0.082 * Math.cos(2 * pi * t),
        0.867 + 0.082 * Math.sin(2 * pi * t)]), 0.005);
    }
  }

  // Bonnet with a pair of swages running back from the swept headlamps.
  const hood = (u, t, d = 0) => {
    const z = mix(nose, cowl, t);
    const p = front(1.08 * u, brow(1.08 * u));
    const f = 1 - u * u;
    const roll = sample([[0, 0], [0.47, 0.005], [0.63, 0.02], [0.69, 0.019], [0.86, 0.004], [1, 0]], Math.abs(u));
    return [
      mix(p[0], width(cowl, belt(cowl)) * u, t),
      belt(z) + mix(p[1] - belt(nose), 0.035 * f, t) + wave(t) * (roll + 0.017 * f) + d,
      mix(p[2], cowl - 0.094 * f, t),
    ];
  };
  grid(paint, 48, 10, (u, t) => hood(u * 2 - 1, t));
  for (const s of sides) {
    line(trim, hood, range(24, t => [s * (0.54 + 0.283 * t + 0.035 * wave(t)), t]), 0.006, 0.003);
    oval(rubber, hood(s * 0.446, 0.906, 0.005), 0.014, 0.008, 0.016);
  }
  line(trim, hood, range(34, t => [mix(-0.56, 0.56, t), 0.006]), 0.011, 0.003);

  // The door frames, curved windscreen and backlight share their actual
  // boundary curves. Leave the openings clear for the cabin behind the glass.
  const roofStart = -0.145, roofEnd = 1.361;
  const roofT = z => clamp((z - roofStart) / (roofEnd - roofStart));
  const roofY = z => 1.376 + 0.062 * wave(roofT(z)) - 0.008 * roofT(z);
  const roofX = z => 0.613 + 0.021 * wave(roofT(z)) - 0.016 * roofT(z);
  function roof(u, t, d = 0) {
    const z = mix(roofStart, roofEnd, t), f = 1 - u * u;
    return [u * roofX(z), roofY(z) + 0.054 * f + d, z + f * mix(-0.101, 0.073, t)];
  }
  grid(red, 22, 18, (u, t) => roof(2 * u - 1, t));
  const leading = v => mix(cowl, roofStart, v) - 0.079 * wave(v);
  const trailing = v => mix(tail, roofEnd, v) + 0.058 * wave(v);
  function pane(s, z, v, d = 0) {
    const x = mix(width(z, belt(z)), roofX(z), v) + 0.025 * wave(v);
    return [s * (x + d), mix(belt(z), roofY(z), v), z];
  }
  const screen = e => (u, v, d = 0) => {
    const z = e < 0 ? leading(v) : trailing(v);
    const [x, y] = pane(1, z, v);
    const edge = e < 0 ? cowl : tail;
    const low = e < 0 ? hood(u, 1) : back(0.787 * u + 0.293 * u ** 7, belt(tail));
    const high = roof(u, e < 0 ? 0 : 1);
    const f = 1 - u * u;
    return [
      x * u + (low[0] - u * width(edge, belt(edge))) * (1 - v),
      y + f * mix(e < 0 ? 0.035 : 0, 0.054, v) + d * 0.44,
      z + mix(low[2] - edge, high[2] - (e < 0 ? roofStart : roofEnd), v) +
        e * (0.023 * f * wave(v) + d),
    ];
  };
  for (const s of sides) {
    const window = (z, v, d) => pane(s, z, v, d);
    const af = v => leading(v) + 0.072 + 0.076 * clamp((v - 0.8) / 0.14) ** 2;
    const bf = v => 0.114 + 0.018 * v - 0.029 * clamp((v - 0.855) / 0.09) ** 2;
    const br = v => 0.224 + 0.017 * v + 0.033 * clamp((v - 0.855) / 0.09) ** 2;
    const split = v => 1.079 - 0.125 * v;
    const cr = v => 1.377 - 0.097 * v - 0.237 * v ** 3 - 0.084 * clamp((0.19 - v) / 0.15) ** 2;
    const posts = [leading, af, bf, br, split, cr, trailing];
    for (let k = 0; k < posts.length - 1; k++) {
      const clear = k === 1 || k === 3 || k === 4;
      const a = posts[k], h = posts[k + 1];
      const panel = (mat, lo, hi, n) => grid(mat, clear ? 8 : 3, n, (u, t) => {
        const v = mix(lo, hi, t);
        return window(mix(a(v), h(v), u), v);
      });
      panel(paint, 0, 0.023, 1);
      panel(clear ? rubber : paint, 0.023, 0.063, 2);
      panel(clear ? glass : paint, 0.063, 0.906, 14);
      panel(clear ? rubber : paint, 0.906, 0.941, 2);
      panel(paint, 0.941, 1, 2);
    }
    for (const edge of [af, bf, br, split, cr]) {
      line(rubber, window, range(18, t => {
        const v = mix(0.043, 0.923, t);
        return [edge(v), v];
      }), edge === split ? 0.026 : 0.023, 0.004);
    }
    for (const edge of [v => leading(v) + 0.022, v => 0.164 + v * 0.019, v => 1.425 - 0.075 * v - 0.248 * v ** 3]) {
      line(trim, window, range(20, v => [edge(v), v]), 0.007, 0.005);
    }
    line(trim, window, range(28, t => [mix(roofStart, roofEnd, t), 0.977]), 0.015, 0.005);
    // Triangular sail, swept arm, two-piece mirror housing and rearward glass.
    b.quad(rubber, window(-0.794, 0.047, 0.005), window(-0.573, 0.05, 0.005),
      window(-0.612, 0.349, 0.008), window(-0.663, 0.327, 0.006));
    b.rod(trim, window(-0.678, 0.126), [s * 0.916, 1.013, -0.627], 0.032);
    oval(rubber, [s * 0.943, 1.046, -0.64], 0.129, 0.069, 0.073, 0, -s * 0.24, s * 0.083);
    oval(red, [s * 0.947, 1.065, -0.657], 0.129, 0.06, 0.067, 0, -s * 0.24, s * 0.083);
    oval(alloy, [s * 0.938, 1.052, -0.587], 0.105, 0.049, 0.021, 0, -s * 0.24, s * 0.083);

    // Raised rails have a hollow underside and separate dark, flared feet.
    const rail = t => {
      const [x, y, z] = roof(s * 0.884, t);
      return [x, y + 0.061 - 0.04 * (2 * t - 1) ** 6, z];
    };
    grid(alloy, 20, 10, (u, v) => {
      const [x, y, z] = rail(mix(0.096, 0.904, u));
      return [x + 0.025 * Math.cos(2 * pi * v), y + 0.022 * Math.sin(2 * pi * v), z];
    });
    for (const foot of [0, 1]) {
      const profile = [[0, 0, 0.008], [0.058, 0.003, 0.047], [0.11, 0.014, 0.068],
        [0.154, 0.033, 0.073], [0.168, 0.04, 0.072]];
      grid(trim, 4, 10, (u, v, i) => {
        const [t, lo, hi] = profile[i];
        const [x, y, z] = roof(s * 0.884, foot ? 1 - t : t);
        return [x + 0.038 * Math.cos(2 * pi * v), y + mix(lo - 0.016, hi, 0.5 + 0.5 * Math.sin(2 * pi * v)), z];
      });
      oval(trim, roof(s * 0.883, foot ? 0.946 : 0.054), 0.043, 0.026, 0.107,
        foot ? 0.107 : -0.107);
    }
  }
  const base = roof(0, 0.061, 0.01);
  oval(rubber, base, 0.032, 0.016, 0.052);
  b.rod(rubber, base, [0, 1.608, 0.061], 0.005, 6);

  for (const e of sides) {
    const surf = screen(e), rear = e > 0;
    const half = v => (rear ? 0.839 : 0.94) - (rear ? 0.112 : 0.029) *
      clamp((Math.abs(v - 0.5) - 0.295) / 0.205) ** 2;
    const panel = (mat, lo, hi, n) => grid(mat, 26, n, (u, t) => {
      const v = mix(lo, hi, t);
      return surf((u * 2 - 1) * half(v), v);
    });
    panel(rear ? paint : rubber, 0, 0.037, 2);
    panel(rubber, 0.037, 0.084, 2);
    panel(glass, 0.084, 0.919, 15);
    panel(rubber, 0.919, 0.962, 2);
    panel(paint, 0.962, 1, 2);
    for (const s of sides) {
      grid(paint, 6, 22, (u, v) => surf(s * mix(half(v), 1, u), v));
      line(rubber, surf, range(24, t => {
        const v = mix(0.04, 0.958, t);
        return [s * half(v), v];
      }), 0.05, 0.004);
      if (rear) line(trim, surf, range(18, v => [s * (0.887 + 0.018 * v), v]), 0.008, 0.005);
      else line(rubber, surf, range(14, t => [mix(-0.824, -0.012, t) * s, 0.092 + 0.036 * t]), 0.025, 0.014);
    }
  }
  const rearGlass = screen(1);
  for (let i = 0; i < 10; i++) {
    line(trim, rearGlass, range(16, t => [mix(-0.793, 0.793, t), 0.17 + 0.071 * i]), 0.003, -0.003);
  }
  oval(rubber, rearGlass(-0.432, 0.074, 0.016), 0.033, 0.025, 0.029);
  b.rod(trim, rearGlass(-0.432, 0.074, 0.026), rearGlass(-0.16, 0.197, 0.027), 0.012);
  b.rod(trim, rearGlass(-0.16, 0.197, 0.027), rearGlass(0.036, 0.203, 0.023), 0.009);
  line(rubber, rearGlass, range(15, t => [mix(-0.238, 0.464, t), 0.195 + 0.012 * wave(t)]), 0.041, 0.017);
  line(trim, rearGlass, range(15, t => [mix(-0.238, 0.464, t), 0.211 + 0.012 * wave(t)]), 0.01, 0.023);

  // Liftgate visor and high stop lamp.
  const visor = (u, v, d = 0) => {
    const [x, y, z] = roof(u, 1);
    return [x, y + 0.012 - 0.056 * v, z + 0.056 * (1 - u ** 4) + d];
  };
  grid(red, 22, 4, (u, v) => lerp(roof(u * 2 - 1, 0.949), visor(u * 2 - 1, 0), v));
  grid(red, 22, 2, (u, v) => visor(u * 2 - 1, v));
  grid(trim, 22, 2, (u, v) => lerp(visor(u * 2 - 1, 1), rearGlass(u * 2 - 1, 0.907), v));
  for (const s of sides) {
    b.quad(red, roof(s, 0.949), visor(s, 0), visor(s, 1), rearGlass(s, 0.907));
  }
  grid(ruby, 14, 1, (u, v) => visor(0.641 * (u - 0.5), 0.22 + 0.67 * v, 0.003));
  grid(lights, 14, 1, (u, v) => visor(0.594 * (u - 0.5), 0.31 + 0.46 * v, 0.006));

  // Dark door cards block the inside face of the painted quarter panels.
  b.box(rubber, 0, 0.868, -0.623, 1.463, 0.125, 0.425, -0.062);
  b.box(trim, 0, 0.922, 1.286, 1.391, 0.095, 0.65, -0.035);
  b.box(rubber, 0, 1.328, -0.278, 0.234, 0.067, 0.032);
  b.rod(rubber, [0, 1.332, -0.278], [0, 1.412, -0.212], 0.011);
  for (const s of sides) {
    b.box(rubber, s * 0.749, 0.735, 0.327, 0.05, 0.411, 2.339, -0.029);
    for (const z of [0.183, 1.038]) {
      oval(trim, [s * 0.363, 0.814, z], 0.244, 0.292, 0.11, 0.15);
      oval(rubber, [s * 0.363, 1.134, z + 0.051], 0.125, 0.091, 0.073, 0.17);
    }
  }
  b.add(rubber, new T.TorusGeometry(0.166, 0.018, 6, 22), -0.369, 0.916, -0.368, -0.4);
  oval(trim, [-0.369, 0.916, -0.376], 0.082, 0.062, 0.049);

  // Split rear clusters. Each lens follows the narrowing shoulder; the lower
  // clear prisms and the two red filaments are inside a raised garnet reveal.
  const tailLamp = [
    [0.288, 0.849, 0.856], [0.306, 0.841, 0.874], [0.35, 0.824, 0.885],
    [0.379, 0.784, 0.889], [0.415, 0.754, 0.891], [0.463, 0.742, 0.893],
    [0.53, 0.738, 0.896], [0.566, 0.735, 0.9], [0.61, 0.732, 0.925],
    [0.67, 0.731, 0.947], [0.739, 0.733, 0.96], [0.805, 0.74, 0.967],
    [0.856, 0.755, 0.968], [0.9, 0.779, 0.967], [0.938, 0.827, 0.962],
    [0.969, 0.897, 0.955], [0.982, 0.935, 0.947],
  ];
  const headlights = [
    [0.353, 0.612, 0.623], [0.378, 0.59, 0.66], [0.401, 0.583, 0.694],
    [0.447, 0.586, 0.762], [0.491, 0.595, 0.778], [0.542, 0.604, 0.786],
    [0.614, 0.619, 0.792], [0.685, 0.631, 0.798], [0.762, 0.641, 0.798],
    [0.817, 0.65, 0.795], [0.866, 0.702, 0.792], [0.907, 0.773, 0.784],
  ];
  const around = (surf, s) => (x, y, d) => surf(s * x, y, d);
  for (const s of sides) {
    const rear = around(back, s), face = around(front, s);
    lens(rubber, rear, tailLamp, 0.009);
    lens(ruby, rear, tailLamp.map(([x, a, h]) =>
      [x, mix(a, h, 0.047), mix(h, a, 0.041)]), 0.016, 0.008);
    lens(lights, rear, [[0.329, 0.852, 0.855], [0.375, 0.817, 0.87],
      [0.436, 0.827, 0.872], [0.5, 0.83, 0.875], [0.547, 0.834, 0.875]], 0.026, 0.006);
    lens(lights, rear, [[0.588, 0.827, 0.878], [0.619, 0.812, 0.906],
      [0.674, 0.804, 0.923], [0.733, 0.806, 0.928], [0.789, 0.82, 0.923],
      [0.828, 0.875, 0.91]], 0.029, 0.009);
    for (const [x, y, w, h] of [[0.464, 0.79, 0.044, 0.024], [0.727, 0.776, 0.083, 0.024]]) {
      lens(trim, rear, [[x - w, y - h, y + h], [x, y - h, y + h], [x + w, y + 0.002, y + h]], 0.028);
      lens(alloy, rear, [[x - w + 0.009, y - h + 0.007, y + h - 0.005],
        [x, y - h + 0.006, y + h - 0.005], [x + w - 0.007, y + 0.002, y + h - 0.005]], 0.032, 0.004);
      for (let k = -2; k <= 2; k++) {
        const px = x + w * k * 0.245;
        line(paint, rear, [[px, y - 0.009 + 0.003 * k], [px + 0.004, y + 0.017]], 0.004, 0.038);
      }
    }
    for (let n = 0; n < 3; n++) {
      const y = 0.813 + n * 0.025;
      line(ruby, rear, [[0.622, y + 0.007], [0.674, y], [0.737, y], [0.786, y + 0.009]], 0.006, 0.04);
    }
    line(lights, rear, [[0.599, 0.89], [0.655, 0.925], [0.73, 0.942],
      [0.802, 0.947], [0.872, 0.947], [0.94, 0.938]], 0.012, 0.03);
    line(rubber, rear, [[0.544, 0.735], [0.562, 0.824], [0.577, 0.913]], 0.011, 0.039);
    line(trim, rear, [[0, 0.577], [0.179, 0.577], [0.305, 0.577], [0.421, 0.578],
      [0.48, 0.59], [0.504, 0.609], [0.52, 0.639], [0.544, 0.738]], 0.006, 0.005);
    line(trim, rear, [[0.574, 0.907], [0.648, 0.952], [0.722, 0.986], [0.825, 1.009]], 0.006, 0.006);
    line(trim, rear, [[1.077, 0.587], [0.984, 0.634], [0.956, 0.69], [0.938, 0.829]], 0.005, 0.007);
    for (const x of [0.371, 0.795]) {
      disk(trim, rear, x, 0.47, 0.015, 0.015, 0.004);
      disk(paint, rear, x, 0.47, 0.012, 0.012, 0.007);
    }
    // Rear valance, reflectors and contrasting skid moulding.
    lens(trim, rear, [[0, 0.208, 0.389], [0.212, 0.208, 0.39], [0.426, 0.211, 0.391],
      [0.572, 0.217, 0.39], [0.673, 0.226, 0.386], [0.756, 0.236, 0.38],
      [0.801, 0.258, 0.368], [0.822, 0.298, 0.32]], 0.008, 0.007);
    lens(ruby, rear, [[0.567, 0.336, 0.367], [0.584, 0.323, 0.377], [0.649, 0.316, 0.376],
      [0.735, 0.313, 0.37], [0.773, 0.321, 0.356], [0.783, 0.336, 0.348]], 0.022, 0.006);
    line(red, rear, [[0.59, 0.352], [0.683, 0.35], [0.754, 0.343]], 0.018, 0.03);
    lens(red, rear, [[0, 0.182, 0.28], [0.134, 0.182, 0.28], [0.267, 0.185, 0.278],
      [0.374, 0.19, 0.278], [0.425, 0.202, 0.267], [0.447, 0.209, 0.231]], 0.025, 0.005);
    for (const x of [0.064, 0.194, 0.324]) {
      line(ruby, rear, [[x, 0.187], [x, 0.209], [x, 0.226]], 0.056, 0.035);
    }

    // Fluted reflectors and projector bowls behind the dark Quik bezels.
    lens(rubber, face, headlights, 0.009, 0.004);
    lens(trim, face, headlights.slice(1, -1).map(([x, a, h]) =>
      [x, a + 0.013, h - 0.013]), 0.018, 0.007);
    for (const [x, y, r] of [[0.472, 0.684, 0.061], [0.642, 0.708, 0.082]]) {
      disk(rubber, face, x, y, r * 1.09, r * 0.947, 0.024);
      disk(alloy, face, x, y, r, r * 0.851, 0.027, 0.015);
      disk(trim, face, x, y, r * 0.722, r * 0.63, 0.039, 0.009);
      disk(beam, face, x, y, r * 0.51, r * 0.5, 0.044, 0.011);
    }
    lens(alloy, face, [[0.751, 0.665, 0.778], [0.798, 0.672, 0.778], [0.863, 0.764, 0.777]], 0.031, 0.005);
    for (let i = 0; i < 4; i++) {
      const x = 0.755 + 0.018 * i;
      line(paint, face, [[x, 0.68 + 0.01 * i], [x + 0.024, 0.773]], 0.007, 0.037);
    }
    line(alloy, face, [[0.386, 0.605], [0.453, 0.607], [0.55, 0.627], [0.673, 0.649],
      [0.788, 0.659]], 0.012, 0.03);
    line(trim, face, [[0.812, 0.647], [0.907, 0.616], [1, 0.577], [1.08, 0.555]], 0.005, 0.006);
    lens(rubber, face, [[0.456, 0.294, 0.305], [0.493, 0.304, 0.343], [0.556, 0.31, 0.371],
      [0.606, 0.262, 0.391], [0.681, 0.257, 0.405], [0.74, 0.282, 0.407],
      [0.77, 0.32, 0.386], [0.779, 0.353, 0.371]], 0.01, 0.009);
    disk(trim, face, 0.68, 0.339, 0.068, 0.058, 0.021);
    disk(alloy, face, 0.68, 0.339, 0.049, 0.044, 0.025, 0.005);
    disk(beam, face, 0.68, 0.339, 0.034, 0.029, 0.032, 0.009);
    lens(beam, face, [[0.48, 0.309, 0.317], [0.519, 0.318, 0.344],
      [0.588, 0.35, 0.373], [0.639, 0.38, 0.39]], 0.024, 0.006);
    line(red, face, [[0.463, 0.3], [0.507, 0.35], [0.581, 0.387],
      [0.641, 0.405], [0.704, 0.413], [0.754, 0.406]], 0.012, 0.018);
  }
  // Key lip and the two separate emblems on the liftgate.
  line(trim, back, range(16, u => [mix(-0.299, 0.299, u), 0.817]), 0.009, 0.005);
  decal(back, logo, 0, 0.868, 0.102, 0.099, 0.012);
  decal(back, [4, 178, 451, 139], 0.224, 0.912, 0.175, 0.054, 0.011);
  decal(back, [471, 178, 292, 139], -0.219, 0.912, 0.155, 0.045, 0.011);
  oval(alloy, [-0.578, 0.188, 1.908], 0.058, 0.037, 0.047);
  oval(rubber, [-0.578, 0.19, 1.924], 0.049, 0.031, 0.038);
  // Twin honeycomb openings and short chrome wings framing the emblem.
  const both = rows => [...rows.slice(1).reverse().map(([x, a, h]) => [-x, a, h]), ...rows];
  lens(rubber, front, both([[0, 0.565, 0.731], [0.17, 0.571, 0.734], [0.241, 0.58, 0.735],
    [0.288, 0.603, 0.738], [0.325, 0.652, 0.739], [0.355, 0.717, 0.738]]), 0.007, 0.006);
  lens(art, front, both([[0, 0.579, 0.72], [0.14, 0.583, 0.723], [0.23, 0.59, 0.724],
    [0.283, 0.622, 0.726], [0.318, 0.689, 0.728], [0.332, 0.712, 0.727]]), 0.016, 0.004, grille);
  for (const s of sides) {
    line(alloy, around(front, s), [[0.049, 0.626], [0.085, 0.658], [0.18, 0.663],
      [0.263, 0.669], [0.329, 0.678]], 0.014, 0.024);
  }
  decal((x, y, d) => front(-x, y, d), logo, 0, 0.658, 0.133, 0.132, 0.033);
  lens(trim, front, both([[0, 0.226, 0.532], [0.204, 0.226, 0.531], [0.315, 0.23, 0.527],
    [0.353, 0.265, 0.523], [0.386, 0.322, 0.494], [0.399, 0.354, 0.44],
    [0.405, 0.378, 0.405]]), 0.009, 0.006);
  lens(art, front, both([[0, 0.238, 0.389], [0.18, 0.238, 0.389],
    [0.268, 0.239, 0.388], [0.31, 0.244, 0.386], [0.344, 0.298, 0.38],
    [0.374, 0.345, 0.371]]), 0.019, 0.003, grille);
  lens(red, front, both([[0, 0.179, 0.237], [0.178, 0.18, 0.237], [0.309, 0.182, 0.238],
    [0.391, 0.189, 0.234], [0.45, 0.202, 0.228], [0.478, 0.21, 0.216]]), 0.019, 0.005);

  return { body: b.finish(), lights };
}
