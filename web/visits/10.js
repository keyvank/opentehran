// https://commons.wikimedia.org/wiki/File:Mohammadie_gate.jpg — مانفی, 2015;
// surviving brick arch, scant turquoise cladding and attached shops (dimensions estimated).
// https://commons.wikimedia.org/wiki/Category:Mohammadiyeh_Gate_(Tehran) — 1847, heritage no. 1096.
// Snap 35.669639, 51.417083 to the Darvaze No lane off Khayam in scene.pack,
// between the two long shop footprints, well northeast of the square's replica.
export const site = {
  name: 'Mohammadieh Gate', fa: 'دروازه محمدیه', kind: 'landmark',
  x: 1542.72, z: 3368.9, angle: Math.atan(0.2),
  arrival: [-2.8, 11.9, 0.2],
  caption: 'Off Khayam Street · Walk between the weathered turquoise columns of the 1847 gate.',
  aliases: 'Mohammadiyeh Gate Mohammadie Darvazeh No Darvaze No New Gate Khayyam دروازه نو خیام',
  lots: [[-1.4, -3, 5.65, 4.2]],
  solids: [[-3, 0.1, 1, 0.98], [3, 0.1, 1, 0.98], [-5.25, -0.55, 1.8, 1.65],
    [-2.53, -4.08, 0.49, 3.28], [2.53, -4.08, 0.49, 3.28],
    [-4.44, 1.46, 0.33, 0.33], [2.51, 3.13, 0.54, 1.42]],
};

const sides = [-1, 1];
const clay = n => n % 17 === 0 ? 'bronze' : n % 23 === 0 ? 'ivory' : 'stoneRose';

function arch(b, s) {
  b.box('cast', s * 2.7, -0.5, 0, 1.3, 7.31, 1.6);
  b.box('porcelain', s * 2.74, -0.25, 0, 1.46, 1.02, 1.81);
  b.box('bronze', s * 2.74, 0.77, 0, 1.49, 0.07, 1.9);
  // Two parabolic haunches meet in a point. Run the radial brickwork
  // through the depth of the opening, including the view from below.
  const p = (t, d, z) => [s * (2.05 + d) * (1 - t * t), 3.1 + (2.2 + 1.15 * d) * t, z];
  const step = f => f * (1.36 - 0.36 * f);
  for (let i = 0; i < 36; i++) {
    const t = step(i / 36), u = step((i + 1) / 36), v = step((i + 0.88) / 36);
    for (const side of sides) {
      const z = 0.8 * side, a = p(t, 0, z), d = p(u, 0, z);
      b.quad('cast', a, d, [d[0], 6.81, z], [a[0], 6.81, z]);
      const front = side * 0.94;
      b.quad(clay(i + 2), p(t, 0, front), p(v, 0, front), p(v, 0.34, front), p(t, 0.34, front));
      b.quad('cast', p(v, 0, front), p(u, 0, front), p(u, 0.34, front), p(v, 0.34, front));
      b.quad('bronze', p(t, 0.34, front), p(u, 0.34, front), p(u, 0.34, z), p(t, 0.34, z));
    }
    b.quad(clay(i), p(t, 0, -0.94), p(v, 0, -0.94), p(v, 0, 0.94), p(t, 0, 0.94));
    b.quad('earth', p(v, 0, -0.94), p(u, 0, -0.94), p(u, 0, 0.94), p(v, 0, 0.94));
  }
  // Crop staggered courses to just behind the projecting voussoirs.
  for (let j = 0; j < 56; j++) {
    const y = 0.84 + j * 0.103, t = Math.max(0, (y + 0.09 - 3.1) / 2.46);
    const edge = Math.max(0, 2.28 * (1 - t * t));
    for (let k = 0; k < 11; k++) {
      const x = k * 0.29 - (j % 2) * 0.145;
      const l = Math.max(edge, x), r = Math.min(2.84, x + 0.276);
      if (r > l + 0.02) b.wall(clay(j * 7 + k), [s * l, 0.826], [s * r, 0.826], y, 0.09);
    }
    b.wall(clay(j), [s * 2.85, 0.946], [s * 3.12, 0.946], y, 0.091);
  }
  b.box('bronze', s * 2.99, 0.83, 0.85, 0.3, 5.8, 0.16);
  b.box('stoneRose', s * 2.19, 0.84, 0, 0.29, 2.26, 1.86);
  b.box('carved', s * 2.19, 3.04, 0, 0.37, 0.08, 1.98);
  for (let j = 1; j < 21; j++)
    b.wall('bronze', [s * 2.045, 0.938], [s * 2.335, 0.938], 0.84 + j * 0.104, 0.012);
}

