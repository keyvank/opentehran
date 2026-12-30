// https://en.wikipedia.org/wiki/Shah_Abbasi_Caravansarai,_Ray — 35.58886 N, 51.43703 E.
// https://fa.wikipedia.org/wiki/کاروانسرای_شاه‌عباسی_(شهر_ری) — four iwans, rebuilt east screen.
// https://commons.wikimedia.org/wiki/Category:Shah_Abbasi_Caravanserai_of_Ray — photos 1 & 8:
// brick vaults, loft, sacks and handcart. Bay spacing, street elevation and open access are interpretive.
const sides = [-1, 1];
const pots = [[-4.1, 16, 2.4], [4.1, 16, 2.7], [-8, -9.6, 3.6], [3.65, -9, 2.3],
  [4.9, -9.4, 1.8], [11.8, 6.9, 2.9], [-11.7, 3.6, 2.2]];

// Each arcade has an inward normal, face coordinate, cell pitch, pairs of cells and depth.
// The last two runs meet over the through-passage. Keep the recesses walkable up to the doors.
function plan(wall, finish) {
  for (const [nx, nz, face, pitch, count, depth] of [
    [0, 1, -10.5, 3.1, 3, 4.5], [1, 0, -12.6, 3.6, 2, 3.9], [-1, 0, -12.6, 3.6, 2, 3.9],
    [0, -1, -10.5, 3.1, 3, 2.5], [0, 1, 15, 3.3, 4, 2],
  ]) {
    for (let i = -count; i <= count; i++) {
      const street = face > 0, gate = !i && (street || nz < 0);
      const centre = i ? Math.sign(i) * (3.3 + (Math.abs(i) - 0.5) * pitch) : 0;
      const w = i ? pitch : 6.6, r = i ? w / 2 - 0.25 : 2.36;
      const h = i ? 4 : gate ? 7.5 : 6.35;
      const recess = gate ? depth : !i ? depth - 0.65 : street ? 0.68 : 1.24;
      const p = (u, y, v) => [nz * (centre + u) + nx * (face + v), y,
        nz * (face + v) - nx * (centre + u)];
      const block = (u, v, a, d) => {
        const [x, , z] = p(u, 0, v);
        wall(x, z, nx ? d : a, nx ? a : d, h);
      };
      if (!gate) block(0, -(depth + recess) / 2, w, depth - recess);
      for (const s of sides) block(s * (w / 2 + r) / 2, -recess / 2, w / 2 - r, recess);
      finish?.({ p, w, h, r, recess, street, gate, i, depth, nx });
    }
  }
  for (const s of sides) {
    wall(s * 14.55, -12.75, 3.9, 4.5, 4);
    wall(s * 14.55, 11.75, 3.9, 2.5, 4);
  }
}

const solids = pots.map(([x, z]) => [x, z, 0.41, 0.41]);
solids.push([-4.9, -11.05, 0.97, 0.43], [-4.36, -7.65, 1.13, 0.5], [-8, -7.7, 1.05, 0.53]);
plan((x, z, w, d) => solids.push([x, z, w / 2, d / 2]));
export const site = {
  name: 'Shah Abbasi Caravanserai of Rey', fa: 'کاروانسرای شاه‌عباسی ری', kind: 'landmark',
  x: 3351, z: 12331, angle: -1.215, arrival: [1.35, 30, 0.12], aim: [0, 12],
  caption: 'Walk through the east iwan into the courtyard where merchants and pilgrims once rested.',
  aliases: 'Shah Abbasi Caravansarai Ray Shahr-e Rey Safavid کاروانسرای شاه عباسی شهرری',
  // Three adjoining scene.pack shells, including the long return over the north corner.
  lots: [[0, 0, 16.6, 15.1], [24, 0, 2, 3]], solids,
};

