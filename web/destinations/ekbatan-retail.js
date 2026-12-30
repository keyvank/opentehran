import { rect } from './ekbatan-plan.js';
import {
  digit, white, iron, dark, saffron, cedar, cream, concrete, teal,
  form, glow, entrance, goods, pane, shutter, poster, lamp, bench, lightStrip,
} from './ekbatan-kit.js';

const shops = [
  ['نان سنگک','Sangak','#895028'], ['کتاب','Books','#275268'],
  ['آبمیوه','Fresh Juice','#97702b'], ['گل‌فروشی','Florist','#386346'],
  ['کافه','Coffee','#45272c'], ['پوشاک','Clothing','#7a3745'],
  ['عینک','Optics','#224568'], ['آجیل و خشکبار','Dried Fruit','#863f22'],
  ['کافه دوراک','Durock Café','#244440'], ['پیتزا فرمنتو','Fermento','#a23726'],
  ['فودتراپی','Foodtherapy','#4b5c29'], ['قهوه آریا روناسیان','Aria Ronasian','#5b392f'],
  ['هایپرمی','HyperMe','#c74532'], ['چرم هورس','Horse Leather','#562d1d'],
  ['کافه شمرون','Shemroon Café','#2a4b64'], ['بانک ملت','Bank Mellat','#972730'],
  ['پست','Post Office','#244171'], ['کلوپ بازی رابونا','Rabona','#1c3659'],
];
const colors = [0xaa4028, 0x265969, 0xea9d31, 0x458b62, 0x69402c, 0x963946];
const silver = 0xb9c2c6, brass = 0xc07d3e;
const sides = [-1, 1];

function shopfront(b, x, z, s, w, id) {
  const y = b.y(x,z) + 0.1;
  const awning = colors[id % colors.length];
  b.wall(white, x, y, z + s*0.08, w, 2.87, pane, s);
  b.wall(white, x - w*0.165, y+0.12, z+s*0.12, w*0.6, 2.29, goods(id), s);
  b.wall(white, x + w*0.313, y, z+s*0.15, w*0.312, 2.54, entrance, s);
  b.box(iron, x, y+2.7, z+s*0.15, w, 1.01, 0.25);
  b.sign(x, y+2.76, z+s*0.3, w-0.09, 0.88, ...shops[id], s);
  b.box(cream, x-w/2, y-0.25, z+s*0.08, 0.19, 3.95, 0.28);
  for (let j = 0; j < 11; j++) {
    const u = x + w*(j/11-0.5), a = u+w/11;
    const ink = j % 2 ? cream : awning;
    b.quad(ink, [u,y+2.47,z+s*1.28], [a,y+2.47,z+s*1.28],
      [a,y+2.73,z+s*0.1], [u,y+2.73,z+s*0.1]);
    b.wall(ink, (a+u)/2, y+2.33, z+s*1.28, a-u, 0.14);
  }
  if (id % 3 === 0) {
    b.box(cedar, x-0.98, y, z+s*0.5, 1.42, 0.62, 0.55);
    for (let k = 0; k < 6; k++) b.box(k%2 ? saffron : awning, x-1.54+k*0.226,
      y+0.62, z+s*0.5, 0.18, 0.15 + (k%3)*0.07, 0.46);
  }
}

function nameplate(q) {
  if (q.name === 'Kowsar') return ['بازارچه کوثر','KOWSAR BAZAAR','#2b5951'];
  if (q.name === 'Pasargad') return ['مجتمع تجاری پاسارگاد','PASARGAD','#851f1e'];
  return [`بازارچه ${digit(q.name)}`, `EKBATAN   •   ${q.name}`, '#275062'];
}
function tenancy(q, row, i) {
  if (q.name === 'Kowsar') return row < 2 ? 9 : 8;
  if (q.name === 'Pasargad') return i === 1 ? 10 : (row+i)%8;
  if (q.name === 8 && row === 3 && i === 1) return 11;
  if (q.name === 6 && row === 2 && i === 1) return 16;
  if (q.name === 7 && row === 3 && i === 0) return 17;
  return (q.name+5*row+3*i)%8;
}

