// Balad: https://balad.ir/p/سام-كافه-tehran-nei-elahiyeh-boulevard_coffee-shop-4RXd8ExwteNKe0/gallery
// In order: review_photo-50266 (aisle), poi_photo-260337 (reverse), review_photo-11239
// (lamps), poi_photo-260338 (bar), review_photo-50267 (glass, prints and wall bracing).
export const section = {
  title: 'Sam Café · first-floor dining room', fa: 'سالن سام کافه فرشته، طبقه اول',
  photos: [
    'https://cdn.balad.ir/crowd-images/review-photo/4lmoLGC72LccAZ.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/4RXd8ExwteNKe0-645458aa115042cfb6c063791a732339.jpg',
    'https://cdn.balad.ir/crowd-images/review-photo/2SRbCkcEwtVRGb.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/4RXd8ExwteNKe0-2aa31277530e4eb6aab62076734a7f7f.jpg',
    'https://cdn.balad.ir/crowd-images/review-photo/3WFZ75jZeD0qKH.jpg'
  ],
  observed: 'A row of black shades and flower vases down joined timber tables. Mismatched chairs face a red banquette and graphic prints on bare blockwork. Ochre cross-braces stand in front of the coffee bar under perforated red joists, pipes and suspended air units.',
  estimated: 'Only the first-floor café dining room could be verified. Spans estimated from the stools and counter; service bay and gallery cropped. Table settings, prints and machinery simplified across views.',
  camera: [-.68, 1.63, 4.52], target: [-.59, 1.47, -.48]
};

