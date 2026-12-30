export const venue = {
  name: 'Nodam Breakfast Café', fa: 'صبحانه نودم',
  photos: [
    // 2678196_12127300 window, ...318 menu, ...308 pavement, ...314 case; ...302 & ...310 service details.
    'https://neshan.org/maps/places/e4f79a374b2ce8f34a7dd3a1f9b55263',
    'https://nodam.ir/', // Persian wordmark and branch address
  ],
  observed: 'Neshan’s املتی نودم on Mashahir between Ziba and Ghaem Magham links to Nodam’s own menu at No. 13. Full-height pane, stone sill, green tile grid, brass lights, fringed tablecloth and oval chairs. Handwritten menu, trailing plant and earthenware pot; perforated pavement tables. Bowed stainless case, scale and teapot, eight-light pendant and extractor.',
  estimated: 'Scaled from tile courses, chairs and bottles. Right-hand opening, fascia, total depth and spacing between the window, upright cooler and kitchen inferred. The pavement seating is compressed onto the apron. Menu abbreviated.',
  width: 4.12, depth: 8.16, entry: 1.28, eye: [1.3,-1.84,-.142], aim: [-.47,-5.18],
  solids: [
    [0,-8.08,2.06,.08], [-1.99,-4.76,.07,3.24], [1.99,-4.76,.07,3.24],
    [-.72,-1.44,1.32,.23], [-.68,-.52,1.36,.31],
    [-.93,-2.14,.86,.39], [-.93,-3.62,.86,.39], [-1.52,-4.98,.4,.55],
    [.76,-6.07,1.16,.43], [0,-7.71,1.92,.29],
  ],
};

