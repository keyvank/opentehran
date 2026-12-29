// The south-west arc of Enghelab Square, Majd and North Kargar. Locations
// follow search.gz; edges below are in scene.pack's east/south metre grid.
import { beam, display } from '../architecture.js';
import { graphic, lambert, mats } from '../scenery.js';

export const cells = [
  {
    id: 'R128-C125',
    name: 'Shahr-e Tamasha Cinema · Enghelab Square',
    view: [-829.3, -70.35, -2.37, .168],
    walk: [[-834, -59.55], [-849, -63.82], [-864.6, -69.2]],
    sites: [[-845, -48], [-858, -58], [-889, -68]],
    notes: 'Follow the cinema posters beneath the bulb-lined Shahr-e Tamasha marquee, past Mira Café to Pars Cinema on the curve of Enghelab Square.',
  },
  {
    id: 'R127-C125',
    name: 'Avrin Hotel · Majd',
    view: [-842.65, -213.6, -.95, .258],
    walk: [[-849.55, -232.8], [-847.9, -221.25], [-846.16, -209.1]],
    sites: [[-859, -223], [-831, -228], [-829, -198]],
    notes: 'Enter the Avrin Hotel forecourt from Majd beside the tiled portico and brass luggage trolley, with Ghahvechi Bashi on the Kargar side of the block.',
  },
  {
    id: 'R126-C125',
    name: 'Don Cafe · North Kargar',
    view: [-846.3, -524.15, 1.234, .177],
    walk: [[-835.7, -540], [-834.65, -529.5], [-833.64, -519.4]],
    sites: [[-832, -523], [-832, -518]],
    notes: 'Walk south under the plane trees along North Kargar from Don Cafe’s brick terrace to the sangak bakery at Mehr.',
  },
];

const solids = [];
const sides = [-1, 1];
export function blocked(x, z, drive) {
  if (x < -899 || x > -811 || z < -546 || z > -49) return false;
  const pad = drive ? .76 : .1;
  for (const [a, t, c, s, w, d] of solids) {
    const dx = x - a, dz = z - t;
    if (Math.abs(dx * c + dz * s) < w + pad && Math.abs(dz * c - dx * s) < d + pad) return true;
  }
  return false;
}

