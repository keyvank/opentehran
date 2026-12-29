import { height } from '../terrain.js';
import { tau } from '../plaza.js';
import { both, canopy, lamps, tones } from './eram-workshop.js';
import { arcade, kiosks, palace, picnic, westStalls } from './eram-plan.js';

const { cos,sin,PI } = Math;

export function path(b,line,width=5,material='path',y=0.1) {
  for (let i=1;i<line.length;i++) b.road(line[i-1],line[i],width,y,material);
}
export function lamp(b,x,z,h=4.25) {
  const y=height(x,z);
  b.lathe('teal',x,z,y,[[0.19,0],[0.155,0.44],[0.075,0.62],[0.057,h-0.39],[0.31,h-0.19]],6);
  b.lathe('!warm',x,z,y+h-0.22,[[0.24,0],[0.33,0.41],[0.16,0.67],[0,0.69]],6);
  b.lathe('navy',x,z,y+h+0.19,[[0.43,0],[0.093,0.32],[0,0.54]],6);
  b.floor('pool',x,z,12,12,0.185);
}
export function seat(b,x,z,a) {
  b.on(x,z,a,()=>{
    for (const s of both) {
      b.box('teal',s*0.91,0,0,0.085,0.58,0.36);
      b.box('teal',s*0.91,0.39,-0.23,0.085,0.78,0.08);
    }
    for (let i=0;i<3;i++) {
      b.box('oak',0,0.54,i*0.169-0.17,2.18,0.075,0.15);
      b.box('hickory',0,0.7+i*0.161,-0.276,2.18,0.139,0.065);
    }
  });
  b.floor('shadow',x,z,3.8,2,0.159);
}
export function flags(b,[x,z],[u,v],h=5.1) {
  const n=Math.ceil(Math.hypot(u-x,v-z)/1.07);
  const p=(j,d=0)=>{
    const f=j/n, a=x+(u-x)*f, c=z+(v-z)*f;
    return [a,h+height(a,c)-sin(f*PI)*0.82-d,c];
  };
  for (const [a,c] of [[x,z],[u,v]]) {
    b.box('teal',a,height(a,c),c,0.102,h+0.32,0.102);
    b.bulb('!warm',a,height(a,c)+h+0.34,c,0.245);
    b.floor('pool',a,c,9,9,0.174);
  }
  for (let j=0;j<n;j++) {
    b.pole('dark',p(j),p(j+1),0.025,0.025,3);
    b.bulb(lamps[j%4],...p(j,0.081),0.14);
    const tip=p(j+0.5,0.67);
    b.quad(tones[j%6],p(j+0.15),p(j+0.85),tip,tip);
  }
}
export function booths(b,list) {
  for (const [i,[x,z,a,key]] of list.entries()) {
    const tone=key==='ticket'?'ruby':tones[(i+2)%6];
    b.on(x,z,a,()=>{
      b.box('teal',0,-0.25,0,4.52,1.35,3.18);
      b.box('ivory',0,1.08,0.23,4.72,0.11,3.43);
      b.box('navy',0,1.17,-1.45,4.34,1.81,0.18);
      for (const s of both) {
        b.box(tone,s*2.15,1,-0.72,0.18,2,1.63);
        b.box('gold',s*2.14,1,1.44,0.124,2,0.13);
        b.box('!warm',s*2.2,1,1.52,0.056,1.68,0.039);
      }
      for (let j=-4;j<=4;j++) {
        const x=j*0.58, k=j%2?'ivory':tone;
        b.quad(k,[x-0.29,3.34,-1.85],[x+0.29,3.34,-1.85],[x+0.29,2.76,2.16],[x-0.29,2.76,2.16]);
        b.box(k,x,2.46,2.13,0.58,0.31,0.095);
        b.bulb('!warm',x,2.49,2.21,0.074);
      }
      b.box(tone,0,3,-0.08,4.62,0.22,3.33);
      b.box('gold',0,2.91,1.78,3.86,1.01,0.144);
      b.sign(key,0,3.41,1.86,3.73,0.91);
      b.box('!white',0,2.63,1.08,3.96,0.087,0.17);
      // Ticket hatches, bottled juice and little displays of sweets.
      if (['ticket','boats','fish'].includes(key)) {
        for (const s of both) {
          b.box('steel',s*1.03,1.17,1.41,0.07,1.62,0.084);
          b.box('sky',s*1.32,1.23,1.393,0.47,1.41,0.051);
          b.box('dark',s*0.48,1.19,1.18,0.57,0.4,0.19);
          b.box('!mint',s*0.48,1.39,1.29,0.32,0.087,0.046);
        }
      } else {
        for (const j of [-1,0,1]) {
          b.box('ochre',0,1.32+j*0.37+0.51,-0.99,4,0.063,0.53);
          for (let k=0;k<8;k++) b.box(tones[(k+6+j+i)%6],(k-3.5)*0.422,1.87+j*0.37,-0.94,0.22,0.28,0.22);
        }
        for (let j=-3;j<=3;j++) {
          const x=j*0.42;
          if (key==='ice' || key==='candy') {
            b.pole('sand',[x,1.19,1.36],[x,1.54,1.36],0.045,0.123);
            b.lathe(j%2?'pink':'sun',x,1.36,1.48,[[0.12,0],[0.153,0.123],[0,0.33]],6);
          } else {
            b.box(j%2?'amber':'red',x,1.18,1.38,0.267,0.27,0.23);
            b.box('ivory',x,1.449,1.38,0.26,0.071,0.23);
          }
        }
      }
    });
    b.floor('shadow',x,z,8,7,0.16);
    b.floor('pool',x+2*sin(a),z+2*cos(a),8,8,0.179);
  }
}
export function tables(b,from,to) {
  for (const [x,z] of picnic.slice(from,to)) {
    b.on(x,z,0,()=>{
      b.box('ivory',0,0.12,0,0.102,2.83,0.108);
      b.disc('hickory',0,0,0.84,0.81,0.81,0.098,12);
      canopy(b,0,2.51,0,2,0.82,'ruby',12);
      for (const s of both) b.box('teal',s*1.16,0,0,0.39,0.58,1.34);
    });
    b.floor('shadow',x,z,6,6,0.159);
  }
}

