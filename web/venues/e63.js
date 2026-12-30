export const venue = {
  name: 'The Godfather Cafe', fa: 'کافه پدرخوانده',
  photos: [
    'https://www.cafeyab.com/guide/cafe-godfather', // listing page, viewed 3 gallery photos: -149, -152, -153
    'https://www.cafeyab.com/upload/media/original/./j/p/-149.jpg', // barrel-vault hall, brick-slice pier, TV wall
    'https://www.cafeyab.com/upload/media/original/./j/p/-153.jpg', // stair landing, long table, poster wall
    'https://www.cafeyab.com/upload/media/original/./j/p/-152.jpg', // framed "The Godfather Cafe" oval emblem poster
  ],
  observed: 'CafeYab listing "کافه پدرخوانده" at 35.7011618, 51.4131295, Enghelab SE corner of Kolej, No. 876 (roster pin ~90 m east), matching the Godfather Cafe at Enghelab/Kolej; described as three floors: Wanted cinema hall, Hamartia theatre hall, science-fiction gallery, in a former Pahlavi boutique. Photo -149: barrel-vaulted hall with warm white plaster vault and dark curved timber ribs; floor-to-vault pier clad in thick projecting brick/stone slices; left wall of stacked stone/wood slabs carrying a wide blue-lit TV; brick rear wall with brick pilasters, burgundy-curtained opening, glowing amber framed picture, doorway to a bar alcove; round pedestal and barrel tables, barrel stools, dark bentwood chairs, big ring chandelier with exposed bulbs and star-burst sconces; right corridor with bright window and red flowers on a timber console. Photo -153: timber stair with turned newel and balustrade, tall barred window, large potted monstera, long oval dark-wood communal table with yellow cup, round pedestal tables and bentwood chairs, red patterned poster wall with framed graphics and TV, tiered white crystal chandelier, brick-and-plaster walls. Photo -152: framed oval "The Godfather Cafe" Brando-emblem poster.',
  estimated: 'Only interiors were photographed; the street frontage is understated (plain plaster/brick wall with a dark timber doorway). The two CafeYab interiors appear to be different floors; both are compressed into one ground-floor hall with the stair rising to an unseen upper floor. Exterior, upper landing, bar alcove shelving, poster contents, TV/fish-tank image, exact table positions and Persian pattern motifs are simplified or inferred. No generic exterior claimed.',
  width: 9.4, depth: 13.6, entry: 0,
  eye: [0.05, -0.95, 0.055], aim: [0.35, -9.2],
  solids: [
    [-4.61,-6.8,.12,6.8],[4.61,-6.8,.12,6.8],[0,-13.51,4.7,.12],
    [-1.76,-12.69,2.86,.12],[3.61,-12.69,1.1,.12],
    [-2.78,-.09,1.93,.12],[2.78,-.09,1.93,.12],
    [1.08,-13.05,.06,.55],[2.52,-13.05,.06,.55],
    [1.55,-4.2,.68,.68],[-3.92,-2.35,.6,1.86],[-3.15,-.42,.29,.29],
    [-2.0,-6.4,1.05,1.95],[3.45,-1.8,.78,.78],
    [-1.15,-2.65,1.02,1.02],[.6,-7.55,1.02,1.02],[-1.35,-9.85,1.02,1.02],
    [2.95,-9.55,1.02,1.02],[-.25,-11.15,1.02,1.02],
    [-3.8,-6.15,.95,.95],[-3.7,-10.6,.95,.95],[4.22,-8.5,.42,1.0],
  ],
};
export function draw(b, sign) {
  const {sin, cos, PI, floor} = Math, tau=2*PI;
  const box=(...a)=>b.box(...a);
  const rod=(k,a,c,r=.02,e=r,n=6)=>b.rod(k,a,c,r,e,n);
  const f=i=>{const s=sin(i*127.1+311.7)*43758.5453; return s-floor(s);};
  const pick=(a,i)=>a[floor(f(i)*a.length)%a.length];
  const faceZ=(k,x,y,z,w,h)=>b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  const faceX=(k,x,y,z,w,h)=>b.quad(k,[x,y,z-w/2],[x,y,z+w/2],[x,y+h,z+w/2],[x,y+h,z-w/2]);
  const wood='wood:#452718', dark='wood:#2f1a11', oak='wood:#6a3a24';

  // Dark plank floor with visible seams, and a heavy timber ceiling vault.
  box('wood:#2a140d',0,-.11,-6.8,9.4,.09,13.6);
  const plank=['wood:#5c2c1a','wood:#65311e','wood:#552618','wood:#6b3823'];
  for(let i=0;i<28;i++) box(plank[i%4],-4.6+(i+.5)*9.2/28,-.02,-6.8,9.2/28-.004,.02,13.58);
  const vx=i=>-4.6+9.2*i/10, vy=i=>2.85+1.6*cos(PI*vx(i)/9.2);
  for(let i=0;i<10;i++) b.quad('plaster:#ead8c7',[vx(i),vy(i),-.02],[vx(i+1),vy(i+1),-.02],
    [vx(i+1),vy(i+1),-12.7],[vx(i),vy(i),-12.7]);
  for(const z of [-.5,-3.3,-6.1,-8.9,-11.7]) {
    for(let i=0;i<10;i++) rod('wood:#472818',[vx(i),vy(i)-.10,z],[vx(i+1),vy(i+1)-.10,z],.075,.075,6);
    for(const s of [-1,1]) box('wood:#3a2013',s*4.5,2.62,z,.24,.2,.3);
  }
  rod('wood:#3e2114',[0,4.34,-.1],[0,4.34,-12.6],.085,.085,6);

  // Shell: old brick side walls, plastered front, brick rear with bar alcove.
  box('brick:#8d4735',-4.61,0,-6.8,.18,4.6,13.6);
  box('brick:#843c2e',4.61,0,-6.8,.18,4.6,13.6);
  box('plaster:#b88f7c',-2.775,0,-.09,3.85,4.6,.18);
  box('plaster:#b88f7c',2.775,0,-.09,3.85,4.6,.18);
  box('plaster:#b88f7c',0,2.55,-.09,1.7,2.05,.18);
  box('brick:#8c3d31',-1.76,0,-12.69,5.72,4.6,.18);
  box('brick:#8c3d31',3.59,0,-12.69,2.22,4.6,.18);
  box('brick:#8c3d31',1.8,2.35,-12.69,1.44,2.25,.18);
  box('brick:#78352a',0,0,-13.51,9.4,4.6,.18);
  box('plaster:#b78978',4.515,.02,-1.15,.04,2.68,2.05);
  box('plaster:#aa7968',4.515,.02,-5.1,.04,2.2,1.2);
  // Understated doorway (unobserved exterior) with timber frame and stone threshold.
  for(const s of [-1,1]) box(dark,s*.91,0,-.07,.14,2.68,.32);
  box(dark,0,2.55,-.07,1.96,.15,.32);
  box('stone:#8a7c6e',0,0,-.14,1.72,.015,.34);
  for(const s of [-1,1]) box('brick:#8a4333',s*2.78,0,-.20,3.82,1.02,.05);
  // Bar alcove behind the rear doorway.
  box('plaster:#263a2f',1.08,0,-13.05,.06,2.42,.95);
  box('plaster:#263a2f',2.52,0,-13.05,.06,2.42,.95);
  box('plaster:#221914',1.8,2.34,-13.05,1.5,.08,.95);
  for(const x of [1.02,2.58]) box(oak,x,0,-12.57,.13,2.47,.26);
  box(oak,1.8,2.35,-12.57,1.69,.15,.26);
  for(const y of [.95,1.33,1.72]) {
    box(oak,1.8,y,-13.30,1.16,.045,.22);
    for(let i=0;i<3;i++) {
      const x=1.32+i*.45+.04*sin(i*5+y);
      b.lathe(i%3?'#6e4b25':i%2?'#2f5d48':'#8e3d2c',x,-13.24,y+.045,
        [[0,0],[.036,0],[.041,.14],[.018,.2],[.018,.27],[0,.285]],6);
    }
  }
  box('wood:#3a2115',1.8,0,-12.93,1.34,.99,.40);
  box('wood:#24130d',1.8,.99,-12.9,1.44,.07,.48);
  box('metal:#8d7448',1.8,.82,-12.68,1.25,.035,.035);
  box('glow:#ffd897',1.8,2.10,-13.05,.26,.16,.10);
  sign(1.8,2.99,-12.57,1.95,.36,'کافه پدرخوانده','The Godfather Cafe','#2b1910','#efd7a4',0);

  // Stair-well window (left) and bright daylit corridor window (right), both barred.
  box('glow:#dcecef',-4.53,1.32,-2.6,.06,1.75,1.1);
  for(const y of [1.28,3.07]) box('metal:#282321',-4.46,y,-2.6,.07,.07,1.2);
  for(const z of [-3.16,-2.6,-2.04]) box('metal:#282321',-4.46,1.32,z,.06,1.75,.055);
  for(const y of [1.85,2.45]) box('metal:#282321',-4.45,y,-2.6,.07,.045,1.12);
  box('glow:#f6e4bd',4.53,.65,-8.5,.06,2.5,1.8);
  for(const y of [.60,3.10]) box('metal:#2e2925',4.46,y,-8.5,.07,.075,1.9);
  for(const z of [-9.4,-8.5,-7.6]) box('metal:#2e2925',4.46,.65,z,.06,2.5,.06);
  for(const y of [1.42,2.2]) box('metal:#2e2925',4.45,y,-8.5,.07,.045,1.82);

  // Left wall: stacked slab cladding and the blue-lit screen (TV/aquarium image).
  const slab=['wood:#9a6b4c','stone:#8d755e','wood:#a97c5b','wood:#7e604c','stone:#a08366'];
  for(let r=0;r<7;r++) for(let c=0;c<11;c++) {
    const i=r*17+c*3.1, z=-4.38-c*.43, y=.10+r*.417;
    box(pick(slab,i),-4.47+.018*sin(i),y,z,.10+.035*f(i*2),.37+.04*sin(i*1.7),.36+.05*cos(i*3));
  }
  box('metal:#1a1615',-4.38,1.23,-6.15,.11,1.06,1.72);
  faceX('glow:#2d7ec2',-4.32,1.31,-6.15,1.57,.90);
  faceX('glow:#55a8dc',-4.317,1.48,-6.27,.86,.44);
  for(const [z,y,s] of [[-6.65,1.7,1],[-6.3,1.55,-1],[-5.72,1.92,1],[-6.0,1.42,-1]]) {
    const x=-4.312;
    b.quad('#174b73',[x,y,z],[x,y+.09,z+.07*s],[x,y,z+.16*s],[x,y-.035,z+.07*s]);
  }
  for(const [z,y] of [[-6.8,1.42],[-5.55,1.96],[-5.45,1.5]]) b.ball('glass:#bfe6f2',-4.308,y,z,.025,.025,.025,4);

  // Iconic brick-slice pier rising to the vault.
  const pc=[[1.55,-4.2]], brickPal=['brick:#a85137','brick:#b96a4d','brick:#8f3f2b','brick:#c58a68','brick:#b15f45','brick:#9e6a52'];
  box('brick:#82402f',1.55,0,-4.2,.88,4.42,.88);
  for(const [px,pz] of pc) for(let face=0;face<4;face++) for(let r=0;r<11;r++) for(let c=0;c<3;c++) {
    const i=face*113+r*19+c*7.3, h=.33+.045*f(i*1.3), y=.05+r*.397;
    const along=-.46+.154+c*.306+(f(i+.7)-.5)*.035, w=.285+.04*f(i*2.1), d=.09+.15*f(i*3.3);
    const k=pick(brickPal,i);
    if(face===0) box(k,px+along,y,pz+.46+d/2,w,h,d);
    if(face===1) box(k,px+along,y,pz-.46-d/2,w,h,d);
    if(face===2) box(k,px-.46-d/2,y,pz+along,d,h,w);
    if(face===3) box(k,px+.46+d/2,y,pz+along,d,h,w);
  }

  // Timber staircase along the left wall with turned newels, balusters and handrail.
  const run=.25, rise=.18;
  for(let i=0;i<13;i++) {
    const y=(i+1)*rise, z=-.55-run*(i+.5);
    box('plaster:#927463',-3.925,0,z,1.12,Math.max(.03,y-.045),run);
    box('wood:#55301e',-3.925,y-.045,z,1.15,.045,run+.015);
  }
  box('plaster:#8a6b5b',-3.925,0,-4.15,1.12,2.30,.68);
  box('wood:#4b2918',-3.925,2.30,-4.15,1.15,.10,.72);
  rod(wood,[-3.34,.03,-.42],[-3.34,2.42,-3.88],.085,.085,6);
  const newel=(z,yb)=>b.lathe('wood:#3c2115',-3.33,z,yb,
    [[.075,0],[.095,.08],[.055,.18],[.07,.35],[.05,.5],[.08,.63],[.05,.74],[.065,.9],[.085,1.0],[0,1.06]],8);
  newel(-.42,0); newel(-4.05,2.38);
  rod(wood,[-3.33,.98,-.55],[-3.33,3.20,-3.8],.042,.042,6);
  for(let i=0;i<13;i++) {
    const z=-.55-run*(i+.5), y=(i+1)*rise;
    rod(wood,[-3.33,y,z],[-3.33,y+.88,z],.017,.017,5);
    b.ball(wood,-3.33,y+.13,z,.034,.034,.034,6);
  }
  rod(wood,[-4.5,3.29,-4.47],[-3.33,3.29,-4.47],.04,.04,6);
  for(let i=0;i<4;i++) rod(wood,[-4.42+i*.34,2.40,-4.47],[-4.42+i*.34,3.29,-4.47],.017,.017,5);

  // Large potted monstera at the foot of the stairs.
  b.lathe('#352e29',-3.15,-.42,0,[[.19,0],[.23,.34],[.20,.38],[.18,.37]],10);
  b.disc('#2a2019',-3.15,-.42,.34,.185,.185,.025,10);
  const leafCol=['#2f6d35','#3e8241','#265a2d','#4a8e4b'];
  const leaf=(cx,cy,cz,ang,len,w,i)=>{
    const dx=sin(ang), dz=cos(ang), px=cos(ang), pz=-sin(ang);
    const tip=[cx+dx*len,cy+.12*sin(i*2),cz+dz*len];
    const l=[cx+.45*len*px+dx*.48*len,cy+.04,cz+.45*len*pz+dz*.48*len];
    const r=[cx-.45*len*px+dx*.48*len,cy+.04,cz-.45*len*pz+dz*.48*len];
    b.quad(leafCol[i%4],[cx,cy,cz],l,tip,r);
    b.quad(leafCol[(i+1)%4],[cx,cy,cz],r,tip,l);
    rod('#1f4726',[cx,cy,cz],tip,.012,.005,4);
  };
  for(let i=0;i<9;i++) {
    const a=i*2.41+.4, h=1.15+.68*f(i*4.2), reach=.18+.22*f(i*5.1);
    const cx=-3.15+reach*cos(a), cz=-.42+reach*sin(a), cy=h;
    rod('#3b5a2e',[-3.15,.34,-.42],[cx,cy,cz],.022,.013,5);
    leaf(cx,cy,cz,PI+a*.55,.34+.16*f(i*7),.33,i);
  }

  // Rear wall: brick pilasters, curtained window, amber framed art, Godfather emblem poster.
  for(const x of [-4.05,-2.35]) {
    box('brick:#984837',x,0,-12.47,.34,3.12,.24);
    box('wood:#3b2114',x,3.12,-12.47,.42,.13,.32);
    box('wood:#3b2114',x,.02,-12.47,.4,.12,.3);
  }
  box('wood:#3f2316',-3.2,.78,-12.50,1.38,.11,.2);
  box('wood:#3f2316',-3.2,2.63,-12.50,1.38,.10,.16);
  for(const x of [-3.84,-2.56]) box('wood:#3f2316',x,.78,-12.50,.09,1.95,.14);
  box('#1e1411',-3.2,.88,-12.56,1.14,1.72,.05);
  const cur=['fabric:#5c1d22','fabric:#471519','fabric:#6d2428'];
  for(const s of [-1,1]) for(let i=0;i<5;i++) {
    const z=-12.44-.025*(i%2), x=-3.2+s*(.13+i*.105);
    box(cur[(i+s+2)%3],x,.88,z,.095,1.72,.08);
  }
  rod('metal:#241d19',[-3.82,2.68,-12.44],[-2.58,2.68,-12.44],.025,.025,6);
  b.lathe('glow:#ffd995',-3.2,2.37,-12.42,[[.035,0],[.06,.07],[.03,.14],[0,.17]],8);
  // Amber backlit framed artwork.
  box('wood:#361d12',-1.02,1.20,-12.55,1.28,1.48,.08);
  faceZ('glow:#df8c2e',-1.02,1.29,-12.50,1.08,1.30);
  faceZ('glow:#f4b452',-1.02,1.42,-12.495,.84,.62);
  const sil='#2a1710';
  box(sil,-1.02,1.32,-12.49,.34,.52,.012); // coat/shoulders
  box(sil,-1.02,1.84,-12.49,.17,.20,.012);
  box(sil,-1.02,1.98,-12.49,.31,.045,.014);
  box(sil,-1.02,2.03,-12.49,.17,.10,.012);
  // Framed "The Godfather Cafe" oval emblem poster (from photo -152).
  const gx=.42, gy=2.16, gz=-12.54;
  box('wood:#3a1d12',gx,1.22,gz,1.36,1.90,.08);
  faceZ('#3f241b',gx,1.30,gz+.045,1.18,1.74);
  for(const [x,y,w,h,k] of [[gx-.34,2.75,.42,.34,'#8e5d37'],[gx+.34,2.72,.42,.38,'#7c3a2b'],
    [gx-.40,1.48,.30,.34,'#5b3726'],[gx+.38,1.52,.32,.36,'#8d5734']])
    faceZ(k,x,y,gz+.049,w,h);
  b.ball('#e6d7b2',gx,gy,gz+.06,.335,.815,.018,10);
  b.ball('#2a1c18',gx,2.47,gz+.085,.255,.425,.014,8);
  b.ball('#c38f62',gx,2.49,gz+.10,.128,.178,.012,8);
  b.ball('#17110f',gx,2.64,gz+.105,.14,.09,.012,6);
  box('#17110f',gx,2.17,gz+.105,.34,.19,.02);
  box('#e6dcc6',gx,2.31,gz+.118,.07,.12,.012);
  box('#17110f',gx,2.30,gz+.128,.15,.038,.014);
  box('#4a2f22',gx,2.43,gz+.115,.095,.018,.012);
  for(const s of [-1,1]) box('#2a1b14',gx+s*.055,2.55,gz+.116,.045,.015,.01);
  b.ball('#d8c69c',gx,1.72,gz+.075,.285,.30,.012,8);
  sign(gx,1.75,gz+.092,.56,.14,'','The Godfather','transparent','#18110e',0);
  sign(gx,1.54,gz+.092,.40,.15,'','Cafe','transparent','#18110e',0);
  // Red patterned poster wall to the right of the bar door, with small framed prints.
  box('plaster:#9e3f34',3.58,.85,-12.57,1.78,2.0,.05);
  for(let r=0;r<4;r++) for(let c=0;c<5;c++) {
    const x=3.53+(c-2)*.33, y=1.04+r*.44;
    faceZ(r%2?'#d2a085':'#c88d75',x,y,-12.54,.16,.24);
    faceZ('#9e3f34',x,y+.035,-12.535,.10,.17);
  }
  for(const [x,y,w,h,k] of [[3.22,2.54,.46,.62,'#4b4a3d'],[3.88,2.32,.42,.58,'#6a3a2a'],[3.55,1.52,.58,.46,'#2f4a4a']]) {
    box('wood:#2f1b12',x,y,w+.1,h+.1,.07);
    faceZ(k,x,y+.045,-12.50,w-.02,h-.02);
    faceZ(k==='#2f4a4a'?'#a97a45':'#b78c62',x+.03,y+.11,-12.495,w*.45,h*.32);
  }

  // Tables, barrels, counter and bentwood chairs.
  function chair(x,z,ang,seatH=.46) {
    const dx=cos(ang), dz=sin(ang), px=-dz, pz=dx;
    const P=(u,v,y)=>[x+px*u+dx*v,y,z+pz*u+dz*v];
    const k='wood:#382015';
    b.disc('wood:#4b2b1a',x,z,seatH-.045,.205,.205,.045,10);
    for(const u of [-.15,.15]) for(const v of [-.14,.14])
      rod(k,P(u,v,0),P(u*.85,v*.82,seatH-.04),.015,.021,4);
    const r=.145;
    for(const [a,c] of [[P(-r,.10,0),P(r,.10,0)],[P(-r,-.12,0),P(-r,.10,0)],
      [P(r,-.12,0),P(r,.10,0)]])
      rod(k,[a[0],seatH-.22,a[2]],[c[0],seatH-.22,c[2]],.011,.011,4);
    const topY=seatH+(seatH>.6?.62:.48);
    for(const u of [-.165,.165])
      rod(k,P(u,-.135,seatH-.02),P(u*.82,-.21,topY+.02),.017,.014,4);
    const arc=t=>P((t*2-1)*.19,-.245-.02*sin(PI*t),topY+.055*sin(PI*t)+.015);
    for(let i=0;i<3;i++) rod(k,arc(i/3),arc((i+1)/3),.016,.016,4);
    rod(k,P(0,-.205,seatH+.14),P(0,-.225,topY-.04),.013,.013,4);
    const arc2=t=>P((t*2-1)*.105,-.22-.012*sin(PI*t),topY-.085+.035*sin(PI*t));
    rod(k,arc2(0),arc2(.5),.011,.011,3); rod(k,arc2(.5),arc2(1),.011,.011,3);
    const tp=arc(.5); b.ball(k,tp[0],tp[1],tp[2],.027,.027,.027,4);
  }
  function bistro(x,z,r,angles,sH=.46) {
    b.lathe('metal:#30231d',x,z,0,[[r*.62,0],[r*.56,.035],[r*.21,.07],[r*.125,.15],
      [r*.095,sH>.6?.96:.56],[r*.16,sH>.6?1.06:.65],[r*.3,sH>.6?1.1:.70]],10);
    b.disc('wood:#5a2c1a',x,z,sH>.6?1.02:.74,r,r,.055,16);
    b.disc('wood:#6b3620',x,z,sH>.6?1.075:.795,r*.8,r*.8,.006,12);
    for(const a of angles) {
      const rad=r+.38;
      chair(x+rad*cos(a),z+rad*sin(a),a+PI,sH);
    }
  }
  const rounds=[
    [-1.15,-2.65,.52,[.55,2.1,4.15]],
    [.6,-7.55,.52,[.2,2.5,4.7]],
    [-1.35,-9.85,.52,[.4,2.3]],
    [2.95,-9.55,.52,[.9,2.8]],
    [-.25,-11.15,.52,[.6,3.8]],
  ];
  for(const t of rounds) bistro(...t);
  bistro(3.45,-1.8,.38,[2.3,5.2],.72);
  // Long oval communal table with pedestal legs, cup and six chairs.
  b.disc('wood:#5a2b1b',-2.0,-6.4,.745,.50,1.62,.06,24);
  b.disc('wood:#6b3522',-2.0,-6.4,.806,.39,1.42,.008,22);
  for(const z of [-5.52,-7.28]) b.lathe('wood:#3c2115',-2.0,z,0,[[.34,0],[.30,.06],[.14,.13],[.095,.5],[.15,.68],[.22,.73]],8);
  box('wood:#3c2115',-2.0,.34,-6.4,.09,.09,1.9);
  b.lathe('#dbb24a',-1.93,-5.78,.81,[[.042,0],[.05,.04],[.038,.085],[.03,.085]],8);
  b.disc('#3b2417',-1.93,-5.78,.884,.033,.033,.012,8);
  for(const z of [-5.22,-6.4,-7.58]) {
    chair(-2.72,z,0); chair(-1.28,z,PI);
  }
  // Barrel tables with iron hoops and cushioned barrel stools.
  function barrel(x,z) {
    b.lathe('wood:#5a2f1d',x,z,0,[[.34,0],[.41,.16],[.44,.40],[.41,.66],[.35,.80]],14);
    for(const [y,r] of [[.09,.415],[.35,.455],[.66,.435]]) b.disc('metal:#2b2825',x,z,y-.015,r,r,.03,12);
    b.disc('wood:#63321e',x,z,.80,.53,.53,.055,16);
    b.disc('wood:#733c24',x,z,.855,.43,.43,.006,12);
  }
  function barrelStool(x,z) {
    b.lathe('wood:#54301f',x,z,0,[[.19,0],[.245,.10],[.255,.22],[.235,.39],[.20,.43]],10);
    for(const y of [.08,.31]) b.disc('metal:#2a2724',x,z,y-.015,.245,.245,.028,10);
    b.disc('fabric:#2a2320',x,z,.43,.205,.205,.06,12);
    b.disc('wood:#3a2116',x,z,.49,.18,.18,.015,10);
  }
  barrel(-3.8,-6.15); barrel(-3.7,-10.6);
  for(const [x,z] of [[-3.12,-6.58],[-3.12,-5.72],[-3.02,-11.02],[-3.02,-10.18]]) barrelStool(x,z);
  // Right corridor console with vase of red flowers.
  box('wood:#472718',4.22,0,-8.5,.56,.92,1.72);
  box('wood:#29160e',4.20,.92,-8.5,.68,.06,1.82);
  for(const z of [-8.1,-8.5,-8.9]) box('wood:#2c180f',3.93,.18,z,.04,.58,.32);
  b.lathe('glass:#28433d',4.16,1.0,-8.15,[[.10,0],[.14,.12],[.085,.3],[.11,.4]],8);
  for(let i=0;i<7;i++) {
    const a=i*2.3, x=4.16+.19*cos(a), z=-8.15+.19*sin(a), y=1.54+.18*f(i*2.4);
    rod('#3e5e2b',[4.16,1.36,-8.15],[x,y,z],.011,.008,4);
    b.ball(i%2?'#b3222c':'#d04a4c',x,y,z,.065,.07,.065,5);
    leaf(x,y-.1,z,PI/2+a,.22,.16,i+3);
  }

  // Lighting: twin exposed-bulb hoop chandeliers, crystal rear chandelier, starburst sconces.
  function hoop(x,z,y,r,n,drop) {
    const yc=2.85+1.6*cos(PI*x/9.2)-.12;
    for(let i=0;i<16;i++) {
      const a=i*tau/16, c=(i+1)*tau/16;
      rod('metal:#241e1a',[x+r*cos(a),y,z+r*sin(a)],[x+r*cos(c),y,z+r*sin(c)],.02,.02,5);
    }
    for(let i=0;i<3;i++) {
      const a=i*tau/3+.3;
      rod('metal:#241e1a',[x+r*cos(a),y,z+r*sin(a)],[x,yc,z],.011,.011,4);
    }
    for(let i=0;i<n;i++) {
      const a=i*tau/n, px=x+r*cos(a), pz=z+r*sin(a);
      rod('metal:#241e1a',[px,y,pz],[px,y+.13,pz],.016,.016,4);
      b.lathe('glow:#ffe0a0',px,pz,y+.13,[[.022,0],[.043,.05],[.032,.11],[0,.15]],5);
      b.lathe('glass:#d8c8b0',px,pz,y+.12,[[.055,0],[.057,.018],[.025,.02]],6);
    }
    for(let i=0;i<8;i++) {
      const a=i*tau/8+.2, px=x+(r*.82)*cos(a), pz=z+(r*.82)*sin(a), d=drop*(.65+.35*f(i*3.1));
      rod('glass:#d9e0dc',[px,y-.02,pz],[px,y-d,pz],.008,.006,4);
      b.ball('glass:#e7ece6',px,y-d,pz,.036,.055,.036,4);
    }
  }
  hoop(.25,-6.3,3.02,.62,14,.34);
  hoop(-2.35,-2.65,2.86,.46,10,.62);
  // Tiered white crystal chandelier toward the rear.
  const cx=-.45, cz=-10.15, cyc=2.85+1.6*cos(PI*cx/9.2)-.12;
  rod('metal:#b8a67c',[cx,cyc,cz],[cx,2.92,cz],.028,.02,6);
  b.lathe('metal:#c8b586',cx,cz,2.86,[[.04,0],[.12,.06],[.18,.16],[.08,.24],[.04,.32]],10);
  for(const [yy,rr,num] of [[3.14,.40,8],[2.98,.25,6],[2.84,.13,4]]) {
    for(let i=0;i<num;i++) {
      const a=i*tau/num+.2, px=cx+rr*cos(a), pz=cz+rr*sin(a);
      rod('metal:#c8b586',[cx,yy+.09,cz],[px,yy,pz],.012,.01,4);
      rod('glass:#e7e0d2',[px,yy,pz],[px,yy-.26,pz],.011,.008,4);
      b.ball('glow:#fff0c8',px,yy-.26,pz,.04,.06,.04,4);
      if(yy>3) b.ball('glass:#f2ebdd',px,yy-.08,pz,.04,.06,.04,3);
    }
  }
  function sconceZ(x,y,z) {
    b.ball('glow:#ffe0a4',x,y,z+.04,.07,.07,.05,7);
    for(let i=0;i<8;i++) {
      const a=i*tau/8, r=.16+.06*(i%2);
      rod('metal:#2b211b',[x,y,z+.03],[x+r*cos(a),y+r*sin(a),z+.03],.011,.005,4);
    }
  }
  function sconceX(x,y,z,s) {
    b.ball('glow:#ffe0a4',x+s*.04,y,z,.05,.07,.07,7);
    for(let i=0;i<8;i++) {
      const a=i*tau/8, r=.16+.06*(i%2);
      rod('metal:#2b211b',[x+s*.03,y,z],[x+s*.03,y+r*sin(a),z+r*cos(a)],.011,.005,4);
    }
  }
  sconceZ(1.55,2.78,-3.48); sconceZ(-4.05,2.55,-12.32); sconceZ(-2.35,2.55,-12.32);
  sconceX(4.47,2.3,-1.35,-1); sconceX(4.47,2.2,-6.4,-1); sconceX(-4.48,2.55,-10.2,1);
  // Black ceiling tracks with small spot heads.
  for(const [x,z0,z1,n] of [[2.15,-2.2,-8.8,5],[-1.1,-8.0,-11.2,3]]) {
    const y=2.85+1.6*cos(PI*x/9.2)-.24;
    box('metal:#211d1a',x,y,z0,.045,.045,Math.abs(z1-z0));
    for(let i=0;i<n;i++) {
      const z=z0+(z1-z0)*(i+.5)/n;
      rod('metal:#211d1a',[x,y,z],[x,y-.16,z+.1],.018,.025,5);
      b.disc('glow:#ffe5ae',x,z+.1,y-.185,.05,.05,.025,8);
    }
  }
}
