// https://nextoffice.co/projects/sharifi-ha-house/ — plans, seasonal rotation sequence and lane elevation.
// https://www.google.com/maps?cid=12747796308680496588 — Sharifi-ha House, 35.7722484, 51.4555857.
// Sharifi lane in scene.pack runs (4995,-8058) → (5053,-8034). One merged roof includes both neighbours.
// Dimensions, angle of the guest room in mid-turn, open gate and neighbouring stonework are approximations.
const sides = [-1, 1];
export const site = {
  name: 'Sharifi-ha House', fa: 'خانه شریفی‌ها', kind: 'landmark',
  x: 5030.5, z: -8016, angle: Math.atan2(-24, -58), level: true,
  arrival: [-.85, 31.4, .21], aim: [0, 7],
  caption: 'Darrous · Three timber rooms pivot out to make summer terraces and fold back for winter.',
  aliases: 'Sharifiha Sharifi Ha rotating house Nextoffice Alireza Taghaboni Darus خانه چرخان دروس علیرضا تغابنی',
  lots: [[0, 5.5, 18.5, 14.5]],
  solids: [[0, -1, 5.6, 8], [1.65, 8.55, 3.2, 1.55], [3.52, 13.08, .96, 3.12],
    [-3.8, 19.65, 1.8, .34], [2.95, 19.65, 2.65, .34],
    ...sides.flatMap(s => [[11.95*s, 5.4, 6.6, 14.4], [4.93*s, 17.55, .28, .28]])],
};

// Coordinates on the turntable: the bearing is well behind the centre of the room.
function room(b, x, y, angle, recess) {
  const c = Math.cos(angle), s = Math.sin(angle), end = 4.98, pane = end - recess;
  const p = (u, h, v) => [x + c*u + s*v, y + .09 + h, 5.1 - s*u + c*v];
  const panel = (key, a, z, d, v, lo, hi) =>
    b.quad(key, p(a, lo, z), p(d, lo, v), p(d, hi, v), p(a, hi, z));
  const deck = (key, a, d, z, v, h) =>
    b.quad(key, p(a, h, v), p(d, h, v), p(d, h, z), p(a, h, z));
  const wood = i => i % 5 === 0 ? 'stoneRose' : i % 4 === 1 ? 'brick' : 'bronze';
  b.disc('iron', x, 5.1, y, 1.49, 1.49, .095, 24);
  deck('umber', -1.74, 1.74, -1.6, end, .009);
  deck('patina', -1.74, 1.74, -1.6, end, 3.224);
  panel('earth', -1.74, -1.6, 1.74, -1.6, 0, 3.224);
  for (const k of sides) {
    const u = k*1.74, j = k*1.5;
    panel('umber', u*.996, -1.6, u*.996, end, 0, 3.224);
    panel('umber', u, end - .009, j, end - .009, 0, 3.224);
    panel('earth', j, pane, j, end, .248, 2.976);
    for (let i = 0; i < 26; i++) {
      const h = i*.124;
      panel(wood(i), u, -1.6, u, end, h, h + .115);
      panel(wood(i), u, end, j, end, h, h + .115);
    }
  }
  // Return the board joints under the cantilever and into the recessed loggia.
  for (let i = 0; i < 20; i++) {
    deck(i % 4 ? 'bronze' : 'earth', i*.174-1.74, i*.174-1.577, -1.6, end, 0);
    deck(i % 3 ? 'earth' : 'bronze', i*.15-1.5, i*.15-1.35, pane, end, 2.976);
  }
  for (const h of [0, 2.976]) {
    panel('bronze', -1.5, end, 1.5, end, h, h+.248);
    panel('earth', -1.5, end+.006, 1.5, end+.006, h+.115, h+.13);
  }
  deck('earth', -1.5, 1.5, pane, end, .248);
  deck('goldLight', -1.14, 1.14, pane+.13, pane+.18, 2.967);
  panel('iron', -1.5, pane, 1.5, pane, .248, 2.976);
  for (const k of sides) {
    panel('glass', k*.038, pane+.02, k*1.42, pane+.02, .31, 2.9);
    for (let i = 0; i < (k*x < 0 ? 3 : 7); i++) {
      const u = k*(1.41-.079*i);
      panel(i%2 ? 'cast' : 'stoneRose', u, pane+.04, u-k*.08, pane+.04, .36, 2.89);
    }
    panel('clear', k*.038, pane+.06, k*1.42, pane+.06, .31, 2.9);
    panel('clear', k*.012, end-.08, k*1.5, end-.08, .248, 1.16);
  }
  b.rod('steel', p(-1.5, 1.16, end-.08), p(1.5, 1.16, end-.08), .023);
}

