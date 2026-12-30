// Amir Kabir Books (Fakhr Razi Bookstore / فروشگاه شماره ۲ انتشارات امیرکبیر).
// Enghelab St, corner of Fakhr Razi, opposite the main gate of University of Tehran.
// Current wood-and-silver frontage from the official amirkabirpub.ir bookstore photo
// (202510/48739-...), plus the older charcoal-and-red corner view from Balad 4gRBnuLFix2jW4.
export const venue = {
  name: 'Amir Kabir Books · University', fa: 'انتشارات امیرکبیر دانشگاه',
  photos: [
    'https://amirkabirpub.ir/bookstore/100/فروشگاه-فخر-رازی', // official cover 202510/48739-BF61E7D3-FB9C-45BF-8689-F639D80B9BBA.jpg: current wood-slat corner frontage
    'https://balad.ir/p/4gRBnuLFix2jW4/gallery', // photo 0 poi_photo-99284 (balad v/68544.jpg): older charcoal/red-sign corner of the same branch
  ],
  observed: 'Exact branch verified by the official store page کتابفروشی فخررازی: Enghelab St, corner of Fakhr Razi, opposite the main gate of University of Tehran, No. 1252, tel 02166400757, matching Balad 4gRBnuLFix2jW4 (25 m from the roster pin, same phone). Both photos show the same chamfered corner under projecting horizontal concrete louver fins. Current 2025 view: warm horizontal wood-slat fascia wrapping the chamfered corner, circular silver horse-and-rider emblem, dark rectangular board with raised silver Persian lettering «کتابفروشی انتشارات امیرکبیر», concrete soffit with three round bulkhead lights, security-camera arms, black framed glass frontage with book/print displays (white, yellow and red frames, green shelf strips), a tall orange slatted calligraphy panel, a vertical row of framed artworks and a low black metal railing/grille over a concrete plinth. The older Balad photo confirms the chamfer wrap, glass display windows with book covers, yellow vertical booklist strip, plinth vent grille and the earlier dark-grey fascia with red circular emblem and red «انتشارات امیرکبیر» lettering.',
  estimated: 'The current wood-slat and silver-letter scheme replaces the older charcoal/red scheme seen in the six-year-old Balad photo. Interior depth, shelf runs, tables, counter, ceiling fittings and rear wall are inferred from the displays visible through the glass; entrance door position is placed in the right bay with a 1.52 m clear opening. Exact bay widths, upper building height above the louver bands, rear/upper service areas, neighbouring units, trees, pedestrians, vehicles and street paving are inferred or omitted. Persian lettering is set with the text API rather than the photographed metal calligraphy; individual book titles and artwork are abstracted as deterministic colour blocks.',
  width: 9.6, depth: 8.4, entry: 3.27,
  eye: [0.1, 7.0, 0.16], aim: [-0.2, -0.8],
  solids: [
    [-4.41, -5.02, .10, 3.38], [4.41, -4.20, .10, 4.20], [0, -8.31, 4.5, .10],
    [-.22, -.12, 2.63, .14], [2.28, -.10, .14, .14], [4.27, -.12, .23, .14],
    [-3.67, -.83, .83, .83],
    [-.85, -2.90, .98, .50], [-.90, -5.35, .95, .48], [-1.90, -7.25, 1.30, .36],
    [-4.10, -5.40, .30, 2.90], [4.10, -5.45, .30, 2.75], [0, -7.95, 3.75, .30],
  ],
};

