// Farvardin St, District 14: OSM خانه و موزه استاد معین (5324,1352). One merged scene.pack lot.
// https://commons.wikimedia.org/wiki/File:Mohammad_Moin_house_in_Tehran_7341.jpg — court, blind rolls, pump, stair.
// https://www.hamshahrionline.ir/news/94811/ — adjoining family homes. Dimensions, passage and music display interpreted.
export const site = {
  name: 'Amir-Jahed & Mo’in House Museum', fa: 'خانه موزه دکتر معین و استاد امیرجاهد', kind: 'museum',
  x: 5324, z: 1352, angle: 0, arrival: [-8.6, 16.95, .09], aim: [-3.6, 4.2],
  caption: 'By the blue pump, look for the gramophone celebrating Amir-Jahed’s songs recorded by Qamar.',
  aliases: 'Mohammad Ali Amirjahed Amir Jahed Mohammad Moin Moein House محمدعلی امیر جاهد فروردین تصنیف قمر',
  lots: [[0, 5.5, 15.8, 12.5]],
  solids: [[0, -1, 6.4, 5.1], [0, 4.9, 1.65, .9], [-8, 0, 1.6, 4.5], [-13.9, 0, 1.5, 4.5],
    [-8, 5, 1.42, .5], [-4.6, 11.4, 2.6, 1.35], [-14.1, 9.5, .82, 1], [2, 8.5, .68, .68],
    [-15.25, 9.8, .15, 5.3], [6.25, 11.4, .15, 7.4], [5.45, 12, .38, 1]],
};

const sides = [-1, 1];
function panel(b, key, x, y, z, w, h) {
  b.wall(key, [x - w / 2, z], [x + w / 2, z], y, h);
}
// Four lights with pinched curtains; the two halves of each reed blind roll independently.
function sash(b, x, y, z, blind = false) {
  b.box('umber', x, y, z, 2.28, 1.78, .15);
  panel(b, 'glass', x, y + .07, z + .08, 2.14, 1.64);
  for (let j = 0; j < 4; j++) {
    const u = x + (j - 1.5) * .54;
    if (j === 0 || j === 3) panel(b, j ? 'teal' : 'plum', u, y + 1.41, z + .09, .47, .28);
    for (const k of sides) {
      const p = (a, h) => [u + k * a, y + h, z + .09];
      b.quad('carved', p(.02, .07), p(.24, .07), p(.24, .7), p(.16, .7));
      b.quad('ivory', p(.16, .7), p(.24, .7), p(.24, 1.34), p(.025, 1.34));
    }
    if (j) b.box('earth', u - .27, y, z + .1, .06, 1.38, .075);
  }
  for (const h of [.67, 1.34]) b.box('earth', x, y + h, z + .11, 2.24, .07, .08);
  b.box('cast', x, y - .085, z + .06, 2.46, .1, .32);
  if (blind) for (const k of sides) {
    const u = x + k * .59, h = x * k > 0 ? .7 : 1.24;
    b.box('stoneRose', u, y + 1.85 - h, z + .2, 1.16, h, .065);
    for (let j = .04; j < h; j += .052) panel(b, 'bronze', u, y + 1.85 - j, z + .24, 1.16, .019);
    for (const s of sides) panel(b, 'ivory', u + s * .39, y + 1.85 - h, z + .25, .017, h);
    b.rod('bronze', [u - .58, y + 1.85 - h, z + .25], [u + .58, y + 1.85 - h, z + .25], .06);
  }
}

