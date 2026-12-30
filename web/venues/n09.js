export const venue = {
  name: 'Moel Café', fa: 'کافه موئل',
  // Motifa, 6 Jan 2021: night cover, street pan 0:01–0:17, oblique details 0:18–0:29, stills 0:30–end.
  photos: ['https://www.aparat.com/v/q976e4b'],
  observed: 'Motifa identifies this Tehran installation as کافه موئل. The theatre posters immediately to its left fit the Shahrzad Theatre side of the Neauphle-le-Château frontage at Razi (OpenStreetMap node 6321282186). One deep bay, fluted black jambs with sunbursts, gas fittings, divided glazing, folded gate, patterned metal fascia and luminous script below an offset pale stone overhang.',
  estimated: 'Installation-era frontage; the film does not give a street number or establish the current finish. Scale from workers and door, pale approach levelled, doors shown open. The rear stair, shelves and lights are interpretations of glimpses through the glass. Room depth and upper storey truncated.',
  width: 4.5, depth: 5.8, entry: 0.05,
  eye: [-1.12, 5.05, 0.16], aim: [-0.08, -0.18],
  solids: [
    [-2.17, -3, 0.08, 2.8], [2.17, -3, 0.08, 2.8], [0, -5.72, 2.25, 0.08],
    [-2.04, -0.56, 0.21, 0.56], [2.06, -0.59, 0.19, 0.53],
    [-1.4, -1.08, 0.75, 0.06], [1.47, -1.08, 0.72, 0.06],
    [-0.67, -1.46, 0.06, 0.38], [0.77, -1.46, 0.06, 0.38],
    [-1.52, -1.48, 0.57, 0.33], [1.57, -1.48, 0.52, 0.33], [0, -5.06, 2.1, 0.6],
  ],
};

const iron = 'metal:#303539', edge = 'metal:#171b20', steel = 'metal:#797f80';
const light = 'glow:#e3efff', stone = 'stone:#dbd6ca', glass = 'glass:#5c7077';

