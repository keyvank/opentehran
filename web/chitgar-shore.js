import * as T from './vendor/three.module.min.js';
import { Batch, mats, polygon, graphic, lambert } from './scenery.js';
import { groundGroup, height } from './terrain.js';
import { beam, plaque, display } from './architecture.js';
import { Plaza, tau } from './plaza.js';
import { lake } from './chitgar-plan.js';
import { pedestrians } from './pedestrians.js';

const { cos, sin, abs, hypot, min, max } = Math;
const sides = [-1, 1];

export function finishShore(b, parent) {
  const group = new T.Group();
  b.finish(group);
  groundGroup(group, 0, 0, [mats.pavers, mats.porcelain, mats.grass, mats.pebble,
    mats.lakeDeck, mats.bikeTrack, mats.shadow, mats.lampPool, mats.enamel]);
  parent.add(group);
  return group;
}

export function shoreMaterials() {
  mats.pebble = lambert(0xffead1, graphic(512, 512, c => {
    c.fillStyle = '#b7a593';
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9800; i++) {
      c.fillStyle = ['#e1d7bc', '#9c907c', '#d2c7af', '#a8a095', '#c4b8aa'][i % 5];
      c.beginPath();
      c.ellipse(256 + sin(i * 35) * 233 + 21 * sin(i), (i * 19.897) % 512,
        3.2 + sin(i), 2.67, i * 0.41, 0, tau);
      c.fill();
    }
  }));
  mats.lakeDeck = lambert(0xffffff, graphic(512, 512, c => {
    for (let i = 0; i < 21; i++) {
      const y = i * 512 / 21;
      c.fillStyle = i % 2 ? '#986043' : '#a66f4c';
      c.fillRect(0, y, 512, 25);
      c.fillStyle = '#503928';
      c.fillRect(0, y, 512, 1.91);
      for (let j = 0; j < 20; j++) {
        c.fillStyle = '#fbe8bc15';
        c.fillRect((i * j * 47) % 512, y + j + 2, 183, 0.81);
      }
    }
  }));
  mats.bikeTrack = lambert(0xb7564e, mats.curb.map);
  mats.quay = lambert(0xa6a198, mats.curb.map);
  mats.canopyCream = lambert(0xfaf0d7, mats.curb.map);
}

// Draw a continuous ribbon with a common normal at each joint. The mapped
// pedestrian circuit winds clockwise in the east/south game coordinates.
function path(points, emit) {
  const n = points.length - 1;
  const closed = points[0][0] === points[n][0] && points[0][1] === points[n][1];
  const normals = [];
  for (let i = 0; i < n; i++) {
    const dx = points[i + 1][0] - points[i][0], dz = points[i + 1][1] - points[i][1];
    const l = hypot(dx, dz) || 1;
    normals.push([-dz / l, dx / l, l]);
  }
  const offsets = points.map((_, i) => {
    const a = normals[i - 1] || normals[closed ? n - 1 : 0];
    const b = normals[i] || normals[closed ? 0 : n - 1];
    const k = max(1.13, 1 + a[0] * b[0] + a[1] * b[1]);
    return [(a[0] + b[0]) / k, (a[1] + b[1]) / k];
  });
  let start = 0;
  for (let i = 0; i < n; i++) {
    const [x, z] = points[i], [nx, nz, l] = normals[i];
    const p = (t, r, h) => [x + nz * t * l + r * (offsets[i][0] * (1 - t) + offsets[i + 1][0] * t),
      h, z - nx * t * l + r * (offsets[i][1] * (1 - t) + offsets[i + 1][1] * t)];
    const every = (step, fn, shift = 0) => {
      const first = Math.ceil((start - shift) / step) * step + shift;
      for (let d = first; d < start + l; d += step) fn((d - start) / l, d);
    };
    emit(p, l, start, every, Math.atan2(-nx, nz));
    start += l;
  }
}

function strip(b, p, l, start, key, r, t, h, y = h, repeat = 3) {
  b.quad(key, p(0, r, h), p(1, r, h), p(1, t, y), p(0, t, y),
    l / repeat, max(0.05, hypot(t - r, y - h) / repeat), start / repeat);
}

