import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { height } from '../terrain.js';
import { cages, shelters } from './shahr-plan.js';

const { cos, sin, PI } = Math;
const sides = [-1, 1];
const plumage = [['leaf','lemon'], ['steel','honey'], ['teal','rose'], ['ivory','iron']];

function bird(b, x, y, z, kind, flying = false) {
  const [chest, crown] = plumage[kind];
  b.lathe(chest, x, z, y, [[.04,-.16],[.14,-.07],[.13,.09],[0,.18]], 6, 1.4);
  b.lathe(crown, x, z+.105, y, [[.07,.06],[.125,.17],[.09,.254],[0,.3]], 6);
  b.rod('orange', [x,y+.164,z+.18], [x,y+.12,z+.315], .053, .012, 5);
  b.rod(chest, [x,y,z-.09], [x,y-.158,z-.46], .075, .032, 4);
  for (const s of sides) {
    b.rod('iron', [x+.095*s,y+.18,z+.15], [x+.12*s,y+.18,z+.15], .024, .012, 4);
    if (flying) {
      b.quad(crown,[x,y,z+.08],[x+.33*s,y+.17,z+.14],[x+.62*s,y+.24,z-.14],[x,y,z-.13]);
    } else {
      b.rod(crown,[x+.1*s,y+.02,z+.06],[x+.14*s,y-.035,z-.225],.071,.018,5);
      b.rod('cast',[x+.04*s,y-.102,z],[x+.058*s,y-.242,z+.034],.013,.018,3);
    }
  }
}

function aviary(b, x, z, i) {
  b.disc('grass', x, z, .1, 5.18, 5.18, .16, 16);
  b.lathe('bond', x, z, .04, [[5.24,0],[5.24,.46],[4.92,.47]], 16);
  b.lathe('rail', x, z, .45, [[5.28,0],[5.28,.12]], 16);
  // Fine, translucent diamond mesh between widely spaced ribs. Leave
  // the centre band clear of cross-bracing for ground-level viewing.
  for (let j = 0; j < 16; j++) {
    const p = (k,r,h) => [x + r*cos(k*PI/8), h, z + r*sin(k*PI/8)];
    const profile = [[5.13,.55],[5.13,3.8],[4.46,5.08],[2.5,6.1],[.21,6.5]];
    for (let n = 1; n < profile.length; n++) {
      const a = profile[n-1], c = profile[n];
      b.quad('wire', p(j,...a), p(j+1,...a), p(j+1,...c), p(j,...c), a[0]*.43, n===1 ? 3.2 : 1.5);
      b.rod('rail', p(j,...a), p(j,...c), .049, .045, 4);
    }
    beam(b,'rail',p(j,5.14,3.81),p(j+1,5.14,3.81),.14,.18);
  }
  b.lathe(i%2 ? 'teal' : 'rail',x,z,6.14,[[2.47,0],[.19,.67],[0,1.05]],16);
  b.rod('earth',[x,.16,z],[x+.63,3.9,z-1.42],.24,.08);
  for (const s of sides) {
    b.rod('earth',[x+.32,1.57,z-.5],[x+2.56*s,2.1,z+s*2.85],.097,.037);
    b.rod('earth',[x-2.95,1.63,z+s*2.95],[x+2.88,1.63,z+s*2.95],.047);
    b.rod('earth',[x-2.95,1.64,z+s*2.95],[x-3.03,.22,z+s*2.98],.063);
    b.box('stoneRose',x+s*1.52,2.9,z-.99,.73,.68,.67);
    b.box('red',x+s*1.52,3.58,z-.99,.89,.13,.84);
    b.rod('iron',[x+s*1.52,3.27,z-.684],[x+s*1.52,3.27,z-.608],.127);
    bird(b,x-.92*s,1.86,z+s*2.95,i%4);
    bird(b,x+1.55*s,1.86,z+s*2.95,i%4);
  }
  const side = i < 4 ? 1 : -1;
  b.sign(24+i%4,x,1.09,z+side*5.31,1.93,i < 4 ? 0 : PI);
  if (i===2) b.sign(2,x,3.74,z+5.25,4.92);
}

