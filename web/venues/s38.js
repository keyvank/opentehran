const { cos, sin, PI } = Math, tau = 2 * PI;
const columns = [[-.25,-6.18],[-.82,-8.57],[.28,-10.93]];
const tables = [[2.10,-6.69],[2.10,-8.77],[2.10,-10.43],[2.10,-12.15],[-1.14,-12.54]];
const rounds = [[-.92,-7.18],[-1.09,-9.95]];
export const venue = {
  name: 'Kalantar Restaurant', fa: 'رستوران کلانتر',
  photos: ['https://balad.ir/p/4dQmTxv1hxb8wn/gallery'], // poi_photo-368540 (entrance), poi_photo-368541 (hall)
  observed: 'Hosseini St 4 off Karim Khan, Sanaei, Tehran. The number on the illuminated Kalantar fascia matches the listing. The stair poster shows the same red chairs, inset wall panels and two-tone columns as the dining-room photograph.',
  estimated: 'Older photographs. The basement descent is compressed to a level, offset passage with the welcome board on the right. Side limits of frontage, room depth, hidden tables and the repeat of the wall and ceiling ornament are inferred.',
  width: 6.48, depth: 14.2, entry: .59, eye: [.79,-3.47,-.135], aim: [1.53,-13.1],
  solids: [[0,-14.12,3.24,.08],[-3.16,-7.1,.08,7.1],[3.16,-7.1,.08,7.1],
    [-1.85,-1.3,1.26,1.26],[2.5,-.35,.6,.3],[2.68,-1.42,.42,.8],[2.18,-2.36,.93,.21],
    [-.4,-.54,.21,.21],[1.68,-.54,.21,.21],[-2.75,-10.89,.29,.2],[2.1,-7.95,.49,.25],
    ...columns.map(([x,z]) => [x,z,.21,.21]), ...tables.map(([x,z]) => [x,z,.81,.65]),
    ...rounds.map(([x,z]) => [x,z,.99,.99])],
};
const plaster = 'plaster:#f0d7c1', ivory = 'stone:#f8ecd0', teak = 'wood:#402520', walnut = 'wood:#613e31';
const red = 'fabric:#8e203e', gold = 'metal:#ba8b52', milk = 'glow:#fff7ce', white = 'glow:#f3f6ff';

// Down-facing discs; also the little recessed spots around each plaster rosette.
function light(b, x, y, z, r, k, n=10) {
  const p = i => [x + r*cos(i*tau/n), y, z + r*sin(i*tau/n)];
  for (let i=1; i<n-1; i+=2) b.quad(k,p(0),p(i),p(i+1),p(i+2));
}

export function draw(b, sign) {
  b.box('stone:#e1d5c1',0,-.12,-7.1,6.48,.12,14.2);
  b.box('plaster:#ffebdb',0,2.7,-8.38,6.48,.16,11.64);
  b.box(plaster,0,0,-14.12,6.2,2.7,.16);
  for (const s of [-1,1]) b.box(plaster,s*3.17,0,-7.1,.14,2.7,14.2);
  // Cut the black joints of the diagonally laid stone squares at the walls.
  for (const s of [-1,1]) for (let i=-15; i<=15; i++) {
    const h = i*.4*Math.SQRT2 - 8.3, a = Math.max(-3.1,-14.04-h), c = Math.min(3.1,-2.56-h);
    const p = (t,d) => [s*t,.002+s*.0003,h+t+d];
    if (c>a) b.quad('#544842',p(a,-.006),p(c,-.006),p(c,.006),p(a,.006));
  }
  for (const side of [-1,0,1]) wall(b,side);
  for (const [x,z] of columns) column(b,x,z);
  for (const [x,z] of [[.68,-5.61],[.51,-7.12],[.73,-7.19]]) {
    const vine = t => [x+.071*sin(t*4.4),2.44-.269*t,z+.081*cos(t*5)];
    b.rod('#637033',[x,2.7,z+.081],vine(0),.005,.004,3);
    for (let i=0; i<7; i++) {
      const a=vine(i/7), c=vine((i+1)/7), t=i%2?1:-1;
      b.rod('#637033',a,c,.004,.004,3);
      b.quad(t>0?'#697636':'#80954a',a,[a[0]+t*.055,a[1]+.021,a[2]],[a[0]+t*.081,a[1]-.039,a[2]+.021],c);
    }
  }
  for (const [x,z] of tables) table(b,x,z,false);
  for (const [x,z] of rounds) table(b,x,z,true);
  for (const x of [1.86,2.34]) chair(b,x,-7.96,PI/2);
  b.lathe('#efece4',1.939,-8.75,.776,[[.048,0],[.052,.172],[.027,.225],[.027,.255]],10);
  b.disc('#79908c',1.939,-8.75,1.031,.029,.029,.023,10);
  b.box('#f5f2e9',-2.75,0,-10.89,.58,1.88,.4);
  b.box('#353038',-2.75,1.44,-10.681,.53,.38,.02);
  for (let i=0; i<7; i++) b.box('#c3c0c6',-2.75,1.455+i*.052,-10.66,.53,.018,.024);
  b.box('#241f26',-2.75,.54,-10.68,.16,.71,.023);
  entrance(b,sign);
}

