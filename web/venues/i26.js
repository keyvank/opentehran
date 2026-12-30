// Ghajari, Iranshahr — the signed, eat-in version of the restaurant.
export const venue = {
  name: 'Ghajari Restaurant', fa: 'رستوران قجری',
  // Balad poi_photo-107500, 671520 (day), 362352 (open at night), 23076/23078 (table details).
  photos: ['https://balad.ir/p/4wQrb4YnzBbYAS/gallery'],
  observed: 'Tehran, Iranshahr: Balad مطبخ قجری is 6 m from the pin. The signed frontage has the same 88335040 number as ghajarifood.com (Iranshahr St, 35.712391, 51.418565) and the printed menu. Square calligraphic board, twin floods, wired-glass stair bay, flower recesses in splayed stone jambs, colour panes, easel and steps.',
  estimated: 'Historical frontage. Menu 822354 gives N Iranshahr 280; the newer Khosro 11 pin and mosque-side views 822355/6 may reflect a move to takeaway. The signed entrance is not confirmed there today. Heights and depths scaled from door; stairs compressed. Back room layout inferred from sightline and close-ups of brick, glass-topped tables and service.',
  width: 3.72, depth: 6.9, entry: .115, eye: [.38,6.42,.223], aim: [0,-.2],
  solids: [[0,-6.82,1.86,.08], [0,-6.34,.53,.32], [-.72,-.34,.25,.31],
    ...[-1,1].flatMap(s => [[1.79*s,-3.63,.07,3.27], [1.50*s,-.46,.36,.15],
      [1.33*s,-1.89,.53,1.34], [.91*s,-.19,.21,.17], [1.20*s,-4.76,.46,1.04]])],
};

const sides = [-1,1], stone = 'stone:#dbccb9', trim = 'metal:#352c2a', wood = 'wood:#46271f';
const leaf = ['#40602a','#32491f','#78983d','#5c8036'], steel = 'metal:#a2998a';

// Broad-nib lettering, in an 800 x 780 design grid. Sweep an interpolated
// variable-width line; the same pen draws the paired, curling corner leaves.
function panel(b, sign) {
  const wine = '#902f36', brown = '#533736', p = (x,y) => [(x-400)*.00455,6.14-y*3.44/780,-.091];
  const brush = (ink, path) => {
    let tail;
    for (let i=1;i<path.length;i++) {
      const a=path[i-1], c=path[i], l=path[i-2]||a, r=path[i+1]||c;
      for (let j=i===1 ? 0 : 1;j<=4;j++) {
        const t=j/4, u=1-t, q=a.map((v,k) => (v*(1+2*t)+t*(c[k]-l[k])/2)*u*u
          +(c[k]*(1+2*u)-u*(r[k]-v)/2)*t*t);
        const [dx,dy]=a.map((v,k) => u*(c[k]-l[k])+t*(r[k]-v)), w=q[2]/Math.hypot(dx,dy);
        const edge=sides.map(s=>p(q[0]+s*w*dy,q[1]-s*w*dx));
        if (tail) b.quad(ink,tail[0],tail[1],edge[1],edge[0]);
        tail=edge;
      }
    }
  };
  // مطبخ قجری — high ط loop and descending خ, paired dots, long returning ی.
  const pen = (...a) => brush(wine,a);
  pen([522,242,5],[511,254,15],[494,264,5],[465,286,6],[432,293,10],[405,287,8],[382,300,2]);
  pen([428,286,2],[451,258,5],[469,252,8],[476,260,5],[463,281,3]);
  pen([436,276,1],[446,252,4],[452,218,4],[466,187,.5]);
  pen([382,298,1],[375,315,6],[414,319,5],[379,349,2],[345,397,5],[340,444,10],
    [375,468,16],[431,453,6],[469,411,.6]);
  pen([381,187,.5],[382,204,2],[391,202,2],[397,189,3],[405,200,1]);
  pen([503,224,.5],[521,213,2]);
  pen([290,368,.7],[265,405,5],[205,435,8],[172,466,3],[176,489,13],[205,502,17],[224,490,1]);
  pen([252,517,2],[275,509,10],[303,504,14],[405,511,17],[614,501,13],[702,493,7],[712,490,.5]);
  pen([301,401,4],[303,383,10],[310,375,7],[320,387,9],[317,413,4],[280,438,5],[259,461,2]);
  pen([261,461,2],[304,455,6],[289,481,4],[248,499,9],[192,556,4],[154,582,.4]);
  for (const [x,y] of [[396,247],[412,365],[297,302],[330,300],[277,544],[515,252]])
    b.quad(wine,p(x-16,y+5),p(x+1,y-20),p(x+15,y-4),p(x-1,y+18));
  for (const [x,y] of [[267,273],[218,375]])
    pen([x+3,y+15,.5],[x+11,y+4,3],[x,y,3],[x+14,y-11,4],[x+78,y-22,5]);
  const outline=[[53,41],[747,41],[747,733],[53,733],[53,41]];
  for (let i=1;i<outline.length;i++) brush(brown,outline.slice(i-1,i+1).map(a=>[...a,1.6]));
  for (const sx of sides) for (const sy of sides) for (const flip of [true,false]) {
    const curl=(...a)=>brush(brown,a.map(([x,y,w]) => [400+sx*(329-(flip?y:x)),387+sy*(327-(flip?x:y)),w]));
    curl([1,1,.6],[5,11,4],[31,22,3],[77,11,2],[113,1,6],[136,8,4],[143,26,2],[154,29,5],[169,10,.4]);
    curl([20,20,.5],[13,3,3],[27,-3,4],[34,7,3],[25,9,.5]);
    for (let i=0;i<4;i++) {
      const d=i*18, h=i*3;
      curl([d+26,21-h,1],[d+48,25-h,5],[d+63,41-h,4],[d+73,38-h,.5]);
      curl([d+34,22-h,1],[d+46,12-h,4],[d+49,-1-h/2,.5]);
    }
    curl([81,12,1],[112,9,4],[128,23,6],[119,37,2],[107,35,.5]);
    curl([170,15,1],[179,10,4],[190,3,.5]);
    curl([205,2,3],[310,2,.4]);
  }
  sign(.055,3.19,-.085,1.38,.29,'۸۸۳۳۵۰۴۰','','transparent',brown);
}

