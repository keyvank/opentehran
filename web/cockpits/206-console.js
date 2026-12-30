import * as T from '../vendor/three.module.min.js';
import { Mould, tau, oval, round, spline, print, standard, clamp, bell } from './206-mould.js';
import { text, line } from './206-instruments.js';

const white=0xffffff, black=0x101014;

// The paired registers follow the rounded shoulders of the centre fascia.
// The side registers have the thumbwheel outboard and a squarer silhouette.
function register(b,m,side,outer) {
  const outline=outer?
    [[-44,10],[-42,30],[-31,39],[-8,40],[17,34],[37,18],[45,-4],[42,-25],
      [29,-35],[0,-38],[-31,-36],[-43,-27]]:
    [[-45,24],[-42,35],[-28,36],[2,31],[26,19],[43,-1],[49,-20],
      [45,-31],[32,-35],[-6,-35],[-39,-34],[-45,-25]];
  const dir=outer?-side:side;
  const path=spline(outline.map(([x,y])=>[x*dir,y]),4);
  b.face(m.ink,0x08070a,path,0);
  b.loft(m.abs,0x302f33,path,[[1.065,1.08,-1,.12],[1.055,1.066,5,.65],
    [1.029,1.033,7,1.12],[1,1,6.6,1],[.979,.972,5.6,.59],[.966,.951,.2,.17]]);
  // Clip each blade against its own swept outline.
  function ends(axis,t) {
    const hits=[];
    path.forEach((p,i)=>{
      const q=path[(i+1)%path.length];
      if((p[axis]>t)!==(q[axis]>t))hits.push(p[1-axis]+
        (q[1-axis]-p[1-axis])*(t-p[axis])/(q[axis]-p[axis]));
    });
    return [Math.min(...hits),Math.max(...hits)];
  }
  for(let i=0;i<6;i++) {
    const x=dir*(i*13-34),[a,d]=ends(0,x);
    b.solid(m.abs,0x252327,x,(a+d)/2,1.4,1.8,d-a,2.4);
    const y=25-i*10.35,[l,r]=ends(1,y),cx=(l+r)*.5;
    b.solid(m.dark,0x24242a,cx,y-.85,4,r-l,2.65,4.6);
    b.tube(m.abs,0x56565a,[[l,y+.3,6.3],[cx,y+.25,7.4],[r,y+.3,6.3]],1.37,false,7);
  }
  b.rect(m.dark,black,0,-5,9,23,9,3,3);
  b.rect(m.abs,0x4a494b,0,-4,12,19,6,5,2);
  for(let j=-1;j<2;j++) b.solid(m.abs,0x797877,0,-4+j*1.6,12.4,14,.63,.95);
}

function roller(b,m) {
  b.rect(m.dark,0x141318,0,0,2,10,42,3,5);
  b.ball(m.abs,0x4b4a4b,0,1.3,1.5,3.8,18,4);
  for(let j=-3;j<=3;j++) b.solid(m.abs,0x69696b,0,j*2.7+1,5.1,6.9,.85,1.1);
  b.tube(m.abs,0xcdc6be,[[-2,-25,0],[2,-25,0],[3,-27,0],[-3,-27,0]],.5,true);
}

export function outerRegister(b,m,side) {
  const loop=spline([[-61,21],[-51,43],[-15,47],[22,40],[43,22],[51,-8],[43,-35],
    [12,-44],[-39,-42],[-58,-30]].map(([x,y])=>[x*-side,y]),5);
  b.loft(m.dash,0x464549,loop,[[1.38,1.32,-75,.46],[1.25,1.28,-50,.85],
    [1.17,1.2,-28,.96],[1.12,1.15,-13],[1.09,1.1,-5,.87],
    [1.066,1.07,-2,.75],[1.032,1.04,-1,.25],[.97,.97,-3,.12]],
    (x,y,z,s,u,v)=>[x,y,z,s,u*4,v]);
  b.face(m.dark,black,loop,-1.2);
  b.at(0,0,1).pad(m.abs,0x49484d,loop,5,.039);
  register(b.at(-side*1,0,1.35),m,side,true);
  roller(b.at(side*53,-3,1.5),m);
}

