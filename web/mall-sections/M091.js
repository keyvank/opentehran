// Karnaval, Milad Noor Shopping Center Tehran (archive watermarked miladenoor.ir).
// Aerial: سید محمود جوادی, Panoramio 60141993 / Commons M54179452, 6 October 2011.
export const section = {
  title: 'Milad Noor · green mirror wall and fluted corner',
  fa: 'نمای شیشه‌ای سبز و برجک‌های میلاد نور',
  photos: [
    'https://media.karnaval.ir/uploads/2019/03/PsuAktr5jGZdrC9u-1551866706111.jpg',
    'https://media.karnaval.ir/uploads/2019/03/مجتمع-تجاری-میلاد-نور-2.jpeg',
    'https://commons.wikimedia.org/wiki/File:مجتمع_تجاری_میلاد_نور_از_برج_میلاد_-_panoramio.jpg'
  ],
  observed: 'Fine green panel grid, paired two-tier window strips, tall gold MILAD on the fold and oversized Persian lettering. Three rounded glass shafts alternate with angled returns above the dark shop band. Flagpoles, globe lamps and a green-and-white curb line the approach.',
  estimated: 'Pane pitch scaled from the doors; the folded plan, tower radii, rooftop equipment and boulevard spacing are approximate. Reflections are tinted facets. The back is closed schematically; shop displays and temporary sale decorations are abbreviated.',
  camera: [51,3.4,59], target: [1,23.1,0]
};

// Raised channel strokes in the two different lettering planes. Coordinates follow
// the long horizontal ligature, square counters and short descenders of this sign.
function lettering(b) {
  const face='#ffcf80', edge='metal:#a36c32', dark='#152d29';
  const front=(u,v,d)=>[-27.84+.0443*u,39.12-.041*v,26+d];
  const fold=(u,v,d)=>[-29.92+(u+d)*Math.SQRT1_2,34.2-v,28.08+(d-u)*Math.SQRT1_2];
  function stroke(map,points,r,round=false) {
    const directions=points.slice(1).map(([x,y],i)=>Math.atan2(y-points[i][1],x-points[i][0]));
    const strip=points.map(([x,y],i)=>{
      const a=directions[i-1]??directions[0], c=directions[i]??a;
      const k=r/(1+Math.cos(c-a)), dx=k*(Math.sin(a)+Math.sin(c)), dy=k*(Math.cos(a)+Math.cos(c));
      return [[x-dx,y+dy],[x+dx,y-dy]];
    });
    for(let i=1;i<strip.length;i++){
      const [a,d]=strip[i-1], [c,e]=strip[i];
      const panel=h=>[a,c,e,d].map(p=>map(...p,h));
      const top=panel(.36), base=panel(.08);
      b.quad(dark,...base.map(([x,y,z])=>[x-.06,y-.18,z]));
      b.quad(face,...top);
      for(const j of [0,2]) b.quad(edge,base[j],base[j+1],top[j+1],top[j]);
      if(i===1) b.quad(edge,base[0],top[0],top[3],base[3]);
      if(i===strip.length-1) b.quad(edge,base[1],top[1],top[2],base[2]);
    }
    if(round) for(const p of [points[0],points[points.length-1]])
      b.rod(face,map(...p,.09),map(...p,.365),r*.043,r*.043,12);
  }
  const line=(...p)=>stroke(front,p,13,true);
  line([132,282],[168,282],[178,285],[184,294],[184,320],[181,330],[173,336],[133,336]);
  line([237,246],[237,322],[242,332],[251,336],[278,336],[287,332],[292,323],[292,246]);
  line([296,336],[603,336],[614,332],[620,322],[620,279]);
  line([624,336],[677,336],[689,332],[697,322],[697,298],[701,286],[711,281],[735,281],[745,285],[750,296],[750,321],[745,332],[734,336],[711,336],[701,331],[697,320]);
  line([348,475],[348,558],[344,569],[335,575],[323,575]);
  line([401,575],[434,575],[444,571],[449,560],[449,493],[445,483],[433,478],[409,478],[399,482],[395,493],[395,516],[399,526],[410,532],[507,532],[518,528],[525,518],[525,474]);
  for(const [u,v] of [[598,386],[649,386],[498,423]]){
    const [x,y,z]=front(u,v,.21);
    b.box(edge,x,y-.56,z,1.14,1.12,.28);
    b.box(face,x,y-.52,z+.15,1.08,1.04,.04);
  }
  const latin=(row,...p)=>stroke(fold,p.map(([x,y])=>[x,y+row*4.48]),.45);
  latin(0,[-1.27,3.2],[-1.27,.45],[-1,.45],[0,2.52],[1,.45],[1.27,.45],[1.27,3.2]);
  latin(1,[0,0],[0,3.25]); latin(2,[-1.05,0],[-1.05,2.8],[1.3,2.8]);
  latin(3,[-1.28,3.18],[-.35,.45],[.35,.45],[1.28,3.18]); latin(3,[-.84,2],[.84,2]);
  latin(4,[-1.1,2.8],[-1.1,.45],[.45,.45],[1.13,.91],[1.13,2.34],[.45,2.8],[-1.55,2.8]);
}