// Fascias, original cinema posters, the hotel blade and café menu share a
// single emissive sheet. A fine inset avoids picking up adjacent signs.
const copy = {
  tamasha: ['سینما شهر تماشا', 'SHAHR-E TAMASHA  •  CINEMA', '#892125'],
  tickets: ['گیشه', 'TICKETS', '#391c23'],
  pars: ['سینما پارس', 'P A R S   C I N E M A', '#15254c'],
  mira: ['کافه میرا', 'MIRA  CAFÉ', '#0d5046'],
  avrin: ['هتل اورین', 'A V R I N   H O T E L', '#093c48'],
  majd: ['مجد', 'Majd', '#164888'],
  ghahve: ['قهوه چی باشی', 'GHAHVECHI BASHI', '#632f23'],
  royal: ['رویال پلاس', 'ROYAL PLUS', '#313649'],
  don: ['دن کافه  •  شعبه انقلاب', 'DON CAFE   /   ENQELAB', '#452b26'],
  sangak: ['نان سنگک', 'SANGAK BAKERY', '#965326'],
  mehr: ['مهر', 'Mehr', '#164888'],
  kargar: ['کارگر شمالی', 'North Kargar', '#164888'],
};
const crops = {};
function lettering() {
  if (mats.kargarPrint) return;
  const map = graphic(1536, 1024, (c) => {
    function tile(id, x, y, w, h, draw) {
      crops[id] = [(x + 1.5) / 1536, 1 - (y + h - 1.5) / 1024, (x + w - 1.5) / 1536, 1 - (y + 1.5) / 1024];
      c.save();
      c.translate(x, y);
      c.beginPath(); c.rect(0, 0, w, h); c.clip();
      draw();
      c.restore();
    }
    const fill = (color, ...p) => { c.fillStyle = color; c.fillRect(...p); };
    const disc = (color, x, y, r) => {
      c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fill();
    };
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (const [i, [id, [fa, en, bg]]] of Object.entries(copy).entries()) {
      tile(id, i % 3 * 512, Math.floor(i / 3) * 128, 512, 128, () => {
        fill(bg, 0, 0, 512, 128);
        c.lineWidth = 2; c.strokeStyle = '#ffdb91'; c.strokeRect(7, 7, 498, 114);
        c.direction = 'rtl'; c.fillStyle = '#fff4db';
        c.font = 'bold 61px Vazir'; c.fillText(fa, 256, 46, 462);
        c.direction = 'ltr'; c.fillStyle = '#ffda90';
        c.font = 'bold 30px Inter, sans-serif'; c.fillText(en, 256, 98, 456);
      });
    }
    // Three screen prints of the Tehran skyline.
    for (let i = 0; i < 3; i++) tile('film' + i, 256 * i, 512, 256, 512, () => {
      const ink = ['#672128', '#142343', '#094037'][i];
      fill(['#eb8745', '#558ba1', '#d2ad71'][i], 0, 0, 256, 512);
      disc('#ffe5a0', 146 - i * 22, 185, 86);
      for (let j = 0; j < 3; j++) {
        c.fillStyle = ['#f2ceb3', '#b46448', ink][j];
        c.beginPath(); c.moveTo(0, 512);
        for (let k = 0; k <= 10; k++) c.lineTo(k * 26, 192 + j * 57 + 36 * Math.sin(k * 2 + i + j));
        c.lineTo(256, 512); c.fill();
      }
      const tower = 75 + i * 47;
      fill(ink, tower - 4, 167, 8, 193); fill(ink, tower - 1, 80, 2, 90);
      for (let j = 0; j < 6; j++) fill(ink, tower - 19 + 3 * j, 159 + 6 * j, 38 - j * 6, 5);
      for (let j = 0; j < 14; j++) {
        const top = 295 + ((j * 73 + i * 11) % 46);
        fill(ink, 19 * j, top, 19, 110);
        for (let k = 0; k < j % 4; k++) fill('#ffdb91', 19 * j + 4, top + 8 + k * 11, 6, 5);
      }
      c.fillStyle = '#ffeac5'; c.font = 'bold 72px Vazir';
      c.fillText(['تهران', 'مهتاب', 'سفر'][i], 128, 403, 206);
      c.font = 'bold 27px Inter, sans-serif';
      c.fillText(['TEHRAN', 'MOONLIGHT', 'JOURNEY'][i], 128, 465, 212);
      for (let j = 0; j < 24; j++) for (const x of [5, 241]) fill('#fff2ce', x, 11 + 21 * j, 10, 12);
    });
    tile('cup', 768, 512, 384, 384, () => {
      fill('#214337', 0, 0, 384, 384);
      disc('#eab977', 192, 192, 174); disc('#214337', 192, 192, 166);
      disc('#eab977', 266, 192, 46); disc('#214337', 266, 192, 33);
      disc('#ffebc5', 176, 166, 90); fill('#214337', 72, 55, 210, 105);
      fill('#eab977', 70, 260, 231, 10);
      c.lineWidth = 9; c.strokeStyle = '#ffebc5';
      for (let x = 132; x < 226; x += 44) {
        c.beginPath(); c.moveTo(x, 135); c.bezierCurveTo(x + 24, 110, x - 25, 99, x, 72); c.stroke();
      }
      c.fillStyle = '#ffe4a8'; c.font = 'bold 41px Inter, sans-serif'; c.fillText('D O N', 192, 307);
    });
    for (let i = 0; i < 5; i++) tile('letter' + i, 768 + 76 * i, 896, 76, 128, () => {
      fill('#093c48', 0, 0, 76, 128);
      c.font = 'bold 92px Georgia, serif'; c.fillStyle = '#ffcf77'; c.fillText('AVRIN'[i], 38, 68, 61);
    });
    tile('menu', 1152, 512, 384, 512, () => {
      fill('#182d29', 0, 0, 384, 512);
      c.lineWidth = 5; c.strokeStyle = '#dcad76'; c.strokeRect(13, 13, 358, 486);
      for (const [i, fa] of ['قهوه', 'اسپرسو', 'لاته', 'کیک روز'].entries()) {
        c.font = 'bold 61px Vazir'; c.fillStyle = '#ffe7ae'; c.fillText(fa, 192, 67 + i * 117);
        c.font = 'bold 28px Inter, sans-serif'; c.fillStyle = '#ffffff';
        c.fillText(['COFFEE', 'ESPRESSO', 'LATTE', 'CAKE'][i], 192, 113 + i * 117);
      }
    });
  });
  mats.kargarPrint = lambert(0xffffff, map, { emissiveMap: map, emissive: 0x918574 });
}

