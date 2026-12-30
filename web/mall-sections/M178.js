// Balad poi_photo-990932, lower shopping gallery, centre bay (image x 406–536).
export const section = {
  title: 'Two-tier denim display at Boostan',
  fa: 'ویترین دوطبقهٔ شلوار جین در مجتمع بوستان',
  photos: ['https://cdn.balad.ir/crowd-images/all/original/a8a329eeb7aa497db0dda14500569393-ei_1654353702803.jpg'],
  observed: 'Above the play area, a dark-framed window has two rows of trouser silhouettes, bright waist lines, blue and plum above, dark and very pale washes alternating below. A narrow, warmly lit aisle opens on its right. Pastel clothes hang beyond the cream pier at left.',
  estimated: 'Scaled from trouser lengths. Glazing, supports, individual cuts, seams, lighting hardware and the shallow slice of stock behind the window are interpretations of the distant view. No shop name is legible on this bay.',
  camera: [1.05, 1.63, 3.62], target: [.17, 1.38, -.04]
};

export function draw(b, sign) {
  const steel = 'metal:#a7afb3', black = 'metal:#24272d', cream = 'stone:#e6d9c5';
  const led = 'glow:#fff7de', cool = 'glow:#ecf8ff', glass = 'glass:#c9e2eb';
  const box = (...args) => b.box(...args);
  const pane = (x, y, z, w, h) => b.quad(glass, [x,y,z], [x+w,y,z], [x+w,y+h,z], [x,y+h,z]);
  // Polished gallery floor, dark inlay at the shop line and a low stone soffit.
  box('stone:#928b80', 0,-.17,.77, 9.6,.16,8.4);
  for (let i=0; i<16; i++) for (let j=0; j<8; j++)
    b.floor(['stone:#dad1c3','stone:#d5cbbd','stone:#ddd4c6'][(i*7+j*5)%3], i*.6-4.5,j*.6+.46,.596,.596,0);
  box('stone:#504e4c', 0,0,.55, 9.6,.007,.16);
  box(steel, 0,.007,.468, 9.6,.005,.012);
  box('wood:#a67a53', 0,-.04,-1.62, 9.6,.041,3.55);
  box('plaster:#302c2c', 0,0,-3.35, 9.6,2.84,.12);
  box('plaster:#d6cab7', 0,2.84,.18, 9.6,.16,7.2);
  box('plaster:#3c3630', 0,2.77,-1.47, 9.6,.07,3.76);
  for (let i=-3;i<=3;i++) box(cream, i*1.37,2.83,.41, 1.365,.52,.4);
  for (const x of [-4.7,-1.56,3.13,4.7]) {
    box('plaster:#57504b', x,0,-1.59, .25,2.78,3.49);
    box(cream, x,.095,.16, .37,2.74,.53);
    box('stone:#71665c', x,0,.16, .38,.095,.55);
    for (const dx of [-.16,.16]) box('metal:#c7bca9', x+dx,.1,.43, .013,2.71,.012);
  }
  for (let i=-3; i<=3; i++) {
    const x = .3+i*1.36;
    b.disc(steel,x,.8,2.818,.096,.096,.022);
    b.disc(led,x,.8,2.81,.072,.072,.01);
  }

  // Recessed case: two trays, lit front edges inside the reveals, a glazed return.
  box(black, 0,0,-.396, 2.74,2.77,.065);
  for (let i=-2; i<=2; i++) box('metal:#303640', i*.52,.06,-.35, .513,2.65,.022);
  box(black, 0,0,0, 2.72,.092,.7);
  for (const y of [.09,1.397,2.713]) {
    box(black, 0,y,0, 2.74,.056,.78);
    box(steel, 0,y+.03,.393, 2.71,.012,.014);
    if (y<2) box('metal:#787c80', 0,y+.056,-.015, 2.64,.008,.674);
    if (y>1) box(cool, 0,y-.017,.216, 2.59,.02,.048);
  }
  for (const s of [-1,1]) {
    box(black, s*1.343,.02,.382, .064,2.75,.068);
    box(steel, s*1.323,.058,.419, .011,2.652,.008);
    box(black, s*1.342,0,-.335, .056,2.77,.066);
    pane(s<0 ? -1.31 : .003,.14,.369,1.307,2.57);
  }
  b.quad(glass,[1.34,.14,-.34],[1.34,.14,.37],[1.34,2.71,.37],[1.34,2.71,-.34]);
  box('metal:#899a9f', 0,.14,.37, .007,2.57,.013);

  // Each leg is a separate tube up to the fork. Above it the two half-ovals
  // meet on the centre seams. Vary ankle spread, cuff width and the knee break.
  function jeans(x, y, z, wash, cut) {
    const [body, fade, dark] = wash.map(c=>'fabric:#'+c);
    const thread = 'fabric:#bd9767', brass = 'metal:#c29b59';
    const P = (u,v,w) => [x+u,y+v,z+w];
    const stitch = (a,c) => b.rod(thread,a,c,.0021,.0021,4);
    b.disc('#414650',x,z,y,.21,.128,.004,12);
    box(steel,x,y+.004,z,.325,.013,.18);
    b.rod(steel,P(0,.01,-.074),P(0,.87,-.074),.011,.011,7);
    b.lathe('plaster:#fff6e2',x,z,y,[[.158,1],[.164,1.095],[.158,1.107],[.002,1.108]],16,.57);
    for (const s of [-1,1]) {
      const cuff = .071+cut*.011, stance = .112+s*cut*.009;
      const rings = [
        [.054,stance,cuff,.065,.012],[.074,stance,cuff,.065,.012],
        [.123,stance,cuff+.006,.074,.006],[.15,stance,cuff-.003,.069,.004],
        [.32,.111,.075+cut*.006,.078,0],[.433,.1,.077,.081,.013],
        [.467,.1,.081,.084,.018],[.51,.1,.08,.08,.008],[.68,.099,.094,.097,0],
        [.76,.098,.098,.099,0],[.846,0,.196,.113,0],[.917,0,.19,.108,0],
        [.995,0,.177,.105,0],[1.036,0,.177,.105,0]
      ].map(([h,c,r,d,dz]) => Array.from({length:11}, (_,j) => {
        const a = j*Math.PI/10;
        return c ? P(s*(c-r*Math.cos(2*a)),h,dz+d*Math.sin(2*a)) : P(s*r*Math.sin(a),h,d*Math.cos(a));
      }));
      for (let k=1; k<rings.length; k++) {
        const lo = rings[k-1], hi = rings[k];
        for (let j=0; j<10; j++) {
          const color = k===1 || k===13 || j===9 ? dark : (j===2 && k>=5 && k<=9 ? fade : body);
          b.quad(color,lo[j],lo[j+1],hi[j+1],hi[j]);
        }
        const seam = p => [p[0]+s*.001,p[1],p[2]+.005];
        b.quad(dark,lo[5],seam(lo[5]),seam(hi[5]),hi[5]);
      }
      // Rolled waistband, loops and curved scoop pockets with metal rivets.
      for (const j of [1,3,7,9]) {
        const [u,v,w] = rings[12][j];
        box(body,u,v-.008,w,.014,.056,.021);
      }
      const lip = [P(s*.067,.994,.099),P(s*.084,.951,.1),P(s*.117,.928,.088),P(s*.165,.916,.056)];
      for (let i=1;i<lip.length;i++) stitch(lip[i-1],lip[i]);
      for (const p of [lip[0],lip[3]]) b.rod(brass,p,[p[0],p[1],p[2]+.006],.005,.005,6);
      const rear = (k,j) => {
        const [u,v,w] = rings[k][j];
        return [u,v,w-.003];
      };
      for (const j of [7,8]) b.quad(dark,rear(10,j),rear(10,j+1),rear(11,j+1),rear(11,j));
    }
    b.rod(brass,P(0,1.016,.103),P(0,1.016,.114),.011,.011,10);
    stitch(P(.023,.995,.106),P(.023,.878,.112));
    stitch(P(.023,.878,.112),P(0,.848,.115));
  }
  const washes = [
    ['252936','303949','1d202a'], ['d4cbb7','e6ddc9','ac9f8c'], ['324762','465f7e','212f49'],
    ['b8d7e6','d1e8f4','89aec7'], ['43454e','525862','2e303d'],
    ['527ca5','7197ba','345b82'], ['233649','2f4760','172635'], ['8496a7','97aabb','526677'],
    ['303345','404961','222738'], ['634e62','776074','493544']
  ];
  washes.forEach((wash,i) => jeans((i%5-2)*.52,i<5?.154:1.461,(i%3-1)*.045,wash,i%3-1));

  // A sliver of the adjacent pastel display and the dark rack inside the aisle.
  function rail(x, z, colors, side) {
    const point = (u,v,w=0) => side ? [x+w,v,z-u] : [x+u,v,z+w];
    b.rod(steel,point(-1.38,2.21),point(1.38,2.21),.022,.022,10);
    for (const end of [-1.25,1.25]) b.rod(steel,point(end,2.21),point(end,side?2.38:2.77),.015);
    colors.forEach((c,i) => {
      const u = (i-(colors.length-1)/2)*.33, hem = .54+i%3*.13, mat = 'fabric:#'+c;
      const p = (a,h,d) => point(u+a,h,d+i*.013);
      b.rod(steel,point(u,2.21),p(0,2.102,0),.009,.009,5);
      for (const s of [-1,1]) {
        const shoulder = p(s*.193,2.035,0);
        b.rod('wood:#cda777',p(0,2.105,0),shoulder,.017,.017,6);
        b.rod(mat,shoulder,p(s*.228,1.399,.047),.093,.052,8);
      }
      for (let j=0;j<12;j++) {
        const q = (k,h,r,d) => p(Math.sin(k*Math.PI/6)*r,h,Math.cos(k*Math.PI/6)*d);
        for (const [a,t,r,R] of [[hem,1.65,.232,.157],[1.65,2.045,.157,.194],[2.045,2.103,.194,.079]])
          b.quad(mat,q(j,a,r,.092),q(j+1,a,r,.092),q(j+1,t,R,.092),q(j,t,R,.092));
      }
    });
  }
  rail(-3.13,-.22,['efd4db','ad819e','834761','e0d9eb','bdccdf','7596b7','cad8e5','e6ded6'],false);
  pane(-4.52,.1,.35,2.76,2.52);
  box(black,-3.14,0,.04,2.77,.1,.71);
  box(cool,-3.14,2.715,.02,2.64,.06,.12);
  rail(2.7,-1.47,['323c50','293343','343250','36486a','66525a','283b57','202838','303346'],true);
  box(led,2.43,2.718,-1.47,.098,.053,2.82);
  box('wood:#7d543a',2.705,.045,-1.47,.46,.165,2.82);
  box('wood:#ac8053',2.705,2.38,-1.47,.47,.055,2.82);
}
