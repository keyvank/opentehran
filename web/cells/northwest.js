// University of Tehran, Fine Arts court, and Bozorgmehr to Vesal Shirazi.
import { beam, plaque } from '../architecture.js';
import { graphic, lambert, mats } from '../scenery.js';

export const cells = [
  {
    id: 'R127-C127',
    name: 'University of Tehran · Fine Arts Court',
    view: [-284.75, -251.57, -.242, .102],
    walk: [[-284.75, -251.57], [-287.53, -259.35], [-267.39, -266.56]],
    sites: [[-284.37, -263.88], [-293.36, -262.87], [-262.88, -268.19], [-287.4, -290.26]],
    notes: 'The Fine Arts garden has an open student exhibition, a folded metal sculpture and a lit walk to the Central Building opposite the architecture studios.',
  },
  {
    id: 'R127-C128',
    name: 'Book City · Bozorgmehr',
    view: [-181.86, -287.44, -.87, .204],
    walk: [[-181.86, -287.44], [-184.2, -294.46], [-196.81, -290.25]],
    sites: [[-191.5, -295.5], [-191.4, -273.35], [-174.5, -279.5], [-58, -353]],
    notes: 'Cross Bozorgmehr from the cafés to the Daneshgah Book City windows and follow the tree-lined pavement east to the Alborz Hotel at Vesal.',
  },
];

const sides = [-1, 1];
const solids = [];
export function blocked(x, z, drive) {
  if (x < -306 || x > -40 || z < -370 || z > -236) return false;
  const pad = drive ? .74 : .1;
  for (const [a, t, c, s, w, d] of solids) {
    const dx = x - a, dz = z - t;
    if (Math.abs(dx * c - dz * s) < w + pad && Math.abs(dx * s + dz * c) < d + pad) return true;
  }
  return false;
}

// U runs along a frontage; +V points out toward the pedestrian. Keep even
// the small fittings in the world batch so they follow the same terrain.
function frame(root, b, x, z, angle) {
  const c = Math.cos(angle), s = Math.sin(angle);
  const xy = (u, v) => [x + c * u + s * v, z - s * u + c * v];
  const p = (u, y, v) => [x + c * u + s * v, y, z - s * u + c * v];
  const solid = (u, v, w, d) => solids.push([...xy(u, v), c, s, w / 2, d / 2]);
  const flat = (key, u, v, w, d, y, repeat) => {
    const a = u - w / 2, l = v - d / 2;
    b.quad(key, p(a, y, l + d), p(a + w, y, l + d), p(a + w, y, l), p(a, y, l),
      repeat ? w / repeat : 1, repeat ? d / repeat : 1);
  };
  const box = (key, u, y, v, w, h, d) => {
    const l = u - w / 2, r = u + w / 2;
    beam(b, key, p(l, y + h / 2, v), p(r, y + h / 2, v), d, h);
    for (const a of [l, r]) b.wall(key, xy(a, v - d / 2), xy(a, v + d / 2), y, h);
  };
  const sign = (u, y, v, w, h, fa, en, bg, ink = '#fff5dc', turn = 0) =>
    plaque(root, ...p(u, y, v), w, h, fa, en, bg, ink, angle + turn);
  return { b, xy, p, solid, flat, box, sign };
}

function planter(f, u, v, w, d) {
  const { b, xy, solid, flat, box } = f;
  solid(u, v, w, d);
  flat('shadow', u, v, w + 1.4, d + 1.2, .17);
  box('earth', u, .12, v, w - .12, .38, d - .12);
  box('brick', u, .22, v, w, .29, d);
  box('stoneRose', u, .5, v, w + .06, .08, d + .06);
  flat('earth', u, v, w - .13, d - .13, .59);
  const count = Math.ceil(w / .85);
  for (let i = 0; i < count; i++)
    b.tree(...xy(u + w * ((i + .5) / count - .5), v), 1.19 + .18 * Math.sin(i * 2), 'hedge', .54);
}

