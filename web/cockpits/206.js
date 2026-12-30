// Iran Khodro Peugeot 206 Type 2, five-door, LHD. All the hard points are
// relative to the driver's eye; the dashboard is a continuous swept section.
import * as T from '../vendor/three.module.min.js';
import { Mould, tau, oval, round, spline, finishes, standard, clamp, bell } from './206-mould.js';
import { instruments, lcd } from './206-instruments.js';
import { stack, outerRegister, tunnel } from './206-console.js';
import { steering } from './206-steering.js';

const black=0x141418, shell=0x444449, rubber=0x242428;
const transom=x=>-1069+.000239*(x-370)**2;

function dash(b,m) {
  // Profile: glass seal, top roll, shelf, knee pad, lower valance, firewall.
  const profile=spline([[-254,-1069],[-236,-1025],[-223,-946],[-214,-854],
    [-215,-785],[-224,-745],[-242,-714],[-254,-699],[-268,-686],
    [-274,-657],[-272,-627],[-267,-605],[-271,-589],[-295,-573],
    [-328,-571],[-363,-582],[-377,-598],[-383,-605],[-392,-604],
    [-448,-593],[-493,-602],[-539,-633],[-561,-699],[-587,-886],
    [-617,-968],[-944,-988]],3,false);
  b.grid(m.dash,shell,87,profile.length-1,(u,v,i,j)=>{
    const x=-372+u*1484,edge=(x-370)/742;
    let [y,z]=profile[j];
    z+=clamp((-z-749)/320)*(transom(x)+1069);
    y-=17*edge**2*bell((z+815)/202);
    const gauges=clamp((200-Math.abs(x))/43);
    const fascia=clamp((165-Math.abs(x-370))/55);
    const shelf=clamp((203-Math.abs(x-692))/60);
    const cowl=gauges*clamp((y+403)/61);
    z-=cowl*(106+clamp((y+348)/58)*99)*clamp((z+870)/242);
    z-=fascia*clamp((z+860)/255)*103;
    z-=shelf*bell((j-24)/4)*46;
    y+=shelf*(22*bell((j-21)/5)-15*bell((j-28)/4));
    const ao=(.85+.3*bell((j-9)/16)-.3*bell((j-1)/5)-.55*bell((j-73)/16)
      -.61*shelf*bell((j-26)/5)-.38*bell((j-52)/3))*
      (1-.64*cowl-.51*fascia)*(1-.46*edge**8)*
      (1-.71*bell((Math.abs(edge)-.86)/.13)*bell((j-41)/12));
    return [x,y,z,Math.max(.09,ao),x/92,(z-y*.77)/88];
  });
  // Central demister slit, black edge seal and rubber lip against the glass.
  b.tube(m.dark,black,Array.from({length:23},(_,j)=>{
    const x=-360+66*j;
    return [x,-249-17*((x-370)/742)**2,transom(x)+1];
  }),15);
  for(let j=0;j<7;j++) {
    const x=j*139-47;
    const slit=b.at(x,-219-10*((x-370)/742)**2,
      -936+(transom(x)+1069)*.58,-1.47,-(x-370)*.00031);
    slit.rect(m.dark,black,0,0,0,132,11,4,4);
    for(let i=0;i<11;i++) slit.solid(m.abs,0x353438,i*11-54,0,.4,1.3,9,1);
  }
  for(const side of [-1,1]) {
    const end=b.at(370+side*643,-317,-560,-.196,-side*.085);
    outerRegister(end,m,side);
    const slit=b.at(370+side*633,-234,-728,-1.035,-side*.125,.023*side);
    for(let i=-1;i<=1;i++) {
      slit.rect(m.abs,0x3c3a3f,i*16,0,0,12,37,4,5);
      slit.rect(m.dark,black,i*16,0,.5,8,31,2,4);
    }
  }
  // Passenger airbag, storage shelf and textile-faced glovebox door.
  const glove=b.at(774,-451,-580,-.033);
  const lid=spline([[-213,-54],[-210,12],[-188,51],[-145,66],[-64,69],[211,62],
    [267,46],[272,-15],[256,-51],[222,-62],[-140,-67]],5);
  glove.pad(m.dark,black,lid,27);
  glove.at(0,0,4).pad(m.cloth,0x625e61,lid.map(([x,y])=>[.989*x,.957*y]),13,.055);
  glove.at(0,12,5).pad(m.dark,black,oval(47,20),9);
  glove.ball(m.abs,0x323135,0,16,6,43,13,9);
  const badge=b.at(562,-321,-565,-.17);
  badge.rect(m.dark,0x28272c,0,0,0,58,18,8,7);
  badge.rect(m.dash,0x4e4b4d,0,0,2,55,16,4,6);
  for(let j=-1;j<2;j++) badge.rect(m.dark,black,-17,j*3.3,2.4,11,1.8,1,.7);
  const pad=b.at(-229,-430,-581,-.052);
  pad.rect(m.abs,0x353339,0,0,0,189,76,37,9);
  pad.rect(m.dark,black,-63,0,1,29,53,4,5);
  pad.rect(m.abs,0x3b3a3d,-63,-4,4,14,30,4,4);
  for(let i=-4;i<=4;i++) pad.solid(m.abs,0x666569,-63,i*2.7-4,5,12,.72,1.6);
  pad.rect(m.dark,black,-9,4,2,42,37,4,3);
  pad.disc(m.abs,0x953929,-9,4,4,13,4);
  pad.at(-9,4,5,0,0,-.55).rect(m.dark,0x292527,0,0,0,3,18,1,1);
  pad.rect(m.dark,black,55,4,1,63,38,5,4);
}

