import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { groundGroup, height } from '../terrain.js';
import { carts, lanes, places, posts, trees } from './bazaar-plan.js';

const { cos, sin, abs, PI, hypot } = Math;
const sides = [-1, 1], ink = 0x26202a, walnut = 0x582e20, cedar = 0x965132,
  gold = 0xdca352, cream = 0xffe6b4, mint = 0x42c7b4, blue = 0x145383,
  jade = 0x116663, wine = 0xa33338, copper = 0xd9713f;
const cloth = [wine, gold, blue, mint, 0xdf6635, 0x6a364b, cream, jade];
const trades = [
  ...places.map(([en, fa]) => [fa, en]),
  ['ظروف چینی', 'Fine porcelain'], ['سماور', 'Samovars'], ['مسگری', 'Copperware'],
  ['سفال', 'Pottery'], ['میناکاری', 'Enamelware'], ['گلیم', 'Kilims'],
  ['بزازی', 'Cloth merchant'], ['نخ و سوزن', 'Thread & needle'], ['خیاطی', 'Tailor'],
  ['چایخانه', 'Tea house'], ['آجیل و خشکبار', 'Nuts & dried fruit'], ['انار', 'Pomegranates'],
  ['ادویه', 'Spices'], ['سینی مسی', 'Copper trays'], ['ترمه', 'Termeh'],
];

function star(c, x, y, r, color, points = 8) {
  c.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const t = PI * i / points, d = i % 2 ? r * 0.53 : r;
    c.lineTo(x + d * cos(t), y + d * sin(t));
  }
  c.fillStyle = color;
  c.fill();
}

// One shop-sign atlas. Its last two rows hold an orsi lattice, kilim and
// painted dish. The same designs reappear at architectural and counter scale.
function enamel() {
  return graphic(1536, 1024, c => {
    const colors = ['#104a50', '#1d3563', '#842c2a', '#254443', '#583444'];
    for (const [i, [fa, en]] of trades.entries()) {
      c.save();
      c.translate(i % 3 * 512, Math.floor(i / 3) * 112);
      c.fillStyle = colors[i % 5];
      c.fillRect(0, 0, 512, 112);
      c.strokeStyle = '#e6b55f';
      c.lineWidth = 3;
      c.strokeRect(7, 7, 498, 98);
      for (const x of [36, 476]) {
        star(c, x, 56, 22, '#f4c278');
        star(c, x, 56, 15, '#1ebba9');
      }
      c.fillStyle = '#fff1cb';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = 'bold 45px Vazir, sans-serif';
      c.direction = 'rtl';
      c.fillText(fa, 256, 36, 384);
      c.direction = 'ltr';
      c.font = 'bold 27px Inter, sans-serif';
      c.fillText(en, 256, 83, 400);
      c.restore();
    }
    const panes = ['#1772a5', '#009e96', '#dd5733', '#ffc350', '#d2f3c9'];
    c.translate(0, 784);
    c.fillStyle = '#40231c';
    c.fillRect(0, 0, 512, 240);
    for (let i = 0; i < 10; i++) for (let j = 0; j < 5; j++) {
      const x = 26 + 51 * i, y = 24 + 48 * j;
      star(c, x, y, 24, panes[(i + 2 * j) % 5]);
      star(c, x, y, 13, '#663f22', 4);
      star(c, x, y, 9, panes[(i + j + 2) % 5], 4);
      star(c, x + 24, y + 24, 13, '#e19335', 4);
    }
    c.fillStyle = '#801e2b';
    c.fillRect(512, 0, 512, 240);
    for (const y of [16, 224]) for (let i = 0; i < 20; i++)
      star(c, 525 + i * 25.5, y, 12, i % 2 ? '#f6bc71' : '#2fb4ae', 4);
    for (let i = 0; i < 5; i++) {
      const x = 568 + 100 * i;
      for (const y of [59, 181]) star(c, x, y, 20, '#f2c99a');
      for (const [r, col] of [[61, '#efac60'], [51, '#17314c'], [35, '#199089'], [22, '#ffe2bb']])
        star(c, x, 120, r, col, r > 40 ? 4 : 8);
    }
    c.fillStyle = '#162e46';
    c.fillRect(1024, 0, 512, 240);
    for (const [r, col] of [[116, '#f0d195'], [106, '#108e97'], [93, '#164476']]) {
      c.fillStyle = col;
      c.beginPath();
      c.arc(1280, 120, r, 0, tau);
      c.fill();
    }
    for (let j = 0; j < 20; j++) {
      const a = j * tau / 20;
      star(c, 1280 + 80 * cos(a), 120 + 80 * sin(a), 13, '#fff0c4');
    }
    star(c, 1280, 120, 71, '#ffb452', 12);
    star(c, 1280, 120, 58, '#60ddd0', 12);
    star(c, 1280, 120, 29, '#fbf7bf');
  });
}

