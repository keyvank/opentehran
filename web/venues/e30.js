// France Confectionery (شیرینی فرانسه), Enghelab St corner of Abureyhan St, Tehran.
// Sources: CafeYab guide page https://www.cafeyab.com/guide/france-confectionary
// (verified against roster pin 35.70091,51.400354; page geo 35.700852,51.400206, address
// Enghelab, corner Abureyhan, No.1272, founded 1344 SH). Viewed photos:
// france-confectioary-3 (corner frontage: cream stone, dark metal calligraphy + crowned-face crest,
// ribbed roll-shutter housings, main 4-panel glass shopfront, corner pier with intercom/blue plates,
// side display window, sliding glass door and second window, AC units, upper balcony rail);
// france-confectioary-2 (dark slat fascia/gold lettering + fluted green pilasters alternate view,
// not conflated in this corner model); -5 & -6 (interior glass showcase full of trays of baklava,
// chocolate and powdered pastries, pink wavy-iced / dark chocolate / strawberry / yellow cakes on
// glass stands, white labels); -7..-10 (cake slice, coffee); -11 (street trees/terrace);
// 1--392 / 2--388 / 3--303 (branded striped paper cups, wooden compartment trays, cafe service).
export const venue = {
  name: 'France Confectionery',
  fa: 'شیرینی فرانسه',
  photos: ['https://www.cafeyab.com/guide/france-confectionary'],
  observed: 'Matched roster e30 (France Pastry Shop / شیرینی فرانسه, Enghelab) to CafeYab France Confectionary: same Persian/English names, Enghelab corner of Abureyhan No.1272 opposite Vesal, geo coordinates ~15 m from roster pin, and founding year 1344 SH matching the "از ۱۳۴۴" inscription. Photo 3 shows the corner branch: warm cream travertine ashlar facade, wide left glass shopfront with 4 grey-metal framed panels, central double doors and silver ribbed roll-shutter housing; dark metal Persian calligraphy "شیرینی فرانسه" with a smiling crowned-face crest between the words and "از ۱۳۴۴" beneath; corner stone pier with dark intercom handset on looped cord and small blue address plaques; perpendicular side facade with large display window, stone pier, sliding glass door, another display window, three roll-shutter housings, second crest sign, stacked wall AC condensers and an upper concrete slab with dark metal railing. Photo 2 shows a dark slatted fascia with gold lettering and fluted teal-green pilasters (alternate/renovated frontage kept separate). Photos 5/6 show the glass patisserie showcase with multi-tier shelves: trays of baklava, dark chocolate squares, powdered sugar pastries, cookies, pink wavy-iced cakes, glossy chocolate cakes with purple ribbon, strawberry-topped cream cakes, yellow and pink rosette cakes, white price cards. Newer photos show striped cream/brown/blue branded paper cups, wooden compartment trays with pastries and a baby\u2019s-breath vase.',
  estimated: 'Shop interior plan, exact dimensions (4.4 x 6.8 x 3.9 m), ceiling, floor finish, rear counter contents and upper-storey facade are inferred: only the frontage, showcase close-ups, products and street were photographed. Interior showcase placed as a freestanding glass counter behind the main window facing the doors; side-window raised display platform, rear service counter with stacked white cake boxes, branded cups, wooden trays and vase are plausible placements/compression. Roll-shutter ribs approximate the curved galvanised housings; calligraphy and crest are hand-built original relief geometry in dark metal. The dark-fascia photo-2 facade is not merged into this corner frontage.',
  width: 4.4, depth: 6.8, entry: -0.45,
  eye: [3.0, 4.9, 0.11], aim: [1.15, -1.05],
  solids: [
    [-2.12, -0.02, 0.10, 0.10], [-1.73, -0.06, 0.32, 0.08], [0.83, -0.06, 0.32, 0.08],
    [1.67, -0.05, 0.53, 0.10], [2.12, -3.4, 0.10, 3.4],
    [-2.12, -3.4, 0.10, 3.4], [0, -6.72, 2.2, 0.10],
    [-0.45, -2.55, 1.48, 0.42], [1.78, -1.2, 0.26, 0.70],
    [-0.35, -6.2, 1.25, 0.34]
  ]
};