// A continuous ribbon with a front and back face, rolled edges and a brass
// inlay. The vertical projection crosses itself, but the strip passes over
// and under at three different depths.
function sculpture({ b, p, box, solid, flat }) {
  const u = 2.5, v = -2.16;
  solid(u, v, 4.35, 2.46);
  flat('shadow', u, v, 8.6, 6.4, .152);
  box('metal', u, .06, v, 4.35, .29, 2.46);
  box('cladding', u, .35, v, 4.04, .46, 2.14);
  box('bronze', u, .81, v, 3.93, .052, 2.05);
  for (const s of sides) {
    box('goldLight', u, .41, v + s * 1.076, 3.67, .034, .023);
    box('iron', u + 1.56 * s, .855, v + .77, .39, .105, .31);
    box('light', u + 1.56 * s, .954, v + .77, .31, .035, .25);
  }
  flat('lampPool', u, v, 8, 8, .181);
  const section = (i) => {
    const a = i * Math.PI / 48, sin = Math.sin(a), cos = Math.cos(a);
    const dx = .79 * (cos + 4 * Math.cos(2 * a)), dy = .91 * (4 * Math.sin(2 * a) - sin);
    const l = Math.hypot(dx, dy);
    return (w, d) => p(u + .79 * (sin + 2 * Math.sin(2 * a)) - w * dy / l,
      3.77 + .91 * (cos - 2 * Math.cos(2 * a)) + w * dx / l, v - .76 * Math.sin(3 * a) + d);
  };
  for (let i = 0; i < 96; i++) {
    const a = section(i), t = section(i + 1);
    for (const s of sides) {
      const w = s * .26, d = s * .17;
      b.quad('red', a(-.26, d), t(-.26, d), t(.26, d), a(.26, d));
      b.quad('cherry', a(w, -.17), a(w, .17), t(w, .17), t(w, -.17));
      b.quad('bronze', a(.13, d * 1.04), t(.13, d * 1.04), t(.2, d * 1.04), a(.2, d * 1.04));
    }
  }
}

// The two pin-up boards share a sheet of architectural studies. Geometry
// in front of them is a physical scale model, under a folded shade roof.
function studies() {
  const map = graphic(1024, 512, (c) => {
    for (const i of [0, 1]) {
      c.save();
      c.translate(i * 512, 0);
      c.fillStyle = i ? '#174850' : '#f6e5c4';
      c.fillRect(0, 0, 512, 512);
      c.fillStyle = i ? '#ffd486' : '#cb4933';
      c.beginPath();
      c.arc(340, 158, 95, 0, Math.PI * 2);
      c.fill();
      for (let j = 0; j < 8; j++) {
        const x = 26 + j * 57, y = 124 + (i ? 7 - j : j) * 21;
        c.fillStyle = ['#327680', '#448886', '#9bb7a1'][j % 3];
        c.fillRect(x, y, 58, 395 - y);
        c.fillStyle = '#122937';
        c.beginPath();
        c.moveTo(x, 395);
        c.lineTo(x, y - 28);
        c.lineTo(x + 33, y);
        c.lineTo(x + 33, 395);
        c.fill();
        c.fillStyle = '#f6e5c4';
        for (let k = y + 22; k < 383; k += 22) c.fillRect(x + 10, k, 14, 7);
      }
      c.fillStyle = i ? '#f6e5c4' : '#122937';
      c.textAlign = 'center';
      c.font = 'bold 43px Vazir';
      c.fillText(i ? 'کارگاه شهرسازی' : 'نمایشگاه معماری', 256, 463);
      c.restore();
    }
  });
  mats.fineArtsStudy = lambert(0xffffff, map, { emissive: 0x74604a, emissiveMap: map });
}

