// Facing the white-brick end of the dining room (Balad 3155698).
const tables = [ // x, z, covers, upholstered
  [-1.84, -8.47, 2], [1.01, -7.76, 4], [1.06, -5.14, 4], [.96, -2.52, 2],
  [-3.61, -4.39, 2], [-3.61, -6.75, 2], [3.55, -4.04, 4, true], [3.55, -6.02, 4, true],
];
const piers = [-2.64, 2.64], common = -11.59;
export const venue = {
  name: 'Beler Cafe', fa: 'بلر کافه',
  // review_photo-286026; poi_photo-3155706, 3155705, 3155704, 3155702, 3155701, 3155700, 3155699, 3155698.
  photos: ['https://balad.ir/p/1GGtgoOanZ184X/gallery'],
  observed: 'Owner-managed بلر کافه listing, 5 m from the pin: first floor of Hotel Bolour, 201 Sepahbod Qarani at Karim Khan. Mirrored black-brick piers, metal ducts, window counter, two rose-chair tables, planted ten-seat plank table under a woven dome, four hanging pots between mirrors, caged bulbs, corner drinks pass and lift lobby.',
  estimated: 'Interior at walking level. Dimensions and window divisions scaled from the furniture; lift return inferred from reflections. Service end shortened, hotel approach replaced by a level opening. Mirrors and window light are static.',
  width: 9.6, depth: 15, entry: -.5, eye: [-1.45, -5.43, -.046], aim: [.39, common],
  solids: [[0, -14.92, 4.8, .08], [-4.7, -7.5, .1, 7.5], [4.7, -7.5, .1, 7.5],
    [-3.08, -.08, 1.72, .08], [2.58, -.08, 2.22, .08], [2.62, -.26, 1.86, .13], [-3.41, -1.57, 1.25, 1.43],
    [-4.53, -6, .18, 3.08], [-4.4, -10.11, .26, .67], [0, common, 1.12, 1.5],
    [0, -14.38, 2.66, .46], [-3.48, -14.45, .87, .3], [4.1, -14.34, .46, .5], [4.05, -11.42, .62, 2.45],
    [3.65, -8.6, 1, .24], [2.64, -9.49, .81, .38], ...piers.map(x => [x, -8.6, .28, .28]),
    ...tables.map(([x, z, n, oak]) => [x, z, n === 2 ? .4 : .63, oak ? .86 : .79])],
};

