import { ramparts, ruin, keep } from './rey-plan.js';
import { springGarden, rashkanPark } from './rey-parks.js';
import { PI, sides, tau, cos, sin, noise, cream, wood, iron, ink } from './rey-craft.js';

// Brick cells are folded physically into the head of each flute, rather
// than a printed band. Two upper cells spring from the lower one.
function squinch(b,t,y,z,r,h,d) {
  b.at(0,0,t,() => {
    const root = [0,y,z-d], underside = [0,y+h*0.7,z-d*0.68];
    const arch = (i,w) => {
      const a=i/6*PI;
      return [(r+w)*cos(a),y+(h+w)*(0.55+0.45*sin(a)),z];
    };
    for (let i=0;i<6;i++) {
      const p=arch(i,0), q=arch(i+1,0);
      b.quad('old',p,q,underside,underside);
      b.quad('brick',p,q,arch(i+1,0.07),arch(i,0.07));
    }
    b.quad('russet',root,arch(0,0),underside,arch(6,0));
    for (const i of [0,6]) b.quad('brick',root,arch(i,0),arch(i,0.07),root);
  });
}
export function tower(b) {
  b.floor('lawn',0,0,29,76,0.07,5);
  b.floor('pave',0,0,3.8,93,0.12,2.1);
  b.oval('pave',0,0,10.6,10.6,0.135,2.1);
  b.path([[-20,38],[0,38],[19,38]],3.2,'trail',0.114);
  for (const s of sides) {
    b.path([[s*12,-36],[s*12,36]],2.3);
    b.box('brick',s*9,0,37,13,2.15,1.3);
    b.box('russet',s*9,2.15,37,13,0.15,1.55);
    for (const n of sides) {
      b.flowers(s*2.7,n*22,0.86,18);
      b.flowers(s*7,n*12,5,0.75);
      for (let j=0;j<4;j++) {
        b.tree(s*(7+j%2),n*(15+5.9*j),7.3+2.6*noise(n+s+j));
        if (j%2) b.lamp(s*3.4,n*(14+5.7*j),2.3);
      }
      b.tree(14*s,n*7,10,'plane');
    }
  }
  b.arch(0,37,2.5,2.4,2.12,0.67,1.6,'brick','russet',5.9);
  b.box('russet',0,5.87,37,6.65,0.2,1.91);
  b.sign(0,5.43,37.82,3.1,'برج طغرل','Toghrol Tower');
  b.post(-3.85,13,3.45,'برج طغرل • ری','Toghrol Tower  ·  24 folds');
  b.box('sand',11,0,8,1.55,0.46,2.55);
  b.box(ink,11,0.46,8,1.35,0.11,2.31);
  b.post(11,6.4,2.3,'محیط طباطبایی','Mohit Tabatabai');
  b.at(0,0,0,() => {
    const p=(i,r,h) => [r*sin(i*PI/24),h,r*cos(i*PI/24)];
    for (let i=0;i<48;i++) {
      const portal = (i+2)%24 < 4;
      const r = i%2 ? 8.16 : 7.18, t = i%2 ? 7.18 : 8.16;
      const y = portal ? 6.4 : -0.5;
      b.quad('brick',p(i,r,y),p(i+1,t,y),p(i+1,t,16.3),p(i,r,16.3));
      b.quad('brick',p(i,5.45,y),p(i+1,5.45,y),p(i+1,5.45,19.93),p(i,5.45,19.93));
      b.quad('old',p(i,r,16.3),p(i+1,t,16.3),p(i+1,7.85,18.3),p(i,7.85,18.3));
      if (!portal)
        b.quad('old',p(i,r+0.05,0),p(i+1,t+0.05,0),p(i+1,t+0.05,0.57),p(i,r+0.05,0.57));
      if (i%2) squinch(b,-i*PI/24,15.8,8.03,0.86,1.34,0.8);
      squinch(b,-(i+0.5)*PI/24,16.97,8.17,0.48,1.16,0.53);
      if (i%2===0) b.at(0,0,i*PI/24,() => {
        // Dark square putlog holes in the otherwise austere inner cylinder.
        for (let j=0;j<10;j++) if (i%24 || j>2)
          b.wall(0x543b2b,[-0.077,5.41],[0.077,5.41],1.7+j*1.83,0.147);
      });
    }
    b.lathe('brick',0,0,0,[[8.12,18.02],[8.18,18.23],[8.22,18.26],[8.22,19.93],
      [5.45,19.93]],72);
    for (const y of [18.3,18.93,19.72])
      b.lathe('russet',0,0,y,[[8.2,0],[8.34,0.08],[8.34,0.2],[8.2,0.23]],72);
    for (let i=0;i<144;i++) b.at(0,0,i*tau/144,() => {
      b.quad('old',[0,18.54,8.26],[0.17,18.7,8.26],[0,18.89,8.26],[-0.17,18.7,8.26]);
    });
    for (const angle of [0,PI]) b.at(0,0,angle,() => {
      for (const s of sides) {
        b.box('brick',1.68*s,-0.5,6.82,1.08,6.9,3.13);
        b.box('old',2.08*s,-0.5,8.44,0.25,7,0.22);
        b.box(wood,s*1.08,0.13,7.22,0.12,2.42,1.16);
        for (const y of [0.42,1.87,2.38]) b.box(iron,s*1.015,y,7.22,0.05,0.089,1.15);
      }
      b.arch(0,6.66,1.16,2.51,1.78,0.38,2.77,'brick','russet',6.42);
      b.arch(0,8.23,1.22,2.49,2.32,0.29,0.4,'russet','brick',6.4);
      b.box('brick',0,6.35,8.13,4.41,0.3,0.83);
      b.box('old',0,5.09,8.46,3.54,1.08,0.14);
      b.sign(0,5.62,8.55,3.13,'برج طغرل','Ray  •  ری','#e7d4b8','#714632');
    });
  },true);
}

