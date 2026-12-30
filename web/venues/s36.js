// The front door cuts across the corner. u and v run along the two shop windows;
// looking up the aisle in 250252 is looking in the direction of increasing v.
const k = Math.SQRT1_2, P = (u,y,v) => [(u-v)*k, y, -(u+v)*k];
const W = 5, D = 5.5, door = -2*k;
const solids = [[-.91,door-.08,.49,.08],[1.12,door-.08,.295,.08],[.919,-.81,.13,.62]];
function block(u,v,w,d) {
  const n = Math.ceil(Math.max(w,d)/.3), a = w>d ? w/n : w, c = w>d ? d : d/n;
  for (let i=0; i<n; i++) {
    const t=i-(n-1)/2, [x,,z]=P(u+(w>d?a*t:0),0,v+(w>d?0:c*t));
    solids.push([x,z,(a+c)*k/2,(a+c)*k/2]);
  }
}
block(.08,3.75,.16,3.5); block(3.5,.08,3,.16);
block(2.5,5.42,5,.16); block(4.92,2.75,.16,5.5);
block(.38,3.76,.46,2.5); block(-.19,3.76,.4,2.5);
block(2.92,3.15,.84,3.26); block(3.24,4.99,1.48,.72);
block(4.53,2.62,.65,4.8); block(.76,5.02,1.17,.65);
block(3.26,.94,.46,.43); block(3.8,1.04,.59,.92);
const stools = [[.61,2.85,-1],[.61,3.43,-1],[.61,4.01,-1],[.61,4.59,-1],
  [2.32,2.77,1],[2.32,3.49,1],[2.32,4.21,1],[-.61,3.13,1],[-.61,3.91,1]];
for (const [u,v] of stools) block(u,v,.38,.38);

export const venue = {
  name: 'Cafe Burger Noon', fa: 'کافه برگر ن',
  photos: ['https://balad.ir/p/5mJU0duViS1Dg5/gallery'], // poi_photo-250254 corner, 250253 threshold, 250252 aisle
  observed: 'Exact Persian name in Sanaei, Tehran, Second East off North Kheradmand, 12 m from the pin. The red door, white stools and drinks cabinets link the three views. Clipped charcoal corner, raised yellow/red ن marks, two lanterns, pavement counter, narrow bar with a till at the end, paired fridges and vintage plaques above.',
  estimated: 'As photographed about six years ago. Window lengths, return angles, kitchen limits, upper floor and heights inferred; opening widened for walking. Small plaque illustrations and labels simplified. English name transliterates the letter ن.',
  width: 8.8, depth: 7.5, entry: .2, eye: [.62,4.1,.044], aim: [0,-1.46], solids,
};

