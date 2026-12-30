// Jeihoon Bookstore / انتشارات جیحون, Enghelab St No. 1292, Tehran.
// Sources viewed: Google Maps place ChIJZQV-TRsBjj8RzOE90mAYDZA (CID 10379979520282059212):
// cover photo ID CIABIhAKfoTOwp_SPSnxFLx8NDJa (interior), CIHM0ogKEICAgIC1vOmlTA
// (window display), CIHM0ogKEICAgID4geG19gE (closed front), review photos
// CIHM0ogKEICAgIDUk8__ZA / CIHM0ogKEICAgIDUk6-Q6gE / CIHM0ogKEICAgIDUk6_IZw
// (window, hours plaque, open front), CIHM0ogKEICAgICyh-f1OA / ...f1uAE / ...f1eA
// (business card, two shelf-wall views). Official jeihoon.net/contact confirms
// Enghelab No. 1292 and 021-66404532; Balad listing 4cqnq0RZp0K4aX has no photos.
export const venue = {
  name: 'Jeihoon Bookstore', fa: 'انتشارات جیحون',
  photos: [
    'https://www.google.com/maps/place/?q=place_id:ChIJZQV-TRsBjj8RzOE90mAYDZA',
    'https://jeihoon.net/contact',
  ],
  observed: 'Exact branch: Enghelab St No. 1292 beside Javidan 1294, phone 021-66404532 and site jeihoon.net match the roster point within ~15 m. Photographed: curved-looking reddish-brown wood-slat fascia with gold "JEIHOON PUBLICATION", double-rectangle gold logo and "انتشارات جیحون"; white/beige brick upper wall with carved brackets, flower box and arched wooden shuttered window; pale grey aluminium glazed front with large left display window and four-pane door bay, retractable blue-grey shutters closed at other times; white-painted brick window backdrop with floating white books, white shelf unit, white bench and book stacks; green hanging hours plaque on right pane and green "کتابفروشی" glass vinyl; interior with honey-wood floor-to-ceiling book walls on white brick, base drawers, white brick piers with black lantern sconces, QR plaques, dark blue rear walls, black-steel/wood shelves of thermoses and mugs, white brick "تازه‌های کتاب" pillar, oak display tables, blue dome pendants, red round poufs and open-riser wood/steel stair.',
  estimated: 'Dimensions fitted from door/person height, shelf modules and tile grid (~6.4 x 10.2 m); unseen back-of-house, exact stair rise, upper floor and reflections inferred. The official site About images are Figma-exported illustrative/AI-looking renders and were not used for geometry. Older review photos show honey-wood shelves throughout while the 2026 cover photo shows the blue rear walls, gift shelving and stair; both photographed states are combined. Window contents change (Oppenheimer banner and yellow promo sheet omitted as transient); neighbouring shopfront and closed-shutter state omitted; fascia curvature flattened and sign lettering is textured, not cut metal.',
  width: 6.4, depth: 10.2, entry: 1.635,
  eye: [0.25, 7.2, 0.115], aim: [0.25, -1.0],
  solids: [
    [-3.15,-5.1,.05,5.1],[3.15,-5.1,.05,5.1],[0,-10.14,3.2,.05],
    [-1.40,-.10,1.64,.11],[0.33,-.06,.09,.08],[0.66,-.06,.24,.09],
    [2.60,-.06,.23,.09],[3.00,-.06,.19,.09],
    [-2.98,-3.45,.26,2.15],[2.98,-2.60,.26,2.0],
    [-2.98,-7.18,.26,1.25],[2.98,-5.58,.26,.77],
    [-1.55,-2.35,.58,1.02],[-1.35,-4.65,.60,.98],
    [0.45,-6.9,.34,.34],[-0.05,-6.35,.72,.33],
    [2.60,-8.05,.52,1.9],[-1.15,-9.98,.78,.16],
    [2.85,-4.65,.20,.30],[-2.80,-3.46,.24,.28],[-2.90,-5.74,.24,.28],
  ],
};

const { sin, cos, PI } = Math;
const fr = n => { const v = sin(n * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); };
const spines = ['#a9333a','#2d5d8c','#d49b3a','#3a7868','#e6d8ba','#7c4266','#27313e',
  '#c8683c','#7191b2','#e8e7de','#5b6b3b','#b4563c','#d9c14a','#6a4a3a','#e8b7a0','#3653a0'];
const covers = ['#f4f2ea','#eae7dd','#faf8f2','#e2e6e3','#eee8db'];
const glass = 'glass:#cfe0dc', alu = 'metal:#8f9b95', dark = 'metal:#25282c';
const wOak = 'wood:#bd8a4e', wMid = 'wood:#a56e3b', wDark = 'wood:#855231';

