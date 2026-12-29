// South of Enghelab, from 12 Farvardin to Abureyhan. The packed blocks
// remain in place; the elevations below are built out from their street edges.
import { beam, display } from '../architecture.js';
import { graphic, lambert, mats } from '../scenery.js';

export const cells = [
  {
    id: 'R130-C128',
    name: 'Khorsandi · Labafinejad',
    view: [-214.7, 308.7, -2.73, 0.135],
    walk: [[-232.6, 320.85], [-209.2, 320.85]],
    sites: [[-221, 323.7], [-186, 324.8], [-92, 319.85], [-199, 207]],
    notes: 'The Labafinejad walk passes Khorsandi’s law-book windows toward Daneshgah and the Rollet pastry café.',
  },
  {
    id: 'R130-C127',
    name: 'Pars Apartment Hotel · Ravanmehr',
    view: [-334, 188.85, 2.38, 0.215],
    walk: [[-341.5, 200.28], [-301.5, 199.16]],
    sites: [[-322, 204.2], [-274, 200.8], [-343, 324.8], [-444, 334.2]],
    notes: 'The Pars hotel portico and Kheilisabz face Ravanmehr, with Dariush Publications and Fard Javan farther south.',
  },
];

const solids = [];
export function blocked(x, z, drive = false) {
  if (x < -473 || x > 0 || z < 183 || z > 370) return false;
  const pad = drive ? 0.72 : 0.09;
  for (const [a, t, c, s, w, d] of solids) {
    const dx = x - a, dz = z - t;
    if (Math.abs(dx * c + dz * s) < w + pad && Math.abs(dz * c - dx * s) < d + pad) return true;
  }
  return false;
}

// One print sheet for all the enamel plates, fascia lettering, hotel blade
// and books. Cut out the individual covers again for the pavement displays.
const copy = {
  pars: ['هتل آپارتمان پارس', 'P A R S   A P A R T M E N T   H O T E L', '#60212a', '#ffe4a0'],
  khorsandi: ['انتشارات خرسندی', 'KHORSANDI  PUBLICATIONS', '#132e4a', '#ffe5a7'],
  green: ['انتشارات خیلی سبز', 'KHEILISABZ', '#bee530', '#123e2b'],
  dariush: ['انتشارات داریوش', 'DARIUSH  PUBLICATIONS', '#61262a', '#ffedcc'],
  rollet: ['کافه قنادی رولت', 'ROLLET   •   CAFÉ & PASTRY', '#82394b', '#ffeac5'],
  javan: ['رستوران فرد جوان', 'FARD JAVAN  RESTAURANT', '#085949', '#fff2ca'],
  shakila: ['ساختمان شکیلا', 'SHAKILA', '#31353e', '#e3d3a9'],
  chap: ['کافه چاپ', 'COFFECHAP', '#39291d', '#fff0d9'],
  pharmacy: ['داروخانه', 'PHARMACY', '#ebf7ee', '#006034'],
  fiorella: ['دفتر فیورلا', 'FIORELLA', '#fff0e2', '#693743'],
  ravanmehr: ['مهرداد روانمهر', 'Mehrdad Ravanmehr'],
  labafinejad: ['مرتضی لبافی نژاد', 'Morteza Labafinejad'],
  daneshgah: ['دانشگاه', 'Daneshgah'],
  razi: ['فخر رازی', 'Fakhr-e Razi'],
  farvardin: ['دوازدهم فروردین', '12 Farvardin'],
};
const tiles = [...Object.keys(copy), 'spines', 'covers', 'blade'];
const w = 768, h = 144, rows = tiles.length / 2;
function printSheet() {
  const map = graphic(2 * w, rows * h, (ctx) => {
    const colors = ['#7c2933', '#25576a', '#eadab6', '#894625', '#143e39', '#caa044', '#1d2b50'];
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const [i, id] of tiles.entries()) {
      ctx.save();
      ctx.translate((i % 2) * w, Math.floor(i / 2) * h);
      if (id === 'spines') {
        ctx.fillStyle = '#281812';
        ctx.fillRect(0, 0, w, h);
        for (let j = 0; j < 32; j++) {
          const x = j * 24, y = 8 + (j * 17) % 39;
          ctx.fillStyle = colors[(j * 5 + (j % 4)) % colors.length];
          ctx.fillRect(x, y, 22, h - y);
          ctx.fillStyle = j % 3 ? '#f5d385' : '#fff1db';
          for (const v of [y + 6, y + 10, h - 12]) ctx.fillRect(x + 2, v, 18, 2);
          for (let n = 0; n < 3; n++) ctx.fillRect(x + 4, y + 24 + n * 5, 14 - 2 * n, 2);
        }
      } else if (id === 'covers') {
        const titles = ['قانون مدنی', 'حقوق تجارت', 'حقوق جزا', 'قانون کار', 'آیین دادرسی', 'حقوق اساسی', 'حقوق ارث', 'قانون ثبت'];
        for (const [j, title] of titles.entries()) {
          const x = 96 * j;
          ctx.fillStyle = colors[j % colors.length];
          ctx.fillRect(x, 0, 96, h);
          ctx.fillStyle = ctx.strokeStyle = j === 2 || j === 5 ? '#40302a' : '#ffe5a7';
          ctx.lineWidth = 2;
          ctx.strokeRect(x + 7, 7, 82, 130);
          ctx.font = 'bold 19px Vazir';
          ctx.fillText(title, x + 48, 47, 74);
          ctx.font = '35px serif';
          ctx.fillText('⚖', x + 48, 92);
        }
      } else if (id === 'blade') {
        ctx.fillStyle = '#631d29';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ffe4a0';
        ctx.font = 'bold 128px Georgia, serif';
        for (let j = 0; j < 4; j++) ctx.fillText('PARS'[j], 96 + j * 192, 79);
      } else {
        const [fa, en, bg = '#194d89', ink = '#fff'] = copy[id];
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ctx.fillStyle = ink;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(11, 8, w - 22, h - 16, 11);
        ctx.stroke();
        ctx.direction = 'rtl';
        ctx.font = 'bold 72px Vazir';
        ctx.fillText(fa, w / 2, 48, 688);
        ctx.direction = 'ltr';
        ctx.font = 'bold 32px Inter, sans-serif';
        ctx.fillText(en, w / 2, 113, 685);
      }
      ctx.restore();
    }
  });
  return lambert(0xffffff, map, { emissiveMap: map, emissive: 0xb9a78f });
}

