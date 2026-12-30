export const section = {
  title: 'Jomhouri–Hafez corner · the Gplus windows',
  fa: 'نبش جمهوری و حافظ · ویترین جی‌پلاس',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/10a3bb1b49014bf6a16a239c60255718-1MyZuCOW2WCTLz.jpg', // Balad poi_photo-832725
    'https://cdn.balad.ir/crowd-images/all/original/a9e6084524704564a03fbe80d7eedb8c-1MyZuCOW2WCTLz.jpg', // poi_photo-832720
    'https://cdn.balad.ir/crowd-images/all/original/61310ff2007c40b887dcb3594e207c7f-1MyZuCOW2WCTLz.jpg', // poi_photo-832717
    'https://cdn.balad.ir/crowd-images/all/original/9d7f3e780da74520aaef7796c176211a-1MyZuCOW2WCTLz.jpg', // poi_photo-832703
    'https://cdn.balad.ir/crowd-images/all/original/3c66fcc45b92426f849d387208c97ac2-image_pickere716d7e9-5b3d-4be7-9b7d-2ca6c39b7770.jpg', // poi_photo-3241835
    'https://cdn.balad.ir/crowd-images/all/original/dbdc22b548514abaa794c6f3821b3b24-image_pickera6b67248-e5d1-497e-a271-f9fdaefe7421.jpg', // poi_photo-3118156
    'https://cdn.balad.ir/crowd-images/all/original/e32d9df12d7b43d9868d272969efe364-1MyZuCOW2WCTLz.jpg', // poi_photo-832716
  ],
  observed: 'Three blue Gplus marks below a returning LG VELVET ribbon, cameras under its lip, five bands of mirror glazing and a patterned overhang set askew above the corner. Ribbed paving runs past motorcycle signs and timber planters towards the blue flyover.',
  estimated: 'Street-level cut through the first two screen courses. Bay sizes, screen rotation and bridge clearance are scaled from pedestrians. Simplified lattice, handset artwork and window furnishings; the curbside objects combine several views.',
  camera: [5.5, 1.72, 9.6], target: [-.65, 5, -.8]
};

