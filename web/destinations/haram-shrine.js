import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { cream, bronze, ink, turquoise, sides } from './haram-kit.js';
import { gates, arcades } from './haram-plan.js';

const { cos,sin,PI } = Math;
const quarter = PI/2;

// Pointed soffit with a real void all the way through. Each half is
// tangent to the jamb and meets the other half at a sharp crown.
function vault(b,r,spring,rise,top,d,grand=false) {
  const n=grand?10:4;
  const pt=(i,z) => {
    const t=sin(i*quarter/n), k=Math.abs(t);
    return [r*t,spring+rise*Math.sqrt((1-k)*(1+0.34*k)),z];
  };
  for (let i=-n;i<n;i++) {
    const a=pt(i,d/2), c=pt(i+1,d/2), p=pt(i,-d/2), q=pt(i+1,-d/2);
    b.quad(grand?'tile':0xb4a289,a,c,q,p,0.6,d/3);
    for (const [u,v] of [[a,c],[p,q]]) {
      const z=u[2];
      b.quad('stone',u,v,[v[0],top,z],[u[0],top,z]);
      if (!grand) continue;
      const lip=([x,y],j) => [x*(1+j/r),y+j*(y-spring)/rise,z+Math.sign(z)*0.073];
      b.quad('tile',lip(u,0),lip(v,0),lip(v,1.15),lip(u,1.15),0.38,0.5);
      b.quad(bronze,lip(u,1.15),lip(v,1.15),lip(v,1.36),lip(u,1.36));
    }
  }
}

function pendant(b,y,h) {
  b.lathe(bronze,0,0,y,[[0.047,h],[0.047,0.52],[0.39,0.23],[0.42,0.12]],6);
  b.lathe('goldLight',0,0,y,[[0.35,0.12],[0.29,-0.46],[0,-0.74]],6);
  b.lathe(bronze,0,0,y,[[0.32,-0.43],[0.31,-0.51],[0,-0.8]],6);
}

function portal(b,w,d,r,h,id,returnId) {
  const a=w/2-r, crown=h-4.25, rise=r*0.93, start=crown-rise;
  vault(b,r,start,rise,h,d,true);
  b.box('stone',0,h-0.1,0,w+0.92,0.48,d+0.9);
  b.box(bronze,0,h+0.38,0,w+1.02,0.16,d+1);
  b.box(cream,0,h+0.54,0,w,0.23,d);
  for (const s of sides) {
    b.box('stone',s*(r+a/2),-2,0,a,h+2,d);
    b.box(0xb9a894,s*(r+a/2),-2,0,a+0.09,3.1,d+0.21);
    b.box(bronze,s*(r+a/2),1.08,0,a+0.16,0.16,d+0.28);
    b.wall('tile',[s*(r-0.02),-d/2],[s*(r-0.02),d/2],1.27,start-1.27,d/2,4);
    b.at(0,0,s===1?0:PI,() => {
      const z=d/2;
      b.wall('tile',[-w/2,z+0.11],[w/2,z+0.11],h-2.27,1.94,w/2,1);
      b.box('goldLight',0,h-0.32,z+0.09,w,0.055,0.15);
      for (const t of sides) {
        const x=t*(r+a*0.58), m=a*0.53;
        b.wall('relief',[x-m/2,z+0.04],[x+m/2,z+0.04],1.26,h-3.54);
        b.wall('tile',[t*r,z+0.07],[t*(r+1.15),z+0.07],1.25,start-1.25,0.5,4);
        b.box(bronze,t*(r+1.25),1.25,z+0.04,0.17,start-1.25,0.23);
        b.box(cream,t*(w/2-0.38),1.23,z,0.67,h-1.56,0.8);
      }
      const sw=Math.min(11.4,r*1.35);
      b.box(bronze,0,h-3,z+0.12,sw+0.38,sw/4+0.3,0.28);
      b.sign(s>0?id:returnId,0,h-2.85+sw/8,z+0.29,sw);
    });
  }
  for (const z of d>20 ? [-d*0.34,0,d*0.34] : [0]) {
    b.at(0,z,0,() => pendant(b,crown-3.1,3.2));
    b.floor('lampPool',0,z,12,12,0.185);
  }
}

