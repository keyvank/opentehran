export const venue = {
  name: 'Cafe Diplomat', fa: 'کافه دیپلمات',
  photos: [
    'https://balad.ir/p/5kxwaGfyCHRZXo/gallery', // 362789 facade, 1022168 easel, 362788 photo wall, 1022169 tables
    'https://www.cafeyab.com/guide/cafe-diplomat', // cafe-diplomat-1 dining room, -4 display shelf
  ],
  observed: 'Fajr (Jam) St, Sanaei, Tehran. Balad is 10 m from the pin; the blue ۴۰ on the shop and phone number match CafeYab. Hat and moustache fascia, green picture window over russet tile, six-light walnut door, tripod menu, two rows of dark chairs, split AC, grey wall panels and four columns of monochrome prints.',
  estimated: 'Different dates combined. Door widened and swung inward, step flattened, pavement props inset. Depth, seat count and scale inferred. Print subjects indistinct; shelf and stone counter placed at an inferred rear wall. Current fit-out unknown.',
  width: 4.56, depth: 10.88, entry: 1.24, eye: [-.75, 4.49, .094], aim: [0, -.54],
  solids: [
    [0,-10.79,2.28,.09], [-2.19,-5.84,.09,4.86], [2.19,-5.84,.09,4.86],
    [-.82,-.92,1.46,.125], [2.135,-.92,.145,.125], [-1.57,-.41,.4,.32], [-.51,-.47,.94,.25],
    [1.959,-1.07,.091,.17], [1.897,-1.363,.083,.123], [1.837,-1.611,.084,.125],
    [1.78,-1.86,.086,.124], [1.699,-2.125,.114,.141],
    [-1.36,-4.7,.61,3.35], [1.36,-6.02,.61,3.35], [-.45,-9.98,1.65,.34],
  ],
};

const { cos, sin, PI } = Math, dark = 'wood:#361f1c', oak = 'wood:#552d20', door = 'wood:#733823',
  pine = 'metal:#1b493c', iron = 'metal:#282627', ivory = 'metal:#ede8df', gold = 'metal:#d9a563';
const sides = [-1, 1];

// The wide, forward-leaning دیپلمات on the light box. The dots are square like the terminals.
function title(b, x, y, z, w, ink) {
  const p = (u,v) => [x + (u + (19-v)*.2)*w/100, y - v*w/100, z];
  const slab = (l,t,r,d) => b.quad(ink,p(l,t),p(l,d),p(r,d),p(r,t));
  const stroke = (l,t,r,h,d) => b.quad(ink,p(l,t),p(l,d),p(r,d),p(r,h));
  for (const [u,v] of [[8,0],[13.5,0],[65,21.5],[70,21.5],[75.5,21.5],[80.5,21.5],[67.5,26]]) slab(u,v,u+4.1,v+3.6);
  stroke(.3,6.6,5.6,5,14.7); stroke(23,5,27.7,6.6,14.7);
  for (const [l,r,v] of [[.3,27.7,14.7],[31,85,15.2],[88,99.5,15.2]]) {
    const round = (d,k) => [p(l+(l===88?0:k),v+d),p(r-k,v+d)];
    const rows = [round(0,0),round(2,.25),round(3.6,1.3),round(4.3,3)];
    for (let i=1;i<4;i++) b.quad(ink,rows[i-1][0],...rows[i],rows[i-1][1]);
  }
  slab(31,0,35.8,15.2); slab(42,8.5,46.6,15.2); slab(49.2,8.5,54,15.2); slab(58.7,.2,63.5,15.2);
  b.quad(ink,p(43.2,5.3),p(42,8.5),p(54,8.5),p(53.3,5.3));
  for (const u of [69.2,80.3]) stroke(u,6,u+4.7,7.4,15.2);
  slab(88,6.2,94.5,10.1); stroke(94.5,6.2,99.5,7.5,15.2);
}

