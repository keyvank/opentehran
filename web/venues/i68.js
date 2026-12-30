// Vila, west side of Nejatollahi. Distinct from the takeaway pin 55 m south.
const sides = [-1, 1], bays = [-8.87, -10.73, -12.59];
export const venue = {
  name: 'Vila Restaurant', fa: 'رستوران ویلا',
  // Balad poi_photo 1059324/23/22 & review_photo 45484: sign and walk;
  // 2323427/26/25/20/19, review 57182: rooms and garden; 851083/65/64: older fit-out.
  photos: ['https://balad.ir/p/3rgaqRSHdtRN2m/gallery'],
  observed: 'کافه رستوران ویلا on Nejatollahi, Tehran, 13 m from the pin. Five stars and VILLA CAFE cup above gold Persian lettering, folded timber doors, umbrella and oil-lamp trellis, diamond path between pebbles, stone walls and brick beds. Garden has carpeted platforms with buttoned backs, turf aisle and a rock pool.',
  estimated: 'Scaled from the passage and tile courses. Used the white sign and umbrella fit-out rather than the older red fascia. Shortened the walk and garden, inferred their junction and pool position, and cropped the adjacent facades. Upper dining rooms omitted.',
  width: 6.4, depth: 14.8, entry: 0, eye: [-.85, 8.3, .22], aim: [0, -.7],
  solids: [[0,-14.12,3.2,.68], ...sides.flatMap(s => [
    [s*2.35,-4.12,.85,3.66], [s*1.76,-.24,.25,.24], [s*1.44,-1.1,.06,.65],
    [s*1.23,-4.74,.27,3.02], [s*3.13,-11.26,.07,3.54],
    ...bays.map(z => [s*1.94,z,1.08,.91])
  ])]
};

const { sin, cos, PI } = Math, tau = PI*2;
const iron='metal:#28272a', timber='wood:#55342a', brass='metal:#c88e37', gold='#f9b635', dark='#321f18', bulb='glow:#ffe2a1';

