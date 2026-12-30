import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { bunkers } from './tochal-plan.js';
import { Works, gable } from './tochal-works.js';

const sides = [-1,1];
// Health Road, from the end of the car park round the valley hairpin.
const walk = [
  [83,-12708],[102,-12717],[120,-12729],[130,-12743],[133,-12759],
  [131,-12776],[124,-12795],[122,-12810],[121,-12822],[123,-12834],
  [126,-12846],[130,-12858],[145,-12882],[154,-12894],[163,-12908],
  [168,-12918],[173,-12929],[180,-12948],[182,-12959],[184,-12972],
  [185,-13024],[190,-13083],[192,-13114],[190,-13144],[181,-13170],
  [165,-13195],[146,-13216],[125,-13236],[109,-13247],[91,-13256],
  [48,-13276],[33,-13290],[20,-13306],[6,-13322],[0,-13330],
  [-6,-13338],[-8,-13351],[-8,-13373],[-2,-13428],[-1,-13455],
  [-2,-13482],[-6,-13556],[-12,-13583],[-20,-13610],[-30,-13637],
  [-33,-13650],[-32,-13659],[-28,-13667],[-22,-13673],[-14,-13677],
  [-5,-13678],[4,-13677],[11,-13672],[58,-13614],[88,-13555],
  [136,-13514],[184,-13505],[214,-13495],[242,-13441],[256,-13432],
  [285,-13419],[343,-13417],[377,-13396],[388,-13351],[410,-13310],
  [445,-13297],[470,-13288],[534,-13279],
];
function promenade(add) {
  const runs = [];
  let distance = 0, next = 34, lamp = 0;
  for (let i=1;i<walk.length;i++) {
    const [x,z] = walk[i-1], [a,c] = walk[i];
    const len = Math.hypot(a-x,c-z), angle = Math.atan2(a-x,z-c);
    const lamps = [];
    while (next < distance+len) {
      lamps.push([next-distance,lamp++]);
      next += 22;
    }
    distance += len;
    // Collect consecutive runs together for the streaming batches.
    runs.push(b => {
      b.frame(x,z,angle);
      b.pave('walk',0,-len/2,7.15,len+1.42,0.072,3.8);
      for (const s of sides) {
        b.pave('pavers',s*3,-len/2,1.05,len+1.36,0.081,2.4);
        b.pave('yellow',s*2.39,-len/2,0.087,len+0.38,0.09);
      }
      for (const [t,n] of lamps) {
        const side = n%2 ? 1 : -1;
        if (i===2 || i>=46 && i<=52 || i===66) continue;
        b.pole(3.21*side,-t,3.6);
        if (i>4 && i<62 && i!==12 && i!==17 && i!==37 && i!==41) {
          if (n%3===0) b.fir(side*5.15,-t,3.8+1.2*Math.sin(n));
          if (n%4===0) b.board(i>40 ? 'lift':'trail',-side*3.1,-t,1.9,1,1.55);
        }
      }
      // Handrails are broken at junctions and rest bays.
      if (len>15 && (i>=19 && i<=32 || i>=53 && i<=57))
        b.rail(i<33 ? 3.48:-3.48,-1,i<33 ? 3.48:-3.48,-len+1);
    });
  }
  for (let i=1;i<walk.length;i+=9) {
    const piece = walk.slice(i,i+9), segments = runs.slice(i-1,i+8);
    const [x,z] = piece[Math.floor(piece.length/2)];
    add(x,z,300,b => { for (const segment of segments) segment(b); });
  }
}

