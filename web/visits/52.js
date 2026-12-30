// OpenTehran search: زورخانه بانک ملی (35.69290 N, 51.41843 E). Widened along the
// mapped lot's short axis for the galleries; architecture and fit-out are interpretive.
// https://www.iranicaonline.org/articles/zur-kana/ — Bank Melli club, sardam and implements.
// https://ich.unesco.org/en/RL/pahlevani-and-zoorkhanei-rituals-00378 — dome, octagonal gowd, zarb.
export const site = {
  name: 'Bank Melli Zurkhaneh', fa: 'زورخانه بانک ملی', kind: 'stadium',
  x: 1668, z: 788, angle: Math.PI - 0.12, level: true, arrival: [0, 7.25, 0.015],
  caption: 'Paired wooden clubs surround the octagonal gowd. The morshed sets the rhythm on a goblet drum.',
  aliases: 'Bank e Melli Iran Zoorkhaneh Zourkhaneh Pahlevani Varzesh Bastani ورزش باستانی پهلوانی',
  lots: [[0, -2, 8, 11]],
  solids: [[0, -10.6, 7.5, 2.4], [0, -6.1, 4.96, 2.1],
    ...[-1, 1].flatMap(s => [[7.25*s, 0, 0.25, 8.2], [4.45*s, 8.5, 3.05, 0.3],
      [5.98*s, 0, 1.02, 7.9], [2.4*s, 3.65, 0.57, 0.3]])],
};

const { cos, sin, PI } = Math;
const sides = [-1, 1];

// Turned mils, with a weighted barrel, a narrow handgrip and painted rings.
function pair(b, x, z, y, h, color) {
  for (const s of sides) {
    const u = x + s * 0.232;
    b.lathe(color, u, z, y, [[0.15, 0], [0.19, 0.06], [0.175, 0.32], [0.108, 0.62],
      [0.048, 0.73], [0.041, 0.92], [0.079, 0.95], [0.068, 0.99], [0, 1]]
      .map(([r, a]) => [r*h, a*h]), 10);
    for (const [k, r, a] of [['umber', 0.191, 0.09], ['honey', 0.187, 0.17], ['cherry', 0.147, 0.46]])
      b.lathe(k, u, z, y + a*h, [[r*h, 0], [(r-0.003)*h, 0.04*h]], 10);
  }
}

function gowd(b) {
  // Keep the exercise floor near grade. Lift the spectator deck around it.
  b.box('stoneRose', 0, -2, 0, 14.3, 2.18, 17.5);
  b.floor('cherry', 0, 6.09, 2.3, 4.93, 0.455);
  for (let j = -12; j <= 12; j++)
    b.floor('bronze', 0, j/4, Math.min(6.6, 9.33 - Math.abs(j)/2), 0.012, 0.188);
  for (const s of sides) {
    b.floor('porcelain', 0, 6.2*s, 14.2, 5.2, 0.44, 1.8);
    b.floor('porcelain', 5.35*s, 0, 3.5, 7.2, 0.44, 1.8);
    for (const a of [0.81,1.09]) b.floor('honey', a*s, 6.09, 0.023, 4.93, 0.46);
    for (let j = 0; j < 17; j++) {
      const z = 3.77+j*0.29, x = 0.95*s;
      b.quad('ivory', [x,0.46,z-0.13], [x-0.1,0.46,z], [x,0.46,z+0.13], [x+0.1,0.46,z]);
    }
    // Takht-e shena: low, two-footed push-up boards.
    for (const d of sides) {
      b.box('earth', s*2.35, 0.28, d*1.14, 0.88, 0.05, 0.17);
      for (const a of sides) b.box('umber', s*2.35+a*0.31, 0.18, d*1.14, 0.07, 0.1, 0.22);
    }
  }
  for (let i = 0; i < 8; i++) {
    const t = i*PI/4, k = Math.tan(PI/8);
    const p = (x, y, r) => [x*cos(t)+r*sin(t), y, r*cos(t)-x*sin(t)];
    const band = (key, r, h, a, y) => b.quad(key, p(-k*r,h,r), p(k*r,h,r), p(k*a,y,a), p(-k*a,y,a));
    if (i%2) b.quad('porcelain', p(0,0.44,3.6*Math.SQRT2), p(-3.6*k,0.44,3.6),
      p(0,0.44,3.6), p(3.6*k,0.44,3.6));
    band('ivory', 2.94, 0.2, 3.3, 0.2);
    band('cherry', 3.01, 0.21, 3.23, 0.21);
    band('teal', 3.3, 0.18, 3.3, 0.57);
    band('cobalt', 3.3, 0.57, 3.3, 0.68);
    band('ivory', 3.3, 0.68, 3.6, 0.68);
    band('earth', 3.6, 0.68, 3.6, 0.44);
    for (let j = -4; j <= 4; j++) {
      const u = j*0.296;
      b.quad(j%2 ? 'jade' : 'ivory', p(u-0.12,0.43,3.29), p(u,0.55,3.29),
        p(u+0.12,0.43,3.29), p(u,0.31,3.29));
    }
    b.quad(i%2 ? 'teal' : 'cobalt', p(0,0.2,0.09), p(-0.2,0.2,0.51),
      p(0,0.2,1.03), p(0.2,0.2,0.51));
  }
  b.ring('ivory', 0, 0, 0.206, 1.16, 1.16, 0.055, 32);
  b.disc('cherry', 0, 0, 0.2, 0.26, 0.26, 0.012, 16);
  b.disc('honey', 0, 0, 0.212, 0.16, 0.16, 0.01, 8);
  for (let j = 0; j < 2; j++) b.box('earth', 0, 0.18, 2.87+j*0.29, 1.48, 0.16+j*0.17, 0.29);
}

