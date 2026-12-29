// South Kargar, Labafinejad and Rashtchi. The shop pins come from search.gz;
// frontage baselines and carriageway widths follow the packed street geometry.
import { beam, display } from '../architecture.js';
import { graphic, lambert, mats } from '../scenery.js';

export const cells = [
  {
    id: 'R131-C125',
    name: 'Dorbin Cafe · Bina Photography',
    view: [-752.6, 389.3, -1.012, .171],
    walk: [[-759.95, 393], [-760.5, 382], [-761.32, 373.1]],
    sites: [[-764, 386], [-764, 375], [-763, 447]],
    notes: 'Follow South Kargar past the herbalist and the shared Dorbin and Bina photo windows toward the IT Culture Centre across the junction.',
  },
  {
    id: 'R130-C125',
    name: 'Pasargad Restaurant · Labafinejad',
    view: [-722.6, 318.8, 2.587, .144],
    walk: [[-737.6, 327.36], [-723, 327.16], [-709.3, 326.96]],
    sites: [[-714, 340], [-766, 332], [-766, 359]],
    notes: 'Walk the south pavement of Labafinejad to Pasargad’s tiled dining arcade, with Post Bank and Haft around the corner on South Kargar.',
  },
  {
    id: 'R129-C125',
    name: 'Moamma Cafe · Rashtchi',
    view: [-880.5, 4.65, 2.602, .109],
    walk: [[-886.4, 9.02], [-873.5, 6.41], [-854, 2.46]],
    sites: [[-876, 19], [-862, 21], [-858, 22]],
    notes: 'Pass the chess tables on Rashtchi opposite Moamma’s maze and follow the lane east to Hamraz and Webnegaran Parseh.',
  },
];

const sides = [-1, 1];
const solids = [];
export function blocked(x, z, drive) {
  if (x < -898 || x > -706 || z < -2 || z > 455) return false;
  const pad = drive ? .78 : .11;
  for (const [a, t, c, s, w, d] of solids) {
    const dx = x - a, dz = z - t;
    if (Math.abs(dx * c + dz * s) < w + pad && Math.abs(dz * c - dx * s) < d + pad) return true;
  }
  return false;
}

