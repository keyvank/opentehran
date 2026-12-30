// Mirza Shirazi, Sanaei. Balad review_photo-49014 (day), poi_photo-291997
// (crest), -315634/-362790 (same night view); review_photo-80, -79, -77
// (dining room). The different furnishing in poi_photo-362791 isn't used.
const tables = [[1.73,-1.54],[-.56,-1.54],[1.97,-4.13],[-.56,-4.13],[-4.55,-1.6],[-2.63,-1.55,1]];
export const venue = {
  name:'Ararat', fa:'رستوران آرارات',
  photos:['https://balad.ir/p/2C3ovjQNgJ8XBF/gallery'],
  observed:'Balad کافه رستوران آرارات on Mirza Shirazi, Tehran, 5 m from the pin. Three iron arches, right entrance, black canvas shades, pink double-curved head and fork/knife crest below slatted screen. Door medallion and bamboo also visible from the patterned dining room with its cross-braced gallery.',
  estimated:'Scaled from the door and perspective-corrected day view, slightly compressed in width. Entrance widened and held open, sill leveled. Rear depth, stair run, gallery extent and table count inferred; script, tile scrolls and framed pictures simplified.',
  width:12, depth:6.96, entry:4.09, eye:[4.85,7.22,.195], aim:[1.55,0],
  solids:[[-5.91,-3.48,.09,3.48],[5.91,-3.48,.09,3.48],[0,-6.87,6,.09],
    [-1.305,-.3,4.695,.3],[5.385,-.3,.615,.3],[3.34,-1.11,.07,.63],
    [-3.23,-2.14,.095,1.66],[.67,-3.83,.16,.17],[3.18,-5.1,.1,1.7],
    [5.31,-4.19,.51,2.52],[4.67,-3.38,.115,.49],[1.98,-6.45,.84,.33],
    ...tables.map(([x,z,pair])=>[x,z,pair?.42:.81,pair?.8:.68])],
};

const iron='metal:#211f25', edge='metal:#474348', rose='plaster:#e7bfb1', ivory='plaster:#f3eee6',
  milk='plaster:#d1c5ba', oak='wood:#9e5931', honey='wood:#bb7748', lit='glow:#fff1cf';
const {sin,cos,PI,abs}=Math, sides=[-1,1];

