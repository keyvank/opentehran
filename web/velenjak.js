import * as T from './vendor/three.module.min.js';
import { Batch, mats, polygon, inside } from './scenery.js';
import { groundGroup, height } from './terrain.js';
import { plaque, beam } from './architecture.js';
import { sign, roads, lamp } from './tarasht.js';
import { streetFleet } from './traffic.js';
import { pedestrians } from './pedestrians.js';
import { universityGate, libraryPorch } from './beheshti.js';
import { gate, gatePoint, nearVelenjak, junction } from './velenjak-plan.js';

const pi = Math.PI;
function directions(b, parent, x, z, angle, fa, en) {
  const c = Math.cos(angle),
    s = Math.sin(angle);
  for (const d of [-1.77, 1.77]) b.box('steel', x + d * c, 0.1, z - d * s, 0.106, 4.35, 0.106);
  beam(b, 'metal', [x - 2.46 * c, 3.8, z + 2.46 * s], [x + 2.46 * c, 3.8, z - 2.46 * s], 0.14, 1.32);
  plaque(parent, x + 0.1 * s, 3.8, z + 0.1 * c, 4.84, 1.21, fa, en, '#12614d', '#fffcf0', angle);
}
function campus(b, root, data, lanes) {
  const { sites, ways } = data;
  for (const key of ['garden', 'libraryGarden', 'northGarden', 'southGarden', 'healthGarden']) {
    const points = sites[key];
    polygon(b, 'grass', points, 0.099, 5.25);
    for (let i = 0; i < points.length; i += 3) {
      const [x, z] = points[i];
      if (Math.hypot(x - gate.x, z - gate.z) > 28)
        b.tree(x, z, 7.71 + 1.9 * Math.sin(x), i % 2 ? 'cedar' : 'plane', 0.109);
    }
  }
  const pt = gatePoint;
  b.road(pt(-22, 0), pt(22, 0), 8.35, 0.217, 'pavers');
  b.road(pt(0, 3.35), pt(0, -14.5), 12.5, 0.221, 'walk');
  for (let i = 0; i < 9; i++) {
    const [x, z] = pt(3.84 + i * 2.7, -17.5 - (i % 2) * 4);
    b.tree(x, z, i % 3 === 0 ? 13.26 : 9.11, i % 2 ? 'plane' : 'cedar', 0.14);
    b.tree(x, z + 3.46, 1.56, 'hedge', 0.14);
  }
  for (const s of [-1, 1]) {
    b.road(pt(s * 8.95, 3.25), pt(s * 8.95, -7.42), 2.57, 0.223, 'walk');
    b.tree(...pt(s * 12.32, -5.7), 13.1, 'cedar', 0.23);
    b.floor('shadow', ...pt(s * 7.42, 0), 10.18, 7.32, 0.236);
    for (let i = 0; i < 7; i++) {
      const [x, z] = pt(s * (15.82 + i * 3.1), -6.3 - (i % 2) * 4.25);
      b.tree(x, z, 10.01 + 2.27 * Math.cos(i), i % 2 ? 'plane' : 'cedar', 0.116);
    }
    for (let i = 0; i < 23; i++) {
      const [x, z] = pt(s * (16.35 + i * 1.94), 0.14);
      b.box('sbuBrick', x, 0.04, z, 0.282, 2.38, 0.282);
      b.box('cladding', x, 2.39, z, 0.401, 0.117, 0.4);
      if (!i) continue;
      const edge = (u, y) => {
        const [a, t] = pt(s * (16.35 + u * 1.94), 0.14);
        return [a, y, t];
      };
      beam(b, 'sbuBrick', edge(i - 1, 0.46), edge(i, 0.46), 0.348, 0.81);
      beam(b, 'iron', edge(i - 1, 2.07), edge(i, 2.07), 0.09);
      for (let j = 1; j < 10; j++) {
        const [u, , v] = edge(i - j / 10, 0);
        b.box('iron', u, 0.84, v, 0.035, 1.383, 0.035);
      }
    }
  }
  // Long landscaped approach between the portico and the library.
  for (const path of [ways.walk, ways.spine]) {
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1],
        t = path[i],
        l = Math.hypot(t[0] - a[0], t[1] - a[1]);
      if (l < 8) continue;
      const p = (u, v) => [
        a[0] + ((t[0] - a[0]) * u - (t[1] - a[1]) * v) / l,
        a[1] + ((t[1] - a[1]) * u + (t[0] - a[0]) * v) / l,
      ];
      b.road(a, t, 5.47, 0.178, 'pavers');
      lanes.push([...p(1, 1.03), ...p(l - 1, 1.03), 0.182], [...p(1, -1.34), ...p(l - 1, -1.34), 0.182]);
      for (let d = 3; d < l - 2; d += 8.7)
        for (const side of [-1, 1]) {
          const [x, z] = p(d, side * 4.58);
          if (Math.hypot(x - gate.x, z - gate.z) < 19) continue;
          b.tree(x, z, 8.35 + Math.sin(d) * 1.13, d > 28 ? 'cedar' : 'plane', 0.12);
          const [u, v] = p(d, side * 3.26);
          if (d % 13 < 6) {
            b.box('rail', u, 0.12, v, 0.085, 3.28, 0.085);
            b.box('light', u, 3.37, v, 0.31, 0.361, 0.31);
            b.floor('lampPool', u, v, 8.35, 8.35, 0.21);
          } else {
            b.box('umber', u, 0.53, v, 0.55, 0.124, 1.91);
            for (const k of [-0.78, 0.78]) b.box('iron', u, 0.1, v + k, 0.39, 0.45, 0.11);
            b.box('umber', u + side * 0.21, 0.65, v, 0.11, 0.44, 1.91);
          }
        }
    }
  }
  for (const path of [ways.libraryLane, ways.libraryDrive]) {
    for (let i = 1; i < path.length; i++) b.road(path[i - 1], path[i], 4.7, 0.177, 'pavers');
  }
  b.road([-525.2, -10890.5], [-531, -10921], 5.86, 0.19, 'pavers');
  b.road([-537.7, -10916], [-520.2, -10920], 7.2, 0.194, 'walk');
  for (let j = 0; j < 2; j++) {
    const u = -536.2 + j * 15;
    for (let i = 0; i < 9; i++) {
      const x = u + i * 0.47,
        z = -10913.5 + i * 2.11 - 3 * j;
      b.tree(x, z, 1.04, 'hedge', 0.19);
      if (i % 4 === 0) b.tree(x - 0.57, z, 7 + j * 3, i === 4 ? 'cedar' : 'plane', 0.136);
    }
  }
  b.road([-472, -10987], [-686, -10989], 4.7, 0.17, 'pavers');
  for (let i = 0; i < 15; i++) b.tree(-487 - i * 13.8, -10983, 7.8, 'plane', 0.13);
  for (const [x, z, fa, en] of [
    [-518, -10915, 'کتابخانه مرکزی', 'Central Library'],
    [-392, -10762, 'پردیس دانشگاه شهید بهشتی', 'Shahid Beheshti University'],
    [-723, -10985, 'مسجد الزهرا', 'Al-Zahra Mosque'],
    [-332, -11028, 'دانشکده دندانپزشکی', 'School of Dentistry'],
    [-233, -10745, 'دانشکده بهداشت', 'School of Public Health'],
  ]) {
    b.box('rail', x, 0.167, z, 4.04, 1.64, 0.27);
    plaque(root, x, 1.13, z + 0.16, 3.91, 0.951, fa, en, '#214258', '#f3eee1');
  }
  lanes.push(
    [-492, -10990, -621, -10990, 0.184],
    [-326, -10616, -295, -10612, 0.194],
    [-313, -10617, -295, -10614, 0.221],
    [-526, -10896, -530, -10916, 0.194],
  );
}