export function draw(b, sign) {
  const { cos, sin, PI } = Math, sides = [-1, 1];
  const ink = 'metal:#1b1b1d', coal = 'brick:#242831', dark = 'plaster:#21232a', stone = 'stone:#a07b59',
    nut = 'wood:#563220', cherry = 'wood:#914925', oak = 'wood:#ca9156', milk = 'brick:#ede7da',
    steel = 'metal:#b4ad9e', smoke = 'metal:#233037', pane = 'glass:#57717c', white = '#f6f1e6',
    warm = 'glow:#ffdc94', cool = 'glow:#b7ecff', blue = 'glow:#5db9fa', rose = 'fabric:#ba7663';
  const box = (...args) => b.box(...args), rod = (k, a, c, r, n = 4) => b.rod(k, a, c, r, r, n);
  const spot = (x, y, z, light = warm) => b.lathe(light, x, z, y, [[.056, .005], [.056, -.008], [0, -.008]], 8);

  // Staggered honey floorboards and the cut through the hotel at the service end.
  box(nut, 0, -.129, -7.5, 9.6, .12, 15);
  const strips = [oak, 'wood:#c58b52', 'wood:#d09a61', 'wood:#ba804a', 'wood:#cb955e'];
  for (let j = 0; j < 75; j++) for (let a = -4.8 - j * .72 % 2.1; a < 4.8; a += 2.1) {
    const l = Math.max(a, -4.8), r = Math.min(a + 2.1, 4.8);
    if (r - l > .006) b.floor(strips[(j * 3 + Math.round(25 + 4 * a)) % 5], (l + r) / 2, -.1 - j * .2, r - l - .003, .197, 0);
  }
  box(coal, -3.08, -.01, -.08, 3.44, 3.21, .16); box(coal, 2.58, -.01, -.08, 4.44, 3.21, .16);
  box(coal, -.5, 2.48, -.08, 1.72, .72, .16);
  // Staggered relief and brass cylinders seen beyond the bar in 3155705.
  box(ink, 3.4, .94, -.191, 2.07, 1.43, .068); box(ink, 1.421, .89, -.191, 1.16, 1.12, .068);
  for (let i = 0; i < 9; i++) for (let j = i % 2; j < 8; j += 2)
    box(dark, 2.59 + i * .203, 1.029 + j * .156, -.252, .202, .153, .066);
  for (let i = 0; i < 4; i++) b.disc('metal:#c59b63', 1.063 + i * .234, -.289, .91, .073, .073, .526, 8);
  box(stone, 1.421, .854, -.273, 1.24, .056, .253);
  box(milk, 0, 0, -14.92, 9.6, 3.2, .16);
  box(coal, -4.72, 0, -4.75, .16, 3.2, 9.18); box(milk, -4.72, 0, -12.09, .16, 3.2, 5.5);
  box(stone, -4.62, 0, -7.5, .05, .2, 14.66);
  for (const [z, d] of [[-1.67, 3.02], [-10.65, 8.38]]) {
    box(ink, 4.72, 0, z, .16, .77, d); box(nut, 4.72, 2.64, z, .16, .56, d);
    box('glow:#c4e4f6', 4.784, .77, z, .03, 1.87, d);
    box('glass:#a8cee1', 4.745, .77, z, .014, 1.87, d);
    const n = d > 4 ? 10 : 4;
    for (let i = 1; i < n; i += 2) for (const y of [.89, 1.96]) {
      const v = z - d / 2 + i * d / n + .28;
      box('glow:#a0c9df', 4.759, y, v, .008, .574, .87);
      box('glow:#c4e4f6', 4.753, y, v, .003, .574, .022);
    }
    for (let i = 0; i <= n; i++) {
      const v = z + (i / n - .5) * d;
      box(steel, 4.696, .75, v, .082, 1.9, i % 2 ? .037 : .069);
      if (i % 2) box(ink, 4.641, 1.44, v, .03, .14, .018);
    }
    box(steel, 4.66, .73, z, .13, .046, d); box(warm, 4.59, .757, z, .018, .014, d);
  }
  box(coal, 4.72, 0, -4.82, .16, 3.2, 3.28);
  // Deep dark mirror frames with a return of window light on the silvered glass.
  function mirror(x, z, w, side) {
    const face = (k, u, y, v, a, h, d) => side ? box(k, x + v * side, y, z + u, d, h, a) : box(k, x + u, y, z + v, a, h, d);
    face(coal, 0, .87, .04, w + .37, 1.61, .095);
    face(smoke, 0, 1.04, .1, w, 1.23, .03);
    face(ink, 0, 1.06, .12, w - .03, .38, .011);
    for (let i = 0; i < 4; i++) face(i % 2 ? 'metal:#53605f' : 'metal:#665345', (.15 + i * .08) * w, 1.1, .133, .058 * w, .94, .012);
    face(ink, 0, 1.141, .146, w, .033, .01); face(steel, 0, 2.232, .146, w, .012, .012);
    face(pane, 0, 1.04, .16, w, 1.23, .006);
  }
  mirror(-.18, -14.84, 3, 0); mirror(4.64, -4.82, 2.56, -1);
  b.lathe(nut, -.851, -14.71, 1.765, [[.34, 0], [.317, .15], [.22, .294], [0, .365]], 16, .025);
  b.ball('#edbd72', -.851, 1.908, -14.694, .114, .114, .004, 10);
  box(ink, -.851, 2.122, -14.706, .015, .116, .01);
  for (const z of [-4.05, -8.1]) mirror(-4.64, z, 1.43, 1);
  box(ink, 4.538, 2.39, -4.82, .24, .298, 1.32);
  for (let i = 0; i < 4; i++) box(smoke, 4.409, 2.42 + i * .022, -4.82, .02, .012, 1.22);
  for (const x of piers) {
    box(stone, x, 0, -8.6, .55, .25, .55); box(coal, x, .25, -8.6, .52, 2.6, .52);
    box(smoke, x, .91, -8.6, .528, 1.15, .528);
    for (const s of sides) {
      box(ink, x, .918, -8.6 + s * .266, .52, .32, .006);
      box('metal:#75614a', x + .137 * s, .96, -8.6 + s * .267, .036, .98, .005);
      box(pane, x, .915, -8.6 + s * .274, .52, 1.135, .006);
      box(pane, x + s * .272, .915, -8.6, .006, 1.135, .526);
    }
    box(coal, x, 0, -14.62, .5, 2.83, .43);
  }

  // Open grid with offset wood panels, brown drop beams, and the stepped white tray.
  box('brick:#19191c', 0, 3.2, -7.5, 9.6, .14, 15);
  box(nut, 0, 2.8, -8.6, 9.32, .4, .58); box(dark, 0, 2.8, -.41, 9.32, .4, .5);
  for (let i = -5; i <= 5; i++) box(smoke, i * .64, 3.121, -4.5, .024, .044, 7.64);
  for (let j = 0; j < 10; j++) {
    box(smoke, 0, 3.106, -1 - .76 * j, 6.4, .032, .022);
    for (const i of [-4, 0, 3]) box(nut, (i + j % 3 - .5) * .64, 3.066, -1 - .76 * j, .54, .04, .75);
  }
  for (const s of sides) {
    box(nut, s * 3.92, 2.78, -4.48, 1.45, .42, 7.67);
    box(dark, s * 3.61, 2.78, -11.865, 2.1, .42, 5.95);
    box(dark, 0, 2.78, common + s * 2.33, 5.12, .42, .66);
    box(dark, s * 2.315, 2.97, common, .49, .23, 4);
    for (let j = 0; j < 9; j++) spot(s * 4.12, 2.78, -1 - .86 * j, j % 2 ? warm : cool);
    for (let i = -1; i <= 1; i++) {
      spot(s * 1.06, 3.013, common + i * .88);
      spot(s * 3.44, 2.78, common + i * 1.75, i ? cool : warm);
    }
    spot(0, 3.013, common + s * .88);
  }
  for (let i = -4; i <= 4; i++) spot(i, 2.8, -8.6, i % 2 ? warm : cool);
  box(dark, 0, 2.78, -14.546, 5.12, .42, .59);
  box('plaster:#efe2cc', 0, 3.12, common, 4.14, .08, 4);
  box('plaster:#e1c8a9', 0, 3.013, common, 2.38, .108, 2.05);
  box(dark, 0, 2.89, common, 1.92, .125, 1.53);

  // Segmented galvanised air trunk. Elbows turn across the room, then down the casements.
  const duct = 'metal:#a29988', bend = (x, z, a) => [x + .42 * cos(a), 2.65, z + .42 * sin(a)];
  const route = [[-2.61, 2.65, -.19], ...Array.from({ length: 6 }, (_, i) => bend(-2.19, -7.29, PI + PI * i / 10)),
    ...Array.from({ length: 6 }, (_, i) => bend(3.84, -8.13, PI / 2 - PI * i / 10)), [4.26, 2.65, -14.84]];
  route.slice(1).forEach((c, i) => {
    const a = route[i], length = Math.hypot(c[0] - a[0], c[2] - a[2]);
    const at = d => a.map((v, j) => v + d * (c[j] - v) / length);
    rod(duct, a, c, .164, 14);
    for (let d = 0; d < length - .036; d += 1.22) rod(steel, at(d), at(d + .026), .17, 14);
  });
  for (const [x, z, u, v] of [[-2.61, -3.4, 1, 0], [-2.61, -6, 1, 0], [.2, -7.71, 0, 1], [2.89, -7.71, 0, 1],
    [4.26, -10.4, -1, 0], [4.26, -13.64, -1, 0]]) {
    const p = t => [x + t * u, 2.65 - .8 * t, z + t * v];
    rod(duct, p(.07), p(.196), .114, 12); rod(steel, p(.187), p(.21), .13, 12);
    b.rod(ink, p(.204), p(.216), .105, 0, 12);
  }

  // Ribbed wicker bell. Narrow separate wefts leave the opal globe visible through the weave.
  rod(ink, [0, 2.08, common], [0, 2.89, common], .009);
  b.ball('glow:#fff1c4', 0, 2.095, common, .151, .151, .151, 14);
  const hoop = t => [.456 * cos(t), .52 * sin(t)];
  for (let i = 0; i < 36; i++) b.lathe(i % 3 ? 'wood:#ac6535' : cherry, 0, common, 1.853,
    [hoop(i * .0435), hoop(i * .0435 + (i ? .019 : .041))], 24);
  for (let i = 0; i < 16; i++) {
    const rib = (j, t) => [.46 * cos(j) * cos(t), 1.853 + .526 * sin(j), common + .46 * cos(j) * sin(t)];
    const t = i * PI / 8;
    for (let j = 0; j < 9; j++) b.quad(nut, rib(j * .174, t), rib(j * .174, t + .024),
      rib((j + 1) * .174, t + .024), rib((j + 1) * .174, t));
  }

  // Rosettes: folded blades, pale midribs and drooping tips on the big communal plant.
  function leaves(x, y, z, r, count) {
    for (let i = 0; i < count; i++) {
      const a = i * 2.4 + z, l = r * (.86 + .14 * sin(7 * i)), h = r * (.47 + .28 * cos(i * 5));
      const p = (t, u, v) => [x + l * (t * cos(a) - u * sin(a)), y + h * v, z + l * (t * sin(a) + u * cos(a))];
      const k = ['#408233', '#578e35', '#326832', '#7ba72e'][i % 4];
      for (const s of sides) {
        if (r > .4) {
          const ridge = [[0, 0, 0], [.32, .195, .81], [.53, .24, 1], [.76, .163, .85], [.96, .039, .4]];
          for (let j = 1; j < ridge.length; j++) {
            const [u, w, v] = ridge[j - 1], [t, g, f] = ridge[j];
            b.quad(s > 0 ? '#558c38' : k, p(u, 0, v), p(u, w * s, v * .86), p(t, g * s, f * .86), p(t, 0, f));
            b.quad('#bdd173', p(u, 0, v + .012), p(t, 0, f + .012), p(t, .007 * s, f + .012), p(u, .007 * s, v + .012));
          }
        } else {
          b.quad(k, p(0, 0, 0), p(.4, .19 * s, .88), p(.76, .152 * s, .74), p(.53, 0, 1));
          b.quad(s > 0 ? '#558c38' : k, p(.53, 0, 1), p(.76, .152 * s, .74), p(1, 0, .36), p(.8, 0, .84));
        }
      }
    }
  }
  // Folded napkins in black triangular holders.
  function fan(x, y, z) {
    for (const s of sides) {
      const p = (u, h, v) => [x + s * u, y + h, z + v];
      b.quad(white, p(0, 0, -.024), p(.047, 0, -.024), p(.084, .115, -.014), p(-.018, .095, .015));
      b.quad(white, p(0, 0, .021), p(.036, 0, .01), p(.041, .125, .021), p(-.013, .108, .018));
      b.quad(ink, p(-.064, 0, .032 * s), p(.064, 0, .032 * s), p(.003, .083, .032 * s), p(-.003, .083, .032 * s));
    }
  }
  // Local v points to the back of a chair. Three distinct frames: bentwood X, straight steel, oak arms.
  function chair(x, z, s, across = false, kind = 'x', h = .46) {
    const p = (u, y, v) => [x + (across ? v * s : u), y, z + (across ? u : v * s)];
    const part = (k, u, y, v, w, dy, d) => box(k, ...p(u, y, v), across ? d : w, dy, across ? w : d);
    const soft = kind === 'arm', straight = kind === 'rail';
    for (const i of sides) {
      if (soft || straight) {
        const k = soft ? oak : ink, t = soft ? .039 : .022;
        part(k, .196 * i, 0, -.18, t, soft ? .66 : h, t);
        part(k, .196 * i, 0, .18, t, h + .335, t);
        if (soft) part(k, .196 * i, .64, 0, t, .029, .4);
      } else {
        for (const j of sides) rod(ink, p(.193 * i, 0, .19 * j), p(.162 * i, h - .02, .153 * j), .017);
        rod(ink, p(.162 * i, h - .035, .153), p(.208 * i, h + .36, .17), .016);
        b.quad(ink, p(.16 * i, h, .16), p(.16 * i, h + .04, .16), p(-.197 * i, h + .37, .168), p(-.197 * i, h + .33, .168));
        for (const j of sides) rod(ink, p(.174 * i, h - .17, .167 * j), p(.166 * i, h - .02, 0), .009, 3);
      }
    }
    if (soft || straight) {
      part(soft ? rose : cherry, 0, h - (soft ? .08 : .036), 0, .401, soft ? .08 : .036, .396);
      part(soft ? rose : cherry, 0, h + .183, .175, .392, .15, soft ? .073 : .024);
      part(soft ? oak : ink, 0, h + .299, .205, .424, .032, .026);
      if (straight) part(ink, 0, .19, -.18, .4, .018, .018);
    } else {
      b.disc('wood:#753e24', x, z, h - .041, .221, .211, .041, 10);
      const bow = (j, t, d = 0) => p(j * .117, h + .308 + t + .009 * j * j, .243 - .018 * j * j - d);
      for (let j = -2; j < 2; j++) {
        for (const d of [0, .021]) b.quad(cherry, bow(j, 0, d), bow(j + 1, 0, d), bow(j + 1, .072, d), bow(j, .072, d));
        b.quad('wood:#b76539', bow(j, .072), bow(j + 1, .072), bow(j + 1, .072, .021), bow(j, .072, .021));
      }
      for (const t of sides) b.rod(steel, bow(t * 1.67, .038, -.008), bow(t * 1.67, .038, -.014), .011, 0, 5);
    }
  }
  function table(x, z, w, d, k, y) {
    box(k, x, y - .036, z, w, .036, d);
    for (const s of sides) for (const t of sides) {
      const p = (h, f) => [x + s * (w / 2 - f), h, z + t * (d / 2 - f)];
      b.rod(k === oak ? oak : ink, p(0, .037), p(y - .033, .075), .025, .04, 4);
    }
  }
  for (const [x, z, n, soft] of tables) {
    const w = n > 2 ? 1.22 : .8;
    table(x, z, w, .79, soft ? oak : 'metal:#42474a', .75);
    if (soft) box('wood:#9e6028', x, .75, z, w - .03, .012, .76);
    for (const s of sides) for (let i = 0; i < n / 2; i++)
      chair(x + (i - (n - 2) / 4) * .56, z + s * (soft ? .583 : .526), s, false, soft ? 'arm' : 'x');
    fan(x + w * .348, soft ? .763 : .751, z - .29);
    b.floor(ink, x - w * .5 + .058, z + .34, .066, .067, soft ? .764 : .752);
  }
  table(2.64, -9.49, .77, .75, 'metal:#42474a', .75);
  for (const s of sides) chair(2.64 + s * .53, -9.49, s, true);
  fan(2.64, .751, -9.22);
  table(0, common, 1.47, 2.18, ink, .812);
  for (let j = 0; j < 20; j++) box(j % 3 ? 'wood:#e4b372' : 'wood:#d8a361', 0, .812, common - 1.0355 + j * .109, 1.47, .035, .106);
  b.floor('glass:#ffedc5', 0, common, 1.47, 2.18, .851);
  for (const s of sides) {
    for (const j of [-1, 0, 1]) chair(s * .88, common + j * .59, s, true, 'rail', .548);
    for (const t of sides) {
      chair(.255 * t, common + s * 1.245, s, false, 'rail', .548);
      b.floor(ink, s * .681, common + t * 1.02, .062, .083, .854);
    }
    fan(0, .855, common + s * .84);
  }
  b.disc(ink, 0, common, .854, .191, .191, .048, 12); leaves(0, .899, common, .646, 18);

  // Window work ledge, black planter return, floor-standing cooler and tall mirrored back bar.
  box(ink, 4.28, 0, -11.36, .71, .76, 4.94); box(nut, 4.22, .76, -11.36, .82, .043, 4.94);
  box(ink, 3.68, 0, -8.6, 1.57, .81, .41);
  for (let i = 0; i < 5; i++) chair(3.642, -13.25 + .77 * i, -1, true, 'x', .53);
  for (let i = 0; i < 14; i++) leaves(4.462, .809, -13.58 + i * .35, .218, 7);
  for (let i = 0; i < 4; i++) leaves(3.15 + i * .347, .81, -8.6, .23, 7);
  box(white, 4.03, 0, -14.42, .81, 2.03, .47);
  box(steel, 4.03, 1.05, -14.175, .209, .363, .021);
  for (let i = 0; i < 7; i++) box('#c6c5bc', 4.03, 1.63 + i * .047, -14.18, .702, .017, .015);
  box(ink, -.83, .98, -14.41, 6.86, .049, .48); box(oak, -.83, 1.03, -14.41, 6.88, .022, .49);
  for (const x of [-4.18, -2.48, 0, 2.48]) box(ink, x, 0, -14.21, .044, .98, .044);
  b.lathe(white, -3.76, -14.383, 1.053, [[.108, 0], [.14, .234]], 12);
  for (let i = 0; i < 6; i++) {
    const tip = [-3.76 + .298 * cos(i), 1.766 + .193 * sin(i), -14.38 + .133 * sin(i)];
    rod('#326832', [-3.76, 1.26, -14.38], tip, .009); leaves(...tip, .163, 5);
  }
  for (const x of [-1.55, -.89, -.23, .43]) chair(x, -13.984, 1, false, 'rail', .736);
  b.lathe(stone, 1.94, -14.42, 1.052, [[.06, 0], [.1, .053], [.034, .096], [.021, .16]], 10);
  b.lathe(warm, 1.94, -14.42, 1.18, [[.143, 0], [.069, .164]], 12);

  // Pass, illuminated glassware and refrigerator, next to the reflected plant wall.
  box(dark, -3.4, 0, -2.555, 2.45, .945, .68); box(stone, -3.4, .945, -2.555, 2.49, .044, .724);
  box(dark, -3.4, 2.13, -2.55, 2.49, .68, .69); box(coal, -2.39, 0, -2.6, .451, 2.81, .8);
  box(smoke, -2.39, .87, -3.012, .398, 1.03, .026);
  for (let j = 0; j < 5; j++) {
    const x = -4.398 + j * .437;
    box(smoke, x, .08, -2.902, .415, .842, .028); box(smoke, x, 2.147, -2.902, .415, .58, .028);
  }
  box(ink, -3.56, 0, -1.16, 2.08, 2.22, .58); box(blue, -4.197, .994, -1.466, .531, .99, .032);
  for (let j = 0; j < 3; j++) {
    box(steel, -3.544, 1.09 + j * .314, -1.62, 1.78, .023, .34);
    for (let i = 0; i < 8; i++) b.lathe(j % 2 ? pane : 'metal:#89b6c8', -3.824 + .145 * i, -1.652,
      1.115 + j * .314, [[.034, 0], [.049, .14]], 7);
  }
  box(blue, -3.24, 2.058, -1.587, 1.23, .028, .072);
  box(ink, -4.227, .991, -2.496, .566, 1.029, .536);
  box(blue, -4.227, 1.033, -2.771, .449, .928, .02);
  for (let i = 0; i < 4; i++) box(steel, -4.227, 1.174 + i * .207, -2.79, .448, .016, .032);
  box(pane, -4.227, 1.033, -2.813, .449, .928, .01);
  for (let j = 0; j < 4; j++) b.lathe(white, -3.79 + j * .155, -2.544, .989,
    [[.035, 0], [.052, .083], [.044, .08], [.032, .01]], 8);
  box(dark, -4.6, .86, -6.06, .12, 1.7, 1.68);
  for (let i = -2; i <= 2; i++) {
    box(ink, -4.515, .96, -6.06 + i * .386, .042, 1.47, .026);
    box(ink, -4.515, 1.69 + i * .367, -6.06, .042, .027, 1.56);
    b.ball(warm, -4.475, 1.11 + (i + 2) * .257, -6.06 + (i * 3 % 4) * .175, .042, .052, .042, 5);
  }
  box(oak, -4.42, .951, -6.06, .404, .032, 1.66); box(warm, -4.398, 2.406, -6.06, .026, .019, 1.59);
  for (let i = 0; i < 4; i++) {
    const z = -6.63 + i * .38;
    for (const s of sides) rod(white, [-4.398, 2.41, z], [-4.398, 1.864, z + s * .112], .005);
    b.lathe(white, -4.398, z, 1.737, [[.082, 0], [.112, .117], [.124, .126]], 9);
    leaves(-4.398, 1.863, z, .162, 9);
  }
  for (const s of sides) for (const t of sides) {
    box(oak, -3.68 + s * .164, 2.294 + t * .114, -6.06, .023, .023, 1.24);
    box(ink, -3.68 + s * .164, 2.18, -6.06 + .603 * t, .026, .244, .026);
    box(ink, -3.68, 2.294 + s * .114, -6.06 + .603 * t, .346, .023, .023);
  }
  for (const s of sides) rod(ink, [-3.68, 2.424, -6.06 + s * .38], [-3.68, 2.8, -6.06 + s * .38], .008);
  box(ink, -3.68, 2.391, -6.06, .085, .042, 1.1);
  for (let j = 0; j < 6; j++) {
    const z = -6.535 + .19 * j;
    b.disc(ink, -3.68, z, 2.31, .035, .035, .089, 6);
    b.ball(warm, -3.68, 2.273, z, .05, .066, .05, 6);
  }
  // Stainless lift and the tall leaves glimpsed at the white return.
  box(steel, -4.575, 0, -12.17, .14, 2.285, 1.39);
  for (const s of sides) box('metal:#898b88', -4.487, .01, -12.17 + s * .267, .044, 2.027, .522);
  box(ink, -4.478, 1.03, -11.552, .063, .325, .067); box(warm, -4.44, 1.22, -11.552, .023, .039, .04);
  // Small blocks of colour in the lobby picture and its four-light suspended cage.
  box(ink, -4.59, .85, -10.57, .091, 1.31, .998); box('fabric:#833336', -4.54, .878, -10.57, .015, 1.253, .943);
  for (let i = 0; i < 27; i++) {
    const z = -10.913 + (i % 6) * .137, y = 1.028 + .208 * Math.floor(i / 6), x = -4.529 + .002 * i;
    b.quad(['#d87331', '#77372a', '#f4c888', '#474157', '#bf4630', '#ddb899', '#302c39'][i % 7],
      [x, y - .12, z - .084], [x, y - .097, z + .099], [x, y + .134, z + .111], [x, y + .081, z - .122]);
  }
  for (const s of sides) {
    box(ink, -3.89, 2.47, -10.57 + s * .173, .022, .319, .023);
    for (const t of sides) {
      box(ink, -3.89 + s * .114, 2.337 + t * .124, -10.57, .014, .014, .758);
      box(ink, -3.89 + s * .114, 2.212, -10.57 + t * .372, .014, .264, .014);
      box(ink, -3.89, 2.337 + t * .124, -10.57 + s * .372, .218, .014, .014);
    }
  }
  box(ink, -3.89, 2.447, -10.57, .06, .038, .74);
  for (let j = 0; j < 4; j++) {
    const z = -10.82 + j * .166;
    b.disc(ink, -3.89, z, 2.391, .028, .028, .061, 6);
    b.lathe(warm, -3.89, z, 2.254, [[0, 0], [.024 + .012 * j, .046], [.018, .14]], 8);
  }
  box(ink, -4.39, 0, -10.11, .468, .6, 1.26);
  for (let i = 0; i < 23; i++) {
    const z = -10.65 + i * .049, x = -4.4 + sin(i) * .117;
    b.quad(i % 3 ? '#326832' : '#7ba72e', [x, .59, z], [x, .59, z + .054],
      [x + .134 * sin(i * 2), 1.26 + .24 * cos(i), z + .12], [x, 1, z - .031]);
  }
}