function archway(b,w,h,key) {
  // Two offset folded crests, tied together with an exposed steel truss.
  for (const s of sides) {
    const x = w*s;
    b.post('granite',x,0,h*0.62,0.94,1.34);
    b.post('marine',x,0,h,0.63,0.79);
    for (const t of sides) {
      const z = t*0.82;
      b.rod('steel',[x,b.y(x,0)-0.25,z],[x*0.79,h,z],0.19,0.115);
      beam(b,t===1 ? 'scarlet':'marine',[x*1.14,h-0.7,z],[-s*w*0.28,h+3.1,z],0.48,0.48);
      beam(b,'ivory',[x*1.14,h-0.37,z],[-s*w*0.28,h+3.43,z],0.53,0.15);
      beam(b,'steel',[-s*w*0.28,h+3.1,z],[-s*w*0.6,h+0.66,z],0.24);
    }
    b.box('glow',x,h*0.63,0.44,0.084,h*0.37,0.075);
    b.pave('lampPool',x,0,10,10,0.171);
  }
  b.box('beam',0,h-0.32,0,w*2+1,0.54,1.5);
  b.box('glow',0,h-0.36,0,w*1.82,0.06,0.16);
  b.sign(key,0,h+0.48,1.14,Math.min(w*1.82,11.3));
}
function gate(b) {
  b.frame(-111.55,-12598.25,0.74);
  archway(b,15.95,6.7,'entry');
  b.frame(-114.5,-12600.2,0.74);
  b.post('granite',0,0,3.45,4.2,4.3);
  b.box('window',0,1.18,0,4.32,1.74,4.39);
  for (let i=-2;i<=2;i++) b.box('steel',i,1.11,2.24,0.08,1.87,0.11);
  b.box('marine',0,3.24,0,4.94,0.42,4.98);
  b.sign('parking',0,3.38,2.55,3.92);
  b.frame(103,-12717,1.01);
  archway(b,3.83,4.18,'trail');
  for (const s of sides) b.fir(-6.3,-4+s*5,5+s);
  // The barrel-roofed rest buildings beside the approach.
  for (const [x,z,a,w,d] of [[117,-12712,Math.PI-0.52,10.94,3.8],[140,-12736,Math.PI/2,4.6,3.75]]) {
    b.frame(x,z,a);
    b.post('timber',0,0,3.2,w*2,d*2);
    for (let i=-w+1;i<w;i+=2) {
      b.box('window',i,1.11,d,1.76,1.91,0.14);
      b.box('steel',i,2.3,d+0.07,1.8,0.082,0.12);
    }
    for (let j=0;j<12;j++) {
      const p = (t,u) => [u,3.2+2.35*Math.sin(t*Math.PI/12),Math.cos(t*Math.PI/12)*(d+0.2)];
      const u = w+0.2;
      b.quad('steel',p(j,-u),p(j,u),p(j+1,u),p(j+1,-u));
      for (const side of sides) b.quad('marine',p(j,side*w),p(j+1,side*w),[side*w,3,0],[side*w,3,0]);
      for (let k=-w;k<w+0.2;k+=2.2) b.rod('iron',p(j,k),p(j+1,k),0.052,0.052,4);
    }
    b.sign('rest',0,3.28,d+0.3,5);
  }
}

function benches(b,x,z,side = 1) {
  const y = b.y(x,z);
  for (const t of sides) b.post('iron',x+t*0.86,z,y+0.58,0.098,0.38);
  for (let j=-1;j<2;j++) b.box('cedar',x,y+0.54,z+j*0.16,2.26,0.085,0.132);
  for (const t of sides) b.post('iron',x+t*0.88,z-side*0.24,y+1.01,0.07);
  for (const h of [0.83,1]) b.box('cedar',x,y+h,z-side*0.24,2.26,0.14,0.052);
}
function stops(b) {
  for (const [x,z,a,n] of [[154.5,-12879,0.57,4],[192,-12935,0,8]]) {
    b.frame(x,z,a);
    for (let i=0;i<n;i++) {
      const v = (i-(n-1)*0.5)*(n===4 ? 2.45 : 3);
      const y = b.y(0,v);
      b.post('granite',0,v,y+0.52,3,2.24);
      b.post('timber',1,v,y+3.33,0.12,2.12);
      b.box(i%2 ? 'marine':'scarlet',0,y+3.23,v,3.55,0.27,2.36);
      for (const s of sides) b.post('timber',-1.29,v+s,y+3.25,0.085);
      b.box('glow',0,y+3.12,v,1.25,0.06,0.1);
      b.pave('lampPool',0,v,6,6,0.167);
    }
  }
  b.frame(183,-13014);
  b.board('valley',-2.7,0,3);
  for (let i=0;i<5;i++) b.fir(-5,-5*i,3+Math.sin(i));
}

