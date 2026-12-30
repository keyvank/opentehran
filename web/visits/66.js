// https://www.samcoffeeroasters.com/spaces#fereshteh — Fereshteh cover, IMG 3850, 8953 & 9222: braces, lamps, blockwork.
// https://balad.ir/p/سام-كافه-tehran-nei-elahiyeh-boulevard_coffee-shop-4RXd8ExwteNKe0/gallery — glass entry, coffee bar, roaster.
// search.gz Sam Cafe pin, scene.pack (4,-27). First-floor interior adapted to the walkable Sam Center arcade;
// +Z points into its cross hall. Dimensions, equipment, artwork and bilingual wayfinding are approximations.
const sides = [-1, 1];
const rounds = [[-0.42, 2.08], [5.66, 2.85]];
export const site = {
  name: 'Sam Cafe Fereshteh', fa: 'سام کافه فرشته', kind: 'cafe',
  x: 1790, z: -10075, angle: 1.5 * Math.PI - 2.66,
  arrival: [2.4, 5.72, 0.065], aim: [3.96, -1.05],
  caption: 'Sam Center · Shaded lamps on shared wood tables under red steel braces and exposed pipes.',
  aliases: 'Sam Café Sam Coffee Roasters Fereshte Sam Centre Elahieh سام کافه سام سنتر کافه سام فرشته الهیه',
  lots: [[4, 0.5, 6.1, 4.6]],
  solids: [[4, -3.87, 6, 0.14], ...sides.map(s => [4 + 5.91*s, 0.5, 0.1, 4.5]),
    [-0.5, 4.96, 1.5, 0.06], [7.25, 4.96, 2.75, 0.06], [1.32, -1.65, 2.57, 1.13],
    [4.67, -1.11, 0.27, 0.29], [7.03, -0.84, 2.12, 0.55], [7.35, -3.43, 2.45, 0.34],
    ...[5.34, 8.53].map(x => [x, 0.1, 0.22, 0.23]), [8.8, 3.1, 0.75, 0.84],
    ...rounds.map(([x, z]) => [x, z, 0.69, 1.06])],
};

function frame(b, sign) {
  b.floor('pavers', 4, 0.5, 12, 9, 0.13, 3);
  for (let i = 1; i < 20; i++) b.floor('metal', -2+i*0.6, 0.5, 0.011, 9, 0.142);
  for (let i = 1; i < 15; i++) b.floor('metal', 4, -4+i*0.6, 12, 0.011, 0.142);
  b.box('metal', 4, 0, -3.92, 12, 4.7, 0.16);
  for (let j = 0; j < 17; j++) for (let i = 0; i <= 24; i++) {
    const x = -2 + i*0.5 - (j%2)*0.25;
    if (x < 10) b.wall('carved', [Math.max(-2,x), -3.82], [Math.min(10,x+0.484), -3.82], 0.14+j*0.25, 0.233);
  }
  b.box('carved', 9.91, 0, 0.5, 0.18, 4.7, 9);
  b.box('light', -1.94, 0, 0.5, 0.1, 4.7, 9);
  for (let i = 0; i <= 5; i++) b.box('iron', -1.86, 0, -4+i*1.79, 0.1, 4.66, 0.047);
  b.wall('clear', [-1.82,-4], [-1.82,4.96], 0.14, 4.2);
  for (const z of [-3.59, -1.11]) b.box('carved', 4.67, 0, z, 0.54, 4.66, 0.58);
  // The inverted V, then the crossing pair beyond the concrete pier.
  for (const s of sides) for (const j of [0, 1]) {
    const a = j ? 7.3+2.32*s : 1.32+2.89*s, c = j ? 7.3-2.32*s : 1.32;
    const z = j ? -3.61+s*0.081 : -3.67;
    const p = (t, u, v=0) => [a+(c-a)*t+u, 0.15+4.05*t, z+v];
    b.quad(j ? 'orange' : 'red', p(0,-0.16), p(0,0.16), p(1,0.16), p(1,-0.16));
    for (const u of [-0.16, 0.16]) {
      b.quad('cherry', p(0,u), p(0,u,-0.12), p(1,u,-0.12), p(1,u));
      for (const t of [0.07,0.52,0.92]) b.rod('iron', p(t,u/2), p(t,u/2,0.024), 0.026, 0.022, 6);
    }
  }
  b.box('cherry', 1.32, 3.8, -3.75, 1.52, 0.46, 0.09);
  // Two-colour print within the chevron.
  b.box('bronze', 1.32, 1.74, -3.75, 1, 1.38, 0.064);
  b.box('ivory', 1.32, 1.77, -3.71, 0.94, 1.32, 0.025);
  for (const s of sides) {
    const y = 2.43+s*0.309;
    b.wall(s>0 ? 'rose' : 'azure', [0.91,-3.68], [1.73,-3.68], y-0.304, 0.606);
    b.quad(s>0 ? 'lemon' : 'white', [1.32,y,-3.66], [1.32+0.38*s,y+0.18,-3.66],
      [1.32+0.22*s,y,-3.66], [1.32+0.38*s,y-0.18,-3.66]);
  }
  for (const [a,c] of [[-2,1],[4.5,10]]) {
    b.wall('clear', [a,4.96], [c,4.96], 0.13, 4.17);
    b.box('steel', (a+c)/2, 0.13, 4.96, c-a, 0.065, 0.09);
    b.box('steel', a<0 ? 0.94 : 4.56, 0.62, 5.04, 0.047, 1.34, 0.06);
  }
  b.box('iron', 4, 4.25, 4.96, 12, 0.42, 0.1);
  for (const x of [1.32,4.18]) b.box('steel', x, 3.58, 4.96, 0.025, 0.69, 0.025);
  b.box('iron', 2.75, 2.78, 4.96, 3.52, 0.8, 0.11);
  sign(2.75, 3.18, 5.027, 3.46, 0.75, site.fa, site.name, '#272321', '#fff1cc');
  // Folded bird on the shop glass.
  b.quad('bronze', [0,1.75,4.99], [0.24,2.01,4.99], [0.72,1.5,4.99], [0.32,1.61,4.99]);
  b.quad('bronze', [0.07,1.87,4.99], [-0.12,1.94,4.99], [0.25,1.51,4.99], [0.39,1.77,4.99]);
}

