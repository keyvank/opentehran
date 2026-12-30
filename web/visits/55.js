// https://www.flytoday.ir/blog/tehran-bus-terminals/ — brick gateway, open arcades and branching shades.
// https://safar724.com/terminal/tehran-beyhaghi-argentina — terminal location and intercity services.
// OpenTehran ترمینال بیهقی (1670,-4184), scene.pack: use the two southern platform strips.
// Gate placement on the western approach, bay fittings and coach liveries are approximations.
const sides = [-1, 1];
const piers = [-2, -8, -14, -20, -26, -32, -38, -44, -50, -56, -62];
const shades = [-10, -26, -42, -58];
const coaches = [[-14.8, -7, 'orange'], [-19.2, -13, 'teal'], [14.2, -7.4, 'trainBlue']];

export const site = {
  name: 'Beyhaghi Intercity Bus Terminal', fa: 'پایانه مسافربری بیهقی', kind: 'metro',
  x: 1694, z: -4183.5, angle: Math.PI / 2 - 0.045, arrival: [0, 18.6, 0.083],
  caption: 'Argentina Square · Walk through the brick arch to the coach platforms',
  aliases: 'Beyhaqi Beihaghi Beyhaghi Bus Terminal Arjantin Argentina ترمینال آرژانتین پایانه و پارک سوار بیهقی',
  lots: [[0, -30, 6, 39], [-17.8, -30, 5, 39]],
  solids: [
    ...sides.flatMap(s => [[s * 4.88, 0.14, 1.2, 1.57],
      ...piers.map(z => [s * 4.92, z, 0.72, 0.71])]),
    ...shades.map(z => [0, z, 0.21, 0.21]),
    ...coaches.map(([x, z]) => [x, z, 1.31, 6]),
    [-17.8, -46, 4.3, 21],
  ],
};

// Half-ellipse in the supplied wall plane. Depth 0 = public face, 1 = back.
function arch(b, p, radius, rise, trim, top, n) {
  const point = (i, d, r = 0) => {
    const t = i * Math.PI / n;
    return p((radius + r) * Math.cos(t), 0.8 + (rise + r) * Math.sin(t), d);
  };
  const edge = (i, d) => p((radius + trim) * Math.cos(i * Math.PI / n), top, d);
  for (let i = 0; i < n; i++) {
    for (const d of [0, 1]) {
      b.quad('brick', point(i, d, trim), point(i + 1, d, trim), edge(i + 1, d), edge(i, d));
      b.quad('stoneRose', point(i, d), point(i + 1, d), point(i + 1, d, trim), point(i, d, trim));
    }
    b.quad('brick', point(i, 0), point(i, 1), point(i + 1, 1), point(i + 1, 0));
    if (n > 12) b.quad('earth', point(i, -0.006), point(i + 0.08, -0.006),
      point(i + 0.08, -0.006, trim), point(i, -0.006, trim));
  }
}

function gateway(b, sign) {
  // Counter the crossfall at the lintel; the plinth steps down to the pavement.
  const p = (x, y, d) => [x, y + x * 0.062, 0.6 - 2 * d];
  const panel = (key, a, c, y, h, d) =>
    b.quad(key, p(a, y, d), p(c, y, d), p(c, y + h, d), p(a, y + h, d));
  arch(b, p, 3.7, 3.18, 0.52, 6.7, 68);
  for (const s of sides) {
    for (const d of [0, 1]) {
      panel('brick', 4.22 * s, 6 * s, 0.8, 5.9, d);
      panel('carved', 3.7 * s, 6 * s, -0.6, 1.4, d);
    }
    for (const x of [3.7 * s, 6 * s]) {
      const h = Math.abs(x) === 6 ? 6.7 : 0.8;
      b.quad('carved', p(x, -0.6, 0), p(x, h, 0), p(x, h, 1), p(x, -0.6, 1));
    }
    for (let y = 0.94; y < 6.7; y += 0.14) {
      const edge = 4.22 * Math.sqrt(Math.max(0, 1 - ((y - 0.8) / 3.7) ** 2));
      panel('earth', s * edge, s * 6, y, 0.012, -0.003);
    }
    const u = s * 5.62;
    panel('cobalt', u - 0.21, u + 0.21, 0.8, 5.5, -0.014);
    for (let j = 0; j < 14; j++) {
      const y = 1 + j * 0.39;
      b.quad(j % 2 ? 'jade' : 'ivory', p(u, y + 0.19, -0.02), p(u + 0.18, y, -0.02),
        p(u, y - 0.19, -0.02), p(u - 0.18, y, -0.02));
      panel('teal', u - 0.055, u + 0.055, y - 0.055, 0.11, -0.023);
    }
    b.box('bronze', 4.91 * s, 2.65 + s * 0.3, 0.72, 0.24, 0.78, 0.25);
    b.box('goldLight', 4.91 * s, 2.76 + s * 0.3, 0.84, 0.17, 0.56, 0.07);
    b.floor('lampPool', 4.91 * s, 1.4, 5, 5, 0.16);
  }
  b.quad('slate', p(-6, 6.7, 0), p(6, 6.7, 0), p(6, 6.7, 1), p(-6, 6.7, 1));
  panel('slate', -6, 6, 6.61, 0.1, -0.008);
  panel('bronze', -3.94, 3.94, 4.72, 1.74, -0.03);
  sign(0, 5.59, 0.68, 7.75, 1.61, site.fa, 'BEYHAGHI BUS TERMINAL', '#783622', '#ffdf81');
  sign(0, 5.44, -1.43, 6.4, 1.34, 'خروج به میدان آرژانتین', 'Exit · Argentina Square', '#09565b', '#fffadd', Math.PI);
  // Enamel seal on the keystone.
  const ray = (i, r) => p(Math.cos(i * Math.PI / 4) * r, 4.24 + Math.sin(i * Math.PI / 4) * r, -0.04);
  for (let i = 0; i < 8; i++)
    b.quad('teal', ray(0, 0), ray(i - 0.5, 0.22), ray(i, 0.34), ray(i + 0.5, 0.22));
  panel('goldLight', -0.09, 0.09, 4.15, 0.18, -0.05);
}

