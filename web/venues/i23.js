// Kalantari, no. 52. Dimensions relative to the pair of wooden doors.
const sides = [-1, 1], pi = Math.PI;
const arches = [-4.25, -10.25];
const tables = [[-1.86,-3,1.76], [2.19,-3.15,1.12],
  ...sides.flatMap(s => [-5.47,-7.25,-9.03,-11.57].map(z => [1.86*s,z,1.76]))];
export const venue = {
  name: 'Dizi Sara', fa: 'دیزی سرا',
  photos: [
    'https://balad.ir/p/3mqyEeINQYGJWM/gallery', // 821657–61, 699326, 858212, 858214–15, 858221–25; address card 821656
    'https://balad.ir/p/2vauW3Qhrdl7BA/gallery', // 896943–45, 896947–48, 368369–71, 1112826, 1112828
  ],
  observed: 'Dizi Sara at the pin; both galleries show the same دیزی tile panel and ۵۲ plaque, matching the Kalantari St, Iranshahr address on the card. Ochre brick, red scalloped awning under blue sheet metal, offset turquoise doors and diagonal lattice, star pavement. Cream arches with tiled tray ledges, diagonal stone flags, paintings, tiled dado, lantern, fans, striped cloths, shaped bench ends and twin fanlights.',
  estimated: 'Scaled from door and tile courses. Both leaves opened and clearance widened, step and entrance stairs flattened. Rug pulled inside the lot; pavement outside lot omitted. Three rooms compressed along one axis; side rooms omitted. Fountain and ewer shelf placement, table spacing and upper storey depths inferred. Painted scenes, ceramics and floral ornament abstracted.',
  width: 6, depth: 13, entry: 1.23, eye: [-1.66,3.8,.075], aim: [.32,0],
  solids: [[0,-12.9,3,.1],[-1.22,-.4,1.78,.4],[2.52,-.4,.48,.4],
    [.56,-1.13,.07,.39],[1.94,-1.13,.12,.39],[-2.26,-1.37,.54,.56],
    ...sides.flatMap(s => [[2.91*s,-6.8,.09,6.1],...arches.map(z => [1.91*s,z,1.09,.31])]),
    ...tables.map(([x,z,w]) => [x,z,w/2,.77])],
};

