import * as T from './vendor/three.module.min.js';
import { Batch, graphic, lambert, mats, inside, polygon } from './scenery.js';
import { beam } from './architecture.js';
import { height } from './terrain.js';
import { panel, script, campusPhotos } from './campus-gates.js';
import { dome } from './sights.js';

const pi = Math.PI;
const sides = [-1, 1];
function finishes() {
  if (mats.utTile) return;
  const tile = graphic(256, 256, (c, w, h) => {
    c.drawImage(campusPhotos.library.image, 5, 7, 246, 116, 0, 0, w, h);
    c.fillStyle = '#153c5622';
    for (let i = 0; i < 256; i += 8) {
      c.fillRect(i, 0, 1, h);
      c.fillRect(0, i, w, 1);
    }
  });
  mats.utTile = lambert(0xffffff, tile, { emissive: 0x355164, emissiveMap: tile });
  mats.utStone = lambert(0xe3c99e, mats.cladding.map);
  mats.facultyFrame = lambert(0xa6a399, mats.stucco.map);
  mats.utScreen = lambert(
    0xffffff,
    graphic(256, 256, (c, w, h) => {
      c.fillStyle = '#beab94';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#4b4239';
      for (let i = 0; i < 8; i++)
        for (let j = 0; j < 8; j++) {
          c.save();
          c.translate(i * 32 + 16, j * 32 + 16);
          c.rotate(pi / 4);
          c.fillRect(-8, -8, 17, 17);
          c.restore();
        }
    }),
  );
  // Four independently shaded steel casements. Dark panes remain dark
  // when the emissive texture brings the occupied offices up at dusk.
  const windows = (lit) =>
    graphic(1024, 256, (c, w, h) => {
      c.fillStyle = lit ? '#000' : '#231f1e';
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 12; i++) {
        const x = 256 * Math.floor(i / 3) + 81 * (i % 3) + 9;
        if (lit && i > 2 && i < 9) continue;
        const g = c.createLinearGradient(0, 0, 0, 256);
        g.addColorStop(0, lit ? '#ffde9e' : '#758899');
        g.addColorStop(0.63, lit ? '#b57b45' : '#31404a');
        g.addColorStop(1, lit ? '#805933' : '#18232b');
        c.fillStyle = g;
        c.fillRect(x, 5, 76, 237);
        const blind = [51, 63, 61, 163, 78, 87, 35, 29, 30, 122, 115, 146][i];
        c.fillStyle = lit ? '#ecb76e' : '#aaa599';
        c.fillRect(x, 8, 76, blind);
        c.fillStyle = '#322a2566';
        for (let j = 8; j < blind; j += 6) c.fillRect(x, j, 76, 2);
        c.fillStyle = lit ? '#050302' : '#242326';
        c.fillRect(x, 70, 78, 6);
        c.fillStyle = lit ? '#060403' : '#bfbcb3';
        c.fillRect(x, 70, 78, 1);
        c.fillRect(x, 243, 76, 3);
      }
    });
  mats.study = lambert(0xffffff, windows(false), { emissiveMap: windows(true), emissive: 0xffe6c6 });
}
function groupAt(root, x, z, angle, y = height(x, z)) {
  const g = new T.Group();
  g.position.set(x, y, z);
  g.rotation.y = angle;
  root.add(g);
  return g;
}

