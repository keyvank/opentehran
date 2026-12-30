import { Exhibit, both } from './bookgarden-print.js';
import { beam } from '../architecture.js';
import { tau } from '../plaza.js';

const { sin, cos } = Math;
const spine = x => 3.13 - 0.052*x - 0.052*x*x;

// Anatomical model: the fused neck, rib cage, flipper bones, long curling
// line of vertebrae and the paired rows of teeth are visible from both sides.
function skeleton(b) {
  for (let i=0; i<36; i++) {
    const x=-2.39+i*0.17, y=spine(x), h=0.16-0.0026*i;
    b.rod('bone',[x-0.078,spine(x-0.078),0],[x+0.078,spine(x+0.078),0],h,h,8);
    b.rod('cream',[x,y,0],[x+0.073,y+2.9*h,0],h*0.48,h*0.21,5);
    if (i%2===0) for (const s of both)
      b.rod('bone',[x,y,0],[x+0.027,y-0.03,s*h*2.35],h*0.55,h*0.17,5);
  }
  b.ball('bone',-2.59,2.77,0,0.538,0.428,0.54,14);
  b.ball('cream',-2.73,2.95,0,0.451,0.31,0.43,12);
  for (const s of both) {
    const rod = (a,v,r,h=r) => b.rod('bone',a,v,r,h,6);
    const jaw = (x,k) => [-2.84-x,2.72+k*x,s*(0.388-0.185*x)];
    for (const k of [-0.38,0.011]) {
      rod([-2.36,2.59,0.32*s],jaw(0.39,k),0.22,0.149);
      rod(jaw(0.19,k),jaw(1.48,k),0.166,0.068);
      rod(jaw(1.45,k),[-4.36,2.72+k*1.48,0],0.071);
      for (let j=0;j<10;j++) {
        const [x,y,z]=jaw(j*0.104+0.48,k);
        b.rod('cream',[x,y,z],[x-0.035,y+(k<0?0.206:-0.212),z],0.051,0.009,5);
      }
    }
    b.ball('ink',-2.84,2.923,s*0.432,0.152,0.121,0.05,9);
    rod([-3.09,2.84,s*0.428],[-2.87,3.124,s*0.425],0.075,0.06);
    rod([-2.87,3.124,s*0.425],[-2.59,3.01,s*0.435],0.059,0.094);
    for (let i=0;i<12;i++) {
      const x=-2.06+0.186*i, size=1-0.008*(i-4.2)**2;
      const p = j => {
        const a=j*(0.39-i*0.005);
        return [x+0.039*j,spine(x)+size*(0.701*cos(a)-0.706),
          s*(0.105+size*0.643*sin(a))];
      };
      for (let j=0;j<8;j++) rod(p(j),p(j+1),0.047-0.0019*j,0.045-0.0019*j);
    }
    // Scapula and radiating digits.
    const elbow=[-1.42,1.88,s*0.87];
    b.quad('cream',[-1.95,2.58,s*0.805],[-1.18,2.44,s*0.81],elbow,[-1.65,2.03,s*0.86]);
    for (const d of both) rod(elbow,[-1.24+d*0.109,1.67,s*1.18],0.081,0.062);
    for (let j=0;j<5;j++) {
      const p = a => [-1.23+0.052*(j-2)+a*(0.029+j*0.06),1.69-0.156*a,s*(1.171+0.174*a-0.005*j*a)];
      for (let k=0;k<4;k++) rod(p(k),p(k+0.92),0.052-0.008*k,0.05-0.008*k);
    }
  }
}

