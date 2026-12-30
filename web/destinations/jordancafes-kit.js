import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';

const boards = {
  bal: ['بالکافه', 'BAL CAFÉ', '#fff6db', '#0b4584'],
  jeans: ['جین وست', 'JEANSWEST', '#202252'],
  jordan: ['بلوار نلسون ماندلا', 'NELSON MANDELA  ·  JORDAN', '#10599d'],
  arash: ['بلوار آرش غربی', 'WEST ARASH BLVD.', '#10599d'],
  shandiz: ['شاندیز جردن', 'SHANDIZ  ·  JORDAN', '#89132c', '#ffe8a3'],
  grill: ['شیشلیک', 'SHISHLIK    /    ۲۴', '#46282a', '#ffdeb4'],
  asia: ['پاساژ آسیا', 'ASIA PASSAGE', '#124755', '#ffe4a0'],
  rugs: ['فرش دستباف', 'HANDWOVEN CARPETS', '#762733'],
  brass: ['ظروف برنجی', 'BRASSWARE', '#303744'],
  florist: ['گل‌فروشی هوشنگ', 'HOOSHANG  •  FLOWERS', '#125544'],
  danjeh: ['شیرینی دانژه', 'DANJEH  •  PASTRY CAFÉ', '#722f46', '#fff5db'],
  menu: ['قهوه   •   تارت   •   کیک', 'COFFEE   /   FRUIT TARTS   /   CAKES', '#313233'],
  meshki: ['برج مشکی', 'M E S H K I    •    T O W E R', '#141b28'],
  bime: ['بیمه مرکزی', 'CENTRAL INSURANCE', '#1d3965', '#ffe5a7'],
  coffee: ['قهوه   •   لاته   •   چای', 'ESPRESSO    LATTE    TEA', '#162831'],
};
const labels = Object.keys(boards);

function carpet(c) {
  const colors = ['#77172d', '#dbb379', '#152d46', '#bb4d3e', '#e3d3a9', '#1c6a69'];
  c.translate(192, 192);
  for (let i = 0; i < 10; i++) {
    const r = 192 - [0, 9, 12, 17, 43, 48, 51, 56, 59, 61][i];
    c.fillStyle = colors[[4, 2, 1, 0, 1, 5, 4, 2, 1, 2][i]];
    c.fillRect(-r, -r, 2 * r, 2 * r);
  }
  function star(x, y, r, color) {
    c.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = i * tau / 16, d = i % 2 ? r * 0.62 : r;
      c.lineTo(x + d * Math.cos(a), y + d * Math.sin(a));
    }
    c.fillStyle = colors[color]; c.fill();
  }
  for (let i = 0; i < 4; i++) {
    c.rotate(tau / 4);
    for (let j = -6; j < 6; j++) star(27 * j, 162, 12, j % 2 ? 1 : 4);
    for (let j = -4; j < 4; j++) {
      star(28 * j, 112, 11, j % 2 ? 3 : 1);
      if (j < -1) star(23 * j, 76, 15, 5);
    }
  }
  for (let i = 0; i < 7; i++) star(0, 0, 112 - 16 * i, [1, 0, 3, 0, 4, 5, 1][i]);
}
function sheet() {
  return graphic(1536, 1024, c => {
    labels.forEach((key, i) => {
      const [fa, en, bg, fg = '#fff6e2'] = boards[key];
      c.save(); c.translate((i % 3) * 512, Math.floor(i / 3) * 128);
      c.fillStyle = bg; c.fillRect(0, 0, 512, 128);
      c.strokeStyle = fg; c.lineWidth = 2; c.strokeRect(9, 8, 494, 112);
      c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = 'bold 52px Vazir, sans-serif'; c.direction = 'rtl'; c.fillText(fa, 256, 45, 468);
      c.font = 'bold 32px Inter, sans-serif'; c.direction = 'ltr'; c.fillText(en, 256, 95, 469);
      c.restore();
    });
    c.translate(0, 640);
    c.save(); carpet(c); c.restore();
    // Alborz skyline print for the restaurant's framed panels.
    c.translate(384, 0);
    c.fillStyle = '#f5bc7a'; c.fillRect(0, 0, 384, 384);
    c.fillStyle = '#fff1c1'; c.beginPath(); c.arc(107, 124, 56, 0, tau); c.fill();
    for (let j = 0; j < 5; j++) {
      c.beginPath(); c.moveTo(0, 384);
      for (let x = 0; x <= 384; x += 16)
        c.lineTo(x, 183 + j * 37 + 42 * Math.sin(x / 85 + j) + 15 * Math.cos(x + j));
      c.lineTo(384, 384);
      c.fillStyle = ['#fff8dd', '#b48f82', '#9d5241', '#68343d', '#162e34'][j]; c.fill();
    }
    // Books and small brass objects on the café's black steel shelves.
    c.translate(384, 0); c.fillStyle = '#291d1b'; c.fillRect(0, 0, 384, 384);
    for (let i = 0; i < 5; i++) {
      const y = 76 * (i + 1);
      for (let j = 0; j < 24; j++) {
        const h = 33 + (j * 17 + 13 * i) % 31;
        c.fillStyle = ['#99422f', '#ede1c5', '#3b5760', '#6f4130', '#c69853'][(j * 7 + i) % 5];
        c.fillRect(16 * j + 1, y - h, 14, h);
        c.fillStyle = '#f6d79a'; c.fillRect(16 * j + 3, y - h + 5, 10, 2);
      }
      c.fillStyle = '#140e10'; c.fillRect(0, y - 6, 384, 7);
    }
    c.translate(576, 192); c.fillStyle = '#1c232d'; c.fillRect(-192, -192, 384, 384);
    for (const [r, ink] of [[189, '#b69259'], [178, '#ffe4ac'], [173, '#172233']]) {
      c.fillStyle = ink; c.beginPath(); c.arc(0, 0, r, 0, tau); c.fill();
    }
    for (let i = 0; i < 60; i++) {
      c.fillStyle = '#ffe3a2'; c.fillRect(i % 5 ? -1 : -4, 132, i % 5 ? 2 : 8, i % 5 ? 14 : 32);
      c.rotate(tau / 60);
    }
    c.rotate(-1.04); c.fillRect(-5, -92, 10, 109);
    c.rotate(2.12); c.fillRect(-3, -120, 6, 137);
  });
}

