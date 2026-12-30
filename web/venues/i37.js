// Shadab Street, just east of the Nejatollahi / Warsaw junction.
const rows = [-2.12, -4.26, -6.4, -8.54];
export const venue = {
  name: 'Shirin Banoo', fa: 'شیرین بانو',
  photos: ['https://balad.ir/p/1EkBiU8SQJLcat/gallery'], // review_photo-45495, poi_photo-95397, poi_photo-957037
  observed: 'Balad’s رستوران سلف سرویس شیرین بانو on Shadab matches the Shirin restaurant pin to the metre. Two street views show the rose letters on silver panels, green kebab blade, inset glass door, rail and condenser. Inside: long cherry tables, two-panel ladder chairs, gold calligraphy on a dark wall, framed blue landscape, cream grooved lining, lights and CCTV cabinet.',
  estimated: 'Used the later street view with exposed metal above the sign rather than the older red banner. Dimensions, stair rise (levelled for walking), open door position, chair spacing, room depth and obscured right and rear returns inferred. Paintings and scrolling LEDs abbreviated. Upper facade cropped above one window pair per bay.',
  width: 7.3, depth: 11.4, entry: .46,
  eye: [-5.36, 5.92, .16], aim: [-.72, -.28],
  solids: [[-3.54,-5.7,.11,5.7], [0,-11.3,3.65,.1], [2.53,-5.7,1.12,5.7],
    [-1.96,-.52,1.69,.52], [1.32,-1.02,.19,1.02], [-2.04,-10.71,1.39,.49],
    ...rows.map(z => [-1.77,z,1.54,.95])],
};

const black = 'metal:#171a24', steel = 'metal:#b9c3c4', ivory = 'plaster:#f6ebd6';
const copper = 'wood:#b9582b', gold = 'metal:#d39a45', white = 'glow:#fff9e7';

// Each pair of rails describes the two cut edges of a raised Persian pen stroke.
function lettering(b) {
  const p = (u,v,d=.346) => [-3.6+u*.005, 5.39-v*.005, d];
  function stroke(...cuts) {
    let a, c;
    const rails = cuts.length<4 ? cuts : cuts.flatMap((cut,i) => i===0 || i===cuts.length-1 ? [cut] :
      [-1,1].map(s=>cut.map((x,j)=>x*.75+cuts[i+s][j]*.25)));
    for (const [x,y,u,v] of rails) {
      const m = p(x,y), n = p(u,v), back = q => [q[0],q[1],.223];
      if (a) {
        b.quad('#dd8486',a,m,n,c);
        b.quad('metal:#c16369',back(a),back(m),m,a);
        b.quad('metal:#843340',c,n,back(n),back(c));
        b.rod('#f2afa7',a,m,.005,.005,4);
      } else b.quad('#943f46',back(m),back(n),n,m);
      a=m; c=n;
    }
    b.quad('#9e4248',a,c,[c[0],c[1],.223],[a[0],a[1],.223]);
  }
  stroke([766,340,772,346],[801,316,813,328],[832,285,849,301],[858,248,876,267],
    [882,222,899,242],[905,204,917,234],[925,196,932,232],[947,195,952,214],
    [963,179,979,195],[977,165,991,178],[995,153,998,158]);
  stroke([683,236,689,239],[666,255,677,269],[651,287,672,294],[647,319,677,311],
    [654,349,690,325],[673,367,709,331],[699,371,727,329],[725,366,744,321],
    [752,351,757,305],[771,331,765,276],[783,298,767,240],[790,254,774,222],
    [804,232,792,212],[817,198,809,199]);
  stroke([621,143,628,141],[605,170,625,181],[598,217,625,226],[601,270,627,248],
    [614,293,635,256],[640,295,645,253],[654,238,648,238]);
  stroke([480,291,485,295],[514,275,529,286],[552,249,551,273],[533,249,569,246],
    [516,239,573,230],[524,215,580,207],[538,199,560,218],[553,198,556,214]);
  stroke([556,197,573,228],[569,169,586,201],[585,154,590,158]);
  for (const [u,v] of [[961,69],[945,113],[981,113],[890,381],[925,381],[774,397],
    [808,397],[726,261],[617,400],[560,77]])
    stroke([u-20,v+6,u-18,v+10],[u-4,v-23,u+5,v+23],[u+14,v-10,u+19,v-4]);
}

