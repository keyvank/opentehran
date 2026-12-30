// OpenTehran scene.pack: crossing at 35.80821 N, 51.47147 E; four 53 × 16 m path bays.
// https://www.hamshahrionline.ir/details/196459 — pool corners, jets, globe lights and stair rill.
// https://en.wikipedia.org/wiki/Niavaran_Park — games and qanat. Pool profiles, sculpture and game terrace approximate.
export const site = {
  name: 'Niavaran Park', fa: 'بوستان نیاوران', kind: 'park',
  x: 6468, z: -12006, angle: 0.239, arrival: [0, 22.8, 0.065],
  caption: 'Four qanat-fed pools, plane-tree steps and open-air table tennis.',
  aliases: 'Niyavaran Park Bostan-e Niavaran پارک نیاوران',
  lots: [[0, -9, 55, 43]],
  solids: [
    [-25,-8,23.32,6.32], [25,-8,23.32,6.32], [-25,8,23.32,6.32], [25,8,23.32,6.32],
    [-6.5,-34,1.4,15], [6.5,-34,1.4,15], [-4.3,14.95,1.74,0.16], [13,20,1.5,0.16],
    [-10.5,23,1.37,0.77], [10.5,23,1.37,0.77], [-16,23,1.1,0.44], [16,23,1.1,0.44],
    [-21,-17.4,1,0.3], [21,-17.4,1,0.3], [-21,17.4,1,0.3], [21,17.4,1,0.3],
  ],
};

const sides = [-1, 1], water = 0.31;
const { sin, cos, PI } = Math;

// Thin ribbons let the long combs of nozzles read individually down the crosswalk.
function arc(b, x, z, dx, dz, rise, width) {
  const p = (t, r) => [x + t * dx + r, water + 4 * rise * t * (1 - t), z + dz * t + r * 0.6];
  for (let i = 0; i < 6; i++) {
    const t = i / 6, u = (i + 1) / 6;
    b.quad('spray', p(t, -width), p(t, width), p(u, width), p(u, -width));
  }
  const u = x + dx, v = z + dz;
  b.quad('spray', [u-0.31,0.34,v], [u,0.33,v-0.13], [u+0.29,0.34,v], [u,0.37,v+0.13]);
}

function basin(b, sx, sz) {
  const z = sz * 8;
  // Subdivide both the lining and the coping on the sloping Shemiran ground.
  const edge = (u, side, inset) => [
    sx * (u + (u === 2 ? -inset : u === 48 ? inset : 0)),
    z + side * ((u === 2 || u === 48 ? 4.5 : 6) + inset),
  ];
  const at = ([x, v], y) => [x, y, v];
  function rim(a, c, d, e) {
    b.wall('teal', a, c, 0.25, 0.17);
    b.wall('porcelain', e, d, -0.02, 0.44, Math.hypot(d[0]-e[0], d[1]-e[1]) / 2, 0.28);
    b.quad('carved', ...[a,c,d,e].map(q => at(q, 0.42)));
  }
  const cuts = [2,5,9,13,17,21,25,29,33,37,41,45,48];
  for (const s of sides) {
    const end = s < 0 ? 2 : 48;
    rim(edge(end,-1,0), edge(end,1,0), edge(end,1,0.32), edge(end,-1,0.32));
    for (let i = 1; i < cuts.length; i++) {
      const u = cuts[i-1], v = cuts[i], a = edge(u,s,0), c = edge(v,s,0);
      rim(a, c, edge(v,s,0.32), edge(u,s,0.32));
      b.quad('poolTile', at(a,water), at(c,water), [c[0],water,z], [a[0],water,z], (v-u)/4, 1.5);
    }
  }
  for (let i = 0; i < 34; i++) {
    const x = sx * (5.2 + i * 1.2);
    arc(b, x, sz * 2.12, 0, sz * (2.65 + 0.14 * sin(i)), 0.83, 0.021);
    if (i % 3 === 0) b.floor('light', x, sz * 1.84, 0.12, 0.12, 0.43);
  }
  for (const u of [12, 35]) {
    const x = sx * u, high = u === 12 ? 2.7 : 1.8;
    b.disc('teal', x, z, 0.25, 0.52, 0.52, 0.12, 12);
    b.ring('goldLight', x, z, 0.38, 0.45, 0.45, 0.08, 12);
    b.lathe('spray', x, z, water, [[0.15,0],[0.085,high],[0.36,high+0.5],[0.55,high+0.37]], 7);
    for (let j = 0; j < 10; j++) {
      const t = j * PI / 5;
      arc(b, x, z, 2.8 * cos(t), 2.8 * sin(t), high * (j % 2 ? 0.73 : 1), 0.052);
    }
    b.ring('spray', x, z, 0.35, 3.04, 3.04, 0.041, 24);
  }
}

