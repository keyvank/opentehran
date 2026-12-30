// https://espinashotels.com/palace/tehran-royal-hall/ — 2,500 seats; north foyer, gallery slide 8.
// https://espinashotels.com/palace/about-palace/ — rounded curtain wall, bridge and skyline.
// OpenTehran scene.pack: separate podium and tower outlines at the Espinas Palace Hotel pin.
// The foyer plan, stepped foundations, ornament and heights are approximations.
export const site = {
  name: 'Tehran Royal Hall · Espinas Palace', fa: 'تهران رویال هال اسپیناس پالاس', kind: 'theater',
  x: -3942, z: -10373, angle: -3.03, level: true,
  arrival: [1.5, 67, 0.215], aim: [0, 34],
  caption: 'Saadat Abad · A glass foyer leads to the 2,500-seat concert hall at Espinas Palace.',
  aliases: 'Talar-e Bozorg Talare Bozorg Tehran Royal Hall Espinas Palace Hotel تالار بزرگ سالن کنسرت هتل اسپیناس پالاس سعادت آباد',
  lots: [[0, -25, 38, 63], [0, 50, 13, 12]],
  solids: [
    [0, -46.5, 37, 36.5], [0, -84, 24, 1], [0, 4.5, 31, 14.5],
    [0, 19.35, 12, 0.35], [-21.5, 23.5, 9.5, 4.5], [21.5, 23.5, 9.5, 4.5],
    [-20.5, 30, 8.5, 2], [20.5, 30, 8.5, 2], [-18.5, 34, 6.5, 2], [18.5, 34, 6.5, 2],
    [-7.5, 36, 4.5, 0.18], [7.5, 36, 4.5, 0.18],
    ...[-11, -4, 4, 11].map(x => [x, 41, 0.54, 0.54]),
    ...[-8, 8].flatMap(x => [[x, 24, 0.64, 0.64], [x, 32, 0.64, 0.64]]),
    ...[-9, 9].flatMap(x => [[x, 48, 1, 1], [x, 57, 1, 1]]),
    ...[-2.65, 2.65].map(x => [x, 45, 0.14, 6]),
    ...[28, 32, 36, 40].flatMap(x => [[x, 31.3, 0.24, 0.24], [x, 34.7, 0.24, 0.24]]),
  ],
};

const { sin, cos, PI } = Math;
function arch(b, key, x, y, z, w, h, lip) {
  const p = (i, d) => [x + (w - d) * cos(PI * i / 8), y + (h - d) * sin(PI * i / 8), z];
  for (let i = 0; i < 8; i++) b.quad(key, p(i, 0), p(i + 1, 0), p(i + 1, lip), p(i, lip));
}

function palace(b, sign) {
  b.box('carved', 0, -6, -46.5, 74, 19, 73);
  b.box('stoneRose', 0, -6, -83, 48, 17, 4);
  for (let x = -20; x <= 20; x += 4) b.wall('glass', [x - 1.4, -85.08], [x + 1.4, -85.08], -5, 14);
  b.box('bronze', 0, 1.8, -85, 17, 0.6, 2.8);
  b.floor('light', 0, -85.6, 16, 1.3, 1.8);
  b.box('ivory', 0, 13, -46.5, 75, 0.55, 74);
  b.box('stoneRose', 0, 13.5, -63, 63, 41, 24);
  b.box('carved', 0, 54.5, -63, 63, 12, 24);
  for (const y of [53.8, 66.5]) {
    b.box('bronze', 0, y, -63, 64, 0.25, 24.7);
    b.box('ivory', 0, y + 0.25, -63, 65, 0.66, 25.6);
  }
  for (const s of [-1, 1]) {
    for (let z = -80; z < -11; z += 4) {
      b.box('glass', 37 * s, 5, z, 0.14, 6.5, 2.15);
      b.box('bronze', 37.1 * s, 8, z, 0.09, 0.13, 2.2);
    }
    const z = -63 + s * 12;
    for (let i = -7; i <= 7; i++) {
      const x = i * 3.78;
      b.box('glass', x, 13.55, z, 2.3, 39.9, 0.2);
      b.box('glass', x, 55, z, 2.3, 9.4, 0.2);
      b.box('ivory', x, 13.6, z + s * 0.14, 0.1, 50.8, 0.1);
      b.box('ivory', x + 1.89, 55, z, 0.72, 11.6, 0.75);
      arch(b, 'glass', x, 64.4, z + s * 0.1, 1.15, 1.15, 1.15);
      arch(b, 'ivory', x, 67.4, z, 3.2, 3.15, 0.3);
      for (let y = 16; y < 64; y += 3)
        b.wall('steel', [x - 1.15, z + s * 0.12], [x + 1.15, z + s * 0.12], y, 0.09);
    }
    for (let y = 15; y < 66; y += 3) b.box('glass', s * 31.5, y, -57, 0.4, 2.3, 4.7);
  }
  b.box('slate', 0, 67.4, -53, 38, 7.6, 0.55);
  sign(0, 72.5, -52.66, 37.6, 4.9, 'هتل اسپیناس پالاس', 'ESPINAS PALACE', '#29333b', '#fff4d7');
  b.lathe('steel', 25, -63, 67.4, [[3, 0], [3, 3], [9, 7]], 16);
  b.disc('iron', 25, -63, 74.4, 10, 10, 0.6, 24);
}

