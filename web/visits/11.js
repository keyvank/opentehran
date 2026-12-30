// https://www.wikidata.org/wiki/Q5931943 — heritage no. 10807, 15 m, 200 m².
// https://commons.wikimedia.org/wiki/Category:Torsh_Anbeh_Icehouse — 2007–24 views.
// Centred on scene.pack's circular OSM footprint just east of the pin. Door
// bearing, weathering, village office placement and open approach are approximate.
export const site = {
  name: 'Torsh Anbeh Icehouse', fa: 'یخچال قدیمی ترشنبه', kind: 'landmark',
  x: -12819, z: 11474, angle: -0.6,
  arrival: [4.5, 20.7, 0.22],
  caption: 'A 15-metre adobe dome insulated a pit of winter ice for summer use.',
  aliases: 'Torshanbeh Torshanbe Tor Shanbeh Yakhchal ice house Eslamshahr یخچال ترشنبه اسلامشهر',
  lots: [[0, 0, 10, 10], [12.2, 2.3, 2.5, 2.8]],
  solids: [
    [0, 0, 8.1, 2.7], [0, 0, 7.45, 4.35], [0, 0, 6.45, 5.7], [0, 0, 5.1, 6.8],
    [0, -0.4, 3.65, 7.55], [0, -7.9, 2.3, 0.28], [-1.9, 7.55, 1, 0.52], [1.9, 7.55, 1, 0.52],
    [-5.5, 10.1, 1.45, 0.98], [12.2, 2.3, 2.35, 2.6],
    ...Array.from({ length: 6 }, (_, i) => [-13.37 + 1.25 * i, -1.04 + 2.73 * i, 0.7, 1.4]),
  ],
};

const { PI, sin, cos, sqrt, min, max } = Math;
const radius = y => y < 12 ? 8.24 - 0.422 * y - 0.003 * y * y : 2.744 * sqrt((15 - y) / 3);

// Keep the plaster flush with the dressed stone reveal; elsewhere the mud
// coat swells and recedes slightly between lifts, up to the rounded crown.
function skin(t, y, d = 0) {
  const wear = min(1, max(0, 5 * Math.abs(sin(t / 2)) - 0.5), 15 - y);
  const r = radius(y) + d + wear * (0.052 * sin(7 * t + y) + 0.024 * sin(17 * t - 3 * y));
  return [r * sin(t), y, r * cos(t)];
}

// Twenty courses to the spring line, then a shallow segmental arch.
function rim(i, outer, side = 1, lift = 0) {
  const t = max(0, i - 20) * PI / 16;
  const x = side * (0.93 + 0.26 * outer) * cos(t);
  const y = 0.15 + min(20, i) * 0.105 + (0.62 + 0.26 * outer) * sin(t);
  return [x, y, sqrt(radius(y) ** 2 - x * x) + lift];
}

