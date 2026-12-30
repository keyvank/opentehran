// Iran Mall, G0 south terrace. Official Ab-Nava gallery: https://www.iranmall.com/branch/515
export const section = {
  title: 'Ab-Nava musical fountain — viewing deck',
  fa: 'سکوی تماشای آب‌نوای ایران‌مال',
  photos: [
    'https://panel.iranmall.com/uploads/2026-05-09-00-46-08.jpg',
    'https://panel.iranmall.com/uploads/2026-04-26-03-39-12.jpg',
    'https://panel.iranmall.com/uploads/2026-04-21-02-34-43.jpg'
  ],
  observed: 'Timber platforms with cable rails and twin louvres project over the pool. Branching lamps frame rings of violet jets opposite the staggered gold light strips and recessed balconies.',
  estimated: 'A cropped end of the long pool. Bay dimensions, nozzle spacing, the frozen spray and reflections are approximations. Banner artwork is simplified; lettering is indistinct.',
  camera: [7.75, 1.85, 13.6], target: [0, 3.35, 0]
};

export function draw(b) {
  const steel = 'metal:#b0aaa1', dark = 'metal:#353534', oak = 'wood:#955936';
  const stone = 'stone:#c49c7a', gold = 'glow:#ffcb77', bulb = 'glow:#fff3d4';
  const tau = 2 * Math.PI, { sin, cos } = Math, water = -.32;
  const panel = (key,x,y,z,w,h) => b.quad(key,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  // Glazed slots behind three-bay groups of stone fins.
  b.box('#29343e',-21,0,-24,92,20.8,4);
  for (const x of [-40.75,-10.25,20.25]) {
    for (let j = 0; j < 5; j++) {
      b.box('metal:#627b87',x,4.15*j,-21.65,10,4.13,.25);
      panel('#cdb88c',x,4.15*j+2.9,-21.49,10,.5);
      panel(dark,x,4.15*j+1.9,-21.47,10,.055);
    }
    panel('glass:#699cb4',x,0,-21.43,10,20.75);
    for (let i=-3;i<=3;i++) b.box(dark,x+1.55*i,0,-21.39,.065,20.8,.12);
  }
  for (const cx of [-56,-25.5,5]) for (const k of [-1,0,1]) {
    const x = cx+7*k, sill = k===-1 ? 3.65 : 7.6;
    for (const s of [-1,1]) b.box(stone,x+s*2.72,0,-20.47,1.08,sill,3.3);
    b.box(stone,x,sill,-20.47,6.52,24-sill,3.3);
    for (let j=-2;j<=2;j++) {
      const u=x+j*.98, h=[18.8,13.3,20,12.4,19.55][j+2];
      panel('#7c604b',u,sill,-18.80,.24,23.95-sill);
      panel(gold,u,sill,-18.78,.185,h-sill);
      panel(bulb,u-.035,sill,-18.77,.065,h-sill);
    }
    for (let j=Math.ceil(sill);j<24;j++) panel('#9b765b',x,j,-18.755,6.52,.025);
    if (!k) {
      panel('#253955',x,14.7,-18.71,3.9,9.24);
      panel('fabric:#d6bd94',x,15.38,-18.68,3.7,8.4);
      for (let j=-4;j<=4;j++) panel('#548297',x+j*.37,20+j*.18,-18.65,.33,1+.6*sin(4*j));
    }
    panel('glass:#568197',x,0,-21.1,4.35,sill);
    for (let j=-2;j<=2;j++) b.box(dark,x+j,0,-21,.07,sill,.11);
    b.box(steel,x,2.7,-20.1,4.37,.14,2);
    panel(bulb,x,2.69,-19.09,4,.055);
    if (k!==-1) {
      b.box('metal:#77868b',x,3.6,-19.34,4.36,1.33,1.06);
      for (let i=-3;i<=3;i++) panel(dark,x+i*.59,3.6,-18.795,.04,1.33);
      panel('glass:#99bac3',x,4.93,-18.9,4.36,1);
      b.box(steel,x,5.91,-18.9,4.36,.06,.09);
    }
  }
  // Promenades and clipped shrubs on the building side.
  for (const s of [-1,1]) {
    b.box('tile:#cbbfb0',-21,-.51,s*17.375,s<0?92:70,.51,9.85);
    b.box(oak,-21,-.33,s*11.85,70,.33,1.2);
    b.box(steel,-21,-.035,s*11.23,70,.04,.06);
  }
  b.box(oak,15,-.5,0,2,.5,22.6);
  for (let i=-4;i<=1;i++) {
    const x=9*i;
    b.box('stone:#80634e',x,0,-15.8,6,.58,1.6);
    b.box(gold,x,.32,-14.99,5.9,.065,.03);
    b.floor('#433d2d',x,-15.8,5.8,1.4,.59);
    for (const u of [-2,0,2]) b.ball(u?'#45502e':'#293e25',x+u,u?1.12:1.75,-15.8,.69,u?.65:1.47,.65,6);
  }
  // Steel light trees: forks with luminous end sleeves and rear floodlights.
  function tree(x,z) {
    b.disc(steel,x,z,0,.17,.17,.1,8);
    b.rod(steel,[x,0,z],[x,2.15,z],.086,.072,7);
    for (let i=0;i<3;i++) {
      const a=i*tau/3+.23, p=(r,y,d=0)=>[x+r*cos(a)-d*sin(a),y,z+r*sin(a)+d*cos(a)];
      b.rod(steel,p(0,2.1),p(.55,3.03),.077,.052,6);
      for (const s of [-1,1]) {
        b.rod(steel,p(.55,3),p(.93,3.47,s*.38),.052,.041,5);
        b.rod(bulb,p(.93,3.47,s*.38),p(1.15,3.75,s*.6),.046,.043,6);
      }
      const [u,y,v]=p(.58,2.84);
      b.box(steel,u,y,v,.24,.14,.21);
      b.floor('#494341',u,v,.19,.16,y-.005);
    }
  }
  for (const x of [-47,-39,-31,-23,-15,-7,1,9]) {
    tree(x,-11.57);
    if (x>=-23) tree(x,10.99);
    b.box(oak,x,-.36,10.4,4,.34,1.84);
    b.box(steel,x,-.04,9.48,4.02,.043,.06);
    b.box(steel,x,-.36,9.48,4.02,.03,.06);
    for (let j=0;j<12;j++) b.floor(j%3?oak:'wood:#a76948',x,9.56+j*.15,3.98,.143,0);
    b.box(oak,x,0,10.22,2.45,.64,1.12);
    for (const y of [0,.62]) b.box(steel,x,y,10.22,2.53,.056,1.17);
    for (const s of [-1,1]) {
      b.floor(oak,x+s*.59,10.22,1.12,1.06,.68);
      panel(dark,x+s*.59,.08,10.785,.92,.52);
      for (let j=0;j<10;j++) panel('metal:#776e61',x+s*.59,.1+j*.05,10.8,.88,.029);
    }
  }
  b.box(oak,-21,1.025,11.49,70,.066,.098);
  for (let i=-34;i<=8;i++) {
    b.box(steel,i*1.6,0,11.49,.056,1.03,.076);
    b.box(steel,i*1.6,0,11.49,.145,.03,.13);
  }
  for (let j=1;j<=10;j++) b.rod(dark,[-56,j*.095,11.49],[14,j*.095,11.49],.006,.006,5);
  // Submerged blue lining, shadow under the deck and fractured amber reflections.
  b.box('#145870',-21,-.73,0,70,.28,22.6);
  b.floor('glass:#2b9db3',-21,0,70,22.6,water);
  for (let i=-47;i<=9;i+=8) b.floor('#0a3547',i,10.33,4.23,2,water-.01);
  let seed=515;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  function glint(key,x,z,w,d) {
    const y=water+.006+rand()*.009;
    b.quad(key,[x-w,y,z],[x+w*.15,y,z+d],[x+w,y,z+.03],[x-w*.1,y,z-d]);
  }
  for (let i=0;i<520;i++) {
    const x=rand()*50-37, z=rand()*20-10;
    glint(i%4?'#408895':'#72aeb0',x,z,.09+rand()*.42,.015+rand()*.06);
  }
  for (let i=-5;i<=2;i++) for (let j=0;j<26;j++) {
    const t=rand()*.66;
    glint(j%3?'#bd9b73':'#eec584',i*6*(1-t)+7.75*t+rand()-.5,-11+24*t,.08+rand()*.37,.12);
  }
  // White-hot feet, tapering cores, flaring sheaths and falling ribbons of spray.
  function jet(x,z,h) {
    const tall=h>4, r=.036+h*.015, top=water+h, tint=tall?'glass:#bd94ff':'glass:#edafff';
    b.disc('glow:#ffdbff',x,z,water,.14,.14,.023,6);
    b.rod('glow:#ead6ff',[x,water,z],[x,top-h*.08,z],.042,.009,5);
    b.rod(tint,[x,water,z],[x,top-h*.12,z],r*.33,r,5);
    b.rod(tint,[x,top-h*.12,z],[x,top,z],r,.012,5);
    for (let j=0;j<(tall?8:3);j++) {
      const a=j*2.4+h, f=.46+rand()*.52;
      const p=(u,v,w)=>[x+r*u*cos(a)+w*sin(a),top-h*v,z+r*u*sin(a)-w*cos(a)];
      b.quad(tint,p(0,.01,0),p(.4,.04,r*.41),p(1.3,.19,r*.31),p(1.18,.19,-r*.31));
      b.quad(tint,p(1.18,.19,-r*.31),p(1.3,.19,r*.31),p(2,f,.014),p(2,f,-.014));
      if (tall) b.rod('#d4b8ff',p(2,f,0),p(2.07,f+.023,0),.012,.003,3);
    }
    for (let j=0;j<12;j++) {
      const t=rand()*.36;
      glint(j%3?'#ae90da':'#efe0ff',x+(7.75-x)*t+rand()*.23-.115,z+(13.6-z)*t,.05+rand()*.19,.038);
    }
  }
  jet(0,0,9.9);
  for (const [n,r,h] of [[5,2.32,8.15],[11,4.53,5.85],[25,7.3,2.55],[25,7.6,2.38]]) {
    for (let i=0;i<n;i++) {
      const a=i*tau/n+.12;
      jet(r*cos(a),r*sin(a),h+rand()*.34);
    }
  }
  for (let i=0;i<44;i++) {
    const x=8.5*cos(i*tau/44), z=8.5*sin(i*tau/44);
    b.box(dark,x,water+.115,z,.125,.032,.105);
    for (const s of [-1,1]) b.rod(steel,[x+s*.04,water,z],[x+s*.04,water+.12,z],.012,.012,4);
  }
  for (let i=0;i<55;i++) {
    const x=-12-i*.73, z=3*sin(i*.36);
    b.rod('glow:#d7adff',[x,water,z],[x,1.7+.9*cos(i*.44),z],.073,.022,5);
  }
}
