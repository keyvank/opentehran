import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { drape, groundGroup, height } from '../terrain.js';
import { signs } from './abbasabad-plan.js';

const { cos, sin, PI } = Math;
const labels = {
  ...signs, fish: ['Seafood', 'غذای دریایی'], grill: ['Grill', 'کباب'],
  nature: ['Tabiat Bridge', 'پل طبیعت'], stars: ['Night sky', 'آسمان شب'],
};
const keys = Object.keys(labels);
const rows = Math.ceil(keys.length / 4);

// One bilingual sign sheet for the entire walk. The double rosette is also
// picked up in the geometry of the park entrance and the planetarium plaza.
function sheet() {
  return graphic(2048, rows * 128, c => {
    keys.forEach((id, i) => {
      const [en, fa, , , kind] = labels[id];
      c.save();
      c.translate(i % 4 * 512, (i >> 2) * 128);
      c.fillStyle = ({ cafe: '#783846', food: '#703e27', tower: '#1e3558',
        park: '#145654', lake: '#005066' })[kind] || '#163858';
      c.fillRect(0, 0, 512, 128);
      c.fillStyle = '#fdd18c';
      for (const y of [6, 119]) c.fillRect(6, y, 500, 3);
      for (const x of [24, 488]) {
        c.save();
        c.translate(x, 64);
        for (let j = 0; j < 2; j++) {
          c.fillRect(-8, -8, 16, 16);
          c.rotate(PI / 4);
        }
        c.restore();
      }
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.fillStyle = '#fffdf1';
      c.font = 'bold 51px Vazir';
      c.direction = 'rtl';
      c.fillText(fa, 256, 42, 426);
      c.font = 'bold 33px Inter';
      c.direction = 'ltr';
      c.fillStyle = '#ffdb99';
      c.fillText(en, 256, 94, 433);
      c.restore();
    });
  });
}

export function palette() {
  const planks = graphic(256, 256, c => {
    for (let k = 0; k < 10; k++) {
      const y = k * 25.6;
      c.fillStyle = '#483120';
      c.fillRect(0, y, 256, 26);
      c.fillStyle = ['#b28254', '#956641', '#ab7b4c'][k%3];
      c.fillRect(0, y + 1, 256, 24);
      for (let n = 0; n < 9; n++) {
        c.strokeStyle = n % 2 ? '#f3bb782b' : '#32130731';
        c.beginPath();
        c.moveTo(0, y+3+n*2.35);
        c.quadraticCurveTo(124, y+3+n*2.35+sin(n+k)*4, 256, y+3+n*2.35);
        c.stroke();
      }
      for (const x of [9, 247]) {
        c.fillStyle = '#533627';
        c.fillRect(x, y + 6, 2, 2);
        c.fillRect(x, y + 18, 2, 2);
      }
    }
  });
  const surf = graphic(256, 256, c => {
    c.fillStyle = '#308b9a';
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 390; i++) {
      const x = i * 31.7 % 256, y = i*i*17.754 % 256;
      c.strokeStyle = ['#02294839', '#ecc58237', '#c4fbfa6b'][i%3];
      c.lineWidth = i%4*0.68+0.5;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + i%14, y+sin(i)*2);
      c.lineTo(x + i%14+4, y-0.8);
      c.stroke();
    }
  });
  const lit = new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true });
  return {
    plank: lambert(0xfff9f2, planks), lake: lambert(0xffffff, surf, { emissive: 0x073135 }),
    label: new T.MeshBasicMaterial({ map: sheet() }),
    finish: lambert(0xffffff, null, { vertexColors: true }), lit,
    blueGlass: new T.MeshStandardMaterial({ color: 0x147287, emissive: 0x00232d,
      roughness: 0.18, metalness: 0.43, side: T.DoubleSide }),
    // Applied only to our own vertex-colour light strips.
    setSky(sky) {
      lit.color.setScalar(sky === 'night' ? 1.15 : sky === 'sunset' ? 0.86 : 0.61);
      this.lake.emissiveIntensity = sky === 'night' ? 0.38 : 0.09;
      this.blueGlass.emissiveIntensity = sky === 'night' ? 1.38 : 0.28;
    },
  };
}

