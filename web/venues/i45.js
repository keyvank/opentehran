// North Iranshahr at Arak. Balad poi_photo-1095508 (open), review_photo-45544
// (closed), poi_photo-991854/53/52 (dining room); 991851 for the table setting.
export const venue = {
  name: 'Iranshahr Restaurant', fa: 'رستوران ایرانشهر',
  photos: ['https://balad.ir/p/7q5fqfUnSxnDyn/gallery'],
  observed: 'Balad matches the name, corner at No. 156 and pin within 6 m. چلوکباب ایرانشهر in copper on grey and pink over pine, ۱۳۵۲, cutlery triangle, gilded black grille, meter and adjoining No. 158 gate. Inside: cream mouldings, cove light, slatted mirror wall, floor AC, floral pier over white stones, grey high backs and fluted white vases.',
  estimated: 'Based on 2022 views. Door-scaled proportions, widened opening with grille turned in, cropped adjoining bays. The stair glimpsed indoors is shortened and the dining room joined at grade. Table count, room depth, mirror reflection, light shapes and unseen walls inferred.',
  width: 7.6, depth: 10.4, entry: .43, eye: [2.29,5.25,.148], aim: [.12,-.12],
  solids: [[0,-10.32,3.8,.08],[-3.72,-5.2,.08,5.2],[3.72,-5.2,.08,5.2],
    [-2.01,-.98,1.79,.98],[2.405,-.98,1.395,.98],[-1.17,-9.98,1.61,.26],
    [-1.77,-8.07,1.61,1.13],[-2.44,-4.5,.75,1.04],[2.45,-4.5,.75,1.04],
    [2.45,-7.85,.75,1.04],[-.66,-5.14,.47,.42]],
};

const gold='metal:#c09963', iron='metal:#292729', cream='plaster:#ffefd6', taupe='plaster:#c7af94';
const {sin,cos,PI}=Math, both=[-1,1];

