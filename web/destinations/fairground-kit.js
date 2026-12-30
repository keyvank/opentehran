import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';
import { world } from './fairground-plan.js';

export const sides = [-1, 1];
export const digits = s => String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);

// One illuminated atlas per 32 unique legends, shared by all the pavilions.
function legends(local) {
  const slots = new Map();
  return (fa, en, field) => {
    const id = fa + en + field;
    if (slots.has(id)) return slots.get(id);
    const i = slots.size, key = 'sign' + (i >> 5);
    if (!local[key]) local[key] = new T.MeshBasicMaterial({
      map: graphic(2048, 1024, () => {}), side: T.DoubleSide,
    });
    const map = local[key].map, c = map.image.getContext('2d');
    const x = (i % 4) * 512, y = ((i >> 2) % 8) * 128;
    c.save();
    c.translate(x, y);
    c.fillStyle = field;
    c.fillRect(0, 0, 512, 128);
    c.fillStyle = '#ffc87b';
    c.fillRect(10, 9, 4, 110);
    c.fillRect(498, 9, 4, 110);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#fff7de';
    c.direction = 'rtl';
    c.font = 'bold 54px Vazir';
    c.fillText(fa, 256, 39, 456);
    c.direction = 'ltr';
    c.font = 'bold 33px Inter';
    c.fillText(en, 256, 95, 462);
    c.restore();
    map.needsUpdate = true;
    const slot = [key, (x + 2) / 2048, 1 - (y + 126) / 1024];
    slots.set(id, slot);
    return slot;
  };
}

// An original pair of room maps. Eight by eight rooms with matching curtains,
// transoms, reflected sky and randomly occupied panes in the emission layer.
function rooms(night) {
  return graphic(512, 512, c => {
    for (let j = 0; j < 64; j++) {
      const x = (j % 8) * 64, y = (j >> 3) * 64;
      const g = c.createLinearGradient(0, y, 0, y + 64);
      g.addColorStop(0, '#294050');
      g.addColorStop(0.35, j % 3 ? '#80abb4' : '#587b8d');
      g.addColorStop(1, '#284453');
      const lit = (j * 17 + 3) % 59 < 23;
      c.fillStyle = night ? (lit ? j % 5 ? '#ffc482' : '#d6f1ff' : '#000') : g;
      c.fillRect(x, y, 64, 64);
      c.fillStyle = night ? '#24191599' : '#f8ead665';
      c.fillRect(x + 2, y + 3, 5 + j % 7 * 3, 58);
      c.fillRect(x + 44 + j % 5 * 3, y + 3, 17 - j % 5 * 3, 58);
      c.fillStyle = night ? '#000' : '#ece5d9';
      for (const d of [0, 31, 62]) c.fillRect(x + d, y, 2, 64);
      for (const d of [0, 13, 61]) c.fillRect(x, y + d, 64, 3);
    }
  });
}

function carpet() {
  return graphic(384, 512, (c, w, h) => {
    const colors = ['#681e32', '#deaf62', '#1d3755', '#71b4ac', '#ffe8af', '#a42e38'];
    for (const [i, d] of [0, 5, 9, 29, 34, 39].entries()) {
      c.fillStyle = colors[i];
      c.fillRect(d, d, w - 2*d, h - 2*d);
    }
    function flower(x, y, r, color) {
      c.beginPath();
      for (let i = 0; i <= 16; i++) {
        const t = i * tau / 16, a = i % 2 ? r * 0.6 : r;
        c.lineTo(x + a * Math.cos(t), y + a * Math.sin(t));
      }
      c.fillStyle = colors[color];
      c.fill();
    }
    for (let x = 20; x < w; x += 23) for (let y = 19; y < h; y += 25)
      flower(x, y, 9, x % 2 ? 1 : 3);
    for (const y of [106, 256, 406]) for (let i = 0; i < 5; i++)
      flower(192, y, (y === 256 ? 144 : 62) * (1 - 0.2*i), [4, 2, 3, 0, 1][i]);
  });
}

class Stand extends Plaza {
  constructor(frame, mode, legend) {
    super({});
    this.frame = frame;
    this.mode = mode;
    this.legend = legend;
  }
  // Angle is the local tangent of the reading surface.
  sign(x, y, z, w, h, fa, en, field = '#163d54', a = 0) {
    const [key, u, v] = this.legend(fa, en, field);
    const dx = Math.cos(a) * w/2, dz = Math.sin(a) * w/2;
    this.wall(key, [x - dx, z - dz], [x + dx, z + dz], y - h/2, h);
    const uv = this.parts[key].uv;
    const r = u + 508/2048, t = v + 124/1024;
    uv.splice(-8, 8, u, v, r, v, r, t, u, t);
  }
  slab(key, x, y, z, w, h, d) {
    this.box(key, x, y, z, w, h, d);
    this.floor(key, x, z, w, d, y);
  }
}