function scope(b,x,z) {
  const y = b.y(x,z);
  b.disc('beam',x,z,y-0.06,0.33,0.33,0.29);
  b.rod('steel',[x,y+0.2,z],[x,y+1.34,z],0.093,0.083);
  b.box('marine',x,y+1.26,z,0.41,0.29,0.23);
  for (const s of sides) {
    const p = t => [x+s*0.128,y+1.51-t*0.16,z+t];
    b.rod('iron',p(-0.25),p(-0.13),0.065);
    b.rod('steel',p(-0.14),p(0.32),0.089,0.124,10);
    b.rod('mirror',p(0.315),p(0.321),0.111,0,10);
  }
}
function panorama(b) {
  b.frame(771,-13094);
  b.pave('pavers',0,0,28.5,12.6,0.11,3.6);
  b.pave('porcelain',0,1,25,8,0.116,2.8);
  // Inlaid brass wind rose has a sightline south between the binoculars.
  for (let i=0;i<16;i++) {
    const a = i*Math.PI/8;
    const p = (t,r) => [r*Math.cos(t),0.134,r*Math.sin(t)];
    b.under.quad(i%2 ? 'teal':'bronze',b.point(p(a-0.19,1.05),true),
      b.point(p(a,i%2 ? 1.92:2.86),true),b.point(p(a+0.19,1.05),true),[771,0.134,-13094]);
  }
  b.rail(-14,6,14,6);
  for (const s of sides) {
    b.rail(s*14,-2,s*14,6);
    b.pole(s*12.7,4.8,4.8);
    b.fir(s*14,-3,4.8);
    benches(b,s*8,-2.8);
    scope(b,s*3.2,4.62);
    const x = s*5.55;
    for (const z of [-1,1]) {
      b.post('timber',x,z,4.42,0.23);
      b.rod('cedar',[x,2.92,z],[x-s*1.4,4.32,z],0.117);
    }
  }
  for (let i=-12;i<=12;i++) b.box('cedar',i*0.51,4.56,0,0.17,0.17,3.3);
  for (const z of [-1,1]) b.box('timber',0,4.26,z,12.8,0.31,0.22);
  b.sign('bam',0,4.33,-1.69,6.53,-1);
  for (let i=-5;i<=5;i++) {
    const y = 3.56+0.02*i*i;
    b.rod('iron',[i,4.45,1],[i,y,1],0.018,0.018,4);
    b.disc('glow',i,1,y,0.09,0.09,0.16,6);
  }
  b.pave('lampPool',0,0,13,13,0.17);
}
function lookout(b) {
  b.frame(-23,-13512,0.53);
  b.pave('pavers',0,0,11.5,12,0.105,3);
  b.rail(4.5,-5,4.5,5);
  for (const s of sides) {
    b.pole(3.7,4.7*s);
    b.fir(-4.8,5.6*s,5);
    scope(b,3.45,2.5*s);
    benches(b,-1,4.8*s,-s);
  }
  b.board('valley',0,4,4,-1);
  b.flagpole(-1.5,-3.8,6.7,2);
}

function paintball(b) {
  b.frame(-25,-13380,-0.76);
  b.post('pine',0,0,4.9,20,8);
  gable(b,10.66,4.48,4.85,1.65,'marine');
  b.sign('paint',0,4.33,4.57,8.52);
  for (const s of sides) b.box('window',6.5*s,1.3,4,4.2,1.82,0.18);
  b.frame(-21,-13351,0.27);
  b.post('timber',0,0,3.8,4,12);
  for (let i=-4;i<=4;i+=2) b.box('window',2,1.2,i,0.25,1.7,1.72);
  b.box('pine',0,3.8,0,4.62,0.25,12.8);
  b.frame(-27,-13362);
  b.pave('grass',0,0,26,34,0.085,4);
  for (const [x,z,u,v] of [[12,-18,12,-5],[12,1,12,18],[12,18,-14,18]]) {
    b.rail(x,z,u,v,1.5);
    const p = (t,h) => {
      const a = x+(u-x)*t, c = z+(v-z)*t;
      return [a,b.y(a,c)+h,c];
    };
    for (let i=0;i<10;i++) {
      const l = i/10, r = l+0.1;
      b.rod('iron',p(l,1),p(l,4.7),0.049,0.049,4);
      b.rod('iron',p(l,4.6),p(r,4.6),0.039,0.039,4);
      b.quad(i%2 ? 'amber':'scarlet',p(l,4.58),p(r,4.58),p((l+r)/2,4),p((l+r)/2,4));
    }
  }
  bunkers.forEach(([x,z],i) => {
    b.frame(x,z);
    const key = i%2 ? 'scarlet':'marine';
    if (i%3===1) {
      for (let j=0;j<5;j++) b.disc(j===2 ? key:'rope',0,0,j*0.34-0.12,0.84,0.84,0.32,10);
    } else {
      b.lathe(key,0,0,-0.36,[[1.04,0],[1.04,0.76],[0.69,2.3],[0.35,2.57],[0,2.57]],9);
      b.disc('ivory',0,0,0.65,1,1,0.2);
    }
  });
  b.frame(-14,-13365, -Math.PI/2);
  b.board('paint',0,0,4.6);
}

