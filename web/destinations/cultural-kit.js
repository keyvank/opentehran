import * as T from '../vendor/three.module.min.js';
import { graphic, lambert, mats, mesh } from '../scenery.js';
import { Plaza, tau } from '../plaza.js';
import { drape, height } from '../terrain.js';
import { courts } from './cultural-plan.js';

const { cos, sin, PI } = Math;
export const both = [-1, 1];
const paint = {
  honey: 0xe9b881, wheat: 0xedd3a9, clay: 0xc07d58, russet: 0x9d543f,
  bone: 0xe8dfce, marble: 0xfff6df, ash: 0xb5b0a7, iron: 0x2d3539,
  copper: 0x997047, gold: 0xe4ac46, earth: 0x805238, wood: 0x593224,
  red: 0xbc3e2e, rose: 0xe86070, jade: 0x1c8b87, teal: 0x105462,
  azure: 0x179aae, blue: 0x183a68, leaf: 0x426e35, green: 0x255039,
  white: 0xf6f7ee, black: 0x161b22, shadowLine: 0x695447,
  lamp: 0xffdea1, ice: 0xd7faff, neon: 0xff5237,
};
const tints = Object.fromEntries(Object.entries(paint).map(([k, v]) => [k, new T.Color(v).toArray()]));
const brick = new Set(['honey', 'wheat', 'clay', 'russet']);
const lit = new Set(['lamp', 'ice', 'neon']);
const surfaces = new Set(['stone', 'sand', 'redWalk', 'shadow', 'lampPool']);
const windows = ['sash', 'grid', 'bars', 'arch', 'orsi'];
const plaques = courts.flatMap(q => q.names);
const plaqueRows = Math.ceil(plaques.length / 4);

function frames(c) {
  for (let i = 0; i < 10; i++) {
    const style = windows[i % 5], curved = i % 5 >= 3;
    c.save();
    c.translate(i % 5 * 160, i < 5 ? 0 : 288);
    c.beginPath();
    c.moveTo(0, 288);
    if (curved) {
      c.lineTo(0, 80);
      c.quadraticCurveTo(0, 29, 80, 1);
      c.quadraticCurveTo(160, 29, 160, 80);
    } else {
      c.lineTo(0, 0);
      c.lineTo(160, 0);
    }
    c.lineTo(160, 288);
    c.closePath();
    c.clip();
    c.fillStyle = '#211b1b';
    c.fillRect(0, 0, 160, 288);
    c.strokeStyle = style === 'orsi' ? '#e5b254' : '#442b20';
    c.lineWidth = 18;
    c.stroke();
    const g = c.createLinearGradient(0, 0, 38, 280);
    g.addColorStop(0, i < 5 ? '#1b2937' : '#846549');
    g.addColorStop(.48, i < 5 ? '#668288' : '#e5b378');
    g.addColorStop(1, '#1b2832');
    c.fillStyle = g;
    c.fillRect(9, 12, 142, 267);
    const cols = [2, 4, 7, 3, 5][i % 5], rows = [4, 6, 3, 4, 7][i % 5];
    for (let j = 0; j < cols; j++) for (let l = 0; l < rows; l++) {
      const w = 142 / cols, h = 267 / rows, x = j * w + 9, y = l * h + 12;
      c.fillStyle = style === 'orsi'
        ? ['#d3ae61', '#217081', '#802f32', '#36376f', '#69a284'][(j * 3 + l * l) % 5]
        : (j + l) % 3 ? '#02132719' : '#fdebb919';
      c.fillRect(x, y, w, h);
      c.strokeStyle = style === 'orsi' ? '#fbd789' : '#281e1a';
      c.lineWidth = style === 'bars' ? 5 : 3;
      c.strokeRect(x, y, w, h);
      if (style === 'orsi') {
        c.beginPath();
        c.moveTo(x, y + h / 2);
        c.lineTo(x + w / 2, y);
        c.lineTo(x + w, y + h / 2);
        c.lineTo(x + w / 2, y + h);
        c.closePath();
        c.lineWidth = 1.4;
        c.stroke();
      }
    }
    c.restore();
  }
}

