// search.gz / scene.pack: hotel on Khodami, long podium and the two edges of the drop-off.
// https://tehran.homahotels.com/ — garden elevation and 16-storey profile.
// https://homahotels.com/tor/homa4/index.htm?media-index=153 — entrance and reception.
// Fold depths, floor heights and the layout behind the open sliders are approximations.
export const site = {
  name: 'Homa Hotel Tehran', fa: 'هتل هما تهران', kind: 'hotel',
  x: 493, z: -6863, angle: -2.496, level: true, arrival: [0, 35, 0.365],
  caption: 'Khodami Street · Walk under the Homa emblem to the blue sofas and brass-inlaid lobby floor.',
  aliases: 'Tehran Homa Hotel Khoddami Sheraton هتل شرایتون خیابان خدامی',
  lots: [[18, -4, 51, 15.5], [57, 15, 12, 4]],
  solids: [
    [18, -12.75, 51, 6.25], [-21.5, 0.5, 11.5, 7], [39.5, 0.5, 29.5, 7],
    [-18.5, 9.25, 14.5, 1.75], [36.5, 9.25, 32.5, 1.75], [57, 15, 12, 4],
    [-2.8, 7.5, 1.2, 0.1], [2.8, 7.5, 1.2, 0.1], [8.4, 0, 1.6, 5.3],
    [-6.7, 0, 1.8, 2.45], [-4, -3, 0.46, 0.46], [-4, 3, 0.46, 0.46],
    [-4, -2.1, 0.3, 0.3], [-4, 2.1, 0.3, 0.3],
    [-12, 11.6, 7.5, 0.56], [12, 11.6, 7.5, 0.56], [-5, 19.55, 2.3, 1.15], [5, 19.55, 2.3, 1.15],
  ],
};

function tower(b) {
  b.box('ivory', 0, 9.3, -8, 39, 41.5, 19);
  for (const s of [-1, 1]) {
    b.box('carved', s * 19.45, 9.3, -8, 0.9, 41.5, 20.6);
    // The stone and glazing face opposite ways. Reverse the sawtooth every floor.
    for (let j = 0; j < 13; j++) for (let i = 0; i < 19; i++) {
      const y = 9.3 + j * 3.1, pane = (i + j) % 2, x = i * 2 - 19;
      const p = (t, h, d = 0) => [x + 2 * t, y + h, -8 + s * (9.67 + 0.56 * (pane ? t : 1 - t) + d)];
      const panel = (key, a, c, low, high, d) =>
        b.quad(key, p(a, low, d), p(c, low, d), p(c, high, d), p(a, high, d));
      panel(pane ? 'white' : 'stoneRose', 0, 1, 0, 2.84, 0);
      panel('ivory', 0, 1, 2.84, 3.1, 0.015);
      b.quad('cast', p(0, 0), p(1, 0), p(1, 0, -0.75), p(0, 0, -0.75));
      if (!pane) continue;
      const k = (11 * i + 7 * j) % 17;
      panel(k === 1 ? 'goldLight' : k < 5 ? 'metal' : 'glass', 0.045, 0.955, 1.04, 2.75, 0.026);
      panel('slate', 0.045, 0.955, 0.08, 0.95, 0.026);
      if (s > 0) panel('steel', 0.48, 0.52, 1.01, 2.77, 0.05);
    }
    b.wall('glass', [-19.8, -8 + s * 9.7], [19.8, -8 + s * 9.7], 50.8, 2.55);
    for (let i = -16; i <= 16; i++)
      b.box('ivory', i * 1.2, 50.8, -8 + s * 9.76, 0.12, 2.55, 0.17);
  }
  b.box('stoneRose', 0, 49.65, -8, 40, 0.78, 20.3);
  b.box('ivory', 0, 50.38, -8, 40.2, 0.42, 20.5);
  b.box('steel', 0, 50.8, -8, 39.55, 2.5, 19.3);
  b.box('ivory', 0, 53.28, -8, 40.7, 0.95, 21);
  b.box('metal', 0, 54.23, -8, 24, 0.95, 7);
  for (const x of [-7, -6, 3, 9]) b.rod('steel', [x, 55, -8], [x, x === 3 ? 61 : 57, -8], 0.09, 0.035);
}

