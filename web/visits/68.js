// https://www.cafeyab.com/guide/cafe-nazdik-book — photos 5, 9, 11 and new 1–2: cup pin, joinery, books, deck.
// https://balad.ir/p/کافه-نزدیک-tehran-nei-iran-shahr_coffee-shop-5prsoqW9QaMKBy — cross-backs, parasol, cat counter.
// search.gz: Karim Khan pin; scene.pack: narrow south-side lot starting (1778,-1659).
// Different fit-outs combined; terrace brought forward to street grade, upper storeys and bar layout inferred.
const { cos, sin, PI } = Math;
const sides = [-1, 1];
const tables = [[-2.36,-6.14,0.31], [2.4,-5.95,-0.23], [-2.7,-9.22,-0.19], [2.55,-8.8,0.38],
  [-2.92,-13,0.08], [2.68,-13.1,-0.1], [-2.78,-15.58,-0.16], [2.84,-15.32,0.06]];

export const site = {
  name: 'Café Nazdik', fa: 'کافه نزدیک', kind: 'cafe',
  x: 1781, z: -1685, angle: PI - 0.06, arrival: [0.35, -2.35, 0.025], aim: [0.8, -11.2],
  caption: 'Follow the turquoise coffee pin from the timber terrace into the book café on Karim Khan.',
  aliases: 'Cafe Nazdik Ketab Nazdik Book Cafe Karim Khan Zand کافه نزدیک کتاب کریم خان زند',
  lots: [[-0.3,-15,4.7,11]],
  solids: [[-4.89,-15,0.11,11], [4.29,-15,0.11,11], [-0.3,-23.25,4.7,2.75],
    [-2.44,-11.2,2.44,0.16], [3.95,-11.2,0.42,0.16], [1,-17.65,2.72,0.48],
    [-3.23,-20.3,1.35,0.22], [-4.4,-7.55,0.36,3.35], [3.8,-7.55,0.36,3.35],
    [-2.52,-7.52,0.16,0.16], [3.15,-7.4,0.27,0.27], [-2.95,-4.18,1.85,0.07],
    [3.1,-4.18,1.1,0.07], ...tables.map(([x,z,a]) => [x,z,0.96,0.43+0.5*Math.abs(a)])],
};

// A cup seen from above inside a map marker, repeated in miniature on the black cat.
function pin(b, x, y, z, r) {
  const p = (u, v, d) => [x+r*u, y+r*v, z+d];
  for (const [k,s,d] of [['iron',1,0],['jade',0.91,0.008],['iron',0.64,0.016],['white',0.51,0.024],['iron',0.46,0.032]]) {
    if (s > 0.7) b.quad(k, p(-0.866*s,-0.5*s,d), p(-0.02*s,-1.84*s,d),
      p(0.02*s,-1.84*s,d), p(0.866*s,-0.5*s,d));
    const edge = i => p(s*cos(i*PI/12), s*sin(i*PI/12), d);
    for (let i = 1; i < 23; i += 2) b.quad(k, edge(0), edge(i), edge(i+1), edge(i+2));
  }
  b.box('iron', x+0.67*r, y-0.045*r, z+0.02, 0.28*r, 0.09*r, 0.014);
}

function table(b, x, z, angle) {
  const out = z > -11, c = cos(angle), s = sin(angle);
  b.lathe('iron', x, z, 0.14, [[0.28,0],[0.2,0.05],[0.045,0.14],[0.038,0.64],[0.21,0.69]], 8);
  if (out) {
    b.disc('iron', x, z, 0.83, 0.465, 0.465, 0.05, 16);
    b.disc('glass', x, z, 0.88, 0.423, 0.423, 0.008, 16);
  } else b.box('earth', x, 0.83, z, 0.98, 0.06, 0.87);
  for (const side of sides) {
    const p = (u,y,v) => [x+side*(0.71+u)*c-v*s, y, z+side*(0.71+u)*s+v*c];
    for (const d of sides) {
      b.rod('iron', p(-0.2,0.14,d*0.19), p(-0.15,0.58,d*0.16), 0.021, 0.024, 4);
      b.rod('iron', p(0.13,0.14,d*0.19), p(0.24,1.01,d*0.19), 0.022, 0.019, 4);
      b.rod('iron', p(0.18,0.61,d*0.19), p(0.23,0.98,-d*0.19), 0.017, 0.017, 4);
    }
    b.rod(out ? 'iron' : 'bronze', p(0.24,1,-0.23), p(0.24,1,0.23), 0.042, 0.042, 5);
    b.disc(out ? 'metal' : 'umber', x+side*c*0.71, z+side*s*0.71, 0.54, 0.23, 0.23, 0.055, 9);
  }
  b.disc('ivory', x+0.22, z, 0.89, 0.105, 0.105, 0.014, 10);
  b.disc(out ? 'jade' : 'white', x+0.22, z, 0.904, 0.06, 0.06, 0.09, 10);
  b.disc('umber', x+0.22, z, 0.994, 0.051, 0.051, 0.002, 10);
  b.box('ivory', x+0.29, 0.935, z, 0.05, 0.038, 0.02);
  if (!out) for (const d of sides) b.box('ivory', x-0.2+d*0.075, 0.89, z, 0.145, 0.026, 0.22);
}

