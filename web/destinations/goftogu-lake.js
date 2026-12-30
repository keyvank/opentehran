import { beam, arch } from '../architecture.js';
import { tau } from '../plaza.js';
import { polygon } from '../scenery.js';
import { fountains, pair, lakes, tables, cafe, cafeWalls, scholars } from './goftogu-plan.js';

const { cos, sin, PI } = Math;

function bust(b,x,z,id,scale) {
  const bowl = id === 'bolivar', k = scale;
  b.frame([x,z,0],() => {
    b.disc('pale',0,0,0.1,0.79*k,0.78*k,0.21,12);
    b.box('slate',0,0.26,0,1.08*k,1.13*k,0.96*k);
    b.box('brass',0,1.06*k+0.27,0,1.13*k,0.072,1.01*k);
    b.sign(id,0,0.84*k,0.49*k,k);
    const y = 0.27+1.12*k;
    b.lathe('bronze',0,0,y,[[0.34*k,0],[0.44*k,0.24*k],[0.54*k,0.34*k],
      [0.23*k,0.51*k],[0.16*k,0.55*k],[0.13*k,0.73*k]],12,0.65);
    b.ball('bronze',0,y+0.81*k,0.042*k,0.183*k,0.25*k,0.197*k);
    b.ball('iron',0,y+0.94*k,-0.009*k,0.191*k,0.154*k,0.203*k);
    b.rod('bronze',[0,y+0.85*k,0.188*k],[0,y+0.781*k,0.278*k],0.027*k,0.044*k);
    if (bowl) {
      for (const s of pair) {
        b.ball('brass',0.434*s*k,y+0.381*k,0,0.163*k,0.086*k,0.184*k);
        b.rod('brass',[0,y+0.061*k,0.242*k],[s*0.252*k,y+0.469*k,0.18*k],0.024*k);
        for (let i = 0; i < 4; i++) b.rod('brass',[(0.34+i*0.066)*s*k,y+0.393*k,0.13*k],
          [(0.34+i*0.067)*s*k,y+0.25*k,0.163*k],0.019*k);
      }
    } else {
      b.lathe(id === 'amir' ? 'iron' : 'bronze',0,0,y+0.92*k,[[0.24,0],[0.21,0.2],[0.06,0.25]],9);
      b.ball('bronze',0,y+0.58*k,0.148*k,0.158*k,0.191*k,0.12*k);
    }
  },true);
}

function sculptureCourt(b) {
  const x = -1579, z = -3956;
  b.disc('walk',x,z,0.043,23,22.4,0.027,48);
  b.ring('pavers',x,z,0.106,17.4,17.4,4);
  b.ring('pavers',x,z,0.11,5.6,5.6,1.42);
  bust(b,x,z,'bolivar',1.98);
  scholars.forEach(([u,v],i) => bust(b,u,v,['saadi','rudaki','amir','sanati'][i],0.91));
  for (let i = 0; i < 12; i++) {
    const a = (i+0.5)*tau/12;
    b.bed(x+7.86*cos(a),z+7.86*sin(a),1.37,1.41,[0,4,6,1][i%4],a);
    if (i%3 !== 1) b.tree(x+19.2*cos(a),z+19.2*sin(a),7+2*cos(i),'cypress');
    b.light(x+12.28*cos(a),z+12.28*sin(a),2.9);
  }
  for (const s of pair) for (let j = 0; j < 5; j++) {
    b.tree(-1614+s*(6.1+0.07*j),-3874-7.9*j,9.3+2*sin(j),'plane');
    b.bed(-1614+s*4.4,-3876-7.9*j,1.05,2.1,j%2?1:0);
  }
  b.board('persia',-1611,-3892,PI);
}

