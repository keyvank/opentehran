import * as T from '../vendor/three.module.min.js';
import { Plaza, tau } from '../plaza.js';
import { arch, beam } from '../architecture.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { groundGroup, height } from '../terrain.js';
import { bounds, sides, stops, world } from './sattarkhan-plan.js';

const { cos, sin, PI } = Math;
const colours = {
  bone: 0xffefd3, cream: 0xead8b4, clay: 0xbf6541, copper: 0xcd8248, gold: 0xd9a344,
  wood: 0x945339, earth: 0x6a3b2e, walnut: 0x412622, iron: 0x263542, slate: 0x465661,
  steel: 0xb5c6c6, pearl: 0xe7eeed, ink: 0x133758, turquoise: 0x15a9ac, peacock: 0x126669,
  date: 0x89343a, red: 0xc53538, plum: 0x673a67, orange: 0xf5802e, honey: 0xffc448,
  leaf: 0x507631, lime: 0x99b33c, rose: 0xe84e62, white: 0xffffff,
  amber: 0xffcd85, ice: 0x9deffd, milk: 0xfff0ce,
};
const tint = Object.fromEntries(Object.entries(colours).map(([k, c]) => [k, new T.Color(c)]));
const labels = {
  park: ['بوستان ستارخان', 'SATTARKHAN  PARK', '#0a594e'],
  chess: ['شطرنج', 'CHESS  GARDEN', '#472c24'],
  gol: ['رستوران گل‌محمدی', 'GOL  MOHAMMADI', '#722339'],
  tea: ['چای و نبات', 'TEA   •   ROCK CANDY', '#1d5953'],
  sadr: ['رستوران صدر تبریزی', 'SADR  TABRIZI', '#174977'],
  grill: ['کباب و نان داغ', 'KABAB   •   HOT BREAD', '#7b2822'],
  akbar: ['آبمیوه اکبر مشتی', 'AKBAR  MASHTI', '#185448'],
  icecream: ['بستنی سنتی', 'SAFFRON  ICE  CREAM', '#b84427'],
  noyan: ['گالری فرش نویان', 'NOYAN  CARPETS', '#862135'],
  row: ['خیابان ستارخان', 'SATTAR  KHAN  ST.', '#155185'],
  decor: ['تزئینات شهر آذین', 'SHAHR  AZIN  •  DECOR', '#4b344d'],
  bazaar: ['بازار سنتی ستارخان', 'SATTARKHAN  BAZAAR', '#123766'],
  copper: ['مسگری', 'COPPERSMITH', '#864724'],
  spice: ['ادویه و خشکبار', 'SPICES  &  NUTS', '#573329'],
  pardisan: ['مجتمع تجاری پردیسان', 'PARDISAN', '#174154'],
  negin: ['مجتمع تجاری نگین', 'N E G I N', '#343643'],
  marjan: ['پاساژ مرجان', 'MARJAN  PASSAGE', '#903546'],
  kish: ['مرکز خرید کیش', 'KISH   TRADE   CENTER', '#044e67'],
  kids: ['دنیز کیدز', 'DENIZ  KIDS', '#913963'],
  casa: ['چینی زرین', 'ZARIN  PORCELAIN', '#124475'],
  vida: ['مانتو ویدا', 'VIDA  •  FASHION', '#573652'],
  jewels: ['طلا و جواهر', 'GOLD  &  JEWELLERY', '#2d3742'],
  tohid: ['مجموعه ورزشی توحید', 'TOHID  SPORTS  COMPLEX', '#173560'],
  futsal: ['فوتسال', 'FUTSAL', '#c54b23'],
};

// One print sheet: 24 enamel signs, three designs of hand-knotted carpet,
// coloured orosi, a window bay and stock for the specialist shopping street.
const crops = {};
function printSheet() {
  return graphic(1536, 1024, (c, width, height) => {
    function tile(id, x, y, w, h, draw) {
      crops[id] = [(x + 2) / width, 1 - (y + h - 2) / height, (x + w - 2) / width, 1 - (y + 2) / height];
      c.save();
      c.translate(x, y);
      c.beginPath(); c.rect(0, 0, w, h); c.clip();
      draw();
      c.restore();
    }
    const fill = (col, ...box) => { c.fillStyle = col; c.fillRect(...box); };
    const circle = (col, x, y, r) => {
      c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, tau); c.fill();
    };
    function star(col, x, y, r, n = 8, ratio = 0.54) {
      c.fillStyle = col;
      c.beginPath();
      for (let j = 0; j < n * 2; j++) {
        const t = j * PI / n, d = j % 2 ? ratio * r : r;
        c.lineTo(x + d * cos(t), y + d * sin(t));
      }
      c.closePath(); c.fill();
    }
    const ivory = '#fff4d8', sand = '#f2bb61', navy = '#132945', blue = '#18a3ad';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    Object.entries(labels).forEach(([id, [fa, en, bg]], i) => {
      tile(id, (i % 4) * 384, Math.floor(i / 4) * 96, 384, 96, () => {
        fill(bg, 0, 0, 384, 96);
        c.strokeStyle = '#e7bf78'; c.lineWidth = 1.8;
        c.strokeRect(6, 6, 372, 84);
        for (const x of [18, 366]) {
          star(sand, x, 48, 10); star(bg, x, 48, 5);
        }
        c.fillStyle = ivory; c.direction = 'rtl'; c.font = 'bold 45px Vazir, sans-serif';
        c.fillText(fa, 192, 34, 314);
        c.fillStyle = '#ffdb91'; c.direction = 'ltr'; c.font = 'bold 22px Inter, sans-serif';
        c.fillText(en, 192, 72, 311);
      });
    });
    for (let i = 0; i < 3; i++) tile('rug' + i, 192 * i, 576, 192, 448, () => {
      const base = ['#94253a', '#124758', '#bb5733'][i], light = [sand, ivory, blue][i];
      for (const [k, col] of [navy, ivory, base, sand, navy, ivory, base].entries()) {
        const b = [0, 5, 7, 9, 10, 23, 26][k];
        fill(col, b, b, 192 - b * 2, 448 - b * 2);
      }
      for (let y = 16; y < 447; y += 16) for (const x of [16, 176]) star(light, x, y, 7, 6);
      for (let x = 32; x < 175; x += 16) for (const y of [16, 432]) star(light, x, y, 7, 6);
      for (let x = 32; x <= 160; x += 16) for (let y = 32; y <= 416; y += 16) {
        star((x + y) % 32 ? navy : light, x, y, 6, 4); circle(ivory, x, y, 1.6);
      }
      for (const y of [92, 224, 356]) for (const [k, col] of [light, navy, ivory, base, light, navy].entries())
        star(col, 96, y, [66, 60, 42, 34, 23, 10][k], i === 1 ? 4 : 12, 0.73);
      for (let y = 1; y < 448; y += 3) fill('#17090b22', 0, y, 192, 1);
    });
    tile('orosi', 576, 576, 192, 448, () => {
      fill('#48221e', 0, 0, 192, 448);
      for (let x = 0; x <= 192; x += 48) for (let y = 0; y <= 448; y += 48) {
        star([blue, '#982d49', sand][((x + y) / 48) % 3], x, y, 22, 8, 0.74);
        star(ivory, x, y, 13); star(navy, x, y, 10);
        star(y % 96 ? '#9ac061' : '#32719b', x + 24, y + 24, 21, 4);
      }
      for (const x of [2, 94, 186]) fill('#774126', x, 0, 5, 448);
    });
    tile('pane', 768, 576, 192, 448, () => {
      const sky = c.createLinearGradient(0, 0, 42, 448);
      ['#244856', '#83b2c7', '#42718b', '#1d3249', '#577989'].forEach((col, i) => sky.addColorStop(i / 4, col));
      fill(sky, 0, 0, 192, 448);
      for (let x = 0; x < 192; x += 15) {
        const h = 70 + 68 * Math.abs(cos(x * 7));
        fill('#162c3f4d', x, 317 - h, 15, h);
      }
      for (const x of [0, 93, 186]) fill('#142533', x, 0, 6, 448);
      for (const y of [0, 88, 435]) {
        fill('#162534', 0, y, 192, 13); fill('#8badaf', 0, y + 10, 192, 2);
      }
      fill('#ffefba88', 7, 19, 84, 5);
    });
    for (const [k, id] of ['coats', 'jewelry', 'china'].entries())
      tile(id, (5 + k) * 192, 576, 192, 448, () => {
        const inks = ['#be4d43', '#e7c288', '#2d8483', '#995361', '#9eb38f', ivory];
        fill(['#82604b', '#392926', '#234259'][k], 0, 0, 192, 448);
        for (let r = 0; r < (k ? 5 : 2); r++) {
          const y = r * (k ? 86 : 210) + 10;
          fill('#26181c', 0, y, 192, 9); fill('#fff2c7', 0, y + 9, 192, 4);
          for (let j = 0; j < 3; j++) {
            const x = 32 + j * 64;
            if (k === 0) {
              const col = inks[r * 3 + j];
              fill('#463137', x - 1, y + 13, 3, 24);
              fill(col, x - 26, y + 35, 52, 83); fill(col, x - 19, y + 39, 38, r ? 131 : 159);
              fill('#23131b62', x, y + 35, 2, 135); fill('#32232b', x - 21, y + 89, 42, 7);
              for (let h = 50; h < 115; h += 15) circle(sand, x + 5, y + h, 2);
            } else if (k === 1) {
              fill('#140f19', x - 16, y + 29, 32, 46); circle('#171325', x, y + 53, 24);
              c.strokeStyle = sand; c.lineWidth = 3; c.beginPath();
              c.moveTo(x - 15, y + 32); c.lineTo(x, y + 61); c.lineTo(x + 15, y + 32); c.stroke();
              star(ivory, x, y + 61, 8);
            } else {
              for (const [i, col] of [ivory, blue, ivory, navy, ivory].entries())
                circle(col, x, y + 53, [29, 27, 24, 19, 17][i]);
              star(navy, x, y + 53, 15, 7); star(sand, x, y + 53, 8);
            }
          }
        }
        fill('#faf3bf14', 11, 0, 29, 448);
      });
  });
}

