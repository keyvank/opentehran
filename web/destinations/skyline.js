import * as T from '../vendor/three.module.min.js';
import { Batch, lambert, mats, texture } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { height, groundGroup } from '../terrain.js';
import { nearLake } from '../chitgar-plan.js';
import { bounds, runs } from './skyline-plan.js';

const pearl = 0xf3eee1, sand = 0xd7bf99, steel = 0xb5c7cc, ink = 0x213546;
const iron = 0x425160, copper = 0xc07b53, brass = 0xe7be77, white = 0xffffff;
const warm = [973, 83, 38, 38], ice = [973, 147, 38, 38], red = [973, 211, 38, 38];
const solid = [973, 19, 38, 38], door = [2, 386, 188, 124];
const phones = [194, 386, 188, 124], furniture = [386, 386, 188, 124];
const railing = [578, 386, 188, 55], louvre = [578, 450, 188, 58];
const shop = [770, 386, 252, 124];
const signs = {
  town: ['شهرک شهید خرازی', 'SHAHID KHARRAZI', '#3d4249'],
  G1: ['برج جی ۱ چیتگر', 'CHITGAR  ·  G1'],
  G2: ['برج جی ۲ چیتگر', 'CHITGAR  ·  G2'],
  G3: ['برج جی ۳ چیتگر', 'CHITGAR  ·  G3'],
  G4: ['برج جی ۴ چیتگر', 'CHITGAR  ·  G4'],
  B1: ['برج الماس', 'ALMAS  ·  B1', '#1d3750'],
  B3: ['برج بی ۳ چیتگر', 'CHITGAR  ·  B3'],
  1: ['برج تریتیوم ۱', 'TRITIUM  ·  01', '#813e2d'],
  2: ['برج تریتیوم ۲', 'TRITIUM  ·  02', '#813e2d'],
  star: ['برج ستاره غرب', 'SETAREH GHARB', '#253756'],
  gulf: ['مجتمع تجاری خلیج فارس', 'PERSIAN GULF CENTER', '#165a63'],
  tida: ['مبلمان تیدا چوب', 'TIDA CHOOB', '#694731'],
  sardin: ['ساردین چوب', 'SARDIN CHOOB', '#583623'],
  tamas: ['برج تماس', 'TAMAS TOWER', '#143d66'],
  screen: ['برج تماس', 'TAMAS TOWER', '#112945'],
  tech: ['موبایل و کامپیوتر', 'MOBILE  /  COMPUTER', '#155584'],
  abra: ['کافه رستوران ابرا', 'ABRA  ·  CAFÉ', '#873b25'],
  rose: ['رزمال', 'ROSE MALL', '#732943'],
  trita: ['بیمارستان تریتا', 'TRITA HOSPITAL', '#165593'],
  emergency: ['اورژانس', 'EMERGENCY', '#a32131'],
};

