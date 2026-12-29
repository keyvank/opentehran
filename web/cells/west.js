// South side of Enghelab and the publishers along Vahid Nazari.
import { beam, display } from '../architecture.js';
import { graphic, lambert, mats } from '../scenery.js';
import { lamp, sign } from '../tarasht.js';

export const cells = [
  {
    id: 'R129-C127',
    name: 'Panj Khat · Vahid Nazari',
    view: [-296.8, 90.25, .305, .17],
    walk: [[-313, 79.05], [-296, 78.72], [-274, 78.16]],
    sites: [[-314, 64], [-290, 75], [-284, 77], [-395, 86], [-346, 98], [-364, 109]],
    notes: 'Follow the music books and the Osloob studio windows west along Nazari to the school and the Food and Drug Administration on Fakhr Razi.',
  },
  {
    id: 'R128-C127',
    name: 'Bidgol Bookstore · Every Cafe',
    view: [-396.5, -111.65, 2.862, .185],
    walk: [[-410, -97.8], [-386, -98.96], [-376, -99.12]],
    sites: [[-455, -90], [-441, -91], [-423, -94], [-404, -91], [-383, -85], [-374, -87], [-371, -82], [-330, -93], [-257, -95]],
    notes: 'Walk the south pavement of Enghelab past Bidgol’s book tables, Every Cafe’s striped terrace and the Kharazmi and Amir Kabir shopfronts.',
  },
];

const sides = [-1, 1];
const solids = [];
export function blocked(x, z, drive) {
  if (x < -473 || x > -235 || z < -111 || z > 186) return false;
  const pad = drive ? .78 : .1;
  for (const [a, t, c, s, w, d] of solids) {
    const dx = x - a, dz = z - t;
    if (Math.abs(dx * c + dz * s) < w + pad && Math.abs(dz * c - dx * s) < d + pad) return true;
  }
  return false;
}

