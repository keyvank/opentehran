import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, Batch } from '../scenery.js';
import { groundGroup, height } from '../terrain.js';
import { Plaza, tau } from '../plaza.js';
import { beam } from '../architecture.js';
import { banks, places, view } from './nahj-plan.js';

const { sin, cos, abs, hypot, PI } = Math;
export const both = [-1, 1];
export const point = (x, z, y = 0) => [x, height(x, z) + y, z];

export function materials() {
  if (mats.nahjWater) return;
  mats.nahjColour = lambert(0xffffff, null, { vertexColors: true });
  mats.nahjStone = lambert(0xd3b694, mats.curb.map);
  mats.nahjPath = lambert(0xc88872, mats.walk.map);
  mats.nahjLed = new T.MeshBasicMaterial({ color: 0x7ad8d5, side: T.DoubleSide });
  const ripples = graphic(512, 512, c => {
    c.fillStyle = '#438781';
    c.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 1650; j++) {
      const x = j * 173.37 % 512, y = j * 215.71 % 512;
      c.fillStyle = ['#24586463', '#c4e1b547', '#2475796b', '#92babd8a'][j % 4];
      for (const dx of x < 42 ? [0, 512] : x > 470 ? [0, -512] : [0]) {
        c.beginPath();
        c.ellipse(x + dx, y, 4 + 30 * sin(j * 3.19) ** 2, 1 + j % 4,
          sin(j) * 0.19, 0, tau);
        c.fill();
      }
    }
    c.lineWidth = 1.8;
    for (let j = 1; j < 175; j++) {
      const x = j * 329.86 % 470, y = j * 98.72 % 512;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + 13, y + sin(j) * 9, x + 23 + j % 16, y);
      c.strokeStyle = '#defcf9a0';
      c.stroke();
    }
  });
  mats.nahjWater = new T.MeshPhongMaterial({
    map: ripples, specular: 0x85e2e8, shininess: 28, side: T.DoubleSide,
    emissive: 0x428da6, emissiveMap: ripples,
  });
}

