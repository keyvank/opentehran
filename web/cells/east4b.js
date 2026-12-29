// Khark, Saeb and the lanes off Jomhouri. Coordinates are the packed road
// centre lines and lot edges; the shop names come from the local place index.
import { beam, display } from '../architecture.js';
import { graphic, lambert, mats } from '../scenery.js';

export const cells = [
  {
    id: 'R129-C132',
    name: 'Tanoor Khanegi · Khark',
    view: [922.85, 13.2, -1.265, 0.087],
    walk: [[913.88, 4], [908.67, 37]],
    sites: [[908.7, 9], [890.3, 123], [858.8, 150.6]],
    notes: 'Follow Khark past the bread windows of Tanoor Khanegi and Art House 14, then turn onto Saeb for Noon Slow Food.',
  },
  {
    id: 'R130-C132',
    name: 'Judicial Sciences · Shahid Beheshti Building',
    view: [891.4, 216.25, -1.225, 0.176],
    walk: [[882.62, 197], [877.53, 229]],
    sites: [[873.1, 209], [871.92, 218], [777, 333.65]],
    notes: 'Khark’s west pavement passes the tiled university entrance, with the Cathedral of the Consolata farther south on Neauphle-le-Château.',
  },
  {
    id: 'R131-C132',
    name: 'Famouri House · Goshtasb Alley',
    view: [911.42, 509.3, 1.52, 0.113],
    walk: [[917, 499], [915.6, 520]],
    sites: [[926.5, 508.5], [921, 508.5], [872, 519.1], [747, 506.1]],
    notes: 'Goshtasb Alley opens onto the brick court and pool of Famouri House just north of the Jomhouri and Shoraka shopping passages.',
  },
];

const solids = [];
export function blocked(x, z, drive = false) {
  if (x < 730 || x > 940 || z < 0 || z > 535) return false;
  const pad = drive ? 0.72 : 0.09;
  for (const [a, t, c, s, w, d] of solids) {
    const dx = x - a, dz = z - t;
    if (Math.abs(dx * c + dz * s) < w + pad && Math.abs(dz * c - dx * s) < d + pad) return true;
  }
  return false;
}

// One sheet for lettering, the bread trays and the painted-glass transoms.
const lettering = {
  tanoor: ['تنور خانگی', 'TANOOR   KHANEGI', '#853527', '#fff1cb'],
  noon: ['آسه‌خوری نون', 'NOON   •   SLOW FOOD', '#154833', '#ffeaba'],
  art: ['کافه بیشتر از یک', 'ART HOUSE 14', '#f3e8c7', '#292733'],
  khark: ['خیابان خارک', 'Khark St.'],
  saeb: ['صائب', 'Saeb'],
  university: ['دانشگاه علوم قضایی و خدمات اداری', 'UNIVERSITY OF JUDICIAL SCIENCES', '#0a3052', '#fde2a1'],
  beheshti: ['ساختمان شهید بهشتی', 'Shahid Beheshti Building', '#ede1c4', '#163345'],
  church: ['کلیسای کانسولاتا', 'CATHEDRAL OF THE CONSOLATA', '#542522', '#ffedca'],
  famouri: ['خانه فاموری', 'FAMOURI HOUSE', '#155458', '#fff0bd'],
  alley: ['کوچه گشتاسب', 'Goshtasb Alley'],
  jomhouri: ['پاساژ جمهوری', 'JOMHOURI', '#133358', '#faf3da'],
  shoraka: ['پاساژ شرکاء', 'SHORAKA', '#662c20', '#ffe0a2'],
  audio: ['صدابازار', 'SEDABAZAR', '#153447', '#fff'],
  projector: ['پردیس پروژکتور', 'PARDIS PROJECTOR', '#fbebd9', '#811b28'],
};
const tiles = [...Object.keys(lettering), 'loaves', 'orosi'];
function sheet() {
  const map = graphic(1024, 1024, (c) => {
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (const [i, id] of tiles.entries()) {
      c.save();
      c.translate(i % 2 * 512, (i >> 1) * 128);
      if (id === 'loaves') {
        c.fillStyle = '#331d13';
        c.fillRect(0, 0, 512, 128);
        for (let j = 0; j < 11; j++) {
          c.fillStyle = j % 3 ? '#d88b43' : '#f8bf71';
          c.beginPath();
          c.ellipse(32 + 45 * j, 73, 21, 53 - j % 3 * 6, 0.25, 0, Math.PI * 2);
          c.fill();
          c.fillStyle = '#ffeab5';
          for (let k = -2; k <= 2; k++) c.fillRect(19 + 45 * j - k * 3, 71 + 12 * k, 24, 4);
        }
      } else if (id === 'orosi') {
        c.fillStyle = '#4c251c';
        c.fillRect(0, 0, 512, 128);
        for (let j = 0; j < 8; j++) {
          c.save();
          c.translate(32 + j * 64, 64);
          for (let k = 0; k < 8; k++) {
            c.rotate(Math.PI / 4);
            c.fillStyle = ['#ea9842', '#249b98', '#b53030', '#1d528e'][(k + j) % 4];
            c.beginPath();
            c.ellipse(0, k % 2 ? 19 : 21, 5, k % 2 ? 10 : 14, 0, 0, Math.PI * 2);
            c.fill();
          }
          c.fillStyle = '#ffcb5b';
          for (const y of [-49, 49]) c.fillRect(-28, y - 6, 56, 12);
          c.restore();
        }
      } else {
        const [fa, en, bg = '#174d88', ink = '#fff'] = lettering[id];
        c.fillStyle = bg;
        c.fillRect(0, 0, 512, 128);
        c.fillStyle = c.strokeStyle = ink;
        c.lineWidth = 2;
        c.strokeRect(8, 7, 496, 114);
        c.direction = 'rtl';
        c.font = 'bold 57px Vazir';
        c.fillText(fa, 256, 42, 458);
        c.direction = 'ltr';
        c.font = 'bold 30px Inter, sans-serif';
        c.fillText(en, 256, 98, 461);
      }
      c.restore();
    }
  });
  return lambert(0xffffff, map, { emissive: 0x9e9184, emissiveMap: map });
}

