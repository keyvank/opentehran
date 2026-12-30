// Orsa, Ostad Hamid Samandarian, Iranshahr. Neshan images:
// 15875080 / 15784036 gate day/night; 15784024, 15784028, 15784030 hall and stair;
// 15784026 lamp room; 15784022, 15835326, 15784018 books; 15784008 upper terrace.
export const venue = {
  name: 'Orsa Book House', fa: 'خانه کتاب اُرسا',
  photos: ['https://neshan.org/maps/places/a1575b92445caa2945e59baf3b852a20'],
  observed: 'Neshan’s کافه و خانه کتاب اُرسا at 35.712548, 51.419697 is 5 m from the pin and shares the Samandarian St phone with Balad P9JhX7Bs1AEBVU. The name is on the recessed white gateway. Carved walnut leaves, blue no. 27 plate, round blade, gas fittings, lamp-lined garden path, brick vaults, antique radios and books in black steel shelving, patterned risers, coloured glass lamps and a curtained terrace.',
  estimated: 'Used the visible ۲۷ (also Balad), though Neshan lists 29. Scaled from the gate; left garden extent, house elevation, room connections and levels inferred. Compressed the approach and omitted its far steps for level access. Only the ground floor is walkable.',
  width: 7.6, depth: 14.8, entry: 1.98, eye: [1.03, 3.92, .084], aim: [1.61, -.48],
  solids: [
    [-1.29,-.58,2.51,.27], [3.26,-.53,.54,.42], [2.83,-1.18,.12,.43],
    [-3.7,-7.8,.1,7], [3.7,-7.8,.1,7], [0,-14.7,3.8,.1],
    [-1.87,-4.02,1.7,2.88], [3.34,-4.78,.31,3.06],
    [-1.31,-8.1,2.29,.1], [3.26,-8.1,.35,.1],
    [-.33,-8.5,.09,.3], [-.33,-10.93,.09,.43],
    [-1.98,-8.39,1.27,.19], [-2.4,-9.6,.94,.27],
    [-3.18,-11.27,.42,.09], [-.78,-11.27,.46,.09],
    [-1.92,-14.42,1.68,.18], [-3.43,-12.82,.17,1.46], [-2.05,-12.81,.68,.34],
    [-.06,-11.3,.19,.77], [1.09,-12.31,1.16,.22], [2.95,-12.16,.65,2.44],
  ],
};