function foliage(b, x, y, z, h) {
  for (let i = 0; i < 24; i++) {
    const a = i*2.4+x+z, t = h*(0.32+0.025*i), r = 0.32-0.008*i;
    const p = (u,v,w) => [x+u*cos(a)-w*sin(a), y+v*t, z+u*sin(a)+w*cos(a)];
    b.quad(i%5 ? 'leaf' : 'teal', p(0,0,0), p(r,0.72,-0.085), p(r+0.18,1,0), p(r,0.65,0.085));
  }
}

function terrace(b) {
  b.box('umber', -0.3, -0.3, -7.6, 9.4, 0.42, 7.2);
  for (let i = 0; i < 40; i++) b.floor(i%4 ? 'bronze' : 'cast', -0.3, -4.09-i*0.18, 9.36, 0.17, 0.14);
  for (const x of [-4.4,3.8]) {
    const side = x < 0 ? -4.765 : 4.165;
    for (let j = 0; j < 17; j++) for (let i = 0; i < 16; i++) {
      const z = -4.12-i*0.41-j%2*0.205;
      b.wall((i*3+j)%19 ? 'ivory' : 'white', [side,z], [side,z-0.397], 0.65+j*0.17, 0.157);
    }
    b.box('earth', x, 0.14, -7.55, 0.67, 0.49, 6.6);
    b.box('brick', x, 0.55, -7.55, 0.72, 0.09, 6.68);
    for (let i = 0; i < 10; i++) foliage(b, x, 0.62, -4.65-i*0.63, 0.85+0.9*cos(i*5+x)**2);
  }
  for (const [x,w] of [[-2.95,3.7],[3.1,2.2]]) {
    for (const y of [0.2,1.02]) b.box('teal', x, y, -4.18, w, 0.07, 0.1);
    for (let i = 0; i <= 12; i++) b.box('teal', x+w*(i/12-0.5), 0.14, -4.18, 0.042, 0.9, 0.05);
  }
  // Eight sewn gores, a café heater and a sagging string of bulbs above the deck.
  b.rod('umber', [-2.52,0.14,-7.52], [-2.52,3.25,-7.52], 0.05);
  const tip = (i,h,r=1.93) => [-2.52+r*cos(i*PI/4),h,-7.52+r*sin(i*PI/4)];
  for (let i = 0; i < 8; i++) {
    b.quad(i%2 ? 'honey' : 'orange', tip(i,3.22,0.04), tip(i,2.53), tip(i+1,2.53), tip(i+1,3.22,0.04));
    b.quad('honey', tip(i,2.53), tip(i+1,2.53), tip(i+1,2.41), tip(i,2.41));
    b.rod('umber', [-2.52,3.2,-7.52], tip(i,2.52), 0.025, 0.017, 4);
  }
  b.lathe('iron', 3.15, -7.4, 0.14, [[0.27,0],[0.24,0.76],[0.07,0.82],[0.07,1.65],
    [0.19,1.68],[0.19,1.97],[0.42,2],[0.13,2.09],[0.01,2.1]], 12);
  b.disc('goldLight', 3.15, -7.4, 1.89, 0.194, 0.194, 0.14, 12);
  for (let i = 0; i < 8; i++)
    b.box('iron', 3.15+0.2*cos(i*PI/4), 1.82, -7.4+0.2*sin(i*PI/4), 0.018, 0.3, 0.018);
  const wire = i => [-0.3+i*0.91, 2.48+i*i*0.018, -9.83];
  for (let i = -5; i < 5; i++) {
    b.rod('iron', wire(i), wire(i+1), 0.014, 0.014, 4);
    const [x,y,z] = wire(i);
    if (i > -5) b.lathe('light', x, z, y, [[0.018,0],[0.065,-0.1],[0.01,-0.17]], 6);
  }
  b.rod('earth', [3.8,0.62,-10.26], [3.8,2.19,-10.26], 0.06, 0.035);
  b.lathe('leaf', 3.8, -10.26, 2.21, [[0.08,-0.46],[0.44,-0.26],[0.54,0.06],[0.4,0.35],[0.01,0.51]], 12, 1, 0.14);
  b.floor('lampPool', 0, -9.3, 7, 4, 0.153);
}

