// OSM search.gz «انجمن خوشنویسان ایران» marks the garden; scene.pack (10,-31) roof to its north.
// https://www.cgie.org.ir/fa/article/237865/انجمن-خوشنویسان-ایران،-مجتمع-فرهنگی-هنری — ten columns, twin pools.
// https://www.kojaro.com/attraction/64486-calligraphers-society-garden/ — southern arcade and garden.
// Heights, planting, the penmanship room and the silver ribbon sculpture are interpretations.
const sides = [-1, 1];
const piers = Array.from({length: 10}, (_, i) => (i - 4.5) * 2.5);
export const site = {
  name: 'Iranian Calligraphers Association Garden', fa: 'باغ انجمن خوشنویسان ایران', kind: 'museum',
  x: 4086, z: -11598, angle: .195, level: true,
  // Approach along the pool walk, clear of the Chai Bar gallery to the south.
  arrival: [.9, 23, .25], aim: [0, 7.5],
  caption: 'Dezashib · Walk between the twin pools to a reed pen and a study of the letter nūn',
  aliases: 'Iran Calligraphers Association Chalipa Mansion Khoshnevisan Dezashib Chai Bar دزاشیب چلیپا خوشنویسی',
  lots: [[0, 0, 12, 8.5], [-2, 26, 6, 8]],
  solids: [[0,-4.15,11.56,4.15], [0,.8,1.48,.8], [-1.65,19.1,1,.65],
    ...piers.map(x => [x,7.72,.35,.4]),
    ...sides.flatMap(s => [[6.92*s,2.7,4.64,2.7], [1.73*s,5.4,.55,.12],
      [6.15*s,14.55,3.06,3.06], [1.54*s,8.78,.37,.37]])],
};

function diamond(b, key, x, y, z, w, h = w) {
  b.quad(key, [x-w,y,z], [x,y-h,z], [x+w,y,z], [x,y+h,z]);
}

function exhibit(b, sign) {
  b.box('teal', 0, .05, .02, 4.57, 3.73, .07);
  b.box('bronze', 0, 1.28, .08, 2.65, 2.28, .1);
  b.box('cobalt', 0, 1.34, .14, 2.53, 2.16, .04);
  b.box('ivory', 0, 1.45, .16, 2.31, 1.94, .03);
  for (const s of sides) for (const t of sides)
    diamond(b, 'honey', 1.135*s, 2.42+.962*t, .18, .16);
  // Nūn: pressure swells along the bowl; the dot is one square cut of the qalam.
  const nib = (a, edge) => {
    const w = .008 + .102*Math.sin(Math.PI*a)**1.4, t = a*3.65;
    return [(.84+edge*w)*Math.cos(t), 2.78-(.9+edge*w)*Math.sin(t), .19];
  };
  for (let i = 0; i < 30; i++)
    b.quad('iron', nib(i/30,-1), nib(i/30,1), nib((i+1)/30,1), nib((i+1)/30,-1));
  diamond(b, 'iron', .04, 2.72, .19, .158, .124);
  b.wall('cherry', [.8,.19], [.95,.19], 1.65, .15);
  b.box('umber', 0, .05, 1.08, 2.62, .89, .69);
  b.box('bronze', 0, .94, 1.08, 2.77, .05, .83);
  sign(0, .66, 1.44, 1.28, .34, 'خط نستعلیق', 'Nasta’liq', '#144245', '#ffe8bd');
  // Tilted leaves on a wooden cradle, gilded borders, ink and a cut reed.
  for (const s of sides) {
    const page = (u, v, h) => [s*u-.25, 1.19-.11*u-.19*v+h, 1.06+v];
    const strip = (key, a, d, v, w, h) => b.quad(key, page(a,v,h), page(d,v,h),
      page(d,v+w,h), page(a,v+w,h));
    b.rod('earth', page(.44,-.29,0), page(.44,.29,-.16), .04);
    b.rod('earth', page(.44,.29,0), page(.44,-.29,-.22), .04);
    strip('cherry', 0, .66, -.34, .68, 0);
    strip('honey', 0, .63, -.32, .64, .008);
    strip('ivory', 0, .6, -.29, .58, .015);
    for (let i = 0; i < 6; i++) strip('umber', .06, i%2 ? .52 : .45, i*.076-.2, .019, .021);
  }
  b.lathe('bronze', .91, 1, .99, [[.13,0],[.16,.11],[.09,.18],[.12,.22],[.07,.22]], 12);
  b.disc('iron', .91, 1, 1.17, .08, .08, .02, 12);
  b.rod('earth', [.91,1.18,1], [1.18,1.68,.93], .022, .035);
  b.box('goldLight', 0, 3.65, .5, 2.25, .05, .14);
  b.box('bronze', 0, 3.7, .31, 2.4, .08, .62);
}

