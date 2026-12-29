import * as T from './vendor/three.module.min.js';
import { Batch, inside, polygon, mats, graphic, lambert } from './scenery.js';
import { height } from './terrain.js';
import { beam, plaque } from './architecture.js';
import { panel, campusPhotos } from './campus-gates.js';

function bench(b, x, z) {
  for (const a of [-0.79, 0.79]) {
    b.box('rail', x + a, 0.13, z, 0.096, 0.43, 0.58);
    b.box('rail', x + a, 0.43, z + 0.263, 0.073, 0.68, 0.069);
  }
  for (let i = 0; i < 5; i++) b.box('umber', x, 0.569, z - 0.25 + i * 0.12, 2.14, 0.074, 0.102);
  for (let i = 0; i < 3; i++) b.box('umber', x, 0.784 + i * 0.127, z + 0.23, 2.14, 0.104, 0.045);
  b.floor('shadow', x, z, 3.8, 1.8, 0.184);
}
function garden(root, b, points, lanes, centre, fa, en) {
  const [x, z] = centre;
  polygon(b, 'grass', points, 0.096, 4.7);
  const paths = [];
  for (let i = 0; i < points.length; i++) {
    const [u, v] = points[i],
      end = points[(i + 1) % points.length];
    if (i % 3 === 0)
      paths.push([
        [x, z],
        [u, v],
      ]);
    paths.push([[u, v], end]);
  }
  for (const [a, t] of paths) {
    b.road(a, t, 2.64, 0.141, 'walk');
    const dx = t[0] - a[0],
      dz = t[1] - a[1],
      l = Math.hypot(dx, dz);
    if (l > 16) lanes.push([...a, ...t, 0.15]);
    for (let i = 3; i < l; i += 14) {
      const u = a[0] + (dx * i - dz * 1.73) / l,
        v = a[1] + (dz * i + dx * 1.73) / l;
      if (Math.hypot(u - x, v - z) < 9.1) continue;
      b.box('rail', u, 0.1, v, 0.094, 3.07, 0.094);
      b.box('light', u, 3.17, v, 0.29, 0.293, 0.29);
      b.box('rail', u, 3.46, v, 0.55, 0.084, 0.55);
      b.floor('lampPool', u, v, 8, 8, 0.164);
    }
  }
  for (let i = -8; i < 9; i++)
    for (let j = -7; j < 8; j++) {
      const u = x + i * 8.15 + 1.79 * Math.cos(j * 11),
        v = z + j * 8.88 + 1.45 * Math.sin(i * 15);
      if (!inside(u, v, points) || Math.hypot(u - x, v - z) < 11) continue;
      if (
        paths.some(([[a, r], [t, s]]) => {
          const l = (t - a) ** 2 + (s - r) ** 2;
          const k = T.MathUtils.clamp(((u - a) * (t - a) + (v - r) * (s - r)) / l, 0, 1);
          return Math.hypot(u - a - k * (t - a), v - r - k * (s - r)) < 2.74;
        })
      )
        continue;
      b.tree(
        u,
        v,
        8.11 + 2.35 * Math.cos(j * 8 + i),
        ['plane', 'cypress', 'plane', 'cedar'][Math.abs(j * 17 + i) % 4],
        0.087,
      );
      if ((i + j) % 3 === 0) b.tree(u - 1.42, v + 1.42, 1.92, 'hedge', 0.1);
    }
  b.floor('pavers', x, z, 15.78, 13.2, 0.174, 3.24);
  for (const s of [-1, 1]) {
    for (const d of [-3.88, 2.48]) bench(b, x + d, z + 4.91 * s);
    for (let i = 0; i < 18; i++) {
      const u = x - 6.1 + i * 0.7,
        v = z + s * 6.11;
      b.tree(u, v, 0.83, 'hedge', 0.19);
    }
    for (const a of [-6.88, 6.88]) {
      b.box('curb', x + a, 0.17, z + s * 4.68, 1.21, 0.43, 1.24);
      b.tree(x + a, z + s * 4.68, 3.82, 'cypress', 0.58);
    }
  }
  for (const a of [-1.48, 1.48]) b.box('rail', x - 4.12 + a, 0.16, z + 3.89, 0.12, 1.65, 0.12);
  b.box('rail', x - 4.12, 0.86, z + 3.89, 3.44, 0.95, 0.18);
  plaque(root, x - 4.12, 1.335, z + 3.77, 3.32, 0.81, fa, en, '#166443', '#f1f0cd', Math.PI);
  lanes.push([x - 6, z + 2, x + 6, z + 2, 0.179], [x - 3.1, z - 2.78, x + 5.88, z - 2.78, 0.179]);
}
function pitch(b, points, lanes) {
  const x = -4875,
    z = -472.5;
  const p = (u, v, h) => [x + u * 0.994 + v * 0.108, h, z + v * 0.994 - u * 0.108];
  const mark = (a, t, w = 0.097) => beam(b, 'wear', p(...a, 0.174), p(...t, 0.174), w, 0.018);
  polygon(b, 'grass', points, 0.125, 6);
  mats.turf = lambert(0x9ac280, mats.grass.map);
  mats.pitchNet = lambert(
    0xbdb9ad,
    graphic(64, 64, (c) => {
      c.fillStyle = '#fff';
      c.fillRect(0, 0, 4, 64);
      c.fillRect(0, 0, 64, 4);
    }),
    { alphaTest: 0.32 },
  );
  for (let j = 0; j < 12; j++) {
    const a = -38 + (j * 76) / 12,
      t = a + 76 / 12;
    b.quad(
      j % 2 ? 'turf' : 'grass',
      p(-21, a, 0.153),
      p(21, a, 0.153),
      p(21, t, 0.153),
      p(-21, t, 0.153),
      7.3,
      1.31,
    );
  }
  mark([-21, 0], [21, 0]);
  for (let i = 0; i < 48; i++) {
    const pt = (t) => [7.43 * Math.sin((t * Math.PI) / 24), 7.43 * Math.cos((t * Math.PI) / 24)];
    mark(pt(i), pt(i + 1));
  }
  for (const s of [-1, 1]) {
    mark([-21, s * 38], [21, s * 38]);
    mark([21 * s, -38], [21 * s, 38]);
    for (const [w, d] of [
      [13.6, 12.4],
      [6.76, 4.8],
    ]) {
      mark([-w, (38 - d) * s], [w, (38 - d) * s]);
      for (const k of [-1, 1]) mark([w * k, (38 - d) * s], [w * k, 38 * s]);
    }
    for (const k of [-1, 1]) {
      const [u, , v] = p(k * 3.48, s * 38, 0);
      b.box('white', u, 0.142, v, 0.118, 2.38, 0.118);
      b.quad(
        'pitchNet',
        p(k * 3.48, s * 38, 0.13),
        p(k * 3.48, s * 40, 0.13),
        p(k * 3.48, s * 38.82, 2.52),
        p(k * 3.48, s * 38, 2.52),
        13,
        18,
      );
      const [a, , t] = p(k * 23.63, s * 34, 0);
      b.box('metal', a, 0.11, t, 0.178, 12, 0.178);
      b.box('iron', a, 11.86, t, 2.32, 1.12, 0.22);
      for (let j = 0; j < 4; j++)
        b.box('light', a - 0.81 + j * 0.54, 11.97, t - s * 0.129, 0.44, 0.82, 0.057);
    }
    beam(b, 'white', p(-3.48, s * 38, 2.52), p(3.48, s * 38, 2.52), 0.118);
    b.quad(
      'pitchNet',
      p(-3.48, s * 40, 0.14),
      p(3.48, s * 40, 0.14),
      p(3.48, s * 38.82, 2.52),
      p(-3.48, s * 38.82, 2.52),
      44,
      19,
    );
    for (let i = 0; i < 4; i++) {
      const [a, , r] = p(s * (3 + i * 4), -27 + i * 8, 0),
        [t, , v] = p(s * (11 - i * 3), 26 - i * 5, 0);
      lanes.push([a, r, t, v, 0.155]);
    }
  }
}
function gate(parent, x, z, dorm) {
  const root = new T.Group(),
    b = new Batch();
  root.position.set(x, height(x, z), z);
  root.rotation.y = dorm ? Math.PI / 2 : 0.021;
  parent.add(root);
  const label = dorm ? 'خوابگاه طرشت ۳' : 'دانشگاه صنعتی شریف';
  const w = dorm ? 5.4 : 6.37,
    y = dorm ? 4.1 : 5.2;
  for (const s of [-1, 1]) {
    b.box('cladding', s * w, -1, 0, 0.89, y + 1.23, 1.28);
    b.box('shutter', s * w, -1, -0.696, 0.69, y + 0.56, 0.121);
    b.box('rail', s * (w + 4.1), -1, 0, 7.36, 4.025, 2.64);
    b.box('cladding', s * (w + 4.1), 3.02, 0, 7.57, 0.356, 2.86);
    for (const d of [-1, 1]) {
      b.box('glass', s * (w + 4.1), 1.01, d * 1.33, 6.94, 1.84, 0.077);
      for (let j = 0; j < 6; j++)
        b.box('steel', s * (w + 1.08 + j * 1.2), 1, d * 1.38, 0.067, 1.86, 0.064);
      b.box('cladding', s * (w + 4.1), 0.89, d * 1.44, 7.36, 0.18, 0.38);
      b.box('cladding', s * (w + 7.61), -0.56, d * 1.43, 0.57, 3.64, 0.52);
      b.box('metal', s * (w + 4.1), 2.33, d * 1.39, 7.36, 0.055, 0.068);
    }
    for (let i = 0; i < 9; i++) b.box('rail', s * (w - 2.25 + i * 0.224), 0, 1.27, 0.079, 1.94, 0.075);
    for (const h of [0.26, 1.69]) b.box('rail', s * (w - 1.32), h, 1.27, 1.97, 0.099, 0.098);
    for (let i = 0; i < 4; i++)
      b.box('yellow', s * (w - 2.26), 0.34 + i * 0.43, 1.32, 0.11, 0.21, 0.076);
  }
  b.box('iron', 0, y - 0.35, 0, w * 2 + 1.6, 2.37, 1.58);
  for (const h of [y - 0.4, y + 2.03]) b.box('steel', 0, h, 0, w * 2 + 1.84, 0.09, 1.76);
  for (const s of [-1, 1]) {
    if (!dorm && s > 0) continue;
    plaque(
      root,
      0,
      y + 0.83,
      s * 0.804,
      w * 2 + 1.37,
      2.15,
      label,
      dorm ? 'SHARIF UNIVERSITY · TARASHT 3' : 'SHARIF UNIVERSITY OF TECHNOLOGY',
      '#154467',
      '#fffceb',
      s > 0 ? 0 : Math.PI,
    );
  }
  if (!dorm) {
    b.box('cladding', 0, -0.64, 0, 1.07, y + 0.24, 2.16);
    // Corrugated blue fascia, white relief lettering and the gear seal
    // share one face; the English wayfinding is on the campus side.
    panel(root, campusPhotos.sharif, 0, y + 0.88, 0.825, 14.33, 2.77, 0.53);
    for (const dy of [-0.54, 2.27]) b.box('steel', 0, y + dy, 0.68, 14.58, 0.089, 0.51);
    for (const side of [-1, 1]) {
      for (const i of [1.71, 4.24, 6.17]) {
        b.box('metal', side * i, y - 0.63, 0.17, 0.078, 0.23, 0.16);
        b.box('light', side * i, y - 0.64, 0.374, 0.72, 0.041, 0.086);
      }
      b.box('glass', side * 10.51, 0.91, 1.43, 6.61, 1.86, 0.065);
      for (let j = 0; j < 7; j++)
        b.box('rail', side * (7.31 + j * 1.07), 0.89, 1.48, 0.065, 1.99, 0.052);
      b.box('rail', side * 10.5, 2.35, 1.49, 6.6, 0.063, 0.071);
    }
    b.box('yellow', 0, 2.41, -14.5, 5.9, 0.35, 1.24);
    b.box('metal', 0, 2.76, -14.5, 5.96, 0.084, 1.28);
    for (const side of [-1, 1]) b.box('steel', side * 2.85, -0.44, -14.5, 0.075, 2.94, 0.075);
    b.box('iron', 0, 3.54, -8.44, 2.66, 1.94, 0.161);
    b.box('steel', 0, 0.02, -8.44, 0.15, 3.62, 0.132);
  }
  b.finish(root);
}

