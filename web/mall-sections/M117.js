// Balad Sana gallery 7mhzdHWaOIV3J2: landing, stacked runs, opposite view, plan.
export const section = {
  title: 'Sana · Light strip over the escalator well',
  fa: 'سانا · نور خطی بالای چاه پلکان برقی',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-7b2f9089eafc4fa4b174d7c253289a58.jpg', // poi_photo-281972
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-ee52ecbe07a44059a477892af0ebb89b.jpg', // poi_photo-281973
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-ab99a2204c0445e2af14807da26f178f.jpg', // poi_photo-281978
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-a204578322d1433bb2050fb964d5824b.jpg'  // poi_photo-281983
  ],
  observed: 'Looking down between parallel glass guards: black handrail returns, a single white line in the jointed silver belly of the next escalator, gold-flecked paving, the glass lift at left and a green exit panel above the shop side.',
  estimated: 'Two runs modelled at 4.8 m rise each. Step pitch, comb plates, concealed truss depth and junctions with the slab are estimates. The curved gallery, lift and shop displays are cropped and simplified.',
  camera: [0, 1.65, 5.84], target: [-0.28, 0.17, 0]
};

export function draw(b, sign) {
  const steel = 'metal:#b9b8b2', trim = 'metal:#e4e0d5', seam = 'metal:#686668', belt = '#1c191c';
  const glass = 'glass:#b3d3cc', light = 'glow:#fffbe1', gold = 'stone:#dab888', ivory = 'plaster:#ffefd6';
  const dark = 'stone:#221d21', slat = 'wood:#69402c', amber = 'glow:#ffd580', h = 4.8;
  const sides = [-1, 1], box = (...args) => b.box(...args), rod = (...args) => b.rod(...args);
  // The slot runs downhill towards -Z. Both carriages run on the same centreline.
  for (const y of [-h, 0]) {
    const level = z => y + (z + 4.2) * h / 8.4;
    const p = (x, z, dy) => [x, level(z) + dy, z];
    const strip = (key, a, c, x, u, X, v) =>
      b.quad(key, p(x, a, u), p(x, c, u), p(X, c, v), p(X, a, v));
    for (let j = 0; j < 8; j++) {
      const a = -4.2 + j * 1.05, c = a + 1.05;
      strip(j % 2 ? 'metal:#aba59c' : 'metal:#b1aba0', a, c, -.81, -1.04, .81, -1.04);
      strip(seam, a, a + .009, -.81, -1.044, .81, -1.044);
      for (const s of sides) {
        const x = .81 * s, r = .61 * s;
        strip(steel, a, c, x, -1.04, x, .13);
        strip(seam, a, a + .008, x * 1.002, -1.04, x * 1.002, .13);
        strip(trim, a, c, x, .13, .516 * s, .16);
        strip(seam, a, c, .516 * s, .16, .516 * s, -.17);
        strip(glass, a, c, r, .14, r, 1);
        strip('metal:#729087', a, a + .006, r + .001, .145, r + .001, .99);
        strip(trim, a, c, r, .915, r, .952);
      }
    }
    strip(seam, -4.2, 4.2, -.064, -1.05, .064, -1.05);
    strip(light, -4.2, 4.2, -.05, -1.061, .05, -1.061);
    for (const s of sides) rod(belt, p(s * .61, -4.12, .99), p(s * .61, 4.12, .99), .044, .044, 10);
    // Cast treads with longitudinal ribs, darker risers and narrow safety nosings.
    for (let i = 0; i < 24; i++) {
      const z = -4.2 + i * .35, v = level(z) + .1;
      b.floor('metal:#525254', 0, z + .175, 1.034, .35, v);
      b.quad('#302d2e', [-.517, v - .2, z], [.517, v - .2, z], [.517, v, z], [-.517, v, z]);
      for (let k = -11; k <= 11; k++) b.floor('metal:#898889', k * .044, z + .18, .008, .323, v + .002);
      b.floor('#dfaf40', 0, z + .01, 1.02, .02, v + .003);
    }
    for (const s of sides) {
      const v = s < 0 ? y : y + h, z = s * 4.2;
      box(seam, 0, v - 1.04, z + s * .36, 1.62, 1.05, .72);
      box('metal:#48494a', 0, v + .01, z + s * .33, 1.04, .012, .66);
      b.floor(steel, 0, z + s * 1.04, 1.62, .75, v + .016);
      for (let i = -19; i <= 19; i++) {
        b.floor('metal:#838587', i * .026, z + s * .33, .009, .65, v + .024);
        b.floor('#ddb55c', i * .026, z + s * .66, .02, .083, v + .026);
      }
      for (const side of sides) {
        const x = .61 * side, end = z + s * .53;
        box(steel, .665 * side, v, z + s * .39, .29, .15, .78);
        box(seam, x, v + .15, end, .144, .102, .31);
        b.quad(glass, [x, v + .15, z], [x, v + .15, end], [x, v + .99, end], [x, v + .99, z]);
        rod(belt, p(x, 4.12 * s, .99), [x, v + .99, z + s * .09], .044);
        rod(belt, [x, v + .99, z + s * .08], [x, v + .99, end], .044);
        const loop = i => [x, v + .59 + .4 * Math.cos(i * Math.PI / 14), end + s * .4 * Math.sin(i * Math.PI / 14)];
        const rim = (i, j) => {
          const a = i * Math.PI / 14, u = j * Math.PI / 4, r = .4 + .044 * Math.sin(u);
          return [x + .044 * Math.cos(u), v + .59 + r * Math.cos(a), end + s * r * Math.sin(a)];
        };
        for (let i = 0; i < 14; i++) {
          for (let j = 0; j < 8; j++) b.quad(belt, rim(i, j), rim(i + 1, j), rim(i + 1, j + 1), rim(i, j + 1));
          if (i % 2 === 0) b.quad(glass, [x, v + .59, end], loop(i), loop(i + 1), loop(i + 2));
        }
      }
    }
  }

  // Floor returns leave an actual opening above each run; stainless shoes on both long edges.
  box(gold, -7, -h - .22, -3.5, 28, .22, 25);
  box('metal:#918c89', 0, -1.74, -4.26, 1.8, .70, .16);
  for (const s of sides) {
    box(seam, .628 * s, -1.74, -4.17, .013, .7, .016);
    b.floor('stone:#b19270', 1.01 * s, 0, .076, 8.44, .005);
    b.floor('stone:#b09067', 0, s * 4.15, 2.15, 2.9, -h + .003);
  }
  for (let i = -10; i <= 5; i++) {
    const z = i * 1.5;
    b.floor('stone:#bb9973', 2.78, z, 3.64, .009, .004);
    b.floor('stone:#b99873', -2, z, 15, .012, -h + .005);
  }
  for (const x of [1.64, 3.12, 4.47]) b.floor('stone:#b99870', x, -3.5, .009, 25, .003);
  b.quad(glass, [-.954, h, -4.2], [.954, h, -4.2], [.954, h + 1.06, -4.2], [-.954, h + 1.06, -4.2]);
  rod(trim, [-.954, h + 1.06, -4.2], [.954, h + 1.06, -4.2], .035);
  for (const y of [0, h]) {
    box(gold, 3.95, y - 1.04, -3.5, 6.1, 1.04, 25);
    box(gold, 0, y - 1.04, 6.6, 1.8, 1.04, 4.8);
    box(gold, 0, y - 1.04, -10.1, 1.8, 1.04, 11.8);
    for (const s of sides) {
      const x = .954 * s;
      box(steel, x, y, 0, .107, .117, 8.4);
      box('metal:#97908a', .895 * s, y - 1.035, 0, .012, 1.03, 8.4);
      rod(trim, [x, y + 1.06, -4.2], [x, y + 1.06, 4.2], .035, .035, 12);
      for (const z of [-4.2, 4.2]) b.ball(trim, x, y + 1.06, z, .035, .035, .022, 8);
      for (let j = 0; j < 7; j++) {
        const z = -4.2 + j * 1.2;
        b.quad(glass, [x, y + .11, z], [x, y + .11, z + 1.2], [x, y + 1.05, z + 1.2], [x, y + 1.05, z]);
        box('#507673', x, y + .11, z, .011, .944, .009);
      }
    }
    const edge = (i, v, r = 10.5) => [-13 + r * Math.cos(i * Math.PI / 36), y + v, -r * Math.sin(i * Math.PI / 36)];
    for (let i = -12; i < 30; i++) {
      const a = edge(i, 0), c = edge(i + 1, 0);
      const out = ([x,, z], v) => i < 16 ? [-.9, y + v, z] : [x, y + v, -16];
      for (const v of [0, -1.04]) b.quad(v ? ivory : gold, edge(i, v), edge(i + 1, v), out(c, v), out(a, v));
      const band = (key, u, v) => b.quad(key, edge(i, u), edge(i + 1, u), edge(i + 1, v), edge(i, v));
      band(ivory, -1.04, -.91); band('#39231f', -.91, 0); band(steel, 0, .095); band(glass, .095, 1.06);
      rod(trim, edge(i, 1.06), edge(i + 1, 1.06), .034, .034, 6);
      for (let k = 0; k < 8; k++) {
        const u = i + k / 8, v = u + .07;
        b.quad(slat, edge(u, -.9, 10.47), edge(v, -.9, 10.47), edge(v, -.01, 10.47), edge(u, -.01, 10.47));
      }
      rod(amber, edge(i + .5, -.873, 10.44), edge(i + .5, -.786, 10.44), .029, .016, 5);
    }
    const [x,, z] = edge(16, 0);
    box(gold, (x - .9) / 2, y - 1.04, (z - 16) / 2, -.9 - x, 1.04, 16 + z);
    box(ivory, 2.92, y - 1.13, -3.5, 4.04, .09, 25);
    box(light, 2.96, y - 1.155, -3.5, .091, .027, 25);
    box(light, -4.1, y - 1.09, -12.9, 13.8, .055, .105);
    for (let i = -6; i <= 3; i++) b.disc(light, 4.34, i * 2.35, y - 1.16, .068, .068, .04, 8);
  }

  // Open frame of the observation lift on the inside of the bend.
  for (const s of sides) {
    for (const t of sides) {
      box(trim, -4.55 + s * .85, -h, -4.18 + t * .88, .127, 13.7, .135);
      box(belt, -4.55 + s * .68, -h, -4.18 + t * .71, .041, 13.7, .041);
    }
    box('glass:#78918f', -4.55, -h, -4.18 + s * .83, 1.64, 13.7, .015);
  }
  for (let i = 0; i <= 8; i++) {
    box(trim, -4.55, i * 1.68 - h, -3.30, 1.72, .106, .12);
    box(trim, -3.7, i * 1.68 - h, -4.18, .122, .12, 1.76);
  }
  box(seam, -4.35, -2, -4.18, 1.12, 2.46, 1.5);
  b.lathe('metal:#918e89', -5.3, -4.18, -2.54, [[.3, 0], [.88, .54], [.88, .68], [.84, .68], [.84, 2.98], [.88, 2.98], [.88, 3.08], [.21, 3.73]], 24);
  b.lathe('glass:#61787b', -5.3, -4.18, -1.86, [[.86, 0], [.86, 2.3]], 24);
  rod(belt, [-5.3, 1.18, -4.18], [-5.3, 8.9, -4.18], .061);
  for (const [x, z] of [[-2.52, -9.3], [-9.2, -11.9], [-16.6, -11.9], [-2.52, 7.3]]) {
    b.disc('stone:#b99973', x, z, .001, .46, .46, .004, 18);
    b.disc('stone:#e7ceb0', x, z, -h, .35, .35, 13.7, 22);
    for (const y of [-h, 0, h]) b.disc(steel, x, z, y, .358, .358, .09, 20);
  }
  // The crown of a planter is visible just beyond the bottom comb in the landing photo.
  for (const [x, z] of [[-1.18, -7.3], [-11.4, -10.8]]) {
    b.disc('stone:#af895e', x, z, -h + .006, .31, .29, .003, 14);
    b.lathe(dark, x, z, -h, [[.13, 0], [.23, .62], [.238, .65], [.209, .66], [.206, .6]], 14);
    b.disc('#372718', x, z, .59 - h, .215, .215, .03, 14);
    for (let i = 0; i < 17; i++) {
      const a = i * 2.4, r = .48 + .09 * (i % 3), rise = 1.05 + .13 * (i % 4);
      const leaf = (t, s) => {
        const w = s * (.006 + .049 * Math.sin(Math.PI * t));
        return [x + r * t * Math.cos(a) + w * Math.sin(a), .61 - h + t * (rise - .79 * t),
          z + r * t * Math.sin(a) - w * Math.cos(a)];
      };
      for (let k = 0; k < 5; k++) {
        const t = k / 5;
        b.quad(i % 2 ? '#496532' : '#2d4922', leaf(t, -1), leaf(t, 1), leaf(t + .2, 1), leaf(t + .2, -1));
      }
    }
  }
  // Cropped retail bays beyond the slots. Return a short way around the far corner.
  box(ivory, -7, 8.62, -3.5, 28, .32, 25);
  for (const y of [-h, 0, h]) {
    box(dark, -7, y, -16.12, 28, 3.77, .25);
    box(dark, -21.2, y, -10, .45, 4.8, 12);
    for (let n = 0; n < 3; n++) box(ivory, -20.95, y + .17, -14 + n * 3.6, .22, 2.72, 2.91);
    box(dark, 6.22, y, -3.5, 1.76, 3.77, 25);
    for (let i = 0; i < 5; i++) {
      const x = -18.1 + 6 * i, z = -13.6 + i * 4.95;
      box(i === 0 ? '#bc5354' : ivory, x, y + .09, -15.96, 4.8, 2.76, .12);
      box(amber, x, y + 2.73, -15.45, 4.75, .052, .96);
      box(glass, x, y + .05, -14.97, 4.89, 2.78, .016);
      box(dark, x, y + 2.84, -15.45, 5.94, .9, 1.05);
      box(dark, x - 2.69, y, -15.45, .57, 2.87, 1.06);
      box(ivory, 5.32, y + .1, z, .1, 3.23, 4.36);
      box(dark, 4.96, y, z - 2.41, .83, 3.7, .52);
      box(trim, 4.96, y, z, .83, .11, 4.32);
      box(light, 4.95, y + 3.12, z, .72, .043, 4.23);
      box(glass, 4.57, y + .11, z, .013, 3.04, 4.32);
      for (let k = -3; k <= 3; k++) {
        const color = ['#463647', '#b5332c', '#d09059', '#f1dbb9', '#213747'][(k + 6 + i) % 5];
        const cut = y + .87 + .16 * Math.cos(k + i);
        for (const front of [true, false]) {
          const pt = (u, a, d) => front ? [x + .47 * k + u, a, -15.38 + d] : [4.93 - d, a, z + .48 * k + u];
          for (const s of sides) {
            b.quad(color, pt(0, cut, .12), pt(.176 * s, cut, 0), pt(.168 * s, y + 1.67, 0), pt(0, y + 1.78, .12));
            b.quad(color, pt(.1 * s, y + 1.68, 0), pt(.175 * s, y + 1.68, .01), pt(.222 * s, y + 1.16, .08), pt(.16 * s, y + 1.16, .1));
          }
        }
      }
      box(steel, x, y + 1.76, -15.29, 3.56, .035, .045);
      box(steel, 4.84, y + 1.76, z, .045, .035, 3.7);
      for (const s of sides) box(seam, x + s * 1.72, y, -15.29, .046, 1.78, .046);
      box(trim, 4.98, y + .44, z, .65, .095, 3.98);
    }
  }
  box(steel, 4.52, .12, -1.16, .08, 1.43, .47);
  for (const v of [.34, 1.06]) box('#c43b2c', 4.47, v, -1.16, .022, .23, .115);
  sign(-6.1, 3.28, -14.903, 2.43, .64, '', 'Pepe Jeans', 'transparent', '#ffffff');
  for (const x of [3.69, 4.39]) rod(seam, [x, 3, -3.8], [x, 3.68, -3.8], .011);
  box('#08734d', 4.04, 2.71, -3.8, .89, .35, .033);
  sign(3.91, 2.88, -3.778, .57, .3, 'خروج اضطراری', '', 'transparent', '#ffffff');
  for (const y of [2.803, 2.967]) rod(light, [4.31, y, -3.77], [4.405, 2.885, -3.77], .017);
  box(light, 4.29, 2.87, -3.769, .214, .03, .018);
}
