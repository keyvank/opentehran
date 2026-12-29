// South of Salehi: the clothing workshops, Keshvardoust's apartment row
// and the short lanes feeding the west side of Daneshgah.
import { beam } from '../architecture.js';
import { graphic, lambert, mats } from '../scenery.js';

export const cells = [
  {
    id: 'R132-C129',
    name: 'Ratin Clothing · Anis Alley',
    view: [235.2, 599.35, -0.79, 0.177],
    walk: [[215.4, 600.1], [227.9, 601.1], [230.5, 598.7], [232.58, 584.5]],
    sites: [[231, 592], [221, 597], [190, 607], [150, 648], [183, 655]],
    notes: 'Round the corner from Anis Alley to Ratin’s dress windows and cloth racks, with the Raz Teb Amir showroom opposite Navidi farther west.',
  },
  {
    id: 'R132-C128',
    name: 'Fariborz Keshvardoust Street',
    view: [-67.7, 716.1, 1.185, 0.209],
    walk: [[-53.1, 690], [-55.5, 708], [-58, 725]],
    sites: [[-61, 710], [-52.5, 709], [-48, 693], [-53, 725], [-80, 684], [-164, 654]],
    notes: 'Walk south from Kashani past Keshvardoust’s brick balconies, tiled stair tower and garden seats to the Fazaeli junction.',
  },
  {
    id: 'R132-C127',
    name: 'Arzhang Alley · Daneshgah',
    view: [-243.6, 556.62, -2.849, 0.195],
    walk: [[-256.7, 567.86], [-246.9, 568.87], [-237.95, 569.8]],
    sites: [[-244, 565], [-247.8, 570.5], [-254, 596], [-257, 626.5], [-394, 621], [-407, 569]],
    notes: 'Arzhang’s courtyard gate and coloured fanlights overlook the alley, with Amordad and the Kamalzadeh corner houses to the south.',
  },
];

const sides = [-1, 1];
const solids = [];
export function blocked(x, z, drive = false) {
  if (x < -474 || x > 237 || z < 552 || z > 739) return false;
  const pad = drive ? 0.76 : 0.1;
  for (const [a, t, c, s, w, d] of solids) {
    const dx = x - a, dz = z - t;
    if (Math.abs(dx * c + dz * s) < w + pad && Math.abs(dz * c - dx * s) < d + pad) return true;
  }
  return false;
}

// One bilingual sheet, including the small municipal blue enamel plates.
const copy = {
  ratin: ['پوشاک زنانه راتین', 'R A T I N   •   WOMENSWEAR', '#49213d', '#ffe8b3'],
  wholesale: ['تولید و پخش عمده راتین', 'RATIN   /   WHOLESALE', '#f7e7c9', '#51263b'],
  raz: ['راز طب امیر', 'RAZ TEB AMIR   •   ZYKLUSMED', '#09555d', '#e3fff6'],
  anis: ['کوچه انیس', 'Anis Alley'],
  navidi: ['نویدی', 'Navidi Alley'],
  keshvar: ['شهید فریبرز کشوردوست', 'Fariborz Keshvardoust St.'],
  kashani: ['کاشانی', 'Kashani Alley'],
  fazaeli: ['شهید فضائلی', 'Shahid Fazaeli St.'],
  parsa: ['شهید محسن پارسا', 'Mohsen Parsa St.'],
  arzhang: ['کوچه ارژنگ', 'Arzhang Alley'],
  amordad: ['امرداد', 'Amordad Alley'],
  daneshgah: ['دانشگاه', 'Daneshgah St.'],
  kamalzadeh: ['شهید پیروز کمال زاده', 'Pirouz Kamalzadeh St.'],
  naderi: ['نادری', 'Naderi Alley'],
};
const labels = Object.keys(copy);
const rows = labels.length / 2;
function lettering() {
  const map = graphic(1280, rows * 128, (ctx) => {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    labels.forEach((id, i) => {
      const [fa, en, paper = '#144c90', ink = '#fffdf0'] = copy[id];
      ctx.save();
      ctx.translate((i % 2) * 640, (i >> 1) * 128);
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, 640, 128);
      ctx.fillStyle = ctx.strokeStyle = ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(8, 7, 624, 114, 12);
      ctx.stroke();
      ctx.direction = 'rtl';
      ctx.font = 'bold 61px Vazir';
      ctx.fillText(fa, 320, 45, 580);
      ctx.direction = 'ltr';
      ctx.font = 'bold 31px Inter, sans-serif';
      ctx.fillText(en, 320, 96, 574);
      ctx.restore();
    });
  });
  mats.south4b = lambert(0xffffff, map, { emissiveMap: map, emissive: 0x857663 });
}