// The signs, three Bina prints and the restaurant's menu share one material.
const labels = {
  dorbin: ['کافه دوربین', 'D O R B I N   C A F E', '#29252e', '#ffc674'],
  bina: ['عکاسی بینا', 'BINA   PHOTOGRAPHY', '#a83925', '#fff1cb'],
  herbs: ['عطاری', 'HERBALIST', '#185345', '#fff0b4'],
  tech: ['فرهنگسرای فناوری اطلاعات', 'IT CULTURE CENTRE', '#163349', '#c4f4ec'],
  pasargad: ['رستوران پاسارگاد', 'P A S A R G A D   •   RESTAURANT', '#133f44', '#ffe4a0'],
  post: ['پست بانک ایران', 'POST BANK OF IRAN', '#05654f', '#fffde3'],
  haft: ['فروشگاه هفت', 'HAFT   STORE', '#ad2720', '#fff4da'],
  moamma: ['کافه معما', 'M O A M M A   C A F E', '#103d3c', '#ffe1a1'],
  hamraz: ['مرکز درمان در منزل همراز', 'HAMRAZ  •  HOME CARE', '#f0f3e7', '#066a72'],
  parseh: ['وب نگاران پارسه', 'WEBNEGARAN PARSEH', '#263251', '#e6f4ff'],
  rashtchi: ['رشتچی', 'Rashtchi St.'],
  labafi: ['مرتضی لبافی نژاد', 'Morteza Labafinejad'],
};
const crops = {};
function printSheet() {
  const map = graphic(1280, 1040, (c, width, height) => {
    function tile(id, x, y, w, h, draw) {
      crops[id] = [(x + 2) / width, 1 - (y + h - 2) / height, (x + w - 2) / width, 1 - (y + 2) / height];
      c.save();
      c.translate(x, y);
      c.beginPath(); c.rect(0, 0, w, h); c.clip();
      draw();
      c.restore();
    }
    const rect = (color, ...p) => { c.fillStyle = color; c.fillRect(...p); };
    const circle = (color, x, y, r) => {
      c.fillStyle = color;
      c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fill();
    };
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    Object.entries(labels).forEach(([id, [fa, en, bg = '#174789', ink = '#fff']], i) => {
      tile(id, i % 2 * 640, Math.floor(i / 2) * 120, 640, 120, () => {
        rect(bg, 0, 0, 640, 120);
        c.fillStyle = c.strokeStyle = ink;
        c.lineWidth = 2;
        c.strokeRect(9, 7, 622, 106);
        c.direction = 'rtl'; c.font = 'bold 57px Vazir'; c.fillText(fa, 320, 41, 596);
        c.direction = 'ltr'; c.font = 'bold 28px Inter'; c.fillText(en, 320, 91, 590);
      });
    });
    // Three exposures: Alborz, a sunset skyline and Milad at dusk.
    for (let i = 0; i < 3; i++) tile('print' + i, 320 * i, 720, 320, 320, () => {
      rect(['#197887', '#e18046', '#394570'][i], 0, 0, 320, 320);
      circle('#ffda93', 85 + 71 * i, 93, 54);
      for (let k = 0; k < 3; k++) {
        c.fillStyle = ['#e9d8b7', '#975349', '#344257'][k];
        c.beginPath(); c.moveTo(0, 320);
        for (let j = 0; j <= 10; j++) c.lineTo(j * 32, 113 + 40 * k + 41 * Math.cos(j * 1.48 + k + i));
        c.lineTo(320, 320); c.fill();
      }
      const ink = '#162335';
      for (let j = 0; j < 17; j++) {
        const y = 257 - (j * 17 + i * 31) % 46;
        rect(ink, j * 19, y, 20, 112);
        for (let n = 0; n < 4; n++) rect('#f1ae53', j * 19 + 6, y + 9 + n * 15, 5, 6);
      }
      if (i === 2) {
        rect(ink, 123, 31, 4, 90); rect(ink, 119, 111, 12, 139);
        for (let j = 0; j < 7; j++) rect(ink, 99 + j * 3, 100 + j * 6, 52 - j * 6, 6);
        rect('#efad55', 103, 106, 44, 4);
      }
    });
    tile('menu', 960, 720, 320, 320, () => {
      rect('#212e33', 0, 0, 320, 320);
      circle('#109b9a', 160, 138, 119); circle('#fff7d9', 160, 138, 109);
      for (let i = 0; i < 75; i++) circle('#ffc954', 117 + (i * 13) % 84, 55 + (i * 23) % 54, 4);
      for (const y of [122, 159]) {
        rect('#773c23', 72, y, 176, 27);
        for (let i = 0; i < 12; i++) rect('#c56b31', 76 + 14 * i, y + 2, 9, 20);
      }
      for (let i = 0; i < 3; i++) circle('#de4e2d', 146 + i * 34, 207, 16);
      circle('#729841', 108, 197, 15);
      c.fillStyle = '#ffda93'; c.font = 'bold 36px Vazir'; c.fillText('چلو کباب', 160, 286);
    });
  });
  return lambert(0xffffff, map, { emissiveMap: map, emissive: 0x9d917e });
}

