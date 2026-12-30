export const section = {
  title: 'Galleria at dusk · the illuminated cinema bay',
  fa: 'نورپردازی نمای گالریا در غروب؛ تابلو و سایه‌بان سینما',
  photos: [
    // Galleria Tehran, about-us gallery: commercial building and night elevation.
    'https://galleriatehran.com/wp-content/uploads/2026/05/1A3A5838-scaled.jpg',
    'https://galleriatehran.com/wp-content/uploads/2026/05/n6C3yM034Jz4UdhEYlrU.jpg',
    // Balad poi_photo-884987 and poi_photo-1171988: lettering, trims and fittings.
    'https://cdn.balad.ir/crowd-images/all/original/964a3337333d4569a74103914328580a-ei_1647160819456.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/c4f0c6789703478e91069247257d0f1c-IMG_20220908_113229.jpg'
  ],
  observed: 'A cool white halo outlines the winged G and raised lettering on the bowed stone wall. Six lamps follow the curved cornice; five sit further back between two dark rectangular openings. Warm light picks out the cinema frame and the fluted side pilasters.',
  estimated: 'The section starts at the ledge below the cinema board. Curvature, depths, fixture sizes and light falloff are estimates. The navy film-reel display follows the dusk photo; the other night view shows a different advertisement.',
  camera: [0.29, 0.55, 9.3], target: [0, 4.10, -0.27]
};

