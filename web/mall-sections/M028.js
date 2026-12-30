// Kourosh Mall, entertainment.php → Family Jupiter, main banner and games.php.
export const section = {
  title: 'Jupiter play area · flight simulator and 9D pods',
  fa: 'شهربازی ژوپیتر · شبیه‌ساز پرواز و سینمای ۹ بعدی',
  photos: [
    'https://familyjupiter.com/uploads/website/21391_1765871931.jpeg',
    'https://familyjupiter.com/uploads/game/33921_1776688570.jpg',
    'https://familyjupiter.com/uploads/game/33921_1776689470.jpg',
    'https://kouroshmall.com/assets/images/about/A002.jpg'
  ],
  observed: 'Second-floor VR bay: stepped blue-lit helicopter doorways, smoked nose with three chevrons, skids and bellows; NINE D display, egg seats on a round deck, red rope queue, blue column and space murals.',
  estimated: 'Scaled from the seats and queue posts. Shell profiles, concealed supports, second pod angle, wall clearances and ceiling height are approximate. Poster art, mural and coloured light on the floor are simplified.',
  camera: [-3.6, 1.6, 2.55], target: [0, 1.16, 0]
};

export function draw(b, sign) {
  const white = '#ede7f2', lilac = '#c3b9df', black = 'metal:#171629', seat = 'fabric:#191932';
  const steel = 'metal:#a7a5bb', blue = 'glow:#5049ff', ice = 'glow:#98ecff', pink = 'glow:#ff61b8';
  const {sin, cos, PI} = Math, sides = [-1, 1];
  const link = (k, a, c) => a.forEach((v,i) => {
    const j = (i+1)%a.length;
    b.quad(k,v,a[j],c[j],c[i]);
  });
  const tube = (k, p, r, n=7) => {
    for (let i=1; i<p.length; i++) b.rod(k,p[i-1],p[i],r,r,n);
  };
  const oval = (k, p, n=12) => {
    const at = (i,s) => p(cos((i+.5)*PI/n),s*sin((i+.5)*PI/n));
    for (let i=1; i<n; i++) b.quad(k,at(i-1,1),at(i,1),at(i,-1),at(i-1,-1));
  };

  // Polished blue floor, patches of spill and tight shadows below the plinths.
  const X=-1.6, Z=-.54, U=1.83, V=.36;
  b.box('metal:#485178',0,-.13,1.1,11,.13,9);
  for (const [x,z,r,k,l] of [[X,Z,1.03,'#464d86','#464797'],[U,V,1.42,'#514c75','#634970'],[4.46,3.1,.94,'#794365','#943962']]) {
    for (const [c,t,y] of [[k,1.16,.002],[l,1,.004],['#1b1832',.84,.006]])
      oval(c,(u,v)=>[x+r*t*u,y,z+r*t*v],20);
  }
  b.box('plaster:#814363',0,0,-3.46,11,3.98,.12);
  b.box('#141427',0,3.98,1.1,11,.16,9);
  for (let i=-5; i<=5; i+=2) b.box(black,i,3.76,1.1,.18,.22,9);
  for (const z of [-2.7,-.55,1.6,3.75]) {
    b.box(black,0,3.59,z,11,.18,.16);
    b.rod('metal:#393649',[-5.5,3.65,z+.16],[5.5,3.65,z+.16],.042);
  }
  for (let i=-4; i<5; i+=2) {
    b.disc(black,i,-2.7,3.43,.09,.09,.17);
    b.disc('glow:#ffdeaa',i,-2.7,3.422,.07,.07,.009);
  }
  // Painted cloud banks behind the machines; saucer above the lit opening.
  const ink='#251937', sky='#354190';
  for (let i=0; i<23; i++) {
    const x=-5+i*.46, y=2.86+.37*sin(i*.98), r=.47+.12*cos(i*2);
    for (const a of [0,.04]) oval(a?'#bc8086':ink,(u,v)=>[x+(r-a)*u,y+(r-a)*v,-3.39+a]);
  }
  for (let j=0; j<2; j++) for (const a of [0,.036])
    oval(a?'#992d4b':ink,(u,v)=>[-2.2+j*4+(.63-a)*u,3.31-j*.89+(.57-a)*v,-3.34+a]);
  b.box(sky,5.48,2.1,1.1,.14,1.88,9);
  b.box(sky,5.48,0,-1.23,.14,2.1,4.34);
  b.box(sky,5.48,0,4.77,.14,2.1,1.66);
  b.box('glow:#eaa568',6.4,0,2.44,.12,2.8,3.2);
  b.box('#f8c393',5.9,2.04,2.44,1,.08,3);
  b.box('#752838',5.93,0,2.44,.52,.79,2.69);
  b.box('#ef9364',5.93,.79,2.44,.63,.074,2.79);
  for (let i=0; i<3; i++) {
    const z=1.5+i*.83;
    b.box(['#844c90','#b24544','#302753'][i],6.22,1.06,z,.14,.67,.59);
    for (let j=0; j<4; j++) b.box('#ffcca7',6.14,1.13+j*.064,z,.01,.024,.38);
    b.box(i===0?'#279373':'#392749',5.93,.864,z,.28,.21,.46);
  }
  const dot = (k,z,y,w,h,d=0,s=0) => oval(k,(u,v)=>[5.4-d,y+v*h+u*s,z+u*w],20);
  dot(ink,2.1,2.68,1.65,.47,0,-.28); dot('#6351ce',2.1,2.68,1.58,.42,.01,-.28);
  dot('#311959',2.1,2.74,.94,.33,.02,-.14);
  for (const [h,r,d] of [[2.93,.48,.04],[3.46,.32,.07]]) {
    dot(ink,2.1,h,r,r,d); dot('#e58426',2.1,h,r-.036,r-.036,d+.01);
  }
  dot(ink,2.1,3.38,.18,.079,.09); dot('#ffe5bb',2.1,3.4,.15,.035,.1);
  dot('#aa2229',2.1,3.8,.047,.107,.09); dot('#fad1ae',2.27,2.84,.134,.093,.09);
  for (const s of sides) {
    dot(ink,2.1+s*.093,3.56,.025,.054,.09);
    dot(ink,2.1+s*.18,3,.064,.06,.09);
    tube(ink,[[5.32,3.1,2.1+s*.4],[5.32,3.03,2.1+s*.69],[5.32,2.83,2.1+s*.69]],.034);
    dot('#f29934',2.1+s*.69,2.8,.083,.086,.1);
  }
  b.box('#273381',2.24,0,-1.44,.85,3.98,.76);
  b.box(steel,1.814,1.98,-1.1,.033,2,.036);
  b.box('#131339',1.8,2.15,-1.46,.057,1.64,.61);
  for (let i=0; i<4; i++) {
    const y=2.2+i*.125;
    tube(i%2?pink:ice,[[1.758,y,-1.72],[1.758,y+.28,-1.46],[1.758,y,-1.2]],.009,5);
    oval(['#2ddcec','#769bf8','#ec9abf','#bfa9fa'][i],(u,v)=>[1.758,3.21+.21*sin(i*2)+u*.068,-1.68+.147*i+v*.071]);
  }
  tube(steel,[[2.62,3.51,-1.4],[2.62,3.51,-.99],[2.62,2.4,-.99],[2.62,2.4,-1.23]],.039);
  for (let i=0; i<5; i++) b.box('#222778',-4.45+i*1.31,0,-2.85,1.293,.49,.79);
  // The dark hoop and seat silhouetted against the doorway at the edge of the bay.
  b.disc(black,4.46,3.1,.01,.675,.675,.168,32);
  b.disc('glow:#ef2748',4.46,3.1,.178,.654,.654,.031,32);
  b.disc(black,4.46,3.1,.209,.586,.586,.093,32);
  const hoop=[];
  for (let i=0; i<=32; i++) hoop.push([4.46,1.066+.78*cos(i*PI/16),3.1+.78*sin(i*PI/16)]);
  tube(black,hoop,.048,8);
  b.ball(seat,4.46,.931,3.15,.423,.177,.452,14);
  b.ball(black,4.46,1.303,2.81,.423,.538,.217,14);
  for (const s of sides) {
    b.rod(black,[4.46+.47*s,.26,3.1],[4.46+.415*s,1.15,3.1],.066);
    b.rod(black,[4.46+.49*s,1.066,3.1],[4.46,1.066,3.1],.082);
  }

  // Flight simulator. Eight-sided skirt with a bevel and recessed luminous strips.
  const h = (x,y,z) => [X+x,y,Z+z];
  const oct = (r,y) => [[.3,.81],[.57,.6],[.57,-.6],[.3,-.81],[-.3,-.81],[-.57,-.6],[-.57,.6],[-.3,.81]].map(([x,z])=>h(x*r,y,z*r));
  let prev=oct(.94,.018);
  for (const [r,y,k] of [[.98,.08,black],[1,.08,black],[.95,.292,lilac],[.91,.307,white],[.87,.49,'#b4a7cf'],[.01,.49,white]]) {
    const next=oct(r,y); link(k,prev,next); prev=next;
  }
  for (const s of sides) {
    for (const t of sides) {
      const x=X+s*.26, z=Z+t*.37;
      b.disc(black,x,z,.49,.121,.121,.31);
      for (let i=0;i<6;i++) b.disc('metal:#302747',x,z,.5+i*.045,.139,.139,.022,12);
      b.rod(ice,h(.512*s,.393,.104*t),h(.512*s,.393,.46*t),.021);
      b.rod(ice,h(.49*s,.393,.57*t),h(.305*s,.393,.71*t),.02);
      for (const [k,r,dx] of [[black,.097,.56],[blue,.077,.57]]) oval(k,(u,v)=>h(s*dx,.179+v*r,t*.51+u*r));
      tube(black,[h(.35*s,.645,.59*t),h(.35*s,.65,.64*t),h(.35*s,.71,.67*t),h(.35*s,.767,.67*t)],.016);
      b.rod(black,h(.35*s,.645,.396*t),h(.35*s,.855,.26*t),.018);
      b.ball(ice,X+s*.32,.836,Z+t*.51,.049,.038,.049,8);
    }
    b.rod(black,h(.35*s,.645,-.59),h(.35*s,.645,.59),.016);
    b.rod(ice,h(-.21,.39,.727*s),h(.21,.39,.727*s),.021);
  }
  b.box(ice,X,.125,Z+.799,.423,.129,.01);
  b.box('#46376e',X,.135,Z+.807,.403,.109,.01);
  for (const s of sides) for (let i=0; i<3; i++) b.box(ice,X+s*.137,.158+i*.026,Z+.814,.075,.009,.006);
  sign(X,.187,Z+.817,.162,.102,'','VR','transparent','#abffff');
  // Corresponding points on the centreline and on the stepped side aperture (z,y).
  const contour = [
    [.74,-.18,.59,-.18],[.742,-.1,.59,-.1],[.73,.08,.58,.063],[.695,.25,.549,.224],
    [.64,.405,.512,.333],[.585,.486,.466,.395],[.52,.55,.404,.446],[.455,.6,.346,.475],
    [.236,.655,.225,.507],[0,.67,.045,.515],[-.23,.661,-.118,.512],[-.411,.633,-.249,.493],
    [-.545,.584,-.36,.452],[-.65,.5,-.45,.388],[-.72,.361,-.49,.31],[-.755,.19,-.50,.216],
    [-.75,0,-.482,.107],[-.722,-.16,-.416,-.062],[-.68,-.316,-.38,-.16],[-.616,-.43,-.353,-.245],
    [-.535,-.517,-.30,-.28],[-.4,-.578,-.19,-.29],[-.275,-.618,-.066,-.29],[-.14,-.65,0,-.297],
    [.014,-.66,.026,-.34],[.205,-.66,.035,-.412],[.363,-.636,.06,-.465],[.50,-.57,.13,-.49],
    [.623,-.477,.302,-.49],[.69,-.38,.48,-.453],[.72,-.316,.57,-.39],[.73,-.273,.591,-.3]
  ];
  const rib = (x,f) => contour.map(([z,y,a,c],i)=>{
    const round = Math.max(0,Math.abs(x)-.27)*.73;
    const dy = Math.abs(x)>.36 ? 0 : i===0 ? round : i===6 ? -.72*round : 0;
    return h(x,1.47+y+(c-y)*f+dy,z+(a-z)*f);
  });
  const door = (x,r) => contour.map(([,,z,y])=>h(x,1.47+y*r,z*r));
  link(black,door(-.417,.93),door(.417,.93));
  for (const s of sides) {
    let a=rib(0,-.09);
    for (const [x,f] of [[.2,-.05],[.3,0],[.36,.06],[.403,.17],[.45,.345],[.482,.59]]) {
      const c=rib(x*s,f);
      a.forEach((p,i)=>{
        const j=(i+1)%a.length, visor=x<=.36 && i<6;
        b.quad(visor?'metal:#0b0a1a':i>20&&i<29?lilac:white,p,a[j],c[j],c[i]);
      });
      a=c;
    }
    for (const [x,r,k] of [[.5,1.064,white],[.5,1.035,blue],[.495,1,ice],[.489,.97,blue],[.417,.93,black]]) {
      const c=door(x*s,r); link(k,a,c); a=c;
    }
    for (const [y,z,w] of [[1.207,.734,.755],[1.095,.685,.732],[.992,.595,.67]]) {
      const p=[h(0,y-.045,z),h(s*.166,y+.045,w)];
      tube(blue,p,.029); tube(ice,p.map(([x,v,d])=>[x,v,d+.016]),.019);
      b.ball(ice,X+s*.166,y+.045,Z+w+.016,.019,.019,.019,6);
    }
    b.box(black,X+s*.256,1.181,Z+.727,.043,.115,.025);
    b.box(ice,X+s*.256,1.19,Z+.741,.02,.096,.008);
    b.rod(black,h(s*.236,1.1,.287),h(s*.236,1.307,.188),.017);
    b.ball(black,X+s*.236,1.31,Z+.188,.035,.046,.035,8);
  }
  b.box(seat,X,1.177,Z-.155,.617,.13,.36);
  b.box(seat,X,1.26,Z-.305,.58,.476,.089);
  b.box(black,X,.996,Z+.418,.678,.145,.16);
  b.rod(white,h(0,1.58,-.691),h(0,1.58,-1.27),.162,.122,16);
  b.ball(white,X,1.89,Z-.71,.151,.126,.184,16);
  b.rod(lilac,h(-.149,1.58,-1.27),h(.149,1.58,-1.27),.24,.24,24);
  for (const s of sides) {
    oval(black,(u,v)=>h(.15*s,1.58+.24*u,-1.27+.24*v));
    oval(ice,(u,v)=>h(.153*s,1.58+.193*u,-1.27+.193*v));
    b.ball(lilac,X+s*.182,1.58,Z-1.078,.045,.18,.14);
  }
  sign(X-.229,1.59,Z-1.078,.179,.124,'','10','transparent','#141337',-PI/2);
  b.lathe(black,X,Z-.13,2.1,[[.12,0],[.082,.079],[.085,.14],[.14,.161],[.137,.212],[.081,.251],[.002,.263]],20);
  for (let i=0; i<3; i++) {
    const a=2*PI*i/3+.26, rotor = (r,y)=>h(cos(a)*r,y,sin(a)*r-.13);
    b.rod(black,rotor(.08,2.288),rotor(.535,2.288),.026,.041,8);
    b.ball(black,...rotor(.535,2.288),.066,.046,.063,8);
    b.ball(ice,...rotor(.535,2.26),.032,.021,.032,6);
  }

  // Light box with a three-column film list, fitted between the simulators.
  b.box(black,.175,0,-.602,.706,1.862,.276);
  b.box('#222077',.175,.046,-.452,.678,1.795,.037);
  b.box(steel,.175,1.84,-.602,.785,.211,.32);
  b.box(ice,.175,1.862,-.432,.761,.164,.021);
  sign(.175,1.68,-.426,.55,.14,'','NINE D','transparent','#e9ffff');
  sign(.175,1.559,-.426,.612,.06,'','9D VIRTUAL REALITY EXPERIENCE','transparent','#e9ffff');
  sign(.175,.222,-.426,.58,.067,'','EXCLUSIVE COPYRIGHT','transparent','#e9ffff');
  for (let i=0; i<9; i++) {
    const x=-.039+i%3*.214, y=.319+Math.floor(i/3)*.396, k=['#608cd9','#3a7768','#a03b33','#986645'][i%4];
    b.box(ice,x,y,-.426,.21,.391,.015);
    b.box(k,x,y+.01,-.414,.195,.369,.013);
    oval(i%2?ice:'glow:#ffcd63',(u,v)=>[x+.042*u,y+.256+.042*v,-.404],8);
    b.quad('#242c66',[x-.096,y+.01,-.402],[x+.096,y+.01,-.402],[x+.096,y+.21,-.402],[x-.096,y+.083,-.402]);
  }

  // Circular motion base. The two shells face away from one another.
  const yaw=-1.83, turn = (x,y,z)=>[U+x*cos(yaw)+z*sin(yaw),y,V+z*cos(yaw)-x*sin(yaw)];
  b.disc(black,U,V,.014,1.17,1.17,.169,48);
  b.disc(lilac,U,V,.183,1.17,1.17,.028,48);
  b.disc(black,U,V,.211,.974,.974,.371,32);
  b.disc(pink,U,V,.582,.819,.819,.012,32);
  b.disc('#24213d',U,V,.594,.79,.79,.016,32);
  oval(pink,(u,v)=>turn(.117*u,.399+.117*v,.977));
  oval(black,(u,v)=>turn(.099*u,.399+.099*v,.981));
  sign(...turn(0,.399,.986),.115,.067,'','172','#f7daac','#15122a',yaw);
  const half = [[0,0],[.25,.009],[.318,.023],[.35,.056],[.366,.164],[.385,.201],[.426,.217],[.49,.231],[.524,.259],[.531,.323],[.517,.45],[.48,.604],[.422,.741],[.344,.861],[.25,.951],[.136,1.018],[0,1.044]];
  const rim=half.concat(half.slice(1,-1).reverse().map(([x,y])=>[-x,y]));
  for (const s of sides) {
    const [x,,z]=turn(s*.864,0,.511);
    b.disc('#279cce',x,z,.212,.121,.121,.327);
    b.lathe(white,x,z,.528,[[.12,0],[.101,.29],[.075,.363],[.045,.379],[.045,.477],[.111,.565],[.116,.592]],16);
    b.disc(black,x,z,1.12,.126,.126,.055);
    b.disc(white,x,z,1.175,.124,.124,.028);
    tube(steel,[[x,1.15,z],turn(s*.764,1.1,.605),turn(s*.528,.704,.605),turn(s*.23,.68,.605)],.018);
    for (let i=0; i<4; i++) {
      const y=.28+i*.069;
      tube(pink,[turn(s*.354,y,.914),turn(s*.493,y,.847),turn(s*.579,y,.792)],.009,6);
    }
    const p=(a,y,c)=>turn(a*s,y,(.508+c)*s), [cx,,cz]=p(0,0,0);
    b.disc(black,cx,cz,.61,.364,.364,.11,24);
    b.disc(white,cx,cz,.72,.349,.349,.058,24);
    const frame=(r,t)=>rim.map(([a,y])=>p(a*r,1.315+(y-.49)*r*1.13,.478-1.004*t-.451*y*y*(1-t)));
    let edge=frame(.017,1);
    for (const [r,t,k] of [[.33,.968],[.62,.873],[.833,.704],[.98,.50],[1.051,.275],[1.068,.104],[1.044,.03],[1.012,0],[.983,.003,blue],[.966,.009,ice],[.943,.027,blue],[.91,.083,seat],[.87,.23,seat],[.706,.56,seat],[.46,.78,seat],[.01,.9,seat]]) {
      const next=frame(r,t);
      link(k || white,edge,next);
      edge=next;
    }
    b.ball(seat,...p(0,.9,.123),.295,.079,.289,14);
    for (const t of sides) {
      b.ball(seat,...p(.354*t,1.047,.149),.127,.17,.148);
      b.rod(steel,p(.354*t,1.171,.169),p(.354*t,1.296,.169),.016);
      b.ball(black,...p(.354*t,1.294,.169),.03,.04,.03,8);
    }
  }
  // Chrome queue posts and looping red cord.
  const queue=[[-.68,.555],[-.39,1.146],[.803,2.18],[2.28,2.436],[3.78,2.33]];
  queue.forEach(([x,z],i)=>{
    b.disc('#28213b',x,z,.003,.149,.149,.014,22);
    b.lathe(steel,x,z,.015,[[.145,0],[.14,.014],[.062,.044],[.025,.079],[.023,.866],[.042,.887],[.028,.914],[.043,.938],[.041,.992],[.002,1]],16);
    if (!i) return;
    const [a,c]=queue[i-1], cord=[];
    for (let j=0; j<=16; j++) {
      const f=j/16;
      cord.push([a+f*(x-a),.903-1.96*f*(1-f),c+f*(z-c)]);
    }
    tube('fabric:#c31f34',cord,.015);
  });
}