function stair(b) {
  b.box('ivory', 0, -.4, -2.25, 2.4, 7.2, 7.5);
  b.box('pavers', 0, .13, 1.65, 2.24, 2.17, .36);
  b.box('umber', 0, 2.29, 1.53, 1.82, 2.54, .12);
  for (const s of sides) {
    panel(b, 'earth', s * .42, 2.38, 1.61, .78, 2.36);
    panel(b, 'glass', s * .42, 3.04, 1.62, .62, 1.58);
    b.box('ivory', 1.18 * s, .16, 2.62, .08, 4.57, 2.25);
    b.box('earth', 1.13 * s, .2, 2.65, .05, 1.44, 2.3);
    b.box('goldLight', s * .97, 3.38, 1.65, .12, .42, .11);
  }
  // Deep semicircular soffit and a separate ring of radial bricks.
  const arc = (i, r, z) => [r * Math.cos(i * Math.PI / 26), 4.55 + r * Math.sin(i * Math.PI / 26), z];
  for (let i = 0; i < 26; i++) {
    const p = arc(i, 1.2, 4.12), q = arc(i + 1, 1.2, 4.12);
    b.quad('stoneRose', p, [p[0], 6.15, 4.12], [q[0], 6.15, 4.12], q);
    b.quad('carved', q, p, arc(i, 1.2, 1.48), arc(i + 1, 1.2, 1.48));
    b.quad(i % 4 ? 'bronze' : 'brick', arc(i, 1.2, 4.14), arc(i, 1.49, 4.14),
      arc(i + .93, 1.49, 4.14), arc(i + .93, 1.2, 4.14));
  }
  for (let i = 0; i < 3; i++)
    b.disc('pavers', 0, 4.08, .14 + .18 * i, 1.68 - .19 * i, 1.62 - .29 * i, .18, 30);
  for (let i = 0; i < 9; i++) {
    const y = .86 + i * .18, z = 4.87 - i * .36;
    b.box('pavers', 0, .13, z, 2.24, y - .13, .36);
    b.box('carved', 0, y - .045, z + .165, 2.25, .05, .06);
    if (i % 2 === 0) {
      b.lathe('brick', -.94, z, y, [[.09, 0], [.14, .21], [.15, .24]], 8);
      b.disc('leaf', -.94, z, y + .22, .16, .15, .1, 8);
      b.ball(i % 4 ? 'rose' : 'red', -.94, y + .34, z, .082, .07, .09, 5);
    }
  }
  b.box('stoneRose', 0, 6.15, 2.84, 3.42, .88, 2.6);
  b.box('carved', 0, 7.03, 2.84, 3.57, .08, 2.76);
  b.floor('lampPool', 0, 6.1, 6, 6, .16);
}

function bond(b, x, z, width, base, rows) {
  for (let j = 0; j < rows; j++) {
    const y = base + j * .115;
    panel(b, 'ivory', x, y, z, width, .011);
    for (let u = -width / 2 + (j % 2 ? .18 : .015); u < width / 2; u += .33) {
      if (Math.abs(u) < 1.1 && z < 4.5 && (y < 2 || (y > 3 && y < 4.84))) continue;
      panel(b, 'carved', x + u, y + .011, z, .012, .104);
    }
  }
}

function house(b) {
  for (const s of sides) {
    const x = s * 3.8;
    b.box('stoneRose', x, -.6, -1, 5.2, 7.3, 10);
    b.box('cast', x, -.1, 4, 5.2, .34, .18);
    b.box('stoneRose', 1.38 * s, .2, 4.06, .36, 4.38, .12);
    b.box('bronze', 1.215 * s, .2, 4.13, .052, 4.35, .04);
    b.box('iron', 1.77 * s, 2.64, 4.15, .22, .53, .28);
    b.box('goldLight', 1.77 * s, 2.71, 4.18, .24, .38, .26);
    bond(b, x, 4.006, 5.2, .26, 50);
    sash(b, x, .36, 4);
    sash(b, x, 3.12, 4, true);
    b.box('bronze', x, 2.34, 4.04, 1.16, .47, .12);
    panel(b, 'iron', x, 2.4, 4.11, 1.04, .35);
    for (let i = -6; i <= 6; i++) panel(b, 'metal', x + i * .075, 2.4, 4.12, .016, .35);
    for (const y of [.48, 3.36]) {
      b.box('glass', x, y, -6.03, 2.66, 1.69, .1);
      for (let i = -2; i <= 2; i++) b.box('earth', x + .65 * i, y, -6.1, .07, 1.7, .07);
      b.box('ivory', x, y - .09, -6.11, 2.9, .09, .25);
    }
    for (const y of [6.02, 6.45]) {
      b.box('bronze', x, y, 4.04, 5.2, .2, .12);
      for (let i = 0; i < 21; i++) {
        const u = x - 2.48 + i * .248;
        b.quad('stoneRose', [u - .118, y + .1, 4.11], [u, y, 4.12],
          [u + .118, y + .1, 4.11], [u, y + .2, 4.12]);
      }
    }
    b.box('carved', x, 6.7, -1, 5.32, .09, 10.36);
    b.box('stoneRose', 4 * s, 6.76, -.7, .78, 1.09, .78);
    panel(b, 'iron', 4 * s, 7.38, -.3, .48, .3);
    b.box('bronze', 4 * s, 7.84, -.7, .97, .14, .97);
  }
  stair(b);
}

