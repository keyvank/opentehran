import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { groundGroup, height } from '../terrain.js';
import { Plaza, tau } from '../plaza.js';
import { places } from './shemirandining-plan.js';

export const both = [-1, 1], nightBlue = 0x182940, cream = 0xffedcf, gold = 0xd79c48,
  wood = 0x824529, dark = 0x302429, iron = 0x262730, copper = 0xc36638, steel = 0xb9c6cb,
  teal = 0x13646a, wine = 0x972d39, bulb = '#ffe3a1';

const cards = [
  ['LUX SHAMSHIRI', '#112944', '#ffd880', ['چلوکباب کوبیده', 'Koobideh'], ['جوجه زعفرانی', 'Saffron chicken'], ['دوغ و سبزی', 'Doogh & herbs']],
  ['RAD  •  HALIM', '#a42a2e', '#fff4da', ['حلیم با دارچین', 'Halim & cinnamon'], ['آش رشته', 'Ash reshteh'], ['نان بربری', 'Barbari bread']],
  ['NONSTOP  /  BAKERY', '#15473c', '#ffe6ad', ['بربری کنجدی', 'Sesame barbari'], ['باقلوا', 'Baklava'], ['چای و نبات', 'Tea & rock sugar']],
  ['SAM  /  DARBAND', '#191a1c', '#ffffff', ['اسپرسو', 'Espresso'], ['لاته', 'Latte'], ['کیک پسته', 'Pistachio cake']],
];

// 4 fascias, 4 bilingual menus, a painted mountain panorama and a kilim.
// The unlit type, woven runner and paintings all share this one canvas.
function printwork() {
  return graphic(1536, 1024, c => {
    const box = (k, x, y, w, h) => { c.fillStyle = k; c.fillRect(x, y, w, h); };
    const diamond = (k, x, y, r) => {
      c.save(); c.translate(x, y); c.rotate(Math.PI / 4); box(k, -r, -r, r * 2, r * 2); c.restore();
    };
    const type = (k, s, font, x, y, max, rtl = false) => {
      c.direction = rtl ? 'rtl' : 'ltr';
      c.textBaseline = 'middle'; c.textAlign = 'center'; c.fillStyle = k;
      c.font = 'bold ' + font; c.fillText(s, x, y, max);
    };
    cards.forEach(([en, bg, ink, ...items], i) => {
      c.save(); c.translate((i % 2) * 768, Math.floor(i / 2) * 176);
      box(bg, 0, 0, 768, 176);
      for (const s of both) {
        const x = 384 + s * 332;
        if (i !== 3) {
          box(ink, 17, 86 + s * 72, 734, 3);
          for (let j = -1; j <= 1; j++) diamond(ink, x, 87 + j * 35, j ? 5 : 14);
          diamond(bg, x, 87, 7);
        } else box(ink, x - 5, 65, 10, 46);
      }
      type(ink, places[i][1], '71px Vazir', 384, 59, 586, true);
      type(ink, en, i ? '39px Inter' : '41px Georgia', 384, 129, 584);
      c.restore();
      c.save(); c.translate(i * 384, 352);
      box(bg, 0, 0, 384, 384);
      c.strokeStyle = ink; c.lineWidth = 3; c.strokeRect(12, 12, 360, 360);
      type(ink, en, '22px Inter', 192, 47, 300);
      items.forEach(([fa, eng], j) => {
        const y = 81 + j * 96;
        box(ink, 43, y, 298, 2);
        type(ink, fa, '36px Vazir', 192, y + 31, 312, true);
        type('#fff9dc', eng, '24px Inter', 192, y + 69, 312);
      });
      c.restore();
    });
    c.save(); c.translate(0, 736);
    box('#edb481', 0, 0, 768, 288);
    c.fillStyle = '#fff5c4'; c.beginPath(); c.arc(510, 86, 51, 0, tau); c.fill();
    for (let i = 0; i < 3; i++) {
      c.beginPath(); c.moveTo(0, 288);
      for (let x = 0; x <= 768; x += 16) {
        const y = 116 + 47 * i + 42 * Math.sin(x / 86 + i * 6.7) + 10 * Math.cos(x + i * 7);
        c.lineTo(x, y);
      }
      c.lineTo(768, 288); c.fillStyle = ['#e7e6d3', '#798da1', '#405970'][i]; c.fill();
    }
    for (let i = 0; i < 28; i++) {
      const x = 18 + i * 27, y = 261 - 13 * Math.cos(i * 0.6);
      box('#203842', x - 11, y, 29, 288 - y); box('#ffc860', x, y + 5, 5, 7);
      if (i % 5 === 0) {
        c.beginPath(); c.ellipse(x - 3, 224, 10, 47 + 15 * Math.sin(i), 0, 0, tau);
        c.fillStyle = '#1f4a45'; c.fill();
      }
    }
    c.restore();
    c.save(); c.translate(768, 736);
    box('#6e1d29', 0, 0, 768, 288);
    for (const s of both) {
      box('#f3cb85', 0, 142 + s * 133, 768, 4);
      box('#153947', 0, 131 + s * 109, 768, 26);
      for (let i = 0; i < 24; i++) diamond('#ecb686', 16 + 32 * i, 144 + s * 109, 6);
    }
    for (let i = 0; i < 5; i++) {
      const x = 78 + i * 153;
      for (const [k, r] of [['#f7d796', 52], ['#135c60', 47], ['#20314c', 34],
        ['#ffda93', 28], ['#b4332b', 22], ['#edc77c', 10]]) diamond(k, x, 144, r);
      for (const s of both) for (const t of both) diamond('#edc77c', x + t * 57, 144 + s * 55, 10);
    }
    c.restore();
  });
}

