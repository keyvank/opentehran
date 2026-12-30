// Mirzakhani, looking in from Mohammad Agha Alley. The stair is round the end of the veranda.
export const venue = {
  name: 'Mirzakhani Mansion', fa: 'عمارت میرزاخانی',
  // poi_photo-1034629/28/27 terrace, elevation, garden; 245645 winter elevation.
  // 1034626 card, 1034625–21 instrument room, shop, parlour, café and theatre; 1034620–19 tapes and menu.
  photos: ['https://balad.ir/p/4gG8b3Qi8J7iB3/gallery'],
  observed: 'Iranshahr, Tehran, 7 m from the pin. The photographed card says Mohammad Agha Alley off Mousavi and spells the name میرزاخانی like the cassette covers and Balad (roster میرخانی). Offset brick house with two loggia bays, pink columns, musical balcony ironwork, three tiers of blue casements, tied curtains and geraniums. Stone court, parasols, bentwood chairs, music parlour and cassette-lined dining room.',
  estimated: 'Summer arrangement; the older bare-tree view has different garden seating. House number differs on card and map. Street gate unseen; open approach. Scale from bricks and chairs, shallow side steps for level walking. Room connections, door opening, garden depth and upper setbacks inferred. Only the ground floor is open; shop, theatre and full instrument collection omitted.',
  width: 9.6, depth: 15, entry: 1.36, eye: [1.62, .68, .225], aim: [.12, -8.7],
  solids: [
    [-4.7,-7.5,.1,7.5],[4.7,-7.5,.1,7.5],[0,-14.9,4.8,.1],
    [-2.32,-.96,2.26,.36],[-.55,-3.48,.46,2.18],[-2.72,-3.46,.98,2.03],[-1.15,-3.46,.23,.26],
    [3.53,-6.52,.88,.86],[4.35,-8.58,.25,.79],[4.35,-3.02,.25,1.46],
    [-2.03,-7.64,2.76,.21],[-3.32,-8.76,1.05,.89],[-2.98,-9.86,1.78,.14],[2.55,-9.56,2.25,.13],
    [-1.17,-10.1,.04,.37],[.27,-10.1,.04,.37],[.65,-11.32,.1,1.64],
    [-4.19,-12.15,.42,.87],[-2.7,-14.36,.87,.43],[-2.98,-10.51,.44,.47],
    [-2.73,-12.15,.38,.58],[-.31,-14.53,.81,.27],
    [.86,-11.33,.13,1.69],[4.48,-12.25,.12,2.56],[2.68,-10.31,.91,.63],
    [1.44,-12.03,.47,.97],[3.92,-12.03,.47,.97],
  ],
};

