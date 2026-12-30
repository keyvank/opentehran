export const section = {
  title: 'Charsou’s illuminated LG Velvet ribbon', fa: 'نوار نورانی ال‌جی ولوت بر نمای خیابانی چارسو',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/10a3bb1b49014bf6a16a239c60255718-1MyZuCOW2WCTLz.jpg', // Balad poi_photo-832725
    'https://cdn.balad.ir/crowd-images/all/original/61310ff2007c40b887dcb3594e207c7f-1MyZuCOW2WCTLz.jpg', // poi_photo-832717
    'https://cdn.balad.ir/crowd-images/all/original/a9e6084524704564a03fbe80d7eedb8c-1MyZuCOW2WCTLz.jpg', // poi_photo-832720
    'https://cdn.balad.ir/crowd-images/all/original/9d7f3e780da74520aaef7796c176211a-1MyZuCOW2WCTLz.jpg', // poi_photo-832703
    'https://cdn.balad.ir/crowd-images/all/original/3c66fcc45b92426f849d387208c97ac2-image_pickere716d7e9-5b3d-4be7-9b7d-2ca6c39b7770.jpg', // poi_photo-3241835
    'https://cdn.balad.ir/crowd-images/all/original/dbdc22b548514abaa794c6f3821b3b24-image_pickera6b67248-e5d1-497e-a271-f9fdaefe7421.jpg' // poi_photo-3118156
  ],
  observed: 'A deep LED strip turns the corner above repeated blue Gplus signs. In the dark LG VELVET frame one handset straddles the fold. Below are narrow black transoms, a raised grey sill, spotlights, low seats, a potted plant and two cameras under the lip.',
  estimated: 'A still from the daylight photos, not a reconstruction of night lighting. Handset graphics and reflections are simplified; bay sizes, screen projection, seating and light levels estimated. The return and overhanging screen are cropped.',
  camera: [-4.1, 1.65, 8.3], target: [-1.62, 3.95, .18]
};

