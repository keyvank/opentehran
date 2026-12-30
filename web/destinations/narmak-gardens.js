import { beam } from '../architecture.js';
import { tau } from '../plaza.js';

const sides = [-1, 1];
const { cos, sin } = Math;

function paths(b, { a, b: d, id }) {
  // The repeated kerb and blue stripe tie the very different little islands
  // together. Keep the four corners clipped, as on the residential loops.
  const c = Math.min(2.1, a / 3);
  const corners = [[-a + c, -d], [a - c, -d], [a, -d + c], [a, d - c],
    [a - c, d], [-a + c, d], [-a, d - c], [-a, -d + c]];
  for (let i = 0; i < 8; i++) {
    const [x, z] = corners[i], [u, v] = corners[(i + 1) % 8];
    const n = Math.ceil(Math.hypot(u - x, v - z) / 1.65);
    const edge = j => [x + (u - x) * j / n, z + (v - z) * j / n];
    for (let j = 0; j < n; j++) {
      const [x1, z1] = edge(j), [x2, z2] = edge(j + 1);
      b.wall(j % 2 ? 'ivory' : 'green', [x1, z1], [x2, z2], -0.02, 0.185);
      beam(b, 'carved', [x1, 0.163, z1], [x2, 0.163, z2], 0.21, 0.04);
    }
  }
  b.floor('grass', 0, 0, a * 2 - 0.6, d * 2 - 0.6, 0.13, 4);
  b.floor('pavers', 0, 0, 3.9, d * 2, 0.155, 2.4);
  b.floor('porcelain', 0, 0, a * 2, 2.8, 0.16, 2.4);
  if (id !== 62) {
    const w = Math.min(5.5, a - 4.4);
    b.floor('porcelain', 0, 0, w * 2, Math.min(18, d * 1.55), 0.171, 2.2);
    for (const s of sides) {
      b.floor('pavers', s * (a - 3.36), 0, 1.55, d * 2 - 3, 0.166, 2.2);
      for (const k of sides) {
        const z = k * (d - 2.4);
        b.floor('pavers', s * (a - 3.36) / 2, z, a - 2.5, 1.65, 0.174, 2.2);
        if (a > 8) b.flowerBed(s * (a - 4.82), k * (d - 4.2), 0.85, 0.93, s === k ? 'rose' : 'honey');
      }
    }
  }
}

function pomegranate(b) {
  b.disc('faience', 0, 0, 0.12, 2.95, 2.95, 0.41, 12);
  b.ring('ivory', 0, 0, 0.55, 3.02, 3.02, 0.28, 12);
  b.disc('poolTile', 0, 0, 0.53, 2.75, 2.75, 0.015, 12);
  b.lathe('teal', 0, 0, 0.55, [[0.9, 0], [0.56, 0.34], [0.8, 0.49]], 12);
  b.ball('cherry', 0, 1.68, 0, 0.96, 0.9, 0.96, 18);
  // Cutaway pomegranate: the arils rise out of a pale membrane.
  b.ball('stoneRose', 0, 1.65, 0.59, 0.69, 0.69, 0.42, 14);
  for (let i = 0; i < 31; i++) {
    const r = Math.sqrt(i / 31), a = 2.4 * i;
    b.ball(i % 3 ? 'red' : 'rose', 0.61 * r * cos(a), 1.68 + 0.62 * r * sin(a),
      0.63 + 0.42 * Math.sqrt(1 - 0.82 * r * r), 0.092, 0.1, 0.09, 6);
  }
  for (let i = 0; i < 6; i++) {
    const a = i * tau / 6;
    b.rod('red', [0.21 * cos(a), 2.42, 0.21 * sin(a)], [0.39 * cos(a), 2.99, 0.39 * sin(a)], 0.15, 0.01, 5);
  }
  b.rig(0, 0.56, 0, spray => {
    for (let i = 0; i < 12; i++) {
      const a = i * tau / 12;
      const pt = f => [(2.42 - 1.43 * f) * cos(a), 3.4 * f * (1 - f), (2.42 - 1.43 * f) * sin(a)];
      for (let j = 0; j < 6; j++) spray.rod('spray', pt(j / 6), pt((j + 1) / 6), 0.022, 0.035, 4);
    }
  }, (o, t) => { o.scale.y = 0.92 + 0.24 * sin(2.5 * t); });
}