function dome(b) {
  // Sweep from jamb to jamb rather than drawing a doorway on a closed cone.
  const courses = [[1.19, -0.2]];
  for (let i = 0; i <= 28; i += i < 20 ? 4 : 1) courses.push(rim(i, 1));
  for (let i = 0; i < 15; i++) courses.push([0, 3.5 + 0.6 * i]);
  for (const y of [12.35, 12.86, 13.41, 13.9, 14.33, 14.67, 14.9, 14.98]) courses.push([0, y]);
  let prev;
  for (const [gap, y] of courses) {
    const cut = Math.asin(gap / radius(y));
    const row = Array.from({ length: 57 }, (_, i) => skin(cut + (2 * PI - 2 * cut) * i / 56, y));
    if (prev) for (let i = 0; i < 56; i++)
      b.quad('stoneRose', prev[i], prev[i + 1], row[i + 1], row[i]);
    prev = row;
  }
  b.disc('stoneRose', 0, 0, 14.97, 0.23, 0.23, 0.03, 16);

  // A patch of exposed running bond either side of the restored entrance.
  for (let j = 0; j < 31; j++) for (const s of [-1, 1]) {
    const y = 0.23 + j * 0.121, r = radius(y);
    const gap = 1.2 * sqrt(max(0, 1 - (max(0, y - 2.25) / 0.88) ** 2));
    const start = Math.asin(gap / r), end = 0.8 - j * 0.012 + 0.084 * sin(j * 0.7 + s);
    const p = (t, h) => skin(s * t, y + h, 0.027);
    for (let t = start; t < end;) {
      const u = min(end, t + (t === start && j % 2 ? 0.22 : 0.44) / r);
      b.quad('bronze', p(t, 0), p(u, 0), p(u, 0.013), p(t, 0.013));
      if (u < end) b.quad('bronze', p(u, 0), p(u + 0.0016, 0), p(u + 0.0016, 0.12), p(u, 0.12));
      t = u;
    }
  }
  // Flecks of eroded plaster follow the horizontal lifts in the adobe.
  for (let i = 0; i < 123; i++) {
    let t = -1.36 + (i * 1.637) % 2.56, y = 3.65 + (i * 2.13) % 10.27;
    for (let j = 0; j < 6; j++) {
      const u = t + (0.11 + 0.055 * sin(i + j)) / radius(y), h = y + 0.045 * sin(7 * i + 2 * j);
      const w = 0.021 + 0.016 * cos(i + 3 * j);
      b.quad('bronze', skin(t, y, 0.025), skin(u, h, 0.025),
        skin(u, h + w, 0.025), skin(t, y + w, 0.025));
      t = u; y = h;
    }
  }
  // Fine, broken shrinkage cracks and the deeper vertical scar on the right.
  for (let i = 0; i < 44; i++) {
    let t = i ? 1.56 * sin(i * 16.7) : 1.13, y = i ? 3.9 + (i * 3.72) % 9.4 : 0.16;
    for (let j = 0; j < 8; j++) {
      const u = t + (i ? 0.036 : 0.009) * sin(j * 3.93 + i), h = y + (i ? 0.105 : 0.47);
      const w = (i ? 0.027 : 0.14) * (1 - j / 9) / radius(y);
      b.quad(i ? 'bronze' : 'cast', skin(t, y, 0.032), skin(u, h, 0.032),
        skin(u + w, h, 0.033), skin(t + w, y, 0.033));
      t = u; y = h;
    }
  }
}

function entrance(b) {
  b.box('iron', 0, 0, 4.7, 2.8, 3.1, 0.2);
  b.box('umber', 0, 2.16, 6.12, 1.92, 0.13, 0.18);
  b.box('metal', 0, 1.06, 5.5, 1.95, 0.055, 0.05);
  for (let i = -4; i <= 4; i++) b.box('metal', i * 0.2, 0.13, 5.5, 0.027, 0.94, 0.027);
  for (const s of [-1, 1]) {
    const back = i => {
      const [x, y] = rim(i, 0, s);
      return [x, y, 6.12];
    };
    for (let i = 0; i < 28; i++) {
      const p = (a, edge, d) => rim(i + a, edge, s, d);
      b.quad('cast', p(0, 0, 0), p(0, 1, 0), p(1, 1, 0), p(1, 0, 0));
      b.quad('carved', p(0.04, 0, 0.04), p(0.04, 1, 0.04), p(0.96, 1, 0.04), p(0.96, 0, 0.04));
      b.quad('cast', p(0, 0, 0.04), p(1, 0, 0.04), back(i + 1), back(i));
      if (i >= 20) {
        b.rod('earth', back(i), back(i + 1), 0.063, 0.063, 5);
        b.quad('slate', back(i), back(i + 1), [back(i + 1)[0], 2.2, 6.12], [back(i)[0], 2.2, 6.12]);
      }
    }
    b.rod('bronze', [s * 0.11, 2.22, 6.17], back(25), 0.043, 0.043, 5);
    b.box('umber', s * 0.89, 0.15, 6.12, 0.11, 2.03, 0.18);
    // Part-open planked leaves, forged strap hinges and stud heads.
    const leaf = (t, y, d = 0) => [s * (0.86 - 0.51 * t + d * 0.8), y, 6.2 + 0.68 * t + d * 0.6];
    for (let i = 0; i < 6; i++) {
      const a = i / 6, c = (i + 1) / 6;
      b.quad(i % 3 ? 'earth' : 'bronze', leaf(a, 0.17), leaf(c, 0.17), leaf(c, 2.14), leaf(a, 2.14));
    }
    for (const y of [0.46, 1.22, 1.9]) {
      b.rod('iron', leaf(0, y, 0.03), leaf(0.86, y, 0.03), 0.04, 0.024, 5);
      for (const t of [0.15, 0.47, 0.8]) b.rod('bronze', leaf(t, y, 0.06), leaf(t, y, 0.09), 0.036, 0.012, 5);
    }
    b.box('patina', s * 0.95, 0.14, 5.46, 0.08, 2.8, 1.33);
  }
}