export function draw(b, sign) {
  const {sin,cos,PI} = Math, both = [-1,1];
  const box = (...p)=>b.box(...p), rod = (...p)=>b.rod(...p), q = (...p)=>b.quad(...p);
  const turn = (...p)=>b.lathe(...p), disc = (m,x,z,y,r,h,n=12)=>b.disc(m,x,z,y,r,r,h,n);
  const nickel='metal:#b4b6b3', bright='metal:#e4e6df', shadow='metal:#242122', brass='metal:#97632c';
  const wood='wood:#8b4e29', ivory='#fff6e3', warm='glow:#ffda8d', glass='glass:#d7eef1';
  const trim='metal:#d1c48f', clay='#a79f92', china='#edf4ee', blue='#467f8a';

  // Square glazed courses: light joints on the bottle-green wall, dark at the stove.
  box('concrete:#96918b',0,-.17,-4.08,4.12,.166,8.16);
  box('plaster:#e7dfd2',0,2.7,-4.84,4.12,.23,6.64);
  box('#89857d',0,0,-8.08,4.12,2.7,.16);
  for(const s of both) box(s<0?'#cbc7aa':'plaster:#ddd8cd',1.99*s,0,-4.76,.14,2.7,6.48);
  for(let i=0;i<12;i++) for(let j=0;j<20;j++)
    b.floor((i+5*j)%7?'stone:#deddd6':'stone:#dadbd5',-1.76+.32*i,-1.76-.32*j,.316,.316,0);
  for(let j=0;j<9;j++) {
    const y=.3*j+.003, h=y+.294;
    for(let i=0;i<21;i++) {
      const z=-1.62-.303*i;
      q((i*3+j)%7?'#223b31':'#2a4236',[-1.916,y,z],[-1.916,y,z-.297],[-1.916,h,z-.297],[-1.916,h,z]);
    }
    for(let i=0;i<13;i++) {
      const x=-1.917+i*.295;
      q('#ebe6dc',[x,y,-7.996],[x+.29,y,-7.996],[x+.29,h,-7.996],[x,h,-7.996]);
    }
  }
  // Rose pavers scored in alternating bands, then the veined stone step.
  for(let i=0;i<10;i++) for(let j=0;j<4;j++) {
    if(j===3 && i<6) continue; // beneath the step
    const x=-2.06+.412*i, z=-.4*j;
    b.floor('concrete:#b28583',x+.206,z-.2,.406,.394,0);
    for(let k=0;k<8;k++) {
      const a=x+.006+.05*k, d=k%2?.057:-.057;
      for(let f=0;f<3;f++) {
        const c=z-.042-f*.129-(k%2?.057:0);
        q('#d6c3bc',[a,.002,c],[a+.05,.002,c+d],[a+.05,.002,c+d-.015],[a,.002,c-.015]);
      }
    }
  }
  for(let i=0;i<6;i++) box('stone:#cbbfb3',-1.817+.437*i,0,-1.435,.433,.12,.37);
  box('stone:#e4ddd6',-.72,.12,-1.417,2.64,.035,.41);
  box(trim,-.72,.155,-1.602,2.64,.045,.045);
  box(trim,1.26,0,-1.6,1.32,.016,.072);
  for(const x of [-1.94,.56,1.91]) box(trim,x,0,-1.59,.065,2.68,.083);
  q(glass,[-1.91,.197,-1.6],[.55,.197,-1.6],[.55,2.61,-1.6],[-1.91,2.61,-1.6]);
  box(trim,0,2.6,-1.59,4.12,.095,.105);
  box('metal:#405141',0,2.68,-1.21,4.12,.25,.69);
  for(let i=0;i<33;i++) box('metal:#e2ded1',(i-16)*.124,2.656,-1.2,.119,.024,.68);
  for(let i=0;i<5;i++) {
    const x=(i-2)*.82;
    disc(nickel,x,-1.18,2.642,.104,.014); disc(warm,x,-1.18,2.637,.092,.008);
  }

  // Pointed leaves on the counter; the window pot has a cascade over its lip.
  function plant(x,y,z,trail) {
    turn(ivory,x,z,y,[[.061,0],[.081,.142],[.071,.148],[.066,.13],[0,.13]],12);
    for(let i=0;i<25;i++) {
      const a=i*2.4, r=.115+.062*sin(i*1.63), h=trail?.056+.088*cos(i):.267+.117*cos(i);
      const p=(u,v,t)=>[x+cos(a)*r*u-sin(a)*v,y+.13+t,z+sin(a)*r*u+cos(a)*v];
      const start=p(.08,0,0), mid=p(.64,0,h*.84+.049), tip=p(1.1,0,h);
      for(const s of both) {
        const m=s>0?'#406126':trail?'#85a82d':i%3?'#728340':'#b8ba76';
        const shoulder=p(.65,.042*s,h*.84+.039);
        q(m,start,p(.4,.03*s,h*.64+.025),shoulder,mid);
        q(m,mid,shoulder,p(.91,.028*s,h+.022),tip);
      }
    }
    if(trail) for(let j=0;j<2;j++) {
      let a=[x,y+.143,z+.064];
      for(let i=0;i<6;i++) {
        const u=x-.055*j+.045*sin(i), h=y+.169-i*.054, v=z+.126+Math.min(i,3)*.035;
        rod('#587634',a,[u,h,v],.002,.002,4); a=[u,h,v];
        const d=.057*(i%2?1:-1);
        q(i%2?'#729121':'#4b762c',a,[u+d*.7,h+.012,v+.022],[u+d,h-.034,v+.033],[u+.015,h-.044,v+.014]);
      }
    }
  }
  box(wood,-1.64,.79,-1.409,.61,.044,.338);
  for(const i of both) for(const j of both)
    rod(shadow,[-1.64+.217*i,.155,-1.41+.131*j],[-1.64+.148*i,.79,-1.41+.08*j],.012);
  box('#fcf6e8',-1.763,.834,-1.545,.321,.643,.015);
  sign(-1.763,1.434,-1.535,.136,.06,'نودَم','','transparent','#2b6943');
  ['املت       دو پیازه','نیمرو       کشک بادمجان','سوسیس تخم مرغ    میرزا قاسمی','پنیر برشته     واویشکا','نیمرو خرما     چای ایرانی'].forEach((t,i)=>
    sign(-1.763,1.35-i*.064,-1.535,.281,.036,t,'','transparent','#397455'));
  plant(-1.451,.834,-1.442,true);
  turn('stone:#c68548',-1.61,-1.33,.834,[[.063,0],[.079,.023],[.073,.092],[.055,.099],[.069,.106],[.049,.122],[.011,.127],[.011,.145],[0,.145]],14);
  turn('#503729',-1.61,-1.33,.834,[[.08,.025],[.079,.033],[.075,.085],[.074,.089]],14);
  turn('#dfbb87',-1.61,-1.33,.834,[[.08,.034],[.076,.077]],14);

  // Moulded oval shell, dished towards the table; rear legs extend into the back.
  function chair(x,z,s) {
    b.disc(clay,x,z,.424,.216,.224,.036,12);
    for(const a of both) for(const t of both) {
      const u=x+s*a*.158, v=z+t*.152;
      rod(clay,[x+s*a*.209,0,z+t*.191],[u,.436,v],.018,.029,4);
      if(a>0) rod(clay,[u,.43,v],[x+s*.189,.685,v],.027,.017,4);
    }
    const shell=(i,r)=>{
      const v=.23*r*cos(i*PI/10), h=.188*r*sin(i*PI/10);
      return [x+s*(.221+.15*h-1.41*v*v),.64+h,z+v];
    };
    for(let i=0;i<20;i++) for(let k=0;k<2;k++)
      q(clay,shell(i,k/2),shell(i,(k+1)/2),shell(i+1,(k+1)/2),shell(i+1,k/2));
  }
  function base(x,z) {
    box(shadow,x,0,z,.58,.028,.064); box(shadow,x,.002,z,.065,.028,.58);
    disc(shadow,x,z,.027,.039,.692,9); box(shadow,x,.7,z,.3,.023,.29);
  }
  for(const x of [-1.35,0]) {
    const z=-.52;
    base(x,z); disc(clay,x,z,.722,.305,.02,28);
    for(const s of both) chair(x+s*.437,z,s);
    for(let i=-6;i<=6;i++) for(let j=-6;j<=6;j++) if(i*i+j*j<45)
      b.floor('#433f37',x+i*.04,z+j*.04,.012,.012,.743);
  }
  turn(bright,-.117,-.52,.743,[[.08,0],[.107,.023],[.104,.028],[.097,.026]],20);
  disc(ivory,-.117,-.52,.755,.096,.011,18);
  for(const i of both) for(const j of both) b.ball('#edac6f',-.117+i*.042,.766,-.52+j*.041,.023,.008,.024,7);
  turn('wood:#c99357',.108,-.49,.743,[[.082,0],[.105,.043],[.102,.058]],16);
  turn('fabric:#8691b1',.108,-.49,.785,[[.106,0],[.109,.022],[.093,.024],[.085,.009],[0,.008]],16);
  for(let i=0;i<3;i++) box('concrete:#daaa65',.114-.015*i,.794+i*.014,-.48-.01*i,.128,.014,.093);

  // Square printed sofreh, twin-colour ogives and individual twisted fringes.
  for(const z of [-2.14,-3.62]) {
    const x=-.93;
    base(x,z); box(wood,x,.721,z,.73,.027,.73);
    b.floor('fabric:#ece0c5',x,z,.76,.76,.75);
    for(const s of both) chair(x+s*.597,z,s);
    for(let k=0;k<4;k++) {
      const p=(u,y,v=.381)=>[x+u*cos(k*PI/2)+v*sin(k*PI/2),y,z+v*cos(k*PI/2)-u*sin(k*PI/2)];
      q('fabric:#e6d9bb',p(-.38,.67),p(.38,.67),p(.38,.751),p(-.38,.751));
      q('#222d33',p(-.38,.744,.382),p(.38,.744,.382),p(.38,.736,.382),p(-.38,.736,.382));
      for(let i=0;i<14;i++) {
        const u=(i-6.5)*.0542;
        for(const s of both) {
          q('#193b47',p(u+s*.027,.673,.383),p(u+s*.022,.713,.383),p(u,.736,.383),p(u,.693,.383));
          q('#21505a',p(u,.752,.313),p(u+.027*s,.752,.344),p(u,.752,.37),p(u+.013*s,.752,.344));
        }
        q('#61a3a2',p(u,.683,.384),p(u+.01,.698,.384),p(u,.719,.384),p(u-.01,.698,.384));
        q('#ae824c',p(u,.752,.325),p(u+.01,.752,.344),p(u,.752,.356),p(u-.01,.752,.344));
      }
      for(let i=0;i<43;i++) {
        const u=.0178*i-.377, y=.626+.011*sin(i*21), v=u+.008*cos(i);
        q(i%3?'fabric:#ffefd0':'fabric:#cabf9d',p(u,.672),p(u+.009,.672),p(v+.005,y,.388),p(v,y,.388));
      }
    }
    if(z===-2.14) {
      for(const u of [-1.12,-.79]) {
        turn(china,u,z+.12,.751,[[.04,0],[.051,.039],[.039,.064],[.045,.071],[.01,.082],[.008,.098],[0,.098]],10);
        disc(blue,u,z+.12,.815,.044,.006,10);
      }
    } else {
      disc(bright,x,z,.751,.21,.012,20);
      for(let i=0;i<5;i++) {
        const u=x+.137*cos(i*1.257), v=z+.137*sin(i*1.257);
        turn(ivory,u,v,.763,[[0,0],[.045,.003],[.066,.016]],10);
        turn('#872412',u,v,.769,[[.021,0],[.029,.025],[.022,.066],[.029,.091],[0,.091]],9);
        turn(glass,u,v,.769,[[.024,0],[.032,.024],[.025,.066],[.034,.1],[.03,.099]],9);
      }
      for(let j=0;j<3;j++) box('#d7a262',x,.763+.009*j,z+.005*j,.085,.009,.054);
    }
  }

  // White fluted tulips on the walls and inverted bells on a curling brass cluster.
  for(const [x,z] of [[-1.75,-2.65],[-1.75,-4.04],[-.96,-7.83],[1.68,-7.83]]) {
    const left=x< -1.7, u=left?.143:0, v=left?0:.143;
    box(brass,x-u,2,z-v,left?.052:.098,.178,left?.098:.052);
    rod(brass,[x-u,2.143,z-v],[x,2.181,z],.013);
    turn(warm,x,z,2.004,[[0,0],[.052,0],[.062,.085],[.08,.138],[.067,.151],[0,.151]],12);
    disc(brass,x,z,2.154,.035,.037);
  }
  const cx=-.27, cz=-3.46;
  turn(brass,cx,cz,2.003,[[0,0],[.04,.025],[.083,.066],[.046,.137],[.021,.151],[.021,.336],[.075,.38],[.016,.402],[.01,.625],[.081,.697]],12);
  for(let i=0;i<5;i++) {
    const at=(r,y)=>[cx+r*cos(i*1.257),y,cz+r*sin(i*1.257)];
    const [x,,z]=at(.341,0);
    let a=at(.047,2.09);
    for(const [r,h] of [[.135,2.004],[.241,1.977],[.321,2.012],[.341,2.123]]) {
      const c=at(r,h); rod(brass,a,c,.009,.009,6); a=c;
    }
    turn(brass,x,z,2.084,[[.013,0],[.019,.054],[.073,.064],[.071,.075]],10);
    turn(warm,x,z,2.161,[[0,0],[.082,0],[.084,.019],[.059,.132],[.048,.149],[0,.149]],12);
  }

  // End-on drinks cabinet, prep bench, spring tap and vent hood.
  box('#efe6d2',-1.599,0,-4.98,.64,2.08,1.09);
  box(nickel,-1.26,.138,-4.98,.064,1.795,1.065);
  for(const s of both) {
    const z=-4.98+.255*s;
    box('#635749',-1.218,.17,z,.024,1.738,.5);
    box('#93a49c',-1.2,.206,z,.015,1.67,.454);
    for(let j=0;j<5;j++) box(bright,-1.177,.39+.32*j,z,.037,.013,.45);
    box(glass,-1.15,.205,z,.01,1.68,.45);
    rod(shadow,[-1.12,1.02,-4.98+s*.052],[-1.12,1.36,-4.98+s*.052],.014);
    for(const y of [1.02,1.36]) rod(shadow,[-1.15,y,-4.98+s*.052],[-1.12,y,-4.98+s*.052],.014);
  }
  box('metal:#675638',-1.253,1.933,-4.98,.067,.137,1.055);
  for(let i=0;i<6;i++) {
    const y=1.949+i*.018;
    q('#39372c',[-1.217,y,-5.45],[-1.217,y,-4.51],[-1.217,y+.009,-4.51],[-1.217,y+.009,-5.45]);
  }
  box(nickel,0,.065,-7.72,3.83,.77,.545);
  box('stone:#564940',0,.835,-7.706,3.83,.047,.571);
  for(let j=0;j<6;j++) box('#ccc7bc',-1.59+.636*j,.101,-7.439,.621,.691,.024);
  b.floor(shadow,-1.23,-7.71,.548,.391,.885);
  rod(nickel,[-1.03,.88,-7.9],[-1.03,1.15,-7.9],.016);
  for(let i=0;i<8;i++) {
    const tap=t=>[-1.181+.151*cos(t),1.15+.16*sin(t),-7.9+.08*(1-cos(t))];
    rod(nickel,tap(i*PI/8),tap((i+1)*PI/8),.013,.013,5);
  }
  for(const x of [.41,1.07,1.56]) disc(shadow,x,-7.684,.887,.171,.036);
  box(nickel,.985,2.123,-7.54,1.73,.269,.904);
  box(bright,.985,1.712,-7.818,1.71,.06,.33);
  box(warm,.985,1.718,-7.65,1.53,.022,.015);
  q(shadow,[.12,1.768,-7.68],[1.85,1.768,-7.68],[1.85,2.124,-7.093],[.12,2.124,-7.093]);
  for(const x of [.122,1.848])
    q(nickel,[x,1.768,-7.99],[x,1.768,-7.68],[x,2.124,-7.093],[x,2.124,-7.99]);
  for(let i=0;i<23;i++) {
    const x=.14+i*.074;
    q('metal:#716962',[x,1.77,-7.661],[x+.047,1.77,-7.661],[x+.047,2.122,-7.084],[x,2.122,-7.084]);
  }
  rod(nickel,[.94,2.345,-7.56],[1.15,2.552,-7.56],.145,.145,12);
  rod(nickel,[1.09,2.55,-7.56],[1.92,2.55,-7.56],.145,.145,12);
  box('wood:#563324',1.565,0,-6.06,.706,.838,.74);
  box(wood,1.565,.838,-6.06,.704,.039,.777);
  box('#e8ac47',1.295,.877,-5.865,.125,.032,.205);
  box('#3a3530',1.295,.909,-5.865,.12,.02,.201);
  box('#538b97',1.295,.929,-5.9,.088,.004,.064);

  // Four kick panels and compressor louvres below the convex refrigerated display.
  box(nickel,.4,.064,-6.073,1.607,.47,.797);
  for(const x of [-.314,1.114]) for(const z of [-5.773,-6.373]) disc(shadow,x,z,0,.041,.067,8);
  for(let i=0;i<4;i++) box(bright,-.177+.385*i,.075,-5.662,.358,.375,.026);
  box(shadow,-.177,.122,-5.642,.281,.296,.016);
  for(let i=0;i<11;i++) box(nickel,-.177,.127+i*.027,-5.629,.285,.012,.013);
  box(bright,.4,.47,-5.65,1.62,.065,.027);
  box('#7a8a89',.4,.53,-6.45,1.586,.731,.057);
  for(const x of [-.371,.40,1.171]) box(nickel,x,.539,-6.399,.025,.696,.036);
  box('glow:#c0e8ff',.4,.96,-6.39,1.512,.017,.024);
  const curve=[[.529,-5.646],[.689,-5.633],[.828,-5.641],[.951,-5.667],[1.047,-5.701],[1.14,-5.755],[1.235,-5.833]];
  for(let i=1;i<curve.length;i++) {
    const [y,z]=curve[i-1],[h,d]=curve[i];
    q(glass,[-.39,y,z],[1.19,y,z],[1.19,h,d],[-.39,h,d]);
    for(const x of [-.387,1.187]) {
      rod(bright,[x,y,z],[x,h,d],.015,.015,5);
      q(glass,[x,y,z],[x,y,-6.42],[x,h,-6.42],[x,h,d]);
    }
  }
  box(nickel,.4,1.229,-6.147,1.626,.127,.661);
  box('glow:#ddffff',.4,1.251,-5.809,1.496,.077,.018);
  box('glow:#bfefff',.4,1.204,-5.878,1.33,.026,.027);
  for(const y of [.8,1.015]) {
    b.floor(glass,.4,-6.105,1.55,.62,y);
    box(bright,.4,y-.012,-5.795,1.55,.012,.014);
  }
  for(let i=0;i<17;i++) {
    const x=-.322+.059*i, z=-5.73, pop=i>=5;
    const m=i<2?'#347c53':i<5?'#7fb0c2':i<9?'#3e221d':i<13?'#db861e':'#418e34';
    const h=pop?.223:.177;
    turn(m,x,z,.535,[[.028,0],[.028,.116],[.017,h-.05],[.012,h]],7);
    disc(pop?'#c29860':i<2?ivory:'#396191',x,z,.535+h,.014,.008,6);
    turn(pop?ivory:'#c3ddd7',x,z,.535,pop?[[.023,.147],[.017,.18]]:[[.029,.049],[.029,.108]],7);
    if(pop) {
      box('#b23624',x,.689,z+.022,.017,.017,.004);
      turn(m,x-.012,z-.089,.535,[[.028,0],[.028,.116],[.014,.199],[.012,.224]],5);
      disc('#c59963',x-.012,z-.089,.759,.014,.006,5);
    }
  }
  for(const [x,y,z] of [[.829,.535,-5.82],[1.054,.535,-5.84],[.422,1.015,-5.992]]) {
    turn(ivory,x,z,y,[[.052,0],[.094,.067],[.095,.079],[.089,.079],[.081,.059],[0,.025]],11);
    turn(blue,x,z,y,[[.095,.066],[.096,.074]],11);
    rod(shadow,[x-.02,y+.034,z],[x+.09,y+.113,z-.09],.007,.005,5);
  }
  for(let i=0;i<3;i++) {
    const x=-.25+.173*i;
    box('#e9e1c4',x,1.015,-5.965,.155,.066,.175);
    box('#62c7d7',x,1.081,-5.965,.162,.012,.182);
    disc('#391f1d',x,-5.96,.8,.059,.127,9); disc(nickel,x,-5.96,.927,.061,.011,9);
  }
  box(nickel,.99,.8,-5.991,.338,.009,.349);
  turn(wood,.948,-5.973,1.015,[[.089,0],[.132,.053],[.123,.059],[0,.052]],12);
  turn('#b4bb8e',.948,-5.973,1.064,[[.116,0],[.083,.03],[0,.048]],11);
  disc('#764529',.61,-5.99,.801,.126,.055,16); disc('#edc272',.61,-5.99,.856,.124,.014,16);
  turn(glass,.61,-5.99,.8,[[.142,0],[.13,.089],[.11,.099],[0,.099]],16);
  for(let j=0;j<9;j++) disc('#ab3745',.89+.084*(j%3),-5.866-.09*Math.floor(j/3),.809,.039,.042,7);
  for(let i=0;i<5;i++) b.ball('#bbbd56',.659+.053*cos(i*3),1.04+.026*(i%2),-5.95+.045*sin(i),.028,.027,.026,6);
  turn(glass,.656,-5.95,1.015,[[.059,0],[.083,.097]],10);
  disc(bright,.656,-5.95,1.015,.064,.008);

  // Service ledge: stoppered bottles, porcelain, speckled plant, scale with floral tea pot.
  box(wood,-.072,1.356,-6.012,.536,.119,.333);
  for(let i=0;i<4;i++) {
    const x=-.3+.067*i, h=i%2?.221:.147;
    turn(glass,x,-5.985,1.475,[[.031,0],[.031,h*.52],[.013,h*.79],[.013,h],[.017,h+.01]],9);
    disc(bright,x,-5.985,1.475+h,.016,.009,8);
  }
  for(const x of [.023,.128]) {
    turn(china,x,-5.953,1.475,[[.034,0],[.048,.024],[.029,.073],[.031,.083],[0,.084]],10);
    disc(blue,x,-5.953,1.548,.032,.006);
  }
  plant(.338,1.356,-6.005,false);
  box(shadow,.985,1.356,-6.077,.423,.02,.319);
  box('#d0cfc3',.985,1.376,-6.084,.412,.092,.327);
  for(let i=0;i<3;i++) {
    const x=.845+.094*i;
    box('#204770',x,1.408,-5.916,.088,.035,.012); box('#142433',x,1.412,-5.908,.065,.023,.005);
    for(let j=0;j<4;j++) box(j===3?'#6a413d':'#474843',1.092+j*.021,1.399+i*.016,-5.916,.017,.012,.011);
  }
  box(nickel,.985,1.468,-6.085,.43,.022,.343);
  turn(ivory,.97,-6.058,1.49,[[.054,0],[.079,.041],[.068,.107],[.051,.128],[.016,.138],[.011,.154],[0,.155]],16);
  for(let i=0;i<6;i++) {
    const grip=t=>[.91-.052*sin(t),1.565+.047*cos(t),-6.058];
    rod(ivory,grip(i*PI/6),grip((i+1)*PI/6),.007,.007,5);
    b.ball(i%2?'#a94943':'#677647',.97+.052*cos(i*.6),1.602,-6.053+.066*sin(i*.6),.008,.006,.007,5);
  }
  rod(ivory,[1.019,1.52,-6.058],[1.092,1.62,-6.058],.027,.012);
  rod(ivory,[1.092,1.62,-6.058],[1.118,1.62,-6.058],.012);
  for(const s of both) {
    box(nickel,.4,2.357,-6.06+.131*s,.666,.027,.073);
    box(nickel,.4+.315*s,2.358,-6.06,.036,.023,.211);
    for(let i=0;i<4;i++) {
      const x=.111+.193*i, z=-6.06+.131*s;
      box(glass,x,2.251,z,.091,.106,.091);
      box('glow:#ffe0ac',x,2.265,z,.063,.092,.063);
      if(i===0||i===3) rod(shadow,[x,2.38,z],[.4,2.7,-6.06],.003,.003,4);
    }
  }
}
