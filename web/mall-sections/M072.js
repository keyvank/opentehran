// Balad, Velenjak Galleria: poi_photo-1171988 (steps), poi_photo-884987
// (full portico) and poi_photo-1171986 (projection of the outer order).
export const section = {
  title: 'Galleria’s split stair and fluted entrance portico',
  fa: 'پلکان و ایوان ستون‌دار ورودی گالریا در ولنجک',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/c4f0c6789703478e91069247257d0f1c-IMG_20220908_113229.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/964a3337333d4569a74103914328580a-ei_1647160819456.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/aa46a917443b41839d0ed1d0a0fa4c89-IMG_20220908_113601.jpg',
  ],
  observed: 'A planter splits the lower steps off centre. White letters and a tilted red heart stand on a lime plinth between the upper rails. Beyond the poster-clad piers, the soffit curves out over a second pair of fluted shafts. Four red ALBAIK panels in pedimented surrounds sit above the gold bilingual entrance name.',
  estimated: 'Scaled from the stair users and door leaves. Rise, street grade, depth of the recess, planting and the bowed profiles are approximate. The study ends at the cinema panel; poster graphics are reduced to shapes and colours.',
  camera: [.96, 1.67, 13.35], target: [0, 4.58, 0],
};

export function draw(b, sign) {
  const pale='stone:#f4e9d8', stone='stone:#dfcdb8', shade='stone:#bda891', reveal='stone:#8c7764';
  const iron='metal:#252931', silver='metal:#b4b1a7', gold='metal:#c9984e', ink='#1c2028', white='#fffdf3';
  const {sin,cos,PI}=Math, sides=[-1,1], box=(...a)=>b.box(...a);
  // Front-facing bands, optionally returned in depth for the free-standing letters.
  function arc(k,x,y,z,r,w,start=0,end=2*PI,d=0,n=20) {
    const p=(i,t,h=0)=>[x+t*cos(start+(end-start)*i/n),y+t*sin(start+(end-start)*i/n),z-h];
    for(let i=0;i<n;i++) {
      b.quad(k,p(i,r),p(i+1,r),p(i+1,r-w),p(i,r-w));
      if(d) {
        b.quad(k,p(i,r,d),p(i+1,r,d),p(i+1,r-w,d),p(i,r-w,d));
        for(const t of [r,r-w]) b.quad(k,p(i,t),p(i+1,t),p(i+1,t,d),p(i,t,d));
      }
    }
  }
  function emblem(k,x,y,z,r) {
    arc(k,x,y,z,r,.26*r,.32*PI,2.04*PI);
    const p=(a,h)=>[x+a*r,y+h*r,z+.004];
    for(const a of [-.25,.1]) b.quad(k,p(-.18,a),p(.18,a+.54),p(1.37,a+1.23),p(.99,a+.72));
  }
  // Sloping charcoal apron. The paving swallows the lowest risers at the uphill end.
  const grade=x=>Math.max(0,.096-.052*x);
  box('concrete:#96928c',0,-.52,8.52,21.6,.24,2.74);
  for(let i=-18;i<18;i++) for(let j=0;j<4;j++) {
    const x=i*.6,z=4.99+j*.54, p=(a,c,h=0)=>[x+a,grade(x+a)+h,z+c];
    b.quad((i+j)%3?'stone:#484a4b':'stone:#525556',p(0,0),p(.6,0),p(.6,.54),p(0,.54));
    b.quad(ink,p(0,0,.002),p(.008,0,.002),p(.008,.54,.002),p(0,.54,.002));
    b.quad(ink,p(0,0,.002),p(.6,0,.002),p(.6,.006,.002),p(0,.006,.002));
    if(j===3) for(let u=0;u<2;u++) {
      const a=.54+u*.31,h=-u*.16;
      b.quad(shade,p(0,a,h),p(.6,a,h),p(.6,a+.31,h),p(0,a+.31,h));
      b.quad('stone:#938e86',p(0,a+.31,h),p(.6,a+.31,h),p(.6,a+.31,h-.16),p(0,a+.31,h-.16));
    }
  }
  box(stone,0,-.09,-3.04,16.8,1.89,6.22);
  box(stone,0,-.09,2.95,21.6,.84,1);
  for(const s of sides) box(stone,7.305*s,-.09,4.3,6.99,.84,1.7);
  for(const [z0,h,n] of [[5.15,0,5],[2.45,.75,7]]) for(let i=0;i<n;i++) {
    const z=z0-i*.34,y=h+.15*(i+1), w=h?16.8:7.62;
    box(i>1 && h?shade:stone,0,-.08,z-.17,w,y+.08,.34);
    box('stone:#624c41',0,y-.066,z,w,.03,.018);
    box(i>1 && h?stone:pale,0,y-.035,z-.158,w,.037,.365);
    for(const s of sides) b.floor('stone:#87665b',s*1.94,z-.07,3.5,.049,y+.005);
  }
  for(const [z,y,n,xs] of [[4.7,.3,3,[-2.94,1.52]],[2.36,.9,6,[-1.57,1.57,-3.04,3.04]]]) for(const x of xs) {
    for(let j=0;j<=n;j+=3) {
      box(silver,x,y+j*.15,z-j*.34,.068,.88,.094);
      box(iron,x,y+j*.15+.67,z-j*.34,.074,.09,.10);
    }
    b.rod(silver,[x,y+.8,z+.17],[x,y+.96+n*.15,z-.34*n-.17],.036,.036,10);
  }
  // Cut-out I / heart / GALLERIA sculpture.
  box('#cfe030',0,1.054,1.94,2.91,.37,.31);
  const X=u=>.48*(u-2.92), Y=v=>1.424+.48*v;
  const bar=(x,y,w,h)=>box(white,X(x+w/2),Y(y),1.94,.48*w,.48*h,.14);
  function lean(x,v,dx,h) {
    const p=(u,t,z)=>[X(x+u+t*dx),Y(v+t*h),z];
    for(const z of [1.87,2.01]) b.quad(white,p(0,0,z),p(.23,0,z),p(.23,1,z),p(0,1,z));
    for(const u of [0,.23]) b.quad(white,p(u,0,1.87),p(u,1,1.87),p(u,1,2.01),p(u,0,2.01));
  }
  arc(white,X(.48),Y(.5),2.01,.239,.105,.14*PI,2*PI,.14,24);
  bar(.49,.39,.49,.18); bar(.76,.25,.19,.19);
  for(const x of [.96,4.96]) { lean(x,0,.33,1); lean(x+.65,0,-.33,1); bar(x+.19,.21,.53,.18); }
  for(const x of [1.86,2.51,3.16,3.88,4.71]) { bar(x,0,.22,1); if(x<3.8) bar(x+.22,0,.42,.19); }
  for(const y of [.41,.81]) { bar(3.38,y,.46,.19); bar(4.10,y,.27,.19); }
  arc(white,X(4.37),Y(.705),2.01,.1416,.0912,-PI/2,PI/2,.14,12);
  lean(4.44,0,-.23,.46); bar(.03,1,.24,.96);
  for(const t of [0,.055]) {
    const k=t?'#e30039':white, r=.48*(.32-t), z=2.012+t*.1;
    box(k,X(.66),Y(1.33)-r,z-.07,2*r,2*r,.14);
    for(const a of [0,1]) arc(k,X(.66)+r*a,Y(1.33)+r*(1-a),z,r,r-.001,-a*PI/2,PI-a*PI/2,.14,10);
  }
  // Dark glass behind the two sliding pairs and the brushed-steel transom.
  box('#20232a',0,1.8,-5.95,13.6,3.22,.14);
  for(const x of [-4.6,-3.4,-1.21,0,1.21,3.4,4.6]) box(silver,x,1.8,-5.55,.105,3.23,.14);
  for(const y of [1.81,4,4.98]) box(silver,0,y,-5.54,9.3,y===4?.17:.065,.16);
  for(const s of sides) {
    for(const x of [.56,1.73,2.85,4]) {
      box(x===4?'#2a2a2b':'#35434b',x*s,1.82,-5.8,1.04,3.14,.04);
      box('glass:#728d98',x*s,1.84,-5.59,1.105,3.15,.016);
      if(x!==4) emblem('#d5d4cb',x*s,3.29,-5.46,.079);
    }
    for(const t of sides) {
      box(silver,2.305*s+t*.036,1.84,-5.47,.038,2.16,.054);
      const p=(u,v)=>[s*(2.3+t*(u+.48*v)),4.17+.8*v,-5.69];
      b.quad('#566068',p(.16,0),p(.26,0),p(.26,1),p(.16,1));
    }
    box(iron,s*2.305,4.05,-5.43,.22,.055,.064);
  }
  box(stone,0,5.04,-5.73,13.6,.74,.39);
  emblem(gold,0,5.4,-5.47,.268);
  sign(-1.91,5.4,-5.45,2.99,.48,'','Galleria Center','transparent','#815126');
  sign(1.91,5.4,-5.45,2.99,.53,'مرکز خرید گالریا','','transparent','#815126');
  for(const s of sides) {
    // The stone wall steps back at the middle. Individual corbels, reveals and tympana.
    const z=s<0?-2.94:-3.53;
    box(stone,3.38*s,5.78,z-1.42,6.76,4.45,2.84);
    for(let i=0;i<14;i++) box(shade,3.38*s,6+i*.3,z,6.76,.009,.012);
    for(const [y,d] of [[5.79,.06],[5.87,.09],[6.26,.08],[6.47,.12],[6.56,.19]])
      box(pale,3.38*s,y,z,6.76,.057,2*d);
    for(const x of [s*1.87,s*3.98]) {
      box(reveal,x,7.12,z+.028,1.25,2.3,.06);
      box('fabric:#a02524',x,7.17,z+.067,1.09,2.19,.035);
      arc('#f6cb85',x,8.81,z+.09,.285,.027); arc('#e9a445',x,8.8,z+.092,.17,.112,0,1.48*PI);
      sign(x,7.93,z+.099,1.02,1.06,'البيك','ALBAIK','transparent','#ffce7d');
      for(const u of sides) {
        const a=x+.71*u;
        box(pale,a,7.07,z+.13,.196,2.52,.23);
        for(const [y,w,h] of [[6.78,.17,.32],[7,.31,.12],[7.14,.25,.46],[9.46,.26,.12]])
          box(stone,a,y,z+.155,w,h,.28);
      }
      for(const y of [7.05,9.49,9.61]) box(pale,x,y,z+.16,1.76,.1,.34);
      b.quad(stone,[x-.88,9.71,z+.26],[x+.88,9.71,z+.26],[x+.01,10.06,z+.26],[x-.01,10.06,z+.26]);
      for(const u of sides) b.rod(pale,[x+.91*u,9.7,z+.31],[x,10.09,z+.31],.051,.051,5);
    }
    // Curved side glazing and stone spandrel behind the free-standing inner order.
    const side=(i,h)=>[s*(6.73+.042*i*i),h,-5.94+1.39*i];
    for(let i=0;i<6;i++) for(const [lo,hi,k] of [[.75,4.94,'#91969b'],[4.94,7.16,stone],[7.16,7.29,pale],[7.29,9.89,'#242931'],[9.89,10.23,stone]]) {
      b.quad(k,side(i,lo),side(i+1,lo),side(i+1,hi),side(i,hi));
      if(hi===4.94 || hi===9.89) b.rod(iron,side(i,lo),side(i,hi),.017);
    }
    box(stone,s*9.39,-.08,-1.7,2.82,14.78,8.82);
    box(stone,s*7.52,10.23,.99,1.54,4.47,2.25);
    for(const y of [4.81,4.92,5.19,10.23,10.31,10.55]) box(pale,s*9.39,y,2.89,2.94,.07,1.19);
    for(const [a,z0,w,lo,hi] of [[4.56,4.22,1.24,.75,14.7],[5.22,.57,.91,1.05,10.23],[5.16,-4.72,.92,1.8,5.78],[8.65,2.77,1.27,.75,14.7]]) {
      const x=a*s,h=lo+(a===4.56?1.54:1.04);
      box(stone,x,lo,z0,w,hi-lo,w);
      for(const [y,t] of [[lo,.108],[h-.14,.13],[h-.065,.086],[h,.052],[hi-.25,.048],[hi-.13,.12],[hi-.056,.16]])
        box(pale,x,y,z0,w+t*2,.056,w+t*2);
      for(let j=-6;j<=6;j++) {
        const u=j*w*.064;
        if(a!==4.56 || Math.abs(j)>1) box(pale,x+u,h+.05,z0+w/2,w*.039,hi-h-.28,.052);
        box(pale,x-s*w/2,h+.05,z0+u,.052,hi-h-.28,w*.039);
      }
      if(a===4.56) {
        box(pale,x,.86,z0+.654,.9,1.14,.09); box(stone,x,.94,z0+.698,.77,.98,.036);
        box(pale,x-.65*s,.94,z0,.1,1.04,.71); box(ink,x-.708*s,1.02,z0,.025,.88,.57);
        for(const u of [-1,0,1]) box(gold,x-.73*s,1.04,z0+u*.124,.038,u?.66:.78,.103);
        for(const t of [0,1]) {
          const wrap=(k,y,d,w,h,l)=>box(k,x-s*t*d,y,z0+(1-t)*d,t?l:w,h,t?w:l);
          wrap(silver,2.48,.69,1.24,1.84,.12); wrap('#233545',2.52,.763,1.16,1.76,.046);
          wrap(s<0?'#576d76':'#886c65',2.95,.788,1.14,1.17,.012);
          const point=(u,y,v)=>[x+(1-t)*u-s*t*v,y,z0+t*u+(1-t)*v];
          for(let j=0;j<3;j++) {
            const u=.33*(j-1),h=3.71+.107*sin(1+j+s),v=.798+.004*j;
            b.quad(j===1?'#354e54':'#3e4148',point(u-.23,2.97,v),point(u+.23,2.97,v),point(u+.11,h,v),point(u-.10,h-.06,v));
            b.quad('#b7a08a',point(u-.06,h-.06,v+.002),point(u+.075,h,v+.002),point(u+.12,h+.213,v+.002),point(u-.09,h+.168,v+.002));
          }
          b.quad('#dfdaca',point(-.49,3.33,.81),point(.11,3.17,.81),point(.45,3.39,.81),point(-.06,3.28,.81));
          for(let i=0;i<4;i++) wrap(i===0?white:'#96a8a9',2.64+.086*i,.789,.57+.15*sin(i),.025,.016);
        }
      }
    }
  }
  // Projecting bowed soffit and stacked fillets, with two fields of recessed pin spots.
  box(stone,0,10.23,-3.18,16.8,4.47,6.12);
  for(let i=-10;i<10;i++) {
    const p=(j,y,t)=>[j*.84,y,2.13-.017*j*j+t];
    b.quad('plaster:#e1d3bf',[i*.84,10.23,-.12],[(i+1)*.84,10.23,-.12],p(i+1,10.23,0),p(i,10.23,0));
    let y=10.23,d=0;
    for(const [h,t,k] of [[.06,0,pale],[.12,.06,stone],[.07,.08,pale],[.1,.04,shade],[.25,.04,stone],[.09,.12,pale],[.09,.16,stone]]) {
      b.quad(k,p(i,y,d),p(i+1,y,d),p(i+1,y+h,t),p(i,y+h,t)); y+=h; d=t;
    }
    b.quad(stone,p(i,y,d),p(i+1,y,d),[(i+1)*.84,y,-.12],[i*.84,y,-.12]);
  }
  box(silver,0,11.31,-.076,6.53,2.92,.17); box('#283656',0,11.41,.03,6.34,2.72,.079);
  arc('#a4b6c8',-1.8,12.66,.08,.68,.095);
  for(let i=0;i<5;i++) arc('#7c94af',-1.8+.41*cos(i*1.257),12.66+.41*sin(i*1.257),.085,.196,.05);
  for(const [y,z,n,m] of [[10.23,-2.36,9,4],[5.78,-5.16,7,2]]) for(let j=0;j<m;j++) for(let i=0;i<n;i++) {
    const x=(i-(n-1)/2)*1.32,a=z+j*(m===4?1.24:.96)-.022*x*x;
    b.rod(iron,[x,y-.025,a],[x,y,a],.085,.085,8);
    b.rod('glow:#ffe4b2',[x,y-.03,a],[x,y-.032,a],.061,.001,8);
  }
  // Copings, clipped shrubs and pleated fan palms along the processional stair.
  function bed(x,z,w,d,y,h) {
    box(stone,x,y,z,w,h-y-.05,d); box(pale,x,h-.05,z,w+.08,.05,d+.08);
    b.floor('#524339',x,z,w-.13,d-.13,h+.005);
  }
  function bush(x,y,z,r,h) {
    b.ball('#334723',x,y+h,z,r,h,r,9);
    for(let i=0;i<122;i++) {
      const a=i*2.4,v=i/61-1,f=Math.sqrt(1-v*v),u=r*f*cos(a),w=r*f*sin(a);
      const p=(t,j,k)=>[x+t*u-j*sin(a),y+h*(1+t*v)+k,z+t*w+j*cos(a)];
      b.quad(['#73863a','#4d6b31','#637935','#324d2b'][i%4],p(.92,0,-.08),p(1.03,-.078,0),p(1.085+.08*sin(i),0,.1),p(1.03,.078,0));
    }
  }
  bed(-1.49,4.27,1.21,2.1,0,.91); bush(-1.49,.9,4.13,.4,.46);
  for(let i=0;i<17;i++) b.ball(i%3?'#71853c':'#eb8b38',-1.49+.46*sin(i*2.4),.952,4.86+.25*cos(i),.074,.042,.071,5);
  for(let i=0;i<3;i++) for(let j=0;j<5;j++) {
    const x=-3.61-i*.6,z=.98-.91*i,a=j*2.4+i;
    const leaf=(r,v,t)=>[x+r*cos(a)-t*sin(a),2.02+v,z+r*sin(a)+t*cos(a)];
    b.rod('#776036',leaf(0,0,0),leaf(.42,.52,0),.035,.022,5);
    for(let k=-7;k<=7;k++) {
      const blade=(t,u)=>leaf(.42+.5*t*cos(u),.52+t*(.49+.16*sin(j))*cos(u)-.28*t**4,.58*t*sin(u));
      const c=k*.165;
      b.quad(k%2?'#8eaa4e':'#547733',blade(0,c),blade(.68,c-.1),blade(1,c),blade(.68,c+.1));
    }
  }
  for(const s of sides) {
    bed(s*4.29,-1.14,2.29,5.91,1.04,2.01); bush(4.24*s,1.97,-3.13,.69,.97);
    b.rod(silver,[3.19*s,2.87,-3.72],[3.19*s,2.87,.08],.028);
    for(let i=0;i<16;i++) box(silver,s*3.19,2.01,.08-i*.25,.017,.86,.017);
    bed(s*5.96,2.31,1.91,1.52,.75,1.42); bush(5.96*s,1.42,2.31,.69,.59);
    const x=4.37*s,z=6.9,y=grade(x);
    bed(x+s*.71,z,.84,.83,-.27,y+.32); bush(x+s*.71,y+.32,z,.414,.42);
    // Paired hexagonal street lanterns on swept arms with a spear in the middle.
    b.lathe(iron,x,z,y-.016,[[.16,0],[.16,.1],[.123,.14],[.091,.52],[.12,.53],[.105,.59],[.059,.64],[.041,2.69],[.091,2.73],[.091,2.89],[.05,2.91],[0,3.12]],10);
    for(const t of sides) {
      const u=x+t*.46;
      arc(iron,x+t*.18,y+2.8,z+.016,.095,.019);
      for(let j=0;j<5;j++) {
        const arm=i=>[x+t*(.065+.079*i),y+2.81-.098*sin(i*.628),z];
        b.rod(iron,arm(j),arm(j+1),.023,.023,5);
      }
      b.lathe(iron,u,z,y+2.79,[[.045,0],[.105,.1],[.087,.13],[.21,.52],[.231,.54],[.23,.57],[.057,.687],[.044,.736],[0,.847]],6);
      const pane=(a,r,h)=>[u+r*cos(a*PI/3),y+h,z+r*sin(a*PI/3)];
      for(let i=0;i<6;i++) b.quad('metal:#c7d2c9',pane(i+.1,.102,2.932),pane(i+.9,.102,2.932),pane(i+.9,.216,3.301),pane(i+.1,.216,3.301));
    }
  }
  bush(4.01,2.01,.64,.59,.47);
}