// Keep foundations, lamp standards and railings upright; only the separate
// land batch is cut at all three families of edges of the terrain triangles.
export class Garden extends Plaza {
  constructor(parent) {
    super({});
    this.parent = parent;
    this.land = new Batch();
    this.cards = [];
    this.motion = [];
  }
  // Merge opaque solid colours (incl. rods and lathed objects) into one draw
  // call. Keep textured and light-emitting materials on their own passes.
  paint(group = this.parent) {
    const colour = { pos: [], idx: [], uv: [], tint: [] };
    for (const [k, p] of Object.entries(this.parts)) {
      const m = mats[k];
      if (!m.isMeshLambertMaterial || m.map || m.transparent || m.emissive.getHex()) continue;
      const n = colour.pos.length / 3;
      for (const i of p.idx) colour.idx.push(n + i);
      for (const v of p.pos) colour.pos.push(v);
      for (const v of p.uv) colour.uv.push(v);
      for (let i = 0; i < p.pos.length; i += 3)
        colour.tint.push(m.color.r, m.color.g, m.color.b);
      delete this.parts[k];
    }
    if (colour.pos.length) this.parts.nahjColour = colour;
    this.finish(group);
    for (const m of group.children)
      if (m.material === mats.nahjColour || m.material === mats.nahjStone) m.castShadow = true;
  }
  panel(x, y, z, w, fa, en, yaw = 0, colour = '#095758') {
    const d = w / 2, h = d * 0.28;
    const p = (a, v, t) => [x + a * cos(yaw) + t * sin(yaw), y + v, z - a * sin(yaw) + t * cos(yaw)];
    beam(this, 'umber', p(-d - 0.07, 0, 0), p(d + 0.07, 0, 0), 0.105, 2 * h + 0.14);
    beam(this, 'light', p(-d, h + 0.06, 0.075), p(d, h + 0.06, 0.075), 0.055, 0.034);
    this.cards.push({ fa, en, colour, corners: [
      p(-d, -h, 0.063), p(d, -h, 0.063), p(d, h, 0.063), p(-d, h, 0.063),
    ] });
  }
  sign(x, z, fa, en, yaw = 0, w = 3.65) {
    const y = height(x, z);
    for (const s of both) {
      const a = x + s * w * 0.39 * cos(yaw), b = z - s * w * 0.39 * sin(yaw);
      this.rod('slate', point(a, b, -0.15), [a, y + 2.45, b], 0.061, 0.061, 5);
    }
    this.panel(x, y + 2, z, w, fa, en, yaw);
    this.land.floor('lampPool', x, z, 7, 7, 0.195);
  }
  close() {
    const g = new T.Group();
    this.parent.add(g);
    this.land.finish(g);
    groundGroup(g, 0, 0, Object.keys(this.land.parts).map(k => mats[k]));
    this.paint();
    if (this.cards.length) {
      // One bilingual sign sheet per reach; UVs inset from each divider.
      const n = this.cards.length;
      const map = graphic(512, 144 * n, c => {
        c.textBaseline = 'middle';
        c.textAlign = 'center';
        for (const [i, { fa, en, colour }] of this.cards.entries()) {
          const v = i * 144;
          c.fillStyle = colour;
          c.fillRect(0, v, 512, 144);
          c.fillStyle = '#f3bd63';
          c.fillRect(7, v + 8, 6, 128);
          c.fillRect(499, v + 8, 6, 128);
          c.fillStyle = '#fff9e7';
          c.font = 'bold 53px Vazir';
          c.fillText(fa, 256, v + 46, 462);
          c.font = 'bold 34px Inter';
          c.fillText(en, 256, v + 108, 465);
        }
      });
      const q = new Batch(), group = new T.Group();
      for (const [i, { corners }] of this.cards.entries()) {
        q.quad('light', ...corners);
        const t = 1 - (i + 0.015) / n, d = 1 - (i + 0.985) / n;
        q.parts.light.uv.splice(-8, 8, 0, d, 1, d, 1, t, 0, t);
      }
      q.finish(group);
      group.children[0].material = new T.MeshBasicMaterial({ map });
      this.parent.add(group);
    }
  }
  lantern(x, z, high = 4) {
    const y = height(x, z);
    this.lathe('slate', x, z, y,
      [[0.2, -0.14], [0.16, 0.38], [0.082, 0.53], [0.056, high], [0.29, high + 0.09]], 6);
    this.lathe('light', x, z, y + high, [[0.22, 0.07], [0.32, 0.38]], 6);
    this.lathe('teal', x, z, y + high, [[0.42, 0.38], [0.08, 0.58], [0, 0.73]], 6);
    this.land.floor('lampPool', x, z, 13, 13, 0.175);
  }
  seat(x, z, angle = 0) {
    const p = (u, v, h) => [x + u * cos(angle) - v * sin(angle), height(x, z) + h,
      z + v * cos(angle) + u * sin(angle)];
    for (const s of both) {
      this.rod('iron', p(s * 0.81, 0, -0.48), p(s * 0.81, 0, 0.5), 0.062, 0.062, 4);
      this.rod('iron', p(s * 0.81, -0.18, 0.46), p(s * 0.81, -0.31, 1), 0.035, 0.035, 4);
    }
    for (const v of [-0.19, 0, 0.19]) beam(this, 'earth', p(-1, v, 0.51), p(1, v, 0.51), 0.16, 0.07);
    for (const h of [0.76, 0.94]) beam(this, 'bronze', p(-1, -0.255, h), p(1, -0.255, h), 0.085, 0.13);
    this.land.floor('shadow', x, z, 3.5, 2.1, 0.155);
  }
  blooms(x, z, size = 1.6, tone = 'rose') {
    const h = height(x, z);
    this.lathe('nahjStone', x, z, h, [[size * 0.84, -0.76], [size, 0.31], [size * 0.92, 0.37]], 10, 0.61);
    this.disc('leaf', x, z, h + 0.34, size * 0.93, size * 0.54, 0.09, 10);
    for (let i = 0; i < 36; i++) {
      const r = size * 0.15 * Math.sqrt(i), u = x + r * cos(i * 2.4), v = z + r * sin(i * 2.4) * 0.55;
      const y = h + 0.61 + 0.08 * cos(i * 17);
      for (const s of both)
        this.quad(i % 5 ? tone : 'ivory', [u - 0.13, y, v + s * 0.12], [u - 0.04, h + 0.42, v],
          [u + 0.04, h + 0.42, v], [u + 0.13, y, v - s * 0.12]);
    }
  }
  shelter(x, z, r = 3.4) {
    const y = height(x, z) + 3.55;
    this.land.floor('pavers', x, z, r * 2, r * 2, 0.087, 3);
    const p = (a, h, s = 1) => [x + r * cos(a) * s, y + h, z + r * sin(a) * s];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * PI / 4, u = a + PI / 4;
      const [m, , n] = p(a, 0, 0.86);
      this.rod('earth', point(m, n, -0.12), p(a, 0, 0.86), 0.119, 0.095, 6);
      this.rod('umber', p(a, -0.65, 0.86), p(u, -0.04, 0.86), 0.065, 0.065, 4);
      beam(this, 'umber', p(a, 0), p(u, 0), 0.15, 0.18);
      this.quad(i % 2 ? 'teal' : 'rail', p(a, 0), p(u, 0), p(u, 1.38, 0.04), p(a, 1.38, 0.04));
      this.rod('bronze', p(a, 0), p(a, 1.4, 0.04), 0.044, 0.044, 4);
    }
    this.lathe('light', x, z, y, [[0, -0.61], [0.28, -0.36], [0, 0]], 8);
    this.land.floor('lampPool', x, z, 11, 11, 0.173);
    for (const s of both) this.seat(x + s * r * 0.53, z, s * PI / 2);
  }
}

