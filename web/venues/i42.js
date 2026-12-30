// Persian Cat Museum, no. 3 Mehr Alley. Axes here face the house from the garden.
const patio = [[-3.44,-4.53,-.82],[-2.35,-6.84,-.25],[4.15,-7.77,.93],[4.18,-5.14,1.36],[4.44,-2.94,1.55]];
const { cos, sin, PI } = Math;
export const venue = {
  name: 'Persian Cat Museum', fa: 'موزه‌ی گربه‌ی ایرانی',
  // CaféYab originals 6--332 (courtyard), 8--233 (alley), 7--287 (window), 5--419 (stamps).
  photos: ['https://www.cafeyab.com/guide/persiancatmuseum'],
  observed: 'CaféYab gives Nejatollahi, Arak, Mehr alley 3, Tehran, matching the museum’s own address and phone. Its official map link PC58+PG8 is within 10 m of the roster. White blade sign and timber fascia, octagonal dark tiled pool, white patio sets, tree beds and climbing boxes, brick villa with stone steps, casements, deep balcony and awning. Inside: cat stamps and a window seat with a turned table.',
  estimated: 'CaféYab’s map pin is offset. Gate colour from http://www.persiancatmuseum.com/contact/; width, swing, right boundary and court proportions inferred. Two visible storeys, shallow raised stoop on a level walking datum. Window vignette and gallery brought together downstairs; rear plan and upper rooms unknown.',
  width: 10.6, depth: 15, entry: 3.35, eye: [3.55,-1.23,.061], aim: [-2.06,-9.6],
  solids: [
    [-5.21,-7.5,.09,7.5],[5.21,-7.5,.09,7.5],[0,-14.9,5.3,.1],
    [-1.475,-.12,3.825,.12],[4.825,-.12,.475,.12],[2.4,-.71,.06,.5],[4.3,-.71,.06,.5],
    [-4.78,-4.28,.34,4],[.04,-4.16,1.53,1.53],[-1.95,-7.9,2.53,.36],
    [-2.27,-9.12,2.85,.88],[2.78,-8.92,.37,1.06],[-2.25,-10.16,3.03,.16],[3.77,-10.16,1.53,.16],
    [-.166,-10.508,.197,.193],[-3.344,-10.552,.235,.232],
    [.735,-10.56,.055,.38],[2.265,-10.56,.055,.38],[-1.68,-10.97,.94,.64],[3.86,-10.97,.94,.64],
    ...patio.map(([x,z,a]) => [x,z,.34+.61*Math.abs(cos(a)),.34+.61*Math.abs(sin(a))])
  ]
};

