import { beam } from '../architecture.js';
import { polygon } from '../scenery.js';
import { tau } from '../plaza.js';
import { boards, seats, tables, ticketWall } from './cinema-plan.js';
import { panel } from './cinema-print.js';

const { cos, sin, PI } = Math;
const sides = [-1, 1];

function festoon(b, x, z, width, y, sag) {
  const point = t => [x + width * (t - 0.5), y - 4 * t * (1 - t) * sag, z];
  for (let i = 0; i < 16; i++) {
    const [a, h] = point(i / 16);
    b.rod('ink', point(i / 16), point((i + 1) / 16), 0.016, 0.016, 4);
    if (i) {
      b.box('dark', a, h - 0.08, z, 0.04, 0.1, 0.04);
      b.lathe('light', a, z, h - 0.17, [[0, 0], [0.061, 0.04], [0.05, 0.1], [0, 0.12]], 6);
    }
  }
}

// The slatted timber notice boards and small pitched eaves are drawn from
// the museum's Tamadon photograph. Front is local +Z.
function posterCase(b, id) {
  for (const x of [-0.88, 0.88]) b.box('iron', x, -0.15, 0, 0.13, 3.17, 0.14);
  b.box('dark', 0, 0.34, 0, 2.4, 2.63, 0.2);
  for (let i = 0; i < 16; i++) b.box('wood', 0, 0.35 + i * 0.164, 0, 2.37, 0.154, 0.27);
  for (const s of sides) {
    beam(b, 'dark', [1.32 * s, 2.92, 0], [0, 3.3, 0], 0.79, 0.14);
    beam(b, 'brass', [1.32 * s, 2.95, 0.41], [0, 3.33, 0.41], 0.04, 0.07);
  }
  b.box('brass', 0, 0.46, 0.16, 1.59, 2.39, 0.1);
  panel(b, id, 0, 1.655, 0.222, 1.49, 2.26);
  b.box('light', 0, 2.89, 0.28, 1.45, 0.034, 0.07);
}

function reel(b, x, y, r) {
  const pt = (i, radius, z) => [x + radius * cos(i * tau / 24), y + radius * sin(i * tau / 24), z];
  for (const z of [-0.075, 0.075]) {
    for (let i = 0; i < 24; i++) {
      b.quad('silver', pt(i, r, z), pt(i + 1, r, z), pt(i + 1, r * 0.84, z), pt(i, r * 0.84, z));
      if (i % 4 === 0)
        b.quad('zinc', pt(i, r * 0.21, z), pt(i + 1, r * 0.21, z), pt(i + 0.85, r * 0.88, z),
          pt(i + 0.17, r * 0.88, z));
    }
  }
  b.rod('iron', [x, y, -0.072], [x, y, 0.072], r * 0.7, r * 0.7, 24);
  b.rod('brass', [x, y, -0.105], [x, y, 0.105], r * 0.23, r * 0.23, 12);
  b.ball('iron', x, y, 0.1, 0.056, 0.032, 0.056, 6);
}

function tripodCamera(b) {
  for (let i = 0; i < 3; i++) {
    const a = i * tau / 3;
    for (const s of sides) {
      const foot = [0.58 * cos(a) + s * 0.041 * sin(a), 0.012, 0.58 * sin(a) - s * 0.041 * cos(a)];
      const head = [0.13 * cos(a) + s * 0.05 * sin(a), 1.13, 0.13 * sin(a) - s * 0.05 * cos(a)];
      b.rod('wood', foot, head, 0.029, 0.046, 5);
      b.rod('brass', foot, foot.map((k, j) => k + 0.09 * (head[j] - k)), 0.035);
    }
  }
  b.disc('iron', 0, 0, 1.09, 0.22, 0.22, 0.112, 12);
  b.rod('iron', [0, 1.16, 0], [-0.51, 0.99, -0.29], 0.022);
  b.box('ink', 0, 1.2, 0, 0.47, 0.48, 0.56);
  b.box('iron', 0, 1.59, -0.13, 0.39, 0.31, 0.57);
  for (const x of sides) {
    b.rod('iron', [x * 0.2, 1.71, 0.12], [x * 0.2, 1.71, -0.36], 0.155, 0.134, 10);
    b.rod('zinc', [x * 0.238, 1.52, -0.05], [x * 0.28, 1.52, -0.05], 0.063);
  }
  for (const [z, r, key] of [[0.27, 0.12, 'brass'], [0.36, 0.11, 'ink'], [0.45, 0.134, 'iron']]) {
    b.rod(key, [0, 1.438, z], [0, 1.438, z + 0.1], r, r, 12);
  }
  b.ball('blue', 0, 1.438, 0.55, 0.103, 0.103, 0.034, 10);
  b.ball('light', -0.04, 1.469, 0.58, 0.018, 0.018, 0.01, 5);
}

