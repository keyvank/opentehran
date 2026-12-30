import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh, polygon } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { arch, beam } from '../architecture.js';
import { groundGroup, height } from '../terrain.js';
import { fronts, seatRows } from './lalehzar-plan.js';

const { sin, cos, PI } = Math;
const sides = [-1, 1];

// One print run for all six buildings. The bottom strip is reserved for
// original playbills and a pair of tall projecting street signs.
const labels = {
  crystal: ['سینما کریستال', 'C R Y S T A L   •   C I N E M A', '#103d62'],
  sara: ['سینما سارا', 'S A R A    C I N E M A', '#ac2730'],
  nasr: ['تئاتر نصر', 'N A S R    T H E A T E R', '#771b30'],
  grand: ['گراند هتل', 'G R A N D    H O T E L', '#153c39'],
  tickets: ['گیشه', 'T I C K E T S', '#842d30'],
  stage: ['تماشاخانه تهران', 'TEHRAN   PLAYHOUSE', '#631827'],
  street: ['خیابان لاله‌زار', 'LALEHZAR  ST.', '#21558b'],
  exit: ['خروج', 'E X I T', '#0b6551'],
  foton: ['روشنایی فوتون', 'FOTON   LIGHTING', '#07585b'],
  shades: ['چراغ و آباژور', 'L A M P S   &   S H A D E S', '#7a3826'],
  abhari: ['پاساژ ابهری', 'A B H A R I   P A S S A G E', '#164175'],
  electro: ['الکترو منوچهری', 'ELECTRO  MANOUCHEHRI', '#9c3527'],
  switches: ['کلید و پریز', 'SWITCHES   •   SOCKETS', '#174259'],
  jahan: ['پاساژ جهان الکتریک', 'JAHAN   ELECTRIC   PASSAGE', '#09605a'],
  bita: ['روشنایی بیتانور', 'B I T A   N O O R', '#742343'],
  payam: ['پیام الکتریک', 'P A Y A M   E L E C T R I C', '#21447a'],
  cable: ['سیم و کابل پرتو', 'P A R T O   C A B L E', '#853321'],
  radical: ['صنایع روشنایی رادیکال', 'RADICAL   LIGHTING', '#444062'],
  lights: ['لوستر و روشنایی', 'C H A N D E L I E R S', '#214442'],
  print: ['چاپ و گراور', 'P R I N T   W O R K S', '#253950'],
  tailor: ['خیاطی', 'T A I L O R', '#633337'],
  foyer: ['سرسرای سینما', 'F I L M   G A L L E R Y', '#77303a'],
  balcony: ['بالکن', 'B A L C O N Y', '#0b4861'],
  stalls: ['همکف', 'S T A L L S', '#0b4861'],
};
const paper = '#ffeac0', ink = '#112939', crimson = '#d14132';
function lettering(c, fa, en, x, y, w, size, colour) {
  c.fillStyle = colour;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.direction = 'rtl';
  c.font = `bold ${size}px Vazir, sans-serif`;
  c.fillText(fa, x, y, w);
  c.direction = 'ltr';
  c.font = `bold ${size * 0.47}px Inter, sans-serif`;
  c.fillText(en, x, y + size * 0.88, w);
}
function dot(c, x, y, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.fill();
}
function mountains(c, w, h) {
  c.fillStyle = '#26979c';
  c.fillRect(0, 0, w, h);
  dot(c, w * 0.7, h * 0.28, h * 0.195, '#ffd88b');
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.moveTo(0, h);
    for (let j = 0; j <= 15; j++) {
      const t = 0.46 + i * 0.17 + 0.09 * cos(8 * j + i) - 0.24 * (j === 6 && i === 0);
      c.lineTo(j * w / 15, t * h);
    }
    c.lineTo(w, h);
    c.fillStyle = [paper, '#d77248', '#5a3950'][i];
    c.fill();
  }
}
function bill(c, i) {
  const [fa, en, bg, accent] = [
    ['قطار البرز', 'ALBORZ   EXPRESS', ink, '#ea6738'],
    ['انار', 'POMEGRANATE', '#682032', '#f6944d'],
    ['سایه‌بازی', 'SHADOW   PLAY', '#0d504f', '#ca4b37'],
    ['شب تهران', 'TEHRAN   NIGHTS', '#20223e', '#e99351'],
    ['لاله‌زار', 'L A L E H Z A R', '#254a67', '#ec4733'],
    ['سارا', 'C I N E M A', '#982536', '#f6bc51'],
  ][i];
  c.fillStyle = bg;
  c.fillRect(0, 0, 256, 384);
  c.save();
  c.beginPath();
  c.rect(12, 12, 232, 247);
  c.clip();
  if (!i) mountains(c, 256, 260);
  else {
    c.fillStyle = accent;
    c.fillRect(0, 0, 256, 260);
    dot(c, 128, 128, 94, paper);
  }
  if (i === 0) {
    c.fillStyle = ink;
    for (let j = 0; j < 5; j++) {
      c.fillRect(j * 57, 169, 54, 27);
      c.fillRect(j * 57, 201, 12, 75);
    }
    c.fillRect(0, 197, 256, 8);
    c.fillStyle = paper;
    for (let j = 0; j < 18; j++) c.fillRect(j * 14, 174, 9, 8);
  } else if (i === 1) {
    dot(c, 128, 157, 85, crimson);
    c.fillStyle = crimson;
    c.beginPath();
    c.moveTo(116, 95);
    for (let j = 0; j < 5; j++) c.lineTo(91 + j * 18, j % 2 ? 72 : 41);
    c.lineTo(140, 95);
    c.fill();
    dot(c, 128, 157, 64, bg);
    for (let k = 0; k < 48; k++) {
      const r = 8.3 * Math.sqrt(k);
      dot(c, 128 + r * cos(k * 2.4), 157 + r * sin(k * 2.4), 6.4, k % 5 ? accent : paper);
    }
  } else if (i === 2) {
    for (const s of sides) {
      c.save();
      c.translate(128 + s * 43, 134 - s * 18);
      c.rotate(s * 0.3);
      c.fillStyle = s > 0 ? bg : ink;
      c.beginPath();
      c.moveTo(-49, -55);
      c.quadraticCurveTo(0, -37, 49, -55);
      c.bezierCurveTo(48, 101, -48, 101, -49, -55);
      c.fill();
      for (const a of sides) dot(c, 19 * a, -7, 7, paper);
      c.lineWidth = 6;
      c.strokeStyle = paper;
      c.beginPath();
      c.moveTo(-21, 28);
      c.quadraticCurveTo(0, 28 + s * 21, 21, 28);
      c.stroke();
      c.restore();
    }
  } else if (i === 3) {
    dot(c, 153, 113, 83, bg);
    for (let k = 0; k < 10; k++) {
      const y = 157 + 48 * sin(k * 7);
      c.fillStyle = ink;
      c.fillRect(k * 27, y, 26, 160);
      for (let j = 0; j < 6; j++) {
        c.fillStyle = j % 3 ? paper : accent;
        c.fillRect(k * 27 + 4, y + j * 14 + 5, 6, 8);
      }
    }
  } else {
    c.translate(128, 133);
    for (let j = 0; j < 8; j++) {
      c.rotate(PI / 4);
      dot(c, 0, 54, 17, bg);
    }
    dot(c, 0, 0, 18, bg);
  }
  c.restore();
  c.lineWidth = 3;
  c.strokeStyle = paper;
  c.strokeRect(9, 9, 238, 366);
  lettering(c, fa, en, 128, 302, 209, 46, paper);
}

