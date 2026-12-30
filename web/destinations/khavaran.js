import * as T from '../vendor/three.module.min.js';
import { Plaza, tau } from '../plaza.js';
import { arch, beam } from '../architecture.js';
import { mats, graphic, lambert, mesh } from '../scenery.js';
import { groundGroup, height } from '../terrain.js';
import { venues, layout, world } from './khavaran-plan.js';

const { cos, sin, PI } = Math, sides = [-1, 1];
const ink = {
  midnight: 0x182439, spruce: 0x175045, turquoise: 0x138686, silk: 0x92223a, velvet: 0x520b2a,
  walnut: 0x693524, oak: 0xc48144, sand: 0xe7be86, mint: 0x79d5aa, brass: 0xdba745,
  copper: 0xbb623e, skin: 0xde925d, olive: 0x9ca954, lilac: 0x9873bf, pink: 0xf68f95,
  petal: 0xffdd9d, amber: 0xffb545, ice: 0x8be4ed,
};
const colours = ['silk', 'turquoise', 'brass', 'copper', 'enamelBlue', 'olive'];

// An eight-pointed rose on four paving stones. Shared by the arcade runners,
// the sports hall floor and the tile courses on the garden seats.
function mosaic(c) {
  c.fillStyle = '#b39b7a';
  c.fillRect(0, 0, 256, 256);
  for (const x of [0, 128]) for (const y of [0, 128]) {
    c.fillStyle = '#e9d8b8';
    c.fillRect(x + 1, y + 1, 126, 126);
  }
  c.translate(128, 128);
  for (let i = 0; i < 8; i++) {
    c.rotate(PI / 4);
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(-24, 58);
    c.lineTo(0, 108);
    c.lineTo(24, 58);
    c.closePath();
    c.fillStyle = i % 2 ? '#237477' : '#244968';
    c.fill();
    c.strokeStyle = '#ffcb75';
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = '#edb657';
    c.fillRect(-6, 51, 12, 12);
  }
}

// Original cut-paper scenery: a low sun, layered ridges, orchards and swifts.
function backdrop(c) {
  const g = c.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#13304e');
  g.addColorStop(0.55, '#f59567');
  g.addColorStop(1, '#f7d799');
  c.fillStyle = g;
  c.fillRect(0, 0, 512, 256);
  c.fillStyle = '#ffdc85';
  c.beginPath();
  c.arc(331, 89, 46, 0, tau);
  c.fill();
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.moveTo(0, 256);
    for (let j = 0; j <= 16; j++) c.lineTo(j * 32,
      120 + 29 * i + (28 - i * 6) * sin(1.3 * j + i) + 10 * cos(j * 4 + i));
    c.lineTo(512, 256);
    c.fillStyle = ['#995870', '#655075', '#34536a', '#143e46'][i];
    c.fill();
  }
  for (let i = 0; i < 17; i++) {
    c.beginPath();
    c.ellipse((i * 177) % 512, 204, 7, 60 + 22 * cos(i * 42), -0.035, 0, tau);
    c.fill();
  }
  c.strokeStyle = '#301e40';
  c.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const x = 81 + i * 27, y = 55 + 9 * sin(i * 40);
    c.beginPath();
    c.moveTo(x - 11, y);
    c.quadraticCurveTo(x - 4, y - 2, x, y + 5);
    c.quadraticCurveTo(x + 6, y - 3, x + 13, y - 4);
    c.stroke();
  }
}

function materials() {
  return {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    glow: new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
    glass: lambert(0x235067, null, { emissive: 0xffbb67, emissiveIntensity: 0 }),
    mosaic: lambert(0xffffff, graphic(256, 256, mosaic)),
    scenery: new T.MeshBasicMaterial({ map: graphic(512, 256, backdrop), side: T.DoubleSide }),
    turf: lambert(0x5da67b, mats.grass.map),
  };
}

// One bilingual lettering atlas per venue, including the individual merchants.
function enamel(part, lines) {
  const n = lines.length;
  const map = graphic(512, 128 * n, c => {
    lines.forEach(([en, fa, bg], i) => {
      const y = 128 * i;
      c.fillStyle = bg;
      c.fillRect(0, y, 512, 128);
      c.fillStyle = '#ecb961';
      for (const side of [10, 494]) c.fillRect(side, y + 14, 8, 100);
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.direction = 'rtl';
      c.font = 'bold 51px Vazir';
      c.fillStyle = '#fff9e6';
      c.fillText(fa, 256, y + 42, 456);
      c.direction = 'ltr';
      c.font = 'bold 30px Inter';
      c.fillStyle = '#ffdc91';
      c.fillText(en, 256, y + 95, 460);
      for (let j = 0; j < 4; j++) part.uv[i * 8 + j * 2 + 1] = 1 - (i + (j < 2 ? 0.985 : 0.015)) / n;
    });
  });
  return new T.MeshBasicMaterial({ map });
}

function emit(parent, part, material) {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(part.pos, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(part.uv, 2));
  if (part.tint) g.setAttribute('color', new T.Float32BufferAttribute(part.tint, 3));
  g.setIndex(part.idx);
  g.computeVertexNormals();
  return mesh(parent, g, material);
}

class Studio extends Plaza {
  constructor(site, local) {
    super({});
    this.site = site;
    this.local = local;
    this.lines = [];
    this.rigs = [];
  }
  finish(parent) {
    // Keep textures at their normal metre scale. All solid paints and metals
    // go into one vertex-coloured mesh, all small luminous parts into another.
    const buckets = {};
    for (const [k, p] of Object.entries(this.parts)) {
      if (k === 'text') {
        emit(parent, p, enamel(p, this.lines)).userData.enamel = true;
      } else if (this.local[k]) {
        emit(parent, p, this.local[k]);
      } else if (mats[k]?.map || mats[k]?.transparent || k === 'light' || k === 'lines') {
        continue;
      } else {
        const key = k === 'amber' || k === 'ice' || mats[k]?.isMeshBasicMaterial ? 'glow' : 'paint';
        const out = buckets[key] ??= { pos: [], uv: [], idx: [], tint: [] };
        const c = ink[k] ? new T.Color(ink[k]) : mats[k].color;
        const base = out.pos.length / 3;
        for (let i = 0; i < p.pos.length; i += 3) {
          out.pos.push(p.pos[i], p.pos[i + 1], p.pos[i + 2]);
          out.tint.push(c.r, c.g, c.b);
        }
        for (const u of p.uv) out.uv.push(u);
        for (const i of p.idx) out.idx.push(i + base);
      }
      delete this.parts[k];
    }
    for (const [k, data] of Object.entries(buckets)) emit(parent, data, this.local[k]).castShadow = k === 'paint';
    super.finish(parent);
  }
  sign(x, y, z, width, lines = this.site.place, bg = '#114959', yaw = 0, h = width / 4) {
    const dx = cos(yaw) * width / 2, dz = -sin(yaw) * width / 2;
    this.wall('text', [x - dx, z - dz], [x + dx, z + dz], y - h / 2, h);
    this.lines.push([lines[0], lines[1], bg]);
  }
  rig(x, y, z, draw, animate) {
    const part = new Studio(this.site, this.local), group = new T.Group();
    draw(part);
    part.finish(group);
    group.position.set(x, y + height(...world(this.site, x, z)), z);
    this.rigs.push({ group, animate, base: group.position.y });
  }
  masonry(key, x, y, z, w, h, d) {
    for (const s of sides) {
      const u = x + w * s / 2, v = z + d * s / 2;
      this.wall(key, [x - w / 2, v], [x + w / 2, v], y, h, w / 2.4, h / 2.1);
      this.wall(key, [u, z - d / 2], [u, z + d / 2], y, h, d / 2.4, h / 2.1);
    }
    this.floor(key, x, z, w, d, y + h, 2.4);
  }
  canopy(key, x, y, z, w, d, h = 0.24) {
    this.box(key, x, y, z, w, h, d);
    this.floor(key, x, z, w, d, y);
  }
  window(x, y, z, w, h, n) {
    this.box('glass', x, y, z, w, h, 0.07);
    for (let i = 0; i <= n; i++) this.box('sand', x + (i / n - 0.5) * w, y, z, 0.09, h, 0.26);
    for (const v of [y, y + h]) this.box('ivory', x, v, z, w + 0.32, 0.12, 0.39);
  }
  board(x, z) {
    this.box('spruce', x, 0.95, z, 3.48, 0.98, 0.17);
    for (const s of sides) this.box('brass', x + s * 1.5, 0.08, z, 0.1, 1.96, 0.11);
    this.sign(x, 1.44, z + 0.095, 3.4);
  }
}

