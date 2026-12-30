import { plots, gallery, annex } from './rey-plan.js';
import { palette, Workshop, PI, tau, sin, cos, sides, noise, wood, cream, gold, ochre, ink, iron } from './rey-craft.js';
import { tower, wall, spring, rashkan, gabri } from './rey-monuments.js';
import { garden, bibi, shrine, javan, tuti } from './rey-gardens.js';
import { bazaar } from './rey-bazaar.js';
import { raga, razi } from './rey-parks.js';

function train(b) {
  const rust=0x9e5733, tire=0x47372c;
  b.floor('pave',6,0,20,23,0.12,2.4);
  b.floor('trail',0,0,4.6,20,0.143,1.1);
  b.floor('lawn',16,-3,8.5,17,0.08,4);
  b.tree(17,-8,8.7,'plane');
  b.tree(17,2,7.3,'plane');
  b.lamp(10,-6,4.6);
  b.lamp(11,10,4.6);
  b.post(3.1,-3.3,3.8,'ماشین دودی • تهران و ری','Tehran — Rey   ·   1888',-PI/2);
  b.at(0,0,0,() => {
    for (let i=-16;i<=16;i++) b.box(wood,0,0.11,0.56*i,2.52,0.14,0.17);
    for (const s of sides) {
      b.box(iron,s*0.77,0.2,0,0.09,0.19,18.86);
      b.box(0x9b9790,s*0.77,0.37,0,0.13,0.04,18.85);
    }
    // Axial revolutions for boiler, buffers and flanged spoked wheels.
    function roll(k,x,y,z,r,w,hollow=false,wheel=false,n=18) {
      const p=(a,d,u) => wheel?[x+d,y+cos(a)*u,z+sin(a)*u]:[x+sin(a)*u,y+cos(a)*u,z+d];
      for (let i=0;i<n;i++) {
        const a=tau*i/n, u=a+tau/n;
        b.quad(k,p(a,-w/2,r),p(u,-w/2,r),p(u,w/2,r),p(a,w/2,r));
        for (const s of sides) {
          const v=s*w/2, d=hollow?r*0.82:0;
          b.quad(k,p(a,v,r),p(u,v,r),p(u,v,d),p(a,v,d));
        }
      }
    }
    for (const s of sides) for (const z of [-6.4,-2.16,1.32,3.38,5.67]) {
      const y=z<0?0.79:0.91, r=y-0.39;
      roll(tire,0.8*s,y,z,r,0.14,true,true);
      roll(ochre,0.82*s,y,z,0.13,0.32,false,true,8);
      for (let i=0;i<10;i++) {
        const a=i*tau/10, p=(d,u) => [0.83*s,y+d*sin(a)+u*cos(a),z+d*cos(a)-u*sin(a)];
        b.quad(rust,p(0,-0.041),p(r,-0.028),p(r,0.028),p(0,0.041));
      }
    }
    b.box(iron,0,1.27,3.54,2.37,0.21,7.93);
    b.box(iron,0,1.21,-4.29,2.19,0.21,6.94);
    for (const s of sides) {
      b.box(ochre,1.02*s,0.82,3.51,0.082,0.124,4.8);
      b.box(rust,1.04*s,1.43,3.57,0.17,0.5,7.39);
      for (const z of [1.32,3.38,5.67]) roll(iron,s*1.07,0.89,z,0.089,0.09,false,true,8);
      roll(iron,s*0.8,1.38,7.63,0.21,0.39);
      b.box(wood,1.07*s,1.4,0.92,0.1,1.02,2.64);
      for (const z of [0,2]) b.box(iron,1.12*s,1.42,z,0.064,2.15,0.09);
      b.box(wood,s*0.76,1.4,0.5,0.51,0.37,0.79);
    }
    roll(rust,0,2.02,4.07,0.66,5.69);
    for (const z of [2.4,3.23,4.53,5.51,6.83]) roll(0x623b2a,0,2.02,z,0.688,0.072);
    roll(iron,0,2.02,6.97,0.55,0.1);
    roll(gold,0,2.37,7.13,0.113,0.21);
    b.lathe(tire,0,5.82,2.6,[[0.32,0],[0.2,0.26],[0.47,1.32],[0.46,1.4],[0.17,1.4],[0.17,1.62]]);
    b.lathe(ochre,0,3.77,2.62,[[0.33,0],[0.33,0.62],[0.21,0.74],[0.07,0.78],[0.06,0.89]]);
    for (const s of sides) {
      for (let i=0;i<6;i++) {
        const z=-7.65+i*1.32;
        b.box(wood,s*1.04,1.41,z,0.09,1.86,0.09);
        b.box(ochre,s*0.8,1.48,z,0.38,0.41,0.09);
        if (i===5) continue;
        b.box(i%2?rust:wood,s*1.04,1.41,z+0.66,0.08,0.79,1.26);
        b.box(ochre,s*1.07,2.18,z+0.66,0.09,0.079,1.32);
        b.box(wood,0,1.69,z+0.4,1.97,0.09,0.61);
      }
    }
    for (const [a,t] of [[-7.92,-0.74],[-0.38,2.42]]) {
      const roof=(i,z) => [1.3*sin(i*PI/16),3.22+0.28*cos(i*PI/16),z];
      for (let j=-8;j<8;j++) b.quad(iron,roof(j,a),roof(j,t),roof(j+1,t),roof(j+1,a));
    }
    for (const s of sides) for (let i=-4;i<=4;i++) {
      const z=2.15*i, x=1.83*s;
      b.box(iron,x,0.12,z,0.066,0.73,0.066);
      if (i===4) continue;
      for (let j=0;j<6;j++) {
        const v=k => [x,0.81-0.31*sin(k*PI/6),z+2.15*k/6];
        const p=v(j), q=v(j+1);
        b.quad(cream,p,q,[x,q[1]-0.026,q[2]],[x,p[1]-0.026,p[2]]);
      }
    }
  },true);
}