function palette() {
  const rects = {};
  const map = graphic(1536, 1408, c => {
    const tile = (key, x, y, w, h, draw) => {
      rects[key] = [(x + 2) / 1536, 1 - (y + h - 2) / 1408, (w - 4) / 1536, (h - 4) / 1408];
      c.save();
      c.translate(x, y);
      draw();
      c.restore();
    };
    Object.entries(labels).forEach(([key, [fa, en, bg]], i) =>
      tile(key, (i % 3) * 512, Math.floor(i / 3) * 128, 512, 128, () => {
        c.fillStyle = bg;
        c.fillRect(0, 0, 512, 128);
        c.lineWidth = 3;
        c.strokeStyle = '#f4c985';
        c.strokeRect(8, 8, 496, 112);
        for (const x of [18, 494]) dot(c, x, 64, 5, paper);
        lettering(c, fa, en, 256, 44, 443, 57, '#fff3d4');
      }));
    for (let i = 0; i < 6; i++) tile(i, i * 256, 1024, 256, 384, () => bill(c, i));
  });
  const basic = opts => new T.MeshBasicMaterial({ side: T.DoubleSide, ...opts });
  return {
    rects, print: basic({ map }), paint: lambert(0xffffff, null, { vertexColors: true }),
    neon: basic({ vertexColors: true }), bulbs: basic({ vertexColors: true }),
    halo: basic({ transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      map: mats.lampPool.map }),
  };
}

// Keep all the flat colours in two vertex-tinted batches, even on the
// chandeliers. Textures, terrain and all material changes stay local.
const paint = {
  ink: 0x152732, plum: 0x351e2a, velvet: 0x931c34, cherry: 0xc53537,
  wood: 0x5c3122, clay: 0xbb634c, sand: 0xe9b881, cream: 0xffefd4,
  mint: 0x9cd6c9, green: 0x106363, indigo: 0x154267, brass: 0xd69546,
  iron: 0x283739, sky: 0x519bbb, glass: 0x243b4c, teal: 0x198b95,
};
const neon = {
  opal: 0xfff1cc, amber: 0xffbc53, ice: 0x77edff, rose: 0xff553a, glow: 0xcd8047,
};
const tints = Object.fromEntries(Object.entries({ ...paint, ...neon }).map(([key, hex]) =>
  [key, new T.Color(hex).toArray()]));

class Street extends Plaza {
  constructor(q, palette) {
    super({});
    this.site = q;
    this.palette = palette;
  }
  quad(key, a, b, c, d, ...uv) {
    const batch = key in paint ? 'paint' : key in neon ? 'neon' : key;
    super.quad(batch, a, b, c, d, ...uv);
    if (tints[key]) {
      const tint = (this.parts[batch].tint ??= []);
      for (let i = 0; i < 4; i++) tint.push(...tints[key]);
    }
  }
  panel(key, x, y, z, w, h) {
    this.wall(key, [x - w / 2, z], [x + w / 2, z], y, h);
  }
  sign(id, x, y, z, w, h, side = 0) {
    const [u,v,a,b] = this.palette.rects[id];
    const dx = side ? 0 : w / 2, dz = side * w / 2;
    this.wall('print', [x - dx, z - dz], [x + dx, z + dz], y, h, a, b, u);
    const uv = this.parts.print.uv;
    for (let j = 1; j <= 7; j += 2) uv[uv.length - j] += v;
  }
  finish(parent) {
    const q = this.site, surfaces = new T.Group(), base = height(q.x, q.z);
    parent.add(surfaces);
    parent.position.set(q.x, 0, q.z);
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const draped = key === 'lanePaving' || key === 'lampPool';
      for (let j = 0; j < pos.length; j += 3) {
        const u = pos[j], v = pos[j + 2];
        const x = pos[j] = u * q.c - v * q.s;
        const z = pos[j + 2] = v * q.c + u * q.s;
        if (draped) continue;
        // Level the upper storeys. Only the sills and seats follow the slope.
        const weight = Math.max(0, Math.min(1, (3.2 - pos[j+1]) / 1.8));
        pos[j+1] += base + (weight ? (height(q.x+x, q.z+z) - base) * weight : 0);
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      if (key === 'bulbs') {
        this.chase = new T.BufferAttribute(new Float32Array(pos.length).fill(1), 3);
        g.setAttribute('color', this.chase);
      }
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = mesh(draped ? surfaces : parent, g, this.palette[key] ?? mats[key]);
      m.castShadow = key === 'paint' || key === 'laneBrick';
    }
    groundGroup(surfaces, q.x, q.z, [mats.lanePaving, mats.lampPool]);
  }
}