// u is measured from the midpoint of the lot edge, in reading order;
// positive d is towards the viewer. Keep collision and graphics in step.
function edge(b, x, z, a, t) {
  const length = Math.hypot(a - x, t - z), c = (a - x) / length, s = (t - z) / length;
  const pt = (u, d) => [(x + a) / 2 + c * u - s * d, (z + t) / 2 + s * u + c * d];
  const p = (u, y, d) => { const [i, j] = pt(u, d); return [i, y, j]; };
  const solid = (u, d, w, depth) => solids.push([...pt(u, d), c, s, w / 2, depth / 2]);
  function face(key, u, y, d, w, h, repeat = 0) {
    b.wall(key, pt(u - w / 2, d), pt(u + w / 2, d), y, h, repeat ? w / repeat : 1, repeat ? h / repeat : 1);
  }
  function box(key, u, y, d, w, h, depth) {
    const l = u - w / 2, r = u + w / 2;
    beam(b, key, p(l, y + h / 2, d), p(r, y + h / 2, d), depth, h);
    for (const side of [l, r]) b.wall(key, pt(side, d - depth / 2), pt(side, d + depth / 2), y, h);
  }
  function label(id, u, y, d, w, h) {
    face('kargarPrint', u, y, d, w, h);
    const [l, low, r, high] = crops[id];
    b.parts.kargarPrint.uv.splice(-8, 8, l, low, r, low, r, high, l, high);
  }
  return { b, length, pt, p, solid, face, box, label };
}

function entrance({ face, box }, u, d, w, trim) {
  face('glass', u, .19, d, w, 2.67);
  for (const v of [-1, 0, 1]) box(trim, u + v * w / 2, .19, d + .04, .076, 2.68, .11);
  for (const y of [.23, 2.44, 2.79]) face(trim, u, y, d + .11, w, .077);
  for (const s of sides) box('steel', u + s * .13, .97, d + .125, .049, .68, .077);
}

function planter({ b, box, pt, solid }, u, d, kind = 'cypress') {
  box('brick', u, .12, d, .86, .51, .86);
  box('stoneRose', u, .58, d, .97, .12, .97);
  box('earth', u, .7, d, .79, .024, .79);
  b.tree(...pt(u, d), kind === 'plane' ? 6.7 : 2.16, kind, .72);
  solid(u, d, .97, .97);
}

function bench({ box, solid }, u, d) {
  for (const s of sides) {
    box('iron', u + s * .77, .14, d, .096, .43, .58);
    box('iron', u + s * .77, .56, d - .26, .078, .57, .086);
  }
  for (let i = 0; i < 3; i++) {
    box('earth', u, .57, d - .19 + i * .19, 2.09, .064, .165);
    box('earth', u, .71 + i * .14, d - .22, 2.09, .108, .05);
  }
  solid(u, d, 2.09, .62);
}