function coffee(b) {
  b.frame(239,-13420,0.34);
  b.post('bark',0,0,5.05,14.4,8);
  b.box('cedar',0,4.8,0,15,0.69,8.65);
  for (let x=-6;x<=6;x+=2) {
    const y = b.y(x,-4);
    b.box('window',x,y+0.54,-4,1.79,4-y,0.17);
    b.box('sand',x,y+0.5,-4.18,1.98,0.12,0.41);
  }
  b.sign('coffee',0,5.14,-4.46,6.82,-1);
  for (let i=-10;i<10;i++) {
    const x = i*0.73;
    const p = (u,v) => [x+u,4.28-v*0.63,-4.15-v*2.11];
    const key = i%2 ? 'ivory':'timber';
    b.quad(key,p(0,0),p(0.73,0),p(0.73,1),p(0,1));
    b.box(key,x+0.365,3.4,-6.26,0.73,0.26,0.06);
  }
  b.pave('pavers',0,-7.75,16,7.5,0.107,3);
  for (const x of [-5.6,-2.9,2.9,5.6]) {
    const y = b.y(x,-7.65);
    b.post('beam',x,-7.65,y+0.94,0.12);
    b.disc('cedar',x,-7.65,y+0.92,0.64,0.64,0.07);
    b.disc('ivory',x,-7.65,y+1,0.078,0.078,0.17,8);
    b.disc('bark',x,-7.65,y+1.17,0.069,0.069,0.012,8);
    for (const s of sides) {
      const v = -7.65+s*0.91;
      b.post('iron',x,v,b.y(x,v)+0.56,0.12);
      b.disc('sand',x,v,b.y(x,v)+0.55,0.31,0.31,0.083,8);
    }
  }
  b.pave('lampPool',0,-6,16,13,0.156);
}

function zipline(b,root,pal) {
  const p = (t,offset = 0) => [212-237*t,
    (height(212,-13411)+10.6)*(1-t)+(height(-25,-13332)+5.7)*t-24*t*(1-t),-13411+79*t+offset];
  for (const end of [0,1]) {
    const [x,y,z] = p(end);
    b.frame(x,z);
    const h = y-b.base;
    for (const s of sides) for (const t of sides) {
      b.post('scarlet',s*2.34,t*2.3,h+0.37,0.21);
      if (s===1 || t===1) {
        b.rod('steel',[s*2.34,0,t*2.3],[-s*2.34,h-3,t*2.3],0.081);
        b.rod('steel',[s*2.34,0,t*2.3],[s*2.34,h-3,-t*2.3],0.081);
      }
    }
    for (const v of [h-3.1,h+0.28]) b.box('amber',0,v,0,5.56,0.29,5.45);
    b.sign('zip',0,h-2.83,-2.82,5.64,-1);
    b.pave('pavers',0,0,7,7,0.12,2);
    for (let i=0;i<Math.floor((h-3)/0.38);i++) b.box('steel',2.52,0.2+i*0.38,0,0.08,0.07,1.16);
    for (const i of sides) b.post('iron',2.52,0.57*i,h-1.96,0.08);
  }
  b.frame(0,0,0,0);
  for (const s of sides) for (let i=0;i<32;i++)
    b.rod('rope',p(i/32,s),p((i+1)/32,s),0.035,0.035,4);
  const t = new Works();
  t.box('amber',0,-0.07,0,0.36,0.16,0.13);
  for (const s of sides) {
    t.rod('iron',[0,0,0],[0,-1.46,s*0.2],0.022);
    t.rod('slate',[0,-1.46,s*0.12],[-0.59,-1.64,s*0.16],0.107);
    t.rod('slate',[-0.59,-1.64,s*0.16],[-0.81,-2.02,s*0.18],0.083);
    t.rod('scarlet',[0.18,-1.03,s*0.2],[0,-0.58,s*0.065],0.077);
  }
  t.rod('scarlet',[0,-1.51,0],[0.21,-1,0],0.23,0.2,7);
  t.ball('amber',0.2,-0.83,0,0.167);
  t.finish(root,pal);
  const rider = root.children.at(-1);
  return (_,__,time) => {
    rider.position.set(...p((time%24000)/24000,1));
    return true;
  };
}

