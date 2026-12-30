// https://www.google.com/maps/search/?api=1&query=ChaiBar+Cafe&query_place_id=ChIJqSSA4ekFjj8RCufNkeakDkE
// Garden panorama CIHM0ogKEICAgICE-fDBbQ, café interior CIHM0ogKEICAgICkqOyYuwE and the Art Center façade:
// https://lh3.googleusercontent.com/grass-cs/AL4_8WipMLKOPF9_ftFYaYKQWVQKUkrwsB7HFf0I5VectoOfWU3B0piKZ3EoS5N5mfkW-aTSDFYchehJQFonEuBTPLrpSpRRXciK1LQGgT8el59JFQuJc5dSSanhi8GKAKHRbtAEEQhZ=w1200-h720-k-no
// Compressed together at the search.gz Chai Bar pin; planting, patio seating, sculpture and signs are interpretations.
const sides = [-1, 1], { sin, cos, PI } = Math;
const wings = [[0, -9.7, 5], [-10.5, -8.1, 2], [10.5, -8.1, 2]];
const tables = sides.flatMap(s => [[2.28*s, 1.9], [9*s, -3.4], [2.91*s, -16.4]]);
export const site = {
  name: 'Chai Bar', fa: 'چای بار', kind: 'cafe', x: 4084, z: -11548,
  angle: -0.35, arrival: [0, 5.55, 0.13],
  caption: 'Tea in the Calligraphers’ Garden · Walk between the twin pools to the café under the brick arches.',
  aliases: 'ChaiBar Chay Bar Andarzgoo Salimi Farmanieh Art Center کافه چای‌بار باغ انجمن خوشنویسان ایران اندرزگو',
  lots: [[0, -10.5, 14, 16]],
  solids: [[0, -22.29, 4.5, 0.71], [0, -20.5, 2.1, 0.54], [0, -16.4, 0.62, 1.66],
    ...sides.flatMap(s => [[9*s, -17.35, 4.5, 5.65], [10.5*s, -10.9, 3, 0.8],
      [2.85*s, -11.88, 1.65, 0.18], [4*s, -5.35, 2.75, 2.04], [4*s, -1.32, 2.32, 0.58],
      [5*s, 2.3, 0.55, 0.55], [7.6*s, -0.8, 0.5, 0.5], [10.85*s, -2.85, 0.55, 3.45]]),
    ...wings.flatMap(([x,z,n]) => Array.from({length:n+1}, (_,i) => [x+3*i-1.5*n,z,0.28,0.28])),
    ...tables.map(([x,z]) => [x,z,1.12,0.52])],
};

// Recessed soffit and radial brick header, also used around the café's mosaic wall.
function arch(b, x, z) {
  const p = (t,r,d) => [x+r*cos(t), 2.29+0.91*r*sin(t), z+d];
  for (let i=0; i<14; i++) {
    const a=i*PI/14, c=a+PI/14;
    for (const d of [-0.22,0.22]) {
      const top = t => [x+1.28*cos(t),3.94,z+d];
      b.quad('stoneRose', p(a,1.28,d), p(c,1.28,d), top(c), top(a));
    }
    b.quad('bronze', p(a,1.28,-0.22), p(c,1.28,-0.22), p(c,1.28,0.22), p(a,1.28,0.22));
    b.quad('carved', p(a,1.28,0.23), p(c,1.28,0.23), p(c,1.45,0.23), p(a,1.45,0.23));
    b.quad(i%3?'bronze':'earth', p(a,1.3,0.24), p(c-0.01,1.3,0.24), p(c-0.01,1.42,0.24), p(a,1.42,0.24));
  }
}

function pier(b,x,z) {
  b.box('stoneRose',x,-2,z,0.44,5.94,0.44);
  for (let i=0; i<17; i++) b.wall('ivory',[x-0.22,z+0.224],[x+0.22,z+0.224],0.47+i*0.1,0.016);
  for (const [y,w,h] of [[0.1,0.56,0.31],[2.12,0.5,0.1],[2.22,0.61,0.09]])
    b.box('carved',x,y,z,w,h,w);
  if (z < -20) return;
  b.box('umber',x,4,z,0.47,0.8,0.47);
  b.box('patina',x,4.76,z,0.56,0.09,0.56);
  b.lathe('white',x,z,4.85,[[0.2,0],[0.153,0.09],[0.129,2.5],[0.24,2.61]],8);
  b.box('carved',x,7.46,z,0.53,0.12,0.53);
  for (const s of sides) b.rod('ivory',[x+s*0.19,7.39,z-0.23],[x+s*0.19,7.39,z+0.23],0.081,0.081,5);
}