function clock(b,m,display) {
  // Raised pod with an inset amber alphanumeric display and an integral
  // scooped tray for the split lock / hazard switch.
  const outline=spline([[0,37],[-41,33],[-70,23],[-87,1],[-95,-30],
    [-84,-45],[-48,-47],[0,-47],[48,-47],[84,-45],[95,-30],[87,1],[70,23],[41,33]],5);
  const pod=b.at(0,102,-74);
  function contour(x,y,z,s) {
    const k=clamp((20-y)/67);
    return [x,y,z+k*61,s,x/88,(y-.8*z)/88];
  }
  pod.loft(m.trim,0xbfbfc1,outline,[
    [1,.41,-117,.65,-34],[1.06,.83,-86,.97,-12],[1.08,1,-52,1],
    [1.1,1.146,-21,1],[1.1,1.17,0,1],[1.09,1.166,12,1],
    [1.07,1.13,18,1],[1.035,1.08,20,.96],[1,1,19,.78],[.976,.963,17,.4],
  ],contour);
  pod.loft(m.abs,0x39383f,outline,[[.976,.963,17,1],[.953,.931,10,.89],
    [.896,.852,1,.65],[.852,.77,-17,.3],[.788,.67,-44,.22]],contour);
  pod.at(0,-6,9).pad(m.dark,0x29272b,outline.map(([x,y])=>[x*.88,y*.76]),24);
  const recess=b.at(0,65,-36,-1.02);
  recess.at(0,0,2.3).pad(m.abs,0x39383c,oval(89,33,42),12,.11);
  pod.rect(m.dark,0x171518,0,0,10,112,33,5,2.5);
  display(pod,106,28,10.4);
  for(const s of [-1,1]) {
    pod.disc(m.dark,0x161519,s*67,-3,11,4.3,4);
    pod.disc(m.abs,0x414043,s*67,-3,15,2.9,5);
  }
  const button=b.at(0,64,-23,-.83);
  button.at(0,0,-1).pad(m.dark,black,oval(35,16),7);
  button.at(0,0,4).pad(m.lamp,0xb51b22,oval(32.4,13.4),7,.21);
  button.tube(m.dark,0x51161a,[[0,-12.7,3],[0,0,4.4],[0,12.7,3]],.49);
  button.tube(m.ink,0xffd9c0,[[9,-3,4.6],[14,5,4.6],[19,-3,4.6]],.74,true);
  button.rect(m.ink,0xf6d8cb,-13,-2,4.6,7,5,.7,1.2);
  button.tube(m.ink,0xf6d8cb,[[-15,0,4.6],[-15,4,4.6],[-11,4,4.6],[-11,0,4.6]],.61);
  button.disc(m.dark,0x551112,0,-7,4.8,2.2,1);
}

// Tiny backlit legends, separate from the raised controls.
function lettering(m,labels) {
  const map=print(1024,256,c=>{
    labels.forEach(([s,x,y])=>text(c,s,x,y,39,'#ffffff',600,.93));
  });
  m.labels=standard(.76,0,{map,transparent:true,depthWrite:false,emissive:0xff6d22,emissiveMap:map});
}

