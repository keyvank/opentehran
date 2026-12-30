export const section = {
  title: 'Ice Box · public skating and the three-bank grandstand',
  fa: 'پیست یخ آیس‌باکس و جایگاه تماشاگران',
  photos: [
    'https://iranmall.com/branch/139',
    'https://panel.iranmall.com/uploads/2026-08-20-14-11-38-2101073-066aee72edec448e802fa54fbf7fc431.webp',
    'https://panel.iranmall.com/uploads/2026-08-20-14-11-39-5119142-f0d7faa79a9b468a9f8edf87fa927d9a.webp',
    'https://commons.wikimedia.org/wiki/File:Iranmall_Ice_skating.jpg',
    'https://commons.wikimedia.org/wiki/File:Iran_Mall,_patinoire,_T%C3%A9h%C3%A9ran.jpg',
    'https://commons.wikimedia.org/wiki/File:Iran_men%27s_ice_hockey_league_in_Tehran,_2023.jpg',
    'https://panel.iranmall.com/uploads/2026-07-14-15-24-49-9577569-e9a5c2879fb146c48cad5deff090e5d2.jpg'
  ],
  observed: 'Yellow kick plates, blue rails, hockey circles under the public session, blue seal trainers and triangular dividers. Three white seat banks with a raised tan centre box face two levels of projecting glass bays. Pastel box lights alternate with four-lamp tracks.',
  estimated: 'Approximate 60 × 30 m sheet, radii, rises and gallery depths. Public-session equipment from the Commons views with the open banner-front stand from the mall gallery. Simplified displays, sponsors, ice reflections and shops beyond the glass.',
  camera: [-8.1,1.65,23], target: [0.6,4.24,0]
};

