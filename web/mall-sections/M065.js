// Kojaro, https://www.kojaro.com/attraction/25484-bamland-chitgar/
// 216e6be1: Google Maps (uncredited); 4aa0c6a3: Vahid Sheikhi / Tehran Picture.
export const section = {
  title: 'Bamland upper terrace · iron rails and lattice lanterns',
  fa: 'نرده‌ها و فانوس‌های مشبک تراس بالایی بام‌لند',
  photos: [
    'https://api2.kojaro.com/media/2020-9-216e6be1-0f66-4707-88cd-33e6a1c6ad68-67c46106c1067c5ba766cbe7?w=1080&q=75',
    'https://api2.kojaro.com/media/2020-9-4aa0c6a3-8f97-4e0b-a478-7ce25e0f5404-67c46106c1067c5ba766cbfb?w=1080&q=75',
    // Balad, Bamland, poi_photo-2869643: post sections and the return around the opening.
    'https://cdn.balad.ir/crowd-images/all/original/7ca8777654924883b6489393e1198649-image_picker2ba29fde-845d-4727-98fd-4da493bdd6f1.jpg'
  ],
  observed: 'A deep black handrail and two much finer horizontal bars above dark coping and horizontal timber. Three single-arm lights have stepped feet, curled brackets, diamond grilles and overhanging pitched lids. White window surrounds and a finned tower rise across the court.',
  estimated: 'Rail and lamp heights scaled from pedestrians. Fixings, scroll profiles, the partly hidden corner and level change are reconstructed. The court, distant shop signs and mountain relief are compressed.',
  camera: [1.85, 1.67, 4.6], target: [-0.32, 1.79, -0.15]
};