function wall(b,s) {
  // The three walls share a stone dado, stepped architrave and shallow light trough.
  const span = s ? 11.48 : 6.2, mid = s ? -8.3 : 0;
  const p = (u,h,d) => s ? [s*(3.1-d),h,u] : [u,h,-14.04+d];
  const trim = (k,y,h,d) => b.box(k,...p(mid,y,d/2),s?d:span,h,s?span:d);
  trim('stone:#8d6951',0,.95,.032);
  for (const y of [.04,.328,.636,.944]) trim('#5d4235',y,.012,.034);
  for (let i=-span/2+.54; i<span/2; i+=.54)
    b.quad('#715240',p(mid+i,0,.035),p(mid+i+.008,0,.035),p(mid+i+.008,.95,.035),p(mid+i,.95,.035));
  trim('plaster:#ceab92',2.254,.05,.083);
  trim(ivory,2.296,.035,.121);
  trim('plaster:#e7c4a4',2.33,.092,.598);
  trim('#bc8369',2.422,.026,.621);
  trim(plaster,2.448,.028,.64);
  trim('glow:#ffcb78',2.476,.057,.56);
  trim(plaster,2.53,.17,.4);
  const panels = s ? [[-4.72,2.81],[-8.23,2.69],[-11.04,2.12],[-13.06,1.34]] : [[-1.6,2.46],[1.6,2.46]];
  for (const [u,w] of panels) {
    for (const [m,d,k] of [[0,.029,walnut],[.015,.043,gold],[.029,.05,ivory],[.062,.056,'fabric:#76372c']])
      b.box(k,...p(u,1.103+m,d/2),s?d:w-2*m,1.033-2*m,s?w-2*m:d);
    // Alternating little ogees and lozenges on the cinnamon field.
    const n = Math.round((w-.15)/.191), step = (w-.15)/n;
    for (let j=0; j<5; j++) for (let i=0; i<n-j%2; i++) {
      const a = u + (i+.5+.5*(j%2)-n/2)*step, h = 1.26+j*.18;
      const q = (x,y) => p(a+x,h+y,.058);
      const base = (x,y) => p(a+x,h+y,.057);
      b.quad('#93503b',base(0,-.09),base(step/2,0),base(0,.09),base(-step/2,0));
      for (const t of [-1,1]) b.quad('#713329',q(0,-.089),q(t*.074,-.012),q(t*.036,.05),q(t*.038,-.012));
      b.quad('#bb7753',q(0,-.042),q(.021,.016),q(0,.068),q(-.021,.016));
    }
    for (const t of [-1,0,1]) {
      const [x,y,z] = p(u+t*w*.41,2.326,.203);
      light(b,x,y,z,.055,milk);
    }
  }
}