function entrance(b, sign) {
  // Cantilevered barrel skylight over the car lane; the fascia carries the Homa emblem.
  for (let i = 0; i < 8; i++) {
    const arc = (u, z, h) => [u - 4, 4.77 + h + 0.58 * Math.sin(u * Math.PI / 8), z];
    b.quad('clear', arc(i, 11, 0), arc(i + 1, 11, 0), arc(i + 1, 18.5, 0), arc(i, 18.5, 0));
    for (const z of [11.2, 13.6, 16, 18.4])
      b.quad('steel', arc(i, z, 0), arc(i + 1, z, 0), arc(i + 1, z, -0.31), arc(i, z, -0.31));
  }
  b.box('steel', 0, 4.48, 18.6, 12, 1.35, 0.58);
  b.floor('metal', 0, 18.6, 12, 0.58, 4.48);
  for (const s of [-1, 1]) {
    b.box('steel', 5 * s, 4.48, 14.7, 2, 0.68, 7.4);
    b.floor('metal', s * 5, 14.7, 2, 7.4, 4.48);
    for (const z of [11.7, 13.3, 14.9, 16.5, 18.1]) b.floor('light', s * 5, z, 0.27, 0.27, 4.46);
    for (const x of [1, 5.15]) b.box('iron', s * x, 4.48, 18.9, 0.032, 1.35, 0.035);
    sign(s * 3.08, 5.16, 18.93, 4.08, 1.27, s < 0 ? 'HOMA HOTEL' : 'هتل هما', '', '#bdc5cc', '#121a3b', 0);
  }
  const bird = (...points) => b.quad('cobalt', ...points.map(([x, h]) => [x, 5.18 + h, 18.94]));
  const rim = (i, r) => [0.83 * r * Math.cos(i * 0.18), 0.57 * r * Math.sin(i * 0.18)];
  for (let i = -3; i < 21; i++) bird(rim(i, 1), rim(i + 1, 1), rim(i + 1, 0.9), rim(i, 0.9));
  bird([-0.34, 0.27], [-0.16, 0.18], [-0.12, -0.11], [-0.39, 0.02]);
  bird([-0.34, -0.04], [-0.05, -0.04], [0.1, -0.55], [-0.28, -0.31]);
  for (let j = 0; j < 3; j++) {
    const y = 0.27 - j * 0.12, x = 0.54 - j * 0.08;
    bird([-0.12, y - 0.17], [0.18, y], [x, y + 0.04], [x - 0.08, y - 0.06]);
  }
  // A pair of three-arm cast standards, short palms and the stepped crossing island.
  for (let i = 0; i < 3; i++) b.box('porcelain', 0, -1, 19.55, 5.4, 1.84 + i * 0.09, 2.3 - i * 0.52);
  for (const s of [-1, 1]) {
    const x = s * 5.96, z = 20.18, palm = s * 4.05;
    b.box('carved', s * 5, -1, 19.55, 4.6, 2.03, 2.3);
    b.floor('leaf', s * 5, 19.55, 4.28, 2, 1.04);
    b.rod('earth', [palm, 1, 19.3], [palm, 2.55, 19.3], 0.18, 0.11);
    for (let j = 0; j < 13; j++) {
      const f = (r, h, a) => [palm + r * Math.cos(j * 2.4 + a), h, 19.3 + r * Math.sin(j * 2.4 + a)];
      b.quad('leaf', f(0, 2.46, 0), f(0.7, 3, -0.29), f(1.47, 2.38 + j * 0.06, 0), f(0.7, 3, 0.29));
    }
    b.lathe('iron', x, z, 1, [[0.35, 0], [0.23, 0.7], [0.11, 1], [0.075, 3.92], [0.01, 4.18]], 9);
    for (const y of [1.73, 2.95, 4.6]) b.disc('bronze', x, z, y, 0.15, 0.15, 0.09, 9);
    for (let i = 0; i < 3; i++) {
      const arm = (d, h) => [x + d * Math.cos(i * 2.094), h, z + d * Math.sin(i * 2.094)];
      const [u, , v] = arm(0.94, 0);
      b.rod('iron', arm(0, 4.08), arm(0.24, 4.74), 0.046);
      b.rod('iron', arm(0.24, 4.74), arm(0.62, 4.99), 0.046);
      b.rod('bronze', arm(0, 4.73), arm(0.62, 4.99), 0.023);
      b.rod('bronze', arm(0.62, 4.99), arm(0.94, 4.84), 0.042);
      b.lathe('iron', u, v, 4.55, [[0.25, 0], [0.19, 0.13], [0.04, 0.31]], 8);
      b.lathe('light', u, v, 4.56, [[0.02, -0.11], [0.22, 0]], 8);
    }
  }
}

