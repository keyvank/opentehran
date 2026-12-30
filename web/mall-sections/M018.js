export const section = {
  title: 'Palladium food court · lime chairs and planter bar',
  fa: 'فودکورت پالادیوم؛ صندلی‌های سبز و پیشخوان کنار گلدان',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-05b408053483421a9b2f34825e8598d2.jpg', // Balad poi_photo-3821503
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-0fbc09195f724f15ad0989738cb29edd.jpg', // poi_photo-3864364
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-ddfa2aa091494d5aa0053629df41b989.jpg', // poi_photo-3821513
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-a38f3c12a59d4ff58e6ad90d2e222b52.jpg', // poi_photo-3821516
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-34da59ad9a304d6eae51da37fc008414.jpg', // poi_photo-3821501
  ],
  observed: 'In 3821503, three white pedestal tables meet edge to edge between lime shell chairs. A white waterfall counter with brown cube stools wraps a wood-edged planter. Yellow chairs, twin video walls and fruit graphics on the tall glazing beyond.',
  estimated: 'The lime-chair arrangement and gold wall stripes follow 3821503; other views show darker furniture. Table pitch, shortened hall, foliage and window graphics are approximate. The tray from the meal close-ups is staged here.',
  camera: [-3.02, 1.62, 3.05], target: [.03, 1.3, -.55],
};