export function draw(b,sign) {
  const {sin,cos,PI}=Math, sides=[-1,1], box=(...a)=>b.box(...a), q=(...a)=>b.quad(...a), floor=(...a)=>b.floor(...a);
  const milk='plaster:#eef3f6', frost='#bad9dd', steel='metal:#9baeb7', dark='#252e40', pane='glass:#ace0eb', lit='glow:#fff9ed';
  const blue='#163a85', navy='#15296a', sky='#1382c7', red='#d68081', line='#8399bf', ice='#e5eff6';
  const vertical=(k,a,c,y,h)=>q(k,[a[0],y,a[1]],[c[0],y,c[1]],[c[0],y+h,c[1]],[a[0],y+h,a[1]]);
  const arc=(k,x,z,r,w,y,t=0,len=2*PI,n=64)=>{
    const p=(i,d)=>[x+d*cos(t+len*i/n),y,z+d*sin(t+len*i/n)];
    for(let i=0;i<n;i++) q(k,p(i,r),p(i+1,r),p(i+1,r-w),p(i,r-w));
  };
  // Flat artwork on the ice, fabric and boards, in the plane of each surface.
  const stroke=(p,k,x,y,u,v,r)=>{
    const d=r/Math.hypot(u-x,v-y),a=(v-y)*d,h=(x-u)*d;
    q(k,p(x+a,y+h),p(u+a,v+h),p(u-a,v-h),p(x-a,y-h));
  };
  const orbit=(p,k)=>{
    for(let i=0;i<4;i++) {
      const a=i*PI/4,f=t=>[cos(t)*cos(a)-.45*sin(t)*sin(a),cos(t)*sin(a)+.45*sin(t)*cos(a)];
      for(let j=0;j<14;j++) stroke(p,k,...f(j*PI/7),...f((j+1)*PI/7),.051);
    }
  };
  const badge=(p,faded=false)=>{
    for(const [i,s] of ['3','034','0234','01234','0134','56'].entries()) for(const c of s) {
      const [x,y,u,v]=[[0,0,1,0],[1,0,1,1],[0,.5,1,.5],[0,0,0,1],[0,1,1,1],[0,0,1,1],[1,0,0,1]][c];
      stroke((a,h)=>p(i*1.35+a+.32*h-4,h-.5),faded?'#aab8ca':i<3?blue:dark,x,y,u,v,.113);
    }
  };
  // Radiused dasher panels, return lip, clear shields and cool falloff on the ice.
  box('tile:#c1bdbe',0,-.31,0,53,.28,77);
  floor(ice,0,0,30,44,0);
  function panel(a,c,id,open=false) {
    const p=(t,d=0)=>[0,1].map(j=>(1-t)*(a[j]+a[j+2]*d)+t*(c[j]+c[j+2]*d));
    const strip=(k,y,h,d=0)=>vertical(k,p(0,d),p(1,d),y,h);
    const shelf=(k,y,d,e)=>q(k,...[[0,d],[1,d],[1,e],[0,e]].map(([t,r])=>{const [x,z]=p(t,r);return [x,y,z]}));
    shelf('#d3e2ef',.003,-.83,-.18); shelf('#b2c7d7',.003,-.18,0);
    strip('#edb535',0,.16); strip(id%6<2?navy:id%6===4?'#edf0ef':'#f9faf9',.16,.85);
    strip(blue,1.01,.07); shelf(blue,1.08,-.013,.16); strip(milk,0,1.08,.16);
    if(id%6===4) vertical(sky,p(.12,-.01),p(.88,-.01),.31,.1);
    if(!open) { strip(pane,1.08,1.98,.09); vertical(steel,p(0,.088),p(.021,.088),1.08,1.98); strip(steel,3.06,.029,.09); }
  }
  for(const s of sides) {
    floor(ice,0,26*s,14,8,0);
    for(let i=0;i<22;i++) panel([15*s,2*i-22,s,0],[15*s,2*i-20,s,0],i,s>0&&i>=4&&i<18);
    for(let i=0;i<8;i++) panel([1.75*i-7,s*30,0,s],[1.75*i-5.25,s*30,0,s],i+3);
    for(const u of sides) {
      const corner=i=>{const x=s*cos(i*PI/16),z=u*sin(i*PI/16);return [7*s+x*8,22*u+z*8,x,z]};
      for(let i=0;i<8;i++) panel(corner(i),corner(i+1),i+1);
      for(let i=0;i<8;i+=2) q(ice,[7*s,0,22*u],...[i,i+1,i+2].map(j=>[corner(j)[0],0,corner(j)[1]]));
      const x=7*s,z=20*u;
      arc(red,x,z,4.5,.061,.012); b.disc(red,x,z,.007,.3,.3,.008,18); b.disc(red,x,7.3*u,.007,.3,.3,.008,16);
      for(const i of sides) for(const j of sides) {
        floor(red,x+i*.81,z+j*.56,.91,.055,.014); floor(red,x+i*.38,z+j*1.12,.055,1.15,.014);
        floor(red,x+i*4.68,z+j*.89,.56,.052,.014);
      }
    }
    floor(line,0,8.8*s,30,.3,.009); floor(red,0,26.5*s,27.18,.06,.01);
    arc(red,0,26.5*s,1.84,.06,.012,s>0?PI:0,PI,24);
  }
  arc(line,0,0,4.5,.068,.013); floor(red,0,0,30,.28,.009);
  badge((u,v)=>[-v*1.25,.017,-u*.81],true);
  for(let i=0;i<39;i++) arc(i%2?'#f7fafb':'#d6e5ec',11*sin(23*i),19*cos(11*i),2+i%4,.014,.005,i,.99,9);
  // Folded dividers, then the moulded skating aids with tail grips and flipper runners.
  for(const x of [-11,-5.7,0,5.7,11]) {
    const w=x?1.09:.59;
    floor('#a1b7cc',x,0,2*w+.09,.72,.021);
    for(const s of sides) q(sky,[x-w,.03,s*.29],[x+w,.03,s*.29],[x+w,.69,0],[x-w,.69,0]);
    box(blue,x-w,.045,0,.05,.05,.56); box(blue,x+w,.045,0,.05,.05,.56);
  }
  sign(0,.35,.25,1,.28,'','ICEBOX','transparent','#f7ffff');
  for(const s of sides) {
    orbit((x,y)=>[s*5.7+.16*x,.36+.14*y,.16-.0615*y],milk);
    orbit((x,y)=>[s*11+.16*x,.36+.14*y,.16-.0615*y],milk);
  }
  for(const [x,z,d] of [[-7.47,17.42,1],[-.35,10.8,-1],[9,-4,1],[-4,-9,-1]]) {
    const oval=(k,t,y,v,w,h,l,n=7)=>b.ball(k,x+t*d,y,z+v,w,h,l,n);
    b.disc('#c3d6e6',x,z,.014,.67,.33,.006,18); b.disc('#93aabf',x,z,.021,.5,.24,.004,14);
    oval(sky,0,.248,0,.403,.241,.205,10); oval(sky,.346,.318,0,.219,.149,.166,9);
    oval('#247ac0',.516,.324,0,.11,.08,.102,7);
    b.rod(sky,[x-d*.28,.242,z],[x-d*.524,.809,z],.15,.048,8);
    b.rod('#0869a5',[x+.16*d,.425,z],[x+.16*d,.542,z],.033,.014,6);
    for(const u of sides) {
      oval('#12294c',.444,.365,.135*u,.025,.024,.021,4);
      oval('#0866ac',-.122,.085,.19*u,.356,.072,.077,7);
      b.rod(sky,[x-d*.514,.78,z],[x-d*.572,.82+.143*u,z+.193*u],.06,.017,7);
    }
  }

  // The spectator side: benches in front of stepped concrete with four stair aisles.
  box('stone:#494546',25.5,0,0,.36,18,77);
  box(milk,23.91,8.68,0,2.86,3.08,35);
  box('#8b9497',24.45,3.8,0,2.06,.65,32);
  for(let i=-6;i<=6;i++) box(i%2?'#555765':'#333b4b',24.67,11.76,i*2.7,.1,3.95,2.66);
  for(const z of [-19.6,0,19.6]) box('stone:#e2dace',z?16.8:24.48,0,z,1.52,17.8,1.68);
  box('#6b767d',21,0,0,7.8,1,31.8);
  for(const z of [-9.1,0,9.1]) {
    box('wood:#b17b50',15.8,.46,z,.51,.095,8.87);
    box(pane,16.57,.96,z,.045,2.1,9.1); box(steel,16.57,3.06,z,.05,.043,9.1);
    for(const u of sides) box(pane,15.82,1.04,z+u*4.55,1.48,2,.045);
  }
  for(const z of [-15.3,-5.1,5.1,15.3]) for(let i=0;i<16;i++) {
    const x=17.15+.4*i,y=1+.216*i;
    vertical('#5a666b',[x,z-.63],[x,z+.63],y-.216,.216);
    floor('#848e94',x+.2,z,.4,1.26,y); vertical('#f9faf9',[x-.01,z-.63],[x-.01,z+.63],y-.05,.05);
  }
  for(const c of [-10.2,0,10.2]) for(let r=0;r<8;r++) {
    const x=17.15+.8*r,y=1+.432*r, vip=!c&&r>=5;
    box('#57616b',x+.4,.91,c,.8,y-.91,8.96);
    if(vip&&r!==7) continue;
    const n=vip?10:r===0&&c?10:17;
    for(let i=0;i<n;i++) {
      const z=c+(i-(n-1)/2)*.525-(c&&r===0?Math.sign(c)*1.83:0);
      const p=(s,a,h,w=.238)=>[x+a,y+h,z+s*w];
      q(vip?'#9c785c':'#d8dcde',p(-1,.11,.39),p(1,.11,.39),p(1,.58,.39),p(-1,.58,.39));
      q(vip?'#c8996e':'#f9f8f3',p(-1,.54,.27),p(1,.54,.27),p(1,.648,.77),p(-1,.648,.77));
      q(vip?'#e1ba91':'#edeceb',p(-1,.648,.77),p(1,.648,.77),p(1,.67,.84,.186),p(-1,.67,.84,.186));
      vertical('#5e6a76',[x+.61,z-.04],[x+.61,z+.04],y+.645,.045);
    }
  }
  box(pane,21.18,2.8,0,.05,1.62,6); box(steel,21.18,4.42,0,.066,.06,6);
  for(const s of sides) {
    b.rod(steel,[17.15,1.9,16*s],[23.55,5.35,16*s],.05);
    box('#1c2028',25.1,4,8.9*s,.16,5.6,15.6);
    for(let i=0;i<6;i++) box(steel,25,5.6,s*(6.65+.65*i),.08,2.65,.046);
    for(let i=0;i<5;i++) box('#202632',21.3-.022*i*i,7.9-i*.44,s*12,.79,.407,.89);
    b.rod(steel,[21.3,8.3,s*12],[21.3,8.68,s*12],.036);
    for(const y of [4.1,9.98]) {
      box(milk,20.7,y,24.3*s,9.3,1.78,13.8);
      box(pane,16.05,y+1.78,24.3*s,.05,1.06,13.8);
      box(steel,16.05,y+2.84,24.3*s,.06,.053,13.8);
      box('glow:#8cd7ff',18.5,y-.03,24.3*s,.18,.04,11.9);
    }
    box(milk,20,8.68,s*11,5,3.08,12.9);
    box('fabric:#f6f7f6',17.45,8.6,s*13.4,.04,4.24,1.17);
    for(const u of sides) q(u>0?'#229467':'#c33348',[17.42,10.7+u*2.12,s*13.4-.585],[17.42,10.7+u*2.12,s*13.4+.585],
      [17.42,11+u*.88,s*13.4+.585],[17.42,10.4+u*.88,s*13.4-.585]);
    const emblem=(x,y)=>[17.405,10.7+y,s*13.4+x];
    stroke(emblem,'#bb3436',0,-.34,0,.33,.041);
    for(const u of sides) for(const r of [.22,.32]) for(let i=0;i<8;i++) {
      const f=t=>[u*r*sin(t*PI/8),.3*cos(t*PI/8)];
      stroke(emblem,'#bb3436',...f(i),...f(i+1),.023);
    }
    box('fabric:#f6f7f6',16.65,8.6,4.3*s,.05,4.24,1.17);
  }
  box(milk,19.2,8.68,0,5,3.08,9.1); box(pane,17.42,11.76,0,.05,1.09,35);
  badge((x,y)=>[16.61,10.7+.402*x,4.3-.7*y]);
  orbit((x,y)=>[16.61,11.67+.4*y,-4.3+.44*x],blue);
  box('#3185d3',20.5,2.4,-18,6.1,2.03,.22);
  sign(20.5,3.45,-17.87,5,1.52,'','ICEBOX','transparent','#102551');
  sign(14.98,.59,-8,3.6,.72,'بازار بزرگ ایران','','transparent','#f9ffff',-PI/2);

  // Three shopping fronts in local coordinates; v measures inward from the slab edge.
  for(const wall of [-1,0,1]) {
    const span=wall?42:76, pt=(u,v)=>wall?[-wall*u,wall*(31-v)]:[-16+v,-u];
    const slab=(k,u,v,y,w,d,h)=>{const [x,z]=pt(u,v);box(k,x,y,z,wall?w:d,h,wall?d:w)};
    const face=(k,u,v,y,w,h)=>vertical(k,pt(u-w/2,v),pt(u+w/2,v),y,h);
    slab('stone:#aaa49e',0,-7.2,0,wall?52:77,.25,17.8);
    for(let j=0;j<3;j++) {
      const y=j*5.88,n=wall?20:36;
      for(let i=0;i<n;i++) {
        const u=(i+.5-n/2)*span/n;
        face(['#5a5862','#344c5e','#bfa88f','#746458'][Math.floor(i/3+j)%4],u,-6.8,y,span/n,3.96);
        face(steel,u,-6.73,y,.052,3.96); face(i%5?'#ffe6c3':lit,u,-6.72,y+3.12,span/n-.08,.099);
        if(i%3===0) {
          face(dark,u,-6.68,y,1.75,2.9); face(j?'#6d7886':'#ebc8a9',u,-6.62,y,1.59,2.74);
          face(lit,u,-6.6,y+2.59,1.24,.095);
        }
      }
      for(let i=-1;i<=1;i++) slab('stone:#dedad6',i*(wall?11:20),-3.25,y,1.44,1.44,5.88);
      if(!j) continue;
      slab(milk,0,-3.46,y-1.86,span,6.92,1.86); face(pane,0,.012,y,span,1.08); face(steel,0,.02,y+1.08,span,.052);
      for(let i=0;i<n;i++) {
        const u=(i+.5-n/2)*span/n,[x,z]=pt(u,-2.36);
        face(steel,u,.025,y,.033,1.08); floor(lit,x,z,wall?1.38:.084,wall?.084:1.38,y-1.876);
      }
      const bays=wall<0?(j===1?[-14,0,7,15]:[-8,4,13]):wall?[13,-14]:[-26,-17,-8,10,19,27];
      for(const u of bays) {
        slab(frost,u,.82,y-2.18,5.92,1.68,2.18); slab(pane,u,1.62,y,5.92,.06,1.08);
        slab(steel,u,1.656,y+1.08,5.98,.05,.057);
        for(let i=-2;i<=2;i++) {
          face('#839ba4',u+i*1.47,1.67,y-2.18,.027,3.26);
          for(const h of [-1.96,-.18,.2]) face(steel,u+i*1.47+.086,1.68,y+h,.079,.077);
        }
      }
    }
  }
  // The two lifts of escalator rise behind the glass returns of the left gallery.
  for(const y of [0,5.88]) for(const u of [-12,19]) {
    const p=(d,h,x)=>[x,y+5.88*d+h,u-5+10*d];
    q(dark,p(0,0,-21.5),p(1,0,-21.5),p(1,0,-19.5),p(0,0,-19.5));
    for(const x of [-21.5,-19.5]) {
      q(steel,p(0,0,x),p(0,-.74,x),p(1,-.74,x),p(1,0,x)); q(pane,p(0,0,x),p(1,0,x),p(1,.96,x),p(0,.96,x));
      b.rod(dark,p(0,.98,x),p(1,.98,x),.054); b.rod(lit,p(0,-.64,x),p(1,-.64,x),.042);
    }
  }
  box(blue,-15.88,9.9,.6,.22,1.84,12.6);
  sign(-15.75,10.82,1.28,10.6,1.79,'بازار بزرگ ایران','','transparent','#f4f8ff',PI/2);
  orbit((x,y)=>[-15.74,10.82+.67*y,-4.72-.71*x],milk);
  box('glow:#69c7ee',-7,3.81,-30.74,7.72,2.06,.25);
  sign(-7,4.84,-30.586,7.32,1.73,'','IranMall','transparent','#153577');
  sign(0,.58,-29.97,3.2,.73,'','IranMall','transparent','#ffffff');
  for(const s of sides) for(let j=0;j<5;j++) for(let i=0;i<3;i++) {
    const x=-10+j*1.53,y=4.84+s*.8,r=.145+.06*(j%2),a=i*PI/3;
    b.rod(lit,[x-r*cos(a),y-r*sin(a),-30.58],[x+r*cos(a),y+r*sin(a),-30.58],.016,.016,4);
  }
  // Stepped screen at the opposite end and the small hockey panel over the far balcony.
  for(let i=0;i<6;i++) box(['#e1f3fc','#bcd9ee','#81a9d8','#4b7fab','#315571','#204372'][i],i%2-.5,3.6+1.57*i,30.64,16+i%3,1.57,.48);
  box('#315674',-1.8,9.72,-30.86,5.92,2.1,.32); box('#b7d7e5',-1.8,9.73,-30.67,5.9,.48,.068);
  for(const s of sides) {
    let layer=0;
    const p=(x,y)=>s>0?[-3.72*x,8.29+4*y,30.37-layer]:[-1.8+x,10.78+y,-30.57+layer];
    const ink=(...a)=>{layer+=.002;stroke(p,...a)};
    ink('#183651',-1.75,-.24,1.75,-.24,.17);
    for(let i=-4;i<=4;i++) ink('#89c9e6',i*.36,-.24,i*.36+.17,-.24,.023);
    ink(dark,-.81,-.13,-.41,-.26,.152); ink('#acdeec',-.66,.49,-.61,-.079,.246);
    for(const x of [-.88,-.43]) {
      ink('#b3e1f3',x,-.29,x-.28,-.71,.105); ink(dark,x-.27,-.7,x-.46,-.81,.066);
    }
    ink('#cae5ec',-.56,.8,-.52,.59,.131); ink(dark,-.54,.59,-.43,.56,.093);
    ink(dark,-.94,.24,.68,-.78,.024); ink(dark,.65,-.78,1.05,-.76,.051);
    ink('#8db6cd',-.46,.48,-.29,-.15,.084); ink('#9dc2d6',-.72,.48,-1,.3,.103);
  }

  // Opal ceiling boxes in the central raft; banks of four floods and side strip lights.
  box(milk,0,17.7,0,53,.27,77);
  for(let i=0;i<10;i++) for(let j=0;j<5;j++) {
    const x=5.5*j-11,z=6*i-27,v=(7*i+3*j)%11;
    if(v<8) {
      const k=['#c2d7fe','#c2ecdf','#eceff5','#f6dddb'][v%4],h=.88+.35*(v%3),w=2.3+v%3;
      box(k,x,17.7-h,z,w,h,2.85); floor('glow:'+k,x,z,w-.1,2.75,17.68-h);
    }
    box(dark,x,17.47,z+2.55,2.06,.22,.33);
    for(let t=0;t<4;t++) floor(lit,x-.78+t*.52,z+2.55,.314,.273,17.45);
    for(const s of sides) floor(lit,s*(15+j*2.1),z,j%2?.125:1.79,j%2?3.6:.124,17.65);
  }
}