function binoculars(b) {
  const x = 1301, z = 1808;
  b.disc('pavers',x,z,.06,4.22,4.22,.107,16);
  for (let i = 0; i < 4; i++) {
    const t = i * PI/2 + PI/4;
    const u = x + 3.1*cos(t), v = z + 3.1*sin(t);
    b.rod('earth',[u,.11,v],[u,3.28,v],.16,.11);
    b.rod('earth',[u,2.26,v],[x+2*cos(t),3.49,z+2*sin(t)],.093);
  }
  b.lathe('rail',x,z,3.2,[[4.47,0],[4.47,.16],[1.45,1.17],[0,1.75]],8);
  b.lathe('bronze',x,z,3.13,[[4.52,0],[4.52,.13]],8);
  b.floor('lampPool',x,z,9,9,.21);
  for (let i = 0; i < 3; i++) {
    const t = tau*i/3;
    b.rod('iron',[x+.74*cos(t),.13,z+.74*sin(t)],[x,1.26,z],.05);
  }
  b.rod('bronze',[x,1.24,z],[x,1.61,z],.12);
  for (const s of sides) {
    const v = z + s*.172;
    b.rod('rail',[x-.24,1.61,v],[x+.53,1.77,v],.084,.158,10);
    b.rod('bronze',[x+.47,1.75,v],[x+.59,1.78,v],.171,.174,10);
    b.rod('glass',[x+.6,1.78,v],[x+.63,1.79,v],.14,0);
    b.rod('iron',[x-.34,1.58,v],[x-.2,1.61,v],.062);
  }
  b.sign(7,x-2.62,2.85,z,4.36,PI/2);
}

function sculpture(b) {
  b.frame([1398,1826,.18], () => {
    b.disc('porcelain',0,0,.08,4.7,4.7,.08,28);
    b.disc('carved',0,0,.17,2.35,2.35,.42,24);
    b.disc('faience',0,0,.59,1.8,1.8,.29,24);
    for (let j = -11; j <= 11; j++) {
      const t = j*.13, r = 3.13 + .24*cos(6*t);
      const p = d => [d*sin(t),1.65+d*cos(t),-.24-.16*d];
      b.rod(j%2 ? 'rail' : 'teal',p(.21),p(r),.047,.232,5);
      b.rod('bronze',p(r-.28),p(r+.42),.235,.028,5);
      const [x,y,z] = p(r-.096);
      b.ball('jade',x,y,z+.11,.176,.198,.127,6);
      b.ball('cobalt',x,y,z+.211,.105,.118,.043,5);
    }
    for (const s of sides) {
      b.rod('bronze',[.21*s,.86,0],[.18*s,1.46,0],.068);
      b.ball('teal',s*.34,1.67,.04,.221,.38,.67);
    }
    b.ball('enamelBlue',0,1.71,.19,.46,.54,.74);
    b.lathe('enamelBlue',0,.66,1.76,[[.27,0],[.138,.55],[.141,.99],[.23,1.14]],12);
    b.ball('azure',0,2.9,.75,.22,.21,.27);
    b.rod('honey',[0,2.87,.96],[0,2.8,1.28],.133,0);
    for (const s of sides) b.ball('iron',s*.18,2.93,.89,.041);
    for (let i=-2; i<=2; i++) b.rod('jade',[0,3,.67],[.13*i,3.43,.57],.016,.046,4);
    b.sign(10,0,.62,2.36,2.34);
    for (const s of sides) b.bed(s*3.58,1.04,1.32,2.11,'honey');
  });
  b.frame([1363,1874,.08], () => {
    b.box('bond',0,.12,0,4.85,.61,2.58);
    b.box('carved',0,.72,0,4.96,.21,2.69);
    b.sign(11,0,.51,1.38,2.17);
    // Recumbent stone lion, curled tail and a scalloped mane.
    b.ball('carved',-.38,1.54,0,1.49,.62,.65,12);
    b.ball('carved',-1.23,1.42,0,.71,.64,.78);
    b.rod('carved',[-1.59,1.4,0],[-2.08,1.26,.65],.164);
    b.rod('carved',[-2.08,1.26,.65],[-1.31,1.09,1],.159,.103);
    for (const s of sides) {
      b.ball('carved',1.18,1.17,s*.38,.86,.27,.25);
      b.ball('carved',1.9,1.14,s*.38,.34,.23,.27);
      b.ball('carved',-.75,1.16,s*.51,.69,.32,.28);
    }
    b.ball('stoneRose',.8,2.01,0,.78,.96,.81);
    for (let j=0; j<14; j++) {
      const t = j*tau/14;
      b.ball('stoneRose',.99,2.19+.71*sin(t),.67*cos(t),.35,.255,.226,6);
    }
    b.ball('carved',1.32,2.36,.18,.61,.66,.59);
    for (const s of sides) {
      b.ball('carved',1.25,2.87,.173+s*.41,.17,.22,.15,6);
      b.ball('patina',1.804-s*.09,2.51,.29+s*.25,.082,.066,.059,6);
    }
    b.ball('carved',1.81,2.19,.37,.45,.32,.35);
    b.ball('cast',2.181,2.31,.45,.113,.09,.16);
    b.bed(0,-2.16,6.9,1.2,'rose',64);
  });
}

