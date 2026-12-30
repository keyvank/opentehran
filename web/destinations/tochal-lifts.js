import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { height } from '../terrain.js';
import { lifts, stations } from './tochal-plan.js';
import { Works, gable } from './tochal-works.js';

const sides = [-1,1];
const radius = chair => chair ? 1.94 : 2.45;
const wheelHeight = chair => chair ? 7.1 : 7.6;

// Each pair of wheelhouses has its own continuous circuit. Keep both
// strands above the side slope too, especially at the lip of a ravine.
export function profile({line,chair,s,c}) {
  const y = line.map(([x,z],i) => height(x,z) +
    (i===0 || i===line.length-1 ? wheelHeight(chair) : (chair ? 11.6 : 14.5)));
  const spans = [];
  for (let i=1;i<line.length;i++) {
    const [x,z,start] = line[i-1], length = line[i][2]-start;
    const sag = Math.min(3.9,length*0.022);
    for (let j=1;j<48;j++) {
      const t = j/48, d = length*t;
      const cable = y[i-1]*(1-t)+y[i]*t-4*t*(1-t)*sag;
      for (const r of [-radius(chair),radius(chair)]) {
        const delta = height(x+d*s+c*r,z-d*c+s*r)+6.15-cable;
        if (delta<=0) continue;
        if (i===1) y[i] += delta/t;
        else if (i===line.length-1) y[i-1] += delta/(1-t);
        else { y[i-1] += delta; y[i] += delta; }
        break;
      }
    }
    spans.push({x,z,start,length,sag});
  }
  for (let i=0;i<spans.length;i++) {
    const span = spans[i];
    span.at = t => y[i]*(1-t)+y[i+1]*t-4*t*(1-t)*span.sag;
  }
  return spans;
}

function pylon(b,chair,h) {
  const r = radius(chair);
  if (chair) {
    b.disc('granite',0,0,-0.65,0.68,0.68,1.3,8);
    b.rod('steel',[0,0.5,0],[0,h+0.7,0],0.42,0.21,8);
    b.disc('orange',0,0,0.47,0.46,0.46,1.45,8);
  } else {
    // Four splayed columns, narrowing towards the headstock. Footings
    // step independently on the terrain, not on a shared horizontal slab.
    const point = (a,v,t) => [a*(1.34-t*0.75),0.56+t*(h-0.18),v*(1.22-t*0.67)];
    for (const i of sides) for (const j of sides) {
      const x = i*1.34, z = j*1.22;
      b.post('granite',x,z,1.4,0.58);
      b.rod('beam',point(i,j,0),point(i,j,1),0.145,0.075,5);
      const n = Math.ceil(h/2.95);
      for (let k=0;k<n;k++) {
        const t = k/n, u = (k+1)/n;
        b.rod('iron',point(i,j,t),point(i,-j,u),0.052,0.052,3);
        b.rod('iron',point(i,j,t),point(-i,j,u),0.052,0.052,3);
      }
    }
    for (const i of sides) {
      b.box('steel',0,h+0.28,i*0.53,7.1,0.22,0.18);
      b.rod('iron',[0,h+2.1,i*0.53],[3.3*i,h+0.32,i*0.53],0.08);
    }
    b.box('beam',0,h+0.36,0,0.16,1.78,0.16);
    b.box('beacon',0,h+2.14,0,0.23,0.19,0.23);
  }
  b.box('beam',0,h+0.36,0,2*r+1,0.28,0.55);
  for (const i of sides) {
    const x = i*(r-0.23);
    b.rod('steel',[0,h-2,0],[x,h+0.49,0],0.115,0.085,5);
    b.box('iron',x,h-0.27,0,0.17,0.72,0.45);
    b.box('iron',x,h-0.32,0,0.12,0.13,1.66);
    for (const z of [-0.67,0,0.67])
      b.rod('granite',[x,h-0.18,z],[i*(r+0.12),h-0.18,z],0.18,0.18,7);
  }
}

function turnaround(b,chair,key) {
  const r = radius(chair), y = wheelHeight(chair);
  b.post('steel',0,0,y+0.4,1.08);
  b.disc('beam',0,0,y-0.72,0.59,0.59,1.31,12);
  b.disc('amber',0,0,y-0.15,r,r,0.31,24);
  b.disc('iron',0,0,y-0.18,r-0.2,r-0.2,0.36,24);
  for (let i=0;i<4;i++) {
    const a = i*Math.PI/4, x = Math.cos(a)*r, z = Math.sin(a)*r;
    beam(b,'steel',[-x,y-0.23,-z],[x,y-0.23,z],0.16,0.13);
  }
  if (!chair) return;
  b.pave('walk',0,0,9,10,0.095,3);
  b.box('beam',0,y+0.34,0,4.7,0.56,4.7);
  b.box('scarlet',0,y+0.88,0,4.96,1.2,4.96);
  b.box('ivory',0,y+2,0,5.1,0.21,5.1);
  for (const i of sides) {
    b.sign(key,0,y+1.43,2.52*i,4.4,i);
    b.box('glow',0,y+0.3,1.88*i,3.8,0.06,0.13);
  }
  b.pave('lampPool',0,0,12,12,0.165);
}