function frontage(b, sign) {
  const box = b.box.bind(b), pale = 'metal:#d2d9dc', stone = 'stone:#baa895';
  // Two upstairs window pairs and the exposed folded metal backing between them and the sign.
  box(stone,0,2.88,-5.96,7.3,5.11,10.88);
  for (const x of [-1.92,1.33]) {
    box('#524d4a',x,6.26,-.49,2.12,1.59,.08);
    for (let i=0;i<18;i++) box(i%2?'#dedcd0':'#cbc8bc',x+(i-8.5)*.11,6.36,-.414,.108,1.4,.05);
    box('glass:#64737a',x,6.34,-.359,2,1.44,.02);
    for (const dx of [-1,0,1]) box(pale,x+dx,6.31,-.34,.056,1.5,.1);
    for (const y of [6.28,7.76]) box(pale,x,y,-.33,2.08,.06,.12);
  }
  box('metal:#827265',0,5.35,-.3,7.26,1.24,.47);
  for (let i=0;i<29;i++) {
    const x=(i-14)*.247;
    box(i%3?'metal:#dedbd1':'metal:#d5d4cb',x,5.39,-.056,.239,1.17,.102);
    box(steel,x-.116,5.4,-.038,.017,1.14,.073);
    for (const y of [5.66,6.42]) box('#847d70',x-.065,y,-.005,.027,.039,.01);
  }
  box('metal:#6a635c',0,6.55,-.25,7.3,.07,.5);
  box('#6f6967',-.85,2.89,-.21,5.54,2.49,.79);
  for (let i=0;i<5;i++) for (const [y,h] of [[2.89,.8],[3.705,1.685]])
    box(pale,-3.05+1.1*i,y,.201,1.086,h,.042);
  lettering(b);
  for (let i=0;i<3;i++) sign(-2.51,3.745-.22*i,.244,1.35,.218,'','889301'+(78+i),'transparent','#202125');

  // Glazed opening, an open frameless leaf with loop pull, and the low metal rail.
  box(steel,-.91,2.73,-.51,5.43,.16,1.02);
  for (const x of [-3.37,1.53]) box(pale,x,0,-.53,.5,2.74,1.024);
  box(pale,-1.75,0,-.64,2.78,.53,.42);
  box('glass:#738991',-1.75,.53,-.693,2.76,2.2,.015);
  for (const x of [-3.11,-.84,-.36,1.26]) box(steel,x,.52,-.687,.036,2.21,.06);
  for (const y of [.51,2.68]) box(steel,-1.75,y,-.664,2.81,.045,.086);
  box('glass:#95aaad',1.23,.035,-1.22,.024,2.615,1.12);
  for (const y of [.03,2.62]) box(steel,1.23,y,-1.22,.04,.055,1.13);
  for (const s of [-1,1]) for (let j=0;j<7;j++) {
    const q = t => [1.23+s*.085*Math.sin(t*Math.PI/7),1+.142*Math.cos(t*Math.PI/7),-1.66];
    b.rod(steel,q(j),q(j+1),.012);
  }
  for (let i=0;i<3;i++) box('stone:#b9b6aa',.45,.002,-.13-.245*i,1.57,.013,.222);
  for (const h of [.73,.99]) b.rod(pale,[-.33,h+.2,-.81],[-.33,h-.18,-.045],.027);
  for (const [z,h] of [[-.81,1.19],[-.045,.81]]) b.rod(steel,[-.33,0,z],[-.33,h,z],.024);
  b.rod(steel,[-3.14,.29,-.23],[-.34,.29,-.23],.025);
  for (const x of [-2.12,-.9]) b.rod(steel,[x,0,-.23],[x,.52,-.23],.02);
  box('#175996',1.55,1.65,-.009,.155,.118,.018);
  for (const x of [-1.53,.72]) b.disc(white,x,-.36,2.706,.062,.062,.026,10);
  box('#b2a898',-3.55,1.978,-.012,.179,.339,.022);
  // Red ticker behind the glass and the two faces of the hanging green kebab sign.
  box(black,-2.16,2.08,-.78,1.95,.49,.09);
  for (const y of [2.117,2.518]) box('glow:#ff183f',-2.16,y,-.727,1.88,.015,.014);
  sign(-2.16,2.32,-.716,1.7,.39,'جوجه','','transparent','#ff1846');
  box(black,-2.85,2.32,.37,.11,.55,1.05);
  for (const s of [-1,1]) {
    const x = -2.85+s*.058;
    sign(x+s*.01,2.679,.37,.94,.327,'کباب ها','','transparent','#2bff8b',s*Math.PI/2);
    for (const y of [2.35,2.83]) box('glow:#26f586',x,y,.37,.012,.014,.99);
    for (let i=0;i<4;i++) {
      const z=.81-i*.241, led='glow:#20fd94';
      box(led,x,2.435,z-.086,.014,.017,.19);
      for (const k of [-1,1]) b.rod(led,[x,2.443,z-.18],[x,2.443+k*.055,z-.11],.012);
    }
  }
  // Recess at the right and its stand-off compressor, grille, line set and junction box.
  box(stone,2.71,0,-6.315,1.88,2.88,10.17);
  box(stone,3.56,0,-.615,.18,2.88,1.23);
  box('wood:#3f2925',2.38,0,-1.18,1.18,2.28,.132);
  box('metal:#d0ccbd',2.74,2.31,-.568,1.72,.57,1.122);
  box('glass:#61717a',2.39,4.27,-.468,.87,1.02,.18);
  for (const x of [1.96,2.38,2.81]) box(steel,x,4.27,-.358,.04,1.07,.06);
  box('#e0dbca',2.56,3.33,-.282,1.075,.79,.428);
  const fan=(t,r,z)=>[2.45+r*Math.cos(t),3.72+r*Math.sin(t),z];
  for (let j=0;j<24;j++) {
    const t=j*Math.PI/12, u=(j+1)*Math.PI/12;
    b.quad('#344344',fan(t,.334,-.057),fan(u,.334,-.057),fan(u,.03,-.057),fan(t,.03,-.057));
    if (j%4===0) b.quad('#617270',fan(t,.288,-.049),fan(t+.58,.283,-.049),fan(t+.078,.031,-.049),fan(t-.35,.042,-.049));
  }
  box(steel,2.45,3.665,-.043,.11,.11,.01);
  for (let i=-5;i<=5;i++) {
    const h=Math.sqrt(.106-i*i*.0036);
    box(steel,2.45+i*.06,3.72-h,-.034,.013,2*h,.016);
  }
  for (const x of [2.17,2.91]) b.rod(steel,[x,3.31,-.063],[x,2.97,-.508],.024);
  box('#b2a898',3.24,1.46,-1.163,.28,.39,.2);
  const cable=[[2.24,3.32,-.29],[2.04,3,-.48],[2.02,2.45,-.48],[2.19,2.16,-.6],[2.31,2.21,-.81],[3.19,2.22,-1.14],[3.24,1.8,-1.14]];
  cable.slice(1).forEach((q,i)=>b.rod('#5a4940',cable[i],q,.016));
  b.lathe('#926248',2.103,-.32,0,[[.158,0],[.212,.374],[.225,.38],[.225,.428],[.18,.428]],12);
  b.disc('#423326',2.103,-.32,.37,.186,.186,.039,12);
  for (let j=0;j<17;j++) {
    const x=2.103+.19*Math.cos(j*2.4), y=.64+.047*j, z=-.32+.174*Math.sin(j*2.4);
    b.rod('#515f31',[2.103,.38,-.32],[x,y,z],.009,.005,4);
    for (let i=0;i<8;i++) {
      const t=i*2.4+j, leaf=(u,v,h)=>[x+u*Math.cos(t)-v*Math.sin(t),y+h-i*.022,z+u*Math.sin(t)+v*Math.cos(t)];
      const A=leaf(0,0,0), B=leaf(.061,0,.038), C=leaf(.115,0,.008);
      for (const s of [-1,1]) b.quad((i+j)%3?'#577343':'#859a5a',A,B,C,leaf(.058,s*.036,.013));
    }
  }
}

