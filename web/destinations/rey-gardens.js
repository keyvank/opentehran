import { screen } from './rey-plan.js';
import { PI, sides, tau, sin, cos, noise, cream, iron, ink, wood, gold, teal, jade } from './rey-craft.js';

function dome(b,x,z,h,r,k='turquoise') {
  b.lathe('mosaic',x,z,h,[[r*0.81,-0.46],[r*0.81,r*0.29]],32);
  b.lathe(gold,x,z,h,[[r*0.83,0.12*r],[r*0.83,0.17*r]],32);
  const shell=[[0.78,0.23],[0.94,0.42],[1,0.73],[0.94,0.99],[0.8,1.19],
    [0.61,1.34],[0.29,1.51],[0.05,1.69],[0,1.75]];
  const pt=(i,j,d) => [x+(shell[j][0]*r+d)*cos(i),h+shell[j][1]*r,z+(shell[j][0]*r+d)*sin(i)];
  for (let i=0;i<32;i++) {
    const a=i*tau/32, t=a+tau/32;
    for (let j=1;j<shell.length;j++) {
      b.quad(k,pt(a,j-1,0),pt(t,j-1,0),pt(t,j,0),pt(a,j,0),0.5,0.5);
      if (i%2===0 && j<8)
        b.quad(i%4?jade:gold,pt(a,j-1,0.022),pt(a+0.013,j-1,0.022),
          pt(a+0.013,j,0.022),pt(a,j,0.022));
    }
  }
  b.lathe(gold,x,z,h+r*1.67,[[0.17,0],[0.13,0.3],[0.31,0.52],[0.12,0.79],[0.04,1.76]],10);
}
function bay(b,x,z,w,h,top='mosaic') {
  const r=w*0.4;
  b.wall(ink,[x-r,z],[x+r,z],0.46,h*0.72);
  b.arch(x,z+0.11,r,h*0.59,h*0.32,w*0.078,0.23,top,'sand',0,10);
  for (let i=-3;i<=3;i++) {
    const x0=x+i*r*0.266;
    b.wall(i%2?0x577672:0x427882,[x0-r*0.107,z+0.02],[x0+r*0.107,z+0.02],
      0.63,h*0.63);
  }
  b.box(wood,x,h*0.51,z+0.05,w*0.86,0.09,0.11);
  b.box('sand',x,0.34,z+0.15,w,0.19,0.31);
}
function portal(b,z,r,y,depth) {
  b.arch(0,z,r,y,r*1.08,0.66,depth,'mosaic','turquoise',y+r*1.08+1.66);
  for (const s of sides) {
    b.box(teal,s*(r+0.66),0,z,0.27,y+r*1.08+1.88,depth+0.12);
    b.box('sand',s*(r+0.66),0,z,0.37,0.69,depth+0.32);
    b.disc(gold,s*(r+0.66),z,y+r*1.08+1.85,0.16,0.16,0.41,7);
  }
  b.box('turquoise',0,y+r*1.08+1.66,z,2*r+1.77,0.17,depth+0.33);
}
function memorials(b,x,z,cols,rows,scale=1) {
  for (let i=0;i<cols;i++) for (let j=0;j<rows;j++) {
    const u=x+(i-(cols-1)/2)*1.61*scale, v=z+(j-(rows-1)/2)*2.68*scale;
    const c=[0xc9cbc5,0xb3b6b7,0x57616a,0xe9ddd3,0xd7d8d1][(i+j*3)%5];
    b.box(c,u,0.1,v,1.16,0.095,2.14);
    b.floor((i+j*3)%5===2?cream:iron,u,v-0.18,0.64,0.071,0.203);
    b.floor((i+j*3)%5===2?cream:iron,u,v+0.035,0.43,0.041,0.203);
    if ((i+j*3)%11===0) {
      b.box(c,u,0.14,v-0.96,1.16,0.49,0.16);
      b.box(0xba2a38,u,0.21,v+0.27,0.44,0.082,0.11);
    }
  }
}

