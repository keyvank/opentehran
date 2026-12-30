import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { height, elevation } from '../terrain.js';
import { gable } from './tochal-works.js';

const sides = [-1,1];

function rack(b,x,z) {
  for (const s of sides) b.post('bark',x+s*1.58,z,b.y(x+s*1.58,z)+1.4,0.12);
  beam(b,'cedar',[x-1.6,b.y(x-1.6,z)+1.27,z],[x+1.6,b.y(x+1.6,z)+1.27,z],0.13);
  for (let i=-3;i<=3;i++) {
    const u = x+i*0.43, y = b.y(u,z);
    for (const s of sides) {
      const p = (t,w) => [u+s*0.072+w+i*t*0.019,y+t*1.89+0.12,z+0.31-t*0.28];
      b.quad(['marine','scarlet','amber','enamelBlue'][(i+3)%4],
        p(0,-0.052),p(0,0.052),p(1,0.057),p(1,-0.057));
      b.box('beam',u+s*0.072,y+0.96,z+0.23,0.115,0.24,0.113);
      b.quad('white',p(0.82,-0.056),p(0.82,0.056),p(0.9,0.056),p(0.9,-0.056));
    }
  }
}

function kiosks(b) {
  for (const [x,z,a,w,key] of [[642,-13264,0,10.6,'rental'],[669,-13228,-0.18,8.5,'tickets']]) {
    b.frame(x,z,a);
    b.pave('porcelain',0,4,w*2+2,8,0.112,2);
    b.post('cedar',0,0,4.7,w*2,4.5);
    b.box('marine',0,4.2,0.6,w*2+1,0.57,6.32);
    for (let i=-2;i<=2;i++) {
      const u = i*w*0.39, y = b.y(u,2.25);
      b.box('window',u,y+1.2,2.25,w*0.34,2,0.2);
      b.box('sand',u,y+1.06,2.41,w*0.36,0.17,0.56);
      b.box('glow',u,4.12,3,1.98,0.06,0.12);
    }
    b.sign(key,0,4.53,3.83,w*0.88);
    b.pave('lampPool',0,4.3,w*2,12,0.163);
    for (const s of sides) {
      if (key==='rental') rack(b,s*7.9,4);
      else b.pole(s*7,4.7);
    }
  }
}

function refuge(b,x,z,a,w,d,hotel) {
  b.frame(x,z,a);
  const top = hotel ? 12.35 : 9.84, rise = hotel ? 5.7 : 4.7;
  b.pave('pavers',0,d+3,2*w+2,8.4,0.103,4);
  b.post('granite',0,0,top,w*2,d*2);
  b.box('ivory',0,2,0,w*2+0.14,top-2,d*2+0.14);
  gable(b,w+1.53,d+1.82,top,rise,hotel ? 'snow':'scarlet');
  for (let i=0;i<3;i++) {
    const u = (i-1)*w*0.65;
    for (const s of sides) {
      b.post('timber',u+4.91*s,d,top,0.31,0.42);
      b.box('timber',w*s,top-0.65,0,0.49,0.68,d*2);
    }
  }
  for (const s of sides) {
    const v = s*(d+0.16);
    b.quad('timber',[-w,top-0.4,v],[w,top-0.4,v],[0,top+rise,v],[0,top+rise,v]);
    for (const t of sides) {
      beam(b,'sand',[t*w,top,v+0.1*s],[0,top+rise,v+0.1*s],0.27,0.32);
      beam(b,'cedar',[0,top,v+0.1*s],[t*w*0.57,top+rise*0.37,v+0.1*s],0.26);
    }
    for (let k=-4;k<=4;k++) {
      const u = k*(2*w-3.63)/8;
      if (s===1 && Math.abs(k)>1 || s===-1) {
        const y = b.y(u,v);
        b.box('window',u,y+0.85,v,2.56,Math.max(1.7,top-7.5-y),0.17);
        b.box('cedar',u,y+0.78,v,2.86,0.09,0.35);
      }
      for (let j=0;j<(hotel ? 2:1);j++) {
        const y = top-3.42-j*3.47;
        b.box('bark',u,y,v,2.1,2.52,0.21);
        for (const t of sides) b.box('window',u+t*0.48,y+0.2,v+0.09*s,0.86,2.12,0.18);
        b.box('cedar',u,y+2.5,v,2.32,0.18,0.43);
      }
    }
    for (const y of hotel ? [5.26,8.73]:[6.28]) {
      b.box('timber',0,y,v+s*0.47,2*w+0.6,0.29,1.47);
      b.box('sand',0,y+1.14,v+s*1.02,2*w+0.6,0.12,0.14);
      for (let u=-w;u<=w;u+=0.49)
        b.box('timber',u,y+0.18,v+1.02*s,0.137,0.99,0.15);
    }
    for (let i=-3;i<=3;i++) {
      const v = i*(d-1.86)/3;
      b.box('timber',w*s,3.7,v,0.26,top-3.98,3.18);
      for (let j=0;j<2;j++) b.box('window',(w+0.12)*s,4.04+j*3.14,v,0.21,2.1,2.62);
    }
    b.post('timber',s*4.44,d+4,4.83,0.34);
    b.pole(s*(w-1),d+5.1,4.45);
    b.box('window',1.22*s,-0.8,d+0.21,2.26,5.5,0.36);
    b.box('bronze',0.43*s,0.6,d+0.45,0.083,1.85,0.1);
    b.box('granite',s*7,top-3,-3,1.47,rise+2.82,1.5);
    b.box('beam',s*7,top+rise-0.27,-3,1.88,0.26,1.85);
  }
  b.box('bark',0,4.49,d+2.32,10.54,0.48,5.2);
  b.box(hotel ? 'snow':'scarlet',0,4.97,d+2.32,10.88,0.19,5.4);
  b.sign(hotel ? 'hotel':'klassno',0,5.53,d+5.04,9.85);
  b.box('glow',0,4.39,d+4.48,9,0.12,0.12);
  b.pave('lampPool',0,d+4,17,17,0.154);
  rack(b,-8.6,d+2.9);
  if (hotel) {
    for (let i=-16;i<=16;i++) {
      const h = top+rise*(1-Math.abs(i)/(w+1.53));
      b.rod('glacier',[i,h-0.22,d+1.82],[i,h-0.74-0.31*Math.sin(i*28),d+1.82],0.086,0,5);
    }
  } else {
    for (const x of [6.8,11.3]) {
      const z = d+4.15, y = b.y(x,z);
      b.post('timber',x,z,y+3.1,0.093);
      b.disc('cedar',x,z,y+0.86,0.79,0.79,0.11,9);
      b.lathe('scarlet',x,z,y+2.62,[[1.83,-0.21],[1.83,0],[0,0.54]],10);
      for (const s of sides) b.box('timber',x,b.y(x,z+s)+0.13,z+s,1.8,0.51,0.37);
    }
  }
}

