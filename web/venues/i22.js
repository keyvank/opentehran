// Kalantari 48. Look back along the table towards the two grinders (Balad 3805616).
export const venue = {
  name: 'Up Art Maan Café', fa: 'کافه آپ آرت مان',
  photos: [
    'https://balad.ir/p/2ZMICTnaRZQBRt/gallery', // 3805655, 5621, 5616, 5614, 5606, 5623, 5610, 5617, 5647, 5642
    'https://www.cafeyab.com/guide/cafe-up-art-maan', // cafe-up-art-maan-{1,2,5,6,7,8,12,13}.jpg
  ],
  observed: 'Balad matches the name and Tehran, Iranshahr, Kalantari within 13 m. CafeYab gives no. 48, same phone and unmistakable radial cobbles and brick steps. Grilled flower window, grasses and square badge; whitewashed brick bar with pipe racks, blue flower jars on a long plank table with mint bent backs, book cubbies, dark dresser, poster and kilim sofa nook, vine-hung dining court.',
  estimated: 'CafeYab pin is offset; its older views inform the frontage, door, lamps and bar structure. Balad takes precedence for finishes and furnishings. Dimensions, windows beyond crop, links between rooms and court depth inferred. Steps flattened for walking; upstairs bookshop excluded. Artwork, badge and reflections abstracted.',
  width: 8.4, depth: 13.8, entry: 2.39, eye: [0.08, -7.71, -0.217], aim: [-1.045, -4.85],
  solids: [
    [-4.12,-6.9,.08,6.9],[4.12,-6.9,.08,6.9],[0,-13.72,4.2,.08],
    [-1.3,-.24,2.9,.24],[3.69,-1.56,.51,1.56],[1.52,-1.56,.08,1.56],
    [1.67,-3.51,.05,.4],[3.11,-3.51,.05,.4],[3.8,-4.29,.24,.89],[3.3,-5.51,.74,.34],
    [-.82,-3.23,.94,.18],[-2.3,-5.24,.36,2.22],[-2.3,-7.95,.36,.7],[-1.74,-7.95,.24,.64],
    [-3.69,-6.8,.33,.36],[-.78,-5.47,.93,1.59],[2.94,-7.56,1.09,1.2],
    [3.56,-6.18,.48,.14],[3.56,-8.94,.48,.14],[-1.15,-1.66,1.09,.77],
    [-2.05,-9.62,2.15,.09],[2.89,-9.62,1.31,.09],
    [-3.35,-11.47,.6,1.68],[-3.45,-13.31,.24,.24],[-1.67,-12.84,.91,.59],
    [.04,-12.92,.77,.56],[-.25,-11,.89,.89],[2.81,-11.92,.55,.88],
  ],
};