// Edges run left to right as seen from outside. Both the solids and the
// drawing use the same metre offsets (u along the wall, v toward the viewer).
function edge(b, [x, z], [a, t]) {
  const length = Math.hypot(a - x, t - z), c = (a - x) / length, s = (t - z) / length;
  const pt = (u, v) => [(x + a) / 2 + c * u - s * v, (z + t) / 2 + s * u + c * v];
  const p = (u, y, v) => [(x + a) / 2 + c * u - s * v, y, (z + t) / 2 + s * u + c * v];
  const solid = (u, v, w, d) => solids.push([...pt(u, v), c, s, w / 2, d / 2]);
  function face(key, u, y, v, w, h, repeat = 0) {
    b.wall(key, pt(u - w / 2, v), pt(u + w / 2, v), y, h, repeat ? w / repeat : 1, repeat ? h / repeat : 1);
  }
  function label(id, u, y, v, w, h) {
    const i = labels.indexOf(id);
    const l = (i % 2) / 2 + 0.0015, r = l + 0.497;
    const top = 1 - (i >> 1) / rows - 0.002, bot = top - 1 / rows + 0.004;
    face('south4b', u, y, v, w, h);
    b.parts.south4b.uv.splice(-8, 8, l, bot, r, bot, r, top, l, top);
  }
  function floor(key, u, y, v, w, d, rep = 0) {
    const l = u - w / 2, r = u + w / 2, back = v - d / 2, front = v + d / 2;
    b.quad(key, p(l, y, front), p(r, y, front), p(r, y, back), p(l, y, back),
      rep ? w / rep : 1, rep ? d / rep : 1);
  }
  function box(key, u, y, v, w, h, d) {
    const l = u - w / 2, r = u + w / 2;
    beam(b, key, p(l, y + h / 2, v), p(r, y + h / 2, v), d, h);
    for (const end of [l, r]) b.wall(key, pt(end, v - d / 2), pt(end, v + d / 2), y, h);
  }
  return { b, length, p, pt, solid, box, face, label, floor };
}

function planter({ b, pt, box, solid }, u, v, height) {
  solid(u, v, 0.94, 0.94);
  box('brick', u, 0.1, v, 0.86, 0.47, 0.86);
  box('ivory', u, 0.55, v, 0.94, 0.08, 0.94);
  box('bed', u, 0.61, v, 0.8, 0.05, 0.8);
  b.tree(...pt(u, v), height, 'cypress', 0.66);
}

function seat({ box, floor, solid }, u, v) {
  solid(u, v, 2.06, 0.63);
  for (const s of sides) {
    box('iron', u + s * 0.78, 0.1, v, 0.086, 0.47, 0.58);
    box('iron', u + s * 0.78, 0.51, v - 0.28, 0.06, 0.59, 0.068);
  }
  for (let j = 0; j < 4; j++) box('earth', u, 0.566, v - 0.19 + j * 0.137, 2.06, 0.064, 0.119);
  for (const y of [0.76, 0.95]) box('earth', u, y, v - 0.229, 2.06, 0.14, 0.067);
  floor('shadow', u, 0.142, v, 2.97, 1.36);
}

function namepost(f, id, u, v) {
  f.solid(u, v, 0.16, 0.16);
  f.box('iron', u, 0, v, 0.085, 3.08, 0.085);
  f.box('steel', u, 0.1, v, 0.15, 0.39, 0.15);
  f.box('enamelBlue', u, 2.39, v, 2.96, 0.76, 0.08);
  for (const s of sides) f.label(id, u, 2.4, v + s * 0.052, s * 2.94, 0.74);
}

function windowBay({ box, face }, u, y, v, w, h, key) {
  face('glass', u, y, v, w, h);
  for (const j of [-1, 1]) face('steel', u + j * w / 6, y, v + 0.019, 0.048, h);
  face('steel', u, y + h * 0.72, v + 0.023, w, 0.06);
  box(key, u, y - 0.12, v + 0.03, w + 0.24, 0.14, 0.35);
}