function gallery(b, sign) {
  for (const [x,z,n] of wings) {
    const w=3*n, d=21+z;
    b.box('ivory',x,x?-2:3.86,-23+d/2,w,x?9.58:3.72,d);
    for (const [y,key,lip] of [[3.93,'carved',0.32],[7.56,'slate',0.68]]) {
      b.box(key,x,y,-23+(d+2+lip)/2,w+lip,0.19,d+2+lip);
      b.floor('ivory',x,z-1,w+lip,2+2*lip,y);
      b.box('patina',x,y+0.17,z+lip,w+lip,0.085,0.09);
    }
    b.box('metal',x,7.75,-23+(d+2)/2,w,0.41,d+2);
    b.box('iron',x,4.89,z,w,0.05,0.05);
    b.wall('iron',[x-w/2,z],[x+w/2,z],4.12,0.03);
    for (let y=3.67;y<3.93;y+=0.1) b.wall('ivory',[x-w/2,z+0.225],[x+w/2,z+0.225],y,0.017);
    for (let i=0; i<=n; i++) {
      const u=x-w/2+3*i, v=u+1.5;
      pier(b,u,z);
      if (i===n) continue;
      arch(b,v,z);
      for (let j=0; j<5; j++) for (const s of sides) {
        const a=u+0.5+j*0.5;
        b.quad('iron',[a-0.25*s,4.13,z],[a+0.25*s,4.87,z],[a+0.25*s+0.03,4.87,z],[a-0.25*s+0.03,4.13,z]);
      }
      for (const y of v?[0.22,4.12]:[4.12]) {
        const r=v?0.62:1.26, f=z-1.92;
        b.box('umber',v,y,f-0.06,2*r+0.15,2.92,0.14);
        for (const s of sides) {
          b.wall(y<1&&i%2?'goldLight':'glass',[v+s*0.035,f+0.02],[v+s*r,f+0.02],y+0.18,2.63);
          const bar = h => [v+s*r,y+h,f+0.04];
          b.quad('earth',[v,y+2.15,f+0.04],bar(2.78),bar(2.85),[v,y+2.22,f+0.04]);
        }
        for (const h of [0.61,1.2,2.15]) b.wall('bronze',[v-r,f+0.05],[v+r,f+0.05],y+h,0.052);
      }
    }
  }
  for (const s of sides) {
    b.box('ivory',6*s,-2,-17.35,3,5.93,11.3);
    b.box('ivory',2.85*s,-2,-11.88,3.3,5.93,0.36);
    b.box('earth',1.18*s,0.1,-11.84,0.14,3.18,0.4);
    b.box('iron',0.72*s,3.12,-9.44,0.035,0.65,0.13);
  }
  b.box('umber',0,3.24,-11.86,2.48,0.7,0.38);
  b.box('bronze',0,2.47,-9.37,2.37,0.76,0.1);
  sign(0,2.85,-9.3,2.28,0.67,site.fa,'CHAI BAR','#124845','#fff1c8');
  sign(0,5.85,-11.54,2.2,0.72,'مرکز هنر','ART CENTER','#3c3028','#f8eaca');
}

function tea(b,x,z) {
  // Glazed pot, curved handle, and two waist-shaped glasses on saucers.
  b.lathe('teal',x,z,0.94,[[0.08,0],[0.135,0.08],[0.119,0.17],[0.075,0.2],[0.09,0.22],[0,0.25]],9);
  b.disc('honey',x,z,1.18,0.029,0.029,0.041,7);
  b.rod('teal',[x+0.095,1.01,z],[x+0.24,1.16,z],0.058,0.023,7);
  const p = t => [x-0.117-0.081*sin(t),1.055+0.073*cos(t),z];
  for (let i=0; i<6; i++) b.rod('bronze',p(i*PI/6),p((i+1)*PI/6),0.015,0.015,4);
  for (const s of sides) {
    const u=x+0.255*s, v=z+0.31;
    b.disc('white',u,v,0.94,0.102,0.102,0.015,8);
    b.lathe('clear',u,v,0.955,[[0.053,0],[0.038,0.08],[0.056,0.164]],8);
    b.lathe('cherry',u,v,0.96,[[0.048,0],[0.034,0.075],[0.046,0.125],[0,0.125]],8);
  }
}

