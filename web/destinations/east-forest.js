import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mesh } from '../scenery.js';
import { height } from '../terrain.js';
import { milad } from '../milad-plan.js';
import { random } from './east-layout.js';
import { wood, oak, bark, rust, iron, brass, cream, slate, blue, teal, turquoise,
  stone, sides, flowers } from './east-kit.js';

const { cos, sin, PI } = Math, tau = PI * 2;

// Nine street cells don't reach the built-up districts visible below these
// two crests. Project distant, illustrative blocks by bearing and DEM angle
// onto a short panorama arc. This is a backdrop, never a playable building.
export function panorama(group, g) {
  const W = 1536, H = 160, span = 2.14, scale = W / span, eye = height(g.x, g.z) + 1.7;
  const high = g.id === 'summit', rand = random(g.x);
  const map = graphic(W, H, c => {
    const tower = () => {
      const dx = milad[0] - g.x, dz = milad[1] - g.z, distance = Math.hypot(dx, dz);
      const u = W / 2 + (Math.atan2(dx, -dz) - g.a) * scale;
      const y = h => 34 - (height(...milad) + h - eye) / distance * scale;
      c.fillStyle = '#606471';
      c.fillRect(u - 1.1, y(307), 2.2, 307 * scale / distance);
      c.fillRect(u - 3.6, y(308), 7.2, 55 * scale / distance);
      c.fillRect(u - 0.6, y(435), 1.2, 131 * scale / distance);
      c.fillStyle = '#d76a44';
      c.fillRect(u - 1, y(435), 2, 1.4);
    };
    const bands = high ? [15000, 11500, 8900, 6150, 4500, 3500] :
      [12500, 8300, 6100, 3950, 2490, 1870, 1370, 970];
    bands.forEach((range, row) => {
      if ((!high && row === 1) || (high && !row)) tower();
      for (let u = 0; u < W;) {
        const a = g.a + u / scale - span / 2, d = range * (1 + 0.11 * rand());
        const floor = height(g.x + d * sin(a), g.z - d * cos(a));
        const h = 9 + rand() * 18 + (rand() < 0.07 ? 32 * rand() : 0);
        const w = Math.max(2, (11 + rand() * 19) * scale / d);
        const y = 34 - (floor + h - eye) * scale / d;
        const shade = Math.floor(190 - 12 * row + rand() * 31);
        c.fillStyle = `rgb(${shade + 13},${shade + 5},${shade})`;
        c.fillRect(u, y, w + 1, H - y);
        c.fillStyle = '#56596688';
        c.fillRect(u + w * 0.73, y, w * 0.27, H - y);
        for (let j = 0; j < Math.min(7, h / 4); j++) {
          c.fillStyle = rand() < 0.11 ? '#ffd990' : '#35435788';
          c.fillRect(u + 0.3, y + 1.4 + j * 2.7, w * 0.63, 1.1);
        }
        u += w;
      }
    });
  });
  const geom = new T.PlaneGeometry(1, 1, 40, 1);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const a = pos.getX(i) * span, d = 250 + 44 * Math.abs(a);
    pos.setXYZ(i, d * sin(a), 1.7 + d * (34 - H * (0.5 - pos.getY(i))) / scale, -d * cos(a));
  }
  geom.computeVertexNormals();
  const mat = lambert(0xffffff, map, { transparent: true, depthWrite: false, fog: false, alphaTest: 0.015 });
  const skyline = mesh(group, geom, mat);
  skyline.userData.panorama = true;
  skyline.receiveShadow = false;
  return distance => {
    skyline.visible = distance < 45;
    mat.opacity = 0.58 * Math.min(1, Math.max(0, (45 - distance) / 17));
  };
}

