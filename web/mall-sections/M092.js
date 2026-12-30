export const section = {
  title: 'Milad Noor · street steps and twin entrances',
  fa: 'میلاد نور · پلکان و درهای ورودی بلوار فرحزادی',
  photos: [
    'https://balad.ir/p/3QbxF49TrFIhV7/gallery/poi_photo-38103',
    'https://balad.ir/p/3QbxF49TrFIhV7/gallery/poi_photo-38104',
    'https://balad.ir/p/3QbxF49TrFIhV7/gallery/poi_photo-38106',
    'https://cdn.balad.ir/poi-images/full/v/62850.jpg',
    'https://cdn.balad.ir/poi-images/full/v/82740.jpg',
    'https://cdn.balad.ir/poi-images/full/v/29625.jpg',
  ],
  observed: 'Eight pale nosings, vertically striped cheek walls, green rail, paired glazed doors with partially lowered shutters and a dark centre pier. White میلاد نور channel letters and a smaller English line on horizontal timber, beside the HOTİÇ panel and rounded mirror bay.',
  estimated: 'Scaled from the door leaves. Stair run, canopy projection, radius and wall returns are approximate. Reflections obscure the lobby, represented only by a shallow lit recess. Poster artwork and planting are simplified; street traffic and utility equipment are omitted.',
  camera: [-1.75, 1.68, 11.8], target: [0, 3.65, .65],
};

// The very thin horizontals and circular dots of the fascia lettering are
// distinctive. Sweep a chisel-edged strip in local sign coordinates, then
// turn both edges back to the timber to give the white faces their depth.
function wordmark(b) {
  const white = 'glow:#adb0b9', edge = 'metal:#b9afb0';
  const pt = (u,v,z) => [(u-490)/123, 4.8+(485-v)/123, z];
  let front = 1.167;
  function stroke(path) {
    front += .001;
    let prev;
    for (let i=0; i<path.length; i+=2) {
      const j = Math.max(0,i-2), k = Math.min(path.length-2,i+2);
      const a = Math.atan2(10*(path[k+1]-path[j+1]), 4.5*(path[k]-path[j]));
      const p = (s,z) => pt(path[i]-10*s*Math.sin(a),path[i+1]+4.5*s*Math.cos(a),z);
      const row = [p(-1,1.06),p(-1,front),p(1,front),p(1,1.06)];
      if (prev) for (let r=0;r<3;r++) b.quad(r===1 ? white : edge,prev[r],row[r],row[r+1],prev[r+1]);
      if (!prev || i===path.length-2) b.quad(edge,...row);
      prev = row;
    }
  }
  stroke([187,186,187,269,184,299,174,327,157,345,138,353,120,354,111,348]);
  stroke([423,194,423,273,420,293,413,306,400,315,382,319,292,319,267,316,250,308,239,294,233,272,233,243,239,221,250,206,268,196,291,193,312,196,330,205,342,221,348,245,348,305,345,328,335,345,318,355,301,358,267,358]);
  stroke([522,323,633,323]);
  stroke([623,326,623,261,618,236,608,219,592,207,571,202,554,203,540,209,533,222,533,239]);
  stroke([657,324,688,324,705,320,716,307,722,286,722,153]);
  stroke([681,201,681,294,684,309,694,322]);
  stroke([722,279,726,304,737,319,753,326,773,328,790,325,802,316,810,300,811,281,811,207]);
  stroke([811,279,814,304,823,320,838,328,858,331,877,328,890,319,897,304,898,281]);
  const loop = [];
  for (let i=0;i<=28;i++) loop.push(951-53*Math.cos(i*Math.PI/14),281+64*Math.sin(i*Math.PI/14));
  stroke(loop);
  for (const [u,v,r] of [[403,156,.152],[790,365,.146],[830,365,.146],[112,346,.073],[533,239,.076]])
    b.rod(white,pt(u,v,1.06),pt(u,v,1.18),r,r,22);
}