// A 78 on the spindle, fluted brass horn and a tar in the glazed cabinet.
function music(b) {
  b.box('umber', -8, .12, 5, 2.84, .74, .96);
  b.box('teal', -8, .86, 4.55, 2.8, 1.8, .06);
  b.box('earth', -8, .86, 5, 2.84, .08, 1);
  b.box('earth', -8.56, .94, 5, .92, .28, .65);
  b.disc('iron', -8.52, 5, 1.22, .29, .29, .032, 24);
  b.disc('red', -8.52, 5, 1.252, .083, .083, .01, 12);
  b.rod('bronze', [-8.94, 1.2, 4.8], [-8.94, 1.58, 4.8], .061);
  b.rod('steel', [-8.94, 1.39, 4.8], [-8.7, 1.31, 5.06], .024);
  b.ball('bronze', -8.7, 1.31, 5.06, .048);
  const bell = (i, t, r) => {
    const a = i * Math.PI / 12, u = r * Math.cos(a), v = r * Math.sin(a);
    return [-8.94 + .64 * t + .6 * u - .48 * v, 1.55 + .6 * t + .8 * v, 4.8 + .48 * t - .8 * u - .36 * v];
  };
  for (let i = 0; i < 24; i++) for (const [t, r, h, w] of [[0, .06, .47, .13], [.47, .13, .73, .39]]) {
    b.quad(i % 2 ? 'honey' : 'bronze', bell(i, t, r), bell(i + 1, t, r), bell(i + 1, h, w), bell(i, h, w));
    if (h === .73) b.rod('honey', bell(i, h, w), bell(i + 1, h, w), .015, .015, 4);
  }
  b.disc('umber', -7.3, 5, .94, .18, .12, .1, 12);
  b.box('bronze', -7.3, 1.22, 5.19, .18, .026, .043);
  for (const [y, r] of [[1.23, .21], [1.5, .14]]) {
    b.ball('earth', -7.3, y, 5, r, r, r * .8);
    b.ball('ivory', -7.3, y, 5 + r * .63, r * .88, r * .9, r * .24);
  }
  b.box('umber', -7.3, 1.56, 5.07, .1, .85, .09);
  for (let i = 0; i < 13; i++) panel(b, 'bronze', -7.3, 1.62 + i * .048, 5.125, .1, .01);
  for (const s of sides) {
    panel(b, 'ivory', -7.3 + .024 * s, 1.22, 5.19, .008, 1.12);
    b.box('bronze', -7.3, 2.29 + s * .05, 5.07, .23, .032, .05);
    b.box('bronze', -8 + 1.39 * s, .94, 5.4, .06, 1.72, .07);
  }
  b.box('clear', -8, .94, 5, 2.78, 1.7, .8);
  b.box('goldLight', -8, 2.59, 5.04, 2.61, .06, .56);
  b.box('umber', -8, 2.65, 5, 2.9, .66, 1.1);
  b.floor('lampPool', -8, 5.8, 5, 5, .16);
}