export function draw(b, sign) {
  const box = b.box.bind(b), q = b.quad.bind(b), fl = b.floor.bind(b);
  const rod = b.rod.bind(b), disc = b.disc.bind(b), lathe = b.lathe.bind(b), ball = b.ball.bind(b);
  const front = (k,x,y,z,w,h) => q(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  const gold = 'metal:#c9a45e';

  // Floor slab, tiled floor and grout grid.
  box('concrete:#70675d',0,-.12,-5.1,6.4,.12,10.2);
  fl('tile:#cfccc1',0,-5.1,6.4,10.2,0);
  for (let i=-3;i<=3;i++) fl('stone:#aaa79d',i*1.0,-5.1,.012,10.2,.004);
  for (let j=0;j<=10;j++) fl('stone:#aaa79d',0,-j*1.0,6.4,.012,.004);

  // Structural shell: brick side walls, blue rear wall, ceiling with stair opening.
  for (const s of [-1,1]) box('brick:#d5cebd',s*3.15,0,-5.1,.12,6.3,10.2);
  box('plaster:#2f4554',0,0,-10.14,6.4,5.8,.12);
  box('brick:#dfdcd2',-3.08,0,-3.35,.04,2.98,4.2);
  box('plaster:#2f4554',-3.08,0,-7.92,.04,2.98,4.55);
  box('brick:#dfdcd2',3.08,0,-2.62,.04,2.98,4.12);
  box('plaster:#2f4554',3.08,0,-7.62,.04,2.98,4.95);
  fl('plaster:#ece8dd',-0.55,-5.1,5.3,10.2,2.98);
  fl('plaster:#ece8dd',2.65,-3.25,1.1,6.5,2.98);
  box('concrete:#8b8579',0,6.3,-5.1,6.4,.14,10.2);
  box('stone:#bdb6a4',0,6.44,-.18,6.5,.16,.4);

  // Front facade: piers, white brick sill, header and upper brick wall.
  box('brick:#e0ddd2',-3.12,0,-.08,.16,2.63,.16);
  box('brick:#e0ddd2',3.01,0,-.08,.38,2.63,.16);
  box('brick:#e0ddd2',-1.40,0,-.08,3.28,.55,.16);
  box('plaster:#d9d5c9',0,2.62,-.10,6.4,.36,.2);
  box('brick:#d9d2bf',0,3.45,-.19,6.4,2.85,.34);
  box('brick:#d6cfbd',-3.12,2.63,-.10,.16,.82,.20);
  box('brick:#d6cfbd',3.01,2.63,-.10,.38,.82,.20);

  // Storefront glazing, transoms and aluminium frames.
  q(glass,[-3.04,.55,-.05],[.24,.55,-.05],[.24,2.62,-.05],[-3.04,2.62,-.05]);
  box(alu,0.33,0,-.06,.18,2.74,.12);
  box(alu,-3.01,2.58,-.05,.06,.07,.12);
  box(alu,.21,2.58,-.05,.06,.07,.12);
  box(alu,-1.40,2.26,-.05,3.28,.065,.12);
  box(alu,-1.40,.53,-.05,3.28,.055,.12);
  box(alu,-3.02,.55,-.05,.055,2.08,.12);
  box(alu,.22,.55,-.05,.055,2.08,.12);
  // Door bay outer frame and transom.
  box(alu,.44,0,-.05,.05,2.63,.12);
  box(alu,2.80,0,-.05,.05,2.63,.12);
  box(alu,1.62,2.26,-.05,2.42,.065,.12);
  box(alu,1.62,2.58,-.05,2.42,.065,.12);
  q(glass,[.44,2.33,-.045],[2.80,2.33,-.045],[2.80,2.58,-.045],[.44,2.58,-.045]);
  // Fixed side lights, door leaves and rails.
  for (const [x0,x1] of [[.465,.86],[2.39,2.775]]) {
    q(glass,[x0,.12,-.045],[x1,.12,-.045],[x1,2.24,-.045],[x0,2.24,-.045]);
    for (const x of [x0,x1]) box(alu,x,.08,-.05,.05,2.20,.11);
    box(alu,(x0+x1)/2,.08,-.05,x1-x0,.055,.11);
    box(alu,(x0+x1)/2,2.20,-.05,x1-x0,.055,.11);
  }
  for (const [x0,x1,hx] of [[.905,1.60,1.555],[1.67,2.365,1.715]]) {
    q(glass,[x0+.045,.15,-.042],[x1-.045,.15,-.042],[x1-.045,2.18,-.042],[x0+.045,2.18,-.042]);
    for (const x of [x0+.025,x1-.025]) box(alu,x,.08,-.05,.05,2.18,.11);
    box(alu,(x0+x1)/2,.07,-.05,x1-x0-.05,.085,.11);
    box(alu,(x0+x1)/2,2.18,-.05,x1-x0-.05,.055,.11);
    rod('metal:#3a3e42',[hx,.86,.055],[hx,1.56,.055],.013,.013,6);
    rod('metal:#3a3e42',[hx,.92,.045],[hx,.92,-.04],.011,.011,5);
    rod('metal:#3a3e42',[hx,1.50,.045],[hx,1.50,-.04],.011,.011,5);
  }
  for (const x of [.56,.69,2.50,2.64]) box('metal:#7d8884',x,2.19,-.005,.07,.045,.008);
  box('stone:#55575a',1.62,.003,-.075,2.4,.035,.14);

  // Window display: white brick backdrop, ledge, floating books, white shelf, bench and plants.
  box('brick:#e1ded3',-1.40,.55,-1.02,3.28,2.07,.14);
  box('brick:#e1ded3',-3.02,.55,-.52,.06,2.07,1.0);
  box('brick:#e1ded3',.22,.55,-.52,.06,2.07,1.0);
  box('wood:#c18e52',-1.40,.57,-.50,3.22,.17,.96);
  fl('plaster:#e8e4d8',-1.40,-.52,3.22,.96,2.62);
  function faceBook(x,y,z,w,h,key,mark='#d6ad83') {
    box(key,x,y,z,w,h,.03);
    front(mark,x,y+h*.34,z+.018,w*.56,h*.09);
    front('#b9c4bc',x,y+h*.52,z+.018,w*.44,h*.07);
    if (key !== '#faf8f2') front('#faf8f2',x,y+h*.70,z+.019,w*.5,h*.06);
  }
  // White wall-mounted book ledges.
  const wallBooks = [
    [-2.66,1.05],[-2.25,1.05],[-0.56,1.08],[-0.17,1.08],
    [-2.72,1.52],[-2.30,1.52],[-0.60,1.54],[-0.19,1.54],
    [-2.62,1.99],[-2.20,1.99],[-0.54,2.02],[-0.16,2.02],
    [-1.57,2.31],[-1.17,2.31],[-.77,2.31],
  ];
  wallBooks.forEach(([x,y],i) => {
    box('wood:#d9d4c6',x,y-.032,-.90,.30,.032,.16);
    faceBook(x,y,-.918,.205,.285,covers[i%covers.length],i%3?'#d6ad83':'#8fb7ad');
  });
  // White central shelf unit with glass shelves.
  for (const x of [-1.90,-.82]) box('#f0eee7',x,1.14,-.86,.045,1.12,.20);
  for (const y of [1.14,1.39,1.64,1.89,2.22]) box('#f0eee7',-1.36,y,-.86,1.13,.045,.20);
  for (const y of [1.19,1.44,1.69,1.94]) {
    for (const x of [-1.60,-1.36,-1.12]) {
      const i=Math.round((y*100+x*10));
      faceBook(x,y,-.80,.19,.26,covers[(i+7)%covers.length],i%2?'#d6ad83':'#9fc4ba');
    }
  }
  front('#f7f5ef',-1.36,1.87,-.755,1.1,.015);
  // Book stacks on the wooden display ledge.
  function flat(x,z,w,d,key,y=.74) { box(key,x,y,z,w,.035,d); box('#f2ead8',x,y+.035,z,w*.56,.006,.015); }
  function stack(x,z,w,d,n,s,y=.74) {
    for (let i=0;i<n;i++) flat(x+(fr(s+i*5)-.5)*.035,z+(fr(s+i*9)-.5)*.035,
      w*(.82+fr(s+i)*.16),d*(.82+fr(s+i*3)*.16),spines[(s+i*3)%spines.length],y+i*.037);
  }
  stack(-2.78,-.38,.30,.36,4,1); stack(-2.38,-.33,.26,.32,3,6);
  stack(-.58,-.38,.27,.34,4,11); stack(-.10,-.35,.25,.33,3,16);
  box('wood:#8c7556',-2.83,.74,-.75,.28,.17,.22);
  for (let i=0;i<4;i++) {
    ball('#567437',-2.93+i*.065,.97+fr(i)*.05,-.75,.055,.065,.055,6);
    ball('#749146',-2.88+i*.05,1.03+fr(i+4)*.04,-.69,.04,.045,.04,5);
  }
  // White mini bench with two silhouette books and a potted plant.
  box('#ecebe5',-1.38,.74,-.36,.58,.045,.22);
  for (const x of [-1.63,-1.13]) box('#ecebe5',x,.74,-.36,.045,.15,.22);
  for (const x of [-1.29,-1.06]) {
    faceBook(x,.79,-.44,.20,.29,'#f7f5ef','#252a2c');
    front('#252a2c',x,.79+.06,-.422,.085,.15);
  }
  lathe('#e8e4da',-.44,.79,-.47,[[.06,0],[.075,.06],[.06,.12],[0,.13]],10,1);
  for (let i=0;i<6;i++) {
    const a=i*2.1;
    rod('#4f7035',[-.44,.91,-.47],[-.44+cos(a)*.13,1.0+fr(i)*.14,-.47+sin(a)*.12],.012,.007,5);
    ball(i%2?'#62833d':'#3f5f2d',-.44+cos(a)*.13,1.0+fr(i)*.14,-.47+sin(a)*.12,.035,.045,.035,5);
  }
  // Soft yellow promo board (no invented copy) behind the right-hand books.
  box('wood:#d3b46c',.03,.90,-.86,.35,.52,.03);
  box('#e9d37e',.03,.94,-.84,.29,.43,.012);
  for (let i=0;i<4;i++) box('#6c6250',.03,1.03+i*.075,-.832,.19-i*.025,.012,.006);

  // Fascia, corbels, arched upper window and flower box.
  box('wood:#6a382c',0,2.64,.275,6.46,.81,.55);
  for (let i=0;i<8;i++) box('#4a251c',0,2.71+i*.095,.558,6.44,.014,.012);
  box('#3a2e28',0,3.43,.275,6.52,.06,.59);
  box('#3a2e28',0,2.61,.275,6.52,.035,.59);
  for (const x of [-2.2,-.8,.7,2.15]) {
    disc('#3b3730',x,.32,2.625,.052,.052,.018,10);
    fl('glow:#fff0c8',x,.32,.068,.068,2.622);
  }
  // Extruded gold logo.
  const lx=0.0, lz=.565;
  box(gold,lx-.16,2.84,lz,.062,.38,.024);
  box(gold,lx,3.16,lz,.34,.062,.024);
  box(gold,lx,2.995,lz,.34,.055,.024);
  box(gold,lx,2.84,lz,.34,.062,.024);
  box(gold,lx+.135,2.84,lz,.062,.382,.024);
  // Upper window: carved brackets, wood arch, open louvred shutters, flower box.
  for (const x of [-.45,.45]) {
    box('wood:#b6a284',x,3.47,.035,.20,.27,.12);
    box('wood:#8d765b',x,3.47,.10,.045,.27,.03);
    box('wood:#8d765b',x,3.47,.10,.14,.035,.03);
  }
  box('wood:#6d4630',0,3.67,.16,1.78,.24,.36);
  box('wood:#513321',0,3.67,.345,1.74,.045,.03);
  const wc='#6f8e93', wx=0, wy=4.02, ww=1.42, wh=.64;
  box('wood:#7a5138',wx,wy-.06,.02,ww+.16,.07,.10);
  for (const s of [-1,1]) {
    box('wood:#7a5138',wx+s*(ww/2+.02),wy,.025,.075,wh,.09);
    box('wood:#7a5138',wx+s*.235,wy,.03,.045,wh,.07);
  }
  box('wood:#7a5138',wx,wy+.30,.03,ww,.045,.08);
  box('wood:#7a5138',wx,wy+wh,.03,ww,.06,.10);
  for (const [x0,x1,c] of [[-.69,-.25,'#5e7b82'],[-.21,.21,'#6c8b91'],[.25,.69,'#79979b']]) {
    for (const [y0,y1] of [[wy+.02,wy+.285],[wy+.32,wy+wh-.02]])
      front(c,(x0+x1)/2,y0,.022,x1-x0,y1-y0);
  }
  // Semicircular fanlight.
  const cy=wy+wh, R=.68, seg=6;
  for (let i=0;i<seg;i++) {
    const a0=i*PI/seg, a1=(i+1)*PI/seg;
    const p0=[Math.cos(a0)*R,cy+sin(a0)*R,.024], p1=[Math.cos(a1)*R,cy+sin(a1)*R,.024];
    q(['#5f7d84','#6f8e93','#7d9ca0'][i%3],[0,cy,.024],p0,p1,p1);
  }
  for (let i=0;i<=seg;i++) {
    const a=i*PI/seg, p=[Math.cos(a)*R,cy+sin(a)*R,.045];
    rod('wood:#7a5138',[0,cy,.045],p,.028,.018,5);
    if (i<seg) {
      const a2=(i+1)*PI/seg;
      rod('wood:#7a5138',p,[Math.cos(a2)*R,cy+sin(a2)*R,.045],.035,.035,5);
    }
  }
  disc('wood:#7a5138',0,.045,cy-.035,.07,.07,.045,8);
  for (const s of [-1,1]) {
    const xc=s*.995;
    box('wood:#8a5b3d',xc,wy,.012,.46,1.18,.05);
    box('#5f3d2b',xc,wy+.06,.045,.35,1.06,.018);
    for (let j=0;j<10;j++) box('wood:#9d7050',xc,wy+.10+j*.10,.058,.34,.035,.022);
    box('metal:#3b3632',s*.77,wy+.25,.055,.045,.16,.035);
    box('metal:#3b3632',s*.77,wy+.86,.055,.045,.16,.035);
  }
  // Greenery spilling from the flower box.
  for (let i=0;i<11;i++) {
    const x=-.78+i*.15, k=['#4f7034','#688a3f','#38572b'][i%3];
    ball(k,x,3.89+fr(i)*.07,.20+fr(i+3)*.12,.10,.085,.10,5);
    if (i%3===1) {
      rod(k,[x,3.84,.28],[x+(fr(i)-.5)*.20,3.50+fr(i+5)*.12,.34],.018,.007,5);
      ball(k,x+(fr(i)-.5)*.20,3.50+fr(i+5)*.12,.34,.045,.035,.04,4);
    }
  }

  // Wall shelving helper: honey wood or steel-edged cases, dense book spines.
  function shelfRun(side,zMin,zMax,bays,o={}) {
    const H=o.h??2.62, base=o.base??.48, rows=o.rows??5;
    const frame=o.frame??'wood:#a36a37', board=o.board??'wood:#b77e46',
      len=zMax-zMin, zc=(zMin+zMax)/2, bayW=len/bays, rowH=(H-base-.06)/rows;
    box(o.back??'wood:#8f5a32',side*3.055,0,zc,.05,H,len);
    box(frame,side*2.91,H-.065,zc,.42,.065,len+.02);
    if (base>0) {
      box(base>.3?frame:'wood:#5e4229',side*2.90,0,zc,.36,base,len);
      if (base>.3) for (let i=0;i<bays;i++) {
        const z0=zMin+(i+.5)*bayW;
        box(o.drawer??'wood:#b47b44',side*2.705,.075,z0,.032,base-.15,bayW-.11);
        disc('metal:#cbb47b',side*2.69,z0,base*.52,.022,.022,.02,8);
      }
    }
    for (let i=0;i<=bays;i++) box(frame,side*2.91,base,zMin+i*bayW,.38,H-base,.05);
    for (let bi=0;bi<bays;bi++) {
      const z0=zMin+bi*bayW, z1=z0+bayW;
      for (let r=0;r<rows;r++) {
        const y0=base+r*rowH;
        if (r>0) box(board,side*2.91,y0-.03,(z0+z1)/2,.37,.03,bayW-.06);
        let z=z0+.075, k=0;
        const seed=bi*13+r*7+(o.seed??0)+Math.abs(side)*5;
        while (z < z1-.07) {
          const th=.048+fr(seed*31+k*17)*.058;
          if (z+th > z1-.05) break;
          if (k%7===3) { z+=.08; k++; continue; }
          const bh=Math.min(rowH-.075,rowH*(.55+fr(seed*19+k*7)*.34));
          const key=spines[Math.floor(fr(seed*11+k*29)*spines.length)];
          box(key,side*2.91,y0,z+th/2,.20,bh,th-.003);
          if (k%4===1) q('#efe6d2',[side*2.808,y0+bh*.57,z+.006],[side*2.808,y0+bh*.57,z+th-.007],
            [side*2.808,y0+bh*.73,z+th-.007],[side*2.808,y0+bh*.73,z+.006]);
          z+=th+.004; k++;
        }
      }
    }
  }
  shelfRun(-1,-5.55,-1.35,4,{seed:1});
  shelfRun(1,-4.55,-.65,4,{seed:2});
  shelfRun(-1,-8.42,-5.94,2,{seed:3,frame:'metal:#2b2d31',board:'wood:#aa7340',
    back:'plaster:#2d4351',base:.30,rows:5,h:2.58});
  // White brick piers with black lantern sconces and QR notices.
  function pier(x,z,w=.26,d=.38) {
    box('brick:#e2dfd4',x,0,z,w,2.78,d);
    box('stone:#beb6a4',x,2.78,z,w+.04,.06,d+.04);
  }
  function lantern(x,z,dir) {
    const bx=x+dir*.17, y=1.96;
    rod(dark,[x,2.20,z],[bx,2.20,z],.018,.015,6);
    rod(dark,[bx,2.20,z],[bx,2.10,z],.012,.012,6);
    lathe(dark,bx,z,y+.10,[[.095,0],[.105,.035],[.055,.085],[.02,.12],[0,.13]],8,1);
    lathe('glow:#ffd894',bx,z,y,[[.06,0],[.085,.03],[.085,.11],[.06,.15]],8,1);
    for (const a of [0,PI/2,PI,3*PI/2])
      rod(dark,[bx+cos(a)*.082,y+.02,z+sin(a)*.082],[bx+cos(a)*.082,y+.17,z+sin(a)*.082],.009,.009,4);
    lathe(dark,bx,z,y-.025,[[.06,0],[.075,.02],[.05,.035],[0,.04]],8,1);
  }
  function qr(x,y,z,side) {
    box('#f4f1e8',x,y,z,.013,.15,.15);
    for (let i=0;i<5;i++) for (let j=0;j<5;j++)
      if ((i<2&&j<2)||(i===4&&j===4)||((i*3+j*5+i*j)%3===0))
        box('#202226',x+side*.009,y+.016+i*.024,z-.048+j*.024,.006,.021,.021);
  }
  pier(-2.83,-3.46); lantern(-2.68,-3.46,1); qr(-2.70,1.65,-3.54,1); qr(-2.70,1.65,-3.39,1);
  pier(-2.90,-5.74,.28,.34); lantern(-2.75,-5.74,1);
  pier(2.85,-4.68,.26,.34); lantern(2.71,-4.68,-1);

  // Right-rear steel and wood gift shelving: thermoses, mugs, glass bottles, jars.
  const giftX=2.88;
  box('wood:#a9703d',giftX,0,-5.58,.34,.32,1.42);
  for (const z of [-6.26,-5.58,-4.90]) {
    rod(dark,[giftX-.17,.05,z],[giftX-.17,2.18,z],.022,.022,6);
    rod(dark,[giftX+.16,.05,z],[giftX+.16,2.18,z],.022,.022,6);
  }
  for (const y of [.30,.74,1.18,1.62,2.06]) box('wood:#b78249',giftX,y,-5.58,.36,.045,1.40);
  const giftCols=['#d9c7b3','#8db6ab','#3e6f7a','#b17e78','#e7d5a5','#738b97','#c3a78d','#e9e0d2','#9d6b5b'];
  for (let r=0;r<5;r++) {
    const y=[.345,.785,1.225,1.665,2.105][r];
    for (let i=0;i<5;i++) {
      const z=-6.08+i*.24+((r%2)?.04:0), col=giftCols[(r*4+i*3)%giftCols.length], kind=(r*3+i*5)%4;
      if (kind===0) {
        lathe(col,giftX,y,z,[[.043,0],[.045,.14],[.032,.20],[0,.20]],8,1);
        disc('metal:#d6d2c8',giftX,z,y+.20,.032,.032,.018,8);
      } else if (kind===1) {
        lathe(col,giftX,y,z,[[.048,0],[.05,.085],[0,.09]],7,1);
        rod('metal:#2f3336',[giftX+.045,y+.045,z],[giftX+.085,y+.045,z],.009,.009,4);
        rod('metal:#2f3336',[giftX+.085,y+.02,z],[giftX+.085,y+.075,z],.009,.009,4);
      } else if (kind===2) {
        lathe(glass,giftX,y,z,[[.039,0],[.043,.11],[.017,.16],[.017,.22],[0,.22]],7,1);
        disc(col,giftX,z,y+.19,.019,.019,.03,7);
      } else {
        box(col,giftX,y,z,.11,.10+.04*(i%2),.11);
        box('#f4eddc',giftX,y+.06,z,.115,.022,.115);
      }
    }
  }

  // Back wood panel with canvas tote bags, small framed portrait and shelf goods.
  box('wood:#a16b3a',-1.15,0,-9.96,1.78,2.28,.18);
  box('wood:#7f502c',-1.15,2.20,-9.94,1.84,.09,.22);
  for (let i=0;i<6;i++) box('wood:#8c5932',-1.92+i*.31,2.02,-9.87,.025,1.9,.03);
  const toteCols=['#e9dec6','#e3d6ba','#f0e8d6','#d8cbb0','#eadfc8'];
  for (let i=0;i<5;i++) {
    const x=-1.72+i*.25, y=1.08+(i%2)*.17, z=-9.84;
    box(toteCols[i%toteCols.length],x,y,z,.27,.34,.08);
    for (const s of [-1,1])
      rod('#cdbb93',[x+s*.09,y+.34,z-.02],[x+s*.05,y+.50,z-.02],.011,.011,5),
      rod('#cdbb93',[x-s*.09,y+.34,z-.02],[x-s*.05,y+.50,z-.02],.011,.011,5);
    front(i%2?'#b9a887':'#8f806b',x,y+.13,z+.042,.10,.10);
  }
  box('wood:#211d1a',-.05,1.52,-9.84,.21,.28,.03);
  front('#d8d5ce',-.05,1.54,-9.823,.17,.24);
  front('#6c6b69',-.05,1.62,-9.822,.05,.13);
  box('#c9c5bb',-.05,1.55,-9.822,.10,.045,.008);

  // White brick "new books" pillar with hanging display books.
  box('brick:#e2dfd4',0.45,0,-6.9,.52,2.98,.52);
  box('stone:#beb6a4',0.45,2.96,-6.9,.56,.05,.56);
  box('#1d1d1d',0.45,2.08,-6.62,.50,.17,.04);
  for (let i=0;i<3;i++) {
    faceBook(0.45,.68+i*.40,-6.61,.20,.28,covers[(i+2)%covers.length],i%2?'#cf9f75':'#87ada6');
    box('wood:#c9b896',0.45,.65+i*.40,-6.59,.25,.03,.10);
  }
  // Two red round poufs at the foot of the stair.
  for (const [x,z] of [[-0.12,-6.35],[0.36,-6.18]])
    lathe('fabric:#9b3038',x,z,0,[[.20,0],[.235,.04],[.245,.20],[.22,.34],[.14,.40],[0,.415]],10,1);

  // Display tables with stationery, stacked books and a planter tray.
  function table(x,z,w,d,h) {
    box(wOak,x,h-.055,z,w,.055,d);
    box(wMid,x,h-.17,z,w-.13,.115,d-.13);
    for (const sx of [-1,1]) for (const sz of [-1,1])
      box(wMid,x+sx*(w/2-.085),0,z+sz*(d/2-.085),.075,h-.055,.075);
    box(wMid,x,.17,z,w-.17,.035,d-.17);
  }
  function notebook(x,z,y,w,d,key,s) {
    box(key,x,y,z,w,.026,d);
    box('#f2ead8',x,y+.026,z,w*.62,.006,.02);
    if (s%3===0) box('#d6c8ad',x,y+.026,z+d*.22,w*.22,.007,d*.28);
  }
  table(-1.55,-2.35,1.00,1.78,.76);
  table(-1.35,-4.65,1.04,1.72,.66);
  const coverCols=['#d8b25c','#8c4f72','#3d7282','#c56b59','#e8dfc9','#53745a','#282f3d','#b24a44','#e2c58c','#7c9b9f'];
  for (let i=0;i<4;i++) for (let j=0;j<5;j++) {
    const x=-1.86+i*.215+((j%2)?.012:0), z=-3.05+j*.28;
    if (j===4 && (i===1||i===2)) continue;
    notebook(x,z,.76+(i%2)*.028,.19,.25,coverCols[(i*3+j*5)%coverCols.length],i+j);
  }
  // Glass bowl of pens and small box on first table.
  lathe('glass:#d6e4e0',-1.74,.76,-1.99,[[.08,0],[.10,.05],[.10,.10],[0,.105]],10,1);
  for (let i=0;i<6;i++) rod(spines[i+2],[-1.74+(fr(i)-.5)*.11,.78,-1.99+(fr(i+4)-.5)*.11],
    [-1.74+(fr(i+2)-.5)*.17,1.05+fr(i+1)*.05,-1.99+(fr(i+7)-.5)*.17],.009,.006,4);
  for (let i=0;i<3;i++) stack(-1.70+i*.36,-4.95,.26,.34,3,3+i*5,.66);
  box('wood:#b0804d',-1.70,.66,-4.28,.55,.055,.42);
  for (let i=0;i<3;i++) {
    lathe(['#d8cec1','#b86a5a','#e4dccb'][i],-1.86+i*.16,.715,-4.28,[[.05,0],[.06,.07],[.052,.12],[0,.125]],8,1);
    for (let j=0;j<3;j++) ball(['#5c7c3b','#789346','#456331'][j%3],
      -1.86+i*.16+(fr(i*7+j)-.5)*.09,.86+fr(j+i)*.04,-4.28+(fr(i+j*3)-.5)*.09,.045,.04,.045,5);
  }
  // A couple of face-out books on tiny stands on the second table.
  for (let i=0;i<3;i++) {
    faceBook(-1.74+i*.38,.72+.05,-4.53,.21,.28,spines[(i*4+1)%spines.length],'#f4eddc');
    box(wDark,-1.74+i*.38,.69,-4.50,.24,.04,.10);
  }

  // Open-riser oak and black steel stair, landing and railing in the rear right bay.
  for (let i=0;i<14;i++) {
    const yT=(i+1)*.168, z=-6.32-i*.215;
    box('wood:#b98850',2.55,yT-.05,z,.90,.05,.215);
    box(dark,2.55,yT-.12,z+.085,.86,.06,.025);
  }
  box('wood:#b5854e',2.55,2.29,-9.73,.92,.08,1.02);
  for (const x of [2.09,3.01]) rod(dark,[x,.10,-6.20],[x,2.38,-9.30],.042,.042,5);
  for (const i of [0,4,8,13]) {
    const yT=(i+1)*.168, z=-6.32-i*.215;
    rod(dark,[2.09,yT,z],[2.09,yT+.88,z],.021,.021,6);
  }
  rod(dark,[2.09,.94,-6.30],[2.09,3.23,-9.26],.03,.03,6);
  rod(dark,[2.09,1.36,-6.30],[2.09,1.36,-9.26],.018,.018,5);
  // Under-stair blue backdrop shelves with a few boxes/books.
  box('plaster:#263c4a',2.90,0,-7.45,.28,1.65,1.6);
  for (let r=0;r<3;r++) {
    box('wood:#9d683a',2.73,.32+r*.44,-7.45,.30,.035,1.56);
    for (let i=0;i<6;i++) box(spines[(r*3+i*2)%spines.length],2.74,.355+r*.44,-8.10+i*.24,.16,.25+fr(i+r)*.07,.045);
  }

  // Ceiling tracks and blue dome pendants.
  function track(x,z0,z1,n=4) {
    box(dark,x,2.94,(z0+z1)/2,.042,.042,Math.abs(z1-z0));
    for (let i=0;i<n;i++) {
      const z=z0+(z1-z0)*(i+.5)/n;
      rod(dark,[x,2.94,z],[x,2.83,z],.017,.015,6);
      lathe(dark,x,z,2.77,[[.032,0],[.052,.055],[.02,.085],[0,.09]],8,1);
      fl('glow:#ffe4b0',x,z,.072,.072,2.772);
    }
  }
  track(-1.45,-4.95,-1.85,4);
  track(0.55,-8.55,-5.55,4);
  track(2.25,-4.15,-1.25,3);
  function pendant(x,z,yb) {
    rod(dark,[x,2.98,z],[x,yb+.19,z],.007,.007,5);
    disc(dark,x,z,2.95,.045,.045,.025,8);
    lathe('metal:#3d5c78',x,z,yb,[[.22,0],[.215,.055],[.17,.12],[.11,.17],[.05,.19],[0,.195]],12,1);
    fl('glow:#d9efff',x,z,.31,.31,yb+.012);
  }
  pendant(-1.28,-2.15,2.35);
  pendant(-1.35,-4.35,2.20);
  pendant(.12,-5.55,2.12);
  pendant(1.45,-5.10,2.28);
  pendant(2.15,-2.85,2.38);

  // Six signs: fascia English + Persian, door vinyl, hours plaque, pillar plaque and address.
  sign(-1.52,3.05,.566,1.92,.30,'','JEIHOON PUBLICATION','transparent','#d8b36c');
  sign(1.54,3.05,.566,1.72,.34,'انتشارات جیحون','','transparent','#d1ad66');
  sign(1.14,1.18,-.025,.56,.20,'کتابفروشی','','transparent','#246c54');
  box('#e9e7dc',2.60,1.30,-.020,.60,.40,.018); // white backing for hanging plaque
  sign(2.60,1.50,-.008,.54,.34,'ساعات کار فروشگاه','۸:۳۰ تا ۲۱:۳۰ · جمعه ۱۵ تا ۲۰','#4b9b68','#f4f6eb');
  rod('metal:#d8d4c9',[2.60,1.85,-.008],[2.37,1.70,-.008],.008,.008,5);
  rod('metal:#d8d4c9',[2.60,1.85,-.008],[2.83,1.70,-.008],.008,.008,5);
  disc('metal:#c8c4b8',2.60,-.008,1.84,.028,.028,.014,8);
  sign(0.45,2.17,-6.60,.48,.15,'تازه‌های کتاب','','#1d1d1d','#f0e7d6');
  sign(3.00,2.08,.004,.22,.15,'۱۲۹۲','','#2f5b88','#f4f0e3');
}