function takhti(b) {
  b.at(26,111,PI,() => {
    b.floor('pave',0,0,15,12,0.126,2);
    // Modern open concrete memorial: a slab canopy, deep patterned screens.
    b.box('sand',0,3.8,0,11.44,0.49,7.88);
    b.floor('sand',0,0,11.44,7.88,3.8,2);
    for (const s of sides) {
      b.box('sand',s*5,0,0,0.51,3.89,6);
      b.box('stone',s*3.93,0,-2.89,2.17,3.89,0.53);
      for (let i=0;i<4;i++) b.box(0xb9b1a3,s*4.68,0.29+i*0.91,0,0.16,0.14,5.95);
      b.box(ink,s*3.83,0.44,-2.58,1.61,2.94,0.09);
      b.sign(s*3.83,1.98,-2.52,1.55,s>0?'جهان پهلوان':'غلامرضا تختی',
        s>0?'Jahan Pahlavan':'Gholamreza Takhti','#1f373c');
    }
    for (const y of [0.16,0.82,1.66,2.49,3.51]) b.box('sand',0,y,-3,6,0.29,0.51);
    for (const x of [-2.6,-0.8,1.22,2.53]) b.box('sand',x,0,-3,0.23,3.85,0.51);
    b.box(0xa6c0b5,0,0.11,0,1.53,0.14,2.95);
    b.box(0x418877,0,0.25,0,1.25,0.38,2.64);
    b.box(0x72aa90,0,0.62,0,1.28,0.068,2.68);
    b.box(0xba2349,-0.17,0.69,0.18,0.35,0.045,0.23);
    b.sign(0,4.01,3.96,2.65,'آرامگاه تختی','Takhti Memorial','#445555');
    b.tree(7,3,7.6,'plane');
    b.tree(-8,1,7.8);
  });
}
function dehkhoda(b) {
  b.at(-146,27,PI,() => {
    b.floor('pave',-5,-6,26,27,0.124,2);
    b.box('old',0,0,0,8.5,4.54,6.51);
    b.box('sand',0,4.39,0,8.99,0.38,6.97);
    b.box('turquoise',0,4.19,0,8.62,0.17,6.61);
    for (let i=-1;i<2;i++) bay(b,i*2.56,3.29,2.43,3.08,'sand');
    b.sign(0,3.65,3.36,3.32,'علی‌اکبر دهخدا','Ali Akbar Dehkhoda');
    for (const s of sides) b.tree(6*s,1,7);
    for (let i=0;i<3;i++) memorials(b,-11+i*5,-11,2,3);
    b.flowers(0,4.27,4.6,0.77);
    b.post(-7,7,3.5,'ابن بابویه','Ibn Babawayh  →');
  });
}
export function garden(b) {
  b.floor('pave',0,0,64,69,0.106,2.6);
  b.floor('pave',0,0,6.2,96,0.137,2.5);
  b.path([[-173,0],[-100,0],[0,0]],5,'pave',0.128);
  b.path([[-146,0],[-146,20]],3.8);
  b.path([[40,-130],[32,-38],[35,43],[26,100],[26,107]],4.77);
  b.path([[0,39],[35,39]],3.6,'trail');
  b.path([[0,0],[44,0]],4.33);
  b.path([[-110,0],[-110,-8],[-35,-8],[-35,-37],[33,-37]],2.72,'trail');
  b.floor('pave',-77,0,66,55,0.081,3);
  for (const s of sides) {
    for (let i=0;i<10;i++) {
      b.tree(-164+13.2*i,4.3*s,7.7+noise(i+s)*3,i%4?'cypress':'plane');
      if (i%2) b.lamp(-167+13.2*i,3.42*s);
    }
    for (let i=0;i<4;i++) memorials(b,-102+16*i,s*15.3,7,6);
    for (let i=0;i<7;i++) b.tree(34+5.25*s,49+i*8.46,7.39+noise(i)*2);
    memorials(b,11.9*s,51,7,5);
    memorials(b,11.9*s,73,7,5);
    memorials(b,11.9*s,96,7,5);
    for (let i=0;i<4;i++) b.tree(s*4.26,47+i*12,8.4,'plane');
    for (let i=0;i<5;i++) {
      b.tree(s*26, -27+i*13, 8.1+noise(i)*1.5);
      b.lamp(s*19,-24+i*12);
    }
  }
  b.post(-45,-2.98,3.77,'آرامستان ابن بابویه','Ibn Babawayh',PI/2);
  b.post(31,35,3.45,'آرامگاه تختی','Takhti  ·  75 m',PI);
  b.box('brick',0,-0.4,0,32,8.44,28);
  b.box('sand',0,0,0,32.36,0.93,28.27);
  b.box('mosaic',0,7.19,0,32.38,0.71,28.45);
  b.box('sand',0,7.98,0,32.6,0.42,28.71);
  for (const s of sides) b.at(0,0,s===1?0:PI,() => {
    b.at(0,0,PI/2,() => {
      for (const x of [-11,-6.8,6.8,11]) bay(b,x,16.05,3.29,6.7);
      b.wall(wood,[-2.42,16.2],[2.42,16.2],0.29,5.16);
      b.arch(0,16.29,2.47,3.24,2.8,0.44,0.69,'mosaic',teal,7.3);
      b.sign(0,6.83,16.67,3.64,'شیخ صدوق','Sheikh Saduq');
    });
    for (const x of [-13,-8,8,13]) bay(b,x,14.04,3.76,6.6);
    for (let i=-3;i<=3;i++) {
      b.at(22,i*6.28,PI/2,() => {
        b.arch(0,0,2.67,2.9,1.87,0.47,1.12,'brick','mosaic',5.38,10);
      });
    }
    b.box('sand',22,5.34,0,3.18,0.31,44.08);
    b.floor('sand',22,0,3.18,44.08,5.34,2);
    b.wall(ink,[-4.34,14.21],[4.34,14.21],0.19,7.25);
    for (let i=-8;i<=8;i++) b.box(gold,i*0.49,0.28,14.27,0.052,5.74,0.13);
    portal(b,15.2,4,4.22,1.89);
    b.sign(0,9.43,16.19,4.56,'آرامگاه شیخ صدوق','Sheikh Saduq');
    b.flowers(8,19,6.3,1.9);
    b.flowers(-8,19,6.3,1.9);
    for (const u of [-12,12]) b.tree(u,26,8.43,'plane');
  });
  b.at(0,0,0,() => {
    b.disc('brick',0,0,7.63,7.3,7.3,2.67,12);
    dome(b,0,0,10.03,7.51);
  },true);
  takhti(b);
  dehkhoda(b);
}

