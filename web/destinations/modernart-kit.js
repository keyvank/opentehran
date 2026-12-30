import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats } from '../scenery.js';
import { height } from '../terrain.js';
import { Park } from './laleh-kit.js';
import { angle, court } from './modernart-plan.js';
import { printMap, print } from './modernart-prints.js';

const { cos, sin, PI } = Math;
const metals = {
  brass: 0xe9a455, copper: 0xb5693f, verdigris: 0x37958e, castIron: 0x414653,
  silver: 0xd4e1e4, oxide: 0x68382d, cinnabar: 0xff4320, garnet: 0xbf1817,
};
const finish = Object.fromEntries(Object.entries(metals).map(([k, v]) => [k, new T.Color(v)]));

// Warm, irregular rock facing below the cast-concrete belt. Cut the cells
// against neighbouring sites on a periodic grid so the stonework can turn
// even the long outside walls without a conspicuous vertical seam.
function rubble(c) {
  const N = 8, side = 512 / N;
  const point = (i, j) => {
    const seed = ((i + N) % N) * 7.61 + ((j + N) % N) * 39.71;
    return [side * (i + 0.39 * cos(seed)), side * (j + 0.38 * sin(seed))];
  };
  c.fillStyle = '#655044';
  c.fillRect(0, 0, 512, 512);
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
    const [x, y] = point(i, j);
    let poly = [[-80, -80], [80, -80], [80, 80], [-80, 80]];
    for (let u = i - 2; u <= i + 2; u++) for (let v = j - 2; v <= j + 2; v++) {
      if (u === i && v === j) continue;
      const [a, b] = point(u, v), dx = a - x, dy = b - y;
      const f = ([p, q]) => dx * p + dy * q - (dx * dx + dy * dy) / 2;
      let prev = poly.at(-1), d = f(prev);
      const output = [];
      for (const p of poly) {
        const t = f(p);
        if ((t < 0) !== (d < 0)) output.push(p.map((m, k) => m + t * (prev[k] - m) / (t - d)));
        if (t <= 0) output.push(p);
        prev = p;
        d = t;
      }
      poly = output;
    }
    const stone = ['#b58965', '#c09470', '#b48f74', '#ba946f', '#977257', '#ceac8b'][(i % N * 5 + j % N * 7) % 6];
    for (const [r, dy, color] of [[0.953, 0, '#edcaa0'], [0.89, 2, '#815e48'], [0.82, 0, stone]]) {
      c.fillStyle = color;
      c.beginPath();
      for (const [u, v] of poly) c.lineTo(x + u * r, y + v * r + dy);
      c.fill();
    }
  }
  for (let j = 0; j < 10400; j++) {
    c.fillStyle = j % 3 ? '#5538202b' : '#f9d48753';
    c.fillRect(256 * (1 + sin(j * 47)), 256 * (1 + cos(j * 13)), 1.6 + cos(j), 1.4);
  }
}

export function palette() {
  const sheet = printMap();
  const wall = graphic(256, 256, c => {
    const fade = c.createLinearGradient(0, 0, 0, 256);
    for (const [t, ink] of [[0, '#deac70'], [0.16, '#fff3d4'], [0.58, '#fff8ec'], [1, '#b8a594']])
      fade.addColorStop(t, ink);
    c.fillStyle = fade;
    c.fillRect(0, 0, 256, 256);
    const glow = c.createRadialGradient(128, 65, 12, 128, 65, 125);
    glow.addColorStop(0, '#fffffac0');
    glow.addColorStop(1, '#fff8dd00');
    c.fillStyle = glow;
    c.fillRect(0, 0, 256, 256);
  });
  return {
    colour: lambert(0xffffff, null, { vertexColors: true }),
    ashlar: lambert(0xffffff, graphic(512, 512, rubble)),
    cement: lambert(0xffe6c6, mats.roof.map),
    plaster: lambert(0xfff9f4, wall, { emissive: 0xfff5df, emissiveMap: wall }),
    print: lambert(0xfaf7ed, sheet, { emissive: 0xffffff, emissiveMap: sheet, side: T.FrontSide }),
    alloy: new T.MeshStandardMaterial({ metalness: 0.58, roughness: 0.28,
      vertexColors: true, side: T.DoubleSide }),
    pool: new T.MeshStandardMaterial({ color: 0x179ba6, roughness: 0.19, metalness: 0.27,
      side: T.DoubleSide, emissive: 0x063943 }),
    glow: new T.MeshBasicMaterial({ color: 0xffedc7, side: T.DoubleSide }),
  };
}

