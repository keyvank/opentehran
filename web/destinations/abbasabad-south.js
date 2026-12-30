import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { graphic, mesh, polygon } from '../scenery.js';
import { height } from '../terrain.js';
import { tau } from '../plaza.js';
import { fins, gazebos, lakes } from './abbasabad-plan.js';
import { jets, panel, picnic, sail } from './abbasabad-kit.js';
import { kitchens } from './abbasabad-west.js';

const { cos,sin,PI } = Math;

function starShow(p, x, z) {
  // The planetarium's second, inward-facing shell. Rotate the projected
  // constellations, not the ribbed outer glazing or the room beneath them.
  const map = graphic(1024,512,c => {
    c.fillStyle = '#09122a';
    c.fillRect(0,0,1024,512);
    for (let i=1; i<=1800; i++) {
      const u = (i*117.83)%1024, v = (i*i*3.546)%512;
      c.fillStyle = ['#bcd9ee','#fff5cd','#6fafe5','#709ec3'][i%4];
      c.beginPath(); c.arc(u,v,0.22+0.6*(i%3),0,tau); c.fill();
    }
    // Dipper and W of Cassiopeia.
    for (const path of [[[56,206],[82,194],[105,196],[135,201],[165,204],[163,224],[136,222],[135,201]],
      [[350,246],[368,267],[385,241],[406,258],[421,226]]]) {
      c.strokeStyle = '#7ceeffaf'; c.beginPath();
      for (const [u,v] of path) c.lineTo(u,v);
      c.stroke();
      for (const [u,v] of path) {
        c.fillStyle = '#d7fdff'; c.beginPath(); c.arc(u,v,3,0,tau); c.fill();
      }
    }
  });
  const sky = mesh(p.group,new T.SphereGeometry(18.9,48,18,0,tau,0,PI/2),
    new T.MeshBasicMaterial({ map, side:T.BackSide }),x,height(x,z)+5.71,z);
  const orrery = p.moving(x,9.3,z,b => {
    b.ball('amber',0,0,0,1.08,1.08,1.08,16);
    for (let j=0; j<5; j++) {
      const r = 2.6+2.6*j, t = j*4.137;
      b.ring(j%2 ? 'ice':'goldLight',0,0,0,r,r,0.052,56);
      b.ball(['slate','honey','azure','red','stoneRose'][j],r*cos(t),0,r*sin(t),0.32+j*0.095);
    }
  });
  orrery.rotation.x = 0.21;
  p.effects.push((t, skyMode, a,b) => {
    if (Math.hypot(a-x,b-z)>39) return false;
    sky.rotation.y = 0.037*t;
    orrery.rotation.y = -0.176*t;
    return true;
  });
}

