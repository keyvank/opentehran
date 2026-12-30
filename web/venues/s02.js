// Balad 892440 street; 892439 buffet; 888181/888189 hall; 888188/888187 stage;
// 888182 quilted dado; 888185 wing relief and chairs. Table details also in 833527/888180.
const sides = [-1, 1], { sin, cos, PI } = Math;
const tables = [-5.47, -8.14, -9.86, -12.13].flatMap(z =>
  (z < -12 ? [-4.3, 1.83] : [-4.3, -1.83, 1.83]).map(x => [x, z]));
export const venue = {
  name: 'Parsah Restaurant', fa: 'رستوران پارسه',
  photos: ['https://balad.ir/p/5c1GahqgiXaUB2/gallery'],
  observed: 'Balad Parseh on Beheshti, Sanaei, Tehran (35.727966, 51.417023), 6 m from the roster pin. The photo reads هانی پارسه above lanterns and a wood-framed stair. Sea-green piers with gilded scrolls, stepped blue-lit coves, crystal chandeliers, Persepolis reliefs, stage, long buffet and blue and turquoise wing chairs.',
  estimated: 'The Hani branding and live music setup reflect the photographs, possibly historical. Basement descent flattened into a carpeted passage. Hall span, table and coffer counts compressed; door-to-stage alignment, connecting walls, relief carvings and dimensions inferred.',
  width: 12, depth: 15, entry: 0, eye: [2.34, -3.79, -0.04], aim: [-.39, -11.8],
  solids: [[0,-14.92,6,.08], [-.72,-13.95,2.52,.9], [4.96,-8.84,.85,4.7],
    ...sides.flatMap(s => [[s*5.87,-9,.13,6], [s*3.49,-3.08,2.51,.08], [s*1.47,-1.5,.77,1.5],
      [s*2,-7,.28,.28], [s*2,-11,.28,.28], [s*5.67,-7,.25,.28], [s*5.67,-11,.25,.28]]),
    ...tables.map(([x,z]) => [x,z,.85,.85])],
};