function vase(b, x, y, z, r, h, key, n = 12) {
  b.lathe(key, x, z, y, [[r * 0.53, 0], [r, h * 0.4], [r * 0.97, h * 0.63],
    [r * 0.42, h * 0.86], [r * 0.46, h], [r * 0.32, h], [r * 0.22, h * 0.88]], n);
  b.lathe('brass', x, z, y, [[r * 1.01, h * 0.42], [r, h * 0.5]], n);
}

function seats(b, x, z, a) {
  const n = Math.round(a * 2);
  b.box('midnight', x, 0.2, z, a * 2, 0.27, 0.42);
  for (let i = 0; i < n; i++) {
    const u = x + (i + 0.5 - n / 2) * 2 * a / n;
    b.box('silk', u, 0.47, z, 0.87, 0.19, 0.74);
    b.box('silk', u, 0.63, z + 0.29, 0.84, 0.62, 0.16);
    b.box('walnut', u + 0.44, 0.7, z, 0.09, 0.1, 0.72);
  }
}

function furnish(b) {
  for (const { type, x, z, a, b: d, bevel, detail } of layout(b.site).items) {
    switch (type) {
      case 'wall': b.masonry(detail[1], x, 0, z, a * 2, detail[0], d * 2); break;
      case 'lamp': b.lamp(x, z, 3.5); break;
      case 'tree': b.tree(x, z, ...detail, 0.12); break;
      case 'bench': b.bench(x, z, Math.sign(x) * PI / 2); break;
      case 'post':
        b.box('spruce', x, 0.05, z, 0.23, detail, 0.23);
        b.box('brass', x, 0.1, z, 0.32, 0.42, 0.32);
        break;
      case 'chairs': seats(b, x, z, a); break;
      case 'octagon': tower(b, x, z, a, bevel, detail); break;
      case 'pool': b.pool(x, z, a, d, 6, 1.15); break;
      case 'plinth':
        b.disc('midnight', x, z, 0.1, a, a, 0.72, 12);
        vase(b, x, 0.82, z, 0.97, 2.48, x > 0 ? 'copper' : 'turquoise', 24);
        break;
      case 'stall': stall(b, x, z, detail); break;
      case 'mask': mask(b, x, z); break;
      case 'blooms': flowers(b, x, z, detail); break;
    }
  }
}

// Farhangsara: four chamfered brick drums around a taller public lantern.
function tower(b, x, z, r, bevel, h) {
  const c = r - bevel;
  const corners = [[-c,-r], [c,-r], [r,-c], [r,c], [c,r], [-c,r], [-r,c], [-r,-c]];
  for (let i = 0; i < 8; i++) {
    const [u, v] = corners[i], [a, d] = corners[(i + 1) % 8];
    const w = Math.hypot(u - a, v - d), nx = (d - v) / w, nz = (u - a) / w;
    const p = (t, y, offset) => [x + u + t * (a - u) + nx * offset, y, z + v + t * (d - v) + nz * offset];
    b.wall('bond', [x + u, z + v], [x + a, z + d], 0, h, 4, 7);
    b.quad('sand', p(0, h, 0), p(1, h, 0), [x, h, z], [x, h, z]);
    for (const y of [1.2, 5.2, 9.2]) {
      b.quad('glass', p(0.12, y, 0.04), p(0.88, y, 0.04), p(0.88, y + 2.65, 0.04), p(0.12, y + 2.65, 0.04));
      for (let j = 0; j <= 4; j++) {
        const t = 0.12 + j * 0.19;
        b.rod('ivory', p(t, y, 0.15), p(t, y + 2.7, 0.15), 0.095, 0.095, 4);
      }
      beam(b, 'sand', p(0.06, y + 2.74, 0.3), p(0.94, y + 2.74, 0.3), 0.68, 0.22);
    }
    beam(b, 'turquoise', p(0, h - 0.5, 0), p(1, h - 0.5, 0), 0.53, 0.46);
    beam(b, 'amber', p(0, h - 0.84, 0.08), p(1, h - 0.84, 0.08), 0.12, 0.08);
  }
}

function center(b) {
  b.floor('pavers', 0, 14, 75, 55, 0.127, 3.2);
  b.floor('porcelain', 0, 4, 23, 37, 0.16, 3);
  b.floor('walk', 0, 50, 33, 24, 0.143, 4);
  b.floor('mosaic', 0, 39, 3.2, 45, 0.18, 3.2);
  b.floor('mosaic', 0, 2, 16, 16, 0.175, 4);
  for (const s of sides) {
    b.floor('grass', s * 26, 51.8, 19, 20, 0.114, 5);
    b.flowerBed(s * 22, 49, 1.15, 5, s < 0 ? 'rose' : 'honey');
    b.window(s * 28, 2, 37.08, 14, 2.8, 7);
    b.window(s * 28, 6, 37.08, 14, 2.8, 7);
    b.box('turquoise', s * 28, 9.65, 37.23, 19, 0.52, 0.42);
    for (let i = 0; i < 4; i++) {
      const x = (4 + 0.86 * i) * s;
      b.box('ivory', x, 0.14, 23.2, 0.45, 12.4, 1.85);
      b.box('amber', x, 0.4, 24.14, 0.075, 11.6, 0.075);
    }
    b.floor('lampPool', s * 4, 24.3, 10, 13, 0.225);
    b.wall('scenery', [s * 10.96, -5 * s], [s * 10.96, 5 * s], 1, 5);
  }
  b.masonry('bond', 0, 5.9, 17.65, 14, 6.65, 10.9);
  b.canopy('ivory', 0, 5.78, 20, 14.8, 11);
  b.masonry('faience', 0, 6.5, 23.32, 8, 5, 0.4);
  b.sign(0, 9, 23.56, 7.6, b.site.place, '#15325d');
  b.sign(0, 5.09, 22.8, 5.35, ['Khavaran Gallery', 'نگارخانه خاوران']);
  b.canopy('sand', 0, 12, 0, 25, 26);
  b.lathe('glass', 0, 0, 12, [[13.4, 0], [13.4, 4.7], [9.5, 7.1], [3, 7.1]], 16);
  b.disc('turquoise', 0, 0, 18.9, 3.4, 3.4, 0.5, 16);
  for (let i = 0; i < 16; i++) {
    const a = i * tau / 16, p = (r, y) => [r * cos(a), y, r * sin(a)];
    b.rod('brass', p(13.45, 12), p(13.45, 16.7), 0.16);
    b.rod('ivory', p(13.45, 16.7), p(9.6, 19.2), 0.16);
  }
  b.wall('scenery', [-9, -11.54], [9, -11.54], 1.4, 8.5);
  for (const s of sides) b.box('goldLight', s * 6, 11.68, 0, 0.36, 0.25, 19);
  // Mobile of folded swallows over the gallery's empty central walk.
  b.rig(0, 11.95, 0, p => {
    for (let i = 0; i < 9; i++) {
      const t = i * tau / 9, x = 3.8 * cos(t), z = 3.8 * sin(t), y = -4 - 2.1 * cos(t);
      p.rod('brass', [x, 0, z], [x, y, z], 0.016, 0.016, 4);
      for (const s of sides) p.quad(i % 2 ? 'brass' : 'ice', [x, y, z + 0.5],
        [x + s * 0.58, y + 0.32, z], [x + s * 1.25, y + 0.52, z - 0.65], [x, y, z - 0.33]);
    }
  }, (g, t) => { g.rotation.y = -0.3 * t; });
}

