import { picnic, fork } from './pardisan-plan.js';
import { both, iron, oak, cream, bark } from './pardisan-kit.js';
import { tau } from '../plaza.js';
import { cat } from './pardisan-fauna.js';
const { cos, sin, PI } = Math;
const red = '#b32f36', gold = '#ffb627', turquoise = '#19a6ac';

function carpet(b) {
  b.floor(red, 0, 0, 3.46, 2.56, 0.121);
  b.floor(cream, 0, 0, 3.21, 2.3, 0.127);
  b.floor('#90223c', 0, 0, 3.1, 2.2, 0.133);
  for (const s of both) for (let j = 0; j < 17; j++)
    b.floor(cream, s * 1.77, -1.2 + j * 0.15, 0.103, 0.061, 0.125);
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let n = 0; n < 3; n++) {
    const r = 0.33 - n * 0.097, x = i * 0.98, z = j * 0.68, y = 0.138 + n * 0.005;
    b.quad([cream, turquoise, '#163849'][n], [x, y, z + r], [x + 1.25 * r, y, z],
      [x, y, z - r], [x - 1.25 * r, y, z]);
  }
  // Tea tray, kettle, glasses and a striped watermelon.
  b.disc('#d7bc80', 0, 0, 0.16, 0.43, 0.34, 0.041, 16);
  b.lathe('#da7d3a', 0.06, 0, 0.2, [[0.08, 0], [0.15, 0.09], [0.119, 0.22], [0.04, 0.26]], 10);
  b.rod(iron, [0.06, 0.45, 0], [0.06, 0.52, 0], 0.031);
  b.rod('#da7d3a', [0.16, 0.31, 0], [0.31, 0.452, 0], 0.049, 0.021);
  for (const s of both) b.disc('#97491e', -0.204, s * 0.12, 0.199, 0.061, 0.061, 0.113, 7);
  b.ball('#4a812b', 0.82, 0.345, -0.42, 0.211, 0.193, 0.193);
  for (let j = -1; j <= 1; j++) {
    b.ball(cream, -1.14, 0.23 + j * 0.036, -0.53, 0.24, 0.063, 0.151, 6);
    b.disc('#f39b29', 0.57 + j * 0.16, 0.58, 0.168, 0.071, 0.071, 0.085, 6);
  }
}

function shelter(b) {
  for (const s of both) {
    for (const d of both) {
      b.box(bark, s * 2.7, -0.39, d * 2.3, 0.19, 3.14, 0.19);
      b.beam(oak, [s * 2.7, 2.1, d * 2.3], [s * 1.95, 2.65, d * 2.3], 0.12);
      b.beam(bark, [s * 3.2, 2.65, d * 2.8], [s * 0.6, 4.2, 0], 0.11);
    }
    b.box(oak, 0, 2.56, 2.3 * s, 5.94, 0.17, 0.16);
    b.box(oak, 2.7 * s, 2.56, 0, 0.15, 0.17, 5.15);
    b.quad('#226a67', [-3.24, 2.65, s * 2.82], [3.24, 2.65, s * 2.82],
      [0.6, 4.2, 0], [-0.6, 4.2, 0]);
    b.quad('#235c51', [s * 3.24, 2.65, 2.82], [s * 3.24, 2.65, -2.82],
      [s * 0.6, 4.2, -0.01], [s * 0.6, 4.2, 0.01]);
    for (let j = 1; j <= 7; j++) {
      const t = j / 8;
      b.box('#174646', 0, 2.65 + 1.55 * t, 2.82 * (1 - t) * s, 6.46 - 5.21 * t, 0.038, 0.053);
    }
    for (const d of both) b.beam(bark, [1.01 * s, -0.15, d * 1.06], [1.01 * s, 0.81, -d * 0.29], 0.11);
    b.box(oak, 0, 0.48, s * 0.95, 2.8, 0.085, 0.42);
  }
  for (let j = -2; j <= 2; j++) b.box(oak, 0, 0.81, j * 0.18, 2.8, 0.09, 0.165);
  b.disc('light', 0, 0, 2.48, 0.19, 0.19, 0.29, 8);
}