function fence(b) {
  // Green chain link and painted kerb follow the road at the west of the lot.
  const p = (d, h, r = 0) => [-14 + 0.417 * d + 0.909 * r, h, -2.4 + 0.909 * d - 0.417 * r];
  for (let i = 0; i <= 6; i++) b.rod('teal', p(3 * i, 0), p(3 * i, 2.38), 0.052, 0.048, 6);
  for (const h of [0.25, 1.23, 2.29]) b.rod('teal', p(0, h), p(18, h), 0.026, 0.026, 5);
  for (let i = 0; i < 24; i++) {
    const a = i * 0.75, c = a + 0.75, k = i % 2 ? 'ivory' : 'slate';
    b.quad(k, p(a, 0.18, -0.14), p(a, 0.18, 0.14), p(c, 0.18, 0.14), p(c, 0.18, -0.14));
    for (const r of [-0.14, 0.14]) b.quad(k, p(a, 0, r), p(a, 0.18, r), p(c, 0.18, r), p(c, 0, r));
  }
  for (let d = -1.8; d < 18; d += 0.24) for (const s of [-1, 1]) {
    const a = max(0, d), c = min(18, d + 2);
    const wire = (t, h) => p(t, 1.26 + s * (t - d - 1) + h);
    b.quad('metal', wire(a, 0), wire(a, 0.012), wire(c, 0.012), wire(c, 0));
  }
}

export function draw(b, sign) {
  b.disc('porcelain', 0, 0, -0.25, 9.82, 9.82, 0.4, 64);
  b.ring('carved', 0, 0, 0.165, 9.82, 9.82, 0.25, 64);
  b.floor('pavers', 0, 13.6, 3.4, 8.4, 0.084, 3);
  dome(b);
  entrance(b);
  fence(b);

  for (const s of [-1, 1]) {
    const x = s * 3.55;
    b.box('iron', x, 0.15, 8.18, 0.48, 0.16, 0.26);
    b.box('goldLight', x, 0.31, 8.18, 0.39, 0.03, 0.18);
    b.floor('lampPool', x, 8.18, 4.8, 4.8, 0.18);
    b.box('patina', -5.5 + s * 1.03, -0.2, 10.1 - s * 0.71, 0.105, 2.03, 0.11);
  }
  const plate = (u, y) => [-5.45 + u * cos(0.6), y, 10.18 - u * sin(0.6)];
  b.quad('bronze', plate(-1.7, 0.93), plate(1.7, 0.93), plate(1.7, 1.88), plate(-1.7, 1.88));
  sign(-5.44, 1.405, 10.2, 3.31, 0.86, site.fa, site.name, '#173850', '#fff0c9', 0.6);

  // Low plaster dehyari with a blue nameboard and metal window grille.
  b.box('ivory', 12.2, -0.35, 2.3, 4.7, 3.8, 5.2);
  b.box('stoneRose', 12.2, -0.2, 2.3, 4.75, 0.92, 5.25);
  b.box('carved', 12.2, 3.45, 2.3, 4.96, 0.18, 5.46);
  b.box('slate', 10.85, 0.05, 4.95, 1.1, 2.3, 0.1);
  b.box('steel', 12.99, 1.02, 4.96, 1.95, 1.31, 0.12);
  for (let i = 0; i < 10; i++) b.box('metal', 12.12 + i * 0.19, 1, 5.04, 0.027, 1.35, 0.035);
  b.box('iron', 12.2, 3.38, 5.14, 0.45, 0.06, 0.53);
  b.box('light', 12.2, 3.31, 5.32, 0.38, 0.07, 0.14);
  sign(12.2, 2.91, 4.94, 3.8, 0.84, 'دهیاری ترشنبه', 'Village Office', '#172b69', '#ffffff');
  for (const [x, z] of [[8.9, 7.3], [9.5, 8.6], [7.6, 8.5], [-4.6, 10.9]]) {
    b.disc('earth', x, z, 0, 0.54, 0.51, 0.065, 10);
    for (let i = 0; i < 23; i++) {
      const t = i * 2.4, r = 0.16 + 0.022 * i, h = 1.02 - i * 0.027;
      const leaf = (a, v, d) => [x + a * cos(t) - d * sin(t), v, z + a * sin(t) + d * cos(t)];
      b.quad(i % 6 ? 'leaf' : 'bronze', leaf(0, 0.05, 0), leaf(r * 0.6, h * 0.9, -0.08),
        leaf(r, h, 0), leaf(r * 0.6, h * 0.9, 0.08));
    }
  }
  b.tree(13.6, 7.4, 5.8, 'cypress');
  b.tree(-10.2, -7.2, 7.5, 'plane');
}