// One print sheet for all the local lettering, spine patterns, books and mural.
const shops = {
  chatr: ['انتشارات چتر', 'CHATR BOOK STORE', '#173a59'],
  ehsan: ['انتشارات اندیشه‌احسان', 'ANDISHEH EHSAN', '#7b2822'],
  parham: ['فروشگاه پرهام', 'PARHAM', '#285559'],
  bidgol: ['کتابفروشی بیدگل', 'BIDGOL BOOKSTORE', '#91342c'],
  every: ['کافه همه', 'E V E R Y   C A F E', '#103d35'],
  kharazmi: ['انتشارات خوارزمی', 'KHARAZMI PUBLISHING CO.', '#124766'],
  amir: ['انتشارات امیرکبیر', 'AMIR KABIR', '#64342a'],
  andisheh: ['کتاب اندیشه', 'ANDISHEH', '#273944'],
  asa: ['آسا بوک', 'ASABOOK', '#5a2945'],
  bank: ['بانک کتاب', 'BANK KETAB', '#294e48'],
  fda: ['سازمان غذا و دارو', 'IRAN FOOD AND DRUG ADMINISTRATION', '#105579'],
  ferdowsi: ['دبیرستان پسرانه فردوسی', 'FERDOWSI', '#124877'],
  osloob: ['آموزشگاه هنرهای تجسمی اسلوب', 'OSLOOB  /  VISUAL ARTS', '#283747'],
  nasl: ['انتشارات نسل روشن', 'NASL ROSHAN', '#a13e25'],
  panj: ['انتشارات پنج خط', 'PANJ KHAT   •   MUSIC BOOKS', '#18334e'],
  music: ['ناشر تخصصی کتب موسیقی', 'پنج خط', '#713925'],
};
const crops = {};
function printSheet() {
  const map = graphic(2048, 1024, (c) => {
    function tile(id, x, y, w, h, draw) {
      crops[id] = [(x + 1) / 2048, 1 - (y + h - 1) / 1024, (x + w - 1) / 2048, 1 - (y + 1) / 1024];
      c.save();
      c.translate(x, y);
      c.beginPath(); c.rect(0, 0, w, h); c.clip();
      draw();
      c.restore();
    }
    const rect = (color, ...p) => { c.fillStyle = color; c.fillRect(...p); };
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    Object.entries(shops).forEach(([id, [fa, en, bg]], i) => {
      tile(id, i % 4 * 512, Math.floor(i / 4) * 128, 512, 128, () => {
        rect(bg, 0, 0, 512, 128);
        c.strokeStyle = '#e5c597'; c.lineWidth = 2;
        c.strokeRect(7, 7, 498, 114);
        c.direction = 'rtl'; c.fillStyle = '#fff6db';
        c.font = 'bold 62px Vazir'; c.fillText(fa, 256, 46, 462);
        c.direction = 'ltr'; c.fillStyle = '#ffdb99';
        c.font = 'bold 29px Inter, Vazir'; c.fillText(en, 256, 97, 456);
      });
    });
    const inks = ['#d25439', '#e3b03c', '#365466', '#ebdbc5', '#277c7a', '#7b3246', '#ece7d9', '#1d3039'];
    for (let k = 0; k < 2; k++) tile('shelf' + k, k * 512, 512, 512, 512, () => {
      rect('#261c1b', 0, 0, 512, 512);
      for (let j = 0; j < 6; j++) {
        const bottom = (j + 1) * 512 / 6;
        for (let x = 1; x < 512;) {
          const n = Math.abs(Math.floor(Math.sin(x * 13 + j * 27 + k) * 7919));
          const w = 5 + n % 11, h = 47 + n % 31;
          rect(inks[n % 8], x, bottom - h, w - .8, h);
          rect('#ffffff44', x, bottom - h, 1.5, h);
          rect('#271b1e91', x, bottom - 9, w, 2);
          for (let q = 0; q <= n % 5; q++) rect('#2b1923ad', x + 1, bottom - h + 8 + q * 4, w - 3, 2);
          x += w;
        }
        rect('#7e4f37', 0, bottom - 4, 512, 4);
      }
    });
    // Layered Alborz ridges above the studio, also printed on the dust jackets.
    function mountains(i) {
      rect(inks[i], 0, 0, 512, 512);
      c.fillStyle = '#ffce80'; c.beginPath(); c.arc(328, 175, 91, 0, Math.PI * 2); c.fill();
      for (let j = 0; j < 4; j++) {
        c.fillStyle = ['#f5e1be', '#b8613c', '#285069', '#172736'][j];
        c.beginPath(); c.moveTo(0, 512);
        for (let a = 0; a <= 12; a++) c.lineTo(a * 43, 210 + j * 74 + 66 * Math.cos(a * 1.32 + j + i));
        c.lineTo(512, 512); c.fill();
      }
    }
    tile('mural', 1024, 512, 512, 512, () => mountains(4));
    ['حافظ', 'سعدی', 'غزل', 'تهران', 'تار', 'پیانو', 'عود', 'ردیف'].forEach((title, i) => {
      tile('book' + i, 1536 + i % 4 * 128, 512 + Math.floor(i / 4) * 256, 128, 256, () => {
        rect(inks[i], 0, 0, 128, 256);
        c.save(); c.translate(0, 72); c.scale(.25, .35); mountains(i); c.restore();
        c.fillStyle = i === 3 || i === 6 ? '#172736' : '#fff3d4';
        c.font = 'bold 41px Vazir'; c.fillText(title, 64, 43, 108);
        if (i >= 4) {
          for (let k = 0; k < 5; k++) rect('#faf0cb', 12, 144 + k * 9, 104, 2);
          c.fillStyle = '#fff5ce'; c.font = '79px serif'; c.fillText('♫', 68, 139);
        }
      });
    });
  });
  mats.westPrint = lambert(0xffffff, map, { emissiveMap: map, emissive: 0x918579 });
}

