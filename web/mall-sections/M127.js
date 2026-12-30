export const section = {
  title: 'Digital gallery · Sed Phone A-03', fa: 'راستهٔ کالای دیجیتال، سدفون',
  photos: [
    // Balad, بازار چارسو: poi_photo-2949648 (shop), poi_photo-3241834 and poi_photo-836300 (gallery finishes).
    'https://cdn.balad.ir/crowd-images/all/original/4f04d34283bc42938713324ebe44a79b-image_picker920cd771-fe10-4513-a41b-e11d40a0e21d.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/30a3fca660434ff88dc787b21b003ae1-image_picker486c9af6-01f6-47a7-9e99-1ceabf7aa3e5.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/5c2f777b88624d4d8192dd4c48a21c21-ei_1644679528127.jpg'
  ],
  observed: 'A-03 has a gold phone outline and raised Persian lettering over a glass corner. Oak shelves carry console cartons, a row of coloured controllers and loose watches. Long pulls frame the view to the red repairs sign.',
  estimated: 'Scaled from the console boxes. The right window is cropped; its width, the return aisle, shop depth, stock graphics and light spacing are approximate.',
  camera: [.78, 1.63, 3.90], target: [.06, 1.64, -.05]
};

export function draw(b, sign) {
  const box = b.box.bind(b), dark = 'metal:#20232b', steel = 'metal:#939ba2', brass = 'metal:#bd9359';
  const oak = 'wood:#ca9c6d', wall = 'plaster:#eeeae2', glass = 'glass:#bde1e4', lamp = 'glow:#fff7d9';
  const white = '#f6f5f0', ink = '#161c29', blue = '#2454be', gold = '#ffcb28', red = '#e33332';
  const face = (k,x,y,z,w,h) => b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);

  // The shop stands on a glazed return. Carry the gallery paving around that corner.
  box('stone:#99918a',0,-.126,0,9.6,.12,9.6);
  for (let i=-6; i<6; i++) for (let j=-6; j<6; j++) {
    const shop = j<0 && i>=-3 && i<3;
    b.floor(shop ? 'stone:#cfc4ba' : 'stone:#dedbd4',i*.8+.4,j*.8+.4,.795,.795,0);
  }
  box(wall,0,3.37,0,9.6,.18,9.6);
  box(wall,0,0,-4.24,9.6,3.37,.18);
  box(wall,-4.74,0,-2.07,.12,3.37,4.14);
  for (let i=0;i<5;i++) box('stone:#e4e0d6',-4.659,0,-.415-i*.83,.04,3.37,.824);
  box(steel,-4.63,0,-2.07,.025,.09,4.14);
  for (let i=0;i<4;i++) box('stone:#e4e0d6',2.7+.6*i,0,-.23,.596,3.37,.38);
  box(steel,3.6,0,-.03,2.4,.09,.04);
  box(wall,2.39,0,-2.08,.12,3.37,4.16);
  for (let i=0;i<8;i++) box(i%2 ? oak : 'wood:#bf9161',i*.6-2.1,0,-4.09,.597,2.71,.12);
  box(dark,0,2.69,-2.02,4.72,.68,4.14);
  box(lamp,0,3.358,1.68,9.6,.012,.042);
  const spot = (x,y,z,r) => {
    b.disc(dark,x,z,y-.016,r,r,.016,12);
    b.disc(lamp,x,z,y-.023,r*.78,r*.78,.006,12);
  };
  for (let i=-4;i<=4;i++) spot(i,3.37,.67,.074);
  for (let i=0;i<4;i++) spot(-3.48,3.37,-.44-i,.074);
  for (const x of [-1.23,1.39]) for (let i=0;i<5;i++) spot(x,2.69,-.74-i*.73,.071);
  for (const x of [-.38,.68]) box('glow:#deedff',x,2.676,-1.96,.075,.014,3.32);
  box('glow:#deedff',.15,2.676,-3.65,1.135,.014,.06);
  box(dark,0,2.69,.035,4.8,.61,.21);
  box('metal:#0e1018',0,2.645,.014,4.78,.054,.15);

  // Mitred ribbons: the dimensional strokes follow the photographed fascia, in image coordinates.
  function stroke(col,x,y,z,scale,r,path,depth=.009) {
    const angle = i => Math.atan2(path[i][1]-path[i+1][1],path[i+1][0]-path[i][0]);
    let prev;
    path.forEach(([u,v],i) => {
      const a=angle(Math.max(0,i-1)), c=angle(Math.min(i,path.length-2)), t=(a+c)/2, w=r/Math.cos((a-c)/2);
      const p=(s,d)=>[x+scale*u-s*Math.sin(t),y-scale*v+s*Math.cos(t),z-d];
      const ring=[p(-w,0),p(w,0),p(w,depth),p(-w,depth)];
      if (prev) for (let j=0;j<4;j++) b.quad(j && depth>.02 ? 'metal:#494965' : col,prev[j],prev[(j+1)%4],ring[(j+1)%4],ring[j]);
      if (!prev || i===path.length-1) b.quad(col,...ring);
      prev=ring;
    });
  }
  const fascia = (k,r,p) => stroke(k,-2.42,3.325,.192,.00439,r,p,.055);
  for (const path of [
    [[405,42],[405,109],[408,116],[415,119],[434,119],[442,116],[445,109],[445,42]],
    [[480,118],[490,117],[498,112],[502,104],[502,49],[499,42],[492,39],[476,39],[469,43],[467,50],[467,90],[470,97],[477,100],[607,100],[616,96],[620,88],[620,48],[617,41],[610,38],[594,38],[587,42],[585,50],[585,74],[588,81],[596,84],[620,84]],
    [[654,79],[654,91],[657,97],[665,100],[843,100],[853,96],[857,88],[857,26]],
    [[653,46],[659,39],[665,37],[672,39],[701,65],[701,100]],
    ...[792,825].map(u=>[[u,26],[u,90],[u-3,97],[u-10,100]])
  ]) fascia('glow:#afc2ff',.028,path);
  for (const x of [425,603]) b.ball('metal:#a1acc8',x*.00439-2.42,3.24,.164,.043,.043,.028,10);
  fascia('glow:#ffd733',.012,[[274,55],[274,39],[271,35],[231,24],[226,28],[226,121],[230,125],[269,111],[274,105],[274,99]]);
  fascia('glow:#ffd733',.006,[[246,114],[258,110]]);
  sign(-2.11,2.84,.151,.33,.15,'','A-03','transparent','#afbac6');
  sign(-1.3,3.021,.17,.19,.105,'','sed','transparent','#f9d943');
  sign(-1.073,2.956,.17,.33,.1,'','phone','transparent','#f9d943');
  sign(-1.06,2.852,.17,.25,.056,'','mobile store','transparent','#ece9df');

  // Polished meeting edges, brass pivots and paired tubular pulls.
  b.quad(glass,[-2.374,0,0],[-2.374,0,-4.03],[-2.374,2.69,-4.03],[-2.374,2.69,0]);
  box(dark,-2.374,0,-2.015,.043,.075,4.03);
  for (const x of [-2.375,-.17,1.055,2.368]) box(steel,x,0,0,.019,2.66,.038);
  face(glass,-1.274,.074,.022,2.19,2.57);
  face(glass,1.71,.074,.022,1.29,2.57);
  face(glass,.44,0,.009,1.184,2.64);
  for (const x of [-.082,.965]) {
    for (const z of [-.068,.086]) b.rod(dark,[x,.42,z],[x,2.21,z],.018,.018,10);
    for (const y of [.48,2.15]) b.rod(steel,[x,y,-.09],[x,y,.109],.017);
    for (const y of [.255,2.59]) {
      box(brass,x,y,0,.056,.059,.067);
      box(steel,x+(x<0 ? -.044 : .044),y+.008,.02,.088,.042,.016);
    }
  }
  for (const [x,w,shelves] of [[-1.284,2.1,[.105,.60,.986,1.356,1.738,2.105]],[1.713,1.235,[.105,.514,.91,1.31,1.715,2.156]]]) {
    b.floor('#aaa198',x,-.185,w+.11,.585,.004);
    box(dark,x,0,-.22,w+.04,.08,.51);
    for (const u of [x-w/2+.033,x+w/2-.033]) for (const z of [-.435,-.07]) box(dark,u,.074,z,.018,2.58,.018);
    for (const y of shelves) {
      box(oak,x,y-.048,-.247,w,.048,.444);
      box(lamp,x,y-.055,-.099,w-.095,.007,.022);
    }
    box('glow:#f2fbff',x,2.628,-.14,w-.105,.055,.162);
  }

  // Carton art is geometry on the front plane: curved console blades, pad grips, screens and hang tabs.
  function pack(x,y,z,w,h,d,base,kind,accent=ink) {
    box(base,x,y,z-d/2,w,h,d);
    let f=z;
    const mark=(k,u,v,a,c)=>face(k,x+w*(u-.5),y+h*v,f+=.001,w*a,h*c);
    const shape=(k,...uv)=>{ f+=.001; b.quad(k,...uv.map(([u,v])=>[x+w*(u-.5),y+h*v,f])); };
    mark(accent,.5,.94,1,.06);
    if (kind==='console') {
      const blade=base===white ? '#c1c9d3' : white;
      shape(ink,[.15,.02],[.365,.02],[.39,.87],[.11,.865]);
      shape(blade,[.085,.02],[.262,.02],[.28,.365],[.108,.28]);
      shape(blade,[.108,.305],[.28,.391],[.318,.81],[.078,.9]);
      mark(base===white ? ink : white,.698,.53,.315,.044);
      mark('#9fa6af',.64,.46,.192,.022);
      mark(gold,.84,.025,.21,.076);
    } else if (kind==='pad') {
      mark(accent,.5,.435,.53,.255);
      for (const s of [-1,1]) {
        const u=.5+s*.26;
        shape(accent,[u-.11,.63],[u+.11,.63],[u+s*.084+.07,.29],[u+s*.084-.07,.29]);
        mark(ink,u,.525,.072,.062);
        mark('#637285',u-s*.12,.444,.066,.059);
      }
      box(white,x,y+h,z-d*.52,w*.27,.013,.012);
    } else if (kind==='screen') {
      mark(ink,.52,.17,.69,.58);
      mark('#556276',.52,.24,.51,.419);
      shape(blue,[.27,.24],[.43,.24],[.68,.66],[.27,.66]);
      shape(base===red ? gold : '#79a7cf',[.47,.24],[.77,.24],[.77,.64],[.63,.43]);
      for (const s of [-1,1]) mark(white,.52+s*.33,.164,.1,.59);
    } else if (kind==='watch') {
      mark(steel,.5,.08,.23,.78);
      b.ball(dark,x,y+h*.47,z+.004,w*.28,w*.28,.004,7);
      mark(accent,.24,.82,.39,.065);
      mark(lamp,.506,.49,.038,.16);
    } else if (kind==='buds') {
      for (const s of [-1,1]) {
        const u=.5+s*.18;
        mark(ink,u,.52,.235,.19);
        shape(ink,[u-.066,.53],[u+.073,.53],[u+s*.07+.055,.27],[u+s*.07-.055,.27]);
      }
      mark(accent,.5,.075,.79,.087);
    } else {
      mark('#393d48',.49,.25,.4,.46);
      mark('#7d8b9b',.42,.59,.22,.059);
      mark(accent,.5,.01,.95,.15);
      box(base,x,y+h,z-d/2,w*.32,.014,.008);
    }
  }
  for (let i=0;i<5;i++) pack(-2.113+i*.414,.105,-.24+.043*i,.406,.426,.181,ink,'console',blue);
  for (let i=0;i<3;i++) pack(-2.038+i*.458,2.105,-.14,.453,.414,.178,white,'console',blue);
  pack(-.543,2.105,-.143,.555,.21,.157,'#dad8cd','screen');
  const pads=['#122b6c','#aa9e94','#617383','#3e434e','#ac223c','#40238d','#c9267c','#139ac8','#dcdde4','#1e715c','#cf499c','#22242b'];
  pads.forEach((c,i)=>pack(-2.204+.167*i,1.738,-.13-.015*(i%3),.163,.206,.106,i===11 ? dark : white,'pad',c));
  for (let row=0;row<2;row++) for (let i=0;i<17;i++) {
    const trim=row ? (i<2 ? red : i<10 ? '#e8743c' : '#59b8dd') : (i<3 ? gold : i<10 ? '#d4dae1' : '#f1b18b');
    const art=i>9 ? 'buds' : i===8 ? 'watch' : 'device';
    for (let j=0;j<2;j++) pack(-2.217+.116*i,[.986,1.356][row],-.08-.163*j,.087+.008*(i%3),.11+.044*((i+row)%3)+.076*j,.082,white,art,trim);
  }
  for (let i=0;i<14;i++) for (let j=0;j<2;j++) pack(-2.21+.143*i,.6+j*.146,-.241,.137,.146,.122,i<5 ? white : i%4<2 ? gold : ink,'watch',steel);
  for (let i=0;i<22;i++) {
    const x=-2.235+i*.09, r=i<10 ? .024 : .033;
    box(dark,x,.60,-.118,r*1.1,.017,.155);
    b.disc(i%3 ? steel : brass,x,-.115,.617,r,r,.021,9);
    b.disc(ink,x,-.115,.638,r*.85,r*.85,.005,9);
    b.floor(i%4 ? white : '#7bfaee',x,-.11,.005,r*.83,.644);
  }
  for (let i=0;i<3;i++) {
    pack(1.33+i*.388,.105,-.114,.38,.324,.19,blue,'screen',white);
    pack(1.33+i*.388,1.31,-.148,.377,.311,.172,[red,'#e795ae','#35afc4'][i],'screen',white);
  }
  for (let i=0;i<5;i++) pack(1.24+i*.236,.514,-.094,.222,.241,.15,white,'pad',pads[i+2]);
  for (let i=0;i<2;i++) {
    pack(1.42+.58*i,.91,-.181,.571,.339,.21,i ? ink : white,'screen','#3a9245');
    pack(1.42+.58*i,1.715,-.168,.524,.366,.25,white,'console');
  }

  // Window neon, including the bottom green orb and the coloured button glyphs.
  const lime='glow:#19ff8a', pink='glow:#fd215d', cyan='glow:#00deff', yellow='glow:#ffdc2f';
  const circle=Array.from({length:25},(_,i)=>[Math.cos(i*Math.PI/12),Math.sin(i*Math.PI/12)]);
  stroke(lime,-2.145,.257,.038,.137,.008,circle);
  for (const s of [-1,1]) stroke(lime,-2.145,.257,.038,.137,.008,[[-.6*s,-.78],[-.35*s,-.73],[.31*s,-.06],[.55*s,.47],[.6*s,.79]]);
  stroke(pink,-.384,.273,.038,.009,.009,[[0,14],[0,-10],[8,-6],[11,-2],[11,4],[8,6],[5,4],[5,-3]]);
  stroke(yellow,-.384,.273,.038,.009,.007,[[-2,5],[-10,9],[-11,11],[-8,12],[-2,12]]);
  stroke(cyan,-.384,.273,.038,.009,.007,[[3,11],[10,8],[14,9],[14,11],[3,15]]);
  box('metal:#252837',1.714,2.173,-.085,.995,.45,.019);
  const neon=(k,p)=>stroke(k,1.274,2.626,-.038,.009,.007,p);
  neon(pink,[[18,12],[18,1],[25,1],[27,3],[27,6],[25,8],[18,8]]);
  neon(cyan,[[31,1],[31,12],[40,12]]);
  neon(yellow,[[43,12],[48,1],[49,1],[54,12]]); neon(yellow,[[45,8],[52,8]]);
  neon(lime,[[57,1],[62,7],[67,1]]); neon(lime,[[62,7],[62,12]]);
  sign(1.653,2.449,-.03,.754,.147,'','STATION','transparent','#f7fbff');
  neon(lime,[[13,46],[20,33],[27,46],[13,46]]);
  stroke(pink,1.612,2.27,-.038,.059,.008,circle);
  neon(cyan,[[49,33],[61,46]]); neon(cyan,[[61,33],[49,46]]);
  neon(pink,[[69,33],[82,33],[82,46],[69,46],[69,33]]);

  // Illuminated wall return and the repair partition visible through the central glass.
  box(oak,2.126,0,-2.29,.397,.72,3.45);
  for (let j=0;j<5;j++) {
    const y=.732+j*.372;
    box(oak,2.146,y-.043,-2.29,.352,.043,3.45);
    for (let i=0;i<11;i++) box([white,'#dddfe7',ink,white][(i+j)%4],2.152,y,-.78-i*.301,.253,.227+.034*(i%3),.27);
  }
  for (const z of [-.58,-1.71,-2.84,-4]) box(lamp,1.954,.72,z,.03,1.925,.023);
  box(oak,.33,0,-3.365,2.97,.91,.64);
  box('metal:#84b1bc',.33,.91,-3.365,3.01,.047,.68);
  box(oak,.28,1.249,-3.933,2.58,.034,.186);
  for (let i=0;i<8;i++) box(i%3 ? ink : steel,-.787+.245*i,1.283,-3.928,.148,.02+.007*(i%4),.088);
  b.rod(steel,[.96,0,-3.856],[.96,1.491,-3.856],.026);
  box('fabric:#30353a',.96,.622,-3.856,.447,.626,.093);
  b.ball('fabric:#202328',.96,1.409,-3.856,.159,.079,.065,9);
  face(glass,.734,.957,-3.12,2.13,1.214);
  for (const x of [-.33,1.8]) box(steel,x,.957,-3.12,.036,1.249,.055);
  box(steel,.735,2.157,-3.12,2.166,.049,.055);
  box('#dbd9d4',.735,1.882,-3.12,2.09,.275,.024);
  sign(.223,2.007,-3.099,.786,.209,'تعمیرات','','transparent','#811828');
  for (let i=0;i<4;i++) for (let j=0;j<2;j++) pack(-.033+i*.504,j*.405,-2.793,.493,.405,.24,white,'console',blue);
  box(wall,-.522,0,-.856,.648,1.056,.647);
  for (let i=0;i<28;i++) {
    const a=2.4*i,x=-.48+.38*Math.cos(a),z=-.856+.38*Math.sin(a);
    b.rod(i%2 ? '#43704d' : '#285838',[-.526,1.057,-.856],[x,1.01+.1*(i%4),z],.052,.011,5);
  }
}