// Each display dress has a separate bodice, flared skirt and folded hem.
function dress({ b, p, box, face }, u, y, v, color, short) {
  const hem = short ? 0.43 : 0.14;
  const q = (x, h, d = 0) => p(u + x, y + h, v + d);
  box('bronze', u, y, v - 0.08, 0.039, 1.7, 0.039);
  box('bronze', u, y, v - 0.08, 0.48, 0.047, 0.24);
  b.quad(color, q(-0.177, 1), q(0.177, 1), q(0.275, 1.51), q(-0.275, 1.51));
  for (const s of sides) {
    b.quad(color, q(s * 0.225, 1.23), q(s * 0.405, 1.04), q(s * 0.48, 1.12), q(s * 0.275, 1.51));
    beam(b, 'goldLight', q(s * 0.14, 1.51, 0.018), q(0, 1.36, 0.018), 0.02);
  }
  for (let j = -3; j < 3; j++) {
    const fold = (i) => q(i * 0.133, hem, i % 2 ? 0.092 : 0.018);
    b.quad(color, fold(j), fold(j + 1), q((j + 1) * 0.06, 1), q(j * 0.06, 1));
  }
  face('bronze', u, y + 0.96, v + 0.02, 0.4, 0.072);
  face('goldLight', u, y + 0.97, v + 0.035, 0.103, 0.056);
}

function ratin(b) {
  // The Ratin pin lies just east of this 15 m block. Its two display
  // windows wrap onto the south return, above the blind end of Anis.
  const f = edge(b, [227, 597], [229, 583]);
  const { p, box, face, floor, label, solid } = f;
  solid(0, 0.5, 14.14, 1.17);
  floor('sidewalk', 0, 0.115, 2.15, 14.5, 4.48, 3);
  box('plum', 0, 0, 0.13, 14.14, 4.5, 0.57);
  face('porcelain', 0, 4.48, 0.166, 14.14, 10.51, 3.4);
  for (const s of sides) {
    const u = s * 4.03;
    box('bronze', u, 0.16, 0.65, 5.4, 0.27, 0.85);
    face('umber', u, 0.43, 0.437, 5.26, 2.14);
    for (let j = 0; j < 4; j++) {
      const x = u + (j - 1.5) * 1.27;
      const cloth = (s < 0 ? ['jade', 'ivory', 'red', 'lemon'] : ['brick', 'azure', 'ivory', 'plum'])[j];
      dress(f, x, 0.48, 0.78, cloth, (j + s) % 3 === 0);
      box('goldLight', x, 2.42, 0.75, 0.77, 0.046, 0.08);
    }
    face('clear', u, 0.43, 0.987, 5.32, 2.08);
    for (const j of [-1, 0, 1]) box('bronze', u + j * 2.68, 0.33, 1, 0.078, 2.23, 0.098);
    box('bronze', 1.23 * s, 0.14, 0.75, 0.12, 2.78, 0.54);
    box('goldLight', 0.13 * s, 0.91, 0.67, 0.036, 0.73, 0.075);
  }
  face('glass', 0, 0.143, 0.556, 2.41, 2.53);
  face('bronze', 0, 0.143, 0.58, 0.054, 2.52);
  floor('plum', 0, 0.13, 1.18, 2.35, 1.16);
  box('plum', 0, 2.51, 0.74, 14.15, 1.94, 0.88);
  label('ratin', 0, 3.03, 1.2, 7.65, 1.32);
  for (const y of [2.96, 4.38]) box('bronze', 0, y, 0.82, 14.17, 0.079, 0.93);
  // Pleated fabric valance and a lozenge-patterned metal screen above.
  for (let i = 0; i < 22; i++) {
    const l = (i - 11) * 0.64, r = l + 0.64;
    const key = i % 2 ? 'plum' : 'ivory';
    b.quad(key, p(l, 2.64, 1.97), p(r, 2.64, 1.97), p(r, 2.96, 1.18), p(l, 2.96, 1.18));
    face(key, l + 0.32, 2.47, 1.97, 0.64, 0.17);
  }
  for (const y of [5.06, 8.53, 11.99]) {
    for (const u of [-4.85, 0, 4.85]) windowBay(f, u, y, 0.21, 3.82, 2.37, 'plum');
    for (const u of [-2.42, 2.42]) for (const s of sides) {
      beam(b, 'bronze', p(u, y - 0.22, 0.42), p(u + s * 0.56, y + 1.17, 0.53), 0.1);
      beam(b, 'bronze', p(u + s * 0.56, y + 1.17, 0.53), p(u, y + 2.6, 0.42), 0.1);
    }
  }
  box('bronze', 0, 14.87, 0.27, 14.39, 0.22, 0.94);
  floor('lampPool', 0, 0.144, 1.87, 12.62, 5.5);

  const side = edge(b, [213, 596], [227, 597]);
  side.floor('sidewalk', 0, 0.112, 2.26, 14.26, 4.58, 3.1);
  side.box('plum', 0, 0, 0.09, 14, 4.46, 0.32);
  side.solid(0, 0.16, 14, 0.43);
  side.face('shutter', -3.86, 0.14, 0.26, 4.71, 2.78);
  side.label('wholesale', -3.86, 3.03, 0.27, 5.65, 1.2);
  side.label('anis', 4.73, 3.06, 0.27, 3.45, 0.84);
  side.face('glass', 2.68, 0.35, 0.28, 7.64, 2.54);
  for (const u of [0.9, 4.39]) {
    side.solid(u, 1.16, 3.08, 0.84);
    side.box('umber', u, 0.13, 1.17, 3.04, 0.48, 0.81);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
      const color = ['teal', 'stoneRose', 'ivory', 'brick', 'plum'][(i + 2 * j) % 5];
      side.box(color, u + (i - 2) * 0.575, 0.61 + j * 0.14, 1.17, 0.535, 0.131, 0.68);
    }
  }
  planter(side, -0.97, 1.17, 2.3);
}

