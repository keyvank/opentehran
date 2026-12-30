// https://goo.gl/maps/6Dw1EynrUim9disX9 — branch link; Maps supplied a pin, no photos.
// https://lamizcoffee.com/branches/vanak/ — Vanak-Branches-Inside-01..04 and Cover:
// coffee blossom wall, yellow door & machine, copper bar, cage lamps and long benches.
// Use search.gz's Vanak pin (~29 m west of Maps) and scene.pack's 13 m corner shell.
// Compact plan, street fascia, neighbouring stair bay and mural design are interpretations.
const sides = [-1, 1], tables = [-2.05, -4.47];
export const site = {
  name: 'Lamiz Coffee Vanak', fa: 'قهوه لمیز ونک', kind: 'cafe',
  x: 886, z: -6530, angle: -0.074, level: true,
  arrival: [0.65, 9.65, 0.14], aim: [1.45, 2.55],
  caption: 'North of Vanak Square · A yellow door, a copper espresso bar and coffee blossoms above the communal table',
  aliases: 'Lamiz Café Vanak Valiasr Sharifi کافه لمیز شعبه ونک ولیعصر برادران شریفی',
  lots: [[3.1, -1.75, 5.45, 4.4]],
  solids: [[7.1,-1.75,1.45,4.4], [-2.25,-1.75,0.1,4.4], [1.75,-6.05,4.1,0.1],
    [-1.02,2.08,1.33,0.61], [3.91,2.6,1.8,0.09], [5.14,1.62,0.34,0.34],
    [-1.29,0.33,0.85,1.08], ...tables.map(z => [-1.14,z,0.51,0.98]),
    [4.04,0.27,1.61,0.46], [2.88,-1.38,0.45,1.21], [5.41,-1.38,0.24,1.21],
    [3.87,-4.45,1.46,0.9]],
};

function shell(b, sign) {
  b.box('porcelain', 1.75,-2,-1.75, 8.2,2.34,8.8);
  b.box('carved', -2.25,-2,-1.75, 0.2,5.6,8.8);
  b.box('cast', 1.75,-2,-6.05, 8.2,5.6,0.2);
  b.box('carved', 7.1,-2,-1.75, 2.9,5.6,8.8);
  b.box('glass', 7.18,0.27,2.66, 2.25,3.8,0.06);
  for (const x of [6.06,7.18,8.3]) b.box('iron', x,0.2,2.73, 0.07,3.96,0.12);
  for (const s of sides) b.box('bronze', 7.18+s*0.12,1,2.81, 0.05,0.82,0.06);
  b.box('iron', 7.18,2.97,2.74, 2.3,0.09,0.12);
  b.box('carved', 3.1,3.6,-1.75, 10.9,9.4,8.8);
  for (const y of [4.55,7.35,10.15,12.95]) {
    b.box('stoneRose', 3.1,y,-1.75, 11.03,0.16,9.12);
    if (y > 12) continue;
    for (let i = 0; i < 4; i++) {
      const x = -0.89+2.66*i;
      b.box('iron', x,y+0.48,2.66, 2.13,1.94,0.12);
      for (const s of sides) b.wall('glass', [x+0.04*s,2.73], [x+s,2.73], y+0.54,1.81);
      b.box('ivory', x,y+0.4,2.73, 2.26,0.1,0.31);
      b.box('glass', -2.36,y+0.54,-4.95+i*2.14, 0.06,1.81,1.36);
    }
  }
  b.floor('iron', 1.75,-1.93, 8.2,8.44,3.6);
  b.box('iron', 1.75,3.6,2.6, 8.28,0.95,0.63);
  b.floor('iron', 1.75,2.6, 8.28,0.63,3.6);
  sign(1.94,4.07,2.93, 5.36,0.91, 'قهوه لمیز', 'LAMIZ COFFEE', '#202022','#fffdf4');
  // Slab-serif L and the slim wash of light over the glass.
  for (const [x,y,w,h] of [[-1.54,3.79,0.13,0.59],[-1.54,4.34,0.26,0.07],[-1.4,3.76,0.54,0.08],[-1.16,3.74,0.06,0.15]])
    b.box('fluorescent', x,y,2.935, w,h,0.05);
  b.box('goldLight', 1.75,3.55,2.83, 8.1,0.045,0.055);
  b.box('porcelain', 1.75,-0.6,2.9, 8.2,0.76,0.52);
  for (const x of [-2.14,0.26,2.16,4.79,5.64]) b.box('iron', x,0.33,2.59, 0.085,3.27,0.14);
  for (const [l,r] of [[-2.14,0.26],[2.16,5.64]]) b.wall('clear', [l,2.58], [r,2.58], 0.34,3.26);
  b.wall('clear', [0.26,2.58], [2.16,2.58], 3.13,0.47);
  b.box('iron', 1.21,3.08,2.59, 1.92,0.06,0.15);
  // The tall ochre pivot leaf is folded back against the lounge side.
  const p = (u,d) => [0.25+0.8*u-0.6*d,2.54+0.6*u+0.8*d];
  for (const s of sides) {
    b.wall('honey', p(-1.73,s*0.046), p(0,s*0.046), 0.35,2.72);
    for (const [u,y,w,h] of [[-1.2,0.55,0.55,0.94],[-0.52,0.55,0.55,0.94],[-0.86,1.62,1.23,0.43],
      [-1.2,2.18,0.55,0.69],[-0.52,2.18,0.55,0.69]]) {
      b.wall('bronze', p(u-w/2,s*0.055), p(u+w/2,s*0.055), y,h);
      b.wall('honey', p(u-w/2+0.035,s*0.065), p(u+w/2-0.035,s*0.065), y+0.04,h-0.08);
    }
    const [x,z] = p(-1.6,s*0.085);
    b.box('steel', x,1.18,z, 0.048,0.58,0.049);
  }
  b.wall('bronze', p(-1.73,-0.046), p(-1.73,0.046), 0.35,2.72);
}