export function draw(b,sign) {
  const box=(...a)=>b.box(...a), q=(...a)=>b.quad(...a);
  const bar=(k,a,c,r,t=r)=>b.rod(k,a,c,r,t,4);
  function ring(k,p,r,w,n=28,arc=2*PI) {
    const at=(i,d)=>p(d*cos(i*arc/n),d*sin(i*arc/n));
    for(let i=0;i<n;i++) q(k,at(i,r),at(i+1,r),at(i+1,r-w),at(i,r-w));
  }
  // The repeated serif wordmark follows the cloth slope, valances and curved glazing.
  function word(k,p) {
    for(let i=0;i<6;i++) {
      const v=(x,y)=>p((i+x-3)/6,y);
      const stroke=(x,y,r,X,Y,R=r)=>q(k,v(x-r,y),v(x+r,y),v(X+R,Y),v(X-R,Y));
      const slab=(x,X,y,Y)=>stroke((x+X)/2,y,(X-x)/2,(x+X)/2,Y);
      if(i%2===0) {
        stroke(.16,.06,.062,.5,1,.028); stroke(.78,.06,.12,.51,1,.042);
        slab(.29,.69,.32,.412); slab(.035,.34,0,.078); slab(.57,.98,0,.078);
      } else if(i===5) {
        slab(.39,.61,.07,.96); slab(.05,.95,.89,1); slab(.25,.75,0,.085);
        for(const x of [.1,.9]) slab(x-.055,x+.055,.73,.92);
      } else {
        slab(.17,.37,.075,.94); slab(.04,.51,0,.08); slab(.045,.65,.905,1);
        stroke(.59,.9,.09,.75,.81,.1); slab(.65,.85,.66,.82); stroke(.75,.66,.1,.56,.52,.11);
        slab(.36,.63,.46,.56); stroke(.5,.49,.11,.824,.04,.12); slab(.72,.975,0,.08);
      }
    }
  }
  // Projecting fascia: the bottom recess is much narrower than the upper bow.
  box(rose,0,3.32,-.33,12,1.42,.4);
  for(const s of sides) box(rose,s*4.05,2.96,-.053,3.9,.51,.55);
  const crown=x=>4.69+.91*Math.max(0,1-(x/2.5)**2)+(abs(x)>4.12?.15:0);
  const scoop=x=>3.46+.36*Math.sqrt(Math.max(0,1-(x/1.14)**2));
  const cuts=[-6,-4.121,-4.12,-2.5,-2,-1.5,...Array.from({length:17},(_,i)=>(i-8)*.1425),1.5,2,2.5,4.12,4.121,6];
  for(let i=1;i<cuts.length;i++) {
    const a=cuts[i-1], c=cuts[i], A=crown(a), C=crown(c), l=scoop(a), h=scoop(c);
    for(const z of [.445,-.138]) q(rose,[a,l,z],[c,h,z],[c,C,z],[a,A,z]);
    q(rose,[a,l,.445],[c,h,.445],[c,h,-.138],[a,l,-.138]);
    q(iron,[a,A,.47],[c,C,.47],[c,C,-.15],[a,A,-.15]);
    bar(iron,[a,A,.471],[c,C,.471],.028);
  }
  for(const s of sides) {
    const x=6*s;
    q(rose,[x,3.46,-.138],[x,3.46,.445],[x,4.84,.445],[x,4.84,-.138]);
    for(const d of [.45,.9,2.42,4.15,5.75]) b.disc(lit,s*d,.356,scoop(d)-.014,.042,.042,.015,8);
    for(let j=0;j<20;j++) {
      const a=j*.05, c=a+.05, y=t=>5.61-.23*t+.33*sin(PI*t)*cos(3*PI*t);
      bar(iron,[s*a,y(a),.41],[s*c,y(c),.41],.011);
    }
  }
  for(let j=0;j<23;j++) box('metal:#464651',0,4.72+j*.066,.068,11.94,.034,.058);
  for(let i=-5;i<=5;i++) box(iron,i*1.17,4.7,.015,.054,1.51,.055);
  for(const x of [-4.7,-2.84,-1.47,1.47,2.84,4.7]) for(let i=0;i<7;i++) {
    const a=x+i*.152-.456;
    bar('metal:#babab5',[a,6.14,.101],[a+.08*sin(i*9+x),5.61+.083*sin(4*i-x),.12],.009);
  }
  for(const x of [-4.35,-1.45,1.45,4.35]) {
    box(edge,x,6.21,.145,.215,.062,.43); b.floor(lit,x,.295,.168,.104,6.204);
  }
  // Two rims, swept calligraphic strokes, a fork and a knife at the foot of the plate.
  const logo=(x,y)=>[x,4.96+y,.512];
  ring(iron,logo,.563,.028,48); ring(iron,logo,.497,.056,48);
  for(let i=0;i<16;i++) {
    const a=i/16, c=a+.0625, pt=t=>logo(-.46+.84*t,.023+.22*t+.094*sin(t*PI*2)),
      top=t=>logo(.47*cos(PI-.59*t*4.3),.47*sin(PI-.59*t*4.3));
    q(iron,pt(a),pt(c),top(c),top(a));
  }
  q(iron,logo(-.45,-.145),logo(-.31,-.29),logo(.016,-.20),logo(.067,-.109));
  for(const x of [-.235,-.157]) q(iron,logo(x,-.073),logo(x+.041,-.028),logo(x,-.002),logo(x-.04,-.04));
  for(let i=0;i<3;i++) {
    const x=.06+i*.095;
    q(iron,logo(x-.04,-.27),logo(x+.056,-.201),logo(x+.14,.159-.04*i),logo(x+.085,.086-.04*i));
    q(iron,logo(x-.04,-.27),logo(x+.056,-.201),logo(x+.036,-.263),logo(x-.079,-.292));
  }
  box(iron,0,4.443,.497,.95,.035,.047);
  for(let i=0;i<4;i++) box(iron,-.536,4.4+i*.033,.498,.156,.014,.042);
  box(iron,-.404,4.399,.498,.102,.116,.047);
  q(iron,logo(.285,-.46),logo(.654,-.46),logo(.63,-.501),logo(.31,-.558));
  word(iron,(x,y)=>[1.69*x,3.904+.318*y,.519]);
  fasciaScript(b);

  // White-painted brick piers and cut stone spandrels; inside returns are plastered.
  for(const s of sides) for(const [x,w] of [[2.36,.48],[5.77,.46]]) box('brick:#eee4d5',s*x,0,-.353,w,3.38,.338);
  for(const x of [-4.07,0,4.07]) {
    const mid=!x, r=mid?2.12:1.47, rise=mid?2.39:1.68, spring=mid?.7:1, head=mid?3.4:2.96, door=x>0?.7:x<0?.45:0;
    const arch=(t,z,d=0)=>[x+(r-d)*sin(t),spring+(rise-d)*cos(t),z];
    for(let j=-12;j<12;j++) {
      const t=j*PI/24, u=t+PI/24;
      for(const z of [-.26,-.525]) q(z===-.26?'stone:#d8b48c':milk,arch(t,z),arch(u,z),[arch(u,z)[0],3.39,z],[arch(t,z)[0],3.39,z]);
      q('stone:#bb926f',arch(t,-.26),arch(u,-.26),arch(u,-.525),arch(t,-.525));
      q(iron,arch(t,-.354),arch(u,-.354),arch(u,-.354,.061),arch(t,-.354,.061));
    }
    // Transom cut around the round-headed leaves (no glazing across the walk-through).
    for(const s of sides) {
      const a=Math.asin(door/r);
      for(let j=0;j<12;j++) {
        const p=(i,h)=>{const v=arch(s*(a+(PI/2-a)*i/12),-.398); if(h)v[1]=.158;return v;};
        q('glass:#171627',p(j),p(j+1),p(j+1,1),p(j,1));
      }
      if(door) for(let j=0;j<8;j++) {
        const p=(i,h)=>{const t=i*PI/16,dx=door*sin(t);return [x+s*dx,h?spring+rise*Math.sqrt(1-(dx/r)**2):1.78+.54*cos(t),-.398];};
        q('glass:#171627',p(j),p(j+1),p(j+1,1),p(j,1));
      }
      const inner=mid?1.19:1.18, h=mid?1.26:1.42;
      box(iron,x+s*(r-.024),0,-.38,.05,spring,.067);
      box(iron,x+s*inner,0,-.377,.031,spring,.061);
      box(iron,x+s*(inner+r)/2,spring-.018,-.376,r-inner,.029,.056);
      bar(iron,[x+s*inner*.727,spring+h*.687,-.372],arch(s*.81,-.372),.021);
      if(door) box(iron,x+s*(door+.018),0,-.378,.04,1.8,.082);
      const dx=x+s*(door+r)/2;
      box(iron,dx,0,-.382,r-door,.195,.095);
      for(const y of [.036,.169]) box(edge,dx,y,-.329,r-door,.014,.018);
      for(let j=0;j<(mid?5:2);j++) ring(edge,(u,v)=>[x+s*(door+(r-door)*(j+.5)/(mid?5:2)+u),.104+v,-.324],.047,.015,4);
    }
    ring(iron,(u,v)=>[x+u,spring+v*(mid?1.06:1.2),-.344],1.2,.035,24,PI);
    if(door) ring(iron,(u,v)=>[x+u,1.78+v*.54/door,-.332],door+.04,.05,20,PI);
    else word(edge,(u,v)=>[(1.36+.235*v)*sin(u*1.63),spring+(1.36+.235*v)*cos(u*1.63),-.353]);
    box('stone:#484041',x,-.115,-.25,2*r,.116,.5);
    // Three separately rolled black awnings. The centre roller sits in a taller recess.
    const w=mid?4.18:2.84, ink='#f9f0e2', cloth='fabric:#26242c', y=head-.39;
    box(iron,x,head-.054,-.074,w+.15,.062,.354);
    q(cloth,[x-w/2,head,.085],[x+w/2,head,.085],[x+w/2,y,.8],[x-w/2,y,.8]);
    box(cloth,x,y-.236,.795,w,.238,.024);
    bar(edge,[x-w/2,y-.224,.807],[x+w/2,y-.224,.807],.006);
    word(ink,(u,v)=>[x+u*1.12,y+.109+.188*v,.615-.344*v]);
    word(ink,(u,v)=>[x-w/2+.427+u*.653,y-.182+.128*v,.814]);
  }
  // Embossed iron leaves: the right one pivots into the lobby.
  for(const s of sides) {
    const open=s>0, r=open?.68:.45;
    const p=(u,v,d=0)=>open?[3.368+d,v,-1.053-u*r]:[-4.07+u*r,v,-.366+d];
    const panel=(k,u,v,U,V,d)=>q(k,p(u,v,d),p(U,v,d),p(U,V,d),p(u,V,d));
    panel(iron,-1,0,1,1.78,0);
    if(open) {
      box(iron,3.349,0,-1.053,.035,1.78,1.36);
      ring(edge,(u,v)=>p(u,1.78+.54*v,-.043),.804,.035,16,PI);
      for(const j of sides) panel(edge,j*.769,.317,j*.804,1.78,-.043);
      panel(edge,-.8,.31,.8,.329,-.043);
      for(const d of [.385,.294,.13]) ring(edge,(u,v)=>p(u/r,1+v,-.043),d,.031);
      bar(edge,p(.9,.95,-.072),p(.9,1.23,-.072),.018);
    }
    for(let i=0;i<16;i++) {
      const a=i*PI/16,c=a+PI/16;
      q(iron,p(cos(a),1.78),p(cos(a),1.78+.54*sin(a)),p(cos(c),1.78+.54*sin(c)),p(cos(c),1.78));
    }
    ring(edge,(u,v)=>p(u,1.78+.54*v,.025),.804,.035,16,PI);
    for(const j of sides) panel(edge,j*.769,.317,j*.804,1.78,.025);
    panel(edge,-.8,.31,.8,.329,.025);
    for(const d of [.385,.294,.13]) ring(d===.294?'metal:#101015':edge,(u,v)=>p(u/r,1+v,.033),d,.031);
    for(let i=0;i<12;i++) ring(edge,(u,v)=>p((u+.106*sin(i*PI/6))/r,1+v+.106*cos(i*PI/6),.04),.024,.016,4);
    bar('metal:#c6bdb0',p(.9,.95,.051),p(.9,1.23,.051),.015);
  }
  sign(3.41,1.54,-1.055,.29,.2,'ورود','Enter','#f4f3e8','#282327',PI/2);
  for(const s of sides) for(const post of [true,false]) {
    const x=post?4.07+s*.87:s*2.36, z=post?-.116:-.103, y=post?.987:2.324;
    if(post) b.lathe(edge,x,z,.002,[[.048,0],[.029,.926],[.057,.981]],8);
    else {box(iron,x,2.24,-.154,.083,.237,.07); box(iron,x,2.29,-.106,.037,.04,.125);}
    b.disc(lit,x,z,y,.069,.069,.169,6);
    b.lathe(iron,x,z,y-.056,[[.025,0],[.085,.06],[.071,.063]],6);
    b.lathe(iron,x,z,y+.161,[[.077,0],[.096,.014],[.027,.085],[0,.128]],6);
    for(let i=0;i<6;i++) box(edge,x+.069*cos(i*PI/3),y,z+.069*sin(i*PI/3),.01,.18,.013);
    b.disc(edge,x,z,y+.079,.072,.072,.011,6);
  }
  // Cane screen directly inside the middle window; three clipped shrubs on the sill.
  box(oak,0,.165,-.55,4.18,.076,.24);
  for(let i=-9;i<=9;i++) {
    const x=i*.213, y=2.21-.25*x*x+.096*sin(i*4);
    box('wood:#b08748',x,.239,-.561,.021,y-.239,.023);
    for(let j=0;j<5;j++) {
      const a=y-.22*j, u=.114*cos(7*i+j*2.4);
      q(j%2?'#687b3d':'#354c27',[x,a,-.56],[x+.07,a+.09,-.52],[x+u,a-.066,-.45],[x+u*.44,a-.021,-.51]);
    }
  }
  for(const x of [-1.76,0,1.76]) {
    b.lathe(iron,x,-.16,.003,[[.115,0],[.142,.186],[.156,.194],[.155,.217]],8);
    b.ball('#4a642b',x,.369,-.16,.167,.231,.149,8);
  }
  diningRoom(b);
}

