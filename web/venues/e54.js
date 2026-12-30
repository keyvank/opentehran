// کافه نام / Naam Cafe, Enghelab service road, Tehran.
// Exact branch: Balad token 6j5qAIg6QiZBiu (address: خ حافظ، کنارگذر انقلاب بین پل کاج و چهارراه ولیعصر).
// Primary photo: official Snapp Store cover https://cafenam.snapp-store.com/ (courtyard, blue door/window, striped arches, timber deck).
// Official logo also viewed there: deep teal field, cream geometric N + Persian کافه نام.
export const venue = {
  name: 'Naam Cafe',
  fa: 'کافه نام',
  photos: [
    'https://cafenam.snapp-store.com/', // viewed official cover (1086x1448 courtyard photo) and logo; menu item images are isolated food shots
    'https://balad.ir/p/6j5qAIg6QiZBiu', // verified listing (0 gallery images, Instagram @naamcafe.ir link, menu link)
  ],
  observed:
    'Exact Enghelab branch verified through Balad search token 6j5qAIg6QiZBiu, owner-verified listing at 51.410541,35.701497 (roster 51.410608,35.701532), address Kh Hafez, Enghelab service road between Kaj Bridge and Valiasr, category کافه رستوران, Instagram @naamcafe.ir and official menu site cafenam.snapp-store.com; the other Balad کافه نام listing is 2.2 km away in Behjat Abad and was rejected. The official Snapp Store cover shows the actual courtyard from the raised timber deck: honey-brown wide plank decking and descending timber stairs, black iron railing with horizontal rails and square posts, potted vines/leaves along the deck edge. Enclosed ochre mud-plaster courtyard with irregular cream crazy-paving and terracotta joints, central low octagonal stone planter holding a small olive tree, terracotta herb pots and candles. Six small square tables with red/cream and teal/cream gingham tablecloths, bentwood-style wooden chairs, each table with a small plant and glowing votive. Back wall: large turquoise-blue framed multi-pane window glowing warmly from interior pendant lamps, blue painted double door with glazed transom, upper glass panes, lower diamond ornaments and a small pale-blue decorative flourish, recessed in a raised pale-plaster portal surround; black wall fan and pale electrical box left of the door, lantern sconce above/left. Projecting plaster planter pier with terracotta pot and climbing vine to the right of the door. Right wall: two tall blind arches framed by alternating cream/brick-red striped voussoirs and jambs, a continuous brick-edged plant ledge with terracotta pots, flowers, trailing ivy and small lanterns, dense planting with warm uplights at the wall base, and hanging black metal lanterns glowing inside the arches. Overhead strings of warm bulbs across the open courtyard. Official logo: deep green/teal square with cream geometric N mark and cream Persian کافه نام.',
  estimated:
    'Only one high-resolution architectural view (the official Snapp Store courtyard cover) plus the official logo could be viewed; the Balad gallery is empty and Instagram/other search access was blocked, so the street frontage, opposite courtyard side, upper storeys, service/kitchen areas and exact room depths are inferred. The model therefore bases the arrival inside the observed courtyard with only a restrained, unobserved front gateway. Deck height, stair count, table/chair positions, exact plant species, paving joint layout, behind-window interior and the logo plaque at the front portal are reasonable reconstructions from perspective; food close-ups were excluded as non-architectural. All geometry and lettering are original.',
  width: 7.8,
  depth: 8.4,
  entry: 2.65,
  eye: [2.1, -2.2, -0.06],
  aim: [0.1, -7.2],
  solids: [
    [-3.81, -4.2, 0.09, 4.2],
    [3.81, -4.2, 0.09, 4.2],
    [0, -8.31, 3.9, 0.09],
    [-0.95, -0.09, 2.95, 0.09],
    [3.6, -0.09, 0.3, 0.09],
    [-1.64, -1.525, 2.06, 1.175],
    [0.995, -1.8, 0.575, 0.65],
    [-2.6, -4.55, 0.62, 0.62],
    [-2.65, -6.35, 0.62, 0.62],
    [-1.05, -7.3, 0.62, 0.62],
    [0.55, -7.1, 0.62, 0.62],
    [1.15, -5.25, 0.62, 0.62],
    [-1.35, -3.55, 0.62, 0.62],
    [-0.65, -5.35, 0.66, 0.66],
    [1.4, -7.89, 0.35, 0.34],
  ],
};