// Folded leaves, cherry pairs and five-petal flowers painted directly on the back wall.
function mural(b) {
  b.box('iron',0.42,0.34,-5.92,1.42,2.52,0.09);
  for (const x of [0.11,0.73]) for (const y of [0.56,1.75]) b.box('metal',x,y,-5.86,0.51,0.92,0.05);
  b.box('steel',0.97,1.35,-5.8,0.044,0.44,0.052);
  for (let i = 0; i < 17; i++) {
    const x = 5.51-i*0.21, y = 3.07-0.047*i+0.22*Math.sin(i*0.48);
    const a = i%2 ? -1.2-0.55*Math.cos(i) : 3.05+0.43*Math.sin(i);
    const p = (u,v,d=0) => [x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a),-5.934+i*0.002+d];
    if (i) b.rod('umber', p(0,0), [x+0.21,3.117-0.047*i+0.22*Math.sin((i-1)*0.48),-5.934], 0.023,0.032,4);
    for (const s of sides) {
      b.quad(s>0?'leaf':'teal', p(0,0), p(0.26,0.15*s), p(0.51,0.12*s), p(0.8,0));
      for (let j = 1; j <= 3; j++) {
        const u = j*0.13;
        b.quad('cast', p(u,0,0.006), p(u+0.026,0,0.006), p(u+0.15,s*0.11,0.006), p(u+0.12,s*0.11,0.006));
      }
      const berry = t => [x+0.049*s+0.054*Math.sin(t),y-0.085+0.071*Math.cos(t),-5.885+s*0.004];
      for (let j = 0; j < 3; j++) b.quad(s>0?'red':'cherry', ...[0,2*j+1,2*j+2,2*j+3].map(n=>berry(n*Math.PI/4)));
    }
    if (i%3) for (let k = 0; k < 5; k++) {
      const t = 2*Math.PI*k/5;
      const q = (u,v) => [x-0.07+u*Math.cos(t)-v*Math.sin(t),y-0.26+u*Math.sin(t)+v*Math.cos(t),-5.827];
      b.quad(k%2?'ivory':'white', q(0,0), q(0.096,0.05), q(0.18,0), q(0.084,-0.043));
    }
  }
}

function cup(b,x,y,z) {
  b.lathe('white',x,z,y, [[0.037,0],[0.061,0.083],[0.052,0.083]],8);
  b.disc('umber',x,z,y+0.068, 0.053,0.053,0.01,8);
  b.box('ivory',x+0.061,y+0.027,z, 0.045,0.038,0.018);
}

