// LastSecond, 15 Dec 2019: HK5BI0pc (also fEHMDgms), vbjX6t9o, 8hzKfpgl,
// xy8hgG76, QjIGNADK. Table details 7q1MEH2C, zsnhxoia and HPuUKKXG (menu).
export const venue = {
  name: 'Lavjeh Café', fa: 'کافه لاوژه',
  photos: ['https://lastsecond.ir/restaurants/8205-lavjeh-coffee-tehran'],
  observed: 'LastSecond’s Lavjeh on Mirza Shirazi matches Balad 52Ai0t7NRuLXx8 at 20th St by name, phone and pin (within 3 m). Vinyl and clock over blue upholstery, service hatch and monitor, guitar relief, book and tape shelves, portrait triangle, patterned ceiling wells, two chair types and glass over records.',
  estimated: '2019 interior. Eight tables and dark narrow approach per the review; dimensions, connections between views, relief and portraits simplified, small entry widened. Exterior and sign placement unverified.',
  width: 6.6, depth: 10.8, entry: 2.45, eye: [-.61,-4.78,-.105], aim: [1.71,-9.49],
  solids: [[-3.22,-5.4,.08,5.4],[3.22,-5.4,.08,5.4],[0,-10.72,3.3,.08],
    [-.69,-1.2,2.45,1.2],[1.795,-.15,.035,.15],[3.105,-.62,.035,.62],
    [-2.08,-3.43,1.01,.944],[.66,-3.18,1.01,.76],[-2.21,-6.32,.93,1.54],
    [2.21,-6.71,.93,1.57],[-2.19,-8.54,.95,.54],[-1.34,-9.91,1.8,.73],
    [1.81,-9.65,1.33,.99]],
};

const wall = 'plaster:#b39980', sand = 'plaster:#c6ab8e', soffit = 'plaster:#e1cbb1';
const ebony = 'wood:#42291e', nut = 'wood:#71432b', oak = 'wood:#925936', blue = 'fabric:#375568';
const steel = 'metal:#c6b99f', ink = '#201c20', milk = '#f6efdb', pane = 'glass:#e2d4b8', lamp = 'glow:#ffdfaa';
const sides = [-1,1], {cos,sin,PI} = Math;

// Flat inlays; fan the polygon in pairs of triangles.
function inlay(b,k,p,n=12) {
  const q=i=>p(cos(i*2*PI/n),sin(i*2*PI/n));
  for(let i=1;i<n-1;i+=2) b.quad(k,q(0),q(i),q(i+1),q(i+2));
}