function palette() {
  const prints = printSheet();
  return {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    lit: new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true }),
    print: lambert(0xffffff, prints, { emissive: 0xffffff, emissiveMap: prints }),
    glass: new T.MeshStandardMaterial({ side: T.DoubleSide, color: 0x58849c, roughness: 0.21, metalness: 0.42 }),
  };
}

// The same local frame is used by the plan and the artist. Coloured metals,
// wood, enamel and ceramics are a single vertex-colour batch per layer.
class Street extends Plaza {
  constructor(q) {
    super({});
    this.site = q;
  }
  quad(key, ...p) {
    if (this.level != null) {
      for (let i = 0; i < 4; i++) {
        const [u, y, v] = p[i];
        p[i] = [u, y + this.level - height(...world(this.site, u, v)), v];
      }
    }
    const colour = tint[key];
    if (!colour) return super.quad(key, ...p);
    const layer = key === 'amber' || key === 'ice' || key === 'milk' ? 'lit' : 'paint';
    super.quad(layer, ...p);
    const rgb = this.parts[layer].tint ??= [];
    for (let i = 0; i < 4; i++) rgb.push(colour.r, colour.g, colour.b);
  }
  disc(key, x, z, y, a, b, h, n = 14) {
    this.lathe(key, x, z, y, [[a, 0], [a, h], [0, h]], n, b / a);
  }
  stamp(id, ...p) {
    this.quad('print', ...p);
    const [u, v, a, b] = crops[id];
    this.parts.print.uv.splice(-8, 8, u, v, a, v, a, b, u, b);
  }
  print(id, a, b, y, h) {
    this.stamp(id, [a[0], y, a[1]], [b[0], y, b[1]], [b[0], y + h, b[1]], [a[0], y + h, a[1]]);
  }
  sign(id, x, y, z, w, h, reverse = false) {
    const s = reverse ? -1 : 1;
    this.box('gold', x, y - h / 2 - 0.04, z, w + 0.08, h + 0.08, 0.16);
    this.print(id, [x - s * w / 2, z + s * 0.09], [x + s * w / 2, z + s * 0.09], y - h / 2, h);
  }
  block(key, p, h, y = 0) {
    this.box(key, p.x, y, p.z, p.w, h, p.d);
  }
  finish(parent, kit) {
    const q = this.site;
    parent.name = q.place[0];
    parent.position.set(q.x, 0, q.z);
    if (this.trees) parent.userData.trees = this.trees.map(([x, z, ...p]) =>
      [x * q.c - z * q.s, z * q.c + x * q.s, ...p]);
    const datum = height(q.x, q.z);
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      g.rotateY(-q.angle);
      // Pavements and thresholds follow grade. Fade out the tilt above
      // the plinth so the roof trusses, lit lettering and cornices are level.
      if (q.id !== 'park') {
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const y = p.getY(i);
          if (y <= 0.6) continue;
          const rise = height(q.x + p.getX(i), q.z + p.getZ(i)) - datum;
          p.setY(i, y - Math.min(1, (y - 0.6) / 3.2) * rise);
        }
      }
      const m = mesh(parent, g, kit[key] ?? mats[key]);
      m.castShadow = ['paint', 'glass', 'bond'].includes(key);
    }
    groundGroup(parent, q.x, q.z, [mats.walk, mats.pavers, mats.porcelain,
      mats.lampPool, mats.shadow, kit.court]);
  }
}

function lantern(b, x, z, top, y = 2.84) {
  b.rod('iron', [x, y + 0.23, z], [x, top, z], 0.024, 0.024, 4);
  b.lathe('amber', x, z, y, [[0.08, -0.29], [0.23, 0.04], [0.17, 0.23]], 8);
  b.lathe('copper', x, z, y, [[0.25, 0.23], [0.09, 0.32], [0.04, 0.39]], 8);
  b.lathe('gold', x, z, y, [[0, -0.43], [0.13, -0.26]], 8);
  for (const s of sides)
    b.rod('earth', [x + s * 0.09, y - 0.29, z], [x + s * 0.24, y + 0.23, z], 0.016, 0.016, 4);
  b.floor('lampPool', x, z, 5, 5, 0.196);
}