function exhibition(f) {
  const { b, p, xy, box, flat, sign, solid } = f;
  flat('walk', -5.3, -3.58, 10.96, 7.24, .132, 3.1);
  flat('shadow', -5.4, -4.7, 12.27, 8.42, .151);
  for (let i = 0; i < 3; i++) {
    const u = -10 + i * 3.09;
    const edge = (x, v) => p(x, 3.67 + .57 * (x - u), v);
    b.quad('cladding', edge(u, -2.89), edge(u + 3.08, -2.89), edge(u + 3.08, -6.79), edge(u, -6.79));
    b.wall('teal', xy(u + 3.08, -2.89), xy(u + 3.08, -6.79), 3.67, 1.76);
    for (const v of [-2.89, -6.79]) {
      beam(b, 'bronze', edge(u, v), edge(u + 3.08, v), .13, .17);
      b.quad('glass', p(u + .08, 3.64, v), p(u + 3.08, 3.64, v),
        edge(u + 3.08, v), edge(u + .08, v));
      for (let j = 1; j <= 4; j++)
        box('bronze', u + j * .77, 3.64, v, .049, .439 * j, .11);
    }
  }
  for (const v of [-6.35, -3.22]) {
    const posts = v === -3.22 ? [-9.78, -.96] : [-9.78, -6.92, -3.83, -.96];
    box('metal', -5.37, 3.53, v, 9.28, .15, v === -3.22 ? .28 : .95);
    for (const u of posts) {
      box('metal', u, .09, v, .14, 3.61, .14);
      box('cladding', u, .1, v, .35, .34, .35);
      solid(u, v, .35, .35);
    }
  }
  box('teal', -5.37, 2.86, -3.19, 9.28, .82, .25);
  box('bronze', -5.37, 2.79, -3.19, 9.37, .07, .28);
  sign(-5.37, 3.28, -3.04, 5.94, .79, 'پردیس هنرهای زیبا', 'UNIVERSITY OF TEHRAN   •   FINE ARTS', '#125354');
  for (const u of [-8.52, -5.38, -2.29]) {
    box('iron', u, 3.47, -4.84, .19, .16, 3.29);
    box('light', u, 3.4, -4.84, .124, .074, 1.83);
    flat('lampPool', u, -4.13, 6, 6, .172);
  }
  for (let i = 0; i < 2; i++) {
    const u = -7.91 + 4.98 * i;
    solid(u, -6.32, 2.46, .21);
    box('umber', u, .34, -6.32, 2.46, 2.38, .21);
    b.quad('fineArtsStudy', p(u - 1.13, .43, -6.19), p(u + 1.13, .43, -6.19),
      p(u + 1.13, 2.63, -6.19), p(u - 1.13, 2.63, -6.19), .5, 1, i / 2);
  }
  // The model case sits clear of the main path and the open end bays.
  solid(-6.3, -4.24, 3.35, 1.18);
  box('metal', -6.3, .11, -4.24, 2.94, .81, .89);
  box('bronze', -6.3, .92, -4.24, 3.35, .092, 1.18);
  for (let i = 0; i < 8; i++) {
    const u = -7.56 + i * .354, h = .645 - i * .058;
    box('ivory', u, 1, -4.33, .319, h, .59);
    box('teal', u, .884 + h, -4.02, .269, .067, .05);
    box('ivory', u, 1 + h, -4.3, .36, .051, .68);
  }
  box('clear', -6.3, 1.01, -4.24, 3.26, .83, 1.12);
}

function court(root, b) {
  // The surveyed 504821829/526862491 loop is already paved, planted and
  // occupied by campus pedestrians. Work on its inner lawn; the east spur
  // meets path 504821832 at the west wall of building 281565611.
  const f = frame(root, b, -286, -261, .344);
  const { flat, solid, box } = f;
  flat('pavers', -2, 8.6, 3.16, 17.2, .138, 2.43);
  flat('walk', 3.94, 1.04, 27.1, 2.91, .146, 3.4);
  for (const s of sides) {
    flat('teal', -2 + s * 1.47, 9.71, .089, 14.91, .156);
    flat('teal', 3.93, 1.04 + s * 1.34, 27.04, .077, .16);
    planter(f, -2 + s * 5.23, 6.4, 4.57, .95);
    for (const v of [3.4, 9.54, 14.57]) {
      const u = -2 + s * 1.82;
      solid(u, v, .23, .23);
      box('metal', u, .07, v, .21, .59, .21);
      box('light', u, .66, v, .19, .132, .19);
      box('bronze', u, .79, v, .237, .053, .237);
      flat('lampPool', u, v, 5.5, 5.5, .174);
    }
  }
  exhibition(f);
  sculpture(f);
  const main = frame(root, b, -262.88, -268.19, .344 - Math.PI / 2);
  main.box('glass', 0, .08, .35, 4.54, 2.99, .22);
  main.solid(0, .28, 4.56, .54);
  for (const s of sides) {
    main.box('faience', s * 2.57, .1, .41, .67, 3.63, .63);
    main.solid(s * 2.57, .4, .68, .64);
    main.box('light', s * 1.69, 3.04, .92, .79, .046, .125);
  }
  for (let i = -2; i <= 2; i++) main.box('bronze', i * 1.08, .08, .5, .093, 3, .072);
  main.box('teal', 0, 3.08, .81, 6.15, .95, 1.66);
  main.sign(0, 3.55, 1.67, 5.47, .83, 'ساختمان مرکزی دانشگاه تهران', 'CENTRAL BUILDING', '#12464c');
  main.flat('lampPool', 0, 1, 7, 7, .191);
  const arch = frame(root, b, -287.4, -290.26, .352);
  arch.box('bronze', 0, 3.71, .46, 9.12, 1.27, .47);
  arch.sign(0, 4.35, .72, 8.87, 1.17, 'گروه‌های معماری و شهرسازی', 'ARCHITECTURE & PLANNING', '#23495a');
}

