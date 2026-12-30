// Balad: فروشگاه کتاب افق, token PcfFe95AKA2KKu, photo poi_photo-100273 (/poi-images/full/v/65096.jpg)
// Official contact page: https://ofoqbooks.com/contact-us (store address at Enghelab, beside Cinema Sepideh, corner of Osku Alley)
export const venue = {
  name: 'Ofoq Book Store', fa: 'کتاب‌فروشی افق',
  photos: ['https://balad.ir/p/PcfFe95AKA2KKu'],
  observed: 'Verified branch: Balad listing فروشگاه کتاب افق at 51.399266, 35.701338 sits within 5 m of the roster pin (51.399238, 35.701298), and the official Ofoq contact page gives the shop at Enghelab St beside Cinema Sepideh, corner of Osku Alley. The single Balad photo (poi_photo-100273) shows the corner frontage: white fascia with raised gold Persian logo "افق" and small "کتاب"; aluminium-framed glass door and tall display window with low face-out books; red-brown brick piers and corner wall with a white-framed green chalkboard and blue plaque; red stone plinth; cream pendant shade and shelves/display table visible inside; upper-floor balcony with blue-grey pointed-arch metal railing, white fluted pilasters, blue-grey shuttered windows and a wall AC unit.',
  estimated: 'Dimensions, room depth, left neighbour bay, interior side/rear shelving, table layout, ceiling and roof are inferred from the door module and storefront proportions. Chalkboard and small plaque lettering is illegible in the photo, so they carry stylised chalk marks rather than invented wording. The poster figure, counter and unseen upper/right facade are approximate.',
  width: 8.4, depth: 8.8, entry: 0.68, eye: [2.65, 4.9, 0.17], aim: [0.55, -0.65],
  solids: [
    [-4.1,-4.4,.1,4.4],[4.1,-5.63,.1,3.18],[0,-8.7,4.2,.1],
    [-3.5,-.18,.7,.18],[-1.12,-.18,.3,.18],[-.39,-.12,.43,.12],
    [1.53,-.1,.22,.12],[-3.82,-.18,.36,.18],
    [2.55,-.9,.62,.62],[3.65,-2.0,.55,.55],
    [3.84,-5.55,.26,2.85],[0,-8.42,3.8,.26],[-3.84,-5,.26,2.6],
    [1.95,-2.65,.55,.9],[-.35,-1.55,.41,.7],[-2.1,-.28,.72,.2],
  ],
};

const { sin, cos, PI, SQRT1_2: R } = Math;
const brick='brick:#7d3c31', brickD='brick:#6f342c', mortar='#b9a99b';
const alu='metal:#929da1', aluD='metal:#5c676d', steel='metal:#c7cdcc';
const white='plaster:#e4e5df', trim='metal:#7d929d', slate='metal:#657d8d';
const oak='wood:#b58958', pine='wood:#d7b98c', cream='plaster:#eee5cf';
const floorT='tile:#d5c5a8', glass='glass:#bfd4d0', darkGlass='glass:#506875';
const gold='#c9a43f', goldD='#6f5720';
const covers=['#b83a32','#e2cfa9','#285f69','#d8d2c4','#222636','#c67c35','#738b55','#8b2f4a','#eee8da','#3a4f7a','#dec066','#743b2d'];
const both=[-1,1];

