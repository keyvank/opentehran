export const section = {
  title: 'Main hall · oval galleries and panoramic lifts',
  fa: 'تالار مرکزی مگامال؛ بالکن‌های بیضی و آسانسورهای شیشه‌ای',
  photos: [
    'https://www.flytoday.ir/blog/wp-content/uploads/2024/08/معرفی-مگامال-تهران.jpg',
    'https://static.neshanmap.ir/places/images/2bc/799090_2800590.jpeg',
    'https://safarmarket.com/blog/data/uploaded_files/c2ca0a582ae68cc99c128559.jpg',
    'https://intoday.ir/wp-content/uploads/2019/05/mega-mall-ekbatan-tehran.jpg',
    'https://api2.kojaro.com/media/2020-9-8fcba0d8-f075-4d80-802b-98cb86fc2c9c-67c46106c1067c5ba766d0b5?w=1920&q=75',
    'https://maghsad360.ir/wp-content/uploads/2025/08/magamall-3.webp'
  ],
  observed: 'Four curved white fascias with glass guards, twin bands on the round columns, three lift tracks, high side windows and an exposed roof lattice. Dark floor stripes flank the café, with planted booth dividers, shaded lamps and long orange Maral banners above.',
  estimated: 'Oval radii, 5.2 m storeys and roof spacing scaled from people and rails. Cove colours, café and banners combine different dates. Shop bays and the far ends of the galleries are compressed; lift positions and booth count are approximate.',
  camera: [0, 1.72, 14.5], target: [0, 8, -6.2]
};

