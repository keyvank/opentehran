export const section = {
  title: 'Ava Center · Escalator landings under the glass vault',
  fa: 'آوا سنتر؛ پاگردهای پله‌برقی زیر سقف شیشه‌ای',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658399.jpg', // Balad poi_photo-374963, atrium
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658592.jpg', // poi_photo-374967, roof from above
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658559.jpg'  // poi_photo-374966, lift frame
  ],
  observed: 'Two rising runs with black return rails and reflective skirts pass the dark-framed glazed lift. White V braces, projecting glass balconies, blue fashion lightboxes and a strip of crossed white lattice surround the triangulated roof.',
  estimated: 'Storey heights, landing depths, spacing of the runs and curvature of the roof are scaled from the balustrades. The side galleries and parking rim are shortened; display graphics are abstracted and indistinct lettering omitted.',
  camera: [-6.7, 1.65, 12.6], target: [-.58, 5.23, 0]
};

export function draw(b) {
  const white = 'plaster:#f3f0e9', silver = 'metal:#c7c7c0', dark = 'metal:#24272b';
  const glass = 'glass:#92c9bf', light = 'glow:#fff7dd', rubber = '#16161b', H = 4.4;
  const up = ([x,y,z],h) => [x,y+h,z];
  const band = (k,a,c,h) => b.quad(k,a,c,up(c,h),up(a,h));
  const line = (k,a,c,r) => b.rod(k,a,c,r,r,6);
  // Sheared rectangular sections; swap the axes for the returns down the sides.
  function brace(x,z,y,d,side) {
    const p = (i,j,t) => side ? [x+j,y+3.74*t,z+i+d*t] : [x+i+d*t,y+3.74*t,z+j];
    for (const s of [-1,1]) {
      b.quad(white,p(-.31,.27*s,0),p(.31,.27*s,0),p(.31,.27*s,1),p(-.31,.27*s,1));
      b.quad('plaster:#d1d1cb',p(.31*s,-.27,0),p(.31*s,.27,0),p(.31*s,.27,1),p(.31*s,-.27,1));
    }
  }
  function guard(x,z,X,Z,y) {
    const n = Math.ceil(Math.hypot(X-x,Z-z)/1.38);
    const p = (t,h) => [x+(X-x)*t,y+h,z+(Z-z)*t];
    for (let i=0;i<n;i++) {
      band(glass,p(i/n,.03),p((i+1)/n,.03),1.04);
      line('metal:#698984',p(i/n,.03),p(i/n,1.07),.007);
    }
    line(silver,p(0,1.07),p(1,1.07),.025);
    line(dark,p(0,.026),p(1,.026),.029);
  }
  b.box('tile:#bebbb4',0,-1,-.1,22,1,20.2);
  b.floor('stone:#999690',0,-7.2,21.9,5.9,.003);
  b.floor('stone:#aca8a1',0,3.55,9.3,3.15,.005);
  b.floor('stone:#948d82',-1.6,3.54,4.4,2.95,.009);
  b.floor('stone:#8c857b',1.42,-3.56,4.1,2.62,.007);
  b.box('metal:#262526',0,0,-9.99,22,12.54,.42);
  for (let level=0;level<3;level++) {
    const y = H*level;
    for (const s of [-1,1]) {
      for (const t of [-1,1]) {
        const offset = (level===1 ? 2.88 : .32)*t, run = level===1 ? -2.56*t : 2.56*t;
        brace(3.2*s+offset,-5.39,y,run);
        brace(7.99*s,(s<0 ? -.1 : 1.6)+offset,y,run,true);
      }
      b.box('metal:#302d2e',10.85*s,y,0,.3,4.4,19.6);
      for (let z=-8;z<10;z+=3.2) {
        b.box('glass:#7b8684',s*10.48,y+.08,z,.025,3.03,3.13);
        b.box('metal:#87745e',s*10.43,y,z-1.6,.085,3.12,.08);
        b.box('glow:#ffc98a',s*10.53,y+2.96,z,.045,.045,2.77);
      }
      for (let z=-7;z<10;z+=2.2) b.disc(light,s*8.92,z,y+3.702,.112,.112,.025,9);
    }
    for (let x=-9;x<=9;x+=1.5) {
      b.box('glass:#494e50',x,y+.05,-9.21,1.46,3.02,.024);
      b.box(dark,x-.75,y,-9.2,.06,3.12,.12);
      b.box('glow:#efb972',x,y+2.93,-9.47,1.28,.045,.04);
      b.disc(light,x,-6.69,y+3.697,.105,.105,.03,9);
    }
    b.box('plaster:#958f89',0,y+3.1,-9.48,21.4,.64,.76);
    // Triptych below, pale lit panel in the middle, paired blue fashion panels above.
    const count = [3,1,2][level];
    for (let i=0;i<count;i++) {
      const x = (level ? -2.06 : -4.18)+(i-(count-1)/2)*1.21;
      b.box(dark,x,y+.48,-9.07,1.21,2.25,.13);
      b.box(['glow:#1fc4c9','glow:#c6e8df','glow:#78bde3'][level],x,y+.56,-8.99,1.12,2.09,.025);
      if (level===2 || (!level && i!==1)) {
        const k = level ? (i ? '#203443' : '#567589') : '#fff3de';
        b.ball('#5c342c',x+.046,y+1.93,-8.97,.32,.5,.019,8);
        b.ball('#ecb391',x,y+2,-8.94,.26,.36,.022,8);
        b.box(rubber,x,y+2.03,-8.928,.43,.089,.02);
        for (const t of [-1,1]) b.ball(rubber,x+t*.142,y+2,-8.911,.128,.09,.01,6);
        b.box('#b83242',x-.03,y+1.79,-8.905,.116,.048,.009);
        b.quad(k,[x-.31,y+.56,-8.95],[x+.31,y+.56,-8.95],[x+.46,y+1.68,-8.95],[x-.4,y+1.68,-8.95]);
      } else if (!level) {
        const pick = j => [x+.43*Math.cos(j*Math.PI/12),1.6+.83*Math.sin(j*Math.PI/12),-8.94];
        for (let j=0;j<24;j++) line(silver,pick(j),pick(j+1),.024);
        b.ball('glow:#ffd333',x,1.73,-8.94,.1,.1,.029,7);
      }
    }
    if (!level) continue;
    b.box(white,0,y-.66,-7.55,22,.66,5.3);
    guard(-3.8,-4.88,-.43,-4.88,y);
    guard(3.27,-4.88,3.8,-4.88,y);
    for (const s of [-1,1]) {
      const end = s<0 ? (level===1 ? 1.93 : -2.35) : (level===1 ? 5.58 : 1.93);
      b.box(white,s*9.3,y-.66,2.55,3.4,.66,14.9);
      b.box(white,s*5.7,y-.66,(end-4.9)/2,3.8,.66,end+4.9);
      guard(s*7.62,end,s*7.62,10,y);
      guard(s*3.82,end-.03,s*7.62,end-.03,y);
      const gap = s<0 && level===2 ? end : s>0 && level===1 ? 2.1 : -1.46;
      guard(s*3.82,-4.88,s*3.82,gap,y);
      if (gap<end) guard(s*3.82,gap+2.92,s*3.82,end,y);
    }
  }
  // Panoramic lift: paired guides and brackets behind point-fixed glass.
  for (const x of [-.38,1.3,1.56,3.22]) {
    b.box(dark,x,0,-2.62,.105,12.38,.16);
    b.box(silver,x+.032,0,-2.53,.022,12.38,.026);
    b.box(dark,x,0,-4.76,.11,12.38,.16);
    for (const f of [.1,.18]) line(silver,[x+f,0,-3.82],[x+f,12.35,-3.82],.014);
    for (let y=.33;y<12.36;y+=1.47) b.box(silver,x,y,-2.47,.24,.055,.12);
  }
  for (const y of [0,H,2*H]) {
    b.box(dark,1.42,y,-3.66,3.72,.15,2.42);
    band(glass,[-.44,y+.15,-2.4],[3.28,y+.15,-2.4],y===2*H?3.4:4.25);
    for (const x of [-.44,3.28]) band(glass,[x,y+.15,-4.89],[x,y+.15,-2.4],y===2*H?3.4:4.25);
  }
  b.box('metal:#37393b',1.42,H-.39,-3.57,3.47,.39,1.93);
  b.box('glass:#62998c',1.42,H+.01,-3.57,3.42,2.56,1.92);
  b.box(silver,1.42,H+2.57,-3.57,3.46,.17,1.97);
  b.box(dark,1.42,12.35,-3.6,3.92,.1,2.65);
  b.box(white,1.42,12.45,-3.6,3.84,1.57,2.59);
  for (const s of [-1,1]) band('plaster:#a3a29d',[1.92-s*1.1,12.45,-2.302],[1.92+s*1.1,13.87,-2.302],.14);

  // Both comb plates, individual treads and risers, four glazed cheeks per pair.
  for (const [y,z] of [[0,3.56],[H,0]]) {
    const pitch = 7.6/22;
    for (const dz of [-.71,.71]) {
      const w = z+dz;
      for (let i=0;i<22;i++) {
        const x = -3.8+i*pitch, h = y+i*.2;
        band('metal:#373838',[x,h,w-.54],[x,h,w+.54],.2);
        b.floor('metal:#686d6b',x+pitch/2,w,pitch,1.08,h+.2);
        b.floor(silver,x+.012,w,.021,1.08,h+.203);
        for (let j=-5;j<=5;j++) b.floor(dark,x+pitch/2,w+j*.09,pitch-.03,.01,h+.202);
      }
      for (const s of [-1,1]) b.box(silver,4.38*s,y+(s>0?H:0)+.006,w,1.16,.018,1.09);
    }
    b.quad(dark,[-3.8,y-.9,z-1.44],[3.8,y+H-.9,z-1.44],[3.8,y+H-.9,z+1.44],[-3.8,y-.9,z+1.44]);
    for (const dz of [-1.345,-.09,.09,1.345]) {
      const w = z+dz, a = [-3.8,y,w], c = [3.8,y+H,w], width = Math.abs(dz)>1 ? .095 : .084;
      b.quad(silver,[-3.8,y+.17,w-width],[3.8,y+H+.17,w-width],[3.8,y+H+.17,w+width],[-3.8,y+.17,w+width]);
      band(glass,up(a,.19),up(c,.19),.83);
      line(rubber,up(a,1.02),up(c,1.02),.043);
      for (const off of [-width,width]) {
        const A = [-3.8,y,w+off], C = [3.8,y+H,w+off];
        band('metal:#b8a592',up(A,-.67),up(C,-.67),.84);
        band('metal:#544c46',up(A,-.9),up(C,-.9),.23);
        band('metal:#dac1a4',up(A,-.78),up(C,-.78),.018);
        line(silver,up(A,-.66),up(C,-.66),.018);
        line(silver,up(A,.17),up(C,.17),.042);
      }
      for (const s of [-1,1]) {
        const h = y+(s>0?H:0), tip = (i,v) => [s*(4.42+.44*Math.sin(i*.37)),h+.58+v*.44*Math.cos(i*.37),w];
        band(glass,[3.8*s,h+.14,w],tip(0,-1),.88);
        line(rubber,[3.8*s,h+1.02,w],tip(0,1),.043);
        b.box(silver,4.12*s,h+.012,w,.84,.13,2*width);
        line(rubber,tip(0,-1),[4.2*s,h+.14,w],.043);
        for (let i=0;i<4;i++) {
          b.quad(glass,tip(i,-1),tip(i+1,-1),tip(i+1,1),tip(i,1));
          for (const v of [-1,1]) line(rubber,tip(i,v),tip(i+1,v),.043);
        }
        line(rubber,tip(4,-1),tip(4,1),.043);
      }
    }
  }
  // Map a staggered triangular grid onto the bowed oval lightwell.
  function roof(i,j) {
    const u = (i+(j%2 && i>0 && i<12 ? .5 : 0))/6-1, v = j/4-1;
    return [8.52*u*Math.sqrt(1-v*v/2),14.05+2.51*(1-u*u)*(1-v*v),6.56*v*Math.sqrt(1-u*u/2)];
  }
  for (let i=0;i<=12;i++) for (let j=0;j<=8;j++) {
    const a=roof(i,j), c=i<12&&roof(i+1,j), d=j<8&&roof(i,j+1);
    if (i<12) line(dark,a,c,.057);
    if (j<8) line(dark,a,d,.057);
    if (i<12 && j<8) {
      const e=roof(i+1,j+1);
      if (j%2) b.quad('glass:#acc7d6',a,c,e,d);
      else b.quad('glass:#b5cbda',c,e,d,a);
      line(dark,j%2?a:c,j%2?e:d,.052);
    }
    for (const side of [true,false]) {
      if (side ? (i!==0 && i!==12)||j===8 : (j!==0 && j!==8)||i===12) continue;
      const p=side?d:c, outer=(m,n)=>[11*(m/6-1),12.54,10*(n/4-1)];
      b.quad('plaster:#bbb9b1',up(a,-1.51),up(p,-1.51),side?outer(i,j+1):outer(i+1,j),outer(i,j));
      band(white,up(a,-1.51),up(p,-1.51),.48);
      // Receding arc of the open parking decks seen through the vault.
      if (p[2]<=.01 && a[2]<=.01) for (let l=0;l<2;l++) {
        const h=3*l, k='concrete:#d5c9b4';
        const rim=(f,y,r=1.01)=>[(a[0]+(p[0]-a[0])*f)*r,14.05+h+y,(a[2]+(p[2]-a[2])*f)*r];
        band('#6f6a64',rim(0,0,1.34),rim(1,0,1.34),3.38);
        band(k,rim(0,0),rim(1,0),.38);
        b.quad('concrete:#a89e91',rim(0,3),rim(1,3),rim(1,3,1.34),rim(0,3,1.34));
        const f=(i+j+l)%2;
        b.quad(k,rim(f ? .78 : 0,.38),rim(f ? 1 : .22,.38),rim(f ? .22 : 1,3),rim(f ? 0 : .78,3));
        for (const v of [.55,.73,.91,1.09,1.27]) band(silver,rim(0,v,1),rim(1,v,1),.027);
        band(silver,rim(0,.35,1),rim(.032,.35,1),.95);
      }
      const lace = i===0 || j===0 && i<4;
      band(lace?'#726e68':white,up(a,-1.03),up(p,-1.03),1.03);
      if (lace) for (let t=0;t<5;t++) {
        const pt=(f,h)=>[.992*(a[0]+(p[0]-a[0])*f),h,.992*(a[2]+(p[2]-a[2])*f)];
        band(white,pt(t/5,13.02),pt(((3*t+2)%5+.5)/5,13.98),.069);
        band(white,pt(0,13+t*.14),pt(1,13.85-t*.19),.053);
      }
    }
  }
}