// Local u follows the frontage from left to right, v is positive towards
// the viewer. Keeping signs in the same batch makes them follow the grade.
function edge(b, x, z, a, t) {
  const length = Math.hypot(a - x, t - z), c = (a - x) / length, s = (t - z) / length;
  const at = (u, v) => [(a + x) / 2 + c * u - s * v, (z + t) / 2 + s * u + c * v];
  const p = (u, y, v) => [(a + x) / 2 + c * u - s * v, y, (z + t) / 2 + s * u + c * v];
  const reserve = (u, v, w, d) => solids.push([...at(u, v), c, s, w / 2, d / 2]);
  const panel = (key, u, y, v, w, h, repeat = 0) =>
    b.wall(key, at(u - w / 2, v), at(u + w / 2, v), y, h, repeat ? w / repeat : 1, repeat ? h / repeat : 1);
  const print = (key, u, y, v, w, h) => {
    panel('kharkInk', u, y, v, w, h);
    const i = tiles.indexOf(key), l = i % 2 / 2 + 0.002, r = l + 0.496;
    const top = 0.998 - (i >> 1) / 8, low = top - 0.121;
    b.parts.kharkInk.uv.splice(-8, 8, l, low, r, low, r, top, l, top);
  };
  const slab = (key, u, y, v, w, d, repeat = 0) => {
    const l = u - w / 2, r = l + w, i = v - d / 2, j = i + d;
    b.quad(key, p(l, y, j), p(r, y, j), p(r, y, i), p(l, y, i),
      repeat ? w / repeat : 1, repeat ? d / repeat : 1);
  };
  const box = (key, u, y, v, w, h, d) => {
    const l = u - w / 2, r = l + w;
    beam(b, key, p(l, y + h / 2, v), p(r, y + h / 2, v), d, h);
    for (const j of [l, r]) b.wall(key, at(j, v - d / 2), at(j, v + d / 2), y, h);
  };
  return { b, length, at, p, reserve, panel, print, slab, box };
}

function arch({ b, p, box }, u, spring, v, r, rise, band, trim, fill, sill = 0.1) {
  const arc = (i, d, off) => {
    const t = Math.PI * i / 12;
    return p(u + (r + d) * Math.cos(t), spring + (rise + d) * Math.sin(t), v + off);
  };
  for (let i = 0; i < 12; i++) {
    b.quad(trim, arc(i, 0, 0.05), arc(i + 1, 0, 0.05), arc(i + 1, band, 0.05), arc(i, band, 0.05));
    if (i % 2 === 0)
      b.quad(fill, p(u, spring, v), arc(i, 0, 0), arc(i + 1, 0, 0), arc(i + 2, 0, 0));
  }
  for (const s of [-1, 1]) box(trim, u + s * (r + band / 2), sill, v, band, spring - sill, 0.11);
}

