// Shariati St: local search pin and scene.pack (10,-12), the 37 x 16 m shell.
// https://www.itto.org/iran/attraction/reza-abbasi-museum/ — shutters, sign, ram rhyton.
// https://www.visitiran.ir/attraction/reza-abbasi-museum — collections & floors.
// Upper elevations estimated; the walk-in exhibition brings enlarged pieces downstairs.
const sides = [-1, 1];
export const site = {
  name: 'Reza Abbasi Museum', fa: 'موزه رضا عباسی', kind: 'museum',
  x: 4203, z: -4539, angle: -Math.atan2(80, 14),
  arrival: [-1.25, 17, .166], aim: [-.55, 5.8],
  caption: 'Shariati Street · step between the painted shutters to see the gold ram’s-head rhyton',
  aliases: 'Reza Abassi Riza Abbasi Museum of Iranian Art Seyed Khandan شریعتی سید خندان',
  lots: [[9.75, -2.2, 18.65, 8.15]],
  solids: [[9.75, -8.2, 18.65, 2], [-7.65, -.2, 1.25, 6], [17.4, -.2, 11, 6],
    [0, -3.4, 1.05, .63], ...sides.flatMap(s => [
      [s * 3.8, 5.3, 2.6, .5], [s * 3.8, .2, 1.1, .58], [s * 6.85, 9.4, .55, .55],
    ]), [12, 11, .75, .75], [20, 11, .75, .75], [26, 11, .75, .75]],
};

// Quadratic ink ribbons, thin at the tips like a lifted reed pen.
function pen(b, x, y, z, key, scale = 1) {
  return (a, h, u, v, d, e, width = .02) => {
    const tip = (t, side) => {
      const r = 1 - t, dx = r * (u - a) + t * (d - u), dy = r * (v - h) + t * (e - v);
      const w = side * width * (.2 + 3.2 * r * t) / Math.hypot(dx, dy);
      return [x + scale * (a*r*r + 2*u*r*t + d*t*t - w*dy),
        y + scale * (h*r*r + 2*v*r*t + e*t*t + w*dx), z];
    };
    for (let i = 0; i < 8; i++) {
      const t = i / 8, r = (i + 1) / 8;
      b.quad(key, tip(t, -1), tip(r, -1), tip(r, 1), tip(t, 1));
    }
  };
}

// Curled bird emblem on the entrance fascia and in relief on the long wall.
function emblem(b, x, y, z, key, scale) {
  const q = pen(b, x, y, z, key, scale);
  q(-.82, .33, -.79, -.98, .21, .03, .133);
  q(-.82, .33, -.46, .74, -.23, .12, .084);
  q(-.23, .12, -.46, -.2, -.51, .08, .11);
  q(-.98, .24, -.82, .24, -.76, .35, .065);
  for (let i = 0; i < 3; i++)
    q(-.16 + i * .12, -.36 - i * .077, .38, .57 - i * .34, .97, .43 - i * .205, .076);
}