// Two different hands on the same frontage. Sweep a bevelled channel along
// the pen strokes, in hundredths of the corresponding sign's width.
function legends(b,sign) {
  function pen(x,y,z,scale,depth,face,rim,r,lip) {
    let order=0;
    return (...path)=>{
      const top=z+depth+.00022*order++;
      let prev;
      path.forEach(([u,v,w=r],i)=>{
        const a=path[i-1]||path[i], c=path[i+1]||path[i], t=Math.atan2(c[1]-a[1],c[0]-a[0]);
        const p=(d,h)=>[x+scale*(u-d*sin(t)),y-scale*(v+d*cos(t)),h];
        const q=[p(-w-lip,z),p(-w-lip,top-.004),p(-w,top),p(w,top),p(w+lip,top-.004),p(w+lip,z)];
        if(prev) ['metal:#725b47',rim,face,rim,'metal:#725b47'].forEach((m,j)=>b.quad(m,prev[j],q[j],q[j+1],prev[j+1]));
        if(!i||i===path.length-1) b.quad(rim,q[0],q[2],q[3],q[5]);
        prev=q;
      });
    };
  }
  const c=pen(-1.22,4.895,.26,.023,.09,'#dc764b','metal:#deab83',1.25,.12);
  // چلوکباب
  c([16,26.6],[16.2,29.3],[16.9,30.5],[18.5,31],[31.8,31],[33.4,30.6],[34,29.5],[33.8,27.7],[32.3,24.8]);
  c([39.7,18.2],[39.8,27.8],[40.2,29.5],[41.4,30.5],[43.2,30.9],[45.4,30.6],[46.8,29.4],[47.1,27.9],[47.1,24.3]);
  c([47,27.3],[47.6,29.4],[49,30.4],[50.7,30.7],[53.8,30.7],[55.2,30.3],[55.9,29],[55.6,27.1],[53.2,22.3],[53.4,21.1],[54.1,20.7],[61,18.4]);
  c([60.3,38.2],[63,36.8],[65.4,35],[67.1,32.8],[67.8,30.5],[67.2,28],[65.7,26.1],[64.1,25.5],[62.7,25.9],[62,27],[62,28.5],[62.8,29.7],[64,30.4],[72,30.4],[73.8,29.9],[74.6,28.3],[74.6,17.6]);
  c([74.6,26.8],[75.1,28.8],[76.2,30],[78,30.4],[87.9,30.4],[88.3,30],[82.6,24.4],[81.3,24],[79.4,24]);
  // ایرانشهر
  for(const x of [65.3,89.3]) c([x,48.3],[x,62.6]);
  c([67,67.1],[71.4,64.5],[73.9,62.3],[74.9,60.1],[74.6,58],[73.1,54.8]);
  c([74.6,58.4],[76.4,60.4],[78,61],[81.6,61],[83,60.5],[83.6,59.5],[83.4,57.8],[82,54.7]);
  c([57.6,54.8],[59,57.8],[59,59.6],[58.3,60.7],[56.8,61.1],[54.5,61.1],[52.4,60.4],[51.5,58.6],[51.2,54.8]);
  for(const x of [45.7,39.9]) c([x,55],[x+.2,58.8],[x+1,60.4],[x+2.7,61.2],[x+4.4,60.9],[x+5.5,59.6],[x+5.7,57.6]);
  c([39.8,57.7],[39.6,59.7],[38.5,61],[35.3,61.5],[33,62.4],[32.3,64.2],[32.9,65.9],[35.8,67.6]);
  c([30.2,55],[30.3,60.8],[31.1,63.7],[32.7,65.8]);
  c([30.2,58.1],[29.5,60.6],[28,61.4],[25.5,61.4],[23.6,60.6],[22,58.9]);
  c([14.5,67.8],[19,64.9],[21.4,62.7],[22.3,60.5],[22.1,58.5],[20.7,55.4]);
  for(const [x,y] of [[24,36.4],[44,36.4],[80.7,36],[83.8,36],[82.3,39],[79.7,67.2],[82.9,67.2],[57.1,50.9],[44.5,51.7],[47.3,51.7],[45.9,48.6]])
    c([x,y-1.17,1.08],[x,y+1.17,1.08]);
  const corner=[[-1.22,4.9,.295],[-.39,4.9,.295],[-1.22,4.32,.295]];
  b.quad('metal:#ae394a',corner[0],corner[1],[-.805,4.61,.295],corner[2]);
  b.quad('#782535',corner[1],corner[2],[-1.22,4.32,.26],[-.39,4.9,.26]);
  const f=pen(-1.22,4.9,.295,.021,.022,'#fff2cd',gold,.32,.06);
  f([4,13,.28],[5,12.3,.86],[7,10.8,.84],[13,6.2,.31],[15,5,1.18],[16,4.3,1.25]);
  for(let i=0;i<4;i++) f([15.1+i*.52,3.6+i*.66,.23],[19.4+i*.52,.5+i*.66,.23]);
  f([8,15.7,.32],[9.2,14.9,.88],[11,13.6,.81],[17,9.3,.32],[18.4,8.4,1.22],[20,7.2,2],[22,5.8,1.84],[23.1,5,1.21],[23.7,4.6,.25]);
  sign(-.81,2.994,.276,.31,.13,'۱۳۵۲','','transparent','#fff1d2',0);
  sign(.757,2.994,.276,.39,.14,'تاسیس','','transparent','#fff1d2',0);
  // Pink outlined script below, including the long, detached kaf stroke.
  const p=pen(-.527,2.843,.08,.0168,.048,'#dc429f','glow:#ffedff',.58,.41);
  p([73.4,11,.16],[74.8,9.5,.52],[85,2.6,.68],[87.4,.85,.14]);
  p([75.9,25,.15],[79,23.1,.89],[80.5,20.3,1.08],[79.4,18.4,1.08],[78.4,20.4,1],[80.1,20.2,1.1],[81.6,18.3,.71],[81.6,13.6,.42],[82.4,9.9,.12]);
  p([81.8,14,.32],[82.1,16.3,.92],[83.5,17.2,1.48],[85.4,17,1.3],[87.3,15,.79],[89,13.2,.58],[86.2,13,.7],[84.3,15.6,.22]);
  for(const x of [24,37.5]) p([x,26,.1],[x+1,23.1,.64],[x+1.5,18.2,.52],[x+2.3,15.8,.12]);
  p([71.9,22.2,.58],[72.7,20.2,.57],[72.8,16,.55],[73.4,12.5,.1]);
  p([73.6,19.1,.39],[72.8,21.7,.7],[71.2,23,.91],[69.9,22.6,.72],[67.8,24,1.43],[66.1,23.5,1.24],[66,20.3,.71],[66.6,15.8,.43],[67.2,13.1,.15]);
  p([46.1,20.8,.1],[46.2,23.3,.78],[47,24.1,1.48],[50,24.5,1.59],[55.3,24,1.43],[60.1,22.6,1.02],[62.1,21.2,.65],[63,19.8,.13]);
  p([26.7,27.5,.11],[29.5,25.9,.94],[31.5,22,.48],[33.7,20.1,.87],[34.5,17.7,.12]);
  p([4.1,30.1,.1],[8.5,26.6,.43],[12.2,22,.89],[14.5,20.9,1.48],[16.2,21.1,1.1],[15.4,24.6,.18]);
  p([15.9,22.3,.45],[17.8,19.2,.74],[21.6,17,.76],[22.3,15.9,.83],[22.9,12.3,.13]);
  for(const [x,y] of [[15.3,9.3],[17.9,9],[16.9,6.1],[22.9,7.1],[31.2,30],[34,29.9],[54.5,29.3],[68,29],[84,26],[86.5,25.4],[85.3,28.4]])
    p([x+.53,y-1.07,1.06],[x-.53,y+1.07,1.06]);
}

