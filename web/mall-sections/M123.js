export const section = {
  title: 'Charsou’s twin doors under the telephone receivers',
  fa: 'درهای ورودی بازار چارسو زیر گوشی‌های تلفن',
  photos: [
    'https://cdn.balad.ir/crowd-images/review-photo/4kBJmqCfHpdw4Z.jpg', // Balad review_photo-260607
    'https://cdn.balad.ir/crowd-images/all/original/21f32541b9654469af684c7368383d3d-image_pickerddcb4f5f-2c2e-48a4-9adf-5de323bb761d.jpg', // poi_photo-3118155
    'https://cdn.balad.ir/crowd-images/all/original/22f28856fc214d568477b8ffaca9a9d6-1MyZuCOW2WCTLz.jpg', // poi_photo-832714
    'https://cdn.balad.ir/crowd-images/all/original/e32d9df12d7b43d9868d272969efe364-1MyZuCOW2WCTLz.jpg', // poi_photo-832716
    'https://cdn.balad.ir/crowd-images/all/original/dbdc22b548514abaa794c6f3821b3b24-image_pickera6b67248-e5d1-497e-a271-f9fdaefe7421.jpg', // poi_photo-3118156
    'https://cdn.balad.ir/crowd-images/all/original/61310ff2007c40b887dcb3594e207c7f-1MyZuCOW2WCTLz.jpg' // poi_photo-832717
  ],
  observed: 'Two open passages flank a central glass panel. Narrow sidelights, black transoms, a small camera at right and luminous square-cut Persian letters sit inside a deep glazed recess. Three yellow receivers hang at different angles below a pierced soffit.',
  estimated: 'Scaled from people and pane divisions. Recess depth and soffit pattern compressed; door tracks, concealed leaves, shop fittings and suspension points reconstructed. Screen colours and shop signs combine different dates.',
  camera: [.38,1.66,11.55], target: [0,4.92,0]
};

