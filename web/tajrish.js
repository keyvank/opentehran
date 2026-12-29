import * as T from './vendor/three.module.min.js';
import { Batch, mats } from './scenery.js';
import { marketMaterials, photo } from './tajrish-materials.js';
import { market } from './tajrish-market.js';
import { streetDetails } from './shemiran.js';
import { height, groundGroup } from './terrain.js';
import { beam, plaque, arch, textMap } from './architecture.js';
import { square, segments, shops, passage, avenue, river } from './tajrish-plan.js';
import { dome } from './sights.js';
import { pedestrians } from './pedestrians.js';
import { model, cars, shadowGeometry } from './cars.js';

const awnings = ['canopy', 'rail', 'cobalt', 'orange', 'teal', 'cherry'];
const traders = [
  ['خشکبار شمیران', 'NUTS & SPICES'],
  ['میوه تازه', 'FRESH FRUIT'],
  ['سبزیجات', 'GREENS'],
  ['زعفران و زرشک', 'SAFFRON'],
  ['انار و مرکبات', 'POMEGRANATES'],
  ['ترشیجات', 'PICKLES'],
  ['چای و دمنوش', 'TEA'],
  ['صنایع دستی', 'HANDICRAFTS'],
  ['گلفروشی', 'FLOWERS'],
];
function signs() {
  for (const [i, [fa, en]] of traders.entries()) {
    const map = textMap(fa, en, ['#742d27', '#16594b', '#24445f', '#68394c'][i % 4], '#ffeec7');
    mats['seller' + i] = new T.MeshBasicMaterial({ map, side: T.DoubleSide });
  }
}
function entrances(root, b) {
  // Recessed brick entry piers with a tiled lintel over the vaulted arch.
  for (const path of [passage, shops]) {
    const edge = segments(path).at(-1);
    const p = (u, y, v = 0) => {
      const [x, z] = edge.pt(edge.l + v, u);
      return [x, y, z];
    };
    for (let i = 0; i < 36; i++) {
      const a = (i * Math.PI) / 36,
        d = a + Math.PI / 36;
      const arc = (t, r, f) => p((3.32 + r) * Math.cos(t), 3.34 + (2.89 + r) * Math.sin(t), f);
      b.quad(
        'tajbrick',
        arc(a, 0, 0.4),
        arc(d, 0, 0.4),
        p(3.32 * Math.cos(d), 8.74, 0.4),
        p(3.32 * Math.cos(a), 8.74, 0.4),
        0.15,
        1.8,
      );
      b.quad(
        'tajbrick',
        arc(a, 0, 0.41),
        arc(d, 0, 0.41),
        arc(d, 0, -1.23),
        arc(a, 0, -1.23),
        0.17,
        0.77,
      );
      b.quad('tajslab', arc(a, 0, 0.46), arc(d, 0, 0.46), arc(d, 0.31, 0.46), arc(a, 0.31, 0.46));
    }
    for (const side of [-1, 1]) {
      for (const depth of [0.4, -1.28])
        b.quad(
          'tajbrick',
          p(3.32 * side, 0, depth),
          p(5.41 * side, 0, depth),
          p(5.41 * side, 8.74, depth),
          p(3.32 * side, 8.74, depth),
          1,
          3,
        );
      for (const r of [3.32, 5.41])
        b.quad(
          'tajbrick',
          p(r * side, 0, 0.4),
          p(r * side, 0, -1.28),
          p(r * side, 8.74, -1.28),
          p(r * side, 8.74, 0.4),
          1,
          3,
        );
      b.quad(
        'tajslab',
        p(3.32 * side, 0, 0.46),
        p(3.63 * side, 0, 0.46),
        p(3.63 * side, 3.34, 0.46),
        p(3.32 * side, 3.34, 0.46),
        0.5,
        4,
      );
    }
    // The inscription occupies about half the width of the gate. Use the
    // source pixel ratio of the rectified 2016 panel (b41).
    const half = 2.67,
      h = (2 * half * ((14 * 853) / 276)) / ((74 * 1280) / 398);
    photo(
      b,
      30,
      p(-half, 7.53 - h / 2, 0.53),
      p(half, 7.53 - h / 2, 0.53),
      p(half, 7.53 + h / 2, 0.53),
      p(-half, 7.53 + h / 2, 0.53),
      true,
    );
    for (const y of [7.53 - h / 2, 7.53 + h / 2])
      beam(b, 'tajslab', p(-half - 0.082, y, 0.57), p(half + 0.082, y, 0.57), 0.138, 0.079);
    beam(b, 'tajslab', p(-5.65, 8.8, 0.12), p(5.65, 8.8, 0.12), 1.71, 0.21);
    beam(b, 'goldLight', p(-2.87, 8.14, 0.55), p(2.87, 8.14, 0.55), 0.1, 0.07);
  }
  plaque(
    root,
    2706,
    3.12,
    -11715,
    6,
    1.25,
    'امامزاده صالح',
    'IMAMZADEH SALEH ↓',
    '#117661',
    '#fff',
    Math.PI,
  );
  plaque(
    root,
    2701.32,
    3.98,
    -11717.25,
    3.45,
    0.89,
    'امامزاده صالح',
    'SHRINE  →',
    '#105c50',
    '#fff',
    -Math.PI / 2,
  );
  for (const z of [-11718.58, -11715.93]) b.box('metal', 2701.32, 4.4, z, 0.03, 0.87, 0.03);
}
function shrine(root, b) {
  const x = 2693,
    z = -11667;
  b.floor('tajpavers', 2680, -11674, 98, 77, 0.135, 3);
  b.box('ivory', x, 0, z, 42, 10, 29);
  b.box('tajbrick', x, 7, z, 43, 3.8, 30.5);
  for (let i = 0; i < 6; i++) {
    const u = x - 21.5 + (i * 43) / 6;
    for (let j = 0; j < 2; j++) {
      const y = 7.06 + j * 1.72;
      photo(
        b,
        12,
        [u + 43 / 6, y, z - 15.29],
        [u, y, z - 15.29],
        [u, y + 1.73, z - 15.29],
        [u + 43 / 6, y + 1.73, z - 15.29],
      );
    }
  }
  for (const y of [7, 10.5, 10.79]) b.box('bronze', x, y, z - 15.26, 43.32, 0.132, 0.24);
  dome(b, x, z, 10.8, 10.6);
  for (let j = -3; j <= 3; j++) {
    const u = x + j * 5.9;
    b.box('cobalt', u, 0.16, z - 14.56, 5.55, 7, 0.35);
    b.box('bronze', u, 0.31, z - 14.89, 3.37, 5.63, 0.19);
    arch(b, 'faience', u, 4, z - 15.06, 2.17, 3.6, 0.68, 1.46);
    for (let j = 0; j < 13; j++) b.box('tajCopper', u, 0.52 + j * 0.395, z - 15.02, 3.15, 0.044, 0.058);
    for (let i = 0; i < 17; i++) {
      const a = (i * Math.PI) / 16;
      b.box('goldLight', u + 2.42 * Math.cos(a), 4 + 3.68 * Math.sin(a), z - 15.19, 0.1, 0.11, 0.08);
    }
    for (let i = -6; i <= 6; i++) b.box('goldLight', u + i * 0.24, 0.48, z - 15, 0.043, 5.1, 0.048);
  }
  for (const side of [-1, 1]) {
    const u = x + side * 17;
    for (let i = 0; i < 12; i++) {
      const p = (a) => [u + 1.04 * Math.sin(a), z - 14 + 1.04 * Math.cos(a)];
      b.wall('faience', p((i * Math.PI) / 6), p(((i + 1) * Math.PI) / 6), 9, 15, 0.5, 8);
    }
    b.box('cobalt', u, 21, z - 14, 3.54, 1.24, 3.54);
    b.box('goldLight', u, 21.98, z - 14, 3.59, 0.18, 3.59);
    dome(b, u, z - 14, 23, 1.43);
  }
  plaque(
    root,
    x,
    9.12,
    z - 15.52,
    12,
    2.3,
    'آستان امامزاده صالح',
    'IMAMZADEH SALEH',
    '#173d65',
    '#ffe999',
    Math.PI,
  );
}
function plaza(root, b, lanes) {
  const [x, z] = square;
  const p = (a, r) => [x + 35 * r * Math.cos(a), z + 19 * r * Math.sin(a)];
  for (let i = 0; i < 112; i++) {
    const a = (i * Math.PI) / 56,
      d = a + Math.PI / 56,
      u = p(a, 1),
      v = p(d, 1);
    b.wall(i % 2 ? 'curb' : 'curbo', u, v, 0, 0.32);
    const xyz = ([a, c]) => [a, 0.31, c];
    b.quad('grass', xyz(square), xyz(u), xyz(v), xyz(square), 3, 5);
    b.quad('sidewalk', xyz(u), xyz(p(a, 0.88)), xyz(p(d, 0.88)), xyz(v));
    if (i % 5 === 0) b.tree(...p(a, 0.81), 1.46, 'hedge', 0.31);
    if (i % 23 === 0) b.tree(...p(a, 0.68), 9.4, 'plane', 0.31);
    if (i % 2 === 0) {
      const [u, v] = p(a, 0.945);
      b.box('rail', u, 0.26, v, 0.064, 0.75, 0.064);
      b.wall('rail', p(a, 0.945), p(d + Math.PI / 56, 0.945), 0.9, 0.05);
    }
  }
  b.box('slab', x, 0.26, z, 8.5, 0.49, 3.65);
  b.box('tajbrick', x, 0.72, z, 5.5, 5.74, 2);
  b.box('tajslab', x, 6.45, z, 7.12, 0.33, 2.6);
  for (const s of [-1, 1])
    b.wall('relief', [x - s * 2.69, z + s * 1.03], [x + s * 2.69, z + s * 1.03], 0.94, 5.36);
  for (const [u, v, fa, en] of [
    [2575, -11834, 'خیابان ولیعصر', 'Valiasr  ←'],
    [2655, -11837, 'بازار تجریش', 'Bazaar  →'],
    [2659, -11868, 'دربند', 'Darband  ↑'],
  ]) {
    b.box('metal', u, 0, v, 0.12, 3, 0.12);
    plaque(root, u, 3.21, v, 4.4, 1.19, fa, en, '#135582');
  }
  for (const e of segments(river)) {
    const { pt, l } = e;
    b.road(pt(0, 0), pt(l, 0), 6, 0.077, 'water');
    for (const s of [-1, 1]) {
      const a = pt(0, s * 3.28),
        t = pt(l, s * 3.28);
      b.wall('granite', a, t, 0, 0.46, l * 0.41, 1);
      b.wall('rail', a, t, 1.2, 0.08);
      for (let j = 0; j < l; j += 1.38) {
        const [x, z] = pt(j, s * 3.28);
        b.box('rail', x, 0.28, z, 0.07, 0.97, 0.07);
      }
      if (l > 15) b.tree(...pt(l / 2, s * 5.6), 10);
    }
  }
  lanes.push(
    [2554, -11831, 2627, -11831, 0.18],
    [2596, -11831, 2551, -11832, 0.18],
    [2636, -11709, 2692, -11698, 0.21],
    [2684, -11695, 2719, -11695, 0.21],
  );
  b.floor('sidewalk', 2595, -11829, 96, 11, 0.16, 3);
  for (let i = 0; i < 8; i++) {
    const x = 2567 + i * 8;
    b.box('metal', x, 0, -11826, 0.15, 3.47, 0.15);
    b.box('rail', x, 3.37, -11827, 8.1, 0.21, 4.8);
    b.box('green', x, 0.5, -11826, 5, 0.15, 0.6);
  }
  for (let i = 0; i < 11; i++) b.floor('wear', 2652 + i * 0.95, -11839, 0.41, 7, 0.084);
}
function frontages(root, b, lanes) {
  let n = 0;
  for (const { pt, l } of segments(avenue)) {
    const count = Math.ceil(l / 7);
    for (const s of [-1, 1]) {
      const a = pt(0, s * 13),
        t = pt(l, s * 13);
      b.road(a, t, 7, 0.145, 'sidewalk');
      lanes.push([...a, ...t, 0.16]);
      for (let j = 0; j < count; j++, n++) {
        const d = (l * j) / count,
          e = (l * (j + 1)) / count,
          w = e - d;
        const p = (u, r, y) => {
          const [x, z] = pt(u, r * s);
          return [x, y, z];
        };
        const [x, z] = pt((d + e) / 2, 17 * s);
        if ((s === 1 && x < 2696) || (s === 1 && x > 2944)) continue;
        const h = 8 + (Math.floor(n / 3) % 4) * 3.2;
        b.wall('wall' + (Math.floor(n / 3) % 4), pt(d, s * 18), pt(e, s * 18), 3.7, h, w / 11, h / 13);
        photo(
          b,
          n % 8,
          p(d, 17.27, 0.15),
          p(e, 17.27, 0.15),
          p(e, 17.27, 2.86),
          p(d, 17.27, 2.86),
          s > 0,
        );
        for (let i = 0; i < 5; i++) {
          const [a, v] = pt(d + (i * w) / 5, s * 17.12);
          b.box('iron', a, 0.15, v, 0.069, 2.77, 0.069);
        }
        for (const y of [2.41, 4.2, 7.36])
          beam(b, 'tajFrame', p(d, 17.1, y), p(e, 17.1, y), 0.148, 0.14);
        for (const y of [4.24, 4.39, 4.51]) {
          beam(b, 'iron', p(d, 16.9, y), p((d + e) / 2, 16.95, y - 0.2), 0.033, 0.033);
          beam(b, 'iron', p((d + e) / 2, 16.95, y - 0.2), p(e, 16.9, y), 0.033, 0.033);
        }
        if (n % 2) {
          const [a, v] = pt(e - 0.86, s * 17.61);
          b.box('ivory', a, 4.68, v, 1.32, 0.85, 0.77);
          for (let j = 0; j < 9; j++)
            beam(
              b,
              'metal',
              p(e - 1.31, 17.02, 4.78 + j * 0.072),
              p(e - 0.44, 17.02, 4.78 + j * 0.072),
              0.049,
              0.03,
            );
        }
        const front = s > 0 ? [e, d] : [d, e];
        b.wall('seller' + (n % 9), pt(front[0], s * 17), pt(front[1], s * 17), 2.88, 1.19);
        b.quad(awnings[n % 6], p(d, 17, 2.85), p(e, 17, 2.85), p(e, 15.4, 2.48), p(d, 15.4, 2.48));
        b.quad('roof', p(d, 18, h + 3.7), p(e, 18, h + 3.7), p(e, 25, h + 3.7), p(d, 25, h + 3.7));
        if (j === 0) b.wall('stucco', pt(0, s * 18), pt(0, s * 25), 0, h + 3.7);
        if (n % 2) b.tree(...pt(d, s * 10.4), 7 + (n % 7));
        if (n % 5 === 0) {
          const [a, v] = pt(e, s * 10);
          b.box('metal', a, 0, v, 0.12, 7, 0.12);
          b.box('light', a, 7, v, 0.71, 0.22, 0.53);
          b.floor('lampPool', a, v, 14, 14, 0.2);
        }
      }
    }
  }
  for (const [x, z, w, d, h, fa, en] of [
    [2412, -11979, 42, 35, 38, 'ارگ تجریش', 'ARG'],
    [2725, -11760, 29, 21, 22, 'مرکز خرید قائم', 'GHAEM'],
  ]) {
    b.box('glass', x, 0, z, 2 * w, h, 2 * d);
    for (let y = 4; y < h; y += 4.5) b.box('ivory', x, y, z, 2 * w + 0.8, 1, 2 * d + 0.8);
    for (let u = -w; u <= w; u += 3.8) b.box('steel', x + u, 0, z + d, 0.19, h, 0.61);
    plaque(root, x, 6.5, z + d + 0.61, 12, 3, fa, en, '#40352f', '#fceabe');
    for (let i = -w + 3; i < w; i += 7) b.tree(x + i, z, 4, 'cypress', h);
  }
}
function taxis(group, pool) {
  const n = 32,
    geo = model('405', true, true);
  geo.setAttribute(
    'plate',
    new T.InstancedBufferAttribute(
      Float32Array.from({ length: n }, (_, i) => i % 16),
      1,
    ),
  );
  const carsMesh = new T.InstancedMesh(geo, pool.material, n);
  const localCars = ['pride', '206', 'samand', 'zamyad'].map((id) => {
    const body = model(id, false, false);
    body.setAttribute(
      'plate',
      new T.InstancedBufferAttribute(
        Float32Array.from({ length: n }, (_, i) => i % 16),
        1,
      ),
    );
    const m = new T.InstancedMesh(body, pool.material, n);
    for (let i = 0; i < n; i++)
      m.setColorAt(
        i,
        new T.Color(
          id === 'zamyad' ? 0x0c5ba5 : [0xf8f8fa, 0xb7bdc3, 0x762824, 0x313336][(i + id.length) % 4],
        ),
      );
    m.frustumCulled = false;
    group.add(m);
    return m;
  });
  const dark = new T.InstancedMesh(shadowGeometry(cars['405']), pool.shadow, n);
  group.add(carsMesh, dark);
  dark.frustumCulled = carsMesh.frustumCulled = false;
  for (let i = 0; i < n; i++) carsMesh.setColorAt(i, new T.Color([0xffc326, 0xffd842, 0xe8a420][i % 3]));
  const curve = new T.CatmullRomCurve3(avenue.map(([x, z]) => new T.Vector3(x, 0, z))),
    pose = new T.Object3D();
  return (t, east, south) => {
    const fleet = [carsMesh, ...localCars];
    for (const m of [...fleet, dark]) m.count = 0;
    for (let i = 0; i < n; i++) {
      let x, z, dx, dz;
      if (i < 7) {
        x = 2564 + i * 8;
        z = -11835;
        dx = 1;
        dz = 0;
      } else if (i < 18) {
        const a = (i * Math.PI * 2) / 11 - t * 0.000175;
        x = 2607 + 44 * Math.cos(a);
        z = -11871 + 27 * Math.sin(a);
        dx = 44 * Math.sin(a);
        dz = -27 * Math.cos(a);
      } else {
        const s = i % 2 ? 1 : -1,
          u = (i / 14 + t * 0.000021) % 1,
          p = s > 0 ? u : 1 - u;
        const pos = curve.getPointAt(p),
          dir = curve.getTangentAt(p);
        dx = s * dir.x;
        dz = s * dir.z;
        x = pos.x - 3.85 * dz;
        z = pos.z + 3.85 * dx;
      }
      if (Math.hypot(x - east, z - south) > 145) continue;
      pose.position.set(x, height(x, z) + 0.062, z);
      const yaw = Math.atan2(-dx, -dz);
      const s = Math.sin(yaw),
        c = Math.cos(yaw);
      const slope = (a, b) => Math.atan((height(x + a, z + b) - height(x - a, z - b)) * 0.5);
      pose.rotation.set(slope(-s, -c), yaw, slope(c, -s), 'YXZ');
      pose.updateMatrix();
      const vehicle = i < 7 || i % 4 === 0 ? carsMesh : localCars[(i * 3 + Math.floor(i / 5)) % 4];
      for (const m of [vehicle, dark]) m.setMatrixAt(m.count++, pose.matrix);
    }
    for (const m of [...fleet, dark]) if (m.count) m.instanceMatrix.needsUpdate = true;
  };
}
export function tajrish(game) {
  let group, people, traffic, marketView, light;
  return (x, z, t) => {
    const active = Math.abs(x - 2700) < 690 && Math.abs(z + 11780) < 530;
    if (active && !group) {
      group = new T.Group();
      const b = new Batch(),
        lanes = [];
      light = marketMaterials(game);
      signs();
      plaza(group, b, lanes);
      streetDetails(group, b, lanes);
      entrances(group, b);
      shrine(group, b);
      frontages(group, b, lanes);
      b.finish(group);
      groundGroup(group, 0, 0, [
        mats.sidewalk,
        mats.porcelain,
        mats.grass,
        mats.water,
        mats.lampPool,
        mats.tajpavers,
      ]);
      marketView = market(group, lanes, game.software);
      game.scene.add(group);
      traffic = taxis(group, game.streets.district.pool);
      pedestrians(group, [], lanes, [0, 0]).then((update) => {
        people = update;
        game.dirty = true;
      });
    }
    if (group) group.visible = active;
    if (!active) return false;
    light(game.scene.userData.sky);
    marketView(x, z);
    people?.(x, z, t);
    traffic(t, x, z);
    return true;
  };
}