// Mirrored gilt C-scrolls, pinched leaves and oval cartouche on the ironwork.
function grille(b,side) {
  const w=side ? .94 : .39, h=2.3;
  const panel=(m,x,y,z,a,d,t)=>side?b.box(m,1.12+side*z,y,-.55+x,t,d,a):b.box(m,-.43+x,y,-.08+z,a,d,t);
  const point=(x,y,z)=>side?[1.12+side*z,y,-.55+x]:[-.43+x,y,-.08+z];
  if(side!==-1) panel(iron,0,0,0,w,h,.074);
  panel('#301e1c',0,.23,.04,w-.115,1.958,.013);
  for(const s of both) {
    panel('metal:#75614a',s*(w/2-.022),.02,.04,.019,h-.04,.023);
    panel(gold,s*(w/2-.065),.225,.05,.011,1.97,.012);
    for(let i=0;i<76;i++) {
      const u=s*(w/2-.065),y=.234+i*.0255;
      b.quad('#e4be85',point(u-.009,y,.057),point(u+.009,y+.011,.057),point(u+.009,y+.021,.057),point(u-.009,y+.01,.057));
    }
  }
  for(const y of [.22,2.19]) panel(gold,0,y,.05,w-.12,.012,.014);
  const arc=(x,y,a,d,t,span,n,taper=0)=>{
    for(let i=0;i<n;i++) {
      const p=(k,r)=>{const u=t+span*k/n, f=1-taper*k/n;return point(x+(a*f+r)*cos(u),y+(d*f+r)*sin(u),.058);};
      b.quad(i%5===1?'#e7c791':gold,p(i,-.008),p(i,.008),p(i+1,.008),p(i+1,-.008));
    }
  };
  if(side) {
    for(const r of [.13,.169]) arc(0,1.215,r,r*1.41,0,2*PI,24);
    for(const s of both) for(const j of both) {
      const y=1.215, pt=(a,d)=>point(a*s,y+d*j,.061);
      arc(.218*s,y+.75*j,.21*s,.25*j,-1.23,7.4,18,.84);
      arc(.276*s,y+.408*j,.17*s,.184*j,2.96,6.6,16,.82);
      arc(.252*s,y+.11*j,.14*s,.14*j,4.48,6.4,14,.85);
      arc(.066*s,y+.091*j,.065*s,.10*j,-1.53,2*PI,12);
      arc(.083*s,y+.321*j,.093*s,.086*j,1.27,6.6,12,.87);
      b.quad(gold,pt(0,.239),pt(.004,.798),pt(.017,.84),pt(.027,.229));
      for(let k=0;k<6;k++) {
        const u=.279-.028*k,a=.795-.053*k;
        b.quad(gold,pt(u,a),pt(u-.051,a-.006),pt(u-.069,a-.057),pt(u-.024,a-.024));
      }
      for(const [x,v] of [[.02,.5],[.12,.62],[.238,.28],[.15,.84],[.02,.016]]) {
        b.quad(gold,pt(x,v),pt(x+.036,v+.082),pt(x+.111,v+.137),pt(x+.068,v+.05));
        b.quad('#e4be85',pt(x,v),pt(x+.018,v+.089),pt(x+.076,v+.121),pt(x+.036,v+.067));
      }
    }
  } else for(let i=0;i<5;i++) {
    const s=i%2?1:-1,y=.44+.38*i;
    arc(0,y,.122*s,.213,-1.35,7.25,23,.61);
    arc(0,y,.104*s,.189,-1.35,7.25,23,.68);
    for(let j=0;j<7;j++) {
      const x=.031*sin(j*.7),v=y+j*.047-.194;
      b.quad(gold,point(x,v,.062),point(x+.012*s,v+.069,.062),point(x+.078*s,v+.076,.062),point(x+.045*s,v+.019,.062));
    }
  }
}