export function hillside(sector) {
  sector.add(picnic, b => {
    b.board('park', -4, 2, 4.11);
    // At a child's eye level the board reads as a little wildlife exhibit;
    // viewed from the trail the spotted pair stand out against the trees.
    b.box(bark, -4, 1.999, 2, 4.36, 0.114, 0.41);
    b.at(-4.54, 2.113, 2, 0, () => cat(b, false), 1.012);
    b.at(-2.66, 2.113, 2, 0, () => cat(b, false), 0.47);
    b.patch(-4, 2.9, 1.66, 62);
    b.patch(0.9, -0.1, 0.98, 34, '#ffb232');
    b.floor('pavers', 3, -3, 6.75, 5.9, 0.077, 3.9);
    b.floor('lampPool', 3, -3, 9.5, 9.5, 0.147);
    b.at(5.4, 0, 6.6, -0.33, () => carpet(b));
    b.at(-6, 0, 8, 0.64, () => carpet(b));
    b.seat(8, 1, 0);
    b.lantern(-7.74, 3.27);
    b.lantern(8.74, 8.52);
    // Knotted climbing net with a return balance rope and log rounds.
    for (const x of [-12, -6]) b.rod(bark, [x, 0, -7], [x, 2.47, -7], 0.135, 0.11);
    for (let j = 0; j < 5; j++) b.rod(j % 2 ? red : gold, [-12, 0.41 + 0.432 * j, -7],
      [-6, 0.41 + 0.432 * j, -7], 0.035, 0.035, 4);
    for (let i = 1; i < 12; i++) b.rod(turquoise, [-12 + i * 0.5, 0.37, -7], [-12 + i * 0.5, 2.16, -7], 0.027, 0.027, 4);
    for (const z of [-4.6, -0.21]) b.rod(bark, [-11, 0, z], [-11, 1.52, z], 0.119);
    for (const y of [0.24, 1.25]) b.rod(gold, [-11, y, -4.6], [-11, y, -0.21], 0.047);
    for (let i = 0; i < 8; i++) {
      const x = -9.3 + i * 0.62, z = -3.2 + sin(i);
      b.disc(bark, x, z, 0, 0.29, 0.29, 0.22, 8);
      b.disc('#e3bb75', x, z, 0.22, 0.273, 0.273, 0.021, 8);
    }
    b.road([-1.2, -17], [-1, 1.5], 2.65, 0.071, 'walk');
    b.road([-1, 1.5], [2, 18], 3.1, 0.072, 'walk');
    b.road([2, 18], [26, 22], 3, 0.074, 'walk');
    b.road([26, 22], [51, 56], 3, 0.073, 'walk');
    b.road([-1.2, -17], [31, -30], 2.65, 0.072, 'walk');
    b.road([31, -30], [67, -33], 2.65, 0.073, 'walk');
    for (const s of both) for (let i = 0; i < 42; i++) {
      const u = s * (13.7 + Math.abs(24 * sin(7.21 * i))), v = 37 * cos(i * 3.21);
      if (s > 0 && (v < 0 && Math.abs(v + 17 + 0.4 * u) < 3 ||
          v > 0 && Math.abs(v - 18 - 0.2 * u) < 5)) continue;
      b.tree(u, v, 4.8 + i % 7, ['plane', 'cedar', 'plane', 'cypress'][i % 4]);
    }
    for (let i = 0; i < 10; i++) {
      const x = -13 + i * 2.93;
      if (Math.abs(x + 1.15) > 2.5) b.tree(x, -12 + 2.5 * sin(i), 6.2 + i % 4, i % 2 ? 'plane' : 'cypress');
    }
  });
  sector.add([picnic[0] + 3, picnic[1] - 3, 0], shelter, true);
}

