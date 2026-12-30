// The X100 mouldings are modelled in millimetres. Keep the tooling dimensions
// here; only the outer assembly is scaled into the scene's metre coordinates.
import * as T from '../vendor/three.module.min.js';
import { BodyBatch } from '../garage/batch.js';

export const tau = 2 * Math.PI;
export const mix = (a, b, t) => a + (b - a) * t;
export const bell = x => Math.exp(-x * x);

export function canvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// Embossed, irregular cells rather than white noise: moulded dash vinyl and
// the coarser integral-skin foam on the steering wheel use different scales.
function grain() {
  const n = 256, count = 64, heights = new Float32Array(n * n);
  let seed = 131;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const point = Array.from({ length: count ** 2 }, () => [random(), random(), random()]);
  const index = (x, y) => (x & 255) + n * (y & 255);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let d1 = 10, d2 = 10, h = 0;
    const u = x / 4, v = y / 4;
    for (let j = Math.floor(v) - 1; j <= Math.floor(v) + 1; j++)
      for (let i = Math.floor(u) - 1; i <= Math.floor(u) + 1; i++) {
        const [px, py, z] = point[(i & 63) + count * (j & 63)];
        const d = (u - i - px) ** 2 + (v - j - py) ** 2;
        if (d < d1) {
          d2 = d1; d1 = d; h = z;
        } else if (d < d2) d2 = d;
      }
    heights[index(x, y)] = Math.min(1, (d2 - d1) * 2.8) * 0.62 + h * 0.26 + random() * 0.12;
  }
  function tile(normal) {
    const t = canvas(n, n, c => {
      const im = c.createImageData(n, n), a = im.data;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const i = index(x, y), k = i * 4;
        if (normal) {
          a[k] = 128 + (heights[index(x - 1, y)] - heights[index(x + 1, y)]) * 88;
          a[k + 1] = 128 + (heights[index(x, y + 1)] - heights[index(x, y - 1)]) * 88;
          a[k + 2] = 250;
        } else {
          a[k] = a[k + 1] = a[k + 2] = 203 + heights[i] * 53;
        }
        a[k + 3] = 255;
      }
      c.putImageData(im, 0, 0);
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    if (normal) t.colorSpace = T.NoColorSpace;
    return t;
  }
  return { map: tile(false), normalMap: tile(true) };
}

export function finish(mat, color = 0xffffff) {
  mat.vertexColors = true;
  mat.side = T.DoubleSide;
  return { mat, color: new T.Color(color) };
}

export function surfaces() {
  const texture = grain();
  const pbr = (roughness, options) => new T.MeshStandardMaterial({ roughness, ...options });
  const vinyl = pbr(0.58, { ...texture, normalScale: new T.Vector2(0.65, 0.65) });
  const foam = pbr(0.38, texture);
  const abs = pbr(0.57), matte = pbr(0.94), shiny = pbr(0.29);
  const metal = pbr(0.32, { metalness: 0.63 });
  const soft = canvas(128, 128, c => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [t, a] of [[0, 0.93], [0.56, 0.77], [0.76, 0.37], [0.9, 0.09], [1, 0]])
      g.addColorStop(t, `rgba(10,6,3,${a})`);
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  return {
    dash: finish(vinyl, 0xaaa9a5), lower: finish(vinyl, 0x949390),
    trim: finish(vinyl, 0x666666), door: finish(vinyl, 0x9b9b99),
    wheel: finish(foam, 0x43403d), horn: finish(foam, 0x514d49),
    liner: finish(vinyl, 0xbfb8ab), carpet: finish(vinyl, 0x313236),
    seam: finish(matte, 0x100f10), felt: finish(matte, 0x242424),
    well: finish(abs, 0x212327), dark: finish(abs, 0x302f2e),
    satin: finish(abs, 0x4a4948), grip: finish(shiny, 0x282728),
    light: finish(abs, 0xb9b6b0), red: finish(abs, 0xb22c19),
    silver: finish(metal, 0xdfdad1), steel: finish(metal, 0x686665),
    white: finish(shiny, 0xe9e9e3),
    shadow: finish(new T.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false })),
  };
}