function plaza(b, root, data, lanes) {
  const [x, z] = junction,
    points = data.sites.square;
  polygon(b, 'walk', points, 0.219, 3.4);
  for (let i = 0; i < points.length; i++) {
    const [a, t] = points[i],
      [u, v] = points[(i + 1) % points.length];
    for (let k = 0; k < 6; k++) {
      const p = (j) => [a + ((u - a) * j) / 6, 0.184, t + ((v - t) * j) / 6];
      beam(b, k % 2 ? 'curb' : 'curbo', p(k), p(k + 1), 0.29, 0.266);
    }
  }
  const jets = [];
  for (let i = 0; i < 4; i++) {
    const a = pi * 0.5 * i,
      c = Math.cos(a),
      s = Math.sin(a);
    const u = x + 12 * c,
      v = z + 12 * s;
    b.box('sbuWall', u, 0.12, v, 4.83, 0.77, 3.06);
    for (const k of [-1, 1]) {
      b.box('cladding', u, 0.89, v + 1.52 * k, 5, 0.155, 0.31);
      b.box('cladding', u + 2.34 * k, 0.89, v, 0.32, 0.155, 2.95);
      b.box('cladding', u + 3.46 * k, 0.51, v, 0.65, 0.201, 2.8);
      for (const h of [-0.98, 0.98]) b.box('cladding', u + 3.46 * k, 0.18, v + h, 0.49, 0.35, 0.17);
    }
    b.floor('water', u, v, 4.47, 2.87, 0.92);
    jets.push([u, v]);
    const theta = a + pi / 4;
    for (let k = 0; k < 7; k++) {
      const d = 7.6 + k * 2.08;
      const p = (r, h) => [
        x + d * Math.cos(theta) + r * Math.sin(theta),
        h,
        z + d * Math.sin(theta) - r * Math.cos(theta),
      ];
      const w = 2.35 + 2 * Math.sin((k * pi) / 7);
      beam(b, 'bed', p(-w, 0.28), p(w, 0.28), 2.13, 0.14);
      for (const side of [-1, 1]) {
        const [east, , south] = p(side * w * 0.55, 0);
        b.tree(east, south, 0.872, 'hedge', 0.31);
      }
      for (let j = 0; j < 20; j++) {
        const [a, , d] = p(w * 0.88 * Math.sin(j * 23.4), 0);
        b.box(
          ['red', 'lemon', 'white', 'plum'][j % 4],
          a,
          0.401,
          d + 0.64 * Math.cos(j * 2.36),
          0.128,
          0.128,
          0.132,
        );
      }
    }
  }
  b.box('sbuWall', x, 0.17, z, 5.8, 1.45, 5.8);
  b.floor('water', x, z, 5.42, 5.42, 1.635);
  for (let i = 0; i < 4; i++) {
    const t = (i * pi) / 2;
    b.tree(x + 5.33 * Math.sin(t + 0.72), z + 5.33 * Math.cos(t + 0.72), 3.7, 'cypress', 0.21);
  }
  for (const s of [-1, 1]) {
    const u = x + s * 16.8;
    b.box('steel', u, 0.16, z, 0.143, 12, 0.143);
    for (let n = 0; n < 6; n++) {
      const a = (n * pi) / 3,
        dx = Math.cos(a) * 1.05,
        dz = Math.sin(a) * 1.05;
      beam(b, 'steel', [u, 12, z], [u + dx, 12.25, z + dz], 0.069);
      b.box('light', u + dx, 12.19, z + dz, 0.47, 0.121, 0.46);
    }
    b.floor('lampPool', u, z, 25, 25, 0.254);
  }
  sign(root, b, x + 6, z + 19.7, 'میدان شهید شهریاری', 'Shahriari Sq.', 0.174);
  directions(b, root, -218, -10607, -0.29, 'دانشگاه شهید بهشتی', '←   Shahid Beheshti University');
  directions(b, root, -175, -10629, -0.34, 'ولنجک   •   توچال', 'Velenjak    ↑    Tochal');
  lanes.push([-221, -10593, -271, -10600, 0.16], [-237, -10606, -287, -10615, 0.16]);
  // Add fountain meshes only after terrain draping the static batch.
  let mesh;
  return (t) => {
    if (!mesh) {
      mesh = new T.InstancedMesh(
        new T.CylinderGeometry(0.026, 0.076, 1, 7),
        new T.MeshBasicMaterial({ color: 0xb8e6fa, transparent: true, opacity: 0.76 }),
        jets.length * 5,
      );
      root.add(mesh);
    }
    const matrix = new T.Matrix4();
    for (const [i, [u, v]] of jets.entries())
      for (let j = 0; j < 5; j++) {
        const x = u + (j - 2) * 0.61,
          h = 1.19 + 0.44 * Math.sin(j * 0.77 + t * 0.003) + 0.31 * Math.sin(j * 0.85);
        matrix.makeScale(1, h, 1).setPosition(x, height(x, v) + 0.92 + h / 2, v);
        mesh.setMatrixAt(i * 5 + j, matrix);
      }
    mesh.instanceMatrix.needsUpdate = true;
  };
}