function projector(b) {
  b.lathe('pine', 0, 0, 0, [[0.46, 0], [0.46, 0.11], [0.16, 0.2],
    [0.12, 0.78], [0.42, 0.87]], 10, 0.8);
  b.box('iron', 0, 0.86, 0, 1.11, 0.08, 0.48);
  b.box('pine', -0.22, 0.94, 0, 0.6, 0.49, 0.47);
  for (let i = 0; i < 6; i++) b.box('ink', -0.43 + 0.076 * i, 1.09, 0.24, 0.033, 0.27, 0.033);
  b.box('zinc', 0.235, 0.94, 0, 0.31, 0.7, 0.31);
  b.rod('ink', [0.36, 1.25, 0], [0.68, 1.25, 0], 0.085, 0.112);
  b.ball('blue', 0.68, 1.25, 0, 0.02, 0.1, 0.1, 8);
  for (const s of sides) {
    b.rod('iron', [0.13, 1.28, -0.13], [s * 0.47, 1.98, -0.13], 0.064, 0.045);
    b.rod('dark', [0.235, 1.02, 0.182], [s * 0.47, 1.71, 0.06], 0.014);
    reel(b, s * 0.47, 1.98, 0.427);
  }
}

function editingDesk(b) {
  b.box('ink', 0, -0.16, 0, 3.34, 0.93, 1.32);
  b.box('zinc', 0, 0.77, 0, 3.4, 0.07, 1.36);
  for (const x of sides) for (const z of [-0.32, 0.32]) {
    b.disc('iron', x, z, 0.84, 0.284, 0.284, 0.022, 16);
    b.disc('silver', x, z, 0.862, 0.236, 0.236, 0.05, 16);
    b.disc('ink', x, z, 0.912, 0.144, 0.144, 0.01, 16);
    b.disc('brass', x, z, 0.922, 0.038, 0.038, 0.04, 7);
  }
  b.box('iron', 0, 0.84, -0.36, 0.8, 0.64, 0.53);
  b.box('ink', 0, 0.91, -0.076, 0.65, 0.51, 0.08);
  panel(b, 'rail', 0, 1.16, -0.031, 0.47, 0.44);
  for (let i = 0; i < 10; i++) b.box(i % 3 ? 'light' : 'crimson', i * 0.09 - 0.41, 0.84, 0.42, 0.066, 0.036, 0.11);
  panel(b, 'desk', 0, 0.56, 0.67, 1.15, 0.29);
}