function finishes() {
  const brick = graphic(384, 384, c => {
    c.fillStyle = '#ad7a54';
    c.fillRect(0, 0, 384, 384);
    for (let j = 0; j < 24; j++) for (let i = -1; i < 8; i++) {
      const x = i * 48 + (j % 2) * 24, y = j * 16;
      c.fillStyle = '#ffe4b9';
      c.fillRect(x, y, 46, 14.5);
      c.fillStyle = `rgba(116,48,13,${0.27 + 0.19 * cos((i + 8) % 8 * 61 + j * 37)})`;
      c.fillRect(x, y, 46, 14.5);
      c.fillStyle = '#ffefbe84';
      c.fillRect(x, y, 45, 1);
    }
    for (let i = 0; i < 7400; i++) {
      c.fillStyle = i % 2 ? '#ffeadb42' : '#73341226';
      c.fillRect(i * 83.3 % 384, i * i * 51.13 % 384, 2.4, 1);
    }
  });
  return {
    ...mats,
    fired: lambert(0xffc190, brick, { emissive: 0xff9454, emissiveMap: brick }),
    goods: lambert(0xffffff, null, { vertexColors: true, emissive: 0x100704 }),
    art: new T.MeshBasicMaterial({ side: T.DoubleSide, map: enamel() }),
    halo: new T.MeshBasicMaterial({ side: T.DoubleSide, map: mats.lampPool.map,
      transparent: true, depthWrite: false, blending: T.AdditiveBlending }),
  };
}

const dyes = new Map();
const distance = (a, b) => hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
class Arcade extends Plaza {
  constructor(q) {
    super({});
    this.q = q;
    this.axes = [0, 0, q.c, q.s];
    this.level = height(q.x, q.z);
  }
  // Quarter turns about a shop or cross-arch, batched in district metres
  // before groundGroup samples terrain. +Z points out towards the customer.
  at(x, z, turn, fn) {
    const old = this.axes, [a, b, c, s] = old;
    const u = cos(turn * PI / 2), v = sin(turn * PI / 2);
    this.axes = [a + x * c + z * s, b - x * s + z * c, c * u + s * v, s * u - c * v];
    fn();
    this.axes = old;
  }
  quad(key, a, b, c, d, u, v, offset) {
    const [x, z, i, j] = this.axes;
    const pt = ([l, h, k]) => {
      const u = x + l * i + k * j, v = z + k * i - l * j;
      // The floor follows the grade; level the gallery and the drum above it.
      if (this.q.gap && h > 2.4)
        h += (this.level - height(this.q.x + u, this.q.z + v)) * Math.min(1, (h - 2.4) / 2.4);
      return [u, h, v];
    };
    const tint = typeof key === 'number';
    if (key === 'fired') {
      u = distance(a, b) / 2;
      v = distance(a, d) / 2;
    } else if (key === 'faience' && u === 1 && v === 1) {
      u = distance(a, b) / 0.9;
      v = distance(a, d) / 0.9;
    }
    super.quad(tint ? 'goods' : key, pt(a), pt(b), pt(c), pt(d), u, v, offset);
    if (tint) {
      if (!dyes.has(key)) dyes.set(key, new T.Color(key).toArray());
      const rgb = dyes.get(key);
      (this.parts.goods.tint ??= []).push(...rgb, ...rgb, ...rgb, ...rgb);
    }
  }
  picture(id, x, y, z, w, h) {
    const design = id >= 21, dish = id === 23;
    const u = (id % 3 * 512 + (dish ? 140 : 4)) / 1536;
    const v = 1 - ((design ? 784 : Math.floor(id / 3) * 112) + 3) / 1024;
    const r = u + (dish ? 232 : 504) / 1536, t = v - (design ? 234 : 106) / 1024;
    this.wall('art', [x - w / 2, z], [x + w / 2, z], y - h / 2, h);
    this.parts.art.uv.splice(-8, 8, u, t, r, t, r, v, u, v);
  }
  sign(id, x, y, z, w) {
    this.box(walnut, x, y - w * 0.12 - 0.035, z, w + 0.11, w * 0.24 + 0.07, 0.09);
    this.picture(id, x, y, z + 0.05, w, w * 0.24);
  }
  hang(id, z, w, y, top) {
    for (const s of sides) {
      this.rod(ink, [s * w * 0.34, y, z], [s * w * 0.34, top, z], 0.018, 0.018, 4);
      this.at(0, z, s > 0 ? 0 : 2, () => this.picture(id, 0, y, 0.054, w, w * 0.24));
    }
    this.box(cedar, 0, y - w * 0.12 - 0.036, z, w + 0.12, w * 0.24 + 0.072, 0.09);
  }
  group(materials) {
    const g = new T.Group(), { x, z } = this.q;
    g.position.set(x, 0, z);
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) geo.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      geo.setIndex(idx);
      mesh(g, geo, materials[key]).castShadow = key === 'fired';
    }
    groundGroup(g, x, z, [mats.porcelain, mats.pavers, mats.shadow, mats.lampPool]);
    return g;
  }
}

