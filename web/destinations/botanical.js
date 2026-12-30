import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { tau } from '../plaza.js';
import { blocked, hills, local, plots, world } from './botanical-plan.js';
import { Garden, dark, wood, stone, pair, palette } from './botanical-batch.js';
import { cafe, europe, forest, gate, glasshouse, museum, restaurant } from './botanical-buildings.js';
import { alborz, arboretum, caspian, eastAsia, lilies, orchard, rockGarden, salt, square,
  terraces } from './botanical-water.js';

const { cos, sin, PI, hypot } = Math;

function ridge(b, [x, z, a, d, h, kind]) {
  const dune = kind === 'sand', rock = kind === 'rock';
  const colors = dune ? [0xcfaa72,0xd7b67f,0xe6bf88] : rock ? [0x887863,0x697041,0x6d5f48] :
    kind === 'oak' ? [0x838042,0x706c36,0x807944] : [0x60643c,0x666344,0x776a51];
  const n = 18, count = rock ? 21 : dune ? 8 : 45;
  const point = (r,t) => [x+a*r*cos(t),h*(1-r*r)*(0.94+0.073*sin(3*t)*r),z+d*r*sin(t)];
  for (let j = 0; j < n; j++) {
    const t = j*tau/n, u = (j+1)*tau/n;
    for (let k = 1; k <= 4; k++)
      b.quad(colors[(j+k)%3],point(k/4,t),point(k/4,u),point((k-1)/4,u),point((k-1)/4,t));
  }
  for (let j = 0; j < count; j++) {
    const r = Math.sqrt((j+0.5)/count), [u,y,v] = point(r, j*2.4);
    if (!dune && (kind !== 'oak' || j%3 === 0)) b.rock(u,v,1.05+b.rand(),1.42,
      0.79+b.rand()*1.7,y-0.64,[0x94897c,0xb0a596,0x69634f][j%3]);
    if (rock) {
      b.spray(['white','pink','iris','butter'][j%4],u,v,1.42,2.4,y+0.16);
    } else if (dune) b.spray('grass',u,v,0.87,1.48,y-0.23);
    else if (j % 7 === 0) {
      const fir = kind === 'fir';
      // Elevated trees use a base offset rather than local terrain edits.
      const t = fir ? 'cedar' : kind === 'oak' ? 'oak' : 'cypress';
      (b.trees ??= []).push([u,v,5+b.rand()*5,t,y-0.7]);
    } else b.spray('leaves',u,v,1.42,2.31,y-0.43);
  }
}

function mountains(b, type) {
  for (const q of hills) if (q[5] === type) ridge(b, q);
  if (type === 'fir') {
    b.path([[510,-397],[510,-349],[528,-337],[566,-332],[585,-323]],3.4);
    b.bed('iris',535,-344,5,1.22);
    b.board('cedar',561,-339);
    b.welcome('himalaya');
    for (const d of pair) {
      b.tree(549+d*11,-347,12,'cedar');
      b.specimen('cedar',549+d*14,-350,8.5);
      b.benchAt(547+d*9,-337,PI);
    }
  } else if (type === 'oak') {
    b.path([[427,175],[439,216],[449,248],[476,251],[488,243],[499,225],[511,206],[529,188]],3.4);
    for (let j = 0; j < 11; j++) b.tree(462+j*6,211 - 7*cos(j),8+b.rand()*6,'oak');
    b.specimen('cherry',473,229,5.86);
    b.specimen('leaves',497,241,5.6);
    b.bed('grass',486,240,4.4,1.57,0.49);
    b.welcome('zagros',1,5,5.1);
    b.board('oak',490,241);
    b.board('redbud',474,231);
  } else if (type === 'sand') {
    b.path([[454,302],[480,345],[517,357],[539,354],[555,342],[583,334]],3.6);
    for (let j = 0; j < 93; j++) {
      const x = 462+b.rand()*119, z = 311+b.rand()*79;
      if (hypot(x-522,z-356) < 6) continue;
      b.spray(j % 3 ? 'grass' : 'sage',x,z,0.56+b.rand()*0.43,1.66,0.082);
    }
    for (const x of [504,511,534,541,554]) {
      const z = 344+sin(x)*6;
      for (let i = 0; i < 6; i++) {
        const u = x+1.15*cos(i), v = z+1.15*sin(i), h = 2.4+b.rand();
        b.rod(wood,[x,0.07,z],[u,h,v],0.081,0.022,5);
        b.spray('leaves',u,v,1.7,1.53,h-0.77);
      }
    }
    b.welcome('steppe');
    b.board('saxaul',515,350);
  }
}

