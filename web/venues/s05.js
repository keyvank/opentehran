// From the landing looking diagonally across the winter enclosure (29 Nov 2024).
const pairs = [[-2.7,-8.84],[-2.7,-11.05],[.45,-8.84],[.45,-11.05],[-1.12,-12.92]];
const vines = [[-4.19,-8.03],[-4.41,-9.82]];
const room = [-3.84,-.32];
export const venue = {
  name: 'Cafe Barg', fa: 'کافه برگ',
  // review_photo-207697 court, poi_photo-2390616 room, review_photo-147261 table & vine,
  // poi_photo-1127556 reverse view of the landing, glazing and clerestory.
  photos: ['https://balad.ir/p/6XfNRxm8ehjnaD/gallery'],
  observed: 'کافه برگ at 22 Azadegan off Mirza Shirazi, Sanaei, Tehran (4 m from pin). Ribbed amber awning, brick and translucent perimeter, grape arbor, wire chairs, black water trough and log fountain, tasselled tree, pebble-edged landing, two double windows with looping white tubes and offset transomed entrance. Split AC, ring lights and notices seen from indoors.',
  estimated: 'Scaled from table heights and bay widths. Landing step levelled for walking. Compressed room behind the glass; street connection and plain name over it, right return, hidden planting and water reflections inferred. Furniture combines two dates, principally Nov 2024.',
  width: 11.6, depth: 15, entry: 3.72, eye: [2.2,-4.42,-.117], aim: [-2.45,-9.72],
  solids: [[-5.71,-7.5,.09,7.5],[5.71,-7.5,.09,7.5],[0,-14.53,5.65,.47],[-5.45,-8.8,.22,5.25],
    [-1.47,-.09,4.33,.09],[5.19,-.09,.61,.09],[-2.01,-2.84,3.55,.09],[1.73,-3.08,.22,.46],
    [2.39,-3.45,.46,.07],[5.14,-3.45,.52,.07],[1.23,-1.08,.2,.2],[-1.95,-2.39,.67,.39],
    ...room.flatMap(x=>[[x,-1.17,1.12,.46],[x,-3.57,1.12,.47]]),
    [-2.44,-4.86,3.39,.24],[.75,-5.56,.21,.48],[-.99,-6.27,1.33,.77],[-3.83,-6.17,1.03,.83],
    ...pairs.map(([x,z])=>[x,z,.56,.89]),[-1.14,-9.7,.73,2.07],[-1.13,-7.52,.47,.19],
    [-4.56,-11.23,.68,1.24],[-4.68,-8.78,.74,1.3],[-4.03,-13.34,.6,.64],
    [-2.66,-13.57,.58,.47],[1.65,-12.34,.68,.59]],
};