function parterre(b) {
  const [x,z,r] = fountains[1];
  b.carpet('porcelain',x,z,28,37,0,0.064);
  b.pool(x,z,r,10,1.63);
  b.lathe('ivory',x,z,0.46,[[0.82,0],[0.53,0.28],[0.34,1.42],
    [0.91,1.74],[1.14,1.92],[0.13,1.98]],16);
  for (const s of pair) for (const t of pair) {
    const u = x+8.14*s, v = z+8.94*t;
    b.carpet('grass',u,v,9.6,13.4,0,0.097);
    // Mirrored boxwood scrolls with a rosette wound into each tip.
    let prev;
    for (let i = 0; i <= 36; i++) {
      const a = tau*1.52*i/36, r = 1-i/43;
      const p = [u+s*4.35*r*cos(a),0.519,v+t*6.6*r*sin(a)];
      if (prev) {
        beam(b,'green',prev,p,0.66,0.76);
        beam(b,'leaf',[prev[0],0.91,prev[2]],[p[0],0.91,p[2]],0.68,0.1);
      }
      if (i%2 === 0) b.tuft(p[0],p[2],i%4?4:2,0.41,0.91,a);
      prev = p;
    }
    b.bed(u+1.5*s,v-3*t,2.27,1.04,s===t?0:3);
    b.bed(u+0.8*s,v+4*t,2.26,1.25,s===t?1:2);
    b.lathe('green',u,v,0.1,[[0.71,0],[0.81,0.56],[0.35,1.05],[0.53,1.55],[0,2.76]],10);
    b.light(x+s*4.3,z+t*5.2);
  }
  b.frame([x,z-16,0],() => {
    arch(b,'ivory',0,2.85,0,3.38,1.39,0.4);
    for (const s of pair) {
      b.box('ivory',s*3.6,0,0,0.41,3,0.63);
      b.box('ivory',s*3.6,2.76,0,0.79,0.24,0.92);
      b.box('light',s*3.6,2.98,0,0.51,0.21,0.55);
      for (let i = 0; i < 11; i++) b.tuft(s*3.6+0.23*cos(i),0.24,2,0.47,i*0.28,s);
    }
    b.sign('french',0,3.69,0.23,4.79);
  },true);
  for (const s of pair) for (let i = 0; i < 7; i++)
    b.tree(x+s*15.2,z-16+5*i,i%2?6.8:8.2,'cypress');
}

export function sculptureWalk(b) {
  sculptureCourt(b);
  parterre(b);
  for (let i = 0; i < 5; i++) {
    b.tree(-1603,-4040-6*i,9+cos(i),'cedar');
    b.bed(-1595,-4041-4.4*i,1.6,1.9,[0,1,6,2,4][i]);
  }
  b.board('lake',-1594,-4053);
}