export function market(b, q, detail) {
  const frame = rect(q.x,q.z,q.w,q.d);
  b.use(frame);
  const top = Math.max(b.y(0,q.d/2), b.y(0,-q.d/2), b.y()) + 4.7;
  const upper = (q.floors-1)*3.54;
  const tint = q.name === 'Pasargad' ? brass : q.name === 'Kowsar' ? teal : colors[q.name%6];
  for (const [j, f] of q.stalls.entries()) {
    b.use(f);
    const n = Math.round(f.w/5.6), w = f.w/n;
    if (!detail) {
      b.box(concrete, 0, top-12, 0, f.w, 12+upper, f.d, form);
      b.box(tint, 0, top-0.4, f.d/2+1.36, f.w, 0.42, 3.05, undefined, true);
      for (let i = 0; i < n; i++) {
        const x = w*(i+0.5-n/2);
        for (const s of sides) {
          for (let level = 0; level < q.floors-1; level++) {
            b.wall(white, x, top+level*3.54+0.43, s*(f.d/2+0.04), w-0.52, 2.48, pane, s);
            b.box(tint, x, top+level*3.54+2.91, s*(f.d/2+0.3), w-0.36, 0.17, 0.68);
          }
          if (s < 0) b.wall(white, x, b.y(x,-f.d/2)+0.05, -f.d/2-0.05, w-0.4, 3.65, i%3 ? pane : shutter);
        }
      }
      b.box(cream, 0, top+upper, 0, f.w+0.44, 0.48, f.d+0.4);
    } else {
      for (let i = 0; i < n; i++) {
        const x = w*(i+0.5-n/2);
        shopfront(b, x, f.d/2, 1, w-0.04, tenancy(q,j,i));
        lightStrip(b, x, top-0.54, f.d/2+1.78, 1.45);
        b.pad('lampPool', x, f.d/2+1.9, 6, 6, 0.165);
      }
      b.pad('shadow', 0, f.d/2, f.w*1.19, 8, 0.156);
    }
  }
  if (!detail) for (const f of q.piers) {
    b.use(f);
    const y = b.y();
    b.box(cream, 0, y-0.17, 0, f.w, top-y-0.12, f.d, form);
    b.box(iron, 0, y-0.17, 0, 0.47, 0.85, 0.47);
  }
  b.use(frame);
  if (!detail) {
    for (const s of sides) {
      b.box(tint, 0, top-0.45, s*(q.d/2-0.25), 13.5, 2.47, 0.74, undefined, true);
      b.sign(0, top-0.33, s*(q.d/2+0.13), 9.5, 2.17, ...nameplate(q), s);
      b.box(cream, 0, top+2.02, s*(q.d/2-0.25), 13.8, 0.12, 1.02);
    }
    if (q.passage) {
      b.use(q.passage);
      b.box(teal,0,top-0.29,0,8.52,0.26,19,undefined,true);
      for (const s of sides) lightStrip(b,0,top-0.41,s*4.5,3.8);
      b.pad('walk',0,0,9,20,0.114,3);
    }
    return;
  }
  b.pad('walk',0,0,q.w+1,q.d+2,0.12,3);
  // Slatted crossing roofs, hanging festoons and colourful cloth panels.
  for (let k = 0; k <= 8; k++) {
    if (k === 4) continue;
    const z = (k-4)*(q.d-4)/8;
    b.box(iron, 0, top+0.04, z, 13.3, 0.16, 0.12);
    if (k % 2) {
      const shade = k % 4 === 1 ? tint : saffron;
      b.quad(shade, [-4,top+0.37,z-1.8], [4,top+0.37,z-1.8],
        [4,top+0.81,z+1.7], [-4,top+0.81,z+1.7]);
    }
    for (let j = -4; j <= 4; j++) {
      const u = j*0.77, y = top-0.91+0.037*j*j;
      b.box(iron, u, y, z, 0.036, top-y+0.14, 0.04);
      b.box(white, u, y-0.17, z, 0.14, 0.19, 0.14, glow);
    }
  }
  for (const s of sides) {
    lamp(b, s*4.85, 0);
    bench(b, s*2.83, s*2, -s);
    // Narrow band of inset blue and ochre paving down the aisle.
    for (let z = -q.d/2+0.9; z < q.d/2; z+=1.2) {
      const x = s*1.72;
      b.floor(Math.round(z/1.2)%4 ? teal : brass,x,b.y(x,z)+0.137,z,0.2,1.15);
    }
    for (const t of sides) {
      const x = s*2.76, z = t*(q.d/2-1.18);
      b.box(cream,x,b.y(x,z)-0.07,z,1.02,0.69,1.02,form);
      b.tree(x,z,2.4,'cypress');
    }
  }
}

