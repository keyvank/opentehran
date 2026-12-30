import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { height } from '../terrain.js';
import { stalls, towers } from './abbasabad-plan.js';
import { bistro, jets, panel, sail } from './abbasabad-kit.js';

const { cos, sin, PI } = Math;
const colours = {
  khoone: 'cherry', bene: 'rail', gap: 'slate', kolbeh: 'earth', venice: 'red',
  island: 'azure', fish: 'teal', pier: 'enamelBlue', viuna: 'cherry', wood: 'earth',
  social: 'slate', grill: 'brick', cinema: 'trainBlue',
};

// Different roof lines, openings and counters share the park's stall joinery.
export function kitchens(p, ...ids) {
  for (const [id,x,z,w,d,a] of stalls) {
    if (!ids.includes(id)) continue;
    const key = colours[id], roof = id === 'cinema' ? 6.7 : id === 'khoone' || id === 'bene' ? 5.8 : 4.3;
    const cabin = ['kolbeh','bene','wood'].includes(id);
    const front = d/2;
    p.rigid(x,z,b => {
      b.box(cabin ? 'plank' : 'ivory', 0,-1.7,0,w,roof+1.6,d);
      b.box(key,0,roof-0.18,0,w+0.38,0.27,d+0.55);
      if (cabin) {
        for (const s of [-1,1]) {
          const end = s*(w/2+0.43), t = roof+1.75;
          b.quad('earth', [end,roof,-front-0.5], [end,roof,front+0.65],
            [0,t,front+0.65],[0,t,-front-0.5],4,3);
          b.quad('plank',[0,roof,front],[end,roof,front],[0,t,front],[0,t,front]);
          beam(b,'ivory',[end,roof,front+0.65],[0,t,front+0.65],0.19);
        }
      }
      // Recessed windows with brass transoms, lower panels, handles and a
      // little open service hatch. Central pair is the glazed door.
      const bays = w < 7 ? 4 : 6, span = (w-0.5)/bays;
      for (let i=0; i<bays; i++) {
        const u = (i-(bays-1)/2)*span, door = Math.abs(u) < span;
        const sill = door ? 0 : 0.96;
        b.box(key,u,sill,front+0.06,span,2.88-sill,0.13);
        b.box('blueGlass',u,sill+0.11,front+0.14,span-0.135,2.64-sill,0.06);
        b.box('amber',u,2.51,front+0.19,span-0.22,0.065,0.056);
        if (door) b.box('bronze',u*0.25,0.91,front+0.21,0.06,0.78,0.08);
        else b.box('plank',u,0.86,front+0.24,span,0.135,0.5);
      }
      for (const s of [-1,1]) {
        b.box('slate',s*w/2,1.08,0,0.13,1.88,d*0.73);
        b.box('blueGlass',s*(w/2+0.08),1.2,0,0.06,1.61,d*0.69);
        b.box(key,s*(w/2+0.11),1.08,0,0.08,1.88,0.1);
        b.ball('goldLight',s*(w/2-0.26),2.34,front+0.26,0.15,0.26,0.15,6);
      }
      const size = Math.min(5,w-0.45);
      b.box('slate',0,3.8-size/8-0.09,front+0.15,size+0.19,size/4+0.18,0.25);
      panel(b,id,0,3.8,front+0.29,size);
      if (id === 'pier') {
        for (const s of [-1,1]) {
          const pt = (v,h) => [s*v,h,front+0.55*(v-2)];
          b.quad('teal',pt(1.45,-1),pt(4,-1),pt(4.5,1.2),pt(1.65,0.86));
          beam(b,'ivory',pt(1.65,0.86),pt(4.5,1.2),0.17);
          b.ball('ice',s*3.2,0.6,front+0.78,0.24,0.24,0.08,8);
        }
      } else {
        for (let i=0; i<12; i++) {
          const u = (i/12-0.5)*w, v = u+w/12, stripe = i%2 ? 'ivory' : key;
          b.quad(stripe,[u,3.04,front+0.1],[v,3.04,front+0.1],
            [v,2.72,front+1.45],[u,2.72,front+1.45]);
          b.wall(stripe,[u,front+1.45],[v,front+1.45],2.52,0.2);
        }
      }
      if (roof > 5) for (let j=-1; j<=1; j++) {
        b.box(key,j*w*0.295,4.52,front+0.04,w*0.24,0.92,0.12);
        b.box('blueGlass',j*w*0.295,4.6,front+0.12,w*0.2,0.76,0.06);
      }
    },a);
    p.floor('lampPool',x-sin(a)*(front+1),z+cos(a)*(front+1),8,8,0.23);
  }
}

