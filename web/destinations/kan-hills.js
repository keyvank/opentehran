import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { Paint, hip, lantern, planter, pool, sides } from './kan-workshop.js';
import { harvest } from './kan-village.js';
import { rock } from './kan-river.js';

const { cos, sin } = Math;
const wood = 0x6a4328, bark = 0x4c3727, copper = 0xad7440;

function gardenWall(b, z, s) {
  for (let i = 0; i < 10; i++) {
    const u = s * (2.2 + i * 2.56), v = u + s * 2.56;
    const h = 2.12 + 0.11 * sin(i * 1.71 + z);
    const p = (x, y) => [x, b.rise(x, z) + y, z];
    beam(b, 0xd8a267, p(u, h / 2 - 0.11), p(v, h / 2 - 0.11), 0.48, h + 0.2);
    beam(b, 0x9c6a45, p(u, h), p(v, h), 0.56, 0.14);
    const y = b.rise(u, z);
    if (i % 3 === 0) b.box('kanPlaster', u, y - 0.15, z, 0.54, h + 0.46, 0.72);
    for (let k = 0; k < 4; k++)
      b.box(k % 2 ? 0xb77b46 : 0x925c3e, u + s * (0.36 + k * 0.63),
        y + 0.44 + 0.045 * sin(k), z, 0.46, 0.21, 0.5);
  }
}

function fruitTree(b, x, z, index) {
  b.level(x, z);
  b.ground.floor('shadow', x, z, 6, 6, 0.133);
  b.rod(bark, [x, -0.15, z], [x + 0.18, 2.06, z], 0.26, 0.15);
  for (let i = 0; i < 6; i++) {
    const a = i * tau / 6 + x, y = 2.63 + b.rand() * 1.33;
    const u = x + 1.44 * cos(a), v = z + 1.44 * sin(a);
    b.rod(wood, [x + 0.14, 1.72, z], [u, y, v], 0.114, 0.052, 5);
    b.bead(i % 2 ? 0x598336 : 0x6c9339, u, y + 0.57, v, 1.26, 0.87, 1.21);
    for (let j = 0; j < 5; j++) {
      const t = a + j * 2.09;
      const X = u + 0.7 * cos(t), Z = v + 0.7 * sin(t);
      b.bead(index % 2 ? 0xe77825 : 0x6c2542, X, y - 0.09, Z, 0.09, 0.123);
      b.bead(0x456927, X, y + 0.08, Z, 0.12, 0.053, 0.081);
    }
  }
  b.bead(0x49743d, x, 4.12, z, 1.75, 1.27);
}

function orchard(b) {
  b.ground.floor('grass', 0, 0, 110, 53, 0.058, 5);
  b.ground.floor('walk', 0, 0, 4.1, 53, 0.082, 3.2);
  b.ground.floor('pavers', -1.53, 0, 0.72, 53, 0.093, 1.03);
  b.ground.quad('kanStream', [-1.77, 0.107, -26.5], [-1.77, 0.107, 26.5],
    [-1.3, 0.107, 26.5], [-1.3, 0.107, -26.5], 13.25, 1);
  for (const z of [-20, 0, 21]) {
    b.level();
    for (const s of sides) gardenWall(b, z, s);
    b.level(0, z);
    for (const s of sides) {
      b.box(wood, 2.17 * s, -0.3, z, 0.25, 3.75, 0.31);
      lantern(b, 1.91 * s, 3.46, z + 0.35);
    }
    b.box(bark, 0, 3.27, z, 5.18, 0.23, 0.53);
    hip(b, 0, z, 5.83, 1.66, 3.64, 0.58);
    if (!z) b.sign(0, 3.2, 0.42, 3.53);
    for (let j = 0; j < 6; j++)
      b.box(j % 2 ? copper : wood, -1.55, 0.14, z - 1.61 - j * 0.22, 1.1, 0.09, 0.2);
  }
  for (const s of sides) {
    for (let col = 0; col < 8; col++) for (let row = 0; row < 6; row++) {
      const x = s * (6.7 + 6.15 * col + b.rand()), z = (row - 2.5) * 7.72 + b.rand() * 0.83;
      if (!col) fruitTree(b, x, z, row);
      else b.tree(x, z, 6.51 + b.rand() * 4, row % 2 ? 'ash' : 'oak');
    }
    for (const z of [-11, 10.6]) b.ground.floor('ground', s * 27.1, z, 50, 1.87, 0.074, 3);
  }
  for (const [x, z] of [[-3.8, 3], [4, -7]]) {
    b.level(x, z);
    for (const s of sides) {
      const v = z + s * 0.71;
      const p = t => [x + 0.51 * cos(t), 0.55 + 0.51 * sin(t), v];
      for (let i = 0; i < 14; i++) {
        beam(b, bark, p(i * tau / 14), p((i + 1) * tau / 14), 0.084);
        if (i % 2) beam(b, wood, p(i * tau / 14), [x, 0.55, v], 0.036);
      }
      harvest(b, x + s * 0.59, z, 0.72, s > 0 ? 0xd16f24 : 0x79314c);
    }
    b.box(wood, x, 0.56, z, 2.46, 0.16, 1.12);
  }
}

