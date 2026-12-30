// Crouse white-face cluster fitted to Iranian manual 206 hatches. The
// tachometer reads in thousands and the speed legends start at 10, not 0.
import * as T from '../vendor/three.module.min.js';
import { Mould, tau, spline, round, oval, print, clamp } from './206-mould.js';

const deg = Math.PI / 180;
const sweep = 137 * deg;
const white = 0xffffff;
const basic = map => new T.MeshBasicMaterial({map, vertexColors:true, side:T.DoubleSide});

export function text(c,s,x,y,size,color,weight=500,stretch=1) {
  c.save();
  c.translate(x,y);
  c.scale(stretch,1);
  c.textAlign='center'; c.textBaseline='middle';
  c.font=`${weight} ${size}px Arial, sans-serif`;
  c.fillStyle=color;
  c.fillText(s,0,0);
  c.restore();
}

export function line(c,points,width,color) {
  c.beginPath();
  points.forEach(([x,y])=>c.lineTo(x,y));
  c.strokeStyle=color; c.lineWidth=width; c.stroke();
}

function dial(c,x,y,rev,ink,red,night) {
  c.save(); c.translate(x,y);
  const steps=rev ? 28 : 20;
  if(rev) {
    // Narrow hatched warning band followed by solid red sector at 6500.
    const fill=c.createLinearGradient(0,0,32,14);
    fill.addColorStop(0,night?'#510d0700':'#b4122545');
    fill.addColorStop(1,night?'#ff2616':'#bb0e22');
    c.beginPath();
    c.arc(0,0,44,21*deg,47*deg);
    c.lineTo(0,0);
    c.fillStyle=fill; c.fill();
    for(let i=0;i<4;i++) {
      c.beginPath(); c.arc(0,0,46,(17+i*3)*deg,(18.5+i*3)*deg);
      c.strokeStyle=red;c.lineWidth=5;c.stroke();
    }
    c.beginPath(); c.arc(0,0,45,29*deg,47*deg);
    c.lineWidth=7;c.stroke();
  }
  for(let i=0;i<=steps;i++) {
    const a=sweep*(2*i/steps-1), dx=Math.sin(a),dy=-Math.cos(a);
    const major=i%(rev?4:2)===0;
    const alert=!rev&&(i===4||i===8||i===12);
    const inner=major?42:44.4;
    line(c,[[dx*inner,dy*inner],[dx*48.5,dy*48.5]],major?1.12:.72,alert?red:ink);
    if(major) {
      const big=rev||i%4===0;
      const v=rev?i/4:10+10*i;
      if(rev&&i===steps) {
        c.strokeStyle=night?'#2a0a07':'#f8efdd'; c.lineWidth=.85;
        c.font='11px Arial'; c.textAlign='center'; c.textBaseline='middle';
        c.strokeText('7',35.9*dx,35.9*dy);
      }
      text(c,v,dx*35.9,dy*35.9,big?11.8:8.7,ink,500,rev?.91:.84);
    }
  }
  text(c,rev?'x 1000':'km/h',0,-17.5,rev?5:6,ink,500,.94);
  if(!rev) {
    text(c,'CROUSE',0,15,3.8,ink,'italic 700',.84);
    text(c,'STOP',0,33,5.6,night?'#431e16':'#b0a9a0',700,1.25);
    text(c,'T/206-K',0,44,2.4,night?'#613d28':'#aaa39b');
  }
  c.restore();
}