const GREENS = ['#3f6330', '#527b3a', '#6a9144', '#2c4a26', '#7ea055'];
let G;
export function draw(b, sign) {
  G = b;
  const { sin, cos, sqrt, PI } = Math;
  const box = (...a) => b.box(...a);
  const rod = (k, A, C, r = 0.02, r2 = r, n = 5) => b.rod(k, A, C, r, r2, n);
  const ochre = 'plaster:#b77741', ochreDark = 'plaster:#a66a39', ochreLight = 'plaster:#c48a55';
  const blue = 'wood:#1b7bb5', blueDark = 'wood:#14618f', cream = '#eadcc6';
  const iron = 'metal:#17181a', woodA = 'wood:#a86631', woodD = 'wood:#6b4024';
  const redCloth = '#c25663', tealCloth = '#3f7d79';
  const greens = GREENS;
  const olive = ['#718a58', '#839a67', '#5f7848', '#93a878'];
  const trailing = ['#48743b', '#60904a', '#365d2e', '#7aa657'];
  const rnd = i => { const v = sin(i * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); };

  // Floor slab, dark terracotta grout bed and hand-laid cream crazy paving.
  box('stone:#6e4b37', 0, -0.2, -4.2, 7.8, 0.2, 8.4);
  b.floor('stone:#8a5a3c', 0, -4.2, 7.8, 8.4, 0.002);
  const pav = ['#d8c29b', '#cfb78f', '#e0ccaa', '#c9ac82', '#d4bb92', '#dfc8a4', '#cdb28a'];
  const cols = 9, rows = 11, cw = 7.44 / cols, cr = 8.0 / rows;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x0 = -3.72 + i * cw + 0.04, x1 = -3.72 + (i + 1) * cw - 0.045;
    const z0 = -0.2 - j * cr - 0.04, z1 = -0.2 - (j + 1) * cr + 0.045;
    const j1 = 0.018 * (rnd(i * 3 + j * 7) - 0.5), j2 = 0.018 * (rnd(i * 5 + j * 2 + 9) - 0.5);
    const y = 0.007 + ((i + j * 2) % 3) * 0.001;
    b.quad(pav[(i * 3 + j * 5) % pav.length],
      [x0 + j1, y, z0 + j2], [x1 - j2, y, z0 - j1],
      [x1 + j1, y, z1 + j2], [x0 - j2, y, z1 - j1]);
  }

  // Courtyard shell: ochre mud-plaster walls, brief front gateway and open night sky.
  box(ochreDark, -3.81, 0, -4.2, 0.18, 5.2, 8.4);
  box(ochre, 3.81, 0, -4.2, 0.18, 5.2, 8.4);
  box('plaster:#b1713f', 0, 4.95, -4.2, 7.8, 0.25, 0.18);
  // Back wall built in depth around the real window and door openings (inner face z=-8.22).
  const bz = -8.31;
  box(ochre, -3.6, 0, bz, 0.6, 5.2, 0.18);
  box(ochre, -2.325, 0, bz, 1.95, 1.0, 0.18);
  box(ochre, -2.325, 2.7, bz, 1.95, 2.5, 0.18);
  box(ochre, -1.2, 0, bz, 0.3, 5.2, 0.18);
  box(ochre, 0.5, 0, bz, 0.3, 5.2, 0.18);
  box(ochre, -0.35, 2.55, bz, 1.4, 2.65, 0.18);
  box(ochre, 2.275, 0, bz, 3.25, 5.2, 0.18);
  // Front wall with a 1.3 m clear gateway at x=2.0..3.3; unobserved street side kept plain.
  box(ochreDark, -0.95, 0, -0.09, 5.9, 5.2, 0.18);
  box(ochreDark, 3.6, 0, -0.09, 0.6, 5.2, 0.18);
  box(ochreDark, 2.65, 2.45, -0.09, 1.3, 2.75, 0.18);
  box('wood:#6b4325', 2.0, 0, -0.09, 0.06, 2.45, 0.22);
  box('wood:#6b4325', 3.3, 0, -0.09, 0.06, 2.45, 0.22);
  sign(2.65, 2.82, 0.02, 1.42, 0.36, 'کافه نام', '', '#0c5c4c', '#f4ead2', 0);
  // Dark night sky/roof edge far overhead so the open courtyard reads as an evening room.
  box('#10181d', 0, 5.2, -4.2, 7.8, 0.05, 8.4);

  // ---- Back wall: blue framed window with warm lit interior ----
  box('#4d2c19', -2.325, 1.0, -8.385, 1.8, 1.7, 0.025);
  b.quad('glass:#c99b68', [-3.225, 1.0, -8.31], [-1.425, 1.0, -8.31], [-1.425, 2.7, -8.31], [-3.225, 2.7, -8.31]);
  b.quad('glow:#b66b2d', [-3.1, 1.15, -8.36], [-1.55, 1.15, -8.36], [-1.55, 1.45, -8.36], [-3.1, 1.45, -8.36]);
  for (const [lx, ly, lr] of [[-2.95, 2.25, 0.06], [-2.48, 2.45, 0.055], [-2.02, 2.18, 0.06], [-1.7, 2.42, 0.05]]) {
    b.ball('glow:#ffcf82', lx, ly, -8.34, lr, lr, lr, 4);
    rod('#2a1c14', [lx, ly + lr, -8.34], [lx, ly + 0.25, -8.34], 0.011, 0.011, 4);
  }
  for (const x of [-3.225, -2.775, -2.325, -1.875, -1.425]) {
    box(blue, x, 1.0, -8.275, x === -3.225 || x === -1.425 ? 0.085 : 0.05, 1.7, 0.11);
  }
  box(blue, -2.325, 1.0, -8.275, 1.8, 0.085, 0.11);
  box(blue, -2.325, 2.615, -8.275, 1.8, 0.085, 0.11);
  box(blue, -2.325, 1.845, -8.275, 1.8, 0.05, 0.10);
  box(blue, -2.325, 0.97, -8.12, 1.96, 0.085, 0.34);
  box(blueDark, -2.325, 0.945, -8.12, 1.96, 0.03, 0.34);

  // ---- Door: recessed blue double door, transom, plaster portal and lantern ----
  box('#754524', -0.35, 0, -8.385, 1.4, 2.55, 0.025);
  box(blueDark, -1.05, 0, -8.305, 0.07, 2.55, 0.11);
  box(blueDark, 0.35, 0, -8.305, 0.07, 2.55, 0.11);
  box(blue, -0.35, 0, -8.305, 1.4, 0.09, 0.11);
  box(blue, -0.35, 2.10, -8.305, 1.4, 0.09, 0.11);
  box(blue, -0.35, 2.53, -8.305, 1.5, 0.11, 0.13);
  // transom mullions and panes
  for (const x of [-0.88, -0.58, -0.29, 0.0, 0.18]) box(blue, x, 2.19, -8.305, 0.05, 0.34, 0.10);
  box('glass:#8d5d33', -0.35, 2.19, -8.315, 1.3, 0.34, 0.03);
  // two door leaves
  for (const s of [-1, 1]) {
    const cx = -0.35 + s * 0.345;
    box(blue, cx, 0.04, -8.29, 0.66, 2.06, 0.045);
    box(blueDark, cx, 0.04, -8.26, 0.055, 2.06, 0.055);
    box(blue, cx, 0.04, -8.26, 0.66, 0.10, 0.055);
    box(blue, cx, 1.02, -8.26, 0.66, 0.10, 0.055);
    box(blue, cx, 2.02, -8.26, 0.66, 0.08, 0.055);
    // lower solid panel and upper glazing grid
    box(blue, cx, 0.14, -8.255, 0.56, 0.84, 0.03);
    box('glass:#57402c', cx, 1.16, -8.275, 0.54, 0.82, 0.025);
    box(blue, cx, 1.55, -8.255, 0.56, 0.045, 0.045);
    box(blue, cx, 1.16, -8.255, 0.045, 0.82, 0.045);
    // diamond metal ornament on lower panel
    const dm = s < 0 ? -8.235 : -8.235;
    b.quad('#263d4b', [cx - 0.085, 0.55, dm], [cx, 0.64, dm], [cx + 0.085, 0.55, dm], [cx, 0.46, dm]);
    b.quad('#263d4b', [cx - 0.045, 0.55, dm], [cx, 0.60, dm], [cx + 0.045, 0.55, dm], [cx, 0.50, dm]);
    // vertical pull handle near meeting stile and small hinges
    rod('#1c2d36', [cx - s * 0.25, 0.92, -8.22], [cx - s * 0.25, 1.24, -8.22], 0.022, 0.022, 5);
    for (const hy of [0.25, 1.15, 1.92]) box('#1b2b34', cx + s * 0.33, hy, -8.25, 0.05, 0.09, 0.035);
  }
  // small pale-blue calligraphic flourish on left leaf (observed doodle, not text)
  rod('#6bb7d6', [-0.82, 0.63, -8.235], [-0.73, 0.76, -8.235], 0.009, 0.009, 4);
  rod('#6bb7d6', [-0.73, 0.76, -8.235], [-0.68, 0.63, -8.235], 0.009, 0.009, 4);
  rod('#6bb7d6', [-0.79, 0.53, -8.235], [-0.67, 0.49, -8.235], 0.009, 0.009, 4);
  // portal reveal and raised pale-plaster surround
  box('#8d5a34', -1.0, 0, -8.26, 0.09, 2.55, 0.15);
  box('#8d5a34', 0.31, 0, -8.26, 0.09, 2.55, 0.15);
  box('#8d5a34', -0.35, 2.50, -8.26, 1.4, 0.08, 0.15);
  box(ochreLight, -1.24, 0, -8.14, 0.20, 2.82, 0.15);
  box(ochreLight, 0.54, 0, -8.14, 0.20, 2.82, 0.15);
  box(ochreLight, -0.35, 2.70, -8.14, 1.98, 0.22, 0.20);
  box('plaster:#d19a63', -0.35, 2.91, -8.11, 2.06, 0.065, 0.27);

  // Wall fan and pale electrical box left of the door (seen below window edge).
  for (let k = 0; k < 14; k++) {
    const a0 = k * 2 * PI / 14, a1 = (k + 1) * 2 * PI / 14;
    rod(iron, [-1.31 + 0.29 * cos(a0), 1.75 + 0.29 * sin(a0), -8.35],
      [-1.31 + 0.29 * cos(a1), 1.75 + 0.29 * sin(a1), -8.35], 0.018, 0.018, 4);
  }
  for (let k = 0; k < 5; k++) {
    const a = k * 2 * PI / 5;
    rod('#313438', [-1.31 + 0.05 * cos(a), 1.75 + 0.05 * sin(a), -8.38],
      [-1.31 + 0.23 * cos(a + 0.5), 1.75 + 0.23 * sin(a + 0.5), -8.38], 0.05, 0.035, 4);
  }
  b.ball('#26282a', -1.31, 1.75, -8.36, 0.06, 0.06, 0.045, 6);
  box('#d8d2c4', -1.18, 1.05, -8.16, 0.22, 0.34, 0.10);
  box('#b7b2a5', -1.18, 1.11, -8.105, 0.16, 0.22, 0.015);
  rod('#9a9488', [-1.18, 0.76, -8.17], [-1.18, 1.05, -8.17], 0.014, 0.014, 4);

  // Door lantern on wall above/left of the portal.
  lantern(-0.92, 2.98, -8.02, 0.95);
  rod(iron, [-0.92, 3.29, -8.2], [-0.92, 3.29, -8.02], 0.02, 0.02, 5);
  rod(iron, [-0.92, 3.29, -8.02], [-0.92, 3.25, -8.02], 0.014, 0.014, 4);

  // Projecting plaster planter pier right of the door.
  box(ochreLight, 1.4, 0, -7.9, 0.72, 2.3, 0.62);
  box('plaster:#c9915c', 1.4, 2.3, -7.88, 0.82, 0.085, 0.70);
  potted(1.4, -7.86, 2.385, 0.17, 0.26, 24, 0.17, greens);

  // ---- Right wall: two striped blind arches, plant ledge, hanging lanterns ----
  for (const zc of [-6.25, -3.85]) {
    const r = 0.92, t = 0.2, spring = 3.05, xfill = 3.705;
    // darker ochre arch interior shaped to the semicircle
    const nStrip = 16, span = 2 * r;
    for (let i = 0; i < nStrip; i++) {
      const z0 = zc - r + i * span / nStrip, z1 = zc - r + (i + 1) * span / nStrip;
      const dz = ((z0 + z1) / 2) - zc, top = spring + sqrt(Math.max(0.02, r * r - dz * dz));
      b.quad('#9e6335', [xfill, 1.40, z0], [xfill, 1.40, z1], [xfill, top, z1], [xfill, top, z0]);
    }
    // alternating cream/brick-red vertical jamb blocks
    const jb = (3.05 - 1.43) / 7;
    for (const side of [-1, 1]) {
      const jz = zc + side * (r + t / 2);
      for (let j = 0; j < 7; j++) {
        box(j % 2 ? 'stone:#d8b78d' : 'brick:#a95231', 3.665, 1.43 + j * jb, jz, 0.075, jb - 0.006, t);
      }
    }
    // alternating striped semicircular voussoirs
    const nSeg = 14;
    for (let k = 0; k < nSeg; k++) {
      const a0 = k * PI / nSeg, a1 = (k + 1) * PI / nSeg;
      const p = (a, rr) => [3.665, spring + rr * sin(a), zc + rr * cos(a)];
      b.quad(k % 2 ? 'stone:#d8b78d' : 'brick:#a95231',
        p(a0, r), p(a1, r), p(a1, r + t), p(a0, r + t));
      // thin cream mortar/edge line to sharpen the ablaq stripes
      rod('stone:#c6a179', p(a0, r + 0.005), p(a1, r + 0.005), 0.012, 0.012, 4);
    }
    // wall lantern suspended inside arch
    lantern(3.54, 3.42, zc, 0.98);
    rod(iron, [3.71, 3.77, zc], [3.54, 3.77, zc], 0.022, 0.022, 5);
    rod(iron, [3.54, 3.77, zc], [3.54, 3.73, zc], 0.015, 0.015, 4);
  }
  // Continuous brick-edged plant ledge below both arches.
  box('brick:#b4653d', 3.5, 1.20, -5.05, 0.48, 0.16, 5.05);
  box('stone:#d3b083', 3.48, 1.355, -5.05, 0.52, 0.045, 5.12);
  for (let i = 0; i < 9; i++) {
    box(i % 2 ? 'stone:#d8b88f' : 'brick:#a95231', 3.26, 1.21, -7.35 + i * 0.56, 0.07, 0.12, 0.22);
  }
  // Potted flowers and trailing ivy on the ledge.
  for (const [pz, pr, kind, seed] of [[-7.02, 0.16, 'flower', 1], [-6.2, 0.18, 'green', 2], [-5.02, 0.17, 'flower', 3], [-4.12, 0.18, 'green', 4], [-3.03, 0.16, 'flower', 5]]) {
    potted(3.46, pz, 1.40, pr, 0.27, 28, 0.17, kind === 'flower' ? greens : trailing);
    if (kind === 'flower') {
      leafSpray(3.44, 1.80, pz, 0.24, 0.15, 0.22, 10, ['#c94b65', '#d96a7d', '#b43a54'], seed, 0.10);
    }
    hangVine(3.36, 1.43, pz + 0.08 * (seed % 2 ? 1 : -1), 0.72 + 0.10 * (seed % 3), seed, trailing, 'x');
    hangVine(3.31, 1.38, pz - 0.09, 0.55, seed + 7, ['#527b3a', '#6a9144', '#3f6330'], 'x');
  }
  for (const [pz, py] of [[-6.62, 1.51], [-5.55, 1.49], [-3.48, 1.50]]) {
    lantern(3.47, py, pz, 0.55);
  }
  // Dense planting and warm uplights along the foot of the right wall.
  for (let i = 0; i < 9; i++) {
    const z = -7.72 + i * 0.78;
    leafSpray(3.48, 0.45 + 0.08 * (i % 3), z, 0.34, 0.34, 0.42, 34, i % 3 === 0 ? trailing : greens, i * 1.37 + 2, 0.20);
    if (i % 2 === 0) {
      box('glow:#ffcf7d', 3.66, 0.05, z + 0.2, 0.05, 0.10, 0.05);
      b.ball('glow:#ffd98f', 3.64, 0.08, z + 0.2, 0.05, 0.05, 0.05, 4);
    }
    if (i % 3 === 1) potted(3.45, z + 0.05, 0, 0.14, 0.24, 16, 0.15, greens);
  }

  // ---- Timber deck, descending stairs and black iron railing ----
  const deckTop = 1.05;
  box('wood:#6f4626', -1.64, 0, -1.525, 4.12, 0.985, 2.35);
  box('wood:#5a3820', -1.64, 0, -0.35, 4.16, 1.0, 0.08);
  const plankPal = ['#a96832', '#b57438', '#9c5e2c', '#aa6a33', '#b8783c', '#a3632f'];
  const np = 19, pw = 4.12 / np;
  for (let i = 0; i < np; i++) {
    const px = -3.7 + (i + 0.5) * pw;
    box(plankPal[i % plankPal.length], px, 0.98, -1.525, pw - 0.008, 0.07, 2.35);
    const jz = -0.5 - rnd(i * 4.3) * 2.0;
    box('#6a4324', px, 1.049, jz, pw - 0.02, 0.006, 0.014);
  }
  // Stairs: five timber treads stepping down from the deck into the courtyard.
  for (let i = 0; i < 5; i++) {
    const sx = 0.42 + i * 0.23, top = deckTop - (i + 1) * 0.175;
    box('wood:#8e572a', sx + 0.115, 0, -1.8, 0.225, Math.max(0.08, top - 0.065), 1.30);
    box(plankPal[(i + 2) % plankPal.length], sx + 0.115, top - 0.065, -1.8, 0.23, 0.065, 1.30);
    box('#6a4324', sx + 0.228, top - 0.065, -1.8, 0.014, 0.07, 1.30);
  }
  // Railing built from square posts and horizontal black bars (photo profile).
  const railY = [deckTop + 0.92, deckTop + 0.54, deckTop + 0.18];
  for (const y of railY) rod(iron, [-3.68, y, -2.68], [0.42, y, -2.68], 0.026, 0.026, 5);
  for (const x of [-3.66, -2.7, -1.65, -0.6, 0.4]) box(iron, x, deckTop, -2.68, 0.055, 0.96, 0.055);
  for (const y of railY) rod(iron, [0.42, y, -2.68], [0.42, y, -1.15], 0.026, 0.026, 5);
  for (const x of [0.42]) box(iron, x, deckTop, -1.8, 0.055, 0.96, 0.055);
  // sloped stair rails both sides, with posts at deck and stair foot
  for (const z of [-1.15, -2.45]) {
    for (const off of [0, -0.36, -0.72]) {
      rod(iron, [0.42, deckTop + 0.92 + off, z], [1.57, 0.18 + 0.92 + off, z], 0.024, 0.024, 5);
    }
    box(iron, 0.42, deckTop, z, 0.055, 0.96, 0.055);
    box(iron, 1.57, 0, z, 0.055, 1.06, 0.055);
    box(iron, 1.0, 0.25, z, 0.045, 0.78, 0.045);
  }
  // Deck plants, trailing vines and foreground lantern.
  potted(-3.38, -1.35, deckTop, 0.26, 0.34, 52, 0.25, greens);
  potted(-2.42, -2.38, deckTop, 0.18, 0.26, 26, 0.18, trailing);
  potted(-1.34, -2.38, deckTop, 0.17, 0.24, 24, 0.17, greens);
  potted(-0.28, -2.38, deckTop, 0.16, 0.23, 22, 0.16, trailing);
  potted(-2.95, -2.44, deckTop, 0.15, 0.22, 18, 0.15, greens);
  hangVine(-3.22, deckTop + 0.22, -2.58, 0.55, 4, trailing, 'z');
  hangVine(-1.05, deckTop + 0.18, -2.58, 0.48, 8, trailing, 'z');
  lantern(-3.28, deckTop + 0.42, -1.9, 0.9);
  rod(iron, [-3.66, deckTop + 0.28, -2.6], [-3.28, deckTop + 0.42, -1.9], 0.02, 0.02, 5);

  // ---- Tables and wooden chairs with gingham cloths ----
  const tables = [
    [-2.6, -4.55, redCloth, 'r'],
    [-2.65, -6.35, tealCloth, 't'],
    [-1.05, -7.3, redCloth, 'r'],
    [0.55, -7.1, tealCloth, 't'],
    [1.15, -5.25, redCloth, 'r'],
    [-1.35, -3.55, redCloth, 'r'],
  ];
  for (let ti = 0; ti < tables.length; ti++) {
    const [tx, tz, accent, mark] = tables[ti];
    table(tx, tz, accent, ti, mark === 'r' ? redCloth : tealCloth);
    const sides = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const [sx, sz] of sides) {
      if (ti === 5 && sx === 0 && sz === 1) continue; // no chair toward the deck edge
      chair(tx + sx * 0.59, tz + sz * 0.59, sx, sz);
    }
  }

  // ---- Central octagonal planter with olive tree, herbs and candles ----
  b.lathe('stone:#c9ae88', -0.65, -5.35, 0, [[0.68, 0], [0.68, 0.30], [0.58, 0.36]], 8);
  b.disc('#493522', -0.65, -5.35, 0.355, 0.52, 0.52, 0.025, 8);
  box('stone:#a88862', -0.65, 0.18, -5.35, 0.78, 0.06, 0.78);
  // twisted olive trunk and branches
  rod('wood:#6e4d31', [-0.65, 0.37, -5.35], [-0.57, 1.02, -5.3], 0.05, 0.038, 6);
  rod('wood:#5d4029', [-0.57, 1.0, -5.3], [-0.36, 1.5, -5.42], 0.035, 0.022, 5);
  rod('wood:#6e4d31', [-0.58, 0.92, -5.32], [-0.92, 1.45, -5.24], 0.032, 0.02, 5);
  rod('wood:#5d4029', [-0.57, 1.08, -5.3], [-0.68, 1.72, -5.5], 0.028, 0.016, 5);
  rod('wood:#6e4d31', [-0.44, 1.28, -5.35], [-0.18, 1.62, -5.2], 0.022, 0.014, 5);
  leafSpray(-0.36, 1.62, -5.4, 0.42, 0.24, 0.38, 42, olive, 2.1, 0.17);
  leafSpray(-0.9, 1.55, -5.22, 0.36, 0.22, 0.34, 32, olive, 4.3, 0.16);
  leafSpray(-0.68, 1.78, -5.5, 0.34, 0.20, 0.34, 30, olive, 6.4, 0.15);
  leafSpray(-0.18, 1.68, -5.2, 0.30, 0.18, 0.30, 24, olive, 8.2, 0.14);
  // little terracotta pots and candles arranged on the octagon
  const octPots = [[-0.96, -5.06, 0.12, 2], [-0.34, -5.08, 0.11, 4], [-0.78, -5.72, 0.13, 6], [-0.2, -5.66, 0.12, 8], [-1.04, -5.6, 0.11, 10]];
  for (const [px, pz, pr, seed] of octPots) {
    potted(px, pz, 0.37, pr, 0.18, 16, 0.13, greens);
    if (seed % 4 === 2) {
      b.disc('glow:#ffd286', px + 0.12, pz + 0.08, 0.38, 0.035, 0.035, 0.075, 6);
      b.ball('glow:#ffe2a2', px + 0.12, 0.49, pz + 0.08, 0.04, 0.055, 0.04, 4);
    }
  }

  // ---- String lights across the open courtyard, warm bulbs on dark cable ----
  const strands = [
    [[-3.7, 4.72, -6.5], [3.7, 4.62, -7.1], 0.42],
    [[-3.7, 4.82, -3.2], [3.7, 4.76, -4.5], 0.46],
    [[-3.7, 4.55, -8.0], [3.7, 4.45, -5.9], 0.48],
  ];
  for (let si = 0; si < strands.length; si++) {
    const [A, C, sag] = strands[si];
    let prev = null;
    for (let k = 0; k <= 12; k++) {
      const u = k / 12, x = A[0] + (C[0] - A[0]) * u;
      const z = A[2] + (C[2] - A[2]) * u;
      const y = A[1] + (C[1] - A[1]) * u - sag * sin(PI * u);
      const P = [x, y, z];
      if (prev) rod('#2a221c', prev, P, 0.011, 0.011, 4);
      if (k > 0 && k < 12 && k % 2 === 0) {
        b.ball('glow:#ffda94', x, y - 0.075, z, 0.048, 0.06, 0.048, 4);
        rod('#2a221c', [x, y, z], [x, y - 0.03, z], 0.012, 0.012, 4);
      }
      prev = P;
    }
  }

  // ---- Vines climbing the back wall, window sill and door flank ----
  for (let i = 0; i < 5; i++) {
    const [vx, vseed] = [[-3.58, 1], [-1.42, 2], [-1.35, 5], [0.72, 3], [-3.72, 4]][i];
    climbVine(vx, 0.6 + 0.2 * (i % 3), 3.5, -8.19, vseed, trailing);
  }
  // Window sill pots and trailing plants.
  const sillPots = [-3.08, -2.78, -2.48, -2.18, -1.88, -1.58];
  for (let i = 0; i < sillPots.length; i++) {
    const sx = sillPots[i];
    potted(sx, -8.08, 1.055, i % 2 ? 0.115 : 0.135, 0.20, 20, 0.145, i % 3 === 0 ? trailing : greens);
    hangVine(sx, 1.15, -8.02, 0.55 + 0.1 * (i % 3), i + 3, trailing, 'z');
  }
  // Tall potted climber right of the blue door and smaller plant left.
  potted(0.68, -7.72, 0, 0.23, 0.34, 38, 0.22, greens);
  climbVine(0.74, 0.55, 2.15, -8.06, 11, greens);
  potted(-1.42, -7.72, 0, 0.16, 0.24, 18, 0.15, trailing);
  potted(-3.28, -7.55, 0, 0.19, 0.28, 24, 0.17, greens);
}