// Draw the channel letters as variable-width strokes on a 600 × 840 panel grid.
function fascia(b, sign) {
  const B=b.box.bind(b), Q=b.quad.bind(b), pt=(u,v,z)=>[(u-300)*.005,7.15-v*.005,z];
  B('metal:#e4e0d8',0,2.95,-.22,3,4.2,.56);
  for(const v of [130,370,615]) B('#938c7f',0,7.15-v*.005,.062,2.89,.005,.004);
  for(const s of sides) B('metal:#efc060',1.45*s,2.95,.069,.1,4.1,.102);
  B('metal:#f7ca6c',0,7.05,.069,3,.1,.104);
  B('metal:#454446',0,7.25,-.06,3.04,.61,.18);
  B('#27272a',0,7.283,.036,2.98,.545,.018);
  for(const s of sides) B(iron,s*1.23,7.06,-.27,.065,.51,.36);
  // Raised five-point stars and the round, fluted cup badge.
  function badge(x,y,r,z,c,n=26,star=false) {
    const point=(i,d,k)=>pt(x+d*(star && i%2 ? .47:1)*cos(tau*i/n-PI/2),y+d*(star && i%2 ? .47:1)*sin(tau*i/n-PI/2),k);
    for(let i=0;i<n;i++) {
      Q(brass,point(i,r,.06),point(i+1,r,.06),point(i+1,r,z),point(i,r,z));
      Q(dark,point(i,r,z),point(i+1,r,z),point(i+1,r*.80,z),point(i,r*.80,z));
      if(i%2===0) Q(c,pt(x,y,z),point(i,r*.80,z),point(i+1,r*.80,z),point(i+2,r*.80,z));
    }
  }
  for(let i=-2;i<=2;i++) {
    badge(300+62*i,80+4*i*i,26,.149,gold,10,true);
    b.lathe(bulb,i*.48,-.205,2.932,[[0,0],[.083,0],[.083,.022]],10);
  }
  badge(300,204,80,.145,'#302739',40);
  for(let i=0;i<60;i++){
    const a=tau*i/60, p=(d,t)=>pt(300+d*cos(t),204+d*sin(t),.149);
    Q('#645051',p(57,a),p(76,a),p(76,a+.027),p(57,a+.027));
  }
  const ivory='#f3eee6';
  Q(ivory,pt(265,177,.15),pt(335,177,.15),pt(325,204,.15),pt(275,204,.15));
  for(let i=0;i<16;i++){
    const p=(j,r)=>pt(300+31*r*cos(tau*j/16),177+7*r*sin(tau*j/16),.154);
    Q('#5c382c',p(i,1),p(i+1,1),p(i+1,.55),p(i,.55));
  }
  // Paired mitred edges carry the brass return, dark rim and ochre face.
  function stroke(path,steam=false) {
    let prev;
    path.forEach(([x,y,w=8],i)=>{
      const a=path[i-1]||path[i], d=path[i+1]||path[i];
      const t=Math.atan2(d[1]-a[1],d[0]-a[0]), corner=(r,z)=>pt(x-r*sin(t),y+r*cos(t),z);
      const P=(s,border=0,z=.15)=>corner((w/2+border)*s,z);
      if(prev) {
        if(!steam) for(const s of sides) {
          Q('#935820',prev(s,1.6,.06),P(s,1.6,.06),P(s,1.6),prev(s,1.6));
          Q(dark,prev(s,1.6),P(s,1.6),P(s),prev(s));
        }
        const z=steam ? .16 : .152;
        Q(steam?ivory:gold,prev(-1,0,z),P(-1,0,z),P(1,0,z),prev(1,0,z));
      }
      prev=P;
    });
  }
  stroke([[307,174,2],[283,168,6],[272,159,9],[273,151,10],[283,148,10],[320,159,9],[332,155,8],[327,145,9],[309,139,8],[289,137,6],[293,132,4],[307,130,1]],true);
  for(const s of sides) Q(ivory,pt(300,207,.163),pt(300+s*92,217,.163),pt(300+s*92,261,.163),pt(300,250,.163));
  sign(0,5.985,.167,.89,.204,'','VILLA CAFE','transparent','#27212a',0);
  // کافه رستوران
  for(const path of [
    [[451,351,1],[455,367],[456,435,11],[519,435,10],[526,431],[527,405,9],[515,411],[472,411],[472,403],[477,397],[518,367,7],[530,351,5],[534,339,1]],
    [[443,384,1],[441,394],[441,435,11],[399,435,11],[398,381],[401,367,1]],
    [[441,390],[425,396],[417,403],[413,411],[413,421,10],[441,421]],
    [[397,389],[376,418],[368,435],[369,451,7],[375,461,6],[388,466,5],[400,463,4],[408,452,1]],
    ...[343,180].map(u=>[[u+3,394,1],[u,409],[u,445],[u-4,458],[u-15,468,6],[u-30,473,1]]),
    [[323,394,1],[319,407],[319,434],[315,444],[303,446,10],[303,407],[307,394,1]],
    ...[281,253].map(u=>[[u,436],[u,408],[u+4,394,1]]),
    [[303,436],[197,436],[199,424],[204,415],[225,403],[225,442],[222,454],[213,464,6],[195,473,1]],
    [[147,351,1],[152,369],[151,449],[148,461,6],[140,471,1]],
    [[141,393,1],[137,410],[136,438],[130,451],[119,457],[101,458],[86,454],[77,445,7],[75,429,6],[81,414,5],[91,408,4],[103,407,1]],
    // ویلا
    [[403,548,1],[399,560,10],[399,621,10],[395,639,9],[385,654,7],[361,665,1]],
    [[399,607,10],[356,607,10],[359,588,9],[366,576,9],[376,569,9],[399,559,10]],
    [[221,503,1],[230,499,9],[238,486,8],[239,573,10],[243,586,10],[254,595,10],[282,606,10],[336,606,11],[336,552,9],[327,564,8],[320,567,1]],
    [[302,503,1],[294,498,9],[286,486,8],[284,569,10],[282,580],[274,590]],
    [[250,594,9],[240,615,10],[240,628,10],[248,640,10],[265,649,10],[280,640,10],[289,627,10],[287,614,10],[281,606,9]]
  ]) stroke(path);
  for(const [x,y,r] of [[425,373,6],[240,381,6],[255,381,6],[107,432,7],[309,641,8],[327,640,8]]) badge(x,y,r,.151,gold,10);
  B(dark,0,3.35,.105,1.15,.269,.09);
  B('#edac2b',0,3.36,.15,1.13,.249,.007);
  sign(0,3.485,.157,1.075,.242,'۸۸۹۳۲۰۶۱-۴','','transparent','#382327',0);
}

