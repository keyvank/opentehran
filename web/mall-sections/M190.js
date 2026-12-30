export const section = {
  title: 'Ghaem · Evening at the bilingual entrance and eyewear stall',
  fa: 'بازار قائم تجریش · ورودی دو‌زبانه کنار ویترین عینک در غروب',
  photos: [
    // Balad, پاساژ قائم تجریش — حسین کجباف, poi_photo-280022
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-f43cdd115e6244c5a55c05b507bd4a84.jpg',
  ],
  observed: 'An open stairwell under بازار قائم and orange and gold GHAEM Shopping Center letters on folded silver panels. Warm bulbs light a tall sunglasses rack beside the right jamb. A narrow green light hangs under a dark ceiling slot. Crates, greens and a stool crowd the other side.',
  estimated: 'The bulbs and case strips are on in the photo, but there is no verified night view. Dusk colours and letter illumination are interpretive. The crowd obscures the steps and paving. Passage depth, rack geometry and stock are approximated; BVLGARI is visible advertising, not a tenant identification.',
  camera: [-.48, 1.65, 5.82], target: [.03, 2.45, 0],
};

// The open entrance has a second line of type. Sweep the top lettering in pairs
// of points taken across the strokes, correcting for the slight tilt of the sign.
function fascia(b, sign) {
  b.box('metal:#333441', 0, 2.52, -.29, 3.74, 3.1, .56);
  b.box('metal:#817d83', 0, 5.61, -.26, 3.78, .44, .54);
  for (const [x,w] of [[-1.54,.66],[-.65,1.12],[.48,1.14],[1.46,.82]]) {
    b.box('metal:#706f7b', x, 2.51, -.29, w-.009, .04, .69);
    for (let i=0; i<10; i++) {
      const y=2.54+i*.306, a=x-w/2+.005, c=x+w/2-.005;
      b.box('metal:#a7a5a9', x,y,.024,w-.01,.166,.081);
      b.quad('metal:#dad5d2',[a,y+.166,.065],[c,y+.166,.065],[c,y+.297,-.005],[a,y+.297,-.005]);
    }
  }
  function stroke(rows, offset=0) {
    const p=(u,v,z=.176) => [(u+offset-550)/286,5.58-(v+.028*(u+offset-550))/278,z];
    const edge='metal:#ac2534';
    let a,c,d,e;
    for (const [u,v,U,V] of rows) {
      const f=p(u,v), g=p(U,V), h=p(u,v,.058), j=p(U,V,.058);
      if (a) {
        b.quad('glow:#be1927',a,c,g,f);
        b.quad(edge,a,f,h,d); b.quad(edge,c,e,j,g);
      } else b.quad(edge,f,g,j,h);
      [a,c,d,e]=[f,g,h,j];
    }
    b.quad(edge,a,c,e,d);
  }
  stroke([[859,57,891,22],[868,213,902,172],[878,254,919,198],[906,272,951,200],
    [956,274,978,194],[989,260,986,180],[1010,230,978,163],[1016,159,962,146],[1002,112,979,93],[991,83,987,80]]);
  for (const dx of [0,175]) stroke([[602,205,626,137],[623,233,648,179],[629,252,658,242],
    [608,282,658,292],[555,342,643,339],[555,355,615,358]],dx);
  stroke([[677,77,729,23],[700,246,734,202],[710,286,727,272],[715,290,720,290]]);
  stroke([[357,96,391,61],[363,248,394,214],[372,283,403,226],[398,301,431,229],
    [448,303,432,274],[484,296,473,267],[513,269,488,218],[532,227,503,210],[531,162,509,156],
    [521,110,498,139],[504,86,482,131],[478,93,471,138],[457,124,475,150],[452,174,507,160],[458,202,504,188],[475,213,503,208]]);
  stroke([[100,422,125,405],[101,274,126,287],[108,220,139,265],[134,191,148,267],
    [165,184,168,250],[191,214,209,272],[225,234,240,311],[277,237,281,308],
    [296,228,314,278],[292,211,327,240],[273,187,322,186],[293,138,305,147]]);
  stroke([[148,267,168,250],[160,311,182,290],[179,343,201,298],[203,356,210,270],[230,351,240,311],[239,339,241,316]]);
  stroke([[252,126,258,143],[270,111,308,113],[258,93,303,95],[265,74,279,95],[289,62,281,83],[304,69,301,82]]);
  for (const [x,y] of [[466,53],[504,51],[793,84],[980,322]])
    stroke([[x-1,y-28,x+1,y-28],[x-24,y,x+24,y],[x-1,y+26,x+1,y+26]]);
  for (const [x,w,h,label,ink,shadow] of [
    [-1.056,1.36,.44,'GHAEM','#ff612b','#922915'],[.735,2.19,.34,'Shopping Center','#ffd046','#8a5119']
  ]) {
    sign(x,3.271,.084,w,h,'',label,'transparent',shadow);
    sign(x,3.293,.146,w,h,'',label,'transparent',ink);
  }
}

