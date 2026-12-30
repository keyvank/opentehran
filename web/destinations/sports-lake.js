import { graphic, lambert, polygon } from '../scenery.js';
import { height } from '../terrain.js';
import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { Venue, flood } from './sports-kit.js';
import { bank, point, docks, rowing, frame, water } from './sports-plan.js';

const both=[-1,1];

export function lake(root,kit) {
  const ripple=graphic(512,512,c=>{
    c.fillStyle='#388ba2';
    c.fillRect(0,0,512,512);
    for(let i=0;i<1260;i++){
      const x=(i*187.81)%512,y=(i*395.23)%512;
      c.strokeStyle=['#a2efeb59','#05446d39','#0a648051','#8adbdf4f'][i%4];
      c.lineWidth=1.5+2.6*Math.sin(i*17)**2;
      c.beginPath(); c.moveTo(x,y);
      c.quadraticCurveTo(x+7,y-3,x+13+8*Math.cos(i),y+Math.sin(i*0.9)*4);
      c.stroke();
    }
  });
  kit.materials.lake=lambert(0xffffff,ripple,{emissive:0x042127});
  const f=frame(-11840,-3240,0),b=new Venue(kit);
  const pts=bank.map(([x,z])=>[x-f.x,z-f.z]);
  polygon(b,'$lake',pts,0.067,19);
  // Follow the mapped bends rather than putting the pavement on a chord
  // through the lake. Small gaps are intentional at the rowing launch.
  for(let i=0;i<pts.length;i++){
    const [x,z]=pts[i], [u,v]=pts[(i+1)%pts.length];
    const d=Math.hypot(u-x,v-z), c=(u-x)/d,s=(v-z)/d;
    if(i>60) continue;
    const at=(l,r)=>[x+l*c+r*s,z+l*s-r*c];
    b.road(at(0,1.96),at(d,1.96),3.7,0.084+(i%2)*0.004,'walk');
    beam(b,'bone',[x,0.144,z],[u,0.144,v],0.46,0.17);
    if (i===8||i===9||i===60) continue;
    for(let l=13;l<d;l+=21) {
      const [a,e]=at(l,3.54);
      const [j,k]=at(l,3.93);
      if(water(j+f.x,k+f.z)) continue;
      if ((i+Math.floor(l/21))%3===0) flood(b,a,e,4.4);
      else b.tree(j,k,6+Math.sin(l+i)*1.5,i%2?'plane':'cypress');
    }
  }
  b.finish(root,f);
  return t=>{
    ripple.offset.set((t*0.000007)%1,(t*0.000003)%1);
  };
}

