import * as T from '../vendor/three.module.min.js';
import { mats, graphic, lambert, mesh } from '../scenery.js';
import { Plaza } from '../plaza.js';
import { beam } from '../architecture.js';
import { groundGroup, height } from '../terrain.js';
import {
  garden, mosque, lane, market, gates, libraries, world,
  pools, rills, crossings, beds, seats, lamps, trees, stalls, boards,
} from './vanak-plan.js';

const { sin, cos, PI } = Math, sides = [-1, 1];
const ink = 0x203439, wood = 0x613326, cedar = 0x985434, brass = 0xe7ac54;
const lime = 0xf6e6c6, clay = 0xb45939, sand = 0xd79c6d, glaze = 0x077979;
const blue = 0x173b79, jade = 0x34cebf, red = 0xaf2738, green = 0x326338;
const petals = [0xed214d, 0xffb3bc, 0xffcb37, 0xf04e2a, 0xfff2d9, 0xd82e73];
const paints = new Map();
const zero = [0, 0, 0];

// Each sector has one draw for all untextured finishes and one sign sheet.
// Only the terrain-fitting surfaces are split on the 32 m terrain mesh.
class Court extends Plaza {
  constructor(origin, compact) {
    super({});
    this.origin = origin;
    this.compact = compact;
    this.labels = [];
    this.frame(origin);
  }
  frame(site, level = false) {
    this.site = site;
    this.dx = site[0] - this.origin[0];
    this.dz = site[1] - this.origin[1];
    this.c = cos(site[2]);
    this.s = sin(site[2]);
    this.level = level ? height(...site) : null;
  }
  point([u, y, v]) {
    const x = this.dx + this.c * u - this.s * v;
    const z = this.dz + this.s * u + this.c * v;
    // Keep eaves horizontal, taper the correction to zero at the threshold.
    if (this.level !== null && y > 0.3)
      y += Math.min(1, (y - 0.3) / 2.5) * (this.level - height(x + this.origin[0], z + this.origin[1]));
    return [x, y, z];
  }
  quad(key, a, b, c, d, u, v, t) {
    const painted = typeof key === 'number';
    super.quad(painted ? 'paint' : key, this.point(a), this.point(b), this.point(c), this.point(d), u, v, t);
    if (painted) {
      if (!paints.has(key)) paints.set(key, new T.Color(key));
      const { r, g, b } = paints.get(key);
      (this.parts.paint.tint ??= []).push(r,g,b, r,g,b, r,g,b, r,g,b);
    }
  }
  tree(u, v, h, kind) {
    const [x, , z] = this.point([u, 0, v]);
    (this.trees ??= []).push([x, z, h, kind, 0.065]);
    this.floor('shadow', u, v, h * 0.91, h * 0.91, 0.186);
  }
  box(key, x, y, z, w, h, d) {
    if (key !== 'bond' && key !== 'faience') return super.box(key, x, y, z, w, h, d);
    const rep = key === 'bond' ? 1.65 : 1.32;
    this.floor(key, x, z, w, d, y + h, rep);
    for (const s of sides) {
      this.wall(key, [x - w / 2, z + s * d / 2], [x + w / 2, z + s * d / 2], y, h, w / rep, h / rep);
      this.wall(key, [x + s * w / 2, z - d / 2], [x + s * w / 2, z + d / 2], y, h, d / rep, h / rep);
    }
  }
  sign(x, y, z, w, fa, en, angle = 0, bg = '#114752') {
    const p = (u, v) => [x + u * cos(angle), y + v, z + u * sin(angle)];
    const a = w / 2, b = w * 0.142;
    this.quad('labels', p(-a,-b), p(a,-b), p(a,b), p(-a,b));
    this.labels.push([fa, en, bg]);
  }
  finish(parent, palette) {
    const [x, z] = this.origin;
    parent.position.set(x, 0, z);
    parent.userData.trees = this.trees;
    const signs = this.labels.length && signSheet(this.labels, this.parts.labels.uv);
    for (const [k, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      g.setIndex(idx);
      const m = mesh(parent, g, k === 'labels' ? signs : palette[k] || mats[k]);
      m.name = 'Vanak · ' + k;
      m.castShadow = k === 'paint' || k === 'bond';
    }
    groundGroup(parent, x, z, [mats.walk, mats.pavers, mats.porcelain, mats.lampPool,
      mats.shadow, palette.water, palette.rug]);
  }
}

function signSheet(labels, uv) {
  const cols = Math.min(3, labels.length), rows = Math.ceil(labels.length / cols);
  const map = graphic(cols * 512, rows * 144, c => {
    labels.forEach(([fa, en, bg], i) => {
      const x = i % cols, y = Math.floor(i / cols);
      c.save();
      c.translate(x * 512, y * 144);
      c.fillStyle = bg;
      c.fillRect(0, 0, 512, 144);
      c.strokeStyle = '#e9c281';
      c.lineWidth = 3;
      c.strokeRect(7, 7, 498, 130);
      for (const a of [23, 489]) {
        c.save();
        c.translate(a, 72);
        c.rotate(PI / 4);
        c.fillStyle = '#ffdb91';
        c.fillRect(-7, -7, 14, 14);
        c.restore();
      }
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.fillStyle = '#fff7de';
      c.font = 'bold 57px Vazir';
      c.direction = 'rtl';
      c.fillText(fa, 256, 47, 430);
      c.font = 'bold 32px Inter';
      c.fillStyle = '#ffe3a1';
      c.direction = 'ltr';
      c.fillText(en, 256, 106, 430);
      c.restore();
      for (let j = 0; j < 4; j++) {
        uv[i * 8 + j * 2] = (x + (j === 1 || j === 2 ? 0.995 : 0.005)) / cols;
        uv[i * 8 + j * 2 + 1] = (rows - 1 - y + (j >= 2 ? 0.985 : 0.015)) / rows;
      }
    });
  });
  return new T.MeshBasicMaterial({ map });
}

function palette() {
  const water = mats.poolTile.clone();
  water.map = mats.poolTile.map.clone();
  const light = lambert(0xffdf8a, null, { emissive: 0xffb451 });
  const glass = lambert(0x20b2a1, null, { emissive: 0x37ffe2 });
  const rug = lambert(0xffffff, graphic(256, 256, c => {
    c.fillStyle = '#9a2539';
    c.fillRect(0, 0, 256, 256);
    for (const i of [5, 14, 22]) {
      c.strokeStyle = i === 14 ? '#182e50' : '#f1bb6b';
      c.lineWidth = i === 14 ? 10 : 3;
      c.strokeRect(i, i, 256 - 2 * i, 256 - 2 * i);
    }
    c.translate(128, 128);
    for (let i = 0; i < 16; i++) {
      c.rotate(PI / 8);
      for (const [r, w, color] of [[74, 16, '#ebbd7a'], [57, 22, '#173753'], [45, 10, '#44a29b']]) {
        c.fillStyle = color;
        c.beginPath();
        c.moveTo(0, r + w);
        c.lineTo(w * 0.75, r);
        c.lineTo(0, 0);
        c.lineTo(-w * 0.75, r);
        c.fill();
      }
    }
  }));
  return { water, light, glass, rug, paint: lambert(0xffffff, null, { vertexColors: true }) };
}

// A through-arch. Both spandrels and the curved soffit meet the same spring
// line. The narrow, alternating voussoirs follow the points of the two arcs.
function vault(b, x, z, radius, spring, rise, top, depth, tile = 'faience') {
  const at = (u, band, side) => [x + u * (radius + band),
    spring + (rise + band) * Math.sqrt(Math.max(0, 1 - 0.58 * Math.abs(u) - 0.42 * u * u)),
    z + side * (depth / 2 + (band ? 0.024 : 0))];
  const n = radius > 2.6 ? 20 : 12;
  for (let i = 0; i < n; i++) {
    const t = -cos(PI * i / n), u = -cos(PI * (i + 1) / n);
    b.quad(sand, at(t,0,-1), at(t,0,1), at(u,0,1), at(u,0,-1));
    for (const s of sides) {
      const a = at(t, 0, s), d = at(u, 0, s);
      b.quad('bond', a, d, [d[0],top,d[2]], [a[0],top,a[2]], (u - t) * radius / 1.6, (top - a[1]) / 1.6);
      b.quad(i % 3 ? tile : lime, a, d, at(u,0.22,s), at(t,0.22,s), 0.46, 0.33);
      b.quad(brass, at(t,0.22,s), at(u,0.22,s), at(u,0.26,s), at(t,0.26,s));
    }
  }
  for (const s of sides) b.box(tile, x + s * (radius + 0.1), 0.12, z, 0.2, spring - 0.12, depth + 0.08);
}

function pendant(b, x, y, z, drop = 0.8, size = 0.36) {
  b.rod(ink, [x,y,z], [x,y-drop,z], 0.024, 0.024, 5);
  b.lathe(brass, x, z, y - drop, [[0.04,0.1], [size * 1.2,-0.09], [size,-0.14]], 8);
  b.lathe('glass', x, z, y - drop, [[size,-0.14], [size * 0.77,-size * 1.8], [0,-size * 2.3]], 8);
  b.lathe(brass, x, z, y - drop, [[size * 0.87,-size * 1.75], [0.07,-size * 2.3], [0,-size * 2.7]], 8);
  for (let i = 0; i < 8; i++) {
    const u = cos(i * PI / 4) * size, v = sin(i * PI / 4) * size;
    b.rod(ink, [x+u,y-drop-0.1,z+v], [x+u*0.78,y-drop-size*1.8,z+v*0.78], 0.018, 0.018, 4);
  }
  b.floor('lampPool', x, z, 8, 8, 0.222);
}

function lamp(b, x, z) {
  b.lathe(ink, x, z, 0, [[0.21,0], [0.17,0.48], [0.09,0.61], [0.055,3.01], [0.25,3.19]], 7);
  b.lathe('light', x, z, 3.19, [[0.18,0], [0.25,0.45]], 7);
  b.lathe(ink, x, z, 3.64, [[0.35,0], [0.07,0.18], [0,0.36]], 7);
  b.floor('lampPool', x, z, 10, 10, 0.214);
}

function gate(b, frame, i) {
  b.frame(frame, true);
  const middle = !i;
  const text = [
    ['طاق میانی', 'Central Arch'], ['باغ ایرانی', 'Bagh Irani · Persian Garden'],
    ['ورودی شرقی', 'East Gate · Saberi'], ['ورودی غربی', 'West Gate'],
  ][i];
  vault(b, 0, 0, 3.27, 3.38, 2.95, 8.15, 1.92);
  for (const s of sides) {
    vault(b, s * 6.1, 0, 1.63, 2.85, 1.61, 5.18, 1.48);
    b.box('bond', s * 3.87, -0.08, 0, 1.2, 8.23, 2.18);
    b.box('bond', s * 8.36, -0.08, 0, 1.26, 5.28, 2.06);
    for (const [u, top] of [[3.87,8.15], [8.36,5.2]]) {
      b.box(lime, s * u, 0.1, 0, 1.27, 0.48, 2.27);
      b.box('faience', s * u, top - 0.6, 0, 1.28, 0.36, 2.23);
      b.box(wood, s * u, top, 0, 1.46, 0.19, 2.49);
      b.lathe(brass, s * u, 0, top + 0.19, [[0.21,0], [0.07,0.18], [0.12,0.39], [0,0.61]], 8);
    }
    b.box(wood, s * 6.1, 5.18, 0, 3.55, 0.19, 1.95);
    if (!middle) {
      b.box('bond', s * 12.5, 0, 0, 7, 1.12, 0.52);
      b.box('bond', s * 12.5, 3.54, 0, 7, 0.37, 0.49);
      for (let j = 0; j < 7; j++) {
        const x = s * (9 + j);
        for (const k of sides) {
          beam(b, clay, [x,2.38,0], [x+s,2.38+k*1.25,0], 0.13, 0.15);
          beam(b, clay, [x,2.38+k*1.25,0], [x+s,2.38,0], 0.13, 0.15);
        }
      }
      b.box(wood, s * 12.5, 3.91, 0, 7, 0.12, 0.65);
    }
    b.sign(0, 7.26, s * 0.995, 4.65, ...text, s > 0 ? 0 : PI);
    if (i === 1) b.sign(6.1, 4.85, s * 0.78, 2.34, 'مهندس علی‌محمد مختاری', 'A. M. Mokhtari', s > 0 ? 0 : PI);
  }
  b.box(wood, 0, 8.15, 0, 7.7, 0.22, 2.43);
  b.box(lime, 0, 8.37, 0, 7.8, 0.12, 2.46);
  pendant(b, 0, 6.32, 0, 0.72, 0.53);
}

function grounds(b) {
  b.frame(garden);
  b.floor('pavers', 0, 54, 23, 112, 0.088, 3.2);
  b.floor('pavers', 29, 62, 244, 12, 0.093, 3.2);
  b.floor('walk', 0, 24, 21, 21, 0.11, 3);
  b.floor('walk', 0, 62, 19, 18, 0.111, 3);
  b.floor('walk', 116, 113, 9.2, 114, 0.109, 3);
  b.floor('pavers', 113, 91, 26, 22, 0.114, 2.4);
  for (const [i, v] of [10, 40, 100].entries())
    b.floor('walk', 22, v, 192, 4, 0.1 + i * 0.002, 3);
  for (const u of [-61, -41, -21, 21, 41, 61, 89])
    b.floor('pavers', u, 55, 3.8, 94, 0.11, 2.8);
  b.floor('pavers', 41, 108, 4, 16, 0.11, 3);
  b.floor('pavers', 78, 115, 78, 4, 0.112, 3);
  b.floor('pavers', 78, 91, 75, 4, 0.119, 3);
  // Link the west gate to the end of Hoseiniyeh; use the existing street
  // rather than extending the path into the road packet.
  b.frame(zero);
  b.road(world(garden,-91,62), [-1008,-8006], 4.4, 0.107, 'walk');
  b.frame(garden);
  for (const t of trees) b.tree(...t);
  for (const [x, z] of lamps) lamp(b, x, z);
  for (const seat of seats) b.bench(...seat);
  for (const [x, z, fa, en, angle = 0] of boards) {
    for (const side of sides) b.box(wood, x + side * 1.16, 0, z, 0.14, 2.08, 0.14);
    b.box(brass, x, 1.16, z, 2.74, 0.81, 0.16);
    b.sign(x, 1.57, z + cos(angle) * 0.1, 2.62, fa, en, angle);
  }
}

// Two layers of folded petals above the border, with a different rhythm
// and palette on each parterre. A few deep pink sprays climb the pergola.
function bloom(b, x, y, z, r, color) {
  for (const s of sides) {
    const w = r * s;
    b.quad(color, [x-r,y+r,z-w], [x-r*0.3,y-r,z-w*0.3], [x+r*0.3,y-r,z+w*0.3], [x+r,y+r,z+w]);
  }
  b.quad(color, [x-r,y,z], [x,y+r*0.66,z+r], [x+r,y,z], [x,y+r*0.75,z-r]);
}
function flowers(b) {
  b.frame(garden);
  for (const [i, [x, z, w, d]] of beds.entries()) {
    b.box(sand, x, 0.015, z, w, 0.25, d);
    b.box(green, x, 0.24, z, w - 0.18, 0.23, d - 0.18);
    const n = b.compact ? Math.min(72, Math.ceil(w * d * 1.65)) : Math.min(115, Math.ceil(w * d * 2.4));
    for (let j = 0; j < n; j++) {
      const u = x + (w - 0.45) * ((j * 0.618034) % 1 - 0.5);
      const v = z + (d - 0.45) * (j / n - 0.5);
      const y = 0.71 + 0.11 * sin(17 * i + j);
      b.quad(j % 3 ? 0x539642 : 0x8db440, [u-0.18,y,v-0.17], [u,0.44,v-0.11],
        [u+0.2,y+0.05,v+0.18], [u,0.44,v+0.12]);
      bloom(b, u, y, v, j % 3 ? 0.126 : 0.15, petals[(i + (j % 7 ? 0 : 1)) % petals.length]);
    }
  }
  for (const v of [74,79.5,85,90.5,96]) {
    for (const x of [38.95, 43.05]) {
      b.box(wood, x, 0, v, 0.24, 2.7, 0.24);
      b.box('bond', x, 0, v, 0.35, 0.72, 0.35);
      b.box(brass, x, 2.49, v, 0.32, 0.13, 0.32);
    }
    const p = i => [41 - 2.05 * cos(i * PI / 12), 2.7 + 1.53 * sin(i * PI / 12), v];
    for (let i = 0; i < 12; i++) {
      b.rod(wood, p(i), p(i+1), 0.13, 0.13, 5);
      const [x,y] = p(i+0.5);
      b.rod(green, p(i), p(i+1), 0.19 + 0.09 * sin(i), 0.18, 5);
      for (let j = 0; j < 4; j++)
        bloom(b, x + 0.16 * sin(j+v), y + 0.14 * cos(i+j), v + 0.22 * sin(3*i+j), 0.115, petals[j % 2]);
    }
    pendant(b, 41, 4.21, v, 0.4, 0.25);
  }
  for (let i = 0; i <= 8; i++) {
    const x = 41 - 2.05 * cos(i * PI / 8), y = 2.8 + 1.53 * sin(i * PI / 8);
    b.box(wood, x, y, 85, 0.12, 0.1, 23);
  }
  b.sign(41, 3.65, 96.29, 2.74, 'گلستان', 'Rose Walk');
}

function canals(b, parent) {
  b.frame(garden);
  const jets = [];
  function spout(x, z, dx, dz, lift, y = 0.285) {
    const p = t => [x + t * dx, y + 4 * lift * t * (1-t) - t * (y - 0.26), z + t * dz];
    const n = lift > 1 ? 9 : 6;
    for (let i = 0; i < n; i++)
      b.rod('spray', p(i/n), p((i+1)/n), 0.029, 0.035, 4);
    const [a,v,c] = b.point(p(0)), [d,w,e] = b.point(p(1));
    const h0 = height(a + b.origin[0], c + b.origin[1]) + v;
    jets.push([a, h0, c, d - a, height(d + b.origin[0], e + b.origin[1]) + w - h0, e - c, lift]);
  }
  for (const [x,z,w,d] of [...pools, ...rills]) {
    const wide = w > 4 && d > 4;
    const edge = wide ? 0.38 : 0.18;
    b.floor('water', x, z, w, d, 0.262, 2.7);
    for (const s of sides) {
      b.box(lime, x + s * (w - edge) / 2, 0.08, z, edge, 0.27, d);
      b.box(lime, x, 0.08, z + s * (d - edge) / 2, w - 2 * edge, 0.27, edge);
      if (wide) {
        b.box('faience', x + s * (w / 2 + 0.08), 0.08, z, 0.16, 0.23, d);
        b.box('faience', x, 0.08, z + s * (d / 2 + 0.08), w, 0.23, 0.16);
      }
    }
    if (!wide) {
      const n = Math.ceil(Math.max(w, d) / 6);
      for (let j = 0; j < n; j++) {
        const t = (j + 0.5) / n - 0.5;
        const u = w > d ? x + w * t : x, v = w > d ? z : z + d * t;
        b.box('glass', u, 0.25, v, 0.17, 0.07, 0.17);
        spout(u,v,0.17,0.06,0.52 + 0.13 * cos(x + z));
      }
      continue;
    }
    b.lathe(lime, x, z, 0.25, [[0.88,0], [0.83,0.18], [0.37,0.29], [0.22,0.7],
      [0.98,1.05], [1,1.18], [0.01,1.18]], 16, 1, 0.14);
    b.lathe(glaze, x, z, 1.43, [[0.23,0], [0.18,0.37], [0.3,0.44], [0.01,0.55]], 12);
    for (let i = 0; i < 8; i++) {
      const a = i * PI / 4, u = cos(a), v = sin(a);
      const r = (w / 2 - 1.06);
      spout(x+u*r, z+v*(d/2-1.06), -u*r*0.61, -v*(d/2-1.06)*0.61, 0.78 + w * 0.048);
      spout(x+u*0.72, z+v*0.72, u*0.89, v*0.89, 0.33, 1.44);
      b.lathe('glass', x+u*r, z+v*(d/2-1.06), 0.25, [[0.14,0], [0.11,0.08], [0,0.12]], 6);
    }
    spout(x,z,0.16,0,1.12,1.94);
  }
  for (const [x,z,w,d] of crossings) b.floor('porcelain', x, z, w, d, 0.192, 2.2);

  // Static transparent water filaments carry a single moving cloud of
  // highlights. The points are already in grounded, sector-relative space.
  const geom = new T.BufferGeometry();
  const pos = new T.BufferAttribute(new Float32Array(jets.length * 5 * 3), 3);
  geom.setAttribute('position', pos.setUsage(T.DynamicDrawUsage));
  const glints = new T.Points(geom, new T.PointsMaterial({ size: 0.079, color: 0xdcffff }));
  parent.add(glints);
  const update = ms => {
    let i = 0;
    for (const [x,y,z,dx,dy,dz,h] of jets) {
      for (let j = 0; j < 5; j++) {
        const t = (ms * 0.00094 / Math.sqrt(h) + j / 5 + x * 0.63 + 200) % 1;
        pos.setXYZ(i++, x + dx*t + 0.04*sin(61*t), y + dy*t + 4*h*t*(1-t), z + dz*t + 0.04*cos(71*t));
      }
    }
    pos.needsUpdate = true;
  };
  update(0);
  geom.computeBoundingSphere();
  geom.boundingSphere.radius += 3;
  return update;
}

// Timber orosi: coloured diamond panes, radial fanlight and deep sill.
function sash(b, x, y, z, w, h) {
  const r = w / 2, t = y + h;
  b.box(wood, x, y, z, w + 0.21, h, 0.22);
  b.box(ink, x, y + 0.05, z + 0.12, w, h - 0.06, 0.032);
  for (let i = 0; i < 4; i++) {
    const u = x + w * (i - 1.5) / 4;
    for (let j = 0; j < 3; j++) {
      const v = y + h * (j + 0.5) / 3;
      b.quad(['glass', blue, red, 'light'][(i + j) % 4],
        [u-w*0.115,v,z+0.15], [u,v-h*0.15,z+0.15], [u+w*0.115,v,z+0.15], [u,v+h*0.15,z+0.15]);
    }
    b.box(cedar, u - w / 8, y, z + 0.16, 0.06, h, 0.07);
  }
  const p = (i, a) => [x - a * cos(i * PI / 12), t + 0.72 * a * sin(i * PI / 12), z + 0.15];
  for (let i = 0; i < 12; i++) {
    b.quad([glaze,'light',red,blue][i%4], p(i,0), p(i,r), p(i+1,r), p(i+1,0));
    beam(b, wood, p(i,r), p(i+1,r), 0.087, 0.084);
  }
  b.box(wood, x, y - 0.09, z + 0.08, w + 0.38, 0.15, 0.38);
}

function hipped(b, y, w, d, h) {
  const a = w / 2, r = d / 2, k = Math.max(0.1, a - r);
  for (const s of sides) {
    b.quad(0x356566, [-a,y,s*r], [a,y,s*r], [k,y+h,0], [-k,y+h,0]);
    b.quad(0x264f52, [s*a,y,-r], [s*a,y,r], [s*k,y+h,0], [s*k,y+h,0]);
    for (const t of sides) b.rod(brass, [s*a,y,t*r], [s*k,y+h,0], 0.091);
    for (let j = 1; j < 18; j++) {
      const u = j / 9 - 1;
      beam(b, 0x204646, [u*a,y,s*r], [u*k,y+h,0], 0.048, 0.063);
    }
  }
  b.box(wood, 0, y - 0.14, 0, w, 0.14, d);
  b.box(brass, 0, y + h - 0.05, 0, k * 2, 0.12, 0.14);
}

function readingHall(b, site, bays) {
  b.frame(site, true);
  const half = bays * 2.5;
  b.floor('porcelain', 0, 0.7, half * 2 + 2.8, 15.9, 0.156, 2.25);
  b.floor('rug', 0, -0.5, 3.4, 7.6, 0.173, 3.6);
  b.box('bond', 0, -0.12, -6, half * 2, 5.85, 0.5);
  b.box(wood, 0, 5.54, 0, half * 2 + 0.6, 0.26, 13);
  b.floor(sand, 0, 0, half * 2, 13, 5.534);
  for (const s of sides) {
    b.box('bond', s * half, -0.12, -1.05, 0.5, 5.84, 10.1);
    b.box('bond', s * (half + 1.85) / 2, 0, 3.75, half - 1.85, 5.66, 0.5);
    for (let i = 0; i < (bays - 1) / 2; i++) {
      const x = s * (4 + 5 * i);
      sash(b, x, 0.84, 4.02, 2.47, 2.43);
      // Freestanding library tables, opened books and paired reading lights.
      b.box(wood, x, 0.88, -1, 2.55, 0.11, 1.52);
      for (const m of sides) {
        b.box(cedar, x, 0.13, -1 + m * 1.21, 2.26, 0.45, 0.42);
        b.box(wood, x + m * 1.1, 0.14, -1, 0.13, 0.76, 1.25);
        b.box(m < 0 ? blue : red, x + m * 0.7, 0.99, -0.59, 0.51, 0.065, 0.36);
        b.box(lime, x + m * 0.7, 1.055, -0.59, 0.46, 0.015, 0.32);
      }
      b.lathe(brass, x, -1.18, 0.99, [[0.16,0],[0.034,0.07],[0.03,0.52]], 6);
      b.lathe('glass', x, -1.18, 1.46, [[0.26,0],[0.21,0.18],[0,0.22]], 8);
      b.floor('lampPool', x, -1, 6, 6, 0.209);
    }
    b.box(wood, s * 1.95, 0.12, 3.75, 0.18, 4.21, 0.65);
  }
  for (let i = 0; i <= bays; i++) {
    const x = i * 5 - half;
    b.lathe(lime, x, 6, 0.09, [[0.4,0],[0.4,0.38],[0.28,0.54],[0.2,3.2],
      [0.25,3.31],[0.41,3.47],[0.46,3.67]], 10, 1, 0.12);
    b.box('faience', x, 3.71, 6, 0.84, 1.78, 0.81);
    if (i === bays) continue;
    const u = x + 2.5;
    vault(b, u, 6, 2.1, 3.46, 1.4, 5.53, 0.61, glaze);
    if (u) pendant(b, u, 4.79, 6, 0.48, 0.24);
    b.box(wood, u, 0.14, -5.54, 4.65, 3.02, 0.59);
    for (let j = 0; j < 4; j++) {
      b.box(cedar, u, 0.38 + j * 0.64, -5.26, 4.56, 0.08, 0.25);
      for (let k = 0; k < 18; k++)
        b.box([ink, red, sand, glaze, blue, lime, brass][(k * 5 + j * 3 + i) % 7],
          u + (k - 8.5) * 0.235, 0.46 + j * 0.64, -5.22, 0.205, 0.4 + 0.1 * sin(k+i+j), 0.11);
    }
  }
  b.box(wood, 0, 4.18, 3.75, 4.02, 1.41, 0.55);
  b.box('faience', 0, 5.38, 6.32, half * 2 + 0.91, 0.56, 0.22);
  b.box(wood, 0, 5.94, 6.34, half * 2 + 1.24, 0.23, 0.74);
  b.sign(0, 4.8, 4.06, 3.62, 'تالار مطالعه', 'Reading Hall');
  pendant(b, 0, 5.52, -0.3, 1, 0.5);
  hipped(b, 6.32, half * 2 + 2.1, 14.8, 2.6);
  if (site === garden) {
    b.box('bond', 0, 6.15, 0, 8.6, 4.22, 12.8);
    for (const i of [-1,0,1]) sash(b, 2.53 * i, 7.62, 6.43, 1.65, 1.63);
    b.box('faience', 0, 10.18, 0, 8.89, 0.44, 13);
    hipped(b, 10.82, 10.3, 14.4, 2.47);
    b.lathe(brass, 0, 0, 13.29, [[0.2,0],[0.05,0.23],[0.13,0.34],[0,0.8]], 9);
    b.sign(0, 6.51, 7.52, 5.8, 'کوشک باغ ایرانی', 'Pavilion · North Library');
  } else b.sign(0, 5.88, 7.52, 5.15, 'کتابخانه خواهران', 'Women’s Library');
  b.box(wood, 0, site === garden ? 5.63 : 5.1, 7.39, site === garden ? 6 : 5.34,
    site === garden ? 1.76 : 1.56, 0.21);
}

function jameh(b) {
  b.frame(mosque, true);
  b.floor('porcelain', 0, 0, 23.2, 23, 0.164, 3);
  b.floor('rug', 0, -6.94, 20.86, 7.2, 0.185, 3.6);
  b.box('bond', 0, 0, -10.8, 22.2, 6.8, 0.54);
  b.box(lime, 0, 6.62, -6.92, 22.59, 0.26, 8.4);
  b.floor(sand, 0, -6.92, 22.4, 8.4, 6.61);
  b.box('faience', 0, 0.12, -10.47, 4.63, 5.68, 0.26);
  b.box(blue, 0, 0.15, -10.28, 2.81, 3.79, 0.16);
  vault(b, 0, -10.11, 1.51, 2.83, 1.49, 5.68, 0.32);
  for (const x of [-9, -4.8, 0, 4.8, 9]) {
    vault(b, x, -3.2, Math.abs(x) > 5 ? 1.48 : 2.08, 3.36, 2.01, 6.68, 0.54);
    pendant(b, x, 6.56, -6.72, 1.82, 0.37);
  }
  for (const s of sides) {
    b.box('bond', s * 10.8, 0, -1.05, 0.59, 6.73, 20);
    b.box('faience', s * 10.47, 0.1, 2.32, 0.19, 1.61, 10.6);
    for (const x of [2.4, 7.2]) {
      b.box(lime, s * x, 0, -3.2, 0.66, 6.67, 0.66);
      b.box('faience', s * x, 2.93, -3.2, 0.74, 0.54, 0.74);
    }
    b.box('bond', s * 7, 0, 8.26, 8.4, 6.87, 0.94);
    b.box('faience', s * 3.63, 0, 8.26, 1.76, 10.24, 1.14);
    b.box(jade, s * 4.48, 0, 8.26, 0.17, 10.53, 1.31);
    b.box(lime, s * 7.75, 6.87, 8.26, 6.53, 0.22, 1.17);
    sash(b, s * 6.53, 1.21, 8.78, 2.12, 2.82);
    // Narrow turrets, not full-scale city minarets.
    const x = s * 9.5;
    b.lathe('bond', x, 7.25, 0, [[1.24,0],[1.24,6.91],[0.86,7.56],[0.74,11.27]], 12);
    b.lathe('faience', x, 7.25, 11.23, [[0.74,0],[1.23,0.5],[1.23,1.14],[0.58,1.2]], 12);
    b.lathe('light', x, 7.25, 12.43, [[0.56,0],[0.56,1.29]], 8);
    for (let i = 0; i < 8; i++) b.box(ink, x + 0.57 * cos(i * PI / 4), 12.43,
      7.25 + 0.57 * sin(i * PI / 4), 0.11, 1.31, 0.11);
    b.lathe(glaze, x, 7.25, 13.72, [[0.85,0],[0.71,0.37],[0,1.31]], 12);
  }
  vault(b, 0, 8.26, 2.8, 4.38, 3.23, 10.25, 0.9);
  b.box(lime, 0, 10.25, 8.26, 9.3, 0.29, 1.52);
  b.box('faience', 0, 9.79, 8.26, 9, 0.44, 1.33);
  b.sign(0, 8.83, 8.78, 5.51, 'مسجد جامع ده ونک', 'Deh Vanak Jameh Mosque', 0, '#133979');
  pendant(b, 0, 7.56, 8.26, 1.1, 0.63);
  b.lathe('faience', 0, -6.65, 6.82, [[4.13,0],[4.13,2.77],[4.37,3]], 24);
  b.lathe(glaze, 0, -6.65, 9.82, [[4.37,0],[4.64,1.81],[4.17,3.35],[3.1,4.59],
    [1.73,5.63],[0.23,6.74]], 40, 1, 0.055);
  b.lathe(brass, 0, -6.65, 16.56, [[0.32,0],[0.12,0.47],[0.19,0.67],[0,1.52]], 10);
  b.lathe(lime, 0, 0.95, 0.15, [[1.5,0],[1.5,0.36],[1.32,0.36],[1.32,0.28]], 8);
  b.lathe(jade, 0, 0.95, 0.43, [[1.32,0],[0,0]], 8);
  b.lathe(brass, 0, 0.95, 0.43, [[0.21,0],[0.14,0.51],[0.27,0.57],[0,0.74]], 8);
}

// Keep the narrow lanes and their bends. The route crosses Saberi at grade
// and threads between the existing houses north of the produce market.
function oldLane(b) {
  b.frame(zero);
  const walk = [
    [-812,-7854], [-817,-7842], [-828,-7820], [-838,-7798], [-833,-7790],
    world(lane,0,-8), world(lane,0,8), [-833,-7753], [-833,-7739], world(market,0,-18),
  ];
  for (let i = 1; i < walk.length; i++) {
    const [x,z] = walk[i-1], [a,c] = walk[i];
    b.road([x,z], [a,c], i < 4 ? 1.84 : 3.64, 0.134 + (i % 2) * 0.004, 'pavers');
  }
  b.frame(lane, true);
  b.floor('pavers', 0, 0, 7.24, 18, 0.151, 2.25);
  for (const s of sides) {
    const x = s * 6.62, h = s > 0 ? 6.74 : 7.75;
    b.box(s > 0 ? sand : 'bond', x, -0.15, 0, 7, h, 15);
    b.box(wood, x, h - 0.15, 0, 7.51, 0.26, 15.58);
    b.box('bond', x, h + 0.11, 0, 7.04, 0.48, 15.04);
    b.box(cedar, x, 3.59, 0, 7.25, 0.23, 15.31);
    b.box(lime, x, 0, 0, 7.1, 0.71, 15.1);
    b.box('bond', x, h + 0.5, 2, 1.78, 1.24, 1.28);
    b.box(lime, x, h + 1.74, 2, 2.04, 0.17, 1.54);
    for (const u of [-1.77,1.77]) {
      sash(b, x + u, 4.03, 7.53, 1.63, 1.55);
      b.box('bond', x + u, 0.12, 7.58, 2.48, 3.06, 0.24);
      b.box(wood, x + u, 0.12, 7.74, 1.78, 2.7, 0.16);
      for (let j = 0; j < 8; j++)
        b.box(cedar, x + u + (j-3.5) * 0.21, 0.19, 7.83, 0.193, 2.51, 0.052);
      for (const m of sides) {
        b.box(ink, x + u, 1.44 + m * 0.91, 7.88, 1.74, 0.11, 0.054);
        b.lathe(brass, x + u + m * 0.22, 7.96, 1.37, [[0.09,0],[0.1,0.14],[0,0.17]], 6);
      }
    }
    for (const z of [-5, -1.6, 1.8, 5.2]) {
      b.box(wood, 3.08*s, 0.42, z, 0.21, 2.73, 2.54);
      for (let j = -3; j <= 3; j++)
        b.box(j % 2 ? glaze : cedar, 2.96*s, 0.62, z + j * 0.31, 0.07, 2.31, 0.26);
      b.box(wood, 3.04*s, 4.13, z, 0.23, 1.83, 2.31);
      b.box('light', 2.91*s, 4.29, z, 0.05, 1.52, 1.99);
      for (const a of [-0.71, 0, 0.71]) b.box(wood, 2.86*s, 4.21, z+a, 0.08, 1.7, 0.09);
      b.box(ink, 2.88*s, 4.1, z, 0.56, 0.11, 2.5);
      for (let k = -3; k <= 3; k++)
        bloom(b, s*2.7, 4.35, z + k * 0.28, 0.15, petals[k % 2 ? 0 : 1]);
    }
    b.box('bond', 2.83*s, 0.02, 6.85, 0.81, 5.5, 1.25);
    b.box('faience', 2.83*s, 2.9, 6.85, 0.88, 0.41, 1.29);
  }
  vault(b, 0, 6.85, 2.43, 3.03, 1.71, 5.64, 1.08);
  b.box(wood, 0, 5.64, 6.85, 6.7, 0.17, 1.53);
  b.sign(0, 5.27, 7.44, 3.05, 'ده ونک', 'Deh Vanak', 0, '#1a4979');
  b.sign(0, 5.27, 6.27, 3.05, 'بازارچه', 'Village Market', PI);
  pendant(b, 0, 4.65, 6.85, 0.61, 0.38);
  for (const z of [-6,-2,2]) {
    b.box(wood, 0, 4.81, z, 6.44, 0.18, 0.19);
    pendant(b, 0, 4.85, z, 0.85, 0.23);
  }
  b.sign(-6.62, 3.5, 7.93, 2.88, 'مسجد جامع', 'Jameh Mosque');
  b.sign(6.62, 3.5, 7.93, 2.88, 'باغ ایرانی', 'Persian Garden');
}

const produce = [
  ['سبزی تازه', 'Fresh herbs', 0x66af3b], ['پرتقال', 'Oranges', 0xff9121],
  ['سیب', 'Apples', 0xdf293a], ['انار', 'Pomegranates', 0xc92244],
  ['لیمو', 'Lemons', 0xf9dd46], ['خیار', 'Cucumbers', 0x397d42],
  ['هلو', 'Peaches', 0xfb9973], ['بادمجان', 'Aubergines', 0x693060],
  ['هندوانه', 'Watermelons', 0x6dad40],
];
function fruitStand(b, x, z, i) {
  const s = Math.sign(x), color = produce[i][2], canvas = [glaze, red, blue][i % 3];
  b.box(wood, x, 0.1, z, 2.96, 0.71, 4.54);
  b.box(cedar, x, 0.81, z, 3.08, 0.14, 4.6);
  b.box('bond', x + 1.37*s, 0.06, z, 0.34, 3.58, 4.6);
  for (const end of sides) b.box(wood, x - 1.16*s, 0.12, z + end*2.18, 0.16, 3.04, 0.17);
  for (let j = 0; j < 10; j++) {
    const v = z - 2.46 + j * 0.492;
    const stripe = j % 2 ? canvas : lime;
    b.quad(stripe, [s*2.31,2.93,v], [s*5.82,3.8,v], [s*5.82,3.8,v+0.492], [s*2.31,2.93,v+0.492]);
    b.box(stripe, s * 2.31, 2.63, v + 0.246, 0.04, 0.31, 0.492);
  }
  b.box(ink, s*2.55, 2.02, z, 0.09, 0.71, 2.42);
  b.sign(s*2.492, 2.375, z, 2.27, ...produce[i].slice(0,2), s * PI / 2, '#244841');
  for (let j = 0; j < 3; j++) {
    const v = z + (j-1)*1.45;
    b.box(sand, x - s * 0.49, 0.95, v, 1.91, 0.29, 1.27);
    b.box(wood, x - s * 0.49, 1.24, v, 1.74, 0.04, 1.11);
    const large = i === 8;
    for (let k = 0; k < (large ? 6 : 15); k++) {
      const u = x - s * (1.11 - k % (large ? 3 : 5) * (large ? 0.6 : 0.31));
      const t = v + (Math.floor(k / (large ? 3 : 5)) - (large ? 0.5 : 1)) * (large ? 0.5 : 0.32);
      const r = large ? 0.248 : 0.14;
      const profile = b.compact ? [[r,0], [r,r*1.21], [0,r*1.72]] :
        [[r*0.68,0], [r,r*0.68], [0.64*r,r*1.54], [0,r*1.72]];
      b.lathe(k % 7 || large ? color : produce[(i+2)%produce.length][2], u, t, 1.25,
        profile, b.compact ? 4 : 5, i === 5 ? 0.51 : 1);
      if (i === 3) b.box(wood, u, 1.47, t, 0.062, 0.058, 0.062);
    }
  }
}

function bazaar(b) {
  b.frame(market);
  b.floor('pavers', 0, -4.5, 12.15, 29.6, 0.15, 2.5);
  b.floor('pavers', -12.98, 3.45, 14.03, 13.31, 0.147, 2.5);
  stalls.forEach(([x,z], i) => fruitStand(b, x, z, i));
  for (const z of [-17.5, -12.5, -7.5, -2.5, 2.5, 7.5]) {
    for (const s of sides) {
      beam(b, wood, [0,5.25,z], [s*5.87,3.74,z], 0.21, 0.24);
      if (z < 7.5) b.quad(s > 0 ? 0xb86146 : 0xc5744d, [s*5.87,3.78,z], [s*1.03,5.04,z],
        [s*1.03,5.04,z+5], [s*5.87,3.78,z+5]);
    }
    pendant(b, 0, 5.27, z, 0.99, 0.32);
  }
  for (const x of [-1,1]) b.box(wood, x, 4.94, -5, 0.13, 0.16, 25.5);
  b.box(ink, 0, 3.02, 7.76, 8.29, 1.48, 0.12);
  b.sign(0, 3.76, 7.84, 5.13, 'بازارچه میوه و سبزیجات', 'Deh Vanak · Fruit & Vegetables');
  b.sign(0, 3.76, 7.68, 5.13, 'بازارچه ده ونک', 'Deh Vanak Market', PI);
  b.sign(0, 3.76, -17.67, 5.11, 'بازارچه ده ونک', 'Deh Vanak Market', PI);
  b.box('bond', -17.8, 0.05, 3.5, 3, 3.77, 12);
  b.box('bond', -11.9, 0, -1.65, 7, 3.8, 1.1);
  b.box(cedar, -11.9, 0, 7.5, 7, 1.11, 2.6);
  b.box(wood, -11.9, 1.11, 7.5, 7.1, 0.13, 2.65);
  b.box(clay, -11.9, 3.8, 3.49, 10.1, 0.25, 11.6);
  b.floor(wood, -11.9, 3.49, 10.1, 11.6, 3.79);
  b.sign(-16.26, 2.36, 3.7, 4.3, 'چای و نبات', 'Tea & rock sugar', -PI / 2);
  pendant(b, -11.8, 3.83, 2.6, 0.45, 0.32);
  // Brass samovar and handle, glazed teapot and a tray of tea glasses.
  b.lathe(brass, -12, 7, 1.24, [[0.3,0],[0.29,0.13],[0.17,0.27],[0.47,0.51],
    [0.41,0.99],[0.27,1.09],[0.44,1.16],[0,1.16]], 14);
  b.rod(brass, [-12,1.82,6.6], [-12,1.79,6.37], 0.052);
  b.rod(brass, [-12,1.79,6.37], [-12,1.68,6.37], 0.048);
  for (const s of sides) b.box(wood, -12+s*0.51, 2.07, 7, 0.31, 0.096, 0.17);
  b.lathe(glaze, -12, 7, 2.4, [[0.13,0],[0.24,0.15],[0.17,0.34],[0,0.41]], 10);
  b.rod(glaze, [-11.83,2.5,7], [-11.57,2.77,7], 0.09, 0.043);
  b.box(brass, -10.21, 1.24, 6.62, 1.48, 0.04, 0.54);
  for (let j = 0; j < 5; j++) b.lathe(red, -10.77 + j*0.28, 6.62, 1.28,
    [[0.082,0],[0.059,0.07],[0.084,0.18],[0,0.18]], 8);
}

export function build(game) {
  let materials, sky;
  const compact = game.software || globalThis.innerWidth < 710;
  const sectors = [
    ['Gardens', garden, 390, b => {
      grounds(b);
      gates.forEach((g, i) => gate(b, g, i));
    }],
    ['Water', garden, 265, canals],
    ['Rose Walk', garden, compact ? 174 : 211, flowers],
    ['Libraries', garden, compact ? 241 : 275, b => {
      for (const [site, bays] of libraries) readingHall(b, site, bays);
    }],
    ['Jameh Mosque', mosque, 229, jameh],
    ['Old village', lane, 172, oldLane],
    ['Produce market', market, compact ? 111 : 153, bazaar],
  ].map(([name, origin, range, make]) => ({ name, origin, range, make }));
  return (x, z, timeMs) => {
    let active = false;
    for (const area of sectors) {
      const [u,v] = area.origin;
      if ((x-u)**2 + (z-v)**2 > area.range**2) {
        if (area.node) area.node.visible = false;
        continue;
      }
      if (!area.node) {
        const group = new T.Group(), b = new Court(area.origin, compact);
        group.name = 'Vanak · ' + area.name;
        area.update = area.make(b, group);
        b.finish(group, materials ??= palette());
        game.scene.add(group);
        area.node = group;
      }
      area.node.visible = true;
      if (area.update && (x + 873)**2 + (z + 7984)**2 < 144**2) {
        area.update(timeMs);
        materials.water.map.offset.y = 0.008 * sin(timeMs * 0.0024);
        active = true;
      }
    }
    if (materials && sky !== game.scene.userData.sky) {
      sky = game.scene.userData.sky;
      const brightness = sky === 'night' ? 1.2 : sky === 'sunset' ? 0.52 : 0.08;
      materials.glass.emissiveIntensity = brightness;
      materials.light.emissiveIntensity = brightness;
      materials.water.emissiveIntensity = 0.64 + brightness;
    }
    return active;
  };
}
