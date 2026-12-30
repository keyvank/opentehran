import { beam } from '../architecture.js';
import { polygon } from '../scenery.js';
import { tau } from '../plaza.js';
import { expo, hall, hallWalls, pair, stands, at } from './goftogu-plan.js';

const { cos, sin, PI } = Math;

// Steel clear-span shed: the footprint tapers to a point south of the
// exhibition aisles, with a projecting east vestibule facing the metro.
function envelope(b) {
  polygon(b,'porcelain',hall,0.091,3);
  polygon(b,'walk',hall,15.2,6);
  for (const [x,z,a,w,door] of hallWalls) b.frame([x,z,a],() => {
    b.box('panel',0,door ? 5.3 : 0,0,w+0.07,door ? 10 : 15.3,0.32);
    b.box('pale',0,14.6,0,w+0.09,0.79,0.64);
    b.box('steel',0,8.94,0,w+0.04,0.28,0.48);
    const n = Math.ceil(w/4.2), d = w/n;
    for (let i = 0; i < n; i++) {
      const u = d*(i+0.5)-w/2;
      b.box('white',u-d/2,door ? 5.3 : 0,0,0.22,door ? 9.4 : 14.7,0.51);
      b.box('goftGlass',u,9.3,0,d-0.18,3.8,0.4);
      b.box('pale',u,11.1,0,d,0.092,0.48);
      if (!door) {
        b.box('goftGlass',u,1,0,d-0.23,4.35,0.39);
        b.box('white',u,4.1,0,d,0.085,0.45);
        if (!(i%2)) beam(b,'white',[u-d/2,0.4,0.48],[u+d/2,8.9,0.48],0.32,0.55);
      }
    }
    if (!door) return;
    for (const s of pair) {
      b.box('sea',s*(w/2+0.14),0,0,0.28,7.4,0.83);
      b.box('light',s*(w/2+0.14),0.18,0.42,0.093,5.24,0.045);
      b.rod('steel',[s*w/2,9.9,0.3],[s*w/2,5.45,3.6],0.08);
    }
    b.box('white',0,5.3,1.8,w+2.6,0.29,4.6);
    b.box('light',0,5.35,4.1,w+2.55,0.097,0.08);
    b.sign('hall',0,7.1,0.3,w+1.4);
    b.sign('show',0,6.6,-0.27,w,PI);
    b.floor('lampPool',0,0,14,13,0.21);
  });
  b.frame(expo,() => {
    // Crown and ribs follow the long axis of the hall.
    const roof = (i,z) => {
      const a = i*PI/14;
      return [-6+22*cos(a),15.08+6.84*sin(a),z];
    };
    for (let i = 0; i < 14; i++) {
      b.quad(i === 6 || i === 7 ? 'goftGlass' : 'pale',
        roof(i,-54),roof(i,9),roof(i+1,9),roof(i+1,-54));
      for (const v of [-54,9])
        b.quad('white',roof(i,v),roof(i+1,v),[-6,15,v],[-6,15,v]);
    }
    for (let z = -54; z < 10; z += 9) {
      for (let i = 0; i < 14; i++) beam(b,'steel',roof(i,z),roof(i+1,z),0.22);
      beam(b,'white',[-29,11.6,z],[16,11.6,z],0.37);
      for (let i = 0; i < 10; i++) {
        const x = -29+i*4.5;
        beam(b,'pale',[x,i%2 ? 11.6 : 15,z],[x+4.5,i%2 ? 15 : 11.6,z],0.18);
        b.box('light',x+2.2,11.38,z,2.1,0.091,0.28);
      }
    }
    for (const [x,z,l] of [[-13.6,-16,84],[3,-24,67],[-4,-30,65]]) {
      b.floor('goftCarpet',x,z,3.6,l,0.117,2);
      for (const s of pair) b.floor('ivory',x+s*1.65,z,0.06,l,0.135);
    }
    b.floor('goftCarpet',-1,-23,41,4,0.13,3);
    b.floor('goftCarpet',-4,9,38,5.7,0.129,3);
    b.floor('goftCarpet',1,-5,12,16,0.128,3);
    b.floor('goftCarpet',-3,24,3,33,0.117,2);
    b.floor('goftCarpet',2,45,3,17,0.115,2);
  });
  // The actual north-east, south-west and east door centres are also the
  // carpet starts. Clip the long red aisle at the irregular south return.
  for (const [x,z,a,w,door] of hallWalls) if (door) {
    b.frame([x,z,a],() => {
      b.floor('goftCarpet',0,-2.5,w-1,15,0.144,2);
      for (const s of pair) {
        b.pot(s*(w/2+1.1),1.6,s<0?2:1,0.02,1.9);
        b.pot(s*(w/2+2.3),1.8,s<0?4:0,0.02,1.41);
      }
    });
  }
}