function boulevard(b, east) {
  const dir = east ? 1 : -1;
  const length = east ? 329 : 478;
  b.path([[dir*99,0],[dir*length,0]],7.4,'pavers',0.091);
  for (const d of pair) {
    b.path([[dir*99,d*12],[dir*length,d*12]],3.1);
    for (let j = 0; j < (east ? 21 : 34); j++) {
      const x = dir*(107+j*10.88), z = d*7.7;
      b.tree(x,z,10.5+3*b.rand(), j%5 === 3 ? 'cypress' : 'plane');
      if (j%3 === 0) b.lantern(x,z*0.68);
      if (j%4 === 1) b.benchAt(x,z*1.31,d < 0 ? 0 : PI);
      const display = !east && j >= 15 && j < 25;
      const count = display ? 10 : 4;
      for (let i = 0; i < count; i++) {
        const u = x+dir*10.88*i/count;
        const key = east ? 'leaves' : ['butter','lilac','red','pink','white'][j%5];
        b.spray(key,u,d*4.85,display ? 1.18 : 0.84,display ? 1.5 : 2.31);
        if (display) b.spray('leaves',u,d*5.73,1.1,1.85);
      }
    }
  }
  b.welcome(east ? 'east' : 'west',1,7,3.98);
  if (!east) {
    b.board('mums',-323,3,PI);
    for (let i = 0; i < 3; i++) {
      const x = -328-i*9;
      for (let j = 0; j < 24; j++) {
        const a = PI*j/24, c = PI*(j+1)/24;
        const p = t => [x,1.43+3.99*sin(t),4.4*cos(t)];
        b.rod(dark,p(a),p(c),0.081,0.081,5);
        b.spray(['butter','red','pink'][i],x,4.4*cos(a),1.27,1.39,0.8+3.99*sin(a));
      }
      for (const d of pair) b.box(dark,x,0,4.4*d,0.14,1.43,0.14);
    }
  }
}

function studyBeds(b) {
  b.path([[132,102],[164,122],[201,164],[219,208],[216,242],[226,282]],3.67);
  b.path([[162,241],[213,243],[263,243]],3.1);
  for (let i = 0; i < 11; i++) {
    const t = i*tau/11, x = 218+13*cos(t), z = 227+10*sin(t);
    if (sin(t)>0.88) continue;
    b.bed(['daisy','iris','red','white','leaves','sage'][i%6],x,z,2.3,1.77,0.97);
    b.tree(218+22*cos(t),227+18*sin(t),6+b.rand()*5,i<4?'cedar':'plane');
    b.box(dark,x,0.1,z+2,0.73,0.33,0.053);
  }
  b.patch('flagstone',218,227,7.42,7.42,0.11);
  b.disc(stone,218,227,0.12,3,3,0.33,18);
  b.specimen('gold',218,227,6.41,0.43);
  b.welcome('system',1,5.2,3.2);
  b.patch('flagstone',138,98,9.12,9.12,0.082);
  b.disc(stone,138,98,0.08,1.92,1.92,0.48);
  b.specimen('gold',138,98,10.4,0.55);
  b.board('ginkgo',137,100.8,-0.36);
  for (let j = 0; j < 10; j++) {
    const a = j*tau/10;
    if (sin(a)>0.7) continue;
    b.tree(138+11*cos(a),98+11*sin(a),8.2+b.rand()*2,'cypress');
    b.bed('white',138+9*cos(a),98+9*sin(a),2.18,1.7);
  }
  b.welcome('ginkgo',1,4.54);
  b.path([[144,94],[188,63],[221,62],[244,75],[247,102],[227,115]],3.15);
  lilies(b);
}

function herbs(b) {
  b.path([[-327,-22],[-329,-100],[-286,-100],[-276,-104],[-270,-139]],3.45);
  b.path([[-309,-99],[-304,-137],[-284,-158],[-259,-189]],3.27);
  for (let j = 0; j < 4; j++) {
    const x = -322 + j * 12;
    for (let k = 0; k < 5; k++) {
      const z = -112-k*6.4;
      b.floor('loam',x,z,8.36,4.7,0.096,2.5);
      for (const d of pair) {
        b.box(wood,x,0.045,z+d*2.35,8.36,0.25,0.17);
        b.box(wood,x+d*4.18,0.045,z,0.16,0.25,4.7);
      }
      for (let i = 0; i < 32; i++) b.spray(['sage','leaves','iris','lilac'][j],
        x-3.57+(i%8)*1.02,z-1.6+Math.floor(i/8)*1.04,0.68+b.rand()*0.37,1.34);
      if (!k) b.board(['sage','mint','borage','thyme'][j],x,z+2.67);
    }
    b.tree(x,-145,8.91,'cypress');
  }
  for (let j = 0; j < 5; j++) {
    const x = -307+j*14;
    b.lantern(x,-96,2.51);
    b.bed(j%2?'pink':'white',x,-86,5.58,4.24);
  }
  b.welcome('medicine',1,4.7,4.3);
}

