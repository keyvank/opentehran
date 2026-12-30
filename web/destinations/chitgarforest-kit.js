import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { groundGroup, height } from '../terrain.js';
import { world } from './chitgarforest-plan.js';

export const wood = 0x915834, bark = 0x503225, oak = 0xc98d55, jade = 0x146653;
export const amber = 0xf3b22d, red = 0xc23a2d, ivory = 0xffefcf, iron = 0x283336, steel = 0xb7c4c6;
export const pair = [-1, 1];
const { cos, sin, hypot } = Math;

const labels = [
  ['بوستان جنگلی چیتگر', 'CHITGAR FOREST PARK'],
  ['باشگاه سوارکاری آریاسب', 'ARIASB RIDING CLUB'],
  ['پیست کوهستان', 'MOUNTAIN BIKE TRAIL'],
  ['کرایه دوچرخه', 'BICYCLE HIRE'],
  ['بوفه چیتگر', 'CHITGAR  ·  TEA & JUICE'],
  ['پیست سرعت', 'SPEED CIRCUIT'],
  ['کاج تهران', 'Pinus eldarica'],
  ['تعمیرات', 'BIKE SERVICE'],
];

function signs() {
  return graphic(1024, 512, c => {
    labels.forEach(([fa, en], i) => {
      c.save();
      c.translate(i % 2 * 512, Math.floor(i / 2) * 128);
      c.fillStyle = ['#13483a','#64332a','#924525','#0e5969','#9d2c25','#12568a','#24513a','#0e5969'][i];
      c.fillRect(0, 0, 512, 128);
      c.lineWidth = 3;
      c.strokeStyle = c.fillStyle = '#ffc453';
      c.strokeRect(6, 6, 500, 116);
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.font = 'bold 30px Inter, sans-serif';
      c.fillText(en, 293, 91, 383);
      c.font = 'bold 48px Vazir, sans-serif';
      c.fillStyle = '#fff6db';
      c.fillText(fa, 293, 40, 389);
      c.lineWidth = 5;
      if (i === 1) {
        c.lineWidth = 12;
        c.beginPath();
        c.arc(54, 60, 26, -0.5, Math.PI + 0.5);
        c.stroke();
        for (const x of [25, 72]) c.fillRect(x, 38, 12, 8);
      } else if (i === 0 || i === 6 || i === 4) {
        for (let j = 0; j < 3; j++) {
          c.beginPath();
          c.moveTo(53, 21 + j * 13);
          c.lineTo(32 - 6 * j, 52 + j * 17);
          c.lineTo(74 + 6 * j, 52 + j * 17);
          c.fill();
        }
        c.fillRect(49, 85, 8, 17);
      } else {
        for (const x of [32, 79]) {
          c.beginPath();
          c.arc(x, 73, 15, 0, tau);
          c.stroke();
        }
        c.beginPath();
        for (const [x,y] of [[79,73],[67,40],[78,40],[67,40],[70,48],[44,50],[32,73],
          [54,73],[70,48],[54,73],[40,42],[34,42],[49,42]]) c.lineTo(x,y);
        c.stroke();
      }
      c.restore();
    });
  });
}

function kilim() {
  return graphic(512, 320, c => {
    c.fillStyle = '#a8332c';
    c.fillRect(0, 0, 512, 320);
    for (const i of [6, 13, 30, 34]) {
      c.lineWidth = i === 13 ? 9 : 2;
      c.strokeStyle = i === 13 ? '#1b464d' : '#f8ca83';
      c.strokeRect(i, i, 512 - 2 * i, 320 - 2 * i);
    }
    for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) {
      c.save();
      c.translate(64 + i * 48, 64 + j * 48);
      c.rotate(Math.PI / 4);
      for (const d of [29, 21, 12, 5]) {
        c.fillStyle = d === 21 ? '#1d5053' : d === 5 ? '#b23125' : (i+j)%2 ? '#f5ddaf' : '#dd913b';
        c.fillRect(-d / 2, -d / 2, d, d);
      }
      c.restore();
    }
    c.fillStyle = '#260d102b';
    for (let y = 0; y < 320; y += 3) c.fillRect(0, y, 512, 1);
  });
}

export function palette() {
  return {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    label: lambert(0xffffff, signs(), { emissive: 0x17130d }),
    rug: lambert(0xffffff, kilim()),
    trail: lambert(0xd1a87c, mats.walk.map),
    sand: lambert(0xebc99a, mats.walk.map),
    duff: lambert(0xd1ad7f, mats.grass.map),
  };
}

