import * as T from './vendor/three.module.min.js';
import { Batch, mats, polygon, graphic, lambert } from './scenery.js';
import { groundGroup } from './terrain.js';
import { beam, plaque } from './architecture.js';
import { pedestrians } from './pedestrians.js';
import { streetFleet } from './traffic.js';
import { roads, lamp, sign } from './tarasht.js';
import { saadatArea } from './saadat-plan.js';
import { hillsideParks } from './saadat-parks.js';
import { hospital } from './saadat-fronts.js';

const pi = Math.PI;
const draped = () => [
  mats.grass,
  mats.walk,
  mats.sidewalk,
  mats.wear,
  mats.roadway,
  mats.shadow,
  mats.lampPool,
  mats.pavers,
  mats.sarvLawn,
  mats.sarvTile,
  mats.sarvPetals,
  mats.saPool,
];

// Use the separate landscape and traffic outlines. In particular Farhang
// has a narrow south end and an offset north entrance, not a circular ring.
function perimeter(b, points) {
  for (let i = 0; i < points.length; i++) {
    const [x, z] = points[i],
      [u, v] = points[(i + 1) % points.length];
    const n = Math.ceil(Math.hypot(u - x, v - z) / 1.18);
    const p = (j, h) => [x + ((u - x) * j) / n, h, z + ((v - z) * j) / n];
    for (let j = 0; j < n; j++)
      beam(b, (j + i) % 2 ? 'curbo' : 'curb', p(j, 0.209), p(j + 1, 0.209), 0.36, 0.274);
  }
}
function bed(b, x, z, rx, rz, r, mat = 'sarvPetals', y = 0.341) {
  const p = (i, t) => [x + rx * t * Math.cos((i * pi) / 32), y, z + rz * t * Math.sin((i * pi) / 32)];
  for (let i = 0; i < 64; i++) {
    b.quad(mat, p(i, r), p(i + 1, r), p(i + 1, 1), p(i, 1), 0.98, 1);
    beam(b, 'curb', p(i, 1), p(i + 1, 1), 0.103, 0.121);
  }
}
function pole(b, x, z, h) {
  b.box('curb', x, 0.13, z, 0.92, 0.57, 0.92);
  b.box('steel', x, 0.68, z, 0.108, h, 0.108);
  for (let i = 0; i < 10; i++) {
    const pt = (j, k) => [
      x + j * 0.32,
      h + 0.54 - k * 0.6 - 0.021 * j,
      z + 0.168 * Math.sin(j * 1.07) + 0.013 * j,
    ];
    for (let j = 0; j < 3; j++)
      b.quad(['green', 'white', 'red'][j], pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1));
  }
}
function nameplate(root, b, x, z, fa, en, yaw) {
  const key = 'square' + en;
  mats[key] = lambert(
    0xffffff,
    graphic(512, 512, (c) => {
      c.fillStyle = '#eeeedd';
      c.fillRect(0, 0, 512, 512);
      c.save();
      c.translate(256, 256);
      c.rotate(pi / 4);
      c.strokeStyle = '#29333a';
      c.lineWidth = 7;
      c.strokeRect(-177, -177, 354, 354);
      c.restore();
      c.fillStyle = '#181e22';
      c.textAlign = 'center';
      c.font = 'bold 59px Vazir';
      c.fillText('میدان', 256, 153);
      c.font = 'bold 85px Vazir';
      c.fillText(fa, 256, 255, 360);
      c.font = 'bold 55px sans-serif';
      c.fillText(en, 256, 328, 311);
      c.fillText('SQ.', 256, 389);
    }),
    { emissive: 0x171719 },
  );
  const p = (s, h, d = 0) => [
    x + s * Math.cos(yaw) + d * Math.sin(yaw),
    h,
    z - s * Math.sin(yaw) + d * Math.cos(yaw),
  ];
  for (const s of [-0.66, 0.66]) {
    const [u, , v] = p(s, 0);
    b.box('steel', u, 0.138, v, 0.087, 3.04, 0.087);
  }
  const cy = 2.92;
  b.quad(key, p(0, cy - 1.42, 0.09), p(1.42, cy, 0.09), p(0, cy + 1.42, 0.09), p(-1.42, cy, 0.09));
  b.parts[key].uv.splice(-8, 8, 0.5, 0, 1, 0.5, 0.5, 1, 0, 0.5);
  beam(b, 'steel', p(-0.87, 1.18), p(0.87, 1.18), 0.118, 0.46);
  plaque(root, ...p(0, 1.18, 0.081), 1.69, 0.418, 'شهرداری منطقه ۲', '', '#eeeede', '#142029', yaw);
}
function signal(b, x, z, angle) {
  const s = Math.sin(angle),
    c = Math.cos(angle);
  b.box('rail', x, 0.12, z, 0.131, 4.27, 0.131);
  b.box('iron', x, 3.12, z, 0.47, 1.32, 0.414);
  for (let i = 0; i < 3; i++) {
    const y = 4.16 - 0.415 * i;
    b.box('metal', x + s * 0.21, y + 0.163, z + c * 0.21, 0.473, 0.06, 0.47);
    b.box(i === 2 ? 'saadatSignal' : 'slate', x + s * 0.264, y - 0.131, z + c * 0.264, 0.25, 0.26, 0.25);
  }
}
function squares(root, b, { kaj, farhang, sarvGreen }, lanes) {
  for (const points of [kaj, farhang, sarvGreen]) polygon(b, 'sarvLawn', points, 0.239, 4.6);
  for (const points of [kaj, farhang]) perimeter(b, points);
  const x = -2267.36,
    z = -9087;
  bed(b, x, z, 27.7, 27.7, 0.952);
  bed(b, x, z, 22.72, 22.72, 0.91, 'pavers', 0.284);
  bed(b, x, z, 6, 6, 0.16);
  for (let i = 0; i < 8; i++) {
    const a = (pi * i) / 4,
      u = x + 15.2 * Math.sin(a),
      v = z + 15.2 * Math.cos(a);
    bed(b, u, v, 3.94, 3.94, 0.66);
    b.tree(u, v, 8.5 + 2.35 * Math.cos(7.5 * i), i % 3 ? 'cedar' : 'plane', 0.28);
    for (let j = 0; j < 7; j++) {
      const t = a + j * 0.098;
      b.tree(x + 24.57 * Math.cos(t), z + 24.57 * Math.sin(t), 1.86, 'hedge', 0.31);
    }
    if (i % 2 === 0)
      lamp(b, x + 19.2 * Math.cos(a + 0.37), z + 19.2 * Math.sin(a + 0.37), Math.cos(a), Math.sin(a));
  }
  // The garden of pines gave the intersection its local name.
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * pi) / 5;
    b.tree(x + 3.62 * Math.cos(a), z + 3.62 * Math.sin(a), 15 + (i % 3) * 1.84, 'cedar', 0.36);
  }
  pole(b, x, z, 22);
  nameplate(root, b, -2256, -9063.1, 'کاج', 'KAJ', 0.38);
  nameplate(root, b, -2243.4, -9094.37, 'کاج', 'KAJ', 1.81);
  sign(root, b, -2298.46, -9118.28, 'میدان طهرانی مقدم', 'Tehrani Moghaddam Sq.', -0.52);
  sign(root, b, -2220.4, -9080.5, 'بلوار سرو شرقی', 'East Sarv Blvd.', -1.15);
  sign(root, b, -2275.2, -9160.4, 'بلوار سعادت آباد', 'Saadat Abad Blvd.', -0.24);
  for (const [a, t, r] of [
    [-2241, -9050, 0],
    [-2228, -9116, pi],
    [-2307, -9066, -pi / 2],
    [-2298, -9123, pi / 2],
  ])
    signal(b, a, t, r);
  const X = -1400,
    Z = -9293;
  bed(b, X, Z, 5.47, 5.47, 0.31);
  pole(b, X, Z, 18);
  for (let i = 0; i < 3; i++) {
    const a = (i * pi * 2) / 3 + 0.21;
    for (let j = 0; j < 24; j++) {
      const r = 6.4 + j * 0.48,
        t = a + 0.052 * j;
      b.tree(
        X + r * Math.sin(t),
        Z + r * 1.43 * Math.cos(t),
        0.95 + 0.31 * Math.cos(0.58 * j),
        'hedge',
        0.31,
      );
    }
  }
  for (const [u, v] of [
    [-1418, -9300],
    [-1409, -9317],
    [-1387, -9312],
    [-1389, -9279],
    [-1406, -9272],
  ]) {
    b.tree(u, v, 4.59, 'plane', 0.254);
    bed(b, u, v, 2.38, 2.32, 0.19);
  }
  // Low green rails behind the traffic divider, with a red-white chevron
  // and a blue keep-right disc at the end of the nose.
  for (let i = 0; i < 17; i++) {
    const u = -1391.5 + i * 0.86,
      v = -9288.9 - i * 0.14;
    b.box('rail', u, 0.225, v, 0.07, 1.27, 0.07);
    if (i === 16) break;
    for (const y of [0.42, 1.42]) beam(b, 'rail', [u, y, v], [u + 0.86, y, v - 0.14], 0.081);
    beam(b, 'rail', [u, 0.44, v], [u + 0.86, 1.41, v - 0.14], 0.053);
  }
  b.box('white', -1374.82, 0.22, -9290.74, 0.65, 1.52, 0.118);
  for (let i = 0; i < 3; i++)
    for (const d of [-1, 1])
      beam(
        b,
        'red',
        [-1374.82, 0.65 + i * 0.37, -9290.66],
        [-1374.82 + d * 0.3, 0.42 + i * 0.37, -9290.66],
        0.05,
        0.17,
      );
  for (let i = 0; i < 24; i++) {
    const p = (j) => [
      -1374.82 + 0.49 * Math.cos((j * pi) / 12),
      2.13 + 0.49 * Math.sin((j * pi) / 12),
      -9290.65,
    ];
    const mid = [-1374.82, 2.13, -9290.65];
    b.quad('enamelBlue', p(i), p(i + 1), mid, mid);
  }
  for (const s of [-1, 1])
    beam(b, 'white', [-1374.82, 2.37, -9290.63], [-1374.82 + s * 0.34, 2, -9290.63], 0.04, 0.116);
  // Diamond municipal marker, supplementary board and pennant ropes
  // visible on the southern approach in Naseri's April 2018 photograph.
  nameplate(root, b, -1395.41, -9260.8, 'فرهنگ', 'FARHANG', 0.105);
  nameplate(root, b, -1423.56, -9306.44, 'فرهنگ', 'FARHANG', -1.21);
  for (const [u, v] of [
    [-1402, -9260],
    [-1382, -9274],
    [-1426, -9306],
    [-1398, -9321],
  ]) {
    const p = (j) => [
      u + ((X - u) * j) / 42,
      0.59 + j * 0.37 - 1.86 * Math.sin((j * pi) / 42),
      v + ((Z - v) * j) / 42,
    ];
    for (let i = 0; i < 42; i++) {
      beam(b, 'metal', p(i), p(i + 1), 0.019);
      if (i % 2 === 0) {
        const [a, y, t] = p(i + 0.45),
          tip = [a + 0.104, y - 0.48, t + 0.07];
        b.quad(['red', 'yellow', 'green', 'plum'][(i / 2) % 4], p(i), p(i + 0.91), tip, tip);
      }
    }
  }
  b.box('rail', -1390.3, 0.25, -9268.83, 0.123, 3.52, 0.123);
  plaque(
    root,
    -1390.3,
    3.44,
    -9268.74,
    2.83,
    1.39,
    'شهرداری منطقه ۲',
    '←   ساختمان مرکزی',
    '#eb842c',
    '#311d10',
  );
  for (let i = 0; i < 2; i++) {
    b.box('steel', -1380.45 + i * 1.23, 0.14, -9280, 0.099, 3.58, 0.099);
    plaque(
      root,
      -1379.82,
      3.56 - i * 0.79,
      -9279.86,
      3.18,
      0.746,
      i ? 'بلوار سرو' : '۲۴ متری سعادت آباد',
      i ? '←  Sarv Blvd.' : '24 Metri   →',
      '#efefe8',
      '#1f272c',
    );
  }
  signal(b, -1376.81, -9299, 0.03);
  signal(b, -1422, -9276, -1.47);
  for (const [a, h] of [
    [-1381, -9298],
    [-1407, -9319],
    [-1407, -9265],
  ])
    lamp(b, a, h, 1, 0);
  lanes.push(
    [-2226, -9042, -2206, -9081, 0.18],
    [-2297, -9122, -2324, -9081, 0.17],
    [-1364, -9284, -1368, -9312, 0.166],
    [-1390, -9251, -1378, -9257, 0.165],
  );
}

