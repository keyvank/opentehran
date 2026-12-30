// Seen from the street gate; the view down the steps (3812263) looks back out.
const rows = [-3.15, -5.42, -7.69, -9.96], bays = [-3.74, -6.94, -10.14];
const tables = [
  ...rows.map(z => [4.57, z, [0, 2, 3]]),
  ...[-4.32, -6.83, -9.34].map(z => [1.73, z, [0, 1, 2, 3]]),
  ...[-3.97, -6.62, -9.26].map(z => [-4.62, z, [0, 2]]),
  [-.29, -1.68, [1, 3]]
];
export const venue = {
  name: 'My Little World Mansion', fa: 'عمارت جهان کوچک من',
  photos: [
    // Balad poi_photo-3812… 246 gate, 179 booth, 252 roof, 224/194 lobby, 236/264/257/228 wall,
    // 263 court, 254 stair, 253 table, 222 mirror; 267/261/255/244/239 gift & tea displays.
    'https://balad.ir/p/4fTQvWAypEOyg8/gallery',
    'https://jahanekoochakeman.com/' // IMG_8166-1-1-rotated: X-backs, tied curtains in green frames
  ],
  observed: 'Exact Persian name, Iranshahr St no. 10, Tehran, 18 m from roster pin. Opposing views of the roofed court show the gate and host desk, word panels between hanging vines, gingham tables, lantern posts, narrow fountain and mosaic lamps. Carpeted steps between potted sansevierias lead to a fan of coloured glass; cake case under a four-light curtained window.',
  estimated: 'Court shortened and seat count reduced. Widths, roof pitches and location of the moon mirror corner under the canopy inferred. Street face inferred from inside the gate. The stair is a scenic limit, with only a shallow glimpse into the bookshop lobby; no upper rooms.',
  width: 11.6, depth: 15, entry: 2.4, eye: [-.43, -3.09, -.015], aim: [-.12, -9.8],
  solids: [
    [-5.71,-7.5,.09,7.5],[5.71,-7.5,.09,7.5],[0,-14.67,5.62,.33],
    [-2.26,-.1,3.54,.1],[4.66,-.1,1.14,.1],[1.28,-.67,.05,.57],[3.52,-.67,.05,.57],
    [-.18,-.93,1.25,.06],[4.27,-1.34,.53,.42],[-3.15,-.71,.59,.56],
    [0,-13.15,1.43,1.85],[3.56,-13.09,2.06,1.25],[-1.56,-7.61,.56,3.47],[-3.72,-12.59,1.9,1.75],
    ...bays.flatMap(z => [[.56,z,.07,.07],[-3.63,z,.07,.07]]),
    ...tables.map(([x,z,s]) => [x,z,s.includes(3) ? .84 : .43,s.includes(2) ? .84 : .43])
  ]
};