export function draw(b,sign) {
  const rail='metal:#242e31', edge='metal:#556161', black='#111c21', silver='metal:#a7afad';
  const clear='glass:#91aaa4', smoke='glass:#52737f', warm='glow:#fff1c8';
  const ys=[0,2.82,3.93,6.15,7.26,8.37,9.48,10.59], xs=[-3.2,-2.4,-.8,.8,2.4,3.2];
  const pane=(k,x1,x2,y1,y2,z)=>b.quad(k,[x1,y1,z],[x2,y1,z],[x2,y2,z],[x1,y2,z]);
  // Long staggered granite flags, cooler in the shade of the reveal.
  b.box('#353e41',0,-.17,2,15,.158,16);
  for(let j=0;j<20;j++) for(let i=0;i<16;i++){
    const x=i-7.5+(j%2)*.5, z=j*.5+.25;
    if(x>7.5) continue;
    const shade=z<4.8 && Math.abs(x)<3.15;
    b.floor((shade?['stone:#757a7b','stone:#71777a','stone:#797d7d']:['stone:#939596','stone:#888d90','stone:#929192'])[(3*i+i*j+j)%3],x,z,.993,.494,0);
  }
  b.floor('tile:#c0b9a9',0,-3,14,6,0);
  // The door head continues into the grid, with two narrow pockets at the sides.
  for(const x of xs) {
    b.box(rail,x,0,0,.056,10.59,.138);
    b.box(edge,x-.022,0,.073,.009,10.58,.011);
  }
  for(let j=1;j<ys.length;j++){
    const y=ys[j];
    b.box(rail,0,y-.029,.022,6.45,.058,.123);
    b.box(edge,0,y+.021,.086,6.44,.009,.009);
    for(let i=1;i<xs.length;i++) {
      if(j===1 && i%2===0) continue;
      pane(j>5?smoke:clear,xs[i-1]+.022,xs[i]-.022,ys[j-1]+.02,y-.02,.012);
      if(j>1 && (i+j)%2) b.box(silver,xs[i]-.093,y-.155,.022,.054,.092,.012);
    }
  }
  for(const s of [-1,1]){
    const x=1.6*s;
    b.box(black,x,2.672,-.06,1.56,.124,.23);
    b.box(rail,x,2.69,.062,1.55,.085,.036);
    b.box('#080f11',x,2.695,.091,.18,.05,.058);
    b.box(silver,x,0,-.03,1.59,.015,.25);
    for(let k=0;k<5;k++) b.box(edge,x,.015,-.132+k*.044,1.56,.003,.012);
    for(const c of [.45,2.75]){
      const a=s*c;
      pane(smoke,a-.406,a+.406,.07,2.67,-.113);
      b.box(rail,a,0,.01,.815,.096,.16);
      for(const d of [-1,1]){
        b.box(rail,a+d*.395,.02,-.112,.037,2.66,.054);
        b.box(silver,a+d*.395,.195,-.078,.013,2.37,.009);
        b.box(edge,a+d*.35,2.562,-.076,.105,.061,.025);
      }
    }
    // Glazed return, wraparound corner and a cropped edge of each street display.
    b.floor('#3b4749',s*3.097,2.42,.206,4.84,.008);
    b.box(black,s*3.24,0,2.41,.2,.185,4.83);
    b.box(edge,s*3.18,.153,2.41,.091,.057,4.83);
    b.box('#34464a',s*5.57,.12,2.31,4.32,10.47,4.62);
    for(const z of [0,1.6,3.2,4.8]) b.box(rail,s*3.2,0,z,.117,10.59,.056);
    for(let j=1;j<ys.length;j++){
      const y=ys[j], l=ys[j-1], a=s*3.2;
      b.box(rail,a,y-.025,2.4,.131,.05,4.8);
      b.box(rail,s*5.45,y-.025,4.8,4.5,.05,.09);
      b.quad(j<4?clear:smoke,[a,l,0],[a,y,0],[a,y,4.8],[a,l,4.8]);
      pane(smoke,s*3.2,s*7.7,l,y,4.8);
      b.box(j>4?'#213036':j===3?'#657d82':'#46595d',s*3.396,l,2.4,.04,y-l,4.8);
    }
    for(const u of [3.7,5.3,6.9]) b.box(rail,s*u,0,4.78,.05,10.59,.13);
    for(const u of [4.1,5.7,7.3]){
      b.box(warm,s*u,3.79,4.672,1.06,.025,.048);
      b.box('#919697',s*u,.33,4.668,1.55,.435,.048);
    }
    b.box(rail,s*5.45,0,4.79,4.5,.22,.21);
    b.box('metal:#8b8882',s*5.76,4.76,4.97,4.1,5.59,.4);
    b.box(black,s*5.82,4.93,5.18,3.91,5.25,.04);
    for(let i=0;i<4;i++) pane(['#0941a4','#0952b6','#1065c2','#1376cf'][i],s*(3.87+i),s*(4.87+i),5.87,9.79,5.21);
  }
  b.box('#d7d6ca',3.01,2.864,.107,.166,.154,.14);
  b.rod(black,[3.01,2.946,.176],[3,2.91,.236],.06,.045,12);
  b.rod('metal:#456475',[3,2.91,.235],[3,2.908,.242],.022,.025,10);
  sign(-3.144,1.45,2.3,1.44,2.35,'','BLACK FRIDAY','#192749','#ecf4ff',Math.PI/2);

  // بازار چارسو: the stepped light boxes follow the actual square Kufic strokes.
  b.box(edge,0,5.25,.121,6.21,.097,.097);
  for(const [x,y,w,h] of [
    [0,0,3,1],[0,1,1,3],[1,3,2,1],[2,1,1,2],[2,-2,1,2],[3,0,13,1],[13,1,3,1],[14,2,2,1],[15,3,1,1],
    [17,-1,2,1],[18,0,1,3],[20,0,13,1],[20,1,1,4],[27.5,2,4.5,1],[30,1,2,1],[23.5,-2,3,1],[23.5,-3,1,1],
    [34,-1,2,1],[35,0,1,3],[37,0,1,5],[39,-1,2,1],[40,0,1,3],[40,3.5,1,1],
    [42,0,7.5,1],[42,1,1,3],[48.5,1,1,.8],[49,-1.5,1,1]
  ]){
    const a=(x-25)*.122, l=5.16+y*.132;
    b.box('metal:#263645',a+w*.061,l,.213,w*.122,h*.132,.129);
    pane('glow:#e3eaff',a,a+w*.122,l,l+h*.132,.28);
  }

  // Lit shop glimpses beyond the open leaves and above the spandrel.
  b.box('#424348',0,0,-5.95,14,10.59,.1);
  b.box('plaster:#dad4c9',0,4.11,-3,14,1.99,6);
  b.box('metal:#506467',0,4.14,-.113,6.4,1.99,.048);
  b.box('#aea699',0,8.82,-3,14,1.77,6);
  for(const x of [-2,-1,0,1,2]) {
    b.box(black,x,4.069,-.62,.132,.042,1.16);
    b.box(warm,x,4.054,-.62,.081,.017,1.02);
    for(const z of [-1,-2.5,-4]) b.disc(warm,x,z,8.795,.083,.083,.026,10);
  }
  for(const y of [0,6.1]){
    for(let i=0;i<9;i++){
      const x=-4+i;
      b.box('wood:#957963',x,y,-5.69,.985,3.05,.17);
      b.box('#c6bab0',x,y,-5.13,.97,.87,.94);
      b.box(clear,x,y+.87,-5.13,.97,.33,.92);
      b.box(warm,x,y+1.195,-4.68,.96,.031,.034);
      b.box('#26303a',x,y+.98,-5.01,.22,.24,.065);
    }
    b.box(rail,0,y+2.17,-4.58,10,.78,.42);
  }
  sign(-1.83,2.57,-4.35,2.65,.71,'','Xiaomi','transparent','#ff5321');
  sign(-.15,2.52,-4.34,.5,.5,'','mi','#ff5e19','#ffffff');
  sign(2.42,2.57,-4.35,2.69,.66,'','SAMSUNG','transparent','#f2faff');
  sign(1.05,8.63,-4.35,1.32,.56,'','Apple','#242e31','#ffffff');
  b.box('#792226',-2.55,0,-2.86,.46,4.11,.48);
  for(const x of [-2.9,2.9]) {
    b.box('#171c21',x,0,-2.15,.22,4.1,3.65);
    for(let i=0;i<6;i++) b.box('#aaa59a',x*.953,.15,-3.65+i*.556,.09,2.52,.535);
  }

  // Folded ladder-and-diamond strips return across the soffit.
  b.box('#272422',0,10.7,2.86,15.5,.24,5.88);
  for(let i=0;i<30;i++){
    const x=(i-14.5)*.216, k='metal:#99897a';
    for(const s of [-1,1]) b.box('metal:#635950',x+s*.059,10.585,2.85,.018,.12,5.7);
    for(let j=0;j<12;j++){
      const z=j*.475;
      b.floor(k,x,z+.227,.13,.025,10.574);
      b.floor(k,x,z+.32,.13,.021,10.574);
      for(const s of [-1,1]) for(const d of [-1,1]){
        const u=x+s*.062, v=z+.105+d*.095;
        b.quad(k,[u-.014,10.58,v],[u+.014,10.58,v],[x+.014,10.58,z+.105],[x-.014,10.58,z+.105]);
      }
    }
  }
  for(const x of [-1,1]) for(const z of [.85,2.3,3.75]){
    b.disc(silver,x,z,10.36,.046,.046,.29,8);
    b.disc(warm,x,z,10.355,.032,.032,.009,8);
  }
  receiver(b,-1.53,7.39,1.39,.38,1);
  receiver(b,1.86,7.63,2.25,-.87,1);
  receiver(b,-.12,7.37,3.63,-.21,-1);
}

