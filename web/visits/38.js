// data/search.gz: مرکز خرید تندیس. scene.pack: the west face runs (2635,-12077) to (2641,-12043).
// https://www.karnaval.ir/things-to-do/tandis-shopping-center-tehran — entrance, four shopping
// floors and fashion arcade. Roof, rear taper and arrangement of window displays are approximate.
export const site = {
  name: 'Tandis Shopping Center', fa: 'مرکز خرید تندیس', kind: 'shop',
  x: 2663, z: -12064, angle: Math.atan2(34, 6), level: true,
  arrival: [2.4, 47, 0.345], aim: [0.4, 23.8],
  caption: 'Gholam Jafari Street · Evening gowns and gold under the red Tandis curl',
  aliases: 'Tandis Shopping Centre Tandis Mall Tandis Center Tajrish تندیس سنتر پاساژ تندیس تجریش',
  lots: [[0, 0, 17, 22]],
  solids: [
    // Step down the skew plot, keeping the lane behind the south corner clear.
    ...[10, 6, 2, -2, -6, -9.5].map(z => [7.85 - 0.405*z, z, 17.85, 2.05]),
    [10.9, -12, 16.1, 1.06], [8.2, -14, 12.5, 1.05], [5.6, -16, 9.1, 1.05],
    [3, -18, 5.6, 1.05], [0.5, -20, 2.2, 1.05],
    ...[7.5, 8.86, 10.22].map(x => [x, 27.46, 0.11, 0.11]),
    ...[-1, 1].flatMap(s => [[9.6*s, 18, 7.2, 6], [2*s, 23.9, 0.53, 0.12],
      [2.7*s, 26.6, 0.1, 1.7], [5.1*s, 27.3, 1.55, 0.5], [14*s, 27.3, 1.55, 0.5]]),
  ],
};

// Keep the spandrels horizontal, but follow the steep street and arcade grade (terrain.bin).
const grade = (x, z) => 0.24 - 0.08*x - 0.137*z;
const point = (x, z, h) => [x, grade(x, z) + h, z];

function shell(b, sign) {
  const rear = [[-15, 12], [-1, -21.5], [30, -11], [21, 12]];
  b.quad('steel', ...rear.map(([x, z]) => [x, 15.2, z]));
  for (let i = 0; i < 4; i++) {
    const wall = (key, y, h) => b.wall(key, rear[i], rear[(i+1)%4], y, h, 6, h / 4);
    wall('carved', -5, 8.2);
    for (const y of [3.2, 7.2, 11.2]) {
      wall('glass', y, 2);
      wall('carved', y + 2, 2);
    }
  }
  b.box('glass', 0, 1.2, 17.95, 33.4, 13.95, 11.9);
  b.floor('ivory', 0, 18.6, 33.6, 13.2, 1.2);
  b.floor('metal', 0, 17, 0.42, 9.2, 1.19);
  for (const x of [-0.11,0,0.11]) b.floor('iron', x, 17, 0.05, 9.15, 1.18);
  for (let i = 0; i < 4; i++) {
    const y = 1.2 + i*4;
    b.box('metal', 0, y, 18.6, 33.6, 2, 13.2);
    b.box('white', 0, y + 0.04, 18.45, 33.68, 1.92, 13);
    for (let j = -8; j < 8; j++) {
      const x = 2.1*j;
      b.wall('white', [x + 0.015, 25.22], [x + 2.085, 25.22], y + 0.04, 1.92);
      if (i === 3) continue;
      b.box('steel', x, y + 2, 24.9, 0.055, 2, 0.11);
      if (!i && j % 2) {
        const k = ['plum', 'ivory', 'red', 'teal'][(j+7)/2 % 4];
        gown(b, x + 1, y + 2, 24.35, k);
        b.disc('light', x + 1, 24.4, y + 3.8, 0.12, 0.12, 0.19, 8);
      } else if (i && (j + i) % 3) {
        b.box(i === 1 ? 'goldLight' : 'fluorescent', x+1.05, y+3.71, 24.3, 1.68, 0.05, 0.14);
        b.wall('steel', [x,24.05], [x+2.1,24.05], y+3.62, 0.37);
      }
    }
    if (i === 3) continue;
    b.wall('clear', [-16.8, 24.9], [16.8, 24.9], y + 2, 2);
    b.floor('steel', 0, 24.53, 33.6, 1.34, y + 3.99);
    b.box('bronze', 0, y + 2, 24.95, 33.6, 0.08, 0.12);
    for (const s of [-1, 1]) b.box('white', s*16.36, y + 2, 24.44, 0.88, 2, 1.17);
  }
  b.box('slate', 2, 15.18, 3, 20, 3.2, 16);
  b.box('carved', 2, 18.38, 3, 21, 0.42, 17);
  for (let x = -8; x <= 12; x += 2) b.box('steel', x, 15.2, 11.1, 0.12, 3.2, 0.3);

  // Raised red spiral on the aluminium fascia.
  const curl = [[-5,2.7],[-4.8,2.52],[-4.5,2.49],[-3.65,2.73],[-3.3,2.68],
    [-3.1,2.45],[-3.13,2.1],[-3.38,1.8],[-3.7,1.72],[-3.88,1.87],[-3.81,2.12],[-3.58,2.18],[-3.47,2.08]];
  for (let i = 0; i < curl.length; i++) {
    const [x,y] = curl[i];
    b.ball('red', x, y, 25.36, 0.107, 0.107, 0.107, 6);
    if (i) b.rod('red', [...curl[i-1], 25.36], [x,y,25.36], 0.106, 0.106, 8);
  }
  sign(1.05, 2.2, 25.27, 7.8, 1.82, site.fa, 'Tandis Center', '#e4e6e7', '#262f42');
}