function column(b,x,z) {
  const turn = (k,...profile) => b.lathe(k,x,z,0,profile,24);
  turn(ivory,[.203,0],[.22,.024],[.221,.07],[.196,.128],[.211,.154],[.211,.169],[.181,.175]);
  turn('stone:#88694f',[.182,.17],[.182,.927]);
  for (const y of [.416,.667]) turn('#583e30',[.183,y],[.183,y+.008]);
  turn(ivory,[.18,.918],[.21,.926],[.219,.95],[.216,.974],[.195,.99],[.195,1.01],[.212,1.02],
    [.212,1.04],[.193,1.047],[.193,1.943],[.206,1.95],[.206,1.974],[.224,1.99],[.224,2.016],[.236,2.025],[.236,2.07]);
  // Recessed gold flutes, aligned with the vertical stone joints below.
  for (let i=0; i<24; i++) {
    const a = (i+.5)*tau/24, p = (u,y,r=.193) => [x+r*cos(a)-u*sin(a),y,z+r*sin(a)+u*cos(a)];
    if (i%2===0) b.quad('#614937',p(-.004,.17,.182),p(.004,.17,.182),p(.004,.922,.182),p(-.004,.922,.182));
    b.quad('#79512d',p(-.014,1.128),p(.014,1.128),p(.014,1.87),p(-.014,1.87));
    b.quad(gold,p(-.008,1.117,.195),p(.008,1.117,.195),p(.008,1.882,.195),p(-.008,1.882,.195));
  }
  turn('glow:#ffaca2',[.193,2.065],[.217,2.117],[.242,2.151]);
  turn('plaster:#f69d94',[.242,2.151],[.292,2.219],[.377,2.277],[.535,2.343]);
  turn('#ffecd8',[.535,2.343],[.551,2.358],[.551,2.384],[.538,2.394],[.572,2.422]);
  // Mushroom ceiling canopies: three scallops over each column, with lit coves above.
  for (let j=0; j<3; j++) {
    const a = tau*j/3, u = x+.663*cos(a), v = z+.663*sin(a), y = 2.414+j*.006+.002*x;
    light(b,u,y,v,.938,'plaster:#f6ddd1',18);
    b.lathe('plaster:#e7c8b9',u,v,y,[[.938,0],[.954,.021],[.954,.083]],18);
    b.lathe('glow:#ffb36b',u,v,y,[[.88,.083],[.88,.144]],18);
    for (let i=-2; i<=2; i++) light(b,u+.798*cos(a+i*.59),y-.003,v+.798*sin(a+i*.59),.046,white);
  }
}

function chair(b,x,z,a) {
  const p = (u,y,v) => [x+cos(a)*v-sin(a)*u,y,z+sin(a)*v+cos(a)*u];
  for (const s of [-1,1]) for (const t of [-1,1])
    b.rod(teak,p(.186*s,0,t>0?.247:-.182),p(.178*s,.436,.18*t),.021,.034,4);
  const band = (k,y,r,w,h,R,W) => {
    for (const t of [-1,1]) {
      b.quad(k,p(t*w,y,r),p(t*w,y,r-.06),p(t*W,h,R-.06),p(t*W,h,R));
      const d = t>0?0:-.06;
      b.quad(k,p(-w,y,r+d),p(w,y,r+d),p(W,h,R+d),p(-W,h,R+d));
    }
  };
  for (const s of [-1,1]) b.quad(red,p(.208*s,.407,-.21),p(.208*s,.407,.204),p(.208*s,.481,.204),p(.208*s,.481,-.21));
  b.quad(red,p(-.208,.481,-.21),p(-.208,.481,.204),p(.208,.481,.204),p(.208,.481,-.21));
  b.quad(red,p(-.208,.407,-.21),p(-.208,.481,-.21),p(.208,.481,-.21),p(.208,.407,-.21));
  band(red,.407,.21,.208,.971,.26,.226);
  band(walnut,.971,.26,.226,1.012,.261,.227);
  b.quad(teak,p(-.227,1.012,.201),p(-.227,1.012,.261),p(.227,1.012,.261),p(.227,1.012,.201));
}

