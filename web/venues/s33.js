// Fellini, 19 Sanaei St, off Karim Khan Zand. Historical interior.
export const venue = {
  name: 'Fellini Italian Restaurant', fa: 'رستوران ایتالیایی فلینی',
  photos: [
    'https://seeiran.ir/رستوران-فلینی-تهران/', // 2017/05/221.jpg: silver projector and bar; 222.jpg: red dining wall
    'https://www.bartarinha.ir/بخش-سبک-زندگی-3/255648-تهرانگردی-بهترین-رستوران-ها', // first Fellini photo jdlZGU3NzY5N: wide dining room
  ],
  observed: 'SeeIran identifies Fellini at 19 Sanaei, Tehran; Res2ran listing 543 places it within 6 m of the pin. The Bartarinha Sanaei view looks over a round glass six-top toward a brick pier, antique projectors, tall windows and a stepped monochrome display. SeeIran shows the five-spoke reels, brick print gallery, sunflower bar, red photographer panels and clustered ceiling bulbs.',
  estimated: 'Historical fit-out; Balad now lists Sam Café at this address. Dimensions, joins between views, far seating, window spacing and plain street face with name are inferred. Poster art is abstracted, seasonal tree omitted. The display steps are off the level entrance path.',
  width: 8.8, depth: 9.5, entry: -1.46,
  eye: [-1.05, -8.23, -.235], aim: [-.18, -4.1],
  solids: [
    [0,-9.4,4.4,.1], [-4.3,-4.65,.1,4.65], [4.3,-4.65,.1,4.65],
    [-3.23,-.1,.97,.1], [1.76,-.1,2.44,.1], [-3.26,-.64,.85,.44],
    [1.02,-4.03,.32,.32], [-.13,-4.22,.63,.24], [3.62,-4.53,.28,.66],
    [1.394,-.87,.49,.16], [3.12,-1.89,1.08,.7], [2.16,-3.69,.82,.46],
    [-3.02,-3.85,.89,.89], [2.84,-7.07,.91,.94],
    [.08,-6.35,1.36,.9], [.08,-6.35,.86,1.35],
  ],
};