// Bent tube, black vinyl pad, two tapered cherry panels and an open ladder in between.
function chair(b,x,z,side) {
  const p = (a,y,d) => side ? [x+a,y,z+d*side] : [x+d,y,z+a];
  const tube = (a,c,r=.012) => b.rod(black,a,c,r,r,5);
  b.box(black,x,.406,z,.414,.036,.414);
  b.box('fabric:#251e21',x,.442,z,.399,.034,.399);
  for (const s of [-1,1]) {
    const foot=p(.187*s,0,.225), hip=p(.18*s,.43,.187), cap=p(.226*s,1.012,.261);
    tube(foot,hip); tube(hip,cap,.015); tube(p(.177*s,0,-.183),p(.177*s,.42,-.183));
    tube(p(.177*s,.202,-.183),p(.182*s,.202,.208),.006);
    tube(p(.052*s,.665,.216),p(.069*s,.983,.257),.009);
    tube(cap,p(.226*s,1.027,.262),.021);
    b.quad(copper,p(.061*s,.675,.219),p(.18*s,.675,.219),p(.207*s,.972,.256),p(.076*s,.972,.256));
    for (const h of [.672,.98]) tube(p(s*.055,h,.217+(h-.672)*.13),p(s*.21,h,.217+(h-.672)*.13),.008);
  }
  for (let i=0;i<7;i++) {
    const w=i===6?.22:.052+i*.003;
    tube(p(-w,.677+i*.051,.219+i*.0065),p(w,.677+i*.051,.219+i*.0065),i===6?.01:.004);
  }
}