function picnic(b, x, z) {
  b.level(x, z);
  for (const s of sides) {
    b.box(wood, x, 0.48, z + s * 1.07, 3.73, 0.107, 0.43);
    for (const t of sides) {
      b.box(bark, x + t * 1.3, -0.47, z + s * 1.07, 0.16, 0.97, 0.16);
      b.box(bark, x + t * 1.3, -0.37, z + s * 0.29, 0.16, 1.25, 0.16);
    }
  }
  for (let i = -2; i <= 2; i++) b.box(copper, x, 0.88, z + i * 0.19, 3.77, 0.1, 0.176);
}

function shelter(b, x, z) {
  b.level(x, z);
  b.ground.floor('pavers', x, z, 7.8, 6.3, 0.093, 2.3);
  b.ground.floor('shadow', x, z, 10, 9.6, 0.129);
  hip(b, x, z, 8.45, 6.79, 3.97, 1.7, 0x47604d);
  for (const s of sides) for (const t of sides) {
    const u = x + s * 3.52, v = z + t * 2.74;
    b.box(wood, u, -1.41, v, 0.23, 5.37, 0.23);
    beam(b, wood, [u, 3.05, v], [u - s * 0.94, 3.95, v], 0.16);
    beam(b, wood, [u, 3.05, v], [u, 3.95, v - t * 0.94], 0.16);
    lantern(b, u - s * 0.8, 3.7, v);
  }
  picnic(b, x, z);
}

function garden(b) {
  b.ground.floor('grass', 0, 0, 44, 44, 0.059, 6.2);
  for (const s of sides) {
    b.ground.floor('pavers', s * 9.4, 0, 2.35, 44, 0.073, 2.18);
    b.ground.floor('walk', 0, 9.1 * s, 44, 2.12, 0.084, 2);
    for (let i = -3; i <= 3; i++) {
      b.tree(14 * s, i * 6.2, 8 + b.rand() * 3, 'cypress');
      b.tree(20 * s, i * 5.7, 10 + b.rand() * 3);
    }
    for (const t of sides) {
      const x = t * 3, z = s * 3;
      b.box(0x1e6763, x, -1.25, z, 0.31, 5.81, 0.31);
      lantern(b, x - t * 0.62, 4.23, z);
      for (let i = 0; i < 4; i++) {
        const u = 7 * t, v = (4 + i * 4.1) * s;
        b.level(u, v);
        planter(b, u, v, 0.2, 0.44);
        b.tree(u + 0.3 * t, v + 1.4 * s, 1.46, 'hedge');
      }
      b.level();
    }
  }
  b.ground.floor('porcelain', 0, 0, 7.8, 7.8, 0.091, 3.1);
  hip(b, 0, 0, 8.57, 8.44, 4.59, 2.55, 0x338e88);
  b.sign(0, 4.09, 3.72, 3.81);
  for (const x of [-3.7, 3.7]) pool(b, x, 10, 3.9, 3);
}

function forest(b, valley) {
  const n = valley ? 10 : 5;
  const path = i => [4.1 * sin(i * 0.67), 5.1 * i];
  for (let i = -n; i <= n; i++) {
    const [x, z] = path(i);
    if (i < n) b.ground.road([x, z], path(i + 1), 2.7, 0.085, 'walk');
    for (const s of sides) {
      if (valley || Math.abs(z) > 4)
        rock(b, x + s * (3.4 + b.rand()), z, 0.49 + b.rand() * 0.82, b.rand() * 0.7);
      for (let j = 0; j < 3; j++) {
        const u = x + s * (7.4 + j * 7.3 + b.rand() * 3), v = z + b.rand() * 2;
        if ((!valley && Math.hypot(u + 14, v + 11) < 6) ||
            (valley && Math.hypot(u + 6, v - 1) < 4)) continue;
        b.tree(u, v, 6 + b.rand() * 8, j === 0 && valley ? 'plane' : 'cedar');
      }
    }
  }
  if (valley) {
    b.ground.floor('grass', 0, 0, 60, 106, 0.059, 6.3);
    b.board(-2.51, 0, 3.5);
    for (const s of sides) {
      b.level(-5.4, 2 + s * 3);
      const z = 2 + s * 3;
      b.box(wood, -5.4, 0.46, z, 3.1, 0.17, 0.52);
      for (const x of [-6.4, -4.4]) b.box(bark, x, -0.35, z, 0.37, 0.85, 0.37);
    }
  } else {
    b.ground.floor('grass', 0, 0, 56, 57, 0.059, 5.9);
    shelter(b, -14, -11);
    shelter(b, 0, 0);
    b.sign(0, 3.6, 3.26, 4.2);
  }
}