const rainbow=['#bc303a','#eb463e','#ee7131','#ffaa32','#f3d54a','#afd343','#57a34b','#137458','#138d94','#42a9be','#277ebe','#254187','#4b307b','#852d78','#b72d67','#ce3d55'];
function trellis(b,z,i) {
  b.box(timber,0,2.994,z,2.99,.092,.075);
  // Folded umbrellas down the middle, open parasols canted to either side.
  for(const s of [-1,0,1]) {
    const x=s*.79, h=s ? 2.934 : 2.996, n=s ? 16:8, t=s*.19*cos(i*2);
    const p=(j,r,y)=>[x+r*cos(tau*j/n),h-y+t*r*cos(tau*j/n),z+r*sin(tau*j/n)];
    for(let j=0;j<n;j++){
      const cloth='fabric:'+rainbow[(j+3*i+s*5+16)%16];
      b.quad(cloth,p(j,.012,0),p(j+1,.012,0),p(j+1,s?.325:.074,.116),p(j,s?.325:.074,.116));
      b.quad(cloth,p(j,s?.325:.074,.116),p(j+1,s?.325:.074,.116),p(j+1,s?.564:.106,s?.326:.536),p(j,s?.564:.106,s?.326:.536));
    }
    b.rod(iron,[x,3,z],[x-t,2.24,z],.009);
    b.rod('metal:#918375',[x-t,2.26,z],[x-1.2*t,2.1,z],.024);
    if(!s) continue;
    // Chained brown brackets and luminous kerosene chimneys, just in front of each canopy.
    const u=s*1.14, v=z+.428;
    b.rod(timber,[s*1.47,2.24,v],[u,2.19,v],.042,.05,6);
    b.rod(iron,[s*1.36,2.25,v],[s*1.36,3.04,v],.008);
    b.lathe('metal:#79502c',u,v,2.136,[[.046,0],[.103,.04],[.103,.08],[.06,.105],[.058,.151]],8);
    b.lathe(bulb,u,v,2.287,[[.058,0],[.074,.06],[.033,.173],[.03,.278],[.02,.29]],9);
  }
}

// Jitter the shared joints of the irregular ochre rubble facing.
function masonry(b,s,garden=false) {
  const count=garden?13:16, x=garden?3.04:1.482;
  const point=(i,j)=>[(garden?-7.78-.528*i:-.51-.455*i)+(i>0&&i<count?.108*sin(i*7+j*2):0),.372*j+(j>0&&j<6?.094*cos(4*i+j):0)];
  for(let i=0;i<count;i++) for(let j=garden?2:0;j<6;j++){
    const corners=[point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1)];
    const f=(k,d)=>{
      const [u,y]=corners[k],[v,h]=corners[(k+d+4)%4],t=.132+.082*cos(i+8*j+k*3+d);
      return [s*(x+.007*sin(2*i+6*j+k)),y*(1-t)+h*t+.013*(k<2?1:-1),u*(1-t)+v*t+.014*(k===0||k===3?-1:1)];
    };
    const a=f(0,1),c=f(1,-1),d=f(1,1),e=f(2,-1),g=f(2,1),h=f(3,-1),l=f(3,1),m=f(0,-1);
    const key='stone:'+['#937053','#b69269','#7e604c','#a08065','#a78365'][(i*7+j*13+i*j)%5];
    b.quad(key,a,c,d,m); b.quad(key,d,e,l,m); b.quad(key,e,g,h,l);
  }
}

// Three-sided padded takht; nested lozenges woven across a navy ground.
function takht(b,s,z,i) {
  const x=s*1.94,B=b.box.bind(b), F=b.floor.bind(b);
  const cloth='fabric:'+(s>0?['#c58a4b','#69907a','#c68c52']:['#666363','#32345f','#235357'])[i];
  B(iron,x,.31,z,2.06,.07,1.674);
  B('fabric:#362a4e',x,.38,z,2.058,.035,1.67);
  for(const k of sides) {
    for(const j of sides) B(iron,x+.954*k,0,z+.77*j,.047,.31,.047);
    B(cloth,x,.412,z+.812*k,2.084,.596,.118);
    F('#e0b988',x+k*.881,z,.031,1.5,.417);
    F('#bf5732',x,z+k*.696,1.93,.035,.418);
    // Thin crossing seams and two staggered ranks of recessed buttons.
    for(const f of sides) for(let j=0;j<9;j++) {
      const u=x-.824+.206*j,v=z+(.812+f*.061)*k;
      const p=(a,h)=>[u+a,h,v];
      for(const q of sides) {
        const a=.179*q;
        b.quad('#674a45',p(-a,.417),p(-a+.003,.417),p(a+.003,1.005),p(a,1.005));
      }
      for(const [a,y] of [[-.103,.542],[0,.711]]) {
        const d=(ox,oy)=>[u+a+ox,y+oy,v+.002*k*f];
        b.quad('#493531',d(-.017,0),d(0,.021),d(.017,0),d(0,-.021));
      }
    }
  }
  B(cloth,x+.988*s,.412,z,.129,.6,1.51);
  for(let j=0;j<9;j++)for(let k=0;k<7;k++){
    const u=x+.19*(j-4), v=z+.187*(k-3), col=(j+3*k+2*i)%5;
    const motif=(c,r,h)=>b.quad(c,[u-r,h,v],[u,h,v-r],[u+r,h,v],[u,h,v+r]);
    motif('#f0d7b8',.094,.417);
    motif(['#9b252b','#2d658d','#954532','#bd8136','#6e263b'][col],.077,.419);
    motif((k+j)%2?'#fad298':'#2e2f4d',.034,.421);
  }
  b.rod('fabric:#69363d',[x+.76*s,.56,z-.68],[x+.76*s,.56,z+.68],.142,.142,10);
  for(const k of sides) b.rod('fabric:#987551',[x+.76*s,.56,z+k*.57],[x+.76*s,.56,z+k*.62],.146,.146,10);
}

