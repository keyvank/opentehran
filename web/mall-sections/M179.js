// Shahrvand's Boostan inspection (news 737) and branch film (video 187).
// https://shahrvand.ir/upload/video/1635134619.mp4  00:19–00:29: trolley lines, entrance and first displays.
export const section = {
  title: 'Shahrvand Boostan · market threshold', fa: 'ورودی فروشگاه شهروند بوستان',
  photos: ['https://shahrvand.ir/upload/news/1762846399.jpg', 'https://shahrvand.ir/upload/video/1635134546.jpg'],
  observed: 'White fascia with a red interlocking wordmark, green rosette, three slogans and basket symbol. Green bands on sliding glass doors, two nine-panel directories, a corner camera and rows of wire trolleys under an open grid.',
  estimated: 'The 2025 doorway and signs are combined with the side clock, ceiling and first displays from the 2021 branch film. Door scale, trolley count and aisle spacing are approximate. Small notices are simplified and the shop is cut short.',
  camera: [.62,1.61,4.96], target: [.17,1.54,0]
};

export function draw(b,sign) {
  const bright='metal:#e4e6df', steel='metal:#a1a6a4', chrome='metal:#b8c2c3', dark='#262c31', green='#009a74', red='#ba192a';
  const box=(...a)=>b.box(...a), tube=(m,a,c,r=.012,n=6)=>b.rod(m,a,c,r,r,n);
  const face=(m,x,y,z,w,h)=>b.quad(m,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  const path=(m,z,r,p,n=6)=>{for(let i=1;i<p.length;i++) tube(m,[...p[i-1],z],[...p[i],z],r,n)};
  const arc=(x,y,r,a=0,d=2*Math.PI,n=16)=>Array.from({length:n+1},(_,i)=>[x+r*Math.cos(a+i*d/n),y+r*Math.sin(a+i*d/n)]);
  const sides=[-1,1];

  // Speckled grey flags, the shallow return on the left and the egg-crate soffit.
  box('concrete:#635f57',.54,-.15,-.3,9.6,.144,11.4);
  for(let i=0;i<16;i++) for(let j=-10;j<9;j++) {
    const stone=(j<0?['#c3bdb3','#cec9c1','#c4c0b9']:['#86827a','#918e85','#898782'])[(i*5+j*j+i*j+160)%3];
    b.floor('stone:'+stone,-3.96+.6*i,.3+.6*j,.597,.597,0);
  }
  box('plaster:#bcc4c4',-4.24,0,1.23,.12,3.28,2.7);
  for(const y of [.14,1.38,2.37]) box('metal:#c6bda1',-4.15,y,1.23,.085,.085,2.7);
  box('#414345',.54,3.4,1.91,9.6,.12,4.12);
  for(let i=0;i<=96;i++) box(steel,i*.1-4.26,3.25,1.95,.013,.072,3.9);
  for(let i=0;i<=39;i++) box('metal:#c4c5c0',.54,3.248,i*.1,9.6,.071,.013);
  box(steel,.54,2.43,-.11,9.6,.9,.39);
  for(const [x,w] of [[-2.51,3.5],[.0,1.52],[2.43,3.34],[4.72,1.24]]) box('#f6f5f0',x,2.45,.105,w-.008,.8,.09);
  tube(bright,[-4.16,3.19,.25],[-3.97,3.13,.45],.055,12);
  b.ball(dark,-3.97,3.125,.45,.045,.045,.042,8);

  // Raised Persian ligatures: loops, lower strokes of variable depth, and the eight-point rosette.
  function mark(x,y,z,k,m,raised) {
    const pt=(u,v)=>[x+k*(u-130),y+k*(54-v)];
    const pen=(r,p)=>path(m,z,k*r,p.map(a=>pt(...a)),raised?8:4);
    for(const [u,a,d] of [[91,1,5.29],[113,3.14,-5.18],[182,1,5.29],[205,3.14,-2.09],[227,3.14,-5.18]])
      pen(4.2,arc(u,40,11.2,a,d,raised?17:8));
    pen(4,[[137,62],...arc(148,40,11,Math.PI,Math.PI,12),[159,54]]);
    for(const band of [
      [[22,57,58],[27,57,64],[35,57,71],[46,57,74],[55,55,72],[62,50,68],[65,42,65],[65.1,24,65],[69,24,60],[73,24,65],[73.1,42,65],[79,52,70],[89,58,74],[99,57,73]],
      [[105,57,73],[110,58,74],[113,57,73],[113.1,40,73],[117,40,72],[123,39,68],[128,39,62],[128.4,40,56]],
      [[92,79,80],[98,77,87],[110,78,94],[119,77,94],[128,73,91],[133,65,86],[141,58,70]],
      [[148,58,73],[155,54,71],[160,41,67],[166,51,63],[172,56,70],[182,58,74],[193,55,71],[205,58,74],[216,55,71],[228,58,74],[237,55,71],[242,52,64]]
    ]) for(let i=1;i<band.length;i++) {
      const [[a,t,f],[c,u,g]]=[band[i-1],band[i]], P=(h,v,d=0)=>[...pt(h,v),z+d];
      b.quad(m,P(a,t),P(c,u),P(c,g),P(a,f));
      if(raised) b.quad('#801422',P(a,f),P(c,g),P(c,g,-.04),P(a,f,-.04));
    }
    if(raised) for(const s of [1,.68,.36])
      path(green,z,.008,Array.from({length:17},(_,i)=>pt(35+s*(i%2?17:23)*Math.cos(i*Math.PI/8+.393),30+s*(i%2?17:23)*Math.sin(i*Math.PI/8+.393))));
  }
  mark(.064,2.965,.19,.00638,red,true);
  sign(.03,2.586,.164,1.52,.184,'فروشگاه‌های زنجیره‌ای','','transparent',green);
  ['صرفه‌جویی در وقت','آرامش در خرید','اطمینان در مصرف'].forEach((t,i)=>sign(-2.87,3.08-.21*i,.164,1.26,.19,t,'','transparent',green));
  path(green,.184,.028,[[2.44,2.96],[2.5,2.84],[2.67,2.84],[2.74,3.02],[2.84,3.02]],9);
  for(let i=0;i<3;i++) box(green,2.54,2.88+.033*i,.176,.09+.041*i,.018,.046);
  for(const s of sides) path(green,.179,.023,arc(2.6+s*.062,2.708,.05));

  // Sliding leaves sit forward of the fixed sidelights. Keep the centre clear.
  box(dark,0,2.39,-.02,5.91,.049,.18);
  b.ball(dark,0,2.4,.071,.078,.058,.052,8);
  b.floor(steel,0,0,5.98,.22,.006);
  for(const s of sides) {
    for(const [lo,hi,z] of [[1.14,2.96,-.065],[.96,2.09,.025]]) {
      const w=hi-lo, x=s*(lo+hi)/2;
      face('glass:#a8cdce',x,.067,z,w,2.31);
      for(const u of [lo,hi]) box(chrome,s*u,.012,z,.031,2.39,.064);
      box(bright,x,.009,z,w,.092,.063);
      face('#e2efde',x,1.29,z+.012,w,.192);
      face('#24ae87',x,1.3,z+.014,w,.172);
    }
    face(green,s*1.52,2.235,.041,1.076,.155);
    mark(s*1.845,1.385,.047,.00144,'#ffffff',false);
    box(steel,s*2.965,0,-.02,.062,2.45,.163);
    box(bright,s*4.084,0,-.02,.085,2.45,.163);
    face(s<0?'#dae2ec':'glass:#b3c9ce',s*3.52,0,-.024,1.069,2.45);
  }
  face('#f4efdf',2.716,1.71,.005,.451,.67);
  for(let j=0;j<4;j++) face('#bc756b',2.716,1.991+j*.067,.009,.29,.018);
  for(let i=0;i<3;i++) path(['#ebcca1','#9ccac6','#eab5aa'][i],.01,.006,arc(2.596+i*.11,1.815+.041*(i%2),.074,0,6.28,9),4);

  // Two 3 x 3 notice panels, with drawn pictograms (camera, gift, bed, TV, bicycle…).
  for(const s of sides) for(let i=0;i<9;i++) {
    const x=3.52*s+(i%3-1)*.332, y=2.19-Math.floor(i/3)*.417;
    box((s>0?i!==4:i===0||i===2)?'#d93b43':'#11ad86',x,y-.195,.013,.309,.39,.01);
    const ink=p=>path('#fff8e6',.026,.004,p.map(([u,v])=>[x+u*.01,y+.029+v*.01]),4);
    const frame=[[-9,-6],[9,-6],[9,6],[-9,6],[-9,-6]];
    if(s<0 && i===3) sign(x,y+.03,.03,.24,.14,'۱۹۰','','transparent','#ffffff');
    else if(s>0 && i===4) {ink(frame);ink([[-3,4],[-1,-4],[-2,1],[2,1],[3,4]]);}
    else if(s>0 && i===8) {for(const u of [-7,7]) ink(arc(u,-3,4.6,0,6.28,10)); ink([[-7,-3],[3,4],[0,-3],[-7,-3],[-3,5],[-5,7],[4,7],[7,-3]]);}
    else if(s>0 && i===0) ink([[-4,8],[-10,3],[-8,1],[-6,3],[-6,-7],[6,-7],[6,3],[8,1],[10,3],[4,8],[0,5],[-4,8]]);
    else if(s<0 && i<5) {ink(i%2?arc(0,0,9):frame);ink(i%2?[[-6,6],[6,-6]]:arc(1,0,4));}
    else {ink(frame);ink(i===3?[[0,8],[0,-6],[-9,-6],[-9,1],[9,1]]:[[-9,-2],[9,-2],[9,6],[0,6],[0,-2]]);}
    for(let j=0;j<2;j++) face('#f7dccc',x,y-.153+j*.027,.021,.12+j*.045,.008);
  }
  box('#ece9df',4.72,0,-.05,1.24,2.45,.1);
  sign(4.72,1.74,.008,.53,.42,'۲۴','','transparent','#483a48');
  path(green,.036,.048,[...arc(4.72,1.74,.412,1.57,-1.57,10),[5.014,1.825],[5.132,1.715],[5.233,1.825]]);
  for(let i=0;i<7;i++) b.ball(red,4.72-.41*Math.sin(.53+i*.573),1.74+.41*Math.cos(.53+i*.573),.014,.042,.053,.014,6);

  // Tapered nested baskets. Fine wire is drawn as strips between the tubular rims.
  for(let row=0;row<3;row++) {
    const x=2.42+.676*row, count=5-row;
    b.floor('stone:#625f59',x,1.42-.122*row,.621,1.96-.24*row,.004);
    for(let i=0;i<count;i++) {
      const z=1.23+i*.255+[0,.17,-.05][row], bar=(a,c,r=.011,m=chrome)=>tube(m,a,c,r,5);
      const p=(s,t,h)=>[x+s*(.197+.054*t+.026*h),.445+.075*t+.386*h,z-.75+.741*t+.042*h*t];
      for(const s of sides) {
        const u=x+.246*s;
        for(const v of [z-.69,z-.026]) {
          bar([u-.018,.055,v],[u+.018,.055,v],.054,'#393b3b');
          for(const d of sides) b.rod(steel,[u+d*.018,.055,v],[u+d*.024,.055,v],.039,.01,6);
          box(steel,u,.063,v,.032,.081,.037);
        }
        bar([u,.143,z-.716],[u,.143,z],.015);
        bar([u,.143,z],[u,1.024,z+.124],.014);
        bar([u,.143,z-.65],p(s,.76,0));
        bar(p(s,1,1),[u,1.024,z+.124]);
        for(const h of [0,.48,1]) bar(p(s,0,h),p(s,1,h),h===.48?.004:.01);
        for(let l=0;l<=14;l++) b.quad(steel,p(s,l/14,0),p(s,l/14+.01,0),p(s,l/14+.01,1),p(s,l/14,1));
      }
      for(const t of i===0?[0,1]:[1]) for(const h of [0,.48,1]) bar(p(-1,t,h),p(1,t,h),h===.48?.004:.01);
      bar([x-.269,1.024,z+.124],[x+.269,1.024,z+.124],.021,i%2?red:steel);
      box(i%2?'#e4c47f':red,x,1.004,z+.124,.258,.047,.082);
      if(i===count-1) {
        box(green,x,.616,z-.044,.262,.14,.018);
        for(let l=-9;l<10;l++) b.quad(steel,p(l/9,1,0),p(l/9+.027,1,0),p(l/9+.027,1,1),p(l/9,1,1));
        bar([x-.25,.152,z],[x+.25,.152,z]);
      }
    }
  }

  // Cutaway inside: stepped circular packs, dark glass counter, golden bottle stack.
  box('plaster:#cfcac1',.54,0,-5.98,9.6,2.85,.1);
  box('plaster:#d7d6cf',.54,2.73,-3,9.6,.16,6);
  for(const x of [-4.18,5.25]) box('#c1c3ba',x,0,-3,.12,2.73,6);
  for(let i=-2;i<=3;i++) for(let j=0;j<4;j++) box('glow:#fff7e6',1.57*i,2.714,-.82-1.42*j,.436,.021,.437);
  const packs=['#d44624','#ebc245','#2f995f','#264b72','#efebda'];
  for(let i=0;i<5;i++) {
    const x=-3.19+1.86*i;
    box('#545453',x,0,-5.725,1.82,2.04,.36);
    for(let j=0;j<5;j++) {
      const y=.16+j*.366;
      box(bright,x,y,-5.48,1.81,.042,.47);
      box('#8b6954',x,y+.045,-5.41,1.77,.237,.192);
      for(let k=0;k<10;k++) {
        const u=x-.8+.178*k;
        face(packs[(j*j+i+Math.floor(k/3))%5],u,y+.045,-5.311,.167,.242+.016*((j+k)%4));
        face('#f4dec2',u,y+.17,-5.306,.107,.041);
      }
    }
  }
  box(dark,1.94,0,-2.46,.86,.687,3.36);
  box('glass:#a9c5c3',1.94,.69,-2.46,.85,.39,3.34);
  for(const y of [.69,1.08]) box(steel,1.94,y,-2.46,.88,.022,3.38);
  for(let j=0;j<4;j++) {
    const y=.17+j*.34, r=.92-j*.15;
    b.disc('#95896a',-1.75,-2.56,y-.17,r*.64,r*.64,.21,20);
    b.disc(bright,-1.75,-2.56,y,r,r,.06,24);
    for(let i=0;i<17-j*3;i++) {
      const a=i*6.283/(17-j*3), x=-1.75+(r-.154)*Math.cos(a), z=-2.56+(r-.154)*Math.sin(a);
      box(i%5<3?packs[2]:packs[4],x,y+.063,z,.216,.264,.204);
      face(i%5<3?packs[1]:packs[0],x,y+.113,z+.103,.155,.14);
    }
  }
  box(dark,-.49,0,-4.36,2.5,.51,1.02);
  box('#756038',-.49,.851,-4.36,2.5,.012,1.02);
  for(let j=0;j<2;j++) for(let i=0;i<16;i++) {
    const u=-1.66+.155*i, y=.51+.345*j;
    b.lathe('#dca229',u,-3.96,y,[[.073,0],[.073,.249],[.028,.304],[.028,.336]],7);
    face('#f7d775',u,y+.072,-3.885,.108,.103);
    b.disc('#49834f',u,-3.96,y+.325,.032,.032,.02,6);
  }
}