export function shrine(b) {
  b.floor('pave',0,0,34,25,0.108,2.15);
  b.path([[0,-17],[0,24]],4);
  b.arch(0,0,3,3.22,2.77,0.55,7.5,'brick','turquoise',7.1);
  b.sign(0,6.59,3.81,3.57,'هادی و زینب خاتون','Hadi & Zeynab Khatoon');
  for (const [x,z,w,d] of screen) {
    b.box('sand',x,0,z,w,6.04,d);
    b.box('mosaic',x,5.33,z,w+0.33,0.58,d+0.33);
    for (const s of sides) b.at(x,z,s<0?PI:0,() => {
      for (const u of [-3.61,0,3.61]) bay(b,u,4.05,2.96,5.14);
    });
    b.at(x,z,0,() => dome(b,0,0,6,4.05,x>0?'mosaic':'turquoise'),true);
    b.tree(x,8.46,8);
    b.lamp(x*0.6,8.46);
    b.flowers(x,6.2,7.89,1.36);
  }
}
export function javan(b) {
  b.oval('pave',0,0,12,12,0.123,2.3);
  b.path([[0,0],[0,8],[10,16],[15,26]],4);
  b.box('brick',0,-0.2,0,9,5.9,10);
  b.box('old',0,0,0,9.28,0.84,10.3);
  b.box('brick',0,5.65,0,9.4,0.39,10.31);
  b.box('turquoise',0,5.41,0,9.19,0.26,10.12);
  b.disc('brick',0,0,5.88,3.9,3.9,0.99,8);
  dome(b,0,0,6.65,3.38,'brick');
  for (const s of sides) {
    b.at(0,0,s*PI/2,() => {
      for (const i of [-3,0,3]) bay(b,i,4.58,2.94,4.59,'brick');
    });
    b.tree(7.46*s,1,7.94);
    b.tree(6*s,10,7.3,'plane');
    b.lamp(s*3.6,8.6);
    b.flowers(s*3.53,6.7,2.3,1.3);
  }
  b.wall(wood,[-1.42,5.19],[1.42,5.19],0.19,3.26);
  b.box(iron,0,0.19,5.23,0.052,3.32,0.06);
  b.arch(0,5.21,1.46,2.37,1.53,0.43,0.69,'brick','turquoise',5.42);
  b.sign(0,4.93,5.58,3.41,'بقعه جوانمرد قصاب','Javanmard-e Ghassab');
}
export function tuti(b) {
  b.floor('pave',7,-4,40,25,0.09,2.17);
  b.floor('pave',0,-9,4.13,51,0.116,2.36);
  b.path([[-16,10],[36,9]],3.6);
  for (const s of sides) {
    for (let j=0;j<4;j++) {
      b.tree(4.8*s,-23+j*9.56,j%2?8.23:10.4,j%3?'cypress':'plane');
      b.lamp(3.43*s,-26+j*10);
    }
    memorials(b,s*9,-3,4,7);
    b.flowers(5*s,7,4.61,1);
  }
  memorials(b,21,-4,8,8);
  b.post(-2.87,1,2.95,'باغ طوطی','Bagh-e Tuti',PI);
  b.arch(0,8.75,2.5,2.98,2.46,0.55,0.91,'brick','turquoise',6.77);
  b.at(0,8.75,PI,() => b.sign(0,6.19,0.48,3.17,'باغ طوطی','Bagh-e Tuti'));
}