function frontage(b,sign) {
  const box=(...a)=>b.box(...a), cement='concrete:#aea695', nickel='metal:#c4bead', pipe='metal:#918d7e';
  // Flanking dark window, utility pier, projecting box fascia and upper concrete grid.
  box('stone:#a8a393',-2.53,0,-.17,2.54,1.07,.26); box(nickel,-2.53,1.07,-.113,2.54,.095,.15);
  box('#37343a',-2.53,1.165,-.22,2.54,1.62,.08); box('glass:#544f51',-2.53,1.165,-.117,2.54,1.62,.018);
  for(const x of [-3.753,-1.31]) box(nickel,x,1.163,-.09,.094,1.62,.097);
  box('metal:#232835',-2.51,2.77,-.12,2.58,2.31,.24); box('plaster:#ebe8e3',-2.51,2.83,-.008,2.58,2.085,.06);
  box('concrete:#91877b',-.955,0,-.294,.61,2.86,.119); box(pipe,-1.043,2.12,-.175,.23,.43,.115);
  box(cement,-1.043,2.14,-.111,.199,.39,.019);
  for(const s of both) for(const j of [2.162,2.493]) box(iron,-1.047+.073*s,j,-.098,.013,.011,.007);
  for(let i=0;i<4;i++) box('#645e53',-1.044,2.407+i*.014,-.1,.084,.005,.006);
  for(const [x,r,y] of [[-1.15,.045,2.04],[-.771,.04,2.85],[-1.04,.018,1.96],[-.917,.017,2.17]]) {
    b.disc(pipe,x,-.175,0,r,r,y,9);
    for(const h of [.14,1.88]) b.disc(nickel,x,-.175,h,r*1.24,r*1.24,.043,9);
  }
  b.rod(pipe,[-1.15,1.98,-.175],[-.77,1.98,-.175],.043);
  for(const [z,r] of [[-.192,.158],[-.117,.151],[-.054,.031]]) b.rod(pipe,[-1.136,1.51,z],[-1.136,1.51,z+.05],r,r*.86,16);
  for(let i=0;i<16;i++) {
    const cap=(u,r,z)=>[-1.136+r*cos(u*PI/8),1.51+r*sin(u*PI/8),z];
    b.quad(pipe,cap(i,.137,-.069),cap(i+1,.137,-.069),cap(i+1,.02,-.029),cap(i,.02,-.029));
  }
  b.rod(iron,[-1.136,1.51,-.032],[-1.136,1.51,-.002],.022,.023,12);
  for(let i=0;i<4;i++) {
    const cable=t=>[-2.881+2.106*t,2.71-.263*t*(1-t)+.014*i,-.077+.015*sin(t*9+i)];
    for(let k=0;k<7;k++) b.rod(iron,cable(k/7),cable((k+1)/7),.006,.006,4);
  }
  box('#423833',0,2.83,-.67,7.6,2.06,1.095);
  box('metal:#958f81',1.29,2.86,.06,5.02,2.04,.4); box(nickel,1.29,4.90,.055,5.02,.056,.45);
  for(const x of [-.42,1.09,2.66]) box(x===1.09?'#ae3544':'#696257',x,2.86,.267,x===1.09?.035:.005,2.04,.01);
  const sag=t=>[-1.07+t*4.86,4.922-.868*t-1.357*t*(1-t),.376+.026*t];
  for(let i=0;i<17;i++) b.rod(iron,sag(i/17),sag((i+1)/17),.004,.004,4);
  box(cement,0,4.89,-.493,7.6,1.82,.48);
  for(let i=0;i<6;i++) {
    const x=-3.165+i*1.266;
    box('metal:#545661',x,4.94,-.229,1.21,.536,.071);
    box('concrete:#c2b49b',x,5.51,-.188,1.21,1.11,.14);
    box(nickel,x,4.939,-.152,.036,.51,.077);
    box(cement,x-.575,4.923,-.118,.11,1.783,.207);
  }
  for(const y of [5.45,6.595]) box(nickel,0,y,-.125,7.6,.114,.24);
  for(let k=0;k<6;k++) box('#645e53',.65,5.91+.023*k,-.108,.37,.012,.015);
  // Separate, set-back building entrance to the right of the restaurant.
  for(let i=0;i<2;i++) box('stone:#ccc6b8',2.5,i*.147,-.224-i*.314,2.6,.147,.326);
  box('stone:#b6ad98',2.5,0,-1.291,2.6,.294,1.19); box('#302c2c',2.5,2.638,-.952,2.6,.22,1.838);
  box('metal:#565960',3.13,.294,-1.075,1.34,2.344,.097);
  for(let i=0;i<5;i++) for(const y of [.4,1.656]) box('#b7bab1',2.62+.256*i,y,-1.02,.202,.905,.033);
  box('#a5a9a4',3.13,1.362,-1.02,1.192,.234,.033);
  box('#302c2c',2.08,.294,-1.812,1.78,2.344,.12); box(iron,1.346,.294,-1.075,.241,2.344,.097);
  b.disc('#d3c8ae',2.318,-.447,2.625,.104,.104,.019,12);
  sign(2.17,3.804,.275,.7,.41,'','158','transparent','#ffcd29',0);
  b.rod('#da4452',[2.55,3.257,.276],[2.955,3.601,.276],.015);
  sign(3.21,3.248,.275,.955,.28,'پلاک ۱۵۸','','transparent','#ffcd29',0);
  // Pine lintel, projecting light box, dark threshold, ironwork and pull.
  box('#35241e',.24,2.301,-.551,1.81,.562,1.14);
  for(let i=0;i<5;i++) box(i%2?'wood:#915832':'wood:#a7693e',.24,2.302+i*.111,-.49,1.8,.108,1.14);
  box('#ece2d4',1.2,2.386,-.517,.125,.297,.765);
  sign(1.271,2.534,-.517,.725,.151,'چلوکباب ایرانشهر','','transparent','#611830',PI/2);
  box('stone:#a29a8c',.228,0,-.182,1.747,.015,.356);
  grille(b,0); grille(b,1); grille(b,-1);
  box(iron,1.119,0,-.044,.115,2.3,.08);
  box('wood:#513129',-.451,0,-1.03,.403,2.302,1.838); box(iron,1.124,0,-1.5,.15,2.83,.953);
  for(const y of [.859,1.191]) b.rod(gold,[1.08,y,-.932],[1.026,y,-.932],.013);
  b.rod(gold,[1.026,.841,-.932],[1.026,1.207,-.932],.014);
  for(const z of [-.163,-1.849]) box('metal:#75614a',-.239,0,z,.028,2.3,.049);
  for(const y of [.087,2.212]) box(iron,-.234,y,-.997,.035,.057,1.722);
  box('#452e21',.29,2.3,-1.538,1.624,.542,.887);
  legends(b,sign);
}

