import * as T from './vendor/three.module.min.js';
import { Batch, inside, mats, polygon, mesh } from './scenery.js';
import { beam, plaque } from './architecture.js';
import { height } from './terrain.js';

const X = -2123.83,
  Z = -9577.43;

function bench(b, x, z) {
  for (const d of [-0.84, 0.84]) {
    b.box('iron', x + d, 0.15, z, 0.077, 0.47, 0.47);
    b.box('iron', x + d, 0.56, z + 0.26, 0.068, 0.62, 0.074);
  }
  for (let i = 0; i < 4; i++) {
    b.box('umber', x, 0.59, z - 0.23 + 0.144 * i, 2.1, 0.063, 0.117);
    b.box('umber', x, 0.74 + i * 0.121, z + 0.26, 2.11, 0.105, 0.052);
  }
  b.floor('shadow', x, z, 3.54, 1.67, 0.218);
}
function post(b, x, z) {
  b.box('teal', x, 0.12, z, 0.094, 3.64, 0.094);
  b.box('teal', x, 0.1, z, 0.193, 0.47, 0.193);
  b.box('light', x, 3.69, z, 0.31, 0.38, 0.31);
  b.box('rail', x, 4.07, z, 0.51, 0.07, 0.51);
  b.floor('lampPool', x, z, 9, 9, 0.232);
}
function gardens(root, b, outline, x, z, label, en, lanes) {
  polygon(b, 'sarvLawn', outline, 0.107, 5);
  for (let i = 0; i < outline.length; i++) {
    const [u, v] = outline[i],
      t = outline[(i + 1) % outline.length];
    if (Math.hypot(u - x, v - z) > 11 && i % 2 === 0) {
      const end = [(u + x) * 0.5, (v + z) * 0.5];
      b.road([x, z], end, 2.61, 0.189, 'sarvTile');
      lanes.push([x, z, ...end, 0.19]);
    }
    b.road([u, v], t, 1.5, 0.164, 'walk');
  }
  b.floor('sarvTile', x, z, 17.1, 13.21, 0.198, 3.47);
  plaque(root, x + 1.6, 1.37, z - 5.62, 3.28, 0.826, label, en, '#195c43', '#ffefcc');
  for (const s of [-1, 1]) {
    b.box('rail', x + 1.6 + s * 1.41, 0.18, z - 5.71, 0.123, 1.67, 0.142);
    for (let i = 0; i < 3; i++) {
      bench(b, x - 5.2 + i * 4.86, z + s * 4.19);
      post(b, x - 3 + i * 5, z + s * 5.42);
    }
  }
  grove(b, outline, (u, v) => Math.hypot(x - u, z - v) < 11);
}
function grove(b, outline, exclude) {
  const xs = outline.map((p) => p[0]),
    zs = outline.map((p) => p[1]);
  const maxX = Math.max(...xs),
    maxZ = Math.max(...zs);
  for (let x = Math.min(...xs) + 4; x < maxX; x += 9.1)
    for (let z = Math.min(...zs) + 3; z < maxZ; z += 9.4) {
      const u = x + 2.7 * Math.cos(x + z),
        v = z + 2.73 * Math.sin(5 * x - z);
      if (!inside(u, v, outline) || exclude(u, v)) continue;
      b.tree(u, v, 7.86 + 1.93 * Math.sin(u), Math.sin(v) > 0.64 ? 'cedar' : 'plane', 0.117);
      if (Math.cos(u) > 0.4) b.tree(u - 2, v + 2, 1.54, 'hedge', 0.123);
    }
}

// The two mapped walks converge on the pond. A separate strip beside the
// accessible slope has coloured risers, as in the 2018 park photographs.
function promenade(b, lanes) {
  const dx = 0.554,
    dz = 0.832;
  const p = (s, r, y) => [X + s * dx - r * dz, y, Z + s * dz + r * dx];
  const pt = (s, r) => {
    const [x, , z] = p(s, r, 0);
    return [x, z];
  };
  for (const side of [-1, 1]) {
    const r = side * 8.46;
    b.road(pt(3, r), pt(146, r), 5.87, 0.211, 'sarvTile');
    for (let i = 0; i < 3; i++)
      lanes.push([...pt(12 + i * 13, r + i * 0.7), ...pt(141 - i * 9, r + i * 0.7), 0.221]);
    for (let d = 11; d < 144; d += 12) {
      const [x, z] = pt(d, r + side * 2.35);
      bench(b, x, z);
      post(b, ...pt(d + 2.42, r + side * 2.62));
      b.box('iron', x + 1.71, 0.19, z, 0.51, 0.92, 0.51);
      b.box('metal', x + 1.71, 0.96, z, 0.54, 0.054, 0.54);
      b.tree(...pt(d, r + side * 5.86), 6.2 + 1.71 * Math.sin(d), 'plane', 0.115);
    }
    for (let d = 10; d < 143; d += 2.38) b.tree(...pt(d, side * 2.32), 1.25, 'hedge', 0.14);
  }
  const paint = ['teal', 'lemon', 'cherry', 'cobalt', 'orange', 'plum', 'rail'];
  for (let i = 0; i < 60; i++) {
    const d = 10 + i * 2.21;
    b.quad(
      'sarvTile',
      p(d, -5.64, 0.22),
      p(d, -3, 0.22),
      p(d + 2.21, -3, 0.391),
      p(d + 2.21, -5.64, 0.391),
      1,
      1,
    );
    beam(b, paint[i % 7], p(d + 2.21, -5.67, 0.27), p(d + 2.21, -2.97, 0.27), 0.093, 0.261);
    for (const s of [-1, 1])
      beam(b, 'curb', p(d, 1.37 * s, 0.25), p(d + 2.21, 1.37 * s, 0.25), 0.21, 0.31);
    b.quad(
      'saPool',
      p(d, -1.3, 0.155),
      p(d, 1.3, 0.155),
      p(d + 2.21, 1.3, 0.155),
      p(d + 2.21, -1.3, 0.155),
    );
  }
}

