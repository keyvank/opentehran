// https://www.openstreetmap.org/#map=19/35.72404/51.39203 — Qezel Qaleh, west hall.
// data/search.gz + scene.pack: 35 × 63 m shed west of the fish market, Hall 3 across its north end.
// Tehran TCI imagery suggests a pale roof with warm margins. Trusses, stalls and signs are interpretations.
const sides = [-1, 1];
const rows = [-22.5, -9, 9, 22.5];
const harvest = ['leaf', 'orange', 'red', 'plum', 'lemon', 'cherry', 'honey'];

export const site = {
  name: 'Qezel Qaleh Fruit & Vegetable Market', fa: 'بازار میوه و تره‌بار قزل قلعه', kind: 'shop',
  x: -721, z: -2667, angle: -0.018, arrival: [0, 44.5, 0.135],
  caption: 'South entrance · Saveh pomegranates and Caspian citrus beneath the trusses',
  aliases: 'Ghezel Ghaleh Qezel Ghaleh Ghezel Ghal’e produce bazaar Amirabad میدان میوه و تره بار قزل‌قلعه',
  lots: [[0, 0, 17.5, 31.5]],
  solids: [[0, -30.8, 17.3, 0.3], ...sides.flatMap(s => [
    [5.1 * s, 32.2, 2.9, 1.4],
    ...sides.map(t => [14.9 * s, 17 * t, 2.4, 14]),
    ...rows.map(z => [5.2 * s, z, 2.6, 5.3]),
  ])],
};

function vault(b) {
  const arch = (i, z, offset = 0) => [2.2 * i, 10.4 - 0.064 * i * i + offset, z];
  for (let i = -8; i < 8; i++) {
    const j = i + 1;
    const skin = i < -6 || i >= 6 ? 'red' : i === -1 || i === 0 ? 'clear' : 'white';
    for (let k = 0; k < 6; k++) {
      const z = -31.1 + k * 62.6 / 6, end = z + 62.6 / 6;
      b.quad(skin, arch(i, end), arch(j, end), arch(j, z), arch(i, z));
    }
    b.quad('red', arch(i, 31.5), arch(j, 31.5), arch(j, 31.5, -0.28), arch(i, 31.5, -0.28));
    for (const z of [-31, 31])
      b.quad(z < 0 ? 'ivory' : 'clear', [2.2 * i, 6.25, z], [2.2 * j, 6.25, z], arch(j, z), arch(i, z));
    if (i > -8) b.rod('teal', [1.1 * i, 6.25, 31.1], arch(i, 31.1, -0.12), 0.074, 0.074, 4);
  }
  // Bowstring lattice girders, with the lamps suspended on their bottom chords.
  for (let z = -30; z <= 30; z += 10) {
    b.box('teal', 0, 6.03, z, 34.6, 0.24, 0.23);
    for (let i = -8; i < 8; i++) {
      b.rod('metal', arch(i, z, -0.09), arch(i + 1, z, -0.09), 0.104, 0.104, 4);
      const high = i % 2 ? i : i + 1;
      b.rod('teal', arch(high, z, -0.12), [2.2 * (2 * i + 1 - high), 6.16, z], 0.06, 0.06, 4);
    }
    b.rod('iron', [0, 6.1, z], [0, 4.65, z], 0.028);
    b.rod('teal', [0, 4.66, z], [0, 4.35, z], 0.11, 0.48, 10);
    b.disc('goldLight', 0, z, 4.31, 0.43, 0.43, 0.05, 10);
    b.floor('lampPool', 0, Math.max(-27, z), 10, 8, 0.19);
  }
  for (const s of sides) {
    b.box('steel', 2.2 * s, 10.27, 0, 0.17, 0.16, 62.5);
    b.box('brick', 17 * s, 3.8, 0, 0.6, 2.72, 62);
    b.box('teal', 17.45 * s, 6.02, 0, 0.42, 0.38, 62.5);
  }
}

