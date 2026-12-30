// Tandis Center, Tajrish, Tehran — multi-level atrium escalator cascade.
// Visited source image: https://safarmarket.com/blog/data/uploaded_files/58681f1276bd87be9deea0ea.jpg
// Source article: https://safarmarket.com/blog/attractions/iran/tehran/tandis-center-tehran
// Context photos inspected for the same branch: Karnaval gallery QOIZ0LdvkzI2PDIM / LNbzYlc8tt1DIXwE.
export const section = {
  title: 'Tandis Center · stacked Galaxy Note8 escalators in the atrium',
  fa: 'تندیس سنتر؛ پله‌های برقی روی‌هم‌افتاده در آتریوم',
  photos: ['https://safarmarket.com/blog/data/uploaded_files/58681f1276bd87be9deea0ea.jpg'],
  observed: 'Three long diagonal escalators step down in parallel across a tall atrium: the upper flight has glossy black Galaxy Note8 ad cladding with magenta edge light on its metallic underside, the middle flight silver-white Galaxy Note8 cladding, and the foreground flight faceted taupe-brown cladding; all have glass balustrades, dark round handrails, ribbed metal steps and newel landing panels. Behind them are white layered balcony slabs with shadow reveals, glass-and-steel railings, a black white-veined marble corner pier, glossy pale floor, bright LC Waikiki storefronts with teal English and Persian lettering, a red THE/Big Sale balcony band with yellow badge, racks, mannequins and upper orange-wood shops.',
  estimated: 'Only one verified public photo of the atrium was found, so the fourth floor and the far-right continuation are compressed; the three visible flights are modelled as single escalators without hidden twin runs. Exact floor-to-floor heights, escalator widths, shop interiors, number of shoppers and the unreadable small poster text are approximate or simplified. The visible Galaxy Note8, SAMSUNG, LC Waikiki, ال سی وایکیکی and THE lettering is reproduced; other signage is left blank.',
  camera: [0.2, 7.95, 10.8],
  target: [0.1, 5.25, -0.7]
};

