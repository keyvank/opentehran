// https://www.shiringallery.com/gallery — No. 5, 13th St, Sanaee; red frame mark and bookshop.
// https://www.shiringallery.com/exhibitions/portrait-of-mt-damavand — 2025 installation views.
// OpenTehran's Shirin Art Gallery pin (1661, -2208) is near the front of this 14 × 29 m
// scene.pack lot. Approximate courtyard, facade and partitions; original mountain studies.
export const site = {
  name: 'Shirin Art Gallery', fa: 'گالری شیرین', kind: 'museum',
  x: 1656.68, z: -2216, angle: -0.033, arrival: [1.6, 23.35, 0.166], aim: [0, 7.8],
  caption: 'Sanaee · Walk through the red frame to see Damavand in panoramic photographs',
  aliases: 'Shirin Gallery Tehran Shireen photography Sanaei نگارخانه شیرین عکاسی دماوند سنایی',
  lots: [[0, 0, 6.7, 14]],
  solids: [
    [0, -11.4, 6.6, 2.2], [-6.44, 2.2, .16, 11.4], [6.44, 2.2, .16, 11.4],
    [-3.86, 8.2, 2.46, .22], [3.86, 8.2, 2.46, .22], [0, -1, 3.4, .18],
    [-2.74, 8.95, .11, .57], [2.72, 8.95, .18, .57],
    [0, -5, 1.28, .34], [4.1, 5.6, 1.42, .47], [-4.3, 5.6, .59, .59],
    [-5.59, 10.8, .68, 1.65], [5.59, 10.8, .68, 1.65],
    [-4.51, 13.14, 1.81, .21], [4.51, 13.14, 1.81, .21],
  ],
};

// Each print is built in image coordinates, with the same slim black box frame
// for the panoramas, the small stacked silver prints and the street lightbox.
function print(b, x, z, y, w, h, style, side = 0) {
  const [sky, haze, snow, rock, hill] = [
    ['metal', 'steel', 'white', 'metal', 'iron'],
    ['enamelBlue', 'azure', 'fluorescent', 'slate', 'teal'],
    ['stoneRose', 'goldLight', 'ivory', 'plum', 'cherry'],
    ['slate', 'plum', 'stoneRose', 'cobalt', 'iron'],
  ][style];
  const p = (u, v, d) => side
    ? [x + d * side, y + v * h, z - side * (u - .5) * w]
    : [x + (u - .5) * w, y + v * h, z + d];
  b.box('iron', ...p(.5, -.045 / h, .032), side ? .064 : w + .09, h + .09, side ? w + .09 : .064);
  const band = (key, a, l, r, c, t, s, d) =>
    b.quad(key, p(a, l, d), p(c, r, d), p(c, s, d), p(a, t, d));
  band(sky, 0, 0, 0, 1, 1, 1, .067);
  band(haze, 0, 0, 0, 1, .55, .46, .071);
  const peak = [.57, .41, .61, .47][style], sun = peak > .5 ? .18 : .82;
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 10, c = a + Math.PI / 10;
    band(style === 2 ? 'light' : 'fluorescent', sun - .074 * h / w * Math.cos(a),
      .73 - .074 * Math.sin(a), .73 - .074 * Math.sin(c), sun - .074 * h / w * Math.cos(c),
      .73 + .074 * Math.sin(a), .73 + .074 * Math.sin(c), .075);
  }
  const ridge = u => {
    const cone = Math.max(0, 1 - 2.56 * Math.abs(u - peak)) ** 1.32;
    const top = .29 + .59 * cone + .026 * Math.sin(72 * u + w);
    const cap = top - cone * (.12 + .22 * Math.abs(Math.sin(61 * u))) * (u < peak ? 1 : .54);
    const near = .16 + .056 * Math.sin(13 * u + w) + .032 * Math.sin(41 * u + h);
    return [top, cap, near];
  };
  for (let i = 0; i < 36; i++) {
    const a = i / 36, c = (i + 1) / 36;
    const [l, m, n] = ridge(a), [r, t, s] = ridge(c);
    band(a > peak && i % 3 ? 'slate' : rock, a, 0, 0, c, l, r, .08);
    if (m < l || t < r) band(a > peak && i % 4 ? 'steel' : snow, a, m, t, c, l, r, .085);
    band(hill, a, 0, 0, c, n, s, .09);
    band('slate', a, 0, 0, c, .055 + .04 * Math.cos(9 * a), .055 + .04 * Math.cos(9 * c), .095);
  }
}