export function draw(b, sign) {
  const { PI, sin, cos, abs } = Math, sides = [-1, 1];
  const iron = 'metal:#292629', black = '#221f21', cedar = 'wood:#995f3e', walnut = 'wood:#57392d';
  const wall = 'plaster:#ead9bb', marble = 'stone:#e4d7bc', blue = 'tile:#456787', bulb = 'glow:#ffda8b';
  const glass = 'glass:#badde3', gilt = 'metal:#ba8b48', leaf = ['#688039','#869546','#385133','#49632d'];
  const box = (...a) => b.box(...a), quad = (...a) => b.quad(...a);
  const front = (k,x,y,z,w,h) => quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  function diamond(k,x,y,z,w,h) { quad(k,[x-w,y,z],[x,y+h,z],[x+w,y,z],[x,y-h,z]); }
  function basket(x,y,z) {
    b.lathe(walnut,x,z,y-.14,[[.06,0],[.15,.095],[.15,.15]],7);
    for (const s of sides) quad(black,[x,y+.32,z],[x+.009,y+.32,z],[x+s*.131,y,z+.04],[x+s*.12,y,z+.04]);
    for (let i=0;i<49;i++) {
      const t = i<32 ? i*2.4 : (i%2 ? 2.55 : .8)+.266*cos(i+z), r = .088+.103*sin(i*1.6)**2;
      const u=x+r*cos(t), v=z+r*sin(t), h=y+.117-.006*i-.035*Math.max(0,i-31)*(i%2 ? 1 : .65);
      const a=.076*sin(i*1.79), d=.076*cos(i*1.79);
      quad(leaf[i%4],[u,h+.078,v],[u+a,h+.031,v+d],[u+.027,h-.081,v+.03],[u-a,h+.019,v-d]);
    }
  }
  // Open steel gate, screened table, round light in the end wall, cooler over reception.
  box('tile:#886c60',0,-.17,-7.5,11.6,.17,15);
  for (const s of sides) box(wall,s*5.71,0,-7.49,.18,4.14,14.98);
  box(wall,-2.17,0,-.117,6.9,2.54,.19); box(iron,4.57,0,-.1,2.097,2.54,.2);
  box('brick:#98614b',-2.17,2.43,-.13,6.89,.104,.253);
  box(iron,0,2.53,-.11,11.24,.08,.19); box(glass,0,2.61,-.12,11.24,1.54,.02);
  for (let j=-4;j<=4;j++) box(iron,1.24*j,2.6,-.12,.035,1.53,.045);
  for (const s of sides) {
    const x = 2.4+s*1.12;
    box(iron,x,0,-.67,.074,2.5,1.14);
    for (let i=1;i<=7;i++) box('metal:#928e86',x,.3*i,-.58,.079,.014,.85);
    box(black,x,.08,-1.11,.083,2.34,.18);
  }
  for (const z of [-.265,-.016]) {
    const p = (t,r) => [-2.36+r*cos(t*PI/11),1.71+r*sin(t*PI/11),z];
    for (let i=0;i<22;i++) {
      quad(i%2 ? '#915040':'#a55d43',p(i,.46),p(i+1,.46),p(i+1,.335),p(i,.335));
      quad('#aabfc1',p(i,.335),p(i+1,.335),p(i,0),p(i,0));
    }
    for (let j=0;j<3;j++) for(let i=0;i<6;i++) {
      const q = k => p((j+k/6)*22/3,.335-.163*sin(k*PI/6));
      b.rod(iron,q(i),q(i+1),.012,.012,3);
    }
  }
  b.rod('wood:#65503b',[-2.8,0,-.55],[-4.59,4.26,-.63],.21,.13);
  box(iron,-.18,.02,-.93,2.5,2.36,.1);
  box(walnut,-.18,1.21,-.995,1,.84,.052); front('#a2c2c1',-.18,1.24,-1.024,.94,.78);
  front(black,-.18,1.51,-1.028,.87,.012);
  sign(-.18,1.76,-1.032,.62,.34,'رفاقت','','transparent','#382f32',PI);
  b.lathe(iron,-.18,-1.127,2.254,[[.146,0],[.09,.053],[.035,.059]],8);
  b.lathe(bulb,-.18,-1.127,2.163,[[0,0],[.047,.042],[.021,.096]],6);
  for (const x of [.65,2.15]) box(iron,x,3.26,-.702,.018,.85,.018);
  b.rod('metal:#63584a',[.56,3.139,-.702],[2.25,3.139,-.702],.19,.19,10);
  for(let i=0;i<36;i++) front(black,.63+.044*i,3.017,-.898,.022,.241);
  box('metal:#559c9d',4.37,2.56,-.68,1.02,1.13,.91);
  box(marble,4.37,2.82,-1.15,.71,.67,.055);
  for (let i=0;i<16;i++) front(iron,4.08+.039*i,2.87,-1.18,.016,.56);
  box(walnut,4.27,0,-1.34,.87,.74,.7); box('fabric:#718975',4.27,.69,-1.34,1,.09,.8);

  // Dictionary prints on blue paper between the brick piers.
  box('stone:#b9a78f',5.56,2.59,-7.35,.13,.06,13.3);
  for (const y of [2.72,3.45]) box(iron,5.54,y,-7.35,.026,.027,13.3);
  for (let j=0;j<5;j++) {
    const z = -2.015-j*2.27;
    box('brick:#a9634b',5.55,0,z,.17,2.68,.37); box('brick:#744637',5.54,2.64,z,.19,.09,.4);
    box(iron,5.36,2.17,z,.23,.04,.05);
    b.lathe(iron,5.25,z,2.1,[[.12,0],[.055,.042],[.045,.102]],7);
    b.lathe(bulb,5.25,z,1.986,[[0,0],[.044,.045],[.028,.118]],6);
    if (j===4) continue;
    const v = rows[j];
    box(walnut,5.585,1.39,v,.07,.76,.9); box('#9cbcc6',5.544,1.414,v,.018,.71,.85);
    box(black,5.53,1.64,v,.006,.009,.79);
    sign(5.526,1.86,v,.56,.31,['وصال','وطن','عشق','پناه'][j],'','transparent','#322a31',-PI/2);
    for (const s of sides) {
      box(iron,5.48,2.22,v+s*.69,.28,.017,.018);
      basket(5.34,1.91,v+s*.69);
    }
  }
  box('fabric:#661f2a',-5.599,.28,-6.8,.028,1.91,3.69);
  for (let j=-5;j<=5;j++) for (let i=-2;i<=2;i++) {
    const z = -6.8+.313*j, y = 1.24+i*.338;
    quad((i+j)%2 ? '#9a5240':'#3e2d38',[-5.58,y-.15,z],[-5.58,y,z+.145],[-5.58,y+.15,z],[-5.58,y,z-.145]);
  }
  // Twin shallow gables; trusses, collector, jute-wrapped uprights with paired lanterns.
  const roof = [[-5.62,4.16],[-2.58,4.56],[.56,4.16],[3.16,4.5],[5.62,4.16]];
  for (let i=0;i<4;i++) {
    const [x,y] = roof[i], [u,h] = roof[i+1];
    box(iron,x,y-.11,-6.14,.068,.12,12);
    quad(glass,[x,y,-.14],[u,h,-.14],[u,h,-12.14],[x,y,-12.14]);
    for (let j=0;j<=8;j++) {
      const z = -.16-1.49*j;
      quad(iron,[x,y,z],[u,h,z],[u,h-.093,z],[x,y-.093,z]);
      if (j%2) quad('fabric:#86817c',[x,y-.01,z],[u,h-.01,z],[u,h-.01,z-1.43],[x,y-.01,z-1.43]);
    }
  }
  box(iron,.56,3.88,-6.12,.31,.2,12.12); box(iron,0,4.084,-.116,11.24,.078,.079);
  for (const x of [-3.63,.56]) box(iron,x,3.937,-6.16,.145,.143,12.06);
  for (const z of bays) {
    box(iron,0,3.82,z,11.24,.13,.094);
    for (const x of [.56,-3.63]) {
      box('fabric:#a58158',x,0,z,.119,3.86,.119);
      box(iron,x,2.59,z,.62,.048,.045);
      for (const y of [.03,2.38,3.27]) box('fabric:#79563d',x,y,z,.129,.054,.129);
      basket(x,2.23,z+.13);
      for (const s of sides) {
        const u=x+s*.28;
        b.lathe(iron,u,z,2.55,[[.012,0],[.045,.08],[.083,.113]],6);
        b.lathe(bulb,u,z,2.66,[[.071,0],[.104,.219]],6);
        b.lathe(iron,u,z,2.87,[[.125,0],[.048,.09],[0,.16]],6);
        for (const a of sides) front(black,u+a*.069,2.649,z+.056,.014,.239);
      }
    }
  }
  for (let i=0;i<16;i++) {
    const p = (j,d) => [j*.688-5.504,3.26+.009*(j-8)**2+d,-1.5];
    quad(iron,p(i,0),p(i+1,0),p(i+1,.016),p(i,.016));
    const [x,y,z]=p(i,0);
    b.lathe(bulb,x,z,y-.098,[[0,0],[.039,.044],[.021,.099]],5);
  }

  // Long shallow tiled pool, petals, blue bubbler and wooden end seat.
  const cx=-1.56, cz=-7.42;
  for (const s of sides) {
    box('stone:#95a39c',cx+s*.496,0,cz,.12,.325,6.56);
    box('stone:#95a39c',cx,0,cz+s*3.22,.872,.325,.12);
  }
  box('tile:#24617a',cx,0,cz,.872,.214,6.32); b.floor(glass,cx,cz,.872,6.32,.247);
  b.lathe('tile:#1c4c80',cx,cz,.214,[[.135,0],[.217,.067],[.183,.449],[.19,.47],[.157,.47]],13);
  b.disc('#223942',cx,cz,.644,.159,.159,.02,12);
  for (let i=0;i<6;i++) {
    const t=i*PI/3, p = j => [cx+.052*j*cos(t),.67+.044*j*(4.4-j),cz+.052*j*sin(t)];
    for (let j=0;j<6;j++) b.rod('#a7d6df',p(j),p(j+1),.01,.008,3);
    const x=cx+.25*cos(i*4), z=cz+(i-2.5)*1.01;
    b.disc('#40634d',x,z,.239,.11,.086,.02,7);
    for(let k=0;k<6;k++) diamond(['#ffcc42','#d24766','#ffe2d5'][i%3],x+.061*cos(k),.287+.02*sin(k),z+.04*sin(k),.046,.044);
  }
  box(cedar,cx,.403,-10.9,.88,.056,.365);
  for (const s of sides) box(cedar,cx+s*.35,0,-10.9,.064,.405,.302);
  box(cedar,cx,.122,-10.9,.72,.049,.049);
  // Graduated, jewel-colour hanging globes above the water.
  box(gilt,cx,3.59,cz,1.72,.091,.18);
  for(const s of sides) b.rod(gilt,[cx+s*.71,3.62,cz],[cx+s*.43,4.36,cz],.012,.012,4);
  for(let i=-3;i<=4;i++) {
    const x=cx+(i===4?0:i*.261), z=i===4?-4.94:cz, y=i===4?2.45:2.55+abs(i)*.211;
    const k=['#462f94','#e1a334','#c55c32','#219981'][abs(i)%4];
    box(gilt,x,y+.095,z,.014,(i===4?4.37:3.64)-y-.095,.014);
    b.lathe(gilt,x,z,y-.173,[[0,0],[.083,.077],[.04,.086]],7);
    b.lathe(bulb,x,z,y-.098,[[.062,0],[.133,.06],[.133,.134],[.065,.199]],8);
    b.lathe(gilt,x,z,y+.093,[[.086,0],[.052,.034],[.019,.067]],7);
    for(let j=0;j<8;j++) {
      const p=(u,v)=>[x+.142*cos(PI*j/4+u),y+v,z+.142*sin(PI*j/4+u)];
      quad(k,p(-.31,0),p(0,.053),p(.31,0),p(0,-.053));
    }
  }

  // Rising plinths, striped sword leaves and the wine-coloured runner.
  const rug='fabric:#6b3248';
  for (let i=0;i<9;i++) {
    const y=.18*(i+1), z=-11.47-.3*i;
    box('tile:#a8a6a4',0,0,z,2.18,y-.04,.3); box(marble,0,y-.04,z+.005,2.18,.04,.33);
    front(rug,0,y-.18,z+.173,.884,.193); b.floor(rug,0,z,.884,.346,y+.013);
    for (const s of sides) {
      for (let j=0;j<4;j++) {
        diamond('#485f7f',s*(.53+j*.151),y-.109,z+.155,.056,.061);
        diamond('#e4d7b4',s*(.53+j*.151),y-.109,z+.158,.023,.032);
      }
      front('#ba7f79',s*.355,y-.175,z+.186,.026,.189); b.floor('#ba7f79',s*.355,z,.026,.34,y+.017);
      const x=1.247*s;
      box('stone:#c7af92',x,0,z,.31,y+.3,.3); box(marble,x,y+.3,z,.349,.052,.333);
      if(i===0 || i===8) continue;
      b.lathe('stone:#c5a488',x,z,y+.352,[[.081,0],[.132,.131],[.14,.234],[.126,.247],[.103,.212]],8);
      for (let j=0;j<10;j++) {
        const a=j*2.4+i, h=y+1.23+.324*cos(j*3.03+i);
        const p = (r,Y,d) => [x+r*cos(a)-d*sin(a),Y,z+r*sin(a)+d*cos(a)];
        quad(['#264235','#4e7150','#688353'][j%3],p(.032,y+.56,-.028),p(.032,y+.56,.028),p(.12,h-.14,.039),p(.12,h-.14,-.039));
        quad(j%2 ? '#829869':'#baba76',p(.034,y+.56,.019),p(.034,y+.56,.028),p(.123,h-.14,.039),p(.123,h-.14,.029));
        quad('#789569',p(.12,h-.14,-.039),p(.12,h-.14,.039),p(.193,h,0),p(.193,h,0));
      }
    }
  }
  // Entry to the house, bright triangular fanlight, counter and red bookshop light beyond.
  box(wall,0,0,-14.93,11.24,5.23,.14); box(marble,0,0,-14.41,11.24,1.62,1.08);
  box(wall,0,4.62,-13.53,11.24,.61,2.78);
  box('plaster:#f6ead3',0,4.183,-14.52,1.624,.437,.68);
  box(marble,0,4.159,-14.124,1.796,.047,.12);
  for (const s of sides) {
    box('plaster:#f6ead3',s*3.216,1.62,-14.52,4.808,3,.68);
    box(walnut,s*.793,1.62,-14.23,.081,2.52,.23); box(iron,s*5.45,0,-12.28,.19,4.62,.18);
    box(cedar,s*.73,1.627,-14.493,.061,2.08,.61);
    for (const y of [2.41,2.996]) box(walnut,s*.693,y,-14.498,.021,.063,.563);
  }
  box(walnut,0,3.707,-14.202,1.59,.48,.134);
  for(const s of sides) {
    const p=[0,3.74,-14.129], a=[s*.737,3.74,-14.129], c=[s*.737,4.146,-14.129], d=[s*.342,4.146,-14.129];
    quad('glow:#c92336',p,a,c,c); quad('glow:#277cb9',p,c,d,d); quad('glow:#f7b949',p,d,[0,4.146,-14.129],p);
    for(const v of [c,d]) b.rod(walnut,p,v,.013,.013,4);
  }
  b.floor(rug,0,-14.39,.884,.977,1.633);
  box(black,0,1.63,-14.714,1.416,.75,.273);
  for(let j=0;j<10;j++) front(['#bfb179','#835742','#b54f35','#356462'][j%4],-.59+.133*j,2.12,-14.572,.112,.187);
  front('glow:#f53a1a',.26,2.79,-14.85,.73,.407);
  for(let i=0;i<5;i++) {
    const x=-.566+i*.133;
    front(walnut,x,2.53+i*.124,-14.842,.064,.061);
    front(gilt,x,2.542+i*.124,-14.831,.043,.039);
  }
  b.rod(iron,[-.69,2.49,-14.791],[.695,3.669,-14.791],.023,.022,6);
  // Blue floral looking-glass on the landing.
  box(blue,-1.709,1.889,-14.125,.761,1.594,.067);
  front('metal:#a7b5b1',-1.709,2.012,-14.088,.537,1.354);
  for (const s of sides) for (let j=0;j<10;j++) {
    const x=-1.709+s*.324, y=1.986+j*.153;
    diamond(j%2 ? '#f5bc54':'#bd4433',x,y,-14.085,.05,.077);
    diamond('#558b68',x,y,-14.079,.024,.044);
  }

  // Crescent mirror booth: crescent left edge, arched chest and radio under the oval frames.
  box('#221f24',-3.816,0,-12.801,3.565,3.09,.098);
  box(black,-5.529,0,-11.755,.106,3.09,2.06);
  for (let j=0;j<32;j++) {
    const p=(i,r,z)=>[-3.263+r*cos(i*PI/16),1.394+r*sin(i*PI/16),z];
    quad('metal:#96a399',p(j,.879,-12.73),p(j+1,.879,-12.73),p(j,0,-12.73),p(j,0,-12.73));
    quad(iron,p(j,.942,-12.715),p(j+1,.942,-12.715),p(j+1,.874,-12.715),p(j,.874,-12.715));
    if (j>=8 && j<24) {
      const q = i => [-3.264+.483*cos(i*PI/16),1.394+.873*sin(i*PI/16),-12.702];
      quad('glow:#ffefcd',p(j,.873,-12.702),p(j+1,.873,-12.702),q(j+1),q(j));
    }
  }
  sign(-3.263,2.59,-12.738,1.35,.265,'جهان کوچک من','','transparent','#f7eddc');
  box(walnut,-3.238,0,-12.22,1.13,.37,.538);
  for (let j=0;j<8;j++) {
    const p=(x,i)=>[x,.364+.139*sin(i*PI/8),-12.222+.27*cos(i*PI/8)];
    quad(j%2 ? walnut:cedar,p(-3.81,j),p(-2.66,j),p(-2.66,j+1),p(-3.81,j+1));
  }
  box(cedar,-5.191,.685,-11.823,.568,.116,1.6); box('#346960',-5.19,.798,-11.826,.536,.012,1.55);
  for(const s of sides) box(walnut,-4.995,0,-11.817+.696*s,.054,.692,.055);
  box('#b2a998',-5.152,.811,-12.289,.264,.217,.364); box(iron,-5.009,.832,-12.289,.027,.1,.326);
  for(const s of sides) b.rod(gilt,[-5.009,.879,-12.289+.117*s],[-4.981,.879,-12.289+.117*s],.021,.021,7);
  for(let i=0;i<11;i++) {
    const z=-12.49+.438*(i%4), y=1.347+.568*Math.floor(i/4)+.092*sin(i*7), r=.171+.049*sin(i*4);
    const p=(t,d,x)=>[x,y+1.141*r*d*cos(t*PI/6),z+r*d*sin(t*PI/6)];
    for(let j=0;j<12;j++) {
      quad(i%2 ? '#add0b1':gilt,p(j,1,-5.42),p(j+1,1,-5.42),p(j+1,.777,-5.42),p(j,.777,-5.42));
      quad('#dda483',p(j,.799,-5.43),p(j+1,.799,-5.43),p(j,0,-5.43),p(j,0,-5.43));
    }
  }
  // Azulejo surround, four tied cream curtains, raised service canopy and illuminated pastries.
  box(blue,3.33,2.03,-14.1,3.01,2.102,.184); box(marble,3.33,2.192,-13.993,2.702,1.8,.057);
  box('wood:#1c5653',3.33,2.239,-13.941,2.601,1.69,.06);
  for (let i=0;i<18;i++) {
    diamond('#cbdbdd',1.927+.165*i,4.062,-14.003,.067,.057);
    for(const s of sides) diamond('#cbdbdd',3.33+1.432*s,2.418+.089*i,-14.003,.055,.041);
  }
  for(let i=0;i<4;i++) {
    const x=2.39+i*.627;
    front('#94afaf',x,2.3,-13.902,.551,1.544); front(glass,x,2.3,-13.893,.55,1.54);
    for(let j=0;j<6;j++) {
      const p=(u,y,r)=>[x+(u-3)*r,y,-13.837+.021*(u%2)];
      const k=j%2 ? 'fabric:#eadfbd':'fabric:#fff6e2';
      for (const y of [2.308,3.843]) quad(k,p(j,y,.083),p(j+1,y,.083),p(j+1,3.07,.017),p(j,3.07,.017));
    }
  }
  for(const x of [-1.26,3.33]) {
    box(iron,x,4.377,-13.71,.016,.244,.016);
    b.lathe(bulb,x,-13.71,4.19,[[.065,0],[.085,.04],[.06,.185],[0,.202]],6);
  }
  box('wood:#874930',3.55,0,-13.94,4.1,2.27,.287);
  box(iron,3.55,2.28,-12.82,4.1,.084,2.305);
  for(let i=0;i<31;i++) box(black,1.531+.133*i,2.35,-12.801,.037,.039,2.247);
  box('metal:#ada69a',1.944,0,-12.963,.658,1.724,.675); front(black,1.944,.897,-12.616,.605,.277);
  b.lathe(bulb,2.47,-12.091,2.147,[[0,0],[.056,.059],[.032,.137]],7);
  for (const x of [1.564,5.53]) box(iron,x,0,-11.94,.063,2.3,.063);
  box(black,3.35,0,-12.57,1.98,.65,.862);
  for (const x of [2.39,4.31]) box(iron,x,.644,-12.156,.052,.849,.049);
  for(let i=0;i<4;i++) {
    const y=.641+i*.276;
    box(iron,3.35,y,-12.564,1.98,.034,.852);
    box('glow:#bcecff',3.35,y-.029,-12.293,1.862,.024,.021);
    if (i<3) for(let j=0;j<5;j++) b.disc(['#ffddb1','#c3844b','#f2ca65'][(i+j)%3],2.642+.354*j,-12.44,y+.034,.116,.112,.124,7);
  }
  front(glass,3.35,.636,-12.126,1.96,.852);
  box('tile:#377373',5,0,-12.956,1.119,2.25,.12);
  box(marble,5,.88,-12.603,.932,.869,.601); front(black,5,.98,-12.298,.768,.692);
  for (let i=0;i<10;i++) front('#817e77',5,1.018+.066*i,-12.292,.762,.012);

  // Bent plywood crest on diverging black uprights, crossed steel stays.
  function chair(x,z,t) {
    const c=cos(t), s=sin(t), p=(u,h,v)=>[x+c*u+s*v,h,z+c*v-s*u];
    b.disc(cedar,x,z,.427,.214,.214,.034,9);
    for(const a of sides) {
      b.rod(iron,p(a*.184,0,-.172),p(a*.138,.429,-.134),.014,.018,4);
      b.rod(iron,p(a*.168,0,.127),p(a*.184,.852,.197),.014,.019,4);
      quad(black,p(a*.142,.431,.184),p(a*.176,.431,.184),p(-a*.183,.842,.196),p(-a*.149,.842,.196));
    }
    const q=(i,h)=>p(.117*i,h+.006*i*i,.238-.017*i*i);
    for(let i=-2;i<2;i++) {
      quad(cedar,q(i,.791),q(i+1,.791),q(i+1,.876),q(i,.876));
      quad(cedar,q(i,.876),q(i+1,.876),p(.117*(i+1),.876+.006*(i+1)**2,.25-.017*(i+1)**2),p(.117*i,.876+.006*i*i,.25-.017*i*i));
    }
  }
  // Woven green/ivory checks: two stripes plus their darker overlap, continued down the drape.
  const sage='fabric:#8fa89a', check='fabric:#27594a', ivory='fabric:#f5f3df';
  for (const [x,z,seats] of tables) {
    box(iron,x,0,z,.476,.027,.476); box(iron,x,.027,z,.091,.69,.091); box(ivory,x,.708,z,.802,.042,.802);
    for(let i=0;i<8;i++) {
      const d=.1*i-.375;
      b.floor(sage,x+d,z,.05,.8,.752); b.floor(sage,x,z+d,.8,.05,.753);
      for(let j=0;j<8;j++) b.floor(check,x+d,z+.1*j-.375,.05,.05,.755);
    }
    b.floor(glass,x,z,.805,.805,.759);
    for(let t=0;t<4;t++) {
      const c=cos(t*PI/2), s=sin(t*PI/2);
      const p=(i,j)=>[x+c*(i-8)*.05+s*(.4+j*.008),.754-j*(.051+.047*((i-8)/8)**6),z-s*(i-8)*.05+c*(.4+j*.008)];
      for(let i=0;i<16;i++) for(let j=0;j<2;j++) quad(i%2!==j ? sage : j ? ivory : check,p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1));
    }
    box(black,x,.763,z,.124,.084,.057); box('#e7c888',x,.772,z,.107,.066,.059);
    box(ivory,x,.847,z,.102,.023,.042); b.floor('#454440',x+.179,z-.187,.153,.104,.757);
    for (const i of seats) {
      const t=i*PI/2+.102*sin(x*z+i);
      chair(x+.579*sin(t),z+.579*cos(t),t);
    }
  }
}