// Pick a scene.pack edge in viewer's left-to-right order. Local u follows
// that edge, v projects out to the street; all vertices enter the world batch.
function edge(b, [x, z], [a, t]) {
  const length = Math.hypot(a - x, t - z), c = (a - x) / length, s = (t - z) / length;
  const pt = (u, v) => [(x + a) / 2 + c * u - s * v, (z + t) / 2 + s * u + c * v];
  const p = (u, y, v) => { const [i, j] = pt(u, v); return [i, y, j]; };
  const solid = (u, v, w, d) => solids.push([...pt(u, v), c, s, w / 2, d / 2]);
  function face(key, u, y, v, w, h, repeat = 0) {
    b.wall(key, pt(u - w / 2, v), pt(u + w / 2, v), y, h, repeat ? w / repeat : 1, repeat ? h / repeat : 1);
  }
  function box(key, u, y, v, w, h, d) {
    const l = u - w / 2, r = u + w / 2, f = v + d / 2, back = v - d / 2;
    const corners = [pt(l, back), pt(l, f), pt(r, f), pt(r, back)];
    for (let i = 0; i < 4; i++) b.wall(key, corners[i], corners[(i + 1) % 4], y, h);
    for (const j of y > 2 ? [y, y + h] : [y + h])
      b.quad(key, p(l, j, f), p(r, j, f), p(r, j, back), p(l, j, back));
  }
  function print(id, u, y, v, w, h) {
    face('westPrint', u, y, v, w, h);
    const [l, bottom, r, top] = crops[id];
    b.parts.westPrint.uv.splice(-8, 8, l, bottom, r, bottom, r, top, l, top);
  }
  return { b, length, pt, p, solid, face, box, print };
}

function awning({ b, p, face }, u, w, color, depth) {
  const n = 2 * Math.round(w / .94) + 1;
  for (let i = 0; i < n; i++) {
    const l = u - w / 2 + i * w / n, r = l + w / n, key = i % 2 ? 'ivory' : color;
    b.quad(key, p(l, 2.74, depth), p(r, 2.74, depth), p(r, 3.09, .23), p(l, 3.09, .23));
    face(key, (l + r) / 2, 2.52, depth, w / n, .22);
  }
  for (const s of sides) {
    const x = u + s * (w / 2 - .09);
    beam(b, 'metal', p(x, 2.2, .28), p(x, 2.73, depth), .042);
  }
}

function bookshop(g, id, u, w, frame, shade) {
  const { face, box, print, solid } = g;
  box(frame, u, .04, .09, w, 4.12, .23);
  solid(u, .19, w, .46);
  const pane = (w - 2) / 2;
  for (const s of sides) {
    const x = u + s * (.86 + pane / 2);
    const count = Math.ceil(pane / 3.35);
    for (let i = 0; i < count; i++) {
      const m = x + ((i + .5) / count - .5) * pane;
      print('shelf' + ((i + (s > 0 ? 1 : 0)) % 2), m, .41, .223, pane / count, 2.3);
      box(frame, m - pane / count / 2, .29, .306, .07, 2.59, .22);
    }
    for (let i = 0; i < 6; i++) face('bronze', x, .41 + i * 2.3 / 6, .243, pane, .028);
    face('clear', x, .4, .345, pane, 2.32);
    box('stoneRose', x, .29, .31, pane, .1, .27);
    box('goldLight', x, 2.76, .33, pane - .21, .046, .1);
    box('bronze', u + s * .78, .19, .32, .09, 2.57, .16);
    box('steel', u + s * .1, 1.03, .34, .033, .52, .084);
  }
  face('glass', u, .18, .24, 1.49, 2.57);
  box('bronze', u, .2, .27, .046, 2.54, .063);
  box('cladding', u, .095, .42, 1.94, .137, .62);
  box(frame, u, 2.89, .29, w - .06, 1.25, .42);
  print(id, u, 3.1, .514, Math.min(7.7, w - .24), .98);
  if (shade) awning(g, u, w - .31, shade, 1.29);
}