function ceiling(b) {
  b.floor('carved', 4, 0.5, 12, 9, 4.65, 2);
  // Castellated beams: continuous flanges with real hexagonal voids in the web.
  for (const z of [-3.54, -1.1, 1.34, 3.78]) {
    for (const y of [4.18, 4.59]) b.box('red', 4, y, z, 12, 0.06, 0.23);
    for (let i = 0; i < 24; i++) for (const s of sides) {
      const x = -1.75 + 0.5*i, p = (u,v) => [x+u, 4.415+v*s, z];
      b.quad('brick', p(-0.25,0.12), p(0.25,0.12), p(0.25,0.19), p(-0.25,0.19));
      for (const d of sides) b.quad('brick', p(d*0.25,0), p(d*0.15,0), p(d*0.08,0.12), p(d*0.25,0.12));
    }
  }
  for (const x of [-1.66, 4.67, 9.59]) b.box('cherry', x, 3.95, 0.5, 0.24, 0.48, 9);
  for (const x of [0.25, 3.4, 7.64]) {
    for (const s of sides) {
      const u = x+0.29*s;
      b.rod(s<0 ? 'steel' : 'metal', [u,4.02,-3.9], [u,4.02,4.92], 0.061, 0.061, 8);
      for (const z of [-1.1,1.34,3.78]) b.box('iron', u, 3.93, z, 0.16, 0.26, 0.055);
    }
    b.box('iron', x, 3.62, -1.1, 1.26, 0.36, 0.52);
    for (let i = 0; i < 4; i++) b.box('metal', x, 3.67+i*0.064, -0.83, 1.09, 0.035, 0.035);
    b.box('iron', x, 3.76, 1.34, 2.14, 0.14, 0.16);
    for (const s of sides) b.box('metal', x+s*0.84, 3.88, 1.34, 0.024, 0.32, 0.024);
    b.box('fluorescent', x, 3.72, 1.34, 2.05, 0.064, 0.093);
    b.floor('fluorescent', x, 1.34, 2.05, 0.093, 3.72);
  }
}

function lamp(b, x, y, z, dark=false) {
  b.disc('bronze', x, z, y, 0.121, 0.121, 0.03, 10);
  b.box(dark ? 'bronze' : 'ivory', x, y+0.03, z, dark ? 0.03 : 0.094, 0.49, 0.065);
  b.lathe(dark ? 'slate' : 'goldLight', x, z, y+0.46, [[0.263,0],[0.215,0.23]], 14);
  b.disc('goldLight', x, z, y+0.452, 0.25, 0.25, 0.017, 12);
  b.floor('lampPool', x, z, 1.6, 1.45, y+0.012);
}