function rescue(b) {
  b.frame(-28,-17582,-0.7);
  b.post('ivory',0,0,5.12,10,30);
  gable(b,5.6,15.46,5.14,2.78,'scarlet');
  for (const s of sides) {
    b.box('scarlet',0.43*s,5.4,15.24,0.91,1.79,0.1);
    b.box('ivory',0.43*s,5.54,15.33,0.66,1.49,0.11);
    b.box('window',3*s,1.08,15,2.25,2.36,0.22);
    for (let i=-3;i<=3;i++) b.box('window',5*s,1.42,i*4.21,0.24,2.13,3.1);
  }
  b.box('scarlet',0,0.2,15,2.5,3.77,0.2);
  b.sign('rescue',0,4.3,15.41,6.31);
  b.post('steel',-5.8,9,12.5,0.12);
  b.rod('orange',[-5.8,12.4,9],[-8.75,11.96,9.2],0.42,0.19,9);
  b.rod('white',[-6.84,12.25,9.07],[-7.61,12.14,9.12],0.35,0.295,9);
  b.pole(-5.3,16);
  b.pave('walk',0,17,11,5,0.11,3);
}

function ski(b) {
  // The gates descend NW towards the hotel. Keep a clear route between
  // each pair; no raised walk mesh or alternate player height is required.
  b.frame(506,-20482,-0.79);
  for (let j=0;j<15;j++) {
    const x = j ? 13*Math.sin(j*1.8):0, z = -j*24;
    for (const s of sides) {
      const u = x+s*(j ? 5.7:4.7), y = b.y(u,z);
      const key = j%2 ? 'trainBlue':'scarlet';
      b.post(key,u,z,y+(j ? 2.45:5),j ? 0.091:0.31);
      if (j) {
        b.post(key,u+1.24*s,z,y+2.45,0.069);
        b.box(key,u+0.62*s,y+1.21,z,1.24,0.78,0.063);
        b.box('snow',u+0.62*s,y+1.51,z,0.92,0.072,0.068);
      } else {
        b.post('amber',u,z,y+1.78,0.67);
        b.box('beam',0,4.66,0,10.28,0.45,0.51);
        b.sign('ski',0,4.98,0.34,9.21);
      }
    }
    if (j<=3) {
      const u = -21, v = z-24;
      const p = (t,h) => [u,b.y(u,t)+h,t];
      for (let k=0;k<6;k++) {
        const t = z-k*4;
        b.post('orange',u,t,b.y(u,t)+1.4,0.087);
        for (const h of [0.24,0.55,0.86,1.17])
          beam(b,'orange',p(t,h),p(t-4,h),0.033);
      }
      b.post('orange',u,v,b.y(u,v)+1.4,0.087);
    }
  }
  b.frame(511,-20491,-0.79);
  b.post('marine',0,0,3.64,5,6);
  b.box('window',0,1.25,0,5.21,1.64,6.15);
  b.box('snow',0,3.46,0,5.6,0.39,6.5);
  b.board('piste',3.72,2.7,3.12);
  rack(b,0,3.72);
}