function wave(b) {
  // Pairs of rolled timber ribs over the south walk. Lacquered soffits,
  // diagonally braced outer arches, dark stone feet and a woven canopy.
  const p = (x, y, z) => [-16795 + x * 0.977 - z * 0.211, y, -4461 + z * 0.977 + x * 0.211];
  for (let j = -18; j <= 18; j++) {
    const x = j * 2.2;
    const rise = 4.12 + 3.92 * (0.5 + 0.5 * cos(x * 0.177));
    const arch = (i, off = 0) => {
      const t = i * Math.PI / 14;
      return p(x + off, 0.25 + rise * sin(t), 4.91 * cos(t) + sin(t) * sin(x * 0.12));
    };
    for (let i = 0; i < 14; i++) {
      b.quad('lakeDeck', arch(i, -0.179), arch(i, 0.179), arch(i + 1, 0.179), arch(i + 1, -0.179));
      for (const s of sides) beam(b, 'earth', arch(i, 0.176 * s), arch(i + 1, 0.176 * s), 0.11, 0.17);
      if (j % 4 === 0) {
        const [u, v, w] = arch(i);
        const [a, h, c] = arch(i + 1);
        beam(b, 'ivory', [u, v + 0.44, w], [a, h + 0.44, c], 0.091);
        beam(b, 'ivory', arch(i), [a, h + 0.44, c], 0.071);
      }
    }
    if (j % 4 === 0) for (const s of sides) {
      const [u, , v] = p(x, 0, 4.91 * s);
      b.box('slate', u, 0.18, v, 1.04, 0.94, 1.04);
    }
    if (j === 18) continue;
    const y = 6.08 + 2 * cos((x + 2.2) * 0.177);
    for (const s of sides) {
      b.quad('canopyCream', p(x, rise + 0.42, 0), p(x + 2.2, y + 0.42, 0),
        p(x + 2.2, y - 0.72, s * 3.4), p(x, rise - 0.72, s * 3.4));
      beam(b, 'goldLight', p(x, rise - 0.89, s * 3.1), p(x + 2.2, y - 0.89, s * 3.1), 0.062);
    }
  }
}