function door({ box, panel }, u, v, trim) {
  panel('glass', u, 0.14, v, 2.24, 2.73);
  for (const i of [-1, 0, 1]) box(trim, u + 1.1 * i, 0.14, v + 0.05, 0.074, 2.74, 0.11);
  for (const y of [0.2, 2.52]) box(trim, u, y, v + 0.05, 2.2, 0.08, 0.12);
  for (const i of [-1, 1]) box('bronze', u + 0.16 * i, 0.91, v + 0.118, 0.045, 0.71, 0.063);
}

function pot({ b, at, box, reserve }, u, v, h) {
  box('brick', u, 0.12, v, 0.71, 0.43, 0.71);
  box('stoneRose', u, 0.51, v, 0.8, 0.08, 0.8);
  box('bed', u, 0.59, v, 0.69, 0.04, 0.69);
  b.tree(...at(u, v), h, h > 1.6 ? 'cypress' : 'hedge', 0.61);
  reserve(u, v, 0.8, 0.8);
}

function tanoor(b) {
  // The six-metre infill at the north end of Khark has a 14 m east face.
  const f = edge(b, 907, 16, 909, 2);
  const { p, box, print, panel, slab, reserve } = f;
  slab('pavers', 0, 0.123, 2.64, 15, 5.38, 3.2);
  box('stucco', 0, 0, 0.43, 14.11, 6.14, 0.93);
  panel('bond', 0, 0, 0.91, 14.1, 6.13, 1.7);
  reserve(0, 0.67, 14.13, 1.42);
  for (const y of [4.78, 5.97]) box('stoneRose', 0, y, 0.64, 14.43, 0.19, 1.18);
  for (let j = -11; j <= 11; j++) {
    panel('umber', j * 0.59, 5.17, 0.94, 0.37, 0.56);
    panel('bronze', j * 0.59, 5.28, 0.96, 0.068, 0.38);
  }
  for (const s of [-1, 1]) {
    const u = s * 4.35;
    arch(f, u, 2.68, 0.98, 1.93, 1.4, 0.21, 'stoneRose', 'glass');
    for (const j of [-1, 1]) beam(b, 'bronze', p(u, 2.69, 1.02), p(u + j * 1.36, 3.67, 1.02), 0.066);
    panel('glass', u, 0.35, 0.95, 3.87, 2.34);
    box('umber', u, 0.1, 1.17, 3.91, 0.53, 0.57);
    for (let j = 0; j < 3; j++) {
      const y = 0.63 + j * 0.61;
      box('bronze', u, y, 1.22, 3.85, 0.06, 0.41);
      for (const i of [-1, 1]) print('loaves', u + i * 0.945, y + 0.061, 1.27, 1.87, 0.51);
    }
    panel('clear', u, 0.61, 1.44, 3.84, 2.08);
    box('umber', u, 0.58, 1.46, 0.069, 2.1, 0.081);
    box('umber', u, 2.61, 1.2, 3.9, 0.13, 0.57);
    pot(f, s * 6.35, 1.92, 1.28);
  }
  door(f, 0, 1.02, 'umber');
  box('canopy', 0, 2.84, 1.79, 4.44, 0.21, 1.88);
  box('goldLight', 0, 2.81, 2.48, 3.95, 0.037, 0.077);
  box('umber', 0, 3.15, 1.1, 4.39, 1.31, 0.48);
  print('tanoor', 0, 3.19, 1.36, 4.3, 1.23);
  box('brick', -5.14, 5.93, -0.75, 0.98, 1.87, 0.86);
  box('umber', -5.14, 7.79, -0.75, 1.13, 0.15, 1.02);
}

