// data/search.gz: جمعه بازار پروانه (2604,-5900), Bagh-e Honar, Abbasabad;
// distinct from the original Jomhuri car park. https://www.openstreetmap.org/#map=19/35.75318/51.42877
// Axes of the cruciform roof from data/scene.pack (imagery shell, corner 2649,-5895).
// The open marquee, Friday displays and arrangement of stalls are interpretive.
const sides = [-1, 1], bays = [14.5, 19.5, 24.5, 29.5, 34.5];
const wings = [-23, -17, -11, 11, 17, 23, 29, 35];
const dye = ['cherry', 'teal', 'honey', 'cobalt', 'rose', 'jade', 'plum', 'orange'];
export const site = {
  name: 'Parvaneh Friday Market', fa: 'جمعه بازار پروانه', kind: 'shop',
  x: 2606, z: -5900, angle: -0.126, arrival: [0, 49.5, 0.105],
  caption: 'Bagh-e Honar · Browse handwoven kilims and brass antiques, then take tea at the crossing.',
  aliases: 'Jomeh Bazaar Jome Bazar Parvaneh Friday flea market Abbasabad جمعه‌بازار پروانه باغ هنر عباس‌آباد',
  lots: [[0, 16, 9.5, 27], [6, 8, 34, 4]],
  solids: [
    [0, -2.95, 2.35, 2.45], ...wings.map(x => [x, 5.2, 2.89, 1.08]),
    ...[-26,-20,-14,-8,8,14,20,26,32,38].map(x => [x, 11.83, .09, .09]),
    ...sides.flatMap(s => [
      [s * 4.9, 40.55, 2.7, 1.62], [s * 9.7, 43.8, 1, 1],
      [s * 5.45, -2.95, 1.96, 6.95],
      ...bays.map(z => [s * 4.77, z, 2.64, 2.45]),
    ]),
  ],
};

// Woven bands, nested lozenges and warp fringe, on both front and aisle-facing cloths.
function kilim(b, x, y, z, w, h, i, side = 0) {
  const p = (u, v, d) => side ? [x - side*d, y + v*h, z + side*u*w] : [x + u*w, y + v*h, z + d];
  const band = (key, a, l, r, t, d) => b.quad(key, p(a,l,d), p(r,l,d), p(r,t,d), p(a,t,d));
  const field = dye[i % 8], edge = dye[(i + 3) % 8];
  band(edge, -.5, 0, .5, 1, 0);
  band('ivory', -.456, .028, .456, .972, .005);
  band(field, -.427, .05, .427, .95, .01);
  for (const v of [.105, .895]) band(edge, -.427, v-.016, .427, v+.016, .015);
  for (const v of [.27, .5, .73]) {
    for (const [k, r, d] of [['ivory', .33, .016], [edge, .27, .021], ['honey', .12, .026]])
      b.quad(k, p(-r,v,d), p(0,v-.35*r,d), p(r,v,d), p(0,v+.35*r,d));
    for (const a of [-.35,.35])
      b.quad(edge, p(a-.045,v,.018), p(a,v-.053,.018), p(a+.045,v,.018), p(a,v+.053,.018));
  }
  if (y < .9) for (let j = 0; j < 13; j++) band('ivory', j*.076-.48, -.04, j*.076-.45, .005, .005);
}

// Pleated silk lengths on the same display rails as the rugs.
function silk(b, x, z, i, s = 0) {
  const p = (t, h, d) => s ? [x-s*d, h, z+t*s] : [x+t, h, z+d];
  for (let j=0; j<12; j++) {
    const u = j*.16-.96, v = u+.16, y = 1.04 + .14*(Math.floor(j/3)%3);
    const a = j%2*.075, c = .075-a;
    b.quad(dye[(i+Math.floor(j/3))%8], p(u,y,a), p(v,y,c), p(v,2.89,c), p(u,2.89,a));
    b.quad('honey', p(u,y+.08,a+.01), p(v,y+.08,c+.01), p(v,y+.13,c+.01), p(u,y+.13,a+.01));
  }
}