export function draw(b, sign) {
  const { cos, sin, PI } = Math, tau = PI*2;
  const oak = 'wood:#a06a42', bent = 'wood:#3e241e', black = 'metal:#262225', iron = 'metal:#433f3c';
  const steel = 'metal:#b4a691', brass = 'metal:#bc8653', brick = 'brick:#bf7851', ivory = 'plaster:#e7d4b8';
  const warm = 'glow:#ffdf9f', paper = '#f6e8d2', ink = '#211c20', sides = [-1,1];
  const box = (...args) => b.box(...args);
  const local = (x,z,a) => (u,y,v) => [x+u*cos(a)+v*sin(a), y, z-u*sin(a)+v*cos(a)];
  const panel = (m,p,x,y,z,w,h) => b.quad(m,p(x-w/2,y,z),p(x+w/2,y,z),p(x+w/2,y+h,z),p(x-w/2,y+h,z));

  // Pale timber boards, low white soffits, brick window aprons and returns.
  box('wood:#987454',0,-.12,-4.75,8.8,.115,9.5);
  const boards = ['wood:#cda778','wood:#d1aa80','wood:#cba37d','wood:#d4ad82'];
  for (let i=0;i<44;i++) for (let j=0;j<5;j++) {
    const z = Math.max(-9.5,-j*2.52-(i%3)*.74), end = Math.max(-9.5,z-2.52);
    if (j===0 && z<0) b.floor(boards[i%4],i*.2-4.3,z/2,.199,-z-.002,0);
    if (z>end) b.floor(boards[(i*3+j)%4],i*.2-4.3,(z+end)/2,.199,z-end-.002,0);
  }
  box(ivory,0,2.78,-4.75,8.8,.18,9.5);
  box('plaster:#a22326',0,0,-9.4,8.8,2.78,.2);
  box(ivory,0,2.31,-8.25,8.4,.47,2.1);
  box('plaster:#bfa788',0,2.53,-5.78,8.39,.25,2.84);
  box(bent,0,0,-9.28,8.4,.092,.04);
  for (const s of sides) {
    box(s>0?brick:'plaster:#986e58',4.3*s,0,-4.65,.2,2.78,9.3);
    box(bent,4.187*s,0,-4.75,.026,.09,9.1);
  }
  box(brick,1.02,0,-4.03,.56,2.78,.56);
  box(brick,-3.23,0,-.10,1.94,2.78,.2);
  box(ivory,.97,2.43,-.1,6.46,.35,.2);
  box(brick,1.76,0,-.10,4.88,.45,.2);
  for (const [x,w] of [[-.61,.14],[.75,.32],[2.46,.4],[4.12,.16]]) box(ivory,x,.45,-.1,w,1.98,.2);
  for (const [x,w] of [[.025,1.13],[1.585,1.35],[3.35,1.38]]) {
    for (const s of sides) box(bent,x+s*(w/2-.022),.45,-.117,.044,1.98,.082);
    for (const y of [.45,2.38]) box(bent,x,y,-.12,w,.05,.09);
    box('glass:#c7e1df',x,.50,-.116,w-.088,1.88,.012);
    box(oak,x,.429,-.19,w+.02,.027,.118);
  }
  for (const x of [-2.26,-.66]) box(black,x,0,-.115,.05,2.43,.144);
  sign(-1.46,2.604,.006,1.25,.285,'فلینی','','transparent','#382321',0);
  for (let i=0;i<3;i++) box('stone:#6d766b',-3.26,i*.137,-.64+i*.14,1.7,.137,.88-i*.28);
  for (const x of [-3.88,-2.62]) b.lathe('metal:#998e74',x,-.36,.411,[[.114,0],[.114,.024],[.032,.251],[.065,.284],[0,.284]],10);
  box(black,-4.158,1.35,-1.86,.078,.79,1.95);
  box('glass:#65746b',-4.11,1.383,-1.86,.01,.72,1.88);

  // Small prints hung in uneven columns. Cut-paper profiles in lieu of copied stills.
  function print(x,y,z,a,w,h,bg,fg,pair=false) {
    const p = local(x,z,a);
    box(bent,x,y-h/2,z,a===PI? w:.041,h,a===PI?.041:w);
    panel(bg,p,0,y-h*.46,.023,w*.91,h*.92);
    const crop=(Math.round(w*100)+(y>1.5?2:0))%4;
    if (!pair && crop<2) {
      const tone=crop===0?'#ab7050':'#b8a893', d=w*.28;
      panel(fg,p,0,y,.025,w*.7,h*.359);
      panel(tone,p,.067*w,y+h*.038,.026,d,.242*h);
      panel(ink,p,.119*w,y+.155*h,.027,w*.21,h*.048);
      b.quad(ink,p(-w*.26,y-h*.334,.027),p(w*.28,y-h*.334,.027),p(w*.19,y+h*.006,.027),p(-w*.08,y+h*.057,.027));
      for (let j=0;j<3;j++) panel(fg,p,-w*.16,y-h*(.39-.041*j),.031,w*(.41-.053*j),.015*h);
      return;
    }
    for (const i of (pair?sides:[0])) {
      const u=i*w*.16, d=pair?.30*w:.58*w, v=y+(i===1?.25:.17)*h, f=pair&&i===1?'#777875':fg;
      for (const s of sides) {
        const leg=u+s*d*.215;
        panel(f,p,leg,y-h*.38,.026,d*.374,h*.377);
        panel(ink,p,leg-.035*d,y-h*.39,.027,d*.425,h*.031);
      }
      b.quad(f,p(u-d*.46,y-h*.137,.028),p(u+d*.49,y-h*.116,.028),p(u+d*.4,v,.028),p(u-d*.385,v,.028));
      panel('#b6a48c',p,u,v-.016*h,.03,d*.45,.108*h);
      panel(f,p,u,v+.066*h,.031,d*.72,.024*h);
      panel(f,p,u,v+.088*h,.031,d*.5,.044*h);
      b.quad(paper,p(u-d*.2,v,.032),p(u+.15*d,v,.032),p(u,v-h*.126,.032),p(u,v-h*.126,.032));
      panel(ink,p,u,v-.032*h,.033,d*.197,.018*h);
      if (pair) {
        panel(ink,p,u-.048*d,v+.026*h,.034,d*.36,.01*h);
        b.quad(f,p(u-.36*d,v,.035),p(u-.28*d,v-.08,.035),p(u-.56*d,v-.29,.035),p(u-.84*d,v-.25,.035));
      }
    }
    if (!pair) panel(fg,p,-w*.16,y-h*.39,.031,w*.46,.022*h);
  }
  print(-3.26,1.365,-.224,PI,1.1,1.74,'#dddcd0','#292b2c',true);
  for (const y of [1.13,1.78]) {
    print(1.02,y,-4.335,PI,.32,.51,'#dfba87','#633934');
    print(.716,y,-4.03,-PI/2,.32,.51,'#9b6150',ink);
  }
  const colors = ['#181920','#cb4d33','#ab926b','#374254','#e3cda9'];
  for (const [z,y,w,h,k] of [
    [-5.64,1.45,.42,.49,4],[-5.64,1.96,.4,.36,0],[-4.86,1.42,.84,.84,2],
    [-3.8,1.26,.66,.97,0],[-3.97,1.98,.23,.27,3],[-3.62,1.98,.36,.29,0],
    [-3.22,2.02,.23,.38,4],[-3.22,1.55,.29,.37,3],[-3.22,1.12,.24,.21,0],
    [-2.82,1.82,.33,.57,0],[-2.85,1.35,.22,.24,4],[-2.75,.93,.35,.44,1],
    [-2.45,1.99,.23,.39,2],[-2.19,1.41,.32,.6,1],[-2.11,2.03,.32,.4,4],
    [-1.66,1.97,.45,.46,4],[-1.71,1.52,.32,.36,3],[-1.62,1.06,.39,.39,0]
  ]) print(4.177,y,z,-PI/2,w,h,colors[k],k>2?ink:'#d9b685');

  // Three dark photomontage panels, a crowd of cameras and flashes against the red.
  for (const x of [-2.58,0,2.58]) {
    box('#331e1e',x,.23,-9.27,2.45,1.89,.06);
    for (let j=0;j<12;j++) {
      const r=Math.floor(j/4), seed=x+j*7, u=x-.88+(j%4)*.58+.077*cos(seed), y=1.815-.514*r+.112*sin(seed*2.7);
      const angle=.29*sin(seed*4), z=-9.236+(2*r+j%2)*.015;
      const p=(a,h,v)=>[u+a*cos(angle)-(h-y)*sin(angle),y+a*sin(angle)+(h-y)*cos(angle),z+v];
      const skin=['#a45e40','#783f31','#b78a64'][j%3];
      b.quad(j%2?ink:'#39282a',p(-.286,y-.4,0),p(.285,y-.4,0),p(.19,y-.089,0),p(-.218,y-.104,0));
      panel(skin,p,0,y-.11,.002,.193,.211);
      panel('#191416',p,-.012,y+.051,.004,.26,.071);
      const h=y-.108+.112*cos(seed*1.6), u0=.073*sin(seed*3);
      panel('#151214',p,u0,h-.09,.006,.31,.152);
      panel(skin,p,u0-.155,h-.114,.008,.077,.11);
      panel(skin,p,u0+.13,h-.086,.008,.067,.083);
      b.rod('#987664',p(u0,h,.006),p(u0,h,.009),.083,.083,8);
      b.rod(ink,p(u0,h,.009),p(u0,h,.011),.072,.072,7);
      panel('#cdb697',p,u0-.03,h+.016,.012,.021,.022);
      panel(j%3?'#ac8666':paper,p,u0+.112,h+.053,.013,.067,.042);
    }
  }

  // Centre projector: cast pedestal, arc lamp with vent stack, two metal magazines.
  box(iron,-.12,0,-4.22,.65,.056,.43);
  b.lathe(black,-.12,-4.22,.056,[[.274,0],[.17,.16],[.096,.48],[.09,.92],[.19,.99]],12,.75);
  box(iron,-.12,1.035,-4.22,.95,.093,.31);
  box(black,-.35,1.128,-4.22,.48,.365,.36);
  b.lathe(iron,-.35,-4.22,1.491,[[.31,0],[.077,.177],[.05,.226],[.085,.242],[.03,.31],[0,.32]],8,.71);
  box(iron,.108,1.11,-4.22,.281,.432,.242);
  b.rod(black,[-.17,1.31,-4.22],[.447,1.31,-4.22],.113,.069,12);
  b.rod(brass,[.38,1.31,-4.22],[.462,1.31,-4.22],.078,.078,10);
  for(const s of sides) {
    box(brass,-.35,1.278,-4.22+s*.181,.144,.069,.009);
    for(let i=0;i<5;i++) box(black,-.4+i*.025,1.283,-4.22+s*.187,.014,.059,.006);
    box(steel,.108,1.142,-4.22+s*.122,.19,.317,.011);
    for(const j of [0,1,2]) {
      const h=1.192+j*.105;
      b.rod(iron,[.113,h,-4.22+s*.123],[.113,h,-4.22+s*.16],.043,.044,9);
      b.rod(brass,[.113,h,-4.22+s*.16],[.113,h,-4.22+s*.178],.02,.022,7);
    }
    b.rod(iron,[.28,1.22,-4.22+s*.09],[.304,1.54,-4.22+s*.09],.014,.011,5);
    const y=1.29+s*.665, m=s>0?'metal:#8d6a4b':black;
    b.rod(iron,[.13,1.32,-4.22],[.213,y,-4.22],.037,.044,6);
    b.rod(m,[.213,y,-4.32],[.213,y,-4.12],.294,.294,26);
    for (const d of sides) {
      const end=(r,t,e,k)=>b.rod(k,[.213,y,-4.22+d*t],[.213,y,-4.22+d*e],r,r,22);
      end(.303,.088,.103,steel); end(.289,.103,.119,m); end(.053,.119,.133,brass);
      for(let i=0;i<5;i++) {
        const u=.213+.245*sin(i*tau/5), h=y+.245*cos(i*tau/5);
        b.rod(iron,[u,h,-4.22+d*.119],[u,h,-4.22+d*.124],.009,.009,5);
      }
    }
  }
  // Open reels on the silver machine and the smaller skeletal projector by the window.
  function reel(p,x,y,r,n) {
    const thick=n===5?.026:.01, pt=(a,d,v)=>p(x+d*cos(a),y+d*sin(a),v);
    for(let i=0;i<24;i++) {
      const a=i*tau/24,c=a+tau/24;
      for (const s of sides) b.quad(steel,pt(a,r,s*thick),pt(c,r,s*thick),pt(c,r-thick,s*thick),pt(a,r-thick,s*thick));
      b.quad(iron,pt(a,r,-thick),pt(c,r,-thick),pt(c,r,thick),pt(a,r,thick));
    }
    for(let i=0;i<n;i++) b.rod(steel,p(x,y,0),pt(.05+i*tau/n,r-.006,0),1.3*thick,thick,5);
    b.rod(brass,p(x,y,-.047),p(x,y,.047),r*.164,r*.164,10);
  }
  box(iron,3.62,0,-4.53,.42,.05,.57);
  b.lathe(steel,3.62,-4.53,.05,[[.224,0],[.105,.18],[.079,.8],[.172,.921]],8);
  box(iron,3.62,.965,-4.57,.344,.12,1.09);
  const silver = local(3.62,-4.53,-PI/2);
  for (const y of [.548,1.927]) {
    b.rod(iron,silver(.16,1.26,-.105),silver(.224,y,-.105),.037,.032,5);
    b.rod(iron,silver(.224,y,-.14),silver(.224,y,.074),.027,.023,7);
    reel(silver,.224,y,.31,5);
  }
  for (const [a,c,r,t,m] of [[-.637,-.533,.134,.236,iron],[-.533,-.14,.236,.236,steel],[-.14,-.066,.242,.132,iron],[-.066,.06,.133,.105,steel],[.28,.556,.08,.105,black]])
    b.rod(m,silver(a,1.314,0),silver(c,1.314,0),r,t,16);
  for (const u of [-.51,-.17]) b.rod(brass,silver(u,1.314,0),silver(u+.018,1.314,0),.243,.243,16);
  box(steel,3.62,1.085,-4.348,.238,.49,.282);
  box(black,3.383,1.29,-4.86,.023,.084,.144);
  box(iron,3.62,1.54,-4.87,.174,.075,.32);
  for(const y of [1.21,1.435]) b.rod(brass,silver(.178,y,0),silver(.178,y,.16),.055,.046,9);
  b.disc(iron,1.17,-.87,0,.156,.132,.034,10);
  b.rod(steel,[1.17,.03,-.87],[1.17,1.271,-.87],.052,.024);
  box('metal:#918367',1.17,1.14,-.87,.33,.29,.17);
  b.rod(black,[.94,1.31,-.87],[1.591,1.414,-.87],.035,.021);
  reel(local(1.17,-.87,PI),-.457,1.416,.24,10);

  // Bowed bentwood backs with an open strip below, splayed legs and round seats.
  function chair(x,z,a,h=.456) {
    const p=local(x,z,a), high=h>.6;
    for(const i of sides) for(const j of sides) b.rod(bent,p(i*.164,0,j*.171),p(i*.134,h-.03,j*.13),.017,.026,4);
    b.lathe(bent,x,z,h,[[0,-.068],[.201,-.068],[.215,-.04],[.216,0],[0,0]],12);
    if (high) for(const i of sides) b.rod(bent,p(-.15,.22,.16*i),p(.15,.22,.16*i),.015,.015,4);
    for(const i of sides) b.rod(bent,p(i*.155,h-.05,.13),p(i*.187,h+.151,.155),.022,.02,4);
    const back=(u,v,t)=>p((.222+t+v*.035)*sin(u),h+.088+v*(high?.207:.324),(.218+v*.046+t)*cos(u)+.034);
    for(let i=0;i<6;i++) {
      const u=i*.36-1.08, v=u+.36;
      for(const d of [0,.019]) b.quad(bent,back(u,0,d),back(v,0,d),back(v,1,d),back(u,1,d));
      b.quad(oak,back(u,1,0),back(u,1,.019),back(v,1,.019),back(v,1,0));
    }
    for (const u of [-1.08,1.08]) b.quad(bent,back(u,0,0),back(u,0,.019),back(u,1,.019),back(u,1,0));
  }
  function setting(x,z,a,r) {
    const p=local(x,z,a), [u,,v]=p(0,0,r-.177), [cx,,cz]=p(0,0,r+.119);
    chair(cx,cz,a);
    b.lathe(paper,u,v,.766,[[0,0],[.081,.002],[.117,.018],[.121,.025],[.114,.026],[.085,.013],[0,.012]],r>.9?18:12);
    const offset=r<.45?.046:0;
    const flat=(k,x,z,y,w,d)=>b.quad(k,p(x,y,z-offset),p(x+w,y,z-offset),p(x+w,y,z+d-offset),p(x,y,z+d-offset));
    flat('fabric:#f0d7b8',.137,r-.27,.77,.128,.21);
    for(const k of [.175,.22]) flat(steel,k,r-.244,.773,.012,.171);
    for(let i=0;i<4;i++) flat(steel,.166+i*.009,r-.259,.774,.005,.041);
    flat(steel,.216,r-.259,.774,.021,.081);
    if(r>.9) for(const t of [.181,.226]) b.rod(steel,p(t,.776,r-.181),p(t,.776,r-.069),.004,.008,6);
  }
  function cruet(x,z) {
    for(const s of sides) b.lathe('#f1debe',x+s*.031,z,.766,[[.024,0],[.029,.05],[.018,.072],[0,.076]],7);
    b.lathe(paper,x,z-.069,.766,[[.039,0],[.04,.046],[.015,.142],[.021,.151]],8);
    for(const i of [-1,0,1]) b.rod(brass,[x,.905,z-.069],[x+.043*i,1.029-.021*i*i,z-.07],.002,.005,4);
  }
  // Six covers around a glass disc with metalwork visible through its green edge.
  b.lathe(iron,.08,-6.35,0,[[.44,0],[.44,.04],[.15,.135],[.13,.572],[.31,.683]],18);
  b.lathe(brass,.08,-6.35,.677,[[.31,0],[.307,.019],[.123,.042],[.1,.053],[0,.053]],18);
  b.lathe(brass,.08,-6.35,.65,[[.914,0],[.943,.01],[.943,.081],[.909,.081]],36);
  for(let i=0;i<6;i++) {
    const a=PI*i/3+.21, p=local(.08,-6.35,a);
    b.rod(steel,p(0,.633,.118),p(0,.706,.926),.032,.024,6);
    b.rod(brass,p(.136,.686,.263),p(.33,.706,.856),.012,.025,5);
    setting(.08,-6.35,a,.955);
  }
  b.disc('glass:#82aea7',.08,-6.35,.732,.973,.973,.034,40);
  cruet(.08,-6.35);
  for (const [x,z,r,d] of [[-3.02,-3.85,.47,.47],[2.84,-7.07,.458,.933],[2.16,-3.69,.41,0]]) {
    for (const s of (d>.5?sides:[0])) {
      box(black,x,0,z+s*.484,.47,.029,.46); box(iron,x,.029,z+s*.484,.096,.68,.096);
    }
    if (d) box(bent,x,.705,z,2*r,.061,2*d);
    else b.disc(bent,x,z,.705,r,r,.061,22);
    for(const s of sides) {
      for(const j of (d>.5?[-1,0,1]:[0])) setting(x,z+j*.583,s*PI/2,r);
      if (d===r) setting(x,z,s===1?0:PI,d);
    }
    cruet(x,z);
  }
  // Tall slab bar, stools and a flared vase of dark-centred sunflowers.
  box(oak,3.17,.002,-1.596,1.89,1.044,.48);
  box('wood:#be8253',3.12,1.046,-1.596,2.15,.117,.78);
  for(const x of [2.428,3.115,3.802]) chair(x,-2.208,PI,.778);
  b.lathe('glass:#abbab0',3.34,-1.65,1.163,[[.072,0],[.108,.178],[.065,.322],[.094,.391]],12);
  for(let i=0;i<7;i++) {
    const x=3.34+.166*cos(i*2.63), z=-1.65+.137*sin(i*2.63), y=1.71+.09*cos(i*3);
    b.rod('#556033',[3.34,1.19,-1.65],[x,y,z],.005,.004,4);
    const p=local(x,z,-2.39+i*.24), petal=(a,r)=>p(r*cos(a),y+r*sin(a),0);
    for(let j=0;j<12;j++) {
      const a=j*tau/12;
      b.quad(i%2?'#e99329':'#ffb439',petal(a-.3,.026),petal(a-.1,.087),petal(a+.11,.084),petal(a+.29,.026));
    }
    b.rod('#54281b',p(0,y,-.018),p(0,y,.018),.038,.036,10);
  }

  // Low three-bulb clusters and suspended black theatre spots.
  b.rod(black,[-.39,2.48,-1.1],[-.39,2.78,-1.1],.008);
  b.lathe(steel,-.39,-1.1,2.21,[[.152,0],[.145,.147],[.112,.214],[.035,.243],[.025,.281],[0,.281]],14);
  b.disc(warm,-.39,-1.1,2.197,.141,.141,.014,14);
  for (const x of [-3.2,-1.03,1.19,3.28]) for (const [z,h] of [[-8.5,2.31],[-6.67,2.53],[-4.91,2.53],[-2.71,2.78]]) {
    b.lathe(iron,x,z,h-.095,[[.094,0],[.036,.061],[.066,.09],[.066,.095]],7);
    for(let i=0;i<3;i++) b.lathe(warm,x+.052*cos(i*tau/3),z+.052*sin(i*tau/3),h-.148,[[0,0],[.036,.023],[.026,.061],[0,.073]],6);
  }
  for(const z of [-3.47,-2.39]) {
    for(const s of sides) box(black,3.436,2.51,z+s*.126,.023,.27,.017);
    b.rod(black,[3.357,2.615,z],[3.651,2.301,z],.11,.128,12);
    b.rod(warm,[3.651,2.301,z],[3.66,2.292,z],.094,.096,12);
    for(const s of sides) b.quad(black,[3.563,2.211,z+s*.09],[3.74,2.388,z+s*.09],[3.896,2.28,z+s*.166],[3.682,2.066,z+s*.166]);
  }
}
