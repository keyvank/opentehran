// Balad, Tehran Palladium (3e0tebjkiJDSan): fascia close-up and the two views of bay 304.
export const section = {
  title: 'Unit 304 · illuminated leaf and channel letters',
  fa: 'تابلوی نورانی برگ و حروف برجستهٔ واحد ۳۰۴',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-2526b593e891401e87593ab501200fa1.jpg', // poi_photo-3821510
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-bc75a78b23954832a7d2a8fd824411f4.jpg', // poi_photo-3821517
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-7110ce6c3c144e94aacc54fed47a7cd8.jpg'  // poi_photo-3821499
  ],
  observed: 'A turquoise and white leaf over geometric VERDE lettering, black Persian letters with luminous edges, and blue light on a projecting white case. A smaller reversed mark and ruled Persian menu sit behind slim pendant lights.',
  estimated: 'Sign proportions taken from the oblique close-up. Letter depth, light spill and bay dimensions are estimates. Fine menu lines, greenery and counter stock are abbreviated.',
  camera: [-.94,1.65,2.15], target: [-.13,2.86,0]
};

export function draw(b,sign) {
  const black='#131516', ink='#071121', steel='metal:#a1a7ad', ivory='plaster:#ede5d7';
  const ice='glow:#d7efff', mint='glow:#02e4c8', warm='glow:#fff2ce', rib='stone:#e4dccf';
  const box=(...a)=>b.box(...a);
  const face=(k,x,y,z,w,h)=>b.quad(k,[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]);

  // Orthogonal channel construction. Only exposed edges of a stroke get a lit lip.
  function letters(x,top,w,h,pattern,flat=false) {
    const rows=pattern.split('/'), dx=w/rows[0].length, dy=h/rows.length;
    const lit=(i,j)=>rows[j]?.[i]==='1';
    for(let j=0;j<rows.length;j++) for(let i=0;i<rows[j].length;i++) if(lit(i,j)) {
      const a=x+i*dx, y=top-(j+1)*dy;
      if(flat) { face(warm,a,y,-2.588,dx,dy); continue; }
      const edge=dx<.06 ? .003 : .006, l=lit(i-1,j)?0:edge, r=lit(i+1,j)?0:edge;
      const t=lit(i,j-1)?0:edge, d=lit(i,j+1)?0:edge;
      face('#bfcfe9',a-.012,y-.012,.001,dx+.024,dy+.024);
      face('#98a6bf',a-.016,y-.022,.002,dx,dy);
      box(steel,a+dx/2,y,.04,dx,dy,.074);
      box(ice,a+dx/2,y,.082,dx,dy,.01);
      face(ink,a+l,y+d,.088,dx-l-r,dy-t-d);
    }
  }
  box('metal:#c4c0b6',0,3.064,-.144,2.546,.756,.264);
  box('#e9e9eb',0,3.064,-.006,2.546,.756,.012);
  for(const x of [-1.12,-.36,.41,1.14]) b.disc(black,x,-.024,3.061,.004,.004,.004,8);
  // Rectified layout of the Persian strokes, including the three staggered squares.
  letters(.073,3.58,.235,.24,'111/101/111');
  letters(.38,3.638,.234,.36,'10/01/10');
  letters(.69,3.628,.184,.35,'01/01/01/01/11');
  letters(.985,3.628,.18,.35,'111/101/111/001/001/111');
  b.quad(ice,[1.05,3.278,.089],[1.063,3.278,.089],[1.165,3.383,.089],[1.165,3.398,.089]);

  // Five pairs of clipped blades, a split white spine and the two diagonal cuts in the type.
  function mark(x,top,size,flat=false) {
    const s=size/270, z=flat?-2.588:.091, leaf=flat?'#0c4e3e':mint, light=flat?'#113a30':ice;
    const line=(k,points,dz=0)=>b.quad(k,...points.map(([u,v])=>[x+u*s,top-v*s,z+dz]));
    if(flat) face(warm,x,top-size,z-.002,size,size);
    else {
      face('#c0d5ed',x-.025,top-size-.03,.001,size+.05,size+.03);
      box(steel,x+size/2,top-size,.039,size,size,.078);
      box(ice,x+size/2,top-size,.083,size,size,.01);
      face(ink,x+.006,top-size+.006,.089,size-.012,size-.012);
    }
    for(let i=0;i<5;i++) {
      const a=74+i*29;
      line(leaf,[[53,a],[a,a],[a+22,a+22],[53,a+22]]);
      line(leaf,[[a+10,40],[a+31,40],[a+31,a+11],[a+10,a-10]]);
      if(i>=3) {
        line(light,[[355-a*1.55,a-6],[a,a-6],[a+7,a+2],[347-a*1.55,a+2]],.001);
        line(light,[[a+1,341-a*1.55],[a+11,331-a*1.55],[a+11,a-7],[a+1,a-17]],.001);
      }
    }
    line(light,[[26,243],[54,215],[217,215],[245,243]],.001);
    line(light,[[217,40],[245,12],[245,243],[217,215]],.001);
    line(light,[[129,134],[137,125],[229,216],[218,226]],.002);
    for(const [u,w,p] of [[0,60,'101/101/101/101/111'],[78,40,'11/11/11/10/11'],[135,40,'10/11/10/10/10'],
      [174,40,'01/01/01/11/11'],[231,39,'11/11/11/10/11']])
      letters(x+u*s,top-289*s,w*s,102*s,p,flat);
    line(flat?black:ice,[[0,361],[0,367],[25,391],[32,391]],.003);
  }
  mark(-.988,3.82,.512);

  // Recessed pelmet, ceiling wash, jointed limestone returns and the unit plaque.
  box(ivory,0,3.94,.37,7.2,.12,6.3);
  box('plaster:#afa58f',0,3.29,-1.47,6.58,.65,2.4);
  box(ivory,0,3.24,-1.47,5.3,.05,2.4);
  box(black,0,3.23,-.285,5.3,.012,.02);
  for(let i=0;i<4;i++) b.disc(['#e5e3dd','#dce1e2','#cedfea','#beddf1'][i],-.72,.25,3.939-i*.0015,.8-i*.147,.48-i*.08,.006,32);
  for(const side of [-1,1]) {
    box(rib,side*2.7,0,-1.49,.1,3.29,2.44);
    for(let i=0;i<72;i++) {
      const a=2.65*side, c=a-.011*side, z=-2.7+i*.0335;
      b.quad('#d0c3b0',[a,0,z],[c,0,z+.014],[c,3.24,z+.014],[a,3.24,z]);
      b.quad(rib,[c,0,z+.014],[a,0,z+.0335],[a,3.24,z+.0335],[c,3.24,z+.014]);
    }
    box('#ced1ce',2.97*side,0,-.415,.63,3.94,.46);
    box(black,2.97*side,0,-.415,.65,.185,.48);
    box(steel,2.66*side,.185,-.184,.02,3.11,.025);
  }
  box(black,2.93,3.037,-.169,.23,.184,.038);
  box(steel,2.93,3.045,-.146,.21,.168,.012);
  sign(2.93,3.123,-.138,.19,.143,'','304','#e3dfd8','#16151b');
  // Square front housings, round rear cans and five black pencil pendants.
  for(const x of [-2.26,-1.77,1.77,2.26]) {
    box(steel,x,3.226,-.565,.14,.014,.14);
    box(Math.abs(x)>2?warm:'#a29a85',x,3.223,-.565,.111,.004,.111);
  }
  for(const x of [-1.88,-.63,.63,1.88]) {
    b.disc(steel,x,-1.83,3.225,.101,.101,.016);
    b.disc(warm,x,-1.83,3.222,.087,.087,.005);
  }
  for(const [x,z] of [[-.94,-.39],[0,-.39],[.94,-.39],[-2.2,-2.27],[2.2,-2.27]]) {
    b.disc(black,x,z,3.206,.056,.056,.034);
    b.rod(steel,[x,2.599,z],[x,3.21,z],.0024);
    b.lathe(warm,x,z,2.47,[[.039,0],[.039,.098],[.033,.118],[.02,.13],[.004,.133]],12);
    b.disc(black,x,z,2.21,.035,.035,.26,12);
    b.disc(warm,x,z,2.208,.028,.028,.004,12);
  }
  b.lathe(ivory,0,-1.85,3.182,[[.026,0],[.04,.032],[.068,.04],[.068,.058]],12);
  for(const x of [-2.54,2.54]) {
    b.ball(ivory,x,3.23,-2.49,.072,.062,.072,8);
    b.ball(black,x,3.191,-2.454,.031,.029,.03,8);
  }

  // Green panel grid, pass-through and reverse version of the fascia mark.
  box('#152c23',0,0,-2.75,5.32,3.3,.16);
  for(const x of [-2.61,-1.78,.42,1.41,2.61]) box('#243c31',x,0,-2.647,.035,3.25,.05);
  for(const y of [1.73,2.45]) box('#243c31',0,y,-2.648,5.3,.034,.05);
  box(steel,.915,0,-2.617,.98,2.22,.05);
  face('#141d27',.456,0,-2.589,.918,2.19);
  face('metal:#625f59',.457,1.966,-2.585,.917,.22);
  box('#111310',-.68,1.765,-2.622,2.16,.684,.06);
  mark(-1.731,2.293,.219,true);
  let left=-1.49;
  for(const [label,w,n] of [['نوشیدنی‌ها',.28,5],['سوپ      دیپ',.18,2],['',.19,3],['کاسه سلامت',.28,5],['ساندویچ',.3,6],['سالاد',.65,9]]) {
    if(left> -1.48) face(warm,left,1.782,-2.588,.008,.645);
    const span=n===2 ? .37 : w; // dip and soup share one type strip
    if(label) sign(left+span/2,2.394,-2.586,span-.026,.078,label,'','transparent','#fff8e4');
    face(warm,left+.026,2.348,-2.588,w-.052,.009);
    for(let j=0;j<n;j++) for(let i=0;i<9;i++) {
      const d=(w-.047)/9, h=.009+(j*13+i*5)%7*.002;
      if((j+3*i)%7) face('#f4e9d8',left+.024+i*d,2.299-j*.059,-2.588,d*.84,h);
    }
    left+=w;
  }

  // Fluted counter, twin vent perforations, glass juice case and inset salad pans.
  box(black,0,0,-.715,5.28,.97,.78);
  box(rib,0,.088,-.335,5.28,.837,.04);
  for(let i=0;i<160;i++) box('#efe8dd',-2.624+i*.033,.206,-.313,.018,.718,.013);
  for(const s of [-1,1]) for(let i=0;i<13;i++) for(let j=0;j<12;j++)
    face('#564f49',s*(1.986+i*.04),.19+.029*j,-.304,.008,.008);
  box(steel,1.32,.933,-.718,2.62,.038,.798);
  for(const x of [-1.99,1.32]) {
    const w=x<0?1.28:2.61;
    box('glass:#ccede7',x,.968,-.342,w,.464,.012);
    box(steel,x,1.432,-.342,w,.012,.018);
    for(const sx of [x-w/2,x+w/2]) box('glass:#bad9d4',sx,.969,-.681,.013,.461,.679);
  }
  box(black,-1.996,1.19,-.675,1.27,.014,.623);
  for(let i=0;i<12;i++) for(const y of [.974,1.205]) {
    const x=-2.532+i*.094;
    b.lathe(['#dab562','#a7b052','#87444a'][i%3],x,-.557,y,[[.039,0],[.039,.129],[.022,.158],[.022,.184]],7);
    b.disc(black,x,-.557,y+.183,.022,.022,.018,7);
    face('#fff7e2',x-.03,y+.039,-.516,.06,.073);
  }
  box(black,-.988,.97,-.674,.54,.116,.48);
  box(steel,-.988,1.072,-.674,.072,.21,.074);
  box(black,-.988,1.195,-.659,.47,.302,.065);
  for(let i=0;i<6;i++) for(let j=0;j<2;j++) {
    const x=.768+.33*i,z=-.53-j*.324;
    box(steel,x,.97,z,.32,.022,.311);
    box('#534c3e',x,.99,z,.29,.01,.276);
    b.ball(['#acc259','#d7cc76','#e5e4b7','#6c9145','#e7b874','#b65b35'][(i+j*3)%6],x,1,z,.134,.05,.121,7);
    b.rod(steel,[x,1.03,z],[x+.07,1.136,z-.091],.008);
  }
  for(const x of [.173,.409]) for(let j=0;j<3;j++)
    b.ball('#e8cd93',x+j*.009,1.03+j*.084,-.543,.129,.058,.116,7);
  for(const s of [-1,1]) {
    b.disc(black,s*2.19,-2.17,.04,.245,.245,.72,12);
    for(let j=0;j<9;j++) {
      const a=j*2.4, dx=Math.sin(a)*.37, dz=Math.cos(a)*.34, h=1.39+j*.082;
      const pt=(t,r)=>[s*2.19+t*dx+r*dz,.69+(h-.69)*t+.19*Math.sin(Math.PI*t),-2.17+t*dz-r*dx];
      b.rod('#51613b',pt(0,0),pt(.64,0),.011,.005);
      for(let i=0;i<8;i++) for(const r of [-1,1]) {
        const t=.52+i*.06,k=(1.34-t)*r*.58;
        b.quad(j%2?'#496235':'#25472b',pt(t,0),pt(t+.05,0),pt(t+.08,k),pt(t+.05,k));
      }
    }
  }
  box('stone:#b6ac99',0,-.08,.38,7.2,.076,6.3);
  for(let i=-6;i<6;i++) for(let j=0;j<6;j++)
    b.floor((i+j)%3?'stone:#cebfaa':'stone:#c1b4a1',i*.6+.3,j*.6-.012,.597,.597,0);
}