function waitingArea(b) {
  // Moulded platform seats on one rail, roller bags against the opposite pier.
  b.box('iron', 4.81, 0.44, 1.2, 2.15, 0.1, 0.16);
  for (const x of [4.1, 5.52]) b.box('metal', x, 0.07, 1.2, 0.09, 0.39, 0.42);
  for (let i = 0; i < 4; i++) {
    const x = 4 + 0.54 * i;
    b.box('enamelBlue', x, 0.52, 1.2, 0.5, 0.09, 0.48);
    b.box('trainBlue', x, 0.57, 0.98, 0.5, 0.43, 0.08);
  }
  for (const [x, h, key] of [[-5.31, 0.64, 'teal'], [-4.78, 0.78, 'cherry'], [-4.26, 0.51, 'honey']]) {
    b.box(key, x, 0.21, 1.23, 0.46, h, 0.34);
    b.box('slate', x, 0.21 + h * 0.4, 1.23, 0.47, 0.047, 0.35);
    for (const s of sides) {
      b.box('iron', x + 0.15 * s, 0.09, 1.23, 0.07, 0.13, 0.22);
      b.box('steel', x + 0.09 * s, 0.21 + h, 1.14, 0.024, 0.29, 0.024);
    }
    b.box('iron', x, 0.49 + h, 1.14, 0.21, 0.041, 0.04);
  }
}

function coach(b, x, z, paint) {
  const box = (k, u, y, v, w, h, d) => b.box(k, x + u, y, z + v, w, h, d);
  b.floor('iron', x, z, 2.44, 11.7, 0.078);
  box('white', 0, 0.37, -0.13, 2.52, 1.31, 11.74);
  box('white', 0, 0.59, 5.87, 2.52, 0.53, 0.27);
  box('glass', 0, 1.68, -0.12, 2.5, 1.66, 11.74);
  box(paint, 0, 3.34, -0.12, 2.53, 0.2, 11.76);
  box('steel', 0, 3.54, -1.4, 1.89, 0.22, 4.5);
  box(paint, 0, 0.36, 0, 2.55, 0.24, 12.02);
  b.quad('glass', [x - 1.25, 1.11, z + 6.03], [x + 1.25, 1.11, z + 6.03],
    [x + 1.25, 3.35, z + 5.76], [x - 1.25, 3.35, z + 5.76]);
  box('iron', 0, 0.68, 6, 1.34, 0.31, 0.06);
  box('lemon', 0, 0.48, 6.04, 0.49, 0.14, 0.035);
  box('slate', 0, 2.94, 5.86, 1.76, 0.32, 0.05);
  box('goldLight', 0, 3.08, 5.9, 1.38, 0.045, 0.015);
  for (const s of sides) {
    const side = (y, v) => [x + s * 1.272, y, z + v];
    b.quad('slate', side(1.11, 5.73), side(1.11, 6.03), side(3.35, 5.76), side(3.35, 5.73));
    b.rod('steel', side(1.11, 6.03), side(3.35, 5.76), 0.043);
    b.quad(paint, side(0.61, -5.9), side(0.84, 4.2), side(1.02, 4.2), side(1.65, -5.9));
    for (let i = 0; i < 7; i++) box('slate', s * 1.253, 1.68, -5.08 + i * 1.55, 0.05, 1.66, 0.07);
    for (const v of [-2.4, -0.8, 0.8, 2.4]) {
      box('metal', s * 1.275, 0.61, v, 0.012, 1.06, 0.025);
      if (v > -2) box('iron', s * 1.29, 1.48, v - 0.8, 0.03, 0.06, 0.27);
    }
    for (const v of [-3.68, 3.34]) {
      const axle = u => [x + s * u, 0.59, z + v];
      b.rod('iron', axle(1.12), axle(1.36), 0.54, 0.54, 14);
      b.rod('iron', axle(1.36), axle(1.38), 0.54, 0.3, 14);
      b.rod('steel', axle(1.38), axle(1.44), 0.3, 0, 14);
    }
    box('fluorescent', 0.97 * s, 0.76, 6.02, 0.39, 0.14, 0.08);
    box('red', 1.13 * s, 0.75, -6.02, 0.16, 0.58, 0.06);
    box('iron', 1.34 * s, 2.89, 5.59, 0.47, 0.08, 0.12);
    box(paint, 1.53 * s, 2.39, 5.59, 0.16, 0.53, 0.22);
    b.rod('iron', [x + s * 0.15, 1.17, z + 6.06], [x + s * 1.08, 1.46, z + 6.02], 0.022);
  }
  box('glass', -1.27, 0.63, 5.05, 0.04, 2.35, 1.15);
  box('steel', -1.3, 0.63, 5.05, 0.05, 2.35, 0.055);
}