function planetarium(p) {
  const x = 1652, z = -5553;
  p.paving.disc('porcelain',x,z,0.07,33.2,33.2,0.041,60);
  p.paving.disc('slate',x,z,0.114,19,19,0.018,48);
  for (const r of [2.4,6,12,17]) p.paving.ring('ice',x,z,0.142,r,r,0.072,56);
  p.rigid(x,z,b => {
    const at = (t,r,y) => [r*sin(t),y,r*cos(t)];
    const dome = (i,j) => {
      const t = i*tau/40, h = PI*j/24;
      return at(t,20.36*cos(h),5.68+19.2*sin(h));
    };
    for (let i=0; i<40; i++) {
      const a = i*tau/40, d = (i+1)*tau/40;
      for (let j=0; j<12; j++) {
        const q = dome(i,j), r = dome(i+1,j), s = dome(i+1,j+1), u = dome(i,j+1);
        b.quad('blueGlass',q,r,s,u);
        beam(b,j%3===0 ? 'ice':'steel',q,r,0.062,0.073);
        if (!(i%2)) beam(b,'steel',q,u,0.085,0.079);
        if (j<10) beam(b,'teal',j%2 ? q : r,j%2 ? s : u,0.064,0.086);
      }
      if (i===0 || i===39) {
        // South opening directly in line with a gap between the Y piers.
        const t = i ? a:d;
        b.quad('steel',at(t,18.75,-2),at(t,21.2,-2),at(t,21.2,4.35),at(t,18.75,4.35));
        b.quad('slate',at(a,18.75,4.35),at(d,18.75,4.35),at(d,21.2,4.35),at(a,21.2,4.35));
      } else {
        b.quad('slate',at(a,18.75,-2),at(d,18.75,-2),at(d,18.75,5.75),at(a,18.75,5.75));
        b.quad('blueGlass',at(a,21,-2),at(d,21,-2),at(d,21,5.75),at(a,21,5.75));
        b.rod('steel',at(a,21.06,-2),at(a,21.06,5.42),0.095,0.095,5);
        beam(b,'lilac',at(a,18.62,4.58),at(d,18.62,4.58),0.1,0.084);
      }
      b.quad('ivory',at(a,21.26,4.34),at(d,21.26,4.34),at(d,21.26,5.75),at(a,21.26,5.75));
      b.quad('steel',at(a,18.72,5.73),at(d,18.72,5.73),at(d,21.26,5.73),at(a,21.26,5.73));
      b.quad('white',at(a,21.13,5.6),at(d,21.13,5.6),at(d,24.9,5.48),at(a,24.9,5.48));
    }
    for (let i=0; i<fins; i++) {
      const t = (i+0.5)*tau/fins;
      // Folded, tapered box sections: a splayed ankle, two curved arms
      // over the arcade, and a long upturned point outside the glass.
      const node = ([r,y,w,h],s,k) => at(t+s*w/r,r+k*h,y);
      const sweep = path => {
        for (let j=1; j<path.length; j++) for (const s of [-1,1]) {
          const a = path[j-1], d = path[j];
          b.quad('ivory',node(a,-1,s),node(a,1,s),node(d,1,s),node(d,-1,s));
          b.quad('white',node(a,s,-1),node(a,s,1),node(d,s,1),node(d,s,-1));
        }
      };
      sweep([[24.7,-2.4,1,1],[24.7,2.4,0.74,0.8],[24.7,3.8,0.94,1.14],
        [24.7,4.55,1.53,1.58],[24.7,5.15,2.64,1.65],[24.7,5.6,3.9,1.58]]);
      const profile = [[19.5,5.42,7.19,1.04],[23,4.95,6.51,1.25],[25,4.7,6.82,1.29],
        [27,5.71,7.63,1.07],[29,7.18,8.52,0.77],[31.7,9.01,9.63,0.36]];
      for (let j=1; j<profile.length; j++) {
        const v = (j,s,h) => {
          const [r,a,d,w] = profile[j];
          return at(t+s*w/r,r,h ? d:a);
        };
        for (const s of [-1,1]) {
          b.quad('white',v(j-1,s,0),v(j,s,0),v(j,s,1),v(j-1,s,1));
          const k = s>0 ? 1:0;
          b.quad(k ? 'ivory':'steel',v(j-1,-1,k),v(j-1,1,k),v(j,1,k),v(j,-1,k));
        }
        beam(b,'ice',v(j-1,1,1),v(j,1,1),0.089);
        if (j===5) b.quad('ivory',v(j,-1,0),v(j,1,0),v(j,1,1),v(j,-1,1));
      }
      b.rod('ice',at(t,25.68,0.58),at(t,25.5,2.74),0.052,0.062);
    }
    panel(b,'mina',0,5.21,21.34,6.72);
    panel(b,'stars',0,3.15,-18.54,5.35);
  });
  starShow(p,x,z);
  for (let i=0; i<20; i++) {
    const t = (i+0.5)*tau/20, u = x+30*sin(t), v = z+30*cos(t);
    p.floor('lampPool',x+25*sin(t),z+25*cos(t),10,10,0.232);
    if (i%5!==0 && i%5!==4) p.bed(u,v,2.56,1.9,i%2 ? 'honey':'rose');
  }
  p.path([[1652,-5499],[1652,-5522]],6.5,'plank',0.085);
  p.post('mina',1646,-5511,-0.18,5.75);
  for (const s of [-1,1]) {
    p.bench(x+s*15,-5518,0);
    p.lantern(x+s*10,-5521,4.8);
    for (let i=1; i<=4; i++) p.tree(x+23*s+i*3*s,-5500-3*i,6+i*0.78,'cypress');
  }
}