function frontage(b, sign) {
  for (const [x,w] of [[-4.55,0.5],[-0.59,1.02],[3.91,0.62]]) b.box('carved', x, -0.4, -11.2, w, 3.4, 0.32);
  b.box('carved', -0.3, 2.93, -11.2, 9.4, 0.68, 0.36);
  for (const [x,w,y] of [[-2.7,3.24,0.94],[1.76,3.68,0.14]]) {
    const glassBase = x < 0 ? y : 2.42;
    b.wall('clear', [x-w/2,-11.2], [x+w/2,-11.2], glassBase, 2.92-glassBase);
    for (const h of [2.36,2.84]) b.box('teal', x, h, -11.19, w, 0.12, 0.22);
    for (let i = -2; i <= 2; i++) {
      const base = Math.abs(i) === 2 ? y : glassBase;
      b.box('teal', x+i*w/4, base, -11.2, 0.105, 2.92-base, 0.23);
    }
  }
  b.box('carved', -2.7, -0.4, -11.2, 3.24, 1.35, 0.34);
  b.box('teal', -2.7, 0.93, -11.16, 3.36, 0.11, 0.36);
  b.box('brick', -2.7, 0.78, -10.87, 3.18, 0.24, 0.33);
  for (let i = -2; i <= 2; i++) foliage(b, -2.7+i*0.57, 1, -10.88, 0.39);
  pin(b, -0.59, 2.08, -11.02, 0.4);
  sign(-0.59, 1.1, -11.01, 0.64, 0.42, 'کتاب', 'Book', '#16151b', '#fffdf5');
  sign(1.76, 3.27, -10.99, 3.46, 0.64, site.fa, site.name, '#105853', '#fff2cd');
  b.box('carved', -0.3, 3.6, -18.5, 9.4, 12.35, 15);
  for (const y of [3.6,7.6,11.6]) {
    b.box('ivory', -0.3, y, -10.9, 9.46, 0.19, 0.66);
    for (const x of [-3.3,-0.3,2.7]) {
      b.box('glass', x, y+0.63, -10.98, 2.46, 2.48, 0.12);
      for (let i = -6; i <= 6; i++) b.wall('steel', [x+i*0.2,-10.84], [x+i*0.2+0.038,-10.84], y+0.62, 2.5);
      b.box('ivory', x, y+1.63, -10.83, 2.5, 0.08, 0.09);
    }
  }
  for (const x of [-3.64,-2.36]) {
    b.box('white', x, 3.83, -10.7, 1.13, 0.68, 0.51);
    const fan = i => [x-0.12+0.275*cos(i*PI/8),4.17+0.275*sin(i*PI/8),-10.43];
    for (let i = 1; i < 15; i += 2) b.quad('metal', fan(0), fan(i), fan(i+1), fan(i+2));
    for (let i = 0; i < 8; i++) b.rod('steel', fan(i), fan(i+8), 0.017, 0.017, 4);
    for (let j = 0; j < 5; j++) b.box('steel', x+0.32, 4+j*0.071, -10.44, 0.27, 0.03, 0.025);
  }
}