function awning({ b, xy, p }, u, w, key) {
  const stripe = w / 13;
  for (let j = 0; j < 13; j++) {
    const a = u - w / 2 + j * stripe, t = a + stripe, color = j % 2 ? 'ivory' : key;
    b.quad(color, p(a, 2.85, 1.87), p(t, 2.85, 1.87), p(t, 3.26, .41), p(a, 3.26, .41));
    b.wall(color, xy(a, 1.87), xy(t, 1.87), 2.66, .194);
  }
  for (const s of sides) {
    const x = u + s * (w / 2 - .09);
    beam(b, 'bronze', p(x, 2.34, .58), p(x, 2.85, 1.85), .047);
  }
}

function shop(f, w, color, fa, en, bg) {
  const { box, flat, sign, solid } = f;
  solid(0, .28, w, .56);
  box('umber', 0, .04, .13, w, 3.64, .29);
  box('glass', 0, .16, .293, w - .15, 3.15, .076);
  box(color, 0, 3.25, .48, w + .03, 1.11, .96);
  for (const y of [3.23, 4.33]) box('bronze', 0, y, .49, w + .09, .09, 1.06);
  sign(0, 3.82, .99, w * .81, .95, fa, en, bg);
  for (const s of sides) {
    const u = s * (w / 4 + .54), width = w / 2 - 1.08;
    for (const x of [1.05, w / 2 - .12]) box(color, s * x, .09, .45, .22, 3.16, .47);
    box('bronze', s * .115, 1.01, .428, .044, .69, .075);
    box('bronze', u, .13, .48, width, .37, .44);
    box('goldLight', u, 2.97, .68, width - .42, .059, .16);
    awning(f, u, width, color);
  }
  box('bronze', 0, .08, .39, .061, 2.62, .08);
  box('bronze', 0, 2.67, .39, 2.07, .078, .08);
  flat('lampPool', 0, 1.41, w, 6, .192);
  flat('shadow', 0, .72, w * 1.3, 4.1, .169);
}

