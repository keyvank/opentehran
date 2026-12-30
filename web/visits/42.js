// Mofatteh entrance, between the two eastbound approaches in data/scene.pack.
// https://tanavar.ir/subsidiaries/aboutus/default.aspx?qs=6480531 — gate photo;
// spans adapted to the mapped drives. The ticket-window exhibit is interpretive.
// https://en.wikipedia.org/wiki/Shahid_Shiroudi_Stadium — Amjadieh and the 1968 Asian Cup.
export const site = {
  name: 'Shahid Shiroudi Stadium', fa: 'ورزشگاه شهید شیرودی', kind: 'stadium',
  x: 2322, z: -1234, angle: 1.707, arrival: [0, 27, 0.19],
  caption: 'Mofatteh gate · Iran won its first Asian Cup here at Amjadieh in 1968',
  aliases: 'Amjadieh Stadium Shiroodi Sport Complex Amjadiyeh ورزشگاه امجدیه مجموعه ورزشی شهید شیرودی',
  lots: [[0, -2, 18, 5]],
  solids: [[0, -2.78, 4.12, 1.98], ...[-1, 1].flatMap(s => [
    [4.1*s, -3.55, 0.16, 2.45], [12.65*s, -3.55, 0.56, 2.45],
    [15.55*s, -1.7, 2, 2], [3.8*s, -10, 0.62, 3.05], [34*s, -100, 1, 1],
  ])],
};

const sides = [-1, 1], colors = ['leaf', 'white', 'red'];

function flag(b, x, z, y, w) {
  b.rod('steel', [x, y-4.9, z], [x, y, z], 0.063, 0.035);
  b.ball('bronze', x, y, z, 0.08);
  const p = (i, j) => [x+w*i/8, y-0.1-w*j/5.4-0.024*i, z+0.12*Math.sin(i*1.1)];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++)
    b.quad(colors[j], p(i,j), p(i+1,j), p(i+1,j+1), p(i,j+1));
}

// Each stage steps in from a thin projecting sill. Pierced vertical grilles
// repeat on the inside faces seen as you walk through the gates.
function tower(b, s) {
  const x = s*15.55, z = -1.7;
  b.box('pavers', x, -0.46, z, 4, 0.98, 4);
  for (let i = 0; i < 3; i++) {
    const r = 1.93-0.07*i, h = 0.5+4*i;
    b.box('carved', x, h, z, r*2, 4, r*2);
    b.box('patina', x, h+3.89, z, 2*r+0.08, 0.07, 2*r+0.08);
    b.box('ivory', x, h+3.96, z, 2*r+0.23, 0.12, 2*r+0.23);
    for (const t of sides) b.box('ivory', x+t*(r-0.14), h, z+r, 0.12, 3.9, 0.14);
    b.box('slate', x, h+0.64, z+r, 0.45, 2.53, 0.055);
    b.box('slate', x-s*r, h+0.64, z, 0.055, 2.53, 0.45);
    for (let j = 0; j < 7; j++) for (const t of sides) {
      const a = h+0.64+0.36*j;
      b.rod('bronze', [x+t*0.215,a,z+r+0.04], [x-t*0.215,a+0.36,z+r+0.04], 0.02, 0.02, 4);
      b.rod('bronze', [x-s*(r+0.04),a,z+t*0.215], [x-s*(r+0.04),a+0.36,z-t*0.215], 0.02, 0.02, 4);
    }
  }
  b.box('carved', x, 12.56, z, 3.3, 1.18, 3.3);
  for (let j = -2; j <= 2; j++) {
    b.box('ivory', x+j*0.61, 13, z+1.67, 0.24, 0.24, 0.22);
    b.box('ivory', x-s*1.67, 13, z+j*0.61, 0.22, 0.24, 0.24);
  }
  b.box('cast', x, 13.74, z, 3.55, 0.095, 3.55);
  flag(b, x, z, 17.45, 2.65);
}

