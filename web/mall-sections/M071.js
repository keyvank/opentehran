export const section = {
  title: 'Galleria street corner and parking gate', fa: 'کنج خیابان و درِ پارکینگ گالریا',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/aa46a917443b41839d0ed1d0a0fa4c89-IMG_20220908_113601.jpg', // Balad poi_photo-1171986
    'https://cdn.balad.ir/crowd-images/all/original/964a3337333d4569a74103914328580a-ei_1647160819456.jpg', // poi_photo-884987
    'https://cdn.balad.ir/crowd-images/all/original/c4f0c6789703478e91069247257d0f1c-IMG_20220908_113229.jpg' // poi_photo-1171988
  ],
  observed: 'The narrow five-window end bay turns into a stone directory and a long wall of shallow blind arches. SPAR tree, pharmacy symbol, stepped roof screens, clipped shrubs and lanterns above a slatted double gate.',
  estimated: 'Proportions from the oblique street view; approximate 26.5 m front cornice, stone relief, setbacks and gate width. Lettering simplified, street levelled, side elevation cropped and traffic omitted.',
  camera: [22.5,1.67,17.4], target: [0,12.25,-.65]
};

export function draw(b,sign) {
  const cream='stone:#ebdfcb', trim='stone:#f5eddb', shade='stone:#c1b29d', side='stone:#d2c8b7', joint='#a69986',
    iron='metal:#383735', night='#1f252a', brass='metal:#c5994f', black='metal:#201e22', green='metal:#125338';
  const box=(...args)=>b.box(...args), at=(u,y,d,end)=>end?[d,y,-u]:[u,y,d];
  const rect=(k,x,y,w,h,d,end=false)=>b.quad(k,...[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]].map(([u,v])=>at(u,v,d,end)));
  function arc(k,x,y,r,t,d,end=false,a=0,len=Math.PI,n=16) {
    const p=(i,s)=>at(x+s*Math.cos(a+i*len/n),y+s*Math.sin(a+i*len/n),d,end);
    for(let i=0;i<n;i++) b.quad(k,p(i,r),p(i+1,r),p(i+1,r-t),p(i,r-t));
  }
  const course=(x,y,w,z,s=1)=>{
    for(const [dy,h,p,k] of [[0,.09,.04,shade],[.09,.12,.1,cream],[.21,.055,.16,trim],[.265,.08,.19,side],[.345,.065,.25,trim]])
      box(k,x,y+dy*s,z+(p-.32)*s/2,w+p*s,h*s,(p+.32)*s);
  };
  // Street elevation faces +Z. The return is laid out in metres measured back from the corner.
  box(side,-10.65,0,-18,21.3,26.5,28);
  box(side,-.21,0,-2.16,.42,26.49,3.68);
  box(side,-.209,6.17,-.184,.418,20.33,.272);
  for(let i=1;i<95;i++) rect(i%3?'#bfb5a4':'#c3b9a9',2,i*.278,3.98,.014,.006,true);
  box(side,-9,26.5,-18,18,4,28);
  box(side,-6,30.5,-24.75,12,4.25,14.5);
  const bays=[4,8.85,12.85,17.5,22.3,27.15,32];
  for(let i=0;i<bays.length-1;i++){
    const l=bays[i], w=bays[i+1]-l, u=l+w/2, top=i<3?30.5:34.75;
    for(const h of [6.15,10,13.85,17.85,21.85,25.85,29.85,33.85]){
      if(h>=top) break;
      rect(joint,u,h-.04,w,.44,.011,true); rect(side,u,h,w,.4,.019,true);
    }
    for(const [a,cap] of [[6.55,13.85],[14.25,i===1?25.85:top-.65]]){
      const r=w/2-.54, cy=cap-r-.35;
      for(const [d,k,t] of [[.027,joint,.37],[.036,'stone:#ded4c2',.3]]) {
        for(const s of [-1,1]) {
          rect(k,u+s*(w/2-.12),a,.24+(d<.03?.07:0),cap-a,d,true);
          rect(k,u+s*(r-.15),a+.32,t,cy-a-.32,d,true);
        }
        rect(k,u,a+.32,w-1.08,t,d+.002,true);
        arc(k,u,cy,r+(t-.3)/2,t,d,true);
      }
    }
  }
  // Service penthouses, strip window, terrace balustrade and the planted parapet.
  box(iron,.05,26.5,-10.85,.13,2.38,4);
  for(let j=0;j<4;j++) box('metal:#2c3949',.126,26.57,-9.35-j,.052,2.21,.93);
  for(let j=0;j<8;j++) box('metal:#c2beb3',.085,28.88+j*.095,-10.85,.17,.082,4);
  for(const [u,w,y] of [[10.5,3.3,29.65],[24.75,14.5,34.75]]){
    box('metal:#8c8b82',-.08,y,-u,.14,1.04,w);
    for(let v=-w/2;v<=w/2;v+=.72) box(trim,.01,y,-u+v,.065,1.07,.05);
  }
  for(let j=0;j<30;j++) box(iron,-.08,30.5,-12.9-j*.155,.04,.86,.036);
  box(iron,-.08,31.36,-15.15,.095,.075,4.7); box(iron,-2.6,30.52,-17.58,5.15,4.24,.19);
  box('wood:#61412e',-5,30.46,-4.3,9.8,.22,7.9);
  for(const x of [-.25,-9.7]) box('wood:#79553c',x,26.5,-.51,.22,4,.22);
  for(let i=0;i<24;i++) {
    const x=-.49-i*.88, r=.45+.16*Math.sin(i*2.7);
    b.ball(i%3?'#40532d':'#637039',x,26.91,.05,r,.43+r*.71,.41,7);
    if(i%3===0) b.ball('#354426',x,27.63,.02,.36,.53,.34,7);
  }
  // Raised Persian logotype, repeated in gold on the street entablature.
  function word(k,x,y,d,s,end) {
    const p=(u,v)=>at(x+u*s,y+v*s,d,end);
    for(const line of [
      [[-1.02,.67,.01],[-1.12,.28,.071],[-1.1,-.28,.074],[-1,-.42,.105],[-.88,-.34,.067],[-.82,-.1,.008]],
      [[-.86,-.57,.01],[-.54,-.48,.078],[-.34,-.16,.065],[-.07,.02,.08],[.02,.21,.057],[.04,.71,.065],[.11,.98,.009]],
      [[.4,.91,.01],[.32,.56,.056],[.31,-.23,.074],[.42,-.39,.092],[.59,-.34,.124],[.7,-.14,.074],[.66,.08,.102],[.48,.13,.102],[.33,.03,.063]],
      [[.34,.1,.049],[1.08,1.1,.081],[1.24,1.48,.012]],[[.67,.88,.015],[.94,1.26,.049],[.98,1.38,.012]]
    ]) for(let i=1;i<line.length;i++) {
      const a=line[i-1], c=line[i]; b.rod(k,p(...a),p(...c),a[2]*s,c[2]*s,7);
    }
    for(const u of [-1.16,-.87]) b.quad(k,p(u,-.67),p(u+.14,-.85),p(u,-1.03),p(u-.14,-.85));
  }
  word(black,2,13.02,.155,1,true);
  const label=(u,y,w,h,fa,c,en='',d=.16)=>sign(d,y,-u,w,h,fa,en,'transparent',c,Math.PI/2);
  label(2,15.03,2.85,1.17,'مرکز خرید','#292322');
  label(2.15,10.8,3.28,1.28,'پردیس سینمایی گالریا','#89322c');
  label(2.38,7.08,2.82,1.04,'شاندیز','#a93022'); label(2.13,5.45,3.55,1.27,'فودکورت گالریا','#a43122');
  // The RIRA mark has open, crescent-shaped bowls and detached strokes.
  for(const u of [1.12,2.14]){
    arc(black,u,9.32,.267,.133,.16,true,-Math.PI/2,Math.PI,10);
    b.quad(black,[.16,9.08,-u],[.16,9.04,-u-.21],[.16,8.54,-u-.39],[.16,8.6,-u-.18]);
  }
  box(black,.11,8.54,-1.8,.14,1.03,.15);
  for(const u of [2.67,3.25]) b.rod(black,[.15,8.53,-u],[.15,9.55,-2.9],u>3?.109:.05,.071,6);
  box(black,.12,8.94,-2.95,.11,.056,.34);
  box('metal:#ecece4',.105,8.08,-6.45,.15,3.1,2.22);
  box('metal:#991e29',.19,8.08,-6.45,.065,1,2.22);
  arc(green,6.45,10.12,1.018,.209,.242,true,0,Math.PI*2,36);
  b.quad(green,[.25,9.76,-5.78],[.25,10.83,-6.44],[.25,10.83,-6.46],[.25,9.76,-7.12]);
  box(green,.215,9.25,-6.45,.09,.54,.24);
  label(6.45,8.58,2.17,.99,'اسپار','#fff9ec','SPAR',.242);
  label(6.45,6.87,3.38,.76,'داروخانه','#175537');
  for(let j=0;j<2;j++) b.rod(j?trim:green,[.12,7.62-j*.25,-6.13-j*.14],[.12,7.37-j*.25,-6.27-j*.14],.09,.09,9);

  // End bays: recessed metal casements, two pediments, a fanlight and paired attic windows.
  for(const x of [-1.88,-19.42]){
    box(cream,x,6.15,-2.06,3.74,20.35,3.91);
    box(shade,x,0,-3.66,3.73,6.16,.72);
    box(cream,x,0,-.27,3.75,2.88,.57); course(x,2.73,3.69,.06,.65);
    for(const u of [x-1.49,x+1.49]){
      box(cream,u,2.8,-.25,.68,3.46,.65);
      for(let j=-3;j<=3;j++) box(trim,u+j*.085,2.98,.087,.05,3.17,.046);
      for(let j=-3;j<=3;j++) box(trim,u+.35,2.98,-.25+j*.085,.042,3.17,.05);
      box(trim,u,7.1,-.023,.39,11.38,.17); box(cream,u,18.48,-.056,.46,5.57,.26);
    }
    for(const h of [6.18,6.57,18.12,24.03,24.44,25.58,26]) course(x,h,3.72,0);
    box(cream,x,6.75,-.12,3.73,17.47,.24); box(cream,x,24.17,-.13,3.73,2.28,.27);
    for(let j=0;j<61;j++) rect('#d5c9b8',x,7.16+j*.278,3.7,.015,.008);
    for(const [j,h] of [7.88,11.55,15.22,19.24,22.46].entries()){
      const r=j>=3?.39:.67, H=j>=3?1.44:j===2?1.26:2, top=h+H;
      rect('#564b40',x,h,2*r+.085,H+.06,.02);
      rect(j===1?'metal:#71828a':'metal:#394952',x,h+.03,2*r-.07,H-.08,.028);
      if(j===1) for(let m=0;m<9;m++) rect('#9eabb0',x-.57+m*.062,h+.06,.05,H-.1,.036);
      for(const s of [-1,1]){
        box(trim,x+s*(r+.095),h,.067,.16,H+.12,.18);
        if(j<3) box(cream,x+s*(r+.1),h-.29,.102,.21,.3,.22);
      }
      box(iron,x,h+H*.69,.047,r*2,.056,.058);
      if(j<3) box(iron,x+.11,h,.05,.058,H,.06);
      course(x,h-.16,2*r+.31,.072,.46);
      if(j===2){
        arc(night,x,top,r,r-.001,.04); arc(trim,x,top,r+.18,.155,.145);
        arc(shade,x,top,r+.29,.11,.083); arc(iron,x,top,.37,.056,.058);
        for(let a=1;a<6;a++) b.rod(iron,[x+.36*Math.cos(a*Math.PI/6),top+.36*Math.sin(a*Math.PI/6),.06],[x+r*Math.cos(a*Math.PI/6),top+r*Math.sin(a*Math.PI/6),.06],.025,.025,5);
        box(cream,x,top+r+.05,.092,.2,.17,.21);
      } else if(j<2){
        course(x,top,1.85,.09,.53);
        b.quad(cream,[x-.94,top+.2,.13],[x-.01,top+.53,.13],[x+.01,top+.53,.13],[x+.94,top+.2,.13]);
        for(const s of [-1,1]) b.rod(trim,[x,top+.54,.155],[x+s*.98,top+.2,.155],.05,.05,6);
      } else box(trim,x,top,.068,.95,.1,.17);
    }
  }
  // Recessed entrance behind the tall fluted order, seen in foreshortening.
  box(shade,-10.65,0,-4,13.81,17.55,.18);
  for(const h of [1.67,5.34,9.55,13.57]) box(cream,-10.65,h,-2.8,13.84,.49,2.48);
  box(cream,-10.65,17.2,-2.16,13.84,9.3,3.7);
  box(cream,-10.65,25.33,.09,13.84,1.19,.92);
  box(cream,-10.65,17.46,-.08,9.75,3.98,1.01);
  for(const h of [17.12,20.19,20.65,21.14]) course(-10.65,h,9.63,.43,1.16);
  box(iron,-10.65,21.62,-.25,6.34,2.67,.29);
  for(let i=0;i<9;i++) rect('#cdbfa9',-10.65,17.79+i*.278,5.99,.015,.436);
  for(const x of [-14.45,-6.85]) box(cream,x,21.4,-.01,1.23,4,.93);
  for(const h of [25.32,25.72,26.13]) course(-10.65,h,14.12,.46,1.01);
  word(brass,-10.65,18.76,.58,.91,false);
  for(let i=0;i<11;i++) box(cream,-10.65,.15+i*.173,1.6-i*.35,7.45,.175,.365);
  for(let i=0;i<7;i++) box(iron,-13.47+i*.94,2.06,-3.84,.886,3.27,.14);
  rect('#344057',-10.65,10.42,5.9,2.76,-3.87);
  arc(brass,-10.65,15.59,.78,.15,-3.75,false,.7,5.62,22);
  for(const s of [-1,1]){
    const x=-10.65+3.69*s;
    box(cream,x,.12,.15,1.43,2.55,1.49); course(x,2.53,1.46,.9,.72);
    box(cream,x,2.82,.15,1.18,17.4,1.23);
    for(let i=-6;i<=6;i++){
      box(trim,x+i*.084,4.3,.77,.051,15.8,.044);
      box(trim,x+.59,4.3,.15+i*.087,.047,15.79,.05);
    }
    box('metal:#34455a',x,2.93,.15,1.32,1.35,1.34);
    for(const h of [2.91,4.27]) box(brass,x,h,.15,1.34,.056,1.37);
    for(let i=0;i<4;i++) b.ball(i%2?'#47542a':'#364c29',x+s*(1.12+i*.49),2.88,.06,.44,.47+.14*i,.44,7);
    box(cream,x+s*1.93,.15,-.04,2.63,2.48,1);
    box(cream,x,.14,-2.72,.69,9.55,.73);
    for(let j=0;j<2;j++) rect('#9a2c25',-10.65+s*(1.34+1.29*j),6.21,.9,2.88,-3.84);
  }

  // Slatted gates, cap lights and the dark street paving.
  box('concrete:#57575a',1,-.28,5,69,.28,40);
  box('stone:#666668',-10.65,0,.91,21.65,.156,3.26);
  for(let i=0;i<23;i++) box('stone:#bab9b4',-20.95+i*.94,.008,2.61,.929,.155,.2);
  for(const [x,w] of [[3.5,7],[15,7]]) {
    box('stone:#cfbda5',x,0,-.24,w,3.06,.48);
    box(trim,x,3.06,-.24,w+.08,.087,.58);
    for(let j=1;j<14;j++) rect('#b9a68e',x-w/2+j*.5,0,.013,3.04,.008);
  }
  box('#241f1f',9.25,0,-.42,4.5,2.83,.13);
  for(let j=0;j<=42;j++) box('metal:#463734',7.05+j*.105,.03,-.294,.047,2.78,.154);
  for(const h of [.07,1.22,2.72]) box(iron,9.25,h,-.204,4.5,.1,.093);
  box(iron,9.25,0,-.15,.095,2.84,.12);
  for(const x of [8.14,10.36]){
    box('#ece9df',x,1.97,-.19,.27,.46,.092);
    arc('#84213e',x,2.28,.101,.017,-.133,false,0,Math.PI*2);
    arc(iron,x,2.3,.037,.014,-.13,false,-Math.PI/2,Math.PI,8);
    rect(iron,x,2.209,.016,.129,-.128);
    b.rod('#a32939',[x-.075,2.355,-.12],[x+.075,2.205,-.12],.009,.009,5);
    for(let i=0;i<3;i++) rect(iron,x,2.036+i*.049,.15,.013,-.118);
  }
  for(const x of [6.78,11.72,-5.2,-16.1]){
    const z=x>0?-.2:2.24, y=x>0?3.14:3.37;
    if(x<0) b.lathe(iron,x,z,.15,[[.15,0],[.118,.46],[.055,.61],[.04,3.26]],8);
    b.lathe(iron,x,z,y,[[.095,0],[.05,.09],[.096,.15]],6);
    b.lathe('glow:#f4dfb2',x,z,y+.15,[[.084,0],[.168,.29]],6);
    b.lathe(iron,x,z,y+.44,[[.21,0],[.055,.091],[.008,.215]],6);
    for(const s of [-1,1]) b.rod(iron,[x+.087*s,y+.14,z],[x+.18*s,y+.45,z],.017,.017,5);
  }
  for(const x of [-18,-14.7,-6.15,-3.8]){
    box(side,x,.15,2.2,.88,.39,.78); box('#584839',x,.535,2.2,.72,.035,.61);
    b.ball('#627538',x,.89,2.2,.372,.472,.344,8);
  }
  box('concrete:#9e9687',-2.6,0,2.19,.18,7.35,.2);
  b.rod(iron,[-2.6,6.25,2.2],[-2.6,6.86,3.8],.044,.039,6);
  b.ball('metal:#9d9a8d',-2.6,6.84,3.81,.16,.07,.29,8);
  const cable=(a,c,sag)=>{
    const p=j=>a.map((v,i)=>v+(c[i]-v)*j/10-(i===1?sag*Math.sin(Math.PI*j/10):0));
    for(let i=0;i<10;i++) b.rod(iron,p(i),p(i+1),.012,.012,5);
  };
  for(const x of [6.94,11.56]) box(iron,x,3,-.42,.041,2.01,.04);
  cable([-2.6,6.92,2.2],[11.56,5,-.42],.42);
  cable([6.94,4.64,-.42],[11.56,5,-.42],.31);
}