// Intrados, alternating voussoirs and an outer string course. There is
// actual open space all the way up to the pointed arch on both faces.
function profile(t, r, h) {
  return [r * sin(t), h * cos(t) * (1 - 0.21 * abs(sin(t)))];
}
function rib(b, r, spring, rise, top, trim = jade, depth = 0.35) {
  const n = r > 3 ? 18 : 12;
  function p(i, lip, z) {
    const [x, y] = profile(PI * (i / n - 0.5), r + lip, rise + lip);
    return [x, y + spring, z * depth / 2];
  }
  for (let i = 0; i < n; i++) {
    const j = i + 1;
    b.quad('fired', p(i, 0, -1), p(j, 0, -1), p(j, 0, 1), p(i, 0, 1));
    for (const s of sides) {
      const l = p(i, 0.23, s), m = p(j, 0.23, s);
      b.quad(i % 2 ? 0xe9aa6a : 0xb86b40,
        p(i, 0, s), p(j, 0, s), p(j, 0.16, s), p(i, 0.16, s));
      b.quad(trim, p(i, 0.16, s), p(j, 0.16, s), m, l);
      if (top) b.quad('fired', l, m, [m[0], top, m[2]], [l[0], top, l[2]]);
    }
  }
}

function pier(b, x, z, h) {
  b.box('fired', x, 0, z, 0.48, h, 0.48);
  b.box(0x6f584b, x, 0.06, z, 0.61, 0.33, 0.61);
  b.box(cream, x, 0.39, z, 0.55, 0.1, 0.55);
  b.box('faience', x, h - 0.54, z, 0.51, 0.43, 0.51);
  b.box(gold, x, h - 0.11, z, 0.61, 0.11, 0.61);
}

// A pair of missing courses lets in light from a grated ridge vent.
function barrel(b, z, span, r, spring, rise) {
  const a = z - span / 2, d = z + span / 2;
  const p = (i, v) => {
    const [x, y] = profile(PI * (i - 8) / 16, r, rise);
    return [x, y + spring, v];
  };
  for (let i = 0; i < 16; i++) {
    const strip = (l, k) => b.quad('fired', p(i, l), p(i, k), p(i + 1, k), p(i + 1, l));
    if (i === 7 || i === 8) {
      strip(a, z - 0.58);
      strip(z + 0.58, d);
    } else strip(a, d);
  }
  const [x, y] = p(9, z);
  for (const s of sides) b.box(walnut, s * x, y - 0.065, z, 0.1, 0.18, 1.26);
  for (let j = -2; j <= 2; j++) b.box(gold, 0, y - 0.02, z + j * 0.29, 2 * x, 0.09, 0.053);
}

// Oudlajan's little four-sided sails curl from rectangular bays to octagonal
// sky holes. The corners and the transverse ribs share the spring line.
function sail(b, z, r, half) {
  for (let k = 0; k < 4; k++) b.at(0, z, k, () => {
    const x = k % 2 ? half : r, v = k % 2 ? r : half;
    function point(i, f) {
      const t = PI * (i / 8 - 0.5);
      const [u, y] = profile(t, x, 1.86);
      return [u * (1 - f) + 0.48 * f * sin(t / 2),
        3.05 + y * (1 - f) + 2.62 * f + 0.58 * sin(f * PI),
        v * (1 - f) + 0.48 * f * cos(t / 2)];
    }
    for (let i = 0; i < 8; i++) {
      for (const [a, d, key] of [[0, 0.45, 'fired'], [0.45, 0.82, 'fired'],
        [0.82, 0.92, 'faience'], [0.92, 1, gold]]) {
        b.quad(key, point(i, a), point(i + 1, a), point(i + 1, d), point(i, d), 0.25, 0.5);
      }
    }
  });
}

function lantern(b, x, z, y, top, r = 0.17) {
  if (top > y) b.rod(ink, [x, y, z], [x, top, z], 0.016, 0.016, 4);
  b.lathe('goldLight', x, z, y, [[r * 0.7, -r], [r, 0.21 * r], [r * 0.85, r]], 6);
  for (const s of sides)
    b.lathe(0x815129, x, z, y, [[r * 1.14, s * r], [r * 0.33, s * r * 1.51], [0, s * r * 2]], 6);
  for (let i = 0; i < 2; i++) b.at(x, z, i, () =>
    b.wall('halo', [-4 * r, 0], [4 * r, 0], y - 4 * r, 8 * r));
}