// Hand-shaped strokes in cm to retain the long Persian sweep and the sloping English script.
function fasciaScript(b) {
  function pen(x,y,scale,lean=0) {
    return (offset,path)=>{
      const tip=(i,s)=>{
        const [u,v,w=2]=path[i], a=path[Math.max(0,i-1)], c=path[Math.min(path.length-1,i+1)];
        const dx=c[0]-a[0], dy=c[1]-a[1], r=s*w/Math.hypot(dx,dy);
        return [x+scale*(offset+u+lean*v-r*dy),y+scale*(v+r*dx),.493];
      };
      for(let i=1;i<path.length;i++) b.quad(iron,tip(i-1,-1),tip(i,-1),tip(i,1),tip(i-1,1));
    };
  }
  // رستوران
  const fa=pen(2.84,3.803,.009);
  fa(0,[[192,37,1],[190,23,2.6],[184,15,4],[174,9,.8]]);
  fa(0,[[201,68,1],[189,61,4],[161,43,4],[137,34,5],[115,32,6],[94,36,5],[87,27,3],[82,24,2],[77,27,3],[80,34,3],[85,32,2],[82,21,3],[78,13,4],[67,7,.6]]);
  fa(0,[[66,35,.6],[62,21,3],[56,14,4],[45,10,.6]]);
  fa(0,[[48,50,1],[47,41,3.5],[46,19,3],[44,12,.5]]);
  fa(0,[[35,46,.6],[34,29,3.4],[32,15,4],[25,7,5],[15,4,5],[7,6,5],[3,12,3],[3,20,2],[9,36,1]]);
  for(const [x,y] of [[19,28],[88,54],[98,52]]) fa(0,[[x,y-6,.5],[x,y,5],[x,y+6,.5]]);
  // Restaurant
  const en=pen(-4.627,3.862,.0103,.48);
  en(0,[[2,15],[0,26],[4,36],[14,42],[28,42],[35,37],[34,29],[27,23],[16,21],[25,18],[27,4],[31,0],[39,6,1]]);
  en(0,[[16,38],[10,6,3],[6,1],[1,1,1]]);
  en(36,[[0,8],[9,10],[13,15],[11,19],[5,18],[0,11],[0,4],[4,0],[10,1],[17,9,1]]);
  en(52,[[2,6],[9,19],[8,14],[12,7],[10,1],[3,0],[0,4],[15,5,1]]);
  for(const x of [68,158]) {
    en(x,[[6,31],[3,5],[5,1],[9,1],[14,6,1]]);
    en(x,[[0,21,1],[14,21]]);
  }
  for(const x of [81,126]) {
    en(x,[[11,15],[8,19],[2,15],[0,6],[3,1],[9,3],[13,13]]);
    en(x,[[14,19],[13,2],[16,1],[20,5,1]]);
  }
  en(100,[[0,18],[0,3],[4,0],[10,5],[12,19],[12,2],[15,1],[18,6,1]]);
  en(116,[[0,1],[1,17],[2,12],[8,19],[11,15,1]]);
  en(144,[[0,1],[0,18],[1,10],[6,18],[11,17],[10,3],[13,1],[18,7,1]]);
}

