// North frontage, Moghaddas Ardabili St. Pedram Amanzadeh's scheme:
// https://aoapedia.ir/مرکز-خرید-پالادیوم/
// https://aoapedia.ir/wp-content/uploads/2018/12/SEC5-palladium.jpg
// https://aoapedia.ir/wp-content/uploads/2018/12/GA_1-palladium.jpg
// https://aoapedia.ir/wp-content/uploads/2018/12/North-Oficial-Plan.jpg
export const section = {
  title: 'Palladium · Curved street elevation', fa: 'نمای منحنی پالادیوم در خیابان مقدس اردبیلی',
  photos: [
    'https://aoapedia.ir/wp-content/uploads/2018/12/Palladium.jpg',
    'https://palladiummall.com/wp-content/uploads/2023/05/Palladiummall_image-aboutW.webp',
    'https://palladiummall.com/wp-content/uploads/2025/05/palladiummall_1404about.webp',
    'https://palladiummall.com/wp-content/uploads/2023/05/Palladiummall-night-mW.webp',
    'https://upload.wikimedia.org/wikipedia/commons/6/65/Palladium_Mall_Outside.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/5/5b/Palladium_Enterence.jpg'
  ],
  observed: 'A pink stone advertising fin and tall glazed bays flank the bowed terrace. Its lit soffit spans the curved THE ONE windows and recessed entry. Above, two dark curtain walls meet in a pleated corner between silver-edged roofs.',
  estimated: 'North elevation only. Floor heights and setbacks scaled from section B1–B1 and floor plans; radii, glass reflections, planting and street width approximate. Displays and the earlier fitness-club poster are abbreviated.',
  camera: [-18.8, 5, 39.8], target: [0, 18.3, -4.5]
};