// Read each edge left-to-right from the street; positive v projects outward.
function edge(b, x, z, a, t) {
  const length = Math.hypot(a - x, t - z), c = (a - x) / length, s = (t - z) / length;
  const pt = (u, v) => [(x + a) / 2 + c * u - s * v, (z + t) / 2 + s * u + c * v];
  const p = (u, y, v) => {
    const [X, Z] = pt(u, v);
    return [X, y, Z];
  };
  const solid = (u, v, w, d) => solids.push([...pt(u, v), c, s, w / 2, d / 2]);
  function face(key, u, y, v, w, h, rep = 0) {
    b.wall(key, pt(u - w / 2, v), pt(u + w / 2, v), y, h, rep ? w / rep : 1, rep ? h / rep : 1);
  }
  function floor(key, u, y, v, w, d, rep = 0) {
    const l = u - w / 2, r = l + w, rear = v - d / 2, front = rear + d;
    b.quad(key, p(l, y, front), p(r, y, front), p(r, y, rear), p(l, y, rear),
      rep ? w / rep : 1, rep ? d / rep : 1);
  }
  function box(key, u, y, v, w, h, d) {
    beam(b, key, p(u - w / 2, y + h / 2, v), p(u + w / 2, y + h / 2, v), d, h);
    for (const q of sides) {
      const end = u + q * w / 2;
      b.wall(key, pt(end, v + q * d / 2), pt(end, v - q * d / 2), y, h);
    }
  }
  function print(id, u, y, v, w, h) {
    face('dorbinPrint', u, y, v, w, h);
    const [l, bottom, r, top] = crops[id];
    b.parts.dorbinPrint.uv.splice(-8, 8, l, bottom, r, bottom, r, top, l, top);
  }
  return { b, length, pt, p, solid, face, floor, box, print };
}

function door({ box, face }, u, v, key) {
  face('glass', u, .15, v, 1.98, 2.61);
  for (const j of [-1, 0, 1]) box(key, u + j, .14, v + .05, .079, 2.66, .11);
  for (const y of [.23, 2.34, 2.74]) box(key, u, y, v + .06, 2.07, .065, .12);
  for (const s of sides) box('steel', u + s * .13, 1, v + .11, .047, .61, .095);
}

function planter({ b, box, pt, solid }, u, v, h) {
  box('earth', u, .12, v, .71, .47, .71);
  box('brick', u, .51, v, .82, .13, .82);
  box('bed', u, .63, v, .7, .04, .7);
  b.tree(...pt(u, v), h, 'cypress', .66);
  solid(u, v, .82, .82);
}

function lantern({ box }, u, v, top) {
  box('iron', u, top - .38, v, .024, .39, .024);
  box('bronze', u, top - .49, v, .41, .12, .41);
  box('goldLight', u, top - .76, v, .24, .27, .24);
  box('bronze', u, top - .8, v, .31, .05, .31);
}

// Brass rangefinder, raised shutter release and nested lens barrels.
function camera({ b, box, face, p }, u, y) {
  box('iron', u, y - .78, .54, 3.18, 1.56, .48);
  box('steel', u, y + .42, .57, 3.18, .4, .5);
  box('steel', u, y - .83, .57, 3.18, .11, .5);
  box('steel', u, y + .8, .57, 1.19, .29, .41);
  box('red', u - 1.09, y + .8, .55, .4, .17, .27);
  face('glass', u + 1.12, y + .49, .85, .58, .25);
  face('goldLight', u - 1.13, y + .06, .83, .46, .22);
  const point = (i, radius, v) => p(u + radius * Math.cos(i * Math.PI / 10),
    y + radius * Math.sin(i * Math.PI / 10), v);
  for (const [key, r, inner, v] of [
    ['bronze', .83, .72, .96], ['iron', .72, .64, 1.11], ['steel', .64, .59, 1.24],
    ['slate', .59, .46, 1.35], ['teal', .46, .39, 1.38],
  ]) {
    for (let i = 0; i < 20; i++) {
      b.quad(key, point(i, r, v), point(i + 1, r, v), point(i + 1, inner, v), point(i, inner, v));
      b.quad(key, point(i, r, v - .2), point(i + 1, r, v - .2), point(i + 1, r, v), point(i, r, v));
    }
  }
  for (let i = 0; i < 20; i += 2)
    b.quad('glass', p(u, y, 1.36), point(i, .4, 1.36), point(i + 1, .4, 1.36), point(i + 2, .4, 1.36));
  face('white', u - .15, y + .09, 1.39, .13, .13);
  face('jade', u + .16, y - .19, 1.39, .065, .065);
}