function skate(p) {
  p.paving.floor('walk',1634,-5616,38,27,0.084,4);
  p.paving.ring('azure',1634,-5616,0.102,12,9,0.43,36);
  for (const s of [-1,1]) {
    p.rigid(s>0 ? 1646:1621,-5616,b => {
      const at = (j,v) => {
        const t = j*PI/16;
        return [s*(-2.54+4.18*sin(t)),0.13+3.16*(1-cos(t)),v];
      };
      for (let j=0; j<8; j++) {
        b.quad(j>5 ? 'azure':'steel',at(j,-7.4),at(j,7.4),at(j+1,7.4),at(j+1,-7.4));
        for (const v of [-7.4,7.4]) {
          const a = at(j,v), d = at(j+1,v);
          b.quad('teal',a,d,[d[0],-0.8,v],[a[0],-0.8,v]);
        }
      }
      b.box('slate',s*2.08,-1,0,0.91,4.29,14.8);
      b.rod('orange',at(8,-7.4),at(8,7.4),0.104);
      for (let i=-3; i<=3; i++) b.rod('steel',[s*2.45,3.29,i*2.4],[s*2.45,4.25,i*2.4],0.044);
      b.rod('steel',[s*2.45,4.25,-7.31],[s*2.45,4.25,7.31],0.071);
    });
    for (let j=0; j<4; j++) p.box('stoneRose',1635+s*(2.89-j*0.8),0.05,-5616,0.84,0.21*(j+1),5.4);
    const z = -5616+s*5;
    p.rod('orange',[1629,0.82,z],[1639,0.82,z],0.074);
    for (const x of [1629,1634,1639]) p.rod('slate',[x,0.08,z],[x,0.82,z],0.05);
    p.lantern(1616,-5616+s*12,6);
  }
  p.box('slate',1635,0.05,-5616,1.34,0.84,5.4);
  p.post('skate',1632,-5606,-0.23,4.6);
}

export function mina(p) {
  planetarium(p);
  skate(p);
  kitchens(p,'cinema');
  p.rigid(1725,-5496,b => {
    for (let j=-7; j<=7; j++) {
      for (const y of [5.82,7.17]) b.box('amber',j*0.82,y,5.75,0.51,0.21,0.15);
      if (j%3===0) b.box('ruby',j*0.82,5.82,5.65,0.1,1.35,0.17);
    }
    b.box('slate',0,5.81,5.49,12.25,1.7,0.13);
    panel(b,'cinema',0,6.53,5.86,5.2);
  });
  p.paving.floor('pavers',1725,-5485,21,12,0.072,3);
  p.lantern(1733,-5482);

  // Discovery garden with alternating entrances in a set of concentric hedges.
  p.paving.disc('pavers',1527,-5474,0.02,21,21,0.05);
  p.rigid(1527,-5474,b => {
    b.disc('slate',0,0,-0.42,1.49,1.49,1.15,12);
    b.rod('bronze',[0,0.7,0],[0,2.52,0],0.25,0.092);
    b.ball('goldLight',0,2.4,0,0.68);
    for (const s of [-1,1]) for (let j=0; j<24; j++) {
      const pt = i => [cos(i*tau/24)*1.44,2.42+sin(i*tau/24)*1.25,s*sin(i*tau/24)*0.82];
      b.rod('teal',pt(j),pt(j+1),0.084,0.084,5);
    }
  });
  for (const r of [5,10,16]) for (let i=0; i<40; i++) {
    if (i%10===0 || i%10===9 || (r===10 && i%10===4)) continue;
    const at = j => [1527+r*cos(j*tau/40),0.43,-5474+r*sin(j*tau/40)];
    beam(p,'leaf',at(i),at(i+1),1.18,0.78);
  }
  p.post('quest',1538,-5479,-1.03,3.42);
  for (let i=0; i<12; i++) {
    const t = (i+0.5)*tau/12;
    p.tree(1527+22*cos(t),-5474+22*sin(t),6+i%4,'plane');
  }
}