// Blue glazed spandrels, patterned masonry tower and the inset clock on
// the south elevation of UT's Central Library (way 118574393).
function library(root, b, p) {
  const top = height(-424, -362) + 12.31;
  for (let i = 0; i < p.length; i++) {
    const a = p[i],
      t = p[(i + 1) % p.length],
      d = Math.hypot(t[0] - a[0], t[1] - a[1]);
    const low = Math.min(height(...a), height(...t)) - 0.71;
    b.wall('campusGlass', a, t, low, top - low);
    beam(b, 'utTile', [a[0], top - 3.98, a[1]], [t[0], top - 3.98, t[1]], 0.46, 4.76);
    beam(b, 'utTile', [a[0], top - 0.56, a[1]], [t[0], top - 0.56, t[1]], 0.56, 1.12);
    for (let j = 0; j < d; j += 5.12)
      b.box(
        'utStone',
        a[0] + ((t[0] - a[0]) * j) / d,
        low,
        a[1] + ((t[1] - a[1]) * j) / d,
        0.53,
        top - low + 0.19,
        0.65,
      );
  }
  polygon(b, 'roof', p, top, 4);
  const g = groupAt(root, -411.88, -332.645, 0.343),
    d = new Batch(),
    h = top - g.position.y;
  d.box('campusGlass', 0, -2, 0.67, 63.15, h + 2, 0.85);
  for (let j = -4; j <= 4; j++) {
    const u = j * 6.99;
    if (Math.abs(j) === 1) d.wall('utScreen', [u - 3.49, 1.29], [u + 3.49, 1.29], 3.98, h - 6.46, 6, 6);
    else d.box('utTile', u, 3.98, 1.16, 6.98, h - 6.46, 0.21);
    d.box('utTile', u, h - 1.42, 1.16, 6.98, 1.45, 0.21);
    for (const s of sides) {
      d.box('utConcrete', u + s * 3.44, -1, 1.32, 0.19, h + 1.23, 0.71);
      d.box('metal', u + s * 3.44, -1, 1.686, 0.093, h + 1.23, 0.04);
    }
    if (j) {
      d.box('facultyFrame', u, 3.83, 1.35, 6.81, 0.16, 0.72);
      d.box('campusIron', u, 1.12, 1.19, 6.8, 0.086, 0.092);
      for (let k = -1; k <= 1; k++) d.box('campusIron', u + 1.94 * k, -1, 1.19, 0.07, 4.87, 0.096);
    }
  }
  for (let j = -2; j <= 2; j++) {
    d.box('steel', j * 1.41, 0.03, 1.24, 0.104, 3.86, 0.13);
    d.box('steel', j * 1.41 + 0.28, 1.05, 1.41, 0.039, 0.71, 0.054);
  }
  d.box('steel', 0, 2.83, 1.25, 6.68, 0.105, 0.15);
  d.box('utStone', 0, -2.14, 5.56, 7.21, 2.31, 9.3);
  for (const s of sides) {
    d.box('utStone', s * 3.56, -2, 5.56, 0.36, 3.05, 9.32);
    d.box('utConcrete', s * 3.56, 1.05, 5.56, 0.45, 0.113, 9.4);
    d.box('metal', s * 3.35, 0.86, 5.56, 0.055, 0.052, 9.1);
    d.box('light', s * 2.15, 3.74, 1.65, 1.35, 0.04, 0.16);
    d.box('steel', s * 2.2, 1.57, 1.34, 0.72, 0.44, 0.038);
    d.box('trainBlue', s * 2.2, 1.61, 1.37, 0.64, 0.34, 0.026);
    for (let k = 0; k < 4; k++)
      d.box('white', s * 2.2, 1.67 + 0.067 * k, 1.392, 0.46 - 0.06 * k, 0.021, 0.014);
  }
  panel(g, campusPhotos.library, 0, 3.98 + (h - 6.46) / 2, 1.323, 6.64, h - 6.46, 0.35);
  d.box('utStone', 0, h, -20.4, 29.3, 12.85, 24.92);
  d.wall('utScreen', [-13.76, -7.53], [13.76, -7.53], h, 13.43, 17, 9);
  d.box('utStone', 0, h, -7.43, 6.9, 13.56, 0.47);
  d.box('metal', 0, h + 13.52, -20.39, 29.81, 0.17, 26.67);
  panel(g, campusPhotos.clock, 0, h + 9.36, -7.14, 6.88, 8.19);
  d.finish(g);
}