// One rigid datum per prop, local vertex colours per batch. Only the ground
// parts (prefixed '_') are split and folded over the terrain triangle edges.
export class Park extends Plaza {
  constructor(g) {
    super({});
    this.site = g;
    this.at();
  }
  at(u = 0, v = 0, angle = 0) {
    const g = this.site;
    this.x = g ? g.c * u - g.s * v : u;
    this.z = g ? g.s * u + g.c * v : v;
    this.base = g ? height(g.x + this.x, g.z + this.z) : 0;
    const a = angle + (g?.angle || 0);
    this.c = cos(a);
    this.s = sin(a);
    this.grade = 0;
    return this;
  }
  // Sample the two wheel contact points, rather than burying one tyre.
  onSlope(lift) {
    const x = this.x + this.site.x, z = this.z + this.site.z;
    const delta = s => height(x + this.c*s, z + this.s*s);
    this.grade = (delta(0.544) - delta(-0.544)) / 1.088;
    this.base += lift;
    return this;
  }
  quad(key, a, b, c, d, ...uv) {
    const ink = typeof key === 'number';
    const drape = !ink && key[0] === '_';
    const point = ([x,y,z]) => [this.x + this.c*x - this.s*z,
      (drape ? 0 : this.base + this.grade*x) + y, this.z + this.s*x + this.c*z];
    super.quad(ink ? 'paint' : key, point(a), point(b), point(c), point(d), ...uv);
    if (ink) {
      const { r, g, b } = tint.setHex(key);
      const t = this.parts.paint.tint ??= [];
      for (let j = 0; j < 4; j++) t.push(r, g, b);
    }
  }
  // The park's trees use the city's instanced near/far branch models.
  tree(x, z, h, kind) {
    const g = this.site;
    (this.trees ??= []).push([x * g.c - z * g.s, z * g.c + x * g.s, h, kind, -0.04]);
    this.floor('_shadow', x, z, h * 0.85, h * 0.85, 0.109);
  }
  span(key, a, b, w, h = w) {
    beam(this, key, a, b, w, h);
  }
  oval(key, x, y, z, w, h = w, d = w, n = 7) {
    this.lathe(key, x, z, y, [[0,-h],[w*0.8,-h*0.61],[w,0],[w*0.8,h*0.61],[0,h]], n, d / w);
  }
  // Painted planks, readable from both approaches.
  sign(i, y, z, w) {
    const h = w / 4, u = (i % 2) / 2, v = 0.75 - Math.floor(i / 2) / 4;
    this.box(bark, 0, y - h * 0.53, z, w + 0.065, h * 1.06, 0.095);
    for (const side of pair) {
      const a = w * 0.5 * side, r = z + 0.054 * side;
      this.wall('label', [-a, r], [a, r], y - h * 0.5, h);
      this.parts.label.uv.splice(-8, 8, u, v, u+0.5, v, u+0.5, v+0.25, u, v+0.25);
    }
  }
  finish(parent, paints) {
    if (this.trees) parent.userData.trees = this.trees;
    const ground = new T.Group();
    let paint;
    for (const [id, { pos, idx, uv, tint }] of Object.entries(this.parts)) {
      const draped = id[0] === '_', k = draped ? id.slice(1) : id;
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) geo.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      geo.setIndex(idx);
      if (!draped) geo.computeVertexNormals();
      const m = mesh(draped ? ground : parent, geo, paints[k] || mats[k]);
      if (k === 'paint') {
        m.castShadow = true;
        paint = m;
      }
    }
    if (ground.children.length) {
      groundGroup(ground, this.site.x, this.site.z, ground.children.map(m => m.material));
      parent.add(ground);
    }
    return paint;
  }
}
const tint = new T.Color();

export function light(b, x, z, h = 3.9) {
  b.at(x,z);
  b.lathe(jade, 0, 0, -0.08, [[0.18,0],[0.15,0.54],[0.07,0.64],[0.06,h],[0.25,h+0.12]], 8);
  b.oval('light', 0, h + 0.22, 0, 0.235, 0.25);
  b.lathe(jade, 0, 0, h+0.39, [[0.32,0],[0.08,0.11],[0,0.22]], 9);
  b.floor('_lampPool', 0, 0, 10, 10, 0.139);
}

export function seat(b, x, z, angle = 0) {
  b.at(x,z,angle);
  for (const p of pair) {
    b.box(jade, p * 0.86, -0.17, 0, 0.115, 0.63, 0.35);
    b.box(jade, p * 0.86, 0.21, -0.23, 0.09, 0.79, 0.08);
  }
  for (let i = 0; i < 4; i++) b.box(wood, 0, 0.44, -0.18 + i * 0.12, 2.16, 0.06, 0.107);
  for (const y of [0.65, 0.84]) b.box(oak, 0, y, -0.185, 2.16, 0.15, 0.06);
  b.floor('_shadow', 0, 0, 3.3, 1.8, 0.12);
}

// A mitred strip. Shared cross-sections also align the course paint.
export function ribbon(b, key, path, width, y, shift = 0) {
  const normal = ([x,z], [a,t]) => {
    const d = hypot(a-x,t-z);
    return [(z-t)/d, (a-x)/d];
  };
  const closed = path[0] === path.at(-1), n = path.length - 1;
  let last;
  for (let i = 0; i <= n; i++) {
    const p = path[i];
    const [u,v] = normal(path[i-1] || (closed ? path[n-1] : p), i || closed ? p : path[1]);
    const [a,c] = normal(i < n || closed ? p : path[n-1], path[i+1] || (closed ? path[1] : p));
    const point = s => {
      const k = (shift + s * width / 2) / Math.max(0.7, 1 + u*a + v*c);
      return [p[0] + k*(u+a), y, p[1] + k*(v+c)];
    };
    const next = [point(-1), point(1)];
    if (last) b.quad(key, last[1], next[1], next[0], last[0],
      hypot(p[0]-path[i-1][0],p[1]-path[i-1][1]) / 4, width / 4);
    last = next;
  }
}

// Pose a moving model facing local +X with both wheels/feet on the slope.
export function orient(model, g, x, z, a, y, bank = 0) {
  const [u,v] = world(g,x,z), dir = a + g.angle, dx = cos(dir)*0.55, dz = sin(dir)*0.55;
  const rise = height(u+dx,v+dz) - height(u-dx,v-dz);
  model.position.set(u-g.x, height(u,v)+y, v-g.z);
  model.rotation.set(bank, -dir, Math.atan(rise / 1.1), 'YZX');
}
