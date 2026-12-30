export const section = {
  title: 'B1 gallery · Original and SPESH, units 10 and 9',
  fa: 'راهروی طبقهٔ منفی یک کوروش مال، اورجینال و اسپش',
  photos: [
    'https://www.kouroshmall.com/uploads/shop/666_1779092188.jpg',
    'https://www.kouroshmall.com/uploads/shop/1_1791451341.jpg'
  ],
  observed: 'Kourosh Mall directory, shops 315 and 603. Pink script and red outline tubes on separate black panels, shared steel jamb, right-hand doors, three planted boxes and a lens stand at Original; a plaid mannequin between two tiers of trainers at SPESH. The cosmetics shelves are also visible at the left of the SPESH photograph.',
  estimated: 'Scaled from the door openings. Shop depths, cabinet spacing and ceiling returns are approximate; packages, garment prints and rock relief are simplified. Only the visible edge of the next display is included.',
  camera: [-.74, 1.64, 4.02], target: [-.075, 1.55, 0]
};

// Tube bends in the two different lettering styles of the photographed fascias.
function neon(b) {
  function stroke(x, scale, points, ink = 'glow:#ff1269') {
    const top = x>0 ? 3.097 : 3.21;
    const p = i => [x + points[i]*scale, top - points[i+1]*scale, .083];
    for (let i=2;i<points.length;i+=2) {
      const a=p(i-2), c=p(i), dx=c[0]-a[0], dy=c[1]-a[1], r=.015/Math.hypot(dx,dy);
      const edge=(q,s)=>[q[0]+s*dy*r,q[1]-s*dx*r,.07];
      b.quad('#481324',edge(a,1),edge(c,1),edge(c,-1),edge(a,-1));
      b.rod(ink,a,c,.006,.006,4);
    }
  }
  for (const path of [
    [55,5,55.6,12,55.4,19,54,26,52,32,49,37,44,41.5,39,45,33,47,25,48.6,19,48.6,13,47.5,9,45.5,7,42.5,6.4,39,7.3,35,10,32,16,28,21,25.8,25,25.3,29,25.5],
    [65,14.6,61,19.5,58,25,57,29,57.5,33,59,35,61,35.8,64,35,68.8,31.5],
    [71,23.5,69.5,27,68.8,31,69.4,33.6,71,35,74,35.2,76.4,34,79,31.5],
    [81,23.5,79.2,28,79,31.5,80,34.4,82.4,35.8,86,35.3,93,32.5,99,29,102.8,26],
    [85.3,28,88,24,90.4,21.8,92,21.4,94.5,22.5,99,28.5], [71,10,71.5,11.3,70.6,12.5],
    [71,50.7,80,48.6], [87.6,47,88.4,48.3,87.6,49.5], [112.5,24,105,34.5,97,45.3,90,52.7],
    [119.5,36,116.5,34.8,115.5,32.4,116.1,30,118.6,26.8,121,24.9,123,24.8,124,26.4,123.4,29.3,119.5,36,114.3,43.2,108,49.6],
    [129.6,10,129,24,127.6,37]
  ]) stroke(-2.218,.0085,path);
  const s=[18.8,8.5,17.4,9.5,15,9,13,7,10,6.8,8,7.5,8,9,9,10,16,12,19,14,20,17,19,20,16,22,12,22.7,8,22,5,20,3.5,17,4.5,16,7,16,9,19,12,19.5,15,18,15,16,13,15,8,14,5.5,12,4,9,5,6,8,4,12,3.5,16,4.5,18.5,6.5,18.8,8.5];
  for(const [offset,path] of [[0,s],[56,s],[0,[23,4,33,4,36,5,38,7,38.5,10,37,13,34,15,27,15,27,22,23,22,23,4]],
    [0,[27,7,32,7,34,8,34,10,32,12,27,12,27,7]],[0,[42,4,57,4,57,7,46,7,46,11,56,11,56,14,46,14,46,19,57,19,57,22,42,22,42,4]],
    [0,[79,4,83,4,83,11,91,11,91,4,95,4,95,22,91,22,91,14,83,14,83,22,79,22,79,4]]])
    stroke(1.075+offset*.01,.01,path,'glow:#ff2649');
}