function dorbin(b) {
  // Bina and Dorbin have the same surveyed pin. The upper studio and café
  // share a contact sheet on the 28 m east edge of the 16 m block.
  const f = edge(b, -762, 390, -764, 362);
  const { box, print, solid, face } = f;
  const mid = -7.65;
  box('slate', mid, .01, .135, 12.35, 7.68, .34);
  solid(mid, .35, 12.4, .81);
  door(f, mid, .34, 'bronze');
  for (const s of sides) {
    const u = mid + s * 3.52;
    face('glass', u, .38, .34, 4.66, 2.43);
    for (let j = -1; j <= 1; j++) {
      const a = u + j * 1.44;
      box('ivory', a, 1.13, .41, 1.02, 1.19, .13);
      print('print' + (s > 0 ? 1 - j : j + 1), a, 1.31, .49, .93, .93);
      box('earth', a, .18, .68, .22, .45, .23);
      box('bronze', a, .63, .68, .42, .073, .42);
      box('ivory', a, 1.056, .73, .092, .124, .092);
      box('ivory', a + .061, 1.079, .73, .05, .061, .041);
    }
    face('clear', u, .31, .52, 4.67, 2.46);
    for (let j = 0; j < 4; j++) box('bronze', u + (j - 1.5) * 1.46, .16, .55, .069, 2.75, .21);
    box('earth', u, .95, .65, 4.73, .105, .52);
    solid(u, .7, 4.75, .57);
    box('canopy', u, 2.74, .94, 4.79, .19, 1.36);
    box('goldLight', u, 2.71, 1.49, 4.5, .04, .065);
    planter(f, mid + 5.62 * s, 1.04, 1.8);
    // Perforations above and below the three skyline frames.
    const strip = mid + s * 4;
    for (let j = -1; j <= 1; j++) print('print' + (j + 1), strip + j * 1.37, 5.02, .38, 1.24, 1.24);
    for (const y of [4.76, 6.38])
      for (let j = -6; j <= 6; j++) face('ivory', strip + j * .326, y, .38, .173, .119);
  }
  for (const y of [2.91, 4.37, 7.73]) box('bronze', mid, y, .43, 12.54, .12, .94);
  print('dorbin', mid, 3.08, .346, 7.43, 1.22);
  camera(f, mid, 5.54);
  print('bina', mid, 6.69, .35, 5.29, .97);
  // Jars of herbs and spices in the neighbouring window.
  box('rail', 1.66, .02, .13, 6.2, 4.13, .31);
  solid(1.66, .3, 6.2, .65);
  door(f, 3.4, .33, 'earth');
  print('herbs', 1.66, 2.91, .315, 5.86, 1.11);
  for (let j = 0; j < 4; j++) {
    const y = .57 + j * .49;
    box('earth', .48, y, .43, 3.39, .065, .39);
    for (let k = 0; k < 8; k++) {
      const u = -.96 + k * .41;
      box(['lemon', 'earth', 'brick', 'orange', 'leaf'][(j + k) % 5], u, y + .07, .42, .31, .316, .28);
      box('ivory', u, y + .38, .42, .33, .045, .3);
    }
  }
  face('clear', .48, .55, .65, 3.43, 2.1);
}