function diningTable(b,x,z,long=false) {
  const w=long?2.16:1.39, d=long?1.12:.886, ebony='wood:#2b201e', linen=long?'fabric:#56504d':'fabric:#797067';
  function chair(X,Z,s,end=false) {
    const p=(u,y,v)=>end?[X+s*v,y,Z+u]:[X+u,y,Z+s*v];
    b.box(linen,X,.404,Z,.45,.069,.45);
    for(const i of both) for(const j of both)
      b.rod(ebony,p(i*.197,.006,j*.223),p(i*.19,.407,j*.177),.021,.034,5);
    // Narrow waist, swept rear legs and a skirt extending below the seat.
    let prev;
    for(const [y,v,r,t] of [[.125,.245,.21,.03],[.444,.182,.221,.044],[.712,.197,.207,.04],[1.08,.274,.228,.039],[1.104,.276,.218,.027]]) {
      const q=[p(-r,y,v-t),p(-r,y,v+t),p(r,y,v+t),p(r,y,v-t)];
      if(prev) for(let j=0;j<4;j++) b.quad(linen,prev[j],prev[(j+1)%4],q[(j+1)%4],q[j]);
      prev=q;
    }
    b.quad(linen,...prev);
    for(const i of both) b.rod(ebony,p(.193*i,.16,.193),p(.193*i,.407,-.077),.013,.018,4);
  }
  for(const s of both) {
    for(const i of long?[-.71,0,.71]:[-.34,.34]) chair(x+i,z+s*(d/2+.19),s);
    if(long) chair(x+s*1.272,z,s,true);
    for(const i of both) b.box(ebony,x+s*(w/2-.133),0,z+i*(d/2-.1),.072,.715,.072);
  }
  b.box(ebony,x,.652,z,w-.079,.081,d-.078);
  b.box('stone:#786353',x,.733,z,w,.032,d);
  b.box('glass:#ae967e',x,.765,z,w+.001,.005,d+.001);
  // White fluted porcelain with a scalloped lip and small lidded salt pot.
  const white='#fff9ed', profile=[[.031,0],[.045,.047],[.047,.098],[.026,.144],[.03,.158]];
  b.lathe(white,x,z,.77,profile,12);
  for(let i=0;i<12;i++) {
    const rim=(k,h)=>[x+(.03+.007*h)*cos(k*PI/6),.928+h*(k%2?.006:.016),z+(.03+.007*h)*sin(k*PI/6)];
    b.quad(white,rim(i,0),rim(i,1),rim(i+1,1),rim(i+1,0));
  }
  b.lathe(white,x+.093,z+.017,.77,[[.018,0],[.023,.039],[.027,.04],[.024,.048],[.004,.055]],9);
}