function exhibition(b) {
  // Polished grey slabs, white returns and a hanging track set into each bay.
  b.floor('iron', 0, -.5, 12.6, 17.4, .125);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++)
    b.floor('metal', (i - 1.5) * 3.14, -7.75 + j * 2.9, 3.12, 2.88, .143);
  b.box('white', 0, -.2, -1, 6.8, 4.44, .3);
  b.floor('white', 0, -.5, 12.6, 17.4, 4.18);
  print(b, 0, -.85, .92, 5.28, 1.78, 1);
  print(b, 0, -9.2, 1.04, 4.72, 1.42, 2);
  for (const s of [-1, 1]) {
    print(b, 4.49 * s, -9.2, 1.16, 2.1, 1.18, s < 0 ? 0 : 3);
    print(b, -6.28 * s, -5.05, 1.02, 3.85, 1.41, s < 0 ? 1 : 0, s);
    print(b, -6.28 * s, .54, 1.03, 2.83, 1.43, s < 0 ? 2 : 3, s);
    for (let i = 0; i < 3; i++)
      print(b, -6.28 * s, 3.78 + (i % 2) * .28, .78 + i * .69, 1.36, .55, i === 1 ? 1 : 0, s);
    b.box('white', 4.94 * s, 3.94, -.5, .057, .082, 14.6);
    b.box('iron', .93 * s, .14, -5, .09, .43, .58);
  }
  b.box('iron', 0, .51, -5, 2.56, .13, .68);
  for (const z of [-7.65, 1, 6.08]) {
    b.box('white', 0, 3.94, z, 9.9, .082, .061);
    for (const x of [-4.94, -1.6, 1.6, 4.94]) {
      b.box('steel', x, 4, z, .023, .2, .023);
      const end = [x * 1.024, 3.62, z - .19];
      b.rod('steel', [x, 4, z], end, .057, .099, 8);
      b.ball('fluorescent', ...end, .085, .06, .08, 6);
      b.floor('lampPool', x, z - 1, 2.7, 3.5, .16);
    }
  }
  for (const z of [-9.08, -.73]) b.wall('lampPool', [-3.25, z], [3.25, z], .19, 3.9);

  // Artists' books and a twin-lens reflex display in the two shop windows.
  b.box('earth', 4.1, .14, 5.6, 2.74, .82, .83);
  b.box('porcelain', 4.1, .96, 5.6, 2.84, .075, .94);
  for (let i = 0; i < 19; i++)
    b.box(['white', 'slate', 'red', 'steel', 'teal'][i % 5], 3.05 + i * .081, 1.035, 5.69,
      .075, .26 + .085 * Math.cos(i * 3.8), .23);
  for (let i = 0; i < 4; i++) b.box(i % 2 ? 'ivory' : 'iron', 5, 1.035 + .04 * i, 5.62, .43, .04, .33);
  b.disc('porcelain', -4.3, 5.6, .14, .59, .59, .21, 20);
  for (const t of [0, 2.094, 4.189])
    b.rod('bronze', [-4.3 + .49 * Math.sin(t), .35, 5.6 + .49 * Math.cos(t)], [-4.3, 1.48, 5.6], .024, .044);
  b.box('iron', -4.3, 1.44, 5.6, .32, .5, .31);
  for (const y of [1.58, 1.8]) {
    b.rod('steel', [-4.3, y, 5.74], [-4.3, y, 5.85], .096, .087, 12);
    b.ball('glass', -4.3, y, 5.85, .079, .079, .036);
  }
}

