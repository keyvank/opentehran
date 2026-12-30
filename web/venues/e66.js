// SET Coffee, 852 Enghelab (between Ferdowsi and Kargah College), Tehran.
// Balad photos 4LGQJpgydut9no-1 (IMG_011, night frontage) and -0 (IMG_002, upper interior).
// CafeYab guide/set-coffee-roastery (branch address 852 Enghelab) has only product close-ups.
export const venue = {
  name: 'SET Coffee', fa: 'قهوه ست',
  photos: [
    'https://balad.ir/p/4LGQJpgydut9no/gallery', // IMG_011 frontage and IMG_002 interior wall/ceiling
    'https://www.cafeyab.com/guide/set-coffee-roastery', // 13--10, 1--130, 12--14 product close-ups only
  ],
  observed: 'Balad listing قهوه ست is 4 m from the roster point, at No. 852 Enghelab service road by Kharak/Nofel Loshato; photo shows the exact Enghelab shopfront. Honey pine-plank fascia with raised SET Coffee, glowing blue oval SET roundel, Persian قهوه ست above Set-Coffee.com, two blue lit boxes (wide one reads ۸۸۳۰۵۸۲۷), white cornice, whitewashed brick upper wall with old arches, floodlights and downpipe. Dark oxblood timber shopfront with big left display window (antique cream dial clock, white SET_COFFEE decal, aged paper SET Coffee plate), open central doorway, right window with reed blind, framed pink art, leaning cream sketch board, brass قهوه ست plaque, and steel strip beside a dark side door. Whitewashed brick/concrete dado to left. Interior photo shows cream tiled walls, glossy cream ceiling, picture frames (portrait, botanical, coffee beans, dandelion) and track spotlights.',
  estimated: 'Night photo perspective rectified; overall width 7.8 m, depth 6.6 m, fascia/shopfront heights and interior room depth inferred from the door and pane proportions. Hidden interior lower layout, counter and shelving are compressed from the glimpse through the doorway and the upper-wall photo. Far-right dark door treated as a side/stair door; upper facade continuation, display-window void and brick arch scars simplified. Night colour cast neutralised.',
  width: 7.8, depth: 6.6, entry: 0.45,
  eye: [0.05, 4.6, 0.11], aim: [-0.05, -0.35],
  solids: [
    [-2.02, -0.10, 1.88, 0.10], [2.47, -0.10, 1.43, 0.10],
    [-2.56, -3.35, 0.08, 3.25], [3.36, -3.35, 0.06, 3.25],
    [0.39, -6.53, 3.03, 0.07], [-3.82, -3.3, 0.08, 3.3], [3.82, -3.3, 0.08, 3.3],
    [-0.6, -3.15, 1.1, 0.30], [1.1, -6.27, 1.3, 0.14],
  ],
};