// Three deep tiers of face-out books on a pavement rack.
function bookRack({ b, box, p, print, solid }, u, music = false) {
  solid(u, .92, 1.64, .89);
  for (const s of sides) {
    const x = u + .69 * s;
    box('iron', x, .135, .94, .088, .28, .76);
    beam(b, 'iron', p(x, .35, 1.14), p(x, 1.36, .51), .061, .12);
  }
  for (let i = 0; i < 3; i++) {
    const y = .4 + i * .33, v = 1.25 - .215 * i;
    box('umber', u, y, v, 1.62, .065, .29);
    for (let k = 0; k < 6; k++) {
      const x = u + (k - 2.5) * .254;
      box('ivory', x, y + .064, v, .228, .318, .103);
      print('book' + ((music ? 4 : 0) + (k + i * 3) % 4), x, y + .064, v + .06, .23, .32);
    }
  }
}

function upper({ face, box }, u, w, y, n, trim) {
  for (let i = 0; i < n; i++) {
    const a = u + ((i + .5) / n - .5) * w, span = w / n - .43;
    face('glass', a, y, .115, span, 1.96);
    for (const s of sides) {
      box(trim, a + s * (span / 2 + .05), y - .12, .18, .133, 2.2, .31);
      face('steel', a + s * span / 6, y, .14, .052, 1.96);
    }
    face('steel', a, y + 1.51, .15, span, .061);
    box(trim, a, y - .18, .27, span + .32, .185, .54);
    if (i % 3 === 1) for (let j = 0; j < 5; j++) face('stoneRose', a, y + 1.26 + j * .143, .17, span, .1);
  }
}

function terrace(g) {
  const { b, p, pt, box, face, print, solid } = g;
  box('rail', 0, .04, .08, 11.96, 4.55, .28);
  solid(0, .21, 12, .54);
  face('glass', 0, .24, .24, 1.74, 2.62);
  for (const s of sides) {
    const m = 3.31 * s;
    display(b, pt(m - 2.27, .24), pt(m + 2.27, .24), .57, 2.22, 5);
    face('clear', m, .57, .364, 4.54, 2.2);
    box('bronze', m, .48, .42, 4.73, .1, .42);
    for (let j = 0; j < 4; j++) box('umber', m + (j - 1.5) * 1.52, .42, .355, .106, 2.43, .21);
    box('bronze', s * .18, .94, .35, .05, .69, .1);
    awning(g, m, 4.97, 'rail', 2.04);
    // Raised brass cups flanking the café lettering.
    const a = 4.56 * s;
    b.quad('goldLight', p(a - .24, 3.66, .26), p(a + .24, 3.66, .26),
      p(a + .36, 4.03, .26), p(a - .36, 4.03, .26));
    box('bronze', a, 3.57, .28, .89, .055, .11);
    for (const y of [3.76, 3.94]) face('goldLight', a + .38, y, .263, .17, .044);
    face('goldLight', a + .46, 3.76, .263, .044, .22);
    for (const d of [-1, 1]) {
      const x = m + d * 1.12;
      box('iron', x, 2.52, .87, .028, .48, .028);
      box('bronze', x, 2.43, .87, .26, .12, .26);
      box('goldLight', x, 2.37, .87, .14, .06, .14);
      box('iron', x, .16, 1.17, .086, .69, .086);
      box('earth', x, .85, 1.17, .7, .07, .64);
      box('ivory', x + .13, .92, 1.12, .106, .12, .106);
      box('ivory', x + .05, .95, 1.12, .074, .059, .054);
      for (const q of sides) {
        const seat = x + q * .61;
        for (const r of sides) box('iron', seat, .155, 1.17 + r * .17, .29, .42, .036);
        box('bronze', seat, .575, 1.17, .44, .075, .45);
        box('rail', seat + q * .21, .65, 1.17, .049, .46, .45);
      }
      solid(x, 1.16, 1.69, .68);
    }
    box('brick', m, .15, 1.8, 3.83, .36, .34);
    solid(m, 1.8, 3.83, .34);
    for (let j = -2; j <= 2; j++) b.tree(...pt(m + j * .71, 1.81), .75, 'hedge', .51);
  }
  box('bronze', 0, 3.14, .34, 11.99, .064, .52);
  print('every', 0, 3.25, .247, 6.6, 1.28);
  box('ivory', 0, 4.56, .31, 12.06, .19, .71);
  // The café shares its narrow, tall block with offices.
  face('porcelain', 0, 4.74, .05, 12, 14.28, 3);
  for (let j = 0; j < 4; j++) upper(g, 0, 11.65, 5.39 + 3.52 * j, 4, 'cladding');
  for (const u of [-5.91, -2.91, 2.91, 5.91]) box('rail', u, 4.74, .325, .166, 14.32, .58);
  box('cladding', 0, 19, .08, 12.22, .21, 1.27);
}