export function draw(b, sign) {
  const box = b.box.bind(b), rod = b.rod.bind(b), disc = b.disc.bind(b);
  // Open-section rails (ends buried in seats and joints).
  function line(k,p,q,r=.01,n=4,R=r) {
    const [dx,dy,dz]=q.map((v,i)=>v-p[i]), a=Math.atan2(dx,dz), t=Math.atan2(dy,Math.hypot(dx,dz));
    const edge=([x,y,z],i,w)=>{
      const u=w*cos((2*i+1)*PI/n), v=w*sin((2*i+1)*PI/n);
      return [x+u*cos(a)-v*sin(a)*sin(t),y+v*cos(t),z-u*sin(a)-v*cos(a)*sin(t)];
    };
    for(let i=0;i<n;i++) b.quad(k,edge(p,i,r),edge(q,i,R),edge(q,i+1,R),edge(p,i+1,r));
  }
  const coin = (k,x,y,z,r,d=.014,n=16) => rod(k,[x,y,z],[x,y,z+d],r,r,n);
  // The door opens down a short, unlit passage, not onto the dining floor.
  box('stone:#817569',0,-.12,-5.4,6.6,.12,10.8);
  box(soffit,0,3.035,-5.4,6.6,.13,10.8);
  for (const s of sides) {
    box(s<0?wall:sand,s*3.22,0,-5.4,.16,3.035,10.8);
    box(ebony,s*3.125,0,-6.5,.03,.075,8.2);
    box(ebony,2.45+s*.656,0,-.12,.068,2.21,.2);
    for(let i=0;i<5;i++) if(i||s<0) b.floor('#b8a895',s*i*.63,-6.52,.005,8.24,.002);
  }
  for(let i=1;i<14;i++) b.floor('#b8a895',0,-2.4-i*.63,6.28,.005,.002);
  for(const z of [-4.29,-8.07]) {
    box(steel,-1.25,0,z,.115,.005,.115);
    disc(ink,-1.25,z,.005,.043,.043,.003,12);
    for(let j=-2;j<3;j++) box(steel,-1.25,.008,z+j*.014,.077,.003,.006);
  }
  box(wall,0,0,-10.72,6.28,3.035,.16);
  box(wall,-.69,0,-1.2,4.9,3.035,2.4);
  box('plaster:#9e8976',2.45,2.21,-1.19,1.38,.825,2.38);
  box(ebony,2.45,2.13,-.12,1.26,.08,.2);
  box(nut,3.105,0,-.72,.056,2.12,1.2);
  box(ebony,-.69,0,-2.418,4.9,.075,.036);
  sign(2.45,2.46,.008,1.04,.245,venue.fa,'','transparent','#f3e4c4');

  // Actual openings in the dropped ceiling. The star screen floats inside the lit reveal.
  for(const [x,w] of [[-2.71,.86],[0,2.32],[2.71,.86]]) box(soffit,x,2.85,-6.52,w,.185,8.24);
  for(const x of [-1.72,1.72]) {
    for(const [z,d] of [[-2.71,.62],[-4.73,1.18],[-7.03,1.18],[-9.69,1.9]])
      box(soffit,x,2.85,z,1.12,.185,d);
    for(const z of [-3.58,-5.88,-8.18]) {
      box('glow:#ffe4ba',x,3.01,z,1.12,.018,1.12);
      box('plaster:#b69e85',x,2.958,z,.743,.05,.743);
      for(const s of sides) {
        b.floor('glow:#ffedc8',x+s*.52,z,.078,1.118,2.885);
        b.floor('glow:#ffedc8',x,z+s*.52,.962,.078,2.885);
        box(milk,x+s*.368,2.90,z,.026,.072,.76);
        box(milk,x,2.90,z+s*.368,.71,.072,.026);
      }
      for(let j=0;j<8;j++) {
        const a=j*PI/4, p=(r,t=0)=>[x+r*cos(a+t),2.924,z+r*sin(a+t)], tip=p(.216);
        for(const s of sides) line(milk,tip,p(.154,s*PI/8),.017,4);
        line(milk,tip,p(j%2?.512:.368),.016,4);
        line(milk,p(.368),p(.391,PI/8),.015);
        line(milk,p(.391,PI/8),p(.368,PI/4),.015);
      }
    }
  }
  for(const z of [-3.58,-6.98,-8.94]) {
    box('#635449',0,2.835,z,.417,.016,.417);
    for(let j=0;j<5;j++) {
      const r=.203-j*.039;
      for(const s of sides) {
        b.floor(soffit,s*r,z,.018,2*r+.018,2.812+j*.004);
        b.floor(soffit,0,z+s*r,2*r-.018,.018,2.812+j*.004);
      }
    }
  }
  box(soffit,-.69,2.55,-2.54,4.9,.3,.28);
  box(soffit,1.8,2.615,-10.39,2.68,.235,.50);
  for(let i=0;i<7;i++) inlay(b,i%2?ebony:soffit,(u,v)=>[-.69+u*(.142-i*.019),2.7+v*(.142-i*.019),-2.684-i*.005],20);
  for(const [x,z,side] of [[1.82,-9.84,false],[-2.63,-3.54,true],[2.7,-6.75,true]]) {
    for(const s of sides) {
      const at=(u,y)=>side?[x,y,z+s*u]:[x+s*u,y,z];
      let prev=at(.30,2.84);
      disc(ink,prev[0],prev[2],2.825,.051,.051,.024,10);
      for(let i=1;i<=8;i++) {
        const p=at(.30+.104*(1-cos(i*PI/4))*.5,2.84-.042*i);
        line(ink,prev,p,.009); prev=p;
      }
      rod(steel,prev,at(.19,2.436),.015,.031);
      b.ball(lamp,...at(.165,2.42),.044,.044,.044,7);
    }
  }

  // The service pass and the blue multi-view monitor above it.
  box(sand,-.08,0,-9.92,1.08,2.85,1.44);
  box(ebony,.448,.78,-9.194,.024,2.06,.02);
  box(nut,-1.88,0,-9.59,2.52,.87,.61);
  box(ebony,-1.88,.87,-9.58,2.54,.062,.77);
  box('metal:#8d593f',-1.88,1.74,-9.56,2.52,.19,.66);
  box(sand,-1.88,1.93,-9.7,2.52,.92,.95);
  for(let i=0;i<7;i++) for(let j=0;j<3;j++)
    box(['stone:#93674b','stone:#ae7651','stone:#77513e'][(i*4+j*2+i*j)%3],-2.96+.36*i,.71+j*.346,-10.61,.354,.34,.044);
  box(lamp,-1.88,1.724,-9.72,1.87,.018,.12);
  line(steel,[-3.13,1.637,-10],[-.64,1.637,-10],.017);
  line(ebony,[-1.1,1.63,-10],[-1.1,1.42,-10],.016);
  coin('metal:#b76d42',-1.1,1.346,-10.04,.118,.074);
  for(let i=0;i<4;i++) disc(milk,-1.24,-9.49,.932+i*.017,.126,.126,.016,12);
  disc(milk,-.85,-9.64,.932,.066,.066,.23,10);
  b.lathe('#547137',-1.68,-9.54,.932,[[.045,0],[.045,.21],[.022,.24],[.022,.31],[0,.31]],10);
  box(ink,-1.85,2.011,-9.137,1.37,.769,.084);
  for(let i=0;i<8;i++) {
    const x=-2.34+i%4*.326, y=i<4?2.037:2.40;
    box(i===3?'#283650':i%3?'#acc6d8':'#6789a3',x,y,-9.091,.318,.355,.012);
    if(i!==3) box(i%2?'#58778d':'#7f93a0',x+.047,y,-9.08,.121,.26,.011);
    if(i!==3) {
      box('glow:#c6e6ff',x-.093,y+.027,-9.082,.071,.203,.009);
      box('#396487',x+.046,y+.037,-9.071,.068,.071,.01);
    }
    box('glow:#a0dbfa',x-.025,y+.265,-9.08,.24,.036,.01);
  }
  line(ink,[-1.45,2.01,-9.147],[-1.55,1.91,-9.24],.01);

  // Trace the falling diagonal of LPs and singles in HK5BI0pc; one is a clock.
  box(sand,1.8,1.12,-10.595,2.68,1.49,.09);
  const records = [[434,520,30],[497,522,23],[402,577,30],[481,577,32],[531,576,16],[573,569,16],
    [605,592,13],[646,605,21],[440,615,16],[514,634,23],[555,614,17],[608,639,29],[649,657,14],
    [480,646,14],[550,662,18],[685,688,21],[516,683,13],[563,702,17],[602,690,17],[640,702,13],[664,730,16],[701,734,13]];
  records.forEach(([u,v,r],i)=>{
    const x=.53+(u-350)*.00613, y=1.12+(815-v)*.00436, radius=r*.00484;
    coin(i%4?ink:'#372921',x,y,-10.549,radius,.045,r>19?18:13);
    if(i!==3) {
      inlay(b,i%2?'#362f2e':'#262122',(a,c)=>[x+a*radius*.93,y+c*radius*.93,-10.503],14);
      for(const s of sides) {
        const p=(a,d)=>[x+s*radius*d*cos(a),y+s*radius*d*sin(a),-10.502];
        const a=i*.83;
        b.quad('metal:#695b48',p(a,.15),p(a,.884),p(a+.196,.884),p(a+.196,.15));
      }
    }
    const R=radius*([3,5,7,14,19].includes(i)?.79:.189);
    inlay(b,[5,14].includes(i)?steel:[7,19].includes(i)?'#813425':i===3?'#d1b892':'#b49369',
      (a,c)=>[x+a*R,y+c*R,-10.501],i===3?24:12);
    if(i===3) {
      for(let j=0;j<12;j++) box(ink,x+.108*cos(j*PI/6),y+.108*sin(j*PI/6),-10.493,.012,.013,.008);
      for(const [a,d] of [[.055,.052],[-.083,.035]]) line(ink,[x,y,-10.487],[x+a,y+d,-10.487],.005);
    }
  });

  // Upholstered returns: petrol back pads above an olive seat.
  function bench(x,z,n,w,side) {
    const piece=(k,u,v,y,a,h,d)=>side?box(k,x-side*v,y,z+u,d,h,a):box(k,x+u,y,z+v,a,h,d);
    piece(ebony,0,.332,0,w,.357,.548);
    piece('fabric:#828045',0,.35,.357,w,.082,.55);
    for(let i=0;i<n;i++) piece(blue,(i-(n-1)/2)*w/n,.082,.38,w/n-.012,.736,.153);
  }
  bench(1.81,-10.64,4,2.65,0); bench(-3.14,-6.32,5,3.02,-1); bench(3.14,-6.71,5,3.1,1);
  // Bentwood rail with fanned spindles. Round tables have the darker, armless version.
  function chair(x,z,t,arm) {
    const k=arm?nut:ebony, P=(u,y,v)=>[x+u*cos(t)-v*sin(t),y,z+v*cos(t)+u*sin(t)];
    disc(k,x,z,arm?.356:.405,.213,.206,.041,12);
    if(arm) b.lathe(blue,x,z,.397,[[.206,0],[.212,.049],[.19,.079],[0,.079]],12,.965);
    for(const a of sides) for(const c of sides) line(k,P(a*.172,0,c*.194),P(a*.139,.413,c*.133),.017,5,.026);
    for(let i=-2;i<=2;i++) line(k,P(i*.029,.419,.171),P(i*.062,arm?.799:.851,.252-.01*i*i),.014,5);
    if(arm) {
      const p=a=>P(.25*sin(a),.682+.127*cos(a),.255*cos(a));
      for(let i=-4;i<4;i++) line(k,p(i*.42),p((i+1)*.42),.028,6);
      for(const s of sides) line(k,P(.18*s,.38,-.16),p(s*1.68),.023);
    } else {
      for(const s of sides) {
        line(k,P(.145*s,.416,.14),P(.221*s,.843,.18),.019);
        rod(k,P(0,.84,.254),P(.239*s,.84,.192),.045,.042,6);
        line(k,P(.154*s,.228,-.157),P(.154*s,.228,.157),.012);
      }
    }
  }
  function vinyl(x,z,y) {
    for(const [k,r,dy] of [[ink,.153,.002],['#a27e56',.046,.004],[milk,.007,.005]])
      inlay(b,k,(a,c)=>[x+r*a,y+dy,z+r*c],r>.1?24:12);
  }
  for(const [x,z] of [[-2.08,-3.43],[.66,-3.387],[-2.19,-8.54]]) {
    b.lathe(ebony,x,z,.02,[[.125,0],[.1,.123],[.063,.16],[.056,.403],[.124,.51],[.096,.62],[.16,.65]],10);
    for(let i=0;i<4;i++) {
      const t=i*PI/2;
      rod(ebony,[x,.14,z],[x+.352*cos(t),.039,z+.352*sin(t)],.068,.038,5);
      if((z>-4 && (x<0 || i!==2)) || i%2) chair(x-.711*sin(t),z+.706*cos(t),t,false);
    }
    disc(nut,x,z,.666,.536,.536,.066,24); vinyl(x,z,.732);
    disc(pane,x,z,.739,.535,.535,.009,24);
  }
  for(const [x,z,s] of [[-2.25,-5.49,-1],[-2.25,-7.15,-1],[2.25,-5.87,1],[2.25,-7.55,1],[1.82,-9.62,0]]) {
    const w=s?.774:1.524, d=s?1.32:.774;
    box(ebony,x,0,z,.46,.644,.46);
    box(nut,x,.644,z,w,.087,d);
    vinyl(x,z,.731); box(pane,x,.739,z,w,.012,d);
    for(const a of sides) chair(s?x-.642*s:x+.352*a,s?z+.323*a:z+.645,s*PI/2,true);
  }
  details(b,line);
}

