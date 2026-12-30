// Balad, Tirajeh on Ashrafi Esfahani. The two views along the aisle let us
// complete the repeat under the temporary vehicle exhibit in poi_photo-1884097.
export const section = {
  title: 'Tirajeh atrium • red stone squares and skylight pools',
  fa: 'کف‌سازی سنگی آتریوم تیراژه و لکه‌های نور سقف',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/ei_1631708947982.jpg', // poi_photo-411312
    'https://cdn.balad.ir/crowd-images/all/original/f7dc6fc98bcf40919917ecbc95ec7224-image_picker38642c40-642a-43c8-af34-3bc464269eb3.jpg', // poi_photo-1884097
    'https://cdn.balad.ir/crowd-images/all/original/ei_1631708948093.jpg', // poi_photo-411314
    'https://cdn.balad.ir/crowd-images/all/original/61b3b4b51fd8413a87c97df8dffd88a0-image_pickera806cbbf-00b1-4ea6-b36d-3cac1576b92d.jpg', // poi_photo-1884013
  ],
  observed: 'Cream paving with hollow red squares three stones across, ochre accents and dotted diagonals meeting on the aisle axis. Round spots of daylight cross the pattern. Glass-edged palm beds and clay pots flank the illuminated island counters.',
  estimated: 'The 25 cm module is scaled from people and the display car. Shown with the floor clear as in 411312. Sun patches are fixed; joints, planting, counter stock and stone colours are approximate. The distant stalls and gallery are compressed.',
  camera: [0, 1.69, 6.65], target: [0, 0.02, 0.7],
};