function smallDials(c,ink,red) {
  // Both satellite pointers are offset towards the right side of the scale.
  for (const [x,fuel] of [[-106,true],[140,false]]) {
    const y=25;
    for (let j=-2;j<=2;j++) {
      const a=j*deg*19;
      const dx=-Math.cos(a),dy=Math.sin(a);
      const major=j%2===0;
      const r=fuel?36:37.5;
      line(c,[[x+r*dx,y+r*dy],[x+(r-(major?5:3))*dx,y+(r-(major?5:3))*dy]],
        major?1.3:.85,fuel?j===2?red:ink:j===-2?red:ink);
    }
    if(fuel) {
      for (const [n,dx,dy] of [['1',-21,-18],['½',-26,0],['0',-21,18]])
        text(c,n,x+dx,y+dy,n==='½'?7:4.7,ink);
      c.fillStyle=ink;c.fillRect(x-13,y-21,3.8,6.6);
      c.fillStyle='#ded9d1';c.fillRect(x-12.5,y-20.5,2.8,2.2);
      line(c,[[x-9.5,y-18],[x-8.3,y-18],[x-8,y-15.5],[x-6.9,y-15.5],[x-7,y-19],[x-8.6,y-21]],.65,ink);
    } else {
      c.beginPath();c.arc(x,y,34.8,211*deg,220*deg);c.strokeStyle=red;c.lineWidth=5;c.stroke();
      line(c,[[x-20,y-23],[x-20,y-18]],1.3,ink);
      for(let j=0;j<3;j++) line(c,[[x-20,y-23+j],[x-18,y-23+j]],.4,ink);
      for(let k=0;k<2;k++) line(c,Array.from({length:7},(_,i)=>
        [x-23+i,y-18+k*1.3+(i%2)*.55]),.55,ink);
    }
  }
}

function printScales(c,sky) {
  c.save();
  c.setTransform(4,0,0,4,640,280);
  const night=sky==='night',dusk=sky==='sunset';
  const ink=night?'#ffa452':'#111017',red=night?'#ff4126':'#ba0a22';
  const face=c.createLinearGradient(0,-50,0,46);
  face.addColorStop(0,night?'#28130e':dusk?'#89573f':'#9e9487');
  face.addColorStop(.43,night?'#211111':dusk?'#edac73':'#d9d4cd');
  face.addColorStop(1,night?'#2a140e':dusk?'#efcf98':'#f7f5f0');
  c.fillStyle=face; c.fillRect(-160,-70,320,140);
  if(night) {c.shadowBlur=6;c.shadowColor='#ff5a14';}
  dial(c,-53,0,true,ink,red,night);
  dial(c,53,0,false,ink,red,night);
  smallDials(c,ink,red);
  c.shadowBlur=0;
  for (const [x,y] of [[-53,0],[53,0],[-106,25],[140,25]]) {
    const shade=c.createRadialGradient(x+1.3,y+1.4,3,x+1.3,y+1.4,13);
    shade.addColorStop(0,'#1b0805ad');shade.addColorStop(1,'#13090000');
    c.fillStyle=shade;c.fillRect(x-13,y-13,28,28);
  }
  for(const s of [-1,1]) {
    c.beginPath();
    for (const [x,y] of opening(s)) c.lineTo(x,-y);
    c.closePath();
    c.shadowColor='#080509bd';c.shadowBlur=15;
    c.strokeStyle='#140c089c';c.lineWidth=1.4;c.stroke();
  }
  c.restore();
}

// Seven-segment VFDs share a small atlas; no canvas uploads at frame rate.
function digits(c,value,x,y,h) {
  const w=h*.57;
  const masks=[0x3f,0x06,0x5b,0x4f,0x66,0x6d,0x7d,0x07,0x7f,0x6f];
  for(const s of value) {
    if (s===':') {
      c.fillStyle='#ff752a';
      for(const i of [.28,.71]) c.fillRect(x,y+i*h,h*.115,h*.115);
      x+=h*.28;
      continue;
    }
    const bars=[[[.11,0],[.89,0]],[[1,.07],[1,.43]],[[1,.57],[1,.93]],
      [[.11,1],[.89,1]],[[0,.57],[0,.93]],[[0,.07],[0,.43]],[[.11,.5],[.89,.5]]];
    bars.forEach((bar,i)=>{
      const lit=masks[Number(s)] & (1<<i);
      if(!lit) return;
      line(c,bar.map(([a,b])=>[x+a*w,y+b*h]),h*.099,'#ff7229');
    });
    x+=h*.76;
  }
}

