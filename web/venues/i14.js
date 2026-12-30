export const venue = {
  name: 'Denjeh Breakfast', fa: 'صبحانه سرای دنجه',
  photos: [
    // 2023-04-23, 2023-11-03 (plain, -1, -2), 2024-03-05, P3-26, P7-25.
    'https://cafegarditehran.com/cafe/صبحانه-سرای-دنجه/',
    // IMG_20260702_212131_929 (room) and _212236_604-1 (two signs and number plate).
    'https://restaurantgard.ir/listing/صبحانه-سرای-دنجه/',
    // Same hall and room views, plus close-ups of the place settings.
    'https://batabe.com/businesses/2921/denjeh',
  ],
  observed: 'The Denjeh Breakfast blade and blue ۲۵۰ plaque match denjeh.com and Balad 6tfr6D6n8CkR1j, Iranshahr St, Tehran. Reed blinds on green doors, planted stair hall, mirror and runners, glazed transom, shared pine tables, fluted glass lights, tree print, stepped side opening and fan.',
  estimated: 'Scaled from the door, tiles and stools. Hall length, room perimeter, upper stair landing and side opening inferred. The photos show different seating and corner lamps; both stools and chairs are represented. Service space and upstairs omitted.',
  width: 5.2, depth: 12.1, entry: 0, eye: [1.32, 2.73, 0.045], aim: [-0.27, -0.5],
  solids: [
    ...[-1, 1].flatMap(s => [[1.73*s,-0.23,0.87,0.23], [2.04*s,-3.75,0.56,3.29], [1.12*s,-0.91,0.36,0.45],
      [2.54*s,-9.54,0.06,2.4]]),
    [-1,-1.69,0.48,0.33], [-0.87,-4.46,0.61,2.44], [1.28,-2.8,0.2,0.66],
    [-1.37,-7.04,1.23,0.1], [1.89,-7.04,0.71,0.1],
    [0,-12.02,2.6,0.08], [-0.93,-7.97,0.88,0.8], [-1.67,-9.5,0.77,0.98], [1.85,-8.22,0.63,0.94],
    [2.05,-10.51,0.43,1.35], [0,-11.2,1.64,0.74], [-2.03,-11.2,0.4,0.74],
  ],
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math, both = [-1,1];
  const cream = 'plaster:#e7d8c0', warm = 'plaster:#f3e7d0', slab = 'stone:#c8ad94', pink = 'stone:#c19e94';
  const mint = 'metal:#98b772', brass = 'metal:#bc8945', black = 'metal:#252427', white = '#fff6e3';
  const walnut = 'wood:#754730', dark = 'wood:#503427', pine = 'wood:#e4b179', light = 'glow:#fff3cb';
  const box = (...p) => b.box(...p), rod = (k,a,c,r,e=r,n=6) => b.rod(k,a,c,r,e,n);
  const line = (k,pts,r,n=5) => pts.slice(1).forEach((p,i) => rod(k,pts[i],p,r,r,n));
  const arc = (n,point) => Array.from({length:n+1},(_,i) => point(i/n));
  const strip = (k,pts) => { for(let i=1;i<pts.length;i++) b.quad(k,...pts[i-1],pts[i][1],pts[i][0]); };
  const disk = (k,x,y,z,r,h,n=12) => b.disc(k,x,z,y,r,r,h,n);

  // Pink stone reveals, lintel and the two open leaves with tied cane blinds.
  box('concrete:#837264',0,-0.15,-6.05,5.2,0.15,12.1);
  for (const s of both) {
    box(cream,2.04*s,0,-3.7,1.12,3.79,6.52);
    box(pink,1.73*s,0,-0.342,1.74,3.79,0.236);
    for(let i=0;i<5;i++) for(let j=0;j<3;j++)
      box(['stone:#c7a69d',pink,'stone:#b79891'][(2*i+j)%3],s*(1.15+j*0.58),i*0.758,-0.197,0.577,0.755,0.06);
    box(mint,s*0.826,0,-0.413,0.066,3.06,0.07);
    box(mint,s*0.814,0.012,-0.874,0.05,2.364,0.816);
    for(const f of both) {
      box('wood:#c49c64',s*0.814+f*0.032,0.375,-0.874,0.018,1.932,0.703);
      for(let i=0;i<53;i++) {
        const x=s*.814+f*.043, y=.39+.036*i;
        b.quad(i%3?'#d9b680':'#ac8253',[x,y,-1.225],[x,y,-.523],[x,y+.017,-.523],[x,y+.017,-1.225]);
      }
    }
    for(const z of [-0.566,-0.873,-1.18]) rod('#6c523b',[s*0.762,0.348,z],[s*0.762,2.32,z],0.004);
    rod(pine,[s*0.763,0.37,-1.246],[s*0.763,0.37,-0.505],0.021);
    b.ball('#e8d5a5',s*0.756,1.05,-1.256,0.048);
  }
  box(pink,0,3.045,-0.31,1.72,0.745,0.28);
  box(mint,0,2.4,-0.422,1.61,0.647,0.067);
  const relief = [[-0.77,2.98],[-0.74,2.545],[-0.71,2.5],[-0.66,2.475],[-0.48,2.475],[-0.44,2.49],[-0.415,2.54]];
  line('metal:#719055',[...relief,...relief.slice().reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[x,y,-0.38]),0.012);
  box('metal:#78767a',0,0.001,-0.409,1.67,0.009,0.042);
  box('stone:#d2ba9e',0,0.002,-0.19,1.79,0.006,0.37);
  box('metal:#e4bd8e',-0.971,1.402,-0.132,0.14,0.225,0.062);
  for(let i=0;i<4;i++) box(black,-0.97,1.44+i*0.024,-0.097,0.076,0.009,0.012);
  for(const [y,k] of [[1.93,'#765845'],[2.075,'#205195'],[2.22,'#44654f']]) box(k,-1.018,y,-0.15,0.207,0.134,0.04);
  sign(-1.018,2.145,-0.126,0.185,0.104,'۲۵۰','','transparent',white);
  const pipe = 'metal:#92989a';
  line(pipe,[[-1.88,0,-0.072],[-1.88,1.46,-0.072],[-1.99,1.5,-0.072],[-1.99,3.49,-0.072],[-1.91,3.58,-0.072],[-0.94,3.58,-0.072]],0.026);
  b.ball(pipe,-1.88,1.44,-0.08,0.114,0.107,0.077);
  box(pipe,-1.88,1.085,-0.082,0.14,0.19,0.12);
  for(const y of [0.2,0.91,1.74,2.71,3.33]) box(pipe,y>1.5?-1.99:-1.88,y,-0.092,0.093,0.02,0.102);

  // Hand-lettered دِنجه: broad dal, diacritic, joined strokes and the little overturned cup.
  const ink='#013727';
  function lettering(p) {
    const strokes = [
      [[.41,.94,.33,.79],[.52,.76,.29,.69],[.56,.63,.43,.54],[.54,.48,.36,.48],[.39,.33,.22,.46],[.13,.205,.01,.435],[.01,.18,-.015,.335]],
      [[-.15,.42,-.19,.51],[.10,.455,.12,.535],[.19,.49,.20,.575]],
      [[-.48,.43,-.54,.49],[-.16,.5,-.15,.565],[-.1,.52,-.09,.575]],
      [[-.34,.49,-.31,.48],[-.24,.63,-.23,.57],[-.2,.64,-.2,.58],[-.09,.56,-.11,.48]],
      [[-.38,.535,-.46,.56],[-.38,.615,-.47,.56],[-.48,.61,-.48,.54],[-.56,.56,-.5,.51],[-.575,.495,-.51,.51],[-.52,.48,-.48,.55],[-.4,.51,-.39,.56]],
      [[-.31,.36,-.25,.34],[-.28,.44,-.21,.42]], [[.14,.6,.22,.57],[.185,.68,.26,.65]],
      [[.175,.89,.19,.89],[.24,.915,.238,.905],[.29,.89,.26,.88],[.285,.8,.25,.8],[.24,.63,.222,.64]],
      [[.175,.89,.181,.89],[.094,.668,.103,.675],[.232,.64,.229,.65]], [[.05,.072,.054,.096],[.146,.146,.142,.125]],
    ];
    for(const curve of strokes) strip(ink,curve.map(([a,c,d,e])=>[p(a,c),p(d,e)]));
  }
  box('metal:#6e8369',0,3.205,-0.13,1.56,0.436,0.086);
  box('metal:#b9c9a0',0,3.218,-0.077,1.533,0.41,0.026);
  lettering((u,v)=>[u*0.415,3.209+v*0.422,-0.058]);
  sign(0.495,3.404,-0.057,0.48,0.137,'صبحانه سرای','','transparent',ink);
  box(black,-1.451,2.687,-0.128,0.069,0.325,0.08);
  rod(black,[-1.451,2.794,-0.1],[-1.451,2.794,0.67],0.013);
  for(const z of [-0.013,0.129]) line(black,arc(13,t=>[-1.451,2.883+sin(7*t)*(.02+.057*t),z+cos(7*t)*(.02+.057*t)]),0.008);
  // Rounded luminous blade, each face lettered in its own reading direction.
  const corners = (r,x) => [[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([u,v],i)=>
    arc(4,t=>[x,2.546+v*.176+r*sin((i+t)*PI/2),.34+u*.211+r*cos((i+t)*PI/2)]));
  const board = corners(.052,-1.492);
  strip(black,[...board,board[0]].map(p=>[p,[-1.41,p[1],p[2]]]));
  for(const s of both) {
    const x=-1.451+s*.041, a=corners(.052,x), c=corners(.033,x);
    strip(black,[...a,a[0]].map((p,i)=>[p,c[i%c.length]]));
    for(let i=0;i<9;i++) b.quad('glow:#ffcf80',c[i],c[i+1],c[18-i],c[19-i]);
    lettering((u,v)=>[x+s*.003,2.36+v*.394,.34-s*u*.36]);
    for(const [y,en] of [[2.683,'DENJEH'],[2.648,'BREAKFAST']])
      sign(x+s*.005,y,.34+s*(en==='DENJEH'?.132:.102),en==='DENJEH'?.116:.176,.032,'',en,'transparent',ink,s*PI/2);
  }

  // Vestibule, rising stair and glazed opening into the breakfast room.
  box(warm,0,3.048,-1.51,2.96,0.73,2.16);
  box(cream,0,4.36,-4.77,2.96,0.13,4.51);
  for(const s of both) box(cream,1.56*s,3.79,-4.74,.16,.7,4.44);
  box(warm,0,3.778,-2.54,2.96,0.59,0.14);
  box('stone:#8a7463',0,0,-3.7,2.96,0.002,6.49);
  for(let i=0;i<11;i++) for(let j=0;j<24;j++)
    b.floor((i+j)%3?'stone:#cbb69f':'stone:#c4ae96',(i-5)*.269,-.59-j*.27,.266,.267,.003);
  for(let i=0;i<16;i++) {
    const z=-6.54+i*.25;
    box('stone:#8e674b',-.912,.18*i,z+.125,1.133,.18,.25);
    box('stone:#b38868',-.912,.18*i+.166,z+.11,1.134,.025,.278);
  }
  const foot=[[-6.23,.98],[-6.18,1.17],[-6.06,1.32],[-5.84,1.5],[-2.54,3.876]];
  const cheek=foot.map(([z,y])=>[z,y,Math.max(0,(6.54+z)*.72-.191)]);
  for(const x of [-.395,-.262]) strip(cream,cheek.map(([z,y,a])=>[[x,a,z],[x,y,z]]));
  strip(slab,foot.map(([z,y])=>[[-.398,y,z],[-.259,y,z]]));
  box(cream,-.328,0,-6.231,.133,.98,.014);
  strip(warm,[[-6.28,0],[-2.536,2.695]].map(([z,y])=>[[-1.48,y,z],[-.263,y,z]]));
  box(warm,-1.37,0,-7.04,2.46,4.4,.2); box(warm,1.89,0,-7.04,1.42,4.4,.2);
  box(warm,.52,3.92,-7.04,1.32,.48,.2);
  box('glass:#a9beb0',.52,2.255,-7.04,1.32,1.665,.026);
  for(const x of [-.14,.52,1.18]) box(white,x,2.24,-7,0.05,1.7,.1);
  for(const y of [2.18,2.32,3.07,3.87]) box(white,.52,y,-7,1.33,.056,.11);
  box('glass:#b6c8c0',-.16,.045,-6.4,.026,2.11,1.067); b.ball(brass,-.122,1.02,-5.95,.047);
  box('#f5eede',1.33,2.36,-1.16,.275,.357,.516);
  // Arched mirror, charcoal painted bench, brass candle chandelier.
  box('#adb2a5',1.464,.23,-2.8,.019,1.457,.674);
  const arch=arc(16,t=>[1.438,1.687+sin(PI*t)*.338,-2.8+cos(PI*t)*.338]);
  for(let i=0;i<8;i++) b.quad('#bec1af',arch[i],arch[i+1],arch[15-i],arch[16-i]);
  line(walnut,[[1.438,.23,-2.462],...arch,[1.438,.23,-3.138]],.026);
  for(const s of both) {
    box('wood:#302e27',1.268+s*.081,.365,-2.8,.157,.042,1.22);
    for(const d of both) rod(black,[1.265+s*.17,.01,-2.8+d*.567],[1.265+s*.099,.366,-2.8+d*.484],.029);
    box(black,1.265,.042,-2.8+s*.554,.36,.037,.04);
  }
  b.lathe(brass,0,-1.53,2.128,[[.012,0],[.063,.052],[.023,.134],[.042,.265],[.01,.305],[.01,.856],[.091,.916]],10);
  for(let i=0;i<4;i++){
    const p=(r,y)=>[cos(.54+i*PI/2)*r,y,-1.53+sin(.54+i*PI/2)*r];
    line(brass,[p(.03,2.19),p(.11,2.09),p(.185,2.078),p(.243,2.11),p(.251,2.188)],.009);
    rod(brass,p(.251,2.16),p(.251,2.247),.012,.045); b.ball(light,...p(.251,2.29),.025,.061,.025,7);
  }

  // Four distinct woven fields. Small repeating lozenges stand above the pile.
  function rug(x,z,w,d,k,edge,n,m) {
    ['#674536',edge,'#be8866',k].forEach((c,i)=>b.floor(c,x,z,w-i*.066,d-i*.066,.008+i*.002));
    const motif=(u,v,a,h,c,y)=>b.quad(c,[u-a,y,v],[u,y,v+h],[u+a,y,v],[u,y,v-h]);
    for(let i=0;i<n;i++) for(let j=0;j<m;j++) {
      const a=(w-.2)/n, h=(d-.2)/m, u=x+(i-(n-1)/2)*a, v=z+(j-(m-1)/2)*h;
      motif(u,v,a*.355,h*.437,(i+j)%2?edge:'#bc895f',.016);
      motif(u,v,a*.185,h*.31,(i+j)%2?'#bc895f':edge,.018);
    }
  }
  rug(0,-1.002,1.224,1.035,'#926950','#3c2925',4,4);
  rug(.21,-2.897,1.57,1.705,'fabric:#8e2d27','#592326',6,8);
  rug(.586,-5.981,1.184,1.826,'fabric:#8c382e','#342831',5,8);
  rug(-.07,-9.642,4.302,4.104,'fabric:#852f2b','#402938',15,15);
  // Painted plant pots and folded leaves with drooping tips.
  function plant(x,z,y,h,k='stone:#a48670',slim=false) {
    const r=h*.207;
    b.lathe(k,x,z,y,[[.65*r,0],[r,h*.322],[r*1.03,h*.36]],10);
    disk('#4f3927',x,y+h*.33,z,.98*r,h*.012,10);
    for(let i=0;i<15;i++){
      const a=i*2.39, l=slim?.19:.33+.18*sin(i), H=.56+.12*cos(i);
      const pt=(t,w)=>[x+h*(l*t*cos(a)-w*sin(a)),y+h*(.337+H*t+(slim?0:.19*sin(4*t))),z+h*(l*t*sin(a)+w*cos(a))];
      strip(['#405729','#65813d','#294429'][i%3],[[0,.003],[.51,.05],[.78,.057],[1,.002]].map(([t,w])=>[pt(t,w),pt(t,-w)]));
    }
  }
  b.lathe('#ede6d9',-1.339,-.082,.009,[[.079,0],[.125,.217],[.107,.419],[.094,.419],[.094,.393]],12,.65);
  b.disc('#3c3128',-1.339,-.082,.397,.088,.059,.004,12);
  rod('#695338',[-1.34,.4,-.085],[-1.312,1.26,-.09],.014,.008);
  for(let i=0;i<16;i++) {
    const a=2.4*i;
    strip(i%2?'#576334':'#926245',arc(5,t=>both.map(s=>[-1.312+t*.212*cos(a)+s*.011,1.26+.174*sin(t*3)-t*t*(.24+.19*sin(i)),-.09+t*.064*sin(a)])));
  }
  plant(-1.071,-1.72,0,1.04); plant(-1.02,-3.649,0,.965); plant(-1.313,-2.031,0,.84,'#bd794f',true);
  for(let i=0;i<4;i++){
    const path=arc(10,t=>[-1.401+.043*sin(t*8+i),.44+t*(1.19+i*.255),-3.74+t*(1.3-i*.178)+.09*sin(11*t+i)]);
    line('#60703c',path,.006,4);
    path.forEach(([x,y,z],j)=>b.quad(j%2?'#637d32':'#849449',[x,y,z],[x+.065,y+.024,z+.074],[x+.148,y-.076,z+.104],[x+.076,y-.073,z+.017]));
  }
  box(walnut,-.625,.394,-2.66,.462,.035,1.17);
  for(const s of both) for(const d of both)
    line(dark,[[-.625+s*.174,.021,-2.66+d*.508],[-.625+s*.157,.109,-2.66+d*.49],[-.625+s*.193,.334,-2.66+d*.53],[-.625+s*.154,.396,-2.66+d*.5]],.024);
  b.lathe('#25442a',-.622,-2.663,.429,[[.04,0],[.092,.096],[.084,.156],[.026,.226],[.02,.315]],12);
  for(let i=0;i<6;i++) {
    const t=[-.62+.09*sin(i),.931+.099*cos(i),-2.66+.112*cos(i)];
    rod('#695233',[-.62,.73,-2.66],t,.003,.001); b.ball(i%3?'#798449':white,...t,.016,.027,.014,5);
  }

  // Low dining room. Steps at the right lead up to a second, curtained opening.
  box(cream,0,0,-12.02,5.2,2.92,.16); box(warm,0,2.78,-9.54,5.2,.14,4.8);
  box('wood:#6e4836',0,-.02,-9.54,4.96,.025,4.8);
  for(const s of both) {
    box(cream,2.54*s,0,-9.54,.12,2.78,4.8);
    box(dark,2.468*s,0,-9.54,.021,.075,4.79);
  }
  box(dark,0,0,-11.924,4.92,.084,.024);
  for(let i=0;i<3;i++) box('stone:#cfbda5',1.857+.247*i,.173*i,-9.89,.247,.173,1.322);
  box(light,2.464,.519,-9.89,.02,1.928,1.322);
  box(warm,2.188,2.442,-9.89,.57,.332,1.345);
  for(let i=0;i<8;i++) box('fabric:#d8b98e',2.399-(i%2)*.037,.537,-10.486+i*.047,.063,1.896,.046);
  plant(1.882,-10.354,.173,.61,'#eee4c6',true); plant(2.093,-10.313,.346,.81,'#b67a50',true);
  plant(1.755,-11.656,0,1.323,'#b26944',true);
  // Gold canopy, black drop and flared glass bell. Cast spokes on the low plaster.
  for(const x of [-1.49,0,1.49]) for(const z of [-8.315,-10.715]) {
    b.lathe(brass,x,z,2.725,[[.015,0],[.047,.042],[.054,.055]],8);
    rod(black,[x,2.728,z],[x,2.265,z],.005);
    disk(brass,x,2.248,z,.032,.035);
    b.lathe('glass:#f6e1bf',x,z,2.076,[[.068,0],[.052,.035],[.08,.109],[.07,.15],[.027,.175]],14);
    b.ball(light,x,2.177,z,.046,.057,.046,8);
    for(let i=0;i<19;i++){
      const p=(a,r)=>[x+cos(a)*r,2.776,z+sin(a)*r], a=i*PI*2/19;
      b.quad('#fdf0d6',p(a,.134),p(a+.082,.134),p(a+.071,.78),p(a+.048,.78));
    }
  }
  // Three prints in the same positions as the room views.
  box(brass,0,1.33,-11.915,1.152,.905,.036);
  box(white,0,1.344,-11.893,1.127,.878,.009);
  for(const [y,h,k] of [[1.415,.213,'#7c4227'],[1.628,.097,'#efcea2'],[1.725,.201,'#687892'],[1.926,.277,'#233a56']])
    box(k,0,y,-11.885,1.11,h,.006);
  for(const [x,r] of [[-.267,.186],[.268,.159],[.057,.224]]) {
    box(dark,x,1.585,-11.875,.021,.223,.014);
    for(let i=0;i<16;i++) {
      const a=2.397*i, t=r*Math.sqrt(i/16);
      const u=x+t*cos(a), v=1.661+r+t*.65*sin(a), z=-11.867+.0006*i;
      const c=['#d57f22','#bc5721','#f2ac3c'][i%3];
      strip(c,[-1,-.65,0,.65,1].map(f=>both.map(s=>[u+r*f*.41,v+s*r*(.35-.26*f*f),z])));
    }
  }
  for(const [z,w,h,c] of [[-9.19,.756,.948,'#b18647'],[-11.26,.352,.483,'#bc9d78']]){
    box(white,-2.462,1.79-h/2,z,.031,h,w); box(c,-2.438,1.826-h/2,z,.022,h-.068,w-.063);
  }
  for(let i=0;i<12;i++) line('#78522f',arc(10,t=>[-2.412,1.499+Math.floor(i/3)*.188+.089*t*sin(t*9),-9.38+i%3*.19+.089*t*cos(t*9)]),.006,4);
  box(brass,2.452,1.57,-10.99,.04,.583,.494); box('#657477',2.428,1.606,-10.99,.009,.508,.419);

  // Bent spindle backs, ladder backs and squat square tabourets.
  function seat(x,z,dx=0,dz=1,type=0) {
    const at=(u,y,v)=>[x+dz*u+dx*v,y,z-dx*u+dz*v], k=type?walnut:dark;
    if(type===1) disk(k,x,.441,z,.194,.036);
    else box(k,x,.441,z,.354,.036,.354);
    for(const s of both) {
      for(const d of both) rod(k,at(s*.164,.016,d*.161),at(s*.129,.442,d*.128),.016,.023,5);
      rod(k,at(s*.153,.167,.153),at(s*.153,.167,-.153),.012);
      if(type) rod(k,at(s*.13,.43,-.13),at(s*.177,.9,-.198),.016,.018);
    }
    if(type===1) for(const u of [-.085,-.028,.028,.085]) rod(k,at(u*.63,.473,-.16),at(u,.829,-.202),.011,.014,5);
    if(type) for(const y of type===1?[.86]:[.605,.722,.858])
      strip(k,arc(5,t=>both.map(s=>at(.385*(t-.5),y+s*(type===1?.043:.019),-.18-.034*sin(t*PI)))));
  }
  seat(-1.234,-2.425,1,0,1); seat(-1.234,-2.905,1,0,1);
  function table(x,z,w,d) {
    box(pine,x,.739,z,w,.049,d);
    box('wood:#b9804e',x,.647,z,w-.122,.092,d-.115);
    for(const s of both) for(const t of both) b.lathe('wood:#ac7446',x+s*(w/2-.117),z+t*(d/2-.116),.014,
      [[.031,0],[.043,.078],[.032,.21],[.057,.422],[.043,.47],[.057,.53],[.057,.638]],7);
  }
  table(0,-11.2,2.73,.713); table(-1.732,-9.54,.723,1.85); table(-.923,-7.98,1.719,.721); table(2.015,-8.292,.724,1.626);
  box(dark,0,.39,-11.754,2.69,.062,.298); box(dark,-2.293,.4,-9.514,.29,.055,1.977);
  for(const s of both) {
    box(dark,s*1.199,.01,-11.744,.106,.38,.236); box(dark,-2.293,.01,-9.51+s*.867,.205,.39,.092);
    seat(.39*s-.88,-7.445); seat(.39*s-.88,-8.497,0,-1,1);
    seat(-1.158,-9.578+s*.357,-1,0); seat(1.456,-8.317+s*.381,1,0,1);
  }
  for(let i=0;i<5;i++) seat((i-2)*.502,-10.641,0,-1,i===3?2:0);
  seat(-1.558,-11.15,1,0,2);
  // Blue cloth, enamel cupboard, metal wire fan facing diagonally into the room.
  box('#e4d7bc',2.109,.106,-11.147,.571,.702,.522);
  box(warm,2.109,.176,-10.876,.491,.398,.021); box('fabric:#615c70',2.103,.809,-11.145,.559,.017,.527);
  for(const s of both) for(const d of both) box(warm,2.11+s*.248,0,-11.146+d*.22,.042,.132,.041);
  const fan=(u,v,h=0)=>[2.108+u*.76-h*.65,1.13+v,-11.15+u*.65+h*.76];
  disk(pipe,2.108,.826,-11.15,.111,.038); rod(pipe,fan(0,-.277),fan(0,0),.044,.021);
  for(const r of [.119,.194,.207]) line(pipe,arc(24,t=>fan(cos(t*2*PI)*r,sin(t*2*PI)*r,.042)),.004,4);
  for(let i=0;i<8;i++) {
    const a=i*PI/4;
    rod(pipe,fan(0,0,.061),fan(.206*cos(a),.206*sin(a),.042),.003);
    if(i%2===0) b.quad('#958c7c',fan(0,0),fan(.168*cos(a),.168*sin(a)),fan(.18*cos(a+.54),.18*sin(a+.54)),fan(.07*cos(a+.81),.07*sin(a+.81)));
  }
  b.ball(black,...fan(0,0,.057),.04);
  for(const [x,z,y] of [[-2.159,-11.568,.85],[1.385,-11.594,1.29]]) {
    rod(brass,[x,.04,z],[x,y,z],.017);
    if(x<0) {
      seat(x,z); b.lathe(light,x,z,.482,[[.095,0],[.156,.04],[.155,.217],[.048,.258]],12);
    }
    b.lathe('glow:#fff4d9',x,z,y,[[.229,0],[.229,.063],[.079,.194]],20);
    for(let i=0;i<20;i++) rod('#d3b089',[x+.228*cos(i*PI/10),y,z+.228*sin(i*PI/10)],[x+.23*cos(i*PI/10),y+.066,z+.23*sin(i*PI/10)],.003,.003,4);
  }
  // Twin rose-patterned sugar bowls, napkin fans and breakfast on navy linen.
  for(const [x,z] of [[-.702,-11.2],[.483,-11.2],[-1.734,-9.48],[-.853,-7.974],[2,-8.49]]) {
    box(white,x-.133,.789,z,.044,.069,.112);
    for(const d of both) {
      const a=x+d*.048;
      b.lathe(white,a,z,.789,[[.034,0],[.044,.047],[.048,.055],[.017,.067],[.01,.081],[0,.081]],9);
      b.ball('#bb4d61',a,.818,z+.042,.011,.008,.004,5);
      b.ball('#637438',a+.012,.82,z+.039,.006,.003,.003,5);
    }
  }
  for(const [x,z] of [[-.381,-7.961],[1.992,-7.818],[-1.738,-10.118]]) {
    b.floor('fabric:#292837',x,z,.384,.305,.791);
    disk(white,x-.045,.793,z,.107,.011); disk('#c94d23',x-.045,.805,z,.085,.008);
    disk(white,x+.117,.793,z-.081,.057,.009);
    b.lathe('glass:#dfdaba',x+.117,z-.081,.802,[[.024,0],[.034,.073]],9);
    disk('#a34317',x+.117,.804,z-.081,.026,.057);
    rod(pipe,[x+.1,.797,z+.108],[x+.1,.798,z-.019],.005,.009);
  }
}