function radio(b,m) {
  const mask=round(207,77,6,5);
  b.loft(m.trim,0xbfbec0,mask,[[1.046,1.1,-2,.7],[1.026,1.07,1,1],
    [1.013,1.033,1.3,1],[1,1,.4,.86],[.91,.86,-4,.32]]);
  b.rect(m.dark,black,0,0,.7,204,74,7,5);
  b.rect(m.abs,0x454448,0,0,3,185,59,8,2);
  b.rect(m.dark,black,0,16,4,126,8,2,4);
  b.rect(m.abs,0x16161a,0,14,5,114,1.5,2,.7);
  b.solid(m.abs,0x6d6a6b,0,13,5.7,109,.42,.3);
  b.rect(m.dark,black,0,-17,4.5,56,15,2,1.7);
  b.rect(m.abs,0x211c1c,0,-17,5,52,11,1,1.5);
  for(const s of [-1,1]) {
    const x=s*72;
    b.rect(m.abs,0x242428,x,16,6.5,16,8,5,1.5);
    for (const y of [-20,21]) b.disc(m.dark,0x131216,s*87,y,3.7,1.8,2,12);
    b.disc(m.dark,black,x,-8,6,15,6);
    b.disc(m.chrome,0x9a9696,x,-8,7.5,13.6,4);
    b.disc(m.abs,0x242327,x,-8,11,11.8,6);
    b.disc(m.abs,0x353439,x,-8,11.6,8.7,2);
    for(const y of [-4,-16])b.rect(m.abs,0x2b2a2e,s*49,y,7,10,10,7,3);
    b.disc(m.dark,0x141216,s*36,-17,5,3,3,14);
  }
  const keys=[];
  for(let i=0;i<6;i++) {
    const x=(i-2.5)*13.2;
    b.rect(m.dark,black,x,0,4.3,13.5,12,3,1.5);
    b.rect(m.abs,0x323136,x,0,7,12.3,11,6,1.8);
    keys.push([String(i+1),(x/184+.5)*1024,127]);
  }
  lettering(m,[...keys,['IKCO',512,24],['SRC',111,61],['▲',913,61],['VOL',111,160],['▶',909,160]]);
  b.face(m.labels,white,round(184,57,1),12.1,184,57);
  const screen=print(256,64,c=>{
    c.fillStyle='#271111';c.fillRect(0,0,256,64);
    text(c,'FM  98.0',128,34,43,'#ff6926');
  });
  const lcd=new T.MeshBasicMaterial({map:screen,vertexColors:true});
  b.at(0,-17,5.3).face(lcd,white,round(49,10,1),0,49,10);
}

function hvacLabels(c) {
  c.setTransform(5,0,0,5,500,250);
  c.fillStyle='#211f20';c.fillRect(-100,-50,200,100);
  const ink='#f5ebe0';
  const arc=(x,y,r,a,d,color,width)=>{
    c.beginPath();c.arc(x,y,r,a,d);c.strokeStyle=color;c.lineWidth=width;c.stroke();
  };
  for(let i=0;i<4;i++) {
    arc(-61,0,23,1.5*Math.PI+i*1.1+.19,1.5*Math.PI+(i+1)*1.1-.2,ink,.96);
    arc(0,24,23,3.4+i*.65,3.72+i*.65,ink,1);
  }
  arc(61,0,24,-1.5,-.05,'#38b8d5',2.2);
  arc(61,0,24,.04,3,'#e62930',2.2);
  for(let j=-4;j<5;j++) {
    const a=j*.12;arc(61,0,24,a-.015,a+.015,'#242123',2.4);
  }
  for(let j=0;j<=4;j++) {
    const a=3.24+j*.65;
    text(c,j||'OFF',Math.cos(a)*(j===0?28:23),24+Math.sin(a)*23,4.7,ink,600,1.3);
  }
  for(const [x,y] of [[-60,-23],[-83,3],[41,0]]) {
    line(c,[[x-3,y-2],[x,y-3],[x+3,y-2],[x+1,y+2],[x-1,y+2],[x-3,y-2]],.49,ink);
    for(let i=-1;i<=1;i++)line(c,[[x+i,y+3],[x+i,y-1]],.46,ink);
  }
  for(const [x,y] of [[-37,-1],[-61,24],[-43,16]]) {
    line(c,[[x-2,y+2],[x-1,y],[x+1,y],[x+2,y-2]],.92,ink);arc(x+2,y-3.6,.55,0,tau,ink,.6);
  }
  for(const x of [-47,47]) line(c,[[x-6,-30],[x-6,-34],[x-2,-36],[x+4,-36],
    [x+6,-32],[x+6,-30],[x-6,-30]],.55,ink);
}