function skin(root,m) {
  const b = new Exhibit();
  // Tapered cross sections, white belly and variable eye and saddle patches.
  const profile = [
    [-4.6,2.59,0.16,0.12],[-4.42,2.56,0.41,0.345],[-4.08,2.52,0.64,0.53],
    [-3.6,2.57,0.86,0.685],[-2.8,2.66,1.033,0.846],[-2,2.689,1.14,0.93],
    [-1,2.71,1.19,0.963],[0,2.68,1.178,0.926],[1,2.61,1.017,0.748],
    [2,2.51,0.81,0.469],[3,2.31,0.536,0.29],[3.72,2.15,0.273,0.186],[4.09,2.09,0.12,0.135],
  ];
  const p = ([x,y,h,r],i) => [x,y+h*cos(i*tau/24),r*sin(i*tau/24)];
  for (let i=0;i<profile.length-1;i++) {
    const a=profile[i], d=profile[i+1];
    for (let j=0;j<24;j++) {
      const k=Math.min(j,23-j);
      const key=k>=(i<2?6:i>7?7:8) ? 'white' : i===8 && k<=2 ? 'grey' : 'dark';
      b.quad(key,p(a,j),p(d,j),p(d,j+1),p(a,j+1));
    }
  }
  b.ball('dark',-4.59,2.59,0,0.066,0.162,0.122,8);
  for (const s of both) {
    b.ball('white',-2.63,2.88,s*0.818,0.61,0.26,0.105,16);
    b.ball('grey',-3.32,2.64,s*0.748,0.059,0.052,0.048,8);
    b.ball('white',-3.33,2.65,s*0.79,0.022,0.023,0.016,6);
    b.quad('dark',[-0.82,3.716,s*0.27],[0.12,5.25,0],[0.186,4.26,s*0.124],[0.5,3.677,s*0.289]);
    b.quad('dark',[3.54,2.15,0],[4.25,1.897,s*1.31],[4.65,1.89,s*1.47],[4.24,2.14,0]);
    b.quad('dark',[3.51,2.12,0],[4.11,1.92,s*1.275],[4.25,1.897,s*1.31],[3.75,2.04,0]);
    b.quad('dark',[-2,2.376,s*0.765],[-1.97,1.48,s*1.69],
      [-1.08,0.97,s*2.13],[-0.005,1.47,s*1.498]);
    b.quad('dark',[-2,2.376,s*0.765],[-0.005,1.47,s*1.498],
      [-0.49,2.12,s*0.716],[-1.33,2.32,s*0.945]);
  }
  // Keep the scanner in one draw: sort the shell's faces once from nose to
  // flukes, then move the draw range along the animal, no global clip planes.
  const whale=b.group(m), geo=whale.children[0].geometry;
  const inner=new Exhibit();
  skeleton(inner);
  const bones=inner.group(m,true);
  const pos=geo.attributes.position, idx=geo.index.array, faces=[];
  for (let i=0;i<idx.length;i+=3) {
    const a=idx[i],d=idx[i+1],e=idx[i+2];
    faces.push({ x:(pos.getX(a)+pos.getX(d)+pos.getX(e))/3, a,d,e });
  }
  faces.sort((a,b)=>a.x-b.x);
  geo.setIndex(faces.flatMap(f=>[f.a,f.d,f.e]));
  const light = new Exhibit();
  light.box('cyan',0,0.57,-1.89,0.053,4.89,0.09);
  light.box('cyan',0,0.57,0,0.053,0.031,3.8);
  const line=light.group(m);
  root.add(whale,bones,line);
  return f => {
    whale.visible=f>0;
    bones.visible=f<1;
    line.visible=f>0 && f<1;
    const x=line.position.x=f*9.6-4.8;
    let n=0;
    while (n<faces.length && faces[n].x<x) n++;
    geo.setDrawRange(0,n*3);
  };
}

export function orca(b,root,m) {
  b.box('navy',0,-0.26,-0.12,10.76,0.73,3.792);
  b.box('aqua',0,0.46,-0.12,10.82,0.11,3.86);
  b.box('ink',0,0.56,-0.12,10.59,0.025,3.81);
  b.box('peacock',0,-0.29,-2.95,13.43,6.17,0.21);
  for (let i=0; i<28; i++) {
    const x=-6.43+0.463*i, y=2.623+1.91*sin(1.23*i)+0.4*sin(5*i);
    const key=i%4 ? 'aqua' : 'sun';
    b.ball(key,x,y,-2.816,0.187,0.078,0.062,6);
    b.quad(key,[x-0.28,y-0.095,-2.82],[x-0.126,y,-2.82],[x-0.28,y+0.095,-2.82],[x-0.243,y,-2.82]);
  }
  for (const s of both) {
    const x=s*6.55;
    b.disc('aqua',x,1.64,-0.34,0.266,0.266,1.12,10);
    b.rod('iron',[x,0.64,1.64],[x,5.82,1.64],0.097);
    b.rod('pearl',[x,1.36,1.739],[x,4.74,1.739],0.018);
    b.rod('tin',[s*2,0.58,0],[s*2,spine(s*2),0],0.033);
    b.rod('tin',[s*2,spine(s*2),0],[s*2,5.71,0],0.012);
    for (const z of [-1.87,1.68]) for (let i=0;i<3;i++) {
      const x=s*(0.05+i*2.58);
      b.rod('tin',[x,0.53,z],[x,1.1,z],0.032);
      b.ball('gold',x,1.11,z,0.053);
      if (i===2) continue;
      for (const j of both)
        b.rod('red',[x+s*1.29,0.88,z],[x+s*(1+j)*1.29,1.08,z],0.023);
    }
  }
  for (let i=0; i<8; i++) {
    const x=-7+i*1.75, y=5.89+0.28*sin(i*1.55), h=5.89+0.28*sin((i+1)*1.55);
    b.quad('navy',[x,y,2.27],[x+1.75,h,2.27],[x+1.75,h,-3.18],[x,y,-3.18]);
    beam(b,'aqua',[x,y,2.28],[x+1.75,h,2.28],0.19,0.276);
    b.floor('pearl',x+0.6,0.28,0.38,2.78,5.54);
  }
  b.plate('orca',-0.12,5.07,-2.697,5.41,1.282);
  b.plate('scan',-2,0.822,1.916,2.82,0.675);
  const foot=b.pad(-2,4.25,'aqua'), reveal=skin(root,m);
  let prev=0, f=0, hold=-1;
  return (t,x,z) => {
    const down = foot(x,z);
    if (down) hold=t+2;
    const delta=Math.min(0.32,t-prev)/1.92;
    prev=t;
    f=Math.min(1,Math.max(0,f+(t<hold ? delta : -delta)));
    reveal(f);
    return f>0 && (!down || f<1);
  };
}