function enghelab(b) {
  // Quantised north edges of the mapped (kind 16) lots, west to east.
  const chatr = edge(b, [-448, -93], [-468, -92]);
  bookshop(chatr, 'chatr', -2.38, 13.95, 'slate', 'enamelBlue');
  bookshop(edge(b, [-429, -94], [-448, -94]), 'ehsan', 2.6, 11.26, 'earth');
  bookshop(edge(b, [-409, -95], [-429, -94]), 'parham', 4.05, 9.36, 'rail');
  const bidgol = edge(b, [-388, -96], [-409, -95]);
  bidgol.face('bond', 0, .05, .036, 21, 9.96, 2.25);
  bookshop(bidgol, 'bidgol', 1.75, 17.18, 'umber');
  for (const u of [-2.4, 6.2]) bookRack(bidgol, u);
  for (const y of [4.67, 7.59]) upper(bidgol, 0, 20.48, y, 6, 'stucco');
  bidgol.box('canopy', 1.75, 2.78, .83, 17.42, .2, 1.76);
  bidgol.box('ivory', 1.75, 2.8, 1.72, 17.43, .062, .05);
  for (const u of [-5, -2.1, .8, 3.7, 6.6, 9.5]) bidgol.box('light', u, 2.74, 1.2, 1.21, .05, .09);
  bidgol.face('faience', -8.13, .18, .06, 3.94, 9.78, 1.93);
  bidgol.face('glass', -8.13, .2, .095, 2.31, 3.02);
  bidgol.box('cladding', 0, 9.98, 0, 21.22, .17, 1.32);
  terrace(edge(b, [-376, -96], [-388, -96]));
  const kharazmi = edge(b, [-361, -96], [-376, -96]);
  kharazmi.face('stucco', 0, .05, .035, 15, 9.95, 4);
  for (const y of [4.73, 7.61]) upper(kharazmi, 0, 14.7, y, 5, 'bronze');
  bookshop(kharazmi, 'kharazmi', 3.8, 7.34, 'slate', 'enamelBlue');
  bookshop(kharazmi, 'amir', -3.69, 7.55, 'brick');
  bookshop(edge(b, [-327, -98], [-336, -97]), 'andisheh', 0, 8.86, 'slate');
  bookshop(edge(b, [-250, -98], [-264, -97]), 'asa', .56, 10.55, 'plum', 'plum');
}