function shell(b, head) {
  const q = b.site, { half, h, door: [x, r, d] } = q;
  const outline = q.outline.map(([a, z]) => [
    (a - q.x) * q.c + (z - q.z) * q.s, (z - q.z) * q.c - (a - q.x) * q.s,
  ]);
  polygon(b, 'roof', outline, h, 5);
  for (let i = 1; i < outline.length; i++) {
    const p = outline[i], t = outline[(i + 1) % outline.length];
    const length = Math.hypot(p[0] - t[0], p[1] - t[1]);
    b.wall(length > 12 ? 'wall2' : 'laneBrick', p, t, -0.5, h + 0.5,
      length / (length > 12 ? 13 : 2.3), (h + 0.5) / (length > 12 ? 13 : 2.3));
    b.wall('sand', p, t, h, 0.23);
  }
  const facade = (l, a, y) => b.wall('laneBrick', [l,0], [a,0], y, h-y, (a-l)/2.3, (h-y)/2.3);
  facade(-half, x - r, -0.4);
  facade(x + r, half, -0.4);
  facade(x - r, x + r, head);
  b.box('cream', 0, h - 0.08, 0.035, 2 * half, 0.38, 0.54);
  b.box('wood', 0, h - 0.21, 0.14, 2 * half, 0.11, 0.23);
  for (const s of sides) {
    const u = x + s * r;
    b.wall('wood', [u, 0], [u, -d], -0.25, head + 0.26);
    for (const y of [0.26, 1.09, head - 0.2])
      b.box('brass', u, y, -d/2, 0.08, 0.06, d);
  }
  if (!q.hall) b.panel('ink', x, -0.25, -d, r * 2, head + 0.26);
  b.floor('plum', x, -d/2, r * 2, d, head);
  b.floor('lanePaving', x, -d/2, r * 2, d + 0.14, 0.106, 2.6);
  b.floor('lanePaving', 0, 0.73, 2 * half, 1.46, 0.102, 2.6);
  for (const v of [-d * 0.57, 1.4]) b.floor('lampPool', x, v, r * 2.65, 6, 0.168);
}

function fanlight(b, x, y, z, w, h, light) {
  const p = (t, r, d) => [x + w * r * cos(t), y + h * r * sin(t), z + d];
  for (let j = 0; j < 12; j++) {
    const a = j * PI / 12, t = a + PI / 12;
    b.quad(j % 3 === 1 ? light : 'glass', p(a, 0, 0), p(a, 1, 0), p(t, 1, 0), p(t, 0, 0));
    b.quad(j % 2 ? 'cream' : 'sand', p(a, 1, 0), p(a, 1.17, 0), p(t, 1.17, 0), p(t, 1, 0));
    if (j % 2 === 0) b.quad('brass', p(a, 0, 0.015), p(a, 1, 0.015),
      p(a + 0.042, 1, 0.015), p(a + 0.042, 0, 0.015));
  }
  b.box('cream', x, y + h - 0.036, z, 0.23, 0.24, 0.14);
}

function sash(b, x, y, w, h, tone, rounded = true) {
  b.box('wood', x, y, 0.065, w, h, 0.15);
  b.panel(tone, x, y + 0.09, 0.15, w - 0.15, h - 0.19);
  for (const s of sides) {
    b.box('sand', x + s * (w/2 + 0.061), y, 0.096, 0.12, h, 0.21);
    b.box('wood', x + s * w/6, y, 0.157, 0.065, h, 0.066);
  }
  b.box('wood', x, y + h * 0.7, 0.17, w, 0.08, 0.063);
  b.box('cream', x, y - 0.14, 0.15, w + 0.52, 0.14, 0.46);
  if (rounded) fanlight(b, x, y + h, 0.13, w/2, 0.63, tone === 'glow' ? 'amber' : 'teal');
  else b.box('cream', x, y + h, 0.12, w + 0.42, 0.21, 0.33);
}

function balcony(b, x, y, w) {
  b.box('cream', x, y, 0.47, w, 0.2, 1.14);
  b.floor('clay', x, 0.5, w, 1.04, y - 0.01);
  for (const dy of [0.27, 1, 1.14]) b.box('iron', x, y + dy, 0.97, w, 0.058, 0.084);
  const bays = Math.round(w / 0.68);
  for (let i = 0; i <= bays; i++) {
    const u = x + w * (i / bays - 0.5);
    b.box('iron', u, y + 0.2, 0.97, 0.051, 0.95, 0.052);
    if (i === bays) continue;
    const mid = u + w / bays / 2;
    for (const s of sides) for (const t of sides)
      b.quad('iron', [mid, y + 0.65 + s * 0.34, 0.98], [mid + t * 0.28, y + 0.65, 0.98],
        [mid + t * 0.22, y + 0.65, 0.98], [mid, y + 0.65 + s * 0.27, 0.98]);
  }
  for (const s of sides) {
    const u = x + s * w/2;
    b.box('iron', u, y + 1.14, 0.48, 0.07, 0.055, 0.96);
    b.rod('wood', [u - s * 0.4, y - 0.65, 0], [u - s * 0.4, y, 0.85], 0.096, 0.075, 5);
  }
}

