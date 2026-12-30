// D09: north is -X, east is -Z. The long counter is in 9; the elbow under
// the gallery floor opens into 10. The dining room (2) isn't part of this model.
const tables = [-2.93, -4.49, -5.98, -7.69];
export const venue = {
  name: 'Hanna Café', fa: 'کافه حنا',
  photos: [
    'https://hannaboutiquehotel.com/flavor/', // CAFE: کافه-2.jpg, کافه.jpg; 342534085 (glass), 434101169 (wirework)
    'https://persiangarden.net/projects/hanna-boutique-hotel/', // 015, 017, 018; plan D09, sections D13–14
  ],
  observed: 'Hanna Boutique Hotel places the café in the yard and old cistern on Lolagar Alley, Tehran. Persian Garden Studio’s basement plan labels Café and Cistern–Café separately from Restaurant. The hotel photos show a blue banquette under a low brick vault, pin lights, pedestal tables and a bar with timber stools, a round pastry case and three inverted triangle prints.',
  estimated: 'Interior reconstruction. Both rooms levelled, cistern widened slightly and bar shortened for walking. The shared approach is abbreviated, with the photographed glass lettering moved to the threshold. No yard, stairs or hotel above. Light colours, vault wear, cushion spacing and the indistinct green tube motif are approximations.',
  width: 12, depth: 8.94, entry: 3.44, eye: [-4.55, -1.16, -.126], aim: [-5.34, -5.3],
  solids: [
    [-5.9,-4.47,.1,4.47], [-4.665,-.1,1.135,.1], [-3.03,-3.29,.5,3.29],
    [-4.665,-8.84,1.135,.1], [1.235,-8.505,4.765,.435], [5.9,-4.47,.1,4.47],
    [.05,-2.32,2.58,2.32], [5.025,-2.32,.775,2.32],
    [-5.47,-4.5,.33,4.22], [-4.335,-8.445,.805,.295],
    ...tables.map(z => [-4.88,z,.303,.303]), ...[-3.45,-5.01,-7.19].map(z => [-4.76,z,.16,.16]),
    [.02,-5.49,2.41,.85], [0,-6.54,2.29,.19], [3.49,-7.77,.27,.27], [3.45,-7.865,.67,.19],
    [5.14,-6.37,.66,1.6], [2.54,-4.76,.1,.12],
  ],
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math, box = (...p) => b.box(...p), q = (...p) => b.quad(...p);
  const disc = (m,x,y,z,r,h,n=12) => b.disc(m,x,z,y,r,r,h,n);
  const line = (m,r,...p) => { for (let i=1;i<p.length;i++) b.rod(m,p[i-1],p[i],r,r,5); };
  const coal='metal:#20212a', iron='metal:#393532', steel='metal:#a7afb0', oak='wood:#b47a45',
    lime='plaster:#d6cabf', ruin='brick:#ac7756', slab='concrete:#978e83', glass='glass:#acd5da',
    light='glow:#fff3ce', blue='fabric:#183950', dark='fabric:#102739', white='#f7f4eb';
  box('concrete:#857e76',0,-.17,-4.47,12,.17,8.94);
  box('plaster:#e7e0da',0,3.36,-4.47,12,.21,8.94);
  box('plaster:#706364',-5.9,0,-4.47,.2,3.36,8.94);
  box(slab,-4.665,0,-.1,2.27,3.36,.2);
  box('plaster:#486e94',-4.665,0,-8.84,2.27,3.36,.2);
  box(ruin,-3.03,0,-3.29,1,3.36,6.58);
  box(ruin,-3.03,0,-8.505,1,3.36,.87);
  box('brick:#86644f',1.635,0,-8.505,8.33,3.36,.87);
  box(ruin,5.9,0,-4.47,.2,3.36,8.94);
  box(ruin,.05,0,-2.37,5.16,3.36,4.54);
  box(lime,5.025,0,-2.32,1.55,3.36,4.64);
  box(lime,3.44,2.43,-2.32,1.62,.93,4.64);
  for (const x of [2.625,4.255]) box('wood:#482f24',x,0,-4.48,.085,2.44,.36);
  box(coal,3.44,2.37,-4.52,1.62,.06,.12);
  box('metal:#352e29',2.2,0,-.064,.86,2.44,.076);
  q(glass,[1.8,.04,-.02],[2.6,.04,-.02],[2.6,2.4,-.02],[1.8,2.4,-.02]);
  sign(2.2,1.62,-.008,.68,.095,'','RESTAURANT | CAFE','transparent','#f7f5eb');
  for (const [x,y,w,h] of [[2.2,.92,.16,.033],[2.2,1,.16,.029],[2.137,.857,.034,.127],[2.263,.857,.034,.127]])
    box('#b1ad6b',x,y,-.014,w,h,.005);

  // Ab-anbar. Hand-set edge bricks follow the shallow arc, with a ragged
  // springing and a cut through the vault for the glazed walk-over panel.
  const arch = (i,z,h=0) => {
    const t=(i-5.5)*.136;
    return [-4.665+1.67*sin(t),.714+1.67*cos(t)+h,z];
  };
  const clay = ['#9e6542','#b77f57','#9a6754','#815243','#ba8865','#915d4d'];
  for (let i=0;i<11;i++) {
    q('stone:#615350',arch(i,-.2),arch(i+1,-.2),arch(i+1,-6.58),arch(i,-6.58));
    q('brick:#744f3e',arch(i,-8.07),arch(i+1,-8.07),arch(i+1,-8.74),arch(i,-8.74));
    for (const z of [-6.58,-8.07]) q(ruin,arch(i,z),arch(i+1,z),arch(i+1,z,.35),arch(i,z,.35));
  }
  for(let j=0;j<106;j++) {
    const z=-.205-j*.0601, dz=.052+.004*sin(17*j), offset=.465*(j%2)+.066*cos(j);
    for(let i=0;i<11+j%2;i++) {
      const a=i===0?0:i-offset+.016, c=i===10+j%2?11:i-offset+.983;
      const m=i<3 && z>-5.2 ? ['#545470','#755754','#445778'][j%3] : clay[(i*5+7*j+(j*i)%7)%6];
      const h=-.019+.007*sin(19*i+7*j);
      q('stone:'+m,arch(a,z,h),arch(c,z,h-.003),arch(c-.008,z-dz,h-.006),arch(a+.01,z-dz,h-.003));
    }
  }
  box('plaster:#867669',-4.665,2.63,-3.39,2.27,.73,6.38);
  box('plaster:#afa391',-4.165,2.59,-7.325,3.27,.77,1.49);
  box('plaster:#777065',-4.665,2.63,-8.405,2.27,.73,.67);
  for (const z of [-8.03,-6.62]) box(iron,-4.02,2.43,z,2.99,.16,.08);
  for (const x of [-5.48,-3.52,-2.57]) box(iron,x,2.435,-7.325,.085,.155,1.33);
  b.floor(glass,-4.02,-7.325,2.89,1.33,2.49);
  box('stone:#84705a',-5.706,1.98,-7.325,.188,.607,1.482);
  for (let j=0;j<25;j++) box('stone:'+clay[j%6],-5.679,1.92+.022*sin(j),-6.61-.058*j,.23,.35+.08*cos(j*3),.05);
  box(light,-5.585,2.5,-7.325,.034,.045,1.46);
  box('stone:#564f47',-3.04,.001,-7.325,.56,.005,1.37);
  box('plaster:#876e60',-3.54,0,-3.22,.022,1.94,6.04);
  for(let j=0;j<37;j++) {
    const y=.025+j*.051;
    box(ruin,-3.53,y,-6.41,.11+.045*cos(66*j),.049,.323+.09*sin(17*j));
  }
  // Uneven surviving limewash at the spring line, stripped back at the corner.
  for(const [x,y,m] of [[-5.796,1.38,'plaster:#605c68'],[-3.555,.28,'stone:#796155']]) {
    const edge=i=>[x,y+.093*sin(i*.36)+.047*cos(i*2)+.024*sin(i*7),-.2-i*.071];
    for(let i=0;i<85;i++) {
      const a=edge(i), c=edge(i+1), h=x<-5?1.95:.01;
      q(m,a,c,[x,h,c[2]],[x,h,a[2]]);
    }
  }
  for(let j=0;j<8;j++) {
    const z=-.93-j*.881;
    disc(iron,-3.98,.001,z,.045,.005,9); disc(light,-3.98,.006,z,.026,.004,9);
  }
  for (const z of [-2.74,-5.36]) {
    line(coal,.006,[-3.86,2.12,z],[-4.2,2.185,z-.03],[-4.46,2.265,z],[-4.69,2.3,z],[-4.75,2.22,z],[-4.8,2.35,z],[-4.86,2.31,z],[-4.76,2.19,z]);
    b.rod(iron,[-4.76,2.21,z],[-4.805,2.09,z],.029,.056,10);
    b.rod(light,[-4.805,2.09,z],[-4.812,2.07,z],.054,.043,10);
    disc(light,-4.812,2.059,z,.043,.012,10);
  }
  // Wall unit, speaker and blurred neon in its dark framed inset.
  box('metal:#96b5ce',-4.76,1.64,-8.62,.84,.253,.22);
  box('metal:#5b7690',-4.76,1.655,-8.504,.76,.048,.017);
  box('glow:#a0daff',-4.64,1.74,-8.505,.139,.014,.014);
  box(coal,-5.665,1.63,-8.64,.123,.205,.135);
  box('#245167',-4.07,1.01,-8.707,.709,.49,.06);
  box('#092933',-4.07,1.04,-8.667,.64,.43,.024);
  line('glow:#3affaa',.017,...[[-.15,.016],[-.186,-.058],[-.163,-.113],[-.084,-.126],[-.03,-.089],[.021,.061],[.023,-.067],[.084,.014],[.133,.14],[.085,.06],[.173,.095]].map(([x,y])=>[-4.08+x,1.27+y,-8.632]));

  // Piped seat and individually stuffed, leaning square pillows.
  box('wood:#624334',-5.495,.056,-4.49,.562,.258,8.43);
  box(dark,-5.723,.28,-4.49,.145,.69,8.43);
  box(dark,-4.34,.08,-8.448,1.596,.365,.545);
  box('fabric:#0e2230',-4.34,.432,-8.66,1.596,.529,.144);
  for(let i=0;i<6;i++) box(blue,-5.395,.294,-.98-i*1.404,.501,.16,1.399);
  for (const [x,y] of [[-5.142,.447],[-5.654,.964]]) line('fabric:#295c68',.009,[x,y,-.286],[x,y,-8.694]);
  for(let j=0;j<17;j++) {
    const z=-.72-j*.548, lean=.072+.021*cos(1.7*j), m=j>=14?dark:j%3===0 ? 'fabric:#224359' : blue;
    const pad=(i,s,d) => {
      const t=PI*i/8, v=s*sin(t), u=s*cos(t);
      const a=d-lean*v+.02*u, y=.68+.218*v+.016*u*sin(2*j), w=.23*u-.02*v*cos(j);
      return j<14?[-5.55+a,y,z+w]:[-4.868+.524*(j-14)+w,y,-8.47+a];
    };
    for(let i=0;i<16;i++) {
      const edge=k=>pad(k,(cos(k*PI/8)**6+sin(k*PI/8)**6)**(-1/6),0);
      q(m,edge(i),edge(i+1),pad(i+1,.73,.064),pad(i,.73,.064));
      q(m,pad(i,.73,.064),pad(i+1,.73,.064),pad(i+1,.01,.094),pad(i,.01,.094));
      q(dark,edge(i+1),edge(i),pad(i,.04,-.11),pad(i+1,.04,-.11));
    }
  }
  const stool=(x,z,h) => {
    const r=h>.6?.168:.147;
    disc('wood:#8b542f',x,.006,z,r,.038);
    for (const d of [-1,1]) box(oak,x+d*.058,.043,z,.047,h-.089,.149);
    disc(oak,x,h-.049,z,r+.016,.044,16); disc('wood:#e0a45f',x,h-.005,z,r+.014,.005,16);
    if(h>.6) for(const d of [-1,1]) line(iron,.011,[x+d*.089,.25,z-.22],[x+d*.089,.25,z+.15]);
  };
  for(const z of [-3.45,-5.01,-7.19]) stool(-4.76,z,.451);
  for(const z of tables) {
    disc(coal,-4.88,.005,z,.199,.014,16);
    disc(coal,-4.88,.018,z,.025,.69);
    disc('wood:#403837',-4.88,.708,z,.305,.012,28);
    if(z!==tables[0]) for(const d of [-1,1]) {
      q(d===1?'#e1ddc8':coal,[-4.88+.06*d,.72,z-.067],[-4.88+.06*d,.72,z+.067],[-4.88,.8,z+.067],[-4.88,.8,z-.067]);
      line(white,.004,[-4.88+.06*d,.72,z+.067],[-4.88,.8,z+.067]);
    }
  }
  // Silver notebook, phone and tea service on the first table.
  const p=(u,v,w)=>[-4.963+.89*u-.456*w,.721+v,-2.982+.456*u+.89*w];
  const plane=(m,x,y,w,h,z,k=0)=>q(m,p(x,y,z),p(x+w,y,z),p(x+w,y+h,z+k),p(x,y+h,z+k));
  plane(steel,-.165,0,.33,0,-.107,.215);
  plane(coal,-.165,0,.33,.2,-.107,-.048);
  plane('#db4930',-.157,.009,.314,.181,-.105,-.043);
  plane('#203843',-.12,.023,.255,.151,-.104,-.036);
  for(let i=0;i<10;i++) for(let j=0;j<5;j++) plane(j===0?'#62bfbb':'#97cde3',-.089+.022*i,.04+.025*j,.012,.013,-.106-.006*j,-.003);
  for(let i=0;i<5;i++) plane(coal,-.14,.003,.28,0,-.089+.019*i,.016);
  box(coal,-5.007,.722,-2.741,.13,.009,.064);
  disc(white,-4.824,.721,-2.794,.083,.013,16);
  disc('#b96314',-4.824,.735,-2.794,.033,.071);
  b.lathe(glass,-4.824,-2.794,.734,[[.031,0],[.04,.004],[.043,.089]],14);
  line(glass,.004,[-4.86,.753,-2.794],[-4.881,.759,-2.794],[-4.882,.788,-2.794],[-4.862,.796,-2.794]);
  disc('#bd7d3e',-4.875,.735,-2.767,.018,.009,9);
  b.lathe('#d9eeff',-4.677,-2.923,.721,[[.043,0],[.062,.019],[.073,.052],[.058,.114],[.029,.128],[.009,.143],[0,.143]],16);
  disc(white,-4.677,.836,-2.923,.059,.006);
  line(white,.008,[-4.627,.75,-2.923],[-4.586,.772,-2.923],[-4.584,.815,-2.923],[-4.623,.816,-2.923]);
  b.rod('#eef8ff',[-4.724,.759,-2.923],[-4.776,.83,-2.923],.022,.01,8);

  // Former platform, viewed from the glass bridge. Patchy plaster still
  // exposes old masonry above the low stripped band and around the door.
  for(const [x,w,z] of [[-1.42,2.2,-4.65],[5.01,1.46,-4.65],[-1.85,1.35,-8.05],[1.8,4.35,-8.05],[5,.94,-8.05]]) {
    box(lime,x,.57,z,w,2.79,.035);
    const lip=i=>[x+(i/45-.5)*w,.485+.08*sin(i*.36+x)+.056*cos(i*7),z+(z<-6?.015:-.015)];
    for(let i=0;i<45;i++) {
      const a=lip(i), c=lip(i+1);
      q('plaster:#bea794',a,c,[c[0],.72,c[2]],[a[0],.72,a[2]]);
    }
  }
  for(const x of [-.3,1.35,2.34]) box('concrete:#887667',x,0,-4.686,.066,3.36,.108);
  for(const z of [-5.397,-7.385]) {
    box(iron,1.62,3.336,z,8.16,.024,.021);
    for(const x of [-1.5,.26,2,3.73,5.25]) {
      b.rod(white,[x,3.34,z],[x+.069,3.096,z],.05,.05,9);
      disc(light,x+.069,3.075,z,.048,.022,9);
    }
  }
  disc('metal:#d2291a',2.518,.975,-4.79,.079,.45);
  box(coal,2.518,1.43,-4.79,.12,.064,.046);
  box(white,2.518,1.132,-4.871,.075,.109,.013);
  box('plaster:#eae7e4',5.764,.681,-6.37,.08,2.679,3.39);
  for(const [j,z] of [-7.47,-6.375,-5.28].entries()) {
    box(white,5.65,1.627,z,.15,.708,.79);
    for (const d of [-1,1]) {
      box('#d7d4ca',5.569,1.627,z+d*.382,.02,.708,.02);
      box('#d7d4ca',5.569,1.969+d*.343,z,.02,.018,.749);
    }
    for(let i=0;i<14;i++) {
      const stripe=(k,d)=>[5.572,2.273-k*.039,z+d*(.301-.021*k)];
      const pigment=i<3?['#c9b562','#fd1ca3','#268c8d'][j]:['#732449','#182939','#412849','#212a40','#af4263'][(j*3+i)%5];
      q(pigment,stripe(i,-1),stripe(i,1),stripe(i+1,1),stripe(i+1,-1));
    }
  }
  box(slab,5.51,.3,-6.37,.447,.16,3.25);
  box(coal,5.069,.731,-6.37,.55,.033,2.012);
  for(const z of [-7.338,-5.402]) box(coal,5.069,0,z,.55,.731,.036);
  for(const z of [-6.87,-5.87]) {
    for (const d of [-1,1]) line(iron,.009,[4.96,.446,z+d*.157],[4.92,.025,z+d*.183],[4.549,.025,z+d*.183],[4.587,.435,z+d*.157]);
    b.disc(coal,4.744,z,.422,.219,.213,.033,12);
    const wire=(i,j)=>[4.603-j*.027+.087*cos(i*PI/6),.452+j*.074,z+i*(.031+j*.0024)];
    for(let i=-6;i<=6;i++) line(coal,.004,wire(i,0),wire(i,5));
    for(let j=1;j<=5;j++) line(coal,.005,...Array.from({length:13},(_,i)=>wire(i-6,j)));
  }
  // Continuous stone counter, polished screen, wood stools and back bar.
  box('stone:#968678',.02,.022,-5.719,4.8,.856,1.028);
  box('stone:#b9aa97',.02,.878,-6.1,4.82,.122,.476);
  box(white,.695,.878,-5.511,3.45,.098,.674);
  box('metal:#697479',-.003,1.323,-5.918,4.83,.028,.063);
  q(glass,[-2.4,1,-5.918],[2.4,1,-5.918],[2.4,1.323,-5.918],[-2.4,1.323,-5.918]);
  for(let i=0;i<4;i++) box(steel,-2.36+1.58*i,1,-5.918,.016,.329,.017);
  for(let i=0;i<8;i++) stool(-2.10+.6*i,-6.54,.729);
  for(const x of [-2.045,-1.611]) {
    box(steel,x,.871,-5.537,.428,.059,.644);
    box('metal:#55575a',x,.928,-5.54,.371,.008,.565);
    line(steel,.012,[x,.927,-5.76],[x,1.15,-5.76],[x,1.197,-5.702],[x,1.197,-5.568],[x,1.136,-5.524]);
  }
  for(let i=0;i<12;i++) {
    const x=-1.349+.085*(i%4),z=-5.656+.085*Math.floor(i/4);
    b.lathe('glass:#5393bf',x,z,.88,[[.033,0],[.033,.132],[.014,.159]],6);
    disc('#17549b',x,1.038,z,.016,.025,6);
  }
  disc(oak,-.72,.977,-5.456,.2,.043,20);
  box(dark,-.72,1.02,-5.456,.112,.033,.13);
  disc(steel,-.74,.978,-5.747,.058,.129);
  box('metal:#474349',.51,.976,-5.55,.877,.02,.427);
  box(steel,.52,.996,-5.711,.766,.318,.206);
  box(iron,.52,1.227,-5.486,.765,.092,.271);
  for(const x of [.33,.71]) {
    disc(steel,x,1.179,-5.431,.055,.048);
    line(coal,.014,[x,1.201,-5.431],[x,1.201,-5.268]);
  }
  b.lathe('metal:#551f1e',-.313,-5.713,.976,[[.09,0],[.082,.159],[.094,.235],[.034,.28]],10);
  disc('#422d27',-.313,1.252,-5.713,.059,.144);
  for(const x of [1.6,1.71,1.82]) for(let i=0;i<4;i++) disc(white,x,.976+i*.026,-5.38,.05,.024,8);
  for(const [x,y,z] of [[-1.26,1,-6.137],[5.057,.765,-6.37]]) {
    disc(glass,x,y,z,.048,.109);
    for(let i=0;i<4;i++) b.ball(i%2?'#e5352c':'#bd3f14',x+.033*cos(i*3),y+.128,z+.03*sin(i*2),.034,.027,.032,5);
  }
  for(const [x,y,z] of [[5.056,.765,-5.87],[5.056,.765,-6.87],[1.39,1,-6.145],[-.95,1,-6.155]]) {
    box(coal,x,y,z,.16,.067,.028);
    for(const d of [-1,1]) box(white,x,y+.015,z+d*.021,.146,.062,.012);
  }
  // Espresso, spoon plate and folded spectacles at the sink end.
  disc(white,-1.709,1.001,-6.183,.078,.012);
  b.lathe(white,-1.709,-6.183,1.013,[[.024,0],[.037,.028],[.041,.076],[.037,.076]],12);
  disc('#8a4418',-1.709,1.071,-6.183,.036,.006);
  line(white,.005,[-1.743,1.029,-6.183],[-1.767,1.052,-6.183],[-1.761,1.074,-6.183],[-1.746,1.075,-6.183]);
  b.disc(white,-1.68,-6.023,1.001,.089,.036,.011,12);
  box(steel,-1.69,1.014,-6.023,.109,.006,.009);
  b.disc(steel,-1.636,-6.023,1.014,.021,.014,.006,10);
  for(const d of [-1,1]) b.lathe(coal,-2.083+d*.014,-6.131+d*.031,1.005,[[.026,0],[.026,.009],[.022,.009]],10,.786);
  line(coal,.004,[-2.045,1.018,-6.061],[-2.134,1.018,-6.195]);
  // Lit cylindrical revolving pastry vitrine, cloche, and glazed pots.
  const cx=3.49, cz=-7.77;
  disc(coal,cx,.01,cz,.275,.032,16);
  disc(steel,cx,.042,cz,.237,.273,16);
  disc(glass,cx,.306,cz,.242,.72,20);
  for(const d of [-1,1]) box(coal,cx,.31,cz+d*.234,.035,.747,.031);
  box(light,cx+.019,.337,cz-.229,.01,.68,.018);
  for(let i=0;i<4;i++) {
    const y=.313+i*.235;
    disc(coal,cx,y,cz,.246,.024,16);
    disc(i===3?white:steel,cx,y+.025,cz,.189,.009,12);
    for(const d of [-1,1]) disc(i===1?'#6a3721':'#d99b53',cx+d*.082,y+.035,cz,.065,.044,8);
  }
  b.lathe(glass,cx,cz,1.05,[[.19,0],[.16,.101],[.097,.161],[.013,.187]],16);
  disc(coal,cx,1.23,cz,.016,.39,8);
  for(const [x,z,h] of [[2.97,-7.865,.56],[3.93,-7.865,1.28],[5.249,-4.98,.65]]) {
    b.lathe('stone:#916f4c',x,z,0,[[.114,0],[.173,.118],[.183,.18]],12);
    b.lathe('#e7c793',x,z,.18,[[.183,0],[.172,.092],[.133,.128],[.11,.12]],12);
    disc('#493229',x,.286,z,.113,.012);
    for(let i=0;i<7;i++) {
      const stem=(t,w,r)=>[x+t*.17*sin(5*i)+w*cos(5*i)+r*sin(5*i),.296+h*t*(.81+.16*cos(4*i)),z+t*.16*cos(5*i)-w*sin(5*i)+r*cos(5*i)];
      line('#486323',.005,stem(0,0,0),stem(1,0,0));
      for(let j=2;j<=8;j++) for(const d of [-1,1]) {
        const t=j/9;
        q(['#375721','#55752c','#7a9932'][(i+j)%3],stem(t,0,0),stem(t,.05*d,.026),stem(t+.092,.092*d,0),stem(t+.075,.048*d,-.025));
      }
    }
  }
}
