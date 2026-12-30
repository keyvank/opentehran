import * as T from '../vendor/three.module.min.js';
import { Mould, tau, spline, round, print, bell } from './206-mould.js';
import { text, line } from './206-instruments.js';

// Independently drawn, bevelled casting of the pre-shield walking lion.
function emblem(b,m) {
  const lion=[
    [-7.8,14],[-4.4,16.3],[-.3,17.1],[3,16.6],[5.3,17.8],[5.5,15.2],
    [6.8,11.6],[6.4,8.5],[5,7],[6.4,2.4],[9.1,.1],[11.3,.7],[12.5,3.8],
    [12,8.8],[10.9,12.2],[11.3,15.7],[13.2,17.4],[15.4,16.6],[16.4,14.2],
    [15.3,10.5],[16,8.3],[13.4,10.2],[13.5,14.4],[12.6,15.3],[12,13.7],
    [13.8,8.5],[14.5,3.2],[13.3,-.4],[10.5,-1.7],[8.8,-1.4],[10.2,-4.8],
    [10,-8],[13.2,-10],[12.5,-13.7],[13.4,-17.8],[8.7,-17.1],[4.4,-17.4],
    [4.5,-15.8],[6.6,-14],[9.2,-14.5],[9.2,-12.5],[4.5,-10.9],[1,-7.7],
    [-2,-8.3],[-3.4,-12.4],[-7.4,-15.2],[-8.3,-17.8],[-14.3,-16.9],
    [-17.2,-15.4],[-15.6,-13],[-12.8,-12.8],[-11.8,-14],[-7.5,-10.4],
    [-6.6,-5.7],[-2.2,-2.5],[-3.4,.4],[-9.2,-.8],[-11.9,-4.2],[-15.7,-3.6],
    [-15.2,-1.4],[-13.6,-1.3],[-13.6,.5],[-10.8,2],[-5,3.3],[-9.9,6.6],
    [-13.6,6.4],[-16.4,8.9],[-16.3,10.8],[-12,10.5],[-10.7,9],[-9.1,9.3],
    [-2.4,5.3],[.3,8.5],[-3.3,7.7],[-5.7,8.3],[-5.4,9.8],[-2.2,10.5],
    [-1.6,12.3],[-4.7,11.7],[-6.3,10.9],[-8,12.3],
  ];
  const shape=new T.Shape(lion.map(p=>new T.Vector2(...p)));
  b.at(.45,-.58,0).put(m.dark,0x151517,new T.ExtrudeGeometry(shape,{
    depth:.48,bevelSegments:1,bevelThickness:.58,bevelSize:1}));
  const casting=new T.ExtrudeGeometry(shape,{
    depth:1.55,bevelSegments:3,bevelThickness:.58,bevelSize:.33});
  const {normal,position}=casting.attributes;
  const n=new T.Vector3();
  for(let i=0;i<normal.count;i++) {
    n.fromBufferAttribute(normal,i);
    if(n.z<.9) continue;
    n.x+=.014*position.getX(i);
    n.y+=.018*position.getY(i)+.09;
    n.normalize();
    normal.setXYZ(i,n.x,n.y,n.z);
  }
  b.put(m.chrome,0xeafdff,casting);
  b.face(m.abs,0x30292b,[[-4.5,14.65],[-1.3,15.3],[-2.3,13.7]],2.25);
  b.tube(m.chrome,0xffffff,[[4,15,2],[5.5,10,2.2],[2,5,2],[-.5,0,2.1]],.3);
}