function prayerHall(root) {
  // The mapped roof is open on its sides. A solid generic extrusion here
  // would wall off the entire walk between Enghelab and the library.
  const g = groupAt(root, -386.07, -264.59, 0.335),
    b = new Batch();
  const rib = (j, y, z) => [j * 5, y + 2.6 * (1 - (j / 8) ** 2), z];
  for (let j = -8; j < 8; j++) {
    b.quad(
      'panel',
      rib(j, 10.5, 55.6),
      rib(j + 1, 10.5, 55.6),
      rib(j + 1, 10.5, -55.6),
      rib(j, 10.5, -55.6),
      2,
      18,
    );
    for (const s of sides) {
      const z = 55.6 * s;
      b.quad(
        'utTile',
        rib(j, 10.51, z),
        rib(j + 1, 10.51, z),
        rib(j + 1, 8.52, z),
        rib(j, 8.52, z),
        3,
        1,
      );
      beam(b, 'metal', rib(j, 8.5, z), rib(j + 1, 8.5, z), 0.19, 0.18);
    }
    for (let k = -5; k <= 5; k++) {
      const z = k * 10.86;
      for (const h of [9.18, 10.27]) beam(b, 'metal', rib(j, h, z), rib(j + 1, h, z), 0.11, 0.11);
      beam(b, 'metal', rib(j, 9.18, z), rib(j + 0.5, 10.27, z), 0.075);
      beam(b, 'metal', rib(j + 0.5, 10.27, z), rib(j + 1, 9.18, z), 0.075);
    }
  }
  for (let j = -5; j <= 5; j++)
    for (const s of sides) {
      b.box('steel', s * 37.7, -5, j * 10.86, 0.35, 15.46, 0.35);
      b.box('light', s * 19, 9.91, j * 10.86, 2.34, 0.091, 0.26);
    }
  b.finish(g);
}

function avicenna(root, y) {
  const g = groupAt(root, -4330, -411, 0.025, y),
    b = new Batch();
  // Sculpted brick tower: recessed shaft and the stepped, interlocking
  // corbels below Sharif's white seal.
  b.box('campusBrick', 0, -3, 0, 5.92, 24.3, 6.53);
  b.wall('campusBrick', [-2.97, 3.27], [2.97, 3.27], -3, 24.3, 3, 14);
  for (let j = -2; j < 2; j++) b.box('autCut', 0.68 + j * 1.36, -1, 3.29, 0.58, 20.8, 0.069);
  for (let j = -2; j <= 2; j++) {
    const u = j * 1.36;
    b.box('campusBrick', u, 0, 3.32, 0.74, 20.86, 1.23);
    b.wall('campusBrick', [u - 0.37, 3.94], [u + 0.37, 3.94], 0, 20.86, 0.42, 13);
    for (const s of sides) {
      const a = [u, 16.3, 4],
        t = [u + 2.31 * s, 19.22, 5.53];
      beam(b, 'facultyFrame', [u, 15.87, 4], [u + 2.31 * s, 18.79, 5.53], 0.84, 1.38);
      beam(b, 'campusBrick', a, t, 0.8, 1.46);
      beam(b, 'campusBrick', t, [u, 21.82, 5.53], 0.8, 1.35);
    }
  }
  b.box('campusBrick', 0, 21.11, 0.88, 9.54, 8.28, 9.51);
  b.wall('campusBrick', [-4.77, 5.64], [4.77, 5.64], 21.11, 8.28, 6, 6);
  b.box('metal', 0, 29.38, 0.88, 9.74, 0.184, 9.84);
  panel(g, campusPhotos['sharif-seal'], 0, 25.25, 5.67, 6.38, 6.38, 0.78);
  for (const s of sides) {
    b.box('campusGlass', s * 7.88, -1, 1.08, 6.83, 4.52, 0.23);
    for (let i = 0; i < 5; i++) b.box('steel', s * (4.54 + 1.66 * i), -1, 1.24, 0.099, 4.51, 0.123);
    b.box('campusBrick', s * 7.9, 3.43, 1.36, 8.12, 0.52, 3.91);
    b.box('utStone', s * 7.9, 3.96, 1.36, 8.22, 0.16, 4.03);
  }
  b.finish(g);
}