function landscape(b, q, detail) {
  for (const { type, x, z, w, d, h } of q.parts) {
    if (!detail && (type === 'tree' || type === 'cypress')) b.tree(x, z, h, type, 0.14);
    if (!detail) continue;
    if (type === 'lamp') b.lamp(x, z, 3.5);
    if (type === 'bench') b.bench(x, z, Math.sign(x) * PI / 2);
    if (type === 'planter') {
      b.box('slate', x, 0, z, w, 0.46, d);
      b.box('cream', x, 0.45, z, w + 0.06, 0.09, d + 0.05);
      b.box('earth', x, 0.54, z, w - 0.16, 0.015, d - 0.16);
      for (let i = 0; i < Math.ceil(w * 2); i++) {
        const u = x + w * ((i + 0.5) / Math.ceil(2 * w) - 0.5);
        b.tree(u, z, 0.68 + 0.14 * cos(u), 'hedge', 0.55);
        for (let k = 0; k < 5; k++) {
          const a = u + 0.14 * cos(4 * k), v = z + 0.18 * sin(4 * k);
          b.quad(k % 2 ? 'rose' : 'honey', [a - 0.07, 1.06, v], [a, 0.92, v],
            [a + 0.04, 0.98, v], [a + 0.09, 1.1, v + 0.08]);
        }
      }
    }
  }
}

function vessel(b, x, y, z, r, key) {
  const profile = [[0.56, 0], [0.98, 0.62], [1, 0.94], [0.33, 1.65],
    [0.42, 1.84], [0.27, 1.84], [0.29, 1.46]];
  b.lathe(key, x, z, y, profile.map(([a, d]) => [a * r, d * r]), 10);
  b.lathe('gold', x, z, y, [[1.01 * r, 0.8 * r], [1.01 * r, 0.95 * r]], 10);
}

function shopWindow(b, id, x, z, w, sign) {
  const n = Math.max(2, Math.round(w / 1.56)), span = w / n;
  for (let i = 0; i < n; i++) {
    const u = x + (i - n / 2) * span;
    b.print(id, [u, z + 0.02], [u + span, z + 0.02], 0.39, 2.71);
    b.box('steel', u, 0.21, z + 0.06, 0.075, 2.98, 0.14);
  }
  b.box('slate', x, 0.09, z + 0.09, w, 0.28, 0.21);
  b.box('milk', x, 3.13, z + 0.16, w, 0.063, 0.12);
  if (sign) b.sign(sign, x, 3.65, z + 0.13, Math.min(4.5, w - 0.2), 0.8);
}

function gallery(b, q, detail) {
  const { id, width, depth, floors, aisle } = q;
  const [trim, cladding, goods, shop] = {
    pardisan: ['copper', 'cream', 'coats', 'vida'],
    negin: ['gold', 'iron', 'jewelry', 'jewels'],
    marjan: ['date', 'bone', 'china', 'casa'],
    kish: ['turquoise', 'pearl', 'coats', 'kids'],
  }[id];
  const top = 4.45 + floors * 3.3, a = aisle / 2, w = width / 2;
  const kish = id === 'kish', widthSign = kish ? 7.8 : 5.55;
  for (const p of q.parts) {
    if (p.type === 'back') {
      if (!detail) b.block(cladding, p, top);
      else b.sign(shop, 0, 2.3, 0.82 - depth, aisle - 0.65, 1.16);
    }
    if (p.type !== 'shop') continue;
    const { x, z, w, d } = p, face = z + d / 2, side = Math.sign(x);
    if (!detail) {
      b.block('slate', p, 4.38);
      b.box('glass', x, 4.35, z, w, top - 4.35, d);
      continue;
    }
    shopWindow(b, goods, x, face, w, shop);
    const count = Math.round(d / 1.55);
    for (let i = 0; i < count; i++) {
      const u = (a - 0.04) * side;
      const front = face - d * i / count, end = front - d / count;
      b.print(goods, [u, side > 0 ? end : front], [u, side > 0 ? front : end], 0.44, 2.77);
      b.box(trim, u, 0.15, front, 0.17, 3.8, 0.08);
    }
    b.box('amber', side * (a - 0.12), 3.32, z, 0.1, 0.07, d);
    b.box(trim, side * (a - 0.12), 0.28, z, 0.21, 0.16, d);
    // Jewellery busts, pierced pottery and colourful spools of cloth.
    for (let i = 0; i < 3; i++) {
      const u = (a - 0.22) * side, v = z + (i - 1) * 1.04;
      b.disc(cladding, u, v, 0, 0.33, 0.33, 0.73);
      if (id === 'marjan') vessel(b, u, 0.74, v, 0.28, i === 1 ? 'turquoise' : 'bone');
      else if (id === 'negin') {
        b.lathe('slate', u, v, 0.73, [[0.12, 0], [0.24, 0.28], [0.086, 0.44], [0.1, 0.54]], 10);
        for (const s of sides) b.rod('gold', [u - side * 0.11, 1.17, v + s * 0.1],
          [u - side * 0.25, 0.93, v], 0.017);
        b.ball('milk', u - side * 0.25, 0.93, v, 0.042);
      } else {
        for (let j = 0; j < 5; j++) b.box(['plum', 'honey', 'turquoise', 'bone', 'date'][j],
          u + 0.02 * sin(j), 0.73 + 0.09 * j, v, 0.35, 0.083, 0.51);
      }
    }
  }
  if (detail) {
    const apron = kish ? 11.6 : 5.2;
    b.floor('pavers', 0, apron / 2, width, apron, 0.15, 2.5);
    b.floor('porcelain', 0, -depth / 2, width, depth, 0.16, 2.4);
    for (const s of sides) {
      b.floor(trim, s * (a - 0.6), -depth / 2, 0.09, depth, 0.18);
      for (let z = -2; z > -depth; z -= 3.3) {
        b.box('ice', s * (a - 0.53), 4.064, z, 0.12, 0.05, 2.7);
        b.floor('lampPool', s * 1.5, z, 5, 5, 0.2);
      }
      if (kish) b.box('milk', s * 14, 4.1, -8.13, 17.4, 0.065, 0.12);
    }
    // A ribbed transparent barrel light over Kish, an inverted V at
    // Pardisan, gold lattice at Negin and a terracotta fan over Marjan.
    if (kish) {
      for (let j = 0; j < 12; j++) {
        const p = (i, v) => [a * cos(PI * i / 12), top + sin(PI * i / 12) * 2.85, v];
        b.quad('clear', p(j, -depth), p(j, 0), p(j + 1, 0), p(j + 1, -depth));
        for (let z = 0; z >= -depth; z -= 4.2) beam(b, 'steel', p(j, z), p(j + 1, z), 0.12);
      }
    } else if (id === 'negin') {
      for (const s of sides)
        for (let i = 0; i < floors - 1; i++) {
          const y = 4.65 + 3.3 * i;
          for (const dir of sides) {
            const u = s * (a + 2.6);
            beam(b, 'gold', [u - dir * 2.32, y, 0.54], [u + dir * 2.32, y + 3.3, 0.54], 0.14);
          }
        }
    } else if (id === 'marjan') {
      for (let i = 0; i < 17; i++) {
        const t = PI * i / 16;
        b.rod(i % 2 ? 'copper' : 'bone', [0, 4.08, 0.52],
          [3.8 * cos(t), 4.08 + 2.83 * sin(t), 0.54], 0.046, 0.096, 5);
      }
    } else {
      for (const s of sides) beam(b, 'copper', [0, 4, 0.6], [s * 2.45, top, 0.6], 0.25);
    }
    return;
  }
  if (!kish) {
    b.box(cladding, 0, 4.15, -depth / 2, width, 0.29, depth);
    b.floor(cladding, 0, -depth / 2, width, depth, 4.15);
  }
  for (const s of sides) {
    const span = w - a, x = s * (w + a) / 2;
    if (kish) {
      b.box(cladding, x, 4.15, -depth / 2, span, 0.29, depth);
      b.floor(cladding, x, -depth / 2, span, depth, 4.15);
    }
    const n = kish ? 10 : 3;
    for (let j = 0; j < floors; j++) {
      const y = 4.45 + j * 3.3;
      for (let i = 0; i < n; i++) {
        const u = x + span * (i / n - 0.5);
        b.print('pane', [u, 0.036], [u + span / n, 0.036], y, 2.88);
      }
      b.box(cladding, x, y + 2.87, -depth / 2, span + 0.62, 0.43, depth + 0.7);
      b.box(trim, x, y + 2.91, 0.37, span + 0.42, 0.14, 0.11);
      if (kish) {
        b.box('steel', x, y, -8.15, span, 3.25, 3.5);
        b.box('ice', x, y + 2.86, 0.38, span - 0.25, 0.045, 0.08);
      }
    }
    for (let i = 0; i <= n; i++) {
      const u = x + span * (i / n - 0.5);
      b.box(trim, u, 4.11, 0.22, 0.18, top - 3.75, id === 'pardisan' ? 0.94 : 0.48);
    }
    b.box(cladding, s * (a + 0.13), 0, 0.13, 0.34, top + 0.43, 0.66);
    b.box('ice', s * (a + 0.13), 0.33, 0.47, 0.075, top - 0.32, 0.026);
    b.box('slate', x, top, -depth / 2, span + 0.35, 0.24, depth + 0.45);
  }
  if (!kish) {
    b.box('glass', 0, 4.43, -depth / 2, aisle, top - 4.43, depth);
    b.box(cladding, 0, top, -depth / 2, aisle, 0.24, depth);
  } else {
    for (let z = -4; z >= -14; z -= 5) {
      b.box('pearl', 0, 8.2, z, aisle, 0.28, 1.9);
      b.box('glass', 0, 8.48, z + 0.9, aisle, 1, 0.07);
      b.box('ice', 0, 9.48, z + 0.9, aisle, 0.05, 0.09);
    }
  }
  b.box(cladding, 0, 4.22, 0.75, widthSign + 1.3, 0.23, 2.3);
  b.box('milk', 0, 4.15, 1.9, widthSign + 1.3, 0.078, 0.088);
  b.sign(id, 0, 3.62, 0.5, widthSign, kish ? 1.34 : 1.11);
}