function lobby(b, sign) {
  // Dark marble and brass joints follow the gentle grade through the doors.
  const tile = (key, x, z, w, d, h) => {
    const p = (u, v) => [u, 0.16 + 0.018 * u + 0.032 * v + h, v];
    b.quad(key, p(x, z), p(x + w, z), p(x + w, z + d), p(x, z + d));
  };
  tile('metal', -10, -6.5, 20, 14, 0);
  for (let i = -9; i <= 9; i++) tile('bronze', i, -6.5, 0.026, 14, 0.008);
  for (let i = -6; i <= 7; i++) tile('bronze', -10, i, 20, 0.026, 0.012);
  b.box('porcelain', 0, -1.5, 11.88, 8, 1.94, 1.34);
  b.quad('steel', [-4, 0.43, 12.5], [4, 0.43, 12.5], [4, 0.632, 12.5], [-4, 0.488, 12.5]);
  tile('slate', -4, 7.5, 8, 5, 0);
  tile('cherry', -1.55, 4, 3.1, 8.5, 0.025);
  for (const x of [-4, 0, 4]) tile('lampPool', x - 1.95, -6.4, 3.9, 4.8, 0.03);
  tile('lampPool', -2.7, 6.75, 5.4, 5.4, 0.04);
  b.floor('ivory', 0, 3, 20, 19, 4.45);
  for (const x of [-8, -5, -2, 2, 5, 8]) for (const z of [-5, -2, 1, 4, 7, 10])
    if (z < 8 || Math.abs(x) < 4) b.floor('fluorescent', x, z, 0.24, 0.24, 4.43);
  for (const s of [-1, 1]) {
    tile('bronze', s * 1.48 - 0.023, 4, 0.046, 8.5, 0.035);
    b.box('glass', s * 4.03, -1, 9.25, 0.15, 5.45, 3.5);
    b.wall('clear', [s * 1.6, 7.5], [s * 4, 7.5], 0.25, 3.9);
    for (const x of [1.6, 2.8, 3.96]) b.box('steel', x * s, 0.22, 7.5, 0.07, 3.9, 0.1);
    b.box('bronze', s * 2.8, 1.45, 7.56, 2.4, 0.06, 0.04);
    b.box('carved', -4, -0.6, s * 3, 0.9, 5.05, 0.9);
    b.box('iron', -4, -0.65, s * 3, 0.94, 1.18, 0.94);
    for (const x of [-4.45, -3.55]) b.box('bronze', x, 0.51, 3 * s + 0.45, 0.045, 3.93, 0.045);
    b.box('bronze', -6.7, -0.4, s * 1.95, 3.5, 0.69, 0.96);
    b.box('trainBlue', -6.7, 0.26, 2.29 * s, 3.5, 0.85, 0.27);
    for (let i = -1; i <= 1; i++) b.box('enamelBlue', -6.7 + i * 1.15, 0.27, s * 1.85, 1.12, 0.24, 0.82);
    // Broad leaves in the porcelain pots beside the brass-trimmed piers.
    const z = 2.1 * s;
    b.lathe('porcelain', -4, z, -0.07, [[0.21, 0], [0.31, 0.52], [0.33, 0.58]], 10);
    for (let j = 0; j < 11; j++) {
      const p = (a, r, h) => [-4 + r * Math.cos(a), h, z + r * Math.sin(a)];
      const a = 2.4 * j;
      b.quad('leaf', p(a, 0.04, 0.46), p(a + 0.33, 0.27, 0.86),
        p(a, 0.5, 0.57 + j * 0.05), p(a - 0.33, 0.27, 0.86));
    }
  }
  b.box('steel', 0, 3.48, 7.5, 8, 0.97, 0.24);
  b.box('bronze', -6.7, -0.12, 0, 1.47, 0.54, 0.46);
  b.box('glass', -6.7, 0.42, 0, 2, 0.09, 0.8);
  b.wall('earth', [-10, -6.46], [10, -6.46], -1, 5.45);
  b.box('patina', 0, 3.88, -6.18, 19.96, 0.55, 0.56);
  b.floor('goldLight', 0, -5.97, 19.9, 0.09, 3.87);
  for (const x of [-4, 0, 4]) {
    b.box('bronze', x, -0.5, -6.37, 2.24, 3.44, 0.18);
    for (const s of [-1, 1]) b.box('steel', x + s * 0.48, -0.5, -6.26, 0.93, 3.2, 0.1);
    b.box('goldLight', x, 2.78, -6.22, 0.23, 0.09, 0.05);
  }
  b.box('umber', 7.4, -0.5, 0, 1.1, 1.95, 10.6);
  b.box('goldLight', 6.83, 0.76, 0, 0.06, 0.24, 10.6);
  for (let i = -10; i <= 10; i++) {
    const band = (t, r) => [6.79, 0.88 + 0.15 * r * Math.sin(t), i / 2 + 0.24 * r * Math.cos(t)];
    for (let j = 0; j < 8; j++) {
      const a = j * Math.PI / 4, c = a + Math.PI / 4;
      b.quad('bronze', band(a, 1), band(c, 1), band(c, 0.82), band(a, 0.82));
    }
  }
  b.box('glass', 7.4, 1.45, 0, 1.32, 0.1, 10.8);
  b.box('carved', 8.3, 3.25, 0, 3.6, 1.21, 11);
  b.floor('light', 8.4, 0, 3.4, 10.7, 3.24);
  sign(6.46, 3.8, 0, 4.4, 0.94, 'پذیرش', 'RECEPTION', '#47322a', '#ffdb91', -Math.PI / 2);
  for (const z of [-3.6, 0, 3.6]) {
    b.box('iron', 7.7, 1.55, z, 0.09, 0.54, 0.8);
    b.box('bronze', 9.82, 1.6, z, 0.26, 1.4, 2.67);
    for (let i = -2; i <= 2; i++) b.box('umber', 9.65, 1.7, z + 0.49 * i, 0.1, 1.2, 0.41);
  }
}