// The three fields of the relief are modelled in shallow positive relief.
// Faces, coats, sashes, crowns and thrones share a limestone palette.
function courtier(b,x,y,scale,king=false) {
  const face=0xeed4b3, body=king?0xe8c5a0:0xc9a389, shade=0x8e6954;
  const q=(k,u,v,w,h,d=0.1,z=0.29) =>
    b.box(k,x+u*scale,y+v*scale,z,w*scale,h*scale,d);
  for (const s of sides) {
    q(shade,0.079*s,0,0.112,0.21);
    q(body,0.18*s,0.29,0.074,0.27,0.12);
  }
  q(body,0,0.14,0.34,0.45,0.13);
  q(shade,0,0.32,0.36,0.039,0.09,0.37);
  q(face,0,0.61,0.185,0.17,0.2,0.33);
  q(shade,0,0.76,king?0.25:0.19,king?0.19:0.112,0.17,0.33);
  q(body,0,0.858,0.19,0.02,0.2,0.34);
  b.quad(shade,[x-scale*0.11,y+scale*0.677,0.44],[x+scale*0.1,y+scale*0.662,0.44],
    [x+scale*0.045,y+scale*0.39,0.45],[x-scale*0.058,y+scale*0.47,0.45]);
  if (king) {
    for (let i=-1;i<2;i++) q(face,i*0.1,0.94,0.045,i?0.065:0.12,0.16,0.35);
    q(shade,0.255,0.18,0.027,0.55,0.08,0.42);
    q(face,0.255,0.7,0.083,0.08,0.08,0.42);
  }
}
export function spring(b) {
  springGarden(b);
  b.oval('trail',0,2,24,13.2,0.08);
  b.path([[-39,8],[-23,13],[-12,10],[4,10],[19,8],[29,3]],3.9);
  b.path([[-25,12],[-29,3],[-30,-17],[-21,-20]],2.6,'trail',0.095);
  b.pool(0,2,18.25,5.85);
  // Shallow steps at the water's edge.
  for (let i=0;i<3;i++) {
    const a=18.45+i*0.32, d=6.01+i*0.32;
    b.lathe('sand',0,2,0.08,[[a,0],[a,0.28-0.085*i],[a-0.34,0.28-0.085*i]],48,d/a);
  }
  const crag=(j,k) => {
    const x=(j-10)*1.95, r=noise(j*43+k), h=8.3+1.6*noise(j);
    return [x+0.77*(r-0.5),[-0.4,1.45,4.1,h-1.6,h,0][k]+r*0.4,
      (Math.abs(x)<8 ? -0.97:0.4)+[1,0.3,-1.34,-2,-4,-12][k]+r*0.6];
  };
  for (let j=0;j<20;j++) for (let k=0;k<5;k++) {
    const a=crag(j,k), c=crag(j+1,k+1);
    b.quad(k===2?'strata':'rock',a,crag(j+1,k),c,c);
    b.quad((j+k)%4?'rock':'strata',a,c,crag(j,k+1),crag(j,k+1));
  }
  for (const s of sides) {
    b.lathe('rock',s*20,-4,-0.5,[[6.2,0],[5.41,2.5],[3.6,6.4],[0,7.44]],9,0.9);
    for (let j=0;j<13;j++) {
      const u=s*(6.5+0.91*j), h=0.65+noise(j);
      b.lathe(j%2?'strata':'rock',u,1.83+0.45*sin(j),0.15,[[1,0],[0.8,h],[0,h+0.3]],6);
    }
  }
  b.at(0,0,0,() => {
    b.box('rock',0,1.54,-1.9,13.8,5.58,4.01);
    b.box(0x876050,0,2.02,0.1,12.41,4.64,0.2);
    b.box(0xb78d74,0,2.21,0.19,11.86,4.25,0.14);
    for (const s of sides) {
      for (const x of [3.76,6.04]) b.box('sand',x*s,2.1,0.3,0.18,4.44,0.09);
      for (const y of [2.05,6.39]) b.box('sand',0,y,0.32,12.38,0.16,0.13);
      for (let j=0;j<4;j++) for (let i=0;i<2;i++)
        courtier(b,s*(1.55+0.59*j),2.36+i*1.95,1.49);
      b.box(0x7d5746,s*2.49,4.1,0.32,2.17,0.066,0.1);
      courtier(b,s*4.86,2.44,3.45,s>0);
    }
    b.box(0x946852,0,2.33,0.38,2.52,0.58,0.12);
    for (const s of sides) b.box(cream,1.12*s,2.41,0.47,0.14,1.23,0.12);
    courtier(b,0,2.95,3.05,true);
    for (const s of sides) b.box(0xe4c3a0,s*0.43,2.96,0.52,0.87,0.41,0.21);
    b.quad(0x79594b,[5.53,4.61,0.51],[5.8,4.93,0.51],[5.85,5.37,0.51],[5.45,5.1,0.51]);
  },true);
  b.post(-7,9,3.33,'چشمه‌علی','Cheshmeh Ali  ·  Rey',-0.3);
  b.post(7.5,9,3.9,'نقش‌برجستهٔ فتحعلی‌شاه','Qajar rock relief',0.28);
  for (const s of sides) {
    b.lamp(s*16,9);
    b.tree(s*21,7,7,'plane');
    b.tree(s*22,11,9.5,'plane');
  }
  // Hanging carpets evoke the traditional washing of rugs here.
  b.at(-18,10,0.38,() => {
    for (const x of [-3.6,0,3.6]) b.box(wood,x,0,0,0.11,2.36,0.11);
    b.box(wood,0,2.18,0,7.3,0.08,0.12);
    for (let i=-2;i<2;i++) {
      const x=1.69*(i+0.5);
      b.wall(i%2?'carpet':'silk',[x-0.73,0.1],[x+0.73,0.1],0.54,1.75,1,1);
      for (let j=-6;j<=6;j++) b.box(cream,x+j*0.11,0.46,0.1,0.018,0.08,0.02);
    }
  });
}