export function palette() {
  const map = printwork();
  const fog = graphic(64, 64, c => {
    const g = c.createRadialGradient(32, 32, 1, 32, 32, 31);
    g.addColorStop(0, '#fff'); g.addColorStop(0.65, '#fff4'); g.addColorStop(1, '#fff0');
    c.fillStyle = g; c.fillRect(0, 0, 64, 64);
  });
  return {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    lights: new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
    print: new T.MeshBasicMaterial({ map, side: T.DoubleSide }),
    weave: lambert(0xffffff, map),
    steam: new T.PointsMaterial({ size: 0.39, color: 0xfff3db, map: fog,
      transparent: true, opacity: 0.27, depthWrite: false }),
  };
}

export function lighting(m, sky) {
  const night = sky === 'night', dusk = sky === 'sunset';
  // Lift the warm interior palette under the blue hemisphere light. No
  // extra point lights, shadow maps or writes to the city's materials.
  m.paint.color.setRGB(...(night ? [2.84, 1.75, 1.14] : dusk ? [1.32, 1.26, 1.17] : [1, 1, 1]));
  m.paint.emissive.setHex(night ? 0x221205 : dusk ? 0x110703 : 0);
  m.weave.emissive.setHex(night ? 0x231409 : 0);
  m.steam.opacity = night ? 0.2 : 0.31;
}

const colours = new Map(), deck = 0.108;
const same = (a, b) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];