// Faceted, clipped-corner glazing, enamel lower panels, sill, door rails,
// curved hanger and a grip whose local origin is the point on the rope.
function carriage(chair,key) {
  const b = new Works();
  b.box('beam',0,-0.12,0,0.28,0.21,0.62);
  b.rod('steel',[0,0,0],[0,-0.38,0],0.075);
  b.rod('iron',[0,-0.36,0],[0,-0.79,-0.45],0.07);
  if (chair) {
    b.rod('steel',[0,-0.74,-0.46],[0,-2,-0.45],0.066);
    b.box('marine',0,-2.62,0,2.16,0.17,0.72);
    b.box('amber',0,-2.48,-0.36,2.15,0.57,0.18);
    for (const i of sides) {
      b.rod('beam',[0,-1.62,-0.46],[i,-2.1,-0.46],0.054);
      b.box('steel',i,-2.68,-0.4,0.07,0.67,0.07);
      b.rod('beam',[i,-1.99,-0.38],[i,-2.14,0.52],0.042);
    }
    b.box('steel',0,-2.14,0.52,2.07,0.065,0.065);
    b.box('beam',0,-2.62,0.5,0.05,0.98,0.05);
    b.box('beam',0,-3.11,0.5,1.89,0.075,0.09);
  } else {
    b.rod('steel',[0,-0.74,-0.45],[0,-1.22,0],0.087);
    const outline = [[-0.7,1],[0.7,1],[1,0.67],[1,-0.67],[0.7,-1],[-0.7,-1],[-1,-0.67],[-1,0.67]];
    const p = (i,h,r) => [outline[i%8][0]*r,h,outline[i%8][1]*r*0.96];
    for (let i=0;i<8;i++) {
      const panel = (k,h,r,y,s) => b.quad(k,p(i,h,r),p(i+1,h,r),p(i+1,y,s),p(i,y,s));
      panel('snow',-1.12,0,-1.19,0.89);
      panel(key,-1.19,0.89,-1.34,1);
      panel('bubble',-1.34,1,-2.42,1.09);
      panel('mirror',-1.49,1.02,-1.68,1.04);
      panel('steel',-2.42,1.09,-2.51,1.09);
      panel(key,-2.51,1.09,-2.98,1);
      panel('ivory',-2.98,1,-3.16,0.88);
      panel('beam',-3.16,0.88,-3.23,0);
      b.rod('beam',p(i,-1.3,1),p(i,-2.46,1.09),0.044,0.04,4);
    }
    for (const s of sides) {
      b.rod('steel',[s,-1.3,0],[s*1.095,-2.5,0],0.043,0.043,4);
      b.box('ivory',0,-2.84,s,0.47,0.19,0.045);
    }
  }
  return b.geometry(Object.keys(b.parts),true);
}

function circuit(root,pal,lift,spans,id) {
  const {chair,line,c,s,length,angle} = lift;
  const r = radius(chair), turn = Math.PI*r, loop = 2*(length+turn);
  const n = Math.round(loop/(chair ? 31 : 64)), step = loop/n;
  const stock = new T.InstancedMesh(carriage(chair,['scarlet','marine','scarlet'][id]),pal.body,56);
  stock.frustumCulled = false;
  stock.instanceMatrix.setUsage(T.DynamicDrawUsage);
  root.add(stock);
  const m = new T.Matrix4(), [ax,az] = line[0];
  return (x,z,ms) => {
    const along = (x-ax)*s-(z-az)*c, cross = (x-ax)*c+(z-az)*s;
    stock.count = 0;
    if (Math.abs(cross)<310 && along>-310 && along<length+310) {
      const t = ((ms*0.001*(chair ? 2.65 : 4.8))%step);
      for (let j=0;j<n;j++) {
        const q = t+j*step, uphill = q<length+turn;
        const a = uphill ? q : q-length-turn;
        const arc = Math.max(0,a-length)/r;
        const side = uphill ? 1 : -1;
        const d = uphill ? Math.min(a,length) : Math.max(0,length-a);
        if ((along-d)**2+cross**2>306**2) continue;
        const span = spans.find(p => d<=p.start+p.length) || spans.at(-1);
        const y = span.at((d-span.start)/span.length);
        const u = side*r*Math.cos(arc), v = d+side*r*Math.sin(arc);
        m.makeRotationY(-angle+arc+(uphill ? Math.PI : 0));
        m.setPosition(ax+c*u+s*v,y,az+s*u-c*v);
        stock.setMatrixAt(stock.count++,m);
      }
    }
    stock.visible = stock.count>0;
    stock.instanceMatrix.needsUpdate = stock.visible;
    return stock.visible;
  };
}