function ducks(b) {
  b.disc('poolTile',1430,1869,.1,8.2,8.2,.093,32);
  for (let i=0; i<24; i++) {
    const p = (j,h) => [1430+8.29*cos(j*PI/12),h,1869+8.29*sin(j*PI/12)];
    b.rod('rail',p(i,.1),p(i,1.12),.048,.043,4);
    b.rod('rail',p(i,1.11),p(i+1,1.11),.042,.042,4);
    b.quad('wire',p(i,.18),p(i+1,.18),p(i+1,1.1),p(i,1.1),2,1);
  }
  b.sign(31,1430,.86,1877.4,2.35);
  for (let i=0; i<7; i++) {
    const x = 1430+5*cos(42*i), z = 1869+4*sin(19*i);
    b.ball(i%2 ? 'ivory' : 'stoneRose',x,.36,z,.24,.207,.43,7);
    b.ball(i%2 ? 'ivory' : 'green',x,.642,z+.25,.153,.177,.155,6);
    b.rod('orange',[x,.63,z+.35],[x,.59,z+.55],.081,.036,4);
    b.ring('spray',x,z,.216,.88,1.08,.044,12);
  }
}

export function birds(b, moving) {
  b.road([1304,1829],[1366,1834],4.7,.095,'pavers');
  b.road([1367,1834],[1396,1833],3.4,.091,'walk');
  cages.forEach(([x,z],i) => aviary(b,x,z,i));
  for (const [x,z,i] of [[1342,1820,2],[1328,1842,1]]) {
    moving(m => bird(m,0,0,0,i,true), (g,t) => {
      const a = t*1.36 + x;
      g.position.set(x+3.33*sin(a),height(x,z)+3.62+.58*sin(a*2),z+3.67*cos(a));
      g.rotation.set(.18*sin(a*2),a+PI/2,.27*sin(a*3),'YXZ');
      g.scale.y = 1+.17*sin(t*16);
    });
  }
  ducks(b);
  binoculars(b);
  sculpture(b);
}

function fish(b, x, y, z, i) {
  const key = ['orange','honey','ivory','rose'][i%4];
  b.ball(key,x,y,z,.31,.135,.119,7);
  b.ball('ivory',x+.14,y,z,.082,.131,.126,6);
  b.quad('orange',[x-.236,y,z],[x-.52,y+.186,z-.051],[x-.44,y,z-.028],[x-.52,y-.16,z-.04]);
  b.ball('iron',x+.215,y+.041,z+.087,.024,.024,.024,4);
}

// Two entrance heads to the former shelter. The tanks are visible at
// grade; we don't cut through the city's shared terrain.
export function aquarium(b, moving) {
  for (const [j, frame] of shelters.entries()) {
    const [x,z,a] = frame;
    b.frame(frame, () => {
      b.floor('pavers',0,2,14,15,.109,3);
      b.box('stucco',0,.02,-1.38,11.06,3.46,7.44);
      b.box('teal',0,3.43,-.35,11.85,.33,10.06);
      b.box('faience',0,.16,3.12,11.06,.53,2.0);
      b.box('cobalt',0,.65,2.35,10.69,1.84,.12);
      for (const s of sides) {
        b.box('carved',s*5.24,.12,3,.58,3.42,2.26);
        b.box('bronze',s*2.25,.62,4.03,.11,1.81,.11);
        b.box('aquamarine',s*2.61,2.41,3.42,5.14,.1,.18);
      }
      b.box('teal',0,2.39,3.18,10.83,.34,1.79);
      b.sign(5,0,3.05,4.32,5.74);
      b.sign(29,3.51,.42,4.25,1.54);
      b.wall('clear',[-5,4.01],[5,4.01],.67,1.74);
      b.floor('lampPool',0,5.2,11,6,.22);
      for (let i=0; i<27; i++) {
        const u = 4.64*sin(i*10.86), v = 2.71+.97*(i%3)*.5;
        b.rod(i%2 ? 'leaf' : 'jade',[u,.63,v],[u+.27,.94+.37*cos(i),v-.2],.062,.018,4);
        b.ball('cast',u,.71,v,.18,.14,.24,5);
      }
      for (let i = 0; i < 7; i++) {
        const v = -4.55+i*1.34;
        const p = t => [5.4*cos(t),3.72+1.48*sin(t),v];
        for (let k=0; k<10; k++) {
          const m = p(k*PI/10), n = p((k+1)*PI/10);
          b.rod('steel',m,n,.06,.06,5);
          b.quad('clear',m,n,[n[0],n[1],v+1.34],[m[0],m[1],v+1.34]);
        }
      }
    });
    moving(m => {
      for (let k=0;k<8;k++) fish(m,k*.92-3.3,1.48+.38*sin(k*8),3.25+.15*sin(k*3),k);
    }, (g,t) => {
      const u = .81*sin(t*1.18+j);
      g.rotation.y = -a;
      g.position.set(x+cos(a)*u,height(x,z)+.137*sin(t*2.4),z+sin(a)*u);
    });
  }
}