function awning(b, x, y, w, tint, d = 1.09) {
  const n = Math.round(w * 1.9) * 2 + 1;
  for (let j = 0; j < n; j++) {
    const u = x + w * (j / n - 0.5), v = u + w/n, key = j % 2 ? 'cream' : tint;
    b.quad(key, [u,y,0.28], [v,y,0.28], [v,y-0.4,d], [u,y-0.4,d]);
    b.wall(key, [u,d], [v,d], y - 0.57, 0.17);
    b.quad(key, [u,y-0.57,d], [v,y-0.57,d], [v-0.06,y-0.64,d], [u+0.06,y-0.64,d]);
  }
  for (const s of sides) {
    const a = x + s * (w/2 - 0.15);
    b.rod('brass', [a,y-0.87,0.16], [a,y-0.41,d], 0.032, 0.032, 5);
  }
}

function lamp(b, x, y, z) {
  b.box('brass', x, y - 0.43, z - 0.21, 0.09, 0.12, 0.5);
  b.lathe('brass', x, z, y, [[0.08,-0.43],[0.2,-0.29],[0.09,-0.19]], 8);
  b.lathe('opal', x, z, y, [[0.09,-0.19],[0.21,0.26],[0.13,0.35]], 8);
  b.lathe('brass', x, z, y, [[0.24,0.31],[0.08,0.43],[0,0.49]], 8);
  b.panel('halo', x, y - 1.15, z + 0.042, 2.3, 2.3);
}

function doorway(b, x, w, id) {
  b.panel('wood', x, -0.2, 0.065, w, 3.21);
  for (const s of sides) {
    const u = x + s * w * 0.247;
    b.panel('glass', u, 0.71, 0.087, w * 0.46, 1.93);
    b.panel('clay', u, 0.31, 0.09, w * 0.43, 0.29);
    b.box('brass', x + s * 0.13, 1.03, 0.145, 0.041, 0.41, 0.11);
    b.box('wood', u, 0.71, 0.11, 0.055, 1.93, 0.06);
  }
  b.box('brass', x, 2.28, 0.11, w, 0.042, 0.07);
  b.sign(id, x, 3.02, 0.145, w, 0.81);
}

// Bulbs share one dynamic colour buffer. Each four-vertex pane is a lamp.
function pearls(b, x, y, z, w, n, sag = 0) {
  for (let i = 0; i <= n; i++) {
    const t = i / n - 0.5, u = x + w * t, v = z - sag * t * t * 4;
    const a = 0.079;
    b.quad('bulbs', [u-a,y,v], [u,y-a,v], [u+a,y,v], [u,y+a,v]);
  }
}

function playbill(b, id, x, y, z, w) {
  b.box('ink', x, y - 0.11, z - 0.078, w + 0.25, 1.5 * w + 0.22, 0.147);
  b.panel('brass', x, y - 0.059, z, w + 0.12, 1.5 * w + 0.118);
  b.sign(id, x, y, z + 0.021, w, w * 1.5);
  b.box('opal', x, y + w * 1.5 + 0.083, z + 0.037, w, 0.042, 0.073);
}

function blade(b, x, y, id) {
  b.box('ink', x, y, 1.27, 0.22, 2.64, 1.78);
  for (const s of sides) {
    b.box('brass', x, y + 1.31 + s * 1.09, 0.29, 0.13, 0.12, 0.62);
    b.sign(id, x + s * 0.12, y + 0.066, 1.27, 1.67, 2.51, -s);
  }
  b.box('amber', x, y, 2.17, 0.18, 2.64, 0.06);
}

function nasr(b) {
  shell(b, 4.68);
  const x = b.site.door[0];
  // The recessed stage is visible from the street. Scalloped pelmet, folded
  // velvet tabs and footlights surround a pair of comedy and tragedy masks.
  b.box('wood', x, 0, -6.21, 6.96, 0.56, 1.42);
  b.panel('velvet', x, 0.56, -6.82, 6.9, 4.07);
  b.sign(2, x, 0.76, -6.75, 2.28, 3.4);
  for (const s of sides) {
    for (let j = 0; j < 7; j++) {
      const u = x + s * (1.45 + j * 0.29);
      b.quad(j % 2 ? 'velvet' : 'cherry', [u,0.56,-6.2], [u+s*0.29,0.56,-6.2],
        [u+s*0.5,2.1,-5.7], [u+s*0.21,2.1,-5.7]);
      b.quad(j % 2 ? 'plum' : 'velvet', [u+s*0.21,2.1,-5.7], [u+s*0.5,2.1,-5.7],
        [u-s*0.05,4.55,-6], [u-s*0.34,4.55,-6]);
    }
    b.box('brass', x + s * 2.57, 2.03, -5.66, 1.89, 0.14, 0.14);
    b.sign(2, x + s * 3.43, 0.83, -3.72, 1.53, 2.36, s);
    b.sign('tickets', x + s * 3.42, 1.73, -1.25, 1.88, 0.56, s);
  }
  for (let j = -4; j <= 4; j++) {
    b.ball('velvet', x + j * 0.76, 4.45, -5.76, 0.51, 0.49, 0.24, 6);
    b.panel('amber', x + j * 0.59, 0.42, -5.47, 0.16, 0.09);
  }
  b.floor('lampPool', x, -5.29, 6.2, 4.4, 0.177);
  for (const s of sides) {
    const u = x + s * 5.19;
    b.box('clay', u, -0.21, 0.088, 3.12, 9.84, 0.2);
    playbill(b, s < 0 ? 2 : 1, u, 0.6, 0.355, 1.71);
    lamp(b, u, 4.1, 0.56);
    for (const i of sides) {
      const a = u + i * 1.28;
      b.box('cream', a, -0.17, 0.19, 0.29, 9.71, 0.33);
      for (const y of [0.34, 4.93, 9.31]) b.box('sand', a, y, 0.2, 0.48, 0.28, 0.44);
    }
    sash(b, u, 5.81, 1.65, 2.39, 'glow');
  }
  fanlight(b, x, 4.65, 0.133, 3.44, 2.34, 'rose');
  arch(b, 'cream', x, 4.68, 0.235, 3.48, 2.38, 0.37);
  b.box('velvet', x, 4.06, 1.09, 7.79, 0.52, 2.24);
  b.floor('brass', x, 1.1, 7.79, 2.24, 4.057);
  b.sign('stage', x, 4.05, 2.224, 3.7, 0.54);
  for (const s of sides) pearls(b, x + s * 2.87, 4.31, 2.23, 1.56, 6);
  b.box('plum', x, 7.42, 0.255, 7.68, 2.48, 0.62);
  b.sign('nasr', x, 7.59, 0.583, 7.42, 2.14);
  for (const y of [7.49, 9.81]) pearls(b, x, y, 0.61, 7.52, 25);
  for (const s of sides) beam(b, 'cream', [x + s * 4.6,10.64,0.14], [x,12.1,0.14], 0.52, 0.26);
  b.quad('clay', [x-4.4,10.62,0.11], [x+4.4,10.62,0.11], [x,12,0.11], [x,12,0.11]);
  b.ball('amber', x, 11.14, 0.245, 0.31, 0.31, 0.14);
  // The hotel continues the theatre cornice northwards, over small shops.
  const mid = 6.64;
  for (let i = -3; i <= 3; i++) {
    const u = mid + i * 2.91;
    sash(b, u, 5.13, 1.59, 2.94, i % 3 === 0 ? 'glow' : 'glass');
    b.box('sand', u, 9.36, 0.077, 2.17, 0.28, 0.29);
    if (i === 0) doorway(b, u, 2.3, 'grand');
    if (Math.abs(i) === 2) {
      doorway(b, u, 5.32, i > 0 ? 'tailor' : 'print');
      awning(b, u, 3.08, 5.46, i > 0 ? 'velvet' : 'green');
    }
  }
  for (let j = 0; j <= 7; j++) {
    const u = mid + (j - 3.5) * 2.91;
    b.box('cream', u, -0.17, 0.106, 0.33, 10.36, 0.33);
    for (const y of [0.15, 4.24, 8.86, 10.04]) b.box('sand', u, y, 0.155, 0.58, 0.26, 0.37);
  }
  for (const s of sides) lamp(b, mid + s * 1.45, 2.49, 0.6);
  balcony(b, mid, 4.43, 20.25);
  b.box('green', mid, 3.37, 0.62, 6.32, 1.11, 1.19);
  b.sign('grand', mid, 3.39, 1.24, 6.22, 1.05);
  b.sign('street', 15.18, 2.57, 0.26, 2.41, 0.64);
  blade(b, x - 6.34, 5.3, 4);
  for (let j = -14; j <= 14; j++) b.box('cream', mid + j * 0.7, 10.77, 0.08, 0.24, 0.65, 0.24);
  b.box('sand', mid, 11.4, 0.08, 20.28, 0.16, 0.34);
}

