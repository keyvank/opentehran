// OpenTehran scene.pack: 76 × 24 m tower on the longer podium facing the Fatemi slip road.
// https://en.wikipedia.org/wiki/Laleh_International_Hotel — 1971 Inter-Continental, rooftop dining.
// https://www.eghamat24.com/TehranHotels/LalehHotel.html — photos 28, 32, 18, 13.
// Bay depths, roof screens, planting and walk-in lobby are approximate; tulip inlay is interpretive.
const ribs = [-37.5, -25, -12.5, -5, 5, 12.5, 25, 37.5, 50, 62.5];
const planters = [-32, -19, -8, 8, 17, 30, 43, 56];
const sides = [-1, 1];
export const site = {
  name: 'Laleh International Hotel', fa: 'هتل بین‌المللی لاله', kind: 'hotel',
  x: -562, z: -1692, angle: 2.733, level: true,
  arrival: [-31, 45.5, 0.378], aim: [-3, 14],
  caption: 'Fatemi Street · Follow the red runner between the brass columns of the former Inter-Continental.',
  aliases: 'Laleh Hotel Tehran InterContinental Inter-Continental Hejab هتل لاله تهران اینترکنتیننتال خیابان فاطمی',
  lots: [[12, -3, 51, 22]],
  solids: [
    [12.5, -12.5, 50, 12.5], [-25, 7.25, 12.5, 7.25], [37.5, 7.25, 25, 7.25],
    ...ribs.map(x => [x, 15.55, 0.27, 1.25]),
    ...planters.map(x => [x, 15.53, 1.8, 0.64]),
    ...sides.flatMap(s => [[7.1 * s, 14.5, 5.35, 0.12], [5 * s, 30.9, 0.34, 1.5],
      [4 * s, 4.2, 0.68, 0.68], [4 * s, 10.8, 0.68, 0.68]]),
    [-10.6, 7.5, 1.9, 3.4], [11.4, 7.5, 1, 3], [14, 33, 2.5, 1.4],
  ],
};

// Extrude a four-corner section in the YZ plane for the folded concrete fins.
function blade(b, key, x, w, section) {
  const face = s => section.map(([z, y]) => [x + s * w / 2, y, z]);
  const l = face(-1), r = face(1);
  b.quad(key, ...l);
  b.quad(key, ...r);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    b.quad(key, l[i], r[i], r[j], l[j]);
  }
}

function tower(b) {
  // Two recessed rooms to each structural bay. The vertical panel joints
  // run through the deep horizontal aprons, interrupted by doubled fins.
  b.box('glass', 0, 8, 0, 75, 35.9, 21.6);
  for (let i = -10; i <= 10; i++) {
    const x = 3.75 * i;
    b.box('stoneRose', x, 8, 0, 1.37, 31.5, 22.25);
    if (i % 2) continue;
    b.box('carved', x, 8, 0, 0.52, 31.6, 24.2);
    for (const s of sides) {
      b.box('cast', x, 8, s * 12.12, 0.075, 31.4, 0.06);
      blade(b, 'carved', x, 0.52, [[10 * s, 39], [12.1 * s, 39], [15.3 * s, 44.9], [10 * s, 44.9]]);
    }
  }
  for (const s of sides) {
    b.box('porcelain', 37.9 * s, 8, 0, 0.72, 36.2, 22);
    b.box('carved', 38.3 * s, 8, -0.5, 0.58, 34.8, 8);
    for (let row = 0; row < 10; row++) {
      const y = 8 + row * 3.15;
      b.box('stoneRose', 0, y, 11.25 * s, 75, 1.46, 1.26);
      b.wall('porcelain', [-37.5, 11.91 * s], [37.5, 11.91 * s], y, 1.46, 20, 0.25);
      b.floor('cast', 0, 11.3 * s, 75, 1.17, y - 0.01);
      for (let i = 0; i < 20; i++) {
        const x = (i - 9.5) * 3.75, n = (i * 43 + row * 31 + i * row + s) % 23;
        const pane = (key, a, w, h, z) => b.wall(key, [x + a, z * s], [x + a + w, z * s], y + 1.46, h);
        pane(n === 2 ? 'goldLight' : n < 6 ? 'steel' : 'slate', -1.19, 2.38, 1.69, 10.83);
        if (n % 3 === 0) pane('ivory', -1.19, 0.38 + n * 0.023, 1.68, 10.86);
        for (const k of sides) pane('iron', k * 0.39 - 0.03, 0.06, 1.69, 10.91);
      }
    }
    // Glazed dining gallery behind a perforated bronze screen and flared crown.
    b.box('ivory', 0, 39.5, 11.48 * s, 75.6, 0.6, 2);
    b.box('bronze', 0, 40.1, 12.2 * s, 75, 0.18, 0.22);
    b.floor('cast', 0, 12.9 * s, 75, 4.3, 43.9);
    for (let i = 0; i < 60; i++) {
      const x = i * 1.25 - 37.5, z = 12.2 * s;
      b.wall(i % 7 ? 'cast' : 'light', [x, z], [x + 0.11, z], 40.2, 2.14);
      for (const k of sides) {
        const a = x + (k === 1 ? 0 : 1.25), d = a + 1.25 * k;
        b.quad('bronze', [a, 40.2, z], [d, 42.24, z], [d, 42.38, z], [a, 40.34, z]);
      }
    }
  }
  b.box('carved', 0, 43.9, 0, 76.4, 0.72, 30);
  b.box('metal', 0, 44.62, 0, 75, 0.15, 29);
  b.box('porcelain', 4, 44.77, -1, 23, 2.4, 10);
}

