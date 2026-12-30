// Sepideh Cinema (سینما سپیده), Enghelab Ave, Tehran — roster e25.
// Viewed Balad listing 1HANY99Rs8gj6o: photo 64786.jpg (entrance & dark granite frontage),
// WhatsApp 2021-02-23 photo (auditorium, screen, curtains, numbered seats) and an older
// 2015 facade photograph showing the sloped white diagonal-panel upper wall, terracotta
// سپیده lettering, crimson/teal/blue diagonal ribbons and adjacent grey/beige buildings.
export const venue = {
  name: 'Sepideh Cinema',
  fa: 'سینما سپیده',
  photos: [
    'https://balad.ir/p/سینما-سپیده-tehran-nei-daneshgah-tehran_cinema-1HANY99Rs8gj6o/gallery', // poi_photo-37148 (64786.jpg entrance) and poi_photo-809887 (auditorium)
    'https://commons.wikimedia.org/wiki/File:Cinema_sepideh.jpg', // 2015 upper-facade photograph inspected locally as partial.jpg / Cinema_sepideh_dec.jpg
  ],
  observed:
    'Exact Cinema Sepideh branch on Enghelab St beside the classical stone building and low grey-green neighbour. Street frontage: white illuminated fascia with black Persian "سینما سپیده", dot emblem and outlined "Sepideh Cinema"; recessed glazed entrance at left with red-brown frames, movie poster cases and small canopy downlights; right side clad in dark polished grey granite over a salmon stone plinth, with orange-red fire standpipe pipes, two spoked valve wheels and a cream barred side gate. Above: asymmetric white diagonal-plank cladding whose roof slopes up to the right, terracotta raised Persian "سپیده", crimson/teal parallel diagonal bands, wide sky-blue diagonal band with thin companion stripe, vertical crimson accent, roof edge clips and mast. Interior: red-curtained screen with pale projected image, timber-fronted stage, cream plaster side walls with pilasters, warm copper/wood acoustic side panels, wall sconces, black wall speakers, rows of dark numbered cinema seats on stepped tiers with tan edging, dark ceiling.',
  estimated:
    'The 2015 facade image is truncated below the upper cladding, so the lower frontage is taken from the 2021 Balad entrance photo; the top poster board is shown as an abstract colour panel (original lettering not copied). Interior foyer and depth are inferred; auditorium is oriented with the screen at the rear of the box and the stepped seating compressed to eight rows; lobby is kept plain. Poster artwork, screen image and seat numbers are simplified original geometric approximations; people and street traffic omitted.',
  width: 11.6, depth: 13.4, entry: -3.2, eye: [0.35, 8.2, 0.16], aim: [0.1, -0.3],
  solids: [
    [-4.25, -6.7, .12, 6.7], [4.25, -6.7, .12, 6.7], [0, -13.36, 4.3, .08],
    [2.25, -0.18, 2.1, .22], [-1.05, -0.34, 1.25, .12],
    [-5.05, -0.55, .75, .55], [5.05, -0.55, .75, .55],
    [-3.8, -3.02, .43, .10], [3.8, -3.02, .43, .10], [2.55, -1.38, .95, .26],
    [0, -7.55, 3.15, 3.45], [0, -12.52, 3.9, .68],
  ],
};

