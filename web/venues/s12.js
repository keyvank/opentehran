// Balad poi_photo-38225xx: 66 & 49 round table, 47 wide room, 44 & 51 window,
// 42 elephant, 58 & 59 wall bust, 46 flags; 54 & 64 show the bar behind the food.
export const venue = {
  name: 'Chingari Restaurant', fa: 'رستوران چینگاری',
  photos: ['https://balad.ir/p/6QcFcir9uaBlLC/gallery'],
  observed: 'Same Persian name and Zohreh St, Sohrevardi, Tehran; Balad pin 18 m from OSM 5130672324. Eight covers facing a 3-wide patterned panel recessed into red wood, bamboo, stone banquettes with saffron and rust pillows, lit square and round niches. Curved cove, stone-footed posts, oval elephant cases, short and long window shades, wall bust and flag counter.',
  estimated: 'Interior reconstruction. Spacing from chairs and place settings; outer tables and column grid compressed. Placement of the counter, bust and elephant wall relative to the main bay, ceiling curves, carpet motifs and ornaments approximate. Window wall seen only from inside; entry, nameplate and exterior inferred.',
  width: 11.6, depth: 9.6, entry: .1, eye: [1,-4.91,-.205], aim: [1,-7.6],
  solids: [
    [-5.65,-4.8,.15,4.8],[5.7,-4.8,.1,4.8],[0,-9.24,5.8,.36],
    [-3.26,-.1,2.54,.1],[3.36,-.1,2.44,.1],
    [-3.13,-8.51,2.54,.38],[3.76,-8.51,1.17,.38],
    ...[-4.43,-2.08,3.77].map(x=>[x,-7.66,.79,.7]),
    [1,-7.2,1.16,1.16],[1,-7.2,.31,1.43],[1,-7.2,1.43,.31],
    [-.16,-8.59,.18,.18],[2.16,-8.59,.18,.18],
    [-2.57,-5.24,.23,.23],[3.02,-5.24,.23,.23],[-1.85,-2.27,.23,.23],[-2.57,-4.74,.26,.27],
    [-4.06,-1.85,.99,.78],[-4.15,-4.63,.78,.99],[2.13,-1.76,.49,1],
    [4.67,-3,1.02,1.97],[5.41,-6.39,.25,1.02],[-1.28,-.43,.17,.17]
  ]
};