function coaster(b,root,pal) {
  // Rail centreline on the mapped sled hill, with a bridge over the access
  // road. Use a single spline for the twin runners, cross ties and cars.
  const points = [[545,-13290,2],[545,-13318,6],[541,-13429,3],[531,-13450,3],
    [511,-13448,2],[501,-13432,2],[524,-13415,3],[512,-13396,3],
    [486,-13408,3],[475,-13393,3],[498,-13367,3],[481,-13359,3],
    [475,-13342,5],[514,-13324,7],[521,-13308,7],[537,-13288,2]];
  const track = new T.CatmullRomCurve3(points.map(([x,z,h]) => new T.Vector3(x,height(x,z)+h,z)),true);
  const n = 240;
  const p = (i,r) => {
    const t = (i%n)/n, u = track.getPointAt(t), v = track.getTangentAt(t);
    const m = r/Math.hypot(v.x,v.z);
    return [u.x+v.z*m,u.y,u.z-v.x*m];
  };
  for (let i=0;i<n;i++) {
    for (const s of sides) b.rod('steel',p(i,s*0.47),p(i+1,s*0.47),0.084,0.084,5);
    beam(b,'beam',p(i,-0.58),p(i,0.58),0.106);
    const [x,y,z] = p(i,0);
    if (i%4===0 && z<-13324 && Math.abs(x-539)>4) {
      const h = height(x,z);
      b.rod('iron',[x,h-0.22,z],[x,y,z],0.14);
      for (const s of sides) b.rod('iron',[x,h,z],[x+s*0.51,y,z],0.067);
    }
  }
  for (const [x,w] of [[552,3.56],[530,3.55]]) {
    b.frame(x,-13290);
    b.post('scarlet',0,0,4.42,w*2,10);
    b.box('window',0,1.1,5,5.9,1.98,0.13);
    b.box('beam',0,4.42,0,w*2+0.64,0.36,10.95);
  }
  b.frame(541,-13290);
  b.box('beam',0,4.31,0,19.5,0.36,7.86);
  b.sign('sled',0,4.82,4.12,9.12);
  const cart = new Works();
  cart.box('scarlet',0,0.1,0,0.93,0.37,1.85);
  cart.box('amber',0,0.43,0,0.84,0.16,1.62);
  cart.box('beam',0,0.59,-0.42,0.7,0.48,0.22);
  for (const s of sides) cart.box('rope',s*0.41,0.028,0,0.14,0.21,1.64);
  const cars = new T.InstancedMesh(cart.geometry(Object.keys(cart.parts),true),pal.body,6);
  cars.frustumCulled = false;
  root.add(cars);
  const obj = new T.Object3D();
  return (_,__,time) => {
    for (let i=0;i<6;i++) {
      const t = (time/75000+i/6)%1;
      obj.position.copy(track.getPointAt(t));
      obj.lookAt(track.getPointAt((t+0.002)%1));
      obj.updateMatrix();
      cars.setMatrixAt(i,obj.matrix);
    }
    cars.instanceMatrix.needsUpdate = true;
    return true;
  };
}

function cinema(b) {
  b.frame(504,-13296,0.12);
  b.post('night',0,0,6.5,18,7.8);
  b.box('bubble',0,1.33,4,17.4,3.9,0.21);
  for (const s of sides) for (let j=0;j<4;j++) {
    const x = s*(5.3+j);
    b.rod(j%2 ? 'skyLight':'plum',[x,0,4.1],[x-s*1.2,6.42,4.1],0.17,0.17,5);
  }
  b.box('window',0,0,4,5.4,3.6,0.32);
  b.box('plum',0,3.84,4.5,11,0.36,2.36);
  b.sign('movie',0,5.03,5.75,8);
  for (let i=-10;i<=10;i++) b.box('glow',i*0.51,3.87,5.72,0.12,0.12,0.12);
  b.pave('porcelain',0,6,18,5,0.116,3);
  b.pave('lampPool',0,6,12,10,0.16);
}

export function foothills(add) {
  promenade(add);
  add(0,-12672,351,gate);
  add(172,-12946,288,stops);
  add(-25,-13360,212,paintball);
  add(-23,-13512,240,lookout);
  add(95,-13372,323,zipline);
  add(239,-13420,191,coffee);
  add(771,-13094,244,panorama);
  add(519,-13376,315,coaster);
  add(504,-13296,204,cinema);
}