export function draw(b, sign) {
  const box = (...a) => b.box(...a);
  const rod = (k, A, C, r, r2 = r, n = 5) => b.rod(k, A, C, r, r2, n);
  const q = (k, A, B, C, D) => b.quad(k, A, B, C, D);
  const panel = (k, x, y, z, w, h) => b.quad(k, [x-w/2,y,z], [x+w/2,y,z], [x+w/2,y+h,z], [x-w/2,y+h,z]);
  // Palette sampled from the verified photographs.
  const cream = 'plaster:#e3dfd2', cladding = 'plaster:#dfdcd0', joint = '#b3aea2',
    red = '#b63e4c', redD = '#9c3142', teal = '#3ec5b4', tealD = '#2aa99b',
    blue = '#24a3d5', blueD = '#1686b4', inkRed = '#bf5144',
    stone = 'stone:#3c4041', stoneL = '#484d4e', stoneD = '#303435',
    salmon = 'stone:#a67569', sl = 'wood:#8d3c37', frame = 'metal:#3a2b29',
    glass = 'glass:#89a4ac', creamW = 'plaster:#dfd0b4', copper = 'wood:#9d6334',
    dark = 'wood:#2e2320', seatK = 'wood:#2b2320', arm = 'metal:#17181b',
    curtain = 'fabric:#8d1d25', curtainD = 'fabric:#6e131a', curtainL = 'fabric:#a12a31',
    screenGlow = 'glow:#f9e9e3', warmGlow = 'glow:#ffe1a1';

  // Main floor slab, sidewalk threshold step and side wings' pads.
  box('stone:#8c8880', 0, -.14, -6.7, 8.6, .14, 13.4);
  box('stone:#9c8a7d', -5.05, -.14, -.65, 1.5, .14, 1.3);
  box('stone:#9c8a7d', 5.05, -.14, -.65, 1.5, .14, 1.3);
  b.floor('tile:#c9b8a1', 0, -1.5, 8.44, 3.0, .004);
  b.floor('tile:#c9b8a1', 0, -8.15, 8.44, 10.3, .004);
  // Foyer runner carpet.
  b.floor('fabric:#7c2426', -3.2, -1.5, 1.7, 2.85, .008);
  b.floor('fabric:#7c2426', 0, -1.55, 1.9, 2.85, .008);

  // ---------------- Street frontage: right dark granite wall & plinth ----------------
  box('stone:#9e6f65', 2.225, 0, -.36, 4.15, .34, .36);
  for (let i = 0; i < 7; i++) box('#8a5e56', .95 + i * .58, .005, -.02, .012, .33, .012);
  box(stone, 2.225, .34, -.34, 4.15, 2.72, .34);
  for (const x of [.86, 1.7, 2.52, 3.34]) box(stoneD, x, .34, .004, .018, 2.72, .012);
  for (const y of [1.22, 2.08]) box(stoneD, 2.225, y, .004, 4.14, .016, .012);
  // Pale breccia veins and slabs in the polished granite.
  for (const [x, y, w, h, k] of [
    [.65, 2.35, .55, .05, '#666b6b'], [1.32, 1.72, .7, .035, '#5c6262'],
    [2.9, 2.62, .48, .04, '#676c6b'], [3.55, .72, .62, .045, '#606565'],
    [1.9, .62, .38, .03, '#595f5f'], [3.82, 2.22, .26, .035, '#6b7070'],
    [.55, 1.05, .31, .028, '#555b5b'], [2.62, 1.42, .26, .03, '#616767'],
  ]) panel(k, x, y, .006, w, h);
  // Recessed side gate with cream bars and red notice panel.
  box('metal:#24201e', 3.68, .34, -.22, .9, 1.92, .12);
  box('metal:#8d2f2c', 3.82, 1.08, -.13, .34, .88, .04);
  for (let i = 0; i < 5; i++) box('metal:#c9c0aa', 3.86, 1.14 + i * .16, -.1, .22, .018, .015);
  for (let i = 0; i <= 7; i++) rod('metal:#d3cab6', [3.25 + i * .12, .36, -.07], [3.25 + i * .12, 2.23, -.07], .018, .018, 5);
  for (const y of [.72, 1.42, 2.18]) rod('metal:#d3cab6', [3.23, y, -.07], [4.12, y, -.07], .022, .022, 5);
  // Fire standpipe: orange pipes, couplings and spoked valve wheels.
  const pipe = 'metal:#c15536', pipeD = 'metal:#9d3f27';
  rod(pipe, [2.52, .34, .09], [2.52, 2.28, .09], .055, .055, 8);
  rod(pipe, [2.52, 2.28, .09], [2.97, 2.28, .09], .05, .05, 8);
  rod(pipe, [2.52, 1.76, .09], [4.12, 1.76, .09], .043, .043, 8);
  rod(pipe, [2.52, 1.24, .09], [4.12, 1.24, .09], .04, .04, 8);
  for (const [x, y] of [[2.52, 1.76], [2.52, 1.24], [3.15, 1.76], [3.5, 1.24], [2.52, 1.02]]) {
    b.disc(pipeD, x, .09, y - .035, .075, .075, .07, 10);
  }
  for (const [x, y, z] of [[2.86, 1.79, .13], [3.16, 1.27, .13]]) {
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 8, p = t => [x + .16 * Math.cos(t), y + .16 * Math.sin(t), z];
      q(pipe, p(a), p(a + Math.PI / 8), p(a + Math.PI / 8 + .55), p(a + .55));
      rod(pipeD, [x, y, z], [x + .16 * Math.cos(a * 2), y + .16 * Math.sin(a * 2), z], .014, .014, 5);
    }
    b.disc('metal:#d06a48', x, z, y - .035, .045, .045, .07, 10);
  }
  // ---------------- Left recessed glazed entrance and poster cases ----------------
  const gz = -.38;
  box(glass, -2.075, .02, gz, 4.35, 2.98, .028);
  for (const x of [-4.22, -2.36, -1.08, .14]) box(sl, x, 0, -.28, .075, 3.05, .18);
  box(sl, -2.04, 0, -.28, 4.4, .1, .18);
  box(sl, -2.04, 2.46, -.26, 4.4, .08, .16);
  box(sl, -2.04, 2.98, -.25, 4.4, .07, .2);
  for (const s of [-1, 1]) {
    box(frame, -3.25 + s * .7, .1, -.4, .06, 2.34, .08);
    box(sl, -3.25 + s * .43, .1, -.42, .025, 2.3, .04);
    rod('metal:#c9c4bb', [-3.25 + s * .12, .86, -.34], [-3.25 + s * .12, 1.46, -.34], .018, .018, 6);
  }
  box(frame, -3.25, .1, -.4, 1.46, .08, .09);
  box(frame, -3.25, 2.43, -.4, 1.46, .07, .09);
  box('#2a2321', -3.25, .008, -.72, 1.3, .012, .56); // doormat
  // Two red-framed poster lightboxes on the glass (abstract film-poster graphics, no copied text).
  for (const [cx, cy, cw, ch, kind] of [[-1.72, 1.48, .95, 2.05, 0], [-.47, 1.48, .95, 2.05, 1]]) {
    box(sl, cx, cy - ch / 2, -.3, cw + .11, ch + .11, .12);
    box(kind ? '#c6bea0' : '#d9b77d', cx, cy - ch / 2 + .055, -.232, cw, ch, .022);
    if (!kind) {
      panel('#b53f34', cx, cy + .26, -.218, cw, .48);
      panel('#e3d4b5', cx, cy - .12, -.218, cw, .26);
      for (let i = 0; i < 4; i++) panel('#4a3b36', cx - .28 + i * .19, cy - .5, -.217, .13, .41);
      panel('#b8322e', cx, cy - .78, -.216, cw * .68, .12);
      panel('#6e5c51', cx, cy - .45, -.216, cw * .55, .035);
    } else {
      b.ball('#b58a3d', cx, cy + .12, -.205, .23, .28, .028, 12);
      b.ball('#e8d59e', cx, cy + .12, -.182, .16, .20, .022, 12);
      for (let i = 0; i < 5; i++) panel(['#54634d', '#7a684c', '#a98455', '#5b5f54', '#8d6c4e'][i], cx - .31 + i * .155, cy - .76, -.217, .14, .36);
      panel('#44443d', cx, cy + .42, -.216, cw * .6, .035);
      panel('#7e3b35', cx, cy - .35, -.216, cw * .5, .04);
    }
  }
  // Canopy soffit and recessed spotlights over the glazing.
  box('metal:#272322', -2.05, 3.0, -.08, 4.4, .12, .62);
  for (const x of [-3.85, -3.0, -2.15, -1.3, -.45, .0]) {
    b.disc('metal:#c8c4b8', x, .16, 2.985, .07, .07, .015, 10);
    b.disc('glow:#fff1c7', x, .16, 2.972, .048, .048, .012, 10);
  }

  // ---------------- Illuminated main sign band & upper facade ----------------
  box('metal:#292525', 0, 3.04, .02, 8.62, .1, .46);
  box('#f2f1ec', 0, 3.14, .12, 8.58, .84, .26);
  box('metal:#2b2827', 0, 4.0, .06, 8.62, .09, .36);
  for (let i = 0; i < 5; i++) box('metal:#aaa9a2', -3.9 + i * 1.95, 3.06, .46, .028, .025, .08);
  sign(0, 3.57, .275, 7.85, .78, 'سینما سپیده', 'Sepideh Cinema', '#f2f1ec', '#242628', 0);
  // Four-dot cluster under the Persian lettering.
  for (const [x, y] of [[-2.15, 3.25], [-1.93, 3.25], [-1.72, 3.25], [-2.04, 3.09], [-1.82, 3.09]]) {
    b.ball('#2a2b2c', x, y, .282, .035, .035, .012, 10);
  }
  // Spotlight fixture sitting above fascia, as seen at the left edge of the entrance photo.
  box('metal:#3a3a38', -2.78, 4.09, .34, .46, .16, .26);
  for (const x of [-2.93, -2.63]) {
    b.ball('metal:#70706a', x, 4.17, .477, .065, .065, .02, 10);
    b.ball('glow:#f6e7c1', x, 4.17, .493, .04, .04, .014, 10);
  }
  // Upper cladding silhouette: rises from left (8.65 m) to right (10.58 m).
  const topY = x => 8.65 + .225 * (x + 4.3);
  q(cladding, [-4.3, 4.05, 0], [4.3, 4.05, 0], [4.3, 10.585, 0], [-4.3, 8.65, 0]);
  // Solid upper building mass behind the cladding (box top 8.5 plus sloped attic wedge).
  box(cladding, 0, 4.05, -6.75, 8.6, 4.45, 13.3);
  q(cladding, [-4.3, 8.65, -.01], [4.3, 10.585, -.01], [4.3, 10.585, -13.4], [-4.3, 8.65, -13.4]);
  q('plaster:#c9c4b6', [4.3, 8.5, 0], [4.3, 8.5, -13.4], [4.3, 10.585, -13.4], [4.3, 10.585, 0]);
  q('plaster:#bfbaa9', [-4.3, 8.5, -13.4], [-4.3, 8.5, 0], [-4.3, 8.65, 0], [-4.3, 8.65, -13.4]);
  q('plaster:#c9c4b6', [-4.3, 8.65, -13.4], [4.3, 10.585, -13.4], [4.3, 8.5, -13.4], [-4.3, 8.5, -13.4]);
  // Dip-galvanised diagonal plank joints clipped to the facade polygon.
  const slope = .48, ymin = 4.08;
  function diag(k, m, c, h, xa = -4.28, xb = 4.28, z = .008) {
    const lo = Math.max(xa, (ymin - c) / m);
    const hi = Math.min(xb, (9.6175 - c - h) / (m - .225));
    if (hi <= lo + .02) return;
    q(k, [lo, m * lo + c, z], [hi, m * hi + c, z], [hi, m * hi + c + h, z], [lo, m * lo + c + h, z]);
  }
  for (let c = 6.05; c < 8.72; c += .30) diag(joint, slope, c, .018);
  // Coloured diagonal ribbons: twin sky-blue band + thin companion stripe.
  diag(blue, .55, 7.25, .42, -4.28, 4.28, .014);
  diag(blueD, .55, 7.03, .12, -4.28, 4.28, .014);
  // Crimson and teal parallel group at left.
  for (const c of [6.262, 6.552, 6.842]) diag(red, slope, c, .22, -2.68, -1.14, .015);
  diag(teal, slope, 6.10, .28, -3.42, -1.14, .015);
  diag(tealD, slope, 5.72, .28, -3.42, -1.14, .015);
  // Vertical crimson accent on the right.
  q(redD, [2.14, 4.08, .016], [2.31, 4.08, .016], [2.31, 7.72, .016], [2.14, 7.72, .016]);
  panel('#a33140', 2.255, 4.12, .02, .045, 3.58);
  // Raised terracotta Persian lettering on the upper wall.
  sign(-1.56, 6.96, .07, 2.75, .74, 'سپیده', '', 'transparent', inkRed, 0);
  // Cladding clips / dark fixing hooks.
  for (let i = 0; i < 8; i++) {
    const x = -3.85 + i * 1.1, y = topY(x) - .18;
    box('metal:#57524a', x, y, .012, .035, .07, .03);
  }
  for (const [x, y] of [[-3.2, 6.9], [-.55, 8.05], [.75, 7.35], [1.55, 8.62], [2.95, 6.8], [3.45, 8.1], [-2.15, 5.0], [1.05, 5.55], [3.75, 5.3]]) {
    box('metal:#5b564d', x, y, .012, .03, .06, .028);
  }
  // Roof edge trim, lightning mast and small roofline tabs.
  rod('metal:#4c4842', [-4.3, 8.67, .0], [4.3, 10.605, .0], .045, .045, 6);
  rod('metal:#5a5650', [-3.82, 8.75, -.2], [-3.82, 11.35, -.2], .022, .012, 5);
  for (const x of [-3.4, -2.2, -1.0, .2, 1.4, 2.6, 3.7]) {
    rod('metal:#47433e', [x, topY(x) + .02, -.15], [x, topY(x) + .23, -.15], .015, .012, 5);
  }
  // Current film poster board on left upper cladding (abstract colour blocking).
  box('metal:#6a6258', -3.25, 5.25, .03, 1.3, 1.72, .08);
  const pb = panel;
  pb('#d9c7a4', -3.25, 4.42, .075, 1.18, 1.64);
  pb('#8e4a43', -3.25, 5.28, .078, 1.18, .62);
  pb('#d5a46b', -3.25, 4.98, .079, 1.18, .22);
  for (let i = 0; i < 4; i++) {
    const x = -3.75 + i * .33;
    b.ball('#4a3f44', x, 5.45 + (i % 2) * .07, .09, .13, .16, .03, 7);
    b.box('#7c3a34', x, 4.45, .083, .26, .42, .02);
  }
  pb('#f0e5cc', -3.25, 4.8, .081, .95, .16);
  pb('#b33a32', -3.25, 4.98, .082, .7, .05);

  // ---------------- Neighbouring buildings in the 2015 streetscape crop ----------------
  box('plaster:#a8afa5', -5.05, 0, -.62, 1.5, 6.15, 1.2);
  box('plaster:#8d968d', -5.05, 5.82, -.52, 1.58, .16, 1.34);
  box('plaster:#98a198', -5.05, 5.45, -.55, 1.54, .13, 1.28);
  for (const y of [2.05, 4.15]) {
    box('metal:#373c3a', -5.05, y, -.03, .78, 1.0, .08);
    box('glass:#2c3c45', -5.05, y + .07, .018, .64, .82, .025);
    box('wood:#8d7a5d', -5.05, y - .03, .03, .82, .06, .07);
  }
  box('stone:#a9a294', 5.05, 0, -.62, 1.5, 9.45, 1.2);
  box('stone:#c4bba4', 5.05, 8.5, -.48, 1.58, .34, 1.4);
  box('stone:#b2a88f', 5.05, 8.84, -.47, 1.66, .16, 1.48);
  for (const x of [4.42, 5.68]) {
    box('stone:#c9bfa6', x, .7, .0, .17, 7.75, .16);
    box('stone:#d0c6ae', x, 8.28, .02, .23, .2, .22);
  }
  box('stone:#d1c7ae', 5.05, 7.35, -.02, 1.1, .14, .12);
  box('metal:#77776f', 5.05, 5.95, -.03, .94, 1.28, .08);
  box('glass:#334852', 5.05, 6.02, .015, .8, 1.14, .025);
  box('wood:#5e5c55', 5.05, 6.58, .03, .82, .045, .05);
  box('stone:#b4aa91', 5.05, 2.4, -.04, 1.1, .16, .1);

  // ---------------- Foyer & auditorium shell ----------------
  for (const s of [-1, 1]) {
    box(cream, s * 4.2, 0, -1.5, .14, 3.08, 3.0);
    box(cream, s * 4.2, 0, -8.15, .14, 5.6, 10.3);
  }
  box(creamW, 0, 0, -13.28, 8.5, 5.6, .14);
  box('plaster:#c8bba3', 0, 3.08, -1.5, 8.4, .12, 3.0);
  box('plaster:#221e1c', 0, 5.6, -8.15, 8.5, .18, 10.3);
  // Foyer ceiling downlights and plain unphotographed lobby counter hint.
  for (const [x, z] of [[-3.2, -.8], [-1.4, -.8], [.4, -.8], [-3.2, -2.1], [-1.4, -2.1], [.4, -2.1]]) {
    b.disc('metal:#8b8375', x, z, 3.045, .11, .11, .02, 10);
    b.disc('glow:#fff2cc', x, z, 3.025, .075, .075, .012, 10);
  }
  box('wood:#6f4a31', 2.55, .0, -1.38, 1.85, 1.0, .48); // low ticket plinth/bulkhead
  box('stone:#4f4943', 2.55, .0, -1.12, 1.9, 1.06, .08);
  box('plaster:#d0c2a7', 0, 2.45, -3.02, 8.4, .63, .18);
  for (const s of [-1, 1]) box(cream, s * 3.8, 0, -3.02, .86, 2.45, .18);
  box('metal:#2b2725', 0, 2.45, -2.93, 5.9, .12, .06);
  // Hall cream wall pilasters, dado rails and glowing wall sconces.
  for (const s of [-1, 1]) {
    for (const z of [-3.45, -5.5, -7.55, -9.6, -11.65, -12.85]) {
      box('plaster:#d5c7ad', s * 4.11, 0, z, .1, 5.55, .24);
    }
    box('wood:#7a4a2f', s * 4.13, .0, -8.15, .06, .86, 10.2);
    box('wood:#8e5836', s * 4.12, .86, -8.15, .07, .08, 10.2);
    for (const z of [-9.4, -5.9]) {
      box('metal:#7c6c50', s * 4.11, 2.42, z, .08, .36, .18);
      b.ball(warmGlow, s * 4.02, 2.62, z, .085, .11, .085, 10);
    }
  }
  // Projecting warm copper/wood acoustic side panels with dark recess and black speakers.
  for (const s of [-1, 1]) {
    box('wood:#3a2c25', s * 4.07, 2.55, -9.9, .1, 2.45, 4.2);
    q(copper, [s * 3.99, 2.85, -8.2], [s * 3.99, 2.85, -11.55], [s * 3.99, 4.95, -11.2], [s * 3.99, 4.95, -8.6]);
    q('wood:#87522d', [s * 3.985, 2.85, -9.9], [s * 3.985, 2.85, -11.55], [s * 3.985, 4.95, -11.2], [s * 3.985, 4.95, -9.15]);
    box('metal:#18191b', s * 3.86, 3.82, -10.25, .34, .68, .38);
    b.disc('metal:#2d2f31', s * 3.68, -10.25, 4.0, .09, .09, .04, 10);
  }

  // Rear screen wall: dark reveal, glowing screen, crimson pleated curtains and valance.
  box('metal:#181515', 0, 1.38, -13.16, 6.12, 3.66, .14);
  box(screenGlow, 0, 1.58, -13.07, 5.65, 3.2, .04);
  // Soft abstract projection fields on screen.
  q('#f4d5d8', [-2.6, 1.6, -13.045], [-.2, 1.6, -13.045], [.7, 3.1, -13.045], [-1.8, 3.3, -13.045]);
  q('#d8e7ee', [-.6, 3.35, -13.044], [2.2, 2.7, -13.044], [2.75, 4.7, -13.044], [.2, 4.7, -13.044]);
  q('#fbf0dd', [-1.2, 3.1, -13.043], [.7, 2.5, -13.043], [.9, 4.1, -13.043], [-.8, 4.25, -13.043]);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const x = s * (2.95 + i * .14 + .07), dep = .09 + (i % 2) * .055;
      const k = i % 3 === 0 ? curtainD : i % 3 === 1 ? curtain : curtainL;
      box(k, x, 1.05, -12.92 - (i % 2) * .05, .145, 4.26, dep);
    }
    box('metal:#171313', s * 2.87, 1.28, -12.96, .18, 3.82, .16);
  }
  for (let i = 0; i < 13; i++) {
    const x = -3.0 + i * .5;
    box(i % 2 ? curtainD : curtain, x, 5.05, -12.88, .49, .38, .16);
    b.ball(curtainD, x, 5.07, -12.82, .17, .1, .08, 8);
  }
  // Timber-fronted stage with panelled fascia, dark top and side returns.
  box('wood:#7b4328', 0, .86, -12.55, 7.8, .08, 1.42);
  box('wood:#4b2b22', 0, .94, -12.55, 7.6, .035, 1.32);
  box('wood:#a35a30', 0, 0, -11.84, 7.7, .86, .16);
  for (let i = 0; i <= 13; i++) box('wood:#743f23', -3.78 + i * .58, .02, -11.755, .018, .82, .035);
  box('wood:#824824', 0, 0, -11.72, 7.8, .12, .12);
  for (const s of [-1, 1]) box('wood:#7b4328', s * 3.82, 0, -12.55, .18, .86, 1.42);
  box('metal:#211d1b', -1.65, .12, -11.75, .44, .36, .04);
  box('metal:#211d1b', .38, .12, -11.75, .34, .36, .04);

  // Stepped seating tiers and dark numbered seats with tan top edging.
  for (let r = 0; r < 8; r++) {
    const z = -4.42 - r * .87, h = .52 - r * .055;
    box('tile:#3b2e2a', 0, 0, z - .01, 6.3, h, .86);
    box('wood:#5a3a2b', 0, h, z + .43, 6.32, .065, .09);
    for (const s of [-1, 1]) {
      box('metal:#262121', s * 3.24, 0, z, .18, h * .55, .86);
    }
    for (let j = 0; j < 12; j++) {
      const x = -2.86 + j * .52;
      box('metal:#2a2220', x, h + .015, z + .04, .15, .34, .12);
      box(seatK, x, h + .38, z + .03, .43, .13, .44);
      box(seatK, x, h + .47, z + .21, .42, .43, .09);
      rod(seatK, [x - .21, h + .89, z + .21], [x + .21, h + .89, z + .21], .052, .052, 6);
      box('wood:#7c6757', x, h + .865, z + .165, .37, .035, .075);
      panel('#e7e0d0', x, h + .69, z + .258, .105, .045);
      for (const d of [-1, 1]) {
        if (j < 11 || d < 0) box(arm, x + d * .255, h + .55, z + .02, .04, .055, .38);
      }
    }
    for (const s of [-1, 1]) box('glow:#d9a25e', s * 4.06, h + .25, z + .05, .025, .045, .16);
  }
  // Small warm step/aisle marker lights on the side walls.
  for (let r = 0; r < 8; r += 2) {
    const z = -4.42 - r * .87, h = .52 - r * .055;
    for (const s of [-1, 1]) b.ball('glow:#ffd997', s * 4.03, h + .32, z + .35, .04, .045, .04, 8);
  }
}