export function draw(b, sign) {
  const box=b.box.bind(b), q=b.quad.bind(b), floor=b.floor.bind(b);
  const rod=(k,a,c,r=.02,e=r,n=5)=>b.rod(k,a,c,r,e,n);
  const panel=(k,x,y,z,w,h)=>q(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);

  // Corner plan: front along Z=0, chamfer from (1.75,0) to (4.2,-2.45), right side along X=4.2.
  const L=Math.hypot(2.45,2.45);
  const cp=(s,d,y)=>[1.75+s*R+d*R,y,-s*R+d*R];
  const face=(k,s1,s2,y1,y2,d=0)=>q(k,cp(s1,d,y1),cp(s2,d,y1),cp(s2,d,y2),cp(s1,d,y2));

  // Ground floor shell, floor, ceiling and back rooms.
  box('stone:#3a3535',0,-.16,-4.4,8.4,.16,8.8);
  floor(floorT,-.05,-4.35,8.05,8.55,0);
  for (let i=0;i<9;i++) box('tile:#c6b496',-3.8+i*.95,-.005,-4.35,.015,.008,8.5);
  for (let j=0;j<10;j++) box('tile:#c6b496',-.05,-.004,-.4-j*.86,8.05,.007,.015);
  box(cream,-4.08,0,-4.4,.2,2.95,8.8);
  box('plaster:#eadfc9',0,0,-8.7,8.2,2.95,.2);
  box(brick,4.1,0,-5.63,.2,2.95,6.35);
  box('plaster:#e6e4dc',0,2.95,-4.4,8.1,.14,8.6);
  for (const [x,z] of [[-1.8,-2.1],[1.5,-2.1],[-1.8,-5.8],[1.5,-5.8],[.6,-4.2]]) {
    b.disc('glow:#fff3d2',x,z,2.93,.07,.07,.018,12);
    b.disc('metal:#b9b8ae',x,z,2.935,.095,.095,.015,12);
  }

  // Front storefront: left neighbour shutter, brick piers, display window, main window and 1.22 m door.
  box(aluD,-3.82,.12,-.13,.62,2.78,.2);
  for (let i=0;i<4;i++) box(alu,-3.82,.18,-.035,.035,2.62,.02);
  for (let i=0;i<6;i++) box('metal:#4e585d',-3.82,.56+i*.4,-.03,.58,.022,.018);
  box(brick,-3.14,.1,-.18,.64,2.85,.36);
  box('stone:#8e4d45',-3.14,0,-.19,.66,.13,.39);
  box('stone:#8e4d45',-2.10,0,-.11,1.36,.34,.22);
  panel(glass,-2.10,.34,-.015,1.34,2.58);
  box(alu,-2.78,.34,-.045,.06,2.6,.09);
  box(alu,-1.42,.34,-.045,.06,2.6,.09);
  box(alu,-2.10,2.84,-.045,1.42,.1,.1);
  box(cream,-2.10,.34,-.16,1.32,.06,.25);
  panel(glass,-2.10,.4,-.03,1.3,2.48);
  box(brick,-1.12,.1,-.18,.6,2.85,.36);
  box('stone:#8e4d45',-1.12,0,-.19,.62,.13,.39);
  box('stone:#8e4d45',-.39,0,-.11,.86,.16,.24);
  panel(glass,-.39,.16,-.03,.82,2.76);
  box(alu,-.80,.1,-.05,.055,2.82,.1);
  box(alu,.02,.1,-.05,.075,2.82,.1);
  box(alu,-.39,.14,-.05,.82,.065,.09);
  box(alu,-.39,2.84,-.05,.82,.095,.1);
  // Glass door with long pull and the stickers visible on the pane.
  box('stone:#8e4d45',.68,0,-.08,1.22,.07,.19);
  panel(glass,.68,.08,-.02,1.17,2.74);
  box(alu,.64,.08,-.045,.045,2.78,.085);
  box(alu,.68,2.82,-.045,1.25,.095,.095);
  box(alu,.68,1.72,-.045,1.2,.04,.08);
  rod(steel,[1.13,.96,.045],[1.13,1.63,.045],.024,.024,8);
  rod(steel,[1.09,1.0,.065],[1.13,1.0,.045],.016);
  rod(steel,[1.09,1.59,.065],[1.13,1.59,.045],.016);
  b.disc('metal:#7b8588',.08,1.08,-.008,.045,.045,.018,10);
  b.disc('#b9dfd0',.55,1.58,.012,.105,.105,.01,18);
  panel('#e8f2ed',.55,1.50,.024,.16,.13);
  q('#bf3a2c',[.36,1.05,.026],[.55,1.05,.026],[.55,1.3,.026],[.36,1.3,.026]);
  q('#f0e9da',[.4,1.1,.03],[.52,1.1,.03],[.52,1.25,.03],[.4,1.25,.03]);
  b.disc('#d7b33e',.91,1.39,.014,.095,.058,.012,14);
  panel('#6d5d22',.91,1.375,.028,.11,.025);
  // Right metal post returns into the chamfer brickwork.
  box(alu,1.52,.1,-.07,.4,2.84,.14);
  for (const y of [.55,1.45,2.35]) b.disc(aluD,1.52,y,0,.022,.022,.018,8);

  // Chamfer brick wall, frame and inner lining.
  face(brick,0,L,.08,2.95,0);
  face('plaster:#d8cbb7',0,L,0,2.95,-.24);
  q('plaster:#b9a893',[1.75,2.94,0],[4.2,2.94,-2.45],[4.2,2.94,-2.69],[1.75,2.94,-.24]);
  {
    const s1=0.5, s2=L;
    face('stone:#8e4d45',0,L,0,.16,.045);
    face(brick,s1,s2,.16,2.95,.045);
  }
  // Green chalkboard with silver frame and chalk scribbles, blue number plaque above.
  const board=(u,v,dy=0)=>cp(1.76+u, .065+dy, 1.66+v);
  const bs=.42, bh=.48;
  q(steel,board(-bs,-bh),board(bs,-bh),board(bs,bh),board(-bs,bh));
  q('#315b4b',board(-bs+.032,-bh+.032),board(bs-.032,-bh+.032),board(bs-.032,bh-.032),board(-bs+.032,bh-.032));
  const chalk='#dce6dc';
  for (let i=0;i<5;i++) {
    const y=-.28+i*.145, w=.29+((i*7)%4)*.035;
    for (let j=0;j<5;j++) {
      const x0=-.28+j*.125;
      if ((i*3+j*5)%4===0) continue;
      const p1=cp(1.76+x0,.067,1.66+y+.012*sin(i+j));
      const p2=cp(1.76+x0+w*.34,.067,1.66+y+.025*sin(i*2+j));
      rod(chalk,p1,p2,.006,.005,4);
    }
  }
  q('#2f6aa3',board(-.18,.62),board(.18,.62),board(.18,.82),board(-.18,.82));
  q('#d4e1e8',board(-.16,.64),board(.16,.64),board(.16,.795),board(-.16,.795));
  for (let i=0;i<2;i++) {
    const y=.68+i*.055;
    rod('#2f6aa3',cp(1.76-.12,.068,1.66+y),cp(1.76+.12,.068,1.66+y),.007,.006,4);
  }

  // White fascia band, grey-blue moldings, sign.
  box(white,-1.225,2.95,.02,5.95,.86,.13);
  for (let i=0;i<4;i++) box('metal:#c2c6c3',-3.55+i*1.55,2.97,.089,.016,.82,.012);
  box('metal:#8b9aa2',-1.225,2.9,.035,5.98,.09,.16);
  face(white,0,L,2.95,3.81,.095);
  face('metal:#8b9aa2',0,L,2.9,2.99,.095);
  q('metal:#768995',cp(0,.095,2.89),cp(L,.095,2.89),cp(L,.075,2.99),cp(0,.075,2.99));
  // Raised gold lettering with darker backing shadow.
  const sy=3.43, sm=1.28, sd=.125;
  sign(cp(sm-.035,sd,3.46)[0],sy+.03,cp(sm-.035,sd,3.46)[2],1.62,.74,'افق','', 'transparent',goldD,PI/4);
  sign(cp(sm,sd,sy)[0],sy,cp(sm,sd,sy)[2],1.62,.74,'افق','', 'transparent',gold,PI/4);
  sign(cp(sm-.018,sd,3.01)[0],3.03,cp(sm-.018,sd,3.01)[2],.3,.13,'کتاب','', 'transparent',goldD,PI/4);
  sign(cp(sm,sd,3.0)[0],3.0,cp(sm,sd,3.0)[2],.3,.13,'کتاب','', 'transparent',gold,PI/4);
  // Small gold directory plaques over the neighbouring shop bay.
  for (let i=0;i<3;i++) {
    const x=-3.99+i*.25;
    box('metal:#b99348',x,3.02,.045,.215,.34,.045);
    box('metal:#d1ad5c',x,3.05,.075,.19,.285,.018);
    panel('#6e5525',x,3.14,.097,.11,.028);
  }

  // Balcony slab wrapping front, chamfer and right side, with layered white edge.
  box('plaster:#d6d9d6',-1.225,3.81,.16,5.98,.36,.38);
  box(white,-1.225,3.78,.3,6.02,.075,.08);
  box('metal:#8b979d',-1.225,3.74,.1,5.94,.07,.3);
  const slabOut=.34;
  q(white,cp(0,slabOut,4.17),cp(L,slabOut,4.17),cp(L,0,4.17),cp(0,0,4.17));
  q('metal:#8b979d',cp(0,slabOut,3.79),cp(L,slabOut,3.79),cp(L,slabOut,4.17),cp(0,slabOut,4.17));
  q(white,cp(0,0,4.13),cp(L,0,4.13),cp(L,slabOut,4.13),cp(0,slabOut,4.13));
  q('plaster:#c9ccca',cp(0,0,3.81),cp(L,0,3.81),cp(L,slabOut,3.81),cp(0,slabOut,3.81));
  box(white,4.34,3.81,-5.55,.34,.36,6.3);
  box('metal:#8b979d',4.53,3.74,-5.55,.08,.075,6.34);

  // Blue-grey balcony railing: main uprights, top/bottom rails and paired pointed arches.
  function railing(pts) {
    const n=pts.length-1;
    for (let i=0;i<n;i++) {
      const [ax,az]=pts[i],[bx,bz]=pts[i+1], d=Math.hypot(bx-ax,bz-az), bays=Math.max(1,Math.round(d/.29));
      for (let j=0;j<=bays;j++) {
        const t=j/bays, x=ax+(bx-ax)*t, z=az+(bz-az)*t;
        rod(trim,[x,4.13,z],[x,5.15,z],.021,.019,5);
      }
      for (const y of [4.16,5.13]) rod(trim,[ax,y,az],[bx,y,bz],.026,.026,6);
      for (let j=0;j<bays;j++) {
        const t0=j/bays, t1=(j+1)/bays, tm=(t0+t1)/2;
        const p=(t,y)=>[ax+(bx-ax)*t,y,az+(bz-az)*t];
        for (const s of both) {
          const a=p(s<0?t0:t1,4.55), m=p(tm,4.97), c=p(tm,4.45);
          rod(trim,a,p((t0+tm)/2,4.86),.013,.012,4);
          rod(trim,p((t0+tm)/2,4.86),m,.013,.012,4);
          rod(trim,m,p((tm+t1)/2,4.86),.013,.012,4);
          rod(trim,p((tm+t1)/2,4.86),p(s<0?t1:t0,4.55),.013,.012,4);
          rod(trim,p(s<0?t0:t1,4.3),p(tm,4.52),.011,.01,4);
        }
      }
    }
  }
  const ch=(s)=>[cp(s,slabOut,0)[0],cp(s,slabOut,0)[2]];
  railing([[-4.12,.35],[.3,.35],[ch(0)[0],.35],ch(0),ch(L),[4.48,-2.22],[4.48,-5.8],[4.48,-8.6]]);

  // Upper storey walls and cornice.
  box('plaster:#dfe1dd',-1.22,4.17,-.1,5.94,3.25,.2);
  for (let i=0;i<4;i++) q('plaster:#dfe1dd',cp(i*L/4,.0,4.17),cp((i+1)*L/4,0,4.17),cp((i+1)*L/4,0,7.42),cp(i*L/4,0,7.42));
  box('plaster:#d9dbd7',4.1,4.17,-5.45,.2,3.25,6.7);
  box('plaster:#d6d8d4',0,4.17,-8.7,8.2,3.25,.2);
  box('plaster:#e5e3da',-4.1,4.17,-4.4,.2,3.25,8.8);
  box('stone:#c9c8bf',0,7.36,-.02,8.62,.16,8.9);
  box('stone:#b7b6ad',0,7.2,-.02,8.66,.16,8.94);
  // Fluted white pilasters and tall blue-grey framed windows on the upper floor.
  function pilaster(x,z) {
    box('plaster:#e9e8df',x,4.32,z,.46,2.72,.16);
    for (let i=-2;i<=2;i++) box('plaster:#bfc2be',x+i*.082,4.38,z+.088,.028,2.6,.02);
    box('plaster:#f0efe7',x,4.28,z+.05,.52,.1,.2);
    box('plaster:#f0efe7',x,7.0,z+.05,.52,.09,.2);
  }
  function windowUp(x,z,w,y0,h,yaw=0) {
    const p=(u,v,d=0)=>[x+u*cos(yaw)+d*sin(yaw),v,z-u*sin(yaw)+d*cos(yaw)];
    const pane=(k,u,v,ww,hh,d=0)=>q(k,p(u-ww/2,v,d),p(u+ww/2,v,d),p(u+ww/2,v+hh,d),p(u-ww/2,v+hh,d));
    pane('metal:#6f8796',0,y0,w+.16,h+.14,.02);
    pane(darkGlass,0,y0+.06,w,h,.045);
    pane('metal:#879da9',0,y0+h*.5,w+.08,.055,.065);
    pane('metal:#879da9',0,y0,w+.1,.07,.065);
    for (let i=0;i<4;i++) pane('metal:#a6b5ba',-w/2+.08+i*w*.28,y0+.08,.045,h-.1,.07);
    for (const s of both) {
      pane('metal:#658090',s*(w/2+.025),y0+.03,.22,h,.09);
      for (let i=0;i<7;i++) pane('metal:#435968',s*(w/2+.025),y0+.28+i*.22,.16,.045,.105);
    }
    if (yaw===0) {
      box(cream,x,y0+.06,z-.03,w*.83,.16,.03);
      for (let i=0;i<5;i++) box('#cec4ae',x-w*.36+i*w*.18,y0+.07,z-.012,.015,h*.82,.015);
    }
  }
  windowUp(-3.35,.0,.92,4.55,2.0);
  windowUp(-1.55,.0,.92,4.55,2.0);
  windowUp(.55,.0,.92,4.55,2.0);
  // Chamfer balcony door.
  face('metal:#6f8796',1.02,1.96,4.48,6.62,.05);
  face(darkGlass,1.07,1.91,4.54,6.56,.075);
  face('metal:#879da9',1.04,1.94,5.53,5.59,.095);
  face('metal:#658090',1.72,1.95,4.5,4.62,.085);
  pilaster(-.48,.04);
  pilaster(1.12,.04);
  function pilasterC(s) {
    face('plaster:#e9e8df',s-.12,s+.12,4.32,7.04,.14);
    for (let i=-2;i<=2;i++) face('plaster:#bfc2be',s+i*.04-.006,s+i*.04+.006,4.38,6.98,.18);
  }
  pilasterC(.28); pilasterC(2.72);
  windowUp(4.2+0,-5.3,.92,4.55,2.0,PI/2);
  pilaster(4.24,-6.4);
  // AC condenser on the left balcony, with louvres and fan.
  box('metal:#b9bfbc',-2.72,4.22,.03,.72,.54,.28);
  box('metal:#d5d8d4',-2.72,4.74,.04,.76,.065,.32);
  for (let i=0;i<7;i++) box('metal:#596265',-2.72,4.29+i*.058,.176,.57,.023,.028);
  b.disc('metal:#6a7477',-3.18,4.49,-.025,.17,.17,.04,14);
  for (let i=0;i<6;i++) {
    const a=i*PI/3;
    rod('metal:#4d5558',[-3.18,4.49,.02],[-3.18+cos(a)*.145,4.49+sin(a)*.145,.02],.01);
  }

  // Window display ledge and face-out books inside the left window.
  box(cream,-2.1,.52,-.28,1.28,.05,.34);
  for (const [i,x] of [[0,-2.32],[1,-1.92]]) {
    const k=['#e6ddc8','#d7c9aa'][i];
    box(k,x,.59,-.27,.28,.34,.035);
    panel(covers[i?3:5],x,.655,-.248,.22,.19);
    panel('#f6f1e4',x,.78,-.248,.16,.025);
    rod('#d8c9ae',[x,.57,-.24],[x+.1,.93,-.19],.032,.032,4);
  }
  // Interior pendant lamps, shelves, poster and book tables.
  function pendant(x,z,top=2.94,bottom=1.72,r=.21) {
    rod(aluD,[x,top,z],[x,bottom+.36,z],.008,.008,5);
    b.lathe('glow:#f4e4bd',x,z,bottom,[[.1,0],[r,.035],[r*.93,.33],[.025,.35]],14);
    b.disc('metal:#b99f72',x,z,bottom+.345,r*.95,r*.95,.015,14);
    b.disc('glow:#fff3cf',x,z,bottom+.02,r*.8,r*.8,.012,12);
  }
  pendant(-.35,-.62,2.94,1.76,.2);
  pendant(-2.1,-.62,2.94,1.72,.19);
  pendant(1.35,-5.2,2.94,1.9,.2);
  pendant(-1.7,-6.6,2.94,1.86,.2);

  // Wall shelves: right wall, rear wall and left wall, filled with varied spines.
  function bookRowZ(x,z0,z1,y,axis='x') {
    let t=z0, n=0;
    while (t<z1-.035) {
      const w=.08+((n*7+Math.round(t*31))%5)*.013;
      const h=.16+((n*11+Math.round(t*17))%6)*.022;
      const k=covers[(n*5+Math.round((z0+10)*13))%covers.length];
      if (axis==='x') {
        box(k,x,y,t+w/2,.17,h,w-.004);
        if (n%3===0) panel('#e8e1cf',x+.086,y+h*.55,t+w/2,.11,.022);
      } else {
        box(k,t+w/2,y,x,w-.004,h,.17);
        if (n%3===0) q('#e8e1cf',[t+w/2-.055,y+h*.55,x+.086],[t+w/2+.055,y+h*.55,x+.086],[t+w/2+.055,y+h*.55+.022,x+.086],[t+w/2-.055,y+h*.55+.022,x+.086]);
      }
      t+=w+.004; n++;
    }
  }
  for (let bay=0;bay<6;bay++) {
    const z=-2.9-bay*.9;
    box(oak,3.88,0,z,.36,2.45,.88);
    box(cream,3.72,0,z-.42,.04,2.45,.055);
    for (let s=0;s<5;s++) {
      const sy=.24+s*.47;
      box(oak,3.79,sy,z,.31,.045,.84);
      if (s<4) bookRowZ(3.75,z-.36,z+.36,sy+.05,'x');
    }
  }
  for (let bay=0;bay<8;bay++) {
    const x=-3.55+bay*.92;
    box(oak,x,0,-8.5,.88,2.45,.36);
    box(cream,x-.42,0,-8.36,.04,2.45,.05);
    for (let s=0;s<5;s++) {
      const sy=.24+s*.47;
      box(oak,x,sy,-8.43,.84,.045,.31);
      if (s<4) bookRowZ(-8.42,x-.36,x+.36,sy+.05,'z');
    }
  }
  for (let bay=0;bay<4;bay++) {
    const z=-2.8-bay*.92;
    box(oak,-3.89,0,z,.36,2.35,.88);
    box(cream,-3.72,0,z-.42,.04,2.35,.055);
    for (let s=0;s<4;s++) {
      const sy=.24+s*.5;
      box(oak,-3.79,sy,z,.31,.045,.84);
      if (s<3) bookRowZ(-3.75,z-.36,z+.36,sy+.05,'x');
    }
  }
  // Freestanding display table right of the entry aisle, with lower shelf and stacked books.
  function table(x,z,w,d,h) {
    box(oak,x,h-.06,z,w,.06,d);
    box(cream,x,h-.12,z,w-.08,.06,d-.08);
    for (const sx of both) for (const sz of both)
      box(cream,x+sx*(w/2-.08),0,z+sz*(d/2-.08),.075,h-.06,.075);
    box(oak,x,.25,z,w-.12,.045,d-.12);
    for (let i=0;i<7;i++) {
      const bx=x-w*.34+(i%4)*w*.22, bz=z-d*.33+Math.floor(i/4)*d*.46;
      box(covers[(i*3+2)%covers.length],bx,.3,bz,w*.19,.035,d*.25);
      box('#efe7d3',bx,.302,bz,w*.155,.04,d*.21);
    }
    for (let i=0;i<12;i++) {
      const bx=x-w*.38+((i%4)*w*.241)+(((i*3)%5)-2)*.008;
      const bz=z-d*.39+Math.floor(i/4)*d*.3;
      const k=covers[(i*5+1)%covers.length];
      box(k,bx,h+.015,bz,w*.205,.028,d*.235);
      box('#f0e8d4',bx+.005,h+.044,bz,w*.17,.012,d*.2);
      if (i%3===0) panel(k,bx,h+.02,bz+d*.237,w*.17,.25-.028>0?.16:.16);
    }
  }
  table(1.96,-2.72,1.02,1.75,.82);
  table(-.34,-1.62,.76,1.32,.8);
  table(2.45,-5.45,.78,1.45,.78);
  // Rear sales counter and wall poster.
  box(oak,-1.55,0,-6.85,2.2,.98,.64);
  box(pine,-1.55,.98,-6.84,2.28,.06,.7);
  box(cream,-1.55,.18,-6.52,2.05,.65,.03);
  box(aluD,-1.85,1.04,-6.9,.36,.28,.3);
  box('glow:#dff4ea',-1.82,1.16,-6.745,.22,.12,.01);
  // Portrait poster panel facing the street, upper right of the visible interior.
  box('wood:#5a3b2b',1.47,1.6,-3.34,.78,.98,.07);
  panel('#e6dcc2',1.47,1.65,-3.298,.68,.88);
  panel('#b8aa92',1.47,1.68,-3.292,.5,.76);
  b.ball('#76624e',1.47,2.22,-3.286,.16,.2,.025,10);
  panel('#2c2928',1.47,2.18,-3.268,.26,.085);
  for (const s of both) q('#252221',[1.47+s*.03,2.14,-3.264],[1.47+s*.13,2.14,-3.264],[1.47+s*.13,2.25,-3.264],[1.47+s*.03,2.25,-3.264]);
  panel('#40332a',1.47,1.76,-3.266,.29,.28);
  b.disc('#242325',1.28,2.03,-3.26,.105,.105,.01,18);
  b.disc('#c6a64a',1.28,2.03,-3.25,.07,.07,.008,12);
  panel('#6e5a2d',1.28,2.01,-3.24,.07,.016);
  panel('#6e5a2d',1.28,2.06,-3.24,.055,.014);
  panel('#f3ebd8',1.47,1.68,-3.25,.42,.025);
  // Small bestseller stacks behind the door on the right display table.
  for (let i=0;i<8;i++) {
    const x=1.62+(i%4)*.17, z=-1.55-Math.floor(i/4)*.18;
    box(covers[(i*2+3)%covers.length],x,.88,z,.14,.035,.19);
    box('#f3ead6',x,.917,z,.12,.03,.17);
  }
}