function signage(c) {
  plaques.forEach(([fa, en], i) => {
    c.save();
    c.translate((i % 4) * 512, Math.floor(i / 4) * 128);
    c.fillStyle = ['#143748', '#255149', '#62332d', '#302836'][i % 4];
    c.fillRect(0, 0, 512, 128);
    c.strokeStyle = '#e9b873';
    c.lineWidth = 2.5;
    c.strokeRect(7, 7, 498, 114);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'bold 47px Vazir, sans-serif';
    c.direction = 'rtl';
    c.fillStyle = '#fff6db';
    c.fillText(fa, 256, 43, 466);
    c.direction = 'ltr';
    c.font = 'bold 28px Inter, sans-serif';
    c.fillStyle = '#ffdb91';
    c.fillText(en, 256, 94, 465);
    c.restore();
  });
}

// Draw a small edition of original prints for the gallery and foyer walls.
function prints(c) {
  const inks = ['#b54738', '#202c48', '#137479', '#dd9734', '#eee3b3', '#422e44'];
  for (let i = 0; i < 8; i++) {
    c.save();
    c.translate((i % 4) * 192, Math.floor(i / 4) * 256);
    c.beginPath();
    c.rect(0, 0, 192, 256);
    c.clip();
    c.fillStyle = inks[i % 6];
    c.fillRect(0, 0, 192, 256);
    const disc = (x, y, r, k) => {
      c.fillStyle = inks[k % 6];
      c.beginPath();
      c.arc(x, y, r, 0, tau);
      c.fill();
    };
    if (i < 4) {
      disc(i % 2 ? 68 : 128, 69, 37, 4);
      for (let j = 0; j < 5; j++) {
        c.fillStyle = inks[(j + 1 + i) % 6];
        c.beginPath();
        c.moveTo(0, 256);
        for (let n = 0; n < 8; n++) c.lineTo(n * 30, 123 + 21 * j + 31 * cos(n * 3.8 + i + j));
        c.lineTo(192, 256);
        c.fill();
      }
      for (let j = 0; j < 5; j++) {
        c.fillStyle = '#0c2527';
        c.beginPath();
        c.ellipse(32 + j * 26, 188, 9, 26 + 15 * cos(i + j), .05, 0, tau);
        c.fill();
      }
    } else {
      disc(97, 113, 70, i + 2);
      for (let j = 0; j < 16; j++) {
        c.fillStyle = inks[(i + 1 + j % 3) % 6];
        c.beginPath();
        c.ellipse(96 + 49 * cos(tau * j / 16), 113 + 49 * sin(tau * j / 16),
          9, 36, tau * j / 16 + i, 0, tau);
        c.fill();
      }
      disc(96, 113, 23, i + 5);
      c.fillStyle = '#ffe4b2';
      for (let j = 0; j < 3; j++) c.fillRect(41 + 12 * j, 210 + j * 9, 110 - j * 24, 3);
    }
    c.restore();
  }
}

export function palette() {
  const brickwork = graphic(256, 256, c => {
    c.fillStyle = '#b7aca5';
    c.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) {
      const value = Math.floor(235 + 16 * sin(13 * j + 7 * i));
      c.fillStyle = `rgb(${value},${value},${value})`;
      c.fillRect(32 * i + (j % 2) * 16, 16 * j, 31, 14.6);
      c.fillStyle = '#57483a33';
      c.fillRect(32 * i + (j % 2) * 16, 16 * j, 31, 1.3);
    }
  });
  const basic = opts => new T.MeshBasicMaterial({ side: T.DoubleSide, ...opts });
  const pictures = graphic(768, 512, prints), panes = graphic(800, 576, frames);
  return {
    plain: lambert(0xffffff, null, { vertexColors: true }),
    bricks: lambert(0xffffff, brickwork, { vertexColors: true }),
    shine: basic({ vertexColors: true }),
    print: lambert(0xffffff, pictures, { emissive: 0x47413c, emissiveMap: pictures }),
    glass: lambert(0xffffff, panes, { alphaTest: .52, emissiveMap: panes, emissive: 0x665544 }),
    signs: basic({ map: graphic(2048, 128 * plaqueRows, signage) }),
    stone: mats.porcelain, sand: mats.walk, redWalk: mats.pavers, tile: mats.faience,
    pool: mats.poolTile, lampPool: mats.lampPool, shadow: mats.shadow,
    plane: mats.plane, cypress: mats.cypress,
  };
}

