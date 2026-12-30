export const venue = {
  name: 'Sorin Cafe',
  fa: 'کافه سورین',
  photos: [
    'https://www.google.com/maps/place/?q=place_id:ChIJs5GJLXoBjj8RZ57ycqrZPxE', // Google Maps place "Cafe sorin کافه سورین", خيابان برادران مظفر شمالی, Tehran
    'https://lh3.googleusercontent.com/grass-cs/AL4_8WhxNAtAe4xJA9DQT130p9bbLtdWroCG-Ot7qJSvBiFjJie5ARbjEQ4IBuTZfmWWKslDBRc97vha3FFo5wdQwMXkkxcPphC8uAADe8S8id_oXQZ13VuNY0GkTG0HK0cLf4c7wZvP=w1200-h1500-k-no', // CIHM0ogKEICAgIDM8r77PA: red drink, black counter, shelf wall with colourful covers
    'https://lh3.googleusercontent.com/grass-cs/AL4_8WiuFv2AsKKybFqYw9jwFNn4-ZFv9SHlriZScmfRGgYN8KWrZCsxtFaa2KCK1VSMd23j3okcpQuc9XSEVyp2sv89R_1FeA1d1mojKNGwK6x3dgM6LBLXdQ_7z8QxUTtIwx5iIZJy=w1500-h2000-k-no', // CIHM0ogKEICAgIDM8v7YFQ: white stencil mural, hazard stripes, yellow rail, diamond-plate tray
  ],
  observed: 'Exact branch matched by the OSM node at the roster pin (35.7016932, 51.4039954) and Google Maps place ChIJs5GJLXoBjj8RZ57ycqrZPxE at 35.7016312, 51.4039775 on Baradaran Mazafar St, Tel +98 933 356 0000, rated 4.7 from 3 reviews and now permanently closed. Both owner photos are dated December 2019 and show only the interior: charcoal plaster walls, a large white stencil portrait with hand on the right wall, yellow/black diagonal hazard-stripe borders, a yellow painted steel rail/frame with grey panelled screen and upward yellow arrow, matte black ceiling with track spotlights; a full-height black grid shelving wall filled with colourful square illustrated covers under purple-pink accent light; a long black bar counter with dark wood stools; matte black tables and black metal chairs with dark wood slats; a diamond-plate steel tray with white napkin and chocolate dessert cup; a tall red iced drink with mint and lemon on a black tabletop.',
  estimated: 'Only two tight interior detail photographs exist; the facade, entrance, floor, exact room dimensions, and how the mural wall joins the shelving/bar wall are not visible and are understated or inferred. Interior 6.4 x 8.2 m, wall positions, table/bar arrangement, concealed rear/left wall areas, ceiling height, cover artwork, and stencil contours are reconstructed and simplified in original geometry. Since the cafe is marked permanently closed, its present condition is unknown.',
  width: 6.4, depth: 8.2, entry: 0, eye: [-0.15, -0.8, 0.04], aim: [0.20, -6.0],
  solids: [
    [-3.15,-4.1,.05,4.1],[3.15,-4.1,.05,4.1],[0,-8.15,3.2,.05],
    [-1.975,-.05,1.225,.05],[1.975,-.05,1.225,.05],
    [-2.74,-5.55,.36,1.46],[0,-7.9,2.75,.21],[2.74,-1.42,.12,.72],
    [-1.45,-2.0,.38,.38],[-1.45,-1.38,.24,.24],[-1.45,-2.62,.24,.24],
    [1.45,-2.0,.38,.38],[1.45,-1.38,.24,.24],[1.45,-2.62,.24,.24],
    [1.45,-4.35,.38,.38],[1.45,-3.73,.24,.24],[1.45,-4.97,.24,.24],
    [1.45,-6.45,.38,.38],[1.45,-5.83,.24,.24],[1.45,-7.07,.24,.24],
    [-2.08,-4.35,.19,.19],[-2.08,-5.15,.19,.19],[-2.08,-5.95,.19,.19],[-2.08,-6.75,.19,.19],
  ],
};