export function draw(b, sign) {
  const brick = 'brick:#bb8055', shade = 'brick:#975f41', limestone = 'stone:#f5e8ca', chalk = 'plaster:#f5ebd7';
  const teal = 'wood:#073f59', iron = 'metal:#1b303a', silver = 'metal:#d8d7c6', gold = 'metal:#bd914d';
  const nut = 'wood:#633418', honey = 'wood:#955730', lamp = 'glow:#fff3bd', {sin,cos,PI} = Math;
  const box = (...args) => b.box(...args), rod = (k,a,c,r,n=5) => b.rod(k,a,c,r,r,n);
  const wall = (k,l,r,y,h,z,d) => box(k,(l+r)/2,y,z,r-l,h,d);
  const sides = [-1,1], leaves = ['#184932','#3b6b37','#286043','#5b873f'], petals = ['#ae2836','#fff4d7','#cf4423'];

  // Pale garden flagging with scattered granite insets; the L-shaped bed has a blue stone lip.
  box('tile:#ddc697',0,-.15,-7.5,9.6,.15,15);
  for (const [x,z] of [[.72,-2.16],[3.12,-3.6],[1.68,-5.04],[2.16,-5.04],[.72,-7.44],[3.6,-8.4]])
    b.floor(x<2?'stone:#a87768':'stone:#918988',x,z,.477,.477,.004);
  box('metal:#565650',1.68,.002,-3.6,.17,.005,.17);
  for (let i=-2;i<=2;i++) box(iron,1.68+i*.03,.007,-3.6,.012,.003,.13);
  for (const s of sides) {
    const z = s>0?-4.72:-3.75;
    box(chalk,4.7*s,0,z,.2,2.7,-2*z); box(limestone,4.69*s,2.7,z,.22,.075,-2*z);
    for (let i=.13;i<-2*z;i+=.17)
      b.quad(silver,[4.67*s,2.77,-i],[4.67*s,3.43,-i],[4.67*s,3.43,-i-.02],[4.67*s,2.77,-i-.02]);
    box(silver,4.67*s,3.35,z,.028,.03,-2*z);
  }
  box('brick:#fff5da',4.569,.015,-5.99,.062,2.29,3.27);
  for (const z of [-4.26,-7.72]) {
    rod(iron,[4.6,2.55,z],[4.28,2.51,z],.024);
    b.lathe(iron,4.28,z,2.38,[[.146,0],[.09,.085],[.026,.144]],8);
    b.disc(lamp,4.28,z,2.361,.07,.07,.032,8);
  }
  for (const [x,z,w,d] of [[-2.32,-.96,4.52,.72],[-.55,-3.49,.92,4.34]]) {
    box('stone:#b9b5a2',x,0,z,w,.36,d); box('stone:#688498',x,.36,z,w,.065,d);
    b.floor('#524331',x,z,w-.25,d-.24,.427);
  }
  // Shallow overlapping sprays. The sill pots have the alternating pale and red flowers visible from outside.
  function bush(x,y,z,r,h,count,flowers=-1) {
    for(let i=0;i<count;i++) {
      const a=i*2.4+x, t=(i+.5)/count, d=r*(.47+.47*sin(PI*t))*(.86+.14*cos(i*7)), f=i%3!==1 && t>.58 && flowers>=0;
      const u=x+d*cos(a), v=z+d*sin(a), l=y+h*(.18+.72*t), w=r*(.38+.104*cos(i*53)), k=w*cos(a+.37), m=w*sin(a+.37);
      b.quad(f?petals[flowers]:leaves[i%4],[u-m,l,v+k],[u+k*.32,l+h*(.1+.043*sin(i)),v],[u+m,l,v-k],[u-k,l-h*.165,v-m]);
    }
  }
  function pot(x,y,z,r,i) {
    b.lathe(i%3?'#d79b5e':limestone,x,z,y,[[r*.67,0],[r,r*1.6],[r*1.12,r*1.8]],7);
    bush(x,y+r*1.46,z,r*1.6,r*2.13,22,i%3);
  }
  for (const [x,z,h] of [[-.53,-1.18,1.34],[-.55,-2.18,1.58],[-.51,-3.15,1.23],[-.56,-4.28,1.56],[-.54,-5.18,1.34],[-3.52,-.96,1.16]]) {
    rod(nut,[x,.42,z],[x,.42+h*.79,z],.042);
    bush(x,.42,z,.35,h,85);
  }
  for(const z of [-8.98,-8.17,-4.03,-2.69,-1.96]) bush(4.31,0,z,.24,1.52+.32*sin(z),57);
  // Overhanging branches above the cantilever umbrella.
  const fork=[-3.63,3.98,-1.23];
  b.rod('wood:#524529',[-4.08,.42,-.95],fork,.112,.076,7);
  for(let j=0;j<7;j++) {
    const x=-3.37+j*.33,y=4.59+.33*sin(j*1.72),z=-2.41-.085*j+.42*cos(j*2.18);
    b.rod('wood:#524529',fork,[x,y,z],.044,.009,5);
    for(let i=0;i<53;i++) {
      const a=i*2.4,d=.64*Math.sqrt(i/53),u=x+d*cos(a),v=z+d*sin(a),h=y+.195*sin(i*1.65)-d*.37;
      const m=.125*cos(3*a),n=.115*sin(3*a);
      b.quad(leaves[i%4],[u-m,h-.07,v-n],[u+n,h+.065,v-m],[u+m,h+.07,v+n],[u-n,h-.065,v+m]);
    }
  }

  // The right wing sits slightly proud of the wall behind the balconies.
  box('tile:#806d55',0,-.08,-12.24,9.24,.088,5.15);
  box(chalk,0,0,-14.9,9.6,3.1,.2); box(chalk,4.7,0,-12.245,.2,3.1,5.11);
  box('plaster:#c8bda8',-4.7,0,-12.4,.2,3.1,4.8); box(chalk,.65,0,-11.325,.2,3.1,3.27);
  box(chalk,0,3.1,-12.5,9.6,.12,5); box(chalk,2.675,3.1,-9.845,4.25,.12,.31);
  wall(brick,-4.8,.55,3.22,4.3,-12.5,5); wall(limestone,-4.8,.55,7.52,.08,-12.5,5);
  wall(brick,.55,4.8,3.22,6.49,-12.345,5.31); wall(limestone,.55,4.8,9.71,.09,-12.22,5.56);
  for (const [l,r] of [[.55,1.42],[3.94,4.8]]) wall(brick,l,r,0,9.71,-9.565,.25);
  for (let i=0;i<4;i++) wall(brick,1.42,3.94,i?2.54+(i-1)*3.1:0,[.96,1.52,1.52,.97][i],-9.565,.25);

  // Blue-painted casements and reeded veranda doors; model each fold either side of the pinch.
  function leaf(x,y,z,w,h,door=false) {
    const a=door?.62:.055, c=y+(h+a)/2, g=w*.395;
    box('glass:#537486',x,y+a,z,w-.04,h-a,.014);
    for (const s of sides) {
      box(teal,x+s*(w/2-.022),y,z,.044,h,.078);
      for (let j=0;j<6;j++) {
        const p=t=>[x+t*g,c+s*((h-a)/2-.043),z-.025-.012*cos(t*3*PI)], q=t=>[x+t*g*.26,c,z-.034];
        const t=j/3-1,u=(j+1)/3-1;
        b.quad(j%2?'fabric:#fffcde':'fabric:#d9ceaf',q(t),p(t),p(u),q(u));
      }
    }
    box(teal,x,y+h-.065,z,w-.08,.065,.078); box(teal,x,y,z,w-.08,a,.078);
    if(door) box('wood:#12384b',x,y+.065,z,w-.16,.48,.088);
    box(teal,x,c-.025,z-.04,.16,.05,.024); rod(teal,[x,c,z-.05],[x+.035,c-.15,z-.055],.017);
  }
  for(let i=0;i<3;i++) {
    const y=.96+3.1*i;
    box(limestone,2.68,y-.07,-9.49,2.73,.075,.5); box(limestone,2.68,y+1.58,-9.32,2.85,.108,.54);
    if(i) box('#152933',2.68,y,-9.662,2.52,1.58,.04);
    else for(const dy of [0,1.53]) box(teal,2.68,y+dy,-9.56,1.27,.05,.09);
    for(const j of i===2?[0,1,2,3]:[0,3]) leaf(1.735+j*.63,y,-9.56,.63,1.58);
    if(i<2) for(let j=0;j<9;j++) pot(1.55+j*.28,y+.005,-9.37,.078,j+1);
  }
  for (const [l,r] of [[-4.8,-4.23],[-1.83,-1.2],[.3,.55]]) wall(shade,l,r,0,3.22,-9.86,.28);
  box(shade,.425,0,-9.6,.25,3.22,.24);
  for(const [x,w] of [[-3.03,2.4],[-.45,1.5]]) {
    box(shade,x,2.44,-9.86,w,.78,.28); box(teal,x,2.38,-9.81,w,.06,.12);
    box('#1b282b',x,3.24,-9.98,w,2.37,.08);
    for(let i=0;i<4;i++) {
      leaf(x+(i-1.5)*w/4,3.23,-9.89,w/4,2.38,true);
      if(x<-1) leaf(x+(i-1.5)*w/4,.15,-9.83,w/4,2.23,true);
    }
  }
  for (const s of sides) {
    box(teal,-.45+s*.717,0,-10.1,.066,2.38,.73);
    box(gold,-.45+s*.68,1.03,-10.34,.075,.035,.15);
  }
  box(teal,-3.01,1.03,-9.745,.15,.035,.1);
  box(shade,-4.7,0,-8.61,.2,3.1,2.22);
  box(shade,-4.7,3.23,-8.824,.2,2.97,2.352);
  // Basket-weave brick return beside the four-leaf doors.
  for(let i=0;i<9;i++) for(let j=0;j<13;j++) for(let k=0;k<3;k++) {
    const u=(i+j)%2, z=-9.708+i*.234+u*k*.078, y=.025+j*.234+(1-u)*k*.078, w=u?.07:.226, h=u?.226:.07;
    b.quad(k%2?'#e4b47e':'#d59b68',[-4.595,y,z],[-4.595,y+h,z],[-4.595,y+h,z+w],[-4.595,y,z+w]);
  }

  // Plinth, side stair with flowerpots, brick piers and paired round columns.
  box('stone:#dac2a0',-1.97,0,-8.61,5.4,.15,2.22);
  for(let j=0;j<3;j++) {
    box('stone:#bb936f',.855+j*.25,0,-8.64,.25,.114-.038*j,1.47);
    pot(.85+j*.25,.114-.038*j,-7.99,.108,j);
  }
  box(brick,-3.06,.15,-7.67,3.08,.72,.28); box(limestone,-3.06,.87,-7.67,3.09,.06,.34);
  for (let j=0;j<10;j++) box(silver,-1.14+j*.16,.15,-7.62,.023,.47,.025);
  box(nut,-.42,.59,-7.62,1.57,.48,.23);
  for (let j=0;j<7;j++) box('wood:#bd8445',-1.08+j*.22,.625,-7.5,.193,.405,.022);
  for (let j=0;j<5;j++) pot(-1.03+j*.31,1.07,-7.62,.106,j);
  for(const x of [-4.59,-1.39,.535]) box(brick,x,.15,-7.65,.39,2.95,.39);
  for(const x of [-4.25,-1.74]) {
    b.disc('#f3d9ac',x,-7.66,.91,.142,.142,2.19,12);
    b.disc('#dfaa9a',x,-7.66,3.66,.142,.142,2.54,12);
    box(brick,x< -2?-4.59:-1.39,3.23,-7.65,.39,2.97,.39);
  }
  // Two stacked horizontal bands with white strings and paired curled music notes.
  function rail(x,y,z,w,side=false) {
    const p=(u,v)=>[x+(side?0:u),y+v,z-(side?u:0)];
    for (const v of [.31,.64]) box(teal,...p(w/2,v),side?.07:w,.057,side?w:.07);
    const strip=(a,c,d,e,t=.014)=>b.quad(silver,p(a,c),p(d,e),p(d+t,e+t),p(a+t,c+t));
    for(const v of [0,.34]) {
      for(let j=0;j<4;j++) strip(0,v+.026+.086*j,w,v+.026+.086*j);
      for(const u of [.035,.1,.18,w*.53,w-.03]) strip(u,v,u,v+.31);
      for(let j=0;j<2;j++) {
        const u=w-.34+j*.125; strip(u,v+.063,u+.06,v+.25,.023); strip(u+.06,v+.25,u+.109,v+.17,.022);
        b.quad(silver,p(u-.068,v+.025),p(u,v+.04),p(u+.012,v+.089),p(u-.055,v+.08));
      }
    }
  }
  for(const y of [3.1,6.2]) {
    box(limestone,-1.96,y,-8.615,5.68,.13,2.73);
    box(brick,-2.05,y+.13,-7.66,5.36,.47,.23); box(limestone,-2.05,y+.60,-7.66,5.41,.066,.32);
    box(brick,.49,y+.13,-8.64,.28,.47,1.6); box(limestone,.49,y+.60,-8.65,.324,.066,1.58);
    rail(-4.14,y+.666,-7.605,2.24); rail(-1.2,y+.666,-7.605,1.74); rail(.54,y+.666,-7.605,1.83,true);
    if(y>4) for(const [x,w] of [[-4.43,.58],[-1.547,.69]]) box(brick,x,y+.666,-7.64,w,.675,.25);
  }
  for(const x of [-3.23,-.52]) {
    box(limestone,x,4.04,-7.442,.69,.19,.23); box(chalk,x,4.21,-7.442,.726,.045,.26);
    for (const dx of [-.18,.15]) bush(x+dx,4.25,-7.44,.15,.26,29,0);
  }
  for(const [x,z,h] of [[4.39,-9.35,9.68],[-4.69,-7.36,6.39],[-1.43,-7.34,3.5]]) {
    b.disc('#eee7d2',x,z,.03,.046,.046,h,9);
    for(let y=.32;y<h;y+=1.36) b.disc(silver,x,z,y,.053,.053,.025,7);
  }
  rod(silver,[.55,3.1,-9.401],[4.6,3.1,-9.401],.016);
  for(const [x,z] of [[2.68,-9.39],[-3.03,-9.67],[-.45,-9.67]]) {
    rod(iron,[x,2.97,z],[x,2.9,z+.23],.024); b.lathe(iron,x,z+.23,2.73,[[.139,0],[.081,.11],[.036,.18]],9);
    if(x>0) b.disc(lamp,x,z+.23,2.701,.081,.081,.053,9);
    else {
      b.lathe(lamp,x,z+.23,2.495,[[.052,0],[.095,.229]],6);
      b.lathe(iron,x,z+.23,2.424,[[.01,0],[.076,.08]],6);
      for(const s of sides) for(const t of sides) rod(iron,[x+s*.04,2.49,z+.23+t*.04],[x+s*.082,2.74,z+.23+t*.082],.007,4);
    }
  }
  box(iron,-4.51,2.61,-9.26,.175,.42,.25); pot(-4.26,.15,-9.37,.18,0); bush(-4.26,.48,-9.37,.29,1.44,75);

  // Square cafe parasols, one on the cranked side arm and the smaller rust one on a central pole.
  for(const [x,z,w,y,k] of [[-2.79,-3.46,1.75,2.83,'fabric:#364335'],[3.51,-6.52,1.1,2.54,'fabric:#9f3921']]) {
    if(x<0) {
      box('#43413b',-1.14,0,z,.42,.24,.46); box(iron,-1.15,.24,z,.073,2.82,.073);
      box(iron,-1.97,3,z,1.72,.067,.067); rod(iron,[-1.15,2.19,z],[-1.6,3,z],.036);
    }
    rod(silver,[x,x<0?3.04:.008,z],[x,x<0?y-.45:y,z],.035);
    const p=(i,t)=>[x+w*Math.round(cos(i*PI/4))*t,y-w*.31*t,z+w*Math.round(sin(i*PI/4))*t];
    for(let i=0;i<8;i++) {
      b.quad(k,p(i,.018),p(i,1),p(i+1,1),p(i+1,.018));
      rod(silver,[x,y-.035,z],p(i,1),.012,4); rod(silver,[x,y-.45,z],p(i,.46),.012,4);
    }
    b.disc(k,x,z,y-.023,.09,.09,.05,8);
  }

  // Splayed legs, hoop stretcher, circular seat, and the fan of slats under a curved crest.
  function chair(x,y,z,a,k) {
    const p=(u,v,h)=>[x+cos(a)*u+sin(a)*v,y+h,z+cos(a)*v-sin(a)*u];
    const arc=(t,r,h)=>p(sin(t)*r,cos(t)*r,h);
    b.disc(k,x,z,y+.421,.209,.209,.038,12);
    for(const s of sides) for(const t of sides) rod(k,p(.184*s,.18*t,0),p(.135*s,.125*t,.44),.019,4);
    for(let i=0;i<12;i++) {
      const t=i*PI/6,u=t+PI/6;
      b.quad(k,arc(t,.209,.18),arc(t,.209,.208),arc(u,.209,.208),arc(u,.209,.18));
    }
    for(let i=-3;i<=3;i++) {
      rod(k,arc(i*.236,.184,.445),arc(i*.31,.238,.82),.013,4);
      if(i<3) b.quad(k,arc(i*.31,.238,.783),arc(i*.31,.238,.862),arc((i+1)*.31,.238,.862),arc((i+1)*.31,.238,.783));
    }
  }
  function table(x,z,y,places,k=nut) {
    box(k,x,y+.715,z,.8,.046,.8);
    for(const a of sides) for(const c of sides)
      b.rod(k,[x+.36*a,y,z+.36*c],[x+.34*a,y+.717,z+.34*c],.026,.053,4);
    for(const a of places) chair(x+.6*sin(a*PI/2),y,z+.6*cos(a*PI/2),a*PI/2,k);
    for(const s of sides) b.quad('#e2d9bf',[x-.06,y+.761,z+s*.04],[x+.06,y+.761,z+s*.04],
      [x+.06,y+.84,z],[x-.06,y+.84,z]);
  }
  for(const z of [-4.5,-2.39]) table(-2.72,z,0,[.05,1,1.98,3.05]);
  table(3.51,-6.52,0,[0,2],'#52403a'); table(-3.32,-8.77,.15,[.06,1.03,1.96]);
  table(2.68,-10.09,.008,[2,1.02,2.98]);
  for(const x of [1.44,3.92]) table(x,-12.03,.008,[.03,2.04]);

  // Both long walls are floor-to-ceiling tape cases. Stagger the spine colours and the widths of runs.
  const spines=['#e8d8ae','#906550','#faf2de','#888370','#d5aa5e','#6d5752','#354653','#c6bdab'];
  for(const s of sides) {
    const x=2.675+s*1.925, end=s<0?-13:-14.8, len=-9.69-end, z=end+len/2;
    box(nut,x-.105*s,.008,z,.21,2.82,len);
    for(let i=0;i<14;i++) {
      const y=.035+i*.199, u=x-.218*s;
      box(honey,x-.126*s,y,z,.252,.029,len);
      for(let j=0;j<53;j++) {
        const a=end+len*j/53, c=a+len/53-.006;
        const k=spines[(j*19+Math.floor(j/3)*i+i*i+16+s)%8];
        b.quad(k,[u,y+.03,a],[u,y+.185,a],[u,y+.185,c],[u,y+.03,c]);
        if((j+i)%4===1) {
          const v=u-.003*s,t=(a+c)*.5;
          b.quad('#d6d1bc',[v,y+.03,t],[v,y+.185,t],[v,y+.185,t+.015],[v,y+.03,t+.015]);
        }
      }
    }
    for(let j=0;j<=4;j++) box(nut,x-.128*s,0,end+len*j/4,.256,2.84,.032);
    for(let j=0;j<13;j++) box(spines[(5*j+1)%8],x-.052*s,2.84,end+len*(j+.5)/13,.1,.25,len/13-.012);
    const u=2.68+s*1.49;
    box(nut,u,.009,-9.782,.455,2.815,.184);
    for(let i=0;i<13;i++) for(let j=0;j<5;j++) {
      const a=u-.205+j*.083,y=.27+i*.197;
      b.quad(spines[(i*3+j*j)%8],[a,y,-9.88],[a+.08,y,-9.88],[a+.08,y+.156,-9.88],[a,y+.156,-9.88]);
    }
  }
  box('plaster:#edce8f',2.68,.008,-9.699,2.53,.952,.018);
  box('plaster:#edce8f',2.68,2.54,-9.699,2.53,.56,.018);
  box(iron,2.68,2.58,-9.726,1.86,.478,.06); box(chalk,2.68,2.609,-9.76,1.81,.439,.017);
  box(limestone,2.68,3.03,-9.8,2,.055,.076);
  for(const x of [1.48,3.88]) box(chalk,x,2.65,-9.79,.238,.372,.176);
  // Short drop brass chandelier, flared shades and pendants below the arms.
  b.lathe(gold,2.68,-12.25,2.15,[[.02,0],[.128,.13],[.062,.18],[.035,.74],[.126,.79],[.046,.92],[.24,.95]],12);
  for(let i=0;i<7;i++) {
    const x=2.68+.415*cos(i*2*PI/7),z=-12.25+.415*sin(i*2*PI/7);
    rod(gold,[2.68,2.32,-12.25],[x,2.24,z],.019); b.disc(gold,x,z,2.24,.067,.067,.069,7);
    b.lathe(lamp,x,z,2.3,[[.04,0],[.053,.174],[.079,.242]],7);
    b.lathe('#ffe1a4',x,z,2.106,[[.003,0],[.04,.061],[.01,.135]],6);
  }

  // Adjacent listening parlour: worn plaster, dark tile rug, bright cushions on square walnut frames.
  b.floor('stone:#b89e81',-2,-12.4,5.08,4.78,.01); b.floor('tile:#645846',-2.85,-12.19,3.41,3.62,.013);
  function sofa(x,z,w,k,s) {
    const part=(u,y,v,a,h,d,m=nut)=>box(m,x+(s===1?v:u),y,z+(s===1?u:s<0?-v:v),s===1?d:a,h,s===1?a:d);
    for(const a of sides) {
      part(a*w/2,.016,0,.056,.615,.066);
      for(const v of [-.32,.32]) part(a*w/2,.014,v,.061,.62,.06);
      part(a*w/2,.578,0,.064,.061,.7); part(a*w/4,.43,-.241,w/2-.012,.439,.158,k);
    }
    part(0,.27,0,w,.087,.676); part(0,.357,.031,w-.04,.103,.58,k);
  }
  sofa(-4.19,-12.15,1.56,'fabric:#bd0916',1); sofa(-2.7,-14.36,1.56,'fabric:#03929e',0);
  sofa(-2.98,-10.51,.74,'fabric:#616335',-1);
  box(honey,-2.73,.46,-12.15,.719,.049,1.13); bush(-2.73,.5,-12.15,.16,.13,27,0);
  for (const s of sides) for(const t of sides) box(nut,-2.73+s*.305,.014,-12.15+.49*t,.048,.447,.047);
  function tombak(x,y,z,k) {
    b.lathe(k,x,z,y,[[.135,0],[.067,.056],[.061,.246],[.148,.271],[.164,.448]],10);
    b.disc('#c3a472',x,z,y+.448,.164,.164,.022,10);
  }
  box(chalk,-4.454,1.46,-12.15,.29,.079,2.24); tombak(-4.422,1.539,-12.15,iron);
  for(let i=-5;i<=5;i++) {
    const h=.29-.047*Math.abs(i);
    box(limestone,-4.525,1.46-h,-12.15+i*.073,.15,h,.076);
  }
  for(const s of sides) {
    const z=-12.15+s*.671;
    b.disc(iron,-4.416,z,1.54,.034,.064,.036,7); rod(iron,[-4.416,1.56,z-.056],[-4.416,1.824,z-.056],.009);
    rod(iron,[-4.416,1.82,z-.056],[-4.416,1.739,z+.04],.012);
  }
  box(nut,-.31,.01,-14.54,1.61,.723,.461);
  box('plaster:#666670',-.31,.01,-14.777,1.61,2.7,.042);
  for(const s of sides) for(const y of [1.476,1.938]) {
    box(gold,-.31+s*.195,y,-14.737,.295,.375,.047);
    box(chalk,-.31+s*.195,y+.026,-14.707,.239,.323,.016);
  }
  for(let i=0;i<3;i++) tombak(-.894+i*.37,.733,-14.56,i===1?honey:nut);
  for(const x of [.156,.285]) {
    box(iron,x,.733,-14.419,.121,.157,.021);
    sign(x,.819,-14.405,.112,.129,'عمارت میرزاخانی','','#ebe4d6','#201b1a',0);
  }
}
