export const section = {
  title: 'Ava Center · Vehicle side of the curved parking façade',
  fa: 'آوا سنتر · نمای منحنی از داخل پارکینگ',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658431.jpg', // Balad poi_photo-374964, @marco_polo.ir
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658559.jpg', // poi_photo-374966, @marco_polo.ir
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658592.jpg', // poi_photo-374967, atrium rail
    'https://cdn.balad.ir/crowd-images/all/original/d7da15a644ad440fbf897d4d3daf827b-ei_1653111649826.jpg' // poi_photo-970533, outer corner
  ],
  observed: 'From the empty parking deck: diagonal concrete legs behind a row of tapered stops, slim perimeter frames, red extinguishers, twin perforated trays with strip lights, suspended black pipes and a cable guard at the atrium.',
  estimated: 'One bend of the vehicle-facing wall, not the street vehicle entrance, which is not visible. Bay spacing, radius, clear infill, deck depth, pipe runs and the daylight pattern are approximated.',
  camera: [-2.4,1.62,5.75], target: [-.65,1.48,-1.55]
};

export function draw(b) {
  const R=25.6/Math.PI, X=1.6-R, Z=-4.8, H=3.12;
  const frame='metal:#69777a', edge='metal:#bdc7c4', pipe='metal:#24272b', bracket='metal:#475157';
  const pale='concrete:#c6c4b8', grey='concrete:#abaea7', dark='concrete:#707570', joint='#676963';
  const rod=(m,a,c,r,n=6)=>b.rod(m,a,c,r,r,n);
  // Chainage follows the glazed line. d points into the garage; t offsets along a chord's tangent.
  function p(s,y,d=0,t=0) {
    const a=Math.max(0,Math.min(Math.PI/2,-s/R)), u=Math.cos(a), v=Math.sin(a);
    return [X+(R-d)*u+t*v+Math.min(s+12.8,0),y,Z-(R-d)*v+t*u+Math.max(s,0)];
  }
  function solid(m,l,h) {
    b.quad(m,...h); b.quad(m,...l.slice().reverse());
    l.forEach((v,i)=>{const j=(i+1)%4; b.quad(m,v,l[j],h[j],h[i]);});
  }
  function course(m,s,e,d,w,y,h) {
    const ring=f=>[p(s,f,d),p(s,f,d+w),p(e,f,d+w),p(e,f,d)];
    solid(m,ring(y),ring(y+h));
  }
  function stop(at) {
    const tier=(y,w,d)=>[at(-w,y,-d),at(-w,y,d),at(w,y,d),at(w,y,-d)];
    b.quad(dark,...tier(.007,.16,.207));
    solid(grey,tier(0,.134,.18),tier(.08,.134,.18));
    solid(pale,tier(.08,.134,.18),tier(.533,.074,.089));
    solid(grey,tier(.533,.074,.089),tier(.551,.062,.076));
  }
  // The straight decks meet a faceted quadrant at the atrium corner.
  for(const [m,y] of [['concrete:#989fa0',-.39],['concrete:#9d988e',H]]) {
    b.box(m,X+R/2,y,Z+6.4,R,.39,12.8);
    b.box(m,X-6.4,y,Z-R/2,12.8,.39,R);
    for(let i=-8;i<0;i+=2) {
      const arc=f=>[[X,f,Z],p((i+2)*1.6,f),p((i+1)*1.6,f),p(i*1.6,f)];
      b.quad(m,...arc(y).reverse()); b.quad(m,...arc(y+.39));
      for(const s of [i*1.6,(i+1)*1.6]) b.quad(m,p(s,y),p(s+1.6,y),p(s+1.6,y+.39),p(s,y+.39));
    }
  }
  for(let i=-16;i<8;i++) {
    const s=i*1.6, e=s+1.6;
    course(dark,s,e,0,.62,H-.105,.105);
    course(frame,s,e,.015,.075,0,.076);
    course(frame,s-.02,s+.02,.02,.067,.07,H-.175);
    for(const y of [1.04,2.04,H-.134]) course(frame,s,e,.025,.052,y,.026);
    b.quad('glass:#c7e1e9',p(s,.075,.04),p(e,.075,.04),p(e,H-.11,.04),p(s,H-.11,.04));
    if(i%3===0) {
      course(edge,s+.09,s+.122,.09,.04,2.31,.71);
      course(frame,s-.02,s+.122,.065,.064,2.29,.032);
    }
    // Alternate strips of sun, divided by the mullions and crash stops.
    b.quad('concrete:#cfd1c5',p(s+.02,.002,.1),p(s+.45,.002,1.02),p(e+.38,.002,1.02),p(e-.05,.002,.1));
    for(const k of [i*2,i*2+1]) {
      const u=k*.8, foot=Math.abs(k-Math.round(k/8)*8)<2;
      const d=foot?.37:.16;
      b.quad('concrete:#818887',p(u-d,.004,.1),p(u+.44-d,.004,1.03),p(u+.44+d,.004,1.03),p(u+d,.004,.1));
      if(!foot) stop((t,y,f)=>p(u,y,.32+f,t));
    }
  }

  function extinguisher(s,t) {
    const q=(a,y,d)=>p(s,y,d,t+a), [x,,z]=q(0,0,.612);
    b.lathe('metal:#c83014',x,z,.56,[[.064,0],[.083,.022],[.084,.417],[.075,.442],[.027,.466],[.024,.495]],14);
    b.disc(pipe,x,z,.55,.084,.084,.029); b.disc('metal:#cda555',x,z,1.05,.026,.026,.042);
    for(const y of [1.075,1.104]) rod(pipe,q(-.024,y,.61),q(.115,y+.015,.61),.012);
    rod(bracket,q(0,.94,.46),q(0,.94,.61),.036);
    const hose=[q(-.02,1.075,.61),q(-.105,1.058,.62),q(-.135,.992,.63),q(-.126,.74,.62)];
    for(let j=1;j<hose.length;j++) rod(pipe,hose[j-1],hose[j],.014);
    rod(pipe,hose[3],q(-.117,.67,.62),.022);
    b.quad('#e5debd',q(-.041,.79,.698),q(.041,.79,.698),q(.041,.892,.698),q(-.041,.892,.698));
  }
  // Flat-ended cast braces, horizontal pour lines and a diagonal band of sun on their inner face.
  for(let i=-8;i<4;i++) {
    const s=i*3.2+1.6, dir=i%2?-1:1, offset=y=>dir*(2*y/3.02-1)*1.18;
    const leg=(t,y,d=.513)=>p(s,y,d,offset(y)+t);
    const end=y=>[leg(-.24,y,.173),leg(-.24,y,.51),leg(.24,y,.51),leg(.24,y,.173)];
    solid(i%2?pale:grey,end(0),end(3.02));
    b.quad('concrete:#e6dfc5',leg(-.24,.36),leg(.24,.91),leg(.24,2.12),leg(-.24,1.57));
    for(const y of [.76,1.52,2.28]) {
      b.quad('#878981',leg(-.24,y,.516),leg(.24,y,.516),leg(.24,y+.009,.516),leg(-.24,y+.009,.516));
      for(const t of [-.16,.16]) rod(joint,leg(t,y+.09,.509),leg(t,y+.09,.518),.014);
    }
    if(i===1||i===-6) extinguisher(s,offset(.94));
  }

  // Tension wires between paired steel blades bent back to the handrail.
  for(const turn of [false,true]) {
    const q=(s,y,d=0)=>turn?[X-s,y,Z-d]:[X+d,y,Z+s];
    for(let j=0;j<8;j++) {
      const s=j*1.6;
      for(let k=1;k<=8;k++) rod(frame,q(s,k*.11,-.04),q(s+1.6,k*.11,-.04),k===1?.014:.006,4);
      rod(edge,q(s,1.04,.105),q(s+1.6,1.04,.105),.027,8);
      for(const t of [s-.036,s+.036]) {
        rod(bracket,q(t,-.28,-.04),q(t,.9,-.04),.022,4);
        rod(frame,q(t,.9,-.04),q(t,1.04,.105),.022,4);
      }
      if(j===0||j===4) {
        const [x,,z]=q(s+.28,0,.29);
        b.box(grey,x,0,z,.43,H,.43);
        b.floor(dark,x,z,.55,.56,.005);
      } else stop((t,y,d)=>q(s+.45+t,y,.225+d));
      stop((t,y,d)=>q(s+1.25+t,y,.225+d));
    }
  }
  // Shuttering seams, conduit, sprinkler main, suspended laterals and ring clamps.
  for(let j=0;j<6;j++) {
    const x=X+.8+j*1.41;
    b.floor(joint,x,1.6,.01,12.8,H-.003);
    if(j%2) b.floor('#777e7f',x,1.6,.009,12.8,.003);
  }
  rod(frame,[-1.42,H-.024,-9],[-1.42,H-.024,8],.018);
  rod(pipe,[.38,2.91,-8],[.38,2.91,8],.045,9);
  for(let j=0;j<10;j++) {
    const z=7.6-2*j, x=j>7?-2.65:.38;
    if(j<7) b.floor(joint,X+R/2,z,R,.012,H-.004);
    rod(pipe,[X+.36,2.91,z],[x,2.91,z],.033,8);
    rod(pipe,[X+.36,2.91,z],[X+.36,H,z],.035);
    for(const u of [X+.62,(X+x)/2,x-.28]) {
      rod(bracket,[u,2.91,z],[u,H,z],.008,4);
      rod(pipe,[u-.024,2.91,z],[u+.024,2.91,z],.044);
    }
    b.disc(bracket,x-.54,z,2.832,.024,.024,.065,7);
    b.disc('metal:#c48a4a',x-.54,z,2.819,.035,.035,.013,8);
  }
  // Twin punched trays with the linear light fitted in the gap.
  for(const dx of [-.207,.207]) {
    const x=-3.85+dx;
    b.box('metal:#96a5a5',x,2.807,-1.6,.255,.065,19.2);
    for(const u of [-.121,.121]) b.box(edge,x+u,2.801,-1.6,.011,.078,19.2);
    for(let j=0;j<160;j++) for(const u of [-.08,-.027,.027,.08])
      b.floor(bracket,x+u,7.92-j*.12,.013,.046,2.805);
  }
  for(let j=0;j<16;j++) {
    const z=7.81-j*1.2;
    b.box(bracket,-3.85,2.768,z,.77,.033,.044);
    for(const x of [-4.21,-3.49]) rod(frame,[x,2.77,z],[x,H,z],.008,4);
    if(j%2===0) {
      b.box('#c3bcab',-3.85,2.721,z-.55,.117,.059,1.22);
      b.box('glow:#fff2cf',-3.85,2.7,z-.55,.088,.024,1.15);
      for(const u of [-1.135,.035]) b.box(edge,-3.85,2.693,z+u,.118,.07,.042);
    }
  }
}
