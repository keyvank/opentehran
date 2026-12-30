// Persia Hotel (هتل پرشیا), Hafez St. before Kolej crossroads, Enghelab, Tehran.
// 3-star, five floors, 80 rooms, built 1380 (2001), renovated 1394 (2015).
// Researched photos (eghamat24 TehranHotels/PersiaHotel.html, coordinates 35.702071,51.413062):
// Tehran-Persia-05 street facade (sawtooth white cladding, grey metal panels, ribbon glazing,
// triangular red-lettered pediment, rosette and curved PERSIA HOTEL corner tower); -14 and -15
// lobby (curved timber reception, flags, plum club chairs, white floral pedestal, relief wall
// with fireplace, crystal bowl chandeliers, marble medallion floor); -07 breakfast room;
// -02, -06, -08 to -13 guest rooms and kitchenette.
export const venue = {
  name: 'Persia Hotel', fa: 'هتل پرشیا',
  photos: ['https://www.eghamat24.com/TehranHotels/PersiaHotel.html'], // Tehran-Persia-05, -14, -15, -07, -02, -06, -08..-13 inspected
  observed: 'Exact Tehran branch on Hafez Street just south of Enghelab: 3-star five-storey hotel with grey aluminium-panel facade, four blue-green ribbon window rows, left-hand white sawtooth cladding stepping down diagonally, and a large triangular white pediment carrying raised red هتل پرشیا and PERSIA HOTEL lettering around a red-and-blue rosette medallion. Right corner is a rounded grey metal tower with vertical red PERSIA HOTEL letters. Lobby has a dark timber reception desk on the left with a wall map and key rack under a row of international flags, cream marble floor with dark border bands and a circular floral medallion, plum leather club chairs around a white carved pedestal overflowing with red, white and pink flowers, a second white stepped flower plinth, a rose stone relief wall with repeated figures, central fireplace and flags, wood-coffered ceiling and square crystal bowl chandeliers.',
  estimated: 'Ground-floor door leaves, transom mullions and exact canopy soffit are below the crop in the street photo and inferred as dark-framed clear glass; entrance centred under the pediment. Sawtooth boundary positions estimated in perspective, upper storeys fitted with four window rows for a five-floor building; interior room layout, full rear rooms and breakfast hall beyond the lobby left shallow. Flowers, ceiling bays, furniture spacing and relief figure details simplified.',
  width: 11.6, depth: 9.2, entry: -0.3, eye: [-1.5, 9.8, 0.46], aim: [0.4, 0.0],
  solids: [[0,-9.05,5.8,.15],[-5.68,-4.55,.14,4.55],[5.68,-4.55,.14,4.55],[4.78,-.28,1.08,1.08],
    [-5.18,-.06,.62,.22],[3.3,-.06,1.18,.22],[-2.975,-.05,1.675,.08],[1.475,-.05,.775,.08],
    [-4.25,-3.05,.72,1.45],[-5.25,-3.3,.38,2.1],[1.35,-4.3,.46,.46],
    [-.08,-4.65,.46,.46],[2.82,-4.55,.46,.46],[1.55,-6.85,1.28,.48],[3.5,-5.3,.98,.72],
    [-1.9,-6.0,.28,.28],[1.9,-8.8,2.35,.22]],
};

const tau = Math.PI * 2, { sin, cos, abs } = Math;

// Sloped solid bar between two XY points, extruded in Z.
function bar2(b, key, a, c, w, z0, z1) {
  const dx = c[0] - a[0], dy = c[1] - a[1], L = Math.hypot(dx, dy);
  if (!L) return;
  const nx = -dy / L * w / 2, ny = dx / L * w / 2;
  const p = (q, s, z) => [q[0] + nx * s, q[1] + ny * s, z];
  b.quad(key, p(a, 1, z1), p(a, -1, z1), p(c, -1, z1), p(c, 1, z1));
  b.quad(key, p(a, 1, z0), p(a, -1, z0), p(c, -1, z0), p(c, 1, z0));
  b.quad(key, p(a, 1, z0), p(a, 1, z1), p(c, 1, z1), p(c, 1, z0));
  b.quad(key, p(a, -1, z0), p(a, -1, z1), p(c, -1, z1), p(c, -1, z0));
}

