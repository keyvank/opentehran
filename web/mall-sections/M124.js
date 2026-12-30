// Balad, بازار موبایل چارسو: poi_photo-836300, poi_photo-836299, poi_photo-3241834.
export const section = {
  title: 'Central lightwell · five video walls',
  fa: 'میان‌سرای چارسو و پنج دیوار ویدئویی',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/5c2f777b88624d4d8192dd4c48a21c21-ei_1644679528127.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/52ecc82a5dd743f4b6d95d0fcb44554b-ei_1644679528112.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/30a3fca660434ff88dc787b21b003ae1-image_picker486c9af6-01f6-47a7-9e99-1ceabf7aa3e5.jpg'
  ],
  observed: 'Five blue 4 × 4 screens line up above the Samsung shop. White jointed balcony fronts, clear guards with dark caps, projecting banners, black square piers, potted palms and bright cube seats surround the rectangular void.',
  estimated: 'Storey heights, opening setbacks and flight runs scaled from the guards. The screen artwork and shop displays are simplified; the roof over the void is out of frame and omitted.',
  camera: [4.25, 1.65, 13], target: [0, 1.94, -10]
};

export function draw(b, sign) {
  const white = 'plaster:#edeae4', joint = 'concrete:#aea9a2', dark = 'metal:#292a2e';
  const nickel = 'metal:#a7a5a0', clear = 'glass:#c2d7d6', light = 'glow:#fff3d4';
  const step = 4.6, near = 12.55, box = (...args) => b.box(...args);
  // Develop each exposed edge in local metres along the rail, including the two returns at landings.
  function edge(side, y, r, a, end, outward = Math.sign(r)) {
    const p = (u, h, v = r) => side ? [v, y+h, u] : [u, y+h, v];
    const bar = (m,h,t,d) => box(m, ...p((a+end)/2,h), side?d:end-a, t, side?end-a:d);
    const face = (m,u,v,h,k,d) => b.quad(m,p(u,h,d),p(v,h,d),p(v,k,d),p(u,k,d));
    bar(joint,-1.15,1.15,.048);
    bar(nickel,0,.055,.064);
    bar(dark,1.025,.057,.066);
    bar(nickel,1.082,.009,.057);
    const n = Math.round((end-a)/1.18), pitch = (end-a)/n;
    for (let i=0; i<n; i++) {
      const u = a+i*pitch;
      face(white,u+.006,u+pitch-.006,-1.14,-.01,r-outward*.028);
      face(clear,u+.005,u+pitch-.005,.055,1.025,r);
      face(nickel,u-.005,u+.005,.055,1.025,r);
    }
  }
  // The perimeter is shallow relief: lit shelves of phone covers behind a second plane of glass.
  function gallery(level,side,dir,w,l) {
    const y = level*step, r = side?w:(dir<0?l:near), outer = side?13:15;
    const mid = side?(near-l)/2:0, run = side?l+near:26;
    const p = (u,h,d) => side ? [dir*d,y+h,u] : [u,y+h,dir*d];
    const bar = (m,u,h,d,a,t,c) => box(m,...p(u,h,d),side?c:a,t,side?a:c);
    const face = (m,u,v,h,k,d) => b.quad(m,p(u,h,d),p(v,h,d),p(v,k,d),p(u,k,d));
    if (level>-3) {
      bar(white,mid,-1.15,(outer+r)/2,run,1.08,outer-r);
      bar('tile:#d8d2c8',mid,-.07,(outer+r)/2,run,.07,outer-r);
      let a = side ? -l : -w, end = side ? near : w;
      if (side && dir<0 && level===-1) a = -7.1;
      if (!side && dir<0 && level===2) a = -4.9;
      if (dir<0 && ((!side && level===0) || (side && level===1))) {
        edge(side,y,-r,a,2.2);
        a = 4.7;
      }
      edge(side,y,dir*r,a,end);
    }
    if (level===2) bar(white,mid,3.45,(outer+r)/2,run,.28,outer-r);
    bar('metal:#393637',0,0,outer+.18,side?30:26,3.45,.36);
    bar(light,0,3.41,outer-2,side?30:26,.036,.055);
    const span = (side?30:26)/5;
    for (let i=-2; i<=2; i++) {
      const u = i*span, a = u-span*.5+.09, end = u+span*.5-.09;
      const warm = (level+i+dir)%2===0;
      face(level>0?'#655b51':warm?'glow:#fce5cc':'glow:#d7e5f1',a,end,.16,2.62,outer-.03);
      if ((level>=-1 && level<=0 && dir<0) || (side && level===0)) {
        const stock = ['#594e4d','#a9705e','#b9bec6','#635d6a','#daba82','#8e9da6','#f3e7d4'];
        for (let j=0; j<5; j++) {
          const h = .46+j*.4;
          face(nickel,a,end,h,h+.052,outer-.15);
          for (let k=0; k<17; k++) {
            const x = a+(end-a)*k/17;
            face(stock[(k*k+j*3+i+3)%7],x,x+(end-a)/17-.034,h+.052,h+.33+.023*(k%3),outer-.12);
          }
        }
      } else {
        face('#b1aaa0',a+.2,end-.2,.15,.78,outer-.16);
        face(light,a+.2,end-.2,.78,.85,outer-.16);
      }
      const door = u+(warm?-.55:.55);
      face(nickel,door-.75,door+.75,.01,2.56,outer-.18);
      face(warm?'#665349':'#4c535c',door-.7,door+.7,.04,2.52,outer-.19);
      face(level>0?'#ada38e':light,a,end,2.56,2.63,outer-.2);
      face(clear,a,end,.06,2.64,outer-.24);
      face('#161b20',door-.59,door-.56,.92,1.48,outer-.25);
      bar(nickel,u-span*.5,.04,outer-.26,.045,2.62,.06);
      const [x,h,z] = p(u,3.39,outer-1.08);
      const radius = level===2 ? .48 : .12;
      b.disc(light,x,z,h,radius,radius,.06,10);
    }
  }
  // The repeated blue image is split by narrow black bezels, with a red figure on the right.
  function screen(y,z) {
    box(dark,0,y+.77,z,4.38,2.57,.22);
    for (const x of [-2.08,2.08]) box(dark,x,y,z,.105,.8,.17);
    const pt = (x,h,d) => [x,y+h,z+d];
    for (let i=0; i<4; i++) for (let j=0; j<4; j++) {
      const x = i*1.03-2.06, h = .9+j*.579;
      const c = ['#9fdcef','#b1e6f4','#c8e3f7','#d6e5f4'][i];
      b.quad('glow:'+c,pt(x,h,.113),pt(x+1.014,h,.113),pt(x+1.014,h+.566,.113),pt(x,h+.566,.113));
    }
    const red = '#b23845', ink = '#303144';
    const patch = (m,...xy) => b.quad(m,...xy.map(([x,h]) => pt(x,h,.12)));
    for (const x of [.46,.62]) patch(ink,[x,.9],[x+.076,.9],[x+.076,1.38],[x,1.38]);
    patch(red,[.37,1.19],[.8,1.19],[.72,2.03],[.49,2.03]);
    patch(red,[.25,1.59],[.39,1.53],[.58,2],[.49,2.05]);
    patch(red,[.8,1.58],[.9,1.7],[.7,2.06],[.63,2]);
    patch('#efc5b9',[.49,2.04],[.74,2.15],[.54,2.74],[.22,2.58]);
    patch(ink,[.21,2.56],[.57,2.73],[.38,2.84],[.23,2.76]);
    box(ink,.52,y+2.42,z+.126,.24,.046,.008);
  }
  b.floor('tile:#dfdacf',0,0,26,30,-13.8);
  for (let level=-3; level<=2; level++) {
    const y = step*level, w = level===-2?5.5:7.8, l = Math.abs(level)===2?8:10;
    for (const dir of [-1,1]) for (const side of [false,true]) gallery(level,side,dir,w,l);
    if (level>-3) screen(y,-l+.05);
  }
  box(dark,-.5,-13.8,-10.65,.74,26.45,.8);
  for (const x of [-8.35,8.35]) for (const z of [-10.65,0,10.65]) box(dark,x,-13.8,z,.85,26.45,.85);
  sign(-5.2,2.98,-14.94,3.3,.52,'زانیس','ZANIS','transparent','#f7e6db');
  sign(5.2,2.98,-14.94,3.2,.51,'','CITYPHONE','transparent','#fffaf2');
  box('glow:#fc4e42',7,2.8,-14.93,.085,.36,.04);
  box('glow:#fc4e42',7,2.94,-14.93,.37,.085,.04);
  sign(0,-10.84,-14.94,3.7,.5,'','SAMSUNG mobile','transparent','#ffffff');

  // Two flights turn at right angles in the well. Only the exposed sides and tread surfaces are modelled.
  function flight(side,y) {
    const p = (u,h,v) => side ? [v,y+h,-u] : [u,y+h,v];
    const start = side?-2.2:-7.8, r = side?-7.8:-10;
    const face = (m,v,a,c,h,k,t) => b.quad(m,p(a,h,v),p(c,k,v),p(c,k+t,v),p(a,h+t,v));
    for (const [a,c,h,k] of [[start,start+.9,0,0],[start+.9,start+8.9,0,step],[start+8.9,side?8:2.2,step,step]]) {
      for (const v of [r+.06,r+1.45,r+2.84]) {
        face(white,v,a,c,h-1.14,k-1.14,1.14);
        face(clear,v,a,c,h,k,.91);
        face(dark,v,a,c,h+.91,k+.91,.087);
        face(nickel,v,a,c,h,k,.11);
      }
      for (const dy of [-1.14,0]) b.quad(dy?white:dark,p(a,h+dy,r+.06),p(c,k+dy,r+.06),p(c,k+dy,r+2.84),p(a,h+dy,r+2.84));
    }
    for (let i=0; i<24; i++) {
      const u = start+.9+i/3, h = step*i/24;
      box('metal:#696b6c',...p(u+1/6,h,r+1.45),side?2.7:.33,.19,side ? .33 : 2.7);
    }
  }
  for (const side of [false,true]) {
    const y = side?step:0;
    box(white,side?-6.35:3.45,y-1.15,side?3.45:-8.55,side?2.9:2.5,1.15,side?2.5:2.9);
    edge(side,y,side?-4.9:-7.1,2.2,4.7);
    edge(!side,y,4.7,side?-7.8:-10,side?-4.9:-7.1,-1);
    flight(side,side?step:-step);
  }
  // Folded palm leaves and the groups of coloured cube seats beside the screen uprights.
  for (const level of [-2,-1,1]) for (const s of [-1,1]) {
    const x = 2.64*s, y = level*step, z = level===-2?-8.52:-10.52;
    b.floor('#a29c90',x,z,.56,.58,y+.005);
    box('stone:#615e57',x,y,z,.44,.49,.44);
    b.floor('#32291e',x,z,.395,.395,y+.495);
    b.rod('wood:#856442',[x,y+.49,z],[x,y+1.18,z],.05,.026);
    for (let i=0; i<14; i++) {
      const a=i*2.4, d=.29+.16*(i%3);
      const p=(r,h,v) => [x+r*Math.cos(a)-v*Math.sin(a),y+h,z+r*Math.sin(a)+v*Math.cos(a)];
      b.quad(i%2?'#475531':'#728451',p(0,1.08,0),p(d*.6,1.6,-.055),p(d,2.46-d*1.5,0),p(d*.6,1.62,.055));
    }
    for (let i=0; i<4; i++) {
      const u=x+s*(.73+i*.47);
      b.floor('#8e887f',u,z,.47,.49,y+.005);
      box('fabric:'+['#e55333','#b8cc31','#3b3e40','#25adb7'][i],u,y+.018,z,.435,.44,.435);
    }
  }
  // Side flags project into the well; the letters run down the cloth rather than along the rail.
  const glyphs = {
    S:[61,50,10,1,3,65,67,58,18,7], A:[8,20,40,68,55,15], M:[8,0,34,60,68],
    U:[0,7,18,58,67,60], N:[8,0,68,60], G:[61,50,10,1,7,18,58,67,64,34]
  };
  for (const z of [-7,-.5,5.9]) {
    box(dark,7.48,1.013,z,.8,.068,.071);
    box('fabric:#f6f5f0',7.4,-1.05,z,.6,2.065,.024);
    [...'SAMSUNG'].forEach((letter,j) => {
      const pts = glyphs[letter].map(v=>[7.4+.033*(4-v%10),.817-.027*(9*j+Math.floor(v/10))]);
      for (let i=1; i<pts.length; i++) {
        const [x,y] = pts[i-1], [u,v] = pts[i], a = Math.atan2(v-y,u-x);
        const p = (h,k) => [x+h*Math.cos(a)-k*Math.sin(a),y+h*Math.sin(a)+k*Math.cos(a),z+.016];
        const d = Math.hypot(u-x,v-y)+.018;
        b.quad('#2d2e33',p(-.018,-.028),p(d,-.028),p(d,.028),p(-.018,.028));
      }
    });
  }
}
