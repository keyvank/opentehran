import * as T from '../vendor/three.module.min.js';
import { BodyBatch } from './batch.js';

export const spec = {
  name: 'Tehran O 309 Minibus',
  L: 2.93,
  W: 1.05,
  H: 2.69,
  R: 0.385,
  axles: [-1.955, 1.545],
  rim: 3,
  accel: 3.5,
};

const sides = [-1, 1],
  pi = Math.PI,
  mix = (a, b, t) => a + (b - a) * t;

// One sheet for the enamel boards, signwriting, registration and die-cast badges.
const artwork = {
  route: [0, 0, 1024, 144],
  company: [0, 144, 1024, 132],
  plate: [0, 276, 512, 112],
  model: [0, 388, 320, 100],
  unit: [320, 388, 192, 100],
  seal: [512, 276, 336, 236],
  speed: [848, 276, 176, 176],
};

function lettering() {
  if (typeof document === 'undefined') return null;
  const sheet = document.createElement('canvas');
  sheet.width = 1024;
  sheet.height = 512;
  const c = sheet.getContext('2d');
  const ivory = '#fff2c6', ink = '#102f34', gold = '#e9b045';
  const rect = (color, ...bounds) => {
    c.fillStyle = color;
    c.fillRect(...bounds);
  };
  const circle = (color, x, y, radius) => {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, radius, 0, 2 * pi);
    c.fill();
  };
  const text = (value, x, y, size, width, color, latin = false) => {
    c.font = `900 ${size}px ${latin ? 'Inter' : 'Vazir'}, sans-serif`;
    c.fillStyle = color;
    c.direction = latin ? 'ltr' : 'rtl';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(value, x, y, width);
  };
  const tile = (key, draw) => {
    const [x, y, w, h] = artwork[key];
    c.save();
    c.translate(x, y);
    c.beginPath();
    c.rect(0, 0, w, h);
    c.clip();
    draw();
    c.restore();
  };
  tile('route', () => {
    rect('#0c2426', 0, 0, 1024, 144);
    rect(gold, 12, 10, 134, 124);
    text('۷', 79, 76, 110, 108, ink);
    text('تجریش', 805, 70, 99, 353, ivory);
    text('راه‌آهن', 377, 73, 94, 350, ivory);
    rect(gold, 552, 72, 76, 5);
    for (const x of [551, 629]) circle(gold, x, 74, 7);
    for (const y of [10, 130]) rect('#ceb578', 162, y, 846, 3);
  });
  tile('company', () => {
    text('مینی‌بوسرانی تهران', 512, 59, 97, 732, ink);
    for (const x of [80, 944]) {
      rect('#137670', x - 65, 65, 130, 6);
      circle(ink, x, 68, 34);
      circle(gold, x, 68, 29);
      circle(ink, x, 68, 20);
      circle(ivory, x, 68, 9);
    }
  });
  tile('plate', () => {
    rect('#161818', 0, 0, 512, 112);
    rect('#ffbe24', 5, 5, 502, 102);
    rect('#164e9b', 5, 5, 51, 102);
    ['#20925e', '#fff', '#d22f21'].forEach((col, i) => rect(col, 11, 12 + i * 10, 39, 10));
    text('I.R.', 30, 70, 17, 40, '#fff', true);
    text('IRAN', 30, 91, 17, 43, '#fff', true);
    const black = '#13171a';
    text('۲۶', 112, 59, 83, 87, black);
    text('ع', 199, 54, 74, 66, black);
    text('۴۸۳', 315, 59, 83, 145, black);
    rect(black, 407, 5, 4, 102);
    text('ایران', 459, 25, 30, 77, black);
    text('۱۱', 459, 76, 65, 77, black);
    for (const x of [66, 397]) circle('#796952', x, 58, 4);
  });
  tile('model', () => {
    rect('#1c2425', 0, 0, 320, 100);
    text('O 309', 160, 53, 83, 289, '#f2eee1', true);
  });
  tile('unit', () => text('۳۱۲', 96, 53, 96, 162, ink));
  tile('speed', () => {
    circle('#ab1c16', 88, 88, 84);
    circle('#fff7e2', 88, 88, 70);
    text('۸۰', 88, 92, 94, 122, '#13191d');
  });
  // A small sign painter's mountain-and-sun motif on the right rear leaf.
  tile('seal', () => {
    circle(gold, 169, 56, 38);
    c.beginPath();
    c.moveTo(6, 116);
    for (const [x, y] of [[85, 65], [112, 87], [177, 37], [231, 90], [255, 75], [331, 116]])
      c.lineTo(x, y);
    c.lineTo(170, 72);
    c.closePath();
    c.fillStyle = ivory;
    c.fill();
    text('تهران', 168, 155, 108, 258, ivory);
    for (const x of [30, 306]) circle(gold, x, 158, 9);
  });
  const map = new T.CanvasTexture(sheet);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