function table(b,z) {
  const x=-1.98;
  b.box(black,x,.644,z,2.38,.096,.815);
  b.box('wood:#b54d25',x,.74,z,2.46,.049,.89);
  for (const s of [-1,1]) {
    for (const t of [-1,1]) b.box(black,x+t*1.14,0,z+.362*s,.069,.66,.069);
    for (let i=-1;i<=1;i++) chair(b,x+i*.743,z+s*(i===0?.655:.697),s);
  }
  chair(b,-.525,z,0);
  // Lucite tissue dispenser, folded paper and pepper pot.
  b.box('#efece4',x,.79,z,.242,.077,.124);
  b.box('glass:#e2eee8',x,.789,z,.254,.087,.133);
  b.box('#a29a8a',x,.877,z,.131,.003,.018);
  b.quad('#fffdf8',[x-.047,.878,z],[x+.053,.878,z],[x+.016,.975,z+.028],[x-.048,.931,z+.012]);
  b.quad('#efece5',[x+.053,.878,z],[x+.08,.923,z-.024],[x+.02,.963,z+.017],[x+.014,.94,z+.02]);
  b.disc(black,x-.167,z,.79,.029,.029,.072,8);
  b.lathe(steel,x-.167,z,.862,[[.031,0],[.03,.013],[.017,.024],[.001,.025]],8);
}

