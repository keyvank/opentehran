import * as T from '../vendor/three.module.min.js';
import { BodyBatch } from './batch.js';

// Short-wheelbase hardtop. The bumper and the door-mounted spare are included
// in the length; the loaded rain-gutter basket sets the overall height.
export const spec = {
  name: 'Nissan Patrol 160 4×4',
  L: 2.125,
  W: 0.878,
  H: 2.178,
  R: 0.376,
  axles: [-1.28, 1.07],
  rim: 3,
  accel: 4.25,
};

const sides = [-1, 1], pi = Math.PI;
const nose = -1.945, tail = 1.8, sill = 0.402, belt = 1.117, gutter = 1.754;
const mix = (a, b, t) => a + (b - a) * t;

// The lettering, glass fluting and tyre ink share one local decal sheet.
function graphics() {
  const tiles = {};
  if (typeof document === 'undefined') return { tiles };
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  const c = canvas.getContext('2d');
  function tile(id, x, y, w, h, draw) {
    tiles[id] = [(x + 1) / 1024, 1 - (y + h - 1) / 1024, (w - 2) / 1024, (h - 2) / 1024];
    c.save();
    c.translate(x, y);
    c.beginPath();
    c.rect(0, 0, w, h);
    c.clip();
    draw(w, h);
    c.restore();
  }
  function rect(color, x, y, w, h) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function text(word, x, y, px, color, max, font = 'Arial') {
    c.font = `900 ${px}px ${font}, sans-serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = color;
    c.fillText(word, x, y, max);
  }
  const ink = '#121719', paper = '#fff9e6';
  tile('plate', 0, 0, 512, 112, () => {
    rect(ink, 0, 0, 512, 112);
    rect('#fafaf4', 5, 5, 502, 102);
    rect('#1347a0', 5, 5, 48, 102);
    for (const [j, color] of ['#209153', 'white', '#cf1b28'].entries()) rect(color, 10, 12 + j * 8, 38, 8);
    text('I.R.', 29, 68, 15, 'white', 40);
    text('IRAN', 29, 90, 16, 'white', 40);
    text('۲۴', 112, 62, 84, ink, 92, 'Vazir');
    text('س', 205, 56, 68, ink, 75, 'Vazir');
    text('۱۶۰', 323, 62, 84, ink, 142, 'Vazir');
    rect(ink, 409, 0, 4, 112);
    text('ایران', 459, 23, 31, ink, 76, 'Vazir');
    text('۱۱', 459, 75, 63, ink, 75, 'Vazir');
  });
  tile('nissan', 0, 120, 512, 108, (w, h) => {
    rect(ink, 0, 0, w, h);
    for (const [i, l] of [...'NISSAN'].entries()) text(l, 52 + i * 82, 57, 98, '#fffefa', 78);
  });
  tile('patrol', 0, 236, 512, 96, (w, h) => {
    rect('#192023', 0, 0, w, h);
    text('PATROL', 172, 52, 94, '#efede6', 324);
    rect('#b82315', 343, 6, 163, 84);
    text('4WD', 423, 54, 68, paper, 143);
  });
  tile('club', 0, 340, 352, 156, () => {
    rect('#f1d39a', 0, 0, 352, 156);
    rect('#1f372f', 6, 6, 340, 144);
    c.fillStyle = '#ec8c36';
    c.beginPath();
    c.arc(218, 55, 37, 0, 2 * pi);
    c.fill();
    c.fillStyle = paper;
    c.beginPath();
    for (const [x, y] of [[22, 98], [103, 53], [132, 64], [170, 18], [230, 77], [253, 60], [330, 98]])
      c.lineTo(x, y);
    c.fill();
    text('D A M A V A N D', 176, 125, 29, paper, 290);
  });
  tile('tyre', 512, 0, 512, 512, () => {
    c.translate(256, 256);
    for (const [word, sign] of [['ALBORZ   A/T', 1], ['ALL  TERRAIN', -1]]) {
      for (let i = 0; i < word.length; i++) {
        c.save();
        c.rotate(sign * (i - (word.length - 1) / 2) * 0.124);
        text(word[i], 0, -sign * 213, 30, '#eee9d9', 23);
        c.restore();
      }
    }
    for (const s of sides) {
      c.save();
      c.rotate(s * pi / 2);
      for (let i = -1; i <= 1; i++) rect('#c4bcaa', 15 * i - 4, -227, 8, 27);
      c.restore();
    }
  });
  const lenses = [
    ['head', '#c4e0e6', '#fffde3', '#59636a'],
    ['amber', '#ff8b04', '#ffe761', '#9c3d03'],
    ['stop', '#df0b14', '#ff6446', '#650207'],
    ['clear', '#aeb4b6', '#fffde6', '#5b6065'],
  ];
  lenses.forEach(([key, face, bulb, edge], i) => {
    tile(key, (i % 2) * 512, 512 + Math.floor(i / 2) * 256, 512, 256, (w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      [edge, face, edge, bulb, face, edge].forEach((col, j) => g.addColorStop(j / 5, col));
      rect(g, 0, 0, w, h);
      c.save();
      c.scale(1.7, 1);
      const l = c.createRadialGradient(150, 128, 5, 150, 128, 120);
      l.addColorStop(0, bulb);
      l.addColorStop(0.58, face);
      l.addColorStop(0.92, edge + '88');
      l.addColorStop(1, edge + '00');
      rect(l, 0, 0, w, h);
      c.restore();
      for (let x = 0; x < w; x += 13) {
        rect('#0300004a', x, 0, 2, h);
        rect('#ffffff55', x + 3, 0, 3, h);
      }
      for (let y = 0; y < h; y += 14) rect('#ffffff48', 0, y, w, 3);
    });
  });
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return { tiles, map };
}

// A small rolled edge rather than a sharp box on pressings, caps and luggage.
function rolled(w, h, d, radius) {
  const g = new T.BoxGeometry(1, 1, 1, 3, 3, 3);
  const { position, normal } = g.attributes;
  const half = new T.Vector3(w, h, d).multiplyScalar(0.5).subScalar(radius);
  const p = new T.Vector3(), dir = new T.Vector3();
  for (let i = 0; i < position.count; i++) {
    p.fromBufferAttribute(position, i);
    dir.copy(p).multiplyScalar(2).round().normalize();
    p.set(Math.sign(p.x), Math.sign(p.y), Math.sign(p.z)).multiply(half).addScaledVector(dir, radius);
    position.setXYZ(i, p.x, p.y, p.z);
    normal.setXYZ(i, dir.x, dir.y, dir.z);
  }
  return g;
}

export function build() {
  const b = new BodyBatch(), { map, tiles } = graphics();
  const finish = (color, roughness, metalness = 0, opts) =>
    new T.MeshStandardMaterial({ color, roughness, metalness, side: T.DoubleSide, ...opts });
  const paint = finish(0x195540, 0.27, 0.36);
  const ivory = finish(0xe4ddc4, 0.34, 0.19);
  const rubber = finish(0x1d1e20, 0.86);
  const black = finish(0x090d10, 0.78);
  const gunmetal = finish(0x303638, 0.37, 0.56);
  const chrome = finish(0xc9cdca, 0.22, 0.77);
  const alloy = finish(0x9ca09d, 0.4, 0.58);
  const amber = finish(0xf89114, 0.25, 0.16);
  const red = finish(0xb61c12, 0.32, 0.2);
  const tan = finish(0xb48250, 0.83);
  const glass = finish(0x18323b, 0.1, 0.26, {
    transparent: true, opacity: 0.7, depthWrite: false,
  });
  const ink = finish(0xffffff, 0.32, 0.14, { map: map || null, alphaTest: 0.3 });
  const lights = finish(0xff3026, 0.22, 0.1, {
    map: map || null, emissive: 0xce0803, emissiveMap: map || null, emissiveIntensity: 0.6,
  });
  const box = b.box.bind(b), rod = b.rod.bind(b), quad = b.quad.bind(b);
  const round = (m, x, y, z, w, h, d, r, ...rot) => b.add(m, rolled(w, h, d, r), x, y, z, ...rot);
  function stamp(key, pts) {
    const g = new T.BufferGeometry();
    const [u, v, w, h] = tiles[key] || [0, 0, 1, 1];
    g.setAttribute('position', new T.Float32BufferAttribute(pts.flat(), 3));
    g.setAttribute('uv', new T.Float32BufferAttribute([u, v, u + w, v, u + w, v + h, u, v + h], 2));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    b.add(key === 'stop' ? lights : ink, g);
  }
  function label(key, x, y, z, w, h, dir = 1) {
    const a = x - dir * w / 2, c = x + dir * w / 2, lo = y - h / 2, hi = y + h / 2;
    stamp(key, [[a, lo, z], [c, lo, z], [c, hi, z], [a, hi, z]]);
  }
  function plate(x, y, z, dir, w) {
    const h = w * 0.219;
    round(black, x, y, z, w + 0.021, h + 0.019, 0.026, 0.009);
    label('plate', x, y, z + dir * 0.014, w, h, dir);
    for (const s of sides) {
      const px = x + s * (w * 0.365);
      rod(alloy, [px, y, z], [px, y, z + dir * 0.017], 0.0045, 6);
    }
  }
  function strip(m, p, q) {
    for (let i = 1; i < p.length; i++) {
      if (p[i] !== q[i] || p[i - 1] !== q[i - 1]) quad(m, p[i - 1], p[i], q[i], q[i - 1]);
    }
  }
  function seam(points, r = 0.004, m = black) {
    for (let i = 1; i < points.length; i++) rod(m, points[i - 1], points[i], r, 5);
  }

  // The side stamping has a tucked-in rocker, an outward swage below the
  // stripe and a soft shoulder. Crop the metal at the actual arch profile.
  const profile = [
    [sill, 0.802], [0.431, 0.828], [0.52, 0.841], [0.835, 0.844],
    [0.905, 0.85], [0.925, 0.85], [0.94, 0.844], [1.071, 0.844],
    [1.097, 0.837], [belt, 0.821],
  ];
  function width(y) {
    for (let i = 1; i < profile.length; i++) {
      const [a, x] = profile[i - 1], [c, x1] = profile[i];
      if (y <= c) return mix(x, x1, (y - a) / (c - a));
    }
    return 0.821;
  }
  const arch = (z, i, out = 0) => {
    const t = (i / 18) * pi;
    return [z - Math.cos(t) * (0.445 + out), sill + Math.sin(t) ** 0.82 * (0.433 + out)];
  };
  const stations = [[nose + 0.061, sill]];
  for (const z of spec.axles) for (let i = 0; i <= 18; i++) stations.push(arch(z, i));
  stations.push([tail - 0.061, sill]);
  for (const s of sides) {
    const flank = (z, y, out = 0) => [s * (width(y) + out), y, z];
    const edge = stations.map(([z, y]) => flank(z, y));
    const row = (y) => stations.map(([z, cut], i) => cut < y ? flank(z, y) : edge[i]);
    for (let i = 1; i < profile.length; i++) strip(paint, row(profile[i - 1][0]), row(profile[i][0]));
    strip(black, edge, stations.map(([z, y]) => [s * 0.525, y, z]));
    for (const z of spec.axles) {
      const lip = (r, lift) => Array.from({ length: 19 }, (_, i) => flank(...arch(z, i, r), lift));
      strip(rubber, lip(0, -0.035), lip(0, 0.049));
      strip(gunmetal, lip(0, 0.049), lip(0.022, 0.055));
      strip(paint, lip(0.022, 0.055), lip(0.061, 0.014));
      strip(paint, lip(0.061, 0.014), lip(0.067, 0));
      box(black, s * 0.537, 0.623, z, 0.04, 0.444, 0.96);
      box(rubber, s * 0.775, 0.324, z + 0.446, 0.222, 0.232, 0.016, 0.11);
      box(gunmetal, s * 0.775, 0.389, z + 0.461, 0.212, 0.025, 0.01);
      label('nissan', s * 0.775, 0.263, z + 0.466, 0.145, 0.032);
    }
    const end = s < 0 ? nose : tail;
    const corner = (y, x) => Array.from({ length: 5 }, (_, i) => {
      const t = (i / 8) * pi;
      return [x * (width(y) - 0.061 * (1 - Math.cos(t))), y, end - s * 0.061 * (1 - Math.sin(t))];
    });
    for (let i = 1; i < profile.length; i++) {
      const a = profile[i - 1][0], c = profile[i][0];
      for (const x of sides) strip(paint, corner(a, x), corner(c, x));
      quad(paint, ...sides.map(x => corner(a, x)[4]), corner(c, 1)[4], corner(c, -1)[4]);
    }
    for (const x of sides) {
      const arc = corner(belt, x), tip = [x * width(belt), belt, end];
      quad(paint, tip, arc[0], arc[1], arc[2]);
      quad(paint, tip, arc[2], arc[3], arc[4]);
    }

    // Period dealer tape: three colours climbing up the rear haunch.
    for (const [m, a, h] of [[tan, 0, 0.027], [amber, 0.032, 0.017], [ivory, 0.055, 0.009]]) {
      const tape = (lift) => [[-1.865, 0.947], [0.397, 0.947], [0.812, 1.005], [1.725, 1.005]]
        .map(([z, y]) => flank(z - 0.49 * lift, y + lift, 0.002));
      strip(m, tape(a), tape(a + h));
    }
    // Door shut line and pressed-in handle pocket.
    const jamb = z => profile.slice(2).map(([y]) => flank(z, y, 0.003));
    seam([...jamb(-0.727).reverse(), flank(-0.702, 0.479), flank(-0.656, 0.465),
      flank(0.205, 0.465), flank(0.26, 0.48), ...jamb(0.282)]);
    round(black, s * 0.848, 1.048, 0.124, 0.018, 0.063, 0.178, 0.008);
    round(chrome, s * 0.866, 1.056, 0.124, 0.032, 0.025, 0.158, 0.01);
    rod(chrome, [s * 0.84, 1.049, 0.241], [s * 0.856, 1.049, 0.241], 0.013);
    for (let j = 0; j < 5; j++) box(gunmetal, s * 0.846, 1.04, -0.994 + j * 0.04, 0.01, 0.055, 0.016, 0.18);
    box(rubber, s * 0.846, 1.038, -1.705, 0.016, 0.046, 0.102);
    round(amber, s * 0.86, 1.038, -1.705, 0.02, 0.033, 0.087, 0.008);
    const badge = (z, y) => [s * 0.855, y, -1.261 - s * z];
    box(chrome, s * 0.848, 1.042, -1.261, 0.011, 0.048, 0.23);
    stamp('patrol', [badge(-0.109, 1.023), badge(0.109, 1.023), badge(0.109, 1.061), badge(-0.109, 1.061)]);
    // Nerf step with non-slip parallel inserts.
    for (const z of [-0.59, 0.394]) box(gunmetal, s * 0.703, 0.333, z, 0.416, 0.036, 0.056);
    round(alloy, s * 0.858, 0.36, -0.105, 0.18, 0.054, 1.29, 0.02);
    for (let j = 0; j < 3; j++) box(rubber, s * (0.836 + j * 0.038), 0.388, -0.105, 0.02, 0.012, 1.213);
    for (const z of [-0.729, 0.519]) box(gunmetal, s * 0.86, 0.36, z, 0.181, 0.056, 0.048);
  }
  round(black, -0.842, 0.775, 1.61, 0.015, 0.126, 0.171, 0.007);
  round(paint, -0.848, 0.775, 1.61, 0.015, 0.115, 0.161, 0.007);
  rod(chrome, [-0.854, 0.778, 1.664], [-0.86, 0.778, 1.664], 0.012, 8);
  box(black, 0, 0.606, -0.066, 1.089, 0.42, 3.686);
  box(rubber, 0, 0.849, -0.074, 1.622, 0.084, 3.696);
  for (const s of sides) box(gunmetal, s * 0.416, 0.375, -0.062, 0.109, 0.132, 3.77);

  // A folded edge around a lightly domed bonnet, with a higher centre pressing.
  const screenZ = y => -0.75 + (y - belt) * 0.507;
  for (const s of sides) {
    const hood = (z, rise) => [
      [0, 0.052], [0.46, 0.046], [0.51, 0.04], [0.558, 0.021],
      [0.619, 0.022], [0.632, 0.018], [0.646, 0.022], [0.791, 0.015], [0.821, 0],
    ].map(([x, h]) => [x * s, belt + h + rise * (1 - (x / 0.821) ** 2), z]);
    const end = hood(nose, -0.032);
    strip(paint, end, hood(-1.886, -0.012));
    strip(paint, hood(-1.886, -0.012), hood(-0.75, 0.016).map(([x, y]) => [x, y, screenZ(y)]));
    strip(paint, end, end.map(([x, , z]) => [x, belt, z]));
    box(black, s * 0.632, 1.138, -1.338, 0.008, 0.008, 1.14, -0.01);
    for (let i = 0; i < 10; i++) box(rubber, s * (0.1 + 0.032 * i), 1.183 - i * 0.0008, -0.853, 0.014, 0.006, 0.099);
  }

  // Cabin panels are open frames. A double return around each filleted opening
  // carries the glazing bead; the view through to the seats is unobstructed.
  const sideX = y => 0.821 - (y - belt) * 0.104;
  const hatchZ = y => tail - (y - belt) * 0.059;
  const endPanel = (s) => (x, y, out = 0) => [x, y, (s < 0 ? screenZ(y) : hatchZ(y)) + s * out];
  function pane(point, left, right, gapL, gapR, lo, hi, radius) {
    const loop = (inset, depth, outer = false) => {
      const path = [];
      for (const [x, gap, dir, y, up] of [
        [left, gapL, 1, lo, 1], [right, gapR, -1, lo, 1],
        [right, gapR, -1, hi, -1], [left, gapL, 1, hi, -1],
      ]) {
        const r = outer ? 0 : radius - inset;
        const cornerY = outer ? (up === 1 ? belt : gutter) : y + up * inset;
        for (let i = 0; i <= 4; i++) {
          const angle = (up === dir ? i : 4 - i) * pi / 8;
          const v = cornerY + up * r * (1 - Math.sin(angle));
          const u = x(v) + dir * (outer ? 0 : gap + inset + r * (1 - Math.cos(angle)));
          path.push(point(u, v, depth));
        }
      }
      return [...path, path[0]];
    };
    const outer = loop(0, 0, true), lip = loop(0, 0), reveal = loop(0.009, 0.009);
    const gasket = loop(0.023, 0.007), inner = loop(0.028, -0.005);
    strip(paint, outer, lip);
    strip(rubber, lip, reveal);
    strip(black, reveal, gasket);
    strip(gunmetal, gasket, inner);
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(inner.slice(0, -1).flat(), 3));
    const idx = [];
    for (let j = 1; j < inner.length - 2; j++) idx.push(0, j, j + 1);
    g.setIndex(idx);
    b.add(glass, g);
  }
  for (const s of sides) {
    const side = (z, y, out = 0) => [s * (sideX(y) + out), y, z];
    pane(side, screenZ, () => 0.282, 0.054, 0.029, 1.151, 1.72, 0.055);
    pane(side, () => 0.282, hatchZ, 0.075, 0.125, 1.152, 1.715, 0.085);
    for (const z of [-0.315, 1.007]) {
      const a = side(z, 1.169), c = side(z, 1.699);
      rod(rubber, a, c, z < 0 ? 0.013 : 0.019);
      rod(alloy, side(z, 1.173, 0.016), side(z, 1.699, 0.016), 0.005);
    }
    for (const z of [0.282, 0.306]) seam([side(z, belt, 0.002), side(z, gutter, 0.002)]);
    seam([side(-0.691, 1.141), side(0.27, 1.141)], 0.011, chrome);
    seam([side(0.411, 1.141), side(1.613, 1.141)], 0.008, gunmetal);
    box(black, 0.794 * s, 1.393, 1.64, 0.025, 0.204, 0.088, 0, 0, 0.104 * s);
    for (let i = 0; i < 5; i++)
      rod(gunmetal, side(1.6, 1.323 + i * 0.035, 0.017), side(1.682, 1.323 + i * 0.035, 0.017), 0.009, 5);
    // Quarter-light mounted door mirrors with a folding chrome stay.
    round(gunmetal, s * 0.834, 1.182, -0.553, 0.055, 0.107, 0.11, 0.015);
    rod(chrome, [s * 0.836, 1.187, -0.55], [s * 0.999, 1.213, -0.51], 0.017);
    rod(gunmetal, [s * 0.999, 1.213, -0.51], [s * 0.999, 1.31, -0.51], 0.023);
    round(gunmetal, s * 1.002, 1.345, -0.511, 0.149, 0.186, 0.068, 0.027, 0, -s * 0.23);
    round(chrome, s * 0.994, 1.345, -0.478, 0.129, 0.166, 0.016, 0.007, 0, -s * 0.23);
  }
  const wind = endPanel(-1), hatch = endPanel(1);
  pane(wind, y => -sideX(y), sideX, 0.047, 0.047, 1.184, 1.718, 0.069);
  pane(hatch, y => -sideX(y), () => -0.137, 0.113, 0.029, 1.145, 1.712, 0.074);
  pane(hatch, () => -0.137, sideX, 0.035, 0.113, 1.145, 1.712, 0.074);
  seam([hatch(-0.137, belt, 0.003), hatch(-0.137, gutter, 0.003)], 0.006);
  for (const x of [-0.356, 0.344]) {
    rod(gunmetal, wind(x - 0.236, 1.185, 0.024), wind(x + 0.076, 1.265, 0.024), 0.009);
    rod(black, wind(x - 0.169, 1.25, 0.031), wind(x + 0.292, 1.279, 0.031), 0.011);
  }
  for (let j = 1; j < 9; j++) {
    const y = 1.173 + 0.056 * j;
    quad(tan, hatch(-0.076, y), hatch(0.611, y), hatch(0.611, y + 0.0016), hatch(-0.076, y + 0.0016));
  }
  stamp('club', [hatch(-0.614, 1.212), hatch(-0.433, 1.212), hatch(-0.433, 1.293), hatch(-0.614, 1.293)]);
  rod(black, hatch(0.586, 1.149, 0.036), hatch(0.552, 1.415, 0.036), 0.012);
  rod(rubber, hatch(0.55, 1.25, 0.046), hatch(0.575, 1.621, 0.046), 0.01);

  // Upholstered low backs and separate headrests, LHD dash and steering wheel.
  box(rubber, 0, 1.032, -0.611, 1.564, 0.247, 0.323);
  round(gunmetal, -0.416, 1.146, -0.525, 0.413, 0.145, 0.207, 0.044);
  rod(black, [-0.411, 1.04, -0.49], [-0.411, 1.157, -0.277], 0.038);
  b.add(rubber, new T.TorusGeometry(0.18, 0.016, 6, 24), -0.411, 1.157, -0.277, -0.53);
  box(rubber, -0.411, 1.157, -0.277, 0.349, 0.038, 0.026);
  for (const s of sides) {
    round(tan, s * 0.41, 1.065, 0.167, 0.541, 0.54, 0.149, 0.073, 0.145);
    for (const x of [0.319, 0.501]) rod(alloy, [s * x, 1.321, 0.201], [s * x, 1.393, 0.212], 0.01);
    round(tan, s * 0.41, 1.42, 0.222, 0.285, 0.149, 0.124, 0.048, 0.14);
  }
  round(tan, 0, 1.033, 1.084, 1.366, 0.398, 0.146, 0.059, 0.109);
  rod(rubber, [0, 1.751, -0.38], [0, 1.617, -0.416], 0.014);
  round(rubber, 0, 1.621, -0.415, 0.246, 0.069, 0.034, 0.014);

  // Hardtop, rain gutters and basket.
  round(ivory, 0, 1.786, 0.65, 1.562, 0.128, 2.278, 0.06);
  round(gunmetal, 0, 1.755, 0.65, 1.591, 0.025, 2.305, 0.012);
  round(ivory, 0, 1.772, 0.65, 1.589, 0.02, 2.302, 0.009);
  for (let j = -3; j <= 3; j++) box(ivory, 0.179 * j, 1.852, 0.649, 0.039, 0.011, 2.019);
  for (const z of [-0.224, 0.648, 1.513]) {
    box(gunmetal, 0, 1.894, z, 1.431, 0.035, 0.056);
    for (const s of sides) {
      box(gunmetal, s * 0.765, 1.834, z, 0.038, 0.168, 0.061, 0, 0, s * 0.491);
      box(rubber, s * 0.8, 1.769, z, 0.03, 0.042, 0.082);
      rod(chrome, [s * 0.806, 1.77, z], [s * 0.822, 1.77, z], 0.009, 6);
    }
  }
  for (let j = -4; j <= 4; j++) box(gunmetal, j * 0.148, 1.92, 0.649, 0.063, 0.026, 2.012);
  for (const y of [1.921, 2.073]) {
    for (const s of sides) {
      rod(gunmetal, [s * 0.69, y, -0.301], [s * 0.69, y, 1.599], 0.019);
      const z = 0.649 + s * 1.016;
      rod(gunmetal, [-0.624, y, z], [0.624, y, z], 0.019);
      for (const x of sides) rod(gunmetal, [x * 0.624, y, z], [x * 0.69, y, z - s * 0.066], 0.019);
    }
  }
  for (const s of sides) {
    for (const z of [-0.304, 0.172, 0.649, 1.125, 1.602]) box(gunmetal, s * 0.69, 1.997, z, 0.024, 0.151, 0.036);
    for (const x of [-0.554, 0, 0.554]) box(gunmetal, x, 1.997, 0.649 + s * 1.016, 0.03, 0.15, 0.023);
    round(gunmetal, s * 0.5, 2.001, -0.406, 0.194, 0.137, 0.096, 0.026);
    round(alloy, s * 0.5, 2.001, -0.452, 0.176, 0.113, 0.017, 0.008);
    label('head', s * 0.5, 2.001, -0.462, 0.156, 0.096, -1);
    for (let j = -1; j <= 1; j++) box(rubber, 0.5 * s + 0.045 * j, 2.001, -0.466, 0.007, 0.113, 0.009);
  }
  // Waxed-canvas camp bag across the rear of the rack. The cinches follow its
  // rolled corners and pass through the slats, with the buckles facing aft.
  round(tan, 0, 2.05, 1.131, 1.116, 0.231, 0.525, 0.102);
  for (const s of sides) {
    const x = s * 0.279;
    const strap = u => [
      [u, 1.91, 0.852], [u, 2.074, 0.861], [u, 2.137, 0.902],
      [u, 2.172, 0.975], [u, 2.172, 1.288], [u, 2.14, 1.36],
      [u, 2.072, 1.403], [u, 1.91, 1.411],
    ];
    strip(rubber, strap(x - 0.03), strap(x + 0.03));
    box(alloy, x, 2.109, 1.388, 0.084, 0.056, 0.015, -0.555);
    box(rubber, x, 2.109, 1.397, 0.052, 0.032, 0.014, -0.555);
    rod(tan, [-0.488, 2.142, 1.131 + s * 0.191], [0.488, 2.142, 1.131 + s * 0.191], 0.01);
  }
  round(rubber, 0, 2.074, 1.393, 0.207, 0.023, 0.036, 0.01);
  // Low aluminium field case. Ribbed lid and over-centre catches.
  round(alloy, -0.186, 2.021, 0.394, 0.731, 0.178, 0.516, 0.032);
  round(gunmetal, -0.186, 2.073, 0.394, 0.749, 0.016, 0.529, 0.007);
  for (let j = -2; j <= 2; j++) box(chrome, -0.186, 2.111, 0.394 + j * 0.083, 0.584, 0.011, 0.02);
  for (const x of [-0.414, 0.042]) {
    box(black, x, 2.114, 0.394, 0.036, 0.013, 0.552);
    for (const z of [0.122, 0.666]) box(black, x, 2.012, z, 0.036, 0.205, 0.014);
    box(chrome, x, 2.062, 0.665, 0.068, 0.06, 0.018);
  }

  // The short front clip: ribbed rectangular lights and floating grille bars.
  round(rubber, 0, 0.92, -1.952, 1.644, 0.337, 0.057, 0.026);
  box(black, 0, 0.924, -1.983, 0.922, 0.279, 0.016);
  for (let j = -9; j <= 9; j++) box(gunmetal, j * 0.048, 0.924, -1.995, 0.012, 0.266, 0.011);
  for (let j = -2; j <= 2; j++) {
    box(gunmetal, 0, 0.924 + j * 0.056, -2.006, 0.928, 0.026, 0.027);
    box(alloy, 0, 0.933 + j * 0.056, -2.022, 0.927, 0.008, 0.011);
  }
  for (const s of sides) {
    round(chrome, s * 0.596, 0.924, -1.989, 0.256, 0.194, 0.039, 0.017);
    box(black, s * 0.596, 0.924, -2.006, 0.233, 0.17, 0.012);
    label('head', s * 0.596, 0.924, -2.014, 0.224, 0.156, -1);
    round(amber, s * 0.787, 0.917, -1.961, 0.086, 0.217, 0.084, 0.023);
    label('amber', s * 0.785, 0.917, -2.004, 0.069, 0.194, -1);
    for (let j = 0; j < 3; j++) box(alloy, s * 0.593, 0.784 + 0.016 * j, -1.984, 0.243, 0.006, 0.014);
  }
  box(chrome, 0, 0.928, -2.031, 0.32, 0.083, 0.018);
  label('nissan', 0, 0.928, -2.042, 0.305, 0.068, -1);
  round(chrome, 0, 0.587, -1.988, 1.69, 0.172, 0.196, 0.032);
  round(gunmetal, 0, 0.589, -2.081, 1.631, 0.06, 0.037, 0.014);
  plate(0, 0.586, -2.107, -1, 0.514);
  box(alloy, 0, 0.393, -1.873, 0.834, 0.344, 0.039, -0.741);
  for (let j = -3; j <= 3; j++) box(black, j * 0.088, 0.395, -1.911, 0.045, 0.142, 0.011, -0.741);
  for (const s of sides) {
    round(rubber, s * 0.794, 0.587, -1.96, 0.148, 0.194, 0.29, 0.039);
    round(gunmetal, s * 0.408, 0.633, -2.059, 0.074, 0.264, 0.113, 0.029);
    rod(black, [s * 0.285, 0.731, -1.982], [s * 0.285, 0.731, -2.088], 0.097, 20);
    rod(chrome, [s * 0.285, 0.731, -2.082], [s * 0.285, 0.731, -2.099], 0.086, 20);
    rod(amber, [s * 0.285, 0.731, -2.097], [s * 0.285, 0.731, -2.11], 0.074, 20);
    for (let j = -1; j <= 1; j++) box(gunmetal, s * 0.285, 0.731 + j * 0.044, -2.113, 0.147, 0.007, 0.009);
  }

  // Split rear doors, cast hinges, plate recess and three-piece lamp stacks.
  for (const s of sides) {
    const x = s * 0.758;
    round(black, x, 0.853, 1.797, 0.154, 0.408, 0.081, 0.023);
    for (const [key, y, h, m] of [
      ['amber', 0.985, 0.104, amber], ['clear', 0.889, 0.065, alloy], ['stop', 0.755, 0.179, red],
    ]) {
      round(m, x, y, 1.825, 0.137, h, 0.067, 0.015);
      label(key, x, y, 1.86, 0.126, h - 0.011);
    }
    seam([[s * 0.667, 0.603, 1.802], [s * 0.667, 1.108, 1.802], hatch(s * 0.697, gutter, 0.003)]);
    for (const y of [0.652, 1.104]) {
      round(paint, s * 0.663, y, 1.816, 0.137, 0.047, 0.042, 0.012);
      rod(alloy, [s * 0.676, y - 0.034, 1.838], [s * 0.676, y + 0.034, 1.838], 0.016);
      for (const px of [0.623, 0.714]) rod(chrome, [s * px, y, 1.836], [s * px, y, 1.843], 0.008, 6);
    }
  }
  box(black, -0.137, 0.86, 1.802, 0.012, 0.515, 0.007);
  box(black, 0, 0.609, 1.801, 1.332, 0.011, 0.007);
  round(gunmetal, -0.406, 0.837, 1.81, 0.507, 0.15, 0.043, 0.016);
  plate(-0.406, 0.836, 1.839, 1, 0.473);
  round(chrome, -0.403, 0.925, 1.83, 0.337, 0.027, 0.079, 0.012);
  box(chrome, -0.445, 1.036, 1.811, 0.332, 0.074, 0.02);
  label('nissan', -0.445, 1.036, 1.823, 0.322, 0.065);
  box(chrome, -0.405, 0.698, 1.808, 0.259, 0.054, 0.013);
  label('patrol', -0.405, 0.698, 1.816, 0.253, 0.048);
  round(black, -0.211, 1.025, 1.809, 0.063, 0.143, 0.029, 0.013);
  round(chrome, -0.21, 1.043, 1.832, 0.026, 0.1, 0.03, 0.012);
  rod(chrome, [-0.211, 0.975, 1.82], [-0.211, 0.975, 1.832], 0.011, 10);
  round(chrome, 0, 0.504, 1.873, 1.709, 0.161, 0.226, 0.032);
  round(gunmetal, 0, 0.493, 1.978, 1.557, 0.058, 0.043, 0.016);
  box(rubber, 0, 0.584, 1.899, 1.256, 0.025, 0.166);
  for (let j = -11; j <= 11; j++) box(gunmetal, 0.052 * j, 0.598, 1.9, 0.024, 0.009, 0.156);
  for (const s of sides) {
    round(rubber, s * 0.788, 0.506, 1.844, 0.173, 0.181, 0.318, 0.039);
    box(red, s * 0.613, 0.499, 2.005, 0.132, 0.047, 0.014);
    label('stop', s * 0.613, 0.499, 2.014, 0.121, 0.037);
    box(gunmetal, s * 0.395, 0.405, 1.901, 0.084, 0.063, 0.127);
    b.add(red, new T.TorusGeometry(0.044, 0.012, 6, 12), s * 0.395, 0.352, 1.929, 0.303);
  }
  box(gunmetal, 0, 0.362, 1.815, 0.122, 0.104, 0.417);
  rod(chrome, [0, 0.388, 1.993], [0, 0.45, 1.993], 0.02);
  b.add(chrome, new T.SphereGeometry(0.033, 10, 7), 0, 0.45, 1.993);
  rod(alloy, [-0.55, 0.331, 1.48], [-0.582, 0.308, 1.947], 0.042, 12);
  rod(black, [-0.582, 0.308, 1.945], [-0.582, 0.308, 1.951], 0.034, 12);

  // Full-size rear spare: rolled bead, dished ventilated steel centre, raised
  // lettering on a convex sidewall and alternating shoulder/tread blocks.
  const cx = 0.247, cy = 1.037, cz = 1.973;
  const disc = (m, x, y, r, a, d, n = 32) =>
    rod(m, [cx + x, cy + y, cz + a], [cx + x, cy + y, cz + d], r, n);
  function turn(m, section) {
    const g = new T.LatheGeometry(section.map(([r, z]) => new T.Vector2(r, z)), 48);
    b.add(m, g, cx, cy, cz, pi / 2);
  }
  disc(gunmetal, 0, 0, 0.145, -0.177, -0.046);
  turn(rubber, [
    [0.223, -0.094], [0.29, -0.121], [0.337, -0.11], [0.358, -0.084],
    [0.362, -0.058], [0.362, 0.058], [0.355, 0.092], [0.338, 0.112],
    [0.315, 0.123], [0.277, 0.123], [0.25, 0.118], [0.236, 0.104], [0.22, 0.101],
  ]);
  const block = new T.BoxGeometry(0.044, 0.024, 0.086);
  for (const s of sides) {
    const tread = block.clone().rotateY(s * 0.338);
    const shoulder = new T.BoxGeometry(0.038, 0.035, 0.038).rotateX(-s * 0.47);
    for (let i = 0; i < 36; i++) {
      const a = (i + s * 0.121) * pi / 18;
      b.add(rubber, tread, cx - 0.364 * Math.sin(a), cy + 0.364 * Math.cos(a), cz + s * 0.044, 0, 0, a);
      b.add(rubber, shoulder, cx - 0.352 * Math.sin(a), cy + 0.352 * Math.cos(a), cz + s * 0.092, 0, 0, a);
    }
  }
  for (const r of [0.253, 0.334]) b.add(black, new T.TorusGeometry(r, 0.004, 5, 48), cx, cy, cz + 0.117);
  if (map) {
    const letters = new T.RingGeometry(0.26, 0.328, 48);
    const { uv, position } = letters.attributes, [u, v, w, h] = tiles.tyre;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, u + w * (0.5 + position.getX(i) / 0.701), v + h * (0.5 + position.getY(i) / 0.701));
    }
    b.add(ink, letters, cx, cy, cz + 0.125);
  }
  turn(chrome, [[0.203, 0.091], [0.215, 0.111], [0.228, 0.114], [0.236, 0.103], [0.229, 0.084]]);
  turn(alloy, [[0.086, 0.107], [0.111, 0.101], [0.128, 0.074]]);
  turn(alloy, [[0.188, 0.074], [0.2, 0.077], [0.213, 0.102]]);
  disc(black, 0, 0, 0.228, -0.096, 0.037);
  disc(chrome, 0, 0, 0.099, 0.063, 0.107);
  const wheelFace = new T.Shape();
  wheelFace.absarc(0, 0, 0.191, 0, 2 * pi);
  wheelFace.holes.push(new T.Path().absarc(0, 0, 0.125, 0, 2 * pi, true));
  for (let j = 0; j < 6; j++) {
    const a = j * pi / 3, x = Math.cos(a), y = Math.sin(a);
    wheelFace.holes.push(new T.Path().absellipse(0.158 * x, 0.158 * y, 0.022, 0.041, 0, 2 * pi, true, a));
    disc(gunmetal, 0.074 * x, 0.074 * y, 0.018, 0.106, 0.113, 10);
    disc(chrome, 0.074 * x, 0.074 * y, 0.012, 0.112, 0.127, 6);
  }
  b.add(alloy, new T.ExtrudeGeometry(wheelFace, {
    curveSegments: 10, depth: 0.005, bevelSize: 0.002, bevelThickness: 0.003, bevelSegments: 1,
  }), cx, cy, cz + 0.066);
  disc(gunmetal, 0, 0, 0.054, 0.107, 0.136);
  disc(chrome, 0, 0, 0.044, 0.135, 0.142);
  label('nissan', cx, cy, cz + 0.144, 0.085, 0.019);

  const body = b.finish();
  body.name = 'patrol';
  return { body, lights };
}