export function draw(b, sign) {
  const B = (k, x, y, z, w, h, d) => b.box(k, x, y, z, w, h, d);
  const { sin, cos, PI } = Math;
  const DARK = 'wood:#2a1c1a', DEEP = 'wood:#1c1413', TRIM = 'wood:#3b2823', RAIL = 'wood:#4a322c';
  const GLASS = 'glass:#73888d';
  // --- floor, shell and interior surfaces ---
  B('stone:#615648', 0, -0.14, -3.3, 7.8, 0.14, 6.6);
  b.floor('tile:#d2c4a4', 0.41, -3.25, 5.78, 6.36, 0.002);
  B('tile:#dcd0b4', 0.45, 0.0, -1.15, 1.02, 0.006, 2.25);
  B('tile:#332a24', -0.10, 0.0, -1.18, 0.055, 0.007, 2.34);
  B('tile:#332a24', 1.00, 0.0, -1.18, 0.055, 0.007, 2.34);
  // tile walls, upper plaster band and ceiling
  B('tile:#d7c5a0', -2.56, 0, -3.35, 0.16, 2.55, 6.3);
  B('tile:#d6c49f', 3.36, 0, -3.35, 0.12, 2.55, 6.3);
  B('tile:#d2c09a', 0.39, 0, -6.53, 6.06, 2.55, 0.14);
  B('plaster:#e0d0aa', -2.56, 2.55, -3.35, 0.16, 0.40, 6.3);
  B('plaster:#dfcfa9', 3.36, 2.55, -3.35, 0.12, 0.40, 6.3);
  B('plaster:#dfcfa9', 0.39, 2.55, -6.53, 6.06, 0.40, 0.14);
  B('plaster:#e2d2ae', 0.39, 2.95, -3.3, 6.06, 0.14, 6.6);
  B('plaster:#ecdfc0', -2.45, 2.82, -3.3, 0.10, 0.13, 6.2);
  B('plaster:#ecdfc0', 3.27, 2.82, -3.3, 0.10, 0.13, 6.2);
  B('plaster:#ecdfc0', 0.39, 2.82, -6.44, 5.8, 0.13, 0.10);
  // outer side walls and rooftop mass
  B('brick:#b9ac97', -3.82, 0, -3.3, 0.16, 4.92, 6.6);
  B('brick:#b9ac97', 3.82, 0, -3.3, 0.16, 4.92, 6.6);
  B('brick:#c1b39d', 0, 3.42, -3.3, 7.8, 1.5, 0.16);
  B('concrete:#8a8274', 0, 4.90, -3.3, 7.8, 0.10, 6.6);
  // --- upper facade: whitewashed brick, old arch scars, conduit and downpipe ---
  B('brick:#cbbda7', 0, 3.42, -0.11, 7.8, 1.5, 0.18);
  for (const [cx, cy, r] of [[-1.45, 3.95, 0.48], [1.85, 3.86, 0.37]]) {
    for (let i = 0; i < 10; i++) {
      const a = PI * i / 10, c = PI * (i + 1) / 10;
      b.rod('brick:#b3a48b', [cx + r * cos(a), cy + r * sin(a), -0.006], [cx + r * cos(c), cy + r * sin(c), -0.006], 0.024, 0.024, 5);
    }
    B('brick:#b8a991', cx, 3.72, -0.012, r * 1.55, 0.09, 0.016);
  }
  b.rod('metal:#2f2c29', [-3.5, 4.12, -0.022], [1.55, 4.12, -0.022], 0.017, 0.017, 6);
  for (const x of [-2.7, -0.8, 1.3]) B('metal:#3a3632', x, 4.09, -0.03, 0.06, 0.07, 0.08);
  b.rod('metal:#292826', [2.63, 3.42, -0.035], [2.63, 4.9, -0.035], 0.038, 0.038, 8);
  B('metal:#666a65', 2.08, 3.62, -0.055, 0.38, 0.72, 0.11);
  B('metal:#3a3e3c', 2.08, 3.71, -0.002, 0.26, 0.52, 0.012);
  for (let i = 0; i < 5; i++) B('metal:#7d817b', 2.08, 3.76 + i * 0.09, 0.006, 0.22, 0.018, 0.006);
  B('metal:#2b2825', 2.40, 3.90, -0.03, 0.10, 0.16, 0.11);
  for (const [x, y, w, h] of [[-0.52, 3.92, 0.30, 0.14], [1.58, 3.86, 0.28, 0.13]]) {
    b.rod('metal:#211d1a', [x + 0.22, y + 0.30, -0.03], [x, y + 0.10, -0.02], 0.018, 0.018, 6);
    B('metal:#1d1a18', x, y, -0.015, w, h, 0.16);
    B('glow:#ffe9b2', x + w * 0.24, y + 0.025, 0.067, w * 0.45, h * 0.64, 0.012);
  }
  b.rod('metal:#403a32', [0.30, 3.42, 0.05], [0.42, 3.47, 0.10], 0.016, 0.016, 6);
  b.ball('glow:#fff6cf', 0.42, 3.52, 0.095, 0.085, 0.055, 0.060, 10);
  // --- left neighbour wall: whitewashed brick over grey concrete dado ---
  B('brick:#c8bca7', -3.19, 1.15, -0.10, 1.42, 3.75, 0.18);
  B('concrete:#898d88', -3.19, 0, -0.10, 1.42, 1.15, 0.18);
  B('stone:#aaa694', -3.19, 1.12, -0.10, 1.42, 0.075, 0.20);
  B('plaster:#b0b3ac', -3.54, 0.28, -0.006, 0.34, 0.44, 0.012);
  B('concrete:#737772', -3.33, 0.62, -0.006, 0.22, 0.30, 0.012);
  B('plaster:#a4a8a2', -2.86, 0.13, -0.006, 0.28, 0.24, 0.012);
  b.rod('metal:#3a3a38', [-3.62, 0.58, -0.10], [-3.62, 0.58, -0.002], 0.052, 0.052, 12);
  b.rod('metal:#222220', [-3.62, 0.58, -0.002], [-3.62, 0.58, 0.0], 0.034, 0.034, 10);
  b.rod('plaster:#d8d4c8', [-2.53, 0, -0.045], [-2.53, 2.30, -0.045], 0.035, 0.035, 8);
  for (const y of [0.36, 1.78]) B('metal:#77756c', -2.53, y, -0.06, 0.10, 0.05, 0.07);
  // --- dark timber shopfront: posts, left bay, doorway, right bay, steel strip, side door ---
  B(DEEP, -2.43, 0, -0.08, 0.10, 2.30, 0.16);
  B(DARK, -0.24, 0, -0.08, 0.20, 2.30, 0.16);
  B(DARK, 1.14, 0, -0.08, 0.20, 2.30, 0.16);
  B(DEEP, 2.90, 0, -0.08, 0.10, 2.30, 0.16);
  B('metal:#26221f', 0.275, 2.30, -0.05, 5.60, 0.12, 0.16);
  // left base: recessed panel, raised stiles/rails, heavy rounded sill and paper plate strip
  B(DARK, -1.36, 0.06, -0.10, 2.04, 0.80, 0.14);
  B('wood:#201615', -1.36, 0.24, -0.016, 1.76, 0.42, 0.024);
  B(TRIM, -1.36, 0.06, -0.075, 2.04, 0.09, 0.15);
  B(TRIM, -1.36, 0.77, -0.075, 2.04, 0.09, 0.15);
  B(TRIM, -2.35, 0.06, -0.075, 0.06, 0.80, 0.15);
  B(TRIM, -0.37, 0.06, -0.075, 0.06, 0.80, 0.15);
  for (const [x, y, w, h] of [[-2.20, 0.27, 0.035, 0.36], [-0.52, 0.27, 0.035, 0.36], [-1.36, 0.27, 1.72, 0.035], [-1.36, 0.63, 1.72, 0.035]])
    B('wood:#452f29', x, y, -0.004, w, h, 0.008);
  B(TRIM, -1.36, 0.86, -0.085, 2.04, 0.08, 0.17);
  b.rod(RAIL, [-2.38, 0.90, -0.03], [-0.34, 0.90, -0.03], 0.030, 0.030, 7);
  B(DARK, -1.36, 0.94, -0.085, 2.04, 0.12, 0.16);
  B('wood:#9c8e71', -1.30, 0.952, -0.024, 0.76, 0.095, 0.020);
  B('plaster:#d0c29f', -1.30, 0.965, -0.016, 0.70, 0.069, 0.012);
  for (const x of [-1.64, -0.96]) B('metal:#5f5038', x, 0.995, -0.007, 0.018, 0.018, 0.012);
  B(GLASS, -1.36, 1.06, -0.045, 2.04, 1.18, 0.012);
  B(DEEP, -1.36, 2.24, -0.08, 2.04, 0.06, 0.16);
  B('plaster:#dedfd8', -0.99, 1.105, -0.035, 0.050, 0.026, 0.006);
  const decal = [[-0.905, 0.052], [-0.845, 0.030], [-0.795, 0.060], [-0.735, 0.045], [-0.680, 0.055]];
  for (const [x, w] of decal) B('plaster:#d9dbd4', x, 1.111, -0.035, w, 0.014, 0.006);
  // left display recess with large antique cream dial clock, pipe and diagonal stay
  B('wood:#1e1513', -1.36, 1.04, -0.34, 2.04, 1.22, 0.03);
  B('wood:#1e1513', -2.36, 1.04, -0.296, 0.03, 1.22, 0.09);
  B('wood:#1e1513', -0.36, 1.04, -0.296, 0.03, 1.22, 0.09);
  const cx = -1.60, cy = 1.78;
  b.rod('metal:#b8b098', [cx, cy, -0.30], [cx, cy, -0.095], 0.365, 0.365, 24);
  b.rod('plaster:#ddd5bc', [cx, cy, -0.30], [cx, cy, -0.100], 0.315, 0.315, 24);
  b.rod('metal:#c7bfa7', [cx, cy, -0.30], [cx, cy, -0.092], 0.385, 0.385, 24);
  for (let i = 0; i < 12; i++) {
    const a = i * PI / 6;
    b.rod('metal:#3a352c', [cx + 0.245 * cos(a), cy + 0.245 * sin(a), -0.096], [cx + 0.272 * cos(a), cy + 0.272 * sin(a), -0.096], 0.009, 0.009, 4);
  }
  b.rod('metal:#25221f', [cx, cy, -0.096], [cx + 0.14, cy + 0.115, -0.096], 0.016, 0.010, 5);
  b.rod('metal:#25221f', [cx, cy, -0.096], [cx - 0.10, cy - 0.17, -0.096], 0.013, 0.008, 5);
  b.ball('metal:#6b5a37', cx, cy, -0.093, 0.026, 0.026, 0.012, 8);
  for (const [x0, y0, x1, y1] of [[-0.09, -0.02, 0.02, -0.035], [0.02, -0.035, 0.09, -0.045], [0.09, -0.045, 0.14, -0.05]])
    b.rod('metal:#51463a', [cx + x0, cy + y0, -0.096], [cx + x1, cy + y1, -0.096], 0.006, 0.006, 4);
  b.rod('metal:#211c1a', [-0.95, 1.06, -0.14], [-0.95, 2.24, -0.14], 0.023, 0.023, 7);
  b.rod('metal:#211c1a', [-0.95, 2.22, -0.15], [-1.70, 1.55, -0.15], 0.021, 0.021, 7);
  b.rod('metal:#2b2521', [-2.20, 1.06, -0.18], [-2.20, 2.24, -0.18], 0.019, 0.019, 6);
  // right base and brass plaque
  B(DARK, 2.045, 0.06, -0.10, 1.61, 0.80, 0.14);
  B('wood:#201615', 2.045, 0.24, -0.016, 1.33, 0.42, 0.024);
  B(TRIM, 2.045, 0.06, -0.075, 1.61, 0.09, 0.15);
  B(TRIM, 2.045, 0.77, -0.075, 1.61, 0.09, 0.15);
  B(TRIM, 1.27, 0.06, -0.075, 0.06, 0.80, 0.15);
  B(TRIM, 2.82, 0.06, -0.075, 0.06, 0.80, 0.15);
  for (const [x, y, w, h] of [[1.41, 0.27, 0.035, 0.36], [2.68, 0.27, 0.035, 0.36], [2.045, 0.27, 1.29, 0.035], [2.045, 0.63, 1.29, 0.035]])
    B('wood:#452f29', x, y, -0.004, w, h, 0.008);
  B(TRIM, 2.045, 0.86, -0.085, 1.61, 0.08, 0.17);
  b.rod(RAIL, [1.24, 0.90, -0.03], [2.85, 0.90, -0.03], 0.030, 0.030, 7);
  B(DARK, 2.045, 0.94, -0.085, 1.61, 0.12, 0.16);
  B('metal:#a57f3f', 1.95, 0.947, -0.014, 0.74, 0.098, 0.020);
  B('metal:#c09a55', 1.95, 0.959, -0.008, 0.68, 0.074, 0.010);
  for (const x of [1.60, 2.30]) for (const y of [0.958, 1.034]) b.ball('metal:#5e4829', x, y, -0.006, 0.011, 0.011, 0.006, 6);
  B(GLASS, 2.045, 1.06, -0.045, 1.61, 1.18, 0.012);
  B(DEEP, 2.045, 2.24, -0.08, 1.61, 0.06, 0.16);
  // right window display: reed blind, framed pink print, leaning cream sketch board
  B('wood:#2a201c', 2.045, 1.04, -0.33, 1.61, 1.22, 0.03);
  for (let i = 0; i < 14; i++) {
    const y = 1.15 + i * 0.074;
    B(i % 3 === 0 ? 'wood:#b39c76' : i % 3 === 1 ? 'fabric:#c4ae85' : 'wood:#a8916c', 2.045, y, -0.245, 1.48, 0.041, 0.014);
  }
  for (const x of [1.37, 2.72]) b.rod('metal:#6d5c47', [x, 1.12, -0.225], [x, 2.24, -0.225], 0.008, 0.008, 5);
  B('wood:#8a6b47', 1.63, 1.765, -0.090, 0.56, 0.47, 0.034);
  B('plaster:#d9cfb6', 1.63, 1.825, -0.080, 0.49, 0.35, 0.016);
  B('fabric:#c68d7e', 1.63, 1.86, -0.073, 0.36, 0.27, 0.012);
  B('fabric:#b97668', 1.56, 2.00, -0.069, 0.13, 0.09, 0.008);
  B('fabric:#d8a795', 1.73, 1.93, -0.069, 0.10, 0.12, 0.008);
  B('plaster:#e2d8c1', 1.63, 1.84, -0.066, 0.34, 0.045, 0.006);
  // leaning board (tilted quad) with minimalist dark figure
  const zf = y => -0.10 - 0.0441 * (y - 1.36) + 0.013;
  b.quad('plaster:#d7caa9', [2.36, 1.36, -0.10], [2.68, 1.36, -0.10], [2.69, 2.04, -0.13], [2.37, 2.04, -0.13]);
  const stroke = (x0, y0, x1, y1) => b.rod('wood:#2b2724', [x0, y0, zf(y0)], [x1, y1, zf(y1)], 0.012, 0.010, 5);
  stroke(2.51, 1.46, 2.54, 1.94); stroke(2.54, 1.78, 2.62, 1.72); stroke(2.53, 1.72, 2.47, 1.47);
  stroke(2.44, 1.87, 2.60, 1.83); stroke(2.49, 1.64, 2.60, 1.61); stroke(2.49, 1.54, 2.39, 1.50);
  b.rod('wood:#2b2724', [2.54, 1.70, zf(1.70)], [2.58, 1.83, zf(1.83)], 0.010, 0.010, 5);
  B('plaster:#dbd0b6', 2.55, 2.02, -0.155, 0.34, 0.20, 0.014);
  B('wood:#a08a62', 2.55, 2.01, -0.162, 0.38, 0.025, 0.014);
  B('plaster:#d8d0ba', 1.43, 1.14, -0.13, 0.30, 0.035, 0.014);
  B('plaster:#c9bfa7', 1.48, 1.18, -0.12, 0.22, 0.15, 0.010);
  // far right dark side door, steel strip and small blue plaque
  B('wood:#191211', 3.465, 0.06, -0.08, 0.87, 2.24, 0.14);
  B(DEEP, 3.07, 0.06, -0.05, 0.08, 2.24, 0.10);
  B(DEEP, 3.86, 0.06, -0.05, 0.08, 2.24, 0.10);
  B(TRIM, 3.465, 0.06, -0.055, 0.87, 0.09, 0.11);
  B(TRIM, 3.465, 0.86, -0.055, 0.87, 0.09, 0.11);
  B(TRIM, 3.465, 2.21, -0.055, 0.87, 0.09, 0.11);
  B(TRIM, 3.465, 1.20, -0.045, 0.05, 1.01, 0.09);
  B('metal:#26221f', 3.465, 2.30, -0.05, 0.87, 0.12, 0.16);
  B('metal:#3f6b7d', 3.27, 1.68, -0.012, 0.16, 0.085, 0.016);
  B('plaster:#c4d0ca', 3.27, 1.715, -0.003, 0.11, 0.012, 0.005);
  B('plaster:#c4d0ca', 3.27, 1.689, -0.003, 0.07, 0.008, 0.005);
  B('metal:#b9b5aa', 2.99, 0, -0.07, 0.08, 2.30, 0.14);
  B('metal:#77746c', 2.955, 0, -0.015, 0.016, 2.30, 0.03);
  B('metal:#7c786d', 2.99, 0.12, -0.002, 0.055, 0.08, 0.004);
  // --- timber fascia with pine planks, grain, joints and knots ---
  const X0 = -0.085, FW = 7.27;
  B('wood:#5e3d1d', X0, 2.42, 0.035, FW, 0.88, 0.15);
  const planks = ['wood:#ca8d3b', 'wood:#b97b2f', 'wood:#d39a48', 'wood:#ad722a', 'wood:#c48735', 'wood:#bd8133', 'wood:#d29845', 'wood:#b0752d'];
  for (let i = 0; i < 8; i++) {
    const y = 2.42 + i * 0.11;
    B(planks[i], X0, y, 0.065, FW, 0.107, 0.150);
    for (const t of [0.22, 0.68]) {
      const jx = -3.58 + ((i * 1.73 + t * 5.3) % 6.7);
      B('wood:#8a5a24', jx, y, 0.142, 0.014, 0.107, 0.005);
    }
  }
  for (let i = 0; i < 9; i++) {
    const x = -3.35 + i * 0.78 + (i % 3) * 0.12;
    b.ball('wood:#8d5b24', x, 2.48 + (i * 0.19) % 0.78, 0.142, 0.032, 0.011, 0.006, 6);
  }
  for (const [x, y, w] of [[-2.55, 2.66, 0.65], [-0.6, 3.05, 0.9], [1.35, 2.75, 1.05], [2.4, 3.14, 0.7], [-1.8, 2.55, 0.85]])
    B('wood:#a26a27', x, y, 0.141, w, 0.007, 0.005);
  B('wood:#2a1c19', -3.74, 2.42, 0.045, 0.06, 0.88, 0.19);
  B('wood:#2a1c19', 3.56, 2.42, 0.045, 0.06, 0.88, 0.19);
  B('plaster:#e8e1cc', 0, 3.30, 0.09, 7.8, 0.12, 0.26);
  B('plaster:#d9d1ba', 0, 3.265, 0.075, 7.76, 0.04, 0.22);
  B('wood:#4d3823', X0, 3.29, 0.095, FW, 0.025, 0.10);
  B('metal:#282420', 0.21, 2.34, 0.045, 7.18, 0.09, 0.19);
  for (const y of [2.365, 2.395]) b.rod('metal:#1d1a18', [-3.36, y, 0.145], [3.78, y, 0.145], 0.012, 0.012, 5);
  // --- illuminated signs ---
  sign(-1.78, 2.86, 0.152, 3.15, 0.50, '', 'SET Coffee', 'transparent', '#42301d', 0);
  sign(2.10, 2.86, 0.152, 2.35, 0.56, 'قهوه ست', 'Set-Coffee.com', 'transparent', '#49311b', 0);
  b.ball('glow:#163dff', 0.35, 2.84, 0.135, 0.255, 0.325, 0.042, 18);
  b.ball('glow:#3b6bff', 0.35, 2.84, 0.155, 0.222, 0.292, 0.032, 18);
  sign(0.35, 2.84, 0.190, 0.24, 0.26, '', 'SET', 'transparent', '#e6f3ff', 0);
  B('glow:#1538e6', -1.18, 2.42, 0.155, 1.22, 0.18, 0.05);
  B('glow:#2a5bff', -1.18, 2.45, 0.181, 1.16, 0.12, 0.006);
  sign(-1.18, 2.51, 0.188, 1.06, 0.125, '۸۸۳۰۵۸۲۷', '', 'transparent', '#e9f4ff', 0);
  B('glow:#1538e6', -3.22, 2.44, 0.155, 0.42, 0.19, 0.05);
  B('glow:#2a5bff', -3.22, 2.47, 0.181, 0.36, 0.13, 0.006);
  for (const x of [-3.35, -3.22, -3.09]) B('glow:#dbe8ff', x, 2.495, 0.185, 0.026, 0.082, 0.005);
  sign(-1.30, 1.000, -0.002, 0.68, 0.082, '', 'SET Coffee', 'transparent', '#4b3b28', 0);
  sign(1.95, 1.000, -0.002, 0.64, 0.072, 'قهوه ست', '', 'transparent', '#2a2015', 0);
  // --- interior: gallery wall frames, portrait, track lighting, counter, shelves ---
  const picX = (z, yc, w, h, art, acc) => {
    B('wood:#2a2520', 3.287, yc - h / 2, z, 0.030, h, w);
    B('plaster:#ded4bb', 3.266, yc - (h - 0.11) / 2, z, 0.012, h - 0.11, w - 0.11);
    B(art, 3.254, yc - (h - 0.24) / 2, z, 0.012, h - 0.24, w - 0.24);
    B(acc, 3.246, yc - 0.02, z, 0.004, 0.035, w * 0.32);
  };
  picX(-1.35, 2.34, 0.56, 0.50, 'fabric:#c7ad8d', '#b45f52');
  picX(-2.25, 2.41, 0.44, 0.40, 'fabric:#667044', '#d4c59f');
  picX(-3.28, 2.38, 0.72, 0.52, 'fabric:#4d3020', '#b88750');
  for (let i = 0; i < 8; i++) {
    const z = -3.55 + (i % 4) * 0.15, y = 2.29 + Math.floor(i / 4) * 0.17 + (i % 2) * 0.04;
    b.ball('wood:#7b4d2d', 3.243, y, z, 0.008, 0.032, 0.024, 6);
  }
  picX(-4.42, 2.46, 0.86, 0.60, 'fabric:#26323a', '#dfd8bc');
  b.ball('plaster:#e8e3cf', 3.242, 2.50, -4.18, 0.012, 0.070, 0.070, 8);
  for (let i = 0; i < 8; i++) {
    const a = i * PI / 4;
    b.rod('plaster:#d6d0bc', [3.243, 2.50 + 0.05 * sin(a), -4.18 + 0.05 * cos(a)], [3.243, 2.50 + 0.12 * sin(a), -4.18 + 0.12 * cos(a)], 0.006, 0.004, 4);
  }
  b.rod('fabric:#6d7b52', [3.243, 2.16, -4.18], [3.243, 2.45, -4.18], 0.010, 0.010, 5);
  picX(-5.36, 2.42, 0.46, 0.42, 'fabric:#3b3024', '#c9a36c');
  B('wood:#2a2826', 3.282, 1.92, -0.82, 0.040, 0.68, 0.62);
  B('metal:#949c94', 3.252, 1.97, -0.82, 0.014, 0.56, 0.52);
  B('metal:#6d746e', 3.236, 2.04, -0.82, 0.006, 0.03, 0.20);
  // rear wall pictures: framed portrait and small botanical
  B('wood:#2a2520', 2.30, 2.03, -6.44, 0.50, 0.62, 0.032);
  B('plaster:#d9cfb6', 2.30, 2.09, -6.423, 0.42, 0.50, 0.014);
  B('fabric:#25272b', 2.30, 2.11, -6.415, 0.30, 0.34, 0.010);
  b.ball('fabric:#c6a17e', 2.30, 2.48, -6.404, 0.062, 0.082, 0.018, 9);
  B('fabric:#222226', 2.30, 2.53, -6.410, 0.15, 0.055, 0.016);
  B('plaster:#e6dfc9', 2.22, 2.37, -6.409, 0.09, 0.045, 0.010);
  B('wood:#2a2520', 1.22, 2.16, -6.44, 0.44, 0.46, 0.032);
  B('plaster:#d9cfb6', 1.22, 2.21, -6.423, 0.36, 0.36, 0.014);
  B('fabric:#5d6140', 1.22, 2.25, -6.415, 0.24, 0.28, 0.010);
  b.rod('fabric:#cfc39d', [1.17, 2.28, -6.407], [1.28, 2.48, -6.407], 0.008, 0.008, 5);
  // ceiling track rails and spotlights
  b.rod('metal:#8d8878', [2.72, 2.90, -0.95], [2.72, 2.90, -6.10], 0.016, 0.016, 6);
  for (const [z, y] of [[-1.35, 2.66], [-2.25, 2.62], [-3.18, 2.69], [-4.35, 2.63], [-5.35, 2.68]]) {
    b.rod('metal:#a09a88', [2.72, 2.90, z], [2.82, 2.76, z], 0.016, 0.016, 5);
    b.rod('metal:#cbc3ae', [2.82, 2.76, z], [2.98, y, z], 0.047, 0.060, 8);
    b.ball('glow:#ffe3a2', 3.00, y - 0.005, z, 0.035, 0.035, 0.035, 7);
  }
  b.rod('metal:#8d8878', [-2.15, 2.90, -6.02], [2.72, 2.90, -6.02], 0.016, 0.016, 6);
  for (const x of [-1.35, 0.30, 1.72]) {
    b.rod('metal:#a09a88', [x, 2.90, -6.02], [x, 2.77, -6.12], 0.015, 0.015, 5);
    b.rod('metal:#cbc3ae', [x, 2.77, -6.12], [x, 2.63, -6.28], 0.044, 0.056, 8);
    b.ball('glow:#ffe3a2', x, 2.65, -6.30, 0.032, 0.032, 0.032, 7);
  }
  B('glow:#ffdf9f', 0.25, 2.91, -2.65, 0.82, 0.018, 0.28);
  // counter with pastry case, espresso machine, grinder and rear shelving
  B('wood:#241a18', -0.6, 0, -3.15, 2.2, 0.96, 0.60);
  for (const x of [-1.68, -1.10, -0.14, 0.48]) B(TRIM, x, 0.08, -2.845, 0.065, 0.80, 0.03);
  B(TRIM, -0.6, 0.08, -2.84, 2.16, 0.07, 0.035);
  B(TRIM, -0.6, 0.84, -2.84, 2.16, 0.08, 0.035);
  B('wood:#6e5234', -0.6, 0.96, -3.15, 2.28, 0.06, 0.68);
  B('wood:#3a2a20', -1.31, 1.02, -3.15, 0.56, 0.06, 0.48);
  B(GLASS, -1.31, 1.08, -3.15, 0.56, 0.34, 0.48);
  for (const x of [-1.56, -1.06]) B('metal:#6c5b3e', x, 1.08, -3.15, 0.022, 0.34, 0.022);
  for (const [x, z, k] of [[-1.43, -3.04, '#b07a45'], [-1.29, -3.08, '#c9945b'], [-1.18, -3.22, '#9c6938'], [-1.40, -3.24, '#c08a50']])
    b.ball('wood:' + k, x, 1.12, z, 0.065, 0.035, 0.042, 7);
  B('metal:#b9b6ac', -0.25, 1.02, -3.15, 0.55, 0.36, 0.42);
  B('metal:#d2cfc5', -0.25, 1.38, -3.15, 0.50, 0.03, 0.38);
  B('metal:#8e8b80', -0.25, 1.22, -2.93, 0.42, 0.16, 0.035);
  for (const x of [-0.38, -0.12]) {
    b.rod('metal:#4d4a43', [x, 1.16, -2.94], [x, 1.12, -2.88], 0.025, 0.018, 7);
    b.rod('metal:#6e6a60', [x + 0.09, 1.28, -2.94], [x + 0.13, 1.12, -2.88], 0.011, 0.007, 5);
  }
  for (const x of [-0.38, -0.13, 0.10]) b.lathe('plaster:#ddd8c8', x, -3.23, 1.41, [[0.048, 0], [0.050, 0.045], [0.036, 0.055]], 12);
  B('metal:#22201e', 0.30, 1.02, -3.12, 0.18, 0.40, 0.24);
  b.ball('metal:#3a3835', 0.30, 1.47, -3.12, 0.090, 0.070, 0.10, 8);
  B('metal:#77736b', 0.30, 1.18, -2.995, 0.10, 0.08, 0.03);
  // rear wall shelving, canisters and bags
  B('wood:#30231e', 1.10, 0, -6.27, 2.60, 2.15, 0.28);
  for (const y of [0.48, 1.04, 1.60]) B('wood:#6f5538', 1.10, y, -6.27, 2.50, 0.045, 0.30);
  B('glow:#ffdf9c', 1.10, 2.08, -6.12, 2.38, 0.032, 0.035);
  for (let i = 0; i < 4; i++) {
    const x = 0.18 + i * 0.58, top = i % 2 ? 1.60 : 1.04;
    if (i % 2 === 0) B('fabric:#7b5131', x, top + 0.048, -6.28, 0.30, 0.38, 0.16);
    else B('fabric:#c9b697', x, top + 0.048, -6.28, 0.28, 0.34, 0.15);
    b.lathe(i % 3 === 0 ? 'metal:#9a7044' : i % 3 === 1 ? 'plaster:#d7cbaa' : 'metal:#6d4a2c', x + 0.10, -6.12, 1.65, [[0.065, 0], [0.065, 0.16], [0.045, 0.18]], 10);
  }
  for (let i = 0; i < 3; i++) B(i % 2 ? 'fabric:#8b623a' : 'fabric:#504737', -0.05 + i * 0.34, 1.10, -6.25, 0.26, 0.36, 0.16);
  B('wood:#30231e', -1.35, 0, -6.27, 1.15, 0.92, 0.28);
  B('wood:#6f5538', -1.35, 0.92, -6.27, 1.20, 0.05, 0.30);
  // open glazed door leaf folded back along right jamb
  B(DARK, 1.085, 0.02, -0.64, 0.045, 2.20, 1.02);
  B(GLASS, 1.085, 0.90, -0.64, 0.016, 1.05, 0.72);
  B(TRIM, 1.085, 1.90, -0.64, 0.055, 0.07, 0.82);
  b.rod('metal:#b28c4e', [1.06, 1.05, -1.02], [1.06, 1.05, -1.20], 0.014, 0.014, 6);
}
