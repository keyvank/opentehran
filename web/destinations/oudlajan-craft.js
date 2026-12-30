import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { groundGroup, height } from '../terrain.js';
import { places } from './oudlajan-plan.js';

export const walnut = 0x512d23, pine = 0x91603d, ink = 0x30292b, brass = 0xcf994a,
  limestone = 0xe7d2ab, ivory = 0xfff3db, jade = 0x18777c, shade = 0x8e613f;
export const both = [-1, 1];
const { cos, sin, PI } = Math;

// Draw the joinery at sash scale, including the small coloured pieces of
// glass between the radial wooden ribs. All houses share one ornament map.
function ornaments(c) {
  const glass = ['#d93636', '#fcbe3a', '#45c8bd', '#8aca66', '#2967cc', '#fdf0be'];
  function rect(col, x, y, w, h) {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  }
  function star(x, y, r, points, ratio, color) {
    c.fillStyle = color;
    c.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const t = i * PI / points, d = i % 2 ? ratio * r : r;
      c.lineTo(x + cos(t) * d, y + sin(t) * d);
    }
    c.closePath();
    c.fill();
  }
  function rosette(x, y, r, n, offset) {
    c.save();
    c.translate(x, y);
    star(0, 0, r, n, .7, '#c78e43');
    star(0, 0, r * .96, n, .69, '#412922');
    for (let i = 0; i < n; i++) {
      star(0, -r * .62, r * .286, 4, .45, glass[(offset + i) % 6]);
      star(0, -r * .59, r * .105, 4, .5, '#fff0bd');
      c.rotate(tau / n);
    }
    star(0, 0, r * .43, n, .73, glass[(offset + 2) % 6]);
    star(0, 0, r * .31, n, .65, '#253b54');
    star(0, 0, r * .2, n, .68, '#ffcb52');
    c.restore();
  }
  for (let id = 0; id < 8; id++) {
    c.save();
    c.translate(id % 3 * 512, Math.floor(id / 3) * 512);
    rect('#3a221d', 0, 0, 512, 512);
    if (id === 0) {
      rect('#19364a', 8, 8, 496, 496);
      for (let j = 0; j < 11; j++) for (let i = 0; i < 10; i++) {
        const x = 25.6 + i * 51.2, y = 16 + j * 47;
        star(x + 25.6, y + 23.5, 23, 4, .62, '#804021');
        star(x + 25.6, y + 23.5, 19, 4, .6, glass[(j + i) % 6]);
        star(x, y, 26, 8, .66, '#c48c50');
        star(x, y, 22, 8, .62, '#522c22');
        star(x, y, 15, 8, .65, glass[(i * 3 + j) % 6]);
      }
      for (let i = 0; i < 3; i++) {
        const x = 91 + 165 * i;
        rect('#4a281e', x - 81, 182, 162, 15);
        for (const k of both) rect('#532f21', x + k * 77 - 7, 182, 14, 330);
        for (let j = 0; j < 2; j++) rosette(x, 273 + 154 * j, 72, 8, i + j);
      }
      rosette(256, 96, 93, 12, 1);
      for (const x of [108, 404]) rosette(x, 126, 54, 8, 2);
    } else if (id === 1) {
      // Pinched white curtains in Modarres' wooden windows.
      for (let i = 0; i < 4; i++) {
        const x = 15 + i * 123;
        rect('#333632', x, 18, 110, 475);
        for (let j = 0; j < 18; j++) {
          c.fillStyle = ['#cec5b6', '#ece7d9', '#fff8ef'][j % 3];
          const a = j * 6 + x, b = 27 + j * 3 + x;
          c.beginPath();
          c.moveTo(a, 95); c.lineTo(a + 7, 95); c.lineTo(b + 4, 277);
          c.lineTo(a + 7, 470); c.lineTo(a, 470); c.lineTo(b, 277); c.fill();
          rect('#e3dace', a, 17, j % 3 === 0 ? 2 : 5, 58);
        }
        rect('#cd9149', x + 23, 270, 63, 12);
      }
    } else if (id === 2 || id === 3) {
      for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) {
        const x = 8 + 101 * i, y = 8 + 100 * j;
        const frost = id === 2 && !(i === 1 && j < 3) && !(i === 2 && j >= 3);
        rect(frost ? ['#9eacac', '#c4c6b8', '#abaeac'][(i + 2 * j) % 3] : '#151d24', x, y, 92, 91);
        if (frost) rect('#ffffff33', x, y, 92, 6);
        else if (id === 2) rosette(x + 46, y + 45, 46, 8, i);
        else for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++)
          star(x + 12 + 23 * a, y + 12 + 22 * b, 12, 4, .64, '#308f91');
      }
    } else if (id === 4) {
      rect('#13345a', 0, 0, 512, 512);
      rosette(256, 256, 251, 16, 2);
    } else if (id === 5) {
      // Sepia street panorama for the exhibition wall.
      rect('#d9c4a4', 0, 0, 512, 512);
      for (let i = 0; i < 510; i += 4) {
        const y = 153 + 33 * cos(i * .034) + 10 * sin(i * .13) + 6 * cos(i);
        rect('#a39b90', i, y, 6, 290);
        rect('#efe6d4', i, y, 6, 13 + 9 * sin(i * .07));
      }
      for (let i = 0; i < 13; i++) {
        const x = 40 * i, y = 260 + 35 * sin(i);
        rect(i % 2 ? '#b79879' : '#cbb499', x, y, 40, 145);
        rect('#654533', x, y - 10, 40, 10);
        for (let j = 0; j < 2; j++) rect('#544539', x + 6 + 17 * j, y + 11, 11, 49);
      }
      for (const x of [184, 315]) {
        rect('#665441', x - 15, 102, 30, 306);
        rect('#3d3127', x - 20, 86, 40, 15);
        for (let i = 0; i < 3; i++) rect('#c4b498', x - 11 + i * 8, 108, 5, 48);
      }
      for (let i = 0; i < 16; i++) {
        const x = 27 + i * 31, y = 366 + cos(i * 6.7) * 35;
        rect('#403632', x - 5, y, 10, 57);
        rect('#352924', x - 8, y - 23, 16, 16);
      }
      for (let i = 0; i < 2300; i++) rect('#fff4da33', i * 73.1 % 512, i ** 2 * 57.1 % 512, 2, 4);
    } else if (id === 6) {
      rect('#942839', 0, 0, 512, 512);
      rect('#edb167', 10, 10, 492, 492);
      rect('#173c5a', 16, 16, 480, 480);
      rect('#ba3a36', 56, 56, 400, 400);
      for (let i = 0; i < 12; i++) for (const x of [36, 476]) {
        star(x, 36 + i * 40, 18, 8, .59, '#f2ce87');
        star(36 + i * 40, x, 18, 8, .59, '#89d8ce');
      }
      for (const x of [112, 400]) for (const y of [112, 400]) rosette(x, y, 52, 8, 5);
      rosette(256, 256, 177, 12, 4);
    } else {
      rect('#563b24', 0, 0, 512, 512);
      for (let j = 0; j < 5; j++) for (let i = 0; i < 24; i++) {
        const x = 11 + 20.5 * i, y = 91 + j * 101;
        const h = 70 + 12 * sin(i * 13 + j);
        rect(['#8a493b', '#c09953', '#3b6865', '#cab696'][(i * 3 + j) % 4], x, y - h, 18, h);
        for (const a of [9, 15, h - 9]) rect('#ecd591', x, y - a, 18, 3);
      }
    }
    c.restore();
  }
  // The ninth cell is split into four enamel plaques.
  const labels = [...places.map(([en, fa]) => [en, fa]), ['Modarres Alley', 'کوچه مدرس']];
  for (const [i, [en, fa]] of labels.entries()) {
    const y = 1024 + i * 128;
    rect('#143359', 1024, y, 512, 128);
    c.lineWidth = 3;
    c.strokeStyle = '#e6c286';
    c.strokeRect(1031, y + 7, 498, 114);
    for (const x of [1060, 1500]) star(x, y + 64, 22, 8, .62, '#57c6bf');
    c.fillStyle = '#fff5db';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.direction = 'rtl';
    c.font = 'bold 47px Vazir, sans-serif';
    c.fillText(fa, 1280, y + 42, 384);
    c.direction = 'ltr';
    c.font = 'bold 28px sans-serif';
    c.fillText(en, 1280, y + 94, 390);
  }
}

