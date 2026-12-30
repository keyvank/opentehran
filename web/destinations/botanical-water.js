import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { polygon } from '../scenery.js';
import { brook, ponds, plots } from './botanical-plan.js';
import { wood, dark, stone, brass, pair } from './botanical-batch.js';

const { cos, sin, PI } = Math;
const teal = 0x176c72, red = 0xbd351b;

function lake(b, name) {
  const p = ponds[name], salt = name === 'salt';
  polygon(b, 'pond', p, 0.089, 6);
  for (let j = 0; j < p.length; j++) {
    const [x,z] = p[j], [u,v] = p[(j+1) % p.length];
    const n = Math.ceil(Math.hypot(u-x,v-z) / 2.5);
    if (salt) b.road([x,z],[u,v], 4, 0.07, 'walk');
    for (let k = 0; k < n; k++) {
      const a = x + (u-x)*k/n, d = z + (v-z)*k/n;
      if (j % 4 === 1 || b.rand() < 0.23) b.rock(a, d, 0.88, 0.68, 0.2 + 0.49*b.rand(),
        0.064, salt ? 0xf1dfbf : 0x877761);
      if (b.rand() < 0.43) b.spray(salt ? 'red' : 'reeds', a, d, salt ? 0.39 : 1.1 + b.rand(), 1.4);
    }
  }
}

function leaves(b, x, z, count, r = 2.5) {
  for (let i = 0; i < count; i++) {
    const t = i * 2.4, u = x + r * cos(t) * Math.sqrt(i/count), v = z + r * sin(t) * Math.sqrt(i/count);
    b.disc(i % 2 ? 0x84a640 : 0x416936, u, v, 0.114 + i % 3 * 0.008, 0.32, 0.265, 0.022, 9);
    if (i % 5) continue;
    for (let j = 0; j < 11; j++) {
      const a = tau * j / 11, q = (f, w, h) => [u + cos(a)*f + sin(a)*w,h,v + sin(a)*f - cos(a)*w];
      b.quad(j % 2 ? 0xffdfdf : 0xf492bb, q(0,0,0.17), q(0.12,-0.062,0.21),
        q(0.24,0,0.27+j%3*0.038),q(0.12,0.062,0.21));
    }
    b.lathe(0xffc729, u,v,0.17,[[0.054,0],[0.06,0.08],[0,0.09]],6);
  }
}

// Keep the walking surface within a step of the city's collision surface.
// The stronger crown is in the arched rails and lattice, not the deck.
function bridge(b, x, z, yaw, half, ink, width = 3.38) {
  const p = (t,s,h) => [x + t*cos(yaw) - s*sin(yaw), h, z + s*cos(yaw) + t*sin(yaw)];
  const rise = t => 1 - (t/half)**2, w = width/2;
  for (let j = 0; j < 56; j++) {
    const t = (j/28 - 1)*half, u = t + half/28;
    const h = 0.164 + 0.104 * rise(t);
    b.quad(j % 2 ? 0xbe9060 : 0xad7e55, p(t,-w,h),p(t,w,h),p(u,w,h),p(u,-w,h));
  }
  for (const s of pair) {
    const side = s*w;
    const q = (j,top) => {
      const t = (j/6 - 1)*half;
      return p(t,side,top ? 1.17 + rise(t) * 0.68 : 0.16 + rise(t)*0.12);
    };
    for (let j = 0; j < 13; j++) {
      b.rod(ink, q(j,0), q(j,1), 0.106, 0.093, 5);
      if (!j) continue;
      for (const top of [0,1]) {
        beam(b,ink,q(j-1,top),q(j,top),0.18,0.145);
        beam(b,ink,q(j-1,top),q(j,1-top),0.079,0.085);
      }
    }
    for (const t of pair) {
      const [a,,d] = p(t*half,side,0);
      b.box(ink,a,0.08,d,0.27,1.34,0.27);
      b.ball(brass,a,1.48,d,0.16,0.13,0.16,6);
    }
  }
}