function arch(b) {
  const x=-9613,z=-2380;
  b.on(x,z,0,()=>{
    for (const s of both) {
      b.box('blue',s*8,-0.45,0,1.36,7.8,1.42);
      for (let j=0;j<7;j++) {
        b.box(j%2?'teal':'aqua',s*8,j*0.92,0,1.4,0.85,1.48);
        b.bulb('!warm',s*8,j*0.92+0.52,0.79,0.183);
      }
      b.lathe('ruby',s*8,0,6.45,[[1.19,0],[0,3.18]],12);
      b.ball('!warm',s*8,9.78,0,0.273);
    }
    const p=(t,h,v)=>[t,5.75+h-0.028*t*t,v];
    for (let i=-8;i<8;i++) {
      for (const s of both) {
        const z=0.45*s;
        b.quad('ruby',p(i,0,z),p(i+1,0,z),p(i+1,1.04,z),p(i,1.04,z));
        for (const h of [0,1]) b.pole('!warm',p(i,h,z),p(i+1,h,z),0.075);
      }
      b.quad('gold',p(i,0,0.45),p(i+1,0,0.45),p(i+1,0,-0.45),p(i,0,-0.45));
      if (Math.abs(i+0.5)>4.8) b.bulb('!white',...p(i+0.5,0.52,0.54),0.18);
    }
    b.box('gold',0,4.74,0,9.48,2.6,1.16);
    for (const s of both) b.sign('eram',0,6.04,s*0.597,9.31,2.4,s<0);
  });
}