function flameCourt(p) {
  const b = p.paving, x = 1632, z = -6310;
  b.disc('pavers',x,z,0.046,20,20,0.052,56);
  b.disc('porcelain',x,z,0.1,14.4,14.4,0.025,56);
  b.ring('bronze',x,z,0.131,14.4,14.4,0.32);
  b.ring('ivory',x,z,0.128,18.3,18.3,0.22);
  for (let j=0; j<16; j++) {
    const t = j*tau/16;
    const at = (u,v) => [x + u*cos(t) - v*sin(t),0.133,z + u*sin(t) + v*cos(t)];
    b.quad('slate',at(0,0),at(14,-0.047),at(14,0.047),at(0,0));
    b.quad(j%2 ? 'teal' : 'brick',at(14.55,0),at(16,-0.66),at(18,0),at(16,0.66));
  }
  const nozzles = [];
  for (const [j,n] of [12,20,32,44,56,76].entries()) {
    const r = 1.5+2.18*j;
    b.ring('slate',x,z,0.135,r,r,0.088,48);
    for (let i=0; i<n; i++) {
      const t = tau*i/n + j*0.2, u = x + r*cos(t), v = z + r*sin(t);
      b.floor(i%4 ? 'ice' : 'amber',u,v,0.225,0.225,0.144);
      nozzles.push([u,v,9.8-j*1.35,t*3 + j*0.68]);
    }
  }
  jets(p,nozzles);
  const torches = [];
  for (const [x,z] of towers) {
    p.rigid(x,z,b => {
      b.disc('slate',0,0,-0.4,1.48,1.48,0.86,10);
      b.lathe('ivory',0,0,0,[[1.31,0.46],[1.26,0.87],[1.08,9.73]],10);
      for (let i=0; i<10; i++) {
        const t = i*tau/10, u = t+tau/10;
        const pt = (t,h,r=1.305-h*0.018) => [r*cos(t),h,r*sin(t)];
        b.rod('bronze',pt(t,0.46),pt(t,9.98),0.076,0.063,5);
        for (const h of [1.01,3.2,6.2,8.52]) {
          const top = h+(h===8.52 ? 1.04 : 1.84);
          b.quad(h>5 ? 'amber' : 'ice',pt(t, h),pt(u,h),pt(u,top),pt(t,top));
          const m = (t+u)/2;
          for (const a of [t,u])
            b.rod('bronze',pt(a,h),pt(m,top,1.31-top*0.018),0.034,0.025,4);
        }
      }
      for (const h of [0.86,3,5.3,6,8.35,9.65])
        b.lathe('bronze',0,0,h,[[1.39-h*0.018,0],[1.39-h*0.018,0.14]],10);
      b.lathe('faience',0,0,5.4,[[1.27,0],[1.26,0.64]],10);
      b.disc('slate',0,0,9.72,1.27,1.27,0.24,10);
    });
    const fire = p.moving(x,9.93,z,b => {
      for (let j=0; j<6; j++) {
        const t = j*tau/5, u = j ? 0.64*cos(t) : 0, v = j ? 0.64*sin(t) : 0;
        const h = j ? 2.45 + sin(j*3.4) : 4.5;
        b.rod('ruby',[u,0,v],[u*1.18,h*0.49,v*1.24],0.4,0.23,6);
        b.rod('amber',[u*1.18,h*0.49,v*1.24],[u+0.28,h,v],0.24,0,6);
        b.rod('fluorescent',[u*1.38,0,v*1.38],[u*1.27,h*0.63,v*1.21],0.21,0,5);
      }
    });
    torches.push(fire);
    p.floor('lampPool',x,z,15,15,0.21);
  }
  p.effects.push((t, sky) => {
    torches.forEach((g,i) => {
      g.visible = sky !== 'day';
      g.rotation.y = 1.7*t + i;
      g.scale.y = 0.48 + 1.05*(0.5+0.5*sin(2*t+i*1.7))**3 + 0.13*sin(14*t+i);
    });
    return sky !== 'day';
  });
  p.post('fire',1654,-6286,-0.4,4.1);
  p.post('jets',1614,-6303,-0.53,3.9);
}

