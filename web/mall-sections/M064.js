export const section = {
  title: 'Bamland · Steel handrails at the eight-step flight',
  fa: 'بام‌لند · نرده‌های فلزی پلکان هشت‌پله‌ای',
  photos: [
    // Balad, Bamland: poi_photo-2869645 (flight), poi_photo-905806 (daylight rail and drain),
    // poi_photo-2433917 (lettering on timber entrance fascias).
    'https://cdn.balad.ir/crowd-images/all/original/1bb84348496144abaa3901ffed0257d5-image_picker1ffb678e-b212-4f42-9f35-6f142b454f09.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/8c8bc722617343d1a4437a5ed0ee1657-ei_1648552429700.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/ead619c602a64db2961bf49d9c74f320-image_pickere9a34118-50cc-4f29-9b38-f33c24e6c3f5.jpg'
  ],
  observed: 'Eight broad pale steps. Two wide sloping grips above two thin rails on the right; the three-bar left guard turns twice with the ramp. Slotted drain and square open bin below, hanging lanterns and illuminated seat wall above.',
  estimated: 'The metal visible here is the railing; the treads look like cut stone. Width (5.76 m), rises, fixings, ramp pitches and terrace depth estimated. Entrance wording completed from the fascia detail; no gate number or kiosk name assumed.',
  camera: [4.24, 1.72, 4.92], target: [-.04, 1.265, .08]
};