function haftSin(p) {
  p.rigid(1663,-5273,b => {
    b.box('earth',0,-0.26,0,6.23,1.26,2.41);
    b.box('faience',0,0.78,0,6.42,0.33,2.54);
    b.box('ivory',0,1.11,0,6.44,0.069,2.58);
    b.ball('bronze',0,2.54,-0.76,1.12,1.45,0.2,24);
    b.ball('blueGlass',0,2.54,-0.69,1.04,1.36,0.21,24);
    for (let j=0; j<7; j++) {
      const x = (j-3)*0.871, z = 0.6 - Math.abs(j-3)*0.19;
      b.lathe('teal',x,z,1.17,[[0.18,0],[0.2,0.13],[0.4,0.26],[0.38,0.33]],12);
      const key = ['red','ivory','honey','leaf','cherry','bronze','orange'][j];
      for (let i=0; i<9; i++) {
        const t = i*2.4;
        b.ball(key,x+0.21*cos(t),1.5+0.027*i,z+0.21*sin(t),0.11,j===3 ? 0.42:0.11,0.11,5);
      }
    }
    for (const s of [-1,1]) {
      b.lathe('bronze',s*1.52,-0.7,1.17,[[0.34,0],[0.08,0.2],[0.082,1.18],[0.23,1.28]],10);
      b.rod('white',[s*1.52,2.4,-0.7],[s*1.52,3.07,-0.7],0.132);
      b.ball('amber',s*1.52,3.18,-0.7,0.068,0.21);
    }
    panel(b,'nowruz',0,0.62,1.28,3.13);
  });
  for (const s of [-1,1]) {
    p.bed(1663+s*6,-5273,2.6,1.35,'rose');
    p.lantern(1663+s*9,-5273);
    p.tree(1663+s*14,-5278,8,'cypress');
    p.tree(1663+s*19,-5278,9,'cypress');
  }
  p.post('nowruz',1657,-5269,0,4.8);
}

function square(p) {
  p.paving.floor('pavers',1683,-5255,167,29,0.077,4);
  p.paving.floor('porcelain',1683,-5255,162,9,0.084,3);
  p.paving.ring('teal',1701,-5255,0.091,9.74,9.74,0.35);
  p.paving.ring('stoneRose',1701,-5255,0.1,6.7,6.7,0.73);
  p.rigid(1701,-5255,b => {
    for (const s of [-1,1]) {
      b.box('bond',s*6.4,-0.82,0,4.82,11.44,3.12);
      for (const v of [-1,1]) {
        b.box('faience',s*6.4,1.1,v*1.6,3.6,8.24,0.12);
        b.box('ivory',s*6.4,2.1,v*1.71,2.24,5.83,0.1);
        b.box('teal',s*6.4,2.36,v*1.79,1.83,5.27,0.1);
      }
      for (const h of [0.81,9.47,10.38]) b.box('stoneRose',s*6.4,h,0,4.88,0.27,3.42);
      b.lathe('teal',s*6.4,0,10.62,[[2.1,0],[2.12,0.49],[1.92,1.24],[1.25,1.97],[0,2.74]],16);
      b.rod('bronze',[s*6.4,13.2,0],[s*6.4,14.3,0],0.09,0.017);
      for (let i=0; i<17; i++) {
        const foot = j => [s*4*(1-j/17),4.4+5.25*(1-(1-j/17)**1.4)**0.55];
        const [u,h] = foot(i), [v,y] = foot(i+1);
        for (const side of [-1,1]) {
          const z = side*1.5;
          b.quad('bond',[u,h,z],[v,y,z],[v,11.44,z],[u,11.44,z]);
          beam(b,'faience',[u,h+0.26,z],[v,y+0.26,z],0.27,0.58);
          beam(b,'amber',[u,h,z],[v,y,z],0.31,0.09);
        }
        b.quad('teal',[u,h,-1.5],[u,h,1.5],[v,y,1.5],[v,y,-1.5]);
      }
    }
    b.box('ivory',0,11.41,0,9.82,0.38,3.42);
    panel(b,'fame',0,10.67,1.68,5.57);
    panel(b,'fame',0,10.67,-1.68,5.57,PI);
  },-PI/2);
  for (const s of [-1,1]) for (let i=0; i<=8; i++) {
    const x = 1620+i*15, z = -5255+s*10;
    p.rigid(x,z,b => {
      b.box('slate',0,-0.42,0,1.34,1.96,1.34);
      b.box('ivory',0,1.48,0,1.48,0.13,1.48);
      b.box('bronze',0,0.97,-s*0.69,0.62,0.31,0.05);
      b.ball('cast',0,1.92,0,0.63,0.46,0.39,8);
      b.ball('bronze',0,2.52,0,0.29,0.4,0.33,8);
      b.rod('bronze',[0,2.58,-s*0.21],[0,2.49,-s*0.405],0.099,0.054,5);
      if ((i+s)%3) b.ball('earth',0,2.76,0,0.32,0.23,0.36,8);
      if (i%2) b.ball('cast',0,2.28,-s*0.23,0.21,0.26,0.15,8);
    });
    if (i%2) p.lantern(x+5,z,4.62);
  }
  p.post('fame',1710,-5261,-PI/2,4.3);
}