function amphitheater(p) {
  const x = 1599, z = -6272;
  p.paving.disc('porcelain',x,z,0.046,24,24,0.036,48);
  const pt = (t,r,y) => [x-r*cos(t),y,z+r*sin(t)];
  for (let i=0; i<9; i++) {
    const r = 12+i, h = 0.44+i*0.34;
    for (const s of [-1,1]) for (let j=0; j<13; j++) {
      const a = s*(0.076 + 1.082*j/13), b = a+s*1.082/13;
      p.quad('ivory',pt(a,r,0.08),pt(b,r,0.08),pt(b,r,h),pt(a,r,h));
      p.quad('stoneRose',pt(a,r,h),pt(b,r,h),pt(b,r+1,h),pt(a,r+1,h));
      p.quad('earth',pt(a,r,h+0.04),pt(b,r,h+0.04),pt(b,r+0.43,h+0.04),pt(a,r+0.43,h+0.04));
      if (i===8) p.quad('brick',pt(a,21,0),pt(b,21,0),pt(b,21,h),pt(a,21,h));
    }
  }
  // Tensioned cloth between six radial trusses, peaking at the horns.
  const cloth = (j,v) => {
    const t = -1.19+j*0.476, sag = sin(PI*(j%1));
    return pt(t,9+14.5*v-1.6*v*sag,10.6-4.1*v-1.44*sag+2.8*(j/2.5-1)**4-1.56*sin(PI*v));
  };
  for (let i=0; i<5; i++) for (let j=0; j<9; j++) for (let k=0; k<5; k++) {
    const u = i+j/9, v = k/5;
    p.quad('white',cloth(u,v),cloth(u+1/9,v),cloth(u+1/9,v+0.2),cloth(u,v+0.2));
    if (!k) beam(p,'amber',cloth(u,0),cloth(u+1/9,0),0.12);
  }
  for (let i=0; i<=5; i++) {
    const t = -1.19+i*0.476;
    const a = pt(t,22,0.1), b = cloth(i,1);
    p.rod('steel',a,b,0.22);
    p.rod('white',pt(t,22,4),cloth(i,0.4),0.165);
    for (let j=0; j<5; j++) {
      const q = cloth(i,j/5), r = cloth(i,(j+1)/5);
      p.rod('steel',q,r,0.13);
      p.rod('white',q,[r[0],r[1]-0.64,r[2]],0.064,0.064,5);
    }
    if (i===0 || i===5) {
      for (const s of [-1,1]) p.rod('white',pt(t,8+s,0),pt(t,9+s*0.28,16),0.12);
      for (let j=0; j<16; j++)
        p.rod('steel',pt(t,8+j*0.045,j),pt(t,8+(j+1)*0.045,j+1),0.077);
      p.rod('slate',pt(t,9,16),cloth(i,1),0.052);
    }
  }
  p.paving.disc('plank',x,z,0.09,6.2,7.45,0.13,32);
  p.paving.ring('amber',x,z,0.235,6.2,7.45,0.095);
  p.rigid(x,z,b => {
    for (const s of [-1,1]) {
      b.box('slate',-1,0.12,s*7.7,1.12,2.3,0.95);
      for (const h of [0.8,1.74]) b.ball('iron',-0.4,h,s*7.7,0.114,0.34,0.34,8);
    }
    b.rod('slate',[1,0.1,0],[1,1.77,0],0.034);
    b.rod('iron',[1,1.77,0],[1.36,1.91,0],0.068);
    panel(b,'stage',-8.51,8.48,0,7.25,-PI/2);
    beam(b,'slate',[-8.56,8.48,-3.69],[-8.56,8.48,3.69],0.065,1.9);
    for (const s of [-1,1]) b.rod('iron',[-8.56,9,s*3],[-8.56,10.55,s*3],0.05);
  });
  p.floor('lampPool',x,z,16,16,0.255);
}