// Smoked lenses, wire bridges and reflections; the same fittings wrap around
// the free-standing rack and line the display wall at right angles to it.
function glasses(b,x,y,z,t,i) {
  const c=Math.cos(t), s=Math.sin(t), p=(u,v,h=0)=>[x+c*u+s*h,y+v,z-s*u+c*h];
  const tint=['#251c22','#3a2f44','#513027','#202738','#172730'][i%5];
  const wire=i%3?'metal:#a68864':'metal:#484858', r=.018+(i%4)*.002;
  for (const a of [-1,1]) {
    const l=.009*a, m=.068*a;
    b.quad(tint,p(l,r),p(m,r),p(m,-.006),p(l,-.006));
    b.quad(tint,p(l,-.006),p(m,-.006),p(m-.009*a,-r),p(l+.008*a,-r));
    b.quad(wire,p(l,r),p(m,r),p(m,r+.004),p(l,r+.004));
    b.quad('#a8adbc',p(l+.01*a,r-.004,.001),p(l+.035*a,r-.004,.001),p(l+.023*a,r-.01,.001),p(l+.008*a,r-.008,.001));
  }
  b.quad(wire,p(-.01,.012),p(.01,.012),p(.01,.008),p(-.01,.008));
  b.quad(wire,p(-.006,0,-.055),p(.006,0,-.055),p(.006,.009),p(-.006,.009));
}