function hvac(b,m) {
  const shape=spline([[0,47],[-59,46],[-84,42],[-93,29],[-91,3],[-83,-20],[-70,-32],
    [-47,-36],[-25,-38],[-11,-45],[0,-47],[11,-45],[25,-38],[47,-36],[70,-32],
    [83,-20],[91,3],[93,29],[84,42],[59,46]],4);
  b.at(0,0,2).pad(m.dark,black,shape,7,.05);
  const map=print(1000,500,hvacLabels);
  m.hvac=standard(.67,.03,{map,emissiveMap:map,emissive:0xff6524});
  b.face(m.hvac,white,shape.map(([x,y])=>[x*.975,y*.96]),2.2,200,100);
  b.rect(m.dark,black,0,32,3,78,16,3,7);
  b.rect(m.abs,0x29282d,0,29,4,70,4,2,2);
  b.rect(m.abs,0x3f3d41,20,32,14,13,14,12,5);
  for(let s of [-1,1]) b.rect(m.abs,0x353336,s*13,10,8,24,13,6,5);
  const labels=print(256,64,c=>{
    text(c,'A/C',64,36,33,'#f8f2de',600,1.06);
    c.strokeStyle='#eee6dc';c.lineWidth=4;c.strokeRect(171,16,46,26);
    for(let j=0;j<3;j++) line(c,[[183+j*11,51],[183+j*11,23]],3,'#efe3d5');
  });
  b.at(0,10,8.2).face(new T.MeshBasicMaterial({map:labels,vertexColors:true,
    transparent:true,depthWrite:false}),white,round(51,13,4),0,51,13);
  b.disc(m.ink,0xd5a608,-31,10,3,1.5,1,12);
  for(const [x,y,a] of [[-61,0,2.25],[0,-24,-.63],[61,0,.18]]) {
    const k=b.at(x,y,0,0,0,a);
    k.disc(m.dark,0x100e10,0,0,4,17.4,4);
    k.disc(m.abs,0x28272a,0,0,10,15.8,9);
    k.rect(m.abs,0x222125,0,0,22,10,35,16,5);
    k.disc(m.ink,0xf3ebd9,0,11,22.3,1.5,1,12);
  }
}

export function stack(b,m,display) {
  // Centreline is 370 mm to the right of the steering column.
  const p=b.at(370,-309,-596,-.182);
  const perimeter=spline([[0,57],[-65,60],[-99,68],[-117,47],[-124,-11],[-123,-67],
    [-117,-116],[-108,-169],[-98,-200],[-77,-222],[-43,-234],[0,-239],
    [43,-234],[77,-222],[98,-200],[108,-169],[117,-116],[123,-67],
    [124,-11],[117,47],[99,68],[65,60]],4);
  const curve=(x,y,z,s)=>[x,y,z-.00045*x*x-.014*Math.max(0,y-33)**2,s,x/73,y/73];
  p.loft(m.dash,0x454447,perimeter,[[1.29,1.16,-256,.39],[1.23,1.15,-158,.64],
    [1.19,1.13,-80,.88],[1.158,1.103,-40,.97],[1.118,1.08,-23,.91],
    [1.066,1.046,-14,.63],[1.03,1.023,-11,.38],[.987,.997,-11,.15]],curve);
  p.loft(m.dark,black,perimeter,[[1.043,1.038,-13],[1.026,1.023,-8],[.9,.94,-7]],curve);
  p.loft(m.trim,0xc0bfc1,perimeter,[[1.012,1.007,-12,.34],[1.013,1.009,-7,.69],
    [1.009,1.007,-4,.98],[1,1,-2,1.02],[.984,.99,-.8,1.1],[.96,.97,0,1.04],
    [.93,.94,.13,1],[.87,.88,.25],[.8,.8,.33],[.7,.7,.42],[.6,.6,.54],[.45,.45,.69],
    [.3,.3,.76],[.15,.15,.82],[.001,.001,.89]],curve);
  for(const side of [-1,1]) register(p.at(side*56,0,1.4,0,side*.046),m,side,false);
  roller(p.at(0,0,1.7),m);
  clock(p,m,display);
  radio(p.at(0,-82,1),m);
  hvac(p.at(0,-178,0),m);
}

