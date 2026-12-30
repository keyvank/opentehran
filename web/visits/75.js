// https://maps.app.goo.gl/TcT7C61G2pFUP3AYA — Raees Coffee, Fajr (Jam) St.
// https://raeescoffee.com/branches/jam/ — photos 1–4: chairs, fins, art wall, glazed lobby;
// Jam-140031: espresso service. Original motifs; rear bar and neighbouring bays inferred.
// OpenTehran search.gz pin in the 7 m shared shell, parallel to Jam in scene.pack (5,-7).
const sides = [-1, 1];
const wings = [[-6.7, 7.8], [13.3, 21]];
export const site = {
  name: 'Raees Coffee · Jam', fa: 'کافه رئیس جم', kind: 'cafe',
  x: 2069, z: -2396, angle: Math.atan2(-44, 9), level: true,
  arrival: [0.18, 7.5, 0.145], aim: [0, 1.4],
  caption: 'The original Raees, opened in 2001 at 44 Jam Street. Look for the top hat above the open front.',
  aliases: 'Café Raees Cafe Raees Reis Raees Coffee Fajr Motahari کافه رئیس کافه رییس قهوه رئیس فجر مطهری',
  lots: [[6.5, -2.8, 17.3, 5]],
  solids: [...wings.map(([x, w]) => [x, -2.8, w/2, 5.1]), [0, -6.5, 2.8, 1.5],
    ...sides.flatMap(s => [[s*1.77, -1.35, 1.03, 3.65], [s*2.35, 3.52, 0.79, 0.32]])],
};

function frontage(b) {
  for (const [x, w] of wings) b.box('stoneRose', x, -2.4, -2.8, w, 5.74, 10.2);
  b.box('carved', 6.6, 3.34, -2.8, 34.4, 3.77, 10.2);
  b.box('stoneRose', 6.6, 7.11, -2.8, 34.6, 0.21, 10.5);
  for (let j = 0; j < 10; j++) {
    const x = -8.9 + 3.44*j;
    b.box('umber', x, 5.03, 2.31, 2.06, 1.59, 0.09);
    for (const s of sides) b.wall('glass', [x+s*0.04, 2.37], [x+s*0.95, 2.37], 5.11, 1.43);
    b.box('ivory', x, 4.98, 2.35, 2.26, 0.11, 0.32);
  }
  for (const x of [-8.65, -4.76, 4.57, 8.07, 11.57, 15.07, 18.57, 22.07]) {
    const y = x*0.054;
    b.box('patina', x, y-0.7, 2.31, 3.26, 3.8, 0.12);
    b.wall(x < 0 ? 'bronze' : 'glass', [x-1.52, 2.39], [x+1.52, 2.39], y-0.4, 3.17);
    if (x < 0) for (let i = 0; i < 17; i++) b.wall('earth', [x-1.52, 2.4], [x+1.52, 2.4], y+i*0.16, 0.02);
    else for (const s of sides) b.box('steel', x+0.58*s, y-0.2, 2.4, 0.057, 3, 0.05);
    b.box('umber', x, y+2.76, 2.47, 3.33, 0.4, 0.46);
  }
  b.box('iron', 0, 3, 2.39, 5.64, 1.94, 0.29);
  b.floor('iron', 0, 2.36, 5.64, 0.37, 3);
  for (let i = -15; i <= 15; i++) b.box('slate', i*0.182, 3.38, 2.59, 0.092, 1.59, 0.27);
  for (const y of [3.01, 3.38, 4.94]) b.box('metal', 0, y, 2.54, 5.68, 0.047, 0.42);
}