function frame(b) {
  b.box('carved', 0, -2.5, -2.95, 11.2, 17.45, 12.1);
  b.box('iron', 0, .6, 3.14, 10.7, 14, .12);
  for (const s of sides) {
    b.box('steel', 5.44*s, -2, 5.05, .32, 16.95, 3.9);
    b.box('white', 5.44*s, .6, 7.03, .32, 14.35, .08);
  }
  for (let i = 0; i < 4; i++) {
    const y = 4 + 3.65*i;
    b.box('carved', 0, y-.3, 5.06, 10.56, .3, 3.94);
    b.floor('metal', 0, 5.06, 10.56, 3.94, y-.3);
    b.box('white', 0, y-.3, 7.055, 10.56, .3, .11);
    for (const x of [-4.6, 0, 4.6]) b.floor('light', x, 6.32, .16, .16, y-.308);
    if (i === 3) break;
    for (let j = 0; j < 6; j++) {
      const x = (j-2.5)*1.71;
      b.wall('glass', [x-.82, 3.22], [x+.82, 3.22], y+.05, 3.14);
      b.box('goldLight', x, y+3.09, 3.26, 1.55, .036, .07);
    }
    // Folding glass guards stop short of the swept opening.
    const rails = [[[-5.28, -4.32], [-.72, 2.56], [4.48, 5.28]],
      [[-5.28, -3.4], [1.18, 5.28]], [[-5.28, -.1], [3.58, 5.28]]];
    for (const [start, stop] of rails[i]) {
      b.wall('clear', [start, 7], [stop, 7], y, .94);
      b.rod('steel', [start, y+.94, 7], [stop, y+.94, 7], .025);
      for (let u = start; u < stop; u += 1.35) b.box('metal', u, y, 7, .023, .94, .036);
    }
  }
  room(b, -2.52, 4, 0, .94);
  room(b, -2.52, 7.65, .64, 1.78);
  room(b, 1.96, 11.3, -.12, 1.32);
  b.box('ivory', 0, 14.95, -3.76, 11.2, 3.28, 10.48);
  b.box('glass', 0, 15, 1.52, 10.55, 2.94, .12);
  for (let i = -3; i <= 3; i++) b.box('iron', 1.48*i, 15, 1.62, .08, 3, .08);
  b.box('white', 0, 18.18, -3.62, 11.32, .24, 10.9);
  b.box('patina', 0, 14.95, 5.7, 10.8, .29, 1.86);
  for (let i = -4; i <= 4; i++) b.tree(i*1.11, 5.72, 2.33+.36*Math.cos(i*4), 'hedge', 15.21);
  for (let i = 0; i < 4; i++) b.box('glass', -3.5, .76+i*.69, 3.24, 3.19, .628, .05);
  for (let i = 0; i < 30; i++) b.box(i%3 ? 'bronze' : 'earth', -1.54+i*.225, .6, 3.65, .084, 3.1, .32);
}

function court(b) {
  b.box('leaf', 0, -2, 11.44, 10.74, 2.58, 16.68);
  for (let i = 0; i < 29; i++) b.box('porcelain', 0, .58, 3.41+i*.57, 10.6, .05, .53);
  // The glass-bottomed fountain is a light well for the pool two floors below.
  b.box('carved', 1.65, .63, 8.53, 6.4, .14, 3.04);
  b.floor('poolTile', 1.65, 8.53, 6.12, 2.78, .78, 2.4);
  for (let i = 0; i < 5; i++) {
    const x = -.96 + i*.79;
    b.rod('spray', [x, .78, 8.4], [x, 1+.08*(i%2), 8.4], .05, .025);
    b.ring('spray', x, 8.4, .79, .29, .29, .018, 12);
  }
  for (let i = 0; i < 20; i++) b.box('ivory', 3.52, 3.83-i*.168, 7.26+i*.45, 1.92, .17, .46);
  b.quad('carved', [2.56, 3.59, 7], [4.48, 3.59, 7], [4.48, .24, 16], [2.56, .24, 16]);
  for (const x of [2.56, 4.48]) {
    b.quad('white', [x, 3.59, 7], [x, .24, 16], [x, .68, 16], [x, 4.03, 7]);
    b.quad('clear', [x, 4, 7], [x, .65, 16], [x, 1.6, 16], [x, 4.95, 7]);
    b.rod('steel', [x, 4.95, 7], [x, 1.6, 16], .036);
  }
  for (const s of sides) {
    b.box('white', s*5.48, -2, 13.4, .24, 5, 12.8);
    b.tree(4.93*s, 17.55, 11.8+.65*s, 'cypress', .6);
  }
}