// Keep the roof level across the hillside. Only the walkable strip follows the sampled grade.
const grade = (x, z) => 0.38 - x * (x < 0
  ? 0.112 + 0.044 * Math.min(1, Math.max(0, (z - 23) / 17))
  : 0.144 + 0.04 * Math.min(1, Math.max(0, (z - 42) / 18)));

function forecourt(b) {
  const p = (x, z, h = 0) => [x, grade(x, z) + h, z];
  for (const s of [-1, 1]) {
    for (const [z, v] of [[19, 23], [23, 30], [30, 36], [36, 42], [42, 48], [48, 54], [54, 60], [60, 67]]) {
      const base = z < 42 ? 'porcelain' : 'pavers', rug = z < 54 ? 'cherry' : base;
      let a = 0;
      for (const [key, w] of [[rug, 2.07], [z < 54 ? 'honey' : base, 2.13], [rug, 2.32],
        [base, 6], ['bronze', 6.18], [base, 12]]) {
        const c = w * s;
        b.quad(key, p(a, v), p(c, v), p(c, z), p(a, z), (c - a) / 3, (v - z) / 3);
        a = c;
      }
      b.quad('carved', p(a, z), p(a, v), p(a, v, -0.5), p(a, z, -0.5));
      if (v === 67) b.quad('carved', p(0, v), p(a, v), p(a, v, -0.5), p(0, v, -0.5));
    }
    // Swags of velvet on brass standards along the carpet.
    for (let z = 39; z <= 51; z += 3) {
      const x = 2.65 * s;
      b.lathe('bronze', x, z, grade(x, z), [[0.18,-0.05],[0.18,0.06],[0.04,0.12],[0.04,1],[0.09,1.08],[0,1.16]], 7);
      if (z === 51) break;
      const knot = i => p(x, z + i * 0.75, 0.68 + 0.075 * (i - 2) ** 2);
      for (let i = 0; i < 4; i++) b.rod('cherry', knot(i), knot(i + 1), 0.042, 0.042, 5);
    }
    for (const z of [48, 57]) {
      const x = s * 9, y = grade(x, z);
      b.disc('cast', x, z, y - 0.56, 1, 1, 1.12, 12);
      b.disc('ivory', x, z, y + 0.56, 1.08, 1.08, 0.12, 12);
      b.tree(x, z, z === 48 ? 4.3 : 3.5, 'cypress', y + 0.63);
      const u = s * 6.1, h = grade(u, z);
      b.box('patina', u, h - 0.14, z, 0.25, 1, 0.25);
      b.box('light', u, h + 0.86, z, 0.22, 0.32, 0.22);
      b.box('iron', u, h + 1.18, z, 0.32, 0.07, 0.32);
    }
  }
}