function gown(b, x, y, z, color) {
  b.lathe(color, x, z, y, [[0.45,0],[0.31,0.31],[0.16,0.93],[0.26,1.26],[0.17,1.38]],
    12, 0.78, 0.24);
  b.disc('bronze', x, z, y + 0.91, 0.17, 0.14, 0.047, 8);
  b.lathe('ivory', x, z, y + 1.37, [[0.17,0],[0.07,0.09],[0.07,0.19],[0,0.2]], 8, 0.8);
}

function displays(b, sign, s) {
  const x = 6.1*s;
  b.box('slate', 10.2*s, -5, 16.9, 13.2, 6.2, 9.8);
  for (const u of [2.5, 9.6, 16.6]) b.box('porcelain', u*s, -5, 22.87, 0.38, 6.2, 2.24);
  for (const u of [x, 13.1*s]) {
    const y = grade(u, 24) + 0.54;
    b.box('carved', u, -5, 22.87, 6.78, y + 5, 2.13);
    b.box('bronze', u, y, 22.9, 6.8, 0.07, 2.18);
    b.box('glass', u, 0.14, 22.94, 6.8, 1.06, 2.1);
    b.floor('ivory', u, 22.94, 6.8, 2.1, 0.14);
    b.wall('glass', [u-3.4,21.82], [u+3.4,21.82], y, 0.14-y);
    b.wall('clear', [u-3.4,23.96], [u+3.4,23.96], y, 0.14-y);
    b.box('goldLight', u, 0.09, 23.54, 6.55, 0.05, 0.13);
    for (let i = -2; i <= 2; i++) b.box('bronze', u+i, y, 21.87, 0.04, 0.14-y, 0.05);
  }
  if (s < 0) {
    sign(x, 0.66, 24.04, 6.6, 0.97, 'لباس شب', 'EVENING WEAR', '#492439', '#fff1c8');
    for (let i = 0; i < 5; i++)
      gown(b, x + (i-2)*1.24, grade(x,24)+0.61, 23.2, ['ivory','plum','rose','red','jade'][i]);
  } else {
    sign(x, 0.66, 24.04, 6.6, 0.97, 'طلا و جواهر', 'JEWELLERY', '#162634', '#ffdb91');
    for (let i = -2; i <= 2; i++) {
      const u = x + i*1.22, y = -1.94 - Math.abs(i)*0.15;
      b.box('ivory', u, -2.8, 23.12, 0.93, y+2.8, 0.79);
      b.lathe('slate', u, 23.12, y, [[0.18,0],[0.35,0.49],[0.15,0.61],[0.11,0.75],[0,0.75]], 8, 0.66);
      for (const d of [-1,1]) b.rod('honey', [u+d*0.22,y+0.58,23.3], [u,y+0.26,23.4], 0.019);
      b.disc(i%2 ? 'jade' : 'goldLight', u, 23.4, y+0.19, 0.062, 0.05, 0.1, 6);
    }
  }
  // Illuminated ring in the downhill window; a clutch collection opposite.
  if (s > 0) {
    const p = t => [13.1+1.1*Math.cos(t), -1.7+1.1*Math.sin(t), 23.05];
    for (let i = 0; i < 24; i++) b.rod('goldLight', p(i*Math.PI/12), p((i+1)*Math.PI/12), 0.095);
    b.lathe('jade', 13.1, 23.05, -0.75, [[0,0],[0.46,0.38],[0.26,0.57],[0,0.57]], 8);
  }
  for (let i = 0; i < 5; i++) {
    const u = s < 0 ? -15.5+i*1.2 : 3, z = s < 0 ? 23 : 13.6+i*1.65;
    const base = s < 0 ? grade(-13.1,24)+0.61 : grade(u,z)+0.14;
    const y = base + (s < 0 ? 0.54 : 0.8) + (i%2)*0.2;
    b.box('bronze', u, base, z, 0.07, y-base, 0.07);
    b.box('ivory', u, y, z, 0.75, 0.06, 0.75);
    const edge = (d,h) => [u+(s<0?d:0), y+h, z+(s>0?d:0)];
    b.box(['red','ivory','teal','earth','rose'][i], u, y+0.06, z, s<0?0.57:0.23, 0.34, s>0?0.57:0.23);
    for (const d of [-1,1]) b.rod('bronze', edge(0.15*d,0.39), edge(0.1*d,0.57), 0.021);
    b.rod('bronze', edge(-0.1,0.57), edge(0.1,0.57), 0.023);
  }
}