function spout(b, x, z, base, span, y) {
  for (let j = 0; j < 9; j++) {
    const a = tau*j/9;
    const p = t => [x + span*cos(a)*(1-t),base + 4*y*t*(1-t),z + span*sin(a)*(1-t)];
    for (let k = 0; k < 7; k++) b.rod('flow', p(k/7),p((k+1)/7),0.045,0.055,4);
  }
}

export function square(b) {
  b.patch('flagstone', 0,0,21,21,0.1,56);
  for (const r of [21.5,59.8,100]) b.ring('pavers',0,0,0.107,r+1.6,r+1.6,3.2,80);
  b.ring(stone,0,0,0.12,19.7,19.7,0.23);
  b.disc(stone,0,0,0.1,8.35,8.35,0.41,48);
  b.patch('pond',0,0,8.04,8.04,0.518,48);
  b.ring(teal,0,0,0.54,8.19,8.19,0.19);
  for (let k = 0; k < 4; k++) {
    const a = k*PI/2, c = cos(a), s = sin(a);
    const p = (u,v) => [u*c-v*s,u*s+v*c];
    b.path([p(8,0),p(18.5,0)],2.98,'flagstone',0.17);
    b.path([p(8,0),p(18,0)],2.2,'pond',0.19);
    for (const d of pair) {
      const [u,v] = p(13.45,1.3*d);
      b.box(stone,u,0.09,v,k%2 ? 0.3 : 11.1,0.18,k%2 ? 11.1 : 0.3);
      b.path([p(21,4.7*d),p(99,4.7*d)],3.4);
      b.path([p(38,38*d),p(70.5,70.5*d)],3.8);
      b.tree(...p(71,13*d),11,'cypress');
      b.tree(...p(82,26*d),9,'plane');
      b.benchAt(...p(17,9*d),a+PI/2);
      b.lantern(...p(23,8*d),2.65);
      // Eight triangular rose plots, with curved borders outside.
      for (let j = 0; j < 12; j++) {
        for (let t = 0; t <= j; t++) {
          const [x,z] = p(23+j*1.48, d*(8.4+t*1.65));
          b.spray(['red','pink','white','butter'][(k + (d+1)/2 + Math.floor(t/3))%4],
            x,z,1.04+0.22*b.rand(),2.14);
        }
      }
      b.path([p(42,0),p(42,d*42)],3.3);
      for (let j = 0; j < 21; j++) {
        const t = a + d * (0.17+j*0.0284);
        b.spray(k % 2 ? 'white' : 'red',51*cos(t),51*sin(t),1.1,2.1);
        b.spray(k % 2 ? 'red' : 'pink',53*cos(t),53*sin(t),1.1,2.1);
      }
    }
    for (let i = 0; i < 9; i++) b.tree(...p(92, -56+i*14), 8+3*b.rand(), i%2 ? 'plane' : 'cypress');
  }
  b.lathe(stone, 0,0,0.5,[[1.5,0],[1.35,0.44],[0.74,0.68],[0.53,1.14],[0.65,1.6]], 14);
  // Folded, two-tone lotus petals frame the fountain head.
  for (let j = 0; j < 12; j++) {
    const a = j * tau/12;
    const p = (r,t,y) => [r*cos(a+t),y,r*sin(a+t)];
    for (const d of pair) b.quad(d<0 ? 0x30a99d : 0x6fd0c0,p(0.43,0,1.25),
      p(1.59,0.25*d,1.91),p(2.31,0,2.65),p(1.48,0,2.11));
    b.lathe('light',6*cos(a),6*sin(a),0.514,[[0.15,0],[0.13,0.095],[0,0.096]],6);
  }
  spout(b,0,0,0.52,6,2.93);
  b.rod('flow',[0,1.3,0],[0,5.1,0],0.33,0.075,9);
  b.welcome('lotus', 1, 4.86, 3.25);
  b.guide(2, 9.7,-88,PI);
  b.guide(3, -95,8,PI/2);
  b.board('damask',-23,24,1.6);
  b.welcome('rose', -1, 4.7, 3.55);
}

