// Daman, before the move to Mehr Alley. Looking from the canvas end of the court.
const sides = [-1, 1], rows = [-3.62, -7.65], tables = [-3.42, -1.43, 1.43, 3.42];
const trees = [[-1.29,-6.49],[1.29,-6.49],[-1.42,-2.62],[1.42,-2.62],[.35,-10.16],[2.25,-10.16]];
export const venue = {
  name: 'Cafe Daman', fa: 'کافه دَمَن',
  // -258 mark, -259 daytime court, -260 shutter, -261 terrace, copy sill, copy-1 fountain and steps
  photos: ['https://www.cafeyab.com/guide/cafe-daman'],
  observed: 'CafeYab places کافه دمن at 254 Somayeh, SE corner of Villa, Tehran (35.705132, 51.415829, about 18 m from the pin). Brick courtyard, four green parasols and four green pendants, shell chairs, blue pool with flower tins and bell jet. Six steps to a white-railed terrace with box planters, a bulb-lined door and square windows onto a cream and olive room.',
  estimated: 'Historical: listed closed. This is the Somayeh gallery, not the Arak St book café. Court is the walkable level; the terrace and shallow room behind are raised scenery. Dimensions, shutter location and seating between day and event layouts inferred. Street side not shown: access and placement of the café mark through the awning end are conjectural.',
  width: 9.8, depth: 15, entry: 0, eye: [-.68,-2.32,-.115], aim: [.66,-11.6],
  solids: [[0,-13.3,4.9,1.7],[0,-6.49,1.06,1.61],[1.3,-10.84,.77,.77],
    [-1.97,-10.83,2.1,.77],[3.3,-10.79,.93,.81],
    ...sides.flatMap(s=>[[4.67*s,-5.8,.23,5.8],[s*2.9,-.3,2,.3],
      ...rows.flatMap(z=>[[1.91*s,z,.32,.32],[3.25*s,z,.4,.87]])]),
    ...tables.map(x=>[x,-1.34,.83,.36]), ...trees.map(([x,z])=>[x,z,.2,.2])],
};