function awning(b, x, z, y, w, reach, hue) {
  const n = Math.ceil(w / 0.48);
  for (let i = 0; i < n; i++) {
    const u = x - w / 2 + i * w / n, end = u + w / n;
    const key = i % 2 ? 'bone' : hue;
    b.quad(key, [u, y, z], [end, y, z], [end, y - 0.48, z + reach], [u, y - 0.48, z + reach]);
    b.wall(key, [u, z + reach], [end, z + reach], y - 0.69, 0.21);
  }
  for (const s of sides) {
    const u = x + s * (w / 2 - 0.06);
    b.rod('iron', [u, y - 1, z], [u, y - 0.52, z + reach], 0.04);
  }
}

function bazaar(b, q, detail) {
  if (!detail) {
    // Brick barrel in short bays; the rib ends frame an open street view.
    for (let j = 0; j < 20; j++) {
      const p = (i, z) => [3.18 * cos(PI * i / 20), 3 + 2.25 * sin(PI * i / 20), z];
      b.quad('bond', p(j, 0), p(j, -22), p(j + 1, -22), p(j + 1, 0), 9, 0.28);
    }
    for (const z of [0.2, -22.2]) {
      b.box('copper', 0, 5.26, z, 7.5, 0.25, 1.1);
      b.sign('bazaar', 0, 4.66, z + (z > 0 ? 0.47 : -0.47), 5.24, 1.12, z < 0);
      arch(b, 'faience', 0, 2.56, z + (z > 0 ? 0.45 : -0.45), 2.72, 1.87, 0.34, 1.65);
      for (const s of sides) {
        b.box('cream', 3.21 * s, 5.44, z, 0.68, 0.31, 0.8);
        b.lathe('turquoise', s * 3.21, z, 5.74, [[0.35, 0], [0.42, 0.28], [0.3, 0.56], [0, 0.91]], 12);
      }
    }
    for (const p of q.parts) {
      if (p.type === 'partition') b.block('bond', p, 4);
      if (p.type === 'pier') b.block('clay', p, 5.33);
      if (p.type === 'stall') {
        b.block('wood', p, 0.89);
        b.block('cream', p, 0.28, 3.59);
      }
    }
    return;
  }
  b.floor('pavers', 0, -9.6, 12.65, 26.4, 0.15, 2);
  b.floor('porcelain', 0, -11, 4.6, 22.7, 0.162, 2);
  for (let i = 0; i <= 4; i++) {
    arch(b, 'cream', 0, 3, -i * 5.5, 2.98, 2.08, 0.2);
    if (i < 4) lantern(b, 0, -2.72 - i * 5.5, 5.29, 3.42);
  }
  for (const { type, x, z, h } of q.parts) {
    if (type !== 'stall') continue;
    const s = Math.sign(x);
    b.box('copper', x, 0.9, z, 3.36, 0.08, 5.3);
    b.box('milk', 3.35 * s, 3.49, z, 0.12, 0.07, 4.8);
    for (const v of [z - 2.6, z + 2.6]) b.box('wood', 3 * s, 0, v, 0.24, 3.65, 0.23);
    const china = (s < 0) !== (h % 2 === 0);
    b.print(china ? 'copper' : 'spice', [s * 2.73, z - s * 1.55], [s * 2.73, z + s * 1.55], 2.75, 0.76);
    if (h === 0) b.sign(china ? 'copper' : 'spice', s * 4.8, 3, -0.14, 2.35, 0.65);
    for (let i = 0; i < 6; i++) {
      const v = z + (i - 2.5) * 0.79;
      if (china) {
        vessel(b, s * 3.14, 0.98, v, 0.22 + 0.065 * (i % 3), i % 3 ? 'copper' : 'turquoise');
        vessel(b, s * 4.24, 0.98, v, 0.36, 'copper');
      } else {
        const key = ['red', 'honey', 'lime', 'orange', 'date', 'cream'][i];
        b.lathe('cream', 3.07 * s, v, 0.98, [[0.23, 0], [0.35, 0.24], [0.31, 0.32]], 10);
        b.lathe(key, 3.07 * s, v, 1.29, [[0.31, 0], [0.24, 0.16], [0, 0.44]], 10);
        for (let j = 0; j < 5; j++) b.box(key, s * 4.28, 0.98 + j * 0.2, v, 0.67, 0.18, 0.73);
      }
    }
  }
}