// Each paired cut in the folded sheet repeats the two lobes of the lettering.
function fascia(b, sign) {
  b.box('metal:#3b4045', 0, 3.22, -0.15, 4.5, 1.76, 0.3);
  b.box(edge, 0, 3.21, -0.145, 4.5, 0.018, 0.298);
  const rows = [
    '  r  l r l r  l r  l', 'llrlDDDDDDDDDDDDDrlr', 'rrrl UUUUUUUUUUU lrl',
    ' lDlrDDDDDDDDDDDlrr ', 'r rUUUUUUUUUUUUUUUr ', ' l  rDlDDDDrDDDlr rl',
    ' U U lU UUUUUUr Ulr ', 'r r     lr  lrrr  l ', ' l       rlll rr lrl',
    'lr       l r l r l r', '            l   r  l', ' r       rlr l r lrl',
  ];
  rows.forEach((row, j) => [...row].forEach((ch, i) => {
    if (ch === ' ') return;
    const pair = ch === 'U' || ch === 'D', up = ch === 'U' || ch === 'r';
    const x = (i - 9.5) * 0.221, y = 4.862 - 0.139 * j;
    if (x > -1.54 && x < 0 && y < 4.08) return;
    const lift = up ? 0.006 : 0.019 + 0.005 * ((i * 3 + j) % 4);
    for (const dir of pair ? [-1, 1] : [ch === 'l' ? -1 : 1]) {
      const p = (u, v, z) => [x + dir * (0.003 + u * 0.06), y + (up ? 1 : -1) * (v - 0.5) * 0.082, z];
      const bands = [[0,0.5,0], [0.1,0.83,0], [0.34,1,0], [0.65,1,0], [0.9,1,0.17], [1,1,0.5]];
      for (let k = 1; k < bands.length; k++) {
        const [v, a, l] = bands[k - 1], [w, c, r] = bands[k];
        const z = 0.003 + lift * v, t = 0.003 + lift * w;
        b.quad(up ? 'metal:#22282c' : 'metal:#494f54', p(l,v,z), p(a,v,z), p(c,w,t), p(r,w,t));
        b.quad(edge, p(a,v,0), p(c,w,0), p(c,w,t), p(a,v,z));
        b.quad(edge, p(l,v,0), p(r,w,0), p(r,w,t), p(l,v,z));
      }
      b.quad(up ? edge : '#b29a76', p(1,1,0), p(0.5,1,0), p(0.5,1,lift+0.003), p(1,1,lift+0.003));
    }
  }));

  // White acrylic caps on deep black channel letters. Sweep the actual squared-off موئل strokes.
  const arc = (x, y, r, start, end, n = 9) => Array.from({ length: n+1 }, (_, i) => {
    const t = (start + (end-start)*i/n) * Math.PI / 2;
    return [x+r*Math.cos(t), y+r*Math.sin(t)];
  });
  function stroke(path, half = 0.017, z = 0.091, loop = false) {
    const cross = ([x,y], [u,v]) => [(y-v)/Math.hypot(u-x,v-y), (u-x)/Math.hypot(u-x,v-y)];
    const pts = path.map(([x,y], i) => {
      const prev = path[i-1] || (loop && path.at(-2)), next = path[i+1] || (loop && path[1]);
      const a = prev ? cross(prev, path[i]) : cross(path[i], next);
      const c = next ? cross(path[i], next) : a;
      const m = half / (1 + a[0]*c[0] + a[1]*c[1]);
      return (s,t) => [x-1.446+s*m*(a[0]+c[0]), 3.612+y+s*m*(a[1]+c[1]), t];
    });
    for (let i=1; i<pts.length; i++) {
      const a=pts[i-1], c=pts[i];
      b.quad(light, a(-1,z), c(-1,z), c(1,z), a(1,z));
      for (const s of [-1,1]) b.quad(edge, a(s,0), c(s,0), c(s,z), a(s,z));
    }
    if (!loop) for (const p of [pts[0], pts.at(-1)]) b.quad(edge, p(-1,0), p(1,0), p(1,z), p(-1,z));
  }
  stroke([...arc(0.156,0.22,0.156,1,2), [0,0], ...arc(0.155,0.16,0.16,-1,0), [0.315,0.376]]);
  stroke([[0.329,0.189], ...arc(0.469,0.346,0.157,-1,0), [0.626,0.375]], 0.017, 0.089);
  stroke([[0.577,0.416],[0.621,0.454],[0.567,0.474],[0.57,0.516],[0.598,0.529]], 0.014);
  stroke([...arc(0.885,0.174,0.173,-1,-2), [0.712,0.376], ...arc(0.867,0.2,0.176,1,0)]);
  stroke(arc(0.869,0.194,0.084,0,4,26), 0.016, 0.09, true);
  stroke([[1.043,0.2],[1.043,0], ...arc(1.195,0.168,0.168,-1,0), [1.363,0.376],
    ...arc(1.219,0.2,0.176,1,2)], 0.017, 0.093, true);
  b.box(edge, -0.764, 3.342, 0.041, 1.409, 0.15, 0.082);
  for (const x of [-1.395,-0.133]) b.box(light, x, 3.376, 0.085, 0.078, 0.082, 0.01);
  sign(-0.764, 3.417, 0.086, 1.255, 0.147, '', 'CAFE`  RESTAURANT', 'transparent', '#f7fbff');
}