function streets(b, root, data, lanes) {
  const { ways } = data;
  // Site of the filling station at the foot of Yemen Street.
  polygon(b, 'roadway', data.sites.station, 0.117, 6.12);
  for (const x of [551, 560])
    for (const z of [-10289, -10277]) {
      b.box('curb', x, 0.12, z, 1.74, 0.19, 4.77);
      b.box('steel', x, 0.28, z, 0.49, 4.89, 0.49);
      for (const side of [-1, 1]) {
        b.box('white', x, 0.3, z + 1.29 * side, 1.18, 1.85, 0.65);
        b.box('green', x, 0.3, z + 1.29 * side, 1.22, 0.81, 0.67);
        b.box('iron', x, 1.44, z + 1.29 * side, 1.21, 0.43, 0.69);
      }
      b.floor('lampPool', x, z, 17, 17, 0.169);
    }
  b.box('green', 555.5, 5.06, -10283, 21, 0.73, 24);
  b.box('white', 555.5, 5.74, -10283, 21.13, 0.17, 24.13);
  b.box('red', 555.5, 5.04, -10283, 21.12, 0.112, 24.14);
  b.floor('cladding', 555.5, -10283, 21, 24, 5.033);
  b.box('cladding', 571, 0.03, -10283, 6.2, 3.95, 26.34);
  b.box('glass', 567.87, 1.09, -10283, 0.161, 2.16, 22.43);
  plaque(
    root,
    544.85,
    5.44,
    -10283,
    5.12,
    0.73,
    'جایگاه سوخت ولنجک',
    'VELENJAK',
    '#00643d',
    '#fff',
    -pi / 2,
  );
  // University boulevard median and the paired northbound / southbound
  // carriageways use corresponding stations, not a straight connection.
  for (const [x, z, u, v] of [
    [-191, -10627, -236, -10810],
    [-236, -10810, -364, -11124],
    [-365, -11125, -407, -11238],
    [446, -10724, 720, -10783],
    [737, -10788, 1063, -10823],
  ]) {
    const l = Math.hypot(u - x, v - z),
      c = (u - x) / l,
      s = (v - z) / l;
    const p = (d, w) => [x + d * c - s * w, z + d * s + c * w];
    const north = x < 0;
    if (north) b.road([x, z], [u, v], 6.35, 0.18, 'grass');
    for (let d = 7; d < l - 2; d += 5.76) {
      if (north) {
        b.tree(...p(d, 0), d % 27 < 9 ? 6.6 : 2.1, d % 27 < 9 ? 'cypress' : 'hedge', 0.22);
        if (d % 36 < 5.76) lamp(b, ...p(d + 2.4, 0), -s, c);
      }
      if (d % 66 < 5.76 && d < l - 40)
        for (const side of [-1, 1]) {
          const r = (north ? 17.32 : 8.39) * side;
          lanes.push([...p(d, r), ...p(d + 34, r), 0.17]);
        }
    }
  }
  for (const [x, z, fa, en, yaw] of [
    [460, -10718, 'مقدس اردبیلی', 'Moghaddas Ardebili', -1.37],
    [1056, -10833, 'میدان الف', 'Alef Square', -1.34],
    [1379, -11104, 'مقدس اردبیلی', 'Moghaddas Ardebili', -0.82],
    [510, -10334, 'خیابان یمن', 'Yemen St.', 0.21],
    [-267, -10813, 'بلوار دانشجو', 'Daneshjoo Blvd.', -0.23],
    [472, -11051, 'ولنجک', 'Velenjak', -0.4],
  ])
    sign(root, b, x, z, fa, en, yaw);
  directions(b, root, 460, -10693, 0.18, 'ولنجک   •   زعفرانیه', 'Velenjak  ↑    Zafaraniyeh  →');
  directions(
    b,
    root,
    1066,
    -10811,
    -1.41,
    'مقدس اردبیلی   •   پالادیوم',
    'Ardebili   ↑    Palladium   →',
  );
  directions(b, root, -5, -10584, -1.41, 'دانشگاه   •   ولنجک', '←   University    Velenjak   →');
  // The river goes under the street by Alef. Keep the crossing open.
  for (let i = 1; i < ways.river.length; i++) {
    const a = ways.river[i - 1],
      t = ways.river[i];
    if (a[1] > -10862 || t[1] > -10862) continue;
    b.road(a, t, 4.15, 0.048, 'water');
    for (const s of [-1, 1])
      beam(b, 'curb', [a[0] + 2.18 * s, 0.34, a[1]], [t[0] + 2.18 * s, 0.34, t[1]], 0.43, 0.67);
  }
  for (let i = 0; i < 14; i++) {
    const z = -10811 + i * 3.21,
      x = 1086.38 - i * 0.334;
    b.tree(x, z, i % 4 ? 1.46 : 4.7, i % 4 ? 'hedge' : 'cypress', 0.18);
  }
}