function facade(b, sign) {
  b.box('carved', 0, -7, 4.5, 62, 21, 29);
  b.box('ivory', 0, 10.8, 2, 42, 3.3, 68);
  b.floor('ivory', 0, 27.5, 42, 17, 10.8);
  const roof = x => 17.6 - 0.008 * x * x;
  for (let x = -21; x < 21; x += 3) {
    const p = (x, z, dy = 0) => [x, roof(x) + dy, z];
    b.quad('carved', [x, 14, 36], [x + 3, 14, 36], p(x + 3, 36), p(x, 36));
    b.quad('carved', [x, 14, -32], [x + 3, 14, -32], p(x + 3, -32), p(x, -32));
    b.quad('slate', p(x, 36.4), p(x + 3, 36.4), p(x + 3, -32), p(x, -32));
    b.quad('goldLight', p(x, 36.4, -0.14), p(x + 3, 36.4, -0.14), p(x + 3, 36.4), p(x, 36.4));
    const y = roof(x + 1.5) - 1.8;
    b.box('stoneRose', x + 1.5, 11.35, 36.03, 2.54, y - 11.35, 0.09);
    arch(b, 'stoneRose', x + 1.5, y, 36.08, 1.27, 1.27, 1.27);
    arch(b, 'bronze', x + 1.5, y, 36.12, 1.29, 1.29, 0.1);
    b.box('ivory', x, 11, 36.2, 0.4, roof(x) - 11.12, 0.55);
    if (x % 6 === 0) b.box('goldLight', x, 11.4, 36.49, 0.14, y - 11, 0.1);
  }
  b.box('ivory', 21, 11, 36.2, 0.4, roof(21) - 11.12, 0.55);
  b.box('bronze', 0, 10.85, 36.1, 42.6, 0.32, 0.65);
  b.box('goldLight', 0, 10.94, 36.45, 42.6, 0.1, 0.08);
  for (const s of [-1, 1]) {
    const plinth = s < 0 ? 3.9 : 0;
    b.box('carved', 16.5 * s, -6, 27.5, 9, 6 + plinth, 17);
    b.box('ivory', 12.1 * s, -4, 27.5, 0.28, 14.8, 17);
    b.box('glass', 20 * s, plinth, 19.1, 15, 10.8 - plinth, 0.1);
    for (const x of [13, 16, 19, 22, 25]) b.box('goldLight', s * x, 9.65, 24, 0.08, 0.09, 9);
    const rim = i => i < 8 ? [i * 3 * s, 36] : i === 14 ? [31 * s, 19]
      : [s * (21 + 10 * sin((i - 7) * PI / 12)), 26 + 10 * cos((i - 7) * PI / 12)];
    for (let i = 0; i < 14; i++) {
      const a = rim(i), c = rim(i + 1), [x, z] = a, sill = i < 4 ? -2 : plinth;
      if (i >= 7) {
        b.wall('carved', a, c, -6, 6 + sill);
        b.wall('ivory', a, c, 10.8, 3.3);
        for (const [key, y] of [['porcelain', sill], ['ivory', 10.8], ['slate', 14.1]])
          b.quad(key, [x, y, z], [c[0], y, c[1]], [21 * s, y, c[1]], [21 * s, y, z]);
      }
      const low = i ? sill : 4;
      b.wall('clear', a, c, low, 10.8 - low);
      if (i) b.box('patina', x, sill, z, 0.22, 10.95 - sill, 0.22);
      for (const h of [4, 6.25, 8.5, 10.7]) b.wall('bronze', a, c, h, 0.1);
    }
    for (const x of [4 * s, 11 * s]) {
      const y = grade(x, 41);
      b.box('carved', x, y - 0.38, 41, 1.1, 1, 1.1);
      b.lathe('ivory', x, 41, y, [[0.56, 0.6], [0.4, 0.9], [0.35, 5.55 - y], [0.59, 5.93 - y]], 12, 1, 0.08);
      b.box('bronze', x, 5.9, 41, 1.2, 0.22, 1.2);
    }
  }
  b.box('patina', 0, 6.1, 39, 25, 1.5, 6.2);
  b.floor('goldLight', 0, 39, 25, 6.2, 6.1);
  for (let i = -2; i <= 2; i++) {
    b.floor('cast', 4.8 * i, 39, 4.53, 5.72, 6.07);
    for (const z of [37, 41]) b.floor('light', 4.8 * i, z, 3.9, 0.14, 6.04);
  }
  for (const y of [6.1, 7.57]) b.box('goldLight', 0, y, 39, 25.2, 0.1, 6.4);
  sign(0, 6.88, 42.24, 10.4, 1.55, 'تهران رویال هال', 'TEHRAN ROYAL HALL', '#312033', '#ffe8ac');
}