export function draw(b, sign) {
  const pale = 'stone:#efc990', tan = 'stone:#bc8c5c', shadow = 'stone:#71564a', joint = 'stone:#926d54';
  const gold = 'metal:#efb441', bronze = 'metal:#805022', iron = 'metal:#332f33', white = 'glow:#fff7d9';
  const bow = x => .28 - .13*x*x, wall = x => -2.16 + .096*Math.max(0, Math.abs(x)-2.5)**2;
  const sill = x => -1.62 + .043*x*x;
  // Sweep a stepped section along the two oppositely curved edges and the straight lintel.
  function cornice(w, base, curve, n) {
    const profile = [[0,0,'glow:#e9a759'],[.065,0,pale],[.1,.04,tan],[.14,.04,shadow],
      [.17,.085,pale],[.23,.085,tan],[.26,.14,pale],[.31,.14,shadow],[.32,.095,shadow],
      [.51,.095,tan],[.55,.14,shadow],[.6,.18,pale],[.64,.18,tan],[.68,.22,pale],[.74,.22,pale]];
    const pt = (x,k) => [x,base+profile[k][0],curve(x)+profile[k][1]];
    for (let i=0;i<n;i++) {
      const a = w*(2*i/n-1), c = w*(2*(i+1)/n-1);
      for (let k=0;k<profile.length;k++) {
        const back = x => k ? pt(x,k-1) : [x,base,-2.62];
        b.quad(profile[k][2],back(a),back(c),pt(c,k),pt(a,k));
      }
      b.quad(tan,pt(a,14),pt(c,14),[c,base+.74,-2.62],[a,base+.74,-2.62]);
    }
    for (const x of [-w,w]) b.quad(tan,[x,base,-2.62],pt(x,0),pt(x,14),[x,base+.74,-2.62]);
  }
  cornice(7.5,-.74,sill,40);
  cornice(4.14,4.18,x=>bow(x)+.15,40);
  cornice(7.5,9.34,()=>1.74,1);
  b.box(shadow,0,-.74,-2.82,20.8,10.82,.4);
  function cladding(w, n, lo, hi, curve) {
    for (let i=0;i<n;i++) {
      const x = w*(2*i/n-1), r = w*(2*(i+1)/n-1);
      const face = (k,a,c) => b.quad(k,[a,lo,curve(a)],[c,lo,curve(c)],[c,hi,curve(c)],[a,hi,curve(a)]);
      face(joint,x,x+.009);
      face(['stone:#c89462','stone:#ca9969','stone:#c19165'][i%3],x+.009,r);
    }
  }
  cladding(7.5,50,0,9.34,wall);
  cladding(4.12,28,4.92,9.34,bow);

  // Cool, deeply ribbed foreground shafts against the amber light from the recessed sides.
  for (const s of [-1,1]) {
    const x = s*4.25;
    b.box('stone:#756766',x,-.96,1.31,1.26,11.04,1.38);
    b.box('stone:#555464',x,-.96,2.025,1.24,11.04,.05);
    for (const f of [-1,1]) for (let i=0;i<6;i++) {
      b.box('stone:#706d78',x+f*(.175+i*.076),-.96,2.07,.049,11.04,.05);
      b.box(pale,x-s*.65,-.96,1.3+f*(.18+i*.078),.05,10.29,.047);
    }
    b.box(tan,s*8.95,-.74,-1.23,2.9,10.82,2.88);
    b.box(shadow,s*9.49,.08,.28,1.82,9.25,.25);
    for (let i=0;i<23;i++) b.box(joint,s*9.49,.09+i*.4,.419,1.82,.39,.03);
    for (const [px,width,z] of [[7.99,1,.41],[9.49,1.96,.53]]) {
      for (const [y,d,h,k] of [[-.74,0,.37,tan],[-.37,.11,.08,shadow],[-.29,.18,.19,tan],[-.1,.25,.1,pale],[9.31,.4,.74,tan]])
        b.box(k,s*px,y,-1,width+d,h,2*(1+z+d));
      b.box(iron,s*px,0,z+.13,.59,.075,.19);
      b.box(white,s*px,.075,z+.13,.54,.016,.105);
      // Flaring pools at the feet of the pilasters; relief continues through the colour changes.
      const levels = [0,.16,.4,.72,1.18,1.84,2.76,4.15,6.1,9.34];
      const wash = ['glow:#ffefb0','glow:#ffda8b','glow:#f9b85d','stone:#f5b25e','stone:#de9b53',tan,joint,shadow,'stone:#63555a'];
      for (let i=0;i<wash.length;i++) {
        const y = levels[i], h = levels[i+1]-y;
        if (px<9) {
          b.box(wash[i],s*px,y,.273,.7,h,.258);
          for (let j=-4;j<=4;j++) b.box(wash[i],s*px+j*.072,y,.419,.049,h,.042);
        } else {
          const a = .16+.12*y, c = .16+.12*(y+h);
          if (i<6) b.quad(wash[i],[s*px-a,y,.44],[s*px+a,y,.44],[s*px+c,y+h,.44],[s*px-c,y+h,.44]);
        }
      }
    }
  }
  function spot(x,y,z) {
    b.disc(iron,x,z,y-.018,.091,.091,.021,12);
    b.disc(gold,x,z,y-.024,.077,.077,.009,12);
    b.ball(white,x,y-.027,z,.063,.022,.063,8);
  }
  for (let i=-2.5;i<3;i++) spot(i*.91,4.18,bow(i*.91)-.15);
  for (let i=-2;i<=2;i++) {
    spot(i*.91,4.18,-1.78);
    // Reflected scallops stop at the projecting top rail of the poster.
    ['stone:#dfa65e','glow:#f5bc63','glow:#ffe08c',white].forEach((k,j)=>
      b.ball(k,i*.91,3.636,-2.148+j*.015,.4-.086*j,.23-.045*j,.008,10));
  }
  for (let i=-8;i<=8;i++) spot(i*.84,-.74,sill(i*.84)-.24);
  for (const x of [-2.2,2.2]) {
    b.box(bronze,x,4.159,-1.65,.49,.024,.75);
    b.box(iron,x,4.151,-1.65,.45,.014,.71);
    for (let i=-4;i<=4;i++) b.box('metal:#544538',x+i*.047,4.144,-1.65,.012,.01,.68);
  }

  // The cut metal emblem: two swept feathers on an open ring. The wider rear strip is the light return.
  function stroke(path, finish, depth) {
    const p = (i,s,d,pad) => {
      const [x,y,r] = path[i], a = path[Math.max(0,i-1)], c = path[Math.min(i+1,path.length-1)];
      const angle = Math.atan2(c[1]-a[1],c[0]-a[0]), u = x-s*(r+pad)*Math.sin(angle);
      return [u,7.77+y+s*(r+pad)*Math.cos(angle),bow(u)+d];
    };
    for (let i=1;i<path.length;i++) {
      for (const [d,r,k] of [[depth-.115,.105,'glow:#aec9ed'],[depth-.09,.048,'glow:#f3faff'],[depth,0,finish]]) {
        b.quad(k,p(i-1,-1,d,r),p(i,-1,d,r),p(i,1,d,r),p(i-1,1,d,r));
      }
      for (const s of [-1,1]) b.quad(bronze,p(i-1,s,depth,0),p(i,s,depth,0),p(i,s,depth-.09,0),p(i-1,s,depth-.09,0));
    }
  }
  for (const [start,arc,finish] of [[.33,.67,gold],[1,1.05,'metal:#585347']]) {
    stroke(Array.from({length:29},(_,i)=>{
      const t = Math.PI*(start+arc*i/28);
      return [.89*Math.cos(t),.89*Math.sin(t),.15];
    }),finish,.16);
  }
  stroke([[-.17,-.04,.008],[.12,.31,.09],[.43,.57,.15],[.95,.78,.13],[1.29,.98,.08],[1.58,1.26,.006]],gold,.18);
  stroke([[-.15,-.49,.008],[.2,-.12,.102],[.58,.13,.164],[1,.35,.155],[1.31,.56,.09],[1.56,.86,.006]],gold,.2);
  for (const [x,y,w,h,text] of [[-.74,5.83,3.2,.89,'Galleria'],[1.69,5.74,1.43,.56,'Center']]) {
    const yaw = Math.atan(.26*x);
    sign(x,y+.035,bow(x)+.051,w*1.04,h*1.14,'',text,'transparent','#f2faff',yaw);
    sign(x,y,bow(x)+.122,w,h,'',text,'transparent','#573b25',yaw);
  }

  // Stone reveal, brass liner, lamps and the blue cinema graphic.
  b.box(shadow,0,.22,-2.1,5.23,3.45,.14);
  b.box('glow:#101f53',0,.42,-2.006,4.75,3.04,.08);
  for (const s of [-1,1]) {
    b.box(pale,0,1.94+s*1.645-.074,-1.99,5.17,.148,.38);
    b.box(pale,s*2.51,.37,-1.99,.15,3.14,.38);
    b.box(gold,s*2.395,.409,-1.976,.081,3.06,.153);
    b.box(gold,0,1.91+s*1.532,-1.972,4.8,.06,.153);
    b.box('glow:#ccdded',0,1.94+s*1.42,-1.953,4.52,.016,.012);
    b.box('glow:#ccdded',s*2.26,.52,-1.953,.016,2.85,.012);
    for (let j=-4;j<=4;j++) b.ball(white,j*.505,1.94+s*1.53,-1.875,.037,.034,.032,6);
  }
  b.box('#171922',-1.08,1.62,-1.927,1.1,.86,.04);
  for (let j=0;j<2;j++) {
    const y = 2.45+j*.13, r = .23*(2*j-1);
    b.rod(iron,[-1.62,y,-1.89],[-.53,y+r,-1.89],.08,.08,6);
    for (let i=0;i<4;i++) {
      const x = -1.54+i*.26, u = y+r*(.08+i*.24);
      b.quad('#dbe3ee',[x,u+.066,-1.805],[x+.11,u+.066,-1.805],[x+.21,u-.066,-1.805],[x+.1,u-.066,-1.805]);
    }
  }
  for (let j=0;j<2;j++) {
    const x = -1.13-.24*j, y = 1.99-.14*j, z = -1.83+.096*j;
    b.ball(j?'metal:#b9c9dc':'metal:#798ba9',x,y,z,.431,.532,.044,24);
    for (let i=0;i<6;i++) b.ball('#152346',x+.288*Math.cos(i*Math.PI/3),y+.359*Math.sin(i*Math.PI/3),z+.033,.095,.123,.02,8);
    b.ball(iron,x,y,z+.04,.05,.058,.02,8);
  }
  b.box(white,1.07,1.75,-1.936,1.91,.013,.013);
  sign(1.07,2.37,-1.925,2.15,.83,'پردیس سینمایی گالریا','','transparent','#ffcd57',0);
  sign(1.07,1.34,-1.925,2.16,.33,'اکران به روزترین فیلم‌های ایران و جهان','','transparent','#edf5ff',0);
}
