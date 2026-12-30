// OpenTehran OSM: Shahrzad Theater Campus pin (679,334); north frontage (659,332)–(697,331).
// https://shahrzadtheater.ir/about/ — Omid hospital conversion and black-box halls.
// https://shahrzadtheater.ir/نگاهی-به-سالنهای-پردیس-تئاتر-شهرزاد/ — street, foyer and book counter.
// Heights, lobby depth and roof are estimates; the playbills are original geometric prints.
const sides = [-1, 1];
export const site = {
  name: 'Shahrzad Theater', fa: 'پردیس تئاتر شهرزاد', kind: 'theater',
  x: 678, z: 344, angle: Math.PI - 0.0263, level: true,
  arrival: [-0.8, 25.45, 0.105], aim: [0, 12.5],
  caption: 'The former Omid maternity hospital reopened in 2017 as an independent theater.',
  aliases: 'Shahrzad Theatre Complex Shahrzad Theater Campus Pardis Shahrzad تماشاخانه شهرزاد نوفل لوشاتو',
  lots: [[0, 0, 18.6, 12.5]],
  solids: [[0, -8.15, 4.6, 4.25], ...sides.flatMap(s => [
    [s * 11.5, 0, 6.9, 12.4], [s * 4.25, 11.6, 0.35, 0.8],
    [s * 3.15, 11.84, 0.75, 1.06], [s * 1.74, 10.83, 0.66, 0.09],
    [s * 3.48, -0.43, 1.15, 3.53], [s * 1.95, -2.72, 0.42, 1.22],
    [s * 2.3, 5.3, 1.05, 0.28], [s * 2.3, 8, 1.05, 0.28],
    [s * 5.24, 13.23, 0.44, 0.44],
    [s * 4.34, 13.57, 0.15, 0.15], [s * 6.8, 14.56, 0.35, 0.35],
  ])],
};

// Flat silkscreen layers, also used edge-on down both walls of the foyer.
function poster(b, x, y, z, w, h, id, side = 0) {
  const [paper, ink, sun] = [
    ['slate', 'ivory', 'rose'], ['ivory', 'teal', 'honey'], ['cherry', 'iron', 'ivory'],
    ['teal', 'slate', 'stoneRose'], ['plum', 'ivory', 'orange'],
  ][id % 5];
  const p = (u, v, d) => side ? [x - d * side, y + v * h, z + u * w * side] : [x + u * w, y + v * h, z + d];
  const rect = (key, a, l, c, t, d) => b.quad(key, p(a,l,d), p(c,l,d), p(c,t,d), p(a,t,d));
  rect('iron', -0.56, -0.035, 0.56, 1.035, 0);
  rect(paper, -0.5, 0, 0.5, 1, 0.012);
  const cx = id % 2 ? 0.13 : -0.11;
  const arc = a => p(cx + 0.31 * Math.cos(a), 0.63 + 0.31 * w / h * Math.sin(a), 0.02);
  for (let i = 0; i < 9; i++) {
    const a = (i + .5) * Math.PI / 10;
    b.quad(sun, arc(a), arc(a + Math.PI / 10), arc(-a - Math.PI / 10), arc(-a));
  }
  if (id % 4 === 2) {
    b.quad(ink, p(-.31,.69,.03), p(.31,.77,.03), p(.13,.35,.03), p(-.13,.31,.03));
    for (const s of sides) rect(paper, s*.12-.05, .56+s*.018, s*.12+.05, .59+s*.018, .035);
    b.quad(paper, p(-.11,.45,.04), p(.1,.48,.04), p(.04,.42,.04), p(-.03,.41,.04));
  } else if (id % 4 === 3) {
    for (let i = 0; i < 8; i++) {
      const u = -.44 + .11*i;
      rect(ink, u, .23, u+.1, .49, .03);
      if (i%4 !== 2) rect(paper, u+.075, .35, u+.13, .49, .04);
    }
  } else if (id % 2) {
    for (let i = 0; i < 6; i++)
      rect(ink, -0.5 + 0.13 * i, 0.18, -0.37 + 0.13 * i, 0.28 + i * 0.073, 0.03);
  } else {
    for (const s of sides)
      b.quad(ink, p(s*.47,.2,.03), p(s*.1,.2,.03), p(s*.34,.57,.03), p(s*.47,.94,.03));
    rect(ink, -0.055, 0.22, 0.055, 0.52, 0.035);
  }
  for (let i = 0; i < 3; i++)
    rect(ink, -0.38 + i * 0.08, 0.13 - i * 0.038, 0.38, 0.15 - i * 0.038, 0.04);
}