// ---- Local builders -------------------------------------------------------

function leafSpray(x, y, z, rx, ry, rz, n, pal, seed, size) {
  const { sin, cos, sqrt } = Math;
  for (let i = 0; i < n; i++) {
    const t = i * 2.39996 + seed, v = ((i * 0.61803 + seed * 0.37) % 2) - 1;
    const rr = sqrt(Math.max(0.05, 1 - v * v));
    const px = x + rx * rr * cos(t), py = y + ry * v, pz = z + rz * rr * sin(t);
    const rvx = px - x, rvy = py - y, rvz = pz - z, rl = Math.hypot(rvx, rvy, rvz) || 1;
    let lx = rvx / rl * 0.55 - sin(t) * 0.85, ly = rvy / rl * 0.55, lz = rvz / rl * 0.55 + cos(t) * 0.85;
    const ll = Math.hypot(lx, ly, lz) || 1; lx /= ll; ly /= ll; lz /= ll;
    let wx = cos(t) * 0.25, wy = 0.65, wz = sin(t) * 0.25;
    const wl = Math.hypot(wx, wy, wz) || 1; wx /= wl; wy /= wl; wz /= wl;
    const h = size * (0.65 + 0.5 * ((i * 0.37 + seed) % 1)), w = h * 0.42;
    const c = pal[((i + Math.floor(seed * 7)) % pal.length + pal.length) % pal.length];
    const lift = (ax, ay, az) => [ax, ay < 0.025 ? 0.025 : ay, az];
    G.quad(c,
      lift(px - lx * h * 0.5, py - ly * h * 0.5, pz - lz * h * 0.5),
      lift(px + wx * w, py + wy * w, pz + wz * w),
      lift(px + lx * h * 0.5, py + ly * h * 0.5, pz + lz * h * 0.5),
      lift(px - wx * w, py - wy * w, pz - wz * w));
  }
}

