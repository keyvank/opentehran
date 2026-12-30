import { arch, beam } from '../architecture.js';
import { polygon } from '../scenery.js';
import { tau } from '../plaza.js';
import { mosque, tea, theater } from './shahr-plan.js';

const { cos, sin, PI } = Math;
const sides = [-1, 1];

function entrance(b, x, z, width) {
  b.box('slate', x, .1, z, width, 3.17, .18);
  for (const s of sides) {
    const u = x + s * width * .24;
    b.box('windowLight', u, .22, z-.105, width*.45, 2.92, .04);
    for (const y of [.53, 2.64]) b.box('bronze',u,y,z-.18,width*.46,.094,.1);
    b.box('bronze',x+s*.22,1,z-.222,.05,.77,.1);
  }
}

function mask(b, x, y, z, s) {
  b.ball('stoneRose',x,y,z,.95,1.34,.32,14);
  b.ball('bronze',x,y-.08,z-.34,.137,.31,.095,6);
  for (const d of sides) {
    const a = x + d*.38;
    b.ball('umber',a,y+.265,z-.296,.196,.091,.059,8);
    beam(b,'patina',[a-.22*d,y+.52,z-.31],[a+.22*d,y+.52+s*.131,z-.28],.067,.06);
  }
  const p = i => [x+i*.084,y-.54+s*(.2-(i/5)**2*.27),z-.31];
  for (let i=-5; i<5; i++) b.rod('cherry',p(i),p(i+1),.057,.06,5);
}

export function playhouse(b) {
  // The long hall tapers and turns with the alley, while the short
  // entrance face follows Behesht Street rather than the hall axis.
  for (let i=0; i<4; i++) {
    const a = theater[i], p = theater[(i+1)%4];
    b.wall('bond',a,p,.01,11.86,i%2 ? 18 : 8,5.1);
    b.wall('carved',a,p,11.86,.41);
    b.wall('patina',a,p,.1,.79);
  }
  polygon(b,'stucco',theater,12.27,4);
  b.frame([916.5,2038,.117], () => {
    b.floor('pavers',0,-2.16,17.4,5.8,.12,3);
    b.box('stucco',0,.12,-.16,16.75,11.73,.45);
    b.box('cherry',0,.27,-.55,10.32,10.64,.42);
    for (let i=-7;i<=7;i++) {
      const u = i*.63;
      b.box('canopy',u,4.32,-.82,.38,6.51,.21);
      b.box('red',u-.12,4.36,-.95,.067,6.42,.09);
    }
    // Marquee, framed posters and two small sculpted masks.
    b.box('slate',0,3.55,-1.47,12.96,.28,2.4);
    b.box('bronze',0,3.82,-1.52,13.13,.14,2.45);
    b.box('umber',0,3.96,-1.32,12.88,1.49,2.57);
    b.sign(3,0,4.66,-2.72,7.39,PI);
    for (let i=-16;i<=16;i++) b.ball('goldLight',i*.389,3.64,-2.72,.073,.067,.067,5);
    for (const s of sides) {
      const u = s*6.79;
      b.box('bond',u,.14,-.84,2.65,11.29,1.45);
      b.box('bronze',u,1.03,-1.618,2.34,6.66,.35);
      b.box('slate',u,1.16,-1.84,2.12,6.39,.14);
      b.box(s>0 ? 'cobalt' : 'cherry',u,1.24,-1.928,1.98,6.21,.08);
      const t = s===1 ? 21 : 22;
      b.sign(t,u,2.13,-2.042,2.17,PI);
      // Hand-drawn sunburst and a silhouette of a proscenium on each bill.
      for (let i=0;i<13;i++) {
        const a = i*PI/12;
        beam(b,'honey',[u,4.46,-2.021],[u+.83*cos(a),4.46+2.29*sin(a),-2.021],.019,.051);
      }
      b.ball('stoneRose',u,4.19,-2.042,.53,.69,.059);
      b.box('goldLight',u,7.84,-1.68,2.12,.071,.54);
      for (const d of sides) b.box('carved',u+d*1.27,.1,-1.69,.19,11.4,.28);
      b.box('carved',u,11.38,-1.16,3.08,.42,2.09);
      b.floor('lampPool',u,-2.44,9,7,.21);
      mask(b,1.32*s,8.2,-1.34,s);
      entrance(b,1.54*s,-.95,2.9);
    }
    b.box('goldLight',0,10.99,-1.07,10.72,.081,.22);
    for (const x of [-4.25,4.25]) {
      b.box('glass',x,1.14,-1.07,1.76,1.4,.19);
      b.box('carved',x,1.07,-1.33,1.92,.1,.7);
      b.sign(23,x,2.86,-1.29,1.89,PI);
    }
  });
}

