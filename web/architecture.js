import * as T from './vendor/three.module.min.js';
import { mats, lambert, graphic, mesh } from './scenery.js';

// A common palette keeps material counts bounded as neighborhoods stream in.
export function palette() {
  for (const [name, color] of Object.entries({
    ivory: 0xf9eedb,
    slate: 0x263344,
    bronze: 0xa07449,
    brick: 0xb76f50,
    stoneRose: 0xdbad88,
    enamelBlue: 0x275797,
    teal: 0x187577,
    jade: 0x42c5bf,
    azure: 0x11a3bb,
    white: 0xf4f5f2,
    trainBlue: 0x23448a,
    cobalt: 0x122659,
    steel: 0xb9c0c5,
    red: 0xbc3026,
    orange: 0xf3932f,
    lemon: 0xe9ca27,
    leaf: 0x427232,
    plum: 0x713567,
    earth: 0x7d4d36,
    cherry: 0x93241b,
    umber: 0x492d26,
  }))
    mats[name] = lambert(color);
  mats.clear = new T.MeshStandardMaterial({
    color: 0x86b9c9,
    metalness: 0.15,
    roughness: 0.19,
    transparent: true,
    opacity: 0.27,
    depthWrite: false,
    side: T.DoubleSide,
  });
  mats.fluorescent = new T.MeshBasicMaterial({ color: 0xfff9eb, side: T.DoubleSide });
  mats.goldLight = new T.MeshBasicMaterial({ color: 0xffce81, side: T.DoubleSide });
  mats.faience = lambert(
    0xffffff,
    graphic(256, 256, (c) => {
      c.fillStyle = '#094679';
      c.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 3; j++) {
          c.save();
          c.translate(i * 128, j * 128);
          for (let k = 0; k < 8; k++) {
            c.rotate(Math.PI / 4);
            c.beginPath();
            c.moveTo(0, 0);
            c.quadraticCurveTo(-31, 43, 0, 78);
            c.quadraticCurveTo(31, 43, 0, 0);
            c.fillStyle = k % 2 ? '#158d9d' : '#16b6b2';
            c.fill();
            c.strokeStyle = '#ffdb86';
            c.lineWidth = 2;
            c.stroke();
            c.fillStyle = '#e7e0ca';
            c.beginPath();
            c.arc(0, 45, 5, 0, 7);
            c.fill();
          }
          c.restore();
        }
    }),
  );
  for (const [key, base, grout, cols, rows] of [
    ['bond', '#b78059', '#e1b992', 6, 16],
    ['porcelain', '#d3cfc6', '#8c8a83', 4, 4],
    ['panel', '#b7c1c6', '#535a62', 3, 6],
    ['pavers', '#857b71', '#afa095', 8, 12],
  ]) {
    mats[key] = lambert(
      0xffffff,
      graphic(512, 512, (c) => {
        c.fillStyle = grout;
        c.fillRect(0, 0, 512, 512);
        for (let y = 0; y < rows; y++)
          for (let x = -1; x < cols; x++) {
            const w = 512 / cols,
              h = 512 / rows,
              u = (x + (rows > 10 && y % 2 ? 0.5 : 0)) * w;
            c.fillStyle = base;
            c.fillRect(u, y * h, w - 2, h - 2);
            c.fillStyle = `rgba(38,28,21,${0.04 + 0.037 * Math.sin(x * 5 + y * 17)})`;
            c.fillRect(u, y * h, w - 2, h - 2);
          }
      }),
    );
  }
}

export function textMap(fa, en, background = '#162637', ink = 'white') {
  return graphic(768, 192, (c, w, h) => {
    c.fillStyle = background;
    c.fillRect(0, 0, w, h);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = ink;
    c.font = 'bold 80px Vazir';
    c.fillText(fa, w / 2, en ? 59 : 96, 720);
    if (en) {
      c.font = 'bold 47px Inter';
      c.fillText(en, w / 2, 145, 730);
    }
  });
}
export function plaque(parent, x, y, z, w, h, fa, en, bg, ink, yaw = 0) {
  const map = textMap(fa, en, bg, ink);
  const m = mesh(parent, new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map }), x, y, z);
  m.rotation.y = yaw;
  return m;
}
export function beam(b, key, a, p, w, h = w) {
  const dx = p[0] - a[0],
    dz = p[2] - a[2],
    d = Math.hypot(dx, dz) || 1;
  const offset = (v, s, l) => [
    v[0] - (((s * dz) / d) * w) / 2,
    v[1] + (l * h) / 2,
    v[2] + (((s * dx) / d) * w) / 2,
  ];
  for (const i of [-1, 1]) {
    b.quad(key, offset(a, i, -1), offset(p, i, -1), offset(p, i, 1), offset(a, i, 1));
    b.quad(key, offset(a, -1, i), offset(p, -1, i), offset(p, 1, i), offset(a, 1, i));
  }
}
// Choose a single photographic display from the local 4 × 4 stock atlas.
export function display(b, a, t, y, h, id) {
  b.wall('packets', a, t, y, h);
  const u = (id % 4) * 0.25,
    v = 0.75 - Math.floor((id % 16) / 4) * 0.25;
  b.parts.packets.uv.splice(
    -8,
    8,
    u + 0.003,
    v + 0.003,
    u + 0.247,
    v + 0.003,
    u + 0.247,
    v + 0.247,
    u + 0.003,
    v + 0.247,
  );
}
// Arch surround in the XY plane. exponent > 1 creates a pointed crown.
export function arch(b, key, x, y, z, r, h, band, power = 1) {
  const p = (a, d) => [
    x + (r + d) * Math.sin(a),
    y + (h + d) * (1 - Math.abs(Math.sin(a)) ** (2 / power)) ** 0.5,
    z,
  ];
  for (let i = -16; i < 16; i++) {
    const a = (i * Math.PI) / 32,
      u = a + Math.PI / 32;
    b.quad(key, p(a, 0), p(u, 0), p(u, band), p(a, band), 0.25, 1);
  }
  for (const s of [-1, 1]) b.box(key, x + s * (r + band / 2), 0, z, band, y, 0.14);
}