function soundDesk(b) {
  b.box('pine', 0, -0.16, 0, 3.34, 0.87, 1.32);
  b.box('wood', 0, 0.71, 0, 3.4, 0.09, 1.36);
  panel(b, 'sound', 0, 0.48, 0.68, 1.27, 0.32);
  // Ribbon microphone, script and twin-spool recorder.
  b.disc('ink', 0.71, 0, 0.8, 0.19, 0.19, 0.041, 10);
  b.rod('zinc', [0.71, 0.83, 0], [0.71, 1.38, 0], 0.024);
  b.ball('silver', 0.71, 1.48, 0, 0.148, 0.196, 0.115);
  for (let i = 0; i < 6; i++) b.box('ink', 0.71, 1.39 + 0.032 * i, 0.102, 0.174, 0.018, 0.02);
  b.box('ivory', 0.4, 0.803, 0.28, 0.32, 0.016, 0.43);
  for (let i = 0; i < 9; i++) b.box('iron', 0.4, 0.819, 0.14 + 0.031 * i, i % 2 ? 0.21 : 0.265, 0.003, 0.01);
  b.box('dark', -0.65, 0.81, -0.27, 1.08, 0.76, 0.31);
  for (const x of [-0.88, -0.4]) {
    reel(b, x, 1.32, 0.212);
    b.box('light', x, 0.89, -0.091, 0.238, 0.094, 0.058);
  }
}

export function cameraGallery({ at, ground }) {
  ground.floor('pavers', -21, -8.7, 16.4, 14.8, 0.086, 2.9);
  ground.floor('porcelain', -21, -8.7, 13.3, 11.6, 0.105, 2.56);
  ground.floor('shadow', -21, -9, 17, 14, 0.149);
  ground.floor('lampPool', -21, -10, 15, 9.5, 0.164);
  const plinth = at(-21, -8.8, 0, b => {
    for (const x of [-6, 6]) for (const z of [-5.2, 5.2]) {
      b.box('dark', x, -0.6, z, 0.2, 4.65, 0.2);
      b.box('brass', x, 3.34, z, 0.32, 0.25, 0.32);
      for (const s of sides)
        b.rod('wood', [x, 2.97, z], [x * (s < 0 ? 0.84 : 1), 3.86, z * (s > 0 ? 0.84 : 1)], 0.068);
    }
    for (const z of [-5.2, 5.2]) b.box('dark', 0, 3.79, z, 12.63, 0.26, 0.3);
    for (let i = -10; i <= 10; i++) b.box('wood', i * 0.596, 4.02, 0, 0.19, 0.18, 11.5);
    b.floor('stucco', 0, -2.94, 12.65, 5.56, 4.21);
    b.box('pine', 0, -0.4, -3.87, 12, 4.3, 1.2);
    b.box('brass', 0, 0.82, -3.257, 12, 0.075, 0.041);
    panel(b, 'cameras', 0.14, 3.15, -3.25, 4.24, 1.05);
    for (const s of sides) for (let i = 0; i < 2; i++) {
      const x = s * (3.17 + i * 1.56);
      b.box('brass', x, 1.02, -3.19, 1.38, 2.15, 0.15);
      panel(b, (s < 0 ? ['tree', 'bird'] : ['rail', 'moon'])[i], x, 2.11, -3.1, 1.29, 2.01);
    }
    for (const x of [-3.35, 0, 3.35]) b.box('light', x, 3.86, -2, 1.8, 0.061, 0.22);
    b.box('dark', 0.4, -0.36, -2.07, 6.54, 0.6, 1.76);
    b.box('sand', 0.4, 0.24, -2.07, 6.57, 0.06, 1.77);
    panel(b, 'camera', -1.01, 0.142, -1.18, 1.34, 0.29);
    panel(b, 'reels', 1.82, 0.142, -1.18, 1.34, 0.29);
  });
  at(-22, -10.87, 0.42, tripodCamera, plinth + 0.3);
  at(-19.17, -10.87, -0.15, projector, plinth + 0.3);
  at(-26.1, -7.5, PI / 2, editingDesk);
  at(-15.9, -7.5, -PI / 2, soundDesk);
  ground.floor('pavers', -21.4, 12.7, 18.5, 9.9, 0.09, 3.1);
  boards.forEach(([x, z], i) => {
    at(x, z, PI, b => posterCase(b, ['bird', 'moon', 'tree'][i]));
    ground.floor('lampPool', x, z - 1, 5.25, 5.25, 0.17);
  });
}

