import * as T from './vendor/three.module.min.js';
import { Batch, mats, inside, polygon } from './scenery.js';
import { groundGroup, height } from './terrain.js';
import { hillsideTulips } from './tulips.js';
import { world } from './sites.js';
import { beam, plaque } from './architecture.js';
import { pedestrians } from './pedestrians.js';
import { survey } from './campus-survey.js';
import { nearbyCampus, portals } from './campus-plan.js';
import { universityMaterials, campusGate, flag } from './campus-gates.js';
import { collegeBlocks } from './campus-blocks.js';

const sides = [-1, 1];
const markers = {
  ut: [
    [-373, -189, 'کتابخانه مرکزی', 'Central Library ↑'],
    [-318, -335, 'دانشکده ادبیات', 'Literature & Humanities'],
    [-479, -439, 'مسجد دانشگاه', 'University Mosque'],
    [-319, -226, 'هنرهای زیبا', 'Fine Arts →'],
  ],
  aut: [
    [1071, -534, 'دانشگاه صنعتی امیرکبیر', 'Tehran Polytechnic'],
    [1047, -506, 'مهندسی معدن و متالورژی', 'Mining & Metallurgy'],
    [922, -490, 'مهندسی پلیمر و رنگ', 'Polymer & Color'],
    [729, -491, 'دانشکده ریاضی', 'Mathematics'],
    [704, -476, 'ساختمان ابوریحان', 'Aboreyhan Building'],
  ],
  sharif: [
    [-4321, -403, 'ساختمان ابن سینا', 'Ibn Sina Building'],
    [-4307, -138, 'دانشکده مهندسی برق', 'Electrical Engineering'],
    [-4403, -267, 'دانشکده مهندسی کامپیوتر', 'Computer Engineering'],
    [-4278, -86, 'دانشگاه صنعتی شریف', 'Sharif University of Technology'],
  ],
  iust: [[9293, -4693, 'دانشگاه علم و صنعت ایران', 'Iran University of Science & Technology']],
  alzahra: [[-646, -7617, 'دانشگاه الزهرا', 'Alzahra University']],
  tmu: [[-1469, -2590, 'دانشگاه تربیت مدرس', 'Tarbiat Modares University']],
};
function gardens(root, b, id, lanes) {
  const { paths, outline, buildings, gardens } = survey[id],
    s = portals[id];
  polygon(b, 'grass', outline, 0.052, 6.43);
  for (const p of gardens) polygon(b, 'grass', p, 0.114, 4.87);
  const inBlock = (x, z) => buildings.some(([, , p]) => inside(x, z, p));
  const path = (a, t, w, kind, y) => {
    const dx = t[0] - a[0],
      dz = t[1] - a[1],
      l = Math.hypot(dx, dz);
    if (l < 0.05) return;
    const pt = (d, r) => [a[0] + (dx * d - dz * r) / l, a[1] + (dz * d + dx * r) / l];
    b.road(a, t, w, y, kind);
    if (l < 10) return;
    lanes.push([...pt(1, 0.64), ...pt(l - 1, 0.64), y + 0.015]);
    for (const side of sides) {
      const kerb = (d, h) => {
        const [x, z] = pt(d, (side * w) / 2);
        return [x, h, z];
      };
      for (let j = 2; j < l - 2; j += 2.6) {
        const [u, , v] = kerb(j, 0);
        if (Math.hypot(u - s.x, v - s.z) < 20) continue;
        const end = Math.min(j + 2.6, l - 1);
        beam(b, Math.round((j - 2) / 2.6) % 2 ? 'curb' : 'curbo', kerb(j, y), kerb(end, y), 0.16, 0.159);
      }
      for (let d = 5; d < l - 4; d += 8.05) {
        const [x, z] = pt(d, side * (w / 2 + 1.79));
        if (Math.hypot(x - s.x, z - s.z) < 22 || inBlock(x, z) || !inside(x, z, outline)) continue;
        if (id === 'ut' && Math.hypot(x + 412, z + 331) < 21) continue;
        if (id === 'sharif' && x > -4340 && x < -4318 && z < -361 && z > -414) continue;
        if (id === 'aut' && x > 686 && x < 795 && z > -515 && z < -455) continue;
        const tick = Math.floor(d / 8);
        b.tree(x, z, 7.88 + 1.92 * Math.cos(x), tick % 4 ? 'plane' : 'cedar', 0.11);
        if (tick % 3 === 0) {
          const [u, v] = pt(d + 2.46, side * (w / 2 + 0.63));
          b.box('steel', u, 0.07, v, 0.093, 4.72, 0.093);
          b.box('light', u, 4.72, v, 0.58, 0.23, 0.58);
          b.box('rail', u, 4.95, v, 0.74, 0.071, 0.74);
          b.floor('lampPool', u, v, 10, 10, 0.218);
        } else if (tick % 3 === 1) {
          const seat = (d1, r, y) => {
            const [a, t] = pt(d + d1, side * (w / 2 + r));
            return [a, y, t];
          };
          for (let j = 0; j < 4; j++)
            beam(
              b,
              'umber',
              seat(1, 0.41 + 0.14 * j, 0.56),
              seat(2.93, 0.41 + 0.14 * j, 0.56),
              0.124,
              0.069,
            );
          for (const d1 of [1.18, 2.77]) b.box('iron', ...seat(d1, 0.62, 0.139), 0.114, 0.43, 0.37);
          beam(b, 'umber', seat(1, 0.86, 0.82), seat(2.93, 0.86, 0.82), 0.076, 0.37);
        }
      }
    }
  };
  for (const [way, service, line] of paths) {
    const major = [589267207, 202044897, 385256423, 385256424, 112467322, 314038586].includes(way);
    for (let i = 1; i < line.length; i++)
      path(
        line[i - 1],
        line[i],
        major ? 8.21 : service ? 5.27 : 3.64,
        major ? 'walk' : service ? 'roadway' : 'pavers',
        major ? 0.185 : service ? 0.125 : 0.16,
      );
  }
  for (const k of ['atu', 'kntu'])
    if (id === k) path(world(s, 0, 9), world(s, 0, -34), 5.24, 'pavers', 0.18);
  const point = (u, v) => world(s, u, v);
  const span = id === 'ut' ? 40 : id === 'aut' ? 32 : 27;
  b.road(point(0, 8.85), point(0, -8), span, 0.212, 'walk');
  for (const side of sides) {
    for (let i = 0; i < 6; i++) {
      const u = side * (span / 2 + 1.7 + i * 2.52);
      const [x, z] = point(u, -2.16);
      if (inBlock(x, z) || (id === 'iust' && i === 0)) continue;
      b.tree(x, z, i % 2 ? 7.23 : 10.1, i % 3 ? 'plane' : 'cedar', 0.13);
      b.tree(...point(u, 0.14), 1.82, 'hedge', 0.19);
    }
    const [x, z] = point(side * 9.34, 2.17);
    b.floor('shadow', x, z, 11, 8, 0.219);
    b.floor('lampPool', x, z, 14, 13, 0.223);
    for (let j = 0; j < 3; j++) {
      const u = side * (span * 0.34 + j * 1.73);
      const [x, z] = point(u, 7.34);
      b.box('metal', x, 0.138, z, 0.134, 0.88, 0.134);
      b.box('steel', x, 0.83, z, 0.138, 0.074, 0.138);
    }
  }
  const walk = id === 'ut' ? 5.85 : id === 'sharif' ? 2.66 : id === 'alzahra' ? 4.83 : 1.75;
  for (const side of sides)
    lanes.push([...point(walk * side, 7.78), ...point(walk * side, -11.2), 0.221]);
  for (const [x, z, fa, en] of markers[id] || []) {
    const yaw = id === 'aut' ? 1.414 : id === 'ut' ? 0.334 : 0;
    const c = Math.cos(yaw),
      s = Math.sin(yaw);
    for (const a of [-1.4, 1.4]) b.box('metal', x + c * a, 0.09, z - s * a, 0.085, 2.07, 0.086);
    beam(b, 'metal', [x - 2 * c, 1.54, z + 2 * s], [x + 2 * c, 1.54, z - 2 * s], 0.132, 1.09);
    plaque(
      root,
      x + s * 0.094,
      1.54,
      z + c * 0.094,
      3.98,
      1.04,
      fa,
      en,
      id === 'sharif' ? '#174b86' : '#124b45',
      '#fff7db',
      yaw,
    );
  }
  if (id === 'ut') {
    b.road(point(0, 7.92), point(0, 23), 36, 0.208, 'walk');
    // Narrow joints and drainage channels crossing the sloped apron.
    for (const v of [4.1, 14.7]) {
      const end = (u, y) => {
        const [x, z] = point(u, v);
        return [x, y, z];
      };
      beam(b, 'metal', end(-16, 0.214), end(16, 0.214), 0.102, 0.018);
      for (let k = -16; k < 16; k += 0.37)
        beam(b, 'steel', end(k, 0.228), end(k + 0.21, 0.228), 0.068, 0.011);
    }
    for (const u of [-12.42, 12.42]) {
      const [x, z] = point(u, 12.91);
      b.floor('shadow', x, z, 2.4, 2.4, 0.225);
      b.box('curb', x, 0.207, z, 0.49, 0.59, 0.49);
      b.box('metal', x, 0.799, z, 0.5, 0.056, 0.5);
    }
    b.road([-285, -322], [-296, -353], 10, 0.189, 'walk');
    lanes.push([-283, -318, -294, -347, 0.195], [-294, -346, -285, -319, 0.195]);
    for (let i = 0; i < 5; i++)
      for (const side of sides) {
        const x = -285 - i * 1.52 + side * 11.37,
          z = -325 - i * 4.22 - side * 3.93;
        b.tree(x, z, 1.31, 'hedge', 0.155);
        if (i % 2 === 0) b.tree(x, z, 6.32, 'plane', 0.136);
      }
    b.road([-348, -154], [-412, -333], 14.45, 0.19, 'pavers');
    b.road([-400, -299], [-411.9, -332.65], 8.51, 0.205, 'walk');
    const bulbs = [];
    for (const side of sides) {
      for (let i = 0; i < 10; i++) {
        const [x, z] = point(side * 11, -10.9 - i * 3.59);
        b.tree(x, z, 1.04, 'hedge', 0.14);
        if (i % 2 === 0) b.tree(...point(side * 14, -11 - i * 3.59), 10.32, 'plane', 0.129);
      }
      for (let i = 0; i < 18; i++)
        b.tree(-405.91 + side * 9.5 - i * 0.45, -316 - i * 1.11, 1.13, 'hedge', 0.12);
      const bed = (u, v, h) => {
        const [x, z] = world({ x: -411.88, z: -332.645, angle: 0.343 }, u * side, v);
        return [x, h, z];
      };
      for (let i = 0; i < 8; i++) {
        const start = 5.28 + i * 1.67;
        beam(b, 'earth', bed(5.36, start, 0.194), bed(5.36, start + 1.67, 0.194), 1.35, 0.124);
        for (const u of [4.62, 6.11])
          beam(b, 'cladding', bed(u, start, 0.24), bed(u, start + 1.67, 0.24), 0.176, 0.268);
        for (let j = 0; j < 36; j++) {
          const [x, , z] = bed(5.36 + 0.56 * Math.sin(17 * j + i), start + 0.046 * j, 0);
          bulbs.push([x, height(x, z) + 0.25, z]);
        }
      }
    }
    hillsideTulips(root, bulbs);
    lanes.push(
      [-348, -169, -406, -325, 0.201],
      [-363, -184, -394, -274, 0.207],
      [-403.2, -314.4, -409.65, -330.13, 0.221],
      [-411.8, -328.1, -404.61, -310.6, 0.223],
    );
  }
  if (id === 'sharif') {
    b.road([-4259, -376], [-4380, -374], 7, 0.19, 'pavers');
    b.road([-4330, -375], [-4330, -410], 6.42, 0.204, 'walk');
    for (const s of sides)
      for (let j = 0; j < 15; j++) {
        b.tree(-4330 + s * 5.45, -382 - j * 1.82, 1.52, 'hedge', 0.164);
        if (j % 4 === 0)
          b.tree(-4330 + s * (12.8 + (j % 3)), -382 - j * 1.82, 8.45, j % 8 ? 'plane' : 'cedar', 0.13);
      }
    lanes.push([-4331, -380, -4331, -408, 0.21], [-4330, -409, -4329, -380, 0.211]);
  }
  if (id === 'aut') {
    for (const offset of [6.9, 7.46, 8.02]) {
      const edge = (u, h) => {
        const [x, z] = point(u, offset);
        return [x, h, z];
      };
      beam(b, 'cladding', edge(-7.12, 0.154), edge(8.86, 0.154), 0.55, 0.18);
      beam(b, 'metal', edge(-7.12, 0.246), edge(8.86, 0.246), 0.041, 0.014);
    }
    b.road([702, -484], [728, -466], 9.46, 0.163, 'walk');
    b.road([714, -449], [707, -514], 6.34, 0.173, 'pavers');
    b.road([755, -480], [755, -501], 6.24, 0.185, 'pavers');
    b.road([700, -490], [743, -492], 3.72, 0.167, 'pavers');
    lanes.push(
      [710, -486, 744, -488, 0.18],
      [713, -461, 707, -510, 0.18],
      [752, -481, 751, -500, 0.196],
    );
    for (let j = 0; j < 12; j++) {
      const x = 966 + j * 10.31;
      b.tree(x, -520 - j * 0.863, 10.36, j % 3 ? 'plane' : 'cedar', 0.126);
      b.tree(x, -525 - j * 0.863, 1.97, 'hedge', 0.13);
    }
    for (let j = 0; j < 6; j++) {
      const x = 1043 + j * 9.06,
        z = -539 - j * 0.86;
      b.tree(x, z, 6 + (j % 3), 'cedar', 0.12);
      b.tree(x - 1.42, z + 1, 1.35, 'hedge', 0.127);
    }
    // Narrow formal beds and pole in front of mathematics, west of Hafez.
    b.box('steel', 746, 0.1, -478, 0.171, 13, 0.171);
    flag(b, 746, 13, -478);
    for (let j = 0; j < 21; j++) {
      b.tree(732 + j * 2.21, -478 - j * 0.179, 1.18, 'hedge', 0.124);
      if (j % 4 === 0) b.tree(732 + j * 2.21, -478 - j * 0.179, 8.17, 'plane', 0.131);
    }
    b.road([728, -484], [789, -490], 3.05, 0.184, 'pavers');
  }
}