// Plain colours use the shared architecture palette, packed into two draws
// per batch. Leave the city's textured and time-of-day materials intact.
const strips = { ice: 0x80faff, amber: 0xffc258, ruby: 0xff5938, lilac: 0xcbb1ff,
  goldLight: 0xffd597, fluorescent: 0xfff8ec };
function append(target, { pos, uv, idx }, tint) {
  const offset = target.pos.length / 3;
  for (const n of idx) target.idx.push(n + offset);
  for (const n of pos) target.pos.push(n);
  for (const n of uv) target.uv.push(n);
  if (tint) {
    target.tint ??= [];
    for (let i = 0; i < pos.length; i += 3) target.tint.push(tint.r, tint.g, tint.b);
  }
}
const part = () => ({ pos: [], idx: [], uv: [] });
function geometry({ pos, idx, uv, tint }) {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  if (tint) g.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
  g.setIndex(idx);
  return g;
}
function draw(b, parent, palette, paving = false) {
  const local = {};
  for (const [key, data] of Object.entries(b.parts)) {
    const shared = mats[key];
    const colour = strips[key] ? new T.Color(strips[key]) :
      shared?.isMeshLambertMaterial && !shared.map && !shared.transparent && shared.color;
    if (colour) {
      // Drape first: the terrain splitter introduces new vertices and UVs,
      // so vertex colours have to be assigned *after* that operation.
      let source = data;
      if (paving) {
        const g = geometry(data);
        drape(g);
        source = { pos:g.attributes.position.array, uv:g.attributes.uv.array, idx:g.index.array };
      }
      append(local[strips[key] ? 'lit':'finish'] ??= part(), source, colour);
    }
    else if (palette[key]) local[key] = data;
    else continue;
    delete b.parts[key];
  }
  if (paving) {
    b.finish(parent);
    groundGroup(parent, 0, 0, parent.children.map(m => m.material));
  }
  for (const [key, data] of Object.entries(local)) {
    const g = geometry(data);
    if (paving && !data.tint) drape(g);
    g.computeVertexNormals();
    const m = mesh(parent, g, palette[key]);
    m.castShadow = !paving && (key === 'finish' || key === 'blueGlass');
  }
  if (!paving) b.finish(parent);
}

export function panel(b, id, x, y, z, width, angle = 0) {
  const i = keys.indexOf(id), h = width / 4;
  const pt = (u, v) => [x + u*cos(angle), y + v, z + u*sin(angle)];
  b.quad('label', pt(-width/2,-h/2), pt(width/2,-h/2), pt(width/2,h/2), pt(-width/2,h/2));
  const u = (i%4)/4, v = 1 - ((i>>2)+1)/rows;
  const l = u+0.001, r = u+0.249, low = v+0.002, high = v+1/rows-0.002;
  b.parts.label.uv.splice(-8, 8, l, low, r, low, r, high, l, high);
}

