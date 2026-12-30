// Viewed: Balad 3rEveZMCLeqQtN photo 0 (review_photo-291120, open door/flower arch),
// photo 1 (poi_photo-3266514, same entrance), photo 6 (poi_photo-3095095, full frontage
// and roof sign); menus 2-4 and sandwich 5 used only for palette/context. KojaOK
// listing 4466/b193e379... shows the same arch, oval plaque, urns and night frontage.
export const venue = {
  name: 'Erika Cafe',
  fa: 'کافه اریکا',
  photos: [
    'https://balad.ir/p/3rEveZMCLeqQtN/gallery', // 0-1 entrance, 6 whole facade; 2-4 menus, 5 food
    'https://kojaok.com/biz/4466/کافه-اریکا-تهران', // night facade, media/main/images/6W6JUWBR0YbnNb73DHXI2g/b193e379-c1a1-4ce5-878a-ad9ed1c70f92.jpg
  ],
  observed: 'Balad listing کافه اریکا (token 3rEveZMCLeqQtN) sits at 35.701539, 51.41002, 5 m from the roster pin and matches OSM node 11059475548 (Enghelab No. 791). KojaOK also gives No. 791 Enghelab, between Kolej bridge and Valiasr, opposite Khark alley. The frontage is a dark blue-black steel-and-glass arched shopfront: full-width semicircular fanlight with outer arch, two concentric rings, radial muntins and a central post; central open double doors with panelled lower halves; two 2x4 side windows over raised wood panels; a lush rose garland arch (cream, blush, peach, coral, pale yellow roses with eucalyptus/leaves); two silver pedestal urns with large pink/white/yellow bouquets; a gunmetal canopy box with three recessed round downlights, security camera, white rooftop Persian channel letters کافه اریکا on twin rails, and a cream oval CAFÉ ERIKA plaque on the right pier. Behind the open doors: black ceiling, staggered cream bell pendants, warm beige left wall with framed pictures, dark right wall with a tall leafy plant, light stone-tiled floor, rows of lights over a glowing pastry display and shelves, white CAFÉ ERIKA lettering on the dark rear wall, and warm wood tables with black-frame woven-seat chairs.',
  estimated: 'Balad photo 6 (day, open doors) is treated as the current frontage; the older KojaOK night photo shows closed doors, a transom reading ERIKA FOOD CAFE, white flowers and a purple kiosk, which are not placed. Façade width, interior depth, exact rose count, unseen rear/right seating layout, bar display contents and wall frames are inferred from the 1.5 m doorway and visible perspective. The upper storeys and neighbouring shops are outside this footprint and omitted. No photo textures or imported geometry.',
  width: 4.6, depth: 7.4, entry: 0,
  eye: [0, 6.8, 0.15], aim: [0, -0.6],
  solids: [
    [-2.23,-3.7,.08,3.7], [2.23,-3.7,.08,3.7], [0,-7.2,2.3,.1],
    [-1.53,-.05,.78,.08], [1.53,-.05,.78,.08],
    [-.95,.4,.1,.36], [.95,.4,.1,.36],
    [-1.48,.55,.33,.33], [1.48,.55,.33,.33],
    [0,-6.75,1.6,.36], [1.1,-.72,.27,.27],
    [-1.2,-1.8,.53,.53], [-1.2,-2.38,.3,.25], [-1.2,-1.22,.3,.25],
    [1.12,-2.8,.53,.53], [1.12,-3.4,.3,.25], [1.12,-2.2,.3,.25],
  ],
};

