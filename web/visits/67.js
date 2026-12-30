// https://balad.ir/p/44brcjs59QyvfS/gallery — corner, bent fascia, street windows, brick soffit and coffee bar.
// https://www.cafeyab.com/guide/cafetype — Remington wall, leather booths, reading lamps and Braille menu.
// Iranshahr × Kalantari: keep the mapped door pin; fit the café into the NW scene.pack shell.
// Room depths, equipment layout, upper offices and the relief lettering are interpretations.
const sides = [-1, 1];
const tables = [[-12.65, -4.45, 'teal'], [-17.4, -4.45, 'red'], [-9.15, -8.55, 'ivory'],
  [-17.45, -8.2], [-17.45, -12.05]];
const corner = (u, v) => [-8.6 + (u + v) * Math.SQRT1_2, -3.8 + (v - u) * Math.SQRT1_2];

export const site = {
  name: 'Type Café', fa: 'کافه تایپ', kind: 'cafe', x: 1729, z: -1457, angle: -0.04,
  arrival: [-3.45, -0.93, 0.168], aim: [-8.6, -3.8],
  caption: 'Iranshahr at Kalantari · Vintage typewriters, brass reading lamps and a Braille menu.',
  aliases: 'Cafe Type Type Cafe Cafetype Iranshahr Kalantari کافه تایپ ایرانشهر کلانتری',
  lots: [[-18.6, -16.8, 11.6, 14.5]],
  solids: [[-18.5, -22.9, 11.1, 7.9], [-24.7, -12, 4.9, 3], [-19.68, -8.8, 0.12, 6.2],
    [-14.75, -2.55, 5.15, 0.31], [-7.35, -9.95, 0.31, 5.15], [-10.66, -1.55, 0.58, 0.22],
    ...sides.map(s => [...corner(s * 1.32, 0.15), 0.34, 0.34]), [-7.97, -5.2, 0.11, 0.76],
    [-11.4, -11.98, 3.9, 0.58], [-11.4, -14.65, 3.9, 0.35],
    ...tables.map(([x, z]) => [x, z, 1.14, 1.08])],
};

function shell(b) {
  // The host building steps back on Kalantari. Leave the corner open below its projecting first floor.
  b.box('carved', -18.5, -2, -22.9, 22.2, 20, 15.8);
  b.box('carved', -24.7, -2, -12, 9.8, 20, 6);
  b.box('porcelain', -19.68, -2, -8.8, 0.24, 6.52, 12.4);
  b.box('carved', -13.6, 4.52, -8.8, 13.4, 13.48, 13.4);
  for (const y of [5.45, 8.53, 11.61, 14.69]) {
    for (let i = 0; i < 10; i++) {
      b.box('glass', -28.2 + i * 2.24, y, i < 4 ? -9 : -2.1, 1.93, 2.18, 0.08);
      b.box('glass', i < 5 ? -7.4 : -6.9, y, -28.25 + i * 2.75, 0.08, 2.18, 2.35);
    }
    b.box('steel', -13.6, y + 1.75, -2.03, 13.4, 0.085, 0.09);
    b.box('steel', -6.83, y + 1.75, -8.8, 0.09, 0.085, 13.4);
  }
  b.box('brick', -13.6, -2, -10, 12.4, 2.32, 10);
  b.quad('brick', [-19.8,0.32,-5], [-19.8,0.32,-2.6], [-9.8,0.32,-2.6], [-7.4,0.32,-5]);
  b.floor('stoneRose', -13.6, -8.8, 13.4, 13.4, 4.51);
  for (let i = 0; i < 15; i++) b.box('iron', -19.55 + i * 0.88, 4.39, -8.8, 0.075, 0.13, 13.4);
  for (let j = 0; j < 66; j++) b.floor('bronze', -13.6, -15.32 + j * 0.2, 13.4, 0.014, 4.5);
}