function bulbs(b) {
  b.path([[-473,-255],[-444,-251],[-444,-201],[-413,-201],[-396,-212]],3.4);
  for (let j = 0; j < 4; j++) {
    const z = -213-j*5.8, h = 0.25+0.29*j;
    for (const d of pair) {
      const x = -444+8.8*d;
      b.box(0x9e7954,x,0.02,z,12.41,h,4.6);
      for (let i = 0; i < 92; i++) {
        const u = x+(i%23-11)*0.51, v = z+Math.floor(i/23)*1.1-1.65;
        b.spray(['tulip','iris','white','butter'][(j+(d+1))%4],u,v,0.88,0.95,h+0.03);
      }
    }
  }
  b.board('tulip',-449,-209);
  b.board('iris',-439,-209);
  b.welcome('bulbs',-1,4.9,3.5);
  for (const d of pair) for (let j = 0; j < 8; j++) {
    b.box(dark,-444+d*17,0,-207-j*4.34,0.16,2.14,0.16);
    b.spray('leaves',-444+d*17,-207-j*4.34,2,4.7);
  }
}

function nursery(b) {
  b.path([[-432,-403],[-430,-361],[-434,-332],[-441,-314],[-452,-256]],3.9);
  for (const d of pair) {
    const x = -435+d*9;
    b.floor('gravel',x,-337,12,24,0.065,4);
    for (let j = 0; j <= 5; j++) {
      const z = -347+j*4;
      for (const s of pair) {
        b.box(wood,x+5*s,0,z,0.165,3.36,0.16);
        beam(b,wood,[x+5*s,3.31,z],[x,5.3,z],0.14);
      }
      if (!j) continue;
      for (const s of pair) b.quad('clear',[x+s*5,3.34,z],[x,5.32,z],
        [x,5.32,z-4],[x+s*5,3.34,z-4]);
    }
    for (let j = 0; j < 16; j++) for (const s of pair) {
      const u = x+s*2.91, v = -346+j*1.24;
      b.lathe(0x9c5330,u,v,0.08,[[0.33,0],[0.46,0.54],[0.46,0.61],[0,0.62]],7);
      b.spray(j%2?'cedar':'leaves',u,v,1.5+b.rand(),1.4,0.55);
    }
    b.benchAt(x,-323);
    b.tree(x+8*d,-332,13);
  }
  b.welcome('nursery');
}

function plantings(b, name) {
  const {x,z,u,v} = plots[name], conifer = name === 'evergreen', prairie = name === 'prairie';
  b.welcome(name);
  b.path([[x-22,z+20],[u,v],[x+10,z+4],[x+22,z-13]],3.45);
  if (prairie) {
    for (let i = 0; i < 950; i++) {
      const a = i*2.4, r = Math.sqrt(i/950);
      const p = x+23*r*cos(a), q = z+17*r*sin(a);
      if (hypot(p-u,q-v)<3.4) continue;
      b.spray(i%4 ? (sin(p/4)+cos(q/5)>0 ? 'daisy':'grass'):'lilac',
        p,q,0.69+b.rand()*0.72,1.46);
    }
    b.board('cones',-73,-131,1.3);
    for (let j = 0; j < 11; j++) b.tree(x-16+j*4.75,z-22+5*sin(j),13+b.rand()*6,'cedar');
    return;
  }
  for (let j = 0; j < 18; j++) {
    const a = j*tau/18, r = 17 + 3*sin(7*j);
    if (sin(a) > 0.54) continue;
    b.tree(x+r*cos(a),z+r*sin(a),8.2+b.rand()*4,conifer?'oak':'ash');
    b.bed(conifer ? 'leaves' : 'sage',x+r*0.7*cos(a),z+r*0.7*sin(a),2.51,1.42,1.29);
  }
  b.specimen(conifer?'leaves':'copper',x,z,8.3);
  b.specimen(conifer?'leaves':'gold',x+8,z-5,6.78);
  if (!conifer) b.board('maple',x+0.67,z+2.63,0.7);
  b.benchAt(x-8,z+4);
}