function mall(parent) {
  const b = new Plaza({});
  polygon(b, 'porcelain', [[-16208, -5090], [-16146, -5107], [-16094, -4732],
    [-16178, -4720], [-16194, -4816], [-16194, -4947]], 0.14, 3.2);
  for (const [k, outline] of lake.bam.entries()) {
    const h = [10.26, 11.84, 9.56][k];
    polygon(b, 'quay', outline.slice(0, -1), h, 5);
    const area = outline.slice(1).reduce((sum, [x, z], i) =>
      sum + outline[i][0] * z - x * outline[i][1], 0);
    for (let i = 1; i < outline.length; i++) {
      const a = outline[i - 1], e = outline[i];
      const dx = e[0] - a[0], dz = e[1] - a[1], l = hypot(dx, dz);
      if (l < 0.02) continue;
      const side = Math.sign(area);
      const p = (f, y, r = 0) =>
        [a[0] + f * dx + side * r * dz / l, y, a[1] + f * dz - side * r * dx / l];
      b.wall('bond', a, e, 0, h, l / 2.1, h / 3.32);
      const bays = Math.ceil(l / 4.35);
      for (let j = 0; j < bays; j++) {
        const f = j / bays, g = (j + 1) / bays;
        const band = (key, y, z, r) =>
          b.quad(key, p(f, y, r), p(g, y, r), p(g, z, r), p(f, z, r));
        if (l > 2.2) {
          band('glass', 0.37, 4.25, 0.081);
          band('glass', 5.57, h - 1.36, 0.09);
          if (side * dz < 0 && l > 6) {
            const edge = s => {
              const [x, , z] = p(s, 0, 0.108);
              return [x, z];
            };
            display(b, edge(f), edge(g), 0.44, 2.85, i + 5 * k + j);
            band('clear', 0.39, 3.64, 0.132);
            for (const y of [0.41, 3.24, 6.1]) beam(b, 'iron', p(f, y, 0.17), p(g, y, 0.17), 0.085);
            for (const y of [5.66, 6.46]) beam(b, 'steel', p(f, y, 0.91), p(g, y, 0.91), 0.057);
            b.rod('metal', p(f, 5.1, 0.91), p(f, 6.47, 0.91), 0.047);
            b.quad('quay', p(f, 5.05, 0), p(g, 5.05, 0), p(g, 5.05, 0.97), p(f, 5.05, 0.97));
          }
          for (const t of [f, (f + g) / 2]) b.rod('iron', p(t, 0.17, 0.14), p(t, h, 0.14), 0.065);
          b.rod('stoneRose', p(f, 0.1, 0.22), p(f, h, 0.22), 0.21, 0.21, 6);
          for (const y of [4.24, h - 1.33]) beam(b, 'goldLight', p(f, y, 0.21), p(g, y, 0.21), 0.072);
          if (j % 2 === 0) b.quad(k === 1 ? 'teal' : 'canopyCream', p(f, 3.98, 0.21), p(g, 3.98, 0.21),
            p(g, 3.33, 2.16), p(f, 3.33, 2.16));
        }
        for (const y of [5.1, h]) beam(b, 'ivory', p(f, y), p(g, y), 0.67, 0.28);
      }
      if (l > 11 && side * dz < 0) {
        const [x, y, z] = p(0.5, 4.74, 0.39);
        plaque(parent, x, height(x, z) + y, z, 4.6, 0.91, 'بام‌لند', 'BAM LAND',
          '#293337', '#f9dab3', Math.atan2(side * dz, -side * dx));
      }
    }
  }
  for (let i = 0; i < 19; i++) {
    const x = -16184 + (i > 11 ? (i - 11) * 1.4 : 0), z = -5026 + i * 12.52;
    b.rod('iron', [x, 0, z], [x, 3.52, z], 0.062);
    if (i % 2 === 0) {
      b.lamp(x + 5.28, z + 4.9);
      b.tree(x - 5.68, z + 3.6, 6.35, 'plane', 0.17);
      b.box('stoneRose', x + 5.28, 0.11, z, 2.42, 0.36, 1.75);
      b.tree(x + 5.28, z, 1.52, 'hedge', 0.45);
    }
    b.disc('earth', x, z, 0.89, 0.94, 0.94, 0.12, 12);
    for (let j = 0; j < 8; j++) {
      const p = a => [x + 2.47 * cos(a * tau / 8), 2.56, z + 2.47 * sin(a * tau / 8)];
      const top = [x, 3.52, z];
      b.quad(j % 2 ? 'ivory' : 'canopy', top, p(j), p(j + 1), top);
      if (j % 2) {
        const u = x + 1.52 * cos(j * tau / 8), v = z + 1.52 * sin(j * tau / 8);
        b.box('earth', u, 0.54, v, 0.59, 0.097, 0.61);
        b.box('iron', u, 0.17, v, 0.12, 0.39, 0.12);
      }
    }
  }
  for (let i = 0; i < 12; i++) {
    const x = -16163 + 4.13 * sin(i * 0.59), z = -5030 + i * 14.5;
    b.box('quay', x, 0.13, z, 3.62, 0.45, 5.35);
    b.box('leaf', x, 0.58, z, 3.51, 0.061, 5.26);
    b.tree(x, z, 5.4 + sin(i) * 1.7, i % 3 ? 'plane' : 'cypress', 0.51);
    for (const s of sides) {
      b.tree(x, z + s * 1.42, 1.36, 'hedge', 0.59);
      b.bench(x + 2.2 * s, z, -s * tau / 4);
    }
  }
  finishShore(b, parent);
}

