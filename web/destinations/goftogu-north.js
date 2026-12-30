import { beam, arch } from '../architecture.js';
import { tau } from '../plaza.js';
import { pair, at, japan, italy, upper, arches, lanterns } from './goftogu-plan.js';

const { cos, sin, PI } = Math;

function blossom(b,x,z,h) {
  const scale = h/5;
  b.rod('coffee',[x,0,z],[x-0.3,h*0.57,z],0.21*scale,0.12*scale);
  for (let j = 0; j < 8; j++) {
    const a = 2.4*j, w = h*(0.39-j*0.031), u = x+w*cos(a), v = z+w*sin(a), y = h*(0.59+0.043*j);
    b.rod('coffee',[x-0.2,h*0.39,z],[u,y,v],0.108*scale,0.036,5);
    b.lathe(j%2 ? 'pink':'coral',u,v,y,[[0,-0.5],[1.16,-0.03],[1.03,0.46],[0,0.73]],6);
    for (let k = 0; k < 8; k++) b.tuft(u+cos(2.4*k),v+sin(2.4*k),k%3?2:4,0.7,y-0.26,k);
  }
  b.floor('shadow',x,z,h,h,0.148);
}

function japanese(b) {
  b.frame(japan,() => {
    b.carpet('walk',0,0,11.1,9.1);
    for (let j = -5; j <= 5; j++) b.carpet('pavers',0,j*0.69,8.5,0.66,0,0.139);
    // Pond and offset planked crossing. A flush walking surface keeps the
    // city eye height consistent through both turns of the bridge.
    b.disc('poolTile',0.8,9,0.039,8.6,4.2,0.052,36);
    b.ring('pale',0.8,9,0.19,8.87,4.45,0.34,36);
    for (let j = 0; j < 31; j++) {
      const z = 4.25 + 0.317*j, x = 1.7*Math.max(0,Math.min(1,(z-7)/2));
      b.box(j%3 ? 'wood':'earth',x,0.107,z,2.44,0.113,0.3);
      if (!(j%5)) for (const s of pair) {
        b.box('russet',x+s*1.14,0.12,z,0.116,0.49,0.12);
        b.box('light',x+s*1.14,0.62,z,0.14,0.064,0.14);
      }
    }
    for (const s of pair) {
      for (let i = 0; i < 7; i++) {
        const x = s*(3.28+0.58*i), z = 7.7+1.6*cos(i*2.7);
        b.disc('leaf',x,z,0.118,0.32,0.26,0.039,7);
        b.tuft(x,z,i%2 ? 2:4,0.34,0.14,i);
      }
      for (let j = 0; j < 10; j++)
        b.lathe(j%2 ? 'drift':'granite',s*(4.2+j*0.51),11.97+1.15*sin(j),0.076,
          [[0.59,0],[0.69,0.25],[0.33,0.64+0.28*sin(j*4)],[0.04,0.71+0.24*sin(j*4)]],6,0.89);
    }
    for (let i = 0; i < 22; i++)
      b.disc('pale',-4.3*sin(i*0.25),-4.3-i*0.81,0.059,0.83,0.42,0.074,8);
    for (const s of pair) for (let i = 0; i < 3; i++)
      b.bed(s*(6.4+i*0.9),-3.1+i*3.4,1.66,1.46,[3,0,2][i]);
    b.floor('lampPool',0,0,12,11,0.192);
  });
  b.frame(japan,() => {
    for (const s of pair) {
      for (const t of pair) {
        const x = s*3.8, z = t*3;
        b.box('coffee',x,0,z,0.33,3.54,0.33);
        b.box('wood',x,3.23,z,0.71,0.29,0.73);
        b.box('russet',x,3.5,z,1.24,0.24,0.69);
        b.lathe('light',x*0.81,z,2.84,[[0.14,-0.32],[0.25,-0.14],[0.24,0.21],[0.13,0.34]],8);
        b.lathe('coffee',x*0.81,z,3.16,[[0.14,0],[0.14,0.073],[0.04,0.19],[0.034,0.52]],7);
      }
      b.box('ivory',s*3.8,0.49,0,0.13,2.3,4);
      for (let i = -4; i <= 4; i++) b.box('earth',s*3.8,0.4,i*0.49,0.22,2.58,0.063);
      for (let i = 0; i < 5; i++) b.box('earth',s*3.8,0.4+i*0.6,0,0.23,0.067,4);
      b.box('coffee',0,3.49,s*3,9.95,0.34,0.48);
      b.box('coffee',s*3.8,3.48,0,0.49,0.36,8.1);
    }
    // Eaves are concave in section and flare at the four hip corners.
    for (const s of pair) for (const end of [true,false]) {
      const p = (i,j) => {
        const t = i/6, f = j/12, flare = 0.54*(2*f-1)**6*t*t;
        const x = end ? s*(2.14+3.45*t) : (2.14+3.45*t)*(2*f-1);
        const z = end ? 4.5*t*(2*f-1) : 4.5*t*s;
        return [x,3.66+2.38*(1-t)**2+flare,z];
      };
      for (let j = 0; j < 12; j++) {
        for (let i = 0; i < 6; i++)
          b.quad(i%2 === 0 ? 'slate':'iron',p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1));
        beam(b,'wood',p(6,j),p(6,j+1),0.14,0.19);
      }
      for (let i = 0; i < 6; i++) b.rod('steel',p(i,0),p(i+1,0),0.106);
    }
    b.box('iron',0,6.03,0,4.95,0.22,0.26);
    b.sign('japan',0,3.32,3.28,3.51);
  },true);
  for (const [x,z] of lanterns) {
    b.lathe('granite',x,z,0.11,[[0.42,0],[0.39,0.19],[0.19,0.27],[0.14,1.09],
      [0.42,1.14],[0.46,1.3],[0.04,1.34]],8);
    b.box('light',x,1.45,z,0.49,0.51,0.49);
    b.lathe('drift',x,z,1.94,[[0.69,0],[0.39,0.14],[0.16,0.36],[0.19,0.55],[0,0.77]],6);
    b.floor('lampPool',x,z,5.6,5.5,0.21);
  }
  for (const tree of [[-1629,-4324,5.6],[-1607,-4319,5],[-1623,-4344,6],[-1607,-4337,6.8]])
    blossom(b,...tree);
  for (let i = 0; i < 7; i++) {
    b.tree(-1641+sin(i)*3,-4331+7.13*i,8.52+1.91*cos(i),'cedar');
    b.tree(-1596,-4303-6.38*i,7.7+cos(i),'cypress');
  }
  b.walk([[-1590,-4296],[-1601,-4295],[-1611,-4303],at(japan,1.7,14.1)],2.3);
}

