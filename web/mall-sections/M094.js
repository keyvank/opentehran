// Karnaval, Milad Noor, Shahrak-e Gharb: https://www.karnaval.ir/things-to-do/milad-noor-shopping-center-tehran
export const section = {
  title: 'Milad Noor · chevron light wells at the gallery opening',
  fa: 'گذرگاه میلاد نور و نورهای جناغی سقف',
  photos: [
    'https://media.karnaval.ir/uploads/2019/03/iURxFbpBxtlHZQSE-1551866707893.jpg', // gallery opening
    'https://media.karnaval.ir/uploads/2019/03/wUROJ63hzqAQrDpr-1551866708102.jpg' // pier and cove detail
  ],
  observed: 'Five white and ice-blue chevrons lead out to a wider, spotlit space with silver piers. Red stone diamonds punctuate the grey paving. Cream piers have two black foot bands; the white stepped window at right holds boots and a red bag.',
  estimated: 'The photos do not establish a multi-storey central void. This study stops at the visible widening of the passage. Width, ceiling recess depths, partly obscured displays and the depth of the far counter are estimated.',
  camera: [-0.26, 1.63, 6.35], target: [0.25, 1.5, -0.35]
};

export function draw(b, sign) {
  const white = 'plaster:#f3f0e9', milk = '#fffdf1', lamp = 'glow:#fff7e2', trim = 'metal:#b6b0a7';
  const dark = 'stone:#292622', silver = 'metal:#989daa', stone = 'stone:#cfb897', shadow = '#716454';
  const box = (...args) => b.box(...args);
  const pane = (x, y, z, h, d) => b.quad('glass:#c7e4eb', [x,y,z], [x,y+h,z], [x,y+h,z+d], [x,y,z+d]);
  function spot(x, y, z) {
    b.disc(trim, x,z,y-.016,.077,.077,.018,12);
    b.disc(lamp, x,z,y-.021,.057,.057,.008,12);
  }

  // The five-stone crosses are part of the diagonal paving grid.
  box('stone:#878073', 0,-.17,0,8,.164,16);
  const paving = ['#b2aa9c','#b6ad9e','#b9b1a3','#b2ac9e','#bcb3a6'];
  for (let j=-31;j<=31;j++) for (let i=-15;i<=15;i++) {
    if ((i+j)%2 || (Math.abs(i)>10 && j>-18)) continue;
    const x=i*.25, z=j*.25, r=.248, a=Math.abs(i-2), c=Math.abs((j+50)%20-10);
    const red = a===c && a<2;
    const col = red ? '#a26553' : Math.abs(x)>=2 && z>-4.5 ? '#918878' : paving[(i*i+3*j*j+i*j)%5];
    b.quad('stone:'+col, [x-r,0,z],[x,0,z+r],[x+r,0,z],[x,0,z-r]);
  }

  // Actual openings: each half has two splayed reveals and a recessed luminous back.
  for (const s of [-1,1]) {
    const x=1.22*s, h=3, drop=.47;
    const strip = (m,y,z,t,Y,Z,T) => b.quad(m,[0,y,z],[x,y,t],[x,Y,T],[0,Y,Z]);
    box(white,1.63*s,h,1.5,.82,.22,12);
    let a=7.5, end=a;
    for (let i=0;i<5;i++) {
      const z=3.57-1.21*i, t=z-drop, u=z-.29, v=t-.29;
      const face=i%2 ? '#ace1ef' : '#f5e4d8';
      strip(white,h,a,end,h,z,t);
      strip(face,h,z,t,3.105,z-.03,t-.03);
      strip(i%2 ? 'glow:#92deee' : lamp,3.105,z-.03,t-.03,3.105,u+.03,v+.03);
      strip(i%2 ? '#84b5c3' : '#dfcfc6',3.105,u+.03,v+.03,h,u,v);
      b.quad(face,[x,h,t],[x,h,v],[x,3.105,v+.03],[x,3.105,t-.03]);
      a=u; end=v;
    }
    strip(white,h,a,end,h,-4.5,-4.5);
    for (const z of [-2.64,-3.93]) spot(s*1.14,h,z);
  }
  box(white,0,3.2,1.5,2.44,.05,12);
  for (const [x,z] of [[.98,2.42],[-.83,-.44],[.94,-2.36]]) {
    box(trim,x,2.986,z,.5,.014,.37);
    box('#716e69',x,2.983,z,.43,.01,.29);
    for (let j=-4;j<=4;j++) box('#cfcbbe',x,2.978,z+j*.032,.435,.008,.018);
  }
  b.disc('#ded9ce',0,2.75,2.946,.069,.069,.055,12);
  spot(0,3,-2.16);

  // Shopfront recesses and stone-clad piers, including the thin return above the plinth.
  for (const s of [-1,1]) {
    box('#4b423a',s*3.59,0,1.5,.1,3,12);
    box(white,s*2.83,2.62,1.5,1.6,.38,12);
    box(shadow,s*2.84,.002,1.5,1.64,.09,12);
    box(stone,s*2.84,.092,1.5,1.64,.056,12);
    box(trim,s*2.045,.148,1.5,.05,.034,12);
    box(s<0 ? trim : white,s*2.04,2.56,1.5,.07,.07,12);
    for (let j=0;j<20;j++) spot(s*2.25,2.62,-4.2+j*.6);
    for (const [z,d] of [[-4.5,2.2],[-2.3,1.77],[-.53,1.77],[1.24,2.09],[3.33,2.11],[5.44,2.06]]) {
      pane(s*2.052,.17,z,2.41,d);
      box(trim,s*2.05,.17,z,.036,2.41,.016);
    }
    for (const z of s<0 ? [3.2,.1,-4.17] : [5.12,-2.21,-4.18]) {
      b.floor('#827765',s*2.16,z,.76,.72,.005);
      box('#978367',s*2.2,0,z,.686,3,.565);
      for (let j=0;j<5;j++) box(stone,s*2.2,j*.6,z,.7,.596,.58);
      for (const [y,h] of [[0,.143],[.198,.046]]) box(dark,s*2.2,y,z,.712,h,.592);
    }
  }

  // White zigzag shelf and its low, side-on footwear profiles.
  const hides = ['#242325','#43302d','#1b202a','#302527','#7c4638'];
  function boot(z,y,h,k) {
    const m='fabric:'+hides[k], x=2.27;
    b.disc('#756860',x,z,y,.074,.158,.004,9);
    b.disc('#201b1a',x,z-.063,y+.004,.061,.084,.016,9);
    box('#2c2321',x,y+.004,z+.072,.074,.045,.055);
    b.ball(m,x,y+.05,z-.035,.055,.041,.117,7);
    b.lathe(m,x,z+.048,y,[[.048,.036],[.061,.093],[.05,.122],[.068,h],[.057,h+.007]],8,1.23);
    if (h>.2) b.rod(trim,[x-.052,y+.11,z+.05],[x-.069,y+h,z+.05],.0035,.0035,4);
  }
  box('#d7ba94',2.92,.15,.86,.06,2.45,5.64);
  box('#3c3635',2.875,.78,.85,.042,1.8,5.6);
  box(white,2.055,.15,1.24,.15,2.44,.13);
  for (let k=0;k<3;k++) {
    const y=.22+k*.47;
    box(milk,2.43,y-.067,-.31,.68,.067,2.95);
    box(lamp,2.693,y,-.31,.021,.34,2.95);
    for (let j=0;j<7;j++) boot(-1.54+j*.397,y,k===2 ? .29+j%3*.065 : .15,(j+2*k)%5);
  }
  box(white,2.38,.15,-1.834,.64,2.43,.09);
  sign(2.48,1.98,-1.78,.245,.085,'','MODA','transparent','#231f22',0);
  for (const [x,y,col] of [[2.24,2.17,'#936d35'],[2.43,1.71,'#1b1716'],[2.52,1.39,'#9b7938']]) {
    for (let i=0;i<8;i++) {
      const pt = (n,r) => [x+r*Math.cos(n*Math.PI/8),y+(y<1.5?1:-1)*r*Math.sin(n*Math.PI/8),-1.78];
      b.quad(col,pt(i,.005),pt(i,.1),pt(i+1,.1),pt(i+1,.005));
    }
  }
  for (let j=0;j<6;j++) {
    const y=.22+j*.433;
    box(milk,2.4,y-.069,1.73,.6,.069,.77);
    if (j<5) box(milk,2.4,y,1.73+(j%2?1:-1)*.34,.6,.365,.09);
    if (j>0 && j<5) boot(1.74,y,.238+(j%2)*.07,[0,2,2,0,4][j]);
  }
  for (let j=0;j<3;j++) {
    const y=.22+j*.53;
    box(milk,2.43,y-.065,3.3,.66,.065,2.37);
    box(lamp,2.72,y,3.3,.018,.32,2.37);
    for (let k=0;k<4;k++) boot(2.33+.43*k,y,j===2?.408:.185,k%3);
  }
  b.lathe('fabric:#9f2831',2.26,1.78,.22,[[.066,0],[.09,.025],[.09,.17],[.065,.219],[.004,.22]],12,2.06);
  for (const x of [2.208,2.312]) {
    const p = i => [x,.412+.118*Math.sin(i*Math.PI/10),1.78+.086*Math.cos(i*Math.PI/10)];
    for (let i=0;i<10;i++) b.rod('#5d2526',p(i),p(i+1),.012,.012,6);
  }

  // Oblique glimpses of garments through the other panes.
  for (const [x,z] of [[-2.57,-2.03],[-2.57,1.6],[2.5,-3.24]]) {
    const t=x>0?.16:.29;
    b.rod(trim,[x,1.96,z-t*4.6],[x,1.96,z+t*4.6],.022);
    for (let i=-4;i<=4;i++) {
      const u=z+i*t, cloth='fabric:'+['#332f39','#c15f60','#e2c7af','#61534a','#a7ada9'][(i+5)%5];
      b.rod(trim,[x,1.94,u],[x,1.81,u],.011);
      b.lathe(cloth,x,u,.53,[[.23,.04],[.18,.66],[.235,1.19],[.078,1.3]],8,.3);
      for (const s of [-1,1]) b.rod(cloth,[x+.18*s,1.7,u],[x+.26*s,.98,u],.072,.052,6);
    }
  }

  // Wider bay beyond the last chevron, framed by silver pier returns.
  box('plaster:#b3aaa2',0,0,-7.68,7.8,3.12,.15);
  box('plaster:#dbd9d4',0,3,-6.15,7.8,.22,3.3);
  b.quad(lamp,[-1.95,2.99,-4.7],[1.65,2.99,-4.7],[.53,2.99,-5.52],[-.24,2.99,-5.52]);
  for (const s of [-1,1]) {
    box(white,3.84*s,0,-6.08,.12,3,3.16);
    box(silver,1.96*s,0,-5.63,.65,3,.76);
    box('#56525a',1.96*s,.53,-5.24,.56,1.84,.04);
    box('glow:#f0f8ff',1.96*s,.57,-5.21,.52,1.76,.03);
    box('glow:#f7b19c',1.96*s,.6,-5.19,.51,.29,.02);
    for (const x of [.58,1.42,2.68]) spot(x*s,3,-6.61);
  }
  box('#676262',-.31,0,-7.32,2.84,1.85,.56);
  box('glow:#e8f5fe',-.31,1.86,-7.31,1.52,.33,.57);
  box(trim,-.31,0,-6.74,2.87,.74,.56);
  box('glass:#cde2e4',-.31,.74,-6.74,2.86,.46,.54);
  box(lamp,-.31,1.2,-6.74,2.89,.025,.59);
  for (const x of [-1.4,1.03]) {
    box('#242228',x,1.34,-7.01,.47,1.02,.08);
    for (let j=0;j<4;j++) box(x<0 ? '#debd76' : '#617084',x,1.42+j*.23,-6.958,.4,.12,.028);
  }
}