function paving(b, width, length) {
  b.floor('pavers', 0, 0, width, length, 0.102, 3);
  const aisle = b.q.id === 'walk' ? 5.5 : b.q.front > 3 ? 4.1 : 2.58;
  b.floor('porcelain', 0, 0, aisle, length, 0.113, 1.85);
  for (const s of sides) {
    for (let i = 0; i < 10; i++)
      b.floor(jade, s * (aisle / 2 - 0.15), (i - 4.5) * length / 10, 0.075, length / 10, 0.127);
    b.floor('shadow', s * (width / 2 - 0.62), 0, 2.8, length, 0.142);
  }
}

function crossing(b) {
  // Four discharging arches, square-to-round squinches, a window drum and a
  // faceted open lantern. Nothing is placed on either axis of the crossing.
  for (const s of sides) {
    b.at(s * 3.6, 0, s, () => rib(b, 3.37, 3, 2.88, 6.29, blue, 0.44));
    b.at(s * 6.25, 0, s, () => rib(b, 3.37, 2.73, 1.8, 4.93, jade));
    for (const t of sides) pier(b, s * 6.25, t * 3.86, 2.73);
    b.floor('fired', s * 4.94, 0, 2.83, 7.2, 4.91);
    b.box('fired', s * 3.6, 4.9, 0, 0.4, 1.4, 7.2);
    b.at(s * 3.6, 0, s, () => b.picture(21, 0, 5.57, 0.226, 4.12, 1.05));
  }
  const n = 16, ring = (i, r, h) => {
    const t = i * tau / n;
    return [r * cos(t), h, r * sin(t)];
  };
  const edge = i => ring(i, 3.6 / Math.max(abs(cos(i * tau / n)), abs(sin(i * tau / n))), 6.26);
  for (let i = 0; i < n; i++) {
    const j = i + 1, p = (r, y) => ring(i, r, y), t = (r, y) => ring(j, r, y);
    b.quad('fired', edge(i), edge(j), t(3.43, 6.82), p(3.43, 6.82));
    b.quad('faience', p(3.43, 6.82), t(3.43, 6.82), t(3.43, 7.03), p(3.43, 7.03), 2, 0.5);
    b.quad('art', p(3.43, 7.03), t(3.43, 7.03), t(3.43, 7.98), p(3.43, 7.98));
    b.parts.art.uv.splice(-8, 8, 0, 0, 1 / 3, 0, 1 / 3, 0.231, 0, 0.231);
    b.rod(cedar, p(3.43, 6.94), p(3.43, 8), 0.095, 0.085, 5);
    const curves = [[3.43, 7.98], [3.26, 8.44], [2.91, 8.95], [2.06, 9.69], [1.01, 10.1], [0.83, 10.12]];
    for (let k = 1; k < curves.length; k++) {
      const a = curves[k - 1], d = curves[k];
      b.quad(k === 5 || k === 1 ? 'faience' : 'fired', p(...a), t(...a), t(...d), p(...d));
      b.rod(i % 2 ? jade : gold, p(...a), p(...d), 0.068, 0.055, 4);
    }
    if (i % 2) {
      const [x, , z] = p(1.09, 0);
      b.rod(gold, p(1.09, 4.36), p(0.82, 10.09), 0.02, 0.02, 4);
      lantern(b, x, z, 4.18, 4.45, 0.14);
    }
    b.rod(gold, p(1.09, 4.36), t(1.09, 4.36), 0.052, 0.052, 5);
    b.quad(i % 2 ? blue : jade, p(0.03, 0.145), t(0.03, 0.145),
      t(i % 2 ? 0.96 : 1.75, 0.145), p(i % 2 ? 1.75 : 0.96, 0.145));
  }
  b.ring('faience', 0, 0, 0.152, 2.29, 2.29, 0.36, 32);
  b.floor('lampPool', 0, 0, 8, 8, 0.17);
}

function gallery(b, s, z) {
  const { id, pier: x, step, w } = b.q;
  const tall = id === 'timcheh';
  b.at(s * x, z, s, () => {
    rib(b, step / 2 - 0.23, 2.73, 1.51, 4.88, tall ? jade : wine, 0.4);
    b.box('fired', 0, 4.8, -(w - x) * 0.5, step, 0.2, w - x + 0.52);
    b.floor('fired', 0, -(w - x) * 0.5, step, w - x + 0.52, 4.8);
    b.box('faience', 0, 4.6, 0.214, step, 0.21, 0.065);
    if (tall) {
      b.box('fired', 0, 4.99, -0.07, step, 1.33, 0.51);
      for (let i = -1; i <= 1; i++) {
        b.box(walnut, i * 1.46, 5.02, 0.19, 1.41, 1.11, 0.08);
        b.picture(21, i * 1.46, 5.57, 0.24, 1.27, 0.98);
      }
      b.box(gold, 0, 6.14, 0.2, step, 0.09, 0.21);
    }
  });
}

