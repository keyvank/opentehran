// Arg Center's roof banner and its own gallery: https://www.argcenter.com/intro.aspx?q=فلورین
export const section = {
  title: 'Florian · roof garden dining terrace', fa: 'تراس کافه رستوران فلورین در بام سبز ارگ',
  photos: [
    'https://www.argcenter.com/img/florian-1.jpg',
    'https://www.argcenter.com/pic/banner_1-min.jpg',
    'https://www.argcenter.com/img/florian-2.jpg',
    'https://www.argcenter.com/img/florian-3.jpg',
  ],
  observed: 'Cream tension sails above a shallow barrel of white-framed glass. Parted clear curtains, diamond trellises in green troughs, folding chairs with pierced backs and tea presses on the timber deck facing the planted skylight.',
  estimated: 'Scaled from the chairs and door. Sail curvature, cable ends, shadows, planting, table spacing and silhouettes behind the glazing are approximate. Only the near half of the skylight is included.',
  camera: [-4.85, 1.65, 7.45], target: [-1, 2.1, -.8],
};

export function draw(b,sign) {
  const {sin, cos, PI} = Math, white = 'metal:#e4e6df', iron = 'metal:#36383b', chrome = 'metal:#a1a7ad';
  const rod = (k,a,c,r=.014,n=4) => b.rod(k,a,c,r,r,n);
  const rnd = i => Math.abs(sin(i*47.57)*17431.1 % 1);
  // Stagger the end joints and carry the sail's shade across the boards.
  b.box('concrete:#594f49',3.5,-.27,1,29,.255,16);
  for (let i=0;i<120;i++) {
    const z = -7+(i+.5)*16/120, edge = 7-2.3*z;
    for (let a=-11; a<18;) {
      const c = Math.min(18,a+(a===-11 ? 1+i%5 : 5.85));
      const shade = rnd(i+a)>.5 ? 'wood:#89766b' : 'wood:#816f64';
      const sun = i%3 ? 'wood:#ad9180':'wood:#b49983';
      const p=(x,s)=>[Math.max(a+.002,Math.min(c-.002,x)),0,z+s*.0645];
      if(edge+.149>a) b.quad(shade,p(a,1),p(edge-.149,1),p(edge+.149,-1),p(a,-1));
      if(edge-.149<c) b.quad(sun,p(edge-.149,1),p(c,1),p(c,-1),p(edge+.149,-1));
      a=c;
    }
  }

  // The barrel starts one bay in from the left return. Drop the centre post over the door.
  const H = x => 4.95-1.83*((x-1)/8)**2, Z = -2.2, glass = 'glass:#7998a8';
  b.box('#35454a',0,0,-6.95,18,3.13,.1);
  b.box('stone:#b9b3a7',13.5,0,-4.6,9,5.1,4.8);
  b.box('plaster:#e1dbca',14,5.1,-4.6,8,2.38,4.8);
  for(let i=0;i<10;i++) for(let j=0;j<7;j++)
    b.box(i%3===j%4?'stone:#c8c0b3':'stone:#cfc9bd',9.45+i*.9,j*.726,Z,.89,.716,.036);
  b.box(iron,15.2,.6,Z+.04,2,.97,.07);
  for(let i=0;i<16;i++) b.box(chrome,15.2,.62+i*.06,Z+.09,2,.033,.05);
  for(const x of [13,14.15]) {
    b.box(chrome,x,.55,Z+.12,1.04,.55,.09);
    sign(x,.825,Z+.174,.966,.485,'','Florian','#ebf1ed','#405369');
  }
  b.box('plaster:#c1bdb5',-9.08,0,-4.6,.16,3.12,4.8);
  b.box('plaster:#e1dbca',-8,3.08,-4.6,2,.08,4.8);
  for (let i=0;i<9;i++) {
    const x=-9+i*2, lo=x===3?4:x, hi=x===1?2:x+2;
    b.quad(glass,[lo,0,Z],[hi,0,Z],[hi,3.1,Z],[lo,3.1,Z]);
    b.box('#263238',x+.95,.11,-6.8,1.85,1.17,.085);
    b.box('metal:#828480',x,0,-6.81,.06,3.1,.09);
    b.box('glass:#a6987b',x+1,1.33,-6.8,1.89,1.24,.02);
    if(x!==1 && x!==3) {
      b.box('wood:#52453d',x+1,.681,-4,.94,.055,.77);
      for(const s of [-1,1]) {
        rod(iron,[x+1+s*.33,0,-4],[x+1-s*.33,.69,-4],.027);
        b.box('fabric:#594e42',x+1+s*.69,.28,-4,.09,.69,.54);
      }
    }
    b.box(white,x, x===3?3.1:0,Z,.095,(x===-9?3.12:H(x))-(x===3?3.1:0),.115);
    if (i%2) {
      rod(white,[x,0,-4.65],[x,3.34,-4.65],.055,8);
      for (const s of [-1,1]) rod(white,[x,3,-4.65],[x+s, H(x+s),-4.65],.031);
      b.disc('glow:#ffdf9c',x,-4.52,3.29,.138,.138,.06,10);
    }
  }
  b.box(white,9,0,Z,.1,3.12,.115);
  b.box(white,0,3.045,Z,18,.1,.12);
  rod(white,[-3,H(-3),Z],[9,3.1,Z],.06);
  for (let x=-7;x<9;x++) {
    const p=(u,z)=>[u,H(u),z];
    for (const z of [Z,-4.65,-6.9]) rod(white,p(x,z),p(x+1,z),.065,6);
    for (const z of [Z,-6.9]) b.quad(z===Z?glass:'#536573',[x,3.1,z],[x+1,3.1,z],p(x+1,z),p(x,z));
    b.quad('glass:#93aab6',p(x,Z),p(x+1,Z),p(x+1,-6.9),p(x,-6.9));
    if (x%2) rod(white,p(x,Z),p(x,-6.9),.042);
  }
  // Half-round hood, pleated clear curtain drawn apart below it.
  const arch=(i,z)=>[3+1.08*sin(i*PI/16),2.72+1.08*cos(i*PI/16),z];
  for(let i=-8;i<8;i++) {
    const a=arch(i,-.78), c=arch(i+1,-.78);
    b.quad('fabric:#e0e1df',a,c,arch(i+1,Z),arch(i,Z));
    b.quad('fabric:#eeeef0',a,c,[c[0],2.7,-.78],[a[0],2.7,-.78]);
    rod(white,a,c,.03);
  }
  for(const s of [-1,1]) {
    b.box(white,3+s*1.08,0,-.78,.055,2.72,.055);
    b.quad('glass:#d4d7da',[3+s*1.08,0,Z],[3+s*1.08,0,-.78],arch(s*8,-.78),arch(s*8,Z));
    const fold=(i,t)=>[3+s*(t ? i*.135 : .78+.0375*i),t?2.7:.09,-.78+.07*(i%2)];
    for(let i=0;i<8;i++) b.quad(i%2?'glass:#d1d8dd':'glass:#aab8c3',fold(i,0),fold(i+1,0),fold(i+1,1),fold(i,1));
    rod(white,fold(0,0),fold(0,1),.012);
  }

  // Two independently tensioned membranes with scalloped edges, panel seams and twin stays.
  const M=[-1,6.54,Z], L=[-9.45,4.15,3.2], R=[10.4,8.4,1.7], B=[-5.8,6.9,-6.8];
  for(const [a,c] of [[[-1,H(-1),Z],M],[[-10.35,0,3.2],L],[[12,5.1,Z],R],[[-6,0,-6.8],B]]) {
    rod(white,a,c,.102,9);
    b.disc(chrome,c[0],c[2],c[1]-.12,.15,.15,.18,9);
  }
  function sail(a,c,d,e) {
    const pt=(u,v)=>a.map((x,j)=>((1-u)*x+u*c[j])*(1-v)+v*((1-u)*d[j]+u*e[j])
      + (j===0 ? (a===L?1-u:-u)*v*(1-v) : j===1 ? -1.52*u*(1-u) : -3.1*u*(1-u)*(1-2*v)));
    for(let i=0;i<16;i++) for(let j=0;j<8;j++) {
      const p=pt(i/16,j/8), q=pt((i+1)/16,j/8);
      b.quad('fabric:#efd4ac',p,q,pt((i+1)/16,(j+1)/8),pt(i/16,(j+1)/8));
      if(j%2===0) rod('fabric:#c2a581',p,q,j?.012:.028);
    }
    for(const dy of [0,.105]) rod(iron,[a[0],a[1]+dy,a[2]],[c[0],c[1]+dy,c[2]],.014);
  }
  sail(L,M,[-7,3.13,Z],B);
  sail(M,R,B,[9,4.7,-6.8]);

  // Freestanding planter screens aligned with the glass mullions.
  const leaves=['#3c5931','#688240','#8d9c48','#30432a'];
  for(const x of [-9,-7,-5,-3,-1,1,5,7,9]) {
    b.floor('#65584e',x,-1.17,.54,1.2,.006);
    b.box(white,x,0,-1.2,.46,.075,1.12);
    b.box('metal:#729484',x,.075,-1.2,.44,.325,1.08);
    b.floor('#493d30',x,-1.2,.4,1,.402);
    for(const s of [-1,1]) b.box(white,x+s*.26,.4,-1.14,.033,2,.036);
    for(let i=0;i<=6;i++) {
      const y=.84+i*.26;
      if(!i||i===6) b.box(white,x,y,-1.14,.54,.028,.032);
      if(i<6) for(const s of [-1,1]) for(const t of [0,1])
        rod(white,[x,y+t*.26,-1.14],[x+s*.26,y+(1-t)*.26,-1.14],.012);
    }
    const vine=t=>[x+.12*sin(10*t+x),.4+t*(1.4+rnd(x+10)*.75),-1.04+.06*cos(12*t)];
    for(let i=0;i<10;i++) rod('wood:#534533',vine(i/10),vine((i+1)/10),.018-i*.001);
    for(let i=0;i<90;i++) {
      const [u,y,v]=vine(.13+.87*rnd(11*x+i)), a=i*2.4, w=.08+.15*rnd(i+x);
      b.quad(leaves[i%4],[u,y,v],[u+.45*w*cos(a)-.04,y+.065,v+.5*w*sin(a)],
        [u+w*cos(a),y+.11*sin(i),v+w*sin(a)],[u+.55*w*cos(a)+.045,y-.027,v+.5*w*sin(a)]);
    }
  }

  // Pairs of X-frame chairs. Split the curved sheet back along its pierced flourish.
  const teaX=-4.55, teaZ=4.55, lime='metal:#b3ba56';
  function table(x,z,k,round=false) {
    b.disc(z>2?'#8b7364':'#746357',x-.09,z,.002,.73,.39,.002,14);
    if(round) b.disc(k,x,z,.718,.46,.46,.032,24);
    else b.box(k,x,.718,z,.73,.032,.73);
    for(const s of [-1,1]) {
      const paint=s>0?k:(x%4?iron:white), v=z+(round?0:s*.145);
      for(const t of [-1,1]) {
        rod(k,[x+s*.27,0,z+t*.205],[x-s*.27,.72,z+t*.205],.018);
        rod(paint,[x+s*.36,0,v+t*.18],[x+s*.815,.86,v+t*.18]);
        rod(paint,[x+s*.735,0,v+t*.18],[x+s*.355,.445,v+t*.18]);
      }
      for(let j=-1;j<2;j++) b.box(paint,x+s*(.565+j*.126),.429,v,.118,.023,.383);
      const back=(i,t)=>{
        const w=i*.035, y=.777+.018*sin(Math.abs(i)*1.12);
        const h=[.682,y,y+(Math.abs(i)<5?.014:0),.867+.025*cos(14*w)][t];
        return [x+s*(.824+.23*(h-.866)-.58*w*w),h,v+w];
      };
      for(let i=-6;i<6;i++) for(const t of [0,2]) b.quad(paint,back(i,t),back(i+1,t),back(i+1,t+1),back(i,t+1));
    }
    const v=z-.114;
    b.lathe('metal:#e6dfcb',x,v,.75,[[.048,0],[.062,.104],[.065,.11],[0,.11]],9);
    for(let i=0;i<9;i++) {
      const u=x+.072*sin(i*2.4), w=v+.072*cos(i*2.4);
      b.quad(leaves[i%3],[x,.86,v],[u-.03,.89,w],[u,.93,w],[u+.03,.89,w]);
      b.quad(i%2?'#df5724':'#b72e17',[u,.898,w],[u-.022,.92,w],[u,.946,w+.01],[u+.023,.922,w]);
    }
  }
  for(const x of [-8,-6,-4,-2,0,6,8]) table(x,-.58,x===-6||x===6?lime:white);
  table(-8.1,1.42,lime,true); table(-7.93,4.3,white,true); table(teaX,teaZ,'metal:#f1ddc6',true);
  // The two plungers, glass cups on black saucers and layered cake in florian-2.
  for(const s of [-1,1]) {
    const x=teaX+s*.114, z=teaZ+.045, u=teaX+s*.204;
    b.disc('#6f2e12',x,z,.76,.041,.041,.142,12);
    b.lathe('glass:#bdd3df',x,z,.753,[[.046,0],[.046,.171]],12);
    for(const y of [.76,.882,.921]) b.disc(chrome,x,z,y,.047,.047,.008,12);
    for(const t of [-1,1]) rod(chrome,[x+t*.031,.75,z+.034],[x+t*.031,.89,z+.034],.004);
    rod(chrome,[x,.927,z],[x,1.008,z],.003);
    b.disc(iron,x,z,1.002,.017,.017,.011,9);
    b.disc(iron,u,z+.167,.75,.091,.091,.011,14);
    b.lathe('glass:#e2eef1',u,z+.167,.761,[[.034,0],[.03,.024],[.043,.121],[.04,.121]],12);
    for(let i=0;i<6;i++) {
      const handle=j=>[x+s*(.042+.048*sin(j*PI/6)),.84+.052*cos(j*PI/6),z];
      const loop=j=>[u+s*(.036+.023*sin(j*PI/6)),.82+.034*cos(j*PI/6),z+.167];
      rod(iron,handle(i),handle(i+1),.007);
      rod('glass:#e2eef1',loop(i),loop(i+1),.005);
    }
  }
  b.disc(iron,teaX,teaZ+.24,.75,.104,.104,.014,16);
  for(let i=0;i<4;i++) b.disc(i%2?'#ffebc5':'#bd8146',teaX,teaZ+.24,.764+i*.024,.046,.046,.024,12);

  // The near arc of the planted light well: gutter, clipped border, stones and triangulated cap.
  const arc=(i,r,h)=>[2.4+r*sin(i*PI/32),h,9-r*cos(i*PI/32)];
  const rim=[[6.2,0],[6.2,.105],[6.14,.105],[6.14,.06],[5.83,.06],[5.83,.34],[5.56,.34],[5.56,.55],
    [5.33,.55],[5.33,.39],[4.7,.64],[4.38,.83],[3.62,.83],[3.62,.96]];
  const stone='stone:#e4e1d8', edge=[white,white,chrome,stone,'#523d36','#593e33','#516224','#6e832c','#4f6225','#523d36','concrete:#c9c7bc',stone,chrome];
  for(let i=-16;i<16;i++) for(let j=0;j<edge.length;j++)
    b.quad(edge[j],arc(i,...rim[j]),arc(i+1,...rim[j]),arc(i+1,...rim[j+1]),arc(i,...rim[j+1]));
  for(let i=-15;i<=15;i+=2) {
    const [x,y,z]=arc(i,5,.5);
    b.lathe('#405734',x,z,y,[[.075,0],[.225,.2],[.19,.44],[.08,.72],[0,.83]],7);
  }
  for(let i=0;i<155;i++) {
    const t=rnd(i+5), [x,y,z]=arc(32*(i+.5)/155-16,4.69-.31*t,.65+.18*t);
    b.lathe(i%3?stone:chrome,x,z,y,[[.074,-.039],[.068,.022],[0,.055]],4);
  }
  for(let i=-16;i<16;i+=4) for(const [r,h,u,v] of [[3.62,.96,2.55,2],[2.55,2,1.32,2.59],[1.32,2.59,0,2.82]]) {
    const a=arc(i,r,h), c=arc(i+4,r,h), d=arc(i+4,u,v), e=arc(i,u,v);
    b.quad('glass:#598a93',a,c,d,e);
    rod(chrome,a,c,.035); rod(chrome,a,e,.03);
    if(u) rod(chrome,a,d,.026);
  }
}