function shutters(b) {
  // Turbaned youth looking down at his page.
  const p = pen(b, 4, 0, 5.94, 'umber');
  p(-.5, 2, -.55, 1.67, -.38, 1.38); p(-.38, 1.38, -.2, 1.14, .21, 1.69);
  p(-.39, 1.77, -.24, 1.93, -.08, 1.9); p(-.37, 1.74, -.25, 1.72, -.14, 1.82, .029);
  p(-.4, 1.74, -.52, 1.51, -.37, 1.58, .011); p(-.39, 1.45, -.34, 1.5, -.27, 1.5, .012);
  p(.11, 2.21, .29, 1.96, .18, 1.8, .055); p(.26, 2.33, .47, 2.2, .4, 1.78, .036);
  p(-.77, 2.16, -.56, 3.08, .43, 2.75); p(.43, 2.75, .74, 2.54, .38, 2.13);
  for (let i = 0; i < 6; i++)
    p(-.69, 1.8 + i * .128, -.25, 1.98 + i * .15, .49, 2.53 - i * .058, .015);
  p(.31, 1.98, .51, 1.22, .82, 1.1); p(-.2, 1.28, -.17, 1.19, -.3, 1.07);
  p(-.3, 1.07, -.77, .89, -.78, .29); p(.82, 1.1, 1.13, .87, 1.13, .28);
  p(-.3, 1.07, -.12, .91, .03, .81); p(.82, 1.1, -.06, 1, -.17, .28);
  for (const y of [.4, .56, .72]) p(-.23, y, -.12, y - .06, -.02, y + .02);
  p(-1.5, .57, -.94, .46, -.39, .29);

  // A long-tailed bird and grasses on the companion screen.
  const f = pen(b, -4.25, 0, 5.94, 'umber');
  f(-.45, 1.57, .46, 1.85, .4, 2.19); f(.4, 2.19, .45, 2.7, .87, 2.36);
  f(.87, 2.36, 1.07, 2.3, .81, 2.28); f(.81, 2.28, .63, .67, -.45, 1.57);
  f(.64, 2.38, .69, 2.4, .74, 2.37, .034);
  for (let i = 0; i < 6; i++)
    f(.48, 1.94 - .066 * i, -.62, 1.68 - .067 * i, -1.35 + .14 * i, .47, .015);
  for (const s of sides) {
    f(.22 + s * .08, 1.36, .16 + s * .1, 1.2, .18 + s * .15, .99);
    f(-1, .8, -.1, 1.17, 1.5, 1.02 + .23 * s);
    const reed = pen(b, s * 5.55, .3, 5.95, 'earth');
    for (let j = -3; j <= 3; j++) reed(0, 0, j * .04, 1, j * .135, 1.63 - .11 * j * j, .014);
  }
}

function ram(b) {
  // Hollow flared cup, muzzle and paired coils in relief on the gold cheeks.
  const axis = x => [x, 1.5 + .31 * x, -3.4 - .24 * x];
  b.rod('honey', axis(-.28), axis(.69), .29, .346, 20);
  b.rod('goldLight', axis(.67), axis(.73), .36, .36, 20);
  b.rod('bronze', axis(.73), axis(.46), .36, .25, 20);
  b.ball('honey', -.27, 1.44, -3.33, .38, .3, .285);
  b.rod('honey', axis(-.23), axis(-.69), .28, .135, 14);
  b.ball('honey', -.69, 1.29, -3.24, .12, .13, .134);
  for (const s of sides) {
    b.ball('umber', -.765, 1.32, -3.24 + s * .078, .019, .025, .02, 6);
    b.ball('patina', -.48, 1.54, -3.306 + s * .2, .046, .032, .036, 8);
    b.rod('bronze', axis(-.09), [.15, 1.28, -3.44 + s * .36], .099, .012);
    const curl = t => [-.08 + (.25 - .022*t)*Math.sin(t), 1.5 + (.25 - .022*t)*Math.cos(t),
      -3.37 + s * (.26 + .009*t)];
    for (let i = 0; i < 27; i++)
      b.rod(i % 3 ? 'honey' : 'goldLight', curl(i / 3), curl((i + 1) / 3), .079 - i * .002, .073 - i * .002);
  }
}