export function draw(b, sign) {
  const chrome = 'metal:#d1d1ca', steel = 'metal:#685f57', walnut = 'wood:#894c2c', ivory = '#fffdf1';
  const lime = '#a6c330', sun = '#edbb26', light = 'glow:#fff3cb', wall = 'plaster:#f5f0e5';
  const { cos, sin, PI } = Math;
  b.box('stone:#978675', 0, -.14, -3.2, 19.2, .133, 17.6);
  for (let i = -12; i < 12; i++) for (let j = -15; j < 7; j++) {
    const dim = j < -10 || (j < 1 && j > -9 && (i === -1 || (i > 2 && i < 8)));
    const tile = dim ? ['#a39580', '#b6a48c'] : ['#d7c6ad', '#e3d3bd', '#e6d9c4'];
    b.floor('stone:' + tile[Math.abs(i * 7 + j * 13) % tile.length], i * .8 + .4, j * .8 + .4, .796, .796, 0);
  }

  // Sweep a rolled plastic seat up into the bowed back. Local +z is behind the sitter.
  function chair(x, z, a, color, close = false) {
    const p = (u, y, v) => [x + u * cos(a) + v * sin(a), y, z + v * cos(a) - u * sin(a)];
    for (const i of [-1, 1]) for (const j of [-1, 1]) {
      const foot = p(i * .219, close ? .013 : 0, j * .213);
      b.rod(chrome, foot, p(i * .18, close ? .443 : .463, j * .158), .011, .015, close ? 7 : 4);
      if (close) {
        b.rod('#443a31', p(i * .219, 0, j * .213), foot, .013, .012, 5);
        b.floor('#85725b', foot[0], foot[2], .038, .036, .002);
      }
    }
    const rib = [[-.215,.429,.2],[-.194,.455,.219],[.067,.442,.222],[.186,.459,.221],
      [.222,.523,.217],[.21,.66,.212],[.25,.827,.226],[.256,.851,.21]];
    const n = close ? 8 : 3, last = rib.length - 1;
    function shell(i, j, outside) {
      const [v, h, w] = rib[i], u = 2 * j / n - 1, back = i >= 4;
      return p(w * u, h + (back ? 0 : .012 * u * u - outside * .023),
        v + (back ? outside * .018 - .048 * u * u : .014 * u * u));
    }
    for (let i = 0; i < rib.length; i++) for (let j = 0; j <= n; j++) {
      const q = (di, dj, k) => shell(i + di, j + dj, k);
      if (j < n && i < last) for (let k = 0; k < (close ? 2 : 1); k++)
        b.quad(color, q(0,0,k), q(1,0,k), q(1,1,k), q(0,1,k));
      if (j < n && (i === 0 || i === last)) b.quad(color, q(0,0,0), q(0,1,0), q(0,1,1), q(0,0,1));
      if (i < last && (j === 0 || j === n)) b.quad(color, q(0,0,0), q(1,0,0), q(1,0,1), q(0,0,1));
    }
    if (close) for (const i of [-1, 1]) b.rod(steel, p(-.183,.423,i*.158), p(.183,.423,i*.158), .012, .012, 6);
  }
  for (let row = 0; row < 3; row++) for (const i of [-1, 0, 1, 3, 4, 5, 6, 7]) {
    const x = .8 * i, z = -2.55 * row, close = !row && i < 2;
    b.disc('#88765f', x, z, .001, .34, .33, .002, 12);
    b.lathe(chrome, x, z, .003, [[.283,0],[.283,.017],[.252,.039],[.067,.05],[.046,.072],[.046,.705]], close ? 20 : 9);
    b.box('#c3b9a8', x, .705, z, .783, .013, .775);
    b.box(ivory, x, .718, z, .797, .035, .79);
    for (const d of [-1, 1]) {
      const t = sin(i * 14 + row * 4 + d);
      chair(x + .032 * t, z + d * (.538 + .058 * t), (d > 0 ? 0 : PI) + t * .106,
        !row ? lime : (i + row + d) % 4 ? sun : ivory, close);
    }
  }

  // The short ends of the islands show both the timber return and the waterfall slab.
  function foliage(x, z, y, length, across, scale = 1) {
    for (let i = 0; i < length * 42 / scale; i++) {
      const a = i * 2.4, h = (.14 + .09 * cos(i * 7.2)) * scale, r = (.15 + .06 * sin(i * 3)) * scale;
      const u = (i * scale / 42 - length / 2), X = x + (across ? u : 0), Z = z + (across ? 0 : u);
      const leaf = (t, w, k) => [X + t * r * cos(a) - w * scale * sin(a), y + h * k, Z + t * r * sin(a) + w * scale * cos(a)];
      const green = ['#325538','#68813b','#28472f','#4b7635'][i % 4];
      b.quad(green, leaf(0,0,0), leaf(.45,-.055,1), leaf(1,0,.84), leaf(.42,0,.81));
      b.quad(green, leaf(0,0,0), leaf(.42,0,.81), leaf(1,0,.84), leaf(.45,.055,1));
    }
  }
  for (const z of [-2.45, -5.52]) {
    b.floor('#93816b', -1.85, z, .94, 2.69, .002);
    b.box(walnut, -1.49, 0, z, .36, 1.045, 2.6);
    b.box(wall, -1.49, .065, z, .38, .983, 2.46);
    b.box(walnut, -1.49, 1.045, z, .414, .066, 2.61);
    b.floor('#433022', -1.49, z, .32, 2.51, 1.112);
    foliage(-1.49, z, 1.11, 2.43, false);
    b.box(ivory, -1.96, .7, z, .58, .053, 2.46);
    for (const d of [-1, 1]) {
      b.box(ivory, -1.96, 0, z + d * 1.2, .58, .7, .06);
      const f = z + d * .56;
      if (z < -3) chair(-2.39, f, -PI / 2, d > 0 ? lime : '#dd521f');
      else {
        b.box('wood:#3f2a22', -2.133, .006, f, .35, .162, .408);
        b.box('fabric:#975831', -2.133, .168, f, .415, .25, .48);
        b.box('fabric:#b67949', -2.133, .418, f, .415, .044, .48);
      }
    }
  }
  b.box(wall, 2.5, 0, -6.38, 7.4, 1.02, .44);
  b.box(walnut, 2.5, 1.02, -6.38, 7.44, .06, .48);
  foliage(2.5, -6.38, 1.08, 7.26, true);

  // Cardboard boats, glazed wings, fries and the two small pull-tab cans.
  b.box('#a5a098', .02, .754, -.055, .445, .018, .32);
  for (const x of [-.064, .127]) {
    b.box('#fff7df', x, .772, -.106, .178, .045, .184);
    const can = x < 0 ? 'metal:#c0352b' : 'metal:#ed8222';
    b.lathe(can, x, .053, .772, [[.029,0],[.033,.01],[.033,.107],[.028,.116]], 12);
    b.disc(chrome, x, .053, .888, .029, .029, .003, 12);
    b.box(steel, x, .891, .053, .012, .002, .02);
    for (let j = 0; j < 9; j++)
      b.rod(j % 2 ? '#f5cb58' : '#f7d780', [x+.015,.817+j*.003,-.17+j*.014], [x+.078,.824+j*.002,-.155+j*.012+.025*cos(j)], .007, .007, 4);
    for (let j = 0; j < 5; j++) b.ball(j % 2 ? '#8e431d' : '#b16429', x-.044+.018*sin(j*4), .823, -.16+.029*j, .024,.023,.021,5);
  }
  sign(.127, .795, -.012, .137, .035, '', 'WINGERS', 'transparent', '#ac3528');

  // Counter and recessed gallery as seen over the seating.
  b.box('wood:#503729', 0, 0, -11.84, 19.2, 6.4, .24);
  b.box('wood:#503729', 0, 6.2, -10.86, 19.2, .23, 2);
  b.box('metal:#2c3030', -.25, 0, -11.52, 4.68, 2.94, .29);
  for (let i = 0; i < 16; i++) b.box(steel, -1.4, i*.18, -9.45-i*.12, 1.93, .18, .12);
  for (const x of [-2.4, -1.4, -.4]) {
    b.quad('glass:#a7c7c5', [x,0,-9.36], [x,2.1,-10.71], [x,3.04,-10.71], [x,.94,-9.36]);
    b.rod(chrome, [x,.94,-9.36], [x,3.04,-10.71], .047);
  }
  for (const x of [-2.45, -.35, 1.92]) b.box(chrome, x, 0, -11.13, .08, 2.92, .17);
  b.box(wall, 0, 3.04, -10.49, 19.2, 1.25, 3.02);
  for (let i = 0; i < 10; i++) b.box(walnut, 0, 2.95, -9.18-.27*i, 19.2, .09, .146);
  for (const x of [-8.35, -3.28, 2.8, 7.4]) {
    b.box('stone:#ebdfc9', x, 0, -9.7, .66, 3.04, .83);
    b.box(light, x + .62, 2.911, -9.73, .24, .038, .24);
  }
  b.box('metal:#80736b', 5.1, 0, -10, 4, .95, .65);
  for (const h of [.94,1.58]) {
    b.box(steel, 5.1, h, -10, 4.13, .075, .78);
    b.box(light, 5.1, h+.03, -9.6, 4.12, .028, .03);
  }
  b.box('glass:#c0e0df', 5.1, 1.015, -9.68, 4, .565, .025);
  for (let i = 0; i < 6; i++)
    b.rod(['#cb542c','#ecb44d','#899737'][i%3], [3.51+.63*i,2.19,-10.25], [3.51+.63*i,2.19,-10.19], .28,.005,16);
  sign(5.41, 2.69, -9.22, 2.93, .508, 'دونر مارکت', '', '#502a27', '#ff554c');
  b.rod(light, [4.06,2.48,-9.18], [4.06,2.88,-9.18], .04,.132, 9);
  for (const d of [-1, 1]) {
    for (const x of [1, 4.9, 6.35]) b.rod(steel, [d*x,3.3,-8.982], [d*x,3.3,-8.92], .115,.009,12);
    const screen = d*2.7;
    b.box(steel, screen, 2.77, -8.891, 2.63, 1.48, .18);
    for (let i = -1; i <= 1; i++) for (const h of [3.175, 3.87]) {
      const l = screen+.856*i-.418;
      b.quad('glow:#76d1a2', [l,h-.337,-8.78], [l+.836,h-.337,-8.78], [l+.836,h+.337,-8.78], [l,h+.337,-8.78]);
    }
    b.box(ivory, screen, 2.84, -8.765, .015, 1.36, .012);
    for (let i = 0; i < 16; i++) {
      const ring = (k,r) => [screen+r*cos(k*PI/8), 3.52+r*sin(k*PI/8), -8.755];
      b.quad(ivory, ring(i,.22),ring(i+1,.22),ring(i+1,.24),ring(i,.24));
    }
    b.box(walnut, d*6.86, 4.29, -9.35, .24, 2, .74);
    b.box(wall, d*8.29, 4.29, -9.35, 2.62, 2.14, .7);
    for (let j = 0; j < 12; j++) b.box(walnut, d*2.86, 4.3+.16*j, -9.76, 1.13, .153, .44);
    for (const x of [1.12, 4.32, 5.84]) {
      b.box(light, d*x, 6.172, -9.58, .24, .029, .12);
      b.box(chrome, d*x, 4.29, -10.44, .07, .71, .07);
      b.box(walnut, d*x, 5, -10.44, .81, .054, .72);
      for (const dx of [-.53, .53]) b.box('fabric:#344552', d*x+dx, 4.43, -10.44, .28, .76, .46);
    }
  }
  b.box('glass:#92b6b7', 0, 4.3, -9.22, 13.5, .99, .028);
  b.box(chrome, 0, 5.29, -9.22, 13.5, .045, .045);
  b.box(walnut, 0, 6.2, -9.42, 13.96, .23, .88);
  b.box(wall, 0, 6.43, -9.3, 19.2, 4.4, .6);
  for (let i = -13; i <= 13; i++) {
    const x = i*.668, y = 8.94, t = i % 2 ? .59 : -.59, w = i%3 ? .084 : .291;
    b.quad('#bc942f', [x,6.43,-8.99], [x+w,6.43,-8.99], [x+w+t,y,-8.99], [x+t,y,-8.99]);
    b.quad('#bc942f', [x+t,y,-8.99], [x+w+t,y,-8.99], [x+w,10.8,-8.99], [x,10.8,-8.99]);
  }

  // Daylight wall: melon slice and magenta petal decals behind the mullions.
  b.box('glow:#d6edf5', 9.65, 0, -3.2, .1, 7.94, 17.6);
  b.box('glass:#96d0dc', 9.575, 0, -3.2, .024, 7.94, 17.6);
  for (let i = -10; i <= 4; i++) b.box(chrome, 9.46, 0, i*1.2, .14, 7.94, .064);
  for (const h of [1.3, 2.56, 4.28, 6, 7.73]) b.box(chrome, 9.46, h, -3.2, .14, .061, 17.6);
  for (let i = 0; i < 24; i++) {
    const tip = (r, t) => [9.539, 4.53-r*cos(t*PI/24-.84), -5.84+r*sin(t*PI/24-.84)];
    for (const [a, r, color] of [[.01,1.7,'#eb2370'],[1.7,1.8,ivory],[1.8,1.93,'#36c1b2']])
      b.quad(color, tip(a,i), tip(r,i), tip(r,i+1), tip(a,i+1));
    const [, y, z] = tip(i%2 ? 1.31 : .91, i+.4);
    b.quad('#512038', [9.53,y-.07,z], [9.53,y,z-.033], [9.53,y+.04,z], [9.53,y,z+.033]);
  }
  for (let i = 0; i < 6; i++) for (let j = 0; j < 10; j++) {
    const p = (k, d) => {
      const r = .11 + k*.15, a = i*PI/3 + d*.462*sin(k*PI/10) + k*.041;
      return [9.538, 4.49+r*cos(a), -1.32+r*sin(a)];
    };
    b.quad(i%3 ? '#e32893' : '#46c4bf', p(j,-1), p(j+1,-1), p(j+1,1), p(j,1));
  }
  b.box(wall, 8.86, 0, -4.25, .6, .99, 9.2);
  b.box(walnut, 8.86, .99, -4.25, .645, .05, 9.23);
  b.box(sun, 8.552, .69, -4.25, .03, .099, 9.2);
  foliage(8.86, -4.25, 1.04, 9, false, 3.2);
  for (let i = -6; i <= 3; i++) {
    const z = i * 1.55;
    b.rod(chrome, [9.11,7.04,z], [9.11,7.86,z+.77], .047);
    b.rod(chrome, [9.11,7.86,z+.77], [9.11,7.04,z+1.55], .047);
    b.rod(light, [9.11,7.06,z], [8.98,6.76,z], .106, .164, 8);
  }
  b.box(chrome, 9.11, 6.99, -2, .17, .15, 15.6);
  for (let i = -6; i < 6; i++) {
    const arch = (k, z, drop) => [k*1.6, 10.36-k*k*.068-drop, z];
    b.quad(wall, arch(i,-9,0), arch(i+1,-9,0), arch(i+1,5.6,0), arch(i,5.6,0));
    for (const z of [-8.8,-5.3,-1.8,1.7,5.2])
      b.quad('metal:#c5b7a3', arch(i,z,0), arch(i+1,z,0), arch(i+1,z,.35), arch(i,z,.35));
  }
}