// Curb and wall coordinates in pairs allow the paving to widen where the
// road bends away from the property line. Leave each side street open.
function pavement(b, sections) {
  for (let i = 1; i < sections.length; i++) {
    const [x, z, a, t] = sections[i - 1], [xx, zz, aa, tt] = sections[i];
    const g = edge(b, x, z, xx, zz), l = g.length;
    b.quad('sidewalk', [x, .143, z], [xx, .143, zz], [aa, .143, tt], [a, .143, t], l / 3.6, Math.hypot(a - x, t - z) / 3.6);
    const side = Math.sign((xx - x) * (t - z) - (zz - z) * (a - x));
    const at = (u, d) => g.p(l * u, .157, d * side);
    b.quad('tactile', at(-.5, 1.46), at(.5, 1.46), at(.5, 1.8), at(-.5, 1.8), l / .34, 1);
    const n = Math.ceil(l / 1.86);
    for (let j = 0; j < n; j++) g.box(j % 2 ? 'curbo' : 'curb', l * ((j + .5) / n - .5), .026, 0, l / n, .178, .18);
  }
}

function poster({ box, label, face }, id, u, d) {
  box('bronze', u, .44, d, 1.55, 2.47, .2);
  label(id, u, .52, d + .114, 1.4, 2.31);
  face('clear', u, .52, d + .144, 1.4, 2.31);
  box('goldLight', u, 2.93, d + .13, 1.49, .063, .23);
}

function tamasha(g) {
  const { b, p, length, face, box, solid, label } = g;
  box('umber', 0, .03, .27, length, 3.55, .6);
  solid(0, .28, length, .66);
  box('stoneRose', 0, 3.48, .09, length, 3.93, .26);
  face('bond', 0, 3.51, .235, length, 3.88, 2.9);
  for (const s of sides) {
    for (const u of [2.4, 4.62]) entrance(g, u * s, .61, 2.14, 'bronze');
    poster(g, s > 0 ? 'film1' : 'film0', s * 6.97, .71);
    poster(g, 'film2', s * 8.87, .71);
    for (let i = 0; i < 5; i++) {
      const u = s * (6.14 + i * .81);
      box('canopy', u, 3.48, .45, .35, 3.66, .53);
      face('goldLight', u, 4.04, .734, .058, 2.95);
    }
    box('bronze', s * 9.96, .12, .47, .3, 7.31, .68);
  }
  // The ticket kiosk sits between the two banks of double doors.
  box('canopy', 0, .14, 1.05, 2.28, 2.94, 1.08);
  solid(0, 1.07, 2.34, 1.36);
  face('glass', 0, 1.01, 1.62, 2.09, 1.36);
  for (const u of [-1.04, 0, 1.04]) box('bronze', u, .98, 1.65, .07, 1.45, .117);
  box('ivory', 0, 1.01, 1.62, 2.41, .093, .52);
  label('tickets', 0, 2.4, 1.617, 2.09, .57);
  // Folded ends, two strings of lamps and a stepped Art Deco crown.
  box('canopy', 0, 3.1, 1.34, 12, 1.48, 2.76);
  label('tamasha', 0, 3.28, 2.74, 8.4, 1.12);
  for (const s of sides) {
    const a = s * 6, t = s * 9.91;
    for (let i = -1; i <= 1; i++)
      face('goldLight', s * 5.08, 3.8 + i * .23, 2.75, i ? .91 : 1.41, .079);
    beam(b, 'canopy', p(a, 3.84, 2.54), p(t, 3.84, .61), .38, 1.46);
    for (const y of [3.17, 4.52]) {
      beam(b, 'bronze', p(a, y, 2.78), p(t, y, .85), .14, .14);
      for (let j = 0; j < 16; j++) {
        const f = j / 16;
        const [x, h, z] = p(s * (6.07 + 3.91 * f), y, 2.86 - 1.93 * f);
        b.box('goldLight', x, h - .046, z, .093, .093, .093);
      }
    }
    for (let i = 0; i < 4; i++) {
      const h = 5.52 - i * .59, u = s * (1.72 + i * .93);
      box('ivory', u, 4.46, .22, .82, h, .66);
      face('bronze', u, 4.68, .563, .13, h - .28);
    }
  }
  for (const y of [3.17, 4.52]) {
    box('bronze', 0, y - .07, 2.75, 12.06, .14, .13);
    for (let i = -22; i <= 22; i++) face('goldLight', i * .263, y - .045, 2.83, .097, .09);
  }
  box('cherry', 0, 4.53, .21, 2.86, 5.82, .97);
  // A reel with five punched lights, in relief above the marquee.
  function disc(key, x, y, r, d) {
    const point = (angle, m) => p(x + m * Math.cos(angle), y + m * Math.sin(angle), d);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, t = a + Math.PI / 6;
      b.quad(key, point(a, .01), point(a, r), point(t, r), point(t, .01));
    }
  }
  disc('goldLight', 0, 8.06, 1.24, .71);
  disc('bronze', 0, 8.06, 1.13, .73);
  for (let j = 0; j < 5; j++) {
    const a = 2 * j * Math.PI / 5;
    disc('umber', .65 * Math.sin(a), 8.06 + .65 * Math.cos(a), .324, .75);
  }
  disc('goldLight', 0, 8.06, .17, .76);
}

