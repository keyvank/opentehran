// CafeYab: 5--434 dining room, 4--489 gallery facing out, 9--201 courtyard,
// 7--299 terrace table/rail and paving. The drinks close-up isn't a room reference.
export const venue = {
  name: 'Dezhen Cafe', fa: 'کافه دژن',
  photos: ['https://www.cafeyab.com/guide/dezhen-cafe'],
  observed: 'CafeYab lists کافه دِژِن at 5 Amani Alley off Sepahbod Qarani by Karim Khan bridge, Tehran. The roster point is on Ahmad Amani. Courtyard with painted tile panel and blue pool, teal picture hall with four copper lights, salvaged doors, glazed screen, green booth and blue wooden-frame chairs.',
  estimated: 'The directory map pin is about 197 m west; matched by name and street address, not the Farrokhi Alley listing. Scale, connections between photos, street wall, shade extent and dining window inferred. Terrace leveled; small print and current fit-out unknown.',
  width: 6.8, depth: 12.6, entry: -2.3,
  eye: [-.39, -6.32, -.232], aim: [2.25, -7.96],
  solids: [
    [-3.32,-6.3,.08,6.3], [3.32,-6.3,.08,6.3], [0,-12.52,3.24,.08], [1,-.08,2.4,.08],
    [1,-5.6,2.4,.08], [-1.28,-7.56,.08,1.88], [-3.14,-5.1,.1,.57], [-1.46,-5.1,.1,.57],
    [2.14,-7.2,1.1,1.28], [2.16,-9.54,1.08,1.06], [1.95,-11.68,1.24,.71],
    [.72,-2.07,.47,.85], [.9,-.52,.97,.37], [2.49,-.78,.74,.62], [-.72,-.78,.65,.62],
    [2.84,-2.37,.4,.65], [-1.28,-2.02,.08,.72], [1.52,-4.76,1.72,.8],
    [-1.39,-4.09,.32,.45], [-3.09,-3.82,.15,.21],
  ],
};

