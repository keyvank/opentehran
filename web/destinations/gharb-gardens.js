import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { both } from './gharb-kit.js';
import { koodak, skate, tennis, pavilion, sailPool, castle, world } from './gharb-plan.js';

const { cos,sin,PI }=Math;
// Follow the centre lines of the existing garden paths. The edge strips
// and the planting stay outside the pedestrian ribbon, also on the bends.
function walk(g,points,w=3.6) {
  for(let i=1;i<points.length;i++) {
    const p=points[i-1],q=points[i];
    g.road(p,q,w+0.56,0.091,'pavers');
    g.road(p,q,w,0.106,'walk');
  }
}
function orchard(g,sites) {
  sites.forEach(([x,z],i)=>{
    g.tree(x,z,7+2.7*sin(x+z)**2,i%5===1?'cypress':i%3?'plane':'cedar',0.15);
    if(i%3===0) {
      g.flowerBed(x,z,1.81,1.1,i%2?'honey':'rose');
      g.tree(x-1,z,1.3,'hedge',0.07);
    }
  });
}
function courts(g,w,d,key) {
  for(let x=-w/2;x<w/2;x+=2) for(let z=-d/2;z<d/2;z+=2) {
    const a=Math.min(2,w/2-x), b=Math.min(2,d/2-z);
    g.floor(key,x+a/2,z+b/2,a,b,0.148);
  }
}

function tennisClub(g) {
  // Terracotta surface, blue run-off and mesh fence with an opening on
  // the south. The service lines are laid out to the singles sidelines.
  courts(g,23.77,10.97,'clay');
  for(const s of both) {
    g.floor('tile',13.28*s,0,2.77,14.87,0.148);
    g.floor('tile',0,6.45*s,23.77,1.93,0.148);
  }
  for(const s of both) {
    for(let i=-6;i<6;i++) for(const z of [4.1,5.48])
      g.floor('white',i*1.98+0.99,s*z,1.98,0.076,0.191);
    for(let i=-3;i<3;i++) {
      g.floor('white',s*11.86,i*1.83+0.915,0.087,1.83,0.194);
      g.floor('white',s*6.4,i*1.37+0.685,0.085,1.37,0.193);
      if(s>0) g.floor('white',i*2.13+1.065,0,2.13,0.075,0.19);
    }
    g.box('iron',0,0.1,s*5.94,0.11,1.21,0.11);
  }
  for(let i=-29;i<=29;i++) g.box('iron',0,0.16,i/5,0.026,0.9+0.16*(i/29)**2,0.026);
  for(let i=0;i<7;i++) {
    const h=0.25+0.135*i;
    for(const s of both) beam(g,i===6?'white':'iron',[0,h,0],[0,h+0.13,s*5.94],0.042,i===6?0.065:0.021);
  }
  for(const s of both) {
    for(let j=0;j<=5;j++) g.box('pine',s*14.64,0,-7.4+j*2.96,0.11,3.71,0.11);
    for(let j=0;j<=10;j++) g.box('pine',-14.64+j*2.928,0,s*7.4,0.11,3.71,0.11);
    for(let j=0;j<9;j++) {
      const y=0.27+j*0.42;
      g.wall('pine',[s*14.64,-7.4],[s*14.64,7.4],y,0.025);
      g.wall('pine',[-14.64,s*7.4],[s<0?14.64:-8.79,s*7.4],y,0.025);
      if(s>0) g.wall('pine',[-5.86,7.4],[14.64,7.4],y,0.025);
    }
    for(const t of both) {
      const x=12.4*s, z=7.44*t;
      g.box('iron',x,0,z,0.16,6.27,0.16);
      g.box('slate',x,6.1,z,1.54,0.57,0.24);
      g.box('whiteLamp',x,6.17,z-0.16*t,1.38,0.42,0.1);
    }
  }
  g.sign('tennis',-7.31,3.42,7.68,5.83);
  for(let i=0;i<4;i++) g.ball('honey',i+3,0.24,4+i*0.4,0.07,0.07,0.07,6);
}
function skatePark(g) {
  courts(g,27,14,'slate');
  g.floor('pavers',0,0,26.24,13.21,0.154,2);
  for(const s of both) {
    const x=13.35*s, z=1.1*s;
    const p=(j,d)=>[x-s*4.3*sin(j*PI/16),0.18+2.12*(1-sin(j*PI/16))**2,z+d];
    for(let j=0;j<8;j++) {
      g.quad(j===1?'saffron':'steel',p(j,-4.37),p(j,4.37),p(j+1,4.37),p(j+1,-4.37));
      for(const d of [-4.37,4.37]) {
        const a=p(j,d),b=p(j+1,d);
        g.quad('blue',a,b,[b[0],0.12,b[2]],[a[0],0.12,a[2]]);
        beam(g,'neon',a,b,0.077);
      }
    }
    g.wall('blue',[x,z-4.37],[x,z+4.37],0.09,2.2);
    g.trim('silver',[x,z-4.37],[x,z+4.37],2.31,0.17);
    g.quad('blue',[2.46*s,0.17,-2],[2.46*s,0.17,2],[0,1.14,2],[0,1.14,-2]);
    g.wall('iron',[s*2.4,-5.7],[s*2.4,5.7],0.13,0.06);
    g.box('iron',2+2.79*s,0.18,-4.31,0.081,0.73,0.08);
  }
  g.box('saffron',2,0.91,-4.3,6.7,0.078,0.08);
  g.box('iron',0,1.14,0,0.14,0.13,4.1);
  for(let j=0;j<6;j++) {
    const x=(j-2.5)*4.42;
    g.box('navy',x,0,-6.7,4.42,1.92,0.29);
    for(let k=0;k<6;k++) {
      const u=x-2.21+k*0.736;
      const h=0.8+0.43*sin(j+k);
      g.quad(j%2?'rose':'jade',[u,0.18,-6.51],[u+0.73,0.18,-6.51],
        [u+0.73,h+0.35,-6.51],[u,h,-6.51]);
    }
  }
  g.marker('liv',-1,-6.34,0,6);
  g.lantern(-10,6.4);
  g.lantern(10,-6.47);
}