function awning(b, w, reach, color) {
  const n = 11;
  for (let i = 0; i < n; i++) {
    const x = w * (i / n - 0.5), r = w / n, key = i % 2 ? cream : color;
    b.quad(key, [x, 3.36, 0], [x + r, 3.36, 0], [x + r, 2.98, reach], [x, 2.98, reach]);
    b.wall(key, [x, reach], [x + r, reach], 2.81, 0.17);
  }
}

// Worktops form a continuous plinth at the counter line. A second arcade
// runs in front of it in the wider halls, open between individual piers.
function counter(b, trade) {
  const { step, w, front, pier, id } = b.q;
  const back = w - front, color = cloth[trade % cloth.length];
  b.box('fired', 0, 0, -back + 0.09, step, pier ? 4.9 : 4.98, 0.18);
  b.box(walnut, 0, 0, -back + 0.185, step - 0.39, 2.95, 0.05);
  b.picture(21, 0, 2.31, -back + 0.22, step - 0.49, 0.4);
  for (const s of sides) {
    b.box(cedar, s * (step / 2 - 0.28), 0.08, -back / 2, 0.24, 2.78, back - 0.04);
    b.box('faience', s * (step / 2 - 0.28), 1.1, -0.028, 0.18, 1.19, 0.04);
  }
  b.box(cedar, 0, 0.05, -back * 0.49, step, 0.81, back * 0.96);
  b.box(gold, 0, 0.82, -back * 0.46, step - 0.06, 0.09, 0.95 * back);
  b.box(walnut, 0, 0.91, -back * 0.46, step - 0.04, 0.065, back);
  b.picture(22, 0, 0.52, 0.008, step - 0.63, 0.47);
  b.box(color, 0, 2.49, -0.13, step - 0.18, 0.49, 0.22);
  b.sign(trade, 0, 2.71, 0, 1.88);
  b.box('goldLight', 0, 2.46, -0.015, 2.51, 0.035, 0.04);
  if (id === 'walk') awning(b, step - 0.09, 1.88, color);
  if (pier) {
    b.box(walnut, 0, 3.18, -back + 0.2, 3.73, 1.27, 0.09);
    b.picture(21, 0, 3.82, -back + 0.26, 3.51, 1.11);
  } else {
    b.picture(21, 0, 3.46, -back + 0.206, 3.24, 0.87);
  }
}

function screens(b, z) {
  // Textile shades over the central open bay of the tailors' lane.
  for (const s of sides) {
    b.box(cedar, s * 2.68, 5.49, z, 0.11, 0.23, 5);
    for (const t of sides) b.box(walnut, s * 2.68, 4.95, z + t * 2.42, 0.13, 0.74, 0.13);
  }
  for (let i = -2; i <= 2; i++) {
    const v = z + i * 0.98;
    const pt = (t, off) => [t * 2.69, 4.85 + 0.77 * t * t + 0.1 * cos(i * PI), v + off];
    for (let j = -4; j < 4; j++) {
      const t = j / 4, u = (j + 1) / 4;
      b.quad(cloth[(i + 3 + (z > 0 ? 2 : 0)) % 8],
        pt(t, -0.42), pt(u, -0.42), pt(u, 0.42), pt(t, 0.42));
      beam(b, cream, pt(t, 0.41), pt(u, 0.41), 0.045);
    }
  }
}

function frame(b, z) {
  const { id, d, pin, pier: x, front, gap } = b.q;
  const hall = !!gap, walk = id === 'walk', tailor = id === 'cloth';
  for (const s of walk ? [-1] : sides)
    pier(b, s * (x || front + 0.18), z, x ? 2.73 : 3.05);
  if (walk || (tailor && abs(z) < 10)) return;
  const end = abs(z) === d, r = (x || front + 0.18) - 0.23;
  const rise = hall ? 2.88 : 1.86;
  b.at(0, z, 0, () => rib(b, r, hall ? 3 : 3.05, rise,
    hall ? 6.29 : end ? 5.47 : 0, id === 'copper' ? copper : jade, 0.38));
  if (x) for (const s of sides)
    b.box('fired', s * x, 2.73, z, 0.46, 0.33, 0.44);
  if (!end) return;
  const top = hall ? 6.29 : 5.47;
  b.box('faience', 0, top, z, 2 * (r + 0.28), 0.43, 0.55);
  b.box(gold, 0, top + 0.43, z, 2 * (r + 0.31), 0.072, 0.62);
  b.at(0, z, z < 0 ? 2 : 0, () => b.sign(pin, 0, top + 0.05, 0.32, hall ? 4.1 : 3.16));
  for (const s of sides) {
    if (x) b.at(s * (x + (front - x) / 2), z, 0, () =>
      rib(b, (front - x) / 2 - 0.23, 2.73, 1.11, 4.81, jade));
    else {
      const width = b.q.w - r - 0.23;
      b.box('fired', s * (b.q.w - width / 2), 0, z, width, top, 0.28);
    }
  }
}