function pondLife(b) {
  // Twinned white fish winding up a fluted stem on a dark square island.
  b.box('metal', 5, 0.24, 8, 1.62, 0.52, 1.62);
  b.box('carved', 5, 0.76, 8, 1.71, 0.08, 1.71);
  b.lathe('ivory', 5, 8, 0.84, [[0.82,0],[0.65,0.19],[0.26,0.26],[0.15,0.62],
    [0.35,0.7],[0.2,0.78],[0.32,1.1],[0.37,1.14],[0.22,1.18]], 12, 1, 0.14);
  for (const s of sides) {
    const p = i => [5 + s * 0.17 * cos(i), 2 + i * 0.19, 8 + s * 0.17 * sin(i)];
    const r = [0.055,0.095,0.14,0.17,0.13,0.02];
    for (let i = 0; i < 5; i++) b.rod('carved', p(i), p(i+1), r[i], r[i+1], 7);
    b.quad('ivory', p(2), [5+s*0.45,2.46,8], [5+s*0.37,2.59,8], p(3));
    const x = 3.9 + s * 0.56, z = 11 + 0.4 * s;
    b.ring('spray', x, z, 0.34, 0.5, 0.24, 0.022, 14);
    b.ball('ivory', x, 0.385, z, 0.29, 0.139, 0.15, 7);
    b.ball(s > 0 ? 'teal' : 'white', x+0.18, 0.55, z, 0.105, 0.118, 0.1, 6);
    b.box('orange', x+0.31, 0.51, z, 0.12, 0.046, 0.088);
  }
}

function lamp(b, x, z) {
  b.rod('teal', [x,0,z], [x,3.8,z], 0.087, 0.046);
  for (const s of [-1,0,1]) {
    const u = x + s * 0.43, y = s ? 3.52 : 3.77;
    if (s) b.rod('teal', [x,3.03,z], [u,y,z], 0.037, 0.027, 5);
    b.lathe('light', u, z, y, [[0,0],[0.16,0.08],[0.17,0.21],[0,0.34]], 7);
  }
  b.floor('lampPool', x, z, 8, 8, 0.21);
}

function stair(b) {
  // Short flights and long landings take up the grade either side of the water channel.
  b.floor('porcelain', 0, -18.5, 10.2, 1, 0.12, 2);
  for (let i = 0; i < 4; i++) {
    const front = -19 - i * 7.5;
    for (const s of sides) {
      const x = s * 6.5;
      b.box('porcelain', x, -0.1, front-3.75, 2.8, 0.7, 7.5);
      b.floor('leaf', x, front-3.75, 2.48, 7.16, 0.61);
      b.tree(x, front-3.75, 9.5 + 1.4 * cos(i), 'plane', 0.6);
      for (const d of [1.2, 2.4, 5.1, 6.3]) b.tree(x, front-d, 1.06, 'hedge', 0.6);
      if (i % 2 === 0) lamp(b, s * 4.75, front-2);
    }
    for (let j = 0; j <= 5; j++) {
      const z = front - j * 0.6, y = 0.2 + j * 0.068, back = j === 5 ? front - 7.5 : z - 0.6;
      const tread = (key, a, c, dy) => {
        const h = y + dy, top = (j === 5 ? 0.08 : y - 0.045) + dy;
        b.wall(key === 'poolTile' ? 'spray' : 'carved', [a,z], [c,z], h-0.13, 0.13);
        b.quad(key, [a,h,z], [c,h,z], [c,top,back], [a,top,back], 2, 0.34);
        if (!dy) b.quad('carved', [a,h,z], [a,h-0.08,z], [a,top-0.08,back], [a,top,back]);
      };
      for (const s of sides) tread('porcelain', s * 0.39, s * 5.1, 0);
      tread('poolTile', -0.39, 0.39, -0.05);
    }
  }
}

