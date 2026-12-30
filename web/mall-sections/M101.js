export const section = {
  title: 'Tirajeh · Ashrafi frontage and glass towers',
  fa: 'تیراژه · نمای اشرفی اصفهانی و برج‌های شیشه‌ای',
  photos: [
    // Balad, Tirajeh (Bagh-e Feyz), poi_photo-1275368: daylight view along Ashrafi, October 2022
    'https://cdn.balad.ir/crowd-images/all/original/0a948c559695441ea3cf868a7818c7e0-20221031_082543.jpg',
    // poi_photo-411311: east return; poi_photo-263525: earlier, unobstructed view of the wing
    'https://cdn.balad.ir/crowd-images/all/original/ei_1631708947920.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/5leC67FzqBEZXA-92554bbc07c740b689d8b3babc60d4fb.jpg',
    // poi_photo-1208502: letter board, lamps and cladding joints
    'https://cdn.balad.ir/crowd-images/all/original/b284d18ebc374dadbe74a1cd2dd7715d-Picture9.jpg'
  ],
  observed: 'Eight bays of dark cladding and brass-striped mirror glass run along Ashrafi under the Shouder board. Green square towers with wave crests and pyramidal caps flank the round corner; the gold Tirajeh script sits on black slats.',
  estimated: 'Daylight reconstruction keyed to the 2022 view. Door height sets the scale. Wing depth, glazing reflections, tree spacing and the lower bays behind foliage are approximate. The cross street, roof behind the parapets and boulevard are cropped.',
  camera: [-31.8,7.6,23.5], target: [-8.7,9.55,-4.75]
};

