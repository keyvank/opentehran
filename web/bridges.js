import * as T from './vendor/three.module.min.js';
import { Batch, lambert, mats } from './scenery.js';
import { height } from './terrain.js';
import { beam } from './architecture.js';

const length = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const clamp = (x, a, b) => Math.max(a, Math.min(x, b));
const step = 384;
const key = (x, z) => Math.floor(x / step) * 300 + Math.floor(z / step);
export let bridges = [];
let loading;
export function loadBridges() {
  return (loading ??= fetch('/assets/bridges.json')
    .then((r) => r.json())
    .then((data) => {
      bridges = data;
      return data;
    }));
}

export function drawBridges(c, v, highlight) {
  if (!highlight && v.scale > 6) return;
  const radius = Math.hypot(v.w, v.h) * v.scale * 1.35;
  c.save();
  c.lineCap = c.lineJoin = 'round';
  for (const b of bridges) {
    const [x, z] = b.line[0];
    if (Math.abs(x - v.x) > radius + 2000 || Math.abs(z - v.y) > radius + 2000) continue;
    const path = new Path2D();
    for (const p of b.line) path.lineTo(...v.project(...p));
    const width = Math.max(highlight ? 3 : 1.55, Math.min(38, b.width / v.scale));
    c.lineWidth = width + 2.6;
    c.strokeStyle = '#151a24';
    c.stroke(path);
    c.strokeStyle = highlight
      ? { foot: '#65eac5', rail: '#f89aa8', road: '#ffcc61' }[b.kind] || '#e3d5ff'
      : b.kind === 'foot'
        ? '#9db6b3'
        : '#e8e7e1';
    c.lineWidth = width;
    c.stroke(path);
  }
  c.restore();
}

const walkable = (b) => b.kind === 'foot' || b.kind === 'road';
const joint = (p, b) => p.join(':') + ':' + b.layer + ':' + b.kind;