function print(b, id, a, t, y, height, index = 0, count = 1) {
  const i = tiles.indexOf(id);
  const u = (i % 2 + index / count) / 2 + 0.0015, right = u + 0.5 / count - 0.003;
  const v = 1 - (Math.floor(i / 2) + 1) / rows + 0.002, top = v + 1 / rows - 0.004;
  b.wall('swPrint', a, t, y, height);
  b.parts.swPrint.uv.splice(-8, 8, u, v, right, v, right, top, u, top);
}

// Left and right as seen from the street. Positive depth projects toward
// the viewer. Keep the same basis for the model, text and collision boxes.
function edge(b, x, z, a, t) {
  const length = Math.hypot(a - x, t - z), c = (a - x) / length, s = (t - z) / length;
  const pt = (u, v) => [(x + a) / 2 + u * c - v * s, (z + t) / 2 + u * s + v * c];
  const p = (u, y, v) => {
    const [X, Z] = pt(u, v);
    return [X, y, Z];
  };
  const solid = (u, v, width, depth) => solids.push([...pt(u, v), c, s, width / 2, depth / 2]);
  const face = (k, u, y, v, width, height, rep = 0) =>
    b.wall(k, pt(u - width / 2, v), pt(u + width / 2, v), y, height,
      rep ? width / rep : 1, rep ? height / rep : 1);
  const label = (id, u, y, v, width, height, i, n) =>
    print(b, id, pt(u - width / 2, v), pt(u + width / 2, v), y, height, i, n);
  const floor = (k, u, y, v, width, depth, rep = 0) => {
    const l = u - width / 2, r = l + width, back = v - depth / 2, front = back + depth;
    b.quad(k, p(l, y, front), p(r, y, front), p(r, y, back), p(l, y, back),
      rep ? width / rep : 1, rep ? depth / rep : 1);
  };
  const box = (k, u, y, v, width, height, depth) => {
    const l = u - width / 2, r = l + width, back = v - depth / 2, front = back + depth;
    beam(b, k, p(l, y + height / 2, v), p(r, y + height / 2, v), depth, height);
    for (const q of [l, r]) b.wall(k, pt(q, back), pt(q, front), y, height);
  };
  return { b, length, p, pt, solid, face, label, floor, box };
}