export function precinct(b) {
  for (const [x,z,w,d,r,h] of gates) b.at(x,z,x>0?-quarter:quarter,() => {
    const side=x>0?'east':'west';
    portal(b,w,d,r,h,Math.abs(x)===82?'haram':side,x===270?'metro':side);
  },0);
  for (const [x,z,len,n,turn] of arcades) b.at(x,z,turn?quarter:0,() => {
    const size=len/n,h=Math.abs(z)===36?6.6:9.55;
    const d=Math.abs(z)===36?5:7;
    b.box(cream,0,h-0.3,0,len+1.64,0.59,d+0.89);
    b.box(bronze,0,h+0.28,0,len+1.82,0.17,d+1);
    b.floor(0xab997e,0,0,len+1.6,d+0.85,h-0.31);
    for (const s of sides) b.wall('tile',[-len/2,d*s*0.51],[len/2,d*s*0.51],h-1,0.68,len/2,0.38);
    for (let i=0;i<=n;i++) {
      const u=size*i-len/2;
      b.box('stone',u,-2.5,0,1.18,h+2.13,1.18);
      b.box(bronze,u,-2.5,0,1.25,3.36,1.25);
      if (i===n) continue;
      b.at(u+size/2,0,0,() => {
        vault(b,(size-1.18)/2,h-3.64,2.52,h-0.31,1.18);
        b.box('light',0,h-0.42,d*0.3,0.62,0.11,0.64);
      });
    }
  },0);
}

export function gateThree(b) {
  b.at(412,-5,-quarter,() => {
    const w=42;
    vault(b,8,7.8,7.2,19,10,true);
    for (const s of sides) {
      b.box('stone',s*9.5,-1,0,3,20,10);
      b.box('stone',s*19,-1,0,4,14,10);
      b.at(14*s,0,0,() => vault(b,3,6.8,3,13,10));
      b.box(cream,16*s,13,0,10.3,0.49,10.8);
      b.at(0,0,s>0?0:PI,() => {
        for (const t of sides) {
          b.wall('tile',[t*8,5.08],[t*9.25,5.08],0,7.8,0.55,3.2);
          b.box(cream,t*10.51,-0.35,5,0.71,19.5,1.42);
          b.wall('relief',[t*17.1,5.02],[t*20.8,5.02],0,12.15);
          b.wall('tile',[t*11,5.05],[t*w/2,5.05],12.18,0.76,5,0.35);
        }
        b.wall('tile',[-11,5.07],[11,5.07],16.8,1.96,9,0.72);
        b.sign(s>0?'three':'metro',0,17.33,5.22,8.6);
      });
    }
    b.box(cream,0,19,0,23,0.77,11);
    b.box('goldLight',0,18.86,0,22.64,0.12,10.86);
    pendant(b,11.8,3.4);
    b.floor('marble',0,0,12,42,0.126,6);
    b.floor('lampPool',0,0,12,12,0.184);
  },0);
}