// Each brick arch has a deep reveal and a band of individually laid voussoirs.
function arcade(b, x) {
  const p = (i, z, r = .95) => [x+r*Math.cos(i*Math.PI/14), 2.38+r*Math.sin(i*Math.PI/14), z];
  const crown = i => [p(i,8.1)[0], 3.8, 8.1];
  for (let i = 0; i < 14; i++) {
    const j = i+1;
    b.quad('stoneRose', p(i,8.1), crown(i), crown(j), p(j,8.1));
    b.quad('carved', p(i,8.1), p(i,7.34), p(j,7.34), p(j,8.1));
    b.quad(i%2 ? 'stoneRose' : 'brick', p(i,8.12), p(j,8.12), p(j,8.12,1.095), p(i,8.12,1.095));
    b.quad('ivory', p(i,8.13,1.095), p(j,8.13,1.095), p(j,8.13,1.13), p(i,8.13,1.13));
    b.quad('stoneRose', p(i,7.34), p(j,7.34), [crown(j)[0],3.8,7.34], [crown(i)[0],3.8,7.34]);
  }
  for (const y of [3.72,7.99]) {
    b.disc('bronze', x, 6.42, y, .17, .17, .07, 8);
    b.floor('goldLight', x, 6.42, .23, .23, y-.003);
  }
  b.floor('lampPool', x, 6.5, 3.95, 4.7, .092);
}

// The mansion is level; the terrace runs down two different slopes of the terrain grid.
const grade = (x,z) => -.042*x - .043*z - .015*Math.max(0,z-13);
function garden(b) {
  const path = (x,z) => [x,grade(x,z)+.111,z];
  for (const [a,d] of [[8.9,13],[13,24]]) {
    b.quad('pavers', path(-3.1,d), path(3.1,d), path(3.1,a), path(-3.1,a), 2, (d-a)/3);
    for (const s of sides) {
      const x = 3.1*s;
      b.quad('stoneRose', path(x,d), path(x,a), [x,-2,a], [x,-2,d]);
    }
  }
  b.quad('stoneRose', path(-3.1,24), path(3.1,24), [3.1,-2,24], [-3.1,-2,24]);
  for (const s of sides) {
    const x = s*6.15, y = grade(x,14.55)+.35;
    b.box('porcelain', x, -2, 14.55, 6.12, y+2, 6.12);
    b.floor('poolTile', x, 14.55, 5.67, 5.67, y+.014, 3.2);
    for (const t of sides) {
      b.box('carved', x+2.94*t, y, 14.55, .24, .085, 6.1);
      b.box('carved', x, y, 14.55+2.94*t, 5.64, .085, .24);
    }
    b.box('leaf', s*2.88, -1.6, 14.55, .56, y+1.79, 6.2);
    for (let i = 0; i < 44; i++) {
      const u = s*2.88+.18*Math.cos(4*i), z = 11.6+.137*i, h = y+.28+.06*Math.sin(i);
      for (const t of sides) b.quad(i%5 ? 'rose' : 'white', [u-.1,h,z-.08*t], [u-.04,h-.12,z],
        [u+.04,h-.12,z], [u+.1,h,z+.08*t]);
    }
    b.lathe('cast', s*1.54, 8.78, .075, [[.19,0],[.35,.48],[.38,.6],[.26,.62]], 12);
    for (let i = 0; i < 13; i++) {
      const t = i*2.4, r = .24+.14*Math.cos(i);
      b.rod('leaf', [s*1.54,.6,8.78], [s*1.54+r*Math.cos(t),2-r*1.8,8.78+r*Math.sin(t)], .076,.008,4);
    }
    for (const [u,z,h] of [[12,11,13],[10.4,17.4,15],[9,21,11]])
      b.tree(u*s, z, h, 'plane');
  }
  // Freestanding calligraphic flourish by the water, kept off the walking line.
  const x = -1.65, z = 19.1, y = grade(x,z)+.35;
  b.box('slate', x, -1.7, z, 2, y+1.7, 1.3);
  const stroke = [[.82,.9,.025],[.46,.34,.12],[-.07,.06,.17],[-.56,.26,.185],[-.79,.72,.16],
    [-.72,1.19,.13],[-.32,1.74,.11],[.43,2.23,.16],[.52,2.54,.18],[.19,2.71,.12],
    [-.15,2.55,.1],[-.08,2.24,.13],[.28,2.06,.14],[.64,1.77,.04]];
  // Sweep a flattened section along a quadratic spline so each turn catches the light.
  let prev;
  for (let i = 0; i < stroke.length; i++) {
    const a = stroke[i-1] || stroke[i], c = stroke[i+1] || stroke[i];
    for (let j = 0; j < 5; j++) {
      const t = j/5, d = 1-t;
      const [u,h,r] = stroke[i].map((v,k) => v + .5*(d*d*(a[k]-v) + t*t*(c[k]-v)));
      const [dx,dy] = stroke[i].map((v,k) => d*(v-a[k]) + t*(c[k]-v));
      const angle = Math.atan2(dy,dx);
      const ring = Array.from({length: 8}, (_, k) => {
        const w = r*Math.cos(k*Math.PI/4);
        return [x+u-w*Math.sin(angle), y+h+w*Math.cos(angle), z+.19*Math.sin(3*h)+.6*r*Math.sin(k*Math.PI/4)];
      });
      if (prev) for (let k = 0; k < 8; k++) {
        const next = (k+1)%8;
        b.quad('steel', prev[k], prev[next], ring[next], ring[k]);
      }
      prev = ring;
    }
  }
}