function shop(g, id, u, w, trim, stock) {
  const { b, box, face, solid, label, pt } = g;
  box(trim, u, .06, .19, w, 4.31, .8);
  solid(u, .3, w, .72);
  entrance(g, u, .62, 1.86, 'steel');
  for (const s of sides) {
    const m = u + s * (w / 4 + .44), span = w / 2 - 1.25;
    display(b, pt(m - span / 2, .613), pt(m + span / 2, .613), .46, 2.26, stock);
    face('clear', m, .46, .73, span, 2.26);
    box('bronze', m, .36, .74, span, .096, .32);
    box(trim, m, .42, .69, .082, 2.36, .21);
  }
  box('ivory', u, 2.85, .91, w, .15, 1.35);
  label(id, u, 3.1, .61, Math.min(7.5, w - .33), 1.16);
}

function cinemas(b) {
  pavement(b, [
    [-895.74, -83.86, -894, -77], [-882.94, -78.63, -881.3, -71.92],
    [-850.21, -66.74, -851, -61], [-843.17, -65.39, -844, -58.42],
    [-830.12, -64.42, -832, -54],
  ]);
  tamasha(edge(b, -832, -54, -851, -61));
  const mira = edge(b, -851, -61, -869, -67);
  shop(mira, 'mira', -2, 12.35, 'rail', 5);
  bench(mira, -1.52, 1.28);
  for (const u of [-7.36, 3.44]) planter(mira, u, 1.32);
  const pars = edge(b, -869, -67, -894, -77);
  pars.box('slate', 4.32, .03, .22, 17.45, 7.51, .68);
  pars.solid(4.32, .32, 17.45, .7);
  for (let j = -2; j <= 2; j++) entrance(pars, 4.32 + j * 2.38, .594, 2.3, 'steel');
  for (const s of sides) poster(pars, s > 0 ? 'film0' : 'film1', 4.32 + s * 7.32, .71);
  pars.box('cobalt', 4.32, 3.08, .93, 17.55, .67, 2.03);
  pars.label('pars', 4.32, 4.12, .58, 12.3, 2.6);
  for (const y of [3.2, 3.57, 7.18]) pars.box('fluorescent', 4.32, y, y > 7 ? .63 : 1.97, 17.5, .065, .072);
}

function trolley({ b, p, box, solid }, u, d) {
  for (const s of sides) {
    for (const t of sides) box('iron', u + s * .55, .155, d + t * .26, .17, .19, .095);
    box('bronze', u + s * .66, .34, d, .056, 1.47, .061);
    beam(b, 'bronze', p(u + s * .66, 1.81, d), p(u + s * .33, 2.08, d), .057);
  }
  box('bronze', u, 2.05, d, .69, .058, .061);
  box('bronze', u, .34, d, 1.54, .073, .81);
  for (const [x, y, w, h, color] of [
    [-.18, .42, .84, .37, 'canopy'], [-.17, .79, .71, .31, 'earth'], [.44, .42, .33, .85, 'teal'],
  ]) {
    box(color, u + x, y, d, w, h, .55);
    box('iron', u + x, y + h, d, .16, .055, .074);
    for (const s of sides) box('bronze', u + x + w * .31 * s, y, d + .28, .033, h, .036);
  }
  solid(u, d, 1.54, .81);
}

