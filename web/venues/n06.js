export const venue = {
  name: 'Neauphle-le-Château Theater', fa: 'عمارت نمایشی نوفل لوشاتو',
  // Balad poi_photo-1052834, 1052837: approach both ways; 1052841: court; 1052839, 1052840: gate and lettering.
  // 1052835, 1052836, 1052838 show the stage, waiting area and auditorium beyond the court.
  photos: ['https://balad.ir/p/1qGDnpvA8JonqT/gallery'],
  observed: 'Balad names the theatre at 18 Neauphle-le-Château, corner of Razi, Tehran (35.697183, 51.406899). The name appears again above the two jewel-glass windows. Tiled walk between white wings, conifer beds with black lanterns, truss, easels and parasols by a pink café stand.',
  estimated: 'Model ends at the closed hall doors. Shortened the walk and narrowed the side courts. Placement of the separate arched gate, stair and wall badge relative to the wide court gate is inferred. Combined day and night layouts; poster art simplified.',
  width: 12, depth: 15, entry: 0, eye: [.29, -1.32, .025], aim: [0, -14.4],
  solids: [
    [-3.93,-.2,2.07,.2], [3.93,-.2,2.07,.2], [-4.46,-4.08,1.54,3.8], [4.61,-4.08,1.39,3.8],
    [0,-14.65,6,.35], [-5.89,-11.12,.11,3.24], [5.82,-11.12,.18,3.24],
    [-4.17,-11.86,.13,.13], [4.2,-11,1.39,3.11], [-1.12,-11.75,.43,.33], [1.32,-11.23,.37,.31],
    ...[-1,1].flatMap(s => [[1.84*s,-1.03,.095,.8], [2.19*s,-5.75,.49,3.97]]),
  ],
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math, sides = [-1,1], box = b.box.bind(b);
  const bar = (k,a,c,r) => b.rod(k,a,c,r,r,5);
  const ivory = 'plaster:#f6f1e7', ash = 'stone:#d6d1c7', stone = 'stone:#e8d9c4',
    iron = 'metal:#1b1b22', zinc = 'metal:#575962', bronze = 'metal:#4c3a2f',
    oak = 'wood:#ad6d3e', light = 'glow:#fff2c7', pine = ['#264327','#44602e','#637936','#364f25'];

  // Ten squares across the central strip. Paired dark grooves in mottled grey paving.
  box('concrete:#827c77',0,-.16,-7.5,12,.154,15);
  for (let j=0;j<36;j++) {
    const n = j<24 ? 5 : 15;
    for (let i=-n;i<n;i++) b.floor(['stone:#c8c0b5','stone:#d5cfc4','stone:#cfc9c0'][Math.abs(31*i+11*j+i*j)%3],
      i*.4+.2,-j*.4-.2,.388,.388,0);
    b.floor('#a29a8e',0,-j*.4-.02,n*.8,.008,.002);
  }
  for (let i=-5;i<5;i++) b.floor('#a29a8e',i*.4+.02,-7.2,.008,14.4,.003);

  // Street wall and wide, square-headed gate seen from the courtyard.
  box(ivory,3.93,0,-.26,4.14,2.58,.3);
  box(ivory,-2.16,0,-.25,.6,2.58,.26);
  box(ivory,-5.64,0,-.25,.72,2.12,.26);
  for (const [a,d,y] of [[-2.46,8.46,2.58],[-6,.72,2.12]]) {
    box(ash,a+d/2,y,-.28,d,.14,.48);
    for (const h of [.21,.92]) box(iron,a+d/2,y+h,-.19,d,.032,.027);
    for (let u=a+.08;u<a+d;u+=.18) {
      box(iron,u,y+.14,-.19,.017,.94,.017);
      bar(iron,[u,y+1.08,-.19],[u,y+1.27,-.11],.01);
    }
  }
  for (const s of sides) {
    const x = s*1.845;
    box('metal:#31323a',x,.04,-1.07,.065,2.13,1.5);
    for (let j=0;j<5;j++) box(iron,x,.09+j*.51,-1.07,.087,.042,1.51);
    for (let j=0;j<10;j++) box(iron,x,2.17,-.37-j*.15,.021,.31,.021);
    box(iron,x,2.47,-1.06,.043,.038,1.48);
    box(zinc,x-s*.05,.96,-1.65,.05,.22,.038);
    box(ivory,s*5.9,0,-11.23,.2,4.17,6.7);
  }

  // The smaller arch: deep plaster soffit and two quarter-fans in wrought iron.
  const cx=-3.87, spring=1.59, R=.96;
  for (const s of sides) box(stone,cx+s*1.185,0,-.23,.45,2.86,.32);
  for (let i=0;i<24;i++) {
    const p = (t,z,top=false) => [cx+R*cos(t*PI/24),top?2.86:spring+R*sin(t*PI/24),z];
    for (const z of [-.07,-.39]) b.quad(stone,p(i,z),p(i+1,z),p(i+1,z,true),p(i,z,true));
    for (const t of [false,true]) b.quad(stone,p(i,-.07,t),p(i+1,-.07,t),p(i+1,-.39,t),p(i,-.39,t));
    bar(iron,p(i,-.112),p(i+1,-.112),.042);
  }
  for (const open of [false,true]) {
    const p = (u,h) => open ? [cx+.91,h,-1.11+u] : [cx-u,h,-.14];
    const arc = (u,r) => p(cos(PI*u/16)*r,spring+sin(PI*u/16)*r);
    for (const r of [.44,.7,.92]) for (let i=0;i<8;i++) bar(iron,arc(i,r),arc(i+1,r),r===.92?.029:.014);
    for (let i=2;i<=8;i+=2) bar(iron,arc(i,i===8?0:.44),arc(i,.92),.016);
    for (const u of [0,.16,.42,.56,.7,.92]) bar(iron,p(u,0),p(u,spring),u===0||u===.92?.043:.014);
    for (let i=0;i<4;i++) bar(iron,p(.7,.61+i*.25),p(.92,.61+i*.25),.014);
    b.quad(iron,p(0,1.41),p(.92,1.41),p(.92,1.62),p(0,1.62));
    for (let i=0;i<8;i++) {
      const u=i*.115,v=u+.115;
      b.quad(iron,p(u,0),p(v,0),p(v,.32+.33*v*v),p(u,.32+.33*u*u));
    }
  }
  for (let i=0;i<4;i++) box(bronze,-5.065,.71+i*.27,-.044,.395,.22,.052);
  b.ball(bronze,-5.065,1.83,-.045,.14,.17,.035,8);
  box(ash,-2.68,2.14,-.04,.23,.26,.07);
  box('#c5b7a5',-2.68,0,-.052,.038,2.16,.038);
  b.lathe(zinc,cx,.015,2.57,[[.13,0],[.12,.045],[.045,.15],[0,.17]],10);
  b.ball(light,cx,2.57,.015,.11,.08,.11,8);
  for (let j=0;j<5;j++) {
    box('stone:#b0b3b8',cx,0,-1.28-j*.29,1.75,.136*(j+1),.29);
    box(ash,cx,.136*(j+1)-.023,-1.135-j*.29,1.77,.024,.044);
  }
  box(ivory,-5.91,0,-1.49,.18,2.12,2.22);
  box(iron,cx,.68,-2.557,1.22,2.24,.08);
  box('#0e0c11',cx,.69,-2.51,1.03,1.99,.022);
  box(zinc,cx-.45,1.6,-2.47,.05,.26,.06);

  // Raised circular emblem with the little geometric mask over the lettering.
  const badge = (u,v) => [3.89+u,2.19+v,-.077];
  for (const [r,y,n] of [[.31,0,32],[.14,-.05,9]]) {
    const pt = i => badge(r*cos(PI*i/n*(r>.2?2:1)),y-r*sin(PI*i/n*(r>.2?2:1)));
    for (let i=0;i<n;i++) bar(bronze,pt(i),pt(i+1),.017);
  }
  for (const s of sides) {
    for (const [u,h,v,k] of [[.14,-.05,.14,.12],[0,.12,.14,.12],[0,.045,.14,.045],[.062,-.026,.14,-.026],
      [0,-.105,.12,-.105],[0,.045,.062,-.026],[.062,-.026,0,-.105],[.07,.12,.07,.19],[0,.19,.07,.19]])
      bar(bronze,badge(u*s,h),badge(v*s,k),.014);
  }
  for (const [h,k] of [[-.19,-.1],[.045,.195]]) bar(bronze,badge(0,h),badge(0,k),.014);
  for (const h of [.65,1.39]) box(bronze,3.89,h,-.091,.4,.022,.058);
  sign(3.89,1.62,-.064,1.18,.34,'عمارت','','transparent','#49382f');
  sign(3.89,1.175,-.064,2.24,.39,'نوفل لوشاتو','','transparent','#49382f');
  sign(3.89,.91,-.064,1.43,.17,'','Nofel Loshato Theater','transparent','#49382f');
  sign(3.89,.75,-.064,.5,.096,'','Since 2016','transparent','#49382f');

  // The white side wings, basement lights, service pipes and the round light above the door.
  for (const s of sides) {
    const x = s<0?-3.12:3.34, a = s<0?-2.6:-.42, d = a+7.88, w = 6-Math.abs(x), h = s<0?4.6:5.31;
    box(ivory,x+s*w/2,0,a-d/2,w,h-.2,d);
    box(ash,x,1.02,a-d/2,.095,.065,d);
    for (const [y,k,t] of [[h-.25,s<0?'#dca650':ash,.06],[h-.19,s<0?zinc:ivory,.2]])
      box(k,x+s*w/2-s*.058,y,a-d/2+.033,w+.084,t,d+.066);
    for (const z of [a-.11,-7.76]) box(ivory,x-s*.052,0,z,.12,h-.26,.19);
    for (const z of s<0?[-6.72]:[-3,-6.32]) {
      for (const [y,t] of [[.16,.78],[1.2,2.09]]) {
        box(ash,x,y,z,.09,t+.1,1);
        box(iron,x-.048*s,y+.06,z,.028,t,.88);
        for (let i=-2;i<=2;i++) box('#393c40',x-.07*s,y+.06,z+i*.15,.03,t,.022);
        box(stone,x-.064*s,y,z,.15,.06,1.03);
      }
    }
  }
  box(ash,-3.06,0,-4.5,.14,2.66,1.16);
  box(iron,-2.98,0,-4.5,.05,2.54,.99);
  for (let j=0;j<6;j++) box('#363337',-2.946,.22+j*.4,-4.5,.025,.026,.97);
  for (const [r,k,x] of [[.46,ash,-3],[.394,iron,-2.97]]) {
    const p = i => [x,3.38+r*sin(i*PI/12),-4.5+r*cos(i*PI/12)];
    for (let i=0;i<12;i++) b.quad(k,p(i),p(i+1),p(23-i),p(24-i));
  }
  box(zinc,-2.956,3.01,-4.5,.017,.75,.03);
  for (const z of [-3.77,-5.23]) box(ash,-3.021,1.01,z,.052,1.76,.05);
  box(ash,-3.021,2.74,-4.5,.052,.05,1.47);
  box(zinc,-3.05,1.53,-5.56,.19,.33,.31);
  // Suspended compressor on the return behind the arch.
  box('metal:#c6c2b9',-5.3,2.92,-2.36,.87,.61,.41);
  b.rod(zinc,[-5.44,3.22,-2.155],[-5.44,3.22,-2.14],.252,.252,15);
  b.rod(ash,[-5.44,3.22,-2.14],[-5.44,3.22,-2.12],.051,.051,9);
  for (let i=0;i<9;i++) box(ash,-5.44,3.005+.054*i,-2.116,.526,.011,.014);
  for (const x of [-5.59,-5.01]) box(zinc,x,2.865,-2.35,.052,.055,.52);
  bar(ash,[-4.87,3.17,-2.3],[-4.68,2.91,-2.6],.034);

  // Rear elevation. Each of the four broad amber lights has two small panes at head and foot.
  for (const s of sides) box(ivory,4.73*s,0,-14.79,2.54,4.17,.42);
  box(ivory,0,0,-14.69,6.92,6.17,.62);
  box(ash,0,6.12,-14.65,7.04,.115,.7);
  box('wood:#3f2925',0,6.235,-14.58,5.51,1.14,.21);
  sign(-1.355,6.8,-14.46,2.63,1.03,'نوفل لوشاتو','','transparent','#fff4ec');
  sign(1.295,6.8,-14.46,2.6,1.03,'عمارت نمایشی','','transparent','#ffb04e');
  const jewels = ['#b42740','#138b60','#aa544a','#df7b2c','#159677','#177580','#bb3534','#e49421'];
  for (const s of sides) {
    const x = s*1.89;
    box(iron,x,0,-14.338,2.36,2.235,.108);
    for (let i=0;i<14;i++) box('metal:#2c2930',x-1.09+i*.168,0,-14.279,.157,2.19,.019);
    box(ash,x,3.35,-14.31,2.33,1.573,.16);
    box(iron,x,3.43,-14.205,2.19,1.42,.09);
    for (let j=0;j<4;j++) {
      const u = x+(j-1.5)*.533;
      box(j%2?light:'glow:#ffd89a',u,3.768,-14.15,.458,.738,.025);
      for (let i=0;i<2;i++) for (const side of sides)
        box('glow:'+jewels[(2*j+i+(side<0?5:0))%8],u+i*.23-.115,4.006+side*.519,-14.15,.211,.263,.025);
      const p = (a,v) => [u+a,4.14+v,-14.132];
      b.quad('#bc814b',p(-.059,0),p(0,.177),p(.059,0),p(0,-.177));
      for (const side of sides) box(bronze,u+side*.225,4.055,-14.119,.04,.16,.046);
    }
    box(ash,x,3.29,-14.272,2.4,.071,.3);
    for (let j=0;j<6;j++) box(zinc,x-1+j*.4,4.886,-14.217,.035,.035,.03);
    box(zinc,2.66*s,6.18,-14.18,.17,.14,.42);
    box('glow:#fffaff',2.66*s,6.19,-13.95,.14,.11,.05);
  }

  // Two long raised beds, with hexagonal lanterns and a row of coloured pots at the foot.
  function lantern(x,y,z) {
    b.lathe(iron,x,z,y,[[.048,0],[.038,.12],[.058,.145],[.05,.17]],6);
    b.lathe(light,x,z,y+.17,[[.048,0],[.105,.195]],6);
    for (let i=0;i<6;i++) {
      const u=cos(i*PI/3),v=sin(i*PI/3);
      b.quad(iron,[x+.04*u,y+.17,z+.04*v],[x+.062*u,y+.17,z+.062*v],
        [x+.118*u,y+.37,z+.118*v],[x+.088*u,y+.37,z+.088*v]);
    }
    b.lathe(iron,x,z,y+.36,[[.126,0],[.13,.027],[.045,.082],[0,.17]],6);
  }
  for (const z of [-5.98,-7.44]) {
    box(zinc,-3.02,1.9,z,.23,.04,.05);
    lantern(-2.919,1.81,z);
  }
  function spray(x,y,z,r,h,n) {
    for (let i=0;i<n;i++) {
      const a=i*2.4+z, l=i/n, w=r*(1-.64*l), u=w*cos(a), v=w*sin(a), t=y+h*l;
      b.quad(pine[i%4],[x,t,z],[x+.78*u-.32*v,t+h*.04,z+.78*v+.32*u],
        [x+u,t+.25*h,z+v],[x+.78*u+.32*v,t+.09*h,z+.78*v-.32*u]);
    }
  }
  for (const s of sides) {
    const x=2.32*s;
    b.floor('stone:#c1b6a7',2.65*s,-5.64,1.3,7.92,0);
    box(ash,x,0,-5.74,.64,.4,7.88);
    box(ivory,x,.38,-5.74,.67,.055,7.92);
    b.floor('#524039',x,-5.74,.535,7.81,.438);
    for (let i=0;i<8;i++) {
      const z=-2.24-.94*i, h=.96+.31*cos(i*7.9+s);
      b.lathe(pine[i%2],x,z,.44,[[.064,0],[.245,.24*h],[.17,.67*h],[.012,h]],6);
      spray(x,.47,z,.36,h*.91,38);
      spray(x-.106*s,.44,z-.421,.215,.31,13);
      if (i%2===0) {
        box(iron,x-.21*s,.43,z-.432,.056,.387,.056);
        lantern(x-.21*s,.81,z-.432);
      }
    }
    const pots=['#109499','#9bb722','#af402e','#cc351f','#3a439b','#dbdbd8','#138998'];
    for (let i=0;i<7;i++) if (s<0 || i%3===0) {
      const u=1.86*s,z=-2.16-i*.881;
      b.lathe(pots[i],u,z,0,[[.077,0],[.112,.144],[.125,.149],[.125,.18],[.088,.18]],7);
      b.disc('#574535',u,z,.158,.096,.096,.013,6);
      spray(u,.17,z,.108,.13+.07*sin(i),12);
    }
  }

  // Box truss spanning the path. Alternating web diagonals on both faces.
  for (const s of sides) {
    const z=-9.5+s*.116;
    for (const y of [2.57,2.79]) box(zinc,0,y,z,4.87,.024,.024);
    for (let i=0;i<14;i++) {
      const x=-2.415+.345*i,y=i%2?2.57:2.79;
      bar(zinc,[x,y,z],[x+.345,5.36-y,z],.012);
      if (s>0) box(zinc,x,y,-9.5,.024,.024,.241);
    }
    for (const end of sides) for (const t of sides) {
      const x=end*2.35+t*.095;
      box(zinc,x,.43,z,.023,2.36,.023);
      for (let j=0;j<6;j++) {
        const u=x+(j%2?-.19*t:0);
        bar(zinc,[u,.46+j*.352,z],[2*end*2.35-u,.812+j*.352,z],.012);
        if (s>0 && j%2===0) box(zinc,x,.46+j*.352,-9.5,.023,.023,.248);
      }
    }
  }
  // Tree branching out over the left side, beside the timber direction boards.
  const fork = [-3.14,4.65,-9.15];
  b.rod('wood:#594434',[-2.48,.41,-9.09],fork,.169,.11,8);
  for (let i=0;i<10;i++) {
    const x=-3.75+.97*cos(2.4*i), y=5.8+1.35*sin(5*i)+i*.1, z=-9.05+1.48*sin(2.4*i);
    b.rod('wood:#644e37',fork,[x,y,z],.082,.031,5);
    b.ball(pine[i%4],x,y,z,1.06,1.045,.985,7);
    spray(x,y-.8,z,1.24,1.45,51);
  }
  box(oak,-2.16,.41,-8.985,.063,2.04,.061);
  for (let i=0;i<4;i++) box(i%2?oak:bronze,-2.17+.12*cos(3*i),1.75+i*.17,-8.943,.63,.123,.032);

  // Café in the side court: timber service hut, glass case, rose counter and low pickets.
  box(oak,4.43,0,-8.76,2.16,2.36,1.7);
  for (let i=0;i<15;i++) box(i%2?oak:'wood:#b67e4e',3.331,.14+i*.145,-8.76,.04,.139,1.71);
  box(ash,4.41,2.36,-8.83,2.38,.1,1.98);
  box('#4b382d',3.29,.89,-8.8,.064,1.15,1.32);
  box(ash,3.2,.856,-8.8,.32,.065,1.43);
  for (let i=0;i<4;i++) b.ball(light,3.256,2.17,-8.2-i*.386,.076,.087,.076,6);
  box('metal:#c74e6a',4.31,0,-11.84,1.44,.925,3.68);
  box('metal:#ef8291',4.3,.921,-11.84,1.5,.073,3.72);
  box(zinc,3.93,.998,-11.92,.55,.067,1.66);
  box('glass:#c5f8ff',3.93,1.065,-11.92,.54,.42,1.64);
  for (const t of sides) box(zinc,3.93,1.065,-11.92+.81*t,.56,.42,.025);
  box(light,3.925,1.45,-11.92,.56,.036,1.69);
  box('#ac2e34',4.83,1,-12.56,.31,.89,.77);
  for (let i=0;i<3;i++) {
    const z=-9.35-i*1.98;
    box(iron,5.76,.54,z,.14,1.42,.98);
    box(i===1?'glow:#ffcb89':light,5.679,.6,z,.028,1.3,.866);
    box(iron,5.752,2.59,z,.113,1.44,.96);
  }
  for (const h of [.21,.51]) {
    box(oak,2.993,h,-11.89,.044,.086,3.83);
    box(oak,4.08,h,-9.972,2.17,.086,.04);
  }
  for (let i=-14;i<25;i++) {
    const x=3+Math.max(0,-i)*.151,z=-10-Math.max(0,i)*.153;
    box(oak,x,0,z,i<0?.102:.056,.664,i<0?.056:.102);
    b.rod(oak,[x,.66,z],[x,.75,z],.062,.003,4);
  }
  b.lathe(zinc,2.83,-9.98,0,[[.124,0],[.124,.51],[.15,.53],[.15,.67],[.079,.72]],9);
  for (const [x,z,r] of [[-4.17,-11.86,1.41],[3.58,-10.835,1.16],[3.37,-13.135,1.12]]) {
    bar(bronze,[x,0,z],[x,2.608,z],.029);
    const pt=(i,d,h)=>[x+r*d*cos(i*PI/4),h,z+r*d*sin(i*PI/4)];
    for (let i=0;i<8;i++) {
      b.quad(i%2?'fabric:#eee8e0':'fabric:#faf8fa',pt(i,.02,2.571),pt(i,1,2.255),pt(i+1,1,2.255),pt(i+1,.02,2.571));
      bar('#977f63',pt(i,0,2.55),pt(i,1,2.245),.012);
    }
  }

  // Paired tripod poster stands in front of the shutters: pearl rosettes and burnt amber.
  for (const [x,z,s] of [[-1.12,-11.75,1],[1.32,-11.23,.85]]) {
    const p=(u,v,d=0)=>[x+s*u,v,z+.152-.171*v+d];
    for (const t of sides) bar(oak,p(.36*t,0),p(.04*t,1.59),.022);
    bar(oak,[x,0,z-.32],p(0,1.575),.026);
    bar(oak,p(0,1.27),p(0,1.78),.037);
    box(oak,x,.438,z+.086,.85*s,.046,.09);
    b.quad(s===1?'#e7e4ea':'#72382e',p(-.415,.486,.03),p(.415,.486,.03),p(.415,1.52,.03),p(-.415,1.52,.03));
    const motif=(u,v,r,k,d) => {
      const pt=i=>p(u+r*cos(i*PI/6),v+r*sin(i*PI/6),d);
      for (let i=0;i<6;i++) b.quad(k,pt(i),pt(i+1),pt(11-i),pt(12-i));
    };
    if (s===1) {
      for (let j=0;j<4;j++) for (const t of sides) {
        motif(t*.319,.63+j*.25,.093,'#b3afbf',.04);
        motif(t*.319,.63+j*.25,.083,'#e2dce4',.043);
      }
      motif(-.064,1.135,.19,'#9b95a9',.046);
      motif(-.064,1.135,.166,'#e8e3ea',.05);
    } else for (let i=0;i<4;i++) motif(0,1.047,.397-i*.079,['#924730','#bb6945','#de9559','#f7be7e'][i],.04+i*.004);
    for (let j=0;j<6;j++) b.quad('#836565',p(-.15,.7+j*.025,.058),p(.166,.7+j*.025,.058),
      p(.166,.71+j*.025,.058),p(-.15,.71+j*.025,.058));
  }
}
