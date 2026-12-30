export const section = {
  title: 'Polka-dot dessert counter below Wonderland',
  fa: 'پیشخوان خال‌دار دسر زیر سرزمین عجایب',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/f7dc6fc98bcf40919917ecbc95ec7224-image_picker38642c40-642a-43c8-af34-3bc464269eb3.jpg', // Balad poi_photo-1884097: full counter
    'https://cdn.balad.ir/crowd-images/all/original/61b3b4b51fd8413a87c97df8dffd88a0-image_pickera806cbbf-00b1-4ea6-b36d-3cac1576b92d.jpg', // Balad poi_photo-1884013: right end
  ],
  observed: 'One gallery below Wonderland, a raspberry counter with staggered white dots and a dark round badge faces the glass rail. Small tables, rows of cups, a black unit with bright vertical strips and a two-colour dessert screen stand in front of the crossed escalators.',
  estimated: 'View moved inside the rail. Width scaled from chair heights; aisle depths, equipment fittings and the dessert illustrations are approximate. The lettering on the badge and screen is too small to transcribe.',
  camera: [-0.73, 1.65, 5.22], target: [0, 1.32, 0],
};

export function draw(b) {
  const chrome = 'metal:#c4c6bf', steel = 'metal:#7b8182', black = 'metal:#2c2c32';
  const cream = '#fff6e6', light = 'glow:#fff3ce', pink = '#bd3059', plum = '#292339';
  const box = (...args) => b.box(...args), tau = Math.PI * 2;
  // Filled roundels in the elevation, including the printed pattern on the laminate.
  function oval(key, x, y, z, w, h = w, n = 10) {
    const p = i => [x + w * Math.cos(tau * i / n), y + h * Math.sin(tau * i / n), z];
    for (let i = 1; i < n - 1; i += 2) b.quad(key, p(0), p(i), p(i + 1), p(i + 2));
  }

  // Gallery edge, limestone paving, soffit and the band of shops beyond the crossing.
  box('concrete:#b5aba1', 0, -.38, 0, 14.4, .377, 11.2);
  for (let i = -9; i < 9; i++) for (let j = -7; j < 7; j++)
    b.floor((i + j) % 3 ? 'stone:#e4d7c6' : 'stone:#ded1c2', .8*i + .4, .8*j + .4, .797, .797, 0);
  for (let i = -4; i <= 4; i++) {
    box('glass:#c3e3da', i*1.6, .05, 5.46, 1.58, .92, .016);
    box(chrome, i*1.6 - .79, 0, 5.46, .027, 1.08, .045);
    box('wood:#815d44', i*1.6, 0, -5.54, 1.6, 3.18, .1);
    box(i % 2 ? '#96745d' : '#be9f7d', i*1.6, .26, -5.47, 1.54, 2.56, .06);
    for (const y of [1.4, 1.91, 2.42]) box(light, i*1.6, y, -5.37, 1.45, .024, .17);
    box('glass:#c0bcab', i*1.6, .18, -5.2, 1.58, 2.66, .016);
  }
  for (const y of [.05, .96, 1.02, 1.09]) b.rod(chrome, [-7.2,y,5.46], [7.2,y,5.46], .023);
  box('plaster:#e7d8c3', 0, 3.16, 0, 14.4, .37, 11.2);
  box('plaster:#f5e7cc', 0, 3.03, -.78, 14.4, .14, 1.2);
  for (const side of [-1, 1]) {
    const x = side*4.68;
    box('stone:#b78042', x, 0, -2.54, .58, 3.16, .58);
    for (let j = 0; j < 5; j++) box('stone:#dfac65', x, .03 + j*.625, -2.54, .6, .62, .6);
    box(chrome, x, 0, -2.54, .62, .105, .62);
  }
  for (const z of [-3.35, -.78, 1.46, 3.85]) for (let i = -4; i <= 4; i++) {
    const x = i*1.52 + .16, y = z === -.78 ? 3.03 : 3.16;
    b.disc(steel, x, z, y-.018, .101, .101, .02, 12);
    b.disc(light, x, z, y-.024, .075, .075, .009, 12);
  }
  for (const x of [-.09, .54]) {
    b.disc(chrome, x, -.29, 2.91, .073, .073, .12, 12);
    b.ball(light, x, 2.9, -.29, .064, .044, .064, 8);
  }
  for (const s of [-1, 1]) {
    const z = -3.72 + s*.55;
    const ramp = (m, y, h) => b.quad(m, [-3*s,y,z], [2*s,y+3.16,z], [2*s,y+h+3.16,z], [-3*s,y+h,z]);
    ramp('metal:#918f84', -.52, .55);
    ramp('glass:#799d97', .03, .86);
    b.rod(black, [-3*s,.9,z], [2*s,4.06,z], .043);
    b.rod(chrome, [-3*s,.03,z], [2*s,3.19,z], .056);
  }

  // Recessed plinth, pastry-coloured wrap, stainless worktop and rear work bench.
  b.floor('stone:#b9aa9f', .04, .02, 7.95, 1.06, .005);
  box(black, 0, 0, 0, 7.66, .1, .61);
  box(pink, 0, .08, 0, 7.8, .91, .76);
  box('#942442', 0, .968, 0, 7.814, .028, .772);
  box(chrome, 0, .995, 0, 7.91, .047, .86);
  box('stone:#f1eee8', 0, 1.042, 0, 7.93, .026, .87);
  box('metal:#a7a5a0', 0, .03, -1.61, 7.12, .87, .7);
  box(chrome, 0, .9, -1.61, 7.22, .057, .75);
  for (let r = 0; r < 6; r++) for (let i = 0; i < 26; i++)
    oval('#fff1e0', (i - 12.75 + .5*(r%2))*.3, .15 + .15*r, .382, .033);
  b.rod(black, [0,.54,.38], [0,.54,.412], .416, .416, 40);
  oval(chrome, 0, .54, .413, .417, .417, 40);
  oval(plum, 0, .54, .416, .402, .402, 40);
  for (let i = 0; i < 52; i++) {
    const p = (t,r) => [r*Math.cos(t*tau/52), .54 + r*Math.sin(t*tau/52), .418];
    b.quad('#bc9cb2', p(i,.389), p(i+.41,.389), p(i+.9,.343), p(i+.49,.343));
  }
  // Abstract the indistinct centre of the badge as a swirl and bands of ink.
  for (let i = 0; i < 4; i++) oval('#eb9eb4', .009*i, .644+i*.036, .419+i*.001, .103-.021*i, .031);
  for (const [y,w,h] of [[.524,.182,.026],[.414,.119,.007],[.365,.086,.005]]) oval(cream, 0, y, .423, w, h, 18);

  // Split orange/lilac screen and the smaller counter card repeat the cup silhouette.
  function dessert(x, y, z, k) {
    const p = (a,v) => [x+a*k,y+v*k,z];
    oval('#995678', x, y-.012*k, z-.004, .29*k, .026*k);
    b.quad('#4b2847', p(-.102,0), p(.102,0), p(.145,.294), p(-.145,.294));
    oval('#e3b2fb', x, y+.14*k, z+.003, .064*k, .065*k);
    for (let i = 0; i < 5; i++)
      oval(i%2 ? '#ffddb9' : '#933b60', x+(i%2-.5)*.045*k, y+(.31+i*.053)*k, z+.006+i*.002, (.168-.029*i)*k, .061*k);
    oval('#fd5760', x+.134*k, y+.038*k, z+.016, .092*k, .061*k);
  }
  for (const x of [1.18,2.25]) box(black, x, 2.9, -.87, .031, .14, .04);
  box(black, 1.71, 2.012, -.87, 1.65, .96, .081);
  box('glow:#ffaf46', 1.235, 2.037, -.825, .65, .91, .018);
  box('glow:#dbb1ec', 2.035, 2.037, -.825, .95, .91, .018);
  dessert(2.07, 2.16, -.806, 1.06);
  box(steel, .5, .957, -1.35, .78, 1.02, .13);
  box(cream, .5, 1, -1.28, .74, .88, .024);
  dessert(.5, 1.22, -1.26, .78);

  // Cup caddies, machine with indicator panel, and the taller illuminated unit.
  box(steel, -1.96, 1.068, -.06, 1.22, .086, .31);
  for (let i = 0; i < 9; i++) {
    const x = -2.48 + i*.13, h = .145 + (i*5%7)*.014;
    b.lathe(cream, x, -.045, 1.154, [[.037,0],[.052,h],[.044,h],[.04,h-.045]], 10);
    b.disc('#b59387', x, -.045, 1.154+h-.05, .042, .042, .006, 10);
    for (let j = 0; j < 4; j++) b.disc(j ? cream : pink, x, -.045, 1.154+h-.049+j*.012, .054, .054, .006, 10);
  }
  box(steel, -.69, .957, -1.6, .83, .67, .57);
  box(black, -.69, 1.36, -1.295, .8, .187, .07);
  for (let i = 0; i < 6; i++) oval(i > 3 ? 'glow:#62eca2' : chrome, -1+i*.127, 1.45, -1.252, .028);
  box(chrome, -.69, 1.619, -1.6, .88, .033, .63);
  box(steel, 2.85, 1.068, -.075, .94, .94, .59);
  box(black, 2.85, 1.095, .225, .81, .91, .086);
  box(black, 2.85, 1.99, -.06, .97, .056, .66);
  box(chrome, 2.85, 1.17, .277, .51, .49, .03);
  for (const x of [2.52,3.18]) box('glow:#edfbff', x, 1.205, .271, .065, .697, .02);
  for (const x of [2.74,2.96]) {
    b.disc(black, x, .357, 1.47, .038, .038, .16, 10);
    box(steel, x, 1.59, .332, .128, .108, .131);
    b.rod(black, [x,1.64,.384], [x,1.81,.44], .018, .031);
    oval('glow:#92e7f2', x, 1.91, .272, .042, .017);
  }
  box(chrome, 2.85, 1.09, .361, .57, .042, .205);
  for (let i = 0; i < 11; i++) box(black, 2.6+i*.05, 1.132, .368, .022, .003, .161);
  for (let i = 0; i < 9; i++) box(black, 2.85, 1.26+i*.028, -.374, .68, .01, .01);

  // Small seating groups between the bar and balustrade. Flared moulded shells.
  for (const x of [-1.76, 1.64, 4.48]) {
    const z = 2.38;
    b.disc('stone:#cabcb1', x+.04, z, .003, 1.02, .59, .003, 24);
    b.disc(black, x, z, .008, .22, .22, .033, 20);
    b.disc(steel, x, z, .04, .041, .041, .672, 12);
    b.disc(chrome, x, z, .71, .35, .35, .032, 28);
    b.disc('stone:#faf2e6', x, z, .741, .355, .355, .013, 28);
    for (const s of [-1,0,1]) {
      const u = x+s*.61, v = z-(s ? 0 : .58), c = s ? '#fff4eb' : '#82828b';
      const p = (a,y,d) => [u+(s ? s*d : a), y, v+(s ? a : -d)];
      for (const i of [-1,1]) for (const j of [-1,1])
        b.rod(steel, p(i*.17,.008,j*.172), p(i*.107,.425,j*.102), .012, .019);
      b.disc(c, u, v, .401, .213, .213, .037, 16);
      const rim = (i,h) => {
        const t = (i-6)*.236, r = .21+h*.051;
        return p(r*Math.sin(t), .414+h*(.081+(s ? .217 : .333)*Math.cos(t)**.6), r*Math.cos(t));
      };
      for (let i = 0; i < 12; i++) {
        b.quad(c, rim(i,0), rim(i+1,0), rim(i+1,1), rim(i,1));
        b.rod(c, rim(i,1), rim(i+1,1), .009, .009, 5);
      }
    }
  }
}
