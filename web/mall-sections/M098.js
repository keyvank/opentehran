// Karnaval, https://www.karnaval.ir/things-to-do/milad-noor-shopping-center-tehran
// Behnoush Farzan (wUROJ63hzqAQrDpr), Siavash J (iURxFbpBxtlHZQSE).
export const section = {
  title: 'Milad Noor · Clock and home décor gallery',
  fa: 'گالری ساعت و لوازم دکوری میلاد نور',
  photos: [
    'https://media.karnaval.ir/uploads/2019/03/wUROJ63hzqAQrDpr-1551866708102.jpg',
    'https://media.karnaval.ir/uploads/2019/03/iURxFbpBxtlHZQSE-1551866707893.jpg'
  ],
  observed: 'At the corridor bend, two white ladder displays flank a narrow entrance. A large cream clock stands out among smaller round frames above a vase. The windows have dark raised sills, bright spots and a black panel with red lettering. Black floor bands run past buff stone piers.',
  estimated: 'The shop is distant in the first photo. Depth is compressed, with the clocks grouped on the back and side walls. Case profiles, small wares and dimensions are approximate. Only the colour and outline of the illegible sign are suggested. The second view informs the corridor lighting.',
  camera: [.93,1.64,3.68], target: [.12,1.53,0]
};

