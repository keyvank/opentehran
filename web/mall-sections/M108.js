export const section = {
  title: 'Wonderland · indoor Ferris wheel',
  fa: 'چرخ و فلک سرپوشیدهٔ سرزمین عجایب',
  photos: [
    // Balad, Tehran Wonderland, poi_photo-432249: marquee and axle.
    'https://cdn.balad.ir/crowd-images/all/original/ei_1632759896092.jpg',
    // Tirajeh, poi_photo-3667509: three cabins, loading gate and cloud panel.
    'https://cdn.balad.ir/crowd-images/all/original/c34a5cbaf2854c41b6ea308b848db71f-image_picker89b59393-d9e3-4946-9535-db45282d9aa5.jpg',
    // Wonderland, poi_photo-432243; Tirajeh, poi_photo-411316: surrounding bays.
    'https://cdn.balad.ir/crowd-images/all/original/ei_1632759850562.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/ei_1631708948202.jpg'
  ],
  observed: 'Purple spokes meet a red upright behind a green splash-shaped bilingual sign. The hanging cars have bowed clear hoods, flared red and blue baskets and rows of coloured lights. Blue rails, yellow bars and a painted cloud screen surround the ride.',
  estimated: 'Six positions inferred from the spoke angles. Scale, rear bearings, seats, deck, sign clearance and the extent of the surrounding ceiling bays are estimated from partial views.',
  camera: [-2.05, 1.65, 5.85], target: [0, 2.32, 0]
};