function planter({ b, pt, box, solid }, u, v, height = 2.45) {
  box('granite', u, 0.12, v, 0.85, 0.46, 0.85);
  box('bronze', u, 0.53, v, 0.91, 0.085, 0.91);
  box('bed', u, 0.6, v, 0.8, 0.04, 0.8);
  b.tree(...pt(u, v), height, 'cypress', 0.63);
  solid(u, v, 0.91, 0.91);
}

function doors({ box, face, solid }, u, v, frame) {
  face('glass', u, 0.18, v, 2.45, 2.75);
  for (const j of [-1, 0, 1]) box(frame, u + 1.2 * j, 0.14, v + 0.045, 0.075, 2.8, 0.105);
  for (const y of [0.23, 2.51]) box(frame, u, y, v + 0.055, 2.43, 0.074, 0.12);
  for (const s of [-1, 1]) {
    box('steel', u + 0.14 * s, 0.92, v + 0.15, 0.04, 0.72, 0.045);
    for (const y of [0.94, 1.59]) box('steel', u + 0.14 * s, y, v + 0.09, 0.042, 0.04, 0.14);
  }
  solid(u, v + 0.06, 2.5, 0.22);
}

function pars(b) {
  // The Ravanmehr building edge is oblique to the street by about 2.5°.
  const f = edge(b, -315, 204, -329, 205);
  const { p, pt, face, box, label, floor, solid } = f;
  floor('pavers', 0, 0.128, 2.52, 16, 5.32, 3.8);
  floor('porcelain', 0, 0.157, 2.2, 7.6, 4.65, 2.6);
  floor('cherry', 0, 0.175, 2.15, 2.8, 3.92);
  for (const s of [-1, 1]) floor('bronze', 1.3 * s, 0.18, 2.15, 0.046, 3.9);
  box('cladding', 0, 0, 0.13, 14.06, 21.15, 0.35);
  solid(0, 0.27, 14.08, 0.64);
  face('glass', 0, 0.19, 0.34, 13.41, 3.63);
  doors(f, 0, 0.39, 'bronze');
  for (const s of [-1, 1]) {
    for (const j of [2.4, 3.74, 5.18, 6.6]) box('bronze', j * s, 0.18, 0.41, 0.072, 3.45, 0.13);
    box('granite', 4.73 * s, 0, 0.49, 4.44, 0.49, 0.32);
    box('cladding', 6.8 * s, 0, 0.54, 0.45, 21.22, 0.78);
    box('bronze', 3.52 * s, 0.15, 3.47, 0.21, 3.04, 0.23);
    box('granite', 3.52 * s, 0.15, 3.47, 0.41, 0.59, 0.43);
    solid(3.52 * s, 3.47, 0.42, 0.44);
    planter(f, 4.51 * s, 2.93, 2.63);
  }
  box('bronze', 0, 3.06, 2.15, 8.44, 0.17, 3.84);
  box('canopy', 0, 3.23, 2.12, 8.2, 1.24, 3.72);
  box('bronze', 0, 4.46, 2.15, 8.5, 0.12, 3.9);
  label('pars', 0, 3.235, 4, 7.09, 1.22);
  for (const u of [-2.7, -1.35, 0, 1.35, 2.7]) box('goldLight', u, 3.037, 2.2, 0.077, 0.03, 2.77);
  floor('lampPool', 0, 0.19, 2.67, 9.3, 5);

  // Glass stair slot between two banks of shallow loggias. Each railing
  // returns to the jambs; the pale blinds sit behind the reflective panes.
  face('glass', 0, 4.14, 0.36, 3.2, 16.7);
  for (const u of [-1.6, 1.6]) box('stoneRose', u, 4.16, 0.86, 0.5, 17.26, 1.2);
  for (const u of [-0.86, 0, 0.86]) box('bronze', u, 4.19, 0.59, 0.11, 16.75, 0.51);
  for (let n = 0; n < 5; n++) {
    const y = 4.43 + n * 3.26;
    for (const dy of [0, 1.63]) box('steel', 0, y + dy, 0.42, 3.2, 0.08, 0.1);
    for (const s of [-1, 1]) {
      const u = 4.22 * s;
      face('glass', u, y + 0.18, 0.37, 4.34, 2.55);
      const blind = 0.32 + ((n * 3 + s + 2) % 4) * 0.29;
      face('shutter', u + 1.4 * s, y + 2.73 - blind, 0.395, 1.42, blind);
      for (const j of [-0.72, 0.72]) box('steel', u + j, y + 0.18, 0.45, 0.065, 2.55, 0.13);
      box('cladding', u, y, 1.02, 4.91, 0.19, 1.48);
      box('stoneRose', u, y + 0.19, 1.64, 4.89, 0.43, 0.22);
      for (const dy of [0.79, 1.14]) box('bronze', u, y + dy, 1.64, 4.85, 0.055, 0.076);
      for (let j = -3; j <= 3; j++) box('iron', u + j * 0.792, y + 0.6, 1.64, 0.04, 0.56, 0.04);
      for (const j of [-2.39, 2.39]) box('bronze', u + j, y + 1.14, 1.01, 0.06, 0.055, 1.29);
    }
  }
  box('cladding', 0, 20.86, 0.87, 14.51, 0.36, 2.26);
  box('bronze', 0, 21.2, 0.9, 14.6, 0.12, 2.3);
  // A projecting double-sided sign readable along the hotel block.
  for (const y of [5.02, 10.77]) beam(b, 'bronze', p(6.78, y, 0.85), p(6.78, y, 3.25), 0.12);
  box('cherry', 6.78, 4.82, 2.47, 0.28, 6.16, 1.54);
  for (const s of [-1, 1]) {
    const u = 6.78 + s * 0.15;
    for (let j = 0; j < 4; j++) {
      print(b, 'blade', pt(u, 2.47 + s * 0.72), pt(u, 2.47 - s * 0.72), 9.35 - j * 1.46, 1.46, j, 4);
    }
  }
}