function rugRow(b, q, detail) {
  if (!detail) {
    for (const p of q.parts) {
      if (p.type === 'back' || p.type === 'frame') b.block('bond', p, 5);
      if (p.type === 'shop') b.block('cream', p, 13);
    }
    b.box('clay', 0, 4.23, -8.15, 15, 0.81, 16.7);
    b.floor('cream', 0, -8, 15, 16.4, 4.22);
    b.box('copper', 0, 5, -8.15, 15.26, 0.18, 17.1);
    b.sign('noyan', 0, 3.97, 0.4, 6, 1.32);
    b.sign('row', -5.3, 4.5, 0.4, 3, 0.77);
    b.sign('decor', 13.3, 4.46, 5.13, 6.8, 1.35);
    for (let j = 0; j < 2; j++) {
      for (let i = 0; i < 6; i++) b.print('pane', [7.95 + i * 1.8, 5.035], [9.6 + i * 1.8, 5.035],
        5.78 + j * 3.44, 2.49);
      b.box('wood', 13.3, 5.55 + j * 3.44, 5, 11.6, 0.21, 0.64);
    }
    return;
  }
  b.floor('porcelain', 0, -2.22, 15, 28.7, 0.151, 2.6);
  b.floor('pavers', 13.3, 7.9, 11.6, 6.8, 0.15, 2);
  shopWindow(b, 'orosi', 13.3, 5, 11.54);
  awning(b, 13.3, 5.05, 3.81, 11.5, 1.67, 'date');
  for (const s of sides) {
    const u = 5.84 * s;
    b.box('walnut', u, 0, -6.8, 1.68, 0.26, 12.6);
    for (let i = 0; i < 6; i++) {
      const z = -1.05 - i * 2.03;
      b.print('rug' + ((i + (s > 0 ? 1 : 0)) % 3),
        [u, z - 0.94 - s * 0.94], [u, z - 0.94 + s * 0.94], 0.81, 3.06);
      b.rod('gold', [u, 3.88, z - 1.92], [u, 3.88, z + 0.06], 0.06);
      b.rod(['plum', 'date', 'turquoise'][i % 3], [u - s * 0.56, 0.5, z - 1.7],
        [u - s * 0.56, 0.5, z], 0.21, 0.21, 12);
      b.rod('cream', [u - s * 0.56, 0.5, z - 0.32], [u - s * 0.56, 0.5, z - 0.19], 0.224);
    }
    b.print('rug' + (s + 1), [s * 5.65 - 1, 0.09], [s * 5.65 + 1, 0.09], 0.5, 3.47);
    b.box('earth', s * 1.65, 0.13, -13.6, 0.16, 3.66, 0.42);
  }
  for (let i = 0; i < 3; i++) {
    const v = -0.48 - i * 4.1;
    b.stamp('rug' + i, [-1.22, 0.184, v], [1.22, 0.184, v],
      [1.22, 0.184, v - 3.79], [-1.22, 0.184, v - 3.79]);
    lantern(b, 0, v - 1.68, 4.22);
  }
  for (const y of [0.51, 3.53]) b.rod('wood', [-1.91, y, -13.6], [1.91, y, -13.6], 0.13);
  for (let i = 0; i < 36; i++) b.box('cream', (i - 17.5) * 0.078, 0.5, -13.6, 0.016, 2.98, 0.019);
  b.print('rug1', [-1.39, -13.53], [1.39, -13.53], 0.49, 1.65);
}

function meal(b, x, z, y) {
  b.disc('bone', x, z, y, 0.33, 0.22, 0.03, 12);
  b.disc('white', x - 0.12, z, y + 0.03, 0.135, 0.14, 0.055, 9);
  b.disc('honey', x - 0.12, z, y + 0.085, 0.08, 0.09, 0.01, 8);
  for (const s of sides) {
    b.box('earth', x + 0.09 + 0.046 * s, y + 0.03, z, 0.069, 0.055, 0.31);
    b.disc('red', x + 0.21, z + 0.055 * s, y + 0.03, 0.052, 0.052, 0.06, 8);
  }
}

function samovar(b, u, v, y) {
  b.lathe('gold', u, v, y, [[0.35, 0], [0.26, 0.16], [0.17, 0.28], [0.42, 0.49],
    [0.43, 0.85], [0.35, 0.99], [0.44, 1.04], [0.22, 1.15], [0.21, 1.29]], 16, 1, 0.1);
  for (const s of sides) {
    b.rod('copper', [u + s * 0.35, y + 0.78, v], [u + s * 0.59, y + 0.91, v], 0.052);
    b.box('walnut', u + s * 0.58, y + 0.88, v, 0.13, 0.12, 0.36);
  }
  b.rod('copper', [u, y + 0.51, v + 0.37], [u, y + 0.5, v + 0.65], 0.046);
  b.rod('gold', [u, y + 0.39, v + 0.64], [u, y + 0.64, v + 0.64], 0.036);
  b.ball('walnut', u, y + 0.67, v + 0.64, 0.075);
  vessel(b, u, y + 1.29, v, 0.19, 'bone');
}

function golMohammadi(b, q, detail) {
  if (!detail) {
    for (const p of q.parts) {
      if (p.type === 'frame' || p.type === 'pier') b.block('wood', p, 4.35);
      if (p.type === 'kitchen') b.block('bond', p, 4.4);
    }
    b.box('bond', 0, 4.34, -9, 9.6, 5.85, 18.4);
    b.floor('walnut', 0, -9, 9.6, 18.4, 4.34);
    for (const y of [4.51, 9.75]) {
      b.box('cream', 0, y, 0.24, 9.76, 0.33, 0.56);
      b.wall('faience', [-4.78, 0.534], [4.78, 0.534], y + 0.015, 0.3, 10, 0.5);
    }
    for (const u of [-3.1, 0, 3.1]) {
      b.box('walnut', u, 5.62, 0.24, 2.4, 3.64, 0.17);
      b.print('orosi', [u - 0.99, 0.335], [u + 0.99, 0.335], 5.79, 3.33);
      for (let j = -1; j <= 1; j++) b.box('wood', u + j * 0.51, 5.76, 0.36, 0.084, 3.48, 0.11);
      b.box('copper', u, 5.6, 0.32, 2.6, 0.16, 0.59);
    }
    arch(b, 'gold', 0, 2.04, 0.28, 2.24, 1.18, 0.2, 1.5);
    b.sign('gol', 0, 3.85, 0.46, 5.26, 1.14);
    return;
  }
  b.floor('pavers', 0, 2.75, 9.6, 5.5, 0.153, 2.1);
  b.floor('porcelain', 0, -8, 9.6, 16, 0.157, 2.1);
  for (const p of q.parts) {
    const { x, z } = p;
    if (p.type === 'takht') {
      b.block('wood', p, 0.56);
      b.stamp('rug0', [x - 1.15, 0.57, z + 1.6], [x + 1.15, 0.57, z + 1.6],
        [x + 1.15, 0.57, z - 1.6], [x - 1.15, 0.57, z - 1.6]);
      for (const s of sides) {
        b.box('date', x, 0.6, z + s * 1.29, 2.29, 0.43, 0.42);
        b.box('gold', x, 0.6, z + s * 1.29, 0.11, 0.44, 0.43);
      }
      b.box('walnut', x, 0.57, z, 1.14, 0.25, 1.26);
      for (const s of sides) meal(b, x, z + s * 0.29, 0.82);
      const u = Math.sign(x) * 4.306;
      b.print('orosi', [u, z - 1.6], [u, z + 1.6], 1.01, 2.85);
    }
    if (p.type === 'tea') {
      b.block('wood', p, 1.06);
      b.box('cream', 0, 1.06, z, 6, 0.12, 1.22);
      for (const s of sides) samovar(b, s * 1.72, z, 1.18);
      b.sign('tea', 0, 2.92, -15.21, 3.5, 0.94);
    }
  }
  for (let i = 0; i < 4; i++) {
    const z = -0.83 - i * 4.2;
    arch(b, 'copper', 0, 2.36, z, 4.11, 1.63, 0.29);
    lantern(b, 0, z - 1.19, 4.32, 3.05);
  }
  for (const s of sides) {
    b.print('orosi', [s * 3.5 - 0.84, 0.15], [s * 3.5 + 0.84, 0.15], 0.42, 3.68);
    lantern(b, s * 3.48, 0.62, 4.41, 2.9);
  }
}