function aboreyhan(root, y) {
  const g = groupAt(root, 699, -484, 1.247, y),
    b = new Batch();
  for (const s of sides) b.box('facultyFrame', s * 3.29, -3, 0.8, 0.41, 31.9, 4.44);
  for (let j = 0; j < 7; j++) {
    const h = j * 3.69,
      u = j % 2 === 0 ? 1 : -1;
    b.box('facultyFrame', 0, h, 1.73, 6.69, 0.55, 4.02);
    for (let k = 0; k < 19; k++)
      b.box('utStone', u * (k - 9) * 0.309, h + k * 0.194, 2.86, 0.34, 0.23, 1.43);
    beam(b, 'facultyFrame', [-2.93 * u, h + 0.5, 3.58], [2.93 * u, h + 4.18, 3.58], 0.29, 1.09);
  }
  b.box('facultyFrame', 0, 26, 1.76, 6.99, 0.64, 4.84);
  b.box('campusGlass', -8, -2, 1.52, 8.92, 6.54, 0.21);
  for (let j = 0; j < 7; j++) b.box('facultyFrame', -12.31 + j * 1.45, -1, 1.67, 0.139, 5.69, 0.176);
  b.box('facultyFrame', -8, 4.54, 1.52, 9.11, 0.42, 3.06);
  script(g, 'دانشکده مهندسی برق و مکانیک', -8, 5.84, 1.725, 7.88, 1.03, '#263f67');
  b.finish(g);
}
function literature(root, y) {
  const g = groupAt(root, -295.49, -353.22, 0.345, y),
    b = new Batch();
  b.box('utStone', 0, -1.91, 1.24, 21, 15.53, 2.34);
  b.box('study', 0, 0.82, 2.45, 7.43, 11.87, 0.17);
  for (let i = -1; i <= 1; i++) b.box('utStone', i * 2.39, 0.94, 2.61, 0.12, 11.78, 0.131);
  b.box('campusGlass', 0, 0.11, 2.65, 7.05, 3.38, 0.28);
  for (let j = -3; j <= 3; j++) b.box('bronze', 1.125 * j, 0, 2.83, 0.068, 3.56, 0.127);
  for (let i = 0; i < 10; i++) b.box('utConcrete', 0, -2, 3.1 + i * 0.36, 16.3, 2.72 - 0.127 * i, 0.41);
  for (const j of [-3, -2, -1, 1, 2, 3]) {
    const u = j * 3.92;
    const column = new T.Mesh(new T.CylinderGeometry(0.445, 0.567, 14.18, 20), mats.utConcrete);
    column.position.set(u, 6.62, 5.44);
    column.castShadow = true;
    g.add(column);
    b.box('utStone', u, 13.56, 5.44, 1.44, 0.52, 1.54);
    b.box('utStone', u, -0.57, 5.44, 1.51, 1.03, 1.6);
  }
  b.box('utStone', 0, 13.85, 3.29, 26.99, 0.85, 7.75);
  b.floor('utSoffit', 0, 3.29, 26.99, 7.75, 13.835, 3.6);
  b.box('utConcrete', 0, 14.72, 3.29, 27.45, 0.25, 8.04);
  script(g, 'دانشکده ادبیات و علوم انسانی', 0, 14.29, 7.193, 8.68, 0.707, '#573620');
  b.finish(g);
}
const stories = new Map([
  [180551010, 5],
  [118574389, 3],
  [208005786, 7],
  [444729920, 4],
  [444729922, 4],
  [180551015, 6],
  [203034630, 4],
  [180551018, 2],
  [385256421, 2],
  [204881965, 5],
  [1218312181, 3],
]);