// Top hat, curled moustache and the long p that runs into the English name.
function badge(b, x, y, z, size, ink, disc) {
  const p = (u,v) => [x+(u-50)*size/100,y+(50-v)*size/100,z];
  const quad = (a,c,d,e) => b.quad(ink,p(...a),p(...c),p(...d),p(...e));
  const rect = (u,v,w,h) => quad([u,v],[u,v+h],[u+w,v+h],[u+w,v]);
  function arc(u,v,w,h,t,a=0,len=2*PI,n=12) {
    const f = (i,r) => [u+(w+r)*cos(a+i*len/n), v+(h+r)*sin(a+i*len/n)];
    for (let i=0;i<n;i++) quad(f(i,0),f(i+1,0),f(i+1,t),f(i,t));
  }
  if (disc) {
    const rim = i => p(50+50*cos(i*PI/32),50+50*sin(i*PI/32));
    for (let i=1;i<63;i+=2) b.quad(disc,rim(0),rim(i),rim(i+1),rim((i+2)%64));
    z += .006;
  }
  quad([34,16],[38.8,36],[42,36],[40,14]); quad([42,13],[44,36],[46.5,36],[45,12]);
  quad([47,11.5],[48.5,36.5],[61,34.8],[65.4,12]); quad([47,11.5],[51,13],[65.4,12],[61,10.8]);
  arc(49,34,21,5,2.5,.04*PI,.92*PI); arc(49.5,54,18.3,14,2.2,-1.03,4.8,22);
  arc(45.2,49.8,3.7,3.7,1.4); rect(39.6,45,1.65,37);
  for (const s of sides) {
    quad([49.5,57],[49.5,61],[49.5+s*4,63.5],[49.5+s*7,58]);
    quad([49.5+s*4,63.5],[49.5+s*8,62],[49.5+s*10.6,55],[49.5+s*7,58]);
  }
  rect(23,71.5,2,10.5); rect(22,71.5,5,.65); rect(22,81.4,5,.65); arc(27,76.8,3.8,4,1.3,-PI/2,PI);
  for (const [u,v] of [[34,75],[44,71.4],[56,75],[60,75.2],[64,75.3],[71.5,76],[76,73.4]]) {
    rect(u,v,1.5,82-v); rect(u-.6,81.5,2.7,.5);
  }
  rect(33.8,71,2,2); arc(51,78.6,1.8,2.5,1.2); arc(70,79.7,1.48,1.3,1);
  for (const u of [58.7,62.7,70.6]) arc(u,76.9,1.45,1.3,.96,PI,PI,6);
  rect(74.8,75.3,4.2,.7);
}

function openDoor(b) {
  // Local u measures from the free stile to the hinge. Six separate lights, bowed top rail.
  const p = (u,y,t) => [1.985+(u-1.34)*.23-.973*t, y, -.94+(u-1.34)*.973+.23*t];
  function panel(mat,l,r,y,h,t=.035) {
    const f = d => [p(l,y,d),p(r,y,d),p(r,h,d),p(l,h,d)], a=f(-t), c=f(t);
    b.quad(mat,...a); b.quad(mat,...c);
    for (let i=0;i<4;i++) b.quad(mat,a[i],a[(i+1)%4],c[(i+1)%4],c[i]);
  }
  for (const u of [0,1.18]) panel(door,u,u+.16,.018,2.295,.04);
  panel(door,.621,.719,.018,2.295,.039);
  for (const l of [.16,.719]) {
    const r=l+.461, arch = u => 2.21-.4*(u-.67)**2;
    for (const [a,c] of [[.018,.198],[.637,.711],[1.121,1.194],[1.596,1.67]]) panel(door,l,r,a,c);
    panel('wood:#9c5935',l,r,.198,.637,.018);
    for (const s of sides) {
      const frame = (inset,t) => [[l+inset,.198+inset],[r-inset,.198+inset],[r-inset,.637-inset],[l+inset,.637-inset]].map(([u,v])=>p(u,v,t*s));
      const a=frame(0,.039), c=frame(.045,.018);
      for (let i=0;i<4;i++) b.quad(i===2 ? 'wood:#bd8150' : oak,a[i],a[(i+1)%4],c[(i+1)%4],c[i]);
    }
    for (const [a,c] of [[.711,1.121],[1.194,1.596],[1.67,2.21]]) {
      b.quad('glass:#475858',p(l,a,0),p(r,a,0),p(r,c,0),p(l,c,0));
      for (const u of [l,r-.018]) panel(oak,u,u+.018,a,c,.026);
      panel(oak,l,r,a,a+.019,.028);
    }
    for (let i=0;i<5;i++) {
      const a=l+.461*i/5, c=a+.461/5;
      for (const t of [-.037,.037]) b.quad(door,p(a,arch(a),t),p(c,arch(c),t),p(c,2.295,t),p(a,2.295,t));
      b.quad(oak,p(a,arch(a),-.037),p(c,arch(c),-.037),p(c,arch(c),.037),p(a,arch(a),.037));
    }
  }
  for (const s of sides) {
    const pull = i => p(.124,1.04+.228*i/8,s*(.033+.067*sin(PI*i/8)**.6));
    for (let i=0;i<8;i++) b.rod(gold,pull(i),pull(i+1),.012,.012,6);
    b.ball(gold,...p(.052,1.068,s*.04),.026,.026,.026,7);
  }
}