// Front-facing, enamel-ringed roundel and a little white top-hatted profile.
function badge(b, sign) {
  const p = (x, y, z = 2.84) => [x, 4.17+y, z];
  const radial = (r, t, z) => p(r*Math.cos(t), r*Math.sin(t), z);
  for (let i = 0; i < 36; i++) {
    const t = i*Math.PI/18, u = t+Math.PI/18;
    for (const [key, a, r, z] of [['iron',0.71,0.71,2.7], ['fluorescent',0.71,0.68,2.81],
      ['teal',0.68,0.52,2.81], ['white',0.52,0.5,2.81], ['iron',0.5,0,2.81]])
      b.quad(key, radial(a,t,z), radial(a,u,z), radial(r,u,2.81), radial(r,t,2.81));
  }
  b.quad('fluorescent', p(-0.1,0.26), p(0.09,0.29), p(0.068,0.44), p(-0.14,0.41));
  const stroke = (...points) => points.slice(1).forEach((a,i) =>
    b.rod('fluorescent', p(...points[i]), p(...a), 0.013, 0.013, 5));
  stroke([-0.15,0.24],[0.145,0.29]);
  stroke([-0.07,0.25],[-0.06,0.15],[0.04,0.1],[0.09,0.12],[0.09,0.17],[0.125,0.18],[0.075,0.27]);
  stroke([-0.28,0],[-0.22,0.07],[-0.08,0.14],[-0.06,0.01],[0.02,0.09],[0.11,0.02],[0.09,0.12],[0.25,0]);
  sign(0, 3.99, 2.845, 0.77, 0.28, 'رئیس', 'RAEES', '#202224', '#fffdf5');
  sign(0, 3.21, 2.56, 2.05, 0.33, 'کافه رئیس جم', 'RAEES COFFEE  ·  JAM', '#112824', '#fff6db');
}

function gallery(b, s) {
  b.box('ivory', s*2.69, 0.25, -2.8, 0.22, 3.09, 10.2);
  b.box('patina', s*2.56, 0.25, -2.51, 0.06, 1.12, 9.6);
  b.box('earth', s*2.52, 1.37, -2.51, 0.12, 0.06, 9.6);
  for (let j = 0; j < 12; j++) {
    const z = 1.87-0.8*j;
    b.box('metal', s*2.52, 0.32, z, 0.035, 0.98, 0.73);
    b.wall('patina', [s*2.49,z-0.34], [s*2.49,z+0.34], 0.36, 0.9);
  }
  for (const z of [0.78,-3.14]) {
    b.box('earth', 2.31*s, 0.68, z, 0.45, 0.074, 2.88);
    for (const d of sides) b.box('iron', 2.27*s, 0.26, z+1.1*d, 0.31, 0.42, 0.06);
  }
  // Staggered pop-art cards: espresso cups and the gentleman in the roundel.
  for (let i = 0; i < 8; i++) {
    const z = 1.77-i*0.86, y = 2.16+0.21*Math.sin(i*4+s), x = s*2.53;
    const pt = (u, v) => [x-0.02*s, y+v, z+u];
    b.box('umber', x+0.03*s, y-0.32, z, 0.06, 0.64, 0.62);
    b.wall(['cherry','teal','honey','azure','red'][i%5], [x-0.007*s,z-0.3], [x-0.007*s,z+0.3], y-0.31, 0.62);
    if ((i+s+1)%3) {
      b.quad('iron', pt(-0.25,-0.307), pt(0.25,-0.307), pt(0.12,-0.087), pt(-0.12,-0.087));
      b.quad('ivory', pt(0,-0.17), pt(0.13,-0.03), pt(0.09,0.11), pt(-0.12,0.08));
      b.quad('slate', pt(-0.1,0.08), pt(0.08,0.1), pt(0.08,0.25), pt(-0.14,0.22));
      b.rod('iron', pt(-0.18,0.07), pt(0.17,0.11), 0.018, 0.018, 5);
      continue;
    }
    b.quad('ivory', pt(-0.09,-0.13), pt(0.09,-0.13), pt(0.16,0.06), pt(-0.16,0.06));
    b.quad('iron', pt(-0.2,-0.16), pt(0.2,-0.16), pt(0.16,-0.13), pt(-0.16,-0.13));
    for (const d of sides) b.rod('goldLight', pt(d*0.04,0.1), pt(d*0.07,0.23), 0.013, 0.004, 4);
  }
  b.box('iron', 1.82*s, 3.25, -1.42, 0.045, 0.08, 7.42);
  for (const z of [1.6, 0, -2.34, -4.22]) {
    b.rod('iron', [1.82*s,3.28,z], [1.96*s,3.04,z], 0.065, 0.09, 8);
    b.disc('light', 1.96*s, z, 3.018, 0.079, 0.076, 0.033, 8);
    b.wall('lampPool', [2.48*s,z-1], [2.48*s,z+1], 1.41, 1.79);
  }
}