function details(b,line) {
  const box=b.box.bind(b), disc=b.disc.bind(b);
  // Four white L shelves. Most books lie flat; the little piles either side
  // of the cassette player are tapes, not more paperbacks.
  const covers=[ebony,'#d7c8a9','#345467','#8b4937','#656930',milk,'#b48448',ink];
  for(let i=0;i<4;i++) {
    const y=1.05+i*.326;
    box(milk,-3.02,y,-3.54,.24,.021,1.49);
    box(milk,-3.124,y+.021,-3.54,.032,.123,1.49);
  }
  for(const [z,j,n,tape] of [[-3.78,0,5],[-4.08,0,7],[-3.09,1,6],[-3.73,1,7],[-4.103,1,14,1],
    [-3.15,2,6],[-3.05,3,7,1],[-3.96,3,9,1]]) {
    const h=tape?.018:.028;
    for(let i=0;i<n;i++) {
      const v=z+.017*cos(i*5+j);
      box(covers[(i*3+j+n)%8],-3,1.072+j*.326+i*h,v,tape?.083:.155,h-.001,tape?.113:.249+.03*sin(i));
      if(i%2) box(milk,tape?-2.957:-2.92,1.076+j*.326+i*h,v,.004,.006,tape?.065:.125);
    }
  }
  for(let i=0;i<12;i++) box(covers[i%8],-3,1.072,-3.036-i*.037,.131,.17+.033*cos(i),.034);
  box(ink,-3.022,2.05,-3.55,.14,.22,.46);
  box(steel,-2.945,2.215,-3.55,.015,.028,.365);
  box('#c6ad86',-2.945,2.087,-3.55,.015,.076,.115);
  box(ink,-2.933,2.114,-3.55,.01,.021,.072);
  for(const s of sides) {
    for(const [k,r,dx] of [[steel,.077,0],[ink,.066,.012],['#cab995',.027,.023]])
      b.rod(k,[-2.954+dx,2.135,-3.55+s*.148],[-2.941+dx,2.135,-3.55+s*.148],r,r,14);
    box(ink,-3.043,2.27,-3.55+s*.157,.027,.049,.015);
  }
  box(ink,-3.043,2.319,-3.55,.027,.013,.33);
  for(const [z,y,k] of [[-3.414,1.398,'#176184'],[-3.88,1.724,'#829377'],[-4.101,1.724,'#512954']]) {
    b.lathe(k,-3,z,y,[[.036,0],[.036,.135],[.019,.15],[.019,.18],[.024,.185],[.024,.195]],9);
    if(y>1.5) for(const s of sides) {
      line('#99815a',[-3,y+.185,z],[-2.974,y+.288,z+.058*s],.004);
      b.ball('#c1a363',-2.974,y+.288,z+.058*s,.018,.02,.026,5);
    }
  }
  line(ebony,[-2.78,1.21,-2.432],[-2.78,2.55,-2.432],.026);
  box(ebony,-2.93,1.18,-2.45,.42,.032,.096);
  box(milk,-2.55,1.2,-2.425,.084,.085,.05);

  // Small portrait mosaic on the return, with the pale keyline and cut-out heads.
  const tri=(k,w,y,z)=>b.quad(k,[-.69-w,2.19,z],[-.69+w,2.19,z],[-.69,y,z],[-.69,y,z]);
  tri(milk,.831,1.20,-2.407); tri('#bfa783',.799,1.24,-2.41);
  const faces=[[.442,2.04,'#545d70'],[.089,2.115,'#63874d'],[-.207,2.059,'#426482'],[-.542,2.06,'#977e62'],
    [-.394,1.952,'#b08659'],[.247,1.887,'#35538b'],[-.069,1.84,'#413436'],[-.251,1.792,'#504c34'],[.064,1.714,'#392b33']];
  faces.forEach(([u,y,k],i)=>{
    const x=-.69+u,z=-2.416-.008*i, hair=i%3?'#3b3130':'#736354';
    const oval=(c,w,h,a,v,d)=>inlay(b,c,(p,q)=>[x+a+p*w,y+v+q*h,z-d],12);
    oval(k,.137,i===8?.256:.132,0,-.139,i===8?.002:0);
    oval(hair,i===1?.121:.092,.117,0,.032,.003);
    oval('#e3c9a5',.068,.094,0,.015,.005);
    if(i%2===0) oval(hair,.068,.047,0,-.062,.0057);
    for(const s of sides) {
      oval(ink,.014,.006,s*.031,.036,.006);
      if(i===1) for(let j=0;j<4;j++) oval(hair,.031,.034,s*(.064+.026*sin(j)),.122-j*.044,.006);
      if(i===8) oval('#9a4234',.029,.026,s*.026,-.111,.006);
    }
    if(i>2) oval(hair,.037,.014,0,-.021,.0062);
    oval('#985943',.021,.005,0,-.043,.007);
  });

  // Cut timber instruments on a cream panel, including the split pale guitar.
  box('wood:#ddccac',3.11,1.137,-6.75,.058,1.55,1.12);
  const panel=(k,u,v,w,h,d)=>inlay(b,k,(a,c)=>[3.08-d,v+h*c,-6.75+u+w*a],18);
  const rail=(k,u,v,U,V,d,r)=>line(k,[3.08-d,v,-6.75+u],[3.08-d,V,-6.75+U],r);
  panel(oak,.009,1.89,.267,.46,.017); panel(ebony,.26,1.99,.186,.21,.019);
  panel(milk,.27,1.979,.148,.154,.021); panel(ink,.244,1.988,.033,.033,.023);
  rail(nut,.205,1.6,.01,2.578,.026,.025); rail(oak,-.478,2.276,.276,2.46,.032,.021);
  rail(nut,.123,1.92,.427,2.54,.034,.019);
  for(const [u,v,w,h] of [[.366,1.692,.088,.128],[-.345,1.589,.087,.078],[.289,1.397,.111,.095]]) panel(ebony,u,v,w,h,.032);
  rail(oak,.377,1.749,.478,2.081,.04,.019);
  for(const [u,v,w,h,d] of [[-.19,1.974,.206,.167,.041],[-.135,1.7,.224,.24,.044]]) {
    panel(nut,u,v,w+.013,h+.011,d); panel(milk,u,v,w,h,d+.005);
  }
  panel(ink,-.124,1.849,.066,.071,.053); panel(oak,-.124,1.849,.054,.058,.054);
  rail(ink,-.136,1.88,-.218,2.447,.066,.051);
  rail(milk,-.218,2.445,-.236,2.58,.068,.058);
  rail(ebony,-.185,1.618,.003,1.646,.066,.023);
  for(let i=0;i<13;i++) rail(steel,-.179-i*.0064,1.93+i*.04,-.107-i*.0064,1.94+i*.04,.106,.003);
  for(let i=0;i<5;i++) rail(steel,-.117+.011*i,1.627,-.26+.011*i,2.556,.109,.002);
  for(const [u,v,k] of [[-.07,2.44,0],[-.53,2.4,1],[-.9,2.44,0],[-.702,2.18,0],[-.325,2.264,1],[-.49,1.994,0],[-.826,1.984,1]]) {
    const z=-7.312+u;
    b.ball(k?'#ca272c':milk,2.908,v,z,.129,.161,.129,8);
    line(steel,[2.908,v-.152,z],[2.938,1.07,-7.88],.002);
  }
  // From the table close-ups: menu on a record, cans on the handled board,
  // a panini with a sauce cup, ribbed drinking glasses and white shakers.
  for(const [x,z] of [[1.82,-9.62],[-2.25,-5.49],[2.25,-5.87]]) {
    disc(ink,x-.035,z+.138,.753,.15,.15,.008,20);
    disc('#a98751',x-.035,z+.138,.761,.021,.021,.002,10);
    for(let i=0;i<10;i++) for(const s of sides) b.floor('#e7c994',x-.035+s*.077,z+.068+i*.015,.051,.003,.764);
    b.lathe(milk,x-.15,z-.245,.752,[[.028,0],[.03,.044],[.019,.073],[0,.077]],9);
    b.lathe(pane,x+.208,z+.219,.752,[[.032,0],[.038,.14],[.034,.14],[.028,.01],[0,.01]],10);
  }
  box(oak,2.284,.752,-7.966,.307,.019,.167);
  for(const [x,z,y,k] of [[2.24,-7.966,.772,ink],[2.336,-7.966,.772,ink],[2.087,-7.31,.752,'#bd3024']]) {
    b.lathe(k,x,z,y,[[.028,0],[.034,.009],[.034,.113],[.029,.124]],12);
    disc(steel,x,z,y+.124,.03,.03,.003,12);
    disc(ink,x,z+.013,y+.127,.01,.007,.002,7);
  }
  box(milk,2.224,.752,-7.534,.294,.022,.18);
  box('#c28b46',2.254,.774,-7.534,.168,.044,.127);
  for(let i=-2;i<=2;i++) b.floor('#7e4f2a',2.254+i*.029,-7.534,.006,.12,.819);
  disc(milk,2.116,-7.53,.774,.034,.034,.03,10); disc('#9b3221',2.116,-7.53,.804,.031,.031,.002,10);
  // The birthday table in the library corner, paired cakes on gold boards.
  for(const z of [-3.61,-3.288]) {
    box('metal:#c8a05e',-2.27,.749,z,.279,.009,.275);
    disc('#452427',-2.27,z,.758,.119,.119,.081,16);
    disc('#732f34',-2.27,z,.839,.098,.098,.008,12);
    for(let i=-1;i<=1;i++) {
      disc(i?milk:'#ea857e',-2.27+i*.049,z,.847,.006,.006,.079,6);
      b.ball(lamp,-2.27+i*.049,.937,z,.008,.016,.008,5);
    }
  }
  b.ball('#374032',-1.866,.846,-3.45,.17,.1,.152,8);
  for(let i=0;i<12;i++) {
    const r=i<8?.128:.056, a=i*PI/4;
    b.ball(i%2?'#8f1722':'#671921',-1.866+r*cos(a),i<8?.91:.951,-3.45+r*sin(a),.045,.047,.044,6);
    if(i<8) b.rod('#496231',[-1.866,.85,-3.45],[-1.866+.211*cos(a),.788,-3.45+.21*sin(a)],.052,.002,4);
  }
}