// A two-person shell, modelled bow first along +Z. One shared pivot for
// the four sculls lets the blades catch and feather on each stroke.
function crew(root,kit,key) {
  const boat=new Venue(kit),oars=new Venue(kit);
  const hull=(a,s,r,y)=>[s*r*(1-0.978*a*a),y+0.078*(a*a),a*4.28];
  for(let j=0;j<12;j++) {
    const a=j/6-1,c=a+1/6;
    for(const s of both) {
      boat.quad(key,hull(a,s,0.12,-0.05),hull(c,s,0.12,-0.05),hull(c,s,0.42,0.22),hull(a,s,0.42,0.22));
      boat.quad('white',hull(a,s,0.42,0.22),hull(c,s,0.42,0.22),hull(c,s,0.32,0.25),hull(a,s,0.32,0.25));
    }
    boat.quad(Math.abs(j-5.5)<2?'ink':key,hull(a,-1,0.32,0.247),hull(c,-1,0.32,0.247),
      hull(c,1,0.32,0.247),hull(a,1,0.32,0.247));
  }
  for(const z of [-0.88,0.88]) {
    boat.rod(key,[0,0.35,z],[0,0.89,z-0.17],0.15,0.2,7);
    boat.ball('skin',0,1.05,z-0.18,0.118,0.152,0.129,7);
    boat.ball('white',0,1.14,z-0.19,0.14,0.09,0.15,7);
    for(const s of both) {
      boat.rod('ink',[s*0.1,0.38,z],[s*0.13,0.5,z-0.43],0.099,0.077,5);
      boat.rod('skin',[s*0.13,0.5,z-0.43],[s*0.13,0.24,z-0.72],0.072,0.051,5);
      boat.rod('skin',[s*0.17,0.8,z-0.13],[s*0.25,0.58,z-0.45],0.061,0.045,6);
      boat.rod('steel',[s*0.24,0.24,z],[s*0.74,0.38,z-0.43],0.034);
      oars.rod('ink',[s*0.12,0,z],[s*2.37,-0.43,z],0.043,0.033,5);
      oars.quad('white',[s*2.28,-0.41,z],[s*2.56,-0.46,z-0.13],
        [s*2.94,-0.49,z-0.13],[s*2.94,-0.5,z+0.12]);
    }
  }
  for(const s of both) for(let j=0;j<6;j++){
    const x=s*(0.39+j*0.19),z=-0.5-j*0.71;
    boat.quad('aqua',[x,0.06,z],[x+s*0.19,0.06,z-0.67],
      [x+s*0.22,0.06,z-0.61],[x+s*0.12,0.06,z]);
  }
  const shell=boat.finish(root), rig=oars.finish(shell);
  rig.position.set(0,0.55,-0.45);
  return { shell,rig };
}
function race(root,kit,club) {
  const f=club?rowing:docks[0][0];
  const boats=['vermilion','shell','blue','white'].map(key=>crew(root,kit,key));
  // Offset laps keep boats in sight of the spectator all the way round.
  return t=>{
    const a=t*(club?0.000146:0.000113);
    const rx=club?28:41,rz=club?12:14;
    for(const [i,{shell,rig}] of boats.entries()) {
      const u=a+i*tau/boats.length,c=Math.cos(u),s=Math.sin(u);
      const [x,z]=point(f,(club?21:4)+rx*c,(club?-56:-47)+rz*s);
      const yaw=f.angle+Math.atan2(-rx*s,rz*c);
      const phase=t*0.0046+i*1.72;
      shell.position.set(x,height(x,z)+0.085+0.022*Math.sin(phase),z);
      shell.rotation.y=yaw;
      rig.rotation.y=0.37*Math.cos(phase);
      rig.position.y=0.54+0.072*Math.sin(phase);
    }
  };
}

export function launch(root,kit,which) {
  const [f,x,w,end,start]=docks[which],b=new Venue(kit);
  const n=Math.ceil((start-end)/0.38);
  for(let i=0;i<n;i++) {
    const z=start-(start-end)*(i+0.5)/n;
    b.floor(i%4===0?'maple':'warm',x,z,w,0.384,0.195);
    b.line(x,z,w,0.019,0.206,'earth');
  }
  for(const s of both) {
    const u=x+s*w/2;
    b.box('bone',u,0.04,(start+end)/2,0.16,0.19,start-end);
    for(let i=0;i<5;i++){
      const v=end+0.38+i*(start-end-1)/4;
      b.box('ink',u,0.01,v,0.21,0.55,0.21);
      b.box('lamp',u,0.55,v,0.235,0.11,0.235);
    }
  }
  if(which) {
    b.box('bone',0,-0.2,0,17,5.98,16.8);
    b.box('deep',0,5.6,0,18,0.58,18.3);
    b.wall('glass',[-7.6,8.48],[7.6,8.48],0.32,3.5,2,1);
    b.sign(0,4.39,8.6,8.4,2.1,'فدراسیون قایقرانی','Rowing Club');
    b.sign(0,4.39,-8.6,8.4,2.1,'فدراسیون قایقرانی','Rowing Club',undefined,Math.PI);
    for (let i=0;i<3;i++) {
      b.box('slate',(i-1)*5.5,0,-8.45,4.9,3.2,0.12);
      for (let j=0;j<3;j++) b.ball(['red','lemon','white'][j],(i-1)*5.5,0.52+j*0.89,-8.65,2.37,0.2,0.44,12);
    }
    b.flagpole(7.7,8.2,10.4);
    flood(b,10,2,4.4);
    b.floor('paving',6,8.6,20,7.9,0.103,4);
  } else {
    b.board(-6.9,3.1,7.1,'دریاچه آزادی','Azadi Lake');
    b.flagpole(5,3.4,9.5,2.16);
    for (const s of both) {
      flood(b,s*13,3.8,4.7);
      b.bench(s*10.8,3.2,Math.PI);
    }
    b.floor('walk',0,4,9,6.6,0.099,3.3);
  }
  for(let j=0;j<3;j++) {
    for(let k=-13;k<=13;k++){
      const u=k*6.25, v=-75-j*10;
      if (water(...point(f,u,v))) b.ball(k%5?'shell':'vermilion',u,0.123,v,0.21,0.17,0.21,6);
    }
  }
  b.finish(root,f);
  return race(root,kit,!!which);
}