// Both elevations share the same black joinery. Distances run away from the clipped corner.
function windows(b, east) {
  const p = (u, d) => east ? [-7.4 + d, -5 - u] : [-9.8 - u, -2.6 + d];
  const box = (k, u, y, d, w, h, t) => {
    const [x, z] = p(u, d);
    b.box(k, x, y, z, east ? t : w, h, east ? w : t);
  };
  box('metal', 5, -2, 0, 10, 2.37, 0.44);
  box('iron', 5, 0.37, 0, 10, 0.6, 0.22);
  box('iron', 5, 3.35, 0.32, 10, 0.73, 0.12);
  for (const u of [0,4,8]) box('iron', u, 3.96, 0.17, 0.07, 0.54, 0.29);
  for (const y of [0.94, 1.92, 2.91, 4.32]) box('iron', 5, y, 0, 10, 0.085, 0.18);
  for (let i = 0; i <= 5; i++) box('iron', i * 2, 0.32, 0, i % 2 ? 0.088 : 0.21, 4.18, 0.2);
  for (let i = 0; i < 5; i++) {
    const u = 2 * i + 1;
    box('metal', u, 0.48, 0.108, 1.69, 0.35, 0.04);
    box('iron', u, 0.51, 0.129, 1.61, 0.29, 0.024);
    if (east && i === 3) {
      // The service window opens onto Iranshahr beside the espresso bar.
      box('bronze', u, 1.24, 0.12, 1.97, 0.1, 0.6);
      box('iron', u, 2.91, 0.28, 1.31, 0.22, 0.54);
      box('red', u, 2.94, 0.56, 1.21, 0.16, 0.034);
      b.wall('clear', p(u-1,0), p(u+1,0), 1.98, 2.46);
    } else b.wall(east && !i ? 'iron' : 'clear', p(u-1,0), p(u+1,0), 0.97, 3.47);
    for (const s of sides) for (let j = 0; j < 4; j++) {
      const a = u + s * (0.73 + j * 0.054);
      b.wall(j % 2 ? 'ivory' : 'porcelain', p(a, -0.13), p(a + s * 0.054, -0.17), 0.98, 2.77);
    }
    box('iron', u, 0.28, 0.27, 1.8, 0.2, 0.24);
    for (let j = 0; j < 6; j++) {
      const [x, z] = p(u - 0.76 + j * 0.304, 0.29);
      b.lathe('leaf', x, z, 0.47, [[0.14,0],[0.22,0.15],[0,0.28 + j % 3 * 0.05]], 6, 1, 0.24);
    }
  }
}

function entrance(b, sign) {
  const panel = (k, l, r, v, y, h) => b.wall(k, corner(l,v), corner(r,v), y, h);
  const pt = (u, y, v) => { const [x,z] = corner(u,v); return [x,y,z]; };
  for (let i = 0; i < 3; i++) {
    const y = 0.32 - i * 0.1, v = i * 0.31;
    panel('metal', -1.7, 1.7, v, -2, y + 2);
    if (i) b.quad('steel', pt(-1.7,y,v), pt(1.7,y,v), pt(1.7,y,v-0.31), pt(-1.7,y,v-0.31));
  }
  panel('clear', -1.7, 1.7, 0, 2.97, 1.51);
  panel('iron', -1.7, 1.7, 0, 2.85, 0.12);
  for (const s of sides) {
    panel('iron', 0.86*s, 1.7*s, 0, 0.32, 0.62);
    panel('clear', 0.86*s, 1.7*s, 0, 0.94, 1.91);
    for (const u of [0.89, 1.66]) b.disc('iron', ...corner(u*s,0), 0.31, 0.102, 0.102, 4.17, 8);
    const [x,z] = corner(1.36*s, 0.45);
    b.lathe('ivory', x, z, 0.21, [[0.17,0],[0.245,0.35],[0.26,0.42]], 12);
    b.ball('leaf', x, 0.79, z, 0.32, 0.35, 0.32, 9);
    // Paired pavement menus on black easels.
    const u = -10.66 + s*0.29;
    for (const a of sides) for (const d of sides)
      b.rod('iron', [u+a*0.25,0,-1.55+d*0.2], [u+a*0.25,1.34,-1.55], 0.019, 0.019, 5);
    b.box('iron', u, 0.45, -1.49, 0.56, 0.9, 0.06);
    b.box(s > 0 ? 'ivory' : 'metal', u, 0.49, -1.45, 0.49, 0.82, 0.02);
    for (let j = 0; j < 6; j++) b.wall(s > 0 ? 'iron' : 'white', [u-0.18,-1.435], [u+0.12+j%2*0.06,-1.435], 0.66+j*0.095, 0.018);
  }
  for (const [k,y,h] of [['iron',0.32,0.58], ['clear',0.9,1.86], ['iron',2.76,0.09]])
    b.wall(k, corner(0.9,0), corner(1.98,-1.08), y, h);
  b.rod('iron', pt(1.98,0.32,-1.08), pt(1.98,2.84,-1.08), 0.042);
  b.rod('bronze', [-8.06,1.2,-5.81], [-8.06,1.64,-5.81], 0.029);
  for (const y of [1.2,1.64]) b.rod('bronze', [-8.06,y,-5.81], [-7.96,y,-5.81], 0.018);
  panel('ivory', -1.56, -1.04, 0.03, 1.33, 0.78);
  for (let j = 0; j < 6; j++) panel('metal', -1.5, -1.12, 0.036, 1.45 + j*0.1, 0.018);
  const arc = i => [-9.8 + 2.72 * Math.sin(i*Math.PI/32), -5 + 2.72 * Math.cos(i*Math.PI/32)];
  for (let i = 0; i < 16; i++) b.wall('iron', arc(i), arc(i+1), 3.35, 0.73);
  // Gilt typewriter silhouette on the rounded band: paper, platen, cheeks, staggered keys.
  panel('bronze', -0.56, 0.56, 1.04, 3.78, 0.43);
  panel('iron', -0.52, 0.52, 1.05, 3.81, 0.37);
  panel('ivory', -0.28, 0.28, 1.04, 4.19, 0.17);
  panel('honey', -0.66, 0.66, 1.06, 4.12, 0.055);
  for (let i = -4; i <= 4; i++) for (const y of [3.87, 3.97]) panel('goldLight', i*0.103-0.03, i*0.103+0.03, 1.07, y, 0.045);
  const [x,z] = corner(0, 1.066);
  sign(x, 3.55, z, 1.96, 0.46, site.fa, 'Café Type', '#312e2c', '#ffe1a0', Math.PI/4);
  sign(-6.99, 3.71, -9.85, 3.2, 0.63, site.fa, site.name, '#312e2c', '#ffe1a0', Math.PI/2);
  for (const s of sides) for (const a of sides) for (let j = 0; j < 6; j++) {
    const tip = (t, y) => [-7, 3.71 + a*y, -9.85 + s*(1.68 + j*0.23 + t)];
    const r = 0.25 - j*0.035;
    b.quad('bronze', tip(0,0), tip(0.07,r*0.8), tip(0.22,r), tip(0.16,r*0.35));
  }
}