export function collegeBlocks(root, id, records) {
  finishes();
  if (id === 'ut') prayerHall(root);
  const solids = new Batch(),
    cells = new Map();
  for (const [way, levels, p] of records) {
    if (way === 118574393) {
      library(root, solids, p);
      continue;
    }
    const x = p.reduce((a, t) => a + t[0] / p.length, 0),
      z = p.reduce((a, t) => a + t[1] / p.length, 0);
    const key = Math.floor(x / 110) + ':' + Math.floor(z / 110);
    if (!cells.has(key)) cells.set(key, { x, z, b: new Batch() });
    const b = cells.get(key).b;
    const brick = id === 'sharif' || id === 'iust' || id === 'tmu' || id === 'alzahra';
    const wall = brick ? 'campusBrick' : id === 'aut' ? 'utStone' : way % 2 ? 'utStone' : 'utConcrete';
    const pitch = id === 'ut' ? 4.15 : 3.69;
    const floors = levels || stories.get(way) || 3 + (way % 3);
    const y = height(x, z),
      top = y + floors * pitch;
    let longest = 0,
      door;
    for (let i = 0; i < p.length; i++) {
      const a = p[i],
        t = p[(i + 1) % p.length],
        w = Math.hypot(t[0] - a[0], t[1] - a[1]);
      if (w < 0.1) continue;
      const base = Math.min(height(...a), height(...t), y) - 0.83;
      const c = (t[0] - a[0]) / w,
        s = (t[1] - a[1]) / w;
      const out = inside((a[0] + t[0]) / 2 - s * 0.06, (a[1] + t[1]) / 2 + c * 0.06, p) ? -1 : 1;
      const at = (d, h, r) => [a[0] + c * d - s * r * out, y + h, a[1] + s * d + c * r * out];
      const point = (d, r) => {
        const [u, , v] = at(d, 0, r);
        return [u, v];
      };
      solids.wall(wall, a, t, base, top + 0.51 - base, w / 2.63, (top + 0.51 - base) / 2.63);
      beam(solids, 'curb', [a[0], top + 0.55, a[1]], [t[0], top + 0.55, t[1]], 0.46, 0.17);
      if (w < 4.2) continue;
      if (w > longest) {
        longest = w;
        door = at;
      }
      const bays = Math.max(1, Math.round(w / (brick ? 4.21 : 3.4)));
      const frame = way === 208005786 ? 'facultyFrame' : id === 'ut' ? 'utConcrete' : wall;
      for (let j = 0; j < floors; j++) {
        const sill = j * pitch + 1.06;
        solids.wall(
          'study',
          point(0.62, 0.094),
          point(w - 0.62, 0.094),
          y + sill,
          pitch * 0.45,
          Math.max(1, bays / 2),
          1,
        );
        beam(
          b,
          way === 208005786 ? 'facultyFrame' : 'curb',
          at(0.36, sill - 0.11, 0.118),
          at(w - 0.36, sill - 0.11, 0.118),
          0.44,
          way === 208005786 ? 0.61 : 0.164,
        );
        if (brick) beam(b, wall, at(0, sill + 1.89, 0.27), at(w, sill + 1.89, 0.27), 0.69, 0.38);
      }
      for (let j = 0; j <= bays; j++) {
        const d = 0.45 + ((w - 0.9) * j) / bays;
        const width = brick ? 0.62 : way === 208005786 ? 1.29 : 0.81;
        const [u, , v] = at(d, 0, 0.061);
        b.wall(
          frame,
          point(d - width / 2, 0.196),
          point(d + width / 2, 0.196),
          base,
          top - base,
          width / 2.61,
          (top - base) / 2.61,
        );
        if (j % 3 === 0) b.box(frame, u, base, v, 0.48, top - base, 0.49);
      }
    }
    if (door && longest > 11) {
      const m = longest / 2,
        [x, , z] = door(m, 0, 0.61),
        low = height(x, z) - y + 0.16;
      const trim = id === 'ut' ? 'utStone' : 'facultyFrame';
      b.quad(
        'campusGlass',
        door(m - 2.33, low, 0.41),
        door(m + 2.33, low, 0.41),
        door(m + 2.33, low + 3.01, 0.41),
        door(m - 2.33, low + 3.01, 0.41),
      );
      for (let j = -2; j <= 2; j++) b.box('steel', ...door(m + 1.14 * j, low, 0.48), 0.075, 3.01, 0.093);
      beam(b, trim, door(m - 3.12, low + 3.23, 1.27), door(m + 3.12, low + 3.23, 1.27), 2.72, 0.38);
    }
    polygon(solids, 'roof', p, top, 4);
    if (way === 118574389) literature(root, height(-295, -353));
    else if (way === 180551010) avicenna(root, y);
    else if (way === 208005786) aboreyhan(root, y);
    else if (way === 385256421 || way === 180551018) dome(solids, x, z, top - 5.22, 9.83, 'faience');
    else if (inside(x, z, p)) {
      solids.box(wall, x, top, z, 4.65, 2.11, 4.24);
      solids.box('steel', x, top + 2.11, z, 4.82, 0.21, 4.49);
    }
  }
  solids.finish(root);
  for (const m of root.children)
    if (m.isMesh && [mats.utStone, mats.campusBrick, mats.utConcrete, mats.study].includes(m.material))
      m.castShadow = true;
  for (const cell of cells.values()) {
    cell.group = new T.Group();
    cell.b.finish(cell.group);
    root.add(cell.group);
    delete cell.b;
  }
  return (x, z, sky) => {
    mats.study.emissiveIntensity = sky === 'night' ? 0.85 : sky === 'sunset' ? 0.24 : 0;
    for (const cell of cells.values()) cell.group.visible = Math.hypot(cell.x - x, cell.z - z) < 251;
  };
}
