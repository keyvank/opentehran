import { beam } from '../architecture.js';
import { sides, wheel } from './bahman-kit.js';
import { stall } from './bahman-trades.js';

function desks(b, x, z, w, d) {
  for (const i of sides) for (const j of sides) b.box('timber', x+i*w*0.39, 0.1, z+j*d*0.27, 0.11, 0.81, 0.11);
  b.box('timber', x, 0.85, z, w, 0.09, d*0.62);
  for (let j = 0; j < d; j += 1.5) {
    const v = z+(j+0.75-d/2)*0.59;
    b.box('ivory', x, 0.95, v, 0.69, 0.06, 0.47);
    b.box('teal', x+0.16, 1.01, v, 0.33, 0.026, 0.47);
  }
  for (const i of sides) b.bench(x, z+i*d*0.43, i>0 ? Math.PI : 0);
}

function shelf(b, x, z, d) {
  const books = ['pine','cloth','timber','lapis','butter','teal','copper'];
  b.box('umber', x, 0.1, z, 0.59, 2.73, d);
  for (let i = 0; i < 5; i++) {
    b.box('timber', x, 0.2+i*0.52, z, 0.78, 0.065, d);
    const n = Math.floor(d*4);
    for (let j = 0; j < n; j++)
      b.box(books[(j*3+i*5+Math.floor(j/3))%7], x, 0.275+i*0.52,
        z+d*((j+0.5)/n-0.5), 0.65, 0.42-0.037*((j+i)%4), d/n-0.02);
  }
}

function teaTable(b,x,z,chess) {
  b.box('iron',x,0.12,z,0.16,0.83,0.16);
  b.box('timber',x,0.9,z,1.21,0.12,1.18);
  for (const i of sides) {
    b.box('iron',x+i,0.12,z,0.082,0.5,0.086);
    b.box('teal',x+i,0.57,z,0.61,0.091,0.77);
    b.box('teal',x+i*1.26,0.61,z,0.09,0.62,0.77);
    if (!chess) {
      b.disc('ivory',x+i*0.38,z,1.02,0.14,0.14,0.017,10);
      b.disc('copper',x+i*0.38,z,1.04,0.07,0.07,0.16,10);
      b.ring('ivory', x+i*0.38,z,1.205,0.077,0.077,0.016,10);
    }
  }
  if (!chess) {
    b.ball('ivory',x,1.19,z,0.2);
    b.rod('ivory', [x,1.16,z], [x,1.29,z+0.34], 0.09, 0.039);
    b.ball('teal',x,1.4,z,0.046);
    return;
  }
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const u = x+(i-3.5)*0.126, v = z+(j-3.5)*0.126;
    b.floor((i+j)%2 ? 'ivory' : 'ink',u,v,0.126,0.126,1.026);
    if (i===0 || i===7 || (i===2 && j===4) || (i===5 && j===6))
      b.lathe(i>3 ? 'butter' : 'fig', u,v,1.03, [[0.048,0],[0.021,0.07],[0.04,0.11],[0,0.15]], 6);
  }
}

function exhibit(b, x, z) {
  b.box('slate', x, 0, z, 4, 0.61, 4);
  for (const s of sides) {
    b.box('bronze', x+s*1.3, 0.58, z, 0.33, 1.87, 0.32);
    b.rod('iron', [x+s*1.3,2.4,z], [x,2.7,z], 0.16);
  }
  b.animate(x,2.7,z,m => {
    for (const s of sides) wheel(m, 'bronze', 0,0,s*0.24,2.1,0.28,24,8);
    m.rod('iron', [0,0,-0.41], [0,0,0.41], 0.34);
    m.rod('copper', [0,-1.7,-0.25], [0,-1.7,0.56], 0.12);
  }, (m,t) => { m.rotation.z = t * (x<0 ? 0.43 : -0.43); });
}

