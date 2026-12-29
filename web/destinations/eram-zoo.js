import { height } from '../terrain.js';
import { both, canopy, Fair, group } from './eram-workshop.js';
import { habitats, pond, zooGate } from './eram-plan.js';
import { lamp, path, seat, tables } from './eram-grounds.js';

const { cos,sin,PI } = Math;

function gate(b) {
  const [x,z,r]=zooGate;
  b.on(x,z,r,()=>{
    for (const s of both) {
      b.box('ochre',s*5.5,-0.5,0,4.3,4,3.4);
      b.box('teal',s*5.5,1.05,1.72,2.77,1.51,0.12);
      b.box('oak',s*5.5,1.06,1.82,3.12,0.14,0.61);
      b.box('silver',s*5.5,1.19,1.8,0.062,1.39,0.086);
      b.sign('ticket',s*5.5,2.96,1.76,2.41,0.68);
      canopy(b,s*5.5,3.65,0,3.22,1.9,'leaf',12);
      b.box('hickory',s*3.43,-0.22,0,0.54,5.4,1.5);
    }
    b.box('hickory',0,3.53,0,8.35,2.41,1.72);
    for (const s of both) b.sign('zoo',0,4.75,s*0.88,8.17,2.16,s<0);
    // Padded paw-print relief crowning the timber arch.
    b.ball('gold',0,6.32,0,0.78,0.53,0.21,9);
    for (const j of [-3,-1,1,3]) b.ball('gold',j*0.36,7.24-0.059*j*j,0,0.24,0.32,0.18,7);
  });
  b.floor('pavers',x,z,22,22,0.088,4);
  tables(b,6,8);
}

function elephant(b) {
  b.ball('grey',0,2.18,0,2.21,1.57,1.23,12);
  b.ball('grey',1.77,2.49,0,1.16,1.25,1.09,12);
  b.pole('grey',[-1.88,2.41,0],[-2.44,0.61,0],0.087,0.049);
  for (const s of both) {
    b.ball('grey',1.54,2.42,s*1.03,0.9,1.24,0.28);
    b.ball('black',2.52,2.71,0.76*s,0.078);
    for (const j of both) {
      b.pole('grey',[j*1.19,0.01,s*0.65],[j*1.05,1.77,s*0.62],0.4,0.51,8);
      b.disc('stone',j*1.19,s*0.65,0,0.42,0.4,0.16,8);
    }
    b.pole('ivory',[2.46,2.12,s*0.47],[3.16,1.74,s*0.66],0.117,0.082);
    b.pole('ivory',[3.16,1.74,s*0.66],[3.58,1.84,s*0.71],0.082,0.012);
  }
  const trunk=[[2.49,2.59],[2.99,2.12],[3.06,1.4],[2.95,0.68],[3.18,0.39],[3.58,0.6]];
  for (let i=1;i<trunk.length;i++)
    b.pole('grey',[...trunk[i-1],0],[...trunk[i],0],0.52-0.071*i,0.449-0.071*i,9);
}

function animal(b,k) {
  if (k==='elephant') return elephant(b);
  const bear=k==='bear', tiger=k==='tiger', deer=k==='deer', lion=k==='lion';
  const fur=bear?'brown':tiger?'amber':deer?'oak':'ochre';
  const h=deer?1.39:bear?1.12:0.91, y=h+(deer?0.98:0.32), r=bear?0.71:deer?0.34:0.43;
  b.ball(fur,0,h,0,1.17,r,r*0.84,10);
  b.pole(fur,[0.65,h,0],[1.08,y,0],r*0.74,r*0.52);
  if (lion) b.ball('hickory',0.994,y,0,0.49,0.64,0.58);
  b.ball(fur,1.253,y,0,0.45,0.39,0.36);
  b.ball('sand',1.576,y-0.13,0,0.254,0.214,0.24,7);
  b.ball('black',1.779,y-0.059,0,0.122,0.078,0.127,6);
  if (tiger) for (let j=-3;j<=3;j++) {
    const x=j*0.231, a=r*Math.sqrt(1-(x/1.17)**2);
    b.ball('dark',x,h+0.057,0,0.059,a,a*0.895,8);
  }
  if (lion||tiger) {
    b.pole(fur,[-0.8,h,0],[-1.42,0.31,0],0.092,0.063);
    b.pole(fur,[-1.42,0.31,0],[-1.95,0.53,0],0.063,0.058);
    b.ball('brown',-1.95,0.53,0,0.109);
  }
  for (const s of both) {
    b.ball(fur,1.12,y+0.306,s*0.232,0.122,0.169,0.121,6);
    b.ball('black',1.49,y+0.073,s*0.271,0.047,0.047,0.047,5);
    if (deer) {
      b.pole('sand',[1.21,y+0.29,s*0.17],[0.69,y+1.15,s*0.5],0.051,0.021);
      for (let j=0;j<3;j++)
        b.pole('sand',[1.11-j*0.13,y+0.46+j*0.21,s*(0.24+j*0.081)],
          [1.32-j*0.15,y+0.7+j*0.23,s*(0.3+j*0.081)],0.038,0.015);
    }
    for (const j of both) {
      const a=j*0.75+s*0.12;
      b.pole(fur,[a,h,s*r*0.41],[a+j*0.05,0.06,s*r*0.49],r*0.42,deer?0.057:r*0.25,7);
      b.ball(fur,a+j*0.05,0.081,s*r*0.49,0.174,0.12,0.125,7);
    }
  }
}