function receiver(b,x,y,z,angle,front){
  const gold='metal:#ffb51c', amber='metal:#c87a0c', rim='metal:#ffd255', tau=2*Math.PI;
  const c=Math.cos(angle), s=Math.sin(angle);
  const p=(u,v,w)=>{
    const h=.9165*v-front*.4*w;
    return [x+c*u-s*h,y+s*u+c*h,z+.4*v+front*.9165*w];
  };
  const band=(k,a,d,n)=>{ for(let i=0;i<n;i++) b.quad(k,a(i),a(i+1),d(i+1),d(i)); };
  const bow=t=>.317-.26*t*t;
  const grip=t=>i=>p(t*1.1,bow(t)+.146*Math.cos(i*tau/12),-.095+.185*Math.sin(i*tau/12));
  for(let i=-6;i<6;i++) band(gold,grip(i/6),grip((i+1)/6),12);
  for(const side of [-1,1]){
    const anchor=p(.81*side,bow(.74)+.144,-.095);
    b.rod('metal:#484139',anchor,[anchor[0],10.71,anchor[2]],.007,.007,5);
    b.ball(amber,...anchor,.035,.038,.035,6);
    const ear=side<0, depth=ear?.222:.118, r=ear?.2:.095;
    const pt=(a,h,d)=>p(side*1.1+a-side*.17*d,h,d+side*.17*a);
    const ring=(radius,d)=>i=>pt(radius*Math.cos(i*tau/18),radius*Math.sin(i*tau/18),d);
    const profile=[[.058,-.304],[.17,-.286],[.259,-.233],[.31,-.15],[.332,-.044],[.327,.118],[.304,.206],[.263,.255],[.225,.25],[r,depth]];
    const cap=(k,o,f,n)=>{ for(let i=0;i<n;i+=2) b.quad(k,o,f(i),f(i+1),f(i+2)); };
    cap(gold,pt(0,0,-.304),ring(...profile[0]),18);
    for(let i=1;i<profile.length;i++) band(i===8?rim:i===9?amber:gold,ring(...profile[i-1]),ring(...profile[i]),18);
    cap('metal:#e89515',pt(0,0,depth),ring(r,depth),18);
    for(let row=0;row<=(ear?3:1);row++) for(let j=0;j<Math.max(1,6*row);j++){
      const a=j*tau/(6*row||1), u=.052*row*Math.cos(a), v=.052*row*Math.sin(a);
      cap('#532f18',pt(u,v,depth+.003),i=>pt(u+.015*Math.cos(i*tau/6),v+.015*Math.sin(i*tau/6),depth+.003),6);
    }
  }
}