function hotel(g) {
  const { length, box, face, label, solid } = g;
  // The mapped 26m tower opens to the narrow court east of the building.
  box('cladding', 0, .04, .088, length, 26.28, .25);
  face('porcelain', 0, 4.78, .222, length, 21.3, 3.7);
  box('bronze', 0, 26.19, .25, length + .11, .26, .93);
  for (let j = 0; j < 6; j++) {
    const y = 5.19 + j * 3.43;
    for (let i = -2; i <= 2; i++) {
      const u = i * 4.03;
      face('slate', u, y, .25, 3.25, 2.53);
      face('glass', u, y + .11, .29, 3.02, 2.31);
      for (const s of sides) face('steel', u + s * .54, y + .07, .32, .073, 2.4);
      face('steel', u, y + 1.91, .33, 3.11, .068);
      if ((j * 3 + i) % 4 === 1) face('stoneRose', u, y + 1.21, .316, 3.02, 1.16);
      if (Math.abs(i) !== 1) continue;
      box('cladding', u, y - .12, .68, 3.67, .21, 1.13);
      box('bronze', u, y + .88, 1.15, 3.65, .072, .077);
      for (let k = -6; k <= 6; k++) face('iron', u + k * .292, y + .06, 1.14, .046, .84);
      for (const s of sides) box('bronze', u + s * 1.77, y + .88, .69, .06, .07, .92);
    }
  }
  for (const u of [-10.31, -6.07, -2.02, 2.02, 6.07, 10.31])
    box('stoneRose', u, 4.62, .35, .37, 21.55, .59);
  // Deep green blade with individual raised brass surrounds.
  box('bronze', 6.06, 6.07, .85, 1.31, 7.34, .61);
  for (let i = 0; i < 5; i++) label('letter' + i, 6.06, 11.89 - i * 1.423, 1.171, 1.15, 1.37);
  face('faience', 0, .16, .228, length, 4.45, 2.18);
  for (const s of sides) {
    const m = 7.37 * s;
    face('glass', m, .65, .275, 5.55, 3.14);
    for (let i = -2; i <= 2; i++) box('bronze', m + i * 1.36, .58, .34, .092, 3.29, .15);
    box('ivory', m, .48, .36, 5.79, .14, .51);
    entrance(g, s * 1.39, .31, 2.65, 'bronze');
    // Paired colonnade, drop lights and conifers flank a clear carpet.
    for (const d of [.58, 3.21]) {
      box('stoneRose', s * 3.63, .14, d, .68, .47, .65);
      box('cladding', s * 3.63, .61, d, .48, 2.57, .46);
      box('bronze', s * 3.63, 3.08, d, .7, .14, .68);
      solid(s * 3.63, d, .68, .68);
    }
    box('goldLight', s * 1.91, 3.13, 1.97, .68, .078, .68);
    planter(g, s * 4.62, 3.19);
    box('bronze', s * 1.43, .183, 2.93, .067, .026, 5.31);
  }
  solid(0, .22, length, .49);
  box('cherry', 0, .15, 2.93, 2.94, .036, 5.31);
  box('teal', 0, 3.2, 1.93, 8.44, 1.36, 3.88);
  for (const y of [3.22, 4.49]) box('bronze', 0, y, 1.95, 8.58, .089, 4.1);
  label('avrin', 0, 3.36, 3.891, 6.74, 1.06);
  for (let i = -7; i <= 7; i++) face('goldLight', i * .54, 3.23, 4.015, .18, .06);
  trolley(g, -2.76, 2.01);
  bench(g, 7.4, 1.29);
}