function equipment(b) {
  // Paired sang with cut-out handles on one side, iron kabbadeh and weights opposite.
  for (const s of sides) {
    b.box('bronze', s*3.59, 1.58, -8.09, 2.94, 2.12, 0.22);
    b.box('cobalt', s*3.59, 1.66, -7.95, 2.78, 1.96, 0.1);
    const x = -3.59+s*0.49;
    for (const d of sides) {
      b.box('bronze', x+0.267*d, 1.91, -7.81, 0.28, 1.29, 0.13);
      b.box('earth', x, 2.34+0.44*d, -7.81, 0.25, 0.46, 0.13);
      b.box('cherry', x, 2.52+0.48*d, -7.73, 0.815, 0.075, 0.05);
    }
    b.box('stoneRose', x, 2.31, -7.77, 0.067, 0.42, 0.07);
    b.quad('bronze', [x-0.41,3.2,-7.75], [x+0.41,3.2,-7.75], [x+0.24,3.38,-7.75], [x-0.24,3.38,-7.75]);
  }
  const bow = t => [3.59+1.08*cos(t), 2.39+0.84*sin(t), -7.72];
  for (let j = 0; j < 12; j++) b.rod('steel', bow(j*PI/12), bow((j+1)*PI/12), 0.049);
  b.box('earth', 3.59, 3.15, -7.72, 0.48, 0.14, 0.14);
  for (let j = -6; j <= 6; j++) {
    const x = 3.59+j*0.164, y = 2.14+j*j*0.005;
    b.rod('steel', [x-0.09,y+0.085-j*0.005,-7.72], [x+0.09,y+0.085+j*0.005,-7.72], 0.027);
    const ring = (a, r) => [x+r*cos(a), y+0.98*r*sin(a), -7.72];
    for (let l = 0; l < 8; l++) {
      const a = PI*l/4, c = a+PI/4;
      b.quad('steel', ring(a,0.112), ring(c,0.112), ring(c,0.059), ring(a,0.059));
    }
  }
}