function seating(b,x,z) {
  b.lathe('umber',x,z,0.13,[[0.32,0],[0.29,0.08],[0.14,0.15],[0.14,0.66],[0.6,0.73],[0.6,0.8],[0.53,0.8]],8);
  b.disc('ivory',x,z,0.918,0.535,0.535,0.018,8);
  const tile = (a,r,y=0.94) => [x+r*cos(a),y,z+r*sin(a)];
  for (let i=0; i<8; i++) {
    const a=i*PI/4;
    b.quad('teal',tile(a,0.1),tile(a-0.32,0.29),tile(a,0.5),tile(a+0.32,0.29));
    b.quad('white',tile(a,0.18,0.943),tile(a-0.16,0.29,0.943),tile(a,0.41,0.943),tile(a+0.16,0.29,0.943));
  }
  if (z>0 || (z<-12 && x<0)) tea(b,x,z-0.12);
  else {
    b.disc('teal',x,z,0.94,0.16,0.16,0.018,8);
    b.disc('ivory',x,z,0.96,0.11,0.11,0.09,8);
    b.disc('cherry',x,z,1.05,0.11,0.11,0.02,8);
  }
  for (const s of sides) {
    const u=x+0.82*s;
    b.disc('stoneRose',u,z,0.48,0.31,0.31,0.12,9);
    for (const a of sides) for (const d of sides) b.rod('umber',[u+a*0.22,0.13,z+d*0.22],[u+a*0.18,0.5,z+d*0.18],0.024,0.033,4);
    const p = (i,r,h) => [u+s*r*cos(i*0.49),h,z+r*sin(i*0.49)], top=i=>0.84+0.33*cos(i*0.49);
    for (let i=-4; i<4; i++) {
      const j=i+1;
      for (const r of [0.325,0.291]) b.quad(r>0.3?'umber':'stoneRose',p(i,r,0.48),p(j,r,0.48),p(j,r,top(j)),p(i,r,top(i)));
      b.quad('earth',p(i,0.325,top(i)),p(j,0.325,top(j)),p(j,0.291,top(j)),p(i,0.291,top(i)));
    }
  }
}

function salon(b,sign) {
  b.floor('porcelain',0,-17.4,9,11.45,0.15,1.35);
  b.floor('ivory',0,-17.4,9,11.45,3.85);
  b.box('brick',0,-2,-22.55,9,6,0.9);
  for (const s of sides) {
    const x=4.49*s;
    b.wall('stoneRose',[x,-22],[x,-12],0.1,3.74);
    for (let i=0; i<26; i++) b.wall('ivory',[4.48*s,-22],[4.48*s,-12],0.23+i*0.14,0.018);
    for (const z of [-19.5,-16.5,-13.5]) {
      b.box('umber',x,0.62,z,0.19,2.4,1.73);
      b.wall('glass',[4.38*s,z-0.77],[4.38*s,z+0.77],0.71,2.22);
      b.box('bronze',4.36*s,0.7,z,0.04,2.24,0.05);
    }
    b.box('earth',4.42*s,3.55,-17,0.21,0.3,10);
  }
  for (const x of [-3,0,3]) arch(b,x,-21.84);
  for (const x of [-4.5,-1.5,1.5,4.5]) pier(b,x,-21.84);
  for (let i=-12; i<=12; i++) for (let j=0; j<9; j++) {
    const x=i*0.35, n=Math.floor(2.48+2.47*sin(i*54+j*39));
    b.wall((Math.abs(i)<4?['cherry','red','brick','earth','orange']:['steel','slate','cast','glass','cherry'])[n],
      [x-0.17,-22.08],[x+0.17,-22.08],0.18+j*0.32,0.31);
  }
  b.box('umber',0,0.14,-20.5,4.2,0.66,1.08);
  b.box('clear',0,0.8,-20.5,4.12,0.64,1);
  for (const y of [0.8,1.1,1.44]) b.box('bronze',0,y,-20.5,4.18,0.035,1.05);
  for (let i=-3;i<=3;i++) b.disc(i%2?'ivory':'cherry',0.53*i,-20.4,1.14,0.22,0.22,0.17,8);
  sign(0,2.36,-22.05,1.86,0.46,'چای و کیک','Tea & Cake','#382822','#fff0ba');
  b.box('carved',0,0.15,-16.4,1.24,0.17,3.32);
  b.floor('poolTile',0,-16.4,1.04,3.12,0.325);
  for (let i=0; i<7; i++) b.box(i%2?'teal':'patina',0,0.32+i*0.11,-16.4,0.37,0.11,0.37);
  for (const x of [-2.9,2.9,0]) for (const z of [-18.7,-14.5]) {
    b.box('iron',x,2.79,z,0.02,1.08,0.02);
    b.lathe('light',x,z,2.48,[[0,0],[0.24,0],[0.19,0.26],[0.04,0.36]],8);
    b.floor('lampPool',x,z,4,4,0.161);
  }
}

