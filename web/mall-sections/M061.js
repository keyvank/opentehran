export const section = {
  title: 'Bamland B2 gateway and brick stair cheek', fa: 'سردر ورودی B۲ بام‌لند و لبهٔ آجری پله‌ها',
  photos: [
    // Balad poi_photo-2433917 — B2, looking through the passage from below the steps
    'https://cdn.balad.ir/crowd-images/all/original/ead619c602a64db2961bf49d9c74f320-image_pickere9a34118-50cc-4f29-9b38-f33c24e6c3f5.jpg',
    // Balad poi_photo-905806 — detail of the mall's brick coping and rail construction
    'https://cdn.balad.ir/crowd-images/all/original/8c8bc722617343d1a4437a5ed0ee1657-ei_1648552429700.jpg'
  ],
  observed: 'At B2 the red letters sit on horizontal knotted boards below pale screened windows. Brick is visible beside the stone steps, with upright coping bricks and two inset lights. A ribbed shutter, dark piers, HAYK COFFEE window and pink and yellow Coffee To Go tubes frame the passage.',
  estimated: 'No all-brick portal was visible. The view concentrates on the signed B2 entrance. Step rise, passage depth, cropped left return, extent of the brickwork and planting beyond the opening are estimated.',
  camera: [1.82, 1.24, 8.6], target: [.92, 3.08, -.18]
};

