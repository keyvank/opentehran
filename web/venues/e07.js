// Sanei Bookshop (کتابفروشی صانعی), Enghelab St No. 1312, Tehran.
// Viewed 8 Google Maps place photos (place id ChIJh7z6qRwBjj8RtDgwRtVd7UE):
// storefront straight/angled day (1,2,3,5), evening frontage (4), window close (7),
// interior aisle (6) and staff group in the rear room (0).
export const venue = {
  name: 'Sanei Bookshop', fa: 'کتابفروشی صانعی',
  photos: ['https://www.google.com/maps/place/Sanei+Bookstore/@35.7007647,51.3941177,17z/data=!3m1!4b1!4m6!3m5!1s0x3f8e011ca9fabc87:0x41ed5dd5463038b4!8m2!3d35.7007647!4d51.3941177!16s%2Fg%2F11b5wlxnp1'],
  observed: 'Google Maps place "Sanei Bookstore / انتشارات و کتابفروشی صانعی" at Enghelab St, No. 1312 (35.7007647,51.3941177), website saneibook.com, matches the roster pin; Balad token 18u09lAUSateqL gives the same address (between Moniri Javid and 12 Farvardin, No. 1312) and has no gallery. Street frontage: beige stone right pier, black fascia with white "دانشگاهی" flanked by eight white line university emblems, dark ribbed canopy with round downlights, upper blue panel with illuminated white "موسسه انتشارات علمی دانشگاه صنعتی شریف", six white track spots, glass window carrying the lavender-white gear/open-book emblem and script "صانعی", two vertical columns of 17 white category strips each (left: مدیریت، اقتصاد، بورس، منابع، کامپیوتر، حسابداری، فیزیک، شیمی، زبان، عمومی-رمان، معماری، عمران، شهرسازی، برق، مکانیک، معدن، زمین; right: حسابداری، شیمی، نجوم، ریاضی، تاسیسات، عکاسی، گردشگری، طراحی لباس، کامپیوتر، مواد، اقتصاد، مدیریت، منابع، طراحی صنعتی، عمران، مکانیک، شهرسازی), open left doorway with ribbed mat, low pale stone sill, and a white five-tier window rack of pink/purple "اینستاگرام" books. Interior: grey tile floor, cream metal wall shelving packed with books, shelf grades 1113–1116 / 3610–3616, hanging white Persian category signs (عمران، معماری، برق، مکانیک، مواد، مدیریت), linear ceiling lights, green plant, rear desk and shelves.',
  estimated: 'No measurements were given in the photos. Bay width 4.0 m, room depth 8.8 m, 1.36 m doorway, 4.05 m facade height, shelf pitches and all unseen rear/upper-room edges are inferred from the 2.5 m glass, paving and book sizes. The five-tier Instagram display follows the cover photo; other photos show mixed titles. Only six sign objects are permitted, so four category strips are lettered, the rest carry simplified strokes, the eight fascia emblems and upper sign are simplified line geometry, and the staff-room furniture/ceiling are omitted. Phone in Balad (021-66409924) differs from Google Maps (+98 21 6640 5385).',
  width: 4.0, depth: 8.8, entry: -0.72, eye: [0.15, 5.2, 0.055], aim: [0.0, -0.7],
  solids: [
    [-1.85,-4.4,.15,4.4],[1.85,-4.4,.15,4.4],[0,-8.7,2.0,.10],
    [-1.85,-.03,.15,.10],[1.85,-.03,.15,.10],
    [-1.55,-.035,.15,.09],[1.52,-.035,.18,.09],
    [.65,-.25,.69,.17],[.65,-.35,.63,.17],
    [-1.55,-4.85,.16,3.55],[1.55,-4.56,.16,3.92],
    [.55,-7.85,.76,.28],
  ],
};

const { sin, cos, PI } = Math, TAU = PI * 2;
const hsh = i => ((i * 2654435761) >>> 0);
const PAL = ['#244b8a','#2f6fb1','#b9352f','#d6a029','#2f7d54','#ece5d5','#d8dad5','#743c87',
  '#d76b2c','#2b8b9b','#7c1f2a','#f0ede4','#252c3b','#b39558','#e96989','#3d7a45','#3a62a6','#f0c965'];
const TIERS = [.12, .55, .98, 1.41, 1.84, 2.27];