// Small hand-built wing meshes. All birds in a flock share one dynamic
// position buffer, and bank independently around the same thermal.
export function flock(group, materials, x, z, species) {
  const eagle = species === 'eagle', count = eagle ? 3 : 7;
  const geom = new T.BufferGeometry();
  const pos = new T.Float32BufferAttribute(new Float32Array(count * 18 * 3), 3);
  const colors = [], indices = [];
  for (let i = 0; i < count; i++) {
    for (let j = 0; j < 18; j++) {
      const tip = j === 6 || j === 7 || j === 14 || j === 15;
      const color = new T.Color(tip ? iron : j === 17 ? brass : eagle ? bark : 0xfffcf4);
      colors.push(color.r, color.g, color.b);
    }
    for (let j = 0; j < 4; j++) {
      const k = 18 * i + 4 * j;
      indices.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
    indices.push(18 * i, 18 * i + 16, 18 * i + 8, 18 * i, 18 * i + 8, 18 * i + 17);
  }
  geom.setIndex(indices);
  geom.setAttribute('position', pos.setUsage(T.DynamicDrawUsage));
  geom.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  // Use one stable normal and sphere for tiny silhouettes instead of
  // regenerating attributes and recomputing bounds each frame.
  const normal = new T.Float32BufferAttribute(new Float32Array(count * 54), 3);
  for (let i = 0; i < pos.count; i++) normal.setY(i, 1);
  geom.setAttribute('normal', normal);
  geom.boundingSphere = new T.Sphere(new T.Vector3(x, 9, z), eagle ? 25 : 16);
  const m = mesh(group, geom, materials.hues);
  const animate = ms => {
    m.visible = true;
    for (let i = 0; i < count; i++) {
      const t = ms * (eagle ? 0.00028 : 0.00059) + i * (eagle ? 2.4 : 0.47);
      const c = cos(t), s = sin(t), r = eagle ? 17 + 2 * i : 8 + 1.65 * sin(7 * i);
      const h = (eagle ? 12 + i * 2 : 5.7 + i * 0.45) + 1.1 * sin(2 * t);
      const flap = sin(ms * 0.009 + i * 3) * (eagle ? 0.1 : 0.41);
      let n = 18 * i;
      const vertex = (u, v, y) => pos.setXYZ(n++, x + (r + u) * c - v * s,
        h + y + u * 0.18, z + (r + u) * s + v * c);
      for (const k of sides) {
        const w = k * (eagle ? 1.28 : 0.76);
        vertex(k * 0.08, 0.15, 0);
        vertex(k * 0.05, -0.24, 0);
        vertex(w * 0.53, -0.17, 0.14 + flap * 0.4);
        vertex(w * 0.53, 0.16, 0.14 + flap * 0.4);
        vertex(w * 0.53, 0.16, 0.14 + flap * 0.4);
        vertex(w * 0.53, -0.17, 0.14 + flap * 0.4);
        vertex(w * 0.89, -0.33, flap);
        vertex(w, -0.06, flap);
      }
      vertex(0, -0.56, 0.03);
      vertex(0, 0.5, 0.02);
    }
    pos.needsUpdate = true;
  };
  animate(0);
  return ms => {
    if (ms === null) m.visible = false;
    else animate(ms);
  };
}

function gate(b, x, z, style) {
  const y = b.h(x, z);
  for (const i of sides) {
    const u = x + i * 3.5, l = b.h(u, z);
    b.box('bond', u, l - 0.25, z, 1.1, 1.47, 1.1);
    b.box(stone, u, l + 1.2, z, 1.24, 0.17, 1.24);
    b.post(bark, u, z, y + 4.35, 0.32);
    b.rod(wood, [u, y + 2.48, z], [x + 1.98 * i, y + 3.84, z], 0.13);
    for (let j = 0; j < 3; j++) b.disc(brass, u, z, y + 2.07 + 0.09 * j, 0.318, 0.318, 0.039, 10);
    b.span(wood, [x, y + 5.8, z], [x + 5 * i, y + 3.9, z], 0.36, 0.33);
    b.rod(iron, [u, y + 4.2, z + 0.41], [u, y + 3.56, z + 0.54], 0.036);
    b.pod('light', u, y + 3.46, z + 0.54, 0.16, 0.24);
    for (let j = -4; j <= 4; j++) {
      const a = j * 0.21;
      b.span(style === 'pine' ? teal : rust, [x, y + 5.97, z + a],
        [x + i * 5.28, y + 3.97, z + a], 0.205, 0.13);
    }
  }
  b.box(oak, x, y + 3.94, z, 9.6, 0.31, 0.45);
  b.panel(x, y + 4.01, z + 0.35, 5.94);
}

function tea(b, x, z) {
  const y = b.h(x, z);
  b.floor('_red', x, z + 1.94, 4.86, 1.68, 0.121);
  b.floor('_faience', x, z + 1.94, 4.52, 1.36, 0.133, 0.68);
  for (const i of sides) for (let j = 0; j < 19; j++)
    b.floor('_lines', x + i * 2.47, z + 1.2 + j * 0.082, 0.16, 0.029, 0.125);
  b.box(wood, x, y - 0.2, z - 0.49, 4.8, 1.23, 1.12);
  b.box('faience', x, y + 0.24, z + 0.08, 4.47, 0.57, 0.05);
  b.box(stone, x, y + 1.03, z - 0.49, 4.9, 0.1, 1.22);
  for (const i of sides) {
    const u = x + i * 1.33;
    b.lathe(brass, u, z - 0.41, y + 1.13, [[0.24, 0], [0.17, 0.12], [0.28, 0.27],
      [0.32, 0.61], [0.24, 0.75], [0.35, 0.8], [0.14, 0.91], [0.14, 1.04]], 14);
    b.pod(cream, u, y + 2.31, z - 0.41, 0.24, 0.18);
    b.pod(teal, u, y + 2.49, z - 0.41, 0.08);
    b.rod(brass, [u, y + 1.44, z - 0.18], [u, y + 1.42, z + 0.09], 0.041);
    for (const j of sides) {
      b.rod(brass, [u + j * 0.23, y + 1.69, z - 0.41], [u + j * 0.48, y + 1.77, z - 0.41], 0.04);
      b.pod(bark, u + j * 0.48, y + 1.75, z - 0.41, 0.074, 0.12);
    }
  }
  for (let j = -2; j <= 2; j++) {
    b.disc(cream, x + j * 0.28, z - 0.13, y + 1.13, 0.126, 0.126, 0.023, 8);
    b.disc(rust, x + j * 0.28, z - 0.13, y + 1.15, 0.069, 0.069, 0.15, 8);
    b.disc(brass, x + j * 0.28, z - 0.13, y + 1.29, 0.077, 0.077, 0.014, 8);
  }
  for (let j = -6; j <= 6; j++) {
    b.rod(iron, [x + j * 0.37, y + 3.11, z], [x + j * 0.37, y + 2.86, z], 0.008);
    b.pod(j % 2 ? 'light' : 0xf87926, x + j * 0.37, y + 2.8, z, 0.082, 0.13);
  }
}

function lookout(b, x, z, w, type) {
  b.floor('_pavers', x, z + 0.76, 2 * w + 2, 7.5, 0.11, 3);
  // The compass and rail follow the crest; the viewing tubes stay level.
  for (const i of sides) {
    for (let j = 0; j < 6; j++) {
      const u = x + i * (j + 1), y = b.h(u, -2.6);
      b.post(wood, u, -2.6, y + 1.03, 0.07);
      if (j) for (const h of [0.49, 0.92])
        b.span(oak, [u, y + h, -2.6], [u - i, b.h(u - i, -2.6) + h, -2.6], 0.086);
    }
    const u = x + 2.4 * i, y = b.h(u, -1.6);
    b.post(iron, u, -1.6, y + 1.5, 0.082, 0.28);
    b.pod(brass, u, y + 1.48, -1.6, 0.18);
    for (const j of sides) {
      const a = u + j * 0.11;
      b.rod(iron, [a, y + 1.55, -1.38], [a, y + 1.52, -1.98], 0.063, 0.11, 10);
      b.rod(turquoise, [a, y + 1.53, -1.96], [a, y + 1.52, -2.01], 0.112);
    }
  }
  const t = -b.site.a - PI / 2;
  for (let j = 0; j < 16; j++) {
    const a = t + j * PI / 8;
    const p = (r, f) => [r * cos(f), 0.133, r * sin(f)];
    b.quad('_' + (j ? 'metal' : 'red'), p(0.1, a), p(0.68, a - 0.19),
      p(j % 2 ? 1.14 : 1.7, a), p(0.68, a + 0.19));
  }
  if (type === 'latian') {
    for (let j = 0; j < 90; j++) {
      const a = b.rand() * 52 - 26, v = -15 - 9 * b.rand(), y = b.h(a, v);
      b.rod(0x7d803b, [a, y, v], [a + 0.17 * sin(j), y + 1.2 * b.rand(), v], 0.056, 0.006, 3);
    }
  }
}

function rock(b, x, z, r) {
  const h = b.h(x, z);
  b.pod(0xa0624c, x, h, z, r * 1.12, r * 0.86, r * 0.8, 5);
  b.pod(0xbd8062, x - r * 0.08, h + 0.43 * r, z, r * 0.89, r * 0.38, r * 0.62, 5);
}
function cairn(b, x, z) {
  for (let j = 0; j < 8; j++) {
    const r = 1.29 - j * 0.144;
    b.pod([0x985e45, 0xad755b, slate, stone][j % 4], x + 0.08 * sin(j), 0.18 + j * 0.24, z,
      r, 0.41 - 0.024 * j, r * 0.95, 7);
  }
  b.post(iron, x, z, 4.56, 0.043);
  b.panel(x, 2.76, z, 3.64);
  for (let j = 0; j < 17; j++) {
    const a = j * 0.21, h = 4.38 - Math.sin(a * 0.84) * 0.18;
    for (let i = 0; i < 3; i++)
      b.quad([0x14824b, 0xffffff, 0xc53526][i], [a * 0.54, h - i * 0.32, sin(a) * 0.21],
        [(a + 0.21) * 0.54, h - i * 0.32, sin(a + 0.21) * 0.21],
        [(a + 0.21) * 0.54, h - (i + 1) * 0.32, sin(a + 0.21) * 0.21],
        [a * 0.54, h - (i + 1) * 0.32, sin(a) * 0.21]);
  }
}

function ram(b, x, z, i) {
  rock(b, x, z, 1.24);
  const h = b.h(x, z) + 0.86, horn = 0x674934;
  const p = (u, v, y) => [x - i * u, h + y, z + v];
  b.pod(0xb28158, ...p(0, 0, 0.76), 0.75, 0.39, 0.34);
  b.pod(cream, ...p(-0.15, 0, 0.63), 0.53, 0.26, 0.32);
  b.rod(0xb28158, p(0.38, 0, 0.79), p(0.65, 0, 1.28), 0.27, 0.18);
  b.pod(0x945f39, ...p(0.74, 0, 1.31), 0.26, 0.21, 0.19);
  b.rod(0x996543, p(0.83, 0, 1.36), p(1.05, 0, 1.18), 0.16, 0.081);
  b.pod(iron, ...p(1.04, 0, 1.18), 0.085);
  for (const j of sides) {
    for (const k of sides) {
      b.rod(horn, p(0.43 * k, 0.17 * j, 0.66), p(0.51 * k, 0.19 * j, -0.1), 0.094, 0.049);
      b.pod(bark, ...p(0.51 * k, 0.19 * j, 0.03), 0.083);
    }
    b.pod(iron, ...p(0.83, 0.144 * j, 1.37), 0.034);
    const coil = t => p(0.5 + cos(t) * (0.34 - t * 0.035), j * (0.16 + t * 0.036),
      1.35 + sin(t) * (0.35 - t * 0.04));
    for (let n = 0; n < 13; n++) b.rod(n % 2 ? horn : wood, coil(n / 2), coil((n + 1) / 2),
      0.115 - n * 0.007, 0.108 - n * 0.007, 6);
  }
}

function nest(b, x, z) {
  const y = b.h(x, z);
  b.post(bark, x, z, y + 4.8, 0.24, 0.35);
  for (const i of sides) b.rod(wood, [x, y + 2.4, z], [x + 1.1 * i, y + 4.6, z], 0.16, 0.03);
  for (let j = 0; j < 22; j++) {
    const t = tau * j / 22, r = 0.58 + 0.24 * b.rand();
    b.rod(j % 2 ? wood : oak, [x + r * cos(t), y + 4.9, z + r * sin(t)],
      [x + r * cos(t + 2), y + 4.6 + b.rand() * 0.4, z + r * sin(t + 2)], 0.052, 0.027, 4);
  }
  b.pod(bark, x, y + 5.15, z, 0.34, 0.48, 0.33);
  b.pod(0xb08858, x + 0.11, y + 5.56, z, 0.19, 0.21);
  b.rod(brass, [x + 0.11, y + 5.52, z + 0.11], [x + 0.2, y + 5.42, z + 0.32], 0.104, 0.01);
}

function pond(b, x, z, w, d) {
  let high = -Infinity, low = Infinity;
  for (let j = 0; j < 24; j++) {
    const a = tau * j / 24, h = b.h(x + w * cos(a), z + d * sin(a));
    high = Math.max(high, h);
    low = Math.min(low, h);
  }
  const y = high + 0.14;
  b.disc(slate, x, z, low - 0.12, w, d, y - low + 0.13, 32);
  b.disc('lagoon', x, z, y + 0.018, w - 0.19, d - 0.19, 0.026, 32);
  b.ring(stone, x, z, y + 0.066, w, d, 0.24, 32);
  for (let j = 0; j < 24; j++) {
    const a = tau * j / 24, u = x + (w - 0.1) * cos(a), v = z + (d - 0.1) * sin(a);
    b.pod(j % 2 ? stone : slate, u, y + 0.057, v, 0.41, 0.15 + 0.11 * b.rand(), 0.37, 5);
    if (j < 11) continue;
    for (let i = 0; i < 7; i++)
      b.rod(0x6a8736, [u, y, v], [u + 0.39 * cos(i), y + 0.51 + b.rand() * 0.79, v + 0.3 * sin(i)], 0.044, 0.005, 3);
  }
  return y + 0.045;
}

function flamingo(b, x, y, z, i) {
  const p = (u, h, v = 0) => [x + i * u, y + h, z + v], pink = 0xffb0a2;
  for (const j of sides) {
    b.rod(0xc25655, p(j * 0.08, 0.71), p(j * 0.05 - 0.07, 0.36), 0.018);
    b.rod(0xc25655, p(j * 0.05 - 0.07, 0.36), p(j * 0.08, 0), 0.017);
  }
  b.pod(pink, ...p(0, 0.75), 0.37, 0.22, 0.22);
  b.pod(0xf47170, ...p(-0.084, 0.76), 0.29, 0.15, 0.24);
  b.rod(iron, p(-0.19, 0.75), p(-0.43, 0.66), 0.132, 0.01);
  const neck = t => p(0.24 + 0.09 * sin(t * tau), 0.79 + t * 0.66);
  for (let j = 0; j < 9; j++) b.rod(pink, neck(j / 9), neck((j + 1) / 9), 0.05, 0.048, 5);
  b.pod(pink, ...p(0.29, 1.44), 0.11, 0.105, 0.094);
  b.pod(bark, ...p(0.32, 1.47, 0.084), 0.017);
  b.rod(cream, p(0.32, 1.44), p(0.46, 1.41), 0.064, 0.048);
  b.rod(iron, p(0.46, 1.41), p(0.49, 1.31), 0.055, 0.014);
  b.ring('foam', x, z, y + 0.018, 0.29, 0.24, 0.021, 16);
}

function flamingos(b) {
  for (const i of sides) {
    const x = 6.3 * i, y = pond(b, x, 0, 5.1, 5.9);
    for (let j = 0; j < 7; j++) flamingo(b, x + 2.4 * cos(j * 2.4), y, (j - 2) * 1.02, j % 3 ? i : -i);
    for (let j = 0; j < 6; j++) {
      const a = x - 1.75 + j * 0.7;
      b.pod(j % 2 ? stone : slate, a, y + 0.52, -5.3, 0.84, 1.06, 0.79);
      b.rod('foam', [a, y + 1.22, -4.95], [a, y, -4.1], 0.08, 0.14);
    }
    for (let j = -3; j <= 3; j++) {
      const u = i * 1.28, v = j * 2.06, l = b.h(u, v);
      b.post(wood, u, v, l + 1.11, 0.063);
      b.pod(brass, u, l + 1.1, v, 0.076);
      if (j > -3) for (const h of [0.55, 1])
        b.span(oak, [u, l + h, v], [u, b.h(u, v - 2.06) + h, v - 2.06], 0.09);
    }
    flowers(b, i * 8.5, 7.5, 1.6);
  }
  b.floor('_pavers', 0, 0, 2.63, 13, 0.112, 2.5);
  for (let j = -23; j <= 23; j++)
    b.floor('_trail', 0, j * 0.28, 2.6, 0.258, 0.125, 1.6);
}

function aviary(b) {
  const y = pond(b, 0, 0, 6.8, 3.9);
  for (const i of sides) for (let j = 0; j < 3; j++) {
    const x = i * (1.3 + j * 1.73), z = 1.5 * sin(i * j * 5);
    b.pod(cream, x, y + 0.15, z, 0.51, 0.32, 0.3);
    b.rod(cream, [x + i * 0.25, y + 0.19, z], [x + i * 0.32, y + 0.72, z], 0.14, 0.076);
    b.pod(cream, x + i * 0.32, y + 0.73, z, 0.18, 0.17, 0.16);
    b.rod(brass, [x + i * 0.35, y + 0.69, z], [x + i * 0.93, y + 0.62, z], 0.124, 0.021);
    b.ring('foam', x, z, y + 0.021, 0.71, 0.46, 0.025, 16);
  }
  // A walkable compression of the northern cable enclosure. Sag secondary
  // cables between cap plates; leave the perimeter open to mapped paths.
  const xs = [-18, -9, 9, 18], zs = [-17, 0, 17];
  for (const x of xs) for (const z of zs) {
    const high = Math.abs(x) === 9, h = (high ? 33 : 17) + 2.8 * cos(z);
    b.post(slate, x, z, h, high ? 0.29 : 0.16, 0.52);
    b.lathe(iron, x, z, h, [[0.2, -0.38], [0.88, 0], [0.88, 0.12], [0, 0.2]], 9);
  }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
    const p = (u, v) => {
      const x = xs[i] + u * (xs[i + 1] - xs[i]), z = zs[j] + v * 17;
      const h = 17 + Math.min(1, (18 - Math.abs(x)) / 9) * 16;
      const cap = 2.8 * ((1 - v) * cos(zs[j]) + v * cos(zs[j + 1]));
      return [x, h + cap - 8 * u * (1 - u) - 13 * v * (1 - v), z];
    };
    for (let k = 0; k <= 10; k++) {
      const u = k / 10, r = k % 5 ? 0.026 : 0.063;
      for (let l = 0; l < 5; l++) {
        const v = l / 5;
        if (k || !i) b.rod(iron, p(u, v), p(u, v + 0.2), r, r, 3);
        if (k || !j) b.rod(iron, p(v, u), p(v + 0.2, u), r, r, 3);
      }
    }
  }
}