function table(b,x,z,round) {
  if (round) {
    b.disc(teak,x,z,.693,.593,.593,.07,24);
    b.disc('glass:#a4b9b8',x,z,.764,.597,.597,.008,24);
    b.lathe(teak,x,z,0,[[.222,.077],[.112,.15],[.077,.24],[.077,.58],[.18,.705]],10);
  } else {
    b.box(teak,x,.64,z,.774,.1,1.25);
    b.box(walnut,x,.73,z,.82,.035,1.306);
    b.floor('glass:#9caeaa',x,z,.824,1.31,.772);
    for (const s of [-1,1]) for (const t of [-1,1]) b.box(teak,x+s*.354,0,z+t*.59,.067,.652,.067);
  }
  for (let i=0; i<4; i++) {
    const a = round ? .245+i*PI/2 : (i%2)*PI, d = round ? .774 : .548, v = z+(round ? 0 : i<2 ? .297 : -.297);
    chair(b,x+d*cos(a),v+d*sin(a),a);
    if (round) b.rod(teak,[x+.41*cos(a),.024,z+.41*sin(a)],[x,.21,z],.042,.059,5);
    const r = round ? .402 : .226, u = x+r*cos(a), w = v+r*sin(a);
    b.lathe('#fff6de',u,w,.773,[[.081,0],[.121,.02],[.094,.019]],10);
    light(b,u,.791,w,.095,'#efe5d2');
    if (!round && z>-9) {
      for (const dz of [-.149,.149]) b.box('metal:#cdbfae',u,.774,w+dz,.204,.008,.015);
      if (i===0 || i===3) {
        b.lathe('#f9efcb',u,w,.791,[[.083,0],[.062,.034],[.023,.046]],10);
        light(b,u,.837,w,.023,'#f9b743');
        b.rod('#814322',[u-.07,.82,w-.039],[u+.071,.82,w-.039],.017,.015,6);
      }
    }
  }
  // Water glass with a cutting, tissues and the red condiment bowl.
  b.disc('glass:#aec6b1',x,z,.774,.045,.045,.162,8);
  b.rod('#547330',[x,.778,z],[x+.026,1.195,z],.007,.004,4);
  for (let i=0; i<6; i++) {
    const a = z+i*2.39, h = 1+i*.031;
    const p = (u,v,y) => [x+.018+u*cos(a)-v*sin(a),h+y,z+u*sin(a)+v*cos(a)];
    b.quad(i%2?'#759742':'#476622',p(0,0,0),p(.071,.032,.04),p(.117,0,.005),p(.064,-.029,.048));
  }
  b.box('#ede7d7',x,.773,z-.14,.13,.074,.081);
  b.quad('#fffdf3',[x-.042,.844,z-.14],[x+.036,.844,z-.14],[x+.058,.897,z-.154],[x,.92,z-.153]);
  b.lathe('#a63020',x,z+.125,.774,[[.048,0],[.071,.041]],10);
  light(b,x,.814,z+.125,.071,'#70190c');
}