function parasol(b) {
  b.disc('iron', 0, 0, -0.13, 0.32, 0.32, 0.22, 10);
  b.rod('dark', [0, 0.07, 0], [0, 2.86, 0], 0.057, 0.041);
  b.disc('wood', 0, 0, 0.666, 0.57, 0.57, 0.075, 12);
  b.ring('brass', 0, 0, 0.747, 0.556, 0.556, 0.03, 12);
  b.ball('brass', 0, 2.94, 0, 0.084);
  for (let i = 0; i < 12; i++) {
    const p = (t, r, y) => [cos(t * tau / 12) * r, y, sin(t * tau / 12) * r];
    const key = i % 2 ? 'ivory' : 'orangeRed';
    const a = p(i, 1.91, 2.31), d = p(i + 1, 1.91, 2.31);
    b.quad(key, p(i, 0.038, 2.91), a, d, p(i + 1, 0.038, 2.91));
    b.quad(key, a, p(i, 1.91, 2.155), p(i + 1, 1.91, 2.155), d);
    if (i % 2) b.rod('brass', [0, 2.12, 0], p(i, 1.29, 2.49), 0.018, 0.014, 4);
  }
  for (const s of sides) {
    cup(b, 0.16 * s, 0.741, 0.298 * s);
    const z = s * 0.924;
    for (const x of [-0.213, 0.213]) {
      b.rod('iron', [x, -0.13, z - 0.23 * s], [x, 1, z + 0.31 * s], 0.026);
      b.rod('iron', [x, -0.13, z + 0.23 * s], [x, 0.42, z - 0.23 * s], 0.026);
    }
    b.box('wood', 0, 0.398, z, 0.52, 0.062, 0.5);
    for (let i = 0; i < 3; i++) b.box('pine', 0, 0.667 + 0.115 * i, z + s * (0.17 + 0.058 * i), 0.52, 0.1, 0.056);
  }
}
function cup(b, x, y, z) {
  b.disc('ivory', x, z, y, 0.104, 0.104, 0.016, 8);
  b.lathe('ivory', x, z, y, [[0.039, 0.016], [0.062, 0.117], [0.053, 0.117]], 8);
  b.disc('dark', x, z, y + 0.104, 0.055, 0.055, 0.005, 8);
  b.rod('ivory', [x + 0.044, y + 0.047, z], [x + 0.087, y + 0.075, z], 0.012);
  b.rod('ivory', [x + 0.087, y + 0.075, z], [x + 0.048, y + 0.094, z], 0.012);
}
export function cafe({ at, ground }) {
  ground.floor('pavers', 20, -10.38, 18.36, 18.84, 0.086, 2.5);
  ground.floor('porcelain', 20, -10, 15.4, 15.6, 0.107, 2.17);
  for (const [x, z] of tables) {
    at(x, z, 0, parasol);
    ground.floor('shadow', x, z, 5.7, 5.7, 0.151);
  }
  at(20, -8.8, 0, b => {
    for (const x of [-6.55, 6.55]) for (const z of [-5.2, 5.2])
      b.box('iron', x, -0.6, z, 0.12, 4.65, 0.12);
    for (const z of [-5.2, 5.2]) festoon(b, 0, z, 13.1, 4, 0.9);
    for (const x of [-6.55, 6.55]) b.rod('iron', [x, 4, -5.2], [x, 4, 5.2], 0.025);
  });
  ground.floor('lampPool', 20, -13.1, 13, 10, 0.18);
  at(20, -17.25, 0, b => {
    b.box('pine', 0, -0.43, -0.78, 10, 4.45, 2.93);
    b.box('dark', 0, 0.62, 0.71, 8.53, 2.34, 0.12);
    for (const x of [-4.6, 4.6]) b.box('wood', x, -0.43, 1.38, 0.81, 3.76, 1.58);
    for (const y of [1.57, 2.1]) {
      b.box('wood', 0, y, 0.94, 7.79, 0.06, 0.44);
      for (let i = -7; i <= 7; i++) {
        b.disc(['sand', 'jade', 'clay'][(i + 7) % 3], 0.51 * i, 0.97, y + 0.06, 0.124, 0.124, 0.29, 7);
        b.disc('brass', 0.51 * i, 0.97, y + 0.35, 0.13, 0.13, 0.046, 7);
      }
    }
    b.box('wood', 0, -0.34, 1.52, 8.75, 1.34, 1.35);
    for (let i = -18; i <= 18; i++) b.box('clay', i * 0.228, -0.18, 2.2, 0.2, 1.19, 0.038);
    b.box('stucco', 0, 1, 1.55, 8.81, 0.104, 1.43);
    b.box('iron', 2, 1.1, 1.3, 1.2, 0.57, 0.64);
    b.box('silver', 2, 1.56, 1.64, 1.21, 0.16, 0.11);
    for (const x of [-0.74, -0.3, 1.69, 2.25]) cup(b, x, 1.104, 1.83);
    b.lathe('brass', -2.6, 1.56, 1.104, [[0.29, 0], [0.133, 0.14], [0.18, 0.29],
      [0.354, 0.43], [0.294, 0.76], [0.138, 0.86], [0.23, 0.95], [0, 0.98]], 12);
    b.rod('brass', [-2.6, 1.5, 1.79], [-2.6, 1.57, 2.057], 0.043, 0.029);
    for (let i = 0; i < 18; i++) {
      const x = (i - 8.5) * 0.59, key = i % 2 ? 'ivory' : 'pine';
      b.quad(key, [x - 0.295, 3.21, 0.74], [x + 0.295, 3.21, 0.74],
        [x + 0.295, 2.77, 2.77], [x - 0.295, 2.77, 2.77]);
      b.box(key, x, 2.54, 2.77, 0.59, 0.23, 0.048);
    }
    b.box('wood', 0, 3.13, 0.81, 10.37, 1.09, 0.26);
    panel(b, 'viuna', 0, 3.66, 0.961, 4.19, 1.014);
    panel(b, 'tea', 0, 0.53, 2.24, 2.78, 0.694);
    b.box('light', 0, 2.8, 2.39, 7.13, 0.06, 0.11);
  });
}

