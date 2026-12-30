import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';

export const wood = 0x643a28, cedar = 0x985531, iron = 0x263936, brass = 0xdb9f4b;
export const ivory = 0xffe6ba, teal = 0x0b6252, ruby = 0xb42535, blue = 0x205d84;
export const glow = rgb => rgb + 0x1000000;
const { cos, sin } = Math;

const boards = {
  start: ['مسیر کوهستانی درکه', 'DARAKEH   •   PALANGCHAL   ↑', '#154c44'],
  river: ['رود درکه', 'DARAKEH  RIVER', '#18547c'],
  sour: ['لواشک و آلوچه', 'LAVASHAK   •   SOUR PLUMS', '#961832'],
  nuts: ['گردو و خشکبار', 'WALNUTS   •   DRIED FRUIT', '#73391d'],
  grill: ['کباب زغالی', 'CHARCOAL  KEBAB', '#8d2519'],
  bread: ['نان داغ', 'FRESH  BREAD', '#7a452a'],
  tea: ['چای و نبات', 'TEA  &  ROCK  CANDY', '#135447'],
  alborz: ['رستوران البرز درکه', 'ALBORZ   •   DARAKEH', '#1d4739'],
  behesht: ['کافه بهشت درکه', 'BEHESHT  CAFÉ', '#80223c'],
  chenaran: ['باغچه‌سرای چناران', 'CHENARAN   •   GARDEN', '#18585c'],
  jooybar: ['باغ رستوران جویبار', 'JOOYBAR   •   GARDEN', '#363968'],
  onward: ['کارا و پلنگچال', 'KARA   •   PALANGCHAL   ↑', '#22513f'],
};
const labels = Object.keys(boards);

function signs() {
  return graphic(1024, 768, c => {
    for (const [i, id] of labels.entries()) {
      const [fa, en, paper] = boards[id];
      c.save();
      c.translate(i % 2 * 512, Math.floor(i / 2) * 128);
      c.fillStyle = paper;
      c.fillRect(0, 0, 512, 128);
      c.lineWidth = 2;
      c.strokeStyle = '#ffcb78';
      c.strokeRect(7, 7, 498, 114);
      for (const x of [30, 482]) {
        c.save();
        c.translate(x, 64);
        c.rotate(Math.PI / 4);
        c.strokeRect(-11, -11, 22, 22);
        c.fillStyle = '#f4b65d';
        c.fillRect(-6, -6, 12, 12);
        c.restore();
      }
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.direction = 'rtl';
      c.fillStyle = '#fff6db';
      c.font = 'bold 53px Vazir, sans-serif';
      c.fillText(fa, 256, 45, 416);
      c.direction = 'ltr';
      c.font = 'bold 27px Inter, sans-serif';
      c.fillStyle = '#ffe199';
      c.fillText(en, 256, 94, 415);
      c.restore();
    }
  });
}

// Rosettes, stepped lozenges and a navy guard border. The same weave is
// turned up over the back cushions and the front apron of each platform.
function kilim() {
  return graphic(512, 384, c => {
    for (const [i, dye] of [[0,'#e1bb87'],[5,'#821329'],[12,'#ed984e'],[16,'#192e42'],
      [43,'#e9ad67'],[47,'#711128'],[51,'#dc9e74'],[53,'#ab1932']]) {
      c.fillStyle = dye;
      c.fillRect(i, i, 512 - 2 * i, 384 - 2 * i);
    }
    function rosette(x, y, r, a, b) {
      for (const [s, ink] of [[1,a],[0.77,b],[0.35,'#ffd189']]) {
        c.beginPath();
        for (let i = 0; i < 16; i++) {
          const d = s * r * (i % 2 ? 0.6 : 1);
          c.lineTo(x + d * cos(tau * i / 16), y + d * sin(tau * i / 16));
        }
        c.fillStyle = ink;
        c.fill();
      }
    }
    for (let i = 0; i <= 16; i++) for (const y of [29, 355])
      rosette(30 + i * 28.25, y, 13, '#fbd9a7', '#b1252b');
    for (let i = 1; i < 12; i++) for (const x of [30, 482])
      rosette(x, 29 + i * 27.1, 13, '#fbd9a7', '#b1252b');
    for (let j = 0; j < 11; j++) for (let i = 0; i < 15; i++)
      rosette(74 + i * 26, 72 + j * 24, (j + i) % 2 ? 5 : 10, '#e3906a', '#295453');
    for (const [x, r] of [[118,53],[256,126],[394,53]]) {
      rosette(x, 192, r, '#fdd18c', '#16334c');
      rosette(x, 192, r * 0.48, '#387f7f', '#ae2930');
    }
    c.fillStyle = '#21092133';
    for (let i = 0; i < 512; i += 3) c.fillRect(i, 0, 1, 384);
  });
}