export function draw(b, sign) {
  const box = (...args) => b.box(...args), iron = 'metal:#29292c', seam = '#181719', zinc = 'metal:#625f5e';
  const plaster = 'plaster:#e1d5bc', shade = 'plaster:#64342b', glass = 'glass:#92a7a5';
  const boards = ['wood:#803f28','wood:#8b472c','wood:#773926','wood:#914b31'];
  const stone = ['stone:#91887d','stone:#998e80','stone:#a1978b','stone:#958d83'];
  const clay = ['stone:#a5573c','stone:#c37c55','stone:#b66c4e','stone:#995539'];
  // Two stone risers, inset beds and the deeper shadow beneath the bridge.
  box('concrete:#5a534f',0,-.34,-6.31,16,.33,16.18);
  box('concrete:#6f6862',0,-.44,6.36,16,.13,8.4);
  for (let j = -27; j < 14; j++) for (let i = 0; i < 16; i++) {
    const z = .6*j+(j < 0 ? 2.1 : 2.46), dark = z > -5.8 && z < .5;
    const slab = dark ? (j%2 ? 'stone:#605452' : 'stone:#675a54') : stone[(3*i+j+32)%4];
    b.floor(slab,i-7.5,j===-1?1.32:z,.993,j===-1?.236:.595,j<0?0:-.3);
  }
  for (let i=0;i<12;i++) for (let j=0;j<2;j++) {
    const x = -8+(i+.5)*11.6/12, y = -.15*(j+1), z=1.62+.36*j;
    box('stone:#b3a392',x,y,z,.962,.122,.36);
    box(stone[(i+2*j)%4],x,y+.122,z+.012,.964,.028,.38);
  }
  // Right stair cheek: staggered stretchers, end-on edge course, hooded lights.
  box('concrete:#c2a388',5.8,-.3,1.08,4.4,.39,2.14);
  for (let j=0;j<4;j++) for(let i=0;i<20+j%2;i++) {
    const a=Math.max(0,i-.5*(j%2)), c=Math.min(20,i+1-.5*(j%2));
    box(clay[(3*i+j)%4],3.6+.11*(a+c),-.298+.077*j,2.116,(c-a)*.22-.009,.069,.112);
  }
  for (let i=0;i<64;i++) box(clay[(3*i+Math.floor(i/5))%4],3.6+(i+.5)*4.4/64,.01,2.07,.062,.105,.224);
  for (const x of [3.73,3.98]) {
    box('metal:#ded4bd',x,-.217,2.181,.144,.154,.016);
    box(seam,x,-.195,2.191,.11,.095,.009);
    box('glow:#ffdc9b',x,-.117,2.201,.102,.018,.02);
  }
  for (let i=0;i<14;i++) {
    const z=.14*i;
    box(boards[i%4],5.8,.09,z+.07,4.4,.025,.135);
    b.quad(boards[(i+1)%4],[3.14,.005,z],[3.14,.005,z+.135],[3.6,.115,z+.135],[3.6,.115,z]);
  }
  b.quad('wood:#46251a',[3.14,.005,1.956],[3.6,.115,1.956],[3.6,-.15,1.956],[3.14,-.15,1.956]);
  for (const x of [4.75,6.3,7.85]) box(iron,x,.115,2.065,.083,.9,.085);
  box(iron,6.3,1.015,2.065,3.18,.075,.09);
  box(iron,4.75,1.015,1.91,.083,.075,.31);
  // Plinth and recessed slat planter just above the ramp.
  for (const x of [4.84,6.62]) for(const z of [.74,1.23]) box(iron,x,.115,z,.05,.35,.05);
  box(seam,5.73,.236,.98,1.97,.28,.59);
  for(let i=0;i<3;i++) box(boards[(i+2)%4],5.73,.25+i*.084,.98,1.94,.075,.604);
  box(iron,5.73,.503,.98,2,.034,.63);
  for(let i=0;i<23;i++) {
    const x=4.84+.081*i, y=.76+.052*Math.sin(1.7*i), z=.98+.14*Math.cos(i*2.7);
    b.ball(i%3?'#344d26':'#435b2a',x,y,z,.235,.335,.245,6);
    for(let k=0;k<8;k++) {
      const a=i+k*2.4, u=x+.21*Math.cos(a), v=z+.2*Math.sin(a), h=y+.27*Math.sin(a*4);
      b.quad(k%2?'#627c39':'#47652f',[u-.06,h,v],[u,h+.084,v+.057],[u+.075,h+.096,v],[u+.034,h+.014,v-.027]);
    }
  }

  // Rendered side blocks and the black panelled jambs.
  for(const s of [-1,1]) {
    box(plaster,6.6*s,0,-3,2.8,8.29,6);
    for(const x of [5.59,7.16]) box(plaster,s*x,0,.054,x<6?.78:1.68,8.29,.108);
    box(iron,6.6*s,8.29,-3,2.91,.097,6.35);
    box(iron,6.15*s,8.04,.113,.236,.25,.22);
    box(iron,2.8*s,0,-.22,.7,3.2,.56);
    for (let i=0;i<5;i++) box(i%2?iron:'metal:#303032',2.8*s,i*.64,.075,.673,.632,.039);
    box(shade,2.8*s,0,-5.48,.7,3.2,.64);
    box(shade,2.69*s,2.32,-2.83,.48,.88,4.68);
    box(iron,2.445*s,0,-2.83,.065,.06,4.72);
    b.quad(glass,[2.45*s,.06,-5.17],[2.45*s,.06,-.49],[2.45*s,2.32,-.49],[2.45*s,2.32,-5.17]);
    for(let j=0;j<=4;j++) box(iron,s*2.449,0,-.5-1.17*j,.032,2.34,.028);
    box(iron,s*2.44,2.28,-2.83,.077,.055,4.7);
    box(zinc,s*2.395,.78,-2.78,.033,.69,.038);
    for(const h of [.84,1.41]) box(zinc,s*2.417,h,-2.78,.069,.018,.023);
  }
  box('plaster:#a6816a',0,3.19,-2.89,10.4,.19,5.78);
  box(iron,0,2.95,-5.65,10.4,.25,.31);
  for(const z of [-1.24,-3,-4.76]) for(const x of [-1.58,0,1.58]) {
    b.disc(zinc,x,z,3.17,.085,.085,.024,10);
    b.disc('glow:#ffdfa3',x,z,3.161,.057,.057,.006,10);
  }
  for(let j=0;j<10;j++) box(j%2?'metal:#dbd5c6':'metal:#ebe5d5',0,2.76+j*.044,-.066,4.91,.041,.067);
  box(zinc,0,2.74,-.066,4.91,.022,.09);
  // Twelve courses of stained timber, with irregular knots and flush butt joints.
  box('wood:#46251a',0,3.2,-2.9,10.4,1.14,5.8);
  for(let j=0;j<12;j++) for(const [x,w] of [[-3.36,3.68],[0,3.04],[3.36,3.68]]) {
    const y=3.2+j*.095;
    box(boards[(j*3+Math.round(x)+5)%4],x,y,.054,w-.007,.089,.108);
    for (let k=0;k<4;k++) {
      const u=x+.45*w*Math.cos(j*8.15+k*4+x), h=y+.045+.023*Math.sin(u*19);
      b.quad('wood:#ad6844',[u-.038,h,.109],[u,h+.012,.109],[u+.03,h+.016,.109],[u+.008,h-.007,.109]);
    }
  }
  sign(-.012,3.72,.121,2.68,.54,'','Entrance B2','transparent','#250f0e');
  sign(0,3.75,.163,2.68,.54,'','Entrance B2','transparent','#ec423a');
  // Upper window: blind behind the glass, fine glass joints between heavy mullions.
  box(iron,0,4.34,-2.9,10.4,2.68,5.35);
  box(iron,0,4.34,-2.82,10.48,.083,5.99);
  box(iron,0,6.42,-2.87,10.42,.61,5.88);
  box('metal:#39393a',0,7.03,-2.87,10.53,.145,6.17);
  for(const [l,r,n] of [[-5.12,-1.69,3],[-1.69,.55,2],[.55,5.12,3]]) {
    box('fabric:#d3d9ce',(l+r)/2,4.42,-.15,r-l,2,.04);
    box(zinc,(l+r)/2,4.43,-.11,.06,1.99,.052);
    b.quad('glass:#89b5b4',[l,4.42,-.021],[r,4.42,-.021],[r,6.42,-.021],[l,6.42,-.021]);
    for(let i=1;i<n;i++) box(zinc,l+i*(r-l)/n,4.42,-.022,.009,2,.016);
  }
  for(const x of [-5.12,-1.69,.55,5.12]) box(iron,x,4.42,.022,.16,2.61,.192);
  for(const y of [4.42,6.375]) box(zinc,0,y,.006,10.27,.044,.069);

  // Shop returns. The ballinco wing and the take-away tubes are raised off their panels.
  box(shade,-4.175,2.32,-.18,2.05,.87,.36);
  b.quad(glass,[-5.2,.06,-.06],[-3.15,.06,-.06],[-3.15,2.32,-.06],[-5.2,2.32,-.06]);
  for (const x of [-5.16,-4.17,-3.18]) box(iron,x,0,-.05,.054,2.32,.08);
  for (const y of [0,2.26]) box(iron,-4.175,y,-.05,2.05,.062,.1);
  box('plaster:#bfae97',-5.12,0,-2.94,.15,3.2,5.24);
  box('plaster:#836e5d',-4.18,0,-5.48,2.06,3.2,.63);
  sign(-2.405,2.76,-2.99,1.76,.49,'','ballinco','transparent','#ffc151',Math.PI/2);
  for(let j=0;j<4;j++) b.rod('glow:#ffbc46',[-2.401,2.86,-3.36],[-2.401,2.955+j*.04,-3.61-j*.026],.014,.006,5);
  for(const z of [-.04,-5.45]) {
    b.quad(glass,[3.15,.095,z],[5.2,.095,z],[5.2,3.15,z],[3.15,3.15,z]);
    for(const x of [3.18,4.175,5.17]) box(iron,x,.085,z,x===4.175?.013:.055,3.1,.06);
    for(const y of [.055,3.03]) box(iron,4.175,y,z,2.05,.094,.1);
  }
  box('metal:#ed9048',4.175,.15,-.011,1.94,1.024,.018);
  sign(4.17,.74,.018,1.67,.75,'','HAYK','transparent','#151948');
  sign(4.17,.351,.019,.88,.26,'','COFFEE','transparent','#fff4d8');
  for(let i=0;i<3;i++) {
    const z=-1.24-i*1.52, h=1.48-.066*i;
    b.rod(iron,[3.89,h,z],[3.89,3.19,z],.007);
    b.lathe(iron,3.89,z,h,[[.17,0],[.166,.021],[.135,.098],[.062,.164],[.042,.222],[.004,.244]],14);
    b.ball('glow:#ffd089',3.89,h+.01,z,.129,.027,.129,10);
    for(let j=0;j<7;j++) box(zinc,5.1,1.99+j*.134,z,.14,.044,1.46);
  }
  const pink='glow:#ff1686', gold='glow:#ffb82d';
  b.quad('glass:#c3b4ad',[3.75,2.11,.023],[4.56,2.11,.023],[4.56,2.46,.023],[3.75,2.46,.023]);
  const tube=(key, ...xy)=>{
    const p=i=>[3.765+xy[i]*.008,2.44-xy[i+1]*.008,.049];
    for(let i=2;i<xy.length;i+=2) b.rod(key,p(i-2),p(i),.011,.011,5);
  };
  tube(pink,31,5,27,3,21,3,13,7,5,15,2,21,3,26,8,29,17,28,24,25,32,20);
  for(const [u,v] of [[36,24],[63,84],[77,128]]) tube(v===84?gold:pink,u-6,v,u-5,v-5,u,v-10,u+6,v-10,u+7,v-6,u+4,v-1,u,v+2,u-5,v+2,u-6,v);
  for(const u of [45,60]) tube(pink,u,38,u+2,22,u+6,7,u+10,1,u+14,1,u+16,3);
  tube(pink,44,13,74,12);
  for(const u of [71,85]) tube(pink,u,21,u+8,18,u+11,15,u+9,13,u+5,14,u,18,u-2,23,u,26,u+6,25,u+12,21);
  tube(gold,31,54,82,52); tube(gold,55,53,45,91);
  tube(pink,72,111,70,107,65,105,58,106,49,111,42,118,41,125,44,129,50,130,59,127,68,122,64,131,62,148);

  // View out: low rail, branching metal tree and arrow post beyond the threshold.
  box(plaster,2.26,0,-10.8,11.4,.29,.45);
  box(iron,2.26,.29,-10.8,11.46,.06,.49);
  for(let i=0;i<9;i++) box(iron,-3.3+1.39*i,.35,-10.8,.036,.64,.04);
  for(const y of [.54,.72,.95]) box(iron,2.26,y,-10.8,11.2,.036,.04);
  for(const x of [-2.9,2.8]) {
    box(iron,x,0,-11,.061,4.08,.061);
    b.rod(iron,[x,4.08,-11],[x*.75,3,-5.8],.008,.008,4);
  }
  for(const x of [-.8,-.73,-.66]) box('metal:#613e2e',x,0,-11.72,.057,3.57,.18);
  for(let j=0;j<6;j++) {
    const s=j%2?1:-1,y=1.05+j*.34;
    b.rod(iron,[-.73,y,-11.72],[-.73+s*.99,y+.78,-11.72],.055,.029);
    for(let i=0;i<6;i++) {
      const x=-.73+s*(.41+i*.108), h=y+.323+i*.085, d=i%2;
      b.rod(iron,[x,h,-11.72],[x+s*.21*d,h+.25-.21*d,-11.72],.014,.032,5);
      box(iron,x+s*.21*d,h+.235-.21*d,-11.72,.074,.071,.066);
    }
  }
  box(iron,.56,0,-10.22,.074,2.54,.077);
  for(const s of [-1,1]) for(const y of [2.01,2.32]) {
    box(iron,.56+s*.33,y,-10.22,.66,.16,.054);
    b.quad(iron,[.56+s*.66,y,-10.194],[.56+s*.78,y+.075,-10.194],[.56+s*.78,y+.085,-10.194],[.56+s*.66,y+.16,-10.194]);
  }
  for(let i=0;i<15;i++) {
    const x=i-7, h=.82+1.46*(.5+.5*Math.cos(i*4.85));
    b.rod('wood:#50432e',[x,0,-13],[x,h,-13],.06,.027);
    for(let k=0;k<5;k++) b.ball(k%2?'#697943':'#4c6135',x+.3*Math.cos(k*2.4),h+.46*Math.sin(k*2.4),-13+.21*Math.sin(k),.39,.59,.41,6);
  }
}
