// Godot Café (Enghelab): https://www.google.com/maps?cid=17208024693599789747
// Google Maps, June 2016, cartouches, canopies and plates above the bar:
// https://lh3.googleusercontent.com/grass-cs/AL4_8WhK1VpMfKD4ul1ms0ux_XPL0XenoCzAuFm4yYd9jDWtyFl3HfuL-ZSCRyp8cPdhJmEV2zKoUxkS3a_2cj6xaZTmSRuqp9a3tKfKMpZ_y0eVSXIhLYxElVboga5mW0U10rP3HzbAzw=w1440
// February 2021, tied curtains, terrace and blue pots:
// https://lh3.googleusercontent.com/grass-cs/AL4_8Wh5mAHrSIVFftTNiY0Sd5P9s0gKAgWFnLlj3cwJ-8RSMMjKEB1UJadSARd8r0ecW2a1Q-C4GO1oTVs3VcvX_D6_opvpAR98ySUP7JNK1n8gsocbH465gQt_xPMGnOncK-0v39JWQg=w1080
// OpenTehran pin (412,-154), generic scene.pack shell starting (401,-170).
// Recessed slightly for the terrace. Room plan, fittings and narrow west bay inferred.
const sides = [-1, 1];
const tables = [[0, 4.82, 'honey'], [3.1, 4.82, 'teal'], [-2.35, 1.86, 'earth'],
  [2.55, 1.86, 'earth'], [-2.35, -0.78, 'earth'], [2.55, -0.78, 'earth']];
export const site = {
  name: 'Godo Café', fa: 'کافه گودو', kind: 'cafe',
  x: 408.6, z: -161, angle: -0.06, level: true,
  arrival: [-0.28, 9.73, 0.19], aim: [-0.04, 4],
  caption: 'Enghelab · Look past the striped awnings and tied curtains for the painted plates above the coffee bar.',
  aliases: 'Godot Café Godo Cafe Godot Cafe Valiasr Enghelab کافه گودو انقلاب چهارراه ولیعصر',
  lots: [[-1.1, -1.5, 5.9, 7.25]],
  solids: [[-5.9, -1.5, 1.1, 7.25], [0, -5.68, 4.8, 3.07], [0.82, 3.84, 3.98, 0.16],
    [-4.58, 3.2, 0.22, 0.8], [-2.25, 4.77, 0.91, 0.73], [1.55, 4.8, 0.22, 0.64],
    ...sides.map(s => [4.67*s, 0.15, 0.13, 3.85]),
    ...tables.map(([x,z]) => z > 4 ? [x, 4.94, 1.16, 0.71] : [x, z, 1, 0.48])],
};

const { cos, sin, PI } = Math;
function awning(b, x, width) {
  // Follow the cloth around the bent ribs, including a wide white central tape.
  const p = (i, j) => [x + width*(i/32 - 0.5), 2.39 + 0.89*cos(j*PI/10), 4 + 1.06*sin(j*PI/10)];
  const hem = i => [p(i, 5)[0], 2.18 + 0.044*cos(i*PI/2), 5.07];
  for (let i = 0; i < 32; i++) {
    const key = (i >= 14 && i < 18) || i % 2 ? 'white' : 'enamelBlue';
    for (let j = 0; j < 5; j++) b.quad(key, p(i,j), p(i+1,j), p(i+1,j+1), p(i,j+1));
    b.quad(key, p(i,5), p(i+1,5), hem(i+1), hem(i));
  }
  for (const i of [0, 32]) {
    const u = p(i,0)[0], a = [u, 2.39, 4];
    for (let j = 0; j < 5; j++) {
      b.quad(j%2 ? 'white' : 'enamelBlue', a, p(i,j), p(i,j+1), a);
      b.rod('ivory', p(i,j), p(i,j+1), 0.014, 0.014, 4);
    }
    b.rod('iron', [u,2,4], p(i,5), 0.017);
  }
}