function coffee(b, x, y, z) {
  b.disc('white', x, z, y, 0.089, 0.089, 0.014, 8);
  b.lathe('ivory', x, z, y+0.014, [[0.034,0],[0.057,0.074]], 8);
  b.disc('earth', x, z, y+0.073, 0.05, 0.05, 0.01, 8);
  b.box('white', x+0.063, y+0.044, z, 0.047, 0.023, 0.019);
}

function chair(b, x, z, s, tone, high=false) {
  const y = high ? 0.86 : 0.56, wood = high ? 'steel' : tone;
  for (const d of sides) {
    const u = x+d*0.176;
    for (const t of sides) b.rod(wood, [x+d*0.215,0.13,z+t*0.21], [u,y,z+t*0.155], 0.019, 0.026, 4);
    if (!high) b.rod(wood, [u,y,z+s*0.155], [u,1.06,z+s*0.228], 0.026, 0.022, 4);
    else b.box(wood, x, 0.38, z+d*0.187, 0.41, 0.023, 0.022);
  }
  b.box(high ? 'plum' : wood, x, y, z, 0.44, 0.065, 0.41);
  if (!high) for (const h of [0.845,0.97]) b.box(wood, x, h, z+s*(h*0.15+0.07), 0.41, 0.081, 0.04);
}

function tables(b) {
  for (let i = -2; i <= 2; i++) {
    const x = 1.32+i;
    b.box('bronze', x, 0.84, -1.65, 0.994, 0.078, 1.23);
    for (const s of sides) {
      chair(b, x, -1.65+s*(0.85+0.042*Math.cos(x*s+1)), s, ['umber','earth','ivory','umber','iron'][2+i*s]);
      if (Math.abs(i)===2) b.box('earth', x, 0.13, -1.65+0.49*s, 0.085, 0.71, 0.085);
      if (i*s<0 || !i) coffee(b, x+0.18*s, 0.918, -1.65+s*0.38);
    }
  }
  for (const x of [0.16,2.48]) lamp(b, x, 0.918, -1.65, true);
  b.disc('teal', 1.32, -1.65, 0.918, 0.075, 0.075, 0.19, 8);
  for (let i = 0; i < 6; i++) {
    const x=1.32+0.087*Math.sin(i), z=-1.65+0.087*Math.cos(i), y=1.24+0.04*(i%3);
    b.rod('leaf', [1.32,1.09,-1.65], [x,y,z], 0.009, 0.008, 4);
    b.disc(i%2 ? 'rose' : 'red', x, z, y, 0.048, 0.048, 0.054, 6);
  }
  for (const [x,z] of rounds) {
    const h = x>0 ? 1.15 : 0.92;
    b.disc('iron', x, z, 0.13, 0.32, 0.32, 0.046, 10);
    b.box('earth', x, 0.17, z, 0.126, h-0.21, 0.126);
    b.disc('earth', x, z, h-0.084, 0.66, 0.66, 0.084, 18);
    for (const s of sides) chair(b, x, z+s*0.81, s, 'umber', x>0);
    coffee(b, x-0.31, h, z+0.24);
    lamp(b, x+0.19, h, z-0.12, x<0);
  }
}

