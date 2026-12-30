import * as T from '../vendor/three.module.min.js';
import { Plaza, tau } from '../plaza.js';
import { graphic, mats, mesh } from '../scenery.js';
import { beam } from '../architecture.js';
import { groundGroup, height } from '../terrain.js';
import { world } from './bahman-plan.js';

export const sides = [-1, 1];
const { cos, sin } = Math;
const colours = {
  ink: 0x15222e, pine: 0x184c46, fig: 0x562541, blue: 0x126285,
  timber: 0x98572e, butter: 0xffdb94, copper: 0xc36d41, blush: 0xf3b5a0,
  mint: 0x80cec3, lapis: 0x183f85, flame: 0xff852c, cloth: 0xa52940,
  lawn: 0x448558, shade: 0x397450, clay: 0xba623f,
};

// Flat fittings of different colours can share a draw. Keep the city's
// textured and sky-controlled materials as-is and keep the new ones local.
export function palette() {
  const paint = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
  const glow = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide });
  const glass = new T.MeshStandardMaterial({ color: 0x305364, metalness: 0.46, roughness: 0.23,
    side: T.DoubleSide, emissive: 0xffc17f, emissiveIntensity: 0 });
  return { paint, ground: paint.clone(), glow, glass };
}

function drawPart(parent, { pos, uv, idx, tint }, material) {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return mesh(parent, g, material);
}

function lettering(parent, part, labels) {
  // One atlas per site, including the names of individual traders inside.
  const rows = new Map(), unique = [];
  const row = labels.map(label => {
    const id = label.join('|');
    if (!rows.has(id)) rows.set(id, unique.push(label) - 1);
    return rows.get(id);
  });
  const n = unique.length;
  const map = graphic(512, 128 * n, c => {
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    unique.forEach(([en, fa, bg], i) => {
      const top = 128 * i;
      c.fillStyle = bg;
      c.fillRect(0, top, 512, 128);
      c.strokeStyle = '#eab66b';
      c.lineWidth = 2;
      c.strokeRect(6, top + 6, 500, 116);
      c.direction = 'rtl';
      c.font = 'bold 52px Vazir';
      c.fillStyle = '#fff9e9';
      c.fillText(fa, 256, top + 42, 470);
      c.direction = 'ltr';
      c.fillStyle = '#ffdb95';
      c.font = 'bold 31px Inter';
      c.fillText(en, 256, top + 94, 470);
    });
  });
  for (let i = 0; i < row.length; i++) for (let j = 0; j < 4; j++)
    part.uv[i * 8 + 2 * j + 1] = 1 - (row[i] + (j < 2 ? 0.985 : 0.015)) / n;
  const m = drawPart(parent, part, new T.MeshBasicMaterial({ map }));
  m.userData.ownSheet = true;
}

