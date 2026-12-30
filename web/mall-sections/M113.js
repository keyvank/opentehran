// Balad, Sana 7mhzdHWaOIV3J2: poi_photo-281986 (arrival), 281977 (plan),
// 281983 (axis), 281976 (kiosk), 281982 (stone) and 281987 (far gallery).
export const section = {
  title: 'Sana atrium floor · piano and coffee island', fa: 'کف آتریوم سانا، پیانو و جزیرهٔ قهوه',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-85f26f19fad148c2bef44a728bf74aa3.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-356753c8a69b460b945674d8992fad58.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-a204578322d1433bb2050fb964d5824b.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-73432d9c63484de4bf919bafabd2841b.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-4865015d3b18412396b05e0f5f21a856.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-f82330cf13f34ec2910fba817d7c6ce3.jpg'
  ],
  observed: 'Black grand piano and flower vase on reflective honey-coloured, dark-flecked stone. Round tables and ochre tub chairs straddle the curved wood deck. A vine-draped steel barrel frame spans the red, white-topped coffee counter.',
  estimated: 'Scaled from the keyboard, seats and overhead views. Stone figure and highlights, deck cuts, piano placement, equipment and menu graphics are approximate. The study ends at the rear of the kiosk; outer galleries and lift are context.',
  camera: [-4.55, 1.69, 10.44], target: [-2.42, .52, 0]
};

