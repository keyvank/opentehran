// OpenTehran search.gz: کافه تهرون کندوان; corner pin to scene.pack return at (1453,-79).
// https://www.cafeyab.com/guide/cafetehroon-kandovan — No. 19; photos 14 (court),
// 10 (salon), 12 (counter), 13 (gallery), 4 (sharbat). Plan, gate and lamps approximate.
const sides = [-1, 1], pots = [[7.92,-5.02], [7.95,-8.87], [-0.74,-9.92], [7.91,-14.51]];
const tables = [[0.08,-5.7], [0.08,-8.6], [5.82,-6.52,true], [5.91,-9.03],
  [0.78,-12.48], [0.78,-15.34], [6.69,-12.88,true]];
export const site = {
  name: 'Café Tehroon Kandovan', fa: 'کافه تهرون کندوان', kind: 'cafe',
  x: 1444, z: -61, angle: 0, arrival: [3.89, -3.96, 0.01], aim: [3.6, -10.5],
  caption: 'No. 19, Kandovan Alley · Mint-topped sharbat at a lace-covered table under the tree.',
  aliases: 'Cafe Tehroon Tehrun Tehroun Tehran Kandowan Enghelab کافه تهران کوچه کندوان انقلاب',
  lots: [[3.6,-10.45,5,7.15]],
  solids: [[3.6,-17.4,5,0.2], [1.73,-6.95,0.87,1.7], [7.6,-9.98,0.84,0.29],
    [1.52,-16.88,1.02,0.34], [5.91,-15.64,1.91,0.45], [5.91,-17,1.88,0.2],
    ...sides.flatMap(s => [[3.6+4.85*s,-10.45,0.15,7.15], [3.6+3.2*s,-3.48,1.8,0.18],
      [3.6+1.34*s,-4.15,0.08,0.64], [3.6+2.96*s,-10.5,2.04,0.19], [3.6+0.9*s,-11,0.06,0.48]]),
    ...pots.map(([x,z]) => [x,z,0.25,0.25]), ...tables.map(([x,z]) => z < -10 ? [x,z,1.04,0.8] : [x,z,0.59,1.02])],
};
function bouquet(b, x, y, z, petals) {
  b.lathe('azure', x,z,y, [[0.058,0],[0.085,0.07],[0.077,0.12],[0.05,0.16],[0.061,0.18]], 8);
  for (let i=0; i<7; i++) {
    const u=x+0.09*Math.sin(i*2.7), v=z+0.083*Math.cos(i*2.7), h=y+0.31+0.04*Math.sin(i*4);
    b.quad('leaf', [x-0.012,y+0.12,z], [x+0.012,y+0.12,z], [u+0.045,h-0.055,v], [u,h,v]);
    for (const s of sides) b.quad(i===3?'ivory':petals, [u-0.052,h+0.038,v+s*0.04], [u-0.026,h-0.044,v],
      [u+0.026,h-0.044,v], [u+0.052,h+0.038,v-s*0.04]);
  }
}

function chair(b, x, z, a) {
  const c=Math.cos(a), s=Math.sin(a), p=(u,y,v)=>[x+c*u+s*v,y,z+c*v-s*u];
  b.disc('umber', x,z,0.56,0.231,0.231,0.052,10);
  b.ring('earth', x,z,0.36,0.224,0.224,0.033,10);
  for (const i of sides) for (const j of sides)
    b.rod('umber', p(i*0.17,0.16,j*0.17), p(i*0.14, j>0?1.07:0.57, j>0?0.21:-0.13), 0.021,0.024,4);
  const back=(u,h)=>p(u, h-0.46*u*u, 0.23-1.45*u*u);
  for (const u of [-0.2,-0.1,0,0.1]) b.quad('earth', back(u,0.91), back(u+0.1,0.91), back(u+0.1,1.09), back(u,1.09));
}