function wheel(m) {
  const b=new Mould();
  const colour=0x353439;
  // The grip flares inward at the thumb stops. The joint on the inside
  // follows this varying radius instead of floating above the leather.
  function grip(a,p,offset=0) {
    const c=Math.cos(a),s=Math.sin(a);
    const thumb=bell((s-.39)*7)*Math.pow(c,4);
    const swell=bell((s-.18)*5)*Math.pow(c,4);
    const radial=171.5-2.7*thumb-3.8*swell + (15.1+3.1*thumb+3.2*swell+offset)*Math.cos(p);
    const z=(17.9+1.6*thumb+1.8*swell+offset)*Math.sin(p)-2.5*swell;
    return [radial*c,radial*s,z];
  }
  b.grid(m.grip,colour,24,144,(u,v)=>{
    const a=tau*v,p=tau*u;
    const shadow=.76+.21*Math.sin(p)+.1*Math.cos(p)-.28*bell((p-2.87)*11);
    return [...grip(a,p),shadow,u*1.35,v*13];
  },true);
  const thread=Array.from({length:120},(_,i)=>grip(tau*i/120,2.87,.05));
  b.tube(m.dark,0x211e21,thread,.54,true);
  for(let i=0;i<120;i++) {
    const a=tau*i/120;
    b.tube(m.abs,0x4d4644,[grip(a,2.85,.25),grip(a+.037,2.69,.13)],.33,false,3);
  }
  for(const a of [.54,Math.PI-.54,4.03,tau- .89]) {
    b.tube(m.dark,0x16161a,Array.from({length:24},(_,j)=>grip(a,j*tau/24)),.63,true);
  }
  // Compound spokes with a flared joint at the grip and a deep reveal
  // under the airbag. The lower spoke is longer, with a much narrower neck.
  for(const side of [-1,0,1]) {
    const rows=side?
      [[79,40,29,-17,.26],[101,37,29,-13,.48],[111,34,26,-11,.81],
       [123,30,22,-9,.95],[132,29,20,-7,1],[142,31,20,-6,1],[149,36,19,-6,.94],
       [154,46,16,-6,.82],[158,52,15,-5,.82],[165,57,12,-4,.71]]:
      [[-89,39,26,-19,.23],[-108,36,24,-13,.4],[-115,34,24,-10,.87],
       [-131,32,20,-8,1],[-142,33,19,-6,1],[-148,36,18,-5,.97],[-154,44,16,-4,.9],
       [-159,55,14,-3,.82],[-165,62,11,-2,.76]];
    b.grid(m.grip,0x39383b,24,rows.length-1,(u,v,i,j)=>{
      const [x,w,h,z,k]=rows[j];
      const a=u*tau;
      const r=w*Math.cos(a);
      const [px,py]=side?[side*(x-.003*r*r),r+13-3*v]:[r,x+.003*r*r];
      return [px,py,z+h*Math.sin(a),k*(.72+.28*Math.sin(a)),u*2,v];
    },true);
  }
  const bag=spline([[0,56],[47,51],[79,43],[98,38],[104,31],[109,2],[106,-23],
    [96,-27],[81,-34],[59,-52],[42,-75],[35,-95],[32,-106],[23,-109],
    [0,-110],[-23,-109],[-32,-106],[-35,-95],[-42,-75],[-59,-52],[-81,-34],
    [-96,-27],[-106,-23],[-109,2],[-104,31],[-98,38],[-79,43],[-47,51]],4);
  b.loft(m.dark,0x141216,bag,[[.83,.81,-66,.38],[.97,.97,-31,.49],
    [1.01,1.012,-7,.6],[1.018,1.01,8,.78],[.99,.99,12,1],[.965,.969,14,.32]]);
  const dome=(x,y,z,s)=>[x,y,z-.00097*x*x-.00104*y*y,
    s*(.97+.16*bell((y-39)/18)-.2*bell((y+54)/34)),x/82,y/82];
  b.loft(m.grip,0x3f3d41,bag,[[.998,.994,10,.18],[1,1,18,.4],[.995,.995,23,.81],
    [.98,.984,26.5,.97],[.94,.946,29,1],[.84,.85,30.5,1.02],[.7,.7,31.8,.99],
    [.53,.54,32.7,1],[.35,.35,33.2,.98],[.15,.15,33.5],[.001,.001,33.6]],dome);
  emblem(b.at(0,6,33.7),m);
  for(const side of [-1,1]) {
    const h=b.at(side*89,12,22,0,-side*.19);
    h.tube(m.dark,0x28272a,[[-5,1,0],[-2,1,0],[.5,2,0],[4,3,0],[4,-2,0],[0,-1,0],[-5,-1,0]],.6);
    h.tube(m.abs,0x666167,[[-5,-1.6,0],[0,-1.6,0],[4,-2.6,0]],.32);
  }
  const air=print(256,64,c=>{
    text(c,'AIRBAG',128,30,39,'#eeeeee',500,1.28);
  });
  const letters=new T.MeshStandardMaterial({map:air,vertexColors:true,transparent:true,depthWrite:false});
  b.at(0,-92,23,.21).face(letters,0x928e8d,round(46,11.5,1),0,46,11.5);
  return b.finish();
}