function razTeb(b) {
  const f = edge(b, [139, 655], [141, 645]);
  const { box, face, label, floor, solid, p } = f;
  solid(0, 0.24, 10.1, 0.68);
  floor('sidewalk', 0, 0.12, 3.38, 10.6, 6.96, 3.1);
  box('teal', 0, 0, 0.13, 10.14, 4.05, 0.41);
  face('glass', 0, 0.25, 0.35, 9.58, 2.37);
  for (let i = -3; i <= 3; i++) box('steel', i * 1.53, 0.16, 0.4, 0.071, 2.53, 0.17);
  label('raz', 0, 2.76, 0.36, 7.44, 1.23);
  for (const s of sides) {
    for (const [w, h] of [[0.86, 0.23], [0.23, 0.86]])
      face('fluorescent', s * 4.29, 3.37 - h / 2, 0.38, w, h);
    const pulse = [0, 0, 0.16, -0.16, 0.7, -0.47, 0.04, 0.23, 0, 0];
    const q = (i) => p(s * (0.87 + i * 0.403), 1.51 + pulse[i], 0.51);
    for (let j = 1; j < pulse.length; j++) beam(b, 'jade', q(j - 1), q(j), 0.068);
  }
  box('cladding', 0, 4.05, 0.53, 10.21, 0.2, 1.42);
  seat(f, -2.43, 1.52);
  planter(f, -4.43, 1.52, 2.94);
  namepost(f, 'navidi', 3.57, 6.14);
}

function gate(f, u, y, v, width, h, color) {
  f.face(color, u, y, v, width, h);
  for (let i = -5; i <= 5; i++) f.face('bronze', u + i * width / 11, y, v + 0.02, 0.036, h);
  for (const dy of [0.18, h - 0.21]) f.face('bronze', u, y + dy, v + 0.03, width, 0.056);
  for (const s of sides) f.box('bronze', u + s * 0.114, y + 0.86, v + 0.072, 0.057, 0.42, 0.094);
}

