// Ring 4, north side: Nosrat, the medical school court and Qods.
import { beam, plaque } from '../architecture.js';
import { height } from '../terrain.js';

export const cells = [
  {
    id: 'R125-C125',
    name: 'Hotel Omid · Nosrat',
    view: [-838.6, -617.64, 2.698, .275],
    walk: [[-838.6, -617.64], [-810, -618.05]],
    sites: [[-831.5, -602.3], [-775, -621.7]],
    notes: 'Follow the Nosrat pavement past Hotel Omid’s curved bays and illuminated entrance toward Qashqaee Café.',
  },
  {
    id: 'R125-C126',
    name: 'Tehran University of Medical Sciences',
    view: [-509.01, -611.56, -.481, .301],
    walk: [[-509.01, -611.56], [-514.07, -622.55]],
    sites: [[-516.83, -627.36], [-539.55, -607.65], [-488.65, -625.66]],
    notes: 'A paved approach between the two campus pools leads up to the Faculty of Medicine portico and its bronze staff and serpent.',
  },
  {
    id: 'R125-C127',
    name: 'Touk Café · Qods',
    view: [-348.79, -661.76, 1.64, .151],
    walk: [[-348.79, -661.76], [-355.74, -682.63]],
    sites: [[-335.25, -660.41], [-345.3, -692.4], [-397.76, -697.11]],
    notes: 'Walk north along Qods opposite Touk’s glazed arches and the Lavan and Druid café frontage beside the dentistry campus.',
  },
];

const sides = [-1, 1];
const solids = [];
export function blocked(x, z, drive) {
  if (x < -848 || x > -320 || z < -718 || z > -590) return false;
  const pad = drive ? .72 : .085;
  for (const [a, t, c, s, w, d] of solids) {
    const dx = x - a, dz = z - t;
    if (Math.abs(dx * c - dz * s) < w + pad && Math.abs(dx * s + dz * c) < d + pad) return true;
  }
  return false;
}

// U follows the surveyed wall; V is the distance out from that wall.
function frontage(root, b, x, z, yaw) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const xy = (u, v) => [x + c * u + s * v, z - s * u + c * v];
  const p = (u, y, v) => [x + c * u + s * v, y, z - s * u + c * v];
  const solid = (u, v, w, d) => solids.push([...xy(u, v), c, s, w / 2, d / 2]);
  function box(key, u, y, v, w, h, d) {
    const l = u - w / 2, r = u + w / 2;
    beam(b, key, p(l, y + h / 2, v), p(r, y + h / 2, v), d, h);
    for (const a of [l, r]) b.wall(key, xy(a, v - d / 2), xy(a, v + d / 2), y, h);
  }
  function strip(key, l, r, a, t, y, repeat) {
    b.quad(key, p(l, y, t), p(r, y, t), p(r, y, a), p(l, y, a),
      repeat ? (r - l) / repeat : 1, repeat ? (t - a) / repeat : 1);
  }
  const sign = (u, y, v, w, h, fa, en, bg, ink = '#fff4db') =>
    plaque(root, ...p(u, y, v), w, h, fa, en, bg, ink, yaw);
  return { b, xy, p, solid, box, strip, sign };
}

function avenue(f, l, r, edge, depth, trees, lamps) {
  const { b, xy, box, strip, solid } = f;
  strip('walk', l, r, edge, edge + depth, .129, 3.32);
  strip('tactile', l, r, edge + 1.48, edge + 1.82, .142, .35);
  for (let i = 0; l + i * 2 < r; i++) {
    const start = l + i * 2, w = Math.min(2, r - start);
    box(i % 2 ? 'curbo' : 'curb', start + w / 2, .03, edge + .08, w, .142, .16);
  }
  for (const u of trees) {
    strip('earth', u - .72, u + .72, edge + .21, edge + 1.39, .142);
    b.tree(...xy(u, edge + .8), 6.7 + Math.sin(u), 'plane', .143);
    solid(u, edge + .8, .26, .26);
  }
  for (const u of lamps) {
    const v = edge + .56;
    box('metal', u, .07, v, .12, 4.86, .12);
    box('bronze', u, .12, v, .24, .69, .24);
    box('light', u, 4.85, v, .34, .51, .34);
    box('metal', u, 5.36, v, .52, .085, .52);
    strip('lampPool', u - 5, u + 5, v - 5, v + 5, .173);
    solid(u, v, .26, .26);
  }
}