// Two lunch plates in the foreground: koobideh with tomato and zereshk polo.
function lunch(b) {
  const china='#fffaf6',z=-4.26;
  for(const x of [2.148,2.684]) {
    b.lathe(china,x,z,.771,[[.093,0],[.16,.025],[.161,.031],[.139,.03],[.118,.011],[.001,.011]],16,.93);
    b.lathe('#fff1db',x-.025,z+.022,.782,[[.091,0],[.094,.019],[.076,.042],[.021,.052],[.001,.052]],13,.889);
    b.lathe('glass:#cdbb94',x+.123,z-.198,.771,[[.003,0],[.028,.002],[.034,.137],[.031,.137]],9);
    b.disc('#d7a353',x+.123,z-.198,.776,.028,.028,.095,9);
  }
  for(let i=0;i<10;i++) b.rod(i%3?'#87553d':'#694637',[2.238,.805,z-.117+i*.024],[2.238,.805,z-.093+i*.024],.022,.016,7);
  b.lathe('#be4631',2.117,z-.081,.787,[[.043,0],[.039,.021],[.023,.036],[.001,.037]],10);
  b.rod('#6d743d',[2.08,.82,z-.128],[2.154,.828,z-.04],.007,.002);
  b.box('#ffda7c',2.157,.827,z+.055,.032,.009,.023);
  b.rod('#d69b6b',[2.595,.809,z-.061],[2.697,.806,z-.094],.036,.022);
  for(let i=0;i<24;i++) {
    const r=.061*Math.abs(sin(i*.819));
    b.disc(i%4?'#a03028':'#f6c348',2.659+r*cos(i),z+.022+r*sin(i),.833-.176*r,.006,.003,.006,5);
  }
  b.lathe(china,2.776,z-.042,.784,[[.029,0],[.047,.042],[.043,.044],[.025,.009]],12);
  b.disc('#cc6640',2.776,z-.042,.803,.037,.037,.012,12);
}