// One paired colour/light sheet for the whole district. The same bay mask
// carries the lit rooms, curtain folds and the unlit mullions between them.
function atlas() {
  const paper = () => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1024;
    return canvas.getContext('2d');
  };
  const c = paper(), e = paper(), labels = {};
  const rect = (ctx, color, x, y, w, h) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  const normal = (...p) => rect(c, ...p), light = (...p) => rect(e, ...p);
  normal('#fff', 0, 0, 1024, 1024);
  light('#000', 0, 0, 1024, 1024);
  ['#ffe2a8', '#79edff', '#ff4754'].forEach((col, i) => {
    normal(col, 964, 68 + i * 64, 56, 56);
    light(col, 964, 68 + i * 64, 56, 56);
  });
  let seed = 227;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const choice = a => a[Math.floor(random() * a.length)];
  for (let i = 0; i < 20; i++) for (let j = 0; j < 8; j++) {
    const x = i * 48, y = j * 48, office = i >= 10;
    const left = office ? 1 : 5, top = office ? 2 : 5;
    const w = 48 - left * 2, h = office ? 41 : 31;
    const shade = choice(['#eedbc0', '#b6a997', '#becdd5', '#d2bc9e']);
    const lit = random() < (office ? 0.21 : 0.42);
    const lamp = choice(['#efb374', '#ffd69a', '#b1cee3', '#f4c27a']);
    normal(office ? '#263e52' : '#ebe4d6', x, y, 48, 48);
    normal(office ? '#9aafba' : '#b5aba1', x, y, 1, 48);
    normal('#283340', x + left - 1, y + top - 1, w + 2, h + 2);
    const g = c.createLinearGradient(x, y, x + 7, y + 44);
    g.addColorStop(0, office ? '#6288a5' : '#243849');
    g.addColorStop(0.39, office ? '#8bbbc9' : '#688899');
    g.addColorStop(0.44, office ? '#49708c' : '#455b6a');
    g.addColorStop(1, choice(['#263d50', '#335162', '#4b6981']));
    normal(g, x + left, y + top, w, h);
    if (lit) light(lamp, x + left + 1, y + top + 1, w - 2, h - 2);
    if (!office) {
      for (const sign of [-1, 1]) {
        const n = Math.round(random() * 12) + 2;
        const u = sign < 0 ? x + left : x + left + w - n;
        normal(shade, u, y + top, n, h);
        for (let k = 1; k < n; k += 3) {
          normal('#3d42464d', u + k, y + top, 1, h);
          light('#0007', u + k, y + top, 1, h);
        }
      }
      normal('#fff9ec', x + 3, y + 37, 42, 2);
      normal('#7e7774', x + 3, y + 39, 42, 1);
      normal('#9d9181', x, y + 47, 48, 1);
    } else {
      normal('#163446', x, y + 42, 48, 6);
      normal('#9badb4', x, y + 45, 48, 1);
    }
    normal('#14233266', x + left, y + top, w, 5);
    for (const ctx of [c, e]) {
      const col = ctx === c ? '#263949' : '#000';
      for (let k = 1; k < 3; k++) rect(ctx, col, x + left + k * w / 3, y + top, 1.5, h);
      rect(ctx, col, x + left, y + top + 8, w, 1.5);
    }
  }
  // Street-height displays: handsets, lamps and sofas in the furniture
  // windows, automatic doors and a travertine lobby behind tinted glass.
  for (const tile of [door, phones, furniture, shop]) {
    const [x, y, w, h] = tile;
    normal('#243343', x, y, w, h);
    normal('#4f6875', x + 5, y + 5, w - 10, h - 10);
    light('#503524', x + 5, y + 5, w - 10, h - 10);
    if (tile === phones) {
      for (let row = 0; row < 3; row++) {
        const v = y + 17 + 33 * row;
        for (let k = 0; k < 8; k++) {
          const u = x + 10 + k * 21;
          const col = choice(['#bd73be', '#51bbe3', '#f4a152', '#8cc3ad']);
          normal('#11212e', u, v, 15, 27);
          normal(col, u + 2, v + 3, 11, 20);
          light(col, u + 2, v + 3, 11, 20);
          normal('#fff', u + 4, v + 5, 6, 2);
        }
        normal('#bfd5dd', x + 5, v + 27, w - 10, 3);
        light('#fff', x + 5, v + 27, w - 10, 2);
      }
    } else if (tile === furniture) {
      normal('#c8905b', x + 8, y + 9, w - 16, 94);
      for (let k = 0; k < 15; k++) normal('#714727', x + 10 + k * 11, y + 12, 3, 88);
      for (let k = 0; k < 3; k++) {
        const u = x + 30 + k * 43;
        normal('#fce0ac', u, y + 58, 42, 39);
        normal('#c17a51', u + 8, y + 69, 20, 17);
        normal('#fff4cd', u, y + 85, 42, 7);
        normal('#413336', u + 4, y + 97, 3, 9);
        normal('#3f3431', u + 18, y + 8, 2, 22);
        normal('#ffe3af', u + 9, y + 29, 21, 10);
        light('#ffca7b', u + 9, y + 29, 21, 10);
      }
    } else {
      for (let k = 1; k <= 3; k++) {
        normal('#28323d', x + k * w / 4, y, 3, h);
        normal('#dbe3da', x + k * w / 4, y, 1, h);
      }
      normal('#b2dfef55', x + 5, y + 8, w - 10, 33);
      normal('#ece1c7bb', x + 4, y + 66, w - 8, 6);
      for (const s of [-1, 1]) normal('#dec793', x + w / 2 + s * 9, y + 55, 3, 39);
      normal('#dbeaff', x + 5, y + 20, w - 10, 2);
      light('#ffddaf', x + 5, y + 16, w - 10, 7);
    }
    normal('#c2eaff24', x + 6, y + 8, w - 12, h - 20);
  }
  normal('#547786', 576, 384, 192, 64);
  normal('#8fabb0', 576, 394, 192, 14);
  for (let i = 0; i < 8; i++) normal('#334757', 576 + 24 * i, 384, 2, 64);
  normal('#f1ece2', 576, 387, 192, 4);
  normal('#243846', 576, 448, 192, 64);
  for (let i = 0; i < 9; i++) normal('#aeb6ba', 576, 449 + 7 * i, 192, 3);
  for (const [i, [key, [fa, en, bg]]] of Object.entries(signs).entries()) {
    const x = i % 4 * 256, y = 512 + Math.floor(i / 4) * 64;
    labels[key] = [x + 2, y + 2, 252, 60];
    for (const p of [c, e]) {
      rect(p, p === c ? bg || '#18495f' : '#111721', x, y, 256, 64);
      rect(p, '#ffcb82', x + 10, y + 8, 2, 48);
      rect(p, '#ffcb82', x + 244, y + 8, 2, 48);
      p.textBaseline = 'middle';
      p.textAlign = 'center';
      p.fillStyle = '#fff6db';
      p.direction = 'rtl';
      p.font = 'bold 28px Vazir, sans-serif';
      p.fillText(fa, x + 128, y + 19, 222);
      p.direction = 'ltr';
      p.font = 'bold 17px Inter, sans-serif';
      p.fillText(en, x + 128, y + 47, 222);
    }
  }
  for (let i = 0; i < 32; i++) {
    const x = i % 16 * 64, y = i < 16 ? 896 : 960;
    const id = (i < 16 ? 'A' : 'B') + (i % 16 + 1);
    labels['block' + id] = [x + 2, y + 2, 60, 60];
    for (const p of [c, e]) {
      rect(p, p === e ? '#181518' : i < 16 ? '#773724' : '#285060', x, y, 64, 64);
      p.font = 'bold 33px Inter, sans-serif';
      p.fillStyle = '#ffeac5';
      p.fillText(id, x + 32, y + 32, 54);
    }
  }
  const material = lambert(white, texture(c.canvas), {
    vertexColors: true, emissive: white, emissiveMap: texture(e.canvas),
  });
  return { material, labels };
}