export function draw(b,sign) {
  const box = (...args) => b.box(...args);
  const cream = 'stone:#d8c6b3', lip = 'stone:#eee2d5', granite = 'stone:#383336';
  const rail = 'metal:#8d9d86', frame = 'metal:#c3b9ab', joint = '#221d20', glass = 'glass:#92b6b2';
  const deck = 1.36, sides = [-1,1];
  // Street datum, flagstones and eight projecting stone stair lips.
  box('concrete:#79777a',0,-.2,3.0,25.2,.19,18);
  for (let i=-14;i<14;i++) for (let j=0;j<9;j++)
    b.floor(i===-4 || i===-3 ? 'stone:#b9aa94' : j===5 ? 'stone:#777579' : 'stone:#989692',i*.9+.45,5.63+j*.75,.892,.743,0);
  box('stone:#b1a59c',2.625,-.01,-1.72,30.45,1.367,8.56);
  b.floor('tile:#d4cbbe',2.625,-1.72,30.45,8.56,deck);
  for (let i=0;i<8;i++) {
    const z = 5.44-i*.36, y = (i+1)*.17;
    box('stone:#ad9886',0,0,z-.18,8.4,y-.04,.36);
    box('stone:#78675d',0,y-.061,z-.006,8.4,.022,.025);
    for (let j=0;j<6;j++) {
      const x = (j-2.5)*1.4;
      box((i+j)%3 ? cream : 'stone:#cbb6a1',x,y-.17,z,1.395,.111,.018);
      box(i%2 ? lip : 'stone:#e4d7ca',x,y-.04,z-.162,1.395,.04,.396);
    }
  }
  for (const s of sides) {
    box('stone:#aa9989',s*8.4,0,4,8.4,deck,2.88);
    box(cream,s*8.4,deck,2.98,8.4,.37,.74);
    for (const [z,y,h] of [[5.45,.17,1.16],[3.36,deck,.35]]) {
      box('#5a4944',s*8.4,y,z,8.4,h,.044);
      for (let i=0;i<21;i++) box(i%3 ? lip : cream,s*(4.4+i*.4),y,z+.024,.372,h,.052);
      box(lip,s*8.4,y+h,z-.13,8.46,.048,.43);
    }
    b.rod(rail,[s*4.38,1.97,3.11],[s*12.55,1.97,3.11],.042);
    for (let i=0;i<6;i++) b.rod(rail,[s*(4.38+i*1.6),1.74,3.11],[s*(4.38+i*1.6),1.97,3.11],.038);
  }

  // Short, shaded volume visible through the two banks of aluminium sliders.
  box('#282424',-3.9,deck,-5.9,17.4,3.44,.2);
  box('#292629',-3.9,4.68,-2.48,17.4,.12,7.04);
  for (const s of sides) {
    box(granite,3.74*s,deck,-2.76,.36,3.32,6.08);
    for (let i=0;i<4;i++) {
      const x = s*(.85+i*.76);
      box(i%2 ? '#594b42' : '#413834',x,deck,-5.74,.728,3.25,.12);
      box(i%2 ? '#877361' : '#6e6053',x,1.52,-5.64,.58,2.03,.05);
      for (const z of [-1.1,-2.8,-4.5]) b.disc('glow:#ffd89f',x,z,4.655,.064,.064,.03,10);
      const dz = i===1 || i===2 ? .012 : -.043;
      box(glass,x,1.4,dz,.744,2.15,.016);
      for (const t of sides) box(frame,x+.37*t,1.4,dz,.028,2.16,.045);
      box(frame,x,deck,dz,.76,.063,.052);
    }
    for (const x of [.44,3.54]) box('metal:#953d29',s*x,deck,.106,.064,3.32,.128);
    box(frame,s*1.99,3.54,0,3.05,.098,.14);
    box(joint,s*1.99,3.55,.09,.13,.048,.055);
    box(glass,s*1.99,3.64,-.03,3.03,1.02,.022);
    box(frame,s*2.85,3.64,0,.117,1.03,.069);
    box('#514740',1.99*s,4.02,.113,3.04,.66,.09);
    for (let i=0;i<9;i++) box('metal:#a2998d',1.99*s,4.026+i*.072,.165,3.04,.065,.043);
    box('metal:#95857a',1.99*s,deck,.066,3.1,.018,.29);
  }
  box(granite,0,deck,-.08,.88,3.32,.86);
  for (const s of sides) for (let i=0;i<3;i++) box('stone:#453e40',s*.22,deck+i*1.107,.354,.433,1.1,.015);
  box(granite,-8.25,deck,-2.93,8.7,3.32,5.86);
  box('metal:#51494b',-8.26,1.48,.08,8.49,3.05,.09);
  for (let i=0;i<5;i++) box(glass,-11.63+i*1.69,1.53,.145,1.66,2.97,.018);

  // Butt-jointed mirror panels and the projecting round bay to the right.
  function curtain(left,z,n,y,rows) {
    box('#1c3031',left+n*.525,y,z-.11,n*1.05,rows*1.05,.2);
    const panel = (key,x,h,w,d) => b.quad(key,[x,h,d],[x+w,h,d],[x+w,h+w,d],[x,h+w,d]);
    for (let i=0;i<n;i++) for (let j=0;j<rows;j++) {
      const x = left+i*1.05, h = y+j*1.05;
      panel((i+2*j)%5 ? 'metal:#4e7673' : 'metal:#577e79',x+.012,h+.012,1.026,z+.018);
      panel('metal:#b3aaa4',x-.023,h-.023,.046,z+.03);
    }
    box(glass,left+n*.525,y,z+.046,n*1.05,rows*1.05,.009);
  }
  box('#273d3d',2.625,4.8,-4.4,30.45,9.45,3.2);
  box('metal:#3e6160',-5.775,4.8,-1.55,13.65,9.45,2.62);
  curtain(-12.6,-.18,13,4.8,9);
  curtain(1.05,-2.69,16,4.8,9);
  curtain(9.45,-2.69,8,1.65,3);
  box(granite,13.65,deck,-4.32,8.4,.29,3.36);
  box('#26302e',10.85,deck,-4.44,14,3.44,3.12);
  const cx = 6.66, cz = -2.65;
  b.disc(granite,cx,cz,deck,2.76,2.76,3.15,56);
  for (const y of [1.49,2.52,3.55]) b.lathe('stone:#574e4d',cx,cz,y,[[2.766,0],[2.766,.015]],56);
  // Two recessed grilles follow the curve of the stone drum.
  const vent = (a,y) => [cx+2.775*Math.sin(a),y,cz+2.775*Math.cos(a)];
  for (const a of [-1.24,-.68]) for (let j=0;j<4;j++) {
    const t = a+j*.108;
    b.quad('#141418',vent(t,1.54),vent(t+.108,1.54),vent(t+.108,1.82),vent(t,1.82));
    b.rod('metal:#696362',vent(t,1.825),vent(t+.108,1.825),.014,.014,5);
  }
  b.disc('metal:#6e6762',cx,cz,4.51,2.87,2.87,.095,56);
  b.disc('metal:#779895',cx,cz,4.605,2.8,2.8,9.645,56);
  b.disc(glass,cx,cz,4.61,2.815,2.815,9.65,56);
  for (let i=1;i<=8;i++) b.lathe('#2b3437',cx,cz,4.6+i*1.075,[[2.8,0],[2.83,.01],[2.83,.033],[2.8,.04]],56);
  for (let i=-3;i<=3;i++) {
    const a = i*Math.PI/7, x = cx+2.812*Math.sin(a), z = cz+2.812*Math.cos(a);
    b.rod('#263234',[x,4.6,z],[x,14.25,z],.019,.019,6);
    for (let j=1;j<=8;j++) box(frame,x,4.59+j*1.075,z,.054,.058,.056);
  }

  // Timber fascia across both portals; smaller English baseline sits left of centre.
  box('wood:#462a23',-3.9,4.8,.49,17.4,3.045,1.05);
  const wood = ['wood:#744635','wood:#845241','wood:#704337','wood:#7a4b3b'];
  for (let i=0;i<21;i++) for (let j=0;j<4;j++) {
    box(wood[(i*3+j+i%3)%4],-10.425+j*4.35,4.803+i*.145,1.04,4.346,.137,.05);
  }
  wordmark(b);
  sign(-.42,5.28,1.124,6.2,.36,'','MILAD NOOR SHOPPING CENTER','transparent','#fffaf6');
  for (const s of sides) {
    const p = [s*4.56,5.13,1.145], q = [s*4.44,5.055,1.32];
    box(frame,p[0],5.09,1.11,.1,.085,.12);
    b.rod(frame,p,q,.057,.063,10);
    b.ball('#252127',...q,.054,.052,.054,7);
  }
  box('#365a8a',4.58,4.832,1.08,.153,.104,.035);
  box(frame,-6.73,5.52,1.11,5.68,1.79,.084);
  box('#89979d',-6.73,5.59,1.16,5.54,1.65,.018);
  box('#a4b2bc',-7.18,5.591,1.175,1.38,1.648,.02);
  b.ball('#333037',-7.44,6.19,1.185,.29,.57,.035);
  b.ball('#514945',-7.57,6.88,1.185,.185,.24,.028);
  box('#221e26',-7.04,5.98,1.21,.49,.68,.045);
  sign(-5.27,6.6,1.19,1.89,.48,'','HOTİÇ','transparent','#f1f0eb');
  sign(-5.27,6.13,1.19,1.55,.25,'نمایندگی رسمی','','transparent','#e6e2de');

  // Planted pocket and three-headed street lamp against the left end of the stair.
  b.floor('#43352d',-7.35,4.25,3.6,1.58,1.365);
  for (let i=0;i<13;i++) {
    const x = -7.34+1.42*Math.sin(i*2.4), y = 2.55+(i%5)*.32, z = 4.2+.49*Math.cos(i*2.4);
    b.rod('wood:#554436',[-7.3,1.36,4.18],[x,y,z],.036,.013);
    for (let j=0;j<5;j++) b.ball(j%2 ? '#4b6137' : '#627549',x+.29*Math.sin(j*2.5),y+.24*Math.cos(i+j),z+.23*Math.cos(j*2.5),.25,.26,.23,5);
  }
  const lamp = 'metal:#49606a';
  b.lathe(lamp,-5.16,4.83,deck,[[.21,0],[.21,.09],[.104,.4],[.056,7.22],[0,7.22]],10);
  for (let i=0;i<3;i++) {
    const x = -5.16+.5*Math.cos(i*2.094), z = 4.83+.5*Math.sin(i*2.094);
    b.rod(lamp,[-5.16,8.48,4.83],[x,8.58,z],.028);
    b.disc('metal:#272a2e',x,z,8.53,.209,.132,.071,10);
    b.disc('glow:#fae3c4',x,z,8.519,.158,.085,.013,10);
  }
}
