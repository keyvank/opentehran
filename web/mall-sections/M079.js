export const section = {
  title: 'Fifth-floor food court · pizza table and window booths',
  fa: 'فودکورت طبقهٔ پنجم گالریا؛ میز پیتزا و نیمکت‌های کنار پنجره',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/ei_1624888676755.jpg', // Balad poi_photo-352746, table looking across the court
    'https://cdn.balad.ir/crowd-images/all/original/ei_1622452438245.jpg', // poi_photo-336553, May 2021 floor directory
    'https://cdn.balad.ir/crowd-images/all/original/3f29070a25c6407ba3bdc6ca982a4d5c-IMG_20220908_114048.jpg', // poi_photo-1171982, column trim
  ],
  observed: 'Two pizzas on white plates, a walnut-coloured rail with four splats and two dark bolts, cream fluted piers, high dark booths, planting and a gold cord. Beside the counter is a perforated shutter with a black and white mark. The directory puts the food court on five.',
  estimated: 'Table supports and chair seat are below the photo crop. Bay depths, booth spacing, window returns and ceiling extent are estimated. Counter graphics and the partly hidden shutter lettering are simplified; no vendor identified.',
  camera: [-.13, 1.53, 1.4], target: [0, 1.27, 0],
};

const steel = 'metal:#23252a', oak = 'wood:#88472e', brass = 'metal:#d4a654', ivory = 'stone:#f2eade';
const { sin, cos, PI } = Math;

function place(b, z, pepperoni) {
  const white = '#fffaf2', at = (a, r, h) => [r * cos(a), h, z + r * sin(a)];
  b.disc('#694732', -.004, z, .751, .179, .179, .001, 44);
  b.lathe(white, 0, z, .752, [[.11, 0], [.163, .01], [.182, .019], [.18, .023], [.158, .016], [.12, .009], [0, .009]], 44);
  b.disc('#aa3a1c', 0, z, .761, .146, .146, .013, 40);
  b.disc('#f3af4e', 0, z, .774, .134, .134, .002, 40);
  // Rolled, blistered crust. The inner and outer edges undulate together.
  const rim = (i, j) => {
    const a = i * PI / 24, h = .033 + .005 * sin(7 * a) + .003 * cos(13 * a);
    return at(a, [.128, .138, .154, .16, .155, .125][j] + .003 * sin(5 * a), .764 + h * [.28, .9, 1, .6, .18, 0][j]);
  };
  for (let i = 0; i < 48; i++) {
    for (let j = 0; j < 5; j++) b.quad(['#ce6926', '#eda74c', '#efbe7a', '#f3c98d', '#a76437'][j],
      rim(i, j), rim(i + 1, j), rim(i + 1, j + 1), rim(i, j + 1));
    if (i % 3) {
      const [x,y,u] = rim(i, i % 2 + 1);
      b.rod(i % 5 ? '#9a4f20' : '#452118', [x,y-.001,u], [x+.002,y+.003,u], .004 + .002 * (i % 4), .0005, 6);
    }
  }
  for (let i = 0; i < 19; i++) {
    const a = i * 2.4, r = .025 * Math.sqrt(i), x = r * cos(a), u = z + r * sin(a), y = .776 + (i % 4) * .0009;
    const rx = .025 + .005 * sin(i), rz = .023 + .006 * cos(a);
    b.disc(pepperoni ? '#a22d1e' : '#fbce73', x, u, .775, rx, rz, y - .773, 10);
    b.disc(pepperoni ? '#c4442e' : '#ffe6ad', x, u, y + .002, rx - .003, rz - .003, .001, 9);
    for (let j = 0; j < 3; j++) b.rod(pepperoni ? '#ea8360' : '#b86825',
      [x + .012 * cos(a+j), y + .0031, u + .01 * sin(a+j)], [x, y + .0039, u], .002 * (j+1), 0, 5);
    if (!pepperoni && i % 3 === 1) b.quad('#31461e', at(a, r - .02, .783), at(a + .12, r, .785),
      at(a, r + .02, .783), at(a - .13, r, .789));
  }
}