function windows(night) {
  return graphic(384, 512, c => {
    for (let i = 0; i < 16; i++) {
      const x = (i % 4) * 96, y = Math.floor(i / 4) * 128;
      const glass = c.createLinearGradient(x, y, x + 48, y + 110);
      glass.addColorStop(0, '#446179'); glass.addColorStop(0.48, '#afc9ce');
      glass.addColorStop(1, '#314658');
      c.fillStyle = night ? '#000' : '#1a2331'; c.fillRect(x, y, 96, 128);
      c.fillStyle = night ? i % 5 === 1 ? '#ffd6a2' : i % 7 === 0 ? '#99d6ff' : '#000' : glass;
      c.fillRect(x + 2, y + 6, 92, 103);
      c.fillStyle = night ? '#0009' : '#deebe638';
      c.fillRect(x + 2, y + 6, 92, 11 + (i * 31) % 48);
      c.fillStyle = night ? '#000' : '#283745'; c.fillRect(x, y + 76, 96, 3);
    }
  });
}
const paint = {
  coal: 0x18202c, iron: 0x293d44, ink: 0x10213e, slate: 0x49607b, denim: 0x315387,
  jade: 0x11615b, sage: 0x678e42, laurel: 0x275437, turquoise: 0x33b8ae,
  cream: 0xfff0d7, ash: 0xad9d89, sand: 0xdabd95, limestone: 0xe9d5b8, milk: 0xfff9ee,
  brass: 0xc79651, copper: 0xa96436, gilt: 0xf3cc78, nickel: 0xb7c4c6,
  wood: 0x925332, walnut: 0x562f25, espresso: 0x361c1d, mint: 0xa7cec0,
  rose: 0xbf436a, ruby: 0x972636, cherry: 0xd12338, saffron: 0xffab29, pink: 0xf9b8bf,
};
const lights = { glow: 0xffcf84, frost: 0xe4f7ff, amber: 0xff9a32, led: 0xa2e9fe };
const facades = { mirror: 0xcedfe4, smoke: 0x4c5a70, petrol: 0x87bcb9 };
const colors = new Map(Object.entries({ ...paint, ...lights, ...facades })
  .map(([name, value]) => [name, new T.Color(value).toArray()]));