// Register small sectors rather than a single seven-kilometre bounding
// sphere. Wires and moving grips read the exact same sag function.
export function liftSectors(add) {
  lifts.forEach((lift,id) => {
    const {chair,angle,line,c,s} = lift;
    const r = radius(chair);
    let spans;
    const get = () => spans ??= profile(lift);
    const [ax,az] = line[0], [bx,bz] = line.at(-1);
    add((ax+bx)/2,(az+bz)/2,lift.length/2+310,(_,root,pal) =>
      circuit(root,pal,lift,get(),id), (x,z) => Math.abs((x-ax)*c+(z-az)*s)<310);
    for (let i=0;i<line.length-1;i+=2) {
      const [x,z,start] = line[i], [u,v,end] = line[Math.min(i+2,line.length-1)];
      add((x+u)/2,(z+v)/2,340+(end-start)/2,b => {
        const spans = get();
        for (let j=i;j<Math.min(i+2,spans.length);j++) {
          const span = spans[j], {x,z,length} = span;
          b.frame(x,z,angle);
          if (j) pylon(b,chair,span.at(0)-b.base);
          else turnaround(b,chair,id===3 ? 'chair':'piste');
          for (const a of sides) {
            const pt = t => [a*r,span.at(t)-b.base,-length*t];
            for (let k=0;k<12;k++) b.rod('rope',pt(k/12),pt((k+1)/12),0.041,0.041,4);
          }
          if (j===spans.length-1) {
            b.frame(bx,bz,angle);
            turnaround(b,chair,id===3 ? 'chair':'piste');
          }
        }
      });
    }
  });
  for (const station of stations) add(station[1],station[2],340,b => terminal(b,...station));
}

function terminal(b,id,x,z,a,w,d) {
  const summit = id===7, accent = id===1 ? 'marine' : id===5 ? 'enamelBlue':'scarlet';
  const eave = ({1:13.05,2:10.7,5:12.84,7:9.2})[id];
  b.frame(x,z,a);
  b.pave('pavers',0,0,w*2+3,d*2+6,0.115,3.5);
  // Open viewing aisles flank the protected machinery. Two-tone faceted
  // end screens and roof trusses carry the numbered station boards.
  gable(b,w+0.86,d+1,eave,id===5 ? 4.9 : 3.65,summit ? 'snow':accent,id===2 ? -2.7:0);
  for (const s of sides) {
    const wall = s*(w-1.6);
    b.post('beam',wall,0,eave-0.45,3.08,(d-2)*2);
    b.box(accent,wall,eave-2.6,0,3.32,2.3,d*2-3.8);
    for (let j=-2;j<=2;j++) {
      const v = (d-2)*j/2.5, step = (d-2)/2.5;
      const y = b.y(wall,v);
      b.box('window',wall,y+1,v,3.19,Math.max(1,eave-y-3.65),step-0.28);
      b.box('steel',wall,y+0.89,v,3.28,0.14,step);
      b.post('steel',wall,v-step/2,eave,3.37,0.18);
      b.pave('lampPool',s*(w-3),v,9,9,0.166);
    }
    b.rail(4.22*s,-d+2.6,4.22*s,d-2.6,1.23);
    b.pave('yellow',4.55*s,0,0.17,2*d-4,0.137);
    b.under.road(b.world(5.1*s,-d+1),b.world(5.1*s,d-1),0.09,0.14,'lines');
    const v = s*(d-1.5);
    b.box('beam',0,eave-0.24,v,2*w,0.46,0.47);
    for (const t of sides) {
      b.post('steel',t*(w-1.6),v,eave,0.63);
      b.rod('iron',[t*(w-1.6),eave-2.4,v],[t*(w-4.1),eave,v],0.135);
      beam(b,'steel',[t*(w-1),eave,v],[t*2,eave+2.3,v],0.16);
      b.box('glow',t*(w-2.3),eave-0.32,v,3,0.094,0.12);
    }
    b.box(accent,0,eave-0.34,s*(d+0.21),2*w,0.75,0.48);
    b.sign('s'+id,0,eave+1.15,s*(d+1.24),Math.min(w*1.12,12.8),s);
    b.box('glow',0,eave-0.24,s*(d+0.49),w*1.86,0.084,0.06);
    b.sign('next',wall,b.y(wall,v)+2.45,v+s*0.48,3.5,s);
  }
  // The return strand is visible from both ends of each terminal.
  for (let v=1-d;v<=d;v+=5) {
    b.box('iron',0,eave-0.21,v,2*w,0.27,0.18);
    for (const s of sides) b.box('glow',s*(w-3.3),eave-0.29,v,2.2,0.075,0.28);
  }
}