const cream = 'wood:#e5dfc2', ink = 'metal:#29252a', brass = 'metal:#b07941', glass = 'glass:#bde2da';
const oak = 'wood:#ba5925', olive = 'fabric:#435b43', blue = 'fabric:#607fa2', milk = 'glow:#fff3cb';
const teal = 'plaster:#66c3b4', sage = 'plaster:#bccebf', white = 'plaster:#eee8d7';
const { sin, cos, PI } = Math;

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  box('concrete:#413535',0,-.14,-6.3,6.8,.136,12.6);
  for (const x of [-3.32,3.32]) {
    box(sage,x,0,-2.76,.16,2.36,5.52);
    box(x < 0 ? teal : white,x,0,-9.06,.16,2.82,7.08);
  }
  box(white,0,0,-12.52,6.48,2.82,.16);
  box(white,0,2.82,-9.06,6.8,.17,7.08);
  for (let i=0; i<49; i++) box(i%3 ? white : 'wood:#e4dece',1.02,2.789,-5.59-i*.14,4.44,.031,.135);
  for (let i=0;i<36;i++) {
    const cut = -7.1 - i*1.72%4.5, x = i*.18-3.15;
    for (const [a,c,k] of [[-12.44,cut,i],[cut,-5.53,i+1]])
      b.floor(['wood:#67483b','wood:#795040','wood:#593d32','wood:#815945'][k%4],x,(a+c)/2,.177,c-a-.004,0);
  }
  // Double leaves stand open to the court under the fixed fanlight.
  box(teal,-1.28,0,-7.48,.16,2.82,3.92);
  box(cream,-2.3,2.17,-5.6,1.88,.085,.13);
  box(glass,-2.3,2.255,-5.6,1.8,.56,.012);
  for (const s of [-1,1]) {
    const x = -2.3+s*.843;
    box(cream,x+s*.05,0,-5.6,.09,2.82,.14);
    for (const z of [-5.55,-4.75]) box(cream,x,.015,z,.055,2.15,.064);
    box(cream,x,.015,-5.15,.056,.19,.74);
    box(cream,x,2.1,-5.15,.056,.065,.74);
    box(glass,x,.205,-5.15,.01,1.895,.74);
    box(ink,x-s*.04,.93,-4.76,.028,.17,.043);
    box(brass,x-s*.068,1.035,-4.82,.033,.027,.15);
    for (let j=0;j<3;j++) {
      const y=1.2+.22*j+.07*s,z=-4.89-.18*j;
      for (let k=0;k<4;k++) {
        const c=.047*cos(k*PI/4), d=.047*sin(k*PI/4);
        b.rod(cream,[x-s*.01,y+c,z+d],[x-s*.01,y-c,z-d],.004,.004,4);
      }
    }
    box('wood:#544235',-2.3+s*.927,0,-7.56,.025,.085,3.76);
    box(cream,-2.3+s*.915,2.758,-7.56,.05,.06,3.76);
    // Layered frames, mounts and clusters of pinned miniature prints.
    const prints = s===1 ? [[-6.46,1.87,.7,.85],[-7.38,1.29,.89,.75],[-8.37,1.97,.94,.71],[-8.53,.84,.83,.83],[-9.15,1.65,.43,1.24]]
      : [[-6.65,1.94,.69,.65],[-7.44,1.54,.71,.67],[-8.47,2.1,1.14,.55],[-8.51,.59,.79,.53],[-8.97,1.38,.84,.79]];
    for (const [j,[z,y,w,h]] of prints.entries()) {
      const card = (k,d,u,v,a,c) => box(k,-2.3+s*(.94-d),y+v-c/2,z+u,.025,c,a);
      card(j%2 ? brass : 'wood:#745034',.012,0,0,w,h);
      card(cream,.034,0,0,w-.048,h-.048);
      card('fabric:#c89e66',.055,0,0,w-.084,h-.084);
      for (let i=0; i<4; i++) {
        const u=(i%2-.5)*w*.4, v=(i>1 ? .2 : -.2)*h+.026*cos(i+j);
        card([white,ink,blue,cream,oak][(i+j)%5],.074,u,v,w*.28,h*.32);
        card([oak,cream,teal][(i+j)%3],.09,u,v+.024,w*.2,h*.14);
        for(const m of [1,2]){
          const line=(t,q)=>[-2.3+s*.849,y+v+q-.054*m*h,z+u+t*w];
          b.quad(i%2 ? cream : ink,line(-.087,0),line(.101/m,0),line(.101/m,-.005),line(-.087,-.005));
        }
      }
      if(s>0 && j===2) for(const u of [.32,.128]) {
        card(ink,.117,u,-.14,.181,.137);
        for(const v of [-.107,-.14,-.17]) card(cream,.132,u,v,.106,.007);
      }
    }
  }
  b.rod(ink,[-3.19,2.61,-6.02],[-3.125,2.61,-6.02],.026);
  b.rod(white,[-3.125,2.61,-6.02],[-3.02,2.54,-6.02],.042,.05,8);
  b.rod(milk,[-3.02,2.54,-6.02],[-3,2.527,-6.02],.049,.002,8);
  for (let i=0; i<4; i++) {
    const z=-6.1-i*.92;
    b.rod(ink,[-2.3,2.79,z],[-2.3,2.55,z],.007);
    b.lathe('metal:#99522a',-2.3,z,2.4,[[.169,0],[.17,.017],[.075,.074],[.032,.128],[.03,.185]],14);
    b.lathe('glow:#ffad49',-2.3,z,2.406,[[.164,0],[.046,.075]],14);
    b.ball('glow:#ffe686',-2.3,2.426,z,.039,.051,.039,7);
  }
  box(white,1.02,0,-5.6,4.44,.31,.16);
  box(white,1.02,2.61,-5.6,4.44,.21,.16);
  for (const x of [-1.15,1.02,3.19]) box(cream,x,.31,-5.6,.095,2.3,.12);
  box(glass,1.02,.31,-5.6,4.28,2.3,.013);
  dining(b,box);
  courtyard(b,box);
}

