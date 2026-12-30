// Paydar Fard at Golestan 1 · search.gz pin, L-shaped 16 m shell in scene.pack (14,-20).
// Google Maps https://www.google.com/maps?cid=14702727656763910941 · two views of this branch:
// CIHM0ogKEICAgICqw_SLXw (corner, lights, chairs) https://lh3.googleusercontent.com/grass-cs/AL4_8WjU7nS_qWBg7EonirtLC6nQsHHU5sOSljibY8Z5g02nagNF0n85tmKuMPq8TRUbahl19yigWk_ci61hI3b7MCjMkVg_t2gHHVbzl5z_7-1XahwPNa3kkwK7MZ3aZwlHgRTW6yKk=w1160
// CIABIhA-dgWXgqaeMHEzmJikO3y- (door, fascia) https://lh3.googleusercontent.com/grass-cs/AL4_8WjlboBmdLbhKAVXEHgPGflinQoPKqRUpYuIgfskzIxSxUS_6ZapHn7fusrcwuC-ddssVsGSSGqU9l3sfWHsNH2dPGSNVDenaq6z53lkIU8tTDJih58Y2kzVUBYHtAlWXG6cwyeRdizGRmsw=w840
// Upper storeys, dimensions, seating plan and espresso equipment are interpretations.
const tables = [[-6.25, -1.36], [-3.45, -1.48], [-0.62, -1.34], [2.28, -1.59],
  [-6, -4.48], [-3.2, -4.48], [-0.42, -4.48]];
const beds = [[-1.6, 3.42, 4.8, 0.46], [10.6, -2.75, 0.48, 2.4]];
const sides = [-1, 1];
const frame = (x, z, c, s) => (u, y, d = 0) => [x + c * u + s * d, y, z - s * u + c * d];
const corner = frame(6, -1.5, 0.8, 0.6);

export const site = {
  name: 'Karzin Café', fa: 'کافه کارزین', kind: 'cafe',
  x: 5642, z: -7633, angle: -1.05, level: true,
  arrival: [9.4, 4.65, 0.082], aim: [5.92, -1.44],
  caption: 'Paydar Fard · Look for the bowler hat and steaming cup above the green door.',
  aliases: 'Cafe Karzin Karzin Cafe Pasdaran Paydar Fard Golestan 1 کارزین پاسداران پایدارفرد گلستان یکم',
  lots: [[0, -6.5, 8.5, 8.5]],
  solids: [
    [-4, -10.15, 4, 4.45], [4, -8.05, 4, 0.45], [-7.88, -2.85, 0.12, 2.85],
    [7.88, -5.3, 0.12, 2.3], [-2, 0, 6, 0.1], [4.34, -0.25, 0.38, 0.3],
    [5, -0.75, 0.36, 0.3], [7.35, -2.5, 0.67, 0.52], [7.47, -1.95, 0.82, 0.08],
    [4.27, -5.83, 2.76, 0.52], [-3.92, -5.4, 3.76, 0.32],
    ...tables.map(([x, z]) => [x, z, 0.98, 0.49]), ...beds,
  ],
};