// Two orthographic light charts for the static trim. The door cards share
// the second one. A soft field for each recess plus the falloff below the
// window line gives the sunlit brow and shaded footwells a common exposure.
function occlusion() {
  const map = canvas(1536, 1536, (c, w, h) => {
    c.fillStyle = 'white';
    c.fillRect(0, 0, w, h);
    function shade(x, y, rx, ry, a, reach = 0.5) {
      c.save();
      c.translate(x, y);
      c.scale(rx, ry);
      const gradient = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      gradient.addColorStop(0, `rgba(0,0,0,${a})`);
      gradient.addColorStop(reach, `rgba(0,0,0,${a * 0.86})`);
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = gradient;
      c.fillRect(-1, -1, 2, 2);
      c.restore();
    }
    function falloff(from, to, end) {
      const gradient = c.createLinearGradient(0, from, 0, to);
      gradient.addColorStop(0, '#fff');
      gradient.addColorStop(0.37, '#ccc');
      gradient.addColorStop(1, end);
      c.fillStyle = gradient;
      c.fillRect(-1000, from, 2500, to - from);
    }
    c.save();
    c.translate(405, 0);
    falloff(218, 940, '#393939');
    shade(0, 442, 280, 230, 0.42);
    shade(0, 299, 203, 140, 0.41);
    shade(0, 416, 128, 172, 0.63);
    shade(0, 700, 318, 237, 0.75);
    shade(767, 656, 349, 255, 0.74);
    shade(360, 628, 225, 148, 0.59);
    for (const x of [-362, 1086]) shade(x, 388, 95, 327, 0.63);
    for (const x of [214, 509]) shade(x, 470, 43, 230, 0.42);
    shade(727, 355, 310, 18, 0.65);
    shade(718, 418, 62, 33, 0.65);
    for (const x of [-282, 306, 417, 1002]) shade(x, 318, 70, 56, 0.42);
    shade(364, 226, 127, 44, 0.52);
    shade(361, 356, 185, 13, 0.55);
    c.restore();
    c.translate(866, 690);
    falloff(223, 846, '#464646');
    shade(-660, 542, 360, 392, 0.81);
    shade(-113, 532, 493, 166, 0.59);
    shade(-139, 487, 245, 58, 0.72);
    shade(-305, 396, 84, 55, 0.48);
    shade(-438, 677, 244, 139, 0.71);
  });
  map.colorSpace = T.NoColorSpace;
  map.channel = 1;
  return map;
}

// Rounded rectangle perimeter, running CCW from the right-hand shoulder.
export function outline(i, n, w, h, r) {
  const k = n + 1, corner = Math.floor(i / k) % 4;
  const a = (corner + (i % k) / n) * tau / 4;
  const rad = Math.min(Array.isArray(r) ? r[corner >> 1] : r, w / 2, h / 2);
  return [
    (corner === 0 || corner === 3 ? 1 : -1) * (w / 2 - rad) + Math.cos(a) * rad,
    (corner < 2 ? 1 : -1) * (h / 2 - rad) + Math.sin(a) * rad,
  ];
}

// Bake local frames into the static batches, recording occlusion and colour
// per vertex so different shades of the same plastic cost a single draw.
export class Forms extends BodyBatch {
  frame = new T.Matrix4();
  chart = '';