export function midway(b) {
  // The main footways follow the paths between the OSM traffic circles.
  path(b,[[-9790,-2496],[-9704,-2473],[-9624,-2431],[-9619,-2412],
    [-9552,-2401],[-9498,-2383],[-9433,-2416],[-9402,-2408]],12,'ochrePath');
  path(b,[[-9613,-2428],[-9613,-2355],[-9597,-2320],[-9564,-2296],[-9535,-2247]],8);
  path(b,[[-9801,-2376],[-9737,-2344],[-9687,-2398],[-9611,-2353],[-9551,-2352],[-9520,-2324]],7);
  path(b,[[-9741,-2341],[-9744,-2386],[-9713,-2391],[-9689,-2436],[-9666,-2452]],6);
  path(b,[[-9587,-2480],[-9579,-2453],[-9531,-2415],[-9518,-2394],[-9540,-2354]],6);
  path(b,[[-9472,-2312],[-9446,-2353],[-9450,-2404]],6);
  for (const [x,z,w,d] of [
    [-9610,-2399,64,100],[-9536,-2400,92,77],[-9486,-2350,66,92],
    [-9721,-2424,88,60],[-9658,-2392,44,55],[-9655,-2461,98,57],
    [-9594,-2331,36,37],[-9457,-2407,69,67],
  ]) b.floor('pavers',x,z,w,d,0.072,4);
  // Inlaid lane stripes and a sunburst in the entry court.
  for (const s of both) {
    const x=-9613+s*6;
    b.floor('trim',x,-2389,0.42,72,0.122,1.5);
    b.floor('ochrePath',x+s*0.41,-2389,0.22,72,0.126,1.5);
  }
  for (const r of [2.4,5.5]) b.ring('trim',-9613,-2368,0.141,r,r,0.31,32);
  for (let j=0;j<16;j++) {
    const p=(i,r)=>[-9613+r*cos(i*PI/8),0.148,-2368+r*sin(i*PI/8)];
    b.quad(j%2?'trim':'ochrePath',p(j,2.62),p(j+0.48,4.88),p(j+1,2.62),p(j+0.5,2.55));
  }
  arch(b);
  booths(b,kiosks);
  tables(b,0,2);
  for (const [x,z,u,v] of [
    [-9625,-2352,-9601,-2352], [-9620,-2382,-9606,-2382],
    [-9599,-2417,-9596,-2395], [-9568,-2415,-9571,-2395],
    [-9530,-2412,-9533,-2390], [-9694,-2416,-9675,-2431],
    [-9757,-2373,-9730,-2366], [-9475,-2377,-9453,-2382],
  ]) flags(b,[x,z],[u,v],5.9);
  for (const [x,z,a] of [
    [-9621,-2367,PI/2],[-9605,-2367,-PI/2],[-9622,-2396,PI/2],
    [-9541,-2358,0],[-9591,-2439,-PI/2],[-9493,-2419,0],
    [-9747,-2373,1.3],[-9652,-2361,PI],[-9706,-2410,PI],
  ]) {
    seat(b,x,z,a);
    lamp(b,x+2.25*cos(a),z-2.25*sin(a));
  }
  for (const [x,z] of [
    [-9632,-2373],[-9633,-2354],[-9656,-2353],[-9664,-2358],[-9697,-2364],
    [-9691,-2416],[-9698,-2442],[-9705,-2464],[-9754,-2416],[-9764,-2428],
    [-9770,-2460],[-9786,-2389],[-9769,-2397],[-9758,-2382],[-9710,-2368],
    [-9593,-2372],[-9570,-2351],[-9522,-2350],[-9550,-2321],[-9563,-2331],
    [-9529,-2437],[-9540,-2455],[-9511,-2435],[-9506,-2429],[-9495,-2431],
    [-9454,-2432],[-9426,-2404],[-9440,-2367],[-9430,-2382],[-9459,-2333],
  ]) {
    b.tree(x,z,6.4+2.1*sin(37*x),x%2?'plane':'cypress',0.15);
    for (const s of both) b.tree(x+s*2,z+0.22,1.9,'hedge',0.16);
  }
}