function scuttle(b,m) {
  b.grid(m.paint,0x4389a5,40,9,(u,v)=>{
    const x=370+1480*(u-.5),e=(x-370)/740;
    return [x,-276-126*v-55*v*v-41*e**2+17*bell((Math.abs(e)-.76)*15),
      transom(x)-766*v,.39+.55*v];
  });
  // Compact pantograph-style carriers and stacked wiper blades at rest.
  for(const s of [-1,1]) {
    const x=365+s*303;
    const b0=[x+216,-263,-1074],b1=[x+99,-250,-1087],b2=[x-78,-253,-1098];
    b.tube(m.abs,rubber,[b0,b1,b2],6);
    b.tube(m.dark,black,[[x-328,-260,-1114],[x-132,-252,-1131],[x+127,-265,-1081]],7);
    b.tube(m.abs,0x302f32,[[x-277,-257,-1118],[x-168,-246,-1126],
      [x-84,-244,-1115],[x+58,-254,-1096]],4);
    b.rect(m.abs,0x262528,x-90,-253,-1099,43,19,17,5);
  }
}

function pillar(b,m,s) {
  const sections=[
    // height, depth, half-track, half width, section depth
    [-316,-841,711,53,64],[-266,-834,709,55,63],[-223,-796,708,48,51],
    [-167,-735,699,42,45],[-49,-598,685,37,41],[62,-469,664,35,39],
    [161,-340,634,41,46],[205,-277,616,52,48],[240,-206,598,73,52],
    [275,-105,572,98,63],
  ];
  b.grid(m.cloth,0xc0bcb2,26,sections.length-1,(u,v,i,j)=>{
    const [y,z,w,r,d]=sections[j];
    const a=u*tau;
    return [370+s*(w+r*Math.cos(a)),y-d*.53*Math.sin(a),z+d*Math.sin(a),
      (.42+.71*clamp(.65*Math.sin(a)-Math.cos(a)*.77))*(.25+.84*Math.sin(Math.PI*v)),u*4,v*9];
  },true);
  // The door seal wraps the outboard side, the glass seal sits on the
  // opposite edge. Keep both out of the cloth face on oblique views.
  b.tube(m.dark,rubber,sections.map(([y,z,w,r,d])=>[
    370+s*(w+r*.98),y,z+d*.68]),13);
  b.tube(m.dark,rubber,sections.map(([y,z,w,r,d])=>[
    370+s*(w-r*.84),y+d*.3,z-d*.64]),9);
  // Rear door edge framing as seen on side glances.
  const rail=b.at(370+s*679,-28,312,0,-s*Math.PI/2);
  rail.rect(m.cloth,0xaba8a0,0,0,0,138,635,85,21);
  rail.rect(m.abs,0x524e4e,-14,-13,15,51,414,21,24);
  rail.rect(m.abs,0x343338,-14,31,32,63,74,23,11);
}