function frontage(b, sign) {
  const box = b.box.bind(b);
  box('concrete:#b1aba0',0,2.464,-.409,4.56,1.86,1.222);
  box(ivory,0,2.486,.194,4.54,1.808,.04);
  title(b,-2.08,3.43,.222,2.055,'#504c58');
  sign(-.21,2.765,.224,.4,.17,'کافه','','transparent','#504c58',0);
  badge(b,.875,3.46,.22,1.51,'#fffaf1','#483c3d');
  sign(1.218,2.925,.234,.216,.1,'','Cafe','transparent','#fffaf1',0);
  for (let i=-9;i<=9;i++) box(ivory,i*.238,2.45,-.307,.233,.014,1.01);
  for (const s of sides) {
    box('stone:#915955',s*2.174,0,-.904,.212,2.466,.206);
    box(ivory,s*2.109,0,-.865,.104,2.464,.196);
  }
  box(ivory,0,2.305,-.91,4.15,.158,.205);
  for (let i=0;i<4;i++) box('metal:#c1bba8',0,2.315+i*.028,-.8,4.1,.013,.022);
  box(ivory,2.164,2.184,-.756,.192,.172,.028); box('#16364c',2.164,2.239,-.738,.174,.108,.02);
  sign(2.164,2.29,-.72,.121,.092,'۴۰','','transparent','#efefe5',0);
  box(gold,2.1,1.904,-.75,.044,.109,.029);
  for (let i=0;i<5;i++) box(oak,2.1,1.92+i*.016,-.734,.029,.006,.003);
  box('stone:#d4beaa',-.71,0,-.918,2.7,1.139,.182);
  box('brick:#854d46',-.71,.11,-.976,2.7,1,.081);
  // Large red tiles printed with bands of very short split-stone slivers.
  for (let i=0;i<6;i++) for (let j=0;j<3;j++) {
    const x=-2.06+i*.45,y=.116+j*.33;
    box('stone:#985549',x+.225,y,-.833,.444,.324,.039);
    for (let k=0;k<34;k++) {
      const n=k+35*j+111*i, u=x+.174+.145*sin(n*71), v=y+.024+.024*(k%12), w=.086+.055*cos(n*16);
      b.quad(['#b67160','#804237','#b86757','#995044','#c18570'][n%5],[u,v,-.809],[u+w,v,-.809],[u+w,v+.016,-.809],[u,v+.014,-.809]);
    }
  }
  box(iron,-1.777,.004,-.82,.452,.089,.02);
  for (let i=0;i<22;i++) box('metal:#796f67',-1.99+i*.021,.005,-.806,.005,.087,.009);
  b.rod(ivory,[-1.95,.36,-.821],[-1.95,.36,-.735],.014); b.rod(ivory,[-1.95,.36,-.735],[-1.95,.31,-.724],.014);
  box(pine,-.71,1.092,-.923,2.7,.082,.241); box(pine,-.71,2.25,-.923,2.7,.056,.235);
  box(pine,-2.012,1.168,-.93,.098,1.124,.225);
  for (const x of [.591,2.039]) box(pine,x,0,-.93,.098,2.305,.225);
  b.quad('glass:#394c49',[-1.97,1.17,-.93],[.55,1.17,-.93],[.55,2.26,-.93],[-1.97,2.26,-.93]);
  box('stone:#cfbda5',1.31,0,-.865,1.34,.026,.351);
  openDoor(b);
}