// Ground ribbons are split along DEM triangles, while cabins, sign faces
// and sculptural pieces share a level datum at each individual foundation.
export class Garden extends Plaza {
  constructor(palette) {
    super({});
    this.palette = palette;
    this.paving = new Plaza({});
    this.level = new Plaza({});
    this.group = new T.Group();
    this.effects = [];
  }
  rigid(x, z, build, angle = 0, y = height(x,z)) {
    const b = new Plaza({});
    build(b);
    const c = cos(angle), s = sin(angle);
    for (const [k, data] of Object.entries(b.parts)) {
      const p = data.pos;
      for (let i = 0; i < p.length; i += 3) {
        const u = p[i], v = p[i+2];
        p[i] = x + u*c - v*s;
        p[i+1] += y;
        p[i+2] = z + u*s + v*c;
      }
      append(this.level.parts[k] ??= part(), data);
    }
  }
  moving(x, y, z, build) {
    const g = new T.Group(), b = new Plaza({});
    build(b);
    draw(b, g, this.palette);
    g.position.set(x, height(x,z) + y, z);
    this.group.add(g);
    return g;
  }
  compile() {
    const flat = new T.Group(), props = new T.Group();
    draw(this.paving, flat, this.palette, true);
    draw(this, props, this.palette);
    groundGroup(props, 0, 0, [mats.shadow, mats.lampPool]);
    draw(this.level, props, this.palette);
    this.group.add(flat, props);
  }
  post(id, x, z, angle = 0, width = 3.8) {
    this.rigid(x, z, b => {
      for (const s of [-1, 1]) {
        b.box('slate', s*width*0.41, -0.5, 0, 0.12, 2.4, 0.15);
        b.box('bronze', s*width*0.41, 0, 0, 0.21, 0.52, 0.22);
      }
      b.box('bronze', 0, 1.85-width/8-0.05, 0, width+0.11, width/4+0.1, 0.14);
      for (const s of [-1, 1]) panel(b, id, 0, 1.85, s*0.082, width, s > 0 ? 0 : PI);
    }, angle);
  }
  // Continuous bevels along a line of mapped path vertices.
  path(points, width = 4, key = 'plank', y = 0.096) {
    let left, right, d = 0;
    for (let i = 0; i < points.length; i++) {
      const [x,z] = points[i], a = points[Math.max(0,i-1)], b = points[Math.min(i+1,points.length-1)];
      const t = Math.atan2(b[1]-a[1], b[0]-a[0]);
      const u = sin(t)*width/2, v = cos(t)*width/2, len = Math.hypot(x-a[0],z-a[1]);
      const l = [x-u,y,z+v], r = [x+u,y,z-v];
      if (i) {
        this.paving.quad(key, left, right, r, l, width/3, len/3);
        const tex = this.paving.parts[key].uv;
        for (let j = 1; j <= 7; j += 2) tex[tex.length-j] += d/3;
      }
      left = l; right = r; d += len;
    }
  }
  lantern(x, z, h = 3.8) {
    this.rod('slate', [x,0.04,z], [x,h,z], 0.105, 0.067, 6);
    this.lathe('amber', x,z,h-0.5, [[0.08,0],[0.155,0.33],[0.37,0.47]], 7);
    this.lathe('slate', x,z,h-0.03, [[0.39,0],[0.38,0.06],[0,0.2]], 7);
    this.floor('lampPool', x,z,11,11,0.216);
  }
  bed(x, z, a, d, k = 'rose') {
    this.disc('leaf', x,z,0.04,a,d,0.27,14);
    this.ring('ivory', x,z,0.315,a,d,0.085,16);
    const n = Math.min(64, Math.ceil(a*d*11));
    for (let i = 0; i < n; i++) {
      const r = Math.sqrt(i/n)*0.92, t = i*2.4;
      const u = x+a*r*cos(t), v = z+d*r*sin(t), y = 0.46 + 0.061*sin(i*7.7);
      for (const s of [-1,1]) {
        this.quad(i%9 ? k : 'ivory', [u-0.14,y+0.13,v+0.124*s], [u-0.06,y-0.12,v+0.06*s],
          [u+0.06,y-0.12,v-0.06*s], [u+0.14,y+0.13,v-0.124*s]);
      }
    }
  }
}

// A taut, slightly concave sail between uneven mounting points.
export function sail(b, key, a, p, q) {
  const at = (u,v) => a.map((n,k) => n*(1-u-v) + p[k]*u + q[k]*v -
    (k === 1 ? 2*(u*v + (1-u-v)*(u+v)) : 0));
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5-i; j++) {
    const u = i/5, v = j/5;
    b.quad(key, at(u,v), at(u+0.2,v), at(u+0.2,v+(j+i===4 ? 0 : 0.2)), at(u,v+0.2));
  }
  for (const end of [p,q]) b.rod('steel', a,end,0.046,0.046,5);
}

export function bistro(b, x, z, key) {
  b.rod('slate', [x,0.12,z], [x,2.88,z], 0.058);
  b.disc('earth', x,z,0.89,0.82,0.82,0.09,12);
  b.lathe(key, x,z,2.36, [[1.63,0],[1.63,0.17],[0.15,0.72],[0,0.76]], 10);
  for (const s of [-1,1]) {
    b.box('slate', x-0.22,0.12,z+s*1.04,0.075,0.53,0.34);
    b.box('slate', x+0.22,0.12,z+s*1.04,0.075,0.53,0.34);
    b.box(key, x,0.62,z+s*1.04,0.58,0.09,0.41);
    b.box(key, x,0.68,z+s*1.25,0.58,0.44,0.06);
    b.disc('ivory', x+0.28*s,z+0.36*s,0.98,0.065,0.065,0.13,7);
  }
}