export function draw(b, sign) {
  let seed = 113;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const {sin, cos, PI} = Math, iron = 'metal:#252931', brass = 'metal:#b79454', piano = '#101217';
  const oak = 'wood:#916041', cream = 'plaster:#f6e8d0', lamp = 'glow:#fff1cf', steel = 'metal:#a7a5a1';
  const box = (...args) => b.box(...args), q = (...args) => b.quad(...args);
  const panel = (m, a, c, h) => q(m, a, c, [c[0],c[1]+h,c[2]], [a[0],a[1]+h,a[2]]);
  const leaf = (x,y,z,h) => {
    const a=rand()*6.28, u=cos(a), v=sin(a), w=h*.22, l=rand()*h;
    q(['#37542c','#637936','#8f9b4c','#284938'][Math.floor(rand()*4)], [x,y,z],
      [x+u*l*.5+v*w,y+h*.68,z+v*l*.5-u*w],[x+u*l,y+h,z+v*l],[x+u*l*.5-v*w,y+h*.53,z+v*l*.5+u*w]);
  };
  // Large pale slabs; broken mineral trails in the stone, denser in the near field.
  box('stone:#917f65',0,-.17,0,30,.163,30);
  for(let i=-12;i<12;i++) for(let j=-10;j<10;j++)
    b.floor(['stone:#d8bd94','stone:#d5b990','stone:#dec5a1'][Math.floor(rand()*3)],i*1.25+.625,j*1.5+.75,1.246,1.496,0);
  for(let i=0;i<320;i++) {
    let x=i%4?rand()*7.8-8:rand()*16-10, z=i%4?4.7+rand()*6.2:1+rand()*8;
    const a=sin(x*1.7+z*.8)*1.8;
    for(let j=0;j<5;j++) {
      const u=.013+rand()**2*.088, v=u*(.23+rand()*.54), y=.001+j*.00025;
      q(['#ad895f','#988063','#4a392e','#b9ac97','#efdab6'][Math.floor(rand()*5)],
        [x-u,y,z],[x-u*.3,y,z-v],[x+u,y,z+v*.45],[x+u*.48,y,z+v]);
      x+=cos(a)*.075+rand()*.07; z+=sin(a)*.09+rand()*.08;
    }
  }
  for(let i=0;i<47;i++) b.floor(i%4?'#efdab7':'#fff3cd',rand()*16-11,rand()*8,.02+rand()*.04,.07+rand()*.34,.003);
  // Arc cut through longitudinal planks, with a slim dark riser and metal nosing.
  const edge = x => Math.max(2.1,.45+Math.sqrt(Math.max(0,23.52-x*x)));
  box('wood:#422f29',0,.002,0,10.8,.046,4.2);
  for(let i=0;i<60;i++) {
    const x=(i-30)*.18, r=x+.18, a=edge(x), c=edge(r);
    q(['wood:#835640','wood:#79523f','wood:#90604b','wood:#875842'][i*7%4],[x,.06,-2.1],[x,.06,a],[r,.06,c],[r,.06,-2.1]);
    panel('wood:#462c22',[x,0,a],[r,0,c],.047);
    panel(steel,[x,.047,a],[r,.047,c],.013);
  }
  // Outlying shop bays, soffits and the two curved fascias across the void.
  const arc=(a,r,y)=>[sin(a)*r,y,-cos(a)*r];
  for(let i=-32;i<32;i++) {
    const a=i/16, c=a+.0625;
    panel(cream,arc(a,12,9.3),arc(c,12,9.3),3.7);
    for(const y of [0,4.65]) {
      const band=(m,r,h,t)=>panel(m,arc(a,r,y+h),arc(c,r,y+h),t);
      band(i%5===0?'#29272a':i%3?'#ac8c6a':'#d7c7ae',13.5,0,4.65);
      band('glass:#a8bfce',13.42,.15,3.05);
      band(lamp,13.4,3.1,.052);
      q(cream,arc(a,9.1,y+3.68),arc(c,9.1,y+3.68),arc(c,13.55,y+3.68),arc(a,13.55,y+3.68));
      band(cream,9.1,3.68,.18);
      band('wood:#473127',9.1,3.86,.79);
      for(let j=0;j<4;j++) panel('wood:#86604a',arc(a+j/64,9.06,y+3.86),arc(a+j/64+.005,9.06,y+3.86),.79);
      if(i%2===0) band(lamp,9.08,3.825,.02);
      if(y) { band('glass:#bdd2d5',9.12,0,1.03); band(steel,9.12,1.03,.04); }
    }
    if(i%8===0) b.disc('stone:#d2b994',sin(a)*10.7,-cos(a)*10.7,0,.37,.37,9.3,12);
  }
  // Cylindrical glass lift just beside the timber island.
  const lift=-6.85;
  for(const s of [-1,1]) {
    box(cream,lift+s*.88,0,2.95,.13,10,.21);
    box(iron,lift+s*.54,0,2.82,.095,10,.14);
  }
  for(let i=1;i<5;i++) box(cream,lift,i*2.3,2.96,1.82,.12,.19);
  for(let i=-9;i<9;i++) {
    const cage=a=>[lift+sin(a)*.85,.19,3.04+cos(a)*.85];
    panel('glass:#77a7ae',cage(i*PI/18),cage((i+1)*PI/18),2.21);
    if(i%3===0) b.rod(steel,cage(i*PI/18),cage(i*PI/18).map((v,j)=>j===1?2.4:v),.027,.027,6);
  }
  b.disc(steel,lift,3.04,0,.87,.87,.19,20);
  b.lathe(steel,lift,3.04,2.4,[[.88,0],[.88,.14],[.25,.57],[.21,.64]],20);

  // Rectangular steel sections bent over the bar, longitudinal ties and trailing vines.
  const bow=(x,a,r)=>[x,2.04+cos(a)*r,sin(a)*r];
  for(const x of [-5.34,-1.78,1.78,5.34]) {
    if(Math.abs(x)>2) for(const s of [-1,1]) box(iron,x,0,s*2.04,.12,2.05,.12);
    for(let i=-9;i<9;i++) {
      const a=i*PI/18,c=a+PI/18;
      for(const r of [1.98,2.1]) q(iron,bow(x-.06,a,r),bow(x+.06,a,r),bow(x+.06,c,r),bow(x-.06,c,r));
      for(const u of [x-.06,x+.06]) q(iron,bow(u,a,1.98),bow(u,c,1.98),bow(u,c,2.1),bow(u,a,2.1));
    }
  }
  for(let i=-4;i<=4;i++) box(iron,0,2+cos(i*PI/8)*2.04,sin(i*PI/8)*2.04,10.75,.084,.085);
  for(let i=0;i<110;i++) {
    const x=i*.096-5.22, h=.1+rand()**2*.65;
    panel('#203b25',[x,3.5-h,1.51],[x+.075,3.5-h,1.52],h+.08);
    for(let j=0;j<8;j++) leaf(x+rand()*.1,3.53-rand()*h,1.53+rand()*.09,.08+rand()*.16);
  }
  box(iron,0,2.91,1.22,10.42,.065,.09);
  for(let i=-3;i<=3;i++) {
    const x=i*1.45;
    box('#10151f',x,2.18,1.22,1.414,.69,.08);
    box(iron,x,2.87,1.21,.04,.79,.04);
    for(let j=-2;j<=2;j++) {
      const u=x+j*.27, h=2.45+rand()*.11;
      q(['#cf793a','#a94331','#c5a475','#66a4b8'][Math.floor(rand()*4)],
        [u-.05,2.32,1.27],[u+.05,2.32,1.27],[u+.079,h,1.27],[u-.079,h,1.27]);
      panel('#ebddbf',[u-.085,h,1.27],[u+.085,h,1.27],.025);
      for(const y of [2.26,2.68,2.74]) panel(y===2.26?lamp:'#8194bb',[u-.09,y,1.27],[u+rand()*.09,y,1.27],.021);
    }
  }
  box(cream,0,.06,-.55,10.44,1.55,.14);
  box('wood:#453832',0,.06,-.14,10.25,.88,.72);
  box(steel,0,.94,-.14,10.4,.07,.8);
  for(let i=0;i<21;i++) {
    const x=(i%7)*.18-.54+(Math.floor(i/7)-1)*2.55;
    b.lathe(['#734534','#667347','#b9986d'][i%3],x,-.32,1.01,[[.058,0],[.058,.18],[.028,.23],[.028,.3]],5);
  }
  // Folded red counter, translucent display boxes and espresso equipment.
  for(const s of [-1,1]) {
    const p=(x,z,y)=>[x*s,y,z], corners=[[0,2.96],[1.24,2.96],[3.36,1.58],[4.92,1.58]];
    for(let i=1;i<4;i++) {
      const [x,z]=corners[i-1],[u,v]=corners[i];
      for(const [m,y,h] of [[iron,.06,.12],['#951832',.18,.79],['glow:#ff4858',.97,.048],['stone:#fff6e2',1.018,.1]])
        panel(m,p(x,z,y),p(u,v,y),h);
      q('stone:#fff7e9',p(x,z,1.118),p(u,v,1.118),p(u,v-.74,1.118),p(x,z-.74,1.118));
      panel('#652731',p(x,z-.74,.06),p(u,v-.74,.06),1.058);
    }
    panel('#652731',p(4.92,1.58,.06),p(4.92,.84,.06),1.058);
    box('glass:#b9dbe0',s*1.63,1.12,2.09,1,.46,.54);
    for(const y of [1.14,1.35,1.57]) box(steel,s*1.63,y,2.09,1.01,.026,.55);
    for(let i=0;i<5;i++) for(const y of [1.17,1.37]) b.disc(i%2?'#e4be7a':'#7c3d24',s*(1.24+i*.19),2.22,y,.078,.073,.08,7);
    box(steel,s*3.59,1.12,1.16,.9,.42,.46);
    box(iron,s*3.59,1.18,1.4,.76,.22,.025);
    for(let j=-1;j<2;j++) b.disc(cream,s*3.59+j*.16,1.19,1.54,.063,.063,.116,8);
  }
  sign(0,.745,2.973,2.32,.42,'','COFFEESHOP','transparent','#fffaf0');

  // Wraparound tub backs, splayed feet and pedestal tables.
  function table(x,z,y,a) {
    b.disc(y?'wood:#654737':'stone:#c1a37c',x,z,y+.004,.56,.45,.002,9);
    b.disc(iron,x,z,y+.007,.21,.21,.034,12);
    b.disc(iron,x,z,y+.04,.05,.05,.65,8);
    b.disc(oak,x,z,y+.69,.39,.39,.055,16);
    box('#3c2721',x,y+.745,z,.18,.16,.052);
    for(const s of [-1,1]) {
      const t=a+s*PI/2, u=x+.64*sin(t), v=z+.64*cos(t);
      const pt=(w,d,h)=>[u+cos(t)*w+sin(t)*d,y+h,v-sin(t)*w+cos(t)*d];
      for(const w of [-.16,.16]) for(const d of [-.14,.14]) b.rod(oak,pt(w*1.28,d*1.3,0),pt(w,d,.39),.022,.033,4);
      b.disc('fabric:#c59863',u,v,y+.365,.282,.282,.1,10);
      for(let j=-4;j<4;j++) {
        const rim=(k,r,h)=>pt(r*sin(k*.45),r*cos(k*.45),h+.14*cos(k*.45));
        for(const r of [.246,.32]) q(r===.32?'fabric:#c29766':'fabric:#ad804c',pt(r*sin(j*.45),r*cos(j*.45),.39),
          pt(r*sin((j+1)*.45),r*cos((j+1)*.45),.39),rim(j+1,r,.68),rim(j,r,.68));
        q('fabric:#e1b883',rim(j,.246,.68),rim(j,.32,.68),rim(j+1,.32,.68),rim(j+1,.246,.68));
        if(j===-4||j===3) {
          const k=j===3?4:-4;
          q('fabric:#bf905b',rim(k,.246,.68),rim(k,.32,.68),rim(k,.32,.42),rim(k,.246,.42));
        }
      }
    }
  }
  for(const i of [-1,0,1]) table(i*2.77,i?3.43:4.39,.06,i*.49);
  for(const [x,z,a] of [[-2.08,7.66,-.83],[-6.36,5.28,.68],[5.3,3.3,.62],[1.74,6.45,.38]]) table(x,z,0,a);
  for(const [x,z] of [[-1.6,6.32],[-6.73,4.21],[1.65,5.15],[4.79,4.8]]) {
    box('wood:#694629',x,.005,z,1.64,.58,.41);
    box(oak,x,.585,z,1.68,.045,.45);
    box('#392c20',x,.63,z,1.59,.01,.37);
    for(let j=0;j<90;j++) leaf(x+rand()*1.55-.775,.64,z+rand()*.34-.17,.13+rand()*.18);
  }

  // Closed grand: curved tail, keybed, 52 naturals and 36 raised accidentals.
  const X=-4.88,Z=7.59, tail=[[-.75,0],[-.75,-1.51],[-.69,-1.71],[-.54,-1.83],[-.24,-1.86],[-.05,-1.79],[.13,-1.43],[.19,-1.15],[.4,-.92],[.67,-.79],[.75,-.62],[.75,0]];
  b.disc('stone:#b89b72',X,Z-.59,.004,.86,1.04,.003,16);
  const p=(n,h)=>[X+tail[n][0],h,Z+tail[n][1]];
  for(let i=1;i<tail.length;i++) {
    panel(piano,p(i-1,.64),p(i,.64),.33);
    panel('metal:#2c3038',p(i-1,.97),p(i,.97),.03);
  }
  for(const h of [.64,1]) for(const ids of [[1,2,3,4],[1,4,5,6],[0,1,6,7],[0,7,8,9],[0,9,10,11]])
    q('metal:#1a2028',...ids.map(n=>p(n,h)));
  box(piano,X,.64,Z+.103,1.5,.075,.22);
  box(piano,X,.715,Z-.024,1.5,.285,.056);
  for(const s of [-1,1]) box(piano,X+s*.681,.712,Z+.092,.135,.12,.22);
  for(let i=0;i<52;i++) {
    const x=X+(i-25.5)*.0235;
    box('#f6ecd6',x,.715,Z+.102,.0225,.024,.181);
    if(i<51 && ![1,4].includes(i%7)) box('#08080c',x+.01175,.739,Z+.067,.013,.017,.114);
  }
  for(const [x,z] of [[-.66,.03],[.66,.03],[-.41,-1.6]]) {
    b.disc(brass,X+x,Z+z,0,.041,.041,.055,8);
    b.lathe(piano,X+x,Z+z,.055,[[.043,0],[.033,.12],[.058,.48],[.08,.54],[.08,.598]],8);
  }
  for(const s of [-1,1]) box(piano,X+s*.076,.115,Z-.12,.039,.54,.055);
  box(piano,X,.072,Z-.112,.23,.055,.1);
  for(let i=-1;i<2;i++) box(brass,X+i*.055,.08,Z-.035,.034,.022,.14);
  b.lathe('glass:#81a6a2',X-.12,Z-.35,1,[[.09,0],[.104,.14],[.073,.22],[.08,.265]],12);
  for(let i=0;i<20;i++) {
    const x=X-.12+rand()*.36-.18,z=Z-.35+rand()*.28-.14,h=1.29+rand()*.18;
    b.rod('#476234',[X-.12,1.025,Z-.35],[x,h,z],.005,.004,4);
    leaf(x,h-.16,z,.13);
    b.disc(i%2?'#f7ca46':'#ffe681',x,z,h,.038,.041,.033,5);
  }
}