export function terraces(b) {
  b.guide(1, 12,-389,PI*0.67);
  b.path([[0,-102],[0,-280]], 28, 'flagstone', 0.06);
  for (let j = 0; j < 9; j++) {
    const z = -116-j*18;
    b.box(stone,0,0,z,4.9,0.35,15.4);
    b.floor('pond',0,z,4.48,15.08,0.37,3);
    b.road([0,z+7.61],[0,z+9.91],2.96,0.193,'pond');
    for (let k = -2; k <= 2; k++) {
      b.rod('flow',[0,0.37,z+k*2.9],[0,k === 0 ? 1.75 : 0.96,z+k*2.9],0.071,0.035,5);
    }
    for (const d of pair) {
      b.box(teal, 2.37*d,0.31,z,0.16,0.12,15.38);
      b.bed(['pink','tulip','daisy'][j%3],d*9,z,1.56,6.42,0.7);
      b.tree(d*12.6,z,13,'cypress');
      b.tree(d*12.6,z+8,11,'cypress');
      b.lantern(d*7,z+8);
    }
  }
  b.board('cypress',9,-182,-PI/2);
  b.board(plots.north.i,8.8,-175,0);
}

function waterfall(b, x, z, a, height) {
  const c = cos(a), s = sin(a);
  const p = (r,t) => [x+c*r-s*t,z+s*r+c*t];
  for (let j = 0; j < 3; j++) {
    const h = height*(1-j*0.29);
    b.rock(...p(j*3-3,0),4.8-j*0.48,4.5-j*0.28,h,0,0x776b5a);
    for (const d of pair) {
      b.rock(...p(j*3-3,4*d),3.6-j*0.44,2.43,h*(0.78+b.rand()*0.43),0,0x9e8671);
      b.spray('leaves', ...p(j*3-2.5,4*d), 2.74,3.85,h*0.82);
      b.tree(...p(-3+j*3,8.3*d), 7.7+b.rand()*5, 'cypress');
    }
  }
  const point = (r,t,y) => {
    const [u,v] = p(r,t); return [u,y,v];
  };
  // Three lips, fanned sheets and a second set of moving white ribbons.
  for (let i = 0; i < 3; i++) {
    const high = height*(1 - i*0.29), low = i === 2 ? 0.12 : height*(0.71 - i*0.29);
    for (let j = -4; j <= 4; j++) {
      const w = 0.447, dr = 0.27*sin(j*9), v = j*w;
      const q = (t,u) => point(-2 + i*3 + t*3.47 + dr, v+u+(i*0.19+t*0.24)*sin(j),
        high-(high-low)*t*t + 0.085);
      for (let k = 0; k < 5; k++) {
        const t = k/5;
        b.quad('flow',q(t,0),q(t,w),q(t+0.2,w),q(t+0.2,0),0.18,0.43);
        if (j%2) b.rod('spray',q(t,0),q(t+0.2,0),0.087,0.106,4);
      }
      b.rock(...p(-2+i*3+3.46+dr,v),0.51,0.46,0.31,low,0xd4e7df);
    }
  }
}

export function alborz(b) {
  lake(b, 'alborz');
  waterfall(b, 555,-26,-2.49,10.8);
  b.path(brook, 5.15, 'pond', 0.087);
  b.path([[459,-83],[479,-55],[496,-47],[513,-34],[534,-28],[570,-10]], 2.9);
  b.path([[535,-101],[533,-65],[539,-48],[553,-49],[586,-73]], 3);
  for (let j = 1; j < brook.length; j++) {
    const [x,z] = brook[j];
    for (const d of pair) {
      b.rock(x+3.14*d,z-1.6*d,1.39,1.1,1.2*b.rand()+0.22);
      b.spray('iris',x+3.93*d,z-1.71*d,0.98,1.54);
    }
  }
  b.welcome('alborz', 1, 5.8, 3.8);
  b.welcome('falls', -1, 5.3, 5.1);
  b.board('juniper',487,-53,0.45);
  b.specimen('willow', 549,-52,7.88);
  b.specimen('leaves', 517,-30,6.5);
  bridge(b,494,-102,-0.28,5.3,wood);
}