export function draw(b, sign) {
  const { sin, cos, PI, hypot } = Math;
  const box = (...a) => b.box(...a);
  const quad = (k, A, B, C, D) => b.quad(k, A, B, C, D);
  const rod = (k, A, B, r = .015, r2 = r, n = 5) => b.rod(k, A, B, r, r2, n);
  const front = (k, x, y, z, w, h) => quad(k, [x - w / 2, y, z], [x + w / 2, y, z],
    [x + w / 2, y + h, z], [x - w / 2, y + h, z]);

  const plankKeys = ['wood:#9d5c36', 'wood:#a8653d', 'wood:#955431', 'wood:#a25f38', 'wood:#9a5934'];
  const glassK = 'glass:#9fb6ba', frameK = 'metal:#23282b', darkK = 'metal:#1b1e20';
  const silverK = 'metal:#dfe0d8', railK = 'metal:#1b1f21';
  const bookCols = ['#e9dfc8', '#263f66', '#d6a73d', '#a93b32', '#3c7b6a', '#d8d1c2',
    '#7a4a2c', '#c8642f', '#6d86a3', '#8e2f3d', '#c7b299', '#2f2a2a', '#e3c760', '#3e5e4a'];

  // Footprint: chamfered front-left corner A-B, Enghelab front B-C, left D-A.
  const A = [-4.5, -1.65], B = [-2.85, 0], C = [4.5, 0], D = [-4.5, -8.4], R = [4.5, -8.4];
  const ch = t => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
  function seg(key, a, c, y0, y1, thick = .10, out = 0) {
    const dx = c[0] - a[0], dz = c[1] - a[1], L = hypot(dx, dz);
    if (L < 1e-5) return;
    const nx = dz / L, nz = -dx / L, ox = -nx, oz = -nz;
    const oa = [a[0] + ox * out, a[1] + oz * out], oc = [c[0] + ox * out, c[1] + oz * out];
    const ia = [oa[0] + nx * thick, oa[1] + nz * thick], ic = [oc[0] + nx * thick, oc[1] + nz * thick];
    const P = (p, y) => [p[0], y, p[1]];
    quad(key, P(oa, y0), P(oc, y0), P(oc, y1), P(oa, y1));
    quad(key, P(ia, y0), P(ic, y0), P(ic, y1), P(ia, y1));
    quad(key, P(oa, y0), P(oc, y0), P(ic, y0), P(ia, y0));
    quad(key, P(oa, y1), P(oc, y1), P(ic, y1), P(ia, y1));
    quad(key, P(oa, y0), P(ia, y0), P(ia, y1), P(oa, y1));
    quad(key, P(oc, y0), P(ic, y0), P(ic, y1), P(oc, y1));
  }
  // Continuous miter-wrapped band along chamfer A-B and front B-C.
  const FP = [[-4.5, -1.65], [-2.85, 0], [4.5, 0]];
  const FM = [[-0.70710678, 0.70710678], [-0.41421356, 1.0], [0, 1.0]];
  function wrap(key, out, thick, y0, y1) {
    const O = FP.map((p, i) => [p[0] + FM[i][0] * out, p[1] + FM[i][1] * out]);
    const I = FP.map((p, i) => [p[0] + FM[i][0] * (out - thick), p[1] + FM[i][1] * (out - thick)]);
    const P = (p, y) => [p[0], y, p[1]];
    for (let j = 0; j < 2; j++) {
      quad(key, P(O[j], y0), P(O[j + 1], y0), P(O[j + 1], y1), P(O[j], y1));
      quad(key, P(I[j], y0), P(I[j + 1], y0), P(I[j + 1], y1), P(I[j], y1));
      quad(key, P(O[j], y0), P(O[j + 1], y0), P(I[j + 1], y0), P(I[j], y0));
      quad(key, P(O[j], y1), P(O[j + 1], y1), P(I[j + 1], y1), P(I[j], y1));
    }
    quad(key, P(O[0], y0), P(I[0], y0), P(I[0], y1), P(O[0], y1));
    quad(key, P(O[2], y0), P(I[2], y0), P(I[2], y1), P(O[2], y1));
  }

  // Slab, interior wood floor and relative shell.
  box('stone:#76726a', 0, -.18, -4.2, 9.0, .18, 8.4);
  b.floor('wood:#6f5238', .825, -4.15, 7.35, 8.3, .003);
  quad('wood:#6f5238', [-4.42, .003, -8.3], [-2.85, .003, -8.3], [-2.85, .003, 0], [-4.42, .003, -1.57]);
  for (let i = 0; i < 24; i++) {
    const k = ['wood:#9c7752', 'wood:#a27d57', 'wood:#96714d'][i % 3];
    b.floor(k, -2.75 + i * .305, -4.15, .292, 8.28, .006);
  }
  for (let i = 0; i < 5; i++) {
    const x0 = -4.4 + i * .31, x1 = x0 + .292, b0 = x0 + 2.85, b1 = x1 + 2.85;
    quad(['wood:#9c7752', 'wood:#96714d', 'wood:#a27d57'][i % 3],
      [x0, .006, -8.28], [x1, .006, -8.28], [x1, .006, b1], [x0, .006, b0]);
  }
  seg('plaster:#8f8c82', D, A, 0, 3.80, .18, 0);
  seg('plaster:#545754', D, A, 3.80, 8.22, .18, 0);
  seg('plaster:#8f8c82', C, R, 0, 3.80, .18, 0);
  seg('plaster:#545754', C, R, 3.80, 8.22, .18, 0);
  seg('plaster:#848278', R, D, 0, 8.22, .18, 0);
  box('plaster:#d7cab4', -4.27, 0, -5.0, .06, 3.02, 6.75);
  box('plaster:#d7cab4', 4.27, 0, -4.2, .06, 3.02, 8.3);
  box('plaster:#d4c7b0', 0, 0, -8.23, 8.55, 3.02, .06);
  box('plaster:#e9e3d5', 0, 3.02, -4.2, 8.75, .08, 8.3);
  box('concrete:#555853', 0, 3.10, -4.2, 8.98, .70, 8.38);

  // Upper facade: concrete louver fins wrapping the corner, dark recessed wall, parapet.
  wrap('plaster:#343a3b', 0, .16, 3.80, 8.22);
  const finCols = ['concrete:#a9a59b', 'concrete:#9f9c92', 'concrete:#b1ada2', 'concrete:#96938b'];
  for (let i = 0; i < 10; i++) {
    const y = 3.94 + i * .43;
    wrap(finCols[i % 4], .36, .62, y, y + .16);
  }
  wrap('concrete:#8d8b82', .30, .68, 8.02, 8.22);

  // Soffit band, dark wood backing, seven wood plank courses, dark head trim.
  wrap('concrete:#a8a49a', .42, .50, 2.30, 2.47);
  wrap('wood:#3a2419', 0, .14, 2.47, 3.74);
  for (let i = 0; i < 7; i++) {
    const y = 2.50 + i * .176;
    wrap(plankKeys[(i * 2 + (i >> 1)) % 5], .028, .05, y, y + .15);
  }
  wrap('metal:#24292a', .02, .16, 3.73, 3.84);

  // Three round bulkhead lights on the projecting canopy edge.
  for (const x of [-1.75, .55, 2.95]) {
    b.ball('metal:#d2d1c8', x, 2.385, .425, .115, .105, .035, 12);
    b.ball('glow:#fff1cd', x, 2.385, .449, .081, .074, .026, 10);
  }
  // Two projecting security camera arms (photo top corners).
  for (const [x0, x1, z1] of [[-2.55, -2.98, .43], [3.88, 4.16, .43]]) {
    rod('metal:#c6c5bd', [x0, 3.52, .10], [x1, 3.65, z1], .028, .022, 7);
    box('metal:#c9c8c0', x1, 3.57, z1 + .05, .14, .16, .12);
    box('metal:#25292b', x1, 3.60, z1 + .112, .10, .11, .012);
    rod('metal:#8f8e86', [x0, 3.50, .08], [x0, 3.56, .18], .03, .03, 6);
  }

  // Circular silver horse-and-rider emblem on the wood slats.
  const lx = -1.42, ly = 3.10, lz = .068;
  for (let i = 0; i < 28; i++) {
    const a = 2 * PI * i / 28, c = 2 * PI * (i + 1) / 28;
    quad(silverK,
      [lx + .374 * cos(a), ly + .452 * sin(a), lz],
      [lx + .374 * cos(c), ly + .452 * sin(c), lz],
      [lx + .330 * cos(c), ly + .400 * sin(c), lz],
      [lx + .330 * cos(a), ly + .400 * sin(a), lz]);
  }
  const E = (x, y, z = .076) => [lx + x, ly + y, z];
  quad(silverK, E(-.17, .02), E(.11, .00), E(.14, .10), E(-.13, .11));
  quad(silverK, E(.06, .08), E(.17, .22), E(.23, .18), E(.13, .02));
  quad(silverK, E(.15, .20), E(.20, .27), E(.24, .19), E(.18, .17));
  for (const [x0, y0, x1, y1, r] of [[.10, .01, .16, -.23, .022], [.04, .00, .08, -.21, .019],
    [-.12, .02, -.17, -.22, .022], [-.05, .02, -.06, -.21, .019]]) {
    rod(silverK, E(x0, y0), E(x1, y1), r, .011, 5);
  }
  rod(silverK, E(-.15, .07), E(-.24, .10), .020, .012, 5);
  rod(silverK, E(-.24, .10), E(-.29, -.01), .012, .006, 5);
  rod(silverK, E(-.02, .10), E(.025, .28), .032, .024, 5);
  b.ball(silverK, lx + .045, ly + .33, lz + .01, .045, .048, .020, 10);
  rod(silverK, E(.02, .24), E(.14, .20), .017, .011, 5);
  rod(silverK, E(.14, .20), E(.21, .17), .006, .004, 4);
  rod(silverK, E(-.01, .11), E(.035, .02), .022, .014, 5);
  // Small spoked wheel at the rear of the mark.
  const wx = -.17, wy = -.06;
  for (let i = 0; i < 12; i++) {
    const a = 2 * PI * i / 12, c = 2 * PI * (i + 1) / 12;
    quad(silverK, E(wx + .104 * cos(a), wy + .104 * sin(a)), E(wx + .104 * cos(c), wy + .104 * sin(c)),
      E(wx + .079 * cos(c), wy + .079 * sin(c)), E(wx + .079 * cos(a), wy + .079 * sin(a)));
  }
  for (let i = 0; i < 4; i++) {
    const a = PI * i / 4;
    rod(silverK, E(wx - .075 * cos(a), wy - .075 * sin(a)), E(wx + .075 * cos(a), wy + .075 * sin(a)), .009, .009, 4);
  }

  // Dark signboard with silver Persian lettering.
  box('metal:#383c3e', .68, 2.66, .075, 2.72, .88, .075);
  box('metal:#222528', .68, 2.71, .118, 2.62, .78, .035);
  box('metal:#45494a', .68, 2.67, .116, 2.72, .036, .022);
  box('metal:#45494a', .68, 3.508, .116, 2.72, .036, .022);
  box('metal:#45494a', -.67, 2.68, .116, .036, .86, .022);
  box('metal:#45494a', 2.03, 2.68, .116, .036, .86, .022);
  sign(.68, 3.10, .142, 2.28, .54, 'کتابفروشی انتشارات امیرکبیر', '', 'transparent', '#e2e0d6', 0);

  // Concrete plinth and vent grille, chamfer glazing and frames.
  seg('concrete:#918e85', A, B, 0, .22, .18, 0);
  seg('concrete:#918e85', B, [2.42, 0], 0, .22, .18, 0);
  seg('concrete:#918e85', [4.12, 0], C, 0, .22, .18, 0);
  seg('metal:#1c2021', ch(.58), ch(.90), .04, .18, .015, .003);
  for (let i = 0; i < 4; i++)
    seg('metal:#77786f', ch(.585), ch(.895), .055 + i * .029, .066 + i * .029, .005, .007);
  seg(glassK, A, B, .24, 2.20, .018, -.075);
  seg(frameK, A, B, 2.18, 2.34, .16, 0);
  seg(frameK, A, B, .12, .24, .16, 0);
  seg(frameK, A, ch(.09), 0, 2.30, .17, 0);
  seg(frameK, ch(.91), B, 0, 2.30, .17, 0);

  // Front glazing bays, black frames, double glass entrance doors and pulls.
  box(glassK, -1.50, .24, -.075, 2.32, 1.96, .018);
  box(glassK, .97, .24, -.075, 2.30, 1.96, .018);
  box(glassK, 2.85, .12, -.075, .82, 2.06, .018);
  box(glassK, 3.69, .12, -.075, .82, 2.06, .018);
  box(frameK, -2.76, 0, -.10, .18, 2.32, .20);
  box(frameK, -.26, 0, -.08, .15, 2.26, .16);
  box(frameK, 2.25, 0, -.12, .18, 2.28, .24);
  box(frameK, 4.16, 0, -.08, .12, 2.28, .16);
  box('metal:#24282a', 4.34, 0, -.08, .32, 2.26, .16);
  box(frameK, .825, 2.21, -.09, 7.35, .13, .18);
  box(frameK, -.25, .12, -.09, 4.82, .10, .18);
  for (const x of [2.44, 3.26, 3.28, 4.10]) box(frameK, x, .08, -.075, .045, 2.12, .055);
  for (const x of [2.85, 3.69]) {
    box(frameK, x, .08, -.075, .78, .07, .06);
    box(frameK, x, 2.12, -.075, .78, .06, .06);
  }
  rod('metal:#c8c6bc', [3.19, .85, -.035], [3.19, 1.55, -.035], .018, .018, 6);
  rod('metal:#c8c6bc', [3.35, .85, -.035], [3.35, 1.55, -.035], .018, .018, 6);
  box('stone:#aaa69c', 3.27, 0, -.13, 1.70, .028, .26);
  b.ball('metal:#3b4042', 2.25, 1.42, .008, .055, .055, .014, 10);
  b.ball('#15191a', 2.25, 1.42, .017, .032, .032, .007, 8);

  // Low black metal grille/railing across the plinth (closed at the door bay).
  for (let x = -2.60; x <= 2.10; x += .118)
    rod(railK, [x, .235, -.042], [x, .565, -.042], .011, .009, 4);
  rod(railK, [-2.62, .565, -.042], [2.12, .565, -.042], .014, .014, 5);
  rod(railK, [-2.62, .235, -.042], [2.12, .235, -.042], .012, .012, 5);
  const cpt = t => [ch(t)[0] - .70710678 * -.04, ch(t)[1] + .70710678 * -.04];
  for (let t = .07; t <= .93; t += .057)
    rod(railK, [cpt(t)[0], .235, cpt(t)[1]], [cpt(t)[0], .565, cpt(t)[1]], .011, .009, 4);
  rod(railK, [cpt(.06)[0], .565, cpt(.06)[1]], [cpt(.94)[0], .565, cpt(.94)[1]], .014, .014, 5);
  rod(railK, [cpt(.06)[0], .235, cpt(.06)[1]], [cpt(.94)[0], .235, cpt(.94)[1]], .012, .012, 5);

  // Window displays behind the glass: framed prints and face-out books.
  const art = (frameKey, cx, cy, w, h, imgKey, zF = -.148, zI = -.118) => {
    box(frameKey, cx, cy - h / 2, zF, w, h, .032);
    box(imgKey, cx, cy - (h - .07) / 2, zI, w - .07, h - .07, .012);
  };
  const tiny = (k, cx, cy, w, h, z = -.105) => box(k, cx, cy - h / 2, z, w, h, .012);
  // Bay 1 (x -2.66..-0.34).
  box('wood:#3b2f26', -1.5, .24, -.45, 2.22, .30, .44);
  art('plaster:#e8e6de', -1.98, 1.80, .58, .38, '#f1ece1');
  const mini1 = ['#c65b38', '#d8b64a', '#3b7c94', '#e3d8c1', '#a33b33', '#6b8b5a'];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++)
    tiny(mini1[r * 3 + c], -2.15 + c * .17, 1.89 - r * .14, .145, .12);
  art('plaster:#e2c93b', -1.22, 1.82, .66, .36, '#3a3227');
  for (let r = 0; r < 2; r++) for (let c = 0; c < 8; c++)
    tiny(['#d7c9a0', '#b89455', '#e8e0cb', '#8d6a3f'][(c + r * 3) % 4], -1.44 + c * .063, 1.93 - r * .115, .046, .088);
  box('plaster:#b4c23a', -1.42, 1.27, -.14, 1.05, .10, .036);
  const cover1 = ['#f1e7ce', '#7a4a2c', '#dccb9a', '#a64932', '#40566a', '#e6dba5'];
  for (let i = 0; i < 6; i++)
    tiny(cover1[i], -2.15 + i * .16, 1.56, .13, .22 - .02 * (i % 3), -.125);
  box('wood:#4a3727', -1.42, 1.01, -.29, .96, .035, .36);
  for (let i = 0; i < 8; i++)
    tiny(bookCols[(i * 3 + 1) % 14], -2.22 + i * .115, 1.19, .08, .18 + .04 * (i % 3), -.18);
  for (let i = 0; i < 7; i++)
    tiny(bookCols[(i * 5 + 2) % 14], -2.22 + i * .245, .70 + .02 * (i % 2), .20, .26, -.34);
  // Chamfer bay: plinth, white-framed print, yellow-framed book row and covers.
  seg('wood:#3b2f26', ch(.10), ch(.90), .24, .54, .38, -.20);
  seg('plaster:#e8e6de', ch(.20), ch(.48), 1.38, 1.94, .03, -.165);
  seg('#f1ece1', ch(.23), ch(.45), 1.44, 1.88, .012, -.135);
  const chMini = [['#c65b38', .25, .32], ['#3b7c94', .33, .40], ['#d8b64a', .41, .45]];
  for (const [k, t0, t1] of chMini) seg(k, ch(t0), ch(t1), 1.54, 1.78, .010, -.118);
  seg('plaster:#e2c93b', ch(.54), ch(.86), 1.52, 1.92, .03, -.165);
  seg('#3a3227', ch(.56), ch(.84), 1.57, 1.87, .012, -.135);
  for (let i = 0; i < 7; i++) {
    const t0 = .575 + i * .036, k = ['#d7c9a0', '#b89455', '#e8e0cb', '#8d6a3f'][i % 4];
    seg(k, ch(t0), ch(t0 + .028), 1.62, 1.82, .010, -.118);
  }
  seg('plaster:#b4c23a', ch(.54), ch(.86), 1.03, 1.11, .035, -.15);
  for (let i = 0; i < 4; i++) {
    const t0 = .16 + i * .17, k = bookCols[(i * 3 + 4) % 14];
    seg('plaster:' + k, ch(t0), ch(t0 + .12), .57, .85, .012, -.27);
  }
  // Bay 2 (x -0.18..2.12).
  box('wood:#3b2f26', .97, .24, -.45, 2.30, .30, .44);
  art('plaster:#a93b31', .22, 1.83, .42, .34, '#2e2a25');
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++)
    tiny(['#d6bb4d', '#bd4a38', '#e5dcc2', '#7d8c58', '#c07d38', '#e7dfc9'][(c + r * 2) % 6],
      .08 + c * .105, 1.91 - r * .125, .088, .10);
  art('plaster:#d8c23b', .22, 1.39, .46, .38, '#6d7a55');
  tiny('#d8c9a0', .22, 1.50, .24, .13); tiny('#b77a45', .22, 1.31, .24, .10);
  art('plaster:#e7e4d8', .70, 1.45, .38, .28, '#ece9de');
  for (let i = 0; i < 5; i++) tiny('#3c3b35', .59 + i * .052, 1.52, .018, .13, -.102);
  art('plaster:#e0cd84', .70, 1.13, .28, .20, '#c9b96a');
  tiny('#5f6d55', .70, 1.18, .16, .06);
  box('plaster:#b1c13a', .48, .82, -.14, 1.12, .10, .036);
  for (let i = 0; i < 5; i++)
    tiny(['#2f5d8a', '#c85635', '#3f8071', '#d7a93e', '#7d4d82'][i], .0 + i * .25, 1.09, .20, .20, -.13);
  for (let i = 0; i < 7; i++)
    tiny(bookCols[(i * 4 + 3) % 14], -.08 + i * .17, .685 + .015 * (i % 2), .14, .22, -.34);
  // Dark partition, orange slatted calligraphy panel and framed artwork row.
  box('wood:#1f2224', 1.76, .36, -.58, .72, 1.68, .06);
  box('wood:#24211f', 1.32, .32, -.44, .34, 1.74, .08);
  for (let i = 0; i < 9; i++) {
    const y = .36 + i * .19;
    box(i % 3 ? 'plaster:#e37529' : 'plaster:#d66a22', 1.32, y, -.378, .27, .17, .034);
    for (let j = 0; j < 3; j++) {
      const w = .045 + .03 * ((i * 3 + j) % 3), dx = -.075 + j * .075 + .015 * ((i + j) % 2);
      box('#3b1e17', 1.32 + dx, y + .045 + .028 * (j % 2), -.358, w, .022, .008);
    }
  }
  const artRow = ['#6b2a25', '#b6a37c', '#b8ad62', '#b73b2d'];
  for (let i = 0; i < 4; i++) {
    const yc = .64 + i * .39;
    art('plaster:#e7e4d8', 1.83, yc, .24, .28, artRow[i]);
    tiny('#40342c', 1.83, yc + .01, .10, .045, -.102);
  }
  for (let i = 0; i < 7; i++) {
    const a = i * 1.8, x = 1.16 + .13 * cos(a), z = -.34 + .07 * sin(a);
    b.ball(i % 2 ? '#3d6a42' : '#557d45', x, .44 + .08 * (i % 3), z, .085, .035, .065, 7);
  }
  rod('#3d6a42', [1.18, .32, -.34], [1.22, .63, -.35], .014, .010, 5);

  // Interior shelving, tables, counter and lighting.
  const book = (x, y, z, w, h, d, k) => box('plaster:' + k, x, y, z, w, h, d);
  box('wood:#4b3524', -4.13, 0, -5.4, .34, 2.6, 5.8);
  for (let j = 0; j < 5; j++) {
    const y = .38 + j * .45;
    box('wood:#6d4c2e', -3.97, y, -5.4, .36, .035, 5.7);
    for (let i = 0; i < 30; i++) {
      const z = -2.72 - i * .183, h = .20 + .06 * sin(i * 1.9 + j * 2.2), w = .10 + .025 * cos(i * 2.1 + j);
      book(-3.83, y + .036, z, .055, h, w, bookCols[(i * 5 + j * 3) % 14]);
    }
  }
  box('wood:#4b3524', 4.13, 0, -5.45, .34, 2.6, 5.5);
  for (let j = 0; j < 5; j++) {
    const y = .38 + j * .45;
    box('wood:#6d4c2e', 3.97, y, -5.45, .36, .035, 5.4);
    for (let i = 0; i < 27; i++) {
      const z = -2.86 - i * .20, h = .19 + .065 * cos(i * 2.3 + j * 1.7), w = .105 + .022 * sin(i * 1.4 + j);
      book(3.83, y + .036, z, .055, h, w, bookCols[(i * 3 + j * 5 + 4) % 14]);
    }
  }
  box('wood:#4b3524', 0, 0, -8.12, 7.4, 2.6, .24);
  for (let j = 0; j < 5; j++) {
    const y = .38 + j * .45;
    box('wood:#6d4c2e', 0, y, -7.97, 7.5, .035, .32);
    for (let i = 0; i < 38; i++) {
      const x = -3.65 + i * .192, h = .20 + .06 * sin(i * 1.7 + j * 2.1), w = .10 + .022 * cos(i * 2.4 + j);
      book(x, y + .036, -7.78, w, h, .055, bookCols[(i * 7 + j * 2 + 1) % 14]);
    }
  }
  function table(x, z, w, d, seed) {
    box('wood:#7b5634', x, 0, z, w * .86, .72, d * .80);
    box('wood:#a17a4d', x, .72, z, w, .055, d);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const bx = x - w * .34 + c * w * .225, bz = z - d * .28 + r * d * .28;
      for (let s = 0; s < 2; s++) {
        const k = bookCols[(r * 3 + c * 5 + seed * 2 + s) % 14];
        box('plaster:' + k, bx, .778 + s * .028, bz, .21 - .02 * s, .026, .28 - .02 * s);
      }
    }
  }
  table(-.85, -2.90, 1.9, .95, 1);
  table(-.90, -5.35, 1.85, .90, 4);
  box('wood:#6e4a2d', -1.9, 0, -7.25, 2.5, .94, .62);
  box('wood:#9a7248', -1.9, .94, -7.25, 2.6, .055, .70);
  box('metal:#2c2e2e', -1.1, .995, -7.3, .38, .27, .32);
  box('glow:#d9c58b', -1.1, 1.265, -7.3, .24, .02, .20);
  for (let i = 0; i < 4; i++)
    box('plaster:' + bookCols[i + 2], -2.6 + i * .16, .995, -7.2, .14, .035, .22);
  for (const x of [-1.35, 1.95]) box('glow:#fff1cf', x, 2.99, -2.4, 2.0, .02, .085);
  box('glow:#fff1cf', -.9, 2.99, -5.5, 1.7, .02, .085);
  for (const [x, z] of [[-1.9, -1.6], [.2, -2.8], [1.4, -4.0], [-.8, -5.2], [2.15, -6.0], [-2.2, -7.0]]) {
    rod('metal:#2b2a27', [x, 3.02, z], [x, 2.72, z], .012, .012, 4);
    b.disc('metal:#393733', x, z, 2.68, .13, .13, .06, 10);
    b.ball('glow:#ffedbe', x, 2.675, z, .085, .035, .085, 9);
  }
  box('#292725', 3.27, .006, -.80, 1.05, .015, .62);
}