function table(b,x,z,served) {
  const inside=z < -10, n=inside?32:24;
  for (const s of sides) {
    for (const k of sides) {
      b.box('umber', x+s*0.34,0.16,z+k*(inside?0.64:0.34),0.05,0.74,0.05);
      if (inside) chair(b,x+s*0.8,z+k*0.39,s*Math.PI/2);
    }
    if (!inside) chair(b,x+s*0.26,z+s*0.73,0.34+(s<0?Math.PI:0));
  }
  // Crocheted cloth: overhanging folds and open eyelets along the scalloped edge.
  if (inside) b.floor('white', x,z,1.08,1.6,0.91);
  else b.disc('white', x,z,0.89,0.59,0.59,0.02,24);
  const edge=(i,y)=>{
    const a=2*Math.PI*i/n, u=Math.cos(a), v=Math.sin(a);
    const r=(inside?1/Math.max(Math.abs(u),Math.abs(v)):1)+(0.91-y)*(0.16+0.12*Math.cos(8*a));
    return [x+(inside?0.54:0.59)*r*u, y, z+(inside?0.8:0.59)*r*v];
  };
  for (let i=0; i<n; i++) {
    const p=(t,y)=>edge(i+t,y);
    b.quad('white',p(0,0.91),p(1,0.91),p(1,0.72),p(0,0.72));
    for (const k of [0,1]) b.quad('ivory',p(k,0.72),p(0.5,0.72),p(0.19+0.62*k,0.66),p(k,0.66));
    b.quad('white',p(0,0.66),p(1,0.66),p(0.64,0.61),p(0.36,0.61));
  }
  bouquet(b,x,0.91,z,inside?'rose':'white');
  if (served) for (const s of sides) {
    const u=x+0.15*s-0.11, v=z+0.285*s;
    b.disc('ivory',u,v,0.911,0.109,0.109,0.012,8);
    b.disc(s>0?'cherry':'plum',u,v,0.923,0.048,0.048,0.09,8);
    b.disc(s>0?'orange':'rose',u,v,1.013,0.052,0.052,0.07,8);
    b.quad('leaf',[u,1.083,v-0.04],[u+0.068,1.117,v],[u,1.083,v+0.04],[u-0.062,1.103,v]);
  }
}

function facade(b,sign) {
  // Buff brick in running bond, with splayed soldier courses above deep, pale casements.
  const pier=(l,r,lo,hi)=>{
    const y=lo?lo/8:-2;
    b.box('carved',(l+r)/2,y,-10.5,r-l,hi/8-y,0.34);
    for (let j=lo; j<hi; j++) for (let u=l-0.16*(j%2); u<r-0.01; u+=0.32)
      b.wall(Math.sin(81*u+j*2)>0.84?'bronze':'stoneRose', [Math.max(l,u)+0.005,-10.323],
        [Math.min(r,u+0.32)-0.005,-10.323],j/8,0.115);
  };
  pier(-1.4,8.6,28,34);
  let left=-1.4;
  for (const x of [-0.4,1.6,3.6,5.6,7.6]) {
    const door=x===3.6, r=door?0.94:0.58, y=door?0.16:0.875;
    pier(left,x-r,0,28); left=x+r;
    if (!door) pier(x-r,x+r,0,7);
    const brick=(i,t)=>[x+(r+0.17*t)*i,3.5+0.34*t,-10.305];
    for (let i=-5; i<5; i++) b.quad(i%3?'stoneRose':'bronze',brick(i/5,0),brick((i+0.95)/5,0),
      brick((i+0.95)/5,1),brick(i/5,1));
    b.wall('clear',[x-r,-10.46],[x+r,-10.46],door?2.92:y,door?0.58:3.5-y);
    for (const h of door?[2.86,3.42]:[y,1.41,2.86,3.42]) b.box('steel',x,h,-10.44,2*r,0.082,0.14);
    b.box('steel',x,door?2.92:y,-10.43,0.053,door?0.55:2.55,0.09);
    for (const s of sides) {
      const u=x+(r-0.042)*s;
      b.box('steel',u,y,-10.43,0.084,3.5-y,0.14);
      if (door) {
        b.box('steel',u,y,-10.96,0.08,0.63,0.94);
        b.wall('clear',[u,-10.49],[u,-11.43],0.79,2.04);
        b.box('steel',u,0.78,-11.4,0.08,2.09,0.07);
        b.box('steel',u,2.78,-10.96,0.08,0.08,0.94);
        b.box('bronze',u-0.06*s,1.04,-11.34,0.07,0.19,0.044);
      } else {
        // Net curtains gathered at the waist, leaving a glimpse of the dining room.
        const net=(i,h,w)=>[u-s*i*w,h,-10.56+0.024*(i%2)];
        for (let i=0; i<5; i++) for (const h of [0.96,3.42])
          b.quad(i%2?'carved':'ivory',net(i,h,0.092),net(i+1,h,0.092),net(i+1,1.83,0.029),net(i,1.83,0.029));
        b.box('bronze',u-s*0.07,1.81,-10.54,0.17,0.039,0.095);
      }
    }
  }
  pier(left,8.6,0,28);
  b.box('umber',3.6,3.54,-10.29,2.68,0.63,0.11);
  sign(3.6,3.86,-10.222,2.55,0.54,site.fa,site.name,'#254541','#fff0c8');
}

