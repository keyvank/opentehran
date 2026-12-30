import * as T from '../vendor/three.module.min.js';
import { Plaza, tau } from '../plaza.js';
import { mats, graphic, lambert } from '../scenery.js';
import { beam, plaque } from '../architecture.js';
import { groundGroup } from '../terrain.js';

const { cos, sin, abs, PI } = Math;
export const sides = [-1, 1];
export const turn = PI / 2;

// Keep all the small mouldings, tracery and coloured masonry in one draw.
const colours = Object.fromEntries(Object.entries({
  chalk: 0xf9f3e7, marble: 0xeae3d5, cream: 0xf7dfb4, sand: 0xe8c08a,
  buff: 0xc8925a, granite: 0x9b9187, earth: 0x8c4c32, clay: 0xae674c,
  gold: 0xe7ab46, ink: 0x192331, iron: 0x39464d, bronze: 0x95623c,
  oak: 0x68351f, bark: 0x41221c, recess: 0x2a2022, slate: 0x3c4656,
  sea: 0x166b77, blue: 0x14408b, navy: 0x192f62, sky: 0x37b9c9,
  copper: 0x65746d, berry: 0x9e3431, moss: 0x5d782c,
}).map(([key, col]) => [key, new T.Color(col)]));

// Eight-point knot over a second, rotated rosette. Use different scales
// for the close-range revetment and the much lighter turquoise dome tiles.
function mosaic(light) {
  return graphic(512, 512, c => {
    c.fillStyle = light ? '#1b9cae' : '#152e70';
    c.fillRect(0, 0, 512, 512);
    for (let j = 0; j <= 4; j++) for (let i = 0; i <= 4; i++) {
      c.save();
      c.translate(i * 128, j * 128);
      const odd = (i + j) % 2;
      c.fillStyle = light ? (odd ? '#8ad6cb' : '#116b93') : (odd ? '#138d99' : '#3449a2');
      c.strokeStyle = light ? '#e5f1d8' : '#efbb53';
      c.lineWidth = 3;
      c.beginPath();
      for (let k = 0; k < 16; k++) {
        const r = k % 2 ? 40 : 76;
        c.lineTo(cos(k * PI / 8) * r, sin(k * PI / 8) * r);
      }
      c.closePath();
      c.fill();
      c.stroke();
      for (let k = 0; k < 8; k++) {
        c.rotate(PI / 4);
        c.beginPath();
        c.moveTo(0, 5);
        c.bezierCurveTo(-17, 26, -8, 41, 0, 54);
        c.bezierCurveTo(8, 41, 17, 26, 0, 5);
        c.fillStyle = light ? '#4cc5cc' : (k % 2 ? '#f2d5a5' : '#30bbbd');
        c.fill();
        c.fillStyle = light ? '#16498a' : '#792459';
        c.beginPath();
        c.arc(0, 34, 4, 0, tau);
        c.fill();
      }
      c.fillStyle = '#ffdb71';
      c.beginPath();
      c.arc(0, 0, 10, 0, tau);
      c.fill();
      c.restore();
    }
    for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) {
      c.fillStyle = `rgba(15,26,38,${0.13 + 0.1 * sin(i * 5 + j * 1.65)})`;
      c.fillRect(i * 16, j * 16, 15, 15);
    }
  });
}

function fanlight(c) {
  c.fillStyle = '#14283b';
  c.fillRect(0, 0, 192, 384);
  for (let i = 0; i < 8; i++) for (let j = -1; j < 17; j++) {
    const x = i * 24 + 12, y = j * 24 + (i % 2) * 12;
    c.fillStyle = ['#b2d8d5', '#3285a1', '#edb353', '#206984', '#c4513f', '#598b97'][
      (j * j + i * 7) % 6
    ];
    c.beginPath();
    c.moveTo(x, y - 11);
    c.lineTo(x + 11, y);
    c.lineTo(x, y + 11);
    c.lineTo(x - 11, y);
    c.fill();
  }
  for (let i = 0; i <= 4; i++) {
    c.fillStyle = '#19222b';
    c.fillRect(48 * i - 3, 0, 6, 384);
    c.fillRect(0, 96 * i - 3, 192, 6);
  }
}

export function heritageMaterials() {
  if (mats.heritageStone) return;
  mats.heritageStone = lambert(0xffffff, mats.curb.map, { vertexColors: true });
  // Compensate for the ochre aggregate in the shared concrete scan.
  mats.heritageStone.color.setRGB(1.74, 1.78, 2.28);
  mats.heritageTile = lambert(0xffffff, mosaic(false), { emissive: 0x99deff });
  mats.heritageDome = lambert(0xffffff, mosaic(true), { emissive: 0x6adbff });
  mats.heritageGlass = lambert(0x9aaab9, graphic(192, 384, fanlight), { emissive: 0xffc680 });
  for (const m of [mats.heritageTile, mats.heritageDome, mats.heritageGlass]) m.emissiveMap = m.map;
  mats.heritageWater = lambert(0x97e2e4, mats.poolTile.map.clone(), { emissive: 0x064153 });
}