function rider(p) {
  const x = 1625, z = -6240;
  p.paving.disc('porcelain',x,z,0.04,8,8,0.06,36);
  for (let i=0; i<20; i++) p.paving.ring('stoneRose',x,z,0.107,8,8,4.75,3,i*tau/20,0.15);
  p.rigid(x,z,b => {
    b.box('slate',0,-0.3,0,4.38,1.82,1.76);
    b.box('steel',0,1.52,0,4.55,0.14,1.9);
    panel(b,'horse',0,0.95,0.895,2.8);
    const metal = 'rail';
    b.ball(metal,0,3.03,0,1.2,0.62,0.48,11);
    for (const s of [-1,1]) for (const j of [-1,1]) {
      const h = s===-1 && j===1 ? 0.46 : 0;
      const knee = [0.96*s-h,2.26+0.6*h,j*0.28];
      b.rod(metal,[0.84*s,3.05,j*0.25],knee,0.235,0.115);
      b.rod(metal,knee,[1.12*s+0.85*h,1.69+h,j*0.28],0.126,0.083);
    }
    b.rod(metal,[-0.84,3.08,0],[-1.28,3.97,0],0.46,0.245);
    b.rod(metal,[-1.28,3.97,0],[-1.86,3.58,0],0.24,0.16);
    b.rod(metal,[0.88,3.33,0],[1.49,2.42,0],0.2,0.15);
    b.rod(metal,[1.49,2.42,0],[1.8,1.83,0],0.16,0.03);
    b.rod('teal',[0,3.48,0],[0.12,4.47,0],0.28,0.34);
    b.ball(metal,0.08,4.8,0,0.23,0.32,0.24,8);
    for (const s of [-1,1]) {
      b.rod(metal,[-1.26,4.03,0.114*s],[-1.17,4.32,0.14*s],0.085,0.01);
      b.rod(metal,[0,3.52,0.12*s],[-0.21,2.73,0.54*s],0.17,0.083);
      const hand = s>0 ? [0.55,4.94,0.38] : [-0.73,3.92,-0.24];
      b.rod(metal,[0.12,4.42,0.21*s],hand,0.14,0.092);
      b.rod('bronze',[-0.73,3.92,-0.24],[-1.74,3.55,0.15*s],0.024);
    }
  });
  p.floor('lampPool',x,z,9,9,0.21);
}

function relief(p) {
  p.rigid(1645,-6264,b => {
    b.box('slate',0,-0.6,0,10,1.34,1.46);
    for (let i=-3; i<=3; i++) {
      const h = 2.52+1.85*cos(i*0.9), x = i*1.35;
      b.box('umber',x,0.7,0,1.26,h,0.18);
      for (const s of [-1,1]) {
        const at = j => [x+s*(0.26+0.26*sin(j*0.69)),0.76+h*j/12,0.13];
        for (let j=0; j<11; j++) b.rod('amber',at(j),at(j+1),0.039,0.024,4);
      }
    }
    // Chased gold figure, radiating halo and curling flames.
    b.ball('amber',0,3.64,0.22,0.8,0.83,0.07,18);
    b.ball('earth',0,3.63,0.29,0.714,0.75,0.07,18);
    b.ball('bronze',0,3.44,0.37,0.34,0.42,0.14,12);
    b.rod('bronze',[0,1,0.38],[0,3.18,0.38],0.86,0.43,9);
    for (const s of [-1,1]) {
      b.rod('bronze',[0,2.92,0.44],[s*1.44,3.86,0.37],0.22,0.091);
      b.rod('amber',[s*0.83,1,0.47],[s*1.86,2.41,0.27],0.16,0.012);
    }
    panel(b,'ebrahim',0,0.49,0.75,2.4);
  });
  p.path([[1631,-6254],[1645,-6259],[1652,-6284]],4,'pavers');
  p.floor('lampPool',1645,-6262,12,12,0.22);
}