const stock = {
  timcheh: [5, 6, 9, 5, 7, 5],
  gate: [9, 10, 8, 19, 9],
  craft: [8, 10, 19, 9, 8, 7],
  cloth: [11, 12, 19, 13, 10],
  copper: [7, 18, 6, 18, 7],
  walk: [14, 15, 17, 16, 14, 15, 17, 14],
};
function bays(b, detail) {
  const { id, w, front, step, rows, gap, pier: x } = b.q;
  let k = 0;
  for (const row of rows) {
    if (!detail) for (const z of row) frame(b, z);
    for (let i = 1; i < row.length; i++, k++) {
      const z = row[i] - step / 2;
      for (const s of id === 'walk' ? [-1] : sides) {
        const trades = stock[id], trade = trades[(k + (s > 0 ? 2 : 0)) % trades.length];
        b.at(s * front, z, s, () => detail ? merchandise(b, trade, k) : counter(b, trade));
        if (detail) continue;
        if (x) gallery(b, s, z);
        else b.at(s * (w - 0.15), z, s, () =>
          rib(b, step / 2 - 0.23, 3.05, 1.86, 5.05, id === 'copper' ? copper : blue, 0.23));
      }
      if (detail || id === 'walk') continue;
      if (id === 'cloth' && abs(z) < 10) screens(b, z);
      else if (id === 'gate' || id === 'craft') sail(b, z, w - 0.15, step / 2);
      else barrel(b, z, step, x || w - 0.15, gap ? 3 : 3.05, gap ? 3.18 : 2.06);
      if (id !== 'cloth' || abs(z) > 10) {
        for (const s of sides) lantern(b, s * (x || front) * 0.63, z, gap ? 3.71 : 3.29,
          gap ? 5.57 : id === 'gate' || id === 'craft' ? 5.63 : 4.74, gap ? 0.21 : 0.155);
      }
      b.floor('lampPool', 0, z, 2 * front, step * 1.37, 0.161);
    }
  }
}