function diningRoom(b) {
  const box=(...a)=>b.box(...a), beam=(a,c,r=.034)=>b.rod(honey,a,c,r,r,4);
  box('tile:#f5ebe0',0,-.14,-3.65,12,.14,6.62);
  box(ivory,0,4.58,-3.61,12,.19,6.7);
  box(milk,0,0,-6.87,12,4.58,.18);
  for(const s of sides) box(milk,s*5.91,0,-3.7,.18,4.58,6.48);
  // L-shaped gallery behind the double-height row of tables.
  box(ivory,-.5,2.23,-5.245,10.64,.302,3.07);
  box(ivory,-4.485,2.23,-2.116,2.67,.302,3.187);
  box(milk,-3.23,0,-2.12,.17,2.23,3.18);
  box(milk,3.18,0,-5.09,.18,4.58,3.38);
  box(ivory,.67,0,-3.88,.315,2.23,.33);
  box(ivory,5.32,2.23,-5.86,1,.302,1.84);
  for(const back of [false,true]) {
    const n=back?7:4, v=(i,h)=>back?[-3.19+i*.894,h,-3.762]:[-3.19,h,-.575-.797*i];
    for(const y of [2.55,3.421]) beam(v(0,y),v(n,y),.045);
    for(let i=0;i<=n;i++) {
      beam(v(i,2.54),v(i,3.43),.041);
      if(i<n) for(const h of [2.572,3.4]) beam(v(i,h),v(i+1,5.972-h));
    }
  }
  for(const x of [-4.56,-2.3,-.25,1.8]) {
    b.disc(lit,x,-3.951,2.203,.067,.067,.024,8);
    box(oak,x,3.218,-4.523,1.13,.061,.803);
    for(const s of sides) box(oak,x+s*.47,2.53,-4.52,.053,.69,.65);
  }
  // Curved head of the entrance alcove and split air conditioner.
  box(milk,3.18,3.38,-1.957,.188,1.2,2.886);
  for(let i=0;i<8;i++) {
    const p=(t,h)=>[3.082,h?3.38:2.67+.71*sin(t*PI/16),-2.85-.55*cos(t*PI/16)];
    b.quad(milk,p(i),p(i+1),p(i+1,1),p(i,1));
  }
  box(ivory,4.537,3.394,-1.954,2.562,.12,2.86);
  box('#eee4d0',3.005,3.64,-1.953,.21,.363,1.36);
  box(edge,2.893,3.671,-1.953,.018,.033,1.225);
  box(edge,3.30,3.34,-1.91,.039,.056,1.83);
  for(const z of [-1.37,-2.51]) b.disc(lit,3.30,z,3.22,.046,.046,.126,8);
  // Three wire shades project into the room from the pier beside the entrance.
  box(iron,2.36,2.253,-.558,.166,.208,.071);
  box(iron,2.36,2.322,-.665,.041,.046,.21);
  box(edge,2.36,2.342,-.75,.39,.027,.039);
  for(const x of [2.171,2.36,2.549]) {
    b.disc(iron,x,-.75,2.353,.031,.031,.088,6);
    b.lathe(lit,x,-.75,2.436,[[.018,0],[.038,.081],[.026,.128],[0,.144]],8);
    b.lathe(edge,x,-.75,2.629,[[.09,0],[.09,.01]],10);
    for(let i=0;i<6;i++) {
      const u=cos(i*PI/3),v=sin(i*PI/3);
      b.rod(iron,[x+.029*u,2.429,-.75+.029*v],[x+.09*u,2.635,-.75+.09*v],.004,.004,3);
    }
  }
  // The stair at the far end of the windows, with white infill below its oak rail.
  for(let i=0;i<14;i++) box(ivory,5.31,0,-1.79-.233*i,.986,(i+1)*2.532/14,.235);
  for(let i=0;i<5;i++) box(oak,4.826,0,-1.72-.792*i,.066,.949+i*.612,.084);
  b.quad(ivory,[4.816,0,-1.725],[4.816,.911,-1.725],[4.816,3.36,-4.89],[4.816,0,-4.89]);
  beam([4.826,.95,-1.69],[4.826,3.401,-4.9],.041);
  for(let i=0;i<4;i++) {
    const z=-3.005-i*.25, y=1.804+i*.085;
    b.disc(ivory,4.67,z,0,.102,.102,i<2?.84:.937,10);
    b.rod('#6d623b',[4.67,.81,z],[4.65,y,z],.017,.009,4);
    for(let j=0;j<16;j++) {
      const h=y-.21*(j%3), a=j*2.4, u=.196*cos(a), v=.204*sin(a);
      b.quad(j%3?'#32572a':'#5b7d39',[4.66,h,z],[4.65+u*.52-v*.28,h+.132,z+v*.49+u*.32],
        [4.65+u,h+.087,z+v],[4.65+u*.52+v*.28,h+.09,z+v*.49-u*.32]);
    }
  }
  // Black upright and screen, under the gallery to the left of the stairs.
  box('wood:#20181b',1.98,0,-6.58,1.55,1.07,.385);
  box('#211f23',1.98,.634,-6.281,1.55,.125,.258);
  box(ivory,1.98,.751,-6.277,1.39,.025,.201);
  for(let i=1;i<52;i++) if(i%7!==3 && i%7!==0) box(iron,1.285+i*.0267,.775,-6.315,.014,.014,.121);
  box('#101117',1.98,1.228,-6.722,1.342,.761,.072);
  furniture(b);
  picturesAndTiles(b);
}