function pavement(b,sign) {
  const box = b.box.bind(b);
  box('tile:#b4b1a8',0,-.1,-.407,4.56,.1,.814);
  for (const x of [-1.95,-1.49]) for (const z of [-.595,-.201]) {
    box('metal:#878988',x,0,z,.45,.008,.38); box('metal:#a1a1a0',x,.008,z,.422,.006,.354);
    for (let i=-5;i<=5;i++) for (let j=-4;j<=4;j++) b.floor('#777875',x+i*.034,z+j*.034,.013,.013,.016);
  }
  for (const i of [-1,0,1]) {
    const foot = [-1.57+i*.375,.036,i?-.123:-.704], hinge=[-1.57+i*.128,.801,-.349];
    b.rod(iron,foot,hinge,.012,.017); b.disc(iron,foot[0],foot[2],.016,.02,.02,.027,7);
    b.rod(iron,foot.map((v,j)=>v*.55+hinge[j]*.45),foot.map((v,j)=>v*.5+hinge[j]*.5),.021);
  }
  box(ivory,-1.57,.685,-.309,.609,.805,.045); box('#437e6b',-1.57,.709,-.282,.562,.759,.012);
  box(iron,-1.57,1.479,-.3,.1,.028,.064);
  title(b,-1.81,1.369,-.271,.283,'#efe5db'); badge(b,-1.413,1.322,-.272,.188,'#f1e9d8');
  sign(-1.447,1.145,-.269,.217,.105,'صبحانه','','transparent','#ffe8d9',0);
  sign(-1.593,.956,-.268,.376,.112,'غذای خانگی','','transparent','#fff0e3',0);
  sign(-1.57,.813,-.268,.492,.159,'آبمیوه های طبیعی','8:30-24   @Diplomat_Cafe','transparent','#eee6d4',0);
  for (let i=0;i<3;i++) {
    const p=t=>[-1.761+(.019+.016*i)*sin(t),1.173+(.019+.016*i)*cos(t),-.27];
    for (let k=-3;k<3;k++) b.rod('#e5eeed',p(k*.24),p((k+1)*.24),.003,.003,4);
  }
  const clay = 'stone:#ba5940', soil='#37201c';
  b.lathe(clay,.14,-.477,0,[[.176,0],[.218,.298],[.24,.311],[.245,.354],[.207,.363],[.199,.316]],18);
  b.disc(soil,.14,-.477,.299,.206,.206,.026); b.rod(oak,[.13,.321,-.491],[.199,.859,-.482],.019,.011);
  box(clay,-.756,0,-.476,.701,.219,.316); box(clay,-.756,.212,-.476,.738,.036,.35); box(soil,-.756,.246,-.476,.684,.004,.292);
  function shrub(x,y,z,r,h,n) {
    for (let i=0;i<n;i++) {
      const t=i*2.4+x*12, v=2*(i+.5)/n-1, d=r*Math.sqrt(1-v*v)*(.87+.16*cos(i*67)), a=.029+.014*cos(i*10);
      const leaf = (u,k,l)=>[x+(d+k)*cos(t)+u*sin(t),y+h*v+l+u*sin(i*35),z+((d+k)*sin(t)-u*cos(t))*.83];
      b.quad(['#32452a','#5e7434','#96a94b','#41613b','#bcc584'][i%5],leaf(0,-a,-a),leaf(a,0,.008),leaf(.019*cos(i),a,a*(1+sin(i))),leaf(-a,0,0));
    }
  }
  shrub(.192,.913,-.48,.22,.33,750);
  for (let i=0;i<3;i++) shrub(-.971+.217*i,.335+.018*i,-.478,.119,.13,130);
  for (const x of [-1.309,-.968]) {
    b.disc(clay,x,-1.006,1.174,.054,.054,.072,9); shrub(x,1.309,-1.005,.046,.069,32);
  }
}