export class Yard extends Plaza {
  constructor(site, local) {
    // Plaza.pool keeps a visual record of its basin; never mutate survey data.
    super({});
    this.site = site;
    this.local = local;
    this.labels = [];
    this.motion = [];
  }
  finish(parent) {
    const flat = {};
    for (const [k, p] of Object.entries(this.parts)) {
      if (k === 'type') lettering(parent, p, this.labels);
      else if (k === 'pane') drawPart(parent, p, this.local.glass);
      else {
        const material = mats[k];
        if (material?.map || material?.transparent || k === 'light') continue;
        const c = material?.color ?? new T.Color(colours[k]);
        const bucket = material?.isMeshBasicMaterial ? 'glow' :
          p.pos.every((v, j) => j % 3 !== 1 || v < 0.23) ? 'ground' : 'paint';
        const v = flat[bucket] ??= { pos: [], uv: [], idx: [], tint: [] };
        const start = v.pos.length / 3;
        for (const u of p.pos) v.pos.push(u);
        if (bucket === 'ground') {
          // terrain.drape clips UVs but not custom attributes. Carry a flat
          // colour index in the unused UVs of the pitch and track markings.
          for (let i = 0; i < p.pos.length; i += 3) v.uv.push(start, 0);
        } else for (const u of p.uv) v.uv.push(u);
        for (const j of p.idx) v.idx.push(start + j);
        for (let i = 0; i < p.pos.length; i += 3) v.tint.push(c.r, c.g, c.b);
      }
      delete this.parts[k];
    }
    for (const [k, p] of Object.entries(flat))
      drawPart(parent, p, this.local[k]).castShadow = k === 'paint';
    super.finish(parent);
  }
  place() {
    const q = this.site, g = new T.Group();
    this.finish(g);
    for (const m of g.children) {
      m.geometry.rotateY(-q.angle);
      if (m.material === mats.bond || m.material === mats.panel) m.castShadow = true;
    }
    for (const t of g.userData.trees || []) {
      const [x, z] = world(q, t[0], t[1]);
      t[0] = x - q.x; t[1] = z - q.z;
    }
    groundGroup(g, q.x, q.z, [this.local.ground, mats.lampPool, mats.shadow, mats.grass,
      mats.pavers, mats.porcelain, mats.poolTile, mats.walk]);
    for (const m of g.children) if (m.material === this.local.ground) {
      const { uv, color } = m.geometry.attributes;
      const attr = new T.BufferAttribute(new Float32Array(uv.count * 3), 3);
      for (let i = 0; i < uv.count; i++) attr.copyAt(i, color, Math.round(uv.getX(i)));
      m.geometry.setAttribute('color', attr);
    }
    g.position.set(q.x, 0, q.z);
    g.name = `bahman:${q.id}`;
    for (const [pivot] of this.motion) g.add(pivot);
    return g;
  }
  // Pivots are rigid, positioned on the grid independently from draped floors.
  animate(x, y, z, build, update) {
    const pivot = new T.Group(), part = new T.Group(), b = new Yard(this.site, this.local);
    const [a, d] = world(this.site, x, z);
    pivot.position.set(a - this.site.x, height(a, d) + y, d - this.site.z);
    pivot.rotation.y = -this.site.angle;
    build(b);
    b.finish(part);
    pivot.add(part);
    this.motion.push([pivot, t => update(part, t), a, d]);
  }
  sign(x, y, z, w, h, label = 0, colour = '#134950', angle = 0) {
    const [en, fa] = typeof label === 'number' ? this.site.signs[label] : label;
    const d = w / 2, l = h / 2;
    const p = (u, a) => [x + u * cos(angle), y + a, z - u * sin(angle)];
    this.quad('type', p(-d, -l), p(d, -l), p(d, l), p(-d, l));
    this.labels.push([en, fa, colour]);
  }
  brick(x, y, z, w, h, d, k = 'bond') {
    for (const i of sides) {
      const a = x + w * i / 2, t = z + d * i / 2;
      this.wall(k, [x - w / 2, t], [x + w / 2, t], y, h, w / 2.3, h / 2.2);
      this.wall(k, [a, z + d / 2], [a, z - d / 2], y, h, d / 2.3, h / 2.2);
    }
    this.floor(k, x, z, w, d, y + h, 2);
  }
  room(h, material = 'bond', ceiling = true) {
    const { a, b, door } = this.site;
    this.floor('porcelain', 0, 0, 2 * a, b * 2, 0.152, 3.2);
    this.brick(0, 0, -b + 0.16, 2 * a, h, 0.32, material);
    for (const i of sides) {
      this.brick(i * (a - 0.16), 0, 0, 0.32, h, 2 * b, material);
      if (door < a)
        this.brick(i * (a + door) / 2, 0, b - 0.16, a - door, h, 0.32, material);
    }
    if (ceiling) {
      this.box('slate', 0, h, 0, 2 * a + 0.6, 0.24, 2 * b + 0.6);
      this.floor('ivory', 0, 0, 2 * a, 2 * b, h - 0.025);
      for (let i = -a + 3; i < a; i += 6)
        this.box('fluorescent', i, h - 0.19, 0, 0.16, 0.13, b * 1.6);
    }
  }
  // A glazed opening with stone reveal and fine metal glazing bars.
  window(x, y, z, w, h, n = 4) {
    this.box('ink', x, y, z, w, h, 0.13);
    this.wall('pane', [x - w / 2 + 0.12, z + 0.08], [x + w / 2 - 0.12, z + 0.08], y + 0.1, h - 0.2);
    this.box('ivory', x, y - 0.15, z, w + 0.28, 0.16, 0.37);
    for (let j = 1; j < n; j++) this.box('slate', x + w * (j / n - 0.5), y, z + 0.12, 0.07, h, 0.08);
    this.box('slate', x, y + 0.7 * h, z + 0.12, w, 0.08, 0.08);
  }
  pendant(x, y, z, length = 1.2) {
    this.box('iron', x, y - length, z, 0.034, length, 0.034);
    this.lathe('bronze', x, z, y - length, [[0.38, 0], [0.18, 0.18], [0.06, 0.28]], 8);
    this.disc('goldLight', x, z, y - length - 0.17, 0.22, 0.22, 0.22, 8);
    this.floor('lampPool', x, z, 8, 8, 0.21);
  }
  awning(x, y, z, w, d, dye) {
    const n = Math.round(w / 0.48);
    for (let i = 0; i < n; i++) {
      const a = x - w / 2 + w * i / n, t = a + w / n, k = i % 2 ? 'ivory' : dye;
      this.quad(k, [a,y,z], [t,y,z], [t,y-0.45,z+d], [a,y-0.45,z+d]);
      this.wall(k, [a,z+d], [t,z+d], y - 0.67, 0.22);
    }
    for (const i of sides)
      beam(this, 'iron', [x + i*w/2,y-0.9,z], [x + i*w/2,y-0.46,z+d], 0.07);
  }
}

export function wheel(b, k, x, y, z, r, width, n = 24, spokes = 0) {
  const pt = (i, d) => [x + d * sin(i * tau / n), y + d * cos(i * tau / n), z];
  for (let i = 0; i < n; i++) {
    b.quad(k, pt(i,r), pt(i+1,r), pt(i+1,r-width), pt(i,r-width));
    if (spokes && i % (n / spokes) === 0)
      b.rod(k, [x,y,z], pt(i,r), width * 0.5, width * 0.29, 5);
  }
}

export function canopy(b, x, z, w, d, h, dye = 'teal') {
  b.box(dye, x, h, z, w, 0.36, d);
  b.floor('ivory', x, z, w, d, h - 0.02);
  b.box('goldLight', x, h + 0.09, z + d / 2, w, 0.06, 0.05);
  for (const i of sides) b.floor('lampPool', x + i * w / 4, z, 7, 7, 0.216);
}

export function fanlight(b, x, y, z, r, rise) {
  const pt = (i, d) => [x + (r + d) * cos(i * Math.PI / 20), y + (rise + d) * sin(i * Math.PI / 20), z];
  for (let i = 0; i < 20; i++) {
    b.quad('pane', pt(i,0), pt(i+1,0), [x,y,z], [x,y,z]);
    b.quad('ivory', pt(i,0), pt(i+1,0), pt(i+1,0.27), pt(i,0.27));
    if (i % 2 === 0)
      b.rod('bronze', [x,y,z+0.07], [pt(i,0)[0],pt(i,0)[1],z+0.07], 0.08, 0.036, 5);
  }
}