export function firePark(p) {
  kitchens(p,'khoone','bene','gap');
  p.paving.floor('pavers',1572,-6354,24,10,0.065,4);
  bistro(p,1575,-6354,'rail');
  p.tree(1559,-6357,6,'cypress');
  p.lantern(1584,-6355);
  p.path([[1599,-6328],[1615,-6330],[1628,-6338],[1640,-6334],[1651,-6310]],4,'porcelain',0.065);
  p.path([[1629,-6288],[1624,-6260],[1621,-6250],[1614,-6241],[1620,-6226]],8,'pavers',0.077);
  p.path([[1621,-6287],[1608,-6282],[1602,-6273]],5,'plank',0.073);
  flameCourt(p);
  amphitheater(p);
  rider(p);
  relief(p);
  for (const s of [-1,1]) {
    for (let i=0; i<4; i++) {
      const x = 1623+1.6*i+s*6.7, z = -6258-i*8;
      p.bed(x,z,1.28,3.16,(i+s)%2 ? 'honey' : 'rose');
      if (i%2===0) p.lantern(x,z-3.85);
    }
    p.bench(1625+s*7.9,-6227,0);
    for (let j=0; j<5; j++) {
      p.tree(1670+s*5+2*sin(j),-6337+j*19,7+j*0.7,j%2 ? 'cedar' : 'plane');
      p.tree(1642+s*11,-6231+j*15,7+j%3,j%2 ? 'plane' : 'cypress');
    }
    p.bed(1625+s*5.7,-6249,3.2,1,'rose');
  }
  p.post('park',1621,-6274,-0.05,4.8);
  p.tree(1601,-6325,9);
  p.post('nature',1612,-6222);
  p.lantern(1604,-6298,5.8);
  p.lantern(1660,-6320,5.8);
}

function lighthouse(p) {
  const x = 1655, z = -6008;
  p.paving.disc('pavers',x,z,0.06,10,10,0.05,40);
  p.paving.ring('ivory',x,z,0.12,9.2,9.2,0.22);
  p.rigid(x,z,b => {
    b.disc('slate',0,0,-0.57,2.58,2.58,1.14,24);
    b.lathe('white',0,0,0,[[2.32,0.52],[1.61,12.6],[2.18,13.43],[2.18,14.12]],32);
    for (const h of [3.8,7.82,11.86]) {
      const r = 2.39-h*0.059;
      b.lathe('red',0,0,h,[[r,0],[r-0.027,0.41]],32);
    }
    for (let j=0; j<4; j++) {
      const t = j*PI/2, pt = (u,y) => [(2.4-0.058*y)*cos(t)+u*sin(t),y,(2.4-0.058*y)*sin(t)-u*cos(t)];
      for (const h of [2,6,10]) b.quad('slate',pt(-0.2,h),pt(0.2,h),pt(0.2,h+0.81),pt(-0.2,h+0.81));
    }
    b.disc('white',0,0,14.12,2.27,2.27,0.16,24);
    b.lathe('red',0,0,15.98,[[1.62,0],[1.62,0.14],[0,1.32]],24);
    b.rod('iron',[0,17,0],[0,18,0],0.064);
    b.ball('ruby',0,17.92,0,0.14);
    for (let j=0; j<16; j++) {
      const at = (i,r,h) => [r*cos(i*tau/16),h,r*sin(i*tau/16)];
      b.rod('white',at(j,2.16,14.24),at(j,2.16,15.09),0.046);
      b.rod('white',at(j,2.16,15.09),at(j+1,2.16,15.09),0.052);
      if (j%2) b.rod('slate',at(j,1.22,14.28),at(j,1.22,16.03),0.09);
    }
    b.ball('amber',0,15.24,0,0.56,0.72,0.56);
    b.box('slate',-2.27,0.57,0,0.15,2.22,1.08);
  });
  const optic = p.moving(x,15.22,z,b => {
    b.rod('slate',[-0.83,0,0],[-0.46,0,0],0.36,0.71,12);
    b.rod('fluorescent',[0.38,0,0],[1.21,0,0],0.5,0.135,12);
  });
  p.effects.push(t => { optic.rotation.y = t*1.43; return true; });
  p.post('light',1649,-6003,0.8,3.4);
  for (const s of [-1,1]) {
    p.bed(x,z+s*6.8,3.5,1.36,s>0 ? 'plum' : 'rose');
    p.lantern(x-5.3,z+s*6.8);
  }
}