function panjKhat(g) {
  const { b, p, box, print, face } = g;
  const u = 4.12, w = 10.68;
  box('cladding', u, .02, -6.79, w, 9.18, 13.58);
  bookshop(g, 'panj', u, w, 'slate');
  bookRack(g, 7.59, true);
  print('music', 1.01, .63, .368, 2.92, .63);
  // Four octaves in relief along the underside of the marquee.
  box('iron', u, 2.67, .92, w, .29, 1.93);
  const key = (w - .22) / 28;
  for (let i = 0; i < 28; i++) {
    const a = u + (i - 13.5) * key;
    box('ivory', a, 2.623, 1.22, key - .024, .297, 1.42);
    if (![2, 6].includes(i % 7)) box('iron', a + key / 2, 2.566, 1.58, .195, .191, .79);
  }
  upper(g, u, w - .57, 4.72, 4, 'bronze');
  // Panj Khat means "five lines". A sheet-metal stave spans the parapet.
  box('teal', u, 6.99, .14, w, 2.04, .4);
  for (let i = 0; i < 5; i++) face('ivory', u, 7.55 + i * .193, .365, w - .4, .041);
  for (const [i, line] of [1, 3, 5, 6, 8, 5, 2, 3, 4].entries()) {
    const x = u - 4.31 + i * 1.07, y = 7.48 + line * .0965;
    const note = (a) => p(x + .236 * Math.cos(a), y + .14 * Math.sin(a) + .065 * Math.cos(a), .402);
    for (let j = 0; j < 6; j++) {
      const a = j * Math.PI / 6, t = a + Math.PI / 6;
      b.quad('goldLight', note(-a), note(-t), note(t), note(a));
    }
    box('goldLight', x + .21, y + .053, .395, .05, .636, .055);
  }
  box('ivory', u, 9.04, .05, w + .13, .22, 1.09);
  for (const x of [-.95, 9.17]) box('bronze', x, 4.01, .24, .24, 2.99, .5);
}

function nazari(b) {
  // Both publisher pins fall between two synthetic frontage lots. Build
  // back to the mapped rear property line at z=62, leaving Qadiri open.
  const pair = edge(b, [-300.95, 76.65], [-282, 76.1]);
  pair.solid(0, -6.79, pair.length, 13.58);
  pair.box('stucco', -5.34, .02, -6.79, 8.24, 10.71, 13.58);
  pair.face('bond', -5.34, .11, .047, 8.24, 10.59, 2.28);
  bookshop(pair, 'nasl', -5.34, 8.21, 'earth', 'canopy');
  bookRack(pair, -7.89);
  for (const y of [4.88, 8.02]) upper(pair, -5.34, 7.67, y, 3, 'cladding');
  pair.box('stucco', -5.34, 10.58, .08, 8.34, .25, 1.14);
  for (const x of [-7.86, -2.83]) {
    pair.box('brick', x, 4.89, .41, 1.74, .28, .354);
    for (const i of [-1, 0, 1]) b.tree(...pair.pt(x + i * .54, .4), .61, 'hedge', 5.19);
  }
  panjKhat(pair);

  const art = edge(b, [-315, 74], [-301, 74]);
  art.face('porcelain', 0, .06, .084, 14, 11.96, 3.5);
  art.print('mural', 3.48, .29, .166, 6.82, 6.74);
  art.box('slate', -3.48, .08, .177, 6.86, 4.02, .38);
  art.face('glass', -3.48, .27, .38, 6.62, 2.5);
  for (let i = 0; i < 6; i++) art.box('steel', -6.71 + i * 1.29, .23, .42, .07, 2.57, .146);
  art.print('osloob', -3.48, 2.89, .393, 6.6, 1.1);
  art.solid(-3.48, .24, 6.86, .51);
  upper(art, -3.48, 6.83, 4.74, 2, 'cladding');
  upper(art, 0, 13.87, 8.62, 5, 'cladding');
  for (let i = 0; i < 6; i++) art.box(['cherry', 'orange', 'bronze', 'teal', 'slate', 'azure'][i],
    -6.82 + .44 * i, 4.11, .51, .16, 7.95, .88);

  bookshop(edge(b, [-394, 77], [-380, 77]), 'bank', -2.36, 9.17, 'rail', 'teal');
  const fda = edge(b, [-364, 128], [-364, 91]);
  fda.face('porcelain', 0, .08, .172, 12.77, 15.92, 3.26);
  for (let i = 0; i < 4; i++) fda.face('glass', 0, 4.9 + 2.89 * i, .195, 11.7, 2.03);
  for (const u of [-6.1, -3.88, -1.32, 1.32, 3.88, 6.1])
    fda.box('cladding', u, 4.36, .34, .32, 11.66, .64);
  fda.face('glass', 0, .37, .22, 9.63, 3.11);
  fda.box('teal', 0, 3.42, 1.03, 12.32, 1.04, 2.15);
  fda.print('fda', 0, 3.45, 2.124, 9.05, .96);
  for (let i = -3; i <= 3; i++) fda.box('steel', i * 1.53, .36, .27, .104, 3.12, .13);
  for (const s of sides) {
    fda.box('cladding', s * 5.31, .12, 1.53, .47, 3.3, .46);
    fda.solid(s * 5.31, 1.53, .47, .46);
    fda.box('light', s * 2.4, 3.38, 1.51, 2.24, .055, .11);
  }
  for (let i = 0; i < 3; i++) fda.box('cladding', 0, .083, .52 + .42 * i, 9.91, .369 - .122 * i, .43);
  fda.solid(0, .14, 12.79, .37);
  const school = edge(b, [-344, 96], [-344, 106]);
  school.box('brick', 0, .04, .13, 9.96, 3.72, .44);
  school.face('faience', 0, .18, .37, 9.81, 3.53, 1.62);
  school.box('teal', 0, .18, .42, 5.67, 2.52, .21);
  for (let i = -8; i <= 8; i++) school.box('rail', i / 3, .16, .55, .058, 2.54, .09);
  school.print('ferdowsi', 0, 2.75, .41, 6.15, .95);
  school.box('ivory', 0, 3.76, .35, 10.11, .18, 1.11);
  school.solid(0, .3, 10, .62);
}