function bay(b, { p, w, h, r, recess, street, gate, i, depth, nx }) {
  const spring = i ? 2.36 : 3.55, rise = i ? 1.16 : 2.14;
  const n = i ? 6 : 12, plaster = !street && (i === -1 || i === -2);
  const panel = (key, u, y, v, a, d) => b.quad(key,
    p(u - a / 2, y, v), p(u + a / 2, y, v), p(u + a / 2, y + d, v), p(u - a / 2, y + d, v));
  const [x, , z] = p(0, 0, -depth / 2);
  b.box('stoneRose', x, h, z, nx ? depth : w, 0.13, nx ? w : depth);
  panel('earth', 0, h - 0.21, 0.016, w, 0.21);
  const teeth = Math.round(w / 0.22);
  for (let j = 0; j < teeth; j++)
    panel('brick', w * ((j + 0.5) / teeth - 0.5), h - 0.185, 0.024, w / teeth - 0.019, 0.18);

  // Continuous pointed barrel with recessed soffit, individually keyed arch ring and brick piers.
  for (const s of sides) {
    const u = s * (r + w / 2) / 2, jamb = w / 2 - r;
    panel('cast', u, 0, 0.019, jamb, 0.52);
    panel('stoneRose', u, spring - 0.09, 0.021, jamb, 0.09);
    if (street || !i) for (let j = 0.65; j < spring; j += 0.155)
      panel('bronze', u, j, 0.012, jamb, 0.016);
    const arc = (t, a, v) => p(s * (r + a) * (1 - t * t), spring + t * (rise + a), v);
    const top = t => p(s * r * (1 - t * t), h, 0);
    for (let j = 0; j < n; j++) {
      const t = j / n, q = (j + 1) / n, a = i ? 0.135 : 0.235;
      b.quad('brick', arc(t, 0, 0), arc(q, 0, 0), top(q), top(t));
      b.quad(plaster ? 'stoneRose' : 'earth', arc(t, 0, 0), arc(q, 0, 0),
        arc(q, 0, -recess), arc(t, 0, -recess));
      b.quad(j % 3 === 1 ? 'bronze' : 'stoneRose', arc(t, 0, 0.02), arc(q, 0, 0.02),
        arc(q, a, 0.02), arc(t, a, 0.02));
      if (!i) b.quad(gate ? 'teal' : 'earth', arc(t, a, 0.02), arc(q, a, 0.02),
        arc(q, a + 0.072, 0.02), arc(t, a + 0.072, 0.02));
    }
  }

  if (!gate) {
    const back = -recess + 0.014, a = i ? 0.74 : 1.16;
    panel(plaster ? 'stoneRose' : 'earth', 0, 0.06, back, 2 * r, spring + rise);
    panel('umber', 0, 0.14, back + 0.02, 2 * a + 0.18, 2.76);
    for (const s of sides) {
      const u = s * a / 2;
      panel(i % 3 ? 'earth' : 'patina', u, 0.23, back + 0.03, a - 0.065, 2.02);
      for (const y of [0.39, 1.28]) panel('umber', u, y, back + 0.04, a - 0.21, 0.77);
      panel('bronze', s * 0.09, 1.07, back + 0.05, 0.07, 0.13);
    }
    for (let j = -2; j <= 2; j++)
      panel((i + j) % 4 ? 'slate' : 'goldLight', j * a * 0.4, 2.39, back + 0.04, a * 0.35, 0.4);
  }
  if (!i && (street || !gate)) {
    const [u, , v] = p(0, 0, -recess / 2);
    b.rod('iron', [u, 4.55, v], [u, 5.72, v], 0.026, 0.026, 5);
    b.lathe('iron', u, v, 4.52, [[0.35, 0], [0.16, 0.17], [0, 0.24]], 8);
    b.lathe('goldLight', u, v, 4, [[0, 0], [0.21, 0.1], [0.25, 0.53]], 8);
    b.floor('lampPool', u, v, 6, 6, 0.18);
  }
}

function freight(b) {
  // Loading platform, slatted barrow with spoked wheels, and sacks under the plaster vault.
  for (const x of [-8.84, -7.16]) b.box('umber', x, 0.13, -7.7, 0.18, 0.29, 1.02);
  for (let i = -2; i <= 2; i++) b.box('earth', -8, 0.42, -7.7 + i * 0.21, 2.1, 0.1, 0.19);
  for (const x of [-5.16, -4.04]) b.box('iron', x, 0.56, -7.65, 0.08, 0.1, 0.85);
  for (let i = -2; i <= 2; i++) b.box('bronze', -4.6, 0.65, -7.65 + i * 0.18, 1.73, 0.09, 0.165);
  for (const s of sides) {
    const z = -7.65 + s * 0.43;
    b.rod('earth', [-4.1, 0.62, z], [-3.23, 1.04, z], 0.052);
    for (const x of [-5.16, -4.04]) {
      b.rod('iron', [x, 0.4, z - 0.05], [x, 0.4, z + 0.05], 0.27, 0.27, 12);
      for (let j = 0; j < 4; j++) {
        const dx = 0.27 * Math.cos(j * Math.PI / 4), dy = 0.27 * Math.sin(j * Math.PI / 4);
        b.rod('iron', [x - dx, 0.4 - dy, z], [x + dx, 0.4 + dy, z], 0.018, 0.018, 4);
      }
    }
  }
  for (const [x, z, y, count] of [[-5.31, -11, 0.12, 8], [-4.38, -11, 0.12, 6], [-4.74, -7.65, 0.74, 3]])
    for (let j = 0; j < count; j++)
      b.lathe(j % 3 ? 'ivory' : 'carved', x + 0.04 * Math.sin(j * 3.8), z, y + j * 0.22,
        [[0.37, 0], [0.5, 0.13], [0.43, 0.21], [0, 0.27]], 8, 0.75);
}