function gallery(b, sign) {
  b.floor('porcelain', 0, -.7, 12.8, 11, .15, 2.8);
  b.floor('ivory', 0, -.7, 12.8, 11, 4.29);
  b.box('umber', 0, .14, -6.13, 12.8, 4.14, .15);
  for (const x of [-3.8, 0, 3.8]) {
    const z = x ? .2 : -3.4;
    b.box('iron', x, .13, z, 2, .66, 1.1);
    b.box('cast', x, .79, z, 2.1, .12, 1.15);
    b.box('clear', x, .91, z, 2.06, 1.31, 1.12);
    b.box('iron', x, 2.22, z, 2.1, .072, 1.16);
    b.floor('light', x, z, 1.55, .17, 2.21);
    b.box('metal', x, 4.1, z, 3, .19, .12);
    b.floor('fluorescent', x, z, 2.6, .1, 4.09);
    b.floor('lampPool', x, z, 6, 6, .17);
    for (const s of sides) for (const t of sides)
      b.box('bronze', x + s * 1.01, .91, z + t * .54, .03, 1.31, .03);
  }
  b.box('earth', 0, .91, -3.4, .94, .25, .6);
  ram(b);
  sign(0, .54, -2.825, 1.42, .35, 'تکوک زرین قوچ', 'Gold ram’s head rhyton', '#342520', '#ffe1a0');
  for (const s of sides) {
    const x = 3.8 * s;
    b.box('bronze', x, .62, -6, 2.64, 3.02, .13);
    b.box('teal', x, .7, -5.92, 2.48, 2.86, .06);
    b.ball('goldLight', x + .56, 2.8, -5.87, .27, .27, .035);
    for (let j = -1; j <= 1; j++) {
      const u = x + j * .6;
      b.ball('cobalt', u, 1.56, -5.84, .25, j ? .66 : .85, .035, 8);
      b.rod('honey', [u, .73, -5.79], [u, 2.24, -5.79], .027, .005, 4);
      if (s < 0) {
        b.lathe(j ? 'jade' : 'enamelBlue', u, .2, .91,
          [[.15, 0], [.12, .08], [.26, .29], [.23, .42], [.08, .55], [.08, j ? .65 : .86], [.13, j ? .68 : .89]], 14);
        b.disc('honey', u, .2, 1.21, .255, .255, .032, 14);
      } else {
        b.box('brick', u, .93, .2, .51, .048, .73);
        b.box('ivory', u, .978, .2, .46, .012, .68);
        b.box(j ? 'cobalt' : 'teal', u, .99, .05, .32, .009, .25);
        for (let i = 0; i < 6; i++) b.box('umber', u, .99, .23 + i * .044, .32, .007, .01);
        b.disc('honey', u, .05, .999, .066, .085, .003, 8);
      }
    }
    // Painted figures in patterned skirts against the cypresses.
    b.ball('umber', x, 2.28, -5.72, .225, .33, .045);
    b.ball('stoneRose', x, 2.32, -5.68, .132, .18, .032);
    b.quad(s > 0 ? 'jade' : 'brick', [x - .67, 1, -5.65], [x + .67, 1, -5.65],
      [x + .19, 2.13, -5.65], [x - .19, 2.13, -5.65]);
    const trim = pen(b, x, 1, -5.63, 'honey');
    for (let i = -3; i <= 3; i++) trim(i * .21, .04, i * .12, .31, i * .04, 1.1, .013);
    trim(-.58, .2, 0, .08, .58, .2, .03);
    trim(-.19, 1.49, 0, 1.53, .19, 1.49, .04);
    for (const t of sides) {
      b.rod('cherry', [x + t * .16, 2.12, -5.58], [x + t * .36, 1.73, -5.58], .11, .073);
      b.rod('honey', [x + t * .36, 1.73, -5.58], [x, 1.83, -5.58], .073, .045);
    }
  }
}