// The four minarets have stone boots, tapered sheet-metal shafts,
// corbelled galleries and a pair of pear-shaped ornaments above the rail.
function minaret(b) {
  b.box('stone',0,-4,0,10,26,10);
  for (let i=0;i<4;i++) b.at(0,0,i*quarter,() => {
    b.wall('relief',[-4,5.03],[4,5.03],0,20);
    b.wall('tile',[-5,5.06],[5,5.06],19.78,1.2,4,0.5);
  });
  b.box(cream,0,21,0,10.6,0.6,10.6);
  b.gild([[3.9,22],[3.75,23],[3.1,51],[3.11,54],[3.82,56]],24,6);
  b.lathe('tile',0,0,50.7,[[3.17,0],[3.17,1.45]],24);
  b.lathe('goldLight',0,0,50.55,[[3.2,0],[3.2,0.16]],24);
  b.gild([[3.35,54],[4,55.2],[4.1,56.6],[5.3,57.7],[5.45,59.7]],24);
  b.lathe(0xd2a257,0,0,55,[[4,0],[4.75,1.5],[5.8,3.2],[5.82,4.2]],32,1,0.138);
  b.lathe(cream,0,0,59,[[2.6,0],[2.6,7.7]],16);
  b.gild([[5.36,59],[5.39,59.9],[5.02,60.1],[5,62.2]],16);
  for (let i=0;i<12;i++) b.at(0,0,tau*i/12,() => {
    b.box(bronze,1.29,59.5,4.82,0.24,7.16,0.24);
    b.wall('tile',[-1.29,5.08],[1.29,5.08],59.95,2.38,1,1);
    b.quad('gold',[-1.21,64.7,4.82],[0,65.94,4.82],[0,66.59,4.82],[-1.21,66.59,4.82]);
    b.quad('gold',[0,65.94,4.82],[1.21,64.7,4.82],[1.21,66.59,4.82],[0,66.59,4.82]);
    b.wall('light',[-0.4,2.63],[0.4,2.63],62.2,3);
  });
  b.lathe('goldLight',0,0,66.49,[[5.44,0],[5.44,0.25]],24);
  b.gild([[5.48,66.75],[5.5,67.1],[1.7,67.45],[1.54,76.8],[1.78,77.4],[1.71,78.2],
    [0.35,80.8],[0.97,81.7],[1.04,82.4],[0.49,83.8],[0.22,85.3],[0.52,85.8],[0.17,86.6]],20,4);
  b.lathe(bronze,0,0,86,[[0.18,0],[0.13,4.8],[0.01,5]],8);
  b.ball('goldLight',0,90,0,0.27,0.36,0.27,6);
}

function gildedDome(b) {
  b.lathe('stone',0,0,18,[[29,0],[22,14],[18.8,19.1]],40);
  b.lathe(cream,0,0,36.2,[[19.4,0],[20.6,0.68],[20.6,3.86],[17,4]],40);
  b.lathe('tile',0,0,37.28,[[20.68,0],[20.68,2.25]],48);
  b.gild([[16.3,40.1],[16.4,45.3],[16.65,46.4]],48,24);
  for (let i=0;i<40;i++) b.at(0,0,tau*i/40,() => {
    const face=[[0.61,40.25],[0.61,43.32],[0,44.22],[-0.61,43.32],[-0.61,40.25]];
    for (const [j,key] of [bronze,ink].entries()) {
      const p=n=>[face[n][0]*(j?0.83:1.24),face[n][1]-j*0.21,16.49+j*0.05];
      b.quad(key,p(0),p(1),p(3),p(4));
      b.quad(key,p(1),p(2),p(3),p(3));
    }
    b.wall('goldLight',[-0.14,16.6],[0.14,16.6],40.3,2.8);
  });
  b.lathe('tile',0,0,44.92,[[16.83,0],[16.83,1.12]],48);
  b.lathe('goldLight',0,0,46.04,[[16.9,0],[16.9,0.22]],48);
  b.gild([[16.57,46.21],[17.31,48.26],[17.91,50.9],[18.04,53.42],[17.85,56.02],
    [17.21,58.4],[16.15,60.75],[14.58,63.01],[12.6,65.36],[10.27,67.57],
    [7.6,69.96],[4.7,72.05],[2.37,73.64],[0.31,74.77]],64,30);
  b.gild([[0.7,74.1],[1.06,74.98],[0.43,75.9],[1.1,77.1],[1.16,77.9],
    [0.38,80.4],[0.81,81.9],[0.19,84.2],[0.47,84.96],[0.08,85.79],[0.02,89]],16,3);
}

