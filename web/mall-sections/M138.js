// Balad, Atlas Mall PA6WKTk59oVjhz. The first view (@marco_polo.ir) fixes the flight layout.
export const section = {
  title: 'Atlas Mall — twin escalators at the atrium edge',
  fa: 'اطلس مال؛ پله‌برقی‌های دوقلوی کنار آتریوم',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605377077.jpg', // poi_photo-374957
    'https://cdn.balad.ir/crowd-images/all/original/e71d5812a47f48c1b9976fdb992d0873-image_pickera152dbfb-fe5c-46da-8daf-3b083f26f99a.jpg', // poi_photo-3566433
    'https://cdn.balad.ir/crowd-images/all/original/ad093a725e884bac8329277ee5e0c2f5-image_picker2bd48ffe-f290-4274-9b30-ad8e56c591fa.jpg', // poi_photo-3566432
    'https://cdn.balad.ir/crowd-images/all/original/9a654601e8ff4c71b62c87b2e1f0c8b8-image_picker4452061d-1011-4ba5-b6e6-c9986e94010a.jpg' // poi_photo-2862826
  ],
  observed: 'Two steep banks of grey steps, bright skirt strips, green-edged glass, black return loops and red and green lights at the foot. A silver-clad flight crosses the next gallery. Triangular skylight shadows fall across the approach.',
  estimated: 'Rise and run scaled from roughly forty visible risers. Comb teeth, panel joints and curves are approximated. The far flight is shown in profile as one run; gallery depths are shortened and indistinct shop lettering is omitted.',
  camera: [-2.57, 1.65, 13.82], target: [0, 2.5, 3.55]
};

