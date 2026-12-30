// Tandis Center, Tajrish, Tehran — street-level boutique entrance doors.
// Verified in Karnaval photo atNTBqUQzgYLLaYn-1551870473396 (950x710):
// https://media.karnaval.ir/uploads/2019/03/atNTBqUQzgYLLaYn-1551870473396.jpg
// Source page: https://www.karnaval.ir/things-to-do/tandis-shopping-center-tehran
export const section = {
  title: 'Tandis Center · street-level boutique entrance doors and louvered fascia',
  fa: 'مرکز خرید تندیس · درهای شیشه‌ای ورودی بوتیک و تابلوی لبه‌دار',
  photos: [
    'https://media.karnaval.ir/uploads/2019/03/atNTBqUQzgYLLaYn-1551870473396.jpg',
    'https://www.karnaval.ir/things-to-do/tandis-shopping-center-tehran'
  ],
  observed: 'Below the white Tandis cladding, a projecting louvered metal fascia with blue end blocks carries blue Persian lettering "گالری لباس". Under it a recessed shopfront pairs smoked-glass double doors in pale metal frames with a bright central meeting mullion and tall pull handles. A black glass panel with an emerald leaf emblem and gold script sits left of the doors; to the right is a lavender poster headed "کابوس" with a pale bottle and cyan ribbon. Farther left, another black bay reads "TARIK EDIZ" above a pale fashion-figure outline. Polished grey stone piers, a dark plinth and threshold, grey cobble paving, two stainless hoop bollards, clipped yellow-green hedges, terracotta pots, steps and a white handrail complete the frontage.',
  estimated: 'Door leaf widths, recess depth, shop interior and the upper glazed gallery are inferred from the single oblique 950 px Karnaval view and scaled around a standard 2.5 m shopfront opening. The fascia sub-line and the gold script on the black bay are below legibility and are modelled as non-textual strokes; the poster body copy is simplified into rules and small colour blocks. The upper Tandis lettering belongs to M142 and is not repeated. Interior dresses, merchandise, planting and the neighbouring bays are compressed.',
  camera: [1.1, 1.65, 8.05],
  target: [0, 1.98, -0.1]
};