function table(b) {
  b.disc('stone:#bba58c', 0, -.05, .001, .64, .51, .001, 24);
  b.lathe(steel, 0, 0, .002, [[.29, 0], [.28, .018], [.06, .045], [.046, .085], [.046, .65], [.17, .706]], 24);
  b.box('wood:#71412b', 0, .705, 0, 1.2, .041, .9);
  b.box('wood:#ae7856', 0, .746, 0, 1.194, .005, .894);
  b.box('metal:#ae976e', -.553, .751, -.403, .09, .002, .09);
  for (const x of [-.58, -.526]) b.disc(steel, x, -.426, .753, .004, .004, .001, 7);
  place(b, -.205, true);
  place(b, .205, false);
  b.box(oak, 0, .43, -.56, .42, .037, .39);
  for (const x of [-1, 1]) {
    for (const s of [-1, 1]) b.rod(steel, [.197 * x, .002, -.56 + .2 * s], [.166 * x, .43, -.56 + .16 * s], .011, .017);
    b.rod(steel, [.166 * x, .43, -.72], [.195 * x, .89, -.733], .016, .014);
    for (const u of [.035, .102]) b.rod(oak, [x * u * .8, .45, -.74], [x * u, .887, -.772 + u * .1], .016, .016, 4);
    b.ball(steel, .18 * x, .887, -.722, .008, .008, .007, 6);
  }
  // Bevelled rail bent in plan, slightly lifted at the two ends.
  const profile = [[-.014, -.028], [-.008, -.035], [.008, -.035], [.014, -.028], [.014, .028], [.008, .035], [-.008, .035], [-.014, .028]];
  const rail = (t, j) => [.232 * t, .872 + .022 * t * t + profile[j % 8][1], -.775 + .062 * t * t + profile[j % 8][0]];
  for (let i = -8; i < 8; i++) for (let j = 0; j < 8; j++)
    b.quad(j === 4 ? 'wood:#b66c43' : oak, rail(i / 8, j), rail((i + 1) / 8, j), rail((i + 1) / 8, j + 1), rail(i / 8, j + 1));
  for (const s of [-1, 1]) b.ball(oak, .232 * s, .894, -.713, .016, .035, .014, 8);
}

function booths(b) {
  const navy = 'fabric:#182337', piping = 'fabric:#37445a';
  for (const d of [-1, 1]) {
    const z = -3.1 + d * .94;
    b.floor('stone:#b69c81', 2.65 + d * .23, z - d * .23, 3.5, .74, .002);
    b.floor('stone:#816e60', 2.65 + d * .23, z - d * .23, 3.31, .62, .003);
    for (let i = 0; i < 3; i++) {
      const x = 1.55 + i * 1.1 + d * .23;
      for (const s of [-1, 1]) b.box(steel, x + .44 * s, .003, z - .21 * d, .065, .14, .44);
      b.box(navy, x, .12, z - d * .23, 1.093, .32, .64);
      b.box(navy, x, .16, z, 1.093, .97, .175);
      for (const y of [.185, 1.105]) b.rod(piping, [x - .544, y, z + d * .084], [x + .544, y, z + d * .084], .007);
      for (const s of [-1, 1]) b.rod(piping, [x + s * .528, .185, z + d * .085], [x + s * .528, 1.105, z + d * .085], .006);
      b.box('fabric:#24324a', x, .44, z - d * .13, 1.075, .632, .095);
    }
  }
  for (const x of [1.84, 3.46]) {
    b.disc(steel, x, -3.1, 0, .21, .21, .03);
    b.disc(steel, x, -3.1, .03, .04, .04, .68);
    b.box(oak, x, .71, -3.1, 1.24, .047, .73);
  }
  b.box(steel, 2.42, .06, -4.25, 3.3, 1.08, .24);
  for (let i = 0; i < 90; i++) {
    const x = .82 + i * .036, u = -4.25 + .09 * cos(i * 3);
    b.rod(['#286344', '#5a893e', '#214633'][i % 3], [x, 1.14, u], [x + .09 * sin(i), 1.28 + .07 * cos(i), u + .08 * sin(i * 4)], .056, .005, 4);
  }
  for (const [x, z] of [[.76, -3.9], [1.13, -2.11]]) {
    b.lathe(brass, x, z, .004, [[.131, 0], [.12, .018], [.034, .051], [.018, .079], [.018, .891], [.035, .938]], 14);
    b.ball(brass, x, .96, z, .044);
  }
  const cord = t => [.76 + .37 * t, .9 - 1.45 * t * (1 - t), -3.9 + 1.79 * t];
  for (let i = 0; i < 16; i++) b.rod('fabric:#d9b469', cord(i / 16), cord((i + 1) / 16), .016);
}