function doors({ box }, width, v, h) {
  box('glass', 0, .08, v, width, h, .11);
  for (const x of [-width / 2, -1.12, 0, 1.12, width / 2])
    box('bronze', x, .09, v + .09, .084, h, .093);
  box('bronze', 0, 2.65, v + .09, width, .095, .11);
  for (const s of sides) box('steel', s * .13, 1.04, v + .18, .056, .69, .073);
}

function omid(root, b) {
  // The hotel pin sits in the forecourt of the 16 m block. Its north edge
  // runs from (-838,-602) to (-825,-602); the Kargar footway is farther west.
  const f = frontage(root, b, -831.5, -602, Math.PI);
  const { xy, p, box, strip, sign, solid } = f;
  solid(0, .24, 13, .52);
  box('cladding', 0, .04, .09, 13, 15.93, .2);
  doors(f, 5.47, .32, 3.39);
  box('teal', 0, 4.65, .22, 4.16, 11.5, .5);
  for (let i = -3; i <= 3; i++) box('bronze', i * .53, 5.02, .54, .118, 10.77, .23);
  for (const s of sides) {
    const u = s * 4.26;
    box('glass', u, .43, .23, 2.81, 2.95, .09);
    box('bronze', u, .43, .31, .069, 2.95, .092);
    box('teal', u, .09, .54, 2.65, .58, .77);
    solid(u, .55, 2.65, .77);
    for (const j of [-1, 0, 1]) b.tree(...xy(u + j * .84, .56), 1.2, 'hedge', .6);
    box('metal', 3.03 * s, .07, 1.76, .2, 3.49, .2);
    solid(3.03 * s, 1.76, .22, .22);
    // Faceted bow windows with a continuous sill wrapping each bay.
    const at = (i, y) => p(u + 1.8 * Math.sin(i * Math.PI / 6), y, .21 + .93 * Math.cos(i * Math.PI / 6));
    for (let i = -3; i < 3; i++) {
      b.quad('glass', at(i, 4.59), at(i + 1, 4.59), at(i + 1, 15.6), at(i, 15.6));
      box('bronze', u + 1.8 * Math.sin(i * Math.PI / 6), 4.59,
        .21 + .93 * Math.cos(i * Math.PI / 6), .062, 11.02, .078);
      for (let j = 0; j < 3; j++) {
        const y = 4.9 + j * 3.61;
        beam(b, 'cladding', at(i, y), at(i + 1, y), .31, .66);
        beam(b, 'bronze', at(i, y + 2.55), at(i + 1, y + 2.55), .1, .073);
      }
    }
    box('light', s * 1.84, 3.38, 1.35, .141, .074, 1.78);
  }
  box('cladding', 0, 15.55, .51, 13.23, .42, 1.78);
  box('bronze', 0, 15.96, .51, 13.37, .135, 1.85);
  box('teal', 0, 3.45, 1.29, 12.35, 1.11, 2.57);
  for (const y of [3.44, 4.55]) box('bronze', 0, y, 1.3, 12.52, .093, 2.71);
  sign(0, 4.05, 2.608, 6.44, .99, 'هتل امید', 'H O T E L    O M I D', '#08494c', '#ffe4b1');
  for (let i = -5; i <= 5; i++) box('goldLight', i * 1.03, 3.4, 2.49, .24, .047, .13);
  strip('lampPool', -6, 6, -2, 6, .171);
  strip('shadow', -7.5, 7.5, -2, 5, .154);
}