function bicycle(b, colour) {
  for (const s of both) {
    const p = (t, r) => [s * 0.55 + r * cos(t), 0.41 + r * sin(t), 0];
    for (let i = 0; i < 20; i++) {
      const a = i * tau / 20, c = a + tau / 20;
      b.quad(iron, p(a, 0.36), p(c, 0.36), p(c, 0.314), p(a, 0.314));
      b.rod('#abb9bd', p(a, 0.324), p(0, 0), 0.005, 0.005, 3);
    }
  }
  const a = [-0.55, 0.41, 0], mid = [0, 0.36, 0], seat = [-0.19, 0.87, 0], handle = [0.36, 0.87, 0];
  for (const [p, q] of [[a, mid], [a, seat], [mid, seat], [mid, handle], [seat, handle], [handle, [0.55, 0.41, 0]]])
    b.rod(colour, p, q, 0.029, 0.027, 5);
  b.box(iron, -0.19, 0.875, 0, 0.27, 0.06, 0.14);
  b.rod(iron, handle, [0.32, 1.05, 0], 0.023);
  b.rod(iron, [0.32, 1.05, 0.29], [0.32, 1.05, -0.29], 0.022);
}

export function rest(sector) {
  sector.add(fork, b => {
    b.floor('pavers', 0, 0, 14, 7.5, 0.054, 3.9);
    b.seat(5, -6.5, -PI / 2);
    b.board('path', 4.8, 1, 3.1);
    b.label('uphill', 4.8, 0.68, 1.115, 1.8);
    b.box(iron, 4.8, 0.415, 1, 2.11, 0.53, 0.18);
    b.label('downhill', 4.8, 0.68, 0.885, 1.8, true);
    b.board('ride', -4.6, 0.26, 2.94);
    for (let i = 0; i < 2; i++) b.at(-5.31 + i * 1.42, 0.014, 1.19, -0.41, () => bicycle(b, i ? red : gold), 0.88);
    for (const s of both) {
      b.lantern(s * 6.9, -2.19, true);
      b.patch(s * 5.7, 3.42, 1.01, 30, '#f48135');
    }
  });
}

// Measured centre lines of the public footpath on the east ridge and its
// two south branches. The bike lane and its dashes hug the uphill walk.
const spine = [
  [-3683,-5385],[-3679,-5353],[-3672,-5343],[-3673,-5332],[-3673,-5290],[-3677,-5199],
  [-3677,-5157],[-3677,-5138],[-3670,-5106],[-3668,-5075],[-3669,-5049],[-3679,-5023],
  [-3708,-4952],[-3718,-4902],[-3722,-4866],[-3723,-4846],[-3725,-4808],
];
const west = [[-3725,-4808],[-3742,-4771],[-3754,-4746],[-3761,-4709],[-3754,-4658],
  [-3742,-4590],[-3731,-4542],[-3728,-4522],[-3728,-4505],[-3732,-4483]];
const east = [[-3725,-4808],[-3718,-4757],[-3707,-4700],[-3682,-4625],[-3660,-4576],[-3645,-4533],[-3642,-4512],[-3641,-4488],[-3642,-4455]];

function trail(b, line, bikes) {
  let step = 0, j = 0;
  for (let i = 1; i < line.length; i++) {
    const [x, z] = line[i - 1], dx = line[i][0] - x, dz = line[i][1] - z;
    const length = Math.hypot(dx, dz);
    const at = (u, t) => [x + (t * dx + u * dz) / length, z + (t * dz - u * dx) / length];
    const width = bikes ? 6.1 : 3.74;
    b.road(line[i - 1], line[i], width, 0.062 + i % 2 * 0.004, 'walk');
    if (bikes) {
      b.road(at(-1.75, 0), at(-1.75, length), 2.6, 0.081 + i % 2 * 0.004, 'street');
      for (let a = 1; a < length - 2; a += 6)
        b.road(at(-0.67, a), at(-0.67, a + 1.35), 0.1, 0.103, 'porcelain');
    }
    for (; step < length; step += 7.5, j++) {
      const [a, v] = at(0, step);
      if (Math.hypot(a - fork[0], v - fork[1]) < 10) continue;
      const s = j % 2 ? 1 : -1;
      if (j % 4 === 1) b.lantern(...at(s * (0.86 + width / 2), step));
      if (j % 3 === 1) b.patch(...at(-s * (2.3 + width / 2), step), 1.6, 14, j % 2 ? cream : '#ee4928');
      for (const q of both) {
        if (j % 5 === 0 && s === q) continue;
        const [u, w] = at(q * (width / 2 + 3.1 + 1.91 * sin(j * 3.81 + q)), step);
        if (w > -4820 && w < -4775 && Math.abs(u + 3725) < 7) continue;
        b.tree(u, w, 4.25 + 3.82 * Math.abs(sin(j + q)), j % 4 ? 'cypress' : 'plane');
        if (j % 2 && w < -4490) b.tree(u + 8.3 * q, w - 3, 5.8 + 1.81 * sin(j * 7), 'cedar');
      }
    }
    step -= length;
  }
}