function boxOffice(b, x) {
  b.box('wood', x, -0.15, 0.127, 2.45, 3.48, 0.26);
  b.panel('glass', x, 1.12, 0.276, 2.17, 1.39);
  b.box('brass', x, 1.06, 0.219, 2.52, 0.081, 0.38);
  for (let j = -4; j <= 4; j++) {
    const u = x + j * 0.23;
    b.box('brass', u, 1.31, 0.302, 0.032, 1.19, 0.034);
    b.box('clay', u, 0.19, 0.272, 0.081, 0.82, 0.063);
  }
  b.sign('tickets', x, 2.57, 0.28, 2.19, 0.63);
}

function marquee(b, id, x, w, deep, y, color, tube, bow) {
  // Bent sheet metal with a flat lightbox set into the middle of the curve.
  const lip = u => deep - bow * (2 * u / w) ** 2;
  for (let i = 0; i < 16; i++) {
    const a = w * (i / 16 - 0.5), c = a + w / 16;
    const l = [a + x, lip(a)], r = [c + x, lip(c)];
    for (const h of [y, y + 2.07]) b.quad('brass', [l[0],h,0], [r[0],h,0],
      [r[0],h,r[1]], [l[0],h,l[1]]);
    b.wall(color, l, r, y, 2.07);
    for (const h of [y + 0.28, y + 1.71])
      b.wall(tube, [l[0], l[1]+0.024], [r[0], r[1]+0.024], h, 0.066);
  }
  for (const s of sides) {
    const u = x + s * w/2, z = lip(w/2);
    b.wall(color, [u,0], [u,z], y, 2.07);
    b.sign(id, u + s * 0.021, y + 0.69, z/2, z * 0.92, 0.65, -s);
    b.rod('brass', [u - s * 0.45, y + 3.7, 0.14], [u - s * 0.45, y + 2.07, z - 0.14], 0.043);
  }
  for (const dy of [0.14, 1.91]) pearls(b, x, y + dy, deep + 0.062, w - 0.19, 42, bow * 0.965);
  b.box('ink', x, y + 0.32, deep - 0.12, 7.72, 1.42, 0.39);
  b.sign(id, x, y + 0.365, deep + 0.098, 7.63, 1.36);
  for (let j = -5; j <= 5; j++)
    b.floor('opal', x + j * 0.93, 0.91, 0.12, 1.42, y - 0.014);
}

