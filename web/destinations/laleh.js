import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { Park, palette } from './laleh-kit.js';
import { central, stepped, khayyam, biruni } from './laleh-water.js';
import { english, japanese, topiary } from './laleh-gardens.js';
import { market, merchandise, theatre, kanoon } from './laleh-arts.js';
import { courts, games, skating, football } from './laleh-sports.js';

const { cos, sin, PI } = Math;

// Selected points on the paired OSM footways. The paths in the street pack
// remain in place; the wider jogging surface follows their inside edge.
const loop = [
  [-720,-1544],[-696,-1552],[-678,-1554],[-645,-1551],[-612,-1540],[-584,-1518],
  [-556,-1483],[-532,-1424],[-510,-1354],[-502,-1297],[-481,-1239],[-461,-1223],
  [-418,-1206],[-441,-1199],[-496,-1199],[-537,-1199],[-581,-1212],[-630,-1232],
  [-666,-1270],[-693,-1328],[-710,-1313],[-731,-1250],[-768,-1200],[-777,-1196],
  [-788,-1197],[-787,-1249],[-787,-1303],[-798,-1360],[-819,-1440],[-796,-1489],
  [-773,-1516],[-749,-1532],[-720,-1544],
];

function track(b, pts, w) {
  for (let i = 1; i < pts.length; i++) {
    const [x, z] = pts[i - 1], [u, v] = pts[i];
    b.road([x, z], [u, v], w, 0.051 + (i % 2) * 0.002, 'track');
    const l = Math.hypot(u - x, v - z);
    if (l < 10) continue;
    b.at(x, z, Math.atan2(v - z, u - x));
    for (let j = 3; j < l - 2; j += 6) b.floor('ivory', j, 0, 1.57, 0.083, 0.075);
    b.at();
  }
}

function cycle(b, x, z, colour) {
  b.at(x, z, 0.41);
  for (const s of [-0.56, 0.56]) {
    const rim = i => [s + 0.337 * cos(i * PI / 8), 0.403 + 0.337 * sin(i * PI / 8), 0];
    for (let i = 0; i < 16; i++) {
      b.rod('ink', rim(i), rim(i + 1), 0.026, 0.026, 4);
      if (!(i % 2)) b.rod('steel', [s, 0.403, 0], rim(i), 0.007, 0.007, 3);
    }
  }
  const fork = [0.34, 0.96, 0], seat = [-0.23, 0.86, 0], gear = [-0.055, 0.357, 0];
  for (const [a, c] of [[seat, gear], [gear, fork], [seat, fork], [[0.56, 0.4, 0], fork],
    [seat, [-0.56, 0.4, 0]], [gear, [-0.56, 0.4, 0]]]) b.rod(colour, a, c, 0.035, 0.035, 4);
  b.rod('steel', fork, [0.31, 1.13, 0], 0.03);
  b.box('iron', 0.31, 1.13, 0, 0.058, 0.055, 0.59);
  b.box('umber', -0.23, 0.87, 0, 0.26, 0.086, 0.18);
}

function routes(b) {
  track(b, loop, 2.71);
  track(b, [[-705,-1405],[-686,-1376],[-666,-1360],[-639,-1349],[-616,-1344],
    [-570,-1342],[-546,-1350],[-510,-1354]], 3.04);
  b.at(-684, -1381, -0.62);
  b.sign('walk', 0, 0, 4.12);
  b.lamp(3, -1.3);
  b.seat(5, -0.4);
  b.floor('pavers', 0, 0, 14, 5, 0.07, 3.6);
  for (let i = 0; i < 4; i++) {
    const x = -3.08 - i * 0.89;
    b.box('steel', x, 0.08, 0, 0.079, 0.81, 0.076);
    b.box('steel', x, 0.08, 0.88, 0.079, 0.81, 0.076);
    b.box('steel', x, 0.83, 0.44, 0.079, 0.079, 0.89);
  }
  cycle(b, -686.3, -1378.66, 'coral');
  cycle(b, -687.6, -1377.72, 'jade');
  b.at();
  for (const [x, z, rot] of [[-797,-1394,1.31], [-772,-1238,1.4], [-753,-1520,-0.36],
    [-651,-1540,0.22], [-565,-1468,1.09], [-548,-1376,1.1], [-672,-1299,1.13],
    [-484,-1215,0.07], [-563,-1196,-0.12], [-698,-1236,1.4], [-577,-1338,-0.2],
    [-764,-1302,1.63], [-756,-1153,0.1], [-516,-1157,0.91], [-497,-1054,-0.48]]) {
    b.at(x, z, rot);
    b.lamp(-1.68, 0);
    b.seat(0.52, 0);
    b.tree(1.6, -1.95, 8.3, 'cedar');
    b.flowers(-2, -1.68, 3.5, 1.3, 0);
  }
}