export function draw(b, sign) {
  const box = (...p) => b.box(...p), rod = (...p) => b.rod(...p);
  const white = 'plaster:#f2f1ec', offwhite = 'plaster:#e5e3dd', slab = 'plaster:#e9e7e1';
  const steel = 'metal:#aeb1b1', darkSteel = 'metal:#4e5154', glassKey = 'glass:#bdd6dc';
  const slabZ = -.85, backZ = -4.8;

  // Ground-floor polished pale stone floor.
  box('concrete:#514f4b', 0, -.09, 2.2, 14.6, .09, 15.2);
  const tileTone = ['#d4d0c7', '#dcd8cf', '#cfcac1', '#d8d3ca'];
  for (let iz = 0; iz < 15; iz++) for (let ix = 0; ix < 13; ix++) {
    const t = tileTone[(ix * 5 + iz * 3 + ix * iz) % 4];
    b.floor('stone:' + t, -6.6 + ix * 1.1, -4.8 + iz * 1.1, 1.085, 1.085, 0);
  }
  box('metal:#7e7d79', 0, .0, 2.1, .05, .018, 13.7);
  box('metal:#7e7d79', 0, .0, -1.4, 13.1, .018, .05);

  // Back wall and stacked balcony slabs with horizontal shadow reveals.
  box('plaster:#d5d2cb', 0, 0, backZ - .12, 14.6, 12.25, .18);
  for (const y of [3.15, 6.3, 9.45]) {
    box(slab, 0, y - .44, (backZ + slabZ) / 2, 14.4, .44, slabZ - backZ);
    box(white, 0, y - .44, slabZ + .03, 14.4, .44, .16);
    box('metal:#96958f', 0, y - .24, slabZ + .115, 14.4, .026, .012);
    box('metal:#b6b4ad', 0, y - .40, slabZ + .115, 14.4, .018, .012);
    // Cool LED wash tucked under the left slab edges, as in the photo.
    box('glow:#cfc6ff', -4.5, y - .47, slabZ + .125, 4.8, .026, .04);
    box('glow:#dce9ff', 4.8, y - .47, slabZ + .125, 3.0, .024, .04);
  }

  // Black marble corner pier with pale diagonal veining.
  box('stone:#222124', -6.55, 0, -.15, 1.25, 12.0, 1.35);
  box('stone:#2d2b2f', -6.55, 0, -.15, 1.31, .10, 1.41);
  const vein = (x1, y1, x2, y2, w) => b.quad('stone:#9a9899',
    [x1, y1, .526], [x2, y2, .526], [x2 + w, y2 + .55, .526], [x1 + w, y1 + .55, .526]);
  vein(-7.05, 9.6, -6.75, 10.5, .035); vein(-6.9, 7.6, -6.1, 8.25, .022);
  vein(-6.65, 5.2, -6.05, 6.0, .030); vein(-7.0, 2.8, -6.4, 3.35, .018);
  vein(-6.2, .85, -5.98, 1.65, .020); vein(-6.95, .2, -6.7, .8, .025);

  // Glass balustrade with round top rail, slim posts and square clamps.
  const rail = (y, xa, xb, z) => {
    const len = xb - xa, cx = (xa + xb) / 2;
    box(glassKey, cx, y + .08, z, len, .88, .022);
    rod('metal:#c9cbc9', [xa, y + 1.02, z], [xb, y + 1.02, z], .028, .028, 8);
    const n = Math.max(2, Math.round(len / 1.25));
    for (let i = 0; i <= n; i++) {
      const x = xa + len * i / n;
      rod('metal:#9fa2a3', [x, y, z], [x, y + 1.0, z], .022, .022, 6);
      box('metal:#c4c5c4', x - .05, y + .1, z - .028, .1, .048, .07);
      box('metal:#c4c5c4', x - .05, y + .82, z - .028, .1, .048, .07);
    }
  };
  rail(3.15, -7.0, -5.3, -.78); rail(3.15, -3.4, 2.5, -.78); rail(3.15, 4.4, 7.0, -.78);
  rail(6.3, -7.0, -5.3, -.78); rail(6.3, -3.4, 2.5, -.78); rail(6.3, 4.4, 7.0, -.78);
  rail(9.45, -7.0, -5.3, -.78); rail(9.45, -3.4, 7.0, -.78);

  // A generic headless shop mannequin for windows and balcony displays.
  const figure = (x, y, z, top, bottom, h = 1.0, skirt = false) => {
    const c = 'fabric:#' + top, d = 'fabric:#' + bottom;
    b.disc('metal:#8e8b84', x, z, y, .16, .16, .02, 10);
    rod('metal:#aaa69e', [x, y + .02, z], [x, y + .86 * h, z], .024, .024, 6);
    if (skirt) b.lathe(c, x, z, y + .42 * h, [[.29 * h, 0], [.25 * h, .26 * h], [.17 * h, .58 * h]], 10);
    else for (const s of [-1, 1]) box(d, x + s * .085, y + .28 * h, z, .105, .58 * h, .15);
    box(c, x, y + .86 * h, z, .34 * h, .56 * h, .22);
    b.ball('stone:#b9a78f', x, y + 1.55 * h, z, .095 * h, .115 * h, .095 * h, 8);
    for (const s of [-1, 1]) rod(c, [x + s * .17 * h, y + 1.34 * h, z], [x + s * .20 * h, y + .96 * h, z], .038, .03, 6);
  };
  const rack = (x, y, z, width, cols) => {
    rod(steel, [x - width / 2, y, z], [x - width / 2, y + 1.8, z], .022, .022, 6);
    rod(steel, [x + width / 2, y, z], [x + width / 2, y + 1.8, z], .022, .022, 6);
    rod(steel, [x - width / 2, y + 1.72, z], [x + width / 2, y + 1.72, z], .024, .024, 6);
    cols.forEach((c, i) => box('fabric:#' + c, x - width / 2 + .15 + i * (width - .3) / cols.length,
      y + .62, z, .24, .98, .12));
  };
  // Shops and bright window boxes behind the balconies.
  const windowBox = (y, x0, x1, h, glow, frame = '#e7e5df') => {
    const xc = (x0 + x1) / 2, w = x1 - x0;
    box('plaster:#4f4b47', xc, y, backZ + .05, w, h, .08);
    box('glow:' + glow, xc, y + .16, backZ + .10, w - .24, h - .3, .05);
    box(frame, x0, y, backZ + .16, .16, h, .24); box(frame, x1, y, backZ + .16, .16, h, .24);
    box(frame, xc, y + h - .14, backZ + .16, w, .14, .24);
    box('stone:#c9c4bb', xc, y, backZ + .16, w, .06, .3);
  };
  // GROUND floor.
  windowBox(.06, -4.8, -1.2, 2.65, '#f7f3e8', 'plaster:#f1efea');
  box('glow:#9ed6ff', -3.0, .13, -4.16, 2.7, .055, .12);
  box(white, -3.0, 0, -4.02, 3.0, .16, .62);
  figure(-3.85, .16, -3.95, '2e3340', '2e3340', .95, true);
  figure(-2.95, .16, -3.92, 'cfc2ae', '786a5f', .98, false);
  figure(-2.05, .16, -3.9, '546b8c', '3f4656', .98, true);
  windowBox(.06, -.85, 1.9, 2.65, '#efe4d2', 'plaster:#8a674a');
  box('wood:#7f563c', .52, .08, -4.55, 1.3, 1.65, .18);
  windowBox(.06, 2.15, 6.6, 2.65, '#f7f3e9', 'plaster:#eceae4');
  rack(3.6, .1, -4.18, 1.9, ['315a8a', 'd8d3c8', 'b74350', 'efe9dc', '3e4655']);
  rack(5.55, .1, -4.18, 1.5, ['e7dfcc', '32435d', '8a9aa8', 'c9a889']);
  figure(4.65, .06, -3.95, 'd9d6ce', '3b4658', .95, true);
  figure(6.15, .06, -3.9, 'c33d4b', '3a3f50', .96, false);

  // LEVEL 1: LC Waikiki shops, teal lettering on white illuminated fascia boxes.
  windowBox(3.21, -4.8, -1.2, 2.55, '#f8f4e9');
  rack(-3.9, 3.2, -4.14, 1.9, ['f0ece0', '334d72', 'b9c2cb', 'd1ae8f', '3d3f47', 'c24c56']);
  figure(-3.0, 3.21, -3.9, '315a8b', '28324b', .98, false);
  figure(-2.05, 3.21, -3.9, 'e2ded4', '5f6a7c', .95, true);
  windowBox(3.21, -.72, 1.95, 2.55, '#f4ead8', 'plaster:#9b7452');
  box('wood:#9a6d4c', .6, 3.2, -4.55, 1.1, 1.75, .16);
  windowBox(3.21, 2.2, 6.65, 2.55, '#f8f5ec');
  rack(3.75, 3.2, -4.14, 1.65, ['d6d0c4', '2c4d7a', 'b93f4c', 'e8e4da', '303845']);
  figure(4.72, 3.21, -3.92, '2d6fa8', '303b4d', .99, false);
  figure(5.78, 3.21, -3.92, 'd9d7d0', '786a5a', .97, true);
  figure(6.35, 3.21, -3.9, '4b4e57', '2e3038', .98, false);
  // White projecting sign boxes under the L2 slab edge.
  box(white, -3.05, 5.32, -.69, 3.15, .63, .18);
  box('glow:#eef6f4', -3.05, 5.36, -.595, 3.0, .52, .02);
  sign(-3.05, 5.61, -.575, 2.55, .46, '', 'LC Waikiki', 'transparent', '#39c6bd', 0);
  box(white, 4.55, 5.32, -.69, 3.55, .63, .18);
  box('glow:#eef7f6', 4.55, 5.36, -.595, 3.36, .52, .02);
  sign(4.55, 5.61, -.575, 3.2, .46, 'ال سی وایکیکی', '', 'transparent', '#33c5bc', 0);

  // LEVEL 2: orange/wood shop at left, white fashion shop at right.
  windowBox(6.36, -6.85, -4.05, 2.45, '#f5e7d2', 'plaster:#b36a41');
  box('plaster:#b9592f', -6.6, 7.85, -4.52, 1.1, 1.05, .16);
  box('wood:#8b5b3f', -4.65, 6.36, -4.5, 1.3, 2.3, .16);
  rack(-5.65, 6.36, -4.16, 1.4, ['eadbc6', '7b4a36', 'c7a06c', '414750']);
  figure(-4.85, 6.36, -3.92, 'd7c7b0', '3d3b41', .96, true);
  windowBox(6.36, 2.05, 6.7, 2.45, '#f8f4e9', 'plaster:#ecebe6');
  box('glow:#c45b6c', .55, 6.95, -4.55, .55, .9, .08);
  box('plaster:#3d3c46', 4.2, 7.65, -4.55, 1.2, .62, .08);
  figure(3.2, 6.36, -3.9, 'e5dfd3', '5d4d43', .96, true);
  figure(4.35, 6.36, -3.9, '2e3645', '2e3649', .98, false);
  figure(5.4, 6.36, -3.9, 'b23d4b', '3a3c46', .96, true);

  // Red balcony band with yellow sale badge, and "THE" lettering.
  box('plaster:#a6212c', -5.25, 6.62, -.68, 2.45, .46, .18);
  box('plaster:#a6212c', -6.55, 6.58, -.5, .35, .42, .35);
  box('plaster:#a6212c', -4.05, 6.96, -.7, .55, .32, .15);
  b.ball('glow:#f4c336', -4.72, 6.85, -.57, .17, .17, .025, 14);
  b.ball('plaster:#c3343b', -4.72, 6.85, -.545, .09, .09, .015, 12);
  sign(-5.55, 6.85, -.575, .72, .26, '', 'THE', 'transparent', '#fff8ee', 0);

  // LEVEL 3 shops and orange corner wall.
  windowBox(9.51, -6.85, -4.1, 2.15, '#f6e6ce', 'plaster:#b9653d');
  box('plaster:#bb5b33', -6.5, 10.9, -4.52, 1.4, 1.0, .16);
  box('wood:#8f5e41', -4.55, 9.51, -4.5, 1.15, 2.2, .16);
  windowBox(9.51, -1.0, 6.65, 2.15, '#f8f4ea', 'plaster:#e9e7e2');
  figure(-5.0, 9.51, -3.95, 'e4d8c5', '4e4e57', .94, true);
  figure(-2.0, 9.51, -3.95, 'd0d3d5', '3e4654', .93, false);
  figure(4.8, 9.51, -3.95, 'dad4c8', '6a5a4e', .94, true);
  // A few balcony shoppers for scale.
  const shopper = (x, y, z, top, bottom) => {
    box('fabric:#' + bottom, x - .09, y, z, .16, .82, .16);
    box('fabric:#' + bottom, x + .09, y, z, .16, .82, .16);
    box('fabric:#' + top, x, y + .82, z, .38, .56, .22);
    b.ball('stone:#b9a58e', x, y + 1.52, z, .095, .115, .095, 8);
  };
  shopper(-5.9, 3.15, -.35, '3d4655', '2e323b'); shopper(-4.95, 3.15, -.25, 'e2ded3', '5c6576');
  shopper(-2.35, 3.15, -.2, 'bd4550', '383b44'); shopper(-1.4, 3.15, -.28, 'c7b89f', '434956');
  shopper(5.15, 3.15, -.25, '2e3e5a', '30333d'); shopper(6.25, 3.15, -.12, 'd9d2c3', '4a4c55');
  shopper(-5.7, 6.3, -.25, '465269', '2d3038'); shopper(-4.8, 6.3, -.18, 'd8ccb8', '4e4a48');
  shopper(4.2, 6.3, -.25, '33425e', '2e323c'); shopper(5.3, 6.3, -.2, 'c9c4b8', '4a4d59');
  shopper(5.85, 9.45, -.25, 'd5c6ae', '3e4250'); shopper(-5.5, 9.45, -.2, 'b85339', '30333d');

  // Ceiling with geometric white coffers, LED coves and dark linear slots.
  box('plaster:#e8e7e3', 0, 12.0, -1.2, 14.6, .22, 9.2);
  for (const x of [-4.6, -1.4, 2.0, 5.0]) {
    box('plaster:#f3f2ee', x, 11.84, -1.3, 2.1, .16, 7.4);
    box('glow:#fff5df', x + 1.22, 11.89, -1.3, .16, .055, 7.0);
  }
  box('metal:#3a3d40', .3, 11.94, -1.2, .14, .04, 5.4);
  box('glow:#ded9ff', -6.0, 11.92, 2.2, 1.8, .04, .36);
  box('glow:#fff3df', 6.0, 11.92, 2.2, 1.8, .04, .36);

  // ESCALATORS: three stacked flights descending left to right, with ads and LED edge.
  const esc = (xH, yH, xL, yL, z, clad, trim, ad, ink, samsung) => {
    const w = 1.05, N = 16, rise = (yH - yL) / N, going = (xL - xH) / N;
    const zFront = z + w / 2 + .18, zc = (slabZ + zFront) / 2, dp = zFront - slabZ;
    for (const [cx, yy, len] of [[xH - .95, yH, 1.9], [xL + .95, yL, 1.9]]) {
      box('plaster:#e7e5df', cx, yy - .32, zc, len, .30, dp);
      box('stone:#d6d2c9', cx, yy - .02, zc, len, .022, dp);
    }
    // Landing bridge guard rails (along X on the atrium edge).
    if (yH > 0) rail(yH, xH - 1.86, xH - .42, zFront - .04);
    if (yL > 0) rail(yL, xL + .42, xL + 1.86, zFront - .04);
    box('metal:#a9abad', xH - .11, yH - .005, z, .22, .02, w - .08);
    box('metal:#a9abad', xL + .11, yL - .005, z, .22, .02, w - .08);

    // Ribbed aluminium treads and dark risers.
    for (let i = 0; i < N; i++) {
      const x = xH + (i + .5) * going, top = yH - (i + 1) * rise;
      box('metal:#47494c', x, top - .24, z, going + .014, .22, w - .13);
      box('metal:#b7bbba', x, top - .02, z, going - .012, .02, w - .15);
      box('metal:#eceeed', x + going / 2 - .032, top - .018, z, .045, .022, w - .17);
      for (let j = 0; j < 3; j++) box('metal:#8d9192', x - going * .28 + j * going * .25, top - .002, z, .018, .006, w - .22);
    }
    // Truss side cladding, glass balustrades, rubber handrails, trims and soffit.
    for (const s of [-1, 1]) {
      const zs = z + s * w / 2;
      b.quad(clad, [xH - .1, yH + .46, zs], [xL + .1, yL + .46, zs], [xL + .1, yL - .58, zs], [xH - .1, yH - .58, zs]);
      b.quad(glassKey, [xH - .1, yH + .46, zs], [xL + .1, yL + .46, zs], [xL + .1, yL + .93, zs], [xH - .1, yH + .93, zs]);
      rod('#202023', [xH - .12, yH + .98, zs], [xL + .12, yL + .98, zs], .054, .054, 8);
      rod(trim, [xH - .1, yH + .46, zs], [xL + .1, yL + .46, zs], .026, .026, 6);
      rod(trim, [xH - .1, yH - .58, zs], [xL + .1, yL - .58, zs], .031, .031, 6);
      rod('metal:#202023', [xL + .12, yL + .98, zs], [xL + .46, yL + .98, zs], .052, .052, 7);
      rod('metal:#202023', [xH - .12, yH + .98, zs], [xH - .46, yH + .98, zs], .052, .052, 7);
    }
    b.quad(clad, [xH - .1, yH - .58, z - w / 2], [xL + .1, yL - .58, z - w / 2], [xL + .1, yL - .58, z + w / 2], [xH - .1, yH - .58, z + w / 2]);
    // Newel end boxes carrying the printed ad panels.
    box(clad, xH - .28, yH - .03, z, .22, .96, w + .03);
    box(clad, xL + .28, yL - .03, z, .22, .96, w + .03);
    box(trim, xH - .28, yH + .92, z, .24, .045, w + .05);
    box(trim, xL + .28, yL + .92, z, .24, .045, w + .05);
    // Printed Samsung Galaxy Note8 landing newels.
    if (ad) sign(xL + .28, yL + .40, z + w / 2 + .04, .86, .175, '', ad, 'transparent', ink, 0);
    if (samsung) sign(xH - .28, yH + .64, z + w / 2 + .04, .62, .11, '', samsung, 'transparent', ink, 0);
  };

  // Upper flight: black Galaxy Note8 ad boxes, silver underside, magenta glow at landing.
  esc(-3.4, 9.45, 2.5, 6.3, -.35, '#17171d', 'metal:#70747a', 'Galaxy Note8', '#f1f1f4', 'SAMSUNG');
  rod('glow:#e2a4ff', [1.0, 6.68, -.9], [2.5, 6.04, -.9], .035, .035, 8);
  box('glow:#e6b8ff', 3.0, 5.78, -.70, 2.2, .035, .07);
  // Middle flight: silver-white Galaxy Note8 cladding.
  esc(-3.4, 6.3, 2.5, 3.15, .80, 'metal:#ccd1d4', 'metal:#e6e8e8', 'Galaxy Note8', '#31343a', '');
  // Lower foreground flight: champagne/taupe faceted cladding.
  esc(-3.4, 3.15, 2.5, 0.0, 1.95, 'metal:#9c8270', 'metal:#d7c3ac', '', '', '');
  box('glow:#bcdcff', -4.6, .1, 2.7, 2.8, .03, .06);
}
