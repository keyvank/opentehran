// Bam Sazeh Sabz Gostar, Dey 1398. Portfolio photos 01–02 show the setting
// out; WordPress images 1195–1198, 1200 and 1201 show the planted terrace.
export const section = {
  title: 'Food court · rooftop garden', fa: 'باغ بام فودکورت مگامال',
  photos: [
    'https://www.bssgco.ir/portfolio-item/پروژه-بام-رستوران-فودکورت-مگامال-تهرا/',
    'https://www.bssgco.ir/wp-content/uploads/2018/01/مگا-مال-01.jpg',
    'https://www.bssgco.ir/wp-content/uploads/2018/01/مگا-مال-02.jpg',
    'https://www.bssgco.ir/wp-content/uploads/2020/01/مگا-مال-02.jpg',
    'https://www.bssgco.ir/wp-content/uploads/2020/01/مگا-مال-03.jpg',
    'https://www.bssgco.ir/wp-content/uploads/2020/01/مگا-مال-04.jpg',
    'https://www.bssgco.ir/wp-content/uploads/2020/01/مگا-مال-05.jpg',
    'https://www.bssgco.ir/wp-content/uploads/2020/01/مگا-مال-07.jpg',
    'https://www.bssgco.ir/wp-content/uploads/2020/01/مگا-مال-08.jpg'
  ],
  observed: 'BSSG’s installation photos show the food court roof garden. Round topiary and trailing conifers divide the pale paving. Tall pots on open steel legs flank square-wire screens. Red open trusses project from the panelled wall beyond the sliding doors.',
  estimated: 'Spacing and truss pitch are scaled from the doors. The Ekbatan blocks are a compressed backdrop. The installation photos show no terrace tables or indoor food counters.',
  camera: [1.46, 1.62, 6.05], target: [0, 1.24, -.05]
};