export function draw(b, sign) {
  gateway(b, sign);
  waitingArea(b);
  b.floor('pavers', 0, 18.24, 9.5, 6, 0.095, 3);
  for (let i = -3; i <= 3; i++) b.floor('white', 0, 12 + i * 0.77, 4.3, 0.36, 0.052);
  for (let z = 5; z > -68; z -= 6) {
    b.floor('pavers', 0, z, 12, 6, 0.095, 3);
    b.floor('porcelain', 0, z, 8, 6, 0.11, 3);
    for (const s of sides) b.floor('honey', 3.6 * s, z, 0.23, 6, 0.123);
  }
  for (const s of sides) {
    for (let i = 0; i < 7; i++) b.box(i % 2 ? 'teal' : 'white', s * 5.9, 0, 1.5 + i, 0.2, 0.18, 1);
    const x = 5.2 * s;
    b.box('earth', x, 3.55, -32, 0.77, 0.12, 61);
    for (const z of piers) {
      b.box('brick', x, 0.08, z, 0.62, 3.47, 1);
      b.box('carved', x, 0.05, z, 0.7, 0.75, 1.1);
      b.box('slate', 4.61 * s, 0.1, z, 0.79, 0.47, 1.43);
      if (z % 12 === -2) b.tree(4.61 * s, z, 2.1, 'cypress', 0.56);
      else b.box('bronze', 4.61 * s, 0.57, z, 0.83, 0.08, 1.5);
      if (z !== -62) arch(b, (u, y, d) => [x + s * (d - 0.5) * 0.62, y, z - 3 + u],
        2.31, 2.19, 0.19, 3.55, 10);
    }
  }
  // Y-braced steel sunshades down the pedestrian spine.
  for (const z of shades) {
    b.box('iron', 0, 0, z, 0.23, 4.04, 0.23);
    b.box('slate', 0, 4.02, z, 4.9, 0.15, 5);
    b.floor('steel', 0, z, 4.9, 5, 4.02);
    for (const s of sides) {
      for (const t of sides) b.rod('iron', [0, 2.12, z], [s * 2.24, 4.03, z + t * 2.27], 0.082);
      b.box('light', 1.74 * s, 3.93, z, 0.12, 0.1, 3.45);
    }
    b.floor('lampPool', 0, z, 8, 8, 0.14);
  }
  b.box('iron', 0, 2.93, -7.57, 3.86, 1.1, 0.18);
  sign(0, 3.48, -7.45, 3.75, 0.98, 'ورود مسافران', 'Arrivals', '#164473', '#fffbee');

  // Platform waiting room facing the northern coach lane.
  b.box('brick', -17.8, -0.4, -46, 8.6, 4.5, 42);
  b.box('glass', -17.8, 0.74, -45.97, 8.7, 2.56, 42.07);
  b.box('teal', -17.8, 3.62, -45.4, 9.7, 0.37, 44);
  b.box('slate', -17.8, 0, -24.9, 3.5, 3.12, 0.2);
  for (const x of [-19.45, -17.8, -16.15]) b.box('steel', x, 0, -24.77, 0.09, 3.14, 0.1);
  b.box('fluorescent', -17.8, 3.4, -24.88, 3.55, 0.1, 0.28);
  for (let z = -25; z >= -67; z -= 3) {
    b.box('ivory', -13.4, 0.05, z, 0.2, 3.58, 0.18);
    b.box('light', -13.21, 3.47, z, 0.18, 0.13, 1.1);
  }
  for (const [x, z, paint] of coaches) {
    for (const s of sides) b.floor('honey', x + s * 1.83, z, 0.12, 13, 0.061);
    coach(b, x, z, paint);
  }
}