function books(b, u, z, y, n) {
  const colours = ['cherry','cobalt','bronze','rail','plum','stoneRose'];
  for (let i=0;i<n;i++) {
    const x = u+(i-n*.5)*.167;
    const h = .46+.08*cos(i*7.1);
    b.box(colours[(i*5+Math.floor(y*4))%6],x,y,z,.149,h,.2);
    b.box('ivory',x,y+h-.109,z-.109,.13,.025,.012);
  }
}

function wing(b, x, z, w, d, h) {
  b.frame([x,z,.1], () => {
    b.box('stucco',0,0,0,w,h,d);
    b.box('carved',0,h,0,w+.79,.51,d+.79);
    b.box('bronze',0,h+.5,0,w+.47,.14,d+.47);
    for (const s of sides) {
      const a = s*(d/2+.083), v = s*(w/2+.083);
      for (let y=1;y<h-2.6;y+=3.8) {
        b.box('windowLight',0,y,a,w-.97,2.27,.14);
        b.box('glass',v,y,0,.14,2.27,d-.97);
        b.box('carved',0,y-.18,a,w-.69,.193,.65);
        b.box('carved',v,y-.18,0,.65,.193,d-.69);
        b.box('iron',0,y+1.81,a+s*.08,w-.97,.065,.09);
      }
      for (let k=1; k<w/2; k+=2) {
        for (const side of sides) {
          b.box('carved',k*side,.17,a+s*.22,.19,h-.17,.48);
          b.box('stucco',v+s*.22,.17,k*side,.24,h-.17,.46);
        }
      }
    }
  });
}

export function library(b) {
  wing(b,996,1994,40,40.8,11.63);
  b.frame([953,1992.5,.1], () => {
    // The west path passes under the smaller reading room.
    b.floor('pavers',0,0,31,3.8,.112,3.1);
    b.box('stucco',0,3.67,0,24,4.1,24.1);
    b.box('carved',0,7.77,0,24.77,.5,24.8);
    for (const s of sides) {
      b.box('bond',0,.01,7*s,24,3.68,10.1);
      b.box('windowLight',0,4.13,12.11*s,22.82,2.7,.19);
      b.box('glass',12.04*s,4.13,0,.18,2.7,22.82);
      for (let i=-5;i<=5;i++) {
        b.box('carved',i*2,4,12.31*s,.14,3,.44);
        b.box('carved',12.31*s,4,i*2,.44,3,.14);
      }
      for (const x of [-7,0,7]) {
        b.box('glass',x,.67,1.96*s,5.6,2.12,.15);
        b.box('light',x,3.52,0,3.14,.18,.19);
      }
    }
    b.floor('lampPool',0,0,28,5,.24);
  });
  // A glazed upper connection preserves the north/south path between wings.
  b.frame([970,1992,.1], () => {
    b.box('glass',0,3.71,0,12.02,3.66,11.22);
    for (const y of [3.58,7.24]) b.box('carved',0,y,0,12.16,.33,11.73);
    for (let i=-5;i<=5;i++) for (const s of sides)
      b.box('bronze',i,3.75,5.68*s,.109,3.57,.14);
  });
  b.frame([996,1994,.1], () => {
    b.floor('pavers',0,-24.3,36,9.3,.114,4);
    b.box('slate',-2,.14,-21.24,17.07,6.97,1.23);
    b.box('carved',-2,4.27,-22.38,17.91,.37,4.26);
    b.sign(4,-2,5.82,-22.08,11.14,PI);
    entrance(b,-2,-21.97,3.87);
    for (const s of sides) {
      const x = -2+s*5;
      b.box('earth',x,.55,-21.99,4.25,3.15,.22);
      for (let j=0;j<4;j++) {
        const y = .73+.694*j;
        b.box('stoneRose',x,y,-22.22,4.2,.056,.48);
        books(b,x,-22.35,y+.041,23);
      }
      b.wall('clear',[x-2.12,-22.53],[x+2.12,-22.53],.6,3.16);
      b.box('goldLight',x,4.18,-23.14,5.4,.081,.14);
      b.floor('lampPool',x,-23.45,12,9,.21);
    }
    b.bed(12,-23.67,8,1.68,'rose',85);
    // Open folio on the book garden plinth.
    b.box('bond',11,.1,-23.67,2.9,1.29,1.18);
    for (const s of sides) {
      const page = (u,y,v) => [11+s*u,y+.42*u,-23.67+v];
      beam(b,'bronze',page(0,1.44,0),page(1.82,1.44,0),1.88,.17);
      beam(b,'ivory',page(.017,1.6,0),page(1.74,1.65,0),1.78,.26);
      for (let k=0;k<6;k++)
        beam(b,'cast',page(.22,1.764,k*.204-.56),page(1.51,1.815,k*.204-.56),.031,.02);
    }
  });
  b.road([970,1984],[976,1954],5.42,.094,'walk');
  b.sign(28,970,4.81,1985.8,4.47,PI+.1);
}

