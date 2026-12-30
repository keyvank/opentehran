// West A'rabi, Sanaei. The later night shot is the elevation reference;
// the oblique daylight shot resolves the bonds, colours and door lettering.
const tables = [[3.79, -2.7], [3.79, -5.66], [.25, -3.22], [.25, -6.31]];
export const venue = {
  name: 'Dijon restaurant', fa: 'رستوران دیژون',
  photos: ['https://balad.ir/p/5LbAZtHkHR0Jz7/gallery'], // poi_photo-1544696, 1092988 (=1092987), 1093027 menu
  observed: 'Dijon in both scripts on the door, Balad pin on West A’rabi within 6 m of the Sanaei listing. Grey painted running bond and herringbone, three blocked roundels, square black planters, stepped portal and one deep black-trimmed picture window. Globe, track spots, pale walls, paired prints and red pot seen through it.',
  estimated: 'Scaled from the door. Leaf swung in for access, step lines flush, upper floor cropped; condenser position follows the night view. Dining furniture, back of room and print details inferred. Older Alak stained-glass and brick interior photos excluded.',
  width: 10, depth: 8.3, entry: -3.24, eye: [-1.52, 4.85, .037], aim: [-.68, -.6],
  solids: [[0,-8.21,5,.09], [-4.92,-4.5,.08,3.8], [4.92,-4.5,.08,3.8],
    [-4.46,-.79,.54,.24], [1.22,-.79,3.78,.24], [-3.95,-1.62,.03,.68],
    [-4.59,-.34,.27,.25], [-1.91,-.34,.27,.25], [-3.5,-3.96,1.34,.08],
    ...tables.map(([x,z]) => [x,z,.71,.99])],
};