function sadr(b, q, detail) {
  if (!detail) {
    for (const p of q.parts) {
      if (p.type === 'kitchen' || p.type === 'frame' || p.type === 'column') b.block('bond', p, 4.2);
      if (p.type === 'counter') b.block('peacock', p, 1.08);
    }
    // Narrow western prow, then three progressively deeper floors over
    // the grill and an open colonnaded dining room on the east.
    for (const [x, w, d] of [[-9.5, 9, 2.8], [1, 12, 4.9], [15.7, 17.4, 9.6]]) {
      b.box('cream', x, 4.16, -d / 2, w, 14.76, d);
      b.floor('wood', x, -d / 2, w, d, 4.15);
      b.box('copper', x, 18.88, -d / 2, w, 0.35, d + 0.4);
    }
    for (let j = 0; j < 4; j++) {
      for (let i = 0; i < 17; i++) b.print('pane', [-13.48 + 2.2 * i, 0.02],
        [-11.6 + 2.2 * i, 0.02], 5.31 + j * 3.37, 2.51);
      b.box('ink', 5.2, 5.04 + j * 3.37, 0.1, 38.4, 0.25, 0.46);
    }
    b.wall('faience', [-14, 0.06], [24.4, 0.06], 4.21, 0.68, 34, 0.6);
    for (const s of sides) b.box('copper', 2.21 * s, 3.88, -1.02, 0.046, 0.3, 0.05);
    b.sign('sadr', 0, 3.38, -1.02, 5.23, 1.08);
    b.sign('grill', 15.7, 3.67, 0.46, 5.4, 1.05);
    return;
  }
  b.floor('porcelain', 0.96, -0.16, 11.9, 6.7, 0.147, 2);
  b.floor('pavers', 15.72, -1.42, 17.4, 9.6, 0.152, 2.1);
  shopWindow(b, 'orosi', -9.5, 0, 8.44);
  awning(b, -9.5, 0.1, 3.45, 8.5, 1.46, 'ink');
  for (const [u, r] of [[9.55, 2.14], [15.75, 3.52], [21.85, 2.11]]) {
    arch(b, 'turquoise', u, 2.38, 0.24, r, 1.18, 0.15, 1.28);
    lantern(b, u, -0.95, 4.18, 2.84);
  }
  b.box('copper', 1, 1.07, -2.77, 12, 0.1, 1.42);
  b.wall('faience', [-4.91, -2.1], [6.8, -2.1], 0.22, 0.83, 11, 1);
  b.box('iron', -0.8, 1.18, -2.79, 5.61, 0.14, 0.83);
  b.box('amber', -0.8, 1.32, -2.79, 5.37, 0.04, 0.7);
  b.box('steel', -0.8, 2.75, -2.78, 6.27, 0.61, 1.36);
  b.box('milk', -0.8, 2.69, -2.17, 5.9, 0.055, 0.095);
  for (let i = 0; i < 22; i++) {
    const x = -3.27 + i * 0.235;
    b.rod('steel', [x, 1.45, -3.24], [x, 1.45, -1.94], 0.021, 0.021, 4);
    for (let j = 0; j < 5; j++) b.box(i % 3 === 0 ? 'red' : i % 2 ? 'wood' : 'honey',
      x, 1.39, -3.1 + 0.145 * j, 0.126, 0.12, 0.129);
  }
  samovar(b, 5.32, -2.73, 1.17);
  for (const p of q.parts) if (p.type === 'dinner') {
    const { x, z } = p;
    b.box('walnut', x, 0, z, 1.02, 0.86, 1.63);
    b.box('cream', x, 0.86, z, 1.24, 0.08, 1.85);
    for (const s of sides) {
      b.box('wood', x + s, 0, z, 0.55, 0.53, 1.88);
      b.box('date', x + s * 1.26, 0.52, z, 0.13, 0.71, 1.88);
      meal(b, x, z + s * 0.5, 0.94);
    }
    b.print('orosi', [x - 1.86, -6.38], [x + 1.86, -6.38], 0.66, 3);
  }
}

function juice(b, q, detail) {
  if (!detail) {
    for (const p of q.parts) {
      if (p.type === 'kitchen' || p.type === 'frame') b.block('peacock', p, 4.39);
      if (p.type === 'counter') b.block('orange', p, 1.08);
    }
    b.box('cream', 0, 4.25, -8, 10.5, 11.71, 16);
    b.floor('bone', 0, -3.25, 10.5, 6.5, 4.25);
    for (let i = 0; i < 3; i++) {
      const y = 5.24 + i * 3.55;
      for (let j = 0; j < 4; j++) b.print('pane', [-4.55 + j * 2.31, 0.03], [-2.49 + j * 2.31, 0.03], y, 2.74);
      b.box('peacock', 0, y - 0.29, 0.22, 10.5, 0.28, 0.73);
      for (let j = 0; j < 28; j++) b.box('iron', -4.98 + j * 0.37, y, 0.48, 0.04, 0.86, 0.04);
      b.box('steel', 0, y + 0.85, 0.48, 10.25, 0.055, 0.07);
    }
    b.sign('akbar', 0, 4.04, 0.61, 6.15, 1.32);
    return;
  }
  b.floor('porcelain', 0, 0.51, 10.56, 12.6, 0.15, 2.12);
  for (const s of sides) awning(b, s * 3.69, 0, 3.34, 3.18, 1.57, 'orange');
  b.box('steel', 0, 1.08, -4.85, 10.68, 0.1, 2.54);
  b.box('clear', 0, 1.2, -4.21, 9.85, 0.64, 1.05);
  b.sign('icecream', 0, 2.66, -5.84, 3.9, 1.02);
  for (let i = 0; i < 14; i++) {
    const x = (i - 6.5) * 0.69;
    b.box('slate', x, 1.19, -4.14, 0.65, 0.21, 0.78);
    b.ball(['bone', 'honey', 'lime', 'rose', 'wood'][i % 5], x, 1.4, -4.13, 0.32, 0.17, 0.37, 8);
  }
  for (const p of q.parts) {
    if (p.type === 'fruit') {
      b.block('wood', p, 0.79);
      for (let j = 0; j < 5; j++) for (let k = 0; k < 4; k++)
        b.disc(['orange', 'red', 'honey', 'lime'][k], p.x + (k - 1.5) * 0.32,
          p.z + (j - 2) * 0.32, 0.8, 0.154, 0.154, 0.19 + 0.02 * sin(j), 7);
    }
    if (p.type === 'table') {
      b.disc('iron', p.x, p.z, 0.15, 0.09, 0.09, 0.74);
      b.disc('bone', p.x, p.z, 0.88, 0.62, 0.62, 0.08);
      for (const s of sides) {
        const x = p.x + s * 0.25;
        b.lathe(s < 0 ? 'orange' : 'rose', x, p.z, 0.96, [[0.078, 0], [0.108, 0.26], [0, 0.26]], 8);
        b.rod('red', [x, 1.21, p.z], [x + 0.09, 1.37, p.z], 0.01);
      }
    }
  }
  for (const x of [-3, 0, 3]) lantern(b, x, -2.4, 4.25, 3.1);
}