function pinwheels(b) {
  b.disc('teal', 0, 0, 0.13, 5, 5, 0.05, 32);
  for (let i = 0; i < 12; i++) {
    const a = tau * i / 12;
    b.ring(i % 2 ? 'ivory' : 'faience', 0, 0, 0.19, 5, 5, 1.65, 3, a, tau / 12);
  }
  for (const s of sides) for (const k of sides) {
    const x = s * 2.35, z = k * 1.85, h = 3.33 + 0.43 * s - 0.72 * k;
    b.flowerBed(x, z, 1.31, 1.28, s === k ? 'rose' : 'honey');
    b.rod('bronze', [x, 0.31, z], [x, h, z], 0.12, 0.066);
    b.rod('slate', [x, h, z], [x, h, z + 0.31], 0.092);
    b.rig(x, h, z + 0.33, m => {
      const p = (a, r, d) => [r * cos(a), r * sin(a), d];
      for (let j = 0; j < 4; j++) {
        const a = j * tau / 4;
        const tip = p(a, 1.4, 0), fold = p(a + 0.68, 0.95, 0.23);
        m.quad(['rose', 'jade', 'lemon', 'azure'][j], p(a, 0, 0), tip, fold, p(a + 0.88, 0.42, 0.29));
        m.quad('ivory', p(a, 0, 0.1), p(a + 0.88, 0.42, 0.29), fold, p(a + 1.12, 0.72, 0.1));
      }
      m.ball('goldLight', 0, 0, 0.17, 0.17);
    }, (o, t) => { o.rotation.z = s * (t * (0.9 + k * 0.22) + 0.27 * sin(t + h)) + k; });
  }
}

function trellis(b) {
  for (let j = -5; j <= 4; j++) {
    const z = j * 4;
    for (const s of sides) {
      const x = s * 2.45;
      b.box('earth', x, 0.12, z, 0.28, 3.48, 0.28);
      b.box('faience', x, 0.12, z, 0.37, 0.58, 0.37);
      beam(b, 'earth', [x, 2.52, z], [1.47 * s, 3.51, z], 0.15, 0.17);
      if (j === 4) continue;
      b.box('umber', x, 3.44, z + 2, 0.16, 0.2, 4.05);
      for (let i = 0; i < 10; i++) {
        const u = x + s * 0.23 * cos(i * 2 + j);
        const v = z + 0.37 * i, y = 3.54 - 0.09 * (i % 5);
        for (const k of sides) {
          b.quad('leaf', [u - 0.42, y - 0.16, v + k * 0.27], [u + 0.39, y - 0.17, v - k * 0.29],
            [u + 0.19, y + 0.18, v - k * 0.19], [u - 0.17, y + 0.16, v + k * 0.24]);
          const x = u - s * 0.26;
          b.quad(i % 3 ? 'rose' : 'ivory', [x - 0.13, y, v + k * 0.12], [x, y + 0.06, v],
            [x + 0.13, y, v - k * 0.12], [x, y - 0.27, v]);
        }
      }
    }
    b.box('earth', 0, 3.57, z, 5.94, 0.18, 0.23);
    if (j === 4) continue;
    for (let i = 1; i < 6; i++) b.box('bronze', 0, 3.62, z + i / 1.5, 5.52, 0.11, 0.11);
  }
  // One moving batch for the row of nine pendants.
  b.rig(0, 3.65, 0, m => {
    for (let j = -5; j < 4; j++) {
      const z = j * 4 + 2;
      m.rod('iron', [0, 0, z], [0, -0.48, z], 0.02);
      m.lathe(j % 2 ? 'goldLight' : 'light', 0, z, -0.97, [[0, 0], [0.23, 0.18], [0.23, 0.41], [0, 0.61]], 6);
      for (const y of [-0.8, -0.57]) m.disc('bronze', 0, z, y, 0.25, 0.25, 0.05, 6);
    }
  }, (o, t) => { o.rotation.z = 0.13 * sin(t * 1.8) + 0.05 * sin(t * 3); });
  for (let i = -4; i <= 3; i++) b.floor('lampPool', 0, i * 4 + 2, 5.5, 5.5, 0.205);
}