function court(b) {
  b.floor('pavers', -4.5, 9.55, 21.8, 11.1, .14, 2.7);
  b.floor('pavers', -3.1, 16.95, 19, 3.7, .14, 2.7);
  panel(b, 'cast', -3.1, -.06, 18.8, 19, .2);
  b.box('enamelBlue', -4.6, .1, 11.4, 5.2, .26, 2.7);
  b.floor('poolTile', -4.6, 11.4, 4.92, 2.42, .37);
  b.floor('clear', -4.6, 11.4, 4.92, 2.42, .383);
  b.lathe('trainBlue', -2.12, 11.4, .36, [[.15, 0], [.15, .05], [.075, .12], [.075, .54], [.11, .57], [0, .65]], 10);
  b.rod('trainBlue', [-2.12, .86, 11.4], [-2.47, .81, 11.4], .055, .04);
  b.rod('cobalt', [-2.12, .99, 11.4], [-1.76, .64, 11.4], .028);
  b.rod('spray', [-2.46, .8, 11.4], [-2.53, .38, 11.4], .018, .01);
  for (const r of [.11, .21]) b.ring('spray', -2.53, 11.4, .391, r, r, .012, 16);
  for (const [x, z, , d] of site.solids.slice(8, 10)) {
    b.box('stoneRose', x, -.3, z, .3, 2.75, d * 2);
    b.box('carved', x, 2.45, z, .38, .1, d * 2);
  }
  for (const [x, z, h, kind] of [[-14.1, 9.5, 9, 'cypress'], [2, 8.5, 5.8, 'plane']]) {
    b.box('brick', x, .13, z, 1.4, .2, 1.4);
    b.flowerBed(x, z, .66, .64, 'red');
    b.tree(x, z, h, kind, .14);
  }
  b.bench(5.45, 12, Math.PI / 2);
}

export function draw(b, sign) {
  house(b);
  // Keep the passage under the taller house open from Farvardin to the court.
  b.box('stoneRose', -13.9, -.6, 0, 3, 4, 9);
  b.box('stoneRose', -8, -.6, 0, 3.2, 4, 9);
  b.box('stoneRose', -10.9, 3.4, 0, 9, 4.7, 9);
  bond(b, -10.9, 4.506, 9, 3.5, 34);
  for (const x of [-13.9, -8]) {
    b.box('cast', x, -.1, 4.5, 3, .4, .18);
    b.box('glass', x, 4.65, -4.55, 2.26, 1.78, .12);
    for (const s of sides) b.box('earth', x + s * .47, 4.65, -4.63, .065, 1.78, .08);
  }
  for (const x of [-12.47, -9.53]) {
    b.box('bronze', x, .14, 4.54, .23, 3.22, .24);
    b.box('carved', x, .14, 4.54, .34, .42, .34);
  }
  b.floor('carved', -11, 0, 2.8, 9, 3.4);
  b.floor('pavers', -11, -.45, 2.8, 8.9, .14, 2.7);
  for (const y of [3.34, 7.43, 8.1]) b.box(y === 7.43 ? 'bronze' : 'carved', -10.9, y, 0, 9.15, .13, 9.37);
  for (const x of [-13.9, -11, -8]) sash(b, x, 4.66, 4.5);
  sash(b, -13.9, .95, 4.5);
  for (const z of [-3.7, 3.7]) {
    b.ball('light', -11, 3.35, z, .23, .14, .23, 8);
    b.floor('lampPool', -11, z, 4.5, 4.5, .165);
  }
  music(b);
  court(b);
  sign(0, 6.57, 4.16, 3.28, .75, site.fa, site.name, '#163e47', '#ffedb9');
  sign(-8, 2.98, 5.57, 2.78, .57, 'تصنیف‌های امیرجاهد با صدای قمر', 'Qamar · Amir-Jahed on 78 rpm', '#184447', '#fff1c8');
  sign(-11, 4.1, -4.55, 4.66, .94, site.fa, site.name, '#163e47', '#ffedb9', Math.PI);
}