export function draw(b, sign) {
  const { abs, max, cos, sin } = Math, sides = [-1, 1];
  const cream = 'stone:#e3dbcf', brass = 'metal:#dca957', silver = 'metal:#b9bebb';
  const pane = 'glass:#b8e3df', dark = '#251e22', lamp = 'glow:#fff3d4', wood = 'wood:#ac692e';
  const tones = [
    ['#e1dbd1', '#e7e2da', '#ded8d2', '#e5ddd3', '#e9e3da', '#dfd9cf'],
    ['#ad5641', '#b25e4b', '#a65442', '#b86951'],
    ['#ca9042', '#c18642', '#c78949'],
  ];
  // Tile centres measured in the rectified overhead view. Reflect each half
  // of the 24-course run; the three open squares have single-stone borders.
  function inlay(i, j) {
    const x = abs(i), z = abs((abs(j) + 12) % 24 - 12);
    if (max(abs(x - 12), abs(z - 8)) === 1 || max(abs(abs(x - 12) - 4), 12 - z) === 1) return 1;
    if ((!x && !z) || (x === 4 && z === 12) || (x === 12 && z === 4) ||
        (abs(x - 12) === 2 && z === 10)) return 2;
    return +((x === z && x % 2 === 0) || (x === 16 && z === 8) ||
      (x === 6 && z === 10) || (abs(x - 12) === 2 && z === 6));
  }
  b.box('stone:#b9afa2', 0, -0.17, -4.75, 18, 0.167, 23.75);
  for (let j = -66; j <= 25; j++) {
    const edge = j < -23 ? 8 : 23;
    for (let i = -edge; i <= edge; i++) {
      const palette = tones[inlay(i, j)], k = abs((i * 107 + j * 71 + i * j * 43) % 103);
      b.floor('stone:' + palette[k % palette.length], i / 4, j / 4, 0.2475, 0.2475, 0);
    }
    for (const s of sides) {
      const a = edge / 4 + 0.125;
      b.floor(cream, s * (9 + a) / 2, j / 4, 9 - a, 0.249, 0);
    }
  }
  b.floor(cream, 0, 6.75, 18, 0.75, 0);
  // Offset, clipped banks of light from the round lenses in the roof.
  for (const side of sides) for (let row = 0; row < 7; row++) {
    for (let i = 0; i < [8, 8, 7, 5, 3, 2, 1][row]; i++) {
      const x = (side < 0 ? -3.55 : 2.03) + 0.35 * i + 0.22 * row, z = -0.83 + row * 0.34 - i * 0.042;
      const red = inlay(Math.round(x * 4), Math.round(z * 4));
      const r = 0.159 - row * 0.005;
      b.lathe(red ? '#e79f71' : '#f5e8bd', x, z, 0.002, [[r, 0], [r * 0.74, 0]], 9, 0.86);
      b.lathe(red ? 'glow:#ffb36b' : 'glow:#fff7d9', x, z, 0.002, [[r * 0.74, 0], [0, 0]], 9, 0.86);
    }
  }

  const greens = ['#344630', '#697543', '#3d5833', '#2c4931', '#506637', '#728355'];
  function foliage(x, y, z, radius, height, count) {
    for (let k = 0; k < count; k++) {
      const a = k * 2.4 + z, t = (k + 1) / count, r = radius * Math.sqrt(t);
      const leaf = (d, h, w) => [x + cos(a) * d - sin(a) * w, y + h, z + sin(a) * d + cos(a) * w];
      const h = height * (1.1 - t), w = radius * 0.135;
      b.quad(greens[k % 6], leaf(0, 0, 0), leaf(r * 0.64, h, w),
        leaf(r, h - height * 0.41, 0), leaf(r * 0.62, h, -w));
    }
  }
  for (const s of sides) {
    const px = s * 4.04, pz = -3.6;
    b.box(wood, px, 0, pz, 1.32, 0.23, 2.44);
    b.box('metal:#695947', px, 0.23, pz, 1.34, 0.025, 2.46);
    b.box(pane, px, 0.255, pz, 1.3, 0.19, 2.42);
    for (const u of sides) for (const v of sides)
      b.box(silver, px + u * 0.645, 0.25, pz + 1.205 * v, 0.014, 0.2, 0.014);
    for (let i = 0; i < 9; i++)
      foliage(px + (i % 2 ? 0.23 : -0.23), 0.29, -2.75 - i * 0.22, 0.43, 0.56, 32);
    b.rod('wood:#663e29', [px, 0.25, pz], [px, 7.35, pz], 0.165, 0.122, 10);
    // Overlapping old frond bases on the date-coloured trunks.
    for (let i = 0; i < 31; i++) for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3 + i * Math.PI / 6, r = 0.18 - i * 0.0012;
      const bark = (d, h, u) => [px + cos(a + u) * d, 0.5 + 0.215 * i + h, pz + sin(a + u) * d];
      b.quad((i + k) % 3 ? 'wood:#865033' : 'wood:#70371e', bark(r, -0.1, 0),
        bark(r, 0.04, -0.54), bark(r + 0.025, 0.22, 0), bark(r, 0.04, 0.54));
    }
    foliage(px, 7.05, pz, 1.28, 1.32, 84);
    foliage(px, 7.38, pz, 0.99, 1.22, 70);
    for (const [offset, z, h] of [[3.01, -3.05, 2.15], [4.23, -2.14, 1.58], [4.98, -3.13, 1.93]]) {
      const x = s * offset;
      b.lathe('#887261', x, z, 0.003, [[0.28, 0], [0, 0]], 12);
      b.lathe('stone:#b28b66', x, z, 0, [[0.15, 0], [0.17, 0.05], [0.24, 0.36],
        [0.242, 0.48], [0.255, 0.5], [0.218, 0.508], [0.214, 0.47]], 12);
      b.lathe('#413223', x, z, 0.478, [[0.224, 0], [0, 0]], 12);
      for (let n = -1; n <= 1; n++) {
        const tx = x + n * 0.21, ty = h - abs(n) * 0.4;
        b.rod('wood:#725239', [x, 0.47, z], [tx, ty, z], 0.024, 0.009, 5);
        foliage(tx, ty - 0.14, z, 0.44, 0.54, 41);
      }
    }
  }

  const stock = ['#de4155', '#efa94b', '#71b4ac', '#8e71bc', '#ef839b', '#4297ce'];
  for (const s of sides) {
    const x = s * 3.18, trim = s < 0 ? silver : brass;
    b.box(dark, x, 0, -5.88, 2.35, 0.1, 2.7);
    b.box('wood:#50352d', x, 0.1, -6.86, 2.27, 2.16, 0.5);
    for (const dx of sides) for (const dz of sides)
      b.box(trim, x + dx * 1.08, 0.1, -5.88 + dz * 1.23, 0.06, 2.15, 0.06);
    b.box(s < 0 ? dark : cream, x, 2.25, -5.88, 2.43, 0.245, 2.81);
    b.box(s < 0 ? '#47a3aa' : '#d88ca7', x, 2.495, -5.88, 2.46, 0.035, 2.84);
    b.box(lamp, x, 2.214, -4.64, 2.23, 0.036, 0.04);
    b.box(lamp, s * 2.12, 2.214, -5.88, 0.04, 0.036, 2.44);
    for (const y of [0.12, 0.52, 0.92]) {
      b.box(trim, x, y, -4.8, 2.35, 0.036, 0.58);
      b.box(s < 0 ? 'glow:#c4faff' : lamp, x, y + 0.036, -4.55, 2.27, 0.019, 0.028);
      b.box(trim, s * 2.25, y, -5.95, 0.52, 0.035, 1.8);
    }
    b.box(pane, x, 0.13, -4.51, 2.32, 0.81, 0.018);
    b.box(pane, s * 1.99, 0.13, -5.89, 0.018, 0.81, 2.66);
    for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) {
      const u = x + (i - 3) * 0.31, y = 0.19 + j * 0.406, z = j < 2 ? -4.74 : -6.47;
      b.box(s < 0 ? stock[(i * 3 + j + i * j) % 6] : brass, u, y, z, 0.272, 0.28, 0.17);
      b.box(s < 0 ? '#f5d994' : dark, u, y + 0.036, z + 0.089, 0.21, 0.209, 0.013);
      b.box(s < 0 ? stock[(i + 2 * j) % 6] : '#ecc575', u, y + 0.087, z + 0.1, 0.11, 0.106, 0.014);
    }
    for (let n = 0; n < 3; n++) {
      const z = -9.45 - n * 2.59;
      b.box(dark, x, 0, z, 2.3, 2.32, 2.21);
      b.box(n === 1 ? '#c0985c' : '#617780', x, 0.08, z + 1.11, 2.2, 2.01, 0.04);
      for (const y of [0.47, 0.85, 1.31, 1.9]) b.box(lamp, x, y, z + 1.14, 2.22, 0.036, 0.06);
      b.box(n % 2 ? lamp : 'glow:#d8f6ff', s * 2.02, 0.21, z, 0.056, 0.57, 2.09);
      b.box('stone:#c48847', s * 6.65, 0, z + 1.8, 0.58, 6.8, 0.58);
    }
    b.box(cream, s * 7.7, 3.08, -8, 2.6, 0.63, 16);
    b.box('wood:#654637', s * 8.86, 0, -8, 0.24, 5.9, 16);
  }
  sign(-3.3, 2.37, -4.466, 1.5, 0.207, 'اسباب بازی', '', 'transparent', '#ff70bc');
  for (const [j, key] of ['#ff96ad', '#fdf194', '#80d8e6'].entries()) for (let k = 0; k < 8; k++) {
    const arc = i => [-2.235 + (0.184 - j * 0.031) * cos(i * Math.PI / 8),
      2.296 + (0.152 - j * 0.031) * sin(i * Math.PI / 8), -4.455];
    b.rod('glow:' + key, arc(k), arc(k + 1), 0.013, 0.013, 4);
  }
  b.box('#544945', 0, 0, -16.38, 17.9, 6.8, 0.3);
  b.box(cream, 0, 4.6, -15.44, 17.9, 0.69, 2);
  b.box(dark, 0, 0, -15.58, 4.53, 2.61, 1.09);
  for (const s of sides) {
    b.box('glow:#aff2ff', s * 1.45, 0.21, -15, 1.51, 0.69, 0.1);
    b.box('glass:#89c4ea', s * 1.45, 0.94, -15, 1.51, 1.16, 0.1);
    for (const h of [1.01, 1.5, 2.06, 2.39]) b.box(lamp, s * 1.45, h, -14.94, 1.52, 0.05, 0.054);
    b.rod(silver, [-2.26 * s, 2.62, -15.8], [2.26 * s, 4.58, -15.8], 0.18);
  }
  sign(0, 2.35, -15.023, 1.32, 0.33, '', 'SAMSUNG', 'transparent', '#ffffff');
}