function awning({ b, p, face }, u, v, width, color, stripes = 1) {
  for (let j = 0; j < stripes; j++) {
    const l = u - width / 2 + width * j / stripes, r = l + width / stripes;
    const cloth = j % 2 ? 'ivory' : color;
    b.quad(cloth, p(l, 2.68, v + 1.24), p(r, 2.68, v + 1.24), p(r, 3.05, v), p(l, 3.05, v));
    face(cloth, (l + r) / 2, 2.51, v + 1.24, r - l, 0.17);
  }
  for (const x of [u - width / 2, u + width / 2]) {
    beam(b, 'metal', p(x, 2.23, v), p(x, 2.67, v + 1.22), 0.048);
  }
}

function publisher(f, id, trim) {
  const { box, face, label, floor, solid } = f;
  const law = id === 'khorsandi';
  floor('pavers', 0, 0.124, 2.45, 14.5, 5, 3);
  solid(0, 0.385, 14, 0.82);
  box('umber', 0, 0, 0.12, 14, 3.42, 0.31);
  doors(f, 0, 0.38, 'bronze');
  for (const s of [-1, 1]) {
    const u = s * 4.05;
    box(trim, u, 0.09, 0.52, 5.32, 0.41, 0.61);
    for (let n = 0; n < 5; n++) {
      const y = 0.5 + n * 0.421;
      box('bronze', u, y, 0.54, 5.05, 0.052, 0.43);
      for (const j of [-1, 1]) {
        label(law && n === 2 ? 'covers' : 'spines', u + 1.258 * j, y + 0.053, 0.602, 2.48, 0.362);
      }
    }
    face('clear', u, 0.47, 0.762, 5.28, 2.34);
    for (const j of [1.4, 4.05, 6.7]) box(trim, j * s, 0, 0.54, j === 4.05 ? 0.08 : 0.28, 3.21, 0.55);
    box('goldLight', u, 2.68, 0.69, 4.9, 0.062, 0.09);
    awning(f, u, 0.75, 5.27, trim, law ? 1 : 13);
  }
  box(trim, 0, 3.02, 0.52, 14.04, 1.44, 1.08);
  label(id, 0, 3.06, 1.078, 8.28, 1.36);
  for (const y of [2.96, 4.46]) box('bronze', 0, y, 0.64, 14.18, 0.075, 1.25);
  // Open-book reliefs either side of the illuminated name.
  for (const u of [-5.47, 5.47]) {
    for (const s of [-1, 1]) {
      for (const dy of [0, 0.155]) {
        const v = dy ? 1.28 : 1.24;
        f.b.quad(dy ? 'ivory' : 'bronze', f.p(u, 3.23 + dy, v), f.p(u + s * 0.87, 3.42 + dy, v - 0.14),
          f.p(u + s * 0.87, 4.04 + dy, v - 0.14), f.p(u, 3.85 + dy, v));
      }
    }
  }
}