export function draw(b) {
  const chrome = 'metal:#d7dad8', steel = 'metal:#9ba6ac', dark = '#151922', rubber = '#20232b';
  const glass = 'glass:#83bfba', ivory = 'plaster:#eeebe2', lamp = 'glow:#fff3dc', H = 7.8, upper = 14;
  const sides = [-1, 1];

  // P maps transverse offset, height and travel along a flight into the atrium.
  function flight(P, n, near) {
    const L = (n-1)*.175, rise = (n-1)*.2;
    const start = [[-L-1.05,0],[-L-.6,0],[-L-.3,.0214],[-L,.0857],[-L+.3,.193],[-L+.6,.343]];
    const path = [...start, ...start.map(([s,h])=>[-s,rise-h]).reverse()];
    function sweep(stations, profile) {
      let prev;
      for (const [s,h,ds=0,dy=1] of stations) {
        const row = profile.map(([x,r])=>P(x,h+r*dy,s+r*ds));
        if (prev) for (let j=1;j<row.length;j++) b.quad(profile[j][2],prev[j-1],prev[j],row[j],row[j-1]);
        prev = row;
      }
    }
    function face(k,x,X,y,Y,s,S=s) {
      b.quad(k,P(x,y,s),P(X,y,s),P(X,Y,S),P(x,Y,S));
    }
    // Half-height transitions into three level treads at either comb.
    for (let i=-3;i<n+2;i++) {
      const s = i*.35-L, h = .009+Math.min(rise,Math.max(0,(i+.5)*.2)), low = .009+Math.max(0,(i-.5)*.2);
      if (h>low) {
        face('#303238',-.5,.5,low,low+.031,s);
        face('#484950',-.5,.5,low+.031,low+.062,s);
        face('metal:#616367',-.5,.5,low+.062,h-.026,s);
        face('metal:#84868b',-.5,.5,h-.026,h-.018,s);
        face('metal:#95969a',-.5,.5,h-.018,h,s);
      }
      face('#4a5056',-.5,.5,h,h,s,s+.35);
      if (near && (i<9 || i>=n-2)) for (let j=-18;j<=18;j++) {
        const x = j*.026, w = i<9 ? Math.min(.006,(9-i)*.0009) : .005;
        face('#2c323b',x,x+w,h+.0015,h+.0015,s,s+.345);
        if (h>low) face('#414349',x,x+w,low+.012,h-.017,s-.0015);
      }
    }
    sweep(path,[[-.76,-.96],[.76,-.96,'metal:#76777b']]);
    sweep(path,[[-.5,-.26],[.5,-.26,dark]]);
    for (const d of sides) {
      const h = d>0 ? rise : 0, s = d*(L+1.05);
      face(steel,-.76,.76,h-.96,h+.002,s);
      face('metal:#b0a896',-.76,.76,h+.015,h+.015,s,s+d*.62);
      face(dark,-.76,.76,h+.017,h+.017,s+d*.59,s+d*.60);
      face(steel,-.76,.76,h+.017,h+.017,s+d*.33,s+d*.34);
      face('#6a665e',-.76,.76,h+.002,h+.002,s+d*.62,s+d*.645);
      if (near) for (let j=-24;j<=24;j++) face(chrome,j/50-.006,j/50+.006,h+.018,h+.018,s-d*.06,s+d*.08);
    }
    for (const a of sides) {
      const x = a*.627;
      sweep(path,[[.5,-.26],[.5,.123,dark],[.52,.184,steel],[.533,.202,'glow:#e8faff'],
        [.626,.243,chrome],[.757,.243,steel],[.76,.213,chrome],[.76,-.922,'metal:#b9b5ab'],[.76,-.96,chrome]]
        .map(([u,r,k])=>[a*u,r,k]));
      sweep(path,[[x,.243],[x,.953,glass],[x,.967,'metal:#436569']]);
      for (let s=-L+1;s<L-.6;s+=1.75) {
        const y = (s+L)*.2/.35;
        b.quad('metal:#908f8b',P(.761*a,y-.927,s),P(.761*a,y+.21,s),P(.761*a,y+.218,s+.012),P(.761*a,y-.919,s+.012));
        b.quad('#568280',P(x+a*.002,y+.24,s),P(x+a*.002,y+.96,s),P(x+a*.002,y+.96,s+.009),P(x+a*.002,y+.24,s+.009));
      }
      // Circular glazed newels. Rotate the belt's cross-section around each return.
      const belt = path.map(([s,h])=>[s,h+.96]);
      for (const d of sides) {
        const h = d>0 ? rise : 0, s = d*(L+1.05), center = P(x,h+.60,s);
        let last = P(x,h+.96,s), mid;
        for (let j=1;j<=12;j++) {
          const angle = j*Math.PI/12, ds = d*Math.sin(angle), dy = Math.cos(angle);
          const arc = [s+.36*ds,h+.60+.36*dy,ds,dy], p = P(x,arc[1],arc[0]);
          if (d<0) belt.unshift(arc); else belt.push(arc);
          if (j%2) mid = p;
          else { b.quad(glass,center,last,mid,p); last = p; }
        }
        face('metal:#afa898',x-.124,x+.124,h+.01,h+.245,s+d*.14,s);
        for (const side of sides) {
          const X = x+side*.124;
          b.quad(steel,P(X,h+.01,s+d*.14),P(X,h+.245,s),P(X,h+.242,s-d*.02),P(X,h+.01,s-d*.02));
        }
        face(dark,x-.076,x+.076,h+.184,h+.265,s+d*.037,s+d*.006);
        face(dark,x-.036,x+.036,h+.055,h+.114,s+d*.119,s+d*.085);
        if (near && d<0 && P(x,0,0)[0]>1) {
          face('glow:#ff5122',x-.054,x-.012,h+.06,h+.112,s-.121,s-.09);
          face('glow:#25f998',x+.012,x+.054,h+.06,h+.112,s-.121,s-.09);
        }
      }
      sweep(belt,[[x-.028,-.005],[x-.046,.007,rubber],[x-.046,.036,dark],[x-.032,.049,'#444955'],
        [x+.032,.049,rubber],[x+.046,.036,'#383d47'],[x+.046,.007,dark],[x+.028,-.005,rubber],[x-.028,-.005,steel]]);
    }
  }
  for (const a of sides) flight((x,h,s)=>[a*.78+x,h,-s],40,true);
  flight((x,h,s)=>[-12.25+s,H+h,x-9.08],32,false);

  // Cut back the gallery floors at the pit and at the upper discharge.
  function slab(x,X,z,Z,y) {
    b.box(ivory,(x+X)/2,y-1.23,(z+Z)/2,X-x,1.229,Z-z);
    b.floor('stone:#b9b5af',(x+X)/2,(z+Z)/2,X-x,Z-z,y);
  }
  for (const y of [0,H,upper]) {
    slab(-23,9,-16,-10,y);
    slab(1.6,9,-10,16,y);
  }
  slab(-23,1.6,9.7,16,0); slab(-2.16,1.6,5.6,9.7,0);
  slab(-1.6,1.6,-10,-6.8,H); slab(-23,-17.67,-10,-7.95,H);
  slab(-6.8,1.6,-10,-7.95,upper);
  slab(-23,9,-16,-7.6,-5.7); slab(-1.85,9,-7.6,16,-5.7);
  // Black reveal in the white fascia; frameless panes seated in a narrow shoe.
  function edge(x,z,X,Z,y) {
    const at = (u,h)=>[x+(X-x)*u,y+h,z+(Z-z)*u];
    for (const [a,c,k] of [[-1.21,-.37,ivory],[-.37,-.24,dark],[-.24,0,ivory],[0,.076,steel],[.076,1.1,'glass:#aed4cc']])
      b.quad(k,at(0,a),at(0,c),at(1,c),at(1,a));
    b.rod(chrome,at(0,1.1),at(1,1.1),.023,.023,7);
    const count = Math.ceil(Math.hypot(X-x,Z-z)/1.52);
    for (let i=1;i<count;i++) b.rod('#709697',at(i/count,.07),at(i/count,1.1),.005,.005,4);
  }
  edge(-23,9.68,-2.18,9.68,0); edge(-2.18,9.68,-2.18,5.58,0); edge(-2.18,5.58,-1.54,5.58,0);
  edge(-23,-9.98,1.58,-9.98,0); edge(1.58,-9.98,1.58,5.58,0);
  edge(-23,-7.58,-1.87,-7.58,-5.7); edge(-1.87,-7.58,-1.87,16,-5.7);
  edge(-23,-9.98,-7.6,-9.98,H);
  // The straight gallery fans out to a rounded landing beside the pair.
  for (let i=0;i<8;i++) {
    const x = -7.6+i*.75, X = x+.75, z = -9.98+1.6*(1-Math.cos(i*Math.PI/8)), Z = -9.98+1.6*(1-Math.cos((i+1)*Math.PI/8));
    for (const y of [H,H-1.21]) b.quad(ivory,[x,y,-10],[X,y,-10],[X,y,Z],[x,y,z]);
    edge(x,z,X,Z,H);
  }
  edge(1.58,-6.78,1.58,16,H); edge(1.58,-7.93,1.58,16,upper);
  edge(-23,-9.98,-6.8,-9.98,upper); edge(-6.8,-7.93,1.58,-7.93,upper);

  // Ringed white columns and recessed lights in the two return corridors.
  for (const [x,z] of [[2.98,3.8],[2.98,-4.7],[2.98,-11.2],[-2.8,-11.25],[-4.45,-12.4],[-11.8,-11.3],[-19.8,-11.3]]) {
    for (const [y,h] of [[-5.7,4.47],[0,H-1.23],[H,upper-H-1.23]]) {
      const p = (i,v)=>[x+.49*Math.cos(i*Math.PI/9),y+v,z+.49*Math.sin(i*Math.PI/9)];
      for (const [a,c,k] of [[0,.105,steel],[.105,h-.14,ivory],[h-.14,h,'metal:#aaa292']])
        for (let i=0;i<18;i++) b.quad(k,p(i,a),p(i,c),p(i+1,c),p(i+1,a));
    }
    b.disc('#89847e',x,z,.002,.68,.68,.001,18);
  }
  for (const y of [H-1.23,upper-1.23]) {
    b.box('wood:#85604b',6.55,y-.05,2.95,2.93,.05,25.9);
    b.box(dark,4.85,y-.04,2.95,.19,.04,25.9);
    for (let i=0;i<12;i++) for (const [x,z] of [[2.17,i*2.15-8.85],[6.79,i*2.15-8.85],[5-i*2.3,-10.65]])
      b.disc(lamp,x,z,y-.064,.09,.09,.025,8);
  }
  for (let i=0;i<6;i++) {
    const z = i*5-12.5, x = i*5-19;
    b.box('#302c2e',8.9,-5.7,z-.5,.14,19.7,5);
    b.box('#2c2728',x,-6.95,-15.95,5,20.95,.1);
    for (const [y,h] of [[0,5.3],[H,4.1]]) {
      b.box(i%2?'#382f29':'#18191c',8.58,y,z,.18,h,4.98);
      b.box('#201e1c',8.13,y+h-.43,z,.2,.44,5);
      b.box('#282423',8.14,y,z-2.42,.24,h,.21);
      b.box('metal:#877462',8.14,y,z,.19,.12,4.88);
      b.box('metal:#5c5248',8.1,y,z+.45,.025,h-.38,.04);
      b.quad('glass:#ae9980',[8.1,y,z-2.27],[8.1,y+h-.4,z-2.27],[8.1,y+h-.4,z+2.27],[8.1,y,z+2.27]);
      b.box(i%2?'#292929':'wood:#664d37',x,y,-15.82,4.86,h,.1);
      b.quad('glass:#799899',[x-2.35,y,-15],[x+2.35,y,-15],[x+2.35,y+h,-15],[x-2.35,y+h,-15]);
    }
  }
  b.box('#252527',8.5,-6.95,-15.58,1.18,20.95,.84);
  b.box('metal:#294779',3.09,0,4.65,.63,.77,.48);
  b.box('#dbd9cd',3.09,.77,4.65,.67,.085,.51);
  // Illuminated arch opposite the well.
  for (const a of sides) b.box('#d5c8ae',-9+a*1.48,0,-14.94,.27,1.52,.19);
  for (let i=0;i<18;i++) {
    const p = (t,r)=>[-9+r*Math.cos(t*Math.PI/18),1.52+r*Math.sin(t*Math.PI/18),-14.84];
    b.quad('#d5c8ae',p(i,1.345),p(i,1.615),p(i+1,1.615),p(i+1,1.345));
    if (i%3===0) {
      const x = -11+i*.25, y = 4.2-.17*(i%4);
      b.rod(dark,[x,y,-14.9],[x,5.3,-14.9],.009,.009,4);
      b.ball('glow:#ffba73',x,y,-14.9,.072,.097,.072,6);
    }
  }
  // Taupe border, triangular patches of skylight and fine paving joints.
  b.floor('stone:#dfdacd',5.35,12.92,7.26,6.16,.003);
  for (let row=0;row<4;row++) for (let col=0;col<2;col++) {
    const x = -1.17+col*1.86, z = 9.38+row*1.42;
    for (const k of sides) for (let j=0;j<3;j++) {
      const s = .025+j*.044, w = 1-2*s, t = 1-s, color = ['#c7bca9','#e1d2b7','#f4e4c8'][j];
      const p = (u,v)=>[x+.93*u*k,.002+j*.0015,z+.71*v*k];
      b.quad(color,p(-w,t),p(w,t),p(.03,.03+s),p(-.03,.03+s));
      b.quad(color,p(t,-w),p(t,w),p(.03+s,.03),p(.03+s,-.03));
    }
  }
  for (let i=-8;i<=8;i++) b.floor('#827c75',i*1.1,i<-1 ? 12.84 : 12.28,.009,i<-1 ? 6.27 : 7.4,.007);
  for (let i=0;i<16;i++) b.floor('#837e77',5.32,7.75-i*1.1,7.33,.012,.003);
  for (let i=0;i<7;i++) b.floor('#827c75',3.4,8.85+i*1.1,11.06,.009,.007);
}
