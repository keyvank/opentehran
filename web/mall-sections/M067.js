// Babak Khodadoust, Alibaba Mag, https://www.alibaba.ir/mag/iran-tourism/bamland-shopping-center/
// 13-6: illuminated watch and jewellery frontage; 2-11: oblique view across the sunken court.
export const section = {
  title: 'Bamland · Watch and jewellery colonnade',
  fa: 'بام‌لند؛ رواق فروشگاه‌های ساعت و جواهر',
  photos: [
    'https://cdn.alibaba.ir/ostorage/alibaba-mag/wp-content/uploads/2019/11/13-6.jpg',
    'https://cdn.alibaba.ir/ostorage/alibaba-mag/wp-content/uploads/2019/11/2-11.jpg',
  ],
  observed: 'A tall white portal frames GUCCI between CERTINA and RADO / TISSOT. The illuminated timber band gives way to narrow silver ribs between shorter piers at Swarovski. Bright upright displays, necklace forms and the glazed dining room are visible from across the lower court.',
  estimated: 'Pier projections and bay widths are scaled from the people and railings. The deck edge is cropped out. Paving, shop depth, watch motifs on the lightboxes, merchandise and dining furniture are approximations.',
  camera: [-2.4, 1.67, 11.3], target: [-.99, 4.8, 0],
};