export function draw(b, sign) {
  b.box('white', 0, -.6, -11.4, 13.2, 10.55, 4.4);
  b.box('metal', 0, 9.95, -11.4, 13.22, .09, 4.42);
  for (let i = -2; i <= 2; i++) {
    b.box('glass', 2.42 * i, 8.72, -9.19, 2.23, .79, .04);
    b.box('steel', 2.42 * i, 8.72, -9.15, .043, .79, .057);
  }
  b.box('carved', 0, 4.2, -.5, 13.2, 3.89, 17.4);
  b.box('porcelain', 0, 8.09, -.35, 13.24, .23, 17.7);
  b.box('iron', 0, 5, 8.23, 12.04, 2.51, .15);
  for (let i = -4; i <= 4; i++) {
    b.box('glass', i * 1.3, 5.12, 8.32, 1.23, 2.27, .05);
    b.box('steel', i * 1.3, 6.91, 8.38, 1.26, .046, .075);
  }
  // Fins shade the ribbon windows; the centre bay is left open.
  for (const s of [-1, 1]) {
    b.box('white', 6.44 * s, -.6, -.5, .32, 4.83, 17.4);
    b.box('carved', 6.44 * s, -.5, 10.9, .32, 3.04, 5.4);
    b.box('brick', 4.1 * s, 4.84, 8.47, 3.92, .16, .69);
    for (let i = 0; i < 14; i++)
      b.box('bronze', s * (2.24 + i * .285), 5, 8.53, .093, 2.62, .53);
    b.box('brick', s * 6.06, -.2, 8.21, 1.04, 4.7, .61);
    b.wall('clear', [1.46 * s, 8.2], [5.56 * s, 8.2], .16, 3.08);
    for (const u of [1.46, 2.7, 4.14, 5.55])
      b.box('iron', s * u, .13, 8.2, .081, 3.12, .14);
    b.box('steel', s * 1.62, .91, 8.32, .045, .84, .07);
    for (const y of [.96, 1.7]) b.box('steel', s * 1.62, y, 8.26, .04, .04, .14);
    b.box('slate', 3.5 * s, .12, 8.2, 4.16, .17, .18);
  }
  b.box('iron', 0, 3.2, 8.27, 11.33, 1.17, .42);
  b.box('white', 0, 3.22, 8.54, 4.68, 1.11, .13);
  sign(0, 3.79, 8.63, 4.36, .99, site.fa, 'Shirin Gallery', '#fffdf8', '#212126');
  b.box('porcelain', 0, 4.36, 8.71, 13.13, .21, 1.31);
  b.floor('carved', 0, 8.71, 13, 1.31, 4.355);
  b.box('goldLight', 0, 4.31, 9.23, 12.35, .05, .06);

  // Turn Shirin's tilted red outline into a deep, walk-through picture frame.
  const frame = [[-2.85, .13], [2.91, .13], [2.45, 5.07], [-2.85, 4.51]];
  const corner = (i, inset, z) =>
    [frame[i][0] * (1 - inset), i < 2 ? .13 : 2.45 + (frame[i][1] - 2.45) * (1 - inset), z];
  for (let i = 1; i < 4; i++) {
    const j = (i + 1) % 4;
    b.quad('red', corner(i, 0, 9.52), corner(j, 0, 9.52), corner(j, .077, 9.52), corner(i, .077, 9.52));
    for (const r of [0, .077])
      b.quad('cherry', corner(i, r, 8.2), corner(j, r, 8.2), corner(j, r, 9.52), corner(i, r, 9.52));
  }
  b.floor('pavers', 0, 11.3, 13.2, 6.26, .154, 2.7);
  b.floor('red', 0, 9.41, 5.76, .22, .164);
  b.floor('lampPool', 0, 10.02, 6.24, 5.1, .175);
  for (const s of [-1, 1]) {
    b.box('carved', s * 5.59, .14, 10.8, 1.35, .44, 3.3);
    b.box('earth', s * 5.59, .58, 10.8, 1.16, .04, 3.11);
    b.tree(s * 5.59, 10.21, 4.95, 'cypress', .62);
    for (let j = 0; j < 3; j++) b.tree(s * 5.59, 11 + j * .49, .85, 'hedge', .62);
    b.box('carved', s * 4.51, -.23, 13.14, 3.62, s < 0 ? 3.49 : 1.59, .42);
    b.box('iron', s * 4.51, s < 0 ? 3.26 : 1.36, 13.14, 3.66, .072, .53);
  }
  print(b, -4.51, 13.35, 1.24, 3.02, 1.58, 2);
  sign(-4.51, .8, 13.39, 3.1, .61, 'عکس‌های دماوند', 'Damavand · Photography', '#26262a', '#fff2de');
  sign(3.77, .92, 13.39, 1.62, .52, 'سیزدهم • پلاک ۵', '13th St · No. 5', '#164888', '#ffffff');
  exhibition(b);
}