export function draw(b) {
  const rail = 'metal:#21272c', trim = 'metal:#686764', black = '#13171d', blue = 'glow:#54adff';
  const panel = (key,x,y,z,w,h) => b.quad(key,[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]);
  // Stone flags, the square pavement lights and the dark recess below the sill.
  b.box('concrete:#383638',-1,-.16,2,28,.148,18);
  for(let i=0;i<20;i++) for(let j=0;j<25;j++) {
    const x=-14.4+j*1.12+(i%2)*.56, z=.28+.56*i;
    const tint=['#78777a','#777477','#737375','#7c7978','#737174'][(i*7+j*j+3*j)%5];
    b.floor('stone:'+(i===0?'#45454b':i<3?'#5c5b62':tint),x,z,1.109,.549,0);
    if(i===5 && j%3===0) {
      b.floor(rail,x,z,.14,.14,.002);
      b.floor('glow:#dddbe7',x,z,.087,.087,.005);
    }
  }
  b.box(black,-2.5,0,-3.15,19.4,.4,6.3);
  b.box('stone:#85827e',-2.5,.4,-3.15,19.4,.035,6.3);
  b.box('plaster:#343b41',-2.5,.4,-6.27,19.4,4.22,.14);
  b.box(rail,-12.16,.4,-3.15,.08,4.22,6.3);
  b.box('metal:#474c51',-2.5,4.58,-3.15,19.4,.19,6.3);
  for(let i=0;i<15;i++) for(const z of [-.72,-2.6,-4.55]) {
    const x=-11.72+i*1.31;
    b.disc(rail,x,z,4.548,.118,.118,.04,10);
    b.disc('glow:#fff7e2',x,z,4.543,.083,.083,.008,10);
  }
  for(const x of [-10.2,-6,-1.8,2.4,5.55]) {
    b.box(rail,x,.45,-5.98,2.85,2.44,.34);
    panel('metal:#213340',x-1.33,1.22,-5.802,2.66,1.52);
    b.box('wood:#544c46',x,.44,-5.4,2.82,.57,.86);
    b.box(black,x,.44,-.91,2.29,.17,.56);
    for(let i=-1;i<=1;i++) {
      b.box('fabric:#586769',x+i*.78,.61,-1.03,.765,.27,.87);
      b.box('fabric:#647375',x+i*.78,.83,-.69,.765,.56,.22);
    }
  }
  for(const x of [-8.16,6.79]) {
    b.lathe('stone:#b1aea2',x,-.74,.44,[[.17,0],[.24,.43],[.25,.44],[.25,.49],[.215,.49]],16);
    for(let i=0;i<26;i++) {
      const a=i*2.4,c=Math.cos(a),s=Math.sin(a), h=1.42+.4*Math.sin(i*3.1), r=.25+.22*(i%4)/3;
      const leaf = (d,y,w) => [x+c*d-s*w,y,-.74+s*d+c*w];
      b.quad(i%2?'#385647':'#4a6b55',leaf(.05,.91,0),leaf(r*.65,h,-.073),leaf(r,h-.13,0),leaf(r*.65,h,.073));
    }
  }
  // The posts above the transoms continue through four courses of tinted spandrel glass.
  for(let i=0;i<10;i++) {
    const x=-12.2+i*2.1, w=i===9?.5:2.1;
    b.box(trim,x+w/2,.15,.014,w-.012,.216,.06);
    b.box(rail,x,.36,-.043,.044,10.94,.135);
    panel('glass:#537574',x,.405,0,w,4.2);
    for(let j=0;j<4;j++) {
      panel(['metal:#485761','metal:#35454c','metal:#293638','metal:#213034'][j],x,7.02+j*1.07,-.066,w,1.07);
      panel('glass:#6d8789',x,7.02+j*1.07,0,w,1.07);
    }
  }
  b.box('metal:#405562',7.13,7.01,-3.15,.08,4.29,6.3);
  b.quad('glass:#617d80',[7.2,.39,0],[7.2,.39,-6.3],[7.2,11.3,-6.3],[7.2,11.3,0]);
  for(let i=0;i<4;i++) b.box(rail,7.16,.38,-2.1*i,.135,10.92,.048);
  for(const y of [.394,3.47,4.63,7.02,8.09,9.16,10.23,11.3]) {
    b.box(rail,-2.5,y-.029,-.035,19.45,.058,.157);
    b.box(rail,7.17,y-.029,-3.15,.157,.058,6.3);
  }
  // A cut through the woven sun screen; its dark underside encroaches on the reflected light.
  b.box('#171c21',-3.93,10.13,-1.33,16.54,2.41,9.94);
  for(let i=0;i<100;i++) {
    const x=-12.2+i*.165;
    b.box('metal:#393637',x,9.98,1.8,.046,.16,3.6);
    b.box('metal:#b0a290',x,9.98,3.65,.042,2.55,.14);
    for(let j=0;j<15;j++) {
      const u=x+(j%2)*.165,v=2*x+.165-u,y=9.98+j*.17;
      b.quad('metal:#988a78',[u,y,3.67],[v,y+.17,3.67],[v,y+.23,3.67],[u,y+.06,3.67]);
      b.quad('metal:#4a4543',[u,10,1.55+j*.135],[v,10,1.68+j*.135],[v,10,1.73+j*.135],[u,10,1.6+j*.135]);
    }
  }
  // Deep aluminium rim, LED modules, and the two small cameras under the corner.
  b.box(rail,0,4.62,.12,15,2.4,.36);
  b.box(rail,7.35,4.62,-3.18,.3,2.4,6.24);
  for(let i=0;i<30;i++) panel(i%4===0?'#17161c':'#16151a',-7.5+i*.5,4.71,.305,.496,2.13);
  for(const y of [4.625,6.84]) {
    b.box(trim,0,y,.31,15,y>5?.176:.041,.028);
    b.box(trim,7.51,y,-3,.028,y>5?.176:.041,6.6);
  }
  for(const [x,z,dx,dz] of [[6.92,.16,-.25,.025],[7.34,-.43,.04,-.25]]) {
    b.disc(trim,x,z,4.5,.062,.062,.12,8);
    b.rod('metal:#bfbab2',[x,yCam(),z],[x+dx,4.44,z+dz],.066,.066,8);
    b.rod(black,[x+dx,4.44,z+dz],[x+dx*1.1,4.43,z+dz*1.1],.047,.047,8);
  }
  function yCam() { return 4.53; }
  // Lay out the artwork on one unfolded strip. Split each stroke which crosses the corner.
  function ink(key,x,y,w,h,d) {
    if(x<7.5) panel(key,x,y,.31+d,Math.min(w,7.5-x+d),h);
    if(x+w>7.5) {
      const u=7.51+d, v=.31+Math.min(d,7.5-x), t=.31+7.5-x-w;
      b.quad(key,[u,y,v],[u,y,t],[u,y+h,t],[u,y+h,v]);
    }
  }
  function phone(x,back,d) {
    const band=(k,u,v,w,h,l=0)=>ink('glow:'+k,x+u,4.9+v,w,h,d+l*.003);
    band('#3a405f',-.41,0,.82,1.77);
    band('#aaa8e0',-.393,.01,.785,1.75,1);
    band(back||'#30172c',-.364,.017,.73,1.74,2);
    if(back) {
      band('#b4c6ff',-.335,.02,.018,1.72,3);
      for(let j=0;j<3;j++) band('#1a274a',-.294,1.525-j*.122,.074-j*.01,.082-j*.01,3);
      band('#ffe3b2',-.285,1.19,.041,.045,3);
    } else for(let j=0;j<36;j++) {
      const u=j<10?-.28+j*.044:.33-Math.sqrt(Math.max(0,.29-((j-23)*.044)**2));
      band(j<10?'#ff8b38':'#dc3a30',-.31,.05+j*.046,u+.31,.046,3);
      band(['#119fe4','#4bcafa','#ffc4db','#24dcff','#ff87cc','#346aff'][Math.floor(j/6)],u,.05+j*.046,.35-u,.046,3);
    }
  }
  phone(-6.78,null,.008);
  for(const [x,c] of [[-4.28,'#156b9e'],[-3.72,'#393556'],[-2,'#de5275'],[-2.56,'#ede8ff'],[-3.14,null],[6.26,'#929ce4'],[7.31,null],[10.63,'#106b93'],[11.28,null]]) phone(x,c,x===-3.14?.041:x===-3.72||x===-2.56?.025:.009);

  // Trace the two different letterforms. Mitred strokes keep the lit faces continuous at bends.
  function stroke(path,x,y,z,scale,t,key,depth=0) {
    const norm=([a,b],[c,d])=>[(b-d)/Math.hypot(c-a,d-b),(c-a)/Math.hypot(c-a,d-b)];
    const edges=path.map(([u,v],i)=>{
      const [a,c]=norm(path[Math.max(0,i-1)],path[Math.max(1,i)]);
      const [p,q]=norm(path[Math.min(i,path.length-2)],path[Math.min(i+1,path.length-1)]);
      const k=t*.5/(1+a*p+c*q);
      return [-1,1].map(s=>[x+scale*(u+s*k*(a+p)),y+scale*(v+s*k*(c+q)),z]);
    });
    for(let i=1;i<edges.length;i++) {
      const [A,B]=edges[i-1],[C,D]=edges[i];
      b.quad(key,A,C,D,B);
      if(depth) for(const [P,Q] of [[A,C],[B,D]]) b.quad('metal:#20689d',P,Q,[Q[0],Q[1],z-depth],[P[0],P[1],z-depth]);
    }
  }
  const Gplus=[
    [[.82,1],[.4,1],[.22,.96],[.09,.86],[.02,.73],[.02,.54],[.1,.38],[.25,.28],[.4,.25],[.8,.25],[.8,.62],[.36,.62]],
    [[1.1,0],[1.1,.72],[1.35,.72],[1.49,.68],[1.57,.57],[1.57,.44],[1.49,.31],[1.35,.25],[1.1,.25]],
    [[1.83,.9],[1.83,.19]],[[2.1,.72],[2.1,.43],[2.14,.31],[2.25,.23],[2.4,.23],[2.52,.31],[2.56,.43],[2.56,.72]],
    [[3.31,.72],[2.97,.72],[2.88,.69],[2.84,.62],[2.86,.55],[2.94,.49],[3.18,.48],[3.26,.43],[3.28,.34],[3.23,.26],[3.16,.23],[2.81,.23]]
  ];
  for(const x of [-11.15,-2.75,5.65]) {
    b.box('wood:#583d37',x,3.51,-.076,2.036,1.09,.052);
    for(const path of Gplus) stroke(path,x-.89,3.78,.068,.54,.178,blue,.11);
  }
  const L=[[[0,1],[0,.06],[.06,0],[.65,0]]], V=[[[0,1],[.31,.03],[.39,.03],[.74,1]]];
  const E=[[[.69,1],[.08,1],[0,.93],[0,.07],[.08,0],[.69,0]],[[0,.5],[.55,.5]]];
  const G=[[[.79,.87],[.65,.98],[.4,1],[.2,.95],[.05,.78],[0,.58],[.02,.31],[.13,.13],[.33,.02],[.56,.02],[.76,.11],[.76,.47],[.42,.47]]];
  const T=[[[0,1],[.79,1]],[[.395,1],[.395,0]]];
  [L,G,V,E,L,V,E,T].forEach((letter,i)=>{
    for(const path of letter) stroke(path,-.22+[0,.85,2.13,3.1,4.02,4.74,5.72,6.57][i]*.69,5.43,.329,.69,i<2?.205:.14,'glow:#e3ddff');
  });
}