// All Chamran props use the highway's own sampled grade and tangent.
function chamran(group, game) {
  const b = new Batch(),
    { roads: network } = game.expressways;
  for (const [id, index, fa, en] of [
    [690076050, 137, 'ولنجک   •   دانشگاه شهید بهشتی', 'Velenjak   ↗   Shahid Beheshti University'],
    [835570967, 17, 'ولنجک   •   زعفرانیه', 'Velenjak     ↗     Zafaraniyeh'],
    [687887732, 10, 'میدان شهریاری   •   مقدس اردبیلی', '← Shahriari Sq.    Ardebili →'],
    [1539681840, 65, 'پارک وی   •   بزرگراه صدر', 'Parkway   ↑   Sadr Expwy.'],
  ]) {
    const { line, lanes, link } = network.get(id);
    const [x, z, h, a, t] = line.slice(index * 3, index * 3 + 5);
    const heading = Math.atan2(a - x, z - t),
      c = Math.cos(heading),
      s = Math.sin(heading);
    const y = height(x / 10, z / 10) + h / 100;
    const w = lanes * 1.74 + (link ? 0.65 : 1.04);
    const p = (d, v, r = 0) => [x / 10 + d * c + s * r, y + v, z / 10 + d * s - c * r];
    for (const side of [-1, 1]) {
      const [u, , v] = p(w * side, 0);
      b.box('steel', u, y, v, 0.178, 7.29, 0.178);
      b.box('metal', u, y, v, 0.41, 0.88, 0.41);
    }
    for (const d of [5.47, 7.23]) beam(b, 'metal', p(-w, d), p(w, d), 0.27, 0.17);
    const width = Math.min(w * 1.91, 10.4);
    beam(b, 'steel', p(-width * 0.51, 6.35), p(width * 0.51, 6.35), 0.26, 2.51);
    plaque(group, ...p(0, 6.35, -0.144), width, 2.38, fa, en, '#08614d', '#fff', -heading);
    for (let j = -1; j < 2; j++)
      beam(
        b,
        'light',
        p(j * width * 0.33 - 0.51, 7.57, -0.25),
        p(j * width * 0.33 + 0.51, 7.57, -0.25),
        0.11,
        0.064,
      );
  }
  b.finish(group);
}