export function draw(b, sign) {
  const white = 'plaster:#f4efe4', warm = 'plaster:#e1cfae', dark = 'metal:#292628';
  const bronze = 'metal:#bc9051', silver = 'metal:#c8c3b9', pane = 'glass:#b3d5d9';
  const lamp = 'glow:#ffdfac', amber = 'glow:#ffb656', oak = 'wood:#91603d';
  const box = (...p) => b.box(...p);
  const row = (xs, y, h, z, post = .062) => {
    const a = xs[0], e = xs[xs.length - 1];
    for (const x of xs) box(dark, x, y, z, post, h, .11);
    for (const t of [y, y+h-.052]) box(dark, (a+e)/2, t, z, e-a, .052, .125);
    b.quad(pane, [a,y,z], [e,y,z], [e,y+h,z], [a,y+h,z]);
  };

  // The retail level is the datum, not the lower courtyard beneath it.
  box('concrete:#847c70', 0, -.32, 3.25, 22.8, .304, 17.5);
  const flags = ['stone:#c1b09c','stone:#d2c2af','stone:#cbb9a3','stone:#cabda9'];
  for (let i=0; i<19; i++) for (let j=0; j<21; j++)
    b.floor(flags[(i*3+j*j+i*j)%4], i*1.2-10.8, j*.6-.3, 1.193, .594, 0);
  box('stone:#d2c4ac', -.1, -.02, -3.05, 20.2, .045, 4.9);
  box(white, -.1, 0, -5.36, 20.2, 5.5, .28);
  for (const x of [-10.03,2.65,9.83]) box(white, x, 0, -2.97, .34, 3.66, 4.7);
  box(warm, -.1, 3.62, -2.92, 20.2, 1.89, 5.16);
  box(dark, -.1, 3.58, -.44, 20.2, .32, .72);
  row([-9.82,-8.25,-6.32,-4.73,-3.15,-.94,0,.94,2.59], .025, 3.56, -.64);
  row([2.68,4.13,4.97,5.91,6.85,7.75,9.72], .025, 3.56, -.64, .045);
  for (const x of [0,5.91]) for (const dx of [-.085,.085]) {
    box(bronze, x+dx, .84, -.49, .03, .74, .034);
    for (const y of [.88,1.54]) box(bronze, x+dx, y, -.565, .025, .025, .15);
  }

  // Projecting, two-storey frame with a second, recessed edge inside its head.
  for (const [x,w,h] of [[-9.98,.44,5.51],[-6.33,1.14,10.65],[-3.13,1.14,10.65],[2.65,1,6.04],[9.24,1.1,6.04]]) {
    box('stone:#857e72', x, 0, -.07, w+.04, .066, 1.42);
    box(white, x, .066, -.07, w, h-.066, 1.38);
    box(dark, x, h, -.07, w+.06, .048, 1.46);
    box(dark, x, .001, .81, .34, .018, .114);
    box(lamp, x, .019, .81, .28, .008, .076);
    if (h === 6.04) box('metal:#8b857a', x, 2.34, .625, .082, .72, .021);
  }
  box(white, -4.73, 8.92, -.07, 2.06, 1.73, 1.38);
  box(white, -4.73, 8.55, -.17, 2.06, .37, 1.08);
  box(dark, -4.73, 10.65, -.07, 2.08, .048, 1.46);

  function fascia(x, y, w) {
    box('wood:#583922', x, y, -.183, w, 1.55, .4);
    for (let i=0; i<12; i++)
      box(['wood:#a65d31','wood:#ad6735','wood:#a76135'][i%3], x, y+.128*i, .044, w, .121, .062);
    box(dark, x, y+1.536, -.04, w, .067, .41);
    box(amber, x, y+1.496, .121, w-.04, .035, .043);
  }
  fascia(-3.9, 3.9, 12.4);
  box(silver, 5.92, 3.89, -.19, 5.6, 1.61, .44);
  for (let i=0; i<52; i++) box(i%3 ? silver : 'metal:#a7a5a2', 3.2+i*.107, 3.98, .07, .049, 1.42, .11);
  box(dark, 5.92, 5.48, -.09, 5.62, .08, .49);
  sign(-8.57,4.68,.112,2.42,.39,'','CERTINA','transparent','#fffdf4');
  sign(-4.73,4.68,.112,2.09,.5,'','G U C C I','transparent','#fffdf4');
  sign(-1.6,4.68,.112,1.76,.46,'','RADO','transparent','#fffdf4');
  sign(1.16,4.68,.112,1.94,.39,'','TISSOT','transparent','#fffdf4');
  sign(6.15,4.68,.16,5.04,.59,'','SWAROVSKI    سواروسکی','transparent','#ffffff');
  b.ball('glow:#fff9eb', 3.54, 4.61, .167, .135, .083, .037, 8);
  b.rod('glow:#fff9eb', [3.45,4.64,.17], [3.52,4.82,.17], .045, .023, 7);
  b.rod('glow:#fff9eb', [3.52,4.82,.17], [3.59,4.78,.17], .029, .012, 7);
  b.ball('glow:#71c434', -7.18, 4.65, .132, .18, .2, .054, 10);
  for (const s of [-1,1]) for (const t of [-1,1])
    b.ball('glow:#71c434', -7.18+s*.135, 4.65+t*.147, .122, .06, .055, .042, 6);
  box(dark, -.286, 4.52, .108, .32, .32, .045);
  box('#c82432', .044, 4.52, .108, .32, .32, .045);
  for (const x of [-.286,.044]) {
    box('#ffffff', x, 4.574, .14, .056, .212, .022);
    box('#ffffff', x, x<0 ? 4.73 : 4.652, .142, .212, .056, .023);
  }

  // Lit portrait cases behind the low glazed watch counters.
  function watch(x, y, z, r, rim) {
    box('fabric:#47322b', x, y-2*r, z, r*.98, 4*r, r*.42);
    b.rod(rim, [x,y,z], [x,y,z+r*.56], r, r, 16);
    b.rod('#1b2432', [x,y,z+r*.56], [x,y,z+r*.62], .82*r, .82*r, 16);
    for (const i of [-1,1]) b.rod(lamp, [x,y,z+r*.66], [x+i*r*.5,y+r*(i>0 ? .49 : .25),z+r*.66], .046*r, .032*r, 5);
  }
  for (const x of [-8.58,-4.75,-1.94,1.48]) {
    box('wood:#402f27', x, .03, -4.93, 1.58, 3.55, .58);
    box('glow:#ffedc9', x, .68, -4.614, 1.23, 1.98, .052);
    watch(x, 1.68, -4.47, .39, bronze);
  }
  for (const [x,w,n] of [[-8.33,2.39,5],[-4.73,1.69,4],[-1.85,1.52,3],[1.55,.99,2],[4.05,1.65,3],[7.75,1.58,3]]) {
    const jewels = x>3;
    box(dark, x, .026, -1.51, w-.12, .13, .59);
    box(jewels ? warm : oak, x, .15, -1.51, w, .68, .69);
    box(bronze, x, .83, -1.51, w+.06, .055, .74);
    box(lamp, x, .886, -1.51, w-.05, .016, .62);
    box(pane, x, .904, -1.51, w, .72, .68);
    for (let i=0; i<n; i++) {
      const a = x+w*((i+.5)/n-.5), y = .96+.057*(i%2);
      box('fabric:#e7d8c0', a, .902, -1.51, w/n*.76, y-.902, .35);
      if (!jewels) watch(a, y+.158, -1.5, .079, i%2 ? bronze : silver);
      else {
        b.lathe('fabric:#fff1cf', a, -1.52, y, [[.09,0],[.14,.16],[.19,.25],[.082,.33],[.075,.4],[0,.4]], 12, .66);
        for (const s of [-1,1]) {
          const link = [a+s*.066,y+.25,-1.393];
          b.rod(bronze, [a+s*.09,y+.32,-1.49], link, .007, .007, 6);
          b.rod(bronze, link, [a,y+.15,-1.419], .007, .007, 6);
        }
        b.ball('metal:#359697', a, y+.14, -1.419, .022,.03,.019,7);
      }
    }
    box(dark, x, 3.535, -1.48, w, .084, .088);
    for (const dx of [-.32,0,.32]) {
      b.disc(dark, x+dx*w, -1.48, 3.39, .088, .088, .15, 10);
      b.disc(lamp, x+dx*w, -1.48, 3.38, .076, .076, .022, 10);
    }
  }
  for (let i=0; i<6; i++) {
    const x = 3.68+i*1.02;
    box('stone:#ede2cc', x, .03, -5.09, .987, 3.56, .28);
    for (const y of [.85,1.42,1.99]) {
      box(bronze, x, y, -4.7, .94, .037, .51);
      box(lamp, x, y-.026, -4.5, .85, .022, .04);
      for (const d of [-.22,.13]) {
        box('fabric:#baa897', x+d, y+.037, -4.69, .25, .085, .2);
        box('fabric:#ede4cf', x+d, y+.122, -4.69, .18, d>0 ? .23 : .12, .077);
      }
    }
  }

  // Upper dining-room glazing and the open timber shade at the Certina end.
  box(warm, 1.51, 5.51, -5.36, 16.86, 4.75, .28);
  for (const x of [-6.74,9.77]) box(white, x, 5.51, -2.94, .34, 4.75, 4.83);
  box(white, 1.51, 8.68, -2.92, 16.86, 1.58, 5.16);
  row([-6.59,-4.85,-3.17,-.44,2.64,4.44,6.32,8.36,9.69], 5.51, 3.17, -.63);
  for (const x of [2.64,5.94]) box(dark, x, 5.52, -.41, .83, 3.16, .43);
  fascia(1.9, 8.68, 8.96);
  sign(1.76,9.45,.12,3.96,1.08,'چلوکباب رفتاری','','transparent','#fffdf6');
  for (const x of [-4.78,-1.79,.65,3.88,7.38]) {
    box(lamp, x, 8.642, -2.26, 1.85, .044, .085);
    box(oak, x, 6.21, -2.21, 1.22, .074, .82);
    box(dark, x, 5.51, -2.21, .15, .7, .15);
    for (const s of [-1,1]) {
      box('fabric:#b2987d', x, 5.95, -2.21+s*.65, .51, .12, .48);
      box('fabric:#b2987d', x, 6.07, -2.21+s*.86, .51, .46, .09);
      for (const d of [-.19,.19]) box(oak, x+d, 5.51, -2.21+s*.65, .045, .44, .36);
    }
  }
  row([-10.07,-8.55,-6.89], 5.51, 1.02, -.48);
  box(white, -8.56, 5.51, -5.36, 3.28, 3.21, .28);
  for (const x of [-10.06,-6.99]) box(dark, x, 5.51, -2.39, .14, 3.12, .14);
  for (const z of [-2.39,-5.1]) box(dark, -8.51, 8.56, z, 3.24, .16, .16);
  for (let i=0; i<14; i++) box(oak, -10.02+i*.232, 8.72, -2.95, .103, .14, 4.17);
  row([-2.51,-.31,1.89,4.09,6.29], 10.26, .95, -.48);
}