export function draw(b, sign) {
  const {sin,cos,PI}=Math, sides=[-1,1], iron='metal:#282526', steel='metal:#504b44', cement='concrete:#a69c8d',
    timber='wood:#985d39', bark='wood:#654536', cream='stone:#deccb3', chalk='glow:#fff2ca', earth='#48362a';
  const box=(...a)=>b.box(...a), rod=(k,a,c,r,t=r,n=5)=>b.rod(k,a,c,r,t,n);
  const line=(k,p,r,n=4)=>p.slice(1).forEach((q,i)=>rod(k,p[i],q,r,r,n));
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const dot=(k,x,y,z,r,h=r)=>b.lathe(k,x,z,y,[[.001,-h],[r,0],[.001,h]],5);
  const greens=['#3e5229','#66753e','#4e612b','#83904a','#40502d','#93924a'], willow=['#36422c','#5d623b','#343c23','#59613b','#44482a'];
  // Creased leaves radiate out and down; long at the back, broader over the vine.
  function spray(x,y,z,w,h,n,palette=greens) {
    for(let i=0;i<n;i++) {
      const a=i*2.4+x*6, u=w*(.62+.37*sin(i*31.7+z)), v=h*(.55+.45*cos(i*4.77)), d=.26*w;
      const p=(s,t,l)=>[x+u*s*cos(a)-d*t*sin(a),y+v*l,z+u*s*sin(a)+d*t*cos(a)];
      b.quad(palette[i%palette.length],p(0,0,0),p(.66,1,.12),p(1,0,1),p(.61,-1,.24));
    }
  }
  box('tile:#c4b8aa',0,-.12,-7.5,11.6,.12,15);
  box('plaster:#d6c6b3',-1.47,0,-.09,8.66,3.87,.18); box(cream,5.19,0,-.09,1.22,3.87,.18);
  box(cream,3.72,2.52,-.09,1.72,1.35,.18);
  sign(3.72,2.94,.008,1.3,.44,'کافه برگ','','transparent','#49382d',0);
  box('plaster:#f5e9d8',0,2.78,-1.784,11.58,1.1,3.552);
  box('brick:#ad7550',1.68,2.752,-1.5,2.73,.03,2.61);
  for(const x of [.32,1.67,3.03])box(iron,x,2.74,-1.5,.053,.05,2.62);
  // Masonry seat walls; luminous plastic winter curtains above the coping.
  for(const s of sides) {
    box(cement,s*5.72,0,-1.78,.16,3.86,3.56);
    box('brick:#975842',s*5.72,0,-9.2,.16,1.58,11.28);
    box(cream,s*5.684,1.58,-9.2,.22,.055,11.28);
    for(const z of [-3.57,-6.37,-9.16,-11.95,-14.76])box(steel,s*5.63,1.635,z,.047,roof(z)-1.64,.047);
    const x=s*5.73;
    b.quad('glow:#cfdae1',[x,1.63,-3.56],[x,1.63,-14.84],[x,roof(-14.84),-14.84],[x,roof(-3.56),-3.56]);
  }
  box('brick:#8b513e',0,0,-14.92,11.6,1.58,.16);
  box(cream,0,1.58,-14.9,11.6,.051,.19); box('plaster:#d7d0bc',0,1.631,-14.93,11.6,1.29,.135);
  box(cement,-5.43,0,-9.28,.45,.43,10.5); box('stone:#78695b',-5.41,.43,-9.3,.49,.038,10.48);
  box(cement,0,0,-14.48,11.24,.43,.78); box('wood:#614a40',0,.43,-14.33,11.25,.04,.5);
  box(cement,0,.47,-14.66,11.23,.25,.36); b.floor(earth,0,-14.66,11,.27,.723);
  // Sloped, retracting canvas, closely spaced brown battens and deeper steel tracks.
  function roof(z){return 3.78+.056*z;}
  for(const x of [-5.62,-1.26,5.62]) {
    for(const s of sides)b.quad(steel,...[-3.55,-14.87].flatMap((z,i)=>[0,1].map(j=>[x+.061*s,roof(z)-.17*(i^j),z])));
    b.quad('metal:#6c675e',...[[-.085,-3.55],[.085,-3.55],[.085,-14.87],[-.085,-14.87]].map(([u,z])=>[x+u,roof(z)-.17,z]));
  }
  for(let i=0;i<30;i++) {
    const z=-3.55-.38*i;
    box('metal:#46322a',0,roof(z)-.05,z,11.46,.051,.045);
    b.quad(['fabric:#e1b580','fabric:#dfac73','fabric:#e4b883'][i%3],[-5.74,roof(z),z],[5.74,roof(z),z],[5.74,roof(z-.38),z-.38],[-5.74,roof(z-.38),z-.38]);
  }
  box(iron,-1.26,.49,-4.88,.075,2.88,.075);
  // The two paired lights and the projecting entrance to their right, viewed from the court.
  for(const [x,w] of [[-5.59,.18],[-2.08,.23],[1.73,.44]])box(cement,x,0,-3.07,w,2.78,x>1?.96:.63);
  box(iron,5.55,0,-3.45,.19,2.78,.086);
  for(const x of [...room,3.72]) {
    const door=x>2,z=door?-3.45:-2.84;
    for(const u of door?[-1.74,-.9,.9,1.74]:[-1.67,0,1.67])box(iron,x+u,0,z,.063,2.77,.081);
    for(const y of door?[2.17,2.69]:[0,2.69])box(iron,x,y,z,door?3.5:3.37,.078,.09);
    const pane=(u,v,y,h)=>b.quad('glass:#acbcc2',[x+u,y,z],[x+v,y,z],[x+v,y+h,z],[x+u,y+h,z]);
    if(door){pane(-1.73,-.9,0,2.17);pane(.9,1.73,0,2.17);pane(-1.73,1.73,2.24,.45);}
    else pane(-1.67,1.67,.07,2.62);
    box('wood:#c58d5d',x,3.03,-3.57,3.21,.68,.04);
    for(let j=-16;j<=16;j++){
      const u=x+j*.095;
      b.quad('wood:#e5bc89',[u,3.03,-3.64],[u+.04,3.03,-3.614],[u+.04,3.73,-3.614],[u,3.73,-3.64]);
    }
    if(door)continue;
    const curls=[[-1.22,2.57],[-1.3,2.46],[-1.2,2.37],[-1.02,2.37],[-.69,2.55],[-.53,2.52],[-.46,2.4],[-.54,2.23],[-.77,2.18],[-.96,2.28],[-1.01,2.46],[-.91,2.55],[-.74,2.54],[-.29,2.27],[-.07,2.23],[.21,2.31],[.59,2.56],[.83,2.56],[.96,2.5],[.9,2.4],[.74,2.42],[.73,2.51],[.88,2.57],[1.09,2.56],[1.19,2.42],[1.12,2.25],[.98,2.22],[.84,2.28]];
    line('#fff0ce',curls.map(([u,y])=>[x+u,y,-3.06]),.015);
    for(const u of [-.96,.97])rod(iron,[x+u,2.78,-3.06],[x+u,2.55,-3.06],.006);
    const ring=(i,y=2.34,r=.47)=>[x+r*cos(i*PI/6),y,-1.38+r*sin(i*PI/6)];
    b.disc(iron,x,-1.38,2.735,.081,.081,.047,10);
    line(iron,[[x,2.749,-1.38],[x+.23,2.702,-1.38],[x+.51,2.758,-1.38],[x+1.6,2.758,-1.38]],.008);
    line(iron,seq(13,i=>ring(i)),.015);
    for(let i=0;i<12;i++){
      if(i%3===0)rod(iron,[x,2.77,-1.38],ring(i),.006);
      for(const j of sides){const q=ring(i+j*.3,2.16+.052*sin(i*94+j),.47+j*.055);rod(iron,ring(i),q,.007,.006,3);dot(chalk,...q,.042);}
    }
    // Paired pale upholstered backs on the landing.
    for(const s of sides) {
      const u=x+s*.48;
      for(const a of sides)for(const e of sides)box(steel,u+a*.36,0,-3.62+e*.29,.034,.36,.034);
      box('fabric:#ba9780',u,.32,-3.6,.87,.15,.68);box('fabric:#ded0ba',u,.46,-3.31,.86,.46,.14);
      for(let j=-2;j<=2;j++)box('fabric:#b79480',u+j*.156,.5,-3.23,.146,.33,.045);
      for(const a of sides)box('fabric:#d6b7a5',u+a*.41,.36,-3.61,.08,.28,.59);
    }
  }
  box('#eee4d6',-2.08,2.33,-2.57,1.34,.36,.29);box(steel,-2.08,2.35,-2.42,1.26,.04,.022);
  box(cement,1.23,0,-1.08,.42,2.76,.42);
  sign(1.23,1.96,-.864,.36,.15,'','Free Wifi','#fff8e4','#231916');
  sign(1.23,1.63,-.863,.31,.32,'لطفا حجاب اسلامی','را رعایت کنید','#171515','#f7eedf');
  sign(1.23,1.32,-.863,.34,.19,'سیگار نکشید','','#b58958','#311e14');
  b.lathe('stone:#958272',-2.61,-2.32,0,[[.19,0],[.27,.72],[.25,.99],[.23,1]],12);
  spray(-2.61,1.23,-2.32,.37,-.29,24);rod(bark,[-2.61,.94,-2.32],[-2.61,1.23,-2.32],.04);
  for(const s of sides)b.lathe('tile:#234138',-2.06+s*.144,-2.35+s*.058,0,[[.087,0],[.14,.1],[.152,.26],[.076,.34],[.092,.43],[.075,.44]],10);
  // Pebble trough wrapping the short end of the communal table.
  box(cement,-2.34,0,-4.86,6.6,.51,.46);box(cement,.75,0,-5.59,.41,.51,1.01);
  for(const j of sides){box(cement,-2.34,.51,-4.86+j*.195,6.6,.066,.071);box(cement,.75+j*.17,.51,-5.59,.07,.066,1.01);}
  for(let i=0;i<290;i++){
    const x=i<250?-5.56+(i%83)*.077:.66+.085*(i%3),z=i<250?-4.951+.092*Math.floor(i/84):-5.13-.071*Math.floor((i-250)/3);
    b.lathe(['#eee6da','#d5cbc0','#fffaf0'][i%3],x+.016*sin(i),z+.014*cos(i*2),.51,[[.056,0],[.022,.03+.018*cos(7*i)]],3);
  }
  // Six-plank tops on black steel; round-arched welded mesh, spindle or padded seats.
  function table(x,z,w,d,long=false) {
    box(iron,x,.674,z,w,long?.076:.038,d);
    for(const j of sides)for(const k of sides){
      if(long)box(iron,x+j*(w/2-.028),0,z+k*(d/2-.028),.052,.68,.052);
      else rod(iron,[x+j*(w/2-.058),0,z+k*(d/2-.05)],[x+j*(w/2-.132),.701,z+k*(d/2-.115)],.035,.035,4);
    }
    const plank=long?['wood:#ab835e','wood:#bb8d63','wood:#956d51','wood:#b98c67']:['wood:#9d5a35','wood:#ab6b39',timber,'wood:#a55d32'];
    for(let i=0;i<6;i++)box(plank[i%4],x,.71,z+(i-2.5)*d*.164,w-.018,.052,d*.162);
    box(iron,x+w*.39,.762,z-d*.38,.083,.01,.056);
    if(long){
      box(iron,x,.762,z,.034,.007,d);
      for(const s of sides)box(iron,x+s*(w/2-.028),.023,z,.05,.043,d-.06);
      b.lathe(iron,x,z+.126,.772,[[.001,0],[.049,.011],[.055,.025],[.046,.026],[.041,.014]],9);
      box(iron,x,.769,z-.034,.058,.068,.121);
      sign(x+.03,.806,z-.034,.095,.044,'۱۳','','transparent','#fae5c4',PI/2);
    }
  }
  function chair(x,z,s,k=iron,side=false) {
    const wire=k===iron, p=(u,y,v)=>side?[x+s*v,y,z-s*u]:[x+s*u,y,z+s*v];
    for(const j of sides)for(const l of sides)rod(k,p(.21*j,.003,.218*l),p(.142*j,.426,.146*l),wire?.009:.019,wire?.012:.02,4);
    if(wire){
      for(const j of sides)for(const l of sides)rod(k,p(.2*j,.034,.2*l),p(-.135*j,.41,.14*l),.005,.005,3);
      const arch=t=>p(.22*cos(t),.51+.39*sin(t),.18+.094*sin(t));
      line(k,seq(11,i=>arch(PI*i/10)),.009);
      for(let j=-5;j<=5;j++){
        const u=.04*j, h=.51+.39*Math.sqrt(1-(u/.22)**2);
        const v=.18+.24*(h-.51);
        b.quad(k,p(u-.004,.432,-.2),p(u+.004,.432,-.2),p(u+.004,.411,.15),p(u-.004,.411,.15));
        b.quad(k,p(u-.004,.411,.15),p(u+.004,.411,.15),p(u+.004,h,v),p(u-.004,h,v));
      }
      for(let j=0;j<12;j++){
        const h=.51+j*.034,v=.18+j*.008,u=.22*Math.sqrt(1-(j*.034/.39)**2);
        b.quad(k,p(-u,h,v),p(u,h,v),p(u,h+.006,v),p(-u,h+.006,v));
        if(j<9)rod(k,p(-.205,.431-.0026*j,-.19+j*.042),p(.205,.431-.0026*j,-.19+j*.042),.004,.004,3);
      }
    }else{
      box(k,x,.412,z,.413,.046,.403);
      for(let i=-2;i<=2;i++)rod(k,p(.081*i,.445,.18),p(.098*i,.84,.254),.014);
      const rail=(mat,y,v,w,h,d)=>box(mat,side?x+s*v:x,y,side?z:z+s*v,side?d:w,h,side?w:d);
      rail(k,.797,.25,.48,.076,.047);
      if(k===steel){rail('fabric:#504c48',.82,.28,.463,.1,.049);box('fabric:#484441',x,.45,z,.43,.04,.4);}
    }
  }
  for(const x of room){table(x,-1.17,1.21,.79);for(const s of sides)chair(x+s*.88,-1.17,s,timber,true);}
  table(-1,-6.03,2.51,.83,true);table(-3.83,-6,1.13,.77);
  for(let i=-1;i<=1;i++){chair(-1+i*.82,-6.7,-1,i?cream:steel);chair(-3.83+i*.67,-6.27+(i===0?-.3:.22),i||-1,steel,i!==0);}
  for(const [x,z] of pairs){table(x,z,1.08,.83);for(const s of sides)chair(x,z+.609*s,s);}
  table(-2.66,-13.59,1.13,.77); table(-4.84,-11.22,.69,1.94);
  for(const s of sides)chair(-4.19,-11.22+s*.5,1,bark,true);
  // Black cup, foam, plate and pastry, from the table by the vine.
  b.disc(iron,-2.61,-9.04,.763,.082,.082,.009,12);
  b.lathe('#211d1a',-2.61,-9.04,.772,[[.031,0],[.051,.045],[.054,.078]],12);
  b.disc('#ffefcf',-2.61,-9.04,.843,.051,.051,.005,12);
  line(iron,seq(9,i=>[-2.564+.03*sin(i*PI/8),.812+.025*cos(i*PI/8),-9.04]),.005);
  b.disc(iron,-2.83,-9.04,.763,.103,.08,.012,10);
  for(let j=-2;j<=2;j++)b.ball(j%2?'#ba6930':'#d38842',-2.83+j*.026,.795,-9.05+.006*j*j,.025,.034-.004*j*j,.046-.005*j*j,5);
  // Black pool, sky glints and a conical pile of hollow ends under the little fountain.
  box('stone:#191819',-1.14,0,-10,1.045,.444,3.26);
  b.floor('metal:#465052',-1.14,-10,.983,3.18,.446);
  for(const j of sides) {box(iron,-1.14+.51*j,.442,-10,.035,.024,3.28);box(iron,-1.14,.442,-10+1.62*j,1.03,.024,.036);}
  for(let i=0;i<48;i++){
    const x=-1.14+.29*sin(i*7), z=-9.68+1.2*cos(i*17);
    b.floor(i%4?'#272f2c':'#b6c5cc',x,z,.19+.143*sin(i),.014+.009*cos(i),.447+i*.000035);
  }
  for(let i=0;i<32;i++){
    const a=2.4*i,r=.4-.01*i,h=.49+.011*i, p=t=>[-1.14+t*cos(a),h+.4*(r-t),-11.05+t*sin(a)];
    rod(i%2?bark:timber,p(.014),p(r),.063,.052,6);rod('#cda779',p(r),p(r+.006),.051,.032,6);rod(earth,p(r+.007),p(r-.004),.032,.002);
  }
  for(const j of sides)line('glass:#dcf7fe',seq(8,i=>[-1.14+j*.033*i,.86+.084*i-.018*i*i,-11.05+.054*i]),.008);
  box('stone:#d09f7c',-1.13,0,-7.56,.83,.31,.34);
  for(const x of [-1.38,-.88]){
    rod(earth,[x,.28,-7.56],[x,.79,-7.56],.012);
    for(let j=0;j<4;j++)spray(x,.35+.134*j,-7.56,.146,.18,7);
  }
  for(const x of [-1.77,-.51]){box(earth,x,0,-10,.22,.27,.82);for(let i=-1;i<=1;i++)spray(x,.26,-10+i*.28,.195,.44,15);}
  // Condenser above the brick wall, vine trellis, old lanterns and strings of warm pin lights.
  box('#dbd6cb',-5.43,1.65,-5.85,.39,.61,.91);box(steel,-5.219,1.69,-5.85,.038,.52,.78);
  for(let j=-4;j<=4;j++){box(cream,-5.195,1.96+j*.06,-5.85,.012,.009,.78);box(cream,-5.194,1.69,-5.85+j*.092,.014,.52,.008);}
  line(cream,seq(19,i=>[-5.17,1.82+sin(i*.46)*.19,-5.67+.19*cos(i*.46)]),.013);
  for(let i=0;i<10;i++){
    const z=-5.7-i*.78;
    line(iron,[[-5.59,1.46,z],[-5.57,1.37,z-.39],[-5.59,1.46,z-.78]],.006);
    dot('#c1a06b',-5.57,1.334,z-.39,.021,.04);
  }
  for(const z of [-8.04,-10.07,-12.1]){box(iron,-4.42,0,z,.041,2.19,.041);box(iron,-4.94,2.14,z,1.23,.046,.047);}
  for(const x of [-4.42,-5.49])box(iron,x,2.14,-10.07,.043,.044,4.18);
  for(const [x,z] of vines){
    b.disc(earth,x,z,.002,.35,.3,.021,9);
    for(const j of sides){
      line(bark,[[x,.02,z],[x+.07*j,.57,z+.09*j],[x,1.2,z],[x-.2,1.98,z+.31*j],[x-.56,2.25,z+.57*j]],.048);
      spray(x+.1*j,.09,z,.26,.23,18);
    }
    for(let i=0;i<23;i++){
      const u=x+.145*cos(i*2.4),v=z+.162*sin(i*2.4),y=.37+i*.056;
      for(const j of sides)b.quad(i%3?chalk:'glow:#ffd584',[u-.012,y,v-.012*j],[u,y-.017,v],[u+.012,y,v+.012*j],[u,y+.017,v]);
    }
  }
  for(const s of sides){
    const x=-4.16,z=-9.8+s*.18,h=1.01-.132*s;
    rod(steel,[x,h+.16,z],[-4.52,2.1,z],.005); b.disc(steel,x,z,h,.079,.079,.042,7);
    b.lathe('glass:#fcedd0',x,z,h+.042,[[.05,0],[.063,.064],[.045,.15]],7);
    b.lathe(steel,x,z,h+.19,[[.081,0],[.027,.058],[.023,.081]],7);dot(chalk,x,h+.09,z,.026,.057);
  }
  for(let i=0;i<74;i++)spray(-4.83+.483*sin(i*11),2.39+.071*cos(i),-7.9-i*.057,.365,-.29-.22*cos(i),14);
  for(let i=0;i<22;i++)spray(-4.43+.31*sin(i*5),2.32-i*.066,-7.96+.26*cos(i),.31,-.35,14);
  for(let i=0;i<6;i++) {
    const z=-7.55-i*.203;
    rod(bark,[-4.22,.55,-8.04],[-4.64,1.71,z],.015,.009);
    spray(-4.62,1.66,z,.3,-.48,14);
  }
  for(let i=0;i<10;i++){
    const x=-4.85+i*1.04,y=2.32+.35*sin(i*21);
    rod(bark,[x,.71,-14.57],[x+.31,y,-14.39],.035,.014);
    for(let j=0;j<3;j++)spray(x+.28-.22*j,y-.27*j,-14.4+.12*j,.48,-.79,19,willow);
  }
  for(const [x,z] of [[-4.03,-13.34],[1.65,-12.34]]) {
    b.disc(earth,x,z,.003,.53,.45,.03,12);
    rod(bark,[x,0,z],[x-.21,1.21,z-.12],.126,.079);
    for(let i=0;i<8;i++){
      const u=x+.62*cos(i*2.4),v=z+.63*sin(i*2.4),y=2.44+.25*sin(i);
      rod(bark,[x-.21,1.18,z-.12],[u,y,v],.064,.023);
      spray(u,y,v,.51,-.89,26,willow);spray(x+.32*cos(i),.1,z+.32*sin(i),.27,.18,9);
    }
  }
  line(cream,[[1.5,1.62,-12.4],[2.65,1.4,-12.29]],.011);
  for(let i=0;i<7;i++){
    const x=1.61+i*.149,y=1.08+.108*cos(i*4);
    rod('#eee1bf',[x,1.605-i*.028,-12.39+i*.014],[x,y,-12.33],.006);
    b.lathe('fabric:#efe2c4',x,-12.33,y,[[.012,0],[.04,-.045],[.07,-.15],[.006,-.202]],6,.46);
  }
}
