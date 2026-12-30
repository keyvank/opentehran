// https://www.openstreetmap.org/way/677520855 — middle of the north row, south of the stadium.
// https://en.wikipedia.org/wiki/Enghelab_Sport_Complex — outdoor red clay.
// Esri World Imagery, 35.78545 N 51.4038 E: three pairs, clipped terraces, axial walks.
// Court spacing regularised from scene.pack; seats, booths, planting and colours approximate.
const banks = [-45, 0, 45], sides = [-1, 1];
export const site = {
  name: 'Enghelab Sport Complex · Tennis Courts', fa: 'زمین‌های تنیس مجموعه ورزشی انقلاب',
  kind: 'stadium', x: 345, z: -9502, angle: 0.068, arrival: [-3.6, 15.1, -0.05],
  caption: 'Six red-clay courts south of the tennis stadium · North row, behind the baseline',
  aliases: 'Enqelab Sports Complex Enghelab Tennis Club Imperial Country Club باشگاه تنیس انقلاب خاک رس',
  lots: [[0, 18, 66, 51]],
  solids: banks.flatMap(x => [
    [x, -23.6, 14, 4.1], [x, 21, 10.9, 1.65], [x, 61.3, 10.9, 0.16],
    ...[0, 42].flatMap(z => [[x, z, 6.46, 0.1],
      ...sides.map(s => [x + 14.95 * s, z, 4.05, 16.4])]),
  ]).concat([[7.65, 0, 0.69, 0.58], ...sides.flatMap(s => [
    [8.8 * s, 5, 0.38, 1.1], [22.5 * s, -8, 1, 5], [22.5 * s, 43, 1, 5],
  ])]),
};

// Keep the clay and chalk on the same shallow grade as the player's feet.
function surface(b, key, x, z, w, d, y, step = 4) {
  const m = Math.ceil(w / step), n = Math.ceil(d / step);
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++)
    b.floor(key, x + w * ((i + 0.5) / m - 0.5), z + d * ((j + 0.5) / n - 0.5),
      w / m, d / n, y, 4);
}

function court(b, x, z) {
  surface(b, 'brick', x, z, 22, 38.8, 0.18);
  const line = (u, v, w, d) => surface(b, 'white', x + u, z + v, w, d, 0.206);
  for (const s of sides) {
    for (const a of [4.115, 5.485]) line(s * a, 0, 0.061, 23.77);
    line(0, s * 11.885, 11.03, 0.1);
    line(0, s * 11.75, 0.06, 0.18);
    line(0, s * 6.4, 8.23, 0.06);
    b.box('teal', x + s * 6.4, 0.18, z, 0.12, 1.12, 0.12);
    b.box('white', x + s * 6.4, 1.25, z, 0.14, 0.055, 0.14);
  }
  line(0, 0, 0.06, 12.8);

  // Catenary-like headband, centre strap and open knotted mesh.
  const near = !x && !z, count = near ? 160 : 64;
  const top = u => 0.914 + 0.156 * (u / 6.4) ** 2;
  for (let i = 0; i < count; i++) {
    const u = 12.8 * (i / count - 0.5);
    b.wall('iron', [x + u, z], [x + u + 0.014, z], 0.19, top(u) - 0.03);
  }
  for (let i = -4; i < 4; i++) {
    const p = (k, r, h) => [x + k * 1.6, 0.18 + top(k * 1.6) * r + h, z];
    for (let j = 0; j < 1; j += near ? 0.125 : 0.25)
      b.quad('iron', p(i,j,0), p(i+1,j,0), p(i+1,j,0.015), p(i,j,0.015));
    b.quad('white', p(i,1,0), p(i+1,1,0), p(i+1,1,-0.063), p(i,1,-0.063));
  }
  b.box('white', x, 0.18, z, 0.055, 0.92, 0.038);
}