function bar(b) {
  for (const [x,z,w,d] of [[4.04,0.27,3.22,0.9],[2.88,-1.38,0.9,2.4],[5.41,-1.38,0.48,2.4]]) {
    b.box('earth', x,0.34,z, w,0.92,d);
    b.box('porcelain', x,1.26,z, w+0.08,0.065,d+0.08);
  }
  for (let j = 0; j < 5; j++) {
    b.box('brick', 2.75+j*0.644,0.43,0.727, 0.632,0.8,0.022);
    b.box('brick', 2.42,0.43,0.39-j*0.66, 0.024,0.8,0.646);
  }
  b.box('iron', 2.57,1.32,0.55, 0.24,2.28,0.24);
  b.box('goldLight', 4.11,1.23,0.743, 3.06,0.024,0.028);
  // Staggered dark subway tiles and Monin syrups on the bar's back wall.
  for (let i = 0; i < 13; i++) for (let j = 0; j < 7; j++) {
    const z = -2.91+0.46*j+0.23*(i%2);
    b.wall((i+j*3)%11?'iron':'metal',[5.64,z],[5.64,z+0.45],1.29+i*0.177,0.167);
  }
  for (const y of [1.73,2.31]) {
    b.box('bronze',5.49,y,-1.4,0.33,0.06,2.32);
    b.box('goldLight',5.35,y-0.015,-1.4,0.035,0.02,2.24);
    for (let i = 0; i < 9; i++) {
      const z = -2.4+i*0.25;
      b.lathe(['earth','cherry','leaf'][i%3],5.49,z,y+0.06,[[0.059,0],[0.059,0.2],[0.021,0.25],[0.021,0.35]],7);
      b.lathe('ivory',5.49,z,y+0.1,[[0.061,0],[0.061,0.108]],7);
    }
  }
  // Yellow two-group machine, drip grate, handles, wands and cup warmer.
  b.box('steel', 3.77,1.33,0.26, 1.36,0.07,0.74);
  b.box('iron', 3.77,1.4,0.08, 1.33,0.33,0.39);
  b.box('lemon', 3.77,1.7,0.23, 1.39,0.29,0.69);
  b.box('steel', 3.77,1.99,0.23, 1.43,0.04,0.72);
  for (let i = -2; i <= 2; i++) cup(b,3.77+i*0.21,2.03,0.26);
  for (const s of sides) {
    const x = 3.77+s*0.22;
    b.disc('steel', x,0.43,1.605, 0.094,0.094,0.103,9);
    b.rod('iron', [x,1.635,0.5], [x+s*0.11,1.62,0.74], 0.022,0.03);
    b.rod('steel', [3.77+s*0.54,1.73,0.39], [3.77+s*0.61,1.46,0.55], 0.017);
    for (let j = -1; j <= 1; j++) b.box(j?'iron':'goldLight',x+j*0.064,1.8,0.583, 0.042,0.057,0.03);
    cup(b,x,1.4,0.43);
  }
  b.box('iron', 4.91,1.325,0.15, 0.31,0.46,0.28);
  b.lathe('umber',4.91,0.15,1.785, [[0.07,0],[0.169,0.21],[0.17,0.34],[0,0.34]],10);
  b.lathe('clear',4.91,0.15,1.785, [[0.08,0],[0.182,0.2],[0.182,0.42]],10);
  b.disc('iron',4.91,0.15,2.2,0.19,0.19,0.033,10);
  b.rod('steel',[4.91,1.71,0.29],[4.91,1.59,0.41],0.057,0.038);
  // Lit, two-tier vitrine on the long return.
  b.box('clear', 2.84,1.33,-1.44, 0.76,0.79,1.75);
  for (const z of [-2.32,-0.56]) for (const x of [2.46,3.22]) b.box('steel',x,1.33,z,0.03,0.8,0.03);
  for (const y of [1.34,1.72]) {
    b.box('ivory', 2.84,y,-1.44, 0.77,0.026,1.76);
    b.box('goldLight', 2.49,y+0.34,-1.44, 0.032,0.027,1.73);
    for (let j = 0; j < 3; j++) {
      const z = -0.9-j*0.54;
      b.disc(j===1?'earth':'bronze',2.8,z,y+0.03,0.19,0.19,0.142,10);
      b.disc(j===2?'cherry':'ivory',2.8,z,y+0.17,0.194,0.194,0.033,10);
    }
  }
}