// Keep the gate and the central aisle open all the way through the arcade.
export function castle(b) {
  const [x,z,w,d]=palace;
  const base=height(x,z);
  b.floor('pavers',x,z+18,75,92,0.086,4);
  b.floor('trim',x,z,9,42,0.114,4);
  b.at(x,base,z,0,()=>{
    b.box('wine',0,-4,-d,2*w,14,0.51);
    b.box('navy',0,9.73,0,2*w,0.63,2*d);
    b.floor('violet',0,0,2*w,2*d,9.71);
    for (const s of both) {
      b.box('sand',s*w,-4,0,0.51,14,2*d);
      b.box('ivory',s*16.5,-4,d,23,14,0.88);
      b.box('gold',s*16.5,9.18,d,23,0.41,1.06);
      b.box('!warm',s*16.5,9.11,d+0.56,23,0.125,0.16);
      for (let j=0;j<7;j++) {
        const a=s*(8.1+2.84*j);
        b.box('ivory',a,9.94,d,1.23,1.16,0.91);
        b.box('wine',a,1.3,d+0.51,1.52,5.22,0.28);
        b.box('!sky',a,1.57,d+0.676,1.26,4.65,0.075);
        b.box('wine',a,1.58,d+0.74,0.083,4.63,0.086);
      }
      for (const [a,c,r,h] of [[27,21,3.9,14],[27,-21,3.9,14],[6.9,21,2.65,16.3]]) {
        const u=s*a;
        b.lathe('sand',u,c,0,[[r,-4],[r,h-1],[r+0.64,h-0.46],[r+0.64,h+0.5]],18);
        b.lathe('ruby',u,c,h+0.51,[[r+1,0],[r*0.8,1],[0.09,8.52]],18);
        for (let k=0;k<12;k++) {
          const t=k*PI/6;
          const p=(rr,y)=>[u+rr*cos(t),y,c+rr*sin(t)];
          b.pole('gold',p(r+0.68,h+0.58),p(0.1,h+9.04),0.07);
          b.pole('!warm',p(r+0.11,h-4.1),p(r+0.11,h-1.6),0.123);
          b.bulb('!white',...p(r+0.74,h),0.17);
        }
        b.pole('gold',[u,h+9,c],[u,h+11,c],0.064);
        b.quad('aqua',[u,h+11,c],[u+2.71,h+10.5,c],[u,h+9.91,c],[u,h+10.1,c]);
      }
    }
    b.box('violet',0,5.42,d,12.86,5,0.97);
    b.box('gold',0,5.94,d+1,11.38,3.24,0.34);
    b.sign('castle',0,7.55,d+1.18,11.04,2.97);
    b.sign('arcade',0,5.86,-d+0.27,13);
    for (let k=-9;k<=9;k++) b.bulb('!warm',k*0.55,9.41,d+1.1,0.14);
    for (let k=0;k<9;k++) {
      const a=k*6.28-25.12;
      b.box(lamps[k%4],a,9.48,0,0.28,0.29,41);
      b.floor(lamps[k%4],a,0,0.28,41,9.47);
    }
  });
  for (const u of arcade) for (const v of [-10,11]) {
    const a=x+u,c=z+v;
    for (let j=-2;j<=2;j++) {
      const colour=tones[(Math.abs(u+j))%6];
      b.on(a+j,c,v>0?PI:0,()=>{
        b.box(colour,0,-0.14,0,0.95,2.38,1.18);
        b.box('navy',0,0.12,0.61,0.81,2.05,0.08);
        b.box('!lilac',0,1.98,0.67,0.8,0.14,0.03);
        b.box('black',0,1.21,0.68,0.77,0.61,0.13);
        for (let i=0;i<5;i++) {
          const d=0.11+0.26*Math.abs(sin(i+j));
          b.box(lamps[i%4],(i-2)*0.119,1.32,0.75,0.08,d,0.019);
        }
        b.box(colour,0,1.05,0.74,0.93,0.14,0.31);
        b.bulb('!pink',-0.22,1.28,0.78,0.092);
      });
    }
    b.floor('pool',a,c,10,10,0.18);
  }
  path(b,[[-10271,-2924],[-10271,-2878],[-10351,-2875],[-10394,-2888]],11);
  path(b,[[-10349,-2875],[-10345,-2923],[-10338,-2991]],9);
  path(b,[[-10408,-2928],[-10344,-2931],[-10298,-2907]],8);
  path(b,[[-10271,-2878],[-10254,-2855],[-10236,-2845]],6);
  b.floor('pavers',-10367,-2930,71,122,0.077,4);
  booths(b,westStalls);
  tables(b,4,6);
  flags(b,[-10289,-2905],[-10251,-2905],4.3);
  flags(b,[-10338,-2912],[-10346,-2893]);
  for (let j=0;j<10;j++) {
    const x=-10404+15*j;
    if (j%2) lamp(b,x,-2866);
    else seat(b,x,-2866,PI);
    b.tree(x,-2859,7.2+j%3);
    b.tree(x,-3001,8,'cypress');
    b.tree(-10410,-2881-10*j,7);
  }
}