export function draw(b) {
  const black = 'stone:#262125', gold = 'metal:#dfa952', brass = 'metal:#aa7437';
  const white = 'metal:#fff7e2', silver = 'metal:#d3d5cb', bronze = 'metal:#674328';
  const light = 'glow:#fff3d4', pane = 'glass:#e2f5f7', oak = 'wood:#4d3025';
  const sides = [-1,1], tau = 2*Math.PI;

  // Pale diagonal paving cut by two polished dark strips.
  b.box('stone:#b9aea0',0,-.16,.94,9.6,.15,6.6);
  b.box('tile:#ddc8a9',0,-.01,-1.15,4.56,.01,2.4);
  b.box('tile:#ebe5da',0,-.01,2.14,9.6,.01,4.18);
  for (const [z,w] of [[.11,.12],[1.18,.27],[2.98,.27]]) b.floor(black,0,z,9.6,w,.002);
  b.box('plaster:#e7e1d7',0,3.13,1.05,9.6,.14,6.8);
  b.box(oak,0,0,-2.27,4.8,3.13,.14);
  for (let j=-3;j<=3;j++) b.box('wood:#3a261f',j*.65,0,-2.19,.024,3.13,.025);
  for (const s of sides) {
    b.box(oak,s*2.35,0,-1.08,.14,3.13,2.24);
    b.box('stone:#a58d73',s*2.55,0,-.1,.5,3.13,.54);
    for (let i=0;i<5;i++) b.box(i%2?'stone:#cfb897':'stone:#d8bf9c',s*2.54,.21+i*.584,.18,.518,.58,.04);
    for (const [y,h] of [[0,.127],[.184,.026]]) b.box(black,s*2.54,y,.05,.534,h,.31);
    // Narrow glimpses of the adjoining bays beyond the piers.
    b.box('plaster:#dbcdbc',s*3.8,0,-.76,2,3.13,.12);
    b.box('stone:#b9a98e',s*4.76,.21,-.307,.08,2.72,.79);
    b.box(black,s*3.8,0,-.28,2,.13,.8);
    b.box('stone:#e4dcc7',s*3.8,.13,-.31,2,.08,.72);
    b.box('metal:#2c2522',s*3.8,2.93,-.28,2,.2,.8);
    b.box(light,s*3.8,2.91,-.21,1.82,.02,.1);
    b.quad(pane,[s*2.8,.21,.067],[s*4.8,.21,.067],[s*4.8,2.93,.067],[s*2.8,2.93,.067]);
  }
  for (const z of [.61,1.8]) {
    b.box('plaster:#c9c4bb',0,3.092,z,9.6,.038,.29);
    if (z>1) b.box('glow:#c4edf2',0,3.082,z,9.6,.01,.16);
    else for(let j=-6;j<=6;j++) b.disc(light,j*.7,z,3.075,.104,.082,.017,10);
  }
  b.box('metal:#201b19',0,2.96,0,4.56,.17,.3);
  b.box(silver,0,2.925,.084,4.56,.046,.09);
  for (const z of [-.38,-1.78]) {
    b.box(bronze,0,3.035,z,4.52,.095,.07);
    for (const x of [-1.94,-1.05,0,1.05,1.94]) {
      b.lathe(bronze,x,z,2.849,[[.076,0],[.069,.12],[.024,.15],[.024,.19]],10);
      b.disc(light,x,z,2.838,.068,.068,.02,10);
    }
  }

  // Axial case mouldings; the dial plane turns with the return walls.
  function clock(x,y,z,r,style,side=0) {
    const main = r>.4, n = main?48:r>.18?20:12;
    const at = (u,v,d) => [x+r*(side?side*d:u),y+r*v,z+r*(side?-side*u:d)];
    const rim = [brass,white,bronze,gold,silver][style], ink = style===2?'#ffe9b6':'#342116';
    const layer = (m,a,c,d,h) => b.rod(m,at(0,0,d),at(0,0,d+h),r*a,r*c,n);
    layer(bronze,.95,1,0,.13);
    layer(rim,1,.91,.13,main?.114:.154);
    if(main) layer(gold,.85,.82,.244,.04);
    layer(['#f8e0ac','#f2eade','#493021','#e1b870','#dae1da'][style],.773,.77,.284,.026);
    const stroke = (m,t,a,c,w,d,tip=w) => {
      const p = (l,k) => at(l*Math.sin(t)+k*Math.cos(t),l*Math.cos(t)-k*Math.sin(t),d);
      b.quad(m,p(a,-w),p(a,w),p(c,tip),p(c,-tip));
    };
    for(let i=0;i<12;i++) {
      const t=i*tau/12;
      stroke(ink,t,i%3?.56:.49,.703,i%3?.025:.043,.317);
      if(style===3 || style===1) stroke(rim,t,.86,1.12,.093,.25,.016);
    }
    if(main) for(let i=0;i<60;i++) stroke(bronze,i*tau/60,.715,.76,.008,.319);
    stroke(ink,-1.1+style*.86,-.14,.47,.045,.325,.013);
    stroke(ink,.98+style*1.52,-.18,.68,.028,.333,.008);
    b.rod(ink,at(0,0,.312),at(0,0,.365),r*.09,r*.077,8);
  }
  clock(-.59,1.51,-2.2,.456,0);
  for (const [x,y,r,k] of [
    [-1.93,2.33,.27,2],[-1.27,2.3,.28,1],[-.58,2.43,.322,0],[.026,2.33,.21,2],
    [.61,2.4,.285,3],[1.25,2.29,.243,4],[1.91,2.31,.31,2],[-1.83,1.55,.326,3],
    [-1.235,1.69,.195,4],[.166,1.69,.24,1],[.94,1.57,.356,2],[1.8,1.58,.29,1]
  ]) clock(x,y,-2.2,r,k);
  for(const s of sides) for(const [z,y,k] of [[-1.6,2.39,1],[-.79,2.28,3],[-1.34,1.47,2]])
    clock(s*2.28,y,z,.314,k,-s);

  // A few turned silhouettes repeated in varying heights, with contrasting feet and lips.
  const profiles = [
    [[.62,0],[.47,.15],[.98,.44],[1,.63],[.44,.83],[.4,.94],[.62,1],[.46,1],[.28,.87]],
    [[.58,0],[.21,.13],[.12,.51],[.48,.61],[.9,.8],[1,1],[.89,1],[.68,.78],[0,.66]],
    [[.94,0],[1,.11],[.32,.22],[.47,.37],[.21,.54],[.28,.76],[.71,.91],[.75,1],[0,1]],
    [[.7,0],[1,.21],[.94,.45],[.43,.7],[.39,.9],[.68,1],[.52,1],[.31,.89]]
  ];
  function vessel(x,y,z,r,h,k,m) {
    const profile=profiles[k];
    b.lathe(m,x,z,y,profile.map(([u,v])=>[r*u,h*v]),8);
    b.disc(m===gold?bronze:brass,x,z,y,r*.92,r*.92,.012,8);
    const lip=r*profile[5][0]*1.05;
    b.lathe(m===gold?white:gold,x,z,y,[[lip,h-.012],[lip,h+.002],[lip*.86,h+.002]],8);
  }
  b.box(oak,0,.085,-1.94,4.55,.625,.51);
  b.box(bronze,0,0,-1.96,4.46,.085,.45);
  b.box(brass,0,.71,-1.92,4.55,.038,.56);
  for(let i=-5;i<=5;i++) {
    b.box('wood:#785237',i*.408,.13,-1.67,.382,.52,.035);
    b.box(gold,i*.408,.55,-1.64,.098,.017,.03);
    if(i!==0) vessel(i*.408,.748,-1.857,.092,.225+(i%3)*.035,(i+8)%4,i%2?gold:silver);
  }
  vessel(0,.748,-1.83,.12,.246,3,'#efe0b3');
  for(let i=0;i<7;i++) {
    const x=.145*Math.sin(i*2), z=-1.83+.109*Math.cos(i*2), y=1.14+.034*(i%3);
    b.rod('#51613b',[0,.97,-1.83],[x,y,z],.007,.014,5);
    b.ball(i%3?'#71804a':'#ffeabe',x,y,z,.054,.049,.044,5);
  }
  for(const s of sides) {
    const x=s*1.415;
    b.box(black,x,0,-.285,1.73,.125,.86);
    b.box(silver,x,.125,-.29,1.716,.028,.828);
    b.box('stone:#a59177',x,.153,-.304,1.694,.024,.782);
    b.quad(pane,[x-.854,.153,.073],[x+.854,.153,.073],[x+.854,2.925,.073],[x-.854,2.925,.073]);
    for (const u of sides) b.box(silver,x+u*.856,.153,.073,.014,2.772,.024);
    // Two pairs of raking legs, tied at the top. The shelves step back as they rise.
    const top=s<0?2.36:2.22, count=s<0?5:6;
    for(const v of sides) {
      const z=-.33+v*.255;
      for(const u of sides) b.rod(white,[x+u*.68,.177,z],[x+u*.214,top,z],.023,.019,6);
      b.box(white,x,top-.015,z,.468,.033,.036);
    }
    for(let j=0;j<count;j++) {
      const f=j/(count-1), y=.201+f*(top-.242), w=1.60-.85*f, items=Math.round(5-3*f);
      b.box(pane,x,y-.02,-.33,w,.02,.52);
      b.box(white,x,y-.024,-.062,w,.026,.018);
      b.box(light,x,y-.032,-.119,w-.08,.012,.013);
      for(let i=0;i<items;i++) {
        const k=i+3*j+(s+1)*3, px=x+w*((i+.5)/items-.5), pz=-.34+.084*Math.sin(k*4);
        if(k%7===2) {
          b.box(bronze,px,y,pz,.197,.038,.105);
          clock(px,y+.131,pz-.04,.101,k%5);
        } else vessel(px,y,pz,k%4===2?.073:.117,.18+(k*7%5)*.04,k%4,
          [gold,'#f1e4c6',silver,brass,'metal:#f7d695','metal:#9ba99d',bronze][k%7]);
      }
    }
  }
  // Black hanging panel: only a sweep of red and the pale circular motifs resolve.
  b.box('#171218',0,2.488,.148,1.104,.458,.046);
  for (const [x,y] of [[-.36,2.56],[.28,2.57],[.023,2.86]]) {
    b.rod(silver,[x,y,.17],[x,y,.18],.055,.052,12);
    b.rod('#231820',[x,y,.179],[x,y,.184],.04,.04,12);
    b.rod(silver,[x-.02,y+.02,.185],[x,y,.185],.004);
    b.rod(silver,[x,y,.185],[x+.03,y+.016,.185],.004);
  }
  b.rod('#76152e',[-.14,2.72,.174],[-.14,2.72,.194],.082,.071,20);
  for(let i=0;i<22;i++) {
    const p=j=>[(j-11)*.047,2.727+.021*Math.sin(j*.55)+.011*Math.cos(j*2.4),.208];
    b.rod('glow:#a42139',p(i),p(i+1),.011+(i%5)*.005,.017,5);
  }
}