function bar(b, sign) {
  b.box('iron', 7.35, 0.13, -3.43, 4.9, 0.91, 0.66);
  b.box('steel', 7.35, 1.04, -3.43, 4.9, 0.075, 0.67);
  for (let i = 0; i < 13; i++) {
    const x = 5.34+i*0.335, h = 0.34+0.12*(i%3);
    b.disc(i%4 ? 'umber' : 'teal', x, -3.26, 1.115, 0.105, 0.105, h, 8);
    b.disc('bronze', x, -3.26, 1.115+h, 0.11, 0.11, 0.044, 8);
    b.box('ivory', x, 1.22, -3.16, 0.13, 0.105, 0.018);
  }
  b.floor('lampPool', 7, -0.75, 5.6, 3.7, 0.159);
  b.box('iron', 7.3, 2.31, -3.39, 3.38, 0.84, 0.1);
  sign(7.3, 2.73, -3.32, 3.28, 0.76, 'سام کافه', 'SAM COFFEE ROASTERS', '#211b19', '#ffe4ae');
  for (const x of [5.34,8.53]) chair(b, x, 0.1, 1, 'steel', true);
  b.box('metal', 7.03, 0.13, -1.02, 4.16, 0.95, 0.67);
  b.box('stoneRose', 7.03, 1.08, -0.84, 4.24, 0.073, 1.11);
  b.box('ivory', 7.03, 1.153, -0.84, 4.26, 0.025, 1.12);
  for (const x of [4.99,6.38,7.77,9.08]) b.box('bronze', x, 0.13, -0.52, 0.083, 0.95, 0.45);
  for (const y of [0.27,0.65]) {
    b.box('steel', 7.03, y, -0.52, 4.14, 0.038, 0.4);
    for (let i = 0; i < 5; i++) {
      const x = 6.59+i*0.24;
      b.box(['ivory','brick','teal','stoneRose','ivory'][i], x, y+0.038, -0.5, 0.196, 0.283, 0.155);
      b.box('umber', x, y+0.14, -0.417, 0.12, 0.074, 0.02);
    }
    for (const x of [5.76,8.24]) for (let i = 0; i < 4; i++)
      b.disc(i%2 ? 'white' : 'steel', x, -0.51, y+0.038+i*0.034, 0.155, 0.155, 0.032, 9);
  }
  lamp(b, 5.24, 1.178, -0.8);
  lamp(b, 8.7, 1.178, -0.84);
  // Three groups, drip tray, steam wands and adjacent hopper.
  b.box('steel', 6.35, 1.178, -0.82, 1.39, 0.08, 0.71);
  b.box('iron', 6.35, 1.258, -1.02, 1.32, 0.35, 0.32);
  b.box('red', 6.35, 1.59, -0.84, 1.39, 0.2, 0.7);
  b.box('steel', 6.35, 1.775, -0.84, 1.42, 0.049, 0.73);
  for (const s of sides) {
    b.box('cherry', 6.35+s*0.64, 1.25, -0.94, 0.11, 0.39, 0.49);
    b.rod('steel', [6.35+s*0.55,1.61,-0.59], [6.35+s*0.67,1.31,-0.45], 0.019);
  }
  for (const x of [6.02,6.35,6.68]) {
    b.disc('steel', x, -0.65, 1.48, 0.093, 0.093, 0.12, 10);
    b.rod('iron', [x,1.51,-0.6], [x+0.06,1.48,-0.33], 0.021, 0.031, 6);
    b.box('goldLight', x, 1.66, -0.48, 0.096, 0.044, 0.019);
    coffee(b, x, 1.258, -0.65);
    b.disc('white', x, -0.79, 1.824, 0.07, 0.07, 0.093, 8);
  }
  b.disc('iron', 7.51, -0.88, 1.178, 0.154, 0.155, 0.44, 10);
  b.lathe('umber', 7.51, -0.88, 1.618, [[0.08,0],[0.162,0.18],[0.162,0.34]], 10);
  b.disc('iron', 7.51, -0.88, 1.958, 0.17, 0.17, 0.037, 10);
  b.box('steel', 7.51, 1.42, -0.69, 0.14, 0.116, 0.18);
  // Drum roaster at the glass, with cooling pan and flue.
  b.box('iron', 8.8, 0.13, 3.1, 1, 1.48, 0.83);
  b.rod('metal', [8.8,1.58,2.7], [8.8,1.58,3.53], 0.5, 0.5, 18);
  for (const z of [2.7,3.53]) b.rod('iron', [8.8,1.58,z], [8.8,1.58,z+0.01], 0.5, 0.01, 18);
  b.rod('bronze', [8.8,1.58,3.54], [8.8,1.58,3.58], 0.32, 0.21, 14);
  b.box('bronze', 8.8, 1.49, 3.59, 0.61, 0.061, 0.081);
  b.box('iron', 8.8, 1.6, 3.11, 0.94, 0.31, 0.78);
  b.disc('bronze', 8.8, 3.57, 0.88, 0.53, 0.43, 0.22, 14);
  b.lathe('iron', 8.8, 3.07, 2, [[0.09,0],[0.09,0.19],[0.43,0.47]], 12);
  b.rod('metal', [9.28,1.31,2.87], [9.28,4.63,2.87], 0.098);
}

export function draw(b, sign) {
  frame(b, sign);
  ceiling(b);
  tables(b);
  bar(b, sign);
}