export function draw(b,sign) {
  const ink='metal:#1b1b20', trim='metal:#343439', coal='wood:#313237', black='wood:#201f21',
    steel='metal:#aaa9a1', red='wood:#c83622', white='metal:#f7f5eb', milk='glow:#fff2cd',
    pane='glass:#83999c', brown='wood:#684d42', glass='glass:#b3cccc';
  const box=(...args)=>b.box(...args), quad=(...args)=>b.quad(...args);
  const rod=(m,a,c,r=.012,n=6)=>b.rod(m,a,c,r,r,n);
  function prism(m,f,h) {
    const g=f.map(([x,y,z])=>[x,y+h,z]);
    quad(m,...f); quad(m,...g);
    for(let i=0;i<4;i++){const j=(i+1)%4; quad(m,f[i],f[j],g[j],g[i]);}
  }
  const B=(m,u,y,v,w,h,d)=>prism(m,[P(u-w/2,y,v-d/2),P(u+w/2,y,v-d/2),P(u+w/2,y,v+d/2),P(u-w/2,y,v+d/2)],h);
  const disc=(m,u,y,v,r,h,n=10)=>{const [x,,z]=P(u,y,v); b.disc(m,x,z,y,r,r,h,n);};
  const label=(u,y,v,w,h,s,col)=>{const [x,,z]=P(u,y,v); sign(x,y,z,w,h,'',s,'transparent',col,Math.PI/4);};

  // Worn square sett pavement, then the brown rectangular tiles laid on the shop axes.
  box('stone:#776e67',0,-.116,-1.98,8.8,.108,3.96);
  for(let i=-20;i<20;i++) for(let j=0;j<18;j++){
    const x=(i+.5)*.22, z=-(j+.5)*.22;
    if(z<door && Math.abs(x)<-z-.02) continue;
    b.floor(['stone:#a99c91','stone:#b2a399','stone:#a4978f','stone:#a79c95','stone:#b5aba0'][Math.abs(7*i*i+17*j+i*j+13*i)%5],x,z,.216,.216,.002);
  }
  function cap(m,y,h) {
    prism(m,[P(0,y,2),P(2,y,0),P(2,y,D),P(0,y,D)],h);
    B(m,3.5,y,D/2,3,h,D);
  }
  cap(brown,-.13,.13); cap(ink,3.52,.11);
  for(let i=1;i<20;i++){
    const v=i*.275, u=Math.max(0,2-v);
    quad('#937b68',P(u,.001,v),P(W,.001,v),P(W,.001,v+.005),P(u,.001,v+.005));
    for(let t=(i%2)*.275;t<W;t+=.55) if(t>=u+.275)
      quad('#937b68',P(t,.001,v-.27),P(t+.005,.001,v-.27),P(t+.005,.001,v),P(t,.001,v));
  }
  B(coal,2.5,0,5.42,W,3.52,.16); B('plaster:#242427',4.92,0,2.67,.16,3.52,5.34);
  // Left hatch with a counter on both sides; the other return has a tall fixed light.
  for(const s of [-1,1]){
    const side=(m,t,y,a,w,h,d)=>s<0?B(m,a,y,t,d,h,w):B(m,t,y,a,w,h,d);
    const end=s<0?5.5:5, lo=s<0?2.54:2.16, hi=s<0?4.99:4.59, mid=(lo+hi)/2, len=hi-lo, sill=s<0?.98:.78;
    side(coal,1+lo/2,0,.08,lo-2,2.36,.16); side(coal,(end+hi)/2,0,.08,end-hi,2.36,.16);
    side(coal,mid,0,.08,len,sill,.16); side(ink,mid,2.205,.08,len,.155,.16);
    side(ink,mid,.025,-.027,len+.1,.102,.056);
    for(const t of [lo,hi]) side(ink,t,sill,.074,.061,2.23-sill,.191);
    for(const y of [sill,2.177]) side(trim,mid,y,.074,len,.052,.22);
    if(s>0) {
      side(pane,mid,.828,.087,len-.06,1.35,.012);
      side(ink,mid,.73,-.032,len+.14,.053,.08);
    } else {
      side(black,mid,1,.045,len+.08,.047,.89); side('wood:#957963',mid,1.018,-.405,len+.07,.018,.012);
      for (const v of [2.7,3.8,4.84]) rod(trim,P(-.36,1,v),P(0,.66,v),.018);
    }
    box(coal,s*1.117,0,door-.081,.591,2.36,.162);
    // Scattered patches of worn charcoal paint on the reveals and below the window.
    for(let j=0;j<9;j++) for(let i=0;i<5;i++){
      const t=19*i+7*j+s, x=s*(1.15+.17*Math.cos(j*11+s)+.04*Math.sin(t)), y=.174+.22*j+.055*Math.cos(t*7);
      const patch=[[x-.028,y],[x+.011,y-.029],[x+.036,y+.022],[x-.016,y+.054]];
      const m=i<3?'#292a30':'#3b3c41';
      quad(m,...patch.map(([a,h])=>[a,h,door+.002+.0004*i]));
      if(s>0)quad(m,...patch.map(([a,h])=>P(2.29+.253*j+(a-x),.384+.206*Math.sin(j*13)+(h-y),-.003-.0004*i)));
    }
  }

  // Mitred deep fascia with ten courses and a bright metal drip edge.
  const front=1.32/k, fz=-1.4*k;
  const bands=[[-front,fz,front,fz,1.32,door-.17,-1.32,door-.17],
    [front,fz,5.62*k,-4.38*k,4.84*k,-5.16*k,1.32,door-.17],
    [-6.12*k,-4.88*k,-front,fz,-1.32,door-.17,-5.34*k,-5.66*k]];
  for(const [x,z,r,t,i,j,a,c] of bands){
    prism(ink,[[x,2.36,z],[r,2.36,t],[i,2.36,j],[a,2.36,c]],1.25);
    const len=Math.hypot(r-x,t-z), F=(l,y,d)=>[x+l*(r-x)-d*(t-z)/len,y,z+l*(t-z)+d*(r-x)/len];
    for(let h=0;h<10;h++){
      const y=2.37+.122*h;
      quad(['wood:#393a40','wood:#37383e','wood:#38393f'][h%3],F(0,y,.009),F(1,y,.009),F(1,y+.118,.009),F(0,y+.118,.009));
    }
    prism('metal:#c1bdb2',[F(0,3.591,.04),F(1,3.591,.04),F(1,3.591,-.1),F(0,3.591,-.1)],.038);
    for(const l of [.17,.5,.83]){
      const [x0,,z0]=F(l,0,-.225);
      b.disc(steel,x0,z0,2.349,.06,.06,.012,10); b.disc(milk,x0,z0,2.345,.049,.049,.006,10);
    }
  }
  // Opposed swept strokes of the raised ن, modelled from paired points on the two outlines.
  function noon(x,z,cs,sn) {
    const at=(u,y,d)=>[x+cs*u+sn*d,2.978+y,z-sn*u+cs*d];
    const edge=[[334,279,359,246],[330,237,356,213],[334,192,358,186],[345,151,367,165],
      [363,120,382,147],[387,94,402,133],[415,74,423,123],[445,65,444,118],[473,65,466,118],
      [499,76,487,124],[516,94,499,136],[525,118,503,152],[525,142,503,172],[519,169,498,194],[506,200,491,213],[484,231,483,228]];
    for(const s of [1,-1]){
      const pts=edge.map(t=>t.map((a,i)=>s*.00425*(i%2?181-a:a-445)));
      const face=s>0?'glow:#ffdc09':'glow:#f51b37', rim=s>0?'metal:#bb8006':'metal:#a41121';
      for(let i=1;i<pts.length;i++){
        const [u,h,v,j]=pts[i-1],[a,c,e,f]=pts[i];
        quad(face,at(u,h,.097),at(a,c,.097),at(e,f,.097),at(v,j,.097));
        quad(rim,at(u,h,0),at(a,c,0),at(a,c,.097),at(u,h,.097));
        quad(rim,at(v,j,0),at(e,f,0),at(e,f,.097),at(v,j,.097));
        if(i===1)quad(rim,at(u,h,0),at(v,j,0),at(v,j,.097),at(u,h,.097));
      }
    }
    const dot=[[-.127,-.022],[-.008,.112],[.12,-.022],[-.008,-.15]];
    quad('glow:#fc1937',...dot.map(([u,h])=>at(u,h,.095)));
    dot.forEach(([u,h],i)=>{const [a,c]=dot[(i+1)%4];quad('metal:#a41121',at(u,h,0),at(a,c,0),at(a,c,.095),at(u,h,.095));});
  }
  noon(-.042,fz,1,0); noon(4.13*k,-2.89*k,k,k);

  // Flecked render, dark two-light window and the recessed white balcony over the hatch.
  B('concrete:#c6c1b6',2.94,3.63,3.19,4.12,1.94,4.62);
  B('plaster:#dedace',.22,3.63,4.43,1.32,1.94,2.14);
  B('concrete:#b0aa9f',.22,3.63,2.21,1.32,.08,2.3);
  for(const y of [3.77,4.64]) { B(white,-.4,y,2.24,.037,.036,2.24); B(white,.23,y,1.12,1.29,.036,.037); }
  for(let n=0;n<19;n++) B(white,-.4,3.7,1.12+.119*n,.017,.97,.017);
  for(let n=1;n<11;n++) B(white,-.4+.12*n,3.7,1.12,.017,.97,.017);
  B('metal:#595954',2.83,4.29,.844,2.01,1.21,.08);
  for(const [u,w] of [[2.52,1.25],[3.5,.54]]) B('metal:#4d4840',u,4.36,.793,w,1.06,.023);
  B(trim,2.53,4.97,.768,1.26,.038,.033);

  // Glazed sidelight and the door propped out onto the pavement.
  box('stone:#26242a',.023,0,door-.018,1.72,.035,.28);
  box(red,.02,2.267,door-.035,1.71,.093,.104);
  for(const x of [-.792,-.45,.853])box(red,x,.035,door-.035,.066,2.232,.101);
  box(glass,-.622,.332,door-.038,.288,1.945,.013);
  box(red,-.621,.035,door-.032,.29,.298,.078);
  box('wood:#962619',-.621,.09,door+.01,.215,.185,.021);
  box(red,-.621,.107,door+.022,.183,.151,.02);
  const leaf=(l,y,d)=>[.817+l*.17+d*.9854,y,door+l*.9854-d*.17];
  const L=(m,l,y,d,w,h,t)=>prism(m,[leaf(l-w/2,y,d-t/2),leaf(l+w/2,y,d-t/2),leaf(l+w/2,y,d+t/2),leaf(l-w/2,y,d+t/2)],h);
  for(const l of [.032,1.196])L(red,l,.052,0,.064,2.206,.056);
  L(red,.614,.052,0,1.105,.298,.053); L(red,.614,2.19,0,1.105,.068,.053);
  L(glass,.614,.35,0,1.105,1.84,.01);
  for(const y of [.074,.322,2.18])L('wood:#ed5535',.614,y,-.028,1.11,.018,.02);
  for(const y of [.22,1.06,2.021])b.disc('metal:#eb492f',.823,door+.022,y,.022,.022,.138,8);
  for(const y of [1.01,1.175])rod(steel,leaf(1.19,y,-.032),leaf(1.19,y,-.092),.012);
  rod(red,leaf(1.19,1.01,-.092),leaf(1.19,1.175,-.092),.017);
  rod(steel,leaf(1.11,.104,-.022),leaf(1.076,.005,-.133));
  for(const x of [-1.315,1.286]){
    rod(ink,[x,2.22,door],[x,2.28,door+.207],.026);
    const z=door+.208;
    b.lathe(ink,x,z,2.004,[[.011,0],[.045,.04],[.045,.053]],6);
    b.lathe(milk,x,z,2.047,[[.037,0],[.083,.129]],6);
    b.lathe(ink,x,z,2.163,[[.1,0],[.105,.023],[.025,.072],[.017,.123]],6);
    for(let a=0;a<6;a++){
      const f=r=>[x+r*Math.cos(a*Math.PI/3),2.047+(r-.037)*2.8,z+r*Math.sin(a*Math.PI/3)];
      rod(ink,f(.037),f(.083),.008,4);
    }
  }
  rod('metal:#87785a',[1.083,.145,door+.06],[1.083,2.33,door+.06],.009);
  for(let i=0;i<22;i++){
    const x=1.084+.032*Math.sin(i),y=.26+.094*i,z=door+.065+.023*Math.cos(i),s=i%3?.068:-.06;
    if(i)rod('#52572b',[x,y,z],[1.084+.032*Math.sin(i-1),y-.094,door+.065+.023*Math.cos(i-1)],.006,4);
    quad(i%3?'#617035':'#40582a',[x,y,z],[x+s*.9,y+.012,z+.018],[x+s*1.42,y-.073,z+.026],[x+s*.28,y-.052,z+.034]);
  }

  // White ladder-back stools; reverse the frames at the street hatch.
  function stool(u,v,s,facingWindow=false){
    const A=(i,h,j)=>facingWindow?P(u+j,h,v+i):P(u+s*i,h,v+j);
    for(const i of [-1,1]){
      for(const j of [-1,1])rod(white,A(i*.166,.008,j*.178),A(i*.133,.735,j*.141),.022,4);
      rod(white,A(i*.16,.31,-.162),A(i*.16,.31,.162),.021,4);
      rod(white,A(-.16,.333,i*.162),A(.16,.333,i*.162),.02,4);
      rod(white,A(-.141,.694,i*.145),A(-.21,1.11,i*.16),.024,4);
    }
    for(const h of [.851,.916,.981,1.046]){
      const t=-.141-(h-.694)*.166;
      prism(white,[A(t,h,-.153),A(t+.019,h,-.153),A(t+.019,h,.153),A(t,h,.153)],.042);
    }
    disc(white,u,.703,v,.183,.022,14); disc('fabric:#221f21',u,.725,v,.201,.054,16);
    disc('#4b4746',u,.778,v,.192,.005,16);
    for(let i=0;i<14;i++){
      const a=i*Math.PI/7, R=(f,y)=>A(.202*Math.cos(f),y,.202*Math.sin(f));
      quad(steel,R(a,.738),R(a+.055,.738),R(a+.055,.749),R(a,.749));
    }
  }
  stools.forEach(([u,v,s])=>stool(u,v,s)); stool(3.26,.94,1,true);

  // Rear panelling, pipes and the low two-door cabinet under the split unit.
  for(let i=0;i<8;i++){
    const u=.29+i*.294;
    for(const y of [.108,.697]){
      B('wood:#464648',u,y,5.324,.282,.573,.028);
      B(coal,u,y+.029,5.306,.228,.515,.018);
    }
  }
  for(const y of [.04,1.282]) B(trim,1.36,y,5.298,2.4,.061,.079);
  B(trim,1.78,1.773,5.23,1.23,.271,.191);
  for(let i=0;i<8;i++)B(ink,1.78,1.844+.019*i,5.119,1.154,.013,.041);
  rod(ink,P(.4,0,5.187),P(.4,2.14,5.187),.061);
  for(const y of [.86,1.21,1.9])disc(trim,.4,y,5.187,.072,.036);
  rod(ink,P(.4,1.968,5.187),P(1.194,1.968,5.187),.024);
  rod(ink,P(.903,2.112,5.179),P(1.592,.146,5.179));
  B(black,.81,.022,5.013,1.07,.68,.536); B(ink,.81,.702,5.012,1.11,.04,.57);
  for(const u of [.535,1.086]){
    B(coal,u,.041,4.724,.533,.64,.035);
    const x=u<.8?.732:.89;
    for(const s of [-1,1])for(const a of [-1,1])rod(steel,P(x+s*.03,.618,4.694),P(x,.618+.03*a,4.694),.008,4);
  }
  const lathe=(m,u,y,v,p,n=10)=>{const [x,,z]=P(u,y,v); b.lathe(m,x,z,y,p,n);};
  lathe(trim,2.097,.003,4.979,[[.098,0],[.134,.319],[.141,.329],[.131,.34],[.123,.323],[.097,.14]]);
  for(const [u,y,v,mat] of [[.652,.742,4.958,'#c7bca9'],[1.13,.742,5.031,'metal:#8f6645'],[2.767,1.077,4.18,'metal:#6c4a36']]){
    lathe(mat,u,y,v,[[.065,0],[.1,.052],[.096,.119],[.051,.15],[.066,.18]]);
    for(let j=0;j<4;j++){
      const [x,,z]=P(u+.026*Math.cos(j*2.7),y,v+.036*Math.sin(j*2.7));
      b.ball(u>2?'#576c36':'#f3ead5',x,y+.193+j*.009,z,.033,.031,.047,5);
    }
  }

  // Red and silver coolers including the yellow grid in front of the second display.
  const bottle=(u,y,v,m)=>{
    lathe(m,u,y,v,[[.041,0],[.041,.121],[.022,.146],[.022,.21]],6);
    disc('#ddd2b1',u,y+.058,v,.042,.049,6); disc(steel,u,y+.208,v,.023,.013,6);
  };
  for(const [u,col] of [[2.87,'metal:#c2211c'],[3.61,'metal:#b0aaa3']]){
    const coke=u<3, m=coke?'#cb201c':'#edb626';
    B(col,u,0,5.089,.723,2.066,.484);
    B(coke?'glow:#f7dcb6':'#b0a995',u,.15,4.838,.625,1.618,.021);
    for(const x of [u-.33,u+.33]){
      B(col,x,.073,4.716,.069,1.7,.3); B(milk,x,.231,4.606,.014,1.464,.018);
    }
    B(col,u,.004,4.7,.723,.184,.302);
    for(let n=0;n<5;n++){
      const y=.215+n*.295;
      B(steel,u,y,4.72,.628,.016,.215);
      for(let j=0;j<5;j++)bottle(u-.222+j*.111,y+.018,4.688,['#a82f23','#c7aa56','#447253','#3f2925','#94a4ae'][(n*3+j)%5]);
    }
    B(glass,u,.199,4.593,.606,1.581,.01);
    B(coke?'glow:#c3221d':'glow:#ce4936',u,1.768,4.68,.721,.284,.31);
    if(coke)label(u,1.91,4.516,.574,.17,'Coca-Cola','#fff5e0');
    else {
      for(const x of [-.282,-.095,.095,.282]) B(m,u+x,.197,4.563,.032,1.5,.034);
      for(let i=0;i<=6;i++) B(m,u,.193+i*.246,4.562,.598,.034,.036);
      label(u+.08,1.908,4.516,.414,.157,'pepsi','#f8f2d5');
      for(let i=-6;i<6;i++) {
        const x=i*.016, h=Math.sqrt(.0093-(x+.008)**2);
        for(const s of [-1,1])B(s<0?'#19468c':'#ffeada',u-.217+x,1.911+(s<0?-h:0),4.518,.016,h,.024);
      }
    }
    B(steel,u-.287,.875,4.53,.022,.347,.047);
  }

  // Counter, terminal and tower trolley. The high customer bar stops at the near POS shelf.
  B(ink,2.957,.038,3.214,.734,1,2.701); B('wood:#302b29',2.92,1.01,3.202,.86,.067,2.719);
  B(trim,2.92,.018,1.844,.846,1.04,.052); B(trim,2.92,1,1.646,.856,.05,.402);
  rod(trim,P(2.516,.811,1.813),P(2.516,.996,1.47));
  B(ink,2.91,1.048,1.719,.291,.026,.13); B(ink,2.91,1.062,1.737,.094,.16,.047);
  const [mx,,mz]=P(2.91,0,1.739);
  box(ink,mx,1.151,mz,.542,.34,.059);
  box('glow:#d3ded7',mx,1.18,mz+.03,.497,.286,.008);
  for(let j=0;j<3;j++){
    const hill=i=>1.381-.055*j+.023*Math.sin(i*.27+j)+.013*Math.cos(i*j+2)+.012*Math.sin(13*i);
    const pt=(i,h)=>[mx-.248+i*.0155,h,mz+.036+j*.002];
    for(let i=0;i<32;i++)quad(['#a8bda7','#78a282','#608573'][j],pt(i,1.181),pt(i+1,1.181),pt(i+1,hill(i+1)),pt(i,hill(i)));
  }
  for(let j=0;j<7;j++)box(white,mx-.235,1.23+j*.034,mz+.045,.014,.013,.003);
  B(ink,2.923,1.051,1.558,.42,.017,.127);
  for(let i=0;i<4;i++)for(let j=0;j<13;j++)B(trim,2.739+j*.03,1.068,1.514+.027*i,.025,.006,.02);
  B(ink,2.83,.112,1.637,.241,.455,.323); B(white,2.83,.086,1.634,.256,.024,.338);
  for(const y of [.435,.485,.515]) B(trim,2.83,y,1.469,.195,.015,.022);
  B('glow:#3f85ff',2.84,.184,1.463,.029,.012,.014);
  for(const u of [2.717,2.944]) rod(white,P(u,.017,1.507),P(u,.15,1.507),.016);
  for(let i=0;i<6;i++)rod(i%2?white:'#e5b866',P(2.98,1.137,3.831),P(2.92+.023*i,1.347,3.83),.007,4);
  disc('wood:#b98d62',2.98,1.077,3.831,.066,.136);
  B(black,2.947,1.077,3.609,.213,.093,.149);
  B(white,2.947,1.16,3.609,.121,.055,.038);

  // Rear cup shelves, espresso rig, stainless pass and suspended inverted glasses.
  B(black,4.531,0,2.689,.61,1.005,4.526); B(steel,4.53,1.005,2.681,.64,.026,4.55);
  B(steel,4.519,1.031,3.176,.497,.402,.81); B(ink,4.245,1.145,3.176,.048,.193,.771);
  for(const v of [3.019,3.316]){
    B(steel,4.157,1.282,v,.179,.069,.118);
    rod(ink,P(4.09,1.302,v),P(3.972,1.302,v-.068),.021);
  }
  for(const h of [1.451,1.848]){
    B(black,4.451,h,5.063,.834,.053,.417); B(black,4.59,h,3.551,.427,.054,2.592);
    for(let i=0;i<19;i++){
      const u=i<6?4.1+.129*i:4.485,v=i<6?4.948:2.555+.172*(i-6);
      lathe(i<6||h<1.6?white:glass,u,h+.054,v,[[.039,0],[.055,.087],[.055,.098],[.048,.098],[.047,.062]],7);
      if(i<6)rod(white,P(u+.04,h+.131,v),P(u+.074,h+.085,v),.011,5);
    }
  }
  B(steel,3.8,0,1.023,.565,1.03,.82); B(glass,3.8,1.03,1.023,.55,.725,.784);
  for(const u of [3.521,4.079])for(const v of [.643,1.403])B(steel,u,1.022,v,.023,.748,.023);
  B(steel,3.8,1.757,1.023,.591,.041,.849);
  for(const s of [-1,1]){
    quad(steel,P(3.8+s*.29,1.798,.6),P(3.8+s*.15,1.943,.739),P(3.8+s*.15,1.943,1.307),P(3.8+s*.29,1.798,1.446));
    quad(steel,P(3.51,1.798,1.023+s*.423),P(3.65,1.943,1.023+s*.284),P(3.95,1.943,1.023+s*.284),P(4.09,1.798,1.023+s*.423));
  }
  B(steel,3.8,1.943,1.023,.317,.06,.579);
  B(steel,3.853,2.056,4.338,1.093,.028,.377);
  for(let i=0;i<7;i++)lathe(glass,3.408+i*.143,1.866,4.214,[[.057,0],[.054,.046],[.009,.095],[.009,.173],[.038,.184],[.041,.19]],8);
  for(const [u,v] of [[1.95,3.676],[3.58,2.931]]){
    const [x,,z]=P(u,0,v);
    rod(ink,[x,2.841,z],[x,3.528,z],.007);
    disc(steel,u,2.842,v,.046,.054); b.ball('glow:#fff6da',x,2.746,z,.133,.149,.133,14);
  }

  // The wide, low boxed beam is a collage of individual tin plates, not one sign.
  B(black,2.274,2.1,4.883,4.22,1.42,.911);
  for(let i=0;i<8;i++) B(coal,2.274,2.12+.175*i,4.421,4.22,.171,.021);
  const buff='#f3dfb2', rust='#ad4423', sky='#438d9d', sun='#e9bb48', soot='#272122';
  const print=(c,u,y,w,h,t=0)=>quad(c,P(u-w/2,y-h/2,4.387-t),P(u+w/2,y-h/2,4.387-t),P(u+w/2,y+h/2,4.387-t),P(u-w/2,y+h/2,4.387-t));
  const line=(c,u,y,a,h,r=.008)=>rod(c,P(u,y,4.375),P(a,h,4.375),r,5);
  function coin(c,u,y,r,t=.012) {
    for(let i=0;i<6;i++) {
      const p=a=>P(u+r*Math.cos((i*2+a)*Math.PI/6),y+r*Math.sin((i*2+a)*Math.PI/6),4.387-t);
      quad(c,p(0),p(1),p(2),P(u,y,4.387-t));
    }
  }
  for(const [u,y,w,h,m] of [
    [.333,3.25,.285,.417,soot],[.333,2.66,.221,.364,'#e78e45'],[.702,3.042,.415,.268,buff],[.638,2.52,.265,.426,'#233237'],
    [1.067,3.34,.411,.2,soot],[1.113,2.981,.271,.42,'#60805a'],[1.077,2.546,.418,.259,rust],[1.077,2.258,.413,.18,soot],
    [1.534,3.078,.368,.419,'#4e3034'],[1.534,2.48,.265,.437,buff],[1.994,3.34,.399,.234,buff],[1.996,2.977,.392,.402,'#efca43'],
    [1.996,2.602,.392,.232,soot],[1.996,2.294,.392,.208,trim],[2.46,3.306,.374,.256,'#776257'],[2.46,2.917,.383,.411,'#946549'],
    [2.46,2.493,.39,.272,'#b3c2c2'],[3.033,3.179,.413,.353,soot],[3.033,2.562,.265,.368,'#ae452b'],
    [3.538,3.308,.264,.337,sky],[3.614,2.946,.375,.327,'#d7c6af'],[3.614,2.52,.282,.408,'#d07832'],[4.051,2.314,.316,.232,sky],
  ]){
    B(m,u,y-h/2,4.4,w,h,.018);
    for(const a of [-1,1]) for(const s of [-1,1])print(steel,u+(w/2-.014)*a,y+(h/2-.014)*s,.011,.011);
  }
  label(.333,3.264,4.366,.247,.152,'JAZZ','#f3dfb2');
  label(.702,2.967,4.366,.386,.073,'MOTORCYCLE',soot);
  label(.632,2.636,4.366,.179,.08,'BBQ',buff);
  for(const s of [-1,1]){
    line(soot,.332,2.496,.322,2.754); line(soot,.322,2.75,.322+s*.087,2.694);
    line(soot,.322,2.75,.322+s*.053,2.816); line(buff,.633+s*.063,2.557,.633-s*.063,2.427);
  }
  for(let i=0;i<5;i++){
    const u=.566+i*.052,h=.029+i*.014;
    line(soot,u,3.022,u+.012,3.022+h,.009); coin(soot,u+.015,3.033+h,.014);
    print('#c9c4ba',1.872+i*.062,2.293,.045,.112); coin(ink,1.872+i*.062,2.306,.02);
    print(buff,.936+i*.07,2.277,.018,.062); print(buff,1.081,3.308+.022*i,.272-.017*i,.01);
    print(buff,1.078,2.451+.044*i,.39,.011); print(i%2?rust:buff,3.95+i*.051,2.316,.035,.192);
  }
  print(buff,1.067,2.983,.146,.402);
  for(let i=0;i<8;i++)print('#775244',1.06,2.851+.033*i,.087+.021*Math.sin(i),.01,.006);
  coin(soot,1.075,2.608,.022); line(soot,1.075,2.61,1.075,2.469);
  line(soot,1.039,2.564,1.111,2.564);
  for(const s of [-1,1])line(soot,1.075,2.469,1.075+s*.087,2.522);
  print(rust,1.535,2.487,.052,.151);print(rust,1.535,2.581,.025,.052);
  for(const y of [2.57,2.618,2.666]) print(buff,1.996,y,.262,.015);
  print(rust,1.994,3.271,.391,.046);
  // Motorcycle wheels, yellow compact, London bus, Route 66 shield and line of vans.
  for(const [u,y] of [[1.538,3.083],[3.033,3.166]]){
    for(const s of [-1,1]){
      coin(soot,u+s*.099,y-.058,.057); coin(steel,u+s*.099,y-.058,.038,.015);
      coin(soot,u+s*.099,y-.058,.023,.019);
      line(rust,u+s*.099,y-.058,u,y+.012,.014);
    }
    line(steel,u+.053,y+.069,u+.103,y-.061,.011);
    line(steel,u+.053,y+.069,u+.013,y+.089);
    coin(rust,u+.014,y+.026,.036,.021); coin(buff,u+.103,y+.034,.017,.024);
    print(steel,u-.06,y-.017,.086,.02,.02);
  }
  for(const [u,y,c] of [[1.99,2.968,'#fff37b'],[2.46,3.311,'#e0422b']]){
    print(c,u,y,.278,.081); print(c,u+.021,y+.056,.168,.069);
    for(const s of [-1,1]){
      coin(soot,u+s*.092,y-.043,.041); coin(steel,u+s*.092,y-.043,.021,.017);
      print('#62594f',u+.018+s*.04,y+.067,.07,.031,.007);
    }
    if(u===2.46)print(buff,u,3.349,.25,.014,.01);
  }
  coin(soot,2.46,2.89,.129); print(soot,2.46,2.936,.222,.132);
  label(2.46,2.864,4.364,.177,.147,'66','#dd864b');
  for(let i=0;i<4;i++){const u=2.322+i*.092;print(buff,u,2.507,.083,.086); print([rust,sky,'#598357',rust][i],u,2.464,.083,.051,.003); print(ink,u,2.527,.062,.025,.003);}
  coin('#712a1f',3.03,2.547,.084); coin(sun,3.605,2.55,.09);
  coin(rust,3.538,3.244,.059); line(white,3.54,3.247,3.563,3.432,.014);
  for(const s of [-1,1])line(soot,3.618,3.086,3.629+s*.091,2.814,.012);
  line(soot,3.557,2.897,3.694,2.897);
  rod(steel,P(4.227,2.414,4.404),P(4.424,2.405,4.062));
  rod(steel,P(4.424,2.405,4.062),P(4.381,2.219,3.852));
  disc(milk,4.381,2.196,3.852,.044,.035,8);
}