export function draw(b, sign) {
  shell(b, sign);
  const pave = (key, x, z, w, d, h) => {
    const p = (a, c) => point(x+a*w/2, z+c*d/2, h);
    b.quad(key, p(-1,1), p(1,1), p(1,-1), p(-1,-1), w/3, d/3);
  };
  pave('pavers', 0, 26.45, 33.6, 5.7, 0.115);
  pave('porcelain', 0, 20.65, 7.2, 17.3, 0.14);
  b.quad('carved', point(-16.8,29.3,-0.1), point(16.8,29.3,-0.1),
    point(16.8,29.3,0.12), point(-16.8,29.3,0.12), 14, 0.15);
  pave('slate', 0, 23.19, 2.9, 1.54, 0.156);
  for (let i = 0; i < 10; i++) pave('metal', 0, 22.52+i*0.15, 2.8, 0.05, 0.166);
  b.box('steel', 0, -1.68, 12.08, 2.78, 2.66, 0.15);
  b.box('iron', 0, -1.64, 12.17, 0.04, 2.62, 0.05);
  b.box('goldLight', 0, 0.8, 12.18, 0.43, 0.12, 0.05);
  b.box('metal', 1.78, -0.5, 12.06, 0.16, 0.4, 0.1);
  for (const y of [-0.38, -0.23]) b.box('goldLight', 1.78, y, 12.13, 0.06, 0.06, 0.04);
  for (const s of [-1,1]) {
    displays(b, sign, s);
    // Through the open sliders: a short gallery leading to the lifts.
    b.box('bronze', 1.42*s, -1.62, 12.1, 0.11, 2.7, 0.24);
    b.wall('clear', [2.4*s,12], [2.4*s,22], -3, 4.2);
    b.box('bronze', 2.42*s, 0.83, 17, 0.14, 0.37, 10);
    b.box('goldLight', 2.55*s, 0.72, 17, 0.08, 0.11, 9.8);
    pave('bronze', 2.39*s, 17, 0.08, 10, 0.16);
    for (let i = 0; i <= 5; i++) {
      const z = 12.4+i*1.88;
      b.box('steel', 2.4*s, -3, z, 0.065, 4, 0.07);
      b.lathe('fluorescent', 1.35*s, z, 1.14, [[0,0],[0.14,0],[0.14,0.06]], 8);
      if (s < 0) gown(b, -3, grade(-3,z)+0.15, z, ['plum','red','jade'][i%3]);
    }
    b.wall('clear', [1.5*s,24], [2.5*s,24], -3.2, 4.24);
    for (const u of [1.5,2.5]) b.box('steel', u*s, -3.3, 24, 0.09, 4.42, 0.14);
    b.box('bronze', 1.66*s, -2.12, 24.11, 0.05, 1.1, 0.08);
    pave('slate', 2.22*s, 20.65, 0.12, 17.3, 0.154);
    for (const z of [25,26.6,28.2]) b.disc('steel', 2.7*s, z, grade(2.7*s,z), 0.05, 0.05, 1.14, 8);
    for (const h of [0.61,1.13]) b.rod('steel', point(2.7*s,25,h), point(2.7*s,28.2,h), 0.045);
    for (const x of [5.1*s,14*s]) {
      const y = grade(x,27.3);
      b.box('carved', x, y-0.1, 27.3, 3.1, 0.7, 1);
      b.box('leaf', x, y+0.6, 27.3, 2.92, 0.21, 0.83);
      for (let i = 0; i < 11; i++)
        b.disc(i%3 ? 'rose' : 'white', x-1.3+i*0.26, 27.5, y+0.81, 0.13, 0.13, 0.13, 6);
      for (let i = 0; i < 3; i++) {
        const u = x+(i-1)*0.49, h = [3.36,4,2.89][i];
        b.disc('steel', u, 27.25, y, 0.052, 0.052, h, 8);
        b.lathe('light', u, 27.25, y+h, [[0.05,0],[0.24,0.08],[0.24,0.21]], 10);
        b.lathe('steel', u, 27.25, y+h, [[0.26,0.21],[0.2,0.33],[0,0.42]], 10);
      }
      pave('lampPool', x, 26.6, 6, 5, 0.15);
    }
  }
  b.box('metal', 0, 0.93, 24, 5.1, 0.27, 0.28);
  b.box('fluorescent', 0, 0.95, 24.15, 4.72, 0.04, 0.04);
  for (let i = 0; i < 3; i++) {
    const x = 7.5+i*1.36;
    b.disc('steel', x, 27.46, grade(x,27.46), 0.064, 0.064, 8.8, 8);
    const p = (j,h) => [x+0.18*j, grade(x,27.46)+h-0.06*j, 27.46+0.1*Math.sin(j*1.7)];
    for (let j = 0; j < 5; j++)
      b.quad(i===1?'cobalt':'lemon', p(j,5.6), p(j+1,5.6), p(j+1,8.7), p(j,8.7));
  }
}