function gate(b, sign) {
  b.box('carved', 0, .11, 19.94, 7.2, .52, .78);
  b.box('carved', 0, 2.87, 19.62, 11.2, .16, .58);
  b.box('iron', 0, 3.03, 19.62, 11.27, .044, .63);
  b.floor('metal', 0, 19.62, 6.92, .58, 2.87);
  b.floor('goldLight', 0, 19.79, 6.84, .066, 2.85);
  for (const s of sides) {
    b.box('carved', s*4.53, -2, 19.62, 2.14, 4.87, .58);
    for (const y of [1.38, 2.74]) {
      b.box('steel', s*4.53, y, 19.915, 2.14, .016, .012);
      for (const u of [3.65, 5.41]) b.box('metal', s*u, y-.11, 19.916, .032, .032, .015);
    }
  }
  for (const [a, d] of [[-3.46, -2], [.3, 3.46]]) {
    b.box('umber', (a+d)/2, .59, 19.56, d-a, 2.28, .14);
    for (let i = 0; i < 20; i++)
      b.box(i%6 === 1 ? 'brick' : i%4 ? 'earth' : 'bronze', (a+d)/2, .64+i*.11, 19.67, d-a, .098, .11);
    b.box('iron', a < 0 ? d-.11 : a+.11, 1.23, 19.77, .05, .86, .1);
  }
  // Sculpted numeral on the concrete pier, intercom and a small visitor plaque.
  const line = [[-.15, 2.64], [.16, 2.64], [-.09, 2.2], [.03, 1.97], [.1, 1.72], [.08, 1.44], [-.03, 1.21]];
  const pt = ([u, y]) => [u-4.52, y, 19.97];
  for (let i = 1; i < line.length; i++) b.rod('iron', pt(line[i-1]), pt(line[i]), .055);
  b.box('slate', 4.53, 1.79, 19.96, 1.93, .77, .11);
  sign(4.53, 2.175, 20.03, 1.85, .68, site.fa, site.name, '#21333e', '#ffe6ba', 0);
  b.box('metal', 3.78, 1.28, 20, .22, .38, .2);
  b.box('light', 3.78, 1.5, 20.11, .13, .067, .015);
  // Tufts of sword leaves along the foot of the sliding panels.
  for (const x of [-5, -4.46, -3.88, 1.08, 1.62, 2.19, 2.77, 4.6, 5.08]) {
    b.disc('patina', x, 20.16, .15, .41, .32, .49, 10);
    for (let i = 0; i < 17; i++) {
      const t = i*2.4+x, c = Math.cos(t), s = Math.sin(t), h = 1.11+.22*Math.cos(i);
      b.quad(i%5 ? 'leaf' : 'teal', [x, .62, 20.16], [x+.2*c-.069*s, .93, 20.16+.2*s+.069*c],
        [x+.39*c, h, 20.16+.39*s], [x+.2*c+.069*s, .93, 20.16+.2*s-.069*c]);
    }
  }
}

// The pale, corniced party houses frame the much darker moving facade.
function neighbour(b, s) {
  const x = 12*s, key = s < 0 ? 'ivory' : 'carved';
  b.box(key, x, -2, -.8, 12.8, 20.6, 16.4);
  b.box(key, x, -2, 19.47, 12.8, 4.77, .55);
  b.box(key, 18.28*s, -2, 13.4, .24, 4.77, 12);
  b.box('white', x, 2.77, 19.47, 12.8, .16, .7);
  b.box('iron', x, .29, 19.79, 4.5, 2.45, .12);
  for (let i = -9; i <= 9; i++) b.box('cast', x+i*.23, .62, 19.9, .06, 2.05, .11);
  for (const u of [-5.95, 0, 5.95]) b.box(key, x+u, .25, 7.52, .43, 18.49, .4);
  for (let i = 0; i < 5; i++) {
    const y = 1.07 + 3.5*i;
    b.box('white', x, y-.3, 7.48, 12.88, .2, .41);
    for (const u of [-4.45, -1.6, 1.6, 4.45]) {
      b.box('patina', x+u, y, 7.44, 1.81, 2.53, .16);
      b.wall('glass', [x+u-.8, 7.53], [x+u+.8, 7.53], y+.1, 2.33);
      b.box('earth', x+u, y, 7.55, .06, 2.47, .07);
      b.box(key, x+u, y+2.55, 7.52, 2.16, .18, .54);
    }
  }
  b.box('white', x, 18.56, -.55, 13, .35, 17);
  b.tree(12.1*s, 16.7, 11+s*.74, 'cedar', .1);
}

export function draw(b, sign) {
  for (const s of sides) neighbour(b, s);
  frame(b);
  court(b);
  gate(b, sign);
}