// Connected sections keep their deck altitude through OSM way splits.
// Where survey clearances are missing use nominal layer separations,
// interpolating over the valley instead of copying every dip in the DEM.
export class Overpasses {
  constructor(scene, expressways) {
    this.scene = scene;
    this.expressways = expressways;
    this.cells = new Map();
    this.rendered = new Map();
    mats.deck = lambert(0x98969a, mats.street.map);
    mats.bridgeSide = lambert(0x898784, mats.ground.map);
    mats.bridgeRail = lambert(0x414949);
    mats.bridgeTread = lambert(0xc69b69, mats.walk.map);
    const shared = new Map();
    for (const b of bridges) {
      for (const p of b.line) {
        const id = joint(p, b);
        shared.set(id, (shared.get(id) || 0) + 1);
      }
    }
    for (const b of bridges) {
      const { line, kind, width } = b;
      if (kind === 'road' && expressways?.roads.get(b.id)?.bridge) continue;
      const closed = kind === 'outline';
      const dist = [0];
      for (let i = 1; i < line.length; i++) dist.push(dist[i - 1] + length(line[i - 1], line[i]));
      const L = dist.at(-1);
      const lift = Math.max(1, b.layer) * (kind === 'rail' ? 6.6 : kind === 'foot' ? 5.4 : 5.8);
      const y0 = height(...line[0]),
        y1 = height(...line.at(-1));
      const deckAt = (p, s) => {
        if (closed) return height(...p) + lift;
        const f = s / L;
        return Math.max(height(...p) + lift, y0 + (y1 - y0) * f + lift);
      };
      const segments = [];
      function add(a, b, ya, yb, ramp) {
        const l = length(a, b);
        if (l < 0.05) return;
        segments.push({ a, b, ya, yb, l, ramp, dx: (b[0] - a[0]) / l, dz: (b[1] - a[1]) / l });
      }
      for (let i = 1; i < line.length; i++) {
        const p = line[i - 1],
          q = line[i],
          n = Math.ceil(length(p, q) / 12);
        let a = p,
          ya = deckAt(a, dist[i - 1]);
        for (let j = 1; j <= n; j++) {
          const c = [p[0] + ((q[0] - p[0]) * j) / n, p[1] + ((q[1] - p[1]) * j) / n];
          const yc = deckAt(c, dist[i - 1] + length(p, c));
          add(a, c, ya, yc, false);
          a = c;
          ya = yc;
        }
      }
      if (!closed)
        for (const rev of [false, true]) {
          const p = rev ? line.at(-1) : line[0],
            q = rev ? line.at(-2) : line[1];
          if (shared.get(joint(p, b)) > 1) continue;
          const l = length(p, q) || 1;
          const ramp = lift * (kind === 'foot' ? 2.9 : kind === 'rail' ? 13 : 8.5);
          const end = [p[0] + ((p[0] - q[0]) * ramp) / l, p[1] + ((p[1] - q[1]) * ramp) / l];
          let a = p,
            ya = height(...p) + lift;
          for (let i = 1; i <= 6; i++) {
            const u = i / 6,
              r = [p[0] + (end[0] - p[0]) * u, p[1] + (end[1] - p[1]) * u];
            const yr = height(...r) + lift * (1 - u) + 0.049 * u;
            add(a, r, ya, yr, true);
            a = r;
            ya = yr;
          }
        }
      for (const s of segments) {
        const id = key(...s.a);
        let items = this.cells.get(id);
        if (!items) this.cells.set(id, (items = []));
        items.push({ ...s, bid: b, half: closed ? 0.16 : width / 2 });
      }
    }
  }
  build(items) {
    const batch = new Batch(),
      group = new T.Group();
    for (const { a, b, ya, yb, dx, dz, bid, half, l, ramp } of items) {
      const edge = (x, t, h) => [
        a[0] + x * dx - t * dz,
        ya + (yb - ya) * (x / l) + h,
        a[1] + x * dz + t * dx,
      ];
      function band(key, t0, t1, h0, h1) {
        batch.quad(
          key,
          edge(-0.018, t0, h0),
          edge(l + 0.018, t0, h0),
          edge(l + 0.018, t1, h1),
          edge(-0.018, t1, h1),
          l / 5,
          Math.hypot(t1 - t0, h1 - h0) / 5,
        );
      }
      const foot = bid.kind === 'foot',
        outline = bid.kind === 'outline';
      const nature = bid.id === 327418796 && !ramp;
      if (nature) {
        band('bridgeTread', -half - 0.6, half + 0.6, -4.62, -4.62);
        for (const s of [-1, 1]) {
          const r = s * (half + 0.3);
          for (const y of [-0.42, -3.56, -4.71]) band('rail', r, r, y, y + 0.26);
          for (let d = 0; d < l; d += 4.5) {
            const end = Math.min(d + 4.5, l);
            beam(batch, 'rail', edge(d, r, -0.34), edge(end, r, -4.57), 0.22, 0.28);
            beam(batch, 'rail', edge(end, r, -0.34), edge(d, r, -4.57), 0.22, 0.28);
          }
          for (let d = 0; d < l; d += 0.44) {
            const [x, y, z] = edge(d, s * half, 0.14);
            batch.box('bridgeRail', x, y, z, 0.043, 0.91, 0.044);
          }
        }
        for (const x of [1742, 1842, 1911])
          if (a[0] <= x && b[0] > x) {
            const base = edge((x - a[0]) / dx, 0, -4.78),
              y = height(x, base[2]);
            if (base[1] > y + 1) {
              const fork = y + 0.35 * (base[1] - y);
              batch.box('rail', x, y - 1, base[2], 1.53, fork - y + 1, 1.53);
              for (const i of [-1, 1])
                for (const j of [-1, 1])
                  beam(
                    batch,
                    'rail',
                    [x, fork, base[2]],
                    [x + i * 7, base[1], base[2] + j * 3.4],
                    0.75,
                    0.85,
                  );
            }
          }
      }
      const top = foot ? 'bridgeTread' : bid.kind === 'construction' ? 'bridgeSide' : 'deck';
      band(top, -half, half, 0, 0);
      band('bridgeSide', -half, half, -0.52, -0.52);
      for (const sign of [-1, 1]) {
        const t = sign * half;
        band('bridgeSide', t, t, -0.52, 0.23);
        band('bridgeSide', t, t - 0.13 * sign, 0.23, 0.23);
        if (bid.kind === 'rail') band('iron', sign * 0.71 - 0.07, sign * 0.71 + 0.07, 0.08, 0.08);
        if (outline) continue;
        band('bridgeRail', t, t, 0.96, 1.055);
        band('bridgeRail', t, t, 0.55, 0.603);
        for (let i = 0; i < l; i += 2.6) {
          const [x, y, z] = edge(i, t, 0);
          batch.box('bridgeRail', x, y, z, 0.073, 1.05, 0.073);
        }
        if (bid.kind === 'road') band('lines', t - sign * 0.51, t - sign * 0.38, 0.015, 0.015);
      }
      if (
        !ramp &&
        !nature &&
        !outline &&
        l > 6 &&
        Math.floor((a[0] + a[1]) / 27) !== Math.floor((b[0] + b[1]) / 27)
      ) {
        const y = height(...a);
        const w = foot ? 0.41 : 1.25;
        batch.box('bridgeSide', a[0], y - 1, a[1], w, ya - y + 0.5, w);
      }
    }
    batch.finish(group);
    this.scene.add(group);
    return group;
  }
  update(x, z) {
    this.expressways?.update(x, z);
    const cell = key(x, z);
    if (this.current === cell) return;
    this.current = cell;
    const visible = new Set();
    this.near = [];
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        const id = cell + 300 * i + j,
          items = this.cells.get(id);
        if (!items) continue;
        this.near.push(...items);
        visible.add(id);
        if (!this.rendered.has(id)) this.rendered.set(id, this.build(items));
      }
    for (const [id, m] of this.rendered)
      if (!visible.has(id)) {
        this.scene.remove(m);
        m.children.forEach((c) => c.geometry.dispose());
        this.rendered.delete(id);
      }
  }
  surface(x, z, y, drive, spawn = false, preferred) {
    let best = null,
      delta = Infinity;
    for (const s of this.near || []) {
      if (!walkable(s.bid) || (drive && s.bid.kind !== 'road')) continue;
      const u = x - s.a[0],
        v = z - s.a[1];
      const d = u * s.dx + v * s.dz;
      if (d < -0.08 || d > s.l + 0.08 || Math.abs(u * s.dz - v * s.dx) > s.half + 0.06) continue;
      const deck = s.ya + (s.yb - s.ya) * clamp(d / s.l, 0, 1);
      const error = Math.abs(deck - y);
      if ((spawn || error < (drive ? 0.82 : 0.55)) && error < delta) {
        best = { y: deck, segment: s };
        delta = error;
      }
    }
    if (spawn && best?.segment.bid.kind === 'foot' && !preferred) return best;
    const road = this.expressways?.surface(x, z, y, drive, spawn, preferred);
    if (road && (!best || preferred || Math.abs(road.y - y) < delta)) return road;
    return best;
  }
}