function games(b, s) {
  const x = s * 10.5, u = s * 16;
  b.floor('pavers', s * 13, 22.5, 12, 9, 0.125, 3.3);
  b.box('enamelBlue', x, 0.8, 23, 2.74, 0.086, 1.525);
  for (const d of sides) {
    b.box('carved', x+d*0.87, 0.08, 23, 0.19, 0.72, 1.22);
    b.floor('white', x+d*1.35, 23, 0.03, 1.52, 0.894);
    b.floor('white', x, 23+d*0.74, 2.74, 0.03, 0.894);
    b.disc(d > 0 ? 'red' : 'iron', x+d*0.94, 23+d*0.35, 0.89, 0.11, 0.09, 0.023, 9);
    b.box('bronze', x+d*1.08, 0.89, 23+d*0.35, 0.14, 0.024, 0.04);
    b.box('carved', u+d*0.92, 0.08, 23, 0.4, 0.49, 0.8);
  }
  b.floor('white', x, 23, 2.74, 0.02, 0.894);
  b.box('slate', x, 0.89, 23, 0.022, 0.153, 1.68);
  b.box('ivory', x, 1.043, 23, 0.026, 0.014, 1.68);
  b.box('porcelain', u, 0.08, 23, 0.38, 0.76, 0.38);
  b.box('slate', u, 0.84, 23, 0.88, 0.09, 0.88);
  for (let i = 0; i < 8; i++) for (let j = i % 2; j < 8; j += 2)
    b.floor('ivory', u+(i-3.5)*0.1, 23+(j-3.5)*0.1, 0.1, 0.1, 0.936);
  if (s > 0) for (const d of sides) {
    for (const [file, rank, h] of [[3.5,-1.5,0.14],[0.5,-0.5,0.08],[1.5,2.5,0.08],[2.5,-3.5,0.11]])
      b.lathe(d > 0 ? 'ivory' : 'umber', u+d*file/10, 23+d*rank/10, 0.936,
        [[0.033,0],[0.014,h*0.55],[0.026,h*0.8],[0,h]], 6);
  }
}

export function draw(b, sign) {
  for (let x = -52; x <= 52; x += 4) for (let z = -16; z <= 16; z += 4)
    b.floor('porcelain', x, z, 4, 4, 0.12, 2);
  for (let i = -18; i <= 18; i++) for (const s of sides) {
    b.floor('brick', s * (i % 2 ? 1.2 : 0.72), i, 0.46, 0.46, 0.153);
    b.floor('stoneRose', i*2.7, s * 0.74, 0.44, 0.44, 0.156);
  }
  for (const s of sides) {
    for (const d of sides) {
      basin(b, s, d);
      lamp(b, s * 8, d * 15.6);
      b.box('carved', s * 21, 0.09, d * 17.4, 2.2, 0.1, 0.81);
      b.bench(s * 21, d * 17.4, d > 0 ? PI : 0);
      for (let i = 0; i < 8; i++) {
        const x = s * (5 + i * 6.4);
        b.tree(x, d * (30 + 2.5 * sin(i)), 12 + cos(i*4) * 3, i % 3 ? 'cedar' : 'plane');
        if (i >= 3) b.tree(x, d * 21, 10 + i % 4, 'plane');
      }
      for (const z of [4,10,16]) b.tree(s * 56, d*z, 11 + z/4, 'cypress');
    }
    games(b, s);
    for (const [x,z,w,d,key] of [[4.7,19.6,1.9,0.85,'rose'], [11.6,-20.6,2.9,1.14,'lemon']]) {
      b.disc('carved', s*x, z, -0.02, w+0.14, d+0.14, 0.25, 16);
      b.flowerBed(s*x, z, w, d, key);
    }
    for (let i = 0; i < 6; i++) b.tree(s * (3.3+i*0.62), 20.8, 0.74, 'hedge');
    for (let i = 0; i < 5; i++) b.tree(s * (15+i*7), -42+3*sin(i), 14, i % 2 ? 'plane' : 'cedar');
  }
  b.tree(-21, -25, 20, 'plane');
  for (let i = 0; i < 4; i++) b.floor('pavers', 0, 20+i*4, 5, 4, 0.124, 3);
  pondLife(b);
  stair(b);
  function panel(x, z, w, fa, en) {
    for (const s of sides) b.box('teal', x+s*(w/2-0.18), 0, z, 0.11, 2.16, 0.11);
    b.box('teal', x, 1.02, z, w+0.14, 1.1, 0.12);
    b.box('goldLight', x, 2.12, z, w+0.18, 0.037, 0.15);
    sign(x, 1.58, z+0.09, w, 0.87, fa, en, '#105646', '#fff4d6', 0);
  }
  panel(-4.3, 14.95, 3.36, site.fa, site.name);
  panel(13, 20, 2.86, 'شطرنج و پینگ‌پنگ', 'Chess & table tennis');
}