export function draw(b, sign) {
  const box = (...p) => b.box(...p), rod = (m,a,c,r=.012,s=r,n=5) => b.rod(m,a,c,r,s,n);
  const brick='brick:#b76c4c', cream='plaster:#ebd9c1', stone='stone:#decdb5', white='wood:#f3e8cd';
  const walnut='wood:#603926', iron='metal:#352c29', cane='metal:#e7e5d9', teal='tile:#234c48', glass='glass:#758583';
  const pair=[-1,1];
  // Plastered alley enclosure, pale green gate and stained boarding above it.
  box('concrete:#c6b6a4',0,-.15,-5,10.6,.15,10);
  box('wood:#9f7051',0,-.15,-12.5,10.6,.15,5);
  for (const s of pair) {
    box(cream,5.21*s,0,-5.1,.18,4,9.8);
    box(stone,5.21*s,4,-5.1,.18,.07,9.8);
    box(cream,5.21*s,0,-12.4,.18,7.13,4.8);
    box('metal:#698764',3.35+.95*s,0,-.71,.075,2.36,.98);
    box(stone,3.35+1.12*s,0,-.13,.24,2.49,.26);
    box(iron,3.35+.9*s,1.02,-1.07,.05,.22,.025);
  }
  box(cream,-1.535,0,-.13,7.53,2.49,.2); box(cream,4.945,0,-.13,.71,2.49,.2);
  box(cream,0,2.39,-.14,10.6,1.18,.16);
  for (let i=0;i<8;i++) box(i%2?'wood:#834233':'wood:#8d503d',0,2.5+.13*i,-.039,10.6,.125,.043);
  box(iron,0,3.56,-.126,10.6,.055,.245);
  blade(b,sign);

  // Chamfered coping around the eight-sided hauz. A dark inner reveal above the still water.
  for (let i=0;i<8;i++) {
    const p=(j,r,y) => [.04+r*cos((j+.5)*PI/4),y,-4.16+r*sin((j+.5)*PI/4)];
    for (const [m,r,y,t,h] of [[teal,1.635,0,1.635,.372],[stone,1.635,.372,1.652,.372],[stone,1.652,.372,1.652,.405],
      ['stone:#eddfce',1.652,.405,1.63,.418],[stone,1.63,.418,1.406,.418],[teal,1.406,.418,1.406,.268],
      ['#314a4c',1.406,.269,.03,.269],['#668181',1.39,.27,1.364,.27]])
      b.quad(m,p(i,r,y),p(i+1,r,y),p(i+1,t,h),p(i,t,h));
    rod('#9e9082',p(i,1.63,.418),p(i,1.405,.418),.004);
    const seam=(u,y)=>p(i,1.637,y).map((v,j)=>v+(p(i+1,1.637,y)[j]-v)*u);
    for(let t=0;t<20;t++) b.quad('#426664',seam(t/20,0),seam(t/20+.002,0),seam(t/20+.002,.372),seam(t/20,.372));
    for(let y=.062;y<.37;y+=.062) b.quad('#426664',seam(0,y),seam(1,y),seam(1,y+.002),seam(0,y+.002));
  }
  b.disc(iron,.04,-4.16,.268,.044,.044,.012,8);
  box(iron,-2.02,.002,-3.69,.2,.01,.14);
  for(let i=0;i<7;i++) box('#9c978a',-2.11+i*.03,.012,-3.69,.012,.006,.136);

  // White aggregate beds, winter branches, and six cat steps fixed to the boundary wall.
  for (const [x,z,w,d] of [[-4.8,-4.25,.64,8],[-1.96,-7.91,5,.65]]) {
    box('brick:#886348',x,0,z,w,.135,d); box('stone:#e4ddd0',x,.135,z,w-.025,.04,d-.025);
    for(let i=0;i<49;i++) b.lathe(i%3?'#e7e0d3':'#c8c0b7',x+(w-.17)*.48*sin(i*1.41),z+(d-.17)*.48*cos(i*2.7),.174,[[.064,0],[.041,.039],[0,.045]],5,.8);
  }
  for (const [x,z,h] of [[-.67,-7.88,6.7],[-4.8,-5.47,5.59],[-4.76,-1.73,3.82]]) {
    const tree=(t,u,v)=>[x+u*(x<-4?.16:1),.18+h*t,z+v], fork=tree(.43,-.11,.01);
    rod('wood:#76604c',tree(0,0,0),fork,.105,.054,8);
    for(let i=0;i<5;i++){
      const a=i*2.46, mid=tree(.53+.041*i,.79*cos(a),.76*sin(a)), tip=tree(.81+.047*i,1.74*cos(a),1.53*sin(a));
      rod('#71533f',i===0?tree(.22,-.056,0):fork,mid,.037,.021); rod('#684c39',mid,tip,.023,.006);
      for (let j=0;j<5;j++) {
        const q=mid.map((v,k)=>v+(tip[k]-v)*.19*j), e=[q[0]+.38*sin(j*4+a)*(x<-4?.17:1),q[1]+.5,q[2]+.32*cos(j*4+a)];
        rod('#573f30',q,e,.013,.004,4); rod('#6d5341',e,[e[0]+.12*sin(a),e[1]+.28,e[2]-.12],.006,.002,4);
      }
    }
  }
  for (const [x,u,h] of [[-1.42,-2.24,2.21],[-.37,-.21,3.69]]) {
    rod('#84644b',[x,.16,-7.95],[u,h,-7.91],.026,.013);
    for(const s of pair) rod('#69533e',[u,h,-7.91],[u+.43*s,h+1.24,-7.9+s*.33],.014,.003);
  }
  for(let i=0;i<6;i++) {
    const y=.62+.37*Math.min(i,5-i), z=-3.96-i*.69;
    for(const s of pair) {
      box(walnut,-4.94,y+.15*s,z,.36,.031,.41); box('wood:#855632',-4.94,y-.135,z+.19*s,.36,.27,.03);
    }
  }
  box(iron,-5.089,2.19,-5,.033,.031,9.67);
  for(const z of [-3.23,-7.51]) {
    rod(iron,[-5.075,2.2,z],[-4.95,2.05,z]); b.lathe(cane,-4.95,z,1.98,[[.116,0],[.04,.1]],8);
    b.ball('glow:#fff3d4',-4.95,1.953,z,.07,.07,.07,6);
  }

  // Round tables, splayed tubular legs and a curved woven sling in each hoop chair.
  function chair(x,z,a,y=0) {
    const p=(u,v,w)=>[x+u*cos(a)-w*sin(a),y+v,z+u*sin(a)+w*cos(a)];
    for (const s of pair) for(const t of pair) rod(cane,p(s*.205,.006,t*.2),p(s*.152,.425,t*.148),.015);
    b.disc('fabric:#d6d3c3',x,z,y+.402,.235,.235,.033,10);
    const arc=(i,top)=>{const u=(i-4)*.47;return top?p(.276*cos(u),.644+.153*cos(u),.29*sin(u)):p(.228*cos(u),.431,.228*sin(u))};
    for(let i=0;i<8;i++){
      b.quad('fabric:#d4d1c5',arc(i,0),arc(i+1,0),arc(i+1,1),arc(i,1));
      rod(cane,arc(i,1),arc(i+1,1),.019); if(i%2===0) rod(cane,arc(i,0),arc(i,1),.011);
    }
    rod(cane,arc(8,0),arc(8,1));
  }
  for (const [x,z,a] of patio) {
    b.lathe(cane,x,z,.701,[[.326,0],[.339,.013],[.337,.044],[.314,.044]],16);
    b.disc('metal:#979892',x,z,.721,.318,.318,.018,16);
    for(const s of pair){
      chair(x+.61*s*cos(a),z+.61*s*sin(a),a+(s<0?PI:0));
      for (const t of pair) {
        const joint=[x+.079*s,.238,z+.079*t];
        rod(cane,[x+.22*s,.008,z+.22*t],joint,.016); rod(cane,joint,[x+.15*s,.722,z+.15*t],.017);
      }
    }
  }

  // The villa wall is pierced all the way through on the garden level.
  box(cream,0,0,-14.9,10.24,7.13,.2);
  for(const y of [3.31,6.97]) box(cream,0,y,-12.56,10.24,.16,4.48);
  box('#413533',0,3.47,-10.38,10.24,3.5,.12);
  function wall(x,y,w,h) {
    box(brick,x,y,-10.112,w,h,.224); box(cream,x,y,-10.272,w,h,.096);
  }
  for(const [x,w] of [[-3.97,2.30],[.06,1.2],[2.60,.52],[4.99,.26]]) wall(x,0,w,7.13);
  for(const [x,w] of [[-1.68,2.28],[3.86,2]]) {
    wall(x,0,w,.92); wall(x,2.65,w,1.56); wall(x,5.94,w,1.19);
    for(const y of [.92,4.21]) {
      box(white,x,y-.048,-10.125,w+.13,.066,.49);
      box(stone,x,y+1.717,-10.064,w+.11,.057,.225);
      for(let i=0;i<=4;i++) box(white,x+(w-.09)*(i/4-.5),y,-10.094,i%4?.115:.09,1.73,.107);
      for(const u of [y+.017,y+1.613]) box(white,x,u,-10.09,w,.1,.104);
      b.quad(glass,[x-w/2,y,-10.1],[x+w/2,y,-10.1],[x+w/2,y+1.73,-10.1],[x-w/2,y+1.73,-10.1]);
      box('#ccbfa1',x+.028,y+.81,-10.016,.03,.127,.04);
    }
  }
  wall(1.5,2.965,1.68,.575); wall(1.5,6.055,1.68,1.075);
  for(const y of [.45,3.54]) {
    for (const s of pair) box(white,1.5+s*.805,y,-10.085,.07,2.515,.16);
    for (const h of [2.107,2.48]) box(white,1.5,y+h,-10.084,1.555,.074,.15);
    for(let j=0;j<5;j++) box(cane,.76+j*.37,y+2.17,-10,.014,.325,.013);
    box(cane,1.5,y+2.327,-9.999,1.56,.018,.02);
    box(glass,1.5,y+2.181,-10.07,1.52,.299,.022);
  }
  box(white,1.5,3.54,-10.11,.085,2.14,.087);
  for (const s of pair) {
    const x=1.5+s*.758;
    box(white,x,.45,-10.527,.062,.77,.744); box(white,x,2.459,-10.527,.062,.115,.744);
    for(const t of pair) box(white,x,1.22,-10.527+t*.317,.064,1.24,.11);
    box(glass,x,1.222,-10.527,.025,1.24,.53);
    box('wood:#e0d1b3',x-s*.036,.542,-10.527,.019,.576,.528);
    box(iron,x-s*.065,1.375,-10.842,.07,.035,.134);
  }
  for (const x of [.33,2.66]) {
    rod(x<2?'#b8a888':'#914e2b',[x,.47,-9.928],[x,6.94,-9.928],.055,.055,8);
    for (const y of [1,3.19,5.2]) b.disc(iron,x,-9.928,y,.061,.061,.035,8);
  }
  for (const [x,y] of [[-1.68,2.92],[3.86,2.89],[.28,6.09]]) {
    rod(iron,[x,y+.091,-10],[x,y,-9.81],.024); b.ball('glow:#fff3d6',x,y,-9.81,.097,.097,.097,8);
  }

  // Brick soffit and parapet, marble coping, folded canvas skirt and bare frame at right.
  box(brick,-1.485,3.302,-9.125,7.18,.238,1.75);
  box(brick,-1.485,3.54,-8.355,7.18,.719,.21);
  box(stone,-1.485,4.259,-8.35,7.28,.087,.31);
  for(const y of [4.13,4.175]) box(iron,-1.485,y,-8.222,7.16,.023,.034);
  for (const x of [-4.97,2]) {
    box(brick,x,3.54,-9.225,.21,.719,1.55); box(stone,x,4.259,-9.265,.28,.085,1.53);
  }
  for(const x of [-4.47,2]) rod(iron,[x,4.76,-9.985],[x,5.46,-8.098],.024);
  box('wood:#b67b50',-4.77,4.348,-8.58,.48,1.14,.043);
  for(let i=0;i<6;i++) box(cane,-5.016+.102*i,4.348,-8.544,.015,1.385,.016);
  box(cane,-4.761,5.722,-8.546,.53,.024,.021);
  for(let i=0;i<32;i++) {
    const x=-4.5+i*.205, m=i%2?'fabric:#c69873':'fabric:#dcb691';
    b.quad(m,[x,7.04,-9.992],[x+.205,7.04,-9.992],[x+.205,5.46,-8.09],[x,5.46,-8.09]);
    for(const s of pair) b.quad(m,[x+.1025,5.46,-8.09],[x+.1025+.1025*s,5.46,-8.09],[x+.1025+.1025*s,5.37,-8.09],[x+.1025,5.311,-8.09]);
  }
  box(cane,-1.22,5.46,-8.09,6.62,.045,.054);
  for(const x of [2.63,5.066]) box(iron,x,4.125,-8.954,.054,.06,2.07);
  box(iron,3.848,4.125,-7.904,2.49,.06,.056);

  // Landing, short stair and cheeks. A second flight returns to the level cafe floor.
  box(stone,-2.32,0,-9.13,5.6,.45,1.74);
  box(stone,1.5,0,-9.57,2.04,.45,1.50); box(stone,3.82,0,-9.927,2.6,.45,.146);
  box('#2f2721',4.22,.056,-9.845,.98,.316,.025);
  for(let i=0;i<3;i++) {
    box(stone,1.5,0,-8.021-i*.32,1.81,.15*(i+1),.32);
    box(stone,1.5,0,-11.07+i*.3,1.53,.15*(i+1),.3);
  }
  for(const s of pair) {
    const x=1.5+s*1.024;
    box(stone,x,0,-8.347,.23,.27,.955);
    for(const t of pair) b.quad(stone,[x+.115*t,.269,-7.87],[x+.115*t,.269,-8.82],[x+.115*t,.535,-8.82],[x+.115*t,.285,-7.87]);
    b.quad(stone,[x-.115,.285,-7.87],[x+.115,.285,-7.87],[x+.115,.535,-8.82],[x-.115,.535,-8.82]);
  }
  box('fabric:#883d37',1.5,.451,-9.394,1.81,.012,1.08);
  for(let i=0;i<9;i++) for(const z of [-8.927,-9.866]) box('#dfc092',.729+i*.19,.464,z,.112,.003,.043);
  b.lathe('metal:#8c302b',2.92,-9.36,.006,[[.125,0],[.126,.367],[.046,.434],[.046,.487]],10);
  const hose=t=>[2.875+.275*cos(t),.389+.364*sin(t),-9.2-.23*cos(t)];
  for(let i=0;i<16;i++) rod('#312820',hose(i*PI/8),hose((i+1)*PI/8),.025);
  for(const x of [-3.56,-1.55]) {
    box('wood:#a16a42',x,1.143,-9.065,1.03,.057,.76);
    for(const s of pair) for(const t of pair) box(walnut,x+.435*s,.451,-9.065+.305*t,.053,.692,.053);
    chair(x+.77,-9.06,0,.45);
  }
  inside(b,sign);
}

