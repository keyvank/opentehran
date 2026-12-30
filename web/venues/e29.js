// Vesal Hotel (هتل وصال), Enghelab St at Vesal Shirazi, Tehran.
// Exact branch verified on Balad: listing 5YLcClv0fmxoMt (هتل وصال, خیابان انقلاب,
// category هتل, coordinates 35.701416,51.400026, ~4 m from roster pin, same point as
// OSM node 5149342921 "هتل وصال / Vesal Hotel"). Only one architectural photo exists
// on the listing: poi_photo-100287 (cdn.balad.ir/poi-images/full/v/65209.jpg, vanet) —
// a vertical street-level view of the actual frontage/threshold; inspected at full size
// plus crops. No interior/room/other-angle photos were found.
export const venue = {
  name: 'Vesal Hotel',
  fa: 'هتل وصال',
  photos: [
    'https://balad.ir/p/هتل-وصال-tehran-nei-daneshgah-tehran_hotel-5YLcClv0fmxoMt',
    'https://balad.ir/p/5YLcClv0fmxoMt',
  ],
  observed: 'Exact branch matched on Balad (5YLcClv0fmxoMt, هتل وصال, خیابان انقلاب, 35.701416,51.400026, category هتل; OSM node 5149342921 at 35.701378,51.400013). Photo poi_photo-100287 shows the real street frontage: cream/white stone-clad facade with a tall narrow dark-framed strip window above the entrance (horizontal blinds and dark metal spandrels), vertical fluted stone bands beside the window; projecting rectangular enamel sign with navy frame, vertically ribbed turquoise/teal face, raised gold Persian calligraphy «هتل وصال», vertical brass HOTEL letters at the left and two black floodlights on top; two glowing cream box sconces under the lower corners; open dark maroon/black metal entrance with a left sidelight carrying six stacked oval bronze-rimmed olive-glass medallions; dark stair lobby glimpsed inside with a warm white globe pendant, pale grey-green inner wall, dark stair railing/stringer and steps at right; blue enamel street plaque «وصال شیرازی / Vesal Shirazi St.» and small blue plate on the left stone pier; blue number plate on the right; white surface conduits, round white meter/valve disc with dark centre, grey electrical box with yellow warning triangle and sagging black cables on the right pier; galvanized foreground pole with white no-parking board (blue disc, red ring/X, black tow-truck-and-car pictogram and «حمل با جرثقیل»); low planter strip with sparse rose shrubs and a fuller green shrub at right; left neighbouring shop sliver with timber kiosk frame, red round medallion, cream canvas awning, produce crates and stacked brown chairs; right neighbouring brick pier with vertical wood-slat cladding box and black amber carriage lantern.',
  estimated: 'Only one exterior street photo was available (Balad had 1 image; no other view was found via Balad category/listing, OSM, Bing/Google/Yandex/DDG searches). Dimensions are scaled from the doorway, adult figure and sign (5.7 x 7.0 m footprint, 7.8 m height, 1.46 m clear entry); interior lobby depth, staircase rise/run, hidden floor/ceiling/rear rooms, upper-storey rear and roof are inferred and kept dark/understated. The calligraphy is rendered with the platform sign font rather than the photographed hand-cut relief strokes; the small blue plaques\' unreadable digits/marks are simplified; left shop interior, produce/chair counts, far-right neighbour doorway, exact fluted bay widths and any current repainting are compressed or uncertain. No rooms or generic interior beyond the glimpsed stair lobby were invented.',
  width: 5.7, depth: 7.0, entry: 0.0,
  eye: [0.35, 5.6, 0.15], aim: [0.05, -1.0],
  solids: [
    [-2.01, -0.10, 0.84, 0.12], [-0.96, -0.10, 0.21, 0.12], [1.80, -0.10, 1.05, 0.12],
    [-2.77, -3.5, 0.08, 3.5], [2.77, -3.5, 0.08, 3.5], [0, -6.92, 2.85, 0.08],
    [-1.02, -1.9, 0.06, 1.8], [0.95, -2.0, 0.50, 1.55],
    [1.55, 0.11, 0.68, 0.12], [2.20, 0.30, 0.05, 0.05],
    [-2.44, 0.10, 0.34, 0.12], [-1.86, 0.10, 0.25, 0.12], [2.48, 0.18, 0.34, 0.14],
  ],
};

const { sin, cos, PI } = Math;