function coffee(f, bg, color, fa, en) {
  const { b, p, xy, sign, box, strip, solid } = f;
  solid(0, .25, 9.5, .55);
  box('umber', 0, .06, .1, 9.5, 3.83, .21);
  doors(f, 9.16, .28, 2.86);
  box('umber', 0, 2.55, .51, 9.48, .46, .96);
  for (const s of sides) {
    box('bronze', s * 2.95, .13, .38, .092, 2.76, .1);
    box(color, s * 2.96, .13, .43, 3.52, .61, .22);
    box('goldLight', s * 2.09, 2.28, .46, .22, .23, .18);
    beam(b, 'metal', p(s * 4.43, 2.24, .39), p(s * 4.43, 2.8, 1.74), .05);
  }
  for (let i = -8; i <= 8; i++) {
    const l = (i - .5) * .56, r = l + .56, key = i % 2 ? color : 'ivory';
    b.quad(key, p(l, 2.8, 1.74), p(r, 2.8, 1.74), p(r, 3.18, .31), p(l, 3.18, .31));
    b.wall(key, xy(l, 1.74), xy(r, 1.74), 2.61, .19);
  }
  box(color, 0, 3.13, .24, 9.62, .99, .56);
  sign(0, 3.63, .546, 5.92, .91, fa, en, bg);
  strip('lampPool', -5, 5, -1, 5, .17);
}

function nosrat(root, b) {
  // Stay outside the 9 m carriageway from (-844,-611) to (-771,-612).
  const a = Math.atan2(1, 73);
  avenue(frontage(root, b, -844, -611, a), 1.8, 72.9, 4.5, 4.89, [2.4, 26, 42, 59], [22, 51]);
  avenue(frontage(root, b, -844, -611, Math.PI + a), -72.9, -1.8, 4.5, 5.43, [-54, -37, -22], [-46, -26]);
  omid(root, b);
  const cafe = frontage(root, b, -775, -622, 0);
  coffee(cafe, '#832d27', 'cherry', 'کافه قشقایی', 'QASHQAEE CAFÉ');
  for (const u of [-2.94, 2.94]) {
    cafe.box('umber', u, .17, 1.38, 2.78, .42, 1.24);
    cafe.box('cherry', u, .59, 1.38, 2.8, .11, 1.26);
    cafe.box('faience', u, .68, .84, 2.65, .51, .2);
    cafe.solid(u, 1.38, 2.8, 1.26);
  }
}

// These two kind-15 polygons in scene.pack fall below the campus lawn.
// Compensate for the slope in the *relative* vertex heights so the water
// and the coping end up level when the parent grounds the group.
function pool(f, points, center, width) {
  const { b, solid } = f;
  const level = Math.max(...points.map(([x, z]) => height(x, z))) + .12;
  const rim = points.map(([x, z]) => [x, level - height(x, z), z]);
  b.quad('water', ...rim);
  for (let i = 0; i < 4; i++) {
    const [x, y, z] = rim[i], [u, h, v] = rim[(i + 1) % 4];
    beam(b, 'cladding', [x, y + .064, z], [u, h + .064, v], .31, .19);
    beam(b, 'teal', [x, y - .42, z], [u, h - .42, v], .25, .79);
  }
  solid(center, 15, width, 6.29);
  for (const offset of [-4, 0, 4]) {
    const [x, z] = f.xy(center + offset, 15);
    const y = level - height(x, z);
    b.box('bronze', x, y - .03, z, .24, .12, .24);
    b.box('light', x, y + .09, z, .19, .035, .19);
    for (const s of sides) {
      const start = [x, y + .11, z], tip = [x + s * .32, y + .84, z];
      beam(b, 'water', start, tip, .047, .107);
      beam(b, 'water', tip, [x + s * .77, y - .01, z], .047, .089);
    }
  }
}

