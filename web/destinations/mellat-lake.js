import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { mesh } from '../scenery.js';
import { tau } from '../plaza.js';
import { shore, island, twins } from './mellat-plan.js';

const { cos, sin, PI } = Math;
function water(b) {
  const loop = p => p.map(([x, z]) => new T.Vector2(x,z));
  const indices = T.ShapeUtils.triangulateShape(loop(shore), [loop(island)]);
  const ring = [...shore, ...island];
  b.parts['/lake'] = {
    pos: ring.flatMap(([x,z]) => [x,0.135,z]),
    uv: ring.flatMap(([x,z]) => [x/11,z/8]),
    idx: indices.flatMap(([i,j,k]) => [i,k,j]),
  };
  // Follow the terrain triangle cuts even on the long runs of shoreline.
  for (const p of [shore, island]) for (let j = 0; j < p.length; j++) {
    const [x,z] = p[j], [u,v] = p[(j+1) % p.length];
    const n = Math.ceil(Math.hypot(u-x,v-z)/3);
    for (let i=0;i<n;i++) {
      const a = k => [x+(u-x)*k/n, 0.19, z+(v-z)*k/n];
      beam(b,'slate',a(i),a(i+1),0.72,0.34);
      beam(b,'sand',a(i),a(i+1),0.76,0.22);
      if ((j+i)%3 === 0) {
        const [xx,,zz] = a(i);
        b.ball('moss',xx,0.37,zz,0.39,0.26,0.45,5);
      }
    }
  }
}

// One geometry for the full fountain score. Each stream has its own pulse
// and a separate terrain datum; all vertices of a nozzle stay pinned.
function music(q, b) {
  const xyz = [], hues = [], indices = [], streams = [];
  function arc(x, z, dx, dz, h, radius, phase, color) {
    const start = xyz.length/3, rgb = new T.Color(color);
    const a = height(x,z) + 0.16, d = height(x+dx,z+dz) + 0.16 - a;
    for (let i=0; i<=14; i++) {
      const t = i / 14;
      const y = 4*h*t*(1-t);
      for (let j=0; j<4; j++) {
        const r = radius * (1+0.38*t), f = j*PI/2 + t;
        const k = xyz.length/3;
        xyz.push(x + t*dx + r*cos(f), a + d*t + y, z + t*dz + r*sin(f));
        hues.push(rgb.r,rgb.g,rgb.b);
        if (i) {
          const m = j === 3 ? k - 3 : k + 1;
          indices.push(k-4,m-4,m,k-4,m,k);
        }
      }
    }
    streams.push([start,a,d,h,phase]);
    b.ring('spray',x+dx,z+dz,0.164,0.76,0.76,0.094,13);
    b.ball('bulb',x,0.2,z,0.25,0.11,0.25,5);
  }
  for (let i=-7;i<=7;i++) {
    const x = 891 + i*3.2, z = -8775 - i*1.72;
    const color = [0x98faff,0xffcb83,0xccaaff,0xff9fbb][(i+8)%4];
    for (const s of twins) arc(x,z,3.8*s,6.8*s,5.1+3*sin(i*1.6),0.088,i*0.68+s*0.5,color);
    arc(x,z,0.8,1,16-Math.abs(i)*1.45,0.192,-i*0.63,0xe8faff);
  }
  const g = new T.BufferGeometry();
  const pos = new T.Float32BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage);
  g.setAttribute('position',pos);
  g.setAttribute('color',new T.Float32BufferAttribute(hues,3));
  g.setIndex(indices);
  const spray = q.materials.spray.clone();
  spray.vertexColors = true;
  const m = mesh(q.parent,g,spray);
  m.name = 'Mellat · Musical fountain';
  let last = -Infinity;
  return t => {
    if (t-last < 33) return;
    last = t;
    for (const [k,y,d,h,p] of streams) {
      const amp = h * (0.72 + 0.19*sin(t*0.002+p) + 0.09*cos(t*0.0032-p));
      for (let i=1;i<14;i++) {
        const f = i/14, v = y + d*f + 4*amp*f*(1-f);
        for (let j=0;j<4;j++) pos.setY(k+4*i+j,v);
      }
    }
    pos.needsUpdate = true;
    q.materials.lake.map.offset.set(t*0.000033,t*0.000041);
  };
}
function restaurant(q) {
  const b = q.site('cafe');
  b.floor('/porcelain',-2,0,35,20,0.092,2.4);
  b.strip('pavers',[12,15],[11,2],5.4,0.115);
  b.box('copper',-10.7,-0.5,-1.7,15.4,4.91,10.4);
  for (let i=0;i<6;i++) {
    const x = -17.3+i*2.65;
    b.box('mirror',x,0.84,3.55,2.34,2.95,0.14);
    b.box('bulb',x,3.7,3.64,2.31,0.1,0.12);
  }
  for (const i of twins) {
    const x = -10.7+8.45*i;
    b.quad('cedarWood',[x,4.5,-8.4],[x,4.5,4.7],[-10.7,6.9,4.7],[-10.7,6.9,-8.4]);
    b.quad('blush',[x,4.5,4.7],[-10.7,4.5,4.7],[-10.7,6.9,4.7],[x,4.5,4.7]);
    beam(b,'copper',[x,4.47,4.75],[-10.7,6.91,4.75],0.42,0.35);
  }
  b.box('ink',-10.7,4.19,4.75,7.6,1.34,0.18);
  b.sign(-10.7,4.86,4.86,7.4,1.27,'رستوران آکو','AQU  •  ISLAND  RESTAURANT',0,'#4e2d21');
  b.lathe('cedarWood',6,-1.8,0,[[9.5,3.9],[5.3,5.84],[4.4,5.84],[5.3,6.25],[0,8.35]],10);
  b.lathe('blush',6,-1.8,0,[[9.5,3.7],[9.5,3.9],[0.12,3.9]],10);
  b.lathe('bulb',6,-1.8,0,[[9.46,3.64],[9.46,3.74]],10);
  b.lathe('mirror',6,-1.8,0,[[4.5,5.83],[4.5,6.28]],10);
  for (let i=0;i<10;i++) {
    const t=i*tau/10;
    const p=(r,y) => [6+r*cos(t),y,-1.8+r*sin(t)];
    b.rod('redwood',p(8,0),p(8,3.8),0.147);
    b.rod('copper',p(9.52,3.94),p(5.36,5.89),0.073);
    b.rod('brass',p(6,3.8),p(6,3.2),0.028);
    b.ball('bulb',...p(6,3.07),0.17,0.22,0.17,6);
  }
  b.disc('cedarWood',6,-1.8,0,2.1,2.1,1.11,16);
  b.disc('blush',6,-1.8,1.09,2.18,2.18,0.11,16);
  b.sign(6,2.89,6.58,4.9,1.15,'کافه جزیره','ISLAND CAFÉ',0,'#632e23');
  b.box('cedarWood',6,2.23,6.48,5,1.57,0.13);
  for (const [x,z] of [[-16,7],[-11,7],[-6,7],[1,1],[4,3],[1,-4],[9,-4],[11,0]]) {
    b.rod('iron',[x,0,z],[x,0.85,z],0.09);
    b.disc('chalk',x,z,0.84,0.79,0.79,0.086,12);
    b.lathe('peacock',x,z,0.93,[[0.09,0],[0.12,0.18],[0.064,0.24]],6);
    b.ball('rose',x,1.2,z,0.147,0.11,0.147,5);
    for (const s of twins) {
      b.box('redwood',x+s*1.2,0.05,z,0.49,0.46,0.58);
      b.box('cedarWood',x+s*1.43,0.52,z,0.09,0.61,0.58);
    }
    b.floor('lampPool',x,z,5.3,5.3,0.143);
  }
  for (const x of [-16,-8,0]) b.bed(x,10.8,2.6,0.8,'rose');
  b.commit();
}