const cream = 'plaster:#ffefd6', shell = 'stone:#edcfab', brass = 'metal:#d3a24e', gilt = 'metal:#f3ce77';
const bronze = 'metal:#936537', walnut = 'wood:#482a25', ebony = 'wood:#271c1a', chrome = 'metal:#cbc2b3';
const white = '#fffcf4', lamp = 'glow:#fff3cd', ink = '#211e20';
export function draw(b, sign) {
  const box = b.box.bind(b), q = b.quad.bind(b), rod = b.rod.bind(b);
  const strip = (m,x,y,z,w,h) => q(m,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  // Narrow head of the stairs on Beheshti; chamfered projecting sign case.
  box('stone:#e5dfd1',0,-.12,-1.5,4.48,.12,3);
  box(cream,0,2.47,-1.52,3.37,.97,2.96);
  box('#eee8dd',0,2.39,-.27,3.35,.32,.49);
  for (let j=0;j<4;j++) strip('#b2a898',0,2.415+j*.073,-.019,3.3,.008);
  box('metal:#fffefa',0,2.71,0,2.7,1.48,.88);
  box('metal:#dfdcd7',0,3.44,-.68,3.36,.74,.5);
  strip('#286ba0',1.9,2.605,.005,.315,.095);
  b.ball(ink,-1.29,2.698,.036,.059,.068,.059,8);
  for (const x of [-.93,-.31,.31,.93]) b.disc(lamp,x,.22,2.687,.053,.053,.024,8);
  for (const s of sides) {
    const x = s*1.96;
    box('metal:#faf7ed',x,0,-1.5,.56,4.01,3);
    box('#47413b',x,2.69,-.04,.55,.027,.1);
    q('metal:#dbd8d5',[s*1.35,2.71,.44],[s*1.69,2.71,0],[s*1.69,4.19,0],[s*1.35,4.19,.44]);
    q(chrome,[s*1.35,2.71,.44],[s*1.69,2.71,0],[s*1.68,2.71,-.2],[s*1.35,2.71,-.2]);
    q(white,[s*1.35,4.19,.44],[s*1.69,4.19,0],[s*1.68,4.19,-.44],[s*1.35,4.19,-.44]);
    q(white,[s*1.68,2.71,0],[s*1.68,4.19,0],[s*1.68,4.19,-.44],[s*1.68,2.71,-.44]);
    rod(bronze,[x,3.01,-.02],[x,3.09,.17],.047,.028);
    b.lathe(bronze,x,.17,3.02,[[.008,0],[.069,.095],[.091,.26],[.108,.28],[.02,.36],[0,.41]],6);
    b.lathe(lamp,x,.17,3.12,[[.072,0],[.094,.157]],6);
    for(let i=0;i<6;i++) {
      const a=i*PI/3;
      rod(walnut,[x+.07*cos(a),3.12,.17+.07*sin(a)],[x+.094*cos(a),3.28,.17+.094*sin(a)],.008,.008,4);
    }
    box('glass:#81b3ac',s*1.29,.04,-.33,.7,2.18,.025);
    box('stone:#e9dfcc',s*1.29,2.22,-.31,.81,.19,.23);
    for (const u of [.98,1.61]) box(chrome,s*u,0,-.33,.037,2.24,.054);
    box('wood:#884636',s*.865,0,-.32,.19,2.28,.21);
    for (let i=0;i<4;i++) box(walnut,s*(.8+i*.044),0,-.21,.012,2.23,.019);
    box(white,s*.73,0,-.32,.074,2.24,.17);
    box(brass,s*.735,0,-.226,.019,2.24,.022);
    box('plaster:#e7c790',s*1.09,0,-1.83,.17,2.48,2.34);
    box(walnut,s*.99,.99,-1.83,.04,.055,2.34);
    for(let i=0;i<6;i++) {
      const z=-.82-i*.38, h=1.02-i*.078;
      rod(walnut,[s*.83,0,z],[s*.83,h,z],.033,.021,5);
      b.lathe(walnut,s*.83,z,h-.24,[[.018,0],[.046,.11],[.02,.2]],6);
      for (const y of [.27,.74]) q('fabric:#f6deb0',[s*.997,y-.23,z],[s*.997,y,z+.185],[s*.997,y+.23,z],[s*.997,y,z-.185]);
    }
    rod(walnut,[s*.83,1.02,-.8],[s*.83,.63,-2.75],.044);
    b.ball(walnut,s*.83,1.07,-.82,.066,.073,.066,7);
  }
  box(walnut,0,2.235,-.32,1.93,.155,.225);
  for (let i=-12;i<=12;i++) strip('wood:#b07652',i*.074,2.27,-.203,.045,.06);
  strip(white,1.25,1.92,-.31,.22,.22);
  rod(ink,[1.19,2.035,-.297],[1.27,2.09,-.297],.021,.021,4);
  b.floor('fabric:#802f28',0,-1.82,1.98,2.48,.006);
  for(let i=0;i<7;i++) b.floor(bronze,0,-.88-i*.31,1.95,.021,.011);
  b.rod(bronze,[.28,2.47,-2],[.28,2.38,-2],.013);
  b.lathe(lamp,.28,-2,2.11,[[.04,0],[.09,.04],[.096,.18],[.015,.27]],6);
  // Offset sign faces and the steaming red pot with its white diamond band.
  for (const [y,z,color] of [[-.028,.455,ink],[0,.485,'#cf263a']]) {
    sign(.39,3.71+y,z,1.76,1.1,'هانی','','transparent',color,0);
    sign(-.81,3.065+y,z,.83,.57,'پارسه','','transparent',color,0);
    const p=(u,v)=>[-.86+u,3.26+v+y,z];
    q(color,p(-.14,0),p(.14,0),p(.245,.14),p(-.245,.14));
    q(color,p(-.245,.14),p(.245,.14),p(.15,.295),p(-.15,.295));
    rod(color,p(-.16,.33),p(.19,.33),.023);
    rod(color,p(.095,.33),p(.24,.41),.02);
  }
  strip(white,-.86,3.39,.492,.48,.022);
  strip(white,-.86,3.46,.492,.39,.083);
  for (let i=-1.5;i<2;i++) {
    const x=-.86+i*.093;
    q('#bf2434',[x-.04,3.5,.5],[x,3.54,.5],[x+.04,3.5,.5],[x,3.46,.5]);
    for(let j=0;j<8;j++) {
      const p=t=>[x+.038*sin(.86*t),3.68+.037*t-.03*i*i,.47];
      rod('#d78889',p(j),p(j+1),.012,.012,4);
    }
  }

  // Basement hall, raised stage across the far end, service line on the right.
  box('tile:#efdfc3',0,-.14,-9,12,.14,12);
  box(cream,0,3.32,-9,12,.16,12);
  box(cream,0,0,-14.92,11.68,3.32,.16);
  box(shell,0,0,-14.817,11.68,1,.046);
  for (const s of sides) {
    box(cream,s*5.92,0,-9,.16,3.32,12);
    box(cream,s*3.42,0,-3.08,4.84,3.32,.16);
    box(cream,s*1.34,0,-1.86,.68,2.46,2.28);
    box(shell,s*5.81,0,-9,.06,1,11.68);
    box(cream,s*5.77,.985,-9,.055,.05,11.68);
    for(const z of [-7,-11]) for(const x of [s*2,s*5.67]) {
      box(shell,x,0,z,.47,.95,.47);
      box('stone:#91ad9f',x,.95,z,.4,1.78,.4);
      for(const y of [.9,.974,2.675,2.905]) box(y<2?shell:gilt,x,y,z,y>2.8?.64:.52,.064,y>2.8?.64:.52);
      box(brass,x,2.738,z,.54,.17,.54);
      for(const f of sides) for(const t of sides) {
        const u=x+t*.216, v=z+f*.284;
        rod(gilt,[u,2.828,z+f*.24],[u,2.828,v],.093,.079,8);
        for(let i=0;i<12;i++) {
          const p=(j,w)=>[u+t*(.07-.004*j-w)*sin(.73*j),2.828+(.07-.004*j-w)*cos(.73*j),v+f*.003];
          q(bronze,p(i,0),p(i+1,0),p(i+1,.014),p(i,.014));
        }
        q(gilt,[x,2.744,v],[x+t*.073,2.82,v],[x+t*.152,2.88,v],[x,2.833,v]);
      }
    }
  }
  for(const z of [-5,-9]) {
    box(ebony,-5.753,.05,z,.11,2.86,3.24);
    box('metal:#bfae96',-5.69,.55,z,.025,1.99,2.56);
    box('glass:#a7bab5',-5.655,.6,z,.018,1.89,2.46);
    for(const s of sides) box(walnut,-5.67,.07,z+s*1.43,.08,2.81,.062);
  }
  // Nine trays: warm spots below, a blue-lit crenellated frieze above the lip.
  for (const a of [-5.66,-2,2,5.66]) {
    box(cream,a,2.97,-9,.68,.35,12);
    for (const x of [-3.83,0,3.83]) box(cream,x,2.97,a-9,x?2.98:3.32,.35,.68);
    for (let j=0;j<12;j++) for(const [x,z] of [[a,-3.5-j],[j-5.5,a-9]]) b.floor(lamp,x,z,.085,.085,2.961);
  }
  for(const x of [-3.83,0,3.83]) for(const z of [-5.17,-9,-12.83]) {
    const dx=x?1.49:1.66, dz=z===-9?1.66:1.49;
    for(const s of sides) for (const turn of [0,1]) {
      const r=turn?dz:dx;
      const p=(u,y,v)=>turn?[x+s*(dx-v),y,z+u]:[x+u,y,z+s*(dz-v)];
      const frieze=(m,u,y,w,h,v)=>q(m,p(u-w/2,y,v),p(u+w/2,y,v),p(u+w/2,y+h,v),p(u-w/2,y+h,v));
      frieze('glow:#97c5fa',0,3.04,r*2,.24,.003);
      frieze(brass,0,3.256,r*2,.025,.013);
      frieze(white,0,3.282,r*2,.038,.023);
      for (let i=-5;i<=5;i++) for(let j=0;j<3;j++)
        frieze(brass,i*r/5.5,3.04+j*.046,r*(3.25-j)/21,.046,.008);
      q(white,p(-r+.057,2.97,.057),p(r-.057,2.97,.057),p(r-.015,3.04,.015),p(-r+.015,3.04,.015));
    }
    if(x && z!==-9) continue;
    rod(brass,[x,3.32,z],[x,2.66,z],.014);
    b.lathe(gilt,x,z,2.47,[[.01,0],[.235,.19],[.12,.25],[.04,.46],[.09,.51],[0,.6]],8);
    for(let i=0;i<8;i++) {
      const a=i*PI/4, p=(r,y,w=0)=>[x+r*cos(a)-w*sin(a),y,z+r*sin(a)+w*cos(a)];
      rod(gilt,p(.09,2.71),p(.34,2.68),.018,.015,4);
      rod(brass,p(.34,2.68),p(.41,2.81),.014,.022,4);
      b.lathe(lamp,x+.41*cos(a),z+.41*sin(a),2.8,[[.027,0],[.069,.07],[.052,.127],[0,.16]],5);
      for(const r of [.095,.19,.33]) {
        const y=2.275+r*.8+.038*(i%2);
        for(const s of sides) q(lamp,p(r,y),p(r,y+.095,.041),p(r,2.7),p(r+s*.038,y+.095));
        q(white,p(r,y),p(r,y+.095,-.041),p(r,2.7),p(r-.038,y+.095));
      }
    }
  }
  for (const z of [-7,-11]) {
    box('#d7cdb8',0,2.93,z,.84,.04,.67);
    b.floor('#a39581',0,z,.56,.42,2.922);
    for (const s of sides) b.floor('#5e574c',0,z+.257*s,.62,.03,2.92);
  }
  // Cast gilt fragments: uneven broken edges, staff bearers, and feathered winged disc.
  function relief(x,z,side=0,wing=false,griffin=false) {
    const p=(u,y,d)=>side?[x+side*d,y,z-side*u]:[x+u,y,z+d];
    const band=(m,d,y,h,a,w,c=a,k=w)=>q(m,p(a-w,y,d),p(a+w,y,d),p(c+k,y+h,d),p(c-k,y+h,d));
    if (wing) {
      for (const s of sides) for(let j=0;j<3;j++) {
        const l=1.12-.13*j, y=2.03-.11*j;
        q(brass,p(0,y,.045),p(s*l,y+.045,.045),p(s*(l+.07),y+.17,.045),p(0,y+.105,.045));
        for(let i=1;i<=9;i++) {
          const u=s*i*l/10;
          q(gilt,p(u,y+.02,.05),p(u+s*.07,y+.03,.05),p(u+s*.13,y+.138,.05),p(u+s*.05,y+.135,.05));
        }
      }
      band(brass,.04,1.43,.46,0,.43,0,.17);
      for (let i=-4;i<=4;i++) band(gilt,.047,1.48,.33,i*.084,.031,i*.035,.015);
      band(brass,.06,2,.29,0,.225,-.03,.13);
      band(gilt,.07,2.27,.23,-.065,.105,-.099,.088);
      band(bronze,.08,2.23,.12,-.16,.066,-.18,.04);
      band(gilt,.075,2.045,.2,-.19,.073,-.33,.038);
      band(brass,.085,2.218,.111,-.33,.04,-.34,.04);
      for (const s of sides) for(const [u,y] of [[.58,2.38],[1.37,2]]) {
        for(let i=0;i<8;i++){
          const v=(j,r)=>p(s*u+r*cos(j*PI/4),y+r*sin(j*PI/4),.065);
          q(brass,v(i,.024),v(i+.5,.101),v(i+1,.027),p(s*u,y,.091));
        }
      }
      for(let i=0;i<16;i++) {
        const a=i*PI/8, v=(r,t,d)=>p(r*cos(t),1.935+r*sin(t),d);
        const rings=[[.286,.052],[.248,.132],[.204,.11],[.14,.161],[.001,.18]];
        for(let j=1;j<rings.length;j++){
          const [r,d]=rings[j-1], [R,D]=rings[j], t=a+PI/8;
          q([bronze,gilt,brass,gilt][j-1],v(r,a,d),v(r,t,d),v(R,t,D),v(R,a,D));
        }
      }
      return;
    }
    band(bronze,.02,1.16,1.26,0,.48,-.02,.515);
    band(bronze,.02,2.42,.19,-.02,.515,.045,.33);
    band(brass,.03,1.19,1.23,.016,.44,-.02,.49);
    band(brass,.03,2.42,.16,-.02,.49,.044,.32);
    for (const s of sides) q(bronze,p(s*.48,1.16,.02),p(s*.515-.02,2.42,.02),
      p(s*.535,2.38,.001),p(s*.467,1.175,.001));
    band(gilt,.055,1.19,.044,0,.44);
    if (griffin) {
      for (const u of [-.21,.18]) band(gilt,.065,1.25,.44,u,.057,u+.07,.084);
      band(gilt,.067,1.581,.212,.018,.303,.02,.322);
      band(gilt,.068,1.74,.413,-.175,.145,-.232,.105);
      band(bronze,.074,2.1,.22,-.254,.127,-.185,.127);
      band(gilt,.084,2.14,.131,-.295,.105,-.249,.106);
      band(gilt,.077,2.29,.108,-.196,.109,-.195,.132);
      for(let j=0;j<7;j++) band(j%2?gilt:bronze,.09,1.71+j*.042,.41,-.059-j*.011,.062,.36-j*.045,.048);
      return;
    }
    band(gilt,.045,1.24,.9,.13,.245,.08,.173);
    for(let j=0;j<6;j++) {
      const a=-.09+j*.086, c=-.044+j*.055;
      q(brass,p(a,1.26,.059),p(a+.05,1.29,.08),p(c+.042,1.86,.074),p(c,1.88,.059));
    }
    band(gilt,.06,2.13,.205,.048,.118,.028,.105);
    band(bronze,.07,2.07,.2,-.038,.073,-.039,.061);
    band(gilt,.08,2.32,.136,.04,.109,.04,.13);
    band(bronze,.088,2.334,.012,.04,.105);
    band(bronze,.081,2.262,.013,-.024,.02);
    band(bronze,.082,1.861,.035,.114,.166);
    band(bronze,.04,1.21,1.26,-.28,.022);
    band(gilt,.075,1.81,.158,-.17,.113,.048,.139);
    band(gilt,.08,1.81,.285,-.224,.073,-.28,.04);
  }
  for(const x of [-2.42,-.8,.82]) relief(x,-14.84,0,false,x>0);
  relief(3.82,-14.84,0,true);
  for(const z of [-4.25,-5.88,-8.12,-9.88,-12.88]) relief(5.84,z,-1,z===-12.88,z===-5.88||z===-9.88);
  for(const z of [-12.2,-13.71]) relief(-5.84,z,1);
  box(ebony,-4.42,1.05,-14.79,2.39,1.52,.08);
  strip('#ded9ca',-4.42,1.1,-14.744,2.29,1.42);
  box('fabric:#92847b',-.72,0,-13.95,5.04,.18,1.8);
  box(ink,-2.16,1,-13.87,1.16,.1,.36);
  for (let i=0;i<26;i++) box(white,-2.66+i*.04,1.045,-13.69,.038,.03,.175);
  for(const s of sides) {
    rod(ink,[-2.16-s*.435,.18,-13.85],[-2.16+s*.435,1,-13.85],.027);
    b.disc(ink,s*1.05-.6,-13.29,.18,.142,.142,.018,8);
    rod(ink,[s*1.05-.6,.18,-13.29],[s*1.05-.6,1.42,-13.29],.012);
    rod(ink,[s*1.05-.66,1.49,-13.19],[s*1.05-.55,1.39,-13.34],.035);
  }
  box('wood:#93522c',-.42,.18,-13.94,.39,.64,.38);
  box(walnut,-.42,.82,-13.94,.95,.08,.45);
  for(let i=0;i<12;i++) rod(gilt,[-.84,.91,-14.1+i*.03],[i*.019-.24,.91,-14.1+i*.03],.003,.003,4);
  b.lathe(bronze,.87,-13.81,.18,[[.15,0],[.08,.21],[.185,.51],[.185,.62]],10);
  b.disc(shell,.87,-13.81,.8,.183,.183,.025,10);
  box(ink,1.25,.18,-13.35,.49,.31,.38);
  for(const y of [.22,.275,.33,.385,.44]) strip('#544d44',1.25,y,-13.154,.415,.012);
  // Black overhang, gold slip, hot wells, glass guard and stacks of crockery.
  box(ebony,4.99,0,-8.84,1.38,.88,9.4);
  box(gilt,4.91,.81,-8.84,1.58,.075,9.43);
  box(ink,4.91,.885,-8.84,1.61,.062,9.46);
  box('glass:#d7eded',4.67,1.304,-8.84,.83,.026,9.41);
  box(chrome,4.26,1.298,-8.84,.038,.045,9.42);
  for(let i=0;i<10;i++) {
    const z=-4.61-i*.94;
    box('metal:#796356',4.292,.059,z,.025,.735,.901);
    box(chrome,4.75,.95,z,.65,.056,.78);
    b.floor(['#be802d','#e3cfa3','#735032'][i%3],4.75,z,.57,.694,1.01);
    box('metal:#b3cccc',4.23,.949,z,.03,.091,.156);
    if(i%2===0) rod(chrome,[4.136,0,z],[4.136,1.305,z],.019,.019,6);
    rod(chrome,[4.137,1.305,z],[4.58,1.305,z],.017,.017,5);
    b.disc(white,4.72,z,1.318,.129,.129,.102,9);
    for(let j=0;j<4;j++) b.lathe('#ece3d1',4.72,z,1.323+.024*j,[[.124,0],[.145,.017]],9);
    rod(chrome,[4.45,1.043,z-.31],[4.748,1.015,z-.12],.013,.028,5);
  }
  // Velvet chairs: splayed legs, concave welted back narrowing at the waist.
  for(const [index,[x,z]] of tables.entries()) {
    for(const s of sides) for(const t of sides) rod(chrome,[x+.39*s,0,z+.39*t],[x+.39*s,.74,z+.39*t],.026,.026,5);
    box('fabric:#deb980',x,.54,z,.97,.22,.97);
    for(let i=0;i<4;i++) {
      const a=i*PI/2, p=(u,v,h=.764)=>[x+u*cos(a)+v*sin(a),h,z+v*cos(a)-u*sin(a)];
      q('fabric:#ead6b6',p(-.194,.485),p(.194,.485),p(.194,.194),p(-.194,.194));
      q('fabric:#ead6b6',p(.194,.194),p(.194,.485),p(.34,.339),p(.485,.194));
      q('fabric:#b08c60',p(-.19,.489,.76),p(-.003,.508,.514),p(.003,.508,.514),p(.19,.489,.76));
      q('fabric:#aa8065',p(.211,.444,.769),p(.444,.211,.769),p(.421,.188,.769),p(.188,.421,.769));
      for(const u of [.067,.12,.173]) q('#bda282',p(u,0,.77),p(u+.032,.031,.77),p(u,.066,.77),p(u-.032,.031,.77));
    }
    b.floor('fabric:#ead6b6',x,z,.388,.388,.764);
    box('fabric:#f5daac',x+.087,.766,z,.225,.083,.12);
    q(white,[x+.031,.848,z],[x+.151,.848,z],[x+.146,.907,z-.023],[x+.051,.883,z+.012]);
    b.lathe(white,x-.075,z,.764,[[.031,0],[.036,.051],[.021,.09],[0,.1]],6);
    for(const s of sides) q(s===1?gilt:ebony,[x-.06,.766,z+.15+s*.034],[x+.06,.766,z+.15+s*.034],
      [x+.06,.84,z+.15],[x-.06,.84,z+.15]);
    for(let i=0;i<4;i++) {
      const u=cos(i*PI/2), v=sin(i*PI/2);
      const p=(a,y,d)=>[x+u*(.57+d)+v*a,y,z+v*(.57+d)-u*a];
      const m=(index+i*3)%5===0?'fabric:#6faaa2':'fabric:#384e67';
      for(const s of sides) for(const t of sides) rod(ebony,p(s*.179,0,t*.197),p(s*.165,.411,t*.16),.017,.027,4);
      box(m,...p(0,.384,0),.445,.1,.445);
      const back=(a,j,d)=>p(a*[.22,.212,.274,.251][j],[.414,.66,.934,.966][j],
        d+[.213,.231,.26,.255][j]-.062*a*a);
      for (const f of [0,-.062]) for(let j=0;j<3;j++) for(const a of [-1,0])
        q(m,back(a,j,f),back(a+1,j,f),back(a+1,j+1,f),back(a,j+1,f));
      for(const s of sides) {
        for(let j=0;j<3;j++) q(m,back(s,j,0),back(s,j,-.062),back(s,j+1,-.062),back(s,j+1,0));
        q(m,back(0,3,0),back(s,3,0),back(s,3,-.062),back(0,3,-.062));
        const stitch = m.endsWith('67')?'#253a54':'#508982';
        for (const t of sides) {
          const y=.795+t*.114;
          q(stitch,p(0,y-.006,.25+.012*t),p(s*.55*.24,.789,.217),p(s*.55*.24,.801,.217),p(0,y+.006,.25+.012*t));
        }
        q(stitch,p(.115*s,.795,.221),p(.132*s,.814,.221),p(.149*s,.795,.221),p(.132*s,.775,.221));
      }
    }
  }
}