function entrance(b, sign) {
  // Two courses of upright bricks above a deep timber soffit.
  b.box('stoneRose', 0, 3.26, 11.82, 7.8, 0.45, 2.16);
  for (let row = 0; row < 2; row++) for (let i = -32; i <= 32; i++)
    b.wall(i % 4 ? 'brick' : 'cherry', [i*.12-.055,12.91], [i*.12+.055,12.91], 3.26+row*.225, .213);
  b.floor('earth', 0, 11.83, 4.8, 2.14, 3.255);
  for (const x of [-1.8, -0.6, 0.6, 1.8]) b.disc('fluorescent', x, 12.23, 3.2, .11, .11, .04, 10);
  b.box('iron', 0, 3, 10.84, 4.8, .26, .18);
  for (let i = -14; i <= 14; i++) b.box('bronze', i*.164, 3.02, 10.94, .13, .2, .04);
  for (const s of sides) {
    b.box('stoneRose', s*3.15, -2, 11.84, 1.5, 5.26, 2.12);
    for (let i = 0; i < 27; i++) {
      const y = .56 + i * .1;
      for (let j = 0; j < 9; j++) {
        const a = (j - (i % 2) / 2) * .25, l = Math.max(a, 0), r = a + .239;
        const key = (i + 2*j) % 5 ? 'cherry' : 'brick';
        if (l < 1.5) b.wall(key, [s*(2.4+l),12.91], [s*(2.4+Math.min(1.5,r)),12.91], y, .09);
        b.wall(key, [s*2.39,12.9-l], [s*2.39,12.9-Math.min(2.12,r)], y, .09);
      }
    }
    b.box('iron', s*3.15, .95, 12.97, 1.2, 2.14, .13);
    poster(b, s*3.15, 1.04, 13.05, 1.02, 1.96, s < 0 ? 0 : 1);
    b.wall('clear', [s*1.08,10.82], [s*2.4,10.82], .59, 2.41);
    for (const x of [1.09, 2.33]) b.box('iron', s*x, .58, 10.84, .12, 2.45, .16);
    for (const y of [.59, 2.77]) b.box('iron', s*1.74, y, 10.84, 1.32, .23, .15);
    b.box('steel', s*1.22, 1.42, 10.96, .035, .56, .055);
  }
  b.box('carved', 0, -2, 12.21, 4.8, 2.59, 2.82);
  b.box('pavers', 0, -2, 14.08, 5.25, 2.52, .94);
  b.floor('lampPool', 0, 12.2, 4.7, 2.76, .602);

  // Ivory lightbox, turquoise lozenges and an abstract sweep of calligraphy.
  b.box('bronze', 0, 3.71, 12.6, 6.96, 1.65, .25);
  b.box('fluorescent', 0, 3.76, 12.74, 6.84, 1.55, .045);
  sign(-.65, 4.53, 12.79, 4.24, 1.33, site.fa, 'SHAHRZAD Theater Complex', '#fff9eb', '#563a2e');
  for (let i = 0; i < 4; i++) {
    const y = 4.07 + i * .305;
    b.quad('azure', [-3.1,y-.14,12.8], [-2.96,y,12.8], [-3.1,y+.14,12.8], [-3.24,y,12.8]);
  }
  const point = (i, r) => [2.26 + r*Math.cos(i*Math.PI/10), 4.54 + r*Math.sin(i*Math.PI/10), 12.8];
  const ribbon = (t, y) => [1.52 + t*.09, 4.39 + y - .19*Math.cos(t*.46), 12.83];
  for (let i = 0; i < 20; i++) {
    b.quad(i < 10 ? 'bronze' : 'teal', point(i,.68), point(i+1,.68), point(i+1,.5), point(i,.5));
    b.quad('jade', point(i,.5), point(i+1,.5), point(i+1,.04), point(i,.04));
    b.quad('ivory', ribbon(i,0), ribbon(i+1,0), ribbon(i+1,.09), ribbon(i,.09));
  }
}