// Turned rims seen face-on, from the gilded oval down to the little saucers.
function oval(b, x, y, z, w, h, color, n = 16) {
  const p = (i,r,d) => [x+w*r*cos(2*PI*i/n), y+h*r*sin(2*PI*i/n), z+d];
  for (let i = 0; i < n; i++) {
    b.quad(color, p(i,1,0), p(i+1,1,0), p(i+1,0.9,0.05), p(i,0.9,0.05));
    b.quad(w > 0.6 ? 'goldLight' : 'ivory', p(i,0.9,0.05), p(i+1,0.9,0.05), p(i+1,0.8,0.026), p(i,0.8,0.026));
    const r = i%2 ? 0.22 : 0.63;
    b.quad('white', p(i,0.8,0.026), p(i+1,0.8,0.026), p(i+1,0,0.026), p(i,0,0.026));
    if (w < 0.6) b.quad(color, p(i-0.5,0.19,0.03), p(i,r,0.03), p(i+0.5,0.19,0.03), p(i,0,0.03));
  }
}

function crown(b, sign) {
  b.box('stoneRose', 0, 3.48, 4.08, 9.6, 1.92, 0.8);
  b.floor('ivory', 0, 4.08, 9.6, 0.8, 3.48);
  for (let j = 0; j < 9; j++) for (let i = 0; i <= 30; i++) {
    const l = Math.max(-4.8, -4.8 + (i-j%2/2)*0.32), r = Math.min(4.8, -4.8 + (i+1-j%2/2)*0.32);
    if (r <= l || Math.abs(Math.abs((r+l)/2)-3.48) < 0.29) continue;
    const y = 3.48 + j*1.92/9;
    b.quad('ivory', [l+0.014,y,4.5], [r-0.014,y,4.5], [r,y+0.212,4.49], [l,y+0.212,4.49]);
  }
  for (const s of sides) {
    const x = s*3.48;
    b.box('carved', x, 3.56, 4.24, 0.91, 2.13, 1.06);
    for (let j = 0; j < 6; j++) {
      const p = (u,i) => [x+u, 3.56-0.4*cos(i*PI/12), 4+0.77*sin(i*PI/12)];
      b.quad('carved', p(-0.455,j), p(0.455,j), p(0.455,j+1), p(-0.455,j+1));
      for (const a of sides) b.quad('carved', p(a*0.455,j), p(a*0.455,j+1), [x+a*0.455,3.56,4], p(a*0.455,j));
    }
    oval(b, 2.41*s, 4.47, 4.51, 0.24, 0.4, 'bronze');
    oval(b, 1.55*s, 2.37, 4.1, 0.2, 0.35, 'bronze');
  }
  oval(b, 0, 4.59, 4.51, 0.97, 0.65, 'bronze', 32);
  sign(0, 4.59, 4.55, 1.3, 0.5, site.fa, 'GODOT CAFÉ', '#fffaf0', '#162957');
}

function windows(b) {
  b.box('carved', 0, 2.84, 3.84, 9.6, 0.64, 0.32);
  b.box('steel', 0.82, -2, 3.84, 7.96, 3.14, 0.32);
  for (let j = 0; j < 12; j++) for (let i = 0; i < 31; i++) {
    const x = -3.16 + (i + j%2/2)*0.26;
    b.wall('white', [x,4.01], [Math.min(4.8,x+0.251),4.01], j*0.095, 0.088);
  }
  for (const [x,w] of [[-3.13,0.18],[-1.55,1.1],[1.55,1.1],[4.45,0.7]])
    b.box('carved', x, 1.14, 3.84, w, 1.7, 0.32);
  for (const s of sides) b.box('ivory', s*1.55, -2, 4.02, 0.47, 5.48, 0.16);
  for (const [x,w] of [[-2.57,0.94],[0,2],[3.1,2]]) {
    b.box('ivory', x, 1.1, 4, w+0.14, 0.09, 0.42);
    for (const y of [1.19,2.77]) b.box('enamelBlue', x, y, 3.94, w, 0.07, 0.14);
    for (const s of sides) {
      const u = x+s*(w/2-0.035), a = [u,3.94], c = [u+s*0.2,4.43];
      for (const [v,z] of [a,c]) b.box('enamelBlue', v, 1.19, z, 0.07, 1.65, 0.07);
      b.wall('clear', a, c, 1.24, 1.55);
      for (const y of [1.2,1.96,2.76]) b.wall('enamelBlue', a, c, y, 0.058);
      const v = x+s*w*0.29;
      for (const y of [1.2,2.78]) b.quad('ivory', [v-w*0.11,y,3.85], [v+w*0.11,y,3.85],
        [v+0.035,2,3.89], [v-0.035,2,3.89]);
      b.box('bronze', v, 1.97, 3.9, 0.097, 0.056, 0.043);
    }
    awning(b, x === -2.57 ? -3.23 : x, x < 0 ? 2.13 : 2.54);
  }
  // Glazed door swung against the left reveal.
  for (const z of [2.68,3.31,3.94]) b.box('enamelBlue', -4.45, 0.19, z, 0.1, 2.65, 0.066);
  for (const y of [0.2,1.13,1.96,2.75]) b.box('enamelBlue', -4.45, y, 3.31, 0.1, 0.09, 1.32);
  b.wall('clear', [-4.45,2.68], [-4.45,3.94], 0.28, 2.47);
  b.box('bronze', -4.35, 1.14, 2.81, 0.12, 0.06, 0.2);
}