export function draw(b,sign) {
  const {sin,cos,PI}=Math, dark='stone:#2c2d33', reveal='#14191f', brass='metal:#d2af69';
  const steel='metal:#bdc5c6', iron='metal:#48565a', mirror='glass:#6cabb9', leaf='#687a33';
  const blue=['#193a49','#32677d','#204451','#193746','#54899a','#285570'];
  const quad=(k,a,c,d,e)=>b.quad(k,a,c,d,e);
  const beam=(k,a,c,r)=>b.rod(k,a,c,r,r,5);
  // Two perpendicular wings meet on a 45-degree cut behind the rotunda.
  b.box(dark,19.5,0,-19.5,49,15.52,38);
  b.box(dark,-14.75,0,-29.25,19.5,15.52,18.5);
  quad(iron,[-25,0,-20],[-5,0,0],[-5,15.52,0],[-25,15.52,-20]);
  quad(dark,[-25,15.52,-20],[-5,15.52,0],[-4.5,15.52,-.5],[-5,15.52,-20]);
  for(const s of [-1,1]) {
    const p=(u,y)=>[-15+s*u-.14,y,-10+s*u+.14];
    const colors=s<0?['#aa3427','#df692f','#3e9484','#1d395a']:['#194e98','#474685','#724389','#af2663'];
    colors.forEach((k,i)=>quad(k,p(6.11,6.1+i*1.95),p(8,6.1+i*1.95),p(8,8.05+i*1.95),p(6.11,8.05+i*1.95)));
    for(let i=0;i<5;i++) beam(iron,p(6.1,14+i*.23),p(9,14+i*.23),.022);
  }
  for(const side of [false,true]) {
    const p=(u,y,v)=>side?[-25-v,y,-25-u]:[u,y,v], n=side?3:8;
    const block=(k,u,y,v,w,h,d)=>b.box(k,...p(u,y,v),side?d:w,h,side?w:d);
    const pane=(k,u,y,v,w,h)=>quad(k,p(u,y,v),p(u+w,y,v),p(u+w,y+h,v),p(u,y+h,v));
    block(dark,2.25*n-2,6.52,-.23,n*4.5+4,9.06,.54);
    block(iron,2.25*n,6.24,-.29,n*4.5,.29,.88);
    block(reveal,2.25*n,6.09,-.34,n*4.5,.16,.71);
    for(let i=0;i<n;i++) {
      const u=i*4.5;
      for(let j=0;j<4;j++) {
        const x=u+1.125*j;
        pane(j%3?'#1f333c':'#304c54',x,.26,-.32,1.1,5.83);
        pane(mirror,x,.27,-.28,1.1,5.8);
        for(const y of [8.36,11.99]) {
          pane(blue[(i*3+j+(y>10?1:0))%6],x,y,.054,1.11,1.89);
          pane(mirror,x,y,.069,1.11,1.89);
        }
      }
      for(const y of [.23,2.7,4.35]) block(iron,u+2.25,y,-.25,4.5,.075,.14);
      for(const y of [8.36,11.99]) for(let j=0;j<=3;j++) pane(brass,u,y+j*.63,.097,4.5,.066);
      block(dark,u+2.25,13.97,.1,4.48,1.65,.34);
      block(brass,u+2.25,15.61,.12,4.5,.055,.35);
      // Five parallel undulating rails over the glass screen.
      const wave=(j,k)=>p(u+j*.5625,18.94+.49*cos(j*PI/4)-k*.23,-.81);
      pane('glass:#84c5c2',u,15.57,-.85,4.47,2.05);
      for(let j=0;j<8;j++) for(let k=0;k<5;k++)
        quad(iron,wave(j,k),wave(j+1,k),wave(j+1,k+.16),wave(j,k+.16));
      block(iron,u,15.58,-.81,.065,3.91,.065);
    }
    for(let i=0;i<=n;i++) {
      block(dark,i*4.5,0,-.17,.73,6.58,.85);
      for(const s of [-1,1]) block(steel,i*4.5+s*.12,6.5,.16,.089,7.48,.21);
    }
  }
  // The two green lanterns: deep shadow behind tinted panes, brass collars, inset steel caps.
  for(const [x,z] of [[-5,0],[-25,-20]]) {
    b.box('#123537',x,0,z,4.06,17.47,4.06);
    b.box('#21474a',x,17.47,z,3.43,1.93,3.43);
    b.box('metal:#8c8a83',x,19.41,z,3.58,3.33,3.58);
    for(let side=0;side<4;side++) {
      const a=side*PI/2, p=(u,y,v=2.07)=>[x+u*cos(a)+v*sin(a),y,z+v*cos(a)-u*sin(a)];
      const strip=(k,y,h,v)=>quad(k,p(-v,y,v),p(v,y,v),p(v,y+h,v),p(-v,y+h,v));
      strip('glass:#188781',.12,17.36,2.05);
      for(let j=0;j<9;j++) strip(brass,1.59+j*1.98,.088,2.13);
      for(let j=-2;j<=2;j++) {
        beam(iron,p(j*1.03,0),p(j*1.03,19.42),.047);
        beam(iron,p(j*.9,19.42,1.81),p(j*.9,22.75,1.81),.035);
        beam(steel,p(j*.9,22.75,1.81),[x,23.93,z],.05);
      }
      for(const y of [19.42,21.1,22.74]) strip(iron,y,.062,1.83);
      for(const u of [-1.57,0,1.57]) {
        beam(iron,p(u,19.39),p(u,19.6,2.62),.041);
        b.box(iron,...p(u,19.58,2.62),.22,.13,.22);
      }
      const crest=(i,h)=>p((i-4)*.53,18.27+(side%2?-.76:.76)*cos(i*PI/8)+h,2.12);
      for(let j=0;j<8;j++) {
        quad('glass:#57c7b5',p((j-4)*.53,17.48),p((j-3)*.53,17.48),crest(j+1,0),crest(j,0));
        quad(brass,crest(j,0),crest(j+1,0),crest(j+1,.105),crest(j,.105));
      }
    }
  }
  // The corner in 7.5 degree glazing modules. Upper cladding steps out past the door heads.
  const arc=(i,y,r)=>[-15+r*sin((i-6)*PI/24),y,-10+r*cos((i-6)*PI/24)];
  b.disc(iron,-15,-10,15.64,7.54,7.54,4.03,48);
  for(let i=-12;i<12;i++) {
    const skin=(k,y,h,r)=>quad(k,arc(i,y,r),arc(i+1,y,r),arc(i+1,y+h,r),arc(i,y+h,r));
    const rim=(k,y,r,w)=>quad(k,arc(i,y,r),arc(i+1,y,r),arc(i+1,y,r-w),arc(i,y,r-w));
    for(let j=0;j<7;j++) {
      skin('stone:#b79c84',j*.15,.15,10.64-j*.33);
      rim('stone:#e4cbb0',(j+1)*.15,10.64-j*.33,j===6?1.2:.33);
    }
    skin(i%4?'#21343c':'#567078',1.04,5.4,7.98);
    skin('glass:#90b3bd',1.05,5.39,8.16);
    if(i===-2||i===1) for(let j=0;j<3;j++)
      b.ball('#e2e8de',...arc(i+.5,1.72+j*.54,8.2),.098+j*.018,.098+j*.018,.098+j*.018,5);
    skin(steel,3.38,.21,8.21); skin(steel,4.95,.04,8.21);
    beam(steel,arc(i,1.05,8.2),arc(i,6.41,8.2),.023);
    rim(reveal,6.41,8.71,.8); skin('metal:#979799',6.41,1.03,8.71);
    skin(i%3?dark:'stone:#37373d',7.44,6.5,8.62);
    for(const y of [8.36,11.99]) {
      skin(blue[(i+12+(y>10?2:0))%6],y,1.89,8.641);
      skin(mirror,y,1.89,8.665);
      for(let j=0;j<=3;j++) skin(brass,y+j*.63,.065,8.71);
    }
    rim(reveal,13.93,8.96,.38); skin(dark,13.93,1.73,8.96);
    for(const y of [13.93,15.65]) skin(brass,y,.079,8.99);
    rim(iron,15.71,8.96,1.55);
    skin(i%4?'metal:#d4cfc5':'metal:#beb9b2',15.71,3.98,7.58);
    for(const y of [15.84,19.62,20.05]) skin(iron,y,.067,7.64);
    if(i%2===0) {
      beam(iron,arc(i,19.66,7.63),arc(i,20.31,8.52),.038);
      b.box(iron,...arc(i,20.26,8.54),.31,.2,.29);
      b.box('#ede4ca',...arc(i,20.23,8.54),.27,.033,.23);
    }
    if(i>=-3&&i<3) for(let j=0;j<20;j++) skin('#202127',9.27+j*.18,.115,8.881);
  }
  for(const i of [-9,-3,3,9]) {
    b.box(dark,...arc(i,1.05,8.46),.68,6.45,.68);
    for(const s of [-1,1]) {
      beam(steel,arc(i+s*.12,7.44,8.83),arc(i+s*.12,13.98,8.83),.065);
      beam(steel,arc(i+s*.55,1.05,8.07),arc(i+s*.55,6.4,8.07),.19);
    }
  }
  // Paired edges of the sweeping Tirajeh letter strokes. Wrap the large set around the slats.
  function script(project) {
    function stroke(...rows) {
      const pts=rows.map(([x,y,u,v])=>[project(x,y),project(u,v)]);
      for(let i=1;i<pts.length;i++) quad('#ffbc22',pts[i-1][0],pts[i][0],pts[i][1],pts[i-1][1]);
    }
    stroke([357,96,357,132],[305,99,305,141],[247,122,252,159],[202,159,212,190],
      [166,201,183,224],[140,251,165,262],[138,290,163,285],[152,316,175,309],
      [179,335,200,320],[211,340,228,317],[251,335,263,301],[296,316,301,275],
      [352,279,341,239],[402,227,373,197],[444,163,394,161]);
    stroke([307,130,285,150],[333,144,302,157],[345,173,310,172],[337,204,299,193],
      [309,235,268,214],[272,256,231,221],[232,261,215,209],[199,244,220,181],[183,212,238,160]);
    stroke([370,94,369,132],[473,98,457,136]); stroke([407,57,403,85],[462,57,454,86]);
    stroke([356,300,370,302],[414,255,424,289],[466,181,483,243],[506,92,524,163],[521,74,563,74]);
    stroke([355,346,367,349],[417,313,442,338],[477,259,505,301],[513,207,551,241],[536,169,585,171]);
    stroke([527,239,549,221],[549,264,555,244],[579,273,573,246],[609,264,592,227],[635,236,621,175],[665,176,638,175]);
    stroke([621,240,640,222],[642,273,650,245],[674,282,666,246],[708,261,686,220],[739,219,699,193],[755,175,706,173]);
    stroke([518,295,505,331],[606,298,592,335]); stroke([689,109,679,143],[777,112,761,147]);
  }
  script((x,y)=>arc((x-450)/116,13.28-y*.0091,9.07));
  sign(...arc(0,9.6,9.09),5.9,.75,'مرکــــــــز خــــــــرید','','transparent','#ffcd57',-PI/4);
  b.box(dark,40,0,-.1,8,14.4,1.05);
  for(let i=0;i<8;i++) b.box(brass,40,.75+i*1.92,.45,8,.066,.08);
  script((x,y)=>[40+(x-450)*.009,13.95-y*.011,.59]);
  sign(40,9.55,.6,5.9,.74,'مرکــــــــز خــــــــرید','','transparent','#ffcd57',0);
  // Elevated white billboard on a row of triangular steel props.
  for(let i=0;i<16;i++) beam(iron,[i*2.15,15.62,-.52],[i*2.15+1,16.19,-.12],.075);
  b.box('metal:#ede6d7',16.65,16.13,-.1,33.3,3.15,.42);
  const roundel=t=>[8+1.14*cos((t+.5)*PI/12),17.7+1.14*sin((t+.5)*PI/12),.18];
  for(let i=0;i<11;i++) quad('#a44137',roundel(i),roundel(i+1),roundel(-i-2),roundel(-i-1));
  sign(8,17.68,.22,1.95,2.04,'','S','transparent','#fff4e8');
  sign(14,17.65,.18,8.9,1.98,'','Shouder','transparent','#9e4034');
  sign(25,17.68,.18,5.8,2.62,'شودر','','transparent','#9e4034');
  // The rose-paved apron, planted verge and edge of the Ashrafi carriageway.
  b.box('tile:#bb9685',-2,-.23,-19,100,.23,55);
  b.box('concrete:#5e6064',-2,-.34,15,100,.18,13);
  b.box('stone:#b2b1a7',-2,-.23,8.44,100,.25,.27);
  for(let j=-6;j<6;j++) for(const z of [11.9,15.35,18.8]) b.floor('#ddd6c9',j*8,z,3,.14,-.147);
  b.floor('#af9982',17,1.03,58,1.98,.008);
  b.floor('#836f63',-17,7.1,10.3,1.7,.014);
  for(let i=0;i<10;i++) b.ball(i%2?leaf:'#53672d',-21.6+i,.52,7,1,.69,.79,6);
  for(const i of [-6,6]) {
    const [x,,z]=arc(i,0,10.58);
    b.disc('stone:#806457',x,z,.02,.72,.72,.65,12);
    for(let j=0;j<5;j++) b.ball(leaf,x+.4*cos(j*2.4),1.2,z+.4*sin(j*2.4),.48,.78,.45,6);
  }
  for(let i=-1;i<9;i++) {
    const x=i<0?-30:-6+6.15*i, z=i<0?-9:6.7+.4*cos(i), h=6.14+2.23*sin(i*2.4);
    b.floor('#876e60',x-.28,z,5.68,1.98,.017);
    b.box('stone:#bdb29c',x,.01,z,4.9,.35,1.7);
    b.box('#3e542c',x,.35,z,4.61,.49,1.44);
    b.rod('wood:#655543',[x,.32,z],[x,h,z],.17,.075,6);
    for(let j=0;j<7;j++) {
      const u=x+(1.21-j*.145)*cos(j*2.4+i), v=z+(.94-j*.092)*sin(j*2.4+i);
      beam('wood:#615041',[x,h*.52,z],[u,h+j*.24,v],.057);
      b.ball([leaf,'#898844','#58632e'][(j+i+3)%3],u,h+j*.54-1.6,v,1.12,1.38+.45*cos(j),.99,6);
    }
  }
}