function kargar(b) {
  // The next mapped lot turns slightly at the herbalist's block.
  const f = edge(b, -764, 362, -767, 334);
  for (const [u, id, key] of [[-8.3, 'haft', 'cherry'], [8.52, 'post', 'rail']]) {
    f.box(key, u, 0, .13, 10.77, 4.15, .32);
    f.solid(u, .3, 10.77, .68);
    f.print(id, u, 2.92, .33, 6.7, 1.17);
    door(f, u, .36, 'steel');
    for (const s of sides) {
      const a = u + s * 3.17;
      if (id === 'haft') display(b, f.pt(a - 1.91, .34), f.pt(a + 1.91, .34), .34, 2.37, s > 0 ? 11 : 9);
      else f.face('glass', a, .34, .34, 3.82, 2.37);
      f.box('cladding', a, .17, .42, 3.84, .19, .36);
      f.box('steel', a, .32, .39, .064, 2.45, .12);
    }
    f.box('ivory', u, 2.75, .58, 10.87, .15, 1.2);
  }
  f.box('rail', 12.02, .15, .54, 1.38, 2.32, .49);
  f.box('steel', 12.02, .16, .78, 1.13, 1.79, .15);
  f.face('slate', 12.02, 1.07, .87, .76, .64);
  f.face('jade', 12.02, 1.21, .89, .57, .41);
  f.box('metal', 12.02, .98, .93, .72, .056, .24);
  f.solid(12.02, .69, 1.38, .71);

  // Pixel screen and sheltered entrance to the IT Culture Centre.
  const hall = edge(b, -763, 437, -776, 437);
  hall.box('slate', 0, 0, .14, 13, 9.97, .35);
  hall.solid(0, .26, 13, .61);
  hall.face('glass', 0, .14, .34, 12.52, 3.29);
  door(hall, 0, .35, 'steel');
  for (const s of sides) {
    for (let j = 1; j <= 4; j++) hall.box('steel', s * j * 1.51, .12, .45, .112, 3.17, .26);
    planter(hall, s * 5.76, 1.11, 3.8);
  }
  hall.box('teal', 0, 3.04, 1.06, 12.98, .24, 2.27);
  hall.print('tech', 0, 3.4, .35, 10.45, 1.46);
  for (let i = -7; i <= 7; i++)
    for (let j = 0; j < 5; j++) {
      const tone = (i * i + 2 * i * j + j + 31) % 6;
      hall.box(['jade', 'teal', 'glass', 'glass', 'azure', 'enamelBlue'][tone],
        i * .832, 5.21 + j * .896, .44, .778, .838, .32 + tone * .073);
    }
}

// Each restaurant arch has a real reveal, turquoise voussoirs and brass ribs.
function arch({ b, p, box, face }, u) {
  const point = (i, r, v) => p(u + r * Math.cos(i * Math.PI / 16),
    2.22 + .76 * r * Math.sin(i * Math.PI / 16), v);
  face('glass', u, .33, .11, 3.18, 1.9);
  for (let i = 0; i < 16; i++) {
    const key = i % 2 ? 'teal' : 'jade';
    b.quad(key, point(i, 1.59, .63), point(i + 1, 1.59, .63), point(i + 1, 1.83, .63), point(i, 1.83, .63));
    b.quad('bronze', point(i, 1.59, .13), point(i + 1, 1.59, .13), point(i + 1, 1.59, .63), point(i, 1.59, .63));
    if (i % 2 === 0)
      b.quad('glass', p(u, 2.22, .11), point(i, 1.59, .11), point(i + 1, 1.59, .11), point(i + 2, 1.59, .11));
    if (i % 2 && i !== 1 && i !== 15) beam(b, 'bronze', p(u, 2.22, .2), point(i, 1.59, .21), .042);
  }
  box('bronze', u, 2.18, .24, 3.18, .078, .23);
  for (const s of sides) {
    box('teal', u + s * 1.71, .19, .36, .24, 2.05, .54);
    box('bronze', u + s * .61, .26, .21, .052, 1.93, .13);
  }
}

