// Monologue Cafe (کافه مونولوگ), Enghelab St at Kolej / Pol-e Kolej, Tehran.
// Branch identified at 35.701584, 51.413228 (Google Maps place "کافه مونولوگ" / "Monologue Cafe",
// 0x3f8e0183bd1c51e5:0xb044c61ce63479c1, Enghelab St PC27+J7Q; OSM cafe node 7 m away).
// 8 verified Google Maps photos inspected (target/refs/e62/gphotos/0..7):
// facade night view with round COFFEE neon, white coffee line-neon, glass doors and bronze shelf wall;
// main hall fresco ceiling, brass/crystal chandelier, galvanised spiral duct, exposed brick, framed
// pictures, ivy, mezzanine rail/sunflowers, cream tile floor, bentwood chairs and kilim chairs;
// terracotta wall with wall-mounted black torso/hands, microphones and planter; teal lounge nook with
// birdcage chair, black horse, tufted leather armchair, pleated sconces, cloud ceiling with blue LEDs.
export const venue = {
  name: 'Monologue Cafe', fa: 'کافه مونولوگ',
  photos: [
    'https://www.google.com/maps/place/%DA%A9%D8%A7%D9%81%D9%87+%D9%85%D9%88%D9%86%D9%88%D9%84%D9%88%DA%AF/@35.701584,51.4132281,17z/data=!4m2!3m1!1s0x3f8e0183bd1c51e5:0xb044c61ce63479c1',
    'https://www.google.com/maps/place/%DA%A9%D8%A7%D9%81%D9%87+%D9%85%D9%88%D9%86%D9%88%D9%84%D9%88%DA%AF/@35.701584,51.4132281,17z/data=!4m2!3m1!1s0x3f8e0183bd1c51e5:0xb044c61ce63479c1/photos?hl=en',
    // 8 downloaded place/review photos in target/refs/e62/gphotos: 0 purple iced drink,
    // 1 night facade + COFFEE neon, 2 brick hall + duct + chandelier, 3 latte + cookie,
    // 4 hall + sunflowers/balcony + kilim chairs, 5 club sandwich, 6 torso/mics wall, 7 teal nook.
  ],
  observed: 'Exact Enghelab/Kolej branch listed by Google as کافه مونولوگ / Monologue Cafe, website cafemonolog.ir, phone 0912 316 3597, open 07:00–24:00. Night facade: full-height dark-framed glazing with transoms, central aluminium-framed glass double door with white script Cafe Monologue, round black-backed hanging neon sign with pink ring, red cup, cyan steam and cyan COFFEE, white line-art coffee cup/moka/jar on left pane; right pane reveals tall dark shelving crowded with bronze figurines against warm timber backing. Main hall: sepia/rose Renaissance printed ceiling with concentric medallions, brass/crystal chandelier, exposed galvanised spiral duct with round vents and vertical drop, brick walls with framed classical paintings and picture lights, vertical ivy strips, balcony rail with potted vines and sunflowers, cream square-tile floor, black bentwood chairs and dark square pedestal tables, plus a raised area with woven kilim-striped chairs. Rear-left terracotta wall has a black mounted male torso bust and two hands, three red-foam microphone stands, a grey tripod planter bowl, and a floating shelf with model motorcycle, dried-grass vases, Persian calligraphy frame, cup, silver urn and spotlight. Rear-right teal lounge: black curtain, black arched birdcage chair, black horse sculpture, black tufted leather club chair, pleated black wall sconces, gold round mirror, recessed shelf with white vases/greenery, textured cloud ceiling with blue LED patches, red candle cylinder on black side table.',
  estimated: 'No floor plan or measured dimensions are published; footprint 7.2 x 10.8 m and 4.15 m ceiling are inferred from furniture/corridor proportions. The photographed zones (main brick hall, rear-left sculptural wall, rear-right teal nook) are compressed into one logical room with estimated adjacency, mezzanine depth and window bay counts; exact table/chair counts, some shelf figurines, painting motifs, calligraphy strokes, ceiling mural pattern and food/drink props are stylised. Unobserved exterior beyond the glazed frontage, back-of-house, and upper storey are understated.',
  width: 7.2, depth: 10.8, entry: 0,
  eye: [0.15, 5.6, 0.10], aim: [0.05, -1.2],
  solids: [
    [-3.6,-5.4,.15,5.4],[3.6,-5.4,.15,5.4],[0,-10.8,3.6,.15],
    [-2.25,0,1.35,.12],[2.25,0,1.35,.12],[3.33,-1.85,.30,1.45],
    [-2.35,-2.15,.68,.70],[-2.55,-4.5,.88,.58],[-2.55,-7.0,.88,.58],[1.65,-4.3,.88,.58],
    [.55,-8.65,1.52,1.12],[-.95,-3.05,.42,.42],[-2.15,-9.85,.50,.50],
    [2.95,-9.6,.62,1.22],[2.92,-8.95,.50,.50],
  ],
};
export function draw(b, sign) {
  const {sin,cos,sqrt,PI,floor}=Math, tau=2*PI;
  const box=(...a)=>b.box(...a), rod=(k,a,c,r=.02,e=r,n=6)=>b.rod(k,a,c,r,e,n),
    quad=(...a)=>b.quad(...a), ball=(k,x,y,z,rx,ry,rz,n=8)=>b.ball(k,x,y,z,rx,ry,rz,n),
    disc=(k,x,z,y,rx,rz,h,n=12)=>b.disc(k,x,z,y,rx,rz,h,n),
    lathe=(k,x,z,y,p,n=12)=>b.lathe(k,x,z,y,p,n),
    f=i=>{const s=sin(i*127.1+311.7)*43758.5453;return s-floor(s);};
  const brick='brick:#8d4838', brick2='brick:#7b3c30', plaster='plaster:#b57e68',
    cream='plaster:#e7ddcc', terracotta='plaster:#b6654a', teal='plaster:#1f6067',
    teal2='plaster:#194e54', dark='metal:#231f1d', black='metal:#151414',
    wood='wood:#4a2a1a', wood2='wood:#6b3f24', woodD='wood:#2c1b13',
    bronze='metal:#4c3c2e', bronze2='metal:#746044', brass='metal:#b28c45',
    gold='metal:#c8a458', steel='metal:#b9bfc0', duct='metal:#8b9391',
    glowW='glow:#ffd79a', glowC='glow:#cfeeff', glowP='glow:#ff4564', glowB='glow:#54bfff',
    leafs=['plaster:#365b31','plaster:#456d38','plaster:#2c4c2a','plaster:#567a42'],
    tileF='tile:#d9d1c1';

  // ---------- shell, floor, ceiling ----------
  b.floor(tileF,0,-5.4,7.2,10.8,0);
  box('concrete:#8b8376',0,-.12,-5.4,7.2,.12,10.8);
  box(brick,-3.55,0,-5.4,.10,4.35,10.8);
  box(brick,3.55,0,-5.4,.10,4.35,10.8);
  box(brick2,0,0,-10.75,7.2,4.35,.10);
  quad('plaster:#8b6b63',[-3.6,4.15,-10.8],[3.6,4.15,-10.8],[3.6,4.15,0],[-3.6,4.15,0]);
  box('concrete:#6f685e',0,4.15,-5.4,7.3,.22,10.9);
  // floor tile border lines
  for(const z of [-1.45,-7.55]) box('tile:#596460',0,.002,z,6.5,.007,.09);
  for(const x of [-3.15,3.15]) box('tile:#596460',x,.002,-5.35,.09,.007,7.7);

  // ---------- Renaissance ceiling medallions and gilded ribs ----------
  const ceilPanel=(k,x0,z0,x1,z1,y=4.105)=>quad(k,[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]);
  ceilPanel('plaster:#9a7e73',-3.28,-10.5,3.28,-.25);
  const med=(x,z,r,n=10)=>{
    ball('plaster:#6e5552',x,4.105,z,r,.025,r,n);
    ball('plaster:#b39a89',x,4.080,z,r*.80,.022,r*.80,Math.max(5,n-2));
    ball('plaster:#8d6461',x,4.052,z,r*.55,.018,r*.55,Math.max(4,n-4));
    ball('plaster:#5f6b73',x,4.028,z,r*.30,.016,r*.30,4);
  };
  for(const z of [-2.2,-5.15,-8.1]) med(0,z,1.04,10);
  for(const x of [-2.15,2.15]) for(const z of [-3.65,-6.65]) med(x,z,.55,6);
  for(const z of [-1.1,-9.3]) for(const x of [-2.25,2.25]) med(x,z,.34,5);
  const rib='metal:#b2925d', rib2='plaster:#c5ab95';
  for(const x of [-3.25,3.25]) box(rib2,x,4.09,-5.38,.075,.035,10.4);
  for(const z of [-.22,-10.53]) box(rib2,0,4.09,z,6.55,.035,.075);
  for(const x of [-1.58,1.58]) box(rib,x,4.095,-5.38,.035,.03,10.3);
  for(const z of [-3.2,-7.1]) box(rib,0,4.095,z,6.4,.03,.035);
  for(const x of [-2.95,2.95]) for(const z of [-1.0,-4.4,-8.3]) box(rib2,x,4.09,z,.18,.03,.18);

  // ---------- left wall: brick, paintings, ivy ----------
  const framePic=(zc,w,h,yc,seed)=>{
    const x=-3.485, frame='wood:#5a3a22';
    box(frame,x,yc-h/2,zc,.055,.065,w); box(frame,x,yc+h/2,zc,.055,.065,w);
    box(frame,x,yc,zc-w/2,.055,h,.065); box(frame,x,yc,zc+w/2,.055,h,.065);
    box(gold,x-.005,yc-h/2+.03,zc,.04,.02,w-.06); box(gold,x-.005,yc+h/2-.03,zc,.04,.02,w-.06);
    box('plaster:#cbb79f',x-.012,yc-h/2+.055,zc,.035,h-.11,w-.11);
    const cols=['plaster:#8d5b54','plaster:#556c7c','plaster:#bf9a67','plaster:#6e7f68'];
    for(let i=0;i<4;i++) box(cols[(i+seed)%4],x+.011,yc-.18+.09*sin(i*3+seed),zc-w*.28+i*w*.17,
      .012,.22+.07*cos(i+seed),w*.11);
    box('wood:#3b2416',-3.41,yc+h/2+.11,zc,.035,.16,.035);
    ball(glowW,-3.39,yc+h/2+.07,zc,.065,.035,.075,4);
  };
  framePic(-3.15,.78,.68,2.32,1); framePic(-5.05,.86,.72,2.36,2); framePic(-6.95,.78,.66,2.30,3);
  const leafZ=(k,x,y,z,w,h)=>quad(k,[x,y-h/2,z],[x+w,y,z],[x,y+h/2,z],[x-w,y,z]);
  const leafX=(k,x,y,z,w,h)=>quad(k,[x,y-h/2,z],[x,y,z+w],[x,y+h/2,z],[x,y,z-w]);
  const vineWall=(z,y0,len,seed)=>{
    const x=-3.465; rod('plaster:#30482a',[x,y0,z],[x+.015,y0-len,z+.06*sin(seed)],.014,.01,5);
    for(let j=0;j<9;j++){const yy=y0-.12-j*len/9, zz=z+.06*sin(seed)+.055*sin(j*2.1+seed);
      leafX(leafs[(j+seed)%4],x+.02,yy,zz,.052,.078);}
  };
  for(const [z,y0,len,s] of [[-2.05,2.75,1.95,1],[-4.1,2.85,2.05,2],[-6.0,2.8,1.85,3],[-8.05,2.6,1.4,4]]) vineWall(z,y0,len,s);
  for(const z of [-3.85,-5.9]) box('plaster:#ccb9a1',-3.47,1.0,z,.06,.08,.5);

  // ---------- right wall: stone feature and vertical garden ----------
  const stoneCols=['stone:#8a877d','stone:#b3ab9b','stone:#75756e','stone:#c7beaa','stone:#9d978a'];
  for(let r=0;r<5;r++) for(let c=0;c<4;c++){
    const i=r*7+c*3, z=-4.62-c*.44-.05*(r%2), y=.18+r*.47;
    box(stoneCols[i%5],3.43-.025*sin(i),y,z,.16,.43,.39+.03*cos(i*2));
  }
  box('metal:#242526',3.47,.22,-7.35,.07,2.35,1.55);
  for(let r=0;r<5;r++) for(let c=0;c<4;c++){
    const y=.45+r*.45, z=-6.78-c*.36;
    leafX(leafs[(r+c)%4],3.41,y+ .03*sin(r*3+c),z,.085,.12);
  }
  ball('plaster:#6a8b52',3.40,2.42,-7.3,.16,.13,.35,7);
  vineWall(-8.2,2.6,1.2,5);

  // ---------- facade: full-height glazing, black mullions, aluminium door ----------
  box('stone:#5c5850',0,0,-.02,7.2,.13,.28);
  box('plaster:#4d5048',0,3.88,-.02,7.2,.50,.32);
  box('metal:#252624',0,3.80,-.02,7.1,.09,.26);
  box('metal:#1d1e1c',0,.13,-.02,7.1,.10,.18);
  quad('glass:#a9c2c7',[-3.48,.16,-.025],[3.48,.16,-.025],[3.48,3.80,-.025],[-3.48,3.80,-.025]);
  for(const x of [-3.53,3.53]) box('metal:#1b1c1b',x,0,-.02,.12,3.88,.20);
  for(const x of [-2.36,2.36]) box('metal:#1b1c1b',x,.15,-.02,.085,3.68,.13);
  box('metal:#1d1e1c',0,2.59,-.02,7.0,.085,.14);
  // aluminium-framed central double glass door
  for(const s of [-1,1]) box(steel,s*.92,0,-.01,.075,2.55,.10);
  box(steel,0,2.38,-.01,1.91,.09,.10);
  box(steel,0,.02,-.01,1.91,.07,.11);
  box(steel,0,.08,-.005,.045,2.38,.09);
  for(const s of [-1,1]){
    rod(steel,[s*.12,.92,.09],[s*.12,1.48,.09],.018,.018,7);
    for(const y of [.97,1.43]) rod(steel,[s*.12,y,.04],[s*.12,y,.09],.012,.012,6);
  }
  // top fascia medallion (stylised M)
  ball('metal:#343731',0,4.13,.14,.23,.23,.045,14);
  const Mpts=[[-.11,4.04],[ -.11,4.22],[-.045,4.11],[0,4.2],[.045,4.11],[.11,4.22],[.11,4.04]];
  for(let i=0;i<Mpts.length-1;i++) rod(gold,[Mpts[i][0],Mpts[i][1],.18],[Mpts[i+1][0],Mpts[i+1][1],.18],.012,.012,4);
  // white line-neon coffee illustrations on left pane
  const neon=(a,c,r=.012)=>rod('glow:#d8f2ff',a,c,r,r,4);
  const seg=(cx,cy,pts,closed=false)=>{for(let i=0;i<pts.length-(closed?0:1);i++){
    const a=pts[i],c=pts[(i+1)%pts.length];
    neon([cx+a[0],cy+a[1],-.07],[cx+c[0],cy+c[1],-.07]);}};
  // cup and saucer
  seg(-2.83,1.62,[[-.17,.21],[-.14,-.07],[-.08,-.17],[.08,-.17],[.14,-.07],[.17,.21]]);
  seg(-2.83,1.62,[[.17,.12],[.28,.10],[.29,-.04],[.15,-.05]]);
  neon([-3.09,1.38,-.07],[-2.57,1.38,-.07]);
  seg(-2.83,1.62,[[-.12,.28],[-.09,.37],[-.12,.46]]);
  seg(-2.83,1.62,[[0,.28],[.03,.37],[0,.46]]);
  seg(-2.83,1.62,[[.11,.28],[.14,.37],[.11,.46]]);
  // moka pot
  seg(-2.15,1.55,[[-.14,-.22],[.14,-.22],[.20,-.06],[.11,.05],[-.11,.05],[-.20,-.06]],true);
  seg(-2.15,1.55,[[-.11,.05],[.11,.05],[.08,.20],[-.08,.20]],true);
  seg(-2.15,1.55,[[-.08,.20],[.08,.20]],true);
  neon([-2.15,1.87,-.07],[-2.15,1.98,-.07]);
  seg(-2.15,1.55,[[.20,.0],[.30,.03],[.28,-.10],[.17,-.10]]);
  seg(-2.15,1.55,[[-.19,-.02],[-.30,-.02],[-.29,-.17],[-.18,-.17]]);
  // coffee jar with bean emblem
  seg(-1.48,1.55,[[-.14,-.16],[-.16,-.04],[-.16,.14],[-.13,.19],[.13,.19],[.16,.14],[.16,-.04],[.14,-.16]],true);
  seg(-1.48,1.55,[[-.12,.22],[.12,.22]]);
  neon([-1.57,1.80,-.07],[-1.39,1.80,-.07]);
  seg(-1.48,1.53,[[-.05,.05],[.05,-.05],[.05,-.06],[-.05,.06]],true);
  neon([-1.50,1.47,-.07],[-1.46,1.59,-.07]);
  // hanging round COFFEE neon sign inside the transom
  const nx=.18, ny=3.02, nz=-.56;
  for(const s of [-1,1]) rod(dark,[nx+s*.22,4.15,nz],[nx+s*.22,ny+.54,nz],.016,.016,5);
  ball('metal:#1c1b1a',nx,ny,nz,.57,.57,.06,20);
  const ringXY=(k,cx,cy,cz,r,rad,seg=22)=>{for(let i=0;i<seg;i++){
    const a=i*tau/seg,c=(i+1)*tau/seg;
    rod(k,[cx+r*cos(a),cy+r*sin(a),cz],[cx+r*cos(c),cy+r*sin(c),cz],rad,rad,4);}};
  const ringXZ=(k,cx,cy,cz,r,rad,seg=22)=>{for(let i=0;i<seg;i++){
    const a=i*tau/seg,c=(i+1)*tau/seg;
    rod(k,[cx+r*cos(a),cy,cz+r*sin(a)],[cx+r*cos(c),cy,cz+r*sin(c)],rad,rad,4);}};
  ringXY('metal:#555149',nx,ny,nz+.03,.568,.026,24);
  ringXY(glowP,nx,ny,nz+.10,.46,.017,24);
  // coffee cup icon inside neon ring
  const cupPts=[[-.17,.11],[-.13,-.05],[.10,-.05],[.17,.11]];
  for(let i=0;i<cupPts.length-1;i++) rod(glowP,[nx+cupPts[i][0],ny+cupPts[i][1],nz+.10],
    [nx+cupPts[i+1][0],ny+cupPts[i+1][1],nz+.10],.016,.016,5);
  rod(glowP,[nx-.18,ny+.11,nz+.10],[nx+.18,ny+.11,nz+.10],.016,.016,5);
  rod(glowP,[nx-.26,ny-.14,nz+.10],[nx+.26,ny-.14,nz+.10],.016,.016,5);
  const hpts=[[.17,.07],[.28,.08],[.29,-.02],[.15,-.03]];
  for(let i=0;i<hpts.length-1;i++) rod(glowP,[nx+hpts[i][0],ny+hpts[i][1],nz+.10],
    [nx+hpts[i+1][0],ny+hpts[i+1][1],nz+.10],.014,.014,4);
  for(const dx of [-.10,0,.10]) rod(glowC,[nx+dx,ny+.17,nz+.10],[nx+dx+.025,ny+.26,nz+.10],.014,.014,4),
    rod(glowC,[nx+dx+.025,ny+.26,nz+.10],[nx+dx-.012,ny+.35,nz+.10],.014,.014,4);
  sign(nx,ny-.275,nz+.14,.67,.17,'','COFFEE','transparent','#dff8ff',0);
  sign(0,1.05,.07,1.18,.25,'','Cafe Monologue','transparent','#d5efff',0);

  // ---------- right-front tall bronze figurine shelving ----------
  box('wood:#6b3b24',3.475,.08,-1.85,.07,3.58,2.8);
  const shelfY=[.48,1.03,1.58,2.13,2.68,3.20,3.62];
  for(const y of shelfY){
    box('wood:#3a2418',3.28,y,-1.85,.33,.045,2.75);
    box(glowW,3.42,y+.015,-1.85,.025,.018,2.55);
    for(const z of [-.55,-1.45,-2.3,-3.15]) box(black,3.24,y-.34,z,.05,.38,.05);
  }
  for(const z of [-.53,-1.16,-1.8,-2.45,-3.14]) box(black,3.22,.06,z,.055,3.6,.055);
  for(const z of [-.5,-3.15]) for(const y of [.6,1.7,2.7]) rod(black,[3.22,y,z],[3.42,y+.55,z],.016,.016,4);
  const fig=(x,y,z,i)=>{
    const km=['metal:#4b3c2e','metal:#6d573e','metal:#35302b','metal:#8a6d43'][i%4], s=f(i+3);
    if(i%5===0){ // standing figure
      box(km,x,y,z,.12,.025,.12); rod(km,[x,y+.02,z],[x,y+.22,z],.042,.05,6);
      ball(km,x,y+.30,z,.045,.075,.045,4); ball(km,x,y+.38,z,.04,.045,.04,4);
      rod(km,[x,y+.22,z],[x-.06,y+.10,z+.04],.018,.016,4);
    } else if(i%5===1){ // horse / animal
      ball(km,x,y+.19,z,.10,.055,.055,4);
      for(const u of [-.06,.06]) for(const v of [-.03,.035]) rod(km,[x+u,y+.15,z+v],[x+u,y,z+v],.016,.012,4);
      rod(km,[x+.07,y+.21,z],[x+.13,y+.32,z],.026,.02,5); ball(km,x+.14,y+.34,z,.035,.045,.028,4);
    } else if(i%5===2){ // bust
      box(km,x,y,z,.16,.045,.16); ball(km,x,y+.13,z,.07,.085,.055,4);
      ball(km,x,y+.26,z,.055,.07,.055,4);
    } else if(i%5===3){ // dancer limbs
      box(km,x,y,z,.12,.025,.12); rod(km,[x,y+.03,z],[x+.03,y+.26,z],.028,.02,5);
      ball(km,x+.03,y+.31,z,.04,.045,.04,4);
      rod(km,[x+.02,y+.23,z],[x-.13,y+.37,z+.03],.016,.011,4);
      rod(km,[x+.02,y+.23,z],[x+.16,y+.12,z-.02],.016,.011,4);
    } else { // vase / urn
      lathe(km,x,z,y,[[.035,0],[.055,.045],[.065,.12],[.035,.19],[.045,.22]],7);
    }
  };
  let fi=0;
  for(const y of [.525,1.075,1.625,2.175,2.725,3.245]){
    for(const z of [-.92,-1.55,-2.2,-2.8]){
      if((fi*7+Math.floor(y*10))%4!==0) fig(3.26+.025*sin(fi),y,z,fi);
      fi++;
    }
  }
  for(const z of [-.8,-1.35,-2.0,-2.65]) fig(3.33,3.645,z,fi++);

  // ---------- chandelier, industrial duct and standing fan ----------
  const chx=-1.15, chz=-5.0;
  rod(brass,[chx,4.15,chz],[chx,3.72,chz],.024,.018,6);
  lathe(brass,chx,chz,3.56,[[.02,0],[.16,.05],[.12,.12],[.22,.18],[.06,.25]],10);
  ringXZ(brass,chx,3.48,chz,.44,.026,16);
  ringXZ(brass,chx,3.26,chz,.30,.022,14);
  for(let i=0;i<10;i++){
    const a=i*tau/10, ex=chx+.54*cos(a), ez=chz+.54*sin(a);
    rod(brass,[chx+.08*cos(a),3.54,chz+.08*sin(a)],[ex,3.49,ez],.018,.014,5);
    rod(brass,[ex,3.49,ez],[ex,3.39,ez],.016,.012,4);
    lathe(glowW,ex,ez,3.30,[[.025,0],[.055,.04],[.045,.10],[0,.13]],5);
    ball(glowW,ex,3.37,ez,.05,.045,.05,4);
    rod('glass:#e5efea',[ex,3.28,ez],[ex+.02*cos(a),3.15,ez+.02*sin(a)],.016,.01,4);
    ball(glowW,ex+.02*cos(a),3.12,ez+.02*sin(a),.025,.035,.025,4);
  }
  for(let i=0;i<10;i++){
    const a=i*tau/10+.3, ex=chx+.32*cos(a), ez=chz+.32*sin(a);
    rod(brass,[chx+.04*cos(a),3.24,chz+.04*sin(a)],[ex,3.20,ez],.013,.011,4);
    rod('glass:#e5efea',[ex,3.19,ez],[ex,3.07,ez],.014,.009,4);
  }
  // spiral galvanised duct along the right ceiling
  const dx=1.62, dy=3.48;
  for(let i=0;i<7;i++){
    const z0=-.35-i*1.12, z1=z0-1.12;
    rod(duct,[dx,dy,z0],[dx,dy,z1],.255,.255,10);
    rod('metal:#646b6a',[dx,dy,z1],[dx,dy,z1-.07],.275,.275,10);
  }
  rod(duct,[dx,dy,-3.25],[dx,2.48,-3.25],.235,.235,10);
  rod('metal:#6a7170',[dx,2.55,-3.25],[dx,2.44,-3.25],.26,.26,10);
  lathe('metal:#3b403f',dx,-3.25,2.42,[[.20,0],[.21,.04],[.12,.07],[0,.09]],10);
  for(const z of [-1.4,-4.2,-5.9,-6.9]){
    rod('metal:#4e5554',[dx-.05,dy-.18,z],[dx-.50,dy-.22,z],.17,.17,10);
    rod('metal:#303534',[dx-.50,dy-.22,z-.015],[dx-.52,dy-.22,z],.13,.13,10);
  }
  // tall black pedestal fan in the aisle side
  const fx=-.95, fz=-3.05;
  lathe(black,fx,fz,0,[[.24,0],[.22,.04],[.12,.09],[.04,.14],[.035,1.35],[.08,1.40]],10);
  rod(black,[fx,1.40,fz],[fx,1.43,fz-.12],.075,.075,8);
  ringXY('metal:#20211f',fx,1.66,fz-.12,.34,.022,16);
  for(let i=0;i<8;i++){const a=i*tau/8; rod('metal:#292a28',[fx+.06*cos(a),1.66+.06*sin(a),fz-.13],
    [fx+.33*cos(a),1.66+.33*sin(a),fz-.13],.012,.012,4);}
  for(let i=0;i<3;i++){const a=i*tau/3; quad('metal:#3a3c39',[fx,1.66,fz-.11],
    [fx+.28*cos(a),1.66+.12*sin(a),fz-.11],[fx+.28*cos(a+.35),1.66+.12*sin(a+.35),fz-.11],
    [fx+.06*cos(a+.2),1.66+.05*sin(a+.2),fz-.11]);}

  // ---------- rear balcony, rail, vines, sunflowers ----------
  box('wood:#45291a',-.58,2.86,-10.19,5.76,.14,1.0);
  box('wood:#2b1c14',-.58,3.72,-9.72,5.72,.07,.09);
  box('wood:#3a2519',-.58,3.02,-9.72,5.72,.05,.07);
  for(let x=-3.35;x<=2.23;x+=.235) rod(black,[x,3.04,-9.72],[x,3.73,-9.72],.012,.012,4);
  for(const x of [-3.38,-1.9,-.45,1.02,2.24]){
    box(dark,x,2.86,-9.72,.075,.95,.075); ball(brass,x,3.82,-9.72,.07,.06,.07,6);
  }
  const pot=(x,z,y,sc=1)=>{
    lathe('plaster:#b9aa94',x,z,y,[[.09*sc,0],[.14*sc,.12*sc],[.12*sc,.20*sc]],8);
    for(let j=0;j<6;j++){const a=j*1.9; leafZ(leafs[j%4],x+.10*cos(a)*sc,y+.26*sc+j*.025*sc,
      z+.10*sin(a)*sc,.07*sc,.12*sc);}
  };
  for(const [x,z] of [[-3.05,-10.15],[-2.35,-9.95],[-1.25,-10.3],[-.25,-10.05],[.75,-10.25]]) pot(x,z,3.0,1.0);
  const sunflower=(x,z,y)=>{
    rod('plaster:#3c5b2e',[x,y,z],[x+.05,y+.72,z],.02,.016,5);
    leafZ('plaster:#476e37',x+.04,y+.3,z,.09,.16);
    for(let i=0;i<8;i++){const a=i*tau/8, cx2=x+.05+.11*cos(a), cy2=y+.80+.10*sin(a),
      tx=-sin(a)*.045, ty=cos(a)*.045, rx=cos(a)*.065, ry=sin(a)*.065;
      quad('plaster:#e7b52e',[cx2-tx-rx,cy2-ty-ry,z],[cx2+tx-rx,cy2+ty-ry,z],
        [cx2+tx+rx,cy2+ty+ry,z],[cx2-tx+rx,cy2-ty+ry,z]);}
    ball('plaster:#5a3a1d',x+.05,y+.80,z,.055,.055,.055,5);
  };
  sunflower(1.45,-9.9,3.02); sunflower(1.78,-10.25,3.12); sunflower(1.08,-10.38,2.85);
  const vineX=(x,z,y0,len,seed)=>{
    rod('plaster:#2f4829',[x,y0-.02,z],[x+.16*sin(seed),y0-len,z+.03],.015,.01,5);
    for(let j=0;j<10;j++){const yy=y0-.12-j*len/10;
      leafZ(leafs[(j+seed)%4],x+.17*sin(seed)+.06*sin(j*2.4+seed),yy,z,.055,.085);}
  };
  for(const [x,z,len,s] of [[-2.85,-9.68,1.35,1],[-1.55,-9.68,1.5,2],[-.15,-9.68,1.25,3],[1.25,-9.68,1.15,4]]) vineX(x,z,2.86,len,s);

  // ---------- rear-left terracotta wall with bronze torso, hands, mics & shelf ----------
  box(terracotta,-2.2,0,-10.685,2.55,2.62,.07);
  box('plaster:#c68e76',-2.2,.22,-10.63,2.55,.06,.04);
  const tx=-2.18, tz=-10.60;
  ball(bronze,tx,1.72,tz,.30,.40,.11,10);
  ball(bronze,tx-.30,1.88,tz,.24,.19,.10,8); ball(bronze,tx+.30,1.88,tz,.24,.19,.10,8);
  rod(bronze,[tx-.42,1.86,tz],[tx-.50,1.55,tz],.12,.085,8);
  rod(bronze,[tx+.42,1.86,tz],[tx+.50,1.55,tz],.12,.085,8);
  rod(bronze,[tx,2.10,tz],[tx,2.23,tz],.085,.075,8);
  ball(bronze,tx,2.31,tz,.115,.145,.10,10);
  for(let i=0;i<10;i++){const a=PI*(.12+.76*i/9), r=.24-.06*cos(a);
    ball('metal:#303030',tx+r*cos(a),1.86-.11*sin(a),tz+.115,.018,.018,.015,5);}
  const hand=(x,y,z,s)=>{
    ball(bronze,x,y,z,.10,.13,.055,7);
    for(let j=0;j<4;j++) rod(bronze,[x+(j-1.5)*.045*s,y+.02,z+.03],
      [x+(j-1.5)*.055*s,y+.20-.03*Math.abs(j-1.5),z+.045],.025,.016,5);
    rod(bronze,[x-.09*s,y-.04,z+.025],[x-.17*s,y+.05,z+.04],.026,.018,5);
  };
  hand(-3.05,1.52,-10.59,-1); hand(-1.30,1.55,-10.59,1);
  // floating shelf, spotlight, framed calligraphy, ornaments
  box(wood2,tx,2.43,-10.42,2.25,.065,.32);
  box(dark,tx,2.40,-10.56,2.25,.03,.06);
  rod(dark,[tx-.38,2.37,-10.36],[tx-.27,2.18,-10.29],.045,.05,7);
  lathe('metal:#2c2b29',tx-.27,-10.29,2.14,[[.045,0],[.08,.05],[.06,.12]],7);
  ball(glowW,tx-.27,2.145,-10.29,.055,.02,.055,4);
  // frame with calligraphy strokes
  box('wood:#3b2518',tx+.08,2.52,-10.53,.68,.48,.05);
  box('plaster:#e2d7c2',tx+.08,2.56,-10.50,.58,.38,.025);
  const inkPts=[[-.25,.00],[-.19,.05],[-.13,-.02],[-.08,.04],[-.02,-.03],[.04,.04],[.10,-.01],[.16,.04],[.22,-.01]];
  for(let i=0;i<inkPts.length-1;i++) rod('plaster:#29231e',[tx+.08+inkPts[i][0],2.68+inkPts[i][1],-10.48],
    [tx+.08+inkPts[i+1][0],2.68+inkPts[i+1][1],-10.48],.011,.009,4);
  for(let i=0;i<5;i++) rod('plaster:#29231e',[tx-.15+i*.10,2.60,-10.48],
    [tx-.11+i*.10,2.56,-10.48],.008,.006,4);
  // motorcycle, vases with dried grasses, cup, silver urn, trophies
  const mx=tx-.72, my=2.50, mz=-10.42;
  for(const dx of [-.11,.11]){rod(dark,[mx+dx-.05,my+.11,mz],[mx+dx+.05,my+.11,mz],.08,.08,8);
    rod(gold,[mx+dx-.02,my+.11,mz-.01],[mx+dx+.02,my+.11,mz-.01],.035,.035,6);}
  rod(dark,[mx-.14,my+.14,mz],[mx+.03,my+.21,mz],.022,.02,5);
  rod(dark,[mx+.02,my+.21,mz],[mx+.17,my+.16,mz],.022,.02,5);
  rod(gold,[mx+.13,my+.16,mz],[mx+.17,my+.30,mz],.018,.015,4);
  rod(gold,[mx+.10,my+.30,mz],[mx+.23,my+.30,mz],.014,.012,4);
  const dryVase=(x,sc)=>{
    lathe('plaster:#9aaab0',x,-10.42,2.50,[[.055*sc,0],[.085*sc,.08*sc],[.06*sc,.18*sc],[.045*sc,.22*sc]],8);
    for(let j=0;j<9;j++){const a=j*1.3; rod('plaster:#c8aa5e',[x,2.72,-10.42],
      [x+.12*sc*cos(a),2.72+.28*sc+.05*sin(j*2),-10.42+.08*sin(a)],.012,.006,4);}
  };
  dryVase(tx-.48,1.05); dryVase(tx+.70,.95);
  lathe('plaster:#ece9df',tx-.08,-10.38,2.50,[[.035,0],[.04,.14],[.045,.16]],8);
  rod('plaster:#ece9df',[tx-.08,2.66,-10.38],[tx-.08,2.70,-10.38],.028,.032,8);
  lathe('metal:#9ca3a2',tx+.40,-10.40,2.50,[[.05,0],[.055,.03],[.02,.07],[.035,.12],[.07,.16],[.04,.25],[.03,.42]],8);
  box('metal:#2d2e2d',tx+.55,2.50,-10.38,.14,.22,.08); ball(gold,tx+.55,2.75,-10.38,.05,.05,.04,7);
  // tripod planter bowl with plant
  const px=-2.16, pz=-9.83;
  for(let i=0;i<3;i++){const a=i*tau/3+.4;
    rod(dark,[px+.12*cos(a),.03,pz+.12*sin(a)],[px+.25*cos(a),.58,pz+.25*sin(a)],.028,.024,6);}
  lathe('concrete:#77746e',px,pz,.58,[[.14,0],[.26,.18],[.31,.34],[.30,.39],[.25,.38]],12);
  for(let j=0;j<16;j++){const a=j*2.1, rr=.10+.11*sqrt(f(j+2));
    leafZ(leafs[j%4],px+rr*cos(a),.98+.12*f(j+9),pz+rr*sin(a),.065,.11);}
  // microphone stands + red foam mics
  const mic=(x,z,h,arm)=>{
    lathe(black,x,z,0,[[.19,0],[.18,.025],[.03,.04],[.018,h],[.025,h+.04]],8);
    rod(black,[x,h,z],[x+arm,h+.14,z+.06],.014,.014,5);
    rod(black,[x+arm,h+.14,z+.05],[x+arm+.02,h+.18,z+.05],.036,.032,6);
    ball('plaster:#d63a32',x+arm+.025,h+.22,z+.05,.072,.075,.072,8);
    lathe('metal:#20201f',x+arm+.02,h+.16,z+.05,[[.042,0],[.044,.03]],6);
  };
  mic(-3.16,-9.86,1.28,.03); mic(-2.68,-10.02,1.36,-.02); mic(-1.32,-10.02,1.10,.04);
  // blue-suited figure statue at left edge of terracotta panel
  box(dark,-3.28,0,-10.18,.36,.10,.30);
  box('plaster:#2e4866',-3.28,.10,-10.16,.28,.62,.20);
  box('plaster:#2e4866',-3.42,.72,-10.16,.09,.46,.15); box('plaster:#2e4866',-3.14,.72,-10.16,.09,.46,.15);
  ball('plaster:#c7a184',-3.28,1.28,-10.16,.085,.105,.08,7);
  box(dark,-3.28,1.36,-10.16,.20,.035,.17);

  // ---------- rear-right teal lounge nook ----------
  box(teal,3.47,0,-9.55,.05,2.84,2.35);
  box(teal2,2.38,0,-10.14,.10,2.84,1.12);
  box(teal,2.96,2.74,-9.62,1.35,.10,2.30);
  quad('plaster:#b5a892',[2.28,2.73,-10.77],[3.64,2.73,-10.77],[3.64,2.73,-8.47],[2.28,2.73,-8.47]);
  for(let i=0;i<14;i++){
    const x=2.38+f(i+1)*1.15, z=-10.63+f(i+7)*2.0, y=2.71;
    ball(i%3?'plaster:#c2b6a1':'plaster:#9d9281',x,y,z,.14+.08*f(i),.035,.11+.06*f(i+3),5);
  }
  for(let i=0;i<26;i++){
    const x=2.42+f(i+11)*1.1, z=-10.58+f(i+17)*1.9, w=.05+.025*f(i+5), d=.035+.02*f(i+2), y=2.662;
    quad(glowB,[x-w,y,z],[x,y,z+d],[x+w,y,z],[x,y,z-d]);
  }
  for(let i=0;i<8;i++){
    const x=2.44+i*.145, z=-10.63-.03*sin(i*2);
    box(i%2?'fabric:#222426':'fabric:#2b2d30',x,.04,z,.135,2.68,.10);
  }
  rod(black,[2.36,2.72,-10.57],[3.46,2.72,-10.57],.022,.022,6);
  // arc-script pattern on teal wall
  for(let i=0;i<6;i++) rod('plaster:#184348',[3.43,1.1+.14*i,-8.9-.18*i],
    [3.43,1.16+.14*i,-9.05-.18*i],.009,.007,4);
  // gold round mirror on curtain
  ringXY(gold,2.9,2.05,-10.555,.34,.035,18);
  ball('glass:#38434a',2.9,2.05,-10.55,.29,.29,.025,14);
  ringXY(gold,2.9,2.05,-10.52,.18,.014,14);
  for(let i=0;i<5;i++) rod(gold,[2.9+.16*cos(i*1.2),2.05+.16*sin(i*1.2),-10.53],
    [2.9+.25*cos(i*1.2+.9),2.05+.25*sin(i*1.2+.9),-10.53],.011,.008,4);
  // birdcage chair
  const cx=2.88, cz=-10.18;
  box('fabric:#1b1b1c',cx,.28,cz,.60,.16,.55);
  box('fabric:#242426',cx,.44,cz,.66,.14,.60);
  box('fabric:#1a1a1b',cx,.58,cz+.24,.56,.42,.14);
  for(const s of [-1,1]) for(const u of [-1,1])
    rod(black,[cx+u*.28,.04,cz+s*.22],[cx+u*.28,.48,cz+s*.22],.022,.022,5);
  const arch=[[-.43,.05],[-.45,.70],[-.36,1.25],[-.20,1.72],[0,1.96],[.20,1.72],[.36,1.25],[.45,.70],[.43,.05]];
  for(const zz of [cz-.27,cz+.27]) for(let i=0;i<arch.length-1;i++)
    rod(black,[cx+arch[i][0],arch[i][1],zz],[cx+arch[i+1][0],arch[i+1][1],zz],.018,.018,5);
  for(const i of [1,3,5,7]) rod(black,[cx+arch[i][0],arch[i][1],cz-.27],
    [cx+arch[i][0],arch[i][1],cz+.27],.017,.017,5);
  for(const x of [-.22,0,.22]){const yy=1.94-.35*Math.pow(Math.abs(x)/.22,2);
    rod(black,[cx+x,yy,cz-.27],[cx+x,yy,cz+.27],.014,.014,5);}
  for(const i of [2,3,4,5,6]) for(const s of [-1,1])
    rod(black,[cx+arch[i][0],arch[i][1],cz+s*.27],[cx+(i===4?0:arch[i][0]*.45),1.96,cz+s*.20],.012,.012,4);
  // black horse sculpture
  const hx=3.20, hz=-9.35;
  box('wood:#1c1b1a',hx,.42,hz,.46,.05,.28);
  for(const s of [-1,1]) for(const u of [-.15,.13]) rod('metal:#232222',[hx+u,.47,hz+s*.05],
    [hx+u,.06,hz+s*.09],.035,.025,5);
  ball('metal:#222021',hx,.98,hz,.20,.26,.14,8);
  rod('metal:#222021',[hx-.10,1.14,hz],[hx-.20,1.62,hz+.02],.11,.085,7);
  ball('metal:#222021',hx-.28,1.63,hz+.02,.10,.14,.085,7);
  rod('metal:#222021',[hx-.35,1.58,hz+.02],[hx-.43,1.48,hz+.02],.065,.05,6);
  for(const s of [-1,1]) ball('metal:#222021',hx-.31+s*.055,1.76,hz+.02,.025,.055,.025,5);
  rod('metal:#222021',[hx+.16,1.0,hz],[hx+.28,.62,hz+.02],.025,.018,5);
  // tufted black leather club chair
  const clx=3.04, clz=-8.78;
  box('fabric:#1d1c1b',clx,.14,clz,.86,.30,.80);
  box('fabric:#252322',clx,.44,clz-.02,.68,.12,.62);
  box('fabric:#1a1918',clx,.50,clz+.30,.86,.68,.18);
  for(const s of [-1,1]){
    rod('fabric:#1f1e1d',[clx+s*.42,.52,clz-.34],[clx+s*.42,.52,clz+.34],.11,.11,8);
    for(let j=0;j<3;j++) box('fabric:#101010',clx+s*.43,.41,clz-.24+j*.24,.02,.03,.03);
  }
  for(let i=0;i<3;i++) for(let j=0;j<3;j++)
    if((i+j)%2===0) box('fabric:#111111',clx-.22+i*.22,.84-j*.13,clz+.40,.025,.035,.03);
  // black side table with red candle cylinder
  box(black,2.72,.52,-9.22,.46,.04,.36);
  for(const s of [-1,1]) rod(black,[2.72+s*.18,.52,-9.22+s*.12],[2.72+s*.18,.04,-9.22+s*.12],.018,.018,5);
  lathe('glow:#e54c32',2.72,-9.21,.56,[[.045,0],[.045,.13],[.04,.14]],10);
  // pleated black wall sconces
  const sconce=(x,y,z,rz=0)=>{
    rod(dark,[x,y+.30,z],[x,y+.10,z],.02,.018,5);
    lathe('fabric:#2b2c2f',x,z,y,[[.16,0],[.20,.04],[.13,.27],[.05,.31]],12);
    ball(glowW,x,y+.05,z,.055,.055,.055,4);
  };
  sconce(2.53,1.92,-10.52); sconce(3.39,1.90,-9.15);
  // recessed display shelf with white vases on right teal wall
  box(black,3.41,1.32,-9.05,.09,.05,.62); box(black,3.41,2.08,-9.05,.09,.05,.62);
  box(black,3.41,1.32,-9.34,.09,.76,.05); box(black,3.41,1.32,-8.76,.09,.76,.05);
  lathe('plaster:#e9e5db',3.37,-9.12,1.37,[[.045,0],[.075,.18],[.04,.28],[.03,.36]],8);
  lathe('plaster:#d8d4ca',3.37,-8.92,1.37,[[.035,0],[.055,.12],[.035,.20]],8);
  for(let j=0;j<4;j++) leafX(leafs[j%4],3.36,1.85+j*.04,-9.02+j*.04,.05,.08);

  // ---------- rear raised platform with kilim chairs ----------
  box('tile:#cfc6b5',.55,0,-8.65,3.0,.12,2.2);
  box('tile:#6a6b62',.55,.12,-7.57,3.0,.015,.06);
  const table=(x,z,base=0,topK=wood2)=>{
    box(topK,x,base+.72,z,.78,.065,.78);
    box(woodD,x,base+.65,z,.68,.07,.68);
    rod(black,[x,base+.04,z],[x,base+.67,z],.045,.045,6);
    for(const s of [-1,1]){
      rod(black,[x-.28,base+.045,z],[x+.28,base+.045,z],.03,.03,5);
      rod(black,[x,base+.045,z-.28],[x,base+.045,z+.28],.03,.03,5);
    }
  };
  const tr=(x,z,rot)=>(u,v)=>[x+u*cos(rot)-v*sin(rot),z+u*sin(rot)+v*cos(rot)];
  const chair=(x,z,rot=0,base=0,seatK='wood:#2b1b13',frameK=woodD)=>{
    const P=tr(x,z,rot);
    for(const [u,v] of [[-.18,-.16],[.18,-.16],[-.18,.17],[.18,.17]]){
      const [a,c]=P(u,v); rod(frameK,[a,base,c],[a+ (v>.1?-.02:0),base+.46,c+(v>.1?.03:0)],.022,.018,5);
    }
    disc(seatK,x,z,base+.42,.215,.215,.045,10);
    const arch=[[-.22,.62],[-.23,.78],[-.17,.88],[0,.92],[.17,.88],[.23,.78],[.22,.62]];
    for(let i=0;i<arch.length-1;i++){const [a,c]=P(arch[i][0],.19+.03*sin(i));
      const [a2,c2]=P(arch[i+1][0],.19+.03*sin(i+1));
      rod(frameK,[a,base+arch[i][1],c],[a2,base+arch[i+1][1],c2],.019,.019,5);}
    for(const s of [-1,1]){const [a,c]=P(s*.21,.18); rod(frameK,[a,base+.45,c],[a,base+.65,c],.019,.019,5);}
    const [ma,mc]=P(0,.20); rod(frameK,[ma,base+.46,mc],[ma,base+.90,mc],.017,.017,5);
  };
  const kilim=['fabric:#a4342a','fabric:#d29a3b','fabric:#2e5f7c','fabric:#e7d8b5','fabric:#242426','fabric:#b85536'];
  const kchair=(x,z,rot=0,base=.12)=>{
    const P=tr(x,z,rot);
    for(const [u,v] of [[-.19,-.17],[.19,-.17],[-.19,.17],[.19,.17]]){
      const [a,c]=P(u,v); rod(woodD,[a,base,c],[a,base+.45,c],.022,.018,5);
    }
    box(woodD,x,base+.40,z,.44,.07,.42);
    for(let i=0;i<6;i++){
      const u0=-.22+i*.073, u1=u0+.073;
      const a=P(u0,.18), c=P(u1,.18);
      quad(kilim[i], [a[0],base+.46,a[1]],[c[0],base+.46,c[1]],
        [c[0],base+1.05,c[1]],[a[0],base+1.05,a[1]]);
      const s0=P(u0,-.11), s1=P(u1,-.11), s2=P(u1,.10), s3=P(u0,.10);
      quad(kilim[(i+2)%6],[s0[0],base+.472,s0[1]],[s1[0],base+.472,s1[1]],
        [s2[0],base+.472,s2[1]],[s3[0],base+.472,s3[1]]);
    }
  };
  table(-2.35,-2.15); chair(-2.35,-1.52,0); chair(-2.35,-2.80,PI);
  table(-2.55,-4.50); chair(-3.14,-4.50,PI/2); chair(-1.95,-4.50,-PI/2);
  table(-2.55,-7.00); chair(-3.14,-7.00,PI/2); chair(-1.95,-7.00,-PI/2);
  table(1.65,-4.30); chair(1.03,-4.30,PI/2); chair(2.27,-4.30,-PI/2);
  table(.12,-8.60,.12,'wood:#2e2925'); kchair(.12,-7.94,PI); kchair(.12,-9.24,0); kchair(-.50,-8.60,PI/2);
  table(1.42,-8.60,.12,'wood:#2e2925'); kchair(1.42,-7.94,PI); kchair(1.42,-9.24,0); kchair(2.03,-8.60,-PI/2);

  // ---------- tablescape props: latte/cookie, purple cocktail, club sandwich ----------
  // latte + cookie on the front-left table
  const ly=.785;
  box(wood2,-2.30,ly,-2.10,.46,.028,.32);
  quad('plaster:#f1ece1',[-2.44,ly+.03,-2.16],[-2.20,ly+.03,-2.16],[-2.20,ly+.03,-2.02],[-2.44,ly+.03,-2.02]);
  lathe('plaster:#eae8e0',-2.31,ly+.032,-2.09,[[.045,0],[.062,.018],[.085,.09],[.092,.13],[.086,.135]],12);
  disc('plaster:#c18a4c',-2.31,-2.09,ly+.165,.082,.082,.006,12);
  for(let i=0;i<5;i++){
    const a=PI*.5+i*.28, r=.036; rod('plaster:#f4dfb7',[-2.31+r*cos(a),ly+.173,-2.09+r*sin(a)],
      [-2.31-r*cos(a)*.4,ly+.173,-2.09-r*sin(a)*.4],.012,.007,4);
  }
  disc('wood:#4a2c1c',-2.42,-2.02,ly+.032,.04,.04,.018,10);
  disc('wood:#6b452c',-2.42,-2.02,ly+.05,.038,.038,.004,10);
  // stemmed purple drink on the left-wall table
  const cy=.785, cx2=-2.55, cz2=-4.5;
  box(wood2,cx2+.05,cy,cz2+.05,.38,.028,.30);
  quad('plaster:#eee9de',[cx2-.02,cy+.03,cz2-.05],[cx2+.17,cy+.03,cz2-.05],
    [cx2+.17,cy+.03,cz2+.13],[cx2-.02,cy+.03,cz2+.13]);
  disc('glass:#b9d0d3',cx2+.07,cz2+.03,cy+.03,.045,.045,.015,10);
  rod('glass:#b9d0d3',[cx2+.07,cy+.045,cz2+.03],[cx2+.07,cy+.16,cz2+.03],.012,.015,7);
  lathe('glass:#a9c2c7',cx2+.07,cz2+.03,cy+.15,[[.025,0],[.055,.05],[.064,.15],[.060,.19]],12);
  lathe('plaster:#55255e',cx2+.07,cz2+.03,cy+.19,[[.048,0],[.052,.10],[.045,.16],[.025,.20]],10);
  ball('plaster:#7d366e',cx2+.07,cy+.33,cz2+.03,.048,.045,.048,8);
  ball('plaster:#d6a058',cx2+.01,cy+.47,cz2+.01,.045,.045,.008,8);
  ball('plaster:#b4b44c',cx2+.12,cy+.49,cz2+.02,.040,.040,.006,8);
  rod(black,[cx2+.08,cy+.22,cz2+.03],[cx2+.18,cy+.62,cz2+.02],.012,.012,6);
  ringXY(black,cx2+.18,cy+.63,cz2+.02,.035,.011,9);
  ball('plaster:#b36c9c',cx2+.13,cy+.48,cz2+.05,.032,.028,.03,6);
  // club sandwich board on right table
  const sx=1.63, sz=-4.28, sy=.785;
  box(wood2,sx,sy,sz,.58,.032,.38);
  for(let i=0;i<4;i++) box('wood:#3c2416',sx,sy-.004,sz-.13+i*.08,.57,.012,.02);
  const bread='plaster:#b88b5c', crumb='plaster:#d7b98e';
  for(let i=0;i<3;i++){
    const yy=sy+.05+i*.105;
    box(bread,sx+.04,yy,sz,.30,.045,.23);
    box(crumb,sx+.04,yy+.006,sz+.036,.29,.038,.004);
    if(i<2){
      box('plaster:#cc7e85',sx+.04,yy+.045,sz,.27,.035,.20);
      box('plaster:#e4bf58',sx+.03,yy+.078,sz,.29,.012,.21);
      box('plaster:#89a252',sx+.03,yy+.09,sz+.02,.30,.012,.18);
    }
  }
  for(const [u,v,rr] of [[-.19,-.04,.06],[-.10,.10,.05],[.22,-.11,.05],[.26,.08,.045],[.17,.14,.04]]){
    box('plaster:#e3b94f',sx+u,sy+.045+rr*.2,sz+v,.07,.045,.07);
  }
  for(let i=0;i<3;i++) disc('plaster:#c94a3f',sx-.21+i*.012,sz-.11+i*.02,sy+.035+i*.012,.05,.05,.012,10);
  lathe('metal:#6d6c68',sx+.34,sy,sz+.10,[[.045,0],[.060,.05],[.055,.06]],9);
  disc('plaster:#a83028',sx+.34,sz+.10,sy+.056,.052,.052,.006,10);
  // extra sunflowers in a vase near balcony rail (visible from the hall)
  lathe('plaster:#9aa8ac',1.62,-9.72,3.03,[[.06,0],[.10,.16],[.06,.26]],8);
}