export function campusGates(root, sites) {
  gate(root, -4258, -60, false);
  gate(root, ...sites.dorms[7], true);
}
export function tarashtGardens(root, b, sites, lanes) {
  garden(root, b, sites.park, lanes, [-4804, -371], 'بوستان طرشت', 'Tarasht Park');
  garden(root, b, sites.razzaghi, lanes, [-4722, -362], 'بوستان رزاقی', 'Razzaghi Park');
  pitch(b, sites.football, lanes);
  b.floor('pavers', -4258, -51.3, 24, 32, 0.131, 3.32);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 9; j++) {
      b.tree(
        -4258 + s * (15.03 + j * 2.77),
        -57.56,
        j % 2 ? 1.57 : 7.84,
        j % 2 ? 'hedge' : 'cypress',
        0.11,
      );
      b.tree(
        -4258 + s * (7.46 + j * 0.06),
        -69.7 - j * 12.47,
        7.5 + 0.2 * j,
        j % 3 ? 'plane' : 'cedar',
        0.11,
      );
    }
    for (let j = 0; j < 4; j++) {
      const x = -4258 + s * (5.73 + j * 2.21);
      b.box('curb', x, 0.04, -53, 0.36, 0.83, 0.36);
      b.box('rail', x, 0.61, -53, 0.39, 0.11, 0.39);
    }
    b.tree(-4258 + s * 10.67, -49.3, 7.14, 'plane', 0.14);
  }
  lanes.push(
    [-4254, -37, -4255, -96, 0.14],
    [-4261, -50, -4261, -151, 0.15],
    [-4256, -87, -4256, -44, 0.144],
  );
  // The mapped dormitory entrance faces the lane east of the three blocks.
  for (let i = 0; i < 8; i++) {
    b.tree(-5109.3, -1167 + i * 8, 6.22, 'plane', 0.127);
    b.tree(-5225 + i * 13, -1104, 6.8, 'cedar', 0.06);
  }
  lanes.push([-5101, -1192, -5102, -1112, 0.12], [-5104, -1124, -5104, -1172, 0.15]);
  for (let i = 0; i < 12; i++) {
    b.tree(-4446 + i * 9.36, -505, 6.7 + 1.6 * Math.cos(i), i % 3 ? 'plane' : 'cypress', 0.09);
    b.tree(-4451 + i * 8.77, -456, 8.9, i % 2 ? 'cedar' : 'plane', 0.09);
  }
  for (let j = 0; j < 3; j++)
    lanes.push(
      [-4480, -501 + j * 0.91, -4373, -501 + j * 0.91, 0.15],
      [-4258 + j * 0.8, -239, -4258 + j * 0.8, -126, 0.135],
    );
  for (const [x, z] of [
    [-5098.2, -1796.8],
    [-4138.4, -654.3],
  ]) {
    b.floor('pavers', x, z + 4, 16, 17, 0.128, 3.1);
    for (const s of [-1, 1]) {
      b.tree(x + s * 6.37, z + 3.84, 5.94, 'plane', 0.14);
      bench(b, x + s * 5.64, z + 8.9);
      lanes.push([x + 1.51 * s, z + 1.7, x + 1.51 * s, z + 11.42, 0.14]);
    }
  }
}
