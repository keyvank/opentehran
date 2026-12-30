import { beam } from '../architecture.js';
import { brass, cream, ink, wood, turquoise, wine, both } from './daneshjoo-kit.js';

function stack(b) {
  const books = [wine, brass, cream, 0x18486a, 0x489c67, 0xa9642e, turquoise, 0x6a2840];
  b.box(wood,0,0.12,0,3.8,2.63,0.107);
  for (const x of [-1.89,0,1.89]) b.box(wood,x,0.12,0.17,0.095,2.71,0.42);
  for (let j=0;j<=6;j++) {
    const h = 0.21 + j*0.422;
    b.box(wood,0,h,0.15,3.76,0.052,0.41);
    if (j === 6) continue;
    for (let i=0;i<34;i++) {
      const x = (i-16.5)*0.109;
      if (Math.abs(x)<0.12) continue;
      const y = 0.297+0.052*Math.cos(i*5+j);
      // Only spines and top edges are visible between bookends.
      const top = h + y + 0.052;
      b.wall(books[(i*3+j*j)%8],[x-0.052,0.312],[x+0.052,0.312],h+0.052,y);
      b.floor(cream,x,0.19,0.102,0.244,top);
      if (i%2 === 0) b.wall(brass,[x-0.044,0.316],[x+0.044,0.316],top-0.069,0.017);
    }
  }
}
function lamp(b,x,y,z) {
  b.lathe(brass,x,z,y,[[0.147,0],[0.146,0.032],[0.024,0.08],[0.024,0.42]],8);
  b.lathe(turquoise,x,z,y+0.418,[[0.211,0],[0.124,0.156],[0,0.157]],9);
  b.bulb(0xffebad,x,y+0.389,z,0.092,true);
}
function study(b,x) {
  b.box(wood,x,0.888,0,3.08,0.1,1.22);
  for (const s of both) {
    for (const t of both) {
      b.box(wood,x+s*1.41,0.13,t*0.47,0.13,0.76,0.13);
      const a = x+s*0.82;
      b.box(ink,a,0.129,t*0.983,0.33,0.391,0.31);
      b.box(turquoise,a,0.52,t*0.98,0.58,0.094,0.56);
      b.box(wood,a,0.52,t*1.21,0.58,0.713,0.082);
      b.box(t>0 ? wine : ink,a,0.989,t*0.29,0.36,0.061,0.42);
      b.box(cream,a,0.995,t*0.29,0.362,0.037,0.426);
    }
    lamp(b,x+s*1.31,0.988,0);
    b.floor('lampPool',x+s*1.1,0,1.55,1.18,1.008);
  }
}

// An open reading pavilion at the local search-index point. The two
// glazed wings frame the aisle all the way to Ferdowsi's couplet.
export function library(b) {
  b.at(611,14,Math.PI,()=>{
    b.floor('stones',0,1.98,16.3,15.17,0.14,2.36);
    b.box('bond',0,-0.17,-5.4,16,4.76,0.36);
    b.box(cream,0,4.21,0.41,16.53,0.41,12.57);
    b.floor(cream,0,0.39,16.51,12.55,4.21);
    b.box(turquoise,0,4.435,0.41,16.58,0.106,12.62);
    b.box(wood,0,3.23,5.48,15.8,0.98,0.356);
    b.panel('books',0,3.72,5.671,7.88,0.958);
    for (const s of both) {
      b.box('bond',s*7.79,-0.18,0,0.416,4.4,10.6);
      b.at(s*7.55,0,-s*Math.PI/2,()=>stack(b));
      b.at(s*4.77,-5.1,0,()=>stack(b));
      b.box(wood,s*4.988,-0.07,5.42,5.84,0.594,0.27);
      b.wall('clear',[s*2.15,5.45],[s*7.82,5.45],0.49,2.78);
      b.box(wood,s*4.95,2.57,5.46,5.72,0.084,0.176);
      for (let i=0;i<=6;i++) {
        const x = s*(2.18 + i*0.916);
        b.box(wood,x,0.09,5.44,i%3 ? 0.093 : 0.228,3.16,0.197);
        if (i===6) continue;
        const u = x + s*0.458;
        for (const t of both) for (const r of both)
          beam(b,t<0 ? brass : turquoise,[u,2.895+t*0.31,5.562],[u+r*0.422,2.895,5.562],0.067);
      }
      for (const x of [2.18,7.69]) {
        b.box(cream,x*s,-0.09,5.52,0.323,3.41,0.397);
        b.box(brass,x*s,2.964,5.52,0.368,0.205,0.43);
      }
      b.box('light',s*4.08,4.137,6.12,6.74,0.05,0.13);
      study(b,s*3.95);
      for (const z of [-2.49,2.37]) {
        b.box(wood,s*4.1,3.66,z,0.036,0.56,0.036);
        b.lathe(brass,s*4.1,z,3.45,[[0.412,0],[0.18,0.265],[0,0.28]],11);
        b.bulb(0xffe6a3,s*4.1,3.41,z,0.153,true);
      }
      b.floor('lampPool',s*3.95,0,6.59,7.4,0.199);
    }
    b.panel('verse',0,2.62,-5.193,5.08,0.72);
    b.box(wood,0,0.1,-2.4,1.4,0.847,0.67);
    b.box(brass,0,0.903,-2.4,1.75,0.109,0.88);
    for (const s of both) lamp(b,s*0.739,1.012,-2.4);
    b.quad(wine,[-0.59,1.016,-2.06],[0.59,1.016,-2.06],[0.59,1.326,-2.72],[-0.59,1.326,-2.72]);
    b.print('folio',[-0.545,1.041,-2.08],[0.545,1.041,-2.08],[0.545,1.331,-2.7],[-0.545,1.331,-2.7]);
    b.floor('lampPool',0,-2.4,3.61,4.18,0.205);
  });
}
