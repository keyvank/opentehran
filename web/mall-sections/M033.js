// Opal, Saadat Abad. Alibaba Mag's #21 looks back along the GA pavement;
// #7 shows the indoor finishes and #25 the overlapping colours of the mark.
const alibaba = 'https://www.alibaba.ir/mag/wp-content/uploads/2022/06/Opal-Shopping-Center-';
const home = 'https://opalshoppingcenter.com/opal-storage/brands/538f9a6d-5a1f-4b71-a9f6-e205f8f1e248/pending-images/';
export const section = {
  title: 'GA glass entrance by Tehran Home', fa: 'ورودی شیشه‌ای طبقه همکف آ کنار تهران هوم',
  photos: [alibaba+'21.jpg', alibaba+'7.jpg', alibaba+'25.jpg', home+'2.webp', home+'3.webp'],
  observed: 'Recessed street entrance with dark reflective jambs, a lit directory between glazed bays, white Opal feather flags and a spotlit soffit. The Tehran Home lettering and dining furniture are visible through the left opening. Pale lines cross the grey paving.',
  estimated: 'Scaled from pedestrians. Sliding leaf layout, fittings, depth of the recess and display stock are approximate. Furniture profiles follow the Opal store gallery; small print and unreadable directory entries are reduced to strokes.',
  camera: [3.15,1.65,6.85], target: [-.46,1.63,0]
};