// Body, chairs and crockery use one vertex-colour batch. Keep counters,
// tables and pots level at their own centres on the steep hillside. Drape
// only the paving, rug, contact shadows and lamp pools over the real terrain.
export class Dining extends Plaza {
  constructor(room) {
    super({});
    this.room = room;
    this.sources = [];
    this.frame = { u: 0, v: 0, c: 1, s: 0, level: this.grade(0, 0) };
  }
  grade(u, v) {
    return height(...this.room.at(u, v)) + deck;
  }
  at(u, v, draw, angle = 0) {
    const prev = this.frame;
    this.frame = { u, v, c: Math.cos(angle), s: Math.sin(angle), level: this.grade(u, v) };
    draw();
    this.frame = prev;
  }
  pt([x, y, z], drape = false) {
    const f = this.frame, q = this.room;
    const u = f.u + f.c * x + f.s * z, v = f.v - f.s * x + f.c * z;
    return [q.c * u + q.s * v, y + (drape ? deck : f.level), q.c * v - q.s * u];
  }
  quad(key, a, b, c, d, ...uv) {
    const tint = typeof key === 'number' || key[0] === '#';
    const layer = tint ? (typeof key === 'number' ? 'paint' : 'lights') : key;
    const floor = this.paving;
    // At the pole of a revolved vessel (and on the wing roofs), emit one
    // triangle instead of sending a second, collapsed face to the GPU.
    const pole = tint && same(a, b), tip = tint && (same(c, d) || same(a, d));
    if (pole || tip) {
      const part = this.parts[layer] ??= { pos: [], idx: [], uv: [] };
      const i = part.pos.length / 3;
      part.pos.push(...this.pt(a), ...this.pt(pole ? c : b), ...this.pt(pole ? d : c));
      part.idx.push(i, i + 1, i + 2);
      part.uv.push(0, 0, 1, 0, 1, 1);
    } else {
      super.quad(layer, this.pt(a, floor), this.pt(b, floor), this.pt(c, floor), this.pt(d, floor), ...uv);
    }
    if (!tint) return;
    if (!colours.has(key)) colours.set(key, new T.Color(key));
    const k = colours.get(key), buf = this.parts[layer].tint ??= [];
    for (let i = 0; i < (pole || tip ? 3 : 4); i++) buf.push(k.r, k.g, k.b);
  }
  ground(key, x, z, w, d, y = 0, repeat = 0) {
    this.paving = true;
    this.floor(key, x, z, w, d, y, repeat);
    this.paving = false;
  }
  disc(key, x, z, y, a, b, h, n = 10) {
    this.lathe(key, x, z, y, [[a, 0], [a, h], [0, h]], n, b / a);
  }
  bead(key, x, y, z, r, h = r, d = r, n = 6) {
    this.lathe(key, x, z, y, [[0, -h], [r, -h * 0.36], [r, h * 0.36], [0, h]], n, d / r);
  }
  slab(k, x, y, z, w, h, d) {
    this.box(k, x, y, z, w, h, d);
    this.floor(k, x, z, w, d, y);
  }
  art(id, ...corners) {
    const k = id === 9 ? 'weave' : 'print';
    this.paving = id === 9;
    this.quad(k, ...corners);
    this.paving = false;
    const [x, y, w, h] = id < 4 ? [id % 2 * 768, Math.floor(id / 2) * 176, 768, 176]
      : id < 8 ? [(id - 4) * 384, 352, 384, 384] : [(id - 8) * 768, 736, 768, 288];
    const l = (x + 3) / 1536, r = (x + w - 3) / 1536;
    const t = 1 - (y + 3) / 1024, b = 1 - (y + h - 3) / 1024;
    this.parts[k].uv.splice(-8, 8, l, b, r, b, r, t, l, t);
  }
  sign(id, x, y, z, w, h) {
    const p = (a, b) => [x + a * w / 2, y + b * h / 2, z];
    this.art(id, p(-1, -1), p(1, -1), p(1, 1), p(-1, 1));
  }
  mist(x, y, z) {
    this.sources.push(this.pt([x, y, z]));
  }
  finish(parent, set) {
    const paving = new T.Group();
    parent.add(paving);
    for (const [name, part] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(part.pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(part.uv, 2));
      if (part.tint) g.setAttribute('color', new T.Float32BufferAttribute(part.tint, 3));
      g.setIndex(part.idx);
      const floor = ['porcelain', 'pavers', 'weave', 'lampPool', 'shadow'].includes(name);
      if (!floor) g.computeVertexNormals();
      const m = mesh(floor ? paving : parent, g, set[name] || mats[name]);
      m.name = name;
      m.castShadow = name === 'paint' || name === 'bond';
    }
    groundGroup(paving, this.room.x, this.room.z, [set.weave, mats.pavers, mats.porcelain, mats.shadow, mats.lampPool]);
  }
}

export function steam(group, set, sources) {
  const g = new T.BufferGeometry();
  const p = new T.BufferAttribute(new Float32Array(sources.length * 18), 3);
  g.setAttribute('position', p);
  const mist = new T.Points(g, set.steam);
  mist.frustumCulled = false;
  group.add(mist);
  return (ms, live) => {
    mist.visible = live;
    if (!live) return;
    let i = 0;
    for (const [x, y, z] of sources) for (let j = 0; j < 6; j++) {
      const f = (0.00057 * ms + j / 6 + i * 0.017) % 1;
      p.setXYZ(i++, x + f * 0.14 * Math.sin(0.002 * ms + j), y + 0.79 * f,
        z + f * 0.105 * Math.cos(0.0026 * ms + i));
    }
    p.needsUpdate = true;
  };
}