function sardam(b, sign) {
  b.box('teal', 0, 0.44, -6.12, 3.6, 0.83, 4.14);
  b.box('cherry', 0, 1.27, -6.12, 3.78, 0.095, 4.24);
  sign(0, 0.95, -4.02, 2.7, 0.56, 'سردم مرشد', 'Sardam · Drummer’s seat', '#122c51', '#ffe8ac');
  b.box('earth', 0, 1.36, -5.81, 2.5, 1.1, 0.22);
  b.box('cherry', 0, 1.46, -5.66, 2.3, 0.88, 0.14);
  for (const s of sides) b.rod('bronze', [1.51*s,1.35,-4.57], [1.51*s,3.1,-4.57], 0.07);
  b.box('umber', 0, 3.08, -4.57, 3.42, 0.13, 0.17);
  b.rod('iron', [0.97,2.23,-4.57], [0.97,3.1,-4.57], 0.025);
  b.lathe('bronze', 0.97, -4.57, 2.32, [[0.3,0],[0.2,0.1],[0.15,0.36],[0.09,0.44],[0,0.46]], 16);
  b.disc('honey', 0.97, -4.57, 2.3, 0.31, 0.31, 0.04, 16);
  b.ball('cast', 0.97, 2.22, -4.57, 0.072, 0.09, 0.072, 7);
  b.lathe('earth', -0.36, -4.55, 1.36, [[0.29,0],[0.29,0.06],[0.14,0.26],[0.15,0.39],
    [0.35,0.53],[0.41,0.71],[0.41,0.92]], 16);
  b.disc('ivory', -0.36, -4.55, 2.28, 0.42, 0.42, 0.054, 16);
  b.disc('bronze', -0.36, -4.55, 2.21, 0.425, 0.425, 0.065, 16);
}

function roof(b) {
  const profile = [[6.2,5.8],[5.92,6.55],[5.1,7.49],[3.62,8.37],[1.24,9.02]];
  b.lathe('stoneRose', 0, 0, 0, profile, 32);
  b.lathe('goldLight', 0, 0, 9.02, [[1.24,0],[1.24,0.6]], 32);
  b.lathe('teal', 0, 0, 9.62, [[1.5,0],[1.34,0.14],[0,0.48]], 16);
  b.lathe('bronze', 0, 0, 4.25, [[1.33,0],[1.33,0.19],[1.13,0.27]], 16);
  b.ring('goldLight', 0, 0, 4.26, 1.33, 1.33, 0.18, 16);
  for (let j = 0; j < 32; j++) {
    const t = j*PI/16, u = t+PI/16;
    const p = (r, y, a = t) => [r*cos(a), y, r*sin(a)];
    const edge = a => p(7.68/Math.max(Math.abs(sin(a)),Math.abs(cos(a))), 5.8, a);
    b.quad('ivory', edge(t), edge(u), p(6.2,5.8,u), p(6.2,5.8));
    if (j%4) continue;
    for (let i = 1; i < profile.length; i++) b.rod('teal', p(...profile[i-1]), p(...profile[i]), 0.076);
    b.rod('bronze', p(1.24,9), p(1.24,9.64), 0.055);
    b.rod('iron', p(1.24,4.5), p(1.24,9.06), 0.021);
    b.lathe('light', 1.23*cos(t), 1.23*sin(t), 3.93, [[0,0],[0.13,0.11],[0.105,0.33]], 8);
  }
}

// Glazed eight-petal sunbursts on the gallery and the street portal.
function rosette(b, x, y, z, r) {
  const p = (a, d) => [x+r*d*cos(a), y+r*d*sin(a), z];
  for (let j = 0; j < 8; j++) {
    const t = j*PI/4;
    b.quad(j%2 ? 'ivory' : 'jade', p(t,0.18), p(t-PI/8,0.55), p(t,1), p(t+PI/8,0.55));
  }
  b.quad('honey', p(0,0.19), p(PI/2,0.19), p(PI,0.19), p(-PI/2,0.19));
}