// Recessed concessions along the outer walls; a cross passage between the two runs.
function shops(b, s, z) {
  b.box('ivory', s * 16, -0.2, z, 2.6, 4.3, 28);
  b.box('porcelain', s * 13.62, 0, z, 2.24, 0.98, 28);
  b.box('teal', s * 13.65, 3.18, z, 2.7, 0.43, 28);
  b.box('slate', s * 17.34, 0.08, z, 0.12, 0.69, 28);
  for (let i = -1; i <= 1; i++) {
    const v = z + 9.2 * i;
    b.box('glass', s * 17, 4.48, v, 0.69, 1.13, 8.86);
    b.box('bronze', s * 17.33, 0, v - 4.4, 0.21, 6.05, 0.23);
    b.box('slate', s * 14.66, 0.98, v, 0.13, 2.16, 8.87);
    b.box('fluorescent', s * 12.52, 3.08, v, 0.12, 0.11, 4.1);
    for (let n = 0; n < 4; n++) {
      const u = v + 2.07 * (n - 1.5);
      b.box('earth', s * 13.58, 0.98, u, 1.84, 0.28, 2);
      heap(b, harvest[2 + i + n], s * 13.58, 1.25, u, 0.93, 0.35 + n * 0.078);
    }
  }
}

// Hexagonal rim, three shoulders and a high point; twelve faces even for the small citrus.
function heap(b, key, x, y, z, r, h) {
  const p = (i, radius = r, dy = 0) => {
    const a = i * Math.PI / 3;
    return [x + radius * Math.cos(a), y + dy, z + radius * Math.sin(a)];
  };
  for (const i of [0, 2, 4]) {
    const shoulder = p(i, 0.64 * r, 0.78 * h);
    b.quad(key, shoulder, p(i - 1), p(i), p(i + 1));
    b.quad(key, shoulder, p(i + 1), p(i + 2, 0.64 * r, 0.78 * h), [x, y + h, z]);
  }
}

function island(b, s, z, row) {
  const x = s * 5.2;
  b.box('teal', x, 0, z, 5.12, 0.8, 10.52);
  b.box('ivory', x, 0.8, z, 5.2, 0.12, 10.6);
  b.box('earth', x, 0.92, z, 1.25, 0.63, 10.44);
  for (const t of sides) b.box('metal', x, 1.55, z + 4.8 * t, 0.12, 1.63, 0.12);
  b.box('teal', x, 3.12, z, 2.36, 0.34, 10.48);
  for (const t of sides) b.box('fluorescent', x + t, 3.06, z, 0.11, 0.08, 9.72);
  for (let i = 0; i < 5; i++) {
    const v = z + 2.08 * (i - 2);
    const key = harvest[(i + 2 * row + s + 1) % harvest.length];
    for (const t of sides) {
      const u = x + 2.51 * t, w = x + 0.6 * t;
      b.quad(key, [u, 1.08, v - 1], [u, 1.08, v + 1], [w, 1.52, v + 1], [w, 1.52, v - 1]);
      b.wall('bronze', [u, v - 1.03], [u, v + 1.03], 0.92, 0.19);
      for (const k of sides)
        b.quad('earth', [u, 0.92, v + k], [w, 0.92, v + k], [w, 1.57, v + k], [u, 1.12, v + k]);
    }
    for (let k = -1; k <= 1; k++)
      heap(b, key, x - 1.8 * s, 1.16, v + 0.6 * k, 0.29, 0.34);
  }
}

// Two tiers of slatted crates. Individual fruit and their calyxes face the pavement.
function crates(b, s) {
  const x = 5.1 * s;
  b.box('umber', x, 0, 32.2, 5.8, 0.79, 2.8);
  for (let i = 0; i < 4; i++) b.box('earth', x, 0.14 + i * 0.17, 33.62, 5.77, 0.13, 0.07);
  for (let i = 0; i < 8; i++) {
    const u = (3.85 + (i % 4) * 1.16) * s, y = i < 4 ? 1 : 1.29, z = i < 4 ? 33.05 : 32.15;
    const key = s < 0 ? (i % 3 ? 'red' : 'cherry') : (i % 3 ? 'orange' : 'honey');
    b.box('stoneRose', u, 0.79, z, 1.13, y - 0.79, 0.87);
    b.box('umber', u, y - 0.12, z + 0.44, 0.33, 0.055, 0.012);
    b.box(key, u, y, z, 1.06, 0.05, 0.77);
    for (let j = 0; j < 15; j++) {
      const a = u + (j % 5 - 2) * 0.207, v = z + (Math.floor(j / 5) - 1) * 0.22;
      const h = 0.112 + 0.018 * Math.sin(i * 3 + j * 7);
      heap(b, j % 7 ? key : s < 0 ? 'rose' : 'lemon', a, y + 0.04, v, 0.113, h);
      if (s < 0 && j % 4 === 1) b.rod('cherry', [a, y + h, v], [a, y + h + 0.07, v], 0.018, 0.033, 4);
    }
  }
  const scale = 2.74 * s;
  b.box('white', scale, 0.79, 33, 0.8, 0.22, 0.72);
  b.disc('steel', scale, 33, 1.01, 0.39, 0.36, 0.08, 10);
  b.box('iron', scale, 0.79, 32.59, 0.07, 0.72, 0.07);
  b.box('slate', scale, 1.41, 32.59, 0.65, 0.22, 0.16);
  b.box('jade', scale, 1.47, 32.68, 0.46, 0.1, 0.02);
}