function keshvardoust(b) {
  // East kerb of the street from (-58,687) to (-64,730). The three
  // consecutive lots have different bearings, setbacks and storey counts.
  const road = edge(b, [-58, 687], [-64, 730]);
  road.floor('sidewalk', 0, 0.114, -5.66, 42.8, 4.29, 3.3);
  road.floor('tactile', 0, 0.129, -5.57, 42.8, 0.32, 0.32);
  for (const u of [-17, 16.37]) {
    const v = -4.25;
    road.solid(u, v, 0.37, 0.37);
    road.floor('bed', u, 0.13, v, 1.2, 1.17);
    b.tree(...road.pt(u, v), 6.7, 'plane', 0.132);
  }
  const f = edge(b, [-52, 702], [-53, 716]);
  const { box, face, floor, label, solid } = f;
  floor('walk', 0, 0.121, 1.59, 14.27, 3.43, 2.3);
  box('cladding', 0, 0, 0.13, 14, 15, 0.31);
  solid(0, 0.27, 14.04, 0.74);
  face('bond', 0, 0.17, 0.299, 13.95, 14.75, 1.72);
  // A faience stair riser with half-landing lights, between two stacks
  // of deep balconies. The rails return into the walls at both ends.
  box('teal', 0, 0, 0.38, 3.96, 15.26, 0.39);
  face('faience', 0, 0.11, 0.595, 3.78, 15.03, 1.19);
  gate(f, 0, 0.15, 0.628, 2.46, 2.83, 'rail');
  solid(0, 0.52, 4, 0.5);
  box('teal', 0, 3.04, 0.98, 4.56, 1.09, 1.58);
  label('keshvar', 0, 3.094, 1.79, 4.5, 0.98);
  for (const u of [-1.22, 0, 1.22]) box('goldLight', u, 3.007, 1.31, 0.62, 0.042, 0.11);
  for (let j = 0; j < 7; j++) windowBay(f, 0, 4.52 + j * 1.53, 0.654, 1.66, 1.07, 'bronze');
  for (const s of sides) {
    const u = 4.45 * s;
    if (s > 0) gate(f, u, 0.14, 0.35, 4.18, 2.68, 'umber');
    else {
      windowBay(f, u, 0.94, 0.36, 4.18, 1.84, 'bronze');
      for (let i = -7; i <= 7; i++) face('rail', u + i * 0.28, 0.95, 0.47, 0.036, 1.83);
    }
    for (const x of [2.15, 6.77]) box('cladding', x * s, 0, 0.42, 0.31, 15.02, 0.45);
    for (let j = 0; j < 4; j++) {
      const y = 3.12 + j * 2.96;
      windowBay(f, u, y + 0.23, 0.35, 4.13, 2.3, 'bronze');
      box('cladding', u, y, 0.97, 4.84, 0.21, 1.65);
      box('brick', u, y + 0.2, 1.67, 4.67, 0.52, 0.23);
      for (const dy of [0.83, 1.11]) {
        box('rail', u, y + dy, 1.73, 4.76, 0.053, 0.076);
        for (const a of sides) box('rail', u + a * 2.34, y + dy, 1.04, 0.073, 0.05, 1.37);
      }
      for (let i = -4; i <= 4; i++) face('rail', u + i * 0.578, y + 0.71, 1.744, 0.046, 0.4);
      const side = j % 2 ? s : -s;
      box('earth', u + side, y + 0.65, 1.81, 1.76, 0.27, 0.41);
      for (let i = -1; i <= 1; i++) b.tree(...f.pt(u + side + i * 0.53, 1.82), 0.61, 'hedge', y + 0.91);
    }
  }
  box('cladding', 0, 14.94, 0.96, 14.27, 0.24, 1.89);
  floor('lampPool', 0, 0.15, 1.96, 8, 5);
  seat(f, -4.42, 1.38);
  planter(f, -2.53, 1.41, 2.4);
  planter(f, 2.53, 1.41, 2.4);

  const north = edge(b, [-47, 686], [-49, 700]);
  north.floor('walk', 0, 0.121, 2, 14, 4.19, 2.6);
  north.box('stucco', 0, 0, 0.12, 14.09, 6.73, 0.36);
  north.solid(0, 0.26, 14.1, 0.72);
  for (const x of [-4.68, 0, 4.68]) {
    gate(north, x, 0.14, 0.33, 4.06, 2.53, 'slate');
    windowBay(north, x, 3.84, 0.34, 3.6, 2.11, 'brick');
  }
  north.box('slate', 0, 2.62, 0.74, 14.19, 0.58, 1.19);
  for (const y of [3.18, 6.52]) north.box('brick', 0, y, 0.53, 14.26, 0.24, 1.19);
  const south = edge(b, [-52, 718], [-54, 732]);
  south.floor('walk', 0, 0.121, 1.95, 14, 4.06, 2.61);
  south.box('brick', 0, 0, 0.1, 14.1, 3.42, 0.4);
  south.solid(0, 0.24, 14.1, 0.71);
  windowBay(south, -4.35, 0.89, 0.36, 4.72, 1.81, 'ivory');
  south.face('shutter', 4.35, 0.16, 0.34, 4.72, 2.69);
  gate(south, 0, 0.14, 0.33, 2.78, 2.7, 'teal');
  south.label('fazaeli', 4.26, 2.87, 0.36, 2.73, 0.55);
  seat(south, -4.44, 1.24);
  namepost(edge(b, [-64, 692], [-64, 689]), 'kashani', 0, 0);

  const parsa = edge(b, [-193, 641], [-179, 642]);
  parsa.solid(0, 0.2, 14, 0.53);
  parsa.box('stucco', 0, 0, 0.11, 14, 4, 0.31);
  parsa.floor('sidewalk', 0, 0.115, 2, 14.17, 4.19, 3.2);
  for (const u of [-4.62, 0, 4.62]) gate(parsa, u, 0.15, 0.29, 3.69, 2.7, 'rail');
  parsa.label('parsa', 0, 3, 0.29, 4.21, 0.9);
  planter(parsa, -2.3, 1.16, 3.03);
}