function cafes(b) {
  const f = edge(b, 852, 149, 866, 151);
  f.slab('pavers', 0, 0.12, 2.68, 14.55, 5.59, 3.2);
  f.box('rail', 0, 0, 0.45, 14, 4.25, 0.94);
  f.reserve(0, 0.52, 14, 1.12);
  f.print('noon', 0, 3.02, 0.945, 5.5, 1.16);
  door(f, 0, 0.97, 'bronze');
  for (const s of [-1, 1]) {
    const u = 4.09 * s;
    display(b, f.at(u - 2.45, 0.955), f.at(u + 2.45, 0.955), 0.45, 2.4, s > 0 ? 14 : 4);
    for (let j = 0; j < 13; j++) {
      const a = u - 2.6 + j * 0.4;
      b.quad(j % 2 ? 'ivory' : 'rail', f.p(a, 2.55, 2.58), f.p(a + 0.4, 2.55, 2.58),
        f.p(a + 0.4, 3.17, 0.94), f.p(a, 3.17, 0.94));
    }
    f.box('earth', u, 1.03, 1.35, 4.96, 0.11, 0.7);
    f.reserve(u, 1.37, 4.98, 0.71);
    for (const dx of [-1.4, 0, 1.4]) {
      f.box('iron', u + dx, 0.1, 2.04, 0.09, 0.68, 0.09);
      f.box('bronze', u + dx, 0.77, 2.04, 0.47, 0.084, 0.42);
      f.reserve(u + dx, 2.04, 0.47, 0.42);
    }
    pot(f, s * 6.61, 2.07, 2.2);
  }
  const g = edge(b, 889, 129, 891, 117);
  g.box('iron', 0, 0, 0.22, 12.11, 4.63, 0.52);
  g.reserve(0, 0.34, 12.1, 0.76);
  door(g, 3.92, 0.54, 'bronze');
  g.print('art', 2.93, 3.08, 0.51, 5.24, 1.27);
  for (let j = 0; j < 4; j++) {
    const a = -5.67 + 1.99 * j;
    g.panel('ivory', a + 0.92, 0.55, 0.51, 1.84, 2.27);
    b.quad(['brick', 'rail', 'bronze', 'cherry'][j], g.p(a + 0.1, 0.65, 0.53),
      g.p(a + 1.72, 0.65, 0.53), g.p(a + 1.72, j % 2 ? 1.4 : 2.72, 0.53),
      g.p(a + 0.1, j % 2 ? 2.72 : 1.4, 0.53));
  }
}

function university(b) {
  // Carry the 871,223 → 872,213 east elevation north into the gap at
  // the Shahid Beheshti pin. Leave a recessed court behind the portico.
  const f = edge(b, 871, 223, 873, 203);
  const { p, box, panel, slab, print, reserve } = f;
  slab('pavers', 0, 0.123, 4.65, 20.48, 9.59, 3.4);
  slab('porcelain', 4.47, 0.149, 3.9, 6.72, 7.89, 2.7);
  box('cladding', -5, 0, 0.14, 10.1, 18.18, 0.52);
  reserve(-5, 0.44, 10.14, 0.96);
  panel('faience', -1.32, 0.37, 0.43, 2.36, 17.45, 1.17);
  for (const x of [-9.87, -7.43, -4.97, -2.54, -0.15])
    box('stucco', x, 0.1, 0.69, 0.22, 18.24, 0.68);
  for (let j = 0; j < 5; j++) {
    const y = 0.45 + j * 3.52;
    panel('glass', -6.21, y, 0.46, 7.16, 2.55);
    panel('steel', -6.21, y + 1.86, 0.49, 7.19, 0.062);
    box('cladding', -6.21, y + 2.55, 0.97, 7.45, 0.18, 1.18);
    for (const u of [-8.65, -6.21, -3.76]) panel('steel', u, y, 0.51, 0.074, 2.56);
  }
  box('stucco', 4.97, 0, -3.57, 10.08, 7.27, 8.44);
  reserve(4.97, -3.39, 10.08, 8.82);
  panel('bond', 4.97, 0.1, 0.68, 10.07, 7.1, 1.63);
  panel('glass', 4.94, 0.19, 0.72, 8.82, 5.79);
  for (let i = 0; i <= 8; i++) box('bronze', 0.54 + 1.1 * i, 0.17, 0.76, 0.061, 5.81, 0.105);
  door(f, 4.94, 0.91, 'steel');
  // Paired trapezoidal piers, a blue soffit and the balance emblem.
  for (const s of [-1, 1]) {
    const u = 4.94 + 3.98 * s;
    box('granite', u, 0.13, 3.58, 0.9, 0.51, 1.18);
    for (const d of [3.23, 3.94]) {
      b.quad('cladding', p(u - 0.33, 0.64, d), p(u + 0.33, 0.64, d),
        p(u + 0.93, 4.15, d), p(u - 0.93, 4.15, d));
    }
    for (const k of [-1, 1]) b.quad('stucco', p(u + 0.33 * k, 0.64, 3.23), p(u + 0.33 * k, 0.64, 3.94),
      p(u + 0.93 * k, 4.15, 3.94), p(u + 0.93 * k, 4.15, 3.23));
    panel('teal', u, 0.64, 3.96, 0.14, 3.53);
    reserve(u, 3.58, 1.15, 1.18);
    pot(f, u, 5.03, 2.82);
  }
  box('teal', 4.94, 4.13, 2.42, 10.71, 0.21, 4.13);
  box('cobalt', 4.94, 4.34, 2.42, 10.46, 1.37, 3.87);
  print('university', 4.94, 4.37, 4.38, 8.45, 1.31);
  box('cladding', 4.94, 5.71, 2.42, 10.83, 0.22, 4.23);
  print('beheshti', -1.32, 1.53, 0.57, 2.22, 0.64);
  panel('cobalt', -1.32, 4.65, 0.52, 2.22, 2.82);
  box('bronze', -1.32, 5.03, 0.6, 0.1, 2.19, 0.12);
  for (const [y, w] of [[5, 1.18], [6.82, 1.81]]) box('goldLight', -1.32, y, 0.67, w, 0.093, 0.09);
  for (const s of [-1, 1]) {
    const u = -1.32 + s * 0.71;
    for (const k of [-1, 1]) beam(b, 'goldLight', p(u, 6.86, 0.63), p(u + k * 0.33, 5.92, 0.63), 0.042);
    box('goldLight', u, 5.85, 0.63, 0.73, 0.12, 0.06);
  }
  slab('lampPool', 4.94, 0.165, 3.5, 9, 7);
}