export function bibi(b) {
  // On this hillside the ends of the court differ by ~12 m in the DEM.
  // Each room has a level roof and a buried plinth, not one tilted block.
  b.floor('pave',0,0,23,31,0.12,2.2);
  b.path([[4,-9],[4,0],[26,0],[28,6]],3.48);
  b.path([[15,-14],[15,26]],2.2,'trail');
  for (let i=-2;i<=2;i++) {
    b.at(-6,i*6,-PI/2,() => {
      b.box('rubble',0,-3.18,0,6.09,9.5,11);
      b.box('sand',0,6.19,0,6.23,0.41,11.26);
      b.box('brick',0,5.83,0,6.18,0.34,11.14);
      bay(b,0,5.56,4.63,5.47,'brick');
      b.box('sand',0,-2.9,5.62,6,3.45,0.32);
    },true);
  }
  b.at(-6,-3,0,() => {
    b.disc('stone',0,0,3.1,4.52,4.52,5.47,12);
    dome(b,0,0,8.21,4.84);
  },true);
  for (const s of sides) {
    b.at(5,s>0?12:-13,s>0?PI:0,() => {
      b.box('stone',0,-2.27,0,10,7.73,s>0?6:5);
      b.box('sand',0,5.4,0,10.3,0.39,s>0?6.24:5.24);
      for (const u of [-3,0,3]) bay(b,u,s>0?3.11:2.61,2.8,5.34,'brick');
    },true);
    b.box('stone',11,-0.3,8.76*s,1.01,5.1,12.58);
    b.box('sand',11,4.8,8.76*s,1.21,0.31,12.62);
    b.lamp(13.6,4*s,3.88);
    b.tree(17,8*s,6,'plane');
  }
  b.at(11,0,-PI/2,() => {
    portal(b,0,2.45,3.52,1.32);
    b.sign(0,7.31,0.69,3.56,'بی‌بی شهربانو','Bibi Shahrbanu');
  },true);
  for (let j=0;j<9;j++) {
    const u=-23+5.3*j, h=noise(j)*8+7;
    b.lathe(j%2?'rock':'strata',u,-24.7,-1.7,[[5.3,0],[4.74,3.6],[3.14,h],[0,h+1.2]],7);
  }
  // Exposed southern overlook and low parapet.
  b.path([[-13,19],[15,19]],3.4);
  b.box('rubble',1,0,21,30,0.83,0.5);
  b.post(16,16,2.87,'چشم‌انداز ری','Rey panorama',-PI/2);
}