// Nine raked concrete rows. The last four recede to leave a splayed corner
// at each entrance; the seats stop short of the two stair aisles.
function terrace(b, x, z, dx, dz, span, close) {
  const p = (r, t, y) => [x + r * dx + t * dz, y, z + r * dz - t * dx];
  const edge = i => span - 0.82 * Math.max(0, i - 5);
  const wall = (key, r, l, y, h) =>
    b.quad(key, p(r,-l,y), p(r,l,y), p(r,l,y+h), p(r,-l,y+h));
  wall('teal', 0, span, 0, 1.55);
  wall('ivory', 0, span, 1.55, 0.12);
  for (let i = 0; i < 9; i++) {
    const r = i * 0.9, y = 1.67 + i * 0.37, a = edge(i), c = edge(i + 1);
    b.quad('carved', p(r,-a,y), p(r,a,y), p(r+0.9,c,y), p(r+0.9,-c,y), a, 0.45);
    if (i < 8) wall('stoneRose', r + 0.9, c, y, 0.37);
    for (const s of sides)
      b.quad('ivory', p(r,s*a,0), p(r+0.9,s*c,0), p(r+0.9,s*c,y), p(r,s*a,y));
    if (close) for (const [l, h] of [[-c+0.5,-5.7], [-4.6,4.6], [5.7,c-0.5]]) {
      const key = i % 4 === 3 ? 'jade' : 'teal';
      b.quad(key, p(r+0.3,l,y+0.09), p(r+0.3,h,y+0.09), p(r+0.72,h,y+0.09), p(r+0.72,l,y+0.09));
      b.quad(key, p(r+0.72,l,y), p(r+0.72,h,y), p(r+0.79,h,y+0.37), p(r+0.79,l,y+0.37));
    }
  }
  wall('ivory', 8.1, edge(9), 0, 4.63);
  for (let i = -2; i <= 2; i++)
    b.rod('steel', p(8, i*edge(9)/2, 4.56), p(8, i*edge(9)/2, 5.48), 0.04, 0.04, 4);
  b.rod('slate', p(8,-edge(9),5.48), p(8,edge(9),5.48), 0.056, 0.056, 5);
}

function floodlights(b, x, z, s) {
  b.rod('steel', [x,0,z], [x,11.8,z], 0.16, 0.076);
  b.box('slate', x, 11.7, z, 0.21, 0.16, 2.8);
  for (const d of [-0.95, 0, 0.95]) {
    const p = (a, h) => [x + s * (0.28 + h * 0.44), 11.85 + h, z + d + a];
    b.box('iron', x, 11.52, z + d, 0.28, 0.68, 0.86);
    b.quad('fluorescent', p(-0.37,-0.29), p(0.37,-0.29), p(0.37,0.29), p(-0.37,0.29));
  }
  b.floor('lampPool', x + s * 9, z, 18, 18, 0.224);
}

// A strung racket set down in the doubles alley. The V of the throat
// continues the oval into a wrapped grip, just under 69 cm tip to butt.
function racket(b) {
  const p = (u, v, h = 0.199) => [-4.85 + 0.8*u + 0.6*v, h, 11.12 + 0.8*v - 0.6*u];
  const rim = (i, r, h) => p(0.14*r*Math.cos(i*Math.PI/12), 0.18*r*Math.sin(i*Math.PI/12), h);
  for (let i = 0; i < 24; i++) {
    const key = i >= 14 && i < 22 ? 'red' : 'cobalt';
    const a = rim(i,1,0.211), c = rim(i+1,1,0.211);
    b.quad(key, a, c, rim(i+1,0.89,0.211), rim(i,0.89,0.211));
    b.quad(key, a, c, rim(i+1,1,0.181), rim(i,1,0.181));
  }
  for (let i = -7; i <= 7; i++) {
    const u = i/8, v = 0.95 * Math.sqrt(1-u*u);
    for (const flip of [true, false]) {
      const q = (a, t) => flip ? p(0.14*t, 0.18*a) : p(0.14*a, 0.18*t);
      b.quad('ivory', q(u,-v), q(u,v), q(u+0.016,v), q(u+0.016,-v));
    }
  }
  for (const s of sides) b.rod('cobalt', p(s*0.095,0.126), p(0,0.319), 0.01);
  b.rod('slate', p(0,0.3), p(0,0.51), 0.016, 0.02);
  for (const v of [0.31, 0.49]) b.rod('white', p(0,v), p(0,v+0.01), 0.021);
}

function courtside(b) {
  // Tall umpire's chair with splayed ladder and a piped, scalloped sunshade.
  for (const s of sides) {
    for (const i of sides)
      b.rod('white', [7.65+i*0.68,0.18,s*0.52], [7.65+i*0.29,2.38,s*0.33], 0.049);
    b.box('white', 7.64, 2.34, s*0.33, 0.75, 0.08, 0.07);
    b.bench(s * 8.8, 5, s * Math.PI / 2);
  }
  for (let i = 1; i < 6; i++)
    b.box('steel', 6.97 + i*0.054, 0.17 + i*0.3, 0, 0.13, 0.05, 1.03 - i*0.052);
  b.box('enamelBlue', 7.65, 1.93, 0, 0.75, 0.15, 0.76);
  b.box('enamelBlue', 7.96, 2, 0, 0.14, 0.64, 0.76);
  b.rod('steel', [8,2.48,0], [8,3.98,0], 0.039);
  const rim = (i,h) => [8 + 1.4*Math.cos(i*Math.PI/12), h, 1.4*Math.sin(i*Math.PI/12)];
  for (let i = 0; i < 24; i++) {
    const key = i % 4 < 2 ? 'ivory' : 'red';
    const a = rim(i,3.52), c = rim(i+1,3.52);
    b.quad(key, a, c, [8,3.98,0], [8,3.98,0]);
    b.quad(key, a, c, rim(i+1,3.31+0.09*(i%2)), rim(i,3.4-0.09*(i%2)));
  }
  racket(b);
  for (const [x,z] of [[-4.59,11.06], [-2.8,10.8], [3.3,6.8], [7.98,4.68], [8.07,4.61]])
    b.ball('lemon', x, 0.225, z, 0.044, 0.044, 0.044, 6);
}