export function draw(b, sign) {
  const box = b.box.bind(b), q = b.quad.bind(b), rod = b.rod.bind(b), disc = b.disc.bind(b);
  const iron = 'metal:#292426', red = 'metal:#b84b2a', zinc = 'metal:#aba69b', gold = 'metal:#bb8546';
  const oak = 'wood:#75432a', dark = 'wood:#492b22', white = '#f6efdb', lit = 'glow:#ffe59c', pair = [-1, 1];
  // Stained concrete squares, darker under the furniture; running-bond block returns.
  box('concrete:#474344',1,-.17,-.5,11,.16,12);
  const pave = ['645951','736963','837c72','958b83','a0978d','aaa298'];
  for (let i=0;i<22;i++) for (let j=0;j<24;j++) {
    const x=i*.5-4.25, z=j*.5-6.25, under=Math.abs(z)<3.3 && (x<-1.05 || x>.66 && x<2.5);
    const shade=(x<-3.6 || z<-4 || x>2.9 && x<4.5 && z<0) ? 0 : under ? 1 : z<-2 ? 2 : 3;
    b.floor('concrete:#'+pave[shade+(i*3+j*5+i*j)%3],x,z,.494,.494,0);
  }
  box('concrete:#544e48',-4.59,0,-.5,.18,4.32,12); box('stone:#776353',1,0,-6.56,11,4.32,.12);
  for(let i=0;i<18;i++) for(let j=0;j<26;j++) {
    const y=i*.24+.006, a=-6.5+j*.48-(i%2)*.24, z=Math.max(-6.495,a+.006), t=Math.min(5.495,a+.474);
    if(t>z) q('concrete:#'+['8b857a','9c9488','958f85','a49b8e','8e877d'][(i*3+j*7+i*j)%5],[-4.495,y,z],[-4.495,y,t],[-4.495,y+.228,t],[-4.495,y+.228,z]);
  }
  box('concrete:#998c7b',0,4.32,-.5,9,.2,12);
  box('glass:#c5d6dc',0,0,5.47,9,3.98,.024); box(zinc,0,0,5.42,9,.17,.078);
  for(const z of [-4,5.25]) {
    box('metal:#8d3320',0,3.94,z,9,.38,.16); box(red,0,3.91,z,9,.036,.35);
    for(const x of [-4.21,.86]) box('concrete:#998e7c',x,0,z,.54,4,.54);
  }
  // Hexagonal voids: the web necks in between the two continuous chords.
  for(const x of [-3.6,-2.16,-.72,.72,2.16,3.6]) {
    for(const y of [4.035,4.27]) box(red,x,y,-.5,.115,.05,12);
    for(let i=0;i<32;i++) for(const s of pair) {
      const z=-6.31+i*.375;
      q(red,[x,4.177,z-.038],[x,4.177,z+.038],[x,4.177+s*.095,z+.097],[x,4.177+s*.095,z-.097]);
    }
  }
  for(const x of [-3.2,-2.95,-.43,-.23,-.09,1.94,3.27]) {
    const r=(x===-.43 || x===-3.2) ? .061 : .021;
    rod(r>.05?zinc:iron,[x,3.96,-6.5],[x,3.96,5.5],r);
    for(const z of [-3.4,-1.2,1.2,3.5]) rod(iron,[x,3.96,z],[x,3.96,z+.048],r+.008);
  }
  for(const z of [-3.3,-1.1,1.3,3.6]) {
    rod(iron,[-4.48,3.82,z],[4.5,3.82,z],.024); rod(zinc,[-4.48,3.746,z+.1],[4.5,3.746,z+.1],.047);
    for(const x of [-2,1.8]) rod(iron,[x,3.78,z],[x,4.32,z],.012);
  }
  for(const x of [-1.76,2.83]) for(const z of [-4.94,-.4]) {
    box('metal:#605951',x,3.52,z,.45,.28,1.78); box(iron,x,3.49,z,.49,.038,1.82);
    for(let i=-2;i<=2;i++) box(zinc,x,3.483,z+i*.34,.39,.01,.255);
    for(const s of pair) rod(zinc,[x,3.8,z+s*.74],[x,4.32,z+s*.74],.009);
  }
  for(const s of pair) {
    rod(iron,[s*1.16,3.38,-2.6],[s*1.16,4.32,-2.6],.009);
    rod('glow:#fffae5',[-1.42,3.37,-2.6+s*.05],[1.42,3.37,-2.6+s*.05],.021);
  }
  // Box sections in the cross and the wall chevron. Keep separate light and shadow faces.
  function brace(p, run, rise, width, face) {
    const k=width/Math.hypot(run,rise)/2, a=(u,v,w)=>p(u*run-v*rise*k,u*rise+v*run*k,w);
    for(const s of pair) {
      q(s>0?face:'metal:#733722',a(0,-1,s),a(1,-1,s),a(1,1,s),a(0,1,s));
      q(s>0?red:'metal:#793327',a(0,s,-1),a(1,s,-1),a(1,s,1),a(0,s,1));
    }
  }
  for(const s of pair) {
    brace((u,v,w)=>[-1.675+s*2.35+u,.08+v,-4+.096*w+s*.103],-s*4.7,3.81,.305,'metal:#de9547');
    brace((u,v,w)=>[-4.38+w*.082,v,-.62+s*2.76+u],-s*2.76,4.13,.225,red);
    for(const u of [.035,.49,.965]) {
      const x=.675-4.7*u, y=.08+3.81*u;
      box('metal:#87512a',x+s*.065,y+s*.067,-3.798,.046,.046,.02);
    }
    const z=-.55+s*1.7;
    box(iron,-4.22,1.28,z,.069,1.65,1.08); box(white,-4.18,1.3,z,.022,1.61,1.04);
    for(let i=0;i<22;i++) {
      const v=(i-11)/11, y=2.03+v*.49, w=.345*Math.sqrt(1-v*v)*(.81+.16*Math.cos(i*.46+s));
      const p=(a,h)=>[-4.161,y+h,z+a*w+s*.052*Math.sin(i*.26)];
      q(i>12&&s<0?'#697370':'#2e3b41',p(-1,0),p(1,0),p(1,.045),p(-1,.045));
    }
  }
  box(dark,-3.99,0,0,.68,.31,6.32); box('fabric:#bc3424',-4.21,.28,0,.18,.61,6.34);
  for(const z of [-2.1,0,2.1]) box('fabric:#cb412e',-3.97,.31,z,.67,.15,2.093);

  function lamp(x,z,y,shade=false) {
    disc(zinc,x,z,y,.098,.098,.016,12); rod(zinc,[x,y,z],[x,y+.495,z],.012);
    const r=shade ? .243 : .174;
    b.lathe(shade?'fabric:#1a2932':lit,x,z,y,[[r,.344],[r*.89,.514],[0,.514]],16);
    disc('glow:#fff3bd',x,z,y+.337,r*.94,r*.94,.009,14);
    b.lathe(gold,x,z,y,[[r+.001,.345],[r+.001,.351]],16);
  }
  function chair(x,z,s,i) {
    const m=i%7===4?'wood:#ede3ce':i%3?dark:oak, leather='fabric:#772f30', back=x+s*.232;
    box(m,x,.398,z,.458,.046,.446); box(i%3?'fabric:#563933':leather,x,.444,z,.427,.036,.43);
    for(const a of pair) {
      const u=z+a*.198;
      for(const foot of [x-s*.224,back]) disc('concrete:#504944',foot,u,.001,.058,.044,.001,6);
      rod(m,[x-s*.224,0,u],[x-s*.174,.42,u],.022,.028,5);
      rod(m,[back,0,u],[x+s*.19,.43,u],.025,.028,5); rod(m,[x+s*.19,.43,u],[back,.926,u],.027,.023,5);
      if(i%3===0) box(m,x,.17,u,.432,.026,.027);
    }
    box(m,back,.842,z,.047,.075,.444);
    if(i%3===0) {
      box(leather,back,.593,z,.039,.249,.37);
      for(let j=-3;j<=3;j++) box(gold,back+s*.021,.604,z+j*.052,.006,.008,.008);
    } else box(m,x+s*.212,.708,z,.037,.048,.4);
  }
  function table(x,z,w,d) {
    box(dark,x,.655,z,w-.058,.07,d-.056); box(oak,x,.725,z,w,.049,d);
    for(const s of pair) for(const t of pair) rod(oak,[x+s*(w/2-.09),0,z+t*(d/2-.09)],[x+s*(w/2-.09),.666,z+t*(d/2-.09)],.032,.053,6);
  }
  function cup(x,z) {
    disc(white,x,z,.774,.091,.091,.01,12);
    b.lathe(white,x,z,.784,[[.031,0],[.043,.022],[.047,.082],[.041,.082]],10); disc('#492312',x,z,.851,.042,.042,.003,10);
    for(const s of pair) rod(white,[x+.041,.824+s*.026,z],[x+.071,.824,z],.006,.006,5);
  }
  function flowers(x,z) {
    disc('glass:#c7e0d4',x,z,.775,.064,.064,.163,10); disc('#d2c49c',x,z,.778,.065,.065,.004,10);
    b.lathe('#d6d1bc',x,z,.934,[[.064,0],[.064,.006],[.058,.006]],10);
    for(let i=0;i<10;i++) {
      const u=.096*Math.sin(2.4*i), v=.096*Math.cos(2.4*i), h=1.017+(i%3)*.035;
      rod('#78823d',[x-u*.4,.79,z-v*.4],[x+u,h,z+v],.004,.006,4);
      q('#6d812e',[x,.912,z],[x+u*.58-v*.25,h-.085,z+v*.58+u*.25],[x+u*1.52,h-.04,z+v*1.52],[x+u*.58+v*.25,h-.085,z+v*.58-u*.25]);
      rod(['#b22c51','#ffb332','#a21b32','#e7656f','#6d812e'][i%5],[x+u*.64,h-.047,z+v*.64],[x+u,h,z+v],.039,.016,6);
    }
  }
  for(let k=0;k<3;k++) {
    const x=-2.08,z=(k-1)*2.02;
    table(x,z,1.35,2); lamp(x,z,.774,true); flowers(x,z+.375);
    ['#824b2c','#91572e','#9e6234','#ad703a','#b97d44'].forEach((m,i)=>disc('wood:'+m,x,z,.7745+i*.0006,.566-i*.084,.57-i*.084,.0004,18));
    for(const s of pair) {
      for(let i=-1;i<=1;i++) chair(x+s*.847,z+i*.654,s,k*3+i+(s>0?4:2));
      const t=z+s*.698;
      box(dark,x,.774,t,.156,.073,.082);
      for(const a of pair) q(white,[x-.09,.856,t],[x+.09,.856,t],[x+.09,.776,t+a*.085],[x-.09,.776,t+a*.085]);
      if(s>0 || k===0) {
        b.floor(white,x+s*.426,z-s*.34,.265,.343,.778);
        for(let j=0;j<8;j++) b.floor('#a1937e',x+s*.426,z-s*.34+j*.023-.102,j%3 ? .19 : .14,.005,.779);
      }
    }
    cup(x+.486,z+.065+k*.08);
  }
  table(1.37,-.92,1.08,1.68); flowers(1.37,-.84); cup(1.06,-.57);
  disc(oak,1.84,1.36,.706,.678,.678,.068,28); cup(1.54,1.57);
  b.lathe(dark,1.84,1.36,0,[[.36,0],[.33,.047],[.076,.125],[.066,.59],[.28,.713]],12);
  for(const s of pair) {
    for(let j=0;j<2;j++) chair(1.37+s*.724,-1.36+j*.84,s,j+2+s);
    chair(1.84+s*.8,1.36,s,2);
  }
  // Bar in the bay behind the bracing, with its tall white stools and grinder hoppers.
  box(iron,-.98,0,-4.8,6.71,.939,.86); box(oak,-.98,.939,-4.78,6.83,.07,1.16);
  box('stone:#d8b98f',-.98,1.009,-4.78,6.86,.018,1.17);
  for(const x of [-.8,-.25,1.72]) {
    disc(oak,x,-3.85,.702,.187,.187,.038,12);
    for(const s of pair) for(const a of pair) rod(white,[x+s*.18,0,-3.85+a*.18],[x+s*.118,.71,-3.85+a*.118],.018,.021,5);
    box(white,x,.275,-3.697,.315,.026,.025);
  }
  for(const x of [-3.72,-.62,1.94]) lamp(x,-4.59,1.027);
  for(const x of [-2.85,.18]) {
    box('metal:#6a5850',x,1.027,-4.86,.93,.473,.58); box(zinc,x,1.41,-4.85,.97,.111,.615);
    box(iron,x,1.11,-4.568,.84,.234,.022);
    box(zinc,x,1.096,-4.534,.854,.027,.107);
    for(const u of [-.25,0,.25]) {
      disc(zinc,x+u,-4.536,1.287,.048,.048,.061,8);
      rod(iron,[x+u,1.313,-4.532],[x+u+.1,1.317,-4.419],.017);
      box(lit,x+u,1.454,-4.534,.058,.023,.02);
    }
    for(let i=-2;i<=2;i++) disc(white,x+i*.163,-4.73,1.521,.061,.061,.09,8);
    const u=x-.657;
    disc(iron,u,-4.7,1.027,.117,.117,.386,10);
    b.lathe('metal:#563026',u,-4.7,1.413,[[.041,0],[.126,.196],[.126,.227],[0,.227]],10);
  }
  for(const x of [-2.04,1.21]) for(let i=0;i<5;i++) {
    b.lathe(i%2?'glass:#80502d':'metal:#632e25',x+.087*i,-4.52,1.027,[[.034,0],[.034,.177],[.014,.21],[.014,.276]],6);
  }
  for(const x of [-3.8,-2.34,-.88,.58,2.04]) box('stone:#815e4c',x,0,-6.437,1.445,3.53,.1);
  for(const x of [-3.75,-3.61,-3.47,1.59,1.73]) rod(iron,[x,0,-6.25],[x,4.29,-6.25],.052);
  box(iron,2.91,0,-6.25,.84,3.47,.18);
  for(let i=0;i<9;i++) box(zinc,2.91,.73+i*.114,-6.06,.705,.03,.454);
  for(const [x,y,z] of [[.86,2.11,-3.704],[1.08,2.18,-6.33]]) {
    box(dark,x,y-.41,z,.59,.78,.056); box(white,x,y-.395,z+.031,.558,.749,.009);
    for(let i=0;i<15;i++) box(i%2?'#76625a':'#464345',x+.046*Math.cos(i),y-.27+.029*i,z+.038,.176+.091*Math.sin(i*.346),.026,.004);
  }
  for(const y of [1.38,1.94]) {
    box(dark,-2.4,y,-6.2,2.66,.044,.44);
    for(let j=0;j<16;j++) box([white,red,iron,oak][j%4],-3.6+j*.16,y+.044,-6.12,.13,.21+j%3*.033,.179);
  }
  // Glazed arcade edge and the black drum roaster with brass gauges and twin flues.
  for(const z of [-5.2,-3.4,-1.6,.2]) {
    box('glass:#accccb',4.49,0,z,.018,3.53,1.796);
    for(const y of [0,3.47]) box(zinc,4.49,y,z,.082,.068,1.8);
  }
  box('plaster:#e1d3bb',5.49,3.52,-.53,2.02,.68,11.94); box(iron,6.53,0,-.5,.1,3.6,12);
  disc('stone:#d4cbba',5.48,-4.15,0,.435,.435,3.54,24);
  for(let i=0;i<7;i++) box(i%3?gold:lit,6.45,.64+i*.398,-2.8,.12,.034,6.6);
  box(iron,3.35,.055,-.703,.78,.721,.86); disc(iron,3.35,-.163,.63,.388,.388,.16,18);
  rod(iron,[3.35,1.076,-1.15],[3.35,1.076,-.26],.415,.415,20);
  for(const x of [3.19,3.53]) rod(zinc,[x,1.27,-1.01],[x,3.96,-1.01],.066);
  for(const [x,y,r] of [[3.35,1.076,.413],[3.35,1.12,.116],[3.14,1.22,.051],[3.56,1.22,.051]]) {
    const z=r>.4?-.258:-.245;
    for(let i=0;i<16;i++) {
      const p=t=>[x+r*Math.cos(t*Math.PI/8),y+r*Math.sin(t*Math.PI/8),z];
      q(r>.4?iron:gold,p(i),p(i+.5),p(i+1),[x,y,z]);
    }
  }
  b.lathe(iron,3.35,-.52,1.432,[[.049,0],[.049,.135],[.256,.295],[.256,.327]],14);
  box(iron,3.71,0,-3.07,.73,.77,.48); lamp(3.71,-3.07,.77);
  // Gold bird-and-medallion decal, facing the gallery.
  const mark=(u,v)=>[4.506,1.55+v,-1.89-u];
  for(let i=0;i<16;i++) {
    const p=t=>mark(.165*Math.sin(t*Math.PI/8),.22*Math.cos(t*Math.PI/8));
    q(gold,p(i),p(i+.5),p(i+1),mark(0,0));
  }
  q(gold,mark(-.15,.496),mark(.014,.484),mark(.24,.328),mark(-.02,.343));
  q(gold,mark(-.16,.495),mark(-.061,.52),mark(.047,.425),mark(-.06,.429));
  for(const s of pair) rod(gold,mark(s*.039,.377),mark(s*.039-.04,.196),.006);
  for(const s of pair) sign(4.511,1.55+s*.051,-1.89,.242,.106,'',s>0?'SAM':'CAFE','transparent','#fff4d8',Math.PI/2);
}