// Woodland pockets between the path corridors; use the game's instanced
// branch/leaf renderer, with deterministic offsets and species variation.
function woodland(b) {
  for (const [x, z, w, d, angle = 0] of [
    [-781,-1437,43,69,-0.06], [-756,-1421,19,56], [-763,-1469,31,20],
    [-767,-1389,31,24], [-754,-1335,37,18,0.29], [-772,-1299,14,55,-0.16],
    [-752,-1259,18,51,0.35], [-811,-1305,17,75,-0.2], [-671,-1230,31,17],
    [-679,-1265,12,35,-0.31], [-635,-1290,25,48,-0.54], [-604,-1302,17,32],
    [-623,-1382,50,21,0.24], [-598,-1412,10,37,-0.52], [-571,-1441,15,51,-0.45],
    [-561,-1384,12,49,-0.47], [-526,-1247,11,45,-0.18], [-552,-1220,23,11,0.51],
    [-459,-1171,37,17], [-495,-1122,30,44,0.35], [-519,-1078,12,37,0.54],
    [-483,-1023,26,27,-0.3], [-457,-998,12,34,-0.43], [-526,-975,47,19,0.11],
    [-547,-996,38,12,0.41], [-580,-1149,72,11,-0.12], [-575,-1060,12,25],
    [-625,-1084,11,24,0.12], [-619,-1189,26,13,0.38], [-700,-1195,19,10],
    [-760,-1125,32,28,0.21], [-822,-1104,23,39,0.03], [-866,-1090,19,48,-0.22],
    [-858,-1002,21,18,-0.13], [-696,-1067,22,22,0.35], [-649,-1068,14,38,-0.41],
    [-678,-1021,71,12,0.13], [-750,-958,27,9,-0.31], [-704,-952,22,9,-0.34],
  ]) {
    b.at(x, z, angle);
    for (let i = 5; i < w; i += 9) for (let j = 5; j < d; j += 9.6) {
      const a = i * 3.39 + j * 2.62 + x;
      b.tree(i - w / 2 + sin(a) * 2.74, j - d / 2 + cos(a) * 2.3,
        9.61 + 2.63 * cos(a), sin(a) < -0.46 ? 'cedar' : 'plane');
    }
  }
}

function promenade(b) {
  b.at(-750, -929, -0.15);
  b.floor('pavers', 0, 0, 58, 6, 0.068, 3.4);
  for (const s of [-1, 1]) {
    b.floor('porcelain', 0, 2.66 * s, 58, 0.26, 0.09, 2.8);
    for (let i = -3; i <= 3; i++) {
      const x = i * 8;
      b.tree(x, 6.8 * s, 9.4 + sin(x), 'plane');
      b.lamp(x, 2.87 * s);
      b.flowers(x, s * 4.69, 6.32, 1.86, (i + 3) % 4);
      if (i % 2) b.seat(x + 2.17, 2.88 * s, s > 0 ? PI : 0);
    }
  }
  for (const x of [-10.2, -5.1, 0, 5.1, 10.2]) {
    for (const s of [-1, 1]) {
      b.box('wood', x, 0, s * 2.29, 0.18, 3.44, 0.18);
      b.box('stone', x, 0, s * 2.29, 0.31, 0.76, 0.31);
      b.tree(x, s * 2.29, 1.35, 'hedge');
      b.rod('wood', [x, 2.51, s * 2.29], [x, 3.34, s * 1.29], 0.09);
    }
  }
  for (const s of [-1, 1]) {
    b.box('wood', 0, 3.33, s * 2.29, 21.6, 0.17, 0.18);
    b.box('glow', 0, 3.28, s * 2.29, 21.2, 0.059, 0.06);
  }
  for (let i = -14; i <= 14; i++) {
    const pt = z => [i * 0.77, 3.58, z];
    beam(b, 'earth', pt(-2.87), pt(2.87), 0.143, 0.16);
  }
  b.sign('park', 10.9, 0, 4.4, -PI / 2, 3.15, false);
}

// One static batch per material per sector. Keep fine market goods local;
// no persistent ticker for the big, unanimated northern sports grounds.
const sectors = [
  [-659, -1255, 404, routes, woodland],
  [-710, -1102, 220, central, stepped],
  [-777, -949, 149, biruni, promenade],
  [-510, -1100, 229, english, japanese],
  [-545, -1281, 155, khayyam, kanoon],
  [-874, -1427, 151, market],
  [-874, -1427, 54, merchandise],
  [-690, -1442, 191, games, courts, theatre],
  [-691, -1552, 185, topiary, football, skating],
];

export function build(game) {
  const active = [];
  let materials;
  return (x, z, time) => {
    let animated = false;
    for (let i = 0; i < sectors.length; i++) {
      const [u, v, r] = sectors[i];
      const d = Math.hypot(x - u, z - v);
      let group = active[i];
      if (d > r + (game.software ? 0 : 35)) {
        if (group) group.visible = false;
        continue;
      }
      if (!group) {
        const batch = new Park();
        for (const draw of sectors[i].slice(3)) {
          batch.at();
          draw(batch);
        }
        group = active[i] = new T.Group();
        group.name = 'Laleh · ' + sectors[i][3].name;
        batch.finish(group, materials ??= palette());
        game.scene.add(group);
      }
      group.visible = true;
      if (group.userData.jets) {
        for (const [j, m] of group.userData.jets.entries())
          m.scale.y = 0.89 + 0.119 * sin(time * 0.0022 + i + j * 2.7);
        animated = true;
      }
      if (group.userData.water) animated = true;
    }
    if (animated) {
      const night = game.scene.userData.sky === 'night';
      materials.jet.color.setHex(night ? 0x78edff : 0xcdfaff);
      materials.water.emissiveIntensity = night ? 1.12 : 0.27;
      materials.water.envMapIntensity = night ? 0.28 : 0.93;
      materials.water.map.offset.set(0.019 * sin(time * 0.001), time * 0.000011);
    }
    return animated;
  };
}