function consolata(b) {
  // Only the cathedral's 17 m northern frontage on Neauphle-le-Château.
  const f = edge(b, 786, 334, 769, 334);
  f.slab('pavers', 0, 0.118, 5.83, 16.91, 11.84, 3.5);
  f.box('stucco', 0, 0, 0.17, 16.96, 10.26, 0.48);
  f.reserve(0, 0.41, 16.97, 0.86);
  for (const u of [-6.46, -3.58, 3.58, 6.46]) {
    arch(f, u, 5.76, 0.49, 0.87, 1.87, 0.18, 'brick', 'glass');
    f.panel('glass', u, 0.93, 0.49, 1.74, 4.83);
    f.panel('bronze', u, 0.93, 0.52, 0.077, 5.7);
    f.print('orosi', u, 4.51, 0.56, 1.72, 0.59);
  }
  f.box('brick', 0, 0, 0.52, 4.37, 10.71, 0.43);
  door(f, 0, 0.76, 'umber');
  f.print('church', 0, 3.25, 0.77, 4.12, 0.89);
  f.box('ivory', 0, 5.38, 0.84, 0.21, 3.97, 0.22);
  f.box('ivory', 0, 7.95, 0.93, 2.25, 0.2, 0.08);
  for (const u of [-6.14, 6.14]) pot(f, u, 6.56, 5.53);
}