  at(x, y, z, rx, ry, rz, build) {
    const prev = this.frame;
    const local = new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz));
    this.frame = prev.clone().multiply(local.setPosition(x, y, z));
    build();
    this.frame = prev;
  }

  put(paint, g, shade = 1) {
    const { mat, color } = paint;
    const colors = this.part(mat).colors ??= [];
    const { position, ao } = g.attributes;
    for (let i = 0; i < position.count; i++) {
      const f = shade * (ao ? ao.getX(i) : 1);
      colors.push(color.r * f, color.g * f, color.b * f);
    }
    this.add(mat, g.applyMatrix4(this.frame));
    if (this.chart && mat.isMeshStandardMaterial) {
      const uv = this.part(mat).lighting ??= [];
      const side = this.chart === 'door';
      for (let i = 0; i < position.count; i++) {
        const x = side ? position.getZ(i) + 866 : position.getX(i) + 405;
        const y = side ? 690 - position.getY(i) : -position.getY(i);
        if (this.chart === 'neutral') uv.push(0, 1);
        else uv.push(x / 1536, 1 - y / 1536);
      }
    }
  }

  finish() {
    const group = super.finish();
    let map;
    for (const m of group.children) {
      const { colors, lighting } = this.part(m.material);
      m.geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
      if (lighting) {
        m.geometry.setAttribute('uv1', new T.Float32BufferAttribute(lighting, 2));
        m.material = m.material.clone();
        m.material.aoMap = map ??= occlusion();
      }
    }
    return group;
  }

  // Each sample returns x,y,z and optional baked light factor and grain UV.
  grid(paint, nx, ny, sample) {
    const g = new T.PlaneGeometry(1, 1, nx, ny);
    const { position, uv } = g.attributes;
    const ao = new T.Float32BufferAttribute(new Float32Array(position.count), 1);
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
      const k = j * (nx + 1) + i, a = i / nx, b = j / ny;
      const [x, y, z, f = 1, u = a, v = 1 - b] = sample(i, j, a, b);
      position.setXYZ(k, x, y, z);
      uv.setXY(k, u, v);
      ao.setX(k, f);
    }
    g.setAttribute('ao', ao);
    g.computeVertexNormals();
    this.put(paint, g);
  }

  // Section: width, height, depth coordinate, corner radius(es), AO, dx, dy.
  surround(paint, x, y, z, sections, n = 6) {
    this.grid(paint, 4 * (n + 1), sections.length - 1, (i, j) => {
      const [w, h, depth, r, f, dx = 0, dy = 0] = sections[j];
      const [u, v] = outline(i, n, w, h, r);
      return [x + u + dx, y + v + dy, z + depth, f, (x + u) / 85, (y + v) / 85];
    });
  }

  // All pads specified at the visible face (+Z), depth away from that face.
  pad(p, x, y, z, w, h, depth, radius = 3, bevel = 1, shade = 1) {
    const b = Math.min(bevel, depth * 0.8, w / 4, h / 4);
    const section = (inset, dz, light) =>
      [w - 2 * inset, h - 2 * inset, dz, Math.max(0, radius - inset), shade * light];
    this.surround(p, x, y, z, [
      section(0, -depth, 0.39), section(0, -b, 0.88), section(0.29 * b, -0.29 * b, 1),
      section(b, 0, 1), section(b + 0.05, 0, 1), [0, 0, 0, 0, shade],
    ], radius > 8 ? 5 : 2);
  }

  turn(p, x, y, z, sections, segments = 48) {
    this.grid(p, segments, sections.length - 1, (_, j, u) => {
      const [r, dz, f] = sections[j], a = u * tau;
      const dx = Math.cos(a) * r, dy = Math.sin(a) * r;
      return [x + dx, y + dy, z + dz, f, dx / 85, dy / 85];
    });
  }

  disk(p, x, y, z, r, d, b = 0.7, segments = r < 15 ? 16 : 32) {
    this.turn(p, x, y, z, [[r, -d, 0.35], [r, -b], [r - b, 0], [0, 0]], segments);
  }

  tube(p, coordinates, radius, sides = 8) {
    const path = new T.CatmullRomCurve3(coordinates.map(a => new T.Vector3(...a)));
    this.put(p, new T.TubeGeometry(path, coordinates.length === 2 ? 1 : 4 * coordinates.length, radius, sides));
  }

  plane(p, x, y, z, w, h) {
    this.put(p, new T.PlaneGeometry(w, h).translate(x, y, z));
  }
}