export function furnish(b) {
  for (const [tag,x,z,w,d] of b.site.furniture) {
    switch (tag) {
      case 'stall': stall(b,x,z,w,d); break;
      case 'exhibit': exhibit(b,x,z); break;
      case 'books': shelf(b,x,z,d); break;
      case 'desks': desks(b,x,z,w,d); break;
      case 'chess': case 'table': teaTable(b,x,z,tag==='chess'); break;
      case 'tree': b.tree(x,z,7.6,'plane',0.15); break;
      case 'lamp': b.lamp(x,z); break;
      case 'bench': b.bench(x,z,z>0 ? Math.PI : 0); break;
      case 'bed': b.flowerBed(x,z,w/2,d/2,x*z>0 ? 'honey' : 'rose'); break;
      case 'basin':
        b.pool(x,z,w/2,d/2,8,Math.min(w,d)*0.21);
        if (b.site.id !== 'mina') {
          b.animate(x,0.56,z,m => {
            m.lathe('spray',0,0,0,[[0.21,0],[0.062,1.52],[0.35,2.2],[0.59,2.3]],10);
            for (let j = 0; j < 9; j++)
              m.ball('spray', 0.52*Math.cos(3*j), 2.32+(j%3)*0.12, 0.52*Math.sin(3*j), 0.054);
          }, (m,t) => { m.scale.y = 0.92+Math.sin(2*t)*0.22; });
        }
        break;
      case 'seats': {
        const n = Math.floor(w/0.85), rows = Math.floor(d/1.26);
        for (let j = 0; j < rows; j++) {
          const v = z+d*((j+0.5)/rows-0.5);
          b.box('ink', x, 0.16, v, w-0.35, 0.38, 0.46);
          for (let i = 0; i < n; i++) {
            const u = x+w*((i+0.5)/n-0.5);
            b.box('cloth', u, 0.51, v, 0.69, 0.16, 0.62);
            b.box('cloth', u, 0.54, v+0.29, 0.71, 0.62, 0.19);
          }
        }
        break;
      }
      case 'takht':
        b.box('timber',x,0.12,z,w,0.42,d);
        b.floor('faience',x,z,w-0.1,d-0.1,0.56,2);
        b.floor('cloth',x,z,w-0.8,d-0.8,0.59);
        for (let j = -3; j <= 3; j++)
          b.ball(j%2 ? 'butter' : 'fig',x+j*0.83,0.81,z+1,0.42,0.26,0.36,8);
        b.pendant(x,7.86,z,4.7);
        break;
    }
  }
}

function pavilion(b, z, jav) {
  for (const i of sides) {
    b.box('timber', 0, 4.3, z+i*6, 20, 0.32, 0.32);
    for (const j of sides) {
      b.box('timber', i*9, 0, z+j*6, 0.39, 4.41, 0.39);
      b.box('faience', i*9, 0, z+j*6, 0.54, 1.1, 0.55);
      beam(b,'timber',[i*9,3.26,z+j*6],[i*7.55,4.36,z+j*6],0.19);
    }
    b.pendant(i*5,4.6,z,1.34);
  }
  for (let i = -10; i <= 10; i++) b.box('timber', i*0.94, 4.58, z, 0.21, 0.25, 13.8);
  if (!jav) {
    b.sign(0, 4.27, z+6.32, 5.86, 1.29);
    return;
  }
  b.brick(0,0,0,3.3,8.48,3.3);
  b.box('pine',0,8.4,0,3.92,0.48,3.92);
  b.lathe('teal',0,0,8.85,[[2.63,0],[0.29,2.71],[0,3.8]],4);
  b.sign(0,3.19,1.73,4,0.99);
  b.box('ivory',0,5.25,1.69,3.13,3.03,0.16);
  wheel(b,'bronze',0,6.73,1.8,1.48,0.14);
  b.animate(0,6.73,1.84,m => m.box('ink',0,-0.18,0,0.078,1.37,0.061),
    (m,t) => { m.rotation.z = -t*Math.PI/30; });
  b.rod('iron',[0,6.73,1.83],[-0.63,7.11,1.83],0.061);
  for (const i of sides) wheel(b,'bronze',i*6,3.37,6.17,0.96,0.16,24,8);
}