function vessel(b, color, x, y, z, r, h) {
  const bowl = h < 1.5 * r;
  const rim = r * (bowl ? 1 : 0.53);
  b.lathe(color, x, z, y, [[r * 0.53, 0], [r, h * (bowl ? 0.92 : 0.48)],
    [rim, h * 0.89], [rim, h]], 8);
  b.lathe(gold, x, z, y + h, [[rim * 1.04, -0.02], [rim, 0], [rim * 0.9, 0]], 8);
  b.lathe(walnut, x, z, y + h, [[rim * 0.9, 0], [0, -0.04]], 8);
}
function samovar(b, x, z, y) {
  b.lathe(gold, x, z, y, [[0.185, 0], [0.09, 0.14], [0.23, 0.28],
    [0.21, 0.51], [0.145, 0.6], [0.19, 0.65], [0, 0.68]], 10);
  for (const s of sides) {
    b.box(walnut, x + 0.255 * s, y + 0.41, z, 0.16, 0.06, 0.065);
    b.box(walnut, x + 0.31 * s, y + 0.39, z, 0.05, 0.16, 0.075);
  }
  b.rod(gold, [x, y + 0.29, z], [x, y + 0.24, z + 0.31], 0.032);
  b.box(ink, x, y + 0.23, z + 0.295, 0.042, 0.15, 0.045);
  vessel(b, cream, x, y + 0.67, z, 0.118, 0.17);
}
function pomegranates(b, x, y, z) {
  for (let i = 0; i < 7; i++) {
    const u = x + (i % 3 - 1) * 0.145, v = z + (i < 3 ? 0.066 : -0.058);
    const h = y + (i > 5 ? 0.12 : 0);
    b.lathe(i % 2 ? 0xc53523 : 0xfa6539, u, v, h,
      [[0.046, 0], [0.086, 0.065], [0.055, 0.13], [0, 0.145]], 6);
    b.box(0x743c1f, u, h + 0.13, v, 0.032, 0.031, 0.038);
  }
}
function wares(b, id, k, back) {
  const metal = id === 7 || id === 18, trays = metal || id === 9;
  if (trays) {
    for (let j = -2; j <= 2; j++) {
      const x = j * 0.71, h = 1.86 + 0.1 * cos(j * PI);
      if (metal) {
        const key = (j + k) % 2 ? gold : copper;
        const p = (t, r, v) => [x + r * cos(t), h + r * sin(t), v];
        for (let i = 0; i < 12; i++) {
          const a = i * tau / 12, d = (i + 1) * tau / 12;
          b.quad(key, p(a, 0.31, back + 0.061), p(d, 0.31, back + 0.061),
            p(d, 0.21, back), p(a, 0.21, back));
          b.quad(i % 2 ? 0xb24e22 : copper, p(a, 0.21, back),
            p(d, 0.21, back), p(d, 0.01, back + 0.01), p(a, 0.01, back + 0.01));
        }
      } else b.picture(23, x, h, back, 0.66, 0.66);
    }
  } else {
    b.box(cedar, 0, 1.51, back, 3.61, 0.062, 0.25);
    for (let j = -3; j <= 3; j++)
      vessel(b, [cream, jade, blue, mint][(j + k + 4) % 4], j * 0.49, 1.57, back, 0.13, 0.18 + (j & 1) * 0.22);
  }
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.51, col = (k + i + 4) % 4;
    if ((id === 6 || id === 14) && i % 2 === 0) samovar(b, x, -0.285, 0.974);
    else {
      const key = metal ? (i % 2 ? copper : gold) : [blue, cream, mint, 0xe99348][col];
      vessel(b, key, x, 0.974, -0.174, i % 2 ? 0.14 : 0.195, i % 2 ? 0.39 : 0.16);
    }
  }
}
function textiles(b, id, k, back) {
  for (const s of sides) {
    b.picture(22, s * 0.94, 1.7, back, 1.75, 1.33);
    for (let j = 0; j < 5; j++) {
      const key = cloth[(k + j + s + 2) % 8];
      if (id === 13 || id === 11) {
        const x = s * (0.32 + j * 0.3);
        b.lathe(key, x, -0.16, 0.97, [[0.124, 0], [0.124, 0.8 + 0.17 * cos(j + k)],
          [0.04, 0.8 + 0.17 * cos(j + k)]], 7);
        b.box(cream, x, 1.15, -0.16, 0.15, 0.082, 0.26);
      } else {
        b.box(key, s * 0.93, 0.98 + j * 0.103, -0.16, 1.49 - 0.09 * j, 0.098, 0.32);
      }
    }
  }
  if (id === 12) {
    for (let j = -7; j <= 7; j++)
      b.lathe(cloth[(j + k + 8) % 8], j * 0.22, -0.15, 1.5,
        [[0.09, 0], [0.09, 0.27], [0, 0.27]], 6);
  }
}
function merchandise(b, id, k) {
  const back = -b.q.w + b.q.front + 0.255;
  if ((id >= 10 && id <= 13) || id === 19) textiles(b, id, k, back);
  else if (id === 15 || id === 16 || id === 17) {
    b.box(cedar, 0, 1.67, back, 3.6, 0.055, 0.33);
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.53;
      vessel(b, i % 2 ? cream : copper, x, 1.725, back, 0.154, 0.31);
      if (id === 16) pomegranates(b, x, 0.976, -0.25);
      else {
        b.lathe(gold, x, -0.28, 0.976, [[0.154, 0], [0.24, 0.12]], 8);
        const spice = [0xeabd3c, 0x9b4726, 0x849539, 0xc82f14, 0xfb882e][(i + 4 + k) % 5];
        b.lathe(spice, x, -0.28, 1.096, [[0.24, 0], [0.03, id === 17 ? 0.37 : 0.2]], 8);
      }
    }
  } else wares(b, id, k, back);
}

