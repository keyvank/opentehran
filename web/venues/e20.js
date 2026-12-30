// Andisheh Books (Ketab-e Andisheh / Hafez-e Tarikhi-ye Irani), Enghelab St., Tehran.
// Source study: Balad listing gallery images poi_photo-2199201 (street caption/address,
// plaque 1238 in story overlay) and poi_photo-2199200 (interior wood shelving, book table,
// hand-lettered نشانک bookmark board). IBNA 525830 confirms address: Enghelab, opposite
// Tehran University main gate, No. 1248, Ketab-e Andisheh (Hafezeh Tarikhi-ye Irani).
export const venue = {
  name: 'Andisheh Books (Iranian Historical Memory)',
  fa: 'کتاب اندیشه (حافظه تاریخی ایرانی)',
  photos: [
    'https://balad.ir/p/2KNqhAHIvxAlaj/gallery', // viewed poi_photo-2199201 (street/address story) and poi_photo-2199200 (interior)
    'https://ibna.ir/news/525830', // event report confirms No. 1248 address; poster image inspected but not architectural
  ],
  observed: 'Exact matching Balad listing (35.700862, 51.396408, 2 m from roster pin): کتاب اندیشه (حافظه تاریخی ایرانی), Enghelab St., opposite Tehran University main gate, No. 1248, phone 02166175670, closed Fridays. Interior photo 2199200 shows a warm wood-grid bookshop: honey-oak cubby shelving packed with multicoloured upright spines on the left wall; dark-stained tall shelf at rear right holding a horizontal stack of thick green/white books and a front-facing black book with gold calligraphy; glass-top display table with stacks of white cover books with navy/turquoise calligraphy, dark green books with gold/cream lettering, and royal-blue cover books; a kraft-coloured board propped on the table hand-lettered نشانک with two rows of cream carded wooden bookmarks, some with coloured beads and geometric patterns; beige walls and warm ceiling lighting. Street photo 2199201 shows the Enghelab pavement, tree, temporary brown canopy/stall and neighbouring shopfronts during a holiday, with the address/name overlaid as an Instagram story.',
  estimated: 'Only one clear interior view and a partial street story photo of this exact branch exist on Balad; facade glazing/fascia and the "کتاب اندیشه" fascia sign are understated inferred storefront (exterior was never clearly photographed). Right wall, exact room dimensions, floor material, ceiling height, rear wall, shelf bay count and hidden sides are inferred. Photo 2199201 carries a story overlay reading plaque ۱۲۳۸ while the listing and IBNA state ۱۲۴۸; 1248 is used in metadata. The third legacy Balad photo poi_photo-100237 shows a different former bankfront at plaque 1250 and was not modelled. Temporary pavement stall/tent, people, hand-written story stickers and individual readable book titles are omitted or rendered as ornamental calligraphy.',
  width: 5.6, depth: 7.4, entry: 0.0,
  eye: [1.5, -0.85, 0.01], aim: [-0.35, -4.4],
  solids: [
    [-2.72, -3.7, 0.08, 3.7], [2.72, -3.7, 0.08, 3.7], [0, -7.32, 2.8, 0.08],
    [-1.74, -0.08, 0.94, 0.08], [1.74, -0.08, 0.94, 0.08],
    [-2.46, -3.65, 0.18, 3.3], [0.35, -3.15, 0.97, 0.52],
    [1.55, -7.04, 1.1, 0.23],
  ],
};