function lobby(b) {
  b.box('ivory', 0, 2.66, -0.83, 5.16, 0.68, 0.15);
  b.box('iron', 0, 2.56, -0.83, 5.17, 0.1, 0.15);
  for (const s of sides) {
    b.wall('clear', [0.8*s,-0.83], [2.52*s,-0.83], 0.27, 2.29);
    for (const x of [0.79, 2.51]) b.box('iron', x*s, 0.26, -0.83, 0.115, 2.3, 0.15);
    b.box('iron', 1.65*s, 0.26, -0.83, 1.72, 0.12, 0.15);
    b.box('earth', 1.52*s, 2.82, -0.71, 1.72, 0.045, 0.27);
    for (const d of sides) b.box('earth', 1.52*s+d*0.57, 2.67, -0.77, 0.05, 0.16, 0.14);
    for (let j = 0; j < 6; j++) {
      const x = s*(0.89+0.21*j+(j>2 ? 0.22 : 0));
      b.box('iron', x, 2.865, -0.7, 0.165, 0.27, 0.12);
      b.box(['honey','red','jade','plum'][j%4], x, 2.9, -0.63, 0.13, 0.072, 0.025);
      b.box('ivory', x, 3.045, -0.63, 0.075, 0.025, 0.022);
    }
  }
  // The split-light door is swung in alongside the right-hand seats.
  b.wall('clear', [0.78,-0.83], [0.78,-2.19], 0.28, 2.27);
  for (const y of [0.28,1.3,2.44]) b.box('iron', 0.78, y, -1.51, 0.09, 0.11, 1.36);
  b.box('iron', 0.78, 0.28, -2.19, 0.09, 2.27, 0.09);
  b.ball('bronze', 0.69, 1.36, -2.1, 0.065, 0.06, 0.06, 6);
}

function espresso(b, x, z, y) {
  b.disc('jade', x, z, y, 0.103, 0.103, 0.016, 12);
  b.lathe('jade', x, z, y, [[0.033,0.016],[0.055,0.041],[0.064,0.094]], 12);
  b.ring('white', x, z, y+0.094, 0.064, 0.064, 0.008, 12);
  b.disc('earth', x, z, y+0.084, 0.057, 0.057, 0.008, 12);
  b.ring('bronze', x, z, y+0.093, 0.055, 0.055, 0.008, 12);
  for (const d of sides) b.rod('jade', [x-0.051,y+0.06+d*0.023,z], [x-0.091,y+0.06,z], 0.008, 0.009, 5);
}

function table(b, s, z, color) {
  const x = 1.71*s, a = 1.07*s;
  b.lathe('iron', x, z, 0.26, [[0.12,0.04],[0.052,0.15],[0.037,0.61],[0.12,0.69]], 8);
  for (const d of sides) for (const f of sides) {
    b.rod('iron', [x,0.41,z], [x+d*0.18,0.26,z+f*0.18], 0.035, 0.016, 5);
    b.rod('iron', [a+d*0.187,0.26,z+f*0.18], [a+d*0.144,0.7,z+f*0.13], 0.016, 0.012, 5);
  }
  b.box('glass', x, 0.946, z, 0.7, 0.056, 0.75);
  for (let j = -2; j <= 2; j++) {
    const vein = (k,w) => [x+j*0.125+0.011*k+0.027*Math.sin(j+2*k)+w,1.004,z+0.125*k];
    for (let k = -3; k < 3; k++) {
      const w = j ? 0.025 : 0.008;
      b.quad(j ? 'teal' : 'steel', vein(k,0), vein(k,w), vein(k+1,w), vein(k+1,0));
    }
  }
  b.ring('iron', a, z, 0.48, 0.224, 0.22, 0.018, 12);
  b.disc(color, a, z, 0.69, 0.223, 0.223, 0.047, 12);
  for (const d of sides) b.rod('iron', [a-s*0.14,0.68,z+d*0.15], [a-s*0.19,1.15,z+d*0.21], 0.015);
  const p = (t,y) => [a-s*(0.26-0.07*t*t), y, z+t*0.21];
  for (let i = -2; i < 2; i++) b.quad(color, p(i/2,1.02), p((i+1)/2,1.02), p((i+1)/2,1.15), p(i/2,1.15));
  espresso(b, x-s*0.11, z+0.08, 1.005);
  b.box('bronze', x+s*0.2, 1.005, z-0.18, 0.129, 0.19, 0.06);
  b.box('ivory', x+s*0.2, 1.053, z-0.145, 0.095, 0.09, 0.012);
}