export function finishes() {
  const brick = graphic(384, 384, c => {
    c.fillStyle = '#a37653';
    c.fillRect(0, 0, 384, 384);
    for (let i = -1; i < 8; i++) for (let j = 0; j < 24; j++) {
      const x = i * 48 + j % 2 * 24, y = j * 16;
      c.fillStyle = '#faddac';
      c.fillRect(x, y, 46.6, 14.6);
      c.fillStyle = `rgba(121,57,23,${.22 + .13 * sin(((i + 8) % 8) * 71 + j * 93)})`;
      c.fillRect(x, y, 46.6, 14.6);
      c.fillStyle = '#fff4d782';
      c.fillRect(x, y, 45, 1.4);
    }
    for (let i = 0; i < 5500; i++) {
      c.fillStyle = i % 2 ? '#f5ebc642' : '#78402129';
      c.fillRect(i * 69.7 % 384, i ** 2 * 75.31 % 384, 2, 1.5);
    }
  });
  const atlas = graphic(1536, 1536, ornaments);
  return {
    ...mats,
    masonry: lambert(0xfff2d5, brick, { emissive: 0xff9951, emissiveMap: brick }),
    painted: lambert(0xffffff, null, { vertexColors: true, emissive: 0x090604 }),
    orsi: lambert(0xffffff, atlas, { emissive: 0xffc779, emissiveMap: atlas }),
    facing: lambert(0xffffff, atlas, { emissive: 0xffdaae, emissiveMap: atlas }),
    plaque: new T.MeshBasicMaterial({ map: atlas, side: T.DoubleSide }),
    water: mats.poolTile.clone(),
  };
}