export function draw(b, sign) {
  const { sin, cos } = Math;
  const box = (...a) => b.box(...a);
  const rod = (k, A, B, r, r2 = r, n = 5) => b.rod(k, A, B, r, r2, n);
  // Quads on a right-hand wall (+X face), rear wall (+Z face), or horizontal surface.
  const xquad = (k, x, y0, y1, z0, z1) =>
    b.quad(k, [x, y0, z1], [x, y0, z0], [x, y1, z0], [x, y1, z1]);
  const zquad = (k, x0, x1, y0, y1, z) =>
    b.quad(k, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]);
  const hquad = (k, y, x0, x1, z0, z1) =>
    b.quad(k, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]);

  const W = 5.6, D = 7.4, H = 3.0;
  const plaster = 'plaster:#e7dac3', plasterC = 'plaster:#eee2cf',
    wood = 'wood:#c58948', wood2 = 'wood:#b9783a', woodD = 'wood:#9b6432',
    dark = 'wood:#2c2119', dark2 = 'wood:#3a2b20', metal = 'metal:#2c2825',
    glass = 'glass:#a9c1bd', paper = 'stone:#e8dfca';
  const spineCols = ['#8f2d24', '#c35a2c', '#dec27f', '#e9e1cb', '#5d7b47', '#2f5a49',
    '#d4a63a', '#b64929', '#7e3b2b', '#3a5877', '#d9d3bd', '#8c6a3d', '#a12f2e',
    '#f0ead7', '#4d6040', '#b97a34', '#264b5a', '#cbb887', '#e6bd41', '#3e7d7a'];

  // Floor slab, tiled finish, perimeter walls, ceiling and front storefront.
  box('stone:#8e8778', 0, -0.14, -3.7, W, 0.14, D);
  b.floor('tile:#b8a78e', 0, -3.7, W - 0.04, D - 0.04, 0.006);
  box(plaster, -2.72, 0, -3.7, 0.16, H, D);
  box(plaster, 2.72, 0, -3.7, 0.16, H, D);
  box(plaster, 0, 0, -7.32, W, H, 0.16);
  box(plasterC, 0, H, -3.7, W, 0.09, D);
  box('wood:#7a5431', 2.635, 0.02, -3.7, 0.04, 0.11, 7.2);
  box('wood:#7a5431', 0, 0.02, -7.235, 5.25, 0.11, 0.04);

  // Understated glazed shopfront: dark timber/bronze frame, side panes and central double door.
  const fascia = 'wood:#2e241b', plinth = 'wood:#3b2d21';
  box(fascia, 0, 2.58, -0.08, W, 0.42, 0.16);
  box('metal:#1d1a17', 0, 2.54, -0.06, W, 0.055, 0.21);
  sign(0, 2.80, 0.02, 1.72, 0.235, 'کتاب اندیشه', '', 'transparent', '#f3e7c8', 0);
  for (const s of [-1, 1]) {
    box(plinth, s * 1.70, 0, -0.08, 1.72, 0.48, 0.16);
    box(glass, s * 1.70, 0.48, -0.075, 1.70, 2.04, 0.025);
    box(metal, s * 0.86, 0, -0.06, 0.055, 2.56, 0.10);
    box(metal, s * 2.56, 0, -0.06, 0.055, 2.56, 0.10);
    box(metal, s * 1.70, 0.46, -0.06, 0.05, 2.10, 0.095);
    box(metal, s * 1.70, 0.48, -0.06, 1.70, 0.05, 0.095);
    box(metal, s * 1.70, 2.48, -0.06, 1.70, 0.06, 0.095);
  }
  for (const x of [-0.82, 0, 0.82]) box(metal, x, 0, -0.06, 0.055, 2.56, 0.10);
  box(metal, 0, 2.50, -0.06, 1.70, 0.06, 0.10);
  box(glass, -0.41, 0.08, -0.073, 0.76, 2.38, 0.022);
  box(glass, 0.41, 0.08, -0.073, 0.76, 2.38, 0.022);
  for (const s of [-1, 1]) {
    box(metal, s * 0.41, 0.02, -0.06, 0.76, 0.08, 0.09);
    rod('metal:#b69a5c', [s * 0.16, 0.95, -0.012], [s * 0.16, 1.45, -0.012], 0.018, 0.018, 7);
    box('metal:#9d854d', s * 0.16, 0.92, -0.032, 0.042, 0.045, 0.06);
    box('metal:#9d854d', s * 0.16, 1.43, -0.032, 0.042, 0.045, 0.06);
  }
  box('stone:#8f897c', 0, 0, -0.08, 1.68, 0.025, 0.16);
  box('fabric:#4a3f33', 0, 0.006, -0.62, 1.28, 0.018, 0.52);

  // Honey-wood grid shelving along the left wall, 7 cubby rows x 14 bays.
  const zStart = -0.35, bayW = 0.47;
  box(woodD, -2.61, 0, -3.65, 0.06, 2.84, 6.60);
  box('wood:#87552c', -2.46, 0, -3.65, 0.36, 0.105, 6.60);
  for (let r = 0; r < 8; r++)
    box(r % 2 ? wood2 : wood, -2.46, 0.105 + r * 0.38, -3.65, 0.36, 0.035, 6.60);
  for (let j = 0; j <= 14; j++)
    box(woodD, -2.46, 0.105, zStart - j * bayW, 0.36, 2.695, 0.035);

  // Books: mostly upright spines, with occasional face-out covers and horizontal piles.
  for (let r = 0; r < 7; r++) {
    const yB = 0.145 + r * 0.38;
    for (let j = 0; j < 14; j++) {
      const hi = zStart - j * bayW - 0.018;
      const lo = zStart - (j + 1) * bayW + 0.018;
      const mid = (hi + lo) / 2, span = hi - lo;
      const mode = (r * 7 + j * 11) % 13;
      if (mode === 0) {
        const c = spineCols[(r * 4 + j * 3) % spineCols.length];
        box(c, -2.44, yB, mid, 0.032, 0.278, 0.215);
        xquad('#efe4cb', -2.423, yB + 0.07, yB + 0.20, mid + 0.055, mid - 0.035);
        xquad(c, -2.422, yB + 0.11, yB + 0.155, mid + 0.012, mid - 0.012);
        xquad('#d7b25c', -2.421, yB + 0.128, yB + 0.138, mid + 0.045, mid - 0.045);
      } else if (mode === 1 || mode === 2) {
        let yy = yB;
        for (let k = 0; k < 4; k++) {
          const c = spineCols[(r * 5 + j * 3 + k * 7) % spineCols.length];
          const t = 0.034 + ((k + r) % 2) * 0.006;
          if (yy + t > yB + 0.32) break;
          box(c, -2.42, yy, mid, 0.205, t, span - 0.065);
          yy += t + 0.002;
        }
      } else {
        let zc = hi - 0.008, k = 0;
        while (zc - lo > 0.03 && k < 14) {
          const t = 0.022 + ((j * 3 + r * 2 + k * 5) % 5) * 0.007;
          if (zc - t < lo + 0.005) break;
          const h = 0.20 + 0.02 * ((r * 3 + j * 5 + k * 2) % 6);
          const c = spineCols[(r * 13 + j * 7 + k * 3 + k * k) % spineCols.length];
          box(c, -2.42, yB, zc - t / 2, 0.215, h, t);
          if (k % 3 === 0) {
            const lab = k === 0 ? '#e8d9b4' : (k % 2 ? '#d7b25c' : '#f1e8d5');
            xquad(lab, -2.311, yB + h * 0.55, yB + h * 0.55 + 0.035,
              zc - t * 0.82, zc - t * 0.18);
          }
          zc -= t + 0.002;
          k++;
        }
      }
    }
  }

  // Glass-top display table in the foreground, dark timber frame and lower shelf.
  const tx = 0.35, tz = -3.15, tw = 1.92, td = 1.02, tTop = 0.77;
  box('glass:#b8cfcc', tx, 0.735, tz, tw, 0.035, td);
  for (const s of [-1, 1]) {
    box(dark2, tx, 0.688, tz + s * (td / 2 - 0.035), tw, 0.05, 0.06);
    box(dark2, tx + s * (tw / 2 - 0.035), 0.688, tz, 0.06, 0.05, td - 0.08);
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1])
    box(dark2, tx + sx * (tw / 2 - 0.08), 0, tz + sz * (td / 2 - 0.08), 0.065, 0.69, 0.065);
  box('wood:#30241b', tx, 0.18, tz, tw - 0.12, 0.035, td - 0.12);
  // A few reserve books on the lower shelf seen through the glass.
  for (const [x, z, n] of [[-0.15, -3.25, 3], [0.95, -3.05, 2]]) {
    for (let i = 0; i < n; i++) {
      box(i ? '#31503d' : '#e9e2cf', x + i * 0.012, 0.217 + i * 0.031, z,
        0.34, 0.029, 0.24);
    }
  }

  // Physical book stack helper: cream page blocks sandwiched by thin cover boards.
  const stack = (x, z, w, d, n, cover, page = paper) => {
    const t = 0.032;
    for (let i = 0; i < n; i++) {
      const ox = [0, 0.012, -0.01, 0.006, -0.006][i % 5];
      const oz = [0, -0.008, 0.008, 0, 0.006][i % 5];
      const yb = tTop + 0.002 + i * t;
      box(page, x + ox, yb + 0.002, z + oz, w - 0.016, 0.026, d - 0.016);
      box(cover, x + ox, yb, z + oz, w, 0.004, d);
      box(cover, x + ox, yb + t - 0.004, z + oz, w, 0.004, d);
    }
    return tTop + 0.002 + n * t;
  };
  const yStack = (n) => tTop + 0.002 + n * 0.032 + 0.001;

  // Front-centre pile of white books with navy/turquoise calligraphic motif.
  stack(0.80, -2.90, 0.44, 0.31, 5, '#f5f1e5');
  let y = yStack(5);
  hquad('#27a8b5', y, 0.88, 0.97, -3.01, -2.92);
  hquad('#25487a', y, 0.76, 0.79, -2.98, -2.82);
  hquad('#25487a', y, 0.81, 0.835, -2.97, -2.84);
  hquad('#2ea6b3', y, 0.72, 0.86, -2.915, -2.89);
  hquad('#25487a', y, 0.72, 0.845, -2.86, -2.835);
  hquad('#25487a', y, 0.84, 0.90, -2.955, -2.93);
  hquad('#5b6370', y, 0.66, 0.77, -2.795, -2.785);
  hquad('#5b6370', y, 0.80, 0.92, -2.775, -2.765);

  // Left pile of dark green books with cream/gold lettering blocks.
  stack(-0.38, -3.02, 0.42, 0.31, 5, '#3f5a32');
  y = yStack(5);
  hquad('#f0e7cf', y, -0.52, -0.24, -3.115, -3.035);
  hquad('#c7a64f', y, -0.49, -0.27, -3.08, -3.068);
  hquad('#c7a64f', y, -0.45, -0.30, -3.045, -3.033);
  hquad('#d8bc70', y, -0.51, -0.46, -3.15, -3.07);

  // Back-left short white pile with blue ornament and grey title rules.
  stack(-0.28, -3.51, 0.37, 0.27, 3, '#f2eee2');
  y = yStack(3);
  hquad('#2c6b86', y, -0.40, -0.30, -3.59, -3.49);
  hquad('#4fa1a8', y, -0.36, -0.25, -3.55, -3.53);
  hquad('#7f8286', y, -0.42, -0.15, -3.475, -3.465);
  hquad('#7f8286', y, -0.42, -0.20, -3.452, -3.443);

  // Back-centre pile of royal-blue books with white/red label.
  stack(0.24, -3.44, 0.40, 0.29, 4, '#203f86');
  y = yStack(4);
  hquad('#f1ead7', y, 0.14, 0.36, -3.51, -3.49);
  hquad('#c94a3a', y, 0.27, 0.35, -3.565, -3.535);
  hquad('#d8d6c8', y, 0.13, 0.30, -3.39, -3.38);

  // Right foreground pair of olive-green books with gold oval-like motif.
  stack(1.16, -2.78, 0.26, 0.22, 2, '#486331');
  y = yStack(2);
  hquad('#d9c27c', y, 1.09, 1.23, -2.825, -2.815);
  hquad('#d9c27c', y, 1.11, 1.21, -2.795, -2.785);
  box('#2f4724', 1.13, y - 0.001, -2.79, 0.10, 0.002, 0.055);

  // Hand-lettered نشانک bookmark board standing on the table.
  const bx = 0.88, bz = -3.39, bw = 0.71, bh = 1.10, by = tTop + 0.002;
  box('#c99960', bx, by, bz, bw, bh, 0.028);
  rod('wood:#8c5f33', [bx, by + bh * 0.85, bz - 0.018], [bx, by + 0.04, bz - 0.24], 0.02);
  sign(bx, 1.79, bz + 0.018, 0.29, 0.085, 'نشانک', '', 'transparent', '#16130f', 0);
  // Top row: seven tall carded bookmarks with small beads/charms.
  const charms = ['#3c8d54', null, null, '#8a2230', '#e8e1c8', '#b7b0a2', '#246fa8'];
  for (let i = 0; i < 7; i++) {
    const px = bx + (i - 3) * 0.089, top = 1.70, ph = 0.40, pw = 0.066;
    box('#efe2c4', px, top - ph, bz + 0.017, pw, ph, 0.012);
    box('metal:#39342e', px, top + 0.004, bz + 0.020, 0.012, 0.022, 0.018);
    box('#7d6a4d', px, top - 0.032, bz + 0.024, 0.018, 0.008, 0.006);
    const bcol = i === 3 ? '#d9b77c' : (i === 5 ? '#c8c0a6' : '#c99c5f');
    box(bcol, px, top - 0.34, bz + 0.025, 0.022, 0.26, 0.006);
    zquad('#6e5b40', px - 0.014, px + 0.014, top - 0.078, top - 0.071, bz + 0.030);
    const c = charms[i];
    if (c) {
      if (i === 5) b.ball('metal:#b7b0a2', px, top - 0.385, bz + 0.031, 0.013, 0.013, 0.013, 7);
      else if (i === 4) b.ball('#ddd8cc', px, top - 0.385, bz + 0.031, 0.013, 0.013, 0.013, 7);
      else b.ball(c, px, top - 0.385, bz + 0.031, 0.014, 0.014, 0.014, 8);
    }
  }
  // Bottom row: ten shorter packages, wood bookmarks and patterned designs.
  for (let i = 0; i < 10; i++) {
    const px = bx + (i - 4.5) * 0.066, ph = 0.29, pw = 0.052;
    box('#f0e4c8', px, by + 0.025, bz + 0.018, pw, ph, 0.010);
    if (i <= 4 || i === 9) {
      const col = i === 9 ? '#b8874e' : '#c99c5f';
      box(col, px, by + 0.055, bz + 0.026, 0.020, 0.215, 0.006);
      box(col, px, by + 0.266, bz + 0.026, 0.012, 0.014, 0.006);
    } else if (i === 5) {
      box('#e8ddc5', px, by + 0.055, bz + 0.026, 0.020, 0.23, 0.006);
      zquad('#a4312d', px - 0.0045, px + 0.0045, by + 0.13, by + 0.142, bz + 0.030);
    } else {
      const base = i === 6 ? '#365c3e' : (i === 7 ? '#b33a38' : '#2e4c7d');
      const accent = i === 6 ? '#9e2b31' : (i === 7 ? '#2e4f86' : '#d47a35');
      box(base, px, by + 0.055, bz + 0.026, 0.024, 0.20, 0.006);
      zquad(accent, px - 0.007, px + 0.007, by + 0.11, by + 0.20, bz + 0.030);
      zquad(base, px - 0.004, px + 0.004, by + 0.13, by + 0.18, bz + 0.031);
      zquad(accent, px - 0.010, px + 0.010, by + 0.235, by + 0.246, bz + 0.030);
    }
    zquad('#6e5b40', px - 0.014, px + 0.014, by + 0.285, by + 0.291, bz + 0.030);
  }

  // Dark-stained tall cabinet at rear right with the photographed green/white book stack.
  const cx = 1.55, cz = -7.04, cw = 2.10, ch = 2.45;
  box(dark, cx, 0, -7.22, cw, ch, 0.04);
  for (const s of [-1, 1]) box(dark2, cx + s * (cw / 2 - 0.03), 0, cz, 0.06, ch, 0.38);
  for (const yy of [0.08, 0.68, 1.28, 1.88]) box(dark2, cx, yy, cz, cw - 0.06, 0.045, 0.38);
  box(dark, cx, 2.40, cz, cw + 0.06, 0.07, 0.42);
  // Thick green-cased, white-paged volumes stacked horizontally.
  for (let k = 0; k < 5; k++) {
    const yb = 1.335 + k * 0.078;
    box('#e7dfca', 1.32, yb + 0.010, -6.94, 0.38, 0.060, 0.27);
    box('#35513a', 1.32, yb, -6.94, 0.40, 0.012, 0.29);
    box('#35513a', 1.32, yb + 0.068, -6.94, 0.40, 0.012, 0.29);
  }
  // Standing black cover book with gold calligraphy-like strokes.
  box('#141512', 1.95, 1.33, -6.90, 0.25, 0.34, 0.045);
  for (const [x0, x1, y0, y1] of [
    [1.86, 1.885, 1.56, 1.61], [1.89, 1.92, 1.54, 1.60], [1.925, 1.95, 1.52, 1.60],
    [1.84, 1.93, 1.47, 1.495], [1.90, 2.04, 1.50, 1.53], [1.96, 2.05, 1.43, 1.48],
  ]) zquad('metal:#c9a04c', x0, x1, y0, y1, -6.876);
  // Filled lower rows of the cabinet with muted spines.
  const cabCols = ['#4b3528', '#2d3d34', '#6b2c26', '#c9b184', '#3b4b5b', '#7d5b35'];
  for (const [yy, maxH] of [[0.13, 0.31], [0.725, 0.31], [1.9, 0.30]]) {
    let x = 0.62;
    for (let k = 0; x < 2.48; k++) {
      const t = 0.034 + (k % 4) * 0.010;
      const h = Math.min(maxH, 0.22 + ((k * 7 + yy * 100) % 5) * 0.018);
      box(cabCols[(k * 5 + Math.round(yy * 10)) % cabCols.length],
        x + t / 2, yy, -6.94, t, h, 0.22);
      x += t + 0.003;
    }
  }

  // Ceiling track lights and warm spot heads.
  for (const x of [-1.55, 0.05, 1.25]) {
    rod('metal:#2d2b28', [x, 2.95, -0.70], [x, 2.95, -6.40], 0.018, 0.018, 6);
    for (const z of [-1.3, -2.5, -3.8, -5.0, -6.1]) {
      box('metal:#2b2925', x, 2.92, z, 0.03, 0.04, 0.03);
      b.disc('metal:#2b2925', x, z, 2.83, 0.05, 0.05, 0.09, 10);
      b.disc('glow:#ffe4ae', x, z, 2.82, 0.035, 0.035, 0.012, 10);
    }
  }
}