function entrance(b, sign) {
  b.box('carved', 12.5, -3, -12.5, 100, 11, 25);
  b.box('glass', -25, -3, 7.25, 25, 9, 14.5);
  b.box('glass', 37.5, -3, 7.25, 50, 9, 14.5);
  b.box('ivory', 12.5, 6, 7.9, 100, 2, 15.8);
  b.floor('ivory', 12.5, 9.4, 100, 18.8, 6);
  for (const y of [-0.5, 3.7]) b.box('glass', 12.5, y, -25, 99.6, 2.5, 0.24);
  for (let i = 0; i <= 20; i++) {
    const x = i * 5 - 37.5;
    b.box('carved', x, -3, -25.1, 0.43, 10.95, 0.65);
    if (Math.abs(x) > 12.5) b.box('bronze', x, 0, 14.55, 0.12, 6, 0.13);
  }
  // The zig-zag granite lintel folds back into the base of the tower.
  blade(b, 'steel', 12.5, 100, [[14, 6.01], [18.8, 6.01], [16.95, 8.22], [14, 8.22]]);
  b.box('metal', 12.5, 5.88, 18.72, 100, 0.22, 0.23);
  for (const x of ribs) {
    const stone = Math.abs(x) === 5 ? 'iron' : 'carved';
    blade(b, stone, x, 0.54, [[13.9, -1], [15.2, -1], [19.08, 6], [13.9, 6]]);
    blade(b, stone, x, 0.54, [[13.9, 6], [19.08, 6], [17.21, 8.46], [13.9, 8.46]]);
  }
  // Open porte-cochère spanning the original east-west hotel drive.
  b.box('stoneRose', 0, 6.22, 25.2, 10.64, 1.7, 14.4);
  b.floor('ivory', 0, 25.2, 10.64, 14.4, 6.22);
  for (const s of sides) {
    blade(b, 'metal', 5 * s, 0.66, [[28.1, 1], [32.4, 1], [32.4, 7.94], [31.5, 7.94]]);
    for (const y of [6.22, 7.88]) b.box('bronze', 5.31 * s, y, 25.2, 0.12, 0.09, 14.5);
    for (let z = 19; z < 32; z += 1.4) {
      b.box('iron', 4.22 * s, 6.02, z, 0.23, 0.21, 0.26);
      b.floor('light', 4.22 * s, z, 0.19, 0.19, 6);
    }
  }
  sign(-5.38, 7.1, 24.9, 11.9, 1.46, site.fa, 'LALEH INTERNATIONAL HOTEL', '#efd3ad', '#142c59', -Math.PI / 2);
  sign(0, 7.1, 32.46, 8.7, 1.53, site.fa, 'LALEH HOTEL', '#efd3ad', '#142c59', 0);
}