function pasargad(b) {
  // The restaurant pin sits in a gap between infill ending at x=-723
  // and x=-708. Stop short of the lots on the rear lane at z=353.
  const f = edge(b, -708.35, 331.55, -722.1, 331.75);
  const { face, box, print, solid, floor } = f;
  box('stucco', 0, 0, -6.68, 13.75, 8.67, 13.36);
  solid(0, -6.34, 13.75, 14.08);
  face('bond', 0, .14, .046, 13.74, 8.53, 1.88);
  floor('pavers', 0, .151, 1.78, 13.9, 3.94, 3.1);
  floor('faience', 0, .17, 1.99, 3.45, 3.51, .87);
  floor('ivory', 0, .185, 2.01, 3.04, 3.51);
  for (const s of sides) {
    const u = s * 4.65;
    arch(f, u);
    print('menu', u, .92, .25, 1.06, 1.06);
    box('cladding', u, .18, .43, 3.21, .43, .83);
    face('faience', u, .22, .86, 3.16, .36, .7);
    box('bronze', u, .61, .44, 3.24, .071, .89);
    planter(f, s * 6.13, 1.52, 2.87);
    // Stepped square plinths, fluted shafts and spreading capitals.
    const a = s * 2.31;
    for (const [y, w, h] of [[.13, .96, .18], [.31, .8, .22], [.53, .68, .22],
      [.75, .51, 2.21], [2.96, .66, .17], [3.13, .84, .13], [3.26, 1.1, .21]])
      box('stoneRose', a, y, 2.45, w, h, w);
    for (let j = -2; j <= 2; j++) box('ivory', a + .103 * j, .76, 2.714, .052, 2.2, .09);
    for (const y of [.69, 2.93, 3.24]) box('bronze', a, y, 2.45, .73, .064, .75);
    solid(a, 2.45, .96, .96);
    lantern(f, s * 1.45, 2.03, 3.51);
    // Timber benches with a tiled apron either side of the entrance.
    const seat = s * 4.28;
    for (const q of sides) box('earth', seat + q * .74, .13, 1.26, .18, .43, .5);
    for (let j = 0; j < 4; j++) box('bronze', seat, .56, 1.01 + j * .154, 1.99, .076, .136);
    solid(seat, 1.24, 2, .62);
  }
  door(f, 0, .15, 'bronze');
  for (const s of sides) face('faience', s * 1.72, .18, .19, 1.16, 3.34, 1.05);
  box('cladding', 0, 3.45, 1.47, 6.58, .22, 3.11);
  box('rail', 0, 3.67, 1.47, 6.42, 1.24, 3);
  print('pasargad', 0, 3.69, 2.991, 6.33, 1.2);
  box('bronze', 0, 4.91, 1.47, 6.63, .13, 3.19);
  box('cladding', 0, 5.04, 1.47, 6.86, .16, 3.33);
  face('faience', 0, 3.91, .14, 13.75, .87, .92);
  for (const y of [3.76, 4.79, 8.5]) box('ivory', 0, y, .3, 13.88, .16, .71);
  for (let j = -2; j <= 2; j++) {
    const u = j * 2.66;
    face('glass', u, 5.55, .12, 2.05, 2.4);
    for (const s of sides) box('umber', u + s * 1.06, 5.46, .22, .13, 2.55, .37);
    for (const i of [-1, 0, 1]) box('bronze', u + i * .52, 5.58, .22, .056, 2.39, .15);
    for (let i = 0; i < 4; i++) face('bronze', u, 7.17 + i * .2, .31, 2.08, .038);
    box('stoneRose', u, 5.34, .31, 2.46, .21, .67);
    box('umber', u, 7.96, .36, 2.53, .15, .76);
  }
}

// A raised brass labyrinth on the upper floor of Moamma ("riddle").
function maze({ box }, u) {
  box('rail', u, 4.14, .26, 4.16, 2.76, .44);
  for (const [x, y, w, h] of [
    [0, 0, 15, 1], [0, 1, 1, 9], [1, 9, 12, 1], [14, 0, 1, 10],
    [2, 2, 5, 1], [8, 1, 1, 4], [10, 2, 3, 1], [12, 3, 1, 3],
    [2, 3, 1, 5], [4, 4, 5, 1], [10, 4, 1, 4], [11, 7, 3, 1],
    [4, 6, 3, 1], [4, 7, 1, 2], [8, 6, 1, 3],
  ]) {
    box('bronze', u + (x + w / 2 - 7.5) * .263, 4.26 + y * .255, .54, w * .263, h * .255, .17);
  }
  box('goldLight', u - .27, 6.05, .53, .155, .155, .12);
}