function futsalSurface() {
  return lambert(0xffffff, graphic(1024, 512, c => {
    c.fillStyle = '#b95e42'; c.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 10; i++) {
      c.fillStyle = i % 2 ? '#207e91' : '#228a98';
      c.fillRect(32 + 96 * i, 16, 96, 480);
    }
    c.lineWidth = 3; c.strokeStyle = '#fcf2d2';
    c.strokeRect(32, 16, 960, 480);
    c.beginPath(); c.arc(512, 256, 72, 0, tau); c.stroke();
    c.fillStyle = '#fff2dd'; c.fillRect(510, 16, 4, 480);
    for (const s of sides) {
      c.save(); c.translate(512 + s * 480, 256); c.scale(-s, 1);
      c.beginPath(); c.arc(0, -36, 144, -PI / 2, 0);
      c.arc(0, 36, 144, 0, PI / 2); c.stroke();
      c.fillRect(141, -3, 6, 6); c.fillRect(237, -3, 6, 6);
      c.restore();
    }
  }));
}

function tohid(b, q, detail) {
  for (const p of q.parts) {
    const { type, x, z, w, h } = p;
    if (!detail) {
      if (type === 'club') {
        b.block('cream', p, h);
        b.box('ink', x, h - 0.1, z, w + 0.38, 0.24, 30);
        for (let j = 0; j < 5; j++) b.print('pane', [x + w * (j / 5 - 0.46), 0.625],
          [x + w * (j / 5 - 0.3), 0.625], 0.52, h - 1.24);
        b.box('orange', x, 3.95, 0.76, w + 0.27, 0.35, 0.73);
      }
      if (type === 'column') b.block('ink', p, 7.7);
      if (type === 'stands') {
        b.box('slate', 0, 0, -28.8, 50, 8.6, 0.4);
        for (let i = 0; i < 5; i++) b.box('cream', 0, 0, -25.42 - 0.76 * i, 50, 0.43 * (i + 1), 0.76);
      }
    } else if (type === 'goal') {
      const s = Math.sign(x), u = s * 20, v = s * 21;
      for (const k of sides) {
        const t = z + 1.5 * k;
        for (let j = 0; j < 8; j++)
          b.box(j % 2 ? 'red' : 'white', u, 0.18 + j * 0.25, t, 0.1, 0.25, 0.1);
        b.rod('steel', [u, 2.19, t], [v, 0.18, t], 0.042);
      }
      b.box('white', u, 2.18, z, 0.1, 0.11, 3.1);
      for (let i = -10; i <= 10; i++)
        b.rod('bone', [u, 2.18, z + i * 0.144], [v, 0.18, z + i * 0.144], 0.011, 0.011, 3);
      for (let i = 0; i < 12; i++)
        b.box('bone', v - s * i / 12, 0.18 + i / 6, z, 0.018, 0.018, 3);
    }
  }
  if (!detail) {
    // North lights, repeated shallow sawtooth roofs and deep steel fascia.
    for (let j = 0; j < 4; j++) {
      const z = 1.6 - j * 7.75;
      b.quad('steel', [-25, 8.25, z], [25, 8.25, z], [25, 10.1, z - 7.75], [-25, 10.1, z - 7.75]);
      b.wall('glass', [-25, z - 7.75], [25, z - 7.75], 8.25, 1.85);
    }
    b.box('ink', 0, 6.63, 1, 50.1, 1.75, 1.5);
    b.box('orange', 0, 6.55, 1.69, 50, 0.24, 0.37);
    b.box('ice', 0, 6.45, 1.67, 50, 0.09, 0.12);
    b.sign('tohid', 0, 5.86, 1.88, 10.9, 2.34);
    b.sign('futsal', 0, 5.25, -28.43, 7.5, 1.78);
    return;
  }
  b.floor('pavers', 0, -8.84, 76, 40.2, 0.149, 2.63);
  b.floor('court', 0, -14, 42.67, 21.33, 0.183);
  b.floor('walk', 24, 23, 3.4, 34, 0.156, 2.6);
  for (let i = -3; i <= 3; i++) {
    const x = 7 * i;
    b.box('steel', x, 7.16, -14, 0.18, 0.26, 29);
    for (let j = 0; j < 8; j++) {
      const z = -j * 3.58;
      beam(b, 'slate', [x, 7.3, z], [x, 8.49, z - 1.79], 0.1);
      beam(b, 'slate', [x, 8.49, z - 1.79], [x, 7.3, z - 3.58], 0.1);
      if (j % 2) b.box('milk', x, 7.04, z, 0.55, 0.11, 1.69);
    }
  }
  for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) {
    const x = (j - 4) * 5.44, z = -25.42 - i * 0.76, y = 0.43 * (i + 1);
    const colour = (i + j) % 4 ? 'ink' : 'orange';
    b.box(colour, x, y, z, 4.92, 0.1, 0.51);
    b.box(colour, x, y, z - 0.25, 4.92, 0.44, 0.049);
  }
  for (const x of [-16, 0, 16]) b.floor('lampPool', x, -14, 18, 18, 0.206);
}

function chess(b, x, z) {
  for (const s of sides) {
    b.disc('peacock', x + s, z, 0, 0.21, 0.21, 0.55);
    b.disc('wood', x + s, z, 0.55, 0.31, 0.31, 0.09);
  }
  b.disc('slate', x, z, 0, 0.25, 0.25, 0.8);
  b.box('bone', x, 0.8, z, 0.98, 0.13, 0.98);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const u = x + (i - 3.5) * 0.11, v = z + (j - 3.5) * 0.11;
    if ((i + j) % 2) b.floor('walnut', u, v, 0.11, 0.11, 0.937);
    if (((i === 0 || i === 7) && j % 3 !== 2) || (i === 2 && j === 6) || (i === 5 && j === 4))
      b.lathe(i < 4 ? 'bone' : 'iron', u, v, 0.94,
        [[0.04, 0], [0.019, 0.064], [0.03, 0.094], [0, 0.13]], 6);
  }
}