function lobby(b, sign) {
  // Approximate the 7% grade beneath the level building so walking eyes
  // stay above the runner from the threshold to the far chandelier.
  function strip(key, x, w, a, d, lift) {
    const p = (s, z) => [x + s * w / 2, 0.073 * z + lift, z];
    b.quad(key, p(-1, d), p(1, d), p(1, a), p(-1, a), w / 3, (d - a) / 3);
  }
  strip('porcelain', 0, 25, 0, 19.8, 0.18);
  b.box('carved', 0, 0.9, 19.78, 25, 0.73, 0.09);
  strip('cherry', 0, 2.15, 0.2, 16.4, 0.205);
  for (const s of sides) {
    strip('honey', 0.85 * s, 0.12, 0.2, 16.4, 0.217);
    strip('umber', 0.85 * s, 0.054, 0.2, 16.4, 0.228);
    b.wall('clear', [1.75 * s, 14.5], [12.5 * s, 14.5], 0, 6);
    for (const x of [1.75, 3.4, 5, 7.5, 10]) b.box('iron', x * s, 0, 14.5, 0.1, 6, 0.15);
    for (const z of [4.2, 10.8]) {
      const x = s * 4;
      b.disc('iron', x, z, -0.1, 0.64, 0.64, 6.1, 24);
      const p = a => [x + Math.cos(a) * 0.65, z + Math.sin(a) * 0.65];
      for (let i = 0; i < 28; i++) {
        const a = i * Math.PI / 14;
        b.wall(i % 4 ? 'bronze' : 'goldLight', p(a), p(a + 0.104), 0.5, 5.34);
      }
    }
  }
  b.box('iron', 0, 4.19, 14.5, 25, 0.14, 0.18);
  b.wall('clear', [-1.75, 14.5], [1.75, 14.5], 4.3, 1.7);
  for (const [z, r] of [[4.2, 2.4], [10.8, 1.24]]) {
    b.disc('bronze', 0, z, 5.67, r, r, 0.34, 32);
    b.lathe('light', 0, z, 5.7, [[r, 0], [r * 0.86, -0.28], [0, -0.6]], 32);
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI / 12;
      b.box('goldLight', Math.cos(a) * r, 5.55, z + Math.sin(a) * r, 0.06, 0.4, 0.06);
    }
  }
  // Fluted dividers, luminous coves and a tulip (laleh) in brass and red glass.
  b.wall('glass', [-12.5, 0.04], [12.5, 0.04], 0, 6);
  for (const s of sides) {
    for (let i = 0; i < 6; i++) {
      const x = s * (2.1 + 1.82 * i);
      b.box('bronze', x, 0, 0.1, 0.1, 6, 0.2);
      b.box('light', x - s * 0.91, 5.63, 0.18, 1.65, 0.17, 0.05);
    }
    b.quad('goldLight', [0, 2.13, 0.25], [0.8 * s, 2.64, 0.25], [1.32 * s, 4.4, 0.25], [1.11 * s, 2.57, 0.25]);
    b.quad('rose', [0, 2.26, 0.23], [0.65 * s, 2.85, 0.23], [0.71 * s, 3.47, 0.23], [0, 4.63, 0.23]);
    b.quad('bronze', [0, 1.1, 0.25], [0.65 * s, 1.38, 0.25], [1.45 * s, 2.17, 0.25], [0.36 * s, 1.79, 0.25]);
  }
  b.box('honey', 0, 0.74, 0.22, 0.085, 1.53, 0.08);
  b.box('slate', -9.4, 0.1, 7.5, 1.2, 1.75, 6.5);
  b.box('bronze', -9.4, 1.85, 7.5, 1.43, 0.1, 6.7);
  for (const z of [5.4, 7.5, 9.6]) {
    b.box('iron', -9.66, 1.95, z, 0.08, 0.37, 0.62);
    b.box('goldLight', -10.4, 5.2, z, 0.44, 0.12, 1.92);
    b.box('bronze', -10.4, 5.32, z, 0.5, 0.68, 1.98);
  }
  b.wall('carved', [12.48, 3.7], [12.48, 11.3], 0, 6);
  sign(-12.42, 3.7, 7.5, 4.5, 0.94, 'پذیرش', 'RECEPTION', '#22232a', '#ffdfa1', Math.PI / 2);
  b.box('cherry', 11.5, 0.2, 7.5, 1.9, 1.05, 6);
  b.box('cherry', 12, 1.25, 7.5, 0.64, 0.62, 6);
}

export function draw(b, sign) {
  tower(b);
  entrance(b, sign);
  lobby(b, sign);
  for (const x of planters) {
    b.box('carved', x, 0.55, 15.53, 3.6, 1.22, 1.27);
    b.box('leaf', x, 1.77, 15.53, 3.32, 0.54, 1.07);
    b.rod('bronze', [x, 2.2, 15.53], [x, 2.66, 15.53], 0.06);
    b.ball('light', x, 2.83, 15.53, 0.21, 0.21, 0.21, 7);
  }
  b.disc('carved', 14, 33, 1.9, 2.5, 1.4, 1, 20);
  b.disc('leaf', 14, 33, 2.9, 2.3, 1.23, 0.25, 20);
  for (const x of [13, 14, 15]) {
    const h = x === 14 ? 4.6 : 3.2;
    b.rod('umber', [x, 3, 33], [x, 4.5, 33], 0.09);
    b.lathe('leaf', x, 33, 3.42, [[0.08, 0], [0.52, 0.5], [0.46, h * 0.56], [0, h]], 16, 1, 0.21);
  }
  for (let i = 0; i < 24; i++) {
    const t = i * Math.PI / 12;
    b.disc(i % 3 ? 'rose' : 'honey', 14 + 2 * Math.cos(t), 33 + Math.sin(t), 3.12, 0.13, 0.12, 0.17, 6);
  }
}