export function draw(b,sign) {
  const steel='metal:#bec2cb', dark='metal:#393444', glass='glass:#b8d5dc', pale='stone:#ddd4c6';
  const warm='glow:#ffcb78', white='glow:#fff1df', box=b.box.bind(b), rod=b.rod.bind(b);
  fascia(b,sign);
  box('concrete:#5e5960',0,-.14,3.48,7.2,.124,6.6);
  for (let j=0;j<20;j++) for (let i=0;i<12;i++)
    b.floor(['stone:#898690','stone:#938b8c','stone:#a59a91'][(i*7+j*j)%3],(i-5.5)*.6,.345+j*.33,.595,.326,0);
  box(pale,0,-.12,.08,3.76,.12,.23);
  for (const a of [-1,1]) box('stone:#8a7a73',a*2.65,-.12,-.84,1.54,.12,2.04);
  // Two narrow paths around a descending flight. The rear rail crosses the opening.
  box('tile:#c4bcb4',0,-.12,-4.58,3.76,.12,2.44);
  for (let i=0;i<12;i++) box('stone:#b0a7a4',0,-.168*(i+1)-.13,-.17-i*.278,1.19,.13,.28);
  box('plaster:#49414c',0,-2.16,-3.39,1.22,2.1,.08);
  for (const a of [-1,1]) {
    box('tile:#e4dace',a*1.235,-2.16,-1.69,1.29,2.16,3.35);
    box(pale,a*1.78,0,-.265,.19,2.54,.52);
    box(steel,a*1.69,0,-.035,.035,2.51,.055);
    for (let n=0;n<5;n++) {
      const z=-.105-.8*n;
      rod(steel,[a*.62,0,z],[a*.62,.983,z],.019);
      b.disc(steel,a*.62,z,0,.05,.05,.04,10);
    }
    for (const h of [.22,.47,.72,.99]) {
      rod(steel,[a*.62,h,-.1],[a*.62,h,-3.31],h>.9?.032:.01);
      if (a===1) rod(steel,[-.62,h,-3.31],[.62,h,-3.31],h>.9?.032:.01);
    }
    box('plaster:#c2b9ae',a*1.3,2.53,-3.16,1.99,.23,5.3);
    box('stone:#766f71',a*2.35,0,-3.13,.14,2.69,5.45);
    for (let i=0;i<4;i++) {
      const z=-1.18-i*1.3, x=a*1.7;
      box(dark,x,0,z-.647,.09,2.54,.045);
      box('wood:#534042',a*1.99,0,z,.54,.69,1.3);
      box(steel,a*1.97,.7,z,.51,.027,1.29);
      b.quad(glass,[x,0,z-.64],[x,0,z+.64],[x,2.53,z+.64],[x,2.53,z-.64]);
      box(dark,x,2.02,z,.12,.46,1.3);
      box(i%2?steel:white,x,1.98,z,.045,.02,1.21);
      for (let k=0;k<4;k++) box(k%2?'#95816b':'#453f52',a*1.97,.728,z-.48+k*.3,.26,.12+.07*k,.19);
      b.disc(dark,a*.515,z,2.498,.082,.082,.036,10);
      b.disc(white,a*.515,z,2.485,.056,.056,.014,10);
    }
  }
  box(dark,0,2.58,-3.15,.62,.18,5.3);
  box('plaster:#705448',0,0,-5.85,4.7,2.8,.15);
  box('wood:#b5815e',0,.66,-5.74,2.6,1.32,.08);
  box(warm,0,1.89,-5.66,2.36,.053,.08);
  box('metal:#aba6a0',-.09,0,-4.88,.59,1.73,.41);
  for (let i=0;i<8;i++) box(dark,-.09,1.46+i*.025,-4.667,.47,.012,.02);
  box(dark,0,2.13,-4.53,.55,.46,.15);
  box('glow:#209665',0,2.16,-4.444,.48,.175,.026);

  // Illuminated return and the small bay just beyond it.
  box('plaster:#685459',2.93,0,-1.88,1.97,5.92,.17);
  box('wood:#885030',2.68,2.39,-.9,1.53,.2,1.9);
  for (let k=0;k<5;k++) box('wood:#6e4935',2.67,2.367,-.37*k,1.48,.027,.039);
  for (let k=0;k<5;k++) box('metal:#bc8653',2.05+k*.26,.45,-1.77,.028,1.93,.074);
  box('stone:#968786',2.74,2.59,-.84,1.75,3.24,1.68);
  box('wood:#8b664f',3.31,0,1.44,.15,5.85,6.55);
  box(dark,2.94,2.68,2.24,.79,3.23,4.52);
  box('glow:#dfc690',2.53,3.02,2.24,.04,.58,4.46);
  sign(2.503,3.3,1.18,2.02,.52,'','BVLGARI','transparent','#261e21',-Math.PI/2);
  for (const z of [.3,1.5,2.7,3.9]) b.disc(white,2.81,z,2.65,.083,.083,.035,10);
  for (let k=0;k<8;k++) {
    const x=2.03+k%3*.42, z=-.2-.61*Math.floor(k/3), y=2.19+.078*Math.sin(k*4);
    rod(dark,[x,2.41,z],[x,y,z],.013);
    b.disc('metal:#ad7a40',x,z,y-.028,.03,.03,.051,8);
    b.ball(warm,x,y-.081,z,.045,.066,.045,8);
  }
  b.disc(dark,2.42,-.22,.005,.29,.29,.055,12);
  b.disc(steel,2.42,-.22,.06,.044,.044,1.94,10);
  b.disc(steel,2.42,-.22,.46,.253,.253,1.52,8);
  for (let k=0;k<8;k++) {
    const t=(k+.5)*Math.PI/4, s=Math.sin(t), c=Math.cos(t);
    box(dark,2.42+.24*s,.45,-.22+.24*c,.016,1.55,.016);
    for (let i=0;i<17;i++) glasses(b,2.42+.29*s,.51+i*.086,-.22+.29*c,t,i+3*k);
  }
  box(pale,3.19,.04,1.06,.08,2.61,2.2);
  for (let j=0;j<11;j++) for (let i=0;i<17;i++)
    glasses(b,3.10,1.065+i*.09,.109+j*.19,-Math.PI/2,i+j);
  for (const h of [.12,.51,.9]) {
    box('wood:#69402b',2.94,h,1.12,.58,.055,2.16);
    box(white,2.7,h-.018,1.12,.028,.026,2.08);
    if (h<.9) for (let i=0;i<12;i++) glasses(b,2.72,h+.094,.17+i*.17,-Math.PI/2,i);
  }
  box(pale,2.94,0,2.21,.61,.963,.055);
  b.quad(glass,[2.64,.12,.04],[2.64,.12,2.2],[2.64,.93,2.2],[2.64,.93,.04]);

  // Outline of the orange brush mark on the opposite board; small print omitted.
  box('concrete:#8f8990',-3.18,0,2.26,.24,5.96,5.66);
  box('plaster:#837d82',-2.46,0,-.34,1.18,5.96,.6);
  box('#142033',-2.33,0,-.025,.83,2.15,.05);
  box('metal:#4a454b',-2.90,2.02,1.95,.32,3.96,4.34);
  box('metal:#b9afb0',-2.69,2.74,1.55,.15,1.07,1.64);
  box('#32232b',-2.6,2.8,1.55,.044,.97,1.56);
  for (const h of [2.78,3.63]) box('#ffc447',-2.57,h,1.55,.023,.16,1.59);
  for (const line of [
    [[.82,3.16],[.97,3.28],[1.13,3.25],[1.38,3.28],[1.6,3.36],[1.75,3.49],[1.82,3.48],[1.86,3.53],[1.78,3.55],[1.73,3.49]],
    [[1.66,3.24],[1.61,3.1],[1.63,3.04],[1.76,3.07],[1.84,3.18],[1.87,3.36]],
    [[1.96,3.39],[1.92,3.18],[2.05,3.2],[2.1,3.27],[2.11,3.21],[2.02,3.08]]
  ]) for (let i=1;i<line.length;i++) {
    const point=([z,y])=>[-2.556,y,3.1-z];
    rod('#f19746',point(line[i-1]),point(line[i]),.017,.02,5);
  }
  box(steel,-2.86,2.05,1.49,.34,.65,.95);
  box('#ded4c5',-2.675,2.09,1.49,.04,.57,.83);
  box('glass:#89cfc6',-2.69,.13,1.68,.016,1.9,1.11);
  box('metal:#69827f',-2.79,.16,1.68,.07,1.89,1.13);
  for (const z of [1.12,2.25,2.31]) rod(steel,[-2.66,.22,z],[-2.66,2.79,z],.016);
  for (let j=0;j<2;j++) {
    const point=i=>[-2.635,2.25-.26*Math.sin(i*Math.PI/8)+j*.052,.83+.17*i];
    for (let i=0;i<8;i++) rod(dark,point(i),point(i+1),.01,.01,5);
  }
  b.lathe(steel,-2.085,.27,3.52,[[.13,0],[.112,.04],[.033,.135],[.012,.72]],12);
  b.disc(white,-2.085,.27,3.508,.103,.103,.02,12);
  rod(steel,[-2.08,4.24,.27],[-2.08,4.24,-.1],.012);
  for (const a of [-1,1]) for (const c of [-1,1])
    rod(steel,[-1.95+a*.19,0,.49+c*.16],[-1.95+a*.14,.38,.49+c*.12],.013);
  box(pale,-1.95,.38,.49,.33,.041,.3);
  for (let k=0;k<3;k++) {
    const y=.246*k;
    box(['#b94431','#59645a','#ae7950'][k],-.968,y+.003,.33,.44,.237,.41);
    for (const h of [.017,.215]) box(k===1?'#98977e':'#d99e76',-.968,y+h,.33,.474,.026,.434);
    for (let i=-4;i<=4;i++) box(k===1?'#959883':'#daab83',-.97+.048*i,y+.04,.54,.013,.176,.015);
  }
  box('wood:#6e4936',-2.73,0,1.19,.62,.6,1.31);
  for (let i=0;i<90;i++) {
    const x=-2.56+.16*Math.cos(i*5), z=.66+1.06*((i*7)%89)/89;
    const h=.71+.14*Math.sin(i*1.36);
    b.quad(i%2?'#376635':'#799341',[x,.56,z],[x+.04,h,z-.04],[x+.21,h+.08*Math.sin(i),z+.14*Math.cos(i)],[x+.15,h-.04,z+.05]);
    if (i%3===0) b.ball(i%2?'#ab1c31':'#db4041',x+.19,h-.054,z,.038,.05,.038,5);
  }
}