// Blue glazed half-rounds. The east shaft breaks off at the parapet;
// expose patches of the backing rather than restoring the lost tiles.
function shaft(b, x, h) {
  const r = 0.475;
  b.disc('porcelain', x, 0.53, -0.25, 0.51, 0.51, 1.1, 16);
  b.lathe('teal', x, 0.53, 0, [[0.46, 0.85], [0.46, 6.1], [0.38, h]], 16);
  const rows = Math.round((h - 0.85) / 0.136), dy = (h - 0.85) / rows;
  const tile = (i, y) => {
    const a = i * Math.PI / 8, radius = r - Math.max(0, y - 6.1) * 0.08 / (h - 6.1);
    return [x + radius * Math.cos(a), y, 0.53 + radius * Math.sin(a)];
  };
  for (let j = 0; j < rows; j++) for (let i = 0; i < 8; i++) {
    const y = 0.85 + j * dy, top = y + dy * 0.91;
    const flaked = x > 0 ? j + Math.abs(4 - i) * 2.4 > rows - 3 :
      Math.hypot(i - 3, j - 30) < 1.4 || Math.abs(y - 6.67) < 0.12;
    const key = flaked ? (j % 3 ? 'brick' : 'bronze') : (j + i * 5) % 13 ? 'azure' : 'jade';
    b.quad(key, tile(i, y), tile(i + 1, y), tile(i + 1, top), tile(i, top));
  }
  b.disc('bronze', x, 0.53, h - 0.03, 0.4, 0.4, 0.09, 16);
}

// Approximate the narrow trading passage glimpsed through the gate.
function gallery(b) {
  b.floor('pavers', 0, -2.55, 4.16, 9.8, 0.07, 2.4);
  for (const s of sides) {
    b.box('stoneRose', s * 2.57, -0.3, -4.08, 0.82, 5.86, 6.56);
    b.box('earth', s * 2.13, 3.07, -4.08, 0.18, 0.19, 6.56);
    for (const z of [-2.44, -5.72]) {
      b.box('slate', s * 2.14, 0.13, z, 0.09, 2.69, 2.84);
      for (let i = -3; i <= 3; i++)
        b.box('bronze', s * 2.075, 0.14, z + i * 0.44, 0.06, 2.72, 0.06);
      for (const y of [0.38, 1.86, 2.51]) b.box('earth', s * 2.07, y, z, 0.07, 0.12, 2.83);
      b.box('goldLight', s * 2.064, 2.75, z, 0.09, 0.052, 1.92);
      const head = u => 3.76 + 1.37 * Math.sqrt(1 - Math.abs(u));
      for (let i = -6; i < 6; i++) {
        const a = z + i * 0.202, d = a + 0.177;
        b.quad('slate', [s * 2.14, 3.51, a], [s * 2.14, 3.51, d],
          [s * 2.14, head((i + 1) / 6), d], [s * 2.14, head(i / 6), a]);
      }
    }
  }
  for (const z of [-2.44, -5.72]) {
    b.box('iron', 0, 5.26, z, 4.41, 0.1, 0.12);
    b.rod('metal', [0, 5.26, z], [0, 4.33, z], 0.021);
    b.lathe('iron', 0, z, 4.12, [[0.29, 0], [0.26, 0.08], [0.055, 0.22]], 10);
    b.disc('light', 0, z, 3.94, 0.137, 0.137, 0.19, 10);
    b.floor('lampPool', 0, z, 4, 4.8, 0.083);
  }
}