export function draw(b, sign) {
  const metal = 'metal:#70757a', metal2 = 'metal:#686d72', darkMetal = 'metal:#585d61',
    silver = 'metal:#b9bec1', white = 'plaster:#e1e3e0', white2 = 'plaster:#d8dad7',
    frame = 'metal:#2c383e', red = 'metal:#c6202a', plum = 'fabric:#5e2538',
    plumDark = 'fabric:#461d2c', wood = 'wood:#75462b', woodDark = 'wood:#4e2d1c',
    cream = 'plaster:#ded1bc', marble = 'stone:#d9cbB8', gold = 'metal:#b9974d';
  const L = -5.7, flatR = 4.5, R = 5.6, H = 15.66;

  // ---------- outer shell and upper storeys ----------
  b.box('concrete:#74797c', -0.5, 3.86, -4.7, 10.45, H - 3.86, 9.0);
  b.box('concrete:#7a7e80', 0, 3.58, -4.55, 11.3, .28, 9.05);
  b.box('metal:#6b7074', -0.5, 3.86, -0.08, 10.4, 11.8, .34);
  b.box(silver, -0.5, H - .04, -0.1, 10.52, .12, .44);
  b.box(darkMetal, -5.72, 0, -4.6, .16, H, 9.2);
  b.box(darkMetal, 5.66, 0, -4.6, .16, H, 9.2);

  // four ribbon window rows with individual teal panes and dark mullions
  const rows = [4.55, 7.5, 10.45, 13.4], winH = .9, xL = -5.62, xR = 4.48, panes = 16;
  const tints = ['glass:#4f8295', 'glass:#3d6d80', 'glass:#5c90a2', 'glass:#44768a'];
  for (const y0 of rows) {
    b.quad('#263c46', [xL, y0, -0.03], [xR, y0, -0.03], [xR, y0 + winH, -0.03], [xL, y0 + winH, -0.03]);
    const pw = (xR - xL) / panes;
    for (let i = 0; i < panes; i++) {
      const a = xL + i * pw, c = a + pw;
      b.quad(tints[(i * 2 + i * i) % 4], [a, y0, .005], [c, y0, .005], [c, y0 + winH, .005], [a, y0 + winH, .005]);
      if (i % 5 === 2) b.quad('#7fa9b6', [a + .09, y0 + .16, .012], [a + .17, y0 + .16, .012],
        [a + .33, y0 + winH - .17, .012], [a + .25, y0 + winH - .17, .012]);
      if (i) b.box(frame, a, y0, .04, .045, winH, .08);
    }
    b.box(frame, xL, y0, .04, .045, winH, .08);
    b.box(frame, xR, y0, .04, .045, winH, .08);
    b.box(silver, 0, y0 - .075, .055, 11.25, .09, .14);
    b.box(silver, 0, y0 + winH - .015, .055, 11.25, .09, .14);
  }

  // grey spandrel panels with joints
  const bands = [
    { y0: 5.45, y1: 7.5, xb: -2.55, xt: -1.4 },
    { y0: 8.4, y1: 10.45, xb: -1.75, xt: -0.7 },
    { y0: 11.35, y1: 13.4, xb: -0.18, xt: 0.62 },
    { y0: 14.3, y1: 15.54, xb: 1.0, xt: 1.85 },
  ];
  const greys = ['metal:#6d7277', 'metal:#74797d', 'metal:#696e73', 'metal:#71767a'];
  for (const band of bands) {
    const cols = 14, cw = 10.15 / cols;
    for (let j = 0; j < cols; j++) {
      const x = -5.67 + cw * (j + .5);
      b.box(greys[(j * 3 + Math.round(band.y0)) % 4], x, band.y0 + .015, .0, cw - .014, band.y1 - band.y0 - .03, .05);
    }
    // signature diagonal white cladding panel, stepping left as it descends
    const edge = y => band.xb + (band.xt - band.xb) * (y - band.y0) / (band.y1 - band.y0);
    b.quad(white, [L, band.y0, .05], [edge(band.y0), band.y0, .05], [edge(band.y1), band.y1, .05], [L, band.y1, .05]);
    b.quad(white2, [L, band.y0, .048], [edge(band.y0), band.y0, .048], [edge(band.y0 + .02), band.y0 + .02, .048], [L, band.y0 + .02, .048]);
    for (let x = L + .72; x < band.xt - .05; x += .72) {
      const yb = x <= band.xb ? band.y0 : band.y0 + (x - band.xb) * (band.y1 - band.y0) / (band.xt - band.xb);
      if (band.y1 - yb > .08) b.box('#9da2a4', x, yb, .057, .017, band.y1 - yb, .012);
    }
    bar2(b, silver, [band.xb, band.y0], [band.xt, band.y1], .055, .03, .085);
  }

  // ---------- curved corner tower with raised vertical lettering ----------
  const TX = 4.78, TZ = -0.28, TR = 1.06;
  function cylBand(y0, y1, r, key, segs = 24, gap = 0) {
    for (let i = 0; i < segs; i++) {
      const a0 = i * tau / segs + gap, a1 = (i + 1) * tau / segs - gap;
      const P = (a, y) => [TX + r * sin(a), y, TZ + r * cos(a)];
      b.quad(key, P(a0, y0), P(a1, y0), P(a1, y1), P(a0, y1));
    }
  }
  cylBand(0, H - .1, TR - .03, '#404548', 20);
  for (let i = 0; i < 18; i++) {
    const a0 = i * tau / 18 + .025, a1 = (i + 1) * tau / 18 - .025;
    const key = ['metal:#6f7479', 'metal:#777c81', 'metal:#696e73', 'metal:#72777c'][i % 4];
    const P = (a, y) => [TX + TR * sin(a), y, TZ + TR * cos(a)];
    b.quad(key, P(a0, 0), P(a1, 0), P(a1, H - .12), P(a0, H - .12));
  }
  for (const y of [3.84, 6.95, 9.95, 12.95, 15.44]) cylBand(y, y + .11, TR + .018, silver, 24);
  b.disc('metal:#666b6f', TX, TZ, H - .12, TR, TR, .17, 20);
  b.disc('metal:#8d9295', TX, TZ, H + .05, TR * .82, TR * .82, .05, 20);

  const G = {
    P: [[0,0,0,1],[0,1,.62,1],[.62,1,.62,.52],[0,.52,.62,.52]],
    E: [[0,0,0,1],[0,1,.58,1],[0,.5,.5,.5],[0,0,.58,0]],
    R: [[0,0,0,1],[0,1,.62,1],[.62,1,.62,.52],[0,.52,.62,.52],[.28,.52,.62,0]],
    S: [[.62,1,0,1],[0,1,0,.54],[0,.54,.62,.54],[.62,.54,.62,0],[.62,0,0,0]],
    I: [[.31,0,.31,1]],
    A: [[0,0,.31,1],[.31,1,.62,0],[.16,.4,.46,.4]],
    H: [[0,0,0,1],[.62,0,.62,1],[0,.5,.62,.5]],
    O: [[.05,0,.05,1],[.05,1,.57,1],[.57,1,.57,0],[.57,0,.05,0]],
    T: [[0,1,.62,1],[.31,1,.31,0]],
    L: [[0,0,0,1],[0,0,.58,0]],
  };
  const lx = TX - .1, lz0 = .79, lz1 = .855;
  [...'PERSIAHOTEL'].forEach((ch, i) => {
    const yc = 14.2 - i * .84 - (i > 5 ? .16 : 0), yb = yc - .33, x0 = lx - .28;
    for (const [a, c, d, e] of G[ch])
      bar2(b, red, [x0 + a * .56, yb + c * .66], [x0 + d * .56, yb + e * .66], .092, lz0, lz1);
  });

  // ---------- triangular pediment sign and rosette ----------
  const PY = 3.94, PA = 6.78, PH = 5.5;
  const topAt = x => PY + (PA - PY) * (1 - abs(x) / PH);
  const pz = .87;
  const whites = ['plaster:#e9eae7', 'plaster:#e1e3e0', 'plaster:#dadcd9', 'plaster:#e5e7e4'];
  for (let i = 0; i < 14; i++) {
    const xa = -PH + i * PH * 2 / 14, xb = xa + PH * 2 / 14;
    b.quad(whites[i % 4], [xa, PY, pz], [xb, PY, pz], [xb, topAt(xb), pz], [xa, topAt(xa), pz]);
    b.quad('metal:#8e9396', [xa, PY, .73], [xb, PY, .73], [xb, topAt(xb), .73], [xa, topAt(xa), .73]);
    if (i) b.box('#9da2a4', xa, PY, pz + .008, .016, topAt(xa) - PY - .03, .012);
  }
  b.box('metal:#777c7f', 0, PY - .1, .84, PH * 2 + .12, .1, .2);
  bar2(b, silver, [0, PA + .02], [-PH - .06, PY - .02], .19, .72, .96);
  bar2(b, silver, [0, PA + .02], [PH + .06, PY - .02], .19, .72, .96);
  bar2(b, darkMetal, [0, PA - .12], [-PH + .02, PY - .16], .055, .90, .975);
  bar2(b, darkMetal, [0, PA - .12], [PH - .02, PY - .16], .055, .90, .975);
  // canopy soffit, projecting over the entrance
  b.box('metal:#54595c', -0.1, 3.76, .38, 10.0, .14, 1.04);
  for (const x of [-3.7, -1.9, 1.5, 3.4]) b.disc('glow:#ffe3b2', x, .48, 3.735, .09, .09, .025, 6);

  // rosette medallion
  const rx = .72, ry = 5.2;
  b.rod('metal:#9b1b23', [rx, ry, pz], [rx, ry, pz + .065], .43, .43, 26);
  b.rod('metal:#c6202a', [rx, ry, pz + .06], [rx, ry, pz + .105], .405, .405, 26);
  for (let i = 0; i < 12; i++) {
    const a = i * tau / 12, px = rx + .215 * cos(a), py = ry + .215 * sin(a);
    b.rod('metal:#3e4fa3', [px, py, pz + .1], [px, py, pz + .132], .066, .066, 10);
  }
  b.rod('metal:#c6202a', [rx, ry, pz + .13], [rx, ry, pz + .16], .085, .085, 16);
  b.rod('#6e2429', [rx, ry, pz + .158], [rx, ry, pz + .172], .04, .04, 10);
  for (let i = 0; i < 11; i++) {
    const a = .35 + i * (Math.PI - .7) / 10;
    b.box('#6f1d23', rx + .33 * cos(a), ry + .33 * sin(a) - .012, pz + .102, .025, .024, .014);
  }
  sign(-1.45, 4.86, .91, 3.0, .92, 'هتل پرشیا', '', 'transparent', '#c6202a', 0);
  sign(2.72, 4.4, .91, 2.95, .62, '', 'PERSIA HOTEL', 'transparent', '#c6202a', 0);

  // ---------- glazed ground floor entrance ----------
  const stone = 'stone:#5e6365';
  b.box(stone, -5.18, 0, -.06, 1.08, 3.86, .38);
  b.box(stone, 3.28, 0, -.06, 2.2, 3.86, .38);
  for (const x of [-5.5, -5.28, -5.06, -4.84]) b.box('#4f5457', x, .08, .14, .055, 3.62, .05);
  for (const x of [2.42, 2.68, 2.94, 3.2, 3.46, 3.72, 3.98]) b.box('#4f5457', x, .08, .14, .055, 3.62, .05);
  b.box(darkMetal, -1.2, 3.3, -.06, 6.9, .56, .36);
  b.box(silver, -1.2, 3.24, .12, 6.9, .055, .04);
  const gx0 = -4.64, gx1 = 2.18, gy0 = .12, gy1 = 3.22;
  const doorL = -1.3, doorM = -.3, doorR = .7;
  const verticals = [gx0, -3.85, -3.06, -2.27, doorL, doorM, doorR, 1.46, gx1];
  for (let i = 0; i < verticals.length - 1; i++) {
    const a = verticals[i] + .035, c = verticals[i + 1] - .035;
    const door = a >= doorL - .05 && c <= doorR + .05;
    b.quad(door ? 'glass:#cfe5e8' : 'glass:#a9ccd4', [a, gy0, -.01], [c, gy0, -.01], [c, gy1, -.01], [a, gy1, -.01]);
    if (!door) b.quad('glass:#7fa6b3', [a, 2.36, .0], [c, 2.36, .0], [c, 2.72, .0], [a, 2.72, .0]);
  }
  for (const x of verticals) b.box(frame, x, 0, .02, .07, 3.3, .1);
  b.box(frame, -1.23, 0, .02, 6.9, .12, .11);
  b.box(frame, -1.23, 2.72, .02, 6.9, .075, .1);
  b.box(frame, -1.23, 3.18, .02, 6.9, .08, .1);
  // pulls and central meeting stiles of the double doors
  for (const x of [doorM - .045, doorM + .045]) b.box(frame, x, 0, .06, .055, 2.72, .13);
  for (const x of [doorM - .17, doorM + .17]) b.rod('metal:#d5d9da', [x, .92, .11], [x, 1.62, .11], .022, .022, 7);
  for (const x of [doorM - .2, doorM + .2]) for (const y of [.96, 1.58]) b.box('metal:#bfc4c6', x, y, .105, .06, .04, .06);

  // ---------- lobby shell, marble floor and ceiling ----------
  b.floor('tile:#d9cbb9', 0, -4.55, 11.4, 9.05, 0);
  // dark marble border bands and entrance medallion
  b.box('stone:#3b312d', -1.95, .002, -4.6, .26, .008, 8.9);
  b.box('stone:#3b312d', -3.7, .002, -2.05, 3.5, .008, .24);
  b.box('stone:#3b312d', -3.7, .002, -7.25, 3.5, .008, .22);
  b.box('stone:#3b312d', 3.1, .002, -6.65, 4.6, .008, .22);
  const mx = -.3, mz = -1.15;
  b.disc('stone:#544235', mx, mz, .003, 1.02, 1.02, .012, 32);
  b.disc('stone:#ccb591', mx, mz, .009, .85, .85, .011, 32);
  b.disc('stone:#b89d75', mx, mz, .015, .58, .58, .01, 24);
  b.disc('stone:#d9c9ab', mx, mz, .02, .32, .32, .01, 20);
  for (let i = 0; i < 12; i++) {
    const a = i * tau / 12;
    bar2(b, '#8f7452', [mx + .36 * cos(a), mz + .36 * sin(a)], [mx + .76 * cos(a), mz + .76 * sin(a)], .09, .021, .026);
    const c = a + tau / 24;
    b.box('#b79b73', mx + .72 * cos(c), .023, mz + .72 * sin(c), .13, .014, .13);
  }
  // ceiling
  b.box('plaster:#d6c9b4', 0, 3.45, -4.55, 11.4, .2, 9.05);
  for (const z of [-1.5, -3.05, -4.6, -6.15, -7.7]) b.box('wood:#6b4027', 0, 3.27, z, 11.3, .24, .24);
  for (const x of [-5.3, 3.0, 5.3]) b.box('wood:#6b4027', x, 3.28, -4.55, .22, .22, 8.9);
  b.box('wood:#774a2e', -4.35, 3.3, -3.65, 2.45, .12, 4.1);
  for (const z of [-1.5, -3.05, -4.6, -6.15, -7.7]) for (const x of [-4.1, -2.2, .2, 2.4, 4.4])
    b.disc('glow:#ffe6bc', x, z + .28, 3.25, .055, .055, .025, 6);

  // side and rear walls with timber wainscot
  b.box('plaster:#c4b39a', -5.63, 0, -4.55, .16, 3.45, 9.0);
  b.box('plaster:#c4b39a', 5.63, 0, -4.55, .16, 3.45, 9.0);
  b.box('plaster:#8d7561', 0, 0, -9.02, 11.3, 3.45, .16);
  for (const s of [-1, 1]) {
    b.box('wood:#6d4028', s * 5.53, 0, -4.55, .1, .95, 8.9);
    b.box('metal:#8d6d3e', s * 5.49, .95, -4.55, .05, .07, 8.9);
    b.box('wood:#6d4028', s * 5.53, 2.55, -4.55, .1, .18, 8.9);
  }
  // framed pictures on right wall
  for (const [z, y, key] of [[-2.4, 1.55, 'wood:#7e8a4f'], [-4.35, 1.7, 'metal:#b78a50'], [-6.5, 1.55, 'wood:#5b6e7b']]) {
    b.box('metal:#b39252', 5.5, y - .05, z, .06, .95, 1.2);
    b.box('#efe1c2', 5.46, y + .03, z, .03, .78, 1.02);
    b.box(key, 5.44, y + .12, z, .025, .55, .82);
  }

  // ---------- reception, flags and wall map ----------
  b.box(wood, -5.52, .95, -3.55, .16, 2.5, 4.3);
  for (let z = -5.55; z <= -1.55; z += .62) b.box(woodDark, -5.43, .95, z, .04, 2.5, .045);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
    const zc = -4.95 + c * .48, yc = 1.5 + r * .5;
    b.box('#2d1d14', -5.42, yc, zc, .04, .34, .34);
    b.box('metal:#c9a967', -5.39, yc + .31, zc, .03, .035, .34);
  }
  // pale map panel on rear of left wall
  b.box('metal:#b49255', -5.4, 1.28, -1.85, .05, 1.2, 1.22);
  b.box('stone:#e9dec4', -5.36, 1.33, -1.85, .03, 1.1, 1.12);
  b.box('#9aa46a', -5.34, 1.48, -1.82, .025, .72, .55);
  b.box('#c9a15e', -5.33, 1.62, -1.7, .02, .42, .26);
  b.box('#7f9b9f', -5.33, 1.42, -2.22, .02, .55, .2);
  // curved counter
  b.box(wood, -4.08, 0, -3.05, .72, 1.03, 2.72);
  b.disc(wood, -4.08, -1.66, 0, .5, .5, 1.03, 16);
  b.box('wood:#8b5534', -3.71, .12, -3.05, .05, .86, 2.52);
  for (const z of [-4.2, -3.45, -2.7, -1.95]) b.box(woodDark, -3.68, .14, z, .04, .84, .07);
  b.box('metal:#d7a6a0', -3.67, .045, -2.9, .035, .07, 2.5);
  b.box('stone:#d0baa0', -4.02, 1.03, -3.05, .88, .085, 2.88);
  b.disc('stone:#d0baa0', -4.08, -1.62, 1.03, .56, .56, .085, 16);
  b.box('metal:#2b2c2e', -4.2, 1.12, -3.65, .3, .3, .05);
  b.box('metal:#17191b', -4.2, 1.15, -3.68, .34, .24, .035);
  b.box('wood:#3a2b20', -4.15, 1.12, -2.35, .38, .03, .55);
  b.ball('metal:#c8a34d', -3.92, 1.16, -1.9, .055, .045, .055, 8);
  b.box('wood:#8d5a3b', -3.95, 1.13, -2.85, .25, .04, .35);
  // staff monitor side and brochure rack
  b.box('metal:#c2a15c', -4.05, 1.12, -1.5, .3, .24, .05);
  // flags on timber pelmet above reception
  b.box(wood, -3.9, 2.96, -1.5, 2.9, .18, .42);
  b.box('wood:#5f3a24', -3.9, 2.78, -1.32, 2.9, .06, .06);
  const flagCols = [
    ['#3f8a4c', '#f3f0e8', '#cf3037'], ['#2e5fa3', '#f3f0e8', '#cf3037'],
    ['#2b2b2b', '#c93a35', '#d8b03e'], ['#f2efe6', '#c93a35', '#f2efe6'],
    ['#2f8d55', '#f3f1e9', '#c92e35'], ['#2c3e88', '#f3f1e9', '#c92e35'],
    ['#275f9d', '#f3f0e6', '#c83938'], ['#ffffff', '#d9b44a', '#ffffff'],
  ];
  for (let i = 0; i < 8; i++) {
    const fx = -5.1 + i * .34, fz = -1.3;
    for (let k = 0; k < 3; k++) b.quad(flagCols[i][k],
      [fx, 2.76 - k * .13, fz], [fx + .3, 2.76 - k * .13, fz],
      [fx + .3, 2.76 - (k + 1) * .13, fz], [fx, 2.76 - (k + 1) * .13, fz]);
  }

  // ---------- seating group and white floral pedestal ----------
  function chair(x, z, facing) {
    const s = facing; // +1 faces +X, -1 faces -X
    b.box(woodDark, x, 0, z, .78, .1, .78);
    b.box(plum, x, .12, z, .84, .24, .86);
    b.box('fabric:#6b2d41', x - s * .05, .36, z, .72, .16, .62);
    b.box(plumDark, x - s * .42, .22, z, .2, .84, .86);
    b.box(plum, x - s * .42, .52, z, .24, .54, .8);
    b.box('fabric:#7a394d', x - s * .42, 1.03, z, .2, .09, .84);
    for (const q of [-1, 1]) {
      b.box(plum, x + s * .02, .34, z + q * .42, .82, .42, .18);
      b.box('fabric:#7a394d', x + s * .02, .74, z + q * .42, .82, .045, .19);
    }
    b.box(plum, x - s * .36, .42, z - .33, .16, .56, .16);
    b.box(plum, x - s * .36, .42, z + .33, .16, .56, .16);
  }
  chair(-.08, -4.65, 1);
  chair(2.82, -4.55, -1);
  // two-seat sofa against rear left of relief wall
  b.box(woodDark, 1.55, 0, -6.85, 2.5, .1, .84);
  b.box(plum, 1.55, .12, -6.85, 2.55, .26, .88);
  for (const q of [-.62, .62]) b.box('fabric:#6b2d41', 1.55 + q, .38, -6.8, 1.14, .16, .64);
  b.box(plumDark, 1.55, .24, -7.24, 2.55, .86, .2);
  b.box(plum, 1.55, .55, -7.24, 2.55, .5, .22);
  b.box('fabric:#7a394d', 1.55, 1.07, -7.24, 2.55, .09, .22);
  for (const s of [-1, 1]) {
    b.box(plum, 1.55 + s * 1.31, .36, -6.85, .2, .55, .88);
    b.box('fabric:#7a394d', 1.55 + s * 1.31, .91, -6.85, .21, .055, .88);
  }
  // dark low coffee table between chairs
  b.box('wood:#3b2419', 1.38, .34, -3.5, 1.0, .06, .62);
  for (const [dx, dz] of [[-.42, -.24], [.42, -.24], [-.42, .24], [.42, .24]])
    b.box('metal:#2b2622', 1.38 + dx, 0, -3.5 + dz, .055, .34, .055);
  b.box('glass:#8fc0c0', 1.38, .405, -3.5, .8, .015, .46);

  function arrangement(cx, cz, base, spread, count, seed) {
    const greens = ['fabric:#3d5f2b', 'fabric:#4f7337', 'fabric:#5c8341', 'fabric:#335226'];
    const petals = ['#aa202c', '#f2eadc', '#c95d72', '#7e1b25', '#e9d7b8', '#b72c37'];
    for (let i = 0; i < 8; i++) {
      const a = i * 2.4 + seed, rr = .17 * spread * (.5 + .5 * sin(i * 2.1 + seed));
      b.ball(greens[i % 4], cx + cos(a) * rr, base + .14 + (i % 4) * .1 * spread, cz + sin(a) * rr, .21 * spread, .17 * spread, .21 * spread, 5);
    }
    for (let i = 0; i < 6; i++) {
      const a = i * 1.7 + seed, len = .55 + .2 * sin(i * 1.9);
      b.rod('fabric:#45682f', [cx + cos(a) * .25 * spread, base + .16, cz + sin(a) * .2 * spread],
        [cx + cos(a) * .5 * spread, base - len * .35, cz + sin(a) * .48 * spread], .022, .01, 4);
      b.ball(greens[i % 4], cx + cos(a) * .5 * spread, base - len * .3, cz + sin(a) * .48 * spread, .07, .055, .07, 4);
    }
    for (let i = 0; i < count; i++) {
      const a = i * 2.39 + seed * 1.7, rr = spread * (.18 + .62 * ((sin(i * 1.31 + seed) + 1) / 2));
      const hh = (i % 5) / 4;
      b.ball(petals[i % 6], cx + cos(a) * rr, base + .12 + hh * .62 * spread, cz + sin(a) * rr,
        .1 + .025 * sin(i), .085, .1 + .025 * cos(i), 5);
    }
  }
  // central white carved pedestal, urn and large bouquet
  b.lathe('stone:#ded5c5', 1.35, -4.3, 0, [[.4,0],[.4,.12],[.3,.18],[.25,.24],[.2,.78],[.28,.9],[.34,1.0],[.31,1.08],[.24,1.12],[0,1.12]], 16);
  for (let i = 0; i < 8; i++) {
    const a = i * tau / 8;
    b.box('stone:#c8beac', 1.35 + .2 * cos(a), .4, -4.3 + .2 * sin(a), .045, .34, .045);
  }
  b.lathe('stone:#e4dccd', 1.35, -4.3, 1.12, [[.13,0],[.24,.1],[.27,.24],[.2,.38],[.16,.46],[.21,.52],[0,.52]], 14);
  arrangement(1.35, -4.3, 1.58, 1.05, 22, 1.7);
  // right stepped white plinth and second bouquet of photo 15
  b.box('stone:#e3dbce', 3.5, 0, -5.3, 2.15, .24, 1.45);
  b.box('stone:#d9d0c1', 3.5, .24, -5.3, 1.45, .22, 1.02);
  for (const z of [-5.9, -5.3, -4.7]) b.box('stone:#c7beaf', 3.5, 0, z, 2.15, .245, .025);
  b.lathe('stone:#e6dfd2', 3.5, -5.3, .46, [[.18,0],[.28,.1],[.31,.26],[.24,.42],[.19,.52],[.25,.58],[0,.58]], 14);
  arrangement(3.5, -5.3, 1.02, 1.25, 26, 3.1);
  // second smaller silver urn near relief wall
  b.lathe('metal:#b9b3a5', 4.55, -7.55, 0, [[.18,0],[.2,.06],[.12,.14],[.1,.36],[.16,.46],[.2,.52],[0,.52]], 12);
  arrangement(4.55, -7.55, .52, .72, 14, 5.2);

  // ---------- rear rose-stone relief wall with frieze, fireplace and flags ----------
  b.box('stone:#b17b69', 1.95, 0, -8.86, 6.9, 3.45, .24);
  b.box('stone:#d0b6a1', 1.95, 3.24, -8.72, 7.0, .12, .14);
  b.box('stone:#623e34', 1.95, 0, -8.72, 6.95, .16, .1);
  // two frieze registers of stylised marching figures
  for (let row = 0; row < 2; row++) {
    const yb = 1.42 + row * .72;
    for (let i = 0; i < 16; i++) {
      const x = -1.15 + i * .43;
      if (x > .95 && x < 2.55) continue;
      const tone = (i + row) % 3 === 0 ? '#c5917d' : (i + row) % 3 === 1 ? '#a87261' : '#ba8470';
      b.box(tone, x, yb + .42, -8.715, .13, .13, .07);
      b.box(tone, x, yb + .12, -8.715, .19, .28, .07);
      b.box(tone, x - .06, yb, -8.715, .055, .14, .07);
      b.box(tone, x + .06, yb, -8.715, .055, .14, .07);
      b.box(tone, x - .12, yb + .2, -8.715, .11, .05, .065);
      b.box(tone, x + .15, yb, -8.71, .04, .72, .055);
      b.box(tone, x + .15, yb + .68, -8.71, .12, .035, .05);
    }
    b.box('stone:#8e5e50', 1.95, yb - .08, -8.72, 6.8, .045, .08);
  }
  // central fireplace niche and mantel
  b.box('#251c19', 1.75, .15, -8.71, 1.15, 1.12, .09);
  b.box('stone:#c49b87', .95, .12, -8.69, .16, 1.42, .16);
  b.box('stone:#c49b87', 2.55, .12, -8.69, .16, 1.42, .16);
  b.box('stone:#d2b49e', 1.75, 1.32, -8.64, 1.85, .16, .34);
  b.box('stone:#9a6a59', 1.75, 1.48, -8.68, 1.65, .08, .24);
  for (let i = 0; i < 6; i++) b.box(i % 2 ? 'glow:#ff8b35' : '#8c3a1d', 1.25 + i * .2, .19, -8.64, .16, .13, .05);
  for (let i = 0; i < 4; i++) b.box('wood:#38251b', 1.3 + i * .3, .22, -8.58, .28, .09, .1);
  b.lathe('metal:#a17a3d', .55, -8.55, 1.48, [[.1,0],[.12,.14],[.08,.26],[.13,.36],[.16,.42],[0,.42]], 10);
  b.lathe('stone:#d9cdbb', 2.45, -8.55, 1.48, [[.08,0],[.12,.12],[.09,.3],[.02,.36]], 10);
  b.ball('metal:#b38a45', 1.55, 1.68, -8.56, .13, .16, .08, 8);
  b.box('metal:#a57e40', 1.55, 1.5, -8.56, .2, .05, .08);

  // white hotel flag and Iranian tricolour on brass poles beside relief
  for (const [fx, kind] of [[.15, 'hotel'], [3.55, 'iran']]) {
    b.rod(gold, [fx, .1, -8.52], [fx, 2.85, -8.52], .032, .025, 7);
    b.ball(gold, fx, 2.9, -8.52, .065, .08, .065, 8);
    if (kind === 'hotel') {
      b.quad('#f2eee2', [fx - .38, 2.55, -8.49], [fx + .38, 2.55, -8.49], [fx + .34, 1.35, -8.43], [fx - .34, 1.35, -8.43]);
      b.rod(red, [fx, 2.2, -8.44], [fx, 2.2, -8.4], .11, .11, 12);
      b.quad('#f2eee2', [fx - .38, 2.55, -8.49], [fx + .38, 2.55, -8.49], [fx + .34, 1.35, -8.43], [fx - .34, 1.35, -8.43]);
    } else {
      const cols = [['#2b8a4c', 2.55, 2.15], ['#f5f1e5', 2.15, 1.75], ['#cf2c35', 1.75, 1.35]];
      for (const [key, yt, yb] of cols)
        b.quad(key, [fx - .38, yt, -8.49], [fx + .38, yt, -8.49], [fx + .34, yb, -8.43], [fx - .34, yb, -8.43]);
      b.box('#c92730', fx, 1.83, -8.445, .12, .16, .02);
    }
  }

  // left rear doorway to restaurant, framed panel and columns
  b.box(woodDark, -1.75, 0, -8.9, 2.1, 3.4, .24);
  b.box('glass:#2d2a25', -1.75, .08, -8.74, 1.5, 2.55, .06);
  b.box('metal:#312e2a', -1.75, 0, -8.72, 1.62, .1, .09);
  for (const dx of [-.77, 0, .77]) b.box('metal:#252321', -1.75 + dx, 0, -8.7, .07, 2.65, .1);
  for (const dx of [-.24, .24]) b.rod(gold, [-1.75 + dx, 1.0, -8.64], [-1.75 + dx, 1.5, -8.64], .025, .025, 7);
  b.box('wood:#7b4a2d', -3.75, 0, -8.87, 2.3, 3.4, .18);
  b.box('metal:#b39252', -3.75, 1.4, -8.74, 1.3, .95, .07);
  b.box('#e9dcc0', -3.75, 1.46, -8.7, 1.16, .82, .04);
  b.box('wood:#71804a', -3.75, 1.6, -8.67, .78, .42, .03);
  // wood column with framed poster, and capitals
  b.box('wood:#76482d', -1.9, 0, -6.0, .52, 3.45, .52);
  b.box('stone:#cbbda7', -1.9, 0, -6.0, .64, .16, .64);
  b.box('stone:#cbbda7', -1.9, 3.19, -6.0, .64, .14, .64);
  for (const y of [.36, 2.82]) b.box(woodDark, -1.9, y, -6.0, .56, .06, .56);
  b.box('metal:#b19155', -1.9, 1.46, -5.72, .52, .74, .06);
  b.box('#e9dcc0', -1.9, 1.5, -5.685, .42, .66, .025);
  b.box('wood:#5b6f7a', -1.9, 1.68, -5.665, .3, .32, .02);
  b.box('wood:#9a7b4d', -1.9, 1.56, -5.665, .3, .1, .02);

  // ---------- crystal bowl chandeliers ----------
  function chandelier(x, z, s) {
    b.rod(gold, [x, 3.45, z], [x, 2.92, z], .025, .02, 6);
    b.lathe('glow:#f5ebff', x, z, 2.34, [[.04,0],[.22,.07],[.44,.32],[.57,.49],[.52,.58],[.2,.59],[0,.57]], 8);
    b.disc('glow:#fff4dd', x, z, 2.38, .13, .13, .05, 10);
    for (let i = 0; i < 8; i++) {
      const a = i * tau / 8 + .2;
      b.box('glass:#e7dcff', x + .52 * cos(a), 2.58, z + .52 * sin(a), .1, .26, .1);
      b.ball('glass:#fff7fa', x + .34 * cos(a), 2.42, z + .34 * sin(a), .055, .09, .055, 4);
    }
    b.rod('metal:#c9c1aa', [x - .55, 2.9, z], [x + .55, 2.9, z], .016, .016, 5);
    b.rod('metal:#c9c1aa', [x, 2.9, z - .55], [x, 2.9, z + .55], .016, .016, 5);
  }
  chandelier(.35, -2.55, 1);
  chandelier(.75, -5.55, .86);
  chandelier(2.75, -7.2, .62);
  // warm glow sconces on side and pier walls
  for (const [x, z] of [[5.45, -1.6], [5.45, -5.2], [-4.9, -6.2]]) {
    b.box('metal:#c0a15e', x, 1.85, z, .08, .22, .22);
    b.box('glow:#ffe1a6', x > 0 ? x - .04 : x, 1.87, z, .06, .18, .18);
  }
}