function boulevards(root, b, lanes) {
  // A shared station along each parallel pair, running from the squares
  // towards the hillside. Stop the divider at the Allameh and 12th St turns.
  for (const [x, z, length, angle, gaps] of [
    [-2211, -9103.96, 748, -0.271, [[325, 393]]],
    [
      -2289.4,
      -9154,
      493,
      -1.843,
      [
        [143, 161],
        [460, 485],
      ],
    ],
  ]) {
    const c = Math.cos(angle),
      s = Math.sin(angle);
    const p = (d, r = 0) => [x + d * c - s * r, z + d * s + c * r];
    for (let i = 0; i < length - 3; i += 2) {
      if (gaps.some(([u, v]) => i >= u && i <= v)) continue;
      b.road(p(i), p(i + 2), 1.72, 0.174, 'pavers');
      if (i % 36 === 6) lamp(b, ...p(i), -s, c);
      else if (i % 36 !== 4 && i % 36 !== 8) b.tree(...p(i), 1.38, 'hedge', 0.23);
      if (i % 36 === 10) b.floor('lampPool', ...p(i), 11, 11, 0.225);
    }
    for (const d of [15, 201, 313, 412, length - 21]) {
      for (const r of [-5.98, 5.98])
        for (let i = 0; i < 8; i++) {
          const [u, v] = p(d, r + i - 3.5);
          beam(
            b,
            'wear',
            [u - c * 1.94, 0.101, v - s * 1.94],
            [u + c * 1.94, 0.101, v + s * 1.94],
            0.51,
            0.013,
          );
        }
    }
    for (let d = 38; d < length - 44; d += 61)
      for (const side of [-1, 1]) lanes.push([...p(d, side * 12.33), ...p(d + 36, side * 12.33), 0.17]);
  }
  sign(root, b, -1879, -9179, 'علامه طباطبایی شمالی', 'North Allameh', -0.25);
  sign(root, b, -2146, -9136, 'بهزاد جنوبی', 'South Behzad', -0.25);
  sign(root, b, -1945.28, -9350.66, 'خیابان سوم', '3rd Street', -0.24);
  sign(root, b, -1385.52, -9350.2, 'محمدعلی کشاورز', 'M. A. Keshavarz Blvd.', 0.17);
  sign(root, b, -1411, -9219, 'بلوار فرهنگ', 'Farhang Blvd.', 0.11);
}