function flags(paving) {
  return graphic(512, 512, c => {
    c.fillStyle = paving ? '#877868' : '#514a47';
    c.fillRect(0, 0, 512, 512);
    const n = paving ? 11 : 8, h = 512 / n;
    for (let row = 0; row < n; row++) {
      const count = (paving ? 7 : 4) + row % 3, w = 512 / count;
      for (let j = -1; j < count; j++) {
        const k = (j + count) % count * 76 + row * 121;
        const x = (j + 0.42 * (row % 2)) * w, y = row * h;
        const r = paving ? 4 : 16 + 7 * sin(k);
        c.fillStyle = `hsl(${30 + 9 * cos(k)}, ${paving ? 18 : 13}%, ${(paving ? 65 : 48) + sin(k * 13) * 10}%)`;
        c.beginPath();
        for (const [u, v] of [[r,2],[w-r,1],[w-1,r],[w-2,h-r],[w-r,h-2],[r,h-1],[1,h-r],[2,r]])
          c.lineTo(x + u, y + v);
        c.closePath();
        c.fill();
        c.strokeStyle = '#281f204d';
        c.lineWidth = 2;
        c.stroke();
        c.fillStyle = '#fff1cb52';
        c.fillRect(x + r, y + 2, w - 2 * r, 3);
      }
    }
    for (let i = 0; i < 9700; i++) {
      c.fillStyle = i % 2 ? '#fefadc25' : '#32202525';
      c.fillRect(256 * (1 + sin(i * 217)), i * 179 % 512, 3.2, 1.8);
    }
  });
}

function current() {
  return graphic(512, 512, c => {
    const g = c.createLinearGradient(0, 0, 512, 0);
    for (const [u, color] of [[0,'#39584f'],[0.19,'#205959'],[0.5,'#488985'],
      [0.71,'#397572'],[1,'#394e40']]) g.addColorStop(u, color);
    c.fillStyle = g;
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 1500; i++) {
      const x = (i * 197) % 512, y = (i * 113 + 44 * sin(i)) % 512, d = (i * 143) % 76 + 8;
      c.strokeStyle = ['#7dd8ca77','#78bdb5c2','#163c3b66','#e4fffd9a','#aae9e075'][i % 5];
      c.lineWidth = 0.8 + (i % 11) * 0.41;
      for (const v of [y, y - 512]) {
        c.beginPath();
        c.moveTo(x, v);
        c.quadraticCurveTo(x + sin(i) * 13, v + d * 0.7, x + 3, v + d);
        c.stroke();
      }
    }
  });
}

export function palette() {
  const basic = opts => new T.MeshBasicMaterial({ side: T.DoubleSide, ...opts });
  const water = current();
  return {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    lit: basic({ vertexColors: true }),
    signs: basic({ map: signs() }),
    rock: lambert(0xffffff, mats.roof.map, { vertexColors: true }),
    stone: lambert(0xffffff, flags(false)),
    flags: lambert(0xffffff, flags(true)),
    rug: lambert(0xffffff, kilim()),
    river: lambert(0xffffff, water, { emissive: 0x082120 }),
    foam: lambert(0xffffff, water, { emissive: 0x8dbabb }),
    shadow: mats.shadow,
    lampPool: mats.lampPool,
  };
}