function shop(b) {
  const x = -5.16;
  b.box('bronze', x, -0.4, -0.76, 3.6, 6.95, 2.98);
  b.box('slate', x, 0.08, 0.8, 2.66, 3.14, 0.14);
  for (let i = -2; i <= 2; i++) b.box('steel', x + i * 0.61, 0, 0.9, 0.059, 2.32, 0.1);
  b.box('clear', x, 0.21, 0.92, 2.4, 2.15, 0.022);
  for (let i = 0; i < 10; i++) b.box('steel', x, 2.23 + i * 0.092, 0.9, 2.66, 0.077, 0.13);
  b.box('teal', x, 3.14, 0.9, 2.74, 0.61, 0.22);
  // Blind pointed niche above the shop, partly hidden by the cooler.
  for (const s of sides) {
    const edge = (t, d) => [x + s * (1 - t * t) * (0.82 + d), 5.1 + (0.81 + d) * t, 0.77];
    b.box('stoneRose', x + s * 0.89, 4, 0.748, 0.14, 1.1, 0.06);
    for (let i = 0; i < 12; i++) {
      const t = i / 12, v = (i + 1) / 12, a = edge(t, 0), d = edge(v, 0);
      b.quad('umber', a, d, [d[0], 4, 0.77], [a[0], 4, 0.77]);
      b.quad(clay(i), a, edge(v - 0.01, 0), edge(v - 0.01, 0.14), edge(t, 0.14));
    }
  }
  // Projecting metal sunshade, braces and a louvred rooftop cooler.
  for (let i = 0; i < 16; i++) {
    const u = -6.92 + i * 0.234;
    b.quad(i % 2 ? 'metal' : 'steel', [u, 4.07, 0.69], [u + 0.234, 4.07, 0.69],
      [u + 0.234, 3.77, 2.14], [u, 3.77, 2.14]);
  }
  for (const s of sides)
    b.rod('iron', [x + s * 1.28, 3.04, 0.86], [x + s * 1.28, 3.77, 2.13], 0.038);
  b.box('steel', x, 4.04, 1.2, 1.2, 1.3, 0.99);
  for (let j = 0; j < 9; j++) b.box('metal', x, 4.21 + j * 0.12, 1.706, 1, 0.063, 0.07);
  for (let j = 0; j < 3; j++) {
    b.box('stoneRose', x + 0.72, j * 0.33, 1.46, 0.61, 0.32, 0.61);
    b.box('earth', x + 0.72, j * 0.33, 1.46, 0.064, 0.324, 0.625);
  }
}

function handcart(b) {
  const x = 2.51, z = 2.71;
  b.box('earth', x, 0.54, z, 0.88, 0.13, 1.54);
  for (const s of sides) {
    const u = x + s * 0.46;
    const wheel = (i, r) => [u, 0.32 + r * Math.cos(i * Math.PI / 8), z + r * Math.sin(i * Math.PI / 8)];
    for (let i = 0; i < 16; i++) {
      b.quad('iron', wheel(i, 0.31), wheel(i + 1, 0.31), wheel(i + 1, 0.25), wheel(i, 0.25));
      if (i % 2 === 0) b.rod('steel', wheel(0, 0), wheel(i, 0.26), 0.013, 0.013, 4);
    }
    b.rod('iron', [u, 0.32, z], [u, 0.62, z], 0.058);
    b.rod('steel', [u, 0.58, z - 0.75], [u, 0.93, z + 1.79], 0.037);
    b.rod('iron', [u, 0, z + 0.68], [u, 0.6, z + 0.68], 0.034);
  }
  for (let i = 0; i < 3; i++) {
    b.box(['teal', 'ivory', 'cherry'][i], x, 0.67 + i * 0.17, z, 0.78, 0.17, 1.27);
  }
  for (const dz of [-0.39, 0.39]) b.box('bronze', x, 0.67, z + dz, 0.8, 0.524, 0.045);
}

export function draw(b, sign) {
  gallery(b);
  for (const s of sides) arch(b, s);
  b.box('earth', 0, 6.6, 0.86, 6.48, 0.27, 0.22);
  for (let i = -29; i <= 29; i++)
    b.wall(clay(i), [i * 0.109 - 0.048, 0.986], [i * 0.109 + 0.048, 0.986], 6.61, 0.26);
  b.box('stoneRose', 0, 6.87, 0, 6.79, 0.13, 2.06);
  b.box('bronze', 0, 6.8, 0, 6.58, 0.08, 1.74);
  shaft(b, -3.48, 8.67);
  shaft(b, 3.48, 6.27);
  shaft(b, -6.54, 6.92);
  shop(b);
  handcart(b);
  b.box('bronze', 0, 5.82, 0.87, 2.71, 0.68, 0.16);
  sign(0, 6.16, 0.97, 2.6, 0.59, site.fa, site.name, '#183e62', '#fff1be');
  sign(-5.16, 3.45, 1.024, 2.64, 0.54, 'بازار دروازه نو', 'Darvaze No Bazaar', '#155458', '#fff1da');
  b.box('patina', 2.59, 1.36, 0.88, 0.49, 0.54, 0.14);
  b.quad('patina', [2.345, 1.9, 0.95], [2.835, 1.9, 0.95], [2.65, 2.02, 0.95], [2.53, 2.02, 0.95]);
  sign(2.59, 1.64, 0.965, 0.46, 0.23, 'ثبت ملی ۱۰۹۶', 'Heritage No. 1096', '#49372a', '#ffe4ac');
}