function restaurant(b) {
  polygon(b,'porcelain',cafe,0.115,3);
  polygon(b,'walk',cafe,5.08,4);
  b.carpet('pavers',-1609,-4141,18,8,0,0.109);
  for (const [x,z,a,w,door] of cafeWalls) b.frame([x,z,a],() => {
    b.box('coffee',0,3.93,0,w+0.23,1.25,0.51);
    b.box('wood',0,4.64,0,w+0.33,0.32,1);
    b.box('light',0,4.56,0,w+0.3,0.068,0.93);
    if (door) return;
    b.box('earth',0,0,0,w+0.08,0.77,0.34);
    b.box('clear',0,0.76,0,w,3.18,0.11);
    const n = Math.ceil(w/2);
    for (let i = 0; i <= n; i++)
      b.box('iron',w*(i/n-0.5),0,0,0.13,4.26,0.23);
    b.box('iron',0,3,0,w,0.09,0.2);
  });
  // The deep notch in the mapped U opens eastwards onto the pool.
  for (const s of pair) {
    for (let i = 0; i < 20; i++) {
      const x = -1618+0.8*i, z = -4141+4*s;
      b.quad(i%2 ? 'wine':'ivory',[x,4.56,z],[x+0.8,4.56,z],[x+0.8,3.43,z-s*1.63],[x,3.43,z-s*1.63]);
      b.box(i%2 ? 'wine':'ivory',x+0.4,3.25,z-s*1.63,0.8,0.19,0.067);
    }
    b.pot(-1603.7,-4141+3.46*s,2,0.15,1.45);
    b.light(-1600.5,-4141+s*2.7,2.84);
  }
  b.sign('cafe',-1617.71,4.53,-4141,6.62,-PI/2);
  b.sign('shemroon',-1624,4.42,-4152.33,5.8,PI);
  b.sign('tea',-1624.22,1.04,-4141,2.82,-PI/2);
  b.box('earth',-1625.5,0.12,-4141,2.4,1.09,5.1);
  b.box('ivory',-1625.5,1.2,-4141,2.63,0.096,5.2);
  for (let i = 0; i < 3; i++) {
    const z = -4142.46+i*1.46;
    b.lathe('brass',-1625.3,z,1.31,[[0.24,0],[0.1,0.22],[0.29,0.37],[0.33,0.75],
      [0.23,0.83],[0,0.96]],10);
    b.rod('brass',[-1625.1,1.61,z],[-1624.69,1.59,z],0.056);
    b.rod('coffee',[-1624.71,1.78,z],[-1624.71,1.53,z],0.041);
  }
  for (const [x,z] of tables) {
    b.disc('iron',x,z,0.11,0.107,0.107,0.74,7);
    b.disc('wood',x,z,0.84,0.69,0.69,0.098,16);
    for (const s of pair) {
      b.box('coffee',x,0.12,z+s,0.61,0.43,0.59);
      b.box('sea',x,0.52,z+s,0.63,0.13,0.64);
      b.box('wood',x,0.61,z+1.26*s,0.63,0.58,0.092);
      b.disc('ivory',x,z+s*0.38,0.953,0.155,0.155,0.033,9);
      b.disc('ivory',x,z+s*0.38,0.989,0.083,0.083,0.135,8);
      b.disc('coffee',x,z+s*0.38,1.124,0.071,0.071,0.005,8);
    }
    b.pot(x,z,0,0.945,0.33);
    b.floor('lampPool',x,z,6,6,0.208);
  }
  for (const z of [-4148,-4133.5]) for (const x of [-1626,-1615,-1606]) {
    b.rod('iron',[x,5.12,z],[x,3.08,z],0.033);
    b.lathe('brass',x,z,3.22,[[0.38,-0.21],[0.17,0.14],[0,0.23]],12);
    b.ball('light',x,2.99,z,0.15);
  }
}

function willow(b,x,z,h) {
  b.rod('earth',[x,0,z],[x+0.25,h*0.63,z],0.27,0.15);
  for (let i = 0; i < 13; i++) {
    const a = tau*i/13, u = x+cos(a)*h*0.31, v = z+sin(a)*h*0.31, y = h*(0.78+0.08*cos(4*i));
    b.rod('earth',[x+0.18,h*0.46,z],[u,y,v],0.13,0.039,5);
    b.lathe(i%2?'leaf':'moss',u,v,y,[[0,-h*(0.48+0.1*sin(i))],[0.7,-0.67],[0.98,0.42],[0,1.33]],6);
  }
  b.floor('shadow',x,z,9,9,0.149);
}