export function draw(b,sign) {
  const frame='metal:#142526', stone='stone:#292829', silver='metal:#b0b7ad', slab='stone:#d5cfc4';
  const box=(...a)=>b.box(...a), trim='metal:#875949', sill=5.2, pitch=1.06, roof=sill+31*pitch;
  const emerald=['#1b3938','#224947','#285653','#2b5d59','#30655f','#326963','#376d67','#397269','#407670'];
  const mint=['#27443e','#30504a','#426458','#56766c','#608175','#6c8c7d','#789b8c','#85aa9d','#94baae'];
  // Follow the actual folds in plan. Set each mirror forward of the black gasket bed.
  let x=-32,z=30.16;
  function wall(X,Z,n,rows,kind,glint=0) {
    const dx=X-x,dz=Z-z,len=Math.hypot(dx,dz), h=sill+rows*pitch;
    const pt=(t,y,d=0)=>[x+dx*t-d*dz/len,y,z+dz*t+d*dx/len];
    const panel=(m,l,r,y,H,d)=>b.quad(m,pt(l,y,d),pt(r,y,d),pt(r,y+H,d),pt(l,y+H,d));
    panel(frame,0,1,0,h,0);
    panel(trim,0,1,h-.04,.115,.07);
    b.quad('concrete:#a49c90',pt(0,roof),pt(1,roof),[X*.06,roof,Z*.06],[x*.06,roof,z*.06]);
    if(kind==='back') {
      panel('metal:#2c5753',0,1,sill,roof-sill-.1,.04);
      for(let i=1;i<n;i++) panel(frame,i/n,(i+.05)/n,sill,roof-sill,.065);
      for(let j=1;j<31;j++) panel(frame,0,1,sill+j*pitch,.045,.07);
    } else for(let i=0;i<n;i++){
      const l=(i+.026)/n,r=(i+.974)/n;
      panel(stone,l,r,.1,sill-.1,.045);
      panel(i%4===0?'#423e31':'#161d1f',l+.022/n,r-.022/n,1.44,2.87,.063);
      panel(silver,l,r,4.27,.055,.075);
      if(i%4===1) panel('glow:#f5d399',l+.1/n,r-.1/n,3.94,.085,.08);
      for(let j=0;j<rows;j++){
        const ribbon=(kind==='front'&&((i>=2&&i<16)||(i>=19&&i<33)))||
          (kind==='side'&&i>=8&&i<13);
        const y=sill+j*pitch;
        if(ribbon&&(j===26||j===27||j===28)){
          if(j!==27) panel(i%6===0?'#72969d':'#b0c9cd',l+.045/n,r-.045/n,y+(j===26?.09:-.49),1.46,.025);
        } else if(kind!=='seam'&&!(j===26&&((kind==='door'&&i===5)||(kind==='side'&&(i===4||i===6))))){
          const wave=.5*Math.sin(i*1.6+j*.11)+.53*Math.cos(i*.51-j*.18);
          const tint=Math.round(3.6+j*.105+wave+glint-Math.max(0,5-j)*.72);
          panel('metal:'+(kind==='bright'?mint:emerald)[Math.max(0,Math.min(8,tint))],l,r,y+.026,pitch-.052,.052);
        }
      }
    }
    if(kind==='bright'&&n===4)
      b.quad(trim,pt(0,h),pt(1,h),pt(1,h,-.33),pt(0,h,-.33));
    x=X;z=Z;
  }
  wall(-27.84,26,5,31,'fold',-2);
  wall(12.76,26,35,32,'front');
  wall(20.88,26,7,31,'corner');
  wall(20.88,16.72,8,31,'return',-1);
  for(let i=0;i<3;i++){
    const cx=x,cz=z-3.52;
    wall(cx,cz+2.4,1,31,'seam');
    const count=i===2?9:6;
    for(let k=1;k<=count;k++){
      const a=k*Math.PI/9;
      wall(cx+2.4*Math.sin(a),cz+2.4*Math.cos(a),1,32,'bright',[-2,1,2,0,-1,-2,-1,-3,-4][k-1]);
    }
    b.disc(trim,cx,cz,roof+pitch,2.41,2.41,.09,18);
    if(i===2) break;
    wall(cx+5.12,cz-4.6,4,32,'bright');
    wall(x,z-(i===0?9.28:16.24),i===0?8:14,31,i===0?'door':'side',-2);
  }
  wall(-32,z,54,31,'back'); wall(-32,30.16,52,31,'back');
  box('concrete:#aaa195',0,roof-.18,0,5,.18,5);
  box('concrete:#a19383',-7.54,roof,20.94,40.58,pitch,10.05);
  for(let i=0;i<5;i++){
    const u=-20+6.6*i;
    box(frame,u,roof+pitch,19,5.9,.4,4);
    box(silver,u,roof+pitch+.4,19,5.3,1.55,3.7);
    for(let j=0;j<5;j++) box(frame,u,roof+pitch+.57+j*.27,20.86,4.9,.075,.08);
  }
  box('metal:#438976',-6,roof+3.46,15,28,.26,13);
  for(const u of [-19,7]) for(const v of [10,20]) box(silver,u,roof,v,.15,3.46,.15);
  lettering(b);

  // Black retail plinth, glazed doors, sign over the stair and the red-framed screen.
  box(stone,-5,0,27.7,53,1.16,3.6);
  box(slab,-5,1.16,27.7,53,.12,3.7);
  box(stone,11.3,4.33,26.8,18.9,1.9,1.58);
  sign(11.3,5.26,27.63,7.4,1.26,'مجتمع تجاری میلاد نور','','transparent','#f7c677');
  box(slab,26.77,0,3.96,2,1.28,9.28);
  for(let i=0;i<8;i++){
    box(slab,27.94+i*.34,0,3.96,.34,1.28-.16*i,9);
    box(silver,26.16,1.28,.6+i*.96,.14,2.52,.045);
  }
  box('glass:#6c9797',26.14,1.28,3.96,.065,2.5,6.8);
  box(stone,26.25,1.28,3.96,.5,3.9,.69);
  box('#9e3232',26.23,3.78,3.96,.22,.91,7.5);
  sign(26.37,4.24,3.96,6.9,.86,'حراج آدیداس','','transparent','#fff1dc',Math.PI/2);
  sign(26.16,6.39,3.96,4.3,1.05,'مجتمع تجاری میلاد نور','','transparent','#fff1d2',Math.PI/2);
  box('metal:#b7484c',26.15,7.88,1.69,.25,4.7,4.48);
  box('#5a3031',26.29,8.15,1.69,.06,4.24,4.05);
  for(let i=0;i<13;i++) box('glow:#dd7251',26.34,8.3,3.5-i*.3,.05,2.65+Math.sin(i*.8),.16);

  b.floor('concrete:#656563',0,0,140,140,0);
  box('concrete:#b1aba0',0,0,0,69,.13,61);
  b.floor('#777269',-5,29.86,53,.62,.135);
  b.floor('#5e5a56',22,21,.66,10,.135);
  for(let i=0;i<14;i++){
    const u=-30+i*3.9;
    b.rod(frame,[u,1.26,29.3],[u,3.32,29.3],.044);
    b.ball('glow:#fff3d4',u,3.46,29.3,.19,.19,.19,7);
    if(i<13) b.rod(silver,[u,2.24,29.3],[u+3.9,2.24,29.3],.047);
  }
  boulevard(b,box,silver);
}

