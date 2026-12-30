// OSM node 13200190574 and Behtarino dxsghumzgdbybxax both link the branch menu below.
const bays = [-1.48, -4.34, -6.94], foreground = -1.79;
export const venue = {
  name: 'Atigh Arabic Cafe & Restaurant', fa: 'کافه رستوران عربی عتیق',
  photos: ['https://softmenu.ir/menu/atigh'],
  // Softmenu .jpeg IDs: 1765742809585 room, 1757174966305 / 1757175961447 / 1757177279395
  // tilework, cane and glass tabletops; 1778266090344 / 1778265913684 lamps and chairs.
  observed: 'Atigh’s own menu names Sepahbod Gharani opposite Apadana Hospital, matching the mapped name and phone. Behind the gold astronaut hookah: arched stair door, spotlit ceiling, illuminated patchwork arches, broad leaves in an ivory pot, peacock-blue upholstered seats alongside oak cane backs. Close views show brass lamps, glass over pale wood and the individual tile designs.',
  estimated: 'An interior view from the table, not a survey. Bay spacing, room depth, hidden tables, floor repeat and stair continuation inferred. Street elevation unseen; the simple entry uses the menu wordmark text.',
  width: 7.8, depth: 10.3, entry: 0,
  eye: [-2.79,-.85,-.178], aim: [1.01,-5.7],
  solids: [[0,-9.28,3.9,1.02], [-3.82,-4.13,.08,4.13], [3.78,-4.13,.12,4.13],
    [-2.28,-.105,1.46,.105], [2.32,-.105,1.5,.105], [.96,-7.95,.36,.31],
    [foreground,-2.26,1.16,.55], [foreground,-2.94,.62,.22], [2.93,-2.92,.68,.37],
    ...bays.map(z => [2.35,z,.94,.65]), ...[-4.53,-6.94].map(z => [-2.15,z,.65,.95])],
};