// Arrival sight lines and the narrow ramp axes need to be free of foliage.
const clearings = places.map(([, , x, z]) => {
  const { p: [a, b], heading } = view([x, z]);
  return [a, b, sin(heading), -cos(heading)];
});
function open(x, z) {
  return !clearings.some(([u, v, c, s]) => {
    if (abs(z - v) > 46 || abs(x - u) > 46) return false;
    const d = (x - u) * c + (z - v) * s;
    return d > -4 && d < 44 && abs((z - v) * c - (x - u) * s) < 3.2 + d * 0.22;
  });
}

function boulder(b, x, z, r, seed) {
  const p = (i, k, h) => [x + r * k * cos(i * tau / 5 + seed),
    height(x, z) + r * h, z + r * k * sin(i * tau / 5 + seed) * 0.76];
  for (let j = 0; j < 5; j++) {
    const key = seed < 0.6 ? 'cast' : 'nahjStone';
    b.quad(key, p(j, 1, -0.38), p(j + 1, 1, -0.38), p(j + 1, 0.61, 0.44), p(j, 0.61, 0.44));
    b.quad(key, p(j, 0.61, 0.44), p(j + 1, 0.61, 0.44), p(0, 0.18, 0.72), p(0, 0.18, 0.72));
  }
}

function tuft(b, x, z, seed) {
  const y = height(x, z);
  for (let j = 0; j < 9; j++) {
    const a = j * 2.4, u = x + cos(a) * 0.32, v = z + sin(a) * 0.32;
    const hi = y + 0.38 + seed * 0.52 + 0.31 * sin(j);
    b.quad(j % 4 ? 'leaf' : 'green', [u - 0.077, y - 0.18, v], [u + 0.077, y - 0.18, v],
      [u + cos(a) * 0.33, hi, v + sin(a) * 0.33], [u + cos(a) * 0.31, hi - 0.12, v + sin(a) * 0.31]);
  }
}

