import { tau } from '../plaza.js';
import { both } from './iranmuseum-plan.js';
import { brass, ink, black, plaster, walnut, bone, teal, slate } from './iranmuseum-kit.js';
import { vitrine } from './iranmuseum-islamic.js';
import { galleryWindows } from './iranmuseum-grounds.js';

const { cos, sin, PI } = Math;
const stone = 0x484441, ridge = 0x605850, clay = 0xc36a38, ochre = 0xe7be82, gold = 0xe3aa38;

// Two opposed, kneeling bulls carry a beam between their backs.
function protome(b) {
  b.ball(stone, 0, 3.86, .51, .38, .36, .55, 9);
  b.rod(stone, [0, 3.81, .78], [0, 4.49, 1.03], .39, .25, 10);
  b.ball(stone, 0, 4.43, 1.15, .293, .316, .28);
  b.rod(stone, [0, 4.45, 1.25], [0, 4.14, 1.45], .234, .147, 9);
  b.ball(ridge, 0, 4.135, 1.433, .18, .109, .132, 8);
  for (const k of both) {
    b.ball(ridge, .3 * k, 3.77, .77, .13, .12, .32, 7);
    b.ball(stone, .32 * k, 3.73, 1.02, .108, .096, .095, 7);
    b.rod(ridge, [.19 * k, 4.62, 1.14], [.47 * k, 4.73, 1.17], .098, .069);
    b.rod(ridge, [.47 * k, 4.73, 1.17], [.59 * k, 4.92, 1.26], .069, .006);
    b.rod(stone, [.18 * k, 4.51, 1.11], [.46 * k, 4.47, 1], .105, .035);
    b.ball(black, .207 * k, 4.44, 1.342, .042, .038, .036, 6);
    b.ball(black, .086 * k, 4.15, 1.547, .033, .027, .025, 6);
    for (let j = 0; j < 5; j++) b.rod(ridge, [.31 * k, 4.03, .76 + j * .059],
      [.247 * k, 4.44, .85 + j * .04], .026, .019, 4);
  }
}
function capital(b) {
  b.floor('shadow', 0, 0, 6.8, 6.8, .164);
  b.box(ink, 0, .13, 0, 4, .11, 4);
  b.lathe(stone, 0, 0, .24, [[.64, 0], [.62, .32], [.54, .38], [.48, .43], [.44, 1.02],
    [.53, 1.05], [.56, 1.2], [.47, 1.52], [.35, 1.57], [.54, 2.11], [.62, 2.21], [.57, 2.29], [0, 2.29]],
    26, 1, .076);
  for (const [r, y] of [[.61, .54], [.55, .66], [.56, 1.26], [.44, 1.79], [.61, 2.4]])
    b.disc(ridge, 0, 0, y, r, r, .068, 18);
  b.box(stone, 0, 2.5, 0, .74, 1.09, .81);
  for (let i = 0; i < 4; i++) b.at(0, 0, i * PI / 2, () => {
    for (const x of [-.25, 0, .25]) b.box(ridge, x, 2.51, .394, .052, 1.07, .049);
    for (const h of [2.67, 3.38]) for (const k of both) {
      b.rod(stone, [.36 * k, h, .04], [.36 * k, h, .46], .211, .206, 12);
      for (let j = 0; j < 3; j++) {
        const r = .203 - j * .06;
        b.rod(j % 2 ? stone : ridge, [.36 * k, h, .45 + j * .02],
          [.36 * k, h, .48 + j * .02], r, r - .01, 10);
      }
    }
    b.box('glazing', 0, .24, 1.99, 3.98, 1.02, .019);
    b.box(slate, 0, 1.25, 1.99, 4, .017, .026);
    b.panel('apadana', 0, .72, 2.012, 1.58);
  });
  for (const a of [-1.32, PI - 1.32]) b.at(0, 0, a, () => protome(b));
}

