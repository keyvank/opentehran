// The electronics lane, Sheikh Hadi and the east side of Valiasr, south of Jomhuri.
import { beam, display } from '../architecture.js';
import { graphic, lambert, mats } from '../scenery.js';

export const cells = [
  {
    id: 'R132-C132',
    name: 'LCDshop · Telefonkhaneh',
    view: [849.6, 596.2, 2.669, .183],
    walk: [[813.5, 602.7], [838, 606.04], [864, 609.58]],
    sites: [[858, 604], [858, 600], [795, 606], [836, 600]],
    notes: 'Follow the display cases along Telefonkhaneh from the Manatel corner to LCDshop’s silver fins and illuminated phone sign opposite Yasna.',
  },
  {
    id: 'R132-C131',
    name: 'Barcode Net Café · Sheikh Hadi',
    view: [591.74, 611.4, 1.95, .139],
    walk: [[606.27, 599], [604.15, 617], [602.42, 632]],
    sites: [[612, 617], [630, 626], [643, 655]],
    notes: 'The east pavement of Sheikh Hadi passes the brick arch beside Barcode Net Café on the way to the lane with the tiled school gate and Joula.',
  },
  {
    id: 'R132-C130',
    name: 'Cinema Shahre Qashang · Valiasr',
    view: [338.85, 712.6, 1.934, .273],
    walk: [[341.83, 693], [340.27, 704], [336.39, 731]],
    sites: [[367, 722], [369, 705], [342, 693], [332, 698]],
    notes: 'Walk south from the medical shops of Sinoheh Passage for a view across Valiasr of the cinema marquee and its poster cases around the corner.',
  },
];

const sides = [-1, 1], solids = [];
export function blocked(x, z, drive = false) {
  if (x < 330 || x > 890 || z < 580 || z > 737) return false;
  const pad = drive ? .72 : .09;
  for (const [a, t, c, s, w, d] of solids) {
    const dx = x - a, dz = z - t;
    if (Math.abs(dx * c + dz * s) < w + pad && Math.abs(dz * c - dx * s) < d + pad) return true;
  }
  return false;
}