function majd(b) {
  const avrin = edge(b, -854, -211, -857, -232);
  avrin.box('stoneRose', -.57, .03, 6.21, 24.55, .09, 12.52);
  b.quad('pavers', avrin.p(-12.845, .14, 12.47), avrin.p(11.705, .14, 12.47),
    avrin.p(11.705, .14, -.05), avrin.p(-12.845, .14, -.05), 8, 4);
  avrin.face('bronze', 0, 4.61, .26, avrin.length, .113);
  hotel(avrin);
  const north = edge(b, -857, -236, -869, -236);
  north.face('faience', 0, .12, .19, 11.99, 4.22, 2.1);
  north.label('avrin', 0, 1.57, .23, 8.92, 1.73);
  north.label('majd', -4.37, 3.46, .23, 2.98, .71);
  // Kargar's western kerb between the Majd and Borhani junctions.
  pavement(b, [[-819.89, -235.4, -828.73, -235.39], [-816.04, -200, -824, -200],
    [-814.73, -188.8, -822.47, -188.8]]);
  const shops = edge(b, -824, -200, -828, -232);
  shop(shops, 'ghahve', 10.24, 11.36, 'umber', 5);
  shops.face('faience', 10.24, 4.47, .19, 11.36, .71, 1.49);
  planter(shops, 5.35, 1.48);
  bench(shops, 13.3, 1.34);
  shop(shops, 'royal', -10.21, 11.34, 'slate', 6);
  shops.label('kargar', -5.76, 4.55, .21, 3.3, .81);
}

function tables({ box, solid }, u, d) {
  box('iron', u, .15, d, .12, .74, .12);
  box('earth', u, .88, d, .83, .066, .78);
  for (const side of sides) {
    const seat = u + side * .76;
    for (const t of sides) box('rail', seat, .15, d + t * .185, .36, .42, .052);
    box('bronze', seat, .56, d, .46, .066, .46);
    box('rail', seat + side * .2, .61, d, .073, .52, .45);
    box('ivory', u + side * .23, .95, d, .13, .135, .13);
    box('umber', u + side * .23, 1.083, d, .103, .007, .103);
  }
  solid(u, d, 2.01, .79);
}

function bakery(g) {
  const { box, face, label, solid, p, b } = g;
  const u = 7.12;
  box('stoneRose', u, .03, .11, 5.39, 4.56, .34);
  face('umber', u, .23, .312, 4.85, 2.71);
  label('sangak', u, 3.15, .31, 4.93, 1.16);
  box('bronze', u, 2.89, .67, 5.4, .16, 1.46);
  box('goldLight', u, 2.85, 1.02, 4.46, .054, .091);
  for (let i = -3; i <= 3; i++) box('steel', u + i * .754, .17, .43, .045, 2.68, .066);
  // Long, triangular sangak loaves draped over the shop's cooling rail.
  box('steel', u, 2.11, .88, 4.68, .069, .069);
  box('brick', u, .15, .58, 4.83, .79, .65);
  box('cladding', u, .93, .73, 4.96, .12, .96);
  solid(u, .55, 5.4, 1.26);
  for (let i = 0; i < 6; i++) {
    const x = u - 1.93 + i * .76, low = 1.13 + (i % 3) * .107;
    b.quad('stoneRose', p(x - .08, low, .97), p(x + .079, low, .97),
      p(x + .29, 2.24, .93), p(x - .29, 2.24, .93));
    for (let j = 0; j < 9; j++)
      face(j % 3 ? 'bronze' : 'earth', x + .113 * Math.sin(i + j * 4), 1.49 + j * .074, .985, .054, .031);
  }
}