function potted(x, z, y0, r, h, n, size, pal) {
  G.lathe('brick:#aa5733', x, z, y0, [[r * 0.72, 0], [r * 0.88, h * 0.55], [r, h]], 7);
  G.disc('#3b2a1b', x, z, y0 + h - 0.012, r * 0.86, r * 0.86, 0.014, 7);
  leafSpray(x, y0 + h + r * 0.72, z, r * 1.55, r * 1.35, r * 1.55, n, pal, x * 3.1 + z * 1.7, size);
}

// Hanging vine: 'x' lies in the YZ plane for the right wall, 'z' in XY for the back wall.
function hangVine(x, y, z, len, seed, pal, plane) {
  const { sin } = Math;
  const n = Math.ceil(len / 0.13);
  for (let i = 0; i < n; i++) {
    const u = i / n, yy = y - u * len;
    const c = pal[(i + seed) % pal.length];
    const off = 0.035 * sin(i * 1.4 + seed);
    if (plane === 'x') {
      const zz = z + 0.07 * sin(i * 1.1 + seed);
      const xx = x - 0.025 * (i % 2);
      G.quad(c, [xx, yy - 0.08, zz + off], [xx + 0.025, yy, zz + 0.085],
        [xx, yy + 0.08, zz - off], [xx - 0.025, yy, zz - 0.085]);
    } else {
      const xx = x + 0.07 * sin(i * 1.1 + seed);
      const zz = z - 0.025 * (i % 2);
      G.quad(c, [xx - 0.085, yy, zz + off], [xx, yy + 0.02, zz + 0.025],
        [xx + 0.085, yy, zz - off], [xx, yy - 0.02, zz - 0.025]);
    }
  }
}