function hill(b) {
  b.oval('trail',0,0,11,11,0.091);
  b.path([[0,6],[9,9],[20,5],[42,12],[57,46],[30,63],[49,78],[51,88]],2.53,'trail');
  b.at(0,0,0,() => {
    // Ruined octagon on the slope. Its masonry plinth descends below grade.
    for (let j=0;j<8;j++) b.at(0,0,j*PI/4,() => {
      const h=3.4+1.12*noise(j*5), r=4.34;
      if (j) {
        b.box('rubble',0,-2.01,r-0.59,3.39,h+2.01,1.29);
        b.wall(0x89654d,[-1.28,r+0.065],[1.28,r+0.065],0.1,h-0.44);
        b.arch(0,r+0.1,1.31,1.83,1.32,0.26,0.25,'brick','russet',0,10);
        b.box('old',0,h-0.22,r-0.53,3.31,0.24,1.39);
        for (let k=0;k<4;k++) b.box('rubble',k*0.79-1.18,h,r-0.43,0.77,noise(j+k)*0.43,1.01);
      } else {
        b.arch(0,r-0.52,1.21,1.66,1.51,0.44,1.62,'brick','russet',3.56);
        for (const s of sides) b.box('rubble',1.43*s,-2,r-0.52,0.44,1.63,1.62);
      }
      b.box('old',1.72,-2,4.08,0.46,6.02,0.92);
    });
  },true);
  b.post(5.8,5.6,3.2,'برج نقاره‌خانه','Naqareh Khaneh',-0.6);
  b.oval('trail',50,90,13,14,0.1);
  for (let i=0;i<24;i++) {
    if ((i+1)%12<2) continue;
    b.at(50,90,i*tau/24+PI/24,() => {
      const h=0.46+noise(i)*0.96;
      b.box('rubble',0,0,7,1.91,h,2);
      b.box('old',0,h,7,1.79,0.25,1.78);
      if (i%4===0) b.box('brick',0,h+0.23,7,1.39,0.57,1.52);
    });
  }
  b.post(45,99,3.56,'گنبد امیر اینانج','Amir Inanj  ·  Ruins');
  for (let i=0;i<48;i++) {
    const x=19+18*sin(i), z=-11+1.52*i;
    if (x*x+z*z<144) continue;
    b.lathe('rock',x,z,-0.26,[[1.27,0],[0.78,0.68],[0,0.91+noise(i)]],6);
  }
}