function stall(b, x, z, j) {
  b.box('walnut', x, 0.15, z, 4.9, 0.87, 1.06);
  b.box('oak', x, 1.02, z, 5, 0.11, 1.11);
  b.wall('faience', [x - 2.3, z + 0.54], [x + 2.3, z + 0.54], 0.3, 0.55, 4.5);
  if (j % 3 === 0) {
    for (let i = -3; i <= 3; i++)
      vase(b, x + i * 0.65, 1.13, z, 0.25, 0.61 + 0.26 * cos(i * 4), colours[i + 3] || 'jade', 8);
  } else if (j % 3 === 1) {
    for (let i = -2; i <= 2; i++) {
      const u = x + i * 0.92;
      b.box('ivory', u, 1.14, z, 0.78, 0.85, 0.09);
      b.wall('scenery', [u - 0.34, z + 0.05], [u + 0.34, z + 0.05], 1.22, 0.65);
    }
  } else {
    for (let i = -2; i <= 2; i++) for (let k = 0; k < 4; k++)
      b.box(colours[(i + 2 + k) % 6], x + i * 0.9, 1.13 + k * 0.11, z, 0.8, 0.105, 0.86);
  }
}

function bazaar(b) {
  b.floor('pavers', 0, -6.5, 48, 22, 0.14, 3);
  b.floor('mosaic', 0, -9, 33, 2.5, 0.177, 2.5);
  b.canopy('walnut', 0, 4.48, -9.5, 36, 11.5);
  b.sign(0, 4.55, -3.4, 7.2);
  b.window(0, 1.3, 17.92, 26, 3.2, 10);
  const signs = [['Pottery', 'سفال'], ['Prints', 'چاپ دستی'], ['Weaving', 'دست‌بافته']];
  for (let i = -2; i <= 2; i++) {
    const x = i * 6.6;
    for (let j = -4; j <= 4; j++) {
      const u = x + j * 0.7, k = j % 2 ? 'ivory' : colours[i + 2];
      b.quad(k, [u - 0.35, 3.9, -3.55], [u + 0.35, 3.9, -3.55],
        [u + 0.35, 4.8, -6.1], [u - 0.35, 4.8, -6.1]);
      b.box(k, u, 3.65, -3.55, 0.7, 0.27, 0.08);
    }
    b.sign(x, 3.15, -4.4, 2.8, signs[(i + 4) % 3], '#6b263a');
    b.box('goldLight', x, 4.33, -8, 3, 0.09, 0.2);
    b.floor('lampPool', x, -7, 8, 8, 0.214);
    for (const s of sides) {
      b.wall('mosaic', [x + s * 1.3 - 1, -14.41], [x + s * 1.3 + 1, -14.41], 0.7, 3, 1, 1.5);
      b.box('teal', x + s * 1.3, 0.64, -14.36, 2.1, 0.08, 0.12);
    }
  }
}

function pitch(b) {
  for (let i = 0; i < 10; i++) b.floor(i % 2 ? 'turf' : 'grass', 0, (i - 4.5) * 4, 21, 4, 0.13, 4);
  b.floor('lines', 0, 0, 19.8, 0.11, 0.156);
  b.ring('lines', 0, 0, 0.159, 3.1, 3.1, 0.1);
  for (const s of sides) {
    b.floor('lines', 9.9 * s, 0, 0.11, 36, 0.156);
    b.floor('lines', 0, s * 18, 19.8, 0.11, 0.156);
    b.floor('lines', 0, s * 12.5, 12, 0.11, 0.156);
    b.disc('lines', 0, 8 * s, 0.15, 0.12, 0.12, 0.018, 8);
    for (const k of sides) {
      b.floor('lines', k * 6, s * 15.25, 0.11, 5.5, 0.156);
      b.box('white', k * 1.8, 0.12, s * 18, 0.12, 2.2, 0.12);
      b.box('white', k * 1.8, 2.27, s * 18.7, 0.1, 0.1, 1.45);
      for (let i = 0; i < 6; i++)
        b.box('spruce', k * 10.5, 0.05, s * (2.2 + i * 3.56), 0.12, i === 4 ? 7.6 : 1.02, 0.12);
      b.box('spruce', k * 10.5, 0.96, s * 11.1, 0.15, 0.15, 17.8);
      b.box('spruce', k * 5.25, 0.96, s * 20, 10.5, 0.15, 0.15);
      b.box('midnight', k * 10.5, 7.25, s * 16.44, 0.35, 0.8, 1.7);
      for (let i = -1; i <= 1; i++) b.box('fluorescent', k * 10.31, 7.35, s * 16.44 + i * 0.53, 0.05, 0.6, 0.43);
      b.floor('lampPool', k * 6, s * 12, 19, 19, 0.2);
    }
    b.box('white', 0, 2.23, s * 18, 3.72, 0.13, 0.13);
    for (let i = -8; i <= 8; i++) {
      b.box('steel', i * 0.225, 0.13, s * 19.45, 0.023, 2.16, 0.023);
      b.box('steel', i * 0.225, 2.28, s * 18.72, 0.023, 0.023, 1.46);
    }
    for (let i = 0; i < 10; i++) {
      b.box('steel', 0, 0.33 + i * 0.22, s * 19.45, 3.6, 0.024, 0.024);
      for (const k of sides) b.box('steel', k * 1.8, 0.33 + i * 0.22, s * 18.73, 0.024, 0.024, 1.46);
    }
    for (const k of sides) b.box('spruce', k * 3.6, 0.08, s * 20, 0.16, 5.75, 0.16);
    b.box('midnight', 0, 3.85, s * 20, 7.65, 1.9, 0.12);
    b.sign(0, 4.8, s * 19.91, 7.4, b.site.place, '#16483b', s > 0 ? PI : 0);
  }
  // The contact normal determines the shot. Preserve the rolling ball across
  // frames without touching player physics or adding an input listener.
  let vx = 0, vz = 0, last = -10, goal = 0, scored = -10;
  b.rig(0, 0.31, 8, p => {
    p.ball('white', 0, 0, 0, 0.175, 0.175, 0.175, 12);
    for (const s of sides) for (let i = 0; i < 3; i++)
      p.ball('midnight', i === 0 ? s * 0.164 : 0, i === 1 ? s * 0.164 : 0,
        i === 2 ? s * 0.164 : 0, 0.049, 0.049, 0.049, 6);
  }, (g, t, u, v, dt) => {
    const p = g.position, dx = p.x - u, dz = p.z - v, d = Math.hypot(dx, dz);
    if (goal && t - scored > 1.8) {
      p.set(0, 0, goal * 8);
      goal = 0;
    } else if (!goal && d < 1 && d > 0.02 && t - last > 0.36) {
      vx = dx * 19 / d;
      vz = dz * 19 / d;
      last = t;
    }
    p.x += vx * dt;
    p.z += vz * dt;
    if (Math.abs(p.x) > 10) { p.x = Math.sign(p.x) * 10; vx *= -0.62; }
    if (!goal && Math.abs(p.z) > 18) {
      if (Math.abs(p.x) < 1.62) {
        scored = t;
        goal = Math.sign(p.z);
        p.z = goal * 18.65;
        vx = vz = 0;
      } else { p.z = Math.sign(p.z) * 18; vz *= -0.64; }
    }
    const drag = Math.exp(-0.49 * dt);
    vx *= drag;
    vz *= drag;
    g.rotation.x += vz * dt / 0.175;
    g.rotation.z -= vx * dt / 0.175;
    p.y = height(...world(b.site, p.x, p.z)) + 0.31;
    if (Math.hypot(vx, vz) < 0.14) vx = vz = 0;
    return !!(vx || vz || goal);
  });
  b.rig(0, 0, 0, p => p.sign(0, 0, 0, 5.8, ['GOAL!', 'گل!'], '#9c2335'), (g, t) => {
    g.visible = !!goal;
    g.position.z = goal * 18;
    g.position.y = height(...world(b.site, 0, g.position.z)) + 3.2 + 0.2 * sin(7 * t);
    g.rotation.y = goal > 0 ? PI : 0;
    return g.visible;
  });
}