export function northTrail(sector) {
  sector.add([0, 0, 0], b => {
    trail(b, spine.slice(0, 12), true);
    b.road([-3768, -5253], [-3740, -5274], 3.32, 0.072, 'walk');
    b.road([-3740, -5274], [-3674, -5267], 3.32, 0.071, 'walk');
    b.road([-3674, -5267], [-3550, -5290], 3.32, 0.073, 'walk');
    b.road([-3550, -5290], [-3443, -5305], 3.32, 0.074, 'walk');
    b.road([-3433, -5305], [-3420, -5308], 3.32, 0.074, 'walk');
    for (let i = 0; i < 27; i++) {
      const x = -3668 + i * 8, s = i % 2 ? 1 : -1;
      b.tree(x, -5269 - i * 1.31 + s * (6 + i % 4), 5 + i % 3, i % 3 ? 'cypress' : 'plane');
      if (i % 4 === 2) b.lantern(x, -5264 - i * 1.31);
    }
  });
}
// Cross-park links stop at the two service lanes. Keep the spurs on
// opposite verges aligned, but do not paint over the OSM road ribbons.
export function valley(sector) {
  sector.add([0, 0, 0], b => {
    const links = [
      [[-4348,-4983],[-4302,-4982],[-4252,-5004],[-4229,-5077],[-4217,-5126],[-4154,-5122]],
      [[-4141,-5122],[-4092,-5102],[-4026,-5110],[-3965,-5154],[-3878,-5176]],
      [[-3860,-5176],[-3819,-5171],[-3768,-5184]],
    ];
    for (const line of links) for (let i = 1; i < line.length; i++) {
      const [x, z] = line[i - 1], dx = line[i][0] - x, dz = line[i][1] - z;
      b.road(line[i - 1], line[i], 2.74, 0.058 + 0.003 * (i % 2), 'walk');
      for (let j = 1; j < 6; j++) {
        const t = j / 6, s = j % 2 ? 1 : -1;
        const u = x + dx * t, v = z + dz * t;
        b.tree(u + 0.093 * s * dz, v - 0.093 * s * dx, 4 + j % 3, j % 2 ? 'cedar' : 'plane');
        if (j === 3) b.lantern(u - 0.065 * dz, v + 0.065 * dx);
      }
    }
    // Thin belts of trees are characteristic of the ridges; preserve
    // broad views across the dry grass between them.
    for (const [x, z, slope] of [[-4352,-5007,0.07],[-4222,-5104,-0.24],[-4027,-5109,0.01]]) {
      for (let i = -20; i < 21; i++) {
        if (Math.abs(i) < 3) continue;
        const u = x - 5 + slope * i * 8 + sin(i) * 1.11, v = z + i * 8;
        if (x === -4352 && (v > -4995 && v < -4978 || v > -4906 && v < -4880)) continue;
        if (x === -4222 && v < -5198 || x === -4027 && v < -5210) continue;
        b.tree(u, v, 4.2 + 3.4 * Math.abs(cos(i * 2.9)), i % 2 ? 'plane' : 'cypress');
      }
    }
  });
}
export function southTrail(sector) {
  sector.add([0, 0, 0], b => {
    trail(b, spine.slice(11), true);
    trail(b, west, false);
    trail(b, east, false);
  });
}