export function draw(b,sign) {
  const box=(...a)=>b.box(...a), silver='metal:#b3ada4', edge='metal:#e4e3db', dark='metal:#242329',
    cream='plaster:#ebe6e0', oak='wood:#b49975', glass='glass:#b9dbe1', lamp='glow:#fff7d9';
  // Gallery paving, recessed ceiling and stainless storefront system.
  box('stone:#b2a598',0,-.12,.6,10,.113,8.4);
  for(let i=-6;i<6;i++) for(let j=0;j<6;j++)
    b.floor((i+j)%3?'stone:#dfd3bf':'stone:#e6daca',(i+.5)*.8,(j+.5)*.8,.797,.797,0);
  box(cream,0,3.45,.8,10,.16,8.2); box(cream,0,3.36,2.5,10,.1,4.35);
  for(let x=-3.1;x<4.8;x+=1.5) {
    box(silver,x,3.35,.72,.26,.011,.26); box(lamp,x,3.347,.72,.21,.005,.21);
  }
  for(const x of [-3.24,0,3.24]) {
    box('stone:#4a4543',x,0,-1.65,.13,2.5,3.28);
    box(silver,x,0,.005,.16,2.48,.105);
    for(const k of [-1,1]) box(k>0?edge:dark,x+.077*k,0,.061,.006,2.44,.008);
    box(dark,x,1.9,.064,.115,.064,.008); box(edge,x,1.913,.07,.092,.025,.006);
  }
  for(const x of [-1.62,1.62]) {
    const shop=x<0, door=x+1.505, sill=x-.5;
    box(shop?'tile:#e5dfd9':'tile:#423b3c',x,-.06,-1.65,3.1,.06,3.3);
    box(shop?oak:'stone:#363235',x,0,-3.28,3.1,2.48,.1);
    box(shop?cream:'#494547',x,2.44,-1.66,3.12,.08,3.3);
    box(cream,x,2.54,-.16,3.24,.91,.39); box(silver,x,2.44,0,3.24,.11,.12);
    box(edge,x,2.545,.062,3.24,.008,.01); box('#100e14',x,2.73,.049,2.81,.475,.031);
    for(const i of [-1,1]) for(const j of [-1,1]) box(silver,x+1.37*i,2.961+j*.196,.066,.012,.012,.006);
    if(!shop) box('stone:#635e5b',sill,0,-.483,2.08,.092,.895);
    box(silver,sill,0,-.005,2.08,.092,.08);
    b.quad(glass,[sill-1.04,.092,.015],[sill+1.04,.092,.015],[sill+1.04,2.44,.015],[sill-1.04,2.44,.015]);
    box('metal:#859899',sill+1.04,.09,.015,.008,2.35,.012);
    b.floor('#91877d',sill,.069,2.12,.068,.002); b.floor(silver,x+1.045,.014,.99,.065,.003);
    b.quad(glass,[door,.015,0],[door,.015,-.967],[door,2.437,-.967],[door,2.437,0]);
    for(const y of [.015,2.406]) box(silver,door,y,-.066,.04,.027,.136);
    for(const y of [.98,1.22]) box(edge,door,y,-.855,.128,.018,.018);
    for(const dx of [-.064,.064]) b.rod(silver,[door+dx,.92,-.855],[door+dx,1.29,-.855],.013);
    box(dark,x-1.41,2.32,0,.114,.112,.025); sign(x-1.41,2.375,.017,.1,.074,'',shop?'10':'9','transparent','#f7f3e7');
    box(dark,x-.5,2.41,-.196,1.96,.03,.046);
    for(let i=0;i<5;i++){
      const u=x-1.24+i*.365, p=[u+.045,2.258,-.275];
      b.rod(dark,[u,2.42,-.19],p,.036,.049,8); b.disc(lamp,p[0],p[2],2.248,.04,.04,.014,8);
      b.disc(lamp,u,-.92,2.428,.052,.052,.015,10);
    }
    box(silver,x+.92,2.42,-.27,.91,.025,.38);
    for(let j=0;j<8;j++) b.floor('#665f5d',x+.92,-.42+.04*j,.84,.014,2.417);
  }
  neon(b);

  // Original: three back bays plus returns; ranks of cosmetic cartons and aerosols.
  const colors=['#8861a3','#f1e8db','#eaedf1','#e0e6f7','#e8afbd','#3c5aa4','#25223b','#47a799','#dd7335','#862637'];
  function shelves(x,z,side,rows,n) {
    const w=side?2.36:.942, wood=side?oak:'wood:#554236';
    const part=(k,u,v,y,a,h,d)=>side ? box(k,x+side*v,y,z+side*u,d,h,a) : box(k,x+u,y,z+v,a,h,d);
    const pack=(k,u,v,y,a,h)=>{
      const p=(s,t)=>side ? [x+side*v,y+t,z+side*(u+s)] : [x+u+s,y+t,z+v];
      b.quad(k,p(-a/2,0),p(a/2,0),p(a/2,h),p(-a/2,h));
    };
    part('#302629',0,0,0,w,2.44,.045);
    for(const k of [-1,1]) part(wood,k*w*.49,.14,0,.033,2.44,.28);
    for(let i=0;i<rows;i++) {
      const y=.115+2.29*i/rows;
      part(wood,0,.135,y-.03,w,.03,.28);
      part('#c0ab8e',0,.276,y-.026,w,.011,.01);
      for(let j=0;j<n;j++){
        const seed=i*17+Math.floor(j/3)*7, u=(j-(n-1)/2)*(w-.064)/n, a=(w-.064)/n-.006;
        const h=(.61+(seed%5)*.052)*2.29/rows, k=colors[x>-1.2 && !side ? 1+seed%4 : (seed+i*i)%10];
        if(j%3===0) {
          const span=Math.min(n-j,3);
          part('#433638',u+(span-1)*(a+.006)/2,.172,y,span*(a+.006)-.006,h-.003,.137);
        }
        pack(k,u,.245,y,a,h);
        pack(colors[(seed+5)%10],u,.249,y+h*.54,a*.78,h*.16);
        if(!side && x<-2.2) pack(i%2?edge:'#ce3748',u,.236,y+h,a*.68,.026);
      }
    }
  }
  shelves(-2.585,-3.19,0,9,12); shelves(-1.62,-3.19,0,11,13); shelves(-.655,-3.19,0,9,11);
  shelves(-3.13,-1.51,1,9,22); shelves(-.11,-2.16,-1,9,21);
  for(const x of [-2.875,-.365]) box('glow:#fff3dc',x,.13,x<-2?-.302:-.956,.024,2.24,.018);
  b.floor('#a69987',-1.53,-1.238,1.31,.63,.002);
  box(oak,-1.53,.036,-1.24,1.28,.27,.54); box('#2c2327',-1.53,.306,-1.42,1.28,.83,.09);
  for(const x of [-2.15,-.91]) box(oak,x,.3,-1.24,.049,.85,.53);
  for(let i=0;i<4;i++) {
    box(silver,-1.53,.301+i*.209,-1.22,1.22,.014,.5);
    box('#312934',-1.53,.316+i*.209,-1.066,1.19,.163,.096);
    for(let j=0;j<18;j++) {
      const x=-2.084+j*.065, y=.323+i*.209;
      b.quad(colors[(j+3*i)%10],[x-.027,y,-1.014],[x+.027,y,-1.014],[x+.027,y+.148,-1.014],[x-.027,y+.148,-1.014]);
    }
  }
  box(glass,-1.53,.3,-.974,1.19,.84,.009); box(glass,-1.53,1.139,-1.236,1.3,.018,.55);
  box('#3047a6',-1.296,1.154,-1.154,.34,.303,.025);
  sign(-1.296,1.344,-1.134,.31,.095,'','digipay','transparent','#ffffff');
  // Sloping lens sampler and the three square wooden planters in the window.
  box(oak,-2.015,0,-.358,.47,1.01,.35);
  b.quad('#dbd5cc',[-2.15,.095,-.102],[-1.88,.095,-.102],[-1.813,.98,-.161],[-2.217,.98,-.161]);
  sign(-2.015,.808,-.125,.34,.09,'','Royal Vision','transparent','#4f3138');
  const ramp=(k,x,y,w,h,d)=>b.quad(k,[x-w/2,y,-d],[x+w/2,y,-d],[x+w/2,y+h,-d-h*.41],[x-w/2,y+h,-d-h*.41]);
  ramp('#ffb8a9',-2.015,.977,.47,.548,.123); ramp('#3f303a',-2.015,1.218,.403,.277,.213);
  for(let i=0;i<6;i++) for(let j=0;j<7;j++) ramp((j+i)%2?'#f7e3c9':'#dae7ef',-2.185+.057*j,1.228+i*.043,.049,.033,.212+.01763*i);
  ramp('#ffeadc',-2.015,1,.405,.207,.124);
  for(const x of [-2.112,-1.918]) {
    b.ball('#b66e71',x,1.128,-.171,.077,.037,.012,8);
    b.ball('#fcf3ed',x,1.117,-.165,.061,.023,.013,8);
    b.ball('#473535',x,1.12,-.15,.022,.023,.008,8);
  }
  for(const x of [-2.59,-1.612,-1.304]) {
    box('wood:#b88841',x,0,-.226,.288,.205,.28); b.floor('#453326',x,-.226,.265,.26,.206);
    for(let i=0;i<11;i++){
      const dx=Math.cos(i*2.4), dz=Math.sin(i*2.4), a=[x+dx*.045,.2,-.226+dz*.06], v=x+dx*.133;
      const c=[v,.46,-.226+.11*dz], t=[x+dx*.19,.68+.071*(i%4),c[2]+dz*.02];
      b.quad(i%2?'#4b7621':'#2e512c',a,[v-.05,c[1],c[2]],t,[v+.028,c[1],c[2]]);
      b.quad('#c0bc39',a,[v+.033,c[1],c[2]],t,[v+.026,c[1],c[2]]);
    }
  }

  // SPESH: relief behind the display, clothes rails, shoe wall.
  box('stone:#30343a',1.117,0,-1.025,2.105,2.44,.12);
  for(let i=0;i<7;i++) for(let j=0;j<4;j++) {
    const x=.344+j*.512, y=.192+i*.342, r=.03*Math.sin(32*i+7*j);
    b.quad('stone:#4a4b4d',[x-.247,y-.158,-.954],[x+.25,y-.132,-.935],[x+.23,y+.15,-.917+r],[x-.22,y+.163,-.86+r]);
  }
  for(let i=0;i<12;i++){
    const x=1.77+i*.105;
    box('fabric:'+['#5b3739','#947463','#443b37','#1e2021','#ddd0bc'][i%5],x,.34,-2.67,.092,1.52,.46);
  }
  b.rod(silver,[1.6,1.91,-2.67],[3.14,1.91,-2.67],.023);
  const black='fabric:#191a23', white='#f6f3eb';
  for(const [x,k] of [[2.937,'fabric:#831f30'],[3.91,'fabric:#ce7586']]){
    const z=x<3?-.555:-.192;
    b.rod(dark,[x,2.38,z],[x,2.092,z],.007);
    for (const s of [-1,1]) {
      b.rod(dark,[x,2.09,z],[x+s*.186,1.991,z],.015);
      b.rod(k,[x+s*.127,1.987,z],[x+s*.218,1.707,z],.067,.083);
    }
    box(k,x,1.248,z,.324,.752,.083);
    for(let i=0;i<5;i++) box('#cf978c',x,1.54+i*.038,z+.046,.11+.11*Math.sin(i*.68),.009,.012);
  }
  function sneaker(x,y,z,k,high=false) {
    const h=high ? .207 : .139;
    box('#deddd8',x,y,z,.13,.033,.262);
    const outline=[[-.062,-.129,h],[-.061,-.03,h],[-.062,.087,.088],[-.043,.134,.074],[.043,.134,.074],[.062,.087,.088],[.061,-.03,h],[.062,-.129,h]];
    const p=(i,t)=>[x+outline[i][0],y+(t??outline[i][2]),z+outline[i][1]];
    for(let i=0;i<8;i++){
      const j=(i+1)%8;
      b.quad(k,p(i,.033),p(j,.033),p(j),p(i));
    }
    for(let i=0;i<3;i++){
      b.quad(i===0?'#423e3e':k,p(i),p(i+1),p(6-i),p(7-i));
      const v=.17+.28*i, d=z-.03+.117*v, a=y+h+.004-(h-.088)*v;
      b.quad(white,[x-.052,a,d],[x+.052,a,d],[x+.05,a-(h-.088)*.09,d+.01],[x-.05,a-(h-.088)*.09,d+.01]);
    }
  }
  for(let i=0;i<5;i++){
    const y=.364+i*.38;
    box(dark,2.97,y-.035,-1.743,.36,.035,1.52);
    for(let j=0;j<4;j++) sneaker(2.932,y,-1.13-.357*j,(i+j)%3?'#ebe4d9':'#27272d');
  }
  for(const [x,k] of [[.375,'#408165'],[.739,'#313342'],[1.517,'#232328'],[1.923,'#ded4be']]) {
    box(k,x,.092,-.55,.305,.144,.3);
    for(const s of [-1,1]){
      sneaker(x+.07*s,.092,-.177,k,x>1.8);
      sneaker(x+.07*s,.236,-.553,x>1.8?'#727065':white,x>1.8);
    }
  }
  for(const [x,k,p] of [[.38,'#242f44','#dedbd1'],[1.886,'#b3b0ac','#23232a']]) {
    for(const s of [-1,1]) {
      box('fabric:'+p,x+.091*s,.31,-.762,.167,1.093,.098);
      b.rod('fabric:'+k,[x+s*.149,2.075,-.755],[x+s*.218,1.55,-.702],.088,.058);
    }
    box('fabric:'+k,x,1.472,-.765,.336,.639,.14);
    box(x>1?black:white,x,1.87,-.69,.251,.038,.019);
    for(const s of [-1,1]) b.rod(black,[x+.066*s,2.092,-.682],[x+.048*s,1.896,-.676],.007);
    for(let i=0;i<4;i++) box(x>1?'#777476':'#4a464d',x-.086,.619+i*.152,-.71,.078,.045,.009);
  }
  sign(1.794,1.088,-.704,.092,.126,'','3','transparent','#f5ede6');
  box('fabric:#61623c',1.131,1.788,-.79,.325,.437,.151);
  box('fabric:#373e28',1.131,1.814,-.687,.303,.19,.076);
  // Dark mannequin in cargo trousers, long checked overshirt and a white cap.
  b.disc(dark,1.132,-.333,.092,.195,.16,.016,16);
  for(const s of [-1,1]){
    const x=1.132+s*.092;
    sneaker(x,.108,-.305,'#28292f');
    b.rod('fabric:#777362',[x,.224,-.355],[x,.987,-.347],.081,.115,9);
    box('fabric:#827f6e',x+s*.05,.581,-.288,.097,.174,.059);
    b.rod(black,[1.132+s*.19,1.565,-.368],[1.132+s*.279,.995,-.335],.078,.063);
    b.ball(dark,1.132+s*.276,.93,-.33,.047,.093,.05,7);
    for(let i=0;i<8;i++) box('#9c9c98',1.132+s*(.271-.01*i),1.028+i*.066,-.281-.004*i,.118,.023,.024);
  }
  box(black,1.132,.979,-.364,.426,.615,.248);
  for(let i=0;i<19;i++) {
    const k=i%2?'#c5c6be':'#6d7172';
    box(k,.931+.0223*i,.981,-.237,.009,.606,.008);
    b.quad(k,[.919,.99+i*.032,-.231],[1.345,.99+i*.032,-.231],[1.345,1+i*.032,-.231],[.919,1+i*.032,-.231]);
  }
  for(let i=0;i<5;i++) box(edge,1.132,1.041+i*.103,-.226,.014,.014,.009);
  for(const s of [-1,1]) {
    b.quad(black,[1.132,1.534,-.217],[1.132+s*.092,1.624,-.27],[1.132+s*.163,1.587,-.242],[1.132+s*.089,1.497,-.213]);
    box('#626253',1.132+s*.089,.71,-.25,.085,.025,.018);
  }
  sign(1.015,1.425,-.217,.076,.106,'','3','transparent','#cd2743');
  b.rod(dark,[1.132,1.563,-.368],[1.132,1.725,-.368],.064);
  b.ball(dark,1.132,1.771,-.347,.108,.142,.118);
  b.ball(white,1.132,1.856,-.349,.124,.087,.132);
  b.disc(white,1.132,-.245,1.838,.126,.103,.015,12);
  // Sliver of the next lit display visible just past the steel post.
  box('stone:#b9a799',3.735,-.056,-.25,.83,.056,.5);
  box(cream,3.735,0,-.545,.83,2.58,.11); box(cream,3.735,2.53,-.19,.83,.92,.44);
  box(silver,3.735,2.44,0,.83,.11,.12); box('#100e14',3.804,2.73,.05,.69,.475,.03);
  for(let i=0;i<4;i++) box('fabric:'+['#273a88','#ca7286','#f599a3','#672533'][i],3.542,.488+i*.36,-.356,.391,.283,.144);
}
