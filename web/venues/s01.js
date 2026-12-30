export const venue = {
  name: 'Cafe Viuna · Motahari–Sarafraz', fa: 'کافه ویونا - مطهری سرافراز',
  photos: ['https://balad.ir/p/PneQLtHhKpVyob/gallery'], // owner, poi_photo-3869219 (18), looking across shared table
  observed: 'Owner-managed Viuna on Sarafraz at 11th, Sanaei, Tehran (35.728628, 51.420897; 5 m from pin). The owner view shows the oak light bridge and suspended cactus troughs, blue seats, yellow planter, glazed corner, ribbed navy banquette wall, black bar and glass cake case.',
  estimated: 'Single wide-angle interior view, possibly retouched. Scale from seating, perspective and tile grid. Glazing set at street datum; door, room limits behind camera, hidden bar returns and far chairs inferred. Dark narrow panel by the window may be a reflection.',
  width: 9, depth: 7.6, entry: -3.3, eye: [-2.05, -5.6, -0.15], aim: [1.95, -0.95],
  solids: [[0,-7.54,4.5,.06],[-4.44,-3.74,.06,3.74],[4.44,-3.74,.06,3.74],
    [-4.26,-.07,.24,.07],[.99,-.07,3.51,.07],[3.5,-4.97,.91,2.5],[3.62,-1.26,.78,1.26],
    [2.59,-1.29,.27,1.17],[1.94,-1.29,.33,.94],[1.32,-1.29,.31,.68],
    [-.16,-1.95,.23,.23],[-1.09,-1.89,.39,.39],[-.67,-1.48,.36,.36],[-1.51,-2.3,.36,.36],
    [-2.02,-3.32,.24,.35],[.64,-4.26,1.31,.53],[.575,-4.26,1.13,.9]],
};