// All lettering, screen designs and original illustrated film bills share one atlas.
const legends = {
  lcd: ['ال‌سی‌دی شاپ', 'LCDshop', '#0c3852'],
  yasna: ['ارتباطات گستر یسنا', 'ERTEBATAT GOSTAR YASNA', '#17565a'],
  mana: ['ماناتل پارس', 'MANATEL PARS', '#364460'],
  phone: ['تلفنخانه', 'Telefonkhaneh', '#154687'],
  barcode: ['کافی نت بارکد', 'BARCODE   •   NET CAFÉ', '#492f28'],
  print: ['چاپ و تکثیر', 'COPY   /   PRINT', '#27524e'],
  school: ['مدرسه', 'SCHOOL', '#11467a'],
  hadi: ['شیخ هادی', 'Sheikh Hadi', '#154687'],
  cinema: ['سینما شهر قشنگ', 'CINEMA   SHAHRE   QASHANG', '#97242d'],
  alley: ['سینما', 'Cinema', '#154687'],
  sinoheh: ['پاساژ سینوهه', 'SINOHEH   PASSAGE', '#134c54'],
  baran: ['لوازم پزشکی باران', 'BARAN  MEDICAL', '#19527d'],
  joula: ['جولا', 'J O U L A', '#653244'],
  tickets: ['گیشه', 'TICKETS', '#852b2b'],
};
const uv = {};
function printwork() {
  const map = graphic(1024, 1024, (c) => {
    const tile = (key, x, y, w, h, draw) => {
      uv[key] = [(x + 1) / 1024, 1 - (y + h - 1) / 1024, (x + w - 1) / 1024, 1 - (y + 1) / 1024];
      c.save(); c.translate(x, y); c.beginPath(); c.rect(0, 0, w, h); c.clip();
      draw(); c.restore();
    };
    c.textAlign = 'center'; c.textBaseline = 'middle';
    Object.entries(legends).forEach(([key, [fa, en, bg]], i) => {
      tile(key, i % 2 * 512, Math.floor(i / 2) * 100, 512, 100, () => {
        c.fillStyle = bg; c.fillRect(0, 0, 512, 100);
        c.strokeStyle = '#ffefce'; c.lineWidth = 2; c.strokeRect(6, 6, 500, 88);
        c.direction = 'rtl'; c.fillStyle = '#fff5db'; c.font = 'bold 53px Vazir';
        c.fillText(fa, 256, 36, 471);
        c.direction = 'ltr'; c.font = 'bold 24px Inter'; c.fillText(en, 256, 76, 459);
      });
    });
    for (let i = 0; i < 2; i++) {
      tile('film' + i, 256 * i, 700, 256, 324, () => {
        c.fillStyle = i ? '#c15831' : '#194a59'; c.fillRect(0, 0, 256, 324);
        c.fillStyle = '#ffcc76'; c.beginPath(); c.arc(i ? 81 : 165, 104, 68, 0, 6.29); c.fill();
        for (let j = 0; j < 3; j++) {
          c.fillStyle = ['#d98548', '#724245', '#182632'][j]; c.beginPath(); c.moveTo(0, 340);
          for (let t = 0; t < 11; t++) c.lineTo(26 * t, 122 + 39 * j + 37 * Math.cos(t * 1.15 + i + j));
          c.lineTo(256, 340); c.fill();
        }
        c.fillStyle = '#182632';
        for (let k = 0; k < 15; k++) c.fillRect(18 * k, 154 + (17 * k + i * 19) % 46, 20, 86);
        c.fillStyle = '#ffe4a8'; c.font = 'bold 50px Vazir'; c.fillText(i ? 'غروب' : 'روزهای شهر', 128, 261, 229);
        c.fillRect(37, 298, 182, 3);
      });
      tile('screen' + i, 512 + 256 * i, 700, 256, 324, () => {
        const sky = c.createLinearGradient(0, 0, 237, 313);
        sky.addColorStop(0, i ? '#28183c' : '#051c53');
        sky.addColorStop(1, i ? '#e85562' : '#00c0cd');
        c.fillStyle = sky; c.fillRect(0, 0, 256, 324);
        for (let j = 0; j < 9; j++) {
          c.strokeStyle = i ? '#ffae64' : '#7bfff5'; c.lineWidth = 2 + j * .9;
          c.beginPath(); c.moveTo(-2, 154 + j * 13);
          c.bezierCurveTo(116, 113, 118, 366, 260, 96 + j * 16); c.stroke();
        }
        c.fillStyle = '#faffff'; c.font = 'bold 45px Inter'; c.fillText('۱۲:۳۰', 128, 75);
        c.fillRect(93, 303, 70, 5);
      });
    }
  });
  mats.south4aPrint = lambert(0xffffff, map, { emissiveMap: map, emissive: 0x998e88 });
}

// Packed building edge seen from the street, left to right. u is measured
// from its centre, v towards the street, including the collision rectangles.
function edge(b, [x, z], [a, t]) {
  const length = Math.hypot(a - x, t - z), c = (a - x) / length, s = (t - z) / length;
  const p = (u, y, v) => [(a + x) / 2 + c * u - s * v, y, (z + t) / 2 + s * u + c * v];
  const pt = (u, v) => { const [i, , j] = p(u, 0, v); return [i, j]; };
  const block = (u, v, w, d) => solids.push([...pt(u, v), c, s, w / 2, d / 2]);
  function face(key, u, y, v, w, h, rep = 0) {
    b.wall(key, pt(u - w / 2, v), pt(u + w / 2, v), y, h, rep ? w / rep : 1, rep ? h / rep : 1);
  }
  function box(key, u, y, v, w, h, d) {
    const l = u - w / 2, r = u + w / 2, f = v + d / 2, back = v - d / 2;
    const rim = [pt(l, back), pt(l, f), pt(r, f), pt(r, back)];
    for (let i = 0; i < 4; i++) b.wall(key, rim[i], rim[(i + 1) % 4], y, h);
    for (const j of y > 1.8 ? [y, y + h] : [y + h])
      b.quad(key, p(l, j, f), p(r, j, f), p(r, j, back), p(l, j, back));
  }
  function print(key, u, y, v, w, h) {
    face('south4aPrint', u, y, v, w, h);
    const [l, low, r, high] = uv[key];
    b.parts.south4aPrint.uv.splice(-8, 8, l, low, r, low, r, high, l, high);
  }
  return { b, length, p, pt, face, box, print, block };
}