function bookCity(root, b) {
  // The Daneshgah Book City POI (-194,-302) falls inside an infill lot;
  // keep its shell and dress the 9.49 m edge [-196,-294] to [-187,-297].
  const f = frame(root, b, -191.5, -295.5, Math.atan2(3, 9));
  const { xy, p, box, flat, solid } = f;
  shop(f, 9.48, 'cherry', 'شهر کتاب دانشگاه', 'BOOK CITY   •   DANESHGAH', '#841c29');
  const bindings = ['teal', 'ivory', 'orange', 'red', 'enamelBlue', 'stoneRose', 'lemon', 'plum', 'jade'];
  for (const s of sides) {
    const u = s * 2.88;
    box('umber', u, .48, .37, 3.46, 2.45, .04);
    for (let j = 0; j < 5; j++) {
      const y = .49 + j * .462;
      box('bronze', u, y, .55, 3.49, .063, .36);
      for (let i = 0; i < 21; i++) {
        const k = (j * 17 + i * 7 + s + 5) % bindings.length;
        const x = u - 1.53 + .153 * i, h = .234 + .122 * Math.abs(Math.sin(k + i * j));
        box(bindings[k], x, y + .064, .503, .138, h, .195);
        if (k % 3) box('ivory', x, y + h, .61, .098, .023, .017);
      }
    }
    b.wall('clear', xy(u - 1.72, .745), xy(u + 1.72, .745), .49, 2.45);
    // Both open books stand proud of the fascia.
    for (const dir of sides) {
      const x = 4.25 * s;
      for (let i = 0; i < 3; i++)
        beam(b, 'goldLight', p(x, 3.51 + .115 * i, 1), p(x + dir * .33, 3.64 + .14 * i, 1.1), .07, .068);
    }
    planter(f, 4.25 * s, 1.48, .88, .81);
  }
  // Travertine fins and inset bronze casements over the red canopy.
  box('cladding', 0, 4.37, .065, 9.48, 7.61, .145);
  for (const y of [4.94, 8.44]) {
    box('glass', 0, y, .158, 8.88, 2.33, .061);
    box('bronze', 0, y + 1.72, .22, 8.88, .07, .079);
    box('cladding', 0, y - .17, .27, 9.5, .169, .61);
    for (let i = -4; i <= 4; i++) box('bronze', 1.047 * i, y, .21, .061, 2.34, .09);
  }
  for (let i = -2; i <= 2; i++) box('cladding', 2.265 * i, 4.4, .31, .29, 7.58, .54);
  box('metal', 0, 11.83, .154, 9.53, .24, .93);
  // A low book cart; the centre door and the tactile strip stay open.
  solid(-2.51, 1.52, 2.07, .73);
  for (const x of [-3.34, -1.68]) box('iron', x, .142, 1.52, .11, .71, .59);
  box('umber', -2.51, .84, 1.52, 2.07, .13, .73);
  for (let i = 0; i < 5; i++)
    for (let j = 0; j <= (i * 3) % 5; j++)
      box(bindings[(2 * i + j) % 9], -3.27 + i * .38, .975 + j * .058, 1.51, .32, .055, .55);
  flat('shadow', -2.51, 1.52, 3.14, 1.63, .171);
  const post = frame(root, b, ...xy(-5.08, 4.92), 1.05);
  post.solid(0, 0, .1, .1);
  post.box('metal', 0, .08, 0, .096, 2.99, .096);
  post.box('steel', 0, 2.3, 0, 2.51, .76, .11);
  post.sign(0, 2.68, .073, 2.43, .69, 'بزرگمهر', 'Bozorgmehr', '#174c89');
}

function cafe(f, color, fa, en, bg) {
  const { box, flat, solid } = f;
  shop(f, 7.55, color, fa, en, bg);
  for (const s of sides) {
    const u = 2.43 * s;
    box('bronze', u, .5, .42, .066, 2.73, .12);
    box('goldLight', u, 2.41, .56, .28, .18, .24);
    solid(u, 1.59, 1.87, .77);
    flat('shadow', u, 1.59, 2.86, 1.7, .173);
    box('metal', u, .14, 1.59, .119, .72, .119);
    box('umber', u, .84, 1.59, .71, .082, .77);
    box('ivory', u, .92, 1.59, .13, .117, .13);
    for (const dir of sides) {
      const x = u + dir * .69;
      for (const l of sides) box('iron', x, .14, 1.59 + .19 * l, .32, .412, .05);
      box(color, x, .55, 1.59, .47, .079, .48);
      box(color, x + dir * .204, .61, 1.59, .064, .43, .46);
    }
  }
}

// Vesal elevation of the mapped 24 m Alborz Hotel, between (-56,-346)
// and (-60,-360). The porte-cochère opens onto the existing foot crossing.
function alborz(root, b) {
  const f = frame(root, b, -58, -353, Math.atan2(14, -4));
  const { solid, flat, box, sign } = f;
  flat('walk', -.5, 2.75, 23.4, 5.86, .129, 3.7);
  box('glass', 0, .08, .1, 14.45, 4.35, .23);
  solid(0, .19, 14.45, .41);
  for (let i = -6; i <= 6; i++) box('bronze', i * 1.16, .08, .24, .079, 4.29, .146);
  for (const s of sides) {
    const x = s * 4.15;
    box('cladding', x, .07, 3.21, .42, 3.84, .48);
    box('bronze', x, .09, 3.21, .49, .51, .54);
    solid(x, 3.21, .52, .55);
    planter(f, s * 5.73, 1.57, 2.13, 1);
    box('light', 2.29 * s, 3.78, 1.94, .13, .097, 2.95);
  }
  box('metal', 0, 3.83, 1.92, 9.94, .99, 4);
  box('bronze', 0, 4.82, 1.92, 10.04, .135, 4.11);
  sign(0, 4.36, 3.95, 6.37, .97, 'هتل البرز', 'A L B O R Z    H O T E L', '#273240', '#ffe1a3');
  flat('lampPool', 0, 2.53, 14.65, 9.4, .178);
  for (const u of [-6.91, -4.43, 4.43, 6.91]) box('cladding', u, 4.44, .23, .42, 19.63, .67);
  for (let i = 0; i < 6; i++) {
    const y = 5.13 + i * 3.12;
    box('glass', 0, y, .09, 8.43, 2.54, .23);
    box('bronze', 0, y - .19, .22, 8.52, .22, .58);
    for (let j = -2; j <= 2; j++) box('steel', j * 1.46, y, .26, .086, 2.54, .11);
  }
  box('metal', 0, 23.77, .23, 14.55, .4, 1.12);
}