function khorsandi(b) {
  const f = edge(b, -214, 324, -228, 324);
  const { box, p, face, label, solid, floor } = f;
  publisher(f, 'khorsandi', 'cobalt');
  // Brick spandrels, radial fanlights and a continuous strip of glazed tile.
  face('bond', 0, 4.46, 0.21, 14, 13.81, 1.65);
  face('faience', 0, 7.61, 0.25, 14, 0.42, 0.84);
  for (const y of [7.53, 8.03, 11.31, 14.6, 18.19]) box('stucco', 0, y, 0.25, 14.11, 0.1, 0.62);
  for (const u of [-5.4, -2.7, 0, 2.7, 5.4]) {
    face('glass', u, 4.86, 0.26, 2, 1.4);
    const arc = (j, r, v) => p(u + r * Math.cos(j * Math.PI / 12), 6.26 + r * Math.sin(j * Math.PI / 12), v);
    for (let j = 0; j < 12; j++) {
      b.quad('stucco', arc(j, 1, 0.34), arc(j + 1, 1, 0.34), arc(j + 1, 1.15, 0.34), arc(j, 1.15, 0.34));
      if (j % 2 === 0) {
        b.quad('glass', p(u, 6.26, 0.26), arc(j, 1, 0.26), arc(j + 1, 1, 0.26), arc(j + 2, 1, 0.26));
      }
      if (j === 3 || j === 9) beam(b, 'bronze', p(u, 6.26, 0.3), arc(j, 1, 0.3), 0.036);
    }
    box('bronze', u, 6.23, 0.34, 2.08, 0.07, 0.12);
    box('bronze', u, 4.84, 0.34, 0.067, 2.42, 0.12);
    for (const s of [-1, 1]) box('stucco', u + s * 1.075, 4.81, 0.25, 0.15, 1.45, 0.19);
    box('cladding', u, 4.71, 0.35, 2.4, 0.15, 0.52);
    for (const y of [8.52, 11.81, 15.1]) {
      face('glass', u, y, 0.25, 1.87, 2.07);
      box('steel', u, y, 0.32, 0.052, 2.09, 0.09);
      box('steel', u, y + 1.63, 0.32, 1.89, 0.06, 0.09);
      box('cladding', u, y - 0.1, 0.34, 2.15, 0.1, 0.46);
    }
  }
  // Freestanding stepped book rack with face-out law titles.
  floor('shadow', 4.31, 0.159, 1.56, 4.4, 1.94);
  for (let j = 0; j < 2; j++) {
    const v = 1.76 - j * 0.31, y = 0.79 + j * 0.35;
    box('umber', 4.31, 0.14, v, 2.93, y - 0.14, 0.31);
    box('bronze', 4.31, y, v, 3.02, 0.052, 0.35);
    for (let i = 0; i < 8; i++) {
      const u = 3.085 + i * 0.35;
      box('ivory', u, y + 0.055, v, 0.27, 0.39, 0.074);
      label('covers', u, y + 0.055, v + 0.048, 0.27, 0.39, (i + 3 * j) % 8, 8);
    }
  }
  solid(4.31, 1.6, 3.02, 0.67);
  planter(f, -6.17, 1.68);
}

function bookRow(b) {
  khorsandi(b);
  // Kheilisabz is pinned on the road; use the six-metre infill immediately
  // to its south, with an oversize row of book spines on the attic storey.
  const f = edge(b, -267, 201, -281, 201);
  publisher(f, 'green', 'rail');
  for (let i = 0; i < 25; i++) {
    const u = -6.48 + i * 0.54, high = 1.23 + (i * 3 % 5) * 0.12;
    f.box(['rail', 'leaf', 'green', 'lemon'][i % 4], u, 4.54, 0.38, 0.51, high, 0.79);
    for (const y of [4.73, 4.41 + high]) f.face('ivory', u, y, 0.79, 0.39, 0.049);
  }
  const d = edge(b, -451, 335, -437, 333);
  publisher(d, 'dariush', 'cherry');
  d.floor('walk', 0, 0.113, 9.2, 15, 10.1, 3.6);
  for (const s of [-1, 1]) planter(d, s * 5.77, 3.65, 3.76);
}