export function gardenScreen({ at, ground }) {
  ground.floor('pavers', 20, 12.5, 15.7, 21.9, 0.087, 2.95);
  ground.floor('porcelain', 20, 12.3, 1.87, 16.5, 0.102, 2.3);
  at(20, 22.07, PI, b => {
    b.box('dark', 0, -0.4, 0, 10.95, 6.9, 0.81);
    b.box('ink', 0, 0.77, 0.42, 10.47, 5.52, 0.06);
    b.wall('movie', [-5, 0.46], [5, 0.46], 1.04, 5);
    panel(b, 'screen', 0, 0.456, 0.42, 2.84, 0.67);
    for (const x of [-5.32, 5.32]) b.box('brass', x, 0.14, 0.43, 0.073, 6.11, 0.07);
    b.box('crimson', 0, 6.34, 0.05, 11.22, 0.22, 1.19);
    for (let i = -12; i <= 12; i++) b.box('light', i * 0.445, 6.4, 0.653, 0.068, 0.068, 0.038);
  });
  for (const [x, z] of seats) {
    ground.floor('shadow', x, z, 6.25, 1.64, 0.143);
    at(x, z, 0, b => {
      b.box('ink', 0, 0.23, 0, 3.54, 0.114, 0.32);
      for (let i = -2; i <= 2; i++) {
        const u = i * 0.723;
        b.box('iron', u, -0.161, 0, 0.136, 0.59, 0.41);
        b.box('crimson', u, 0.37, 0.06, 0.63, 0.135, 0.53);
        b.box('ink', u, 0.44, -0.3, 0.64, 0.58, 0.145);
        b.box('crimson', u, 0.55, -0.216, 0.602, 0.54, 0.139);
        b.box('wood', u + 0.317, 0.555, 0.042, 0.095, 0.072, 0.57);
      }
      b.box('light', x < 20 ? 1.768 : -1.768, 0.18, -0.18, 0.06, 0.056, 0.043);
    });
  }
  at(20, 4.75, 0, b => {
    b.box('pine', 0, -0.22, 0, 1.46, 1.64, 1.28);
    b.box('ink', 0, 1.42, 0, 0.8, 0.47, 0.86);
    b.rod('zinc', [0, 1.67, 0.414], [0, 1.67, 0.778], 0.132, 0.176);
    b.ball('light', 0, 1.67, 0.775, 0.14, 0.14, 0.043, 8);
  });
}