// Local x along one facade, z out of it, Y absolute. Batch's boxes, Plaza's
// turned shapes and the diagonal beams all end up on the same atlas draw.
const origin = { x: 0, z: 0, s: 0, c: 1 };
class Facade extends Plaza {
  constructor(kit) {
    super({});
    this.kit = kit;
    this.f = origin;
    this.rgb = new T.Color();
    this.grade = new Batch();
  }
  point(x, y, z) {
    const f = this.f;
    return [f.x + x * f.c - z * f.s, y, f.z + x * f.s + z * f.c];
  }
  at(x = 0, z = 0) {
    const [a, , b] = this.point(x, 0, z);
    return height(a, b);
  }
  quad(key, a, b, c, d) {
    const [x, y, w, h, color = white] = typeof key === 'number' ? solid : key;
    const { r, g, b: blue } = this.rgb.setHex(typeof key === 'number' ? key : color);
    const part = this.surface ??= { pos: [], uv: [], idx: [], tint: [] };
    const n = part.pos.length / 3;
    for (const p of [a, b, c, d]) {
      part.pos.push(...this.point(...p));
      part.tint.push(r, g, blue);
    }
    const l = (x + 0.5) / 1024, t = 1 - (y + 0.5) / 1024;
    const u = l + (w - 1) / 1024, v = t - (h - 1) / 1024;
    part.uv.push(l, v, u, v, u, t, l, t);
    part.idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  panel(key, x, y, z, w, h) {
    this.wall(key, [x - w / 2, z], [x + w / 2, z], y, h);
  }
  pad(key, x, z, w, d, y, repeat) {
    this.grade.quad(key, this.point(x - w/2, y, z + d/2), this.point(x + w/2, y, z + d/2),
      this.point(x + w/2, y, z - d/2), this.point(x - w/2, y, z - d/2),
      repeat ? w / repeat : 1, repeat ? d / repeat : 1);
  }
  finish(parent, cast = false) {
    const pavement = new T.Group();
    this.grade.finish(pavement);
    if (pavement.children.length) {
      groundGroup(pavement, 0, 0, [mats.pavers, mats.porcelain, mats.lampPool]);
      parent.add(pavement);
    }
    if (!this.surface) return;
    const { pos, uv, idx, tint } = this.surface;
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new T.Mesh(g, this.kit.material);
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
  }
}

// Map up to eight floors at once, varying the start column and the
// illumination pattern from wall to wall without instancing window meshes.
function windows(b, x, y, z, w, h, floors, glass, tint = white) {
  const cols = Math.max(1, Math.round(w / (glass ? 3.5 : 3.85)));
  const step = h / floors, span = w / cols;
  let seed = Math.abs(Math.round(b.f.x * 17 + b.f.z + x));
  for (let i = 0; i < cols; i += 8) for (let j = 0; j < floors; j += 7) {
    const n = Math.min(8, cols - i), m = Math.min(7, floors - j);
    const u = (glass ? 480 : 0) + (seed % (11 - n)) * 48;
    const v = (seed++ % (9 - m)) * 48;
    b.panel([u, v, n * 48, m * 48, tint], x - w/2 + span * (i + n/2),
      y + j * step, z, n * span, m * step);
  }
}

function frame([x, z], [u, v]) {
  const w = Math.hypot(u - x, v - z);
  return { x: (x + u) / 2, z: (z + v) / 2, c: (u - x) / w, s: (v - z) / w, w };
}
const town = s => s.type === 'A' || s.type === 'B';
const light = s => ['tamas', 'screen', 'trita', 'star', 'wing'].includes(s.type) ? ice : warm;
function roof(b, s, y) {
  b.f = origin;
  const outline = s.polygon.map(([x, z]) => new T.Vector2(x, z));
  const p = i => [outline[i].x, y, outline[i].y];
  for (const [i, j, k] of T.ShapeUtils.triangulateShape(outline, []))
    b.quad(iron, p(i), p(k), p(j), p(i));
  if (s.type === 'petal') {
    for (let i = 0; i < 3; i++)
      b.lathe(i === 1 ? warm : brass, s.x, s.z, y + 0.8 + i * 0.7,
        [[11 - i, 0], [11 - i, 0.7], [0, 0.7]], 20, 1.4);
    return;
  }
  if (s.type === 'tamas' || s.type === 'screen' || s.type === 'gulf') return;
  // Centred plant rooms in the Kharrazi courts. The butterfly cores are
  // much shallower, and the lift at Rose Mall sits in the west wing.
  const x = s.type === 'rose' ? s.x - 19 : s.x;
  const d = s.type === 'wing' || s.type === 'almas' || s.type === 'trita' ? 6 : 10;
  const h = s.type === 'almas' ? 5 : 3.4;
  b.box(steel, x, y, s.z, 11, h, d);
  b.box(ink, x, y + h, s.z, 12, 0.45, d + 1);
  b.panel(louvre, x, y + 0.9, s.z + d / 2 + 0.08, 9.7, h - 1.1);
  b.box(steel, x + 3, y + h, s.z, 0.21, 3.8, 0.21);
  b.box(red, x + 3, y + h + 3.8, s.z, 0.45, 0.58, 0.45);
}

// The front and rear loggias have a deep shadow line beneath the lintels.
// At walking distance each includes the soffit, glass and a continuous cap.
function balconies(b, u, w, y, h, floors, accent, mobile) {
  const step = h / floors;
  for (const sign of [-1, 1]) {
    const a = u + sign * (w / 2 - 0.16);
    b.box(accent, a, y, 0.5, 0.33, h, 1.2);
  }
  for (let k = 0; k < floors; k++) {
    const v = y + k * step;
    b.floor(iron, u, 0.55, w, 1.1, v);
    b.panel(pearl, u, v, 1.1, w, 0.24);
    b.panel(railing, u, v + 0.24, 1.04, w - 0.42, 0.91);
    if (!mobile) b.box(steel, u, v + 1.15, 1.05, w - 0.36, 0.072, 0.1);
  }
}

function housing(b, s, y, h, floors, entry, detail, mobile) {
  const { w } = b.f, top = y + h, broad = w > 30;
  const accent = s.type === 'A' || s.type === 'twin' ? copper : s.type === 'B' ? sand : steel;
  if (detail) {
    if (mobile && town(s) && !entry) return;
    if (!broad && !entry && s.type !== 'twin') return;
    for (const side of [-1, 1]) {
      balconies(b, side * w * 0.29, w * 0.19, y, h, floors, accent, mobile);
      if (s.type === 'twin') {
        for (let j = 0; j < floors; j += 4)
          b.box(copper, side * w * 0.3, y + j * h / floors, 0.72, w * 0.38, 0.62, 1.38);
      }
    }
    if (entry && s.type === 'star') {
      // Eight-point brass star over the western star tower's portico.
      const star = i => {
        const t = i * tau / 16, r = i % 2 ? 1.48 : 3.28;
        return [r * Math.sin(t), y + 6 + r * Math.cos(t), 0.84];
      };
      for (let i = 0; i < 16; i++) {
        const a = star(i), c = star(i + 1);
        b.quad(i % 2 ? brass : copper, a, c, [0, y + 6, 1.55], a);
        b.rod(ice, a, c, 0.075, 0.075, 5);
      }
    }
    return;
  }
  const tint = s.type === 'B' ? 0xfff6e5 : s.type === 'A' ? 0xf8ebd9 : 0xd7e3ed;
  windows(b, 0, y, 0, w, h, floors, false, tint);
  const spine = w * (broad ? 0.17 : 0.25);
  windows(b, 0, y, 0.24, spine, h, floors, true);
  for (const side of [-1, 1]) {
    b.box(accent, side * (spine / 2 + 0.26), y, 0.17, 0.56, h + 2, 0.77);
    b.box(pearl, side * (w / 2 - 0.47), y, 0.12, 0.94, h + 0.88, 0.36);
    if (broad || entry) b.panel(light(s), side * (spine / 2 + 0.24), y, 0.57, 0.105, h);
  }
  b.box(accent, 0, top + 1.63, 0, spine + 1.7, 0.68, 1.31);
  if (s.type === 'twin' && entry) {
    const tip = s.id === '1' ? 1 : -1;
    for (let j = 0; j < 5; j++) {
      const x = tip * w * (0.25 + 0.051 * j), rise = 3.8 - j * 0.64;
      b.box(copper, x, top + 0.8, 0, 0.84, rise, 1);
      b.panel(warm, x, top + 0.8, 0.52, 0.12, rise);
    }
  }
  if (broad || entry) {
    for (let k = 1; k < floors; k += 4)
      b.panel(pearl, 0, y + k * h / floors - 0.14, 0.04, w, 0.24);
    const emblem = town(s) ? b.kit.labels['block' + s.id] : b.kit.labels[s.id];
    b.panel(emblem, 0, top - 5.2, 0.36, spine - 0.28, town(s) ? 5.1 : 1.6);
  }
}

function butterfly(b, s, y, h, floors, detail) {
  const { w, x, z } = b.f;
  const jewel = s.type === 'almas', tip = Math.hypot(x - s.x, z - s.z) > (jewel ? 31 : 48);
  if (detail) {
    if (w < 7) return;
    if (jewel && tip) {
      for (let k = 0; k < floors; k += 5) {
        const v = y + h * k / floors, dy = Math.min(5, floors - k) * h / floors;
        const end = w * 0.45 * (k % 2 ? 1 : -1);
        beam(b, brass, [-end, v, 0.7], [end, v + dy, 0.7], 0.43, 0.65);
        beam(b, warm, [-end, v, 0.95], [end, v + dy, 0.95], 0.052, 0.16);
      }
    } else if (w > 17) {
      const bays = Math.ceil(w / 8);
      for (let i = 1; i < bays; i++) {
        const a = w * (i / bays - 0.5);
        b.box(steel, a, y, 0.17, 0.21, h, 0.44);
        b.panel(ice, a, y, 0.41, 0.05, h);
      }
      for (let k = 2; k < floors; k += 3)
        b.box(pearl, 0, y + h * k / floors - 0.23, 0.25, w, 0.26, 0.65);
    }
    return;
  }
  windows(b, 0, y, 0, w, h, floors, true, jewel ? 0xb6cbf2 : 0xc1f1ef);
  const fin = jewel ? brass : pearl;
  b.box(fin, -w / 2 + 0.26, y, 0.06, 0.53, h + (tip ? 4.1 : 1.25), 0.93);
  if (w > 5) b.panel(light(s), -w / 2 + 0.29, y + 0.2, 0.55, 0.12, h);
  // The lifted wing ends remain distinct across the whole estate.
  if (tip) {
    const a = w / 2, top = y + h;
    b.quad(fin, [-a, top, 0], [a, top, 0], [a, top + 1.5, 0], [-a, top + 4.2, 0]);
    beam(b, light(s), [-a, top + 4.2, 0.14], [a, top + 1.5, 0.14], 0.26, 0.18);
  }
}

// Each rose petal folds out along a gold ridge. The centre turns inside
// the fixed twelve-point outer whorl, above the doors facing Nahavand.
function petals(b, x, y, z, count, r, inner) {
  const p = (a, f, d) => [x + r * f * Math.cos(a), y + r * f * Math.sin(a), z + d];
  for (let i = 0; i < count; i++) {
    const t = tau * i / count, span = tau * 0.64 / count;
    const base = p(t - span, 0.1, 0.14), tip = p(t, 1, 0);
    const left = p(t - span, 0.62, 0.2), right = p(t + span, 0.64, 0.2);
    const ridge = p(t, 0.69, 0.56);
    b.quad(inner ? 0xf29596 : 0xb33863, base, left, tip, ridge);
    b.quad(inner ? brass : 0xe36375, base, ridge, tip, right);
    b.rod(warm, left, tip, 0.051, 0.033, 5);
    b.rod(brass, tip, right, 0.068, 0.068, 5);
  }
}
function rose(b, s, y, h, floors, entry, detail) {
  const { w } = b.f, top = y + h, tower = s.type === 'petal';
  if (!detail) {
    windows(b, 0, y, 0, w, h, floors, true, tower ? 0xbdddf3 : 0xd5c8cd);
    for (let k = 0; k < floors; k += tower ? 2 : 1) {
      const a = y + k * h / floors;
      b.box(k % 3 ? sand : brass, 0, a, 0.26, w + 0.36, tower ? 0.32 : 0.66, 0.9);
      if (!tower) b.panel(warm, 0, a + 0.09, 0.73, w, 0.11);
    }
    if (tower || w < 8) return;
    // Bowed veil on the folded glass wings, open at the atrium.
    const n = Math.ceil(w / 2.4);
    for (let j = 0; j <= n; j++) {
      const u = w * (j / n - 0.5), depth = 1.04 + 0.65 * Math.cos(4 * Math.PI * j / n);
      const dy = 1.7 * Math.cos(2 * Math.PI * j / n);
      b.box(j % 3 ? pearl : copper, u, y + 0.6, depth / 2, 0.3, h + dy, depth);
    }
    if (entry) {
      b.box(0x61273b, 0, y - 0.7, 1, 18, h + 1.4, 2.1);
      b.panel(b.kit.labels.rose, 0, y + 1.55, 2.1, 14.5, 3.65);
      for (const sign of [-1, 1]) {
        b.box(brass, sign * 8.67, y - 0.74, 2.11, 0.43, h + 1.42, 0.46);
        b.panel(warm, sign * 8.67, y, 2.39, 0.14, h);
      }
      petals(b, 0, y + 14.5, 2.26, 12, 7.7, false);
      b.panel(b.kit.labels.rose, 0, top - 7, 2.11, 15, 3.8);
    }
    return;
  }
  if (!tower && w > 10) {
    for (const sign of [-1, 1]) {
      const n = Math.round(w / 6), half = w / (2 * n);
      for (let i = 0; i < n; i++) {
        const u = half * (2 * i + 1 - n);
        if (entry && Math.abs(u) < 10) continue;
        const mid = y + h * 0.61;
        beam(b, brass, [u, y + 1, 1.1], [u + sign * half, mid, 2.01], 0.16, 0.72);
        beam(b, brass, [u + sign * half, mid, 2.01], [u, top - 1, 1.1], 0.16, 0.72);
      }
    }
  }
}

function trita(b, y, h, floors, entry, detail) {
  const { w } = b.f;
  if (!detail) {
    windows(b, 0, y, 0, w, h, floors, true, 0x9acaee);
    for (let i = 0; i < floors; i++)
      b.box(white, 0, y + i * h / floors, 0.2, w + 0.42, 1.13, 0.7);
    if (entry) {
      b.box(0x164477, 0, y, 0.52, 8.9, h + 3, 0.64);
      windows(b, 0, y + 3, 0.87, 7, h - 5, floors - 1, true, 0x6daddf);
      b.panel(b.kit.labels.trita, 0, y + h - 2, 0.97, 13, 3.3);
      b.panel(b.kit.labels.trita, 0, y + 1.2, 1.12, 12.5, 3.2);
      b.panel(b.kit.labels.emergency, 6.2, y - 1.5, 1, 4.65, 1.17);
    }
    return;
  }
  const n = Math.ceil(w / 5.2);
  for (let i = 0; i < n; i++)
    b.box(steel, w * (i / n - 0.5), y, 0.19, 0.25, h + 0.65, 0.53);
  if (entry) {
    for (const sign of [-1, 1]) {
      b.box(white, sign * 4.4, y, 0.85, 0.41, h + 2.82, 0.46);
      b.panel(ice, sign * 4.4, y, 1.11, 0.17, h + 2.7);
    }
    // White and turquoise pulse across the glazed stair shaft.
    const path = [[-4,0],[-2,0],[-1.4,1],[-0.8,-1],[0.2,4.4],[1.1,-2.1],[2,0],[4,0]];
    for (let i = 1; i < path.length; i++) {
      const p = ([a, v]) => [a, y + 9.5 + v, 1.21];
      b.rod(ice, p(path[i - 1]), p(path[i]), 0.16, 0.16, 6);
    }
  }
}

function market(b, s, y, h, floors, entry, detail) {
  const { w } = b.f, top = y + h;
  const gulf = s.type === 'gulf', phone = s.type === 'screen';
  if (!detail) {
    windows(b, 0, y, 0, w, h, floors, true, gulf ? 0x9ce1d7 : 0xaccaee);
    for (let k = 0; k <= floors; k++) {
      const v = y + h * k / floors;
      b.box(gulf ? sand : ink, 0, v, 0.21, w + 0.1, 0.52, 0.67);
      b.panel(light(s), 0, v + 0.08, 0.58, w, 0.11);
    }
    if (!entry || w < 10) return;
    const sw = Math.min(16, 0.56 * w);
    b.box(ink, 0, top - 2.96, 0.62, sw + 0.4, 0.25 * sw + 0.32, 0.56);
    b.panel(b.kit.labels[s.id], 0, top - 2.8, 0.94, sw, 0.25 * sw);
    if (phone) {
      b.box(ink, 0, y + 0.23, 0.46, 22, h - 3.3, 0.49);
      b.panel(b.kit.labels.tech, 0, y + 0.84, 0.77, 14, 3.3);
    }
    return;
  }
  if (!entry) {
    if (s.type === 'tamas' && w > 20 && b.f.c < -0.75)
      b.panel(b.kit.labels.abra, 0, y + 1.1, 0.87, 9.7, 2.35);
    return;
  }
  if (gulf) {
    for (let i = -10; i <= 10; i++) {
      const u = i * 4.95;
      if (Math.abs(u) < 7) continue;
      for (const side of [-1, 1]) {
        beam(b, copper, [u, y, 0.86], [u + side * 2.45, y + h/2, 0.86], 0.28, 0.32);
        beam(b, brass, [u + side * 2.45, y + h/2, 0.86], [u, top, 0.86], 0.28, 0.32);
      }
    }
    for (const side of [-1, 1]) {
      b.panel(b.kit.labels[side > 0 ? 'tida' : 'sardin'], side * 29, y - 0.87, 1.09, 10.1, 2.55);
      b.box(iron, side * 29, y - 1.07, 0.73, 10.5, 2.95, 0.65);
    }
  } else if (phone) {
    for (let i = -21; i <= 21; i++) {
      const t = i * 0.41, len = 0.41 + 4.6 * Math.abs(Math.sin(t * 0.72) * Math.cos(t * 0.4));
      b.panel(i % 4 ? ice : warm, i * 0.44, y + 7.9 - len * 0.5, 0.78, 0.26, len);
    }
    for (const side of [-1, 1]) {
      const u = side * 21;
      b.box(ink, u, y + 1, 0.41, 12.2, h - 2, 0.44);
      b.panel(phones, u, y + 2.2, 0.66, 11.6, h - 4.5);
      for (let i = 0; i < 6; i++)
        b.box(steel, side * (11.4 + (i % 3) * 1.18 + (i >= 3 ? 16.4 : 0)), y, 0.39, 0.23, h, 0.8);
    }
  }
}

// Low, grade-following stone seats with timber slats, clipped shrubs and
// lanterns. Their footprints and the car-free canopy apron are in the plan.
function garden(b, side) {
  const u = 7.6 * side, v = 3.8, y = b.at(u, v), post = u + side * 1.34;
  b.box(iron, u, y - 0.26, v, 3.56, 1, 1.7);
  b.box(sand, u, y + 0.69, v, 3.59, 0.11, 1.75);
  for (let i = 0; i < 4; i++) {
    b.box(0x925332, u, y + 0.81, v + 0.23 + i * 0.16, 3.34, 0.07, 0.135);
    b.ball(i % 2 ? 0x528044 : 0x617c37, u + i * 0.78 - 1.21, y + 0.97, v - 0.29,
      0.49, 0.42, 0.46, 6);
  }
  b.box(iron, post, y + 0.8, v - 0.28, 0.13, 2.87, 0.13);
  b.box(warm, post, y + 3.67, v - 0.28, 0.29, 0.71, 0.29);
  b.box(ink, post, y + 4.38, v - 0.28, 0.51, 0.1, 0.51);
  b.pad('lampPool', post, v, 7.4, 7.4, 0.193);
}
function entrance(b, s) {
  const d = s.door, gardenCourt = d.garden;
  const y = b.at(), shelter = gardenCourt ? 4.7 : 2.59, w = Math.min(10, d.w * 0.61);
  const color = light(s), sign = b.kit.labels[town(s) ? 'town' : s.id];
  b.pad('pavers', 0, shelter / 2, gardenCourt ? 20 : w + 1, shelter + 0.49, 0.149, 3.4);
  b.pad('porcelain', 0, shelter / 2, 5.7, shelter + 0.51, 0.163, 2.6);
  b.box(ink, 0, y - 0.55, 0.17, 7.65, 4.74, 0.4);
  b.panel(door, 0, y - 0.08, 0.4, 6.89, 4.12);
  for (const side of [-1, 1]) {
    b.box(brass, side * 0.37, y + 0.83, 0.49, 0.064, 1.19, 0.09);
    b.box(steel, side * 3.58, y - 0.31, 0.33, 0.22, 4.69, 0.51);
    b.panel(color, side * 3.58, y + 0.26, 0.611, 0.08, 3.43);
    if (gardenCourt) garden(b, side);
  }
  // Cantilevered soffit leaves the entire approach open under the sign.
  b.box(ink, 0, y + 3.88, shelter / 2, w, 0.33, shelter);
  b.floor(iron, 0, shelter / 2, w, shelter, y + 3.88);
  b.box(steel, 0, y + 4.21, shelter / 2, w + 0.32, 0.14, shelter + 0.12);
  b.panel(color, 0, y + 3.91, shelter + 0.034, w - 0.2, 0.098);
  for (let i = -3; i <= 3; i++) b.floor(color, i * w / 8, shelter * 0.52, 0.096, shelter * 0.83, y + 3.85);
  const sw = w * 0.78;
  b.box(ink, 0, y + 4.35, shelter - 0.21, sw + 0.24, sw * 0.25 + 0.24, 0.42);
  b.panel(sign, 0, y + 4.47, shelter + 0.034, sw, sw * 0.25);
  if (town(s)) b.panel(b.kit.labels['block' + s.id], -4.25, y + 1.72, 0.6, 1.28, 1.28);
}

function plinth(b, s, y, entry, detail) {
  const { w } = b.f;
  if (!detail) {
    const base = Math.min(b.at(-w / 2), b.at(w / 2), b.at()) - 2.2;
    b.panel(iron, 0, base, 0, w, y - base);
    b.box(ink, 0, y - 0.31, 0, w, 0.31, 0.79);
    return;
  }
  const display = s.type === 'gulf' ? furniture : s.type === 'screen' ? phones : shop;
  const count = Math.ceil(w / 5.5), step = w / count;
  for (let i = 0; i < count; i++) {
    const u = -w / 2 + (i + 0.5) * step, base = b.at(u);
    b.panel(display, u, base - 0.28, 0.054, step - 0.11, Math.min(5.1, y - base - 0.05));
    if (y - base > 5.81) b.panel(louvre, u, base + 4.95, 0.054, step - 0.23, y - base - 5.3);
    b.box(steel, u - step / 2, base - 0.5, 0.09, 0.14, y - base + 0.36, 0.29);
  }
  if (entry) entrance(b, s);
}

function building(b, s, detail, mobile) {
  const { polygon, type } = s;
  // Keep the windows level on the sloping plots. Only the ground floor
  // absorbs the grade, with doors set individually at pedestrian height.
  const y = Math.max(...polygon.map(([x, z]) => height(x, z))) + 4.78;
  const top = Math.max(y + 5.1, height(s.x, s.z) + s.h);
  const h = top - y;
  const floors = Math.max(1, Math.round(h / (['rose', 'gulf', 'trita', 'screen'].includes(type) ? 4.1 : 3.21)));
  if (!detail) roof(b, s, top);
  for (let i = 0; i < polygon.length; i++) {
    const entry = i === s.entry;
    b.f = entry ? s.door : frame(polygon[i], polygon[(i + 1) % polygon.length]);
    const { w } = b.f;
    plinth(b, s, y, entry, detail);
    if (!detail) {
      b.box(pearl, 0, top, 0, w, 0.81, 0.38);
      b.panel(light(s), 0, top + 0.62, 0.21, w, 0.13);
    }
    if (town(s) || type === 'star' || type === 'twin') housing(b, s, y, h, floors, entry, detail, mobile);
    else if (type === 'almas' || type === 'wing') butterfly(b, s, y, h, floors, detail);
    else if (type === 'rose' || type === 'petal') rose(b, s, y, h, floors, entry, detail);
    else if (type === 'trita') trita(b, y, h, floors, entry, detail);
    else market(b, s, y, h, floors, entry, detail);
  }
  if (detail && s.door && (type === 'wing' || type === 'almas')) {
    b.f = s.door;
    b.box(ink, 0, y + 0.68, 0.58, 12.6, 3.48, 0.85);
    b.panel(b.kit.labels[s.id], 0, y + 0.92, 1.04, 12.1, 3);
    if (type === 'almas') {
      for (let i = 0; i < 4; i++) {
        const vertex = j => [6.9 * Math.sin(j * Math.PI / 2), y + 14 + 8.5 * Math.cos(j * Math.PI / 2), 1.33];
        const a = vertex(i), v = vertex(i + 1), mid = [0, y + 14, 3.13];
        b.quad([0x4ba5b4, 0x4782ab, 0x204675, 0x2a5b84][i], a, v, mid, a);
        b.rod(warm, a, v, 0.13, 0.13);
        b.rod(brass, a, mid, 0.16, 0.16);
      }
    }
  }
  return y;
}

function kinetic(kit, parent, s, y) {
  const support = new T.Group(), wheel = new T.Group(), b = new Facade(kit);
  const d = s.door;
  support.position.set(d.x - d.s * 3.12, y + 14.5, d.z + d.c * 3.12);
  support.rotation.y = -Math.atan2(d.s, d.c);
  petals(b, 0, 0, 0, 8, 4.3, true);
  b.ball(warm, 0, 0, 0.34, 0.92, 0.92, 0.55, 12);
  b.finish(wheel);
  support.add(wheel);
  parent.add(support);
  return wheel;
}

export function build({ scene, software }) {
  const root = new T.Group(), cells = runs.map(r => ({ r }));
  const mobile = software || globalThis.innerWidth < 710;
  root.name = 'Chitgar skyline · برج‌های چیتگر';
  let kit;
  function layer(cell, detail) {
    const b = new Facade(kit), group = new T.Group();
    group.name = `${cell.r.name} · ${detail ? 'walk' : 'skyline'}`;
    for (const site of cell.r.sites) {
      const y = building(b, site, detail, mobile);
      if (detail && site.type === 'rose') cell.rose = kinetic(kit, group, site, y);
    }
    b.finish(group, !detail);
    root.add(group);
    return group;
  }
  return (x, z, time) => {
    const reach = mobile ? 385 : 510;
    if (x < bounds[0] - reach || x > bounds[2] + reach ||
        z < bounds[1] - reach || z > bounds[3] + reach) {
      root.visible = false;
      return false;
    }
    let active = false, moving = false;
    for (const cell of cells) {
      const { r } = cell;
      const gap = Math.hypot(Math.max(0, r.left - x, x - r.right), Math.max(0, r.top - z, z - r.bottom));
      let visible = gap < reach;
      // The lake's pre-existing long-distance proxy tiles are keyed by
      // the first vertex. Hand their silhouettes back at its LOD boundary.
      if (visible && r.proxy && nearLake(x, z, 334))
        visible = Math.hypot(x - r.proxy[0], z - r.proxy[1]) <= 503;
      if (cell.shell) cell.shell.visible = visible;
      if (cell.detail) cell.detail.visible = false;
      if (!visible) continue;
      if (!kit) {
        kit = atlas();
        scene.add(root);
      }
      active = true;
      cell.shell ??= layer(cell, false);
      if (gap > (mobile ? 108 : 128)) continue;
      cell.detail ??= layer(cell, true);
      cell.detail.visible = true;
      if (cell.rose && x < -16240 && Math.hypot(x + 16241, z + 6407) < 114) {
        cell.rose.rotation.z = time * 0.00017;
        moving = true;
      }
    }
    root.visible = active;
    if (active) {
      const sky = scene.userData.sky;
      kit.material.emissiveIntensity = sky === 'night' ? 1.02 : sky === 'sunset' ? 0.39 : 0.065;
    }
    return moving;
  };
}