function park(b, q, detail) {
  if (!detail) {
    // Two shaded walks meeting the mapped diagonal from the south gate.
    b.floor('pavers', 0, 8, 7.1, 109, 0.088, 2.4);
    b.floor('walk', 1, 62, 23, 3.6, 0.092, 2.6);
    b.floor('walk', -2, 15, 58, 4, 0.094, 2.6);
    b.floor('pavers', -24, 15, 8.5, 24, 0.115, 2.5);
    b.floor('walk', -2, -3.6, 75.5, 3.8, 0.102, 2.6);
    b.road([0, -45], [5, -55], 3.6, 0.091, 'walk');
    b.road([33, -3.6], [41, -7], 3, 0.107, 'walk');
    b.road([25, 15], [33, 15], 3, 0.108, 'walk');
    b.floor('pavers', -0.5, -12.3, 16, 35, 0.122, 2.7);
    b.ring('porcelain', 0, -3.6, 0.14, 9.1, 9.1, 3.94, 40);
    // Keep the pool horizontal on the west-east cross slope.
    b.level = height(...world(q, 0, -3.6));
    b.disc('cream', 0, -3.6, -0.25, 5.4, 5.4, 0.82, 32);
    b.disc('poolTile', 0, -3.6, 0.564, 5.08, 5.08, 0.05, 32);
    b.ring('turquoise', 0, -3.6, 0.62, 5.42, 5.42, 0.4, 32);
    b.level = null;
    // A lantern kiosk on eight fluted piers, open through the centre.
    for (const p of q.parts) {
      if (p.type === 'pillar') {
        b.lathe('cream', p.x, p.z, 0.09, [[0.39, 0], [0.37, 0.48], [0.22, 0.62],
          [0.18, 4.07], [0.45, 4.32]], 12, 1, 0.18);
      }
      if (p.type === 'pier') {
        b.block('bond', p, 5.61);
        b.box('cream', p.x, 5.58, p.z, 1.17, 0.23, 1.16);
        b.ball('amber', p.x, 6.06, p.z, 0.23);
      }
    }
    b.lathe('peacock', 0, -22, 4.3, [[0, 0], [6.8, 0], [6.8, 0.35], [3, 1.84], [1.35, 2.33]], 16);
    b.lathe('copper', 0, -22, 6.62, [[1.45, 0], [1.16, 0.36], [0.78, 0.87], [0.17, 1.78], [0, 2.82]], 16);
    b.lathe('gold', 0, -22, 4.24, [[6.94, 0], [6.94, 0.15]], 16);
    arch(b, 'faience', 0, 2.66, 12, 3.31, 2.25, 0.41, 1.58);
    b.box('wood', 0, 5.04, 12, 8.43, 0.44, 1.16);
    b.sign('park', 0, 4.61, 12.63, 6.26, 1.42);
    b.sign('park', 0, 4.61, 11.37, 6.26, 1.42, true);
    return;
  }
  for (const p of q.parts) if (p.type === 'chess') chess(b, p.x, p.z);
  b.sign('chess', -24, 2.35, 3.75, 3.17, 0.88);
  for (const s of sides) b.box('wood', -24 + 1.4 * s, 0, 3.75, 0.1, 2.46, 0.1);
  for (let j = 0; j < 16; j++) {
    const a = PI * j / 8;
    b.rod('gold', [6.91 * cos(a), 4.63, -22 + 6.91 * sin(a)],
      [1.25 * cos(a), 6.78, -22 + 1.25 * sin(a)], 0.059);
    b.level = height(...world(q, 0, -3.6));
    b.disc('ice', 4.81 * cos(a), -3.6 + 4.81 * sin(a), 0.61, 0.095, 0.095, 0.04, 7);
    b.level = null;
    if (j % 2 === 0) lantern(b, 5.44 * cos(a), -22 + 5.44 * sin(a), 4.34, 3.56);
  }
  for (const s of sides) {
    b.wall('faience', [3.7 * s - 0.31, 12.47], [3.7 * s + 0.31, 12.47], 0.61, 3.46, 1, 5);
    for (let i = 0; i < 6; i++) {
      const v = 7.3 + i * 4.82;
      b.flowerBed(5.96 * s, v, 0.91, 1.72, i % 2 ? 'honey' : 'rose');
      b.tree(7.7 * s, v + 0.29, 1.84, 'hedge', 0.05);
    }
    for (const v of [-10.4, 3.32]) b.flowerBed(7.85 * s, v, 1.53, 1.1, 'rose');
  }
}

// Two alternating crowns share a local water level. Animate only the spray,
// never the ground or the standing stone rim.
function fountain(parent, q) {
  const y = height(...world(q, 0, -3.6)) + 0.634;
  const groups = sides.map(s => {
    const b = new Plaza({}), group = new T.Group();
    for (let i = 0; i < 8; i++) {
      const a = PI * (i + s * 0.25) / 4;
      const p = t => {
        const r = 3.35 + s * 0.56 - 2.53 * t;
        return [r * cos(a), 4 * (2.03 + 0.34 * s) * t * (1 - t), r * sin(a)];
      };
      for (let k = 0; k < 10; k++) b.rod('spray', p(k / 10), p((k + 1) / 10), 0.036, 0.049, 4);
    }
    b.finish(group);
    group.position.set(0, y, -3.6);
    parent.add(group);
    return group;
  });
  return time => {
    const beat = 0.32 * sin(time * 0.0024);
    groups[0].scale.y = 0.86 + beat;
    groups[1].scale.y = 0.86 - beat;
  };
}

const painters = { park, tohid, noyan: rugRow, bazaar, sadr, gol: golMohammadi, akbar: juice };
export function build({ scene, software }) {
  const cells = stops.map(q => ({ q }));
  const root = new T.Group();
  root.name = 'Sattarkhan · ستارخان';
  const range = software ? 244 : 360, close = software ? 52 : 86;
  let kit;
  function make(cell, detail) {
    const { q } = cell;
    if (!kit) {
      kit = palette();
      scene.add(root);
    }
    if (detail && q.id === 'tohid') kit.court = futsalSurface();
    const group = new T.Group(), b = new Street(q);
    (painters[q.id] ?? gallery)(b, q, detail);
    landscape(b, q, detail);
    b.finish(group, kit);
    if (detail && q.id === 'park') cell.spray = fountain(group, q);
    root.add(group);
    return group;
  }
  return (x, z, time) => {
    if (x < bounds[0] - range || x > bounds[2] + range ||
        z < bounds[1] - range || z > bounds[3] + range) {
      root.visible = false;
      return false;
    }
    let active = false, moving = false;
    for (const cell of cells) {
      const { q } = cell;
      const dist = Math.hypot(x - q.x, z - q.z), d = dist - q.reach;
      if (d < range) {
        active = true;
        cell.shell ??= make(cell, false);
        if (d < close) cell.walk ??= make(cell, true);
      }
      if (cell.shell) cell.shell.visible = d < range;
      if (cell.walk) cell.walk.visible = d < close;
      if (cell.spray && cell.walk.visible && dist < 91) {
        cell.spray(time);
        moving = true;
      }
    }
    root.visible = active;
    if (active) {
      const sky = scene.userData.sky;
      kit.print.emissiveIntensity = sky === 'night' ? 0.82 : sky === 'sunset' ? 0.38 : 0.115;
      kit.lit.color.setScalar(sky === 'night' ? 1.72 : sky === 'sunset' ? 1.31 : 1);
    }
    return moving;
  };
}