// Each elevation has its own horizontal and outward axes, including the clipped shop corner.
function elevation(b, p, w) {
  const pane = (k, u, y, a, h, d = 0) => b.quad(k, p(u-a/2, y, d), p(u+a/2, y, d),
    p(u+a/2, y+h, d), p(u-a/2, y+h, d));
  const ledge = (k, y, d) => b.quad(k, p(-w/2, y), p(w/2, y), p(w/2, y, d), p(-w/2, y, d));
  pane('iron', 0, -2, w, 2.34);
  ledge('metal', 0.34, 0.17);
  pane('iron', 0, -0.5, w, 0.84, 0.17);
  pane('earth', 0, 2.87, w, 1.43);
  for (let i = 0; i < 10; i++) pane('umber', 0, 3.02 + i * 0.13, w, 0.009, 0.012);
  for (const y of [2.96, 4.25]) {
    ledge('iron', y, 0.2);
    pane('iron', 0, y, w, 0.055, 0.2);
  }
  for (let u = -w/2 + 0.55; u < w/2; u += 1.1)
    b.quad('light', p(u-0.08, 2.95, 0.03), p(u+0.08, 2.95, 0.03), p(u+0.08, 2.95, 0.17), p(u-0.08, 2.95, 0.17));
  pane('carved', 0, 4.3, w, 11.7);
  for (const s of sides) pane('brick', s * (w/2 - 0.24), 4.3, 0.39, 11.7, 0.015);
  for (const y of [4.33, 8.17, 12.01]) {
    pane('steel', 0, y, w, 0.11, 0.028);
    if (p === corner) {
      const rim = (i, r) => p(r * Math.cos(i*Math.PI/12), y+1.52+r*Math.sin(i*Math.PI/12), 0.055);
      for (let i = 0; i < 24; i++) {
        b.quad('brick', rim(i, 1.08), rim(i+1, 1.08), rim(i+1, 0.85), rim(i, 0.85));
        if (!(i % 2)) b.quad('glass', p(0, y+1.52, 0.055), rim(i, 0.85), rim(i+1, 0.85), rim(i+2, 0.85));
      }
    } else for (const j of w > 6 ? [-4.05, -1.35, 1.35, 4.05] : [0]) {
      pane('metal', j, y+0.59, 2.24, 2.36, 0.04);
      pane('glass', j, y+0.69, 2.05, 2.17, 0.05);
      pane('steel', j, y+0.63, 0.07, 2.29, 0.061);
      pane('ivory', j, y+2.34, 2.18, 0.07, 0.062);
    }
  }
  if (p !== corner) {
    pane('clear', 0, 0.34, w, 2.53);
    for (let x = -w/2; x < w/2; x += 1.5) pane('iron', x, 0.34, 0.052, 2.53, 0.016);
    if (w > 6) pane('metal', 5.26, 0.34, 1.48, 2.53, 0.02);
  } else for (const s of sides) {
    pane('clear', s * 1.66, 0.34, 1.68, 2.53);
    pane('steel', s * 0.89, 0.34, 0.07, 2.53, 0.036);
    pane('teal', s * 0.82, 0.34, 0.09, 2.53, 0.044);
  }
  if (p === corner) pane('teal', 0, 2.73, 1.6, 0.14, 0.02);
  for (const u of p === corner ? [2.18] : w > 6 ? [-5.59, 3.96] : [2.36]) {
    for (let i = -2; i <= 2; i++) pane(i % 2 ? 'earth' : 'bronze', u+i*0.136, 0.34, 0.136, 2.53, 0.07);
    for (const s of sides) {
      const [x, y, z] = p(u+s*0.076, 2.26, 0.14);
      b.lathe('iron', x, z, y-0.06, [[0.08,0],[0.087,0.07],[0.055,0.13],[0.01,0.14]], 8);
      b.disc('goldLight', x, z, y-0.091, 0.064, 0.064, 0.039, 8);
    }
  }
}

// Raised light strokes in centimetres on the timber fascia: bowler, bow tie, cuff and tray.
function lettering(b) {
  const point = (u, v) => corner((u-19)/100, 3.27+v/100, 0.216);
  function pen(r, ...xy) {
    for (let i = 2; i < xy.length; i += 2)
      b.rod('fluorescent', point(xy[i-2], xy[i-1]), point(xy[i], xy[i+1]), r/100, r/100, 6);
  }
  const hat = (i, h) => point(-131+i*9, 77-i*3+h);
  const crown = i => hat(i, 7 + 22*Math.sqrt(1-((i-4)/4)**2));
  for (let i = 0; i < 8; i++) b.quad('fluorescent', hat(i, 0), hat(i+1, 0), crown(i+1), crown(i));
  pen(2, -141,81,-49,50);
  for (const s of sides) b.quad('light', point(-87,25), point(-87+11*s,34), point(-87+12*s,18), point(-87,23));
  pen(2.4, -98,4,-86,10,-66,10,-60,-20);
  pen(2.3, -64,10,-42,33,-29,21,-42,9,-51,9,-58,17);
  pen(2, -47,35,12,35);
  b.quad('fluorescent', point(-23,37), point(-10,37), point(-4,53), point(-30,53));
  pen(1.7, -7,51,2,52,4,47,-10,41);
  pen(1.9, -17,59,-12,69,-18,80,-16,92);
  // Two lines of freehand script and the long loop under the z.
  const a = (x,y) => pen(3, x+21,y+19,x+14,y+25,x+4,y+19,x,y+5,x+6,y,x+16,y+7,x+21,y+21,x+22,y+1);
  pen(3, 57,67,55,74,47,75,39,68,37,55,42,50,51,51,60,59);
  a(63,50);
  pen(3, 94,38,98,80,103,88,108,87,109,80);
  pen(2.6, 91,63,109,63);
  pen(3, 115,58,131,65,132,72,125,75,117,69,114,57,119,50,130,51,137,57);
  pen(3.2, 1,-4,12,36);
  pen(3, 32,30,7,17,21,5,39,-5,62,-10);
  a(35,0);
  pen(3, 58,2,66,21,64,25,61,23,63,19,78,22,75,5,80,1,87,5,92,22,106,21,88,2,101,-12,99,-31,92,-42,82,-39,81,-23,86,-10,97,-4,127,-9);
  pen(3, 117,23,113,6,117,1,126,6,134,23,131,1,142,17,150,20,155,4,165,1,177,9);
  pen(3.6, 119,31,121,34);
}