export function draw(b, sign) {
  const box = b.box.bind(b), rod = b.rod.bind(b), quad = b.quad.bind(b), floor = b.floor.bind(b);
  const ivory = 'plaster:#eee8db', sand = 'plaster:#d8bfa1', white = '#ede6d9', zinc = 'metal:#77746e';
  const oak = 'wood:#894c29', nut = 'wood:#542b19', iron = 'metal:#2c2521', brass = 'metal:#b88948';
  const {sin,cos,PI} = Math;
  box('concrete:#786e64',0,-.13,-7.4,7.6,.122,14.8);
  for (let j=0; j<32; j++) for (let i=0; i<20; i++) {
    if(j>=5&&j<27&&i>0&&i<9) continue;
    floor(['stone:#9d938b','stone:#958d87','stone:#a59a90'][(i*7+j*j+3*i*j)%3],-3.61+i*.38,-.125-j*.25,.376,.246,0);
  }

  // The door frame sits well behind the plaster face. A thin zinc drip spans the whole reveal.
  box(ivory,-1.75,0,-.65,4.1,2.58,.36);
  box(ivory,3.38,0,-.55,.84,3.49,.56);
  box(ivory,-.42,2.58,-.65,6.76,.91,.36);
  box(ivory,1.63,2.43,-.73,2.66,.15,.2);
  box(ivory,0,3.49,-.41,7.6,.105,1.02);
  box(zinc,0,3.595,-.41,7.6,.028,1.06);
  box(nut,1.63,2.30,-.722,2.66,.13,.16);
  for (const x of [.33,2.93]) box(nut,x,0,-.727,.06,2.30,.15);
  // Cut mouldings: raised arris, dark quirk, bevel back onto the lower field.
  function leaf(x,z,a) {
    const p=(u,y,v)=>[x+u*cos(a)+v*sin(a),y,z-u*sin(a)+v*cos(a)];
    function ring(u,y,w,h,d) {
      return [p(u-w,y-h,d),p(u+w,y-h,d),p(u+w,y+h,d),p(u-w,y+h,d)];
    }
    function rim(k,r,s) { for(let i=0;i<4;i++) quad(k,r[i],r[(i+1)%4],s[(i+1)%4],s[i]); }
    const front=ring(.437,1.156,.437,1.14,0), back=ring(.437,1.156,.437,1.14,-.066);
    quad(nut,...front); quad(nut,...back); rim(nut,front,back);
    function panel(u,y,w,h) {
      const r=(t,d)=>ring(u,y,w-t,h-t,d);
      rim('wood:#67341e',r(0,.002),r(.014,.019));
      rim('wood:#30190f',r(.014,.019),r(.031,.005));
      rim('wood:#754225',r(.031,.005),r(.047,.014));
      quad('wood:#61311b',...r(.047,.014));
    }
    for(let i=0;i<6;i++) for(const u of [.284,.59]) panel(u,.45+i*.298,.128,.127);
    panel(.437,.166,.28,.112);
    for(const u of [.069,.804]) {
      const stile=ring(u,1.156,.039,1.14,.017);
      rim(nut,ring(u,1.156,.047,1.14,0),stile); quad(nut,...stile);
    }
  }
  leaf(.36,-.67,0); leaf(2.78,-1.55,-1.44);
  for(const y of [.23,1.99]) rod(iron,[2.89,y,-.645],[2.89,y+.089,-.645],.017);
  const title='خانه کتاب اُرسا';
  sign(1.617,2.999,-.461,2.10,.54,title,'','transparent','#694835');
  sign(1.61,3.01,-.441,2.10,.54,title,'','transparent','#401f16');
  box('#123165',2.76,2.375,-.609,.19,.16,.03);
  sign(2.76,2.47,-.59,.18,.112,'۲۷','','transparent','#f1f0df');
  box('#24467b',2.507,2.367,-.601,.30,.112,.02);
  for(const y of [2.388,2.416,2.46]) box('#b7c1bc',2.50,y,-.589,.28,.005,.003);
  box(zinc,2.945,1.46,-.478,.025,.225,.106);
  box(iron,2.929,1.575,-.478,.01,.084,.085);
  box(white,2.927,1.49,-.478,.01,.022,.046);
  rod(white,[2.845,3.48,-.407],[2.83,3.394,-.356],.07,.05,12);
  rod(iron,[2.83,3.40,-.36],[2.822,3.374,-.328],.031,.029,10);
  // Round projecting blade with the two white sprays around the type.
  const yaw=-1.31, disc=(r,v,d)=>[3.64+r*cos(yaw)+d*sin(yaw),3.18+v,.32-r*sin(yaw)+d*cos(yaw)];
  box(iron,3.64,3.11,-.077,.052,.13,.39);
  rod(iron,disc(0,0,-.053),disc(0,0,.053),.234,.234,32);
  for(const s of [-1,1]) {
    rod(white,disc(0,0,.052*s),disc(0,0,.075*s),.232,.232,32);
    rod('#242329',disc(0,0,.074*s),disc(0,0,.079*s),.215,.215,32);
    sign(...disc(0,0,.083*s),.336,.125,title,'','transparent','#ffffff',yaw+(s<0?PI:0));
    for(let i=0;i<40;i++){
      const t=i*PI/20, q=(r,a)=>disc(r*cos(t+a),r*sin(t+a),s*.081);
      quad(white,q(.175,-.06),q(.192,-.018),q(.204,.067),q(.185,.022));
    }
  }
  // Exposed, overpainted gas line, unions, pressure regulator and wall stand-offs.
  const pipe=(a,c,r=.021)=>rod('#e3decf',a,c,r,r,8);
  pipe([2.94,2.56,-.52],[2.94,2.56,-.218]); pipe([2.94,2.56,-.218],[3.29,2.56,-.218]);
  pipe([3.29,0,-.218],[3.29,2.56,-.218],.026);
  for(const y of [.38,1.05,1.56,1.94,2.25]) {
    pipe([3.29,y,-.218],[3.29,y+.038,-.218],.042);
    box(white,3.29,y,-.251,.146,.026,.043);
  }
  pipe([3.17,1.84,-.218],[3.51,1.84,-.218],.042);
  pipe([3.29,1.98,-.218],[3.74,1.98,-.218]); pipe([3.74,1.98,-.218],[3.74,2.76,-.218]);
  pipe([3.74,2.76,-.218],[3.74,2.76,-.29]);
  rod(white,[3.49,1.84,-.21],[3.49,1.84,-.137],.078,.12,14);
  rod(white,[3.49,1.84,-.137],[3.49,1.84,-.09],.124,.079,14);
  pipe([3.49,1.84,-.1],[3.49,1.84,-.022],.031);
  rod(iron,[3.49,1.84,-.023],[3.49,1.84,-.018],.022);

  // Narrow forecourt, with three courses of conduit and hanging star-shaped wall lanterns.
  for(const s of [-1,1]) {
    box(ivory,s*3.7,0,-4.415,.2,2.94,7.17);
    box('#c7bba9',s*3.65,2.94,-4.415,.3,.085,7.17);
  }
  for(let i=0;i<3;i++) rod('#9a9386',[3.562,2.57+i*.065,-.83],[3.562,2.57+i*.065,-8],.022);
  for(const z of [-2.04,-4.48,-6.92]){
    box('#d5cfc2',3.54,0,z,.12,2.78,.146);
    box(iron,3.36,2.55,z,.31,.033,.036);
    b.lathe(iron,3.22,z,2.39,[[.076,0],[.03,.065],[.016,.07],[.016,.19]],8);
    b.lathe('glow:#ffdf9a',3.22,z,2.17,[[0,0],[.061,.052],[.053,.104],[.105,.18],[.056,.227]],8);
    b.disc(iron,3.22,z,2.155,.023,.023,.029,7);
  }
  box('stone:#b9ad97',-1.87,0,-4.02,3.4,.126,5.76);
  floor('#635340',-1.87,-4.02,3.24,5.6,.128);
  floor('#594933',3.375,-4.78,.446,6.12,.003);
  const greens=['#36472c','#526733','#789741','#91ab54','#496333'];
  function bush(x,z,r,h,seed,n) {
    rod('wood:#635038',[x,0,z],[x,h*.94,z],r*.083,.018,6);
    for(let j=0;j<n;j++){
      const a=j*2.4+seed, f=(j*31%97)/97, y=h*(.32+f*.64);
      const l=r*(.39+.44*sin(f*PI)+.38*cos(j*19.8)), u=cos(a), v=sin(a);
      const pt=(d,w,k)=>[Math.min(3.616,x+l*(d*u-w*v)),y+k*l,z+l*(d*v+w*u)];
      if(!(j%7)) rod('wood:#655137',[x,y*.68,z],pt(.91,0,.08),.012,.006,4);
      const tilt=.49*sin(j*7.7);
      quad(greens[j%5],pt(.05,0,-.36),pt(.62,-.25,.04),pt(1,0,.16+tilt),pt(.63,.24,.14));
      quad(greens[(j+3)%5],pt(.52,0,.03),pt(.96,-.17,.23),pt(1.13,0,.33-tilt),pt(.85,.12,.29));
    }
  }
  for(const [z,r,h] of [[-1.82,.28,2.14],[-2.8,.33,1.42],[-4.5,.44,1.61],[-5.37,.43,1.7],[-6.3,.38,1.24]])
    bush(3.28,z,r,h,z,82);
  for(let i=0;i<22;i++){
    const a=2.4*i, t=(r,y,w)=>[3.16+r*cos(a)-w*sin(a),y,-3.62+r*sin(a)+w*cos(a)];
    quad('#899a48',t(0,0,0),t(.25,.36,.038),t(.56,.17+(i%7)*.07,0),t(.25,.36,-.038));
  }
  for(const [x,z,r,h] of [[-2.57,-5.7,.76,1.26],[-.83,-5.8,.54,1.6],[-2.74,-2.16,.63,1.56],[-1.85,-3.93,.67,.68]]) bush(x,z,r,h,h,56);
  // Upright cypress visible above the left end of the gate.
  rod(nut,[-.95,0,-2.68],[-.95,4,-2.68],.16,.055);
  for(let i=0;i<21;i++){
    const a=i*2.4, y=.8+i*.188, r=.53-.21*i/20;
    const x=-.95+r*cos(a),z=-2.68+r*sin(a);
    b.lathe(['#243723','#2e4129','#34482e'][i%3],x,z,y,[[0,0],[r,.6],[r*.71,1.2],[0,2.07]],7);
    for(let j=0;j<7;j++){
      const t=a+2.4*j, h=.66+j*.166;
      const p=(u,v,k)=>[x+r*(u*cos(t)-v*sin(t)),y+h+k,z+r*(u*sin(t)+v*cos(t))];
      quad(j%2?'#354e2e':'#445835',p(.21,0,-.17),p(.86,-.29,.095),p(1.14,.02,.36),p(.71,.32,.16));
    }
  }

  // House beyond the garden. Shallow brick jack vaults on parallel iron beams.
  for(const s of [-1,1]) box(sand,3.7*s,0,-11.4,.2,3.6,6.8);
  box(sand,0,0,-14.7,7.2,3.6,.2);
  box(ivory,0,3.6,-11.4,7.6,.16,6.8);
  for(let i=0;i<6;i++){
    const x=-3.6+i*1.2;
    const vault=(j,z)=>[x+.2*j,3.45+.14*sin(j*PI/6),z];
    for(let j=0;j<6;j++) quad('brick:#c18c61',vault(j,-8.18),vault(j+1,-8.18),vault(j+1,-14.61),vault(j,-14.61));
    if(i) box(iron,x,3.392,-11.4,.054,.086,6.4);
  }
  for(const [x,w] of [[-3.39,.42],[.1,1.76],[3.255,.69]]) box(ivory,x,0,-8.1,w,2.66,.2);
  box(ivory,1.945,2.55,-8.1,1.93,.11,.2);
  box(ivory,0,2.66,-8.1,7.2,.94,.2);
  box(sand,-1.98,0,-8.1,2.4,.28,.2);
  for(const x of [1.01,2.88]) box(nut,x,0,-8.085,.06,2.53,.25);
  box(oak,1.945,2.48,-8.083,1.93,.074,.25);
  // Two perpendicular plaster arches around the antique telephone niche.
  function arch(x,z,r,side,left,right) {
    const p=(u,y,d)=>side?[x+d,y,z+u]:[x+u,y,z+d];
    for(const [u,w] of [[-r-left/2,left],[r+right/2,right]])
      box(sand,...p(u,0,0),side ? .18 : w,3.6,side ? w : .18);
    for(let j=0;j<16;j++){
      const pt=(i,d,top=false)=>p(-r*cos(i*PI/16),top ? 3.6 : 1.75+r*sin(i*PI/16),d);
      quad(sand,pt(j,-.09),pt(j+1,-.09),pt(j+1,.09),pt(j,.09));
      for(const d of [-.09,.09]) quad(sand,pt(j,d),pt(j+1,d),pt(j+1,d,true),pt(j,d,true));
    }
  }
  arch(-.33,-9.65,.85,true,.86,.6);
  arch(-2,-11.27,.76,false,.84,.82);
  floor('tile:#e5dcca',0,-11.4,7.2,6.4,0);
  floor('tile:#b39278',-1.98,-12.98,3.22,3.24,.003);
  for(let i=0;i<15;i++) for(let j=0;j<11;j++){
    const x=-3.36+i*.48, z=-8.46-j*.56, k=x<-.4&&z>-11.3?'#b28162':'#bcb6a9';
    if(x<-.4&&z<-11.36) continue;
    quad(k,[x-.16,.006,z],[x,.006,z+.18],[x+.16,.006,z],[x,.006,z-.18]);
  }
  box(nut,-.21,1.29,-10.91,.068,.36,.187);
  box(iron,-.145,1.43,-10.91,.093,.15,.16);
  rod(iron,[-.08,1.52,-11.02],[-.08,1.52,-10.8],.029);
  b.lathe('stone:#956546',-.039,-10.98,0,[[.126,0],[.211,.26],[.199,.4],[.121,.56],[.13,.66],[.099,.66],[.08,.54]],10);
  b.lathe(brass,.043,-11.87,0,[[.119,0],[.132,.06],[.031,.12],[.052,.32],[.021,.89],[.086,.99]],10);
  b.ball('glow:#ffe1a3',.043,1.064,-11.87,.125,.095,.125,8);
  // Tile-faced stair, walnut nosings and collared wrought-iron balusters.
  for(let i=0;i<13;i++){
    const y=.18*i,z=-9.858-.274*i;
    box('tile:#c3b79f',2.967,0,z,1.266,y+.143,.274);
    box(nut,2.957,y+.143,z+.012,1.286,.037,.295);
    for(let j=0;j<10;j++){
      const u=2.394+j*.126, p=(a,c)=>[u+a,y+.072+c,z+.139];
      quad('#737e7b',p(-.059,0),p(0,.046),p(.059,0),p(0,-.046));
      quad('#daae72',p(-.022,-.021),p(.022,-.021),p(.022,.021),p(-.022,.021));
    }
    box(iron,2.354,y+.18,z,.023,.922,.023);
    for(const h of [.46,.73]) box(iron,2.354,y+h,z,.047,.048,.047);
  }
  box(oak,2.96,2.29,-13.93,1.28,.05,1.34);
  rod(iron,[2.354,1.08,-9.81],[2.354,3.31,-13.20],.043,.043,6);

  // Four lights under a three-part transom in the old lamp showroom.
  box(white,-1.98,.22,-8.32,2.46,.08,.51);
  for(const y of [.34,2.15,2.62]) box(white,-1.98,y-.04,-8.124,2.4,.08,.129);
  for(let i=0;i<5;i++){
    const x=-3.145+i*.583;
    box(white,x,.38,-8.125,.066,i===2?1.73:2.20,.131);
    if(i===4) break;
    for(const d of [-1,1]){
      const u=x+.291+d*.122;
      box(white,u,.38,-8.013,.014,1.72,.016);
      for(const k of [-1,1]) rod(white,[u,1.23,-8.01],[x+.291,1.23+k*.42,-8.01],.008,.008,4);
    }
  }
  quad('glass:#b5c5b5',[-3.18,.3,-8.12],[-.78,.3,-8.12],[-.78,2.62,-8.12],[-3.18,2.62,-8.12]);
  box(nut,-3.405,1.63,-8.265,.267,.56,.14);
  rod('#eee1c4',[-3.405,2,-8.33],[-3.405,2,-8.355],.102,.102,18);
  for(const [x,y] of [[-.058,.034],[.018,.081]]) rod(iron,[-3.405,2,-8.36],[-3.405+x,2+y,-8.36],.007);
  b.ball(brass,-3.405,1.75,-8.34,.04,.04,.01,7);
  for(const x of [-2.57,-1.42]){
    box(oak,x,2.722,-8.221,.83,.648,.042);
    box(x<-2?'fabric:#772f21':'fabric:#aa6e41',x,2.747,-8.247,.778,.597,.021);
  }
  box(oak,-2.4,.74,-9.6,1.88,.18,.54);
  box(nut,-2.4,.24,-9.6,1.79,.037,.5);
  for(const x of [-3.23,-1.57]) for(const z of [-9.39,-9.81]) rod(nut,[x,.01,z],[x,.75,z],.02,.04,5);
  const shades=['glow:#f0bb78','glow:#64c057','glow:#ee8856','glow:#ffe59c','glow:#1dab60','glow:#dd3726','glow:#d39059','#b69475','#519597','#34271d'];
  for(let i=0;i<10;i++){
    const tall=i<6, x=tall ? -3+i*.4 : -2.985+(i-6)*.398, z=tall ? -8.386 : -9.60;
    const h=tall ? 1.1+(i%2)*.162 : .34+(i-6)*.047;
    b.lathe(brass,x,z,tall ? .30 : .92,[[.104,0],[.104,.022],[.044,.045],[.011,.089],[.011,h]],8);
    const y=h+(tall ? .30 : .92);
    b.lathe(shades[i],x,z,y,i%3===1||i===8 ? [[0,0],[.11,.036],[.13,.14],[.086,.225],[0,.25]]
      : [[0,0],[.154,.019],[.135,.083],[.054,.129],[.045,.169],[0,.174]],10);
  }
  rod(brass,[-1.95,2.44,-9.75],[-1.95,3.55,-9.75],.009);
  b.ball('glow:#ffa946',-1.95,2.4,-9.75,.259,.234,.259,14);
  b.disc(brass,-1.95,-9.75,2.15,.095,.095,.043,10);

  // Book spines over recessed cases, including the short return around the reading nook.
  const covers=['#796346','#ce7753','#7c3e3a','#ded6bb','#6e8788','#4b4c53','#e5b047','#ede2c9','#374158','#408584','#cfb99f','#9e483b','#a39b77'];
  function books(x,y,z,w,n,side,series) {
    const p=(u,v,d)=>side ? [x+d,y+v,z-u] : [x+u,y+v,z+d];
    const face=(k,l,t,r,h,d)=>quad(k,p(l,t,d),p(r,t,d),p(r,h,d),p(l,h,d));
    const s=w/n;
    for(let i=0;i<n;i++){
      const f=i*23+Math.floor(y*13)+n+Math.round((x+4)*31), u=i*s-w/2, R=u+s-.003;
      const h=series ? .234 : .18+(f%9)*.01, d=(f%5)*.003;
      face(series||covers[f%covers.length],u,0,R,h,d);
      quad('#ede0bb',p(u,h,d),p(R,h,d),p(R,h,-.14),p(u,h,-.14));
      if(series||i%3) face(series?'#b5984c':'#e7d6ba',u+.003,h*.75,R-.003,h*.81,d+.002);
    }
  }
  for(const side of [false,true]){
    const loc=(u,y,v)=>side ? [-3.57+v,y,-12.82-u] : [-1.88+u,y,-14.58+v];
    const fit=(k,u,y,v,w,h,d)=>box(k,...loc(u,y,v),side?d:w,h,side?w:d);
    const w=side?2.8:3.26;
    fit(nut,0,.06,.085,w,2.555,.162);
    for(let i=0;i<4;i++) fit(iron,(i/3-.5)*w,.05,.20,.045,2.59,.281);
    for(let j=0;j<=7;j++){
      fit(oak,0,.10+j*.353,.186,w,.033,.316);
      if(j<7) for(let i=-1;i<=1;i++) books(...loc(i*w/3,.133+j*.353,.296),w/3-.052,16+j%3,side);
    }
  }
  box(nut,-2.05,.722,-12.81,1.36,.06,.68);
  for(const x of [-2.64,-1.46]) for(const z of [-13.074,-12.546]) rod(nut,[x,.006,z],[x,.74,z],.019,.034,5);
  for(let i=0;i<10;i++){
    const x=-2.56+(i%5)*.254,z=-12.665-Math.floor(i/5)*.304;
    box(covers[i],x,.782,z,.224,.036,.286);
    floor('#e3d3b8',x,z+.057,.154,.032,.819);
  }
  // Ten open shelves in three bays: paired bound sets, receivers, CRT, dial phone, pottery.
  for(let i=0;i<4;i++) for(const z of [-12.50,-12.12]) box(iron,-.03+i*.75,.01,z,.046,3.335,.045);
  for(let j=0;j<=10;j++) box(oak,1.095,.071+j*.319,-12.31,2.295,.032,.391);
  for(const [j,k] of [[5,'#875633'],[6,'#293249']]) books(1.095,.103+j*.319,-12.129,.69,12,false,k);
  for(const i of [0,1,2]) for(const j of [7,8]) books(.345+i*.75,.103+j*.319,-12.14,.67,9,false);
  for(const [i,j] of [[0,2],[0,6],[1,2],[1,3],[2,2],[2,5]]){
    const x=.345+.75*i,y=.103+j*.319;
    box(j%2?iron:zinc,x,y,-12.30,.483,.213,.296);
    box('#252321',x-.086,y+.024,-12.146,.256,.153,.022);
    box('#c9b698',x+.123,y+.115,-12.146,.165,.044,.023);
    for(const u of [.076,.167]) rod(zinc,[x+u,y+.062,-12.153],[x+u,y+.062,-12.12],.028,.028,8);
  }
  for(const [x,j] of [[.33,3],[1.13,0],[1.75,0],[1.99,0],[1.86,1],[.22,5],[1.12,9]])
    b.lathe(j%2?brass:'stone:#ad896a',x,-12.293,.103+j*.319,[[.051,0],[.09,.076],[.081,.149],[.032,.189],[.038,.232]],8);
  for(const [x,j] of [[.33,1],[.37,4],[1.07,1],[1.89,6]]) for(let i=0;i<3;i++)
    box(covers[2*j-i],x+.012*i,.103+j*.319+i*.043,-12.28,.27+.018*i,.042,.193);
  box(iron,1.85,1.06,-12.29,.194,.074,.19);
  rod(iron,[1.706,1.193,-12.26],[1.994,1.193,-12.26],.03);
  for(const x of [1.73,1.97]) b.disc(iron,x,-12.26,1.134,.043,.043,.055,8);
  for(const [x,z] of [[.61,-10.65],[1.63,-10.65],[-2.8,-12.91],[-1.5,-12.91]]){
    box(iron,x,3.29,z,.127,.195,.38);
    box('glow:#ffe5bd',x,3.278,z,.094,.015,.296);
  }

  // Upper cafe seen from the garden: four gathered curtains below the sliding canopy.
  box(ivory,0,3.76,-14.7,7.6,2.85,.2);
  for(const s of [-1,1]) box(ivory,s*3.7,3.76,-11.3,.2,2.85,6.6);
  box(ivory,0,3.76,-8.12,7.2,.46,.24);
  box(white,0,6.47,-8.10,7.2,.14,.164);
  for(let i=0;i<5;i++){
    const x=-3.6+i*1.8;
    box(white,x,6.61,-11.4,.08,.092,6.8);
    box(white,x,4.22,-8.1,.048,2.25,.042);
  }
  for(let i=0;i<4;i++){
    const x=-2.7+i*1.8;
    const fold=(j,r,y)=>[x+r*(j/7-1),y,-8.24-(j%2)*.054];
    for(let j=0;j<14;j++){
      const cloth=j%2 ? 'fabric:#f6efdb' : 'fabric:#e1d7c1';
      quad(cloth,fold(j,.887,6.52),fold(j+1,.887,6.52),fold(j+1,.108,4.86),fold(j,.108,4.86));
      quad(cloth,fold(j,.108,4.86),fold(j+1,.108,4.86),fold(j+1,.176,4.21),fold(j,.176,4.21));
    }
    box('fabric:#d9cbb6',x,4.835,-8.265,.23,.059,.096);
    box('wood:#413733',x,4.48,-9.21,.85,.042,.76);
    box(iron,x,3.76,-9.21,.085,.72,.085);
    for(const s of [-1,1]){
      const k=i===0?nut:'wood:#b57e4a', u=x+s*.61;
      box(k,u,4.185,-9.21,.42,.045,.434);
      box(k,u+s*.186,4.57,-9.21,.052,.09,.43);
      for(const d of [-1,1]){
        box(k,u+s*.19,3.76,-9.21+d*.19,.027,.85,.031);
        box(k,u-s*.18,3.76,-9.21+d*.19,.03,.43,.031);
      }
    }
  }
  box('fabric:#e4d8c0',0,6.565,-13.02,7.2,.043,3.56);
  for(let i=0;i<6;i++) rod('#dfd1bd',[-3.59,6.52,-11.28-.094*i],[3.59,6.52,-11.28-.094*i],.047,.047,6);
  for(const x of [-2.4,-.78,.78,2.4]) {
    box(iron,x,6.496,-13.37,.043,.068,2.74);
    for(const z of [-12.45,-13.95]) box('glow:#ffdfb4',x,6.46,z,.046,.041,.19);
  }
}