export function palette() {
  const opts = { side: T.DoubleSide, vertexColors: true };
  const stone = lambert(0xffffff, null, opts);
  const neon = new T.MeshBasicMaterial(opts);
  const print = new T.MeshBasicMaterial({ map: sheet(), side: T.DoubleSide });
  const glass = new T.MeshStandardMaterial({ ...opts, map: windows(false), roughness: 0.27,
    metalness: 0.33, emissive: 0xffffff, emissiveMap: windows(true) });
  let sky;
  return { stone, neon, print, glass, light(mode) {
    if (sky === mode) return;
    sky = mode;
    const night = sky === 'night', dusk = sky === 'sunset';
    glass.emissiveIntensity = night ? 0.85 : dusk ? 0.29 : 0;
    glass.envMapIntensity = night ? 0.31 : 0.61;
    neon.color.setScalar(night ? 1.16 : dusk ? 0.93 : 0.77);
    print.color.setScalar(night ? 0.72 : 1);
    stone.emissive.setHex(night ? 0x130c07 : 0);
  } };
}
const ground = ['porcelain', 'pavers', 'lanePaving', 'lampPool', 'shadow', 'faience'];

// Batch colours without writing new names into the city material dictionary.
// Only the flooring and light pools follow the terrain grid. Shop fittings
// are level, with legs sunk to meet the local slope.
export class Street extends Plaza {
  constructor(site) {
    super({});
    this.site = site;
    this.datum = height(site.x, site.z);
  }
  base(x, z) { return height(...this.site.world(x, z)) - this.datum + 0.11; }
  picture(id, a, b, y, h) {
    this.wall('print', a, b, y, h);
    const art = typeof id === 'number', i = art ? id : labels.indexOf(id);
    const x = art ? i * 384 : (i % 3) * 512, t = art ? 640 : Math.floor(i / 3) * 128;
    const u = (x + 3) / 1536, v = 1 - (t + 3) / 1024;
    const r = (x + (art ? 381 : 509)) / 1536, d = 1 - (t + (art ? 381 : 125)) / 1024;
    this.parts.print.uv.splice(-8, 8, u, d, r, d, r, v, u, v);
  }
  sign(id, x, y, z, w, h = w / 4) {
    this.picture(id, [x - w / 2, z], [x + w / 2, z], y, h);
  }
  panel(key, x, y, z, w, h) {
    this.wall(key, [x - w / 2, z], [x + w / 2, z], y, h);
  }
  // Half-round window in any vertical plane. The splayed stone infill above
  // the opening and the reveal are separate from the thin luminous rim.
  arch(a, b, spring, rise, top, stone, pane, rim, n = 14) {
    const dx = (b[0] - a[0]) / 2, dz = (b[1] - a[1]) / 2, r = Math.hypot(dx, dz);
    const at = (t, y, f) => [a[0] + dx * (1 + t) - f * dz / r, y, a[1] + dz * (1 + t) + f * dx / r];
    for (let i = 0; i < n; i++) {
      const p = i * Math.PI / n, q = (i + 1) * Math.PI / n, u = -Math.cos(p), v = -Math.cos(q);
      const h = spring + rise * Math.sin(p), k = spring + rise * Math.sin(q);
      if (pane) this.quad(pane, at(u, spring, 0), at(v, spring, 0), at(v, k, 0), at(u, h, 0));
      if (stone) {
        this.quad(stone, at(u, h, 0.16), at(v, k, 0.16), at(v, top, 0.16), at(u, top, 0.16));
        this.quad(stone, at(u, h, 0), at(v, k, 0), at(v, k, 0.16), at(u, h, 0.16));
      }
      if (rim) this.quad(rim, at(u, h, 0.19), at(v, k, 0.19), at(v, k + 0.09, 0.19), at(u, h + 0.09, 0.19));
    }
  }
  // A glazed upper block with aligned floor divisions around all four sides.
  upper(key, x, y, z, w, d, h, floors) {
    const corners = [[x-w/2,z-d/2],[x-w/2,z+d/2],[x+w/2,z+d/2],[x+w/2,z-d/2]];
    for (let i = 0; i < 4; i++) {
      const a = corners[i], b = corners[(i + 1) % 4];
      this.wall(key, a, b, y, h, Math.round((i % 2 ? w : d) / 2) / 4, floors / 4);
    }
    this.floor('iron', x, z, w, d, y + h);
  }
  finish(parent, name, materials) {
    const root = new T.Group(), rigid = new T.Group(), paved = new T.Group();
    const site = this.site, grouped = {};
    for (const [key, src] of Object.entries(this.parts)) {
      const type = key in paint ? 'stone' : key in lights ? 'neon' : key in facades ? 'glass' : key;
      const dst = grouped[type] ??= { pos: [], uv: [], idx: [], tint: [] };
      const start = dst.pos.length / 3, rgb = colors.get(key);
      if (rgb) for (let j = 0; j < src.pos.length; j += 3) dst.tint.push(...rgb);
      for (const a of src.pos) dst.pos.push(a);
      for (const b of src.uv) dst.uv.push(b);
      for (const index of src.idx) dst.idx.push(start + index);
    }
    for (const [key, data] of Object.entries(grouped)) {
      const g = new T.BufferGeometry(), draped = ground.includes(key);
      g.setAttribute('position', new T.Float32BufferAttribute(data.pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(data.uv, 2));
      if (data.tint.length) g.setAttribute('color', new T.Float32BufferAttribute(data.tint, 3));
      g.setIndex(data.idx);
      g.computeVertexNormals();
      if (draped) g.rotateY(-site.angle);
      const m = mesh(draped ? paved : rigid, g, materials[key] || mats[key]);
      m.castShadow = key === 'stone' || key === 'glass';
    }
    groundGroup(paved, site.x, site.z, ground.map(k => mats[k]));
    rigid.position.y = this.datum;
    rigid.rotation.y = -site.angle;
    root.position.set(site.x, 0, site.z);
    root.name = 'Jordan · ' + name;
    root.add(paved, rigid); parent.add(root);
    return root;
  }
}

export const sides = [-1, 1];
export function room(p, h, key, finish = 'iron', ceiling = true) {
  const { w, d, door, gap } = p.site;
  p.box(key, 0, -2, -d, w * 2, h + 2, 0.36);
  if (ceiling) p.floor(key, 0, 0, w * 2, d * 2, h);
  for (const s of sides) {
    p.box(key, s * w, -2, 0, 0.36, h + 2, 2 * d);
    const a = door + gap * s, b = w * s, n = Math.ceil(Math.abs(b - a) / 2.4);
    p.panel('clear', (a + b) / 2, -1.6, d, Math.abs(b - a), h + 1.6);
    for (let i = 0; i <= n; i++)
      p.box(finish, a + (b - a) * i / n, -1.7, d, i ? 0.089 : 0.21, h + 1.7, 0.19);
    p.box(finish, a + 0.17 * s, p.base(a, d) + 0.72, d + 0.15, 0.044, 0.85, 0.052);
  }
  p.box(finish, 0, h - 0.15, d, 2 * w, 0.15, 0.24);
}
export function awning(p, y, reach, color) {
  const { d, w } = p.site, n = 2 * Math.floor(w / 0.65) + 1, pitch = (2 * w - 0.22) / n;
  for (let i = 0; i < n; i++) {
    const a = -w + 0.11 + i * pitch, b = a + pitch, z = d + reach;
    const shade = i % 2 ? 'cream' : color;
    p.quad(shade, [a,y,z], [b,y,z], [b,y+0.68,d], [a,y+0.68,d]);
    p.panel(shade, (a + b) / 2, y - 0.26, z, pitch, 0.26);
    if (i % 6 === 0) beam(p, 'brass', [a,y-0.18,d], [a,y,z], 0.049);
  }
  p.box('glow', 0, y - 0.07, d + reach - 0.18, w * 2 - 0.36, 0.04, 0.064);
}