export function draw(b, sign) {
  const box = b.box.bind(b), quad = b.quad.bind(b), rod = b.rod.bind(b), { sin, cos, PI } = Math;
  const oak = 'wood:#e5ad72', pale = 'wood:#f3c68d', edge = 'wood:#ba7440', iron = 'metal:#1b1c20',
    slate = 'metal:#47494b', steel = 'metal:#b4aca3', white = 'plaster:#f6f2ec', navy = 'wood:#183453',
    seat = 'fabric:#122e59', glass = 'glass:#bfdfec', warm = 'glow:#ffdf97', lemon = '#ffdb08', soil = '#28221c';
  const sides = [-1,1], disc = (m,x,y,z,r,h,n=12) => b.disc(m,x,z,y,r,r,h,n);
  const word = (x,y,z,w,a) => sign(x,y,z,w,w*.36,'','viuna','transparent','#ffffff',a);

  // Pale square stone with fine dark joints; the corner glazing has a deep black roller head.
  box('stone:#b89e8c',0,-.125,-3.8,9,.121,7.6);
  for(let i=0;i<15;i++) for(let j=0;j<13;j++)
    b.floor((i*3+j)%7 ? 'stone:#ebd6c3':'stone:#e4cdb9',-4.2+i*.6,-(j+.5)*7.6/13,.597,7.6/13-.003,0);
  box(white,0,2.68,-3.8,9,.18,7.6); box(white,0,0,-7.54,9,2.68,.12);
  for(const s of sides) box(white,s*4.44,0,-3.74,.12,2.68,7.48);
  box(slate,0,2.39,-.07,8.76,.29,.14); box(iron,0,2.27,-.11,8.76,.12,.19);
  for(const [x,w] of [[-4.22,.32],[-1.19,2.72],[1.54,2.59]]) {
    quad(glass,[x-w/2,.055,-.074],[x+w/2,.055,-.074],[x+w/2,2.27,-.074],[x-w/2,2.27,-.074]);
    box(iron,x,0,-.08,w,.06,.12); rod(iron,[x-w/2,2.265,-.19],[x+w/2,2.265,-.19],.04);
  }
  for(const x of [-4.06,-2.55,.19,2.83]) box(iron,x,0,-.08,.075,2.27,.14);
  box(iron,3.625,0,-.06,1.51,2.27,.12);
  box(white,0,2.48,-.41,8.76,.2,.5); box(white,0,2.38,-.275,8.76,.1,.25);
  // Shallow curved ceiling coffers, recessed pin lights and the long return-air grille.
  for(const z of [-1.45,-3.65,-5.85]) {
    for(let i=0;i<14;i++) {
      const p = (t,h=0) => [-4.38+8.76*t,2.56+h,z+.56*sin(t*PI)];
      const l=i/14,r=(i+1)/14;
      quad(white,p(l),p(r),p(r,.12),p(l,.12));
      quad(white,p(l),p(r),[p(r)[0],2.56,z-.32],[p(l)[0],2.56,z-.32]);
    }
    box(white,0,2.56,z-.33,8.76,.12,.02);
    for(let x=-3.75;x<2;x+=.92) {
      disc(slate,x,2.55,z-.15,.051,.01); disc(warm,x,2.545,z-.15,.034,.005);
    }
  }
  box(white,3.27,2.24,-3.88,2.22,.44,7.16); box('metal:#c6c1b6',2.14,2.28,-2.09,.06,.34,2.14);
  for(let i=0;i<51;i++) box(iron,2.105,2.33,-3.09+i*.04,.012,.235,.018);
  for(let i=0;i<9;i++) disc(warm,2.44,2.233,-6.69+.72*i,.031,.007);
  disc(iron,.92,2.29,-.5,.065,.19); disc(warm,.92,2.284,-.5,.055,.006);
  disc(white,2.34,2.2,-2.6,.083,.04); b.ball(iron,2.34,2.206,-2.6,.055,.056,.055,8);

  // The gold rising-sun badges: dark ellipse, inset yellow, spokes and semicircular hub.
  function badge(x,z,a,y,k) {
    const p=(u,v,d)=>[x+k*(u*cos(a)+d*sin(a)),y+k*v,z+k*(d*cos(a)-u*sin(a))];
    for(const [d,r,h,m] of [[.02,.185,.268,iron],[.026,.167,.251,lemon],[.031,.087,.092,iron],[.036,.068,.071,lemon]]) {
      const ellipse = (t) => p(r*cos(t),h*sin(t)-(r<.1?.144:0),d);
      for(let i=0;i<14;i++) quad(m,ellipse(i*PI/14),ellipse((i+1)*PI/14),ellipse(-(i+1)*PI/14),ellipse(-i*PI/14));
    }
    for(let i=-5;i<=5;i++) {
      const t=i*.266;
      rod(iron,p(.08*sin(t),.082*cos(t)-.144,.032),p(.152*sin(t),.36*cos(t)-.137,.032),k*.01,k*.004,4);
    }
    rod(iron,p(-.145,-.143,.041),p(.145,-.143,.041),k*.009);
    word(...p(0,-.39,.03),.45*k,a);
  }
  box(iron,3.65,0,-1.31,1.46,2.24,2.36);
  for(let i=0;i<24;i++) box(i%3?navy:'wood:#213e5c',2.895,0,-2.425+i*.097,.053,2.08,.091);
  box(oak,2.85,2.065,-1.32,.22,.175,2.4); badge(2.86,-1.02,-PI/2,1.745,1);
  box(iron,.16,0,-.136,.63,2.27,.092);
  for(let i=-3;i<=3;i++) box(navy,.16+i*.081,.8,-.197,.076,1.46,.034);
  badge(.16,-.222,PI,1.61,.71);
  box('fabric:#a6a6aa',.16,.65,-.226,.55,.24,.055); box(oak,.16,.55,-.226,.55,.096,.055);
  box(iron,-1.31,1.018,-.083,.209,.277,.012);
  for(const s of sides) for(let j=0;j<10;j++) {
    const bean=t=>[-1.31+s*(.043+.031*cos(t)+.018*sin(t)),1.157+.084*sin(t),-.094];
    rod('#e1c582',bean(j*PI/5),bean((j+1)*PI/5),.004,.004,4);
  }
  box(slate,2.586,.375,-1.28,.534,.06,2.28);
  for(const z of [-1.84,-.72]) {
    box('fabric:#95949c',2.593,.43,z,.505,.087,1.105);
    box('fabric:#c3c2c7',2.774,.531,z,.116,.34,1.09);
    for(const s of sides) rod('fabric:#d6d4d7',[2.71,.548,z+s*.53],[2.71,.851,z+s*.53],.007,.007,4);
  }

  // In a chair's own frame, v points towards the back. Tapered splayed stiles and a sloping arm.
  function chair(x,z,s,c,high=false) {
    const h=high ? .6 : .455, p=(u,v,y)=>[x+c*u+s*v,y,z+c*v-s*u];
    function board(m,u,w,A,B,C,D) {
      const pts=[A,B,C,D], q=(i,t)=>p(u+t*w/2,...pts[i%4]);
      for(let i=0;i<4;i++) quad(m,q(i,1),q(i+1,1),q(i+1,-1),q(i,-1));
      for(const t of sides) quad(m,q(0,t),q(1,t),q(2,t),q(3,t));
    }
    for(const t of sides) {
      const u=.213*t;
      board(oak,u,.035,[-.247,0],[-.218,0],[-.165,h+.042],[-.211,h+.042]);
      board(oak,u,.035,[.229,0],[.26,0],[.208,h],[.156,h]);
      board(pale,u,.031,[-.194,h-.086],[.19,h-.086],[.19,h-.038],[-.194,h-.038]);
      board(pale,u,.037,[-.211,h+.042],[-.169,h-.027],[.275,h+.245],[.294,h+.33]);
      board(oak,u,.034,[.157,h-.01],[.201,h-.02],[.286,h+.286],[.231,h+.303]);
      if(high) rod(iron,p(u,-.207,.216),p(u,.224,.216),.008,.008,5);
    }
    board(oak,0,.411,[.24,h+.224],[.267,h+.221],[.293,h+.33],[.266,h+.334]);
    board(oak,0,.408,[-.2,h-.088],[-.17,h-.088],[-.17,h-.037],[-.2,h-.037]);
    board(seat,0,.397,[-.212,h-.05],[.19,h-.05],[.182,h],[-.206,h]);
    rod(seat,p(-.198,-.206,h-.024),p(.198,-.206,h-.024),.024,.024,8);
  }
  function card(x,y,z,turn=false) {
    const plaque=(m,h,w,d,l=0)=>turn ? box(m,x,y+h,z-l,d[0],d[1],w) : box(m,x-l,y+h,z,w,d[1],d[0]);
    plaque('wood:#9d4b14',0,.069,[.115,.044]); plaque('#f8821a',.04,.011,[.096,.136]);
    plaque('#e9deca',.084,.003,[.08,.08],.006);
    for(let i=0;i<7;i++) for(let j=0;j<7;j++) if((i*7+j*3+i*j)%5<3)
      quad(iron,...[[0,0],[0,1],[1,1],[1,0]].map(([u,v])=>{
        const d=.01*(j+v)-.035;
        return [x+(turn?d:-.008),y+.089+.01*(i+u),z+(turn?-.008:d)];
      }));
  }
  box(pale,1.94,.725,-1.29,.635,.037,1.83);
  for(const z of [-1.72,-.86]) {
    box(iron,1.94,0,z,.5,.026,.41); disc(iron,1.94,.026,z,.047,.699);
    chair(1.32,z,-1,0);
  }
  card(1.94,.762,-.605); disc('#d56927',1.94,.762,-1.59,.055,.088);
  const tx=-1.09,tz=-1.89;
  disc(oak,tx,.719,tz,.386,.034,32); disc(slate,tx,.028,tz,.044,.691);
  for(const s of sides) box(slate,tx,0,tz,s===1?.59:.055,.029,s===1?.055:.59);
  card(tx,.753,tz,true); chair(-.67,-1.48,.715,.699); chair(-1.51,-2.3,-.715,-.699);
  box(oak,-2.02,0,-3.32,.46,1.08,.66); box(iron,-2.02,.018,-3.656,.45,1.02,.022);
  box(oak,-2.02,.06,-3.674,.377,.932,.018);

  // The two boards are separated by a projecting steel service spine under the light bridge.
  const cx=.64, cz=-4.26;
  for(const s of sides) {
    box(iron,cx,.845,cz+s*.307,2.32,.042,.426); box(oak,cx,.887,cz+s*.307,2.36,.034,.426);
    rod(iron,[-.62,.22,cz+s*.263],[1.9,.22,cz+s*.263],.012);
    for(let i=0;i<4;i++) chair(-.295+i*.58,cz+s*.594,0,s,true);
  }
  box(slate,cx,.737,cz,2.575,.19,.19); box(iron,cx,.927,cz,2.363,.009,.193);
  for(const x of [-.62,1.9]) {
    box(iron,x,0,cz,.035,.035,.557);
    for(const s of sides) box(iron,x,.035,cz+s*.263,.032,2.365,.032);
    box('metal:#939390',x,.969,cz,.165,.169,.487); box(soil,x,1.138,cz,.155,.007,.476);
  }
  box(oak,cx,2.296,cz,2.61,.105,.487); box(iron,cx,2.154,cz,2.67,.184,.174);
  box(warm,cx,2.149,cz,2.616,.006,.144); word(1.545,2.23,cz-.09,.36,PI);
  card(.168,.936,cz); box(slate,1.25,.936,cz,.189,.009,.123);

  // Folded, arching leaf blades with lighter central veins and bowed stems.
  function foliage(x,y,z,n,r,h,tall=false) {
    for(let i=0;i<n;i++) {
      const a=i*2.399,t=(i+.5)/n,l=r*(.29+.79*t**.68),v=h*(1-.56*t),w=tall ? .087 : .042;
      const stem=tall ? .6+.28*t : .39;
      const p=(u,q,f=0)=>[x+cos(a)*l*u-sin(a)*w*f,y+q*v,z+sin(a)*l*u+cos(a)*w*f];
      let prev=p(.11,0);
      for(let j=1;j<=3;j++) {
        const u=j/3,next=p(.11+.41*u*u,stem*u);
        rod('#285225',prev,next,tall ? .008 : .003,tall ? .007 : .003,4); prev=next;
      }
      const edgePoint=(u,s)=>p(.52+.48*u,stem+((tall ? 1-.17*t : .71)-stem)*u+
        ((tall ? .054 : .2)-Math.abs(s)*.04)*sin(PI*u),s*sin(PI*u)**.77);
      for(let j=0;j<5;j++) {
        const u=j/5,v=(j+1)/5;
        for(const s of sides) quad(s<0?(i%2?'#629824':'#97b82b'):(i%2?'#286315':'#428322'),edgePoint(u,0),edgePoint(v,0),edgePoint(v,s),edgePoint(u,s));
        if(tall) rod('#a4bf4a',edgePoint(u,0),edgePoint(v,0),.002,.002,3);
      }
    }
  }
  b.lathe(slate,-.16,-1.95,0,[[.16,0],[.198,.009],[.216,.056],[.207,.062],[.193,.029],[0,.029]]);
  b.lathe('metal:#ffab08',-.16,-1.95,.029,[[.153,0],[.167,.04],[.221,.827],[.227,.848],[.215,.848],[.209,.806]],28);
  disc(soil,-.16,.816,-1.95,.211,.024); foliage(-.16,.84,-1.95,21,1.08,1.61,true);
  b.lathe(white,.424,cz,.936,[[.084,0],[.098,.159],[.092,.16],[.09,.148]]);
  disc(soil,.424,1.076,cz,.09,.013); foliage(.424,1.089,cz,44,.235,.303);
  for(const z of [-4.38,-4.17]) foliage(1.9,1.14,z,22,.174,.215);
  disc(white,1.55,.936,cz,.046,.062); b.ball('#d8bf55',1.55,1.022,cz,.032,.038,.032,8);
  for(let i=0;i<21;i++) b.ball(i%3?'#5c544a':'#a79c8f',-.62+.055*sin(i*1.82),1.145,-4.474+.021*i,.024,.016,.018,6);
  for(const s of sides) {
    const z=cz+s*.151;
    for(const t of [-1,0,1]) {
      const h=t===0 ? .127 : .086, v=z+t*.044;
      b.ball(t?'#548c22':'#347018',-.62,1.235,v,.032,h,.032,8);
      for(let i=0;i<10;i++) {
        const u=.77*sin(i*4.1),a=.81*cos(i*2.2),x=-.62-.0322*Math.sqrt((1-u*u)*(1-a*a));
        const y=1.235+h*u*Math.sqrt(1-a*a),z=v+.032*a;
        quad('#fff4bb',[x,y-.003,z-.003],[x,y+.003,z-.003],[x,y+.003,z+.003],[x,y-.003,z+.003]);
      }
    }
    b.ball('#427457',-.62,1.174,cz+s*.037,.028,.04,.027,7);
  }

  // Bar: open shelving, espresso station and a two-step pastry case.
  box(iron,4.145,0,-5.59,.47,2.23,3.74); box('#414144',4.235,0,-3.1,.29,2.23,1.15);
  box('#c1d6db',4.075,.94,-3.103,.04,1.036,.991); box(iron,4.025,1.655,-3.1,.064,.03,1);
  box(iron,3.05,1.92,-4.922,.07,.038,3.85); box(warm,3.05,1.913,-4.922,.048,.009,3.84);
  for(const z of [-3.244,-6.5]) rod(slate,[3.05,1.95,z],[3.05,2.24,z],.005);
  for(const y of [.94,1.31,1.68,2.01]) box(slate,3.8,y,-5.63,.465,.04,3.66);
  for(let i=0;i<9;i++) disc(i%2?steel:white,3.74,1.72,-4.44-i*.143,.047,.105,8);
  box(iron,2.991,0,-4.995,.74,1.003,4.93); box('#272629',2.987,1.003,-4.995,.79,.047,4.96);
  box(oak,2.614,.832,-4.995,.024,.099,4.91); box(warm,2.603,.932,-4.995,.018,.036,4.91);
  box(steel,2.975,1.05,-4.86,.413,.372,.913); box(iron,2.753,1.08,-4.86,.047,.313,.884);
  for(const z of [-5.14,-4.87,-4.6]) {
    disc(steel,2.71,1.25,z,.046,.067); rod(iron,[2.73,1.261,z],[2.603,1.223,z],.023,.014);
  }
  b.lathe('#f8dfbe',2.94,-4.57,1.422,[[.043,0],[.057,.128],[.041,.131],[.052,.23],[0,.23]]);
  b.lathe(steel,2.922,-4.21,1.05,[[.094,0],[.069,.286],[.05,.302],[.126,.444],[.129,.466],[0,.466]]);
  disc(iron,2.922,1.515,-4.21,.131,.015);
  for(let i=0;i<3;i++) {
    const z=-4.066+i*.104;
    b.lathe(i%2?'#775138':'#5f844c',2.761,z,1.05,[[.042,0],[.042,.157],[.021,.18],[.014,.221]],8);
    disc(white,2.761,1.267,z,.011,.062,6); box(white,2.745,1.32,z,.053,.008,.015);
  }
  for(let i=0;i<2;i++) {
    const y=1.05+.227*i;
    box(glass,2.721+.124*i,y,-3.31,.011,.226,.97); box(glass,3.014+.06*i,y+.214,-3.31,.597-.124*i,.012,.97);
    box(slate,2.718+.124*i,y+.218,-3.31,.019,.018,.98);
    for(const s of sides) box(glass,3.014+.06*i,y,-3.31+s*.485,.579-.12*i,.21,.012);
    for(let j=0;j<4;j++) {
      const z=-3.656+j*.23;
      disc('#f9efdf',3.015,y+.002,z,.104,.013,8); b.ball(i?edge:'#774428',3.015,y+.061,z,.083,.05,.092,8);
      if(i) rod('#f8bc6f',[2.944,y+.046,z],[3.09,y+.059,z],.058,.061);
    }
  }
  for(let i=0;i<7;i++) {
    const z=-3.714+i*.13;
    box('#efc332',3.031,1.504,z,.077,.154,.116); box('#983821',2.99,1.54,z,.008,.088,.072);
  }
  box(iron,2.958,0,-2.577,.59,2.22,.21);
  for(let i=0;i<4;i++) {
    const y=.583+i*.372,z=-2.612+.06*sin(i*4),swing=.024*sin(3.9*i);
    box(oak,2.75,y-.1,-2.645,.312,.031,.391);
    const bag=(u,v,d=0)=>[2.514+d,y+v+u*swing*1.6,z+u-v*swing*1.6];
    quad('fabric:#f8e6d3',bag(-.156,0),bag(.156,0),bag(.173,.305),bag(-.173,.305));
    for(const s of sides) {
      quad('fabric:#dbc0a3',bag(s*.156,0),bag(s*.173,.305),bag(s*.138,.297,.089),bag(s*.14,.021,.063));
      rod(edge,bag(s*.081,.3),[2.614,y+.458,-2.598],.008);
    }
    for(let j=0;j<3;j++) {
      const u=.093-.011*j,v=.073+.044*j;
      quad(i%2?'#aa3b23':navy,bag(-u,v,-.003),bag(u,v,-.003),bag(u,v+.019,-.003),bag(-u,v+.019,-.003));
    }
  }
}