function duck(b,x,z,k) {
  b.ball('chalk',x,0.25,z,0.41*k,0.22*k,0.21*k,7);
  b.rod('chalk',[x+0.23*k,0.31,z],[x+0.33*k,0.53*k,z],0.12*k);
  b.ball('pine',x+0.34*k,0.58*k,z,0.15*k,0.146*k,0.15*k,7);
  b.ball('saffron',x+0.49*k,0.55*k,z,0.11*k,0.036*k,0.082*k,6);
  b.ring('spray',x,z,0.159,0.61*k,0.38*k,0.027,16);
}
export function lake(q) {
  const b = q.site('lake');
  water(b);
  for (const [i,[x,z]] of [[925,-8746],[923,-8745],[921,-8744],[863,-8757],[862,-8755]].entries())
    duck(b,x,z,i%3 ? 0.79 : 1);
  const animate = music(q,b);
  for (const [a,c] of [
    [[890,-8700],[923,-8721]],[[923,-8721],[939,-8749]],[[939,-8749],[947,-8781]],
    [[947,-8781],[932,-8823]],[[932,-8823],[912,-8860]],[[802,-8730],[782,-8777]],
    [[782,-8777],[791,-8829]],[[816,-8730],[806,-8715]],[[849,-8822],[839,-8793]],
    [[808,-8718],[861,-8698]],
  ]) b.strip('walk',a,c,5.65,0.071+(a[0]%7)*0.004);
  b.floor('/porcelain',937,-8741,15,12,0.1,3);
  for (const [x,z] of [[927,-8725],[943,-8760],[945,-8793],[931,-8832],[918,-8866],
    [786,-8784],[841,-8803],[810,-8715],[842,-8704]]) b.lamp(x,z);
  b.board(934,-8748,'دریاچه ملت','MELLAT  •  MUSICAL FOUNTAIN',-0.42,3.85);
  b.board(922,-8860,'پل دریاچه','LAKE  FOOTBRIDGE',-2.27);
  b.board(812,-8720,'رستوران جزیره','AQU  •  ISLAND',0.52);
  for (const [x,z,a] of [[932,-8731,2.02],[939,-8756,1.94],[943,-8773,1.5],[941,-8795,1.1],
    [905,-8708,2.83],[838,-8709,-2.83],[838,-8800,0]]) b.bench(x,z,a);
  for (const [x,z] of [[934,-8730],[948,-8762],[926,-8872],[875,-8688],[890,-8700]])
    b.bed(x,z,2.7,1.43,'saffron');
  for (const [x,z] of [[789,-8780],[802,-8836],[812,-8851],[812,-8813],[832,-8810],[849,-8806],
    [865,-8787],[945,-8754],[945,-8804],[933,-8824],[914,-8873],[888,-8874],[922,-8711],
    [907,-8696],[875,-8699],[842,-8712],[829,-8719]]) {
    b.tree(x,z,10+Math.abs(x)%5,(x+z)%3?'plane':'cedar');
  }
  b.commit();
  restaurant(q);
  return animate;
}
