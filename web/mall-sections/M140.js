export const section = {
  title: 'Night elevation · illuminated curved tower, pixel facade and lattice canopy',
  fa: 'نمای شبانه · برج منحنی نورپردازی‌شده، نمای پیکسلی و سایه‌بان مشبک',
  photos: [
    // Balad, Atlas Mall Tehran gallery (shared refs atlas, day facade study)
    'https://balad.ir/p/%D8%A7%D8%B7%D9%84%D8%B3-%D9%85%D8%A7%D9%84-tehran-nei-hesar-bo-ali_shopping-mall-PA6WKTk59oVjhz/gallery',
    // Balad poi_photo-970504 and poi_photo-402831, day views of tower and green walls
    'https://cdn.balad.ir/crowd-images/all/original/142850c749d24dc88e3ccaa2aadbbff2-ei_1653111198244.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/ei_1630591332805.jpg',
    // RGE night identity film for Atlas Mall, Tehran (reviewed night reference)
    'https://www.aparat.com/v/g2353h8',
    // Lighting and digital facade films
    'https://www.aparat.com/v/d192519',
    'https://www.aparat.com/v/med6M'
  ],
  observed: 'A curved glazed tower carries a stack of red-orange LED-washed spandrel ribbons with bright amber lower lips, wrapping around full-height dark-green living-wall strips seeded with yellow-green pin lights. A curved right wing repeats the ribbons under a slatted crown with a blue-cyan-magenta RGB roof-edge line and a gold-lit louver screen. The central stone portal has a cyan-to-magenta glowing pixel-mosaic panel below a dark canopy edged with blue, violet and magenta bulbs. At left the cream stone podium carries a teal sign with gold “اطلس مال / atlas mall” lettering and a glass roof balustrade. A curved lattice glass canopy glows turquoise and green with dense pin lights.',
  estimated: 'Storey heights, facade radii and building widths are scaled from the photographs; nine tower ribbon levels and four wing ribbon levels are a close approximation. Rear volumes, roof depth, interior fit-out, the exact LED pixel layout and the timing/colour cycling of the RGB nodes are compressed or inferred. Only the verified Atlas Mall wordmark is lettered; smaller signs are represented by their light and colour only.',
  camera: [2.5, 9.5, 38],
  target: [0.5, 13.5, 0]
};