function pier(b) {
  const x=-.66,z=-5.14,patina='plaster:#43615f', black='stone:#201c1c';
  b.box('plaster:#664f3f',x,0,z,.856,.397,.736);
  b.box(black,x,.4,z,.39,.39,.31);
  b.box(patina,x,.835,z,.856,1.987,.736);
  for(const y of [.383,.769]) b.box(black,x,y,z,.91,.071,.795);
  // Open band of glass, black stone and white pebbles.
  for(const s of both) {
    b.box('glass:#bed4ca',x+s*.439,.455,z,.008,.191,.769);
    b.box('glass:#bed4ca',x,.455,z+s*.381,.871,.191,.008);
  }
  for(let i=0;i<15;i++) for(let j=0;j<13;j++) {
    const u=(i-7)*.055,v=(j-6)*.056;
    if(Math.abs(u)<.19&&Math.abs(v)<.15) continue;
    b.disc((i+j)%3?'#e1d7bc':'#f8f2e4',x+u+.008*sin(i+4*j),z+v+.006*cos(j-i),.454,.034,.033,.036+.018*sin(i*31+j*4),4);
  }
  // Broken gilt medallions interspersed with tendrils, on all four faces.
  for(const s of both) for(const turn of both) {
    const p=(u,y)=>turn>0?[x+s*.431,y,z+u]:[x+u,y,z+s*.371];
    for(const [v,r,c] of [[.18,.149,.04],[1.075,.18,-.099],[1.718,.144,.158],[2.43,.2,-.12]]) {
      const flower=(a,d)=>p(c+r*d*cos(a),v+r*d*sin(a)), ochre='#b49255';
      for(let i=0;i<12;i++) {
        const t=i*PI/6;
        b.quad(gold,flower(t,.07),flower(t-.157,.31),flower(t,.522),flower(t+.157,.31));
        b.quad(ochre,flower(t,.647),flower(t-.236,.73),flower(t,.95),flower(t+.19,.84));
        for(let j=0;j<2;j++) {
          const a=t+j*PI/12;
          b.quad(gold,flower(a,.994),flower(a,1.048),flower(a+.249,1.048),flower(a+.249,.994));
        }
      }
    }
    for(const j of [1.38,2.068,2.685]) for(const i of both) {
      const curl=(u,w)=>p(i*(.154+(.167-u*.013+w)*cos(u)),j+(.144-u*.013+w)*sin(u));
      for(let k=0;k<19;k++) b.quad(gold,curl(k*.411,0),curl(k*.411,.011),curl((k+1)*.411,.011),curl((k+1)*.411,0));
    }
  }
}

function mirrorWall(b) {
  const box=(...a)=>b.box(...a);
  box('wood:#614432',-1.6,0,-10.117,2.24,2.82,.245);
  for(let i=0;i<26;i++) box(i%3?'wood:#b0794c':'wood:#ba8b5a',-2.675+.086*i,0,-9.957,.049,2.82,.084);
  // Long round-headed looking glass and its very narrow brass edge.
  const mirror='metal:#514d42';
  box(mirror,-1.6,.312,-9.898,.957,1.089,.046);
  for(let i=0;i<24;i++) {
    const a=PI*i/24,d=PI*(i+1)/24;
    const p=(t,r=0)=>[-1.6+(.4785+r)*cos(t),1.401+(.864+r)*sin(t),-9.875+r];
    const base=t=>[p(t)[0],1.398,-9.875];
    b.quad(mirror,base(a),p(a),p(d),base(d)); b.quad('#e3c18c',p(a),p(d),p(d,.014),p(a,.014));
  }
  for(const s of both) box(gold,-1.6+.484*s,.307,-9.872,.013,1.095,.019);
  for(const x of [-1.94,-1.785,-1.424,-1.259]) box('#807462',x,1.339,-9.87,.008,.658,.006);
  for(const x of [-1.68,-1.29]) box('#746d5c',x,1.322,-9.87,.319,.011,.006);
  box('#575044',1.58,2.225,-10.075,4.12,.599,.33);
  box('fabric:#594939',-3.18,0,-10.194,.92,2.28,.071);
  box('#6d6256',-3.18,2.225,-10.075,.92,.599,.33);
  for(let i=0;i<3;i++) for(let j=0;j<4;j++) for(let k=0;k<8;k++) {
    const a=PI*k/4+.16*j, x=-3.504+.29*i+.052*(j%2), y=1.023+j*.291;
    const leaf=(r,w)=>[x+r*cos(a)+w*sin(a),y+r*sin(a)-w*cos(a),-10.154];
    b.quad('#907657',leaf(.009,0),leaf(.066,.022),leaf(.131,0),leaf(.078,-.027));
  }
  // Floor-standing air conditioner tucked against the rightmost slat.
  box('#eee5ce',-.097,0,-9.97,.709,1.975,.473);
  box('#514c40',-.097,1.592,-9.731,.645,.35,.024);
  for(let j=0;j<6;j++) box('#b3aa96',-.097,1.595+.063*j,-9.708,.64,.012,.031);
  for(let j=0;j<15;j++) box('#93866d',-.097,.103+.061*j,-9.727,.625,.025,.02);
  box('#564f46',-.097,1.508,-9.73,.609,.049,.024);
  box('glow:#95c581',.079,1.523,-9.714,.036,.014,.006);
}