function moamma(b) {
  // The south kerb almost touches the 7 m high lot: keep the display
  // shallow and hang the deep shade and lamps above pedestrian height.
  const f = edge(b, -867, 14, -881, 17);
  const { box, face, print, solid, pt, p } = f;
  face('bond', 0, .03, .04, 14.3, 6.96, 1.63);
  box('rail', 0, .02, .111, 14.24, 3.97, .16);
  solid(0, .16, 14.3, .4);
  door(f, 0, .223, 'bronze');
  box('rail', 0, 2.8, .72, 6.48, 1.22, 1.21);
  box('bronze', 0, 4.02, .72, 6.61, .095, 1.39);
  print('moamma', 0, 2.88, 1.34, 6.41, 1.08);
  maze(f, 0);
  for (const s of sides) {
    const u = s * 4.19;
    display(b, pt(u - 2.63, .221), pt(u, .221), .32, 2.36, 5);
    display(b, pt(u, .221), pt(u + 2.63, .221), .32, 2.36, 14);
    face('clear', u, .31, .26, 5.28, 2.36);
    for (let j = -2; j <= 2; j++) box('earth', u + 1.32 * j, .27, .31, .095, 2.46, .15);
    box('bronze', u, .24, .29, 5.42, .14, .22);
    for (let j = 0; j < 9; j++)
      box(j % 2 ? 'plum' : 'ivory', s * 5.21 + (j - 4) * .36, 2.93, .23, .36, .36, .068);
    for (let j = 0; j < 2; j++) {
      const a = s * (3.47 + j * 2.21);
      face('glass', a, 4.44, .12, 1.91, 2.05);
      for (const k of [-1, 0, 1]) box('earth', a + k * .94, 4.41, .21, .074, 2.17, .21);
      for (const y of [4.46, 5.88, 6.48]) box('earth', a, y, .2, 2.02, .068, .18);
      box('bronze', a, 4.24, .29, 2.05, .19, .58);
    }
    // Alternating cloth and timber rafters under a high cantilever.
    const shade = s * 5.08;
    for (let j = -3; j <= 3; j++) {
      const x = shade + j * .508;
      b.quad(j % 2 ? 'rail' : 'teal', p(x - .254, 3.52, 1.56), p(x + .254, 3.52, 1.56),
        p(x + .254, 4, .29), p(x - .254, 4, .29));
      beam(b, 'earth', p(x, 3.51, 1.56), p(x, 3.99, .29), .079);
    }
    box('earth', shade, 3.39, 1.56, 3.57, .18, .19);
    for (const j of [-1, 0, 1]) lantern(f, shade + j * 1.34, 1.34, 3.58);
  }
  box('umber', 0, 6.91, .25, 14.47, .22, .85);
  const office = edge(b, -854, 12, -867, 14);
  office.box('cladding', 0, 0, .09, 13.12, 6.67, .21);
  office.solid(0, .16, 13.12, .42);
  office.face('glass', 0, .12, .218, 12.49, 5.37);
  for (let j = -4; j <= 4; j++) office.box('steel', j * 1.54, .12, .264, .072, 5.4, .09);
  office.print('hamraz', 1.3, 2.81, .33, 9.68, 1.18);
  office.print('parseh', -.1, 5.57, .33, 7.34, 1);
  office.box('jade', -4.85, 2.84, .29, .39, 1.17, .16);
  office.box('jade', -4.85, 3.23, .29, 1.17, .39, .16);
}