export function draw(b, sign) {
  const box = b.box.bind(b), quad = b.quad.bind(b), floor = b.floor.bind(b);
  const rod = b.rod.bind(b), ball = b.ball.bind(b);
  const tri = (key, a, c, d) => quad(key, a, c, d, a);
  const vdisc = (key, x, y, z, rx, ry, n = 18) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * PI / n, c = (i + 1) * 2 * PI / n;
      tri(key, [x, y, z], [x + rx * cos(a), y + ry * sin(a), z],
        [x + rx * cos(c), y + ry * sin(c), z]);
    }
  };
  const vring = (key, x, y, z, r0, r1, n = 20) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * PI / n, c = (i + 1) * 2 * PI / n;
      quad(key, [x + r0 * cos(a), y + r0 * sin(a), z], [x + r1 * cos(a), y + r1 * sin(a), z],
        [x + r1 * cos(c), y + r1 * sin(c), z], [x + r0 * cos(c), y + r0 * sin(c), z]);
    }
  };

  const stone = ['stone:#e0dacd', 'stone:#d5cebe', 'stone:#e8e3d7', 'stone:#cfc7b5', 'stone:#d9d2c2', 'stone:#ebe6db'];
  const stoneDark = 'stone:#9e9687', cream = 'plaster:#e8e2d5', white = '#eeeae0';
  const navy = 'metal:#17264a', teal = 'metal:#1d7e8f', tealD = 'metal:#176b7b', tealL = 'metal:#2792a3';
  const gold = 'metal:#c9a25c', goldD = 'metal:#72542a', iron = 'metal:#242320';
  const darkFrame = 'metal:#34252b', bronze = 'metal:#64503d', pipe = 'plaster:#eae6dc';
  const woodL = 'wood:#c2935a', woodM = 'wood:#ac7b48', woodD = 'wood:#5b402d';
  const brickP = 'brick:#a7684f';

  // ---------- slab, floor, shell and dark stair lobby ----------
  box('concrete:#6d685e', 0, -0.22, -3.5, 5.7, 0.20, 7.0);
  floor('tile:#8b8578', 0, -3.5, 5.68, 6.96, 0);
  box('stone:#bcb5a6', -0.17, -0.03, 0.06, 2.08, 0.05, 0.24);
  box('stone:#c3bdaf', -2.78, 0, -3.5, 0.14, 7.8, 7.0);
  box('stone:#c3bdaf', 2.78, 0, -3.5, 0.14, 7.8, 7.0);
  box('stone:#bdb6a7', 0, 0, -6.93, 5.7, 7.8, 0.14);
  box('concrete:#c8c1b3', 0, 7.66, -3.5, 5.7, 0.14, 7.0);
  box('stone:#b6af9f', 0, 7.80, -3.5, 5.7, 0.12, 7.0);
  // interior ceiling, lobby partitions and floor lining
  box('plaster:#7a7c74', 0, 3.00, -3.5, 5.42, 0.12, 6.72);
  box('plaster:#8b9487', -1.02, 0, -1.90, 0.08, 3.00, 3.60);
  box('plaster:#7d8479', 1.78, 0, -2.10, 0.08, 3.00, 4.00);
  box('plaster:#777a71', 0.38, 0, -4.10, 2.80, 3.00, 0.12);
  box('plaster:#858c81', -2.66, 0, -1.80, 0.04, 3.00, 3.4);
  box('plaster:#70766d', 1.40, 0, -1.60, 0.06, 3.00, 2.8);
  // dark wood reception counter at the back left, barely visible through the door
  box('wood:#3c2b21', -0.30, 0, -3.45, 1.05, 0.92, 0.42);
  box('stone:#888274', -0.30, 0.92, -3.45, 1.11, 0.055, 0.48);

  // warm globe pendant just inside the doorway
  rod(iron, [0.38, 3.0, -0.55], [0.38, 2.27, -0.55], 0.016, 0.014, 5);
  ball('glow:#fff1cc', 0.38, 2.10, -0.55, 0.115, 0.13, 0.115, 10);
  box(iron, 0.38, 2.98, -0.55, 0.10, 0.025, 0.10);
  // staircase along the right interior wall, rising towards the rear
  for (let i = 0; i < 9; i++) {
    const y = (i + 1) * 0.165, z = -0.55 - i * 0.30;
    box('stone:#9b9486', 0.92, 0, z, 0.95, y, 0.30);
    box('metal:#6d6659', 0.92, y - 0.012, z + 0.13, 0.95, 0.024, 0.035);
  }
  box('stone:#8f887b', 0.92, 0, -3.24, 0.95, 1.485, 0.28);
  rod(iron, [0.46, 1.13, -0.48], [0.46, 2.33, -3.05], 0.026, 0.024, 6);
  rod(iron, [0.46, 0.73, -0.48], [0.46, 1.93, -3.05], 0.018, 0.016, 5);
  for (let i = 1; i < 6; i++) {
    const z = -0.48 - i * 0.47, y = 1.13 + (i * 0.47 / 2.57) * 1.20;
    rod(iron, [0.46, y - 0.38, z], [0.46, y, z], 0.013, 0.012, 4);
  }
  // dim wall light deeper in the lobby
  ball('glow:#ddd0aa', -0.98, 2.15, -2.50, 0.05, 0.075, 0.05, 6);

  // ---------- front wall backing and stone ashlar panels ----------
  box('stone:#948c7d', -2.01, 0, -0.13, 1.68, 2.20, 0.14);
  box('stone:#948c7d', 1.80, 0, -0.13, 2.10, 2.20, 0.14);
  box('stone:#948c7d', 0, 2.20, -0.13, 5.70, 5.60, 0.14);
  const panel = (x0, x1, y0, y1, i, j, d = 0.06, z = -0.03) => {
    const key = stone[(i * 3 + j * 5 + i * j + 2) % stone.length];
    box(key, (x0 + x1) / 2, y0 + 0.004, z, x1 - x0 - 0.012, y1 - y0 - 0.010, d);
  };
  const lowerRows = [0, 0.56, 1.12, 1.68, 2.20];
  const leftCols = [-2.85, -2.27, -1.70, -1.17];
  const rightCols = [0.75, 1.29, 1.83, 2.37, 2.85];
  for (let j = 0; j < lowerRows.length - 1; j++) {
    for (let i = 0; i < leftCols.length - 1; i++)
      panel(leftCols[i], leftCols[i + 1], lowerRows[j], lowerRows[j + 1], i, j);
    for (let i = 0; i < rightCols.length - 1; i++)
      panel(rightCols[i], rightCols[i + 1], lowerRows[j], lowerRows[j + 1], i + 3, j);
  }
  const upRows = [2.20, 2.62, 3.72, 4.32, 5.55, 6.75, 7.80];
  const upCols = [-2.85, -2.13, -1.42, -0.71, 0, 0.71, 1.42, 2.13, 2.85];
  for (let j = 0; j < upRows.length - 1; j++)
    for (let i = 0; i < upCols.length - 1; i++)
      panel(upCols[i], upCols[i + 1], upRows[j], upRows[j + 1], i + 2, j + 1, 0.06, -0.03);
  // shallow vertical fluting bands flanking the upper strip window
  const flute = (x0, x1, n) => {
    const step = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const x = x0 + (i + 0.5) * step;
      box('stone:#c5bdad', x, 3.74, 0.002, 0.020, 4.02, 0.012);
      box('stone:#eee9de', x + 0.030, 3.74, 0.001, 0.016, 4.02, 0.012);
    }
  };
  flute(-0.48, -0.02, 4);
  flute(0.90, 1.48, 5);
  box('stone:#bdb5a5', 0.90, 4.24, 0.001, 1.95, 0.016, 0.012);
  box('stone:#bdb5a5', 1.48, 3.74, 0.001, 0.016, 4.02, 0.012);

  // ---------- main enamel sign, gold calligraphy, vertical HOTEL ----------
  const sx = 0, sy = 3.15, sw = 2.50, sh = 1.00;
  box(navy, sx, sy - sh / 2, 0.05, sw, sh, 0.18);
  box('metal:#c6c4bb', sx, sy + sh / 2 - 0.012, 0.065, sw + 0.02, 0.020, 0.22);
  box(teal, sx, sy - 0.37, 0.145, 2.22, 0.74, 0.020);
  for (let i = 0; i < 21; i++) {
    const x = -1.05 + i * 0.105;
    box(i % 2 ? tealD : tealL, x, sy - 0.365, 0.157, 0.014, 0.725, 0.006);
  }
  box(navy, 0, sy + 0.370, 0.165, 2.22, 0.13, 0.04);
  box(navy, 0, sy - 0.500, 0.165, 2.22, 0.13, 0.04);
  box(navy, -1.18, sy - 0.500, 0.165, 0.14, sh, 0.04);
  box(navy, 1.18, sy - 0.500, 0.165, 0.14, sh, 0.04);
  // gold calligraphy with a dark offset relief shadow
  sign(0.145, sy - 0.105, 0.186, 1.78, 0.64, 'هتل وصال', '', 'transparent', '#4d3818', 0);
  sign(0.130, sy - 0.090, 0.191, 1.78, 0.64, 'هتل وصال', '', 'transparent', '#d7ad63', 0);
  // vertical HOTEL built from raised brass bars at the left of the teal face
  const hotRects = [
    // H
    [-0.038, 0.000, 0.022, 0.125], [0.038, 0.000, 0.022, 0.125], [0, 0.052, 0.062, 0.022],
    // O
    [-0.042, 0.000, 0.022, 0.125], [0.042, 0.000, 0.022, 0.125], [-0.012, 0.103, 0.080, 0.022], [-0.012, 0.000, 0.080, 0.022],
    // T
    [-0.006, 0.103, 0.100, 0.022], [-0.006, 0.000, 0.022, 0.125],
    // E
    [-0.038, 0.000, 0.022, 0.125], [-0.002, 0.103, 0.085, 0.022], [-0.010, 0.052, 0.072, 0.020], [-0.002, 0.000, 0.085, 0.022],
    // L
    [-0.036, 0.000, 0.022, 0.125], [-0.002, 0.000, 0.082, 0.022],
  ];
  const letterBase = [3.388, 3.233, 3.078, 2.923, 2.768];
  for (let l = 0; l < 5; l++) {
    const count = l === 0 ? 3 : l === 1 ? 4 : l === 2 ? 2 : l === 3 ? 4 : 2;
    const offset = l === 0 ? 0 : l === 1 ? 3 : l === 2 ? 7 : l === 3 ? 9 : 13;
    for (let k = 0; k < count; k++) {
      const r = hotRects[offset + k];
      box(goldD, -0.985 + r[0] + 0.010, letterBase[l] + r[1] - 0.008, 0.166, r[2] + 0.006, r[3] + 0.004, 0.028);
      box(gold, -0.985 + r[0], letterBase[l] + r[1], 0.177, r[2], r[3], 0.028);
    }
  }
  // black top floodlight boxes and glowing lower corner sconces
  for (const s of [-1, 1]) {
    const fx = s * 1.08;
    box(iron, fx, sy + 0.505, 0.11, 0.24, 0.105, 0.17);
    box('metal:#393730', fx, sy + 0.470, 0.135, 0.18, 0.035, 0.11);
    box('metal:#3c3a33', fx, sy + 0.530, 0.20, 0.16, 0.045, 0.02);
  }
  for (const s of [-1, 1]) {
    const lx = s * 1.135;
    rod(iron, [lx, 2.35, 0.01], [lx, 2.35, 0.08], 0.015, 0.015, 5);
    box('metal:#d4cbb7', lx, 2.21, 0.08, 0.20, 0.27, 0.12);
    box('glow:#fff0c7', lx, 2.232, 0.095, 0.165, 0.226, 0.13);
    box('metal:#e5dece', lx, 2.195, 0.09, 0.225, 0.025, 0.15);
    box('metal:#e5dece', lx, 2.470, 0.09, 0.225, 0.025, 0.15);
  }

  // ---------- white lintel band and dark framed entrance ----------
  box(cream, 0, 2.26, 0.005, 2.56, 0.39, 0.10);
  box(darkFrame, -1.17, 0, -0.01, 0.06, 2.22, 0.14);
  box(darkFrame, -0.75, 0, -0.01, 0.07, 2.22, 0.14);
  box(darkFrame, 0.77, 0, -0.01, 0.08, 2.22, 0.14);
  box(darkFrame, -0.20, 2.14, -0.01, 1.98, 0.085, 0.14);
  // left sidelight with six oval bronze-rimmed olive glass medallions
  box('metal:#241b1f', -0.94, 0.10, 0.015, 0.34, 2.02, 0.075);
  for (let i = 0; i < 6; i++) {
    const y = 0.29 + i * 0.34;
    ball(bronze, -0.94, y, 0.045, 0.138, 0.160, 0.040, 10);
    ball('metal:#454536', -0.94, y, 0.062, 0.108, 0.128, 0.034, 10);
    ball('glass:#8e9274', -0.94, y, 0.076, 0.083, 0.100, 0.026, 9);
    ball('glass:#b2b594', -0.978, y + 0.032, 0.090, 0.022, 0.050, 0.010, 6);
  }
  box(darkFrame, -0.94, 0.0, 0.02, 0.38, 0.10, 0.13);
  // open door leaves are dark; a thin folded leaf edge at the right jamb
  box('metal:#211a1b', 0.705, 0.02, -0.16, 0.045, 2.12, 0.38);

  // ---------- blue enamel street plaque and small number plates ----------
  const plaqueFrame = (x, y, z, w, h, t = 0.014) => {
    box('plaster:#e8edf1', x, y, z, w, t, 0.012);
    box('plaster:#e8edf1', x, y + h - t, z, w, t, 0.012);
    box('plaster:#e8edf1', x - w / 2 + t / 2, y + t / 2, z, t, h - t, 0.012);
    box('plaster:#e8edf1', x + w / 2 - t / 2, y + t / 2, z, t, h - t, 0.012);
  };
  box('metal:#194f88', -1.48, 1.75, 0.012, 0.57, 0.275, 0.025);
  plaqueFrame(-1.48, 1.755, 0.028, 0.54, 0.255);
  sign(-1.48, 1.885, 0.046, 0.50, 0.21, 'وصال شیرازی', 'Vesal Shirazi St.', '#1e5c9c', '#f4f4ee', 0);
  // small upper left plaque with simplified unreadable white marks
  box('metal:#1b5591', -1.20, 2.04, 0.012, 0.25, 0.11, 0.022);
  plaqueFrame(-1.20, 2.042, 0.025, 0.225, 0.088, 0.008);
  for (let i = 0; i < 3; i++) box('plaster:#eef2f1', -1.268 + i * 0.068, 2.072, 0.028, 0.036, 0.012, 0.008);
  for (let i = 0; i < 4; i++) box('plaster:#eef2f1', -1.276 + i * 0.052, 2.055, 0.028, 0.024, 0.010, 0.008);
  // right blue plate
  box('metal:#1b5591', 1.06, 1.88, 0.012, 0.175, 0.145, 0.022);
  plaqueFrame(1.06, 1.884, 0.025, 0.153, 0.120, 0.008);
  sign(1.06, 1.945, 0.040, 0.13, 0.085, '۱۲', '', 'transparent', '#f2f2ea', 0);

  // ---------- surface conduits, meter, junction box and cables ----------
  const pipeV = (x, z, y0, y1) => {
    rod(pipe, [x, y0, z], [x, y1, z], 0.025, 0.025, 6);
    for (let y = y0 + 0.45; y < y1; y += 0.68)
      rod('metal:#cfc9bc', [x, y, z], [x, y + 0.05, z], 0.033, 0.033, 6);
  };
  pipeV(1.78, 0.05, 0.02, 4.48);
  rod(pipe, [0.86, 4.06, 0.05], [1.78, 4.06, 0.05], 0.022, 0.022, 6);
  ball(pipe, 1.78, 4.06, 0.05, 0.031, 0.031, 0.031, 8);
  rod(pipe, [1.48, 1.38, 0.06], [1.78, 1.38, 0.06], 0.018, 0.018, 5);
  ball(pipe, 1.78, 1.38, 0.05, 0.034, 0.034, 0.034, 8);
  ball(pipe, 1.57, 1.38, 0.078, 0.155, 0.155, 0.058, 12);
  ball('metal:#d2ccbf', 1.57, 1.38, 0.108, 0.118, 0.118, 0.026, 12);
  ball('metal:#2c2925', 1.57, 1.38, 0.137, 0.034, 0.034, 0.020, 8);
  rod(iron, [1.57, 1.38, 0.147], [1.50, 1.48, 0.16], 0.010, 0.008, 4);
  box(pipe, 1.30, 1.39, 0.045, 0.125, 0.22, 0.075);
  box('metal:#cfc9bc', 1.30, 1.60, 0.082, 0.145, 0.025, 0.02);
  rod(pipe, [1.30, 1.61, 0.055], [1.30, 1.87, 0.055], 0.014, 0.014, 5);
  // grey distribution box with warning triangle
  box('metal:#94958d', 1.96, 1.98, 0.03, 0.35, 0.42, 0.11);
  box('metal:#b0b1a8', 1.96, 2.02, 0.086, 0.29, 0.32, 0.012);
  tri('#dcc046', [1.96, 2.23, 0.094], [1.905, 2.13, 0.094], [2.015, 2.13, 0.094]);
  tri('#3a3830', [1.96, 2.205, 0.095], [1.925, 2.145, 0.095], [1.995, 2.145, 0.095]);
  rod(pipe, [2.12, 0.02, 0.035], [2.12, 4.40, 0.035], 0.013, 0.013, 5);
  // sagging dark service cables
  let prev = null;
  for (const p of [[-2.82, 4.28, 0.035], [-1.55, 3.83, 0.048], [-0.25, 3.74, 0.050], [0.82, 3.80, 0.048], [1.55, 4.00, 0.040], [2.22, 4.30, 0.036]]) {
    if (prev) rod('metal:#25231f', prev, p, 0.011, 0.011, 5);
    prev = p;
  }
  prev = null;
  for (const p of [[-2.82, 3.94, 0.028], [-1.78, 3.50, 0.042], [-1.28, 3.66, 0.062]]) {
    if (prev) rod('metal:#25231f', prev, p, 0.010, 0.010, 5);
    prev = p;
  }
  prev = null;
  for (const p of [[1.90, 4.06, 0.075], [2.02, 3.55, 0.086], [1.95, 3.02, 0.084], [1.92, 2.58, 0.085], [1.99, 2.22, 0.092]]) {
    if (prev) rod('metal:#25231f', prev, p, 0.011, 0.011, 5);
    prev = p;
  }
  prev = null;
  for (const p of [[1.85, 2.20, 0.094], [1.66, 1.95, 0.086], [1.63, 1.60, 0.092], [1.58, 1.45, 0.13]]) {
    if (prev) rod('metal:#25231f', prev, p, 0.010, 0.010, 5);
    prev = p;
  }

  // ---------- upper strip window with blinds and dark spandrels ----------
  const wx = 0.44, ww = 0.86;
  box(cream, wx - ww / 2 - 0.085, 3.79, 0.03, 0.13, 3.68, 0.11);
  box(cream, wx + ww / 2 + 0.085, 3.79, 0.03, 0.13, 3.68, 0.11);
  box(cream, wx, 3.72, 0.03, ww + 0.30, 0.11, 0.13);
  box(cream, wx, 7.43, 0.03, ww + 0.30, 0.11, 0.11);
  box('metal:#2c2924', wx, 3.78, 0.025, ww, 3.68, 0.055);
  const pane = (y0, y1, blind) => {
    if (blind) {
      box('metal:#747c79', wx, y0, 0.056, ww - 0.08, y1 - y0, 0.016);
      for (let y = y0 + 0.05; y < y1 - 0.03; y += 0.065)
        box((Math.round(y * 100) % 2) ? 'metal:#a8aaa0' : 'metal:#696e69', wx, y, 0.070, ww - 0.12, 0.015, 0.010);
      box('metal:#464b48', wx, y0, 0.073, ww - 0.10, 0.028, 0.014);
      box('metal:#c3c4b9', wx - 0.18, y0 + 0.12, 0.075, 0.012, y1 - y0 - 0.22, 0.008);
      box('metal:#c3c4b9', wx + 0.18, y0 + 0.12, 0.075, 0.012, y1 - y0 - 0.22, 0.008);
    } else {
      box('metal:#21211e', wx, y0, 0.061, ww - 0.05, y1 - y0, 0.035);
      box('metal:#32312c', wx, y0 + 0.02, 0.080, ww - 0.11, y1 - y0 - 0.04, 0.008);
    }
  };
  pane(3.86, 5.25, true);
  pane(5.25, 5.52, false);
  pane(5.52, 6.46, true);
  pane(6.46, 6.75, false);
  pane(6.75, 7.41, true);
  for (const y of [3.83, 5.25, 5.52, 6.46, 6.75, 7.41]) box('metal:#22211e', wx, y - 0.017, 0.068, ww + 0.015, 0.045, 0.055);
  box('metal:#22211e', wx - ww / 2, 3.84, 0.068, 0.055, 3.61, 0.06);
  box('metal:#22211e', wx + ww / 2, 3.84, 0.068, 0.055, 3.61, 0.06);

  // ---------- left neighbouring shop sliver: kiosk, awning, stall, chairs ----------
  box('wood:#b0956d', -2.30, 3.04, 0.012, 1.07, 0.075, 0.10);
  box('wood:#b0956d', -2.30, 4.08, 0.012, 1.07, 0.095, 0.12);
  box('wood:#b0956d', -2.80, 3.04, 0.012, 0.075, 1.13, 0.11);
  box('wood:#b0956d', -1.81, 3.04, 0.012, 0.075, 1.13, 0.11);
  box('wood:#d2c6ad', -2.30, 3.12, -0.004, 0.91, 0.89, 0.05);
  for (let i = 0; i < 5; i++) box('wood:#b8aa8e', -2.68 + i * 0.19, 3.15, 0.024, 0.032, 0.84, 0.025);
  ball('#8e3431', -2.34, 3.55, 0.050, 0.145, 0.125, 0.042, 10);
  ball('#b24a42', -2.34, 3.55, 0.070, 0.078, 0.068, 0.024, 9);
  // sloped cream canvas awning
  quad('fabric:#cec5ab', [-2.85, 3.02, 0.01], [-1.78, 3.02, 0.01], [-1.78, 2.43, 0.58], [-2.85, 2.43, 0.58]);
  quad('fabric:#bcb296', [-2.85, 2.43, 0.58], [-1.78, 2.43, 0.58], [-1.78, 2.34, 0.58], [-2.85, 2.34, 0.58]);
  for (const x of [-2.80, -2.31, -1.83]) {
    rod('metal:#777164', [x, 2.99, 0.02], [x, 2.40, 0.58], 0.014, 0.012, 4);
    rod('metal:#777164', [x, 2.43, 0.58], [x, 2.34, 0.58], 0.011, 0.011, 4);
  }
  rod('metal:#777164', [-2.82, 2.43, 0.585], [-1.80, 2.43, 0.585], 0.014, 0.014, 4);
  // small produce rack under the awning (colour blocks read as fruit crates)
  box('wood:#443225', -2.44, 0.12, 0.05, 0.66, 1.62, 0.16);
  box('metal:#2c2a25', -2.75, 0.05, 0.13, 0.035, 1.72, 0.035);
  box('metal:#2c2a25', -2.13, 0.05, 0.13, 0.035, 1.72, 0.035);
  for (let r = 0; r < 4; r++) {
    const y = 0.34 + r * 0.38;
    box('wood:#6b4b31', -2.44, y, 0.145, 0.64, 0.045, 0.20);
    for (let c = 0; c < 3; c++) {
      const cx = -2.68 + c * 0.235;
      box('wood:#7d5a38', cx, y + 0.045, 0.15, 0.19, 0.11, 0.19);
      const cols = [['#9d2f2f', '#c24b42', '#6d2a2e'], ['#4d2c4a', '#7a446e', '#3c233c'], ['#c0a03c', '#d6bc5e', '#9b7e2e'], ['#6f8a3d', '#8aaa4e', '#4d672f']][(r + c) % 4];
      for (let f = 0; f < 3; f++)
        box(cols[f], cx - 0.055 + f * 0.055, y + 0.155, 0.16 + (f % 2) * 0.025, 0.045, 0.045, 0.095);
    }
  }
  // stacked brown chairs against the pier
  for (let k = 0; k < 2; k++) {
    const cz = 0.10 + k * 0.045, cx = -1.88 + k * 0.025;
    box('wood:#5a3f30', cx, 0.34, cz, 0.40, 0.055, 0.34);
    box('fabric:#4e3529', cx, 0.395, cz, 0.36, 0.035, 0.30);
    box('fabric:#473024', cx, 0.57, cz - 0.12, 0.38, 0.33, 0.06);
    for (const s of [-1, 1]) {
      rod('metal:#58544c', [cx + s * 0.18, 0.02, cz + 0.14], [cx + s * 0.18, 0.36, cz + 0.12], 0.016, 0.014, 5);
      rod('metal:#58544c', [cx + s * 0.18, 0.02, cz - 0.14], [cx + s * 0.18, 0.90, cz - 0.13], 0.016, 0.014, 5);
    }
    rod('metal:#58544c', [cx - 0.18, 0.90, cz - 0.13], [cx + 0.18, 0.90, cz - 0.13], 0.016, 0.016, 5);
  }

  // ---------- right neighbour brick pier, timber cladding and wall lantern ----------
  box(brickP, 2.55, 0, -0.005, 0.60, 2.95, 0.09);
  box('stone:#c7bfaf', 2.22, 0, 0.012, 0.055, 2.98, 0.085);
  box('plaster:#d9d3c5', 2.55, 2.95, 0.0, 0.60, 0.50, 0.085);
  box('wood:#875b38', 2.55, 3.42, 0.075, 0.62, 1.02, 0.17);
  for (let i = 0; i < 7; i++) {
    const x = 2.29 + i * 0.078;
    box([woodL, woodM, 'wood:#cf9f6b'][i % 3], x, 3.45, 0.155, 0.065, 0.96, 0.045);
  }
  box('wood:#74502f', 2.55, 3.40, 0.08, 0.64, 0.055, 0.19);
  box('wood:#74502f', 2.55, 4.42, 0.08, 0.64, 0.045, 0.19);
  ball('wood:#d1aa74', 2.80, 4.24, 0.20, 0.055, 0.070, 0.020, 8);
  // amber carriage lantern on the brick pier
  rod(iron, [2.44, 2.25, 0.04], [2.44, 2.25, 0.22], 0.018, 0.016, 5);
  rod(iron, [2.44, 2.38, 0.04], [2.44, 2.25, 0.21], 0.013, 0.012, 4);
  b.lathe('glow:#ffd48a', 2.44, 0.21, 2.02, [[0.035, 0], [0.070, 0.055], [0.082, 0.15], [0.060, 0.22]], 8);
  b.lathe(iron, 2.44, 0.21, 2.24, [[0.105, 0], [0.080, 0.045], [0.030, 0.105], [0.015, 0.135]], 8);
  ball(iron, 2.44, 2.385, 0.21, 0.022, 0.026, 0.022, 6);
  box(iron, 2.44, 2.00, 0.21, 0.16, 0.035, 0.16);
  for (const dx of [-0.073, 0.073]) for (const dz of [-0.073, 0.073])
    rod(iron, [2.44 + dx, 2.03, 0.21 + dz], [2.44 + dx * 0.9, 2.25, 0.21 + dz * 0.9], 0.011, 0.011, 4);

  // ---------- foreground no-parking sign pole ----------
  const px = 2.20, pz = 0.30;
  rod('metal:#969c9d', [px, 0, pz], [px, 3.20, pz], 0.035, 0.032, 8);
  box('metal:#6f7474', px - 0.15, 2.58, pz, 0.06, 0.05, 0.13);
  box('metal:#6f7474', px + 0.09, 2.58, pz, 0.06, 0.05, 0.13);
  box('metal:#b6bab7', px, 2.28, 0.345, 0.56, 0.86, 0.030);
  box('metal:#e9e9e3', px, 2.30, 0.365, 0.52, 0.84, 0.026);
  const sgnZ = 0.382;
  vdisc('#2e6dac', px, 2.84, sgnZ, 0.140, 0.140, 22);
  vring('#c84645', px, 2.84, sgnZ + 0.002, 0.132, 0.176, 24);
  rod('#c84645', [px - 0.100, 2.74, sgnZ + 0.006], [px + 0.100, 2.94, sgnZ + 0.006], 0.024, 0.024, 6);
  rod('#c84645', [px - 0.100, 2.94, sgnZ + 0.006], [px + 0.100, 2.74, sgnZ + 0.006], 0.024, 0.024, 6);
  // tow truck and car pictogram
  const ink = 'metal:#272727';
  box(ink, px - 0.145, 2.505, sgnZ, 0.115, 0.060, 0.012);
  box(ink, px - 0.185, 2.505, sgnZ, 0.045, 0.095, 0.012);
  box(ink, px - 0.115, 2.565, sgnZ, 0.070, 0.035, 0.012);
  rod(ink, [px - 0.095, 2.555, sgnZ + 0.008], [px + 0.015, 2.475, sgnZ + 0.008], 0.011, 0.011, 5);
  box(ink, px + 0.060, 2.470, sgnZ, 0.120, 0.045, 0.012);
  box(ink, px + 0.085, 2.515, sgnZ, 0.065, 0.032, 0.012);
  for (const wx2 of [px - 0.165, px - 0.075, px + 0.055, px + 0.135])
    ball(ink, wx2, 2.445, sgnZ + 0.010, 0.025, 0.025, 0.010, 8);
  box(ink, px - 0.01, 2.410, sgnZ, 0.35, 0.014, 0.012);
  sign(px, 2.355, sgnZ + 0.010, 0.46, 0.100, 'حمل با جرثقیل', '', 'transparent', '#2a2b2b', 0);

  // ---------- low planter, sparse rose shrubs and full green bush ----------
  box('concrete:#6f6b60', 1.55, -0.04, 0.10, 1.26, 0.16, 0.20);
  box('concrete:#817c6f', 1.55, 0.10, 0.10, 1.18, 0.03, 0.16);
  box('#3b3329', 1.55, 0.125, 0.10, 1.12, 0.025, 0.12);
  const leafCols = ['#46603a', '#5c7b45', '#6f8c4c', '#375333', '#7f9957'];
  const rose = (x, z, h) => {
    rod('wood:#5e513b', [x, 0.12, z], [x + 0.05, h, z + 0.02], 0.013, 0.009, 4);
    for (let i = 0; i < 5; i++) {
      const t = 0.35 + i * 0.13, y = 0.12 + (h - 0.12) * t;
      const dx = (i % 2 ? 1 : -1) * (0.10 + (i % 3) * 0.035);
      rod('wood:#665a41', [x + 0.05 * t, y, z + 0.02 * t],
        [x + 0.05 * t + dx, y + 0.13, z + 0.02 * t + (i % 2 ? 0.05 : -0.04)], 0.008, 0.006, 3);
      for (let k = 0; k < 2; k++) {
        const lx = x + 0.05 * t + dx * (0.65 + k * 0.35);
        const ly = y + 0.10 + k * 0.05;
        box(leafCols[(i + k) % leafCols.length], lx, ly, z + 0.05, 0.105, 0.048, 0.075);
        box(leafCols[(i + k + 2) % 4], lx - 0.035, ly + 0.04, z + 0.04, 0.075, 0.040, 0.060);
      }
    }
    ball('#6f8c4c', x + 0.08, h + 0.02, z + 0.03, 0.060, 0.040, 0.050, 6);
  };
  rose(1.12, 0.10, 0.92);
  rose(1.56, 0.10, 1.02);
  rose(1.98, 0.10, 0.86);
  // larger dense shrub at the right edge
  for (let i = 0; i < 18; i++) {
    const a = i * 2.4, r = 0.10 + (i % 4) * 0.055;
    const x = 2.48 + cos(a) * r * 0.7, z = 0.21 + (i % 3 - 1) * 0.06;
    const y = 0.18 + (i % 5) * 0.15;
    ball(leafCols[i % leafCols.length], x, y, z, 0.13 + (i % 3) * 0.025, 0.10 + (i % 2) * 0.03, 0.10, 6);
  }
  // a couple of dark cables low on the right wall near the brick corner
  rod('metal:#25231f', [2.10, 4.35, 0.04], [2.20, 4.10, 0.04], 0.010, 0.010, 4);
}