function chess(b) {
  b.floor('teal', 0, 0, 9.25, 9.25, 0.187);
  for (let j = -4; j < 4; j++) for (let k = -4; k < 4; k++)
    b.floor((j + k) % 2 ? 'slate' : 'ivory', (j + 0.5) * 1.1, (k + 0.5) * 1.1, 1.1, 1.1, 0.2);
  for (const s of sides) {
    const key = s === 1 ? 'stoneRose' : 'slate';
    for (const j of [-3, -1, 1, 3]) {
      const x = j * 0.55, z = s * 3.85;
      b.lathe(key, x, z, 0.2, [[0.4, 0], [0.4, 0.15], [0.31, 0.21], [0.17, 0.71],
        [0.21, 1.09], [0.31, 1.14], [0.31, 1.21], [0, 1.21]], 12);
      if (Math.abs(j) === 3) {
        for (const u of sides) for (const v of sides)
          b.box(key, x + u * 0.18, 1.4, z + v * 0.18, 0.17, 0.21, 0.17);
      } else {
        b.ball(key, x, 1.54, z, 0.28, 0.24);
        if (j === s) {
          b.box(key, x, 1.73, z, 0.09, 0.45, 0.095);
          b.box(key, x, 1.93, z, 0.3, 0.09, 0.095);
        } else b.ball('honey', x, 1.81, z, 0.1);
      }
    }
    for (const j of [-2.5, 0.5, 2.5]) {
      b.lathe(key, 1.1 * j, s * 2.35, 0.2, [[0.3, 0], [0.3, 0.11], [0.13, 0.49], [0.2, 0.57]], 10);
      b.ball(key, 1.1 * j, 0.91, s * 2.35, 0.21);
    }
    const x = s * 0.84;
    b.box('bronze', x, 0.1, -6.4, 0.16, 2.73, 0.16);
    b.box('earth', x, 2.19, -6.4, 1.68, 1.58, 0.42);
    b.ball('light', x, 2.98, -6.17, 0.69, 0.69, 0.049, 18);
    for (let j = 0; j < 12; j++) {
      const a = tau * j / 12;
      b.box('slate', x + 0.56 * cos(a), 2.94 + 0.55 * sin(a), -6.11, 0.047, 0.08, 0.03);
    }
    b.rod('slate', [x, 2.98, -6.065], [x + 0.33 * s, 3.14, -6.065], 0.048);
    b.rig(x, 2.98, -6.04, m => m.box('cherry', 0, -0.11, 0, 0.058, 0.65, 0.031),
      (o, t) => { o.rotation.z = -t * tau / 60 + s; });
  }
}

function lilies(b) {
  for (const s of sides) {
    const z = s * 5.7;
    b.box('faience', 0, 0.15, z, 3.36, 0.27, 8);
    b.floor('poolTile', 0, z, 3.08, 7.72, 0.436, 2.6);
    for (const k of sides) {
      b.box('ivory', k * 1.61, 0.42, z, 0.17, 0.08, 8.04);
      b.box('ivory', 0, 0.42, z + k * 3.92, 3.13, 0.08, 0.15);
      b.box('teal', k * 1.82, 0.12, s * 2.1, 0.19, 1.1, 0.19);
      b.ball('goldLight', k * 1.82, 1.29, s * 2.1, 0.154);
    }
    for (let j = 0; j < 10; j++) {
      const x = (j % 2 ? 1 : -1) * (0.88 + 0.19 * cos(j));
      const v = z + (j - 4.5) * 0.71;
      b.disc(j % 3 ? 'leaf' : 'green', x, v, 0.459, 0.36, 0.265, 0.018, 9);
      if (j % 3) continue;
      for (let i = 0; i < 8; i++) {
        const a = tau * i / 8;
        b.rod(j % 2 ? 'rose' : 'ivory', [x, 0.48, v],
          [x + 0.21 * cos(a), 0.67, v + 0.21 * sin(a)], 0.09, 0.01, 4);
      }
      b.ball('honey', x, 0.58, v, 0.09);
    }
    b.rig(0, 0.47, z, m => {
      m.ball('orange', 0, 0, 0, 0.084, 0.035, 0.23, 7);
      m.ball('ivory', 0, 0.012, 0.08, 0.087, 0.036, 0.08, 7);
      m.quad('orange', [0, 0, -0.13], [-0.12, 0, -0.35], [0, 0, -0.29], [0.12, 0, -0.35]);
    }, (o, t) => {
      const a = t * 0.64 + s;
      o.position.x = 0.44 * sin(a);
      o.position.z = z + 2.86 * cos(a);
      o.rotation.y = Math.atan2(0.44 * cos(a), -2.86 * sin(a));
    });
  }
}