function climbVine(x, y0, y1, z, seed, pal) {
  const { sin } = Math;
  const n = Math.ceil((y1 - y0) / 0.14);
  for (let i = 0; i < n; i++) {
    const yy = y0 + i * 0.14, xx = x + 0.08 * sin(i * 1.3 + seed);
    const c = pal[(i + seed) % pal.length];
    G.quad(c, [xx - 0.085, yy - 0.07, z], [xx + 0.02, yy, z + 0.035],
      [xx + 0.085, yy + 0.07, z], [xx - 0.02, yy, z - 0.015]);
    G.quad(c, [xx - 0.06, yy + 0.04, z + 0.01], [xx, yy + 0.105, z + 0.03],
      [xx + 0.075, yy - 0.45 * 0.14, z - 0.01], [xx, yy - 0.03, z]);
  }
}

function lantern(x, y, z, s) {
  const { cos, sin, PI } = Math;
  const gl = 'glow:#ffcf7a', ir = 'metal:#1b1b19';
  G.lathe(gl, x, z, y - 0.18 * s, [[0.06 * s, 0], [0.105 * s, 0.10 * s], [0.085 * s, 0.34 * s]], 6);
  G.disc(ir, x, z, y - 0.20 * s, 0.075 * s, 0.075 * s, 0.025 * s, 6);
  G.lathe(ir, x, z, y + 0.16 * s, [[0.13 * s, 0], [0.10 * s, 0.07 * s], [0.025 * s, 0.14 * s]], 6);
  for (let k = 0; k < 4; k++) {
    const a = k * PI / 2 + PI / 4;
    G.rod(ir, [x + 0.11 * s * cos(a), y - 0.17 * s, z + 0.11 * s * sin(a)],
      [x + 0.085 * s * cos(a), y + 0.17 * s, z + 0.085 * s * sin(a)], 0.012 * s, 0.012 * s, 4);
  }
}