function handcart(b, i, detail) {
  if (detail) {
    for (const s of sides) for (let j = -2; j <= 2; j++)
      pomegranates(b, j * 0.46, 1.053, 0.25 * s);
    return;
  }
  const color = i % 2 ? wine : jade;
  b.box(color, 0, 0.67, 0, 2.68, 0.36, 1.17);
  b.box(gold, 0, 1.025, 0, 2.76, 0.045, 1.23);
  b.sign(16, 0, 0.83, 0.62, 1.33);
  for (const s of sides) {
    b.box(walnut, s * 1.21, 0.78, 0, 0.075, 1.94, 0.076);
    for (const t of sides) {
      const p = a => [s * 0.95 + 0.346 * cos(a), 0.44 + 0.346 * sin(a), t * 0.65];
      for (let k = 0; k < 10; k++) {
        const a = k * tau / 10;
        b.rod(ink, p(a), p(a + tau / 10), 0.046, 0.046, 4);
        if (k % 2) b.rod(cedar, [s * 0.95, 0.44, t * 0.65], p(a), 0.02, 0.02, 4);
      }
    }
    for (let j = -5; j < 5; j++)
      b.quad(j % 2 ? color : cream, [j * 0.308, 2.71, 0], [(j + 1) * 0.308, 2.71, 0],
        [(j + 1) * 0.308, 2.39, s], [j * 0.308, 2.39, s]);
  }
}
function promenade(b, detail) {
  carts.forEach((v, i) => b.at(4.6, v, 1, () => handcart(b, i, detail)));
  if (detail) return;
  for (const v of trees) {
    b.lathe('fired', 4.5, v, 0.09, [[0.87, 0], [0.87, 0.43], [0, 0.43]], 12);
    b.ring('faience', 4.5, v, 0.54, 0.91, 0.91, 0.23, 12);
    b.rod(walnut, [4.5, 0.52, v], [4.5, 3.29, v], 0.13, 0.09);
    for (let j = 0; j < 6; j++) {
      const x = 4.5 + cos(j * 2.4) * 0.78, z = v + sin(j * 2.4) * 0.8;
      b.ball([0x4d772b, 0x819732, 0x538535][j % 3], x, 2.85 + j * 0.31, z, 1.1, 1.28, 1.13, 7);
    }
  }
  for (const z of posts) {
    b.lathe(ink, 3.28, z, 0.08, [[0.19, 0], [0.16, 0.38], [0.064, 0.51],
      [0.064, 4.81], [0.22, 4.95]], 8);
    lantern(b, 3.28, z, 5.32, 0, 0.23);
    b.floor('lampPool', 3.2, z, 8, 8, 0.16);
    const pt = a => [a * 3.47 - 0.17, 4.28 + 0.59 * a * a, z];
    for (let j = -6; j < 6; j++) {
      const t = j / 6;
      b.rod(ink, pt(t), pt(t + 1 / 6), 0.019, 0.019, 4);
      const [x, y] = pt(t);
      if (j % 2) b.lathe('goldLight', x, z, y, [[0, 0], [0.082, -0.085], [0, -0.18]], 6);
    }
    if (abs(z) === 15) b.hang(2, z, 3.82, 3.43, 4.39);
  }
}

function section(q, materials, detail) {
  const b = new Arcade(q);
  bays(b, detail);
  if (q.id === 'walk') promenade(b, detail);
  if (!detail) {
    const walk = q.id === 'walk';
    paving(b, 2 * q.w, 2 * q.d + (walk ? 10 : 1.36));
    if (q.gap) {
      crossing(b);
      b.box('fired', -7.76, 0, -13.4, 2.48, 5.1, 10.4);
      b.hang(0, 3.6, 3.51, 3.47, 5.91);
    } else if (!walk) {
      const z = q.id === 'cloth' ? -10 : q.id === 'gate' ? 2.35 : q.id === 'craft' ? 15 : 4.8;
      b.hang(q.pin, z, q.id === 'craft' ? 2.42 : 2.86, 3.1, 4.86);
    }
  }
  const g = b.group(materials);
  g.name = `${places[q.pin][0]} · ${detail ? 'merchandise' : q.id}`;
  return g;
}

// Keep the decorative stock out of distant views. All six sections share
// their finishes; only the private pools of lamplight change with time.
export function build(game) {
  const sections = lanes.map(q => ({ q }));
  let materials;
  return (x, z, timeMs = 0) => {
    let active = false;
    for (const site of sections) {
      const { q } = site, dist = hypot(x - q.x, z - q.z);
      const visible = dist < 160 + q.d, near = dist < 47 + q.d;
      if (visible && !site.shell) {
        materials ??= finishes();
        site.shell = section(q, materials, false);
        game.scene.add(site.shell);
      }
      if (near && !site.detail) {
        site.detail = section(q, materials, true);
        game.scene.add(site.detail);
      }
      if (site.shell) site.shell.visible = visible;
      if (site.detail) site.detail.visible = near;
      active ||= near;
    }
    if (!materials) return false;
    const sky = game.scene.userData.sky;
    const light = sky === 'night' ? 1 : sky === 'sunset' ? 0.55 : 0;
    materials.fired.emissiveIntensity = 0.075 + light * 0.16;
    const flicker = light && active ? 0.025 * sin(timeMs * 0.0043) + 0.018 * sin(timeMs * 0.011) : 0;
    materials.halo.opacity = 0.145 + light * (0.32 + flicker);
    return active && light > 0;
  };
}
