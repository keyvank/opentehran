// Nikoushahr dead end, west of Artists' Park. The garden is *behind* the alley gate.
const tables = [ // x,z,terrace, diameter, seats (sides / ends)
  [-4.47,-9.27,.16,.74,2], [-1.33,-9.37,.16,1.04,4],
  [-4.16,-6.49,0,.79,0], [2.4,-5.52,0,.84,0], [4.5,-7.07,0,.83,0],
  [-.57,-2.62,0,.82,2], [4.48,-2.76,0,.78,0],
];
const px = -.94, pz = -5.93;
export const venue = {
  name: 'Cafe Nikou', fa: 'کافه کتاب نیکو',
  photos: [
    // Balad poi_photo-3686240 wide court; 3819947 bays; 3819962/63 pool; 3819998 reverse;
    // 3819950/61 gate; 3686239 door; 3820057,3819917,3820100,3686236/37/38 interiors.
    'https://balad.ir/p/634v2Lzdk2Za6c/gallery',
    // 8--48 reverse court, 4--107 terrace chairs, 5--103 counter and arcade.
    'https://www.cafeyab.com/guide/cafe-nikou',
  ],
  observed: 'Both listings place Nikou on Nikoushahr off Iranshahr; Balad is 9 m from the pin and shows the alley plate and No. ۳. Tall turquoise stair window; walled garden, forked tree, strings of coloured bulbs, blue circular howz, geraniums, lace tables. Two offset brick bays, scalloped blinds, tied sheers, fanlight, tiled step and little round well. Mint salon with lit brick niches and cabinet TV.',
  estimated: 'Garden view after 3686240 with the flowering pots of 3819962. Scale from brick courses and doors. Entry passage turned and shortened to join the court; omitted the lane barrier. Steps flattened, rooms and furnishings compressed behind the bays, upper floors, roof and unseen edges inferred. Seating and shade cover vary between dates.',
  width: 11.4, depth: 14.9, entry: -4.16, eye: [2.42,-.95,.067], aim: [-1.37,-9.24],
  solids: [
    [-5.6,-7.45,.1,7.45],[5.6,-7.45,.1,7.45],[0,-14.58,5.5,.32],
    [-5.18,-.21,.32,.11],[1.12,-.21,4.58,.11],[-4.04,-2.33,1.46,.14],
    [-2.7,-.43,.12,.17],[-2.7,-2.16,.12,.16],[-3.14,-2.94,.28,.28],[-4.55,-2.07,.91,.12],
    [-5.26,-5.58,.24,2.52],[5.3,-5.58,.2,2.52],
    [px,pz,1.48,.65],[px,pz,.65,1.48],[px,pz,1.14,1.14],[2.12,-8.99,.51,.51],
    [-3.4,-10.54,2.1,.16],[-.55,-11.01,.75,.17],[3.75,-11.01,1.75,.17],
    [.138,-11.32,.06,.32],[1.462,-11.32,.06,.32],
    [-4.15,-14,1.14,.28],[-1.95,-13.35,.76,.39],[.13,-14.05,.86,.24],
    [2.05,-13.35,.76,.39],[4.2,-12.56,1.28,.4],
    ...tables.map(([x,z,,w,s])=>[x,z,w/2+(s ? .41 : .01),w/2+(s===2 ? .01 : .41)]),
  ],
};