function coffee(b, sign) {
  b.box('teal', 4, -2, -8.05, 8, 5, 0.9);
  for (const y of [1.32, 1.91, 2.53]) {
    b.box('bronze', 4, y, -7.44, 7.6, 0.065, 0.36);
    for (let i = 0; i < 10; i++) {
      const x = (i < 4 ? 0.48 : 4.1) + i*0.31;
      b.lathe(['umber','ivory','honey'][i%3], x, -7.45, y+0.065, [[0.08,0],[0.08,0.19],[0.04,0.24],[0.04,0.32]], 6);
    }
  }
  sign(3.21, 2.22, -7.26, 2.86, 0.53, 'اسپرسو و کیک', 'Espresso · Cake', '#123e35', '#ffedca');
  b.box('stoneRose', 4.27, 0.34, -5.83, 5.5, 0.94, 1.04);
  for (let i = 0; i < 52; i++) b.box('bronze', 1.56+i*0.106, 0.36, -5.3, 0.041, 0.91, 0.055);
  b.box('goldLight', 4.27, 1.24, -5.27, 5.5, 0.04, 0.05);
  b.box('porcelain', 4.27, 1.28, -5.83, 5.65, 0.09, 1.2);
  b.box('iron', 3.65, 1.37, -5.96, 1.28, 0.55, 0.38);
  b.box('steel', 3.65, 1.38, -5.67, 1.27, 0.045, 0.42);
  b.box('cherry', 3.65, 1.73, -5.67, 1.32, 0.22, 0.48);
  for (const x of [3.31, 3.65, 3.99]) {
    b.disc('steel', x, -5.57, 1.64, 0.09, 0.09, 0.1, 9);
    b.rod('iron', [x,1.67,-5.55], [x-0.13,1.64,-5.31], 0.026);
    b.box('light', x, 1.82, -5.42, 0.18, 0.042, 0.02);
    for (const y of [1.425,1.95]) b.disc('white', x, -5.57, y, 0.065, 0.065, 0.091, 9);
  }
  b.disc('metal', 2.49, -5.87, 1.37, 0.16, 0.16, 0.38, 10);
  b.lathe('umber', 2.49, -5.87, 1.75, [[0.08,0],[0.17,0.15],[0.17,0.34]], 10);
  b.disc('iron', 2.49, -5.87, 2.09, 0.18, 0.18, 0.024, 10);
  b.box('clear', 5.81, 1.37, -5.78, 1.75, 0.63, 0.8);
  for (const y of [1.38, 1.68, 1.98]) {
    b.box('steel', 5.81, y, -5.78, 1.78, 0.026, 0.82);
    if (y < 1.9) for (const x of [5.28, 5.81, 6.34]) {
      b.disc(y < 1.5 ? 'earth' : 'stoneRose', x, -5.68, y+0.03, 0.2, 0.2, 0.126, 12);
      b.disc('ivory', x, -5.68, y+0.156, 0.204, 0.204, 0.024, 12);
      b.lathe('cherry', x, -5.68, y+0.18, [[0.03,0],[0.045,0.035],[0.028,0.066],[0.006,0.073]], 8);
    }
  }
}

function table(b, x, z) {
  b.disc('iron', x, z, 0.34, 0.29, 0.29, 0.05, 10);
  b.box('iron', x, 0.39, z, 0.08, 0.67, 0.08);
  b.box('earth', x, 1.04, z, 0.94, 0.068, 0.87);
  for (const s of sides) {
    const u = x + s*0.72;
    b.box('ivory', u, 0.76, z, 0.46, 0.065, 0.48);
    for (const j of sides) for (const k of sides)
      b.rod('earth', [u+j*0.22,0.34,z+k*0.23], [u+j*0.16,0.77,z+k*0.17], 0.023, 0.032, 5);
    for (let j = -2; j <= 2; j++)
      b.rod('ivory', [u+s*0.2,0.8,z+j*0.105], [u+s*0.27,1.28,z+j*0.12], 0.022, 0.03, 5);
    b.box('ivory', u+s*0.27, 1.25, z, 0.065, 0.086, 0.53);
    const a = x+s*0.27, c = z+s*0.13;
    b.disc('ivory', a, c, 1.109, 0.105, 0.105, 0.016, 9);
    b.disc('white', a, c, 1.125, 0.065, 0.065, 0.09, 9);
    b.disc('umber', a, c, 1.216, 0.057, 0.057, 0.002, 9);
    b.rod('white', [a,1.151,c+s*0.055], [a,1.17,c+s*0.099], 0.012, 0.01, 5);
    b.rod('white', [a,1.17,c+s*0.099], [a,1.196,c+s*0.055], 0.01, 0.012, 5);
  }
}