function portal(b, sign, s) {
  for (const x of [3.63*s, 12.65*s]) {
    const inner = Math.abs(x) < 5;
    b.box('steel', x, -0.3, -1.7, 0.96, inner ? 7.28 : 6.24, 1.18);
    b.box('slate', x, 0.08, -1.7, 1.02, 0.32, 1.22);
    for (const t of sides) b.box('white', x+0.39*t, 0.4, -1.1, 0.044, 5.52, 0.055);
    // Both hinged leaves are folded back, not across the approach roads.
    const u = x+(inner ? s : -s)*0.46;
    for (let j = 0; j <= 15; j++) b.box('iron', u, 0.21, -1.76-j*0.28, 0.055, 3.36, 0.055);
    for (const y of [0.26, 0.92, 3.25]) b.box('metal', u, y, -3.86, 0.1, 0.105, 4.3);
    b.box('teal', u, 0.32, -3.86, 0.054, 0.57, 4.21);
  }
  b.box('steel', s*6.96, 4.5, -1.7, 12.28, 1.42, 1.1);
  b.floor('slate', s*6.96, -1.7, 12.28, 1.1, 4.5);
  b.floor('fluorescent', s*8.15, -1.7, 4.8, 0.19, 4.48);
  b.floor('lampPool', s*8.15, -1.7, 8, 8, 0.16);
  b.box('cobalt', s*2, 4.7, -1.12, 1.52, 1.02, 0.13);
  for (let j = 0; j < 8; j++) {
    const a = j*Math.PI/4;
    b.rod('honey', [s*2+0.23*Math.cos(a),5.21+0.23*Math.sin(a),-1.03],
      [s*2+0.44*Math.cos(a),5.21+0.44*Math.sin(a),-1.03], 0.11, 0.018, 5);
  }
  sign(s*8.15, 5.21, -1.095, 7.84, 1.32, s < 0 ? 'ورزشگاه امجدیه' : site.fa,
    s < 0 ? 'Amjadieh Stadium · 1939' : site.name, '#dbe1db', '#182f48');
}

// Red and blue derby shirts with bound cuffs, V necks and sewn numbers.
function shirt(b, x, color, eight) {
  const z = -1.42;
  b.box(color, x, 1.31, z, 0.7, 0.98, 0.065);
  for (const s of sides) {
    const p = (u, y) => [x+s*u,y,z];
    b.quad(color, p(0.33,2.29), p(0.66,2.1), p(0.53,1.82), p(0.32,1.95));
    b.quad('white', p(0.66,2.1), p(0.7,2.08), p(0.57,1.8), p(0.53,1.82));
    b.rod('white', [x,2.16,z+0.04], [x+s*0.14,2.29,z+0.04], 0.028);
    if (eight || s === 1) b.box('white', x+s*0.11, 1.58, z+0.04, 0.052, 0.42, 0.014);
  }
  for (const y of eight ? [1.56, 1.77, 1.98] : [1.98])
    b.box('white', x, y, z+0.04, 0.265, 0.048, 0.014);
}