// On Third Street, park cars parallel to the slope and keep the three
// junctions open. The pedestrian route runs just inside the plane trees.
function thirdStreet(b, lanes, spaces) {
  const c = -0.287,
    s = -0.958;
  const p = (d, r) => [-1905.02 + c * d - s * r, -9194.62 + s * d + c * r];
  for (const side of [-1, 1]) {
    for (const [a, t] of [
      [15, 45],
      [66, 102],
      [124, 156],
      [175, 216],
    ]) {
      lanes.push([...p(a, side * 6.14), ...p(t, side * 6.14), 0.158]);
      for (let d = a + 3; d < t - 2; d += 8.7) {
        const [u, v] = p(d, side * 4.85);
        b.tree(u, v, 8.48 + 1.79 * Math.sin(d), 'plane', 0.164);
        b.floor('bed', u, v, 1.24, 1.28, 0.174);
        b.box('curb', u, 0.148, v, 1.38, 0.043, 1.38);
        b.floor('bed', u, v, 1.17, 1.17, 0.205);
      }
      for (let d = a + 4; d < t - 2; d += 7.12) {
        if (Math.sin(d * 1.07 + side) < -0.46) continue;
        const [u, v] = p(d, side * 2.59);
        spaces.push([
          Math.cos(d) > 0.34 ? '206' : 'pride',
          u,
          v,
          Math.atan2(-c * side, -s * side),
          false,
          Math.sin(d) > 0.1 ? 0xe7e8e9 : 0x9ca3a9,
          0.076,
        ]);
      }
      const [u, v] = p(a + 0.5, side * 4.32);
      b.box('metal', u, 0.155, v, 0.145, 5.75, 0.145);
      beam(b, 'metal', [u, 5.83, v], [u + s * side * 1.63, 6.17, v - c * side * 1.63], 0.096);
      b.box('light', u + s * side * 1.63, 6.12, v - c * side * 1.63, 0.65, 0.089, 0.37);
      b.floor('lampPool', u, v, 12, 12, 0.194);
      for (let i = 0; i < 3; i++) {
        const [x, z] = p(a + 1.53 + i * 0.63, side * 4.05);
        b.box('curb', x, 0.13, z, 0.16, 0.66, 0.16);
        b.box('yellow', x, 0.674, z, 0.17, 0.057, 0.17);
      }
    }
  }
}