function vessel(b, x, z, k) {
  const r = .14 + k % 3 * .035, h = .32 + k % 4 * .078;
  b.lathe(['teal','bronze','enamelBlue','brick'][k%4], x, z, .92,
    [[r*.62,0],[r,h*.43],[r*.9,h*.65],[r*.4,h*.83],[r*.48,h]], 7);
  b.lathe('ivory', x, z, .92, [[r*1.01,h*.43],[r*.96,h*.56]], 7);
}

function antiques(b) {
  // Wind-up gramophone; the folded bell opens obliquely toward the entrance.
  b.box('earth', 3.04, .92, 41.64, 1, .32, .77);
  for (const y of [.92, 1.2]) b.box('bronze', 3.04, y, 41.64, 1.06, .055, .81);
  b.disc('slate', 3, 41.65, 1.255, .33, .33, .021, 16);
  b.disc('red', 3, 41.65, 1.276, .105, .105, .01, 10);
  b.rod('bronze', [3.4,1.22,41.4], [3.4,1.78,41.4], .065);
  const bell = (j, t, r) => {
    const a = j*Math.PI/10, u = Math.cos(a)*r, v = Math.sin(a)*r;
    return [3.4 - .53*t + .84*u, 1.75 + .29*t + .96*v, 41.4 + .67*t + .58*u - .33*v];
  };
  for (let j = 0; j < 20; j++) {
    const lip = .54 - .045*(j%2), next = 1.035-lip;
    b.quad('bronze', bell(j,0,.066), bell(j+1,0,.066), bell(j+1,.63,.205), bell(j,.63,.205));
    b.quad(j%2 ? 'orange' : 'honey', bell(j,.63,.205), bell(j+1,.63,.205), bell(j+1,1,next), bell(j,1,lip));
    b.rod('bronze', bell(j,1,lip), bell(j+1,1,next), .017, .017, 4);
  }
  // Walnut radio, tuning scale, speaker grille and two Bakelite knobs.
  b.box('earth', 4.41, .92, 41.73, 1.15, .66, .52);
  b.box('slate', 4.41, .99, 42, .99, .53, .035);
  for (let j=0; j<7; j++) b.box('bronze', 4.22, 1.04+j*.067, 42.025, .54, .032, .027);
  b.box('goldLight', 4.7, 1.33, 42.025, .29, .116, .025);
  for (const x of [4.61,4.79]) b.ball('ivory', x, 1.14, 42.05, .065, .065, .047, 6);
  for (let j=0; j<5; j++) vessel(b, 5.29+j*.49, 41.71, j+1);
}

function tea(b) {
  b.box('teal', 0, -.2, -2.95, 4.7, 1.06, 4.9);
  b.box('earth', 0, .86, -2.95, 4.8, .06, 5);
  kilim(b, 0, .18, -.49, 1, .72, 0);
  // Fluted samovar, handles, spigot and a porcelain teapot warming on top.
  const tap = -1.08;
  b.lathe('bronze', 0, tap, .92, [[.29,0],[.17,.23],[.33,.4],[.38,.71],[.31,.86],
    [.39,.94],[.17,1.04],[.18,1.13]], 14, 1, .08);
  for (const s of sides) {
    b.rod('umber', [.32*s,1.7,tap], [.52*s,1.62,tap], .046);
    b.rod('bronze', [.52*s,1.62,tap], [.33*s,1.47,tap], .028);
  }
  b.rod('honey', [0,1.38,tap+.31], [0,1.32,tap+.59], .04);
  b.ball('ivory', 0, 2.18, tap, .225, .18, .19, 8);
  b.rod('ivory', [-.12,2.15,tap], [-.36,2.35,tap], .087, .035);
  b.disc('cobalt', 0, tap, 2.32, .125, .125, .042, 10);
  for (const s of sides) {
    b.box('steel', 1.51*s, .92, -.97, 1.38, .042, .74);
    for (let j=0; j<6; j++) {
      const x = s*(1.04 + j%3*.45), z = -1.13 + Math.floor(j/3)*.33;
      if (s < 0) b.disc('honey', x, z, .962, .19, .13, .067, 8);
      else {
        b.disc('cherry', x, z, .962, .07, .07, .115, 6);
        b.lathe('clear', x, z, .962, [[.08,0],[.074,.095],[.091,.17]], 6);
      }
    }
  }
}