function pavement(b, from, to, w, trees = []) {
  const { p, pt, block, length } = edge(b, from, to);
  const n = Math.ceil(length / 2.3);
  for (let i = 0; i < n; i++) {
    const a = length * (i / n - .5), t = a + length / n;
    b.quad('sidewalk', p(a, .145, w), p(t, .145, w), p(t, .145, 0), p(a, .145, 0),
      (t - a) / 3.8, w / 3.8, a / 3.8);
    beam(b, i % 2 ? 'curb' : 'curbo', p(a, .12, 0), p(t, .12, 0), .191, .162);
  }
  for (const d of trees) {
    const u = d - length / 2, [x, z] = pt(u, .7);
    b.floor('earth', x, z, 1.22, 1, .162);
    b.tree(x, z, 7.3 + Math.sin(d), 'plane', .16);
    block(u, .7, .48, .48);
  }
}

function doors(g, u, v, w, trim = 'steel') {
  g.face('glass', u, .2, v, w, 2.49);
  for (const s of [-1, 0, 1]) g.box(trim, u + s * w / 2, .17, v + .04, .073, 2.59, .078);
  for (const s of sides) g.box(trim, u + s * .13, 1, v + .123, .037, .51, .074);
  g.face(trim, u, 2.32, v + .06, w, .054);
}

function phoneCase(g, u, n) {
  const w = n * .635;
  g.box('iron', u, .12, .48, w, 2.78, .94);
  for (let j = 0; j < 3; j++) {
    const y = .49 + j * .674;
    g.box('steel', u, y, 1.1, w, .057, .32);
    for (let i = 0; i < n; i++) {
      const m = u + (i + .5 - n / 2) * .635;
      g.face('steel', m, y + .06, 1.05, .31, .49);
      g.print('screen' + ((i + j) % 2), m, y + .087, 1.061, .284, .425);
    }
  }
  g.face('clear', u, .32, 1.26, w, 2.29);
  g.box('fluorescent', u, 2.59, 1.23, w - .07, .047, .082);
  g.block(u, .63, w, 1.27);
}

function telefonkhaneh(b) {
  // The mapped phone-shop pins are in the lane. The actual infill walls
  // are set back 10–11 m from its centreline, on opposite sides.
  const lcd = edge(b, [866, 615], [852, 613]);
  lcd.box('panel', 0, .04, .42, 14.11, 4.65, .96);
  lcd.block(0, .49, 14.12, 1.06);
  doors(lcd, 0, .944, 2.2);
  for (const side of sides) phoneCase(lcd, side * 4.04, 8);
  lcd.box('slate', 0, 2.82, 1.34, 14.25, .24, 1.45);
  lcd.box('jade', 0, 2.88, 2.09, 14.24, .085, .09);
  lcd.print('lcd', 0, 3.12, .939, 7.99, 1.54);
  lcd.face('glass', 0, 4.67, .185, 14.06, 6.83);
  for (let i = -6; i <= 6; i++) {
    const u = i * 1.127;
    lcd.box(i % 3 ? 'steel' : 'azure', u, 4.7, .44, .145, 6.82, .58);
  }
  for (const y of [4.67, 7.83, 11.36]) lcd.box('cladding', 0, y, .43, 14.19, .23, .95);
  // A phone-shaped, two-sided projecting blade, readable down the lane.
  const blade = edge(b, lcd.pt(-5.65, .26), lcd.pt(-5.65, 2.61));
  blade.box('iron', 0, 3.27, 0, 2.32, 4.22, .29);
  for (const side of sides) {
    blade.print('screen0', 0, 3.6, side * .16, 2.11 * side, 3.52);
    blade.face('steel', 0, 7.25, side * .16, .43, .068);
  }
  const yasna = edge(b, [840, 590], [852, 592]);
  yasna.box('rail', 0, .04, .11, 12, 3.84, .26);
  yasna.block(0, .21, 12, .46);
  doors(yasna, 2.57, .26, 2.1);
  yasna.face('shutter', -2.37, .16, .28, 6.52, 2.68);
  yasna.print('yasna', 0, 2.85, .3, 8.04, .97);
  yasna.box('cladding', 0, 3.89, .44, 12.35, .154, 1.22);
  const mana = edge(b, [807, 606], [805, 617]);
  mana.box('slate', 0, .06, .12, 11.08, 3.92, .32);
  mana.block(0, .17, 11.08, .42);
  phoneCase(mana, 0, 8);
  doors(mana, 3.73, .32, 1.96);
  mana.print('mana', 0, 2.97, .35, 7.39, .96);
  mana.print('phone', -4.08, 1.53, .36, 2.56, .63);
  pavement(b, [797, 598.22], [879, 609.41], 7.14, [6, 27, 44, 76]);
  pavement(b, [877, 602.03], [799, 591.39], 6.1, [9, 47, 68]);
}