function table(b, x, z, color) {
  b.box(color ? 'earth' : 'bronze', x, 1, z, 2.26, 0.08, 1.06);
  for (const s of sides) {
    b.box('iron', x+0.84*s, 0.32, z, 0.085, 0.68, 0.79);
    if (!color) {
      b.box('iron', x, 0.32, z+s*0.86, 2.3, 0.48, 0.55);
      for (let i = -6; i <= 6; i++) b.box('slate', x+i*0.177, 0.78, z+s*1.08, 0.17, 0.63, 0.15);
    } else for (const a of sides) {
      const u = x+a*0.55, v = z+s*0.81;
      b.box('iron', u, 0.74, v, 0.46, 0.055, 0.45);
      for (const t of sides) {
        b.box('iron', u+t*0.19, 0.32, v-0.17*s, 0.038, 0.42, 0.038);
        b.box('iron', u+t*0.19, 0.32, v+0.2*s, 0.038, 0.91, 0.038);
      }
      b.box('iron', u, 1.12, v+0.2*s, 0.46, 0.13, 0.047);
    }
    const u = x+s*0.61, v = z+s*0.27;
    b.disc('white', u, v, 1.08, 0.124, 0.124, 0.014, 10);
    b.lathe('ivory', u, v, 1.09, [[0.042,0],[0.075,0.09],[0.066,0.09]], 10);
    b.disc('earth', u, v, 1.16, 0.067, 0.067, 0.015, 10);
    b.rod('ivory', [u+0.055,1.12,v], [u+0.1,1.13,v], 0.012, 0.012, 5);
    b.rod('ivory', [u+0.1,1.13,v], [u+0.065,1.17,v], 0.012, 0.012, 5);
  }
  if (color) {
    b.box(color, x, 1.08, z, 0.55, 0.074, 0.39);
    b.box('iron', x, 1.15, z+0.06, 0.49, 0.02, 0.22);
    b.box(color, x, 1.15, z-0.12, 0.55, 0.105, 0.15);
    b.rod('iron', [x-0.325,1.26,z-0.11], [x+0.325,1.26,z-0.11], 0.042);
    b.wall('ivory', [x-0.18,z-0.14], [x+0.18,z-0.14], 1.25, 0.23);
    for (let j = 0; j < 4; j++) b.wall('metal', [x-0.09,z-0.137], [x+0.13-j%3*0.04,z-0.137], 1.34+j*0.026, 0.005);
    for (let i = -4; i <= 4; i++) for (let j = 0; j < 3; j++)
      b.disc('ivory', x+i*0.05+j*0.009, z+j*0.055, 1.17, 0.017, 0.017, 0.018, 5);
  }
  b.lathe('bronze', x-0.9, z, 1.08, [[0.14,0],[0.05,0.06],[0.03,0.27],[0.1,0.31]], 10);
  b.lathe('light', x-0.9, z, 1.39, [[0.1,0],[0.17,0.04],[0.15,0.13],[0.07,0.19],[0,0.23]], 10);
  b.rod('iron', [x,3.04,z], [x,4.5,z], 0.018);
  b.lathe('iron', x, z, 2.7, [[0.33,0],[0.23,0.18],[0.08,0.22],[0.08,0.38]], 12);
  b.disc('goldLight', x, z, 2.68, 0.295, 0.295, 0.03, 12);
  b.floor('lampPool', x, z, 1.5, 1, 1.085);
}

