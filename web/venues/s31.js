// Balad: 2629345/44 & 1093018 street; 1093017/16/12 service court;
// 1093015/14 & reviews 45695/94 room; 314828/27/26 gallery.
// CafeYab: 9--83 wider view of 45694; 7--122 cases; 6--153 jade boat.
export const venue = {
  name: 'Amitis Museum Cafe', fa: 'کافه موزه آمیتیس',
  photos: ['https://balad.ir/p/PqI4ZD20hyTULQ/gallery', 'https://www.cafeyab.com/guide/amitis-museum-cafe'],
  observed: 'Both listings give No. 19, E’rabi 3, North Kheradmand, Tehran; Balad pin within 1 m. Paired cup and crystal signs, bamboo, wood-lined court with espresso hatch, black sculpture shelves cut by a sweeping grey partition, Chesterfield, pierced dome lights, standing amethyst, freestanding glass cases and staggered mineral niches.',
  estimated: 'Scaled from chairs and doors. Combines the older wide view with later upholstered seats, carvings and geode. Court shortened and levelled; flanking walls, window spacing and the connection through the curtained end to a condensed gallery inferred. Upper storeys omitted; miniatures and specimens simplified.',
  width: 6.8, depth: 13.96, entry: 0,
  eye: [-2.65,-7.50,-.16], aim: [2.87,-7.03],
  solids: [
    [-3.32,-6.98,.08,6.98],[3.32,-6.98,.08,6.98],[0,-13.88,3.4,.08],
    [-2.07,-.38,1.33,.38],[2.07,-.38,1.33,.38],[-2.69,-2.62,.55,1.88],
    [-1.6,-1.34,.49,.59],[-1.53,-3.07,.42,.99],[2,-2.89,1.29,1.35],[1.35,-.972,.414,.153],
    [-2,-4.58,1.26,.08],[2,-4.58,1.26,.08],[1.1,-4.78,.37,.14],
    [-1.535,-4.9,.215,.215],[2.26,-5.06,.782,.339],[2.747,-6.68,.478,1.04],
    [3.08,-8.8,.16,1.13],[.14,-7.365,.77,.77],[.63,-9.075,.46,.46],
    [1.164,-9.264,.219,.246],[.102,-8.87,.214,.24],[.442,-9.61,.226,.237],
    [-.364,-8.98,.23,.24],[-1.56,-8.99,.9,.9],[-2.22,-6.04,.3,.3],[-2.69,-5.22,.44,.44],
    [3.17,-10,.07,.07],[-.745,-10,2.495,.07],[0,-13.65,3.24,.15],[-3.1,-11.8,.14,1.73],
    ...[-1.64,0,1.64].map(x => [x,-11.86,.42,.28]), ...[-.82,.82].map(x => [x,-11.86,.16,.16])
  ],
};