function parrots(b) {
  b.box(wood, 0, 1.34, -1, 4.77, 0.14, 0.14);
  for (const i of sides) {
    b.post(bark, i * 2.15, -1, 1.54, 0.086);
    const x = i * 1.46, color = i === 1 ? 0xd33926 : 0xf7b629;
    b.pod(color, x, 1.71, -1, 0.17, 0.35, 0.2);
    b.pod(color, x, 2, -0.96, 0.162, 0.19);
    b.pod(cream, x, 2, -0.85, 0.128, 0.11, 0.081);
    b.pod(iron, x, 1.95, -0.81, 0.08, 0.13, 0.09);
    for (const j of sides) {
      b.pod(bark, x + j * 0.081, 2.026, -0.782, 0.02);
      b.rod(blue, [x + j * 0.13, 1.86, -1], [x + j * 0.15, 1.32, -1.28], 0.092, 0.027);
      b.rod(teal, [x + j * 0.084, 1.54, -1.16], [x + j * 0.186, 0.81, -1.35], 0.05, 0.02);
    }
  }
  // Iridescent ocelli on a fanned peacock train.
  const p = (t, r) => [sin(t) * r, 0.42 + cos(t) * r, -0.21];
  for (let j = -14; j <= 14; j++) {
    const t = j * 0.096;
    b.rod(j % 2 ? teal : 0x518445, p(t, 0), p(t, 1.53), 0.024, 0.126, 5);
    const [x, y] = p(t, 1.41);
    b.pod(brass, x, y, -0.089, 0.07, 0.104, 0.024);
    b.pod(blue, x, y, -0.059, 0.052, 0.069, 0.01);
  }
  b.pod(blue, 0, 0.56, 0, 0.28, 0.37, 0.32);
  b.rod(blue, [0, 0.46, 0.12], [0, 1.23, 0.22], 0.18, 0.084);
  b.pod(turquoise, 0, 1.24, 0.22, 0.129, 0.125);
  b.rod(brass, [0, 1.24, 0.29], [0, 1.19, 0.51], 0.076, 0.01);
  for (const i of sides) {
    b.pod(iron, i * 0.067, 1.28, 0.31, 0.022);
    b.rod(slate, [i * 0.088, 0.42, 0.08], [i * 0.093, 0.03, 0.12], 0.024);
  }
}