const draped = ['river', 'flags', 'shadow', 'lampPool'];
export class Valley extends Plaza {
  constructor() {
    super({});
    this.inks = new Map();
  }
  // Place rigid details in level local frames. Ground quads still carry a
  // relative offset; only these go through the terrain grid splitter.
  local(f) {
    const q = Object.create(this);
    q.f = f;
    q.y = height(f.x, f.z);
    return q;
  }
  base(u, v) {
    return this.f ? height(...this.f.at(u, v)) - this.y : height(u, v);
  }
  quad(key, a, b, c, d, ...uv) {
    const ink = typeof key === 'number';
    const part = ink ? (key > 0xffffff ? 'lit' : 'paint') : key;
    if (key === 'stone') {
      const length = (p, q) => Math.hypot(p[0]-q[0], p[1]-q[1], p[2]-q[2]);
      uv = [length(a, b) / 2.45, length(b, c) / 2.16];
    }
    if (this.f) {
      const dy = draped.includes(part) ? 0 : this.y;
      const place = ([u, y, v]) => {
        const [x, z] = this.f.at(u, v);
        return [x, dy + y, z];
      };
      a = place(a); b = place(b); c = place(c); d = place(d);
    }
    super.quad(part, a, b, c, d, ...uv);
    if (ink || part === 'rock') {
      const rgb = ink ? key & 0xffffff : this.tint;
      if (!this.inks.has(rgb)) this.inks.set(rgb, new T.Color(rgb));
      const { r, g, b: blue } = this.inks.get(rgb);
      (this.parts[part].tint ??= []).push(r,g,blue, r,g,blue, r,g,blue, r,g,blue);
    }
  }
  sign(id, x, y, z, w, h = w / 4) {
    this.box(wood, x, y - h / 2 - 0.05, z, w + 0.12, h + 0.1, 0.13);
    this.wall('signs', [x - w / 2, z + 0.072], [x + w / 2, z + 0.072], y - h / 2, h);
    const i = labels.indexOf(id), u = i % 2 / 2, v = 1 - Math.floor(i / 2) / 6;
    this.parts.signs.uv.splice(-8, 8, u+0.002,v-0.164, u+0.498,v-0.164, u+0.498,v-0.003, u+0.002,v-0.003);
  }
  bulb(x, y, z, r = 0.105, color = 0xffdf8d) {
    this.lathe(glow(color), x, z, y, [[0,-r],[r,-r*0.25],[r*0.83,r*0.63],[0,r]], 5);
  }
  finish(root, materials) {
    const ground = new T.Group();
    root.add(ground);
    root.userData.trees = this.trees;
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      const floor = draped.includes(key);
      if (!floor) g.computeVertexNormals();
      const m = mesh(floor ? ground : root, g, materials[key]);
      m.name = 'Darakeh ' + key;
      m.castShadow = ['rock', 'paint', 'stone'].includes(key);
    }
    groundGroup(ground, 0, 0, draped.map(k => materials[k]));
  }
}

export function planter(q, x, y, z, w, seed = 0) {
  q.box(0xb75632, x, y, z, w, 0.21, 0.32);
  q.box(0xdf9861, x, y + 0.18, z, w + 0.05, 0.056, 0.37);
  q.box(0x456233, x, y + 0.232, z, w - 0.06, 0.074, 0.29);
  for (let i = 0; i < w * 6; i++) {
    const u = x - w / 2 + 0.1 + i * 0.155, h = y + 0.36 + 0.069 * cos(i * 5 + seed);
    const dye = [0xe83963,0xffcf38,0xffeee0,0xec2c32][(i + seed) % 4];
    for (const s of [-1, 1]) {
      q.quad(0x6a8738, [u-0.025,y+0.27,z], [u+0.025,y+0.27,z],
        [u+0.11*s,h+0.075,z+0.19*s], [u-0.02*s,h,z+0.13*s]);
      q.quad(dye, [u-0.06,h,z+0.02*s], [u+0.06,h,z-0.02*s],
        [u+0.075,h+0.085,z-0.085*s], [u-0.075,h+0.085,z+0.085*s]);
    }
  }
}

export function strand(q, a, b, n, sag = 0.55) {
  const p = i => a.map((v, j) => v + (b[j] - v) * i / n - (j === 1 ? sag * sin(i * Math.PI / n) : 0));
  for (let i = 0; i < n; i++) {
    q.rod(iron, p(i), p(i + 1), 0.019, 0.019, 3);
    const [x, y, z] = p(i);
    q.box(iron, x, y - 0.1, z, 0.058, 0.11, 0.054);
    q.bulb(x, y - 0.175, z, 0.097, [0xffd66b,0xff945d,0xffedb5,0x68e4d6,0xffca73][i % 5]);
  }
}