function paintings(b) {
  // The gold-leaf panel: broad, tapering loops of burgundy over torn edges.
  b.box('#281d25',-3.397,1.23,-3.11,.07,1.37,1.84);
  const a=(u,v,k=0)=>[-3.352+k*.001,2.60-v*1.37,-2.19-u*1.84];
  for (let i=0;i<18;i++) {
    const edge=t=>.92+.045*Math.sin(t*7.4);
    const l=.044+i*.05, r=l+.05;
    b.quad(i%4?'metal:#dbab53':'metal:#e4b75f',a(l,0),a(r,0),a(r,edge(i+1)),a(l,edge(i)));
  }
  const ink=(k,...pts)=>{
    for (let i=1;i<pts.length;i++) {
      const [x,y,t]=pts[i-1], [u,v,w]=pts[i];
      b.quad('#901628',a(x,y,k),a(u,v,k),a(u+w*.43,v+w,k),a(x+t*.43,y+t,k));
    }
  };
  for (const offset of [.08,.37,.659]) {
    ink(offset*10,[offset,.88,.03],[offset+.04,.68,.12],[offset+.167,.49,.08],
      [offset+.266,.37,.063],[offset+.181,.321,.075],[offset+.136,.49,.094],
      [offset+.115,.731,.11],[offset+.19,.78,.106],[offset+.283,.59,.04]);
  }
  ink(9,[.067,.46,.085],[.17,.23,.089],[.24,.11,.08],[.194,.012,.07],[.16,.124,.082],[.181,.23,.066],[.505,0,.023]);
  ink(10,[.084,.72,.01],[.212,.55,.09],[.45,.503,.107],[.735,.081,.017]);
  ink(11,[.286,.944,.025],[.481,.731,.133],[.75,.315,.019]);
  ink(12,[.728,.009,.029],[.84,.155,.095],[.927,.143,.044],[.87,.024,.059],[.81,.048,.045]);
  // Gilt frame, cool mountain ridges and their broken reflection on the lake.
  const z=-5.32;
  for (const [x,w,h,key] of [[-3.434,1.23,1.07,gold],[-3.412,1.17,1.01,'#683b20'],[-3.392,1.12,.964,gold],[-3.372,1.04,.89,'#8eacc4']])
    b.box(key,x,1.74-h/2,z,.028,h,w);
  b.box('#415d79',-3.35,1.31,z,.015,.427,1.034);
  for (let i=0;i<11;i++) {
    const u=z+.507-i*.092, h=.172+Math.sin(i*1.7)*.078;
    for (const s of [-1,1]) b.quad(s>0?'#344869':'#617d95',[-3.336,1.747,u],[-3.336,1.747,u-.097],
      [-3.336,1.747+s*(h+.034),u-.07],[-3.336,1.747+s*h,u-.029]);
    b.box('#a9c2ce',-3.327,1.32+i*.037,z+.31*Math.cos(i*1.8),.005,.007,.176);
  }
  for (const s of [-1,1]) b.quad('#e9c780',[-3.313,1.57,z+s*.147],[-3.313,1.54,z+s*.082],
    [-3.313,1.87,z+s*.049],[-3.313,1.896,z+s*.061]);
  b.box('wood:#d1a153',-3.429,1.29,-9.07,.052,.96,.96);
  for (let i=0;i<22;i++) {
    const u=-8.66-i*.038, y=1.45+.28*Math.abs(Math.cos(i*.151));
    b.rod('#714020',[-3.393,y,u],[-3.393,y+.18+.103*Math.sin(i),u-.079],.012,.004,4);
  }
}

