// Fatemeh Mehrasbi, https://www.alibaba.ir/mag/tehran/opal-shopping-center/
// 26: the two shops (Behdasht News); 3: dark floor and scalloped light well (Alibaba).
export const section = {
  title: 'Opal fashion gallery · Dorsa and Body Spinner',
  fa: 'گالری مد اپال · درسا و بادی اسپینر',
  photos: [
    'https://cdn.alibaba.ir/ostorage/alibaba-mag/wp-content/uploads/2022/06/Opal-Shopping-Center-26.jpg',
    'https://cdn.alibaba.ir/ostorage/alibaba-mag/wp-content/uploads/2022/06/Opal-Shopping-Center-3.jpg'
  ],
  observed: 'Dorsa’s black Persian fascia spans two patterned amber light boxes. Low black tables and yellow prints flank the entrance; bags and shoes line the lit back wall. The dark curved floor leads round to Body Spinner’s paired signs.',
  estimated: 'A closer view of the photographed arrangement. Heights, glazing joints, light-box pattern and stock are approximations. The shop depths, turn to Body Spinner and upper gallery are compressed.',
  camera: [-3.28, 1.65, 4.8], target: [-.17, 1.76, 0]
};

export function draw(b, sign) {
  const black = 'metal:#211f23', bronze = 'metal:#96724b', cream = 'plaster:#e7dfd2';
  const glass = 'glass:#c3d2d3', lamp = 'glow:#fff1ce', gold = 'metal:#dca95e';
  const box = b.box.bind(b), quad = b.quad.bind(b);
  const front = (k,x,y,z,w,h) => quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  // Two sweeps: dark stone inset with a fine contrasting fillet, and the stepped balcony nose.
  box('stone:#c8bda8', 3,-.13,1.7, 17,.13,13.4);
  for (let i=0;i<42;i++) {
    const x=-5.4+i*.4, p=(u,y,t)=>[x+u,y,t+.044*(x+u-3)**2];
    for (const [k,a,c] of [[black,1.54,1.6],['metal:#bba88b',1.6,1.64],['stone:#373133',1.64,5.25]])
      quad(k,p(0,.004,a),p(.4,.004,a),p(.4,.004,c),p(0,.004,c));
    const edge = [[1.14,3.64],[1.14,3.78],[1.18,3.8],[1.18,3.91],[1.12,3.93],[1.12,4.11],[1.08,4.13],[1.08,4.21]];
    for (let j=1;j<edge.length;j++) {
      const [a,y]=edge[j-1], [c,h]=edge[j];
      quad(j===4?'#b8b2a9':cream,p(0,y,a),p(.4,y,a),p(.4,h,c),p(0,h,c));
    }
    quad(cream,[x,3.64,-5],[x+.4,3.64,-5],p(.4,3.64,1.14),p(0,3.64,1.14));
    quad('stone:#c6bbaa',[x,4.21,-5],[x+.4,4.21,-5],p(.4,4.21,1.08),p(0,4.21,1.08));
    quad(glass,p(0,4.21,.96),p(.4,4.21,.96),p(.4,5.25,.96),p(0,5.25,.96));
    b.rod(black,p(0,5.25,.96),p(.4,5.25,.96),.029,.029,6);
    if (i%3===0) b.rod(black,p(0,4.21,.96),p(0,5.25,.96),.018);
  }
  box('glow:#ddeaff',3,6.42,2,17,.12,14);
  box(cream,3,4.21,-4.75,17,2.21,.1);
  box(cream,11.3,0,1.5,.12,6.42,13);
  for (const [x,z,r] of [[-4.1,2.22,.47],[5.95,2.8,.56]]) {
    b.disc('#63594e',x,z,.005,r+.055,r+.055,.002,24);
    b.disc(black,x,z,0,r,r,6.42,24);
    for (let i=0;i<6;i++) b.disc('plaster:#e6e3de',x,z,.14+i*1.05,r+.009,r+.009,1.034,24);
  }
  // Repeated folded ribs catching the light over the turn.
  for (let j=0;j<7;j++) for (let i=0;i<28;i++) {
    const rib=(u,v)=>[4.2+.22*u,3.53+.082*Math.cos(u*Math.PI/2+(j+v/.46)*Math.PI),-1.95+j*.46+v];
    quad(lamp,rib(i,0),rib(i+1,0),rib(i+1,.042),rib(i,.042));
    quad('#d7cdbf',rib(i,.042),rib(i+1,.042),rib(i+1,.46),rib(i,.46));
  }

  // Dorsa: full-height glazing, black stone stall risers, inset illuminated portal.
  box('stone:#5e5147',-.45,0,-2.14,9.3,.014,4.28);
  box('plaster:#958473',-.45,0,-4.24,9.3,3.64,.12);
  for (const x of [-5.06,4.16]) box('plaster:#918172',x,0,-2.1,.09,3.64,4.2);
  box(black,0,2.64,-.1,2.06,1,.26);
  sign(0,3.13,.043,1.25,.63,'درسا','','transparent','#fff1cc');
  for (const s of [-1,1]) {
    const x=1.5*s, w=s<0?3.06:2.16, mid=s*(2+w/2);
    b.floor('#524943',mid,.12,w,.23,.012);
    b.floor('#706051',x,.115,1,.183,.015);
    box(black,mid,0,-.045,w,.116,.22);
    box(bronze,mid,.116,-.02,w,.018,.1);
    front(glass,mid,.134,0,w,3.48);
    for (const a of [-.5,0,.5]) box(a?black:'metal:#837e70',mid+a*w,.13,0,a?.044:.009,3.51,.021);
    box(black,x,0,-.24,1,.11,.58);
    box(bronze,x,.11,-.24,.998,3.53,.55);
    box('glow:#eaba71',x,.13,-.237,.952,3.49,.569);
    // Two-tone facets on the diffusing screen, kept clear behind the small wordmark.
    for (let i=0;i<10;i++) for (let j=0;j<36;j++) {
      const u=x+(i-4.5)*.094, y=.174+j*.095;
      if (Math.abs(y-1.61)<.11 && Math.abs(u-x)<.32) continue;
      quad((i+j)%2?'glow:#ffdc91':'glow:#f6cb80',[u-.044,y,.051],[u,y-.045,.051],[u+.044,y,.051],[u,y+.045,.051]);
    }
    sign(x,1.61,.059,.61,.173,'','DORSA','transparent','#896943');
    for (const y of [1.315,2.66]) front('glass:#a67541',x,y,.054,.94,.024);
    box(black,s*.92,.012,-.24,.073,.08,.42);
    box(glass,s*.92,.092,-.24,.019,1.06,.39);
    box('metal:#c3b9a2',s*.92,1.15,-.24,.024,.012,.39);
    box('plaster:#a99783',mid,0,-1.23,w-.42,3.64,.11);
    // White-bordered yellow campaign prints with a teal footer and dark silhouette.
    const a=s<0?-3.31:3.58;
    box('#f9efdd',a,1.36,-1.13,.81,1.1,.061);
    front('#eab13b',a,1.43,-1.095,.69,.96);
    front('#327467',a,1.51,-1.089,.69,.13);
    quad('#604233',[a-.32,1.65,-1.08],[a+.08,1.65,-1.08],[a-.02,1.83,-1.08],[a-.18,1.98,-1.08]);
    quad('#ffdd96',[a-.06,1.72,-1.077],[a+.34,1.98,-1.077],[a+.34,2.04,-1.077],[a-.06,1.77,-1.077]);
    // Warm tint on the polished stone in front of each light box.
    quad('glass:#d5a666',[x-.45,.007,.21],[x+.45,.007,.21],[x-.048,.007,1.64],[x-.85,.007,1.64]);
  }
  for (const z of [-.56,-2.94]) {
    box(black,-.42,3.575,z,9.06,.048,.045);
    for (let i=0;i<12;i++) {
      const x=-4.61+i*.751;
      b.lathe(black,x,z,3.44,[[.068,0],[.068,.122],[.025,.14]],8);
      b.lathe(lamp,x,z,3.441,[[0,0],[.058,0]],8);
    }
  }

  // Tapered leather bodies, flap, brass catch and arched handles.
  const hides=['#362629','#6d4636','#242229','#a66a42','#43413e'];
  function bag(x,y,z,c,scale=1) {
    const r=.181*scale, h=.218*scale;
    b.lathe(c,x,z,y,[[0,0],[r,0],[r*.89,h*.88],[r*.78,h],[0,h]],8,.44);
    front(c,x,y+h*.54,z+r*.43,r*1.49,h*.392);
    box(gold,x,y+h*.48,z+r*.45,.036,.023,.013);
    const loop=i=>[x+r*.41*Math.cos(i*Math.PI/6),y+h*(.97+.39*Math.sin(i*Math.PI/6)),z+.006];
    for (let i=0;i<6;i++) b.rod(c,loop(i),loop(i+1),.012,.012,5);
  }
  function shoe(x,y,z,c) {
    b.lathe(black,x,z,y,[[.146,0],[.148,.023],[0,.023]],8,.4);
    const shape=[[-.142,.018,.036],[-.094,.06,.062],[-.025,.059,.075],[.052,.05,.127],[.134,.05,.113]];
    const v=(i,s,t)=>[x+shape[i][0],y+(t?shape[i][2]:.02),z+s*shape[i][1]*(t?.72:1)];
    for (let i=0;i<4;i++) {
      for (const s of [-1,1]) quad(c,v(i,s,0),v(i+1,s,0),v(i+1,s,1),v(i,s,1));
      quad(i===3?'#1f1918':c,v(i,-1,1),v(i+1,-1,1),v(i+1,1,1),v(i,1,1));
    }
    for (const i of [0,4]) quad(c,v(i,-1,0),v(i,1,0),v(i,1,1),v(i,-1,1));
  }
  for (const [x,h,w] of [[-4.23,.54,1.16],[-2.85,.68,1.35],[3.3,.84,1.49]]) {
    b.floor('#433931',x,-.69,w+.13,.53,.019);
    for (const s of [-1,1]) for (const t of [-1,1]) box(black,x+s*(w/2-.05),.014,-.62+t*.18,.04,h,.04);
    box(black,x,h,-.62,w,.044,.46);
    bag(x-.14,h+.044,-.62,hides[x>0?1:2],1.14);
    shoe(x+.32,h+.044,-.57,'#503126');
  }
  for (let n=0;n<6;n++) {
    const x=-4.19+1.49*n;
    box('#e6bc90',x,.18,-4.143,1.4,2.67,.04);
    box('wood:#49372e',x-.72,.07,-3.93,.055,2.82,.48);
    for (let j=0;j<7;j++) {
      const y=.18+.436*j;
      box('wood:#392d29',x,y,-3.938,1.4,.039,.41);
      if (j) box('glow:#ffd99d',x,y-.017,-4.01,1.36,.018,.029);
      if (j<6) b.floor('#21181b',x,-3.93,1.29,.251,y+.042);
      if (j<6) for (const t of [-1,1]) {
        const c=hides[(n+j+t+1)%5], a=x+t*.325;
        if (j>2) bag(a,y+.039,-3.916,c,.82+.07*((n+j)%3));
        else shoe(a,y+.039,-3.877,c);
      }
    }
  }

  // The second shop turns towards the lens. Model the paired fascias and a short depth of rails.
  const yaw=-1.06, C=Math.cos(yaw), S=Math.sin(yaw);
  const p=(u,y,v)=>[8.33+C*u+S*v,y,-.53-S*u+C*v];
  const panel=(k,u,y,v,w,h)=>quad(k,p(u-w/2,y,v),p(u+w/2,y,v),p(u+w/2,y+h,v),p(u-w/2,y+h,v));
  quad('#73695d',[4.16,0,-.04],p(-2,0,0),p(-2,3.64,0),[4.16,3.64,-.04]);
  panel('#edc798',0,0,-1.58,4.4,3.64);
  panel(cream,0,2.6,0,4.12,1.04);
  for (const s of [-1,1]) {
    quad('#d4b992',p(s*2,0,0),p(s*2,0,-1.58),p(s*2,3.64,-1.58),p(s*2,3.64,0));
    panel(black,s,2.69,.019,1.91,.73);
    b.rod(black,p(2*s,0,0),p(2*s,3.64,0),.052);
    for (const y of [1.92,2.23]) {
      panel('wood:#6e4932',s*.98,y,-1.28,1.62,.041);
      quad('wood:#6e4932',p(s*.17,y,-1.55),p(s*1.79,y,-1.55),p(s*1.79,y,-1.28),p(s*.17,y,-1.28));
    }
    b.rod(black,p(s*.16,1.78,-.77),p(s*1.79,1.78,-.77),.022);
    for (let i=0;i<12;i++) {
      const u=s*(.25+i*.13), y=.58+.062*(i%4);
      b.rod(bronze,p(u,1.78,-.77),p(u,1.64,-.77),.012,.012,4);
      const cloth=['#904436','#523338','#d1a063','#e5d6b7','#2f3845','#4f554a'][i%6];
      for (const t of [-1,1]) {
        quad('fabric:'+cloth,p(u+t*.05,1.55,-.56),p(u+t*.05,1.55,-.98),p(u+t*.042,1.67,-.85),p(u+t*.042,1.67,-.72));
        quad('fabric:'+cloth,p(u+t*.063,y,-.53),p(u+t*.063,y,-1.01),p(u+t*.05,1.55,-.98),p(u+t*.05,1.55,-.56));
        quad('fabric:'+cloth,p(u,y,-.5),p(u+t*.063,y,-.53),p(u+t*.05,1.55,-.56),p(u,1.66,-.72));
      }
      if (i%3===0) panel(hides[i%5],u,2.27,-1.31,.27,.189);
    }
  }
  const emblem=i=>p(-1.59+.214*Math.cos(i*.32),3.08+.204*Math.sin(i*.32),.036);
  for (let i=-3;i<15;i++) b.rod(lamp,emblem(i),emblem(i+1),.047,.047,5);
  for (const [u,y,w,h,fa,en] of [[-.83,3.19,.89,.26,'','BODY'],[-.73,2.93,1.2,.26,'','SPINNER'],[1,3.07,1.83,.41,'بادی اسپینر','']])
    sign(...p(u,y,.041),w,h,fa,en,'transparent','#fff0ad',yaw);
}