export function draw(b, sign) {
  const box = b.box.bind(b), q = b.quad.bind(b), floor = b.floor.bind(b);
  const rod = (k, A, C, r, e = r, n = 5) => b.rod(k, A, C, r, e, n);
  const metal = 'metal:#2f3032', alu = 'metal:#3e3c39', white = 'metal:#f2efe6';
  const glassKey = 'glass:#a9c5c7', paleInk = '#f3eeff';

  // Shell: grey tile floor, cream plaster walls, white ceiling and flat roof.
  floor('tile:#9e9e98', 0, -4.4, 4.0, 8.8, 0);
  box('#6b665e', 0, -.125, -4.4, 4.0, .12, 8.8);
  for (const s of [-1, 1]) box('plaster:#e3dccf', s * 1.85, 0, -4.4, .30, 4.05, 8.8);
  box('plaster:#d8d1c4', 0, 0, -8.7, 4.0, 4.05, .20);
  box('plaster:#efebe2', 0, 3.05, -4.3, 3.40, .10, 8.6);
  box('concrete:#827d75', 0, 4.05, -4.4, 4.0, .10, 8.8);
  box('plaster:#e6e0d4', 0, 2.50, -.16, 3.40, 1.55, .12);
  box('stone:#cbc6b8', 0, -.06, .18, 3.38, .06, .36);

  // Two stone-clad piers and the dark recessed sign/column backing.
  function pier(x, key) {
    box(key, x, 0, -.02, .30, 4.05, .16);
    for (let j = 0; j < 12; j++) box('#69665e', x, .28 + j * .31, .061, .30, .014, .01);
  }
  pier(-1.85, 'stone:#79756d'); pier(1.85, 'stone:#989386');
  rod('metal:#2f2e2c', [1.83, .01, .11], [1.83, 3.24, .11], .034, .030, 7);
  b.ball('metal:#343331', 1.83, 1.04, .13, .075, .075, .045, 9);
  for (const y of [.55, 1.65, 2.75]) rod('metal:#3b3a38', [1.80, y, .09], [1.88, y, .09], .018, .018, 5);

  // Black fascia, white university emblems and "دانشگاهی".
  box('metal:#242528', 0, 2.72, .05, 3.40, .59, .13);
  box('metal:#393a3c', 0, 3.295, .05, 3.42, .025, .14);
  const fy = 3.015, fz = .121;
  const ring = (cx, cy, z, r0, r1, color, n = 18) => {
    for (let i = 0; i < n; i++) {
      const a = i * TAU / n, c = (i + 1) * TAU / n;
      q(color, [cx + r0 * cos(a), cy + r0 * sin(a), z], [cx + r1 * cos(a), cy + r1 * sin(a), z],
        [cx + r1 * cos(c), cy + r1 * sin(c), z], [cx + r0 * cos(c), cy + r0 * sin(c), z]);
    }
  };
  const logos = [[-1.48, 0], [-1.20, 1], [-.92, 2], [-.64, 3], [.47, 3], [.77, 4], [1.07, 5], [1.37, 6]];
  for (const [x, k] of logos) {
    const y = fy, z = fz, w = '#e9e5db';
    if (k === 0) {
      rod(w, [x - .085, y - .095, z], [x + .085, y - .095, z], .007, .007, 4);
      rod(w, [x - .085, y + .095, z], [x + .085, y + .095, z], .007, .007, 4);
      rod(w, [x - .085, y - .09, z], [x - .085, y + .09, z], .007, .007, 4);
      rod(w, [x + .085, y - .09, z], [x + .085, y + .09, z], .007, .007, 4);
      rod(w, [x, y - .075, z], [x, y + .065, z], .008, .008, 4);
      rod(w, [x - .06, y + .055, z], [x, y + .085, z], .007, .007, 4);
      rod(w, [x + .06, y + .055, z], [x, y + .085, z], .007, .007, 4);
    } else if (k === 1) {
      for (let i = 0; i < 6; i++) {
        const a = i * TAU / 6, c = (i + 1) * TAU / 6;
        rod(w, [x + .10 * cos(a), y + .10 * sin(a), z], [x + .10 * cos(c), y + .10 * sin(c), z], .009, .009, 4);
        rod(w, [x + .10 * cos(a), y + .10 * sin(a), z], [x, y, z], .006, .006, 4);
      }
      rod(w, [x - .07, y - .135, z], [x + .07, y - .135, z], .006, .006, 4);
    } else if (k === 2) {
      rod(w, [x, y - .10, z], [x, y + .09, z], .011, .011, 4);
      q(w, [x, y + .06, z], [x - .12, y + .03, z], [x - .12, y - .04, z], [x - .025, y - .005, z]);
      q(w, [x, y + .06, z], [x + .12, y + .03, z], [x + .12, y - .04, z], [x + .025, y - .005, z]);
      rod(w, [x - .06, y - .125, z], [x + .06, y - .125, z], .006, .006, 4);
    } else if (k === 3) {
      ring(x, y, z, .088, .105, w, 16); ring(x, y, z, .045, .055, w, 12);
      rod(w, [x - .04, y - .01, z], [x + .04, y - .01, z], .008, .008, 4);
      rod(w, [x, y - .045, z], [x, y + .045, z], .008, .008, 4);
      rod(w, [x - .065, y - .125, z], [x + .065, y - .125, z], .006, .006, 4);
    } else if (k === 4) {
      for (let i = 0; i < 8; i++) {
        const a = i * TAU / 8;
        q(w, [x + .083 * cos(a) - .018 * sin(a), y + .083 * sin(a) + .018 * cos(a), z],
          [x + .112 * cos(a), y + .112 * sin(a), z],
          [x + .083 * cos(a) + .018 * sin(a), y + .083 * sin(a) - .018 * cos(a), z],
          [x + .073 * cos(a), y + .073 * sin(a), z]);
      }
      ring(x, y, z, .045, .062, w, 14); ring(x, y, z, .012, .028, w, 10);
    } else if (k === 5) {
      ring(x, y, z, .075, .093, w, 16);
      for (let i = 0; i < 3; i++) {
        const a = i * PI / 3;
        rod(w, [x - .09 * cos(a), y - .09 * sin(a), z], [x + .09 * cos(a), y + .09 * sin(a), z], .007, .007, 4);
      }
      b.disc(w, x, z, y - .12, .022, .022, .008, 8);
    } else {
      for (let i = 0; i < 7; i++) {
        const a = PI + i * PI / 6, c = PI + (i + 1) * PI / 6;
        rod(w, [x + .085 * cos(a), y + .01 + .10 * sin(a), z], [x + .085 * cos(c), y + .01 + .10 * sin(c), z], .009, .009, 4);
      }
      for (const s of [-1, 1]) {
        rod(w, [x + s * .085, y - .105, z], [x + s * .085, y + .01, z], .009, .009, 4);
        rod(w, [x + s * .115, y - .125, z], [x + s * .115, y - .045, z], .007, .007, 4);
      }
      rod(w, [x - .12, y - .135, z], [x + .12, y - .135, z], .007, .007, 4);
    }
  }
  sign(-.08, 3.01, .123, .68, .24, 'دانشگاهی', '', 'transparent', '#ece8de', 0);

  // Blue upper storey with the illuminated Sharif publications strip.
  box('metal:#1a2e59', 0, 3.30, -.04, 4.0, .75, .16);
  box('metal:#f3f5fa', -.10, 3.53, .052, 2.66, .19, .03);
  for (let i = 0; i < 19; i++) {
    const bx = -1.27 + i * .13, bw = .035 + (i % 3) * .012;
    box('#234d87', bx, 3.565 + (i % 2) * .018, .070, bw, .050 - (i % 3) * .008, .006);
  }
  // Projecting ribbed canopy with recessed downlights.
  box('metal:#4a4c50', 0, 3.32, .205, 3.62, .065, .45);
  for (let i = 0; i < 8; i++) rod('metal:#3c3e41', [-1.78, 3.316, .035 + i * .055], [1.78, 3.316, .035 + i * .055], .007, .007, 4);
  for (const x of [-1.25, -.42, .40, 1.23]) {
    b.disc('metal:#3b3c3e', x, .29, 3.302, .090, .090, .018, 12);
    b.disc('glow:#fff2d2', x, .29, 3.298, .072, .072, .012, 12);
  }
  // Lit soffit, track and six white spotlights over the glass.
  box('plaster:#efede6', 0, 2.50, -.01, 3.40, .22, .14);
  rod('metal:#e8e6df', [-1.30, 2.55, .115], [1.30, 2.55, .115], .017, .017, 5);
  for (let i = 0; i < 6; i++) {
    const x = -1.25 + i * .50, dx = (i % 2 ? .06 : -.05), z = .125;
    rod('metal:#a8a7a2', [x, 2.56, z], [x, 2.50, z], .012, .012, 5);
    rod('metal:#f0eee8', [x, 2.49, z], [x + dx, 2.35, z + .12], .045, .039, 8);
    b.disc('glow:#fff5dc', x + dx, z + .125, 2.335, .023, .023, .014, 8);
  }

  // Storefront metal frames, fixed glass, doorway and stone sill.
  box(alu, 0, 2.50, -.005, 3.40, .065, .11);
  for (const [x, w] of [[-1.40, .055], [-.04, .055], [1.34, .055]]) box(alu, x, 0, -.005, w, 2.50, .11);
  box(alu, -.72, 2.44, -.005, 1.36, .06, .11);
  box(alu, -.72, 0, -.005, 1.36, .025, .12);
  box('stone:#d0cbc0', .65, 0, .035, 1.38, .10, .16);
  box(alu, .65, .10, -.005, 1.38, .04, .11);
  box(glassKey, .65, .14, -.025, 1.38, 2.36, .012);
  // Translucent protective sheeting hanging at the left edge of the pane.
  for (const [x, w] of [[-.01, .03], [.03, .02], [.065, .025]]) {
    q('glass:#e9f2f0', [x - w, .38, -.017], [x + w, .38, -.017], [x + w, 2.32, -.017], [x - w, 2.32, -.017]);
  }
  // Doorway mat with ribs.
  box('metal:#3b3d3f', -.72, .002, -.55, 1.16, .016, .82);
  for (let i = 0; i < 11; i++) box('metal:#252729', -.72, .018, -.19 - i * .07, 1.10, .007, .017);

  // Vertical category strip columns (17 rows each).
  const leftLabels = ['مدیریت','اقتصاد','بورس','منابع','کامپیوتر','حسابداری','فیزیک','شیمی','زبان','عمومی-رمان','معماری','عمران','شهرسازی','برق','مکانیک','معدن','زمین'];
  const rightLabels = ['حسابداری','شیمی','نجوم','ریاضی','تاسیسات','عکاسی','گردشگری','طراحی لباس','کامپیوتر','مواد','اقتصاد','مدیریت','منابع','طراحی صنعتی','عمران','مکانیک','شهرسازی'];
  const stripTop = 2.554, pitch = .139, stripH = .105;
  function strips(xc, colW, stripW, labels, signed) {
    box('metal:#3e3f41', xc, .25, .015, colW, 2.47, .04);
    for (let i = 0; i < 17; i++) {
      const yc = stripTop - i * pitch;
      box(white, xc, yc - stripH / 2, .058, stripW, stripH, .024);
      box('#232225', xc - stripW * .41, yc - .011, .0705, .012, .022, .005);
      if (!signed.includes(i)) {
        const n = 2 + (i % 2);
        for (let j = 0; j < n; j++) {
          const bw = stripW * (.14 + ((hsh(i * 7 + j) >>> 9) % 3) * .055);
          box('#232225', xc - stripW * .10 + (j - (n - 1) / 2) * stripW * .22, yc - .0105, .0705, bw, .021, .005);
        }
      }
    }
  }
  strips(-1.55, .30, .24, leftLabels, [0, 1]);
  strips(1.52, .36, .30, rightLabels, [0, 1]);
  sign(-1.55, stripTop, .075, .19, .074, 'مدیریت', '', 'transparent', '#222124', 0);
  sign(-1.55, stripTop - pitch, .075, .19, .074, 'اقتصاد', '', 'transparent', '#222124', 0);
  sign(1.52, stripTop, .075, .25, .074, 'حسابداری', '', 'transparent', '#222124', 0);
  sign(1.52, stripTop - pitch, .075, .25, .074, 'شیمی', '', 'transparent', '#222124', 0);

  // Window emblem: dark-backed gear ring enclosing an open book and page arcs.
  const ex = .30, ey = 2.04, ez = -.004, dark = 'metal:#383342', light = 'glow:#f3edff';
  function gear(cx, cy, z, rIn, rOut, rTip, tw, teeth, color) {
    ring(cx, cy, z, rIn, rOut, color, 28);
    for (let i = 0; i < teeth; i++) {
      const a = i * TAU / teeth, p = (r, t) => [cx + r * cos(a) - t * sin(a), cy + r * sin(a) + t * cos(a), z];
      q(color, p(rOut - .015, -tw), p(rTip, -tw * .74), p(rTip, tw * .74), p(rOut - .015, tw));
    }
  }
  gear(ex, ey, ez - .006, .165, .213, .266, .032, 16, dark);
  gear(ex, ey, ez, .170, .205, .250, .026, 16, light);
  for (const s of [-1, 1]) {
    rod(light, [ex, ey - .115, ez + .002], [ex + s * .082, ey - .088, ez + .002], .014, .014, 5);
    rod(light, [ex + s * .082, ey - .088, ez + .002], [ex + s * .082, ey + .080, ez + .002], .014, .014, 5);
    rod(light, [ex + s * .082, ey + .080, ez + .002], [ex, ey + .105, ez + .002], .014, .014, 5);
  }
  rod(light, [ex, ey - .115, ez + .002], [ex, ey + .105, ez + .002], .015, .015, 5);
  let prev = null;
  for (let i = 0; i <= 10; i++) {
    const a = PI + .22 + i * (PI - .44) / 10;
    const p = [ex + .142 * cos(a), ey - .012 + .135 * sin(a), ez + .002];
    if (prev) rod(light, prev, p, .013, .013, 5);
    prev = p;
  }
  sign(.92, 2.04, -.004, .70, .30, 'صانعی', '', 'transparent', paleInk, 0);
  // Small black cable coil on the sill.
  prev = null;
  for (let i = 0; i <= 10; i++) {
    const a = i * TAU / 10, p = [.93 + .062 * cos(a), .108, .065 + .040 * sin(a)];
    if (prev) rod('metal:#1f2021', prev, p, .007, .007, 4);
    prev = p;
  }

  // Five-tier white window rack with matching pink/purple Instagram books.
  const rx = .65, rw = 1.22, rz = -.36, rd = .28;
  box(white, rx, .14, rz - rd / 2 + .01, rw, 1.52, .02);
  for (const s of [-1, 1]) box(white, rx + s * (rw / 2 - .013), .14, rz, .026, 1.54, rd);
  for (let i = 0; i < 6; i++) box(white, rx, .14 + i * .30, rz, rw, .025, rd);
  const bw = .103, bgap = .005, bRowW = 10 * bw + 9 * bgap, x0 = rx - bRowW / 2 + bw / 2;
  for (let r = 0; r < 5; r++) {
    const yb = .175 + r * .30, bh = .258, zc = -.226;
    for (let c = 0; c < 10; c++) {
      const x = x0 + c * (bw + bgap);
      box('#e8e1d8', x, yb, -.325, bw - .006, bh, .17);
      q('#e59ab4', [x - bw / 2, yb, zc], [x + bw / 2, yb, zc], [x + bw / 2, yb + bh, zc], [x - bw / 2, yb + bh, zc]);
      q('#8176bd', [x - bw / 2, yb + bh * .70, zc + .001], [x + bw / 2, yb + bh * .70, zc + .001],
        [x + bw / 2, yb + bh, zc + .001], [x - bw / 2, yb + bh, zc + .001]);
      q('#f8f5f2', [x - .033, yb + .095, zc + .002], [x + .033, yb + .095, zc + .002],
        [x + .033, yb + .161, zc + .002], [x - .033, yb + .161, zc + .002]);
      q('#d781a9', [x - .018, yb + .116, zc + .003], [x + .018, yb + .116, zc + .003],
        [x + .018, yb + .146, zc + .003], [x - .018, yb + .146, zc + .003]);
      q('#f8f5f2', [x - .011, yb + .123, zc + .004], [x + .011, yb + .123, zc + .004],
        [x + .011, yb + .141, zc + .004], [x - .011, yb + .141, zc + .004]);
      q('#f8f5f2', [x - .018, yb + .101, zc + .004], [x + .018, yb + .101, zc + .004],
        [x + .018, yb + .115, zc + .004], [x - .018, yb + .115, zc + .004]);
      q('#f8f5f2', [x - .030, yb + .219, zc + .002], [x + .030, yb + .219, zc + .002],
        [x + .030, yb + .231, zc + .002], [x - .030, yb + .231, zc + .002]);
    }
  }

  // Wall shelving and book spines.
  function wallShelf(side, zNear, zFar) {
    const xc = side * 1.53, len = zNear - zFar, zc = (zNear + zFar) / 2;
    box('wood:#b48a58', side * 1.675, .08, zc, .025, 2.58, len);
    for (const t of TIERS) box('metal:#ebe7dc', side * 1.54, t, zc, .29, .028, len);
    for (let z = zNear; z >= zFar - .01; z -= len / 7) box('metal:#e2ded2', side * 1.405, .06, z, .038, 2.62, .048);
    box('metal:#e2ded2', side * 1.54, 2.65, zc, .31, .035, len);
    for (let t = 0; t < TIERS.length; t++) {
      const y = TIERS[t] + .031;
      let z = zNear - .035, k = (side < 0 ? 1301 : 7301) + t * 173;
      while (z > zFar + .055) {
        const th = .056 + ((hsh(k) >>> 6) % 10) * .008;
        if (z - th < zFar + .045) break;
        if (((hsh(k) >>> 12) % 11) !== 0) {
          const bh = .168 + ((hsh(k) >>> 18) % 11) * .008;
          box(PAL[(hsh(k) >>> 9) % PAL.length], xc, y, z - th / 2, .20, bh, th - .006);
        }
        z -= th + .008; k++;
      }
    }
    // Hanging white aisle category plates.
    for (const [zz, yy] of [[zNear - 1.05, 2.17], [zNear - 2.20, 2.06], [zNear - 3.45, 2.06], [zNear - 4.70, 2.02]]) {
      if (zz < zFar + .4) continue;
      box(white, side * 1.19, yy - .065, zz, .38, .13, .022);
      rod('metal:#b4b1a8', [side * 1.28, yy + .065, zz], [side * 1.28, 2.46, zz], .007, .007, 4);
      box('#28272a', side * 1.12, yy - .015, zz + .013, .16, .026, .004);
    }
  }
  wallShelf(-1, -1.34, -8.48); wallShelf(1, -.72, -8.48);

  // Rear wall shelving, desk, monitor, counter clutter and trailing plant.
  box('wood:#aa8153', 0, .08, -8.58, 3.30, 2.58, .025);
  for (const t of [.12, .55, .98, 1.41, 1.84, 2.27]) box('metal:#ebe7dc', 0, t, -8.44, 3.32, .028, .28);
  for (const x of [-1.65, -.55, .55, 1.65]) box('metal:#e2ded2', x, .06, -8.30, .045, 2.62, .045);
  for (let b = 0; b < 3; b++) for (let t = 0; t < 6; t++) {
    let x = -1.50 + b * 1.05;
    for (let j = 0; j < 7; j++) {
      const tw = .055 + ((hsh(b * 97 + t * 31 + j) >>> 8) % 6) * .010;
      const bh = .165 + ((hsh(b * 71 + t * 17 + j) >>> 14) % 9) * .008;
      box(PAL[(hsh(b * 53 + t * 23 + j) >>> 4) % PAL.length], x + tw / 2, TIERS[t] + .031, -8.44,
        tw - .007, bh, .20);
      x += tw + .008;
    }
  }
  box('wood:#d8d0bf', .55, 0, -7.85, 1.50, .93, .52);
  box('metal:#efede5', .55, .93, -7.85, 1.56, .05, .56);
  box('metal:#202124', .92, 1.01, -7.83, .48, .33, .05);
  box('glow:#8196a9', .92, 1.05, -7.80, .41, .25, .012);
  box('metal:#c8c6bf', .55, .985, -7.68, .32, .025, .12);
  box('metal:#e8e5dc', .06, 1.0, -7.82, .24, .21, .24);
  for (let j = 0; j < 4; j++) box(PAL[(j * 7 + 3) % PAL.length], -.32, .98 + j * .035, -7.84, .23, .034, .17);
  box('metal:#b4563e', -1.05, 0, -7.62, .26, .26, .26);
  for (let i = 0; i < 10; i++) {
    const a = i * 2.4, r = .22 + .10 * sin(i * 3.1);
    q(['#3e6a36','#54813f','#315831','#789a48'][i % 4],
      [1.34 + r * cos(a) - .05, 2.50 - .16 * (i % 3), -6.15 + r * sin(a)],
      [1.34 + r * cos(a) + .05, 2.50 - .16 * (i % 3), -6.15 + r * sin(a)],
      [1.34 + r * cos(a + .5), 2.66 - .16 * (i % 3), -6.15 + r * sin(a + .5)],
      [1.34 + r * cos(a - .45), 2.64 - .16 * (i % 3), -6.15 + r * sin(a - .45)]);
  }

  // Linear LED battens down the ceiling.
  for (const z of [-2.0, -4.25, -6.5]) {
    box('metal:#d8d5cc', -.18, 3.02, z, .18, .05, 1.34);
    box('glow:#fff7df', -.18, 3.005, z, .11, .022, 1.16);
  }
  box('metal:#dedbd2', .62, 3.03, -1.5, .08, .04, .85);
  box('glow:#fff6dc', .62, 3.018, -1.5, .055, .016, .72);
}