function dining(b,box) {
  // Relief panels of reused doors, including the transom row at the second booth.
  const wall = (key,z,w,y,h,d) => box(key,3.24-d/2,y,z,d,h,w);
  for (const [start,w,tint] of [[5.68,.51,'#19547c'],[6.19,.53,'#9baba2'],[6.72,.51,'#e1bd7f'],[7.23,.49,'#bebeb0'],
    [7.72,.69,'#7c9384'],[8.41,.63,'#7c9384'],[9.04,.63,'#48837b'],[9.67,.62,'#679989'],[10.29,.6,'#d3b476'],[10.89,.59,'#507a74']]) {
    const k='wood:'+tint, z=-start-w/2;
    wall(k,z,w-.009,.04,2.51,.062);
    const panes = start < 7.72 ? [[.19,1.15],[1.41,.47],[1.95,.52]] : [[.35,.91],[1.31,.54],[1.91,.56]];
    for (const [y,h] of panes) {
      wall('wood:#665643',z,w-.095,y,h,.077);
      wall(start>=9 && y>1.8 ? 'glass:#a7dfca' : k,z,w-.112,y+.01,h-.02,.088);
      wall(k,z,w-.166,y+.038,h-.076,.096);
    }
    if (start===6.19 || start===7.23) wall(brass,z+w*.44,.032,.97,.27,.112);
  }
  wall('wood:#c9a76e',-8.38,1.32,2.3,.29,.111);
  for (const z of [-6.48,-9.56,-9.86]) {
    wall(brass,z,.103,1.54,.21,.146);
    b.rod(brass,[3.12,1.57,z],[2.99,1.65,z],.018);
    b.lathe(brass,2.99,z,1.62,[[.02,0],[.05,.06],[.031,.084],[.058,.09]],8);
    b.lathe(milk,2.99,z,1.71,[[.059,0],[.04,.11],[0,.11]],10);
  }
  // Scalloped folds pinch in at the tie.
  const fold=(i,t) => [3.14-(t===1 ? .108 : .48)*i/22,[.03,1.13,2.77][t],-5.86+sin(i*1.6)*(t===1 ? .025 : .095)];
  for(let i=0;i<22;i++) for(let t=0;t<2;t++)
    b.quad(i%4<2?'fabric:#a29a5c':'fabric:#797a46',fold(i,t),fold(i+1,t),fold(i+1,t+1),fold(i,t+1));
  b.disc('fabric:#877548',3.09,-5.86,1.09,.075,.058,.078,10);
  b.rod('fabric:#797a46',[3.065,1.12,-5.91],[3.015,.82,-5.94],.028,.04,5);

  // Three staggered, glazed leaves between the banquettes.
  for (let i=0; i<3; i++) {
    const x=1.5+i*.54, z=i===1 ? -8.42 : -8.37;
    for (const s of [-1,1]) box(cream,x+s*.237,.025,z,.065,1.985,.067);
    for (const y of [.05,.79,1.36,1.93]) box(cream,x,y,z,.41,.076,.065);
    box('glass:#789890',x,.13,z,.407,1.8,.012);
    box('wood:#cec8a6',x,.08,z,.407,.68,.038);
    box(brass,x+.22,1.7,z+.036,.031,.074,.009);
    for (const s of [-1,1]) box(ink,x+s*.218,0,z,.029,.027,.052);
  }
  b.rod(ink,[1.736,1.722,-8.36],[1.736,1.722,-8.207],.011);
  b.lathe('metal:#8b211d',1.736,-8.207,1.583,[[.064,0],[.064,.014],[.037,.063],[.036,.123],[.018,.15]],9);
  b.disc(milk,1.736,-8.207,1.585,.056,.056,.004,9);
  // The deep green velvet seat has a buttoned diamond back.
  box(olive,2.81,.035,-7.19,.65,.4,2.31);
  box(olive,2.8,.435,-7.19,.65,.058,2.31);
  box(olive,3.038,.491,-7.19,.176,.634,2.31);
  const tuft=(i,j)=>[(i+j)%2 ? 2.934 : 2.947,.51+j*.1,-8.32+i*.113];
  for(let i=0;i<20;i++) for(let j=0;j<6;j++){
    const p=(i+j)%2, a=tuft(i,j+p), c=tuft(i+1,j+1-p);
    b.quad(olive,a,tuft(i+1,j+p),c,tuft(i,j+1-p));
    b.quad('#27382a',[2.943,a[1],a[2]],[2.943,c[1],c[2]],[2.943,c[1]+.005,c[2]],[2.943,a[1]+.005,a[2]]);
    if (!p) b.rod(olive,[2.93,a[1],a[2]],[2.96,a[1],a[2]],.012,.013,4);
  }
  for (const z of [-6.84,-7.7,-9.55,-11.5]) {
    const x=z<-11 ? 1.99:2.17;
    box(z<-11?'wood:#68392a':'wood:#efd7af',x,.719,z,.79,.052,.855);
    b.disc(ink,x,z,.04,.051,.051,.68,9);
    for(const s of [-1,1]) b.rod(ink,[x-.26,.034,z+s*.257],[x+.26,.034,z-s*.257],.036,.036,5);
    if(z===-7.7 || z===-11.5) {
      const y=z===-7.7 ? 1.92:2;
      b.rod(ink,[x,2.8,z+.35],[x,y+.22,z+.35],.007);
      b.lathe(z===-7.7?'metal:#a25b26':cream,x,z+.35,y,[[.144,0],[.143,.029],[.067,.193],[.045,.243],[.033,.3],[0,.3]],14);
      b.lathe(milk,x,z+.35,y+.008,[[.138,0],[0,.003]],14);
      const loop=t=>[x-.04*cos(t),y+.305+.047*sin(t),z+.35-.033*cos(t)];
      for(let j=0;j<9;j++) b.rod(ink,loop(2*PI*j/9),loop(2*PI*(j+1)/9),.006,.006,4);
    }
  }
  b.lathe('#59bdbf',2.24,-8.005,.771,[[.042,0],[.042,.125],[.02,.144]],8);
  box(cream,2.24,.915,-8.005,.027,.045,.026);
  box(cream,2.22,.96,-8.005,.068,.011,.021);
  b.ball(ink,2.09,.776,-7.88,.044,.061,.092,7);
  for(const z of [-6.84,-7.7,-9.55,-11.5]) {
    const plaid=z<-9, x=z<-11 ? 1.19:1.52, wood=z<-11?'wood:#542f23':oak;
    for(const s of [-1,1]){
      for (const a of [-1,1]) b.rod(wood,[x+a*.281,.012,z+s*.228],[x-.12,.702,z+s*.216],.037,.044,4);
      b.rod(wood,[x-.223,.237,z+s*.224],[x+.15,.237,z+s*.224],.034,.034,4);
    }
    box(wood,x,.355,z,.39,.066,.452);
    if (!plaid) {
      b.lathe(blue,x,z,.397,[[.2,0],[.244,.02],[.243,.053],[.21,.074],[0,.082]],14,1.06);
      const p=(j,r,y)=>[x+.055-r*cos(j*.172),y,z+r*sin(j*.172)];
      for(let j=-6;j<6;j++){
        for(const r of [.273,.324]) b.quad(blue,p(j,r,.599),p(j+1,r,.599),p(j+1,r,.739),p(j,r,.739));
        for(const h of [.599,.739]) b.quad(blue,p(j,.273,h),p(j+1,.273,h),p(j+1,.324,h),p(j,.324,h));
        b.rod('fabric:#7893bc',p(j,.322,.737),p(j+1,.322,.737),.006,.006,4);
      }
      for(const j of [-6,6]) b.quad(blue,p(j,.273,.599),p(j,.324,.599),p(j,.324,.739),p(j,.273,.739));
    } else {
      box('fabric:#9c6760',x,.42,z,.452,.06,.45);
      for(const [u,w] of [[x-.22,.45],[3,.83]]) {
        box(wood,u,.439,z,.08,.49,w);
        const check=(i,j)=>[u-.044,.44+j*.069,z+(i-3.5)*w/7];
        for(let i=0;i<7;i++) for(let j=0;j<7;j++)
          b.quad(['fabric:#744943','fabric:#b4887b','fabric:#e1d5bc'][i%2+j%2],check(i,j),check(i+1,j),check(i+1,j+1),check(i,j+1));
      }
      box(olive,2.78,0,z,.61,.45,.85);
    }
  }
  b.floor('fabric:#cbbaa1',1.74,-11.37,2.84,2.02,.009);
  box('wood:#634331',1.8,.015,-12.41,2.62,2.74,.055);
  for (const x of [1.45,2.15]) {
    box(cream,x,.02,-12.34,.69,2.07,.076);
    for (const y of [.28,1.19]) box('wood:#807160',x,y,-12.29,.518,.814,.045);
    box(brass,x+(x<2 ? .29 : -.29),.9,-12.284,.026,.188,.104);
  }
}