function vehicles(root, game, data) {
  const ids = ['samand', 'pride', '206', '405', '206', 'pride', 'zamyad'];
  const spaces = data.parking
    .filter(
      ([x, z]) =>
        Math.hypot(x - gate.x, z - gate.z) > 32 &&
        Math.hypot(x - 1185, z + 10832) > 52 &&
        !game.expressways.obstructed(x, z),
    )
    .map(([x, z, yaw], i) => [ids[i % 7], x, z, yaw, false, i % 4 ? 0xf3f2ef : undefined, 0.078]);
  const streams = [];
  for (const [key, n, speed] of [
    ['daneshjoo', 28, 8.56],
    ['downhill', 26, 10.14],
    ['east', 32, 9.33],
    ['west', 33, 9.65],
    ['yemen', 18, 10.14],
    ['zafaraniyeh', 16, 8.17],
    ['return', 17, 8.29],
    ['alef', 6, 5.84],
    ['velenjak', 20, 8.42],
    ['roundabout', 11, 6.1],
  ]) {
    const loop = key === 'roundabout';
    const pts = data.ways[key].slice(0, loop ? -1 : undefined);
    streams.push([
      new T.CatmullRomCurve3(
        pts.map(([x, z]) => new T.Vector3(x, 0, z)),
        loop,
      ),
      n,
      0,
      speed,
    ]);
  }
  return streetFleet(root, game.streets.district.pool, game.software, [0, 0], spaces, streams);
}