export function draw(b, sign) {
  const {sin,cos,PI}=Math, box=(...a)=>b.box(...a), rod=(k,a,c,r,t=r,n=5)=>b.rod(k,a,c,r,t,n);
  const disc=(k,x,z,y,r,h,n=10)=>b.disc(k,x,z,y,r,r,h,n), two=[-1,1];
  const wall='plaster:#f3ecdd', brick='brick:#f1e5d4', cream='metal:#ece8d9', ink='metal:#282326',
    iron='metal:#4a4442', nickel='metal:#abaaa3', gold='metal:#c69859', teal='wood:#346d67',
    oak='wood:#b6703c', dark='wood:#563425', pine='wood:#c99361', mint='wood:#82c3bc',
    glow='glow:#fff2c9', pane='glass:#a0c6c3', green='#476138', sage='#7e974e', red='#9e283f';

  function medallion(key,x,y,z,r,side=0) {
    const p=a=>[x+(side?0:cos(a)*r),y+sin(a)*r,z+(side?cos(a)*r:0)];
    for(let i=0;i<10;i++)b.quad(key,p(PI*i/10),p(PI*(i+1)/10),p(-PI*(i+1)/10),p(-PI*i/10));
  }
  function grass(x,z,y,h,count) {
    for(let i=0;i<count;i++){
      const a=i*2.4, l=h*(.25+.14*sin(7*i)), w=h*(count>24?.012:.045), v=h*(.8+.18*cos(9*i));
      const p=(r,t,d)=>[x+l*r*cos(a)+d*sin(a),y+t*v,z+l*r*sin(a)-d*cos(a)];
      b.quad([green,sage,'#b3ac65'][i%3],p(.23,0,-w),p(.23,0,w),p(.65,.8,w),p(.65,.8,-w));
      b.quad(i%2?green:sage,p(.65,.8,-w),p(.65,.8,w),p(1,1,.001),p(1,1,-.001));
    }
  }
  function vine(x,y,z,seed) {
    let a=[x,y,z];
    for(let i=1;i<=9;i++) {
      const u=x+.097*sin(seed+i*.83), v=z+.083*cos(seed+i*.63), t=y-i*(.079+.036*sin(seed));
      const s=i%2?1:-1, next=[u,t,v], d=.08+.039*cos(i);
      rod(green,a,next,.004,.003,3);
      b.quad(i%3?green:sage,next,[u+s*.077,t+.012,v+.039],[u+s*d,t-.091,v],[u+s*.017,t-.045,v-.051]);
      a=next;
    }
  }
  function shade(x,z,y,k=cream) {
    rod(iron,[x,3.12,z],[x,y+.16,z],.007);
    b.lathe(k,x,z,y,[[.146,0],[.086,.1],[.034,.13],[.034,.18]],12);
    disc(glow,x,z,y-.005,.14,.006,12);
  }
  // Street: raised window bank, folding diamond grilles behind six flower boxes.
  box('tile:#e9c5a1',0,-.13,-4.81,8.4,.13,9.62); box(wall,0,3.12,-4.81,8.4,.17,9.62);
  for(const s of two) box(wall,4.12*s,0,-6.9,.16,3.12,13.8);
  box(wall,-1.59,0,-.31,4.9,1.21,.2); box(wall,-1.59,3,-.31,4.9,.12,.2);
  box('stone:#e7dfd0',1.23,0,-.75,.74,3.12,.2);box(wall,.892,0,-.429,.064,3.12,.442);
  for(const x of [-4.014,.834])box(cream,x,1.21,-.26,.052,1.79,.09);
  box(pane,-1.59,1.21,-.31,4.76,1.79,.02);
  for(const y of [1.21,2.55,3]) box(cream,-1.59,y-.026,-.26,4.9,.052,.09);
  for(let i=0;i<=6;i++){
    const u=-3.96+.79*i, x=u+.395;
    box(cream,u,1.21,-.26,.056,1.79,.09);
    if(i===6) break;
    for(let j=0;j<4;j++) {
      const v=u+.1975*j;
      box(nickel,v,1.21,-.347,.014,1.79,.016);
      for(const s of two)for(const y of [1.38,1.92,2.46]){
        const p=(a,d)=>[v+.1975*a,y+(s*a-s/2)*.33+d,-.354];
        b.quad(nickel,p(0,0),p(0,.026),p(1,.026),p(1,0));
      }
    }
    box('stone:#ac5434',x,1.05,-.138,.747,.18,.208);box('stone:#cb7048',x,1.207,-.138,.765,.038,.226);
    for(const s of two) box(iron,x+s*.296,1.04,-.026,.018,.18,.014);
    for(let j=0;j<12;j++){
      const q=x+(j-5.5)*.059,y=1.32+.045*sin(i+8*j);
      rod(green,[q,1.23,-.14],[q,y,-.132],.068,.036,4);
      disc([red,'#d94c72','#621b32'][j%3],q,-.132,y-.016,.038,.055,5);
    }
  }
  box('stone:#dec5b5',3.61,0,-.72,.86,3.12,.32); box('stone:#eee6d4',2.52,2.44,-.33,3.04,.28,.66);
  box(wall,2.052,2.72,-.599,2.256,.4,.102);rod(cream,[.945,0,-.477],[.945,3.12,-.477],.048);
  rod(ink,[1.09,2.987,-.48],[2.55,2.822,-.48],.012);rod(ink,[2.55,2.822,-.48],[4,2.878,-.48],.012);
  box(ink,3.61,1.45,-.49,.62,.65,.14); box(cream,3.61,1.464,-.41,.59,.62,.025);
  medallion('#269a95',3.61,1.78,-.39,.194);
  sign(3.61,1.77,-.38,.548,.39,'آپ آرت مان','Up Art Maan','transparent','#19191c');
  for(const x of [1.18,3.65]){
    b.lathe('stone:#926445',x,-.31,0,[[.13,0],[.21,.18],[.24,.34],[.245,.37],[.2,.37]],14);
    disc(dark,x,-.31,.32,.217,.024);grass(x,-.31,.34,.78,48);
  }
  // Inlaid sett wheel and three brick courses at the foot of the shared stair.
  box(wall,1.52,0,-1.9935,.16,3.12,2.287);box(wall,3.26,0,-2.0085,.16,3.12,2.257);
  box('stone:#635650',2.39,.002,-1.51,1.578,.009,1.96);
  for(const n of [10,22]) for(let i=0;i<n;i++){
    const p=(r,t)=>[2.39+r*cos(2*PI*(i+t)/n),.015,-1.51+r*sin(2*PI*(i+t)/n)];
    const a=n===10?.13:.304, c=n===10?.256:.61;
    b.quad(i%3?'stone:#433939':'stone:#554745',p(a,0),p(a,.9),p(c,.9),p(c,0));
  }
  for(let i=0;i<3;i++) box('brick:#705144',2.39,0,-2.53-i*.223,1.574,.014+i*.012,.219);
  box(teal,2.39,2.15,-3.11,1.75,.48,.15); box(wall,2.735,2.63,-3.11,2.61,.49,.16);
  for(const s of two){
    const x=2.39+s*.72;
    box(cream,x,0,-3.51,.065,1.03,.79); box(cream,x,1.9,-3.51,.065,.25,.79);
    box(pane,x,1.03,-3.51,.025,.87,.79);
    for(let j=0;j<4;j++)box(cream,x,1.03,-3.14-j*.245,.065,.87,.048);
    box(gold,x-.051*s,.88,-3.8,.043,.19,.023);
  }
  box('#511e28',1.605,.96,-2.37,.018,1.02,.64);box(cream,1.606,1.24,-1.56,.019,.78,.85);
  sign(1.619,1.851,-2.37,.568,.12,'','BACK TO BLACK','transparent','#f7e7d9',PI/2);
  sign(1.62,1.63,-1.56,.79,.34,'ساختمان فرهنگی آپ آرت مان','کافه آپ آرت مان','transparent','#332624',PI/2);
  box('metal:#acc0bc',4.025,.38,-4.3,.024,1.94,1.93);box(iron,3.8,.4,-4.3,.47,.045,1.78);
  for(const z of [-3.45,-5.15])box(ink,3.8,0,z,.47,.4,.08);
  shade(3.48,-4.32,2.02,ink); box(brick,3.59,0,-5.51,.9,3.12,.58);
  for(let j=0;j<5;j++)box(pine,2.885,.03+j*.1,-5.51,.5,.096,.61);
  for(const z of [-5.71,-5.31])box(oak,2.624,0,z,.033,.54,.045);
  b.lathe('#516660',2.87,-5.51,.53,[[.14,0],[.204,.11],[.19,.347],[.045,.43],[.044,.5]],10);
  for(let j=0;j<11;j++){
    const p=r=>[2.87+r*sin(j*2*PI/11),.53+(r-.18)*8,-5.51+r*cos(j*2*PI/11)];
    rod(ink,p(.18),p(.235),.008);
  }
  for(let j=0;j<3;j++)b.lathe(iron,2.87,-5.51,.556+j*.2,[[.184+.025*j,0],[.184+.025*j,.015]],11);
  medallion(ink,3.135,1.58,-5.51,.272,1);medallion('#b6b5a6',3.131,1.58,-5.51,.218,1);

  // Service opening and cubby wall. The front shop window lights the backs of the books.
  box(brick,-.36,0,-3.14,.96,3.12,.17); box(brick,.775,2.67,-3.14,1.31,.45,.17);
  box(wall,1.507,0,-3.176,.154,3.12,.077);box(wall,3.197,0,-3.176,.134,3.12,.077);
  box(ink,-.35,1.265,-3.25,.618,.873,.054);box(cream,-.35,1.287,-3.28,.577,.83,.008);
  box('#485356',-.35,1.399,-3.288,.44,.62,.008);box('#949e95',-.35,1.444,-3.294,.441,.124,.006);
  for(const z of [-3.26,-7.95]) box(brick,-2.3,0,z,.72,3.12,z===-3.26?.46:1.4);
  box(brick,-2.3,0,-5.37,.62,1.077,3.76);box(brick,-2.3,2.78,-5.37,.62,.34,3.76);
  box(dark,-2.3,1.077,-5.37,.735,.044,3.76);
  for(const z of [-3.8,-4.075]){
    box(ink,-2.2,1.121,z,.29,.357,.199);
    b.lathe(iron,-2.2,z,1.478,[[.042,0],[.042,.045],[.111,.086],[.111,.235],[0,.235]],8);
    disc(dark,-2.2,z,1.561,.113,.135,8);disc(ink,-2.2,z,1.712,.121,.015,8);
  }
  for(const z of [-4.44,-5.16])rod(nickel,[-2.06,1.12,z],[-2.13,1.26,z],.028,.051);
  box(ink,-2.32,1.22,-4.8,.54,.368,.934);box(iron,-2.045,1.292,-4.8,.028,.232,.891);
  for(const y of [1.288,1.46,1.544]) box(ink,-2.025,y,-4.8,.031,.013,.909);
  for(let j=0;j<7;j++)b.lathe(j%3?ink:cream,-2.18,-4.436-.122*j,1.588,[[.05,0],[.04,.073],[0,.073]],7);
  box(cream,-2.523,1.588,-4.73,.042,.407,.466);
  sign(-2.492,1.824,-4.73,.45,.28,'','Coffee','transparent','#983935',PI/2);
  for(const y of [1.25,1.68,2.11]){
    box(dark,-3.9,y,-5.05,.28,.028,2.68);
    for(let j=0;j<14;j++) disc(j%4?nickel:dark,-3.87,-3.82-.18*j,y+.028,.056,.146,7);
  }
  box('metal:#9d1c28',-3.69,0,-6.8,.66,1.95,.71);box(ink,-3.348,.14,-6.8,.029,1.62,.62);
  for(let i=0;i<6;i++)for(let j=0;j<5;j++)box([red,teal,iron][(i+j)%3],-3.316,.19+i*.25,-7.02+j*.112,.05,.187,.085);
  box(pane,-3.283,.14,-6.8,.01,1.62,.617);box(glow,-3.343,1.795,-6.8,.04,.119,.598);
  for(let j=0;j<4;j++){
    const z=-3.98-.91*j,y=2.23+.259*(j%2);
    box(dark,-2.31,y,z,.275,.04,.867);
    for(const s of two)rod(iron,[-2.3,y-.049,z+s*.361],[-2.3,3.12,z+s*.361],.016);
    for(const s of two)rod(nickel,[-2.276,y-.013,z+s*.26],[-2.276,y-.107,z+s*.26],.01);
    rod(nickel,[-2.276,y-.107,z-.26],[-2.276,y-.107,z+.26],.01);
    if(j%2===0)shade(-2.98,z,2.24);
  }
  disc(ink,-2.296,-4.25,2.27,.102,.127);grass(-2.296,-4.25,2.378,.238,16);
  vine(-2.15,2.33,-4.25,3);vine(-2.164,2.315,-4.21,4);
  for(let i=0;i<6;i++) {
    const z=-5.407-i*.096, h=.16+.033*cos(i*2);
    b.lathe([green,dark,'#835032'][i%3],-2.27,z,1.121,[[.039,0],[.04,h],[.016,h+.027],[.016,h+.077]],7);
    disc(i%2?cream:gold,-2.27,z,1.154,.041,.086,7);
  }
  b.disc(dark,-2.189,-6.299,1.121,.132,.276,.041,12);
  for(let i=0;i<9;i++)disc(i%2?'#e78229':'#efaa31',-2.194+.055*cos(i*3),-6.49+i*.049,1.162,.045,.06,7);
  b.lathe(cream,-2.19,-6.823,1.121,[[.069,0],[.108,.156],[0,.156]],10);
  b.ball(sage,-2.19,1.316,-6.823,.089,.111,.089,8);
  const books=['#d9b795','#796263','#c99354','#4b5c62','#823434','#ece0cb','#393033','#ead9ba'];
  function cubbies(x,z,rows,k) {
    const h=.358*rows;
    for(const dx of [-.424,0,.424])box(k,x+dx,0,z,.022,h,.253);
    for(let i=0;i<=rows;i++)box(k,x,i*.358,z,.87,.027,.257);
    for(let i=0;i<rows*2;i++){
      const u=x+(i%2?.014:-.41), y=.027+.358*Math.floor(i/2);
      if(i%3===1){
        for(let j=0;j<4;j++)box(books[(i*3+j)%8],u+.19+.033*sin(i+j),y+j*.05,z,.31,.049,.223);
      }else for(let j=0;j<7;j++){
        const q=u+j*.045, a=y+.21+.061*cos(i+j), t=.05*(j/7)**2;
        const color=rows===5?['#c4bcb0','#685451','#f6e5cd','#ebdac3'][j%4]:books[(i+j*3)%8];
        for(const s of two) {
          const d=z+s*(.113+.007*cos(6*i+j));
          b.quad(color,[q,y,d],[q+.043,y,d],[q+.043+t,a,d],[q+t,a,d]);
        }
        b.quad('#e3d6c6',[q+t,a,z-.116],[q+.043+t,a,z-.116],[q+.043+t,a,z+.116],[q+t,a,z+.116]);
      }
    }
  }
  cubbies(-1.282,-3.242,5,'wood:#b3937e');
  for(let j=0;j<6;j++)box('#b69c8c',-1.446+j*.075,1.817,-3.242,.071,.239+.009*j,.19);
  disc(cream,-.959,-3.242,1.817,.086,.152);grass(-.959,-3.242,1.96,.286,17);
  b.lathe(iron,-1.601,-3.242,1.817,[[.072,0],[.025,.051],[.041,.118],[.023,.185],[.065,.19]],9);
  b.lathe(cream,-1.601,-3.242,2.008,[[.067,0],[.073,.055],[.029,.11],[.029,.147]],9);
  // The communal table's separate boards and split backs bend away from the seat.
  for(let j=0;j<5;j++)box(['wood:#a16540','wood:#965733',oak][j%3],-1.196+j*.208,.726,-5.47,.206,.055,3.14);
  b.floor(dark,-.78,-5.47,1.03,3.134,.779);
  for(let j=0;j<47;j++){
    const x=-1.24+.021*j,z=-5.47+1.23*cos(j*4),d=.12+.14*Math.abs(sin(j)),w=.002+.003*cos(9*j)**2;
    b.quad(j%4?'#784727':'#b57845',[x,.782,z-d],[x+w,.782,z-.03],[x+.006,.782,z+d],[x-w,.782,z]);
  }
  for(const z of [-4.24,-6.7]){
    box(dark,-.78,.608,z,.664,.118,.128);
    for(const s of two)rod(dark,[-.78+s*.431,0,z],[-.78+s*.233,.73,z],.059,.063,4);
  }
  box(dark,-.78,.601,-5.47,.1,.125,2.65);
  function chair(x,z,dx,dz,key,seat=ink) {
    const p=(u,y,v)=>[x+dx*v+dz*u,y,z+dz*v-dx*u];
    b.disc(seat,x,z,.427,.204,.189,.04,10);
    for(const s of two) {
      rod(key,p(.18*s,.007,-.17),p(.127*s,.448,-.084),.024,.032,4);
      rod(key,p(.21*s,.007,.211),p(.134*s,.741,.177),.021,.034,4);
    }
    const q=(j,y,r)=>p(.254*sin(j*.345),y,.149+r-.254*(1-cos(j*.345))+.071);
    for(let j=-3;j<3;j++){
      for(const r of [0,-.02])b.quad(key,q(j,.69,r),q(j,.84,r),q(j+1,.84,r),q(j+1,.69,r));
      b.quad(key,q(j,.84,0),q(j,.84,-.02),q(j+1,.84,-.02),q(j+1,.84,0));
    }
  }
  for(const s of two)for(let j=0;j<4;j++)chair(-.78+s*(.644+.024*sin(j*9)),-4.279-.787*j,s,0,mint);
  function bouquet(x,z,y,jar,flowers,count) {
    b.lathe(jar,x,z,y,[[.057,0],[.066,.014],[.067,.169],[.059,.184],[.051,.174]],12);
    disc(green,x,z,y+.162,.058,.011);
    for(let i=0;i<count;i++){
      const a=i*2.4, r=.14*Math.sqrt(i/count), u=x+r*cos(a), v=z+r*sin(a), h=y+.421-r*.61+.024*cos(i*7);
      rod(green,[x+r*.23*cos(a),y+.173,z+r*.23*sin(a)],[u,h,v],.003,.002,3);
      b.quad(i%2?green:sage,[x,y+.176,z],[u+.015,y+.28,v],[u+.048*cos(a),h-.022,v+.048*sin(a)],[u-.015,y+.29,v]);
      const p=(j,d,t)=>[u+d*cos(j*PI/3),h+t,v+d*sin(j*PI/3)];
      for(let j=0;j<6;j++)b.quad(flowers[i%flowers.length],p(j,.008,0),p(j,.026,.008),p(j+.6,.025,.017),p(j+1,.008,0));
      disc('#edb442',u,v,h,.009,.009,4);
    }
  }
  bouquet(-.78,-4.87,.781,'#153e4c',['#fff0cc','#ecad76','#fff8e4'],21);
  bouquet(-.78,-6.18,.781,'#172a49',['#f6d4b8','#d97642','#fff4dc','#cc9082'],31);
  // Drawer chest with brass handles and a bank of paper napkins below the black and white print.
  box('wood:#302424',-1.739,.065,-7.95,.406,.755,1.208);box(oak,-1.73,.82,-7.95,.456,.044,1.24);
  for(let i=0;i<3;i++){
    box(ink,-1.523,.122+i*.221,-7.95,.048,.207,1.112);
    for(const s of two)box(gold,-1.486,.204+i*.221,-7.95+s*.348,.029,.024,.141);
  }
  for(let i=0;i<12;i++)box(cream,-1.61,.864,-8.403+.023*i,.099,.12+.008*sin(i),.021);
  for(let i=0;i<5;i++)b.lathe(i%2?green:dark,-1.66,-7.81-.068*i,.864,[[.031,0],[.031,.118],[.011,.141],[.011,.174]],6);
  box(ink,-1.91,1.24,-7.95,.062,.784,1.104);box('#aaa093',-1.871,1.275,-7.95,.028,.713,1.03);
  for(let j=0;j<9;j++)box(j%3?'#615a54':'#3e3836',-1.853,1.43+.03*sin(j),-8.378+.103*j,.01,.28+.08*cos(j),.073);
  sign(-1.842,1.905,-7.61,.309,.116,'','Ruth Orkin','transparent','#43342e',PI/2);
  // Carpeted bay across the aisle, including the poster grid and tiered prismatic pendant.
  cubbies(3.564,-6.18,4,pine);cubbies(3.564,-8.94,4,pine);
  const linen='fabric:#cdbb9e', carpet='fabric:#3c4842';
  box(carpet,2.911,0,-7.56,2.252,.014,3.07);
  for(const s of two)for(let i=0;i<13;i++){
    const z=-8.936+i*.229,x=2.91+s*1.003;
    b.floor(books[(i*3)%8],x,z,.2,.222,.016);
    b.quad(i%2?ink:pine,[x-.052,.019,z],[x,.019,z+.048],[x+.052,.019,z],[x,.019,z-.048]);
  }
  box(dark,3.592,.197,-7.56,.85,.063,2.245);box(linen,3.911,.26,-7.56,.182,.55,2.24);
  for(const s of two){
    box(linen,3.533,.26,-7.56+s*.493,.744,.189,.983);box(linen,3.56,.254,-7.56+s*1.053,.794,.46,.13);
    for(const x of [3.228,3.939])box(dark,x,.014,-7.56+s*1.029,.074,.189,.061);
    for(const x of [2.403,2.823])box(oak,x,.014,-7.56+s*.791,.069,.352,.069);
  }
  for(let i=0;i<5;i++){
    const z=-8.376+i*.405, k=['fabric:#4b3430','fabric:#a57f55','fabric:#992e16',linen,linen][i];
    // Puff the front panels but keep all four corners of each cushion.
    const p=(u,v)=>[3.728+.061*v-.148*(1-u*u)*(1-v*v),.642+.193*v+.018*u*cos(i),z+.195*u+.021*v*sin(i)];
    for(let u=-1;u<1;u+=.5)for(let v=-1;v<1;v+=.5)b.quad(k,p(u,v),p(u+.5,v),p(u+.5,v+.5),p(u,v+.5));
    for(const s of two)b.quad(k,p(s,-1),p(s,1),[3.829,.835,z+s*.19],[3.829,.449,z+s*.19]);
    b.quad(k,p(-1,1),p(1,1),[3.829,.835,z+.19],[3.829,.835,z-.19]);
  }
  box(oak,2.61,.364,-7.56,.536,.063,1.712);
  bouquet(2.61,-7.56,.427,'#8e7754',['#f7d066','#edeacd'],11);chair(2.092,-7.56,-1,0,pine,pine);
  box('#9e704d',4.01,1.256,-7.924,.045,.882,.638);box('#731e24',3.981,1.26,-8.14,.016,.875,.171);
  sign(3.965,1.69,-7.924,.61,.151,'','CASPAR NEHER','transparent','#fff4cd',-PI/2);
  for(let j=0;j<4;j++){
    const z=-6.969+.344*(j%2), y=1.285+.453*Math.floor(j/2);
    box(cream,4.011,y,z,.043,.423,.326);
    for(let i=0;i<6;i++)box(books[(5*i+j)%8],3.986,y+.05+i%3*.093,z-.06+.107*(i%2),.016,.087,.101);
  }
  for(let j=0;j<4;j++){
    const r=.084+.052*j,y=2.243+.075*j;
    disc(glow,2.65,-7.56,y,r,.076,16);
    for(let i=0;i<16;i++)rod(cream,[2.65+r*cos(i*PI/8),y,-7.56+r*sin(i*PI/8)],[2.65+r*cos(i*PI/8),y+.08,-7.56+r*sin(i*PI/8)],.009,.009,3);
  }
  rod(gold,[2.65,2.547,-7.56],[2.65,3.12,-7.56],.013);
  // Earlier two-tops and the rear white-and-teal opening onto the covered court.
  function table(x,z,dx,dz,key,wood,four=false){
    const p=(s,t,y,r)=>[x+r*(s*dx-t*dz),y,z+r*(s*dz+t*dx)];
    b.quad(wood,p(-1,-1,.757,.362),p(-1,1,.757,.362),p(1,1,.757,.362),p(1,-1,.757,.362));
    box(ink,x,.757,z,.095,.075,.034);
    for(const s of two){
      chair(x+s*.562*dx,z+s*.562*dz,s*dx,s*dz,key,key);
      if(four)chair(x-s*.562*dz,z+s*.562*dx,-s*dz,s*dx,key,key);
      for(const t of two){
        rod(dark,p(s,t,0,.345),p(s,t,.716,.287),.027,.036,4);
        b.quad(wood,p(s,t,.716,.362),p(s,t,.757,.362),p(-t,s,.757,.362),p(-t,s,.716,.362));
      }
    }
  }
  table(-1.15,-1.66,1,0,dark,oak);shade(-1.15,-1.66,2.11);
  box('tile:#bcb9b3',0,-.13,-11.71,8.4,.13,4.18);box(wall,0,0,-13.72,8.08,3.12,.16);
  box(brick,-2.724,0,-9.62,2.63,3.12,.18);box(brick,2.81,0,-9.62,2.46,3.12,.18);
  box(brick,.085,2.54,-9.62,2.99,.58,.18); box(cream,-.66,0,-9.62,1.5,.877,.136);
  box(pane,-.66,.877,-9.62,1.5,1.247,.018);box(pane,.085,2.153,-9.62,2.99,.387,.019);
  for(const x of [-1.374,.086,1.54])box(teal,x,0,-9.62,.078,2.54,.125);
  for(const y of [2.115,2.496])box(teal,.085,y,-9.62,2.99,.042,.136);
  box(pine,0,3.12,-11.71,8.4,.153,4.18);
  for(let i=0;i<31;i++)box(oak,0,3.068,-9.752-i*.128,8.08,.054,.084);
  for(const x of [-2.64,.02,2.05])box(cream,x,2.99,-11.677,.078,.084,3.934);
  box('glow:#fff9ef',-4.03,2.14,-11.671,.027,.721,3.908);
  table(-3.35,-11.14,0,1,ink,pine);table(-1.67,-12.84,1,0,'#da5621',dark);
  table(.04,-12.92,1,0,dark,pine);table(-.25,-11,.707,.707,ink,pine,true);
  table(2.81,-11.92,0,1,mint,oak);
  disc(pine,-3.45,-13.31,0,.214,.333);
  for(const s of [-1,0,1])rod(green,[-3.45,.311,-13.31],[-3.45+s*.186,s?1.31:1.715,-13.31],.029,.059,8);
  for(let i=0;i<10;i++){
    const x=-3.365+i%5*1.527, z=-10.64-1.545*Math.floor(i/5);
    rod(iron,[x,3.087,z],[x,2.729,z],.007);
    b.lathe(ink,x,z,2.585,[[.093,0],[.146,.16],[0,.16]],9);grass(x,z,2.706,.243,12);
    for(const s of two)vine(x+.145*s,2.742,z,i+s);
  }
  rod(iron,[0,3.03,-11.571],[0,2.324,-11.571],.018);
  for(let i=0;i<6;i++){
    const p=(r,h)=>[r*cos(i*PI/3),h,-11.571+r*sin(i*PI/3)];
    rod(iron,p(0,2.338),p(.307,2.128),.014);rod(iron,p(.307,2.128),p(.394,2.359),.013);
    b.ball(glow,...p(.394,2.396),.054,.089,.054,6);
  }
}