// Two beaten-metal masks flank the audience entrance. The expressions are
// drawn on the convex surface rather than printed on a plane.
function mask(b, x, z) {
  const s = Math.sign(x);
  b.disc('midnight', x, z, 0.12, 1.95, 1.95, 0.82, 16);
  b.rod('brass', [x, 0.95, z], [x, 2.7, z], 0.2);
  b.ball(s > 0 ? 'copper' : 'turquoise', x, 3.42, z, 1.66, 2.06, 0.59, 20);
  for (const k of sides) {
    b.ball('midnight', x + k * 0.68, 3.87, z + 0.49, 0.41, 0.17, 0.12, 9);
    b.rod('brass', [x + 0.29 * k, 4.13 + s * 0.15, z + 0.6], [x + k * 1.08, 4.26, z + 0.42], 0.092, 0.035);
  }
  const lip = u => [x + u, 2.47 + s * (u * u - 0.21), z + 0.52 - u * u * 0.09];
  for (let i = -5; i < 5; i++) b.rod('amber', lip(i * 0.15), lip((i + 1) * 0.15), 0.085, 0.085, 5);
  b.floor('lampPool', x, z, 9, 9, 0.19);
}

// A travelling cut-out show. Four limbs pivot on separate brass pins. Its
// curtains stay shut until the visitor comes through the glass vestibule.
function horse(b) {
  let open = 0;
  for (const s of sides) {
    b.rig(s * 11.5, 1, -8.7, p => {
      for (let j = 0; j < 22; j++) {
        const x = -s * j * 0.525, z = (j % 2) * 0.34;
        p.wall(j % 2 ? 'silk' : 'velvet', [x, z], [x - s * 0.525, 0.34 - z], 0, 9.6);
        p.wall('brass', [x, z + 0.01], [x - s * 0.525, 0.35 - z], 0.25, 0.17);
      }
    }, (g, t, x, z, dt) => {
      const target = Math.abs(x) < 13.95 && z < 20.5 && z > -9 ? 1 : 0;
      if (s < 0) open += Math.max(-dt / 2, Math.min(dt / 2, target - open));
      g.scale.x = 1 - open * 0.86;
      return open !== target;
    });
  }
  const move = (g, t, x, y, base) => {
    g.visible = open > 0;
    g.position.x = x + 5.7 * sin(t * 0.67);
    g.position.y = base + y + 0.19 * cos(5 * t);
    return g.visible;
  };
  b.rig(0, 3.34, -11.9, p => {
    p.ball('ivory', 0, 0, 0, 1.96, 0.79, 0.53, 16);
    p.rod('ivory', [1.27, 0.12, 0], [1.78, 1.65, 0], 0.63, 0.39);
    p.rod('brass', [0.85, 0.33, 0], [1.46, 1.9, 0], 0.23, 0.09);
    p.rod('ivory', [1.72, 1.63, 0], [2.83, 1.32, 0], 0.41, 0.22);
    p.rod('ivory', [1.82, 1.78, 0], [1.7, 2.36, 0], 0.19, 0.022);
    p.ball('midnight', 1.95, 1.69, 0.38, 0.09);
    for (let i = 0; i < 6; i++) p.rod('brass', [-1.6, 0.42, 0],
      [-3.23 + i * 0.1, -0.14 - i * 0.22, 0.12], 0.14, 0.03);
    p.box('silk', -0.15, 0.08, 0, 1.7, 0.86, 1.14);
    p.wall('mosaic', [-0.88, 0.58], [0.59, 0.58], 0.13, 0.72, 2);
    for (const s of sides) p.rod('brass', [s * 1.25, 0, 0], [s * 1.25, 8, 0], 0.027);
  }, (g, t, x, z, dt, base) => move(g, t, 0, 0, base));
  for (const s of sides) for (const k of sides) {
    const x = 1.18 * s;
    b.rig(0, 3.34, -11.9 + k * 0.39, p => {
      p.ball('brass', 0, 0, 0, 0.22);
      p.rod('sand', [0, 0, 0], [s * 0.18, -1.14, 0], 0.19, 0.11);
      p.rod('ivory', [s * 0.18, -1.14, 0], [0, -2.03, 0], 0.11, 0.087);
      p.box('midnight', 0.07, -2.15, 0, 0.32, 0.23, 0.26);
    }, (g, t, u, v, dt, base) => {
      g.rotation.z = 0.66 * k * s * sin(t * 5) + s * 0.15;
      return move(g, t, x, 0, base);
    });
  }
}

function pardis(b) {
  b.floor('walk', 5, 35, 107, 32, 0.112, 4.8);
  b.floor('pavers', 0, 1, 29, 42, 0.148, 3);
  b.floor('mosaic', 0, 18, 3.2, 50, 0.17, 3.2);
  b.canopy('midnight', 0, 12, 0, 29, 40);
  b.box('slate', 0, 12.2, -11, 28, 12.1, 16);
  b.canopy('ivory', 0, 24.3, -11, 29, 16.5);
  b.box('slate', 0, 5, 19.8, 28, 8, 0.45);
  b.window(0, 6.7, 20.1, 27.5, 5.9, 14);
  b.canopy('midnight', 3, 5.35, 22.4, 55, 6.6, 0.66);
  b.box('amber', 3, 5.36, 25.75, 55, 0.14, 0.11);
  b.box('midnight', 0, 5.43, 25.9, 14, 3.7, 0.37);
  b.sign(0, 7.28, 26.1, 13.65, b.site.place, '#222338');
  b.sign(0, 4.2, 20.18, 6.4, ['Main Hall', 'سالن اصلی'], '#70203e');
  b.wall('scenery', [-12, -16.9], [12, -16.9], 1, 10.6);
  b.box('walnut', 0, 0, -12.7, 28, 1.05, 8.6);
  b.box('brass', 0, 0.88, -8.35, 28, 0.13, 0.12);
  for (const s of sides) {
    b.box('velvet', s * 12.76, 1, -9, 2.45, 10.6, 2.1);
    b.box('brass', s * 11.62, 1, -7.91, 0.22, 10.7, 0.16);
    b.box('midnight', s * 5, 0, 20, 0.28, 5.2, 0.52);
    for (let i = -2; i < 3; i++) {
      b.box('brass', s * 10 + i * 1.86, 0.15, 20.12, 0.14, 4.85, 0.18);
      b.box('amber', s * 9 + i * 3, 5.27, 23, 1.6, 0.08, 0.35);
    }
    for (let i = -1; i < 6; i++) {
      const z = i * 3.2;
      b.box('walnut', s * 13.69, 0, z, 0.52, 11.9, 2.9);
      b.box('amber', s * 13.39, 2, z, 0.12, 5.5, 0.19);
    }
    b.box('amber', s * 1.95, 0.22, 5.7, 0.045, 0.08, 21);
  }
  b.box('velvet', 0, 10.6, -8.4, 23.3, 1.53, 0.93);
  b.box('brass', 0, 10.5, -7.91, 23.3, 0.2, 0.1);
  for (let i = -4; i <= 4; i++) {
    const x = i * 2.45;
    b.box('midnight', x, 10.9, -6.9, 0.58, 1.18, 0.69);
    b.disc(i % 2 ? 'ice' : 'amber', x, -6.9, 10.8, 0.24, 0.24, 0.18, 8);
    b.floor('lampPool', x, -10.8, 5, 6, 1.11);
    b.box('sand', 0, 11.84, 6 + x, 27.2, 0.2, 0.21);
  }
  // Offset side volumes, vertical brise-soleil and a continuous band of glass.
  for (const [x, z, w, h] of [[-43,20,19,14], [-31,26,11,20], [-19,20,10,14],
    [23,19,17,14], [44,15,10,12], [55,26,11,16], [67,15,11,12]]) {
    b.window(x, 1, z + 0.09, w, h - 1.6, Math.floor(w / 2));
    for (let i = 0; i < w; i += 1.5) {
      const u = x + i - w / 2;
      b.box(i % 3 ? 'stoneRose' : 'copper', u, 0.25, z + 0.62, 0.26, h, 0.9 + 0.67 * cos(i / w * PI));
    }
    b.box('ivory', x, h, z + 0.5, w + 0.3, 0.58, 1.85);
    b.box('amber', x, h - 0.14, z + 1.2, w, 0.13, 0.13);
  }
  horse(b);
}