export function draw(b, sign) {
  gowd(b);
  roof(b);
  b.box('stoneRose', 0, -2, -10.6, 15, 7.8, 4.8);
  b.box('carved', 0, 5.51, -11.08, 15.36, 0.32, 4.22);
  b.box('ivory', 0, 2.61, 8.5, 2.8, 3.19, 0.6);
  b.floor('earth', 0, 8.72, 2.8, 1.02, 2.61);
  b.box('porcelain', 0, -2, 8.96, 3.25, 2.44, 0.46);
  for (const s of sides) {
    const x = 7.25*s;
    // Pierced sides with pointed glazed arches over the two tiers of seats.
    b.box('stoneRose', x, -2, 0, 0.5, 4.25, 16.4);
    b.box('teal', x, 2.09, 0, 0.63, 0.16, 16.4);
    b.box('carved', x, 5.18, 0, 0.5, 0.62, 16.4);
    for (const z of [-6.15,-2.05,2.05,6.15]) {
      b.box('clear', x, 2.25, z, 0.06, 2.93, 3.1);
      for (const d of sides) b.box('ivory', x, 2.25, z+1.8*d, 0.51, 2.93, 0.5);
      for (const d of [-1,0,1]) b.box('earth', x, 2.25, z+d*0.79, 0.15, 2.93, 0.058);
      b.box('bronze', x, 3.56, z, 0.15, 0.083, 3.1);
      const arch = (i, h) => [x, 3.64+1.18*Math.sqrt(1-Math.abs(i)/6)+h, z+i*1.55/6];
      for (let i = -6; i < 6; i++) {
        b.quad('teal', arch(i,0), arch(i+1,0), arch(i+1,0.18), arch(i,0.18));
        b.quad(i%2 ? 'brick' : 'stoneRose', arch(i,0.18), arch(i+1,0.18),
          [x,5.2,z+(i+1)*1.55/6], [x,5.2,z+i*1.55/6]);
      }
    }
    for (const j of [0,1]) {
      const u = (5.5+j*0.98)*s, y = 0.82+j*0.39;
      b.box('umber', u, 0.43, 0, 0.99, y-0.43, 15.8);
      for (let i = -6; i <= 6; i++) b.box('cherry', u, y, i*1.2, 0.83, 0.15, 1.15);
    }
    b.box('earth', 2.4*s, 0.44, 3.65, 1.14, 0.19, 0.6);
    pair(b, 2.4*s, 3.65, 0.63, 1.13, 'bronze');
    b.box('umber', 3.53*s, 0.44, -6.11, 2.67, 0.34, 4.18);
    pair(b, 2.96*s, -4.42, 0.78, 1.21, 'earth');
    pair(b, 4.1*s, -4.42, 0.78, 0.94, 'bronze');
    b.box('teal', 5.99*s, 1.36, -8.07, 1.43, 3.91, 0.26);
    rosette(b, 5.99*s, 3.59, -7.91, 0.64);
    for (const y of [2.26,4.78]) rosette(b, 5.99*s, y, -7.91, 0.38);
    b.box('goldLight', 4.28*s, 3.88, -8.13, 1.42, 0.09, 0.18);
    b.box('brick', 4.45*s, -2, 8.5, 6.1, 7.8, 0.6);
    b.box('carved', 4.45*s, -2, 8.81, 6.1, 2.97, 0.16);
    for (const a of [1.76, 3.52, 7.05]) b.box('stoneRose', a*s, 0.96, 8.86, 0.58, 4.57, 0.37);
    b.box('teal', 2.64*s, 0.96, 8.87, 1.14, 1.65, 0.17);
    rosette(b, 2.64*s, 1.84, 8.98, 0.52);
    b.box('cobalt', 5.29*s, 1.44, 8.86, 2.44, 3.19, 0.18);
    for (const j of [-1,0,1]) b.box('glass', 5.29*s+j*0.7, 1.61, 8.97, 0.62, 2.84, 0.08);
    for (const y of [1.44,3.66,4.6]) b.box('carved', 5.29*s, y, 8.98, 2.59, 0.085, 0.2);
    b.box('goldLight', 1.76*s, 1.77, 9.06, 0.17, 0.71, 0.11);
    b.box('carved', 0, 5.51, s*8.15, 15.36, 0.32, 1.64);
  }
  b.box('teal', 0, 2.61, 8.97, 6.44, 2.55, 0.47);
  b.box('carved', 0, 5.16, 9.01, 6.75, 0.21, 0.73);
  b.box('cobalt', 0, 3.74, -8.05, 6.6, 1.55, 0.3);
  for (const z of [-8.08,9.19]) {
    const y = z<0 ? 5.33 : 2.68;
    b.box('teal', 0, y, z, z<0 ? 14 : 6.45, 0.18, 0.17);
    for (let i = z<0 ? -19 : -8; i <= (z<0 ? 19 : 8); i++)
      b.box(i%2 ? 'ivory' : 'jade', i*0.36, y+0.04, z+0.09, 0.17, 0.1, 0.03);
  }
  for (const [y,z] of [[3.91,9.24],[4.52,-7.86]])
    sign(0, y, z, 6.07, 1.36, site.fa, site.name, '#112854', '#ffe6ad');
  equipment(b);
  sardam(b, sign);
}