function foyer(b, sign) {
  // A gently graded floor keeps the walking eye height close to the street datum.
  b.quad('ivory', [-4.6,.59,10.8], [4.6,.59,10.8], [4.6,.07,-4], [-4.6,.07,-4]);
  b.floor('carved', 0, 3.4, 9.2, 14.8, 3.62);
  b.box('jade', 0, 0, -3.97, 4.8, 3.63, .18);
  b.box('iron', 0, .06, -3.83, 2.15, 2.45, .12);
  sign(0, 2.89, -3.81, 1.82, .5, 'سالن سه', 'HALL 3', '#253239', '#fff3d3');
  for (let i = 0; i < 6; i++) for (const x of [-3.35, 0, 3.35])
    b.floor(x ? 'light' : 'fluorescent', x, 9.6-i*2.28, .29, .29, 3.6);
  for (const s of sides) {
    b.floor('goldLight', s*1.14, 5.37, .04, 10.71, 3.6);
    b.box('slate', s*.515, .12, -3.75, .99, 2.32, .06);
    b.box('steel', s*.11, 1.03, -3.68, .035, .29, .06);
    b.box('metal', s*3.48, -2, -2.15, 2.24, 5.64, 3.7);
    b.box('jade', s*2.28, .1, -.18, .16, 3.53, .28);
    const arch = t => [s*2.2*Math.sin(t), .86+2.42*Math.cos(t), -.04];
    for (let i = 0; i < 14; i++) {
      const a = arch(i*Math.PI/28), c = arch((i+1)*Math.PI/28);
      b.quad('jade', a, c, [c[0],3.64,-.04], [a[0],3.64,-.04]);
      b.quad('jade', [a[0],a[1],-.32], [c[0],c[1],-.32], [c[0],3.64,-.32], [a[0],3.64,-.32]);
      b.quad('steel', a, c, [c[0],c[1],-.32], [a[0],a[1],-.32]);
    }
    // Paired stairs to the café; the bookshop and espresso counter flank the hall.
    for (let i = 0; i < 12; i++)
      b.box('carved', s*3.48, .17, 2.96-.29*i, 2.24, .32+i*.17, .29);
    for (let i = 0; i <= 3; i++)
      b.rod('steel', [s*2.55,.34+i*.68,3-i*1.16], [s*2.55,1.31+i*.68,3-i*1.16], .034);
    b.rod('steel', [s*2.55,1.31,3], [s*2.55,3.35,-.48], .046);
    b.box('iron', s*1.96, .05, -2.7, .85, 1.12, 2.42);
    b.box('earth', s*1.96, 1.17, -2.7, .91, .08, 2.45);
    b.box('steel', s*4.58, .26, 6.83, .06, 3.37, 7.97);
    for (let i = 0; i < 5; i++) poster(b, s*4.52, .96, 4.15+i*1.32, 1.17, 1.96, i+1, s);
    for (const z of [5.3, 8]) {
      const y = .21 + .035*z;
      for (const x of [1.4, 3.2]) b.box('iron', s*x, y-.02, z, .13, .45, .48);
      b.box('earth', s*2.3, y+.43, z, 2.1, .1, .52);
    }
  }
  b.box('metal', -1.96, 1.25, -2.4, .67, .49, .85);
  for (const z of [-2.68, -2.4, -2.12]) {
    b.disc('ivory', -1.9, z, 1.74, .068, .068, .1, 8);
    b.box('steel', -1.59, 1.52, z, .13, .075, .11);
  }
  for (let row = 0; row < 3; row++) {
    b.box('umber', 2.17, 1.25+row*.38, -2.78, .35, .05, 1.75);
    for (let i = 0; i < 15; i++) b.box(['red','ivory','honey','teal'][(i+row)%4],
      2.15, 1.3+row*.38, -3.55+i*.11, .25, .22+(i%3)*.045, .1);
  }
}