function stall(b,x,z,index) {
  const id = index%6, dir = x<0 ? -PI/2 : PI/2;
  const key = ['roses','tulip','citrus','plant','herbs','iris'][id];
  const colour = ['wine','gold','moss','spruce','plum','blue'][id];
  b.frame([x,z,dir],() => {
    b.box('white',0,0.13,0,7.8,0.39,5.99);
    b.box(colour,0,0.5,-2.86,7.78,3.22,0.24);
    for (const s of pair) {
      b.box('wood',s*3.78,0.48,0,0.16,2.76,5.8);
      b.box('light',s*3.78,3.17,0,0.19,0.05,5.9);
    }
    b.box(colour,0,3.21,2.74,7.8,0.34,0.43);
    b.sign(key,0,3.39,2.97,4.68);
    for (let i = 0; i < 8; i++) {
      b.box(i%2 ? 'ivory' : colour,(i-3.5)*0.966,3.59,0,0.93,0.13,5.95);
      b.box('white',(i-3.5)*0.91,0.5,-0.32,0.85,0.87,4.48);
      if (id === 2) {
        const u = (i-3.5)*0.87;
        b.rod('earth',[u,1.38,0],[u,2.44,0],0.044);
        b.lathe('green',u,0,2.3,[[0,-0.5],[0.44,-0.13],[0.39,0.37],[0,0.63]],7);
        b.disc('gold',u,0.41,2.26,0.095,0.095,0.14,6);
      } else {
        for (let j = 0; j < 5; j++) b.tuft((i-3.5)*0.88,j*0.8-1.6,
          [2,j%2 ? 6 : 0,7,7,4,3][id],0.84+0.25*sin(i+j),1.32,i);
      }
    }
    for (let i = -3; i <= 3; i++) b.pot(i,2.43,(id+2*i+8)%8,0.52,0.76);
    b.floor('lampPool',0,3.4,11,8,0.211);
  });
}

// A wirework peacock planted with concentric rings of contrasting flowers.
// The tilted tail stands clear of the north/south aisle behind the island.
function peacock(b) {
  b.disc('ivory',-4,-5,0.13,5.1,5.1,0.29,36);
  b.disc('green',-4,-5,0.42,4.86,4.86,0.16,36);
  for (let i = 0; i < 14; i++) {
    const r = 1.4 + i*0.248, n = Math.ceil(r*(b.low ? 9 : 13));
    for (let k = 0; k < n; k++) {
      const t = tau*k/n+i*0.2;
      b.tuft(-4+r*cos(t),-5+r*sin(t),[0,2,4,1,6][(i+Math.floor(t*2.7))%5],0.48,0.52,t);
    }
  }
  for (let i = -9; i <= 9; i++) {
    const a = i*0.162, s = sin(a), c = cos(a);
    const p = (r,u=0) => [-4+s*r+c*u,1.41+r*c-s*u,-5-r*0.34];
    b.quad(i%2 ? 'spruce':'sea',p(0.13,-0.06),p(4.44,-0.42),p(4.44,0.42),p(0.13,0.06));
    b.rod('lime',p(0.1),p(4.39),0.047,0.014,5);
    for (let j = 0; j < 3; j++) {
      const pt = (t) => {
        const v = p(3.84+(0.64-j*0.16)*cos(t),(0.37-j*0.08)*sin(t));
        v[2] += 0.065+j*0.025;
        return v;
      };
      for (let k = 0; k < 10; k++) {
        const v = p(3.84); v[2] += 0.065+j*0.025;
        b.quad(['gold','jade','blue'][j],pt(k*tau/10),pt((k+1)*tau/10),v,v);
      }
    }
    for (let j = 0; j < 6; j++) {
      const [x,y,z] = p(2+j*0.37);
      b.tuft(x,z+0.15,j < 2 ? 7 : j < 4 ? 1 : 3,0.42,y-0.21,a);
    }
  }
  b.ball('sea',-4,1.64,-4.55,1.36,0.98,1.2);
  b.rod('blue',[-4,1.51,-3.93],[-3.72,2.99,-3.4],0.64,0.33,12);
  b.rod('blue',[-3.72,2.96,-3.4],[-4.08,3.88,-3.15],0.34,0.26,12);
  b.ball('sea',-4.1,3.96,-3.13,0.43,0.4,0.49);
  b.rod('gold',[-4.31,3.92,-2.86],[-4.7,3.84,-2.51],0.17,0.012,8);
  for (const s of pair) {
    b.ball('ivory',-4.1+s*0.26,4.02,-2.78,0.092);
    b.ball('iron',-4.1+s*0.25,4.03,-2.708,0.05);
    b.ball('patina',-4+s*0.99,1.81,-4.43,0.54,0.59,1.22);
    for (let j = 0; j < 2; j++) {
      b.rod('gold',[-4.1,4.19,-3.17],[-4.06+s*(0.14+0.18*j),4.79,-3.16],0.019);
      b.ball('jade',-4.06+s*(0.14+0.18*j),4.79,-3.16,0.084);
    }
  }
  b.sign('show',-4,7.14,-7.7,9.5);
  for (const s of pair) b.rod('steel',[-4+4.59*s,7.6,-7.7],[-4+4.59*s,15.4,-7.7],0.028);
}

export function exhibition(b) {
  envelope(b);
  b.frame(expo,() => {
    stands.forEach(([x,z],i) => stall(b,x,z,i));
    peacock(b);
    for (const s of pair) {
      const x = -5+s*6.5;
      b.box('brass',x,0.11,-38,5,0.17,17);
      for (let i = 0; i < 5; i++) {
        b.bed(x,-44.5+i*3.25,2.26,1.58,(i+(s>0?1:0))%6,0,1.29);
        b.pot(x,-44.5+i*3.25,6-i,0.32,1.6);
      }
      for (let i = 0; i < 8; i++) b.tuft(x+2*s,-45+i*2,4,0.81,0.29,i);
    }
  });
  // Short walk from the verge opposite the hall to the southern roundel.
  b.walk([[-1659,-3678],[-1646,-3676],[-1638,-3688]],3.5);
  b.board('gardens',-1640,-3683,-0.7);
  b.board('show',-1659,-3685,-1.92,4.7);
  for (let i = 0; i < 5; i++) {
    b.bed(-1649+i*5,-3691-i*5,1.8,3.1,i,0.83);
    b.tree(-1644+i*6,-3669-i*6,7.3+2*sin(i),'cypress');
  }
  const [x,z] = at(expo,-5,-43);
  b.floor('lampPool',x,z,17,17,0.207);
}