function english(b) {
  const x = -1638, z = -4424;
  b.carpet('grass',x,z,19,21,0,0.056);
  b.disc('porcelain',x,z,0.064,5.68,5.68,0.081,24);
  b.frame([x,z,0],() => {
    const p = (j,r,h) => [r*cos((j+0.5)*PI/4),h,r*sin((j+0.5)*PI/4)];
    for (let j = 0; j < 8; j++) {
      const [u,,v] = p(j,4,0);
      b.box('ivory',u,0,v,0.32,3.72,0.32);
      b.box('pale',u,0,v,0.54,0.78,0.54);
      b.box('ivory',u,3.21,v,0.61,0.44,0.61);
      beam(b,'ivory',p(j,4.43,3.69),p(j+1,4.43,3.69),0.36,0.32);
      beam(b,'light',p(j,4.62,3.65),p(j+1,4.62,3.65),0.038,0.073);
      b.quad('patina',p(j,4.91,3.87),p(j+1,4.91,3.87),p(j+1,1.27,5.79),p(j,1.27,5.79));
      b.quad('ivory',p(j,1.27,5.79),p(j+1,1.27,5.79),p(j+1,1.27,6.58),p(j,1.27,6.58));
      b.quad('patina',p(j,1.53,6.58),p(j+1,1.53,6.58),[0,7.6,0],[0,7.6,0]);
      beam(b,'brass',p(j,4.91,3.88),p(j,1.27,5.79),0.081);
      for (let i = 0; i < 9; i++) {
        b.tuft(u+0.18*cos(i),v+0.19*sin(i),i%2 ? 2 : 0,0.49,i*0.33+0.43,j);
        const a = p(j,4.3,0), d = p(j+1,4.3,0);
        b.tuft(a[0]+(d[0]-a[0])*i/9,a[2]+(d[2]-a[2])*i/9,i%2 ? 4 : 2,0.65,3.15,j);
      }
    }
    b.ball('gold',0,7.7,0,0.14);
    b.sign('england',0,3.39,4.32,3.21);
  },true);
  b.floor('lampPool',x,z,11,11,0.191);
  const walk = [[-1614,-4374],[-1629,-4388],[-1632,-4398],[-1630,-4411],[-1637,-4419]];
  b.walk(walk,2.74);
  for (let i = 0; i < 13; i++) {
    const a = i*tau/15+1.69;
    b.bed(x+9*cos(a),z+8.8*sin(a),1.49,1.71,[2,4,0,6][i%4],a,1.2);
    b.ball('green',x+11*cos(a),0.56,z+10.9*sin(a),1.37,0.93,1.51,6);
  }
  for (let j = 0; j < 9; j++) {
    b.tree(-1646-j*1.23,-4385-j*7.7,8.25+cos(j),'plane');
    b.bed(-1632+1.27*j,-4446+0.98*j,1.23,1.68,j%6,j,0.81);
  }
  for (const p of [[-1645,-4400,5.6],[-1623,-4416,5.01],[-1634,-4437,5.6]]) blossom(b,...p);
  b.board('italy',-1601,-4392);
}