function entrance(b,sign) {
  const pearl = 'metal:#d3d0d6', black = 'metal:#2c2423', enamel = 'glow:#ff302d';
  b.box('stone:#d2c9c0',-1.85,0,-1.35,2.5,2.385,2.42);
  b.box('stone:#d2c9c0',2.5,0,-.387,1.2,2.385,.494);
  b.box('tile:#604635',2.692,0,-1.418,.816,2.385,1.568);
  for (const x of [-2.88,-2.62,-2.36,-2.1,-1.84,-1.58]) b.box(pearl,x,0,-.099,.19,1.95,.094);
  b.box(pearl,-1.025,0,-.113,.81,2.4,.08);
  b.box('metal:#918882',0,2.385,-1.35,6.2,.46,2.42);
  b.box(pearl,0,2.39,.138,4.16,1.59,.612);
  b.box('metal:#b12a31',0,3.98,.14,4.18,.138,.658);
  for (const x of [.183,1.17]) light(b,x,2.379,.146,.094,milk);
  // Flattened tread noses, dark glazed passage, folded gate and rail.
  for (let i=1; i<=8; i++) b.floor('#a58664',.65,-i*.292,2.47,.014,.002);
  for (const x of [-.587,1.887]) {
    b.box('tile:#604635',x,0,x<0?-1.355:-.398,.034,2.38,x<0?2.399:.472);
    b.box(ivory,x,0,-.112,.083,2.382,.102);
  }
  for (let i=0; i<8; i++) b.box(i%2?gold:black,1.887,1.36+i*.091,-.054,.078,.049,.012);
  for (let i=0; i<8; i++) b.box(black,-.536,0,-.302-i*.091,.033,2.38,.024);
  for (const y of [.15,1.47,2.18]) b.box(black,-.533,y,-.624,.053,.037,.747);
  for (const z of [-1.12,-1.75,-2.38]) b.rod(black,[-.456,0,z],[-.456,1.05+z*.084,z],.019);
  b.rod(teak,[-.456,.98,-.916],[-.456,.84,-2.518],.041);
  b.box(teak,2.175,0,-2.384,1.85,2.384,.368);
  b.box(gold,1.76,.417,-2.186,.991,1.812,.033);
  b.box('metal:#a64223',1.76,.435,-2.158,.965,1.776,.028);
  // The framed welcome board contains a miniature view of the same hall.
  sign(1.76,1.975,-2.135,.934,.32,'چلوکباب کلانتر','','transparent','#fff1c1');
  sign(1.76,1.719,-2.135,.44,.155,'خوش آمدید','','transparent','#ffdfab');
  sign(1.76,1.552,-2.135,.724,.139,'انواع غذاهای اصیل ایرانی','','transparent','#ffefbf');
  b.box('#dfb56f',1.76,.54,-2.133,.965,.922,.021);
  for (const u of [1.742,2.08]) b.box(ivory,u,.923,-2.115,.063,.495,.019);
  for (let i=0; i<5; i++) {
    b.box('#8d2b24',1.38+i*.147,.704+i*.069,-2.09,.135,.189,.018);
    b.box('#e2c9a0',1.59+i*.117,.632+i*.056,-2.05,.102,.018,.016);
  }
  b.quad(teak,[1.284,.54,-2.067],[2.242,.54,-2.067],[2.242,1.062,-2.067],[1.284,.59,-2.067]);
  // Paired moulded white urns and the tiered, drooping sprays at the threshold.
  for (const x of [-.4,1.68]) {
    b.lathe('#f9f6ec',x,-.54,0,[[.145,0],[.147,.038],[.066,.136],[.145,.196],[.168,.246],[.153,.291],[.204,.41],[.208,.438],[.18,.437]],14);
    b.disc('#503927',x,-.54,.414,.181,.181,.012,14);
    b.rod(teak,[x,.408,-.54],[x,1.49,-.54],.017,.006,5);
    for (let i=0; i<24; i++) {
      const a = i*2.39, r = .424-.008*i;
      const p = (u,v,y) => [x+r*(u*cos(a)-v*sin(a)),.719+.032*i+y,-.54+r*(u*sin(a)+v*cos(a))];
      for (const s of [-1,1]) {
        b.quad('#39602c',p(0,0,0),p(.41,.158*s,.024),p(.81,0,.097),p(.42,0,.076));
        for (let j=0; j<4; j++) b.quad(s>0?'#344e20':'#618038',p(.42+.15*j,0,.085-j*j*.012),
          p(.548+.15*j,0,.071-j*j*.018),p(.7+.15*j,.095*s,-.056-j*j*.017),p(.51+.15*j,.166*s,-.025-j*j*.016));
      }
    }
  }
  lettering(b,sign,enamel);
}