// Sidewalks run in from the existing asphalt edge, split at every street
// mouth. The Enghelab tactile strip follows the surveyed pedestrian way.
function pavement(b, a, end, depth, tactile = false) {
  const { p, length } = edge(b, a, end);
  const n = Math.ceil(length / 2.25), step = length / n;
  for (let i = 0; i < n; i++) {
    const u = -length / 2 + i * step, v = u + step;
    const strip = (key, l, r, y, tile) =>
      b.quad(key, p(u, y, r), p(v, y, r), p(v, y, l), p(u, y, l), step / tile, (r - l) / tile, u / tile);
    strip('sidewalk', 0, depth, .149, 3.75);
    if (tactile) strip('tactile', 2.12, 2.47, .164, .36);
    const m = i % 2 ? 'curb' : 'curbo';
    strip(m, -.07, .16, .205, .88);
    for (const r of [-.07, .16])
      b.quad(m, p(u, .02, r), p(v, .02, r), p(v, .205, r), p(u, .205, r));
    if (i % 9 === 4) {
      strip('iron', .21, .5, .156, 1);
      for (let k = 1; k < 15; k++) {
        const x = u + k * step / 15;
        b.quad('metal', p(x, .168, .51), p(x + .051, .168, .51), p(x + .051, .168, .19), p(x, .168, .19));
      }
    }
  }
}