function spring(b, khers) {
  const w = khers ? 4.3 : 3.3;
  for (let i = 0; i < 44; i++) {
    const x = (b.rand() * 2 - 1) * w, z = b.rand() * 2.5 - 1.6;
    rock(b, x, z, 0.61 + b.rand() * 0.79, (2.58 - Math.abs(x) * 0.34 - z * 0.48) * (0.7 + b.rand() * 0.4));
  }
  const z = khers ? 3.2 : 2.7;
  pool(b, 0, z, khers ? 4 : 3, khers ? 2.58 : 2);
  b.level();
  for (let i = 0; i < 4; i++) {
    const stream = (t, x) => [x, 1.56 - t * t * (1.43 - b.rise(x, z)), 0.87 + t * (z - 0.87)];
    for (let j = 0; j < 3; j++) {
      const u = i * 0.25, v = u + 0.25, x = (j - 1) * 0.27;
      b.quad('kanStream', stream(u, x - 0.11), stream(v, x - 0.11),
        stream(v, x + 0.11), stream(u, x + 0.11), 0.21, 1, i * 0.21);
    }
  }
  b.board(-w, 1.72, 3.1);
  for (const s of sides) for (let j = 0; j < 4; j++)
    b.tree((w + 1.56 * b.rand()) * s, -3.2 - j * 3.4, 6 + b.rand() * 5, j % 2 ? 'cedar' : 'plane');
}

function memorial(b) {
  b.ground.floor('porcelain', 0, 0, 13, 12, 0.089, 2.44);
  b.box(0xe4ddca, 0, -0.34, 0, 5.71, 0.76, 2.86);
  for (const x of [-1.51, 0, 1.51]) b.box(0x384343, x, 0.42, 0, 1.26, 0.16, 2.28);
  const p = (i, r, h) => [r * cos(i * tau / 16), h, r * sin(i * tau / 16)];
  for (let i = 0; i < 16; i++) {
    const rim = i => p(i, i % 2 ? 4.32 : 6.36, i % 2 ? 5.76 : 4.47);
    const a = rim(i), c = rim(i + 1);
    b.quad(i % 2 ? 0x247771 : 0x41a6a4, a, c, p(i + 1, 1.3, 7.77), p(i, 1.3, 7.77));
    beam(b, copper, a, c, 0.16);
    if (i % 4 === 2) {
      b.rod(0xeee1c0, p(i, 5.14, -1), a, 0.31, 0.18);
      for (const s of sides) b.rod(0xeee1c0, p(i, 5.47, 1.91), rim(i + s), 0.17, 0.13);
    }
  }
  b.lathe('goldLight', 0, 0, 7.73, [[1.32, 0], [1.32, 0.25], [0, 1.25]], 16);
  b.sign(0, 4.34, 6.22, 3.98);
  for (const s of sides) {
    b.tree(s * 6, -2, 9, 'cypress');
    for (const x of [1.93, 2.84, 3.75]) {
      b.level(s * x, 2.48);
      planter(b, s * x, 2.48, 0.19, 0.42);
    }
  }
}

function lookout(b) {
  b.ground.floor('pavers', 0, -1.15, 15, 10, 0.086, 2.18);
  for (let i = -4; i <= 4; i++) {
    const x = i * 1.62, z = 3.4;
    const y = b.rise(x, z);
    b.box(bark, x, y - 0.12, z, 0.19, 1.22, 0.19);
    if (i < 4) for (const h of [0.47, 1.03])
      beam(b, wood, [x, y + h, z], [x + 1.62, b.rise(x + 1.62, z) + h, z], 0.13);
  }
  b.level(2.4, 2.5);
  b.lathe(0x343f41, 2.4, 2.5, 0, [[0.38, 0], [0.38, 0.27], [0.12, 0.45], [0.12, 1.46]], 10);
  for (const s of sides) {
    const x = 2.4 + s * 0.16;
    b.rod(copper, [x, 1.56, 2.21], [x, 1.47, 2.96], 0.1, 0.183, 10);
    b.rod(0x304856, [x, 1.56, 2.19], [x, 1.56, 2.27], 0.071);
  }
  b.board(-4.91, 1.76, 3.13, Math.PI);
  for (const s of sides) b.tree(6.76 * s, -3.46, 9, 'cedar');
}