function medicine(root, b) {
  // Keep the shell of surveyed way 671524505 and the tree-lined path
  // 385256425 behind the viewer. Only dress the recessed south entrance.
  const f = frontage(root, b, -518.16, -631.13, .34);
  const { box, p, xy, solid, strip, sign } = f;
  pool(f, [[-545, -603], [-547, -608], [-534, -613], [-532, -607]], -27.91, 14.22);
  pool(f, [[-494, -621], [-496, -626], [-482, -631], [-480, -626]], 26.78, 15.18);
  strip('walk', -12.56, 12.56, 5.87, 11.65, .141, 3.63);
  strip('walk', -3.49, 3.49, 11.65, 25.11, .143, 3.63);
  for (let i = 0; i < 4; i++)
    box('cladding', 0, .057, 6.38 - .27 * i, 11.53, .19 + .091 * i, 5.19 - .54 * i);
  solid(0, 3.91, 11.62, .53);
  doors(f, 11.63, 3.93, 8.98);
  for (const s of sides) {
    // Paired shafts and capitals stand forward of the angled reveals.
    for (const u of [s * 2.98, s * 4.92]) {
      const at = (i) => xy(u + .34 * Math.cos(i * Math.PI / 6), 6.76 + .34 * Math.sin(i * Math.PI / 6));
      for (let i = 0; i < 12; i++) b.wall('cladding', at(i), at(i + 1), .65, 8.33);
      box('stucco', u, .21, 6.76, .97, .68, .97);
      box('bronze', u, 8.84, 6.76, .81, .125, .81);
      box('stucco', u, 8.96, 6.76, 1.09, .43, 1.09);
      solid(u, 6.76, .96, .96);
    }
    const u = s * 8.82;
    solid(u, 6.56, 5.72, 1.02);
    box('stucco', u, .01, 6.55, 5.72, 12.14, 1.08);
    box('teal', u, 1.4, 7.12, 3.21, 9.91, .16);
    for (let j = -2; j <= 2; j++)
      box('cladding', u + j * .61, 1.31, 7.29, .21, 10.1, .52);
    box('cladding', u, 12.15, 6.56, 5.97, .35, 1.51);
    box('bronze', u, 12.5, 6.56, 6.05, .09, 1.58);
    box('light', s * 1.67, 9.23, 6.27, .11, .087, 1.85);
    strip('lampPool', u - 5, u + 5, 4, 14, .182);
    for (const v of [13, 16, 19]) {
      b.tree(...xy(s * 13.42, v), 5.81, 'cypress', .06);
      solid(s * 13.42, v, .3, .3);
      b.tree(...xy(s * 5.62, v), 1.52, 'hedge', .08);
    }
  }
  box('stucco', 0, 9.3, 5.94, 12.72, 2.51, 4.97);
  box('cladding', 0, 11.8, 5.95, 13.17, .4, 5.49);
  sign(0, 10.54, 8.47, 11.92, 1.68, 'دانشکده پزشکی دانشگاه علوم پزشکی تهران',
    'TEHRAN UNIVERSITY OF MEDICAL SCIENCES', '#0d4565');
  // Staff of Asclepius in relief over the doors.
  box('teal', 0, 3.3, 4.13, 4.21, 5.94, .17);
  box('bronze', 0, 3.87, 4.66, .15, 4.82, .15);
  const coil = (i) => p(.77 * Math.sin(i * Math.PI / 7), 4.18 + .133 * i, 4.66 + .29 * Math.cos(i * Math.PI / 7));
  for (let i = 0; i < 30; i++) beam(b, 'goldLight', coil(i), coil(i + 1), .117, .159);
  box('goldLight', .72, 8.06, 4.84, .39, .21, .22);
  strip('lampPool', -5, 5, 4.21, 13.74, .181);
}