export function draw(b, sign) {
  const ivory = 'stone:#e8ded1', trim = 'metal:#998e80', steel = 'metal:#666565', glass = 'glass:#bfdae0';
  const edge = 'plaster:#f6eee4', soffit = 'plaster:#dfd7c9', light = 'glow:#fff9ed', dark = '#353030';
  const sides = [-1, 1], H = 5.2, tau = Math.PI * 2;
  const panel = (key, x, y, z, w, h) => b.quad(key, [x-w/2,y,z], [x+w/2,y,z], [x+w/2,y+h,z], [x-w/2,y+h,z]);
  b.box('stone:#e4e1d9', 0,-.24,0,44,.24,52);
  for (let i=-12; i<=12; i++) {
    b.floor('#bfbdb5',0,i*2,44,.018,.004);
    if (Math.abs(i)<=10) b.floor('#bfbdb5',i*2,0,.018,52,.005);
  }
  for (const s of sides) for (let i=-5; i<=5; i++) b.floor('stone:#747673',s*7.9,i*3.4,11.8,.4,.006);

  // Ruled strips join the flared oval cut-out to the rectangular perimeter.
  function at(i, y, r) {
    const t = i*tau/48, c = Math.cos(t), s = Math.sin(t), m = Math.max(Math.abs(c),Math.abs(s));
    return r === null ? [22*c/m,y,26*s/m] : [(12+3*s*s+r)*c,y,(17.4+1.6*c*c+r)*s];
  }
  for (let i=0; i<48; i++) {
    const [x,,z] = at(i,0,1.65), column = i%4===0 && i!==36;
    for (const [r,d,h,mat] of [[-.35,1,.002,'stone:#dfdcd4'],[1,null,.003,'stone:#d4d0c8']])
      b.quad(mat,at(i,h,r),at(i+1,h,r),at(i+1,h,d),at(i,h,d));
    if (column) {
      b.lathe(ivory,x,z,0,[[.65,0],[.65,4*H-1.51]],12);
      b.disc('#bfb9ad',x,z,.008,.91,.91,.005,12);
      b.disc(trim,x,z,.015,.71,.71,.13,12);
    }
    for (let k=1; k<=4; k++) {
      const y = H*k, p = (h,r,j=i) => at(j,y+h,r);
      const strip = (mat,h,r,t,s=r) => b.quad(mat,p(h,r),p(h,r,i+1),p(t,s,i+1),p(t,s));
      strip(ivory,0,0,0,null);
      strip(edge,-1.23,0,0);
      strip('#a89d90',-1.23,0,-1.23,.26);
      strip(['glow:#63e7ad','#e3b2a1','#f5d399','#bcafda'][k-1],-1.51,.26,-1.23);
      strip(soffit,-1.51,.26,-1.51,null);
      for (const d of [1.18,3.8,6.45]) {
        const [u,h,v] = p(-1.525,d,i+.5);
        b.floor(light,u,v,.24,.24,h);
      }
      if (k===1 && i%2) for (const a of [.43,.57]) {
        const [u,h,v]=p(-1.36,.24,i+a);
        b.rod(dark,[u,h,v],[u*.993,h,v*.993],.102,.087,4);
      }
      if (column) {
        for (const h of [1.86,2.1]) b.lathe(trim,x,z,y-h,[[.656,0],[.656,.046]],12);
        b.lathe(trim,x,z,y-1.68,[[.65,0],[.85,.17]],12);
      }
      if (i>=34 && i<38) continue; // opening into the lift bank
      strip(glass,.045,.18,1.03,.095);
      for (const h of [.72,.88]) strip(steel,h,.11,h+.021);
      for (const [h,t,r,s] of [[.02,.68,.19,.19],[.68,1.06,.19,.065]])
        b.quad(steel,p(h,r),p(h,r,i+.046),p(t,s,i+.046),p(t,s));
      b.rod(trim,p(1.055,.065),p(1.055,.065,i+1),.046,.046,4);
    }
  }

  // Recessed display bays beyond the ring of columns.
  for (const s of sides) for (const end of [false,true]) {
    const count = end ? 6 : 8, span = (end ? 44 : 52)/count, depth = end ? 26 : 22;
    const point = (u,y,d) => end ? [u,y,s*(depth-d)] : [s*(depth-d),y,u];
    for (let k=0; k<4; k++) for (let j=0; j<count; j++) {
      const y=k*H, u=(j-(count-1)/2)*span, n=(j*3+k*4+(s+1)+Number(end))%7;
      const face = (key,d,a,h,w,dx=0) => {
        const q = (l,t) => point(u+dx+l*w/2,y+a+t*h,d);
        b.quad(key,q(-1,0),q(1,0),q(1,1),q(-1,1));
      };
      face(['#f8deb4','#9d7958','#eceddf','#596075','#fde4b8','#d4b8a5','#afc6c6'][n],0,0,H,span);
      face(n%2 ? dark : '#fbedd8',1.45,3,.69,span);
      face(light,1.47,2.91,.083,span-.34);
      face(soffit,1.49,0,3.7,.45,-span/2+.225);
      face(glass,1.45,.06,2.84,span-.45,.22);
      for (const v of [-2.4,.57,2.34]) face(steel,1.48,0,2.94,.055,v);
      face(n%2 ? '#835a42' : dark,.87,.06,.32,span*.46,-.88);
      if (n%3===0) {
        for (let a=0; a<3; a++) {
          face(steel,.76,.81+a*.58,.07,3.08,-.88);
          face(light,.75,.77+a*.58,.04,3.06,-.88);
          for (let m=0;m<3;m++) face([dark,'#ae513b','#fff5d5'][(m+a)%3],.65,.88+a*.58,.28,.58,m-1.86);
        }
      } else for (const v of [-1.65,-.48]) {
        const garment=[dark,'#9b4537','#fcf5e1','#60697b'][(n+Number(v< -1))%4];
        const cut = (h,w) => [point(u+v-w,h+y,.81),point(u+v+w,h+y,.81)];
        b.quad(garment,...cut(.68,.35),...cut(1.43,-.19));
        b.quad(garment,...cut(1.43,.19),...cut(1.93,-.33));
        face('#efe5cf',.81,1.93,.29,.21,v);
        for (const a of sides) face(dark,.8,.38,.31,.1,v+a*.11);
      }
    }
  }
  for (const s of sides) {
    b.floor('#bb4037',s*17.9,0,.36,42,H+.012);
    b.floor('#bb4037',0,s*21.18,36.16,.36,H+.012);
    b.box('#78746e',0,H*4,s*22.2,29,6.6,.24);
    b.box('metal:#67666a',s*14.5,H*4,0,.24,6.6,44.6);
    for (let j=-2; j<=2; j++) {
      const z=8.75*j;
      b.box('#a9b5c2',s*14.35,22.64,z,.08,3.09,7.44);
      for (let m=-2; m<=2; m++) b.box(steel,s*14.28,22.63,z+m*1.24,.1,3.1,.075);
      b.box(steel,s*14.27,24.38,z,.11,.08,7.44);
      b.box(light,s*14.17,22.1,z-3.98,.22,.21,.53);
    }
  }
  // Dark roof over silver, triangulated transverse trusses.
  b.box('#212631',0,27.38,0,29.3,.25,44.7);
  for (let j=-5; j<=5; j++) {
    const a=4*j;
    for (const h of [25.92,27.23]) b.box(trim,0,h,a,29,.103,.105);
    b.box(steel,2.8*j,27.28,0,.09,.08,44.4);
    for (let m=0; m<20; m++) {
      const joint = t => [-14.4+t*1.44,t%2 ? 25.97 : 27.28,a];
      b.rod('metal:#b9b8b2',joint(m),joint(m+1),.045,.045,3);
    }
  }

  // Four projecting piers frame three recessed, independently parked glass cars.
  b.box('metal:#474546',0,0,-17.77,7.65,24.98,2.4);
  b.box('stone:#b9ada2',0,24.84,-17.46,8,.91,3.25);
  for (const x of [-3.6,-1.2,1.2,3.6]) b.box('stone:#c7baab',x,0,-16.46,.63,24.84,1.02);
  for (const x of [-2.4,0,2.4]) {
    b.box('metal:#91877d',x,.08,-16.53,1.56,24.68,.22);
    for (const s of sides) b.box(dark,x+s*.822,.04,-16.25,.1,24.79,.16);
    for (let j=1; j<=4; j++) {
      const y=j*H+.41;
      panel(dark,x,y,-16.38,1.38,1.97);
      for (const s of sides) {
        panel((j+x)>2 ? '#e5d8b6' : '#bbb5a1',x+s*.309,y+.17,-16.36,.548,1.62);
        panel(light,x+s*.309,y+1.57,-16.35,.41,.068);
      }
      panel(glass,x,y,-16.33,1.35,1.94);
    }
    const y = x===0 ? 18.89 : 20.72;
    b.box('metal:#303237',x,y,-16.23,1.65,3.67,.42);
    for (const d of [-.47,0,.47]) panel('metal:#84919c',x+d,y+.52,-15.99,.412,2.54);
    panel(glass,x,y+.51,-15.95,1.44,2.56);
    for (const h of [.28,1.34,3.25]) b.box(trim,x,y+h,-15.96,1.65,.103,.14);
  }
  // Hanging banner pairs, with the tall white lettering running up the fabric.
  const strokes = {M:'60428', A:'63158 35', R:'60253 48', L:'068', E:'2068 35', T:'02 17', H:'60 35 28'};
  for (const s of sides) for (const [u,z] of [[10.25,-2.6],[7.95,-10.65]]) {
    const x=s*u;
    b.box(steel,x+s*1.14,9.21,z,4,.086,.073);
    panel('fabric:#c45a38',x,2.35,z,1.46,6.87);
    for (const h of [2.4,2.62]) panel('#803324',x,h,z+.017,1.43,.055);
    sign(x,8.35,z+.022,1.36,.44,'مارال چرم','','transparent','#441a19');
    for (const [j,c] of [...'MARAL LEATHER'].entries()) for (const path of (strokes[c] || '').split(' ')) {
      const pt = a => [x+.21*(Math.floor(a/3)-1),3.12+j*.352+(a%3)*.125,z+.047];
      for (let i=1; i<path.length; i++) b.rod('#fff6ed',pt(+path[i-1]),pt(+path[i]),.037,.037,3);
    }
  }
  sign(-3.67,3.35,24.48,5.1,.56,'مارال چرم','Maral Leather','#372821','#ffbb64',Math.PI);
  sign(3.67,H+3.36,24.48,3.85,.55,'','ROJA','#394352','#fffaf2',Math.PI);

  // The café occupies the wood island, leaving the striped stone aisles clear.
  const wood='wood:#51362c', stone='stone:#675948', seat='fabric:#dbbc98';
  b.floor('#9e9688',0,-7.65,8.66,17.1,.011);
  b.box(wood,0,.012,-7.65,8.31,.09,16.86);
  b.box('wood:#31221e',0,.1,-15.65,7.55,3.29,.49);
  for (let j=0; j<12; j++) {
    const petal = (t,r) => [Math.cos(t)*r,2.09+Math.sin(t)*r,-15.31];
    const t=j*tau/12;
    b.quad('metal:#c48642',petal(t,.22),petal(t-.26,.48),petal(t,.71),petal(t+.26,.48));
  }
  b.box(stone,0,.1,-13.7,6.2,1.02,1.04);
  b.box(wood,0,1.12,-13.7,6.35,.105,1.22);
  for (let j=0; j<6; j++) for (const s of sides)
    b.rod(wood,[-.775+j*.31-s*.155,.16,.28],[-.775+j*.31+s*.155,1.13,.28],.022,.022,4);
  for (const s of sides) {
    b.box(dark,s*2.28,1.54,-15.35,2.32,1.31,.12);
    for (let j=0;j<6;j++) panel('#ac967a',s*2.28,1.73+.17*j,-15.28,1.39+.22*Math.sin(5*j),.043);
    b.box(stone,s*3.93,.11,-6.02,.31,1.02,12.72);
    for (let j=0; j<5; j++) {
      const x=s*2.46, z=.18-3.12*j;
      b.box(stone,x,.11,z,3.14,1.02,.34);
      b.box(wood,x,1.09,z,3.19,.065,.37);
      for (let n=0; n<26; n++) {
        const u=x-1.45+n*.116, t=u+.19*Math.sin(n*7), h=1.35+.17*Math.sin(n*4);
        b.quad(n%2 ? '#617039' : '#89934e',[u,1.12,z],[u+.09,1.12,z],[t+.014,h,z+.15],[t,h,z+.15]);
      }
      if (j===4) continue;
      for (const d of [-1,1]) {
        b.box(seat,x,.11,z-1.56+d*.98,2.08,.44,.67);
        b.box(seat,x,.55,z-1.56+d*1.24,2.08,.47,.16);
      }
      b.box(dark,x,.115,z-1.56,.19,.7,.19);
      b.box(ivory,x,.81,z-1.56,1.72,.09,.85);
      const u=s*(j%2 ? 3.84 : 1.03);
      b.rod(trim,[u,1.08,z],[u,1.94,z],.024,.024,5);
      b.disc('glow:#ffe59c',u,z,1.69,.2,.2,.043,8);
      b.lathe('glow:#ffc36a',u,z,1.73,[[.258,0],[.133,.27]],10);
    }
  }
}
