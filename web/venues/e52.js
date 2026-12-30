// Balad gallery 6ypjUaLwmnJOcx: architecture photos inspected are #2, #8, #15,
// #16, #18 (dining hall), #6, #7, #9, #11, #12, #13, #14, #19 (Enghelab frontage)
// and #17 (Nowruz display detail). Menus, food, cards and map (#0,#1,#3,#4,#5,#10) omitted.
export const venue = {
  name: 'Akbar Jooje · Enghelab',
  fa: 'اکبر جوجه انقلاب',
  photos: ['https://balad.ir/p/6ypjUaLwmnJOcx/gallery'],
  observed: 'Balad listing رستوران اكبر جوجه is 7 m from the roster pin on the Enghelab service road by ساختمان ۹۵۸, and its plaque names شعبه یک تهران of the Akbar Jooje chain. The present frontage has a cream stone portal, 1.5 m doorway with a glass leaf and long pull, red Persian pillar lettering رستوران, and a boxy pale sign box with a red LED اکبر جوجه panel under a weathered concrete ledge. To the right is the dark passage of No. 958 with ornate black iron gates, diamond tile paving and red lettering; to the left a glazed electronics shop. Inside, the vestibule has beige stone walls, a dark ceiling panel and two rows of warm downlights. The large dining hall has glossy cream tile, beige stone square columns with dark brown marble bands and gold mosaic, round tables in cream scalloped cloths with glass turntables, salmon placemats and stemmed glasses, dark wood chairs with cream padded backs, a red/pink/blue cove-lit tray ceiling with cream vents, AC units, a sunset acacia mural with wall televisions, and a rear reception/pastry counter with perforated cream front, blue LED strips, vase, glass cake case and framed portrait.',
  estimated: 'Matched by Persian name, 7 m pin proximity, street, and the رستوران/شعبه یک تهران plaques. Scale inferred from the 1.5 m doorway, chairs and tables. Street level is leveled to y=0; the photographed steps and stair up to the hall are compressed into a level vestibule. Older views show a curved stainless fascia with large red letters and plaques, superseded here by the newer box sign and concrete ledge. Table/column layout, exact ceiling tray curves, service partition and rear-left wall unseen edges are inferred; the seasonal Haft-sin table is not placed. No imported geometry or photo textures.',
  width: 7.2, depth: 12.4, entry: -0.375,
  eye: [-0.375, 3.15, 0.13], aim: [-0.375, -1.4],
  solids: [
    [-3.51,-7.35,.09,5.05], [3.51,-7.35,.09,5.05], [0,-12.31,3.6,.09],
    [-1.175,-1.2,.05,1.2], [.425,-1.2,.05,1.2], [.305,-.55,.04,.46],
    [-2.36,-2.38,1.24,.09], [1.99,-2.38,1.62,.09],
    [-1.375,-.02,.25,.15], [.625,-.02,.25,.15],
    [-2.61,-.08,.99,.12], [1.7125,-.35,.84,.08], [3.075,-.05,.53,.13],
    [-1.72,-5.35,.34,.34], [1.72,-5.35,.34,.34],
    [-1.72,-8.55,.34,.34], [1.72,-8.55,.34,.34],
    [-1.72,-11.25,.34,.34], [1.72,-11.25,.34,.34],
    [-2.28,-3.65,.92,.92], [2.28,-3.65,.92,.92],
    [-2.28,-6.85,.92,.92], [2.28,-6.85,.92,.92],
    [-2.28,-9.85,.92,.92], [2.28,-9.85,.92,.92],
    [1.6,-11.92,1.58,.33],
  ],
};