function table(cx, cz, accent, seed, other) {
  const wd = 'wood:#5a3620', wdd = 'wood:#422817';
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    G.box(wdd, cx + sx * 0.30, 0, cz + sz * 0.30, 0.055, 0.70, 0.055);
  }
  // draped square cloth: top, four skirts and gingham stripes
  G.box(accent, cx, 0.70, cz, 0.86, 0.055, 0.86);
  for (const d of [-0.43, 0.43]) {
    G.box(accent, cx, 0.40, cz + d, 0.88, 0.34, 0.025);
    G.box(accent, cx + d, 0.40, cz, 0.025, 0.34, 0.88);
    for (const o of [-0.27, 0, 0.27]) {
      G.box('#eadcc6', cx + o, 0.401, cz + d + Math.sign(d) * 0.014, 0.08, 0.338, 0.006);
      G.box('#eadcc6', cx + d + Math.sign(d) * 0.014, 0.401, cz + o, 0.006, 0.338, 0.08);
    }
  }
  for (const o of [-0.27, 0, 0.27]) {
    G.box('#eadcc6', cx, 0.7551, cz + o, 0.84, 0.004, 0.08);
    G.box('#eadcc6', cx + o, 0.7556, cz, 0.08, 0.004, 0.84);
  }
  // small potted herb and glass candle on each table
  G.lathe('brick:#a55130', cx - 0.16, cz + 0.16, 0.755, [[0.065, 0], [0.085, 0.10]], 6);
  G.disc('#3b2a1b', cx - 0.16, cz + 0.16, 0.845, 0.072, 0.072, 0.012, 6);
  leafSpray(cx - 0.16, 0.94, cz + 0.16, 0.12, 0.10, 0.12, 11, GREENS, seed + 1.7, 0.12);
  G.disc('glow:#ffd58a', cx + 0.17, cz - 0.08, 0.755, 0.04, 0.04, 0.08, 6);
  G.ball('glow:#ffe3a6', cx + 0.17, 0.85, cz - 0.08, 0.035, 0.05, 0.035, 4);
}