export function draw(b, sign) {
  const { sin, cos, PI } = Math, tau = 2 * PI;
  const chrome = 'metal:#c8ccdc', blue = '#293979', plum = '#4d3782', red = '#b12442';
  const lights = ['glow:#ff4266', 'glow:#ffdf72', 'glow:#7bfaff', 'glow:#ff89de', 'glow:#e8f4ff'];
  const sides = [-1, 1], hub = 3.02;
  const bulb = (x, y, z, a, i) => b.rod(lights[i % lights.length], [x, y, z],
    [x + .019 * cos(a), y, z + .019 * sin(a)], .025, .019, 5);

  // The wheel rises above the strip vents into a square roof recess.
  b.box('stone:#978d9e', 0, -.12, .5, 16, .12, 12);
  b.box('plaster:#ede1c8', 0, 5.76, 0, 5.6, .14, 5.6);
  for (const s of sides) {
    b.box('#e2d4ba', 0, 3.94, s * 4.14, 16, .38, 2.82);
    b.box('#e2d4ba', s * 5.36, 3.94, 0, 5.26, .38, 5.46);
    for (let j = 0; j < 5; j++) for (let k = 0; k < 2; k++) {
      const t = (j - 2) * 1.1, y = 4.31 + k * .73;
      b.box('#f3e5ce', t, y, s * 2.78, 1.086, .718, .105);
      b.box('#f3e5ce', s * 2.78, y, t, .105, .718, 1.086);
    }
    for (const d of [2.78, 2.83, 2.88, 2.93, 3.36, 3.41, 3.46, 3.51]) {
      b.floor('#433946', 0, s * d, 16, .028, 3.933);
      b.floor('#433946', s * d, 0, .028, 5.46, 3.933);
    }
    for (let i = 0; i < 9; i++) {
      const wrap = ['#32a09c', '#cb5243', '#6487bb', '#8875ae'];
      b.box(wrap[i % 4], s * 3.15, i * .38, -3.15, .65, .378, .65);
    }
    b.box('#443054', s * 3.15, 3.4, -3.15, .83, .12, .83);
    b.box('glow:#aecaff', s * 3.15, 3.52, -3.15, .53, .42, .53);
  }
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++)
    b.disc('glow:#fff3d4', i * .73, j * .73, 5.735, .206, .206, .023, 8);
  b.box('plaster:#493954', 0, 0, -5.42, 16, 3.95, .15);
  b.box('#c6aa93', 0, 2.88, -5.24, 16, 1.06, .25);
  for (let i = -4; i <= 4; i++) {
    b.box('metal:#91879c', i * 1.8, 0, -5.25, .075, 2.88, .18);
    b.box('glow:#ffe4ad', i * 1.8 + .6, 2.79, -5.14, .78, .046, .06);
  }

  // Low loading deck, scalloped sky flats and four removable rail runs.
  b.floor('#594758', 0, 0, 5.25, 2.68, .005);
  b.box('metal:#9294a6', 0, .008, 0, 5.12, .107, 2.48);
  for (const k of [0, 1]) {
    const edge = x => [x, 1.21 - k * .16 + .14 * Math.abs(cos(3.9 * x + k)), -1.21 + k * .025];
    for (let i = 0; i < 64; i++) {
      const x = (i - 32) * .08, z = edge(x)[2];
      b.quad(k ? '#e5f4ff' : '#86bfdd', [x, .11, z], [x + .08, .11, z], edge(x + .08), edge(x));
    }
  }
  for (const s of sides) for (const across of [true, false]) {
    const rail = (t, y, w, h, d, key = blue) => across ?
      b.box(key, t, y, s * 1.3, w, h, d) : b.box(key, s * 2.6, y, t, d, h, w);
    const n = across ? 2 : 1;
    for (const h of [.07, .94]) rail(0, h, 2.6 * n, .048, .044);
    for (let i = -n; i < n; i++) {
      const t = 1.3 * i;
      rail(t, 0, .059, 1.015, .059);
      b.ball('#e8b52f', across ? t : s * 2.6, 1.044, across ? s * 1.3 : t, .05, .054, .05, 6);
      for (let j = 1; j <= 10; j++) rail(t + j * 1.3 / 11, .117, .018, .825, .018, '#efbc3c');
    }
  }
  b.box(chrome, 1.3, .04, 1.372, .07, 1.035, .066);
  b.box('#e3daca', 1.3, 1.062, 1.37, .246, .124, .158);
  for (const s of sides) {
    b.disc(s < 0 ? red : '#1f343f', 1.3 + .058 * s, 1.37, 1.186, .031, .031, .023, 8);
    b.box(chrome, 1.31, .54 + s * .36, 1.33, .157, .067, .036);
  }

  // Bearing housings on paired uprights. The arms turn outside the hoods.
  b.rod(chrome, [0, hub, -.99], [0, hub, .99], .131, .131, 16);
  for (const s of sides) {
    const z = .79 * s;
    b.box('#711d40', 0, .115, z, .84, .126, .42);
    b.box(red, 0, .24, z, .33, hub - .24, .208);
    for (const side of sides) {
      b.rod('#861b45', [side * .23, .23, z], [side * .134, hub, z], .105, .055, 6);
      for (let j = 0; j < 15; j++)
        b.disc('#f3bf36', side * (.314 - .009 * j), z, .41 + .17 * j, .032, .032, .05, 6);
    }
    b.rod('#8a2149', [0, hub, .51 * s], [0, hub, .91 * s], .286, .258, 16);
    b.rod(chrome, [0, hub, .91 * s], [0, hub, .963 * s], .206, .185, 16);
  }
  for (let i = 0; i < 6; i++) {
    const a = i * PI / 3 - .71, x = 1.7 * cos(a), y = hub + 1.7 * sin(a), base = y - 1.12;
    for (const s of sides) {
      const z = s * .582;
      b.rod(plum, [0, hub, z], [x, y, z], .112, .082, 4);
      b.rod(chrome, [x, y, .115 * s], [x, y, .635 * s], .043, .043, 8);
      b.rod('metal:#847597', [x, y, .531 * s], [x, y, .653 * s], .101, .096, 10);
      b.rod(chrome, [x, y, .653 * s], [x, y, .673 * s], .046, .043, 8);
      b.box('#382657', x + .21 * s, base + .216, 0, .17, .082, .344);
      b.box('#483263', x + .286 * s, base + .254, 0, .048, .319, .338);
    }
    const shell = (key, p) => b.lathe(key, x, 0, base, p, 20);
    shell('metal:#514383', [[0, 0], [.293, 0], [.307, .022], [.307, .094], [.336, .224], [.435, .441]]);
    shell('#c63854', [[.334, .214], [.441, .439], [.473, .447], [.473, .505], [.413, .51], [.314, .204], [0, .204]]);
    shell('glass:#89caff', [[.455, .5], [.481, .69], [.451, .854], [.354, 1.01], [.222, 1.093]]);
    shell('metal:#65578b', [[0, 1.048], [.285, 1.048], [.23, 1.117], [.153, 1.151], [0, 1.151]]);
    const point = (t, r, h) => [x + r * cos(t), base + h, r * sin(t)];
    for (const [h, r, count] of [[.049, .304, 14], [.475, .469, 22], [1.083, .253, 12]]) {
      for (let k = 0; k < count; k++) bulb(...point(k * tau / count, r, h), k * tau / count, k + i);
    }
    for (let k = 0; k < 4; k++) {
      const t = (k + .5) * PI / 2;
      const ribs = [[.456, .49], [.48, .69], [.45, .854], [.355, 1.01], [.225, 1.092]];
      for (let j = 1; j < ribs.length; j++)
        b.rod(blue, point(t, ...ribs[j - 1]), point(t, ...ribs[j]), .043, .043, 5);
      for (const [r, h] of [[.506, .56], [.52, .66], [.507, .76], [.487, .86], [.426, .96], [.347, 1.043]])
        bulb(...point(t, r, h), t, i + k + Math.round(10 * h));
    }
  }

  // Painted splash and raised lettering on the suspended ride board.
  for (const s of sides) b.rod('#3b3245', [.997 * s, 3.3, 1.05], [.997 * s, 3.96, 2.79], .012);
  b.box('#766087', 0, 2.75, 1.05, 2.78, .68, .073);
  b.box('#719228', .01, 2.824, 1.1, 2.59, .528, .045);
  for (let i = 0; i < 13; i++) for (const s of sides) {
    const x = (i - 6) * .204, d = .284 + .064 * sin(11 * i + s);
    b.rod('#719228', [x, 3.09 + .2 * s, 1.106], [x + .083 * cos(i), 3.09 + d * s, 1.106], .099, .038, 6);
  }
  b.rod(blue, [-1, 3.09, 1.119], [-1, 3.09, 1.154], .322, .322, 20);
  b.rod(red, [-1, 3.09, 1.153], [-1, 3.09, 1.175], .297, .295, 20);
  b.ball('#f5be38', -1, 3.08, 1.18, .212, .165, .023, 14);
  for (const s of sides) b.ball(blue, -1 + s * .146, 3.016, 1.194, .049, .052, .017, 8);
  sign(.283, 3.025, 1.21, 2.07, .521, 'چرخ و فلک', '', 'transparent', '#ff395f');
  sign(.59, 3.32, 1.213, 1.52, .215, '', 'Ferris Wheel', 'transparent', '#3067ef');
}