function sheikhHadi(b) {
  const cafe = edge(b, [608, 618], [607, 628]);
  cafe.face('bond', 0, .08, .162, 10.02, 8.95, 1.94);
  cafe.box('umber', 0, .08, .2, 9.84, 3.64, .46);
  doors(cafe, -3.49, .47, 1.87, 'bronze');
  cafe.face('slate', 1.03, .37, .48, 6.77, 2.26);
  cafe.box('earth', 1.03, .29, .72, 6.8, .12, .66);
  cafe.box('bronze', 1.03, .91, .72, 6.8, .09, .61);
  for (let i = 0; i < 5; i++) {
    const u = -1.65 + 1.339 * i;
    cafe.box('metal', u, 1, .77, .078, .22, .09);
    cafe.box('iron', u, 1.19, .74, .88, .602, .1);
    cafe.print('screen' + (i % 2), u, 1.23, .806, .82, .524);
    cafe.box('steel', u, 1.01, .912, .48, .036, .17);
    cafe.box('earth', u - .67, .34, 1.09, .068, 2.44, .12);
  }
  cafe.face('clear', 1.03, .42, 1.1, 6.76, 2.23);
  cafe.block(0, .56, 9.84, 1.19);
  cafe.print('barcode', 0, 2.79, .46, 6.23, .88);
  cafe.box('canopy', 0, 2.62, .94, 10.04, .135, 1.91);
  cafe.box('goldLight', 0, 2.59, 1.82, 9.56, .046, .078);
  // The narrow copper fins over the café repeat the bars of its nameplate.
  for (const y of [4.1, 6.75]) {
    cafe.face('glass', 0, y, .21, 8.99, 1.86);
    cafe.box('cladding', 0, y - .12, .37, 9.31, .14, .61);
    for (let i = -3; i <= 3; i++) cafe.face('steel', 1.1 * i, y, .247, .056, 1.86);
  }
  for (const side of sides) {
    for (const [i, w] of [.16, .08, .26, .07, .13].entries()) {
      cafe.box('bronze', side * (3.17 + i * .385), 3.81, .54, w, 5.21, .74);
    }
  }

  const copy = edge(b, [609, 600], [608, 614]);
  copy.box('stucco', 0, .08, .15, 14, 5.94, .4);
  copy.face('glass', .21, 4.15, .41, 12.63, 1.36);
  for (let i = -4; i <= 4; i++) copy.box('cladding', i * 1.49, 3.82, .51, .167, 2.04, .34);
  doors(copy, .32, .39, 2.14);
  copy.face('shutter', -3.61, .21, .41, 5.24, 2.44);
  copy.face('glass', 4.03, .25, .41, 4.87, 2.41);
  copy.print('print', 3.25, 2.75, .386, 6.23, 1.04);
  copy.print('hadi', -4.51, 2.77, .397, 3.38, .79);
  for (const [i, color] of ['azure', 'plum', 'lemon', 'slate'].entries()) {
    copy.box(color, 2.2 + i * 1.23, .45, .55, 1.16, 1.94, .24);
    copy.box('ivory', 2.2 + i * 1.23, .72, .68, .68, 1.21, .066);
  }
  copy.block(0, .34, 13.99, .75);

  // Leave the opening between the two lots walkable under a vaulted entry.
  const passage = edge(b, [608, 614], [608, 618]);
  for (const s of sides) {
    passage.box('brick', s * 1.74, .06, .78, .5, 2.74, 1.84);
    passage.face('faience', s * 1.74, .21, 1.72, .49, 2.59, .86);
    passage.block(s * 1.74, .78, .51, 1.84);
  }
  const arch = (i, r, v) => passage.p(r * Math.cos(i * Math.PI / 18), 2.79 + r * Math.sin(i * Math.PI / 18), v);
  for (let i = 0; i < 18; i++) {
    b.quad('faience', arch(i, 1.48, 1.71), arch(i + 1, 1.48, 1.71), arch(i + 1, 1.99, 1.71), arch(i, 1.99, 1.71), .6, 1);
    for (const r of [1.48, 1.99])
      b.quad('brick', arch(i, r, 1.71), arch(i + 1, r, 1.71), arch(i + 1, r, -.13), arch(i, r, -.13));
  }
  passage.box('light', 0, 4.17, .81, .72, .085, .26);
  pavement(b, [600.01, 639], [606.24, 585], 5.89, [7, 45]);
  pavement(b, [596.84, 587], [590.66, 641], 5.25, [11, 46]);

  const school = edge(b, [627, 636], [639, 637]);
  school.box('brick', 0, .06, .18, 12, 4.51, .45);
  school.face('bond', 0, .25, .44, 11.97, 4.19, 2);
  school.face('teal', 0, .16, .49, 5.55, 3.1);
  for (let i = -9; i <= 9; i++) school.box('rail', .287 * i, .16, .56, .048, 3.12, .12);
  for (const s of sides) {
    school.face('faience', s * 3.23, .12, .582, .94, 4.28, 1.02);
    school.face('glass', s * 4.79, 1.58, .48, 1.66, 1.62);
  }
  school.print('school', 0, 3.31, .59, 5.54, 1);
  school.box('ivory', 0, 4.49, .44, 12.19, .19, 1.04);
  school.block(0, .33, 12.02, .71);
  const joula = edge(b, [654, 658], [640, 657]);
  joula.box('plum', 2.37, .05, .13, 8.78, 3.84, .36);
  doors(joula, -.4, .37, 2.1);
  joula.face('glass', 3.58, .18, .35, 5.33, 2.47);
  joula.print('joula', 2.77, 2.74, .36, 6.13, 1.06);
  joula.block(2.37, .22, 8.8, .49);
  pavement(b, [659, 645.92], [600, 639.97], 5.68, [6, 21, 42]);
  pavement(b, [615, 648.55], [659, 652.98], 4.72, [8, 39]);
}