// Each glider is one moving colour batch. Cell ribs join the shallow
// upper and lower skins, with the risers fanning out from the harness.
function glider(b, index, range) {
  b.level();
  const wing = new Paint();
  const color = [0xe54c27, 0x1f76b5, 0xf3b12c][index];
  function point(i, v, skin = 0) {
    const t = (i - 10) / 10;
    return [t * 6.37, 8.34 - t * t * 3.14 - 0.41 * v * v + skin, 2.27 * t * t + v * (1.68 - 0.56 * t * t)];
  }
  for (let i = 0; i < 20; i++) {
    for (const v of [-1, 0]) {
      const m = i < 2 || i > 17 || (i % 7 === 0 && v === 0) ? 0xfff3cd : color;
      wing.quad(m, point(i, v), point(i + 1, v), point(i + 1, v + 1), point(i, v + 1));
      wing.quad(m, point(i, v, 0.39), point(i + 1, v, 0.39), point(i + 1, v + 1, 0.39), point(i, v + 1, 0.39));
      wing.quad(0x382f2a, point(i, v), point(i, v, 0.39), point(i, v + 1, 0.39), point(i, v + 1));
    }
    for (const s of sides)
      wing.quad(i % 2 ? color : 0xffdda0, point(i, s), point(i + 1, s),
        point(i + 1, s, 0.39), point(i, s, 0.39));
    if (!(i % 2)) beam(wing, 0x37292a, point(i, 0), [i < 10 ? -0.29 : 0.29, 0.49, 0], 0.029);
  }
  wing.bead(0x282e39, 0, 0.06, 0, 0.39, 0.74, 0.47);
  wing.bead(color, 0, 0.91, 0, 0.25);
  for (const s of sides) {
    wing.rod(0x242733, [s * 0.19, -0.31, 0], [s * 0.22, -0.69, -0.79], 0.14);
    wing.rod(color, [s * 0.24, 0.29, 0], [s * 0.49, 0.9, 0.08], 0.085);
  }
  b.moving(wing, 0, 0, 0, (m, t) => {
    const phase = t * (0.185 - index * 0.032) + 2.2 * index;
    m.position.set(sin(phase) * range * 0.52, 4 + 6 * cos(phase) + 3 * index, range * (1 + 0.33 * cos(phase)));
    m.rotation.set(0.13 * sin(phase), -phase - 1.4, 0.29 * sin(phase + 0.4), 'YXZ');
  }, true);
}

function launch(b) {
  b.ground.floor('grass', 0, 0, 31, 32, 0.068, 4.7);
  for (const s of sides) {
    for (let i = -6; i < 7; i++) b.ground.floor(i % 2 ? 'orange' : 'white', s * 6.2, i * 2, 0.31, 2, 0.09);
    b.ground.road([0, 9], [s * 2.1, 5], 0.29, 0.091, 'white');
  }
  b.board(-8.57, -1.54, 4.44, Math.PI);
  b.level(7.7, -3);
  b.rod(0x7d8072, [7.7, -0.6, -3], [7.7, 6, -3], 0.092, 0.061);
  const sock = new Paint();
  for (let i = 0; i < 7; i++) {
    const p = t => [t * 0.52, -0.066 * t, 0];
    sock.rod(i % 2 ? 0xfff1de : 0xdf4e2d, p(i), p(i + 1), 0.45 - i * 0.044, 0.406 - i * 0.044, 9);
  }
  b.moving(sock, 7.7, 5.83, -3, (m, t) => {
    m.rotation.y = -0.52 + 0.46 * sin(t * 0.86);
    m.rotation.z = 0.09 * cos(t * 4.7);
  });
  for (let i = 0; i < 3; i++) glider(b, i, 41 + i * 17);
}

export function hills(b) {
  switch (b.site.id) {
    case 'orchard': return orchard(b);
    case 'pardis': return garden(b);
    case 'park': return forest(b, false);
    case 'valley': return forest(b, true);
    case 'spring': return spring(b, false);
    case 'khers': return spring(b, true);
    case 'memorial': return memorial(b);
    case 'bam': return lookout(b);
    case 'launch': return launch(b);
  }
}