function pot(b, x, z, h, i) {
  b.lathe(i%3 ? 'azure' : 'honey', x, z, 0, [[0.106,0],[0.17,0.22],[0.18,0.25],[0,0.25]], 9);
  for (let j = 0; j < 18; j++) {
    const a = j*2.4, r = 0.26+0.094*sin(j), y = 0.28+h*(1-0.037*j);
    const p = (t,w,d) => [x+t*r*cos(a)-w*sin(a), d, z+t*r*sin(a)+w*cos(a)];
    b.quad('leaf', p(0,0,0.2), p(0.6,-0.064,y-0.14), p(1,0,y), p(0.6,0.064,y-0.1));
    if (h < 0.6 && j%3 === 0) b.quad(j%2 ? 'rose' : 'red', p(1,0,y-0.04), p(1,0.08,y), p(1,0,y+0.08), p(1,-0.08,y));
  }
}

function table(b, x, z, wood) {
  const y = z > 4 ? 0 : 0.23;
  b.lathe('bronze', x, z, y, [[0.29,0],[0.26,0.055],[0.05,0.13],[0.05,0.71]], 10);
  b.disc('earth', x, z, y+0.71, 0.44, 0.44, 0.06, 16);
  for (const s of sides) {
    const u = x+s*0.69, v = x+s*0.25;
    b.disc(wood, u, z, y+0.44, 0.214, 0.214, 0.048, 12);
    for (const a of sides) for (const d of sides)
      b.rod(wood, [u+a*0.18,y,z+d*0.17], [u+a*0.125,y+0.45,z+d*0.125], 0.019, 0.025, 4);
    const p = t => [u+s*(0.15+0.07*sin(t)), y+0.47+0.5*sin(t), z+0.18*cos(t)];
    for (let j = 0; j < 8; j++) b.rod(wood, p(j*PI/8), p((j+1)*PI/8), 0.021, 0.021, 4);
    b.disc('white', v, z, y+0.77, 0.09, 0.09, 0.012, 9);
    b.lathe('ivory', v, z, y+0.782, [[0.035,0],[0.059,0.084],[0.047,0.084]], 9);
    b.disc('umber', v, z, y+0.845, 0.052, 0.052, 0.009, 8);
    b.box('white', v, y+0.81, z+0.056, 0.017, 0.03, 0.043);
  }
  if (z < 4) {
    b.rod('iron', [x,3.62,z], [x,2.59,z], 0.013);
    b.lathe('teal', x, z, 2.37, [[0.26,0],[0.22,0.1],[0.035,0.25]], 12, 1, 0.08);
    b.lathe('light', x, z, 2.24, [[0,0],[0.12,0.08],[0.09,0.18],[0,0.24]], 7);
    b.floor('lampPool', x, z, 1.19, 1.19, 1.007);
  } else {
    b.lathe('white', x, z, 0.77, [[0.065,0],[0.078,0.115],[0,0.12]], 10, 1, 0.15);
    for (let i = 0; i < 7; i++) {
      const u = x+0.071*sin(2.4*i), v = z+0.071*cos(2.4*i);
      b.quad(i%2 ? 'rose' : 'honey', [x,0.88,z], [u-0.049,0.95,v], [u,1,v], [u+0.049,0.95,v]);
    }
  }
}

