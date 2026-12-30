export const section = {
  title: 'Stepped stone balcony at the escalator landing',
  fa: 'سنگ‌کاری پیشانی بالکن کنار پاگرد پله‌برقی',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/ad5df94202764d52a8a066585ed0e88f-IMG_20220908_114012.jpg', // Balad poi_photo-1171984
    'https://cdn.balad.ir/crowd-images/all/original/3f29070a25c6407ba3bdc6ca982a4d5c-IMG_20220908_114048.jpg', // poi_photo-1171982
    'https://cdn.balad.ir/crowd-images/all/original/29444c138dbd465a856ff6a576515c36-IMG_20220908_115623.jpg'  // poi_photo-1171981
  ],
  observed: 'Four cream panels under a long facing stone project across the end of the steel escalator skirt. The dark edge band and shoe of the glass guard step out with them. A deeper apron has a narrow bottom course over the fluted pier by Serica.',
  estimated: 'Scaled from the glass rail. Panel thickness, stone grain, column profile, landing depth and floor heights are estimates. The upper bay repeats at the edge of the frame; shop depth and the escalator run are cropped.',
  camera: [1.18, 1.65, 3.95], target: [0.19, 3.93, 0]
};

export function draw(b, sign) {
  const ivory = 'stone:#ecdfcd', pearl = 'stone:#f3e8d8', joint = 'stone:#ac957e', coffee = 'stone:#382e2c';
  const chrome = 'metal:#c7c5bc', steel = 'metal:#827b73', bright = 'metal:#edece6', rubber = '#211f22';
  const glass = 'glass:#c5e1df', white = 'plaster:#f5eee4', light = 'glow:#fff9e9';
  const limestone = ['stone:#e4cfb5','stone:#e7d4be','stone:#e4cfb9','stone:#e9d5bd','stone:#e7d2ba'];
  // A cut course with a polished face, fine open joint and four bevels. Turn the same stones round the reveals.
  function course(x, z, y, width, height, count, turn = 0) {
    const step = width / count;
    for (let i = 0; i < count; i++) {
      const tone = limestone[(i*3 + Math.round(100*y)) % limestone.length];
      const p = (u,v,d) => turn ? [x-turn*d, y+v, z+i*step+u] : [x+i*step+u, y+v, z-d];
      const w = step-.005, h = height-.004;
      b.box(tone, ...p(step/2,.002,.020), turn ? .032 : w, h, turn ? w : .032);
      const ring = (a,d) => [p(a,a,d),p(step-a,a,d),p(step-a,height-a,d),p(a,height-a,d)];
      const rim = ring(.0025,.004), face = ring(.007,0);
      b.quad(tone,...face);
      for (let j=0; j<4; j++) b.quad(j===2 ? pearl : tone, rim[j],rim[(j+1)%4],face[(j+1)%4],face[j]);
    }
  }
  // The wide, deep beam steps back a whole escalator width on the left.
  for (const y of [0,5.2]) {
    for (const [x,w,z,d] of [[-2,18,-1.7,5.5],[3.5,7,-.08,1.62]]) {
      b.box(joint,x,y+3.23,z-d/2-.022,w,1.86,d);
      b.box(white,x,y+3.2,z-d/2-.024,w,.042,d);
      b.box(coffee,x,y+5.09,z-d/2,w,.11,d);
      b.box(ivory,x,y+3.194,z-.027,w,.146,.08);
      if (y===0) {
        course(x-w/2,z,3.34,w,.42,w);
        course(x-w/2,z,3.76,w,.94,2*w);
        course(x-w/2,z,4.7,w,.39,Math.ceil(w/2));
      } else course(x-w/2,z,8.54,w,1.75,w);
    }
    b.box('stone:#d8bfa3',-.012,3.2+y,-.9,.024,1.89,1.6);
  }
  course(-.035,-1.7,3.34,1.62,.42,2,-1);
  course(-.035,-1.7,3.76,1.62,.94,3,-1);
  b.box('stone:#cbb395',.48,4.083,-.078,.96,.073,.012);
  // Cantilevered nib with stone returns and recessed dark bed above the stainless trim.
  b.box('stone:#856d56',0,4.135,.038,1.91,.955,.294);
  b.box('stone:#cbb092',0,4.145,.05,1.943,.03,.312);
  course(-.96,.21,4.15,1.92,.55,4);
  course(-.96,.21,4.7,1.92,.39,1);
  for (const s of [-1,1]) {
    course(.969*s,-.08,4.15,.29,.55,1,s);
    course(.969*s,-.08,4.7,.29,.39,1,s);
  }
  b.box(coffee,0,5.09,.064,1.96,.11,.31);
  b.box('stone:#b89776',0,4.102,.058,1.90,.033,.245);

  // Square shafts: scooped channels separated by narrow flat fillets, with stepped, splayed heads.
  function pier(x,z,y) {
    const profile = [[0,.398],[.092,.398],[.092,.385],[.11,.385],[.133,.352],[.15,.352],[.168,.371],
      [.196,.371],[.216,.34],[.234,.34],[.234,.32],[3.025,.32],[3.025,.332],[3.042,.332],
      [3.05,.347],[3.068,.347],[3.08,.365],[3.1,.365],[3.155,.414],[3.17,.414],[3.17,.425],[3.2,.425]];
    for (let side=0;side<4;side++) {
      const c = [1,0,-1,0][side], s = [0,1,0,-1][side];
      const p = (u,v,r) => [x+c*u+s*r,y+v,z+c*r-s*u];
      for (let i=1;i<profile.length;i++) {
        if (i===11) continue;
        const [v,r] = profile[i-1], [t,h] = profile[i];
        b.quad(i===1 ? coffee : r<h ? 'stone:#d1bca4' : pearl,p(-r,v,r),p(r,v,r),p(h,t,h),p(-h,t,h));
      }
      for (let i=0;i<12;i++) {
        const a = i===0 ? -.32 : -.3 + .05*i, end = i===11 ? .32 : -.25 + .05*i;
        const start = -.295 + .05*i;
        const rib = [[a,.32],[start,.32],[start+.009,.311],[start+.02,.308],[start+.031,.311],[start+.04,.32],[end,.32]];
        for (let j=1;j<rib.length;j++) {
          const [u,r] = rib[j-1], [v,t] = rib[j];
          b.quad(j===2 ? 'stone:#d5c3b0' : ivory,p(u,.234,r),p(v,.234,t),p(v,3.025,t),p(u,3.025,r));
        }
      }
    }
  }
  for (const y of [0,5.2,10.4]) for (const x of [-.49,-5.85]) pier(x,-2.11,y);
  // Glass on aluminium shoes; the tubular top rail is carried clear of the glass on button brackets.
  function guard(x,z,dx,dz,n) {
    const len = Math.hypot(dx,dz), u=dx/len, v=dz/len;
    const p = (a,h,d=0) => [x+u*a-v*d,5.2+h,z+v*a+u*d];
    b.box(chrome,...p(len/2,0),Math.abs(dx)||.08,.105,Math.abs(dz)||.08);
    b.box(bright,...p(len/2,.096),Math.abs(dx)||.085,.014,Math.abs(dz)||.085);
    b.rod(chrome,p(0,1.111,.044),p(len,1.111,.044),.028,.028,12);
    b.rod(bright,p(0,1.119,.07),p(len,1.119,.07),.004,.004,5);
    for (let j=0;j<n;j++) {
      const l = len*j/n+.005, r = len*(j+1)/n-.005;
      b.quad(glass,p(l,.11),p(r,.11),p(r,1.047),p(l,1.047));
      b.rod(chrome,p(l,1.048),p(r,1.048),.011,.011,6);
      for (const a of [l,r]) {
        b.rod('#84aaa3',p(a,.11),p(a,1.046),.006,.006,5);
        if (len<.5) continue;
        const t = a===l ? a+.113 : a-.113;
        b.rod(steel,p(t,1.005,-.015),p(t,1.005,.014),.024,.024,9);
        b.rod(bright,p(t,1.005,.015),p(t,1.005,.044),.012,.012,6);
        b.rod(chrome,p(t,.995,.044),p(t,1.094,.044),.01,.01,6);
      }
    }
  }
  guard(-.9,.154,1.8,0,1);
  guard(-.9,-.127,0,.281,1);
  guard(.9,.154,0,-.281,1);
  guard(.9,-.127,6.1,0,4);
  for (const s of [-1,1]) b.rod(chrome,[.9*s,6.311,.198],[.944*s,6.311,.154],.028,.028,10);
  b.rod(chrome,[.944,6.311,-.127],[.9,6.311,-.083],.028,.028,10);

  // Short cut through the escalator. The handrail sweeps level and curls back into the skirt.
  const deck = x => 5.2 + Math.max(0,-x-2.22)*.55;
  for (const [a,c] of [[-10,-2.22],[-2.22,0]]) {
    b.quad(steel,[a,deck(a)-1.21,-1.69],[c,deck(c)-1.21,-1.69],[c,deck(c)-1.21,-.062],[a,deck(a)-1.21,-.062]);
    b.quad(rubber,[a,deck(a)-.01,-1.69],[c,deck(c)-.01,-1.69],[c,deck(c)-.01,-.062],[a,deck(a)-.01,-.062]);
    for (const z of [-1.69,-.062]) {
      for (const [key,h,k] of [[bright,-1.21,-1.15],[chrome,-1.15,-.03],[steel,-.03,.115]]) {
        b.quad(key,[a,deck(a)+h,z],[c,deck(c)+h,z],[c,deck(c)+k,z],[a,deck(a)+k,z]);
      }
    }
  }
  for (let i=-5;i<21;i++) {
    const x=-2.22-i*.37, y=deck(x-.37);
    b.box('#48484b',x-.185,y-.21,-.87,.369,.214,1.18);
    b.box('#d0a035',x-.016,y+.004,-.87,.028,.004,1.17);
  }
  b.box(steel,-1.11,5.192,-.87,2.22,.01,1.22);
  for (const z of [-1.55,-.19]) {
    const belt = [[-10,deck(-10)+.91],[-2.57,6.303],[-2.32,6.18],[-2.08,6.12],[-1.85,6.11]];
    for (let j=0;j<=17;j++) belt.push([-.68+.395*Math.sin(j*Math.PI/17),5.715+.395*Math.cos(j*Math.PI/17)]);
    for (let i=1;i<belt.length;i++) {
      const [x,y] = belt[i-1], [u,v] = belt[i];
      const inner = (a,h) => i<=5 ? [a,h-.048,z] : [a-(a+.68)*.12,h-(h-5.715)*.12,z];
      b.rod(rubber,[x,y,z],[u,v,z],.033,.033,7);
      b.rod(light,inner(x,y),inner(u,v),.013,.013,6);
      if (i<=5) b.quad(glass,[x,y,z],[u,v,z],[u,deck(u)+.045,z],[x,deck(x)+.045,z]);
      else if (i<=13) b.quad(glass,[x,y,z],[u,v,z],[u,11.43-v,z],[x,11.43-y,z]);
    }
    b.box(steel,-1.16,5.19,z,2.14,.16,.17);
  }
  // Wavering lines of light in the polished steel, confined to the flat end panel.
  for (let j=0;j<7;j++) {
    const pt = (i,h) => [-2.215+i*.123,4.12+.128*j+.028*Math.sin(i*.7+j)+.046*Math.sin(i*.45)+h,-.06];
    for (let i=0;i<18;i++) b.quad(j%3 ? bright : 'metal:#b0a290',pt(i,0),pt(i+1,0),pt(i+1,.014),pt(i,.014));
  }
  // Coffered ceiling bays, downlights and paired grille blades.
  for (const h of [3.2,8.4]) {
    for (const [x,z] of [[-7.5,-3.56],[-3.4,-3.56],[.7,-3.56],[4.8,-3.56],[2.5,-.87]]) {
      const d = z===-.87 ? 1.13 : 2.54;
      b.box('plaster:#e7dfd4',x,h-.006,z,3.81,.008,d);
      for (const s of [-1,1]) {
        b.box(white,x+1.9*s,h-.05,z,.063,.05,d+.06);
        b.box(white,x,h-.05,z+s*d/2,3.78,.05,.063);
        for (const t of [-1,1]) {
          b.disc(chrome,x+s*1.14,z+t*d*.28,h-.021,.096,.096,.016,10);
          b.disc(light,x+s*1.14,z+t*d*.28,h-.025,.082,.082,.008,10);
        }
      }
      b.box('#6e6960',x,h-.012,z,.48,.008,.37);
      for (let i=-4;i<=4;i++) b.box(chrome,x+i*.052,h-.027,z,.029,.016,.37);
    }
    // Narrow end-on view of the suspended direction board seen beyond the pier.
    b.box('metal:#2e3037',.38,h-.53,-3.61,.062,.27,1.56);
    for (const s of [-1,1]) {
      const z=-3.61+.56*s;
      b.rod(steel,[.38,h-.26,z],[.38,h,z],.007,.007,5);
    }
    for (let i=-1;i<=1;i++) b.box('metal:#bfae84',.413,h-.506,-3.61+i*.39,.008,.222,.012);
  }
  // Back of the lower arcade, beyond the column.
  b.box(ivory,-2,-.22,-4.45,18,.22,5.5);
  b.box(ivory,3.5,-.22,-.89,7,.22,1.62);
  b.box(ivory,-2,0,-7.08,18,13.6,.22);
  for (const x of [-10.94,6.94]) b.box(ivory,x,0,-4.42,.12,13.6,5.4);
  b.box(ivory,-10.94,8.35,-.65,.12,7.21,2.14);
  b.box(white,-2,13.6,-4.45,18,.24,5.5);
  b.box(ivory,-2,13.6,-1.72,18,1.96,.14);
  for (const h of [5.2,10.4]) {
    b.box(bright,-5.5,h,-1.75,11,.11,.08);
    b.rod(chrome,[-11,h+1.11,-1.75],[0,h+1.11,-1.75],.028,.028,10);
    for (let i=0;i<8;i++) b.box(glass,-10.31+i*1.375,h+.11,-1.75,1.364,.96,.012);
  }
  b.box('wood:#957859',-1.9,.18,-6.84,4.6,2.05,.25);
  const cloth = ['#d07a35','#994367','#f9d991','#e1b5b5','#71364e','#445650','#fcf0d7'];
  for (let i=0;i<10;i++) {
    b.box(ivory,-1.9,.21+i*.186,-6.57,4.6,.03,.41);
    for (let j=0;j<11;j++) b.box('fabric:'+cloth[(i*3+j*j+j*i)%7],-3.98+j*.417,.24+i*.186,-6.55,.37,.09,.33);
  }
  for (const x of [-4.46,.66]) pier(x,-5.75,0);
  b.box(glass,-1.9,.15,-5.59,4.4,2.23,.018);
  b.box(coffee,-1.9,0,-5.59,4.4,.12,.19);
  b.box(bright,-1.9,.12,-5.59,4.4,.035,.16);
  b.box(light,-1.9,2.08,-6.51,4.56,.38,.22);
  b.box(pearl,-1.9,2.4,-5.63,4.53,.8,.42);
  b.box('#201f20',-1.9,2.53,-5.4,4.35,.49,.047);
  sign(-3.01,2.775,-5.371,1.22,.42,'','Serica','transparent','#d3ac69');
}
