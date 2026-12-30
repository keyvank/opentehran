export const section = {
  title: 'Food Market · suspended fern and vine trough',
  fa: 'فوودمارکت آواپلت · باغچهٔ آویز سرخس و پیچک',
  photos: [
    'https://avaplatt.com/wp-content/uploads/2022/07/DSC04380-1-copy-1.jpg',
    'https://avaplatt.com/wp-content/uploads/2024/09/DSC04385-1-copy-1.jpg',
    'https://avaplatt.com/wp-content/uploads/2022/07/DSC04357-1.jpg'
  ],
  observed: 'Above the communal table, pale feathered fronds alternate with darker trailing leaves. The raised black trough sits over a timber board in bolted steel rails. Fine hangers rise between raking concrete piers, in front of the market’s woven timber vault.',
  estimated: 'One bay, scaled from the 55.1 marking and table height. Hanger fittings, planting depth, leaf forms and spacing are inferred. The vault and stocked aisles behind it are shortened.',
  camera: [-.54, 1.66, 2.65], target: [0, 2.79, 0]
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math, sides = [-1, 1];
  let seed = 167;
  const rand = () => (seed = seed * 48271 % 2147483647) / 2147483647;
  const iron = 'metal:#353534', zinc = 'metal:#aaa597', dark = 'metal:#242527', glow = 'glow:#ffebbe';
  const oak = 'wood:#ab734b', pier = 'concrete:#c2bfb6';
  const box = (...args) => b.box(...args);
  // Flat-edged ribs with a deep return; the rear lattice folds away from the table.
  function rib(key, [x,y,z], [X,Y,Z], w, depth) {
    const r = .5*w/Math.hypot(X-x,Y-y), a = (Y-y)*r, h = (x-X)*r;
    const f = [[x+a,y+h,z],[X+a,Y+h,Z],[X-a,Y-h,Z],[x-a,y-h,z]];
    const g = f.map(([u,v,t]) => [u,v,t-depth]);
    b.quad(key,...f); b.quad(key,...g);
    for (let i=0;i<4;i++) b.quad(key,f[i],f[(i+1)%4],g[(i+1)%4],g[i]);
  }
  box('stone:#b0a599',0,-.12,-.55,9,.12,8.5);
  box('concrete:#716658',0,4.1,-.55,9,.2,8.5);
  box('concrete:#655446',0,0,-4.73,9,4.1,.14);
  for (const s of sides) {
    rib(pier,[s*.39,-.13,1.06],[s*2.39,4.22,1.06],.551,.54);
    for (const y of [1.01,2.38,3.75]) {
      const x = s*(.45+.46*y);
      rib('concrete:#a39f95',[x-.249,y+s*.115,1.061],[x+.249,y-s*.115,1.061],.007,.005);
    }
    b.floor('stone:#80796e',s*.45,.79,.69,.62,.003);
  }
  sign(1.057,1.32,1.064,.49,.108,'','← 55.1 →','transparent','#faf9ef',0);
  const node = (i,j) => [i*.61-.085*j+.32*sin(i*.55)*sin(j*.37), j*(.36+.023*cos(i*.7)),
    -1.84-.18*cos(i*.52)-.076*Math.max(0,j-5)**2];
  for (let i=-7;i<=8;i++) for (let j=0;j<9;j++) {
    rib(i%3 ? oak : 'wood:#95603c',node(i,j),node(i,j+1),.072,.26);
    if (i<8) rib('wood:#c08a5e',node(i,j),node(i+1,j+1),.064,.23);
  }
  // Small glimpses of the illuminated market shelves through the screen.
  box(dark,0,0,-4.39,8.6,2.17,.54);
  const packs = ['#d3a238','#923d26','#77713c','#bec3bb','#b36537','#273928','#d7b977'];
  for (let j=0;j<6;j++) {
    const y = .09+.343*j;
    box(iron,0,y,-4.1,8.56,.05,.22);
    for (let i=0;i<62;i++) {
      const x = i*.137-4.24, h = y+.21+rand()*.11;
      b.quad(packs[Math.floor(rand()*7)],[x,y,-4.04],[x+.122,y,-4.04],[x+.122,h,-4.04],[x,h,-4.04]);
      b.quad('#e2d2b2',[x,y+.12,-4.038],[x+.122,y+.12,-4.038],[x+.122,y+.16,-4.038],[x,y+.16,-4.038]);
    }
  }
  for (let x=-4.25;x<4.3;x+=1.7) box(oak,x,0,-4.02,.055,2.21,.17);
  box(glow,0,2.155,-4.07,8.5,.025,.11);
  box('wood:#c58d58',0,.717,-.41,2.94,.054,.78);
  b.floor('stone:#938774',0,-.42,2.92,1.39,.002);
  for (const s of sides) {
    for (const z of [-.7,-.11]) box(dark,s*1.23,0,z,.075,.717,.075);
    box(iron,s*1.23,.656,-.41,.075,.061,.67);
  }
  for (const x of [-1,0,1]) {
    box(dark,x,.429,-1.05,.43,.045,.41);
    for (const s of sides) {
      for (const z of [-1.22,-.88]) b.rod(dark,[x+s*.21,0,z],[x+s*.16,.45,z],.011,.016,5);
      b.rod(dark,[x+s*.17,.46,-1.22],[x+s*.21,.86,-1.3],.014);
    }
    box(dark,x,.64,-1.292,.46,.23,.041);
  }
  // Duct seams, louvres and the pool of warm track light over the fern crowns.
  box('metal:#625c52',0,3.74,-.69,8.9,.35,.46);
  for (let x=-4;x<=4;x++) box(iron,x,3.73,-.69,.035,.37,.48);
  box(dark,.5,3.8,-.45,.78,.23,.025);
  for (let j=0;j<8;j++) box(zinc,.5,3.81+.028*j,-.433,.76,.006,.02);
  box(dark,0,4.025,.62,4.3,.075,.049);
  for (const x of [-1.5,.27,1.49]) {
    b.rod(iron,[x,4.05,.62],[x,3.88,.55],.058,.064,12);
    b.rod(glow,[x,3.88,.55],[x,3.872,.546],.052,.052,12);
  }
  // Oak undershelf in two steel angles; threaded ties and hanger sockets.
  box('wood:#c18c5a',0,2.621,0,3.23,.069,.407);
  for (const s of sides) {
    box(iron,0,2.648,s*.277,3.36,.055,.022);
    box('metal:#585048',0,2.697,s*.277,3.36,.009,.043);
    for (const x of [-1.28,1.28]) {
      const z = s*.275;
      b.rod(zinc,[x,2.697,z],[x,4.1,z],.005);
      b.disc(iron,x,z,4.067,.038,.038,.033,10);
      b.lathe(zinc,x,z,2.702,[[.031,0],[.031,.011],[.013,.018],[.013,.078],[.007,.085]],8);
    }
  }
  for (let i=-2;i<=2;i++) {
    const x = .645*i;
    b.rod(iron,[x,2.646,-.29],[x,2.646,.29],.011);
    for (const s of sides) {
      b.rod(zinc,[x,2.656,s*.285],[x,2.656,s*.306],.022,.019,6);
      box(iron,x,2.69,s*.155,.025,.155,.026);
    }
  }
  box('metal:#363a37',0,2.83,0,3.22,.164,.366);
  box(dark,0,2.976,0,3.25,.025,.39);
  b.floor('#292619',0,0,3.212,.357,3.003);

  // Fold each broad leaf along its centre vein, rolling the two shoulders separately.
  const green = ['#173423','#215034','#33603a','#497439','#668c40','#83a747','#adc453'];
  function leaf(x,y,z,a,pitch,len,tone) {
    const c=cos(a), s=sin(a), h=cos(pitch), v=sin(pitch), roll=rand()*.55-.275;
    const point = (t,w,k) => {
      k += roll*w;
      const run = t*h-k*v;
      return [x+len*(s*run+c*w),y+len*(t*v+k*h),z+len*(c*run-s*w)];
    };
    const root=[x,y,z], mid=point(.36,0,.2), tip=point(1,0,-.04);
    for (const side of sides) {
      const w = side*(.29+rand()*.12), rim=point(.32,w,.052);
      const key = green[tone+(side>0?1:0)];
      b.quad(key,root,point(-.018,w*.6,-.018),rim,mid);
      b.quad(key,mid,rim,point(.64,w*.63,.027),tip);
    }
  }
  for (let i=0;i<20;i++) for (const side of sides) {
    const x = -.151*10+.157*i+rand()*.046, z = side*(.063+rand()*.069);
    for (let j=0;j<12;j++) leaf(x,3.002,z,j*2.4+rand(),rand()*1.7-.41,
      .127+rand()*.132,Math.floor(rand()*4)+(j%3===0?2:0));
  }
  // Paired curtains of ivy climbing over the lip and falling past the outer rail.
  for (const x of [-1.49,-1.05,-.76,-.38,.05,.64,1.13,1.55]) for (let i=0;i<3;i++) {
    const side = i===2?-1:1, phase=rand()*6.28, n=7+Math.floor(rand()*8);
    let p=[x,3.018,side*.13];
    for (let j=0;j<n;j++) {
      const q = [x+.06*cos(j*.57+phase),3.117-.062*j,side*(.21+Math.min(.139,j*.029)+.025*sin(phase+j))];
      b.rod('#495730',p,q,.0036,.003,3);
      leaf(...q,(side<0?PI:0)+(j%2?1:-1)*(.5+rand()),-.24-.84*rand(),.098+rand()*.064,Math.floor(rand()*4));
      p=q;
    }
  }
  // Arching fronds: each tapered pair of pinnae follows the bend of the rachis.
  for (const x of [-1.34,.27,1.43]) for (let i=0;i<11;i++) {
    const a=i*2.4, c=cos(a), s=sin(a), fall=.15+.28*rand(), reach=.22+.14*rand();
    const stem = (t,w=0,lift=0) => {
      const d = reach*sin(t*1.68);
      return [x+s*d+c*w,3.01+.245*sin(PI*t)-fall*t*t+lift,.092+c*d-s*w];
    };
    for (let j=0;j<17;j++) {
      const t=j/17, u=(j+1)/17, width=.046*sin(PI*(.1+.89*t))+.006;
      b.quad('#798d36',stem(t,-.002),stem(t,.002),stem(u,.002),stem(u,-.002));
      for (const side of sides) {
        const w = width*side, key=green[2+Math.floor(rand()*3)+(j<8?2:0)];
        b.quad(key,stem(t),stem(t+.009,w*.65,.006),stem(u,w,-.009),stem(t+.049,w*.42,.002));
      }
    }
  }
}