// Portal assembly for the north entrance. The two branched columns fork
// twice before picking up the ribbed, gently arched steel roof.
function fork(b, x, y, z, a, h, width) {
  const i = width/2;
  for (const s of sides) {
    b.quad(silver, [x-i,y,z+i*s], [x+i,y,z+i*s],
      [a+i,h,z+i*s], [a-i,h,z+i*s]);
    b.quad(silver, [x+s*i,y,z-i], [x+s*i,y,z+i],
      [a+s*i,h,z+i], [a+s*i,h,z-i]);
  }
}
function portal(b) {
  b.use(rect(-8252,-644,1,1));
  b.box(iron, 0, 55.8, 0, 31, 1.3, 18, undefined, true);
  for (const s of sides) {
    const x = 9*s;
    const y = b.y(x,0);
    b.box(silver,x,y-0.25,0,0.94,43.25-y,0.94);
    b.box(dark,x,y-0.25,0,1.3,0.85,1.32);
    for (const t of sides) {
      fork(b, x,43,0,x+3.6*t,51,0.68);
      for (const r of sides) fork(b,x+3.6*t,51,0,x+3.6*t+r*2,56,0.39);
    }
  }
  b.box(cream,0,35.6,1,29,6,0.53,form,true);
  b.sign(0,36.16,0.69,19.5,4.87,'مگامال اکباتان','MEGA MALL','#71422c',-1);
  b.box(white,0,35.54,0.68,28.96,0.16,0.14,glow);
  // Orange framed kinetic-louvre screen and silver panel joints.
  b.box(brass,31,32.4,0,32,23.5,1.48,form);
  b.wall(white,31,34.2,-0.8,29,15.35,shutter,-1);
  b.wall(0x899398,31,50,-0.81,29,4.2,pane,-1);
  for (let i = 0; i < 10; i++) {
    const u = 17 + 3*i;
    b.box(silver,u,34.2,-0.88,0.13,15.3,0.26);
  }
  b.box(silver,-21,32,0,11,24.5,0.68);
  for (let i = 0; i < 6; i++)
    b.box(iron,-21,32+i*4.44,-0.41,11,0.13,0.18);
  b.box(iron, 0,55.69,-9,32,0.6,0.55);
  b.box(white, 0,55.61,-9,31,0.1,0.48,glow);
  for (let i=0;i<8;i++) {
    const u = -14+i*4;
    b.beam(iron,[u-2,53.51,0],[u,55.8,0],0.42,0.36);
    b.beam(iron,[u,55.8,0],[u+2,53.51,0],0.42,0.36);
    b.box(iron,u,53.48,0,4,0.32,0.43);
  }
  for (let i=0;i<6;i++) b.wall(white,18+i*5,26.4,-0.14,4.76,5.9,pane);
  b.wall(white,0,40,9.3,30,15,pane,-1);
}