function counter(b, sign) {
  b.box('teal', 0, -2, -7.52, 5.2, 5.34, 0.76);
  b.box('umber', 0, 0.26, -5.56, 5.16, 0.92, 0.98);
  for (let i = -18; i <= 18; i++) b.box('earth', i*0.14, 0.29, -5.05, 0.091, 0.89, 0.088);
  b.box('goldLight', 0, 1.14, -5, 5.04, 0.026, 0.06);
  b.box('ivory', 0, 1.18, -5.53, 5.16, 0.08, 1.15);
  sign(0, 2.51, -7.11, 3.1, 0.84, 'اسپرسو  ·  کاپوچینو  ·  لاته', 'ESPRESSO  /  CAPPUCCINO  /  LATTE', '#1d2624', '#ffe8c7');
  for (const x of [-1.76, 0, 1.76]) {
    b.rod('iron', [x,3.34,-5.51], [x,2.79,-5.51], 0.014);
    b.lathe('bronze', x, -5.51, 2.54, [[0.25,0],[0.12,0.18],[0.05,0.25],[0,0.26]], 12);
    b.ball('goldLight', x, 2.54, -5.51, 0.13, 0.075, 0.13, 8);
  }
  b.box('steel', -0.77, 1.26, -5.49, 1.23, 0.075, 0.68);
  b.box('red', -0.77, 1.33, -5.63, 1.18, 0.41, 0.36);
  b.box('cherry', -0.77, 1.59, -5.44, 1.22, 0.18, 0.54);
  for (const x of [-1.04,-0.5]) {
    b.disc('steel', x, -5.29, 1.5, 0.082, 0.08, 0.1, 8);
    b.rod('iron', [x,1.53,-5.29], [x+0.17,1.52,-5.14], 0.021);
    b.disc('white', x, -5.28, 1.335, 0.06, 0.06, 0.095, 9);
    b.box('light', x, 1.66, -5.16, 0.2, 0.044, 0.025);
  }
  for (let i = 0; i < 6; i++) b.disc('white', -1.2+i*0.17, -5.48, 1.77, 0.066, 0.066, 0.1, 8);
  b.box('iron', -1.78, 1.26, -5.57, 0.32, 0.49, 0.41);
  b.lathe('umber', -1.78, -5.57, 1.75, [[0.09,0],[0.17,0.12],[0.17,0.29]], 10);
  b.disc('metal', -1.78, -5.57, 2.04, 0.18, 0.18, 0.04, 10);
  espresso(b, 0.35, -5.2, 1.26);
  b.box('clear', 1.57, 1.26, -5.46, 1.38, 0.59, 0.63);
  for (const y of [1.28,1.56,1.84]) {
    b.box('steel', 1.57, y, -5.46, 1.4, 0.027, 0.65);
    if (y < 1.8) for (let i = 0; i < 4; i++) {
      const x = 1.1+i*0.31;
      b.disc(i%2 ? 'earth' : 'bronze', x, -5.4, y+0.027, 0.128, 0.124, 0.105, 10);
      b.disc(y > 1.5 ? 'ivory' : 'honey', x, -5.4, y+0.132, 0.13, 0.125, 0.025, 10);
    }
  }
}

export function draw(b, sign) {
  frontage(b);
  badge(b, sign);
  b.box('carved', 0, -2.1, -2.75, 5.6, 2.36, 10.3);
  b.box('carved', 0, -0.45, 2.57, 3.04, 0.595, 0.35);
  for (let i = -6; i <= 6; i++) b.floor('metal', i*0.39, -2.49, 0.011, 9.78, 0.265);
  b.floor('cast', 0, -2.8, 5.6, 10.2, 3.34, 1.2);
  for (let i = -10; i <= 10; i++) b.floor('earth', i*0.235, -2.8, 0.017, 10.2, 3.332);
  for (const s of sides) {
    gallery(b, s);
    for (const [z,k] of [[1.52,'teal'],[0.01,'honey'],[-2.36,'iron'],[-3.86,'honey']])
      table(b, s, z, s < 0 && z > 0 ? 'iron' : k);
    b.box('iron', 2.35*s, -0.6, 3.52, 1.58, 1.12, 0.64);
    for (let i = 0; i < 13; i++) {
      const x = s*(1.68+0.113*i), y = 0.68+0.023*i+0.09*Math.cos(4*i);
      b.rod('earth', [x,0.5,3.52], [x+s*0.13,y+0.28,3.46], 0.021, 0.006, 4);
      for (const d of sides) b.quad(i%3 ? 'leaf' : 'teal', [x,0.51,3.52], [x+0.15,y-0.08,3.52+d*0.22],
        [x-0.07,y+0.32,3.52+d*0.24], [x-0.16,y,3.52+d*0.11]);
    }
  }
  lobby(b);
  counter(b, sign);
}