export function draw(b,sign) {
  const box=(...a)=>b.box(...a), light='glow:#fff3ce', dark='wood:#302426';
  box('tile:#e3dac6',0,-.139,-5.2,7.6,.139,10.4);
  box(taupe,0,0,-10.32,7.6,6.69,.16);
  box('plaster:#e1cfb9',0,2.82,-5.727,7.28,.129,9.026);
  box('concrete:#b1a99c',0,6.566,-5.497,7.28,.124,9.45);
  frontage(b,sign);
  for(const s of both) {
    box(taupe,s*3.72,0,-5.12,.16,6.69,10.24);
    for(const [y,w,h,m] of [[.87,.075,.035,cream],[.918,.05,.012,cream],[2.628,.09,.04,cream],[2.668,.147,.079,cream],[2.747,.135,.064,light]])
      box(m,s*(3.645-w*.5),y,-6.087,w,h,7.976);
    for(const [z,d] of [[-4.542,2.057],[-7.698,3.126],[-9.64,.432]]) {
      for(const y of [1.045,2.472]) box(cream,3.622*s,y,z,.032,.024,d);
      for(const i of both) box(cream,3.622*s,1.069,z+i*(d-.024)/2,.032,1.403,.024);
    }
    box(taupe,3.56*s,0,-5.831,.195,2.678,.302);
    for(const [y,h] of [[.876,.044],[2.643,.104]]) box(cream,s*3.53,y,-5.831,.247,h,.355);
    box('#44372d',s*3.589,1.086,-3.689,.04,.074,.071);
  }
  // Blond door and low panel moulding, opposite the stair rail seen beyond the chairs.
  box('wood:#cab390',3.607,0,-2.678,.076,2.13,.887);
  for(const z of [-3.141,-2.215]) box(taupe,3.56,0,z,.174,2.18,.067);
  box(taupe,3.56,2.126,-2.678,.174,.071,.941);
  b.rod(gold,[3.579,.99,-2.953],[3.486,.99,-2.953],.018);
  b.rod(gold,[3.486,.99,-2.953],[3.486,1.011,-2.82],.012);
  box(taupe,2.429,0,-1.927,2.42,2.822,.15);
  box('#403842',-2.026,0,-1.026,2.837,2.828,.14);
  for(let i=0;i<9;i++) {
    const x=-3.357+i*.247,h=.331+.12*i;
    box('stone:#504745',x,0,-1.473,.247,h,.729);
    b.rod(dark,[x,h,-1.841],[x,h+.91,-1.841],.022,.028,5);
  }
  b.rod(dark,[-3.444,1.21,-1.841],[-1.29,2.247,-1.841],.043);
  box(taupe,-1.176,0,-1.81,.303,2.82,.324);
  box(cream,-1.176,.879,-1.81,.345,.034,.356);
  for(const x of [-1.259,-1.093]) box(cream,x,.179,-1.983,.019,.605,.018);
  for(const y of [.157,.787]) box(cream,-1.176,y,-1.983,.185,.021,.018);
  mirrorWall(b);
  diningTable(b,-1.77,-8.07,true);
  for(const [x,z] of [[-2.44,-4.5],[2.45,-4.5],[2.45,-7.85]]) diningTable(b,x,z);
  lunch(b);
  pier(b);
  for(const [x,z,r] of [[-1.68,-7.603,.47],[2.26,-6.181,.344]]) {
    b.disc(gold,x,z,2.762,r,r,.045,20);
    b.lathe(light,x,z,2.55,[[.001,0],[r*.455,.033],[r*.833,.104],[r,.214]],24);
    for(let i=0;i<20;i++) {
      const a=i*PI/10;
      b.rod('#fff7df',[x+r*cos(a),2.759,z+r*sin(a)],[x+.54*r*cos(a),2.58,z+.54*r*sin(a)],.017,.012,4);
    }
  }
}