export function draw(b, sign) {
  surface(b, 'pavers', 0, 17.5, 135, 101, 0.11, 9);
  for (const x of banks) {
    terrace(b, x, -19.5, 0, -1, 14, !x);
    for (const z of [0, 42]) {
      court(b, x, z);
      for (const s of sides) {
        terrace(b, x + s*10.9, z, s, 0, 16.4, !x && !z);
        floodlights(b, x + s*11.3, z + s*10, -s);
      }
    }
    // Paired backstops around the glazed officials' box at the change of ends.
    for (const z of [19.4, 22.6, 61.3]) {
      b.box('teal', x, 0.05, z, 21.8, 2.25, 0.12);
      for (const s of sides) {
        const inner = z === 61.3 ? 0 : 3;
        b.box('slate', x + s*(10.9+inner)/2, 3.49, z, 10.9-inner, 0.08, 0.08);
        for (let i = 1; i <= 3; i++)
          b.box('slate', x + s*i*3.62, 0.1, z, 0.093, 3.4, 0.15);
        for (let i = 0; i < 5; i++)
          b.wall('metal', [x+s*inner,z], [x+s*10.9,z], 2.3 + i*0.23, 0.018);
      }
    }
    b.box('ivory', x, 0, 21, 6, 2.48, 3.38);
    b.box('glass', x, 2.48, 21, 5.9, 1.6, 3.2);
    for (let i = -3; i <= 3; i++) b.box('white', x+i, 2.45, 21, 0.09, 1.65, 3.34);
    b.box('slate', x, 4.08, 21, 7.1, 0.19, 4.3);
    b.box('jade', x, 4.27, 21, 7.2, 0.1, 4.4);
    for (let i = -2; i <= 2; i++) {
      b.tree(x + i*7, -30.4, 12 + i%3, i%2 ? 'cypress' : 'plane', 0.12);
      b.tree(x + i*7, 65, 9 + i%2, 'cedar', 0.12);
    }
  }
  courtside(b);
  b.box('slate', 0, 0.3, -19.36, 12.4, 2.65, 0.28);
  sign(0, 1.65, -19.2, 12, 2.38, site.fa, 'Enghelab Tennis Club', '#08524e', '#fff4ca');
  sign(0, 1.35, 19.27, 5.7, 1.52, 'زمین شماره ۲', 'Court 2', '#132d4b', '#fcf2d8', Math.PI);

  // Planted promenades between the three banks, with a north-facing entry.
  for (const s of sides) {
    const x = s * 22.5;
    for (const z of [-8, 43]) {
      b.box('carved', x, 0, z, 2, 0.3, 10);
      b.box('leaf', x, 0.3, z, 1.72, 0.08, 9.72);
      for (const i of [-1, 0, 1]) b.tree(x, z+i*3.5, i ? 6.5 : 10, i ? 'cypress' : 'plane', 0.36);
      for (const d of sides) b.flowerBed(x, z+d*1.65, 0.74, 0.88, 'rose');
    }
    for (const z of [-23, 16, 60]) b.lamp(x+2.6*s, z);
    b.flowerBed(s*8.6, -18.85, 1.22, 0.56, 'rose');
    const pole = s*8.6;
    b.rod('steel', [pole,0,-18.95], [pole,8,-18.95], 0.07, 0.037);
    const flag = (i,j) => [pole + i*0.35, 7.94 - j*0.48 - i*0.025, -18.95 + 0.18*Math.sin(i)];
    for (const [j,key] of ['leaf','white','red'].entries()) for (let i = 0; i < 7; i++)
      b.quad(key, flag(i,j), flag(i+1,j), flag(i+1,j+1), flag(i,j+1));
    b.box('teal', -22.5 + s*3.15, 0, -30, 0.32, 4.2, 0.32);
  }
  b.box('slate', -22.5, 3.13, -30, 6.85, 1.38, 0.38);
  b.box('light', -22.5, 3.09, -30, 5.92, 0.06, 0.22);
  sign(-22.5, 3.82, -30.21, 6.65, 1.24, 'باشگاه تنیس انقلاب', 'Enghelab Tennis Club',
    '#133853', '#fff5d5', Math.PI);
}