export function draw(b, sign) {
  const {sin, PI, abs, min, max, round, floor, pow} = Math;
  const box = (...a) => b.box(...a), q = (...a) => b.quad(...a);
  const rod = (...a) => b.rod(...a), ball = (...a) => b.ball(...a);

  // Deterministic pseudo-random helper; no Math.random anywhere in the module.
  const hsh = n => {
    const v = sin(n * 127.1 + 311.7) * 43758.5453123;
    return v - floor(v);
  };
  const cmix = (a, c, t) => {
    const A = parseInt(a.slice(1), 16), C = parseInt(c.slice(1), 16);
    const r = round(((A >> 16) & 255) + (((C >> 16) & 255) - ((A >> 16) & 255)) * t);
    const g = round(((A >> 8) & 255) + (((C >> 8) & 255) - ((A >> 8) & 255)) * t);
    const bl = round((A & 255) + ((C & 255) - (A & 255)) * t);
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1);
  };
  const pal = (stops, t) => {
    for (let i = 1; i < stops.length; i++) {
      if (t <= stops[i][0]) {
        const a = stops[i - 1], c = stops[i];
        return cmix(a[1], c[1], (t - a[0]) / (c[0] - a[0]));
      }
    }
    return stops[stops.length - 1][1];
  };

  // Plan curves for the two curved facades.
  const zT = x => 1.75 - 0.04 * (x + 6.7) * (x + 6.7);
  const zW = x => 0.35 - 0.028 * (x - 11.2) * (x - 11.2);
  const qstrip = (key, x0, x1, n, y0, y1, fn, off = 0) => {
    for (let i = 0; i < n; i++) {
      const xa = x0 + (x1 - x0) * i / n, xb = x0 + (x1 - x0) * (i + 1) / n;
      const za = fn(xa) + off, zb = fn(xb) + off;
      q(key, [xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za]);
    }
  };

  // ---------------------------------------------------------------------------
  // Night paving, forecourt and road edge.
  b.box('concrete:#20212c', 0, -0.30, 14, 80, 0.30, 70);
  const tileCols = ['#343444', '#303040', '#3b394a', '#2c2c3b'];
  for (let i = -11; i <= 11; i++) for (let j = 0; j < 5; j++) {
    const x = i * 2.0, z = 3.5 + j * 2.0, t = hsh(i * 31 + j * 17 + 9);
    let col = tileCols[floor(hsh(i * 13 + j * 7) * 4)];
    if (abs(x + 1) < 5.5 && t > 0.35) col = ['#443a60', '#3d3558', '#4a335c', '#363456'][floor(t * 16) % 4];
    b.floor(col, x, z, 1.96, 1.96, 0.004);
  }
  // Road edge and curb beyond the tiled plaza.
  b.floor('concrete:#1d1e29', 0, 19.5, 80, 13, 0.008);
  box('stone:#565563', 0, 0, 12.62, 52, 0.16, 0.26);
  for (let i = -6; i <= 6; i++) box('glow:#d9c98e', i * 3.2, 0.012, 17.4, 1.5, 0.01, 0.12);

  // Front-left curved low planter wall (cream stone, seen curving across the forecourt).
  const wallPts = [[-22, 9.6], [-19, 8.5], [-16, 8.0], [-13, 8.15], [-10.5, 8.9], [-8.7, 9.9]];
  for (let i = 0; i < wallPts.length - 1; i++) {
    const [x0, z0] = wallPts[i], [x1, z1] = wallPts[i + 1];
    const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
    const nx = -dz / len * 0.19, nz = dx / len * 0.19;
    const O1 = [x0 + nx, z0 + nz], O2 = [x1 + nx, z1 + nz];
    const I1 = [x0 - nx, z0 - nz], I2 = [x1 - nx, z1 - nz];
    q('stone:#978c7e', [O1[0], 0, O1[1]], [O2[0], 0, O2[1]], [O2[0], 0.52, O2[1]], [O1[0], 0.52, O1[1]]);
    q('stone:#b3a797', [O1[0], 0.52, O1[1]], [O2[0], 0.52, O2[1]], [I2[0], 0.52, I2[1]], [I1[0], 0.52, I1[1]]);
    q('stone:#6f675d', [I2[0], 0, I2[1]], [I1[0], 0, I1[1]], [I1[0], 0.52, I1[1]], [I2[0], 0.52, I2[1]]);
    // Dark low shrubs tucked inside the wall.
    box('plaster:#193921', (x0 + x1) / 2, 0.5, (z0 + z1) / 2 - 0.35, 1.7, 0.34 + 0.18 * hsh(i * 7 + 2), 0.55);
  }
  // A few softly lit pine silhouettes flanking the forecourt (visible in day references).
  const pine = (x, z, h, seed, tint) => {
    rod('wood:#3b2a1d', [x, 0, z], [x, h * 0.55, z], 0.17, 0.10, 5);
    for (let k = 0; k < 5; k++) {
      const y = h * (0.43 + k * 0.12), r = (1.45 - k * 0.21) * (h / 5.4);
      const px = x + (hsh(seed + k * 11) - 0.5) * 0.55;
      const pz = z + (hsh(seed + k * 17 + 3) - 0.5) * 0.55;
      ball('plaster:' + tint[k % tint.length], px, y, pz, r * 1.25, r * 0.78, r * 1.25, 4);
    }
  };
  pine(-20.3, 8.1, 5.8, 4, ['#13301c', '#17371f', '#102a19']);
  pine(-7.9, 8.9, 4.9, 17, ['#15331e', '#193a21', '#112c1a']);
  pine(19.9, 6.4, 5.7, 29, ['#13301c', '#17371f', '#102a19']);
  pine(16.4, 8.3, 4.7, 43, ['#15331e', '#193a21', '#112c1a']);

  // ---------------------------------------------------------------------------
  // Curved main tower: glazed bays, ribbons, living walls, crown RGB nodes.
  const tBands = [2.8, 5.75, 8.7, 11.65, 14.6, 17.55, 20.5, 23.45, 26.4, 29.35];
  const towerBays = [[-15.6, -8.6, 13], [-7.15, -4.0, 5], [-0.25, 2.15, 4]];
  const bandCols = {
    front: 'glow:#df431c', mid: 'glow:#ff7b27', hot: 'glow:#ffd07a',
    top: 'glow:#6d2e20', bot: 'glow:#ff983b'
  };
  const band = (x0, x1, y, h, depth, fn, n, cols = bandCols) => {
    const yTop = y + h, y1 = y + 0.30 * h, y2 = y + 0.12 * h;
    for (let i = 0; i < n; i++) {
      const xa = x0 + (x1 - x0) * i / n, xb = x0 + (x1 - x0) * (i + 1) / n;
      const za = fn(xa), zb = fn(xb);
      q(cols.front, [xa, y1, za + 0.06], [xb, y1, zb + 0.06], [xb, yTop, zb + 0.06], [xa, yTop, za + 0.06]);
      q(cols.mid, [xa, y2, za + 0.065], [xb, y2, zb + 0.065], [xb, y1, zb + 0.065], [xa, y1, za + 0.065]);
      q(cols.hot, [xa, y, za + 0.07], [xb, y, zb + 0.07], [xb, y2, zb + 0.07], [xa, y2, za + 0.07]);
      q(cols.top, [xa, yTop, za + 0.06], [xb, yTop, zb + 0.06], [xb, yTop, zb - depth], [xa, yTop, za - depth]);
      q(cols.bot, [xa, y, za + 0.06], [xb, y, zb + 0.06], [xb, y, zb - depth], [xa, y, za - depth]);
    }
    const za0 = fn(x0), zb0 = fn(x1);
    q(cols.front, [x0, y, za0 + 0.06], [x0, y, za0 - depth], [x0, yTop, za0 - depth], [x0, yTop, za0 + 0.06]);
    q(cols.front, [x1, y, zb0 + 0.06], [x1, y, zb0 - depth], [x1, yTop, zb0 - depth], [x1, yTop, zb0 + 0.06]);
  };
  const glassPal = ['glow:#1f4b9f', 'glow:#2d66d6', 'glow:#5fc3e8', 'glow:#d1a24e', 'glow:#3c7fe0'];

  for (let bi = 0; bi < towerBays.length; bi++) {
    const [x0, x1, n] = towerBays[bi];
    qstrip('concrete:#0b1420', x0, x1, n, 0, 29.95, zT, -0.42);
    qstrip('glass:#132a40', x0, x1, n, 0, 29.95, zT, -0.18);
    // Vertical curtain-wall mullions.
    const nm = max(2, round((x1 - x0) / 1.25));
    for (let i = 0; i <= nm; i++) {
      const x = x0 + (x1 - x0) * i / nm;
      box('metal:#1c2330', x, 0, zT(x) - 0.11, 0.055, 29.95, 0.11);
    }
    // Floor-by-floor lit panes and blue ceiling pins.
    for (let fi = 0; fi < tBands.length; fi++) {
      const yb = fi === 0 ? 0 : tBands[fi - 1] + 0.58, yt = tBands[fi];
      const cells = max(1, round((x1 - x0) / 1.15));
      for (let c = 0; c < cells; c++) {
        const seed = bi * 97 + fi * 41 + c * 19 + 3;
        const h = hsh(seed);
        const xa = x0 + (c + 0.13) * (x1 - x0) / cells;
        const xb = x0 + (c + 0.87) * (x1 - x0) / cells;
        if (h > 0.835) {
          const hh = min(yt - yb - 0.55, 0.5 + 1.35 * hsh(seed + 2));
          const ya = yb + 0.26, yc = ya + hh;
          const key = glassPal[floor(hsh(seed + 5) * glassPal.length) % glassPal.length];
          q(key, [xa, ya, zT(xa) - 0.176], [xb, ya, zT(xb) - 0.176],
            [xb, yc, zT(xb) - 0.176], [xa, yc, zT(xa) - 0.176]);
          if (hsh(seed + 8) > 0.55) {
            q('glow:#c5ecff', [xa + 0.14, yc - 0.18, zT(xa + 0.14) - 0.174],
              [xb - 0.14, yc - 0.18, zT(xb - 0.14) - 0.174],
              [xb - 0.14, yc - 0.07, zT(xb - 0.14) - 0.174],
              [xa + 0.14, yc - 0.07, zT(xa + 0.14) - 0.174]);
          }
        }
        if (fi > 0 && hsh(seed + 12) > 0.79) {
          const xm = (xa + xb) / 2, ym = yt - 0.17;
          q('glow:#59a9ff', [xm - 0.07, ym, zT(xm) - 0.172], [xm + 0.07, ym, zT(xm) - 0.172],
            [xm + 0.07, ym + 0.09, zT(xm) - 0.172], [xm - 0.07, ym + 0.09, zT(xm) - 0.172]);
        }
      }
    }
  }
  // Continuous red-orange ribbons across the three glazed tower bays.
  for (const y of tBands) for (const [x0, x1, n] of towerBays) band(x0, x1, y, 0.58, 0.55, zT, n);

  // Living wall helper: dark leafy faceted clumps plus pinpoint yellow-green lights.
  const greens = ['#1d4023', '#275428', '#33662c', '#21492a', '#3f722f', '#183a21', '#2d5f33'];
  const pinCols = ['glow:#e6ff63', 'glow:#d3ff7a', 'glow:#6aff72', 'glow:#a8ffe3', 'glow:#fff08a', 'glow:#58ff95'];
  const greenWall = (x0, x1, y0, y1, fn, cols, rows, seed, lit = 0.35, off = 0.0) => {
    qstrip('fabric:#112a18', x0, x1, max(3, cols * 2), y0, y1, fn, off - 0.03);
    const dx = (x1 - x0) / cols, dy = (y1 - y0) / rows;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const sd = seed + i * 113 + j * 47;
      const x = x0 + (i + 0.5) * dx + (hsh(sd) - 0.5) * dx * 0.35;
      const yc = y0 + (j + 0.5) * dy + (hsh(sd + 1) - 0.5) * dy * 0.35;
      const w = dx * (0.55 + 0.38 * hsh(sd + 2));
      const h = dy * (0.45 + 0.32 * hsh(sd + 3));
      const z = fn(x) + off + 0.08 + 0.14 * hsh(sd + 4);
      const key = 'plaster:' + greens[floor(hsh(sd + 5) * greens.length) % greens.length];
      box(key, x, yc - h / 2, z, w, h, 0.12 + 0.12 * hsh(sd + 6));
    }
    const nc = max(2, round((x1 - x0) / 0.54));
    const nr = max(2, round((y1 - y0) / 0.54));
    const ldx = (x1 - x0) / nc, ldy = (y1 - y0) / nr;
    for (let i = 0; i < nc; i++) for (let j = 0; j < nr; j++) {
      const sd = seed * 7.3 + i * 53 + j * 97;
      if (hsh(sd) < lit) {
        const x = x0 + (i + 0.22 + 0.56 * hsh(sd + 1)) * ldx;
        const y = y0 + (j + 0.22 + 0.56 * hsh(sd + 2)) * ldy;
        const z = fn(x) + off + 0.27 + 0.16 * hsh(sd + 3);
        const sz = 0.055 + 0.105 * hsh(sd + 4);
        const key = pinCols[floor(hsh(sd + 5) * pinCols.length) % pinCols.length];
        box(key, x, y, z, sz, sz, 0.055);
      }
    }
  };
  greenWall(-8.6, -7.15, 0, 29.85, zT, 2, 25, 11, 0.36, 0.0);
  greenWall(-4.0, -0.25, 0, 29.85, zT, 6, 25, 23, 0.34, 0.0);
  greenWall(2.55, 6.35, 0, 13.35, zW, 6, 14, 37, 0.35, 0.0);

  // Tower crown: curved slatted parapet.
  qstrip('metal:#1c2531', -15.6, 2.15, 20, 29.93, 32.35, zT, -0.12);
  for (let i = 0; i < 6; i++) {
    qstrip('metal:#68788f', -15.58, 2.13, 20, 30.15 + i * 0.34, 30.31 + i * 0.34, zT, 0.015);
  }
  qstrip('metal:#8292a8', -15.6, 2.15, 20, 32.2, 32.36, zT, 0.02);
  for (let x = -15.4; x <= 2.0; x += 2.45) {
    box('metal:#29333f', x, 29.95, zT(x) - 0.06, 0.07, 2.35, 0.12);
  }
  // RGB roof-edge node row on the tower.
  const towerPal = [[0, '#ff4fc8'], [0.18, '#596cff'], [0.38, '#2fd6ff'], [0.58, '#59f3ff'],
    [0.74, '#4b8dff'], [0.88, '#a14dff'], [1, '#ff4ec4']];
  for (let i = 0; i <= 21; i++) {
    const x = -15.35 + i * (17.5 / 21), t = i / 21, z = zT(x) + 0.12;
    const key = 'glow:' + pal(towerPal, t);
    rod('metal:#29313c', [x, 32.32, z], [x, 32.48, z], 0.025, 0.025, 4);
    ball(key, x, 32.55, z, 0.155, 0.155, 0.155, 4);
    box('glow:#ffffff', x, 32.55, z + 0.09, 0.07, 0.07, 0.03);
  }

  // ---------------------------------------------------------------------------
  // Left stone podium with teal/gold Atlas Mall sign, entrance screen and glass rail.
  const bx = -14.075, bw = 9.45, bf = 3.2;
  box('stone:#c8bba6', bx, 0, 0.7, bw, 7.35, 5.0);
  // Stone cladding joints.
  for (const y of [1.25, 2.5, 3.75, 5.0, 6.25]) box('plaster:#8a7f70', bx, y, bf + 0.012, bw, 0.022, 0.02);
  for (let x = -18.45; x <= -9.6; x += 1.3) box('plaster:#8a7f70', x, 0, bf + 0.012, 0.022, 6.9, 0.02);
  // Dark overhanging cornice and warm cove beneath.
  box('metal:#252b37', bx, 6.95, 0.65, bw + 0.38, 0.42, 5.3);
  box('glow:#c59763', bx, 6.918, bf + 0.03, bw - 0.7, 0.026, 0.06);
  // Glass balustrade on the podium roof terrace.
  box('glass:#78aec2', bx, 7.37, bf - 0.03, bw - 0.25, 0.75, 0.035);
  box('metal:#aab4bf', bx, 8.12, bf - 0.03, bw - 0.1, 0.055, 0.075);
  for (const x of [-18.5, -16.3, -14.1, -11.9, -9.65]) {
    box('metal:#9da7b2', x, 7.37, bf - 0.02, 0.055, 0.78, 0.075);
  }
  // Teal sign panel with gold frame and lettering.
  box('glow:#0b4d44', -14.0, 3.42, bf + 0.03, 8.36, 2.24, 0.05);
  const frameCol = 'metal:#c7a35d';
  box(frameCol, -14.0, 5.68, bf + 0.06, 8.52, 0.055, 0.09);
  box(frameCol, -14.0, 3.39, bf + 0.06, 8.52, 0.055, 0.09);
  box(frameCol, -18.23, 3.39, bf + 0.06, 0.055, 2.35, 0.09);
  box(frameCol, -9.77, 3.39, bf + 0.06, 0.055, 2.35, 0.09);
  sign(-14.0, 4.54, bf + 0.07, 8.15, 2.08, 'اطلس مال', 'atlas mall', '#0b4d44', '#e8ca7a', 0);
  // Recessed bronze entrance with slender decorative fins under the sign.
  box('metal:#33200f', -15.85, 0, bf + 0.04, 3.55, 3.22, 0.08);
  for (let i = 0; i < 12; i++) {
    const x = -17.42 + i * 0.285;
    rod('metal:#8c5b32', [x, 0, bf + 0.105], [x, 3.16, bf + 0.105], 0.035, 0.035, 5);
  }
  box('metal:#704622', -15.85, 2.52, bf + 0.11, 3.35, 0.07, 0.05);
  box('metal:#252b37', -15.85, 3.25, bf + 0.36, 3.95, 0.14, 0.85);
  box('glow:#ffcb80', -15.85, 3.20, bf + 0.36, 3.45, 0.035, 0.10);

  // ---------------------------------------------------------------------------
  // Central entrance portal with glowing cyan-to-magenta pixel-mosaic screen.
  const bxe = -1.2, fe = 2.4;
  box('stone:#c9bca7', bxe, 0, 0.45, 7.4, 8.3, 3.9);
  // Header stone fascia and side pilasters around the screen.
  box('stone:#d5c6ae', bxe, 6.45, fe + 0.03, 7.75, 0.9, 0.2);
  box('stone:#c9bca6', -4.62, 0, fe + 0.03, 0.52, 6.45, 0.22);
  box('stone:#c9bca6', 2.24, 0, fe + 0.03, 0.52, 6.45, 0.22);
  // Gradient LED screen background.
  const sx0 = -4.35, sx1 = 1.95, sy0 = 1.25, sy1 = 6.45, sz = fe + 0.018;
  const screenPal = [[0, '#14e3ff'], [0.18, '#19c8ff'], [0.36, '#2f8eff'], [0.54, '#5b59ff'],
    [0.72, '#9c44ff'], [0.88, '#ea45dc'], [1, '#ff45b8']];
  const rows = 12;
  for (let r = 0; r < rows; r++) {
    const yt = sy1 - r * (sy1 - sy0) / rows, yb = yt - (sy1 - sy0) / rows;
    const key = 'glow:' + pal(screenPal, r / (rows - 1));
    q(key, [sx0, yb, sz], [sx1, yb, sz], [sx1, yt, sz], [sx0, yt, sz]);
  }
  // Dark blue pixel rectangles laid over the gradient in an irregular mosaic.
  const blocks = [
    [1, 0, 2, 1], [6, 0, 2, 1], [9, 0, 1, 1],
    [0, 1, 1, 1], [3, 1, 2, 2], [6, 1, 1, 1], [8, 1, 2, 1],
    [0, 2, 1, 2], [5, 2, 3, 2], [8, 2, 1, 1],
    [1, 3, 3, 1], [9, 3, 1, 1],
    [2, 4, 2, 1], [7, 4, 2, 1], [0, 4, 1, 2],
    [4, 5, 3, 1], [8, 5, 2, 1],
    [1, 6, 2, 1], [5, 6, 2, 1], [8, 6, 1, 1],
    [3, 7, 1, 1], [6, 7, 2, 1], [9, 7, 1, 1]
  ];
  const bcw = (sx1 - sx0) / 10, bch = (sy1 - sy0) / 8;
  const pixCols = ['glow:#1825a8', 'glow:#1d31c4', 'glow:#2420a6', 'glow:#1830cf'];
  for (let i = 0; i < blocks.length; i++) {
    const [c, r, w, h] = blocks[i];
    const x0 = sx0 + c * bcw + 0.025, x1 = sx0 + (c + w) * bcw - 0.025;
    const y1 = sy1 - r * bch - 0.025, y0 = sy1 - (r + h) * bch + 0.025;
    q(pixCols[i % pixCols.length], [x0, y0, sz + 0.012], [x1, y0, sz + 0.012],
      [x1, y1, sz + 0.012], [x0, y1, sz + 0.012]);
  }
  // Thin dark bezel around the screen and stone portal step.
  box('metal:#242a3c', bxe, 6.45, fe + 0.055, 6.42, 0.05, 0.06);
  box('metal:#242a3c', bxe, 1.2, fe + 0.055, 6.42, 0.05, 0.06);
  // Ground-level entrance glazing beneath the screen.
  box('glass:#16263a', bxe, 0, fe + 0.02, 6.3, 1.2, 0.05);
  q('glow:#1e56b8', [-2.6, 0.14, fe + 0.048], [-1.2, 0.14, fe + 0.048],
    [-1.2, 1.04, fe + 0.048], [-2.6, 1.04, fe + 0.048]);
  q('glow:#2a8e9c', [0.45, 0.14, fe + 0.048], [1.65, 0.14, fe + 0.048],
    [1.65, 1.04, fe + 0.048], [0.45, 1.04, fe + 0.048]);
  for (const x of [-4.35, -2.62, -1.2, 0.42, 1.95]) {
    box('metal:#20252f', x, 0, fe + 0.05, 0.055, 1.22, 0.06);
  }
  box('stone:#a99c88', bxe, 0, 2.92, 7.4, 0.09, 0.85);
  // Deep dark canopy over the portal with its line of blue/violet LED bulbs.
  box('metal:#212633', bxe, 7.35, 1.95, 8.45, 0.62, 3.5);
  box('metal:#4a505b', bxe, 7.94, 2.25, 8.55, 0.045, 3.1);
  box('metal:#151b25', bxe, 8.0, 3.63, 8.2, 0.13, 0.12);
  box('glow:#5849ff', bxe, 7.31, 3.28, 7.5, 0.035, 0.12);
  const eBulbs = ['#2c7cff', '#42d2ff', '#7661ff', '#ff48c8', '#368dff', '#42e2ff',
    '#ff47c0', '#4b7cff', '#39d8ff', '#a64bff', '#2f8cff'];
  for (let i = 0; i < 11; i++) {
    const x = -4.85 + i * 0.73, z = 3.64;
    rod('metal:#2b3340', [x, 8.12, z], [x, 8.24, z], 0.028, 0.028, 4);
    ball('glow:' + eBulbs[i], x, 8.31, z, 0.155, 0.155, 0.155, 4);
    box('glow:#f4ffff', x, 8.31, z + 0.09, 0.065, 0.065, 0.03);
  }

  // ---------------------------------------------------------------------------
  // Curved right wing: four lit storeys, slatted crown, RGB line and gold screen.
  const wBands = [5.0, 8.7, 12.4, 16.1, 19.8];
  const wx0 = 2.7, wx1 = 21.0;
  qstrip('concrete:#0b1420', wx0, wx1, 18, 0, 22.3, zW, -0.42);
  qstrip('glass:#14283b', wx0, wx1, 18, 0, 20.4, zW, -0.18);
  const wnm = 14;
  for (let i = 0; i <= wnm; i++) {
    const x = wx0 + (wx1 - wx0) * i / wnm;
    box('metal:#1b2330', x, 0, zW(x) - 0.11, 0.06, 20.42, 0.11);
  }
  const wFloors = [[0, 4.96]];
  for (let i = 1; i < wBands.length; i++) wFloors.push([wBands[i - 1] + 0.62, wBands[i]]);
  const wGlassPal = ['glow:#9fe45c', 'glow:#8be266', 'glow:#5ed6c1', 'glow:#e3c05b', 'glow:#4c8ee6'];
  for (let fi = 0; fi < wFloors.length; fi++) {
    const [yb, yt] = wFloors[fi], cells = 14;
    for (let c = 0; c < cells; c++) {
      const seed = 613 + fi * 71 + c * 23;
      const h = hsh(seed);
      const lit = fi === 0 ? 0.46 : 0.2;
      if (h < lit) {
        const xa = wx0 + (c + 0.10) * (wx1 - wx0) / cells;
        const xb = wx0 + (c + 0.90) * (wx1 - wx0) / cells;
        const hh = fi === 0 ? min(3.45, yt - yb - 0.5) * (0.72 + 0.28 * hsh(seed + 1))
          : min(1.8, yt - yb - 0.75) * (0.55 + 0.45 * hsh(seed + 1));
        const ya = yb + (fi === 0 ? 0.22 : 0.35) + 0.18 * hsh(seed + 2);
        const yc = ya + hh;
        const key = wGlassPal[floor(hsh(seed + 4) * wGlassPal.length) % wGlassPal.length];
        q(key, [xa, ya, zW(xa) - 0.176], [xb, ya, zW(xb) - 0.176],
          [xb, yc, zW(xb) - 0.176], [xa, yc, zW(xa) - 0.176]);
      }
      if (fi > 0 && hsh(seed + 9) > 0.8) {
        const xm = wx0 + (c + 0.5) * (wx1 - wx0) / cells, ym = yt - 0.18;
        q('glow:#61a9ff', [xm - 0.07, ym, zW(xm) - 0.172], [xm + 0.075, ym, zW(xm) - 0.172],
          [xm + 0.075, ym + 0.1, zW(xm) - 0.172], [xm - 0.07, ym + 0.1, zW(xm) - 0.172]);
      }
    }
  }
  for (const y of wBands) band(wx0, wx1, y, 0.62, 0.55, zW, 16);

  // Wing crown, gold louver screen, warm cornice wash and RGB roof nodes.
  qstrip('metal:#1b2431', wx0, wx1, 18, 20.42, 22.32, zW, -0.10);
  for (let i = 0; i < 5; i++) {
    qstrip('metal:#677a91', wx0, wx1, 18, 20.62 + i * 0.34, 20.78 + i * 0.34, zW, 0.012);
  }
  qstrip('metal:#8394aa', wx0, wx1, 18, 22.2, 22.36, zW, 0.02);
  qstrip('glow:#ffac45', wx0 + 0.03, wx1 - 0.03, 18, 20.44, 20.56, zW, 0.055);
  const gpx = 4.15, gpz = zW(gpx) + 0.34;
  box('metal:#2d2219', gpx, 17.15, gpz, 2.3, 4.95, 0.16);
  for (let i = 0; i < 7; i++) {
    box('glow:#ffb140', gpx, 17.40 + i * 0.67, gpz + 0.10, 2.08, 0.19, 0.065);
  }
  box('glow:#ffcf7a', gpx - 1.12, 17.15, gpz + 0.10, 0.09, 4.95, 0.11);
  box('glow:#ffcf7a', gpx + 1.12, 17.15, gpz + 0.10, 0.09, 4.95, 0.11);
  const wingPal = [[0, '#ffb347'], [0.13, '#4ed3ff'], [0.33, '#bff6ff'], [0.52, '#3b8cff'],
    [0.72, '#67eaff'], [0.88, '#a75cff'], [1, '#ff4cc9']];
  for (let i = 0; i <= 22; i++) {
    const x = 3.05 + i * (17.6 / 22), t = i / 22, z = zW(x) + 0.12;
    const key = 'glow:' + pal(wingPal, t);
    rod('metal:#29313c', [x, 22.3, z], [x, 22.46, z], 0.025, 0.025, 4);
    ball(key, x, 22.52, z, 0.155, 0.155, 0.155, 4);
    box('glow:#ffffff', x, 22.52, z + 0.09, 0.065, 0.065, 0.03);
  }

  // ---------------------------------------------------------------------------
  // Curved glass-and-steel lattice canopy on the right, with turquoise sparkle.
  const cx0 = 3.15, cx1 = 9.85, cz0 = 0.15, cz1 = 4.55, cy0 = 4.7, ch = 3.1;
  const CP = (i, j) => {
    const t = j / 8;
    return [
      cx0 + (cx1 - cx0) * i / 8,
      cy0 + ch * pow(Math.max(0, sin(PI * t)), 0.85),
      cz0 + (cz1 - cz0) * t
    ];
  };
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    q('glass:#1a4b50', CP(i, j), CP(i + 1, j), CP(i + 1, j + 1), CP(i, j + 1));
  }
  // Arch ribs, purlins and diagonal lattice.
  for (let i = 0; i <= 8; i++) for (let j = 0; j < 8; j++) {
    rod(i === 0 ? 'glow:#79efcc' : 'metal:#90a4b7', CP(i, j), CP(i, j + 1),
      i === 0 ? 0.034 : 0.046, i === 0 ? 0.034 : 0.046, 4);
  }
  for (let j = 1; j < 8; j++) rod('metal:#768b9d', CP(0, j), CP(8, j), 0.038, 0.038, 4);
  rod('metal:#607586', CP(0, 0), CP(8, 0), 0.065, 0.065, 4);
  rod('metal:#607586', CP(0, 8), CP(8, 8), 0.065, 0.065, 4);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    if ((i + j) % 2 === 0) rod('metal:#7f95a8', CP(i, j), CP(i + 1, j + 1), 0.026, 0.026, 3);
    else rod('metal:#7f95a8', CP(i + 1, j), CP(i, j + 1), 0.026, 0.026, 3);
  }
  const sparkCols = ['glow:#6effd2', 'glow:#47dcc0', 'glow:#b2ff76',
    'glow:#fff18c', 'glow:#67ceff', 'glow:#a4ffd8'];
  for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8; j++) {
    const sd = 719 + i * 37 + j * 61;
    if (hsh(sd) < 0.62) {
      const [x, y, z] = CP(i, j);
      const sz = 0.06 + 0.085 * hsh(sd + 1);
      const key = sparkCols[floor(hsh(sd + 2) * sparkCols.length) % sparkCols.length];
      ball(key, x, y + 0.06, z, sz, sz, sz, 3);
    }
    if (i < 8 && hsh(sd + 5) < 0.28) {
      const a = CP(i, j), c = CP(i + 1, j);
      const sz = 0.045 + 0.05 * hsh(sd + 6);
      const key = sparkCols[floor(hsh(sd + 7) * sparkCols.length) % sparkCols.length];
      box(key, (a[0] + c[0]) / 2, (a[1] + c[1]) / 2 + 0.04, (a[2] + c[2]) / 2, sz, sz, sz);
    }
  }
  // Lower rail of blue/violet bulbs in front of the lattice shell.
  box('metal:#1c222e', 6.5, 4.53, 4.6, 6.85, 0.10, 0.10);
  const railCols = ['glow:#4b7dff', 'glow:#a24cff', 'glow:#37cfff', 'glow:#ff4dc4'];
  for (let i = 0; i <= 14; i++) {
    const x = 3.2 + i * 0.47;
    ball(railCols[(i * 3 + 1) % railCols.length], x, 4.70, 4.60, 0.095, 0.095, 0.095, 3);
  }
}