// Doulab sports hall. The athlete faces the gallery. The two wooden mils
// travel in opposite phases, each above, behind and around its shoulder.
function club(b, x, y, z) {
  b.lathe('oak', x, z, y, [[0.065, 0], [0.048, 0.21], [0.16, 0.69], [0.15, 0.92], [0, 0.96]], 9);
  for (const h of [0.63, 0.8]) b.lathe('walnut', x, z, y + h, [[0.162, 0], [0.16, 0.04]], 9);
}

function face(b, x, y, z) {
  b.ball('skin', x, y, z, 0.138, 0.185, 0.15);
  b.ball('midnight', x, y + 0.096, z - 0.018, 0.15, 0.11, 0.158);
  b.ball('skin', x, y - 0.027, z + 0.149, 0.029, 0.044, 0.03, 6);
  for (const s of sides) b.ball('midnight', x + s * 0.059, y + 0.01, z + 0.135, 0.017, 0.011, 0.01, 6);
  b.ball('walnut', x, y - 0.086, z + 0.135, 0.067, 0.025, 0.012, 7);
}

function gym(b) {
  b.floor('pavers', 0, 1, 16, 17, 0.122, 3.2);
  b.canopy('walnut', 0, 5.78, 0, 16.7, 15.6);
  b.box('turquoise', 0, 4.2, 7.24, 5.4, 1.6, 0.52);
  b.sign(0, 5, 7.55, 5.1);
  arch(b, 'brass', 0, 2.45, 7.6, 2.45, 1.65, 0.16);
  b.window(12, 1.5, 7.59, 6, 3.3, 5);
  b.window(-13, 1.5, 5.08, 8, 3.3, 6);
  b.wall('faience', [-7.6, -7.05], [7.6, -7.05], 0.5, 4.9, 8, 2);
  b.sign(0, 3.95, -6.99, 5.6, b.site.place, '#572036');
  b.disc('mosaic', 0, -1, 0.122, 3.89, 3.89, 0.06, 8);
  b.lathe('walnut', 0, -1, 0.12, [[3.91, 0], [3.91, 0.27], [3.61, 0.27], [3.61, 0]], 8);
  b.ring('brass', 0, -1, 0.398, 3.89, 3.89, 0.1, 8);
  b.ring('amber', 0, -1, 5.65, 3.88, 3.88, 0.16, 8);
  for (let i = 0; i < 8; i++) {
    const t = i * PI / 4;
    b.rod('sand', [3.85 * cos(t), 5.66, 3.85 * sin(t) - 1], [0, 5.69, -1], 0.07);
  }
  for (const s of sides) {
    b.box('walnut', 6.7 * s, 0.17, -1, 1, 0.56, 9.2);
    for (let j = -4; j <= 4; j++) club(b, 6.7 * s, 0.73, -1 + j);
    b.rod('midnight', [0.17 * s, 1.16, -1], [0.24 * s, 0.48, -1], 0.17, 0.11);
    b.rod('skin', [0.24 * s, 0.55, -1], [0.24 * s, 0.23, -1], 0.101, 0.065);
    b.ball('skin', s * 0.24, 0.24, -0.94, 0.086, 0.07, 0.145);
    b.rig(0.25 * s, 1.59, -1, p => {
      p.rod('skin', [0, 0, 0], [0.16 * s, -0.27, 0.06], 0.101, 0.075);
      p.rod('skin', [0.16 * s, -0.27, 0.06], [0.18 * s, -0.09, 0.33], 0.079, 0.061);
      p.ball('skin', 0.18 * s, -0.09, 0.33, 0.084);
      club(p, 0.18 * s, -0.17, 0.33);
    }, (g, t) => {
      g.rotation.x = s * 1.3 * sin(2.6 * t) - 0.26;
      g.rotation.z = -s * (0.32 + s * 0.43 * cos(2.6 * t));
    });
  }
  b.lathe('ivory', 0, -1, 1.02, [[0.235, 0], [0.32, 0.55], [0.11, 0.68]], 10, 0.66);
  b.lathe('silk', 0, -1, 1.03, [[0.25, 0], [0.277, 0.14]], 10, 0.7);
  face(b, 0, 1.81, -1);
}

function puppet(p, fox) {
  const key = fox ? 'orange' : 'midnight';
  p.rod('walnut', [0, -1.65, 0], [0, 0, 0], 0.042);
  p.ball(key, 0, -0.25, 0, 0.42, 0.55, 0.31);
  p.ball(key, 0, 0.26, 0, 0.52, 0.43, 0.34);
  p.rod(fox ? 'ivory' : 'brass', [0, 0.12, 0.18], [0.57, 0.16, 0.37], 0.19, 0.045);
  if (fox) {
    p.ball('midnight', 0.56, 0.16, 0.37, 0.083);
    p.rod('orange', [-0.28, -0.44, 0], [-0.97, -0.06, 0], 0.14, 0.25);
    p.rod('ivory', [-0.97, -0.06, 0], [-1.17, 0.34, 0], 0.25, 0.01);
  } else p.rod('slate', [-0.22, -0.24, 0], [-1.1, 0.33, 0], 0.27, 0.02);
  for (const s of sides) {
    if (fox) p.rod(key, [s * 0.27, 0.5, 0], [s * 0.39, 0.99, 0], 0.19, 0.016);
    p.ball('white', s * 0.16, 0.38, 0.315, 0.094);
    p.ball('midnight', s * 0.16 + 0.03, 0.38, 0.396, 0.048);
  }
}

function olive(b) {
  b.floor('pavers', 0, 2.5, 15.3, 24, 0.14, 3);
  b.floor('mosaic', 0, 5.5, 2.8, 16, 0.175, 2.8);
  b.canopy('spruce', 0, 5, -1, 14.6, 16);
  b.box('spruce', 0, 3.63, 5.77, 8.3, 1.5, 0.51);
  b.sign(0, 4.36, 6.05, 5.6, b.site.place, '#154231', 0, 1.35);
  b.box('spruce', 0, 0.15, -5.8, 11, 1.1, 5.6);
  b.wall('scenery', [-4.6, -7.8], [4.6, -7.8], 1.25, 3.7);
  b.wall('faience', [-5.4, -2.97], [5.4, -2.97], 0.23, 0.96, 7, 1);
  b.sign(0, 0.77, -2.86, 3.7, ['The Fox & the Crow', 'روباه و زاغ'], '#8b3136', 0, 0.85);
  for (const s of sides) {
    b.window(s * 5.5, 1.1, 6.1, 1.9, 2.3, 2);
    b.box('silk', s * 4.82, 1.21, -4.1, 1.3, 3.71, 0.62);
    b.box('amber', s * 3.6, 4.8, -1.2, 0.2, 0.11, 10.1);
    b.rig(s * 1.42, 1.94, -4.72, p => puppet(p, s < 0), (g, t, x, z, dt, base) => {
      g.position.x = s * (1.38 + 0.58 * sin(t * 1.6));
      g.position.y = base + (s > 0 ? 0.57 : 0.16) + (s > 0 ? 0.42 : 0.18) * sin(t * 4 * s);
      g.rotation.z = 0.25 * cos(t * 3.2 + s);
      g.scale.x = -s;
    });
  }
}