function seating(b,sign) {
  b.box('metal',-1.81,0.34,0.34,0.68,0.49,1.85);
  b.box('iron',-2.05,0.8,0.34,0.19,0.48,1.85);
  for (let i = 0; i < 4; i++) b.box('metal',-1.91,0.81,-0.35+0.46*i,0.12,0.45,0.45);
  b.box('stoneRose',-0.9,0.76,0.34,0.65,0.064,1.1);
  cup(b,-0.9,0.824,0.1);
  for (const s of sides) b.box('iron',-0.9,0.34,0.34+s*0.42,0.49,0.42,0.048);
  for (const z of tables) {
    b.box('iron',-1.14,0.34,z,0.095,0.7,0.095);
    b.box('stoneRose',-1.14,1.04,z,0.94,0.07,0.76);
    for (const s of sides) {
      const v = z+s*0.68;
      b.box('bronze',-1.14,0.77,v,0.48,0.06,0.45);
      for (const k of sides) for (const d of sides)
        b.rod('iron',[-1.14+k*0.23,0.34,v+0.21*d],[-1.14+k*0.19,d===s?1.27:0.8,v+0.18*d],0.022,0.022,5);
      b.box(s>0?'ivory':'teal',-1.14,1.1,v+s*0.18,0.47,0.19,0.054);
    }
    cup(b,-1.04,1.11,z+0.14);
  }
  for (const k of [-1,0,1]) {
    const z = -4.45+k*0.67, h = k?0.41:0.69, d = k?0.39:0.88;
    b.box('stoneRose',3.87,0.34+h,z,2.91,0.085,d);
    for (const s of sides) b.box('bronze',3.87+1.23*s,0.34,z,0.097,h,d);
    if (k) cup(b,3.87+0.81*k,1.115,-4.45+0.26*k);
  }
  sign(-2.127,2.38,-2.14,2.64,0.78,'اسپرسو  ·  لاته  ·  کورتادو','Espresso  ·  Latte  ·  Cortado','#242324','#fff1d2',Math.PI/2);
}

export function draw(b,sign) {
  shell(b,sign);
  mural(b);
  seating(b,sign);
  bar(b);
  for (const [x,z] of [[-1.77,1.96],[5.14,1.62]]) {
    b.disc(x>0?'teal':'iron',x,z,0.34,0.32,0.32,0.54,12);
    for (let i = 0; i < 16; i++) {
      const a = 2.4*i, p = (r,h,t=0) => [x+r*Math.cos(a+t),h,z+r*Math.sin(a+t)];
      const h = 1.68+0.73*Math.cos(i*3);
      b.quad(i%3?'leaf':'teal',p(0.07,0.86),p(0.25,h,-0.27),p(0.5,h+0.35),p(0.25,h,0.27));
    }
  }
  for (const x of [-1.14,1.15]) {
    b.box('iron',x,3.54,-1.65,0.05,0.06,7.65);
    for (let j = -2; j <= 2; j++) b.lathe('iron',x,-1.65+1.67*j,3.38,[[0.085,0],[0.085,0.18]],8);
    for (let j = -2; j <= 2; j++) b.disc('fluorescent',x,-1.65+1.67*j,3.37,0.076,0.076,0.016,8);
  }
  for (const [x,z] of [[3.86,0.27],[2.9,-1.25],[2.9,-2.65],[3.86,-4.45]]) {
    b.rod('iron',[x,2.79,z],[x,3.6,z],0.018);
    b.disc('iron',x,z,2.68,0.058,0.058,0.18,10);
    b.ball('goldLight',x,2.59,z,0.093,0.14,0.093,8);
    b.ring('iron',x,z,2.4,0.36,0.36,0.024,20);
    for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) {
      const p = (n,k) => [x+0.36*Math.cos(n*0.36)*Math.cos(i*Math.PI/8+k),2.4+0.4*Math.sin(n*0.36),
        z+0.36*Math.cos(n*0.36)*Math.sin(i*Math.PI/8+k)];
      b.quad('iron',p(j,0),p(j,0.105),p(j+1,0.105),p(j+1,0));
    }
    b.floor('lampPool',x,z,2.8,2.8,0.35);
  }
}