function frontage(b) {
  const badge = (key, x, y, z, r) => b.rod(key, [x, y, z], [x, y, z + .018], r, 0, 16);
  // White roller grille and the visible strokes of the plaque, not a guessed tenant.
  b.box('metal:#9d9c97', -1.08, 0, -5.68, 3.42, 2.65, .12);
  for (const x of [-2.77, .61]) b.box('metal:#c3bdb3', x, 0, -5.585, .07, 2.64, .135);
  for (let j = 0; j < 29; j++) {
    const y = .018 + j * .09;
    b.box('metal:#eeeae4', -1.08, y, -5.6, 3.34, .088, .042);
    if (j > 1 && j < 28) for (let i = 0; i < 27; i++) {
      const x = -2.6 + i * .115;
      b.quad('#575958', [x, y + .03, -5.577], [x + .057, y + .03, -5.577], [x + .057, y + .06, -5.577], [x, y + .06, -5.577]);
    }
  }
  b.box(steel, -1.08, 1.075, -5.546, 1.43, .844, .055);
  for (const points of [[[-.62,.08],[-.57,.026],[-.51,.03],[-.37,.14],[-.2,-.07],[-.08,.1],[0,.02]], [[-.34,.28],[-.1,.28]],
    [[.06,.02],[.06,.2]], [[.16,.02],[.16,.31]], [[.24,.19],[.26,.29],[.4,.29],[.51,.27],[.6,.19],[.64,.07]],
    [[-.27,-.19],[-.31,-.15],[-.38,-.16],[-.42,-.22],[-.42,-.29],[-.38,-.34],[-.32,-.34],[-.28,-.31]]]) {
    const p = ([u,v]) => [u - 1.08, 1.5 + v, -5.508], r = points[0][1] < 0 ? .022 : .05;
    for (const [x,y] of points) badge('#fffdf3', x - 1.08, 1.5 + y, -5.493, r);
    for (let i = 1; i < points.length; i++) b.rod('#fffdf3', p(points[i - 1]), p(points[i]), r, r, 8);
  }
  b.ball(ivory, -1.09, 1.78, -5.493, .05, .05, .023, 7);
  b.box(steel, -4.9, 0, -6.26, 4.2, 2.65, .11);
  b.box(steel, -4.9, 0, -5.78, 4.2, 1.03, .72);
  b.box('metal:#454246', -4.9, 1.03, -5.75, 4.21, .085, .81);
  b.box('glow:#d6faff', -4.91, 1.115, -6.12, 2.35, .76, .07);
  for (let i = 0; i < 12; i++) b.lathe(i % 2 ? '#629492' : '#947345', -5.9 + i * .18, -5.92, 1.12,
    [[.056,0],[.056,.21],[.023,.254],[.023,.3]], 7);
  b.box('glass:#89cddc', -4.91, 1.12, -5.68, 2.35, .76, .022);
  for (const x of [-6.09, -4.91, -3.73]) b.box('metal:#b0aea2', x, 1.12, -5.64, .037, .76, .042);
  for (const y of [1.13,1.75,1.88]) b.box('metal:#7c8286', -4.91, y, -5.63, 2.405, .034, .065);
  for (const x of [-5.47, -3.97]) {
    b.disc(steel, x, -5.49, 2.08, .012, .012, .58, 7);
    b.lathe('metal:#594632', x, -5.49, 1.86, [[.24, 0], [.22, .078], [.048, .214], [.015, .235]], 16);
    b.disc('glow:#fff4c9', x, -5.49, 1.855, .218, .218, .008);
    b.box('metal:#ad9e89', x, .154, -5.411, 1.38, .72, .03);
    b.box('#3c3631', x, .18, -5.39, 1.32, .67, .022);
    for (let i = 0; i < 15; i++) badge(['#cd944a','#989665','#ded5b4'][i % 3], x + .395 * cos(i * .51), .5 + .136 * sin(i * 2.1), -5.37, .1 + .044 * sin(i));
  }
  b.box(steel, -3.25, 1.56, -6, .656, .81, .38);
  b.box('glow:#349bda', -3.25, 1.615, -5.803, .565, .701, .024);
  b.ball('#f5edca', -3.25, 1.98, -5.782, .164, .21, .016);
  for (let i = 0; i < 5; i++) b.ball(i % 2 ? '#69834b' : '#b74425', -3.25 + .07 * sin(i), 2 + .085 * cos(i), -5.769, .069, .057, .013, 6);
  for (let i = 0; i < 3; i++) b.box(i % 2 ? 'wood:#9f5536' : 'wood:#b46e45', .99 + .633 * i, 0, -5.73, .625, 2.65, .16);
  b.box('glow:#d7eef6', 4.26, 0, -5.87, 3.44, 2.65, .08);
  b.box('glass:#a0b9c9', 4.26, 0, -5.74, 3.44, 2.65, .025);
  for (const x of [1.31,1.94,2.57,3.2,3.83,4.46,5.19,5.91]) b.box(x > 4 ? ivory : oak, x, 0, -5.62, .05, 2.65, .117);
  b.box(oak, 2.89, 1.98, -5.61, 3.18, .061, .12);
  b.box('metal:#b4a691', 3.49, 2.05, -5.68, 1.82, .6, .032);
  b.box(ivory, -.5, 2.65, -5.8, 13, .77, .77);
  b.box('#d6c9b9', -.5, 2.63, -5.54, 13.01, .042, .35);
  for (let i = 0; i < 10; i++) {
    const x = .94 + i * .374, r = i % 4 ? .141 : .182;
    badge(steel, x, 3, -5.407, r);
    badge(['#785464','#385782','#afbf9d','#ac584b','#798399'][i % 5], x, 3, -5.384, r * .8);
  }
}