function books(b) {
  b.floor('porcelain', 0, 2, 16.4, 18, 0.16, 3);
  b.canopy('walnut', 0, 5, 0, 17, 15);
  b.masonry('bond', 0, 5.2, -0.45, 15.4, 2.26, 12.8);
  b.window(0, 5.5, 6.02, 14.2, 1.42, 10);
  b.box('spruce', 0, 3.2, 6.86, 6, 1.88, 0.42);
  b.sign(0, 4.05, 7.1, 5.85);
  for (const s of sides) {
    // Two upturned page stacks, with a binding above the door.
    for (let i = 0; i < 4; i++) {
      const end = 4.5 - i * 0.38, y = 7.9 + i * 0.17;
      const key = i ? 'ivory' : 'brass';
      beam(b, key, [0, 7 + i * 0.15, 7], [s * end, y + i * 0.26, 7], 1.55, 0.11);
    }
    b.window(s * 5.6, 1, 7.08, 4.1, 3.4, 4);
    b.box('walnut', s * 7.56, 0.12, 0, 0.25, 3.65, 12.9);
    for (let j = 0; j < 5; j++) {
      const y = 0.46 + j * 0.65;
      b.box('oak', s * 7.14, y, 0, 0.85, 0.08, 12.9);
      for (let i = -29; i <= 29; i++)
        b.box(colours[(i + 30 + j * 5) % 6], s * 7.04, y + 0.08, i * 0.215, 0.49,
          0.46 + 0.09 * cos(i * 5 + j), 0.18);
    }
    const x = s * 3.7;
    b.box('walnut', x, 0.2, -0.7, 2.75, 0.71, 4.5);
    b.box('oak', x, 0.91, -0.7, 2.82, 0.1, 4.6);
    for (const v of [-2, 0.6]) {
      b.rod('brass', [x, 1, v], [x, 1.65, v], 0.051);
      b.ball('spruce', x, 1.64, v, 0.34, 0.18, 0.21);
      b.box('goldLight', x, 1.52, v, 0.48, 0.055, 0.35);
      for (const k of sides) b.box('ivory', x + 0.75 * s + k * 0.18, 1.014, v, 0.345, 0.054, 0.55);
    }
    b.box('goldLight', s * 4.4, 4.86, 0, 0.2, 0.1, 11);
  }
  b.wall('scenery', [-4.3, -6.54], [4.3, -6.54], 0.38, 4.3);
}

function garden(b) {
  b.floor('grass', 0, 0, 42, 34, 0.105, 5);
  b.floor('pavers', 0, 0, 34, 4, 0.133, 3.2);
  b.floor('pavers', 0, 0, 5, 38, 0.142, 3.2);
  b.board(-6, 10);
  b.disc('porcelain', 0, 0, 0.15, 4.1, 4.1, 0.02);
  b.ring('turquoise', 0, 0, 0.185, 4.09, 4.09, 0.19);
  b.disc('faience', 0, 0, 0.17, 2.4, 2.4, 0.68, 24);
  // A branch made from strips of folded silver with brass olives.
  for (const s of sides) {
    const point = t => [s * (1.9 * sin(t * 2.4)), 0.82 + 4.2 * t, 0.32 * s * sin(t * 6)];
    for (let i = 0; i < 9; i++) {
      const a = point(i / 9), p = point((i + 1) / 9);
      b.rod('brass', a, p, 0.135 - i * 0.01, 0.125 - i * 0.01);
      const [x, y, z] = p, d = (i % 2 ? -1 : 1) * s;
      for (const k of sides) b.quad(k < 0 ? 'steel' : 'white', p, [x + 0.53 * d, y + 0.28, z + 0.18 * k],
        [x + d, y + 0.67, z], [x + 0.57 * d, y + 0.46, z - 0.23 * k]);
      if (i % 2) b.ball('olive', x + 0.24 * d, y - 0.1, z, 0.18, 0.31, 0.22, 8);
    }
    const x = s * 10;
    b.disc('turquoise', x, -2, 0.152, 4.5, 3.2, 0.021);
    for (const k of sides) for (const p of sides)
      b.rod('silk', [x + 3.25 * k, 0.13, -2 + p * 1.88], [x + 3.04 * k, 3.77, -2], 0.125, 0.082);
    b.rod('brass', [x - 3.53, 3.72, -2], [x + 3.53, 3.72, -2], 0.12);
    for (const k of sides) {
      b.rig(x + k * 1.45, 3.72, -2, p => {
        for (const d of sides) p.rod('midnight', [d * 0.57, 0, 0], [d * 0.57, -2.81, 0], 0.024);
        p.box('brass', 0, -2.92, 0, 1.32, 0.13, 0.54);
        p.box(k > 0 ? 'silk' : 'spruce', 0, -2.79, -0.22, 1.24, 0.45, 0.09);
      }, (g, t, u, v) => {
        const strength = Math.max(0, 1 - Math.hypot(u - g.position.x, v + 2) / 14);
        g.rotation.x = 0.73 * strength * cos(t * 1.83 + k);
        return strength > 0;
      });
    }
    b.flowerBed(x, 6, 3.1, 0.9, s > 0 ? 'rose' : 'honey');
  }
}

// The hall's repeated benches use a folded flower profile and crossed leaves
// rather than thousands of individual sphere meshes.
const bloom = ['rose', 'pink', 'ivory', 'orange', 'lilac', 'honey'];
function bouquet(b, x, y, z, j, count) {
  const key = bloom[j % bloom.length];
  b.lathe(j % 2 ? 'copper' : 'teal', x, z, y, [[0.17, 0], [0.24, 0.43], [0.27, 0.47], [0.24, 0.5]], 7);
  for (let i = 0; i < count; i++) {
    const t = 2.4 * i + j, a = x + 0.23 * sin(t), v = z + 0.23 * cos(t);
    const h = y + 0.83 + 0.25 * sin(i * 5 + j);
    b.quad('spruce', [x - 0.05, y + 0.4, z], [x + 0.05, y + 0.4, z], [a + 0.014, h, v], [a - 0.014, h, v]);
    for (const s of sides) {
      b.quad(i % 2 ? 'leaf' : 'olive', [x, y + 0.44, z], [a, h - 0.13, v + 0.09 * s],
        [a + 0.19 * s, h - 0.11, v - 0.06], [a, h - 0.23, v - 0.07 * s]);
      b.quad(i === 1 ? 'petal' : key, [a - 0.1, h + 0.14, v + s * 0.11], [a - 0.04, h - 0.08, v + s * 0.04],
        [a + 0.04, h - 0.08, v - s * 0.04], [a + 0.1, h + 0.16, v - s * 0.11]);
    }
  }
}

function flowers(b, x, z, j) {
  const s = Math.sign(x);
  b.box('spruce', x, 0.12, z, 4.2, 0.39, 6.9);
  b.box('oak', x, 0.51, z, 4.3, 0.09, 6.91);
  b.box('walnut', x, 0.6, z, 1.6, 0.48, 6.9);
  for (let i = -3; i <= 3; i++) {
    bouquet(b, x - 1.42 * s, 0.6, z + i * 0.92, j + (i % 3 ? 0 : 1), 6);
    bouquet(b, x + 0.12, 1.08, z + i * 0.92, j + 1, 5);
    vase(b, x + 1.5 * s, 0.6, z + i * 0.92, 0.31, 0.78 + 0.24 * sin(i), i % 2 ? 'copper' : 'sand', 7);
  }
}