export function draw(b, sign) {
  const iron = 'metal:#212329', edge = 'metal:#43454a', black = 'metal:#15191f', bolt = 'metal:#77746c';
  const light = 'glow:#ffecb3', warm = 'glow:#fbb961', chalk = 'plaster:#eee8da', teak = 'wood:#965628';
  const box = (...args) => b.box(...args);
  const pair = [-1, 1];

  // Follow the coping around the re-entrant corner. Each bay is one metre.
  function run(x, z, count, turn, last = false) {
    function piece(k, t, y, out, length, h, depth) {
      if (turn) box(k, x + out, y, z - t, depth, h, length);
      else box(k, x + t, y, z + out, length, h, depth);
    }
    const mid = count / 2;
    piece('wood:#462d20', mid, -1.02, 0, count, .97, .2);
    for (let j = 0; j < 6; j++) {
      for (let i = 0; i < count; i += 2) {
        const n = Math.min(2, count - i);
        piece([teak,'wood:#a46536','wood:#8e5027'][(j + i) % 3], i + n / 2, -.995 + j * .155, .11, n - .006, .148, .034);
        for (const s of pair) piece(edge, i + n / 2 + s * (n / 2 - .056), -.927 + j * .155, .128, .011, .011, .004);
      }
    }
    piece(black, mid, -.102, -.04, count, .084, .39);
    piece(edge, mid, -.018, -.04, count, .02, .4);
    piece(iron, mid, 1.028, 0, count + .052, .057, .078);
    piece(edge, mid, 1.085, 0, count + .05, .005, .07);
    for (const y of [.356, .699]) {
      piece(iron, mid, y, 0, count, .024, .027);
      piece(edge, mid, y + .024, 0, count, .003, .026);
    }
    for (let i = 0; i < count + Number(last); i++) {
      const u = turn ? x : x + i, v = turn ? z - i : z;
      box(black, u, .002, v, .134, .015, .16);
      box(iron, u, .017, v, .052, 1.012, .062);
      box(edge, u, .017, v, .07, .018, .08);
      box(black, u, 1.008, v, .08, .02, .074);
      for (const a of pair) for (const c of pair)
        b.disc(bolt, u + a * .049, v + c * .059, .017, .011, .011, .009, 6);
      for (const y of [.352, .695]) piece(black, i, y, 0, .08, .034, .037);
    }
  }
  run(-10.5, 0, 12, false);
  run(1.5, 0, 1, true);
  run(1.5, -1, 4, false, true);
  box('concrete:#79736d', -4.5, -1.05, -2.05, 12, 1.04, 3.94);
  box('concrete:#79736d', 3.5, -1.05, -2.55, 4, 1.04, 2.94);
  const pavers = ['stone:#c1b6a8','stone:#c9bfb2','stone:#c4bcb2','stone:#b9b3aa'];
  for (let j = 0; j < 8; j++) for (let i = -4; i < (j < 2 ? 8 : 12); i++)
    b.floor(pavers[(40 + i * 3 + j * j + i * j) % 4], i - 6, -.25 - j / 2, .993, .494, 0);

  function lantern(x, z, dir) {
    const cx = x + dir * .415;
    const point = (a, y) => [x + a * dir, y, z];
    b.floor('#796f63', x + .036, z - .024, .44, .42, .004);
    box(black, x, .005, z, .38, .055, .38);
    for (const a of pair) for (const c of pair) b.disc(bolt, x + a*.15, z + c*.15, .06, .016, .016, .014, 6);
    b.lathe(iron, x, z, .06, [[.176,0],[.17,.03],[.149,.045],[.149,.17],[.17,.19],[.17,.21],
      [.128,.25],[.102,.69],[.128,.72],[.126,.755],[.09,.77],[.105,.87],[.061,.94],
      [.049,3.54],[.076,3.59],[.065,3.61],[.076,3.79],[.085,3.82],[.04,3.86],[.028,3.88],[.004,4]], 12);
    for (const y of [.118,.312,.841,3.67]) {
      const r = y < .3 ? .154 : y < .8 ? .134 : y < 1 ? .103 : .074;
      b.disc(edge, x, z, y, r, r, .014, 12);
    }
    b.rod(iron, point(.04,3.79), point(.49,3.79), .024, .017, 8);
    // Forged curls above the arm and below the gusset.
    for (const s of pair) {
      let prev = point(.042,3.8 + .044*s);
      for (let i = 0; i <= 18; i++) {
        const a = i * .435, r = .106 - .0049*i;
        const next = point(.153 + r*Math.sin(a), 3.79 + s*(.056 + r*Math.cos(a)));
        b.rod(iron, prev, next, .012, .011, 5);
        prev = next;
      }
      b.rod(iron, point(.045,3.79 + s*.093), point(.302,3.79), .012, .01, 6);
    }
    b.lathe(iron, cx, z, 3.58, [[.058,0],[.038,.057],[.048,.079],[.018,.092],[.018,.22],[.033,.25],[.004,.34]], 8);
    box(light, cx, 3.106, z, .312, .422, .312);
    box(iron, cx, 3.089, z, .353, .022, .353);
    box(warm, cx, 3.086, z, .3, .005, .3);
    box(iron, cx, 3.518, z, .422, .022, .422);
    for (const s of pair) for (const swap of [true,false]) {
      const p = (t,y,d) => swap ? [cx + t,y,z + s*d] : [cx + s*d,y,z + t];
      b.quad(edge, p(-.211,3.54,.211), p(.211,3.54,.211), p(.035,3.614,.035), p(-.035,3.614,.035));
      box(iron, ...p(s * (swap ? -.16 : .16),3.108,.16), .021, .416, .021);
      // Clip two families of flat diagonal bars to the four luminous panes.
      for (const slope of pair) for (let j = -2; j <= 2; j++) {
        const lo = Math.max(-.155, -.205 - j*.145), hi = Math.min(.155, .205 - j*.145);
        const end = t => p(t*slope, 3.315 + t + j*.145, .161);
        b.rod(iron, end(lo), end(hi), .006, .006, 4);
      }
    }
  }
  for (const x of [-3.55,-1.45,.65]) lantern(x, -.35, 1);
  lantern(2.98, -3.32, -1);

  // Across the court: the thin square frames, lit upper windows and blade tower.
  for (let j = 0; j < 6; j++) for (let i = -9; i < 3; i++)
    b.floor('tile:#b6b1a9', 3 + i * 6, -1 - j * 6, 6, 6, -1.05);
  for (let x = -24; x <= 8; x += 4) {
    for (const s of pair) box(iron, x + s*.21, -1.05, -8, .065, 3.4, .078);
    box(iron, x, 1.91, -8, .42, .056, .078);
    box(black, x, 2.35, -8, 4, .076, .105);
  }
  for (const x of [-21, -13.6, -5.7]) {
    b.rod(iron, [x,-1.05,-13], [x,3.46,-13], .097, .045);
    for (const s of pair) {
      const a = x + s * .245;
      b.rod(iron, [x,3.25,-13], [a,3.18,-13], .03);
      b.lathe(light, a,-13,2.77, [[.115,0],[.17,.37]], 6);
      b.lathe(iron, a,-13,2.71, [[.03,0],[.13,.06],[.116,.078],[.018,.081]], 6);
      b.lathe(iron, a,-13,3.14, [[.194,0],[.195,.03],[.025,.12],[.006,.22]], 6);
    }
  }
  box(chalk, -14.2, -1.05, -20.6, 23.6, 8.6, 5.4);
  for (const x of [-22.4,-15.2,-8]) {
    box('stone:#393334', x, -.98, -17.83, 6.14, 7.79, .19);
    for (let i = 0; i < 6; i++) {
      const a = x + i - 2.5;
      box('glass:#688592', a, -.9, -17.54, .972, 3.67, .06);
      box(i % 3 ? 'wood:#825137' : 'wood:#a56c41', a, 3.36, -17.7, .987, 3.3, .05);
      for (const y of [5.24,5.88]) b.ball(i % 2 ? light : warm, a, y, -17.54, .135, .16, .135, 6);
      box('glass:#e2a56d', a, 3.46, -16.98, .99, 2.99, .05);
      box(iron, a + .49, -.94, -16.94, .062, 7.53, .07);
      box(iron, a + .49, 3.65, -16.48, .045, .84, .045);
    }
    box(iron, x, 4.455, -16.48, 6.05, .045, .06);
    box(black, x, 6.54, -16.98, 6.32, .19, 1.94);
    for (let j = 0; j < 6; j++) box(teak, x, 2.75 + j*.15, -16.98, 6.05, .143, 1.26);
    box(chalk, x + 3.6, -1.03, -17.1, 1.2, 9.02, 1.91);
  }
  box(chalk, -6.4, 7.52, -20, 3.73, 4.9, 3.55);
  for (let i = 0; i < 5; i++) box(chalk, -8 + i*.8, 7.54, -18.03, .22, 4.77, .57);
  for (let j = 0; j < 4; j++) box('wood:#503c30', -6.4, 9.26 + j*.71, -18.21, 4, .129, .16);
  box(chalk, -6.4, 12.24, -20, 4.11, .38, 4.63);
  box(iron, -6.4, 12.62, -20, 4.21, .075, 4.7);
  box(chalk, -.24, -1.05, -20, 5.96, 10.1, 5);
  box(black, 0, .87, -17.46, 4.09, 6.43, .14);
  box('plaster:#dedbd1', 0, 1.73, -17.37, 3.84, 5.43, .07);
  const ring = (r, t) => [r * Math.sin(t * Math.PI/16), 5.55 + r * Math.cos(t * Math.PI/16), -17.29];
  for (let i = 0; i < 32; i++) {
    b.quad(black, ring(1,i), ring(1,i+1), ring(0,i+1), ring(0,i));
    b.quad(edge, ring(1.21,i), ring(1.21,i+1), ring(1.17,i+1), ring(1.17,i));
  }
  sign(0,5.55,-17.27,1.9,1.34,'شمرون','','transparent','#fff6da');
  sign(0,3.88,-17.3,3.55,.65,'کافه رستوران شمرون','','transparent','#292623');
  const ridge = [13,17,17.5,16,15,16,17,18,18.3,19.5,18.4,17.9,18.8,17.4,17.9,16.3,15];
  for (let i = 1; i < ridge.length; i++) {
    const foot = j => [j * 8 - 94, -1.2, -31], peak = j => [j * 8 - 94, ridge[j], -38];
    const spur = j => [j * 8 - 91, ridge[j] * .64, -33 + Math.sin(j)*2];
    b.quad('stone:#758896', foot(i-1),foot(i),spur(i),spur(i-1));
    b.quad('stone:#8394a3', spur(i-1),spur(i),peak(i),peak(i-1));
  }
}