function foyer(b, sign) {
  b.box('cherry', 0, 5.6, 19.6, 24, 1.32, 1.2);
  for (const y of [5.52, 6.92]) b.box('goldLight', 0, y, 19.7, 24, 0.11, 1.24);
  for (const x of [-9, -4.5, 0, 4.5, 9]) {
    b.box('umber', x, -2, 19.25, 3.25, 6.05, 0.52);
    b.box('bronze', x, -2, 19.52, 0.035, 6.05, 0.03);
    arch(b, 'glass', x, 4.05, 19.51, 1.48, 1.13, 1.13);
    arch(b, 'bronze', x, 4.05, 19.53, 1.63, 1.28, 0.15);
    for (const s of [-1, 1]) {
      b.box('earth', x + 0.78 * s, grade(x, 20) + 0.32, 19.52, 1.06, 3 - grade(x, 20), 0.04);
      b.box('bronze', x + 1.56 * s, -2, 19.55, 0.14, 6.05, 0.2);
      b.box('honey', x + 0.17 * s, grade(x, 20) + 0.7, 19.57, 0.07, 0.82, 0.15);
    }
  }
  sign(0, 6.28, 20.25, 6, 1.18, 'ورودی سالن کنسرت', 'Concert Hall', '#641d29', '#ffedbc');
  for (const x of [-8, 8]) for (const z of [24, 32]) {
    b.box('carved', x, -2, z, 1.2, 12.8, 1.2);
    b.box('bronze', x, -2, z + 0.61, 0.46, 11.8, 0.04);
    for (const y of [9.8, 10.35]) b.box('ivory', x, y, z, 1.56, 0.45, 1.56);
    for (let i = 0; i < 15; i++) arch(b, 'goldLight', x, 0.3 + i * 0.62, z + 0.65, 0.2, 0.42, 0.05);
  }
  // Echo the blue ceiling halo and cascading crystal in the auditorium.
  b.ring('bronze', 0, 27, 10.75, 6.2, 6.2, 0.85, 36);
  b.ring('azure', 0, 27, 10.72, 5.95, 5.95, 0.27, 36);
  b.rod('bronze', [0, 10.8, 27], [0, 6.1, 27], 0.09);
  for (let j = 0; j < 4; j++) {
    const r = 2.45 - j * 0.6, y = 8.8 - j * 0.73, n = 30 - j * 6;
    b.lathe('honey', 0, 27, y, [[r, 0.14], [r, 0], [r - 0.65, -0.59]], n);
    for (let k = 0; k < n; k++) {
      const x = r * cos(2 * PI * k / n), z = 27 + r * sin(2 * PI * k / n);
      b.rod(k % 2 ? 'light' : 'fluorescent', [x, y, z], [x, y - 0.85, z], 0.13, 0.024, 5);
    }
  }
}

export function draw(b, sign) {
  palace(b, sign);
  forecourt(b);
  facade(b, sign);
  foyer(b, sign);
  // West terrace over the downhill side, carried by splayed white piers.
  b.box('ivory', 33, -0.5, 33, 15, 0.5, 3.6);
  b.floor('ivory', 33, 33, 15, 3.6, -0.5);
  for (const z of [31.3, 34.7]) {
    for (let y = 0.28; y < 1.18; y += 0.22) b.box('iron', 33, y, z, 15, 0.06, 0.06);
    for (const x of [28, 32, 36, 40]) {
      b.box('iron', x, 0, z, 0.09, 1.18, 0.09);
      b.box('ivory', x, -7, z, 0.48, 6.5, 0.48);
      for (const s of [-1, 1]) b.rod('ivory', [x, -2, z], [x + s, -0.5, z], 0.19);
    }
  }
}