// Rigid pieces have one local horizontal datum; surface layers go through
// terrain.drape, including the SW–NE cuts in long paving and shadow quads.
// Batch by *shader*, not by paint colour. No writes to the city's materials.
export class Museum extends Plaza {
  constructor(q) {
    super({});
    this.plan = q;
    this.jets = [];
    this.base = height(q.x, q.z);
    this.frame = [0, 0, 1, 0];
  }
  rise(u, v) {
    const q = this.plan;
    return height(q.x + q.c * u - q.s * v, q.z + q.s * u + q.c * v);
  }
  at(x, z, draw, angle = 0, base = this.rise(x, z)) {
    const f = this.frame, h = this.base;
    this.base = base;
    this.frame = [x, z, cos(angle), sin(angle)];
    draw();
    this.frame = f;
    this.base = h;
  }
  point(x, y, z, ground = false) {
    const [a, b, c, s] = this.frame, q = this.plan;
    const u = a + c * x - s * z, v = b + s * x + c * z;
    return [q.c * u - q.s * v, ground ? y : y + this.base, q.s * u + q.c * v];
  }
  quad(key, a, b, c, d, u = 1, v = 1) {
    const tint = tints[key], name = !tint ? key : brick.has(key) ? 'bricks' : lit.has(key) ? 'shine' : 'plain';
    const ground = surfaces.has(name);
    const p = t => this.point(...t, ground);
    super.quad(name, p(a), p(b), p(c), p(d), u, v);
    if (tint) (this.parts[name].tint ??= []).push(...tint, ...tint, ...tint, ...tint);
  }
  finish(parent, palette) {
    for (const [k, part] of Object.entries(this.parts)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(part.pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(part.uv, 2));
      if (part.tint) g.setAttribute('color', new T.Float32BufferAttribute(part.tint, 3));
      g.setIndex(part.idx);
      if (surfaces.has(k)) drape(g, this.plan.x, this.plan.z);
      else g.computeVertexNormals();
      const m = mesh(parent, g, palette[k]);
      m.name = k;
      m.castShadow = k === 'bricks' || k === 'plain' || k === 'plane' || k === 'cypress';
    }
    parent.position.set(this.plan.x, 0, this.plan.z);
    parent.name = 'Culture · ' + this.plan.id;
  }
  box(key, x, y, z, w, h, d) {
    if (brick.has(key) || key === 'tile') {
      const rep = key === 'tile' ? 1.2 : 2.3;
      for (const k of both) {
        this.wall(key, [x - w / 2, z + k * d / 2], [x + w / 2, z + k * d / 2], y, h, w / rep, h / rep);
        this.wall(key, [x + k * w / 2, z - d / 2], [x + k * w / 2, z + d / 2], y, h, d / rep, h / rep);
      }
      this.floor(key, x, z, w, d, y + h, rep);
    } else super.box(key, x, y, z, w, h, d);
    if (y > 1.8) this.floor(key, x, z, w, d, y);
  }
  disc(key, x, z, y, a, b, h, n = 16) {
    this.lathe(key, x, z, y, [[a, 0], [a, h], [0, h]], n, b / a);
  }
  panel(key, i, cols, rows, x, y, z, w, h) {
    this.wall(key, [x - w / 2, z], [x + w / 2, z], y, h);
    const u = (i % cols) / cols, v = 1 - (1 + Math.floor(i / cols)) / rows;
    const l = u + .0013, r = u + 1 / cols - .0013, b = v + .002, t = v + 1 / rows - .002;
    this.parts[key].uv.splice(-8, 8, l, b, r, b, r, t, l, t);
  }
  sign(i, x, y, z, w, h = w * .235) {
    this.box('copper', x, y - .06, z, w + .13, h + .12, .13);
    this.panel('signs', plaques.indexOf(this.plan.names[i]), 4, plaqueRows, x, y, z + .076, w, h);
  }
  art(i, x, y, z, w = 1.25, h = w * 1.34) {
    this.box('copper', x, y - .08, z, w + .16, h + .16, .11);
    this.panel('print', i % 8, 4, 2, x, y, z + .064, w, h);
    this.box('lamp', x, y + h + .16, z + .13, w * .7, .049, .08);
  }
  arch(key, x, y, z, r, h, band, pointed = false, from = 0) {
    const p = (t, a) => [x + (r + a) * sin(t), y + (h + a) *
      (pointed ? Math.sqrt(1 - Math.abs(sin(t))) : cos(t)), z];
    const count = r > 2 ? 24 : 10;
    for (let i = 0; i < count; i++) {
      const t = (i / count - .5) * PI, u = t + PI / count;
      this.quad(key, p(t, 0), p(u, 0), p(u, band), p(t, band), .33, .6);
    }
    for (const k of both) this.box(key, x + k * (r + band / 2), from, z, band, y - from, .14);
  }
  // The arch is a real opening with a curved intrados, not a dark paint fill.
  vault(key, x, z, front, span, spring, crown, top, band = 'bone') {
    const y = t => spring + (crown - spring) * cos(t);
    const p = (t, v, h = y(t)) => [x + span / 2 * sin(t), h, v];
    for (let i = 0; i < 18; i++) {
      const t = (i / 18 - .5) * PI, u = t + PI / 18;
      for (const v of [z, front])
        this.quad(key, p(t, v), p(u, v), p(u, v, top), p(t, v, top), .29, 1);
      this.quad('shadowLine', p(t, z), p(u, z), p(u, front), p(t, front));
    }
    this.floor(key, x, (z + front) / 2, span, front - z, top, 2.3);
    this.arch(band, x, spring, front + .09, span / 2, crown - spring, .32);
  }
  bays(z, x, width, h, rows, style, fancy = true) {
    if (!rows || width < 1.5) return;
    const n = Math.max(1, Math.round(width / (style === 'grid' ? 4.65 : 3.93)));
    const step = width / n, dh = (h - .8) / rows;
    for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) {
      const a = x + step * (i + .5 - n / 2);
      const w = step * (style === 'bars' ? .31 : style === 'grid' ? .75 : .55);
      const b = style === 'bars' ? .45 : .65, y = .4 + dh * (j + .58 - b / 2);
      const ix = windows.indexOf(style) + (style !== 'bars' && (i + 3 * j) % 4 === 1 ? 5 : 0);
      this.panel('glass', ix, 5, 2, a, y, z + .048, w, b * dh);
      if (!fancy) continue;
      this.box('bone', a, y - .145, z + .14, w + .35, .145, .36);
      if (style === 'arch' || style === 'orsi') {
        const rise = .277 * b * dh;
        this.arch(style === 'orsi' ? 'tile' : 'wheat', a, y + b * dh - rise, z + .105,
          w / 2, rise, .135, true, y);
      } else if (style === 'sash') this.box('bone', a, y + b * dh, z + .09, w + .41, .26, .29);
    }
  }
  shell(x, z, w, d, h, key, rows, style, opening = 0, depth = 0, clear = 0) {
    const front = z + d / 2;
    const block = (a, v, width, size) => {
      this.box(key, a, -2.5, v, width, h + 2.5, size);
      this.box('ash', a, -2.5, v, width + .13, 3.22, size + .13);
    };
    this.at(x, z, () => {
      const edge = d / 2;
      if (opening) {
        const side = (w - opening) / 2;
        for (const k of both) {
          const a = k * (side + opening) / 2;
          block(a, 0, side, d);
          this.bays(edge, a, side, h, rows, style);
        }
        block(0, -depth / 2, opening, d - depth);
        this.box(key, 0, clear, edge - depth / 2, opening, h - clear, depth);
        this.box('shadowLine', 0, clear - .04, edge - depth / 2, opening, .044, depth);
        this.floor('stone', 0, edge - depth / 2, opening, depth + .8, .165, 2);
        const n = Math.max(1, Math.floor(opening / 2.6));
        for (let i = 0; i < n; i++) {
          const a = opening * ((i + .5) / n - .5);
          this.art((i + this.plan.id.length) % 8, a, 1.13, edge - depth + .09, Math.min(1.56, opening / n * .63));
          this.box('lamp', a, clear - .12, edge - depth * .51, .16, .1, depth * .63);
        }
        this.floor('lampPool', 0, edge - depth / 2, opening, depth, .195);
      } else {
        block(0, 0, w, d);
        this.bays(edge, 0, w, h, rows, style);
      }
      this.box('shadowLine', 0, h - .37, 0, w + .35, .19, d + .35);
      this.box('bone', 0, h - .18, 0, w + .62, .35, d + .62);
      this.box('ash', 0, h + .17, 0, w - .45, .16, d - .45);
      this.floor('shadow', 0, 0, w * 1.45 + 6, d * 1.5 + 6, .184);
    });
    const base = this.rise(x, z);
    for (const k of both) this.at(x + w * k / 2, z,
      () => this.bays(0, 0, d, h, rows, style, false), -k * PI / 2, base);
    this.at(x, front - d, () => this.bays(0, 0, w, h, rows, style, false), PI, base);
  }
  mass(...args) {
    this.shell(...args);
  }
  hall(x, front, w, d, h, opening, depth, key, rows, style, clear) {
    this.shell(x, front - d / 2, w, d, h, key, rows, style, opening, depth, clear);
  }
  path(x, z, w, d, color) {
    this.floor(color === 'red' ? 'redWalk' : color, x, z, w, d,
      color === 'sand' ? .122 : color === 'red' ? .134 : .149, color === 'sand' ? 3 : 2.4);
  }
  tree(x, z, w, d, h, kind) {
    this.at(x, z, () => {
      const r = h * (kind === 'plane' ? .47 : .28);
      for (const a of [.51, 2.08]) this.wall(kind, [-r * cos(a), -r * sin(a)], [r * cos(a), r * sin(a)], .02, h);
      this.disc('wood', 0, 0, -.2, .15, .15, 2.2, 6);
      this.floor('shadow', 0, 0, r * 2.8, r * 2.8, .182);
    });
  }
  lamp(x, z) {
    this.at(x, z, () => {
      this.lathe('iron', 0, 0, 0, [[.19, 0], [.16, .41], [.066, .6], [.048, 3.22], [.26, 3.31]], 7);
      this.disc('lamp', 0, 0, 3.31, .19, .19, .41, 8);
      this.lathe('iron', 0, 0, 3.72, [[.32, 0], [.12, .16], [0, .34]], 8);
      this.floor('lampPool', 0, 0, 11, 11, .219);
    });
  }
  seat(x, z, w, d, side) {
    this.at(x, z, () => this.bench(0, 0, 0), side * PI / 2);
  }
  bed(x, z, w, d, color) {
    // Break the parterres into short terraces on the Tehran grade.
    if (Math.max(w, d) > 8) {
      for (const k of both) {
        if (d > w) this.bed(x, z + k * d / 4, w, d / 2, color);
        else this.bed(x + k * w / 4, z, w / 2, d, color);
      }
      return;
    }
    this.at(x, z, () => {
      this.box('green', 0, -.53, 0, w, .97, d);
      const count = Math.min(170, Math.ceil(w * d * 4));
      for (let i = 0; i < count; i++) {
        const u = w * ((i * .618) % 1 - .5), v = d * ((i * .3217) % 1 - .5);
        const y = .61 + .09 * cos(i * 6.1), key = i % 5 === 0 ? 'white' : color;
        for (const k of both) this.quad(key, [u - .04, .4, v], [u + .04, .4, v],
          [u + .15, y, v + k * .14], [u - .15, y, v - k * .14]);
      }
    });
  }
  pool(x, z, w, d, n, oval) {
    const a = w / 2, b = d / 2;
    const base = Math.max(...both.flatMap(k => both.map(j => this.rise(x + k * a, z + j * b))));
    this.at(x, z, () => {
      if (oval) {
        this.disc('bone', 0, 0, -1.6, a, b, 2, 36);
        this.disc('pool', 0, 0, .4, a - .26, b - .26, .012, 36);
        this.ring('azure', 0, 0, .425, a - .21, b - .21, .11, 36);
      } else {
        this.box('bone', 0, -1.5, 0, w, 1.9, d);
        this.floor('pool', 0, 0, w - .51, d - .51, .413, 3.5);
        for (const k of both) {
          this.box('teal', 0, .42, k * (b - .25), w - .42, .04, .089);
          this.box('teal', k * (a - .25), .42, 0, .089, .04, d - .5);
        }
      }
      for (let i = 0; i < n; i++) {
        const t = i * tau / n, f = (i + .5) / n - .5;
        const u = oval && n > 1 ? a * .53 * cos(t) : w > d ? w * .83 * f : 0;
        const v = oval && n > 1 ? b * .53 * sin(t) : d >= w ? d * .83 * f : 0;
        this.disc('ice', u, v, .421, .11, .11, .082, 6);
        this.jets.push(this.point(u, .49, v));
      }
    }, 0, base);
  }
  column(x, z, w, d, h, key) {
    const r = .5 * w;
    this.at(x, z, () => {
      this.lathe(key, 0, 0, 0, [[r, -.42], [r, .48], [.75 * r, .6], [.64 * r, h - .47],
        [r, h - .23], [r * 1.19, h + .36]], 12);
      this.disc(key, 0, 0, h + .36, r * .8, r * .8, .51, 10);
      this.disc('copper', 0, 0, h - .51, r * .8, r * .8, .13, 12);
    });
  }
}
