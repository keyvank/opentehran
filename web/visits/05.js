// Street elevation: https://commons.wikimedia.org/wiki/Category:Rowshan_Building
// Gate plaque (1311 SH, early Pahlavi): https://commons.wikimedia.org/wiki/File:Saraye_Roshan_Tehran.jpg
// scene.pack (5,5): west face of the entrance block on Naser Khosrow, south of Masjed-e Nour.
// The pin marks the portal. Dimensions, plaster figures, shops and the first passage bay are interpretations.
export const site = {
  name: 'Roshan Passage', fa: 'سرای روشن', kind: 'landmark',
  x: 2060, z: 2081.5, angle: 1.61, level: true, arrival: [0, 14.6, 0.295],
  caption: 'Look above the iron balcony for the winged Faravahar on this 1932 shopping arcade.',
  aliases: 'Saray-e Roshan Saraye Roshan Rowshan Building Naser Khosrow ناصرخسرو',
  lots: [[0, -3.6, 9.7, 4]],
  solids: [[-5.5, -3.35, 4.12, 3.67], [5.5, -3.35, 4.12, 3.67], [0, -6.7, 1.4, 0.36]],
};

export function draw(b, sign) {
  const sides = [-1, 1], { cos, sin, PI } = Math;
  const panel = (k, x, y, z, w, h) => b.wall(k, [x - w / 2, z], [x + w / 2, z], y, h);
  const bar = (k, x, y, u, v, z, r) => b.rod(k, [x, y, z], [u, v, z], r, r, 4);
  const kite = (k, x, y, z, w, h) => b.quad(k, [x-w,y,z], [x,y-h,z], [x+w,y,z], [x,y+h,z]);
  function tile(x, y, z, r, blue = false) {
    kite(blue ? 'enamelBlue' : 'jade', x, y, z, r, r);
    panel('cobalt', x, y - .63*r, z+.006, 1.26*r, 1.26*r);
    kite('cobalt', x, y, z+.009, .8*r, .8*r);
    for (let i = 0; i < 6; i++)
      kite(i % 2 ? 'ivory' : 'honey', x+.39*r*cos(i*PI/3), y+.39*r*sin(i*PI/3), z+.015, .16*r, .2*r);
  }

  // Shallow entrance arch, with a lit, walk-in arcade behind the grille.
  b.box('brick', 0, 3.95, -3.5, 19.2, 5.13, 7);
  b.floor('stoneRose', 0, -3.5, 3, 7, 3.95);
  b.box('umber', 0, -2, -6.7, 2.85, 6, .6);
  panel('glass', 0, .35, -6.38, 2.55, 3.15);
  for (let i = -3; i <= 3; i++) b.box('bronze', i*.4, .25, -6.34, .05, 3.4, .06);
  for (const z of [-5.7, -3, -.24]) {
    b.box('earth', 0, 3.74, z, 2.9, .24, .26);
    b.disc('bronze', 0, z-.32, 3.58, .16, .16, .38, 8);
    b.ball('goldLight', 0, 3.49, z-.32, .13, .18, .13, 6);
    for (const s of sides) b.box('stoneRose', s*1.35, -2, z, .13, 5.77, .31);
  }
  for (const z of [-4.35, -1.62]) for (const s of sides) {
    b.box('glass', s*1.39, .43, z, .07, 2.42, 2.38);
    for (const y of [.37, 1, 2.39, 2.85]) b.box('bronze', s*1.36, y, z, .06, .066, 2.43);
    b.box('goldLight', s*1.34, 2.79, z, .04, .035, 2.04);
  }
  for (let i = -6; i < 6; i++) {
    const a = i*.24, c = a+.24, h = x => 3.99-.14*x*x;
    b.quad('brick', [a,h(a),.04], [c,h(c),.04], [c,4.27,.04], [a,4.27,.04]);
    bar('stoneRose', a, h(a), c, h(c), .045, .048);
    b.box('iron', a, 2.93, -.08, .036, h(a)-2.94, .06);
  }
  b.box('iron', 0, 2.9, -.08, 2.9, .1, .14);
  sign(0, 3.41, .07, 1.75, .68, site.fa, site.name, '#244840', '#ffecb6');

  // Sash windows with pointed fanlights, crossed tracery and tiled spandrels.
  function window(x, r) {
    const y = x ? 7.26 : 7.36, sill = x ? 4.94 : 4.7;
    b.box('umber', x, sill, .048, 2*r+.12, y-sill, .15);
    panel('glass', x, sill+.06, .13, 2*r, y-sill-.12);
    for (let i = -2; i <= 2; i++) b.box('earth', x+i*r/2, sill, .15, .057, y-sill, .065);
    for (const v of [sill+.39, y-.5, y-.35, y-.055]) b.box('earth', x, v, .155, 2*r, .065, .08);
    b.box('stoneRose', x, sill-.1, .1, 2*r+.28, .12, .34);
    if (x) panel('teal', x, y, .039, 2*r+.18, 8.33-y);
    for (const s of sides) {
      if (x) tile(x+s*r*.69, 8.103, .052, .212);
      const arc = t => [x+s*r*(1-t*t), y+r*(1.36*t-.38*t*t), .115];
      for (let i = 0; i < 5; i++) {
        const a = arc(i/5), c = arc((i+1)/5);
        b.quad('glass', [a[0],y,.115], [c[0],y,.115], c, a);
        b.rod('umber', a, c, .055, .055, 4);
      }
      bar('earth', x+s*r*.57, y, x-s*r*.61, y+r*.69, .16, .034);
      for (const t of sides) bar('bronze', x+s*r, y-.19, x+s*r*.5, y-.19+.13*t, .19, .018);
    }
  }
  window(0, 1.1);
  for (const s of sides) {
    b.box('brick', s*5.5, -2, -3.5, 8.2, 5.95, 7);
    // Fine bed joints and short, staggered headers in the brickwork.
    for (let i = 0; i < 48; i++) {
      panel(i%4 ? 'earth' : 'stoneRose', s*4.8, 3.98+i*.105, .009, 9.6, .012);
      panel('stoneRose', s*(.63 + i%3*.29), 3.99+i*.105, .012, .014, .096);
    }
    for (const [u, w] of [[3.65, 3.1], [7.46, 3.45]]) {
      const x = u*s;
      b.box('umber', x, -2, .055, w, 5.2, .13);
      panel('glass', x, .36, .135, w-.15, 2.64);
      for (const t of sides) {
        b.box('bronze', x+t*.5, .04, .16, .077, 3, .11);
        b.box('earth', x+t*1.02, .25, .16, .94, .27, .23);
        b.box('bronze', x+t*.41, .89, .216, .027, .39, .08);
        // Books on the north side, little stoppered perfume bottles on the south.
        for (const y of [.52, 1.03, 1.56]) {
          b.box('bronze', x+t*1.02, y-.04, .18, .95, .04, .14);
          for (let i = 0; i < 6; i++) {
            const book = s < 0, a = x+t*(.64+i*.147), h = (book ? .29 : .14)+.058*(1+sin(a*39+y*13));
            const color = ['teal','honey','ivory','brick','jade'][Math.floor(i+6*y+u)%5];
            panel(color, a, y, .21, book ? .128 : .103, h);
            panel(book ? 'stoneRose' : 'goldLight', a, y+h-(book ? .09 : 0), .218, book ? .119 : .055, book ? .025 : .052);
          }
        }
        panel('clear', x+t*1.02, .52, .265, .94, 1.97);
      }
      b.box('bronze', x, 2.57, .15, w, .073, .08);
      b.box('light', x, 2.98, .19, w-.35, .038, .09);
      b.box('ivory', x, 3.2, .06, w, .71, .15);
      if (u < 4) sign(x, 3.55, .15, w-.06, .66, s < 0 ? 'کتاب‌فروشی' : 'عطریات',
        s < 0 ? 'Books' : 'Perfumes', '#f9ead2', '#4b2f24');
      else {
        tile(x, 3.57, .15, .29);
        for (const t of sides) kite('bronze', x+t*.93, 3.57, .164, .6, .045);
      }
      const d = u < 4 ? .71 : 1.24;
      for (let i = 0; i < 11; i++) {
        const a = x-w/2+w*i/11, c = a+w/11, k = i%2 ? 'stoneRose' : 'ivory';
        b.quad(k, [a,3.15,.1], [c,3.15,.1], [c,2.77,d], [a,2.77,d]);
        b.quad(k, [a,2.77,d], [c,2.77,d], [c-.04,2.61,d], [a+.04,2.61,d]);
      }
      b.box('teal', x, 4, .056, w, .45, .16);
      for (let i = -3; i <= 3; i++) tile(x+i*w/7, 4.225, .15, .223, i%2);
      b.box('ivory', x, 8.37, .06, w, .46, .14);
      for (let i = -4; i <= 4; i++) kite('carved', x+i*.33, 8.59, .15, .17, .124);
    }
    window(3.65*s, .79);
    for (const u of [6.61, 8.35]) window(s*u, .63);

    // Four sculpted figures in shallow niches on either side of the inner windows.
    for (const u of [2.46, 4.84]) {
      const x = s*u;
      b.box('carved', x, 4.59, .055, .51, 3.73, .14);
      tile(x, 8.05, .135, .245);
      b.box('ivory', x, 4.63, .17, .49, .49, .23);
      b.lathe('ivory', x, .23, 5.1, [[.18,0],[.12,.36],[.21,.57],[.12,1.08],[.18,1.46],[.07,1.6]], 8);
      b.ball('ivory', x, 6.84, .255, .134, .176, .14, 6);
      for (const t of sides) bar('ivory', x+t*.14, 6.55, x-t*.06, 6.05+t*s*.14, .37, .063);
    }
    // Tiled pilaster strips and pierced brick parapet.
    for (const u of [5.4, 9.48]) {
      const x = u*s;
      b.box('brick', x, -2, .07, .52, 12.06, .31);
      b.box('carved', x, -2, .12, .62, 2.8, .39);
      panel('teal', x, .8, .234, .037, 9.18);
      for (let i = 0; i < 7; i++) {
        const y = 1.42+i*1.29;
        tile(x, y, .24, .223, i%2);
        for (const t of sides) {
          kite('teal', x, y+t*.409, .24, .12, .212);
          kite('honey', x, y+t*.409, .25, .055, .117);
        }
      }
      b.box('earth', x, 10.04, .07, .69, .12, .4);
      kite('bronze', x, 10.18, .15, .29, .33);
    }
    for (const h of [9.03, 9.95]) b.box('earth', s*5.85, h, -.06, 7.55, .115, .45);
    for (let i = 0; i < 22; i++) {
      const x = s*(2.14+i*.33);
      b.box('brick', x, 9.12, 0, .102, .66, .22);
      for (const t of sides) bar('brick', x, 9.75, x+t*.169, 9.98, .025, .078);
    }
    // Fluted columns, spreading foliate capitals and paired finial turrets.
    const x = s*1.72;
    b.box('carved', x, -2, .21, .71, 2.79, .64);
    b.box('goldLight', x, .79, .21, .68, .035, .6);
    b.lathe('ivory', x, .19, .8, [[.35,0],[.29,.21],[.277,7.53],[.34,7.65],[.28,7.78],
      [.398,8.48],[.44,8.57]], 32, 1, .096);
    for (let i = -2; i <= 2; i++)
      b.rod('carved', [x+i*.075,8.62,.45], [x+i*.166,9.23,.51], .038, .105, 6);
    for (const [y,w,h] of [[9.36,.96,.15],[9.51,.79,.42],[9.93,1.13,.19],[10.12,.8,1.03]])
      b.box('ivory', x, y, .18, w, h, w);
    b.ball('carved', x, 10.66, .6, .222, .31, .12, 8);
    b.ball('ivory', x, 10.66, .696, .135, .166, .095, 6);
    b.lathe('slate', x, .17, 11.14, [[.47,0],[.41,.4],[.29,.65],[.08,.77],[.105,.87],[0,1.03]], 12);
    for (const t of sides) {
      const p = x+t*.41;
      b.disc('ivory', p, .51, 10.12, .096, .096, 1.27, 8);
      b.lathe('slate', p, .51, 11.37, [[.146,0],[0,.67]], 6);
    }
    tile(s*.95, 8.61, .056, .253, true);
  }

  // Painted Faravahar under the stucco pediment and intertwined scrolls.
  b.box('ivory', 0, 9.06, .02, 3.04, .62, .32);
  for (const s of sides) {
    b.quad('cast', [0,9.68,.04], [s*1.74,9.68,.04], [s*1.74,10.19,.04], [0,10.98,.04]);
    bar('ivory', 0, 10.98, s*1.7, 10.2, .132, .109);
    tile(s*1.13, 9.36, .19, .233);
    for (let i = 0; i < 3; i++) {
      const y = 9.31+i*.064, a = s*(.56+.109*i);
      b.quad(i===1?'teal':'cobalt', [0,y,.22], [a,y,.22], [a+s*.11,y+.064,.22], [0,y+.064,.22]);
    }
    for (let i = 1; i < 6; i++) bar('bronze', s*i*.1, 9.31, s*(i*.1+.12), 9.5, .227, .009);
    bar('cobalt', 0, 9.34, s*.24, 9.13, .24, .024);
    b.ball('ivory', s*.22, 10.39, .21, .143, .166, .13, 6);
    b.rod('ivory', [s*.18,10.23,.19], [s*.38,9.88,.18], .101, .19, 6);
    bar('ivory', s*.28, 10.18, s*.65, 10.09, .27, .053);
    bar('ivory', s*.19, 10.17, -s*.44, 9.83, .21, .1);
    for (let i = 0; i < 9; i++) {
      const p = t => [s*(.69+(.37-.023*t)*cos(t*.55)), 10.03+.23*sin(t*.55), .22];
      b.rod('ivory', p(i), p(i+1), .056, .052, 5);
    }
  }
  b.quad('teal', [-.072,9.33,.25], [.072,9.33,.25], [.145,9.11,.25], [-.145,9.11,.25]);
  kite('honey', 0, 9.36, .258, .15, .18);
  bar('cobalt', 0, 9.3, 0, 9.53, .28, .071);
  b.ball('bronze', 0, 9.589, .27, .065, .073, .064, 6);

  // Canted iron balcony; a continuous rail returns to each column.
  b.box('brick', 0, 4.23, .12, 3.17, .36, .24);
  for (const y of [4.23, 4.59])
    b.quad('ivory', [-1.6,y,.24], [1.6,y,.24], [1.23,y,1.36], [-1.23,y,1.36]);
  for (const [x,z,u,v,n] of [[-1.6,.24,-1.23,1.36,5],[-1.23,1.36,1.23,1.36,14],[1.23,1.36,1.6,.24,5]]) {
    const p = (i,y) => [x+(u-x)*i/n,y,z+(v-z)*i/n];
    b.quad('brick', p(0,4.23), p(n,4.23), p(n,4.59), p(0,4.59));
    for (const y of [4.23,4.58,4.73,5.29,5.42]) b.rod(y<4.6?'stoneRose':'iron', p(0,y), p(n,y), .036);
    for (let i = 0; i < n; i++) {
      b.rod('iron', p(i,4.6), p(i,5.42), .018, .018, 4);
      for (const t of sides) b.rod('iron', p(i+.5,5.14), p(i+.5+t*.5,5.29), .016, .016, 4);
    }
  }
}