export function draw(b, sign) {
  const {sin,cos,PI,min,max} = Math, E = venue.entry;
  const cream = 'plaster:#fffaf0', grey = 'concrete:#acb4bb', joint = 'concrete:#858e96';
  const ink = '#12151d', iron = 'metal:#262931', chalk = '#f6f5eb', milk = 'glow:#f5fbff';
  const pale = 'plaster:#e7e5df', glass = 'glass:#c5dce1', ash = 'wood:#946747';
  const box = (...p) => b.box(...p), rod = (...p) => b.rod(...p);
  const wall = (key,l,r,y,h,z=-.7,back=-1.02) => box(key,(l+r)/2,y,(back+z)/2,r-l,h,z-back);
  const face = (key,l,r,y,h,z) => b.quad(key,[l,y,z],[r,y,z],[r,y+h,z],[l,y+h,z]);
  box('tile:#c4beb4',0,-.12,-4.15,10,.12,8.3);
  box(pale,0,0,-8.21,9.68,2.76,.18);
  for (const x of [-4.92,4.92]) box(pale,x,0,-4.66,.16,2.76,7.28);
  box(cream,0,2.76,-4.66,10,1.66,7.28);
  wall(cream,-5,-4.09,0,2.55); wall(cream,-2.39,-1.78,0,2.55);
  wall(cream,-4.09,-2.39,2.175,.375);
  wall(pale,-1.78,.375,0,2.55); wall(pale,3.525,5,0,2.55);
  wall(pale,.375,3.525,0,1.125); wall(pale,.375,3.525,2.4,.15);
  wall(cream,-5,5,2.55,1.19); wall('stone:#decfc1',-5,5,3.74,.68);
  for (const [x,w] of [[-3.23,1.65],[1.68,2.82]]) {
    box('#34333a',x,3.74,-.695,w,.65,.025);
    for (let u=-w/2; u<=w/2; u+=.103) box(iron,x+u,3.74,-.654,.016,.65,.035);
    for (const s of [-1,1]) box('stone:#e4d7c9',x+s*w/2,3.74,-.654,.068,.66,.097);
  }
  // Diagonal stone setts between the lane and the recessed wall.
  b.floor('#777270',0,-.35,10,.7,.002);
  for (let i=0;i<5;i++) for (let j=0;j<40;j++) {
    const x=-4.875+j*.25+i%2*.125, z=-.125-i*.125;
    if (x>4.9) continue;
    b.quad(['stone:#a59b93','stone:#b0a7a1','stone:#a99f99'][(j*7+i*i)%3],
      [x-.121,.004,z],[x,.004,z+.121],[x+.121,.004,z],[x,.004,z-.121]);
  }
  for(const z of [-1.155,-1.47]) {
    b.floor('stone:#afaaa1',E,z,1.688,.314,.003);
    b.floor('metal:#58575a',E,z+.132,1.69,.041,.005);
  }
  // Painted brick skins over a recessed bed. The weave uses 3:1 headers,
  // clipped to the opening rather than covering the glass with a texture.
  function brick(l,r,y,h,z,raised=false) {
    const tint = sin(l*47+y*91), k = tint>.62 ? 'concrete:#b1b8bf' : tint<-.7 ? 'concrete:#a7afb6' : grey;
    l+=.003; r-=.003; y+=.003; z+=tint*.002;
    face(k,l,r,y,h-.006,z);
    if (raised) {
      b.quad(joint,[l,y,z],[r,y,z],[r,y,z-.015],[l,y,z-.015]);
      b.quad(k,[l,y,z-.015],[l,y,z],[l,y+h-.006,z],[l,y+h-.006,z-.015]);
    }
  }
  const panel = (l,r,y,h,z) => wall(joint,l,r,y,h,z-.009,-.714);
  function course(l,r,y,h,z,count) {
    panel(l,r,y,h,z);
    const w=(r-l)/count;
    for(let i=0;i<count;i++) brick(l+i*w,l+(i+1)*w,y,h,z);
  }
  for (const [l,r,n,across] of [[-5,-4.78,34,1],[-1.78,-.375,34,6],[4.275,5,34,3],[-.375,4.275,5,21]]) {
    panel(l,r,0,n*.075,-.587);
    const w=(r-l)/across;
    for(let j=0;j<n;j++) for(let i=-(j%2)*.5;i<across;i++)
      brick(max(l,l+i*w),min(r,l+(i+1)*w),j*.075,.075,-.587,true);
  }
  for(const [l,r,y,h] of [[-.375,.375,.45,2.1],[3.525,4.275,.45,2.1],[.375,3.525,.45,.675],[.375,3.525,2.4,.15]])
    panel(l,r,y,h,-.622);
  for(let i=-2;i<62;i++) for(let j=-2;j<28;j++) {
    const d=(i-j+60)%6;
    if(d!==0 && d!==5) continue;
    const l=max(i,0), r=min(62,i+(d===0?3:1)), a=max(j,0), c=min(28,j+(d===0?1:3));
    if(r<=l || c<=a) continue;
    const piece=(u,v,p,q)=>brick(-.375+u*.075,-.375+v*.075,.45+p*.075,(q-p)*.075,-.622,true);
    if(r<=10 || l>=52 || c<=9 || a>=26) piece(l,r,a,c);
    else if(l<10) piece(l,10,a,c);
    else if(r>52) piece(52,r,a,c);
    else if(a<9) piece(l,r,a,9);
    else if(c>26) piece(l,r,26,c);
  }
  course(-.375,4.275,.375,.075,-.559,62);
  course(-5,5,2.55,.09,-.534,132);
  course(-5,5,3.58,.16,-.615,132);
  for(const [l,r,y,n,z] of [[-4.78,-4.7,0,34,-.535],[-1.86,-1.78,0,34,-.535],[-1.78,-1.59,2.64,13,-.643],
    [-4.31,-4.09,0,29,-.569],[-2.39,-2.17,0,29,-.569],[-.45,-.375,.375,29,-.552],[4.275,4.35,.375,29,-.552]]) {
    panel(l,r,y,.075*n,z);
    for(let j=0;j<n;j++) brick(l,r,y+j*.075,.075,z);
  }
  course(-4.31,-2.17,2.175,.105,-.565,29);
  // Three filled-in portholes, still with individual dark voussoirs.
  for (const x of [-.3,1.53,3.33]) for(let i=0;i<30;i++) {
    const p=(j,r,z)=>[x+r*cos(j*PI/15),3.06+r*sin(j*PI/15),z];
    const a=i+.022, c=i+.978;
    b.quad('#363b46',p(a,.277,-.642),p(a,.363,-.642),p(c,.363,-.642),p(c,.277,-.642));
    for (const r of [.277,.363]) b.quad(iron,p(a,r,-.701),p(a,r,-.642),p(c,r,-.642),p(c,r,-.701));
  }
  // Black hood, rolled edge and box reveal to the single dining-room pane.
  box(ink,1.95,2.622,-.538,3.29,.274,.32);
  box(iron,1.95,2.89,-.53,3.31,.024,.35);
  rod(iron,[.32,2.658,-.384],[3.58,2.658,-.384],.049,.049,12);
  for(const s of [-1,1]) {
    box(iron,1.95+s*1.548,1.115,-.736,.079,1.293,.45);
    box(ash,1.95+s*1.505,1.148,-.9,.024,1.208,.055);
    box(iron,1.95+s*1.595,2.347,-.53,.036,.34,.075);
  }
  box(ink,1.95,2.327,-.762,3.04,.073,.408);
  box(iron,1.95,2.399,-.581,3.171,.148,.118);
  box('#d7d5c6',1.95,2.448,-.518,3.07,.024,.016);
  for (let i=0;i<42;i++) face(i%3?'#3f424b':'#383b43',.375+i*.075,.443+i*.075,2.549,.082,-.511);
  box(iron,1.95,1.072,-.74,3.225,.083,.578);
  box(ash,1.95,1.155,-.863,3.015,.026,.26);
  face(glass,.436,3.464,1.168,1.17,-.897);
  // Square-cut دیژون: the plaque has connected یژ and round raised dots.
  box(ink,E,2.64,-.643,1.29,.56,.117);
  const letter=(u,v,w,h)=>box(milk,E+(u+w/2-106)*.005,2.798+v*.005,-.573,w*.005,h*.005,.027);
  for (const g of [[0,0,50,10],[0,10,11,30],[39,10,11,30],[58,0,28,10],[75,10,11,30],
    [63,20,12,8],[63,28,8,4],[63,32,12,8],[94,0,27,10],[111,10,10,30],[121,15,40,10],
    [152,25,9,15],[169,0,44,10],[202,10,11,20],[169,30,44,10]]) letter(...g);
  for(const [u,v] of [[25,54],[111,46],[121,46],[116,54],[137,5],[147,5]]) {
    const x=E+(u-106)*.005,y=2.798+v*.005;
    rod(milk,[x,y,-.59],[x,y,-.558],.022,.022,10);
  }
  rod(iron,[E-.34,3.2,-.68],[E-.26,3.59,-.68],.007);
  // Service riser, surface-mounted junction and camera at the left return.
  for(const x of [-4.967,-4.923]) rod(iron,[x,.14,-.558],[x+.037,3.74,-.627],.008);
  box('#b7b7b0',-4.882,2.952,-.648,.147,.152,.117);
  rod('#aaa8a1',[-4.846,3.04,-.601],[-4.766,2.991,-.505],.019);
  rod('#dedbd1',[-4.767,3.01,-.514],[-4.66,2.971,-.453],.046);
  rod(ink,[-4.67,2.973,-.46],[-4.651,2.967,-.446],.032);
  for (const s of [-1,1]) {
    const r=E+s*.847;
    for(let i=0;i<29;i++) for(let j=0;j<2;j++) {
      const y=i*.075+.002, z=-.573-j*.197;
      b.quad(grey,[r,y,z],[r,y,z-.192],[r,y+.07,z-.192],[r,y+.07,z]);
    }
    for (const u of [.688,.825]) box(ink,E+s*u,0,-.93,.027,2.158,.085);
    face(glass,E+s*.755-.067,E+s*.755+.067,.04,2.085,-.933);
    box(iron,E+s*.756,0,-.936,.133,.046,.078);
    const x=E+1.35*s;
    rod(iron,[x,2.415,-.71],[x,2.415,-.602],.043);
    rod('glow:#ffd398',[x,2.415,-.608],[x,2.415,-.594],.031);
  }
  box(ink,E,2.128,-.934,1.68,.047,.09);
  b.disc(milk,E,-.749,2.165,.047,.047,.012);
  // The door is swung in 90 degrees. Both geometric signatures and the
  // small two-line hours card are on its street face, now facing +X.
  box(ink,-3.95,.017,-1.602,.054,2.106,1.338);
  rod(iron,[-4.047,.965,-2.195],[-3.93,.965,-2.195],.026);
  rod(ink,[-4.047,.965,-2.195],[-4.047,.965,-2.05],.014);
  const decal=(u,v,w,h,k=chalk)=>box(k,-3.921,v,-1.602-u,.005,h,w);
  for(const s of [-1,1]) {
    decal(.217*s,1.468,.007,.224); decal(0,1.58+s*.112,.44,.007);
    decal(.12*s,1.24,.004,.132); decal(0,1.306+s*.066,.24,.004);
    b.disc(iron,-3.95,-.957,1.01+s*.76,.027,.027,.14,8);
  }
  decal(0,1.58,.398,.005);
  for (const [i,rows] of ['111101101111','010000010010010','010000010010110','111101101111','111101101101',
    '010000101101111','000000111011111','000000001001111','000000101111111','000000111001111'].entries()) {
    const str=rows.padStart(15,'0');
    for(let j=0;j<15;j++) if(str[j]==='1') decal((i%5-2)*.076+(j%3-1)*.018,
      (i<5?1.602:1.494)+(4-Math.floor(j/3))*.014,.018,.014,i%5===2?'#f0b52c':chalk);
  }
  for (const [u,v] of [[-.007,1.545],[.007,1.545],[0,1.557]])
    rod('#f0b52c',[-3.924,v,-1.62+u],[-3.917,v,-1.62+u],.006);
  for(const [y,t] of [[1.33,'۱۲ - ۱۶:۰۰'],[1.277,'۱۹ - ۲۳:۳۰']])
    sign(-3.917,y,-1.602,.189,.04,t,'','transparent','#f2f0e9',PI/2);
  // Fan grille, hooded vent blades, bracket lights on the cornice.
  box('#e0ded1',4.458,2.98,-.482,.923,.65,.351);
  rod('#373a40',[4.326,3.303,-.316],[4.326,3.303,-.299],.255,.255,32);
  for(let i=0;i<24;i++) {
    const p=(j,r)=>[4.326+r*cos(j*PI/12),3.303+r*sin(j*PI/12),-.292];
    for(let r=.04;r<.266;r+=.023) b.quad('#c6c5ba',p(i,r),p(i,r+.006),p(i+1,r+.006),p(i+1,r));
  }
  box(iron,3.996,3.024,-.481,.008,.552,.255);
  for(let i=0;i<6;i++) box('#cbcabd',3.988,3.021,-.602+i*.049,.013,.554,.007);
  for(let i=0;i<8;i++) {
    const a=PI*i/4;
    rod('#d3d4c9',[4.326,3.303,-.289],[4.326+.257*cos(a),3.303+.257*sin(a),-.289],.004,.004,4);
  }
  rod('#babaae',[4.326,3.303,-.298],[4.326,3.303,-.281],.032);
  for(const x of [4.118,4.793]) box('metal:#c7c6bb',x,2.949,-.494,.052,.034,.422);
  box('#959891',4.729,3.487,-.305,.164,.027,.023);
  box(iron,-.765,2.64,-.613,.26,.324,.183);
  for(let i=0;i<4;i++) box(grey,-.765,2.704+i*.085,-.496,.273,.014,.132);
  for(const x of [-.85,2.43]) {
    box(iron,x,3.62,-.54,.166,.043,.194);
    box(milk,x,3.61,-.488,.127,.013,.087);
  }
  // Flared square pots. Variegated, drooping leaves round upright spears.
  function foliage(x,y,z,r,n) {
    for(let i=0;i<n;i++) {
      const a=i*2.4+x, tall=i%5===0 || n<25, h=tall?1.47+.31*sin(i):.73+.24*cos(i*7);
      const reach=tall?.52+.28*cos(i*6):.84+.16*sin(i*3);
      const p=(t,s)=>{
        const u=reach*t+(tall?.02:.14)*(1-t), bend=tall?.18*t*t:sin(PI*t)*.46-.87*t*t;
        return [x+r*(u*cos(a)-s*sin(a)),y+r*(h*t+bend),z+r*(u*sin(a)+s*cos(a))];
      };
      for(let j=0;j<3;j++) {
        const w=tall?.105:.084, v=j===2?.003:w, t=j/3, u=(j+1)/3;
        const k=['#28592b','#5b8736','#85a74c','#31652c','#7d9849'][i%5];
        b.quad(k,p(t,-w),p(t,w*.7),p(u,v*.7),p(u,-v));
        b.quad(i%3?'#acbd72':k,p(t,w*.7),p(t,w),p(u,v),p(u,v*.7));
      }
    }
  }
  for(const x of [-4.59,-1.91]) {
    const p=(i,w,y)=>[x+([1,2].includes(i%4)?w:-w),y,-.34+(i%4<2?w:-w)];
    for(let i=0;i<4;i++) for(const [r,y,R,Y] of [[.214,.006,.177,.104],[.177,.104,.255,.409]])
      b.quad(ink,p(i,r,y),p(i+1,r,y),p(i+1,R,Y),p(i,R,Y));
    box(iron,x,.409,-.34,.515,.019,.515); b.floor('#332c23',x,-.34,.473,.473,.43);
    foliage(x,.444,-.34,.323,73);
  }
  // Through the glass: the low cross beam, globe and angled track heads.
  box(cream,0,2.59,-5.98,9.68,.17,.33);
  wall(pale,-4.84,-2.16,0,2.76,-3.88,-4.04);
  wall('brick:#eceae3',-4.83,-2.172,0,.794,-3.85,-3.89);
  box(cream,-3.499,.794,-3.845,2.679,.041,.096);
  // Pale lozenge mesh glimpsed through the narrow right-hand sidelight.
  box(chalk,-2.63,1.016,-3.853,.847,1.451,.071);
  for(let i=-6;i<=6;i++) for(let j=-10;j<=10;j++) if((i+j)%2===0) {
    const x=-2.63+.061*i, y=1.74+.067*j;
    b.quad('#a2a19b',[x-.028,y,-3.816],[x,y+.032,-3.816],[x+.028,y,-3.816],[x,y-.032,-3.816]);
  }
  for(const x of [1.29,-3.18]) {
    const z=x>0?-1.49:-2.69;
    rod(iron,[x,2.76,z],[x,2.348,z],.007);
    b.ball(milk,x,2.23,z,.137,.137,.137,16);
  }
  for(const x of [3.51,-.14]) {
    box(iron,x,2.727,-4.55,.034,.033,6.35);
    for(const z of [-1.85,-2.89,-3.45,-4.22,-4.68,-5.02,-5.36,-5.68,-6.55,-7.47]) {
      const d=x>0?.079:-.069;
      rod(iron,[x,2.732,z],[x,2.68,z],.011,.011,5);
      rod(ink,[x,2.68,z],[x+d,2.562,z],.042,.042,8);
      rod('glow:#fff1ce',[x+d,2.559,z],[x+d*1.1,2.548,z],.033,.033,7);
    }
  }
  box(cream,4.76,.006,-6.52,.157,2.754,.325);
  for(const z of [-4.94,-5.73,-7.66]) {
    box(ash,4.788,1.607,z,.09,.837,.625);
    box('#f3e4c8',4.735,1.634,z,.026,.783,.571);
    box('#edd1a0',4.717,1.708,z,.016,.635,.454);
    for(let i=0;i<65;i++) {
      const y=1.756+.236*(1+sin(i*4+z)), u=z+cos(i*13+z)*.158, v=u+.059*sin(i*2);
      b.quad(i%3?'#ae845d':'#785944',[4.706,y,u],[4.706,y+.014,u],[4.706,y+.073,v],[4.706,y+.067,v]);
    }
  }
  box(ash,1.95,1.086,-1.069,3.174,.065,.318);
  for(const x of [1.34,3.46]) {
    b.lathe('#ad3525',x,-1.086,1.151,[[.068,0],[.091,.139],[.098,.14],[.098,.163],[.077,.163]],12);
    foliage(x,1.298,-1.086,x>2?.31:.204,22);
  }
  b.disc('#423729',1.936,-1.096,1.151,.084,.084,.218,10);
  for(const [x,z] of tables) {
    box('wood:#bb9876',x,.715,z,1.402,.052,.808);
    for(const s of [-1,1]) {
      box(iron,x+s*.533,0,z,.068,.715,.57);
      for(const u of [x-.349,x+.349]) {
        const v=z+s*.691;
        box('fabric:#827464',u,.406,v,.445,.069,.439);
        for(const t of [-1,1]) {
          box(iron,u+t*.181,0,v+s*.179,.03,.811,.031);
          box(iron,u+t*.181,0,v-s*.176,.03,.41,.031);
        }
        for(let i=-2;i<2;i++) {
          const p=(j,y)=>[u+j*.112,y,v+s*(.218-.013*j*j+.18*(y-.669))];
          b.quad(ash,p(i,.669),p(i+1,.669),p(i+1,.862),p(i,.862));
          b.quad(iron,p(i,.661),p(i+1,.661),p(i+1,.669),p(i,.669));
        }
      }
    }
    box(ink,x,.767,z,.115,.118,.053);
    for(let i=-4;i<4;i++) {
      const top=k=>[x+k*.014,.904-.0012*k*k,z+.026];
      b.quad(ink,[x+i*.014,.882,z+.026],[x+(i+1)*.014,.882,z+.026],top(i+1),top(i));
    }
    face(chalk,x-.036,x+.036,.793,.065,z+.027);
    for(let i=-5;i<5;i++) for(let j=0;j<10;j++) if(sin(i*47+j*21)>.05)
      face(ink,x+i*.006,x+(i+1)*.006,.797+j*.0057,.0057,z+.028);
    sign(x,.871,z+.029,.071,.016,'','MENU','transparent','#e2b14c',0);
  }
}