export function rockGarden(b) {
  lake(b, 'rock');
  lake(b, 'herbs');
  waterfall(b,-218,-291,2.04,8);
  b.path([[-259,-189],[-255,-220],[-253,-245],[-232,-267],[-248,-307]], 3.1);
  b.path([[-245,-214],[-219,-233],[-181,-209]],2.5);
  for (let j = 0; j < 31; j++) {
    const t = j/31;
    const x = -229+48*t, z = -261+45*t;
    b.spray(j%2 ? 'iris':'reeds',x,z,0.88+b.rand()*0.61,1.52);
    if (j%3 === 0) b.rock(x-1,z+0.87,1.41,0.72,0.75);
  }
  b.benchAt(-237,-272,0.49);
  b.benchAt(-244,-244,-2.6);
  b.welcome('rock');
  b.welcome('torrent',-1,4.7,4.3);
  b.board('iris',-232,-252,0.83);
  leaves(b,-211,-253,34);
  leaves(b,-378,-98,38);
}

export function eastAsia(b) {
  b.patch('pond',610,-306,11,17,0.1,40);
  b.path([[587,-333],[590,-314],[594,-306],[598,-306]],3);
  b.path([[589,-305],[597,-295],[610,-284],[625,-290],[627,-305],[622,-306]],3.1);
  b.ring(stone,610,-306,0.14,11.41,17.4,0.42,42);
  bridge(b,610,-306,0,12.74,red);
  for (const [x,z] of [[591,-312],[607,-326],[623,-316],[629,-293],[594,-287]]) {
    b.specimen('cherry',x,z,5.7+b.rand()*1.77);
    b.bed('pink',x+1,z-1,2.21,1.45,0.74);
    b.rock(x-1.3,z-0.1,1.61,1.25,1.55);
  }
  for (const [x,z] of [[598,-303],[622,-309]]) {
    b.lathe(0x978c7a,x,z,0,[[0.51,0],[0.41,0.21],[0.13,0.39],[0.15,1.33],[0.48,1.47],[0.41,1.59]],8);
    b.box('light',x,1.59,z,0.48,0.49,0.48);
    b.lathe(0x595449,x,z,2.08,[[0.8,0],[0.6,0.065],[0.1,0.47],[0.13,0.59],[0,0.75]],6);
    for (const d of pair) for (const t of pair) b.box(dark,x+0.245*d,1.55,z+0.245*t,0.076,0.6,0.076);
  }
  b.specimen('willow',617,-292,6.8);
  b.specimen('copper',615,-327,7.8);
  leaves(b,610,-296,33);
  b.board('cherry',592,-308);
  b.welcome('china',-1,5,4.9);
}

export function caspian(b) {
  lake(b,'khazar');
  b.path([[291,-259],[314,-233],[331,-214],[350,-203]],5.71,'pond',0.093);
  b.path([[298,-120],[317,-156],[331,-181],[335,-198],[339,-214],[346,-230]],3.5);
  b.path([[333,-198],[346,-193],[360,-177],[382,-173],[412,-170],[427,-176],[449,-191]],2.73);
  bridge(b,339,-213,-1.13,6.7,0xeee9d9);
  for (let k = 0; k < 19; k++) {
    const x = 323+k*0.5, z = -181-k*1.69;
    if (k % 3 === 0) b.tree(x,z,13+b.rand()*5,'oak');
    b.spray('leaves',x+1.12,z,1.34,2.91);
    b.spray('leaves',x+11,z,1.12,2.64);
  }
  b.specimen('copper',330,-198,9.78);
  b.specimen('willow',365,-182,11.91);
  b.specimen('gold',353,-188,9.12);
  b.benchAt(393,-173,PI);
  b.board('ironwood',330,-192);
  b.board('fern',337,-186);
  b.welcome('caspian',-1);
  b.welcome('khazar',1,4.2,5.3);
  leaves(b,383,-190,28);
}