export function draw(b, sign) {
  const { sin, cos, PI } = Math;
  const creamTile = 'tile:#e9dfcc', wall = 'plaster:#d8c6a3', plaster = 'plaster:#e7dcc4';
  const stone = 'stone:#d5d0c5', stoneWarm = 'stone:#c7b697', stoneDark = 'stone:#5c3526';
  const darkWood = 'wood:#2b1a12', mahog = 'wood:#3a2116', brown = 'wood:#5a3322';
  const pad = 'fabric:#ead9ae', cloth = 'fabric:#f1e6ca', cloth2 = 'fabric:#e5d5b2';
  const metal = 'metal:#bcb6a6', brass = 'metal:#b18a49', warm = 'glow:#ffe8b8';
  const glass = 'glass:#c3d8d2';
  const box = (...a) => b.box(...a);

  // Oriented box and local-placement helper, built only from allowed quads.
  const rbox = (key,x,y,z,w,h,d,a=0) => {
    if (!a) return box(key,x,y,z,w,h,d);
    const c = cos(a), s = sin(a);
    const P = (lx,ly,lz) => [x + lx*c + lz*s, y + ly, z - lx*s + lz*c];
    const A=P(-w/2,0,-d/2), B=P(w/2,0,-d/2), C=P(w/2,0,d/2), D=P(-w/2,0,d/2);
    const E=P(-w/2,h,-d/2), F=P(w/2,h,-d/2), G=P(w/2,h,d/2), H=P(-w/2,h,d/2);
    b.quad(key,A,B,C,D); b.quad(key,E,F,G,H); b.quad(key,A,B,F,E);
    b.quad(key,D,C,G,H); b.quad(key,A,D,H,E); b.quad(key,B,C,G,F);
  };
  const loc = (cx,cz,a,lx,lz) => [cx + lx*cos(a) + lz*sin(a), cz - lx*sin(a) + lz*cos(a)];
  const lbox = (key,cx,cz,a,lx,y,lz,w,h,d) => {
    const [wx,wz] = loc(cx,cz,a,lx,lz);
    rbox(key,wx,y,wz,w,h,d,a);
  };

  /* ---------- pavement, facade and threshold ---------- */
  for (const [x,z,w,d] of [[-1.8,1.25,3.55,2.5],[1.8,1.25,3.55,2.5],[-1.8,.05,3.5,.14],[1.8,.05,3.5,.14]])
    b.floor('concrete:#838078',x,z,w,d,0);
  for (const z of [.48,1.02,1.56,2.12,2.46])
    b.floor('concrete:#737069',0,z,7.2,.018,.002);
  b.floor('fabric:#2c2a29',-0.375,.42,1.18,.56,.012);

  // Cream stone portal, sign box and LED screen.
  box(stone,-1.375,0,-.02,.5,2.70,.28);
  box(stone,.625,0,-.02,.5,2.70,.28);
  box('stone:#c9c4b8',-1.375,0,.115,.18,2.70,.03);
  box('stone:#c9c4b8',.625,0,.115,.18,2.70,.03);
  box('stone:#dedad0',-.375,2.70,.14,2.5,1.16,.40);
  box('stone:#c9c5ba',-.375,2.70,.345,2.5,.12,.035);
  box(plaster,-.375,3.86,.14,2.56,.07,.48);
  box('metal:#2b2523',-.375,2.885,.342,1.99,.79,.022);
  box('stone:#e7e3d8',-.375,3.70,.354,1.99,.055,.018);
  box('stone:#e7e3d8',-.375,2.865,.354,1.99,.045,.018);
  sign(-.375,3.28,.366,1.88,.70,'اکبر جوجه','','#ad2e25','#f7ecd1',0);
  sign(-1.375,2.36,.142,.47,.13,'رستوران','','transparent','#b23a30',0);
  // Bezel corners and small round cameras on top of the sign box.
  for (const x of [-1.40,.65]) {
    b.disc('plaster:#e8e4da',x,.30,3.82,.072,.072,.06,10);
    b.ball('metal:#262322',x,3.86,.365,.026,.026,.022,8);
  }
  for (const x of [-.72,.0])
    b.disc(warm,x,.13,2.675,.05,.05,.018,10);
  box('concrete:#b4afa2',-.6,3.86,.12,4.1,.22,.66);
  box('concrete:#8f8a7f',-.6,3.855,.14,3.4,.025,.42);
  box('metal:#2e5f96',-.6,4.08,.10,4.2,.12,.30);

  // Upper facade slab, windows and cornice.
  box('concrete:#c5beae',0,4.20,-6.2,7.2,1.80,12.4);
  for (const [cx,w] of [[-2.05,2.5],[1.65,2.8]]) {
    box('glass:#566d79',cx,4.58,.02,w,1.02,.04);
    box('metal:#c8c1b1',cx,4.55,.045,w+.1,.06,.06);
    box('metal:#c8c1b1',cx,5.59,.045,w+.1,.06,.06);
    box('metal:#c8c1b1',cx,4.55,.05,.06,1.1,.06);
    box('metal:#c8c1b1',cx-w/2,4.55,.05,.06,1.1,.06);
    box('metal:#c8c1b1',cx+w/2,4.55,.05,.06,1.1,.06);
    box('concrete:#d7d1c1',cx,4.47,.05,w+.24,.09,.16);
  }
  box('metal:#33649b',1.65,5.70,.17,2.95,.09,.46);
  box('concrete:#d4cebe',0,5.92,.04,7.25,.12,.38);

  // Left neighbour: glazed electronics shop with shelves and blue lettering.
  box('plaster:#aba79e',-2.6125,2.58,-.10,1.975,1.62,.20);
  box('plaster:#9d9990',-3.55,0,-.10,.10,4.20,.20);
  box('plaster:#38332f',-2.5625,0,-1.05,1.92,2.9,.10);
  box('plaster:#5a554f',-3.50,0,-.55,.07,2.9,1.0);
  box('plaster:#5a554f',-1.70,0,-.55,.07,2.9,1.0);
  box('plaster:#4f4a44',-2.60,2.84,-.55,1.8,.06,1.0);
  b.floor('stone:#625d55',-2.60,-.55,1.78,1.0,.02);
  box('metal:#8d8a82',-2.60,.22,-.04,1.84,.10,.07);
  box('metal:#8d8a82',-2.60,2.56,-.04,1.84,.07,.07);
  box('metal:#8d8a82',-3.475,.32,-.04,.07,2.24,.07);
  box('metal:#8d8a82',-1.725,.32,-.04,.07,2.24,.07);
  box('glass:#a9c3bd',-2.60,.32,-.05,1.68,2.24,.02);
  sign(-2.60,2.28,.03,1.58,.15,'','NIPPO PARS HESA','transparent','#2b5fa3',0);
  for (const y of [.90,1.38,1.86]) {
    box('wood:#a88965',-2.60,y,-.58,1.45,.045,.30);
    for (let i=0;i<4;i++) {
      const k = ['plaster:#d9d2bd','plaster:#d6a53c','plaster:#3a7fb2','plaster:#b94a3d','plaster:#6b9a57'][(i+Math.round(y*10))%5];
      box(k,-3.16+i*.34,y+.045,-.55,.22,.17+((i+Math.round(y*7))%3)*.04,.18);
    }
  }

  // Right neighbour: dark entrance passage to building 958 with iron gates.
  box('wood:#2b211c',1.7125,2.52,.04,1.675,.76,.16);
  sign(1.7125,2.92,.126,1.58,.34,'ساختمان ۹۵۸','','#241a16','#bb3a31',0);
  box('plaster:#aaa596',1.7125,3.28,-.08,1.675,.92,.16);
  box('concrete:#b6afa0',3.075,0,-.09,1.05,4.20,.18);
  box('metal:#93958f',3.075,.12,.015,.92,2.53,.05);
  for (let i=0;i<8;i++) box('metal:#767872',3.075,.25+i*.32,.045,.92,.025,.015);
  box('metal:#a0a29d',3.075,2.64,.03,1.0,.22,.09);
  box('plaster:#2f2a27',3.075,2.94,.035,.98,.62,.06);
  box('plaster:#cf7a2b',3.075,2.94,.068,.86,.10,.02);
  box('plaster:#7c6a5b',.94,0,-.88,.16,2.52,1.76);
  box('plaster:#7c6a5b',2.485,0,-.88,.16,2.52,1.76);
  box('plaster:#2b221d',1.7125,0,-1.76,1.7,2.52,.12);
  box('plaster:#52463d',1.7125,2.52,-.88,1.7,.10,1.76);
  b.floor('stone:#35261f',1.7125,-.86,1.7,1.78,.002);
  for (let iz=0;iz<10;iz++) for (let ix=0;ix<8;ix++) {
    const cx=1.00+ix*.19, cz=-1.61+iz*.19, r=.135;
    const k=(ix+iz)%2 ? 'stone:#d4c5ad' : 'stone:#382922';
    const tint=(ix*3+iz)%9===0 ? 'stone:#8a4035' : k;
    b.quad(tint,[cx-r,.008,cz],[cx,.008,cz-r],[cx+r,.008,cz],[cx,.008,cz+r]);
  }
  // Ornate two-leaf iron gate.
  for (const gx of [1.33,2.09]) {
    for (const k of [['metal:#231c18',.06,2.32,.05],['metal:#231c18',.72,.055,.05]])
      box(k[0],gx,k[1],-.35,k[2],k[3],.04);
    box('metal:#231c18',gx,2.30,-.35,.72,.055,.05);
    box('metal:#231c18',gx,.06,-.35,.72,.06,.05);
    box('metal:#231c18',gx-.325,.06,-.35,.055,2.30,.045);
    box('metal:#231c18',gx+.325,.06,-.35,.055,2.30,.045);
    for (let i=0;i<6;i++) b.rod('metal:#2a221d',[gx-.25+i*.1,.12,-.35],[gx-.25+i*.1,2.26,-.35],.011,.011,5);
    for (let j=0;j<5;j++) {
      const y=.30+j*.42;
      b.rod('metal:#2a221d',[gx-.31,y,-.348],[gx+.31,y+.30,-.348],.009,.009,4);
      b.rod('metal:#2a221d',[gx+.31,y,-.348],[gx-.31,y+.30,-.348],.009,.009,4);
    }
    b.ball('metal:#3a302a',gx,1.42,-.31,.075,.13,.018,8);
    b.ball('metal:#463a32',gx,1.72,-.31,.055,.10,.018,8);
  }

  /* ---------- vestibule ---------- */
  b.floor(creamTile,0,-7.4,7.2,10.0,0);
  b.floor(stoneWarm,-.375,-1.18,1.5,2.36,.004);
  b.floor(stoneDark,-1.055,-1.18,.11,2.36,.008);
  b.floor(stoneDark,.305,-1.18,.11,2.36,.008);
  b.floor('stone:#9a4635',-.375,-.16,1.28,.10,.009);
  box(stoneWarm,-1.175,0,-1.2,.10,2.62,2.4);
  box(stoneWarm,.425,0,-1.2,.10,2.62,2.4);
  for (const x of [-1.118,.368]) {
    for (const y of [.86,1.72]) box('stone:#ad997b',x,y,-1.2,.012,.02,2.28);
    box('wood:#4d2a1c',x,0,-1.2,.02,.09,2.28);
  }
  box('plaster:#cfc0a6',-.375,2.54,-1.2,1.5,.12,2.4);
  box('wood:#4a3a30',-.375,2.50,-1.22,.80,.04,2.02);
  for (const z of [-.40,-.78,-1.16,-1.54,-1.92])
    for (const x of [-.58,-.17]) b.disc(warm,x,z,2.482,.038,.038,.022,8);
  // Bronze-framed glass leaf at right with long pull and round Welcome decal.
  box(glass,.305,.02,-.55,.035,2.36,.90);
  box('metal:#8e8068',.305,0,-.55,.07,.06,.96);
  box('metal:#8e8068',.305,2.38,-.55,.07,.05,.96);
  box('metal:#8e8068',.305,.02,-.10,.065,2.40,.055);
  box('metal:#8e8068',.305,.02,-1.00,.065,2.40,.055);
  b.rod('metal:#c4beb0',[.268,.95,-.45],[.268,1.76,-.45],.022,.022,8);
  b.rod('metal:#a9a294',[.285,.95,-.45],[.305,.95,-.45],.015,.018,6);
  b.rod('metal:#a9a294',[.285,1.76,-.45],[.305,1.76,-.45],.015,.018,6);
  b.ball('plaster:#aa2c27',.282,1.60,-.52,.014,.17,.17,12);
  sign(.268,1.60,-.52,.26,.055,'WELCOME','','transparent','#f4e7ca',-Math.PI/2);

  // Front partition to the hall with timber doorway trim.
  box(wall,-2.3625,0,-2.38,2.475,3.10,.16);
  box(wall,1.9875,0,-2.38,3.225,3.10,.16);
  box(wall,-.375,2.50,-2.38,1.5,.60,.16);
  for (const z of [-2.29,-2.47]) {
    box(brown,-1.155,0,z,.08,2.56,.06);
    box(brown,.405,0,z,.08,2.56,.06);
    box(brown,-.375,2.46,z,1.64,.09,.06);
  }
  b.floor('stone:#593427',-.375,-2.38,1.5,.12,.01);

  /* ---------- dining hall shell ---------- */
  box(wall,-3.51,0,-7.35,.18,3.10,10.1);
  box(wall,3.51,0,-7.35,.18,3.10,10.1);
  box(wall,0,0,-12.31,7.2,3.10,.18);
  box('concrete:#b5ad9c',0,3.22,-7.4,7.2,.16,10.0);
  box('plaster:#cfc0a3',0,3.06,-7.43,7.2,.08,9.94);
  // Tile borders, column outline inlays and side wall paneling.
  b.floor(stoneDark,-3.44,-7.4,.10,9.7,.006);
  b.floor(stoneDark,3.44,-7.4,.10,9.7,.006);
  b.floor(stoneDark,0,-12.20,6.9,.10,.006);
  for (const x of [-3.41,3.41]) {
    box('wood:#4b2b1d',x,0,-7.35,.02,.16,9.7);
    box('plaster:#c9b28c',x,.16,-7.35,.02,.89,9.7);
    box(brown,x,1.04,-7.35,.025,.065,9.7);
    box(brown,x,2.55,-7.35,.025,.23,9.7);
  }
  // Right wall ochre wavy band with brown edging.
  for (let i=0;i<18;i++) {
    const z1=-2.75-i*.52, z2=z1-.52;
    const yb1=1.42+sin(z1*.8)*.13, yb2=1.42+sin(z2*.8)*.13;
    const yt1=2.02+sin(z1*.65+1.1)*.10, yt2=2.02+sin(z2*.65+1.1)*.10;
    b.quad('plaster:#d5953f',[3.398,yb1,z1],[3.398,yb2,z2],[3.398,yt2,z2],[3.398,yt1,z1]);
    b.quad(brown,[3.395,yb1-.035,z1],[3.395,yb2-.035,z2],[3.395,yb2+.01,z2],[3.395,yb1+.01,z1]);
    b.quad(brown,[3.395,yt1-.01,z1],[3.395,yt2-.01,z2],[3.395,yt2+.035,z2],[3.395,yt1+.035,z1]);
  }

  // Rear sunset-acacia mural, brown frieze and two televisions.
  box('plaster:#c7b08b',0,.02,-12.205,6.9,.58,.03);
  box('wood:#4b2b1d',0,0,-12.198,6.9,.07,.035);
  const bands = [[.60,.35,'plaster:#a33c27'],[.95,.38,'plaster:#d56a2f'],
    [1.33,.43,'plaster:#ec9a40'],[1.76,.49,'plaster:#f4cc73']];
  for (const [y,h,k] of bands) box(k,0,y,-12.20,6.9,h,.03);
  box('wood:#593221',0,2.25,-12.195,6.9,.81,.04);
  box(brown,0,2.21,-12.16,6.9,.05,.07);
  box(brown,0,2.20,-12.11,6.9,.06,.12);
  for (const tx of [-2.9,-1.52,-.14,1.24]) {
    b.rod('#332015',[tx+sin(tx)*.10,.62,-12.165],[tx-sin(tx)*.14,1.98,-12.165],.055,.032,6);
    b.rod('#332015',[tx-sin(tx)*.10,1.28,-12.165],[tx+.62,1.82,-12.165],.028,.014,5);
    b.rod('#332015',[tx-sin(tx)*.08,1.42,-12.165],[tx-.64,1.86,-12.165],.026,.013,5);
    b.ball('#352014',tx+.34,2.00,-12.15,.58,.12,.02,10);
    b.ball('#352014',tx-.36,1.91,-12.15,.40,.09,.02,9);
  }
  for (const x of [-2.18,-.82,.56,1.94]) box('wood:#4b2a1c',x,.62,-12.155,.095,1.60,.07);
  for (const tvx of [-2.55,-.95]) {
    box('metal:#211d1b',tvx,2.38,-12.14,.96,.52,.07);
    box('glow:#a8c7e4',tvx,2.41,-12.10,.86,.43,.016);
    box('glow:#f2c66d',tvx-.18,2.43,-12.09,.25,.16,.006);
    box('plaster:#3e6f96',tvx+.17,2.49,-12.09,.28,.20,.006);
    box('glow:#fff3d1',tvx+.05,2.67,-12.09,.32,.07,.006);
    b.rod(darkWood,[tvx+.28,2.38,-12.12],[tvx+.34,2.18,-12.12],.012,.012,4);
  }

  // Ceiling trays with colored cove strips, downlights and air grilles.
  const tray = (cx,cz,gi) => {
    const w=2.55, d=2.45, c=.36, p='plaster:#e5dac0';
    box(p,cx,2.90,cz,w,.08,d-2*c);
    box(p,cx,2.90,cz-d/2+c/2,w-2*c,.08,c);
    box(p,cx,2.90,cz+d/2-c/2,w-2*c,.08,c);
    const gk=['glow:#df3859','glow:#ff4070','glow:#c63e9d','glow:#4960ff'][gi%4];
    for (const s of [-1,1]) {
      box(gk,cx,2.99,cz+s*(d/2+.035),w+.22,.05,.09);
      box(gk,cx+s*(w/2+.035),2.99,cz,.09,.05,d+.18);
    }
    for (const sx of [-1,1]) for (const sz of [-1,1])
      b.disc(warm,cx+sx*(w/2-.46),cz+sz*(d/2-.48),2.874,.056,.056,.026,8);
  };
  const roofs = [[-1.7,-4.05], [1.7,-4.05], [-1.7,-7.2], [1.7,-7.2], [-1.7,-10.35], [1.7,-10.35]];
  roofs.forEach(([x,z],i) => tray(x,z,[0,1,2,0,3,1][i]));
  const vent = (cx,cz) => {
    box(plaster,cx,2.882,cz,.68,.022,.68);
    box('metal:#5e6468',cx,2.877,cz,.53,.012,.53);
    for (const dx of [-.12,0,.12]) box(plaster,cx+dx,2.868,cz,.018,.012,.50);
    for (const dz of [-.13,.13]) box(plaster,cx,2.868,cz+dz,.50,.012,.018);
  };
  for (const [x,z] of [[-1.7,-4.05],[1.7,-7.2],[-1.7,-10.35],[1.7,-10.35]]) vent(x,z);
  b.disc('metal:#2a2623',2.65,-3.05,3.0,.075,.075,.06,10);
  b.ball('metal:#25211f',2.65,2.96,-3.05,.07,.065,.09,9);

  // Columns: beige stone with dark marble bands and gold mosaic ring.
  for (const cx of [-1.72,1.72]) for (const cz of [-5.35,-8.55,-11.25]) {
    b.floor(stoneDark,cx,cz,.98,.98,.007);
    box('stone:#5e3828',cx,0,cz,.74,.22,.74);
    box('stone:#6a402e',cx,.22,cz,.66,.05,.66);
    box('stone:#b7996b',cx,.27,cz,.56,1.59,.56);
    box('stone:#603626',cx,1.86,cz,.64,.30,.64);
    box('tile:#c8a24c',cx,2.16,cz,.60,.085,.60);
    box('stone:#b7996b',cx,2.245,cz,.56,.755,.56);
    box('stone:#603626',cx,3.00,cz,.64,.06,.64);
  }
  // Small camera strapped to a front right column.
  box('metal:#1f1c1b',1.42,2.15,-5.08,.11,.14,.09);
  b.ball('metal:#0f0e0e',1.42,2.22,-5.02,.028,.028,.028,8);

  // Wall split air conditioners.
  const ac = (side,z) => {
    const x = side * 3.26;
    box('plaster:#e8e4d8',x,2.14,z,.28,.31,.86);
    box('plaster:#cfc9ba',x-side*.145,2.16,z,.02,.055,.66);
    b.rod('plaster:#dad3c2',[x,2.29,z+.25],[side*3.40,2.42,z+.38],.018,.018,4);
  };
  for (const z of [-3.65,-5.75,-8.0]) ac(1,z);
  for (const z of [-3.9,-6.35,-9.0]) ac(-1,z);
  // Framed art on the hall side of the front partition.
  for (const [fx,fw] of [[-2.35,1.15],[1.85,1.25]]) {
    box('wood:#4a291c',fx,1.22,-2.485,fw+.15,.82,.045);
    box('plaster:#cbb78e',fx,1.27,-2.515,fw,.72,.025);
    box('plaster:#365a72',fx,1.38,-2.53,fw-.10,.30,.012);
    box('plaster:#d89a50',fx,1.30,-2.53,fw-.10,.18,.012);
  }

  // Rear counter with perforated front, blue LEDs, vase, cake case and portrait.
  box(mahog,1.6,0,-11.92,3.1,1.0,.58);
  box(darkWood,1.6,1.0,-11.94,3.22,.07,.66);
  box(plaster,1.05,.28,-11.622,1.80,.56,.02);
  for (let iy=0;iy<4;iy++) for (let ix=0;ix<13;ix++)
    box('wood:#584b3f',.23+ix*.137,.335+iy*.125,-11.608,.022,.022,.012);
  for (const y of [.14,.90]) box('glow:#339dff',1.05,y,-11.614,1.82,.028,.018);
  box(brown,2.55,0,-11.615,.90,.93,.02);
  for (let i=0;i<5;i++) box('wood:#2c1a12',2.20+i*.17,.08,-11.604,.025,.86,.012);
  // Upper partition, blue edge strip, silver trims, portrait and sign.
  box(brown,2.45,1.07,-12.16,1.4,1.99,.12);
  box('glow:#399fff',1.742,1.10,-12.08,.022,1.90,.03);
  for (const x of [1.79,3.11]) box(metal,x,1.08,-12.08,.055,1.94,.035);
  box('concrete:#c9c7be',1.6,2.50,-12.095,1.62,.06,.06);
  box(brown,2.5,1.72,-12.095,.48,.62,.05);
  box('stone:#d8c9a4',2.5,1.76,-12.065,.40,.54,.025);
  box('plaster:#b8c0c4',2.5,1.80,-12.05,.33,.46,.014);
  box('plaster:#262220',2.5,1.86,-12.04,.25,.20,.012);
  b.ball('plaster:#d9b893',2.5,2.14,-12.03,.058,.075,.014,9);
  b.ball('plaster:#24201e',2.5,2.21,-12.03,.072,.045,.014,9);
  sign(2.5,2.56,-12.005,.52,.16,'صندوق','','#1e1613','#ff6054',0);
  // Vase with blue bands and flowers.
  b.lathe('plaster:#e9e3d6',.42,-11.92,1.07,[[.07,0],[.115,.05],[.155,.21],[.10,.34],[.07,.38],[.085,.43]],12);
  b.disc('plaster:#4269a4',.42,-11.92,1.20,.145,.145,.035,12);
  b.disc('plaster:#4269a4',.42,-11.92,1.36,.118,.118,.028,12);
  for (const [dx,dz,h] of [[-.03,0,.25],[.04,.03,.29],[.01,-.04,.22]]) {
    b.rod('plaster:#4e7441',[.42,1.48,-11.92],[.42+dx,1.48+h,-11.92+dz],.009,.007,4);
    b.ball('plaster:#f1ead6',.42+dx,1.48+h,-11.92+dz,.04,.035,.04,7);
  }
  // Glass pastry display case.
  for (const gx of [.77,1.73]) for (const gz of [-11.71,-12.13])
    box(metal,gx,1.07,gz,.035,.78,.035);
  box(metal,1.25,1.07,-11.71,.995,.035,.035);
  box(metal,1.25,1.07,-12.13,.995,.035,.035);
  box(metal,1.25,1.82,-11.71,.995,.035,.035);
  box(metal,1.25,1.82,-12.13,.995,.035,.035);
  box(glass,1.25,1.105,-11.705,.93,.70,.014);
  box(glass,1.25,1.105,-12.135,.93,.70,.014);
  box(glass,.77,1.105,-11.92,.014,.70,.40);
  box(glass,1.73,1.105,-11.92,.014,.70,.40);
  for (const y of [1.34,1.57]) box('glass:#b7d0cb',1.25,y,-11.92,.88,.016,.36);
  box('glow:#ffe9b8',1.25,1.795,-11.92,.86,.025,.08);
  for (const [px,py,pz,k] of [[.98,1.11,-11.86,'plaster:#f2dfbd'],[1.23,1.11,-11.96,'fabric:#7a4630'],
    [1.49,1.11,-11.87,'fabric:#d79c9a'],[1.08,1.365,-11.92,'plaster:#e8d4a2'],
    [1.38,1.365,-11.92,'fabric:#c98545'],[1.15,1.596,-11.92,'plaster:#f0e8d6']]) {
    box(k,px,py,pz,.19,.11,.16);
    b.ball('plaster:#b93c36',px,py+.13,pz,.035,.03,.035,7);
  }
  box('fabric:#e8dcc0',2.90,1.07,-11.88,.24,.035,.32);
  box('wood:#4e2e1d',2.89,1.105,-11.89,.22,.02,.30);
  box('fabric:#b55c51',2.88,1.125,-11.87,.18,.012,.26);

  /* ---------- tables, chairs and place settings ---------- */
  const chair = (cx,cz,tx,tz) => {
    const a = Math.atan2(tx-cx,tz-cz);
    for (const s of [-1,1]) {
      lbox(mahog,cx,cz,a,s*.19,0,.16,.055,.45,.055);
      lbox(mahog,cx,cz,a,s*.198,0,-.19,.058,1.02,.06);
      lbox(mahog,cx,cz,a,s*.19,.14,0,.035,.035,.36);
    }
    lbox(mahog,cx,cz,a,0,.41,0,.49,.06,.46);
    lbox(pad,cx,cz,a,0,.47,.01,.42,.055,.40);
    lbox(pad,cx,cz,a,0,.60,-.17,.36,.36,.058);
    lbox(mahog,cx,cz,a,0,.955,-.178,.49,.07,.07);
    lbox(mahog,cx,cz,a,0,.565,-.175,.43,.045,.06);
    lbox(mahog,cx,cz,a,0,.11,.16,.43,.032,.035);
  };
  const table = (x,z,idx) => {
    b.lathe(cloth2,x,z,.012,[[.73,.012],[.75,.06],[.705,.40],[.675,.71],[.70,.752],[.655,.762]],16);
    b.lathe(cloth,x,z,.05,[[.68,.05],[.665,.34],[.655,.70],[.685,.742],[.64,.752]],16);
    b.disc('glass:#b6d3c7',x,z,.752,.46,.46,.016,16);
    b.disc('glass:#e4eee9',x,z,.768,.35,.35,.004,16);
    for (let k=0;k<4;k++) {
      const a=k*PI/2 + (idx%2 ? PI/4 : 0);
      const dx=sin(a), dz=cos(a);
      const mx=x+dx*.52, mz=z+dz*.52;
      rbox(k%2 ? 'fabric:#bb6458' : 'fabric:#a94f45',mx,.761,mz,.37,.012,.25,a);
      rbox('fabric:#e6d6b5',mx,.773,mz,.19,.008,.19,a);
      b.disc('plaster:#f2ebdc',mx,mz,.775,.12,.12,.012,12);
      b.disc('plaster:#e5dbc5',mx,mz,.787,.085,.085,.006,10);
      const gx=x+dx*.55+cos(a)*.15, gz=z+dz*.55-sin(a)*.15;
      b.lathe('glass:#d6e6e0',gx,gz,.765,[[.043,0],[.012,.015],[.009,.10],[.032,.165],[.046,.215],[.044,.235]],8);
      const c1x=x+dx*.55-cos(a)*.15, c1z=z+dz*.55+sin(a)*.15;
      lbox(metal,x,z,0,c1x-x+cos(a)*.05,.765,c1z-z+sin(a)*.05,.018,.012,.17);
      lbox(metal,x,z,0,c1x-x-cos(a)*.03,.765,c1z-z-sin(a)*.03,.018,.012,.15);
      const nx=mx+dx*.02, nz=mz+dz*.02;
      box(k%2?'fabric:#f4ead2':'fabric:#d8b8a0',nx,.785,nz,.065,.028,.09);
    }
    box(brass,x,.778,z+.02,.12,.13,.028);
    box('fabric:#efe3c5',x,.795,z+.034,.085,.085,.01);
    box(darkWood,x,.83,z+.04,.026,.045,.008);
  };
  for (const [x,z] of [[-2.28,-3.65],[2.28,-3.65],[-2.28,-6.85],[2.28,-6.85],[-2.28,-9.85],[2.28,-9.85]]) {
    table(x,z,Math.round(Math.abs(x+z)));
    for (let k=0;k<4;k++) {
      const a=k*PI/2;
      const cx=x+sin(a)*.82, cz=z+cos(a)*.82;
      chair(cx,cz,x,z);
    }
  }
}