export function draw(b) {
  const black = 'metal:#232937', rail = 'metal:#303237', alloy = 'metal:#a7afb4', red = 'metal:#ad503d';
  const box = (...args) => b.box(...args), glass = 'glass:#b6d2d2';
  const paving = ['stone:#d2cfc8','stone:#cbc9c3','stone:#d2d1ce','stone:#c6c5c0'];
  box('concrete:#96928a',0,-.28,0,9.6,.276,19.2);
  for (let i=0;i<12;i++) for (let j=0;j<24;j++)
    b.floor(paving[(7*i+j*j+3*i*j)%4],.8*i-4.4,.8*j-9.2,.796,.796,0);
  for (const z of [-2.4,.8,4]) {
    box(alloy,1.15,.001,z,.19,.004,.14);
    for (let i=-3;i<=3;i++) b.floor('#33353a',1.15+i*.023,z,.012,.099,.006);
  }
  // Return wall, black plinth, recessed automatic doors and two rows of cassette panels.
  box('#403a38',-5.63,0,0,.2,4.7,19.2);
  box('metal:#65686b',-5.15,2.57,0,.7,2.08,19.2);
  for (let i=0;i<16;i++) for (let j=0;j<2;j++)
    box('#cbccd0',-4.778,2.57+1.04*j,-9+1.2*i,.062,1.029,1.19);
  box(alloy,-5.22,4.65,0,1.06,.08,19.24);
  box('#cacbcb',-4.84,3.8,-6.67,1.87,.91,5.86);
  for (const [z,w] of [[-6.73,5.74],[8.87,1.46],[4.4,.52],[.4,.52],[-3.6,.52]]) {
    box('#c9c9cb',-5.15,.63,z,.79,1.94,w);
    box('stone:#1c1e23',-5.14,0,z,.85,.63,w);
  }
  box(rail,-4.73,.65,-8.56,.055,1.45,1.08);
  for (let i=0;i<20;i++) box(alloy,-4.69,.67+i*.071,-8.56,.07,.027,1.03);
  for (const z of [-1.6,2.4,6.4]) {
    box('stone:#776756',-5.19,0,z,.73,.027,3.48);
    box('glow:#ffcb85',-5.39,2.22,z,.032,.029,2.75);
    box('#4f6165',-5.06,2.33,z,.079,.24,3.48);
    box(alloy,-4.967,2.17,z,.155,.16,3.48);
    box(rail,-4.868,2.228,z,.05,.06,.105);
    for (let i=-1.5;i<2;i++) {
      const x = Math.abs(i)<1 ? -4.956 : -5.02, k=z+.87*i;
      b.quad(glass,[x,.04,k-.435],[x,2.18,k-.435],[x,2.18,k+.435],[x,.04,k+.435]);
      for (const s of [-1,1]) box(alloy,x,.025,k+s*.416,.052,2.15,.037);
      box(alloy,x,.025,k,.052,.098,.81);
    }
  }
  // Glass parapet. The slender tubes of each canopy frame incline out towards it.
  for (const side of [true,false]) {
    const span = side ? 19.2 : 9.6, edge = (m,y,h,t) =>
      box(m,side?4.71:0,y,side?0:-9.51,side?t:span,h,side?span:t);
    edge('stone:#222631',0,.46,.18);
    edge('stone:#e4e0da',.46,.045,.198);
    edge(glass,.505,.99,.014);
    for (let i=0;i<=span/1.6;i++) {
      const a=i*1.6-span/2;
      box(alloy,side?4.71:a,.49,side?a:-9.51,.02,1.01,.021);
    }
  }
  const tube = (a,c,r=.013) => b.rod(red,a,c,r,r,4);
  for (let k=0;k<4;k++) {
    const z=-3.85-1.7*k, p=(i,h=0,s=0)=>[-4.75+i*1.05,3.4-.05*i+h,z+s*.1];
    box(red,-4.72,3.34,z,.07,.34,.33);
    box(red,3.26,0,z,.32,.022,.32);
    box(red,3.65,3,z,.029,.218,.221);
    for (let j=0;j<3;j++) tube([3.16+.13*j,j,z+.1],[3.49+.13*j,j+1,z+.1]);
    for (const s of [-1,1]) {
      for (const h of [0,.218]) tube(p(0,h,s),p(8,h,s),.021);
      for (const dx of [-.1,.1]) tube([3.26+dx,.015,z+s*.1],[3.65+dx,3,z+s*.1],.025);
      for (let i=0;i<8;i++) {
        tube(p(i,.218*(i%2),s),p(i+1,.218*(1-i%2),s));
        box(red,p(i)[0],p(i)[1],z+s*.1,.024,.218,.024);
      }
    }
    for (let i=0;i<=8;i++) box(red,p(i)[0],p(i)[1]-.014,z,.03,.028,.23);
    for (const h of [1,2,3]) box(red,3.26+.13*h,h-.017,z,.237,.034,.237);
    if (k) for (const i of [1,4,8]) box(red,p(i)[0],p(i)[1]+.2,z+.85,.046,.039,1.7);
  }
  // Layer individual sprays around a shaded core. Distribute by height, not
  // latitude angle, to avoid bunching at the crowns of the clipped shrubs.
  const gold = ['#505d22','#88933c','#b6be56','#d9d87c'], pine = ['#173424','#264931','#37623c','#4f7443'];
  const tea = ['#183c2b','#275539','#396c44','#699142'], bark = 'wood:#695035';
  function foliage(x,y,z,r,h,c,n) {
    b.lathe(c[0],x,z,y,[[0,-.84*h],[.77*r,-.42*h],[.87*r,.22*h],[.57*r,.67*h],[0,.83*h]],5);
    for (let i=0;i<n;i++) {
      const a=i*2.4+x+z+.22*Math.sin(i*8+z), t=2*(i+.5+.43*Math.sin(i*2.7+z))/n-1;
      const d=Math.sqrt(1-t*t), w=1.75/Math.sqrt(n), lean=Math.cos(i*13.47+z);
      const leaf = (l,v,s) => [x+r*(l*d*Math.cos(a)-s*Math.sin(a)),y+h*(t*l+v),z+r*(l*d*Math.sin(a)+s*Math.cos(a))];
      const shade=Math.floor(1.48*(1+Math.sin(i*12.01+z)))+(t>0?1:0);
      b.quad(c[shade],leaf(.62,-w,0),leaf(.91,0,w),
        leaf(1.06+.11*Math.sin(i*9),(.45+.5*lean)*w,lean*w),leaf(.89,-.13*w,-w));
    }
  }
  function tree(x,y,z,clipped) {
    b.rod(bark,[x,y,z],[x+.035,y+.76,z],.034,.018,6);
    if (clipped) return foliage(x+.035,y+.77,z,.323,.293,gold,z>0&&x===0?175:82);
    foliage(x,y+.86,z,.4,.32,pine,98);
    for (let i=0;i<8;i++) {
      const a=i*2.4+z;
      foliage(x+.32*Math.cos(a),y+.65+.09*Math.sin(i*8),z+.32*Math.sin(a),.173,.29,pine,30);
    }
  }
  // Folded navy planters: inset soil, rolled rims and a recessed foot.
  function bed(x,z,w,d,h) {
    box(rail,x,0,z,w-.083,.055,d-.065);
    box(black,x,.055,z,w,h-.087,d);
    b.floor('concrete:#594333',x,z,w-.028,d-.028,h-.03);
    for (const s of [-1,1]) {
      box(black,x,h-.033,z+s*(d-.017)/2,w,.033,.017);
      box(black,x+s*(w-.017)/2,h-.033,z,.017,.033,d-.034);
    }
  }
  function standard(x,z) {
    for (const s of [-1,1]) {
      for (const t of [-1,1]) box(rail,x+.19*s,0,z+.19*t,.018,.735,.018);
      box(rail,x,.314,z+.19*s,.38,.014,.016);
      box(rail,x+.19*s,.314,z,.016,.014,.38);
    }
    box(black,x,.71,z,.405,.736,.405);
    box('metal:#505256',x,.995,z,.413,.011,.413);
    foliage(x,1.592,z,.252,.323,gold,82);
  }
  for (const [x,z] of [[3.52,2.56],[3.52,-2.36],[-3.52,.4],[-3.52,4.4]]) {
    const s=Math.sign(x);
    bed(x,z,2.06,.45,.626);
    standard(x-1.24*s,z);
    for (const dx of [-1.016,1.016]) box(rail,x+dx,.585,z,.022,.797,.022);
    box(rail,x,1.37,z,2.05,.02,.018);
    for (let i=-7;i<=7;i++) {
      const u=x+.127*i;
      b.quad(rail,[u,.59,z],[u+.007,.59,z],[u+.007,1.38,z],[u,1.38,z]);
    }
    for (let i=0;i<5;i++) {
      const h=.735+.127*i;
      b.quad(rail,[x-1,h,z+.003],[x+1,h,z+.003],[x+1,h+.007,z+.003],[x-1,h+.007,z+.003]);
    }
    tree(x,.59,z-.09,false);
  }
  for (const [z,clipped] of [[2.24,true],[-.91,false],[-4.06,true],[-7.21,false]]) {
    bed(0,z,1.08,1.6,.51);
    tree(0,.48,z+.13,clipped);
    for (const x of [-.26,.26]) for (let j=-1;j<=1;j++)
      foliage(x,.57,z+j*.47,.255,.183,!clipped&&j===-1?['#503732','#773741','#a64f5a','#ac7460']:tea,34);
  }
  for (const z of [-7.3,-4.9,.05,4.87,7.27]) {
    bed(4.32,z,.465,1.95,.36);
    tree(4.32,.33,z-.42,true);
    foliage(4.32,.89,z+.44,.286,.68,pine,74);
  }
  for (const z of [-6.4,-3.6,8.4]) standard(-4.42,z);
  // Cropped, receding Ekbatan slab wings across the parapet.
  for (const [x,z,X,Z,top] of [[-16,-14,-4,-18,5.94],[-4,-18,6,-18,6.63],[6,-18,17,-14,6.18],[17,-14,18,8,5.66]]) {
    const pt=(u,y,v)=>[x+(X-x)*u-(Z-z)*v,y,z+(Z-z)*u+(X-x)*v];
    const strip=(a,c,y,h,v,m)=>b.quad(m,pt(a,y,v),pt(c,y,v),pt(c,y+h,v),pt(a,y+h,v));
    strip(0,1,-1,top+1,0,'concrete:#c6c0b5');
    for (let i=1;i<11;i++) {
      strip(0,1,top-i*.58,.242,.002,'#808384');
      for (let j=0;j<16;j++) strip(j/16,(j+.16)/16,top-i*.58,.246,.004,'#aaa7a1');
    }
    strip(.88,.996,-1,top+1.12,.007,'concrete:#b4afa7');
  }
}
