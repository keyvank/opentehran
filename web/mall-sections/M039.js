// Opal's gallery: https://opalshoppingcenter.com/entertainment/shadipal (3A, unit 317).
export const section = {
  title: 'Shadipal · Palm-tree arcade aisle, level 3A',
  fa: 'راهروی نخل‌های شهربازی شادیپال، طبقهٔ ۳A',
  photos: [
    'https://opalshoppingcenter.com/opal-storage/brands/1fa67b44-b819-411c-ab31-149028214319/pending-images/2-01.webp',
    'https://opalshoppingcenter.com/opal-storage/brands/1fa67b44-b819-411c-ab31-149028214319/pending-images/6-01.webp'
  ],
  observed: 'Red circles mark a grey aisle between green play zones. Ribbed artificial palms rise past a suspended red biplane. A striped candy game, violet arch, saddle ride and domed table lead to an orange awning under the animal-ark mural.',
  estimated: 'Aisle widths and heights are scaled from the game controls. The view stops at the netted enclosure; mural animals, cabinet artwork, ride mechanisms and light spill are simplified. Only legible lettering is retained.',
  camera: [-.58, 1.64, 7.65], target: [-.28, 1.96, 0]
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math, tau = 2*PI, box = b.box.bind(b), q = b.quad.bind(b);
  const dark='metal:#191825', steel='metal:#a7abb7', red='#bb1231', gold='#ffbd24', white='#f6f1e4';
  const light='glow:#fff9dd', blue='glow:#60ecff', pink='glow:#ff4d9d', violet='glow:#b67cff', glass='glass:#bdddf0';
  const back=(u,v,d)=>[u,v,d], side=(u,v,d)=>[-d,v,u], flat=(u,v,d)=>[u,d,v];
  const line=(k,a,c,r=.018)=>b.rod(k,a,c,r,r,6);
  const panel=(k,p,d,x,y,w,h)=>q(k,p(x,y,d),p(x+w,y,d),p(x+w,y+h,d),p(x,y+h,d));
  function oval(k,p,d,x,y,w,h,n=14) {
    const v=i=>p(x+w*cos(tau*i/n),y+h*sin(tau*i/n),d);
    for(let i=1;i<n-1;i+=2) q(k,v(0),v(i),v(i+1),v(i+2));
  }
  // Soft-coloured rubber floor, inlaid dots, pools of reflected arcade light.
  box('concrete:#a7ada9',-1.6,-.16,0,13.8,.16,18);
  b.floor('#a9daa6',2.92,0,4.76,18,.003); b.floor('#aae4b4',-5.2,0,6.6,18,.003);
  for(const [x,z,r] of [[-1.04,4.02,.18],[-.65,3.3,.24],[-1.85,2.77,.41],[-.94,2.18,.45],[-1.26,.98,.25],[-1.32,.08,.2],[-.44,-.7,.45],[-.35,-2.36,.41],[-.73,-3.3,.23],[-.38,-4.26,.23],[-.74,-5.24,.17],[-.6,-6.14,.18]]) oval('#cf5b56',flat,.006,x,z,r,r,28);
  for(const [x,z,w,h,c] of [[1.94,3.42,1.51,1.03,'#e1dd96'],[2,.92,1.51,1.36,'#a6b0bd'],[-2.65,.35,1.23,1.54,'#b4acc7'],[-2,-3.1,1.14,1,'#a8b3a5'],[1.9,-1.7,1.37,1,'#869b89']]) {
    oval(c,flat,.008,x,z,w,h,24); oval('#58605e',flat,.011,x,z,.88*w,.76*h,24); oval('#373442',flat,.013,x,z,.78*w,.67*h,24);
  }
  // Double-height black ceiling and glazed upper gallery.
  box('#13151c',-1.6,7.52,0,13.8,.16,18);
  for(let i=-4;i<=4;i++) box(dark,-1.6,7.31,i*2,13.8,.21,.11);
  for(const x of [-6.6,-3.85,.44,3.14]) for(let z=-7;z<8;z+=2) {
    box(dark,x,7.37,z,.37,.15,.37); box(light,x,7.35,z,.25,.03,.25);
  }
  box('plaster:#77b1cc',-1.6,0,-8.56,13.8,7.52,.46); box('#697c93',-8.38,0,0,.24,7.52,17.4);
  box('#708194',5.14,0,0,.32,7.52,18); box(dark,4.5,2.88,0,1.08,.12,16);
  box(dark,-2,2.88,-8.12,12,.12,.43);
  for(let i=0;i<13;i++) box(i%2?light:blue,4.39,2.86,-7.2+i*1.2,.11,.026,.13);
  // Continuous painted landscape along both faces of the projecting gallery.
  for(const [p,d,len] of [[back,-7.94,12],[side,-4,16]]) {
    panel('#9dd8ed',p,d,-8,2.92,len,2.06); panel('#fff2d6',p,d+.01,-8,3.4,len,.85);
    for(let x=-7;x<len-8;x+=3) {
      for(let j=-1;j<3;j++) oval('#fff9ec',p,d+.02,x+j*.34,4.28,.39,j===0?.39:.24);
      oval('#d85049',p,d+.03,x,4.03,.076,.109); oval(gold,p,d+.04,x,4.03,.025,.11);
      panel('#71452f',p,d+.04,x-.032,3.85,.064,.06);
    }
    ['#bf8052','#629756','#aaca68','#79b05c'].forEach((k,i)=>{
      const ridge=u=>p(u,3.93-.21*i+.12*sin(2.94*u+i)+.074*sin(5.2*u),d+.05+.013*i);
      for(let j=0;j<len*5;j++){const x=j/5-8; q(k,ridge(x),ridge(x+.2),p(x+.2,2.95,d+.05+.013*i),p(x,2.95,d+.05+.013*i));}
    });
    for(const y of [2.91,4.46,4.94,6.07]) panel(y===4.46?'#6798bb':dark,p,d+.11,-8,y,len,.058);
    panel(glass,p,d,-8,5,len,2.5);
    for(let x=-8;x<=len-8;x+=2) {
      panel(dark,p,d+.03,x,4.98,.081,2.54); panel(light,p,d-.26,x+.5,6.99,.32,.053);
    }
  }
  // Animal ark in the high white panel over the counter.
  box('plaster:#f5f2e8',.97,5,-7.91,5.9,2.51,.35);
  const art=(k,x,y,w,h,d=0)=>oval(k,back,-7.71+d*.006,x,y,w,h);
  for(const x of [-.38,2.43]) for(let i=-1;i<=1;i++) art('#c1ddea',x+i*.32,7.12,.39,i?.16:.23);
  art('#479edb',1.06,5.25,2.86,.41); art('#c68548',1.18,5.61,1.32,.63,1);
  panel('#b9784a',back,-7.68,.78,5.9,1.02,.67); q('#367987',[.58,6,-7.67],[1.15,6.66,-7.67],[1.74,6.66,-7.67],[2.12,6,-7.67]);
  panel(gold,back,-7.65,.27,6.04,.12,.64); art(gold,.21,6.69,.22,.14,11); art('#925531',1.3,5.96,.38,.35,12);
  art('#c68548',.071,6.66,.102,.087,12); art(dark,.28,6.74,.024,.041,12); art(steel,2.22,5.69,.062,.17,16);
  for(const [x,y,c] of [[.28,6,white],[.81,5.97,'#f1e581'],[1.3,5.96,gold],[2.09,5.87,steel],[.69,5.54,gold],[1.27,5.45,'#f8eaca'],[1.85,5.37,'#a95b2a']]) {
    for(const s of [-1,1]){art(c,x+s*.185,y+.109,.099,.098,13); art(dark,x+s*.065,y+.033,.026,.041,15);}
    art(c,x,y,.213,.185,14); art('#f9d79c',x,y-.068,.138,.081,15); art(dark,x,y-.04,.038,.024,16);
  }
  // Awning, valance and recessed, backlit shelves.
  box('wood:#9e4b21',-.75,0,-7.95,4.5,2.73,.4); box('#52c9bf',-.75,0,-7.12,4.45,.88,.62);
  box('wood:#ed9949',-.75,.88,-7.12,4.54,.069,.76);
  for(let i=0;i<34;i++) box('#2c9c9b',-2.94+.132*i,.01,-6.804,.013,.87,.018);
  for(let i=0;i<10;i++) for(let j=0;j<4;j++) panel([light,'#f8ae3b','#ca4030',white][(i+j*j)%4],back,-7.739,-2.94+i*.44,.97+.36*j,.403,.316);
  for(let i=0;i<39;i++) box([red,white,gold,'#3aaebb'][i%4],-2.85+.11*i,.97,-7.48,.085,.12+.04*(i%3),.15);
  box(dark,.48,.949,-6.99,.48,.303,.24); box(light,-.75,2.43,-7.04,4.4,.046,.09);
  for(let i=0;i<18;i++) {
    const x=-3+i*.25, c=i%2?'#f49629':'#55c9ce';
    q('#ed8a34',[x,2.88,-7.83],[x+.25,2.88,-7.83],[x+.25,2.53,-6.64],[x,2.53,-6.64]);
    panel(c,back,-6.64,x,2.36,.25,.18); oval(c,back,-6.64,x+.125,2.36,.125,.09,10);
  }
  // Dark fluted tree trunks and two ranks of folded, arched leaves.
  for(const [x,z] of [[-3.62,2.1],[-2.6,-4.72],[-6.97,-4.72],[4.01,5.4]]) {
    oval('#52534b',flat,.012,x,z,.61,.57,24);
    const bark=(i,y)=>[x+(.51-.013*y-(i%2)*.034)*cos(i*tau/44),y,z+(.51-.013*y-(i%2)*.034)*sin(i*tau/44)];
    for(let i=0;i<44;i++) q(i%2?'wood:#49332b':'wood:#66493c',bark(i,0),bark(i+1,0),bark(i+1,5.89),bark(i,5.89));
    for(let i=1;i<5;i++) b.lathe('wood:#563e2f',x,z,1.38*i,[[.5-i*.018,0],[.52-i*.018,.047],[.5-i*.018,.09]],20);
    b.lathe('#175737',x,z,5.72,[[.44,0],[.54,.38],[.46,1.05],[.26,1.8]],16);
    for(let i=0;i<13;i++) {
      const a=i*tau/13, leaf=(u,s)=>{const r=.32+u*(1.72-.37*(i%2)), w=.29*sin(u*PI)*s;
        return [x+r*cos(a)-w*sin(a),6.42+(i%2)*.4+1.96*u-2.43*u*u-.16*Math.abs(w)*3,z+r*sin(a)+w*cos(a)];};
      for(let j=0;j<6;j++) for(const s of [-1,1]) q(s<0?'#126549':'#208952',leaf(j/6,0),leaf(j/6,s),leaf((j+1)/6,s),leaf((j+1)/6,0));
    }
  }
  // Hanging biplane: local span / vertical / nose coordinates.
  const plane=(u,h,v)=>[-1.55+.54*u+.84*v,5.51+h-.25*u+.09*v,-2.27-.84*u+.54*v];
  const wing=(u,v,h)=>plane(u,h,v);
  for(const h of [-.19,.47]) {
    panel(red,wing,h,-1.49,-.09,2.98,.63);
    for(const s of [-1,1]) {
      oval(red,wing,h,s*1.49,.225,.21,.315);
      [white,dark,gold].forEach((c,j)=>oval(c,wing,h-.009*(j+1),s*.98,.225,[.248,.202,.085][j],[.248,.202,.085][j]));
      line(gold,plane(s*1.27,-.19,.22),plane(s*1.27,.47,.22),.031);
    }
  }
  b.rod('#ffe397',plane(0,0,-1.45),plane(0,0,.88),.083,.283,18);
  b.rod(red,plane(0,0,.86),plane(0,0,1.09),.29,.17,18); oval(dark,plane,1.093,0,0,.17,.17);
  oval(red,wing,.02,0,-1.28,.58,.25); oval(red,(u,v,d)=>plane(d,v,u),0,-1.28,.17,.23,.26);
  for(const s of [-1,1]) {
    line(steel,plane(s*.81,.47,.23),plane(s*.81,1.99+s*.2,.23),.009);
    line(gold,plane(s*.28,-.43,.34),plane(0,0,.32),.053);
    b.ball(dark,...plane(s*.28,-.46,.34),.141,.163,.141,8);
    for(let i=0;i<7;i++) line(i%2?dark:gold,plane(s*.064*i,s*.062*i,1.12),plane(s*.064*(i+1),s*.062*(i+1),1.12),.048);
  }
  b.ball(red,...plane(0,0,1.14),.125,.125,.125,8);
  // Netted enclosure and the sloped glass ball cabinet.
  box('#494780',-5.68,0,-2.26,4.73,.97,3.15);
  for(let i=0;i<=52;i++) line(white,[-3.315,.97,-3.85+.061*i],[-4.16,3.36,-3.85+.061*i],.006);
  for(let i=0;i<30;i++) line(white,[-3.315-i*.028,.97+i*.08,-3.85],[-3.315-i*.028,.97+i*.08,-.68],.006);
  box('#3055a8',-5.67,3.33,-2.26,3.16,.33,3.14);
  for(let i=0;i<6;i++) oval(i%2?blue:pink,side,4.07,-3.48+i*.49,3.46,.176,.21);
  for(let i=0;i<=62;i++) line(white,[-7.98+i*.075,.97,-.68],[-7.21+i*.049,3.36,-.68],.006);
  for(let i=0;i<30;i++) line(white,[-7.98+i*.026,.97+i*.08,-.68],[-3.315-i*.028,.97+i*.08,-.68],.006);
  for(const x of [-7.17,-5.64,-4.2]) {
    box('#3055a8',x,.97,-.84,.132,2.49,.12); box(blue,x,1.06,-.77,.066,2.21,.029);
    box(gold,x,3.65,-.84,.26,.28,.27); oval(dark,back,-.697,x,3.79,.084,.084);
  }
  // Low glazed prize case beside the nearer palm.
  box(white,-4.55,.031,3.21,2.25,.148,1.05); box(steel,-4.55,.936,3.21,2.25,.062,1.05);
  box(glass,-4.55,.177,3.21,2.22,.757,1.02);
  for(const x of [-5.64,-3.46]) for(const z of [2.73,3.69]) box(white,x,.17,z,.058,.78,.058);
  for(let i=0;i<24;i++) b.ball([gold,red,'#56abd5','#d979ad'][i%4],-5.45+i%8*.25,.32+.1*(i%3),2.9+Math.floor(i/8)*.29,.138,.176,.134,6);
  box(red,-2.94,.075,.36,1.51,.83,1.45); box(white,-2.91,.123,.36,1.51,.74,1.37);
  for(const s of [-1,1]) {
    const z=.36+s*.65;
    panel(white,back,.36+s*.731,-3.645,.163,1.385,.678);
    panel('#5182ab',back,.36+s*.736,-3.59,.206,1.23,.57);
    panel(white,back,.36+s*.74,-3.57,.23,1.14,.522);
    panel(steel,back,.36+s*.744,-2.83,.256,.388,.396); oval(dark,back,.36+s*.75,-2.51,.49,.024,.024,8);
    line(light,[-2.39,.96,z],[-2.94,1.83,z],.05); line(steel,[-2.94,1.83,z],[-3.64,1.83,z],.041);
    q(glass,[-2.4,.92,z],[-2.94,1.83,z],[-3.64,1.83,z],[-3.64,.92,z]);
    box(red,-2.14,.14,.36+s*.52,.06,.65,.16); box(pink,-2.1,.19,.36+s*.52,.027,.41,.098);
    b.rod(red,[-3.18,1.01,.36+s*.33],[-3.01,1.53,.36+s*.46],.046,.111);
    b.disc(red,-2.22,.36+s*.3,.94,.06,.06,.033,10);
  }
  q(glass,[-2.39,.96,-.29],[-2.39,.96,1.01],[-2.94,1.83,1.01],[-2.94,1.83,-.29]);
  box(blue,-2.94,.907,.36,1.6,.038,1.39); box(dark,-3.32,1.79,.36,.33,.41,1.33);
  box(steel,-2.137,.21,.36,.03,.504,.497); box(dark,-2.11,.48,.36,.053,.155,.091); box(blue,-2.08,.509,.36,.015,.048,.077);
  for(let i=0;i<9;i++) b.ball(i%2?gold:white,-2.64-.24*(i%3),1.01,-.086+.105*i,.062,.062,.062,6);
  for(let j=-2;j<3;j++) oval(j%2?red:blue,side,3.14,.36+j*.207,2,.128,.21-.036*Math.abs(j));
  // Round, multi-station game with a clear hemispherical lid.
  b.lathe(steel,-2,-3.12,.045,[[.52,0],[.59,.098],[.63,.19]],16);
  b.disc(white,-2,-3.12,.18,.7,.7,.56,12); b.disc(red,-2,-3.12,.74,.84,.84,.083,24);
  b.lathe(glass,-2,-3.12,.82,[[.542,0],[.53,.18],[.47,.31],[.34,.44],[.17,.515],[0,.54]],20);
  b.lathe(gold,-2,-3.12,.82,[[.21,0],[.09,.12],[.09,.27],[.28,.3],[0,.46]],16);
  for(let i=0;i<6;i++) {
    const a=i*tau/6, p=(h,r)=>[-2+r*cos(a),h,-3.12+r*sin(a)];
    line(i%2?blue:gold,p(.19,.674),p(.74,.674),.044); b.ball(light,...p(.816,.741),.074,.042,.074,6);
    b.ball(i%2?red:gold,...p(.416,.7),.116,.123,.116,6); line(red,p(.218,.689),p(.235,.689),.09);
  }
  // Foreground confectionery game, striped braces and peppermint hubs.
  box('#9e2039',2.15,.084,3.36,2.46,.77,1.45); box('#e95220',2.13,.85,3.36,2.51,.09,1.49);
  box('#ef172b',2.89,.94,3.36,.56,.91,1.44); box(light,.872,.925,3.36,.036,.027,1.49);
  box(dark,1.07,.938,3.36,.366,.054,1.34); box(gold,.915,.203,3.36,.036,.419,1.32);
  for(const z of [3.04,3.68]) {
    b.disc(steel,1.08,z,.992,.136,.136,.028,16); b.disc(pink,1.08,z,1.02,.101,.101,.041,16);
    box(red,.872,.246,z,.063,.331,.222); box(dark,.822,.393,z,.058,.11,.109);
    box(gold,1.94,.946,z,.91,.022,.038); oval(dark,side,-2.598,z,1.34,.206,.206);
    oval(light,side,-2.594,z,1.34,.169,.169); oval(red,side,-2.59,z,1.34,.145,.145);
  }
  for(let i=0;i<8;i++) b.ball(i%2?white:gold,2.41,.999,2.765+i*.16,.066,.066,.066,6);
  for(const z of [2.62,4.1]) {
    const p=t=>[1.22+t*1.29,.95+t*1.05,z];
    q('glass:#ffd87e',p(0),p(1),[3.17,1.79,z],[3.17,.94,z]);
    for(let j=0;j<15;j++) line([red,white,'#4e86bc',white][j%4],p(j/15),p((j+1)/15),.066);
    line(light,[.94,.68,z],[3.34,.68,z],.025); line(light,[.86,.94,z],[3.34,.94,z],.018); box(gold,2.11,.21,z,2.17,.35,.022);
    for(let i=0;i<5;i++) panel(white,back,z+.015,1.03,.22+.071*i,2.15,.027);
    for(let i=0;i<3;i++) {
      const x=1.41+i*.711; oval(red,back,z+.025,x,.4,.182,.182);
      for(let j=0;j<6;j++){const tip=a=>[x+.17*cos(a),.4+.17*sin(a),z+.033]; q(white,[x,.4,z+.033],tip(j*PI/3),tip(j*PI/3+.26),tip(j*PI/3+.52));}
    }
  }
  box(red,2.62,1.74,3.36,.29,.788,1.62); box(pink,2.46,1.91,3.36,.04,.55,1.58);
  for(let i=0;i<12;i++) box(i%2?white:red,2.44,1.73,2.7+.12*i,.06,.184,.12);
  for(let i=0;i<3;i++) oval(i%2?blue:light,side, -2.54,2.91+i*.45,2.46,.23,i===1?.36:.218);
  sign(2.429,2.15,3.36,1.45,.51,'','CRUSH','transparent','#fff8c0',-PI/2);
  // Purple arch next door, twin rails with luminous inserts over the play bed.
  box(dark,2.13,.066,1,2.58,.89,1.67); box(violet,2.12,.951,1,2.59,.029,1.66);
  box('#3a235e',2.38,.98,1,1.98,.019,1.62); box(dark,3.2,.98,1,.4,1.12,1.66);
  for(const z of [.203,1.797]) {
    const arc=(t,r)=>[2.97-r*cos(t*PI/2),1.01+.64*r*sin(t*PI/2),z];
    for(let i=0;i<16;i++) {
      const a=i/16,c=(i+1)/16;
      q(dark,arc(a,1.56),arc(c,1.56),arc(c,1.75),arc(a,1.75)); line(blue,arc(a,1.704),arc(c,1.704),.017);
      q('glass:#b381e9',arc(a,1.56),arc(c,1.56),arc(c,.018),arc(a,.018));
    }
    line(violet,[1.34,1,z],[3.1,1.96,z],.036);
    for(let j=0;j<5;j++) oval(j%2?pink:blue,back,z+.012,1.64+.27*j,1.08+.145*j,.066,.071,8);
  }
  for(const z of [.47,1.53]) {
    box(violet,.827,.19,z,.037,.614,.098); box('#f23d39',.8,.42,z,.023,.08,.23);
    b.disc(pink,1.067,z,.98,.089,.089,.039,12);
  }
  // Saddled horse behind the games, and the little ship in its red safety corral.
  box(dark,1.86,.03,-1.48,1.98,.15,1); box(gold,1.98,.18,-1.48,.81,.33,.62);
  b.ball(dark,1.36,.98,-1.48,.966,.481,.442); b.rod(dark,[1.93,.93,-1.48],[2.32,1.81,-1.48],.37,.19);
  b.ball(dark,2.52,1.71,-1.48,.37,.18,.2); b.ball('wood:#70402d',1.29,1.352,-1.48,.48,.139,.435);
  b.rod('#ded4b1',[.54,1.21,-1.48],[.284,.57,-1.48],.075,.042);
  for(const s of [-1,1]) {
    const z=-1.48+s*.24;
    b.rod(dark,[.78,.94,z],[.431,.43,z],.201,.115); line(dark,[.431,.43,z],[.99,.26,z],.091);
    b.rod(dark,[2,.87,z],[2.22,.249,z],.14,.077); line(steel,[1.34,1.36,z+s*.2],[1.23,.778,z+s*.21]);
    b.rod(dark,[2.3,1.81,-1.48+s*.109],[2.19,2.08,-1.48+s*.139],.082,.006);
  }
  b.lathe('wood:#9e4930',1.9,-4.85,.329,[[.17,0],[.65,.41],[.86,.97],[.94,1.18]],14,1.49);
  for(const s of [-1,1]) {
    for(const t of [-1,1]) line(gold,[1.9+s*1.21,.06,-4.85+t*1.31],[1.9+s*.89,3.42,-4.85],.067);
    line(dark,[1.9+s*.82,1.42,-4.85],[1.9+s*.89,3.42,-4.85],.025);
  }
  line(gold,[.93,3.42,-4.85],[2.87,3.42,-4.85],.072);
  for(let i=0;i<=10;i++) line(red,[.37+i*.31,.02,-3.17],[.37+i*.31,1.27,-3.17],.026);
  for(const h of [.16,.78,1.24]) line(red,[.37,h,-3.17],[3.47,h,-3.17],.036);
}