// Shallow processional carving. Each attendant is cut from the same
// ochre stone as the slabs, with fluted robes and a separate beard.
function royalRelief(b) {
  const cut = 0xb18a61, edge = 0x806344;
  b.box(ink, 0, .13, 0, 15.4, .47, 1.01);
  b.box(0x997953, 0, .6, 0, 15.25, 3.68, .58);
  for (let j = -4; j <= 4; j++) {
    b.at(j * 1.57, 0, 0, () => {
      const king = !j, k = j > 0 ? -1 : 1;
      const y = king ? 3.43 : 3.15;
      b.box(edge, -.778, .62, .294, .026, 3.65, .015);
      b.ball(cut, 0, y, .332, .22, .31, .092);
      b.box(cut, 0, y + .181, .335, .51, king ? .38 : .142, .14);
      b.box(edge, .121 * k, y - .322, .39, .237, .216, .09);
      b.ball(edge, .096 * k, y + .034, .419, .036, .026, .024, 5);
      b.rod(cut, [0, 1.27, .323], [0, y - .24, .323], .33, .239, 7);
      for (let i = -2; i <= 2; i++) b.rod(edge, [.142 * i, .89, .443],
        [.093 * i, 2.6, .48], .022, .017, 4);
      b.box(cut, .04 * k, .861, .38, .71, .21, .19);
      b.rod(cut, [0, y - .56, .432], [.3 * k, y - .92, .449], .086);
      b.rod(cut, [.3 * k, y - .92, .449], [.53 * k, y - .43, .452], .072);
      b.rod(edge, [.53 * k, .97, .424], [.53 * k, y + .55, .424], .028);
      b.rod(cut, [.53 * k, y + .52, .424], [.53 * k, y + .76, .424], .085, .012);
    });
  }
  for (const y of [.66, 4.11]) b.box(edge, 0, y, .304, 15.21, .13, .043);
  b.panel('relief', 0, .37, .524, 2.32, .4);
}
function bullVessel(b, x) {
  b.ball(clay, x, 1.39, 0, .47, .232, .19);
  b.rod(clay, [x - .27, 1.35, 0], [x - .32, 1.88, 0], .253, .154, 9);
  b.rod(clay, [x - .35, 1.69, 0], [x - .7, 1.66, 0], .142, .072);
  for (const k of both) {
    for (const i of both) b.rod(clay, [x + i * .29, 1.35, k * .11], [x + i * .29, .99, k * .11], .084, .046);
    b.rod(clay, [x - .36, 1.8, .084 * k], [x - .61, 1.97, k * .253], .062, .007);
    b.ball(walnut, x - .42, 1.74, k * .166, .026, .024, .023, 5);
  }
}
function vessel(b, x, key) {
  const metal = key === 'gold', paint = metal ? gold : ochre;
  if (metal) {
    b.lathe(paint, x, 0, .99, [[.26, 0], [.23, .36], [.3, .64], [.34, .68], [.31, .71], [.27, .6]], 18, 1, .048);
  } else {
    b.lathe(paint, x, 0, .99, [[.14, 0], [.28, .12], [.32, .32], [.25, .48], [.14, .53],
      [.14, .67], [.2, .71], [.15, .73], [.117, .67]], 14);
    if (key === 'spout') {
      b.rod(paint, [x - .21, 1.43, 0], [x - .72, 1.8, 0], .128, .056);
      b.rod(paint, [x + .12, 1.65, 0], [x + .34, 1.54, 0], .04);
      b.rod(paint, [x + .34, 1.54, 0], [x + .22, 1.29, 0], .04);
    }
  }
  for (const h of [1.13, 1.45]) b.disc(metal ? brass : walnut, x, 0, h, metal ? .28 : .303, metal ? .28 : .303, .032);
  for (let i = 0; i < 10; i++) {
    const p = (t, y) => [x + (metal ? .268 : .325) * cos(t * tau / 10), y, (metal ? .268 : .325) * sin(t * tau / 10)];
    for (const k of both) b.rod(metal ? brass : walnut, p(i, 1.19), p(i + k * .5, 1.405), .017, .012, 4);
  }
}