function chessTable({ floor, solid, box }, u, v) {
  floor('shadow', u, .16, v, 3.54, 1.88);
  box('granite', u, .12, v, .32, .74, .32);
  box('earth', u, .86, v, .93, .105, .93);
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 8; j++)
      floor((i + j) % 2 ? 'iron' : 'ivory', u + (i - 3.5) * .1, .974, v + (j - 3.5) * .1, .1, .1);
  for (const s of sides) {
    box('granite', u + s * .85, .13, v, .32, .43, .32);
    box('bronze', u + s * .85, .56, v, .47, .076, .47);
    for (let j = 0; j < 4; j++)
      box(s < 0 ? 'umber' : 'ivory', u + (.35 - (j % 2) * .2) * s, .975, v + j * .2 - .35, .065, .12, .065);
  }
  solid(u, v, 2.18, .94);
}

function pavement(f, depth, tactile) {
  const { length, floor, face } = f;
  const n = Math.ceil(length / 1.75), w = length / n;
  for (let j = 0; j < n; j++) {
    const u = (j + .5 - n / 2) * w, key = j % 2 ? 'curb' : 'curbo';
    floor('sidewalk', u, .137, depth / 2, w, depth, 3.6);
    face(key, u, .01, -.055, w, .162);
    floor(key, u, .172, .065, w, .24);
    if (tactile) floor('tactile', u, .154, tactile, w, .33, .33);
    if (j % 9 === 3) {
      floor('iron', u, .15, .41, 1.06, .34);
      for (let i = -4; i <= 4; i++) floor('steel', u + .114 * i, .158, .41, .039, .36);
    }
  }
}

function streets(b) {
  // Split the paving at the mouths of Labafinejad and Haj Hosseini.
  pavement(edge(b, -765.43, 332, -758.01, 396), 4, .92);
  pavement(edge(b, -738.27, 325.52, -708.17, 325.1), 6.75, 1.78);
  pavement(edge(b, -708.17, 316.09, -738.38, 316.52), 5.77);
  pavement(edge(b, -757.8, 433.4, -780.2, 432.03), 5.37, 1.44);
  pavement(edge(b, -848.6, 3.16, -857.64, 4.99), 3.08, 1.67);
  const lane = edge(b, -857.64, 4.99, -894, 12.35);
  pavement(lane, 4.78, 1.67);
  for (const u of [-12.7, -7.8]) chessTable(lane, u, 3.56);
  for (const u of [-14.74, -5.76, 10.6]) planter(lane, u, 3.58, 2.59);
  for (const [f, name] of [
    [edge(b, -885.9, 10.02, -883.3, 9.49), 'rashtchi'],
    [edge(b, -735.9, 326.34, -733.3, 326.3), 'labafi'],
  ]) {
    f.box('iron', 0, 0, 0, .088, 3.29, .088);
    f.box('enamelBlue', 0, 2.54, 0, 2.77, .72, .095);
    for (const s of sides) f.print(name, 0, 2.55, s * .058, s * 2.72, .7);
    f.solid(0, 0, .15, .15);
  }
  for (const [x, z, h] of [
    [-759, 393.3, 7.25], [-761.59, 370.9, 6.2], [-764.11, 349, 7.56],
    [-731.2, 326.23, 7.9], [-709.01, 325.89, 6.75], [-780.2, 433.14, 7.3],
    [-887.8, 9.73, 6.1], [-856.3, 3.83, 7.21],
  ]) {
    b.floor('bed', x, z, 1.01, .91, .164);
    b.tree(x, z, h, 'plane', .17);
    solids.push([x, z, 1, 0, .2, .2]);
  }
}

export function build(root, b) {
  solids.length = 0;
  // West4b uses a different atlas. Either block can stream in first.
  mats.dorbinPrint ??= printSheet();
  dorbin(b);
  kargar(b);
  pasargad(b);
  moamma(b);
  streets(b);
}