function swings(b) {
  b.floor('teal', -2.6, 0, 5.7, 5.2, 0.186);
  b.floor('orange', 3.2, 0, 3.82, 8.1, 0.19);
  for (const s of sides) {
    const x = -2.6 + 2.22 * s;
    for (const k of sides) b.rod('red', [x, 0.18, k * 1.29], [x, 3.45, 0], 0.097);
    b.rod('lemon', [x, 1.4, -0.87], [x, 1.4, 0.87], 0.07);
    b.rig(-2.6 + s, 3.44, 0, m => {
      for (const k of sides) m.rod('slate', [k * 0.42, 0, 0], [k * 0.42, -2.54, 0], 0.023);
      m.box('lemon', 0, -2.61, 0, 1, 0.121, 0.45);
    }, (m, t) => { m.rotation.x = 0.4 * sin(t * 1.94 + s * 1.35); });
    const u = 3.2 + s * 0.68;
    b.rod('azure', [u, 0.18, -3.76], [u, 2.71, -1.78], 0.064);
    b.box('teal', u, 0.15, -1.39, 0.11, 3.15, 0.11);
    beam(b, 'red', [u, 2.2, -1.5], [u, 0.69, 2.43], 0.14, 0.39);
  }
  b.rod('teal', [-5.03, 3.44, 0], [-0.17, 3.44, 0], 0.095);
  for (let j = 0; j < 7; j++) b.box('lemon', 3.2, 0.47 + j * 0.27, -3.51 + j * 0.205, 1.35, 0.1, 0.23);
  beam(b, 'steel', [3.2, 2.1, -1.56], [3.2, 0.51, 2.44], 1.23, 0.12);
  b.box('steel', 3.2, 0.43, 2.7, 1.3, 0.135, 0.61);
  b.lathe('lemon', 3.2, -1.39, 3.29, [[1.22, 0], [0, 0.94]], 8);
}

function court(b) {
  b.floor('pavers', 0, 0, 24, 38, 0.173, 2.4);
  // Short strips track the local slope. Match the white paint and touchlines
  // to the same 1 m samples so they stay above the court surface.
  for (let j = -17; j < 17; j++) {
    b.floor('green', 0, j + 0.5, 17.7, 1, 0.193);
    for (const s of sides) b.floor('white', s * 8.3, j + 0.5, 0.11, 1, 0.218);
  }
  for (const z of [-16, 0, 16]) b.floor('white', 0, z, 16.7, 0.12, 0.221);
  b.ring('white', 0, 0, 0.227, 3, 3, 0.11, 28);
  for (const s of sides) {
    const z = s * 16;
    b.ring('white', 0, z, 0.225, 4, 4, 0.1, 20, s > 0 ? Math.PI : 0, Math.PI);
    b.rod('white', [-1.84, 2.38, z], [1.84, 2.38, z], 0.068);
    for (const k of sides) {
      const x = k * 1.84;
      b.rod('white', [x, 0.2, z], [x, 2.38, z], 0.068);
      b.rod('red', [x, 2.38, z], [x, 0.23, z + s * 1.53], 0.062);
      for (let j = 0; j < 7; j++) b.box('teal', 10 * s, 0.18, k * (3.7 + 2.1 * j), 0.092, 3.4, 0.092);
      for (let j = 0; j < 10; j++) b.box('iron', 10 * s, 0.67 + 0.32 * j, k * 10, 0.024, 0.024, 12.63);
    }
    for (let i = -10; i <= 10; i++) b.rod('ivory', [i * 0.18, 2.36, z], [i * 0.18, 0.2, z + s * 1.51], 0.014, 0.014, 3);
    for (let j = 0; j < 13; j++) b.box('ivory', 0, 0.23 + j * 0.17, z + s * (1.51 - j * 0.12), 3.68, 0.02, 0.02);
    for (let j = -1; j <= 1; j++) {
      b.box('carved', s * (13.2 + j * 0.9), 0.04, 0, 0.9, 1 + j * 0.48, 13);
      for (let i = -7; i <= 7; i++)
        b.box(i % 2 ? 'azure' : 'honey', s * (13.1 + j * 0.9), 1.04 + j * 0.48, 0.83 * i, 0.56, 0.11, 0.64);
    }
  }
  // Foot contact is local to this court. Cap the step after tab switches
  // and damp wall rebounds; a shot inside a goal returns to the centre.
  let dx = 0, dz = 0, last = 0, goal = 0;
  b.rig(0, 0.37, 0, ball => {
    ball.ball('white', 0, 0, 0, 0.163);
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4, y = (i - 5.5) / 6, r = Math.sqrt(1 - y * y);
      ball.ball('slate', 0.126 * r * cos(a), 0.126 * y, 0.126 * r * sin(a), 0.065, 0.065, 0.065, 5);
    }
  }, (o, t, u, v) => {
    const p = o.position, dt = Math.min(0.05, Math.max(0, t - last));
    last = t;
    if (goal) {
      if (t < goal) return;
      p.x = p.z = dx = dz = goal = 0;
    }
    const d = Math.hypot(p.x - u, p.z - v);
    if (d < 0.94 && d > 0.001) {
      dx = 11 * (p.x - u) / d;
      dz = 11 * (p.z - v) / d;
    }
    p.x += dx * dt;
    p.z += dz * dt;
    o.rotation.x += dz * dt / 0.16;
    o.rotation.z -= dx * dt / 0.16;
    if (Math.abs(p.x) > 8.35) { dx *= -0.79; p.x = Math.sign(p.x) * 8.35; }
    if (Math.abs(p.z) > 16) {
      if (Math.abs(p.x) < 1.73) goal = t + 0.8;
      else { dz *= -0.79; p.z = Math.sign(p.z) * 16; }
    }
    dx *= Math.exp(-0.49 * dt);
    dz *= Math.exp(-0.49 * dt);
    return !!goal || Math.abs(dx) + Math.abs(dz) > 0.04;
  });
}