function furniture(b) {
  for(const [x,z,pair] of tables) {
    const d=pair?.795:1.324;
    b.box(honey,x,.745,z,.798,.033,d);
    b.box(oak,x,.66,z,.763,.087,d-.036);
    for(const s of sides) for(const t of sides) b.box(oak,x+s*.35,.004,z+t*(d/2-.048),.052,.66,.054);
    b.box('#752c30',x,.779,z+d*.359,.182,.075,.089);
    b.box('#fffaef',x,.833,z+d*.359,.184,.023,.091);
    b.quad(ivory,[x-.052,.853,z+d*.359],[x+.038,.853,z+d*.359],[x+.031,.903,z+d*.359],[x-.025,.938,z+d*.38]);
    b.lathe(ivory,x-.16,z+d*.359,.779,[[.036,0],[.019,.096],[.008,.099],[0,.113]],7);
    // Narrow uprights grow out of the splayed back legs into a bowed, drop-centre crest.
    for(const s of sides) for(const t of pair?[0]:sides) {
      const p=(u,v,h)=>pair?[x+u,h,z+s*(.544+v)]:[x+s*(.546+v),h,z+t*.305+u];
      const [a,,c]=p(0,0,0);
      b.box(oak,a,.397,c,.413,.046,.412);
      b.box('fabric:#46403d',a,.442,c,.403,.043,.402);
      for(const j of sides) {
        b.rod(oak,p(j*.19,-.17,.003),p(j*.184,-.17,.409),.022,.03,4);
        b.rod(oak,p(j*.205,.233,.003),p(j*.208,.138,.8),.029,.025,4);
      }
      const top=(j,k)=>p(j*.214,.145+.091*(1-j*j),k?.827:.695+.088*abs(j));
      for(let j=-1;j<.97;j+=.4) b.quad(oak,top(j,0),top(j+.4,0),top(j+.4,1),top(j,1));
    }
  }
}