function bank(parent) {
  const b = new Plaza({});
  // The paths and the waterline are independently surveyed. Triangulate
  // the strip between them instead of extruding a constant-width beach.
  const loop = line => line.slice(0, -1).map(([x, z]) => new T.Vector2(x, z));
  const rim = loop(lake.walk), basin = loop(lake.shore);
  const faces = T.ShapeUtils.triangulateShape(rim, [basin]);
  const vertices = rim.concat(basin);
  for (const face of faces) {
    const [a, u, v] = face.map(i => vertices[i]);
    const x = (a.x + u.x + v.x) / 3, z = (a.y + u.y + v.y) / 3;
    const beach = z < -5556 && x > -17313 && x < -16940;
    const key = beach ? 'pebble' : x > -16444 || z > -4684 ? 'porcelain' : 'grass';
    const data = (b.parts[key] ??= { pos: [], idx: [], uv: [] });
    for (const pt of [a, u, v]) {
      data.idx.push(data.pos.length / 3);
      data.pos.push(pt.x, 0.152, pt.y);
      data.uv.push(pt.x / 3.5, pt.y / 3.5);
    }
  }
  path(lake.shore, (p, l, start, every) => {
    const [x, , z] = p(0.5, 0, 0);
    const beach = z < -5556 && x < -16940 && x > -17313;
    const south = z > -4730;
    const east = x > -16271;
    const width = beach ? 2 : south || east ? 3.55 : 1.12;
    strip(b, p, l, start, 'quay', 0, 0, 0, 0.251);
    strip(b, p, l, start, beach ? 'pebble' : 'porcelain', 0, width, 0.251, 0.198);
    if (east || south) {
      for (const y of [0.48, 0.73, 0.98, 1.24])
        strip(b, p, l, start, y > 1 ? 'steel' : 'metal', 0.28, 0.28, y, y + (y > 1 ? 0.064 : 0.022));
      every(2.94, t => {
        for (let j = 0; j < 3; j++) {
          const point = i => p(t, 0.3 + 0.14 * sin(i * Math.PI / 3), 0.24 + i * 0.345);
          beam(b, 'slate', point(j), point(j + 1), 0.087, 0.07);
        }
      });
    } else every(3.41, (t, d) => {
      if ((x < -17465 && z > -5160 && z < -5085) || (x > -16448 && z < -5384)) return;
      const q = p(t, beach ? 0.68 : 0.022, 0.181);
      b.ball('quay', ...q, 0.37 + 0.13 * cos(d), 0.29, 0.39, 5);
    });
  });
  for (let i = 0; i < 12; i++) {
    const x = -17275 + i * 19;
    const z = -5633 + 0.16 * (x + 17275);
    b.bench(x, z, 0.15);
    if (i % 3 === 0) {
      b.lamp(x + 1.76, z, 4.75);
      b.tree(x + 3.66, z, 5.16, 'plane', 0.14);
    }
  }
  for (const [x, z, fa, label] of [[-16405, -5417, 'اسکله شرقی', 'East Pier'],
    [-17499, -5115, 'اسکله غربی', 'West Pier']]) {
    b.rod('iron', [x, 0.14, z], [x, 3.04, z], 0.072);
    for (const sign of sides)
      plaque(parent, x + sign * 0.072, height(x, z) + 2.57, z, 3.13, 0.82, fa, label,
        '#17535b', '#fff8dc', sign * Math.PI / 2);
  }
  for (const [i, line] of lake.piers.entries()) path(line, (p, l, start, every) => {
    strip(b, p, l, start, 'lakeDeck', -1.74, 1.74, 0.326);
    for (const s of sides) {
      strip(b, p, l, start, 'iron', s * 1.74, s * 1.74, 0, 0.33);
      strip(b, p, l, start, 'ivory', s * 1.74, s * 1.6, 0.334);
      every(4.35, (t, d) => {
        b.rod('metal', p(t, s * 1.58, 0), p(t, s * 1.58, 0.86), 0.11);
        b.rod('white', p(t, s * 1.58, 0.86), p(t, s * 1.58, 0.97), 0.11);
        if (d % 2 < 1) b.ball('iron', ...p(t, s * 1.82, 0.18), 0.29, 0.19, 0.26);
      });
    }
    if ((i === 0 || i === 3) && l > 12) {
      for (const t of [0.12, 0.38, 0.65]) for (const s of sides)
        b.rod('white', p(t, s * 1.56, 0.31), p(t, s * 1.56, 3.52), 0.071);
      for (const s of sides) b.quad('canopyCream', p(0.08, 0, 4.01), p(0.7, 0, 4.01),
        p(0.7, s * 1.94, 3.37), p(0.08, s * 1.94, 3.37));
    }
  });
  wave(b);
  finishShore(b, parent);
}