function boulevard(b,box,silver) {
  const rail='metal:#20534b';
  box('#4f5734',0,0,35.35,85,.17,2.1);
  for(let i=0;i<64;i++) box(i%2?'#e1e2d6':'#287359',i*1.4-44,.01,36.4,1.39,.23,.26);
  for(let i=0;i<156;i++){
    const x=i*.49-39;
    b.quad(rail,[x,.16,35.8],[x+.048,.16,35.8],[x+.048,1.35,35.8],[x,1.35,35.8]);
    if(i%8===0) box('metal:#c09f51',x,.18,35.8,.12,1.19,.12);
  }
  for(const y of [.42,1.22]) box(rail,-1,y,35.8,76,.06,.065);
  for(const x of [-22,-17,13,19,33]){
    b.rod('wood:#544539',[x,0,34.9],[x,4.4,34.9],.19,.09,6);
    for(let i=0;i<4;i++) b.ball(i===3?'#3c563d':'#283e31',x+.81*Math.cos(i*2),3.27+.54*i,34.9+Math.sin(i*2),1.15,1.28,1.12,7);
    b.disc('#313628',x,34.9,.18,1.86,.84,.025,9);
  }
  b.rod(rail,[28,0,34],[28,14,34],.16,.085,8);
  for(const s of [-1,1]){
    b.rod(rail,[28,14,34],[28+1.6*s,14.4,34],.074);
    b.ball(silver,28+1.6*s,14.39,34,.5,.16,.22,7);
    b.ball('glow:#fff3dc',28+1.6*s,14.33,34,.42,.13,.2,7);
  }
  for(const [u,v,height] of [[-22,37,34],[22.8,37,21],[34.5,30,18.3]]){
    b.rod(silver,[u,0,v],[u,height,v],.14,.064,9);
    b.ball(silver,u,height,v,.12);
    const cloth=(t,y)=>[u+2.9*t,height+y-24-.83*t+.15*Math.sin(t*7),v+.31*Math.sin(t*5.5)+.011*(y-18)];
    for(let i=0;i<8;i++) for(let j=0;j<3;j++){
      const a=i/8,c=(i+1)/8,y=23.54-3.74*j;
      b.quad(['fabric:#158351','fabric:#faf6ec','fabric:#d83232'][j],cloth(a,y),cloth(c,y),cloth(c,y-3.74),cloth(a,y-3.74));
    }
    // Narrow central sword and four crescents on the white stripe.
    const mark=(x,y)=>{
      const t=.5+x/2.9,[X,Y,Z]=cloth(t,17.93+y);
      return [X,Y,Z+.055];
    };
    const red='fabric:#bc242d';
    b.quad(red,mark(-.065,.8),mark(.065,.8),mark(.05,-.86),mark(-.05,-.86));
    for(const s of [-1,1]) for(const r of [.49,.77]) for(let i=0;i<6;i++){
      const pt=(j,d)=>mark(s*(.055+(r+d)*Math.sin(j*.47)),.76*Math.cos(j*.47));
      b.quad(red,pt(i,0),pt(i,.105),pt(i+1,.105),pt(i+1,0));
    }
  }
}