function streets(root, b) {
  // Enghelab's 13 m south carriageway bends at x=-347. Stop at
  // Fakhr Razi rather than continuing the paving across the junction.
  pavement(b, [-471.7, -97.42], [-352, -100.38], 5.79, true);
  pavement(b, [-341.9, -101.33], [-238.8, -103.8], 6.08, true);
  // Nazari, 3.5 m from the centreline; openings for Fakhr Razi,
  // Farzaneh and Qadiri on the south side.
  pavement(b, [-359.6, 82.4], [-471.5, 85.18], 6);
  pavement(b, [-238.8, 79.29], [-349.2, 82.53], 6.75);
  pavement(b, [-471.5, 92.15], [-408.65, 90.58], 6.33);
  pavement(b, [-401.69, 90.48], [-359.85, 89.44], 4.82);
  pavement(b, [-349.2, 89.42], [-319.65, 88.63], 6.47);
  pavement(b, [-312.44, 88.39], [-238.8, 86.31], 6.43);
  // Keep the crossing streets at Nikpur, Rey, Nezami and Zoka clear.
  for (const [[x, z], [u, v]] of [
    [[-347, -100], [-349, -54]], [[-349, -40], [-351, -9]],
    [[-351, -1], [-353, 34]], [[-353, 42], [-354, 82]],
    [[-355, 90], [-356, 135]], [[-356, 141], [-357, 158]],
    [[-358, 170], [-358.64, 184]],
  ]) {
    pavement(b, [x - 4.5, z], [u - 4.5, v], 4.77);
    pavement(b, [u + 4.5, v], [x + 4.5, z], 4.88);
  }

  for (let j = 0; j < 17; j++) b.floor('wear', -339.53, -128.75 + j * 1.67, 3.43, .69, .081);
  for (const s of sides) {
    for (let i = 0; i < 6; i++) b.floor('wear', -354.52 + s * 7.61, 82.92 + i * 1.17, 3.46, .52, .074);
    for (let j = 0; j < 7; j++) b.floor('wear', -358.43 + j * 1.29, 86 + s * 6.62, .55, 3.05, .076);
  }
  const post = (x, z, width) => solids.push([x, z, 1, 0, width / 2, width / 2]);
  for (const [x, z, fa, en, yaw] of [
    [-353.41, -99.26, 'فخر رازی', 'Fakhr Razi', Math.PI],
    [-360.71, 81.51, 'وحید نظری', 'Vahid Nazari', .02],
    [-348.25, 90.74, 'فخر رازی', 'Fakhr Razi', -1.55],
  ]) {
    sign(root, b, x, z, fa, en, yaw);
    post(x, z, .13);
  }
  for (const [x, z, dx, dz] of [
    [-443, -97.25, 0, 1], [-412, -98.24, 0, 1], [-359.56, -99.4, 0, 1],
    [-292, -101.75, 0, 1], [-344.21, -64, 1, 0], [-358, 28, 1, 0],
    [-427, 83.2, 0, 1], [-382, 82.4, 0, 1], [-332.9, 81.3, 0, 1],
    [-274.7, 79.56, 0, 1], [-361, 123, 1, 0],
  ]) {
    lamp(b, x, z, dx, dz);
    post(x, z, .31);
  }
  for (const [x, z, h] of [
    [-463, -96.71, 8], [-449, -97.12, 6], [-415, -97.85, 8.67], [-370, -99.31, 7.6],
    [-328, -100.84, 6.7], [-309, -101.29, 8], [-279, -102.13, 7.6], [-261, -102.45, 7.9],
    [-353.25, -77, 7.7], [-344.4, -28, 6], [-356.96, 7, 7.5], [-347.68, 51, 8.5],
    [-359.21, 64, 7.3], [-360.65, 97, 6.49], [-350.35, 115, 7.83], [-362.6, 151, 6.5],
    [-447, 83.64, 9.4], [-422, 91.78, 7.32], [-406.4, 82.7, 8.51], [-377, 82.05, 7.3],
    [-335.4, 90.02, 7], [-321, 80.99, 7.66], [-305.9, 80.46, 7.85], [-278, 79.38, 6.8],
    [-266.8, 88.38, 7.21], [-250, 78.72, 8.41],
  ]) {
    b.floor('earth', x, z, 1.16, 1.04, .173);
    b.tree(x, z, h, 'plane', .17);
    post(x, z, .45);
  }
}

export function build(root, b) {
  solids.length = 0;
  printSheet();
  enghelab(b);
  nazari(b);
  streets(root, b);
}