export function draw(b, sign) {
  const stoneTones = ['stone:#d9c8a6', 'stone:#cfbd99', 'stone:#e0d0af', 'stone:#d4c29e', 'stone:#c9b690', 'stone:#dbcbaa'];
  const dark = 'metal:#23282d';

  // ---------- main (Enghelab) stone facade at z=0, x -2.2..+2.2 ----------
  b.box('stone:#a8967a', 0, 2.82, -0.12, 4.4, 1.43, 0.10);          // mortar backing behind header
  b.box('stone:#a8967a', -2.125, 0, -0.12, 0.15, 2.82, 0.10);       // left jamb backing
  b.box('stone:#a8967a', 1.675, 0, -0.12, 1.05, 2.82, 0.10);        // right pier backing
  const mainPanel = (x0, x1, y0, y1, i, j) => {
    const t = stoneTones[(i * 3 + j * 5 + 2) % stoneTones.length];
    b.box(t, (x0 + x1) / 2, y0 + 0.005, -0.035, x1 - x0 - 0.010, y1 - y0 - 0.010, 0.07);
  };
  // header ashlar grid
  const hy = [2.82, 3.28, 3.80, 4.25], hx = [-2.2, -1.1, 0.0, 1.1, 2.2];
  for (let j = 0; j < hy.length - 1; j++)
    for (let i = 0; i < 4; i++) mainPanel(hx[i], hx[i + 1], hy[j], hy[j + 1], i, j);
  // left jamb and right pier ashlar courses
  const py = [0, 0.56, 1.12, 1.68, 2.24, 2.82];
  for (let j = 0; j < py.length - 1; j++) {
    mainPanel(-2.2, -2.05, py[j], py[j + 1], 0, j);
    mainPanel(1.15, 1.68, py[j], py[j + 1], 1, j);
    mainPanel(1.68, 2.2, py[j], py[j + 1], 2, j);
  }

  // ---------- main 4-panel glass shopfront, bay x -2.05..+1.15, y 0..2.58 ----------
  const frame = 'metal:#8d9497', glass = 'glass:#93adb3';
  const zf = -0.055;
  b.box(frame, -2.015, 0.02, zf, 0.07, 2.56, 0.11);
  b.box(frame, 1.115, 0.02, zf, 0.07, 2.56, 0.11);
  b.box(frame, -0.45, 2.545, zf, 3.2, 0.07, 0.11);
  b.box(frame, -0.45, 0.0, zf, 3.2, 0.09, 0.11);
  b.box(frame, -0.45, 2.20, zf, 3.2, 0.06, 0.09);                   // transom rail
  [-1.41, -0.45, 0.51].forEach(x => b.box(frame, x, 0.09, zf, 0.055, 2.46, 0.10));
  // fixed sidelights + transoms
  b.box(glass, -1.715, 0.09, zf + 0.015, 0.53, 2.11, 0.015);
  b.box(glass, 0.825, 0.09, zf + 0.015, 0.52, 2.11, 0.015);
  b.box(glass, -1.715, 2.26, zf + 0.015, 0.53, 0.285, 0.015);
  b.box(glass, -0.95, 2.26, zf + 0.015, 0.86, 0.285, 0.015);
  b.box(glass, 0.03, 2.26, zf + 0.015, 0.86, 0.285, 0.015);
  b.box(glass, 0.825, 2.26, zf + 0.015, 0.52, 0.285, 0.015);
  // double doors: glass infill, bottom kick rails, handles, paper notice
  b.box(glass, -0.95, 0.20, zf + 0.015, 0.84, 1.92, 0.015);
  b.box(glass, 0.03, 0.20, zf + 0.015, 0.84, 1.92, 0.015);
  b.box(frame, -0.95, 0.09, zf, 0.86, 0.11, 0.10);
  b.box(frame, 0.03, 0.09, zf, 0.86, 0.11, 0.10);
  b.box(frame, -0.95, 2.12, zf, 0.86, 0.08, 0.10);
  b.box(frame, 0.03, 2.12, zf, 0.86, 0.08, 0.10);
  const steel = 'metal:#c3c9ca';
  for (const hx2 of [-0.545, -0.365]) {
    b.rod(steel, [hx2, 0.78, 0.035], [hx2, 1.24, 0.035], 0.014, 0.014, 7);
    b.rod(steel, [hx2, 0.86, 0.035], [hx2, 0.86, -0.015], 0.009, 0.009, 6);
    b.rod(steel, [hx2, 1.16, 0.035], [hx2, 1.16, -0.015], 0.009, 0.009, 6);
  }
  b.box('plaster:#f6f3e9', -0.16, 1.33, -0.025, 0.20, 0.28, 0.012);  // taped notice on door
  b.box('plaster:#dcd8cb', -0.16, 1.39, -0.017, 0.16, 0.015, 0.006);
  b.box('plaster:#dcd8cb', -0.16, 1.49, -0.017, 0.12, 0.012, 0.006);

  // ribbed roll-shutter housing over main bay (y 2.58..2.88)
  const slats = ['#cfd3d2', '#b9bebd', '#dfe1df', '#c4c9c8', '#d3d6d4'];
  for (let i = 0; i < 5; i++) {
    b.box('metal:' + slats[i], -0.45, 2.585 + i * 0.057, 0.05 - (i % 2 ? 0.095 : 0.08), 3.16, 0.058, i % 2 ? 0.19 : 0.16);
  }
  b.box('metal:#e5e7e5', -0.45, 2.535, -0.04, 3.2, 0.05, 0.13);
  for (const ex of [-2.08, 1.18]) b.box('metal:#474c4f', ex, 2.53, 0.04, 0.06, 0.36, 0.22);

  // ---------- main calligraphy + crest (dark metal relief) ----------
  sign(-1.28, 3.57, 0.035, 1.32, 0.56, 'فرانسه', '', 'transparent', '#262b2f', 0);
  sign(0.52, 3.57, 0.035, 1.18, 0.56, 'شیرینی', '', 'transparent', '#262b2f', 0);
  sign(-0.38, 3.15, 0.035, 0.46, 0.15, 'از ۱۳۴۴', '', 'transparent', '#262b2f', 0);
  const crest = (cx, cy, cz, yaw) => {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const P = (u, v, w = 0.055) => [cx + u * c + w * s, cy + v, cz - u * s + w * c];
    const seg = (u1, v1, u2, v2, w = 0.055, r = 0.016) => b.rod(dark, P(u1, v1, w), P(u2, v2, w), r, r, 6);
    let prev = null;
    for (let i = 0; i <= 16; i++) {
      const a = i * Math.PI * 2 / 16, pt = [Math.cos(a) * 0.20, Math.sin(a) * 0.184];
      if (prev) seg(prev[0], prev[1], pt[0], pt[1], 0.055, 0.017);
      prev = pt;
    }
    const crown = [[-0.17, 0.17], [-0.21, 0.35], [-0.08, 0.26], [0, 0.42], [0.08, 0.26], [0.21, 0.35], [0.17, 0.17]];
    for (let i = 0; i < crown.length - 1; i++) seg(crown[i][0], crown[i][1], crown[i + 1][0], crown[i + 1][1], 0.05, 0.018);
    seg(-0.17, 0.17, 0.17, 0.17, 0.05, 0.016);
    for (const sx of [-0.075, 0.075]) {
      const p = P(sx, 0.055, 0.08);
      b.ball(dark, p[0], p[1], p[2], 0.026, 0.026, 0.02, 7);
    }
    const nose = P(0, -0.01, 0.09);
    b.ball(dark, nose[0], nose[1], nose[2], 0.024, 0.022, 0.02, 7);
    const smile = [[-0.105, -0.06], [-0.06, -0.105], [0, -0.125], [0.06, -0.105], [0.105, -0.06]];
    for (let i = 0; i < smile.length - 1; i++) seg(smile[i][0], smile[i][1], smile[i + 1][0], smile[i + 1][1], 0.055, 0.014);
    seg(-0.04, -0.055, -0.13, -0.025); seg(0.04, -0.055, 0.13, -0.025);
    seg(-0.13, -0.025, -0.165, 0.012, 0.05, 0.013); seg(0.13, -0.025, 0.165, 0.012, 0.05, 0.013);
    for (const side of [-1, 1]) for (const a of [-0.38, -0.13, 0.13, 0.38]) {
      seg(side * Math.cos(a) * 0.235, Math.sin(a) * 0.235, side * Math.cos(a) * 0.31, Math.sin(a) * 0.31, 0.045, 0.013);
    }
  };
  crest(-0.38, 3.48, 0.025, 0);

  // intercom, coiled cord, conduit, blue address plates
  b.box('metal:#4a4d4c', 1.92, 1.47, 0.055, 0.19, 0.34, 0.075);
  b.box('metal:#333637', 1.89, 1.53, 0.098, 0.075, 0.23, 0.025);
  for (let i = 0; i < 4; i++) b.box('metal:#222425', 1.98, 1.69 + i * 0.026, 0.095, 0.055, 0.012, 0.012);
  let cprev = null;
  for (let i = 0; i <= 8; i++) {
    const t = i / 8, x = 1.86 + 0.11 * t, y = 1.45 - 0.30 * Math.sin(Math.PI * t) - 0.05 * Math.sin(2 * Math.PI * t);
    const p = [x, y, 0.075];
    if (cprev) b.rod('metal:#26282a', cprev, p, 0.011, 0.011, 6);
    cprev = p;
  }
  b.rod('metal:#6a6d6c', [1.99, 0.0, 0.04], [1.99, 1.47, 0.04], 0.012, 0.012, 6);
  b.rod('metal:#3a3c3d', [2.05, 4.18, 0.04], [1.78, 3.15, 0.04], 0.009, 0.009, 5);
  sign(1.52, 2.07, 0.04, 0.29, 0.18, '۱۲۷۲', '', '#1c5a94', '#f4f4ee', 0);
  b.box('metal:#2b6da6', 1.52, 1.30, 0.015, 0.26, 0.11, 0.02);
  b.box('plaster:#eef0e8', 1.52, 1.35, 0.028, 0.19, 0.018, 0.006);

  // ---------- perpendicular side facade at x=+2.2, z 0..-6.8 (faces +X) ----------
  b.box('stone:#9f8e73', 2.085, 2.82, -2.625, 0.09, 1.43, 5.25);     // side header backing
  b.box('stone:#9f8e73', 2.085, 0, -0.175, 0.09, 2.82, 0.35);         // corner pier backing
  b.box('stone:#9f8e73', 2.085, 0, -2.30, 0.09, 2.82, 0.50);          // middle stone pier backing
  b.box('stone:#9f8e73', 2.085, 0, -4.05, 0.09, 2.82, 0.20);          // narrow mullion backing
  b.box('stone:#9f8e73', 2.085, 0, -6.025, 0.09, 4.25, 1.55);         // far end pier backing
  b.box('stone:#9f8e73', 2.085, 0, -1.20, 0.09, 0.40, 1.70);          // bay1 plinth backing
  b.box('stone:#9f8e73', 2.085, 0, -4.70, 0.09, 0.40, 1.10);          // bay3 plinth backing
  const sidePanel = (z0, z1, y0, y1, i, j) => {
    const t = stoneTones[(i * 2 + j * 3 + 1) % stoneTones.length];
    b.box(t, 2.165, y0 + 0.005, (z0 + z1) / 2, 0.07, y1 - y0 - 0.010, Math.abs(z1 - z0) - 0.010);
  };
  const sz = [0, -1.05, -2.10, -3.15, -4.20, -5.25];
  for (let j = 0; j < hy.length - 1; j++)
    for (let i = 0; i < 5; i++) sidePanel(sz[i], sz[i + 1], hy[j], hy[j + 1], i, j);
  for (let j = 0; j < py.length - 1; j++) {
    sidePanel(0, -0.35, py[j], py[j + 1], 0, j);
    sidePanel(-2.05, -2.55, py[j], py[j + 1], 1, j);
    sidePanel(-3.95, -4.15, py[j], py[j + 1], 2, j);
  }
  [0, 0.56, 1.12, 1.68, 2.24, 2.82, 3.55, 4.25].slice(0, -1).forEach((y0, j, arrY) => {
    const y1 = [0.56, 1.12, 1.68, 2.24, 2.82, 3.55, 4.25][j];
    sidePanel(-5.25, -6.0, y0, y1, 0, j);
    sidePanel(-6.0, -6.8, y0, y1, 1, j);
  });
  sidePanel(-0.35, -0.92, 0, 0.40, 0, 0); sidePanel(-0.92, -1.49, 0, 0.40, 1, 0); sidePanel(-1.49, -2.05, 0, 0.40, 2, 0);
  sidePanel(-4.15, -4.70, 0, 0.40, 0, 0); sidePanel(-4.70, -5.25, 0, 0.40, 1, 0);
  b.box('stone:#b9a98b', 2.16, 0.0, -3.25, 0.08, 0.045, 1.40);        // side door threshold

  const sgf = 'metal:#8d9497', sgz = 2.14;
  const sideV = (z, y0, y1, w = 0.06) => b.box(sgf, 2.16, y0, z, 0.10, y1 - y0, w);
  const sideH = (z0, z1, y, h = 0.06) => b.box(sgf, 2.16, y - h / 2, (z0 + z1) / 2, 0.10, h, Math.abs(z1 - z0));
  // bay1 display window z -0.35..-2.05
  sideV(-0.38, 0.40, 2.55); sideV(-2.02, 0.40, 2.55); sideH(-0.35, -2.05, 2.52); sideH(-0.35, -2.05, 0.43);
  b.box(sgf, 2.16, 0.40, -1.20, 0.08, 2.12, 0.05);
  b.box(glass, sgz, 0.43, -0.80, 0.015, 2.06, 0.79);
  b.box(glass, sgz, 0.43, -1.61, 0.015, 2.06, 0.79);
  // bay2 sliding glass door z -2.55..-3.95
  sideV(-2.58, 0.04, 2.55); sideV(-3.92, 0.04, 2.55); sideH(-2.55, -3.95, 2.52); sideH(-2.55, -3.95, 0.09, 0.10);
  sideV(-3.25, 0.09, 2.49, 0.055);
  b.box(sgf, 2.16, 0.14, -2.91, 0.09, 0.07, 0.62); b.box(sgf, 2.16, 2.44, -2.91, 0.09, 0.07, 0.62);
  b.box(sgf, 2.16, 0.14, -3.59, 0.09, 0.07, 0.62); b.box(sgf, 2.16, 2.44, -3.59, 0.09, 0.07, 0.62);
  b.box(glass, sgz, 0.17, -2.91, 0.015, 2.29, 0.58);
  b.box(glass, sgz, 0.17, -3.59, 0.015, 2.29, 0.58);
  for (const hz of [-3.20, -3.30]) {
    b.rod(steel, [2.22, 0.78, hz], [2.22, 1.24, hz], 0.014, 0.014, 7);
    b.rod(steel, [2.22, 0.86, hz], [2.16, 0.86, hz], 0.009, 0.009, 6);
    b.rod(steel, [2.22, 1.16, hz], [2.16, 1.16, hz], 0.009, 0.009, 6);
  }
  // bay3 display window z -4.15..-5.25
  sideV(-4.18, 0.40, 2.55); sideV(-5.22, 0.40, 2.55); sideH(-4.15, -5.25, 2.52); sideH(-4.15, -5.25, 0.43);
  b.box(sgf, 2.16, 0.40, -4.70, 0.08, 2.12, 0.045);
  b.box(glass, sgz, 0.43, -4.44, 0.015, 2.06, 0.52);
  b.box(glass, sgz, 0.43, -4.96, 0.015, 2.06, 0.52);

  // side roll-shutter housings / slats
  const sideShutter = (z0, z1, yb) => {
    const len = Math.abs(z1 - z0), zc = (z0 + z1) / 2;
    for (let i = 0; i < 5; i++)
      b.box('metal:' + slats[i], 2.28 - (i % 2 ? 0.075 : 0.06), yb + i * 0.057, zc, i % 2 ? 0.15 : 0.12, 0.058, len - 0.04);
    b.box('metal:#e5e7e5', 2.25, yb - 0.045, zc, 0.12, 0.05, len);
    for (const ez of [z0 - 0.02, z1 + 0.02]) b.box('metal:#474c4f', 2.26, yb - 0.05, ez, 0.22, 0.36, 0.06);
  };
  sideShutter(-0.35, -2.05, 2.585);
  sideShutter(-2.55, -3.95, 2.585);
  sideShutter(-4.15, -5.25, 2.585);

  // side calligraphy + crest on header (x=+2.2)
  sign(2.22, 3.54, -0.55, 0.86, 0.48, 'فرانسه', '', 'transparent', '#262b2f', Math.PI / 2);
  sign(2.22, 3.54, -2.05, 0.92, 0.48, 'شیرینی', '', 'transparent', '#262b2f', Math.PI / 2);
  crest(2.19, 3.47, -1.30, Math.PI / 2);

  // AC condensers and pipe on far end side pier
  const ac = (y0, zc) => {
    b.box('metal:#d7d7d1', 2.32, y0, zc, 0.26, 0.52, 0.72);
    for (let i = 0; i < 5; i++) b.box('metal:#777b79', 2.455, y0 + 0.07 + i * 0.09, zc, 0.015, 0.028, 0.64);
    b.box('metal:#8a8e8c', 2.435, y0 + 0.38, zc, 0.025, 0.06, 0.58);
  };
  ac(2.35, -6.02); ac(3.02, -6.02);
  b.rod('metal:#d0d2cf', [2.32, 3.54, -5.60], [2.32, 4.16, -5.60], 0.028, 0.028, 6);
  b.rod('metal:#9a9c99', [2.26, 2.35, -5.58], [2.26, 0.0, -5.58], 0.016, 0.016, 6);

  // ---------- upper storey, overhangs and railings ----------
  b.box('concrete:#d7c7a4', 0, 4.20, -0.25, 4.4, 0.14, 0.64);        // main soffit slab
  b.box('tile:#d8c7a8', 0, 4.34, -0.47, 4.4, 2.5, 0.22);             // upper main wall
  b.box('stone:#c3b18f', 0, 4.34, -0.355, 4.4, 0.10, 0.03);
  b.box('plaster:#e7e1d3', -0.4, 5.28, -0.345, 1.55, 1.35, 0.06);
  b.box('glass:#7f9598', -0.4, 5.35, -0.31, 1.43, 1.20, 0.02);
  b.box('plaster:#e7e1d3', -0.4, 5.94, -0.335, 0.05, 1.20, 0.03);
  b.box('plaster:#e7e1d3', -0.4, 5.50, -0.335, 1.43, 0.05, 0.03);
  b.box('stone:#c9b998', -0.4, 5.20, -0.31, 1.66, 0.07, 0.10);
  // two soffit spotlights over main sign
  for (const sx of [-1.70, -0.55]) {
    b.rod('metal:#4b4f51', [sx, 4.20, -0.06], [sx, 4.08, -0.06], 0.012, 0.012, 6);
    b.box('metal:#9a9e9c', sx, 3.98, -0.06, 0.13, 0.11, 0.14);
    b.box('glow:#ffe7bd', sx, 3.975, -0.06, 0.085, 0.012, 0.10);
  }
  b.box('concrete:#cbbfa8', 2.35, 4.16, -3.35, 0.46, 0.19, 6.70);    // side balcony slab
  b.box('tile:#d9c8aa', 2.06, 4.35, -3.3, 0.16, 2.45, 6.6);          // upper side wall
  for (const y of [4.72, 5.15, 5.58, 6.01]) b.box('stone:#bfae8e', 2.145, y, -3.3, 0.02, 0.05, 6.6);
  const sideWindow = zc => {
    b.box('plaster:#e9e4d7', 2.155, 5.25, zc, 0.06, 1.45, 1.45);
    b.box('glass:#7e9396', 2.19, 5.32, zc, 0.02, 1.31, 1.31);
    b.box('plaster:#e9e4d7', 2.20, 5.91, zc, 0.03, 0.05, 1.31);
    b.box('plaster:#e9e4d7', 2.20, 5.36, zc, 0.03, 1.22, 0.05);
  };
  sideWindow(-1.75); sideWindow(-4.55);
  for (let i = 0; i <= 8; i++) {
    const z = -0.25 - i * 0.78;
    b.rod('metal:#3f464a', [2.54, 4.35, z], [2.54, 5.22, z], 0.020, 0.020, 6);
  }
  b.rod('metal:#3f464a', [2.54, 5.24, -0.20], [2.54, 5.24, -6.50], 0.026, 0.026, 6);
  b.rod('metal:#3f464a', [2.54, 4.82, -0.20], [2.54, 4.82, -6.50], 0.018, 0.018, 6);

  // ---------- interior shell ----------
  b.floor('tile:#d7cbb6', 0, -3.4, 4.4, 6.8, 0);
  b.floor('tile:#a99376', -0.45, -0.28, 3.2, 0.48, 0.004);
  b.box('plaster:#efe5cf', -2.12, 0, -3.4, 0.16, 3.95, 6.8);         // left wall
  b.box('wood:#6c4a31', -2.035, 0, -3.4, 0.025, 0.88, 6.72);         // left wainscot
  b.box('plaster:#efe5cf', 0, 0, -6.72, 4.3, 3.95, 0.16);            // rear wall
  b.box('wood:#6c4a31', 0, 0, -6.635, 4.05, 0.88, 0.025);
  b.box('plaster:#f2e9d9', 0, 3.92, -3.45, 4.10, 0.10, 6.45);        // ceiling
  b.box('plaster:#eadfc8', 0, 3.86, -0.22, 4.10, 0.06, 0.10);        // entry beam
  for (const x of [-1.35, 0, 1.35]) for (const z of [-1.25, -2.9, -4.55, -6.0]) {
    b.box('metal:#bcb6a6', x, 3.905, z, 0.46, 0.018, 0.46);
    b.box('glow:#ffe2b0', x, 3.895, z, 0.38, 0.014, 0.38);
  }

  // ---------- showcase helpers ----------
  const cake = (cx, cz, y, r, h, body, accent, style) => {
    b.disc('glass:#c9dadc', cx, cz, y, r + 0.04, r + 0.04, 0.014, 14);
    b.disc(body, cx, cz, y + 0.014, r, r, h, 14);
    const top = y + 0.014 + h;
    if (style === 'wavy') {
      for (let k = 1; k <= 3; k++) b.disc(accent, cx, cz, y + 0.014 + h * k / 4, r + 0.006, r + 0.006, 0.014, 14);
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI * 2 / 10, p = [cx + Math.cos(a) * r * 0.72, top + 0.012, cz + Math.sin(a) * r * 0.72];
        b.ball(accent, p[0], p[1], p[2], 0.024, 0.022, 0.024, 6);
      }
      b.ball('#c83238', cx, top + 0.045, cz, 0.032, 0.04, 0.032, 7);
      b.box('plaster:#577d3f', cx, top + 0.075, cz, 0.035, 0.01, 0.022);
    } else if (style === 'ribbon') {
      b.disc(accent, cx, cz, y + 0.014 + h * 0.62, r + 0.004, r + 0.004, 0.022, 14);
      for (const a of [0, Math.PI / 2, Math.PI / 4, -Math.PI / 4]) {
        b.rod(accent, [cx - Math.cos(a) * r, top + 0.006, cz - Math.sin(a) * r],
          [cx + Math.cos(a) * r, top + 0.006, cz + Math.sin(a) * r], 0.012, 0.012, 6);
      }
      b.ball(accent, cx, top + 0.022, cz, 0.045, 0.026, 0.045, 7);
    } else if (style === 'rosette') {
      for (let i = 0; i < 11; i++) {
        const a = i * Math.PI * 2 / 11, p = [cx + Math.cos(a) * r * 0.76, top + 0.015, cz + Math.sin(a) * r * 0.76];
        b.ball(accent, p[0], p[1], p[2], 0.028, 0.026, 0.028, 6);
      }
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI * 2 / 6 + 0.3, p = [cx + Math.cos(a) * r * 0.4, top + 0.02, cz + Math.sin(a) * r * 0.4];
        b.ball(accent, p[0], p[1], p[2], 0.026, 0.024, 0.026, 6);
      }
      b.ball(accent, cx, top + 0.04, cz, 0.035, 0.035, 0.035, 7);
    } else if (style === 'fruit') {
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI * 2 / 8, p = [cx + Math.cos(a) * r * 0.72, top + 0.018, cz + Math.sin(a) * r * 0.72];
        b.ball(accent, p[0], p[1], p[2], 0.03, 0.026, 0.03, 6);
      }
      [[-0.04, 0.0], [0.045, 0.02], [0, -0.05]].forEach(([ox, oz]) => {
        b.ball('#c83238', cx + ox, top + 0.05, cz + oz, 0.028, 0.036, 0.028, 7);
        b.box('plaster:#577d3f', cx + ox, top + 0.082, cz + oz, 0.028, 0.01, 0.02);
      });
    } else {
      b.disc(accent, cx, cz, top, r * 0.86, r * 0.86, 0.018, 14);
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI * 2 / 6, p = [cx + Math.cos(a) * r * 0.55, top + 0.03, cz + Math.sin(a) * r * 0.55];
        b.ball(accent, p[0], p[1], p[2], 0.018, 0.018, 0.018, 6);
      }
    }
  };
  const tray = (cx, y, cz, w, d, kind, nx, nz) => {
    b.box('plaster:#e8e0cf', cx, y, cz, w, 0.02, d);
    b.box('metal:#b9b4a6', cx, y + 0.02, cz, w - 0.035, 0.012, d - 0.035);
    const pw = (w - 0.09) / nx, pd = (d - 0.09) / nz;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const px = cx - w / 2 + 0.045 + pw * (i + 0.5), pz = cz - d / 2 + 0.045 + pd * (j + 0.5);
      if (kind === 'baklava') {
        b.box((i + j) % 2 ? '#c38a41' : '#b57632', px, y + 0.032, pz, pw * 0.80, 0.045, pd * 0.80);
        b.box('plaster:#d6c07d', px, y + 0.077, pz, pw * 0.48, 0.008, pd * 0.48);
      } else if (kind === 'choc') {
        b.box((i + j) % 2 ? '#2c1a14' : '#3b241b', px, y + 0.032, pz, pw * 0.82, 0.05, pd * 0.82);
        b.box('plaster:#d8d2c4', px, y + 0.082, pz, pw * 0.55, 0.007, 0.012);
      } else if (kind === 'powder') {
        b.box('#d3bf98', px, y + 0.032, pz, pw * 0.84, 0.065, pd * 0.84);
        b.box('plaster:#f4efe3', px, y + 0.097, pz, pw * 0.82, 0.012, pd * 0.82);
      } else {
        b.disc('plaster:#c8a05d', px, pz, y + 0.032, pw * 0.36, pd * 0.36, 0.045, 8);
        b.disc('plaster:#ddc38c', px, pz, y + 0.077, pw * 0.32, pd * 0.32, 0.006, 8);
      }
    }
    b.box('plaster:#fbf8ee', cx, y + 0.032, cz + d / 2 + 0.012, 0.14, 0.055, 0.01);
    b.box('metal:#8a8377', cx, y + 0.043, cz + d / 2 + 0.018, 0.10, 0.008, 0.004);
    b.box('metal:#8a8377', cx, y + 0.059, cz + d / 2 + 0.018, 0.085, 0.008, 0.004);
  };
  const cup = (cx, y, cz, s = 1) => {
    b.lathe('plaster:#f0e6d3', cx, cz, y, [[0.030 * s, 0], [0.044 * s, 0.10 * s]], 10);
    b.lathe('plaster:#8b5a3c', cx, cz, y + 0.028 * s, [[0.034 * s, 0], [0.040 * s, 0.020 * s]], 10);
    b.lathe('plaster:#3f6283', cx, cz, y + 0.062 * s, [[0.040 * s, 0], [0.043 * s, 0.014 * s]], 10);
    b.disc('plaster:#f4ede0', cx, cz, y + 0.10 * s, 0.045 * s, 0.045 * s, 0.006, 10);
    b.disc('#805333', cx, cz, y + 0.103 * s, 0.036 * s, 0.036 * s, 0.004, 10);
  };
  const woodTray = (cx, y, cz, w, d) => {
    b.box('wood:#a27649', cx, y, cz, w, 0.02, d);
    b.box('wood:#8a6038', cx, y + 0.02, cz - d / 2 + 0.015, w, 0.045, 0.03);
    b.box('wood:#8a6038', cx, y + 0.02, cz + d / 2 - 0.015, w, 0.045, 0.03);
    b.box('wood:#8a6038', cx - w / 2 + 0.015, y + 0.02, cz, 0.03, 0.045, d);
    b.box('wood:#8a6038', cx + w / 2 - 0.015, y + 0.02, cz, 0.03, 0.045, d);
  };

  // ---------- main freestanding glass showcase behind window ----------
  const scx = -0.45, scz = -2.55, scw = 2.9, scd = 0.78;
  b.box('wood:#4e3725', scx, 0.0, scz, scw, 0.10, scd - 0.04);      // kick
  b.box('plaster:#e9dec9', scx, 0.10, scz, scw, 0.46, scd - 0.06);  // cream base
  for (let i = 0; i < 4; i++)
    b.box('wood:#c7b28e', scx - 1.05 + i * 0.70, 0.16, scz + scd / 2 - 0.026, 0.61, 0.34, 0.018);
  b.box('stone:#f1ede4', scx, 0.56, scz, scw + 0.06, 0.05, scd + 0.06); // marble top
  // glass case frame
  const gfr = 'metal:#b5ad9a';
  for (const sx of [-scw / 2, scw / 2]) for (const sz of [-scd / 2, scd / 2])
    b.box(gfr, scx + sx, 0.61, scz + sz, 0.035, 0.92, 0.035);
  b.box(glass, scx, 0.61, scz + scd / 2, scw, 0.89, 0.015);
  b.box(glass, scx - scw / 2, 0.61, scz, 0.015, 0.89, scd);
  b.box(glass, scx + scw / 2, 0.61, scz, 0.015, 0.89, scd);
  b.box(glass, scx, 1.50, scz, scw, 0.015, scd);
  b.box(gfr, scx, 1.50, scz + scd / 2, scw, 0.025, 0.03);
  b.box(gfr, scx - scw / 2, 1.50, scz, 0.03, 0.025, scd);
  b.box(gfr, scx + scw / 2, 1.50, scz, 0.03, 0.025, scd);
  b.box(glass, scx, 0.90, scz, scw - 0.06, 0.014, scd - 0.06);
  b.box(glass, scx, 1.17, scz, scw - 0.06, 0.014, scd - 0.06);
  b.box('glow:#ffe4b5', scx, 1.475, scz + scd / 2 - 0.04, scw - 0.10, 0.012, 0.025);
  // bottom deck trays (photo 5)
  tray(scx - 1.08, 0.61, scz, 0.66, 0.60, 'baklava', 5, 4);
  tray(scx - 0.36, 0.61, scz, 0.66, 0.60, 'choc', 4, 3);
  tray(scx + 0.36, 0.61, scz, 0.66, 0.60, 'powder', 4, 3);
  tray(scx + 1.08, 0.61, scz, 0.66, 0.60, 'cookie', 5, 4);
  // middle shelf cakes (photo 6)
  cake(scx - 1.10, scz, 0.914, 0.16, 0.135, '#e7a5b5', '#f3c1cb', 'wavy');
  cake(scx - 0.63, scz, 0.914, 0.15, 0.14, '#2a1b17', '#7b4d8e', 'ribbon');
  cake(scx - 0.15, scz, 0.914, 0.16, 0.14, '#f1e2d7', '#f7d6da', 'fruit');
  cake(scx + 0.33, scz, 0.914, 0.13, 0.125, '#e7ca5c', '#f4e3a1', 'plain');
  cake(scx + 0.78, scz, 0.914, 0.14, 0.135, '#f0c7cf', '#f8e3e6', 'rosette');
  cake(scx + 1.17, scz, 0.914, 0.11, 0.12, '#3b241d', '#c9a56b', 'plain');
  // top shelf cakes on stands
  cake(scx - 0.90, scz, 1.184, 0.145, 0.135, '#f2dfe2', '#f6edf0', 'fruit');
  cake(scx - 0.38, scz, 1.184, 0.14, 0.145, '#2c1b18', '#b987b6', 'ribbon');
  cake(scx + 0.14, scz, 1.184, 0.125, 0.13, '#e8c95e', '#e8c95e', 'wavy');
  tray(scx + 0.72, 1.184, scz, 0.66, 0.52, 'choc', 4, 3);

  // ---------- side-window display platform (behind bay1 glass) ----------
  b.box('plaster:#eee5d2', 1.80, 0.0, -1.20, 0.42, 0.92, 1.34);
  b.box('stone:#f1ede4', 1.80, 0.92, -1.20, 0.46, 0.04, 1.40);
  cake(1.80, -0.80, 0.96, 0.155, 0.14, '#e8a8b6', '#f7d6da', 'wavy');
  cake(1.80, -1.55, 0.96, 0.145, 0.14, '#2b1b18', '#c7b28e', 'plain');
  tray(1.79, 0.96, -1.18, 0.31, 0.38, 'baklava', 3, 3);

  // ---------- rear service counter: boxes, cups, wooden trays, vase ----------
  b.box('wood:#6c4b33', -0.35, 0.0, -6.18, 2.45, 0.90, 0.66);
  b.box('stone:#ece6da', -0.35, 0.90, -6.18, 2.51, 0.055, 0.72);
  b.box('wood:#8a6038', -0.35, 0.10, -5.845, 2.25, 0.62, 0.02);
  for (let i = 0; i < 3; i++) {
    b.box('plaster:#f6f1e6', -1.38, 0.955 + i * 0.115, -6.18, 0.34, 0.10, 0.34);
    b.box('fabric:#b7433a', -1.38, 0.955 + i * 0.115 + 0.01, -6.18, 0.345, 0.018, 0.345);
  }
  for (let i = 0; i < 2; i++) {
    b.box('plaster:#f4efe4', -0.94, 0.955 + i * 0.11, -6.12, 0.30, 0.095, 0.28);
    b.box('fabric:#3f6487', -0.94, 0.965 + i * 0.11, -6.12, 0.305, 0.016, 0.285);
  }
  woodTray(-0.14, 0.955, -6.10, 0.50, 0.46);
  cup(-0.26, 0.975, -6.10, 0.95);
  cup(0.02, 0.975, -6.16, 0.95);
  b.box('plaster:#f5e9cf', -0.17, 0.98, -6.02, 0.19, 0.025, 0.10);
  b.box('wood:#8f6039', -0.10, 1.005, -6.03, 0.11, 0.012, 0.07);
  woodTray(0.42, 0.955, -6.10, 0.42, 0.44);
  b.box('plaster:#f4f0e6', 0.42, 0.976, -6.10, 0.30, 0.045, 0.24);
  b.box('#3b241b', 0.42, 1.021, -6.10, 0.14, 0.035, 0.11);
  cup(0.72, 0.955, -6.06, 0.9);
  // baby's-breath vase (orig-2--388) and metal jug
  b.lathe('plaster:#f2eee4', 0.92, -6.22, 0.955, [[0.055, 0], [0.068, 0.07], [0.045, 0.16], [0.035, 0.19]], 12);
  [[-0.06, 0.48, 0.02], [0.03, 0.55, -0.02], [0.01, 0.42, 0.05], [0.07, 0.47, 0.01]].forEach(([ox, h, oz], i) => {
    const base = [0.92, 1.13, -6.22], tip = [0.92 + ox, 1.13 + h, -6.22 + oz];
    b.rod('plaster:#6c8a5c', base, tip, 0.006, 0.003, 5);
    for (let k = 1; k <= 5; k++) {
      const t = k / 5.5, px = base[0] + (tip[0] - base[0]) * t + (k % 2 ? 0.025 : -0.025),
        py = base[1] + (tip[1] - base[1]) * t, pz = base[2] + (tip[2] - base[2]) * t + (k % 2 ? 0.015 : -0.015);
      if (i < 3 || k % 2) b.ball('plaster:#f8f6ee', px, py, pz, 0.019, 0.018, 0.019, 5);
    }
  });
  b.lathe('metal:#b7b9b5', 0.58, -5.98, 0.955, [[0.05, 0], [0.06, 0.13], [0.045, 0.16], [0.055, 0.20]], 10);
}
