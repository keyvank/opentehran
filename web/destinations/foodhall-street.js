import { beam } from '../architecture.js';
import { polygon } from '../scenery.js';
import { outlines, bistro, pots } from './foodhall-plan.js';
import { leaves, table, pendant } from './foodhall-dining.js';

function retailBlock(b,shell,wall,h) {
  polygon(b,wall,shell,h,1);
  for (let i=1;i<shell.length;i++) {
    const a=shell[i], c=shell[(i+1)%shell.length];
    b.wall(wall,a,c,-1.24,h+1.24);
    beam(b,'cream',[a[0],h,a[1]],[c[0],h,c[1]],0.56,0.31);
  }
}

// Alternating recessed arch throats and the salmon-coloured street parapet.
function arch(b,x) {
  const p=(j,d,z)=>{
    const t=j*Math.PI/16;
    return [x-(2.64+d)*Math.cos(t),2.46+(2.18+d)*Math.sin(t),z];
  };
  for (let j=0;j<16;j++) {
    const a=p(j,0.17,0), c=p(j+1,0.17,0);
    b.quad('peach',a,c,[c[0],5.34,0],[a[0],5.34,0]);
    b.quad('cream',p(j,0,0),p(j+1,0,0),p(j+1,0.17,0),p(j,0.17,0));
    b.quad('sand',p(j,0,0),p(j+1,0,0),p(j+1,0,-0.62),p(j,0,-0.62));
    b.quad('peach',p(j,0,-0.62),p(j+1,0,-0.62),[c[0],5.34,-0.62],[a[0],5.34,-0.62]);
    beam(b,'honey',p(j,0.07,0.03),p(j+1,0.07,0.03),0.032);
  }
  for (const s of [-1,1]) {
    b.box('peach',x+s*2.9,-0.41,-0.31,0.19,5.75,0.62);
    b.box('cream',x+s*2.72,-0.41,-0.31,0.169,2.88,0.62);
  }
}

export function terrace(b) {
  retailBlock(b,outlines.avli,'peach',7.46);
  for (const [x,w] of [[-12.25,3.5],[8.75,2.5]]) {
    b.box('peach',x,-0.85,-0.42,w,7.99,0.84);
    b.box('cocoa',x,0.62,0.06,1.96,3.64,0.12);
    for (let j=0;j<9;j++) b.box('wood',x+0.211*(j-4),0.63,0.14,0.082,3.61,0.18);
  }
  for (const x of [-7.5,-1.5,4.5]) arch(b,x);
  b.box('sand',-2,5.32,-0.53,24,2.14,1.07);
  b.box('cream',-2,5.27,-0.19,24.27,0.17,1.04);
  b.box('pearl',-2,7.25,-0.21,24.23,0.27,1.22);
  b.box('honey',-2,5.16,0,24.15,0.09,0.35);
  b.box('wood',-1.5,5.25,0.18,7.29,1.99,0.41);
  b.label('avli',-1.5,5.35,0.41,7.04,1.76);
  b.floor('cream',-1.5,-6.27,18.1,12.42,5.33);
  for (const x of [-10.65,7.65]) b.box('peach',x,-0.46,-6.32,0.28,5.94,12.63);
  b.box('peach',-1.5,-0.41,-12.46,18.2,5.76,0.38);
  b.box('wood',-1.5,0.32,-11.27,17.92,1.29,1.06);
  b.box('cream',-1.5,1.58,-11.27,18.08,0.19,1.21);
  b.box('honey',-1.5,1.41,-10.71,17.84,0.091,0.09);
  b.label('coffee',-1.5,3.05,-12.18,5.59,1.28);
  b.floor('path',-2,3.74,24,7.54,0.078,3.2);
  b.floor('tiles',-1.52,-6.21,18.06,12.39,0.089,3.9);
}

export function garden(b) {
  for (const [i,[x,z]] of bistro.entries()) {
    table(b,x,z,i,true);
    pendant(b,x,z,2.67+0.34*(i%2),5.35);
    b.floor('lampPool',x,z,7,6,0.14);
  }
  for (const [x,z] of pots) {
    leaves(b,x,z,2.27);
    b.glow('honey',x,1.85,0.14,1.4,4.5);
  }
  // Cane pergola; pendent foliage above, rather than in, the pedestrian lane.
  for (let i=0;i<27;i++) {
    const x=-10.15+i*0.66;
    b.box('wood',x,5.03,-6.65,0.13,0.21,11.38);
    b.floor('brass',x,-6.65,0.14,11.38,5.022);
    if (i%4===0) b.floor('milk',x,-7.3,0.08,6.6,5.017);
    for (let j=0;j<6;j++) {
      const z=0.15+0.07*j, y=5.43-0.18*j+0.41*Math.cos(i*0.8);
      if (Math.abs(x+1.5)<3.74) continue;
      b.quad(j%2 ? 'leaf' : 'pine',[x-0.37,y+0.12,z],[x+0.18,y-0.31,z],
        [x+0.37,y+0.04,z],[x,y+0.31,z+0.23]);
    }
  }
  for (let i=0;i<16;i++) {
    const x=-8.82+i*0.97;
    b.disc('pearl',x,-11.18,1.77,0.097,0.097,0.13,7);
    b.disc('cocoa',x,-11.18,1.901,0.07,0.07,0.007,7);
    if (i%2) b.box('toast',x,1.78,-10.89,0.31,0.11,0.19);
  }
  for (const x of [-7.6,4.6]) {
    b.box('teal',x,2.42,-12.21,3.78,2.26,0.19);
    b.label(3,x,2.57,-12.09,3.5,1.99);
  }
}