export function draw(b, sign) {
  const hex = (i, j) => { const t = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return t - Math.floor(t); };
  const metal = 'metal:#b9bdbc', chrome = 'metal:#dadede', white = 'metal:#ecece8';
  const grey = 'stone:#8a8d8c', greyDark = 'stone:#4a4d50', greyLight = 'stone:#b9b8b2';
  const black = 'metal:#14191b', blackGlass = 'glass:#20292b', smoke = 'glass:#526466';
  const bronze = 'metal:#a98a54', gold = 'metal:#c9aa68', wood = 'wood:#705037', woodDark = 'wood:#3d2b20';
  const lavender = '#c6b8df', posterInk = '#202456', leaf = ['#4b7a4c', '#35623d', '#6a9659'];
  const warm = 'glow:#ffe4ba';
  const qx = (key, x, y1, y2, z, w) => b.quad(key, [x - w / 2, y1, z], [x + w / 2, y1, z],
    [x + w / 2, y2, z], [x - w / 2, y2, z]);

  // Building shell, sidewalk, raised kerb and lower asphalt street.
  b.box('concrete:#4b4a47', 0, -0.18, -2.12, 11.6, 0.18, 4.24);
  b.box('concrete:#777772', 0, -0.16, 2.12, 13.2, 0.16, 4.24);
  b.box('concrete:#44484b', 0, -0.24, 5.42, 14.0, 0.14, 2.2);
  b.box('stone:#b9b7b0', 0, -0.09, 4.3, 13.2, 0.14, 0.18);
  b.box('stone:#8f8e89', 0, 0.05, 4.22, 13.2, 0.025, 0.2);
  b.box('stone:#70716e', -5.72, 0, -2.1, 0.16, 8.4, 4.2);
  b.box('stone:#70716e', 5.72, 0, -2.1, 0.16, 8.4, 4.2);
  b.box('stone:#5d5e5d', 0, 0, -4.12, 11.6, 8.4, 0.16);
  b.box('concrete:#7e7f7c', 0, 8.38, -2.1, 11.6, 0.16, 4.2);

  // Small rectangular cobble setts, 35 cm grid over dark joints.
  const pav = ['#cbc9c4', '#c2c0ba', '#d3d1cc', '#bab7b1', '#c7c4bd', '#cfcdc6'];
  for (let ix = -15; ix < 16; ix++) for (let iz = 0; iz < 10; iz++) {
    const x = ix * 0.39 + 0.195, z = 0.22 + iz * 0.39;
    b.floor(pav[Math.floor(hex(ix, iz) * 6)], x, z, 0.378, 0.378, 0.004);
  }
  for (let k = 0; k < 3; k++) b.floor('#b6b4ae', 0, 4.4 + k * 0.55, 13.0, 0.5, -0.099);
  for (let k = 0; k < 7; k++) b.box('stone:#4c4e4e', -1.1 + k * 0.12, 0.012, 4.12, 0.055, 0.014, 0.26);
  for (let k = 0; k < 4; k++) b.box('#d8b84d', 2.3 + k * 0.72, -0.092, 4.62 + k * 0.16, 0.42, 0.006, 0.075);

  // Twin stainless hoop bollards flanking the approach.
  function hoop(x, z) {
    const w = 0.42, rad = 0.034, top = 0.94, cy = top - w / 2;
    b.rod(chrome, [x - w / 2, 0.02, z], [x - w / 2, cy, z], rad, rad, 7);
    b.rod(chrome, [x + w / 2, 0.02, z], [x + w / 2, cy, z], rad, rad, 7);
    for (let k = 0; k < 8; k++) {
      const a = Math.PI - k * Math.PI / 8, c = a - Math.PI / 8;
      b.rod(chrome, [x + w / 2 * Math.cos(a), cy + w / 2 * Math.sin(a), z],
        [x + w / 2 * Math.cos(c), cy + w / 2 * Math.sin(c), z], rad, rad, 7);
    }
    for (const s of [-1, 1]) {
      b.disc('metal:#9fa3a2', x + s * w / 2, z, 0.004, 0.065, 0.065, 0.016, 10);
      b.rod('metal:#9fa3a2', [x + s * w / 2, 0.018, z], [x + s * w / 2, 0.1, z], 0.045, 0.04, 7);
    }
  }
  hoop(-1.78, 2.38); hoop(1.12, 2.32);

  // Left stone planter with clipped hedges and a small red/white flower bed.
  b.box('stone:#d0cec6', -3.72, 0, 1.28, 2.16, 0.28, 0.96);
  b.box('stone:#c5c2ba', -5.05, 0, 1.62, 1.62, 0.38, 1.28);
  b.box('stone:#e1dfd7', -3.72, 0.28, 1.28, 2.2, 0.05, 1.0);
  b.box('stone:#e1dfd7', -5.05, 0.38, 1.62, 1.66, 0.05, 1.32);
  for (let k = 0; k < 3; k++) {
    const cx = -4.35 + k * 0.64, cz = 1.08 + (k % 2) * 0.06, cy = k === 0 ? 0.64 : 0.62;
    b.ball('#3f5b2d', cx, cy, cz, 0.36, 0.28, 0.27, 8);
    for (let j = 0; j < 5; j++) {
      const a = j * 1.26 + k, rr = 0.2 + 0.08 * (j % 2);
      b.ball(leaf[j % 3], cx + Math.cos(a) * rr, cy + 0.13 + 0.08 * Math.sin(j * 2.1),
        cz + Math.sin(a) * 0.18, 0.2, 0.16, 0.16, 7);
    }
  }
  b.ball('#45652f', -5.05, 0.53, 1.62, 0.62, 0.16, 0.45, 8);
  for (let k = 0; k < 16; k++) {
    const a = hex(k, 3) * 6.28, r = 0.12 + 0.46 * hex(k, 7);
    b.ball(k % 3 === 0 ? '#f1eee6' : k % 3 === 1 ? '#c83b48' : '#e1848d',
      -5.05 + Math.cos(a) * r * 1.15, 0.66 + 0.05 * hex(k, 9), 1.62 + Math.sin(a) * r * 0.7,
      0.045, 0.04, 0.045, 6);
  }
  // Steps and two shallow stone planters at the left edge.
  b.box('stone:#cfcdc6', -5.62, 0, 2.2, 0.72, 0.18, 0.8);

  // Dark plinth and stone piers.
  for (const [x, w] of [[-3.31, 4.82], [1.8, 1.8]]) b.box(greyDark, x, 0, 0.02, w, 0.12, 0.14);
  for (const [x, w] of [[-2.41, 0.46], [2.44, 0.52]]) {
    b.box(grey, x, 0.12, 0.06, w, 3.68, 0.18);
    b.box(greyDark, x, 0.12, 0.06, w, 0.12, 0.18);
    for (let k = 0; k < 5; k++) qx('stone:#777a79', x, 0.45 + k * 0.72, 0.475 + k * 0.72, 0.153, w - 0.03);
    b.box('stone:#a3a5a3', x, 3.66, 0.06, w + 0.02, 0.14, 0.2);
  }
  b.box('metal:#2f6398', -2.41, 2.34, 0.16, 0.13, 0.13, 0.025);
  b.box('metal:#d7e3ef', -2.41, 2.395, 0.174, 0.055, 0.02, 0.01);

  // Black TARIK EDIZ bay at left with pale figure linework.
  b.box(black, -3.345, 0.12, -0.03, 1.34, 2.52, 0.12);
  qx('metal:#1b2325', -3.345, 0.15, 2.61, 0.036, 1.29);
  for (const [x, y, w, h] of [[-4.015, 1.38, 0.045, 2.48], [-2.675, 1.38, 0.045, 2.48],
    [-3.345, 2.625, 1.39, 0.045], [-3.345, 0.135, 1.39, 0.045]]) b.box(metal, x, y - h / 2, 0.04, w, h, 0.065);
  sign(-3.345, 2.36, 0.072, 1.06, 0.16, '', 'TARIK EDIZ', 'transparent', '#d2d6d5', 0);
  const figure = [[-3.43, 1.92], [-3.47, 1.78], [-3.37, 1.78], [-3.36, 1.62], [-3.48, 1.45],
    [-3.52, 1.15], [-3.45, 0.78], [-3.33, 0.78], [-3.35, 1.15], [-3.25, 1.42], [-3.21, 1.62],
    [-3.17, 1.77], [-3.3, 1.73], [-3.33, 1.86], [-3.43, 1.9]];
  for (let k = 0; k < figure.length - 1; k++)
    b.rod('metal:#9ea5a4', [figure[k][0], figure[k][1], 0.06], [figure[k + 1][0], figure[k + 1][1], 0.06], 0.008, 0.008, 5);
  b.ball('metal:#aab0ae', -3.39, 2.0, 0.06, 0.065, 0.09, 0.012, 7);
  for (let k = 0; k < 5; k++) b.box('#536062', -3.34 + (k % 2) * 0.03, 1.25 - k * 0.13, 0.06, 0.34 - k * 0.035, 0.012, 0.015);

  // Adjacent far-left dark bay and dark sign band (non-textual lines).
  b.box(black, -4.88, 0.12, -0.01, 1.64, 2.52, 0.14);
  qx('metal:#171d1f', -4.88, 0.16, 2.60, 0.062, 1.58);
  for (const x of [-5.7, -4.06]) b.box(metal, x, 0.12, 0.05, 0.055, 2.54, 0.09);
  b.box(black, -4.19, 2.68, 0.02, 3.02, 1.10, 0.18);
  qx('metal:#1a2022', -4.19, 2.74, 3.72, 0.116, 2.94);
  for (let k = 0; k < 4; k++) b.box('#77807f', -4.25 + k * 0.03, 3.12 + k * 0.12, 0.12, 1.1 - k * 0.16, 0.045, 0.012);
  b.box('metal:#9fa3a2', -4.19, 2.68, 0.11, 3.04, 0.04, 0.12);
  b.box('metal:#9fa3a2', -4.19, 3.74, 0.11, 3.04, 0.04, 0.12);

  // Centre black glass bay: emerald leaf emblem and gold calligraphic strokes.
  b.box(black, -1.542, 0.12, -0.03, 1.285, 2.48, 0.12);
  qx('metal:#1a2325', -1.542, 0.15, 2.58, 0.038, 1.235);
  b.ball(leaf[1], -1.95, 2.04, 0.057, 0.16, 0.11, 0.012, 8);
  b.ball(leaf[0], -1.88, 2.03, 0.065, 0.15, 0.085, 0.012, 8);
  b.rod(leaf[2], [-1.99, 1.99, 0.07], [-1.77, 2.09, 0.07], 0.008, 0.008, 5);
  const script = [[-1.58, 2.03], [-1.34, 2.13], [-1.23, 2.06], [-1.42, 2.07], [-1.25, 1.99], [-1.47, 1.97], [-1.52, 2.05]];
  for (let k = 0; k < script.length - 1; k++)
    b.rod(gold, [script[k][0], script[k][1], 0.065], [script[k + 1][0], script[k + 1][1], 0.065], 0.011, 0.009, 5);
  for (let k = 0; k < 4; k++) b.box(k ? '#687475' : '#b7a36d', -1.54 + k * 0.02, 1.75 - k * 0.11, 0.06, 0.72 - k * 0.14, 0.012, 0.014);
  for (const [x, y, w, h] of [[-2.18, 1.37, 0.04, 2.46], [-0.905, 1.37, 0.04, 2.46],
    [-1.542, 2.60, 1.31, 0.045], [-1.542, 0.14, 1.31, 0.04]]) b.box(metal, x, y - h / 2, 0.045, w, h, 0.07);

  // Double smoked-glass entrance doors with pale metal frames and chrome pulls.
  b.box('metal:#8e9291', 0, 2.46, 0.01, 1.88, 0.14, 0.18);
  b.box(metal, 0, 2.54, 0.08, 1.86, 0.05, 0.17);
  b.box(metal, -0.9, 0.07, 0.03, 0.075, 2.40, 0.16);
  b.box(metal, 0.9, 0.07, 0.03, 0.075, 2.40, 0.16);
  b.box(greyDark, 0, 0, 0.12, 1.88, 0.045, 0.34);
  b.box('metal:#8c9190', 0, 0.045, 0.07, 1.84, 0.025, 0.19);
  b.box('stone:#3b3e41', 0, 0.004, 0.27, 1.94, 0.022, 0.42);
  for (const s of [-1, 1]) {
    // Leaf frame (two stiles, top and bottom rails).
    b.box(metal, s * 0.805, 0.075, 0.025, 0.06, 2.39, 0.11);
    b.box(metal, s * 0.095, 0.075, 0.025, 0.06, 2.39, 0.11);
    b.box(metal, s * 0.45, 2.395, 0.025, 0.78, 0.07, 0.11);
    b.box(metal, s * 0.45, 0.075, 0.025, 0.78, 0.12, 0.11);
    // Smoked pane, bevel highlight and two diagonal sky reflections.
    b.box(smoke, s * 0.45, 0.195, 0.022, 0.675, 2.19, 0.022);
    b.quad('glass:#b6c7c5', [s * 0.20, 0.74, 0.036], [s * 0.29, 0.74, 0.036],
      [s * 0.54, 2.18, 0.036], [s * 0.45, 2.18, 0.036]);
    b.quad('glass:#93a9a8', [s * 0.55, 0.55, 0.036], [s * 0.61, 0.55, 0.036],
      [s * 0.74, 1.62, 0.036], [s * 0.68, 1.62, 0.036]);
    // Tall tubular pull with two stand-offs.
    const hx = s * 0.22;
    b.rod(chrome, [hx, 0.86, 0.105], [hx, 1.62, 0.105], 0.018, 0.018, 7);
    for (const y of [0.94, 1.54]) b.rod(chrome, [hx, y, 0.10], [hx, y, 0.05], 0.013, 0.013, 5);
  }
  b.box('metal:#e4e6e4', 0, 0.075, 0.035, 0.115, 2.39, 0.14);
  b.box(chrome, 0, 1.05, 0.108, 0.045, 0.16, 0.035);
  b.rod('metal:#a7adac', [0, 1.17, 0.108], [0.16, 1.17, 0.108], 0.014, 0.014, 6);

  // Dim showroom seen through the glass: floor, walls, lights and two gown forms.
  b.floor('stone:#3e3834', 0, -1.88, 1.74, 3.34, 0.05);
  qx('plaster:#2f2a28', 0, 0.05, 2.62, -3.54, 1.74);
  for (const s of [-1, 1]) b.box('plaster:#2a2725', s * 0.875, 0.05, -1.88, 0.06, 2.57, 3.34);
  b.box('plaster:#272422', 0, 2.58, -1.88, 1.74, 0.06, 3.34);
  for (let k = 0; k < 4; k++) {
    b.disc(warm, -0.55 + (k % 2) * 1.1, -0.75 - Math.floor(k / 2) * 1.35, 2.57, 0.045, 0.045, 0.018, 10);
  }
  b.box('metal:#54463a', 0, 1.25, -3.5, 1.16, 1.78, 0.04);
  b.quad('glass:#8b8d8a', [ -0.55, 1.29, -3.47 ], [ 0.55, 1.29, -3.47 ], [ 0.55, 2.99, -3.47 ], [ -0.55, 2.99, -3.47 ]);
  const gown = (x, z, key, top) => {
    b.lathe(key, x, z, 0.05, [[0, 0], [0.27, 0], [0.23, 0.52], [0.15, 1.08], [0.075, 1.34], [0, 1.38]], 12);
    b.lathe('metal:#2f2b2c', x, z, 1.38 + 0.05, [[0.07, 0], [0.085, 0.12], [0.11, 0.25], [0, 0.31]], 10);
    b.ball(top, x, 1.79, z, 0.07, 0.09, 0.07, 8);
    b.rod(bronze, [x - 0.13, 1.51, z], [x - 0.2, 1.72, z + 0.02], 0.025, 0.015, 6);
    b.rod(bronze, [x + 0.13, 1.51, z], [x + 0.2, 1.72, z + 0.02], 0.025, 0.015, 6);
  };
  gown(-0.4, -1.7, 'fabric:#6b2d39', '#3a2c2c');
  gown(0.38, -2.35, 'fabric:#cbbda8', '#3a2c2c');

  // Lavender KABOOS poster bay to the right of the doors.
  b.box('metal:#9d9f9d', 1.54, 0.12, -0.02, 1.30, 2.50, 0.10);
  qx(lavender, 1.54, 0.16, 2.58, 0.036, 1.26);
  for (const [x, y, w, h] of [[0.91, 1.37, 0.04, 2.48], [2.17, 1.37, 0.04, 2.48],
    [1.54, 2.60, 1.30, 0.045], [1.54, 0.14, 1.30, 0.04]]) b.box(metal, x, y - h / 2, 0.045, w, h, 0.07);
  sign(1.66, 2.16, 0.058, 0.80, 0.23, 'کابوس', '', 'transparent', posterInk, 0);
  for (let k = 0; k < 9; k++) {
    const row = k < 5 ? k : k + 1;
    b.box(k % 4 === 0 ? '#4c5788' : '#6c6e94', 1.14 + (k > 4 ? 0.08 : 0), 1.84 - row * 0.105, 0.05,
      0.26 + 0.07 * hex(k, 2), 0.018, 0.012);
  }
  for (let k = 0; k < 6; k++) {
    const x = 1.04 + (k % 2) * 0.08, y = 0.59 + Math.floor(k / 2) * 0.085;
    b.ball(k % 3 === 0 ? '#c54c60' : k % 3 === 1 ? '#6d4b84' : '#9d718f', x, y, 0.056, 0.032, 0.036, 0.012, 6);
    b.box('#565985', x + 0.15, y - 0.008, 0.052, 0.18, 0.018, 0.012);
  }
  // Pale product bottle with cyan ribbon swirl.
  b.box('#d5cae8', 1.73, 0.72, 0.055, 0.25, 1.05, 0.035);
  b.ball('#d5cae8', 1.73, 1.78, 0.055, 0.125, 0.12, 0.022, 10);
  b.box('metal:#d7d9e2', 1.73, 1.89, 0.06, 0.115, 0.11, 0.055);
  b.box('metal:#b3b6c4', 1.73, 2.0, 0.06, 0.105, 0.025, 0.05);
  b.box('#a8cfd4', 1.73, 1.50, 0.075, 0.27, 0.055, 0.018);
  b.rod('#7fc1ca', [1.61, 1.56, 0.08], [1.85, 1.47, 0.08], 0.03, 0.025, 6);
  b.box('#8f86ac', 1.73, 1.23, 0.078, 0.16, 0.035, 0.012);
  b.box('#5d5c80', 1.62, 0.28, 0.052, 0.44, 0.022, 0.014);

  // Louvered fascia sign with blue end blocks and Persian lettering.
  b.box('metal:#aeb1af', 0, 2.68, 0.05, 4.46, 1.12, 0.20);
  b.box('metal:#d2d4d0', 0, 2.75, 0.16, 4.26, 0.98, 0.015);
  for (let k = 0; k < 9; k++) {
    const y = 2.79 + k * 0.108;
    b.box(k % 2 ? '#e9eae5' : '#e2e4de', 0, y, 0.176, 4.26, 0.073, 0.02);
    b.box('#8c9290', 0, y - 0.017, 0.172, 4.26, 0.012, 0.012);
  }
  for (const x of [-1.86, 1.86]) {
    b.box('metal:#6f7c8f', x, 2.77, 0.18, 0.36, 0.92, 0.035);
    for (let k = 0; k < 11; k++) {
      b.box(k % 2 ? '#41619a' : k % 3 ? '#335189' : '#5271a8', x, 2.80 + k * 0.08, 0.20, 0.34, 0.055, 0.018);
      b.box('#c6ccd3', x, 2.785 + k * 0.08, 0.205, 0.34, 0.012, 0.012);
    }
  }
  for (const [y, h] of [[2.68, 0.06], [3.74, 0.06]]) b.box('metal:#d4d6d4', 0, y, 0.15, 4.48, h, 0.22);
  for (const x of [-2.21, 2.21]) b.box('metal:#c4c7c5', x, 2.70, 0.15, 0.06, 1.08, 0.22);
  sign(0, 3.22, 0.196, 2.72, 0.40, 'گالری لباس', '', 'transparent', '#2f457e', 0);
  b.rod('#2f457e', [-0.58, 2.96, 0.196], [0.28, 2.96, 0.196], 0.008, 0.008, 5);
  b.box(gold, -0.25, 3.0, 0.196, 0.10, 0.20, 0.014);
  b.ball(gold, -0.25, 3.23, 0.196, 0.04, 0.045, 0.012, 7);
  for (let k = 0; k < 3; k++) b.box('#757f90', 0.36 + k * 0.22, 2.84, 0.196, 0.16 - k * 0.025, 0.014, 0.012);

  // White aluminium composite cladding band and upper glazed gallery context.
  b.box(white, 0, 3.82, 0.02, 11.6, 1.46, 0.18);
  for (let k = -5; k <= 5; k++) b.box('metal:#b7bab8', k * 0.96, 3.86, 0.115, 0.014, 1.38, 0.012);
  b.box('metal:#c8cac8', 0, 3.82, 0.12, 11.6, 0.045, 0.03);
  b.box('metal:#c8cac8', 0, 5.255, 0.12, 11.6, 0.045, 0.03);
  b.box('stone:#2e393e', 0, 5.30, -1.45, 11.6, 3.08, 0.12);
  b.floor('stone:#3a4246', 0, -0.74, 11.6, 1.42, 5.31);
  b.box(blackGlass, 0, 5.30, 0.0, 11.6, 3.08, 0.04);
  for (let k = -3; k <= 3; k++) b.box('metal:#d5d7d4', k * 1.6, 5.30, 0.035, 0.085, 3.06, 0.10);
  b.box('metal:#cfd1ce', 0, 5.30, 0.045, 11.6, 0.075, 0.11);
  for (let k = 0; k < 6; k++) {
    const x = -4.3 + k * 1.72;
    b.rod(metal, [x, 7.2, -0.65], [x, 8.34, -0.65], 0.014, 0.014, 5);
    b.ball('glow:#fff0d2', x, 6.95, -0.65, 0.16, 0.17, 0.16, 10);
  }
  b.box(white, 0, 8.36, 0.02, 11.6, 0.22, 0.20);

  // Right-hand stone bay, timber lattice gate, steps and white handrail.
  b.box('plaster:#ddd8cb', 4.2, 0.12, -0.08, 3.0, 2.52, 0.12);
  b.box(woodDark, 3.48, 0.14, 0.03, 1.40, 2.42, 0.08);
  for (let k = 0; k < 7; k++) b.box(wood, 2.83 + k * 0.215, 0.14, 0.085, 0.055, 2.42, 0.055);
  for (let k = 0; k < 11; k++) b.box(wood, 3.48, 0.2 + k * 0.22, 0.09, 1.38, 0.045, 0.055);
  b.box(woodDark, 3.48, 2.54, 0.08, 1.46, 0.10, 0.10);
  b.box(woodDark, 3.48, 0.12, 0.08, 1.46, 0.10, 0.10);
  b.box('metal:#1c2326', 4.88, 0.15, 0.05, 1.25, 2.48, 0.10);
  b.box('stone:#aaa69a', 4.2, 2.66, 0.02, 3.0, 1.12, 0.18);
  b.box('metal:#7b2c31', 4.2, 2.82, 0.115, 2.5, 0.12, 0.02);
  for (let k = 0; k < 3; k++) {
    const h = 0.16 * (k + 1), x = 4.35 + k * 0.47;
    b.box('stone:#c8c5bd', x, 0, 0.6, 0.48, h, 1.0);
    b.box('stone:#b6b4ac', x, h, 0.6, 0.5, 0.024, 1.02);
  }
  // Handrail rising to the right along the three steps.
  const railZ = 0.98;
  for (const [x, base, top] of [[4.3, 0.16, 1.06], [4.95, 0.32, 1.24], [5.56, 0.48, 1.44]]) {
    b.rod(chrome, [x, base, railZ], [x, top, railZ], 0.022, 0.022, 7);
    b.disc('metal:#9fa3a2', x, railZ, base, 0.05, 0.05, 0.016, 8);
  }
  b.rod(chrome, [4.28, 1.06, railZ], [5.58, 1.44, railZ], 0.028, 0.028, 8);
  b.rod(chrome, [4.28, 0.66, railZ], [5.58, 0.98, railZ], 0.02, 0.02, 7);

  // Terracotta pots with shrubs beside the doorway and steps.
  function pot(x, z, r, h) {
    b.lathe('tile:#a85b3b', x, z, 0, [[0, 0], [r * 0.62, 0], [r, h * 0.72], [r * 1.07, h * 0.9],
      [r, h], [r * 0.82, h], [0, h * 0.92]], 12);
    b.disc('stone:#3c342b', x, z, h * 0.9, r * 0.82, r * 0.82, 0.012, 10);
    const cy = h + 0.24;
    b.ball('#3d5c2d', x, cy, z, r * 1.05, 0.28, r * 1.05, 8);
    for (let k = 0; k < 5; k++) {
      const a = k * 1.31, rr = r * (0.35 + 0.35 * (k % 2));
      b.ball(leaf[k % 3], x + Math.cos(a) * rr, cy + 0.12 + 0.07 * (k % 3), z + Math.sin(a) * rr,
        r * 0.55, 0.15, r * 0.55, 7);
    }
  }
  pot(2.98, 1.28, 0.24, 0.4);
  pot(3.6, 1.68, 0.2, 0.33);
  pot(5.42, 1.55, 0.25, 0.42);
}
