import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { drape, height } from '../terrain.js';

const boards = {
  sarband: ['مجسمهٔ کوهنورد', 'THE MOUNTAINEER', '#423630'],
  trail: ['مسیر دربند', 'DARBAND  •  SHIRPALA   ↑', '#154353'],
  village: ['پس قلعه', 'PAS GHALEH', '#156252'],
  lift: ['تله سیژ دربند', 'DARBAND CHAIRLIFT', '#164f83'],
  tickets: ['بلیت تله سیژ', 'TICKETS', '#a4202f'],
  koohsar: ['سفره‌خانهٔ کوهسار', 'KOOHSAR  •  DARBAND', '#1b377b'],
  roast: ['رستوران رست', 'ROAST RESTAURANT', '#6c2d30'],
  police: ['پلیس کوهستان', 'MOUNTAIN POLICE', '#185745'],
  gear: ['لوازم کوهنوردی', 'MOUNTAIN GEAR', '#174266'],
  juice: ['آب‌انار و آبمیوه', 'POMEGRANATE JUICE', '#9d2243'],
  fruit: ['لواشک و آلوچه', 'LAVASHAK  •  SOUR PLUMS', '#a41637'],
  nuts: ['گردو و خشکبار', 'WALNUTS  •  DRIED FRUIT', '#834530'],
  tea: ['چای زغالی', 'CHARCOAL TEA', '#074e52'],
  ash: ['آش رشته', 'ĀSH RESHTEH', '#3b5f2d'],
  behesht: ['باغ بهشت', 'BAGH-E BEHESHT', '#6a3824'],
  koohpaye: ['رستوران کوهپایه', 'KOOHPAYE', '#085454'],
  nama: ['کافه کوه‌نما', 'KOOH NAMA CAFÉ', '#0a5d6e'],
  javanan: ['رستوران جوانان', 'JAVANAN', '#853435'],
  sheydaei: ['کافه شیدایی', 'SHEYDAEI CAFÉ', '#5a405b'],
  safa: ['کافه صفا', 'SAFA CAFÉ', '#50672b'],
  spilet: ['رستوران اسپیلت', 'SPILET', '#812b2a'],
  pedar: ['رستوران پدربزرگ', 'PEDARBOZORG', '#815423'],
  bakery: ['نان تازه', 'FRESH BREAD', '#7c431a'],
  narvan: ['رستوران نارون', 'NARVAN', '#046659'],
  koohestan: ['رستوران کوهستان', 'KOOHESTAN', '#205173'],
  shelter: ['پناهگاه شیرپلا', 'SHIRPALA SHELTER', '#215b6d'],
  falls: ['آبشار دوقلو', 'DOGHOLOU  •  TWIN FALLS', '#21616b'],
  uphill: ['پس قلعه • شیرپلا', 'PAS GHALEH   •   SHIRPALA   ↑', '#1b5b40'],
  downhill: ['میدان سربند', 'SARBAND SQUARE   ↓', '#194073'],
};
const index = Object.keys(boards);

function atlas() {
  return graphic(2048, 1024, c => {
    index.forEach((key, i) => {
      const [fa, en, ground] = boards[key];
      c.save();
      c.translate(i % 4 * 512, Math.floor(i / 4) * 128);
      c.fillStyle = ground;
      c.fillRect(0, 0, 512, 128);
      c.strokeStyle = '#ffdb91';
      c.lineWidth = 2;
      c.strokeRect(9, 8, 494, 112);
      for (const x of [30, 482]) {
        c.save();
        c.translate(x, 64);
        for (let j = 0; j < 8; j++) {
          c.rotate(tau / 8);
          c.fillStyle = j % 2 ? '#f3bd75' : '#56ccc2';
          c.fillRect(-2.6, 3, 5.2, 11);
        }
        c.restore();
      }
      c.fillStyle = '#fff8e9';
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.direction = 'rtl';
      c.font = 'bold 53px Vazir';
      c.fillText(fa, 256, 45, 416);
      c.direction = 'ltr';
      c.fillStyle = '#ffdf9c';
      c.font = 'bold 28px Inter';
      c.fillText(en, 256, 95, 424);
      c.restore();
    });
  });
}