function salon(b,sign) {
  b.box('ivory',3.6,-2,-17.4,10,6.25,0.4);
  b.box('ivory',8.45,-2,-13.95,0.3,6.25,6.9);
  b.box('earth',3.6,4.25,-13.9,10.22,0.24,7.58);
  b.floor('ivory',3.6,-13.9,10.21,7.57,4.247);
  b.box('stoneRose',3.6,4.49,-13.9,10.09,0.18,7.44);
  for (const s of sides) {
    b.box('carved',3.6+4.65*s,4,-13.9,0.21,0.25,6.8);
    b.box('carved',3.6,4,-13.9+3.2*s,9.3,0.25,0.21);
  }
  for (const z of [-12.3,-15.7]) {
    // Tall round-headed west lights with radiating fan bars.
    for (const s of sides) b.box('ivory',-1.25,-2,z+1.22*s,0.3,6.25,0.96);
    b.box('ivory',-1.25,-2,z,0.3,2.8,1.48);
    b.wall('clear',[-1.27,z-0.74],[-1.27,z+0.74],0.8,2.87);
    for (const h of [0.77,1.28,2.88]) b.box('steel',-1.25,h,z,0.19,0.08,1.48);
    for (const k of [-1,0,1]) b.box('steel',-1.25,0.8,z+k*0.7,0.14,2.1,0.064);
    const p=(i,r)=>[-1.25,2.92+r*Math.sin(i*Math.PI/12),z+r*Math.cos(i*Math.PI/12)];
    for (let i=0; i<12; i++) {
      const a=p(i,0.74), c=p(i+1,0.74);
      b.quad('ivory',a,c,[-1.25,4.25,c[2]],[-1.25,4.25,a[2]]);
      b.rod('steel',a,c,0.047,0.047,4);
      if (i%3===0) b.rod('steel',p(0,0),a,0.026,0.026,4);
    }
  }
  for (const [x,z,d] of [[0.78,-13.96,5.92],[6.69,-12.88,3.62]]) {
    for (const [j,key] of ['umber','bronze','slate','cherry'].entries()) b.floor(key,x,z,3.28-j*0.16,d-j*0.16,0.17+j*0.004);
    for (let i=-3; i<=3; i++) for (let j=-5; j<=5; j++) {
      const u=x+i*0.44,v=z+j*(d-0.75)/10;
      for (const r of [0.15,0.075]) b.quad(r<0.1?'ivory':(i+j)%2?'bronze':'teal',
        ...sides.flatMap(s=>[[u+s*r,0.2-r*0.06,v],[u,0.2-r*0.06,v+s*r]]));
    }
  }
  // Sepia street facades, each drawn in its frame above the flower console.
  for (let i=0; i<12; i++) {
    const x=0.25+(i%4)*0.84, y=1.45+Math.floor(i/4)*0.67+0.07*Math.sin(i*4);
    b.box(i%3?'umber':'bronze',x,y,-17.16,0.76,0.59,0.07);
    b.wall('ivory',[x-0.34,-17.117],[x+0.34,-17.117],y+0.04,0.51);
    b.wall(i%2?'cast':'earth',[x-0.3,-17.11],[x+0.3,-17.11],y+0.09,0.22+0.06*(i%3));
    if (i%2) b.quad('patina',[x-0.31,y+0.29,-17.105],[x+0.31,y+0.29,-17.105],[x+0.09,y+0.49,-17.105],[x-0.09,y+0.49,-17.105]);
    for (let j=-2; j<=2; j++) b.wall('stoneRose',[x+j*0.11-0.03,-17.1],[x+j*0.11+0.03,-17.1],y+0.1,0.16);
  }
  b.box('earth',1.52,0.66,-16.88,2,0.4,0.62);
  for (const s of sides) for (const k of sides) b.rod('umber',[1.52+s*0.87,0.16,-16.88+k*0.24],[1.52+s*0.87,0.66,-16.88+k*0.24],0.037,0.08);
  bouquet(b,1.52,1.06,-16.88,'rose');
  for (const [key,y,h,r] of [['earth',0.16,0.99,0.39],['umber',1.15,0.08,0.44]]) {
    b.box(key,5.91,y,-15.64,2.94,h,2*r);
    for (const s of sides) b.disc(key,5.91+1.47*s,-15.64,y,r,r,h,12);
  }
  b.box('glass',4.98,0.38,-15.25,0.77,0.66,0.04);
  for (let i=0; i<3; i++) for (const h of [0.62,0.9]) {
    b.box('umber',5.75+i*0.57,h,-15.24,0.51,0.21,0.06);
    b.box('bronze',5.75+i*0.57,h+0.08,-15.19,0.22,0.039,0.07);
  }
  for (const y of [1.94,2.22]) {
    b.box('earth',5.91,y,-17,3.6,0.07,0.4);
    for (let i=0; i<8; i++) b.lathe(['ivory','teal','bronze'][i%3],4.6+i*0.37,-17,y+0.07,[[0.09,0],[0.11,0.15],[0.06,0.18],[0,0.2]],7);
  }
  bouquet(b,4.57,1.23,-15.6,'rose');
  sign(5.91,2.95,-17.18,2.86,0.59,'شربت‌های خانگی','House sharbat','#552e26','#ffe8b1');
  for (const [x,z] of [[0.78,-13.96],[3.6,-12.6],[5.91,-15.64],[6.69,-12.88]]) {
    b.rod('iron',[x,3.13,z],[x,4.25,z],0.022);
    b.lathe('bronze',x,z,3,[[0.28,0],[0.12,0.16],[0,0.21]],8);
    b.ball('goldLight',x,2.96,z,0.145,0.17,0.145,6);
    b.floor('lampPool',x,z,3.8,3.8,0.2);
  }
}