function door(b,m,s) {
  // x runs from the leading edge of each door towards its B-pillar.
  const p=b.at(370+s*750,0,0,0,-s*Math.PI/2);
  const section=[
    [-242,-23,.35],[-232,1,.51],[-231,14,.62],[-238,26,.99],[-255,44,1],
    [-281,61,.96],[-316,69,.9],[-344,65,.66],[-353,62,.41],[-357,55,.27],
    [-363,56,.41],[-433,62,.72],[-517,61,.77],[-583,58,.65],[-764,68,.49],
    [-911,52,.28],[-996,30,.19],
  ];
  for (const [j0,j1,mat,col] of [[0,9,m.dash,0x414044],[9,13,m.cloth,0x736f72],
    [13,16,m.dash,0x2a292c]]) {
    p.grid(mat,col,34,j1-j0,(u,v,i,j)=>{
      const [y,z,k]=section[j+j0],x=-876+1268*u;
      return [x*s,y+45*u+11*Math.sin(5*u),z-17*Math.sin(Math.PI*u),
        k*(.57+.39*bell((u-.61)/.36)),x/83,y/83];
    });
  }
  p.tube(m.dark,black,[[-807*s,-238,12],[-550*s,-221,5],[-161*s,-210,-1],[332*s,-201,2]],11);
  const mirrorSail=spline([[-793,-242],[-729,-172],[-617,-82],[-552,-32],
    [-535,-29],[-510,-210],[-519,-235]].map(([x,y])=>[x*s,y]),5);
  const sail=p.at(-629*s,-141,26);
  sail.pad(m.abs,0x252327,mirrorSail.map(([x,y])=>[x+629*s,y+141]),34,.074);
  p.tube(m.abs,rubber,[[-755*s,-206,31],[-641*s,-103,29],[-566*s,-44,25],
    [-535*s,-23,10],[-521*s,-89,10],[-504*s,-224,8]],9);
  p.disc(m.dark,black,-575*s,-161,33,40,11);
  p.disc(m.abs,0x323034,-575*s,-161,38,37,8);
  for(let i=-6;i<=6;i++)p.rect(m.dark,black,-575*s,-161+i*4,38.5,
    Math.sqrt(900-(i*4)**2)*1.75,2,1,.9);
  for(let i=0;i<4;i++)p.disc(m.abs,rubber,-549*s,-196,43+i*7,20-3*i,9,18);
  p.disc(m.abs,0x423e40,-549*s,-196,78,9,17);
  const handle=p.at(-382*s,-278,59,-.106);
  handle.at(0,0,-2).pad(m.dark,black,oval(89,40),23);
  handle.pad(m.abs,0x343238,oval(86,38),14,.16);
  handle.at(-7*s,1,2).pad(m.dark,black,round(113,52,23,6),4);
  handle.at(-5*s,-11,8).pad(m.abs,0x454448,round(100,24,12,6),12,.13);
  const arm=p.at(-48*s,-480,116,0,0,.036*s);
  arm.rect(m.dash,0x3a383d,0,0,0,503,109,91,47);
  arm.rect(m.grip,0x494549,-24*s,27,8,356,44,12,21);
  arm.rect(m.dark,black,0,51,-19,153,16,9,8);
  p.disc(m.abs,0x302e32,-423*s,-660,72,111,12,36);
  for(let i=-17;i<=17;i++)p.solid(m.dark,black,-423*s,-660+5.6*i,73,
    2*Math.sqrt(10404-(5.6*i)**2),2.6,2);
  const wing=b.at(370+s*881,-129,-468,-.025,-s*.44);
  wing.rect(m.abs,black,-s*83,-41,-21,128,53,69,21);
  wing.rect(m.paint,0x4389a5,0,0,-7,222,128,62,47);
  wing.rect(m.abs,0x212024,0,0,0,218,122,19,46);
  const glass=round(203,109,43,8);
  wing.loft(m.wing,0xb7c7cf,glass,Array.from({length:8},(_,i)=>{
    const k=1-i/7;
    return [k,k,1,.67+.36*(1-k*k)];
  }),(x,y,z,k)=>[x,y,z+9-.00086*(x*x+y*y),k]);
}