export function ports(p) {
  // Simorgh, a small garden west of Shahidi.
  p.paving.disc('pavers',1496,-6111,0.04,8.35,8.35,0.065);
  p.rigid(1496,-6111,b => {
    b.disc('ivory',0,-0.02,-0.35,1.6,1.6,1.45,12);
    b.ball('teal',0,2,0,0.68,1.2,0.52);
    b.ball('goldLight',0.36,3.14,0,0.48);
    b.rod('bronze',[0.56,3.14,0],[1.54,3.08,0],0.25,0);
    for (const s of [-1,1]) for (let i=0; i<9; i++) {
      const t = i*0.111;
      b.rod(['teal','jade','enamelBlue'][i%3],[s*0.34,1.62+t,0],
        [s*(4.4-t*t*2.08),2.34+3.16*t, -0.5],0.34,0.035);
    }
  });
  p.post('simorgh',1500,-6108,0,3);
  for (const s of [-1,1]) {
    p.tree(1496+s*8,-6111,9);
    p.bed(1496+s*4.4,-6107,2.85,1.1,'honey');
  }
  p.path([[1620,-6226],[1614,-6209],[1611,-6183],[1612,-6154],[1616,-6132],[1627,-6105],
    [1642,-6079],[1660,-6054],[1670,-6037]],4.8,'plank');
  for (let i=0; i<11; i++) {
    const z = -6215+i*17, x = 1627+0.32*Math.max(0,z+6122);
    p.tree(x+8*sin(i),z,8+i%4,i%2 ? 'cypress' : 'plane');
    p.tree(x+18,z+5,9+i%3,'cedar');
    if (i%2) p.lantern(x-11,z);
  }
  lighthouse(p);
  kitchens(p,'kolbeh','venice');
  p.path([[1570,-6008],[1646,-6008]],5,'pavers',0.081);
  p.paving.floor('pavers',1614,-5962,22,26,0.08,4);
  bistro(p,1613,-5962,'red');
  bistro(p,1617,-5949,'rail');
  p.path([[1650,-5997],[1640,-5988],[1637,-5977],[1636,-5920],[1637,-5886],[1636,-5863]],6);
  p.path([[1642,-5971],[1667,-5951],[1689,-5938],[1690,-5898],[1690,-5848]],5,'pavers');
  p.post('nature',1638,-6012,0.67);
  p.post('port',1666,-5929,0.48);
  p.paving.disc('porcelain',1676,-5930,0.05,10,7,0.06,32);
  p.rigid(1676,-5930,b => {
    // A cutaway dhow with raised stem, reefed jib and pennant.
    for (const s of [-1,1]) {
      for (let j=0; j<12; j++) {
        const pt = (i,k) => {
          const u = i/6-1;
          return [u*(4.9+1.55*k),0.09+k*(1.68+0.79*u*u),s*(1.23+0.49*k)*(1-u*u)];
        };
        b.quad('plank',pt(j,0),pt(j+1,0),pt(j+1,1),pt(j,1));
        beam(b,'ivory',pt(j,1),pt(j+1,1),0.19);
        if (j%2) b.ball('slate',...pt(j,0.665),0.154,0.154,0.17,6);
      }
    }
    b.rod('earth',[-1,0,0],[-1,11.6,0],0.155,0.09);
    sail(b,'white',[-0.86,10.8,0],[5.87,2.65,0],[-0.86,2.38,0.65]);
    sail(b,'ivory',[-1.2,9.64,0],[-1.17,2.26,0.5],[-5.93,2.66,0]);
    b.quad('red',[-1,11.63,0],[1.36,11.17,0],[-1,10.89,0],[-1,11.63,0]);
  });
  p.rigid(1658,-5948,b => {
    b.disc('stoneRose',0,0,-0.45,1.45,1.45,1.01,10);
    b.rod('slate',[0,0.61,0],[0,3.94,0],0.22,0.16);
    b.box('slate',0,3,0,2.42,0.24,0.23);
    for (const s of [-1,1]) {
      b.rod('slate',[0,0.58,0],[s*1.45,1.44,0],0.22,0.13);
      b.rod('slate',[s*1.29,1.36,0],[s*1.64,2.03,0],0.32,0);
    }
  });
  for (let i=0; i<7; i++) {
    p.tree(1644,-5973+i*17,7+i%3,i%2 ? 'plane' : 'cypress');
    p.tree(1705,-5941+i*14,8+i%3);
    if (!(i%2)) {
      p.bench(1640,-5971+i*17,PI/2);
      p.lantern(1640,-5969+i*17);
      p.lantern(1685,-5948+i*14);
    }
  }
  for (const z of [-5982,-5926,-5908]) p.bed(1648,z,1.75,4.2,'rose');
}