function poster(g, id, u, y, v, w, h) {
  g.box('bronze', u, y, v, w, h, .126);
  g.print('film' + id, u, y + .083, v + .079, w - .155, h - .166);
  g.box('light', u, y + h, v + .059, w - .14, .053, .14);
}

function valiasr(b) {
  // The actual 19 m cinema shell has two public faces: Valiasr and
  // Cinema Lane. The west wall almost touches the carriageway.
  const hall = edge(b, [355, 710], [353, 728]);
  hall.face('porcelain', 0, .04, .154, 18.08, 18.98, 3.92);
  hall.block(0, .154, 18.1, .32);
  hall.face('slate', 0, .17, .18, 17.91, 3.13);
  for (const s of sides) {
    doors(hall, s * 3.78, .203, 3.5, 'bronze');
    poster(hall, s > 0 ? 1 : 0, s * 7.19, .45, .233, 2.43, 2.56);
    hall.box('red', s * 1.71, .1, .214, .18, 3.14, .24);
  }
  hall.face('glass', 0, 1.04, .2, 3.17, 1.22);
  hall.print('tickets', 0, 2.32, .225, 2.43, .64);
  hall.box('bronze', 0, .93, .26, 3.29, .137, .32);
  // Deep red banding, light troughs and the splayed ends of the marquee.
  hall.box('canopy', 0, 3.24, .81, 18.64, 2.35, 1.73);
  hall.print('cinema', 0, 3.36, 1.694, 13.51, 2.08);
  for (const y of [3.25, 5.49]) hall.box('ivory', 0, y, .94, 18.88, .11, 1.75);
  for (const s of sides) {
    for (let i = 0; i < 3; i++)
      beam(b, 'goldLight', hall.p(s * 7.15, 3.77 + i * .41, 1.71),
        hall.p(s * 9.18, 4.05 + i * .41, 1.71), .128, .098);
  }
  for (let i = -10; i <= 10; i++) hall.box('goldLight', i * .836, 3.167, 1.36, .19, .09, .19);
  hall.face('slate', 0, 6.13, .206, 12.21, 8.52);
  for (const s of sides) {
    poster(hall, s > 0 ? 0 : 1, s * 2.91, 6.62, .32, 5.54, 7.38);
    for (let i = 0; i < 5; i++)
      hall.box(i === 2 ? 'red' : 'cladding', s * (6.34 + i * .588), 5.59, .42, .278, 13.52, .78);
  }
  for (let i = 0; i < 4; i++) hall.box('brick', 0, 15.1 + .68 * i, .315, 11.93, .216, .36);
  hall.box('ivory', 0, 19.06, .08, 18.31, .19, 1.41);
  const lane = edge(b, [376, 712], [355, 710]);
  lane.face('bond', 0, .04, .163, 21.05, 18.96, 2.59);
  lane.block(0, .197, 21.05, .43);
  lane.box('canopy', 0, 3.33, .351, 21.15, 2.14, .81);
  lane.print('cinema', 2.8, 3.49, .774, 11.47, 1.84);
  lane.print('alley', 8.64, 2.18, .219, 3.27, .762);
  for (let i = 0; i < 4; i++) poster(lane, i % 2, -3.64 + i * 2.76, .46, .274, 2.19, 2.46);
  lane.face('shutter', -7.51, .12, .216, 4.5, 2.98);
  for (let i = 0; i < 8; i++) lane.box('cladding', -9.83 + i * 2.79, 5.47, .28, .26, 13.53, .42);

  // Sinoheh and the medical shops occupy the gap in front of the mapped
  // warehouse. Keep the centre bay open all the way through the arcade.
  const arcade = edge(b, [339.33, 699], [342.3, 677.5]);
  arcade.box('stucco', 0, 3.51, -4.1, 21.6, 4.73, 8.25);
  arcade.face('porcelain', 0, 3.51, .06, 21.53, 4.69, 3.61);
  arcade.box('teal', 0, 3.2, .22, 21.97, 1.18, .8);
  arcade.print('sinoheh', 0, 3.23, .643, 7.15, 1.12);
  arcade.print('baran', -7.11, 3.24, .643, 6.51, 1.1);
  arcade.face('glass', 0, 4.84, .1, 20.48, 2.24);
  for (let i = -4; i <= 4; i++) arcade.box('cladding', i * 2.46, 4.24, .218, .24, 3.76, .41);
  for (const s of sides) {
    arcade.box('cladding', s * 6.3, .04, -4.09, 9.03, 3.49, 8.21);
    arcade.block(s * 6.3, -3.94, 9.08, 8.56);
    const u = s * 6.97;
    display(b, arcade.pt(u - 3.22, .051), arcade.pt(u + 3.22, .051), .32, 2.45, s > 0 ? 7 : 6);
    for (const i of [-1, 0, 1]) arcade.box('steel', u + 2.59 * i, .13, .151, .077, 2.89, .19);
    doors(arcade, s * 2.78, .063, 1.71);
    arcade.box('light', s * 1.21, 3.45, -4.17, .112, .073, 7.58);
  }
  pavement(b, [346.45, 675], [337.84, 736], 4.52, [5, 56]);
  pavement(b, [355.73, 706.99], [389.58, 709.49], 3.56, [26]);
}

export function build(root, b) {
  solids.length = 0;
  printwork();
  telefonkhaneh(b);
  sheikhHadi(b);
  valiasr(b);
}