function kilim() {
  return graphic(512, 384, c => {
    c.fillStyle = '#8d1733';
    c.fillRect(0, 0, 512, 384);
    for (const [k, stroke, weight] of [[6, '#edcc91', 7], [24, '#172f49', 25],
      [41, '#ffb551', 5], [50, '#dd6743', 4]]) {
      c.strokeStyle = stroke;
      c.lineWidth = weight;
      c.strokeRect(k, k, 512 - k * 2, 384 - k * 2);
    }
    const star = (x, y, r) => {
      c.beginPath();
      for (let j = 0; j <= 16; j++) {
        const t = tau * j / 16, d = j % 2 ? r * 0.56 : r;
        c.lineTo(x + d * Math.cos(t), y + d * Math.sin(t));
      }
      c.fillStyle = '#0c605e';
      c.fill();
      c.lineWidth = 2;
      c.strokeStyle = '#fee2a8';
      c.stroke();
      c.fillStyle = '#fabc69';
      c.fillRect(x - r / 7, y - r / 7, r * 2 / 7, r * 2 / 7);
    };
    for (const k of [24, 360]) for (let j = 0; j < 18; j++) star(26 + j * 27, k, 9);
    for (const k of [24, 488]) for (let j = 1; j <= 11; j++) star(k, 24 + j * 28, 9);
    for (let x = 81; x < 475; x += 44) for (let y = 81; y < 340; y += 44) star(x, y, 13);
    for (const x of [130, 256, 382]) star(x, 192, x === 256 ? 115 : 68);
    for (let j = 0; j < 512; j += 3) {
      c.fillStyle = '#210e2936';
      c.fillRect(j, 0, 1, 384);
    }
  });
}

// Two scales of hand-laid stone. Wrap every course around the canvas seam.
function masonry(paving) {
  return graphic(512, 512, c => {
    c.fillStyle = paving ? '#877870' : '#514637';
    c.fillRect(0, 0, 512, 512);
    const n = paving ? 12 : 8, h = 512 / n;
    for (let j = 0; j < n; j++) {
      const m = (paving ? 8 : 5) + j % 3, w = 512 / m;
      for (let i = -1; i < m; i++) {
        const seed = j * 62 + ((i + m) % m) * 31;
        const x = w * (i + 0.5 * (j % 2)), z = h * j;
        const r = (paving ? 3 : 11) + 2 * Math.sin(seed * 19);
        const tone = (paving ? 65 : 47) + 10 * Math.cos(seed * 1.17);
        c.fillStyle = `hsl(${25 + 9 * Math.sin(seed)}, 16%, ${tone}%)`;
        c.beginPath();
        for (const [u, v] of [[2, r], [r, 1], [w - r, 2], [w - 1, r], [w - 2, h - r],
          [w - r, h - 2], [r, h - 1], [2, h - r]]) c.lineTo(x + u, z + v);
        c.closePath();
        c.fill();
        c.strokeStyle = '#171a203f';
        c.stroke();
        c.fillStyle = '#fff6db42';
        c.fillRect(x + r, z + 2, w - r * 2, 2);
      }
    }
    for (let i = 0; i < 14500; i++) {
      c.fillStyle = i % 2 ? '#30271822' : '#f8ead327';
      c.fillRect(256 * (1 + Math.cos(i * 83)), (i * 181) % 512, 1 + i % 4, 1.8);
    }
  });
}

function riffles() {
  return graphic(256, 512, c => {
    c.fillStyle = '#3a9297';
    c.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 780; i++) {
      const x = (i * 73) % 256, z = (i * 251) % 512, d = 8 + (i * 37) % 69;
      c.strokeStyle = ['#184c5dbb', '#a6ebdf94', '#35848d', '#defef9af'][i % 4];
      c.lineWidth = 0.8 + (i % 9) * 0.35;
      for (const k of [0, -512]) {
        c.beginPath();
        c.moveTo(x, z + k);
        c.quadraticCurveTo(x + 4 * Math.sin(z), z + k + d * 0.23, x + 1, z + k + d);
        c.stroke();
      }
    }
  });
}