export function fadakPark(b,g) {
  walk(g,[[-44,-70],[-30,-64],[-11,-45],[-4,-30],[8,-21],[44,-5],[49,8],[61,31]]);
  walk(g,[[49,8],[33,24],[23,32],[5,53],[-10,79],[-31,111],[-49,140]]);
  walk(g,[[61,31],[51,40],[-31,111]]);
  walk(g,[[-44,-37],[-25,-14],[-16,-12],[-11,-4],[-1,-5],[1,-14],[8,-21]]);
  walk(g,[[-24,-14],[-4,-30]]);
  g.at(...skate,()=>skatePark(g));
  g.at(...tennis,()=>tennisClub(g));
  orchard(g,[[-42,-50],[-29,-45],[-48,-35],[-39,-17],[-16,-34],[-12,-23],[5,-1],
    [5,-43],[33,2],[46,12],[23,9],[26,20],[12,32],[10,56],[-5,75],[-13,98],[-30,119]]);
  for(const [x,z] of [[-41,-60],[-12,-39],[-5,-24],[19,-12],[44,1],[29,34],[-3,74],[-24,106]])
    g.lantern(x,z);
  g.marker('fadak',-4,-17,0.89,4.53);
  g.marker('path',10,40,2.31,3.8);
  g.bench(-21,-20,0.47);
  g.bench(-14,-4,2.46);
  g.bench(27,0,-2.61);
  g.bench(8,45,-2.1);
  g.bench(-22,91,0.94);
  // Offset timber slats, cut-back rafter ends, double posts and braces.
  g.at(...pavilion,0,()=>{
    g.floor('pavers',0,0,10,7.6,0.153,2.4);
    for(const s of both) {
      for(const t of both) {
        const x=4*s,z=3*t;
        g.box('bronze',x,0,z,0.52,0.59,0.52);
        g.box('wood',x,0.59,z,0.32,2.74,0.32);
        beam(g,'earth',[x,2.37,z],[x-1.23*s,3.24,z],0.18);
      }
      g.box('mahogany',0,3.19,3*s,10.4,0.31,0.23);
      g.box('light',0,3.11,3*s,6.36,0.085,0.12);
      g.bench(0,2.46*s,s>0?PI:0);
    }
    for(let i=-7;i<=7;i++) g.box(i%2?'earth':'wood',0.67*i,3.46,0,0.21,0.3,8.24);
    g.floor('lampPool',0,0,10,10,0.209);
  });
  g.pool(-8,-10,3.24,3.24,8,1.03);
  g.disc('bronze',-8,-10,0.58,0.57,0.57,0.35,12);
  for(let j=0;j<8;j++) {
    const a=j*PI/4, u=-8+0.58*cos(a), v=-10+0.58*sin(a), h=2.1+0.71*cos(a*2);
    g.rod('bronze',[-8,0.86,-10],[u,h,v],0.061,0.036);
    g.lathe(j%2?'gold':'light',u,v,h,[[0.07,0],[0.2,0.24],[0.16,0.48],[0,0.55]],8,1,0.35);
  }
}

