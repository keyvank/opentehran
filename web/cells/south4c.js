// Opposite sides of the divided avenue north of Azarbaijan. Site pins are
// from search.gz; the storefronts follow the nearest street-facing lot edges.
import { beam } from '../architecture.js';
import { graphic, lambert, mats } from '../scenery.js';

export const cells = [
  {
    id: 'R132-C126',
    name: 'Viro Café · Bank Maskan',
    view: [-706.45, 679.45, 1.305, 0.18],
    walk: [[-701.4, 671.9], [-700.4, 682.8], [-698.8, 699], [-697.2, 714],
      [-697.5, 725], [-697.1, 733.8], [-687.3, 735.05]],
    sites: [[-696, 678], [-684, 684], [-689, 730]],
    notes: 'Follow the café terrace and the turquoise windows of Iran Insurance south to Bank Maskan’s orange portico at Azarbaijan.',
  },
  {
    id: 'R132-C125',
    name: 'Aria Auto Glass · Auto Sepid',
    view: [-745.5, 597, -2.811, 0.105],
    walk: [[-742.1, 604.3], [-750.95, 605.34], [-750.29, 611.13]],
    sites: [[-749, 604], [-740, 576], [-734, 653]],
    notes: 'Opposite the Azizi showroom, walk past the windscreen stands into Aria’s open fitting bay, with Auto Sepid farther south on the avenue.',
  },
];

const sides = [-1, 1];
const solids = [];
export function blocked(x, z, drive = false) {
  if (x < -760 || x > -680 || z < 572 || z > 738) return false;
  const pad = drive ? 0.78 : 0.1;
  for (const [a, t, c, s, w, d] of solids) {
    const dx = x - a, dz = z - t;
    if (Math.abs(dx * c + dz * s) < w + pad && Math.abs(dz * c - dx * s) < d + pad) return true;
  }
  return false;
}