export function ticketCourt({ at, ground }) {
  // Irregular back edge of the former automatic infill abutting the garden.
  at(0, 31.5, 0, b => {
    const roof = ticketWall.map(([x, z]) => [x, z - 31.5]);
    roof.forEach((p, i) => {
      const q = roof[(i + 1) % roof.length];
      b.wall('bond', p, q, -1.84, 6.54, Math.hypot(p[0] - q[0], p[1] - q[1]) / 2.1, 2.97);
    });
    polygon(b, 'iron', roof, 4.7, 3.6);
  });
  at(0, 31.5, PI, b => {
    b.box('pine', 0, -0.42, 0.24, 8.62, 3.71, 0.46);
    b.box('dark', 0, -0.35, 0.68, 8.6, 1.46, 0.86);
    b.box('sand', 0, 1.11, 0.65, 8.67, 0.1, 0.92);
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 2.71;
      b.box('wood', x, 1.21, 0.55, 2.35, 1.74, 0.19);
      b.box('ink', x, 1.21, 0.66, 2.19, 1.59, 0.065);
      panel(b, ['ferdows', 'graph', 'tamadon'][i], x, 2.48, 0.707, 2.13, 0.54);
      for (const dx of [-0.84, -0.56, 0.56, 0.84]) b.box('brass', x + dx, 1.21, 0.73, 0.034, 0.98, 0.046);
      b.box('light', x, 2.13, 0.758, 2.07, 0.038, 0.053);
      b.box('ivory', x + 0.19, 1.213, 0.91, 0.224, 0.075, 0.123);
      b.box('crimson', x - 0.065, 1.213, 0.91, 0.224, 0.056, 0.123);
    }
    panel(b, 'ticket', 0, 0.713, 1.119, 1.945, 0.476);
    b.box('wood', 0, 2.99, 0.84, 9.54, 0.33, 1.84);
    for (let i = -17; i <= 17; i++) b.box('light', i * 0.263, 3.096, 1.773, 0.08, 0.08, 0.045);
    b.box('stucco', 0, 4.55, -0.32, 16.3, 0.25, 1.46);
    b.box('pine', 0, 3.31, 0.43, 8.72, 1.98, 0.41);
    panel(b, 'box', 0, 4.28, 0.649, 7.64, 1.84);
    for (const s of sides) {
      for (let i = 0; i < 5; i++)
        b.box('brass', s * (4.72 + 0.177 * i), 3.38, 0.18, 0.086, 1.12 - 0.12 * i, 0.19);
      beam(b, 'dark', [0, 6.28, 0.36], [s * 5.52, 4.78, 0.36], 1.68, 0.24);
      beam(b, 'brass', [0, 6.28, 1.22], [s * 5.52, 4.78, 1.22], 0.066, 0.087);
      for (let i = 0; i < 12; i++)
        b.box('wood', s * (i * 0.416 + 0.21), 4.775, 0.23, 0.395, 1.38 - 0.114 * i, 0.5);
    }
    festoon(b, 0, 1.79, 9.38, 3.15, 0.32);
  });
  at(-6.25, 30.96, PI, b => posterCase(b, 'rail'));
  at(6.25, 30.96, PI, b => posterCase(b, 'moon'));
  ground.floor('lampPool', 0, 29, 13, 9.17, 0.162);
}