function coffee(b, sign) {
  b.box('iron', -11.4, 0.32, -11.98, 7.8, 0.93, 1.08);
  b.box('bronze', -11.4, 1.25, -11.98, 7.9, 0.09, 1.19);
  b.box('steel', -12.1, 1.34, -11.95, 1.29, 0.09, 0.7);
  b.box('iron', -12.1, 1.43, -12.08, 1.28, 0.49, 0.4);
  b.box('ivory', -12.1, 1.79, -11.95, 1.32, 0.17, 0.7);
  b.box('steel', -13.46, 1.34, -12.15, 0.51, 0.65, 0.16);
  for (const s of sides) {
    const x = -12.1+s*0.265;
    b.disc('steel', x, -11.73, 1.69, 0.1, 0.1, 0.1, 9);
    b.rod('iron', [x,1.72,-11.7], [x+0.14*s,1.69,-11.44], 0.03);
    b.disc('white', x, -11.73, 1.43, 0.083, 0.083, 0.118, 9);
    b.box('metal', x, 1.825, -11.59, 0.22, 0.09, 0.03);
    b.box('goldLight', x, 1.85, -11.57, 0.11, 0.04, 0.015);
    b.lathe('umber', -13.46, -11.89, 1.7+s*0.29, [[0.14,0],[0.165,0.15],[0.09,0.23],[0,0.24]], 10);
    b.box('metal', -13.46, 1.63+s*0.29, -11.96, 0.53, 0.07, 0.49);
    b.box('iron', -13.63, 1.74+s*0.29, -11.88, 0.066, 0.17, 0.05);
    b.box('steel', -9.2, 1.64+s*0.29, -11.95, 1.99, 0.035, 0.82);
    for (let j = -2; j <= 2; j++) b.disc(j%2 ? 'earth' : 'stoneRose', -9.2+j*0.35, -11.91, 1.675+s*0.29, 0.14, 0.14, 0.125, 9);
  }
  b.box('clear', -9.2, 1.34, -11.95, 2, 0.82, 0.83);
  b.lathe('iron', -11, -11.89, 1.34, [[0.18,0],[0.13,0.06],[0.1,0.45],[0.18,0.56]], 10);
  b.lathe('umber', -11, -11.89, 1.9, [[0.09,0],[0.17,0.23],[0.17,0.34],[0,0.34]], 10);
  b.disc('steel', -11, -11.89, 2.24, 0.18, 0.18, 0.04, 10);
  b.box('iron', -11.4, 0.32, -14.65, 7.8, 0.94, 0.7);
  for (const y of [1.26, 1.96, 2.66]) {
    b.box('earth', -11.4, y, -14.73, 7.8, 0.065, 0.54);
    for (let i = 0; i < 21; i++) b.box(['umber','ivory','teal','bronze'][i%4], -14.83+i*0.34, y+0.065, -14.72, 0.22, 0.31+i%3*0.07, 0.25);
  }
  b.box('ivory', -17.45, 0.32, -14.96, 4.17, 4.1, 0.1);
  // Two facing typists in ink above the wall lettering.
  for (const s of sides) {
    const p = (x,y) => [-17.45 + s*x, y, -14.899];
    b.quad('iron', p(1.63,3.18), p(0.97,3.18), p(1.14,3.78), p(1.39,3.84));
    b.quad('iron', p(1.24,3.49), p(0.54,3.4), p(0.46,3.56), p(1.3,3.68));
    b.ball('iron', -17.45+s*1.22, 3.95, -14.89, 0.18, 0.218, 0.023, 7);
    b.quad('metal', p(0.57,3.23), p(0.055,3.23), p(0.055,3.78), p(0.34,3.67));
    for (let j = 0; j < 4; j++) b.wall('iron', [-17.45+s*0.07,-14.899], [-17.45+s*0.36,-14.899], 3.86+j*0.063, 0.014);
  }
  sign(-17.45, 2.54, -14.89, 3.7, 1.2, 'ماشین تحریر', 'Remington Typewriter', '#f4e9d8', '#241e1b');
}

export function draw(b, sign) {
  shell(b);
  windows(b, false);
  windows(b, true);
  entrance(b, sign);
  for (const place of tables) table(b, ...place);
  coffee(b, sign);
}