// Radial panes of the orosi; the timber spokes sit proud of the coloured glass.
function fanlight({ b, p, box, face }, u, y, v, r) {
  const panes = ['teal', 'goldLight', 'cherry', 'azure', 'jade', 'plum'];
  const arc = (i, radius, depth) => p(u + radius * Math.cos(i * Math.PI / 12),
    y + radius * Math.sin(i * Math.PI / 12), v + depth);
  for (let i = 0; i < 12; i++) {
    b.quad(panes[i % 6], arc(i, 0.18, 0), arc(i, r, 0), arc(i + 1, r, 0), arc(i + 1, 0.18, 0));
    b.quad('umber', arc(i, r, 0.05), arc(i, r + 0.12, 0.05), arc(i + 1, r + 0.12, 0.05), arc(i + 1, r, 0.05));
    if (i === 6) box('umber', u, y + 0.17, v + 0.04, 0.038, r - 0.17, 0.038);
    else if (i > 0) beam(b, 'umber', arc(i, 0.17, 0.04), arc(i, r, 0.04), 0.038);
  }
  face('bronze', u, y, v + 0.025, 0.38, 0.19);
  box('umber', u, y - 0.042, v + 0.052, r * 2 + 0.24, 0.083, 0.115);
}

function arzhang(b) {
  // The packet has no lot in the wedge between Arzhang (-258,564 to
  // -229,567) and Amordad. Set the house back behind its own garden wall.
  const f = edge(b, [-238, 571.42], [-257.5, 569.4]);
  const { box, face, floor, label, solid, pt } = f;
  const span = f.length;
  solid(0, -6.86, span, 8.22);
  box('stucco', 0, 0, -6.86, span, 8.94, 8.22);
  face('bond', 0, 0.11, -2.72, span, 8.8, 1.68);
  floor('sidewalk', 0, 0.12, 1.65, span + 0.47, 3.59, 3.1);
  floor('walk', 0, 0.124, -1.32, span, 3.01, 2.1);
  for (const y of [4.1, 8.39]) {
    box('stoneRose', 0, y, -2.44, span + 0.21, 0.21, 0.78);
    face('faience', 0, y + 0.22, -2.68, span, 0.37, 0.73);
  }
  for (const u of [-7.51, -3.77, 0, 3.77, 7.51]) {
    windowBay(f, u, 4.94, -2.58, 2.58, 1.72, 'umber');
    fanlight(f, u, 6.68, -2.54, 1.29);
    for (let j = -2; j <= 2; j++) face('umber', u + j * 0.44, 4.89, -2.48, 0.05, 1.81);
    for (const s of sides) box('umber', u + s * 1.35, 4.88, -2.52, 0.138, 1.84, 0.21);
    windowBay(f, u, 0.75, -2.58, 2.45, 2.46, 'umber');
  }
  box('earth', 0, 8.86, -6.85, span + 0.53, 0.24, 9.08);
  for (let j = -16; j <= 16; j++) box('umber', j * 0.58, 8.67, -2.51, 0.112, 0.19, 1.17);

  // Brick enclosure and its returns. The lane stays open along the entire
  // length, including the projecting stone seats beside the entrance.
  solid(0, -0.11, span, 0.55);
  box('brick', 0, 0, -0.1, span, 2.32, 0.41);
  face('bond', 0, 0.13, 0.119, span, 2.19, 1.5);
  box('stoneRose', 0, 2.32, -0.09, span + 0.07, 0.16, 0.59);
  face('faience', 0, 2.04, 0.13, span, 0.28, 0.57);
  for (const s of sides) {
    const u = s * (span / 2 - 0.17);
    box('brick', u, 0, -1.57, 0.34, 2.43, 3.13);
    solid(u, -1.57, 0.34, 3.13);
    for (const x of [3.68, 7.35]) {
      box('earth', x * s, 0.11, -1.49, 2.53, 0.32, 1.47);
      solid(x * s, -1.49, 2.53, 1.47);
      b.tree(...pt(x * s, -1.49), x < 5 ? 4.87 : 6.16, 'cypress', 0.42);
      box('stoneRose', x * s, 0.1, 0.17, 0.36, 2.53, 0.47);
      solid(x * s, 0.17, 0.36, 0.47);
    }
    seat(f, s * 5.58, 0.59);
    box('bronze', s * 1.99, 2.19, 0.56, 0.24, 0.78, 0.35);
    box('goldLight', s * 1.99, 2.3, 0.63, 0.26, 0.51, 0.31);
  }
  solid(0, 0.24, 4.83, 0.66);
  box('stoneRose', 0, 0, 0.16, 4.81, 4.84, 0.55);
  face('faience', 0, 0.24, 0.452, 4.46, 4.46, 1.11);
  box('bronze', 0, 4.78, 0.27, 5.04, 0.16, 1.13);
  gate(f, 0, 0.15, 0.48, 2.91, 2.63, 'umber');
  fanlight(f, 0, 2.78, 0.53, 1.46);
  for (const s of sides) for (let j = 0; j < 5; j++) {
    const u = s * (0.26 + j * 0.247);
    for (const y of [0.52, 1.83, 2.34]) box('bronze', u, y, 0.53, 0.068, 0.066, 0.064);
  }
  label('arzhang', -5.52, 1.27, 0.153, 3.03, 0.69);
  floor('lampPool', 0, 0.152, 1.43, 7.8, 5.35);
  // Street plate on the east return toward Daneshgah.
  const flank = edge(b, pt(-span / 2, -10.97), pt(-span / 2, -2.75));
  flank.face('bond', 0, 0.04, 0.026, flank.length, 8.77, 1.69);
  flank.label('daneshgah', 1.83, 2.75, 0.076, 3.27, 0.77);
  namepost(edge(b, [-242.9, 588.3], [-239.9, 587.36]), 'amordad', 0, 0);
}