export function draw(b, sign) {
  const {sin,cos,PI} = Math, iron='metal:#252427', chrome='metal:#bcb8ac', rail='metal:#eee7d9',
    brick='brick:#ac7051', stone='stone:#d2c4ac', cream='plaster:#fae3c2', teal='#329594',
    soil='#44362a', glow='glow:#fff3b7', wood='wood:#b67d50', blue='#32bfea', dark='#252529';
  const box=(...args)=>b.box(...args), rod=(k,a,c,r,n=5)=>b.rod(k,a,c,r,r,n);
  const strip=(k,a,c,w,h)=>b.quad(k,a,c,[c[0]+w,c[1]+h,c[2]],[a[0]+w,a[1]+h,a[2]]);
  function foliage(x,y,z,r,flower,n=11) {
    for(let i=0;i<n;i++) {
      const a=i*2.4+x+z, u=r*cos(a), v=r*sin(a), h=y+r*(.55+.45*sin(i*7)), bloom=flower&&i%3===0;
      const p=(s,t,l)=>[x+u*s-v*t,h+l*r,z+v*s+u*t];
      b.quad(bloom?flower:['#58753c','#344f2d','#759449'][i%3],bloom?p(.44,0,0):[x,y,z],
        p(.63,.24,.05),p(.99,0,bloom?.43:-.12),p(.74,-.23,.1));
    }
  }
  function pot(x,y,z,r,k,f) {
    b.lathe(k,x,z,y,[[.68*r,0],[r,1.36*r],[1.05*r,1.55*r]],8);
    b.disc(soil,x,z,y+1.4*r,r,r,.06*r,8);
    foliage(x,y+1.46*r,z,1.32*r,f,15);
  }
  box('tile:#d7cebe',0,-.14,-7.5,9.8,.14,15);
  // Fabric at the far end of -259; leave an approach between the four tables.
  for(const s of sides) {
    box(cream,2.81*s,0,-.14,3.82,4,.2);
    box(stone,s*2.84,0,-.41,3.73,.41,.35);
    b.floor(soil,s*2.84,-.4,3.62,.24,.412);
    for(let j=0;j<20;j++) foliage(s*(1.09+j*.18),.41,-.39,.12,null,6);
  }
  box(cream,0,2.43,-.14,1.8,1.57,.2);
  strip('fabric:#f1e8d5',[-4.72,3.96,-.24],[-4.72,3.33,-2.52],9.44,0);
  strip('fabric:#e6d9c1',[-4.72,3.33,-2.52],[4.72,3.33,-2.52],0,-.16);
  // Ivory loops of the photographed Persian wordmark, drawn on a small green plaque.
  box('#04502c',0,2.53,-.023,1.41,.94,.034);
  const ink='#f5f2d2', logo=(u,v)=>[(u-400)*.00174,3+(.00174*(266-v)),-.004];
  function arc(x,y,r,w,a=0,len=2) {
    const p=(i,t)=>logo(x+t*cos(a*PI+i*len*PI/20),y+t*sin(a*PI+i*len*PI/20));
    for(let i=0;i<20;i++) b.quad(ink,p(i,r),p(i+1,r),p(i+1,r-w),p(i,r-w));
  }
  for(const s of sides) {
    arc(400+s*44,292,44,17); arc(400+s*88,369,44,17,s<0?0:-.5,1.5);
    const x=s<0?355:311, y=s<0?236:369;
    b.quad(ink,logo(x-12,y),logo(x,y-12),logo(x+12,y),logo(x,y+12));
  }
  for(const [x,y,arcs] of [
    [318,144,[[19,.54,1.1],[35,.65,1.35],[51,.25,1]]],
    [351,144,[[19,1.51,1.45],[35,1.5,1.24],[51,1.27,1.12],[67,1.25,.67],[83,1.37,.41]]],
    [433,152,[[19,.5,1.5],[35,-.03,1.78],[51,1.32,.42]]],
    [465,152,[[19,1.36,1.14],[35,1.26,1.21],[51,1.39,1.41],[67,1.46,.65]]],
  ]) for(const [r,a,len] of arcs) arc(x,y,r,7,a,len);
  arc(400,369,44,17); arc(285,292,44,17,-.5,.5);
  for(const [x,y,w,h] of [[400,196,17,100],[443,248,90,17],[267,248,18,17],[267,433,266,3]])
    strip(ink,logo(x,y),logo(x+w,y),0,-h*.00174);
  sign(0,2.66,-.002,.49,.087,'','café daman','transparent',ink,0);

  // Perimeter beds, the suspended pots and a small recessed, barred timber shutter.
  for(const s of sides) {
    box(brick,4.81*s,0,-7.5,.18,4.18,15);
    box(stone,4.575*s,0,-6.07,.29,.39,11.06);
    b.floor(soil,4.58*s,-6.07,.2,10.96,.392);
    for(let i=0;i<16;i++) foliage(4.57*s,.4,-.92-i*.685,.135,null,8);
    for(const z of [-3.1,-7.45,-10.68]) {
      box(iron,s*4.68,2.05,z,.12,.1,.09);
      b.ball(glow,s*4.59,2.14,z,.077,.089,.077,7);
    }
  }
  for(const z of [-2.24,-5.04]) {
    for(const s of sides) box(iron,-4.652,.47,z+s*.24,.027,2.29,.025);
    for(let i=0;i<8;i++) box(iron,-4.66,.47,z-.2+i*.057,.007,2.29,.006);
    for(let i=0;i<=30;i++) box(iron,-4.653,.47+i*.076,z,.008,.006,.48);
    for(const h of [.73,1.49]) {
      b.lathe(z===-5.04?'#154149':'#a54b37',-4.65,z,h,[[.055,0],[.18,.09],[.217,.18],[.24,.21]],10);
      foliage(-4.52,h+.19,z,.155,h<1?'#eee787':'#8427a8',23);
    }
  }
  box('#37302a',-4.7,.64,-5.94,.054,1.22,.81);
  for(const s of sides) {
    box('wood:#9e998c',-4.63,.65,-5.94+s*.359,.12,1.21,.09);
    box('wood:#b2b1a2',-4.651,.755,-5.94+s*.144,.06,.65,.272);
    box('wood:#a8a49a',-4.636,.795,-5.94+s*.144,.08,.56,.206);
  }
  for(const h of [.697,1.41,1.806]) box('wood:#aba696',-4.63,h-.05,-5.94,.114,.1,.63);
  for(let i=0;i<11;i++) box(chrome,-4.627,1.46,-6.205+i*.053,.012,.3,i%4===3?.017:.006);
  for(let i=1;i<6;i++) box(chrome,-4.62,1.46+i*.05,-5.94,.008,.007,.625);
  for(let i=0;i<10;i++) box(i%3?'#ae6644':'#d39b66',-4.671,1.864,-6.306+i*.081,.096,.365,.074);
  box(stone,-4.618,.6,-5.94,.2,.05,.91);
  box(iron,4.64,2.77,-5.7,.15,.13,10);
  for(const h of [1.12,1.57]) for(const z of [-3.8,-4.26]) for(const s of sides) {
    box('wood:#452a1e',4.68,h-.19,z+s*.19,.07,.42,.04);
    box('wood:#452a1e',4.68,h+s*.19,z,.07,.04,.35);
  }

  // Pool: travertine plinth, two blue ledges, shallow ripples and the bell of water in copy-1.
  const cz=-6.49, flowers=['#e64528','#fff7cc','#ffc039','#ad2451'];
  box(stone,0,0,cz,2.12,.24,3.22);
  for(const s of sides) {
    box(stone,s*.975,.24,cz,.17,.109,3.22); box(blue,s*.975,.349,cz,.17,.021,3.22);
    box(stone,0,.24,cz+1.525*s,1.78,.109,.17); box(blue,0,.349,cz+1.525*s,1.78,.021,.17);
    box('#1698d7',s*.865,.239,cz,.055,.11,2.89); box(blue,0,.239,cz+1.42*s,1.675,.11,.053);
    for(let i=0;i<6;i++) pot(.97*s,.37,cz-1.49+i*.598,.061,(i+s)%3?iron:chrome,flowers[(i+2+s)%4]);
    pot(.43*s,.37,cz+1.52,.063,iron,flowers[2+s]);
  }
  b.floor('#26ace0',0,cz,1.7,2.8,.257);
  rod(chrome,[0,.25,cz],[0,.84,cz],.019,8);
  b.lathe('glass:#82eaff',0,cz,.25,[[.38,0],[.311,.36],[.246,.52],[.158,.587],[.025,.582]],24);
  for(let i=0;i<34;i++) {
    const a=2.4*i,r=.362+.016*(i%20), p=(d,t,h)=>[d*cos(t),h,cz+d*sin(t)];
    b.quad(i%3?'#7fd9f8':'#d0f7ff',p(r,a,.262),p(r+.012,a,.262),p(r+.008,a+.33,.262),p(r,a+.38,.262));
    if(i%2) strip('#abe8f2',p(.37,a,.27),p(.296,a,.637),.006,0);
  }
  for(const [x,z] of trees) {
    const tin=z< -9?'#b74d31':'#233c60';
    b.lathe(tin,x,z,0,[[.16,0],[.16,.41],[.17,.42],[.17,.45]],10);
    b.lathe(z< -9?tin:'#d3c4a4',x,z,.146,[[.163,0],[.163,.126]],10);
    b.disc(soil,x,z,.424,.155,.155,.014,10);
    for(let i=0;i<6;i++) {
      const u=x+.19*cos(i*4),v=z+.16*sin(i*4),y=.88+.093*i;
      b.rod('wood:#64452c',[x,.42,z],[u,y,v],.015,.004,4); foliage(u,y-.03,v,.19,null,19);
    }
  }

  // Moulded seats. The back rises out of the side lips; the splayed feet have an Eiffel brace.
  function chair(x,z,dx,dz,red=false) {
    const shell=red?'#bc222b':dark, p=(u,y,v)=>[x+u*dz+v*dx,y,z-u*dx+v*dz];
    for(const s of sides) for(const t of sides) {
      rod(wood,p(.18*s,.01,.185*t),p(.114*s,.427,.126*t),.017,6);
      rod(iron,p(.156*s,.161,.163*t),p(-.118*s,.403,.126*t),.006,4);
      rod(iron,p(.156*s,.161,.163*t),p(.114*s,.403,-.126*t),.006,4);
    }
    for(let j=0;j<8;j++) {
      const q=(i,r,h,d,l)=>p(r*cos(i*PI/8),h+l*sin(i*PI/8),d*sin(i*PI/8));
      const f=i=>q(i,.234,.472,.225,-.017), back=i=>q(i,.234,.472,-.201,.017);
      const mid=i=>p(.252*cos(i*PI/8),.518+.185*sin(i*PI/8),-.044-.193*sin(i*PI/8));
      const top=i=>p(.228*cos(i*PI/8),.566+.255*Math.sqrt(sin(i*PI/8)),-.104-.169*sin(i*PI/8));
      b.quad(shell,f(j),back(j),back(j+1),f(j+1));
      b.quad(shell,back(j),mid(j),mid(j+1),back(j+1));
      b.quad(shell,mid(j),top(j),top(j+1),mid(j+1));
    }
    box(iron,x,.408,z,.29,.042,.275);
  }
  function table(x,z,round) {
    box(iron,x,0,z,.39,.027,.39); box(iron,x,.026,z,.052,.701,.052);
    if(round) b.disc('wood:#452e25',x,z,.717,.39,.39,.03,20);
    else box(iron,x,.712,z,.69,.038,.65);
  }
  for(const x of tables) {
    table(x,-1.34,false);
    for(const s of sides) chair(x+s*.566,-1.34,-s,0);
    rod(iron,[x,1.87,-1.34],[x,3.69,-1.34],.008);
    b.lathe('metal:#258340',x,-1.34,1.76,[[.194,0],[.194,.058],[.057,.115],[.029,.15]],14);
    b.lathe(glow,x,-1.34,1.76,[[.19,0],[0,.002]],14);
  }
  for(const s of sides) for(const z of rows) {
    const x=s*1.91, lift=z< -6?.135:0, p=(a,r,y)=>[x+cos(a)*r,y+lift,z+sin(a)*r];
    table(s*3.25,z,true);
    for(const t of sides) chair(s*3.25,z+t*.59,0,-t,t>0);
    box(iron,x,0,z,.64,.035,.64);
    rod(iron,[x,.025,z],[x,1.43,z],.036,8); rod(chrome,[x,1.42,z],[x,3.106+lift,z],.029,8);
    b.disc(iron,x,z,3.034+lift,.049,.049,.039,8);
    for(let i=0;i<8;i++) {
      const a=i*PI/4,c=a+PI/4;
      const e=t=>p(t,1.86,2.608),m=t=>p(t,1.04,2.803),h=t=>p(t,.04,3.04);
      const k=i%2?'fabric:#0e4838':'fabric:#12523d';
      b.quad(k,h(a),m(a),m(c),h(c)); b.quad(k,m(a),e(a),e(c),m(c));
      strip('#548e71',e(a),e(c),0,-.026);
      rod(chrome,[x,2.538+lift,z],p(a,1.03,2.782),.012,4);
      rod(chrome,p(a,.03,3.023),p(a,1.85,2.598),.011,4);
    }
  }

  // The six grey steps and slim cream gallery rail. Keep the raised part off the walk mesh.
  box(stone,0,0,-13.3,9.44,.78,3.4);
  for(let i=0;i<6;i++) {
    box('stone:#635f5d',1.3,0,-10.225-i*.25,1.54,.107+i*.13,.25);
    box('stone:#a19f96',1.3,.107+i*.13,-10.21-i*.25,1.56,.023,.274);
  }
  for(const [x,w] of [[-2.095,5.25],[3.395,2.65]]) {
    for(const h of [.79,1.71]) box(rail,x,h,-11.61,w,.035,.042);
    for(let j=0;j<=Math.round(w/.155);j++) box(rail,x-w/2+w*j/Math.round(w/.155),.818,-11.61,.021,.894,.023);
  }
  for(const s of sides) {
    const x=1.3+.77*s;
    for(let i=0;i<=10;i++) box(rail,x,.132+i*.068,-10.12-i*.149,.035,.932,.032);
    for(const h of [.158,1.054]) rod(rail,[x,h,-10.1],[x,h+.68,-11.61],.029,4);
  }
  for(const [i,x] of [-3.95,-2.54,-1.33,-.18,2.68,3.92].entries()) {
    const k=i===3||i===4?rail:teal;
    box(k,x,1.42,-11.46,.57,.239,.21); box(k,x,1.656,-11.46,.61,.039,.242);
    b.floor(soil,x,-11.46,.534,.183,1.696);
    for(const t of sides) rod(chrome,[x+.22*t,1.66,-11.405],[x+.22*t,1.75,-11.646],.01);
  }
  for(const x of [-3.22,-1.12,3.34]) {
    box('wood:#583320',x,0,-11.27,1.5,.205,.44);
    box('fabric:#51463d',x,.19,-11.27,1.58,.266,.52);
    box('fabric:#49423c',x,.42,-11.504,1.58,.417,.114);
    box(iron,x,.676,-10.6,1.37,.04,.626); box('#334637',x,.716,-10.6,1.318,.007,.57);
    for(const s of sides) for(const t of sides) box(iron,x+.63*s,0,-10.6+.273*t,.033,.68,.033);
    b.floor('#efe1c4',x-.28,-10.75,.27,.189,.725);
    box(chrome,x,.724,-10.49,.136,.081,.114); box(rail,x,.805,-10.49,.09,.028,.012);
    b.disc(rail,x+.3,-10.74,.724,.077,.077,.009,12);
    b.lathe(rail,x+.3,-10.74,.73,[[.028,0],[.043,.061],[.038,.068]],12);
    b.disc('#452e25',x+.3,-10.74,.788,.037,.037,.003,12);
    if(x===-1.12) continue;
    rod(iron,[x,2.13,-10.59],[x,4.15,-10.59],.009);
    b.lathe(iron,x,-10.59,2.031,[[.183,0],[.158,.058],[.048,.115],[.02,.15]],12);
    b.ball(glow,x,2.017,-10.59,.061,.084,.061,7);
    for(let j=0;j<8;j++) {
      const a=j*PI/4,p=(r,y)=>[x+r*cos(a),y,-10.59+r*sin(a)];
      const pts=[p(.03,2.146),p(.174,2.046),p(.219,1.79),p(.158,1.669),p(0,1.62)];
      for(let i=0;i<4;i++) rod('metal:#ae652f',pts[i],pts[i+1],.007,4);
    }
  }
  // Illuminated brick elevation, thick reveals, and the room visible through the glass.
  box(cream,0,.78,-14.91,9.44,3.4,.18);
  box('plaster:#565a46',0,.78,-14.794,9.44,1.15,.058);
  for(const x of [-1.46,1.48,4.14]) {
    box(iron,x,2.382,-14.732,.093,.13,.099);
    rod(iron,[x,2.418,-14.725],[x,2.505,-14.565],.019);
    b.ball(glow,x,2.574,-14.565,.093,.098,.093,8);
  }
  box(cream,0,4.18,-13.81,9.44,.15,2.38);
  box(iron,0,4.128,-10.59,9.44,.045,.048);
  box(brick,0,3.19,-12.79,9.44,.99,.32);
  let l=-4.72;
  for(const [x,w,y] of [[-4.32,.68,2.38],[-3.05,.864,.78],[-.81,1.74,1.44],[1.30,1.016,.78],[3.32,1.81,1.44]]) {
    const a=x-w/2,r=x+w/2;
    box(brick,(a+l)/2,.78,-12.79,a-l,2.41,.32); l=r;
    if(y>.78) box(brick,x,.78,-12.79,w,y-.78,.32);
    const door=x===1.3,k=door?'#f7d456':rail,t=door?.181:.092;
    for(const s of sides) box(k,x+s*(w/2+t*.46),y,-12.754,t,3.19-y,.413);
    box(k,x,3.19-t/2,-12.754,w+t*1.94,t,.414);
    if(y>.78) box(k,x,y,-12.754,w,.067,.412);
    if(door) {
      box('glass:#e2eee2',x+.391,.78,-13.251,.015,2.32,.947);
      rod(iron,[x+.37,1.652,-13.578],[x+.37,1.966,-13.578],.013);
      continue;
    }
    box('glass:#cae8e4',x,y,-12.813,w,3.19-y,.012);
    if(w<1) { box('wood:#8c7968',x,y,-12.83,w,3.19-y,.016); continue; }
    rod(iron,[x,2.795,-13.272],[x,4.18,-13.272],.006);
    for(const h of [2.632,2.852]) {
      b.lathe(h<2.8?'fabric:#c17c3d':'fabric:#f7d9b8',x,-13.272,h,[[.211,0],[.211,.176],[.01,.176]],16);
      b.lathe(glow,x,-13.272,h,[[0,-.008],[.21,0]],16);
    }
    box(iron,x,.78,-13.9,.055,.71,.055); box('wood:#462a24',x,1.478,-13.9,.76,.046,.74);
    for(const s of sides) {
      box('fabric:#9b3c2c',x+s*.551,1.171,-13.9,.421,.097,.45);
      box('wood:#583320',x+s*.734,.78,-13.9,.063,.825,.44);
      for(const t of sides) {
        box('wood:#583320',x+s*.382,.78,-13.9+t*.209,.029,.633,.032);
        box('wood:#583320',x+s*.547,1.41,-13.9+t*.209,.398,.037,.04);
      }
    }
  }
  box(brick,(4.72+l)/2,.78,-12.79,4.72-l,2.41,.32);
  for(const [i,k] of [soil,'#b13245','#b86942','#54739e',soil].entries())
    pot(2.69+i*.31,1.507,-12.916,.088,k,[null,'#ea1435','#f58217','#502036',null][i]);
  for(const s of sides) for(let j=0;j<7;j++) {
    const x=1.3+s*(j===6?.199:.595),y=1.133+.399*Math.min(j,5);
    b.ball(glow,x,y,-12.536,.047,.047,.046,7);
  }
}