export function garden(b) {
  const { id, a, b: d } = b.site;
  const tea = id === 'tea', jav = id === 'jav', chess = id === 'jangal';
  if (tea) {
    b.disc('grass',0,0,0,45,45,0.07,60);
    b.disc('pavers',0,0,0.08,11.8,11.8,0.05,40);
    b.ring('porcelain',0,0,0.136,12.7,12.7,1.9);
    for (const [u,v] of [[-8,47],[-40,27],[-46,-9],[-28,-36],[8,-45],[46,10],[28,39]])
      b.road([u*0.25,v*0.25],[u,v],2.7,0.149,'walk');
  } else {
    b.floor('grass',0,0,2*a,2*d,0.085,6);
    b.floor('pavers',0,0,Math.min(a*1.6,22),2*d,0.132,3);
    b.floor('porcelain',0,0,2*a,3.6,0.142,3);
  }
  for (const i of sides) {
    const n = Math.floor(d / 5);
    for (let j = 0; j < n; j++) {
      const z = (j-(n-1)/2)*7.4;
      if (Math.abs(z)<3 || (tea && Math.abs(z)>19)) continue;
      b.tree(i*(a-1.6),z,6.8+1.6*Math.cos(j),'cypress',0.12);
      b.tree(i*(a-2.6),z+1.8,1.23,'hedge',0.16);
    }
    if (id === 'shahrivar' || id === 'february') {
      b.floor('pavers', i*(a-6),0,4.3,2*d,0.15,3);
      b.flowerBed(i*(a-5),0,2.3,1.12,'rose');
    }
  }
  if (jav || chess || id === 'besat') pavilion(b, id === 'besat' ? -20 : 0,jav);
  else if (tea) {
    b.brick(0,0,-3.6,11,3.83,3);
    b.box('timber',0,0,-0.8,11,0.98,1.5);
    for (const i of sides) {
      b.box('timber',i*5.25,0,-1,0.26,3.61,0.32);
      b.quad('pine',[0,5.16,1.6],[i*7,3.63,1.6],[i*7,3.63,-6.2],[0,5.16,-6.2],3,3);
      b.pendant(i*3.51,3.91,-0.7,1.21);
      b.lathe('bronze',i*3.43,-0.86,0.98,[[0.39,0],[0.26,0.23],[0.48,0.4],[0.4,0.8],[0,1.07]],12);
      for (const j of sides) b.awning(i*3,3.31,j>0 ? -0.46 : -5,5.99,1.8,'pine');
    }
    b.sign(0,4,1.68,6.9,1.58);
  } else if (id === 'mina') {
    b.lathe('faience',0,-4,0.5,[[1.31,0],[0.44,1],[0.35,2.33],[1.1,2.74]],12);
    b.ball('bronze',0,3.54,-4,0.84,0.45,0.41);
    b.ball('bronze',0.68,4,-4,0.35);
    b.rod('honey',[0.9,4,-4],[1.47,3.88,-4],0.16,0.012);
    for (const i of sides) for (let j = 0; j < 5; j++)
      b.rod('teal',[0,3.61,-4],[-j*0.39,5.6-j*0.11,-4+i*(1.9-j*0.16)],0.26,0.051);
    b.sign(0,1.89,-3.46,3.24,0.82);
  } else {
    for (const i of sides) {
      const z = -d*0.71;
      b.box('pine',i*4.77,0,z,0.21,4.57,0.21);
      b.tree(i*7.4,z,8.47,'cypress',0.13);
    }
    b.box('teal',0,3.84,-d*0.71,10,1.88,0.51);
    b.sign(0,4.79,-d*0.71+0.32,9.85,1.91);
  }
}