function lettering(b,sign,enamel) {
  // Relief stroke strips for the distinctive angular کلانتر, with its three square dots.
  const strip = (p,ink,outline,a) => {
    for (let i=1; i<a.length; i++) {
      const [x,y,u,v] = a[i-1], [X,Y,U,V] = a[i];
      b.quad(ink,p(x,y),p(X,Y),p(U,V),p(u,v));
      b.quad(outline,p(x,y),p(X,Y),p(X,Y,1),p(x,y,1));
      b.quad(outline,p(u,v),p(U,V),p(U,V,1),p(u,v,1));
    }
    for (const [x,y,u,v] of [a[0],a[a.length-1]])
      b.quad(outline,p(x,y),p(u,v),p(u,v,1),p(x,y,1));
  };
  const name = [
    [[62,277,106,291],[51,347,96,358],[37,379,83,397],[-9,419,29,448]],
    [[91,367,73,406],[157,370,167,410],[249,374,265,413],[265,289,307,299]],
    [[161,280,204,296],[145,379,192,387]], [[379,237,423,238],[357,362,400,364]],
    [[355,376,349,414],[447,378,443,416],[566,379,602,416],[562,357,612,386],
      [528,277,578,277],[544,242,577,277],[628,243,622,279]],
    [[436,239,480,239],[412,381,457,388]],
    ...[104,154,234].map(x => [[x+4,180,x+44,180],[x,216,x+40,216]])
  ];
  name.forEach((a,i)=>strip((x,y,d=0)=>[(x-516)*.00328,3.998-y*.00328,.531+i*.001-d*.095],white,'#68607b',a));
  sign(.65,3.641,.481,1.814,.612,'چلو کباب','','transparent','#fffaff');
  b.box(enamel,1.175,2.525,.488,1.188,.24,.084);
  sign(1.175,2.648,.538,1.162,.24,'\u200e۸۸۳۴۸۹۴۵-۴۷','','transparent','#fffaf2');
  // Stacked red KALANTAR on the left reveal, stroked independently of the sign font.
  const glyphs = {K:[0,6,3,2,3,8],A:[6,1,1,8,3,5],L:[0,6,6,8],N:[6,0,0,8,8,2],T:[0,2,1,7],R:[6,0,0,2,2,5,5,3,4,8]};
  [...'KALANTAR'].forEach((letter,i)=>{
    const g = glyphs[letter];
    for (let j=0; j<g.length; j+=2) {
      const x=g[j]%3-1, y=Math.floor(g[j]/3), u=g[j+1]%3-1, v=Math.floor(g[j+1]/3);
      const a=Math.atan2(v-y,u-x), h=.353*sin(a), k=.353*cos(a);
      const p = (X,Y,d=0) => [-1.025+.092*X,2.244-.267*i-.094*Y,-.018+j*.001-.064*d];
      strip(p,enamel,'#ac2724',[[x-h-k*.35,y+k-h*.35,x+h-k*.35,y-k-h*.35],[u-h+k*.35,v+k+h*.35,u+h+k*.35,v-k+h*.35]]);
    }
  });
  sign(-.798,2.155,-.064,.145,.205,'۴','','transparent','#b09061');
  for (const [x,y,w,sag] of [[-1.96,4.032,1.036,.53],[-.913,4.046,2.606,.873],[.33,3.311,1.681,.63]]) {
    const p = t => [x+w*t,y-4*t*(1-t)*sag,.569];
    for (let i=0; i<13; i++) {
      const a = p(i/13), c = p((i+1)/13);
      b.rod('#3b3038',a,c,.005,.005,3);
      b.rod(['glow:#ff3b32','glow:#48ff94','glow:#6265ff','glow:#ffdd77'][i%4],a,[a[0],a[1]-.043,a[2]],.012,.018,4);
    }
  }
}
