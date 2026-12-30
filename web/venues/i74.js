// Orient, South Mofatteh at Darvazeh Dowlat. Tables include the two pushed together by the cases.
const tables = [[-3.83,-1.23],[-3.83,-2.91],[-.47,-2.78],[-.47,-4.74],[2.57,-1.64],
  [2.57,-3.39],[.78,-6.39],[1.46,-6.39],[3.82,-6.39]];
export const venue = {
  name: 'Orient Café and Pastry Shop', fa: 'کافه اوریانت',
  photos: [
    // Balad poi_photo-3806333, 3806330, 3806326, 3806315, 3806339, 3806292, 3806332,
    // 3806327, 3806319, 3806318, 3806311; Armenian card 3806331, menu 3806338.
    'https://balad.ir/p/38AO0RJSXh8YrQ/gallery',
    // cafe-oriant-{1,2,3,4,7,9,10}: earlier room, night frontage, window lettering and coffee pots
    'https://www.cafeyab.com/guide/cafe-confectionary-oriant',
  ],
  observed: 'Balad pin within 1 m; South Mofatteh by Darvazeh Dowlat on Orient packaging. Same Armenian door card, clock pier and curtained bay in CafeYab. Three transomed bays, olive columns, walnut bar, slatted gallery, bowed café chairs, two lit pastry cases, dial scale and the old bilingual Confiserie Orient board.',
  estimated: 'Scaled from the door and tables; gallery, stair and service depths approximate. Green room from Balad combined with older CafeYab awning, neon and window treatments; outer stone tone uncertain at night. Broad leaf held open, card and pot display shifted aside for passage. Upper level and back of house not accessible.',
  width: 9, depth: 10, entry: .45, eye: [.31,-1.03,.005], aim: [.04,-7.65],
  solids: [[0,-9.91,4.5,.09],[-4.42,-5,.08,5],[4.42,-5,.08,5],
    [-2.39,-.18,2.1,.18],[2.83,-.18,1.66,.18],[1.19,-1.02,.05,.79],
    [-1.52,-.58,.27,.39],[1.52,-.58,.27,.39],[3.28,-.61,.91,.29],
    [-3.71,-5.22,.63,1.47],[-1.79,-4.18,.92,1.52],[-2.31,-8.33,2.03,1.49],
    [1.71,-8.19,1.99,.43],[1.97,-9.58,2.35,.24],...tables.map(([x,z])=>[x,z,.34,.78])],
};