function playCircle(g) {
  g.disc('tile',0,0,0.06,13.81,13.81,0.076,48);
  g.ring('honey',0,0,0.162,13.54,13.54,0.31);
  g.floor('pavers',0,-1,18,12,0.15,3);
  for(const s of both) {
    const x=4.5*s;
    g.disc('saffron',x,-1,0,1.63,1.63,2.4,12);
    g.disc('blue',x,-1,2.4,1.72,1.72,0.31,12);
    for(let i=0;i<12;i++) {
      const a=i*PI/6;
      g.box('wood',x+1.47*cos(a),2.71,-1+1.47*sin(a),0.16,1.72,0.16);
    }
    g.lathe('red',x,-1,4.4,[[1.99,0],[1.99,0.19],[0,2.44]],12);
    g.ball('honey',x,6.92,-1,0.19);
    const point=(k,d)=>[x+d,0.2+2.47*(1+cos(k*PI/10))/2,0.25+k*0.57];
    for(let i=0;i<10;i++) {
      g.quad('jade',point(i,-0.83),point(i,0.83),point(i+1,0.83),point(i+1,-0.83));
      for(const t of both) beam(g,'saffron',point(i,t*0.82),point(i+1,t*0.82),0.14,0.28);
    }
    for(const t of both) {
      beam(g,'red',[4*s,0,-7.18+1.23*t],[4*s,3.54,-7.18],0.14);
      g.rod('iron',[s*1.8+t*0.48,3.51,-7.2],[s*1.8+t*0.48,0.88,-7.2],0.026);
    }
    g.box('blue',s*1.8,0.8,-7.2,1.13,0.11,0.49);
  }
  g.box('red',0,3.48,-7.2,8.6,0.15,0.15);
  g.box('blue',0,2.26,-1,6.1,0.35,2.37);
  for(let i=-6;i<=6;i++) g.box(i%2?'saffron':'red',0.45*i,2.6,0.16,0.12,1.16,0.13);
  g.box('orange',0,3.71,0.16,6.19,0.16,0.16);
  g.sign('play',0,3.31,0.38,4.64);
  for(const [x,z,a] of [[10,0,-1.55],[-10,0,1.55],[7,9,-2.48],[-7,9,2.48]]) {
    g.bench(x,z,a);
    g.lantern(x,z-2.3);
  }
}
function basin(g) {
  g.floor('porcelain',0,0,29.8,22.58,0.126,2.4);
  g.floor('poolTile',0,0,27,19.92,0.56,3.1);
  for(const s of both) {
    g.box('cream',13.69*s,0,0,0.48,0.63,20.72);
    g.box('cream',0,0,10.11*s,26.96,0.63,0.49);
    for(let j=-2;j<=2;j++) {
      const x=4.9*j,z=7.86*s;
      const point=t=>[x,0.58+5.9*t*(1-t),z*(1-0.42*t)];
      g.disc('light',x,z,0.573,0.16,0.16,0.09,8);
      for(let k=0;k<9;k++) g.rod('spray',point(k/9),point((k+1)/9),0.041,0.038,4);
    }
  }
}
function basinBoats(b) {
  // The mapped rectangular pool follows a slope. Locate each miniature
  // hull on its own water level; bob only this small, separate boat batch.
  for(const [x,z,a,key] of [[-6,1,0.27,'saffron'],[1.6,-2.1,-0.35,'blue'],[6.1,2,0.15,'red']]) {
    const p=world(sailPool,x,z);
    b.at(x,z,a,()=>{
      b.lathe('cream',0,0,0.54,[[0.69,0],[1.07,0.27],[1.02,0.33],[0,0.36]],10,0.41);
      b.rod('iron',[0,0.89,0],[0,2.74,0],0.038,0.021);
      for(const s of both) b.quad(s>0?key:'cream',[0.05*s,1.01,0],[0.95*s,1.01,0],
        [0.09*s,2.46+s*0.13,0],[0.05*s,2.46+s*0.13,0]);
    },height(...world(koodak,...p))-height(...koodak));
  }
}
export function koodakPark(b,g) {
  walk(g,[[-95,17],[-79,2],[-72,-4],[-42,-37],[0,-79],[15,-96]]);
  walk(g,[[-42,-37],[-15,-25],[21,-9],[43,4]]);
  walk(g,[[-8,-48],[-15,-25],[-25,-1],[-22,11],[-26,23],[-38,32],[-50,37],[-79,28],[-95,17]]);
  walk(g,[[-9,-22],[21,-9],[8,19],[-20,5],[-9,-22]]);
  walk(g,[[29,-5],[15,25],[14,56],[-3,85],[-20,110]]);
  walk(g,[[-32,33],[-14,54],[7,78]]);
  g.at(...castle,()=>playCircle(g));
  g.at(...sailPool,()=>basin(g));
  b.at(...sailPool,()=>basinBoats(b));
  g.marker('koodak',-15,11,1.05,5.7);
  g.marker('path',15,45,2.47);
  for(const [x,z] of [[-82,8],[-59,33],[-34,-31],[-17,-19],[21,-3],[-13,15],
    [12,26],[-23,38],[3,52],[-5,74],[11,-59]]) g.lantern(x,z);
  for(const [x,z,a] of [[-21,-9,1.26],[-18,10,2.49],[17,11,-1.97],[4,24,2.82],
    [-34,22,-1.1],[-32,18,-1.1],[-6,61,1.91]]) g.bench(x,z,a);
  orchard(g,[[-73,11],[-87,19],[-74,-2],[-61,-16],[-40,-26],[-32,-11],
    [-24,0],[-13,22],[-7,31],[3,42],[-21,47],[2,64],[11,84],[18,102],
    [26,35],[35,14],[45,-15],[30,-31],[-11,-37],[-1,-22],[-16,-57],[6,-54]]);
  const y=height(...koodak);
  return (boats,ms)=>{ boats.position.y=y+0.036*sin(ms*0.0026); };
}