function garden(b,s) {
  const x=s*4;
  b.box('carved',x,0.1,-5.35,5.5,0.26,4.08);
  b.floor('poolTile',x,-5.35,5.19,3.77,0.368,2.7);
  b.box('patina',x,0.36,-5.35,0.87,0.28,0.62);
  // An original pair of cursive bronze flourishes set into the two pools.
  for (const k of sides) {
    const curl = t => [x+k*(0.39-0.75*cos(t))*(1-t/10),1.46+0.78*sin(t)*(1-t/9),-5.35+0.18*k*cos(t)];
    for (let i=-5;i<18;i++) b.rod('iron',curl(i*0.31),curl((i+1)*0.31),0.059-i*0.002,0.057-i*0.002,4);
  }
  b.box('stoneRose',x,0.12,-1.32,4.64,0.23,1.16);
  b.box('leaf',x,0.35,-1.32,4.51,0.08,1.03);
  for (let j=-3;j<=3;j++) b.tree(x+j*0.62,-1.32,0.78,'hedge',0.41);
  for (let j=0;j<62;j++) {
    const u=x+2.17*cos(j*81), v=-1.32+0.46*sin(j*77), y=0.76+0.105*sin(j*4);
    b.quad(j%4?'rose':'white',[u-0.07,y,v],[u,y-0.05,v-0.07],[u+0.07,y,v],[u,y+0.07,v+0.07]);
  }
  b.box('stoneRose',10.85*s,0.08,-2.85,1.1,0.23,6.9);
  b.floor('leaf',10.85*s,-2.85,0.96,6.73,0.32);
  for (const z of [-5.7,-2.5,0]) b.tree(10.85*s,z,10+1.6*cos(z+1.5),'cypress',0.32);
  for (const [u,z,h] of [[5,2.3,12],[7.6,-0.8,11]]) b.tree(u*s,z,h,'plane',0.13);
  b.floor('lampPool',6*s,0,5.5,5,0.16);
  b.floor('lampPool',3*s,-9.6,5.8,4,0.16);
  const wire = t => [s*(5+2.5*t),4.3-2.7*t*(1-t),2.3-10.4*t];
  for (let i=0;i<10;i++) {
    const [u,y,v]=wire(i/10);
    b.rod('iron',[u,y,v],wire((i+1)/10),0.015,0.015,4);
    b.lathe('goldLight',u,v,y-0.19,[[0,0],[0.082,0.07],[0.03,0.19]],6);
  }
}

export function draw(b,sign) {
  b.floor('pavers',0,-9.55,27,4.3,0.13,3.1);
  b.floor('pavers',0,-2.875,22.9,9.05,0.13,3.1);
  b.floor('pavers',0,2.19,19.5,1.08,0.13,3.1);
  b.floor('pavers',0,4.12,10.4,2.78,0.13,3.1);
  b.floor('pavers',0,6.24,4.5,1.46,0.13,3.1);
  gallery(b,sign);
  salon(b,sign);
  for (const s of sides) garden(b,s);
  for (const [x,z] of tables) seating(b,x,z);
}