function exhibit(b, sign) {
  b.box('brick', 0, -0.45, -3.12, 6.34, 4.12, 3.06);
  b.box('carved', 0, -0.32, -2.77, 6.4, 0.83, 3.92);
  b.box('umber', 0, 3.67, -3.12, 6.44, 0.15, 3.2);
  for (let j = 0; j < 17; j++) b.box('earth', 0, 0.56+j*0.18, -1.59, 6.32, 0.018, 0.02);
  b.box('slate', 0, 0.86, -1.56, 5.13, 1.83, 0.13);
  for (const y of [0.81, 2.63]) b.box('patina', 0, y, -1.18, 5.31, 0.11, 0.89);
  for (const s of sides) {
    b.box('bronze', 2.56*s, 0.91, -1.18, 0.1, 1.74, 0.82);
    b.box('bronze', 1.05*s, 0.91, -0.79, 0.04, 1.74, 0.06);
    shirt(b, 1.78*s, s < 0 ? 'trainBlue' : 'red', s > 0);
  }
  b.box('goldLight', 0, 2.575, -0.98, 4.96, 0.052, 0.08);
  b.wall('clear', [-2.52,-0.79], [2.52,-0.79], 0.92, 1.71);
  sign(0, 3.16, -1.54, 4.45, 0.75, 'ایران، قهرمان جام ملت‌های آسیا ۱۳۴۷',
    'Iran · 1968 Asian Cup champions', '#46291e', '#ffdfa0');
  b.disc('umber', 0, -1.15, 0.92, 0.29, 0.29, 0.17, 16);
  b.lathe('steel', 0, -1.15, 1.09, [[0.24,0],[0.2,0.08],[0.08,0.18],[0.08,0.35],
    [0.24,0.44],[0.31,0.61],[0.27,0.89],[0.31,0.96],[0.19,1.04],[0.05,1.1]], 16);
  for (const h of [1.68, 2.04]) b.disc('honey', 0, -1.15, h, 0.32, 0.32, 0.04, 16);
  b.ball('honey', 0, 2.23, -1.15, 0.075);
  for (const s of sides) {
    const p = a => [s*(0.26+0.21*Math.sin(a)),1.81+0.21*Math.cos(a),-1.15];
    for (let i = 0; i < 8; i++) b.rod('honey', p(i*Math.PI/8), p((i+1)*Math.PI/8), 0.03);
    b.rod(s < 0 ? 'leaf' : 'red', [0.76+s*0.19,2.52,-1.4], [0.76,1.88,-1.32], 0.041);
  }
  b.ball('honey', 0.76, 1.8, -1.32, 0.123, 0.123, 0.032);
  b.ball('earth', -0.71, 1.115, -1.12, 0.198, 0.198, 0.198, 16);
  for (let j = -3; j <= 3; j++)
    b.box('ivory', -0.71+j*0.035, 1.08, -0.92-j*j*0.003, 0.014, 0.065, 0.014);
  b.floor('lampPool', 0, 0.4, 7, 4, 0.205);
}

// Lattice floodlights in the strip between the existing west stand and track.
function lights(b, x) {
  for (const s of sides) b.box('metal', x+s*0.72, -0.35, -100, 0.18, 31, 0.34);
  for (let i = 0; i < 15; i++) {
    const d = i%2 ? 0.72 : -0.72;
    b.rod('steel', [x+d,2*i,-100], [x-d,2*i+2,-100], 0.09, 0.09, 4);
  }
  b.box('iron', x, 29, -100, 5.8, 3.4, 0.48);
  for (let i = -3; i <= 3; i++) for (let j = 0; j < 4; j++)
    b.box('fluorescent', x+i*0.78, 29.2+j*0.8, -99.73, 0.58, 0.57, 0.15);
}

export function draw(b, sign) {
  b.floor('pavers', 0, -3.6, 10.2, 20, 0.18, 3);
  exhibit(b, sign);
  for (const s of sides) {
    tower(b, s);
    portal(b, sign, s);
    lights(b, 34*s);
    b.box('carved', s*3.8, 0, -10, 1.2, 0.46, 6);
    for (let j = 0; j < 4; j++) b.tree(s*3.8, -7.8-1.45*j, 1.6, 'hedge', 0.44);
    for (let j = 0; j < 3; j++) {
      const x = s*3.8, z = -7.7-2.35*j;
      b.box('steel', x, 0.42, z, 0.13, 4, 0.13);
      flag(b, x, z, 9.2, 1.65);
    }
    b.tree(20*s, -2, 10.5, 'plane');
    for (let j = 0; j < 4; j++) b.tree(4*s, -24-9*j, 7+j%2, 'cypress');
  }
  for (const z of [-1.4, -3.1]) {
    const p = (i, h) => [i-14, 8.06+0.013*(i-14)**2+h+(z+1.4)*0.66, z];
    for (let i = 0; i < 28; i++) {
      b.rod('iron', p(i,0), p(i+1,0), 0.019, 0.019, 4);
      b.quad(colors[i%3], p(i,0), p(i+0.41,0), p(i+0.25,-0.52), p(i+0.21,-0.52));
    }
  }
}