function transport(root, game, data, local) {
  const ids = ['pride', 'samand', '206', 'pride', '405', '206', 'samand', 'zamyad'];
  const spaces = data.parking.map(([x, z, a], i) => [
    ids[i % 8],
    x,
    z,
    a,
    false,
    i % 4 ? 0xf5f3f1 : undefined,
    0.079,
  ]);
  spaces.push(...local);
  for (const [x, z, angle] of [
    [-2207, -9095.46, -0.273],
    [-2277.95, -9151, -1.84],
  ]) {
    const s = Math.sin(angle),
      c = Math.cos(angle);
    for (let j = 0; j < 18; j++) {
      if ([2, 4, 8, 11, 15].includes(j)) continue;
      const d = j * 6.86;
      spaces.push([ids[j % 7], x + d * c, z + d * s, -pi / 2 - angle, j < 2, undefined, 0.079]);
    }
  }
  const streams = [];
  for (const [k, n, speed] of [
    ['kaj', 17, 6.45],
    ['farhang', 13, 6.88],
    ['north', 24, 10.48],
    ['south', 22, 10.87],
    ['east', 32, 10.14],
    ['west', 26, 11.31],
    ['farhangN', 23, 10.02],
    ['farhangS', 22, 10.64],
    ['avenue', 16, 9.95],
  ]) {
    const loop = k === 'kaj' || k === 'farhang',
      pts = data.ways[k].slice(0, loop ? -1 : undefined);
    const curve = new T.CatmullRomCurve3(
      pts.map(([x, z]) => new T.Vector3(x, 0, z)),
      loop,
    );
    streams.push([curve, n, loop ? 1.39 : -0.97, speed]);
    if (loop) streams.push([curve, Math.floor(n * 0.64), -2.11, speed * 0.87]);
  }
  return streetFleet(root, game.streets.district.pool, game.software, [0, 0], spaces, streams);
}