export function draw(b, sign) {
  b.box('ivory', 0, -2.35, -4.15, 23.12, 10.45, 8.3);
  b.box('ivory', 0, 3.78, 2.7, 23.12, 4.32, 5.4);
  b.box('stoneRose', 0, 3.78, 6.78, 23.23, .28, 2.78);
  b.floor('carved', 0, 4.08, 23.23, 8.16, 3.78, 1.4);
  b.box('porcelain', 0, -2.1, 4.61, 23.38, 2.18, 9.22);
  for (let i = 0; i < 3; i++)
    b.box('carved', 0, -1.6, 9.41+.38*i, 7.6, 1.55-.14*i, .38);
  for (const s of sides) {
    b.box('ivory', s*6.92, -2.35, 2.7, 9.28, 6.13, 5.4);
    b.box('umber', s*1.73, .07, 5.4, 1.1, 3.49, .19);
    b.box('glass', s*1.73, .22, 5.51, .84, 3.18, .05);
    for (let i = 0; i < 10; i++)
      diamond(b, i%3 ? 'jade' : 'goldLight', s*1.73, .49+i*.28, 5.55, .115);
    for (const z of [-6.4,-3.3,-.2,2.9]) for (const h of [1.16,4.93]) {
      b.box('umber', 11.58*s, h, z, .1, 2.31, 1.43);
      b.box('glass', 11.64*s, h+.11, z, .055, 2.09, 1.23);
      b.box('earth', 11.69*s, h, z, .05, 2.31, .092);
    }
    for (const x of [2.4,6.2,9.5]) for (const h of [1.25,4.95]) {
      b.box('umber', x*s, h, -8.34, 1.63, 2.26, .12);
      b.box('glass', x*s, h+.1, -8.42, 1.43, 2.06, .06);
      b.box('earth', x*s, h, -8.47, .08, 2.26, .06);
    }
  }
  b.box('umber', 0, 3.04, 5.42, 2.44, .54, .18);
  b.box('glass', 0, 3.14, 5.53, 2.23, .32, .05);
  exhibit(b, sign);
  for (let i = -4; i <= 4; i++) {
    const x = i*2.5;
    arcade(b,x);
    for (const h of i ? [.13,4.16] : [4.16]) {
      const w = i ? 1.36 : 2.76;
      b.box('umber', x, h, 5.43, w, 3.19, .11);
      b.box('glass', x, h+.1, 5.51, w-.18, 2.99, .07);
      b.box('earth', x, h, 5.58, .095, 3.16, .08);
      b.box('earth', x, h+2.35, 5.58, w, .087, .08);
      for (const s of sides) b.rod('earth', [x,h+2.35,5.59], [x+s*w*.46,h+3.12,5.59], .044);
    }
  }
  for (const x of piers) {
    b.box('stoneRose', x, .08, 7.72, .6, 3.7, .76);
    for (let j = 0; j < 26; j++) b.wall('ivory', [x-.3,8.11], [x+.3,8.11], .36+j*.13, .012);
    for (const h of [.08,2.23]) b.box('carved', x, h, 7.72, .71, .15, .87);
    b.box('umber', x, 4.06, 7.72, .5, .76, .52);
    b.lathe('ivory', x, 7.72, 4.82, [[.27,0],[.23,.14],[.165,.24],[.14,2.87],
      [.23,2.97],[.25,3.1],[.33,3.16],[.33,3.3]], 10);
  }
  for (const h of [4.15,4.98]) b.box('iron', 0, h, 7.86, 22.55, .07, .07);
  for (let i = -49; i <= 49; i++) {
    b.box('iron', i*.225, 4.06, 7.86, .036, .98, .036);
    if (i%2) diamond(b, 'bronze', i*.225, 4.56, 7.89, .088, .15);
  }
  b.box('bronze', 0, 3.9, 8.16, 4.54, 1.23, .1);
  sign(0, 4.515, 8.23, 4.43, 1.12, site.fa, site.name, '#163d3d', '#ffedcb');
  // Long hip roof with standing seams, dark eaves and deep overhang.
  b.box('umber', 0, 8.05, 0, 24.7, .27, 18.15);
  b.floor('carved', 0, 0, 24.68, 18.14, 8.05, 1.5);
  const roof = (x,z,f) => [x*(12.35-7.5*f),8.32+2.12*f,z*(9.075-8.8*f)];
  for (const s of sides) {
    b.quad('brick', roof(-1,s,0), roof(1,s,0), roof(1,s,1), roof(-1,s,1));
    b.quad('brick', roof(s,-1,0), roof(s,1,0), roof(s,1,1), roof(s,-1,1));
    for (let i = -13; i <= 13; i++) b.rod('earth', roof(i/13,s,0), roof(i/13,s,1), .026,.026,4);
  }
  b.box('earth', 0, 10.4, 0, 9.8, .15, .6);
  garden(b);
}