const signs = {
  viro: ['کافه ویرو', 'V I R O    •    C A F É', '#123f3a', '#ffdf9e'],
  iran: ['بیمه ایران', 'IRAN INSURANCE', '#10598a', '#ffffff'],
  maskan: ['بانک مسکن', 'BANK MASKAN', '#ce4d12', '#fff9ed'],
  atm: ['خودپرداز', 'ATM', '#fdf7ed', '#bd4313'],
  aria: ['شیشه اتومبیل آریا', 'ARIA   /   AUTO GLASS', '#102957', '#f5fcff'],
  sepid: ['اتو سپید', 'AUTO  SEPID', '#f3f5ed', '#223b57'],
  azizi: ['نمایشگاه اتومبیل عزیزی قناد', 'AZIZI GHANNAD   •   MOTORS', '#27252c', '#ffc87c'],
  menu: ['اسپرسو    •    لاته    •    کیک', 'ESPRESSO    /    LATTE    /    CAKE', '#272526', '#f7e6bf'],
};
const keys = Object.keys(signs);
function signSheet() {
  const map = graphic(1536, 768, (ctx) => {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    keys.forEach((key, i) => {
      const [fa, en, bg, ink] = signs[key];
      ctx.save();
      ctx.translate((i % 2) * 768, Math.floor(i / 2) * 192);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 768, 192);
      ctx.fillStyle = ctx.strokeStyle = ink;
      ctx.lineWidth = 3;
      if (key === 'viro' || key === 'azizi') {
        ctx.strokeRect(12, 10, 744, 172);
        for (const x of [38, 730]) {
          ctx.beginPath();
          ctx.arc(x, 96, 7, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.direction = 'rtl';
      ctx.font = 'bold 86px Vazir';
      ctx.fillText(fa, 384, 68, 685);
      ctx.direction = 'ltr';
      ctx.font = 'bold 40px Inter, sans-serif';
      ctx.fillText(en, 384, 149, 690);
      ctx.restore();
    });
  });
  return lambert(0xffffff, map, { emissiveMap: map, emissive: 0x9b8973 });
}

// u follows the shop from viewer's left to right, v points into the street.
// The same frame locates the furniture and its pedestrian / vehicle bounds.
function front(b, x, z, dx, dz) {
  const length = Math.hypot(dx, dz), c = dx / length, s = dz / length;
  const pt = (u, v) => [x + c * u - s * v, z + s * u + c * v];
  const p = (u, y, v) => [x + c * u - s * v, y, z + s * u + c * v];
  const solid = (u, v, w, d) => solids.push([...pt(u, v), c, s, w / 2, d / 2]);
  function face(key, u, y, v, w, h, repeat = 0) {
    b.wall(key, pt(u - w / 2, v), pt(u + w / 2, v), y, h, repeat ? w / repeat : 1, repeat ? h / repeat : 1);
  }
  function label(key, u, y, v, w, h) {
    const i = keys.indexOf(key), l = (i % 2) / 2 + 0.002, r = l + 0.496;
    const t = 0.997 - Math.floor(i / 2) / 4, bottom = t - 0.244;
    face('south4cPrint', u, y, v, w, h);
    b.parts.south4cPrint.uv.splice(-8, 8, l, bottom, r, bottom, r, t, l, t);
  }
  function box(key, u, y, v, w, h, d) {
    const l = u - w / 2, r = u + w / 2;
    beam(b, key, p(l, y + h / 2, v), p(r, y + h / 2, v), d, h);
    for (const i of [l, r]) b.wall(key, pt(i, v - d / 2), pt(i, v + d / 2), y, h);
  }
  function floor(key, u, y, v, w, d, rep = 0) {
    const l = u - w / 2, r = u + w / 2, a = v + d / 2, t = v - d / 2;
    b.quad(key, p(l, y, a), p(r, y, a), p(r, y, t), p(l, y, t), rep ? w / rep : 1, rep ? d / rep : 1);
  }
  return { b, p, pt, solid, face, label, box, floor };
}

function doors({ box, face }, v, trim) {
  face('glass', 0, 0.14, v, 2.14, 2.77);
  for (const u of [-1.06, 0, 1.06]) box(trim, u, 0.14, v + 0.03, 0.08, 2.78, 0.1);
  for (const y of [0.26, 2.46]) box(trim, 0, y, v + 0.04, 2.12, 0.085, 0.13);
  for (const s of sides) box('steel', 0.16 * s, 0.97, v + 0.12, 0.044, 0.64, 0.09);
}

function table({ b, p, box, solid }, u) {
  const v = 2.04;
  solid(u, v, 1.94, 0.88);
  box('iron', u, 0.13, v, 0.44, 0.05, 0.44);
  box('bronze', u, 0.18, v, 0.096, 0.65, 0.096);
  const rim = (i, y) => p(u + Math.cos(i * Math.PI / 6) * 0.41, y, v + Math.sin(i * Math.PI / 6) * 0.41);
  for (let i = 0; i < 12; i++) {
    b.quad('bronze', rim(i, 0.82), rim(i + 1, 0.82), rim(i + 1, 0.89), rim(i, 0.89));
    if (!(i % 2)) b.quad('ivory', p(u, 0.89, v), rim(i + 2, 0.89), rim(i + 1, 0.89), rim(i, 0.89));
  }
  for (const s of sides) {
    const x = u + 0.68 * s;
    for (const t of sides) box('iron', x, 0.13, v + t * 0.18, 0.36, 0.45, 0.032);
    box('earth', x, 0.58, v, 0.46, 0.055, 0.45);
    for (const t of sides) box('bronze', x + s * 0.208, 0.62, v + t * 0.19, 0.04, 0.45, 0.04);
    for (const y of [0.88, 1]) box('teal', x + s * 0.21, y, v, 0.05, 0.08, 0.44);
    box('ivory', u + s * 0.22, 0.9, v, 0.11, 0.098, 0.11);
    box('umber', u + s * 0.22, 0.999, v, 0.085, 0.006, 0.085);
  }
}

function viro(b) {
  // West wall of the 24 m infill block, (-697,671) to (-696,683).
  const g = front(b, -696.5, 677, 1, 12);
  const { p, pt, box, face, solid, floor, label } = g;
  floor('pavers', 0, 0.126, 2.77, 13.7, 5.57, 2.6);
  floor('porcelain', 0, 0.144, 1.51, 11.98, 3.03, 1.55);
  solid(0, 0.48, 12, 1.12);
  box('umber', 0, 0, 0.19, 12, 4.65, 0.46);
  doors(g, 0.91, 'bronze');
  for (const s of sides) {
    const u = s * 3.49;
    // Warm counter light, packets of beans and a menu visible through the glass.
    face('slate', u, 0.64, 0.44, 4.36, 2.27);
    for (const y of [0.93, 1.4]) {
      box('earth', u, y, 0.61, 4.23, 0.067, 0.31);
      for (let i = -4; i <= 4; i++) {
        const x = u + i * 0.433;
        const key = ['brick', 'stoneRose', 'teal'][(i + 4 + (y > 1 ? 1 : 0)) % 3];
        box(key, x, y + 0.067, 0.63, 0.24, 0.305, 0.15);
        face('ivory', x, y + 0.15, 0.713, 0.145, 0.11);
      }
    }
    label('menu', u, 1.93, 0.49, 2.44, 0.56);
    for (const t of sides) {
      const x = u + t * 1.62;
      box('bronze', x, 2.18, 0.71, 0.03, 0.55, 0.03);
      box('goldLight', x, 2.02, 0.71, 0.22, 0.24, 0.22);
      box('bronze', x, 2.26, 0.71, 0.31, 0.085, 0.31);
    }
    face('clear', u, 0.74, 0.87, 4.42, 2.02);
    for (const i of [-2, -1, 1, 2]) box('bronze', u + i * 1.13, 0.14, 0.92, 0.077, 2.78, 0.14);
    face('faience', u, 0.14, 0.92, 4.47, 0.68, 0.68);
    box('stoneRose', u, 0.78, 0.89, 4.58, 0.094, 0.38);
    // Ribbed quarter-round awnings with separate hanging hems.
    for (let j = -5; j <= 5; j++) {
      const x = u + j * 0.417, cloth = j % 2 ? 'ivory' : 'rail';
      const arc = (side, a) => p(x + side * 0.209, 2.59 + 0.73 * Math.cos(a), 0.86 + 1.87 * Math.sin(a));
      for (let k = 0; k < 4; k++) {
        const a = k * Math.PI / 8, t = a + Math.PI / 8;
        b.quad(cloth, arc(-1, t), arc(1, t), arc(1, a), arc(-1, a));
      }
      face(cloth, x, 2.4, 2.73, 0.417, 0.195);
    }
    table(g, u);
    box('brick', 5.26 * s, 0.14, 2.09, 0.85, 0.44, 0.85);
    box('stoneRose', 5.26 * s, 0.54, 2.09, 0.92, 0.105, 0.92);
    b.tree(...pt(5.26 * s, 2.09), 2.58, 'cypress', 0.65);
    solid(5.26 * s, 2.09, 0.92, 0.92);
  }
  box('rail', 0, 2.78, 0.58, 12.02, 1.88, 1.02);
  label('viro', 0, 3.35, 1.108, 5.63, 1.26);
  for (const u of [-4.56, 4.56]) {
    b.quad('goldLight', p(u - 0.28, 3.75, 1.12), p(u + 0.28, 3.75, 1.12),
      p(u + 0.4, 4.15, 1.12), p(u - 0.4, 4.15, 1.12));
    box('bronze', u, 3.65, 1.17, 1.04, 0.07, 0.16);
    for (const t of [3.87, 4.07]) face('goldLight', u + 0.44, t, 1.13, 0.24, 0.045);
    face('goldLight', u + 0.56, 3.87, 1.13, 0.044, 0.245);
  }
  // Three recessed fanlights over the shop.
  face('bond', 0, 4.66, 0.18, 12, 3.53, 1.53);
  for (const u of [-3.96, 0, 3.96]) {
    const arc = (i, r, v) => p(u + r * Math.cos(i * Math.PI / 12), 6.23 + r * Math.sin(i * Math.PI / 12), v);
    face('glass', u, 4.98, 0.21, 2.68, 1.25);
    for (let i = 0; i < 12; i++) {
      b.quad('stoneRose', arc(i, 1.34, 0.39), arc(i + 1, 1.34, 0.39), arc(i + 1, 1.53, 0.39), arc(i, 1.53, 0.39));
      if (!(i % 2)) b.quad('glass', p(u, 6.23, 0.21), arc(i, 1.34, 0.21), arc(i + 1, 1.34, 0.21), arc(i + 2, 1.34, 0.21));
      if (i === 3 || i === 9) beam(b, 'bronze', p(u, 6.23, 0.31), arc(i, 1.34, 0.31), 0.068);
    }
    box('bronze', u, 6.22, 0.31, 0.068, 1.35, 0.068);
    for (const x of [-1.43, 0, 1.43]) box('rail', u + x, 4.87, 0.29, 0.15, 1.37, 0.25);
    box('bronze', u, 6.19, 0.32, 2.93, 0.082, 0.24);
  }
  for (const y of [4.67, 8.15]) box('stoneRose', 0, y, 0.51, 12.1, 0.19, 1.28);
}

function offices(b) {
  const iran = front(b, -693.5, 693, 1, 12);
  iran.floor('pavers', 0, 0.12, 3.32, 13.2, 6.71, 2.7);
  iran.box('teal', 0, 0, 0.19, 12, 4.3, 0.45);
  iran.solid(0, 0.3, 12, 0.74);
  iran.face('glass', 0, 0.32, 0.44, 11.64, 2.53);
  doors(iran, 0.48, 'steel');
  for (const s of sides) {
    for (let i = 0; i < 5; i++) iran.box('jade', s * (1.24 + i * 1.14), 0.26, 0.54, 0.092, 2.73, 0.26);
    iran.box('ivory', s * 3.53, 0.53, 2.37, 2.23, 0.108, 0.51);
    for (const t of sides) iran.box('metal', s * 3.53 + t * 0.84, 0.11, 2.37, 0.105, 0.42, 0.48);
    iran.solid(s * 3.53, 2.37, 2.23, 0.52);
  }
  iran.box('enamelBlue', 0, 2.89, 0.59, 12.08, 1.4, 0.69);
  iran.label('iran', 0, 2.93, 0.95, 5.6, 1.3);

  // Maskan's short south face runs from (-696,731) to (-685,733).
  const bank = front(b, -690.5, 732, 11, 2);
  const { box, label, face, solid, floor, p } = bank;
  floor('sidewalk', 0, 0.124, 1.77, 11.23, 3.58, 3.2);
  box('cladding', 0, 0, 0.19, 11.11, 5.17, 0.43);
  solid(0, 0.54, 11.13, 1.1);
  face('glass', 0, 0.23, 0.48, 10.77, 2.82);
  doors(bank, 0.9, 'steel');
  for (const s of sides) {
    for (const x of [1.32, 5.34]) box('ivory', x * s, 0.14, 0.67, 0.34, 3.07, 0.88);
    for (let i = 0; i < 5; i++) face('steel', 3.32 * s, 1.13 + i * 0.08, 0.51, 3.74, 0.036);
    box('steel', 1.72 * s, 0.1, 1.67, 0.13, 0.83, 0.13);
    box('orange', 1.72 * s, 0.78, 1.67, 0.14, 0.089, 0.14);
    solid(1.72 * s, 1.67, 0.16, 0.16);
  }
  box('orange', 0, 2.93, 0.76, 11.09, 1.5, 1.57);
  label('maskan', 0, 2.99, 1.56, 6.29, 1.36);
  for (const x of [-4.37, 4.37]) for (const s of sides) {
    beam(b, 'white', p(x, 4.19, 1.62), p(x + s * 0.72, 3.69, 1.62), 0.12, 0.16);
    box('white', x + s * 0.48, 3.18, 1.62, 0.13, 0.71, 0.12);
  }
  box('steel', 3.42, 0.13, 0.96, 1.46, 2.26, 0.82);
  solid(3.42, 1.18, 1.48, 0.42);
  label('atm', 3.42, 1.94, 1.39, 1.4, 0.41);
  face('slate', 3.42, 0.98, 1.38, 1.16, 0.91);
  face('azure', 3.27, 1.26, 1.396, 0.64, 0.43);
  for (const y of [1.34, 1.49]) face('white', 3.27, y, 1.405, 0.39, 0.039);
  box('metal', 3.42, 0.93, 1.49, 1.05, 0.09, 0.35);
  face('iron', 3.42, 0.67, 1.385, 0.74, 0.093);
}

// Curved windscreens: four trapezoids give the glass a shallow crown. The
// gasket, reflected stripe and tilted upper edge also read from the street.
function windscreen({ b, p }, u, y, v, rake) {
  const edge = (i, t) => p(u + i * (0.418 - 0.065 * t), y + 0.69 * t, v - rake * t - i * i * 0.034);
  for (let i = -2; i < 2; i++) {
    b.quad('teal', edge(i, 0), edge(i + 1, 0), edge(i + 1, 0.71), edge(i, 0.71));
    b.quad('jade', edge(i, 0.71), edge(i + 1, 0.71), edge(i + 1, 0.83), edge(i, 0.83));
    b.quad('azure', edge(i, 0.83), edge(i + 1, 0.83), edge(i + 1, 1), edge(i, 1));
    for (const t of [0, 1]) beam(b, 'iron', edge(i, t), edge(i + 1, t), 0.049, 0.054);
  }
  for (const i of [-2, 2]) beam(b, 'iron', edge(i, 0), edge(i, 1), 0.056);
}

function fittingBay(g) {
  const { b, box, solid, face, p, floor } = g;
  // A white compact with an exposed replacement screen and two suction cups.
  solid(0, -2.17, 2.05, 4.18);
  floor('shadow', 0, 0.16, -2.17, 3.35, 5.5);
  box('white', 0, 0.45, -2.16, 1.83, 0.57, 4.04);
  box('white', 0, 1.02, -0.85, 1.8, 0.105, 1.37);
  box('glass', 0, 1, -2.95, 1.48, 0.78, 2.03);
  box('white', 0, 1.78, -2.93, 1.53, 0.1, 2.13);
  windscreen(g, 0, 1.1, -1.37, 0.59);
  box('iron', 0, 0.5, -0.107, 1.82, 0.15, 0.11);
  face('slate', 0, 0.71, -0.119, 0.88, 0.24);
  for (const y of [0.76, 0.85, 0.94]) face('steel', 0, y, -0.105, 0.84, 0.027);
  face('white', 0, 0.52, -0.043, 0.53, 0.13);
  face('trainBlue', -0.222, 0.52, -0.032, 0.074, 0.13);
  for (const s of sides) {
    box('fluorescent', s * 0.675, 0.77, -0.125, 0.39, 0.17, 0.061);
    box('orange', s * 0.85, 0.76, -0.084, 0.067, 0.17, 0.03);
    box('white', s * 0.89, 1.13, -1.97, 0.31, 0.156, 0.18);
    box('white', s * 0.75, 1, -2.75, 0.06, 0.79, 0.11);
    beam(b, 'white', p(s * 0.833, 1.09, -1.5), p(s * 0.73, 1.8, -2.07), 0.083);
    for (const v of [-0.86, -3.49]) {
      const rim = (i, r = 0.32, x = 0.951) =>
        p(x * s, 0.46 + r * Math.cos(i * Math.PI / 6), v + r * Math.sin(i * Math.PI / 6));
      for (let i = 0; i < 12; i++) {
        b.quad('iron', rim(i), rim(i + 1), rim(i + 1, 0.32, 0.7), rim(i, 0.32, 0.7));
        b.quad('iron', rim(i), rim(i + 1), rim(i + 1, 0.193), rim(i, 0.193));
        if (!(i % 2)) b.quad('steel', rim(i, 0), rim(i, 0.193), rim(i + 1, 0.193), rim(i + 2, 0.193));
      }
    }
    for (const x of [0.21, 0.45]) box('iron', s * x, 1.38, -1.6, 0.13, 0.12, 0.155);
    box('orange', s * 0.33, 1.45, -1.506, 0.32, 0.06, 0.094);
  }
}

function aria(b) {
  // The pin (-749,604) is at the kerb. Set the open workshop back parallel
  // to the (-797,606) → (-729,598) road, stopping short of the service lane.
  const g = front(b, -749.1, 607.4, -68, 8);
  const { p, box, solid, face, floor, label } = g;
  floor('sidewalk', 0, 0.124, 1.57, 15.62, 3.31, 3.7);
  floor('porcelain', 0, 0.138, -2.52, 14.41, 5.32, 2.65);
  box('cladding', 0, 0, -5.23, 14.53, 4.96, 0.21);
  solid(0, -5.23, 14.53, 0.21);
  box('slate', 0, 4.91, -2.46, 14.9, 0.31, 5.92);
  for (const s of sides) {
    box('cladding', s * 7.15, 0, -2.53, 0.24, 5, 5.19);
    solid(s * 7.15, -2.53, 0.24, 5.19);
    for (const x of [2.78, 7.09]) {
      box('cobalt', x * s, 0.04, 0, 0.32, 4.45, 0.36);
      solid(x * s, 0, 0.32, 0.36);
      for (let i = 0; i < 4; i++) {
        const y = 0.19 + i * 0.26;
        beam(b, 'lemon', p(x * s - 0.16, y, 0.19), p(x * s + 0.16, y + 0.14, 0.19), 0.04, 0.12);
      }
    }
    floor('yellow', 1.32 * s, 0.153, -1.86, 0.082, 5.69);
    box('azure', s * 4.97, 0.08, -4.92, 4.11, 3.21, 0.23);
    solid(s * 4.97, -4.92, 4.11, 0.23);
    // Slotted racks, staggered replacement screens and tyre stops.
    for (const v of [0.67, -2.47]) {
      const u = s * 5.2;
      box('iron', u, 0.14, v, 2.6, 0.18, 1.01);
      solid(u, v, 2.62, 1.04);
      for (const t of sides) {
        const x = u + 1.03 * t;
        beam(b, 'steel', p(x, 0.31, v + 0.42), p(x, 1.34, v - 0.24), 0.074);
        box('steel', x, 0.31, v - 0.28, 0.077, 1.03, 0.075);
      }
      for (let j = 0; j < 3; j++) windscreen(g, u, 0.37 + 0.22 * j, v + 0.48 - 0.24 * j, 0.32);
    }
    for (const v of [-3.8, -1.16]) {
      box('fluorescent', s * 3.47, 3.47, v, 5.32, 0.063, 0.119);
      for (const x of [1.32, 5.62]) box('metal', s * x, 3.53, v, 0.024, 1.41, 0.024);
    }
    box('metal', s * 6.81, 0.11, 1.08, 0.15, 0.88, 0.15);
    box('lemon', s * 6.81, 0.78, 1.08, 0.169, 0.12, 0.169);
    solid(s * 6.81, 1.08, 0.17, 0.17);
  }
  face('enamelBlue', 0, 0.16, -5.102, 5.92, 3.4);
  box('cherry', 0, 0.14, -4.78, 3.29, 1.46, 0.59);
  solid(0, -4.78, 3.29, 0.59);
  for (let i = 0; i < 6; i++) face('steel', 0, 0.47 + i * 0.2, -4.47, 2.96, 0.049);
  fittingBay(g);
  // The lifted roller curtain frames the work bay below the blue light box.
  face('shutter', 0, 2.94, -0.1, 14.06, 0.82, 2);
  box('steel', 0, 2.89, -0.1, 14.06, 0.093, 0.16);
  box('cobalt', 0, 3.51, 0.12, 14.61, 1.63, 0.67);
  label('aria', 0, 3.54, 0.477, 7.78, 1.57);
  for (const y of [3.48, 5.14]) box('azure', 0, y, 0.26, 14.88, 0.083, 0.86);
  for (const x of [-5.47, 5.47]) {
    windscreen(g, x, 3.96, 0.75, 0.073);
    beam(b, 'white', p(x - 0.54, 4.04, 0.78), p(x + 0.34, 4.47, 0.78), 0.06, 0.079);
  }
  for (let i = -4; i <= 4; i++) box('metal', i * 1.72, 5.21, -2.51, 0.065, 0.12, 5.66);
}

function showrooms(b) {
  // Sepid follows the east wall of the mapped 3 m high corner lot.
  for (const [g, id, w, trim] of [
    [front(b, -732, 648.5, -2, -15), 'sepid', 15.04, 'white'],
    [front(b, -750, 591, 12, -2), 'azizi', 12.08, 'umber'],
  ]) {
    g.solid(0, 0.25, w, 0.64);
    g.box(trim, 0, 0.05, 0.1, w, 3.05, 0.25);
    g.face('glass', 0, 0.31, 0.26, w - 0.26, 2.03);
    for (let i = -3; i <= 3; i++) g.box('steel', i * (w - 0.21) / 6, 0.23, 0.34, 0.09, 2.15, 0.19);
    for (const s of sides) {
      g.box('steel', s * 0.11, 0.91, 0.41, 0.04, 0.58, 0.08);
      g.face('bronze', s * w * 0.34, 1.14, 0.29, w * 0.31, 0.074);
    }
    g.box(trim, 0, 2.25, 0.33, w, 1.13, 0.75);
    g.label(id, 0, 2.27, 0.723, 6.04, 1.09);
    g.box('steel', 0, 3.37, 0.44, w + 0.12, 0.083, 1.02);
  }
}

export function build(root, b) {
  solids.length = 0;
  mats.south4cPrint ??= signSheet();
  viro(b);
  offices(b);
  aria(b);
  showrooms(b);
}