export function draw(b,sign) {
  const black='metal:#282832', seal='#15151c', steel='metal:#b4b4af', brass='metal:#b48752';
  const dark='stone:#2b2b35', cream='plaster:#e7dfd1', oak='wood:#cd935d', light='glow:#fff1d2';
  const both=[-1,1], {cos,sin,PI}=Math;
  const pane=(k,x,z,y,w,h)=>b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  function downlight(x,y,z) {
    b.disc(black,x,z,y-.016,.095,.095,.018,10);
    b.disc(light,x,z,y-.021,.069,.069,.007,10);
  }
  // Polished approach, stone inlays, drainage grate and the edge of the colonnade.
  b.box('stone:#666769',-1,-.16,4,16,.16,8);
  b.floor('glass:#adb9c7',-1,4,16,8,.002);
  for(let i=-8;i<=6;i++) b.floor('#48494b',i,4,.008,8,.003);
  for(let i=1;i<8;i++) b.floor('#48494b',-1,i,16,.008,.003);
  for(const z of [.82,2.93,5.04]) b.floor('stone:#e5e1d7',-1,z,16,.075,.005);
  b.box(black,2,0,4.35,8,.009,.68);
  for(let i=0;i<32;i++) b.floor(steel,2,4.03+i*.021,7.99,.008,.011);
  b.disc('metal:#303442',-5.22,3.8,0,.62,.62,6.3,32);
  for(let j=1;j<=4;j++) b.disc(seal,-5.22,3.8,1.35*j,.628,.628,.018,32);
  b.box(dark,-5.7,0,3.84,4.22,.42,1.47);
  b.box('stone:#515058',-5.7,.42,3.84,4.26,.045,1.51);
  b.floor('#2f2821',-5.7,3.84,4,1.27,.466);
  for(const x of [-6.5,-4.32]) {
    b.ball('#345321',x,.91,3.82,.81,.65,.65,12);
    for(let i=0;i<215;i++) {
      const h=i/135-.61, r=Math.sqrt(1-h*h), a=i*2.4, u=x+.82*r*cos(a), v=3.82+.67*r*sin(a), y=.91+.67*h;
      b.quad(['#528039','#44672c','#779844','#3b632e'][i%4],[u-.07,y,v],[u,y+.1,v+.03],[u+.07,y,v],[u,y-.05,v-.07]);
    }
  }
  // Two courses of grey panels below the fine ivory cladding; black mirrored return.
  b.box('#3e4148',-1,3.26,1.95,16,3.04,.55);
  for(let i=0;i<12;i++) for(let j=0;j<6;j++) {
    b.box(j<2?'metal:#90919c':'stone:#e4e3d8',-9+(i+.5)*4/3,j<2?3.29+j*.73:4.75+(j-2)*.38,
      2.25,1.32,j<2?.719:.371,.09);
  }
  b.box(steel,-1,4.726,2.317,16,.033,.075);
  b.box(black,-1,3.02,2.087,16,.27,.39);
  pane('glass:#8a95ac',-1,2.285,3.02,16,.25);
  b.box(cream,-1,3.055,.95,16,.28,1.9);
  b.box(black,-1,2.87,.05,16,.19,.44);
  for(const z of [.48,1.52]) for(let i=-7;i<=4;i++) downlight(i+.28,3.055,z);
  for(const x of [-3.6,.1,3.6]) {
    b.box('#504d4a',x,3.042,1,1.84,.016,.155);
    for(const v of [.96,1,1.04]) b.box(steel,x,3.035,v,1.8,.01,.014);
  }
  b.box(black,5.74,0,1.05,2.52,3.05,2.42);
  b.box(black,-8.51,0,1.05,.98,3.05,2.42);
  b.box(black,-4.84,0,-.17,.72,2.9,.7);
  b.disc(cream,4.84,2.08,2.94,.101,.101,.08,12);
  b.ball(black,4.84,2.08,2.94,.078,.084,.078,10);

  // The directory spine and the two sliding assemblies, caught at different openings.
  b.box(black,0,0,-.12,1.12,2.89,.59);
  pane('glass:#a7bac8',0,.18,0,1.12,2.87);
  b.box(seal,0,.76,.213,.63,1.54,.093);
  pane('#131821',0,.262,.788,.59,1.48);
  for(let i=0;i<13;i++) {
    const w=.16+(i*7%11)*.021, y=.89+i*.083;
    b.box('glow:#dae8ff',.124-w/2,y,.269,w,.014,.007);
    b.box(light,.186,y-.013,.269,.056,.041,.007);
  }
  b.box(light,0,2.021,.269,.39,.036,.007);
  for(const s of both) b.rod(light,[0,2.1,.272],[s*.06,2.21,.272],.021,.036,6);
  for(const s of both) {
    const x=2.52*s;
    b.box(black,x,2.445,-.02,3.94,.43,.37);
    b.box(steel,x,2.434,.177,3.94,.029,.045);
    b.box(seal,x,2.48,.204,.31,.09,.088);
    b.box('glow:#88dbab',x+.087,2.52,.251,.021,.009,.008);
    b.floor(steel,x,0,3.92,.36,.006);
    b.floor('#3a3837',x,-.69,3.77,1,.005);
    for(let i=0;i<24;i++) b.floor('metal:#888482',x,-.224-i*.04,3.76,.016,.008);
    for(const z of [-.055,.061]) {
      b.box(seal,x,.006,z,3.92,.012,.048);
      for(const side of both) {
        const u=x+side*(z<0?1.456:s<0?1.419:.84);
        pane('glass:#adcbd3',u,z,.049,.958,2.357);
        for(const e of both) {
          b.box(black,u+e*.473,.017,z,.04,2.417,.058);
          b.box('metal:#c7ae8d',u+e*.473,.033,z+.031,.021,2.381,.013);
        }
        for(const y of [.018,2.38]) b.box(steel,u,y,z,.949,.053,.054);
        // A narrow raking band of doubled reflection in the laminated pane.
        b.quad('glass:#ced9e1',[u-.451,.34,z+.004],[u-.451,.56,z+.004],[u+.451,2.21,z+.004],[u+.451,1.99,z+.004]);
      }
    }
  }
  // Bowed white feather banners, with the five overlapping petals printed low down.
  for(const s of both) {
    const x=s>0?4.7:-4.98,z=s>0?2.45:.53, a=-s*.43;
    const p=(u,y,v=0)=>[x+cos(a)*u+sin(a)*v,y,z-sin(a)*u+cos(a)*v];
    const edge=(t,f)=>p(-s*(.94*f+(1-f)*.94*t**6),.2+2.55*t+.105*f*(1-t),.018*sin(PI*f)*sin(t*8));
    b.disc(black,x,z,0,.22,.22,.034,14);
    b.rod(black,[x,.025,z],edge(0,0),.018,.012);
    for(let i=0;i<12;i++) {
      const t=i/12,k=(i+1)/12;
      b.rod(steel,edge(t,0),edge(k,0),.012,.011,5);
      for(let j=0;j<4;j++) b.quad('fabric:#edf1fc',edge(t,j/4),edge(k,j/4),edge(k,(j+1)/4),edge(t,(j+1)/4));
    }
    for(const [i,c] of ['#dca528','#719b55','#e46237','#1297ae','#672876'].entries()) {
      const u=[.18,-.21,-.19,-.09,.064][i], h=[.24,.089,.16,.34,.29][i];
      const petal=(t,e)=>p(-s*.47+u*t+e*.089*sin(t*PI),.702+h*t,.023+i*.002);
      for(let j=0;j<7;j++) b.quad(c,petal(j/7,-1),petal(j/7,1),petal((j+1)/7,1),petal((j+1)/7,-1));
    }
    sign(...p(-s*.47,.566,.033),.528,.163,'','OPAL','transparent','#202b46',a);
    sign(...p(-s*.51,1.98,.033),.647,.231,'سلامت','','transparent','#55576e',a);
    for(const y of [.456,1.76,1.8]) b.quad('#8996ae',p(-s*.47-.206,y,.027),p(-s*.47+.206,y,.027),p(-s*.47+.206,y+.012,.027),p(-s*.47-.206,y+.012,.027));
  }
  // Recessed gallery: cream stone with dark borders, black glass surrounds.
  b.box('stone:#b9a891',-1,-.16,-3.35,16,.16,6.7);
  b.box(cream,-1,2.99,-3.35,16,.3,6.7);
  b.box('wood:#85634e',-1,0,-6.61,16,3,.18);
  for(const x of [-8.98,6.98]) b.box(dark,x,0,-3.3,.14,3,6.6);
  for(const z of [-.57,-1.98,-3.46,-5.91]) {
    b.floor(dark,-1,z,16,.102,.002);
    for(const x of [-6,-4.2,-2.4,-.6,1.2,3,4.8]) downlight(x,2.99,z);
  }
  b.floor('glass:#e2d3bb',-1,-3.35,16,6.7,.003);
  // The angled showcase on the left return, and glints of housewares in the second bay.
  function cabinet(x,z,w,a) {
    const p=(u,y,v=0)=>[x+u*cos(a)+v*sin(a),y,z-u*sin(a)+v*cos(a)];
    const front=(c,h,H,v)=>b.quad(c,p(-w,h,v),p(w,h,v),p(w,H,v),p(-w,H,v));
    const shelf=(c,y)=>b.quad(c,p(-w,y),p(w,y),p(w,y,-.55),p(-w,y,-.55));
    front('wood:#936544',0,3,-.56); front(black,0,.24,.02); front(black,2.7,3,.02);
    front('glass:#e6d7bd',.24,2.7,.02);
    for(let i=-2;i<=2;i++) b.rod(brass,p(i*w/2,.22),p(i*w/2,2.72),.023,.023,6);
    for(const s of both) b.quad(black,p(s*w,0),p(s*w,3),p(s*w,3,-.57),p(s*w,0,-.57));
    for(let j=0;j<4;j++) {
      const y=.25+j*.6;
      shelf('glass:#e0e4dd',y); front(brass,y-.026,y,0); front('glow:#ffbf70',y+.49,y+.529,-.51);
      for(let i=0;i<7;i++) {
        const [u,,v]=p(w*(i-3)/3.61,y,-.28), r=.1+(i*3+j)%5*.013, h=.21+(2*i+j)%4*.069;
        const profile=(i+j)%3?[[.6*r,0],[r,h*.35],[.94*r,h*.61],[.48*r,h*.83],[.51*r,h],[.39*r,h]]:[[.5*r,0],[.57*r,.05],[1.23*r,.14],[1.27*r,.19],[1.2*r,.19],[.65*r,.09]];
        b.lathe([brass,'stone:#dfcaaa','metal:#a87143','#473630','metal:#bac7b9'][(i+j*3)%5],u,v,y,profile,8);
      }
    }
  }
  cabinet(-6.64,.95,1.715,.55);
  cabinet(2.98,-3.72,2.28,0);
  // Furniture seen through the left door. Cream wraparound seats on splayed oak supports.
  b.box(dark,-4.55,2.67,-2.56,6.4,.33,.32);
  pane('glass:#d6d2c4',-4.55,-2.51,.02,6.4,2.65);
  sign(-4.55,2.366,-2.45,2.67,.369,'','TEHRAN HOME','transparent','#fffaf1');
  for(const s of both) {
    b.box(black,-4.55+s*3.23,0,-2.56,.23,2.99,.34);
    b.box('glow:#ffe1a6',-4.55+s*1.67,1.86,-6.48,2.85,.055,.05);
    for(const t of both) b.rod(oak,[-4.55+s*1.07,0,-4.5+t*.48],[-4.55+s*.94,.75,-4.5+t*.36],.044,.065,6);
  }
  b.box(oak,-4.55,.717,-4.5,2.31,.089,1.08);
  for(const s of both) for(let j=-1;j<=1;j++) {
    const x=-4.55+j*.77,z=-4.5+s*.77;
    b.disc('fabric:#f1ddc2',x,z,.412,.267,.241,.104,12);
    const arc=t=>[x+.296*sin(t),.756,z+s*.257*cos(t)];
    for(let i=-4;i<4;i++) b.rod('fabric:#ead6b9',arc(i*.38),arc((i+1)*.38),.052,.052,6);
    for(const d of both) {
      b.rod(oak,[x+.22*d,0,z-.2*s],arc(d*1.44),.029,.046,5);
      b.rod('fabric:#dac5b1',[x+.16*d,0,z+.19*s],arc(d*.59),.095,.071,6);
    }
  }
  b.lathe(brass,-4.55,-4.5,.806,[[.13,0],[.205,.18],[.115,.38],[.13,.436]],12);
  for(let i=0;i<19;i++) {
    const x=-4.55+.48*cos(i*2.4), y=1.44+(i%5)*.084, z=-4.5+.28*sin(i*2.4);
    b.rod('#5e642e',[-4.55,1.18,-4.5],[x,y,z],.009,.006,4);
    b.ball(['#a43331','#f2c08a','#c06c48','#f7dec0'][i%4],x,y,z,.101,.118,.089,6);
  }
}