export function draw(b, sign) {
  const {sin,cos,PI} = Math, pair = [-1,1], box = b.box.bind(b), q = b.quad.bind(b), floor = b.floor.bind(b);
  const rod = (k,a,d,r=.013,t=r,n=5) => b.rod(k,a,d,r,t,n);
  const disc = (k,x,y,z,r,h,n=12,d=r) => b.disc(k,x,z,y,r,d,h,n);
  const dark = '#19161a', ash = 'plaster:#302c2e', iron = 'metal:#362b29', glass = 'glass:#9daead';
  const oak = 'wood:#b67b49', walnut = 'wood:#683b27', chestnut = 'wood:#965733', honey = 'wood:#cb955f';
  const brass = 'metal:#c6a066', leather = '#30201d', gold = 'glow:#ffcb6e', milk = '#efe1c0';
  const books = ['#9a4332','#ae8358','#e6cf9a','#444854','#644132'];
  box('concrete:#63584e',0,-.16,-6.98,6.8,.152,13.96);
  for(let i=0;i<50;i++){
    const z=-4.59-i*.1872;
    for(let j=0;j<4;j++) floor(['wood:#bf9269','wood:#cb9f74','wood:#d0aa81','wood:#bb906c'][(i*3+j)%4],(j-1.5)*1.7,z,1.697,.186,0);
  }
  for(const s of pair) box(ash,3.32*s,0,-6.9,.16,2.66,13.8);
  box('concrete:#474140',0,2.66,-9.23,6.8,.23,9.46);
  floor(dark,0,-7.3,6.48,5.2,2.655);
  box(ash,0,0,-13.88,6.8,2.66,.16);
  // Broken lower edge of the vertical timber lining, beside the curtained opening.
  box('plaster:#77706c',-.79,0,-10,4.90,2.66,.14);
  box(ash,2.45,2.26,-10,1.58,.4,.14);
  for(let i=0;i<30;i++){
    const y=1.04+.23*sin(i*1.14)+.13*cos(i*2.7), x=1.578-i*.163;
    box(i%3?honey:oak,x,y,-9.9,.16,2.65-y,.05+(i%4)*.009);
  }
  for(const s of pair) for(let j=0;j<4;j++) rod(j%2?'fabric:#a29a8f':'fabric:#8c857c',[2.45+s*(.746+j*.03),0,-9.84],[2.45+s*(.738+j*.028),2.27,-9.925],.04,.032);
  // The grey sweep runs up the wall into the rounded dropped ceiling over the settee.
  floor('#232124',3.1,-7.3,.25,5.18,.002);
  const edge = [[0,-7.48],[.2,-7.63],[.42,-7.72],[.68,-7.755],[.94,-7.71],[1.13,-7.59],[1.27,-7.42],[1.39,-7.19],[1.48,-6.84],[1.56,-6.62],[1.67,-6.43],[1.8,-6.32],[1.97,-6.28],[2.1,-6.31],[2.25,-6.43],[2.4,-6.65],[2.55,-6.71]];
  box('#161519',3.22,0,-7.3,.04,2.66,5.26);
  for(let i=1;i<edge.length;i++){
    const [y,z]=edge[i-1],[h,t]=edge[i];
    q('plaster:#968a7e',[3.13,y,z],[3.13,h,t],[3.13,h,-4.65],[3.13,y,-4.65]);
    q('#695c54',[3.13,y,z],[3.2,y,z],[3.2,h,t],[3.13,h,t]);
  }
  box('plaster:#938777',2.06,2.54,-5.65,2.27,.11,2.04);
  const eave = (i,h) => [2.06+1.135*cos(i*PI/18),h,-6.67-1.02*sin(i*PI/18)];
  for(let i=0;i<18;i++){
    q('#998b79',[2.06,2.54,-6.67],eave(i,2.54),eave(i+.5,2.54),eave(i+1,2.54));
    q('#524943',eave(i,2.54),eave(i+1,2.54),eave(i+1,2.65),eave(i,2.65));
  }
  for(const x of [2.8,2.12,1.36]) for(const z of [-5.14,-6.57,-7.16]) disc('glow:#ffe5bd',x,2.533,z,.057,.003,8);
  // Five open shelves. The small carvings have turned bases, waists, heads and long noses.
  const figure = (x,y,z,h,c) => {
    b.lathe(c,x,z,y,[[.2,0],[.2,.07],[.1,.1],[.18,.51],[.103,.67],[.17,.82],[.12,.98],[0,1]].map(([r,v])=>[r*h,v*h]),4);
    rod(brass,[x-.13*h,y+.86*h,z],[x-.205*h,y+.73*h,z],.013,.006,3);
    if(h>.268) for(const s of pair) rod(c,[x,y+.56*h,z+s*.127*h],[x-.119*h,y+.29*h,z+s*.153*h],.045*h,.031*h,3);
  };
  for(const [i,t] of [-7.72,-7.62,-7.08,-6.33,-6.48].entries()){
    const y=.59+i*.397;
    box(oak,3.065,y,(t-9.81)/2,.28,.027,t+9.81);
    for(const z of [-9.56,t-.14]) rod(iron,[3.19,y-.15,z],[2.97,y,z],.012);
    for(let j=0;j<(i>1?6:3);j++) {
      const z=-9.53+(t+9.82)*(j/(i>1?6.6:4));
      figure(3.06,y+.028,z,.223+.102*cos(i*2+j*4.9)+(i===4?.073:0),[walnut,'#593724',oak,brass,'#353435'][(j*3+i)%5]);
    }
    if(i<2){
      box(brass,3.057,y+.03,-8.09,.043,.296,.36);
      box(milk,3.031,y+.06,-8.09,.012,.235,.31);
      for(let j=0;j<5;j++) box(walnut,3.021,y+.094+j*.034,-8.09,.006,.003,.257);
      for(let j=0;j<4;j++) box(books[j],3.003,y+.03,-8.52-j*.052,.16,.23+.03*sin(j),.048);
    }
  }
  figure(2.992,0,-8.02,.58,oak);
  // Black Chesterfield: rolled ends, piping, quilted back and brass-footed front.
  box(leather,2.72,.135,-6.68,.78,.26,2.03);
  box('#221819',2.987,.34,-6.68,.2,.485,1.9);
  for(let j=0;j<10;j++) for(let i=0;i<2;i++){
    const z=-7.409+j*.162,y=.538+i*.18;
    q('#452e27',[2.88,y-.106,z],[2.856,y,z-.084],[2.88,y+.106,z],[2.856,y,z+.084]);
    q('#a57850',[2.85,y-.011,z],[2.85,y,z+.012],[2.85,y+.011,z],[2.85,y,z-.012]);
  }
  for(const s of pair){
    const z=-6.68+s*.92;
    box('#402a24',2.62,.38,-6.68+s*.393,.565,.08,.776);
    box(leather,2.687,.33,z,.77,.285,.205);
    rod(leather,[3.08,.64,z],[2.29,.64,z],.146,.115,12);
    rod(brass,[2.288,.64,z],[2.28,.64,z],.108,.102,12);
    rod(leather,[2.279,.64,z],[2.27,.64,z],.1,.098,12);
    rod(brass,[2.39,0,z],[2.39,.14,z],.017,.04);
    box('fabric:#a17b55',2.773,.46,z-s*.32,.16,.329,.32);
    for(let i=0;i<5;i++) for(let j=0;j<5;j++) {
      const v=z-s*.32+(i-2)*.059,y=.507+j*.059;
      q('#583b33',[2.69,y-.022,v],[2.69,y,v+.022],[2.69,y+.022,v],[2.69,y,v-.022]);
    }
  }
  for(const y of [.205,.375]) box(brass,2.324,y,-6.68,.011,.008,1.83);

  // Splayed feet, fan spindles and bowed crest rails; camel tubs in the geode corner.
  function chair(x,z,a,tub) {
    const p=(u,v,h)=>[x+u*cos(a)-v*sin(a),h,z+v*cos(a)+u*sin(a)];
    for(const i of pair) for(const j of pair) rod(walnut,p(.18*i,.173*j,0),p(.135*i,.134*j,.44),.013,.024,3);
    const seat=tub?'fabric:#c68f6c':walnut;
    disc(seat,x,.412,z,tub?.24:.207,tub?.085:.038,10);
    if(!tub) for(let j=-2;j<=2;j++) rod(walnut,p(.155-j*j*.012,j*.07,.436),p(.239-j*j*.013,j*.092,.856),.012,.017,3);
    const back=(a,h)=>p(.262*cos(a)-.024,.238*sin(a),h);
    for(let i=-4;i<4;i++){
      const a=i*(tub?.36:.26),d=(i+1)*(tub?.36:.26);
      q(seat,back(a,tub?.45:.817),back(d,tub?.45:.817),back(d,.888-d*d*.059),back(a,.888-a*a*.059));
    }
  }
  function table(x,z,r,angles,tub=false) {
    const c=z>-4.5?iron:walnut;
    b.lathe(c,x,z,.68,[[0,0],[r-.009,0],[r,.038]],16);
    b.lathe(c===iron?c:chestnut,x,z,.718,[[r,0],[r-.009,.025],[0,.025]],16);
    b.lathe(c,x,z,.088,[[.085,0],[.054,.129],[.038,.3],[.08,.46],[.065,.51],[.17,.594]],7);
    for(let j=0;j<3;j++) rod(c,[x,.211,z],[x+.28*cos(j*2.094),.02,z+.28*sin(j*2.094)],.044,.02,4);
    for(const a of angles) chair(x+(r+.106)*cos(a),z+(r+.106)*sin(a),a,tub);
    if(angles.length) {
      box(z>-4.5?'#bc6b6e':leather,x,.744,z,.203,.013,.26);
      floor(z>-4.5?'#edb0af':milk,x,z,.19,.246,.758);
      for(let j=0;j<5;j++) floor('#88634f',x-.025,z-.081+j*.029,.11,.004,.759);
    }
  }
  const four=[0,PI/2,PI,-PI/2];
  table(.14,-7.365,.551,four.map(a=>a+.785)); table(2.26,-5.06,.339,[0,PI]);
  table(.63,-9.075,.46,[PI-.37,-.34,-1.91]); table(-1.56,-8.99,.485,four,true);
  floor('#433d39',1.715,-7.764,.24,.24,.004);
  // Hammered bronze hemispheres. Light from a single diffuser behind each field of pinholes.
  for(const [x,z,r,y] of [[.14,-7.365,.249,1.735],[.63,-9.075,.218,1.755],[-.364,-8.98,.226,1.94],[2.26,-5.06,.128,1.745]]) {
    rod(dark,[x,y+r*.88,z],[x,2.659,z],.007,.007,4);
    b.lathe('metal:#583b24',x,z,y,[[r,0],[r*.966,r*.26],[r*.84,r*.5],[r*.64,r*.68],[r*.37,r*.81],[0,r*.88]],16);
    disc(gold,x,y-.008,z,r*.975,.009,16);
    for(let i=0;i<78;i++){
      const a=i*2.4,u=(i+.5)/83,l=r*Math.sqrt(1-u*u)*1.018, k=.003+.003*(i%3);
      const p=(v,h)=>[x+l*cos(a)-v*sin(a),y+.88*r*u+h,z+l*sin(a)+v*cos(a)];
      q(i%2?'#ffde87':'#fff4c9',p(-k,0),p(0,k),p(k,0),p(0,-k));
    }
  }
  // Cathedral amethyst. A chalky cut edge separates the dark rind and the fractured seam.
  box('#282427',-.364,0,-8.98,.46,.484,.46);
  const geode=(i,u,v)=> {
    const w=[.191,.202,.19,.174,.158,.147,.117,.092,.002][i];
    return [-.364+w*(.74*u+.673*v),.485+i*.15,-8.98+w*(.673*u-.74*v)];
  };
  const facets=['#70436e','#c69db6','#e6b984','#86587c','#c298c5','#6a4978','#a9849a','#f7dda4'];
  for(let i=0;i<8;i++){
    const p=(j,h)=>geode(h,cos(j*.393),sin(j*.393));
    for(let j=0;j<8;j++) q(j%2?'stone:#344940':'stone:#3f554d',p(j,i),p(j+1,i),p(j+1,i+1),p(j,i+1));
    for(const s of pair) q('stone:#e5ccad',geode(i,s,0),geode(i,s*.84,0),geode(i+1,s*.84,0),geode(i+1,s,0));
    const cut=(h,j)=>geode(h,.21*j+(1-j*j/16)*.085*cos(h*4+j*9),(1-j*j/16)*(.17+.37*sin(17*h+j*9)));
    for(let j=-4;j<4;j++) {
      const a=cut(i,j),c=cut(i+1,j+1);
      q(facets[(17+i*3+j)%8],a,cut(i,j+1),c,c);
      q(facets[(10+i*7-j)%8],a,c,cut(i+1,j),a);
    }
  }
  rod(brass,[-.364,1.935,-8.98],[-.454,1.81,-8.93],.013,.024);
  disc(gold,-.454,1.795,-8.93,.025,.02,6);

  // Patio glazing, open door and TV over the narrow bookcase.
  box(ash,0,2.24,-4.58,6.48,.42,.16);
  box(ash,-1.99,0,-4.58,2.5,2.24,.16); box(ash,1.09,0,-4.58,.7,2.24,.16);
  for(const x of [3.19,2.36,1.47]) box('#b7afa0',x,0,-4.58,.058,2.24,.105);
  for(const y of [.04,.85,2.18]) box('#cbbfa9',2.34,y,-4.58,1.77,.061,.118);
  q(glass,[3.19,0,-4.57],[1.47,0,-4.57],[1.47,2.22,-4.57],[3.19,2.22,-4.57]);
  for(const s of pair) box(walnut,s*.724,0,-4.57,.087,2.24,.2);
  box(walnut,0,2.18,-4.58,1.45,.07,.17);
  for(const x of [1.425,.795]) box(oak,x,0,-4.793,.023,1.42,.258);
  for(let i=0;i<5;i++){
    box(oak,1.11,.07+i*.33,-4.79,.65,.023,.255);
    if(i<4) for(let j=0;j<4;j++) box(books[(i+j)%5],1.11+(i%2?1:-1)*(.265-j*.056),.094+i*.33,-4.808,.045,.244+.045*sin(i-j),.166);
  }
  box('#181619',1.11,1.47,-4.78,1.01,.57,.103);
  box('#273032',1.11,1.496,-4.838,.961,.52,.014);
  const leaves=(x,y,z,r,h,n)=>{
    for(let j=0;j<n;j++){
      const a=j*2.4+y,u=r*cos(a),v=r*sin(a),t=h*(.49+.51*sin(j*9)),k=.067+t*.052;
      q(['#37533a','#66943e','#879943','#4a7034'][j%4],[x,y,z],[x+.48*u-k*v,y+.71*t,z+.48*v+k*u],
        [x+u,y+.53*t-h*.16,z+v],[x+.51*u+k*v,y+.71*t,z+.51*v-k*u]);
    }
  };
  b.lathe('#564f41',-1.535,-4.9,0,[[.13,0],[.21,.48],[.205,.55]],9);
  leaves(-1.535,.55,-4.9,.47,1.23,37);
  table(-2.69,-5.22,.398,[]);
  for(const s of pair) {
    box(chestnut,-2.67+s*.132,.743,-5.22,.022,.21,.17);
    rod(oak,[-2.67+s*.2,.913,-5.31],[-2.67,1.12,-5.31],.016);
  }
  // Thin, brass-edged case on the rug; the museum tables use cool strip-lit versions.
  function vitrine(x,z,y,w,h){
    box('#c5a77d',x,y-.08,z,w,.08,.54);
    floor(glass,x,z,w,.54,y+h);
    for(const s of pair) {
      const u=x+s*(w/2-.006),v=z+s*.264;
      q(glass,[u,y,z-.264],[u,y,z+.264],[u,y+h,z+.264],[u,y+h,z-.264]);
      q(glass,[x-w/2,y,v],[x+w/2,y,v],[x+w/2,y+h,v],[x-w/2,y+h,v]);
      box(y>.5?'glow:#d9ebff':brass,x,y+h-.01,v,w,.008,.009);
      for(const t of pair){
        box(brass,u,y,z+t*.264,.006,h,.006);
        if(y>.5) rod('#493c39',[u-s*.041,0,z+t*.215],[u-s*.041,y-.08,z+t*.215],.013,.028,4);
      }
    }
  }
  floor('fabric:#853d32',-2.22,-6.04,1.16,1.58,.002);
  floor('fabric:#ac7442',-2.22,-6.04,1.07,1.49,.004);
  floor('fabric:#76382c',-2.22,-6.04,1.023,1.444,.006);
  vitrine(-2.22,-6.04,.09,.58,.555);
  disc(iron,-2.22,.09,-6.04,.125,.095,9);
  b.lathe('stone:#b9a885',-2.22,-6.04,.185,[[.074,0],[.114,.035],[.116,.19],[.093,.182],[.079,.077]],8);
  box(iron,-2.22,.645,-6.04,.137,.072,.118);
  rod('#332d36',[-2.22,.704,-6.04],[-2.156,.968,-6.12],.071,.137,6);

  // A shorter section of the mineral gallery. Staggered dark niches, specimen plinths
  // and a central run of cases, aligned with the brass grid and blue perimeter lights.
  box('plaster:#98918d',0,2.593,-11.94,6.48,.061,3.72);
  for(let i=-5;i<=5;i++) box(brass,i*.593,2.579,-11.94,.014,.017,3.72);
  for(let j=-2;j<=2;j++) box(brass,0,2.579,-11.94+j*.62,6.48,.017,.016);
  for(const x of [-1.48,.89]) floor('glow:#fffae8',x,-11.63,.58,.599,2.584);
  const minerals=['#edbd5b','#a18bb5','#949f6c','#e1dcca','#b6845d','#70988d','#ffecb4'];
  for(let i=0;i<17;i++){
    const side=i>10,x=side?-3.11:(i-5)*.546,z=side?-10.404-(i-11)*.554:-13.664;
    const panel=(c,y,w,h,d,f)=>{
      const p=(u,v)=>[x+(side?f:u),v,z+(side?u:f)];
      if(d<.02) q(c,p(-w/2,y),p(w/2,y),p(w/2,y+h),p(-w/2,y+h));
      else box(c,x+(side?f:0),y,z+(side?0:f),side?d:w,h,side?w:d);
    };
    panel('plaster:#756a6c',0,.541,2.57,.243,0);
    const m=.284+(i*3%5)*.113;
    panel('#18171e',m,.458,1.491,.014,.126);
    for(let j=0;j<4;j++){
      const y=m+j*.367,c=minerals[(i*4+j)%7],h=.155+.108*cos(i*j+j+3);
      panel('#b6a48b',y,.454,.033,.077,.154);
      b.lathe(c,x+(side?.167:0),z+(side?0:.167),y+.033,[[.083,0],[.113,h*.47],[0,h*1.07]],4,.67);
      panel('glow:#fbe8b6',y+.345,.073,.009,.017,.185);
    }
    panel(glass,m,.48,1.5,.008,.286);
    if(i%2===0) disc('glow:#7db9ff',x+(side?.31:0),2.564,z+(side?0:.31),.057,.012,7);
  }
  for(const x of [-1.64,0,1.64]) vitrine(x,-11.86,.824,.81,.795);
  for(const s of pair) {
    box(walnut,.82*s,0,-11.86,.32,.812,.32);
    for(let i=0;i<9;i++){
      const x=s*1.64+.219*sin(i*2.43);
      rod(s<0?'stone:#c8b99a':minerals[i%3?0:6],[x,.826,-11.86],[x+.07*sin(i),1.107+.136*cos(i)*s,-11.86+.113*cos(5*i)],.082,.041,4);
      if(i<3) rod(milk,[.82*s,.812,-11.86],[.82*s+.078*sin(4*i),.9+.068*cos(4*i),-11.86],.076,.052,4);
    }
  }
  // Carved green dragon boat (6--153).
  const jade='stone:#727c3d', rim='#abb25a';
  disc(dark,0,.825,-11.86,.34,.063,10,.145);
  b.lathe(jade,0,-11.86,.888,[[.218,0],[.253,.074],[.288,.114],[0,.114]],8,.37);
  for(const i of [-1,0,1]){
    box(jade,i*.164,.996,-11.86,.084,.269-.069*i*i,.12);
    for(let j=0;j<3;j++) box(rim,i*.164,1.085+j*.091-.057*i*i,-11.86,.149-.019*j,.027,.154);
    rod(jade,[i*.164,1.142,-11.86],[i*.164,1.425-.078*i*i,-11.86],.012,.006,4);
  }
  rod(jade,[.198,.937,-11.86],[.278,1.123,-11.86],.066,.029);
  rod(rim,[.258,1.133,-11.86],[.36,1.14,-11.86],.037,.019);

  // Looking out through the court in 1093012: two tables, carved mask and hanging bowl.
  const cedar='wood:#975e41', pine='wood:#a67b59', coffee='wood:#553830';
  for(let i=0;i<10;i++) for(let j=0;j<14;j++){
    const x=-1.98+i*.32,z=-.16-j*.321,odd=(i+j)%2;
    floor(odd?'wood:#665d59':'wood:#514f50',x,z,odd?.314:.317,odd?.318:.315,0);
    floor('#403c3d',x,z,odd?.005:.314,odd?.316:.005,.002);
  }
  box(coffee,-2.69,0,-2.55,1.1,2.52,3.9);
  for(let i=0;i<14;i++){
    const y=.023+i*.177;
    q(i%3?cedar:pine,[-2.132,y,-4.5],[-2.132,y,-.6],[-2.132,y+.172,-.6],[-2.132,y+.172,-4.5]);
  }
  for(const z of [-.62,-4.38]) box(cedar,-.56,2.545,z,3.53,.152,.133);
  for(let j=0;j<16;j++) box(pine,-.58,2.7,-.246-j*.274,3.5,.07,.114);
  for(const x of [-2.204,.978]) box(walnut,x,2.47,-2.384,.104,.121,4.22);
  table(-1.53,-3.07,.335,[PI/2,-PI/2]); table(-1.6,-1.34,.329,[]);
  box('#edabaa',-1.6,.743,-1.34,.181,.009,.256);
  box(pine,-1.5,.404,-.892,1.05,.062,.27);
  for(const x of [-1.935,-1.073]) box(walnut,x,0,-.892,.067,.407,.25);
  b.lathe('#384e40',.16,-2.99,2.019,[[0,0],[.094,.019],[.251,.163],[.247,.182]],12);
  for(const s of pair) rod(iron,[.16+.2*s,2.199,-2.99],[.16+.2*s,2.72,-2.99],.006);
  for(const [z,y,r] of [[-1.69,1.65,.21],[-2.09,1.21,.1]]){
    b.ball(oak,-2.111,y,z,r*.42,1.39*r,r,7);
    rod(chestnut,[-2.04,y+r*.49,z],[-1.956,y-.06,z],r*.14,r*.234);
    for (const s of pair) rod(walnut,[-2.023,y+.052,z+s*.023],[-2.065,y+.081,z+s*r*.85],.021,.009);
  }
  // Turf-topped service stall on the other side. Hatch faces -X.
  box(honey,2.57,0,-2.89,.114,2.27,2.624);
  for(const z of [-1.6,-4.18]) box(cedar,1.97,0,z,2.5,2.29,.115);
  box(pine,1.98,2.265,-2.89,2.56,.087,2.69);
  floor('fabric:#65804b',1.98,-2.89,2.55,2.68,2.355);
  box(walnut,.91,0,-2.89,.36,.929,2.47);
  for(let i=0;i<16;i++) box(i%3?cedar:pine,.729,.079,-1.729-i*.154,.044,.786,.15);
  for(const z of [-1.73,-1.84,-1.95,-3.99]) box(coffee,.79,.93,z,.148,1.342,.091);
  box(coffee,.94,.924,-2.89,.49,.063,2.48);
  box(cedar,1.163,.923,-2.89,.155,.216,2.46);
  box(coffee,1.191,1.128,-2.89,.253,.03,2.46);
  box('#423839',1.16,1.158,-2.58,.15,.058,.116);
  floor('#89b5c5',1.15,-2.58,.08,.096,1.218);
  for(const z of [-2.24,-2.55]) box(chestnut,.891,.991,z,.303,.026,.188);
  floor(milk,.89,-2.55,.116,.14,1.018);
  figure(.86,.99,-3.734,.543,chestnut);
  rod(oak,[.772,1.217,-3.664],[.788,1.485,-3.861],.025);
  // Espresso machine, steel drip tray, stacked cups and two rows of canisters.
  const steel='metal:#b9babc';
  box(steel,2.185,0,-2.89,.594,.91,2.385); box(dark,2.178,.9,-2.89,.628,.047,2.39);
  box(dark,2.231,.947,-3.18,.374,.43,.854); box(steel,2.009,1.037,-3.18,.096,.244,.783);
  box(steel,1.95,.985,-3.18,.244,.046,.832); box(iron,2.08,1.274,-3.18,.517,.112,.88);
  for(const z of [-3.34,-3.02]){
    box('#466c87',1.817,1.301,z,.012,.056,.152);
    for(let i=-1;i<=1;i++) box('glow:#cae7ff',1.807,1.317,z+.045*i,.009,.017,.023);
    disc(iron,1.918,1.212,z,.059,.073,7);
    rod(dark,[1.912,1.23,z],[1.73,1.207,z],.016,.025);
    b.lathe('#494647',2.006,z,1.386,[[.068,0],[.048,.084],[0,.084]],7);
  }
  for(const y of [1.525,1.93]) {
    box(walnut,2.389,y,-2.89,.238,.027,2.384);
    for(let i=0;i<10;i++){
      const z=-3.776+i*.193;
      disc(i%3?'#44302a':'#947059',2.38,y+.028,z,.061,.17,6);
      disc(i%2?steel:brass,2.38,y+.198,z,.063,.015,6);
    }
  }
  // The white web hanging in the serving window.
  const hoop=(a,r)=>[.846,1.975+r*cos(a*PI/6),-2.85+r*sin(a*PI/6)];
  for(let i=0;i<12;i++){
    q(milk,hoop(i,.153),hoop(i,.163),hoop(i+1,.163),hoop(i+1,.153));
    q(milk,hoop(i,.153),hoop(i,.157),hoop(i+5,.157),hoop(i+5,.153));
  }
  for(let i=-1;i<=1;i++){
    const p=hoop(6+i,.155);
    rod(milk,p,[.846,1.677,p[2]],.002,.002,3);
    rod(coffee,[.846,1.683,p[2]],[.846,1.53+.069*i*i,p[2]-.015],.016,.003,4);
  }
  rod(milk,hoop(0,.162),[.846,2.265,-2.85],.003);
  disc(gold,1.464,2.25,-3.55,.083,.012,8);

  // Brick gate and two slatted planting boxes. Long pointed bamboo leaves form a screen.
  for(const s of pair) {
    box('brick:#d0a47b',s*2.744,0,-.32,1.012,2.51,.592);
    box('stone:#e7ceb1',s*2.742,2.512,-.316,1.1,.071,.63);
    for(const x of [.769,2.215,3.306]) box(coffee,s*x,0,-.601,.094,2.574,.133);
    box(coffee,s*1.508,.046,-.359,1.408,.427,.58);
    for(let j=0;j<4;j++) box(j%2?pine:'wood:#b29370',s*1.508,.063+j*.106,-.053,1.412,.101,.044);
    floor('#3a2a27',s*1.508,-.352,1.35,.49,.475);
    for(let j=0;j<10;j++) {
      const x=s*(.947+.122*j),z=-.384+.045*sin(j*6.92),y=s>0?2.16+.172*cos(3*j):1.155+.245*sin(j+2);
      rod('#646439',[x,.477,z],[x+.088*sin(j),y,z],.014,.006,4);
      for(let i=0;i<4;i++) leaves(x+.05*sin(j),y-.079-(s>0?.385:.157)*i,z,.307,.36,11);
    }
  }
  for(let i=0;i<13;i++) box(i%3?cedar:pine,-1.49,.18*i,-.681,1.395,.176,.057);
  box(cedar,-1.58,.479,-.939,.837,.143,.223);
  for(let i=0;i<6;i++) leaves(-1.89+.132*i,.566,-.948,.241,.91+.2*cos(i),19);
  for(const x of [1.08,1.35,1.62]){
    box('#e59422',x,0,-.972,.259,.041,.262);
    b.lathe('#ffae27',x,-.972,.04,[[.15,0],[.052,.588],[.027,.588]],4);
    rod('#b7442e',[x-.055,.22,-1.05],[x+.055,.358,-1.05],.011,.011,4);
  }
  box(walnut,0,2.376,-.604,4.51,.16,.152);
  // Two black signs: steaming coffee above the swash, stone-and-gem museum higher up.
  const black='metal:#171920',white='#eff6fa';
  box(black,2.13,2.357,.084,.962,.818,.17);
  rod(iron,[2.21,2.43,-.6],[2.21,2.43,.04],.034);
  rod(iron,[2.21,2.52,-.6],[2.21,2.915,.04],.029);
  rod(iron,[1.06,2.493,-.58],[1.06,3.642,-.58],.026);
  rod(iron,[1.06,3.642,-.58],[1.06,3.642,.017],.022);
  rod(black,[1.06,3.642,-.016],[1.06,3.642,.119],.465,.465,32);
  sign(2.267,2.92,.179,.625,.228,'کافه موزه','','transparent',white);
  sign(2.381,2.649,.179,.434,.233,'آمیتیس','','transparent',white);
  sign(1.06,3.89,.13,.694,.162,'موزه سنگ و گوهر','','transparent',white);
  sign(1.262,3.448,.13,.34,.188,'آمیتیس','','transparent',white);
  for(const s of pair) {
    const p=(a,h)=>[.997+.12*s*a,3.642+h,.124];
    q('#768497',p(0,-.18),p(1,-.12),p(1.25,.072),p(0,.175));
    q('#adb8be',p(.17,-.106),p(.58,-.127),p(.65,.069),p(.14,.14));
  }
  for(const [x,y,z] of [[1.736,2.551,.176],[.878,3.416,.125]]){
    const p=(i,t)=>[x+i*.045,y+.006*(i-4)**2-.007*t*(8*i-i*i)*.42,z];
    for(let i=0;i<8;i++) q(white,p(i,0),p(i,1),p(i+1,1),p(i+1,0));
  }
  b.lathe(white,1.834,.184,2.684,[[0,0],[.067,.014],[.087,.052],[.096,.146],[.084,.146]],12,.21);
  disc(dark,1.834,2.821,.184,.083,.01,8,.014);
  for(let i=0;i<10;i++){
    const handle=(a,r)=>[1.912+r*sin(a*PI/10),2.759+r*cos(a*PI/10),.184];
    const steam=(a,t)=>[1.83+.021*sin(a*.8)+t,2.85+a*.018,.184];
    q(white,handle(i,.032),handle(i,.053),handle(i+1,.053),handle(i+1,.032));
    q(white,steam(i,0),steam(i,.011),steam(i+1,.011),steam(i+1,0));
  }
  box(iron,2.061,3.223,.167,.393,.07,.193);
  for(const x of [1.964,2.158]) disc('glow:#fff3dc',x,3.212,.188,.057,.011,7);
  box(iron,2.07,3.139,.125,.032,.097,.032);
  box(brass,2.846,2.58,-.14,.033,.195,.033);
  box(gold,2.846,2.73,-.14,.151,.208,.151);
  for(const s of pair) for(const t of pair) box(iron,2.846+s*.077,2.719,-.14+t*.077,.017,.222,.017);
  b.lathe(iron,2.846,-.14,2.939,[[.18,0],[.086,.072],[0,.111]],4);
}