export function palette() {
  const basic = opts => new T.MeshBasicMaterial({ side: T.DoubleSide, ...opts });
  const flow = riffles();
  return {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    glow: basic({ vertexColors: true }),
    board: basic({ map: atlas() }),
    rug: lambert(0xffffff, kilim()),
    stone: lambert(0xffffff, masonry(false)),
    flags: lambert(0xffffff, masonry(true)),
    path: lambert(0xffffff, mats.walk.map),
    rock: lambert(0xffffff, mats.roof.map, { vertexColors: true }),
    current: lambert(0xffffff, flow, { emissive: 0x093435 }),
    cascade: lambert(0xd4fcff, flow, { emissive: 0x73a2a3 }),
    shadow: mats.shadow, lampPool: mats.lampPool, plane: mats.plane, cypress: mats.cypress,
  };
}

export const lit = rgb => rgb + 0x1000000;
const ground = new Set(['flags', 'path', 'current', 'lampPool', 'shadow']);

// A frame has local metre coordinates but writes directly into its sector's
// batch. Keep ground layers separate so drape can cut the DEM diagonals.
export class Craft extends Plaza {
  constructor() {
    super({});
    this.inks = new Map();
  }
  local(f, y = height(f.x, f.z)) {
    const b = new Craft();
    b.parts = this.parts;
    b.inks = this.inks;
    b.point = (u, h, v) => [f.x + u * f.c + v * f.s, y + h, f.z - u * f.s + v * f.c];
    b.base = (u, v) => height(...f.at(u, v)) - y;
    return b;
  }
  quad(key, a, b, c, d, u, v, off) {
    if (this.point) {
      a = this.point(...a); b = this.point(...b); c = this.point(...c); d = this.point(...d);
    }
    const ink = typeof key === 'number';
    const batch = ink ? (key >= 0x1000000 ? 'glow' : 'paint') : key;
    super.quad(batch, a, b, c, d, u, v, off);
    if (ink || batch === 'rock') {
      const color = ink ? key & 0xffffff : this.shale;
      if (!this.inks.has(color)) this.inks.set(color, new T.Color(color));
      const { r, g, b: blue } = this.inks.get(color);
      const p = this.parts[batch];
      (p.tint ??= []).push(r, g, blue, r, g, blue, r, g, blue, r, g, blue);
    }
  }
  sign(key, u, y, v, w, h = w / 4) {
    this.box(0x543225, u, y - h / 2 - 0.05, v, w + 0.12, h + 0.1, 0.13);
    this.wall('board', [u - w / 2, v + 0.07], [u + w / 2, v + 0.07], y - h / 2, h);
    const i = index.indexOf(key), x = (i % 4) / 4, z = 0.875 - Math.floor(i / 4) / 8;
    this.parts.board.uv.splice(-8, 8, x + 0.001, z + 0.002, x + 0.249, z + 0.002,
      x + 0.249, z + 0.123, x + 0.001, z + 0.123);
  }
  bulb(x, y, z, r = 0.15, col = 0xffe6a8) {
    this.lathe(lit(col), x, z, y, [[0, -r], [r, -0.22 * r], [r * 0.83, 0.65 * r], [0, r]], 5);
  }
  flora(x, z, h, key = 'plane') {
    const y = height(x, z) - 0.23;
    for (let a = 0; a < 2; a++) {
      const t = x * 17 + z * 7 + a * Math.PI / 2;
      const r = (key === 'plane' ? 0.44 : 0.24) * h;
      const u = r * Math.cos(t), v = r * Math.sin(t);
      this.wall(key, [x - u, z - v], [x + u, z + v], y, h);
    }
    this.floor('shadow', x, z, h * 0.82, h * 0.82, 0.177);
  }
  geom(key) {
    const { pos, uv, idx, tint } = this.parts[key], g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
    g.setIndex(idx);
    if (ground.has(key)) drape(g);
    else g.computeVertexNormals();
    return g;
  }
  finish(root, materials) {
    for (const key of Object.keys(this.parts)) {
      const m = mesh(root, this.geom(key), materials[key]);
      m.name = 'Darband ' + key;
      m.castShadow = ['paint', 'stone', 'rock', 'plane', 'cypress'].includes(key);
    }
  }
}
