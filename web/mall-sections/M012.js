// Palladium's About Us films: threshold, handrails and sightline into the hall (frames 2040, 210)
// https://palladiummall.com/wp-content/uploads/2023/08/palladiummall_video.mp4
// Rear of the two door banks, centre column and monogram (frames 216, 918)
// https://palladiummall.com/wp-content/uploads/2025/04/Palladiummall_about2025.mp4
export const section = {
  title: 'Palladium’s twin glass doors on Moghaddas Ardabili',
  fa: 'درهای شیشه‌ای ورودی اصلی پالادیوم در خیابان مقدس اردبیلی',
  photos: [
    'https://palladiummall.com/wp-content/uploads/2023/05/Palladiummall-night-mW.webp',
    'https://palladiummall.com/wp-content/uploads/2023/05/Palladiummall_image-aboutW.webp',
    'https://palladiummall.com/wp-content/uploads/2025/05/palladiummall_1404about.webp',
    'https://palladiummall.com/wp-content/uploads/2025/01/palladiummall_about_picvid62.webp',
  ],
  observed: 'A deep amber portal frames two banks of glass doors. Three bright rails run below the bolted transom. The bilingual name and circular monogram sit over the opening; a black plaque hangs on the left pier. Two striped paths cross the landing.',
  estimated: 'Scaled from people at the doors. The sliding tracks, stone joints, pictograms and planting are approximate. The left bank is shown open; the lobby and flanking displays are shortened.',
  camera: [-1.34, 1.65, 7.55], target: [0, 2.36, 0],
};