function materials() {
  mats.sarvLawn = lambert(0xa6c65b, mats.grass.map);
  mats.saadatSignal = new T.MeshBasicMaterial({ color: 0x38f39c });
  mats.sarvPetals = lambert(
    0xffffff,
    graphic(256, 128, (c) => {
      c.fillStyle = '#475927';
      c.fillRect(0, 0, 256, 128);
      for (let i = 0; i < 524; i++) {
        c.fillStyle = ['#b42723', '#ed5530', '#8e242e', '#709037', '#edb74a', '#758834'][i % 6];
        c.beginPath();
        c.arc((i * 131) % 256, 64 + Math.sin(i * 37.12) * 63, 2 + (i % 4), 0, 2 * pi);
        c.fill();
      }
    }),
  );
  mats.sarvTile = lambert(
    0xffffff,
    graphic(512, 512, (c) => {
      c.fillStyle = '#a69481';
      c.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 16; i++)
        for (let j = 0; j < 16; j++) {
          c.fillStyle =
            i % 8 < 3 ? '#ae7a69' : i === 6 || i === 7 ? '#ccab6c' : ['#ac9d89', '#928f85'][(i + j) % 2];
          c.fillRect(i * 32, j * 32, 30, 30);
        }
      c.globalAlpha = 0.37;
      c.drawImage(mats.walk.map.image, 0, 0, 512, 512);
    }),
  );
}
export function saadat(game) {
  const { scene, streets } = game;
  let root, traffic, people, kerbs, fountains;
  return (x, z, t) => {
    const data = streets.saadatData;
    const active = !!data && saadatArea(x, z, 365);
    if (root) root.visible = active;
    if (!active) return false;
    if (!root) {
      materials();
      root = new T.Group();
      root.name = 'Saadat Abad · سعادت‌آباد';
      scene.add(root);
      const b = new Batch(),
        lanes = data.lanes.map(([a, t]) => [...a, ...t, 0.16]);
      const local = [];
      squares(root, b, data.sites, lanes);
      boulevards(root, b, lanes);
      thirdStreet(b, lanes, local);
      for (const [i, [u, v, major]] of data.plants.entries()) {
        if (Math.hypot(u + 2267, v + 9087) < 50 || Math.hypot(u + 1401, v + 9293) < 48) continue;
        if (v < -9195 && v > -9409 && Math.abs(u + 1905 - (v + 9195) * 0.299) < 8) continue;
        const h = 6.93 + 2.03 * Math.sin(i * 3.23);
        b.tree(u, v, h, i % 7 ? 'plane' : 'cypress', 0.15);
        if (i % 6 === 1 && major) lamp(b, u, v, 1, 0);
      }
      fountains = hillsideParks(root, b, data.sites, lanes);
      b.finish(root);
      groundGroup(root, 0, 0, draped());
      hospital(root, data.sites.parsian);
      kerbs = roads(root, data);
      traffic = transport(root, game, data, local);
      streets.saadatParking = traffic.blocked;
      pedestrians(root, [], lanes, [0, 0]).then((update) => {
        people = update;
        game.dirty = true;
      });
    }
    kerbs(x, z);
    fountains(t, x, z, scene.userData.sky);
    traffic.update(x, z, t, game.drive);
    people?.(x, z, t);
    return true;
  };
}