export function draw(b, sign) {
  const rose='stone:#b68972', honey='stone:#cf9d7c', sill='stone:#896655', trim='metal:#c7c7c1';
  const steel='metal:#666d71', black='metal:#191b24', light='glow:#ffe5a7', jade='glass:#91c8d3';
  const at=([x,z],y)=>[x,y,z], mix=(a,c,t)=>a.map((v,i)=>v+(c[i]-v)*t);
  const line=(a,c)=>t=>mix(a,c,t);
  const bow=(a,p,q,c)=>t=>mix(mix(mix(a,p,t),mix(p,q,t),t),mix(mix(p,q,t),mix(q,c,t),t),t);
  const bays=(path,n,fn)=>{for(let i=0;i<n;i++) fn(path(i/n),path((i+1)/n),i)};
  const wall=(k,a,c,y,h)=>b.quad(k,at(a,y),at(c,y),at(c,y+h),at(a,y+h));
  const deck=(k,a,c,p,q,y)=>b.quad(k,at(a,y),at(c,y),at(q,y),at(p,y));
  const offset=(a,c,d)=>{const dx=c[0]-a[0],dz=c[1]-a[1],t=d/Math.hypot(dx,dz);return p=>[p[0]-dz*t,p[1]+dx*t]};
  function beam(k,a,c,y,h,d) {
    const back=offset(a,c,-d), p=back(a), q=back(c);
    wall(k,a,c,y,h); wall(k,p,a,y,h); wall(k,c,q,y,h); wall(k,q,p,y,h);
    deck(k,a,c,p,q,y+h); deck(k,a,c,p,q,y);
  }
  function label(a,c,t,y,w,h,fa,en,color,lift=.06) {
    const [x,z]=offset(a,c,lift)(mix(a,c,t));
    sign(x,y,z,w,h,fa,en,'transparent',color,Math.atan2(a[1]-c[1],c[0]-a[0]));
  }
  const rail=(k,a,c,y,r)=>b.rod(k,at(a,y),at(c,y),r,r,6);

  // Seven office levels. The fins in the inside corner fold forward below the upper glazing.
  const scoop=bow([-7.6,-7.4],[-5.7,-13.1],[-1,-15.7],[3.6,-16]);
  const drum=bow([3.6,-16],[6.4,-5.8],[14,-3.3],[21.4,-5.8]);
  function office(path,n,top,side) {
    const rows=side===0?12:21, pitch=(top-20.42)/rows;
    const edge=t=>offset(path(t-.001),path(t+.001),side===1?1.1:.28)(path(t));
    bays(path,n,(a,c,i)=>{
      const inset=offset(a,c,-.04), e=edge(i/n), f=edge((i+1)/n);
      const fold=side===-1?i>1:side===1 && i<6;
      const panels=['#343443','#424458','#4e5162','#56586a','#636879'];
      wall(black,inset(a),inset(c),19,top-19);
      for(let j=0;j<rows;j++) {
        const fin=fold && j<11, p=fin?offset(a,c,.73)(a):a;
        const lit=(i*17+Math.floor(j/3)*11+n)%23<2 && j%3!==0;
        const tint=panels[Math.min(4,1+Math.floor(j/8)+(i%5===1?1:0)-(j%3===0?1:0))];
        const y=19+j*pitch, k=lit?(j%3===1?'#ba9867':'glow:#f7d185'):fin?'#232432':tint;
        wall(k,mix(p,c,.018),mix(p,c,.982),y,pitch-.045);
        if(fin) wall('#10131b',a,p,y,pitch);
      }
      wall('glass:#47577a',offset(a,c,.02)(a),offset(a,c,.02)(c),19,top-19.6);
      deck(black,e,f,inset(a),inset(c),top-1.42);
      wall(steel,e,f,top-1.42,.12); wall(trim,e,f,top-1.3,1.3); wall(light,e,f,top,.06);
      deck(trim,e,f,[a[0],-19],[c[0],-19],top);
      if(i===n-1) wall('#545762',c,[c[0],-19],19,top-19);
    });
  }
  office(scoop,13,44,-1); office(drum,18,44,1);
  office(line([-16.6,-9.6],[-9,-7.4]),6,35,0);
  for(const [a,c,y] of [[[-12.5,-8.7],[-7.5,-7.23],44],[[-17,-9.57],[-15.7,-9.2],35],
    [[-10.5,-7.73],[-8.9,-7.27],35],[[17.8,-4.83],[20.1,-5.21],42.6]]) {
    beam(trim,a,c,19.5,y-19.5,3.8);
    for(let v=y-1.34;v>19;v-=1.34) wall(steel,offset(a,c,.012)(a),offset(a,c,.012)(c),v,.021);
    if(y!==42.6) rail(light,a,c,y,.043);
  }
  b.box('#282c36',4,0,-18.3,25,42.6,4.2);
  b.box('#453a36',1,0,-14.5,36,19.85,7);

  // Two levels of bowed retail glazing, with a black waist and lamp-filled displays.
  const shop=bow([-13.7,.1],[-6.3,1.35],[.4,-.8],[1.6,-8]);
  const lobby=line([1.6,-8],[9.7,-4.1]), flank=line([9.7,-4.1],[11.3,.1]);
  for(const [path,n] of [[shop,15],[lobby,7],[flank,4]]) bays(path,n,(a,c,i)=>{
    const back=offset(a,c,-1.45), p=back(a), q=back(c), display=offset(a,c,-1.35);
    const [x,z]=offset(a,c,-.86)(mix(a,c,.5));
    wall(i%3?'#4c3b30':'#302a27',p,q,0,9.4);
    wall(jade,a,c,.45,8.9); wall(sill,a,c,0,.45);
    if(path!==lobby) wall(black,offset(a,c,.02)(a),offset(a,c,.02)(c),4.52,1.08);
    b.rod(steel,at(a,.47),at(a,9.35),.022,.022,5);
    for(const y of [1,5.6]) {
      if(path!==lobby) {
        wall(['#ead8ad','#987455','#8c9582','#ce9e6d'][i%4],display(mix(a,c,.12)),display(mix(a,c,.88)),y+.08,1.4+(i%3)*.51);
        b.box('wood:#9f6738',x,y,z,.91,.44,.55);
      }
      wall(light,display(a),display(c),y+3.19,.1);
      b.box('metal:#c09f72',x,y+2.55,z,.025,.66,.025);
      b.disc(light,x,z,y+2.39,.16,.16,.18,6);
    }
  });
  // Red channel letters on the curve, with the smaller ONE set vertically.
  const red='glow:#ed1024';
  for(const y of [2.4,6.83]) {
    const glyphs=[[0,.92,1.13,.27],[.42,0,.3,.92],[1.33,0,.29,1.19],[2.1,0,.29,1.19],[1.62,.45,.48,.28],
      [2.65,0,.29,1.19],[2.94,0,.69,.27],[2.94,.46,.58,.26],[2.94,.92,.69,.27],
      [3.8,0,.36,.08],[3.8,.29,.36,.08],[3.8,.08,.08,.21],[4.08,.08,.08,.21],[3.8,.43,.36,.08],[3.8,.73,.36,.08],
      [3.8,.87,.36,.08],[3.8,1,.36,.08],[3.8,1.13,.36,.08],[3.8,.95,.08,.18]];
    const loc=t=>{const [x,z]=shop(.32+t*.054); return [x,z+.14]};
    for(const [u,v,w,h] of glyphs) beam(red,loc(u),loc(u+w),y+v,h,.065);
    b.rod(red,at(loc(3.83),y+.5),at(loc(4.13),y+.74),.045,.045,4);
  }
  // Upper shopping gallery, behind the round restaurant bay.
  const upper=bow([-13.75,-.3],[-7.8,-11.2],[6,-13.4],[11.6,-.4]);
  const round=bow([-4,-6.27],[-1.9,-.85],[6.6,1.45],[11.2,-1.32]);
  for(const [path,n,base,top] of [[upper,23,9.35,19.5],[round,13,11.8,14.9]]) bays(path,n,(a,c,i)=>{
    const back=offset(a,c,-.24), p=back(a), q=back(c), lining=offset(a,c,-.08);
    wall(i%4===1?'#687a7b':'#495b60',p,q,base,top-base);
    if(path===upper) {
      for(const y of [13.7,18.48]) wall('#b0c1ba',lining(a),lining(c),y,1);
      wall(i<9?'glow:#fcdba0':'#bda88b',lining(mix(a,c,.2)),lining(mix(a,c,.78)),17.35,.2);
      beam(rose,a,c,19.5,.7,.5);
      if(i>14) b.ball('#345540',p[0],20.42,p[1]-.5,.49,.59,.46,6);
    } else {
      wall('#b3c9c4',lining(a),lining(c),13.55,1.32);
      for(let j=0;j<3;j++) rail(trim,a,c,14.93+j*.19,.067);
    }
    wall(jade,a,c,base,top-base); b.rod(steel,at(a,base),at(a,top),.026,.026,5);
  });
  const brow=bow([-13.75,.28],[-6,2.85],[4.4,2.78],[11.25,.25]);
  bays(brow,24,(a,c,i)=>{
    const p=[a[0],a[1]-.16], q=[c[0],c[1]-.16];
    deck('plaster:#edceb1',p,q,[p[0],-10],[q[0],-10],9.34);
    deck(sill,a,c,[a[0],-10],[c[0],-10],12.09);
    wall(i%3?rose:honey,p,q,9.34,1.22); deck(sill,a,c,p,q,10.56);
    wall(i%4===0?'stone:#b98d75':rose,a,c,10.56,1.53); rail(light,a,c,12.1,.033);
    if(i%3===1) b.ball('#34543a',a[0],12.28,a[1]-.55,.29,.45,.28,6);
  });
  for(let i=0;i<5;i++) {
    const z=.5-1.03*i;
    b.box('#ae8155',3.3,9.292,z,12-1.3*i,.045,.45);
    for(let j=i;j<10;j++) b.disc(light,3.3+(j-4.5-i*.5)*1.17,z,9.257,.16,.16,.037,6);
  }
  label(brow(.085),brow(.367),.5,11.34,6.9,1.46,'مرکز خرید پالادیوم','','#fff2dc',.26);
  function emblem(x,y,z,r) {
    const point=t=>[x+r*Math.cos(t),y+r*Math.sin(t),z];
    for(let j=0;j<20;j++) b.rod(light,point(j*Math.PI/10),point((j+1)*Math.PI/10),.047,.047,5);
    for(const d of [-1,1]) b.rod(light,[x-.64*r,y+(.5*d-.54)*r,z],[x+.64*r,y+(.5*d+.54)*r,z],.069,.069,6);
  }
  emblem(-4.37,11.32,2.25,.49);

  // Recessed portal and the stone-framed glass returns.
  const entry=line([1.86,-7.42],[9.36,-3.81]);
  for(const t of [0,.9]) beam(honey,entry(t),entry(t+.1),.93,4.35,.54);
  beam(honey,entry(0),entry(1),5.28,1.11,.54);
  label(entry(0),entry(1),.43,5.85,4.4,1,'مرکز خرید پالادیوم','PALLADIUM MALL','#fff7cc');
  emblem(7.23,5.85,-4.67,.39);
  label(flank(0),flank(1),.5,7.36,3.74,1.12,'','ZEEEN','#fff8eb');
  wall('glass:#c5d6cf',entry(.1),entry(.9),.93,4.35);
  for(const y of [3.38,3.51,3.64]) beam(trim,entry(.1),entry(.9),y,.091,.25);
  for(let i=1;i<8;i++) b.rod(trim,at(entry(i/8),.9),at(entry(i/8),5.28),.035,.035,6);
  for(const [x,w,h,z] of [[11.7,1.42,21.8,.4],[18.06,1.03,21.8,.4],[23.36,.74,19.8,-.52]]) {
    b.box(rose,x,0,z-2.45,w,h,4.9); b.box(light,x,h,z-.14,w,.05,.22);
    b.box(steel,x,h-.1,z+.13,.53,.12,.43);
  }
  for(const [x,w,h,z] of [[14.94,5.3,20.44,.32],[20.73,4.65,18.83,-.59]]) {
    b.box(rose,x,h,z-2.3,w,1.36,4.6); b.box(black,x,0,z-1.24,w,h,1.3);
    for(let j=0;j<4;j++) for(let i=0;i<13;i++) {
      const u=x-w/2+w*j/4, y=i*h/13;
      wall(i>6?['#789399','#9baeb0','#90a5a9'][(i+j*2)%3]:i===3?black:i%4?'#a18060':'#534336',
        [u+.015,z-.52],[u+w/4-.015,z-.52],y,h/13-.03);
      if(i<6 && i%4===2) b.box(light,u+w/8,y+.23,z-.4,.93,.1,.1);
    }
    wall(jade,[x-w/2,z-.27],[x+w/2,z-.27],0,h);
  }
  sign(14.98,7.21,.16,4.32,1.32,'','ZEEEN','transparent','#fafcff');

  // Angled corner pylon with the inset advertising panels and projecting lamps.
  const ad=line([-20,-6.1],[-14,.63]);
  beam(rose,ad(0),ad(1),0,22.7,1.72);
  rail(light,ad(0),ad(1),22.7,.044);
  for(const [y,h,k] of [[.65,10.5,black],[11.26,9.53,'#42678a']]) {
    const face=offset(ad(0),ad(1),.06);
    wall(k,face(ad(.14)),face(ad(.86)),y,h);
    for(let i=0;i<5;i++) b.rod(steel,at(face(ad(.14+i*.18)),y),at(face(ad(.14+i*.18)),y+h),.026,.026,5);
    for(let i=0;i<4;i++) {
      const p=face(ad(.22+i*.187)); b.rod(steel,at(p,y+h+.28),at(offset(ad(0),ad(1),.68)(p),y+h+.28),.043);
      b.disc(light,...offset(ad(0),ad(1),.68)(p),y+h+.18,.17,.17,.1,7);
    }
  }
  const poster=offset(ad(0),ad(1),.12);
  wall('#b1292c',poster(ad(.22)),poster(ad(.78)),3.2,5.2);
  const paper=offset(ad(0),ad(1),.15);
  wall('#f1e4c2',paper(ad(.246)),paper(ad(.754)),3.48,4.65);
  label(ad(0),ad(1),.5,5.84,4.58,2.1,'','THE ONE','#c42729',.19);
  for(let i=0;i<6;i++) wall(i%2?'#3385ae':'#c3d6e0',poster(ad(.17)),poster(ad(.83)),16+i*.67,.51);
  label(ad(0),ad(1),.5,15,6.25,1,'','PALLADIUM FITNESS CLUB','#ffed95',.18);

  // Curved stair, planting beds, and the two-arm luminaires along the striped curb.
  b.box('tile:#c0afa0',0,-.22,-8.2,65,.22,26);
  b.box('concrete:#56555a',0,-.34,25,90,.18,40);
  for(let i=-28;i<28;i++) {
    b.box(i%2?'#caa760':'#414345',i,-.21,4.92,1,.21,.24);
    b.box(i%2?'#49705e':'#dfdbce',i,-.17,12.8,.99,.22,.38);
    if(i%6===0) b.floor('#ebe5cf',i,9,2.8,.1,-.15);
  }
  for(let i=0;i<6;i++) {
    const edge=bow([.6,2.5-i*.48],[4,2.61-i*.48],[8,1.92-i*.48],[11,.65-i*.48]);
    bays(edge,9,(a,c)=>{
      wall(sill,a,c,i*.155,.155); deck('stone:#e2c6ac',a,c,[a[0],-8.5],[c[0],-8.5],(i+1)*.155);
    });
  }
  for(const x of [4.6,6.4]) {
    const a=[x,.97,2.16],c=[x,1.76,-.44];
    b.rod(trim,a,c,.047);
    for(const p of [a,c]) b.rod(trim,p,[x,p[1]-.88,p[2]],.036);
  }
  b.box(rose,-6.6,0,.37,14,.77,1.6);
  b.floor('#776456',-6.6,1.35,14.1,.42,.009);
  for(let i=0;i<18;i++) b.ball(i%2?'#566c3e':'#375038',-13+i*.76,.94,.66,.52,.36,.48,6);
  for(const x of [-18,-11,-5,.1,10.8,17.4]) {
    b.floor('#665b53',x-.09,4.11,2.57,.82,.008);
    b.box('metal:#302927',x,0,4.12,2.34,.66,.62);
    for(let i=-2;i<3;i++) b.ball(i%2?'#455b32':'#698045',x+i*.41,.75,4.12,.29,.28,.29,6);
    b.rod(steel,[x,0,4.12],[x-.26,3.1,4.12],.084,.055);
    for(const d of [-1,1]) {
      const y=3.35+d*.38;
      b.rod(steel,[x-.21,2.58,4.12],[x+.5*d,y+.12,4.12],.057,.039);
      b.disc(steel,x+.5*d,4.12,y,.24,.21,.12,7); b.disc(light,x+.5*d,4.12,y-.04,.19,.16,.05,7);
    }
  }
}