function bar(b, sign) {
  b.box('carved', 1, 0.14, -17.65, 5.26, 0.94, 0.84);
  b.box('umber', 1, 1.08, -17.65, 5.44, 0.1, 0.96);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 15; j++) {
    const x = -1.6+j*0.335+i%2*0.16;
    b.wall((i+j)%7 ? 'ivory' : 'stoneRose', [x,-17.217], [x+0.32,-17.217], 0.16+i*0.114, 0.101);
  }
  b.box('jade', 2.71, 0.16, -17.19, 1.34, 0.91, 0.04);
  b.quad('slate', [2.39,0.16,-17.16], [2.99,0.16,-17.16], [2.89,0.87,-17.16], [2.53,0.87,-17.16]);
  for (const d of sides) {
    b.rod('slate', [2.71+d*0.13,0.85,-17.17], [2.71+d*0.19,1,-17.17], 0.073, 0.005, 5);
    b.box('ivory', 2.71+d*0.066, 0.766, -17.15, 0.021, 0.029, 0.018);
  }
  pin(b, 2.71, 0.54, -17.15, 0.124);
  // Two-group espresso machine, drip tray, portafilters and bean hopper.
  b.box('steel', 0.95, 1.18, -17.68, 1.12, 0.07, 0.65);
  b.box('iron', 0.95, 1.25, -17.86, 1.08, 0.46, 0.28);
  b.box('cherry', 0.95, 1.55, -17.68, 1.14, 0.23, 0.63);
  for (const x of [0.69,1.21]) {
    b.disc('steel', x, -17.48, 1.47, 0.09, 0.09, 0.09, 10);
    b.rod('iron', [x,1.49,-17.44], [x+0.15,1.46,-17.24], 0.027);
    b.disc('white', x, -17.48, 1.25, 0.066, 0.066, 0.09, 9);
    b.box('light', x, 1.63, -17.351, 0.21, 0.046, 0.024);
  }
  b.box('iron', 0, 1.18, -17.7, 0.28, 0.48, 0.35);
  b.lathe('umber', 0, -17.7, 1.66, [[0.075,0],[0.17,0.16],[0.17,0.36],[0.01,0.37]], 10);
  b.lathe('brick', -1.22, -17.68, 1.18, [[0.1,0],[0.15,0.24],[0.17,0.27]], 9);
  foliage(b, -1.22, 1.4, -17.68, 0.5);
  sign(0.94, 2.6, -20.46, 2.86, 0.8, 'اسپرسو  ·  لاته', 'Espresso  ·  Latte', '#252526', '#ffdfab');
}

export function draw(b, sign) {
  terrace(b);
  frontage(b, sign);
  b.box('carved', -0.3, -2, -23.25, 9.4, 5.61, 5.5);
  for (let i = 0; i < 22; i++) for (let j = 0; j < 19; j++) {
    const x = -4.73+i*0.39+j%2*0.195;
    b.wall((i+j*7)%8 ? 'stoneRose' : 'brick', [x,-20.49], [x+0.374,-20.49], 0.19+j*0.176, 0.162);
  }
  for (const x of [-4.89,4.29]) b.box('carved', x, -2, -15, 0.22, 5.64, 22);
  b.box('stoneRose', -0.3, -1, -15.85, 9.34, 1.12, 9.3);
  for (let i = 0; i < 18; i++) for (let j = 0; j < 18; j++)
    b.floor(['earth','bronze','brick','cast','earth'][(i*3+j*j)%5], -4.55+i*0.5, -11.46-j*0.516, 0.487, 0.502, 0.14);
  b.floor('earth', -0.3, -15.85, 9.4, 9.3, 3.59);
  b.rod('steel', [-0.95,3.29,-11.31], [-0.95,3.29,-20.5], 0.164, 0.164, 10);
  for (const z of [-13,-15.5,-17.65,-19.8]) {
    b.box('iron', -0.3, 3.42, z, 9.2, 0.18, 0.12);
    for (const x of [-2.77,2.73]) {
      b.rod('iron', [x,2.67,z], [x,3.46,z], 0.017, 0.017, 4);
      b.lathe('bronze', x, z, 2.44, [[0.24,0],[0.12,0.18],[0.03,0.24]], 9);
      b.disc('light', x, z, 2.425, 0.216, 0.216, 0.022, 9);
      b.floor('lampPool', x, z, 3.5, 3.5, 0.155);
    }
  }
  for (let i = 0; i < 8; i++) {
    const z = -12.35-i%4*1.11, y = 1.04+Math.floor(i/4)*0.94;
    b.box(['cherry','bronze','earth'][i%3], 4.12, y, z, 0.1, 0.84, 0.97);
    b.box('glass', 4.06, y+0.07, z, 0.04, 0.7, 0.83);
  }
  for (const x of [-4.56,-1.9]) b.box('earth', x, 0.14, -20.3, 0.09, 2.5, 0.41);
  for (let j = 0; j < 5; j++) {
    const y = 0.27+j*0.47;
    b.box('bronze', -3.23, y, -20.3, 2.68, 0.05, 0.4);
    for (let i = 0; i < 17; i++) if ((i+j*3)%11 < 8)
      b.box(['ivory','stoneRose','brick','teal','bronze'][(i*7+j)%5], -4.42+i*0.146, y+0.05, -20.3, 0.135, 0.26+0.1*cos(i+j)**2, 0.27);
  }
  for (const t of tables) table(b, ...t);
  bar(b, sign);
}