const colors = new Map();
const span = ([a, b, c], [x, y, z]) => Math.hypot(x - a, y - b, z - c);

export class House extends Plaza {
  constructor(q) {
    super({});
    this.q = q;
    this.axes = [0, 0, q.c, q.s];
  }
  // Quarter turns; local +z is always the face seen by the visitor.
  at(x, z, turn, draw) {
    const old = this.axes, [a, b, c, s] = old, t = turn * PI / 2;
    this.axes = [a + x * c - z * s, b + x * s + z * c, c * cos(t) - s * sin(t), s * cos(t) + c * sin(t)];
    draw();
    this.axes = old;
  }
  // Hold a basin on a single horizontal plane while paving follows grade.
  level(x, z, draw) {
    const [a, b, c, s] = this.axes;
    this.datum = height(this.q.x + a + x * c - z * s, this.q.z + b + x * s + z * c);
    draw();
    this.datum = undefined;
  }
  quad(key, a, b, c, d, u, v, offset) {
    const [x, z, i, j] = this.axes;
    const point = ([l, h, k]) => {
      const dx = x + l * i - k * j, dz = z + l * j + k * i;
      if (this.datum !== undefined) h += this.datum - height(this.q.x + dx, this.q.z + dz);
      return [dx, h, dz];
    };
    if (key === 'masonry' || key === 'faience') {
      const scale = key === 'masonry' ? 2.15 : .82;
      u = span(a, b) / scale;
      v = span(a, d) / scale;
    }
    const tint = typeof key === 'number';
    super.quad(tint ? 'painted' : key, point(a), point(b), point(c), point(d), u, v, offset);
    if (tint) {
      if (!colors.has(key)) colors.set(key, new T.Color(key).toArray());
      const rgb = colors.get(key);
      (this.parts.painted.tint ??= []).push(...rgb, ...rgb, ...rgb, ...rgb);
    }
  }
  // UV fractions in the selected tile, bottom-up, including curved heads.
  picture(id, a, b, c, d, uv = [0, 0, 1, 0, 1, 1, 0, 1]) {
    const key = id >= 8 ? 'plaque' : id < 3 ? 'orsi' : 'facing';
    const x = (Math.min(id, 8) % 3) * 512, y = id < 8 ? Math.floor(id / 3) * 512 : 1024 + 128 * (id - 8);
    const h = id < 8 ? 512 : 128;
    this.quad(key, a, b, c, d);
    const tex = this.parts[key].uv;
    for (let i = 0; i < 8; i += 2) {
      tex[tex.length - 8 + i] = (x + 3 + uv[i] * 506) / 1536;
      tex[tex.length - 7 + i] = 1 - (y + h - 3 - uv[i + 1] * (h - 6)) / 1536;
    }
  }
  panel(id, x, y, z, w, h) {
    const l = x - w / 2, r = l + w;
    this.picture(id, [l, y, z], [r, y, z], [r, y + h, z], [l, y + h, z]);
  }
  sign(x, y, z, w, i = this.q.i) {
    this.box(walnut, x, y - .045, z, w + .09, w / 4 + .09, .09);
    this.panel(8 + i, x, y, z + .05, w, w / 4);
  }
  // A true arch reveal, with optional solid spandrel above the opening.
  // Passing a picture also crops its fanlight to the same voussoirs.
  arch(x, z, w, spring, rise, top, trim = limestone, id = -1, base = 0) {
    const n = 16, r = w / 2;
    const p = (i, lip, depth) => {
      const t = (i / n - .5) * PI;
      return [x + (r + lip) * sin(t), spring + (rise + lip) * cos(t), z + depth];
    };
    for (let i = 0; i < n; i++) {
      const a = p(i, 0, .13), b = p(i + 1, 0, .13);
      const c = p(i + 1, .14, .13), d = p(i, .14, .13);
      this.quad(i % 2 ? trim : 0xd4a669, a, b, c, d);
      this.quad(shade, p(i, 0, 0), p(i + 1, 0, 0), b, a);
      this.quad(trim, c, d, p(i, .14, 0), p(i + 1, .14, 0));
      if (top) {
        const l = p(i, 0, 0), m = p(i + 1, 0, 0);
        this.quad(limestone, l, m, [m[0], top, z], [l[0], top, z]);
        this.quad(shade, l, m, p(i + 1, 0, -.42), p(i, 0, -.42));
      }
      if (id >= 0) {
        const l = p(i, 0, .006), m = p(i + 1, 0, .006);
        const u = (l[0] - x) / w + .5, v = (m[0] - x) / w + .5, h = spring + rise - base;
        this.picture(id, [l[0], base, l[2]], [m[0], base, m[2]], m, l,
          [u, 0, v, 0, v, (m[1] - base) / h, u, (l[1] - base) / h]);
      }
    }
  }
  window(x, y, z, w, h, id = 1, rise = 0) {
    const trim = id === 0 ? limestone : pine;
    if (rise) this.arch(x, z + .012, w, y + h - rise, rise, 0, trim, id, y);
    else {
      this.panel(id, x, y, z + .022, w, h);
      this.box(walnut, x, y + h, z + .065, w + .19, .095, .13);
    }
    for (const k of both) this.box(trim, x + k * (w / 2 + .055), y, z + .065, .11, h - rise, .135);
    this.box(limestone, x, y - .12, z + .085, w + .32, .12, .195);
    this.box(walnut, x, y + (h - rise) * .85, z + .04, w, .05, .06);
  }
  group(materials) {
    const g = new T.Group(), { x, z, i } = this.q;
    g.position.set(x, 0, z);
    g.name = places[i][0];
    for (const [key, { pos, uv, idx, tint }] of Object.entries(this.parts)) {
      const geometry = new T.BufferGeometry();
      geometry.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      if (tint) geometry.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      geometry.setIndex(idx);
      mesh(g, geometry, materials[key]).castShadow = key === 'masonry';
    }
    groundGroup(g, x, z, [mats.pavers, mats.porcelain, mats.shadow, mats.lampPool]);
    return g;
  }
}
