export const section = {
  title: 'Ava Center · concrete diamonds and cable screens',
  fa: 'آوا سنتر · لوزی‌های بتنی و نرده‌های کابلی',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/d7da15a644ad440fbf897d4d3daf827b-ei_1653111649826.jpg', // Balad poi_photo-970533
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658303.jpg', // poi_photo-374961
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658592.jpg', // poi_photo-374967
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658559.jpg', // poi_photo-374966
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658431.jpg'  // poi_photo-374964
  ],
  observed: 'At the rounded street corner, pairs of concrete diagonals change direction at each exposed slab edge. Twin steel blades on square plates carry fine horizontal cables and an inturned handrail. Tapered concrete stops stand just inside.',
  estimated: 'Three middle tiers isolated from the facade. Corner radius, bay pitch and sections scaled from the handrails. Stop profiles and rail fixings informed by the inner court; service runs simplified and depth cut off in shade.',
  camera: [0.7, 0.7, 5.2], target: [0, 3.03, 0]
};

export function draw(b) {
  const R = 11.4, pitch = 1.6, H = 3.12, clear = H - .52;
  const steel = 'metal:#777e80', bright = 'metal:#c1c3ba', dark = 'metal:#41474a';
  const cast = 'concrete:#d2c8b7', shade = 'concrete:#928879', edge = 'concrete:#ece0c8';
  // u measures distance along the outside of the slab. The fittings and
  // diagonal castings each sit in a flat, tangent frame, not bent round it.
  function tangent(u) {
    const c = Math.cos(u / R), s = Math.sin(u / R);
    return (x, y, d) => [s * (R + d) + c * x, y, c * (R + d) - s * x - R];
  }
  const point = (u, y, d) => tangent(u)(0, y, d);
  const panel = (key, a, c, y, h, d) =>
    b.quad(key, point(a,y,d), point(c,y,d), point(c,y+h,d), point(a,y+h,d));
  function sides(A, B, key) {
    for (let i = 0; i < A.length; ++i) {
      const j = (i + 1) % A.length;
      b.quad(Array.isArray(key) ? key[i] : key, A[i], A[j], B[j], B[i]);
    }
  }
  const rect = (f, x, y, d, w, l) => [f(x-w,y,d+l), f(x+w,y,d+l), f(x+w,y,d-l), f(x-w,y,d-l)];
  function plate(f, key, x, y, d, w, h, l, bend = 0) {
    const a = rect(f,x,y,d,w/2,l/2), c = rect(f,x,y+h,d+bend,w/2,l/2);
    sides(a,c,key);
    b.quad(key,...a);
    b.quad(key,...c);
  }

  function diagonal(u, y, run) {
    const f = tangent(u), m = run / clear;
    const section = t => [[-.34,-.14],[.34,-.14],[.37,-.17],[.37,-.67],
      [.34,-.7],[-.34,-.7],[-.37,-.67],[-.37,-.17]].map(([x,d]) => f(x+run*(t-.5),y+clear*t,d));
    const face = u < -3 ? 'concrete:#e0d1b6' : u > 3 ? 'concrete:#c2b9ae' : cast;
    sides(section(0), section(1), [face,cast,shade,shade,'concrete:#615d58',shade,'concrete:#b1a592',edge]);
    // Fine shutter joints across the face, square to the axis of the strut.
    for (const t of [.32,.68]) {
      const p = (x,h) => f(run*(t-.5)+x,y+clear*t-m*x+h,-.138);
      b.quad('concrete:#a89c8c',p(-.205,0),p(.205,0),p(.205,.012),p(-.205,.012));
    }
    const head = section(1);
    b.quad('concrete:#514b43', ...rect(f,run/2,y+clear-.003,-.42,.415,.32));
    b.quad('concrete:#696158', ...rect(f,-run/2,y+.003,-.42,.41,.32));
    b.quad(shade,head[0],head[1],section(.989)[1],section(.989)[0]);
  }

  function stop(u, y) {
    const f = tangent(u);
    const tier = (h,w) => rect(f,0,y+h,-.41,w,w+.01);
    b.quad('concrete:#5c564e',...tier(.002,.235));
    sides(tier(0,.176),tier(.114,.176),shade);
    sides(tier(.114,.176),tier(.601,.094),[cast,shade,shade,cast]);
    sides(tier(.601,.094),tier(.625,.074),cast);
    b.quad(edge,...tier(.625,.074));
  }

  function bracket(u,y) {
    const f = tangent(u);
    plate(f,steel,0,y-.345,.012,.287,.31,.029);
    for (const s of [-1,1]) {
      for (const h of [-.09,-.29])
        b.rod(dark,f(s*.106,y+h,.025),f(s*.106,y+h,.047),.021,.018,5);
      plate(f,steel,s*.054,y-.3,.078,.018,1.11,.114);
      plate(f,steel,s*.054,y+.81,.078,.018,.183,.114,-.194);
    }
    for (const h of [.46,.81]) plate(f,bright,0,y+h,.081,.133,.026,.031);
  }

  function railing(u,v,y) {
    const bar = (key,h,d,r,n) => b.rod(key,point(u,y+h,d),point(v,y+h,d),r,r,n);
    bar(bright,1,-.116,.028,8);
    bar(bright,.063,.078,.018,6);
    for (let k = 0; k < 8; k++) bar('metal:#90979a',.164+k*.099,.102,.008,4);
  }

  // A deep perimeter beam, with a shallower soffit and services behind it.
  function slab(u,v,y) {
    const profile = s => [[-5.8,0],[-1,0],[-.02,0],[0,-.02],[0,-.493],
      [-.027,-.52],[-1,-.52],[-1,-.31],[-5.8,-.31]].map(([d,h]) => point(s,y+h,d));
    const a = profile(u), c = profile(v);
    const fascia = u < -3 ? 'concrete:#d9cdb6' : u > 3 ? 'concrete:#b9b1a5' : 'concrete:#ccc1b2';
    sides(a,c,['concrete:#686762','concrete:#9e9689',edge,fascia,shade,
      'concrete:#80786d','concrete:#494441','concrete:#474645','concrete:#373639']);
    for (const p of [a,c]) if (Math.abs(p[3][0]) > 8) {
      b.quad(shade,p[0],p[1],p[7],p[8]);
      b.quad(shade,p[1],p[2],p[5],p[6]);
      b.quad(shade,p[2],p[3],p[4],p[5]);
    }
    if (!y) return;
    panel('concrete:#27282c',u,v,y-H,H-.31,-5.8);
    for (const d of [-1.4,-2.19]) {
      b.rod('metal:#202329',point(u,y-.515,d),point(v,y-.515,d),.039,.039,6);
      b.rod(steel,point(u,y-.31,d),point(u,y-.536,d),.012,.012,4);
    }
    const f = tangent((u+v)/2);
    plate(f,dark,0,y-.56,-3.58,1.11,.08,.56);
    if (Math.round(u/pitch)%2 === 0) {
      b.rod('metal:#242527',point(u,y-.515,-1.4),point(u,y-.515,-5.8),.034,.034,6);
      plate(f,steel,0,y-.61,-3.58,.96,.052,.125);
      b.quad('glow:#ffebc4',...rect(f,0,y-.614,-3.58,.454,.047));
    }
  }

  for (let level = 0; level <= 3; level++) {
    const y = H*level;
    for (let i = -6; i < 6; i++) {
      const u = i*pitch, v = (i+1)*pitch;
      slab(u,v,y);
      if (level < 3) {
        railing(u,v,y);
        bracket(u,y);
      }
    }
    if (level === 3) break;
    bracket(6*pitch,y);
    for (const mid of [-4*pitch,0,4*pitch]) {
      for (const s of [-1,1]) diagonal(mid+s*pitch,y,s*(level%2 ? 2.1 : -2.1));
      const wide = level%2 ? mid+2*pitch : mid;
      const wrap = u => u > 6*pitch ? u-12*pitch : u;
      for (const d of [-.95,.95,2*pitch]) stop(wrap(wide+d),y);
    }
  }
}