function market(b) {
  b.floor('pavers', 0, 0, 17.4, 64.5, 0.124, 3.4);
  b.floor('porcelain', 0, 0, 4.6, 64, 0.148, 3);
  b.sign(0, 4.34, 31.52, 7.7);
  b.box('spruce', 0, 3.32, 31.39, 7.9, 2.07, 0.19);
  for (const s of sides) {
    const x = s * 8.35;
    b.quad('clear', [x, 4.25, -31.3], [x, 4.25, 31.3], [0, 6.7, 31.3], [0, 6.7, -31.3], 8, 2);
    b.box('spruce', x, 4.05, 0, 0.22, 0.28, 62.75);
    b.box('steel', x / 2, 5.43, 0, 0.15, 0.13, 62.75);
    for (let j = -4; j <= 4; j++) {
      const z = j * 7.8;
      beam(b, 'spruce', [x, 4.2, z], [0, 6.7, z], 0.22);
      beam(b, 'spruce', [x, 4.2, z], [0, 4.2, z], 0.12);
      for (let i = 0; i < 5; i++) {
        const u = x * i / 5;
        const h = 2.5 * (1 - i / 5);
        b.rod('steel', [u, 4.2, z], [u, 4.2 + h, z], 0.04);
        b.rod('steel', [u, 4.2 + h, z], [u + x / 5, 4.2, z], 0.04);
      }
      if (Math.abs(j) < 4) {
        const u = s * 2.65;
        b.rod('walnut', [u, 4.18, z], [u, 2.54, z], 0.017);
        bouquet(b, u, 2.48, z, j + 4, 5);
        b.box('fluorescent', x * 0.23, 4.02, z, 1.68, 0.08, 0.12);
        b.floor('lampPool', x * 0.23, z, 8, 9, 0.21);
      }
    }
    for (let i = 0; i < 8; i++) {
      const z = i * 7.8 - 27.3;
      const k = i % 2 ? 'mint' : 'spruce';
      b.quad(k, [x, 4.23, z - 3.8], [x, 4.23, z + 3.8], [x * 0.45, 5.61, z + 3.8], [x * 0.45, 5.61, z - 3.8]);
      b.wall(k, [x * 0.45, z - 3.8], [x * 0.45, z + 3.8], 5.33, 0.28);
    }
  }
  b.box('spruce', 0, 6.61, 0, 0.32, 0.16, 63);
  b.sign(-4.65, 2.55, 29.65, 3.55, ['Cut Flowers', 'گل شاخه‌ای'], '#783245');
  b.sign(4.65, 2.55, 29.65, 3.55, ['Pots & Planters', 'گلدان و سفال']);
}

function trades(b) {
  b.floor('pavers', 0, 4, 14.5, 23, 0.13, 3.5);
  b.floor('mosaic', 0, 0, 11.9, 12, 0.164, 3);
  b.canopy('walnut', 0, 4.99, 0, 14.6, 14.6);
  for (const s of sides) {
    b.quad('turquoise', [7.3, 5.19, 7.3 * s], [-7.3, 5.19, 7.3 * s],
      [-2.92, 7.2, 2.92 * s], [2.92, 7.2, 2.92 * s]);
    b.quad('turquoise', [-7.3 * s, 5.19, 7.3], [-7.3 * s, 5.19, -7.3],
      [-2.92 * s, 7.2, -2.92], [-2.92 * s, 7.2, 2.92]);
    b.window(s * 5, 0.94, 6.32, 1.65, 2.38, 2);
    b.disc('walnut', s * 3.6, 0.4, 0.17, 1.2, 1.2, 0.63, 16);
    b.box('walnut', s * 2.17, 0.18, -4.3, 0.22, 4, 0.29);
  }
  b.box('glass', 0, 7.15, 0, 5.84, 0.78, 5.84);
  b.canopy('brass', 0, 7.92, 0, 6.2, 6.2);
  b.box('spruce', 0, 3.3, 6.11, 7.84, 1.74, 0.37);
  b.sign(0, 4.12, 6.33, 6.78, b.site.place, '#214748', 0, 1.53);
  for (const y of [0.47, 3.87]) b.rod('oak', [-2.4, y, -4.3], [2.4, y, -4.3], 0.16);
  for (let i = -18; i <= 18; i++)
    b.rod('ivory', [i / 9.5, 0.58, -4.3], [i / 9.5, 3.82, -4.3], 0.012, 0.012, 4);
  b.wall('faience', [-1.97, -4.22], [1.97, -4.22], 0.6, 1.65, 2, 1);
  b.box('silk', 0, 2.26, -4.16, 4, 0.13, 0.12);
  b.sign(0, 3.22, -4.06, 3, ['Carpet loom', 'دار قالی'], '#792635');
  for (let i = 0; i < 6; i++) {
    const t = i * tau / 6;
    vase(b, -3.6 + 0.68 * cos(t), 0.8, 0.4 + 0.68 * sin(t), 0.26, 0.74 + 0.22 * cos(i), 'copper');
  }
  vase(b, -3.6, 0.8, 0.4, 0.37, 1.34, 'brass');
  b.rig(3.6, 0.8, 0.4, p => {
    p.disc('slate', 0, 0, 0, 1.03, 1.03, 0.19, 16);
    vase(p, 0, 0.19, 0, 0.58, 1.4, 'turquoise', 18);
    for (let i = 0; i < 7; i++) {
      const t = i * tau / 7;
      p.ball('brass', 0.562 * cos(t), 1.02, 0.562 * sin(t), 0.065, 0.091, 0.065, 6);
      p.box('sand', 0.88 * cos(t), 0.19, 0.88 * sin(t), 0.1, 0.017, 0.1);
    }
  }, (g, t) => { g.rotation.y = t * 1.75; });
  b.box('goldLight', 0, 4.92, 0, 7.4, 0.1, 0.31);
}

function pool(b) {
  b.floor('pavers', 0, 0, 14, 14, 0.13, 3);
  b.box('ivory', 0, 0, 0, 12, 0.54, 12);
  b.floor('poolTile', 0, 0, 11.3, 11.3, 0.585, 3);
  b.board(-4.7, 8);
  for (const s of sides) {
    b.floor('mosaic', s * 5.79, 0, 0.42, 12, 0.621, 0.42);
    b.floor('mosaic', 0, s * 5.79, 11.16, 0.42, 0.625, 0.42);
    b.disc('turquoise', s * 2.31, 0, 0.58, 1.23, 1.23, 0.49, 16);
    vase(b, s * 2.31, 1.07, 0, 0.87, 2.78, 'bronze', 20);
    const handle = t => [s * (3.05 + 0.68 * sin(t * PI)), 1.92 + t * 1.38, 0];
    for (let j = 0; j < 11; j++) b.rod('brass', handle(j / 11), handle((j + 1) / 11), 0.091);
    b.rod('bronze', [s * 1.7, 2.23, 0], [s * 0.74, 3.17, 0], 0.27, 0.11);
    b.rod('brass', [s * 0.74, 3.17, 0], [s * 0.57, 3.2, 0], 0.12, 0.14);
    const jet = t => [s * (0.57 - 0.37 * t), 3.2 + 0.15 * t - 2.78 * t * t, 0.6 * t * s];
    for (let j = 0; j < 10; j++) b.rod('spray', jet(j / 10), jet((j + 1) / 10), 0.095, 0.095, 6);
    b.rig(0.2 * s, 0.63, 0.6 * s, p => {
      p.ring('ice', 0, 0, 0, 0.72, 0.72, 0.039, 20);
      p.ring('spray', 0, 0, 0, 0.47, 0.47, 0.067, 16);
    }, (g, t) => {
      const r = 0.8 + 0.33 * sin(4.3 * t + s);
      g.scale.set(r, 1, r);
    });
    for (let i = -2; i <= 2; i++) {
      b.disc('ice', i * 2.1, s * 4.9, 0.58, 0.11, 0.11, 0.05, 8);
      b.floor('lampPool', i * 2.1, s * 4.9, 4, 4, 0.66);
    }
  }
}