export function draw(b, sign) {
  const B = b.box.bind(b), Q = b.quad.bind(b), R = b.rod.bind(b), L = b.lathe.bind(b);
  const {sin,cos} = Math, cream='plaster:#ffedc9', bone='#ffefd7', brass='metal:#a47840', gold='#ebbb54',
    brick='brick:#d7a977', sill='stone:#e4d3b9', blue='metal:#257393', cyan='wood:#29a1bf', sea='wood:#08617b',
    green='tile:#176369', oak='wood:#94532f', dark='wood:#4d2d20', glow='glow:#fff0bd';
  const face = (k,x,y,z,w,h) => Q(k,[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]);
  function round(k,x,y,z,r,n=10) {
    const p = i => [x+r*cos(2*pi*i/n),y+r*sin(2*pi*i/n),z];
    for(let i=1;i<n-1;i+=2) Q(k,p(0),p(i),p(i+1),p(Math.min(i+2,n-1)));
  }
  const diamond = (k,x,y,z,r,h=r) => Q(k,[x-r,y,z],[x,y-h,z],[x+r,y,z],[x,y+h,z]);
  B('stone:#d8c4a4',0,-.17,-6.5,6,.17,13);
  B(cream,0,0,-12.9,6,3.36,.2);
  B(green,0,0,-12.89,5.64,1.04,.22);
  for(const s of sides) {
    B(cream,s*2.91,0,-6.8,.18,3.36,12);
    B(green,s*2.9,0,-6.8,.2,1.04,12);
    B('#f0d9b7',s*2.89,1.04,-6.8,.21,.03,12);
  }
  B(cream,0,3.36,-6.8,6,.42,12.4);
  // The left pier carries two exposed utility risers; tiny stepped blue tile insets on both sides.
  B(brick,-2.04,0,-.5,1.92,3.78,.6); B(brick,2.52,0,-.5,.96,3.78,.6);
  B('brick:#e0bb86',-.27,0,-.615,1.62,2.54,.37);
  B(brick,.48,2.54,-.5,3.12,.82,.6);
  B('brick:#295672',1.29,2.14,-.7,1.5,.4,.2);
  B(blue,.48,2.46,-.39,3.12,.08,.54);
  sign(1.29,2.309,-.587,.99,.314,'خوش آمدید','','transparent','#ffdc97',0);
  for(const [x,w,c] of [[-2.04,1.92,-2.42],[2.52,.96,2.59]]) {
    B(sill,x,0,-.185,w,.132,.068);
    for(let i=0;i<4;i++) {
      const a=[.35,.35,.23,.099][i], h=i<2?.172:.073;
      face('#f2e7cb',c,[1.4,1.576,1.703,1.778][i],-.19,a+.02,h+.014);
      face('#246c98',c,[1.4,1.576,1.703,1.778][i],-.18,a,h-.006);
    }
    face(bone,c,1.54,-.174,.012,.45); B(brick,c,1.21,-.174,.4,.105,.052);
  }
  for(const x of [-1.53,-1.22]) {
    R(blue,[x,0,-.12],[x,2.64,-.12],.028);
    R(blue,[x,2.64,-.12],[x===-1.53?-3:-1.53,2.64,-.12],.026);
    for(const y of [.42,1.15,2]) b.disc(blue,x,-.12,y,.04,.04,.06,8);
  }
  B('#c5ad83',-1.58,2.07,-.12,.36,.41,.13); B('#8f876f',-1.58,2.18,-.045,.22,.11,.025);
  round('#b3b0a7',-1.165,1.97,-.052,.14,16); round('#777e80',-1.165,1.97,-.045,.097);
  face('#f1ece0',2.24,2.25,-.183,.245,.21); face('#153c80',2.24,2.28,-.176,.227,.135);
  sign(2.24,2.28,-.165,.2,.13,'۵۲','','transparent',bone,0);
  B(sill,.48,.001,-.39,3.1,.015,.69);
  for(const [w,h,k,j] of [[1.38,.54,'#742b39',0],[1.32,.48,'#29224c',1],[1.21,.38,'#b07563',2],[1.18,.34,'#442343',3]])
    b.floor(k,1.23,-.33,w,h,.018+j*.002);
  for(let i=-5;i<=5;i++) for(const s of sides) b.floor(i%2?'#b38969':'#ac5552',1.23+i*.109,-.33+s*.211,.046,.032,.023);
  // Two lattice sashes, central ivory slip and bronze rosette fasteners.
  for(const x of [-1.051,2.011]) B(blue,x,.018,-.313,.055,2.49,.222);
  for(const y of [.99,2.18]) B(brick,-.35,y,-.365,1.075,.115,.15);
  B(cyan,-.35,1.105,-.386,.973,1.075,.096); B(blue,-.35,2.13,-.342,1.05,.05,.106);
  B(bone,-.35,1.107,-.318,.036,1.023,.04);
  for(const s of sides) {
    const x=-.35+s*.24;
    face('#092c38',x,1.64,-.334,.333,.77);
    for(const d of sides) for(let j=-3;j<=8;j++) {
      const a=Math.max(0,-j)*.093,c=Math.min(.33,.77-j*.093);
      R(cyan,[x+d*(a-.165),1.255+j*.093+a,-.317],[x+d*(c-.165),1.255+j*.093+c,-.317],.018,.018,5);
    }
    for(const y of [1.2,2.076]) { round('#5c3c28',-.35+s*.409,y,-.305,.058); round(brass,-.35+s*.409,y,-.3,.033); }
  }
  for(const s of sides) R(brass,[.391+s*.099,1.74,-.326],[.391,1.84,-.35],.004);
  B('#be1832',.391,1.514,-.342,.269,.207,.029); face(bone,.391,1.617,-.323,.252,.189);
  sign(.391,1.617,-.316,.239,.176,'باز','','#c71832','#fff9ec',0);
  // Inward-swept leaves. Each field is four sloping faces inside a second moulding.
  for(const s of sides) {
    const a=s>0?.21:0, c=Math.sqrt(1-a*a);
    const p=(u,y,v)=>[1.29+s*(.73-a*u-c*v),y,-.747-c*u+a*v];
    const panel=(k,u,y,w,h,t)=>Q(k,p(u-w/2,y,t),p(u+w/2,y,t),p(u+w/2,y+h,t),p(u-w/2,y+h,t));
    for(const v of [-.033,.033]) panel(sea,.365,.035,.73,2.1,v);
    for(const u of [0,.73]) Q(sea,p(u,.035,-.033),p(u,.035,.033),p(u,2.135,.033),p(u,2.135,-.033));
    for(const [y,h] of [[.155,.35],[.62,.955],[1.704,.35]]) {
      panel(bone,.35,y,.45,h,.04); panel('#104b60',.35,y+.048,.348,h-.096,.044);
      const corners=[[.194,y+.057],[.506,y+.057],[.506,y+h-.057],[.194,y+h-.057]];
      for(let j=0;j<4;j++) {
        const [u,v]=corners[j], [w,t]=corners[(j+1)%4];
        Q(['#147c98','#279bb1','#318da3','#106989'][j],p(u,v,.045),p(w,t,.045),p(.35+(w-.35)*.08,y+h/2,.072),p(.35+(u-.35)*.08,y+h/2,.072));
      }
    }
    if(s<0) panel(bone,.693,.036,.066,2.096,.051);
    for(const y of [.56,1.64]) b.ball(brass,...p(.095,y,.049),.033,.051,.051,6);
    R(brass,p(.629,1.526,.06),p(.629,1.647,.08),.018);
  }

  // Projecting tile box. Pierced green cheeks, gold-edged lobes, flower sprays.
  B(blue,.48,2.54,-.218,3.64,1.131,.817);
  B('stone:#78a29a',.48,2.665,.193,3.52,.887,.031);
  for(const y of [2.567,3.546]) B(brick,.48,y,.223,3.56,.124,.116);
  for(const s of sides) for(let i=0;i<3;i++) for(let j=0;j<8;j++)
    round('#284847',.48+s*(1.404+.121*i),2.742+j*.098,.212,j%2?.027:.048,8);
  face('#6589ad',.48,3.114,.219,2.747,.84);
  face(gold,.48,3.114,.225,2.59,.719); face('#6793b9',.48,3.114,.229,2.556,.68);
  for(const s of sides) {
    const lobe=[[0,.349],[.48,.349],[.556,.328],[.625,.271],[.705,.26],[.764,.216],[.779,.157],[.82,.149],[.89,.063],[.975,.001]];
    for(const [k,off,z] of [[gold,.016,.234],['#151048',0,.239]]) for(let i=1;i<lobe.length;i++) {
      const [a,u]=lobe[i-1],[c,v]=lobe[i], f=(t,h)=>[.48+s*t,3.114+h,z];
      Q(k,f(a,-u-off),f(c,-v-off),f(c,v+off),f(a,u+off));
    }
    for(const d of sides) for(let j=0;j<6;j++) {
      const x=.48+s*(.69+j*.106),y=3.114+d*[.30,.255,.22,.1,.248,.197][j];
      diamond('#204939',x-.04*s,y,.244,.065,.016);
      round(j%2?'#982041':'#342060',x,y,.247,.043,8); diamond(gold,x,y,.25,.016);
    }
    diamond(gold,.48+s*1.1,3.114,.246,.171,.112); diamond('#281446',.48+s*1.1,3.114,.249,.14,.088);
    diamond('#ba3e39',.48+s*1.142,3.114,.252,.055);
  }
  // Hand-shaped white brush strokes of دیزی on the eleven-by-three tile field.
  function stroke(edges) {
    const p=(x,y)=>[.48+x*.01,3.114+y*.01,.254];
    for(let i=1;i<edges.length;i++) {
      const [a,u,c,v]=edges[i-1],[d,h,e,j]=edges[i];
      Q('#fff6ec',p(a,u),p(d,h),p(e,j),p(c,v));
    }
  }
  stroke([[47,16,47.5,15],[46,10,51,10],[46,5,58,7],[47,3,56,4],[53,-1,60,1],[59,-6,63,-4],[58,-8,63,-8],[51,-13,61,-13],[45,-17,55,-19],[39,-19,47,-25],[35,-19,40,-27],[33,-16,34,-26],[32.5,-11,31,-22],[33,-4,30.5,-14],[33,-3,32,-4]]);
  stroke([[-19,-7,-18,-7],[-20,-20,-18,-16],[-19,-28,-16,-21],[-15,-32,-12,-23],[-9,-31,-7,-22],[0,-25,0,-18],[6,-17,5,-14],[9,-9,6,-11],[8,-6,5,-7]]);
  stroke([[4,10,4.5,10],[1,4,8,2],[3,-2,10,1],[5,-7,12,1],[11,-7,15,1],[16,-6,17,3],[20,-2,17,7],[22,4,18,10],[21,10,19,14]]);
  stroke([[-25,12,-23,18],[-28,13,-24,20],[-33,12,-30,20],[-38,10,-36,18],[-43,5,-42,13],[-44,3,-46,7],[-41,2,-47,2],[-34,2,-47,-3],[-30,0,-44,-6],[-30,-5,-34,-7],[-31,-11,-35,-10],[-36,-17,-43,-15],[-44,-23,-51,-18],[-52,-26,-55,-18],[-59,-26,-60,-17],[-64,-23,-63,-13],[-67,-17,-65,-7],[-68,-9,-65,2],[-67,1,-65,7],[-65.5,7,-65,8]]);
  for(const [x,y] of [[0,21],[9,-24],[19,-23]]) diamond('#fff6ec',.48+x*.01,3.114+y*.01,.255,.057,.051);
  for(let i=-5;i<=5;i++) face('#766991',.48+i*.233,3.114,.257,.003,.68);
  for(const s of sides) face('#766991',.48,3.114+s*.114,.257,2.55,.003);

  // Scalloped canvas under the shallow blue metal hood.
  Q('fabric:#a24a4e',[-1.6,3.86,-.1],[2.98,3.86,-.1],[2.98,3.51,1.12],[-1.6,3.51,1.12]);
  Q(blue,[-1.6,3.95,-.1],[2.98,3.95,-.1],[2.98,3.827,.52],[-1.6,3.827,.52]);
  for(let i=0;i<30;i++) {
    const x=-1.6+(i+.5)*4.58/30, p=(j,h)=>[x+j*.0191,h,1.12];
    R(blue,[x,3.95,-.1],[x,3.827,.52],.018);
    for(let j=-4;j<4;j++) {
      const y=t=>3.319-.057*Math.sqrt(1-t*t/16);
      Q('fabric:#994447',p(j,3.512),p(j+1,3.512),p(j+1,y(j+1)),p(j,y(j)));
    }
  }
  B('#282329',-1.68,3.44,.45,.147,.77,1.33);
  sign(-1.76,3.82,.45,1.22,.63,'دیزی','','#251f25','#ee3339',-pi/2);
  for(const x of [-1.064,2.076]) {
    R('#625340',[x,3.45,.22],[x,3.42,.65],.017);
    L('#a6957b',x,.65,3.287,[[.15,0],[.056,.087],[.019,.15]],12);
    b.ball(glow,x,3.285,.65,.056,.069,.056,8);
  }
  R('#412a24',[.48,2.55,-.075],[.48,2.393,-.075],.018);
  L(glow,.48,-.075,2.282,[[0,0],[.051,.023],[.051,.104],[.023,.142]],10);

  // Pale upper floors: four blue lights on each of the first two, three white above.
  const white='stone:#dbd8cb';
  B(white,0,3.78,-6.6,6,8.35,12.8);
  B(white,-2.25,3.36,-.354,1.5,9,.382);
  B('#495863',-2.52,3.75,-.126,.95,8.31,.1);
  for(let i=0;i<24;i++) B(blue,-2.52,3.77+i*.356,-.061,.956,.022,.03);
  for(const x of [-2.89,-2.48,-2.08]) B(blue,x,3.75,-.058,.026,8.31,.03);
  for(let j=0;j<3;j++) {
    const y=4.78+j*2.74,n=j===2?3:4,k=j===2?white:'metal:#4985a9';
    B(k,.64,y,-.156,2.32,1.37,.108);
    for(let i=0;i<n;i++) face(i===1?'#383c41':'#566677',.64+(i-(n-1)/2)*2.29/n,y+.686,-.095,2.29/n-.087,1.229);
    for(const dy of [-.045,1.45]) B(white,.64,y+dy,-.139,2.52,.053,.262);
  }
  B('#cdc9bf',.162,4.051,.015,.96,.617,.441);
  for(const x of [-.21,.53]) B('#625344',x,3.995,.018,.048,.057,.52);
  for(const [r,k,z] of [[.263,'#817970',.24],[.24,'#48403c',.248],[.077,'#bbb3a9',.256]]) round(k,.034,4.361,z,r,22);
  for(let i=0;i<16;i++) {
    const t=i*pi/8, p=r=>[.034+cos(t)*r,4.361+sin(t)*r,.251];
    R('#afa69e',p(.072),p(.242),.005,.005,4);
  }

  // Long diagonally laid stone flags and the double border in the entry.
  for(const [a,step] of [[-.61,.59],[1/.61,2.38]]) for(let l=-17;l<5;l+=step) {
    const u=(-12.8-l)/a,v=(-.82-l)/a;
    const left=Math.max(-2.81,Math.min(u,v)),right=Math.min(2.81,Math.max(u,v));
    const p=(x,d)=>[x,.002,l+x*a+d];
    if(right>left) Q('#9c8260',p(left,0),p(left,.009),p(right,.009),p(right,0));
  }
  for(const [x,w] of [[-1.23,3.49],[2.51,.956]]) {
    B(green,x,0,-.811,w,1.04,.022);
    B(cream,x,1.04,-.808,w,2.32,.016);
  }
  B(cream,1.29,2.14,-.806,1.548,1.22,.012);
  for(const s of sides) b.floor('#a6845c',2.57*s,-6.8,.015,11.97,.003);

  // Miniature narrative panels. The little robe, face and headdress shapes are
  // built in the picture plane; tilt the whole arrangement onto either long wall.
  function picture(x,y,z,w,h,side=0,facing=1) {
    const p=(u,v,d)=>[x+(side?-side*d:u*w),y+v*h,z+(side?u*w:d*facing)];
    const panel=(k,u,v,a,c,d)=>Q(k,p(u-a,v,d),p(u+a,v,d),p(u+a,v+c,d),p(u-a,v+c,d));
    const seed=8*x+7*z+y,n=Math.max(2,Math.round((3.45+1.24*sin(seed))*w/h));
    B(dark,x,y-h/2,z,side?.029:w,h,side?w:.029);
    panel('fabric:#85502c',0,-.469,.483,.938,.019);
    panel(sin(seed)>.1?'#656046':'#bc9156',0,-.23,.449,.665,.022);
    for(let i=0;i<n;i++) {
      const u=(i+.5)*.84/n-.42,v=-.32+.104*cos(i*4+seed),r=.305/n;
      const k=['#973c25','#c7964f','#342f29','#2e5650','#a55725'][Math.floor(4.99*Math.abs(sin(seed+i)))];
      const t=cos(i+seed),a=.39+.103*t;
      Q(k,p(u-r,v,.025),p(u+r,v,.025),p(u+(.6+.42*t)*r,v+a-.033,.025),p(u+(-.65+.42*t)*r,v+a,.025));
      panel('#d69864',u+.42*r*t,v+a-.02,r*.48,.12,.028);
      panel(i%2?'#e1c184':'#392223',u+.42*r*t,v+a+.09,r*.76,.066,.029);
      Q('#e5b973',p(u-r,v+.18,.03),p(u+r,v+.08,.03),p(u+r,v+.11,.03),p(u-r,v+.22,.03));
    }
  }
  for(const s of sides) {
    for(const [z,w] of [[-2.27,1.93],[-5.47,1.61],[-7.43,2.1],[-9.35,1.46],[-11.57,1.65]]) {
      picture(s*2.801,2.755,z,w,1.027,s);
      picture(s*2.801,1.618,z-.155,w*.56,.639,s);
    }
    for(const z of [-1.46,-5.99,-8.97,-11.01]) {
      L(cream,s*2.755,z,1.886,[[.048,0],[.176,.108],[.23,.298]],10);
      b.disc(glow,s*2.752,z,2.18,.215,.215,.026,10);
    }
  }
  // Paired deep arch reveals with low marble tray-rests projecting into each arch.
  for(const z of arches) {
    for(let i=0;i<24;i++) {
      const p=(j,d,top=false)=>[1.4*cos(j*pi/24),top?3.36:1.393+1.246*sin(j*pi/24),z+d];
      for(const s of sides) Q(cream,p(i,.2*s),p(i+1,.2*s),p(i+1,.2*s,true),p(i,.2*s,true));
      Q('plaster:#e7ccaa',p(i,.2),p(i+1,.2),p(i+1,-.2),p(i,-.2));
    }
    for(const s of sides) {
      B(cream,s*2.11,0,z,1.42,3.36,.4);
      B(green,s*2.11,0,z,1.44,1.04,.438);
      B(green,s*1.12,0,z,.56,.864,.56);
      B(sill,s*1.12,.864,z,.61,.038,.61);
      if(s===-1) L('metal:#c8aa77',-1.12,z,.903,[[0,0],[.195,0],[.218,.023],[.206,.031]],18);
      for(const f of sides) {
        picture(s*2.147,2.873,z+f*.211,1.177,.813,0,f);
        picture(s*2.11,1.517,z+f*.211,.764,.46,0,f);
        L(cream,s*2.344,z+.215*f,1.918,[[.048,0],[.187,.09],[.241,.302]],10,.74);
        b.disc(glow,s*2.344,z+.218*f,2.217,.226,.166,.024,10);
        diamond(brass,s*1.077,2.88,z+.218*f,.153,.171);
        diamond('#b2c7ca',s*1.077,2.88,z+.224*f,.119,.122);
        for(let i=-2;i<=2;i++) face('#29455a',s*1.077+i*.046,2.698+.029*Math.abs(i),z+.22*f,.012,.196);
      }
      if(z===arches[0]) {
        // Slender ornamental axe on each shoulder of the arch.
        R(dark,[s*1.076,2.498,z+.24],[s*1.535,1.888,z+.24],.014);
        for(let i=0;i<9;i++) {
          const p=(j,r)=>[s*(1.125-r*sin(j*.345)),2.404+r*cos(j*.345),z+.25];
          Q('metal:#69543c',p(i,.061),p(i,.126),p(i+1,.126),p(i+1,.061));
        }
      }
    }
    if(z===arches[0]) {
      B(dark,0,2.685,z+.232,1.593,.6,.077);
      face('#281b24',0,2.986,z+.276,1.442,.496);
      for(let j=-5;j<=5;j++) diamond('#b18f59',j*.108,2.99,z+.281,.047,.027+.085*cos(j*.23));
    } else {
      B('#f0e2c6',0,2.765,z+.294,1.368,.35,.247);
      face('#756759',0,2.81,z+.42,1.153,.038);
    }
    picture(0,2.985,z-.217,1.641,.579,0,-1);
  }
  // Far wall's band of coloured fanlights over ribbed glazing.
  for(const s of sides) {
    const x=s*1.06;
    B(sea,x,1.187,-12.742,.913,1.013,.09);
    for(const y of [1.451,1.932]) for(const i of sides) {
      face(bone,x+i*.21,y,-12.69,.363,.421);
      face('#d2dfd7',x+i*.21,y,-12.68,.321,.38);
      for(let j=-4;j<=4;j++) face('#f4f4dc',x+i*.21+j*.032,y,-12.674,.01,.367);
    }
    const pt=(i,r,z)=>[x+r*cos(i*pi/18),2.19+r*sin(i*pi/18),z];
    for(let i=0;i<18;i++) {
      Q(sea,pt(i,.457,-12.71),pt(i+1,.457,-12.71),pt(i+1,.404,-12.71),pt(i,.404,-12.71));
      Q(['#64b99c','#6791bc','#dbbc58'][Math.floor(i/6)],pt(i,.407,-12.713),pt(i+1,.407,-12.713),pt(i+1,0,-12.713),pt(i,0,-12.713));
    }
    for(const j of [6,12]) R(sea,pt(j,0,-12.697),pt(j,.406,-12.697),.018);
  }
  picture(0,2.361,-12.76,1.097,.665);
  // White ceiling fans and the jewel-studded pierced metal pendant.
  for(const z of [-3.35,-5.4,-9.08,-11.97]) {
    b.disc(bone,0,z,3.091,.029,.029,.269,8);
    b.disc('#f3e5c4',0,z,3.027,.133,.133,.105,12);
    for(let i=0;i<3;i++) {
      const t=2*pi*i/3+z,p=(r,d)=>[r*cos(t)-d*sin(t),3.074+d*.169,z+r*sin(t)+d*cos(t)];
      Q(bone,p(.115,-.04),p(.704,-.072),p(.704,.074),p(.115,.046));
    }
  }
  L(brass,0,-7.25,2.643,[[.021,0],[.126,.196],[.222,.247],[.19,.281],[.22,.338],[.061,.504],[.138,.611],[.013,.624],[.013,.717]],16);
  L(glow,0,-7.25,2.688,[[.021,0],[.111,.051],[.144,.173],[.199,.204],[.225,.309],[.164,.387],[.115,.411]],16);
  for(let i=0;i<16;i++) {
    const t=i*pi/8;
    b.ball(['#244d9e','#27806e','#9e1d24'][i%3],.213*cos(t),3.019,-7.25+.213*sin(t),.032,.046,.032,5);
  }
  // Front display of long-necked green bottles over a row of little kilim diamonds.
  B(oak,-.704,2.114,-.974,2.072,.053,.349);
  for(let i=0;i<9;i++) {
    const x=-1.582+i*.221,r=i===4?.122:.067+.018*cos(7*i),h=i===4?.49:.24+.104*sin(i);
    L(i%2?'#405e2b':'#163d31',x,-.975,2.167,[[r*.6,0],[r,.077],[r*.89,.137],[r*.34,.177],[r*.33,h+.058],[r*.56,h+.092],[0,h+.099]],7);
    if(i===4) {
      R('#163d31',[x-.09,2.27,-.975],[x-.15,2.495,-.975],.027,.013,6);
      R('#163d31',[x+.08,2.255,-.975],[x+.146,2.474,-.975],.013,.013,6);
      R('#163d31',[x+.146,2.474,-.975],[x+.029,2.536,-.975],.013,.013,6);
    }
    if(i<7) {
      diamond('#693529',x,1.971,-.837,.106,.133);
      diamond(i%2?'#e2af62':'#94603d',x,1.971,-.841,.075,.092);
      diamond('#282223',x,1.971,-.845,.04,.055);
    }
  }
  picture(-.72,1.443,-.835,.726,.59,0,-1);

  // Shaped plank supports on the trestles and on the two backless seats.
  function foot(x,z,h,w) {
    const profile=[[0,w],[.16*h,w*.96],[.51*h,w*.52],[.794*h,w*.76],[h,w]];
    for(let i=1;i<profile.length;i++) {
      const p=(s,d,j)=>[x+d*.033,profile[j][0],z+s*profile[j][1]];
      for(const s of sides) {
        Q(oak,p(-1,s,i-1),p(1,s,i-1),p(1,s,i),p(-1,s,i));
        Q(oak,p(s,-1,i-1),p(s,1,i-1),p(s,1,i),p(s,-1,i));
      }
    }
  }
  for(const [index,[x,z,w]] of tables.entries()) {
    const side=Math.sign(x),k='fabric:#843731';
    for(const t of [-1,0,1]) {
      const a=z+t*.604,h=t?.405:.71;
      for(const s of sides) foot(x+s*(w/2-.157),a,h,t?.15:.31);
      B(oak,x,h,a,w,.05,t?.322:.807);
      B(dark,x,h*.45,a,w-.313,.078,.043);
    }
    B(k,x,.579,z,w+.008,.19,.816);
    for(let i=-8;i<=8;i++) {
      const c=i%4===0?'#ce9163':i%2?'#592022':'#a14b3b',r=i%2?.014:.022;
      b.floor(c,x,z+i*.047,w+.008,r,.771);
      for(const s of sides) {
        const p=(j,y)=>[x+s*(w/2+.006),y,z+i*.047+j*r*.5];
        Q(c,p(1,.587),p(-1,.587),p(-1,.769),p(1,.769));
      }
    }
    for(const s of sides) for(const dy of [.59,.632,.663,.704,.741])
      face(dy===.632?'#c2794b':'#582325',x,dy,z+s*.411,w,.012);
    B('glass:#f4d8c3',x,.773,z,w+.019,.012,.835);
    const u=x+side*(w/2-.293);
    B(index%3?'#c8af8b':'#94402c',u,.785,z,.205,.081,.11);
    Q(bone,[u-.057,.865,z],[u+.056,.865,z],[u+.081,.916,z+.024],[u-.023,.943,z-.027]);
    for(const s of sides) L(bone,u-.186*side,z+s*.04,.785,[[.031,0],[.023,.068],[0,.074]],7);
    // Glazed dizi pot with exposed clay foot, broth, wooden masher and a bowl.
    if(index===1 || index===3 || index===6) {
      const a=x-side*.195;
      b.disc('#b97550',a,z,.785,.069,.069,.039,10);
      L('#3a5a26',a,z,.82,[[.069,0],[.085,.137],[.097,.154],[.077,.158],[.074,.12]],12);
      b.disc('#c1451c',a,z,.946,.076,.076,.008,10);
      R(oak,[a+.064,.785,z+.105],[a+.09,.81,z+.293],.045,.019,7);
      L(bone,a-.221*side,z-.025,.785,[[.052,0],[.125,.059],[.12,.064],[.052,.008],[0,.008]],10);
    }
  }

  // Tiered corner cascade under the trailing red flowers, near the entrance.
  const fx=-2.26;
  b.disc('stone:#774937',fx,-1.347,0,.526,.496,.13,14);
  b.disc('#6f8a92',fx,-1.347,.13,.461,.423,.01,14);
  for(let i=0;i<4;i++) {
    const r=.385-.065*i,y=.348+.207*i,z=-1.276+.077*i;
    L('stone:#b58656',fx,z,.12,[[r*.74,0],[r*.9,y-.12],[r,y-.041],[r,y],[0,y]],12,.896);
    b.disc(['#387fb1','#ac533b','#80b9ac',glow][i],fx,z,y+.121,.92*r,.822*r,.009,12);
    for(let j=-3;j<=3;j++) {
      const u=fx+j*r*.168,v=z-r*(.885-.014*j*j);
      R('glass:#bbf6ff',[u,y+.103,v],[u,y-.089,v-.046],.013,.005,4);
    }
  }
  L('#a75031',fx,-1.02,1.427,[[.104,0],[.157,.19],[0,.19]],10);
  for(const s of sides) {
    R(brass,[fx+.123*s,1.598,-1.02],[fx,2.028,-.828],.007);
    R('#40522b',[fx+.187*s,1.647,-1.045],[fx+.372*s,.626,-1.472],.043,.033,6);
  }
  for(let i=0;i<28;i++) {
    const x=fx+.21*cos(i*3.6),z=-1.06+.146*sin(i*3.6),y=1.605+.012*i;
    const t=i<16?i*.078:0, a=t?fx+Math.sign(x-fx)*(.23+.13*t):x;
    b.ball(i%4===1?'#bd2222':i%2?'#6b8a36':'#3e5b29',a,y-t,z-t*.34,.089,.079,.077,5);
  }
}