function bar(b, sign) {
  b.box('ivory', 0, -2, -6.73, 9.6, 7.4, 4.24);
  b.box('teal', 0, -1, -3.64, 9.08, 2.15, 1.94);
  b.box('earth', 0, 1.15, -3.64, 9.15, 0.09, 2.09);
  for (let i = -16; i <= 16; i++) b.box('bronze', i*0.27, 0.23, -2.65, 0.021, 0.92, 0.048);
  b.box('umber', 0, 2.27, -4.39, 9.12, 0.13, 0.45);
  b.box('goldLight', 0, 2.25, -4.18, 8.86, 0.036, 0.055);
  for (let i = -7; i <= 7; i++) {
    const r = 0.19+0.05*cos(i*5);
    oval(b, i*0.55, 2.97+0.22*sin(i*4), -4.6, r, r, ['cherry','cobalt','teal','honey'][(i+7)%4], 12);
  }
  sign(-2.5, 1.86, -4.59, 2.76, 0.58, 'قهوه و کیک', 'COFFEE  ·  CAKE', '#173839', '#ffedcd');
  b.box('iron', 0, 1.24, -3.07, 1.12, 0.52, 0.4);
  b.box('steel', 0, 1.61, -3, 1.22, 0.2, 0.6);
  for (const s of sides) {
    b.disc('bronze', s*0.28, -2.76, 1.48, 0.09, 0.09, 0.13, 9);
    b.rod('iron', [s*0.28,1.51,-2.76], [s*0.45,1.51,-2.61], 0.026);
    b.disc('white', s*0.28, -2.76, 1.24, 0.071, 0.071, 0.12, 10);
  }
  b.disc('steel', 1, -3, 1.24, 0.144, 0.144, 0.37, 10);
  b.lathe('umber', 1, -3, 1.61, [[0.065,0],[0.17,0.21],[0.17,0.35],[0,0.35]], 10);
  // Two layer cakes in the lit glass case beside the grinder.
  b.box('clear', 2.73, 1.24, -3.07, 1.61, 0.49, 0.74);
  b.box('bronze', 2.73, 1.73, -3.07, 1.64, 0.055, 0.78);
  b.box('light', 2.73, 1.704, -2.69, 1.57, 0.026, 0.025);
  for (const s of sides) {
    const x = 2.73+0.37*s;
    b.box('bronze', 2.73+0.8*s, 1.24, -2.7, 0.04, 0.5, 0.04);
    b.disc('white', x, -3.07, 1.24, 0.279, 0.279, 0.025, 12);
    b.disc(s < 0 ? 'umber' : 'stoneRose', x, -3.07, 1.265, 0.23, 0.23, 0.18, 12);
    b.disc(s < 0 ? 'ivory' : 'cherry', x, -3.07, 1.445, 0.232, 0.232, 0.03, 12);
  }
}

export function draw(b, sign) {
  b.box('stoneRose', -5.9, -2, -1.5, 2.2, 14, 14.5);
  for (const y of [0,4.2,7.7]) b.box('glass', -5.9, y, 5.76, 1.84, 2.88, 0.08);
  b.box('porcelain', 0, -2, 0.7, 9.6, 2.23, 6.8);
  b.floor('porcelain', 0, 0.66, 9.08, 6.67, 0.235, 1.64);
  b.box('ivory', 0, 3.62, -0.31, 9.6, 1.7, 8.6);
  b.floor('carved', 0, -0.31, 9.6, 8.6, 3.62);
  for (const s of sides) {
    b.box('ivory', 4.67*s, -2, -0.31, 0.26, 5.62, 8.62);
    b.box('teal', 4.52*s, 0.23, -0.32, 0.08, 0.88, 8.04);
    b.box('bronze', 4.52*s, 1.11, -0.32, 0.13, 0.055, 8.04);
    for (let i = 0; i < 24; i++) {
      const x = 4.47*s, z = -2.53+i*0.26;
      b.quad(i%2 ? 'ivory' : 'jade', [x,0.84,z], [x,0.95,z+0.11], [x,1.06,z], [x,0.95,z-0.11]);
    }
  }
  b.box('pavers', 0, -2, 4.99, 9.6, 2, 1.98);
  b.box('pavers', 0, -2, 6.72, 9.6, 1.88, 1.48);
  b.box('ivory', -3.85, 0, 4.28, 1.42, 0.11, 0.37);
  b.floor('leaf', 1.55, 4.91, 5.55, 1.56, 0.008);
  windows(b);
  crown(b, sign);
  bar(b, sign);
  for (const t of tables) table(b, ...t);
  [-2.9,-2.5,-2.07,-1.6,0,1.54,3.1,4.19].forEach((x,i) =>
    pot(b, x, i === 3 || i === 5 ? 4.53 : 5.48, [0.42,0.67,0.32,1.38,0.51,1.42,0.47,0.76][i], i));
}