export function draw(b, sign) {
  // Podium wrapped around the walk-in reception and extending to the west.
  for (const [x, z, a, d] of site.solids.slice(0, 6)) b.box('ivory', x, -2.8, z, 2 * a, 7.25, 2 * d);
  b.box('carved', 18, 4.45, -4, 102, 4.85, 30);
  b.box('ivory', 57, 4.45, 15, 24, 4.85, 8);
  for (const [x, w, z] of [[-18.5, 29, 11], [24.5, 41, 11], [57, 24, 19]]) {
    b.box('glass', x, 3.39, z + 0.04, w, 0.77, 0.1);
    b.box('metal', x, 4.16, z + 0.2, w, 0.33, 0.48);
    b.box('glass', x, 5.56, z + 0.04, w, 2.67, 0.14);
    for (let i = -w / 2 + 0.4; i < w / 2; i += 1.64) {
      const u = x + i;
      b.wall('carved', [u, z + 0.08], [u + 0.38, z + 0.89], 5.04, 3.76);
      b.box('ivory', u, 3.37, z + 0.14, 0.095, 0.8, 0.12);
    }
  }
  for (const y of [-0.3, 4.93]) b.wall('glass', [-32, -19.08], [68, -19.08], y, 3.82);
  for (let x = -32; x <= 68; x += 2.5) b.box('ivory', x, -1.8, -19.14, 0.19, 10.96, 0.34);
  for (const s of [-1, 1]) {
    b.box('porcelain', s * 12, -1, 11.6, 15, 2.06, 1.12);
    b.box('leaf', s * 12, 1.06, 11.6, 14.85, 0.24, 1);
    for (let i = 0; i < 5; i++) {
      const x = s * (5.9 + 3 * i);
      b.rod('earth', [x, 1.27, 11.58], [x, 2, 11.58], 0.08);
      b.lathe('leaf', x, 11.58, 1.68, [[0.12, 0], [0.68, 0.24], [0.55, 0.94], [0.03, 1.14]], 8);
      for (let j = -2; j <= 2; j++) b.disc(j % 2 ? 'rose' : 'white', x + j * 0.53, 11.93, 1.27, 0.13, 0.12, 0.16, 5);
    }
  }
  tower(b);
  entrance(b, sign);
  lobby(b, sign);
}