function kitchens(b) {
  for (const [f, name, trim] of [
    [edge(b, -179, 325, -193, 325), 'rollet', 'cherry'],
    [edge(b, -338, 325, -348, 325), 'javan', 'rail'],
  ]) {
    const { box, pt, solid, floor, length, face, label } = f;
    const pastry = name === 'rollet', door = length / 2 - 1.8, span = length - 4.1;
    floor('pavers', 0, 0.122, 2.65, length + 1.2, 5.6, 3.5);
    box(trim, 0, 0.04, 0.1, length, 4.18, 0.27);
    solid(0, 0.32, length, 0.72);
    doors(f, door, 0.36, 'bronze');
    const bays = pastry ? 3 : 2;
    for (let i = 0; i < bays; i++) {
      const u = -1.5 + (i + 0.5 - bays / 2) * span / bays;
      if (pastry) {
        face('glass', u, 0.42, 0.31, span / bays, 2.5);
        for (let j = 0; j < 3; j++) {
          const y = 0.59 + j * 0.45;
          box('white', u, y, 0.48, 3.24, 0.048, 0.41);
          for (let k = -2; k <= 2; k++) {
            const x = u + k * 0.608;
            box((k + j) % 2 ? 'earth' : 'stoneRose', x, y + 0.052, 0.49, 0.43, 0.18, 0.31);
            box('ivory', x, y + 0.23, 0.49, 0.44, 0.04, 0.32);
            box('cherry', x, y + 0.27, 0.49, 0.087, 0.05, 0.09);
          }
        }
        face('clear', u, 0.48, 0.704, span / bays, 2.22);
      } else {
        display(b, pt(u - span / 4, 0.36), pt(u + span / 4, 0.36), 0.5, 2.3, i ? 14 : 5);
        face('faience', u, 0.12, 0.41, span / 2, 0.42, 0.84);
      }
      box('bronze', u - span / bays / 2, 0.16, 0.55, 0.09, 2.91, 0.39);
      box('goldLight', u, 2.54, 0.5, 1.83, 0.055, 0.07);
    }
    box(trim, 0, 2.96, 0.48, length, 1.26, 0.77);
    label(name, 0, 3.035, 0.885, 6.29, 1.12);
    awning(f, 0, 0.77, length - 0.48, trim, pastry ? 31 : 1);
    planter(f, -length / 2 + 0.64, 1.48);
  }
}

function daneshgah(b) {
  // Two one-storey shops against the east edge of the Sanjesh block.
  const f = edge(b, -209, 213, -210, 199);
  f.box('cladding', 0, 0, 5.4, 14, 3.97, 10.97);
  f.box('granite', 0, 3.91, 5.63, 14.15, 0.24, 11.46);
  f.solid(0, 5.63, 14, 11.28);
  f.floor('sidewalk', 0, 0.125, 12.65, 14.8, 3.96, 3.6);
  for (const u of [-3.5, 3.5]) {
    const cafe = u < 0;
    f.label(cafe ? 'chap' : 'pharmacy', u, 2.99, 10.94, 6.77, 0.91);
    doors(f, u + 2, 10.93, 'iron');
    if (cafe) {
      display(b, f.pt(u - 3.14, 10.93), f.pt(u + 0.68, 10.93), 0.26, 2.57, 14);
      awning(f, u, 11, 6.53, 'umber', 15);
      for (const [i, k] of ['azure', 'plum', 'lemon', 'iron'].entries())
        f.box(k, u - 2.42 + i * 0.28, 3.19, 11, 0.22, 0.5, 0.1);
    } else {
      f.face('glass', u - 1.24, 0.26, 10.93, 3.8, 2.57);
      for (const s of [-1, 0, 1]) f.box('steel', u - 1.24 + 1.85 * s, 0.24, 11, 0.074, 2.58, 0.11);
      f.box('green', u - 1.24, 1.06, 11.14, 0.38, 1.14, 0.2);
      for (const s of [-1, 1]) f.box('green', u - 1.24 + 0.38 * s, 1.44, 11.14, 0.38, 0.38, 0.2);
    }
  }
}