export function draw(b, sign) {
  const {sin,cos,PI}=Math, sides=[-1,1], box=(...a)=>b.box(...a), quad=(...a)=>b.quad(...a);
  const rod=(m,a,c,r,e=r,n=5)=>b.rod(m,a,c,r,e,n), ring=(n,f)=>{for(let i=0;i<n;i++) f(2*PI*i/n,2*PI*(i+1)/n,i)};
  const brick='brick:#bf9068', pale='brick:#d0a578', red='brick:#af7956', mint='plaster:#d1d6b9';
  const oak='wood:#683928', nut='wood:#43231d', iron='metal:#252123', teal='metal:#197a8a', milk='fabric:#fff1dc', lit='glow:#ffdf92';
  const pane=(m,x,y,z,w,h)=>quad(m,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  function shade(x,y,z,dx=0,dz=1) {
    const u=x+.34*dx,v=z+.34*dz;
    rod(iron,[x,y-.08,z],[x,y+.16,z],.024); rod(iron,[x,y+.16,z],[u,y+.16,v],.018);
    b.lathe(iron,u,v,y,[[.168,0],[.158,.032],[.052,.085],[.025,.17]],9);
    b.lathe(lit,u,v,y,[[0,-.061],[.048,-.034],[.03,.026]],6);
  }
  // Stepped patio, paired strips of blue paving and narrow feed channel.
  box('tile:#c89e80',0,-.17,-7.45,11.4,.17,14.9);
  box('stone:#a47660',0,0,-8.36,11,.08,.42); box('tile:#c69a7c',0,0,-9.63,11,.16,2.14);
  box('tile:#c69a7c',2.1,0,-10.94,6.8,.16,.48);
  for(let i=-14;i<=19;i++) b.floor('tile:#58a3b2',px+.32*i,-8.34,.145,.145,.083);
  b.floor('tile:#238ca1',px,-7.79,.235,.77,.004);
  for(const s of sides) {
    box(brick,s*5.6,0,-5.19,.2,3.8,10.38); box(pale,s*5.6,3.8,-5.19,.2,.08,10.38);
    for(const z of [-3.69,-7.99]) {
      box(brick,s*5.43,0,z,.15,2.9,.35); box(pale,s*5.42,2.9,z,.19,.085,.41);
      shade(s*5.33,2.7,z,-s,0);
    }
  }
  // Alley stair tower. Four by eighteen lights with heavier paired sash bars.
  const gate=-4.16;
  for(const s of sides) box(brick,gate+1.02*s,0,-.21,.64,2.56,.22);
  box(brick,gate,2.56,-1.24,2.68,7.28,2.28); box(pale,gate,9.82,-1.24,2.73,.11,2.35);
  box(brick,-5.6,3.8,-1.19,.2,6,2.38); box(brick,-2.7,2.77,-1.21,.24,7.03,2.32);
  box('#294140',gate,3.08,-.09,1.46,6.45,.025);
  for(let j=0;j<18;j++) for(let i=0;i<4;i++) pane(j<4?['#cb9355','#f8ca80','#ddad67'][(i+j)%3]:['#365467','#486774','#496071'][(i+j*7)%3],gate+(i-1.5)*.316,3.165+j*.348,-.071,.317,.35);
  for(let i=-2;i<=2;i++) box(teal,gate+.316*i,3.12,-.05,i%2 ? .022 : .05,6.34,.045);
  for(let j=0;j<=18;j++) box(teal,gate,3.143+j*.348,-.052,1.31,j%2 ? .022 : .048,.036);
  for(const s of sides) {
    box('brick:#39858a',gate+.697*s,3.09,-.049,.101,6.42,.09);
    box(iron,gate+.682*s,0,-.135,.045,2.55,.18);
  }
  box(teal,gate,2.21,-.13,1.36,.055,.16); pane('glass:#859493',gate,2.26,-.12,1.35,.3);
  box('metal:#c3b9a2',-3.32,1.36,-.061,.12,.24,.093); box(iron,-3.32,1.43,-.01,.05,.06,.012);
  sign(-3.78,2.835,-.087,.205,.18,'۳','','#284d98','#f9f4e3',0);
  shade(gate,2.86,-.094); shade(-1.34,2.86,-.094);
  const pipe='metal:#bfa081';
  rod(pipe,[-3.243,0,-.074],[-3.243,2.63,-.074],.023);
  rod(pipe,[-3.243,2.63,-.074],[-2.7,2.63,-.074],.023); rod(pipe,[-2.7,2.63,-.074],[-2.7,4.76,-.074],.023);
  box(iron,-3.104,2.032,-.059,.234,.16,.078);
  rod(pipe,[-3.104,2.113,-.038],[-3.104,2.113,-.011],.106,.097,10);
  const fairy=i=>i<=12?[-3.35+.027*cos(i),3.22+i*.546,-.018]:[-3.35-(i-12)*.407,9.772,-.018];
  for(let i=0;i<16;i++){
    const [x,y,z]=fairy(i);
    rod(iron,fairy(i),fairy(i+1),.006,.006,3);
    b.lathe(lit,x,z,y,[[0,0],[.041,-.052],[0,-.096]],4);
  }
  box(red,1.46,0,-.21,8.08,3.12,.22); box(iron,1.46,3.12,-.21,8.08,.055,.25);
  for(let i=0;i<45;i++){
    const x=-2.51+.179*i;
    rod(iron,[x,3.14,-.2],[x,4.62,-.2],.013,.013,3);
    quad(iron,[x-.039,4.62,-.2],[x+.039,4.62,-.2],[x+.006,4.72,-.2],[x-.006,4.72,-.2]);
  }
  box(iron,1.46,4.29,-.2,8.08,.025,.025);
  // Turn into the court under a side arch. Two-tone gallery wall inside the gate.
  box(brick,-4.04,0,-2.33,2.92,2.59,.23);
  box('plaster:#99ae97',gate,0,-2.19,2.69,1.04,.05); box('plaster:#f5e1be',gate,1.04,-2.19,2.69,1.52,.05);
  for(let i=0;i<7;i++){
    const x=-5+(i%4)*.515,y=i<4?1.82:1.32;
    box(nut,x,y,-2.14,.385,.31,.05); pane('#e8cb9f',x,y+.017,-2.108,.35,.275); pane('stone:#87654a',x,y+.048,-2.1,.28,.209);
    const w=i%2 ? .14 : .21;
    pane('#cbac81',x,y+.071,-2.094,w,.117);pane('#4e3828',x,y+.071,-2.088,w*.31,.094);
    quad('#654736',[x-w*.65,y+.187,-2.088],[x-w*.1,y+.22,-2.088],[x+w*.1,y+.22,-2.088],[x+w*.65,y+.187,-2.088]);
  }
  // Parked bicycle under the sepia frame group.
  for(const x of [-5.07,-4.06]) ring(20,(a,c,j)=>{
    const p=(t,r)=>[x+r*cos(t),.332+r*sin(t),-2.021];
    quad(iron,p(a,.309),p(c,.309),p(c,.33),p(a,.33));
    if(j%2)quad('#635b52',p(a,.314),p(a+.028,.314),p(a+.18,.018),p(a-.18,.018));
  });
  const frame=[[-5.07,.332],[-4.64,.286],[-4.276,.834],[-4.766,.819],[-5.07,.332],[-4.766,.819],[-4.64,.286],[-4.766,.935]];
  const bar=([x,h],[u,k])=>rod(iron,[x,h,-2.021],[u,k,-2.021],.019,.019,4);
  for(const i of [1,2,3,4,6,7]) bar(frame[i-1],frame[i]);
  bar([-4.06,.332],[-4.314,.989]); bar([-4.314,.989],[-4.17,1.027]); box(nut,-4.797,.91,-2.021,.17,.061,.123);
  rod(nut,[gate,2.56,-1.19],[gate,2.28,-1.19],.012); b.lathe(lit,gate,-1.19,2.12,[[0,0],[.14,.055],[.14,.15],[0,.17]],10);
  for(const s of sides) box(brick,-2.7,0,-1.3+.87*s,.24,2.78,.34);
  for(let i=0;i<14;i++){
    const p=(j,r,y)=>[-2.571,y??2.03+r*sin(j*PI/14),-1.3+r*cos(j*PI/14)];
    quad(i%3?pale:brick,p(i,.7),p(i+1,.7),p(i+1,.7,2.78),p(i,.7,2.78));
    quad(brick,p(i,.7),p(i+1,.7),[-2.82,...p(i+1,.7).slice(1)],[-2.82,...p(i,.7).slice(1)]);
  }
  // Garden elevation. Pleats drawn to a narrow waist behind each stile.
  function leaf(x,z,y,h,w,upper,open=0) {
    const p=(u,v,d=0)=>[x+(open?-d*open:u),y+v,z+(open?open*u:d)];
    const strip=(m,a,c,v,t,d)=>quad(m,p(a,v,d),p(c,v,d),p(c,t,d),p(a,t,d));
    const l=w/2,q=upper ? .34 : .95,k=upper?0:.46;
    if(!open)strip(upper?'#51616a':'#342322',-l,l,k,h,-.073);
    for(let i=-3;i<3;i++) {
      const point=(j,f,v)=>p(j*(l-.055)*f/3,v,-.042+.02*(j%2));
      for(const end of [k,h])quad(i%2?'fabric:#c9b894':milk,point(i,1,end),point(i+1,1,end),point(i+1,.29,q),point(i,.29,q));
    }
    if(k) {strip(oak,-l,l,0,k,-.01);strip(nut,-l+.05,l-.05,.063,k-.055,0);strip(oak,-l+.073,l-.073,.085,k-.079,.004)}
    for(const s of sides) strip(nut,s*l,s*(l-.049),0,h,.009);
    for(const t of upper?[.37,.465,.56,h-.05]:[k,.96,h-.06])strip(nut,-l,l,t,t+.044,.014);
    if(open) rod('#b69456',p(l*open*.78,1.01),p(l*open*.78,1.01,.045),.022);
  }
  for(const left of [true,false]){
    const x=left?-3.4:.8, z=left?-10.38:-10.84, top=left?7.22:7.03, sill=left?4.07:3.96;
    for(const s of sides) box(pale,x+1.67*s,0,z-.16,.86,2.52,.32);
    box(pale,x,2.52,z-.16,4.2,sill-2.52,.32);
    for(const s of sides) box(pale,x+1.635*s,sill,z-.16,.93,1.98,.32);
    box(pale,x,sill+1.98,z-.16,4.2,top-sill-1.98,.32);
    box(pale,x,top-.45,z+.037,4.2,.094,.081); box(brick,x,top-.09,z+.039,4.2,.105,.09);
    for(let i=-21;i<=21;i++) pane(i%3?'#a16f4c':'#ad7f55',x+i*.095,top-.345,z+.008,.058,.128);
    for(const y of [2.52,sill+1.98]) {
      box(brick,x,y,z+.01,2.52,.33,.044);
      for(let j=-15;j<=15;j++)pane(j%3?'#caa27b':'#bb895c',x+.08*j,y,z+.035,.068,.328);
    }
    box(brick,x,sill-.095,z+.025,2.55,.095,.16); box(nut,x,sill,z-.202,2.34,1.98,.06);
    for(let i=-1.5;i<2;i++){
      const u=x+.564*i,v=x+.62*i,mid=Math.abs(i)<1;
      if(!(left&&mid))leaf(u,z-.09,sill,1.645,.564,true);
      else leaf(x+.48*Math.sign(i),z-.09,sill,1.645,.17,true);
      pane('glass:#acccdc',u,sill+1.677,z-.08,.509,.25);
      for(const s of sides)quad('#bf985f',[u-.23,sill+1.795-.103*s,z-.07],[u-.23,sill+1.826-.103*s,z-.07],[u+.23,sill+1.826+.103*s,z-.07],[u+.23,sill+1.795+.103*s,z-.07]);
      if(!left&&mid)leaf(x+Math.sign(i)*.65,z-.48,.16,2.35,.62,false,Math.sign(i));
      else leaf(v,z-.155,.16,2.35,.62,false);
    }
    box(nut,x,2.461,z-.146,2.48,.059,.096); shade(x,2.735,z+.043);
    const cloth='fabric:#e6c799', edge=z+1.04;
    box('#e9d7bb',x,3.255,z+.045,3.16,.09,.13);
    quad(cloth,[x-1.56,3.29,z],[x+1.56,3.29,z],[x+1.56,2.99,edge],[x-1.56,2.99,edge]);
    for(const s of sides)rod('#eee3cb',[x+1.54*s,3.23,z],[x+1.54*s,2.97,edge],.021);
    for(let i=0;i<60;i++){
      const lip=(j,t)=>[x-1.56+3.12*j/60,t?2.99:2.849+.027*cos(j*PI*.4),edge];
      quad(cloth,lip(i,1),lip(i+1,1),lip(i+1),lip(i));
    }
  }
  box(pale,-1.38,0,-10.765,.16,7.15,.42); rod('#817566',[-1.24,.15,-10.735],[-1.24,7,-10.735],.043);
  box(pale,4.2,0,-11,2.6,6.16,.32); box(nut,4.15,.16,-10.815,1.56,2.28,.084);
  for(const s of sides){
    const x=4.15+.364*s;
    box(oak,x,.25,-10.767,.62,2.09,.042); pane('fabric:#c8b095',x,1.06,-10.733,.5,1.14);
    box(nut,x,1.05,-10.74,.026,1.17,.042); for(let j=0;j<2;j++)box(nut,x,1.43+j*.38,-10.739,.52,.028,.034);
  }
  for(let i=0;i<12;i++){
    const f=(j,r)=>[4.15+r*cos(j*PI/12),2.441+r*sin(j*PI/12),-10.766];
    quad(nut,f(i,.67),f(i+1,.67),f(i+1,.76),f(i,.76));
    quad(['#90333b','#36769c','#b98436','#3f8863'][i%4],f(i+.05,.662),f(i+.95,.662),f(i+.95,.035),f(i+.05,.035));
  }
  box(iron,4.15,3.41,-10.59,2.45,.1,.51); box('metal:#d4cbb4',4.15,3.51,-10.61,1.21,.63,.39);
  ring(8,(a,c)=>quad(iron,[4.31,3.82,-10.403],...[a,(a+c)/2,c].map(t=>[4.31+.257*cos(t),3.82+.257*sin(t),-10.403])));
  for(let i=-4;i<=4;i++)box('#77695e',4.15,3.81+.054*i,-10.388,1.11,.025,.024);
  box(nut,4.17,4.85,-10.82,1.64,.52,.07); pane('#6f8889',4.17,4.91,-10.775,1.51,.39);
  // Shallow rooftop sun shelter just visible above the dentils.
  for(const x of [-1.1,.8,2.7])rod(iron,[x,7,-11.26],[x,8.41,-11.26],.03);
  box('metal:#394244',.8,8.41,-12.41,3.95,.065,2.62); box(milk,.8,8.38,-12.41,3.83,.03,2.53);

  // The blue howz: apron, brick-on-edge curb, two submerged steps, broken glints.
  const polar=(x,z,a,r,y)=>[x+r*cos(a),y,z+r*sin(a)];
  function band(m,x,z,a,c,r,h,s,t) {
    quad(m,polar(x,z,a,r,h),polar(x,z,c,r,h),polar(x,z,c,s,t),polar(x,z,a,s,t));
  }
  b.lathe('#795649',px,pz,0,[[1.71,.008],[1.467,.008],[1.467,.18],[1.255,.18],[1.255,.041]],56);
  b.lathe('#125673',px,pz,0,[[1.26,.152],[.942,.152],[.94,.104]],56);
  ring(56,(a,c,i)=>{
    band(i%4?'#18799a':'#248dac',px,pz,a,c-.006,1.71,.012,1.47,.012);
    band(i%3?'#1eacc6':'#2fbbcc',px,pz,a,c-.006,1.26,.157,.946,.157);
  });
  ring(112,(a,c,i)=>{
    const m=['stone:#c18c66','stone:#b88c69','stone:#ca9871'][i%3];
    band(m,px,pz,a,c-.004,1.474,.012,1.474,.184);
    band(m,px,pz,a,c-.004,1.474,.184,1.255,.184);
  });
  b.disc('#198aa1',px,pz,.074,.95,.95,.038,40); b.disc('glass:#77dce8',px,pz,.113,.944,.944,.002,40);
  for(let j=0;j<5;j++)ring(22,(a,c,i)=>{
    const r=.16+.134*j+.012*cos(3*a+j);
    if((i+j)%3)band(i%5?'#5cbfc8':'#d7f5ea',px,pz,a,c-.005,r,.119,r+.011,.119);
  });
  b.lathe('stone:#938578',px,pz,.11,[[.104,0],[.093,.218],[.065,.269],[.032,.277]],12);
  b.lathe('#b3eaf0',px,pz,.37,[[.044,0],[.022,.076],[.032,.114],[0,.138]],7);
  const brass='metal:#b38547';
  rod(brass,[.45,.02,-5.04],[.45,.36,-5.04],.019); rod(brass,[.45,.33,-5.04],[.32,.33,-5.04],.019);
  rod(brass,[.4,.375,-5.1],[.4,.375,-4.98],.009); rod(brass,[.4,.31,-5.04],[.4,.38,-5.04],.017);
  ring(31,(a,c,i)=>{
    const [x,y,z]=polar(px,pz,a,1.363,.185), h=.39+.094*cos(i*13.9),u=x+.061*cos(9*i),v=z+.066*sin(5*i);
    b.lathe(i%3?'stone:#b2815d':'stone:#cc9f76',x,z,y,[[.068,0],[.094,.13],[.106,.142],[.106,.164]],8);
    ring(4,(t,s)=>quad('#473326',[x,y+.16,z],...[t,(s+t)/2,s].map(f=>polar(x,z,f,.106,y+.16))));
    for(let j=0;j<12;j++){
      const t=2.4*j+i, r=.167-.003*j, l=y+.17+.013*j;
      quad(['#55772f','#40622f','#819241'][j%3],[x,l-.07,z],polar(x,z,t-.48,r*.78,l),polar(x,z,t,r,l+.025),polar(x,z,t+.5,r*.84,l));
    }
    rod('#486628',[x,y+.17,z],[u,y+h,v],.005,.003,3);
    ring(6,(t,s,j)=>quad(j%2?'#ee192a':'#cf1026',[u,y+h+.056,v],polar(u,v,t,.068,y+h+.014),polar(u,v,t+.49,.055,y+h-.018),polar(u,v,s,.068,y+h+.014)));
    if(i%3===0) {
      rod('#486628',[x,y+.21,z],[u+.085,y+.329,v],.004,.003,3);
      b.lathe('#ea1a32',u+.085,v,y+.318,[[0,0],[.048,.025],[.031,.057],[0,.066]],5);
    }
  });
  // Small open brick well by the second door.
  b.lathe(brick,2.12,-8.99,.16,[[.5,0],[.5,.458],[.325,.458],[.325,0]],24);
  b.disc('#352524',2.12,-8.99,.17,.33,.33,.02,24);
  ring(24,(a,c,i)=>{
    for(let j=0;j<5;j++)band((i+j)%3?'#c29778':'#cfa986',2.12,-8.99,a+j*.12,c+j*.12-.018,.505,.16+j*.092,.505,.241+j*.092);
    band('stone:#d8b695',2.12,-8.99,a,c-.017,.505,.625,.32,.625);
  });

  // Tall spindle chairs on the terrace, mixed X backs below. A square cloth on a round table.
  tables.forEach(([x,z,y,w,seats],i)=>{
    const r=w/2;
    b.lathe(oak,x,z,y+.08,[[.082,0],[.052,.21],[.086,.295],[.045,.39],[.064,.61],[r,.635]],7);
    ring(4,a=>rod(oak,[x,y+.25,z],polar(x,z,a+.78,.31,y+.012),.044,.023));
    b.disc('fabric:#f8eadd',x,z,y+.714,r,r,.037,20);
    ring(24,(a,c,j)=>{
      const corner=t=>y+.605+.092*cos(t*4);
      const p=(t,d)=>polar(x,z,t,r+.022,corner(t)+d);
      quad(j%4?'fabric:#eee1ce':milk,polar(x,z,a,r,y+.75),polar(x,z,c,r,y+.75),p(c,0),p(a,0));
      quad('#af9581',p(a,.032),p((a+c)/2,.05),p(c,.032),p((a+c)/2,.012));
      quad(milk,p(a,0),p(c,0),p(.35*a+.65*c,-.022),p(.65*a+.35*c,-.022));
    });
    b.lathe('#106133',x,z,y+.751,[[.043,0],[.047,.098],[.019,.117],[.019,.15],[.026,.155]],6);
    pane('#f4e9cd',x,y+.767,z+.045,.069,.056);
    ring(4,a=>quad('#688045',[x-.01,y+.89,z],[x+.01,y+.89,z],polar(x,z,a,.082,y+.948),polar(x,z,a+.56,.049,y+.973)));
    for(const s of sides)for(const axis of seats===4?[0,1]:[seats===2?0:1]){
      const p=(u,v,h)=>[x+(axis?u:s*(r+.196+v)),y+h,z+(axis?s*(r+.196+v):u)];
      const [cx,,cz]=p(0,0,0),m=i===1?nut:i===3?'wood:#a65a25':iron;
      box(oak,cx,y+.411,cz,.4,.046,.4);
      for(const k of sides){
        rod(m,p(k*.185,.205,.01),p(k*.182,.213,.91),.018,.021,5);
        rod(m,p(k*.202,-.21,.01),p(k*.161,-.157,.421),.015,.021,5);
        if(i!==1)rod(m,p(k*.162,.214,.475),p(-k*.162,.214,.858),.013,.013,4);
      }
      if(i===1){
        box('fabric:#563341',cx,y+.45,cz,.402,.048,.402);
        for(let j=-2;j<=2;j++)rod(oak,p(j*.057,.21,.45),p(j*.057,.21,.86),.014,.016,5);
      }
      const [bx,,bz]=p(0,.217,0);
      box(i===1?nut:oak,bx,y+.85,bz,axis ? .45 : .042,.075,axis ? .042 : .45);
    }
  });
  // Sags in the festoons are easiest to see from the opposite corner of the garden.
  for(const s of sides){
    const wire=j=>[-5.49+j*.61,2.94+.0038*(j-9)**2,-6.32+s*(j*.25-1.6)+s*.44];
    for(let j=0;j<18;j++){
      const [x,y,z]=wire(j);
      rod(iron,wire(j),wire(j+1),.01,.01,3);
      rod(iron,[x,y,z],[x,y-.068,z],.024,.026,3);
      b.lathe(['glow:#ffb235','glow:#fc4053','glow:#87d790'][(j+s+1)%3],x,z,y-.066,[[.021,0],[.051,-.071],[.039,-.093],[0,-.099]],5);
    }
  }
  // Forked tree and the steel ladder on the end wall.
  const trunk='wood:#77513b';
  function foliage(x,y,z,r,n){
    for(let i=0;i<n;i++){
      const a=i*2.39+y,h=y+.36*r*cos(i*3.1),l=r*(.71+.28*sin(i*7)), p=(t,u,v)=>polar(x,z,t,u*l,h+r*v);
      quad(['#395524','#617637','#38572d','#849646'][i%4],p(a,.04,.16),p(a-.33,.64,.26),p(a,1,-.12),p(a+.41,.62,-.06));
    }
  }
  for(const s of sides) {
    const main=[-3.17+.87*s,3.42,-3.29];
    rod(trunk,[-3.14,0,-2.94],main,.127,.067,7);
    for(let i=0;i<5;i++){
      const tip=[main[0]+.68*cos(i*2.7),4.09+.78*sin(i*3.4),-2.71-.61*i];
      rod(trunk,main,tip,.05,.024); foliage(...tip,1,29);
    }
    rod(iron,[-4.49+.201*s,.06,-2.48],[-4.49+.201*s,3.19,-2.48],.019);
    box('stone:#76553f',5.28*s,0,-5.58,.44,.038,5.04);
    for(let i=0;i<13;i++)foliage(5.235*s,.178+.04*sin(i),-3.27-i*.384,.34,9);
    for(const z of [-3.7,-8])for(let i=0;i<7;i++){
      const stalk=j=>[5.22*s,.1+j*.335,z+.178*sin(j)];
      rod(trunk,stalk(i),stalk(i+1),.028-.003*i,.025-.003*i,4);
      foliage(...stalk(i+1),.36,12);
    }
  }
  for(let i=0;i<10;i++)rod(iron,[-4.7,.3*i+.21,-2.48],[-4.28,.3*i+.21,-2.48],.016);

  // Two storeys behind the staggered garden wall, with a shallower wing to the right.
  box(brick,0,0,-14.79,11,6.16,.22);
  for(const s of sides) {
    const h=s<0?7.22:6.16;
    box(brick,s*5.6,0,-12.64,.2,h,4.52);
    box(mint,s*5.475,0,-12.9,.05,3.2,3.56);
  }
  box(brick,-1.3,6.16,-14.79,8.4,.87,.22); box(brick,-3.4,7.03,-14.79,4.2,.19,.22);
  box(brick,-1.38,6.93,-12.93,.16,.29,3.5); box(brick,2.82,6.04,-12.93,.16,.99,3.5);
  box('concrete:#ac9274',-3.4,7.02,-12.69,4.2,.16,3.98);
  box('concrete:#ac9274',.8,6.83,-12.92,4.2,.16,3.52);
  box('concrete:#ac9274',4.2,5.96,-12.92,2.6,.16,3.52);
  const white='plaster:#fffae9';
  box(white,0,3.2,-12.915,11,.14,3.53); box(white,-3.4,3.2,-10.925,4.2,.14,.45);
  box(mint,2.07,2.99,-12.93,.2,.21,3.54);
  box(white,0,3.08,-14.24,10.94,.12,.19); box(white,0,3.02,-14.26,10.94,.06,.148);
  b.floor('stone:#826c5b',0,-12.92,10.9,3.5,.006);
  b.floor('fabric:#762e2b',-.86,-12.8,5.33,2.68,.012); b.floor('fabric:#a55b41',-.86,-12.8,5.08,2.42,.015);
  b.floor('fabric:#722c2c',-.86,-12.8,4.94,2.3,.018);

  // Three deep arched recesses; plaster stops at the radial brick soffits.
  for(const [x,w] of [[-2.965,5.07],[1.09,.8],[3.01,.8],[5.015,.97]]){
    box(mint,x,0,-14.46,w,3.2,.44);
    pane('plaster:#bfc7a9',x,.01,-14.235,w,1.04);
  }
  for(const x of [.13,2.05,3.97]){
    const p=(j,r,z)=>[x+r*cos(j*PI/14),2.16+r*sin(j*PI/14),z];
    for(let i=0;i<14;i++){
      const m=i%3?brick:pale;
      quad(m,p(i,.56,-14.23),p(i+1,.56,-14.23),p(i+1,.56,-14.68),p(i,.56,-14.68));
      quad(m,p(i,.56,-14.23),p(i+1,.56,-14.23),p(i+1,.635,-14.23),p(i,.635,-14.23));
      quad(mint,p(i,.635,-14.23),p(i+1,.635,-14.23),[p(i+1,.635,0)[0],3.2,-14.23],[p(i,.635,0)[0],3.2,-14.23]);
    }
    for(const s of sides) {
      box(brick,x+.59*s,.005,-14.45,.077,2.155,.46);
      rod(iron,[x+.26*s,1.75,-14.67],[x+.26*s,1.87,-14.45],.018);
    }
    box(oak,x,1.855,-14.536,.801,.076,.28);
    quad(milk,[x-.15,1.935,-14.39],[x+.15,1.935,-14.39],[x+.01,1.794,-14.388],[x-.01,1.794,-14.388]);
    rod(iron,[x,2.72,-14.383],[x,2.451,-14.383],.01);
    b.lathe(iron,x,-14.383,2.435,[[.085,0],[.025,.051],[.025,.083]],7);
    b.lathe(lit,x,-14.383,2.392,[[0,0],[.054,.02],[.038,.052]],7);
    if(x>1)b.lathe(oak,x,-14.5,1.93,[[.046,0],[.066,.095],[.025,.17],[.039,.212]],7);
    else {
      box(nut,.135,1.93,-14.5,.13,.203,.027); pane('#f4e7ca',.135,1.942,-14.478,.112,.179);
      b.lathe(brass,-.018,-14.5,1.93,[[.034,0],[.011,.036],[.008,.145],[.036,.19],[0,.21]],6);
    }
  }
  // Open-door television console. Rounded CRT, channel dial, speaker grille, runner.
  box(oak,.13,.09,-14.077,.89,.941,.412);
  for(const s of sides) {
    box(oak,.639*s+.13,.118,-13.952,.391,.88,.042);
    pane('wood:#823822',.639*s+.13,.145,-13.923,.346,.832);
  }
  pane('#e2c197',.13,.14,-13.86,.836,.846); pane(nut,.13,.386,-13.852,.79,.572);
  pane(iron,.13,.158,-13.85,.803,.197);
  for(let i=0;i<9;i++)pane('#ac8966',.13,.168+.02*i,-13.845,.79,.006);
  b.ball('metal:#4b4746',.064,.675,-13.844,.31,.234,.088,10);
  pane(iron,.445,.425,-13.846,.111,.5); rod(brass,[.444,.492,-13.88],[.444,.492,-13.812],.037,.037,9);
  for(let j=0;j<6;j++)pane('#ad957e',.445,.647+.045*j,-13.841,.106,.011);
  box(milk,.13,1.035,-14.03,.274,.009,.343);
  b.lathe('#497257',.13,-14.026,1.044,[[.043,0],[.044,.165],[.029,.192]],6);
  foliage(.13,1.254,-14.02,.133,13);
  for(const x of [-1.95,2.05]){
    const velvet='fabric:#143634';
    box(nut,x,.172,-13.4,1.432,.197,.687);
    for(const s of sides){
      box(velvet,x+s*.331,.36,-13.32,.648,.128,.57); box(velvet,x+s*.331,.467,-13.601,.645,.511,.123);
      box(oak,x+.698*s,.626,-13.377,.087,.063,.628);
      for(const z of [-13.66,-13.065]){
        const h=z< -13.4?1.077:.745;
        rod(oak,[x+.696*s,.02,z],[x+.696*s,h,z],.041,.033,6);
        b.lathe(oak,x+.696*s,z,h,[[.031,0],[.056,.022],[.021,.067],[.031,.109],[0,.127]],6);
      }
    }
    box(oak,x,.968,-13.626,1.368,.078,.099);
  }
  // The old writing desk between narrow book stacks.
  for(const s of sides){
    const x=-4.15+s*.822;
    box(nut,x,.03,-13.994,.568,2.48,.346);
    for(let j=0;j<6;j++){
      const y=.212+.371*j;
      box(oak,x,y,-13.8,.576,.043,.083);
      for(let k=0;k<11;k++)pane(['#c19250','#dbd1bc','#47686c','#8d4733','#f2dbc6'][(j*31+k*7)%5],x+(k-5)*.045,y+.044,-13.813,.041,.221+.064*cos(k*8+j));
    }
    box(oak,-4.15+s*.486,0,-13.957,.049,.79,.406);
    box(oak,-4.15+s*.24,.634,-13.873,.466,.147,.259);
  }
  box(oak,-4.15,.783,-13.97,1.085,.042,.503); box(nut,-4.15,1.088,-14.17,.617,.841,.142);
  pane('#b5bdaf',-4.15,1.245,-14.086,.452,.56);
  for(let i=0;i<3;i++)box(['#d0bd9e','#b68544','#785e54'][i],-4.485+i*.331,.832,-13.935,.312,.04,.282);

  // Black five-light bar fitting, espresso machine and hopper.
  box(nut,4.2,.012,-12.56,2.46,.937,.719); box(oak,4.2,.943,-12.56,2.555,.074,.788);
  for(let i=0;i<8;i++)box(oak,3.166+i*.29,.086,-12.185,.239,.831,.05);
  box('metal:#aa9d89',4.183,1.018,-12.54,.898,.442,.455); box(iron,4.178,1.426,-12.54,.943,.062,.51);
  pane('#352620',4.183,1.092,-12.301,.82,.22); box(iron,3.412,1.016,-12.496,.162,.277,.243);
  b.lathe('#644739',3.412,-12.51,1.291,[[.056,0],[.125,.111],[.125,.293],[0,.313]],10);
  rod(iron,[4.15,3.2,-12.485],[4.15,2.539,-12.485],.014);
  box(iron,4.15,2.534,-12.485,1.023,.024,.024);
  for(let i=-2;i<=2;i++){
    const x=4.15+.248*i;
    rod(iron,[x,2.55,-12.485],[x,2.416,-12.485],.014);
    b.lathe(lit,x,-12.485,2.394,[[0,-.077],[.053,-.03],[.091,0],[.02,.054]],7);
  }
}
