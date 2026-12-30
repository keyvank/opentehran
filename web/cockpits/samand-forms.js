import * as T from '../vendor/three.module.min.js';

export const rad = Math.PI / 180;
const tau = Math.PI * 2;
const white = 0xffffff;

// Coordinates on the tooling drawings are in mm. Keep a single set of
// vertices per finish, with local UVs and the mould's baked occlusion.
export class Forms {
  matrix = new T.Matrix4();
  parts = new Map();
  at(x, y, z, rx, ry, rz, build) {
    const saved = this.matrix;
    this.matrix = saved.clone().multiply(
      new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz)).setPosition(x, y, z),
    );
    build();
    this.matrix = saved;
  }
  // Sample returns local x,y,z, light factor and optionally a texture coordinate.
  skin(mat, hex, nx, ny, sample, wrap = false) {
    if (!this.parts.has(mat)) this.parts.set(mat, { xyz: [], colors: [], uv: [], triangles: [] });
    const { xyz, colors, uv, triangles } = this.parts.get(mat);
    const base = xyz.length / 3, stride = wrap ? nx : nx + 1;
    const c = new T.Color(hex), p = new T.Vector3();
    for (let j = 0; j <= ny; j++) {
      for (let i = 0; i < stride; i++) {
        const [x, y, z, shade = 1, s = x + z * 0.41, t = y - z * 0.83] = sample(i / nx, j / ny, i, j);
        p.set(x, y, z).applyMatrix4(this.matrix);
        xyz.push(p.x, p.y, p.z);
        colors.push(c.r * shade, c.g * shade, c.b * shade);
        uv.push(s, t);
        if (j === ny || i === nx) continue;
        const a = base + j * stride + i, b = wrap && i === stride - 1 ? a - i : a + 1;
        triangles.push(a, b, b + stride, a, b + stride, a + stride);
      }
    }
  }
  // Loft a series of rounded profiles, back to front. The optional shape
  // function warps the *whole* pressing (including crown and rolled edge).
  pad(mat, hex, x, y, z, w, h, depth, corner, bevel, shape, steps = 4) {
    const b = Math.min(bevel, depth * 0.49, w * 0.48, h * 0.48);
    const r = Math.min(Math.max(corner, b), w / 2, h / 2);
    const edge = [
      [b, -depth, 0.32], [b * 0.2, -depth + b * 0.35, 0.58], [0, -depth + b, 0.77],
      [0, -b, 0.86], [b * 0.24, -b * 0.29, 0.97], [b, 0, 1],
    ];
    const rows = shape ? 7 : 1;
    for (let i = 1; i <= rows; i++) edge.push([b, 0, 1, 1 - i / rows]);
    // Include intermediate stations along straight edges on curved panels;
    // otherwise the corners alone define the front surface.
    const flat = shape ? Math.ceil(Math.max(w, h) / 68) : 1, count = steps + flat;
    this.skin(mat, hex, 4 * count, edge.length - 1, (u, v, i, j) => {
      const [inset, dz, light, k = 1] = edge[j];
      const q = Math.floor(i / count), t = i % count, a = (q + Math.min(t / steps, 1)) * Math.PI / 2;
      const walk = 1 - 2 * Math.max(0, t - steps) / flat;
      const px = k * ((q === 0 || q === 3 ? 1 : -1) * (q % 2 ? 1 : walk) * (w / 2 - r) + (r - inset) * Math.cos(a));
      const py = k * ((q < 2 ? 1 : -1) * (q % 2 ? walk : 1) * (h / 2 - r) + (r - inset) * Math.sin(a));
      const [dx, dy, d, f = 1] = shape ? shape(px, py, dz) : [px, py, dz];
      return [x + dx, y + dy, z + d, light * f];
    }, true);
  }
  // Turned parts with radius, axial offset and light factor per station.
  turn(mat, hex, x, y, z, profile, n = 24) {
    this.skin(mat, hex, n, profile.length - 1, (u, v, i, j) => {
      const [r, d, k = 1] = profile[j];
      return [x + Math.cos(tau * u) * r, y + Math.sin(tau * u) * r, z + d, k];
    }, true);
  }
  rod(mat, hex, a, b, r, n = 10) {
    const start = new T.Vector3(...a), dir = new T.Vector3(...b).sub(start);
    const saved = this.matrix;
    const rot = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), dir.clone().normalize());
    this.matrix = saved.clone().multiply(new T.Matrix4().makeRotationFromQuaternion(rot).setPosition(start));
    const d = dir.length();
    this.turn(mat, hex, 0, 0, 0, [[0, 0], [r, 0], [r, d], [0, d]], n);
    this.matrix = saved;
  }
  print(mat, rect, x, y, z, w, h, tint = white) {
    const [left, top, width, height] = rect;
    const canvas = mat.map.image;
    this.skin(mat, tint, 1, 1, (u, v) => [
      x + w * (u - 0.5), y + h * (v - 0.5), z, 1,
      (left + u * width) / canvas.width, 1 - (top + (1 - v) * height) / canvas.height,
    ]);
  }
  finish(bake) {
    const result = new T.Group();
    for (const [material, { xyz, colors, uv, triangles }] of this.parts) {
      if (bake && !material.isMeshBasicMaterial) {
        for (let i = 0; i < xyz.length; i += 3) {
          const value = bake(xyz[i], xyz[i + 1], xyz[i + 2]);
          colors[i] *= value;
          colors[i + 1] *= value;
          colors[i + 2] *= value;
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
      g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      g.setIndex(triangles);
      g.computeVertexNormals();
      result.add(new T.Mesh(g, material));
    }
    this.parts.clear();
    return result;
  }
}

// A small tile of embossed vinyl, and swirled, lacquered imitation burr
// walnut. Both are sampled in millimetres, including across component seams.
function grain(wood) {
  let seed = 4971;
  const random = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  const lattice = Float32Array.from({ length: 256 * 256 }, () => random() - 0.5);
  const at = (x, y) => lattice[(y & 255) * 256 + (x & 255)];
  function noise(x, y) {
    const i = Math.floor(x), j = Math.floor(y);
    let s = x - i, t = y - j;
    s *= s * (3 - 2 * s);
    t *= t * (3 - 2 * t);
    return (at(i, j) * (1 - s) + at(i + 1, j) * s) * (1 - t)
      + (at(i, j + 1) * (1 - s) + at(i + 1, j + 1) * s) * t;
  }
  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  const size = wood ? 384 : 256;
  canvas.width = canvas.height = size;
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const offset = (y * size + x) * 4;
      if (wood) {
        const u = x * 0.068, v = y * 0.105;
        const a = noise(u * 0.58, v * 0.63) * 1.8 + 0.36 * noise(u * 2, v * 2);
        const b = noise(u + a, v + 1.7 * a);
        const fine = noise(u * 4 + b * 2, v * 5 + a);
        const ring = Math.sin(20 * b + 3 * a + fine * 2) * 0.15;
        const level = b * 1.5 + 0.62 * fine + a * 0.24 + ring + random() * 0.2;
        image.data[offset] = 146 + level * 93;
        image.data[offset + 1] = 65 + level * 61;
        image.data[offset + 2] = 28 + level * 24;
      } else {
        const h = Math.abs(noise(x * 0.28, y * 0.4) + (random() - 0.5) * 0.15);
        const value = 208 + 17 * Math.min(1, h * 5) + 7 * random() + 5 * noise(x * 0.1, y * 0.08);
        image.data[offset] = image.data[offset + 1] = image.data[offset + 2] = value;
      }
      image.data[offset + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.setScalar(1 / (wood ? 285 : 77));
  map.anisotropy = 4;
  return map;
}

export function finishes() {
  const std = (roughness, metalness = 0, extras = {}) => new T.MeshStandardMaterial({
    side: T.DoubleSide, vertexColors: true, roughness, metalness, ...extras,
  });
  const relief = grain(false);
  const vinyl = std(0.418, 0, { map: relief, bumpMap: relief, bumpScale: 0.00115 });
  const burl = std(0.17, 0.12, { map: grain(true) });
  const trim = std(0.49), metal = std(0.24, 0.71), cloth = std(0.95, 0, { map: relief });
  const matte = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
  return { vinyl, burl, trim, metal, cloth, matte };
}