// Blue-green laminated glass darkens near the gaskets and at the sun band.
function glazing() {
  const rows = [
    [6, 24, 26, 201], [19, 40, 45, 154], [26, 46, 52, 140], [31, 54, 60, 127],
    [38, 63, 72, 124], [45, 72, 80, 120], [51, 79, 87, 118], [48, 76, 82, 124],
    [40, 69, 76, 131], [29, 60, 67, 146], [18, 54, 60, 166], [10, 52, 57, 195],
    [8, 41, 47, 205], [6, 38, 43, 217], [6, 31, 34, 222], [5, 23, 24, 235],
  ];
  const map = new T.DataTexture(new Uint8Array(rows.flat()), 1, rows.length);
  map.magFilter = map.minFilter = T.LinearFilter;
  map.colorSpace = T.SRGBColorSpace;
  map.needsUpdate = true;
  return map;
}

// Counterclockwise rounded rectangle, with matching stations for inset rings.
function outline(w, h, r, n = 4) {
  const points = [];
  for (let k = 0; k < 4; k++) {
    const x = (k === 0 || k === 3 ? 1 : -1) * (w / 2 - r);
    const y = (k < 2 ? 1 : -1) * (h / 2 - r);
    for (let i = 0; i <= n; i++) {
      const a = (k + i / n) * pi / 2;
      points.push([x + Math.cos(a) * r, y + Math.sin(a) * r]);
    }
  }
  return points;
}