function awning(b, sign, s) {
  const x = 5.1 * s;
  for (const t of sides) {
    const a = x + t * 2.8;
    b.box('teal', a, 0, 31, 0.19, 4.1, 0.2);
    b.rod('steel', [a, 2.41, 31], [a, 3.04, 34.05], 0.047);
  }
  for (let i = 0; i < 12; i++) {
    const u = x - 3 + i * 0.5;
    const key = i % 2 ? 'ivory' : s < 0 ? 'cherry' : 'orange';
    b.quad(key, [u, 3.92, 31], [u + 0.5, 3.92, 31], [u + 0.5, 3.06, 34.1], [u, 3.06, 34.1]);
    b.wall(key, [u, 34.1], [u + 0.5, 34.1], 2.85, 0.21);
    b.quad(key, [u, 2.85, 34.1], [u + 0.1, 2.77, 34.1], [u + 0.4, 2.77, 34.1], [u + 0.5, 2.85, 34.1]);
  }
  b.box('goldLight', x, 3.22, 33.28, 4.9, 0.072, 0.12);
  b.box('bronze', x, 2.18, 34.03, 3.34, 0.74, 0.09);
  sign(x, 2.55, 34.12, 3.24, 0.65, s < 0 ? 'انار ساوه' : 'مرکبات شمال',
    s < 0 ? 'Saveh Pomegranates' : 'Caspian Citrus', s < 0 ? '#861e26' : '#934510', '#fff2d6');
  b.floor('lampPool', x, 33, 7, 6, 0.18);
}

// Enamel fruit roundels in the entrance fascia.
function roundel(b, s) {
  const x = s * 6.55;
  const p = (i, r, z = 31.28) => [x + r * Math.cos(i * Math.PI / 4), 5 + r * Math.sin(i * Math.PI / 4), z];
  for (let i = 0; i < 8; i++) {
    b.quad('ivory', p(i, 0.85), p(i + 0.5, 0.85), p(i + 1, 0.85), p(0, 0));
    const wedge = (a, r) => p(i + a, r, 31.31);
    b.quad(s < 0 ? 'red' : 'orange', wedge(0.05, 0.72), wedge(0.5, 0.74), wedge(0.95, 0.72), wedge(0.5, 0.09));
  }
  for (const t of sides)
    b.quad('jade', [x, 5.79, 31.34], [x + 0.24 * t, 6.08, 31.34],
      [x + 0.69 * t, 6.11, 31.34], [x + 0.39 * t, 5.84, 31.34]);
}

export function draw(b, sign) {
  b.floor('pavers', 0, 33, 36, 4, 0.115, 3);
  for (let i = 0; i < 6; i++) {
    const z = (i - 2.5) * 31 / 3;
    for (const x of [-11.6, 0, 11.6]) b.floor('porcelain', x, z, 11.6, 31 / 3, 0.13, 2.4);
    for (const s of sides) b.floor('teal', s * 2.16, z, 0.13, 31 / 3, 0.16);
  }
  b.box('brick', 0, -0.2, -30.8, 34.6, 6.52, 0.6);
  vault(b);
  for (const s of sides) {
    b.box('steel', s * 6.2, 0, -30.46, 8.5, 4.25, 0.1);
    roundel(b, s);
    for (const t of sides) shops(b, s, 17 * t);
    rows.forEach((z, i) => island(b, s, z, i));
    crates(b, s);
    awning(b, sign, s);
  }
  b.box('teal', 0, 3.86, 31, 34.6, 2.44, 0.43);
  b.box('ivory', 0, 6.18, 31.24, 34.6, 0.15, 0.17);
  b.box('goldLight', 0, 3.88, 31.23, 34.6, 0.07, 0.08);
  b.box('bronze', 0, 4.02, 31.25, 10.44, 2.06, 0.12);
  sign(0, 5.05, 31.35, 10.28, 1.92, site.fa, site.name, '#105343', '#fffae5');
}