function courtyard(b,box) {
  for(let i=0;i<13;i++) for(let j=0;j<11;j++)
    b.floor(['stone:#90796d','stone:#796761','stone:#98837b','stone:#85716d'][(i*7+j*j+i*j)%4],(i-6)*.498,-.251-j*.502,.49,.493,0);
  box(sage,.92,0,-.08,4.64,2.35,.16);
  box(cream,.92,2.35,-.087,4.64,.065,.174);
  // Shallow sag in the blue cloth visible above the garden walk from the gallery.
  const shade=(i,z)=>[-3.24+i*.254,2.56-.17*sin(i*PI/8)+.035*z,z];
  for(let i=0;i<8;i++) b.quad('fabric:#238fb3',shade(i,-5.51),shade(i+1,-5.51),shade(i+1,-.28),shade(i,-.28));
  for(const x of [-3.24,-1.208]) {
    b.rod(ink,shade(x< -2?0:8,-5.6),shade(x< -2?0:8,-.25),.018);
    box(ink,x,x< -2?2.27:0,-.309,.04,x< -2?.295:2.552,.04);
  }
  for(const z of [-5.47,-2.83,-.32]) box(ink,-2.22,2.55+.035*z,z,2.06,.029,.028);
  for(let i=0;i<10;i++) box(oak,-1.28,0,-1.34-i*.15,.028,.287,.065);
  box(oak,-1.3,.121,-2.02,.024,.044,1.46);
  // Four columns of mismatched ceramic stars and flowers above the planters.
  const tile = ['#b47241','#6a5549','#d19756','#41434a'];
  box('stone:#b29876',.8,.27,-.178,1.04,1.79,.035);
  for (let i=0;i<4;i++) for(let j=0;j<7;j++){
    const x=.425+i*.25,y=.41+j*.25, n=i+j*3, N=n%3 ? 8 : 6;
    box('stone:#efdec1',x,y-.122,-.201,.244,.244,.014);
    const p=(a,r)=>[x+r*cos(a),y+r*sin(a),-.212];
    for(let k=0;k<N;k++){
      const a=2*PI*k/N+i*PI/8;
      b.quad(tile[n%4],p(a,.021),p(a-.265,.071),p(a,n%2 ? .089 : .115),p(a+.265,.071));
      b.quad(tile[(n+1)%4],p(a+.32,.076),p(a+.23,.095),p(a+.32,.117),p(a+.41,.095));
    }
    b.quad(tile[(n+2)%4],p(0,.02),p(PI/2,.02),p(PI,.02),p(-PI/2,.02));
  }
  // Outward-flared blue hauz. A narrow porcelain-white band returns around the inside.
  const corners=[[-1,-1],[-1,1],[1,1],[1,-1]];
  const bands=[['#095683',.31,0,.68],['#178abe',.47,.263,.85],['#f5f6ef',.47,.305,.85],['#12b8ec',.372,.305,.748],['#12b8ec',.372,.251,.748]];
  const rim=(i,j)=>[.72+corners[i%4][0]*bands[j][1],bands[j][2],-2.07+corners[i%4][1]*bands[j][3]];
  for(let i=0;i<4;i++) for(let j=0;j<4;j++) b.quad(bands[j][0],rim(i,j),rim(i+1,j),rim(i+1,j+1),rim(i,j+1));
  b.floor('#35c6e8',.72,-2.07,.742,1.494,.261);
  b.floor('glass:#86e8fa',.72,-2.07,.74,1.49,.278);
  plant(b,1.13,-1.278,.071,.115,'#50b7dd','empty',.305);
  plant(b,.307,-1.277,.083,.096,'#55585b','vine',.305);
  plant(b,.307,-2.858,.08,.113,'#a63627','vine',.305);
  for(const [x,r,c,type] of [[.11,.196,ink,'reed'],[.56,.225,cream,'grass'],[1.024,.213,cream,'grass'],[1.49,.192,ink,'reed']])
    plant(b,x,-.49,r,.395,c,type);
  plant(b,.76,-.81,.088,.1,ink,'vine');
  for(const z of [-1.77,-2.26]) plant(b,2.84,z,.228,.592,cream,'cane');
  plant(b,2.63,-2.72,.218,.36,cream,'vine');
  plant(b,-1.505,-4.13,.185,.353,'#924e41','tree');
  plant(b,-1.185,-3.775,.11,.15,'#af3928','vine');
  plant(b,-3.07,-3.82,.146,.34,'#c09636','tree');
  // White shell seats with a tapered back and navy pads either side of the pots.
  for(const [u,z] of [[-.759,-.63],[2.51,-.593]]) {
    box(u<0?'wood:#37687a':cream,u,.71,z,1.17,.064,.583);
    for(const s of [-1,1]){
      for (const t of [-1,1]) b.rod(ink,[u+s*.53,0,z+t*.237],[u+s*.491,.72,z+t*.219],.013,.018,5);
      const x=u+s*.274, v=z-.45-.064*s;
      for(const a of [-1,1]) for(const c of [-1,1])
        b.rod(white,[x+a*.205,0,v+c*.24],[x+a*.158,.438,v+c*.129],.023,.03,4);
      b.disc(white,x,v,.399,.211,.212,.039,12);
      b.lathe('fabric:#1f303e',x,v,.436,[[.207,0],[.218,.023],[.2,.044],[0,.057]],12);
      for(const a of [-1,1]) b.rod(white,[x+a*.156,.4,v-.122],[x+a*.185,.82,v-.188],.028,.018,4);
      for(let j=-4;j<4;j++){
        const q=(i,h)=>[x+.36*sin(i*.157),.601+.225*h,v-.213-.04*h+.36*(1-cos(i*.157))];
        b.quad(white,q(j,0),q(j+1,0),q(j+1,1),q(j,1));
      }
    }
  }
  // Cream metal rail and round glass-topped woven table.
  box(white,1.52,.84,-3.987,3.43,.027,.056);
  box(white,1.52,.13,-3.987,3.43,.037,.036);
  for(let i=0;i<23;i++) box(white,-.16+i*.152,0,-3.987,.026,.841,.026);
  const cane='metal:#633b30', mesh='fabric:#9f8c7c';
  b.disc(cane,1.42,-4.77,.67,.411,.411,.042,24);
  b.disc(mesh,1.42,-4.77,.71,.402,.402,.018,24);
  b.disc(glass,1.42,-4.77,.73,.407,.407,.014,24);
  b.lathe(cane,1.42,-4.77,.01,[[.285,0],[.061,.12],[.051,.57],[.28,.66]],9);
  // The three plates in the terrace photograph, including the cut flatbread.
  for (const [x,z,r] of [[1.42,-4.949,.182],[1.506,-4.61,.14],[1.214,-4.679,.09]]) {
    b.lathe(white,x,z,.744,[[r*.69,0],[r,.024],[r*.92,.026],[r*.74,.012],[0,.012]],14);
    if (r>.17) {
      b.disc('stone:#b15c29',x,z,.756,.157,.157,.021,16);
      b.disc('#e3ab4f',x,z,.777,.144,.144,.005,16);
      for (let i=0;i<8;i++) {
        const a=i*PI/4;
        b.disc('#963d24',x+.102*cos(a),z+.102*sin(a),.782,.021,.021,.004,7);
        b.rod('#a1542c',[x,.783,z],[x+.154*cos(a+.39),.783,z+.154*sin(a+.39)],.002,.002,4);
      }
    } else for(let j=0;j<7;j++)
      b.disc(j%3 || r<.1 ? '#dba94a':'#853e2c',x+.47*r*cos(2.4*j),z+.47*r*sin(2.4*j),.756,r*.32,r*.186,.016+.003*j,6);
  }
  for(const s of [-1,1]){
    const x=1.42+s*.68, z=-4.77;
    b.disc(mesh,x,z,.416,.222,.233,.044,12);
    for(const t of [-1,1]) for (const a of [-1,1])
      b.rod(cane,[x+a*.181,0,z+t*.184],[x+a*.144,.426,z+t*.157],.016,.016,5);
    const arm=(i,h)=>[x+s*.248*cos(i*.314),h,z+.236*sin(i*.314)];
    for(let i=-6;i<6;i++) {
      b.rod(cane,arm(i,.66),arm(i+1,.66),.018,.018,5);
      if(i>=-3 && i<3) b.quad(mesh,arm(i,.431),arm(i+1,.431),arm(i+1,.873),arm(i,.873));
    }
    for(const t of [-1,1]) {
      b.rod(cane,arm(t*6,.66),[x-s*.16,.445,z+t*.151],.013);
      b.rod(cane,arm(t*3,.438),arm(t*3,.877),.014);
    }
  }
}