function picturesAndTiles(b) {
  // Four, two and one sepia prints grouped beside the door, then two square white mounts.
  for(const [z,y,n] of [[-1.72,2.797,4],[-1.33,2.708,2],[-.94,2.4,1],[-2.48,2.51,1],[-3.13,2.89,1]]) {
    for(let i=0;i<n;i++) {
      const h=y-i*.307, white=z< -2;
      b.box(white?ivory:iron,5.803,h-.142,z,.035,.28,.339);
      b.box('#a6a198',5.778,h-.113,z,.016,.228,.296);
      b.quad('#58514b',[5.762,h-.099,z-.145],[5.762,h+.05*cos(z+i),z-.145],[5.762,h+.052,z+.141],[5.762,h-.084,z+.141]);
    }
  }
  // Colour studies of the five prints under the gallery return.
  for(const [z,w,h,c] of [[-1.026,.676,1.034,'#deddd3'],[-1.821,.276,.425,'#872d33'],[-2.205,.287,.425,'#386089'],[-2.604,.287,.425,'#ac4340'],[-3.241,.74,1.069,'#2c4574']]) {
    b.box(ivory,-3.124,2.046-h,z,.04,h,w);
    const p=(u,v,d=0)=>[-3.1+d,2.046-h+v*h,z+u*w];
    b.quad(c,p(-.46,.036),p(.46,.036),p(.46,.97),p(-.46,.97));
    b.quad(w>.6?'#c5ad8b':'#242637',p(-.35,.043,.004),p(-.24,.665,.004),p(.17,.305,.004),p(.355,.043,.004));
    b.quad(w>.6?'#f2daba':'#d69d7f',p(-.199,.46,.007),p(-.154,.762,.007),p(.39,.75,.007),p(.26,.35,.007));
    b.quad(z< -3?'#5496bb':'#494444',p(-.319,.423,.01),p(-.199,.911,.01),p(.162,.896,.01),p(.353,.719,.01));
  }
  // Black-on-cream encaustic pattern. A kite between each pair of mirrored curls.
  const ink='#342429';
  for(let i=-11;i<=11;i++) for(let j=0;j<12;j++) {
    const x=i*.504, z=-.751-.505*j;
    if(x>4.9 && z< -1.7) continue;
    for(const a of sides) for(const c of sides) {
      const p=(u,v)=>[x+a*u,.004,z+c*v];
      b.quad(ink,p(0,.157),p(.097,.225),p(.176,.176),p(.093,.2));
      b.quad(ink,p(.157,0),p(.225,.097),p(.176,.176),p(.2,.093));
      b.quad(ink,p(.011,.011),p(.115,.065),p(.176,.176),p(.065,.115));
    }
    b.quad(ink,[x+.197,.004,z+.252],[x+.252,.004,z+.197],[x+.307,.004,z+.252],[x+.252,.004,z+.307]);
    b.floor('#efe6dc',x+.252,z+.252,.036,.036,.007);
  }
}