function library(b) {
  b.floor('pavers', 0, -1, 10, 9, 0.19, 2.3);
  for (const s of sides) {
    const x = s * 3.75;
    for (let j = -1; j <= 1; j++) {
      const z = -1 + j * 2.36;
      b.box('earth', x, 0.17, z - 1.14, 0.83, 3.32, 0.14);
      b.box('umber', x + s * 0.38, 0.18, z, 0.09, 2.39, 2.4);
      for (let l = 0; l < 5; l++) {
        const h = 0.37 + l * 0.5;
        b.box('bronze', x, h, z, 0.82, 0.076, 2.38);
        if (l === 4) continue;
        for (let i = 0; i < 15; i++) {
          const n = i + l * 7 + j * 4 + 12;
          b.box(['ivory', 'teal', 'rose', 'slate', 'orange', 'red'][n % 6], x - s * 0.12,
            h + 0.07, z - 0.98 + i * 0.14, 0.39, 0.25 + 0.13 * sin(n * 7) ** 2, 0.116);
        }
      }
    }
    b.box('earth', x, 0.17, 2.54, 0.83, 3.32, 0.14);
    b.box('faience', s * 2.1, 0.17, -2.6, 0.69, 0.85, 1.9);
    b.box('earth', s * 2.1, 1, -2.6, 1.09, 0.09, 2.2);
    beam(b, 'teal', [0, 4.66, -1], [s * 4.85, 3.37, -1], 9.06, 0.14);
    beam(b, 'bronze', [0, 4.66, 3.55], [s * 4.85, 3.37, 3.55], 0.21, 0.26);
    for (const k of sides) b.box('light', s * 2.1, 3.47, -1 + k * 2, 2, 0.08, 0.18);
  }
  b.box('earth', 0, 3.33, 2.54, 8.67, 0.16, 0.29);
  b.sign(0, 3.45, 2.71, 3.74, 0.93, 'تبادل کتاب', 'Book exchange', '#753e34');
  b.rig(0, 3.45, -1, m => {
    m.rod('bronze', [0, 0.72, 0], [0, -0.37, 0], 0.025);
    for (const s of sides) {
      for (let j = 0; j < 4; j++) beam(m, j ? 'ivory' : 'cherry',
        [0, -0.49 + j * 0.04, 0], [s * 0.87, -0.42 + j * 0.15, 0], 1.16, 0.035);
    }
  }, (o, t) => { o.rotation.y = 0.48 * t; });
}

const features = { 1: pomegranate, 4: pinwheels, 9: trellis, 20: chess, 42: lilies, 53: swings, 62: court, 81: library };
export function garden(b, q) {
  paths(b, q);
  features[q.id](b);
}