function entrance(b) {
  const [x,z,r] = fountains[2];
  b.disc('pavers',x,z,0.028,14.6,14.6,0.037,44);
  b.ring('porcelain',x,z,0.082,13.8,13.8,5.4,44);
  b.pool(x,z,r,16,2.4);
  for (let i = 0; i < 12; i++) {
    const a = tau*(i+0.5)/12;
    b.bed(x+8.72*cos(a),z+8.72*sin(a),1.46,1.97,[0,1,3,2,4,6][i%6],a);
    if (i%3 === 1 && i !== 10) b.light(x+12.7*cos(a),z+12.7*sin(a),3.7);
  }
  b.lathe('sea',x,z,0.46,[[1.8,0],[0.53,0.59],[0.24,1.27],[0.08,1.68]],12,1,0.43);
  for (let i = 0; i < 8; i++) {
    const a = tau*i/8;
    const p = (t,s) => [x+t*cos(a)-s*sin(a),0.82+t*0.57,z+t*sin(a)+s*cos(a)];
    for (const s of pair)
      b.quad('gold',p(0.35,0),p(1,0.39*s),p(1.71,0.53*s),p(2.33,0));
    b.jet(x+0.13*cos(a),z+0.13*sin(a),x+2.6*cos(a),z+2.6*sin(a),3.65,0.46);
  }
  b.frame([x,-4231,0],() => {
    for (const s of pair) {
      b.box('iron',s*3.85,0,0,0.47,5.3,0.49);
      b.box('faience',s*3.85,0,0,0.68,1.12,0.7);
      b.box('light',s*3.85,1.14,0.27,0.09,3.89,0.073);
    }
    b.box('spruce',0,3.79,0,8.48,1.92,0.51);
    b.box('brass',0,5.69,0,8.79,0.16,0.76);
    b.sign('park',0,4.75,0.27,7.44);
    b.sign('park',0,4.75,-0.27,7.44,PI);
  },true);
  b.board('park',-1676,-4210,PI/2,4.9);
}

export function lakeWalk(b) {
  entrance(b);
  restaurant(b);
  for (const lake of lakes) b.lake(lake);
  for (const [x,z] of [[-1592,-4217],[-1595,-4192],[-1593,-4134],[-1590,-4091],[-1593,-4248]]) {
    for (let j = 0; j < 10; j++) {
      const a = j*tau/10, u = cos(a), v = sin(a);
      b.jet(x+2.86*u,z+3.58*v,x+0.29*u,z+0.37*v,j%2 ? 2.67 : 4.13,0.126);
      b.disc('light',x+2.86*u,z+3.58*v,0.113,0.096,0.096,0.055,7);
    }
    for (let j = 0; j < 24; j++) {
      const a = 2.4*j, u = x+1.26*cos(a), v = z+5.33+1.75*sin(a*0.78);
      b.disc(j%2?'moss':'leaf',u,v,0.097,0.25,0.21,0.012,7);
      if (!(j%5)) b.tuft(u,v,2,0.35,0.076,a);
    }
  }
  for (const p of [[-1603,-4204,7],[-1606,-4191,9.3],[-1581,-4231,8.1],[-1580,-4181,8.7],
    [-1580,-4142,7.6],[-1609,-4099,8.5]]) willow(b,...p);
  // Screen Chamran from the lakeside paths. Leave a break at the bridge
  // over the Darakeh channel and keep both banks of the river clear.
  for (let i = 0; i < 10; i++) {
    b.tree(-1560+1.79*cos(i),-4258+8.1*i,9.41+1.7*sin(i),i%3 ? 'cypress':'cedar');
    b.tree(-1628+2.17*cos(i),-4248+7.13*i,8.79+1.48*cos(i),'plane');
  }
  for (let i = 0; i < 6; i++)
    b.tree(-1641-2.48*i,-4132-6.46*i,8.32+1.69*sin(i),i%2 ? 'plane':'cedar');
  for (let i = 0; i < 7; i++) {
    b.bed(-1653+i*3.76,-4240-1.6*sin(i),1.44,3.08,[0,2,4,1,3,0,6][i],-0.2);
    b.tree(-1647+i*2.9,-4253,7.7+sin(i),'cypress');
    b.tree(-1645+i,-4203+i*3.2,9+cos(i),'plane');
    b.bed(-1630+i*2.4,-4112+i*4.2,3.61,1.27,i%5,0.31);
  }
  b.board('lake',-1579,-4210,-PI/2,3.43);
  b.board('gardens',-1597,-4265);
  b.board('cafe',-1633,-4156,PI*0.66);
}