function build(game, id) {
  universityMaterials();
  const root = new T.Group(),
    ground = new T.Group(),
    b = new Batch(),
    lanes = [];
  root.name = 'Campus · ' + id;
  root.add(ground);
  game.scene.add(root);
  gardens(ground, b, id, lanes);
  b.finish(ground);
  groundGroup(ground, 0, 0, [
    mats.grass,
    mats.walk,
    mats.pavers,
    mats.roadway,
    mats.shadow,
    mats.lampPool,
  ]);
  const blocks = collegeBlocks(root, id, survey[id].buildings);
  const gate = id === 'sharif' ? null : campusGate(root, id);
  let crowd;
  pedestrians(root, [], lanes, [0, 0]).then((update) => {
    crowd = update;
    game.dirty = true;
  });
  return {
    root,
    update(x, z, t) {
      const sky = game.scene.userData.sky;
      blocks(x, z, sky);
      gate?.(x, z, sky);
      crowd?.(x, z, t);
    },
  };
}
export function campuses(game) {
  const built = new Map();
  return (x, z, t) => {
    let active = false;
    for (const id in survey) {
      const visible = nearbyCampus(id, x, z, 344);
      if (visible && !built.has(id)) built.set(id, build(game, id));
      const district = built.get(id);
      if (!district) continue;
      district.root.visible = visible;
      if (!visible) continue;
      active = true;
      district.update(x, z, t);
    }
    return active;
  };
}