export function amphitheater(b) {
  const x = 1026, z = 1802;
  const a = -PI/2+.55, span = tau-.52;
  b.disc('pavers',x,z,.05,21.69,21.69,.059,54);
  b.disc('walk',x,z,.108,10.8,10.8,.031,38);
  b.road([1029,1790],[1036,1770],4.61,.111,'pavers');
  const p = (t,r,y) => [x+r*cos(t),y,z+r*sin(t)];
  for (let j=0;j<7;j++) {
    const r = 13.59+j*1.14, y = .48+j*.39;
    b.ring(j%2 ? 'stucco' : 'carved',x,z,y,r+1.14,r+1.14,1.15,54,a,span);
    for (let i=0;i<54;i++) {
      const t = a+i*span/54, v = t+span/54;
      b.quad('bond',p(t,r,y-.4),p(v,r,y-.4),p(v,r,y),p(t,r,y));
      if (i%9 < 8) beam(b,'earth',p(t,r+.48,y+.13),p(v,r+.48,y+.13),.44,.22);
    }
  }
  for (let i=0;i<54;i++) {
    const t = a+i*span/54, v = t+span/54;
    b.quad('bond',p(t,21.61,.05),p(v,21.61,.05),p(v,21.61,3.72),p(t,21.61,3.72));
    beam(b,'carved',p(t,21.61,3.72),p(v,21.61,3.72),.34,.17);
    if (i%6===0) {
      b.rod('iron',p(t,21.42,3.11),p(t,21.42,5.51),.064);
      b.ball('light',...p(t,21.42,5.6),.26,.36);
    }
  }
  for (const t of [a,a+span]) b.quad('bond',p(t,13.59,.08),p(t,21.61,.08),p(t,21.61,3.72),p(t,13.59,.48));
  b.frame([1025,1811,.07], () => {
    b.box('earth',0,.07,0,12.06,.52,5.22);
    b.box('carved',0,.58,0,12.2,.17,5.31);
    b.box('canopy',0,.75,2.36,11.81,4.97,.31);
    for (let i=-10;i<=10;i++) {
      const a = i*PI/21;
      b.rod('bronze',[0,1.03,1.94],[5.3*sin(a),1.11+4.33*cos(a),1.92],.071,.11);
    }
    b.ball('honey',0,1.23,1.85,1.19,1.13,.19);
    for (const s of sides) {
      b.box('slate',s*5.61,.72,-1,.81,1.53,.61);
      for (const y of [1.11,1.83]) b.ball('iron',s*5.61,y,-1.33,.29,.29,.084,7);
      b.rod('steel',[s*5.61,.64,1.37],[s*5.61,6.3,1.37],.121);
      b.quad('ivory',[0,6.41,-2.5],[s*6.13,5.51,-3.18],[s*6.2,6.6,2.83],[0,6,2.81]);
      for (let k=0;k<4;k++) b.ball('light',s*(1.33+k*1.19),.84,-2.23,.117);
    }
    b.sign(14,0,4.6,1.67,6.44,PI);
    b.floor('lampPool',0,-2,12,6,.86);
  });
}

function samovar(b, u, v) {
  b.lathe('bronze',u,v,1.08,[[.25,0],[.17,.146],[.28,.34],[.32,.68],[.24,.76],
    [.31,.79],[.13,.86],[.17,.92],[0,.94]],12);
  b.rod('cast',[u,1.5,v-.15],[u,1.5,v-.52],.039);
  b.rod('cast',[u,1.5,v-.52],[u,1.39,v-.52],.044);
  b.ball('ivory',u,2.12,v,.177,.153,.177,8);
  b.rod('ivory',[u+.07,2.09,v],[u+.33,2.23,v],.068,.033);
}