function upperMall(b) {
  // Exterior shells with an open centre. The roof edges step down to the
  // smaller-scale Saremi entrance beside the metro.
  const frame = rect(-8274,-553,1,1);
  b.use(frame);
  b.box(0xdcdad0, -40,37,-36,91,15.21,40,form,true);
  b.box(0xe4e1d6, 31,37,-66,46,18.3,37,form,true);
  b.box(0xd3c5a9, -45,37,35,70,12.61,42,form,true);
  b.box(0xbcb8b1, 35,37,20,50,16,50,form,true);
  b.box(cream, 50,37,-20,30,17,45,form,true);
  b.box(0xe7d9bb, 0,37,59,32,13,16,form,true);
  b.box(brass,0,34.88,66.94,31,3.8,0.74);
  b.sign(0,35.12,67.34,14,3.28,'مگامال اکباتان','MEGA MALL','#71422c');
  // A segmented glass barrel, open at both ends for a continuous walk.
  for (let axis = 0; axis < 2; axis++) {
    const [x,z] = axis ? [-8275,-566] : [-8297,-554];
    b.use(rect(x,z,1,1,axis ? 0 : Math.PI/2));
    const span = axis ? 23 : 21, d = axis ? 79 : 61;
    const arc = (u, t) => [u, 42.8 + (axis ? 1 : 0) + 5.91*Math.cos(u*Math.PI/span), t];
    for (let i = 0; i < 10; i++) {
      const a = span*(i/10-0.5), v = a+span/10;
      b.quad(0xd9e4e6,arc(a,d),arc(v,d),arc(v,-d),arc(a,-d),pane);
      for (let k = -d; k < d; k += 10)
        b.beam(cream,arc(a,k),arc(v,k),0.23,0.38);
      b.beam(iron,arc(a,-d),arc(a,d),0.18,0.19);
    }
    for (const s of sides) b.box(silver,s*span/2,37,0,0.68,6.02,2*d,form);
  }
  b.use(rect(-8359,-553,1,1, -Math.PI/2));
  b.box(brass,0,36.58,0,29,4.35,0.87,undefined,true);
  b.sign(0,36.91,0.46,15,3.37,'مگامال اکباتان','MEGA MALL','#71422c');
  b.box(cream,0,40.93,0,29.3,0.3,1.2);
  for (const s of sides) {
    b.box(silver,s*10.4,35.6,2.5,0.53,1.1,6.6);
    b.box(white,s*10.4,35.46,2.5,0.32,0.16,6.54,glow);
  }
  for (const u of [-21,20,29,38])
    b.wall(white,u,34.3,1.45,8.65,14.4,shutter);
}

