export const section = {
  title: 'G3 cinema lobby · the curved concession marquee',
  fa: 'لابی پردیس سینمایی ایران‌مال و پیشخوان بوفه',
  photos: [
    'https://pinorest.com/mag/iranmall/',
    'https://pinorest.com/mag/wp-content/uploads/2018/08/سینما-ایران-مال-۲.jpg',
    'https://www.iranmall.com/branch/1513'
  ],
  observed: 'Pinorest photo 6259 shows a red bow-front marquee edged with two rows of bulbs over a straight counter. Four cream strips alternate with lit popcorn bins. Blue-lit drinks cases, Persian arrows to the halls and box office, a curved black stone apron and monochrome cinema murals flank the queue.',
  estimated: 'G3 location from the mall directory. Counter length, curve, ceiling height and the return by the mural pier are scaled from one oblique view. The cropped end of CONCESSION is completed; poster art, screen stills and stock are abstracted.',
  camera: [5.25, 1.65, 7.8], target: [-0.95, 2.26, 0]
};

export function draw(b, sign) {
  const {sin, cos} = Math, box = (...args) => b.box(...args);
  const ink = '#16141a', black = 'stone:#19171b', bronze = 'metal:#c18a48', steel = 'metal:#bab7a9';
  const warm = 'glow:#ffdf99', ice = 'glow:#80c8ff', glass = 'glass:#c3e4ed';
  const panel = (k,x,y,z,w,h) => b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  function spot(x,y,z) {
    b.disc('metal:#504842',x,z,y-.018,.104,.104,.02,10);
    b.disc('glow:#fff1d2',x,z,y-.023,.078,.078,.006,10);
  }
  box('stone:#b9a58f',-3,-.13,3.8,24,.122,13.2);
  for(let i=0;i<24;i++) for(let j=0;j<15;j++)
    b.floor(['stone:#e4d6c3','stone:#eaddca','stone:#e7d8c6'][(i*7+j*j)%3],i-14.5,j*.88-2.36,.996,.876,0);
  box('plaster:#e7cda5',-3,5.04,3.8,24,.16,13.2);
  box('wood:#382828',-3,0,-2.69,24,5.04,.2);
  box('plaster:#81786f',0,0,-2.53,14.4,2.64,.12);
  box('wood:#36282a',0,2.64,-2.33,14.4,1.12,.52);
  box(ink,0,2.61,-2.31,14.4,.035,.56);
  for(const s of [-1,1]) box('fabric:#261c21',s*7.26,0,-1.11,.2,5.04,2.98);

  // A common circular set-out for the floor inlay, black soffit and the bulb rails.
  const arc = (u,y,d=0) => [(14+d)*sin(u/14),y,(14+d)*cos(u/14)-11.66];
  for(let i=-21;i<21;i++) {
    const u=i*.36, v=u+.36;
    for(const [k,y] of [['stone:#292528',.007],[ink,3.76]]) {
      const a=arc(u,y), c=arc(v,y);
      b.quad(k,a,c,[c[0],y,-2.57],[a[0],y,-2.57]);
    }
    for(const [k,y,h] of [[bronze,3.76,3.99],['#641922',3.99,4.02],['#952e31',4.02,4.79],
                           ['#63151b',4.79,4.82],[bronze,4.82,5.04]])
      b.quad(k,arc(u,y),arc(v,y),arc(v,h),arc(u,h));
    for(const y of [3.875,4.93]) {
      b.rod('metal:#895328',arc(u+.18,y,-.008),arc(u+.18,y,.048),.068,.049,7);
      b.rod(warm,arc(u+.18,y,.042),arc(u+.18,y,.113),.053,.035,6);
    }
    if(i%3===0) {
      const [x,y,z]=arc(u+.36,3.76,-.55);
      spot(x,y,z); spot(x,y,-1.45);
    }
  }
  for(let i=-3;i<=3;i++) {
    const p=d=>arc(i*1.76,4.21,d);
    b.rod('#611c20',p(-.01),p(.031),.165,.157,14);
    b.rod('metal:#b0533b',p(.03),p(.078),.144,.112,14);
    b.rod(ink,p(.078),p(.082),.102,.102,14);
  }
  // Individual brass strokes sit proud of the curved sign, between the round ports.
  const C=[[2,2],[1,3],[-1,3],[-2,2],[-2,-2],[-1,-3],[1,-3],[2,-2]];
  const glyphs={C:[C], O:[[...C,C[0]]], I:[[[0,3],[0,-3]]],
    N:[[[-2,-3],[-2,3],[2,-3],[2,3]]], E:[[[2,3],[-2,3],[-2,-3],[2,-3]],[[-2,0],[1.6,0]]],
    S:[[[2,2],[1,3],[-1,3],[-2,2],[-2,1],[-1,0],[1,0],[2,-1],[2,-2],[1,-3],[-1,-3],[-2,-2]]]};
  [...'CONCESSION'].forEach((letter,i)=>{
    const point=([x,y])=>arc((i-4.5)*.88+x*.064,4.435+y*.07,.029);
    for(const path of glyphs[letter]) for(let j=1;j<path.length;j++)
      b.rod('metal:#f1bc51',point(path[j-1]),point(path[j]),.026,.026,6);
  });

  // Recessed plinth, strip fronts, warm clear-sided popcorn bins and registers.
  b.floor('#100f12',0,-.07,14.23,.93,.011);
  box(ink,0,.01,-.21,14.16,.38,.7);
  for(const x of [-5.76,-1.92,1.92,5.76]) {
    box(ink,x,.115,-.21,2.62,.92,.81);
    for(let i=0;i<4;i++) box('wood:#e4cead',x,.154+i*.22,.207,2.55,.18,.028);
    box(black,x,1.028,-.2,2.63,.068,.94);
  }
  for(const x of [-3.84,0,3.84]) {
    box('metal:#a47848',x,.34,-.19,1.22,.7,.76);
    panel('#f3d9a2',x,.42,.196,1.21,.612);
    box(warm,x,.994,.213,1.18,.023,.023);
    for(let i=0;i<28;i++) {
      const u=x-.602+i*.043, h=.165+.046*sin(i*.27+x)+.009*cos(i*4);
      panel(i%3?'#e6b14d':'#efc465',u+.022,.416,.205,.044,h);
      panel(warm,u+.022,.413+h,.209,.044,.019);
      for(let j=0;j<4;j++) panel(j%2?'#fff0ad':'#c8913e',u+.022+.01*sin(i+j),.428+j*h*.24,.212,.018,.018);
    }
    for(const dx of [-.6,0,.6]) box(steel,x+dx,.404,.224,.015,.64,.018);
    panel(glass,x,.405,.239,1.21,.634); box(glass,x,1.04,-.19,1.22,.045,.9);
    if(x<3) {
      box(ink,x-.93,1.096,-.22,.38,.065,.28);
      box('metal:#34333b',x-.93,1.16,-.21,.09,.19,.09);
      box(ink,x-.93,1.22,-.21,.46,.294,.065);
      panel('#36343b',x-.93,1.247,-.174,.4,.236);
    }
  }
  for(let i=0;i<15;i++) {
    const x=-6.66+i*.143;
    b.rod(i%3?'#bd2930':'#edaa37',[x,1.096,.125],[x,1.278,.125],.054,.069,7);
    b.disc('#ffdf9a',x,.125,1.276,.071,.071,.014,7);
  }
  box(black,0,.01,-2.11,14.28,.97,.72);
  for(const x of [-1.6,1.6]) {
    box(steel,x,.98,-2.06,.87,.185,.65);
    box('metal:#66625f',x,1.94,-2.06,.87,.24,.65);
    for(const dx of [-.405,.405]) box(steel,x+dx,1.165,-1.77,.037,.775,.046);
    b.disc(steel,x,-2.06,1.46,.242,.242,.18,12); b.disc(ink,x,-2.06,1.64,.045,.045,.3,8);
    panel(glass,x,1.165,-1.736,.85,.77);
    sign(x,2.06,-1.724,.83,.16,'','POPCORN','#ba2026','#fff0ad',0);
  }
  for(const x of [-3.2,0,3.2]) {
    box(ink,x,.009,-2.085,2.13,2.398,.76);
    panel('#243959',x,.852,-1.698,1.94,1.416);
    for(let j=0;j<5;j++) {
      const y=.86+j*.283;
      box('metal:#686e81',x,y,-1.64,1.94,.035,.122);
      panel(ice,x,y+.027,-1.576,1.94,.018);
      for(let i=0;i<21;i++) {
        const u=x+(i-10)*.09, k=['#981f27','#e98f21','#408056','#254880','#e5bd31','#aecddd'][(j*2+Math.floor(i/4))%6];
        panel(k,u,y+.045,-1.62,.078,.16); panel('#cde6ef',u,y+.092,-1.616,.078,.038);
        panel(k,u,y+.205,-1.62,.039,.037);
      }
    }
    panel(ice,x,2.24,-1.612,1.96,.044); panel(glass,x,.85,-1.57,1.96,1.44);
  }
  // Screen triptychs: moving-image colours on either side of the fixed directions.
  for(const x of [-4.6,0,4.6]) for(const dir of [-1,0,1]) {
    const u=x+dir*1.25;
    box(ink,u,2.821,-2,1.227,.727,.132);
    panel(dir?'glow:#558bc4':ice,u,2.86,-1.929,1.154,.65);
    if(dir) {
      const v=u+dir*.17;
      b.quad('#344467',[v-.34,2.86,-1.922],[v+.26,2.86,-1.922],[v+.1,3.17,-1.922],[v-.12,3.2,-1.922]);
      b.rod('#252e53',[v,3.251,-1.921],[v,3.251,-1.913],.158,.158,10);
      panel('#abbed6',v+.036,3.153,-1.908,.157,.199);
      for(let i=0;i<3;i++) panel(i?'#edf1ee':'#b73c4d',u-dir*.344,2.94+.06*i,-1.9,.35-i*.055,.034);
    } else {
      panel('#612b44',u,3.177,-1.918,1.15,.016);
      sign(u,3.18,-1.903,.803,.574,'سالن‌های ۱ تا ۱۲','گیشه','transparent','#452339',0);
      for(const s of [-1,1]) {
        const y=3.18-s*.16;
        panel('#6c2536',u+s*.422,y-.032,-1.913,.156,.064);
        b.quad('#6c2536',[u+s*.455,y-.097,-1.912],[u+s*.56,y-.01,-1.912],[u+s*.56,y+.01,-1.912],[u+s*.455,y+.097,-1.912]);
      }
    }
  }

  // Monochrome film panels, light piers and white tapered planters in the lobby.
  for(const x of [-7.47,-9.6,-11.73]) box('glow:#ffeac4',x,.01,-.1,.48,5.03,.96);
  for(const x of [-8.535,-10.665]) {
    box('plaster:#e2d9ce',x,0,-.34,1.69,4.28,.91);
    box('wood:#583730',x,4.28,-.04,1.68,.76,.9);
    for(const s of [-1,1]) {
      spot(x+s*.43,4.28,.276);
      b.rod('#575556',[x+s*.272,3.165,.12],[x+s*.272,3.165,.135],.265,.265,12);
      b.quad(s>0?'#39373b':'#878281',[x+s*.74,.36,.127],[x+s*.07,.82,.127],[x+s*.1,3,.127],[x+s*.49,2.83,.127]);
    }
    b.lathe('stone:#f4ead6',x,.77,.01,[[.25,0],[.35,.76],[.295,.76],[.295,.705],[0,.705]],8);
    for(let i=0;i<32;i++) {
      const a=i*2.4, h=1.6+.55*sin(i*1.77), p=(r,y,w=0)=>[x+r*cos(a)-w*sin(a),y,.77+r*sin(a)+w*cos(a)];
      b.quad(i%2?'#435326':'#738340',p(.145,.724),p(.324,h,.087),p(.57,h-.27),p(.324,h,-.087));
    }
  }
  box(ink,-12.78,0,3.5,1.03,5.04,3.94);
  b.disc(ink,-12.78,3.5,4.99,1.41,2.47,.05,30);
  b.quad('#cecbc5',[-12.25,.25,5.44],[-12.25,.25,1.56],[-12.25,4.92,1.56],[-12.25,2.53,3.02]);
  for(const z of [2.02,3.14,4.46]) {
    const h=3.28-z*.36;
    b.rod('#29272a',[-12.24,h,z],[-12.216,h,z],.209,.209,12);
    b.quad(ink,[-12.23,.99,z+.52],[-12.23,.87,z-.32],[-12.23,h-.14,z-.145],[-12.23,h-.15,z+.22]);
  }
  sign(-12.232,4.26,4.032,2.04,.218,'','IRAN MALL CINEMA','transparent','#dab058',Math.PI/2);
  for(let i=0;i<5;i++) box(bronze,-12.24,4.026-i*.107,4.09,.025,.038,1.94-i*.12);
  b.disc(bronze,-11.946,1.83,.01,.224,.224,.708,16);
  b.disc(ink,-11.946,1.83,.718,.191,.191,.012,16);
  for(const x of [-10.2,-7,-3.8,-.6,2.6,5.8]) for(const z of [3.58,6.42,9.26]) spot(x,5.04,z);
  b.disc('wood:#5d3e31',-5.58,6.51,4.92,3.8,2.14,.12,44);
  b.disc(warm,-5.58,6.51,4.894,3.42,1.8,.03,44);
  b.disc('plaster:#efcf90',-5.58,6.51,4.879,3.31,1.69,.019,44);
}