export function draw(b, sign) {
  b.box('carved', -4, -2, -10.15, 8, 18, 8.9);
  b.box('carved', -7.88, -2, -2.85, 0.24, 18, 5.7);
  b.box('carved', 4, 2.96, -8.05, 8, 13.04, 0.9);
  for (const [k,y] of [['porcelain',0.34], ['umber',2.92], ['metal',16.01]]) {
    b.floor(k, 0, -4.35, 16, 2.7, y, 2);
    b.floor(k, 4, -7.1, 8, 2.8, y, 2);
    b.quad(k, [-8,y,0], [4,y,0], [8,y,-3], [-8,y,-3], 7, 1.5);
  }
  elevation(b, frame(-2, 0, 1, 0), 12);
  elevation(b, frame(8, -5.75, 0, 1), 5.5);
  elevation(b, corner, 5);
  lettering(b);
  sign(-2.31, 3.61, 0.067, 4.4, 1.04, site.fa, site.name, '#77452c', '#fff4ce');
  sign(...corner(-1.64, 1.98, 0.046), 1.18, 0.55, 'خوش آمدید', 'Welcome to Karzin', '#163d33', '#ffffff', Math.atan2(3,4));
  // Right hinge, eight glazed lights; the leaf swings clear of the diagonal approach.
  b.wall('clear', [6.66,-1.95], [8.2,-1.95], 0.56, 2.1);
  for (const x of [6.66,7.43,8.2]) b.box('teal', x, 0.35, -1.95, 0.08, 2.37, 0.11);
  for (let i = 0; i <= 4; i++) b.box('teal', 7.43, i ? 0.56+i*0.52 : 0.35, -1.95, 1.6, i ? 0.077 : 0.27, 0.1);
  b.box('bronze', 8.17, 1.28, -1.87, 0.045, 0.41, 0.075);
  b.box('teal', -4, 0.34, -5.68, 7.7, 2.57, 0.04);
  for (let j = 0; j < 8; j++) b.box('bronze', -7.5+j, 1.45, -5.65, 0.025, 1.46, 0.025);
  b.box('cherry', -3.92, 0.35, -5.4, 7.52, 0.46, 0.64);
  b.box('cherry', -3.92, 0.8, -5.6, 7.52, 0.7, 0.17);
  for (let x = -7; x < 8; x += 1.26) {
    const z = x > 4 ? -5.12 : -2.86;
    b.box('earth', x, 2.72, z, 0.23, 0.2, 5.56);
    for (let j = -2; j <= 2; j++) b.box('goldLight', x, 2.75, z+j*1.14, 0.27, 0.13, 0.55);
    b.floor('light', x, z, 0.095, 5.42, 2.71);
    b.floor('lampPool', x, z, 3.1, 5.5, 0.354);
  }
  for (const [x,z] of tables) table(b, x, z);
  coffee(b, sign);
  // Square apron on Paydar Fard's gentle grade, below the level stone threshold.
  const tile = (x,z) => [x, 0.045+0.027*x-0.008*z, z];
  for (let z = -3; z < 5; z += 0.5) for (let x = z < 0 ? 4 : -8; x < 10; x += 0.5)
    b.quad('pavers', tile(x,z+0.49), tile(x+0.49,z+0.49), tile(x+0.49,z), tile(x,z));
  for (const [x,z,w,d] of beds) {
    b.box('carved', x, -1, z, 2*w, 1.16+x*0.027, 2*d);
    for (let i = -Math.max(w,d)+0.4; i < Math.max(w,d); i += 0.8)
      b.tree(x+(w>d ? i : 0), z+(w>d ? 0 : i), 1.28, 'hedge', 0.16+x*0.027);
    for (const s of sides) b.tree(x+s*w*0.62, z+s*d*0.51, 7.4+s, 'plane', 0.16+x*0.027);
  }
}