export function velenjak(game) {
  const { streets: city, scene } = game;
  let root, traffic, people, kerbs, portico, jets;
  return (x, z, t) => {
    const data = city.velenjakData;
    const active = !!data && nearVelenjak(x, z, 221);
    if (root) root.visible = active;
    if (!active) return false;
    if (!root) {
      root = new T.Group();
      root.name = 'Velenjak · ولنجک';
      scene.add(root);
      portico = universityGate(root);
      libraryPorch(root);
      const ground = new T.Group(),
        b = new Batch(),
        lanes = data.lanes.map(([a, t]) => [...a, ...t, 0.16]);
      root.add(ground);
      campus(b, ground, data, lanes);
      jets = plaza(b, ground, data, lanes);
      streets(b, ground, data, lanes);
      for (const name of ['bahareh', 'japanese']) {
        const pts = data.sites[name];
        polygon(b, 'grass', pts, 0.066, 5.37);
        for (let x = -199; x < 212; x += 8.7)
          for (let z = -10378; z < -10107; z += 9.7) {
            const a = x + Math.sin(z) * 3,
              v = z + Math.cos(x) * 3;
            if (!inside(a, v, pts) || game.expressways.obstructed(a, v, 13, 3.08)) continue;
            b.tree(a, v, 7.77 + 2.67 * Math.sin(x * z), Math.sin(v) > 0.31 ? 'cedar' : 'plane', 0.093);
          }
      }
      for (const [i, [u, v, major]] of data.plants.entries()) {
        if (
          Math.hypot(u - gate.x, v - gate.z) < 24 ||
          Math.hypot(u - 1185, v + 10832) < 50 ||
          (v > -10580 && game.expressways.obstructed(u, v, 10, 2.4))
        )
          continue;
        b.tree(u, v, 6.44 + 1.53 * Math.sin(i), i % 4 ? 'plane' : 'cedar', 0.16);
        if (major && i % 8 === 0) lamp(b, u, v, 1, 0);
      }
      b.finish(ground);
      groundGroup(ground, 0, 0, [
        mats.walk,
        mats.grass,
        mats.roadway,
        mats.shadow,
        mats.pavers,
        mats.water,
        mats.lampPool,
      ]);
      kerbs = roads(root, data);
      chamran(root, game);
      traffic = vehicles(root, game, data);
      city.velenjakParking = traffic.blocked;
      pedestrians(root, [], lanes, [0, 0]).then((update) => {
        people = update;
        game.dirty = true;
      });
    }
    kerbs(x, z);
    portico(x, z, scene.userData.sky);
    jets(t);
    traffic.update(x, z, t, game.drive);
    people?.(x, z, t);
    return true;
  };
}