export function sorbet(b) {
  retailBlock(b,outlines.juice,'granite',15.84);
  b.box('shade',-1,4.86,-0.52,42,10.98,1.08);
  b.box('ink',-1,4.66,-0.33,42,0.28,1.58);
  for (const y of [5.43,8.86,12.29]) {
    b.box('sand',-1,y-0.31,0.05,42,0.16,0.6);
    for (let j=0;j<10;j++) {
      const x=-19.9+4.2*j;
      b.box('pane',x,y,0.109,3.42,2.88,0.16);
      b.box('cream',x,y,0.21,0.18,2.88,0.16);
      b.box('sand',x+2.01,y,0.21,0.37,2.99,0.32);
    }
  }
  for (const [x,w] of [[-13.25,17.5],[6.4,3.8],[18.65,2.7]]) {
    b.box('slate',x,-1.15,-0.32,w,5.88,0.66);
    const n=Math.max(1,Math.floor(w/2.5));
    for (let j=0;j<n;j++)
      b.box('pane',x-w/2+w*(j+0.5)/n,0.46,0.021,w/n-0.32,2.86,0.1);
  }
  b.floor('path',-1,2.04,42,4.08,0.074,3);
  for (const x of [0,12.8]) {
    const key=x ? 'lemon' : 'neon';
    for (const s of [-1,1]) b.box('slate',x+s*4.54,-0.64,-3.39,0.26,5.38,6.91);
    b.box(x ? 'ink' : 'plum',x,3.06,-0.37,9.23,1.69,1.25);
    b.label(x ? 'sindbad' : 'anar',x,3.16,0.28,7.3,1.44);
    for (const y of [3.05,4.69]) b.box(key,x,y,0.34,9.21,0.078,0.1);
    b.glow(key,x,3.03,0.51,13,2.14);
    b.floor('pearl',x,-3.36,9.02,6.96,3.08);
    b.floor('tiles',x,-3.44,8.88,6.88,0.089,3.6);
    b.box('cream',x,-0.9,-6.88,9,4.2,0.28);
    b.label(x ? 'milk' : 'anar',x,1.75,-6.71,4.53,1.06);
    const h=b.base(x,-5.32)+1.09;
    b.box('ink',x,h-1.71,-5.38,8.96,1.71,1.01);
    b.box('pearl',x,h,-5.38,8.95,0.089,1.08);
    b.box(key,x,h-0.16,-4.857,8.8,0.066,0.06);
    b.glow(key,x,h-0.14,-4.67,10,1.84);
    b.floor('lampPool',x,-1.85,10,9,0.131);
  }
}

export function shakes(b) {
  for (const x of [0,12.8]) {
    const y=b.base(x,-5.32)+1.18;
    // Bent neon tubing on the two reveals: a cone and a crowned pomegranate.
    const key=x ? 'lemon' : 'neon';
    const shape=x ?
      [[-0.41,1.71],[0,0.82],[0.41,1.71],[-0.41,1.71],[-0.49,1.89],[-0.33,2.1],
        [-0.26,2.33],[0.03,2.52],[0.31,2.27],[0.33,2.13],[0.49,1.91],[0.41,1.71]] :
      [[-0.14,2.15],[-0.24,2.47],[0,2.31],[0.24,2.47],[0.14,2.15],[0.49,1.97],
        [0.61,1.51],[0.37,1.05],[0,0.94],[-0.37,1.05],[-0.61,1.51],[-0.49,1.97],[-0.14,2.15]];
    for (const s of [-1,1]) {
      const a=x+s*4.33;
      const point=([z,h])=>[a,h,z-2.44];
      for (let j=1;j<shape.length;j++) b.rod(key,point(shape[j-1]),point(shape[j]),0.034,0.034,5);
      b.wall('halo'+key,[a-s*0.04,-3.84],[a-s*0.04,-1.04],0.4,2.6);
      b.box('steel',a,0.43,-2.53,0.094,0.11,4.59);
    }
    for (let j=-3;j<=3;j++) {
      b.disc('milk',x+1.26*j,-1,2.99,0.096,0.096,0.085,8);
      const u=x+j*0.42;
      b.lathe('clear',u,-5.09,y,[[0.071,0],[0.12,0.28],[0.116,0.32]],9);
      b.disc(x ? 'sand' : 'red',u,-5.09,y,0.088,0.088,0.27,8);
      b.rod('milk',[u,y+0.26,-5.1],[u+0.087,y+0.5,-5.11],0.012,0.012,4);
      if (x) {
        b.disc('lime',u,-5.09,y+0.27,0.104,0.104,0.036,7);
        b.rod('citrus',[u-0.11,y+0.38,-5.03],[u+0.14,y+0.31,-5.12],0.04,0.024,6);
      }
    }
    // Chilled fruit bins, a row of press machines and layered milk drinks.
    for (const s of [-1,1]) {
      const u=x+s*2.74;
      b.box('steel',u,y,-5.57,1.72,0.18,0.48);
      for (let j=0;j<4;j++) {
        const a=u-0.63+j*0.42;
        const hue=x ? ['toast','peach','herb','cream'][j] : ['red','coral','red','plum'][j];
        b.lathe(hue,a,-5.57,y+0.17,[[0.091,0],[0.16,0.12],[0.153,0.68]],7);
        b.disc('ink',a,-5.57,y+0.85,0.177,0.177,0.087,8);
        b.disc('steel',a,-5.37,y+0.21,0.038,0.038,0.16,6);
        b.ball(x ? 'citrus' : 'red',a,y+0.11,-5.067,0.104,0.097,0.108,6);
      }
      b.wall('clear',[u-0.91,-4.89],[u+0.91,-4.89],y,0.29);
      b.box('steel',u,y+0.26,-4.89,1.84,0.028,0.047);
    }
  }
}