export function tunnel(root,b,m) {
  const t=b.at(370,-759,-310,-Math.PI/2);
  const perimeter=round(188,930,39,7);
  t.loft(m.dash,0x313034,perimeter,[[1.56,1.08,-262,.19],[1.33,1.06,-88,.7],
    [1.19,1.05,-24,.9],[1.11,1.03,-9],[1,1,0],[.9,.975,2,.85],[.001,.001,4,.72]]);
  const ramp=b.at(370,-663,-565,-.53);
  ramp.loft(m.dash,0x39383b,round(227,316,49,6),[
    [1.18,1.13,-245,.12],[1.087,1.05,-135,.25],[1.04,1.03,-40,.5],
    [1,1,-5,.78],[.97,1,7,.9],[.925,.995,13,.87],[.81,.98,15,.88],
    [.735,.96,15,.8],[.691,.93,6,.45],[.67,.9,-24,.24]]);
  ramp.rect(m.dark,0x151519,0,-6,-17,170,286,90,25);
  const ash=ramp.at(0,43,0);
  ash.rect(m.abs,0x28272b,0,0,4,162,94,42,16);
  ash.rect(m.dark,0x18161a,0,16,6.5,118,36,17,8);
  ash.rect(m.abs,0x424148,0,6,13,105,14,9,5);
  ramp.at(0,-74,1,-.38).rect(m.abs,0x252329,0,0,0,144,90,28,12);
  t.rect(m.dash,0x312f32,0,131,7,187,115,49,26);
  t.rect(m.abs,0x29292c,0,0,11,137,172,10,17);
  t.rect(m.dark,0x111014,0,0,14,121,159,9,14);
  const lever=new Mould();
  lever.grid(m.grip,0x39373b,48,13,(u,v)=>{
    const a=u*tau;
    const folds=1+Math.sin(v*Math.PI)*(.13*Math.sin(7*a-3*v)+.08*Math.sin(10*a+9*v));
    const radius=18+43*(1-v)**1.65;
    const r=radius*folds;
    return [r*Math.cos(a),v*117,r*Math.sin(a)*(1.26-.26*v),
      (.32+.53*bell((v-.43)/.48))*clamp(2*folds-1.11),u*2,v*1.5];
  },true);
  const knob=lever.at(0,136,0,-1.24);
  knob.loft(m.grip,0x343436,oval(30),[[.62,.62,-34,.36],[.54,.54,-19,.88],
    [.8,.85,-2,1],[1,1,18],[.98,.98,28],[.8,.8,34],[.001,.001,37]]);
  knob.disc(m.chrome,0xe7e1da,0,0,37.3,22.8,5);
  const map=print(256,256,c=>{
    const ink='#161418';
    const g=c.createLinearGradient(0,0,0,256);
    g.addColorStop(0,'#79818b');g.addColorStop(.63,'#ffffff');g.addColorStop(1,'#a4a2a3');
    c.fillStyle=g;c.fillRect(0,0,256,256);
    line(c,[[61,128],[195,128]],5,ink);
    for(let i=0;i<3;i++) {
      const x=61+i*67;
      line(c,[[x,88],[x,168]],5,ink);
      text(c,1+i*2,x,55,43,ink);text(c,i===2?'R':2+i*2,x,202,43,ink);
    }
  });
  knob.face(new T.MeshBasicMaterial({map,vertexColors:true}),white,oval(21),37.7,42,42);
  const stick=lever.finish();
  stick.position.set(370,-752,-310);root.add(stick);
  t.disc(m.abs,0x514b49,42,-124,13,22,11);
  t.disc(m.dark,black,42,-124,16,17,6);
  t.rect(m.abs,0x19191c,38,-225,19,61,95,16,14);
  for(const s of [-1,1]) t.rect(m.abs,0x434146,38+s*12,-233,28,21,33,14,6);
  t.at(-43,-232,43,-.2).rect(m.grip,0x302d30,0,0,0,46,235,47,19);
  return gear=>{
    stick.rotation.x=gear===0?0:gear>0&&gear%2?-.167:.173;
    stick.rotation.z=gear===1||gear===2?.153:gear===-1||gear===5?-.153:0;
  };
}
