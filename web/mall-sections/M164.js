export const section = {
  title: 'Pedestrian lobby · Ava Platt doors and wheel sculpture',
  fa: 'ورودی پیادهٔ آوا سنتر؛ درهای آوا پلت و مجسمهٔ چرخ‌ها',
  photos: [
    'https://cdn.balad.ir/crowd-images/review-photo/5s7z7JTLknFXKO.png', // Balad review_photo-254142
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658235.jpg', // Balad poi_photo-374960
    'https://cdn.balad.ir/crowd-images/all/original/d7da15a644ad440fbf897d4d3daf827b-ei_1653111649826.jpg' // Balad poi_photo-970533
  ],
  observed: 'A dark, spoked metal sculpture on the intermediate granite landing, unequal raking concrete piers, panelled soffit, patterned right reveal and sliding glass doors. The close view reads AVA PLATT; wider views show earlier AVA CENTER lettering.',
  estimated: 'Modelled from the street up to the lobby threshold. Rise, recess depth and glass reflections are estimated; the bends and wheel angles are reconstructed from one view. Only the visible first bay behind the doors is suggested.',
  camera: [0.55, 1.65, 7.35], target: [0, 3.2, 0]
};

export function draw(b, sign) {
  const steel = 'metal:#a7afb1', edge = 'metal:#d1d1cb', frame = 'metal:#303437', black = '#171a1d';
  const ash = 'stone:#83858a', top = 'stone:#a3a4a4', lintel = 'metal:#47484a', light = 'glow:#fff3cf';
  const panel = (m,x,z,X,Z,y,Y) => b.quad(m,[x,y,z],[X,y,Z],[X,Y,Z],[x,Y,z]);
  const lamp = (x,y,z) => {
    b.disc(frame,x,z,y-.022,.106,.106,.024,12);
    b.disc(light,x,z,y-.026,.074,.074,.008,12);
  };
  // Two flights, the lower one wrapping the street corner. Shadow kerfs below the risers.
  b.box('stone:#969595',0,-.16,0,15,.16,16);
  for (const upper of [false,true]) {
    const n = upper ? 4 : 8, rear = upper ? -6.6 : -4.1;
    for (let i=0; i<6; i++) {
      const y = (upper ? .93 : 0) + .155*i;
      const front = x => (upper ? .16 : 3.69 - .032*x*x) - i*.32;
      for (let j=-n; j<n; j++) {
        const x = .8*j, X = x+.8, z = front(x), Z = front(X), a = i===5 ? rear : z-.32, A = i===5 ? rear : Z-.32;
        panel('#58595e',x,z,X,Z,y,y+.018);
        panel(ash,x,z,X,Z,y+.018,y+.155);
        panel('#626569',x,z+.001,x+.006,z+.001,y+.018,y+.155);
        b.quad((i+j)%3 ? top : 'stone:#999b9c',[x,y+.155,z],[X,y+.155,Z],[X,y+.155,A],[x,y+.155,a]);
        if (j===-n) panel(ash,x,z,x,a,0,y+.155);
        if (j===n-1) panel(ash,X,A,X,Z,0,y+.155);
      }
    }
    panel(ash,-n*.8,rear,n*.8,rear,0,upper ? 1.86 : .93);
  }
  for (const s of [-1,1]) b.box(ash,4.8*s,.93,-2.36,3.2,.92,3.47);
  // Bed returning beside the upper flight, with silver-grey stone coping.
  for (let i=0;i<4;i++) b.box(ash,3.6+.8*i,.93,-.03,.796,.66,1.3);
  b.box(top,4.8,1.59,.55,3.2,.047,.16);
  b.box(top,3.27,1.59,-.085,.14,.047,1.11);
  b.floor('#483f32',4.87,-.085,3.05,1.1,1.598);
  for (let i=0;i<160;i++) {
    const x = 3.45+(i*1.759%2.85), z = -.26+(i*.335% .69), h = .12+.17*Math.sin(i)**2;
    const u = .085*Math.cos(i*2.4), v = .085*Math.sin(i*2.4);
    b.quad(['#7a823c','#9da154','#566327','#afb75b'][i%4],[x,1.59,z],[x+u+v*.45,1.6+h*.8,z+v-u*.45],
      [x+u*1.7,1.59+h,z+v*1.7],[x+u-v*.45,1.6+h*.8,z+v+u*.45]);
  }
  // Cut through the faceted blue spandrel. Soffit joints run back to the lobby.
  for (let i=-5;i<5;i++) {
    const x=i*1.44, X=x+1.44, z=1.54-.058*x*x, Z=1.54-.058*X*X;
    for (let j=0;j<4;j++) {
      const q = (a,t) => [a,6.21,t+(j/4)*(-3.5-t)], r = (a,t) => [a,6.21,t+((j+1)/4)*(-3.5-t)];
      b.quad(j ? 'metal:#5b5c5b' : 'metal:#827f79',q(x,z),q(X,Z),r(X,Z),r(x,z));
      b.rod(frame,q(x,z),q(X,Z),.008,.008,4);
      b.rod(frame,q(x,z),r(x,z),.008,.008,4);
    }
    panel(frame,x,z,X,Z,6.21,6.31);
    panel('metal:#69808c',x,z,X,Z,6.31,6.98);
    panel(i<0 ? 'metal:#8596aa' : 'metal:#566d86',x,z,X,Z,6.98,8.24);
    panel('glass:#95b9cb',x,z+.016,X,Z+.016,6.31,8.24);
    for (const h of [6.31,6.98,8.24]) b.rod(frame,[x,h,z+.02],[X,h,Z+.02],.023,.023,4);
    b.box(steel,x,6.29,z+.02,.034,1.97,.055);
  }
  for (const x of [-2.7,-.8,1.15,2.8]) for (const z of [-2.25,-.68]) lamp(x,6.21,z);
  // Splayed shop windows and patterned lining on the right, turning into the street glazing.
  for (const s of [-1,1]) for (let j=0;j<5;j++) {
    const turn = t => t<3 ? [s*(3.2+.34*t),-3.36+1.16*t] : [s*(4.22+1.49*(t-3)),.12-1.06*(t-3)];
    const [x,z]=turn(j), [X,Z]=turn(j+1), screen = s===1 && j<3;
    panel(screen ? '#16272a' : '#26393c',x+s*.2,z-.18,X+s*.2,Z-.18,1.84,6.21);
    if (screen) {
      const p=(u,v)=>[x+(X-x)*u,1.86+v,z+(Z-z)*u];
      for (let k=0;k<14;k++) for (let l=0;l<4;l++) for (const d of [-1,1]) {
        const u=(l+.5)/4, v=(k+.5)*.31;
        b.quad('metal:#4e6465',p(u-.125,v),p(u,v+d*.154),p(u+.125,v),p(u,v+d*.1));
      }
    } else {
      panel(j%2 ? '#947655' : '#837e73',x+s*.13,z-.13,X+s*.13,Z-.13,2.35,4.2);
      panel('glow:#ffdfaf',x+s*.1,z-.1,X+s*.1,Z-.1,4.6,4.64);
      panel('glass:#729797',x,z,X,Z,1.84,6.21);
    }
    b.box(frame,x,1.82,z,.068,4.39,.068);
    for (let k=0;k<4;k++) b.rod(frame,[x,1.88+k*1.085,z],[X,1.88+k*1.085,Z],.034,.034,4);
  }
  // Chamfered, board-jointed raking piers. The left foot runs down to the lower treads.
  function pier(x,y,z,X,Z,w) {
    const rim=[[-w+.025,.25],[w-.025,.25],[w,.225],[w,-.225],[w-.025,-.25],[-w+.025,-.25],[-w,-.225],[-w,.225]];
    const at=(i,t)=>[x+(X-x)*t+rim[i%8][0],y+(6.21-y)*t,z+(Z-z)*t+rim[i%8][1]];
    for (let i=0;i<8;i++) for (const [a,c] of [[0,.5],[.5,.504],[.504,1]])
      b.quad(a===.5 ? 'concrete:#96928b' : i%2 ? 'concrete:#ccc5b8' : 'concrete:#b4ad9f',at(i,a),at(i+1,a),at(i+1,c),at(i,c));
  }
  pier(-4.33,.25,2.17,.13,.95,.392);
  pier(3.55,1.54,-.54,1.82,.64,.31);
  b.box(steel,2.02,5.78,.98,.14,.18,.27);
  b.rod(edge,[2,5.91,1.08],[2.19,5.88,1.29],.069,.069,8);
  b.rod(black,[2.19,5.88,1.29],[2.21,5.876,1.31],.053,.053,8);

  // Glimpse into the entrance bay: reflected lights, white diagonal and polished threshold.
  b.box('#24282a',0,1.86,-6.59,6.4,3.82,.1);
  b.box('#303236',0,5.53,-5,6.4,.15,3.22);
  b.floor('stone:#b9b4a9',0,-4.97,6.4,3.1,1.866);
  b.quad('plaster:#aaa9a1',[1,1.86,-5.95],[1.55,1.86,-5.95],[-.07,5.53,-5.95],[-.62,5.53,-5.95]);
  for (const s of [-1,1]) {
    b.box('#413e3a',3.19*s,1.86,-4.98,.12,3.72,3.17);
    for (const x of [.68,2.45]) for (const z of [-4.06,-5.64]) lamp(x*s,5.53,z);
    b.box(steel,3.15*s,1.86,-3.35,.1,3.67,.17);
    b.box(steel,2.7*s,4.22,-3.39,.8,1.1,.16);
    b.box(lintel,2.1*s,1.86,-3.34,.4,2.4,.23);
    for (const [x,w,z] of [[2.7,.76,-3.32],[1.42,.94,-3.35],[1.29,.94,-3.23]]) {
      b.box('glass:#89a9a9',s*x,1.89,z,w,2.31,.014);
      for (const i of [-1,1]) b.box(steel,s*x+i*w/2,1.88,z,.04,2.37,.057);
      for (const y of [1.88,4.19]) b.box(steel,s*x,y,z,w,.049,.057);
      for (let i=1;i<13;i++) b.box('#e2e2da',s*x+w*(i/13-.5),2.86,z+.014,.021,.027,.005);
    }
    b.disc(edge,s*2.07,-2.98,5.53,.083,.083,.08,10);
    b.ball(black,s*2.07,5.53,-2.98,.065,.065,.065,8);
  }
  b.box(steel,0,1.866,-3.3,3.79,.012,.27);
  b.box(black,0,4.23,-3.34,4.6,.108,.27);
  b.box('metal:#29292a',0,4.338,-3.34,4.6,.99,.27);
  b.box(frame,0,5.328,-3.34,6.4,.25,.3);
  b.box('metal:#85827a',0,5.58,-3.08,6.4,.63,.89);
  for (let i=-3;i<=3;i++) b.box(lintel,.91*i,5.58,-2.63,.011,.63,.012);
  sign(0,4.83,-3.19,2.11,.86,'آوا پلت','AVA PLATT','transparent','#e6e3da');

  // Three flanged, pointed elbows on the landing. Sweep a tube normal to each bent centreline.
  const bronze='metal:#51423e', rim='metal:#766860', iron='metal:#403b3b', tau=2*Math.PI;
  const add=(a,v,t)=>a.map((p,i)=>p+t*v[i]);
  const unit=v=>v.map(t=>t/Math.hypot(...v));
  const cross=([x,y,z],[a,c,d])=>[y*d-z*c,z*a-x*d,x*c-y*a];
  const radial=(o,u,v,t,r)=>add(add(o,u,r*Math.cos(t)),v,r*Math.sin(t));
  function elbow(a,c,d,e,left,right) {
    const point=t=>a.map((p,i)=>p*(1-t)**3+3*c[i]*t*(1-t)**2+3*d[i]*t*t*(1-t)+e[i]*t**3);
    let prev;
    for (let j=0;j<=16;j++) {
      const t=j/16, o=point(t), axis=unit(add(point(t+.001),point(t-.001),-1));
      const u=unit(cross([0,1,0],axis)), v=cross(axis,u);
      const ring=Array.from({length:18},(_,i)=>radial(o,u,v,tau*i/18,.118));
      if (prev) for (let i=0;i<18;i++) b.quad(bronze,prev[i],prev[(i+1)%18],ring[(i+1)%18],ring[i]);
      prev=ring;
      if (j===0 || j===16) {
        const f=j ? right : left, dir=j ? 1 : -1;
        b.rod(rim,add(o,axis,-dir*.018),add(o,axis,dir*.018),f ? .157 : .124,f ? .157 : .124,18);
        b.rod(bronze,o,add(o,axis,(.934-o[1])/axis[1]),.118,.004,18);
        if (f) for (let i=0;i<14;i++) {
          const p=radial(o,u,v,i*tau/14,.137);
          b.rod(rim,p,add(p,axis,dir*.032),.012,.012,6);
        }
      }
    }
  }
  elbow([-1.5,1.10,1.48],[-1.53,1.44,.85],[-.94,1.46,.51],[-.71,1.12,.6],true,false);
  elbow([-.64,1.26,1.27],[-.28,1.47,1.05],[-.04,1.35,1.1],[.18,1.12,1.05],false,true);
  elbow([.4,1.12,1.51],[.62,1.5,1.23],[.88,1.36,1.3],[1.24,1.19,1.49],true,false);
  function wheel(x,z,r,yaw,roll) {
    const axis=[Math.sin(yaw)*Math.cos(roll),Math.sin(roll),Math.cos(yaw)*Math.cos(roll)];
    const u=[Math.cos(yaw),0,-Math.sin(yaw)], v=cross(axis,u), o=[x,.935+r*Math.cos(roll),z];
    const pt=(i,d,R=r)=>radial(add(o,axis,d),u,v,tau*i/40,R);
    b.disc('stone:#727377',x,z,.931,.56,.27,.002,24);
    b.rod(iron,add(o,axis,-.32),add(o,axis,.058),.067,.067,20);
    b.rod(rim,add(o,axis,.056),add(o,axis,.067),.076,.071,20);
    for (let i=0;i<40;i++) {
      b.quad(iron,pt(i,-.021),pt(i+1,-.021),pt(i+1,.021),pt(i,.021));
      b.quad(rim,pt(i,.021),pt(i+1,.021),pt(i+1,.021,r-.009),pt(i,.021,r-.009));
      b.rod(i%2 ? rim : iron,pt(i,.035,.057),pt(i,i%2 ? .017 : -.017),.004,.0035,5);
    }
  }
  wheel(-1.39,1.02,.398,1.26,.19);
  wheel(-.16,1.13,.418,1.89,-.27);
  wheel(.72,1.63,.449,.03,0);
}