// Two planes make a very small moving film. The train rolls across a
// static print on a repeating transparent strip; no per-frame canvas uploads.
function screening(b) {
  const screen = map => new T.MeshBasicMaterial({ map, alphaTest: 0.4, side: T.DoubleSide });
  b.palette.film = screen(graphic(768, 384, (c, w, h) => {
    mountains(c, w, h);
    c.fillStyle = ink;
    c.fillRect(0, 248, w, 10);
    for (let i = 0; i < 10; i++) {
      c.fillRect(i * 83, 256, 14, 140);
      c.beginPath();
      c.moveTo(i*83+12, 252);
      c.lineTo(i*83+87, 252);
      c.lineTo(i*83+87, 306);
      c.quadraticCurveTo(i*83+48, 220, i*83+12, 306);
      c.fill();
    }
    lettering(c, 'قطار البرز', 'ALBORZ   EXPRESS', 146, 56, 240, 40, paper);
  }));
  b.palette.rail = screen(graphic(768, 64, c => {
    for (let j = 0; j < 5; j++) {
      const x = j * 99;
      c.fillStyle = ink;
      c.fillRect(x, 6, 97, 52);
      c.fillStyle = crimson;
      c.fillRect(x, 39, 97, 12);
      c.fillStyle = paper;
      for (let i = 0; i < 4; i++) c.fillRect(x + 7 + i * 22, 14, 17, 17);
      for (const u of [18,79]) dot(c, x + u, 56, 8, ink);
    }
  }));
  b.palette.rail.map.repeat.x = 0.62;
  const [r,d] = b.site.hall;
  b.floor('lanePaving', 0, -(d + 4)/2, r * 2, d - 4, 0.106, 2.6);
  b.floor('plum', 0, -(d + 4)/2, r * 2, d - 4, 7.4);
  b.panel('plum', 0, -0.3, -d, r * 2, 7.7);
  b.panel('plum', 0, 4.12, -4, r * 2, 3.31);
  for (const s of sides) {
    b.wall('velvet', [s*r,-d], [s*r,-4], -0.3, 7.7);
    b.panel('plum', s * 5.2, -0.3, -4, 3.2, 4.42);
    b.sign('exit', s * 2.48, 4.47, -4.06, -1.55, 0.54);
    for (let z = -6; z > -25; z -= 3) {
      b.box('plum', s * (r - 0.09), 0.1, z, 0.22, 7.05, 0.35);
      b.box('amber', s * (r - 0.23), 2.83, z, 0.07, 1.16, 0.24);
      b.floor('lampPool', s * 5.91, z, 3.5, 5, 0.16);
    }
    for (let i = 0; i < 5; i++)
      b.box(i % 2 ? 'velvet' : 'cherry', s * (5.55 + i * 0.28), 0, -d + 0.2, 0.28, 7.35, 0.38);
    for (const row of seatRows) {
      b.box('iron', 3.27*s, 0.12, -row, 4.25, 0.32, 0.51);
      b.box('amber', 1.11*s, 0.18, -row, 0.08, 0.09, 0.29);
      for (let i = 0; i < 6; i++) {
        const x = (1.51 + i * 0.705) * s;
        b.box('velvet', x, 0.45, -row, 0.661, 0.16, 0.58);
        b.box('cherry', x, 0.55, -row + 0.265, 0.655, 0.66, 0.155);
        b.box('wood', x + s * 0.32, 0.46, -row, 0.077, 0.28, 0.54);
      }
    }
  }
  b.panel('film', 0, 1.21, -d + 0.072, 10.74, 5.37);
  b.panel('rail', 0, 3.12, -d + 0.112, 10.74, 0.63);
  for (let j = -2; j <= 2; j++) b.floor('amber', 0, -13 + j * 3.6, 10, 0.063, 7.37);
}

function crystal(b) {
  shell(b, 4.12);
  screening(b);
  for (const s of sides) {
    boxOffice(b, s * 5);
    playbill(b, s < 0 ? 0 : 3, s * 7.76, 0.64, 0.194, 1.71);
    b.sign(s < 0 ? 'balcony' : 'stalls', s * 3.53, 2.41, -1.96, 2.39, 0.65, s);
    for (let j = 0; j < 3; j++) {
      const u = s * (6 + j * 1.34), h = 14.19 - j * 0.86;
      b.box('indigo', u, 3.86, 0.114, 1.32, h - 3.86, 0.37);
      b.box('mint', u, 3.77, 0.27, 0.53, h - 3.68, 0.59);
      b.box('ice', u, 4.24, 0.59, 0.073, h - 4.3, 0.092);
    }
  }
  b.box('indigo', 0, 4.19, 0.097, 10.78, 10.34, 0.42);
  for (let i = -10; i <= 10; i++) {
    const t = i * 0.14;
    b.quad(i % 2 ? 'mint' : 'sky', [0,7,0.327], [0.12,7,0.327],
      [5.06*sin(t+0.035),7+6.85*cos(t+0.035),0.327], [5.06*sin(t),7+6.85*cos(t),0.327]);
  }
  for (let j = -2; j <= 2; j++)
    b.box('cream', j * 1.7, 14.32, 0.052, 1.68, 1.42 - Math.abs(j)*0.43, 0.69);
  // Cut crystal: a projecting crown of triangular mirrored facets.
  const ring = [[-2.37,10.55],[-1.42,11.87],[1.42,11.87],[2.37,10.55],[0,7.53]];
  for (let j = 0; j < 5; j++) {
    const [x,y] = ring[j], [u,v] = ring[(j+1)%5];
    b.quad(['ice','mint','teal','sky','opal'][j], [x,y,0.48], [u,v,0.48],
      [0,10.3,1.34], [0,10.3,1.34]);
    b.rod('cream', [x,y,0.51], [u,v,0.51], 0.066, 0.066, 5);
  }
  marquee(b, 'crystal', 0, 12.14, 2.13, 3.69, 'indigo', 'ice', 0.08);
  for (const y of [6.13, 6.37, 6.61]) b.box('ice', 0, y, 0.41, 8.67, 0.062, 0.061);
}