export function build() {
  const b = new BodyBatch();
  const paint = (color, roughness, metalness = 0, extra = {}) =>
    new T.MeshStandardMaterial({ color, roughness, metalness, side: T.DoubleSide, ...extra });
  const cream = paint(0xf1dfb7, 0.36, 0.13),
    aqua = paint(0x008e87, 0.3, 0.19),
    petrol = paint(0x124246, 0.46, 0.13),
    rubber = paint(0x191e20, 0.72),
    alloy = paint(0xb9c2c2, 0.27, 0.74),
    brass = paint(0xdca046, 0.38, 0.34),
    vinyl = paint(0x8c4a34, 0.57),
    amber = paint(0xf27b0e, 0.21, 0.12, { emissive: 0xcb4e02, emissiveIntensity: 0.36 }),
    white = paint(0xe1e7de, 0.16, 0.35, { emissive: 0xffe6bc, emissiveIntensity: 0.33 }),
    lights = paint(0x910813, 0.19, 0.15, { emissive: 0xc21508, emissiveIntensity: 0.6 }),
    glass = paint(0xffffff, 0.105, 0.32, { map: glazing(), transparent: true, depthWrite: false });
  const map = lettering();
  const signs = paint(0xffffff, 0.44, 0.08, {
    map, alphaTest: 0.45, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: 0.14,
  });
  function decal(key, x, y, z, w, h, ry = 0, rx = 0) {
    const g = new T.PlaneGeometry(w, h);
    const [u, v, a, d] = artwork[key];
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, (u + 2 + uv.getX(i) * (a - 4)) / 1024, 1 - (v + 2 + (1 - uv.getY(i)) * (d - 4)) / 512);
    }
    b.add(signs, g, x, y, z, rx, ry);
  }
  // Share vertices along curved patches, but leave the folds of the pressings sharp.
  function surface(mat, cols, rows, sample) {
    const g = new T.BufferGeometry(), p = [], index = [];
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) {
        p.push(...sample(i / cols, j / rows, i, j));
        if (i && j) {
          const a = j * (cols + 1) + i;
          index.push(a - cols - 2, a - cols - 1, a, a - cols - 2, a, a - 1);
        }
      }
    }
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    g.setIndex(index);
    b.add(mat, g);
  }
  function link(mat, a, d) {
    for (let i = 0; i < a.length; i++) {
      const next = (i + 1) % a.length;
      b.quad(mat, a[i], a[next], d[next], d[i]);
    }
  }
  function cap(mat, loop) {
    const g = new T.BufferGeometry(), index = [];
    for (let i = 2; i < loop.length; i++) index.push(0, i - 1, i);
    g.setAttribute('position', new T.Float32BufferAttribute(loop.flat(), 3));
    if (mat === glass) {
      const uv = loop.flatMap(([, y]) => [0.5, (y - sill - 0.065) / (header - sill - 0.13)]);
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    }
    g.setIndex(index);
    b.add(mat, g);
  }
  // Shallow formed parts; depth points out of the bus after rotation.
  function pad(mat, x, y, z, w, h, d, r, ry = 0, rx = 0) {
    const rot = new T.Euler(rx, ry, 0);
    const face = (dz, inset) =>
      outline(w - 2 * inset, h - 2 * inset, r - inset, r < 0.04 ? 2 : 3).map(([a, c]) => {
        const v = new T.Vector3(a, c, dz).applyEuler(rot);
        return [v.x + x, v.y + y, v.z + z];
      });
    const bevel = Math.min(d * 0.38, r * 0.6, 0.013);
    const back = face(-d / 2, 0), front = face(d / 2, bevel);
    if (d > 0.032) {
      const lip = face(d / 2 - bevel, 0);
      link(mat, back, lip);
      link(mat, lip, front);
    } else link(mat, back, front);
    cap(mat, front);
    cap(mat, back.reverse());
  }
  const rod = (mat, a, d, r, n = 7) => b.rod(mat, a, d, r, n);
  function line(mat, points, r, n) {
    for (let i = 1; i < points.length; i++) rod(mat, points[i - 1], points[i], r, n);
  }
  function disc(mat, x, y, z, r, d, ry = 0, n = 20) {
    const g = new T.CylinderGeometry(r, r, d, n).rotateX(pi / 2);
    b.add(mat, g, x, y, z, 0, ry);
  }

  // Stations: height, half beam, front reach, rear reach. The very short
  // bonnet rolls away below the glass while the rear doors remain almost plumb.
  const base = 0.29, sill = 1.39, header = 2.30;
  const sections = [
    [base, 1.003, 2.757, 2.758],
    [0.35, 1.023, 2.786, 2.785],
    [0.43, 1.038, 2.797, 2.795],
    [0.56, 1.047, 2.8, 2.8],
    [0.91, 1.05, 2.8, 2.8],
    [1.052, 1.05, 2.8, 2.8],
    [1.096, 1.047, 2.794, 2.8],
    [1.13, 1.034, 2.783, 2.8],
    [1.175, 1.032, 2.759, 2.8],
    [1.232, 1.031, 2.691, 2.8],
    [1.287, 1.03, 2.554, 2.8],
    [1.326, 1.027, 2.51, 2.8],
    [sill, 1.022, 2.499, 2.8],
    [header, 0.964, 2.312, 2.763],
    [2.361, 0.963, 2.301, 2.76],
    [2.43, 0.948, 2.291, 2.75],
    [2.51, 0.919, 2.274, 2.729],
    [2.562, 0.877, 2.244, 2.694],
    [2.603, 0.808, 2.188, 2.636],
    [2.632, 0.695, 2.102, 2.542],
  ];
  function section(y) {
    const j = Math.max(1, sections.findIndex((a) => a[0] >= y));
    const a = sections[j - 1], d = sections[j];
    return a.map((v, i) => mix(v, d[i], (y - a[0]) / (d[0] - a[0])));
  }
  const radius = (s) => s < 0 ? 0.19 : 0.14;
  const end = (row, s) => s < 0 ? -row[2] : row[3];
  const flank = (s, y, z, lift = 0) => [s * (section(y)[1] + lift), y, z];
  const corner = (row, s, t, u, lift = 0) => {
    const r = radius(t), a = u * pi / 2;
    return [
      s * (row[1] - r + (r + lift) * Math.cos(a)),
      row[0],
      end(row, t) + t * ((r + lift) * Math.sin(a) - r),
    ];
  };
  function wrap(mat, rows, walls = true, faces = true) {
    for (const s of sides) {
      for (const t of sides)
        surface(mat, 7, rows.length - 1, (u, v, i, j) => corner(rows[j], s, t, u));
      if (walls)
        surface(mat, 1, rows.length - 1, (u, v, i, j) => corner(rows[j], s, u ? 1 : -1, 0));
      if (faces)
        surface(mat, 1, rows.length - 1, (u, v, i, j) => corner(rows[j], u ? 1 : -1, s, 1));
    }
  }
  // Rolled mouldings follow both quarter panels all the way around the bus.
  function band(mat, y, h, lift) {
    const rows = [[-0.5, 0], [-0.32, lift], [0.32, lift], [0.5, 0]].map(([v, d]) => {
      const [a, x, f, r] = section(y + v * h);
      return [a, x + d, f + d, r + d];
    });
    wrap(mat, rows);
  }
  wrap(aqua, sections.slice(0, 5), false);
  wrap(aqua, sections.slice(4, 8));
  wrap(cream, sections.slice(7, 13));
  wrap(cream, sections.slice(12, 14), false, false);
  wrap(cream, sections.slice(13));
  band(petrol, 1.091, 0.053, 0.015);
  band(alloy, 1.091, 0.012, 0.019);
  band(brass, 1.137, 0.016, 0.006);
  band(aqua, 1.344, 0.021, 0.005);
  band(petrol, 2.345, 0.029, 0.023);
  band(alloy, 2.357, 0.013, 0.03);
  band(aqua, 2.381, 0.022, 0.005);

  // Lower side sheets end on the arch. Each opening has a dark return,
  // a pressed outer lip and a flexible mud flap behind the tyre.
  const { axles, R } = spec;
  const arch = R + 0.061;
  for (const s of sides) {
    for (const z of axles) {
      const edge = (i, dr, off) => {
        const a = pi * Math.max(0, Math.min(20, i - 1)) / 20;
        const y = i === 0 || i === 22 ? base : R + (arch + dr) * Math.sin(a);
        return flank(s, y, z - (arch + dr) * Math.cos(a), off);
      };
      surface(aqua, 22, 4, (u, v, i) => {
        const [, y, a] = edge(i, 0, 0);
        return flank(s, mix(y, 0.91, v), a);
      });
      surface(rubber, 22, 1, (u, v, i) => edge(i, 0, -0.31 * v));
      const lip = [[0, 0], [0.005, 0.026], [0.027, 0.027], [0.05, 0]];
      surface(aqua, 22, 3, (u, v, i, j) => edge(i, ...lip[j]));
      b.box(rubber, s * 0.917, 0.25, z + arch + 0.017, 0.222, 0.263, 0.019, 0.07);
      b.box(petrol, s * 0.917, 0.166, z + arch + 0.025, 0.213, 0.019, 0.01);
      b.box(rubber, s * 0.73, 0.574, z, 0.07, 0.65, 0.93);
      b.box(rubber, s * 0.866, 0.862, z, 0.265, 0.058, 0.913);
    }
    for (const [a, d] of [[null, axles[0] - arch], [axles[0] + arch, axles[1] - arch], [axles[1] + arch, null]]) {
      surface(aqua, 1, 4, (u, v, i, j) => {
        const row = sections[j];
        const z = u ? d : a;
        return z === null ? corner(row, s, u ? 1 : -1, 0) : [s * row[1], row[0], z];
      });
      const from = a ?? -2.55, to = d ?? 2.60;
      b.box(rubber, s * 0.856, 0.637, (from + to) / 2, 0.306, 0.106, to - from);
      b.box(petrol, s * 1.023, 0.342, (from + to) / 2, 0.026, 0.058, to - from);
      b.box(alloy, s * 1.036, 0.368, (from + to) / 2, 0.012, 0.009, to - from);
    }
  }
  b.box(rubber, 0, 0.451, 0, 1.505, 0.25, 5.48);
  b.box(rubber, 0, 0.632, 0.03, 1.506, 0.116, 5.4);

  // The roof is closed inside the last rounded outline. Pressed ribs flank
  // two low ventilators, visible from the elevated driving camera.
  const top = sections.at(-1), roof = [];
  for (const [s, t] of [[1, 1], [-1, 1], [-1, -1], [1, -1]])
    for (let i = 0; i <= 7; i++) roof.push(corner(top, s, t, s === t ? i / 7 : 1 - i / 7));
  cap(cream, roof);
  for (const s of sides) {
    for (const x of [0.39, 0.565])
      pad(cream, s * x, 2.635, 0.22, 0.053, 4.45, 0.024, 0.025, 0, -pi / 2);
    const z = 0.21 + s * 1.31;
    pad(petrol, 0, 2.645, z, 0.69, 0.63, 0.032, 0.105, 0, -pi / 2);
    pad(cream, 0, 2.669, z, 0.665, 0.603, 0.042, 0.094, 0, -pi / 2);
    for (let j = -2; j <= 2; j++) b.box(alloy, 0, 2.69, z + j * 0.06, 0.39, 0.005, 0.019);
  }
  for (const x of [-0.18, 0, 0.18])
    pad(cream, x, 2.635, 0.21, 0.053, 1.775, 0.024, 0.025, 0, -pi / 2);

  // Each window fills an actual opening. Map a local rectangle to the tapered
  // body, then roll the perimeter into a gasket, bead and recessed pane.
  const height = header - sill;
  function windowPanel(point, w, margin, r, slider = false) {
    const loop = (inset, radius, d) =>
      outline(w - 2 * inset, height - 2 * inset, radius).map(([x, y]) =>
        point(0.5 + x / w, 0.5 + y / height, d));
    const outer = loop(0, 0, 0);
    const rim = loop(margin, r, 0);
    const lip = loop(margin + 0.008, r - 0.008, 0.012);
    const bead = loop(margin + 0.018, r - 0.018, 0.013);
    const reveal = loop(margin + 0.024, r - 0.024, 0.006);
    const pane = loop(margin + 0.029, r - 0.029, -0.012);
    link(cream, outer, rim);
    link(rubber, rim, lip);
    link(rubber, lip, bead);
    link(alloy, bead, reveal);
    link(rubber, reveal, pane);
    cap(glass, pane);
    if (slider) {
      const a = (margin + 0.023) / w;
      rod(rubber, point(a, 0.7, 0), point(1 - a, 0.7, 0), 0.017);
      rod(alloy, point(a, 0.7, 0.014), point(1 - a, 0.7, 0.014), 0.008);
      rod(alloy, point(0.49, 0.7, 0), point(0.49, 0.94, 0), 0.012);
      rod(rubber, point(0.43, 0.747, 0), point(0.5, 0.747, 0), 0.009);
    }
  }
  const frontGlass = (u, v, d) => {
    const y = sill + v * height, [, w, f] = section(y);
    return [(u * 2 - 1) * (w - radius(-1)), y, -f - d];
  };
  windowPanel(frontGlass, 1.61, 0.03, 0.112);
  const rear = (x, y, d = 0) => [x, y, section(y)[3] + d];
  for (const s of sides) {
    windowPanel((u, v, d) => {
      const y = sill + v * height;
      return rear(s * u * 0.765, y, d);
    }, 0.765, 0.042, 0.108);
    const post = (v, t) => corner(section(sill + height * v), s, t, 0);
    b.quad(cream, rear(s * 0.765, sill), corner(section(sill), s, 1, 1),
      corner(section(header), s, 1, 1), rear(s * 0.765, header));
    const pane = (a, d) => (u, v, out) => {
      const z = mix(a ?? post(v, -1)[2], d ?? post(v, 1)[2], u);
      return flank(s, sill + height * v, z, out);
    };
    const cab = pane(null, -1.33);
    windowPanel(cab, 0.9, 0.036, 0.077);
    rod(rubber, cab(0.345, 0.06, 0), cab(0.26, 0.94, 0), 0.019);
    rod(alloy, cab(0.345, 0.06, 0.016), cab(0.26, 0.94, 0.016), 0.008);
    const bays = s < 0 ? [-1.33, -0.34, 0.65, 1.64, null] : [-0.43, 0.59, 1.61, null];
    for (let i = 1; i < bays.length; i++)
      windowPanel(pane(bays[i - 1], bays[i]), 1, 0.038, 0.099, true);
    if (s > 0) {
      for (const a of [-1.33, -0.88]) windowPanel(pane(a, a + 0.45), 0.45, 0.04, 0.072);
    }
    // Cab door follows the wheel cut; exposed strap hinges and pull handles.
    const seam = (z, from, to, r) => line(rubber,
      sections.filter(([y]) => y >= from && y <= to).map(([y]) => flank(s, y, z, 0.005)), r, 5);
    seam(-1.33, 0.35, header, 0.007);
    seam(-2.405, 0.56, 1.287, 0.006);
    line(rubber, [flank(s, 1.287, -2.405, 0.005), cab(0.028, 0, 0.006),
      cab(0.028, 0.975, 0.006), cab(1, 0.975, 0.006)], 0.006);
    for (const y of [0.72, 1.2])
      b.box(alloy, s * (section(y)[1] + 0.012), y, -2.405, 0.023, 0.062, 0.04);
    pad(rubber, s * 1.039, 1.235, -1.512, 0.219, 0.059, 0.02, 0.028, s * pi / 2);
    pad(alloy, s * 1.056, 1.241, -1.512, 0.188, 0.026, 0.029, 0.012, s * pi / 2);
    decal('unit', s * 1.037, 1.225, -1.937, 0.27, 0.129, s * pi / 2);
    decal('company', s * 1.037, 1.24, 0.562, 1.582, 0.19, s * pi / 2);
    if (s > 0) {
      // Centre-fold two-leaf entrance, rubber meeting stiles and a ribbed tread.
      seam(-0.88, 0.35, header, 0.021);
      seam(-0.43, 0.35, header, 0.009);
      for (const z of [-1.105, -0.655]) {
        pad(petrol, 1.046, 0.714, z, 0.348, 0.51, 0.014, 0.053, pi / 2);
        pad(aqua, 1.054, 0.714, z, 0.323, 0.482, 0.012, 0.047, pi / 2);
        rod(brass, [0.954, 1.375, z], [0.954, 2.304, z], 0.014);
      }
      b.box(rubber, 1.018, 0.265, -0.88, 0.241, 0.08, 0.957);
      for (let j = 0; j < 3; j++) b.box(alloy, 1.065 + j * 0.03, 0.308, -0.88, 0.014, 0.01, 0.929);
      b.box(brass, 1.14, 0.278, -0.88, 0.01, 0.028, 0.927);
    } else {
      pad(petrol, -1.048, 0.78, -0.986, 0.295, 0.248, 0.01, 0.035, -pi / 2);
      pad(aqua, -1.055, 0.78, -0.986, 0.271, 0.226, 0.01, 0.031, -pi / 2);
      disc(alloy, -1.067, 0.785, -1.072, 0.017, 0.014, pi / 2, 10);
    }
    for (const z of [-2.521, 0.716, 2.454]) {
      pad(rubber, s * 1.047, 0.604, z, 0.135, 0.067, 0.021, 0.026, s * pi / 2);
      pad(amber, s * 1.062, 0.604, z, 0.113, 0.048, 0.018, 0.02, s * pi / 2);
    }
    // Air extractor pressed into the last quarter panel.
    for (let i = 0; i < 5; i++) {
      const y = 0.797 + i * 0.047;
      b.box(petrol, s * 1.052, y, 2.334, 0.011, 0.023, 0.304);
      b.box(aqua, s * 1.061, y + 0.012, 2.334, 0.02, 0.022, 0.317, 0, 0, s * 0.36);
    }
  }

  // Wrap-around bumpers have a rolled steel edge, an inset rubbing strip,
  // over-riders and rubber returns that finish behind the body corners.
  for (const t of sides) {
    const bumper = (mat, y, h, reach, width) => {
      const rows = [[y - h / 2, -0.023], [y - 0.32 * h, 0], [y + 0.32 * h, 0], [y + h / 2, -0.023]]
        .map(([a, inset]) => [a, width + inset, reach + inset, reach + inset]);
      for (const s of sides) {
        surface(mat, 8, 3, (u, v, i, j) => corner(rows[j], s, t, u));
        surface(mat, 1, 3, (u, v, i, j) => {
          const p = corner(rows[j], s, t, 0);
          if (!u) p[2] = t * 2.533;
          return p;
        });
      }
      surface(mat, 1, 3, (u, v, i, j) => corner(rows[j], u ? 1 : -1, t, 1));
    };
    bumper(alloy, 0.46, 0.179, 2.89, 1.071);
    bumper(rubber, 0.458, 0.108, 2.904, 1.084);
    b.box(rubber, 0, 0.456, t * 2.807, 1.80, 0.156, 0.125);
    for (const s of sides) {
      pad(rubber, s * 0.623, 0.464, t * 2.89, 0.091, 0.212, 0.08, 0.034, t < 0 ? pi : 0);
      disc(alloy, s * 0.797, 0.459, t * 2.908, 0.015, 0.009, 0, 8);
    }
    // Cast destination blind housing above the rain gutter.
    const z = t < 0 ? -2.33 : 2.787;
    const ry = t < 0 ? pi : 0;
    pad(cream, 0, 2.46, z - t * 0.061, 1.407, 0.251, 0.168, 0.068, ry);
    pad(petrol, 0, 2.46, z + t * 0.024, 1.349, 0.206, 0.02, 0.037, ry);
    pad(alloy, 0, 2.46, z + t * 0.037, 1.32, 0.191, 0.013, 0.022, ry);
    decal('route', 0, 2.46, z + t * 0.046, 1.277, 0.173, ry);
    for (const s of sides) {
      const x = s * 0.792;
      pad(rubber, x, 2.447, z - t * 0.052, 0.149, 0.073, 0.056, 0.033, ry);
      pad(t < 0 ? amber : lights, x, 2.447, z - t * 0.021, 0.127, 0.054, 0.031, 0.025, ry);
    }
  }

  // Slatted pre-facelift radiator and the recessed round sealed beams.
  pad(alloy, 0, 0.831, -2.807, 1.334, 0.484, 0.042, 0.087, pi);
  pad(rubber, 0, 0.831, -2.829, 1.303, 0.453, 0.019, 0.076, pi);
  for (let i = -15; i <= 15; i++)
    b.box(petrol, i * 0.04, 0.831, -2.84, 0.008, 0.408, 0.006);
  for (let i = -4; i <= 4; i++)
    b.box(alloy, 0, 0.831 + i * 0.046, -2.847, 1.265 - 0.006 * i * i, 0.012, 0.016, 0.25);
  disc(rubber, 0, 0.831, -2.861, 0.157, 0.016, 0, 32);
  b.add(alloy, new T.TorusGeometry(0.142, 0.011, 6, 36), 0, 0.831, -2.879);
  for (let i = 0; i < 3; i++) {
    const a = i * 2 * pi / 3;
    const point = (r, w, d) => [r * Math.sin(a) + w * Math.cos(a), 0.831 + r * Math.cos(a) - w * Math.sin(a), -2.88 - d];
    for (const s of sides)
      b.quad(alloy, point(-0.009, 0, 0.012), point(0.139, 0, 0.003), point(0.112, s * 0.005, 0), point(0.011, s * 0.023, 0));
  }
  const plate = (x, y, z, ry) => {
    const s = ry ? -1 : 1;
    pad(rubber, x, y, z, 0.557, 0.139, 0.021, 0.017, ry);
    decal('plate', x, y, z + s * 0.013, 0.531, 0.116, ry);
  };
  plate(0, 0.461, -2.916, pi);
  for (const s of sides) {
    const x = s * 0.817;
    disc(rubber, x, 0.817, -2.795, 0.153, 0.054, 0, 28);
    disc(alloy, x, 0.817, -2.822, 0.141, 0.039, 0, 28);
    disc(petrol, x, 0.817, -2.846, 0.119, 0.012, 0, 28);
    disc(white, x, 0.817, -2.854, 0.108, 0.016, 0, 28);
    for (let j = -5; j <= 5; j++)
      b.box(alloy, x + j * 0.018, 0.817, -2.863, 0.0025, 2 * Math.sqrt(0.0105 - (j * 0.018) ** 2), 0.004);
    disc(white, x, 0.817, -2.866, 0.034, 0.012);
    pad(alloy, x, 1.031, -2.801, 0.211, 0.09, 0.049, 0.032, pi);
    pad(amber, x, 1.031, -2.83, 0.19, 0.072, 0.03, 0.026, pi);
    pad(amber, s * 1.047, 1.03, -2.562, 0.117, 0.059, 0.025, 0.022, s * pi / 2);
    // Separate bonnet shut lines, pivots, parallel wipers and a twin-arm mirror.
    line(petrol, sections.slice(6, 13).map(([y, , z]) => [s * 0.64, y + 0.003, -z - 0.003]), 0.005);
    const u = s < 0 ? 0.27 : 0.73;
    const pivot = frontGlass(u - 0.093, 0, 0.025);
    disc(rubber, ...pivot, 0.023, 0.04);
    rod(rubber, pivot, frontGlass(u + 0.058, 0.153, 0.033), 0.009);
    rod(rubber, frontGlass(u - 0.139, 0.109, 0.033), frontGlass(u + 0.213, 0.189, 0.033), 0.013);
    for (const v of [-1, 1]) {
      const y = 1.755 + v * 0.218;
      b.box(rubber, s * 1.008, y, -2.094, 0.059, 0.073, 0.072);
      line(rubber, [[s * 1.015, y, -2.094], [s * 1.206, y, -2.165], [s * 1.236, 1.755 + v * 0.087, -2.205]], 0.016);
    }
    pad(rubber, s * 1.238, 1.755, -2.196, 0.189, 0.328, 0.077, 0.045, s * 0.19);
    pad(alloy, s * 1.246, 1.755, -2.155, 0.164, 0.299, 0.014, 0.032, s * 0.19);
  }

  // Split rear loading doors. Pressed recesses, exposed hinge barrels, latch,
  // plate lamp, reflector stacks and sill step all face the chase camera.
  const seam = (x, from, to) => line(rubber,
    sections.filter(([y]) => y >= from && y <= to).map(([y]) => rear(x, y, 0.006)), 0.007);
  seam(0, 0.56, header);
  for (const y of [0.56, header]) rod(rubber, rear(-0.75, y, 0.007), rear(0.75, y, 0.007), 0.007);
  for (const s of sides) {
    seam(s * 0.754, 0.56, header);
    const x = s * 0.374;
    pad(petrol, x, 0.813, 2.799, 0.644, 0.379, 0.012, 0.06);
    pad(aqua, x, 0.813, 2.806, 0.627, 0.363, 0.014, 0.055);
    for (const y of [1.218, 2.154]) {
      const z = section(y)[3];
      pad(alloy, 0.746 * s, y, z + 0.015, 0.184, 0.049, 0.027, 0.016);
      rod(petrol, [0.754 * s, y - 0.042, z + 0.034], [0.754 * s, y + 0.042, z + 0.034], 0.019);
      for (const a of [0.685, 0.814]) disc(rubber, s * a, y, z + 0.03, 0.007, 0.006, 0, 6);
    }
    const lampX = s * 0.861;
    pad(rubber, lampX, 0.851, 2.795, 0.178, 0.401, 0.052, 0.044);
    pad(alloy, lampX, 0.851, 2.823, 0.16, 0.385, 0.026, 0.037);
    pad(rubber, lampX, 0.851, 2.837, 0.148, 0.372, 0.015, 0.03);
    for (const [mat, y, h] of [[amber, 0.978, 0.095], [lights, 0.874, 0.101], [white, 0.789, 0.05], [lights, 0.713, 0.08]]) {
      pad(mat, lampX, y, 2.854, 0.133, h, 0.041, 0.017);
      for (const a of sides)
        b.box(mat, lampX, y + a * h * 0.234, 2.876, 0.115, 0.006, 0.008);
    }
    pad(alloy, lampX, 0.602, 2.805, 0.143, 0.051, 0.027, 0.021);
    pad(lights, lampX, 0.602, 2.823, 0.126, 0.036, 0.021, 0.015);
    for (const y of [1.526, 1.554])
      rod(alloy, rear(s * 0.085, y, -0.039), rear(s * 0.681, y, -0.039), 0.005);
  }
  plate(-0.374, 0.791, 2.831, 0);
  pad(petrol, -0.374, 0.916, 2.841, 0.276, 0.068, 0.069, 0.025);
  b.box(white, -0.374, 0.888, 2.862, 0.218, 0.016, 0.028);
  decal('seal', 0.374, 0.82, 2.817, 0.424, 0.299);
  decal('speed', -0.53, 1.648, 2.791, 0.172, 0.172, 0, -0.041);
  pad(alloy, -0.475, 1.232, 2.808, 0.297, 0.087, 0.019, 0.014);
  decal('model', -0.475, 1.232, 2.82, 0.28, 0.074);
  decal('unit', 0.496, 1.226, 2.806, 0.221, 0.118);
  pad(rubber, 0.134, 1.219, 2.808, 0.193, 0.084, 0.023, 0.036);
  pad(alloy, 0.134, 1.23, 2.834, 0.196, 0.031, 0.038, 0.014);
  disc(alloy, 0.071, 1.173, 2.822, 0.018, 0.019);
  disc(rubber, 0.071, 1.173, 2.833, 0.008, 0.004, 0, 8);
  b.box(rubber, 0, 0.34, 2.836, 0.951, 0.063, 0.181);
  for (let i = -10; i <= 10; i++)
    b.box(alloy, i * 0.044, 0.373, 2.864, 0.018, 0.008, 0.123);
  rod(alloy, [-0.701, 0.274, 2.27], [-0.701, 0.238, 2.886], 0.047, 16);
  disc(rubber, -0.701, 0.238, 2.887, 0.038, 0.006);

  // Two-plus-one saloon with a clear aisle and a full bench at the back.
  function seat(x, z, driver = false) {
    const w = driver ? 0.478 : 0.418, mat = driver ? petrol : vinyl;
    b.box(rubber, x, 0.88, z - 0.16, 0.206, 0.378, 0.22);
    pad(mat, x, 1.103, z - 0.165, w, 0.457, 0.114, 0.054, 0, -pi / 2);
    pad(mat, x, 1.388, z, w, 0.564, 0.099, 0.067, 0, 0.119);
    pad(petrol, x, 1.447, z + 0.059, w - 0.042, 0.36, 0.02, 0.046, 0, 0.119);
    pad(cream, x, 1.625, z + 0.03, w - 0.078, 0.094, 0.115, 0.033, 0, 0.119);
    if (!driver)
      line(alloy, [[x - 0.109, 1.649, z + 0.051], [x - 0.093, 1.713, z + 0.06],
        [x + 0.093, 1.713, z + 0.06], [x + 0.109, 1.649, z + 0.051]], 0.012, 6);
  }
  for (let i = 0; i < 5; i++) {
    const z = -0.643 + 0.764 * i;
    for (const x of [-0.711, -0.274]) seat(x, z);
    if (i) seat(0.711, z);
    if (i === 4) seat(0.274, z);
  }
  seat(-0.526, -1.582, true);
  seat(0.567, -1.582);
  b.box(petrol, 0, 1.235, -2.296, 1.838, 0.251, 0.355);
  b.box(rubber, 0, 1.363, -2.285, 1.85, 0.048, 0.339);
  pad(rubber, -0.526, 1.388, -2.178, 0.588, 0.18, 0.195, 0.046);
  for (const x of [-0.684, -0.526, -0.368]) {
    disc(alloy, x, 1.392, -2.077, 0.072, 0.013);
    disc(rubber, x, 1.392, -2.068, 0.061, 0.009);
    rod(white, [x, 1.392, -2.061], [x + 0.029, 1.416, -2.061], 0.004);
  }
  rod(rubber, [-0.526, 1.128, -2.189], [-0.526, 1.478, -2.003], 0.036);
  b.add(rubber, new T.TorusGeometry(0.209, 0.018, 7, 28), -0.526, 1.478, -2.003, -1.047);
  rod(rubber, [-0.736, 1.478, -2.003], [-0.316, 1.478, -2.003], 0.018);
  rod(rubber, [-0.526, 1.478, -2.003], [-0.526, 1.372, -1.822], 0.017);
  b.box(petrol, 0, 2.337, 0.235, 1.766, 0.066, 4.92);
  for (const s of sides) {
    b.box(rubber, s * 0.498, 2.192, -2.226, 0.497, 0.156, 0.032, -0.25);
    rod(brass, [s * 0.436, 2.166, -1.205], [s * 0.436, 2.166, 2.571], 0.017);
    for (const z of [-1.133, 0.61, 2.415])
      rod(alloy, [s * 0.436, 2.166, z], [s * 0.436, 2.321, z], 0.014);
    // Gathered curtains tied back at the rear corner pillars.
    surface(brass, 16, 10, (u, v) => {
      const w = 0.074 + 0.15 * Math.abs(v - 0.4) ** 1.25;
      return [s * (0.73 - w * u), 1.414 + v * 0.873, 2.69 + 0.014 * Math.cos(8 * pi * u)];
    });
    b.box(petrol, s * 0.689, 1.764, 2.691, 0.11, 0.046, 0.046);
  }
  for (const z of [-1.284, -0.39]) rod(brass, [0.768, 0.689, z], [0.768, 2.32, z], 0.018);
  rod(rubber, [0, 2.303, -2.246], [0, 2.129, -2.185], 0.012);
  pad(rubber, 0, 2.129, -2.169, 0.296, 0.104, 0.051, 0.028);
  pad(alloy, 0, 2.129, -2.14, 0.271, 0.083, 0.012, 0.022);

  return { body: b.finish(), lights };
}