function legends() {
  return print(1024,176,(c,w,h)=>{
    const ink='#f1eddf';
    const bulb=(x,y,fog)=>{
      c.beginPath();c.ellipse(x,y,21,24,0,-Math.PI/2,Math.PI/2);
      c.closePath();c.lineWidth=4;c.strokeStyle=ink;c.stroke();
      for(let j=-1;j<2;j++)line(c,[[x-9,y+j*13],[x-33,y+j*13+6]],4,ink);
      if(fog)line(c,[[x-22,y-22],[x-16,y-7],[x-22,y+10],[x-16,y+25]],4,ink);
    };
    c.save();c.scale(1,.5);
    bulb(110,84,false);bulb(305,85,true);
    text(c,'0',205,117,43,ink);text(c,'0',395,117,43,ink);
    text(c,'◀   ▶',475,80,40,ink);
    c.restore(); c.save();c.translate(0,h/2);c.scale(1,.5);
    text(c,'2   1   I   0',182,86,48,ink);
    text(c,'PUSH',425,83,36,ink);
    line(c,[[293,60],[314,110],[355,110],[376,60],[332,51],[293,60]],5,ink);
    line(c,[[312,112],[345,69]],5,ink);
    c.restore();
  });
}

function column(b,m) {
  b.loft(m.dash,0x343338,round(165,112,38,7),[
    [1.23,1.13,-245,.23,-8],[1.16,1.02,-172,.42,-7],[1,1,-125,.66,-8],
    [.94,.99,-93,.83,-10],[.9,.95,-79,.68,-9],[.75,.91,-73,.64,-9],
    [.52,.62,-70,.43,-10],[.001,.001,-66,.12,-10],
  ]);
  b.disc(m.dark,0x27272c,0,-3,-29,51,60);
  const type=new T.MeshBasicMaterial({map:legends(),transparent:true,depthWrite:false,
    vertexColors:true,side:T.DoubleSide});
  for(const side of [-1,1]) {
    b.tube(m.abs,0x232327,[[54*side,0,-122],[97*side,9,-108],[142*side,18,-88],
      [193*side,28,-62]],12.7,false,16);
    const stalk=b.at(side*164,22,-77,-.03,-side*.4,.162*side);
    const p=(u,a,r)=>[side*u,r*Math.cos(a),r*Math.sin(a)];
    for(const [x0,x1,r] of [[-17,9,15.5],[11,35,16.2],[37,62,16.8],[64,78,16.6]]) {
      const rows=[[x0-.7,r-2,.35],[x0,r-.45,.85],[x0+1,r,1],[x1-1,r,1],
        [x1,r-.5,.82],[x1+.8,r-2,.37],[x1+1,.05,.13]];
      stalk.grid(m.abs,0x37363a,20,rows.length-1,(u,v,i,j)=>{
        const [x,d,k]=rows[j];return [...p(x,tau*u,d),k];
      },true);
    }
    stalk.ball(m.abs,0x464349,side*76,0,0,10,14.5,14.5);
    stalk.grid(type,0xffffff,8,1,(u,v)=>{
      const x=side<0?66-v*77:-11+77*v;
      return [...p(x,.45+u*1.82,16.97),1,v*.5,(side<0?1:.5)-u*.5];
    });
  }
  b.at(123,-43,-128,0,-.17,-.13).rect(m.abs,0x212124,0,0,0,98,36,25,11);
  b.rect(m.abs,0x46464b,165,-51,-120,12,26,10,4);
  for(let i=-1;i<=1;i++) b.rect(m.dark,0x151517,164,-51+i*6,-119,10,1,1,.4);
  // Barrel, key blade, split ring and two-button remote.
  const key=b.at(100,-53,-103,0,.81,.04);
  key.disc(m.abs,0x211f20,0,0,0,22,48);
  key.disc(m.chrome,0xb6aea7,0,0,3,15,6);
  key.disc(m.dark,0x111113,0,0,4,11,3);
  key.rect(m.chrome,0xbdb7a7,0,0,17,11,4,16,1);
  key.rect(m.abs,0x242328,0,-4,32,30,26,18,8);
  key.at(0,-25,26).put(m.chrome,0xab9f91,new T.TorusGeometry(13,1.45,6,24));
  const remote=b.at(123,-113,-76,.4,-.23,-.16);
  remote.rect(m.abs,0x232327,0,0,0,29,55,12,10);
  for (const j of [-1,1])remote.rect(m.abs,0x404044,0,j*9,2,20,15,4,6);
}

export function steering(root,b,m) {
  const y=-291,z=-455,pitch=-.342;
  column(b.at(0,y,z,pitch),m);
  const axle=new T.Group();
  axle.position.set(0,y,z);
  axle.rotation.x=pitch;
  const rim=wheel(m);
  axle.add(rim);root.add(axle);
  return steer=>{rim.rotation.z=-steer*14;};
}