function famouri(b) {
  // East of the lane, the mapped block starts at x=933. Back the house
  // onto that wall; leave the foreground open to the public alley walk.
  const f = edge(b, 926, 500.5, 926, 516.5);
  const { box, panel, print, slab, reserve, p } = f;
  box('stucco', 0, 0, -3.44, 16, 7.61, 7.13);
  reserve(0, -3.23, 16, 7.58);
  slab('pavers', 0, 0.126, 4.86, 16.84, 10.48, 2.84);
  panel('bond', 0, 0, 0.15, 16, 7.63, 1.48);
  box('granite', 0, 0, 0.34, 16, 0.57, 0.53);
  for (const y of [3.46, 7.36]) {
    box('stoneRose', 0, y, 0.32, 16.33, 0.21, 0.87);
    panel('faience', 0, y + 0.21, 0.21, 16, 0.31, 0.62);
  }
  box('earth', 0, 7.82, 0.11, 16.53, 0.23, 1.48);
  for (const s of [-1, 1]) {
    // Brick return walls and garden beds either side of the water.
    box('brick', 7.89 * s, 0, 4.15, 0.24, 2.32, 8.24);
    box('stoneRose', 7.89 * s, 2.31, 4.15, 0.36, 0.15, 8.38);
    reserve(7.89 * s, 4.15, 0.28, 8.26);
    box('brick', s * 5.66, 0.12, 5.07, 2.04, 0.26, 5.67);
    slab('bed', s * 5.66, 0.39, 5.07, 1.76, 5.4, 1.61);
    reserve(5.66 * s, 5.07, 2.04, 5.67);
    for (let j = 0; j < 5; j++) {
      const tall = j === 2;
      b.tree(...f.at(5.66 * s, 2.91 + j * 1.06), tall ? 4.31 : 1.26, tall ? 'cypress' : 'hedge', 0.4);
    }
    for (const u of [3.62 * s, 6.39 * s]) {
      for (const y of [0.73, 4.13]) {
        arch(f, u, y + 1.74, 0.28, 0.99, 0.74, 0.14, 'stoneRose', 'glass', y);
        panel('glass', u, y, 0.29, 1.96, 1.74);
        for (const j of [-1, 1]) panel('earth', u + 0.34 * j, y, 0.33, 0.072, 1.78);
        print('orosi', u, y + 1.31, 0.38, 1.97, 0.44);
        box('umber', u, y - 0.11, 0.36, 2.24, 0.115, 0.39);
      }
    }
  }
  // Timber entrance, projecting central oriel and coloured fanlight.
  door(f, 0, 0.65, 'umber');
  for (const s of [-1, 1]) {
    panel('earth', 0.55 * s, 0.25, 0.68, 0.96, 2.2);
    for (const y of [0.39, 1.43]) panel('umber', 0.55 * s, y, 0.71, 0.78, 0.87);
    box('stoneRose', 1.76 * s, 0.1, 0.74, 0.37, 3.25, 0.43);
    reserve(1.76 * s, 0.74, 0.37, 0.46);
    pot(f, 2.81 * s, 1.72, 1.41);
  }
  box('umber', 0, 3.16, 0.77, 4.52, 0.92, 1.34);
  print('famouri', 0, 3.18, 1.462, 4.41, 0.87);
  for (const s of [-1, 1]) box('earth', 1.81 * s, 4.08, 0.52, 0.18, 1.94, 0.76);
  arch(f, 0, 6.01, 0.92, 1.72, 1.45, 0.19, 'stoneRose', 'teal', 4.08);
  panel('glass', 0, 4.08, 0.93, 3.46, 1.94);
  print('orosi', 0, 5.19, 0.96, 3.43, 0.82);
  for (let j = -2; j <= 2; j++) box('earth', j * 0.59, 4.07, 0.99, 0.085, 1.98, 0.1);
  for (const j of [1, 2, 4, 5]) {
    const q = Math.PI * j / 6;
    beam(b, 'bronze', p(0, 6.04, 1), p(1.72 * Math.cos(q), 6.01 + 1.45 * Math.sin(q), 1), 0.059);
  }
  box('cladding', 0, 0.12, 5.15, 2.86, 0.28, 5.52);
  slab('teal', 0, 0.415, 5.15, 2.66, 5.32);
  slab('water', 0, 0.427, 5.15, 2.48, 5.14);
  reserve(0, 5.15, 2.86, 5.52);
  for (const v of [3.6, 5.15, 6.7]) {
    box('faience', 0, 0.43, v, 0.39, 0.23, 0.39);
    box('bronze', 0, 0.66, v, 0.13, 0.24, 0.13);
  }
}

function passages(b) {
  const shoraka = edge(b, 737, 505, 758, 506);
  const jomhouri = edge(b, 867, 518, 877, 519);
  for (const f of [shoraka, jomhouri]) {
    const wide = f === shoraka, w = f.length;
    f.slab('pavers', 0, 0.124, wide ? 4.3 : 2.62, w, wide ? 8.96 : 5.29, 3.25);
    f.box('cladding', 0, 0, 0.42, w, 4.33, 1.03);
    f.reserve(0, 0.57, w, 1.23);
    door(f, 0, 1, 'iron');
    f.box('iron', 0, 2.83, 1.08, w, 0.2, 1.34);
    f.print(wide ? 'shoraka' : 'jomhouri', 0, 3.1, 0.96, wide ? 4.55 : 6.12, 1.14);
    for (const s of [-1, 1]) {
      const span = w / 2 - 1.85, u = (1.51 + span / 2) * s;
      const n = wide ? 3 : 1;
      for (let j = 0; j < n; j++) {
        const l = u - span / 2 + span * j / n;
        display(b, f.at(l, 0.98), f.at(l + span / n, 0.98), 0.31, 2.5, (j + s + 3) % 2 ? 3 : 2);
        f.box('iron', l, 0.19, 1.04, 0.09, 2.65, 0.11);
      }
      if (wide) f.print(s < 0 ? 'audio' : 'projector', u, 3.13, 0.97, 6.52, 1.07);
      f.box('light', u, 2.8, 1.34, span * 0.81, 0.05, 0.085);
    }
  }
}