function gallery(b, f, count, ids) {
  b.use(f);
  const w = f.w/count;
  for (let i = 0; i < count; i++) {
    const x = w*(i-(count-1)/2);
    shopfront(b,x,0,1,w-0.1,ids[i%ids.length]);
    const y = b.y(x,0);
    b.wall(white,x,y+3.96,0.1,w-0.12,36.6-y-3.96,pane);
    b.box(silver,x,36.63,0.93,w,0.4,2,undefined,true);
    b.box(white,x,36.5,1.86,w,0.13,0.2,glow);
    b.pad('lampPool',x,1.7,w+3,8,0.175);
  }
}
function interior(b, q) {
  gallery(b,rect(-8313,-564,91,1),12,[1,2,13,5,14,7]);
  gallery(b,rect(-8320,-544.5,68,1,Math.PI),8,[1,15,5,13,2,12,12,14]);
  gallery(b,rect(-8286,-523,42,1,-Math.PI/2),6,[15,0,14]);
  gallery(b,rect(-8264,-518,53,1,Math.PI/2),7,[4,13,12,2,1]);
  gallery(b,rect(-8267,-604,80,1,-Math.PI/2),10,[1,0,7,5,16]);
  gallery(b,rect(-8255,-606,55,1,Math.PI/2),7,[3,14,6,4]);
  b.use(rect(-8237,-550,1,1,Math.PI/2));
  b.box(0x642633,0,27,0.08,25,10,0.39);
  b.sign(0,33.2,0.33,13.2,3.3,'پردیس سینمایی مگامال','MEGA MALL   /   CINEMA','#612131');
  for (const s of sides) {
    for (let j=0;j<3;j++)
      b.wall(j===1 ? 0xb8cdef : white, s*(4.4+j*2.95),29.22,0.3,2.31,3.9,poster);
    b.wall(white,s*1.23,28.82,0.32,2.36,3.71,entrance);
  }
  b.box(brass,0,32.89,1.42,24.8,0.29,3.1,undefined,true);
  for (let j=-12;j<=12;j++) b.box(white,j,32.86,3,0.19,0.18,0.16,glow);
  for (const f of q.kiosks) {
    b.use(f);
    const y=b.y();
    b.box(cedar,0,y-0.37,0,f.w,1.63,f.d,form);
    b.box(cream,0,y+1.26,0,f.w+0.15,0.13,f.d+0.15);
    for (const s of sides) {
      b.box(brass,0,y+1.39,s*3.7,0.16,1.43,0.16);
      b.wall(white,0,y+1.39,s*2.41,2.78,0.76,goods(3));
    }
    b.box(teal,0,y+2.82,0,3.41,0.25,8.35,undefined,true);
  }
  // Suspended light rings mark the centre of the passage and its water jets.
  b.use(q.pool);
  for (let j=0;j<3;j++) {
    const y=37.51+j*1.56, r=4.9+j*1.85;
    for (let k=0;k<32;k++) {
      const p=i=>[r*Math.cos(i*Math.PI/16),y,r*Math.sin(i*Math.PI/16)];
      const a=p(k), t=p(k+1);
      b.beam(brass,a,t,0.28,0.23);
      if (k%8===0) b.box(iron,a[0],y,a[2],0.033,46-y,0.033);
      b.box(white,a[0],y-0.32,a[2],0.2,0.27,0.2,glow);
    }
  }
  b.pad('lampPool',0,0,28,28,0.181);
  const y=b.y();
  b.box(cream,0,y-0.4,0,8,1.09,8,form);
  b.floor(0x217396,0,y+0.7,0,7.53,7.53);
  b.box(teal,0,y+0.7,0,2.06,0.57,2.06);
  b.box(white,0,y+1.27,0,1.96,0.13,1.96,glow);
  for (const s of sides) {
    bench(b, s*8.01,5.06,-1);
    bench(b, s*7,-7);
    for (let j=0;j<20;j++) {
      const x = -6.1-j*3.84, z = s*5.5;
      b.floor(teal,x,b.y(x,z)+0.159,z,3.78,0.18);
      b.floor(brass,x,b.y(x,z+s*0.32)+0.159,z+s*0.32,3.78,0.16);
    }
    for (let j=0;j<17;j++) {
      const x = s*5.5, z=8.2+j*3.87;
      b.floor(teal,x,b.y(x,z)+0.163,z,0.24,3.82);
    }
  }
  for (let i=0;i<24;i++) {
    const p=(n,r) => [r*Math.cos(n*Math.PI/12),y+0.72,r*Math.sin(n*Math.PI/12)];
    b.quad(i%2 ? cream : brass,p(i,3.17),p(i+1,3.17),p(i+1,3.45),p(i,3.45));
  }
}