// Keep the park's batched tree instances, terrain splits, shadows and colour
// palette. The additional alloy batch gets vertex tints, not a draw per metal.
export class Studio extends Park {
  quad(k, ...args) {
    const rgb = finish[k];
    super.quad(rgb ? 'alloy' : k, ...args);
    if (rgb) {
      const tint = this.parts.alloy.tint ??= [];
      for (let i = 0; i < 4; i++) tint.push(rgb.r, rgb.g, rgb.b);
    }
  }
  place(u, v, a = 0, datum) {
    this.at(...court(u, v), angle + a, true);
    if (datum != null) this.base = datum;
  }
  // A wall that reads as stone on both sides, with the cap, reveals and
  // weathering strip built separately from the rough fieldstone face.
  stone(x, z, w, d, h, start = -0.5) {
    this.box('stone', x, start, z, w - 0.02, h - start, d - 0.02);
    for (const t of [-1, 1]) {
      this.wall('ashlar', [x - t * w / 2, z + t * d / 2], [x + t * w / 2, z + t * d / 2],
        start, h - start, w / 2.95, (h - start) / 2.4);
      this.wall('ashlar', [x + t * w / 2, z + t * d / 2], [x + t * w / 2, z - t * d / 2],
        start, h - start, d / 2.95, (h - start) / 2.4);
    }
    this.box('cement', x, h, z, w + 0.072, 0.121, d + 0.072);
  }
  panel(id, x, y, z, w, h = w / 4, dir = 1) {
    const l = x - dir * w / 2, r = x + dir * w / 2;
    print(this, id, [l, y - h / 2, z], [r, y - h / 2, z], [r, y + h / 2, z], [l, y + h / 2, z]);
  }
  label(id, x, y, z, w, dir = 1) {
    this.box('ink', x, y - w / 8 - 0.04, z, w + 0.08, w / 4 + 0.08, 0.09);
    this.panel(id, x, y, z + dir * 0.051, w, w / 4, dir);
  }
  lowSeat() {
    this.box('ink', 0, 0.19, 0, 2.98, 0.24, 0.47);
    for (const x of [-1.34, 1.34]) this.box('cement', x, -0.06, 0, 0.32, 0.53, 0.6);
    for (let i = -2; i <= 2; i++)
      this.box(i % 2 ? 'wood' : 'earth', 0, 0.44, 0.129 * i, 3.3, 0.106, 0.115);
    this.floor('shadow', 0, 0, 5, 1.8, 0.13);
  }
  finish(parent, materials) {
    super.finish(parent, materials);
    for (const m of parent.children)
      if (['alloy', 'cement', 'ashlar'].includes(m.name)) m.castShadow = true;
  }
}

// Section through a badgir-inspired roof monitor, open to light at +Z.
// The concrete cheeks, deep black reveal and seamed zinc curve all read in
// silhouette from the garden as well as from inside the central court.
export function scoop(b, u, v, y, size, a, datum = height(...court(u, v))) {
  b.place(u, v, a, datum);
  hood(b, y, size);
}
export function hood(b, y, w) {
  const r = w / 2, h = w * 0.89, edge = w * 0.46;
  const section = (x, t, pad = 0) =>
    [x, y + 0.13 + (h + pad) * sin(t), edge - (w * 0.92 + pad) * cos(t)];
  b.box('cement', 0, y - 0.07, 0, w, 0.23, edge * 2);
  for (let i = 0; i < 10; i++) {
    const t = i * PI / 20, k = t + PI / 20;
    b.quad('slate', section(-r, t), section(r, t), section(r, k), section(-r, k));
    for (const x of [-r, -r * 0.5, 0, r * 0.5, r]) {
      const a = x - 0.027, d = x + 0.027;
      b.quad('iron', section(a, t, 0.023), section(d, t, 0.023),
        section(d, k, 0.023), section(a, k, 0.023));
    }
    for (const x of [-r, r]) {
      const foot = p => [x, y + 0.12, section(x, p)[2]];
      b.quad('cement', foot(t), foot(k), section(x, k), section(x, t), 0.17, 1, i / 6);
    }
  }
  b.box('ink', 0, y + 0.13, edge * 0.87, w, h, 0.08);
  for (const i of [-1, 0, 1]) {
    b.box('iron', i * w * 0.249, y + 0.13, edge * 0.94, 0.055, h, 0.058);
    b.box('iron', 0, y + 0.13 + h * (0.5 + 0.245 * i), edge * 0.94, w, 0.06, 0.058);
  }
  for (const t of [-1, 1])
    b.box('cement', t * (r - 0.09), y + 0.12, edge - 0.11, 0.19, h, 0.24);
  b.box('cement', 0, y + h - 0.05, edge - 0.08, w, 0.18, 0.2);
  b.box('ink', 0, y + h + 0.12, edge - 0.08, w + 0.11, 0.065, 0.28);
}