export function arboretum(b) {
  lake(b,'east');
  lake(b,'west');
  b.path([[-350,310],[-326,321],[-302,324],[-278,326]],6.5,'pond',0.1);
  b.path([[-391,237],[-375,268],[-357,301],[-350,313]],4,'pond',0.094);
  b.path([[-391,237],[-430,182],[-420,132]],3.34,'pond',0.095);
  b.path([[-420,244],[-372,253],[-335,275],[-311,303],[-303,315],[-303,350]],3.2);
  b.path([[-307,310],[-286,286],[-226,269],[-188,254],[-145,265],[-120,293]],3.3);
  bridge(b,-303,324,PI/2,8.7,0xf5ebdf);
  bridge(b,-385,248,-0.39,6.4,0xf5ebdf);
  bridge(b,-418,197,-0.3,6.2,0xf5ebdf);
  for (const [x,z] of [[-291,313],[-269,301],[-206,282],[-344,303],[-369,334],[-151,279]])
    b.specimen('willow',x,z,8.23+b.rand()*3.72);
  for (let j = 0; j < 8; j++) {
    b.specimen(j%2 ? 'cherry' : 'cedar',-213+j*7.1,240+sin(j)*2,6.3+j%3*1.47);
    b.bed(j%2 ? 'pink':'white',-213+j*7.1,246,2.53,1.3,0.74);
  }
  for (let j = 0; j < 5; j++) b.tree(-221+j*10,230,16,'cedar');
  b.benchAt(-222,275);
  b.board('magnolia',-191,249);
  b.board('willow',-293,311);
  b.welcome('arboretum');
  b.welcome('bridges');
  leaves(b,-279,327,38);
}

export function lilies(b) {
  b.patch('pond',256,91,9,6.2,0.095);
  for (const dx of pair) {
    for (let j = 0; j < 18; j++) {
      const t = 1.2 * sin(j*2.4);
      b.spray(j%3 ? 'reeds' : 'iris', 256+8.78*dx*cos(t),91+6.11*sin(t),1.2+b.rand()*0.8,1.3);
    }
    leaves(b,256+dx*3.81,91+dx,35,3.4);
  }
  b.board('lily',253,98);
  b.welcome('lilies',-1,3.74,4.62);
}

export function salt(b) {
  lake(b,'salt');
  b.path([[599,309],[583,334],[583,363],[571,380],[596,403],[634,396]],3.9);
  for (let i = 0; i < 6; i++)
    b.bed('red',593+6*i,355+cos(i)*1.3,3.5,1.77,0.39);
  b.board('samphire',588,364);
  b.welcome('salt',-1,4.64,4.51);
}

export function orchard(b) {
  lake(b,'fruit');
  b.path([[2,-479],[2,-631]],4.7);
  for (const s of pair) {
    b.path([[2,-537],[s*27,-537],[s*27,-605],[2,-605]],2.75);
    for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) {
      const x = 2 + s * (8.52+k*9.3), z = -542-i*7.26;
      if (k === 2) continue;
      if (i >= 5 && s > 0) b.specimen('leaves',x,z,3.87,0.03,k ? 0xefbf37 : 0xa92e26);
      else if (i % 3 === 1) b.specimen('cherry',x,z,4.03);
      else b.tree(x,z,4.8,'plane');
    }
    b.lantern(2+s*3.5,-615);
  }
  b.board('pomegranate',9,-590,-PI/2);
  b.welcome('fruit',1,5.08,4.17);
  b.benchAt(8,-629,PI);
}
