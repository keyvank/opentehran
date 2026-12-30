// SeeIran, Ali Yahyaei, مجتمع تجاری و اداری بوستان (Punak), images 809 and 814.
// https://seeiran.ir/مجتمع-تجاری-و-اداری-بوستان/
export const section = {
  title: 'Twin escalators beneath the Gilardino sign',
  fa: 'پله‌برقی‌های دوقلو زیر تابلوی جیلاردینو',
  photos: ['https://seeiran.ir/wp-content/uploads/2017/02/809.jpg',
    'https://seeiran.ir/wp-content/uploads/2017/02/814.jpg'],
  observed: 'Two dark flights with bright rail edges rise between galleries. A plum Gilardino board with a white wave spans the opening. The cream fascias have flower reliefs and square grilles; curved dark step edges sweep past a blue bin at the foot.',
  estimated: 'The photographs show the escalator core, not an enclosed stairwell. Rise, tread count, returns behind shoppers and gallery depths are estimated. Window stock and relief patterns are simplified to the photographed colours and shapes.',
  camera: [-2.27, 1.65, 10.43], target: [.32, 2.38, .21]
};

export function draw(b, sign) {
  const chrome = 'metal:#d3d5ce', steel = 'metal:#7c8384', shadow = '#242429';
  const cream = 'plaster:#e3d6c0', light = 'glow:#fff7e2', dark = 'metal:#28282c';
  const strip = (k,x,w,z,y,Z,Y) => b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,Y,Z],[x-w/2,Y,Z]);
  const face = (k,x,z,a,h,Z,A,H) => b.quad(k,[x,a,z],[x,h,z],[x,H,Z],[x,A,Z]);
  const H = 3.8, run = .342, start = 9.5*run;
  b.box('stone:#b9ac9c',0,-.18,1.6,14,.18,21);
  for (let i=-8;i<12;i++) b.floor('#a09687',0,i,14,.008,.001);
  for (let i=-6;i<=6;i++) b.floor('#a09687',i,1.6,.008,21,.0012);
  b.floor('stone:#887f72',0,0,3.36,10.18,.003);
  b.floor('#554e49',0,0,3.12,10.04,.005);
  // Shallow steps to the left-hand passage, splaying out at the landing.
  const edge = (t,j,h) => [-2.09-.33*j-1.85*(1-Math.cos(t*Math.PI/36)),h,3.45+t*.46];
  for (let i=0;i<18;i++) {
    for (let j=0;j<3;j++) {
      const h=.095*(j+1), p=(n,y)=>edge(i+n,j,y);
      b.quad('stone:#635e56',p(0,0),p(1,0),p(1,h),p(0,h));
      b.quad('stone:#b5aea2',p(0,h),p(1,h),edge(i+1,j+1,h),edge(i,j+1,h));
      b.quad(chrome,p(0,h),p(1,h),edge(i+1,j+.06,h+.002),edge(i,j+.06,h+.002));
      if (!i) b.quad('stone:#736c61',p(0,h-.095),p(0,h),[-7,h,3.45],[-7,h-.095,3.45]);
    }
    b.quad('stone:#c8c0b3',edge(i,3,.285),edge(i+1,3,.285),[-7,.285,3.91+i*.46],[-7,.285,3.45+i*.46]);
  }
  // Profile measured from the foot of the belt; the rail flattens before each return.
  const profile = [[4.14,0],[3.54,0],[start,.044],[2.92,.193],[-2.92,H-.193],[-start,H-.044],[-3.54,H],[-4.14,H]];
  for (const c of [-.744,.744]) {
    for (let i=-3;i<21;i++) {
      const z=start-i*run, y=.008+Math.min(19,Math.max(0,i+1))*.2;
      b.box('metal:#333338',c,y-.2,z-run/2,1.056,.2,run-.002);
      for (let j=-10;j<=10;j++) {
        const x=c+j*.049;
        b.floor('metal:#59595a',x,z-run/2,.016,run-.018,y+.001);
        if (i>=0 && i<19 && j%2) b.quad('#222126',[x-.016,y,z],[x+.016,y,z],[x+.016,y-.195,z],[x-.016,y-.195,z]);
      }
      b.floor('metal:#a89c7c',c,z-.009,1.054,.015,y+.002);
    }
    for (const s of [-1,1]) {
      const end=s>0?4.275:-3.933, y=s>0?.011:H+.011;
      b.box(steel,c,y-.055,end+s*.38,1.47,.055,.76);
      for (let j=-18;j<=18;j++) {
        b.floor('#53585b',c+.028*j,end+s*.377,.008,.68,y+.001);
        b.floor('metal:#bea66c',c+.028*j,end,.017,.09,y+.003);
      }
      b.floor(chrome,c,end+s*.738,1.46,.026,y+.002);
    }
    for (let i=1;i<profile.length;i++) {
      const [z,y]=profile[i-1], [Z,Y]=profile[i];
      strip(steel,c,1.46,z,y-.59,Z,Y-.59);
      for (const s of [-1,1]) {
        const x=c+s*.636;
        face('metal:#747779',c+s*.73,z,y-.59,y+.24,Z,Y-.59,Y+.24);
        face(dark,c+s*.529,z,y-.21,y+.24,Z,Y-.21,Y+.24);
        strip(chrome,x,.214,z,y+.24,Z,Y+.24);
        face('glass:#537574',x,z,y+.24,y+.97,Z,Y+.24,Y+.97);
        face(steel,x,z,y+.24,y+.31,Z,Y+.24,Y+.31);
        face(chrome,x,z,y+.902,y+.947,Z,Y+.902,Y+.947);
        b.rod('#17171b',[x,y+.982,z],[x,Y+.982,Z],.049,.049,8);
        face(steel,x+s*.095,z,y-.452,y-.428,Z,Y-.452,Y-.428);
      }
    }
    for (const s of [-1,1]) for (const d of [-1,1]) {
      const x=c+s*.636, z=d*4.14, y=d>0?0:H;
      b.box(steel,x,y-.25,z,.211,.49,.59);
      b.box(dark,x,y+.172,z+d*.29,.134,.078,.026);
      const arc = (i,r) => [x,y+.612+r*Math.cos(i*Math.PI/12),z+d*r*Math.sin(i*Math.PI/12)];
      for (let i=0;i<12;i++) {
        b.rod('#17171b',arc(i,.37),arc(i+1,.37),.049,.049,8);
        b.quad(chrome,arc(i,.337),arc(i+1,.337),arc(i+1,.294),arc(i,.294));
        if (i<5) b.quad('glass:#537574',arc(i,.294),arc(i+1,.294),arc(11-i,.294),arc(12-i,.294));
      }
    }
  }
  // The upper landing joins two narrow shop galleries.
  b.box(cream,0,2.93,-6.41,5.28,.87,4.954);
  b.box('plaster:#c9bba5',0,6.65,-6.41,13.8,.26,4.96);
  for (const s of [-1,1]) {
    const x=2.64*s;
    b.box(cream,s*4.82,2.93,1.55,4.36,.87,20.9);
    b.box('stone:#d2c5ad',s*4.82,H,1.55,4.42,.042,20.9);
    b.box('plaster:#c9bca6',s*4.82,6.65,1.55,4.36,.26,20.9);
    b.rod(steel,[s*1.52,H,-3.93],[s*1.52,4.86,-3.93],.029);
    for (let j=0;j<=5;j++) {
      const y=4+j*.172, r=j===5?.033:.014;
      b.rod(chrome,[x,y,-3.93],[x,y,12],r);
      b.rod(chrome,[x,y,-3.93],[s*1.52,y,-3.93],r);
    }
    for (let j=0;j<15;j++) {
      const z=-3.93+j*1.134;
      b.rod(steel,[x,3.835,z],[x,4.86,z],.029);
      b.disc(chrome,x,z,3.841,.057,.057,.055,8);
      if (j%4===2) {
        b.box(steel,x,3.2,z,.028,.31,.38);
        for (let k=0;k<8;k++) face(shadow,x-s*.016,z-.16,3.22+k*.036,3.236+k*.036,z+.16,3.22+k*.036,3.236+k*.036);
      } else {
        const petal = (k,r=k%2?.157:.246,d=.006) => [x-s*d,3.36+r*Math.cos(k*Math.PI/10),z+r*Math.sin(k*Math.PI/10)];
        for (let k=0;k<20;k++) b.quad('plaster:#d2bea3',petal(k),petal(k+1),petal(k+1,.055,.05),petal(k,.055,.05));
        b.rod(cream,[x,3.36,z],[x-s*.067,3.36,z],.076,.054,7);
      }
      for (const h of [2.93,6.65]) {
        b.box(steel,x+s*.42,h-.025,z,.41,.026,.41);
        b.floor(light,x+s*.42,z,.32,.32,h-.031);
      }
    }
    // Glazed cases beyond the side passages, with different coloured stock.
    for (const h of [0,H]) for (let i=0;i<6;i++) {
      const z=-7.08+3.12*i;
      face('plaster:#e4d6c5',s*6.92,z-1.56,h,h+2.93,z+1.56,h,h+2.93);
      b.box(steel,s*6.12,h,z-1.54,.19,2.92,.082);
      face('glass:#d1e6df',s*6.08,z-1.48,h+.09,h+2.59,z+1.54,h+.09,h+2.59);
      b.box(light,s*6.29,h+2.47,z,.36,.065,2.95);
      b.box(dark,s*6.1,h,z,.21,.115,3.1);
      b.box(steel,s*6.48,h+2.12,z,.045,.045,3.08);
      for (let j=0;j<5;j++) {
        const t=z-1.15+.57*j, k='fabric:'+['#66536e','#c57967','#345379','#dfbb97','#3a383f','#965040','#547a7f'][(3*i+j)%7];
        const p=(w,y,d=0)=>[s*(6.47-d),h+y,t+w], hem=.67+.18*((i+j)%4);
        b.quad(k,p(-.205,hem,.04),p(-.166,2.06),p(.166,2.06),p(.205,hem,.04));
        for (const q of [-1,1]) b.quad(k,p(.21*q,1.54,.06),p(.277*q,1.55),p(.16*q,2.06),p(.12*q,1.99,.015));
        b.quad(steel,p(-.02,2.12),p(.02,2.12),p(.09,2.06),p(-.09,2.06));
      }
    }
  }
  for (const h of [0,H]) {
    b.box('plaster:#786c64',0,h,-8.84,14,2.94,.12);
    for (let i=-5;i<=5;i++) {
      b.box(light,i*1.1,h+2.44,-8.23,1.04,.13,.4);
      b.box(steel,i*1.1-.55,h,-8.04,.055,2.84,.08);
      strip('glass:#b5dce1',i*1.1,1.04,-8.04,h,-8.04,h+2.59);
      for (let j=0;j<3;j++) strip('fabric:'+['#395683','#9e586b','#e2c6af','#352e38'][(i+6+j)%4],i*1.1+.31*(j-1),.28,-8.36,h+.75+.11*j,-8.41,h+2.08);
    }
  }
  b.disc('#655d54',-1.84,4.25,.004,.32,.3,.004);
  b.lathe('metal:#222e73',-1.84,4.25,.008,[[.2,0],[.236,.61],[.255,.64],[.25,.74],[.18,.8],[0,.8]]);
  b.box(shadow,-1.84,.55,4.474,.236,.103,.025);
  // Overhead steel lattice and the two offset lines of the photographed lightbox.
  b.box('metal:#535553',0,8.35,1.55,14,.2,20.9);
  for (let i=-4;i<=4;i++) {
    const z=2.1*i;
    b.rod(dark,[-3,7.23,z],[3,7.23,z],.058);
    for (let j=-3;j<3;j++) b.rod(dark,[j,7.23+(j%2===0?1.12:0),z],[j+1,7.23+(j%2===0?0:1.12),z],.052);
  }
  for (const x of [-2,2]) b.rod(steel,[x,6.65,-.65],[x,8.35,-.65],.023);
  b.box(dark,0,5.33,-.67,5.38,1.66,.19);
  b.box('metal:#672d50',0,5.375,-.565,5.29,1.57,.038);
  for (let i=0;i<36;i++) {
    const wave=(j,d)=>[(j-18)*.146,6.16-.414*Math.sin((j-18)*.119)+d,-.539];
    b.quad('glow:#fff2ff',wave(i,0),wave(i+1,0),wave(i+1,.056),wave(i,.056));
  }
  sign(-1.12,5.85,-.526,2.81,.51,'','GILARDINO','transparent','#fff8ff');
  sign(1.13,6.49,-.526,2.76,.61,'جیلاردینو','','transparent','#fff8ff');
}