export function lcd() {
  const map=print(512,256,()=>{});
  const material=basic(map), c=map.image.getContext('2d');
  // Top half for large MFD, bottom half for odometer.
  const display=(b,w,h,z,odo=false)=>{
    b.face(material,white,round(w,h,h*.09),z,w,h,[0,odo?0:.5,1,.5]);
  };
  let t0=0, distance=62322, prev='';
  function update(sky,time,speed) {
    distance+=Math.min(.2,Math.max(0,time-t0))*speed/3600;
    t0=time;
    const min=(sky==='day'?632:sky==='night'?1304:1091)+Math.floor(time/60);
    const odometer=String(Math.floor(distance)).padStart(6,'0').slice(-6);
    const key=`${sky} ${min} ${odometer}`;
    if(key===prev) return;
    prev=key;
    const clock=`${String(Math.floor(min/60)%24).padStart(2,'0')}:${String(min%60).padStart(2,'0')}`;
    c.save();
    c.fillStyle='#200d0c'; c.fillRect(0,0,512,256);
    const g=c.createLinearGradient(0,0,0,128);
    g.addColorStop(0,'#260f0a');g.addColorStop(.8,'#5b1a09');g.addColorStop(1,'#340b04');
    c.fillStyle=g;c.fillRect(0,0,512,128);
    c.shadowBlur=6; c.shadowColor='#ff3e10';
    digits(c,clock,24,28,68);
    text(c,sky==='day'?'26°C':sky==='sunset'?'22°C':'18°C',390,66,61,'#ff833b',500,1.09);
    c.fillStyle='#b14727'; c.fillRect(277,27,2,70);
    digits(c,odometer,65,151,87);
    c.restore(); map.needsUpdate=true;
  }
  return {display,update};
}

// Intersect a 49 mm dial with a 32 mm outboard gauge. Build a single
// scalloped well for each pair, rather than four overlapping bezels.
function opening(side) {
  const d=Math.hypot(67,25),a=Math.atan2(-25,67);
  const b=Math.acos((49**2+d*d-32**2)/(98*d));
  const c=Math.acos((32**2+d*d-49**2)/(64*d));
  const path=[];
  for(let i=0;i<58;i++) {
    const t=a+b+(tau-2*b)*i/58;
    path.push([side*(53+49*Math.cos(t)),49*Math.sin(t)]);
  }
  for(let i=0;i<36;i++) {
    const t=a-Math.PI+c+(tau-2*c)*i/36;
    path.push([side*(120+32*Math.cos(t)),-25+32*Math.sin(t)]);
  }
  return path;
}

function pointer(m,x,y,size) {
  const b=new Mould();
  const blade=[[-1.42,-.8],[-1.04,size-2],[0,size],[1.04,size-2],[1.42,-.8],[0,-2.4]];
  b.at(.7,-.85,.3).face(m.dark,0x672c28,blade,0);
  b.at(0,0,3.5).pad(m.red,0xd01829,blade,2.5);
  b.tube(m.red,0xff6262,[[-.55,0,3.6],[-.42,size*.6,3.6],[-.2,size-3,3.6]],.21);
  const result=b.finish();
  result.position.set(x,y,0);
  return result;
}