export function draw(b, sign) {
  const box=b.box.bind(b), rod=b.rod.bind(b), {sin,cos}=Math;
  const green='metal:#294938', alabaster='stone:#f3e7d4';
  box('stone:#635449',0,-.17,-3.45,3.72,.17,6.9);
  b.floor('tile:#e3d5c2',0,-3.66,3.5,6.26,.003);
  b.floor('fabric:#362c28',0,-.82,1.01,.57,.008);
  box('brick:#bca58b',0,0,-6.82,3.72,2.88,.16);
  box('plaster:#e7d9c8',0,2.88,-3.63,3.72,.16,6.54);
  box('plaster:#745d53',0,3.04,-3.69,3.72,5.19,6.42);
  box(stone,0,2.36,-.71,2.36,.52,.33);
  box('metal:#2c2523',0,2.125,-.76,1.76,.235,.12);
  ['#962820','#313579','#178265','#ffd688','#9f2920','#206953','#303c77','#8f2424'].forEach((k,i)=>
    box(i===3?'glow:'+k:k,(i-3.5)*.208,2.18,-.694,.197,.159,.018));
  // The door leaves fold back inside the two angled cut-stone cheeks.
  for (const s of sides) {
    box('brick:#c3a98e',1.79*s,0,-3.75,.14,2.88,5.98);
    box(stone,1.30*s,0,-1.99,.84,2.88,2.48);
    box(wood,.855*s,0,-1.32,.066,2.135,1.21);
    for (let i=0;i<9;i++) box(trim,s*.813,.018,-.78-i*.137,.024,2.1,.033);
    box(trim,.847*s,0,-.718,.083,2.37,.084);
    rod(steel,[.796*s,.84,-1.76],[.796*s,1.22,-1.76],.014);
    for (const y of [.84,1.22]) rod(steel,[.844*s,y,-1.76],[.79*s,y,-1.76],.014);
    box(stone,1.024*s,0,-.91,.292,2.36,.35);
    box(stone,1.50*s,0,-.75,.72,2.88,.28);
    // True niche returns and sill. Three small chartreuse pots in each.
    for (const [y,h] of [[0,1.02],[1.66,1.22]]) box(stone,1.5*s,y,-.485,.72,h,.25);
    for (const x of [1.197,1.803]) box(stone,x*s,1.02,-.485,.114,.64,.25);
    box('stone:#ad9883',s*1.50,1.02,-.606,.492,.64,.014);
    box('stone:#796251',s*1.50,1.51,-.594,.49,.15,.012);
    for (let i=-1;i<=1;i++) planter(s*1.50+i*.151,1.022,-.476,.068,'#89b936');
    const bevel=(u,v,d=0)=>[s*(.868+u*.272-d),v,-.736+u*.376+d];
    if (s>0) b.quad('#273762',bevel(.14,2.47,.012),bevel(.64,2.47,.012),bevel(.64,2.56,.012),bevel(.14,2.56,.012));
    const cheek=(key,y,h,d)=>b.quad(key,bevel(0,y,d),bevel(1,y,d),bevel(1,y+h,d),bevel(0,y+h,d));
    cheek(stone,0,2.88,0);
    for (let i=0;i<4;i++) {
      const q=(j,f)=>bevel(j===1||j===2?1-f:f,j<2?.04+f:.736-f,.005+f*.23);
      b.quad(i===2 ? alabaster : 'stone:#bfae9a',q(i,.064),q((i+1)%4,.064),q((i+1)%4,.134),q(i,.134));
    }
    const corners=[bevel(.14,.17,.036),bevel(.86,.17,.036),bevel(.86,.60,.036),bevel(.14,.60,.036)];
    for (let i=0;i<4;i++) b.quad([stone,alabaster,'stone:#bba591',stone][i],
      corners[i],corners[(i+1)%4],bevel(.5,.385,.066),bevel(.5,.385,.066));
    for (const [y,h,key] of [[.77,.028,'#77503c'],[.798,.046,alabaster],[.844,.019,trim],[2.43,.014,trim]]) {
      box(key,1.5*s,y,-.354,.72,h,.022);
      cheek(key,y,h,.013);
    }
    for (const x of [1.463,1.535]) box(trim,s*x,0,-.355,.015,.77,.015);
  }
  // Four stone nosings and the shallow landing back to the level dining floor.
  for (let i=0;i<4;i++) {
    box('stone:#846e5b',0,0,-2.20-.27*i,1.76,.052*(i+1),.27);
    box(stone,0,.052*(i+1),-2.18-.27*i,1.75,.017,.278);
  }
  b.quad(stone,[-.88,.225,-3.13],[.88,.225,-3.13],[.88,.005,-3.71],[-.88,.005,-3.71]);
  // Gas riser, elbows and regulator stand proud of the splay.
  for (const [x,y,h] of [[-1.026,1.73,.93],[-.73,2.21,.48]]) rod(alabaster,[x,y,-.404],[x,y+h,-.404],.019);
  for (const y of [1.737,2.209,2.435]) rod(alabaster,[-1.042,y,-.404],[y<2?-.96:-.713,y,-.404],.019);
  rod(steel,[-.996,1.79,-.56],[-.996,1.79,-.364],.082,.071,12);
  b.ball(alabaster,-.996,1.79,-.375,.063,.063,.034,8);
  // Marquee, pot rail and the two pools of light under the sill.
  box(green,0,2.664,-.42,3.70,.049,1.02);
  box(green,0,2.551,-.217,3.68,.032,.033);
  box('metal:#51453e',0,2.698,-.39,3.7,3.49,.57);
  box('plaster:#f5f4ee',0,2.70,-.107,3.64,3.44,.016);
  panel(b,sign);
  for (const s of sides) {
    for (const x of [.863,1.79]) box(green,s*x,2.57,-.217,.028,.11,.031);
    b.lathe('glow:#fff3dc',1.198*s,-.266,2.643,[[0,0],[.052,0],[.06,.023]],12);
    planter(s*1.506,1.57,-.21,.141,'#c7ae44');
    planter(s*.911,1.58,-.212,.139,s===1?'#b85732':'#a7ba61');
  }
  function planter(x,y,z,r,paint) {
    const hanging=r>.1;
    b.lathe(paint,x,z,y,[[0,0],[r*.73,0],[r,r*1.53],[r*1.05,r*1.73]],12);
    b.disc('#503c25',x,z,y+1.67*r,r,r,.01,10);
    if (hanging) for (const a of [0,2.094,4.189])
      rod(green,[x+r*cos(a),y+.2,z+r*sin(a)],[x,2.575,z],.005,.005,4);
    for (let i=0;i<(hanging?52:24);i++) {
      const a=i*2.4+x, lo=1.96+.48*sin(6.7*i), h=2.75+.76*cos(i*7.7);
      const q=(u,v,w)=>[x+r*(u*cos(a)+w*sin(a)),y+v*r,z+.93*r*(u*sin(a)-w*cos(a))];
      b.quad(leaf[i%4],q(.13,1.68,0),q(.69,h-.48,.26),q(1.38-.12*cos(i),lo+.1,0),q(.75,h-.28,-.26));
      if (i%2) b.quad(leaf[(i+2)%4],q(.23,1.71,0),q(.38,h+.11,.29),q(.74,h+.31,0),q(.66,h-.12,-.32));
    }
  }
  // The woody climber runs up the left edge, then turns over the sign rail.
  const cane='wood:#62452b', stem=[[-1.73,0,-.175],[-1.785,.89,-.165],[-1.694,1.73,-.125],
    [-1.77,2.48,-.076],[-1.60,2.92,-.051],[-1.30,3.18,-.049]];
  for (let i=1;i<stem.length;i++) rod(cane,stem[i-1],stem[i],.036-i*.005,.03-i*.005,6);
  for (let j=0;j<14;j++) {
    const i=1+j%4, x=-1.685+.133*sin(j*8)+(i===4?.31:0), y=stem[i][1]+.31*cos(j*2.7), z=i===4?-.051:-.102;
    rod(cane,stem[i],[x,y,z],.009,.003,4);
    for (let k=0;k<14;k++) {
      const a=k*2.42+j, u=Math.max(-1.782,x+(.075+.04*cos(i+k))*cos(a)), v=y+.137*sin(a), w=z+.019*cos(k*8);
      rod(cane,[x,y,z],[u,v,w],.003,.002,3);
      const angle=a+sin(7*k+j), f=(t,d)=>[u+t*cos(angle)-d*sin(angle),v+t*(sin(angle)-.3)+d*cos(angle),w+t*.14+d*.3];
      b.quad(leaf[(j+k)%4],f(-.044,0),f(.004,.045),f(.074,0),f(.022,-.041));
    }
  }
  // Grey glass stair strip, dark missing light and two finned floodlights.
  for (let i=0;i<5;i++) for (let j=0;j<3;j++)
    box(i===1&&j===1?'#29292d':['#95a6b1','#a6b6c4','#8e9ba8'][(i+j)%3],
      .48+(j-1)*.434,6.13+i*.408,-.455,.42,.394,.071);
  for (let j=0;j<4;j++) box(steel,.48+(j-1.5)*.434,6.12,-.42,.018,2.06,.028);
  for (let j=0;j<6;j++) box(steel,.48,6.122+j*.408,-.418,1.324,.018,.03);
  for (const s of sides) {
    rod(steel,[s*1.656,6.18,-.41],[s*1.656,8.22,-.41],.055);
    const x=s*.86;
    rod(trim,[x,6.15,-.146],[x,6.86,.376],.017);
    for (const d of sides) rod(trim,[x,6.86,.376],[x+.178*d,6.64,.42],.012);
    box(steel,x,6.504,.44,.368,.164,.202);
    for (let i=-5;i<=5;i++) box(trim,x+i*.028,6.56,.548,.008,.10,.018);
    b.quad('glow:#fdf4d7',[x-.17,6.514,.335],[x+.17,6.514,.335],[x+.17,6.49,.537],[x-.17,6.49,.537]);
  }
  // Menu easel: front feet, kick leg, ledge, two columns of prices, clipped slip.
  const oak='wood:#975626', paper='#eee2bd';
  for (const s of sides) rod(oak,[-.72+s*.212,0,-.139],[-.72+s*.119,1.60,-.34],.03,.026,5);
  box(oak,-.72,.436,-.195,.375,.047,.034);
  rod(oak,[-.72,0,-.646],[-.72,1.33,-.25],.032,.03,5);
  box(oak,-.72,.686,-.152,.49,.052,.109);
  box(paper,-.72,.738,-.177,.47,.86,.036);
  for (const s of sides) {
    const x=-.72+s*.11;
    sign(x,1.493,-.148,.21,.047,s>0?'شاهانه قجری':'طعام درباری','','transparent','#4f3026');
    for (let i=0;i<22;i++) for (const [u,w] of [[-.072,.038],[.041,.097+.037*sin(i*7+s)]])
      b.quad('#977f63',...[[-1,0],[1,0],[1,1],[-1,1]].map(([a,h])=>[x+u+a*w/2,1.438-i*.03+h*.006,-.155]));
  }
  for (const y of [.762,1.468,1.546]) box('#946343',-.72,y,-.155,.444,.006,.003);
  box('#bca68d',-.72,1.29,-.143,.112,.315,.01);
  box(steel,-.72,1.57,-.136,.055,.033,.009);
  // A warm counter at the head of the passage and the glass-topped two-seaters.
  box(stone,0,0,-6.34,1.015,.96,.63);
  box(wood,0,.96,-6.34,1.055,.052,.63);
  box(trim,.156,1.012,-6.28,.274,.32,.165);
  box('#ddd1b9',.156,1.038,-6.19,.202,.246,.021);
  box(trim,-.22,1.012,-6.26,.224,.117,.17);
  box('glow:#ffd7a6',0,2.044,-6.676,.594,.17,.065);
  box(wood,0,2.218,-6.67,.66,.032,.136);
  for (const z of [-2.18,-5.75]) b.lathe('glow:#fff2dc',0,z,2.77,[[0,0],[.184,0],[.21,.11]],16);
  for (const s of sides) {
    const x=s*1.20, z=-4.76;
    box(wood,x,.691,z,.90,.065,1.04);
    box('fabric:#502c25',x,.757,z,.856,.007,1.005);
    box('glass:#c7ac85',x,.765,z,.9,.011,1.04);
    for (const a of sides) {
      for (const d of sides) {
        box(wood,x+d*.386,0,z+a*.442,.054,.691,.056);
        for (const k of sides) box(wood,x+d*.19,0,z+a*(.772+.174*k),.043,k>0?.95:.438,.04);
      }
      box(wood,x,.422,z+a*.757,.438,.046,.428);
      for (const h of [.72,.88]) box(wood,x,h,z+a*.946,.41,.068,.036);
      b.floor('fabric:#705543',x,z+.285*a,.56,.336,.779);
      b.lathe('metal:#e4d7c6',x,z+.285*a,.783,[[0,0],[.172,0],[.223,.031],[.212,.037],[.16,.009],[0,.008]],24,.615);
      b.ball('#fff0c8',x,.809,z+.285*a,.124,.045,.078,10);
      b.ball('#efa728',x,.842,z+.285*a,.057,.018,.071,9);
      b.ball('#b6331e',x+.152,.845,z+.285*a,.04,.034,.039,8);
      for (let k=0;k<10;k++) b.ball(k%3?'#83432b':'#623523',x-.115+k*.025,.815,z+.38*a,.018,.016,.024,6);
      const u=x-.305*a, v=z+.218*a;
      b.lathe('metal:#b76a40',u,v,.778,[[.068,0],[.072,.009],[.057,.115],[.068,.135],[.062,.137]],12);
      const grip=t=>[u-.06*a-.054*a*sin(t),.848+.045*cos(t),v];
      for (let k=0;k<7;k++) rod('metal:#b76a40',grip(k*.45),grip(k*.45+.45),.006,.006,5);
      b.disc('#f3e5d8',u,v,.90,.063,.063,.005,12);
      rod('#f4bbc2',[u,.901,v],[u+.042,1.012,v],.004);
      b.lathe('#fffaf1',x+.315,.052*a+z,.778,[[.036,0],[.033,.061],[.022,.076],[0,.08]],9);
    }
    b.lathe('#264776',x-.28,z,.778,[[.034,0],[.084,.055],[.082,.063],[.036,.01],[0,.01]],12);
  }
}