export function nowruz(p) {
  square(p);
  haftSin(p);
  for (const lake of lakes) {
    polygon(p.paving,'lake',lake,0.084,6);
    p.path([...lake,lake[0]],0.73,'porcelain',0.12);
  }
  // Staggering the bands keeps an open channel between sets of water fans.
  const show = [];
  for (let j=0; j<5; j++) for (let i=0; i<15; i++) {
    const x = 1654+2.9*i, z = -5302-j*7.61+1.7*cos(i*0.75);
    if (j===4 && i<2) continue;
    const h = 2.5+12*sin(i*PI/14)**2*(0.6+0.4*cos(j*PI));
    show.push([x,z,h,0.38*i+1.47*j]);
    p.paving.floor(j%2 ? 'ice':'lilac',x,z,0.48,0.48,0.097);
    if (!(i%3)) p.paving.floor('lampPool',x,z,9,9,0.102);
  }
  jets(p,show);
  p.post('music',1708,-5319,-1.14,3.8);
  p.post('caspian',1659,-5144,0,3.32);
  // Simple ornamental sailboats, each rocking about its individual waterline.
  for (const [x,z,r] of [[1693,-5208,1],[1667,-5174,1.15],[1706,-5188,0.81],[1727,-5103,1]]) {
    const boat = p.moving(x,0.07,z,b => {
      b.disc('earth',0,0,-0.27,2.95,0.89,0.83,12);
      b.disc('ivory',0,0,0.5,3.05,0.91,0.14,12);
      b.rod('bronze',[0,0.54,0],[0,5.83,0],0.082);
      sail(b,'white',[0,5.56,0],[2.72,0.9,0],[0,0.98,0.45]);
      sail(b,r===1 ? 'honey':'azure',[-0.14,4.68,0],[-0.15,1.1,0.15],[-2.65,0.96,0]);
    });
    boat.scale.setScalar(r);
    boat.rotation.y = x*7;
    p.effects.push(t => { boat.rotation.x = 0.068*sin(t*1.32+x); return true; });
  }
  for (const site of gazebos.lakes) picnic(p,...site);
  p.path([[1653,-5142],[1668,-5144],[1682,-5145],[1700,-5149],[1717,-5151]],3.3,'plank',0.099);
  for (const [x,z] of [[1655,-5146],[1662,-5146],[1675,-5146],[1686,-5148],[1698,-5151],[1713,-5154]]) {
    p.lantern(x,z,2.8);
    for (let i=0; i<10; i++) {
      const u = x+i*0.24, v = z-1.6+0.57*cos(i);
      const h = 0.66+0.31*sin(11*i);
      p.rod('leaf',[u,0.05,v],[u+0.18,h,v+0.09],0.067,0.025,4);
      if (i%2) p.rod('bronze',[u+0.18,h,v+0.09],[u+0.22,h+0.18,v+0.12],0.058,0.034,4);
    }
  }
  for (let j=0; j<14; j++) {
    const t = -2.04+j*4.08/13, x = 1674+65*sin(t), z = -5373-59*cos(t);
    p.bed(x,z,3.63,2.37,['rose','plum','honey'][j%3]);
    p.tree(x+7*sin(t),z-7*cos(t),7.3+j%3,'cypress');
    if (j%2) {
      p.bench(x-4*sin(t),z+4*cos(t),t);
      p.lantern(x-7*sin(t),z+7*cos(t),4.4);
    }
  }
  p.path([[1666,-5446],[1669,-5412],[1677,-5375],[1670,-5363]],5,'plank');
  for (const s of [-1,1]) for (let j=0; j<8; j++) {
    const u = s>0 ? 1729:1619, x = u+6*sin(5*j);
    p.tree(x,-5411+j*20,7+j%5,'plane');
    p.lantern(s>0 ? 1713:1632,-5345+j*18);
    if (j<6) {
      p.tree(1682+s*74,-5223+j*20,9+j%3,'cedar');
      p.tree(1682+s*84,-5227+j*20,7+j%4,'plane');
    }
  }
  for (const z of [-5323,-5308,-5297]) p.bench(1708,z,PI/2);
  p.bed(1660,-5286,7,1.26,'plum');
  p.bed(1682,-5286,7,1.26,'rose');
}
