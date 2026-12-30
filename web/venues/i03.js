// South Kheradmand 63. Balad review_photo-45531 (portal), poi_photo-362670
// (address and dining side of hall), poi_photo-362669 (opposite wall).
const bays = [-4.2, -7.55, -10.9], tables = [-4.2, -5.875, -7.05], columns = [-2.82, 1.58], axis = -.62, island = -10.55;
export const venue = {
  name: 'Hormoz Arabic Restaurant', fa: 'رستوران عربی هرمز',
  photos: ['https://balad.ir/p/PHhs9v342KfdBN/gallery'],
  observed: 'Hormoz, South Kheradmand off Karim Khan in Iranshahr: ۶۳ over the door matches the address on the hall photograph and the gold Arabic restaurant lettering. Stone keyhole lights, walnut door, two signs. Ivory reception hall with scalloped mirror and candles opposite three pointed dining bays, navy seating, sconces, luminous coffers and chandelier above a round bank of flowers.',
  estimated: 'Scaled from door and seating. Hall joined directly to street entrance at grade; connecting passage, bay depths, mirror reflection, areas behind the columns and rear arch inferred. Door opened wider for access. Upper cross-shop sign compressed; adjacent premises cropped. Photographs may predate renovations.',
  width: 9.6, depth: 14.4, entry: 1, eye: [-.69, -1.45, .06], aim: [1.45, -10.55],
  solids: [
    [0,-14.29,4.8,.11], [-4.17,-7.2,.63,7.2], [4.71,-7.2,.09,7.2],
    [-2.67,-.39,2.13,.39], [3.23,-.39,1.57,.39], [-.10,-.62,.49,.42], [1.69,-.88,.08,.61],
    [-3.32,-5.07,.23,1.97], [-3.3,-7.49,.26,.38], [axis,-13.95,2.11,.26],
    [2.4,-1.92,.17,1.16], [2.4,-13.1,.17,1.1], [axis,island,1.57,1.07],
    ...columns.flatMap(x => [[x,-8.12,.39,.66],[x,-13.36,.38,.38]]),
    ...[-5.875,-9.225].map(z => [2.41,z,.19,.56]),
    ...bays.map(z => [3.62,z,1.06,1.11]), ...tables.map(z => [1.92,z,.32,.32]),
  ],
};

