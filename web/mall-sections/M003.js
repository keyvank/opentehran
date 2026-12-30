// Iran Mall, official Jondi Shapour gallery: https://www.iranmall.com/branch/508
export const section = {
  title: 'Jondi Shapour Library · the carpeted gallery',
  fa: 'کتابخانه جندی‌شاپور · تالار اصلی',
  photos: [
    'https://panel.iranmall.com/uploads/2026-04-26-00-16-12.jpg',
    'https://panel.iranmall.com/uploads/2026-04-26-00-16-24.jpg',
    'https://panel.iranmall.com/uploads/2026-04-26-01-07-36.jpg'
  ],
  observed: 'A green star-pattern carpet runs between two tiers of timber galleries. There are bookcases in the returns, statues on the left, three-part crystal sconces, lattice bands and a glowing red and gold roundel above the descending stairs.',
  estimated: 'Five bays of the long hall, looking away from the grand stair. Proportions estimated from the shelves and balusters; spine groups, figures, stained-glass portrait, carpet weave and ceiling tracery simplified.',
  camera: [0, 1.65, 9.6], target: [0, 3.65, 0]
};

export function draw(b, sign) {
  const wood = 'wood:#894128', burl = 'wood:#ac5e36', trim = 'wood:#d08a50', dark = 'wood:#4b251f';
  const recess = 'wood:#2c1b1a', gold = 'metal:#d8a34d', crystal = 'glow:#fff7e2', silver = 'metal:#ded8ce';
  const box = (...args) => b.box(...args), both = [-1, 1], tau = 2 * Math.PI;
  const front = z => (x,y,t) => [x,y,z+t], side = (s,x) => (z,y,t) => [s*(x-t),y,z];
  const flat = (x,z,t) => [x,t,z];
  function panel(P,k,x,y,w,h,t=0) {
    b.quad(k,P(x-w/2,y,t),P(x+w/2,y,t),P(x+w/2,y+h,t),P(x-w/2,y+h,t));
  }
  function band(P,k,x,y,u,v,w,t) {
    const r = w / (2*Math.hypot(u,v)), a = -v*r, c = u*r;
    b.quad(k,P(x-a,y-c,t),P(x+u-a,y+v-c,t),P(x+u+a,y+v+c,t),P(x+a,y+c,t));
  }
  const gem = (P,k,x,y,w,h,t) => b.quad(k,P(x-w,y,t),P(x,y-h,t),P(x+w,y,t),P(x,y+h,t));

  // Marble aisle borders and the stepped, interlaced eight-point repeat.
  box('stone:#e1cfb8',0,-.2,2,16.9,.2,17);
  for (const s of both) {
    box('stone:#c1ab96',s*5.1,-.2,-9.75,6.7,.2,6.5);
    b.floor('stone:#55352c',s*5.8,2,.48,17,.002);
    b.floor('stone:#bea075',s*5.8,2,.31,17,.004);
    b.floor(dark,s*7.2,2,2.38,17,.005);
  }
  const sage = 'fabric:#62764c', blue = 'fabric:#536e75', sand = 'fabric:#d8be92', ivory = 'fabric:#f2dec0';
  [blue,ivory,sand,blue,sage].forEach((k,i) => {
    const d = [0,.08,.14,.37,.45][i];
    b.floor(k,0,2,11.2-2*d,16.95-2*d,.006+i*.002);
  });
  for (const s of both) {
    for (let i=0;i<46;i++) gem(flat,ivory,s*5.35,-6.1+i*.36,.08,.135,.016);
    for (let j=0;j<4;j++) {
      const z = -4+4*j;
      [blue,ivory,sand].forEach((k,i) => {
        band(flat,k,0,z+2,3.15*s,-2,[.43,.33,.23][i],.017+i*.002);
        band(flat,k,0,z-2,3.15*s,2,[.43,.33,.23][i],.017+i*.002);
      });
      [blue,ivory,sand,blue,sage].forEach((k,i) => {
        const r = [2.02,1.96,1.91,1.73,1.68][i];
        gem(flat,k,3.15*s,z,r,r,.024+i*.002);
        panel(flat,k,3.15*s,z-r*.707,r*1.414,r*1.414,.0245+i*.002);
        if (s>0) gem(flat,k,0,z,r*.57,r,.024+i*.002);
      });
    }
  }

  // Lit shelf returns. The low white stripe represents the library labels.
  const spines = ['#e7d6ba','#853b30','#a3936c','#405d79','#412434','#b97a36','#384940','#d8bdae','#dedfdf','#282b42'];
  let seed = 508;
  const rand = () => (seed = seed*16807 % 2147483647) / 2147483647;
  function books(P,x,y,w,n,count) {
    panel(P,recess,x,y-.07,w+.11,.33*n+.1,.008);
    for (let j=0;j<n;j++) {
      const base = y+j*.33, faceOut = n===7 && j===6, m = faceOut ? 4 : count;
      panel(P,burl,x,base-.037,w,.037,.062);
      b.quad(wood,P(x-w/2,base,.01),P(x+w/2,base,.01),P(x+w/2,base,.063),P(x-w/2,base,.063));
      const span = (w-.06)*(.81+.19*rand());
      for (let i=0;i<m;i++) {
        panel(P,spines[Math.floor(rand()*10)],x-w/2+.03+span*(i+.5)/m,base,faceOut ? .16 : span/m-.008,.17+rand()*.106,.037);
      }
      if (!faceOut) panel(P,'#ddd4c6',x+(span-w)/2+.03,base+.029,span,.043,.044);
    }
  }
  function balcony(P,x,y,top) {
    panel(P,wood,x,y,4.2,1.8,.008);
    for (const h of [0,.47,1.24,1.72]) panel(P,trim,x,y+h,4.18,.038,.025);
    for (const a of both) {
      for (const h of [.07,1.31]) {
        panel(P,dark,x+a*.94,y+h,1.81,.34,.018);
        panel(P,burl,x+a*.94,y+h+.035,1.74,.27,.029);
      }
      if (top) panel(P,dark,x+a*.96,y+.7,1.44,.31,.035);
      else for (let j=-5;j<=5;j++) band(P,trim,x+.286*j-.26*a,y+.51,.52*a,.71,.023,.04);
    }
    if (top) gem(P,trim,x,y+.84,.23,.23,.043);
    else for (const u of [-1.25,-.9,-.55,.55,.9,1.25]) gem(P,recess,x+u,y+.865,.072,.077,.049);
    for (let i=-7;i<=7;i++) {
      const u=x+i*.239, h=y+1.79;
      b.quad(burl,P(u-.068,h,.013),P(u+.068,h,.013),P(u+.028,h+.48,.013),P(u-.028,h+.48,.013));
      gem(P,wood,u,h+.15,.08,.12,.021);
      b.quad(burl,P(u-.028,h+.48,.013),P(u+.028,h+.48,.013),P(u+.079,h+.73,.013),P(u-.079,h+.73,.013));
    }
  }
  const labels = [['ادبیات داستانی','Fiction'],['شعر فارسی',''],['کتاب‌های لاتین فلسفه و علوم اجتماعی','Philosophy & Social Sciences (Non-Persian)']];
  for (const s of both) {
    const P = side(s,6), wall = side(s,8.35);
    box(dark,s*8.46,0,0,.22,10.68,21);
    for (const y of [3.4,7.58]) {
      box(dark,s*7.17,y,0,2.34,1.8,21);
      box(burl,s*6,y+2.49,0,.2,.11,21);
      box(burl,s*6,y-.055,0,.27,.1,21);
    }
    for (let j=0;j<5;j++) {
      const z = 4.2*(j-2), p = z-2.1, R = front(p+.37);
      balcony(P,z,3.4,false);
      balcony(P,z,7.58,true);
      box(wood,s*7.28,0,p+.08,2.25,3.4,.58);
      books(R,s*6.94,.26,1.23,7,14);
      panel(R,dark,s*7.95,.16,.71,2.93,.017);
      panel(R,burl,s*7.95,.23,.62,2.79,.027);
      panel(R,wood,s*7.95,.29,.55,2.65,.038);
      if (s<0 && j>=1 && j<=3) sign(-6.94,2.94,p+.407,1.08,.22,...labels[j-1],'#d2a35f','#2b1d17');
      books(wall,z+.12,.29,3.2,7,12);
      books(wall,z+.12,5.36,3.2,6,12);
      for (const d of [-.64,.12,.88]) panel(wall,wood,z+d,.2,.066,7.24,.088);
      b.floor('stone:#e7d8c6',s*7.15,z+.07,2.41,3.69,.008);
      b.floor('stone:#b29883',s*8.19,z+.07,.29,3.65,.01);
      box(wood,s*6.03,0,p,.53,10.23,.42);
      panel(P,dark,p,.12,.31,9.82,.271);
      panel(P,burl,p,.19,.24,9.66,.28);
      for (const h of [0,3.21,5.13,7.42,9.28]) box(dark,s*6.03,h,p,.64,.14,.54);
      for (const d of both) band(P,burl,p,2.98,.49*d,.43,.105,.23);
      for (const y of [3.39,7.57]) {
        b.floor(burl,s*7.14,z,1.82,3.47,y);
        for (const d of both) b.floor(crystal,s*6.32,z+.83*d,.098,.098,y-.008);
      }
      box(gold,s*5.62,2.49,p,.36,.038,.05);
      box(gold,s*5.53,2.41,p,.032,.1,.035);
      box('glow:#e5efff',s*5.53,1.6,p,.24,.8,.325);
      for (const h of [1.57,1.9,2.08,2.39]) box(gold,s*5.53,h,p,.27,.031,.353);
      for (let i=-2;i<=2;i++) panel(P,silver,p+i*.06,1.61,.013,.78,.599);
      if (s>0 && j<4) {
        b.lathe('stone:#efe2d1',5.81,z+.47,0,[[.13,0],[.2,.51],[.17,.54]],8);
        for (let i=0;i<9;i++) {
          const x=5.81+Math.cos(i*2.4)*.26, u=z+.47+Math.sin(i*2.4)*.24;
          b.quad(i%2?'#49642d':'#2e4926',[5.81,.48,z+.47],[x-.06,.72,u],[x,.79+.2*rand(),u],[x+.06,.72,u]);
        }
      }
    }
    // End returns behind the stair opening.
    box(dark,s*6.1,0,-11.76,.22,10.68,2.52);
    box(wood,s*7.24,3.38,-10.61,2.47,7.3,.22);
    for (const y of [3.4,7.58]) {
      box(wood,s*4,y,-11.7,4,1.8,2.4);
      balcony(front(-10.5),s*4,y,y>6);
      box(burl,s*4,y+2.49,-10.5,4,.11,.21);
    }
    for (const y of [.29,5.36]) books(front(-12.9),s*4.23,y,3.37,6,20);
    box(wood,s*1.94,3.21,-10.47,.43,6.95,.49);
    panel(front(-10.21),burl,s*1.94,3.55,.26,5.91);
    for (const h of [3.34,4.02,9.14,9.47]) box(dark,s*1.94,h,-10.46,.51,.08,.56);
  }

  // The three roped-off figures on the left, in grey, gilt and charcoal.
  ['#959294','metal:#c19544','#34404a'].forEach((coat,i) => {
    const x=-6.27,z=4.2*(i-1), stone='stone:#dbc9af', sleeve=i===1 ? '#4a3e34' : coat;
    b.floor('stone:#91715b',x,z,.56,.63,.014);
    for (const d of both) {
      box('#392925',x+.066,.018,z+d*.107,.28,.105,.139);
      b.rod(sleeve,[x,.1,z+d*.107],[x,.52,z+d*.11],.069,.102,6);
      b.rod(sleeve,[x,1.52,z+d*.226],[x+.037,1.092,z+d*.3],.099,.068,7);
      b.rod(i===1 ? coat : stone,[x+.037,1.1,z+d*.3],[x+.11,.86,z+d*.318],.062,.046,6);
      const u=z+d*.64;
      b.lathe(gold,-5.86,u,.009,[[.113,0],[.019,.051],[.019,.641],[.046,.675],[.014,.717]],6);
      for (let j=0;j<3;j++) b.rod('#a1201b',[-5.86,.525+.135*(j/3)**2,z+d*.213*j],[-5.86,.525+.135*((j+1)/3)**2,z+d*.213*(j+1)],.014,.014,4);
    }
    b.lathe(coat,x,z,0,[[.221,.365],[.153,1.085],[.189,1.484],[.099,1.59]],9,1.39);
    if (i<2) b.disc(sleeve,x,z,1.067,.168,.233,.064,8);
    b.lathe(stone,x,z,1.52,[[.076,0],[.14,.136],[.13,.256],[.078,.313]],8);
    b.rod(stone,[x+.09,1.687,z],[x+.183,1.663,z],.05,.021,5);
    b.rod(stone,[x+.084,1.622,z],[x+.156,1.472,z],.093,.052,6);
    b.lathe(i===1 ? gold : stone,x,z,1.748,[[.149,0],[.142,.055],[.048,i===2 ? .286 : .116]],8);
  });

  // Backlit arched pane, with a twelve-petal corona and leaded lower lights.
  box(dark,0,0,-13,12.42,10.66,.2);
  box(wood,0,-2.87,-10.67,4.13,13.51,.35);
  const W=front(-10.48);
  panel(W,dark,0,3.38,3.46,1.81,.008);
  panel(W,burl,0,3.48,3.27,1.62,.017);
  for (const h of [3.83,4.71,5.07]) panel(W,trim,0,h,3.4,.039,.025);
  for (const d of both) for (let i=-5;i<=5;i++) band(W,trim,i*.251-.3*d,3.89,.6*d,.79,.023,.042);
  panel(W,trim,0,5.21,2.67,2.6,.01);
  panel(W,'#181832',0,5.28,2.49,2.53,.022);
  for (let i=-3;i<=3;i++) panel(W,'glow:#577cce',i*.36,5.32,.024,1.78,.036);
  for (let i=-7;i<=7;i++) {
    for (const d of both) band(W,burl,i*.222-.34*d,.14,.68*d,2.99,.034,.022);
  }
  for (let i=0;i<24;i++) {
    const arc = (j,r,t) => W(r*Math.cos(j*tau/24),7.81+r*Math.sin(j*tau/24),t);
    if (i<12) b.quad(trim,arc(i,1.34,.04),arc(i+1,1.34,.04),arc(i+1,1.25,.04),arc(i,1.25,.04));
    b.quad('glow:#cd1635',arc(i,1.25,.04),arc(i+1,1.25,.04),arc(i+1,.97,.04),arc(i,.97,.04));
    b.quad('glow:#422e94',arc(i,.97,.04),arc(i+1,.97,.04),arc(i+1,.57,.04),arc(i,.57,.04));
    if (i%2===0) {
      b.quad('glow:#ffae24',arc(i,.66,.05),arc(i-.83,.94,.05),arc(i,1.17,.05),arc(i+.83,.94,.05));
      b.quad(crystal,arc(i,.57,.04),arc(i+1,.57,.04),arc(i+2,.57,.04),W(0,7.81,.04));
    }
  }
  const ink='#332555';
  for (const u of [-.2,.15]) {
    b.quad(ink,W(u-.18,7.87,.054),W(u-.14,8.18,.054),W(u+.11,8.21,.054),W(u+.23,7.92,.054));
    gem(W,'#f1d6be',u,7.78,.176,.282,.06);
    band(W,ink,u-.09,7.85,.14,.01,.037,.068);
    band(W,ink,u-.08,7.71,.091,-.025,.022,.068);
  }
  band(W,ink,.07,7.29,.34,.31,.095,.067);
  for (const s of both) {
    gem(W,'glow:#cd1635',s*.63,6.67,.46,.39,.052);
    gem(W,'glow:#422e94',s*.89,6.31,.23,.23,.059);
    gem(W,crystal,s*.89,6.31,.056,.075,.062);
    band(W,'glow:#577cce',0,6.42,s*.65,-.67,.058,.056);
    for (const h of [5.52,5.85,6.12]) gem(W,crystal,s*.27,h,.061,.084,.063);
  }

  // Twin descending runs, turned newels and two tiers of upright crystal lights.
  for (let i=0;i<17;i++) {
    box(dark,0,-.16*(i+1),-6.68-.36*i,3.5,.16,.36);
    b.floor(silver,0,-6.84-.36*i,3.48,.032,-.16*i+.003);
  }
  for (const s of both) {
    box(wood,s*2.83,.78,-6.59,2.14,.11,.15);
    box(wood,s*3.86,.78,-8.56,.14,.11,4.04);
    for (let j=0;j<=9;j++) box(burl,s*(1.84+.22*j),0,-6.59,.066,.79,.07);
    for (const x of [.16,1.72]) {
      box(dark,s*x,0,-6.66,.16,.87,.29);
      box(wood,s*x,-2.78,-9.6,.094,2.78,6.2);
      b.rod(crystal,[s*x,.78,-6.61],[s*x,-1.89,-12.59],.033,.033,5);
    }
    const x=3.85*s,z=-6.59;
    b.lathe(wood,x,z,0,[[.185,0],[.133,.73],[.19,.85],[.16,.94]],10);
    b.lathe(silver,x,z,.94,[[.16,0],[.045,.22],[.055,.66],[.24,.78],[.084,1.36]],8);
    for (let i=0;i<14;i++) {
      const r=i<8 ? .43 : .265, h=i<8 ? 1.77 : 2.08, a=tau*(i<8 ? i/8 : i/6);
      const u=x+r*Math.cos(a), v=z+r*Math.sin(a);
      b.rod(silver,[x,h-.15,z],[u,h,v],.024,.034,4);
      b.lathe(crystal,u,v,h-.22,[[.012,0],[.06,.15],[.043,.24],[.084,.34],[.027,.61]],5);
    }
  }

  // Long grid of amber coffers, with bright perimeter spots.
  box(dark,0,10.69,-1.25,16.88,.18,23.5);
  b.floor('glow:#d19356',0,0,11.5,21,10.66);
  for (let i=-4;i<=4;i++) box(dark,i*1.425,10.49,0,.108,.19,21);
  for (let j=0;j<=15;j++) {
    const z=-10.5+j*1.4;
    box(wood,0,10.47,z,11.56,.19,.105);
    for (const s of both) box(crystal,s*5.57,10.4,z,.15,.085,.15);
    if (j<15) for (let i=-4;i<4;i++) for (const s of both) for (const d of both) {
      band(flat,wood,(i+.5)*1.425,z+.7+s*.68,d*.68,-s*.68,.046,10.625);
    }
  }
}