// The roof is not a flat slab. Four barrel vaults lead to a high drum;
// between them the ribbed corner tents turn square bases into round tips.
function roof(b) {
  for (let t=0;t<4;t++) b.at(0,0,t*quarter,() => {
    const point=(i,z,d=0) => {
      const a=i*PI/16;
      return [(16+d)*cos(a),18.6+(10+d)*sin(a),z];
    };
    for (let i=0;i<16;i++) {
      const p=point(i,65), q=point(i+1,65);
      b.quad('stone',p,q,point(i+1,17),point(i,17),1,10);
      b.quad(cream,p,q,[q[0],18.2,65],[p[0],18.2,65]);
      for (let j=0;j<10;j++) {
        const z=64.45-j*4.5;
        b.quad(bronze,point(i,z,0.11),point(i+1,z,0.11),point(i+1,z-0.23,0.11),point(i,z-0.23,0.11));
      }
    }
    b.wall('relief',[-5,65.07],[5,65.07],19,7.16);
    b.at(40,40,0,() => {
      b.box(cream,0,18.4,0,32,1.68,32);
      const profile=[[15,20],[10.5,24],[6.2,29],[3,34],[1,38]];
      const p=(i,[r,y]) => {
        const a=tau*i/16, k=r/(1+(Math.max(Math.abs(cos(a)),Math.abs(sin(a)))-1)*r/15);
        return [k*cos(a),y,k*sin(a)];
      };
      for (let i=0;i<16;i++) for (let j=1;j<profile.length;j++) {
        const a=profile[j-1], c=profile[j], u=p(i,a), v=p(i,c);
        b.quad('stone',u,p(i+1,a),p(i+1,c),v);
        beam(b,0x927c69,u,v,0.2,0.25);
      }
      b.lathe(bronze,0,0,37.87,[[1.1,0],[0.01,0.81]],12);
    });
    b.at(62,62,0,() => minaret(b));
  });
  gildedDome(b);
}

export function blueDome(b,r,h) {
  b.lathe(cream,0,0,h,[[r,0],[r,2.38]],32);
  for (let j=0;j<32;j++) b.at(0,0,j*tau/32,() =>
    b.wall(ink,[-r*0.058,r+0.01],[r*0.058,r+0.01],h+0.3,1.86));
  b.lathe(0x267dc7,0,0,h+2.34,[[r,0],[r*0.81,r*0.13],[r*0.56,r*0.235],
    [r*0.26,r*0.296],[0.1,r*0.317]],32);
  b.lathe(cream,0,0,h+2.14,[[r+0.28,0],[r+0.29,0.34]],32);
}

function portico(b,id) {
  b.box('stone',0,-2,105,52,21,80);
  b.box('stone',0,-1.3,145,58,18,4);
  b.box('stone',0,16.3,146,60.5,3.16,20.2);
  b.box(cream,0,18.88,146,61,0.56,20.6);
  b.box(0x9d8b7a,0,17.83,146,60.7,0.23,20.44);
  b.at(0,109,0,() => blueDome(b,18.5,19));
  for (const s of sides) b.at(26*s,106,-s*quarter,() =>
    b.wall('relief',[-39,0.07],[39,0.07],-0.45,17.1,10,1));
  b.wall('relief',[-29,147.08],[29,147.08],-0.68,15.92,6,1);
  b.sign(id,0,10.8,147.2,12);
  b.floor('tile',0,146,60.4,20,16.27,4);
  for (const x of [-25,-15,-5,5,15,25]) {
    b.box(bronze,x,-1,154,1.9,2,1.9);
    b.box('stone',x,1,154,1.63,14,1.63);
    for (const s of sides) b.box(0x9f805e,x+0.68*s,1.24,154.84,0.06,13.4,0.06);
    b.box(cream,x,14.7,154,1.95,1.1,1.95);
    b.box(cream,x,15.79,154,2.58,0.51,2.58);
  }
  for (const x of [-20,-10,0,10,20]) b.at(x,151,0,() => {
    pendant(b,8.7,7.64);
    b.floor('lampPool',0,0,12,12,0.184);
  });
}

export function shrine(b) {
  b.at(0,0,0,() => {
    b.box('stone',0,-6,0,130,24.6,130);
    for (let j=0;j<4;j++) b.at(0,0,j*quarter,() => {
      b.wall('relief',[-62,65.045],[62,65.045],-1.46,16.5,18,1);
      b.wall('tile',[-62,65.08],[62,65.08],15.14,1.45,40,0.58);
      b.box(cream,0,16.7,65,125,0.59,1.42);
      b.box(0xa78862,0,17.3,65,125,0.28,1.57);
      b.box(cream,0,17.58,65,125,1.03,1.02);
    });
    roof(b);
  },-5);
  for (const s of sides) b.at(0,148*s,s<0?PI:0,() =>
    b.at(0,-148,0,() => portico(b,s<0?'north':'south')),0);
}