function touk(root, b) {
  // The Qods side of the lot runs from (-340,-675) to (-330,-646).
  // The pavement is only two metres wide: recess the counters in the bays.
  const { p, xy, box, solid, strip, sign } = frontage(root, b, -335, -660.5, Math.atan2(-29, 10));
  solid(0, .28, 16.86, .59);
  b.wall('bond', xy(-8.43, .16), xy(8.43, .16), .02, 5.79, 10, 4);
  for (let bay = -2; bay <= 2; bay++) {
    const u = bay * 3.32;
    b.wall('glass', xy(u - 1.3, .23), xy(u + 1.3, .23), .1, 2.52);
    for (const s of sides) {
      box('teal', u + s * 1.4, .08, .31, .21, 2.56, .26);
      box('ivory', u + s * 1.4, 2.51, .32, .35, .154, .32);
      box('bronze', u + s * .66, .12, .28, .054, 2.49, .059);
    }
    // Glazed fanlights with radial bars and alternating ceramic voussoirs.
    const fan = (i, r, v) => p(u + r * Math.cos(i * Math.PI / 12), 2.62 + r * Math.sin(i * Math.PI / 12), v);
    for (let i = 0; i < 12; i++) {
      b.quad(i % 2 ? 'teal' : 'jade', fan(i, .09, .25), fan(i, 1.29, .25),
        fan(i + 1, 1.29, .25), fan(i + 1, .09, .25));
      b.quad(i % 2 ? 'ivory' : 'stoneRose', fan(i, 1.29, .39), fan(i, 1.51, .39),
        fan(i + 1, 1.51, .39), fan(i + 1, 1.29, .39));
      if (i % 2) beam(b, 'bronze', fan(i, .08, .32), fan(i, 1.29, .32), .062, .066);
    }
    box('umber', u, 2.55, .35, 2.7, .116, .11);
    if (bay) {
      box('faience', u, .13, .32, 2.59, .78, .23);
      box('umber', u, .9, .39, 2.72, .097, .43);
      box('bronze', u, 2.03, .39, .037, .57, .042);
      box('goldLight', u, 1.94, .39, .29, .13, .24);
      for (let i = 0; i < 5; i++)
        box(i % 2 ? 'ivory' : 'bronze', u - .86 + i * .43, 1, .39, .154, .17 + .05 * (i % 3), .16);
    } else {
      box('bronze', 0, .09, .31, .066, 2.48, .069);
      for (const s of sides) box('steel', s * .17, .92, .4, .047, .75, .077);
    }
  }
  box('teal', 0, 4.29, .31, 16.98, 1.3, .36);
  box('umber', 0, 5.55, .38, 17.17, .41, 1.19);
  for (let i = -10; i <= 10; i++) box('bronze', i * .798, 5.3, .63, .18, .28, .66);
  for (const s of sides) {
    b.wall('faience', xy(s * 5.94 - 2.16, .51), xy(s * 5.94 + 2.16, .51), 4.47, .83, 5);
    box('light', s * 4.61, 5.47, .84, 1.15, .071, .12);
  }
  sign(0, 4.89, .516, 6.01, 1.02, 'کافه توک', 'T O U K     C A F É', '#12504d');
  strip('lampPool', -8, 8, -1, 5.78, .164);
}

function qods(root, b) {
  const yaw = Math.atan2(-69, 23);
  const west = frontage(root, b, -335, -640, yaw);
  avenue(west, -67, -6.81, 4.5, 3.25, [-60, -39, -9], [-54, -13]);
  const east = frontage(root, b, -335, -640, yaw + Math.PI);
  east.strip('walk', 5.6, 67, 4.5, 7.36, .135, 3.52);
  touk(root, b);
  const lavan = frontage(root, b, -345, -692.5, Math.atan2(-17, 6));
  coffee(lavan, '#1f3647', 'slate', 'کافه رستوران لاوان و دروید', 'LAVAN & DRUID');

  // Shallow canopy on the south face of the existing dentistry wing.
  const d = frontage(root, b, -397.9, -697.5, .334);
  doors(d, 6.3, .43, 3.45);
  d.solid(0, .35, 6.44, .68);
  for (const s of sides) {
    d.box('cladding', 3.58 * s, .05, .6, .69, 4.61, .83);
    d.solid(3.58 * s, .61, .69, .86);
    d.box('light', 1.77 * s, 3.42, 1.43, .14, .09, 1.74);
  }
  d.box('teal', 0, 3.49, 1.26, 8.92, 1.29, 2.59);
  d.box('cladding', 0, 4.78, 1.26, 9.17, .24, 2.78);
  d.sign(0, 4.14, 2.59, 7.54, 1.2, 'دانشکده دندانپزشکی', 'FACULTY OF DENTISTRY', '#0d4565');
  d.strip('walk', -5, 5, .05, 8.93, .139, 3.24);
  d.strip('lampPool', -5, 5, -1, 6, .176);
}

export function build(root, b) {
  solids.length = 0;
  nosrat(root, b);
  medicine(root, b);
  qods(root, b);
}