function culture(b) {
  b.path([[29,-57],[11,-34],[-5,-21],[-9,-5],[6,9],[41,-2],[76,-7]],7.2);
  b.oval('pave',8,-9,25,19,0.124);
  b.pool(12,-7,7,4);
  for (let i=0;i<7;i++) {
    b.tree(38+8*i,-8,8+noise(i),'plane');
    b.lamp(38+8*i,-4);
  }
  b.post(-8,-28,4.61,'مجموعه فرهنگی طغرل','Toghrol Cultural Complex',-2.27);
  for (const outline of [gallery,annex]) {
    const h=outline===gallery?25:14;
    // The local OSM block is two wings, not a closed rectangle. Span
    // corresponding sides of each section with a stepped roof strip.
    const inner=outline===gallery?[[19,0],[18,1],[17,2],[16,3],[15,4],[14,5],[13,6],[12,7],[11,8],[10,9]]:
      [[6,5],[0,4],[1,3],[2,2]];
    const pt=i=>[outline[i][0],h,outline[i][1]];
    for (let i=1;i<inner.length;i++) {
      const [a,d]=inner[i-1],[c,e]=inner[i];
      b.quad('sand',pt(a),pt(d),pt(e),pt(c));
    }
    for (let j=0;j<outline.length;j++) {
      const a=outline[j], d=outline[(j+1)%outline.length];
      const length=Math.hypot(d[0]-a[0],d[1]-a[1]);
      b.wall(ink,a,d,0,h);
      b.at(...a,Math.atan2(d[1]-a[1],d[0]-a[0]),() => {
        const n=Math.ceil(length/3.15);
        for (let i=0;i<n;i++) {
          const x=(i+0.5)*length/n;
          b.box(i%2?0x347386:0x416785,x,0.39,0,length/n-0.11,h-1.1,0.31);
          b.box('sand',i*length/n,4.58,0,0.19,h-3.63,1.14);
        }
        for (let y=4.41;y<h;y+=4.24) b.box(0x9c6a48,length/2,y,0,length+0.21,0.47,1.19);
        b.box('sand',length/2,h-0.76,0,length+0.42,1.03,1.4);
        b.box(0x8e6d54,length/2,4.07,0,length+0.19,0.31,3.7);
        b.floor(cream,length/2,0,length,3.7,4.08);
      });
    }
  }
  b.at(-10,3,-2.31,() => {
    b.box(0x935e38,0,5.14,0,19,2.91,3.93);
    b.sign(0,6.61,2.01,10.05,'طغرل','TOGHROL','#25373d');
  });
}

const models = { tower, spring, wall, rashkan, garden, shrine, javan, bibi, tuti, bazaar, gabri, train, hill, culture, raga, razi };

export function build(game) {
  let materials;
  const sites = Object.entries(plots).map(([id,[x,z,,r]]) => ({ id, x, z, r }));
  return (x,z,timeMs) => {
    let active=false;
    for (const s of sites) {
      const dist=Math.hypot(s.x-x,s.z-z);
      const near=dist<285+s.r;
      if (near && !s.group) {
        const b=new Workshop(s.id);
        models[s.id](b);
        s.group=b.finish(game.scene,materials ??= palette());
        s.group.name='Rey · '+s.id;
      }
      if (s.group) s.group.visible=near;
      if (near && ((s.id==='spring' && dist<48) || (s.id==='culture' && dist<55) || (s.id==='razi' && dist<42) ||
        (s.id==='bazaar' && dist<112))) active=true;
    }
    if (active) materials.aqua.map.offset.set(timeMs*0.000034,sin(timeMs*0.001)*0.042);
    return active;
  };
}