export function draw(b, sign) {
  const B = (...a)=>b.box(...a), Q = (...a)=>b.quad(...a), L = (...a)=>b.lathe(...a);
  const R = (m,p,q,r,n=6)=>b.rod(m,p,q,r,r,n), D = (m,x,y,z,r,h,n=12)=>b.disc(m,x,z,y,r,r,h,n);
  const both = [-1,1], {cos,sin,PI} = Math, dark = 'metal:#231e1d', brass = 'metal:#bc985f';
  const cream = 'plaster:#ede4cf', green = 'plaster:#697452', frame = 'wood:#586347', deep = 'wood:#414b39';
  const walnut = 'wood:#71442e', oak = 'wood:#bf8b4e', coffee = 'wood:#432b23', steel = 'metal:#b9b9ae';
  const white = '#fff5e3', glass = 'glass:#c5dacf', light = 'glow:#fff2c6', stone = 'stone:#baab99';
  const panel = (m,x,y,z,w,h)=>Q(m,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  // Clock, switch plates and the round scale face, in the XY plane.
  function dial(x,y,z,r,m,face,dir=1,ticks=0) {
    const p=(a,f,d)=>[x+r*f*cos(a),y+r*f*sin(a),z+dir*d];
    R(m,[x,y,z-dir*.04],[x,y,z],r,16);
    for(let i=0;i<16;i++){
      const a=i*PI/8;
      Q(m,p(a,1,0),p(a+PI/8,1,0),p(a+PI/8,.88,.008),p(a,.88,.008));
      Q(face,p(a,.88,.008),p(a+PI/8,.88,.008),p(a+PI/8,0,.008),p(a,0,.008));
    }
    for(let i=0;i<ticks;i++) R(dark,p(i*PI*2/ticks,.8,.011),p(i*PI*2/ticks,.69,.011),.0025,4);
    if(ticks) R(dark,p(1.74,-.16,.012),p(1.74,.72,.012),.005);
  }
  B('concrete:#635042',0,-.125,-5,9,.12,10);
  for(let i=0;i<42;i++) for(let j=0;j<7;j++){
    const a=-j*1.72+(i%3)*.54, z=Math.min(a,0), end=Math.max(-10,a-1.72);
    if(z>end) b.floor(['wood:#bca689','wood:#cbb396','wood:#c3ab8e','wood:#c7b096'][(i*3+j)%4],
      (i-20.5)*9/42,(z+end)/2,9/42-.002,z-end-.003,0);
  }
  B(cream,0,0,-9.91,8.68,4.38,.18); B(cream,0,4.38,-5,9,.17,10);
  B(cream,-.07,4.05,-5,.43,.33,9.64); B(green,-.07,0,-9.65,.43,4.06,.34);
  for(const s of both){
    B(cream,s*4.42,0,-5.165,.16,4.38,9.67); B(s>0?green:'plaster:#785235',s*4.33,0,-4.96,.025,1.49,9.7);
    B(green,s*4.23,0,-1.085,.22,4.38,1.59); B(green,s*4.22,0,-5.1,.23,4.38,.44);
    B(frame,s*1.52,0,-.54,.54,4.38,.86); B(stone,s*1.52,0,-.11,.542,2.8,.22);
    B(stone,s*4.34,0,-.18,.32,2.8,.36); B(coffee,s*4.30,0,-5,.04,.12,9.5);
  }
  B(stone,0,2.8,-.165,9,1.58,.33); B(green,0,3.69,-.47,8.41,.69,.32);
  for(const y of [3.18,3.78,4.36]) B('#8f7e71',0,y,-.002,8.99,.008,.006);
  // Recessed paired lights. The wide right-hand leaf of the middle bay folds into the room.
  for(const x of [-2.985,0,2.985]){
    const w=x?2.39:2.5;
    B(walnut,x,2.8,-.51,w,.7,.42); B(coffee,x,2.79,-.49,w,.033,.48);
    for(const y of [2.15,2.72]) B(frame,x,y,-.265,w,.09,.13);
    for(const u of [x-w/2+.037,x-.29,x+w/2-.037]) B(frame,u,2.235,-.265,.08,.495,.12);
    panel(glass,x,2.24,-.26,w,.48);
    for(const s of both){
      const a=w/2+s*.29, c=x+s*w/4-.145, open=!x&&s>0;
      const rail=(u,y,v,h)=>open?B(frame,1.192,y,-.265-a/2+u,.09,h,v):B(frame,c+u,y,-.265,v,h,.09);
      rail(0,.01,a-.003,.265); rail(0,2.06,a-.003,.09);
      for(const k of both) rail(k*(a/2-.043),.275,.086,1.785);
      if(open) Q(glass,[1.19,.275,-.27],[1.19,.275,-1.8],[1.19,2.06,-1.8],[1.19,2.06,-.27]);
      else panel(glass,c,.275,-.264,a-.17,1.785);
    }
    B(brass,x-.34,.94,-.20,.052,.23,.043); B(steel,x-.395,1.065,-.157,.15,.023,.04);
  }
  B(steel,.45,0,-.269,1.47,.014,.152);
  B(white,-2.059,2.29,-.34,.4,.4,.087); dial(-2.059,2.49,-.41,.179,steel,'#69635b',-1);
  for(let i=0;i<4;i++){
    const p=(a,r)=>[-2.059+r*cos(i*PI/2+a),2.49+r*sin(i*PI/2+a),-.426];
    Q(white,p(0,.026),p(.66,.026),p(.43,.147),p(-.36,.127));
  }
  B(brass,1.115,1.06,-1.68,.125,.024,.135);
  for(const x of [-3.69,-2.87,-2.21]){
    const fold=(i,y)=>[x+(i-7)*(y===1.08?.014:.038),y,-.365+.026*cos(i*PI)];
    for(let i=0;i<14;i++) for(const [a,d] of [[.285,1.08],[1.08,2.06]])
      Q(i%2?'fabric:#c38b77':'fabric:#dea995',fold(i,a),fold(i+1,a),fold(i+1,d),fold(i,d));
    B('fabric:#975f50',x,1.055,-.367,.214,.057,.086);
  }
  for(let i=0;i<37;i++) panel(walnut,3.45,.29+.044*i,-.387,1.28,.026);
  B('#527587',-.775,1.60,-.206,.48,.328,.016);
  for(const s of both) R(dark,[-.775+s*.14,1.92,-.205],[-.775+s*.066,2.07,-.24],.004);
  sign(-.775,1.765,-.194,.455,.299,'ԱՆՈՒՇԱՐԱՆ','ՕՐԻԱՆԹ','#fff0d6','#b64231',0);
  for(const x of [-2.54,3.42]) sign(x,1.02,-.20,1.15,.275,'کافه اوریانت','','transparent','#5a201d',0);
  sign(0,3.895,.11,3.18,.762,'قنادی اوریانت','','transparent','#ff3828',0);
  // Quarter-barrel yellow hood with articulated end fans and a scalloped skirt.
  const hood='fabric:#f1b633', edge='metal:#713923', rib=(s,i)=>[s*1.42,2.57+.89*cos(i*PI/8),1.1*sin(i*PI/8)];
  for(let i=0;i<4;i++){
    Q(hood,rib(-1,i),rib(1,i),rib(1,i+1),rib(-1,i+1)); R(edge,rib(-1,i+1),rib(1,i+1),.015);
    for(const s of both){
      const o=[s*1.42,2.57,0];
      Q(hood,o,rib(s,i),rib(s,i+1),o); R(edge,o,rib(s,i),.013);
    }
  }
  for(const [x,z,dx,dz,n] of [[-1.42,1.1,2.84,0,13],[-1.42,0,0,1.1,5],[1.42,0,0,1.1,5]]){
    const p=(i,t)=>[x+dx*i/n/6,t?2.57:2.377+.028*cos(i*PI/3),z+dz*i/n/6];
    for(let i=0;i<6*n;i++) Q(hood,p(i,0),p(i+1,0),p(i+1,1),p(i,1));
  }
  for(const s of both){
    const x=s*2.85;
    B(dark,x,3.675,.113,.04,.045,.24);
    L(light,x,.221,3.7,[[.061,0],[.104,.21]],6);
    L(dark,x,.221,3.91,[[.124,0],[.032,.067],[.01,.12]],6);
    for(let i=0;i<6;i++) R(dark,[x+.062*cos(i*PI/3),3.7,.221+.062*sin(i*PI/3)],
      [x+.106*cos(i*PI/3),3.91,.221+.106*sin(i*PI/3)],.008,4);
    B(brass,s*1.52,2.55,-1.06,.035,.03,.19);
    L(light,s*1.52,-1.146,2.57,[[.036,0],[.063,.06],[.036,.14],[.055,.186]],10);
    R(brass,[-1.52,2.25,-.981],[-1.52+s*.092,1.975,-1.003],.005);
    for(let i=0;i<3;i++){
      B(white,-1.52+s*.146,1.13+.117*i,-.99,.079,.084,.034);
      dial(1.52+s*.154,1.175+.117*i,-1.013,.044,!i||i===2&&s>0?dark:white,'#867968',-1);
    }
  }
  dial(-1.52,1.91,-1.022,.123,brass,white,-1,12);
  B(brass,-1.52,1.482,-.99,.186,.235,.026); panel(white,-1.52,1.496,-1.006,.162,.209);
  R(dark,[-1.52,1.91,-1.036],[-1.588,1.929,-1.036],.005);
  R(frame,[1.24,2.188,-.537],[1.24,3.456,-.537],.023); B(steel,1.185,2.188,-.576,.13,.244,.229);
  Q(brass,[1.415,1.36,-.99],[1.625,1.36,-.99],[1.722,2.257,-.99],[1.318,2.257,-.99]);
  Q('metal:#abafa7',[1.429,1.375,-.994],[1.611,1.375,-.994],[1.705,2.24,-.994],[1.335,2.24,-.994]);

  // Original shop board and the two green wall cupboards, with lines of printed cake cartons.
  B(brass,2.205,2.49,-9.735,3.31,.938,.14); B(coffee,2.205,2.527,-9.653,3.24,.863,.032);
  panel('stone:#c1ab84',2.205,2.545,-9.633,3.20,.83);
  sign(2.51,3.16,-9.615,2.495,.459,'قنادی اوریانت','','transparent','#142348',0);
  sign(2.51,2.753,-9.614,2.50,.34,'','CONFISERIE ORIENT','transparent','#b83831',0);
  const badge=(x,y,z,w)=>{
    panel('#813829',x,y,z,w,w*.19);
    const p=(u,v)=>[x+w*u,y+w*v,z+.0005];
    for(const s of both){
      Q('#8a4935',p(s*.5,.19),p(s*.29,.19),p(s*.178,.575),p(s*.324,.52));
      Q('#813829',p(s*.296,.177),p(0,.177),p(0,.761),p(s*.079,.74));
      Q('#813829',p(s*.146,.534),p(s*.067,.562),p(s*.202,.683),p(s*.3,.546));
    }
    Q('#673126',p(-.043,.745),p(.132,.745),p(.072,.894),p(-.093,.866));
    panel('#f7d8ac',x,y+w*.067,z+.001,w*.78,w*.046);
  };
  badge(.932,2.654,-9.625,.525);
  function carton(x,y,z,w,h){
    B(white,x,y,z,w,h,.251); badge(x,y+h*.27,z+.127,h*.707);
    panel('#783b35',x,y+.016,z+.128,w,.024);
  }
  for(const x of [-1.33,1.14,3.23]){
    B(deep,x,0,-9.604,2.095,2.426,.402);
    panel('glow:#f4d8a4',x,.91,-9.399,1.994,1.42);
    for(const y of [.87,1.251,1.62,1.971,2.324]){
      B(brass,x,y,-9.231,2,.027,.342); B(light,x,y-.016,-9.095,1.96,.016,.028);
    }
    for(let i=0;i<6;i++) for(const y of [1.647,1.998]) if(x>2||x<0&&i<3&&y<1.9)
      carton(x+(i-2.5)*.319,y,-9.235,.307,i>3?.202:.31);
    panel(glass,x,.89,-9.05,2,1.459);
  }
  B(brass,-.067,1.71,-9.33,.457,.36,.069); panel('#958673',-.067,1.733,-9.29,.418,.312);
  for(const x of [-.161,.031]){
    b.ball('#302b26',x,1.824,-9.28,.093,.092,.02,6);
    b.ball('#302b26',x,1.954,-9.28,.054,.06,.021,7);
    b.ball('#c6b8a2',x+(x<0?.016:-.016),1.929,-9.261,.033,.035,.01,6);
  }
  B(green,4.229,0,-8.409,.198,4.38,2.66); B(brass,4.024,2.668,-7.42,.217,.024,.026);
  L(light,3.933,-7.42,2.685,[[.036,0],[.063,.06],[.036,.14],[.055,.186]],10);
  B(coffee,4.087,1.153,-8.394,.096,.568,.411); B('#988f8b',4.032,1.18,-8.394,.027,.508,.362);
  // Twin refrigerated cases. Perforations in the plinths, chrome shelf lips, individual pastry trays.
  for(const [x,w,h] of [[.626,1.79,1.35],[2.62,2.153,1.433]]){
    B(dark,x,.036,-8.2,w-.1,.59,.731); B('metal:#ad9c84',x,.108,-8.19,w,.466,.812);
    for(let i=-16;i<=16;i++) for(let j=0;j<4;j++) panel('#726657',x+i*.047,.262+j*.039,-7.782,.016,.012);
    panel(glass,x,.574,-7.775,w,h-.574); B('metal:#676457',x,h-.115,-8.175,w,.101,.75);
    for(const v of [h-.12,h-.03]) B(steel,x,v,-7.799,w,.009,.019);
    B(light,x,h-.13,-7.85,w-.028,.017,.041);
    B(glass,x,h,-8.184,w+.014,.021,.84); B(dark,x,h-.012,-7.765,w,.019,.014);
    for(const s of both){
      B(steel,x+s*(w/2-.012),.574,-7.764,.022,h-.56,.026);
      B(glass,x+s*(w/2-.009),.58,-8.186,.012,h-.58,.796);
    }
    for(let j=0;j<3;j++){
      const y=.6+j*(h-.691)/3;
      B(steel,x,y-.027,-8.19,w-.036,.027,.742); B(light,x,y-.035,-7.816,w-.047,.021,.022);
      B(light,x,y+.157,-8.523,w-.043,.018,.021);
      for(let i=-2;i<=2;i++){
        const u=x+i*w*.188;
        if(x>2&&i>=0) carton(u,y,-7.99,.377,.091);
        else if(i===-1&&x>2&&j===2) for(let k=0;k<3;k++){
          B('#482b23',u,y+.053*k,-8,.312,.046,.262); B(glass,u,y+.053*k+.044,-8,.33,.009,.27);
          panel(steel,u,y+.053*k+.043,-7.859,.325,.006);
        } else for(const s of both){
          const v=u+s*.073;
          D(i===1?'#59372c':'#d18a3d',v,y,-7.965,.065,.057,8);
          D((j+i)%2?white:'#efbe6b',v,y+.057,-7.965,.058,.018,8);
          if(j===1) D('#a54e26',v,y+.075,-7.965,.023,.013,6);
          if(j!==1) B(i===1?'#563126':'#e7aa55',v,y,-8.21,.133,.067,.219);
        }
      }
    }
  }
  // Freestanding Bizerba scale.
  B(steel,1.824,1.454,-8.15,.393,.106,.423); B(dark,1.824,1.56,-8.19,.47,.03,.49);
  B(steel,1.824,1.59,-8.248,.43,.057,.33);
  L(steel,1.824,-7.977,1.52,[[.08,0],[.053,.321],[.065,.355]],12);
  dial(1.824,2.019,-7.915,.18,steel,'#eee8d8',1,32); panel(dark,1.824,1.964,-7.901,.089,.028);
  for(let i=0;i<8;i++) D(steel,1.663+i*.045,1.454,-7.934,.022,.091,7);
  // The pendant over the cases: three parallel fluorescent tubes in long bent brass loops.
  R(brass,[1.74,4.38,-6.34],[1.74,2.96,-6.34],.012); B(brass,1.74,2.947,-6.34,.08,.04,.458);
  for(const z of [-6.51,-6.34,-6.17]){
    R(light,[1.022,2.86,z],[2.458,2.86,z],.024,10); R(brass,[.97,2.978,z],[2.51,2.978,z],.009);
    for(const s of both){
      const p=i=>[1.74+s*(.77+.059*sin(i*PI/6)),2.919+.059*cos(i*PI/6),z];
      for(let i=0;i<6;i++) R(brass,p(i),p(i+1),.009,5);
      R(steel,p(6),[1.74+s*.716,2.86,z],.028);
    }
  }
  R(dark,[.76,4.38,-3.73],[.76,3.32,-3.73],.006);
  for(let i=0;i<36;i++){
    const x=.76+.207*cos(i*PI/18), z=-3.73+.207*sin(i*PI/18);
    R('fabric:#c08640',[x,2.94,z],[x,3.33,z],.003,4);
  }
  L('fabric:#de9e48',.76,-3.73,2.938,[[.206,0],[.206,.391]],24);
  L(light,.76,-3.73,2.948,[[0,0],[.201,0],[.201,.352]],24);

  // Stair and gallery behind the counter.
  B(green,-2.362,2.36,-8.09,3.951,.218,3.452);
  for(let i=0;i<13;i++) B(coffee,-3.69,0,-3.85-i*.207,1.15,(i+1)*.198,.209);
  R(walnut,[-3.117,.18,-3.757],[-3.117,2.61,-6.36],.059);
  for(let i=0;i<6;i++) B(dark,-4.26+.748*i,2.56,-6.365,.037,.73,.041);
  for(const [y,h] of [[2.609,.105],[2.78,.232],[3.08,.115],[3.241,.043]]) B(walnut,-2.36,y,-6.306,3.94,h,.091);
  B(steel,-2.608,.016,-6.91,1.455,2.299,.59);
  for(const s of both) B('metal:#303437',-2.608+s*.357,.16,-6.597,.672,2.067,.038);
  for(const [x,z] of [[-1.698,-3.081],[-1.103,-5.422]]) D(green,x,0,z,.195,4.38,24);
  B(walnut,-1.78,.071,-4.175,1.746,.959,2.929); B('wood:#885e49',-1.78,1.03,-4.175,1.827,.047,3.019);
  for(const s of both) for(const t of both) D(steel,-1.78+s*.802,0,-4.175+t*1.398,.029,.075,8);
  for(let i=0;i<6;i++) B(coffee,-.904,.074,-2.909-.49*i,.008,.955,.008);
  // Sage espresso machine: profiled body with rounded metal ends, cup rail and group handles.
  const profile=[[-1.577,1.13],[-1.04,1.13],[-.986,1.17],[-.969,1.354],[-1.006,1.56],
    [-1.066,1.614],[-1.482,1.614],[-1.56,1.574],[-1.581,1.489],[-1.377,1.489],[-1.377,1.207],[-1.577,1.207]];
  const pt=(i,z)=>[profile[i%12][0],profile[i%12][1],z];
  for(let i=0;i<12;i++){
    Q(i===3?'metal:#40524c':steel,pt(i,-5.041),pt(i+1,-5.041),pt(i+1,-4.04),pt(i,-4.04));
    for(const z of [-5.041,-4.04]) Q('metal:#bcbfad',pt(i,z),pt(i+1,z),[-1.19,1.386,z],[-1.19,1.386,z]);
  }
  for(const z of [-4.94,-4.55,-4.151]){
    B(dark,-1.29,1.077,z,.449,.053,.04); R(dark,[-1.485,1.457,z],[-1.725,1.405,z],.015);
    L(white,-1.232,z,1.614,[[.06,0],[.036,.069],[0,.069]],9);
  }
  R(dark,[-1.002,1.54,-5.043],[-1.002,1.54,-4.04],.012);
  for(const z of [-5.029,-4.055]) for(let i=0;i<9;i++) R(steel,pt(i,z),pt(i+1,z),.012);
  for(const z of [-4.94,-4.54,-4.14]) R(dark,[-1.366,1.207,z],[-1.366,1.49,z],.026);
  L(steel,-1.056,-5.103,1.077,[[.067,0],[.068,.011],[.055,.043],[.02,.067],[.01,.087]],12);
  L(steel,-1.182,-3.56,1.077,[[.123,0],[.109,.078],[.084,.374],[.096,.415]],14);
  L('#442a21',-1.182,-3.56,1.49,[[.092,0],[.105,.105],[0,.111]],14);
  L(glass,-1.182,-3.56,1.488,[[.097,0],[.119,.229]],14); D(dark,-1.182,1.717,-3.56,.12,.021);
  B('metal:#acae95',-2.237,1.077,-2.976,.443,.17,.308); B(steel,-2.237,1.247,-3.068,.3,.232,.119);
  const lemon='#f1c96a';
  B(lemon,-1.33,1.077,-2.867,.239,.083,.192); D(steel,-1.33,1.16,-2.835,.061,.009);
  for(let i=0;i<10;i++) D(dark,-1.33+.045*sin(i*.628),1.169,-2.835+.045*cos(i*.628),.007,.002,6);
  R(lemon,[-1.447,1.208,-2.929],[-1.213,1.208,-2.929],.031,9);
  for(const s of both) b.ball(lemon,-1.33+s*.112,1.186,-2.923,.046,.049,.048,7);

  // Window cezves and vintage coffee ware on the two offset dark wall shelves.
  function pot(x,y,z,m,s){
    L(m,x,z,y,[[.048,0],[.043,.022],[.026,.091],[.036,.10]],8);
    R(coffee,[x,y+.076,z],[x+.111*s,y+.161,z-.067],.01,5);
  }
  for(const y of [.49,.881]){
    B(dark,3.275,y,-.62,1.674,.021,.32);
    for(let i=0;i<10;i++) pot(2.564+i*.153,y+.021,-.602,steel,1);
  }
  for(const x of [2.447,4.103]) B(dark,x,0,-.623,.032,1.524,.314);
  B(dark,3.275,1.524,-.62,1.69,.048,.329);
  for(const [z,y] of [[-2.068,2.28],[-3.337,2.615]]){
    B(coffee,-4.168,y,z,.31,.102,1.228);
    for(let i=0;i<4;i++) pot(-4.145,y+.102,z-.328+i*.167,[brass,steel,dark,coffee][i],1);
    B(coffee,-4.302,1.648,z,.051,.502,.394); B('fabric:#d6b071',-4.274,1.668,z,.01,.46,.353);
  }
  B(coffee,-3.948,0,-3.718,.625,1.708,.067); panel('metal:#92a19e',-3.948,.48,-3.674,.542,1.166);
  B(coffee,-3.938,.044,-3.582,.616,.411,.295);
  // Round plywood seats, splayed black tubing and bowed veneer backrests.
  function chair(x,z,s){
    D(oak,x,.431,z,.183,.027,14);
    for(const t of both){
      R(dark,[x+t*.163,0,z-s*.147],[x+t*.126,.437,z-s*.115],.012,5);
      const joint=[x+t*.137,.428,z+s*.122];
      R(dark,[x+t*.152,0,z+s*.173],joint,.012,5); R(dark,joint,[x+t*.204,.842,z+s*.197],.012,5);
    }
    L(dark,x,z,.327,[[.175,0],[.175,.009]],12);
    const p=(i,t)=>[x+i*(.059+.007*t),.704+.117*t+.012*(1-i*i/9),z+s*(.181+.041*t-.0036*i*i)];
    for(let i=-3;i<3;i++) Q(oak,p(i,0),p(i+1,0),p(i+1,1),p(i,1));
  }
  for(const [j,[x,z]] of tables.entries()){
    for(const s of both){
      chair(x,z+s*.513,s);
      for(const t of both) B(coffee,x+s*.282,0,z+t*.282,.042,.736,.042);
    }
    B(coffee,x,.668,z,.611,.07,.611); B(brass,x,.738,z,.662,.027,.662);
    b.floor('wood:#9e7148',x,z,.647,.647,.766);
    Q('fabric:#ceb98b',[x-.296,.768,z],[x,.768,z+.296],[x+.296,.768,z],[x,.768,z-.296]);
    b.floor(glass,x,z,.65,.65,.771);
    if(j%3===2) b.floor('#e1c383',x,z,.147,.206,.77);
    if([0,1,4,7].includes(j)) for(const s of both){
      const v=z+s*.147;
      D(white,x,.772,v,.087,.01); L(white,x,v,.782,[[.031,0],[.045,.019],[.049,.067]],10);
      D('#562e1f',x,.84,v,.045,.006); R(white,[x+.04,.829,v],[x+.065,.822,v],.006);
      R(white,[x+.065,.822,v],[x+.041,.791,v],.006);
    }
  }
}