function enclosure(b,[x,z,w,d,k]) {
  b.floor('grass',x,z,2*w,2*d,0.081,6);
  // Two rails follow the slope; keep the foreground low for children.
  for (const s of both) for (const swap of [true,false]) {
    const n=swap?8:12;
    const p=(j,h)=>{
      const a=x+w*(swap?s:2*j/n-1), c=z+d*(swap?2*j/n-1:s);
      return [a,height(a,c)+h,c];
    };
    for (let i=0;i<n;i++) {
      b.pole('hickory',p(i,0),p(i,1.08),0.073);
      for (const y of [0.36,0.94]) b.pole('oak',p(i,y),p(i+1,y),0.05);
    }
  }
  for (let j=0;j<7;j++) {
    const a=x+0.74*w*cos(j), c=z-d*0.68+0.92*sin(j);
    b.ball(j%3?'stone':'sand',a,height(a,c)+0.4,c,1.76,1.4+sin(j*3.8)*0.43,1.59,6);
    if (!(j%2)) b.tree(a,c-0.58,5.78+j*0.31,'plane',0.12);
  }
  b.on(x-w+3,z+d,0,()=>{
    b.box('hickory',0,0,0,0.17,2,0.14);
    b.box('gold',0,1.17,0,4.18,1.17,0.23);
    b.sign(k,0,1.76,0.127,4.02,1.06);
  });
  lamp(b,x+w-0.6,z+d+0.46);
  b.floor('shadow',x,z,9,5,0.118);
}

export function garden(b,parent) {
  gate(b);
  path(b,[[-9801,-2241],[-9789,-2220],[-9773,-2199],[-9764,-2141],[-9763,-2081],
    [-9742,-2076],[-9708,-2063],[-9667,-2085],[-9658,-2082],[-9640,-2050],[-9631,-2021],
    [-9606,-2005],[-9572,-1984],[-9539,-1983],[-9503,-2017],[-9469,-2028],[-9450,-2042]],6);
  path(b,[[-9764,-2141],[-9723,-2142],[-9700,-2136],[-9674,-2111],[-9658,-2082]],5);
  path(b,[[-9700,-2136],[-9697,-2099],[-9708,-2063],[-9706,-2022]],4);
  path(b,[...pond,pond[0]],2,'pavers',0.071);
  b.on(-9656,-2089,PI/2,()=>{
    b.box('oak',0,0,0,0.124,2.24,0.124);
    b.sign('pond',0,1.78,0.104,3.93);
  });
  for (const [x,z] of [[-9757,-2196],[-9773,-2168],[-9713,-2137],[-9718,-2081],[-9684,-2065],
    [-9652,-2071],[-9654,-2033],[-9621,-1997],[-9556,-1991],[-9525,-2006],[-9486,-2016]]) {
    seat(b,x,z,0);
    lamp(b,x+2,z);
    b.tree(x-3,z-0.5,7.7);
  }
  const moving=[];
  for (const h of habitats) {
    const [x,z,,,k]=h;
    enclosure(b,h);
    const q=new Fair(b.materials), body=group(parent);
    animal(q,k);
    q.finish(body);
    moving.push([body,x,z]);
    if (k!=='lion' && k!=='tiger') {
      const calf=group(parent,x+3.4,height(x+3.4,z+2.7)+0.12,z+2.7,PI+0.46);
      calf.scale.setScalar(0.61);
      for (const mesh of body.children) calf.add(mesh.clone());
    }
  }
  return t=>moving.forEach(([g,x,z],i)=>{
    const a=t*(i===0?0.142:0.23)+i;
    const u=x+2.7*sin(a), v=z+1.17*cos(a);
    g.position.set(u,height(u,v)+0.13,v);
    g.rotation.y=Math.atan2(1.17*sin(a),2.7*cos(a));
  });
}