function shakila(b) {
  // Mapped 13 m office block by Nosaz, rather than a synthetic square.
  const f = edge(b, -87, 320, -97, 320);
  f.box('cladding', 0, 0, 0.1, 10, 13.15, 0.28);
  f.solid(0, 0.24, 10, 0.52);
  f.face('glass', 0, 0.16, 0.29, 9.51, 12.53);
  for (let u = -4; u <= 4; u++) f.box('steel', u, 3.84, 0.39, 0.082, 9, 0.18);
  for (const y of [2.91, 6.26, 9.31, 12.42]) f.box('panel', 0, y, 0.39, 10.12, 0.84, 0.5);
  doors(f, 1.72, 0.33, 'iron');
  f.label('shakila', 0, 2.91, 0.66, 4.74, 0.84);
  f.label('fiorella', -2.13, 1.62, 0.36, 2.68, 0.63);
}

// Trim both ends of each run at the crossing streets. The transverse
// drains sit in the furnishing strip, outside the tactile walking line.
function pavement(f, half, side, width, tactile) {
  const { floor, face, length } = f;
  const n = Math.ceil(length / 1.64), span = length / n;
  const curb = side * (half + 0.06);
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) * span - length / 2;
    const k = i % 2 ? 'curbo' : 'curb';
    floor(k, u, 0.185, curb, span, 0.22);
    face(k, u, 0.017, curb - side * 0.11, span, 0.168);
    if (i % 2 === 0) {
      const l = Math.min(2, n - i) * span, m = u + (l - span) / 2;
      floor('sidewalk', m, 0.145, side * (half + width / 2), l, width, 3.3);
      if (tactile) floor('tactile', m, 0.155, side * (half + 2.12), l, 0.35, 0.35);
    }
    if (tactile && i % 13 === 1) {
      const d = side * (half + 0.43);
      floor('sump', u, 0.153, d, 0.96, 0.49);
      for (let j = -4; j <= 4; j++) floor('metal', u + 0.1 * j, 0.161, d, 0.034, 0.51);
    }
  }
}