export function draw(b,sign) {
  b.box('cast',3.6,-2,-10.45,9.97,2.15,14.28);
  b.floor('porcelain',3.6,-10.45,10,14.3,0.16,1.78);
  for (const s of sides) {
    b.box('ivory',3.6+4.85*s,-2,-6.97,0.3,4.79,7.25);
    b.box('stoneRose',3.6+4.85*s,2.79,-6.97,0.37,0.16,7.25);
    for (const [k,y,h,d] of [['stoneRose',-2,4.79,0.36],['cast',-0.2,0.88,0.41],['earth',2.79,0.14,0.5]])
      b.box(k,3.6+3.2*s,y,-3.48,3.6,h,d);
    for (const u of [1.62,4.76]) b.box('carved',3.6+s*u,0.14,-3.48,0.36,2.69,0.55);
    b.box('teal',3.6+1.34*s,0.16,-4.15,0.1,2.32,1.3);
    for (const y of [0.33,1.42]) b.box('patina',3.6+1.34*s,y,-4.15,0.14,0.88,1);
    for (const [x,z] of [[3.6+s*1.63,-3.09],[3.6+s*1.23,-10.17]]) {
      b.box('bronze',x,2.4,z,0.3,0.08,0.36);
      b.ball('goldLight',x,2.3,z,0.124,0.17,0.124,6);
      b.floor('lampPool',x,z,3.2,3.2,0.18);
    }
  }
  b.box('earth',3.6,2.53,-3.48,3.88,0.8,0.57);
  sign(3.6,2.93,-3.18,3.59,0.71,'کافه تهرون · پلاک ۱۹',site.name,'#254541','#fff0c8');
  b.box('brick',1.73,0.16,-6.95,1.74,0.15,3.4);
  b.floor('leaf',1.73,-6.95,1.54,3.2,0.32);
  b.tree(1.47,-7.41,5.5,'plane',0.32);
  for (const [x,z] of pots) {
    b.lathe('brick',x,z,0.16,[[0.17,0],[0.25,0.37],[0.27,0.42],[0,0.42]],9);
    b.tree(x,z,1.72,'plane',0.58);
  }
  for (let j=0; j<5; j++) b.tree(1.5,-8.1+0.56*j,0.79+0.12*Math.cos(4*j),'hedge',0.32);
  for (let i=0; i<46; i++) {
    const x=2.22+0.14*Math.sin(i*4), z=-8.46+i*0.067, y=0.48+0.07*Math.cos(i);
    for (const s of sides) b.quad(['white','lemon','plum'][i%3],[x-0.073,y,z+s*0.065],[x-0.02,0.32,z],[x+0.02,0.32,z],[x+0.073,y,z-s*0.065]);
  }
  for (const s of sides) b.box('umber',7.54+s*0.56,0.16,-10,0.1,0.45,0.48);
  b.box('earth',7.54,0.61,-10,1.58,0.07,0.49);
  for (const y of [0.68,0.85]) b.box('earth',7.54,y,-10.2,1.58,0.17,0.08);
  facade(b,sign); salon(b,sign);
  for (const t of tables) table(b,...t);
}