function summit(b) {
  // The square Karegar shelter and round, segmented Ardalan bivouac.
  b.frame(1796,-20446.5);
  b.post('granite',0,0,0.77,4.27,5);
  b.box('scarlet',0,0.65,0,4.2,2.05,5);
  b.box('beam',0,0,2.52,1.34,2.37,0.14);
  for (const s of sides) b.box('window',1.38*s,1.38,2.51,0.79,0.65,0.16);
  gable(b,2.34,2.72,2.7,0.7,'snow');
  b.frame(1805,-20451.5);
  b.disc('shale',0,0,-0.57,2.49,2.49,1.14,14);
  const profile = [[2.34,0.51],[2.25,1.94],[1.79,2.89],[1.1,3.45],[0.44,3.66],[0,3.72]];
  b.lathe('amber',0,0,0,profile,14);
  for (let i=0;i<14;i++) {
    const t = i*Math.PI/7;
    const p = ([r,y]) => [r*Math.sin(t),y,r*Math.cos(t)];
    for (let j=1;j<profile.length;j++) b.rod('scarlet',p(profile[j-1]),p(profile[j]),0.058,0.058,4);
  }
  b.box('scarlet',0,0.26,2.26,1.49,2,0.68);
  b.box('night',0,0.4,2.62,0.94,1.67,0.07);
  b.sign('hut',0,2.39,2.69,2.47);
  b.frame(1800,-20457);
  b.flagpole(0,0,8.6,3.36);
  b.board('peak',-2,0,4.87,1,2.75);
  b.frame(1793,-20457);
  for (let j=0;j<7;j++) {
    const r = 1.15-j*0.138;
    b.disc(j%2 ? 'shale':'granite',0.1*Math.sin(j),0,-0.44+j*0.32,r,r*0.87,0.45,6);
  }
}

// Aligned to the same 32 m cells and SW–NE triangles as terrainMesh. Fade
// the snow into exposed rock with a broken, elevation-based snowline.
function snow(root,pal,x,z) {
  const geo = new T.PlaneGeometry(256,256,8,8);
  geo.rotateX(-Math.PI/2);
  const {position,uv} = geo.attributes;
  for (let i=0;i<position.count;i++) {
    const a = position.getX(i)+x, v = position.getZ(i)+z;
    const r = elevation(a,v)-3430 + 26*Math.sin(a/39)*Math.cos(v/72);
    const edge = Math.min(a+384,1920-a,v+21248,-19200-v);
    const y = height(a,v) + Math.max(-1.85,Math.min(0.061,r/24,(edge-65)/18));
    position.setXYZ(i,a,y,v);
    uv.setXY(i,a/9,v/9);
  }
  geo.computeVertexNormals();
  const m = new T.Mesh(geo,pal.snowfield);
  m.receiveShadow = true;
  root.add(m);
}

export function highCountry(add) {
  add(657,-13252,225,kiosks);
  add(765,-14236,190,b => {
    b.frame(766,-14234,0.094);
    b.board('valley',-6,1,3.9);
    b.flagpole(-7.3,-4.8,6.8,2);
    b.pole(5,-5);
    b.rail(-9,-7,-9,4);
  });
  add(747,-14711,195,b => {
    b.frame(747,-14711,-0.12);
    b.board('s2',-6,19,4.35);
    b.pole(6,19);
    b.flagpole(-11,13,7.61,2.23);
  });
  add(34,-17506,275,b => refuge(b,34,-17506,-0.18,15.2,11.5,false));
  add(-28,-17582,226,rescue);
  add(753,-20176,190,b => {
    b.frame(753,-20176,0.28);
    b.board('ridge',9,-20,4.53);
    b.flagpole(-10,16,7.3,2.1);
    b.board('ski',-9,19,4.4);
    b.pole(-8,-17);
  });
  add(506,-20482,475,ski);
  add(106,-20802,330,b => refuge(b,106,-20802,0.48,16,15,true));
  add(1799,-20454,310,summit);
  for (let x=-256;x<1920;x+=256)
    for (let z=-21120;z<-19200;z+=256) add(x,z,546,(_,root,pal) => snow(root,pal,x,z));
  const crest = [[775,-20191],[843,-20194],[928,-20241],[1056,-20297],[1196,-20346],
    [1343,-20349],[1374,-20356],[1409,-20379],[1459,-20388],[1491,-20412],
    [1536,-20430],[1602,-20456],[1725,-20441],[1799,-20454]];
  for (let i=1;i<crest.length;i++) {
    const a = crest[i-1], c = crest[i];
    add(...a,301,b => {
      b.under.road(a,c,2,0.083,'walk');
      const dx = c[0]-a[0], dz = c[1]-a[1], n = Math.ceil(Math.hypot(dx,dz)/42);
      for (let j=0;j<n;j++) {
        const t = (j+0.5)/n;
        b.frame(a[0]+t*dx,a[1]+t*dz-1.78);
        b.post('iron',0,0,2.24,0.066);
        b.box('scarlet',0,1.55,0,0.092,0.71,0.092);
        b.quad('orange',[0,2.2,0],[0,1.86,0],[0.76,2,0.16],[0.76,2,0.16]);
      }
    });
  }
}