function roof(root,b,m) {
  const section=[[-361,233,568],[-342,224,599],[-305,223,623],[-223,235,674],
    [-114,261,678],[56,269,673],[475,260,680]];
  b.grid(m.cloth,0xc0baac,32,section.length-1,(u,v,i,j)=>{
    const [z,y,w]=section[j],e=u*2-1;
    return [370+e*w,y-22*e*e,z+53*e*e,.37+.51*bell(e*.91),u*14,v*8];
  });
  b.tube(m.dark,rubber,Array.from({length:25},(_,i)=>{
    const e=i/12-1;
    return [370+e*618,228-21*e*e,-362+57*e*e];
  }),13);
  for(const side of [-1,1]) {
    const visor=b.at(370+side*325,207,-251,Math.PI/2-.155,0,side*.084);
    visor.rect(m.cloth,0xbab4ac,0,0,0,452,163,26,28);
    visor.rect(m.cloth,0x938e85,0,4,1,245,107,4,11);
    visor.rect(m.cloth,0xaca89f,0,4,5,239,101,5,9);
    visor.rect(m.abs,0x97928b,-side*195,-76,13,34,32,22,6);
  }
  const lamp=b.at(370,207,-251,Math.PI/2-.14);
  lamp.rect(m.abs,0xa39e94,0,0,0,149,152,34,35);
  lamp.rect(m.abs,0x39383a,0,38,2,106,43,6,7);
  lamp.rect(m.cloth,0xffe6c6,15,38,6,68,37,7,5);
  for(let i=-7;i<=7;i++)lamp.solid(m.abs,0xbbb2a1,15+i*4.2,38,6.6,1.2,34,1.2);
  lamp.rect(m.abs,0x302f32,-30,37,12,20,29,13,7);
  // Rounded UV plane, deliberately separate so the car camera can replace
  // the fallback material with the live mirrored view.
  const mire=b.at(354,172,-556,.079,-.26,.026);
  b.tube(m.abs,rubber,[[368,238,-408],[364,231,-513],[359,213,-596],
    [354,181,-590]],10);
  b.ball(m.dark,black,358,190,-602,25,24,21);
  mire.rect(m.abs,0x222124,0,0,0,239,74,36,19);
  mire.rect(m.dark,0x101114,0,0,2,231,67,5,16);
  mire.rect(m.abs,rubber,0,-37,-11,38,23,14,7);
  const g=new T.ShapeGeometry(new T.Shape(round(224,60,13,8).map(([x,y])=>new T.Vector2(x,y))));
  const uv=g.attributes.uv;
  for(let i=0;i<uv.count;i++) uv.setXY(i,.5+uv.getX(i)/224,.5+uv.getY(i)/60);
  const mirror=new T.Mesh(g,new T.MeshStandardMaterial({color:0x9daeb5,roughness:.08,metalness:.91}));
  mirror.applyMatrix4(mire.at(0,0,2.8).matrix);
  root.add(mirror);
  return mirror;
}

function footwell(root,b,m) {
  b.solid(m.dark,0x131318,370,-981,-322,1592,96,1642);
  b.solid(m.dark,0x151418,370,-735,-965,1538,531,125);
  for(const side of [-1,1]) {
    const mat=b.at(370+side*368,-926,-647,-1.53);
    mat.rect(m.dark,0x121114,0,0,0,493,514,20,45);
    mat.rect(m.abs,0x202024,0,0,4,461,476,10,35);
    mat.rect(m.dark,0x16161a,0,0,5,442,457,5,30);
    for(let i=0;i<8;i++) mat.rect(m.dark,0x1d1c20,0,i*38-98,9,355,11,6,6);
    const seat=b.at(370+side*364,-739,-65,-1.56);
    seat.rect(m.cloth,0x535055,0,0,0,475,481,135,90);
    seat.rect(m.cloth,0x4a474b,0,0,12,306,455,20,50);
    for(const s of [-1,1])seat.ball(m.cloth,0x565459,s*180,16,-14,67,211,42);
  }
  let brake;
  for(const [x,w,h] of [[-111,69,64],[17,65,66],[118,46,111]]) {
    const part=new Mould();
    part.tube(m.dark,rubber,[[0,193,-93],[0,98,-43],[0,0,-12]],10);
    part.rect(m.abs,0x312f33,0,0,0,w,h,18,7);
    for(let j=-h/2+6;j<h/2;j+=7) part.rect(m.dark,black,0,j,2,w-9,3,3,1);
    const pedal=part.finish();
    pedal.position.set(x,x===118?-824:-795,-758);
    pedal.rotation.x=-.24;
    root.add(pedal);
    if(x===17)brake=pedal;
  }
  return pressed=>{brake.position.z=pressed?-787:-758;};
}

export function cockpit() {
  const root=new T.Group();
  root.name='206 • Type 2';
  root.scale.setScalar(.001);
  const b=new Mould(),m=finishes(),display=lcd();
  m.wing=standard(.113,.93,{envMapIntensity:1.04});
  dash(b,m);
  scuttle(b,m);
  for(const side of [-1,1]) {
    pillar(b,m,side);
    door(b,m,side);
  }
  const mirror=roof(root,b,m);
  const pedal=footwell(root,b,m);
  const gauges=instruments(root,b,m,display.display);
  const turn=steering(root,b,m);
  stack(b,m,display.display);
  const select=tunnel(root,b,m);
  root.add(b.finish());
  let prev;
  function update({speed=0,rpm=850,gear=0,steer=0,brake=false,sky='day',time=0}={}) {
    turn(steer);
    pedal(brake);
    select(gear);
    gauges(speed,rpm,sky);
    display.update(sky,time,speed);
    if(sky===prev) return;
    prev=sky;
    const lights=sky==='night'?1:sky==='sunset'?.52:0;
    m.labels.emissiveIntensity=.08+.72*lights;
    m.hvac.emissiveIntensity=.88*lights;
    m.lamp.emissiveIntensity=.05+.72*lights;
    m.red.emissiveIntensity=.17+.97*lights;
  }
  update();
  return {root,update,mirror};
}