export function draw(b, sign) {
  // Canvas nave. Slight sag between ridge and eaves; leave all four arms open.
  const ribs = [-10,-3,4,12,17,22,27,32,37,42];
  ribs.forEach((z, i) => {
    const end = ribs[i+1];
    b.box('iron', 0, 3.04, z, 16, .098, .08);
    b.rod('metal', [0,3.1,z], [0,5.48,z], .06);
    for (const s of sides) {
      const roof = (u, v) => [s*u*8, 5.56 - 2.42*u - .34*Math.sin(Math.PI*u), v];
      b.box('iron', 7.28*s, -.15, z, .13, 3.5, .13);
      b.rod('steel', [s*1.2,3.1,z], [s*4,4,z], .045);
      for (let j=0; j<4; j++) {
        const u = j/4, v = u+.25;
        b.rod('metal', roof(u,z), roof(v,z), .052, .052, 5);
        if (end) b.quad(i%2 ? 'ivory' : 'white', roof(u,z), roof(v,z), roof(v,end), roof(u,end));
        else b.quad('ivory', roof(u,z), roof(v,z), [s*v*8,3.1,z], [s*u*8,3.1,z]);
      }
      if (end) {
        b.wall('teal', [8*s,z], [8*s,end], 2.85, .3);
        b.floor('pavers', s*4, (z+end)/2, 8, end-z, .085, 4);
      }
    }
    b.lathe('goldLight', 0, z, 2.54, [[.02,0],[.21,.23],[.065,.51]], 6);
    b.floor('lampPool', 0, z, 7, 7, .109);
  });
  for (const s of sides) {
    b.box('patina', s*5.45, -.25, -2.95, 3.92, 1.17, 13.9);
    b.box('bronze', s*4.2, 2.87, -2.95, .09, .08, 13.8);
    for (let j=0; j<5; j++) silk(b, s*4.2, j*2.7-8.3, j+2, s);
    bays.forEach((z, i) => {
      const n = i + (s > 0 ? 3 : 0), cloth = dye[n];
      b.box(cloth, 4.77*s, -.23, z, 5.28, 1.08, 4.9);
      b.box('earth', 4.77*s, .85, z, 5.32, .07, 4.93);
      b.box('umber', 5.03*s, .92, z, .09, 2.06, 4.87);
      for (const t of sides) {
        if (n%2 && t===s) silk(b, 4.94*s, z+t*1.14, n, s);
        else kilim(b, 4.94*s, 1.02, z+t*1.14, 1.92, 1.91, n+(t+1), s);
      }
      for (let j=0; j<9; j++) {
        const a = z-2.475+j*.55, k = j%2 ? 'ivory' : cloth;
        b.quad(k, [s*5,3,a], [s*2,2.55,a], [s*2,2.55,a+.55], [s*5,3,a+.55]);
        b.wall(k, [s*2,a], [s*2,a+.55], 2.38, .17);
      }
      for (let j=0; j<5; j++) {
        const v = z-1.78+j*.89;
        if (n%2) vessel(b, 2.65*s, v, j+n);
        else for (let f=0; f<3+j%3; f++) b.box(dye[(n+j+f)%8], 2.68*s, .92+f*.115, v, .85, .113, .74);
      }
    });
    // Front trestles and entrance piers.
    b.box('teal', s*4.9, -.18, 40.55, 5.4, 1.03, 3.24);
    b.box('umber', s*4.9, .85, 40.55, 5.46, .07, 3.32);
    b.box('patina', s*4.9, .92, 40.93, 5.4, 2.13, .12);
    b.box('bronze', s*2.26, -.15, 42, .14, 4.65, .14);
    b.box('earth', s*4.9, 2.62, 42, 5.42, .45, .14);
    for (let j=0; j<3; j++) kilim(b, s*(3.14+j*1.73), .94, 41.02, 1.58, 1.97, j*2+(s>0?1:0));
    kilim(b, s*3.13, .18, 42.2, 1.26, .73, s>0?3:0);
    b.box('brick', s*9.7, -.21, 43.8, 2, .65, 2);
    b.tree(s*9.7, 43.8, 8.6, 'plane', .44);
    const wire = j => [s*(2.3+j*.75), 3.99-.11*j-.28*Math.sin(j*Math.PI/7), 42.12];
    for (let j=0; j<7; j++) {
      b.rod('iron', wire(j), wire(j+1), .013, .013, 4);
      const [x,y,z] = wire(j+1);
      b.lathe('goldLight', x, z, y-.2, [[.02,0],[.086,.092],[.04,.2]], 5);
    }
    // Parvaneh (butterfly) above the name board.
    b.quad('teal', [0,4.55,42.1],[s*.55,4.73,42.1],[s*.84,5.2,42.1],[s*.31,5.07,42.1]);
    b.quad('honey', [0,4.62,42.1],[s*.52,4.74,42.1],[s*.62,4.34,42.1],[s*.27,4.27,42.1]);
  }
  b.floor('pavers', 0, 46.5, 16, 9, .085, 4);
  b.box('bronze', 0, 3.02, 42, 4.85, 1.18, .19);
  sign(0,3.61,42.12,4.68,1.06,site.fa,site.name,'#0e4042','#ffe8ae');
  sign(-4.42,2.84,42.1,3.72,.59,'گلیم و پارچه','Kilims & fabrics','#822836','#fff3ce');
  sign(4.42,2.84,42.1,3.72,.59,'عتیقه‌جات','Antiques','#822836','#fff3ce');
  for (let j=0; j<10; j++) {
    const x = -4.25-j*.33;
    b.disc(dye[(j+3)%8], x, 41.59, .92, .16, .16, .65+j%4*.126, 8);
    b.disc('ivory', x, 41.59, 1.57+j%4*.126, .058, .058, .046, 7);
  }
  for (let j=0; j<6; j++) b.box(dye[j], -3.27, .92+j*.083, 41.68, 1.19-j*.055, .082, .8);
  antiques(b);
  tea(b);
  for (const x of wings) {
    b.floor('pavers', x, 8, 6, 8, .085, 4);
    b.box('earth', x, -.18, 5.2, 5.78, 1.1, 2.16);
    b.box('metal', x, 2.63, 4.38, 5.8, .08, .08);
    b.box('metal', x-3, -.11, 11.83, .11, 2.85, .11);
    if (x===-11 || x===35) b.box('metal', x+3, -.11, 11.83, .11, 2.85, .11);
    for (const s of sides) {
      b.box('metal', x+s*2.83, .91, 4.38, .09, 1.99, .09);
      b.quad('ivory', [x-3,2.72,8+s*4],[x+3,2.72,8+s*4],[x+3,3.92,8],[x-3,3.92,8]);
      b.wall('cherry', [x-3,8+s*4], [x+3,8+s*4], 2.46, .27);
      kilim(b, x+s*1.39, .92, 4.58, 2.45, 1.74, Math.abs(x+s));
    }
    for (let j=0; j<7; j++) b.box(dye[(x+32+j)%8], x+j*.74-2.22, .92, 5.8, .59, .13+j%3*.1, .74);
  }
}