// Combine plain colours into one vertex-tinted draw per zone. The lit room
// map and architectural light strips are private to the fair, never assigned
// back to the city palette.
export function workshop(scene) {
  const local = {
    paint: lambert(0xffffff, null, { vertexColors: true }),
    bulb: new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
    glass: new T.MeshStandardMaterial({ color: 0x508994, roughness: 0.23,
      metalness: 0.44, side: T.DoubleSide }),
  };
  const light = { light: 0xffe6ae, goldLight: 0xffbf55, fluorescent: 0xf6fcff,
    ice: 0x6eddff, neon: 0x498aff, ember: 0xff7552 };
  const inks = new Map();
  const legend = legends(local);
  const zones = [];
  function material(key) {
    if (key === 'rooms' && !local.rooms) local.rooms = lambert(0xffffff, rooms(false),
      { emissive: 0xffffff, emissiveMap: rooms(true) });
    if (key === 'kilim' && !local.kilim) local.kilim = lambert(0xffffff, carpet());
    const m = local[key] || mats[key];
    if (m && (local[key] || m.map || m.transparent)) return [m];
    if (!inks.has(key)) inks.set(key, light[key] ? new T.Color(light[key]) :
      key.startsWith('#') ? new T.Color(key) : m.color);
    return [light[key] ? local.bulb : local.paint, inks.get(key)];
  }
  // Ground surfaces go through the city's exact triangle splitter. Furniture
  // follows local grade; the rooflines are level even on the steep Evin lot.
  function finish(root, sources, ox, oz) {
    const groups = new Map();
    for (const b of sources) {
      const [x, z, a] = b.frame, c = Math.cos(a), s = Math.sin(a);
      const base = height(x, z), flat = b.mode === 'level', paving = b.mode === 'pave';
      for (const [key, {pos, uv, idx}] of Object.entries(b.parts)) {
        const [m, tint] = material(key);
        const bin = groups.get(m) || { p: [], t: [], i: [], rgb: [] };
        groups.set(m, bin);
        const start = bin.p.length / 3;
        for (let i = 0; i < pos.length; i += 3) {
          const X = x + pos[i] * c - pos[i+2] * s, Z = z + pos[i+2] * c + pos[i] * s;
          const y = pos[i+1];
          const floor = paving || b.mode === 'moving' ? 0 : flat && y > 0.2 ? base : height(X, Z);
          bin.p.push(X - ox, y + floor, Z - oz);
          if (tint) bin.rgb.push(tint.r, tint.g, tint.b);
        }
        for (const i of idx) bin.i.push(i + start);
        for (const t of uv) bin.t.push(t);
      }
      if (b.trees) for (const [u, v, ...params] of b.trees) {
        const [X, Z] = world(b.frame, u, v);
        (root.userData.trees ??= []).push([X - ox, Z - oz, ...params]);
      }
    }
    for (const [m, {p, t, i, rgb}] of groups) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(t, 2));
      if (rgb.length) g.setAttribute('color', new T.Float32BufferAttribute(rgb, 3));
      g.setIndex(i);
      g.computeVertexNormals();
      const obj = mesh(root, g, m);
      obj.castShadow = m === local.paint || m === local.glass;
    }
  }
  function zone(frame, range, draw) {
    zones.push({ frame, range, draw, moves: [] });
  }
  function make(z) {
    const { frame, moves } = z, [x, v] = frame;
    const root = z.root = new T.Group(), floor = new T.Group();
    root.position.set(x, 0, v);
    root.name = `Iran Fair · ${x}, ${v}`;
    const objects = [], ground = [];
    function stand(f = frame, mode = 'grade') {
      const b = new Stand(f, mode, legend);
      (mode === 'pave' ? ground : objects).push(b);
      return b;
    }
    function moving(f, u, y, w, draw, tick, level = false) {
      const part = new T.Group(), b = new Stand([0,0,0], 'moving', legend);
      const [X, Z] = world(f, u, w);
      part.position.set(X - x, y + (level ? height(...f) : height(X, Z)), Z - v);
      part.rotation.y = -f[2];
      root.add(part);
      draw(b);
      finish(part, [b], 0, 0);
      moves.push({part, tick, X, Z});
    }
    z.draw(stand, moving);
    finish(floor, ground, x, v);
    groundGroup(floor, x, v, floor.children.map(m => m.material));
    root.add(floor);
    finish(root, objects, x, v);
    scene.add(root);
  }
  function update(x, z, time) {
    let active = false;
    for (const q of zones) {
      const near = (x - q.frame[0]) ** 2 + (z - q.frame[1]) ** 2 < q.range ** 2;
      if (near && !q.root) make(q);
      if (q.root) q.root.visible = near;
      if (!near) continue;
      for (const m of q.moves) if ((m.X - x) ** 2 + (m.Z - z) ** 2 < 95 ** 2) {
        m.tick(m.part, time * 0.001);
        active = true;
      }
    }
    const sky = scene.userData.sky;
    if (local.rooms) local.rooms.emissiveIntensity = sky === 'night' ? 1.15 : sky === 'sunset' ? 0.4 : 0;
    local.bulb.color.setScalar(sky === 'night' ? 1.45 : sky === 'sunset' ? 1 : 0.78);
    return active;
  }
  return { zone, update };
}