function diningRoom(b) {
  const box = b.box.bind(b);
  box('tile:#e3c9b4',0,-.131,-5.847,4.56,.131,10.066);
  box('plaster:#e7d5c6',0,3,-5.85,4.56,.184,10.06);
  box('wood:#65402f',0,0,-10.79,4.56,3,.18);
  box(oak,0,2.299,-1.094,4.204,.701,.157);
  box(ivory,-.681,2.489,-1.266,1.46,.334,.222); box('#867668',-.68,2.504,-1.376,1.357,.234,.032);
  for (let i=0;i<8;i++) box(ivory,-.68,2.565+i*.021,-1.396,1.332,.009,.019);
  box('glow:#ffdb9e',-.018,2.356,-1.183,3.735,.02,.023);
  for (const s of sides) {
    box('wood:#797066',s*2.19,0,-5.852,.18,3,9.697);
    box('brick:#804c42',s*2.083,.049,-5.843,.037,1.055,9.65);
    for (const h of [0,1.075]) box(oak,s*2.071,h,-5.845,.086,.099,9.65);
    box(dark,s*1.802,2.818,-5.836,.599,.183,9.68);
    box(oak,s*1.49,2.804,-5.836,.043,.197,9.69);
    for (let i=0;i<18;i++) box('wood:#655b50',s*2.096,1.174,-1.27-i*.532,.016,1.644,.009);
    for (let i=0;i<(s<0?6:2);i++) {
      const z=s<0 ? -1.52-1.584*i : -8.986-i;
      b.disc(iron,s*1.804,z,2.779,.097,.097,.041,12);
      b.lathe('glow:#ffe4ac',s*1.804,z,2.775,[[.002,0],[.068,0],[.072,.013]],12);
    }
  }
  box(oak,-2.02,0,-4.876,.16,2.82,.142);
  for (const z of [-2.59,-5.62,-8.65]) {
    box(oak,0,2.905,z,.611,.098,1.629); box('glow:#fff2d6',0,2.892,z,.508,.024,1.519);
  }
  for (let i=0;i<4;i++) {
    const z=-2.11-1.919*i;
    b.disc(iron,1.695,z,2.77,.096,.096,.054,12);
    b.rod(iron,[1.695,2.783,z],[1.784,2.646,z],.05,.08,12);
    b.rod('glow:#fff3dc',[1.784,2.646,z],[1.789,2.639,z],.072,.001,12);
    box(iron,2.07,1.17,z,.058,1.65,.223);
    for (let j=0;j<3;j++) {
      const v=z+(j%2?.052:-.052), h=1.393+.425*j;
      box('#292424',2.024,h,v,.046,.324,.32);
      // Approximate the light and shadow of each print, brightest on the upper tier.
      const point = (a,c) => [2,h+.006+c*.039+(c%8?.012*cos(a*8+c):0),v-.156+a*.039+(a%8?.013*sin(a*7+c*3):0)];
      for (let a=0;a<8;a++) for (let c=0;c<8;c++) {
        const k=sin(i*4+j*67+a*.67+c*.52)+cos(j+a*.5-c*.58)+.49*cos(c*a*47)+j-.98;
        const tone = ['#242327','#45454c','#828187','#afaba3','#e5e3db'][Math.max(0,Math.min(4,Math.round(2+k)))];
        b.quad(tone,point(a,c),point(a+1,c),point(a+1,c+1),point(a,c+1));
      }
    }
  }
}