export function draw(b, sign) {
  const { sin, cos, PI, sqrt, max } = Math, box = (...a) => b.box(...a);
  const navy = 'wood:#18262f', steel = 'metal:#14212a', gun = 'metal:#3f4b51';
  const darkWall = 'plaster:#161d22', wood = 'wood:#8a5836', black = 'metal:#202428';
  const warm = 'glow:#ffe2b0', cream = 'plaster:#e8dfcc', glass = 'glass:#a8c4cb';
  const rbox = (key,x,y,z,w,h,d,a=0) => {
    if (!a) return box(key,x,y,z,w,h,d);
    const c = cos(a), s = sin(a), P = (lx,ly,lz) => [x+lx*c+lz*s,y+ly,z-lx*s+lz*c];
    const A=P(-w/2,0,-d/2),B=P(w/2,0,-d/2),C=P(w/2,0,d/2),D=P(-w/2,0,d/2);
    const E=P(-w/2,h,-d/2),F=P(w/2,h,-d/2),G=P(w/2,h,d/2),H=P(-w/2,h,d/2);
    b.quad(key,A,B,C,D); b.quad(key,E,F,G,H); b.quad(key,A,B,F,E);
    b.quad(key,D,C,G,H); b.quad(key,A,D,H,E); b.quad(key,B,C,G,F);
  };
  const lbox = (key,cx,cz,a,lx,y,lz,w,h,d) => rbox(key,cx+lx*cos(a)+lz*sin(a),y,cz-lx*sin(a)+lz*cos(a),w,h,d,a);

  /* pavement, slab and tiled interior floor */
  b.floor('concrete:#88857c',0,1.35,4.96,2.7,-.03);
  box('concrete:#77746c',0,-.24,-3.7,4.6,.22,7.4);
  b.floor('tile:#d0c7b5',0,-3.66,4.44,7.22,.008);
  box('stone:#454744',0,-.045,.22,2.05,.04,.44);
  box('stone:#2d3130',0,.003,.47,2.05,.025,.09);

  /* dark side walls, interior linings, rear wall and high black ceiling */
  for (const q of [-1,1]) box(darkWall,q*2.25,0,-3.7,.12,4.55,7.4);
  box('plaster:#a6967e',-2.14,0,-3.7,.09,4.3,7.2);
  box('plaster:#22282e',2.14,0,-3.7,.09,4.3,7.2);
  box('plaster:#121619',0,0,-7.3,4.44,4.45,.16);
  box('plaster:#121517',0,4.25,-3.7,4.36,.14,7.25);
  box('concrete:#74716a',0,4.39,-3.7,4.6,.16,7.4);

  /* facade piers and spandrels around the full-width glass fanlight */
  for (const q of [-1,1]) {
    box(darkWall,q*2.09,0,-.05,.42,4.55,.16);
    box(steel,q*1.89,0,-.02,.06,4.45,.13);
  }
  for (let i=0;i<16;i++) {
    const x0=-1.8+i*.225, x1=x0+.225;
    const y0=2.55+sqrt(max(0,1.8*1.8-x0*x0)), y1=2.55+sqrt(max(0,1.8*1.8-x1*x1));
    b.quad(darkWall,[x0,y0,-.1],[x1,y1,-.1],[x1,4.55,-.1],[x0,4.55,-.1]);
  }

  /* side windows: raised navy panelling, sills, 2x4 steel grids, sheer curtains */
  for (const q of [-1,1]) {
    const wx=q*1.32;
    box(navy,wx,0,-.005,.94,.9,.12);
    box('wood:#1f303a',wx,.12,.058,.68,.54,.025);
    box('wood:#1f303a',wx,.78,.062,.9,.09,.06);
    box('wood:#2a3e49',wx,.87,.035,1.0,.075,.16);
    box(glass,wx,.95,-.075,.84,1.56,.025);
    for (const x of [wx-.42,wx,wx+.42]) box(steel,x,.92,.005,x===wx?.045:.065,1.63,.11);
    for (const y of [.94,1.33,1.73,2.12,2.51])
      box(steel,wx,y,-.015,y===.94||y===2.51?.075:.038,.95,.1);
    for (let k=0;k<4;k++) {
      const c=['fabric:#d9c9a9','fabric:#cbb994','fabric:#e2d4b6','fabric:#d1bf9b'][k];
      box(c,q*(.98+k*.23),.97,-.13+(k%2)*.035,.23,1.5,.035);
    }
  }

  /* central door frame, transom and fanlight glazing */
  for (const q of [-1,1]) {
    box(steel,q*.795,0,.005,.11,2.55,.16);
    box('wood:#2b3f4a',q*.85,2.48,.055,.11,.13,.19);
  }
  for (const q of [-1,1]) {
    box(steel,q*1.83,0,-.02,.14,2.55,.14);
    box(darkWall,q*1.84,2.55,-.05,.08,2.0,.14);
  }
  box('wood:#2c404b',0,2.52,.025,3.78,.11,.17);
  box(steel,0,2.635,.02,3.8,.045,.14);
  const cy=2.55, gz=-.075;
  for (let i=0;i<18;i++) {
    const a=PI*i/18, c=PI*(i+1)/18;
    b.quad(glass,[.006,cy,gz],[1.8*cos(a),cy+1.8*sin(a),gz],
      [1.8*cos(c),cy+1.8*sin(c),gz],[-.006,cy,gz]);
  }
  const arc=(r,a,z=0)=>[r*cos(a),cy+r*sin(a),z];
  for (let i=0;i<18;i++) {
    const a=PI*i/18, c=PI*(i+1)/18;
    b.rod(steel,arc(1.8,a),arc(1.8,c),.055,.055,5);
    b.rod(steel,arc(1.28,a),arc(1.28,c),.028,.028,4);
    b.rod(steel,arc(.74,a),arc(.74,c),.036,.036,4);
  }
  for (const d of [30,60,90,120,150]) {
    const a=d*PI/180;
    b.rod(steel,arc(.03,a),arc(1.8,a),d===90?.04:.028,d===90?.04:.028,4);
  }
  for (const d of [15,45,75,105,135,165]) {
    const a=d*PI/180;
    b.rod(steel,arc(1.28,a),arc(1.8,a),.022,.022,4);
  }
  box(steel,0,2.55,-.01,3.76,.065,.13);

  /* open outward double doors: lower panels, 2x4 glazed upper grids, pulls */
  for (const q of [-1,1]) {
    const a=q*100*PI/180, hingeX=q*.75, hz=.06;
    const cxx=hingeX+(-q*.36)*cos(a), czz=hz+(-q*.36)*(-sin(a));
    lbox(navy,cxx,czz,a,0,0,0,.72,.8,.06);
    lbox('wood:#20313b',cxx,czz,a,0,.11,.034,.54,.54,.02);
    lbox('wood:#20313b',cxx,czz,a,0,.11,-.034,.54,.54,.02);
    lbox(glass,cxx,czz,a,0,.8,0,.56,1.55,.018);
    for (const lx of [-.3225,.3225]) lbox(navy,cxx,czz,a,lx,.8,0,.075,1.6,.06);
    for (const y of [.8,1.18,1.57,1.96,2.34]) lbox(navy,cxx,czz,a,0,y,0,y===.8||y===2.34?.69:.57,y===.8||y===2.34?.08:.038,.065);
    lbox(navy,cxx,czz,a,0,.8,0,.038,1.6,.06);
    lbox('metal:#2c363a',cxx,czz,a,q*.245,1.02,.048,.026,.52,.035);
  }

  /* gunmetal canopy box, seams, soffit downlights, camera and roof sign rails */
  box(gun,0,4.56,.17,4.34,.94,.7);
  box('metal:#131b20',0,4.49,.15,4.42,.09,.76);
  box('metal:#182126',0,5.49,.16,4.42,.11,.76);
  for (const x of [-.72,.72]) box('metal:#2c383e',x,4.58,.522,.018,.88,.018);
  for (const x of [-1.38,0,1.38]) {
    b.disc('metal:#aab1ae',x,4.49,.25,.075,.075,.022,10);
    b.disc('glow:#fff2ce',x,4.482,.25,.05,.05,.018,10);
  }
  box('metal:#dadbd4',2.04,4.35,.28,.09,.08,.12);
  b.ball('metal:#1a1e20',2.04,4.39,.35,.028,.028,.022,7);
  for (const x of [-1.05,1.05]) box('metal:#bac0bb',x,5.58,-.05,.045,.58,.055);
  box('metal:#c8cbc5',0,5.77,-.02,2.75,.032,.045);
  box('metal:#c8cbc5',0,6.13,-.02,2.75,.032,.045);
  sign(0,5.96,.045,2.35,.54,'کافه اریکا','','transparent','#f6f3ea',0);

  /* cream oval CAFÉ ERIKA plaque on the right pier */
  b.ball('metal:#6d5b3c',2.1,2.56,.07,.175,.245,.025,14);
  b.ball('plaster:#e8d5aa',2.1,2.56,.09,.16,.23,.028,14);
  sign(2.1,2.49,.126,.235,.14,'','CAFÉ ERIKA','transparent','#604828',0);
  b.rod('metal:#604828',[2.1,2.66,.136],[2.1,2.76,.136],.012,.008,4);
  b.ball('metal:#604828',2.1,2.66,.136,.025,.045,.01,7);

  /* rose garland arch around the doorway */
  const petals=['#f3c3b2','#f6e3c3','#e89b99','#f2d286','#fbf2e4','#e98970','#f4d7c1','#dba9b7','#cf5b51'];
  const leaves=['plaster:#55703d','plaster:#6f8546','plaster:#3f5a34','plaster:#82945b'];
  const rose=(x,y,z,r,k,n=6)=>b.ball(k,x,y,z,r,r*.85,r,n);
  for (let ring=0;ring<3;ring++) {
    const R=1.05+(ring-1)*.115, count=ring===1?28:22;
    for (let i=0;i<count;i++) {
      const t=.02+PI*(i+.35*ring)/(count-1), rr=R+.055*sin(i*2.37+ring);
      const x=cos(t)*rr, y=2.58+sin(t)*rr;
      const z=.17+.09*sin(i*1.71+ring*2);
      const k=petals[(i*5+ring*3+(i>>2))%petals.length];
      rose(x,y,z,.06+.03*(.5+.5*sin(i*3.1+ring)),k,5);
      if (ring!==1 && i%2===0)
        rose(x+.05*cos(t+1.4),y+.05*sin(t+1.4),z+.045,.052,petals[(i+3)%petals.length],5);
    }
  }
  for (let i=0;i<32;i++) {
    const t=.08+PI*(i+.2)/31, R=1.16+.13*sin(i*2.2), x=cos(t)*R, y=2.58+sin(t)*R;
    b.ball(leaves[i%leaves.length],x,y,.18+.09*sin(i*1.3),.085,.055,.038,4);
    if (i%5===0) b.ball(leaves[(i+1)%leaves.length],x+.08,y-.09,.19,.075,.05,.03,4);
  }
  for (const q of [-1,1]) for (let i=0;i<4;i++) {
    const x=q*(.96+.09*sin(i*1.8)), y=2.56-i*.11;
    b.ball(leaves[(i+2)%leaves.length],x,y,.18+.04*cos(i),.075,.12,.035,4);
  }

  /* silver pedestal urns with large mixed rose bouquets flanking the doors */
  for (const q of [-1,1]) {
    const ux=q*1.48, uz=.55;
    b.lathe('metal:#b8bfbd',ux,uz,-.03,[[.16,0],[.18,.045],[.12,.09],[.055,.14],[.045,.3],
      [.075,.34],[.035,.39],[.03,.55],[.065,.63],[.045,.72],[.1,.86],[.155,.96],[.175,1.01]],12);
    b.lathe('metal:#8f9896',ux,uz,.32,[[.052,0],[.085,.025],[.085,.045],[.05,.07]],10);
    for (let i=0;i<15;i++) {
      const a=i*2.399+q, rr=.34*sqrt((i+1)/16);
      const x=ux+cos(a)*rr, y=1.39+.27*sin(i*1.7+q)+.25*cos(a)*rr, z=uz+sin(a)*rr*.8;
      rose(x,y,z,.065+.032*(.5+.5*cos(i*2.1)),petals[(i+q+9)%petals.length],5);
    }
    for (let i=0;i<12;i++) {
      const a=i*2.17+q*.7, rr=.38*sqrt((i+1)/13);
      b.ball(leaves[i%leaves.length],ux+cos(a)*rr,1.32+.3*sin(i*1.4)+.18*sin(a)*rr,
        uz+cos(a)*rr*.7,.09,.055,.048,4);
      if (i%4===0) b.ball(leaves[(i+1)%4],ux+cos(a)*rr*.9,1.08-i*.025,uz+.16,.075,.095,.032,4);
    }
  }

  /* interior: framed pictures on warm left wall, tall plant on dark right */
  for (const [z,y] of [[-1.35,1.75],[-2.15,1.9],[-2.95,1.72]]) {
    box('metal:#2d2419',-2.075,y-.29,z,.045,.58,.44);
    box('plaster:#c9b99a',-2.048,y-.23,z,.012,.46,.33);
    box('plaster:#776b58',-2.04,y-.19,z,.008,.18,.22);
  }
  b.lathe('plaster:#1e2224',1.08,-.72,0,[[.17,0],[.19,.05],[.2,.48],[.17,.52]],10);
  for (let i=0;i<8;i++) {
    const a=i*.9, rr=.16;
    b.ball(i%3?'plaster:#355230':'plaster:#46643b',1.08+cos(a)*rr,.8+i*.145,
      -.72+sin(a)*rr,.17,.28,.12,5);
  }

  /* wood tables, woven-seat black chairs, warm pendant bells and ceiling bars */
  const chair=(x,z,face)=>{
    box(black,x,.42,z,.42,.05,.4);
    box('fabric:#c6a36b',x,.455,z,.35,.045,.33);
    for (const [dx,dz] of [[-.18,-.17],[.18,-.17],[-.18,.17],[.18,.17]])
      box(black,x+dx,0,z+dz,.035,.43,.035);
    box(black,x,.47,z+face*.2,.4,.5,.035);
    box('fabric:#c6a36b',x,.55,z+face*.185,.32,.32,.025);
  };
  const table=(x,z)=>{
    box(wood,x,.73,z,.78,.05,.78);
    for (let i=0;i<3;i++) box('wood:#744627',x-.25+i*.25,.781,z,.025,.006,.74);
    for (const [dx,dz] of [[-.33,-.33],[.33,-.33],[-.33,.33],[.33,.33]])
      box(black,x+dx,0,z+dz,.045,.73,.045);
    box('fabric:#d0b98b',x-.17,.782,z,.3,.008,.22);
    box('fabric:#d0b98b',x+.17,.782,z,.3,.008,.22);
  };
  table(-1.2,-1.8); chair(-1.2,-1.22,1); chair(-1.2,-2.38,-1);
  table(1.12,-2.8); chair(1.12,-2.2,1); chair(1.12,-3.4,-1);
  const pendant=(x,y,z,s=1)=>{
    b.lathe(cream,x,z,y,[[.17*s,0],[.15*s,.035*s],[.105*s,.12*s],[.05*s,.2*s],[.02*s,.245*s]],10);
    b.disc('glow:#ffe3b2',x,z,y+.006,.055*s,.055*s,.03*s,8);
    b.rod(black,[x,y+.24*s,z],[x,4.25,z],.012,.012,4);
    b.disc(black,x,z,4.21,.045,.045,.04,6);
  };
  for (let i=0;i<4;i++) {
    pendant(-.93,[2.08,1.9,2.2,2.35][i],-.85-i*1.02,[1,1.05,1,1.08][i]);
    pendant(.96,[2.15,1.98,2.3,2.2][i],-1.25-i*1.15,[1,1.04,1,1.05][i]);
  }
  pendant(.18,2.55,-5.05,1.1);
  for (const [y,z,w] of [[3.42,-4.05,1.05],[3.25,-4.95,.9],[3.05,-5.65,.8]])
    box('glow:#ffe0ae',0,y,z,w,.04,.06);

  /* rear CAFÉ ERIKA wall lettering, back shelves, bar, glowing pastry case */
  sign(0,2.2,-7.21,1.9,.44,'','CAFÉ ERIKA','transparent','#f1efe8',0);
  sign(0,2.55,-7.21,.95,.16,'','Sandwich ·','transparent','#c8c2b4',0);
  const shelfItem=['plaster:#e9e3d3','glow:#d7b06b','plaster:#9b5c46','glass:#9fb9b6'];
  for (const q of [-1,1]) {
    for (const y of [1.08,1.48,1.88,2.28]) {
      box('wood:#2b211a',q*1.58,y,-7.08,.88,.045,.24);
      box('glow:#ffdb9d',q*1.58,y+.006,-6.96,.74,.016,.02);
      for (let i=0;i<4;i++)
        box(shelfItem[(i+Math.round(y*10)+q)%4],q*(1.22+i*.21),y+.05,-7.08,.13,.18+(i%2)*.05,.15);
    }
    for (const x of [q*1.16,q*2.0]) box('wood:#241b15',x,.96,-7.08,.045,1.75,.22);
  }
  box('wood:#241d19',0,0,-6.84,3.25,.98,.56);
  for (let i=0;i<11;i++) box('wood:#33251b',-1.45+i*.29,0,-6.55,.03,.84,.025);
  box('stone:#b8afa0',0,.98,-6.82,3.32,.075,.68);
  box('metal:#23292b',0,1.04,-6.82,1.8,.06,.58);
  box('glass:#c3d8d3',-.35,1.1,-6.82,1.76,.58,.5);
  for (const y of [1.12,1.4]) {
    box('glow:#ffe2b3',-.35,y,-6.78,1.58,.018,.34);
    for (let i=0;i<5;i++)
      box(['plaster:#e8cda4','plaster:#8a563c','plaster:#d99a9b','plaster:#f1e3c7','plaster:#b07a48'][i],
        -.99+i*.32,y+.025,-6.82,.22,.09+(i%2)*.03,.25);
  }
  box('metal:#7f8785',1.18,1.055,-6.82,.68,.42,.46);
  box('metal:#9fa6a3',1.18,1.47,-6.82,.62,.045,.4);
  for (const x of [1.02,1.34]) b.disc(black,x,-6.64,1.24,.065,.065,.03,8);
  b.disc('glow:#ffcf8a',-1.2,1.03,-6.42,.06,.06,.02,8);
}