function pool(outline) {
  // Level the basin at the uphill coping. It must not follow the 1.2 m
  // change of elevation across the pond.
  const y = Math.max(...outline.map((p) => height(...p))) + 0.29;
  const b = new Batch(),
    group = new T.Group();
  mats.saPool = new T.MeshStandardMaterial({
    color: 0x167f98,
    metalness: 0.36,
    roughness: 0.14,
    side: T.DoubleSide,
  });
  polygon(b, 'saPool', outline, y, 3);
  for (let i = 0; i < outline.length; i++) {
    const a = outline[i],
      v = outline[(i + 1) % outline.length];
    b.wall('porcelain', a, v, y - 2.27, 2.38, 1.2, 1.18);
    beam(b, 'cladding', [a[0], y + 0.17, a[1]], [v[0], y + 0.17, v[1]], 0.517, 0.22);
  }
  b.finish(group);
  const spray = new T.MeshBasicMaterial({
    color: 0xd9fbff,
    transparent: true,
    opacity: 0.73,
    depthWrite: false,
    side: T.DoubleSide,
  });
  const jets = [];
  for (let i = 0; i < 17; i++) {
    const a = (i * Math.PI) / 8,
      r = i === 16 ? 0 : 4.71;
    const path = new T.CatmullRomCurve3(
      Array.from({ length: 11 }, (_, n) => {
        const t = n / 10,
          w = r * (1 - 0.66 * t);
        return new T.Vector3(
          w * Math.cos(a),
          4 * t * (1 - t) * (r ? 2.45 : 4.67),
          w * Math.sin(a) + 0.21 * t,
        );
      }),
    );
    jets.push(mesh(group, new T.TubeGeometry(path, 22, r ? 0.049 : 0.14, 6, false), spray, X, y, Z));
    const ripple = mesh(
      group,
      new T.RingGeometry(0.52, 0.56, 22),
      spray,
      X + r * 0.34 * Math.cos(a),
      y + 0.025,
      Z + r * 0.34 * Math.sin(a),
    );
    ripple.rotation.x = -Math.PI / 2;
  }
  return (root, t, x, z, sky) => {
    if (!group.parent) root.add(group);
    group.visible = Math.hypot(x - X, z - Z) < 342;
    if (!group.visible) return;
    spray.color.setHex(sky === 'night' ? 0x71dcff : 0xd9fbff);
    for (const [i, jet] of jets.entries()) jet.scale.y = 0.86 + 0.13 * Math.cos(t * 0.0026 + i * 1.8);
  };
}
export function hillsideParks(root, b, sites, lanes) {
  gardens(root, b, sites.pedar, -2328, -9695, 'بوستان پدر', 'Pedar Park', lanes);
  gardens(root, b, sites.saadat, -1589, -9882, 'بوستان سعادت', 'Saadat Park', lanes);
  gardens(root, b, sites.farhangPark, -1468, -9357, 'بوستان فرهنگ', 'Farhang Park', lanes);
  gardens(root, b, sites.rocky, -2284, -8900, 'بوستان سنگی', 'Rocky Garden', lanes);
  polygon(b, 'sarvLawn', sites.shaghayegh, 0.11, 5.5);
  grove(
    b,
    sites.shaghayegh,
    (x, z) =>
      Math.hypot(x - X, z - Z) < 15 || (z > Z && Math.abs((z - Z) * 0.554 - (x - X) * 0.832) < 13),
  );
  promenade(b, lanes);
  for (let j = 0; j < 68; j++) {
    const p = (i) => [
      X + 12.42 * Math.cos((i * Math.PI) / 34),
      Z + 12.42 * Math.sin((i * Math.PI) / 34),
    ];
    b.road(p(j), p(j + 1), 5.72, 0.181, 'sarvTile');
    if (j % 5 === 0) post(b, ...p(j));
  }
  plaque(
    root,
    -2102.5,
    1.66,
    -9564.1,
    3.47,
    0.91,
    'بوستان شقایق مهر',
    'Shaghayegh Mehr Park',
    '#25543b',
    '#fff7db',
  );
  for (const x of [-2103.94, -2101.05]) b.box('rail', x, 0.18, -9564.19, 0.115, 1.97, 0.13);
  const update = pool(sites.pond);
  return (...args) => update(root, ...args);
}