function table(b,x,z,place) {
  const box = b.box.bind(b);
  box(dark,x,.645,z,1.116,.085,.682); box(oak,x,.72,z,1.212,.049,.793);
  box('wood:#76432e',x,.762,z,1.19,.018,.776);
  for (const s of sides) for (const t of sides) {
    box(dark,x+.521*s,0,z+.307*t,.057,.679,.057);
    const u=x+.294*s, v=z+.523*t;
    box(dark,u,.369,v,.426,.051,.418); box('fabric:#492b28',u,.42,v,.436,.041,.421);
    for (const k of sides) {
      box(oak,u+.19*k,0,v-.16*t,.034,.384,.034);
      b.rod(oak,[u+.19*k,0,v+.19*t],[u+.19*k,.898,v+.211*t],.017,.024,6);
      b.rod(dark,[u+.19*k,.22,v-.158*t],[u+.19*k,.22,v+.196*t],.014,.014,4);
    }
    for (const k of sides) {
      const p=(j,h,d)=>[u+j*.095,.741+k*.046+.069*h+(.002*k+.006*h)*(4-j*j),(.244+d-j*j*.009)*t+v];
      for (let j=-2;j<2;j++) {
        for (const d of [-.012,.012]) b.quad(oak,p(j,0,d),p(j+1,0,d),p(j+1,1,d),p(j,1,d));
        b.quad('wood:#86523b',p(j,1,-.012),p(j+1,1,-.012),p(j+1,1,.012),p(j,1,.012));
      }
    }
  }
  const u=x+Math.sign(x)*.328;
  box(iron,u,.781,z,.15,.032,.066); box('#ede4d3',u,.81,z,.122,.098,.032);
  for (const s of sides) for (let j=-2;j<=2;j++) b.rod(iron,[u+j*.024,.811,z+s*.025],[u+j*.024+s*.022,.872,z+s*.025],.003,.003,4);
  if (place) for (const s of sides) {
    b.lathe('wood:#d7ac70',u-.159,z+s*.043,.781,[[.031,0],[.032,.04],[.018,.082],[.035,.106],[.029,.13],[.004,.145]],8);
    b.disc(gold,u-.159,z+s*.043,.923,.008,.008,.012,8);
  }
}

export function draw(b,sign) {
  diningRoom(b); frontage(b,sign); pavement(b,sign);
  for (let i=0;i<4;i++) {
    table(b,-1.36,-2.099-1.735*i,i===0);
    table(b,1.36,-3.419-1.735*i,i===2);
  }
  b.box(oak,-.45,0,-9.974,3.22,.956,.589);
  b.box('stone:#302d31',-.45,.944,-9.974,3.3,.071,.668);
  b.box(oak,-.54,1.423,-10.522,2.02,.058,.356);
  b.box('wood:#dfc5a1',-.54,1.481,-10.478,.571,.559,.054);
  badge(b,-.531,1.749,-10.447,.603,'#a98060');
  badge(b,-.54,1.76,-10.441,.603,'#fff0d6');
  for (const s of sides) {
    const x=-1.09+s*.059;
    b.lathe('metal:#73645a',x,-10.45,1.481,[[.057,0],[.054,.16],[.029,.302],[.004,.369]],10);
    for (let i=0;i<8;i++) b.disc(iron,x,-10.45,1.511+i*.031,.058-i*.003,.058-i*.003,.006,8);
  }
  b.lathe(iron,.083,-10.458,1.481,[[.12,0],[.12,.025],[.09,.043],[.085,.072],[.05,.084],[.034,.138],[.055,.194],[.008,.26]],12);
  b.lathe('glass:#aabdba',-.39,-9.897,1.015,[[.036,0],[.047,.139],[.043,.142],[.032,.008]],12);
  b.disc('glass:#c5d5c7',-.39,-9.897,1.024,.039,.039,.103,12);
  b.box('#efe4cf',-.279,1.024,-9.799,.07,.009,.145);
  b.rod('#a53229',[-.275,1.038,-9.739],[-.275,1.038,-9.862],.01,.01,5);
  for (const [x,y,z] of [[-.19,1.015,-9.813],[-1.04,.78,-1.934],[1.034,.78,-5.342]]) {
    b.disc(ivory,x,z,y,.091,.091,.008,14); b.lathe(ivory,x,z,y+.008,[[.024,0],[.041,.039],[.047,.096],[.041,.097],[.039,.074]],12);
    b.disc('#48271d',x,z,y+.082,.042,.042,.003,12);
    const p=i=>[x+.051+.022*sin(i*PI/10),y+.061+.024*cos(i*PI/10),z];
    for (let i=-1;i<11;i++) b.rod(ivory,p(i),p(i+1),.006,.006,5);
  }
}