export function draw(b, sign) {
  const trim = 'metal:#292e30', nickel = 'metal:#a1a5a4', ink = '#121719', glass = 'glass:#658d92';
  const {sin, cos} = Math;
  b.box('stone:#adb2b0', -8, 0, -8, 16, .32, 16);
  b.box('#3d4748', -8, 3.84, -8, 16, 2.22, 16);
  b.box('#283636', -8.13, 6.06, -8.13, 15.74, 5.13, 15.74);
  b.box(trim, -8, 11.19, -8, 16.04, .08, 16.04);
  for (const side of [false, true]) {
    // Measure away from the glass corner down either shop window.
    const p = (u,y,v) => side ? [v,y,-u] : [-u,y,v];
    const block = (k,u,y,v,w,h,d) => b.box(k,...p(u,y,v),side?d:w,h,side?w:d);
    const film = (k,u,y,v,w,h) => b.quad(k,p(u,y,v),p(u+w,y,v),p(u+w,y+h,v),p(u,y+h,v));
    block('#344241', 8,.32,-15.96,16,3.52,.08);
    block(ink,8,0,.01,16,.13,.04);
    block('stone:#6a645f',8,.13,.025,16,.17,.08);
    for (const y of [.30,2.88,3.8,6.04,7.07,8.1,9.13,10.16,11.19]) block(trim,8,y,0,16,.047,.09);
    for (let i=0; i<8; i++) {
      const u = 2*i+1;
      block(trim,u-1,.32,-.035,.051,3.52,.122);
      block(trim,u-1,6.05,-.022,.042,5.15,.095);
      film(glass, u-1,.34,0,2,3.49);
      film(glass, u-1,6.08,0,2,5.12);
      for (let j=0; j<5; j++) film(['#3a5055','#4b6568','#608082','#749193','#829d9d'][j], u-1,6.07+j*1.03,-.08,2,1.03);
      for (const d of [.7,2.6]) if (u>d) {
        const [x,,z] = p(u,0,-d);
        b.disc(trim,x,z,3.78,.11,.11,.06,8);
        b.disc('glow:#fff3dd',x,z,3.765,.074,.074,.02,8);
      }
      if (i%2) {
        block('stone:#808987',u,.32,-3.92,.56,3.52,.56);
        block(trim,u,.34,-2.66,2.75,.65,.55);
        block('#697779',u,.99,-2.66,2.92,.07,.63);
        block(ink,u,1.06,-2.7,.45,.18,.19);
        block(trim,u,1.2,-2.72,1.68,.97,.08);
        film('#1d2d35',u-.8,1.24,-2.67,1.6,.89);
      }
    }
    block(trim,16,.32,0,.06,10.9,.12);
    for (const u of [3.1,9.1,14.2]) {
      block('#455150',u,.32,-.68,2.43,.16,.52);
      block('fabric:#72817f',u,.47,-.7,2.57,.51,.63);
      block('fabric:#576a69',u,.95,-.89,2.55,.37,.22);
    }
    // Silver flashing, inset LED surface and the two small camera mounts.
    block(trim,7.83,3.85,.13,16.34,2.2,.4);
    block(nickel,7.83,5.98,.336,16.34,.073,.03);
    film('#121221',-.33,3.91,.342,16.32,2.06);
    block(trim,.38,3.75,.21,.066,.12,.085);
    block(nickel,.38,3.69,.2,.24,.093,.11);
    block(ink,.52,3.704,.2,.05,.066,.08);
    // Pairs of backs and screens, including the one split by the outer arris.
    const handsets = side ? [.06,4.7,5.56,6.42,12.4,13.26] : [.06,.93,11.05,11.91,12.77,13.63,15.46];
    handsets.forEach((u,i) => {
      const w = i ? .77 : .39, a = u-w/2;
      film(i%3===1 ? 'glow:#76729b' : i%3 ? 'glow:#156d93' : '#413956',a,4.09,.35,w,1.72);
      film('glow:#a5accc',a,4.11,.354,.016,1.68);
      if (i%3) {
        for (let j=0;j<3;j++) b.rod(ink,p(a+.096,5.66-j*.118,.352),p(a+.096,5.66-j*.118,.366),.05-j*.009,.05-j*.009,8);
      } else {
        const colors = ['#336ed3','#39acd5','#f18c34','#d34a2c','#c82c69','#7041bc','#184ccb'];
        const point = (r,j) => p(a+.02+r*(w-.04),4.13+j*.234+(r-.5)*.24*sin(j*Math.PI/7),.358);
        colors.forEach((c,j) => b.quad('glow:'+c,point(0,j),point(1,j),point(1,j+1),point(0,j+1)));
      }
    });
  }
  sign(-6.48,4.93,.36,7.23,1.14,'','LG VELVET','transparent','#d4d7ff');
  for (const x of [-1.25,-7,-13]) {
    b.box('#2e2729',x,2.97,-.056,1.95,.81,.068);
    sign(x,3.38,.025,1.88,.75,'','Gplus','transparent','#57baff');
  }
  b.lathe('stone:#c3c4b8',-.73,-.6,.32,[[.16,0],[.24,.39],[.25,.44],[0,.44]],12);
  for (let i=0;i<30;i++) {
    const x = .27*cos(2.4*i), z = .27*sin(2.4*i), h=1.36+.32*sin(i);
    b.quad(i%2?'#42674a':'#6a8b56',[-.73,.74,-.6],[-.73+x+z*.2,h,-.6+z],[-.73+1.6*x,h-.16,-.6+1.6*z],[-.73+x-z*.2,h-.07,-.6+z]);
  }

  // The cantilever has a separate, rotated plan. Fold selected strips in
  // depth, leaving the backing visible between alternating diagonal ties.
  const corner = (u,v,y) => [-3.65-.978*u+.208*v, y, 3.9-.208*u-.978*v];
  for (const s of [0,1]) {
    const q = (u,y,d=0) => s ? corner(-d,u,y) : corner(u,-d,y);
    const end = s ? 18 : 13.5;
    b.quad('#433f39',q(0,10.43),q(end,10.43),q(end,20.03),q(0,20.03));
    b.quad('#57534b',q(end,10.43),corner(13.5,18,10.43),corner(13.5,18,20.03),q(end,20.03));
    for (let panel=0;panel<end/4.5;panel++) for (let row=0;row<2;row++) {
      const x=panel*4.5, y=10.43+row*4.8;
      const lace = !panel&&!row || !s&&panel===1&&row;
      const horizontal = !lace && (s+panel+row)%3===2;
      const n = lace ? 18 : horizontal ? 42 : 62;
      const step = (horizontal?4.8:4.5)/n, run = horizontal?4.5:4.8;
      for (let j=0;j<n;j++) {
        const f = (a,v,d=.14) => horizontal ? q(x+v,y+(j+a)*step,d) : q(x+(j+a)*step,y+v,d);
        const edge = lace ? .23 : .59;
        b.quad('metal:#d1c5ae',f(0,0),f(edge,0),f(edge,run),f(0,run));
        b.quad('metal:#8c8272',f(edge,0),f(edge,run),f(edge,run,0),f(edge,0,0));
        if (lace) for (let k=0;k<16;k++) {
          const v=k*.3, a=k%2?1:.22, c=1.22-a;
          b.quad('#d6c9b0',f(a,v),f(c,v+.224),f(c,v+.30),f(a,v+.076));
          b.quad('#afa18d',f(.22,v,.085),f(1,v+.09,.085),f(1,v+.14,.085),f(.22,v+.05,.085));
        }
      }
    }
    for (let i=0;i<end;i+=.17) b.quad('#655e50',q(i,10.38),q(i+.07,10.38),q(i+.07,10.38,-(s?13.5:18)),q(i,10.38,-(s?13.5:18)));
  }
  for (const y of [10.43,20.03]) b.quad('#292a28',corner(0,0,y),corner(13.5,0,y),corner(13.5,18,y),corner(0,18,y));

  // Stone apron, raised guidance strip and a flush, framed access cover.
  b.box('concrete:#48484b',-2,-.29,-2,28,.15,28);
  b.box('#504e4b',-4.95,-.14,-4.05,22.5,.131,24.3);
  for (let i=-18;i<7;i++) for (let j=-36;j<18;j++) if (i>=0 || j>=0) {
    const dark = i<0 && j<6 && i<-4 || j<0 && i<2;
    b.floor(dark?'stone:#777574':(i*j)%3?'stone:#a49f97':'stone:#9a9793',i*.9+.45,j*.45+.225,.886,.438,0);
  }
  for (let k=0;k<8;k++) b.box('metal:#918875',2.24+.051*k,0,-5.7,.029,.012,21);
  b.box(trim,2.42,.013,1.68,.78,.014,.85);
  b.box('metal:#75716a',2.42,.027,1.68,.73,.01,.8);
  for (let j=0;j<10;j++) b.floor(nickel,2.42,1.35+.073*j,.62,.021,.039);
  for (const z of [-14,-10,-6,-2]) {
    const x=5.13;
    b.box(trim,x,.06,z,.91,.7,2.9);
    b.box('wood:#886048',x,.16,z,.94,.52,2.94);
    for (const t of [-1,1]) b.box(trim,x,0,z+1.39*t,.98,.79,.084);
    for (let j=0;j<7;j++) b.ball(j%2?'#556039':'#626d3f',x+.12*sin(j*4),.84,z+1.16-j*.39,.43,.33+.1*cos(j+z),.4,6);
    b.box('#242427',4.28,.01,z+.89,.38,.034,.38);
    b.lathe('#b63d2b',4.28,z+.89,.044,[[.147,0],[.049,.56],[0,.56]],9);
    b.lathe('#ede7d7',4.28,z+.89,.39,[[.09,0],[.071,.11]],9);
  }
  b.box('#d9aa36',4.28,.55,-1.11,.08,.28,.08);
  b.box('#f4bd3a',4.28,.74,-1.11,.33,.41,.057);
  b.box('#fff7e2',4.28,.76,-1.076,.295,.37,.02);
  sign(4.28,.81,-1.058,.276,.094,'پارک موتور ممنوع','','transparent','#191919');
  b.rod('#b72e25',[4.28,1,-1.06],[4.28,1,-1.05],.107,.107,16);
  b.rod('#efede4',[4.28,1,-1.05],[4.28,1,-1.04],.083,.083,16);
  b.rod('#af231c',[4.216,1.067,-1.032],[4.344,.933,-1.032],.01);

  // Hafez flyover: exposed stringers, blue fascia, rail panels and draped flags.
  b.box('#23343f',10.38,5.41,-5,4.76,.48,22);
  for (let x=8.2;x<12.5;x+=.78) b.box('metal:#1f3038',x,4.92,-5,.25,.49,22);
  b.box('metal:#1473a0',8,5.57,-5,.14,.42,22);
  for (let j=0;j<5;j++) b.box(nickel,8,6.05+.168*j,-5,.077,.064,22);
  for (let i=0;i<12;i++) {
    const z=6-i*2;
    b.box(nickel,8,5.92,z,.145,.92,.105);
    if (i%2) continue;
    b.rod(nickel,[8.15,5.88,z],[8.15,11.3,z],.05,.022);
    const flag = (u,v) => [8.14-.54*u-.15*sin(v*1.7),11.2-v-.43*u,z+.37*u+.11*sin(v*3+u)];
    for (let k=0;k<12;k++) b.quad(['fabric:#248056','fabric:#eee9d9','fabric:#bb2834'][k>>2],
      flag(0,k/4),flag(1,k/4),flag(1,(k+1)/4),flag(0,(k+1)/4));
  }
  b.rod('metal:#294639',[6,0,-3.6],[6,7.55,-3.6],.117,.067);
  b.rod(nickel,[6,6.78,-3.6],[7.12,7.48,-3.6],.048);
  b.ball(nickel,7.18,7.47,-3.6,.36,.13,.18);
  b.ball('glow:#fee9be',7.23,7.38,-3.6,.24,.06,.133);
}