// Flat ovals for paint and printed fabrics.
function oval(b,m,x,y,z,w,h,n=12,side=false) {
  const p=i=>side?[x,y+h*sin(i*2*PI/n),z+w*cos(i*2*PI/n)]:[x+w*cos(i*2*PI/n),y+h*sin(i*2*PI/n),z];
  for(let i=1;i<n-1;i+=2) b.quad(m,p(0),p(i),p(i+1),p(i+2));
}

// The two window tables have turned pedestal bases and splayed bow-back chairs.
function inside(b,sign) {
  const wood='wood:#513020', trim='wood:#854d30', paper='#f8e6c6', z=-10.986;
  for (const x of [-1.68,3.86]) {
    b.box('stone:#e4cfaf',x,.856,-10.39,x<0?2.36:2.08,.08,.23);
    b.lathe(wood,x,z,.054,[[.048,0],[.043,.255],[.096,.311],[.073,.367],[.046,.39],[.079,.434],[.047,.465],[.047,.595],[.104,.674]],12);
    for(let i=0;i<4;i++) {
      const p=(u,y)=>[x+u*cos(i*PI/2+.24),y,z+u*sin(i*PI/2+.24)];
      b.rod(wood,p(.01,.327),p(.18,.147),.056,.035); b.rod(wood,p(.18,.147),p(.31,.014),.036,.025);
    }
    b.box(wood,x,.726,z,.73,.067,.59); b.box('glass:#81a990',x,.793,z,.77,.02,.63);
    b.lathe('#d1a878',x,z,.813,[[.076,0],[.098,.089],[.101,.106],[0,.106]],10);
    b.rod('#547141',[x,.9,z],[x+.019,1.147,z],.005,.003,4);
    b.ball('#eee5ca',x+.019,1.155,z,.021,.042,.016,7);
    for(let i=0;i<7;i++) {
      const u=cos(i*2.4),v=sin(i*2.4);
      b.quad(i%2?'#77854a':'#466442',[x,.912,z],[x+.104*u-.029*v,1.061,z+.104*v+.029*u],
        [x+.207*u,.98+.016*i,z+.207*v],[x+.104*u+.029*v,1.061,z+.104*v-.029*u]);
    }
    for(const s of [-1,1]) {
      const c=x+s*.674, p=(u,y,v)=>[c+s*u,y,z+v];
      for (const t of [-1,1]) {
        b.rod(wood,p(-.246,0,.177*t),p(-.171,.443,.166*t),.017,.026,6);
        b.rod(wood,p(.226,0,.177*t),p(.18,.644,.178*t),.019,.025,6);
        b.rod(wood,p(-.214,.218,t*.165),p(.208,.218,t*.165),.012);
      }
      b.box('fabric:#6e3032',c,.415,z,.45,.074,.447);
      for (let i=0;i<5;i++) {
        const q=(j,h)=>p(.227-.014*(j-2.5)**2+.04*h,.586+h*.303,(j-2.5)*.083);
        b.quad(wood,q(i,0),q(i,1),q(i+1,1),q(i+1,0));
        for(let j=0;j<4;j++) {
          const d=(u,v)=>p((i-2)*.084+u,.491,(j-1.5)*.102+v);
          b.quad((i+j)%2?'#d08850':'#a74638',d(0,.034),d(.024,0),d(0,-.034),d(-.024,0));
        }
      }
    }
  }
  // Ornamental climbing cubes beside the casement and the grey longhair on the sill.
  for(let i=0;i<6;i++) {
    const x=i===5?-3.344:-.166,y=i===5?0:i*.526;
    b.box(wood,x,y,-10.508,.392,.373,.373);
    b.box(i%2?'fabric:#83644c':'fabric:#4e4941',x,y+.018,-10.699,.351,.333,.016);
    for(let j=0;j<6;j++) oval(b,j%2?'#c16b53':'#b28b60',x+.087*cos(j*PI/3),y+.188+.093*sin(j*PI/3),-10.711,.043,.039,8);
  }
  const fur='#6e6865', cat=(m,u,y,v,r,h=r,d=r)=>b.ball(m,-.952+u,.936+y,-10.335+v,r,h,d,8);
  cat(fur,0,.114,0,.113,.123,.114); cat('#7c7472',-.02,.204,-.043,.095,.113,.094);
  cat(fur,-.02,.291,-.059,.097,.083,.086); cat('#aa9f92',-.02,.273,-.13,.052,.03,.024);
  for(const s of [-1,1]) {
    b.rod(fur,[-.972+.056*s,1.27,-10.38],[-.972+.089*s,1.339,-10.402],.037,.003,6);
    cat('#88807c',-.02+s*.037,.076,-.086,.024,.077,.034); cat('#ccc284',-.02+s*.036,.298,-.137,.011,.01,.007);
    cat('#251f20',-.02+s*.036,.298,-.144,.004,.008,.003);
  }
  cat('#473032',-.02,.28,-.152,.012,.008,.008);
  b.rod(fur,[-.91,.982,-10.29],[-.757,.961,-10.36],.035,.029);
  b.rod(fur,[-.759,.961,-10.36],[-.71,.96,-10.441],.029,.017);
  for (const [x,y,w,h] of [[-1.68,3.012,.41,.492],[-3.19,2.343,.427,.43],[-3.19,1.973,.206,.28]]) {
    b.box(wood,x,y-h/2,-10.343,w,h,.04); b.box('#cfa872',x,y-h*.433,-10.367,w*.865,h*.866,.01);
    if(x<-2) for(let i=0;i<4;i++) b.box(trim,x+(i%2-.5)*w*.342,y+(i<2?-.266:.046)*h,-10.375,w*.222,h*.232,.01);
    else {
      oval(b,'#795236',x+.035,y+.076,-10.382,.069,.056);
      oval(b,'#415042',x-.016,y-.043,-10.382,.079,.102);
      for (const s of [-1,1]) b.quad('#795236',[x+.035,y+.109,-10.384],[x+.035+.074*s,y+.162,-10.384],
        [x+.035+.058*s,y+.079,-10.384],[x+.035+.01*s,y+.07,-10.384]);
    }
  }
  // Asymmetric black frames; small paper-cut cats echo the stamp collection.
  function print(x,y,w,h,m,coat,n=1) {
    b.box('#231e1a',x,y-h/2,-14.761,w,h,.069); b.box(paper,x,y-h/2+.023,-14.716,w-.046,h-.046,.024);
    for(let i=0;i<n;i++) {
      const a=n===6?3:1,d=n/a,u=(w-.119)/a,v=(h-.112)/d;
      const cx=x+(i%a-(a-1)/2)*u,cy=y+(Math.floor(i/a)-(d-1)/2)*v,r=Math.min(u,v)*.187;
      b.box(n===6?['#59817b','#b96c41','#a5ab70'][i%3]:m,cx,cy-v*.478,-14.7,u*.952,v*.956,.012);
      const p=(j,k)=>[cx+r*j,cy+r*k,-14.673];
      oval(b,coat,cx,cy-r*.35,-14.688,1.18*r,1.25*r);
      oval(b,coat,cx-r*.29,cy+r*.82,-14.682,r,.89*r);
      for(const s of [-1,1]){
        b.quad(coat,p(-.29,1.11),p(-.29+s*.95,1.93),p(-.29+s*.98,.917),p(-.29+s*.66,.53));
        oval(b,'#432e27',cx+r*(-.29+s*.373),cy+.945*r,-14.665,.134*r,.114*r,8);
      }
    }
  }
  print(.56,2.11,.89,.731,'#e1d5bc','#7e563e'); print(1.681,2.176,1.23,1.456,'#c4556d','#f7eee3',2);
  print(.56,1.355,.94,.521,'#697c83','#dbc49f',6); print(1.672,1.02,.895,.732,'#beb6a9','#514744');
  print(.117,.705,.535,.462,'#cbbfac','#957a5d'); print(.722,.728,.538,.591,'#934332','#fff0d6');
  sign(1.678,2.78,-14.644,.827,.083,'','GUYANA    $60','transparent','#34302b');
  sign(1.674,.736,-14.644,.735,.081,'','GABONAISE     250F','#79786e','#fffdea');
}