export function draw(b, sign) {
  b.box('carved', 0, -3, -8.2, 36.8, 10, 8.4);
  b.box('rose', 0, 3.63, 3.4, 9.2, 3.37, 18);
  b.box('glass', 0, 3.71, 12.45, 6.96, 2.22, .1);
  for (let i = -5; i <= 5; i++) b.box('iron', i*.65, 5.29, 12.54, .08, .68, .13);
  b.box('umber', 0, 6.08, 12.4, 37, .44, 1.16);
  b.floor('earth', 0, 12.65, 37, .67, 6.08);
  for (let i = 0; i < 3; i++) b.box('earth', 0, 6.1+i*.14, 12.99, 37, .115, .05);
  b.box('metal', 0, 7, 0, 37, .17, 25);
  for (const s of sides) {
    b.box('carved', s*10.4, -2, 13.15, 15.6, 2.51, 1.6);
    b.floor('pavers', s*10.4, 13.15, 15.6, 1.6, .515, 3);
    b.box('carved', s*11.5, -3, 4.2, 13.8, 10, 16.4);
    b.box('rose', s*11.15, -2, 11.6, 14.5, 9.01, 1.66);
    b.box('cherry', s*3.69, 3.6, 12.52, .45, 2.48, .3);
    b.box('patina', s*11.15, -2, 12.46, 14.5, 2.94, .12);
    for (let i = 0; i < 7; i++) b.box('plum', s*11.15, 1.07+i*.77, 12.44, 14.5, .033, .035);
    for (let i = 0; i < 5; i++) {
      const x = s*(5.32+i*2.76);
      b.box('iron', x, 1.35, 12.47, 1.86, 3.27, .095);
      poster(b, x, 1.42, 12.52, 1.7, 3.14, i+(s>0 ? 2 : 3));
      b.box('iron', x, 4.77, 12.6, 2.04, .11, .4);
      b.box('light', x, 4.73, 12.72, 1.65, .05, .09);
    }
    const x = s*4.34;
    b.lathe('iron', x, 13.57, .32, [[.13,0],[.12,.42],[.045,.52],[.04,1.84]], 8);
    for (const t of sides) {
      const u = x+t*.28;
      b.rod('iron', [x,1.98,13.57], [u,2.19,13.57], .033);
      b.lathe('iron', u, 13.57, 2.17, [[.02,0],[.115,.07],[.115,.09]], 4);
      b.lathe('goldLight', u, 13.57, 2.26, [[.112,0],[.16,.31]], 4);
      b.lathe('iron', u, 13.57, 2.57, [[.18,0],[.19,.03],[.01,.2]], 4);
      for (const d of sides)
        b.rod('iron', [u+d*.11,2.25,13.57], [u+d*.16,2.58,13.57], .016, .016, 4);
    }
    b.lathe('brick', s*5.24, 13.23, .51, [[.29,0],[.4,.48],[.44,.5],[.44,.58],[.32,.58]], 12);
    b.disc('earth', s*5.24, 13.23, 1.04, .34, .34, .035, 12);
    for (let j = 0; j < 17; j++) {
      const x = s*5.24 + .37*Math.cos(j*2.4), z = 13.23 + .37*Math.sin(j*2.4);
      b.rod('leaf', [s*5.24,1.07,13.23], [x,1.29+.4*Math.cos(j*4)**2,z], .062, .008, 4);
    }
    b.tree(s*6.8, 14.56, s<0 ? 8.8 : 9.4, 'plane', .42);
  }
  b.box('umber', -4.04, 3.72, 12.99, .12, .68, 1.06);
  sign(-3.96, 4.06, 12.99, 1, .6, 'کافه', 'CAFÉ', '#633925', '#ffedca', Math.PI/2);
  entrance(b, sign);
  foyer(b, sign);
}
