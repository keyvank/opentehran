import { graphic, lambert } from '../scenery.js';
// Field is a Plaza with draped, rotated surfaces and one vertex-colour batch.
import { Field, sides } from './east-kit.js';

const { cos, sin, PI } = Math;
export const brass = 0xc98d44, timber = 0x874732, cedar = 0xbd7745, cream = 0xffefcd,
  ivory = 0xfaf5eb, ink = 0x273440, teal = 0x097e82, jade = 0x35b9aa, berry = 0xb13632;

const signs = [
  ['رستوران هواپیما', 'AIRPLANE RESTAURANT'],
  ['لواسان', 'L A V A S A N'],
  ['چای و شیرینی', 'TEA  ·  PASTRIES', '#8e3927'],
  ['دریاچه لواسان', 'LAVASAN LAKE'],
  ['مسیر دوچرخه‌سواری', 'LAVASAN CYCLE LOOP'],
  ['اجاره دوچرخه', 'BIKE RENTAL', '#974221'],
  ['بوستان ششم', 'BUSTAN  6', '#1d5089'],
  ['قهوه لمیز', 'LAMIZ COFFEE', '#fff0d9', '#422728'],
  ['اسکای سنتر', 'S K Y   C E N T E R', '#332732'],
  ['قهوه  •  چای  •  کیک', 'COFFEE   /   TEA   /   CAKE', '#493632'],
  ['پیاده‌راه ساحلی', 'RIVERSIDE WALK'],
  ['آشپزخانه', 'KITCHENWARE', '#805044'],
];

export function palette() {
  const map = graphic(1024, 1024, c => {
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    signs.forEach(([fa, en, paper = '#0c5258', text = '#fff9e6'], i) => {
      const x = (i % 2) * 512, y = (i >> 1) * 128;
      c.fillStyle = paper;
      c.fillRect(x, y, 512, 128);
      c.strokeStyle = '#dca459';
      c.lineWidth = 3;
      c.strokeRect(x + 9, y + 9, 494, 110);
      c.fillStyle = text;
      c.font = 'bold 50px Vazir, sans-serif';
      c.direction = 'rtl';
      c.fillText(fa, x + 256, y + 45, 445);
      c.font = 'bold 30px Inter, sans-serif';
      c.direction = 'ltr';
      c.fillText(en, x + 256, y + 93, 450);
    });
  });
  return {
    lettering: lambert(0xffffff, map, { emissive: 0xffffff, emissiveMap: map }),
    hues: lambert(0xffffff, null, { vertexColors: true }),
    pane: lambert(0x2d5366, null, { emissive: 0xffbb64 }),
    ripple: lambert(0x9ae6dd, null, { transparent: true, opacity: 0.6, depthWrite: false }),
  };
}

export class Valley extends Field {
  // Angle from east to south along the sign. Lettering faces +v at zero.
  label(id, x, y, z, w, a = 0) {
    const p = (u, h, back = 0) => [x + u * cos(a) + back * sin(a), y + h, z + u * sin(a) - back * cos(a)];
    this.span(ink, p(-0.51 * w, 0, 0.048), p(0.51 * w, 0, 0.048), 0.084, w * 0.272);
    const r = w * 0.5, d = r * 0.25;
    this.quad('lettering', p(-r, -d), p(r, -d), p(r, d), p(-r, d));
    const u = (id % 2) * 0.5, v = 1 - (id >> 1) / 8;
    this.parts.lettering.uv.splice(-8, 8, u + 0.003, v - 0.122, u + 0.497, v - 0.122,
      u + 0.497, v - 0.003, u + 0.003, v - 0.003);
  }
  // A glass of amber tea, saucer and two cubes of sugar.
  tea(x, y, z) {
    this.disc(ivory, x, z, y, 0.095, 0.095, 0.018, 9);
    this.lathe(0x9a3e17, x, z, y + 0.018, [[0.04, 0], [0.029, 0.058], [0.047, 0.119], [0, 0.119]], 8);
    this.lathe('clear', x, z, y + 0.018, [[0.044, 0], [0.033, 0.058], [0.055, 0.139]], 8);
    this.box(ivory, x + 0.068, y + 0.018, z, 0.017, 0.02, 0.018);
  }
  bouquet(x, y, z, size = 1) {
    for (let j = 0; j < 11; j++) {
      const t = j * 2.4, r = (0.25 + 0.025 * j) * size, h = (0.25 + 0.12 * sin(j * 7)) * size;
      const p = d => [x + r * cos(t + d), y + h, z + r * sin(t + d)];
      this.quad(j % 3 ? 0x4c792c : 0x899735, [x, y - 0.11 * size, z], p(-0.26),
        [x + 1.21 * r * cos(t), y + h - 0.07 * size, z + 1.21 * r * sin(t)], p(0.26));
      const f = p(0);
      if (j % 2) this.pod(j % 3 ? 0xe8454c : cream, f[0], f[1] + 0.033 * size, f[2],
        0.096 * size, 0.098 * size, 0.093 * size, 4);
    }
  }
}