function sara(b) {
  shell(b, 4.28);
  const x = b.site.door[0];
  // Bridge the neighbouring low shop without demolishing its slim wing.
  b.box('cherry', -6.68, 8.44, 1.43, 26.84, 6.85, 3.03);
  b.floor('wood', -6.68, 1.43, 26.84, 3.03, 8.439);
  b.box('ink', -6.68, 8.86, 2.98, 26.4, 5.92, 0.25);
  for (const y of [9.07, 14.27]) for (let j = 0; j < 43; j++)
    b.panel('amber', -19.34 + 0.6*j, y, 3.13, 0.29, 0.29);
  for (let j = 0; j < 7; j++) playbill(b, j % 4, -17.63 + j * 3.62, 9.73, 3.28, 2.73);
  b.box('velvet', x+1.54, 4.32, 0.16, 13.39, 10.91, 0.41);
  for (const s of sides) {
    const u = x + 1.48 + 5.58*s;
    for (let i = 0; i < 3; i++)
      b.box(i === 1 ? 'rose' : 'cream', u + s * 0.33*i, 4.49, 0.38, 0.18, 10.64, 0.42);
    for (let j = 0; j < 3; j++) b.sign((j + (s > 0 ? 2 : 0)) % 4,
      x + 3.98*s, 0.72, -1.17 - 2*j, 1.55, 2.39, s);
  }
  boxOffice(b, 17.58);
  b.sign('foyer', x, 3.12, -6.31, 4.48, 0.86);
  for (let j = -1; j <= 1; j++) {
    playbill(b, j + 1, x + 2.2*j, 0.52, -6.2, 1.51);
    b.floor('opal', x + j * 2.24, -3.2, 0.12, 5.84, 4.25);
  }
  // Ribbed golden sunburst and a five-hole reel.
  const centre = x + 1.48;
  for (let i = 0; i < 36; i++) {
    const t = i * tau / 36, r = i % 2 ? 3.86 : 4.42;
    b.rod(i % 2 ? 'brass' : 'amber', [centre,10.78,0.48],
      [centre+r*cos(t),10.78+r*sin(t)*0.85,0.48], 0.025, 0.11, 4);
  }
  b.ball('cream', centre, 10.78, 0.56, 2.35, 2.35, 0.24, 22);
  for (let j = 0; j < 5; j++) {
    const a = j * tau/5;
    b.ball('plum', centre + 1.33*sin(a), 10.78 + 1.33*cos(a), 0.79, 0.589, 0.589, 0.045, 9);
  }
  b.ball('rose', centre, 10.78, 0.834, 0.32, 0.32, 0.068);
  marquee(b, 'sara', x + 0.84, 13.43, 2.78, 3.81, 'cherry', 'amber', 0.82);
  blade(b, 18.94, 6.21, 5);
}

function chandelier(b, x, y, z, drop) {
  const top = y + drop;
  b.rod('brass', [x,y,z], [x,top,z], 0.026, 0.026, 5);
  b.lathe('brass', x, z, y, [[0,-0.23],[0.12,-0.12],[0.08,-0.05],
    [0.24,0.07],[0.056,0.23],[0.08,0.46]], 8);
  for (let j = 0; j < 6; j++) {
    const a = j * tau / 6, u = x + 0.55*cos(a), v = z + 0.55*sin(a);
    b.rod('brass', [x,y+0.12,z], [u,y,v], 0.034, 0.032, 5);
    b.lathe('brass', u, v, y, [[0.033,0],[0.039,0.16],[0.12,0.22]], 6);
    b.lathe('opal', u, v, y, [[0.041,0.2],[0.091,0.31],[0,0.49]], 6);
    b.lathe('amber', u, v, y, [[0,-0.18],[0.054,-0.07],[0,0.015]], 4);
  }
  b.panel('halo', x, y - 1.42, z + 0.49, 3.3, 3.4);
}

function shop(b, x, w, id, type, tint) {
  b.panel('ink', x, 0.08, 0.033, w, 3.98);
  b.box('wood', x, 0, 0.16, w, 0.49, 0.36);
  b.box(tint, x, 2.96, 0.16, w, 1.1, 0.32);
  b.sign(id, x, 3.017, 0.35, w - 0.22, 0.99);
  for (const s of sides) b.box('brass', x + s*(w/2-0.085), 0.06, 0.17, 0.14, 3.88, 0.33);
  const count = Math.floor(w / 0.8);
  if (type === 'lamps') {
    for (let i = 0; i < count; i++) {
      const u = x + w * ((i+0.5)/count - 0.5);
      const y = 1.66 + 0.57 * cos(i * 2.24);
      const shade = [tint,'brass','cherry','mint'][i%4];
      b.box('brass', u, y + 0.28, 0.18, 0.028, 2.68-y, 0.031);
      b.lathe(shade, u, 0.175, y, [[0.32,0],[0.22,0.23],[0.052,0.31]], 8, 0.46);
      b.lathe(i%3 ? 'amber' : 'ice', u, 0.18, y, [[0,-0.2],[0.13,-0.1],[0.14,0]], 7);
    }
    b.panel('halo', x, 0.25, 0.345, w, 2.83);
  } else {
    for (let j = 0; j < 3; j++) {
      const y = 0.48 + j * 0.79;
      b.box('sand', x, y, 0.19, w, 0.059, 0.36);
      for (let i = 0; i < count; i++) {
        const u = x + w * ((i+0.5)/count - 0.5);
        const tone = ['cream','cherry','teal','brass','sky'][(i*3+j)%5];
        if (type === 'cable') {
          b.lathe(tone, u, 0.19, y, [[0.264,0.11],[0.264,0.51]], 7, 0.47);
          for (const v of [0.06,0.51])
            b.lathe('wood', u, 0.19, y+v, [[0.331,0],[0.331,0.066],[0,0.066]], 7, 0.47);
          b.panel('cream', u, y + 0.22, 0.324, 0.18, 0.1);
        } else {
          b.box('cream', u, y + 0.06, 0.15, 0.64, 0.62, 0.21);
          b.panel(tone, u, y + 0.46, 0.264, 0.61, 0.18);
          for (const s of sides) b.box('iron', u + s * 0.13, y + 0.166, 0.27, 0.16, 0.22, 0.056);
        }
      }
    }
  }
  awning(b, x, 3, w, tint);
  b.floor('lampPool', x, 0.87, w * 1.27, 4.2, 0.167);
}