function goblet(b) {
  vitrine(b, 'goat', 4, 1.58, 2.19);
  b.lathe(ochre, 0, .25, .99, [[.21, 0], [.21, .05], [.08, .11], [.06, .33], [.36, .48],
    [.424, .82], [.363, .86], [.348, .79], [.31, .57], [0, .48]], 25);
  for (let i = 0; i < 25; i++) {
    const p = (t, r, y) => [r * sin(t * tau / 25), y, .25 + r * cos(t * tau / 25)];
    const a = i / 25, d = (i + 1) / 25;
    b.print('leap', p(i, .38, 1.5), p(i + 1, .38, 1.5), p(i + 1, .43, 1.8), p(i, .43, 1.8),
      [a, 0, d, 0, d, 1, a, 1]);
  }
  b.box(ink, 0, .3, -.75, 4.42, 3.87, .084);
  b.panel('leap', 0, 3.41, -.68, 4, .8);
  b.panel('goat', 0, 2.699, -.68, 2.48, .54);
  for (const k of both) b.box(brass, k * 1.3, 1.02, -.14, .964, .94, .08);
  b.panel('leap', -1.3, 1.49, -.09, .9, .88);
  b.panel('leap', 1.3, 1.49, -.09, .9, .88);
  // Two changing frames in the existing print draw. No texture uploads.
  return b.parts.print.uv.length / 2 - 8;
}

export function bastan(b) {
  b.floor('porcelain', 1324, 1408.2, 32.25, 25.6, .132, 3.43);
  b.floor('porcelain', 1335.36, 1447.5, 9.76, 53, .132, 3.43);
  b.floor('porcelain', 1340.5, 1435.5, 1.03, 5.2, .135, 3.43);
  b.floor(plaster, 1324, 1408.2, 33, 25.6, 6.43);
  b.floor(plaster, 1335.36, 1447.5, 10.02, 53, 6.43);
  b.wall(plaster, [1307.78, 1395.54], [1340.28, 1395.54], .05, 6.47);
  b.wall(plaster, [1307.78, 1420.96], [1330.2, 1420.96], .05, 6.47);
  b.wall(plaster, [1307.96, 1421], [1307.96, 1395.51], .05, 6.47);
  b.wall(plaster, [1330.68, 1421], [1330.68, 1473.52], .05, 6.47);
  for (const [z0, z1] of [[1395.51, 1433], [1438, 1473.5]]) {
    b.wall(plaster, [1340.04, z0], [1340.04, z1], .06, 6.46);
    b.box(walnut, 1340.02, .08, .5 * (z0 + z1), .11, .26, z1 - z0);
  }
  galleryWindows(b);
  for (let j = 0; j < 16; j++) {
    const z = 1398 + j * 4.8, x = j < 5 ? 1324 : 1335.4;
    b.box(0xdac6a0, x, 6.18, z, j < 5 ? 32.3 : 9.8, .25, .29);
    for (const k of both) {
      const a = x + k * (j < 5 ? 7.8 : 2.94);
      b.floor('goldLight', a, z, 1.96, .18, 6.164);
      b.floor('lampPool', a, z, 6, 6, .177);
    }
  }
  b.at(1320, 1407, 0, () => capital(b));
  b.at(1320, 1395.98, 0, () => royalRelief(b));
  b.panel('halls', 1335.04, 3.55, 1395.6, 4.69);
  b.at(1320, 1420.92, PI, () => {
    b.panel('silk', 0, 3.01, 0, 12, 3.95);
    b.panel('apadana', 0, .86, 0, 2.98);
  });
  const cases = [
    [1311, 1402, 'gold'], [1311, 1414, 'pottery'], [1329, 1402, 'spout'], [1329, 1414, 'bull'],
    [1331.45, 1427.5, 'pottery'], [1331.45, 1451.5, 'bull'], [1338.98, 1423.5, 'gold'],
    [1338.98, 1445.5, 'spout'], [1338.98, 1457, 'pottery'],
  ];
  for (const [x, z, key] of cases) b.at(x, z, x === 1311 || x === 1331.45 ? PI / 2 : -PI / 2, () => {
    vitrine(b, key, 4, 1.58);
    if (key === 'bull') for (const k of both) bullVessel(b, k * .85);
    else for (const u of [-1.22, 0, 1.22]) vessel(b, u, key);
  });
  b.at(1330.73, 1435.5, PI / 2, () => b.panel('halls', 0, 2.25, 0, 4.29));
  let start;
  b.at(1331.45, 1463, PI / 2, () => { start = goblet(b); });
  return start;
}