function carousel(p) {
  const x = 1723, z = -5778;
  p.paving.disc('pavers',x,z,0.06,9.5,9.5,0.05,32);
  p.rigid(x,z,b => {
    b.disc('trainBlue',0,0,-0.98,5.07,5.07,1.88);
    b.disc('goldLight',0,0,0.74,5.11,5.11,0.11);
    b.rod('cherry',[0,0.87,0],[0,6.51,0],0.63,0.4,12);
    for (let j=0; j<24; j++) {
      const xy = (i,h,r=5.52) => [r*cos(i*tau/24),h,r*sin(i*tau/24)];
      const key = j%2 ? 'ivory' : 'red';
      b.quad(key,xy(j,4.67),xy(j+1,4.67),xy(j+1,6.51,0.38),xy(j,6.51,0.38));
      b.quad(key,xy(j,4.7),xy(j+1,4.7),xy(j+1,4.19),xy(j,4.19));
      b.ball('goldLight',...xy(j,4.17),0.14,0.14,0.14,5);
    }
    b.ball('amber',0,6.57,0,0.42,0.63);
  });
  const ride = p.moving(x,0.92,z,b => {
    b.disc('stoneRose',0,0,0,4.96,4.96,0.17,24);
    for (let i=0; i<10; i++) {
      const t = tau*i/10, h = 1.24 + 0.23*sin(4*t), k = i%2 ? 'ivory' : 'honey';
      const at = (u,y,r=3.63) => [r*cos(t)-u*sin(t),y,r*sin(t)+u*cos(t)];
      b.rod('bronze',at(0,0),at(0,4.51),0.071);
      b.rod(k,at(-0.48,h),at(0.47,h),0.28,0.25,8);
      b.rod(k,at(0.38,h),at(0.56,h+0.57),0.22,0.18);
      b.rod(k,at(0.54,h+0.56),at(0.88,h+0.43),0.18,0.13);
      b.rod('red',at(-0.24,h+0.16),at(0.13,h+0.16),0.17);
      for (const s of [-1,1]) {
        b.rod(k,at(s*0.4,h),at(s*0.58,h-0.58),0.119,0.061);
      }
      b.rod('steel',at(0,0,2.38),at(0,0.95,2.38),0.04);
    }
  });
  p.effects.push(t => { ride.rotation.y = -0.51*t; return true; });
  p.post('rides',1715,-5779,0.89,4.2);
}

function clock(p) {
  const x = 1735, z = -5742;
  p.rigid(x,z,b => {
    b.disc('brick',0,0,-0.87,5,5,1.97);
    b.disc('leaf',0,0,1.1,4.87,4.87,0.24);
    for (let i=0; i<28; i++)
      b.ball(i%2 ? 'rose':'honey',4.47*cos(i*tau/28),1.43,4.47*sin(i*tau/28),0.46,0.26,0.46,5);
  });
  const face = p.moving(x,3.83,z,b => {
    b.disc('slate',0,0,-0.19,3.72,3.72,0.25,40);
    b.ring('amber',0,0,0.075,3.6,3.6,0.13,40);
    for (let j=0; j<60; j++) {
      const t = tau*j/60, r = j%5 ? 3.18 : 2.71;
      beam(b,j%5 ? 'ivory' : 'ice',[r*sin(t),0.105,r*cos(t)],[3.32*sin(t),0.105,3.32*cos(t)],j%5 ? 0.06 : 0.19);
    }
    b.ball('amber',0,0.38,0,0.23);
  });
  face.rotation.x = -1.02;
  const hands = [1.92,2.75,3.23].map((r,i) => {
    const g = p.moving(x,3.83,z,b => {
      b.box(['amber','fluorescent','ruby'][i],0,0.15+0.045*i,r/2-0.38,0.21-0.067*i,0.038,r+0.76);
    });
    face.add(g);
    g.position.set(0,0,0);
    return g;
  });
  p.effects.push(() => {
    const t = Date.now()/1000 + 12600;
    for (let i=0; i<3; i++) hands[i].rotation.y = -tau*t/[43200,3600,60][i];
    return true;
  });
  p.post('clock',1730,-5748,PI,3.4);
  p.path([[1708,-5771],[1724,-5757],[1734,-5749]],3.5);
}

