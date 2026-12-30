import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mesh } from '../scenery.js';
import { tau } from '../plaza.js';
import { beam } from '../architecture.js';

// Converging strips just inside lawns 38, 36 and 60. The two paths and
// their junction stay open, including the route back to the east steps.
const borders = [
  [[64.1, -44.67], [53.3, -37.13], [44.25, -38.95], [41.38, -43.89]],
  [[66.63, -42.02], [56.01, -34.26], [57.87, -27.65], [62.9, -23.99]],
  [[52.1, -33.46], [43.84, -35.1], [39.12, -30.89], [39.88, -25.97]],
];

function sprays(rand) {
  const map = graphic(512, 512, c => {
    function petal(x, y, a, r, w, ink) {
      c.fillStyle = ink;
      c.beginPath(); c.ellipse(x, y, r, w, a, 0, tau); c.fill();
    }
    const leaf = ['#233e16', '#425a21', '#537b2b', '#779841', '#889e49'];
    const red = ['#850f29', '#c81737', '#e72941', '#ff5960'];
    const pink = ['#901635', '#d7375c', '#f9697f', '#ffa1a8'];
    for (let j = 0; j < 4; j++) {
      c.save(); c.translate(j % 2 * 256, (j >> 1) * 256);
      for (let k = 0; k < 19; k++) {
        const x = 26 + rand() * 204, y = 41 + 75 * rand() + Math.abs(x - 128) * 0.26;
        const foot = 98 + 60 * rand();
        c.strokeStyle = '#36551d'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(foot, 252); c.lineTo(x, y); c.stroke();
        for (let i = 0; i < 13; i++) {
          const v = (i + rand()) / 13;
          const u = foot + v * (x - foot), h = 246 + (y - 246) * v;
          const a = i % 2 ? -0.27 : 0.39;
          const cx = u + (i % 2 ? 10 : -10), size = 8 + rand() * 7;
          petal(cx, h, a, size, size * 0.51, leaf[Math.floor(v * 2.95 + 2 * rand())]);
          petal(cx, h - 2, a, size * 0.75, size * 0.19, '#afc26955');
        }
        if (k < 11) continue;
        const palette = j === 0 || rand() < 0.24 ? pink : red;
        for (let i = 0; i < 16; i++) {
          const a = i * 2.4, r = 11 - 0.67 * i;
          petal(x + Math.cos(a) * r, y + Math.sin(a) * r, a + 1.57, r * 0.7 + 3, 5,
            palette[(i + 1) % 4]);
        }
        petal(x + 1, y - 2, 0.32, 2.9, 2.2, '#ffc24d');
      }
      c.restore();
    }
  });
  return lambert(0xfffbf4, map, { alphaTest: 0.47 });
}

export function garden(b, group) {
  let state = 173;
  const rand = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const pos = [], uv = [], idx = [];
  for (const line of borders) for (let i = 1; i < line.length; i++) {
    const [x, z] = line[i - 1], [u, v] = line[i];
    beam(b, 0x392d1e, [x, 0.13, z], [u, 0.13, v], 0.58, 0.066);
    const n = Math.ceil(Math.hypot(u - x, v - z) / 0.32);
    for (let j = 0; j <= n; j++) {
      const a = x + (u - x) * j / n + 0.15 * (rand() - 0.5);
      const d = z + (v - z) * j / n + 0.15 * (rand() - 0.5);
      const h = 0.6 + rand() * 0.23;
      b.floor('shadow', a, d, 1.55, 1.55, 0.125);
      for (let k = 0; k < 3; k++) {
        const t = k * 1.05 + j * 2.39;
        const dx = 0.46 * h * Math.cos(t), dz = 0.46 * h * Math.sin(t);
        const p = pos.length / 3;
        pos.push(a - dx, 0.11, d - dz, a + dx, 0.11, d + dz,
          a + dx, h, d + dz, a - dx, h, d - dz);
        idx.push(p, p + 1, p + 2, p, p + 2, p + 3);
        const l = rand() > 0.37 ? 0.502 : 0.002, y = rand() > 0.5 ? 0.502 : 0.002;
        uv.push(l, y, l + 0.496, y, l + 0.496, y + 0.496, l, y + 0.496);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setIndex(idx);
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  mesh(group, g, sprays(rand));
}

export function key(b) {
  b.box('limestone', 0, 0.105, 0, 1.35, 0.137, 0.52);
  for (const s of [-1, 1]) b.box(0x584635, s * 0.46, 0.242, 0, 0.089, 0.68, 0.15);
  const p = (x, y) => [x, 0.77 + y * 0.73, 0.18 - y * 0.68];
  b.quad(0x907246, p(-0.685, 0), p(0.685, 0), p(0.685, 0.52), p(-0.685, 0.52));
  const q = (x, y) => [x, 0.78 + y * 0.73, 0.19 - y * 0.68];
  b.print('plan', q(-0.652, 0.039), q(-0.208, 0.039), q(-0.208, 0.483), q(-0.652, 0.483));
  b.print('roses', q(-0.18, 0.116), q(0.652, 0.116), q(0.652, 0.406), q(-0.18, 0.406));
  b.box('light', 0, 1.15, -0.14, 1.33, 0.018, 0.071);
  b.floor('lampPool', 0, 0, 5, 5, 0.137);
}