function musicians(b) {
  // Two seated players in a rug-lined shell, each with a separate rhythm.
  for (const s of sides) {
    const x = s * 1.8;
    b.box('walnut', x, 0.85, -12.98, 1, 0.43, 0.81);
    b.lathe(s < 0 ? 'velvet' : 'spruce', x, -12.93, 1.21,
      [[0.38, 0], [0.29, 0.56], [0.32, 0.85], [0.13, 0.96]], 10, 0.81);
    face(b, x, 2.31, -12.84);
    for (const k of sides) {
      b.rod('midnight', [x + 0.22 * k, 1.35, -12.84], [x + 0.36 * k, 1.08, -12.38], 0.19, 0.11);
      b.ball('walnut', x + 0.36 * k, 0.95, -12.28, 0.14, 0.1, 0.2, 7);
    }
  }
  // Trapezoidal hammered dulcimer, wire courses fanning out to the bridges.
  const x = -1.8;
  for (const s of sides) {
    b.box('walnut', x + s * 0.46, 0.86, -12.24, 0.1, 0.59, 0.4);
    b.rod('velvet', [x + s * 0.24, 1.97, -12.92], [x + s * 0.48, 1.74, -12.42], 0.122, 0.072);
    b.rig(x + s * 0.48, 1.74, -12.42, p => {
      p.ball('skin', 0, 0, 0.04, 0.095);
      p.rod('brass', [0, 0, 0.04], [-s * 0.21, -0.11, 0.43], 0.025);
      p.ball('sand', -s * 0.21, -0.12, 0.43, 0.05);
    }, (g, t) => { g.rotation.x = -0.18 + s * 0.38 * sin(t * 15); });
    b.rod('spruce', [1.8 + s * 0.24, 1.97, -12.9], [1.41 + s * 0.48, 1.94, -12.51], 0.116, 0.08);
  }
  b.box('oak', x, 1.4, -12.19, 1.48, 0.135, 0.66);
  b.quad('sand', [x - 0.97, 1.55, -11.81], [x + 0.97, 1.55, -11.81],
    [x + 0.66, 1.55, -12.58], [x - 0.66, 1.55, -12.58]);
  for (let i = 0; i < 14; i++)
    b.box('brass', x, 1.56, -11.85 - i * 0.052, 1.88 - i * 0.043, 0.016, 0.012);
  // Upright daf, hide stretched across a deep timber ring.
  b.rig(1.4, 1.96, -12.43, p => {
    p.ball('walnut', 0, 0, 0, 0.56, 0.56, 0.12, 18);
    p.ball('sand', 0, 0, 0.04, 0.523, 0.523, 0.11, 18);
    for (let i = 0; i < 14; i++)
      p.ball('brass', 0.49 * sin(i * tau / 14), 0.49 * cos(i * tau / 14), 0.069, 0.035, 0.035, 0.035, 5);
    p.ball('skin', -0.5, -0.11, 0.043, 0.096);
  }, (g, t) => { g.rotation.y = 0.16 + 0.14 * sin(t * 7.5); });
  b.rig(1.96, 1.94, -12.5, p => {
    p.rod('skin', [0, 0, 0], [-0.29, 0.19, 0.31], 0.074, 0.053);
    p.ball('skin', -0.29, 0.19, 0.31, 0.092, 0.135, 0.063);
  }, (g, t) => { g.rotation.x = 0.65 * sin(t * 7.5); });
}

function band(b) {
  b.floor('pavers', 0, -4, 41, 31, 0.122, 3.4);
  b.box('walnut', 0, 0, -14, 20, 0.82, 10);
  b.floor('mosaic', 0, -12.7, 9.6, 4.8, 0.85, 2.4);
  b.wall('faience', [-9.9, -8.97], [9.9, -8.97], 0.21, 0.56, 17, 0.5);
  b.wall('scenery', [-8, -18.85], [8, -18.85], 0.82, 6.9);
  const arc = (t, z) => [9.46 * sin(t), 1 + (z < -15 ? 6.6 : 8.3) * cos(t), z];
  for (let i = 0; i < 18; i++) {
    const a = PI * (i / 18 - 0.5), d = a + PI / 18;
    b.quad(i % 2 ? 'turquoise' : 'ivory', arc(a, -19), arc(a, -10), arc(d, -10), arc(d, -19));
    b.rod('brass', arc(a, -10), arc(d, -10), 0.11);
    b.rod('walnut', arc(a, -19), arc(a, -10), 0.086);
    const [x, y] = arc(a, -10);
    b.ball(i % 2 ? 'amber' : 'ice', x, y, -9.83, 0.108, 0.108, 0.108, 6);
  }
  b.sign(0, 5.76, -18.7, 8, b.site.place, '#492238');
  for (const s of sides) {
    b.box('midnight', s * 7.26, 0.82, -11.5, 1.39, 2.15, 0.94);
    for (const h of [1.49, 2.46]) b.ball('slate', s * 7.26, h, -11, 0.47, 0.47, 0.11);
    b.floor('lampPool', s * 1.9, -12.1, 7.6, 6.2, 0.91);
    b.box('amber', s * 4.5, 0.85, -9.65, 5.3, 0.085, 0.12);
    for (let j = 0; j < 5; j++) {
      const r = 16 + j * 2.25, y = 0.56 + j * 0.16;
      const p = t => [s * r * sin(t), y, r * cos(t) - 16];
      for (const start of [0.08, 0.59]) for (let i = 0; i < 6; i++) {
        const w = (start < 0.5 ? 0.41 : 0.4) / 6;
        const a = p(start + i * w), d = p(start + (i + 1) * w);
        beam(b, 'oak', a, d, 0.92, 0.15);
        b.wall('bond', [a[0], a[2]], [d[0], d[2]], 0.06, y - 0.11, 0.74, 0.6);
        if (!(i % 2)) b.box('slate', a[0], 0.05, a[2], 0.26, y - 0.11, 0.41);
      }
    }
  }
  musicians(b);
}

const builders = { center, bazaar, pitch, pardis, gym, olive, books, garden, flowers: market, trades, pool, band };

function make(q, local) {
  const b = new Studio(q, local), root = new T.Group();
  root.name = `khavaran:${q.id}`;
  furnish(b);
  builders[q.id](b);
  b.finish(root);
  for (const m of root.children) {
    m.geometry.rotateY(-q.angle);
    if (m.material === mats.bond || m.material === mats.panel) m.castShadow = true;
  }
  for (const tree of root.userData.trees || []) {
    const [u, v] = tree;
    tree[0] = u * q.c - v * q.s;
    tree[1] = v * q.c + u * q.s;
  }
  groundGroup(root, q.x, q.z, [mats.grass, mats.pavers, mats.walk, mats.porcelain, mats.shadow,
    mats.lines, mats.poolTile, mats.lampPool, local.turf, local.mosaic]);
  root.position.set(q.x, 0, q.z);
  // Moving parts keep a rigid local frame rather than having each vertex
  // projected onto the terrain (especially important for rotating props).
  const moving = new T.Group();
  moving.rotation.y = -q.angle;
  for (const { group } of b.rigs) moving.add(group);
  root.add(moving);
  let previous;
  function tick(t, dx, dz) {
    const u = q.c * dx + q.s * dz, v = q.c * dz - q.s * dx;
    const dt = previous === undefined ? 0 : Math.max(0, Math.min(0.08, t - previous));
    previous = t;
    let active = false;
    for (const { group, animate, base } of b.rigs)
      if (animate(group, t, u, v, dt, base) !== false) active = true;
    return active;
  }
  tick(0, 1000, 1000);
  return { root, tick };
}

function remove(scene, root) {
  scene.remove(root);
  root.traverse(m => {
    m.geometry?.dispose();
    if (m.userData.enamel) {
      m.material.map.dispose();
      m.material.dispose();
    }
  });
}

export function build(game) {
  const { scene } = game, models = new Map();
  let local;
  return (x, z, timeMs) => {
    let active = false;
    for (const q of venues) {
      const dx = x - q.x, dz = z - q.z;
      const range = Math.hypot(dx, dz) - q.radius;
      const reach = q.radius > 60 ? 345 : q.id === 'flowers' ? 250 : 175;
      let model = models.get(q);
      if (!model) {
        if (range > reach) continue;
        model = make(q, local ??= materials());
        models.set(q, model);
        scene.add(model.root);
      }
      if (range > reach + 125) {
        remove(scene, model.root);
        models.delete(q);
        continue;
      }
      model.root.visible = range <= reach;
      if (range < 55 && model.tick(timeMs / 1000, dx, dz)) active = true;
    }
    if (local) {
      const sky = scene.userData.sky;
      local.glass.emissiveIntensity = sky === 'night' ? 0.5 : sky === 'sunset' ? 0.17 : 0;
      local.glow.color.setScalar(sky === 'night' ? 1.75 : sky === 'sunset' ? 1.3 : 0.84);
    }
    return active;
  };
}