function streets(b) {
  // Ravanmehr and Labafinejad, split for Safa, Fakhr-e Razi, Mitra,
  // Daneshgah, Nosaz and the short lanes on the south side.
  for (const [x, z, a, t, half, left, right] of [
    [-470, 197.7, -432.6, 196.2, 3.5, 2.7, 2.7],
    [-423, 196, -364, 195.08, 3.5, 2.7, 2.7],
    [-354, 194.86, -256, 192.11, 3.5, 3.22, 3.22],
    [-248, 191.88, -192, 190.15, 3.5, 0, 2.87],
    [-182, 189.86, -123, 188.15, 3.5, 0, 2.87],
    [-113, 187.84, -2, 185.13, 3.5, 0, 2.87],
    [-457, 316.94, -368, 316.05, 4.5, 2.86, 2.86],
    [-358, 315.92, -308, 315.04, 4.5, 3.04, 3.04],
    [-304, 315, -283, 315, 4.5, 3.04, 3.04],
    [-275, 314.91, -238, 314.05, 4.5, 3.04, 3.04],
    [-234, 314, -205.7, 314, 4.5, 3.42, 3.42],
    [-195.5, 313.92, -89, 312.07, 4.5, 3.25, 3.25],
    [-81, 311.95, -16, 311.08, 4.5, 2.95, 1.83],
    [-187.4, 199, -192.2, 242, 4.5, 3, 3],
    [-194.8, 263, -196.62, 280, 4.5, 2.77, 2.77],
    [-197.4, 288, -199.2, 306, 4.5, 2.77, 2.77],
    [-201.6, 323, -203.4, 342, 4.5, 2.79, 2.79],
    [-359.2, 202, -359.82, 231, 4.5, 2.67, 2.67],
    [-362.25, 276, -363, 308, 4.5, 2.75, 2.75],
    [-462.1, 324, -458, 351, 4.5, 0, 2.5],
  ]) {
    const f = edge(b, x, z, a, t);
    if (left) pavement(f, half, -1, left, left >= 3);
    if (right) pavement(f, half, 1, right, right >= 3);
  }
  for (const [x, z] of [[-352.2, 194.8], [-210.2, 314], [-353.6, 315.8], [-189.4, 313.8]]) {
    const n = z < 200 ? 7 : 9;
    for (let j = 0; j < n; j++) b.floor('wear', x, z + j - (n - 1) / 2, 3.35, 0.5, 0.066, 1.2);
  }
  for (const [x, z, name, vertical] of [
    [-350, 199.08, 'ravanmehr'], [-255.67, 196.72, 'ravanmehr'],
    [-206.96, 319.47, 'labafinejad'], [-355.86, 321.51, 'labafinejad'],
    [-194.96, 324.22, 'daneshgah', true], [-368.36, 303.88, 'razi', true],
    [-456.21, 328.51, 'farvardin', true],
  ]) {
    const f = vertical ? edge(b, x, z + 1.24, x, z - 1.24) : edge(b, x + 1.24, z, x - 1.24, z);
    f.box('iron', 0, 0, 0, 0.085, 3.13, 0.081);
    f.box('enamelBlue', 0, 2.5, 0, 2.58, 0.65, 0.092);
    for (const s of [-1, 1]) f.label(name, 0, 2.51, s * 0.058, 2.53 * s, 0.63);
    f.solid(0, 0, 0.13, 0.13);
  }
  for (const [x, z, height] of [
    [-416, 200.65, 7.6], [-341, 190.07, 6.93], [-335, 198.81, 8.6],
    [-312.7, 198.14, 7.51], [-299.7, 189.02, 6.7], [-285.3, 197.39, 8.42],
    [-264.5, 196.76, 6.19], [-225, 195.5, 6.91], [-167.3, 194.05, 7.34],
    [-431, 322.06, 7.4], [-410, 311.14, 7.91], [-378, 321.5, 7.11],
    [-350.4, 321.43, 7.3], [-333.1, 320.92, 6.63], [-302.8, 309.6, 8.1],
    [-260, 319.99, 7.52], [-230.6, 319.28, 7.92], [-212.94, 319.36, 6.23],
    [-177.1, 319.01, 7.34], [-144.8, 307.42, 7.1], [-115.13, 318.07, 7.13],
    [-74.04, 306.4, 6.7], [-26, 317.04, 6.32],
  ]) {
    b.floor('bed', x, z, 1.15, 1.12, 0.158);
    b.tree(x, z, height, 'plane', 0.166);
    solids.push([x, z, 1, 0, 0.2, 0.2]);
  }
  // Ravanmehr has no lamp posts in the base packet. The bent arms project
  // over the carriageway, leaving the full pedestrian line behind them.
  for (const [x, z] of [[-347, 199.08], [-306.4, 197.92], [-268.3, 196.86]]) {
    b.box('rail', x, 0, z, 0.23, 0.97, 0.23);
    b.box('metal', x, 0.94, z, 0.098, 4.74, 0.098);
    beam(b, 'metal', [x, 5.61, z], [x, 6.12, z - 1.68], 0.11);
    beam(b, 'metal', [x, 5.1, z], [x, 5.93, z - 1.06], 0.052);
    b.box('metal', x, 6.03, z - 1.86, 0.41, 0.13, 0.93);
    b.box('light', x, 6, z - 1.86, 0.32, 0.045, 0.8);
    b.floor('lampPool', x, z - 1.86, 11, 11, 0.176);
    solids.push([x, z, 1, 0, 0.12, 0.12]);
  }
  for (const [x, z] of [[-332.8, 198.78], [-287.4, 197.54], [-227.9, 319.29]]) {
    for (const s of [-1, 1]) {
      b.box('rail', x + 0.79 * s, 0.14, z, 0.096, 0.44, 0.51);
      b.box('rail', x + 0.79 * s, 0.53, z - 0.25, 0.07, 0.62, 0.073);
    }
    for (let j = 0; j < 3; j++) {
      b.box('earth', x, 0.58, z + 0.147 * j - 0.137, 2.17, 0.062, 0.129);
      b.box('earth', x, 0.75 + 0.14 * j, z - 0.19, 2.17, 0.12, 0.048);
    }
    solids.push([x, z, 1, 0, 1.09, 0.29]);
  }
}

export function build(root, b) {
  solids.length = 0;
  mats.swPrint ??= printSheet();
  pars(b);
  bookRow(b);
  kitchens(b);
  daneshgah(b);
  shakila(b);
  streets(b);
}