export function draw(b, sign) {
  const {sin, cos, PI, sqrt} = Math, both = [-1,1], box = (...p) => b.box(...p), q = (...p) => b.quad(...p);
  const ivory = 'plaster:#ffefd6', milk = 'plaster:#fff7e6', stone = 'stone:#ebd1af', shade = '#c9ac85';
  const gold = 'metal:#d6a245', gilt = 'metal:#ffe198', bronze = 'metal:#85522a', light = 'glow:#fff2c7';
  const wood = 'wood:#542b21', nut = 'wood:#844526', dark = '#241a1a', green = '#30442b';
  const rod = (k,a,c,r,s=r,n=5) => b.rod(k,a,c,r,s,n);
  const quadPath = (k,pts,edge) => {
    for (let i=1;i<pts.length;i++) q(k,pts[i-1],pts[i],edge(pts[i],i),edge(pts[i-1],i-1));
  };
  // Pointed intrados in a local (span, height, reveal) frame. Optional solid spandrels.
  function arch(P,r,h,rise,k,depth=0,top=0,lip=.035) {
    for (const s of both) {
      const xy = Array.from({length:9},(_,i) => [s*r*(1-(i/8)**2),h+rise*(i/8)*(1.36-.36*i/8)]);
      const arc = d => xy.map(([x,y])=>P(x,y,d));
      if (top) for (const d of [0,-depth]) quadPath(k,arc(d),(_,i)=>P(xy[i][0],top,d));
      if (depth) quadPath(stone,arc(0),(_,i)=>P(...xy[i],-depth));
      quadPath(milk,arc(.009),(_,i)=>P(xy[i][0]*(1+lip/r),xy[i][1]+lip*i/8,.023));
    }
  }
  // Recessed shoulders of the entrance bay; two horizontal bands of the building above.
  box('#cdb697',0,-.12,-7.2,9.6,.109,14.4);
  for(let i=0;i<10;i++) for(let j=0;j<15;j++)
    b.floor((i+j*3)%5?'stone:#f0dabb':'stone:#edd7b8',.96*(i-4.5),-.96*(j+.5),.956,.956,0);
  box(ivory,0,0,-14.29,9.6,3.8,.22); box(ivory,4.71,0,-7.1,.18,3.8,14.2);
  box(ivory,-4.71,0,-7.1,.18,3.8,14.2);
  for (const [x,w,k] of [[-3.15,3.3,'metal:#393432'],[3.7,2.2,'stone:#b9a489']]) {
    box(k,x,0,-.49,w,4.1,.36); box(ivory,x,0,-.72,w,3.58,.12);
  }
  box('metal:#83723e',-3.15,2.79,-.08,3.3,.99,.47);
  for (const x of [-4.64,-3.18,-1.72]) box('metal:#81776b',x,0,-.29,.055,2.78,.07);
  box('metal:#d3d4d0',0,3.79,-.63,9.6,2.68,.94);
  for (const x of [-2.88,.32]) {
    box('metal:#516073',x,4.84,-.141,2.07,1.27,.065);
    for(const u of [-1,0,1]) box('metal:#ebe8dd',x+u,4.82,-.082,.054,1.31,.093);
  }
  for (const h of [4.06,4.46,6.12,6.4]) box('metal:#d6a686',0,h,-.052,9.6,.164,.33);
  box('metal:#837568',-1.1,4.07,.4,7.4,1.14,1.02);
  box('metal:#eeefea',-1.1,4.094,.926,7.35,1.09,.043);
  for (const d of [1,0]) sign(-1.1+.024*d,4.64-.03*d,.986-.018*d,6.95,.94,'کافه رستوران عربی هرمز','','transparent',d?'#392a38':'#cc173c');
  // No. 63: two glazed keyholes, stepped limestone bowls, panelled doors and pulls.
  box(stone,.55,2.49,-.43,4.1,1.36,.5);
  for (const s of both) {
    const x = .55+s*1.59, P = (u,y,v)=>[x+u,y,-.17+v];
    box(stone,x,0,-.43,.92,2.49,.5);
    for (const y of [.57,1.16,1.75,2.34]) box('#bca58b',x,y,-.179,.91,.006,.003);
    for (const d of both) {
      const a = [[.216,.79],[.216,1.99],[.203,2.03],[.159,2.041],[.199,2.126],[.201,2.201],[.175,2.28],[.128,2.34],[.069,2.389],[0,2.425]];
      const pts = a.map(([u,y])=>P(u*d,y,0));
      quadPath('metal:#231c1e',pts,(_,i)=>P(0,a[i][1],0));
      quadPath(milk,pts,(_,i)=>P(d*a[i][0]*1.12,a[i][1]+.026*i/9,.028));
      quadPath('glass:#947d6d',pts.map(([u,y,z])=>[u,y,z+.006]),(_,i)=>P(0,a[i][1],.006));
    }
    b.lathe(stone,x,-.18,.44,[[.02,0],[.15,.064],[.212,.177],[.213,.21],[.26,.24],[.26,.283]],14,.65);
    for(let i=-3;i<=3;i++) rod(ivory,[x+i*.034,.51,-.25],[x+i*.049,.635,-.292+i*i*.005],.015,.026);
    box(milk,x,.721,-.105,.567,.062,.21);
    const hinge=.55+s*1.128, dx=s>0?0:.833, dz=s>0?-1:-.553;
    const D=(u,y,v)=>[hinge+dx*u-dz*v,y,-.341+dz*u+dx*v];
    box(wood,hinge+s*.042,0,-.235,.088,2.52,.172);
    for (const v of [-.032,.032]) {
      q(wood,D(0,.01,v),D(1.122,.01,v),D(1.122,2.435,v),D(0,2.435,v));
      const panel = (u,y,t)=>[D(u,y,t),D(1.122-u,y,t),D(1.122-u,2.435-y,t),D(u,2.435-y,t),D(u,y,t)];
      const inset=panel(.158,.175,v*1.65);
      quadPath('wood:#67341e',panel(.127,.14,v),(_,i)=>inset[i]);
      q(nut,...inset.slice(0,4));
    }
    q(wood,D(1.122,.01,-.032),D(1.122,2.435,-.032),D(1.122,2.435,.032),D(1.122,.01,.032));
    for(const y of [1,1.355]) rod(gold,D(1.055,y,.03),D(1.055,y,.096),.027,.012);
    rod(gilt,D(1.055,1,.096),D(1.055,1.355,.096),.014);
  }
  box(wood,.55,2.435,-.241,2.407,.095,.193);
  box('#172036',.55,2.539,-.156,.27,.161,.06);
  sign(.55,2.62,-.116,.255,.15,'۶۳','','transparent','#fffdf7');
  box(ivory,.55,2.715,.194,3.8,1.065,.822);
  box(shade,.55,2.74,.61,3.75,1.008,.021); box('stone:#f5e5ce',.55,2.75,.625,3.72,.986,.022);
  for (const x of [-.92,.06,1.04,2.02]) {
    b.disc('metal:#66594f',x,.26,2.703,.063,.063,.017,10); b.floor(light,x,.26,.066,.066,2.699);
  }
  for (const d of [1,0]) sign(1.59+.01*d,3.524-.011*d,.701-.036*d,1.38,.246,'رستوران عربی','','transparent',d?'#60391c':'#d19738');
  // Raised mirror-gold هرمز: paired edges of each stroke, including the two counters.
  let faceZ=.7;
  function stroke(a) {
    faceZ+=.002;
    const f=(i,j,d)=>[-1.28+.00331*a[i][j],3.765-.00307*a[i][j+1],d];
    for(let i=1;i<a.length;i++){
      q([gold,gilt,gold,bronze,gold][i%5],f(i-1,0,faceZ),f(i,0,faceZ),f(i,2,faceZ),f(i-1,2,faceZ));
      for(const j of [0,2]) q(bronze,f(i-1,j,.636),f(i,j,.636),f(i,j,faceZ),f(i-1,j,faceZ));
    }
  }
  stroke([[154,198,154,201],[176,220,170,231],[211,228,203,251],[240,218,237,245],[268,188,270,205],[243,147,257,142],[291,83,175,88],[273,34,205,36],[242,8,239,8]]);
  stroke([[256,163,269,192],[291,177,289,199],[340,177,340,201],[370,169,379,189],[388,155,395,165],[405,115,408,147],[433,106,431,134],[457,122,442,143],[467,155,446,160],[458,186,434,162],[425,185,412,156],[395,166,400,153]]);
  stroke([[290,225,290,226],[318,250,308,259],[350,257,341,277],[381,249,378,271],[405,223,406,249],[406,205,419,216],[392,167,422,198],[447,203,437,226],[603,205,603,227],[743,199,743,223],[793,198,791,225],[822,209,837,234],[808,186,841,201],[774,161,804,159],[741,144,771,134]]);
  stroke([[721,205,742,201],[725,178,741,188],[743,159,747,177],[766,155,760,173],[780,168,767,185],[781,192,761,198],[770,205,751,201]]);
  box('metal:#94877b',.5,3.929,.46,2.16,.057,.07); box(light,.5,3.917,.477,2.09,.03,.046);
  for(let i=0;i<11;i++) box('metal:#5e5751',1.88+i*.038,3.857,.782,.024,.232,.21);
  box('metal:#c6bdb0',2.92,1.91,-.166,.32,.403,.328);
  const cable=[[2.4,3.62,.01],[2.53,2.4,-.01],[2.61,1.91,-.02],[2.78,1.71,-.02],[2.98,1.67,-.03],[2.92,1.95,-.045]];
  for(let j=1;j<cable.length;j++) rod(dark,cable[j-1],cable[j],.014);

  // The coffers run in three strips, with deep luminous reveals and gilt relief squares.
  box(milk,0,3.74,-7.2,9.6,.14,14.4);
  for(const [x,w] of [[-4.2,1.13],[-2.82,.77],[1.58,.77],[3.65,2.23]]) {
    box(ivory,x,3.49,-7.2,w,.26,14.4);
    box(milk,x,3.519,-7.2,w+.065,.044,14.4);
  }
  for(const z of [-.98,-4.86,-8.35,-12.27,-13.97]) {
    box(ivory,axis,3.485,z,5.75,.259,.75); box(milk,axis,3.514,z,5.78,.047,.836);
  }
  b.floor('glow:#ffedc8',axis,-7.19,6.17,13.87,3.716);
  for(const x of [-1.57,axis,.33]) for(const z of [-5.71,-6.61,-7.51,-12.99]) {
    box('metal:#c28a47',x,3.607,z,.854,.109,.811); box(gilt,x,3.59,z,.762,.025,.715);
    for(let i=0;i<8;i++){
      const p=(a,r,y)=>[x+r*cos(a),y,z+r*sin(a)], t=PI*i/4;
      q(gold,p(t,.047,3.54),p(t-.31,.181,3.55),p(t,.347,3.59),p(t+.31,.181,3.55));
    }
  }
  // Local span and normal for pilasters on three sides of the room.
  const face=(x,z,dx=0,dz=1)=>(u,y,v)=>[x+dx*v+dz*u,y,z+dz*v-dx*u];
  const lamp=(x,y,z)=>b.lathe(light,x,z,y,[[0,0],[.076,0],[.054,.129],[0,.129]],6);
  const drop=(x,y,z,h)=>{rod(gilt,[x,y,z],[x,y-h*.4,z],.005,.028,4); rod('#f8ebbf',[x,y-h*.4,z],[x,y-h,z],.028,.002,4);};
  function niche(P,vase=false) {
    const r=vase?.384:.291, bot=vase?1.013:.963;
    arch(P,r,2.61,.456,milk);
    for(const s of both){
      q(milk,P(r*s,bot,.009),P((r+.035)*s,bot,.021),P((r+.035)*s,2.61,.021),P(r*s,2.61,.009));
      rod(gold,P(0,2.192,.042),P(.123*s,2.137,.171),.014);
      rod(gold,P(.123*s,2.137,.171),P(.135*s,2.229,.195),.014,.029);
      lamp(...P(.135*s,2.228,.195)); drop(...P(.123*s,2.14,.171),.08);
    }
    rod(bronze,P(0,2.198,0),P(0,2.198,.055),.084,.041,7);
    q(milk,P(-r,bot,.01),P(r,bot,.01),P(r,bot+.043,.035),P(-r,bot+.043,.035));
    if(!vase)return;
    const [x,,z]=P(0,bot,.14), [u,,v]=P(0,bot,.029);
    b.lathe(milk,u,v,bot-.288,[[.022,0],[.195,.132],[.243,.25],[.283,.265],[.283,.307],[0,.307]],10);
    b.lathe(gold,x,z,bot+.021,[[.097,0],[.056,.061],[.12,.262],[.071,.299],[.127,.356]],9);
    b.lathe('metal:#578576',x,z,bot+.105,[[.065,0],[.11,.12],[.116,.153]],9);
    for(let i=-2;i<=2;i++) rod(i%2?'#813039':'#55233e',P(0,bot+.365,.14),P(i*.071,bot+.536-i*i*.014,.13+.04*cos(i*3)),.043,.065,5);
  }
  // Three recessed booths, little blind arches over the navy backs and rust runners.
  for(const [z,d] of [[-1.936,2.312],[-5.875,1.13],[-9.225,1.13],[-13.103,2.186]]) {
    box(ivory,2.4,0,z,.35,3.57,d); box(stone,2.4,0,z,.374,.091,d);
    niche(face(2.225,z,-1,0),true);
  }
  for(const z of bays){
    arch(face(2.225,z,-1,0),1.11,2.02,1.11,ivory,.35,3.56);
    box(stone,3.565,0,z,2.11,.194,2.22);
    box('fabric:#15213a',4.306,.194,z,.619,.3,2.2); box('fabric:#16253b',4.528,.422,z,.162,.713,2.2);
    box('fabric:#d1b281',4.282,.478,z,.57,.091,2.21); box(gold,4.52,1.13,z,.176,.039,2.21);
    for(let j=-2;j<=2;j++){
      arch(face(4.541,z+j*.44,-1,0),.22,2.027,.294,ivory,.083,3.54,.02);
      rod(stone,[4.558,2.06,z+.218+j*.44],[4.558,1.913,z+.218+j*.44],.057,.015);
    }
    box(wood,3.5,.809,z,.948,.064,1.23); rod(bronze,[3.5,.19,z],[3.5,.81,z],.103,.055,7);
    const silk='fabric:#ae5033';
    q(silk,[3.018,.88,z],[3.5,.88,z-.612],[3.98,.88,z],[3.5,.88,z+.612]);
    q(silk,[3.018,.876,z-.333],[3.018,.876,z+.333],[3.018,.516,z+.014],[3.018,.516,z-.014]);
    for(const s of both){
      b.disc(milk,3.62,z+.29*s,.879,.137,.137,.02,10);
      b.lathe('glass:#ead09f',3.31,z+.322*s,.878,[[.041,0],[.031,.127],[.04,.139]],6);
    }
  }
  for(const z of tables){
    box(wood,1.92,.441,z,.583,.065,.527);
    for(const s of both) for(const t of both){
      const L=(a,y)=>[1.92+s*a,y,z+t*a*.893];
      rod(wood,L(.247,0),L(.207,.21),.018,.023); rod(wood,L(.207,.21),L(.247,.455),.023,.047);
    }
  }
  // Velvet gathered at the near booth and through the rear arch.
  function drape(P,s) {
    for(let i=0;i<10;i++){
      const pt=(j,y,f)=>P(s*j*f,y,.039*(j%2));
      const k=i%2?'fabric:#a62d20':'fabric:#671d21';
      q(k,pt(i,.19,.04),pt(i+1,.19,.04),pt(i+1,1.34,.016),pt(i,1.34,.016));
      q(k,pt(i,1.34,.016),pt(i+1,1.34,.016),pt(i+1,3.27,.048),pt(i,3.27,.048));
    }
    rod(gold,P(0,1.34,.041),P(.155*s,1.34,.041),.016);
  }
  drape(face(2.667,-3.107,-1,0),-1);
  for(const s of both) {
    box(ivory,axis+s*1.448,0,-13.85,1.214,3.6,.3); drape(face(axis+.848*s,-14.056),-s);
  }
  arch(face(axis,-13.7),.842,1.83,.77,ivory,.3,3.57);
  box('plaster:#e7c599',axis,0,-14.146,1.74,2.748,.076);
  for(const x of columns){
    for(const z of [-8.35,-13.36]){
      box(ivory,x,0,z,.706,3.536,.725); box(stone,x,0,z,.737,.095,.752);
      niche(face(x,z+.364)); niche(face(x+Math.sign(axis-x)*.354,z,Math.sign(axis-x),0));
    }
  }
  // Five scallops over a floor mirror. Shallow second set of objects behind the silvering.
  for(const [z,d] of [[-1.97,2.38],[-10.405,7.59]]) {
    box(ivory,-4.08,0,z,1.08,3.744,d); box(stone,-4.06,0,z,1.09,.093,d);
  }
  for(const z of [-2.49,-7.215,-10.48]) niche(face(-3.54,z,1,0),z!==-7.215);
  box(wood,-3.343,0,-7.489,.375,1.213,.62);
  box('#9e7756',-4.59,.01,-4.885,.05,3.57,3.49);
  box('#20202b',-4.51,.29,-4.49,.105,.737,2.06);
  box('wood:#462920',-4.37,.711,-4.6,.416,.06,1.38);
  arch(face(-4.293,-4.566,1,0),.931,1.956,.829,stone,.103,3.5);
  drape(face(-4.413,-3.71,1,0),1); niche(face(-4.29,-6.035,1,0));
  box(stone,-4.365,0,-6.035,.15,3.52,1.076);
  box(stone,-4.365,0,-3.398,.15,3.52,.479);
  box(light,-4.037,3.466,-4.845,.81,.047,2.84);
  for(let i=0;i<5;i++){
    const z=-3.505-.69*i;
    arch(face(-3.54,z,1,0),.345,2.743,.53,ivory,.143,3.745);
    box('glass:#cdb995',-3.707,.059,z,.017,3.25,.684);
    if(i>0) {
      box('#795844',-3.691,.062,z+.345,.007,2.66,.012);
      box(milk,-3.604,2.722,z+.345,.16,.069,.154);
      rod(stone,[-3.598,2.731,z+.345],[-3.598,2.588,z+.345],.08,.017);
    }
  }
  box(stone,-3.627,0,-4.885,.214,.065,3.45);
  for(const z of [-3.152,-6.621]) for(let i=-1;i<=1;i++) rod(milk,[-3.55,.085,z+.043*i],[-3.55,3.49,z+.043*i],.031);
  function candle(x,z,h,y=0){
    b.disc('#ffe4b2',x,z,y,.06,.06,h,7);
    rod('glow:#fff7d6',[x,y+h,z],[x+.009,y+h+.058,z],.021,.001,4);
  }
  for(let i=0;i<11;i++){
    const z=-3.801-i*.214,h=.221+.092*sin(i*2.39);
    candle(-3.426+.124*cos(2.44*i),z,h);
    candle(-3.92-.124*cos(2.44*i),z,h,.014);
  }
  // Folded blades of the tall bamboo arrangements and the two snake plants.
  function leaf(x,y,z,t,r,h,w){
    const p=(u,v,d)=>[x+cos(t)*u-sin(t)*v,y+d,z+sin(t)*u+cos(t)*v];
    for (const s of both) q(s===1?green:'#627431',p(0,0,0),p(.44*r,s*w,h*.57),p(r,0,h),p(.6*r,0,h*.54));
  }
  for(const z of [-3.501,-6.26]){
    for(let i=0;i<8;i++){
      const x=-3.36+.056*cos(i*2.4),u=z+.069*sin(i*2.4);
      rod('#708345',[x,0,u],[x,1.097,u],.016,.011,4);
      for(let j=0;j<3;j++){
        const h=.163+j*.305+.066*sin(i*7+j);
        rod(gilt,[x,h,u],[x,h+.019,u],.019,.019,3);
      }
    }
    b.lathe('glass:#bca777',-3.36,z,0,[[.088,0],[.086,.892],[.113,.962]],9);
    for(let i=0;i<42;i++)leaf(-3.36,1,z,i*2.4,.15+.218*(1+sin(i))*.5,.249+.201*cos(5*i),.063);
  }
  for(const x of columns){
    const z=-7.716, s=Math.sign(axis-x);
    for(const u of both) for(const v of both) box(shade,x+.155*u,0,z+.155*v,.045,.086,.045);
    b.lathe(ivory,x,z,.052,[[.239,0],[.313,.339],[.272,.337]],8);
    b.disc('#624634',x,z,.35,.27,.27,.029,8);
    for(let i=0;i<29;i++)leaf(x+.078*cos(i),.37,z+.073*sin(i),i*2.4,.184+.064*cos(i),.544+.16*sin(1.47*i),.048);
    for(let i=0;i<4;i++) candle(x+s*.454,z-i*.171,.125+i*.069);
  }
  // Stepped ivory island and the dense oval bouquet, tall spikes in the centre.
  b.lathe(stone,axis,island,0,[[1.54,0],[1.54,.065],[1.509,.091],[1.509,.123],[1.474,.136]],36,.671);
  b.lathe(ivory,axis,island,.125,[[1.48,0],[1.48,.727],[1.55,.79]],36,.671);
  b.disc(gilt,axis,island,.911,1.58,1.059,.024,36);
  b.disc(milk,axis,island,.932,1.595,1.073,.052,36);
  b.lathe(green,axis,island,.982,[[1.532,0],[1.382,.078],[.486,.173],[0,.312]],32,.678);
  const petals=['#8c2431','#fff7d5','#e7a24f','#b63925','#f7dec5','#802539','#e5b16a','#faf5da'];
  for(let i=0;i<196;i++){
    const t=i*2.4,r=sqrt(i/196),x=axis+1.516*r*cos(t),z=island+1.015*r*sin(t);
    const y=1.049+.232*(1-r)**2+.068*sin(i*5)**2;
    const p=(a,k,h)=>[x+k*cos(a),y+h-k*r*cos(a-t)*.64,z+k*sin(a)];
    for(let j=0;j<5;j++){
      const a=t+1.2566*j;
      q(petals[i%8],p(a,0,0),p(a-.67,.081,.017),p(a,.114,.072),p(a+.67,.08,.019));
    }
    q(gold,p(0,.038,.023),p(1.57,.038,.023),p(3.14,.038,.023),p(4.71,.038,.023));
    if(i%2)leaf(x,y-.11,z,t+.5,.212,.158,.044);
  }
  for(let i=0;i<23;i++){
    const t=i*2.4, x=axis+.403*cos(t),z=island+.306*sin(t);
    leaf(axis,1.24,island,t,.527,.313+.137*sin(i*4.3),.038);
    rod(i%2?gold:'#f9e3ac',[x,1.203,z],[x+.267*cos(t),1.46+.092*cos(i),z+.234*sin(t)],.038,.003,4);
  }
  // Chandelier: two tiers of arms with lamp shades, pendants and crystal swags.
  const C=(a,r,y)=>[axis+r*cos(a),y,island+r*sin(a)];
  b.lathe(milk,axis,island,3.665,[[0,.003],[.835,.003],[.862,-.018],[.899,-.018],[.94,.054]],32);
  b.lathe(gold,axis,island,1.854,[[.011,0],[.173,.239],[.067,.36],[.242,.592],[.07,.71],[.168,.988],[.032,1.24],[.032,1.756],[.216,1.819]],12);
  for(let i=0;i<18;i++){
    const t=2*PI*i/18, r=i%2?.429:.752, h=i%2?2.977:2.694;
    const path=[C(t,0,h-.204),C(t,r*.68,h-.265),C(t,r,h-.152),C(t,r,h)];
    for(let j=0;j<3;j++) rod(gold,path[j],path[j+1],.022,j===2?.06:.017);
    lamp(...C(t,r,h)); drop(...path[2],.166);
    for(let j=0;j<3;j++){
      const point=k=>C(t,r*(.681-.179*k),h-.264-.124*k);
      rod(gilt,point(j),point(j+1),.012,.013,4); drop(...point(j+1),.115+.043*(i%3));
    }
  }
  drop(...C(0,0,1.86),.113);
}