// Continuous water UVs run along the valley, independent of how often the
// source way splits. Unlike a planar water mesh this hugs steep DEM cuts.
export function river(b, id) {
  const line = banks[id], wide = id >= 7, natural = id < 4;
  let state = 3803 + id;
  const rand = () => (state = (state * 16807) % 2147483647) / 2147483647;
  let next = line[0][0] + 2, count = 0;
  for (let j = 1; j < line.length; j++) {
    const a = line[j - 1], q = line[j], span = q[0] - a[0];
    const strip = (key, l, r, u, v, y, scale) =>
      b.land.quad(key, [l,y,a[0]], [r,y,a[0]], [v,y,q[0]], [u,y,q[0]], (r - l) / scale, span / scale);
    strip('nahjWater', a[1], a[2], q[1], q[2], 0.072, 8);
    const uv = b.land.parts.nahjWater.uv;
    for (let i = uv.length - 7; i < uv.length; i += 2) uv[i] += a[0] / 8;
    for (const s of both) {
      const i = s < 0 ? 1 : 2;
      const band = (key, t, w, y, scale = 3) =>
        strip(key, a[i] + t * s, a[i] + (t + w) * s, q[i] + t * s, q[i] + (t + w) * s, y, scale);
      band('nahjStone', -0.08, natural ? 1.6 : 1.23, 0.08);
      // Do not lay promenades on top of the parking roads at the north kink.
      if (id === 4 && (s < 0 && a[0] >= -6742 || a[0] >= -6534)) continue;
      if (natural && (id === 0 || (id === 1 && s < 0) || (id === 2 && s > 0))) continue;
      if (id === 5 && a[0] < -6446 && s > 0) continue;
      band('walk', 1.19, wide ? 5.3 : 3.4, 0.096, 4);
      band('pavers', 1.19, 0.55, 0.112);
      if (wide) band('nahjPath', 4.55, 1.93, 0.11);
      if (!natural) {
        const rail = (d, h) => {
          const t = d / span;
          return point(a[i] + (q[i] - a[i]) * t + 1.04 * s, a[0] + d, h);
        };
        const steps = Math.ceil(span / 4);
        for (let k = 0; k < steps; k++) {
          const start = k * span / steps, end = (k + 1) * span / steps;
          // Narrow sections of railing alternate with open stone landings.
          if (Math.floor((a[0] + start) / 12) % 3 === 0) continue;
          for (const h of [0.54, 0.95]) beam(b, h > 0.6 ? 'bronze' : 'rail',
            rail(start, h), rail(end, h), 0.075, 0.073);
          b.rod('rail', rail(start, -0.1), rail(start, 0.98), 0.057, 0.048, 4);
        }
      }
    }
    for (; next < q[0]; next += 2 + rand() * 1.7, count++) {
      const t = (next - a[0]) / span;
      for (const s of both) {
        const i = s < 0 ? 1 : 2, x = a[i] + t * (q[i] - a[i]);
        const low = x - s * rand() * 0.55;
        boulder(b, low, next, 0.27 + rand() * 0.57, rand());
        if (rand() > 0.48) tuft(b, x + 0.28 * s, next + 0.42, rand());
        if (id === 0 || id === 4 && next > -6750 || id === 5 && next < -6430) continue;
        if (id === 1 && s === 1 && next > -8740 || id === 2 && s === 1) continue;
        if (wide && next > -5170 && next < -5014 && s > 0) continue;
        if (id === 6 && next < -5992 && next > -6051 && s < 0) continue;
        const m = x + s * (wide ? 8.3 : 6.05);
        if (!open(m, next) || next > -6313 && next < -6240) continue;
        if (!natural && count % 11 === 0) b.lantern(m, next, 3.7);
        else if (!natural && count % 17 === 0) b.seat(m, next, s * PI / 2);
        else if (count % 5 === 1) b.land.tree(m, next, 4.5 + rand() * 5, rand() > 0.77 ? 'cypress' : 'plane');
        else if (count % 5 === 0) b.land.tree(m + 0.5 * s, next, 1 + rand() * 1.4, 'hedge');
      }
      if (count % 7 === 0) {
        const x = (a[1] + a[2] + t * (q[1] + q[2] - a[1] - a[2])) / 2;
        for (let k = 0; k < 3; k++) {
          const u = x + (rand() - 0.5) * (wide ? 9 : 3);
          boulder(b, u, next, 0.36 + rand() * 0.75, rand());
          b.land.floor('spray', u, next + 0.32, 0.62, 0.13, 0.1);
        }
      }
    }
  }
}

// Selected upper terraces from the footway network. The coloured edge follows
// the same mitred joins as the paving, even through the tight switchbacks.
export function walk(b, path, cycle = false, planted = true) {
  let edge, next = 7, count = 0;
  const dir = (a, q) => Math.atan2(q[1] - a[1], q[0] - a[0]);
  for (let i = 0; i < path.length; i++) {
    const a = path[i - 1], p = path[i], q = path[i + 1];
    const u = a ? dir(a, p) : dir(p, q), v = q ? dir(p, q) : u;
    const w = Math.max(0.58, 1 + cos(v - u)), dx = -(sin(u) + sin(v)) / w, dz = (cos(u) + cos(v)) / w;
    const tip = (t, y) => [p[0] + t * dx, y, p[1] + t * dz];
    if (edge) {
      const len = hypot(p[0] - a[0], p[1] - a[1]);
      const band = (key, l, r, y) => b.land.quad(key, edge(l, y), tip(l, y), tip(r, y), edge(r, y),
        len / 3, (r - l) / 3);
      band('sidewalk', -2.35, 2.35, 0.071);
      band('pavers', -2.37, -1.96, 0.082);
      band(cycle ? 'nahjPath' : 'pavers', cycle ? 0.08 : 1.96, 2.37, 0.082);
      if (cycle) band('lines', 0, 0.12, 0.094);
      for (; planted && next < len; next += 11.6, count++) {
        for (const s of both) {
          const d = 3.28 + 0.55 * sin(count * 31);
          const x = a[0] + next * cos(u) - s * d * sin(u), z = a[1] + next * sin(u) + s * d * cos(u);
          if (!open(x, z)) continue;
          if (s > 0 && !(count % 4)) b.lantern(x, z);
          else if (s < 0 && count % 6 === 1) b.seat(x, z, u);
          else b.land.tree(x, z, 6.9 + 1.8 * cos(x), s < 0 ? 'cypress' : count % 3 ? 'plane' : 'cedar');
        }
      }
      next -= len;
    }
    edge = tip;
  }
}