// Lightweight distant stands complement the high-detail specimens. Avoid
// the sight lines, roads, planting beds, lakes and institute courtyards.
const clearings = Object.values(plots);
function shelterbelt(b, cx, cz) {
  for (let j = 0; j < 18; j++) for (let k = 0; k < 18; k++) {
    const x = cx-116+(j+b.rand())*12.89, z = cz-116+(k+b.rand())*12.89;
    const dry = x > 405 && z > 299;
    if (x < -476 || x > 640 || z < -688 || z > 368 + x*0.077 ||
        dry || x > 380 && z < -325 || (Math.abs(x)<61 && z>100) ||
        (Math.abs(z)<18 && x<370) || (Math.abs(x)<21 && z<0) ||
        (z>-412 && z<-393) || (z>-387 && z<-323 && x>218) ||
        (x>105 && x<191 && z>-321 && z<-242) ||
        hypot(x,z)<101 || blocked(...world(x,z),false) ||
        clearings.some(q => hypot(x-q.x,z-q.z)<24 || hypot(x-q.u,z-q.v)<12)) continue;
    const dense = z<-433 || (x>172 && x<441 && z<-93) || x<-138 && z>65;
    if (b.rand() > (dense ? 0.83 : 0.5)) continue;
    const fir = z < -430 && z > -557 || b.rand() < 0.18;
    const h = (dense?9:6)+5*b.rand(), w = h*(fir?0.36:0.71);
    if (b.rand() < 0.14) b.tree(x,z,h,fir?'cedar':'plane');
    else {
      // Both crossed cards share a trunk foot even on the steepest slopes.
      const root = height(...world(x,z));
      for (let i = 0; i < 2; i++) {
        const a = i*PI/2 + sin(x), u = cos(a)*w*0.5, v = sin(a)*w*0.5;
        const y = t => root - height(...world(x+t*u,z+t*v));
        b.quad(fir ? 'cypress' : 'plane',[x-u,y(-1),z-v],[x+u,y(1),z+v],
          [x+u,y(1)+h,z+v],[x-u,y(-1)+h,z-v]);
      }
      b.floor('shadow',x,z,w,w,0.088);
    }
    b.spray('leaves',x+1.44,z-1.28,1.27,2.62);
  }
}

// Each stop's geometry can stream independently of the rest of the 145 ha
// site. A second radius on departure avoids thrashing at the edge.
const zones = [
  [622,-398,66,gate], [0,0,113,square], [0,-188,86,terraces],
  [214,0,122,b=>boulevard(b,true)], [-286,0,194,b=>boulevard(b,false)],
  [375,-356,144,europe], [555,-362,38,b=>mountains(b,'fir')], [610,-306,32,eastAsia],
  [375,-206,88,caspian], [128,-148,40,b=>plantings(b,'caucasus')],
  [91,-308,40,b=>plantings(b,'evergreen')], [-78,-134,40,b=>plantings(b,'prairie')],
  [515,-94,106,b=>{ alborz(b); mountains(b,'juniper'); }],
  [487,228,64,b=>mountains(b,'oak')], [551,361,97,b=>{ salt(b); mountains(b,'sand'); }],
  [202,186,117,studyBeds], [0,148,42,cafe], [0,211,63,glasshouse],
  [-277,265,172,arboretum], [-283,-119,51,herbs],
  [-267,-210,154,b=>{ rockGarden(b); mountains(b,'rock'); }],
  [-444,-214,47,bulbs], [-435,-330,81,nursery], [-340,-511,139,forest],
  [0,-595,124,orchard], [405,-490,32,museum], [500,-537,33,restaurant],
];
for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
  const x = -364+232*i, z = -577+232*j;
  zones.push([x,z,164,b=>shelterbelt(b,x,z)]);
}

export function build(game) {
  const compact = game.software || globalThis.innerWidth < 710;
  const visible = new Map(), range = compact ? 140 : 203;
  let paints;
  return (x,z,timeMs) => {
    const [u,v] = local(x,z);
    let active = false;
    for (const [i,[a,d,r,make]] of zones.entries()) {
      const distance = hypot(u-a,v-d)-r;
      let group = visible.get(i);
      if (!group && distance < range) {
        const b = new Garden(87123+i);
        group = new T.Group();
        group.name = 'Botanical · '+i;
        make(b);
        b.finish(group, paints ??= palette());
        game.scene.add(group);
        visible.set(i, group);
      }
      if (!group) continue;
      group.visible = distance < range;
      if (distance > range+82) {
        game.scene.remove(group);
        for (const child of group.children) child.geometry.dispose();
        visible.delete(i);
      } else if (group.visible) active = true;
    }
    if (!active) return false;
    const flowing = [[0,0],[0,-188],[443,-356],[555,-26],[-218,-291]]
      .some(([a,d])=>hypot(u-a,v-d)<105);
    if (flowing) {
      paints.flow.map.offset.y = timeMs*0.00072%1;
      paints.flow.emissiveIntensity = game.scene.userData.sky === 'night' ? 0.59 : 0.78;
    }
    return flowing;
  };
}