export function draw(b, sign) {
  const {sin,cos,PI,abs}=Math, both=[-1,1], box=b.box.bind(b), q=b.quad.bind(b);
  const red='wood:#783925', dark='wood:#40221c', ebony='wood:#20191a', stone='stone:#cebaa2',
    top='wood:#4d3025', cream='plaster:#e7ceb1', brass='metal:#c5944c', light='glow:#ffe4ae', paper='fabric:#fffaf0';
  const frame=(x,z,a=0)=>(u,h,v)=>[x+cos(a)*u+sin(a)*v,h,z+cos(a)*v-sin(a)*u];
  // Two rectangular sections; back splays, seat tapers and angled furniture share a local frame.
  function block(k,p,x,y,z,w,h,d,t=w,rake=0) {
    const row=(s,j)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>p(x+u*s/2,y+h*j,z+v*d/2+j*rake));
    const a=row(w,0),c=row(t,1); q(k,a[3],a[2],a[1],a[0]); q(k,...c);
    for(let i=0;i<4;i++){const j=(i+1)%4; q(k,a[i],a[j],c[j],c[i]);}
  }
  // Small irregular limestone pieces with inset edges. Clip a jittered cell against neighbours.
  function rubble(x,y,z,w,h,a=0) {
    const p=frame(x,z,a), n=Math.ceil(w/.28), m=Math.ceil(h/.26), cells=[];
    for(let j=0;j<m;j++) for(let i=0;i<n;i++) {
      const t=i*54+j*32+x*11+z;
      cells.push([(i+.5+.36*sin(t*4.3))*w/n,(j+.5+.35*cos(t*2.7))*h/m]);
    }
    cells.forEach(([u,v],k)=>{
      let poly=[[0,0],[w,0],[w,h],[0,h]];
      for(const [s,t] of cells) {
        const dx=s-u,dy=t-v;
        if((!dx&&!dy)||abs(dx)>.88||abs(dy)>.86) continue;
        const dist=([l,r])=>(l-u-dx/2)*dx+(r-v-dy/2)*dy, next=[];
        poly.forEach((A,i)=>{
          const B=poly[(i+1)%poly.length],f=dist(A),g=dist(B);
          if(f<=0) next.push(A);
          if((f>0)!==(g>0)) next.push(A.map((l,j)=>l+(B[j]-l)*f/(f-g)));
        });
        poly=next;
      }
      const pts=poly.map(([s,t])=>p(s*.968+u*.032,y+t*.968+v*.032,.005+.002*sin(k)));
      const color=['#b39d80','#c2ad92','#a59179','#bba98f','#cfb99a'][Math.floor(2.49+2.48*sin(k*7.9+z))];
      for(let i=1;i<pts.length-1;i+=2) q('stone:'+color,pts[0],pts[i],pts[i+1],pts[i+2]||pts[0]);
    });
  }
  function spot(x,y,z,r=.043) {
    b.disc('metal:#705448',x,z,y-.012,r*1.35,r*1.35,.014,8);
    b.disc('glow:#fff1cf',x,z,y-.016,r,r,.006,8);
  }
  box('stone:#776756',0,-.17,-4.8,11.6,.167,9.6);
  for(let i=0;i<16;i++) for(let j=0;j<12;j++)
    b.floor((i+3*j)%7?'stone:#b89e81':'stone:#ac9075',(i-7.5)*.725,-.4-.8*j,.721,.796,0);
  box(cream,0,2.86,-4.8,11.6,.17,9.6); box(dark,0,0,-9.41,11.6,2.86,.38);
  box(dark,-5.73,0,-4.61,.14,2.86,9.22); box(stone,-5.64,0,-4.6,.04,1.13,9.2);
  rubble(-5.62,0,-.18,5.1,1.13,PI/2);
  box(stone,5.73,0,-4.61,.14,2.86,9.22); rubble(5.66,0,-8.86,8.7,2.86,-PI/2);
  // Main coffer and the sweeping, indirectly lit pelmet between the columns.
  const curve=(i,s,y)=>{const x=-5.66+11.32*i/20;return [x,y,s?-6.34-.91*cos((x-1)*.61):-2.18-.067*(x-.4)**2];};
  for(let i=0;i<20;i++) {
    q(cream,curve(i,0,2.64),curve(i,1,2.64),curve(i+1,1,2.64),curve(i+1,0,2.64));
    for(const s of [0,1]) for(const [k,l,h] of [[dark,2.64,2.78],[light,2.78,2.86]])
      q(k,curve(i,s,l),curve(i+1,s,l),curve(i+1,s,h),curve(i,s,h));
  }
  for(const z of [-8.67,-7.29,-.48]) {
    box(dark,0,2.65,z,11.32,.13,.2); box(light,0,2.78,z,11.32,.08,.105);
  }
  for(const x of [-5.49,-3.63,-1.55,3.49,5.49]) box(dark,x,2.66,-8.02,.13,.135,1.52);
  for(const [x,z] of [[-2.57,-5.24],[3.02,-5.24],[-1.85,-2.27]]) {
    box(stone,x,0,z,.46,1.13,.46); box(dark,x,1.13,z,.45,1.73,.45);
    for(let i=0;i<4;i++) rubble(x+.23*(sin(i*PI/2)-cos(i*PI/2)),0,z+.23*(sin(i*PI/2)+cos(i*PI/2)),.46,1.13,i*PI/2);
  }
  box(dark,-2.57,.084,-4.74,.51,1.012,.536);
  for(const s of both) for(const t of both) box('metal:#918779',-2.57+s*.19,0,-4.74+t*.21,.025,.084,.025);
  // Saffron blinds either side of the shorter central panel, full length rust ends.
  for(const [x,w] of [[-3.26,5.08],[3.36,4.88]]) {
    box(stone,x,0,-.10,w,.52,.2); box(ebony,x,.52,-.092,w,.045,.18);
    box('glass:#acbfc3',x,.565,-.093,w,1.925,.015);
    for(const s of both) box(red,x+s*(w/2-.155),.52,-.1,.31,1.97,.2);
    for(let j=-2;j<=2;j++) {
      const l=[1.78,1.36,.62][abs(j)],r=(w-.65)/5,u=x+j*r;
      for(let k=0;k<8;k++) {
        const pt=(i,y)=>[u+r*(i/8-.5),y,-.18-.025*cos(i*2.2)];
        q(['fabric:#975445','fabric:#e1b032','fabric:#ab5130'][abs(j)],pt(k,l),pt(k+1,l),pt(k+1,2.48),pt(k,2.48));
      }
      box(abs(j)===1?'fabric:#c38326':'fabric:#8a4227',u,l,-.184,r,.044,.052);
    }
    spot(x-1.6,2.65,-.48); spot(x+1.6,2.65,-.48);
  }
  box(red,0,2.49,-.105,11.6,.37,.21);
  sign(.1,2.675,.008,1.76,.26,'رستوران چینگاری','','transparent','#f7ddb3');
  for(const [x,z,a] of [[-3.22,-.38,0],[5.51,-3.52,-PI/2]]) {
    const p=frame(x,z,a); block('#e8ddcb',p,0,2.29,0,1.35,.3,.25);
    block('#483f38',p,0,2.32,.13,1.2,.052,.02); block('#c8c0af',p,0,2.32,.15,1.2,.018,.05);
  }
  // Oak surround, inset woven field with nested lozenges and flower centres.
  box(cream,1,2.60,-7.81,3.18,.25,2.82); box(dark,1,2.41,-9.06,3.18,.19,.32);
  for(const s of both) {
    box(red,1+s*1.205,0,-9.06,.77,2.41,.32);
    box(ebony,1+s*1.72,2.25,-8.81,.22,.33,.2);
    for(let i=0;i<3;i++) spot(1+s*1.46,2.6,-8.69+.38*i);
    spot(1+s*.425,2.41,-9.045);
  }
  box('fabric:#c89462',1,.09,-9.206,1.31,2.17,.026);
  for(let i=-1;i<=1;i++) for(let j=0;j<5;j++) {
    const x=1+i*.43,y=.315+j*.43;
    const diamond=(u,v,r,z,k)=>q(k,[u-r,v,z],[u,v-r,z],[u+r,v,z],[u,v+r,z]);
    const gold='#e4b47c',ochre='#a76740';
    for(const s of both) {
      q(gold,[x+.208*s,y-.21,-9.19],[x+.196*s,y-.21,-9.19],[x+.196*s,y+.21,-9.19],[x+.208*s,y+.21,-9.19]);
      q(gold,[x-.19,y+.208*s,-9.19],[x+.19,y+.208*s,-9.19],[x+.19,y+.196*s,-9.19],[x-.19,y+.196*s,-9.19]);
      for(const t of both) {
        diamond(x+s*.141,y+t*.141,.026,-9.188,ochre);
        diamond(x+s*.079,y+t*.079,.022,-9.179,gold);
      }
      for(let t=-2;t<=2;t++) {
        diamond(x+s*.201,y+t*.038,.008,-9.187,ochre);
        diamond(x+t*.038,y+s*.201,.008,-9.187,ochre);
      }
    }
    diamond(x,y,.19,-9.188,ochre); diamond(x,y,.18,-9.186,gold); diamond(x,y,.163,-9.184,'#bf8956');
    for(let k=0;k<8;k++) diamond(x+.066*cos(k*PI/4),y+.066*sin(k*PI/4),.026,-9.179,k%2?ochre:gold);
    diamond(x,y,.047,-9.177,gold); diamond(x,y,.029,-9.174,ochre);
  }
  // Miniature elephants: long turned trunk, broad ears and tapered legs.
  function elephant(x,y,z,a,k,scale=1) {
    const f=frame(x,z,a), p=(u,v,w)=>f(u*scale,y+v*scale,w*scale);
    const shape=(u,v,w,l,h,d)=>b.ball(k,...p(u,v,w),(a?d:l)*scale,h*scale,(a?l:d)*scale,7);
    shape(.052,.209,0,.139,.108,.086); shape(-.082,.245,0,.073,.08,.084);
    for(const s of both) {
      shape(-.043,.238,s*.066,.048,.066,.032);
      for(const t of both) b.rod(k,p(.055+t*.09,.008,.055*s),p(.05+t*.076,.205,.048*s),.026*scale,.047*scale,6);
    }
    const trunk=[[-.115,.26,.038],[-.16,.19,.024],[-.18,.05,.016],[-.16,.024,.014],[-.136,.045,.009]];
    for(let i=1;i<trunk.length;i++) {
      const [u,v,r]=trunk[i-1],[l,h,d]=trunk[i]; b.rod(k,p(u,v,0),p(l,h,0),r*scale,d*scale,5);
    }
  }
  for(const z of [-1.76,-3.29]) {
    const oval=(i,r,x)=>[x,1.73+.316*r*sin(i*PI/12),z+.526*r*cos(i*PI/12)];
    for(let i=0;i<24;i++) {
      for(const [k,r,t,x,h] of [['metal:#aa9277',1,.923,-5.409,-5.42],[red,.923,.88,-5.42,-5.65]])
        q(k,oval(i,r,x),oval(i+1,r,x),oval(i+1,t,h),oval(i,t,h));
      q('metal:#817669',oval(i,.88,-5.65),oval(i+1,.88,-5.65),[-5.65,1.73,z],[-5.65,1.73,z]);
      q('glass:#e2d3bd',oval(i,.92,-5.418),oval(i+1,.92,-5.418),[-5.418,1.73,z],[-5.418,1.73,z]);
    }
    elephant(-5.53,1.45,z,z<-2?PI/2:-PI/2,'metal:#6c563f',1.14); spot(-5.53,2.012,z,.03);
  }
  // Stone wall built around open, downlit display boxes.
  function masonry(x,w,y,h) {
    box(stone,x+w/2,y,-9.06,w,h,.32); rubble(x,y,-8.9,w,h);
  }
  for(const [l,r,centres] of [[-5.66,-.59,[-5.02,-3.76,-2.5,-1.24]],[2.59,5.66,[3.79]]]) {
    masonry(l,r-l,1.15,.31); masonry(l,r-l,1.95,.91);
    let edge=l;
    for(const x of centres) {
      masonry(edge,x-.245-edge,1.46,.49); edge=x+.245;
      box('plaster:#ffdfaa',x,1.46,-9.206,.49,.49,.028);
      spot(x,1.95,-9.046,.03);
      if(x>0) for(let i=0;i<16;i++) {
        const pt=(j,t,d)=>{const a=j*PI/8,s=sin(a),c=cos(a),r=t?.245/Math.max(abs(c),abs(s)):.242;return [x+r*c,1.705+r*s,d];};
        q(stone,pt(i,1,-8.89),pt(i+1,1,-8.89),pt(i+1,0,-8.89),pt(i,0,-8.89));
        q(cream,pt(i,0,-8.89),pt(i+1,0,-8.89),pt(i+1,0,-9.2),pt(i,0,-9.2));
      }
      b.disc(brass,x,-9.05,1.46,.103,.069,.023,8);
      if(x===-1.24) elephant(x,1.481,-9.05,0,brass,.75);
      else if(x>0) b.lathe(brass,x,-9.05,1.48,[[.05,0],[.03,.044],[.101,.129],[.11,.172]],9);
      else if(x<-5) {
        for(let i=0;i<12;i++) {
          const pt=j=>[x+.125*cos(j*PI/6),1.625+.125*sin(j*PI/6),-9.05];
          b.rod(brass,pt(i),pt(i+1),.012,.012,4);
          if(i%2) b.rod(brass,[x,1.625,-9.05],pt(i),.006,.006,4);
        }
      } else {
        const h=x<-3?.126:.239;
        b.lathe(brass,x,-9.05,1.48,[[.083,0],[.031,h*.5],[.064,h*.8],[.023,h]],7,.7);
        b.ball(brass,x,1.48+h+.038,-9.05,.043,.052,.04,6);
      }
    }
    masonry(edge,r-edge,1.46,.49);
  }
  box(red,5.29,0,-9.06,.74,1.15,.32);
  // Plinth-backed banquettes and loose cushions with pinched corners.
  for(const [l,r,n] of [[-5.65,-.59,9],[2.59,4.92,4]]) {
    const w=r-l,x=(r+l)/2;
    box(red,x,0,-8.965,w,1.15,.49); box(light,x,1.145,-8.735,w,.014,.028);
    box(dark,x,0,-8.485,w,.331,.61); box('fabric:#594034',x,.331,-8.47,w,.117,.61);
    const end=x<0?r-.074:l+.074;
    box(stone,end,0,-8.48,.168,1.013,.765); box(red,end,1.013,-8.48,.188,.052,.79);
    rubble(end-.084,0,-8.0975,.168,1.013);
    for(let i=0;i<n;i++) {
      const u=l+(i+.5)*(w-.21)/n+(x>0?.21:0), d=(w-.21)/n*.51;
      const pt=(s,t)=>[u+d*s+.018*t*sin(i),.71+.245*t+.041*t*abs(s)+s*.048*sin(i*8),-8.53-.075*t-.079*(s*s+t*t)+.014*cos(i)];
      const cover=i%2?'fabric:#bf674e':'fabric:#efbd37';
      for(const s of both) for(const t of both) {
        q(cover,pt(s,t),pt(0,t),pt(0,0),pt(s,0));
        q(cover,pt(s,t),pt(0,t),[u,.71+.214*t,-8.728],pt(s,t));
      }
    }
  }
  function chair(x,z,a,high=0) {
    const p=frame(x,z,a);
    for(const s of both) {
      for(const t of both) block(ebony,p,s*.234,0,t*.208,.027,.652+high,.036,.042);
      block(ebony,p,s*.234,.638+high,0,.046,.039,.488);
    }
    block(ebony,p,0,.34+high,0,.478,.045,.434);
    block('fabric:#473833',p,0,.385+high,0,.448,.081,.423,.419);
    block(ebony,p,0,.639+high,.21,.418,.279,.039,.481,.042);
    if(high) block(ebony,p,0,.28,-.20,.46,.03,.03);
  }
  const ceramic='#fff8e9',silver='metal:#d1c5b7';
  function setting(x,z,a,y,fold) {
    const p=frame(x,z,a);
    b.lathe(ceramic,x,z,y,fold?[[.07,0],[.118,.017],[.117,.021],[.075,.012],[0,.012]]:[[.073,.001],[.105,.018],[0,.012]],fold?14:10);
    for(const s of both) {
      const u=s*.16;
      q(silver,p(u-.005,y+.003,-.054),p(u+.005,y+.003,-.054),p(u+.009,y+.004,.102),p(u-.009,y+.004,.102));
      q(silver,p(u-.014,y+.006,-.101),p(u+.014,y+.006,-.101),p(u+.005,y+.004,-.043),p(u-.005,y+.004,-.043));
      if(fold) {
        const v=s*.187;
        q(silver,p(v-.008,y+.004,-.092),p(v+.005,y+.006,-.1),p(v+.009,y+.005,.102),p(v-.008,y+.005,.102));
        if(s<0) for(let j=-1;j<2;j++) q('#776556',p(u+j*.006,y+.007,-.101),p(u+j*.006+.002,y+.007,-.101),p(u+j*.006+.002,y+.007,-.075),p(u+j*.006,y+.007,-.075));
      }
    }
    if(!fold) return;
    const hem=(j,t)=>p(sin(j*PI/4)*(.06+.021*t),y+.013+t*(.066+.109*abs(sin(j*PI/4))**3),cos(j*PI/4)*(.052-.018*t));
    for(let i=0;i<8;i++) q(i%2?paper:'fabric:#e9dfd0',hem(i,0),hem(i+1,0),hem(i+1,1),hem(i,1));
    for(const s of both) q(paper,hem(s*2,1),hem(s,0),hem(-s,0),hem(0,1));
  }
  function candle(x,z,h,tint) {
    b.lathe('glass:'+tint,x,z,h,[[.028,0],[.03,.024],[.054,.043],[.057,.078],[.041,.103]],10);
    b.lathe(tint,x,z,h,[[.026,0],[.029,.025],[.047,.042]],8);
    b.lathe(tint,x,z,h+.097,[[.047,0],[.044,.009],[.038,.009]],8);
    b.disc('glow:#ff9f45',x,z,h+.036,.032,.032,.027,8);
  }
  // Four long runners cross on the big table; the ends hang past the curved edge.
  b.lathe(top,1,-7.2,0,[[.49,0],[.46,.055],[.203,.107],[.204,.638],[.53,.73]],20);
  b.disc(top,1,-7.2,.727,.934,.934,.045,48);
  for(let i=0;i<8;i++) {
    const a=PI*i/4,p=frame(1,-7.2,a),h=.774+(i%4)*.0016;
    if(i<4) q(paper,p(-.214,h,.94),p(.214,h,.94),p(.214,h,-.94),p(-.214,h,-.94));
    q(paper,p(-.214,h,.94),p(.214,h,.94),p(.211,.609,.95),p(-.212,.605,.95));
    const [x,,z]=p(0,0,.758),[u,,v]=p(0,0,1.162);
    setting(x,z,a,h,true); chair(u,v,a);
  }
  candle(1,-7.2,.781,'#cc4127');
  for(const s of both) b.lathe(s<0?brass:silver,1+s*.253,-7.2,.779,[[.024,0],[.015,.084],[.015,.113],[0,.124]],8);
  for(const [x,z,a,bench] of [[-4.43,-7.87,0,1],[-2.08,-7.87,0,1],[3.77,-7.87,0,1],[-4.06,-1.85,PI/2],[-4.15,-4.63,0],[2.13,-1.76,0]]) {
    const p=frame(x,z,a),single=x===2.13;
    block(top,p,0,.726,0,single?.88:1.55,.046,.82);
    for(const u of single?[0]:[-.376,.376]) {
      block('metal:#2c2421',p,u,0,0,.48,.025,.5); block(ebony,p,u,0,0,.113,.726,.118);
      q(paper,p(u-.212,.775,.416),p(u+.212,.775,.416),p(u+.212,.775,-.416),p(u-.212,.775,-.416));
      for(const s of both) {
        q(paper,p(u-.212,.775,s*.416),p(u+.212,.775,s*.416),p(u+.212,.614,s*.419),p(u-.212,.61,s*.418));
        const [tx,,tz]=p(u,0,s*.256),[cx,,cz]=p(u,0,s*.65);
        const yaw=a+(s===1?0:PI); setting(tx,tz,yaw,.775,false);
        if(!bench||s===1) chair(cx,cz,yaw);
      }
    }
    candle(x,z,.778,x<0?'#ab4557':'#158366');
  }
  // Supper in progress beside the round table.
  b.lathe(ceramic,-2.17,-7.87,.774,[[.116,0],[.16,.031],[0,.028]],12,.65);
  b.ball('#e8b15c',-2.172,.823,-7.87,.142,.046,.09,9);
  for(let i=0;i<18;i++) {
    const x=-2.17+.083*cos(i*17),z=-7.87+.05*sin(i*5);
    b.floor(i%4?'#738033':'#a75b27',x,z,.019,.012,.86-(x+2.17)**2-(z+7.87)**2);
  }
  b.lathe(ceramic,-1.69,-7.87,.776,[[.052,0],[.086,.059],[.082,.064],[0,.054]],10);
  b.disc('#a0411f',-1.69,-7.87,.832,.077,.077,.004,10);
  // Short bar on the stone wall with tall chairs & a group of small fringed desk flags.
  box(stone,4.62,0,-3,.58,1.037,3.8); box(top,4.62,1.037,-3,.77,.055,3.91);
  box(light,5.63,.88,-3,.02,.026,3.46); box(dark,5.6,2.32,-1.8,.12,.34,1.21);
  for(let i=0;i<6;i++) chair(3.97,-1.45-.62*i,-PI/2,.287);
  const flags=[['#f5eee2','#cc3541','#f5eee2'],['#ed862c','#faf5db','#248645'],['#28347a','#26326a','#313c78'],
    ['#221e1d','#b93732','#e5ac29'],['#257056','#faf6e5','#b3392c'],['#213578','#fff5e3','#b33429']];
  flags.forEach((cols,i)=>{
    const x=4.46+.158*(i%3),z=-1.38-.19*Math.floor(i/3);
    b.disc(brass,x,z,1.092,.043,.043,.014,6); b.rod(brass,[x,1.1,z],[x,1.41,z],.005,.005,4);
    const edge=(u,v)=>[x-.052*u,1.401-.149*v-.084*u,z-.112*u];
    cols.forEach((k,j)=>q(i===0?'#fff9ee':k,edge(0,j/3),edge(1,j/3),edge(1,(j+1)/3),edge(0,(j+1)/3)));
    if(!i) b.ball('#ba3040',...edge(.5,.5),.024,.029,.028,6);
    b.rod(brass,edge(1,0),edge(1,1),.004,.004,4);
  });
  // Wall-mounted stone head, shoulders, draped robe and projecting shelf.
  const clay='stone:#b89e81',shadow='stone:#74543e',bust=frame(5.58,-6.39,-PI/2);
  const form=(k,u,h,v,l,t,d,n=8)=>b.ball(k,...bust(u,h,v),d,t,l,n);
  b.disc(shadow,5.48,-6.39,1.28,.176,.356,.049,14);
  b.lathe(clay,5.51,-6.39,1.32,[[.133,0],[.122,.18],[.105,.24],[.054,.3],[.071,.39]],12,2.25);
  form(clay,0,1.797,.101,.153,.188,.13,14); form(shadow,0,1.937,.077,.177,.125,.139,12);
  form(clay,0,2.063,.078,.073,.065,.071);
  for(const s of both) {
    form(clay,.16*s,1.76,.062,.032,.135,.043);
    form(shadow,.066*s,1.81,.219,.047,.009,.009);
    form(clay,.066*s,1.823,.211,.051,.017,.017);
    for(let j=0;j<4;j++) form(clay,s*(.021+j*.041),1.95-j*.013,.191-j*j*.006,.029,.03,.027,5);
  }
  form(clay,0,1.775,.227,.02,.054,.03); form(shadow,0,1.707,.223,.037,.006,.009);
  for(let i=0;i<5;i++) {
    const a=bust(-.153+i*.05,1.33,.194),m=bust(-.026+i*.036,1.5-i*.018,.192),c=bust(.08+i*.018,1.575-i*.024,.157);
    b.rod(shadow,a,m,.004,.004,4); b.rod(shadow,m,c,.004,.004,4);
  }
  b.rod(ebony,[4.96,2.86,-6.39],[4.96,2.72,-6.39],.016);
  b.rod(ebony,[4.96,2.72,-6.39],[5.06,2.57,-6.39],.04,.061); spot(5.06,2.57,-6.39);
  // Contorted lucky bamboo canes in narrow floor vases.
  for(const [x,z] of [[-.16,-8.59],[2.16,-8.59],[-1.28,-.43],[5.4,-7.11]]) {
    b.lathe('glass:#5a7954',x,z,0,[[.084,0],[.074,.44],[.081,.51]],9);
    for(let j=-1;j<=1;j++) {
      const h=1.48-.134*j+.092*sin(x*3+j),u=x+j*.089,v=z+.046*cos(j*3),stalk='wood:#778436';
      let end=[x+j*.029,.01,z];
      for(let i=0;i<=6;i++) {
        const pt=[u+.045*sin(i*PI*.54),i===6?h:h-.516+i*.047,v+.042*cos(i*PI*.54)];
        b.rod(stalk,end,pt,.011,.008,4); end=pt;
      }
      for(let i=0;i<8;i++) {
        const t=i*2.39+j,r=.12-.009*i;
        const pt=(w,l,s)=>[end[0]+l*cos(t)-w*sin(t),h-.239+i*.033+s,end[2]+l*sin(t)+w*cos(t)];
        q(i%2?'#517436':'#8baa42',pt(0,0,0),pt(-.021,r*.48,.044),pt(0,r,.059+.007*i),pt(.023,r*.55,.034));
      }
    }
  }
}