function kamalzadeh(b) {
  for (const [a, t, id] of [
    [[-263, 626], [-251, 627], 'daneshgah'],
    [[-405, 611], [-393, 612], 'kamalzadeh'],
    [[-389, 613], [-377, 614]],
  ]) {
    const f = edge(b, a, t);
    f.box('stucco', 0, 0, 0.15, 12, 5.98, 0.38);
    f.solid(0, 0.3, 12, 0.71);
    f.floor('sidewalk', 0, 0.12, 2, 12.3, 4.1, 3.4);
    gate(f, -2.89, 0.14, 0.39, 4.61, 2.58, 'rail');
    f.face('shutter', 2.75, 0.16, 0.38, 4.97, 2.49);
    f.box('rail', 0, 2.65, 0.68, 12.01, 0.53, 1.18);
    if (id) f.label(id, 0, 2.59, 1.29, 3.38, 0.71);
    else f.face('faience', 0, 2.69, 1.29, 11.91, 0.45, 0.9);
    for (const u of [-4, 0, 4]) windowBay(f, u, 3.71, 0.39, 3.21, 1.71, 'brick');
    f.box('brick', 0, 5.85, 0.42, 12.14, 0.18, 1.04);
    planter(f, 0, 0.97, 1.65);
  }
  namepost(edge(b, [-409, 573.9], [-406, 573.41]), 'naderi', 0, 0);
}

export function build(root, b) {
  solids.length = 0;
  if (!mats.south4b) lettering();
  ratin(b);
  razTeb(b);
  keshvardoust(b);
  arzhang(b);
  kamalzadeh(b);
}