export function teaGarden(b) {
  b.frame(tea, () => {
    b.floor('pavers',0,-18.96,15.87,10.41,.138,3);
    b.box('bond',0,.04,2.51,14.18,5.39,34.23);
    b.box('bronze',0,5.42,.26,15,.36,40.12);
    b.box('teal',0,5.76,.26,15.17,.23,40.19);
    b.box('faience',0,4.73,-19.49,14.8,.73,.5);
    b.sign(6,0,4.56,-19.95,6.43,PI);
    entrance(b,0,-14.89,3.74);
    for (const s of sides) {
      b.box('windowLight',s*4.38,1,-14.65,4.22,2.7,.24);
      for (let j=0;j<8;j++) {
        const v = -12.06+j*4.04;
        b.box('glass',7.11*s,1.13,v,.19,2.44,3.67);
        b.box('carved',7.19*s,.94,v,.38,.16,3.78);
      }
      const x = s*4.61;
      b.box('earth',x,.12,-20.9,3.6,.47,2.62);
      b.box('faience',x,.59,-20.9,3.61,.065,2.62);
      b.box('canopy',x,.64,-19.93,3.44,.33,.41);
      b.box('cast',x,.64,-21,1.6,.43,.83);
      samovar(b,x,-21);
      for (const d of sides) b.lathe('ivory',x+d*.56,-21.16,1.08,[[.076,0],[.109,.162],[0,.166]],7);
      for (const u of [2.4,6.7]) {
        b.lathe('carved',s*u,-18.9,.13,[[.28,0],[.23,.28],[.168,.41],[.168,3.22],[.36,3.52]],10);
        b.ball('goldLight',s*u,3.41,-19.62,.159,.29);
      }
      b.floor('lampPool',x,-20.8,11,10,.23);
    }
    for (const u of [-4.55,0,4.55]) arch(b,'faience',u,3.02,-18.99,2.03,1.26,.197,1.61);
    b.sign(30,-4.47,2.66,-15.08,3.84,PI);
  });
  b.frame(mosque, () => {
    b.floor('pavers',0,-4,22,10,.139,3);
    b.box('stucco',0,.05,.95,18.12,5.68,7.24);
    b.box('faience',0,4.84,0,18.52,.88,9.68);
    b.box('teal',0,5.72,0,18.84,.24,10.09);
    b.lathe('faience',0,0,5.95,[[3.41,0],[3.41,.93],[3.77,1.41],[3.42,2.14],
      [2.6,3.21],[1.26,4.15],[.13,4.98]],28);
    b.rod('bronze',[0,10.77,0],[0,12.25,0],.083,.022);
    b.ball('bronze',0,11.36,0,.235);
    for (const x of [-5.25,0,5.25]) {
      b.box('earth',x,.09,-2.86,3.76,3.11,.34);
      for (let i=-5;i<=5;i++) b.box('bronze',x+i*.33,.66,-3.07,.049,2.24,.07);
      arch(b,'teal',x,2.63,-4.14,2.42,2.23,.21,1.49);
    }
    for (const s of sides) {
      for (const u of [2.7,7.8]) {
        b.lathe('carved',u*s,-4.1,.14,[[.32,0],[.33,.42],[.22,.55],[.22,2.5],[.37,2.78]],8);
        b.ball('light',u*s,2.75,-4.5,.117,.23);
      }
      b.bed(8.7*s,-6.54,3.8,1.44,'rose');
    }
    b.sign(15,0,5.28,-5,4.25,PI);
  });
  b.frame([1337,1900,-.52], () => {
    b.disc('pavers',0,0,.08,3.68,3.68,.04,18);
    b.disc('carved',0,0,.12,1.36,1.36,.62,8);
    b.disc('poolTile',0,0,.74,1.21,1.21,.04,8);
    b.lathe('faience',0,0,.78,[[.52,0],[.46,1.53],[.64,1.67],[0,1.94]],8);
    for (let i=0;i<4;i++) {
      const u = cos(i*PI/2), v = sin(i*PI/2);
      b.rod('bronze',[.34*u,1.19,.34*v],[.94*u,1.19,.94*v],.058);
      b.rod('spray',[.94*u,1.19,.94*v],[.99*u,.77,.99*v],.028);
    }
    b.sign(18,0,1.99,-.61,2.28,PI);
  });
}