function bastion(b,x,z,h,r,rough) {
  b.lathe(rough?'stucco':'brick',x,z,-0.46,[[r,0],[r*0.9,h*0.7],[r*0.83,h],[0,h]],22);
  b.lathe('old',x,z,h-1.53,[[r*0.87,0],[r*0.89,0.13],[r*0.89,0.31],[r*0.84,0.38]],22);
  for (let i=0;i<18;i++) {
    b.at(x,z,i*tau/18,() => {
      const y=h-0.5;
      b.box('stucco',0,y,r*0.753,0.76,0.75,0.7);
      if (i%3===0) b.box(0x573f34,0,y-3.68,r*0.888,0.16,1.56,0.17);
    });
  }
}
function curtain(b,x,z,w,d,h) {
  b.at(x,z,w<d?PI/2:0,() => {
    const l=Math.max(w,d), r=Math.min(w,d);
    const n=Math.ceil(l/1.53);
    for (let i=0;i<n;i++) {
      const u=l*((i+0.5)/n-0.5), v=l/n;
      const y=h+sin(i*0.21)*0.27;
      b.box('stucco',u,-0.78,0,v+0.012,y+0.78,r);
      b.box('old',u,-0.83,0,v+0.016,1.25+noise(i)*0.73,r+0.09);
      for (const s of sides) {
        const k=s*r*0.412;
        b.box('stucco',u,y-0.55,k,0.8,1.23,0.62);
        b.box('stucco',u,y+0.65,k,0.6,0.18,0.54);
        if (i%6===4) b.box(0x69402d,u,1.62,s*r*0.5,0.19,y-2.6,0.045);
      }
    }
  });
}
export function wall(b) {
  // Gate is passable all the way through the embankment.
  for (const [x,z,w,d] of ramparts) curtain(b,x,z,w,d,8);
  for (const x of [-32,31,60]) bastion(b,x,0,9.4,5.1,true);
  b.arch(0,0,1.5,2.22,1.49,0.45,3.98,'stucco','old',8.18);
  b.box('old',0,4.98,2.01,1.31,1.69,0.1);
  b.box(0xb67e59,0,5.1,2.08,1.07,1.42,0.05);
  b.path([[-41,11],[-20,8],[0,9],[18,10],[35,9],[62,9]],3,'trail');
  b.path([[0,27],[0,-14]],2.76);
  b.post(-5,5,3.7,'باروی ری','Rey Castle  ·  Rampart');
  for (const s of sides) for (let i=0;i<(s<0?10:14);i++) {
    const x=s*(4+i*3.82);
    b.lathe(i%3?'rock':'strata',x,2.16,-0.35,[[2.6,0],[1.84,0.9],[0.11,1.2+noise(i)*1.61]],6);
  }
}
export function rashkan(b) {
  rashkanPark(b);
  b.oval('trail',0,2,46,38,0.073,4);
  for (const [x,z,w,d,h] of ruin) {
    b.at(x,z,d>w?PI/2:0,() => {
      const l=Math.max(w,d), n=Math.ceil(l/2.1);
      for (let i=0;i<n;i++) {
        const u=(i+0.5-n/2)*l/n, a=h*(0.78+0.34*noise(i+l));
        b.box('rubble',u,-0.27,0,l/n+0.015,a+0.26,Math.min(w,d));
        b.box('stone',u,a-0.21,0,l/n*0.78,0.56*noise(i),Math.min(w,d)*0.84);
      }
    });
  }
  for (const s of sides) {
    b.lathe('rubble',26.5*s,15,-0.45,[[4.8,0],[4.4,3.9],[3.8,6+0.61*s],[0,5.6]],11);
    for (let i=0;i<5;i++) b.box(0x665344,s*(7+i*3.34),2.05,16.83,0.27,1.03,0.084);
  }
  b.arch(0,-11,3,2.47,2.78,0.93,3,'rubble','stone');
  b.path([[0,-32],[0,30],[-27,37],[-79,24],[-116,35],[-134,89]],3,'trail',0.096);
  b.path([[-50,17],[0,22],[37,25],[46,-17]],2.2);
  b.post(5.5,23,3.8,'دژ رشکان','Rashkan Castle  ·  Rey');
  b.post(-10,1,3.2,'ایوان','The iwan');
  for (let i=0;i<75;i++) {
    const a=i*2.4, r=32+16*noise(i), x=r*cos(a), z=r*sin(a)*0.8;
    if (Math.abs(x)<4 || Math.abs(z-22)<4) continue;
    b.lathe(i%4?'rock':'rubble',x,z,-0.2,[[1.31,0],[0.91,0.71],[0,0.85+0.75*noise(i)]],6);
  }
}
export function gabri(b) {
  for (const [x,z,w,d] of keep) curtain(b,x,z,w,d,9.6);
  for (const x of [-100,76]) for (const z of [-74,78]) bastion(b,x,z,12.8,8,true);
  b.at(76,7.5,-PI/2,() => {
    b.arch(0,0,4,3.4,3.84,0.84,5.14,'old','brick',10);
    b.sign(0,8.72,2.59,4.8,'قلعه گبری','Gabr Castle');
  });
  b.path([[45,7.5],[114,7.5]],4.7);
  b.path([[86,65],[86,-47],[91,-79]],4,'trail');
  for (let i=-3;i<=3;i++) {
    b.tree(91,16*i,6.2+noise(i)*2.1,'plane');
    if (i%2===0) b.lamp(89,16*i+3);
  }
  b.post(82,33,3.23,'قلعه گبری','Qaleh Gabri',-PI/2);
}