export function draw(b, sign) {
  const steel = 'metal:#29323d', edge = 'metal:#52606b', black = 'metal:#171d25', bolt = 'metal:#969fa3';
  const white = 'plaster:#e7dfd2', warm = 'glow:#ffdf92', H = 1.035;
  const paving = ['stone:#afa99d','stone:#b6afa4','stone:#aea9a2','stone:#b4afa7'];
  // An upright-ended rectangular section, also used for the two inclined paving beds.
  function span(x,z,X,Z,y,Y,w,h,c,cap=c) {
    const f = w / (2*Math.hypot(X-x,Z-z)), dx = (Z-z)*f, dz = (x-X)*f;
    const end = (a,v,d) => [[a-dx,v,d-dz],[a+dx,v,d+dz],[a+dx,Math.max(-.15,v-h),d+dz],[a-dx,Math.max(-.15,v-h),d-dz]];
    const p = end(x,y,z), q = end(X,Y,Z);
    b.quad(c,...p); b.quad(c,...q);
    for (let j=0; j<4; j++) b.quad(j ? c : cap,p[j],q[j],q[(j+1)%4],p[(j+1)%4]);
  }
  function flags(x,z,w,d,y,n,m) {
    b.box('concrete:#79736e',x+w/2,y-.155,z+d/2,w,.15,d);
    for (let r=0; r<m; r++) for (let i=0; i<=n; i++) {
      const a = Math.max(0,i-(r%2)*.5), e = Math.min(n,i+1-(r%2)*.5);
      if (e>a) b.floor(paving[(r*7+i*3)%4],x+(a+e)*w/(2*n),z+(r+.5)*d/m,(e-a)*w/n-.006,d/m-.005,y);
    }
  }
  flags(-8.98,-.055,16.32,6.75,0,15,15);
  flags(-8.98,-4.255,4.8,4.2,0,4,9);
  flags(-2.88,-8.575,6.12,7,H,6,14);
  flags(-4.18,-8.575,1.30,6,H,1,12);
  b.box('concrete:#81776d',-.47,-.15,-5.575,7.42,H,6);
  b.box('concrete:#827b74',.18,-.15,-2.075,6.12,H,1);
  // Stagger the joints of the tread slabs. A shallow bottom riser, then seven equal rises.
  for (let i=0; i<8; i++) {
    const y = .09+.135*i, z = 1.225-.35*i, h = i ? .135 : .09;
    b.box('concrete:#8c8984',0,0,z-.188,5.752,y-.045,.324);
    b.floor('stone:#817c76',0,z+.022,5.755,.047,y-h+.001);
    for (let j=0; j<=6; j++) {
      const a = Math.max(0,j-(i%2)*.5), e = Math.min(6,j+1-(i%2)*.5);
      if (e<=a) continue;
      const x = .48*(a+e)-2.88, w = .96*(e-a)-.004;
      const tone = x< -1.4 ? 'stone:#c6baaa' : x>1.4 ? 'stone:#bdc1c5' : ['stone:#bdb9b2','stone:#c6c1b6'][(i+j)%2];
      b.box('stone:#a8a39c',x,y-h,z-.023,w,h-.046,.043);
      b.box('stone:#736e69',x,y-.048,z-.01,w,.01,.018);
      b.box(tone,x,y-.04,z-.17,w,.04,.356);
      b.box('stone:#d5d0c6',x,y-.007,z+.008,w,.006,.003);
    }
  }
  b.box('concrete:#938b80',-3.53,0,.585,1.3,.46,1.28);
  b.box(paving[0],-3.53,.46,.585,1.3,.035,1.28);
  span(-6.98,.585,-4.18,.585,0,.495,1.28,.51,'concrete:#9c9385',paving[1]);
  span(-3.53,-.055,-3.53,-2.575,.495,H,1.30,H,'concrete:#99928b',paving[2]);
  for (let i=1; i<=5; i++) {
    b.floor('stone:#776e67',-6.98+i*2.8/6,.585,.007,1.28,i*.495/6+.002);
    b.floor('stone:#817970',-3.53,-.055-i*.42,1.3,.007,.495+i*.09+.002);
  }
  // Separate baseplate, shoe, four exposed nuts and box-section upright.
  function post(x,z,y,t) {
    b.floor('stone:#686563',x,z,.149,.143,y+.001);
    b.box(steel,x,y+.002,z,.13,.012,.124);
    b.box(black,x,y+.014,z,.061,.031,.061);
    b.box(steel,x,y+.045,z,.042,t-y-.048,.042);
    for (const a of [-.046,.046]) for (const d of [-.043,.043]) b.disc(bolt,x+a,z+d,y+.014,.008,.008,.008,6);
  }
  function rail(path,doubleGrip=false) {
    const bars = doubleGrip ? [0,.24,.46,.67] : [0,.285,.555];
    for (let i=1; i<path.length; i++) {
      const [x,z,y] = path[i-1], [X,Z,Y] = path[i];
      for (const gap of bars) {
        const broad = gap<.26;
        span(x,z,X,Z,y-gap,Y-gap,broad ? .077 : .023,broad ? .036 : .021,steel,broad ? edge : steel);
      }
    }
  }
  const right = [[2.74,1.14,.96],[2.74,-1.31,1.905],[3.165,-1.31,1.905],[3.165,-8.35,1.905]];
  rail(right,true);
  for (const i of [0,3,5,7]) post(2.74,1.14-i*.35,.09+i*.135,.96+i*.135);
  for (let i=0; i<6; i++) post(3.165,-1.31-i*7.04/6,H,1.905);
  rail([[-7.05,1.265,.87],[-4.18,1.265,1.365],[-2.84,1.265,1.365],[-2.84,-.015,1.365],[-2.84,-1.53,1.905]]);
  for (const i of [0,1,2]) post(-6.98+1.4*i,1.265,0,.882+.2415*i);
  post(-2.84,1.265,0,1.365); post(-2.84,-.015,.495,1.365); post(-2.84,-1.53,H,1.905);
  // Timber fascia over the lower entrance, dark perimeter angle and exposed brick coping.
  b.box(black,3.06,0,-1.4,.36,H,.35);
  b.box(black,3.19,-.37,-4.9,.12,1.365,7.35);
  for (let i=0; i<13; i++) b.box(i%3?'wood:#936348':'wood:#88583e',3.26,-.33+i*.096,-4.93,.035,.092,7.32);
  b.box(black,3.255,.92,-4.90,.08,.117,7.35);
  sign(3.295,.38,-3.55,2.22,.47,'','Entrance','transparent','#ff564a',Math.PI/2);
  b.box('stone:#b9a699',5.11,0,-.045,4.44,.064,.26);
  for (let i=0; i<44; i++) b.box(i%3?'stone:#ad7861':'stone:#c28d73',2.94+.1*i,.058,-.045,.094,.046,.258);
  b.box('concrete:#59534c',5.11,-.57,-4.35,4.44,.19,8.51);
  b.box('concrete:#4d4840',5.285,-.57,-8.51,4.09,.42,.125);
  b.box(steel,5.31,.86,-.096,4.05,.024,.024);
  for (let i=0; i<4; i++) b.box(steel,3.47+1.22*i,.104,-.096,.034,.756,.034);
  b.floor(black,4.71,.89,3.35,.245,.002);
  for (const z of [.772,1.008]) b.box(bolt,4.71,.002,z,3.36,.009,.019);
  for (let i=0; i<76; i++) b.box(edge,3.06+i*.044,.003,.89,.022,.006,.225);
  function bin(x,y,z) {
    b.floor('stone:#625e59',x-.025,z,.64,.59,y+.003);
    b.box(black,x,y+.018,z,.435,.65,.42);
    for (const a of [-1,1]) for (const d of [-1,1]) b.box(steel,x+a*.224,y,z+d*.215,.035,1.03,.035);
    for (const h of [0,.65,.983]) b.box(steel,x,y+h,z,.497,.048,.482);
    b.box(black,x,y+.699,z,.396,.004,.38);
    b.box(bolt,x,y+1.031,z,.455,.004,.444);
    for (const a of [-1,1]) {
      b.box(edge,x+.234*a,y+1.03,z,.026,.032,.475);
      b.box(edge,x,y+1.03,z+.225*a,.455,.032,.026);
    }
  }
  bin(3.36,0,.444); bin(.12,H,-7.16);
  // Lit plaster end walls and recessed dark seat along the landing.
  b.box(white,-4.32,0,-2.96,.28,H+.73,5.81);
  b.box(steel,-4.32,H+.73,-2.96,.31,.069,5.85);
  b.box(white,-.47,H,-7.98,7.42,.373,.84);
  for (let i=0; i<6; i++) b.box('wood:#48382d',-.47,H+.373,-7.61-i*.128,7.42,.062,.121);
  rail([[-4.15,-8.34,H+1.15],[3.165,-8.34,H+1.15]]);
  for (let i=0; i<7; i++) b.box(steel,-4.15+1.219*i,H+.406,-8.34,.039,.738,.039);
  for (const [x,z] of [[-3.825,-7.98],[-1.05,-7.98],[2.81,-7.98]]) {
    b.box(white,x,H,z,.71,.746,.88);
    b.box(steel,x,H+.746,z,.747,.057,.917);
    b.box(edge,x,H+.405,z+.445,.148,.148,.021);
    b.box(warm,x,H+.426,z+.462,.104,.104,.018);
  }
  // Shadowed opening beyond the ramp; warm wall light on the upper turn.
  b.box(edge,-4.173,1.44,-2.42,.018,.148,.148);
  b.box(warm,-4.158,1.46,-2.42,.021,.108,.108);
  b.box(white,-4.32,0,-7.11,.28,H+.73,2.50);
  b.box(white,-6.72,0,-1.942,4.52,1.81,.2);
  for (const x of [-8.68,-4.76]) b.box(white,x,0,-1.066,.60,1.81,1.554);
  b.box(steel,-6.72,1.77,-1.12,4.52,.118,1.856);
  b.box(warm,-6.72,1.75,-.53,3.26,.025,.052);
  b.box('wood:#544436',-6.98,.63,-.922,2.62,.092,.52);
  for (const x of [-8.1,-5.86]) b.box(black,x,0,-.922,.051,.63,.39);
  b.box(black,-7.41,0,-1.67,1.62,1.75,.34);
  for (let i=0; i<9; i++) b.box(i%3?'glow:#f97376':'glow:#82d8dd',-8.07+.158*i,.49,-1.49,.052,1.13,.027);
  // Cropped magenta kiosk; the sign is blown out in the night view.
  b.box('metal:#83345f',1.72,H,-6.25,1.68,2.235,1.87);
  b.box('metal:#aa4879',2.57,H,-6.25,.04,2.22,1.87);
  b.box('glow:#ffdaec',2.593,H+.974,-6.25,.02,1.017,1.48);
  b.box('metal:#682948',2.689,H+.925,-6.25,.3,.054,1.55);
  b.rod('fabric:#d07baa',[2.639,H+2.151,-7.2],[2.639,H+2.151,-5.3],.09,.09,10);
  b.box('glow:#ff90e0',1.255,H+1.83,-5.304,.39,.069,.023);
  b.box('glow:#ffd7fe',1.255,H+1.26,-5.304,.367,.362,.024);
  function lantern(x,z,s) {
    const a = x+s*.364, y = H+2.8;
    b.disc(black,x,z,H,.113,.113,.034,12);
    b.rod(steel,[x,H+.034,z],[x,y+.32,z],.05,.029,10);
    b.rod(steel,[x,y+.225,z],[a,y+.192,z],.032,.021);
    for (let i=0; i<10; i++) {
      const p = t => [x+s*(.138+.089*Math.cos(t)),y+.101+.089*Math.sin(t),z];
      b.rod(steel,p(i*.46),p(i*.46+.46),.01,.01,5);
    }
    b.rod(black,[a,y,z],[a,y+.274,z],.022,.013);
    b.box(warm,a,y-.309,z,.284,.319,.284);
    for (const d of [-1,1]) for (const f of [-1,1]) b.box(steel,a+d*.142,y-.312,z+f*.142,.014,.327,.014);
    b.box(black,a,y-.328,z,.31,.021,.31);
    b.box(steel,a,y,z,.388,.023,.388);
    b.lathe(steel,a,z,y+.023,[[.212,0],[.059,.107],[.033,.136]],8);
  }
  for (const z of [-1.93,-5.16]) lantern(3.08,z,-1);
  for (const z of [-6.25,-8.12]) lantern(-4.08,z,1);
  b.box('brick:#a5684c',-.52,-.15,-9.04,12,1.46,1.06);
  b.box('brick:#a5684c',-8.21,-.15,-3.48,4.54,.9,1.59);
  for (let i=0; i<14; i++) {
    const x = i<10 ? -6.03+1.192*i : -10.06+1.19*(i-10);
    const z = (i<10 ? -9 : -3.48)+.18*Math.cos(4*i), h = 3.15+.65*Math.sin(i*2);
    b.rod('wood:#77634e',[x,.72,z],[x,h+1.46,z],.083,.021);
    for (let j=0; j<6; j++) {
      const a=x+.37*Math.sin(5*j+i), d=z+.31*Math.cos(5*j+i), y=h+.325*j;
      b.rod('wood:#877463',[x,y-1.08,z],[a,y,d],.025,.009,5);
      b.ball(['#4e6744','#435e3c','#67834b'][(i+j)%3],a,y,d,.443,.88,.44,6);
    }
  }
}