export function promenade(parent, game) {
  const b = new Batch(), lanes = [];
  const details = new Map();
  path(lake.walk, (p, l, start, every, angle) => {
    strip(b, p, l, start, 'porcelain', -5.23, 3.34, 0.205);
    strip(b, p, l, start, 'pavers', -1.96, 1.81, 0.218);
    for (const i of sides) strip(b, p, l, start, 'ivory', i * 1.91, i * 2.04, 0.221);
    strip(b, p, l, start, 'leaf', -6.72, -5.23, 0.18);
    if (l > 7) for (const i of sides) {
      const [a, , z] = p(0.04, i * 0.85, 0), [c, , d] = p(0.96, i * 0.85, 0);
      lanes.push([a, z, c, d, 0.23]);
    }
    every(7.5, (t, d) => {
      const [x, , z] = p(t, -6.08, 0);
      const k = Math.floor(d / 185);
      if (!details.has(k)) details.set(k, { x, z, b: new Plaza({}) });
      const q = details.get(k).b;
      const south = z > -4540 && x > -16846 && x < -16734;
      if (south) return;
      if (d % 30 === 0) {
        const [u, , v] = p(t, -3.73, 0);
        q.bench(u, v, angle);
        q.box('metal', u + 1.36 * cos(angle), 0.195, v + 1.36 * sin(angle), 0.46, 0.85, 0.48);
        for (const s of sides) {
          const foot = p(t, -4.79, 0.19), head = p(t, -4.79, 4.4);
          q.rod('iron', foot, head, 0.105, 0.075);
          q.rod('metal', p(t, -4.79, 3.12), p(t, -4.79 + 1.13 * s, 4.67), 0.087, 0.051);
          q.ball('light', ...p(t, -4.79 + 1.13 * s, 4.67), 0.16, 0.27, 0.16);
        }
        q.floor('lampPool', u, v, 13, 13, 0.24);
      } else {
        q.tree(x, z, 5.65 + 1.74 * sin(d), d % 45 ? 'plane' : 'cypress', 0.16);
        if (d % 15 === 0) q.flowerBed(x, z, 1.28, 1.08, d % 60 ? 'rose' : 'honey');
        else q.tree(x + cos(angle) * 2.48, z + sin(angle) * 2.48, 1.51, 'hedge', 0.19);
      }
    });
  });
  for (const line of lake.cycle) path(line, (p, l, start, every) => {
    strip(b, p, l, start, 'bikeTrack', -1.79, 1.79, 0.143);
    for (const s of sides) strip(b, p, l, start, 'enamel', 1.63 * s, 1.72 * s, 0.154);
    every(4, t => {
      const u = min(1, t + 1.36 / l);
      b.quad('white', p(t, -0.064, 0.16), p(u, -0.064, 0.16), p(u, 0.064, 0.16), p(t, 0.064, 0.16));
    });
  });
  for (let j = 0; j < 12; j++) {
    const x = -16172 + (j % 4) * 1.17, z = -5034 + j * 15.9;
    lanes.push([x, z, x + 1.42, z + 24, 0.16]);
  }
  for (let j = 0; j < 11; j++) {
    const x = -17231 + j * 13.1, z = -5606 + 0.14 * (x + 17231);
    lanes.push([x, z, x + 17, z + 1.95, 0.18]);
  }
  finishShore(b, parent);
  bank(parent);
  mall(parent);
  let people;
  pedestrians(parent, [], lanes, [0, 0]).then(update => { people = update; game.dirty = true; });
  return (x, z, t) => {
    for (const tile of details.values()) {
      const near = hypot(tile.x - x, tile.z - z) < 382;
      if (near && !tile.group) {
        tile.group = finishShore(tile.b, parent);
        tile.b = null;
      }
      if (tile.group) tile.group.visible = near;
    }
    people?.(x, z, t);
  };
}

// Keep the District 22 skyline present across the full width of the lake.
// Only the distant shells are shown; close-up façades are streamed normally.
export function skyline(parent) {
  const tiles = new Map();
  for (const [h, outline] of lake.towers) {
    const [x, z] = outline[0], u = Math.floor(x / 300), v = Math.floor(z / 300);
    const key = u * 100 + v;
    if (!tiles.has(key)) tiles.set(key, { b: new Batch(), x: u * 300 + 150, z: v * 300 + 150 });
    const b = tiles.get(key).b;
    const y = height(x, z);
    const style = 'wall' + (abs(x + z) % 4);
    for (let i = 0; i < outline.length; i++) {
      const a = outline[i], e = outline[(i + 1) % outline.length];
      const l = hypot(a[0] - e[0], a[1] - e[1]);
      if (l < 0.13) continue;
      b.wall(style, a, e, y - 6, h + 6, l / 13, h / 12);
      b.wall('ivory', a, e, y + h, 1.2);
      if (l > 12) b.wall('whiteLamp', a, e, y + h + 1.19, 0.41);
    }
    polygon(b, 'roof', outline, y + h + 1.2, 8);
  }
  for (const tile of tiles.values()) {
    const group = tile.group = new T.Group();
    tile.b.finish(group);
    for (const child of group.children) child.castShadow = false;
    parent.add(group);
    tile.b = null;
  }
  return (x, z) => {
    for (const tile of tiles.values()) {
      const d = hypot(x - tile.x, z - tile.z);
      tile.group.visible = d > 503 && d < 2140;
    }
  };
}