function blade(b,sign) {
  const green='#008343', ink='#271c23', x=2.22, z=.512;
  b.box('metal:#2e2623',x,3.55,.411,.044,.039,.852);
  b.box('#fffaf8',x,2.324,z,.029,1.15,.823);
  for(const f of [-1,1]) {
    b.rod('#3b312f',[x,3.47,z+f*.201],[x,3.55,z+f*.201],.009);
    const p=(u,v,k=.019)=>[x+f*k,2.324+v*.01,z-f*u*.01];
    const stroke=(color,a,r=.32,k=.021)=>{
      const edge=(j,s)=>{
        const [u,v,w=r]=a[j], [l,h]=a[j-1]??a[j], [t,g]=a[j+1]??a[j];
        const d=s*w/Math.hypot(t-l,g-h);
        return p(u+(h-g)*d,v+(t-l)*d,k);
      };
      for(let j=1;j<a.length;j++) b.quad(color,edge(j-1,-1),edge(j,-1),edge(j,1),edge(j-1,1));
    };
    stroke(green,[[0,110],[-23,110],[-27,109],[-30,106],[-31,102],[-31,67],[-30,63],[-27,60],[-23,59],[20,59],[24,60],[27,63],[28,67],[28,90]],1.07);
    stroke(ink,[[-18,94],[-17,99],[-13,104],[-9,100],[0,100],[6,99],[10,96],[12,92],[13,87]],.48);
    stroke(ink,[[-17,96],[-22,93],[-24,90]],.47);
    stroke(ink,[[-21,85,.12],[-22,81,.53],[-21,76,.72],[-18,72,.54],[-16,71,.1]]);
    stroke(ink,[[9,99],[13,99],[11,96],[9,99]],.61);
    stroke(ink,[[-13,79],[-9,77],[-4,77],[0,79],[4,84],[6,80],[10,79]],.48);
    for(const [u,v,r] of [[-2,89,2.5],[7,89,1.94],[4,85,1.13]]) oval(b,ink,...p(u,v),r*.01,.011,10,true);
    const tail=[[-23,89,.1],[-26,83,1],[-26,75,1.65],[-23,69,2],[-16,66,2],[-8,66,2.1],[2,69,1.8],[14,74,1.6],[22,76,1.4],[29,75,1],[35,70,.15]];
    stroke(ink,tail,1,.025);
    stroke(ink,[[-32,42.7],[32,42.7]],.176);
    sign(...p(0,48,.026),.651,.092,'','Persian Cat Museum','transparent',ink,f*PI/2);
    sign(...p(0,35.9,.026),.671,.129,'موزه‌ی گربه‌ی ایرانی','','transparent',ink,f*PI/2);
    for(const u of [-23,0,23]) oval(b,green,...p(u,15.9),.086,.086,22,true);
    const pict=a=>stroke('#fffcf2',a,.31,.029);
    pict([[-28,13],[-18,13]]); pict([[-27,18],[-19,18],[-20,15],[-23,14],[-26,15],[-27,18]]);
    pict([[-27,17],[-28,16.9],[-28,15.4],[-26,15.4]]);
    pict([[-4,11],[4,20]]); pict([[-4,20],[4,11]]); pict([[-4,20],[-2,20],[-1,17],[-4,18],[-4,20]]);
    pict([[3,20.8],[.8,18],[1.6,17.1],[2.5,16.4],[4.95,19.1]]);
    for(let i=0;i<4;i++) pict([[18+i,17-i],[20+i*.5,19-i*1.52],[23,19.5-i*1.81],[26-i*.5,19-i*1.52],[28-i,17-i]]);
  }
}
