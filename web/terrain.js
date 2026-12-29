import * as T from './vendor/three.module.min.js';
import { levelLake } from './chitgar-plan.js';
import { miladTerrace } from './milad-plan.js';

// The terrain mesh and CPU sampler use identical SW–NE diagonals. Retain
// relative Y around the plaza so centimetre-sized details keep their precision.
const W = 1921,
  H = 1521,
  CELL = 32;
let field,
  loading,
  datum = 0;
export function loadTerrain() {
  return (loading ??= fetch('/assets/terrain.bin')
    .then((r) => r.arrayBuffer())
    .then((buf) => {
      const raw = new Uint16Array(buf);
      if (raw.length !== W * H) throw Error('Invalid terrain grid');
      for (let i = 0; i < raw.length; i++) if (i % W) raw[i] += raw[i - 1];
      datum = raw[761 * W + 785] / 10;
      field = Float32Array.from(raw, (n) => n / 10 - datum);
      miladTerrace(field, W, CELL);
      return levelLake(field, W, CELL);
    }));
}
export function height(x, z) {
  if (!field) return 0;
  const u = Math.max(0, Math.min(W - 1.00001, x / CELL + 960));
  const v = Math.max(0, Math.min(H - 1.00001, z / CELL + 760));
  const i = Math.floor(u),
    j = Math.floor(v),
    t = j * W + i;
  const s = u - i,
    r = v - j;
  if (s + r <= 1) return field[t] * (1 - s - r) + s * field[t + 1] + r * field[t + W];
  return field[t + W + 1] * (s + r - 1) + (1 - s) * field[t + W] + (1 - r) * field[t + 1];
}
export const elevation = (x, z) => height(x, z) + datum;

export function terrainMesh(scene, material) {
  const d = 3072,
    n = d / CELL;
  const g = new T.PlaneGeometry(d, d, n, n);
  g.rotateX(-Math.PI / 2);
  const { uv, position: p } = g.attributes;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 4, -p.getZ(i) / 4);
  const m = new T.Mesh(g, material);
  m.receiveShadow = true;
  scene.add(m);
  return (x, z) => {
    m.position.set(x, 0, z);
    for (let i = 0; i < p.count; i++) p.setY(i, height(x + p.getX(i), z + p.getZ(i)));
    p.needsUpdate = true;
    g.computeVertexNormals();
    g.computeBoundingSphere();
  };
}

// Split surface triangles on every grid edge, including the diagonal.
// Simply lifting the three corners makes long roads float above valleys or
// disappear into slopes. Interpolate UVs at every cut to keep paint aligned.
function split(poly, axis, c) {
  const value = (p) => (axis === 0 ? p[0] : axis === 1 ? p[2] : p[0] + p[2]);
  const lower = [],
    upper = [];
  let a = poly.at(-1),
    d = value(a) - c;
  for (const b of poly) {
    const e = value(b) - c;
    if ((d < 0 && e > 0) || (d > 0 && e < 0)) {
      const t = d / (d - e),
        q = a.map((n, j) => n + (b[j] - n) * t);
      lower.push(q);
      upper.push(q);
    }
    if (e <= 0) lower.push(b);
    if (e >= 0) upper.push(b);
    a = b;
    d = e;
  }
  return [lower, upper];
}

export function drape(g, ox = 0, oz = 0, sample = height) {
  const { position: p, uv } = g.attributes;
  const vertices = [],
    tex = [],
    idx = [],
    indices = g.index.array;
  function emit(poly) {
    if (poly.length < 3) return;
    const start = vertices.length / 3;
    for (const [x, y, z, u, v] of poly) {
      vertices.push(x - ox, y + sample(x, z), z - oz);
      tex.push(u, v);
    }
    for (let i = 2; i < poly.length; i++) idx.push(start, start + i - 1, start + i);
  }
  function slice(poly, axis) {
    if (poly.length < 3) return;
    if (axis === 3) return emit(poly);
    let min = Infinity,
      max = -Infinity;
    for (const p of poly) {
      const n = axis === 0 ? p[0] : axis === 1 ? p[2] : p[0] + p[2];
      min = Math.min(min, n);
      max = Math.max(max, n);
    }
    for (let cut = (Math.floor((min + 1e-5) / CELL) + 1) * CELL; cut < max - 1e-5; cut += CELL) {
      const [a, b] = split(poly, axis, cut);
      slice(a, axis + 1);
      poly = b;
    }
    slice(poly, axis + 1);
  }
  const point = (i) => [p.getX(i) + ox, p.getY(i), p.getZ(i) + oz, uv.getX(i), uv.getY(i)];
  for (let i = 0; i < indices.length; i += 3)
    slice([point(indices[i]), point(indices[i + 1]), point(indices[i + 2])], 0);
  g.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(tex, 2));
  g.setIndex(idx);
  g.deleteAttribute('normal');
  g.computeVertexNormals();
  g.boundingSphere = null;
}

export function groundGroup(group, ox, oz, draped) {
  group.traverse((m) => {
    if (!m.isMesh || m.isInstancedMesh) return;
    if (m.position.lengthSq() > 0) {
      m.position.y += height(ox + m.position.x, oz + m.position.z);
    } else if (draped.includes(m.material)) {
      drape(m.geometry, ox, oz);
    } else {
      const p = m.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + height(p.getX(i) + ox, p.getZ(i) + oz));
      p.needsUpdate = true;
      m.geometry.computeVertexNormals();
      m.geometry.boundingSphere = null;
    }
  });
}