export function draw(b, sign) {
  const { PI, sin, cos, abs } = Math, both = [-1,1];
  const sand = 'plaster:#e7d5b9', cream = 'plaster:#faf1df', rose = 'plaster:#986e5e',
    oak = 'wood:#b77945', walnut = 'wood:#543527', teal = 'fabric:#076074', cane = '#e2b781',
    brass = 'metal:#efb451', pewter = 'metal:#d4ced2', black = 'metal:#272233',
    glass = 'glass:#d6e5e1', amber = 'glow:#ffce81';
  const box = (...args) => b.box(...args), rod = (...args) => b.rod(...args);
  box('tile:#e1e2dd',0,-.12,-5.15,7.8,.12,10.3);
  // The cool, small-scale floor pattern in the aisle.
  const step = 1.9*Math.SQRT2/6;
  for (let i=-8;i<=8;i++) for (let j=1;j<=18;j++) {
    const x=i*step,z=-j*step;
    b.quad('stone:#879499',[x-.086,.002,z],[x,.002,z+.086],[x+.086,.002,z],[x,.002,z-.086]);
  }
  box(cream,0,3,-5.15,7.8,.19,10.3);
  box(sand,0,0,-10.22,7.8,3,.16);
  box(sand,-3.82,0,-5.07,.16,3,10.14);
  box(sand,3.855,0,-5.07,.09,3,10.14);
  box('stone:#c1ab90',-3.727,0,-4.19,.026,.1,8.16);
  for (const s of both) {
    box(cream,s<0?-2.35:2.385,0,-.1,s<0?2.78:2.85,3,.2);
    box(walnut,s*.906,0,-.115,.11,2.38,.19);
    box(oak,s*.84,0,-.12,.024,2.36,.12);
  }
  box(walnut,0,2.32,-.115,1.84,.08,.19);
  box(cream,0,2.4,-.1,1.92,.6,.2);
  sign(0,2.88,.008,1.25,.126,'کافه رستوران عربی','','transparent','#231e1a');
  sign(0,2.61,.008,1.12,.43,'عتیق','','transparent','#231e1a');
  for (let i=0;i<5;i++) for (let j=0;j<6;j++)
    b.disc('glow:#e3f3ff',-3+i*1.5,-.87-j*1.31,i===4?2.91:2.99,.04,.04,.009,7);

  // Spandrels and reveals; one frame for the stair doorway, another for the right wall.
  function arch(u,side,r,h,rise) {
    const p=(a,y,d=0)=>side?[3.67+d,y,u+a]:[u+a,y,-8.26-d];
    const curve=(i,d,k=0)=>p((r+k)*cos(i*PI/16),h+(rise+k)*sin(i*PI/16),d);
    for (let i=0;i<16;i++) {
      const top=k=>p(r*cos(k*PI/16),3);
      b.quad(side?sand:rose,curve(i,0),curve(i+1,0),top(i+1),top(i));
      b.quad(side?cream:walnut,curve(i,0),curve(i+1,0),curve(i+1,.14),curve(i,.14));
      if (!side) b.quad(walnut,curve(i,-.014),curve(i+1,-.014),curve(i+1,-.014,.08),curve(i,-.014,.08));
    }
    if (!side) for (const s of both) box(walnut,u+s*(r+.035),0,-8.32,.08,h,.16);
  }
  for (const [a,c] of [[-3.74,-3.38],[-2.06,-1.47],[.09,.49],[.49,3.81]])
    box(a<.49?rose:sand,(a+c)/2,0,-8.33,c-a,3,.14);
  arch(-2.72,false,.66,1.87,.52);
  arch(-.69,false,.78,1.9,.52);
  for (const x of [-3.48,-1.73,.19]) box(sand,x,0,-9.27,.17,3,1.74);
  box(cream,-2.72,0,-8.95,1.36,3,.11);
  for (let i=0;i<6;i++) box('stone:#eddbc2',-.73,0,-8.51-i*.29,1.67,(i+1)*.142,.29);
  box(amber,-.66,2.76,-9.2,1.38,.036,.16);
  box(amber,-2.72,2.56,-8.73,1.1,.04,.08);
  box(walnut,-.65,0,-8.277,.058,2.41,.096);
  box(glass,-.297,0,-8.288,.631,2.07,.014);
  for (const h of [.07,.88,1.69,2.08]) box(walnut,-.282,h,-8.275,.69,.041,.067);
  box(brass,-.553,.87,-8.21,.019,.26,.04);

  // Twelve little squares across the photographed panel. Alternate star, lozenge,
  // pinwheel and stepped-cross inlays on a staggered field of ivory and clay.
  box(sand,3.74,0,-4.23,.14,1.2,8.06);
  for (const [a,c] of [[-8.26,-7.54],[-6.34,-4.94],[-3.74,-2.08],[-.88,-.2]])
    box(sand,3.74,1.2,(a+c)/2,.14,1.8,c-a);
  for (const z of bays) {
    arch(z,true,.6,1.95,.6);
    box('stone:#897862',3.804,1.2,z,.012,1.36,1.2);
    for (let i=0;i<12;i++) for (let j=0;j<14;j++) {
      if (j>7 && (abs(i-5.5)-.5)**2+(j-7.5)**2>36) continue;
      const a=i*13+j*31+i*j*7+Math.round(-z*127), y=1.25+j*.1, u=z+(i-5.5)*.1;
      const ink=['#365767','#a67b60','#6b5650','#5b7c82','#99694b'][a%5];
      const tile=(key,d,w,h=w,t=0)=> {
        const pt=(m,n)=>[3.796-d,y+.01*(m*cos(t)-n*sin(t)),u+.01*(n*cos(t)+m*sin(t))];
        b.quad(key,pt(w,h),pt(w,-h),pt(-w,-h),pt(-w,h));
      };
      tile(['stone:#ece1cc','stone:#d8b792','stone:#a2a19a','stone:#ede7da'][a%4],0,4.85);
      if (a%7===1 || a%7===6) {
        for (const s of both) for (const t of both) {
          const pt=(m,n)=>[3.794,y+s*m,u+t*n];
          b.quad(ink,pt(0,0),pt(.043,.024),pt(.037,.037),pt(.024,.043));
        }
      } else if (a%3===0) {
        for (const t of [0,PI/2]) tile(ink,t*.001+.0015,4.84,1.56,t);
        tile('#edd9b8',.005,1.73,1.73,PI/4);
      } else {
        tile(ink,.0016,3.43,3.43,PI/4);
        if (a%3===2) tile(ink,.0026,3.36);
        tile('#f8ebce',.004,2.1);
        tile(ink,.005,1.36,1.36,PI/4);
      }
    }
    box('glow:#fff7ce',3.755,1.201,z,.065,.016,1.192);
    for (const s of both) box(cream,3.742,1.2,z+s*.601,.136,.75,.01);
  }
  for (const z of [-5.64,-7.86]) {
    box(brass,3.623,1.92,z,.094,.22,.07);
    for (const y of [1.895,2.14]) b.disc(amber,3.62,z,y,.05,.05,.026,8);
  }
  box(sand,3.418,0,-2.92,.51,3,.54);
  box(cream,3.285,2.92,-4.24,.77,.08,8.02);
  b.disc(brass,2.68,-3.32,2.91,.197,.197,.09,12);
  for (let i=0;i<5;i++) {
    const x=2.68+.154*cos(1.257*i), z=-3.32+.154*sin(1.257*i), y=2.46+i*.058;
    rod(brass,[x,y,z],[x,2.92,z],.007,.007,4);
    b.ball(amber,x,y,z,.082,.086,.082,6);
  }
  // Ribbed ivory jardinière with tall, folded elephant-ear leaves.
  for (const [px,pz] of [[2.71,-2.88],[.96,-7.94]]) {
    b.lathe('stone:#ebe0d0',px,pz,0,[[.19,0],[.237,.3],[.23,.32],[.26,.47],[.29,.59],[.26,.67],[.21,.72],[.24,.75],[.218,.762]],14);
    b.disc('#423626',px,pz,.721,.218,.218,.012,12);
    for (let j=0;j<11;j++) {
      const a=pz<-5 ? .29+j*.986%2.54 : 2.4*j, l=.26+.073*(j%4), h=1.31+.112*j;
      const p=(u,y,v)=>[px+u*cos(a)+v*sin(a),h+y,pz+u*sin(a)-v*cos(a)];
      const join=p(l*.35,-.4,0);
      rod('#465335',p(.065,.72-h,0),join,.014,.011,4);
      rod('#465335',join,p(l,0,0),.011,.008,4);
      for (const s of both) {
        const leaf=s<0?'#194539':'#326542', edge=p(l+.16,.017,s*.165), tip=p(l+.45,-.151,0);
        b.quad(leaf,p(l,0,0),p(l+.18,.095,0),edge,p(l-.032,-.032,s*.08));
        b.quad(leaf,p(l+.18,.095,0),p(l+.34,.018,0),p(l+.33,-.073,s*.092),edge);
        b.quad(leaf,p(l+.34,.018,0),tip,tip,p(l+.33,-.073,s*.092));
      }
    }
  }

  const top=.762;
  function chair(x,z,s,c,woven) {
    const p=(u,y,v)=>[x+u*c+v*s,y,z+v*c-u*s];
    const plank=(k,y,v,w,h,d)=>box(k,x+s*v,y,z+c*v,s?d:w,h,s?w:d);
    for (const i of both) for (const j of both)
      rod(oak,p(i*.228,0,j*.212),p(i*.19,.43,j*.17),.023,.033,4);
    if (woven) {
      plank(oak,.393,0,.473,.048,.436);
      plank(teal,.441,-.017,.451,.05,.391);
      for (const i of both) rod(oak,p(i*.222,.41,.19),p(i*.222,.94,.22),.023,.023,4);
      for (const y of [.694,.91]) plank(oak,y,.21,.458,.032,.03);
      // Open caning: broad flat strands, a slight lean continuous with the posts.
      const q=(u,y,d)=>p(u,.719+y,.207+d+y*.058);
      for (let i=0;i<23;i++) {
        const u=.018*i-.204;
        b.quad(cane,q(u,0,0),q(u+.012,0,0),q(u+.012,.194,0),q(u,.194,0));
      }
      for (let i=0;i<11;i++) {
        const y=.018*i;
        b.quad('#d6a86e',q(-.21,y,.001),q(.21,y,.001),q(.21,y+.012,.001),q(-.21,y+.012,.001));
      }
    } else {
      b.disc(teal,x,z,.398,.265,.255,.094,12);
      // Curved backs with a low wraparound wing and a rolled top seam.
      const rib=(i,r,h)=>{const a=(i-4)*.36; return p(r*sin(a),.426+h*(.19+.31*Math.sqrt(cos(a))),r*cos(a));};
      for (let i=0;i<8;i++) {
        const strip=(a,h,r,y)=>b.quad(teal,rib(i,a,h),rib(i+1,a,h),rib(i+1,r,y),rib(i,r,y));
        strip(.261,0,.289,.94); strip(.289,.94,.254,1); strip(.254,1,.21,.96); strip(.21,.96,.197,0);
      }
      for (const i of [0,8]) b.quad(teal,rib(i,.261,0),rib(i,.289,.94),rib(i,.21,.96),rib(i,.197,0));
    }
  }
  function table(x,z,side=false) {
    const w=side ? .88 : 1.28, d=side ? 1.28 : .88;
    for (const i of both) for (const j of both)
      box(oak,x+i*(w/2-.078),0,z+j*(d/2-.078),.066,.71,.066);
    box(oak,x,.655,z,w-.051,.059,d-.051);
    box('wood:#e5bf8c',x,.714,z,w,.039,d);
    box(glass,x,.754,z,w-.009,.008,d-.009);
  }
  for (const z of bays) {
    table(2.35,z,true);
    for (const i of both) for (const s of both) chair(2.35+s*.644,z+i*.297,s,0,true);
  }
  for (const z of [-4.53,-6.94]) {
    table(-2.15,z);
    for (const i of both) for (const s of both) chair(-2.15+i*.32,z+s*.654,0,s,i>0);
  }
  table(foreground,-2.16);
  for (const i of both) {
    chair(foreground+i*.326,-2.84,0,-1,false);
    chair(foreground+i*.866,-2.16,i,0,false);
  }
  for (const [x,z] of [[foreground-.414,-2.34],[2.46,-1.1],[2.45,-4.03],[-2.28,-4.72],[-2.34,-7.11]]) {
    b.lathe(brass,x,z,top,[[.055,0],[.055,.006],[.034,.029],[.005,.046],[.004,.244]],10);
    b.disc(brass,x-.024,z,.79,.004,.004,.009,6);
    if (z===-2.34) {
      // Scalloped transparent shade alongside the latte.
      b.disc(amber,x,z,top+.227,.024,.024,.028,12);
      const rib=(i,h)=> {
        const r=h ? .023 : .058+(i%2)*.007;
        return [x+r*cos(i*PI/16),top+(h ? .265 : .17-.004*(i%2)),z+r*sin(i*PI/16)];
      };
      for (let i=0;i<32;i++) {
        b.quad(glass,rib(i,0),rib(i+1,0),rib(i+1,1),rib(i,1));
        if (i%2) rod(pewter,rib(i,0),rib(i,1),.0014,.0008,4);
      }
    } else {
      b.lathe('glow:#fce5b5',x,z,top,[[0,.184],[.069,.184],[.056,.226],[.033,.247],[.01,.256],[0,.256]],16);
      for (let i=0;i<16;i++) {
        const rim=(a,r,y)=>[x+r*cos(a*PI/8),top+y,z+r*sin(a*PI/8)];
        b.quad('#dbc4a1',rim(i,.071,.18),rim(i+.074,.071,.18),rim(i+.06,.055,.231),rim(i,.055,.231));
      }
    }
  }
  for (const [x,z] of [[foreground-.393,-2.095],[2.157,-1.075],[-1.85,-4.52]]) {
    b.lathe('#fff6de',x,z,top,[[0,0],[.071,.009],[.034,.006],[.045,.032],[.049,.064],[.045,.064]],12);
    b.disc('#a25927',x,z,top+.059,.045,.045,.002,12);
    for (let i=0;i<4;i++) b.disc('#fff4d6',x,z+.021-i*.011,top+.0615,.021-i*.003,.004,.001,8);
    for (let i=0;i<6;i++) {
      const p=a=>[x+.044+.022*sin(a*PI/6),top+.041+.015*cos(a*PI/6),z];
      rod('#fff5df',p(i),p(i+1),.004,.004,4);
    }
  }
  for (const [x,z] of [[-1.74,-4.74],[2.43,-7.33],[2.19,-3.96]]) {
    box(brass,x,top,z,.118,.032,.069);
    for (const s of both) rod('#f6f1e2',[x-s*.035,.797,z],[x+s*.048,.89,z],.007,.019,5);
    b.lathe(glass,x+.103,z,top,[[.029,0],[.035,.112],[.032,.112],[.027,.007]],8);
  }
  // Tall brass tripod and the low red caged glass vessel, opposite the caned pairs.
  const x=2.34,z=-4.55;
  for (let i=0;i<3;i++) rod(brass,[x+.122*cos(i*2.094),top,z+.122*sin(i*2.094)],[x,top+.254,z],.005,.004,5);
  b.lathe(black,x,z,top,[[.025,.132],[.036,.19],[.036,.278],[.009,.284],[.007,.557],[.034,.596]],10);
  b.lathe(brass,x,z,top,[[.051,.18],[.051,.193],[.009,.199],[.009,.507],[.081,.524],[.014,.53],[.016,.59],[.041,.595],[.041,.625]],10);
  hose([[x,.99,z],[x-.15,.97,z+.16],[x-.18,1.024,z+.245],[x-.12,1.15,z+.21],[x,1.2,z+.09],[x,1.17,z]]);
  const red='metal:#c61929';
  b.lathe(glass,2.29,-6.84,top,[[.05,.016],[.055,.031],[.043,.164]],10);
  for (const i of both) for (const j of both)
    rod(red,[2.29+i*.073,top,-6.84+j*.073],[2.29+i*.047,.963,-6.84+j*.047],.009,.009,4);
  for (const [y,w] of [[top,.16],[.952,.11]]) box(red,2.29,y,-6.84,w,.017,w);
  b.lathe(black,2.29,-6.84,.968,[[.019,0],[.025,.084],[.068,.097],[.064,.115],[0,.115]],10);
  function hose(path) {
    let a=path[0];
    for (let i=1;i<path.length;i++) for (const t of [.22,.78]) {
      const c=path[i].map((v,j)=>t*v+(1-t)*path[i-1][j]);
      rod('#181522',a,c,.006,.006,5);
      a=c;
    }
    rod('#181522',a,path.at(-1),.006,.006,5);
  }

  // The astronaut is the hookah base: silver boots and visor, gold suit, tray on
  // the raised palm. Axes here face the front corner of the foreground table.
  const p=(u,h,v=0)=>[foreground+.02+.84*u-.543*v,top+h,-2.17+.543*u+.84*v];
  const limb=(k,a,c,r,t=r)=>rod(k,p(...a),p(...c),r,t,8);
  for (const s of both) {
    const u=s*.036;
    b.ball(pewter,...p(u,.032,.018),.039,.032,.051,10);
    limb(pewter,[u,0,.022],[u,.018,.022],.04,.04);
    limb(pewter,[u,.034],[u,.097],.036,.033);
    limb(pewter,[u,.084],[u,.101],.037,.036);
    for (let i=-2;i<=2;i++) rod(pewter,p(u+i*.009,.011,.061),p(u+i*.009,.04,.063),.003,.002,4);
    limb(brass,[u,.096],[u,.21],.026,.041);
    limb(brass,[u,.223],[s*.049,.356],.051,.033);
    limb(brass,[s*.064,.352],[s*.092,.304],.031,.024);
    limb(pewter,[s*.073,.471],[s*.091,.471],.02,.016);
    const hem=p(.029*s,.209,.072), shoulder=p(.07*s,.362,.048);
    b.quad(brass,hem,p(.082*s,.226,.044),shoulder,p(s*.003,.369,.073));
    rod('metal:#c58328',hem,p(s*.003,.369,.073),.003,.002,5);
    rod('metal:#a27224',shoulder,p(s*.002,.347,.077),.002,.002,5);
  }
  b.ball(brass,...p(0,.222),.078,.073,.065,10);
  b.ball(brass,...p(0,.342),.085,.06,.066,10);
  limb(brass,[0,.36],[0,.415],.05,.046);
  limb('metal:#9d7544',[0,.255,.062],[0,.32,.067],.011,.005);
  b.ball(pewter,...p(0,.37,.075),.008,.009,.006,6);
  b.ball(brass,...p(0,.473),.086,.087,.085,14);
  b.ball('metal:#a7b3d9',...p(0,.474,.026),.077,.078,.073,16);
  limb(brass,[-.092,.304],[-.137,.32,.034],.025,.021);
  limb(brass,[.092,.304],[.077,.272,.061],.024,.019);
  for (const a of [[-.141,.324,.038],[.075,.272,.065]]) b.ball(pewter,...p(...a),.025,.02,.025,7);
  const [tx,ty,tz]=p(-.157,.336,.045);
  b.lathe(brass,tx,tz,ty,[[0,0],[.073,0],[.097,.013],[.057,.011],[0,.012]],16);
  b.lathe(black,tx,tz,ty,[[.064,.012],[.044,.034],[.019,.034]],10);
  b.lathe('metal:#99522c',tx,tz,ty,[[.024,.033],[.029,.146],[.016,.146]],12);
  b.lathe(black,tx,tz,ty,[[.018,.146],[.014,.179],[.035,.212],[.031,.234]],10);
  for (let i=0;i<5;i++) b.disc(black,tx,tz,ty+.15+.007*i,.018,.018,.003,8);
  b.lathe(brass,tx,tz,ty,[[.036,.214],[.035,.224],[.039,.23],[.039,.244],[.03,.244],[.028,.234],[0,.234]],12);
  limb(pewter,[-.08,.284,.078],[.118,.271,.078],.003,.005);
  hose([[-.14,.47,.064],[-.095,.468,.1],[-.068,.43,.115],[.008,.224,.103],[.055,.177,.093],
    [.12,.162,.09],[.195,.191,.088],[.223,.235,.085],[.204,.261,.079],[.118,.271,.078]].map(a=>p(...a)));
}