export function instruments(root,b,m,display) {
  const pos=[0,-272,-674],pitch=-.286;
  const panel=b.at(...pos,pitch);
  const frame=new T.Group();
  frame.position.set(...pos);frame.rotation.x=pitch;root.add(frame);

  // Deep injection-moulded binnacle, with a projecting eyebrow, rolled
  // leading edge and finer seam where it seats against the main dashboard.
  const loop=spline([[0,83],[-66,77],[-124,58],[-156,29],[-166,-8],[-164,-44],
    [-148,-63],[-118,-67],[-46,-59],[0,-57],[46,-59],[118,-67],[148,-63],
    [164,-44],[166,-8],[156,29],[124,58],[66,77]],6);
  const shape=(x,y,z,s,u,v)=>[x,y,z+clamp((50-y)/117)*24,s,u*9,v*2];
  panel.loft(m.dash,0x47474a,loop,[
    [1.01,.57,-177,.48,-29],[1.065,.81,-146,.95,-10],[1.098,1,-97,1],
    [1.125,1.1,-40,1.08],[1.132,1.124,4,1.1],[1.124,1.129,38,1.05],
    [1.109,1.12,57,1.02],[1.088,1.108,70],[1.056,1.079,76,.94],
    [1.03,1.043,77,.86],[1.011,1.003,75,.65],[1,.981,71,.52],
    [.998,.971,65,.4],[1,.97,58,.38],
  ],shape);
  panel.loft(m.dark,0x27272c,loop,[
    [1,.97,58,.53],[1.002,.979,43,.35],[.999,.983,20,.48],[.996,.98,-7,.42],
    [.972,.941,-14,.25],[.92,.887,-20,.19],[.7,.73,-30,.17],
  ],shape);
  panel.face(m.dark,0x18181d,loop,-3);
  for(const side of [-1,1]) {
    const path=opening(side);
    const rings=[[1.048,1.105,0,.47],[1.038,1.088,2,.81],[1.02,1.054,3.6,1],
      [1.002,1.012,2.8,.72],[1,1,.1,.2]];
    panel.loft(m.abs,0x252326,path,rings,(x,y,z,s,u,v)=>[
      x-(rings[Math.round(v*4)][0]-1)*side*72,y,z,s,u,v]);
    panel.disc(m.dark,0x100f10,side*90,-51,9,4.1,10);
    panel.disc(m.abs,0x444147,side*90,-51,23,3.45,15);
    panel.tube(m.dark,0x555155,[[36,59],[40,59],[40,61],[45,58],[40,55],[40,57],[36,57],[36,59]]
      .map(([x,y])=>[side*x,y,.2]),.42);
  }
  const scale=print(1280,560,c=>printScales(c,'day'));
  const sheet=basic(scale);
  for(const side of [-1,1]) panel.face(sheet,white,opening(side),0,320,140);
  const dipped=new T.MeshBasicMaterial({vertexColors:true});
  const icon=panel.at(114,24,1);
  icon.tube(dipped,white,[[0,-2.8,0],[4,-2,0],[4,2,0],[0,2.8,0]],.5,true);
  for(let i=-1;i<=1;i++) icon.tube(dipped,white,[[-6,i*2-1.6,0],[-2,i*2,0]],.49);
  dipped.color.setHex(0x28272a);
  panel.rect(m.abs,0x464248,0,57,1,51,16,2,3);
  panel.rect(m.dark,0x151114,0,57,1.6,49.5,14.4,1,2.4);
  display(panel.at(0,57,0),46,12,1.85,true);
  const axes=[[-53,0,46],[53,0,46],[-106,-25,33],[140,-25,35]];
  const hands=axes.map(([x,y,r])=>{
    panel.disc(m.dark,0x17141b,x,y,1.1,r>40?8.7:7.3,2);
    panel.ball(m.abs,0x343338,x,y,1.35,r>40?8.4:7,r>40?8.4:7,1.75);
    const hand=pointer(m,x,y,r); frame.add(hand);
    return hand;
  });
  hands[2].rotation.z=1.38;
  hands[3].rotation.z=1.58;

  // Recessed, lightly smoked cover; let the environment affect only
  // a fraction of the printed contrast.
  const glass=new T.MeshStandardMaterial({transparent:true,opacity:.098,roughness:.2,
    metalness:.54,color:0x89a1b5,depthWrite:false,vertexColors:true,envMapIntensity:1.6});
  panel.face(glass,white,loop.map(([x,y])=>[x*.987,y*.96]),11);
  let prev='day';
  return (speed,rpm,sky)=>{
    hands[0].rotation.z=sweep*(1-2*clamp(rpm/7000));
    hands[1].rotation.z=sweep*(1-2*(clamp(speed/210)*210-10)/200);
    if(prev!==sky) {
      prev=sky;
      printScales(scale.image.getContext('2d'),sky);
      scale.needsUpdate=true;
      glass.opacity=sky==='night'?.05:.098;
      dipped.color.setHex(sky==='day'?0x28272a:0x45ee8b);
    }
  };
}