export function draw(b,sign) {
  const B=b.box.bind(b), F=b.floor.bind(b), R=b.rod.bind(b), Q=b.quad.bind(b);
  const greens=['#254632','#415932','#668141','#859449','#58753d'];
  function bush(x,y,z,r,h,n) {
    b.lathe('#334929',x,z,y-h,[[.08,0],[r*.88,h*.62],[r*.84,h*1.51],[.04,h*1.91]],6);
    for(let j=0;j<n;j++){
      const a=j*2.4+y, l=(j+.5)/n*2-1, d=r*Math.sqrt(1-l*l);
      const p=(f,v,w)=>[x+f*d*cos(a)+w*sin(a),y+l*h+v,z+f*d*sin(a)-w*cos(a)];
      Q(greens[(j+n)%5],p(.43,-.03,0),p(1,0,.057),p(1.15,.083*cos(j),0),p(1,0,-.057));
    }
  }
  B('concrete:#b1a497',0,-.14,-7.4,6.4,.14,14.8);
  // Narrow break between smoked showroom glass and a pale stone facade.
  for(const s of sides) {
    B('plaster:#aa9279',2.35*s,0,-4.14,1.7,7.86,7.28);
    B('stone:#393738',1.506*s,.002,-4.144,.02,2.234,7.268);
    B('stone:#535356',s*1.682,0,-.493,.35,7.86,.048);
    B(iron,s*1.419,0,-1.143,.091,2.943,1.306);
    for(let j=0;j<9;j++) B(j%2?timber:'wood:#683e2f',s*1.365,0,-.582-.142*j,.064,2.917,.133);
    b.lathe('stone:#46413b',s*1.78,-.235,.002,[[.217,0],[.225,.396],[.18,.413],[.166,.35],[0,.35]],12);
    bush(s*1.78,.575,-.235,.152,.226,31);
    for(let i=0;i<7;i++) R('wood:#957049',[s*1.78,.365,-.235],[s*1.78+.14*sin(i),.84+.115*cos(i*2),-.235+.105*cos(i)],.012,.004,4);
    masonry(b,s);
  }
  B('stone:#32343c',-2.53,0,-.477,1.34,7.86,.051);
  B('stone:#b9af9d',-2.53,.825,-.448,1.34,.455,.042);
  B('#272731',-2.53,1.28,-.446,1.34,3.79,.019);
  B('glass:#51555b',-2.53,1.285,-.427,1.34,3.78,.011);
  for(const y of [2.28,3.16,4.35]) B('metal:#b0a899',-2.475,y,-.412,.061,.041,.016);
  B(iron,-2.53,5.074,-.39,1.34,.13,.24);
  B('#191e24',-2.69,6.36,-.436,1.01,.724,.045);
  B('stone:#525353',2.055,0,-.47,.396,7.86,.06);
  for(let j=0;j<12;j++) B('stone:#c8c0b5',2.727,j*.655,-.479,.946,.649,.055);
  B(iron,2.864,.276,-.429,.666,2.34,.074);
  B(brass,2.91,.37,-.389,.569,2.158,.02);
  B('#22282a',2.935,.404,-.374,.522,2.09,.025);
  R(iron,[1.951,.21,-.37],[1.951,3.39,-.37],.027);
  R(iron,[1.951,2,-.37],[1.608,2,-.37],.024);
  R(iron,[1.608,2,-.37],[1.608,3.37,-.37],.022);
  R(iron,[1.951,3.37,-.37],[1.463,3.37,-.37],.027);
  for(const y of [1.32,1.637,2.1,2.56]) b.disc('metal:#75695e',1.951,-.37,y,.045,.045,.064,6);
  b.ball('metal:#97836b',1.951,1.82,-.353,.103,.103,.069,8);
  fascia(b,sign);

  // Central diamond-laid terracotta and two narrow pebble drains.
  F('tile:#7e6257',0,-.84,2.78,1.68,.005);
  F('stone:#c6bda8',0,-4.75,2.96,6.12,.004);
  F('#987c66',0,-4.75,1.164,6.12,.006);
  for(let j=0;j<18;j++)for(let k=-2;k<=2;k++) {
    const x=k*.17,z=-1.86-j*.34-(k%2?.17:0),c=(j+k+3)%3;
    if(z< -7.78) continue;
    const p=(u,v)=>[x+u,.009,z+v];
    Q(['stone:#743e30','stone:#663e33','stone:#784935'][c],p(-.166,0),p(0,-.166),p(.166,0),p(0,.166));
  }
  for(const s of sides) {
    for(let i=0;i<36;i++) F('stone:#573830',s*.465,-1.775-i*.17,.246,.165,.012);
    for(let j=0;j<193;j++){
      const x=s*(.8+.156*sin(j*9)), z=-1.74-j*.031;
      Q(j%3?'#ece2d2':'#a39783',[x-.038,.013,z],[x,.026,z+.034],[x+.037,.018,z],[x,.01,z-.03]);
    }
  }
  for(let i=0;i<2;i++) {
    const z=-3.11-i*3.13;
    B('brick:#a6684c',1.219,0,z,.502,.502,2.49);
    F('#372b21',1.219,z,.429,2.414,.504);
    B(iron,1.443,.015,z,.065,1.928,.89);
    for(let j=-2;j<=2;j++) bush(1.201,.968+.064*sin(j),z+j*.448,.243,.521,62);
  }
  B('#4c352a',-1.277,0,-4.774,.42,.053,5.996);
  for(let j=0;j<37;j++) b.disc('stone:#9f6651',-1.076,-1.838-.162*j,.006,.057,.086,.181,6);
  for(let i=0;i<5;i++){
    const z=-1.79-1.32*i;
    trellis(b,z,i);
    bush(-1.215,.361,z-.208,.242,.337,46);
    R('wood:#674532',[-1.274,.03,z],[-1.059,2.967,z+.124],.048,.025,6);
    R(timber,[-1.103,2.21,z+.09],[-.356,3.09,z-.27],.031,.011,5);
    for(const j of [-1,0,1]) bush(j*.842,3.124,z,.505,.241,31);
  }

  // The walk opens onto parallel rows of carpeted platforms.
  F('stone:#b0a393',0,-11.23,6.1,6.83,.006);
  F('fabric:#617652',0,-10.723,1.655,5.91,.012);
  B('stone:#514339',0,0,-14.722,6.39,3.45,.156);
  B('wood:#493a33',0,2.831,-10.694,6.38,.166,5.838);
  for(const s of sides) {
    B('stone:#413630',s*3.13,0,-11.22,.14,3.453,6.88);
    masonry(b,s,true);
    for(let i=0;i<4;i++) {
      const z=-7.946-i*1.86;
      B(timber,s*.929,0,z,.089,2.852,.088);
      B(timber,s*2.997,0,z,.093,2.838,.088);
      for(const x of [1.32,2.52]) F('glow:#f7f6e8',x*s,z,.099,.099,2.828);
    }
    bays.forEach((z,i)=>takht(b,s,z,i));
  }
  B('glow:#8f64ff',-1.467,2.794,-10.694,.022,.028,5.815);
  b.disc('#223933',0,-14.025,.009,1.631,.535,.026,22);
  for(let i=-5;i<=5;i++) {
    const h=.68+.56*cos(i*1.4);
    b.lathe('stone:#413832',.513*i,-14.36,0,[[.331,0],[.38,h],[.298,h+.696],[.135,h+1.403],[0,h+1.516]],7,.68);
    bush(i*.492,h+.462,-14.116,.351,.51,38);
    if(i%2===0) b.ball('glow:#fff3ce',i*.43,.308,-13.682,.131,.131,.131,7);
  }
}
