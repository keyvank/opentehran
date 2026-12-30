// Lake side: Ashkan Ahmadi, Google Maps via https://www.kojaro.com/food/192334-bamland-restaurants-tehran/
// Tower and roof comparisons: https://www.kojaro.com/attraction/25484-bamland-chitgar/
export const section = {
  title: 'Lake elevation · the two Factory fronts', fa: 'نمای رو به دریاچهٔ چیکن فکتوری و برگر فکتوری',
  photos: [
    'https://api2.kojaro.com/media/2024-9-d6d396de-169a-418f-8415-537bed20f408-67c46118c1067c5ba768dbf0?w=1080&q=75',
    'https://api2.kojaro.com/media/2020-9-216e6be1-0f66-4707-88cd-33e6a1c6ad68-67c46106c1067c5ba766cbe7?w=1080&q=75',
    'https://api2.kojaro.com/media/2023-3-0c2d17a9-dfe3-4639-9af9-d9f97ed12cfb-67c46113c1067c5ba768350a?w=1920&q=75'
  ],
  observed: 'Two narrow cream portals bracket the stacked Chicken Factory and Burger Factory signs. A red oval sits high on the left pier; the illuminated, barred wind tower rises on the right. Rosso steps back under a second tower to the left.',
  estimated: 'Scaled from rail heights. Bay depths, roof setbacks, glazing behind the trees, planting and fittings are approximate. The red oval is reduced to its outline and colour; the study stops at the lake-side garden.',
  camera: [-3.5, 2.15, 21.3], target: [-3.1, 7.15, 0]
};

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  const cream = 'plaster:#e7dfce', reveal = 'concrete:#b1a695', shadow = 'concrete:#686058';
  const steel = 'metal:#292629', bronze = 'metal:#604439', wood = 'wood:#804a2e', light = 'glow:#ffdb91';
  const glass = 'glass:#9dbcb9', tau = 2 * Math.PI;
  const pane = (k,x,y,z,w,h) => b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);

  // Each tower has a deep ribbed face with the ends of the dark cross timbers exposed.
  function tower(x,y,z,w,h) {
    box(cream,x,y,z-w/2-.23,w,h,w-.46);
    box(reveal,x,y,z-.23,w,.54,.46);
    for (let i=0;i<4;i++) {
      const u=x+w*(i-1.5)*.216;
      box(cream,u,y,z-.18,.39,h,.72);
      box(wood,x,y+h*(.29+i*.173),z-.17,w+.82,.11,.21);
      for (const s of [-1,1]) box(wood,x+s*w*.51,y+h*(.29+i*.173),z-w+.16,.32,.11,.17);
      if (i===3) continue;
      const v=u+.108*w;
      pane(shadow,v,y+.54,z-.45,w*.216,h-.54);
      pane(i===1?'glow:#ff9532':'plaster:#cf9557',v,y+.54,z-.44,w*.216,h*(i===1?.54:.26));
      box('glow:#ffb13a',v,y+.54,z-.32,w*.216-.42,.08,.22);
    }
    box(cream,x,y+h,z-w/2,w+.22,.45,w+.56);
    box(steel,x,y+h+.45,z-w/2,w+.32,.076,w+.66);
  }
  box(cream,-.6,0,-6.86,27.6,10.36,3.8);
  box(cream,-19.2,0,-9.6,9.6,8.52,2.4);
  tower(8.78,10.36,-2.16,4.64,6.16);
  tower(-19.55,8.52,-6.35,3.93,5.08);

  // Cut back from the street wall: lit panels, pendant rows and seating behind full-height glass.
  function room(x,w,y,z,h,n,violet=false) {
    box(wood,x,y,z-3.23,w,h,.14);
    box('wood:#b17d50',x,y+h-.16,z-1.53,w,.16,3.32);
    box(steel,x,y+h-.22,z+.14,w,.22,.21);
    box(violet?'glow:#aaa5ff':light,x,y+h-.21,z-.32,w,.05,.09);
    box(steel,x,y,z,w,.12,.19);
    pane(glass,x,y+.08,z,w,h-.24);
    pane(violet?'glow:#604aa4':'plaster:#dd9e5e',x,y+.42,z-3.13,w-.2,h-.84);
    box(violet?'glow:#976fff':light,x,y+h-.69,z-2.95,w,.085,.09);
    if (y>5) for (let j=0;j<12;j++) pane('wood:#9e6132',x,y+h-.93-j*.095,z-2.91,w-.16,.037);
    for (const a of [.91,h-.62]) box(bronze,x,y+a,z-3.03,w,.076,.24);
    for (let i=0;i<=n;i++) {
      const u=x+w*(i/n-.5);
      if (y || Math.abs(u)>1.3) box(steel,u,y,z+.035,.067,h,.125);
      if (i===n) continue;
      box(wood,u,y,z-3.08,.085,h,.13);
      const v=u+w/(2*n), drop=.68+(i%3)*.17;
      box(bronze,v,y+.92,z-3.05,.73,.28+.28*(i%3),.15);
      box(violet?'glow:#a494ff':light,v,y+h-.21,z-1.26,.08,.046,1.52);
      b.rod(steel,[v,y+h-.14,z-1.24],[v,y+h-drop,z-1.24],.014,.014,4);
      b.lathe(bronze,v,z-1.24,y+h-drop,[[.17,0],[.055,.16],[.036,.19]],7);
      b.ball(violet?'glow:#bbc5ff':light,v,y+h-drop-.04,z-1.24,.104,.129,.104,6);
      if (i%2 || h<3.1 || (y===0 && Math.abs(v)<1.9)) continue;
      box(steel,v,y,z-.86,.09,.75,.11);
      box(wood,v,y+.73,z-.86,.9,.072,.6);
      for (const s of [-1,1]) box('wood:#50352d',v+s*.58,y+.035,z-.84,.12,.91,.46);
    }
  }
  // Continuous lower canopy, bronze terrace band and glazed balustrade.
  function front(x,w,z,n,low=false) {
    const level=low?4.7:5.48, top=low?8.52:9.55;
    room(x,w,0,z-1,3.96,n);
    room(x,w,level,z-1.72,top-level,n,low);
    box(steel,x,3.96,z-2.36,w,level-3.96,5.06);
    box(low?cream:'metal:#795841',x,4.06,z+.17,w,level-4.17,.19);
    for (const y of [4.035,level-.12]) box(light,x,y,z+.26,w,.047,.05);
    pane(glass,x,level,z+.05,w,1.05);
    for (const y of [level,level+1.01]) box(steel,x,y,z+.05,w,.065,.09);
    b.quad('fabric:#51463b',[x-w/2,4.01,z+.2],[x+w/2,4.01,z+.2],[x+w/2,3.51,z+1.55],[x-w/2,3.51,z+1.55]);
    box(steel,x,3.4,z+1.55,w,.12,.12);
    for (let i=0;i<=n;i++) {
      const u=x+w*(i/n-.5);
      box(steel,u,level,z+.05,.044,1.03,.046);
      if (i%2 || Math.abs(u)<1) continue;
      box(steel,u,0,z+1.55,.084,3.44,.084);
      b.rod(bronze,[u,3.47,z+1.55],[u,3.99,z+.17],.047,.047,5);
    }
    b.floor(shadow,x,z+.29,w,2.53,.009);
  }
  front(-.4,24,0,16);
  front(-19.2,9.6,-3.1,6,true);
  for (const x of [-1.12,0,1.12]) box(steel,x,0,-.922,.054,2.77,.09);
  box(steel,-.4,2.77,-.922,3,.076,.1);
  for (const s of [-1,1]) {
    box('metal:#c7a880',s*.14,.78,-.77,.042,1.04,.042);
    for (const y of [.83,1.72]) box(bronze,s*.14,y,-.87,.036,.035,.18);
  }
  box('glow:#f0fffa',0,3.376,1.52,2.03,.032,.084);
  box(cream,-23.85,0,-5.45,.3,8.52,5.2);
  box(cream,-13.4,0,-2.36,2,10.51,5.65);
  box(cream,12.4,0,-2.6,1.6,12.27,5.31);
  box(wood,-.4,9.55,-2.62,24,.81,4.84);
  for (const y of [9.56,9.72,9.88,10.04,10.2]) box(bronze,-.4,y,-.18,24,.024,.073);
  box(steel,-.4,10.36,-2.62,24,.074,5.01);
  box(bronze,-9.41,9.15,-.28,5.98,1.43,.53);
  room(-1.3,11.4,10.43,-1.34,2.66,8);
  box(steel,-1.3,13.09,-3.47,12,.21,5.81);
  for (let i=-7;i<5;i++) box(wood,i,12.93,-1.04,.115,.16,1.06);
  for (const s of [-1,1]) {
    const x=s*4.77, top=s===1?12.26:11.92;
    for (const t of [-1,1]) {
      const u=x+t*1.18;
      box(reveal,u,0,-.36,.98,9.66,1.31);
      box(cream,u,0,.4,.98,9.66,.47);
      box(shadow,u,.01,.64,.98,.17,.036);
    }
    box(cream,x,9.66,-.19,3.34,top-9.66,1.65);
    box(steel,x,top,-.19,3.4,.067,1.72);
    box(reveal,x,9.58,-.16,1.4,.08,1.45);
    box(steel,x,5.48,-.41,1.4,.081,.91);
  }

  // Enamel oval, green roundel and the toothed blue badge separating the lower lettering.
  function oval(k,x,y,z,w,h) {
    for (let i=0;i<13;i++) {
      const p=(j,s)=>[x+w*Math.cos(tau*(j+.5)/28),y+s*h*Math.sin(tau*(j+.5)/28),z];
      b.quad(k,p(i,1),p(i+1,1),p(i+1,-1),p(i,-1));
    }
  }
  box(steel,0,9.21,.2,6.2,1.79,.65);
  sign(-.72,10.09,.56,4.54,1.57,'چیکن فکتوری','CHICKEN FACTORY','transparent','#fff9ec');
  oval('glow:#00b278',2.24,10.21,.56,.58,.61);
  oval('glow:#fff7cd',2.24,10.24,.57,.42,.41);
  oval('glow:#069864',2.2,10.16,.58,.25,.16);
  oval('glow:#069864',2.39,10.32,.59,.092,.13);
  box('glow:#08bf85',2.24,9.44,.53,1.1,.33,.13);
  for (const [k,r,z] of [['metal:#802c27',1,.67],['glow:#ffad75',.95,.68],['glow:#da3525',.89,.69],['glow:#ff7454',.79,.7],['glow:#bf2824',.74,.71]])
    oval(k,-4.77,10.84,z,1.44*r,.95*r);
  for (const s of [-1,1]) {
    oval('metal:#801e16',-4.77+s*.78,10.84,.72,.16,.235);
    for (let j=-2;j<3;j++) b.rod('glow:#ff6d46',[-4.77+j*.2-.24,10.84-s*.3,.735],[-4.77+j*.2+.24,10.84+s*.3,.735],.025,.025,4);
  }
  box(steel,0,4.08,.39,6.21,1.33,.27);
  sign(-1.91,4.74,.56,2.17,1.19,'فکتوری','BURGER','transparent','#edfbff');
  sign(1.91,4.74,.56,2.17,1.19,'برگر','FACTORY','transparent','#edfbff');
  for (let i=0;i<16;i++) {
    const p=(j,r)=>[r*Math.cos(tau*(i+j)/16),4.74+r*Math.sin(tau*(i+j)/16),.55];
    b.quad('glow:#cff5ff',p(0,.54),p(.14,.72),p(.53,.72),p(.67,.54));
  }
  oval('glow:#dcf7ff',0,4.74,.565,.59,.59);
  oval('glow:#11bacc',0,4.74,.58,.51,.51);
  for (const y of [4.61,4.73,4.85]) box('glow:#d7fbff',0,y,.594,.54,.046,.017);
  box(wood,-19.2,3.76,-2.48,4.58,1.03,.2);
  sign(-19.2,4.27,-2.36,3.68,.99,'','Rosso','transparent','#fff0ad');

  // Near edge of the planted walk, with breaks for the shop approaches.
  box('tile:#c4b8a4',-4,-.23,1.7,44,.23,26);
  for (const z of [3.3,7.16]) b.floor('stone:#776e67',-4,z,44,.18,.006);
  for (const [x,z,w] of [[-18,5,11],[-7,6,9],[8.6,5.3,12]]) {
    b.floor('stone:#857c6b',x-.15,z+.08,w+.53,1.91,.013);
    box('stone:#917f6d',x,0,z,w,.24,1.5);
    box('stone:#d8cab1',x,.24,z,w+.07,.087,1.55);
    b.floor('#503c2f',x,z,w-.25,1.29,.33);
    for (let i=0;i<w*3;i++) {
      const h=.54+.23*Math.sin(i*3.7+x), v=z+.31*Math.cos(2.84*i);
      b.lathe(['#637d38','#3e5b34','#536f38'][i%3],x-w/2+.18+i/3,v,.33,[[.26,0],[.52,h*.57],[.41,h],[0,h+.21]],6);
    }
    const u=x-.21*w;
    b.rod(wood,[u,.32,z],[u+.25,4.7,z],.142,.052);
    for (let i=0;i<10;i++) {
      const a=i*2.4, v=u+.18+Math.sin(a)*1.12, t=z+.91*Math.cos(a), h=3+i*.255;
      b.rod(wood,[u+.15,h-1.22,z],[v,h,t],.052,.017,5);
      for (let j=0;j<38;j++) {
        const q=j*2.4, r=.98*Math.sqrt(j/38), m=v+r*Math.cos(q), n=t+r*Math.sin(q), l=h+.46*Math.cos(j*7);
        b.quad(['#446333','#789644','#577733'][j%3],[v,h,t],[m-.08,l+.1,n],[m,l+.22,n+.1],[m+.08,l,n]);
      }
    }
  }
}