export function draw(b,sign) {
  const box=b.box.bind(b);
  box('stone:#b9a489',0,-.16,-5.7,7.3,.16,11.4);
  box(ivory,-3.55,0,-5.795,.2,2.88,11.21);
  box(ivory,1.59,0,-6.14,.36,2.88,10.52);
  box(ivory,-1,0,-11.3,5.06,2.88,.2);
  box('plaster:#fffcf1',-1,2.779,-6.19,5.06,.105,10.42);
  for (const x of [-3.442,1.40]) {
    for (const y of [.65,1.3,1.76,1.90,2.04,2.18,2.32,2.46]) box('#b7a688',x,y,-6.18,.019,.008,10.29);
    for (let i=0;i<9;i++) box('#cfbea4',x,.04,-1.92-i*1.08,.015,1.715,.006);
    box('#eae4d7',x,2.59,-6.19,.41,.186,10.33);
  }
  for (let i=0;i<11;i++) box('wood:#321d24',-3.417,0,-1.167-i*.322,.06,2.605,.317);
  for (const z of [-1.17,-6.51,-10.65]) {
    box('#fffaf1',-1,2.578,z,4.87,.213,.48);
    for (const x of [-2.57,-1,.57]) {
      b.disc(steel,x,z,2.559,.091,.091,.019,10);
      b.disc(white,x,z,2.55,.074,.074,.02,10);
    }
  }
  // Wall shells, speaker, camera and two red menu sheets just inside the door.
  for (const z of [-5.28,-7.24,-8.66,-10.27]) {
    b.ball(white,-3.403,2.418,z,.141,.161,.147,8);
    b.rod(gold,[-3.416,2.357,z-.154],[-3.416,2.357,z+.154],.009);
  }
  box(black,-3.299,2.309,-6.06,.248,.356,.188);
  box('#eee5d3',-3.373,0,-6.772,.044,2.591,.047);
  b.ball('#e8e4da',-2.95,2.536,-6.49,.092,.084,.092,8);
  b.ball('#29343b',-2.95,2.487,-6.45,.046,.048,.049,7);
  for (const z of [-1.49,-2.24]) {
    box('#982d33',1.377,1.333,z,.035,1.016,.674);
    for (let i=0;i<13;i++) box('#cf9d8e',1.356,1.39+i*.071,z,.014,.013,i%3?.53:.444);
  }
  paintings(b);
  for (const z of rows) table(b,z);
  // Brown file drawers with silver pulls, receiver and the small multiscreen monitor.
  box('wood:#50352b',-2.74,0,-10.78,1.04,1.195,.799);
  for (let i=0;i<3;i++) {
    box('wood:#714c37',-2.74,.043+i*.381,-10.362,.993,.364,.038);
    box(steel,-2.74,.24+i*.381,-10.319,.246,.024,.053);
  }
  box(black,-2.81,1.195,-10.631,.656,.134,.443);
  for (let i=0;i<9;i++) box(i===2?'glow:#66bcee':'#484850',-3.055+i*.058,1.24,-10.4,.032,.039,.025);
  box(black,-2.659,1.322,-10.64,.968,.599,.091);
  for (let i=0;i<9;i++) {
    const x=-2.961+i%3*.303, y=1.358+Math.floor(i/3)*.177;
    box(i===2?'#233144':'glow:#8faec1',x,y,-10.59,.292,.168,.02);
    box('#475e74',x+.07*Math.sin(i),y+.015,-10.571,.084,.11,.021);
  }
  box(black,-2.82,2.138,-10.91,1.026,.437,.149);
  b.rod(black,[-3.01,2.21,-10.87],[-2.98,1.852,-10.671],.008);
  // The cut-off stainless unit and stack of white plates beside the monitor.
  box('metal:#8d8a78',-1.42,0,-10.805,1.43,.873,.764);
  box(steel,-1.42,.87,-10.73,1.49,.044,.889);
  box('metal:#9d957d',-1.42,.915,-11.08,1.42,.47,.074);
  box(steel,-1.42,1.38,-10.832,1.45,.044,.607);
  box('glow:#ffe7b0',-1.42,1.349,-10.834,1.26,.029,.035);
  for (const x of [-2.083,-.757]) b.rod(steel,[x,.905,-10.446],[x,1.405,-10.576],.019);
  for (let i=0;i<8;i++) b.disc('#eeeae0',-1.793,-10.826,1.426+i*.028,.143,.143,.019,12);
  frontage(b,sign);
}