function arcade(b) {
  const { id, door: [x, r, d], half, h } = b.site;
  const low = id === 'abhari', head = low ? 3.37 : 4.14;
  shell(b, head);
  // The trade displays follow the local POI order on each side of the door.
  const bays = {
    foton: [[-6.94,5.62,'shades','lamps','cherry'], [-2.3,3.37,'lights','lamps','green'],
      [7.56,4.52,'foton','lamps','teal']],
    abhari: [[-11.12,5.18,'electro','sockets','indigo'], [-5.71,5.16,'switches','sockets','teal'],
      [5.71,5.16,'cable','cable','clay'], [11.12,5.18,'lights','lamps','green']],
    jahan: [[-10.81,4.86,'cable','cable','wood'], [-5.72,4.66,'bita','lamps','velvet'],
      [5.72,4.66,'payam','sockets','indigo'], [10.81,4.86,'radical','lamps','teal']],
  }[id];
  for (const [u,w,label,type,tint] of bays) {
    shop(b, u, w, label, type, tint);
    for (const s of sides) {
      const a = u + s * w * 0.22;
      sash(b, a, 4.96, Math.min(1.38, w * 0.32), low ? 1.74 : 2.42,
        s === 1 && u < 0 ? 'glow' : 'glass', !low);
    }
    if (!low) balcony(b, u, 4.49, w - 0.22);
  }
  b.box('sand', 0, h - 0.64, 0.14, 2*half, 0.22, 0.46);
  if (low) b.wall('faience', [-half,0.19], [half,0.19], 6.97, 0.21, 17, 0.33);
  else for (let j = 1; j < half * 2; j++)
    b.box('cream', j-half, h-0.95, 0.135, 0.24, 0.33, 0.37);
  arch(b, low ? 'teal' : 'clay', x, head, 0.23, r, 1.98, 0.216, low ? 1.66 : 1);
  fanlight(b, x, head + 0.04, 0.127, r, 1.75, 'ice');
  for (const s of sides) {
    const u = x + s * (r + 0.14);
    b.box('cream', u, -0.21, 0.065, 0.255, h+0.4, 0.23);
    b.panel('faience', u, 0.12, 0.311, 0.18, h - 0.25);
    lamp(b, u, 2.61, 0.56);
    for (let i = 1; i < d/1.76; i++) {
      const z = -i * 1.78;
      b.box('green', x+s*(r-0.047), 0.05, z, 0.091, head - 0.05, 0.1);
      b.box(i % 2 ? 'ice' : 'opal', x+s*(r-0.12), 1.31, z, 0.081, 1.51, 0.14);
    }
  }
  b.box(low ? 'indigo' : 'green', x, head + 2.01, 0.28, 2*r+1.17, 1.55, 0.64);
  b.sign(id, x, head + 2.11, 0.622, 2*r+0.99, 1.35);
  b.sign(id === 'abhari' ? 'electro' : 'lights', x, 1.42, -d+0.055, 3.65, 0.97);
  b.box('brass', x, head - 0.075, 0.24, 0.11, 0.11, 0.58);
  for (let v = 0.42; v > -d+0.65; v -= 2.74) {
    chandelier(b, x, head-0.85, v, 0.85);
    if (v < -4) b.floor('lampPool', x, v, 6.2, 4.94, 0.159);
  }
  if (id === 'foton') {
    b.box('teal', x, 7.79, 0.22, 4.06, 2.75, 0.48);
    b.ball('amber', x, 9.17, 0.66, 0.76, 0.78, 0.32);
    for (let i = 0; i < 12; i++) {
      const t = i*tau/12;
      b.rod('opal', [x+cos(t),9.17+sin(t),0.49], [x+1.28*cos(t),9.17+1.28*sin(t),0.49], 0.051);
    }
  }
  if (id === 'jahan') {
    for (const a of [-1.76,0,1.76]) sash(b, a, 8.22, 1.19, 1.04, 'glow', false);
    b.sign('street', -10.77, 8.69, 0.26, 3.53, 0.8);
  }
}

function illuminate(attr, phase, lit) {
  for (let i = 0; i < attr.count; i += 4) {
    const bright = !lit || ((i / 4 + phase) % 5 < 3);
    const gain = bright ? 1 : 0.27;
    for (let j = 0; j < 4; j++)
      attr.setXYZ(i + j, gain, gain * (lit ? 0.65 : 0.81), gain * (lit ? 0.18 : 0.62));
  }
  attr.needsUpdate = true;
}

export function build(game) {
  let materials;
  const blocks = fronts.map(q => ({ q }));
  return (x, z, timeMs) => {
    let active = false;
    const sky = game.scene.userData.sky, night = sky === 'night', lit = night || sky === 'sunset';
    const phase = Math.floor(timeMs / 148);
    for (const block of blocks) {
      const { q } = block;
      const distance = (x - q.x) ** 2 + (z - q.z) ** 2;
      if (distance > 248 ** 2) {
        if (block.node) block.node.visible = false;
        continue;
      }
      if (!block.node) {
        const node = new T.Group(), b = new Street(q, materials ??= palette());
        node.name = 'Lalehzar · ' + q.id;
        ({ crystal, sara, nasr }[q.id] ?? arcade)(b);
        b.finish(node);
        block.node = node;
        block.bulbs = b.chase;
        game.scene.add(node);
      }
      block.node.visible = true;
      if (block.bulbs) {
        const running = lit && distance < 74 ** 2;
        const frame = running ? phase : -1;
        if (block.frame !== frame || block.sky !== sky) {
          illuminate(block.bulbs, running ? phase : 0, lit);
          block.frame = frame;
          block.sky = sky;
        }
        if (running) active = true;
      }
      if (q.hall && distance < 40 ** 2) {
        materials.rail.map.offset.x = timeMs / 12900;
        active = true;
      }
    }
    if (materials) {
      materials.halo.visible = lit;
      materials.halo.opacity = night ? 0.42 : 0.16;
      materials.neon.color.setScalar(night ? 1.48 : lit ? 1.17 : 0.89);
    }
    return active;
  };
}