// Keep the kerbs parallel to the street, independent of the building edges.
// Each run ends short of the adjoining side street.
function pavement(f, side, half = 3.5, depth = 2.96) {
  const { slab, panel, length } = f;
  const n = Math.ceil(length / 1.72), step = length / n;
  for (let j = 0; j < n; j++) {
    const u = (j + 0.5) * step - length / 2;
    const key = j % 2 ? 'curbo' : 'curb';
    slab(key, u, 0.18, side * (half + 0.076), step, 0.22);
    panel(key, u, 0.014, side * (half - 0.034), step, 0.166);
    if (j % 2 === 0) {
      const w = Math.min(2, n - j) * step, mid = u + (w - step) / 2;
      slab('sidewalk', mid, 0.142, side * (half + depth / 2), w, depth, 3.37);
      slab('tactile', mid, 0.153, side * (half + 1.83), w, 0.32, 0.32);
    }
    if (j % 14 === 2) {
      slab('sump', u, 0.152, side * (half + 0.42), 0.89, 0.46);
      for (let i = -3; i <= 3; i++)
        slab('metal', u + 0.113 * i, 0.159, side * (half + 0.42), 0.049, 0.47);
    }
  }
}

function streets(b) {
  // Khark runs south from the bakery to the university, crossing Saeb.
  for (const f of [
    edge(b, 919.6, 1.9, 912.95, 44),
    edge(b, 905.07, 94, 895.09, 158),
    edge(b, 888.2, 196, 882.95, 229),
  ]) {
    for (const s of [-1, 1]) pavement(f, s);
  }
  pavement(edge(b, 828, 156.13, 888, 164.19), -1);
  pavement(edge(b, 759, 318.73, 783, 317.27), 1, 4.5);
  pavement(edge(b, 911.74, 498, 910.27, 520), -1, 3.5, 2.78);
  pavement(edge(b, 731, 521.59, 771, 524.49), -1, 6.5, 3.32);
  pavement(edge(b, 842, 529.45, 881, 531.66), -1, 6.5, 3.32);
  for (const [x, z, id] of [[908.88, 42, 'khark'], [886.6, 159.57, 'saeb'], [914.24, 521.85, 'alley']]) {
    const f = edge(b, x + 1.24, z + 0.18, x - 1.24, z - 0.18);
    f.box('iron', 0, 0, 0, 0.084, 2.91, 0.084);
    f.box('metal', 0, 2.44, 0, 2.54, 0.69, 0.081);
    for (const s of [-1, 1]) f.print(id, 0, 2.47, 0.054 * s, 2.48 * s, 0.63);
    f.reserve(0, 0, 0.11, 0.11);
  }
  for (const [x, z, h] of [
    [915.23, 3.1, 6.41], [912.38, 21.63, 7.3], [909.77, 37.4, 6.8],
    [898.12, 110.8, 6.74], [893.96, 139.06, 7.28], [848.1, 154.43, 7.1],
    [868.25, 157.34, 6.94], [883.1, 201.74, 6.18], [879.15, 226.14, 6.99],
    [740.4, 516.3, 5.42], [761.9, 517.17, 7.34], [862.4, 523.36, 6.19],
  ]) {
    b.floor('bed', x, z, 1.1, 1.13, 0.158);
    b.tree(x, z, h, 'plane', 0.16);
    solids.push([x, z, 1, 0, 0.21, 0.21]);
  }
}

export function build(root, b) {
  solids.length = 0;
  mats.kharkInk ??= sheet();
  tanoor(b);
  cafes(b);
  university(b);
  consolata(b);
  famouri(b);
  passages(b);
  streets(b);
}