function jamb(b, x, width) {
  b.box(iron, x, 0, -0.354, width, 3.22, 0.348);
  for (const dx of [-0.31,-0.1,0.1,0.31]) {
    for (const [y,h] of [[0.08,1.97],[2.54,0.66]])
      b.box('metal:#464d53', x+dx*width, y, -0.176, 0.014, h, 0.019);
  }
  // Stamped rosette on the square end of each stile.
  b.box(edge, x, 2.124, -0.174, 0.312, 0.313, 0.016);
  const center = [x,2.28,-0.132];
  for (let i=0; i<16; i++) {
    const p = (a,r,z) => {
      const t = a*Math.PI/8, k = r / Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t)));
      return [x+k*Math.cos(t), 2.28+k*Math.sin(t), z];
    };
    b.quad('metal:#505459', center, p(i-0.44,0.116,-0.16), p(i,0.149,-0.158), p(i,0.096,-0.136));
    b.quad(iron, center, p(i+0.44,0.116,-0.16), p(i,0.149,-0.158), p(i,0.096,-0.136));
  }
  b.ball(steel, x, 2.28, -0.132, 0.031, 0.031, 0.022);
}

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  const rod = (k,a,c,r) => b.rod(k,a,c,r,r,10);
  box('stone:#b9b4a9', 0,-0.17,-2.9, 4.5,0.17,5.8);
  box('plaster:#706762', 0,0,-5.72, 4.5,3.38,0.16);
  for (const s of [-1,1]) box('plaster:#b3ada3', s*2.17,0,-3.08, 0.16,3.38,5.12);
  box('plaster:#b4afa4', 0,3.22,-3.05, 4.5,0.16,5.5);
  // Stained stone spandrel, aluminium slider, and the box projecting above the right two thirds.
  box('concrete:#a9a49c', 0,3.38,-3.035, 4.5,3.86,5.53);
  box(stone, -2.104,4.98,-0.164, 0.292,2.26,0.212);
  box('stone:#cac3b6', -1.298,4.98,-0.202, 1.32,0.876,0.136);
  for (const [x,w,h] of [[-1.94,0.096,0.23],[-1.85,0.066,0.28],[-1.52,0.04,0.12],[-1.41,0.053,0.48],[-1.13,0.082,0.42],[-0.92,0.062,0.27],[-0.86,0.07,0.13]]) {
    b.quad('#a59c90', [x,5.85,-0.13],[x+w,5.85,-0.13],
      [x+w*0.61,5.85-h,-0.13],[x+w*0.48,5.85-h,-0.13]);
  }
  box(steel, -1.298,5.85,-0.174, 1.32,0.04,0.228);
  for (const [x,w,k] of [[-1.626,0.646,'#8297aa'],[-0.967,0.652,'#acc4ca']])
    box(k, x,5.89,-0.242, w,1.32,0.056);
  box('#718c9c', -1.3,6.73,-0.2, 1.30,0.47,0.03);
  for (const x of [-1.93,-1.288,-0.66]) box('metal:#c3c4bd', x,5.89,-0.174, 0.046,1.35,0.09);
  for (const y of [6.68,7.19]) box('metal:#d3d4d1', -1.298,y,-0.16, 1.32,0.05,0.092);
  box('stone:#beb9ae', 0.806,4.98,0.093, 2.888,2.26,0.726);
  for (let i=0;i<4;i++) for (let j=0;j<4;j++)
    box(stone, -0.277+i*0.722,4.98+j*0.565,0.468, 0.714,0.558,0.024);
  box('glow:#ffe4ad', 0.763,4.953,0.056, 2.74,0.021,0.021);
  fascia(b, sign);

  // Pale stone apron with an inset darker band and sill.
  for (let i=-2;i<=2;i++) b.floor(stone, i*0.75,-0.545,0.744,1.074,0.004);
  for (const z of [-0.18,-0.957]) b.floor('stone:#70706b', 0,z,3.74,0.034,0.008);
  box(steel, 0,0,-1.08, 3.84,0.015,0.1);
  jamb(b, -2.053, 0.394);
  jamb(b, 2.086, 0.328);
  // Gas regulator and the two small indigo utility labels behind it.
  for (const x of [-2.15,-1.998]) {
    box('#26214e', x,2.002,-0.17, 0.134,0.107,0.017);
    for (const y of [2.018,2.088]) box('#b8b8ce', x,y,-0.159, 0.102,0.006,0.004);
  }
  box('#396591', 2.153,2.025,-0.17, 0.101,0.075,0.016);
  rod(iron,[-2.102,0,-0.12],[-2.102,3.21,-0.12],0.018);
  for (const y of [0.23,1.66,2.62]) box(steel,-2.102,y,-0.141,0.051,0.019,0.09);
  rod(iron,[-2.24,2.104,-0.113],[-2.002,2.104,-0.113],0.02);
  rod(steel,[-2.174,1.772,-0.118],[-1.943,1.772,-0.118],0.027);
  b.lathe('metal:#b4bdbb',-2.139,-0.118,1.7,[[0.032,0],[0.042,0.08],[0.065,0.093],[0.064,0.112],[0.03,0.13],[0.014,0.174]],12);
  for (const [z,r] of [[-0.11,0.108],[-0.075,0.092],[-0.047,0.046]])
    rod('metal:#c0c6c2',[-1.953,1.772,z-0.037],[-1.953,1.772,z],r);
  b.ball(steel,-1.953,1.772,-0.045,0.018);

  // Right-hand concertina grille folded up just inside the mouth.
  for (let i=0;i<7;i++) {
    const z=-0.49-i*0.084;
    box(steel,1.964,0.018,z,0.054,3.18,0.025);
    if (i<6) for (let j=0;j<5;j++) for (const s of [-1,1])
      rod(steel,[1.926+s*0.008,0.08+j*0.614,z-0.042-s*0.042],[1.926+s*0.008,0.68+j*0.614,z-0.042+s*0.042],0.009);
  }
  for (const s of [-1,1]) {
    const x=0.07+s*1.98;
    box(stone,x,0,-0.796,0.079,3.21,0.56);
    for (const y of [0.72,1.83,2.16]) box(iron,x,y,-0.8,0.09,0.036,0.57);
    box(iron,x,0,-0.536,0.094,3.22,0.044);
  }
  box('wood:#684937',0,3.169,-0.692,3.81,0.05,0.812);
  for (const x of [-1.32,0,1.32]) {
    b.disc(edge,x,-0.644,3.154,0.075,0.075,0.02);
    b.disc('glow:#ffd594',x,-0.644,3.143,0.051,0.051,0.013);
  }
  for (const x of [-1.818,-0.691,0.791,1.918]) box(iron,x,0,-1.08,0.062,3.163,0.09);
  box(iron,0.05,2.148,-1.08,3.8,0.066,0.098);
  box('metal:#454a4a',0.05,2.214,-1.078,1.422,0.95,0.052);
  for (const s of [-1,1]) {
    const x=0.05+1.304*s, door=0.05+0.72*s;
    box(iron,x,0,-1.08,1.073,0.673,0.071);
    for (const y of [0.67,1.83]) box(iron,x,y,-1.08,1.072,0.052,0.09);
    b.quad(glass,[x-0.54,0.68,-1.075],[x+0.54,0.68,-1.075],[x+0.54,3.165,-1.075],[x-0.54,3.165,-1.075]);
    for (const y of [0.62,2.083]) box(iron,door,y,-1.466,0.046,0.059,0.72);
    for (const z of [-1.134,-1.798]) box(iron,door,0.018,z,0.05,2.122,0.05);
    box(iron,door,0.021,-1.466,0.04,0.598,0.65);
    b.quad(glass,[door,0.677,-1.798],[door,0.677,-1.134],[door,2.09,-1.134],[door,2.09,-1.798]);
    const pull=door-s*0.081;
    rod(steel,[pull,0.85,-1.779],[pull,1.29,-1.779],0.013);
    for (const y of [0.877,1.263]) rod(steel,[pull,y,-1.779],[door,y,-1.779],0.012);

    // Narrow glimpses of amber light and goods behind the sidelights.
    box('#2c2622',x,0,-1.495,1.006,0.76,0.625);
    box('wood:#754832',x,0.758,-1.495,1.022,0.055,0.64);
    for (let i=0;i<6;i++) {
      const u=x-0.412+i*0.16, h=0.141+((i*3+2+s)%5)*0.024;
      if (s>0 && i%3!==0) {
        b.disc(i%2 ? '#794123' : '#b87e44', u,-1.34,0.813,0.064,0.064,h,14);
        b.disc(steel,u,-1.34,0.813+h,0.067,0.067,0.021,14);
        continue;
      }
      b.lathe(['#6e3718','#3d4833','#935021'][i%3],u,-1.37,0.813,
        [[0.043,0],[0.044,h],[0.018,h+0.038],[0.017,h+0.105]],10);
      b.disc('#d5b177',u,-1.37,0.849,0.045,0.045,0.073,10);
      b.disc(edge,u,-1.37,0.905+h,0.019,0.019,0.021,10);
    }
    box('glow:#ffae64',x,1.821,-1.184,0.87,0.022,0.026);
    box('wood:#493a30',x,2.225,-1.434,1.14,0.08,0.64);
    if (s<0) {
      for (let i=0;i<4;i++) box('wood:#aa6b41',x,2.305+i*0.096,-1.68,1.067,0.091,0.043);
      for (let i=0;i<5;i++) b.ball(steel,x-0.38+i*0.188,2.723,-1.69,0.079,0.05,0.071);
    } else for (let i=0;i<5;i++) {
      const u=x-0.38+i*0.19;
      b.disc(i%2 ? '#352d28' : '#5a3722',u,-1.37,2.305,0.069,0.069,0.334,12);
      b.disc(iron,u,-1.37,2.635,0.074,0.074,0.037,12);
    }
  }
  // The diagonal flight seen across the middle of the opening.
  for (let i=0;i<13;i++) {
    const x=1.72-i*0.277, y=0.183*(i+1);
    box('plaster:#887b71',x,0,-5.05,0.277,y,1.13);
    box('wood:#543726',x,y,-5.047,0.293,0.026,1.144);
    if (i%2===0) rod(iron,[x,y,-4.507],[x,y+0.85,-4.507],0.018);
  }
  box('plaster:#887b71',-1.917,2.182,-5.05,0.346,0.197,1.13);
  box('wood:#543726',-1.918,2.379,-5.047,0.344,0.026,1.144);
  rod(edge,[1.72,1.033,-4.507],[-1.604,3.229,-4.507],0.032);
}