export function draw(b, sign) {
  const steel = 'metal:#c7c5b9', edge = 'metal:#fff2d6', dark = 'metal:#343338', gold = 'metal:#dea757';
  const stone = 'stone:#ba794f', trim = 'stone:#814a31', milk = 'plaster:#e7deca', lamp = 'glow:#fff1cf';
  const clear = 'glass:#92b7b7', smoke = 'glass:#4a696e', ink = '#211e20', sides = [-1, 1];
  const box = (...args) => b.box(...args);
  const face = (k,x,y,z,w,h) => b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  // Front-facing annulus, including the small prohibition symbols on the black panel.
  function ring(k,x,y,z,r,ri,n=24) {
    const p = (i,a) => [x+a*Math.cos(i*2*Math.PI/n),y+a*Math.sin(i*2*Math.PI/n),z];
    for (let i=0;i<n;i++) b.quad(k,p(i,r),p(i+1,r),p(i+1,ri),p(i,ri));
  }
  // Paired inlaid runs, five risers and the two slim, returned centre rails.
  box('stone:#b69d86',0,-.88,2.18,13,.88,4.36);
  box('stone:#a59080',0,-.92,7.36,13,.12,2.4);
  for (let i=0;i<5;i++) {
    const y = -.16*(i+1), z = 4.54+.36*i;
    box('stone:#90796a',0,-.9,z,13,.9+y,.36);
    box('stone:#dfc5a6',0,y-.045,z+.01,13,.046,.388);
    box('metal:#705746',0,y-.07,z+.19,13,.02,.014);
  }
  for (const s of sides) {
    for (let i=0;i<17;i++) b.floor('stone:#615650',1.68*s,.45+i*.224,2.39,.114,.004);
    const x = .42*s;
    for(let i=0;i<6;i++) {
      const z=4.23+i*.36, y=-.16*i;
      b.disc(steel,x,z,y,.074,.074,.033,12);
      b.rod(steel,[x,y,z],[x,y+.91,z],.025);
    }
    b.rod(steel,[x,.91,4.23],[x,.11,6.03],.035,.035,12);
    b.floor('stone:#776151',3.76*s,.44,1.15,.42,.003);
    // Polished jambs with dark reveals and independent lintel cladding.
    box(trim,3.75*s,0,0,.96,4.18,.92);
    for(let j=0;j<4;j++) box(stone,3.75*s,j*1.045+.006,.454,.949,1.039,.044);
    box('metal:#a87143',3.29*s,0,.47,.022,4.18,.023);
    box(dark,3.75*s,0,.48,.95,.056,.02);
  }
  box(trim,0,4.18,0,8.46,1,.92);
  box(stone,0,4.19,.46,8.45,.978,.04);
  box(gold,0,5.16,.48,8.46,.018,.024);
  for (const s of sides) for(let j=0;j<7;j++) {
    const h=.21+.35*Math.abs(Math.sin(j*2.7+s)), x=s*(2.14+j*.302);
    box('metal:#d29762',x,5.13-h,.492,.026,h,.018);
    face(j%3===0?lamp:edge,x,5.14-h,.503,.013,h*.56);
  }
  sign(-.49,4.659,.49,3.04,.91,'مرکز خرید پالادیوم','PALLADIUM MALL','transparent','#582f20');
  sign(-.50,4.681,.55,3.04,.91,'مرکز خرید پالادیوم','PALLADIUM MALL','transparent','#fff4d8');
  // Raised medallion. The two halves of the script are the same stroke rotated 180°.
  ring(trim,1.5,4.66,.493,.483,0,48);
  ring(lamp,1.49,4.68,.535,.463,.427,48);
  ring(gold,1.49,4.68,.54,.432,0,48);
  for (const s of sides) for (const line of [
    [[-.91,-.4,.08],[-.64,-.08,.068],[-.29,.48,.04],[-.13,.685,.032],[.04,.8,.034],[.24,.855,.033],[.41,.81,.026],[.54,.68,.017],[.59,.48,.002]],
    [[-.9,.43,.007],[-.74,.61,.025],[-.49,.73,.041],[-.24,.77,.044],[0,.74,.05],[.19,.6,.06],[.24,.4,.072],[.19,.21,.066],[.04,.105,.05],[-.14,.08,.032],[-.3,.14,.001]],
  ]) {
    const p=([x,y])=>[1.49+.43*s*x,4.68+.43*s*y,.57];
    for(let i=1;i<line.length;i++) b.rod('#523321',p(line[i-1]),p(line[i]),.43*line[i-1][2],.43*line[i][2],6);
  }
  box(ink,-3.75,.93,.515,.89,1.5,.058);
  for(let i=0;i<6;i++) {
    const x=-3.75+(i%2-.5)*.394, y=2.106-.405*Math.floor(i/2);
    ring(steel,x,y,.551,.11,.094,16);
    b.rod(edge,[x-.072,y+.072,.557],[x+.072,y-.072,.557],.009);
    for(let j=0;j<2;j++) face(steel,x,y-.158-.032*j,.555,.24-.073*j,.014);
  }
  // The travelling leaves run one rail in front of the fixed sidelights.
  box(dark,0,2.394,-.025,6.54,.352,.296);
  for(let j=0;j<3;j++) {
    box(steel,0,2.399+j*.116,.138,6.54,.104,.051);
    box(edge,0,2.485+j*.116,.164,6.54,.012,.008);
  }
  for (const s of sides) {
    const bank=s*1.63;
    box(steel,bank,.002,.025,3.26,.012,.226);
    box(dark,bank,.014,.078,3.26,.006,.019);
    b.ball(ink,bank,2.439,.173,.108,.042,.049,8);
    for (const t of sides) for(const moving of [false,true]) {
      const x=bank+t*(moving?(s<0?1.115:.408):1.223), z=moving?.067:-.027;
      face(clear,x,.046,z,.795,2.305);
      for (const u of sides) {
        box(steel,x+u*.384,.022,z,.045,2.367,.064);
        face(edge,x+u*.369,.053,z+.033,.009,2.305);
        box(dark,x+u*.41,.023,z,.009,2.36,.038);
      }
      for(const y of [.023,2.32]) box(steel,x,y,z,.738,.068,.064);
      for(let j=0;j<6;j++) face('glass:#f4eee2',x,1.038+j*.086,z+.01,.72,j===0||j===5?.04:.066);
      if(moving) ring(dark,x,1.264,z+.021,.071,.049,14);
    }
  }
  // Point-fixed transom and the taller glass wall behind the projecting portal.
  for(const [y,h,z,w] of [[2.746,1.434,-.088,6.54],[5.18,2.15,-.45,10.8]]) {
    face(smoke,0,y,z,w,h);
    for(const j of [-3,-1,1,3]) {
      const x=j*.817;
      box(dark,x,y,z-.014,.019,h,.038);
      box(clear,x,y,z-.135,.025,h,.23);
      for (const s of sides) for (const v of [.115,h-.118]) {
        b.rod(steel,[x,y+v,z-.058],[x+.066*s,y+v,z+.016],.018);
        b.ball(steel,x+.066*s,y+v,z+.021,.029,.029,.014,6);
      }
    }
  }
  // Timber planters and folded leaves: spreading palm on the left, upright blades at right.
  for(const s of sides) {
    const x=3.91*s;
    b.disc('stone:#756153',x,.963,.005,.54,.438,.003,24);
    box('wood:#653a21',x,.01,.92,.6,.607,.6);
    for(let i=0;i<8;i++) box('wood:#ad673b',x,.038+i*.073,.92,.64,.063,.64);
    b.floor('#433023',x,.92,.56,.56,.622);
    for(let i=0;i<29;i++) {
      const a=i*2.4, r=.12+.018*(i%9), h=.62+.5*Math.abs(Math.sin(i*5));
      const leaf=(f,g,d)=>[x+f*r*Math.cos(a)-d*Math.sin(a),.62+h*g,.92+f*r*Math.sin(a)+d*Math.cos(a)];
      const base=leaf(.47,0,0), tip=s>0?leaf(1.47,1,0):leaf(2.35,.61,0);
      for (const t of sides) b.quad(t<0?'#394f28':'#748437',base,leaf(1,.62,.055*t),tip,leaf(1,.72,0));
    }
    const u=1.63+1.23*s;
    b.disc(steel,u,.82,0,.132,.132,.041);
    b.rod(steel,[u,.04,.82],[u,.88,.82],.023);
    b.ball(gold,u,.905,.82,.052,.052,.052,8);
    b.rod('fabric:#9f2532',[u,.838,.82],[1.63,.69,.82],.022);
  }
  // The glass returns splay apart; the left display bends back towards the street.
  for(const s of sides) {
    face(smoke,4.815*s,0,-.45,1.17,5.18);
    box(ink,4.815*s,3.53,-.485,1.17,1.08,.06);
    box('plaster:#443c34',6.98*s,0,-.51,3.16,7.33,.12);
    box('stone:#b69d86',7.55*s,-.88,2.33,2.1,.88,4.66);
    box(ink,6.99*s,3.62,2.11,3.16,.82,5.12);
    const point=(i,y)=>[s*(5.4+(s<0?.126:.012)*i*i),y,-.45+i*1.28];
    for(let i=0;i<4;i++) {
      for(const [y,h,k] of [[0,3.53,clear],[3.53,1.08,ink],[4.61,2.72,smoke]])
        b.quad(k,point(i,y),point(i+1,y),point(i+1,y+h),point(i,y+h));
      b.rod(steel,point(i,0),point(i,7.33),.019);
      const x=(6.3+(s<0?.13:.012)*i*i)*s, z=.18+i*1.28;
      if (s<0) {
        b.rod(dark,[x,3.62,z],[x,2.35,z],.012);
        b.lathe(lamp,x,z,1.98,[[.28,0],[.31,.04],[.18,.34],[.04,.39]],16);
      } else for(let j=0;j<5;j++) {
        box(steel,x,.32+j*.52,z,.58,.048,1.26);
        box(lamp,x-.289,.314+j*.52,z,.032,.018,1.24);
        for(let l=-2;l<=2;l++) box(j%2?milk:gold,x-.023,.368+j*.52,z+l*.215,.18,.18+.037*l,.13);
      }
    }
    box('plaster:#443c34',8.55*s,0,2.11,.1,7.33,5.12);
  }
  sign(5.41,5.48,1.94,2.21,.66,'','ZEEN','transparent','#eeffff',-1.57);
  // Interior strip visible through the open bank: white centre support, inset floor and lit soffit.
  box('stone:#cfbda2',0,-.32,-5.6,17.2,.32,11.2);
  box(milk,0,3.45,-1.47,10.8,.74,2.04);
  box(milk,0,7.33,-3,17.2,.26,16);
  b.disc(milk,0,-1.61,.21,.394,.394,3.24,28);
  b.disc('wood:#59392a',0,-1.61,0,.405,.405,.21,28);
  b.floor(ink,0,-4.55,10.8,.142,.004);
  for(const s of sides) {
    b.floor(ink,4.27*s,-2.27,.14,4.54,.004);
    box('plaster:#6b5950',5.38*s,0,-5.82,.096,7.33,10.74);
    b.disc(milk,3.33*s,-7.12,0,.42,.42,7.33,24);
    for (let j=0;j<4;j++) {
      const x=s*(.75+j*1.2);
      box(lamp,x,3.429,-1.53,.168,.026,.168);
      box(dark,x,0,-10.97,1.06,3.41,.19);
      face('glow:#f8d49a',x,.51,-10.865,.86,2.51);
      for(let i=0;i<4;i++) box('wood:#573a28',x,.47+i*.62,-10.73,1,.042,.29);
    }
    for(let i=0;i<5;i++) box(lamp,1.43*s,3.406,-6.98-.89*i,.149,.054,.149);
  }
  box('plaster:#806854',0,0,-11.15,10.8,7.33,.1);
  box(milk,0,3.45,-8.84,10.8,1.06,4.72);
  box(dark,0,4.51,-6.49,10.8,.054,.08);
  face(clear,0,4.564,-6.49,10.8,.93);
  box(steel,0,5.494,-6.49,10.8,.053,.054);
}