export function draw(b, sign) {
  const W = 6.4, D = 8.2, H = 3.25, RX = 3.094;
  const box = (k, x, y, z, w, h, d) => b.box(k, x, y, z, w, h, d);
  const rod = (k, a, c, r = .012, r2 = r, n = 6) => b.rod(k, a, c, r, r2, n);
  const rp = (s, t, x = RX) => [x, t, -s];
  const rq = (k, a, c, d, e, x = RX) => b.quad(k, rp(a[0], a[1], x), rp(c[0], c[1], x), rp(d[0], d[1], x), rp(e[0], e[1], x));
  const rt = (k, a, c, d, x = RX) => b.quad(k, rp(a[0], a[1], x), rp(c[0], c[1], x), rp(d[0], d[1], x), rp(d[0], d[1], x));

  // Dark concrete shell, charcoal walls and black ceiling.
  box('concrete:#1f2022', 0, -.16, -D / 2, W, .158, D);
  b.floor('concrete:#2b2c2f', 0, -D / 2, W, D, 0);
  box('plaster:#34363a', -3.15, 0, -D / 2, .10, H, D);
  box('plaster:#3a3c40', 3.15, 0, -D / 2, .10, H, D);
  box('plaster:#202124', 0, 0, -8.15, W, H, .10);
  b.floor('plaster:#16171a', 0, -D / 2, W, D, H);
  // Understated, unobserved street frontage with recessed doorway and small name sign.
  box('plaster:#292a2d', -1.975, 0, -.05, 2.45, H, .10);
  box('plaster:#292a2d', 1.975, 0, -.05, 2.45, H, .10);
  box('plaster:#242528', 0, 2.40, -.05, 1.50, .85, .10);
  box('metal:#141518', -.79, 0, .015, .08, 2.46, .13);
  box('metal:#141518', .79, 0, .015, .08, 2.46, .13);
  box('metal:#141518', 0, 2.41, .015, 1.66, .09, .13);
  box('metal:#2e3033', 0, .004, .015, 1.50, .018, .08);
  box('metal:#17181b', 0, 2.50, .035, 2.05, .62, .05);
  sign(0, 2.82, .072, 1.72, .37, 'کافه سورین', 'Cafe sorin', 'transparent', '#dfa51f', 0);
  // Skirting.
  box('metal:#111214', -3.095, 0, -D / 2, .025, .09, D - .1);
  box('metal:#111214', 3.095, 0, -D / 2, .025, .09, D - .1);
  box('metal:#111214', 0, 0, -8.09, W - .1, .09, .025);

  // Right-wall mural: white stencil man with hat and raised hand, carved by dark gaps.
  const white = '#e9e8e0', cut = '#3a3c40';
  const M = (k, pts, x = RX) => rq(k, pts[0], pts[1], pts[2], pts[3], x);
  // hat crown and brim
  M(white, [[3.34,2.68],[3.24,3.02],[3.72,3.16],[3.98,2.68]]);
  M(white, [[3.24,3.02],[3.52,3.12],[3.84,3.13],[3.72,3.16]], 3.092);
  M(white, [[3.98,2.68],[3.84,3.13],[4.10,2.96],[4.18,2.72]]);
  M(white, [[3.18,2.64],[3.28,2.73],[3.46,2.70],[3.40,2.54]]);
  M(white, [[4.10,2.68],[4.22,2.72],[4.20,2.47],[4.02,2.55]]);
  // face blocks
  M(white, [[3.06,2.54],[3.04,2.10],[3.36,1.97],[3.42,2.54]]);
  M(white, [[3.42,2.54],[3.36,1.97],[3.90,1.96],[4.09,2.55]]);
  M(white, [[4.09,2.55],[3.90,1.96],[4.18,2.16],[4.24,2.42]]);
  M(white, [[2.96,2.12],[2.88,2.06],[3.20,1.70],[3.36,1.80]]);
  M(white, [[4.18,2.16],[4.08,2.02],[3.82,1.84],[3.90,1.96]]);
  // carved hat band, eye sockets, nose/moustache and goatee
  M(cut, [[3.26,2.62],[3.30,2.68],[4.14,2.68],[4.10,2.58]], 3.090);
  M(cut, [[3.12,2.34],[3.24,2.46],[3.42,2.42],[3.32,2.26]], 3.090);
  M(cut, [[3.58,2.44],[3.80,2.47],[3.95,2.34],[3.72,2.23]], 3.090);
  M(cut, [[3.42,2.34],[3.47,2.10],[3.60,2.08],[3.62,2.32]], 3.090);
  M(cut, [[3.28,1.99],[3.86,1.99],[3.82,1.85],[3.34,1.85]], 3.090);
  // nose, lip and jaw highlights over the gaps
  M(white, [[3.39,2.32],[3.42,2.12],[3.56,2.10],[3.58,2.30]], 3.086);
  M(white, [[3.34,1.84],[3.78,1.84],[3.70,1.62],[3.42,1.62]], 3.088);
  M(cut, [[3.43,1.62],[3.70,1.62],[3.61,1.46],[3.50,1.46]], 3.090);
  // neck, collar and shoulder fragments
  M(white, [[3.40,1.48],[3.69,1.48],[3.82,1.16],[3.28,1.16]]);
  M(white, [[2.98,1.54],[3.30,1.18],[3.22,1.34],[3.06,1.66]]);
  M(white, [[3.84,1.16],[4.06,1.56],[4.25,1.44],[3.94,1.12]]);
  M(white, [[2.64,1.48],[2.92,1.62],[3.04,1.32],[2.82,1.22]]);
  // raised hand on the left of the face, fingers spread toward the back wall
  M(white, [[4.38,2.42],[4.30,1.99],[4.76,1.91],[4.93,2.38]]);
  M(white, [[4.34,2.38],[4.60,2.50],[4.48,2.22],[4.31,2.12]]);
  M(white, [[4.82,2.36],[5.19,2.25],[5.17,2.16],[4.82,2.24]]);
  M(white, [[4.84,2.20],[5.30,2.08],[5.28,1.99],[4.84,2.08]]);
  M(white, [[4.84,2.04],[5.25,1.90],[5.21,1.82],[4.82,1.92]]);
  M(white, [[4.76,1.90],[5.10,1.72],[5.02,1.64],[4.66,1.84]]);
  M(white, [[4.42,1.92],[4.74,1.76],[4.52,1.40],[4.28,1.56]]);
  M(cut, [[4.46,2.07],[4.56,2.18],[4.70,2.08],[4.56,2.01]], 3.088);
  M(cut, [[4.20,2.22],[4.30,2.32],[4.43,2.12],[4.31,2.04]], 3.088);

  // Hazard-stripe bands on the right wall and screen.
  function hazBand(p0, p1, width, n, x = RX) {
    const vs = p1[0] - p0[0], vt = p1[1] - p0[1], len = Math.hypot(vs, vt);
    const us = vs / len, ut = vt / len, ps = -ut * width / 2, pt = us * width / 2;
    const step = len / n, skew = step * .58;
    for (let i = 0; i < n; i++) {
      const l0 = i * step, l1 = l0 + step;
      const A = [p0[0] + us * l0 + ps, p0[1] + ut * l0 + pt];
      const B = [p0[0] + us * (l0 + skew) - ps, p0[1] + ut * (l0 + skew) - pt];
      const C = [p0[0] + us * (l1 + skew) - ps, p0[1] + ut * (l1 + skew) - pt];
      const D = [p0[0] + us * l1 + ps, p0[1] + ut * l1 + pt];
      rq(i % 2 ? '#dfa11d' : '#151618', A, B, C, D, x);
    }
  }
  hazBand([2.42, 1.05], [2.42, 3.12], .16, 13);
  hazBand([5.84, 1.05], [5.84, 2.58], .15, 9);
  hazBand([2.68, 1.24], [5.28, 1.53], .105, 14);
  // Yellow upward arrow below the face.
  rq('#dfa11d', [2.47, .93], [2.63, .93], [2.63, 1.46], [2.47, 1.46], 3.082);
  rt('#dfa11d', [2.27, 1.44], [2.83, 1.44], [2.55, 1.81], 3.080);

  // Yellow industrial rail, grey screen and overhead beam near the front right.
  for (const z of [-.72, -1.42, -2.12]) box('metal:#dfa01d', 2.72, 0, z, .065, 1.28, .065);
  box('metal:#dfa01d', 2.72, 1.21, -1.42, .075, .07, 1.50);
  box('metal:#dfa01d', 2.72, .55, -1.42, .055, .055, 1.50);
  box('metal:#5c6165', 2.76, .16, -1.42, .03, .96, 1.32);
  for (let i = 0; i < 5; i++) box('metal:#70757a', 2.742, .19, -.90 - i * .26, .018, .90, .03);
  hazBand([.80, .92], [2.04, .27], .12, 12, 2.732);
  hazBand([.82, .30], [2.02, .30], .10, 11, 2.732);
  box('metal:#dfa01d', 2.42, 2.93, -1.42, .10, .12, 1.95);
  box('metal:#dfa01d', 2.76, 2.93, -.72, .70, .11, .10);
  box('metal:#dfa01d', 2.76, 2.93, -2.12, .70, .11, .10);
  rod('metal:#1b1c1f', [2.42, 3.05, -.85], [2.42, H, -.85], .014);
  rod('metal:#1b1c1f', [2.42, 3.05, -1.98], [2.42, H, -1.98], .014);

  // Full-height black shelving wall on the rear wall, packed with illustrated covers.
  const shelfZ = -7.89, backZ = -8.07;
  box('metal:#141518', 0, 0, backZ, 5.50, 3.04, .05);
  box('metal:#17181b', 0, .02, shelfZ, 5.44, .30, .40);
  box('metal:#0f1012', 0, 0, shelfZ - .01, 5.24, .04, .34);
  const sx = [-2.72, -1.94, -1.16, -.38, .40, 1.18, 1.96, 2.72];
  for (let i = 0; i < sx.length; i++) {
    const w = i === 4 ? .17 : .058;
    box('metal:#17181b', sx[i], .30, shelfZ, w, 2.72, .43);
  }
  const boards = [.84, 1.38, 1.92, 2.46, 2.98];
  for (const y of boards) box('metal:#17181b', 0, y, shelfZ, 5.46, .035, .41);
  box('metal:#101113', 0, 3.015, shelfZ, 5.48, .045, .45);
  // Purple-pink accent light strips under the top shelf, as in the first photo.
  box('glow:#c56bff', 1.36, 2.955, -7.70, 1.95, .022, .027);
  box('glow:#a85cff', -1.38, 2.955, -7.70, 1.55, .018, .027);
  box('glow:#d477ff', 2.38, 1.405, -7.70, .55, .018, .025);
  // Covers: deterministic grid of varied colour, size, stack and tiny printed motifs.
  const pal = ['#c94b3f', '#dba23a', '#3f7d9c', '#4f8a6a', '#c26a9d', '#e3c66d',
    '#7a5ca8', '#d06f3f', '#5aa5a0', '#e8dfc8', '#a7425a', '#3d5b8f', '#e07b54', '#6b8e4e'];
  const pal2 = ['#f1e6cd', '#23252b', '#eebf3b', '#d8d2c0', '#b74a63', '#4a9c9a'];
  const rowY = [.335, .878, 1.418, 1.958, 2.498];
  const rowH = [.50, .50, .50, .49, .47];
  function cover(x, y, w, h, col, accent, mx, my, mi) {
    const z = -7.765, fz = z + .020;
    box(col, x, y, z, w, h, .035);
    box('#1a1b1e', x, y - .012, z - .005, w + .018, .014, .042);
    if (mi % 3 === 0) {
      b.quad(accent, [x - w * .34, y + h * .62, fz], [x + w * .34, y + h * .62, fz],
        [x + w * .34, y + h * .80, fz], [x - w * .34, y + h * .80, fz]);
    } else if (mi % 3 === 1) {
      box(accent, x - w * .12, y + h * .44, fz - .004, w * .28, h * .30, .008);
      box(accent, x + w * .20, y + h * .16, fz - .004, w * .18, h * .18, .008);
    } else {
      b.quad(accent, [x - w * .32, y + h * .24, fz], [x + w * .32, y + h * .24, fz],
        [x + w * .18, y + h * .54, fz], [x - w * .18, y + h * .54, fz]);
      box(col === '#e8dfc8' ? '#22242a' : '#1f2024', mx, my, fz - .003, w * .16, h * .07, .007);
    }
  }
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 7; c++) {
      const id = r * 7 + c;
      if (id % 13 === 5) continue;
      const lo = sx[c] + .04, hi = sx[c + 1] - .04, mid = (lo + hi) / 2;
      const base = rowY[r] + .045 + ((id * 3) % 4) * .008;
      const col = pal[(id * 5 + r * 2) % pal.length];
      const ac = pal2[(id * 2 + r) % pal2.length];
      if ((r + c * 2) % 3 === 1) {
        const h1 = .30 + ((id * 2) % 3) * .018, h2 = .28 + ((id + r) % 3) * .022;
        cover(mid - .145, base, .24, h1, col, ac, mid - .145, base + .07, id);
        cover(mid + .145, base + .01, .23, h2, pal[(id * 7 + 3) % pal.length],
          pal2[(id + 3) % pal2.length], mid + .145, base + .08, id + 1);
      } else if ((r * 3 + c) % 4 === 0) {
        cover(mid, base, .48, .30, col, ac, mid, base + .07, id);
        box(pal[(id + 5) % pal.length], mid + .04, base + .30, -7.76, .26, .028, .03);
      } else {
        const w = .37 + ((id * 3) % 3) * .015, h = .31 + ((id + r) % 3) * .02;
        cover(mid, base, w, h, col, ac, mid, base + .07, id);
      }
      if (id % 9 === 2) box('#141518', mid, base + .28, -7.755, .018, .25, .04);
    }
  }
  // Glassware/bottles and a short shelf behind the left bar.
  box('metal:#17181b', -3.02, 1.85, -5.55, .16, .045, 2.35);
  for (let i = 0; i < 6; i++) {
    const z = -4.55 - i * .38;
    b.lathe(i % 2 ? 'glass:#9fb4b8' : '#3a2f28', -2.98, z, 1.895,
      i % 2 ? [[.032, 0], [.028, .10], [.016, .20]] : [[.036, 0], [.04, .13], [.014, .24]], 8);
  }

  // Long black bar counter on the left with dark timber stools.
  box('metal:#0f1012', -2.80, 0, -5.55, .44, .08, 2.67);
  box('metal:#1d1e21', -2.80, .08, -5.55, .52, .96, 2.75);
  for (let i = 0; i < 9; i++) box('wood:#2e2621', -2.536, .16, -4.28 - i * .315, .022, .80, .035);
  box('wood:#211a16', -2.74, 1.04, -5.55, .72, .06, 2.90);
  box('metal:#3b2d1b', -2.382, 1.036, -5.55, .025, .065, 2.90);
  rod('metal:#1a1b1e', [-2.29, .21, -4.25], [-2.29, .21, -6.85], .024);
  for (const z of [-4.45, -5.55, -6.65]) rod('metal:#1a1b1e', [-2.29, .21, z], [-2.38, .21, z], .018);
  function stool(x, z) {
    b.disc('metal:#17181b', x, z, .01, .19, .19, .035, 12);
    rod('metal:#17181b', [x, .04, z], [x, .73, z], .025, .032);
    rod('metal:#17181b', [x + .02, .30, z - .15], [x + .02, .30, z + .15], .014);
    rod('metal:#17181b', [x - .10, .30, z], [x + .14, .30, z], .014);
    b.disc('wood:#674328', x, z, .73, .175, .175, .045, 14);
    for (const dz of [-.13, .13])
      rod('metal:#17181b', [x + .14, .76, z + dz], [x + .17, 1.04, z + dz], .014);
    box('wood:#593923', x + .165, .93, z, .035, .13, .34);
    box('wood:#472e1d', x + .165, .86, z, .032, .035, .32);
  }
  for (const z of [-4.35, -5.15, -5.95, -6.75]) stool(-2.08, z);

  // Matte black tables and black metal/dark-wood slat chairs.
  function table(x, z, w = .68, d = .68) {
    box('metal:#111214', x, .10, z, w - .10, .055, d - .10);
    for (const ax of [-1, 1]) for (const az of [-1, 1]) {
      box('metal:#111214', x + ax * (w / 2 - .055), 0, z + az * (d / 2 - .055), .035, .70, .035);
      rod('metal:#111214', [x + ax * (w / 2 - .055), .14, z - az * (d / 2 - .055)],
        [x + ax * (w / 2 - .055), .58, z + az * (d / 2 - .055)], .014);
    }
    box('wood:#171516', x, .695, z, w, .045, d);
    box('metal:#0d0e10', x, .683, z, w + .012, .014, d + .012);
  }
  function chair(x, z, dir) {
    for (const sx2 of [-1, 1]) for (const sz of [-1, 1])
      box('metal:#17181b', x + sx2 * .165, 0, z + sz * .165, .026, .44, .026);
    rod('metal:#17181b', [x - .165, .16, z - .165], [x + .165, .16, z + .165], .013);
    rod('metal:#17181b', [x + .165, .16, z - .165], [x - .165, .16, z + .165], .013);
    box('metal:#151619', x, .43, z, .40, .028, .40);
    box('wood:#2a2622', x, .455, z, .38, .032, .38);
    const bz = z - dir * .185;
    for (const sx2 of [-1, 1])
      box('metal:#17181b', x + sx2 * .165, .45, bz, .026, .45, .026);
    box('wood:#3c2b21', x, .79, bz, .39, .085, .034);
    box('wood:#3c2b21', x, .67, bz, .37, .06, .032);
    box('metal:#17181b', x, .58, bz, .33, .022, .022);
  }
  // four tables with paired chairs on the room sides, clear entrance aisle
  table(-1.45, -2.0); chair(-1.45, -1.38, -1); chair(-1.45, -2.62, 1);
  table(1.45, -2.0); chair(1.45, -1.38, -1); chair(1.45, -2.62, 1);
  table(1.45, -4.35); chair(1.45, -3.73, -1); chair(1.45, -4.97, 1);
  table(1.45, -6.45); chair(1.45, -5.83, -1); chair(1.45, -7.07, 1);
  // dark bench/console silhouette under the mural near the rear right corner
  box('metal:#151619', 2.82, .46, -6.7, .42, .08, 1.9);
  for (const z of [-5.9, -6.7, -7.5]) box('metal:#17181b', 2.82, 0, z, .30, .46, .04);

  // Photo-specific tabletop details: red iced drink, and steel tray with napkin and dessert cup.
  table;
  // Tall red cocktail on the front-left table (mint, lemon, black straw).
  const gx = -1.46, gz = -1.96, gy = .741;
  b.lathe('glass:#cfe0e6', gx, gz, gy, [[.040, 0], [.056, .05], [.052, .22]], 10);
  b.lathe('#b51f3a', gx, gz, gy + .006, [[.034, 0], [.048, .04], [.044, .16]], 10);
  rod('#111214', [gx - .01, gy + .18, gz], [gx - .06, gy + .43, gz - .02], .009);
  b.disc('#e7c73b', gx + .045, gz, gy + .205, .045, .045, .012, 10);
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1;
    b.quad('#4e8b4c', [gx - .02, gy + .22, gz],
      [gx + .06 * Math.cos(a), gy + .27, gz + .05 * Math.sin(a)],
      [gx + .11 * Math.cos(a), gy + .23, gz + .09 * Math.sin(a)],
      [gx + .03 * Math.cos(a), gy + .20, gz + .03 * Math.sin(a)]);
  }
  // Diamond-plate tray, napkin and dessert cup on the front-right table.
  const tx = 1.45, tz = -2.0, ty = .741;
  box('metal:#6b7075', tx, ty, tz, .54, .02, .40);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
    const px = tx - .20 + i * .10, pz = tz - .135 + j * .09;
    box('metal:#9da3a8', px, ty + .02, pz, .034, .004, .010);
    box('metal:#9da3a8', px, ty + .02, pz, .010, .004, .034);
  }
  box('#e7e2d8', tx - .08, ty + .02, tz + .05, .22, .008, .22);
  b.lathe('#4a2c1d', tx + .10, tz - .03, ty + .024, [[.044, 0], [.051, .03], [.051, .07]], 10);
  b.lathe('#f2eadb', tx + .10, tz - .03, ty + .094, [[.052, 0], [.052, .075]], 10);
  b.lathe('#4a2c1d', tx + .10, tz - .03, ty + .169, [[.052, 0], [.054, .04]], 10);
  b.lathe('#f5eee0', tx + .10, tz - .03, ty + .209, [[.054, 0], [.060, .025], [.050, .06], [.020, .072]], 10);
  rod('#111214', [tx + .095, ty + .27, tz - .03], [tx + .03, ty + .51, tz - .06], .010);
  // A dark tumbler on the two rear tables.
  for (const [x, z] of [[1.35, -4.5], [1.56, -6.36]]) {
    b.lathe('glass:#9fb0b4', x, z, .741, [[.035, 0], [.04, .02], [.042, .11]], 9);
    b.lathe('#231a14', x, z, .743, [[.030, 0], [.034, .02], [.036, .09]], 9);
  }

  // Matte black ceiling track lights with warm white glowing heads.
  box('metal:#111214', 1.55, 3.16, -3.7, .045, .045, 5.4);
  box('metal:#111214', -1.35, 3.16, -4.1, .045, .045, 4.6);
  function spot(x, z, ax, az, aimY = 1.7) {
    const y = 3.12, axx = x + ax, azz = z + az;
    rod('metal:#1d1e21', [x, y, z], [axx, aimY + .35, azz], .036, .052, 8);
    b.ball('glow:#fff1cf', axx, aimY + .30, azz, .055, .07, .055, 8);
  }
  spot(1.55, -1.3, -.65, -.55); spot(1.55, -2.9, -.10, -.25);
  spot(1.55, -4.6, .55, -.25); spot(1.55, -6.2, -.35, -.65);
  spot(-1.35, -1.9, .55, -.55); spot(-1.35, -4.1, .55, -.55);
  spot(-1.35, -6.0, .35, -.35);
  // One white cylindrical spotlight close to the mural, seen in the second photo.
  rod('metal:#e6e5df', [2.55, 3.22, -2.75], [2.96, 3.05, -3.05], .045, .060, 9);
  b.disc('glow:#fff4d8', 2.99, -3.08, 2.955, .055, .055, .025, 10);
  // Small black ceiling conduit runs and junction boxes.
  rod('metal:#1b1c1f', [-2.7, 3.20, -.8], [-2.7, 3.20, -7.2], .018);
  box('metal:#1b1c1f', -2.7, 3.13, -2.0, .12, .10, .10);
  box('metal:#1b1c1f', -2.7, 3.13, -5.4, .12, .10, .10);
}