export function setSky(mode) {
  const night = mode === 'night', dusk = mode === 'sunset';
  mats.heritageGlass.emissiveIntensity = night ? 1.5 : dusk ? 0.6 : 0.07;
  mats.heritageTile.emissiveIntensity = mats.heritageDome.emissiveIntensity =
    night ? 0.32 : dusk ? 0.12 : 0;
}

// Frames can nest (e.g. a window on a side of a polygonal belfry).
// Bake the final angle into the vertices *before* sampling the terrain.
export class Court extends Plaza {
  constructor(q) {
    super({ ...q });
    this.frame = { x: 0, z: 0, angle: q.angle, c: q.c, s: q.s };
    this.group = new T.Group();
    this.group.name = q.place[0];
  }
  pt([x, y, z]) {
    const f = this.frame;
    return [f.x + x * f.c - z * f.s, y, f.z + z * f.c + x * f.s];
  }
  at(x, z, delta, draw) {
    const old = this.frame, angle = old.angle + delta;
    const [u, , v] = this.pt([x, 0, z]);
    this.frame = { x: u, z: v, angle, c: cos(angle), s: sin(angle) };
    draw();
    this.frame = old;
  }
  quad(key, a, b, c, d, u, v, offset) {
    const colour = colours[key];
    super.quad(colour ? 'heritageStone' : key, this.pt(a), this.pt(b), this.pt(c), this.pt(d), u, v, offset);
    if (colour) {
      const tint = (this.parts.heritageStone.tint ??= []);
      for (let i = 0; i < 4; i++) tint.push(colour.r, colour.g, colour.b);
    }
  }
  // Plaza's disc cap writes unrotated vertices. Keep the cap in this frame.
  disc(key, x, z, y, a, b, h, n = 24) {
    this.lathe(key, x, z, y, [[a, 0], [a, h], [0, h]], n, b / a);
  }
  tree(x, z, h, kind = 'cypress') {
    const [u, , v] = this.pt([x, 0, z]);
    (this.trees ??= []).push([u, v, h, kind, 0.19]);
    this.floor('shadow', x, z, h, h, 0.214);
  }
  solidBlock(i, key, h) {
    const [x, z, w, d] = this.q.walls[i];
    this.block(key, x, 0, z, w, h, d);
    this.box('granite', x, 0.015, z, w + 0.14, 0.64, d + 0.14);
    this.box('cream', x, 0.64, z, w + 0.2, 0.09, d + 0.2);
    this.box('granite', x, h - 0.21, z, w + 0.26, 0.16, d + 0.26);
    this.box('marble', x, h - 0.05, z, w + 0.4, 0.18, d + 0.4);
  }
  // Scale brick courses by wall length rather than stretching one texture.
  block(key, x, y, z, w, h, d) {
    const a = x - w / 2, b = x + w / 2, l = z - d / 2, r = z + d / 2;
    const corners = [[a, l], [a, r], [b, r], [b, l]];
    const rep = key === 'bond' ? 1.8 : 3.6;
    for (let i = 0; i < 4; i++)
      this.wall(key, corners[i], corners[(i + 1) % 4], y, h, (i % 2 ? w : d) / rep, h / rep);
    this.floor(key, x, z, w, d, y + h, rep);
  }
  sign(x, y, z, w, bg = '#153856', rot = 0) {
    this.at(x, z, rot, () => {
      this.box('gold', 0, y - w / 8 - 0.054, 0, w + 0.11, w / 4 + 0.108, 0.1);
      const [u, , v] = this.pt([0, y, 0.063]);
      plaque(this.group, u, y, v, w, w / 4, this.q.place[1], this.q.place[0],
        bg, '#fff3cd', -this.frame.angle);
    });
  }
  // A true curved soffit with an optional opening. The pointed version
  // joins two arcs at a cusp rather than compressing a semicircle.
  arch(x, y, z, r, h, rise, band, trim, pane, pointed = false, depth = 0.14, top = 0) {
    const spring = y + h - rise;
    const p = (t, d, back = 0) => {
      const u = sin(t * PI);
      const v = pointed ? Math.sqrt(Math.max(0, 1 - abs(u))) : cos(t * PI);
      return [x + u * (r + d), spring + v * (rise + d), z - back];
    };
    const n = r > 2.1 ? 18 : 10;
    for (let i = 0; i < n; i++) {
      const t = i / n - 0.5, s = t + 1 / n, a = p(t, 0), b = p(s, 0);
      const c = p(t, band), d = p(s, band);
      this.quad(trim, a, b, d, c, 0.34, 0.5);
      this.quad(trim, a, p(t, 0, depth), p(s, 0, depth), b, 0.34, 0.5);
      if (pane) this.quad(pane, [a[0], spring, z - depth], [b[0], spring, z - depth],
        p(s, 0, depth), p(t, 0, depth), 1 / n, 0.28, i / n);
      if (top) this.quad(trim, c, d, [d[0], top, z], [c[0], top, z], 0.28, 1);
    }
    if (pane) this.wall(pane, [x - r, z - depth], [x + r, z - depth], y, h - rise);
    for (const k of sides)
      this.box(trim, x + k * (r + band / 2), y, z - depth / 2, band, h - rise, depth);
  }
  window(x, y, z, w, h, frame = 'cream', pointed = false) {
    const r = w * 0.5;
    this.arch(x, y, z + 0.17, r, h, r * (pointed ? 1.33 : 0.94), 0.13,
      frame, 'heritageGlass', pointed);
    this.box(frame, x, y - 0.14, z + 0.05, w + 0.48, 0.14, 0.39);
    this.box('ink', x, y, z + 0.08, 0.055, h, 0.056);
    this.box('ink', x, y + h * 0.51, z + 0.08, w, 0.05, 0.056);
  }
  door(x, z, w, h, frame = 'cream', pointed = false) {
    const rise = w * (pointed ? 0.57 : 0.45), head = h - rise;
    this.arch(x, 0.38, z + 0.33, w / 2, h, rise, 0.26, frame, 'heritageGlass', pointed, 0.29);
    for (const k of sides) {
      const u = x + k * w / 4;
      this.box('bark', u, 0.35, z + 0.09, w * 0.492, head, 0.08);
      for (let i = 0; i < 3; i++) {
        const y = 0.44 + i * head / 3;
        this.box('bronze', u, y, z + 0.144, w * 0.401, head / 3 - 0.15, 0.045);
        this.box('oak', u, y + 0.05, z + 0.177, w * 0.36, head / 3 - 0.25, 0.037);
      }
      this.box('gold', x + k * 0.13, 1.24, z + 0.23, 0.054, 0.44, 0.08);
      this.box(frame, x + k * (w / 2 + 0.13), head + 0.26, z + 0.15, 0.48, 0.19, 0.54);
      this.box('goldLight', x + k * (w / 2 + 0.56), 2.39, z + 0.23, 0.14, 0.38, 0.14);
    }
    for (let i = 0; i < 3; i++)
      this.box('marble', x, 0.14, z + 0.39 + 0.16 * i, w + 1.25 + 0.32 * i, 0.36 - i * 0.1, 0.8);
    this.floor('lampPool', x, z + 1.5, 6, 5, 0.221);
  }
  gable(x, y, z, w, rise, depth, wall, roof = 'slate') {
    for (const k of sides) {
      const end = x + k * w / 2;
      this.quad(roof, [end, y, z + 0.22], [end, y, z - depth - 0.22],
        [x, y + rise, z - depth - 0.22], [x, y + rise, z + 0.22], depth / 3, 2);
      for (const v of [z, z - depth]) {
        this.quad(wall, [end, y, v], [x, y, v], [x, y + rise, v], [end, y, v], w / 5, rise / 2);
        beam(this, roof, [end, y, v], [x, y + rise, v], 0.48, 0.19);
      }
    }
  }
  cross(x, y, z, h, key = 'gold') {
    this.box(key, x, y, z, h * 0.078, h, h * 0.082);
    this.box(key, x, y + h * 0.61, z, h * 0.67, h * 0.081, h * 0.087);
    for (const k of sides)
      this.box(key, x + k * h * 0.31, y + h * 0.55, z, h * 0.065, h * 0.206, h * 0.091);
    this.box(key, x, y + h * 0.93, z, h * 0.2, h * 0.065, h * 0.09);
  }
  complete() {
    const group = this.group;
    this.finish(group);
    for (const m of group.children)
      if ([mats.heritageStone, mats.bond, mats.heritageDome].includes(m.material)) m.castShadow = true;
    groundGroup(group, this.q.x, this.q.z,
      [mats.lanePaving, mats.pavers, mats.grass, mats.lampPool, mats.shadow, mats.heritageWater]);
    group.position.set(this.q.x, 0, this.q.z);
    return group;
  }
}