function eastPortal(b, sign) {
  for (const s of sides) {
    for (const z of [11.5, 16.5, 21.5]) b.floor('carved', s * 2.07, z, 0.21, 5, 0.15, 1);
    b.box('teal', s * 3.08, 0.55, 15.04, 0.13, 6.79, 0.09);
    b.box('bronze', s * 2.9, 0.55, 15.04, 0.08, 6.77, 0.09);
    // Glazed eight-point medallions set into the reconstructed spandrels.
    for (const [key, r, v] of [['teal', 0.47, 15.03], ['ivory', 0.4, 15.04],
      ['cobalt', 0.37, 15.05], ['jade', 0.21, 15.06], ['honey', 0.09, 15.07]]) {
      const star = j => [s * 1.96 + r * Math.cos(j * Math.PI / 4), 5.5 + r * Math.sin(j * Math.PI / 4), v];
      for (const j of [0, 1]) b.quad(key, star(j), star(j + 2), star(j + 4), star(j + 6));
    }
    const x = s * 2.62;
    b.box('iron', x, 3.06, 15.22, 0.065, 0.08, 0.48);
    b.lathe('iron', x, 15.42, 2.91, [[0.26, 0], [0.09, 0.16], [0, 0.24]], 6);
    b.lathe('light', x, 15.42, 2.51, [[0, 0], [0.14, 0.1], [0.18, 0.4]], 6);
    b.floor('lampPool', x, 15.7, 5, 5, 0.18);
    // Swing leaves folded back against the passage walls, with iron straps and studs.
    b.box('umber', s * 2.31, 0.16, 13.42, 0.12, 3.32, 2.25);
    for (let j = 0; j < 9; j++)
      b.box('earth', s * 2.24, 0.21, 12.42 + j * 0.25, 0.04, 3.22, 0.228);
    for (const y of [0.52, 1.61, 3.04]) {
      b.box('iron', s * 2.21, y, 13.42, 0.04, 0.12, 2.27);
      for (let j = 0; j < 5; j++) b.box('bronze', s * 2.18, y + 0.025, 12.5 + j * 0.46, 0.04, 0.07, 0.07);
    }
  }
  b.box('teal', 0, 6.1, 15.046, 5.5, 1.15, 0.12);
  sign(0, 6.68, 15.12, 5.26, 1, site.fa, site.name, '#173966', '#ffedbe');
  sign(0, 6.68, 10.44, 4.65, 0.94, 'مرمت ایوان شرقی • ۱۳۹۶', 'East iwan restored · 2017',
    '#173966', '#ffedbe', Math.PI);
}

export function draw(b, sign) {
  for (let i = -2; i < 2; i++) for (let j = -3; j < 5; j++) {
    const d = j === 4 ? 4 : 5;
    b.floor('pavers', (i + 0.5) * 8.25, j * 5 + d / 2, 8.25, d, 0.125, 2.3);
  }
  plan((x, z, w, d, h) => b.box('brick', x, -0.65, z, w, h + 0.65, d), spec => bay(b, spec));
  eastPortal(b, sign);
  // The asymmetrical upper store room and low corner dome visible above the far arcade.
  b.lathe('stoneRose', -14.55, -12.7, 4, [[1.87, 0], [1.65, 0.59], [1.13, 1.02], [0, 1.26]], 16);
  b.box('brick', -7.9, 4.13, -13.27, 8.65, 2.07, 3.16);
  b.box('earth', -7.9, 6.2, -13.27, 8.8, 0.15, 3.28);
  for (const x of [-11.15, -9.33, -6.94, -4.87]) {
    b.box('slate', x, 4.47, -11.67, 1.25, 1.41, 0.07);
    b.box('stoneRose', x, 4.39, -11.64, 1.4, 0.11, 0.14);
    b.box('steel', x, 4.47, -11.61, 0.04, 1.41, 0.05);
    b.box('steel', x, 5.51, -11.61, 1.25, 0.045, 0.05);
  }
  for (const [x, z, h] of pots) {
    b.lathe('earth', x, z, 0.11, [[0.26, 0], [0.39, 0.48], [0.43, 0.5], [0.43, 0.61]], 10);
    b.disc('patina', x, z, 0.66, 0.4, 0.4, 0.035, 10);
    b.tree(x, z, h, h > 2.7 ? 'cypress' : 'hedge', 0.68);
  }
  freight(b);
}