function don(g) {
  const { b, p, pt, face, box, label, solid, length } = g;
  // No footprint under the two pins: fit a shallow two-storey corner
  // between the Kargar footway, Mehr and the infill ending at x=-820.
  box('stucco', 0, 0, -4.26, length, 8.57, 8.52);
  solid(0, -4.26, length, 8.52);
  face('bond', 0, .06, .033, length, 8.52, 2.83);
  box('rail', 0, 8.44, -.06, length + .12, .31, .75);
  for (const u of [-7.87, -4.42, 2.29, 5.14, 8.09]) {
    face('umber', u, 5.16, .093, 2.38, 2.67);
    face('glass', u, 5.27, .14, 2.15, 2.45);
    face('bronze', u, 6.87, .21, 2.21, .088);
    box('bronze', u, 5.24, .19, .074, 2.54, .16);
    box('ivory', u, 5.04, .267, 2.7, .151, .62);
    for (const s of sides) box('stoneRose', u + s * 1.26, 5.16, .22, .15, 2.75, .36);
  }
  box('rail', -1.02, 4.51, .38, 3.47, 4.26, .77);
  label('cup', -1.02, 4.98, .78, 3.35, 3.35);
  box('umber', -2.7, .08, .11, 14.17, 4.47, .24);
  solid(-2.7, .13, 14.17, .36);
  entrance(g, .64, .29, 1.96, 'bronze');
  for (const [u, w] of [[-7.5, 3.65], [-3.21, 4.33], [2.91, 1.94]]) {
    display(b, pt(u - w / 2, .263), pt(u + w / 2, .263), .51, 2.25, 5);
    face('clear', u, .46, .42, w, 2.34);
    for (let i = -1; i <= 1; i++) box('bronze', u + i * w / 2, .44, .45, .083, 2.38, .21);
    box('stoneRose', u, .36, .39, w + .1, .12, .48);
    box('goldLight', u, 2.79, .67, w - .18, .058, .085);
  }
  label('don', -2.7, 3.27, .27, 7.73, 1.19);
  // Green canvas over a timber pergola. The open strip outside the
  // terrace follows the packed pedestrian way parallel to Kargar.
  for (let i = 0; i < 21; i++) {
    const l = -9.74 + i * .67, r = l + .67, key = i % 2 ? 'rail' : 'teal';
    b.quad(key, p(l, 2.79, 2.54), p(r, 2.79, 2.54), p(r, 3.18, .13), p(l, 3.18, .13));
    if (!(i % 4)) beam(b, 'earth', p(l, 2.72, 2.55), p(l, 3.11, .14), .104);
  }
  box('rail', -2.7, 2.58, 2.51, 14.1, .228, .128);
  box('bronze', -2.7, 2.57, 2.57, 14.1, .044, .079);
  for (let j = 0; j < 8; j++) {
    const u = -8.67 + 1.72 * j;
    box('iron', u, 2.58, 1.61, .036, .34, .036);
    box('goldLight', u, 2.46, 1.61, .146, .18, .146);
    box('bronze', u, 2.61, 1.61, .34, .078, .34);
  }
  for (const u of [-7.19, -4.14, 2.96]) tables(g, u, 1.38);
  box('earth', -1.71, .17, 1.86, .86, 1.33, .16);
  label('menu', -1.71, .29, 1.955, .77, 1.14);
  solid(-1.71, 1.86, .86, .36);
  planter(g, -9.04, 1.55);
  bakery(g);
  const corner = edge(b, ...pt(length / 2, 0), ...pt(length / 2, -8.52));
  corner.face('bond', 0, .06, .031, 8.49, 8.47, 2.8);
  corner.label('mehr', -2.43, 2.76, .073, 2.7, .69);
  corner.label('sangak', .88, 4.46, .078, 5.28, 1.26);
}

function kargar(b) {
  pavement(b, [[-839.23, -542.92, -832.69, -542.92], [-836.95, -519.06, -830.5, -519.2]]);
  const g = edge(b, -832.5, -538.8, -830.5, -519.2);
  don(g);
  planter(g, -11.58, 1.03, 'plane');
  bench(g, -11.4, 2.45);
  // Street blade at the corner of Mehr, beyond the tables.
  const post = edge(b, -836.53, -522.31, -836.23, -519.32);
  post.box('metal', 0, .13, 0, .107, 3.52, .107);
  post.solid(0, 0, .15, .15);
  post.box('steel', 0, 2.75, 0, 2.93, .78, .084);
  post.label('kargar', 0, 2.77, .057, 2.88, .73);
}

export function build(root, b) {
  solids.length = 0;
  lettering();
  cinemas(b);
  majd(b);
  kargar(b);
}