// Axis-aligned wooden cafe chair; (ux,uz) points outward from the table.
function chair(x, z, ux, uz) {
  const { sin, cos } = Math;
  const wd = 'wood:#6d4024', wl = 'wood:#8a5731', wdd = 'wood:#4e2d1b';
  const px = -uz, pz = ux;
  const put = (key, vx, vz, y, w, h, d) => {
    const wx = ux !== 0 ? d : w, wz = ux !== 0 ? w : d;
    G.box(key, x + ux * vx + px * vz, y, z + uz * vx + pz * vz, wx, h, wz);
  };
  put(wd, 0, 0, 0.42, 0.42, 0.045, 0.39);
  for (const vx of [-0.16, 0.16]) for (const vz of [-0.16, 0.16]) {
    put(wdd, vx, vz, 0, 0.035, 0.42, 0.035);
  }
  put(wd, 0.18, 0.17, 0.40, 0.035, 0.50, 0.035);
  put(wd, 0.18, -0.17, 0.40, 0.035, 0.50, 0.035);
  put(wl, 0.18, 0, 0.86, 0.43, 0.075, 0.045);
  put(wl, 0.18, 0, 0.93, 0.34, 0.035, 0.038);
  for (const vz of [-0.08, 0, 0.08]) put(wd, 0.18, vz, 0.52, 0.028, 0.34, 0.024);
  put(wdd, 0, 0.16, 0.16, 0.024, 0.024, 0.32);
  put(wdd, 0, -0.16, 0.16, 0.024, 0.024, 0.32);
}