function terrace(b, x, z) {
  const y = b.h(x, z) + 0.12;
  b.floor('_shadow', x, z, 4.8, 4.8, 0.148);
  b.disc(ink, x, z, y - 0.11, 0.28, 0.28, 0.16, 8);
  b.rod(cedar, [x, y, z], [x, y + 2.82, z], 0.054, 0.044);
  b.disc(timber, x, z, y + 0.68, 0.62, 0.62, 0.068, 14);
  b.disc(cream, x, z, y + 0.748, 0.59, 0.59, 0.018, 14);
  for (const i of sides) {
    const u = x + i * 0.94;
    b.tea(x + i * 0.34, y + 0.766, z + 0.09);
    for (const s of sides) {
      b.box(ink, u, y - 0.145, z + s * 0.205, 0.09, 0.55, 0.069);
      b.box(ink, u + i * 0.24, y + 0.37, z + s * 0.205, 0.045, 0.5, 0.05);
    }
    b.box(cedar, u, y + 0.4, z, 0.55, 0.079, 0.55);
    b.box(timber, u + 0.24 * i, y + 0.68, z, 0.07, 0.21, 0.54);
  }
  const point = (i, r, h) => [x + r * cos(i * PI / 6), y + h, z + r * sin(i * PI / 6)];
  for (let i = 0; i < 12; i++) {
    const color = i % 2 ? cream : x < 0 ? berry : teal;
    b.quad(color, point(i, 1.84, 2.21), point(i + 1, 1.84, 2.21), point(i + 1, 0.09, 2.78), point(i, 0.09, 2.78));
    b.quad(color, point(i, 1.84, 2.21), point(i + 1, 1.84, 2.21), point(i + 1, 1.84, 2.08), point(i, 1.84, 2.08));
    if (i % 2) b.rod(timber, point(i, 0, 2.61), point(i, 1.81, 2.19), 0.022, 0.014, 4);
  }
  b.disc('light', x, z, y + 2.15, 0.13, 0.13, 0.15, 8);
  b.floor('_lampPool', x, z, 4.8, 4.8, 0.154);
}

export function garden(b, group) {
  const g = b.site;
  group.userData.trees = g.trees.map(([x, z, h], i) => {
    b.floor('_shadow', x, z, h * 0.85, h * 0.85, 0.145);
    // Grove instances use world-aligned offsets from the group's origin.
    return [x * g.c - z * g.s, x * g.s + z * g.c, h, i % 3 ? 'plane' : 'cypress'];
  });
  for (const [x, z] of g.lamps) {
    const h = b.h(x, z);
    b.post(ink, x, z, h + 3.19, 0.07, 0.48);
    b.lathe(brass, x, z, h + 2.87, [[0.1, 0], [0.09, 0.17], [0.23, 0.29]], 8);
    b.disc('light', x, z, h + 3.16, 0.19, 0.19, 0.4, 8);
    b.lathe(ink, x, z, h + 3.55, [[0.33, 0], [0.11, 0.14], [0.01, 0.31]], 8);
    b.floor('_lampPool', x, z, 9, 9, 0.152);
  }
  for (const [x, z] of g.pots) {
    const y = b.h(x, z);
    b.lathe(0xb15336, x, z, y, [[0.29, -0.07], [0.42, 0.5], [0.46, 0.56], [0.45, 0.66], [0, 0.66]], 10);
    b.disc(teal, x, z, y + 0.49, 0.432, 0.432, 0.048, 10);
    b.bouquet(x, y + 0.66, z, 1.2);
  }
  for (const [x, z] of g.seats) terrace(b, x, z);
}
