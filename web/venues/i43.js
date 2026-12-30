// Balad poi_photo-3615944..39: park gallery, 38: neon & mirror, 37: doorway, 36: reverse of screen.
const tables = [-2.42, -4.17, -5.92, -7.67, -9.42, -11.17];
export const venue = {
  name: 'Mise-en-scène Café Restaurant', fa: 'کافه رستوران میزانسن',
  photos: ['https://balad.ir/p/49xTaHGAFDlMEf/gallery'],
  observed: 'Artists Park, Iranshahr, Tehran: same Persian listing within 3 m, both scripts on the entrance. Black fanlight beside the brick wall, turquoise joinery and neon arch. Park-side glass gallery, flagstones, charcoal banquette with pale dividers, wire chairs and fringed lamps. Deep plaster arches and ovals open to raised brick dining room; pampas, straw mirrors and four woven trays about each oval.',
  estimated: 'Proportions from doorway and seats. Gallery length and repeats compressed, far end and raised room behind the screen abbreviated; building height, planting, small weave patterns and mirror reflections approximate. Neighbouring park steps and sculpture outside footprint.',
  width: 7.4, depth: 14.8, entry: -2.4, eye: [-2.48, -1.18, -.04], aim: [-.2, -7.02],
  solids: [[-3.46,-7.4,.24,7.4], [-3.14,-.76,.075,.73], [-.98,-.1,.77,.1],
    [1.74,-8,1.96,6.8], [-.13,-.62,.1,.6], [3.59,-.6,.11,.6],
    [1.93,-1,.76,.19], [1.06,-.22,.075,.13], [2.8,-.22,.075,.13],
    [.2,-14.71,3.5,.09], [-.57,-6.32,.36,5.78], [-2.68,-13.96,.29,.29], [-.79,-13.44,.32,.32],
    ...tables.flatMap(z => [[-1.13,z,.34,.34], [-1.6,z+.23,.34,.36]])],
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math, tau = 2*PI;
  const box = (...a) => b.box(...a), quad = (...a) => b.quad(...a);
  const line = (m,a,c,r=.009) => b.rod(m,a,c,r,r,5);
  const iron = 'metal:#292527', coal = 'metal:#211c1c', pane = 'glass:#b4ccc3', teal = 'wood:#255763';
  const ochre = 'brick:#ad8062', lime = 'plaster:#e5d2b7', reveal = 'plaster:#cbb298', buff = 'stone:#dbccb5';
  const ash = 'fabric:#655e60', flax = 'fabric:#cab29c', top = 'stone:#706763', bronze = 'wood:#a06b44';
  const fibre = ['#b68860','#d7ae7d','#977152','#e1bf92','#c39b77'];

  // Unequal slate pieces, each cut back from the bisectors of its neighbours for the cream infill.
  function flags(x,z,w,d,y,n,m) {
    const seed = i => .5 + .5*sin(112.6*sin(i*36.46+1));
    const site = (i,j) => [i+.08+.84*seed(i*47+j), j+.08+.84*seed(i-j*79)];
    for(let i=0;i<n;i++) for(let j=0;j<m;j++) {
      const [u,v] = site(i,j);
      let poly = [[0,0],[n,0],[n,m],[0,m]];
      for(let a=Math.max(i-2,0);a<=Math.min(i+2,n-1);a++) for(let c=Math.max(j-2,0);c<=Math.min(j+2,m-1);c++) {
        const [s,t] = site(a,c), f = p => (s-u)*(2*p[0]-u-s)+(t-v)*(2*p[1]-v-t);
        const out = [];
        poly.forEach((p,k) => {
          const q = poly[(k+1)%poly.length], l = f(p), r = f(q);
          if(l<=0) out.push(p);
          if((l<0 && r>0)||(l>0 && r<0)) out.push(p.map((e,h) => e+(q[h]-e)*l/(l-r)));
        });
        poly = out;
      }
      const mat = ['stone:#5b5048','stone:#71645b','stone:#665752','stone:#514e4d','stone:#80726a'][(j*7+i*i+i*j)%5];
      const k = .74+.16*seed(i*92-j), pts = poly.map(([a,c]) => [x+w*(u+k*(a-u))/n,y,z-d*(v+k*(c-v))/m]);
      for(let h=2;h<pts.length;h+=2) quad(mat,pts[0],pts[h-1],pts[h],pts[h+1]||pts[0]);
    }
  }
  box(buff,-1.75,-.13,-7.4,3.06,.13,14.8);
  flags(-3.2,-.12,2.98,14.5,.003,9,41);
  box('tile:#b28672',1.74,-.12,-.6,3.92,.12,1.2);
  box('stone:#b89e81',1.74,0,-8,3.92,.92,13.6);
  flags(-.22,-1.4,2.38,12.95,.924,5,27);
  box(ochre,1.74,5.65,-8,3.92,.15,13.6);
  box(ochre,3.61,.92,-8,.18,4.73,13.6);
  box(ochre,-.13,3.36,-8,.18,2.29,13.6);
  box(coal,1.74,3.48,-8,3.58,.11,13.3);
  box(lime,.2,0,-14.71,7,3.48,.18);
  box(ochre,1.74,3.48,-14.71,3.92,2.17,.18);

  // Brick return of the Artists' House, long teal sash and the freestanding arched photo mirror.
  box(ochre,1.74,.92,-1.29,3.56,4.73,.18);
  box('stone:#a59b8c',1.74,0,-1.18,3.91,.92,.04);
  box('stone:#b9ab95',3.59,0,-.606,.22,1.18,1.19);
  box('#283639',1.96,1.96,-1.18,1.32,3.39,.06);
  for(const x of [1.3,1.54,2.38,2.62]) box(teal,x,1.94,-1.128,.057,3.44,.085);
  for(const y of [1.94,2.27,3.68,4.01,4.28,5.08,5.32]) box(teal,1.96,y,-1.115,1.38,.064,.083);
  box(teal,1.96,1.8,-1.101,2.03,.049,.063);
  box('metal:#91867b',.4,1.97,-1.1,.43,.39,.2);
  function hoop(x,y,z,r,h,mat,t,fill) {
    const p = i => [x+r*cos(PI*i/18), y+h*sin(PI*i/18), z];
    for(let i=0;i<18;i++) {
      line(mat,p(i),p(i+1),t);
      if(fill && i%2===0) quad(fill,[x,y,z],p(i),p(i+1),p(i+2));
    }
    if(y<2.2) for(const a of [x-r,x+r]) line(mat,[a,0,z],[a,y,z],t);
  }
  for(const x of [1.06,2.8]) box(iron,x,0,-.22,.17,.025,.26);
  hoop(1.93,2.05,-.22,.87,.79,iron,.021);
  hoop(1.93,1.54,-.99,.693,.68,iron,.017);
  hoop(1.93,1.54,-.97,.666,.655,'glow:#ffe1a3',.007);
  for(let i=-11;i<12;i++) {
    const x=1.93+.06*i, h=1.54+.68*Math.sqrt(1-(i/11.6)**2);
    quad(iron,[x,.04,-1],[x,h,-1],[x+.007,h,-1],[x+.007,.04,-1]);
  }
  for(let i=1;i<=27;i++) {
    const r = .69*Math.sqrt(1-Math.max(0,(i-19)/9)**2);
    quad(iron,[1.93-r,.08*i,-1.01],[1.93+r,.08*i,-1.01],[1.93+r,.08*i+.007,-1.01],[1.93-r,.08*i+.007,-1.01]);
  }
  box('metal:#9baaa3',1.93,.038,-.946,.43,1.534,.029);
  hoop(1.93,1.57,-.93,.216,.22,coal,.013,'#afc1b7');
  // کافه میزانسن — paired neon outlines on a dark cut-to-shape carrier, including the detached dots.
  const script = [
    [8,39,11,46,16,54,18.5,57,21,56,26,47,29,39,30.5,30.5,33,32,35,36,37,36,39,34,41,28,43,29,45,33,47,32,49.5,26,51,25,53,27,55,25,58,18],
    [17,33,19,33], [53,7,55,7], [60.5,37,65.5,14],
    [56,63,61,55,66,46,70,36,72,39,75,38,77,32,79,35,82,36,85,34,88,31,88,28,86,27,85,29,85,31],
    [69,24,71,24], [67,62,72,62],
    [76,55,80,48,82,48,85,53,91,55,98,55,106,54,113,51,114,48,113,44,109,43,108,46,108,49,110,51],
    [111,31,113,31], [124,26,120.8,46,121.5,50,124,52,127,53,129,51,128,48,126,45,126,41,144,35]
  ];
  for(const path of script) {
    const vertex=(i,w,depth) => {
      const a=Math.max(0,i-2), c=Math.min(i+2,path.length-2), dx=path[c]-path[a], dy=path[c+1]-path[a+1];
      const k=.0133/Math.hypot(dx,dy), tip=(i===0?-1:i===path.length-2?1:0)*(depth===0?5.4:depth>.014 ? .2 : 1.15);
      return [1.93+.0133*(path[i]-76)+k*(tip*dx-w*dy),2.765-.0133*(path[i+1]-35)-k*(tip*dy+w*dx),-.188+depth];
    };
    for(let i=2;i<path.length;i+=2) for(const [w,v,d] of [[-5.8,5.8,0],[-2.25,-1.3,.014],[1.3,2.25,.014]])
      quad(d?'glow:#ff4d2e':iron,vertex(i-2,w,d),vertex(i-2,v,d),vertex(i,v,d),vertex(i,w,d));
    for(const i of [0,path.length-2]) quad('glow:#ff4d2e',vertex(i,-2.25,.014),vertex(i,2.25,.014),vertex(i,2.25,.018),vertex(i,-2.25,.018));
  }

  // Park doors. One leaf folded back, the second with small rectangular lights, fan above.
  box(iron,-1.71,2.165,-.095,3.12,.09,.16);
  box(iron,-1.71,3.075,-.095,3.12,.28,.16);
  hoop(-1.73,2.24,-.11,1.365,.843,iron,.036,pane);
  hoop(-1.73,2.24,-.105,.64,.404,iron,.012);
  for(let i=0;i<18;i++){
    const p = (j,y) => [-1.73+1.365*cos(j*PI/18),y||2.24+.843*sin(j*PI/18),-.102];
    quad(coal,p(i),p(i+1),p(i+1,3.09),p(i,3.09));
    if(i%4===1 && i>1 && i<17) line(iron,[-1.73+.64*cos(i*PI/18),2.24+.404*sin(i*PI/18),-.105],p(i),.013);
  }
  for(const x of [-3.183,-.276]) box(iron,x,0,-.092,.16,3.16,.17);
  box(pane,-1.052,0,-.109,1.32,2.17,.012);
  box(pane,-3.116,0,-.78,.013,2.17,1.3);
  for(const x of [-1.73,-1.05]) box(iron,x,0,-.099,.044,2.17,.063);
  for(const z of [-1.44,-.77]) box(iron,-3.12,0,z,.058,2.17,.042);
  for(const y of [.022,.55,1.09,1.63,2.133]){
    box(iron,-1.05,y,-.101,1.34,.028,.034); box(iron,-3.112,y,-.78,.032,.028,1.32);
  }
  box(coal,-1.73,3.105,.037,2.83,.56,.14);
  sign(-1.73,3.47,.113,2.69,.374,'','mise•en•scène','transparent','#fffdf2',0);
  sign(-1.73,3.205,.113,2.58,.156,'کافه رستوران میزانسن','','transparent','#fffdf2',0);

  // Six glazed runs with sliding pane joints, transoms and small coloured lights.
  box('brick:#ad9681',-3.21,0,-7.4,.158,.295,14.8);
  box(pane,-3.232,.295,-7.42,.012,2.99,14.49);
  for(const y of [.291,2.19,3.248]) box(iron,-3.225,y,-7.4,.098,y>3 ? .115 : .075,14.69);
  for(let i=0;i<6;i++) {
    const z = -.16-2.42*i;
    box(iron,-3.225,.285,z,.118,3.03,.081);
    for(let j=1;j<=4;j++) box('metal:#9e9682',-3.216,.36,z-.484*j,.018,1.83,.013);
    box(['glow:#56d5ff','glow:#ff8051','glow:#44ef9d','glow:#ffbf56','glow:#ff4047'][i%5],-3.28,2.265,z-.19,.063,.355,.31);
    box(coal,-1.754,3.18,z-.24,3.042,.193,.109);
    if(i===1||i===4){
      line('metal:#867f72',[-3.285,2.954,z-.63],[-2.23,2.954,z-.63],.132);
      b.lathe('metal:#99958d',-2.23,z-.63,2.76,[[.146,0],[.146,.035],[.118,.046],[.118,.28],[0,.32]],12);
      b.disc(iron,-2.23,z-.63,2.767,.14,.14,.006,12);
    }
  }
  box(coal,-1.745,3.36,-7.4,3.075,.114,14.8);
  for(let i=1;i<=5;i++) box('#120f10',-3.28+i*.51,3.331,-7.4,.023,.029,14.8);
  box('wood:#493326',-.552,0,-.971,.631,1.02,.746);
  box(top,-.552,1.02,-.971,.692,.045,.78);

  // Real apertures through the plaster screen, including the deep soffits and curved reveals.
  const straw = (x,y,z,u,h,d,k) => {
    const p = (t,s) => [x+u*t,y+h*t+.125*sin(PI*t)-d*s,z+d*t+h*s];
    for(let i=0;i<8;i++) {
      const t=i/8, v=t+.125, w=.016+.106*sin(t*PI);
      for(const q of [-1,1]) quad(fibre[(k+q+1)%5],p(t,0),p(v,0),p(v+.066+.032*sin(3*i+k),q*w),p(t+.045,q*w*.62));
    }
  };
  let edge=-.11;
  for(let i=0;i<7;i++){
    const oval=i%2, z=-1.98-i*1.63, r=oval ? .374 : .56, y=oval?2.015:2.56, h=oval ? .55 : .433;
    box(lime,-.13,.92,(edge+z+r)/2,.18,2.44,edge-z-r);
    edge=z-r;
    for(const s of oval?[1,-1]:[1]) for(let j=0;j<16;j++){
      const p = (a,x,cap) => [x,cap??y+s*h*sin(PI*a/16),z+r*cos(PI*a/16)];
      const end = s>0?3.36:.92;
      for(const x of [-.22,-.04]) quad(lime,p(j,x),p(j+1,x),p(j+1,x,end),p(j,x,end));
      quad(reveal,p(j,-.22),p(j,-.04),p(j+1,-.04),p(j+1,-.22));
    }
    if(!oval) {
      const v=z-.279;
      b.lathe(buff,-.073,v,.926,[[.134,0],[.16,.026],[.163,.495],[.148,.506],[.143,.45],[0,.444]],16);
      for(let j=0;j<11;j++) straw(-.073,1.37,v,-.36-.21*sin(4*j),.51+.17*sin(2*j),.37*cos(j*1.4)-.12,j);
      continue;
    }
    for(let j=-7;j<=7;j++) straw(-.247,2.602,z,-.038,.435-.008*j*j,.084*j,j+7);
    // Circular straw-framed mirror, fan, star weave, openwork and pinwheel trays.
    for(const [a,c,R,style] of [[-.66,1.666,.202,0],[0,2.586,.216,1],[.694,2.641,.16,2],[.688,2.277,.149,3],[.514,1.998,.116,4],[.773,1.803,.165,5]]) {
      const p=(t,k=1,x=-.269)=>[x,c+R*k*sin(t),z+a+R*k*cos(t)];
      const face=['metal:#92a49b','#cc9c6a','#49342b','#a79177','#a27453','#b27951'][style];
      const n = style===1?10:20;
      if(!style) {
        for(const d of [-.38,.38]) line(bronze,p(PI/2+d,.98),p(PI/2,1.4,-.23),.004);
        quad('#cbd1bc',p(1.4,.58,-.274),p(1.71,.58,-.274),p(3.92,.58,-.274),p(4.21,.58,-.274));
      }
      for(let j=0;j<n;j++) {
        const t=tau*j/20, v=t+tau/20;
        if(j%2===0) quad(face,p(0,0),p(t),p(v),p(v+tau/20));
        quad(bronze,p(t),p(v),p(v,.983,-.224),p(t,.983,-.224));
        quad(fibre[j%3],p(t,1,-.275),p(v,1,-.275),p(v,.926,-.275),p(t,.926,-.275));
        if(!style) {
          quad('#927154',p(t,.61,-.275),p(v,.61,-.275),p(v,1.07,-.275),p(t,1.07,-.275));
          for(let k=0;k<3;k++) quad(fibre[(j+k)%5],p(t+.1*k,.71,-.28),p(t+.1*k+.098,.72,-.28),p(t+.14+.1*k,1.15+.09*sin(j*9+k),-.28),p(t+.1*k,1.01,-.28));
        } else if(style===1||style===4||style===5) {
          const s=style===4 ? .94 : .32;
          quad(j%2?'#e4c29b':'#976443',p(t,.89,-.276),p(v,.89,-.276),p(v+s,.43,-.276),p(t+s,.43,-.276));
        }
      }
      if(style===2||style===3) for(let u=-2;u<=2;u++) for(let v=-2;v<=2;v++) if(u*u+v*v<=4){
        const q=(t,k)=>[-.277,c+R*(.379*u+k*sin(t)),z+a+R*(.379*v+k*cos(t))];
        for(let l=0;l<3;l++) {
          const t=l*PI/3;
          quad('#e2c29f',q(t,.16),q(t+.43,.12),q(t+PI,.16),q(t+PI+.43,.12));
        }
      }
    }
  }
  box(lime,-.13,.92,-13.47,.18,2.44,2.3);
  box(lime,-.13,0,-.655,.18,.92,1.09);

  // Long seat with separate cream dividers. Tubular wire chairs turn slightly in towards each table.
  box('wood:#cec1ae',-.522,.25,-6.84,.566,.104,10.5);
  box('wood:#4d4137',-.47,.004,-6.84,.44,.246,10.49);
  for(const z of tables) {
    box(ash,-.525,.358,z,.587,.113,1.704);
    box(ash,-.289,.495,z,.129,.421,1.718);
    box(flax,-.58,.36,z+.875,.57,.522,.19);
    for(const a of [-.54,0,.54]) box('fabric:#5a5355',-.355,.531,z+a,.006,.353,.011);
    b.lathe(iron,-1.13,z,.006,[[.237,0],[.231,.029],[.092,.056],[.052,.085],[.052,.69],[.204,.71]],12);
    b.disc(top,-1.13,z,.708,.331,.331,.044,20);
    const theta=.535+.21*sin(7*z), s=sin(theta), c=cos(theta);
    const p=(u,v,h)=>[-1.60+c*u+s*v,h,z+.23+c*v-s*u];
    b.disc(iron,-1.6,z+.23,.377,.215,.215,.031,12);
    b.disc(flax,-1.6,z+.23,.407,.22,.22,.066,14);
    for(const a of [-1,1]) for(const d of [-1,1]) line(iron,p(a*.184,d*.183,.007),p(a*.138,d*.126,.397),.014);
    const wire=(v,t)=>p(-.168-.088*t,v*(1.03-.09*t),.41+t*.44-.035*v*v);
    for(let i=-5;i<=5;i++) line(coal,wire(i*.048,0),wire(i*.048,1),i%5===0 ? .009 : .004);
    for(let i=0;i<5;i++) line(coal,wire(-.24,i/4),wire(.24,i/4),i===4 ? .009 : .005);
    for(const u of [-.16,-.121]) quad(flax,p(u,-.19,.485),p(u,.19,.485),p(u-.064,.18,.767),p(u-.064,-.18,.767));
    for(const d of [-1,1]) quad(flax,p(-.16,d*.19,.485),p(-.121,d*.19,.485),p(-.185,d*.18,.767),p(-.224,d*.18,.767));
    quad(flax,p(-.224,-.18,.767),p(-.224,.18,.767),p(-.185,.18,.767),p(-.185,-.18,.767));
  }
  box(flax,-.58,.36,-12.044,.57,.522,.19);
  for(const z of [-2.42,-7.67]) {
    box('wood:#905d41',-1.08,.753,z,.204,.014,.14);
    box('#e4d7bb',-1.08,.767,z,.192,.005,.129);
    for(let i=0;i<5;i++) box('#8d7e6a',-1.075,.772,z-.048+i*.021,.134,.001,.004);
    b.lathe('glass:#96d6dd',-1.26,z-.135,.753,[[.031,0],[.034,.112],[.018,.143],[.018,.161]],9);
    b.lathe('#89b8ca',-1.26,z-.135,.793,[[.034,0],[.035,.045]],9);
    b.disc('#2682ae',-1.26,z-.135,.912,.019,.019,.017,9);
  }

  // Loose raffia skirts in two colours, with an inner light and a binding halfway up.
  for(const [x,z,y,dark] of [[-1.32,-3.61,2.12,0],[-1.84,-5.62,2.032,1],[-1.24,-7.11,2.175,0],[-1.88,-9.41,2.061,1],[-1.43,-11.91,2.124,0]]) {
    const r=dark ? .184 : .09, R=dark ? .223 : .236, m=(r+R)/2, strands=dark?51:60;
    line(iron,[x,y+.412,z],[x,3.36,z],.007);
    b.lathe(dark?'glow:#ffa557':'glow:#ffdf91',x,z,y+.108,[[0,0],[.094,.037],[.09,.225],[.049,.276],[0,.28]],10);
    b.lathe(bronze,x,z,y,[[m,.208],[m+.004,.224]],16);
    b.disc(iron,x,z,y+.43,r,r,.018,14);
    for(let i=0;i<strands;i++) {
      const p=(j,k,h)=>[x+k*cos(tau*j/strands),y+h,z+k*sin(tau*j/strands)];
      const col=dark?['#65442e','#8b5a35','#b88352'][i%3]:['#aa652e','#dda355','#ffd180','glow:#fbb653'][i%4];
      const w=dark ? .96 : .71, l=.027*cos(37*i);
      quad(col,p(i,r,.44),p(i+w,r,.44),p(i+w+.14,m,.215),p(i+.14,m,.215));
      quad(col,p(i+.14,m,.215),p(i+w+.14,m,.215),p(i+w,R,l+.018),p(i,R,l-.009));
      quad(col,p(i,R-.015,.105),p(i+.31,R-.015,.105),p(i+.41,R+.011,l-.036),p(i+.29,R+.012,l-.025));
    }
  }

  // Amber glimpses of the higher brick room through the screen.
  for(const z of [-3.61,-6.87,-10.13,-13.1]) {
    box('fabric:#957861',3.09,1.22,z,.79,.153,2.86);
    box('fabric:#ad9072',3.325,1.374,z,.26,.45,2.791);
    box(top,2.297,1.619,z,.863,.059,1.354);
    for(const a of [-.56,.56]) for(const x of [1.971,2.645]) box(iron,x,.92,z+a,.036,.699,.036);
    box(coal,3.43,1.777,z,.171,1.46,1.38);
    box('glow:#bc773e',3.339,1.86,z,.018,1.28,1.214);
    for(const a of [-1,1]) for(const d of [-1,0,1]) {
      const p=(t)=>[3.32,2.5+.64*t,z+.607*(t*a+d)];
      line(coal,p(Math.max(-1,-1-a*d)),p(Math.min(1,1-a*d)),.017);
    }
    box(iron,3.316,1.85,z,.055,1.304,.063);
    box(iron,3.314,2.48,z,.055,.049,1.252);
    b.lathe('glow:#ffca80',3.28,z+1.505,1.992,[[.012,0],[.065,.038],[.041,.19],[.012,.23]],9);
    line(iron,[3.28,2.21,z+1.505],[3.52,2.21,z+1.505],.014);
  }

  // At the light end: a palm in a grey drum and the small white bust on its dark stand.
  box(lime,-1.737,2.548,-12.504,2.992,.802,.272);
  box('glow:#fce5b7',-1.785,.58,-14.593,2.105,1.857,.031);
  for(let i=0;i<6;i++) box('#eadcc4',-2.95+i*.46,2.48,-13.637,.113,.553,1.94);
  for(let i=0;i<6;i++) {
    const p=t=>[-3.22+.43*t,2.606+.027*(t-2)**2,-12.26];
    line(iron,p(i),p(i+1),.115);
  }
  b.lathe('metal:#62736f',-2.68,-13.96,.004,[[.204,0],[.205,.45],[.219,.453],[.219,.491],[0,.49]],12);
  line(bronze,[-2.68,.481,-13.96],[-2.67,1.572,-13.95],.044);
  for(let i=0;i<24;i++) {
    const p=(r,y,w=0)=>[-2.68+cos(i*7)*r+sin(i*7)*w,y,-13.96+sin(i*7)*r-cos(i*7)*w];
    quad(i%2?'#55602c':'#81834a',p(0,1.5),p(.21,1.74,.061),p(.41,1.48+.418*sin(i)),p(.214,1.68,-.06));
  }
  b.lathe(iron,-.79,-13.44,0,[[.293,0],[.293,.085],[.239,.121],[.233,.892],[.294,.94],[.288,1.006],[0,1.006]],12);
  b.lathe(lime,-.79,-13.44,1.006,[[.14,0],[.194,.056],[.167,.106],[.063,.16],[.056,.224]],10,.63);
  b.ball(buff,-.79,1.307,-13.44,.084,.137,.107,8);
  box('stone:#765841',-3.49,-.072,-7.413,.414,.115,14.745);
  for(let i=0;i<23;i++) {
    const z=-1.108-.559*i, h=.8+.688*cos(13*i);
    line('wood:#6a5a31',[-3.493,.03,z],[-3.467,h,z-.195],.014);
    for(let j=0;j<7;j++){
      const y=h-.086*j, s=j%2?1:-1;
      if(y>.115) quad(['#50602e','#63713a','#89904f'][j%3],[-3.473,y,z-.18],[-3.59,y+.044,z-.18+.109*s],[-3.395,y+.133,z-.18+.29*s],[-3.373,y-.048,z-.18+.123*s]);
    }
  }
}