function plant(b,x,z,r,h,key,kind,y=0) {
  const ribs=key===cream, square=kind==='reed';
  const profile=[[r*.72,0],[r*.76,h*.09],[r*.89,h*.75],[r,h*.87],[r,h],[r*.84,h]];
  b.lathe(key,x,z,y,profile,square?4:11);
  if(ribs) for(let j=0;j<10;j++)
    b.lathe('stone:#c7bca9',x,z,y+h*(.12+j*.077),[[r*(.78+j*.018),0],[r*(.78+j*.018),.009]],11);
  b.disc('stone:#433021',x,z,y+h*.94,r*.86,r*.86,h*.03,square?4:11);
  if(kind==='empty') return;
  const pal=['#456a31','#627f3a','#819f48','#2b5b39'];
  const at=(a,u,v,t=0)=>[x+cos(a)*u-sin(a)*t,y+h+v,z+sin(a)*u+cos(a)*t];
  if(square || kind==='grass'){
    for(let i=0;i<27;i++) {
      const a=i*2.4+x,H=.53+sin(i*4.32)**2*.9,R=.11+.198*cos(i);
      const left=at(a,R*.37,.54*H,-.012), right=at(a,R*.37,.54*H,.012);
      b.quad(pal[i%4],at(a,.046,0,-.009),at(a,.046,0,.009),right,left);
      b.quad(pal[(i+2)%4],left,right,at(a,R,H,.003),at(a,R,H,-.003));
    }
  } else {
    const vine=kind==='vine', tree=kind==='tree', H=tree ? 1.14 : vine ? .16 : 1.55;
    if(!vine) b.rod('wood:#886341',at(0,0,0),at(0,.032,H),r*.074,.006,5);
    for(let i=0;i<(tree?14:5);i++){
      const a=i*2.4+x, R=vine ? r*1.54 : tree ? .228 : .143, h0=vine ? 0 : H*(.11+i*.059);
      const end=vine ? Math.max(.132-i*.083,.047-h-y) : tree ? .835+.25*sin(i*3.7) : .8+.6*cos(i);
      const stem=t=>at(a,t*R,h0+(end-h0)*t+(vine ? .102 : .044)*sin(t*PI));
      for(let j=0;j<3;j++) b.rod('#466433',stem(j/3),stem((j+1)/3),.006,.004,4);
      for(let j=1;j<=9;j++) {
        const [u,v,w]=stem(j/9), A=a+sin(11*j)*1.5, d=.068+.037*cos(i*j);
        const leaf=(l,k,t)=>[u+d*(cos(A)*l-sin(A)*k),v+d*t,w+d*(sin(A)*l+cos(A)*k)];
        for(const s of [-1,1]) b.quad(pal[(i+j+s+2)%4],leaf(0,0,0),leaf(.43,.48*s,.11),leaf(1.11,0,-.33),leaf(.486,0,.25));
      }
    }
  }
}