function bikes(b) {
  for (let k = -1; k <= 1; k++) {
    const x = k * 1.35, color = [rust, teal, brass][k + 1];
    const p = (u, h, v = 0) => [x + 0.79 * u - 0.61 * v, b.h(x, 0) + h, 0.61 * u + 0.79 * v];
    for (const i of sides) {
      const wheel = t => p(0.56 * i + cos(t) * 0.35, 0.47 + sin(t) * 0.35);
      for (let j = 0; j < 20; j++) {
        b.rod(iron, wheel(j * tau / 20), wheel((j + 1) * tau / 20), 0.034, 0.034, 5);
        if (j % 2) b.rod(slate, wheel(j * tau / 20), p(i * 0.56, 0.47), 0.008, 0.008, 3);
      }
      b.rod(color, p(i * 0.56, 0.47), p(0, 0.43), 0.027);
      b.rod(color, p(i * 0.56, 0.47), p(i * 0.31, 0.93), 0.027);
      b.rod(color, p(i * 0.31, 0.93), p(0, 0.43), 0.026);
    }
    b.rod(color, p(-0.32, 0.93), p(0.32, 0.93), 0.03);
    b.rod(iron, p(0.31, 0.93), p(0.34, 1.22), 0.027);
    b.rod(iron, p(0.34, 1.22, -0.33), p(0.34, 1.22, 0.33), 0.027);
    b.pod(bark, ...p(-0.32, 1), 0.16, 0.083, 0.13);
  }
}

function tent(b, x, z, i) {
  const p = (t, k) => {
    const u = x + 2.38 * cos(t) * cos(k), v = z + 2.07 * sin(t) * cos(k);
    const y = (1 - sin(k)) * b.h(u, v) + sin(k) * (b.h(x, z) + 2.18);
    return [u, y - 0.06, v];
  };
  for (let j = 0; j < 16; j++) for (let l = 0; l < 5; l++) {
    const a = j * PI / 8, s = PI / 8, t = l * PI / 10, v = PI / 10;
    const key = l === 0 || (j === 3 || j === 4) && l < 3 ? iron : l >= 4 ? cream : i > 0 ? teal : rust;
    b.quad(key, p(a, t), p(a + s, t), p(a + s, t + v), p(a, t + v));
    if (!(j % 4)) b.rod(stone, p(a, t), p(a, t + v), 0.039, 0.039, 4);
  }
}

export const forest = {
  gate, tea, lookout, rock, cairn, ram, nest, flamingos, aviary, parrots, bikes, tent,
};
