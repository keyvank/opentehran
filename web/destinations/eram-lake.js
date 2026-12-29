import * as T from '../vendor/three.module.min.js';
import { height, drape } from '../terrain.js';
import { tau } from '../plaza.js';
import { bank, decks, island, pond, waterfront } from './eram-plan.js';
import { both, canopy, instances } from './eram-workshop.js';
import { booths, lamp, path, seat, tables } from './eram-grounds.js';

const { cos,sin,PI } = Math;

// Follow the local DEM rather than changing the city's global height grid.
// The normals are deliberately smooth across grid boundaries. A scrolling
// tile of small waves picks up the live sky without another scene render.
function surface(parent) {
  const p=[],uv=[],indices=[];
  for (const [outer,holes] of [[bank,[island]],[pond,[]]]) {
    const points=outer.concat(...holes), start=p.length/3;
    for (const [x,z] of points) {
      p.push(x,0.083,z);
      uv.push((x+9700)/13,(z+2300)/13);
    }
    const poly=ring=>ring.map(([x,z])=>new T.Vector2(x,z));
    for (const [i,j,k] of T.ShapeUtils.triangulateShape(poly(outer),holes.map(poly)))
      indices.push(start+i,start+k,start+j);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(indices);
  drape(g);
  const n=g.attributes.normal;
  for (let i=0;i<n.count;i++) n.setXYZ(i,0,1,0);
  const size=128, pixels=new Uint8Array(4*size*size);
  for (let i=0;i<size*size;i++) {
    const u=(i%size)*tau/size, v=Math.floor(i/size)*tau/size;
    const a=sin(21*v+3*u+2*sin(7*u+v)), c=sin(9*u-11*v+sin(19*u+7*v));
    pixels[4*i]=127+21*a+29*c;
    pixels[4*i+1]=127+39*a+21*c+25*sin(34*v-u+2*c);
    pixels[4*i+2]=245;
    pixels[4*i+3]=255;
  }
  const normalMap=new T.DataTexture(pixels,size,size);
  normalMap.wrapS=normalMap.wrapT=T.RepeatWrapping;
  normalMap.generateMipmaps=true;
  normalMap.minFilter=T.LinearMipmapLinearFilter;
  normalMap.magFilter=T.LinearFilter;
  normalMap.needsUpdate=true;
  const m=new T.MeshStandardMaterial({ color:0x238a94, metalness:0.31, roughness:0.235,
    normalMap, normalScale:new T.Vector2(0.22,0.23), side:T.DoubleSide, envMapIntensity:1.55 });
  parent.add(new T.Mesh(g,m));
  return t=>normalMap.offset.set(t*0.015,t*0.029);
}

function bridge(b,[[x,z],[a,c],r,cross],idx) {
  const len=Math.hypot(a-x,c-z), u=(a-x)/len,v=(c-z)/len;
  const p=(d,w,h,relative=false)=>{
    const X=x+d*u-v*w,Z=z+d*v+u*w;
    return [X,(relative?0:height(X,Z))+h,Z];
  };
  const n=Math.ceil(len/2.63), top=0.235;
  for (let i=0;i<n;i++) {
    const l=len*i/n, d=len*(i+1)/n;
    b.quad('boards',p(l,-r,top,true),p(d,-r,top,true),p(d,r,top,true),p(l,r,top,true),1.2,2);
    for (const s of both) {
      const f=r*s;
      b.quad('brown',p(l,f,0),p(d,f,0),p(d,f,top),p(l,f,top));
      if (!cross && (s===1 || idx===3)) continue;
      b.pole('teal',p(l,f,0),p(l,f,1.26),0.086);
      for (const h of [0.58,1.16]) b.pole('ochre',p(l,f,h),p(d,f,h),0.054);
      b.bulb('!warm',...p(l,f,1.32),0.143);
      if (!cross) continue;
      // Slender suspension arches above each handrail.
      const arch=t=>p(t,f,1.36+3.44*sin(PI*t/len));
      b.pole('teal',arch(l),arch(d),0.153);
      b.pole('gold',p(l,f,1.16),arch(l),0.042);
      b.bulb('!mint',...arch(l),0.2);
    }
  }
  for (const s of both) {
    const [x,y,z]=p(len-0.18,s*(r-0.12),0);
    b.box('ochre',x,y,z,0.21,0.92,0.21);
  }
  if (idx===0) {
    b.on(x,z,PI,()=>{
      for (const s of both) b.box('teal',2.45*s,0,0,0.139,4.76,0.16);
      b.box('gold',0,3.55,0,5.51,1.28,0.184);
      b.sign('island',0,4.19,0.101,5.3,1.2);
    });
  }
  if (idx===3) for (const s of both) {
    b.pole('dark',p(len-2,s*1.67,0.2),p(len+2.32,s*2.15,1.91),0.048,0.019);
    b.pole('silver',p(len+2.32,s*2.15,1.91),p(len+2.32,s*2.15,0.12),0.011);
    b.bulb('!red',...p(len+2.32,s*2.15,0.13),0.107);
  }
}

function quay(b) {
  const n=bank.length, dir=i=>{
    const [x,z]=bank[(i+n)%n], [a,c]=bank[(i+1)%n], len=Math.hypot(a-x,c-z);
    return [(a-x)/len,(c-z)/len];
  };
  const p=(i,w,h)=>{
    const [u,v]=dir(i-1),[a,c]=dir(i);
    const t=w/Math.max(0.71,1+a*u+c*v);
    return [bank[i%n][0]+t*(v+c),h,bank[i%n][1]-t*(a+u)];
  };
  const on=(i,w,h)=>{
    const [x,_,z]=p(i,w,h);
    return [x,height(x,z)+h,z];
  };
  for (let i=0;i<n;i++) {
    const [x,z]=bank[i], [u,v]=dir(i);
    const [a,c]=bank[(i+1)%n], len=Math.hypot(a-x,c-z);
    const width=i>=51 && i<=66 || i>=69 || i<3 ? 2.85 : 5.15;
    b.quad('ochrePath',p(i,0,0.117),p(i+1,0,0.117),p(i+1,width,0.117),p(i,width,0.117),len/4,1);
    b.quad('trim',p(i,0.1,0.134),p(i+1,0.1,0.134),p(i+1,0.49,0.134),p(i,0.49,0.134),len/4,0.25);
    b.quad('stone',on(i,0,-0.5),on(i+1,0,-0.5),on(i+1,0,0.15),on(i,0,0.15));
    const repeat=Math.ceil(len/24);
    for (let j=0;j<repeat;j++) {
      const point=(d,w)=>[x+d*u+w*v,z+d*v-w*u];
      const f=(j+0.5)*len/repeat;
      // Keep rail openings at all four deck mouths.
      if (decks.some(([p,q])=>[p,q].some(([m,h])=>Math.hypot(m-x-f*u,h-z-f*v)<11))) continue;
      if (len>15 && (i<50 || i>66)) {
        lamp(b,...point(f,width-0.55),3.7);
        if (width>4) {
          seat(b,...point(f-2,width-0.72),Math.atan2(-v,u));
          const [a,c]=point(f,width+2.7);
          if (a<-9840 || c<-2315 || (a>-9580 && c<-2110)) b.tree(a,c,6+2*sin(i*3),i%3?'plane':'cypress');
        }
      }
      for (let k=0;k<2;k++) {
        const [u,v]=point(f+(k-0.5)*len/(2*repeat),0.21), h=height(u,v);
        b.box('teal',u,h,v,0.19,0.54,0.19);
        b.box('!warm',u,h+0.54,v,0.2,0.118,0.2);
      }
    }
  }
  decks.forEach((d,i)=>bridge(b,d,i));
  const [x,z]=[-9749,-2277];
  b.disc('grass',-9745,-2280,0.12,20.44,20.76,0.036,28);
  b.ring('pavers',-9745,-2280,0.172,18.9,19.1,3.46,28);
  path(b,[[-9743,-2295],[-9744,-2285],[-9760,-2276]],4.8,'ochrePath',0.18);
  b.on(x,z,0,()=>{
    b.box('gold',0,0,0,0.29,5.37,0.29);
    canopy(b,0,3.72,0,5.8,2.38,'teal',16);
    b.pole('ivory',[0,5,0],[0,9,0],0.057);
    for (const [i,k] of ['red','white','leaf'].entries())
      b.wall(k,[0,0.03],[2.65,-0.2],7.66+i*0.41,0.41);
  });
  for (let i=0;i<10;i++) {
    const a=i*tau/10;
    if ([1,2,3,6,9].includes(i)) b.tree(-9745+12*cos(a),-2280+12*sin(a),6.59,'cypress',0.16);
    else lamp(b,-9745+15*cos(a),-2280+15*sin(a));
  }
  b.floor('pavers',-9847,-2483,24,28,0.081,4);
  b.floor('pavers',-10082,-2471,21,19,0.081,4);
  path(b,[[-9847,-2483],[-9828,-2480],[-9792,-2464]],5);
  path(b,[[-10075,-2470],[-10112,-2468],[-10147,-2453]],4.8);
  b.on(-9861,-2483,PI/2,()=>{
    for (const s of both) {
      b.box('teal',s*2.88,-0.25,0,0.21,4.5,0.23);
      b.bulb('!warm',s*2.88,4.4,0,0.24);
      for (let j=0;j<20;j++) {
        const p=t=>[s*2.88+0.46*cos(t*PI/10),1.35+0.46*sin(t*PI/10),0.19];
        b.pole(j%5<2?'white':'amber',p(j),p(j+1),0.086);
      }
    }
    b.box('gold',0,2.77,0,6.18,1.47,0.24);
    for (const s of both) b.sign('lake',0,3.51,s*0.127,5.94,1.32,s<0);
  });
  booths(b,waterfront);
  tables(b,2,4);
}

function swan(b,large) {
  if (large) {
    b.lathe('pink',0,0,-0.145,[[0.76,0],[1.08,0.38],[1.06,0.61],[0.68,0.64]],12,1.72);
    b.lathe('ruby',0,0,0.215,[[1.093,0],[1.09,0.105]],12,1.72);
    b.box('ruby',0,0.22,0.14,1.61,0.38,1.45);
    b.box('ivory',0,0.6,0.73,1.49,0.53,0.31);
  } else {
    b.ball('ivory',0,0.12,0,0.44,0.41,0.72,8);
  }
  const z=large?-1.38:-0.47;
  b.pole('ivory',[0,0.22,z],[0,1.2,z+0.1],0.273,0.121,8);
  b.pole('ivory',[0,1.17,z+0.1],[0,1.38,z-0.189],0.14,0.15,8);
  b.ball('ivory',0,1.38,z-0.206,0.23,0.24,0.28,8);
  b.pole('amber',[0,1.379,z-0.41],[0,1.265,z-0.78],0.118,0.051);
  for (const s of both) b.ball('black',s*0.207,1.43,z-0.26,0.048,0.057,0.055,5);
}

function fleet(b,parent) {
  const pedal=instances(b,parent,12,q=>swan(q,true));
  const birds=instances(b,parent,6,q=>swan(q,false));
  const ponds=[
    [-10011,-2555,54,24],[-9887,-2497,11,23],[-9924,-2528,13,16],
    [-9818,-2335,19,18],[-9693,-2266,20,19],[-9562,-2159,24,23],
  ];
  return t=>{
    pedal((m,i)=>{
      if (i<6) {
        const x=-9869-3.23*(i%3), z=-2483+(i<3?-4.47:4.47);
        m.position.set(x,height(x,z)+0.085,z);
        m.rotation.y=i<3?PI:0;
      } else {
        const [x,z,w,d]=ponds[i-6], u=t*0.065+i*1.527;
        const a=x+w*cos(u), c=z+d*sin(u);
        m.position.set(a,height(a,c)+0.092,c);
        m.rotation.y=Math.atan2(w*sin(u),-d*cos(u));
      }
      m.rotation.z=0.034*sin(t*1.51+i);
    });
    birds((m,i)=>{
      const a=i*2.4+t*0.19, x=-9636+5*cos(a)+i, z=-2097+3*sin(a)+i*2.6;
      m.position.set(x,height(x,z)+0.102,z);
      m.rotation.y=Math.atan2(5*sin(a),-3*cos(a));
      m.scale.setScalar(i%3?0.68:0.53);
    });
  };
}

function fountains(b,parent) {
  const jets=[[-9983,-2562],[-9969,-2557],[-9955,-2552],[-9675,-2251],[-9658,-2245]];
  const spray=instances(b,parent,jets.length,m=>{
    for (let k=0;k<10;k++) {
      const u=cos(tau*k/10),v=sin(tau*k/10);
      const p=f=>[u*(0.46+4.4*f),0.19+11*f*(1-f),v*(0.46+4.4*f)];
      for (let j=0;j<8;j++) m.pole(j<5?'sky':'!white',p(j/8),p((j+1)/8),0.064,0.038,4);
    }
    m.pole('!sky',[0,0,0],[0,5.87,0],0.212,0.067,7);
  });
  for (const [x,z] of jets) b.floor('pool',x,z,16,16,0.105);
  return t=>spray((g,i)=>{
    const [x,z]=jets[i];
    g.position.set(x,height(x,z)+0.11,z);
    g.scale.y=1.09+0.34*sin(t*1.32+i);
  });
}

export function lake(b,parent) {
  quay(b);
  const wave=surface(parent), boats=fleet(b,parent), spray=fountains(b,parent);
  return t=>{wave(t); boats(t); spray(t);};
}