// One instanced draw for the whole fountain, including the mist and
// droplets above each jet. Each base samples its own ground triangle.
export function jets(park, list) {
  const spray = graphic(64, 256, c => {
    const g = c.createLinearGradient(0,0,0,256);
    for (const [v,col] of [[0,'#ffffff00'],[0.21,'#ffffffad'],[0.58,'#b3e8ffdc'],[1,'#ffffff']])
      g.addColorStop(v,col);
    c.fillStyle = g;
    c.beginPath(); c.moveTo(27,256); c.lineTo(22,81); c.lineTo(10,8);
    c.lineTo(54,8); c.lineTo(42,81); c.lineTo(37,256); c.fill();
    for (let j = 0; j < 350; j++) {
      const y = (j*17.73)%255, x = 32 + sin(j*j)*30*(1-y/345);
      c.fillRect(x,y,1+j%2,1.1+j%5);
    }
  });
  const geo = new T.PlaneGeometry(1,1).translate(0,0.5,0);
  const m = new T.InstancedMesh(geo, new T.MeshBasicMaterial({ map: spray, transparent: true,
    depthWrite: false, side: T.DoubleSide }), list.length);
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const obj = new T.Object3D(), tint = new T.Color();
  const levels = list.map(([x,z]) => height(x,z)+0.146);
  let skyWas;
  park.group.add(m);
  park.effects.push((t, sky, a, b) => {
    const night = sky !== 'day';
    for (let i = 0; i < list.length; i++) {
      const [x,z,h,phase] = list[i];
      const lift = 0.12 + 0.88 * (0.5+0.5*sin(t*2.1 + phase + 1.2*sin(0.94*t + phase*0.23)))**2;
      obj.position.set(x,levels[i],z);
      obj.rotation.y = Math.atan2(a-x,b-z);
      obj.scale.set(h>10 ? 2.4 : 0.8, h*lift, 1);
      obj.updateMatrix();
      m.setMatrixAt(i,obj.matrix);
      if (sky !== skyWas)
        m.setColorAt(i,tint.set(night ? [0x73faff,0x68afff,0xee97ff,0xffcb72][Math.floor(i/9)%4] : 0xe7fbff));
    }
    if (sky !== skyWas) m.instanceColor.needsUpdate = true;
    skyWas = sky;
    m.instanceMatrix.needsUpdate = true;
    if (!m.boundingSphere) {
      m.computeBoundingSphere();
      m.boundingSphere.radius += 24;
    }
    return true;
  });
}

export function picnic(p, x, z, r = 4) {
  p.paving.disc('plank', x,z,0.05,r+0.7,r+0.7,0.09,12);
  p.rigid(x,z,b => {
    for (let j = 0; j < 8; j++) {
      const t = tau*(j+0.5)/8, u = t+tau/8;
      const pt = (angle,h,k=1) => [cos(angle)*r*k,h,sin(angle)*r*k];
      b.rod('earth', pt(t,-1.3),pt(t,3.8),0.142,0.118,7);
      beam(b,'earth',pt(t,3.65),pt(u,3.65),0.23,0.3);
      b.rod('bronze',pt(t,2.68),pt(t,4.35,0.53),0.088);
      b.quad(j%2 ? 'teal' : 'rail',pt(t,3.59,1.18),pt(u,3.59,1.18),pt(u,5.04,0.12),pt(t,5.04,0.12));
      beam(b,'bronze',pt(t,3.59,1.18),pt(t,5.05,0.12),0.12);
      b.ball('amber', ...pt(t,3.38),0.116,0.2,0.116,5);
    }
    b.lathe('bronze',0,0,5,[[0.6,0],[0.28,0.27],[0.04,0.65]],8);
  });
  p.bench(x,z-r*0.54,0);
  p.bench(x,z+r*0.54,PI);
  p.floor('lampPool',x,z,r*3.1,r*3.1,0.218);
}