// Keep the existing Abrisham pedestrian deck, including its access ramp.
// The yoke and short fan of stays are on the north bank, clear of Hemmat.
function silk(p) {
  const x = 1685, z = -5764, base = height(x,z);
  for (const s of [-1,1]) {
    const at = t => [x+s*(5-3.95*sin(t*2.68)),base+25*t,z+6*sin(PI*t)-3*t];
    for (let j=0; j<12; j++) {
      const a = at(j/12), b = at((j+1)/12);
      p.level.rod('trainBlue',a,b,0.62,0.61,10);
      p.level.rod('ice',[a[0],a[1],a[2]-0.61],[b[0],b[1],b[2]-0.61],0.067);
    }
    for (let j=0; j<6; j++) {
      const u = 1684.9 - j*0.713, v = -5766.1+j*4.29;
      const t = j*4.35/149;
      const deck = Math.max(height(u,v),height(1684.9,-5766.1)*(1-t)+height(1661.7,-5618.8)*t);
      p.level.rod('white',at(0.79+0.04*j),[u+s*1.41,deck+5.34,v],0.063);
    }
  }
  p.post('silk',1682,-5784,2.93,3.8);
}

export function terraces(p) {
  kitchens(p,'wood','grill','social','viuna','pier','fish','island');
  p.path([[1592,-5814],[1604,-5815],[1612,-5809],[1625,-5800],[1644,-5796],[1664,-5794],
    [1685,-5797],[1701,-5801],[1719,-5812],[1730,-5822]],6.5);
  p.path([[1690,-5848],[1690,-5828],[1689,-5796],[1686,-5781]],5.8,'pavers',0.073);
  p.path([[1636,-5863],[1641,-5858],[1656,-5843],[1673,-5827],[1691,-5826],[1713,-5826]],4,'plank',0.114);
  p.paving.floor('plank',1728,-5827,30,24,0.067,3.6);
  p.paving.floor('plank',1623,-5813,37,17,0.074,3.6);
  p.post('wood',1612,-5814,1.13,4.2);
  for (const [x,z,k] of [[1607,-5809,'brick'],[1615,-5803,'ivory'],[1628,-5799,'teal'],
    [1647,-5809,'rose'],[1663,-5835,'teal'],[1726,-5819,'teal'],[1737,-5822,'honey']])
    bistro(p,x,z,k);
  // The island court's four uneven white sails share one mast.
  p.rigid(1730,-5826,b => {
    b.rod('steel',[0,-2,-1],[0,10,-1],0.23,0.116);
    const corners = [[-14,6,-9],[11,4.9,-9],[11,5.5,11],[-14,4.3,11]];
    for (let j=0; j<4; j++) {
      const a = corners[j], u = corners[(j+1)%4];
      b.rod('white',[a[0],-2,a[2]],a,0.18,0.12);
      sail(b,j%2 ? 'white':'ivory',a,u,[0,9.6,-1]);
      for (let i=1; i<=7; i++) {
        const t = i/8;
        b.ball('goldLight',a[0]*(1-t)+u[0]*t,a[1]*(1-t)+u[1]*t-0.68,a[2]*(1-t)+u[2]*t,0.095,0.15,0.095,5);
      }
    }
  });
  for (let i=0; i<6; i++) {
    p.tree(1702,-5891+21*i,i%2 ? 8:10,'plane');
    p.tree(1679,-5900+18*i,8,'cypress');
    p.lantern(1684,-5900+18*i);
  }
  for (let i=0; i<5; i++) {
    p.bed(1654+i*8,-5787,2.8,1.13,i%2 ? 'rose' : 'honey');
    p.lantern(1653+i*8,-5798);
  }
  carousel(p);
  clock(p);
  silk(p);
}