export function draw(b, sign) {
  b.box('stone:#af9883', -.5, -.14, -2, 13, .139, 9);
  for (let i = -7; i < 6; i++) for (let j = -6; j < 3; j++)
    b.floor((i + 3 * j) % 4 ? 'stone:#dfc9aa' : 'stone:#d8c0a3', i + .5, j, .997, .997, 0);
  b.box('plaster:#f3eee7', -.5, 3.42, -2, 13, .17, 9);
  b.box('wood:#624434', 3.16, 3.394, -4.28, 4.36, .026, 1.02);
  for (const z of [-4.78, -3.78]) b.box('glow:#ffdc94', 3.16, 3.382, z, 4.36, .03, .058);
  for (const x of [-5.9, -4.1, -2.3, -.5, 1.3, 3.1, 4.9]) for (const z of [-5.01, -3.58, -1.27]) {
    b.disc('metal:#c7ba9c', x, z, 3.397, .104, .104, .023, 12);
    b.disc('glow:#fff9e3', x, z, 3.391, .083, .083, .008, 12);
  }
  b.box('glow:#dcf6ff', 5.93, 0, -2, .08, 3.42, 7.3);
  for (let j = 0; j < 7; j++) b.box(ivory, 5.852, 0, -5.57 + j * 1.16, .11, 3.42, .065);
  for (const [x,z] of [[.175, -2.79], [4.57, -3.63]]) {
    b.box('stone:#4d3e37', x, 0, z, .78, .145, .78);
    b.box(ivory, x, .145, z, .71, 3.2, .71);
    for (const y of [.15, 3.3]) b.box(ivory, x, y, z, .79, .078, .79);
    b.box(ivory, x, 3.378, z, .87, .042, .87);
    for (let i = -6; i <= 6; i++) for (const s of [-1, 1]) {
      b.box('stone:#e4d9c7', x + i * .052, .225, z + s * .355, .023, 3.075, .024);
      b.box('stone:#e4d9c7', x + s * .355, .225, z + i * .052, .024, 3.075, .023);
    }
  }
  b.box('metal:#504b4b', -.43, 0, -2.71, .47, 1.238, .48);
  b.box(steel, -.43, .19, -2.465, .32, .81, .024);
  b.box('#317d76', -.46, .47, -2.446, .135, .37, .02);
  frontage(b);
  booths(b);
  table(b);
}