export function hillside(b) {
  japanese(b);
  english(b);
}

function peace(b) {
  b.frame(italy,() => {
    for (let i = 0; i < 3; i++) b.disc('pale',0,0,0.08+i*0.16,1.72-i*0.27,1.72-i*0.27,0.16,22);
    for (const s of pair) {
      b.box('slate',s*1.11,0.21,0,0.26,3.76,1.18);
      b.box('steel',s*1.11,0.62,0.603,0.14,3.29,0.032);
    }
    b.box('ivory',0,3.94,0,3.68,0.17,2.76);
    b.box('clear',0,0.55,0,2.11,3.42,1.26);
    b.box('light',0,3.88,0,1.42,0.081,0.46);
    b.lathe('patina',0,0,0.56,[[0.51,0],[0.43,0.56],[0.34,1.38],[0.47,1.85],
      [0.29,2.13],[0.24,2.44],[0,2.67]],14,0.73,0.17);
    b.ball('brass',0,2.84,0.15,0.183,0.246,0.179);
    for (const s of pair) {
      b.rod('patina',[s*0.29,2.42,0],[s*0.59,1.98,0.11],0.184,0.17);
      b.rod('patina',[s*0.59,1.98,0.11],[s*0.068,2.14,0.32],0.172,0.096);
      b.ball('brass',s*0.085,2.15,0.32,0.091);
      for (let j = 0; j < 3; j++)
        b.rod('sea',[s*0.27,2.22,0.06],[s*(0.05+0.13*j),0.59,0.265],0.018,0.041);
    }
    b.sign('mary',0,0.51,1.25,1.63);
  },true);
  b.floor('lampPool',...at(italy,0,0),10,10,0.212);
}

export function italian(b) {
  b.carpet('porcelain',...at(italy,0,-12),26.9,37,italy[2],0.069);
  b.carpet('walk',...at(italy,0,28),7.1,54,italy[2],0.097);
  b.lake(upper);
  for (let j = 0; j < 16; j++) {
    const a = j*tau/16, x = -1626.5, z = -4523;
    b.jet(x+6.6*cos(a),z+6.5*sin(a),x+1.52*cos(a),z+1.44*sin(a),j%2 ? 2.86 : 4.11,0.127);
  }
  for (let j = 0; j < 5; j++) {
    const [x,z] = at(italy,0,-25.1-j*1.9);
    b.jet(x,z,x+0.15,z+0.81,0.68,0.13);
  }
  for (const frame of arches) b.frame(frame,() => {
    for (const x of [-4,0,4]) arch(b,'ivory',x,3.04,0,1.71,1.59,0.31);
    for (const x of [-6,-2,2,6]) {
      b.box('pale',x,0,0,0.61,3.07,0.68);
      b.box('ivory',x,2.87,0,0.89,0.26,0.83);
      b.box('light',x,0.26,0.363,0.38,0.18,0.08);
    }
    b.box('ivory',0,4.73,0,13.2,0.37,0.8);
    b.box('white',0,5.07,0,13.52,0.24,1.21);
    b.box('light',0,4.85,0.41,13.12,0.073,0.06);
  },true);
  b.frame(italy,() => {
    for (const s of pair) {
      for (let i = 0; i < 6; i++) {
        const z = 2.4-4.38*i;
        b.bed(s*8.46,z,2.34,1.92,[0,1,6,2,4,0][i],0,1.12);
        b.hedge(s*11.52,z,0.93,4.22,0.81);
        if (!(i%2)) b.light(s*5.01,z,3.18);
      }
      b.hedge(s*5.53,-8.51,0.52,25.9);
      for (let i = 0; i < 9; i++) {
        const z = 8.51+i*5.86;
        b.tree(s*(z>25 && z<48 ? 11.15 : 6.26),z,8.1+sin(i),'cypress');
        if (z<26 || z>48) b.bed(s*4.98,z,1.31,2.61,i%4);
      }
      for (let j = 0; j < 4; j++) b.tree(s*(15+j*2.32),-19-j*7.56,10.03+cos(j),'cedar');
    }
    b.carpet('pavers',0,36.73,17.2,18.55,0,0.081);
    for (const s of pair) for (const t of pair) {
      b.bed(4.41*s,36.73+t*4.78,2.03,2.18,s===t?0:3);
      b.light(7.5*s,36.73+t*7.62);
    }
    b.board('italy',-5.06,-22.79,0,3.96);
  });
  peace(b);
  for (let i = 0; i < 6; i++) {
    b.tree(-1646+i*7.08,-4544-3*sin(i),9.46+cos(i),'cypress');
    b.bed(-1640+i*5.21,-4541,2.24,1.64,i%5);
  }
}