export function draw(b, sign) {
  // Former showroom: three upper storeys above a deep shopfront canopy.
  b.box('ivory', 9.75, -.5, -8.2, 37.3, 4.8, 4);
  b.box('ivory', -7.65, -.5, -.2, 2.5, 4.8, 12);
  b.box('ivory', 17.4, -.5, -.2, 22, 4.8, 12);
  b.box('carved', 9.75, 4.3, -2, 37.3, 9.55, 16.4);
  b.box('steel', 9.75, 13.85, -2, 37.5, .14, 16.6);
  for (const y of [5, 8.1, 11.2]) {
    b.box('glass', .6, y, 6.23, 18.7, 1.86, .1);
    b.box('metal', .6, y + 1.34, 6.31, 18.8, .08, .12);
    for (let j = -6; j <= 6; j++) b.box('steel', .6 + j * 1.55, y, 6.35, .074, 1.86, .19);
    b.box('carved', .6, y - .17, 6.42, 19, .19, .68);
    b.box('glass', 28.43, y, -2, .1, 1.86, 13);
    for (let i = -4; i <= 4; i++) b.box('steel', 28.5, y, -2 + i * 1.6, .14, 1.86, .08);
  }
  b.box('metal', .55, 4.25, 6.64, 19, .34, 2.1);
  b.floor('cast', .55, 6.65, 19, 2.1, 4.24);
  b.box('steel', .55, 4.46, 7.72, 19, .086, .11);
  b.box('carved', 19.2, -.35, 6.03, 18.44, 14.19, .64);
  emblem(b, 21.3, 5.7, 6.39, 'metal', 2.85);
  sign(17, 3.1, 6.395, 7.6, 1.88, site.fa, site.name, '#cbc8bd', '#393831');
  b.floor('pavers', 9.75, 11.5, 37.3, 11.6, .085, 3.7);
  for (const x of [12, 20, 26]) {
    b.box('carved', x, .07, 11, 1.5, .3, 1.5);
    b.floor('earth', x, 11, 1.34, 1.34, .38);
    b.tree(x, 11, x === 20 ? 10 : 8, 'plane', .38);
  }
  for (const s of sides) {
    b.box('slate', 4.2 * s, -.32, 5.3, 4.4, 4.62, 1);
    b.box('teal', s * 7.53, .2, 5.81, 2.46, 2.98, .11);
    for (let i = 0; i < 14; i++) b.box('slate', s * (6.4 + i * .175), .2, 5.88, .036, 3, .08);
    b.box('bronze', s * 4.13, .24, 5.82, 4.12, 2.91, .085);
    for (let i = 0; i < 16; i++) b.box('stoneRose', s * (2.21 + i * .256), .25, 5.89, .245, 2.88, .06);
    b.box('carved', s * 1.96, 0, 5.33, .16, 3.2, 1.15);
    b.box('clear', s * 1.55, .18, 4.91, .69, 2.62, .052);
    b.box('steel', s * 1.21, .18, 4.94, .06, 2.62, .085);
    b.box('iron', s * 5.45, 3.15, 5.87, 6.8, .27, .27);
    b.floor('goldLight', s * 4, 6.95, 2.5, .11, 4.228);
    b.floor('lampPool', s * 3, 7.5, 8, 6, .112);
    b.lathe('cherry', s * 6.85, 9.4, .08, [[.42, 0], [.56, .16], [.5, .3], [.56, .52], [.49, .63]], 14);
    b.disc('honey', s * 6.85, 9.4, .37, .525, .525, .052, 14);
    b.disc('earth', s * 6.85, 9.4, .66, .49, .49, .04, 14);
    b.tree(s * 6.85, 9.4, 2.15, 'hedge', .7);
    emblem(b, s * 2.29, 3.72, 6.17, 'light', .265);
  }
  shutters(b);
  b.box('iron', 0, 2.75, 5.27, 4, 1.55, 1.14);
  b.floor('steel', 0, 5.27, 4, 1.14, 2.75);
  for (let i = 0; i < 5; i++) b.box('steel', 0, 2.76 + .1 * i, 5.9, 3.85, .083, .15);
  b.box('teal', 0, 3.19, 6, 5.2, 1.056, .28);
  sign(0, 3.72, 6.16, 4, .99, site.fa, site.name, '#095552', '#fff1cb');
  b.box('steel', 0, .08, 6.22, 4.41, .07, .82);
  b.box('porcelain', 0, .14, 5.36, 4.17, .069, 1.45);
  for (let i = -10; i <= 10; i++) for (const z of [7.2, 8.05, 8.9]) {
    const x = i * .85;
    b.quad(i % 2 ? 'stoneRose' : 'brick', [x - .4, .098, z], [x, .098, z + .4],
      [x + .4, .098, z], [x, .098, z - .4]);
  }
  gallery(b, sign);
}