function pavement(f, side, from, to, crossing, trees, lamps) {
  const { b, xy, flat, box, solid } = f;
  const u = (from + to) / 2, l = to - from;
  flat('walk', u, side * 7.59, l, 6.18, .137, 3.72);
  flat('tactile', u, side * 7.13, l, .34, .151, .36);
  for (let a = from, i = 0; a < to; a += 1.64, i++) {
    const w = Math.min(1.64, to - a);
    flat('sump', a + w / 2, side * 4.77, w, .36, .148, 1);
    if (Math.abs(a + w / 2 - crossing) < 1.88) continue;
    box(i % 2 ? 'curbo' : 'curb', a + w / 2, .029, side * 4.51, w, .162, .178);
  }
  for (let j = -12; j <= 12; j++) flat('steel', crossing + .13 * j, side * 4.77, .089, .43, .154);
  for (const x of trees) {
    const v = side * 5.73;
    flat('earth', x, v, 1.52, 1.16, .15);
    b.tree(...xy(x, v), 6.76 + Math.sin(x), 'plane', .151);
    solid(x, v, .29, .29);
  }
  for (const x of lamps) {
    const v = side * 5.31;
    solid(x, v, .21, .21);
    box('metal', x, .11, v, .131, 5.86, .131);
    box('rail', x, .11, v, .24, .81, .24);
    box('metal', x, 5.93, side * 4.93, .26, .12, 1.65);
    box('light', x, 5.86, side * 4.58, .21, .077, .82);
    flat('lampPool', x, v, 11, 11, .185);
  }
}

function bozorgmehr(root, b) {
  // Class 4, nine metres. Keep the existing asphalt and leave breaks for
  // Roya (class 2) and Osku (class 3) on the south side of the street.
  const points = [[-208, -279], [-172, -291], [-135, -303], [-40, -336]];
  for (let i = 0; i < 3; i++) {
    const [x, z] = points[i], [t, r] = points[i + 1];
    const f = frame(root, b, x, z, Math.atan2(z - r, t - x));
    const l = Math.hypot(t - x, r - z), crossing = [27.47, 31.7, 86][i];
    pavement(f, -1, i ? 0 : 4.7, i === 2 ? l - 5.61 : l, crossing,
      [[11.7, 33], [10, 23], [12, 27, 38, 51, 62, 78, 91]][i], [[30.5], [18], [21, 49, 74]][i]);
    pavement(f, 1, [4.7, 3, 3.71][i], l - [2.78, 3.76, 5.52][i], crossing,
      [[8.9, 21.3], [8, 24], [16, 29, 42, 57, 70, 81, 92]][i], [[23], [14], [24, 53, 76]][i]);
    for (let j = -4; j <= 4; j++) f.flat('wear', crossing, j * .989, 3.16, .45, .068);
  }
}

export function build(root, b) {
  solids.length = 0;
  studies();
  court(root, b);
  bozorgmehr(root, b);
  bookCity(root, b);
  cafe(frame(root, b, -191.4, -273.35, Math.PI + Math.atan2(6, 16)),
    'teal', 'کافه چترنگ', 'NOMAD CAFÉ', '#0d504b');
  cafe(frame(root, b, -174.5, -279.5, Math.PI + Math.atan2(3, 9)),
    'earth', 'کافه گلدون', 'GOLDUN CAFÉ', '#643b2c');
  alborz(root, b);
}