export function mall(b, q, detail) {
  if (detail) {
    interior(b,q);
    b.use(rect(-8274,-553,1,1));
    b.pad('walk',-23,0,170,33,0.136,3.4);
    b.pad('walk',0,35,31,77,0.131,3.4);
    b.pad('walk',16,-56,37,110,0.132,3.4);
    b.pad('walk',28,-115,123,33,0.143,4);
    b.pad('walk',-97,0,18,55,0.142,3.4);
    for (let i=0;i<6;i++) {
      const z= -100+14*i;
      lamp(b,22,z);
    }
    for (let i=0;i<7;i++) {
      const x=-23+16*i;
      lamp(b,x,-104);
      bench(b,x,-117);
      if (i===3) continue;
      b.tree(x,-122,5.5+i%3);
      b.pad('grass',x,-122,11,3.5,0.146,3.1);
      for (let j=-2;j<=2;j++) if (j) b.tree(x+1.8*j,-122,1.65,'hedge');
    }
    for (const s of sides) {
      lamp(b,-96,s*11);
      b.tree(-101,s*18,6.31,'cypress');
      bench(b,-97,s*15,-s);
    }
    return;
  }
  for (const [i,f] of q.walls.entries()) {
    b.use(f);
    b.box(i%2 ? cream : concrete,0,23,0,f.w,14.01,f.d,form);
    for (const s of sides) b.wall(0xb8c6cf,0,32,s*(f.d/2+0.016),f.w-0.15,4.6,pane);
  }
  for (const f of q.piers.slice(2)) {
    b.use(f);
    const y = b.y();
    b.box(cream,0,y-0.21,0,f.w,37.22-y,f.d,form);
    b.box(brass,0,y-0.21,0,f.w+0.24,0.92,f.d+0.24);
  }
  upperMall(b);
  portal(b);
  b.use(q.metro);
  const y=b.y()+4.24;
  b.box(iron,0,y,0,9.3,0.44,12,undefined,true);
  for (const s of sides) {
    b.box(teal,0,y,s*5.87,9.21,1.52,0.32);
    b.sign(0,y+0.07,s*6.05,6.04,1.36,'مترو شهرک اکباتان','SHAHRAK-E EKBATAN   •   4','#1d4e78',s);
    lightStrip(b,0,y-0.12,s*3,3.2);
  }
  b.pad('walk',0,-1.2,9,15.6,0.093,3);
}

// Besat's small arched forecourt off the southern bazaar walk.
export function mosque(b,q,detail) {
  const gold = 0xc8923e, lapis = 0x174e76;
  const f = rect(-7899.5,-326,1,1,-Math.PI/2);
  b.use(f);
  const y=b.y();
  if (!detail) {
    for (const p of q.walls) {
      b.use(p);
      b.box(cream,0,y-1.6,0,p.w,9.5,p.d,form);
    }
    b.use(f);
    b.box(lapis,0,y+7.82,-4.5,36.7,0.73,9.6);
    b.sign(0,y+6.05,0.14,6.63,1.55,'مسجد جامع بعثت','BESAT MOSQUE','#105678');
    b.box(teal,0,y+7.9,-19.5,14,1.2,14);
    const profile = [[6,9],[6.36,10],[6.02,11.3],[5.3,12.62],[4.05,14.1],[2.12,15.56],[0,17.4]];
    for (let i=0;i<32;i++) {
      const dome = (k,[r,h])=>[r*Math.sin(k*Math.PI/16),y+h,-19.5+r*Math.cos(k*Math.PI/16)];
      for (let j=1;j<profile.length;j++) {
        const a = profile[j-1], t = profile[j];
        b.quad(j===1 ? lapis : i%2 ? teal : 0x319998,dome(i,a),dome(i+1,a),dome(i+1,t),dome(i,t));
      }
    }
    b.box(gold,0,y+17.25,-19.5,0.15,1.58,0.15);
    for (const s of sides) {
      b.box(cream,s*8,y-1,2.5,1.26,12.5,1.26,form);
      b.box(lapis,s*8,y+10.2,2.5,1.73,0.86,1.73);
      b.box(gold,s*8,y+11.38,2.5,1.46,0.28,1.46);
      b.box(gold,s*8,y+11.6,2.5,0.17,1.27,0.17);
    }
    return;
  }
  b.pad('walk',0,6,33,12,0.124,3);
  for (let j=-3;j<=3;j++) {
    const u=j*4.82, base=b.y(u,0);
    b.wall(white,u,base,0.06,3.71,3.61,j===0 ? entrance : pane);
    for (const s of sides) {
      b.box(teal,u+s*1.99,base-0.18,0.22,0.31,3.91,0.45);
      const arc=k=>[u+s*2*(1-k/9),base+3.68+1.94*Math.sqrt(k/9),0.23];
      for (let i=0;i<9;i++) b.beam(teal,arc(i),arc(i+1),0.36,0.34);
    }
    lightStrip(b,u,base+3.61,0.61,1.65);
  }
  for (const s of sides) {
    lamp(b,13.4*s,5);
    b.tree(15.7*s,4,6.1,'cypress');
  }
}
