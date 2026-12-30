// Palladium Mall, Tehran — https://palladiummall.com/sections/supermarket/
export const section = {
  title: 'GB supermarket · blue portal and checkout lanes', fa: 'ورودی آبی و صندوق‌های سوپرمارکت پالادیوم در طبقه جی‌بی',
  photos: [
    'https://palladiummall.com/wp-content/uploads/2023/08/Palladiummall_supermarket_vid4.mp4#t=0.6,7.2', // frames 20–122: entry; 130–210: fruit stands
    'https://palladiummall.com/wp-content/uploads/2023/08/palladium_supermarket_IMG.webp', // checkout still
    'https://palladiummall.com/wp-content/uploads/2024/08/Palladium_supermarket_vid5.mp4#t=0,12', // frames 0, 108, 297: tills and carts
    'https://palladiummall.com/wp-content/uploads/2025/04/Palladiummall_supermarket-_1404_9.webp', // wp-image-9328
    'https://palladiummall.com/wp-content/uploads/2023/06/supermarket_Palladiummall_800.webp' // wp-image-7489
  ],
  observed: 'In the opening seconds of Palladium’s 2023 film a suspended GB sign marks the open shopfront. Light strips and crown badges flank a BISBOX / HANIPERS fascia. A black stone line divides the pink mall paving from the checkout tiles. Beyond the chrome barriers are timber produce bins and an open wooden ceiling grid.',
  estimated: 'Scaled from carts and people. The advertising follows that film, not necessarily the current fit-out. Pier depth, spacing of the tills and gate fittings are estimates. Stock, graphics and small notices are simplified; the aisles beyond the produce stands are shortened.',
  camera: [.48,1.65,6.42], target: [0,1.76,0]
};

export function draw(b,sign) {
  const box=(...a)=>b.box(...a), face=(m,x,y,z,w,h)=>b.quad(m,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  const ink='#161921', coal='metal:#34333a', steel='metal:#c3c6c3', white='#f9f3e5', blue='metal:#102873';
  const ice='glow:#cffaff', light='glow:#ffefcf', oak='wood:#bc7b46', cream='plaster:#f3ecdf', pair=[-1,1];
  const line=(m,a,c,r=.018)=>b.rod(m,a,c,r,r,6);
  const badge=(m,x,y,z,r,n=24)=>b.rod(m,[x,y,z],[x,y,z+.016],r,r,n);
  const label=(x,y,z,w,h,en,fa='')=>sign(x,y,z,w,h,fa,en,'transparent','#f6ffff');
  // The mall's long pink and cream slabs stop at a narrow dark inlay.
  box('stone:#887a72',0,-.12,0,17.92,.115,17.6);
  for(let i=0;i<28;i++) for(let j=0;j<8;j++) {
    const stone=['#eddfcc','#e2c1a8','#efe0d1','#dba78b','#e6c6b1','#e9d8c6'][(i*5+j*3+Math.floor(i*j/3))%6];
    b.floor('stone:'+stone,(i-13.5)*.64,.55+1.1*j,.636,1.096,0);
  }
  b.floor('stone:#2c2524',0,.085,17.92,.17,.002);
  b.floor('stone:#dfd7c6',0,-4.4,17.92,8.8,0);
  for(let i=-22;i<=22;i++) b.floor('#a99f90',i*.4,-4.4,.004,8.8,.001);
  for(let j=1;j<22;j++) b.floor('#a99f90',0,-j*.4,17.92,.004,.002);
  box(cream,0,3.56,4.4,17.92,.17,8.8); box(ink,0,3.56,-4.4,17.92,.17,8.8);
  box(ink,-2.36,3.53,2.77,4.6,.03,.43);
  for(let j=0;j<38;j++) box(coal,-4.6+.12*j,3.47,2.77,.028,.06,.43);
  for(const z of [1.32,-1.27]) {
    if(z<0) box(cream,0,3.21,z,17.92,.35,.72);
    for(let i=-4;i<=4;i++) b.disc(light,i*1.52,z,z<0?3.194:3.544,.086,.086,.018,10);
  }
  b.disc(steel,.67,2.35,3.52,.092,.092,.04); b.ball(ink,.67,3.52,2.35,.067,.077,.067,8);

  // GB directory suspended from three pins. Arrows, basket and ATM are inset pictograms.
  box('metal:#301d29',.48,2.76,3.13,2.76,.49,.088);
  for(const x of [-.47,.85,1.6]) line(steel,[x,3.25,3.13],[x,3.56,3.13],.012);
  box(steel,1.35,2.76,3.177,.012,.49,.012);
  label(1.605,3.006,3.183,.46,.255,'GB'); label(1.5,3.179,3.183,.17,.065,'','طبقه');
  for(const [x,a] of [[-.49,-1],[.21,-1],[.94,1]]) {
    face(ice,x,2.97,3.18,.225,.225); face('#231d2b',x,2.984,3.183,.197,.197);
    face(ice,x+.158*a,3.069,3.18,.076,.025);
    for(const s of pair) line(ice,[x+.2*a,3.082,3.185],[x+.164*a,3.082+s*.036,3.185],.012);
    face(white,x,2.883,3.18,.125,.01); face(white,x,2.913,3.18,.16,.012);
  }
  label(.94,3.084,3.19,.18,.072,'CRM'); label(.21,3.125,3.19,.143,.05,'ATM');
  for(let i=0;i<3;i++) face(white,.21,3.018+.024*i,3.19,.102,.013);
  face(white,-.49,3.053,3.19,.103,.015); face(white,-.49,3.117,3.19,.16,.015);
  for(const s of pair) {
    line(white,[-.49+s*.05,3.06,3.19],[-.49+s*.07,3.12,3.19],.008);
    badge(white,-.49+s*.039,3.03,3.19,.012,6);
  }

  // Cobalt piers, projecting display cases and illuminated crown roundels.
  for(const s of pair) {
    const x=4.58*s;
    box(blue,x,0,-.05,1,3.56,.94); box(ice,x,0,.433,.148,2.7,.032);
    box(blue,x,2.67,.43,1,.89,.06); badge(ice,x,3.102,.473,.384,36); badge('#256fa1',x,3.102,.491,.362,36);
    for(let i=0;i<13;i++) {
      const t=(i-6)*.265;
      badge(ice,x+.29*Math.sin(t),3.1+.29*Math.cos(t),.51,.018,6);
    }
    face(ice,x,2.992,.513,.295,.052);
    for(let j=-2;j<=2;j++) {
      const u=x+j*.06, v=x+j*.095;
      b.quad(ice,[u-.032,3.035,.514],[u+.032,3.035,.514],[v+.01,3.18,.514],[v-.01,3.18,.514]);
      badge(ice,v,3.185,.514,.021,7);
    }
    box(ice,x,1.035,.51,.938,1.02,.16); box(ink,x,1.058,.583,.897,.972,.038);
    for(const y of [1.19,1.62]) {
      box(steel,x,y,.651,.89,.024,.138);
      for(let j=-3;j<=3;j++) {
        box(j%2?'#dddbc9':'#b4d7e3',x+.123*j,y+.024,.652,.117,.141,.113);
        face('#35648a',x+.123*j,y+.081,.711,.11,.027);
      }
    }
    box(s<0?ink:'#ad2429',s*7.02,2.93,0,3.88,.63,.54);
    box(cream,s*8.9,0,-4.4,.12,3.56,8.8);
  }
  box('#101737',0,2.93,-.12,8.16,.63,.79); box(cream,0,2.91,-.12,8.16,.02,.79);
  face('#532453',-2.37,2.93,.28,3.42,.63); badge('#532453',-.66,3.245,.277,.315);
  label(-3.46,3.245,.305,1.02,.285,'BISBOX'); label(3.045,3.188,.305,1.86,.34,'HANIPERS');
  // Sloping relief wrappers with pleated seals, puffed centre and a printed inset.
  for(const s of pair) {
    const X=s*1.44-.49, color=s<0?'metal:#664193':'metal:#038795';
    const p=(u,v,d)=>[X+u-.17*v,3.153+v+.17*u,d];
    for(const k of pair) {
      b.quad(color,p(-.61,.166*k,.54),p(.61,.166*k,.54),p(.61,.218*k,.35),p(-.61,.218*k,.35));
      b.quad(color,p(.61*k,-.166,.54),p(.61*k,.166,.54),p(.74*k,.218,.36),p(.74*k,-.218,.36));
      for(let i=0;i<6;i++) line(color,p(.74*k,-.21+.071*i,.36),p(.809*k,-.223+.075*i,.37),.028);
    }
    b.quad(color,p(-.61,-.166,.54),p(.61,-.166,.54),p(.61,.166,.54),p(-.61,.166,.54));
    b.quad(s<0?'#372455':'#164565',p(-.54,-.125,.544),p(.54,-.125,.544),p(.54,.125,.544),p(-.54,.125,.544));
    if(s<0) label(X,3.15,.55,.72,.166,'BISBOX');
    else for(let j=0;j<4;j++) badge(j%2?light:'#efb857',X-.29+j*.055,3.14+j*.003,.548+.018*j,.13,14);
    for(const k of pair) line(s<0?'#e89c43':'#13b8a5',p(k*.91,.06,.307),p(k*1.02,.11,.307),.024);
  }
  box('#302426',-3.588,.05,.403,.92,2.07,.076); box(steel,-3.588,0,.41,.96,.05,.18);
  for(let i=0;i<6;i++) face(i<2?'#915749':'#e3dbcf',-3.55,1+i*.068,.446,i===5?.28:.65,.013);

  // Paired checkout wings: stainless bagging shelves, belt, scanner, screen and pin pad.
  for(const s of pair) for(const outer of [false,true]) {
    const x=s*(outer?3.34:.79), side=outer?-s:s;
    b.floor('stone:#918475',x,-1.71,.766,2.7,.004);
    box(coal,x,.035,-1.74,.61,.754,2.5); box(ink,x,.74,-1.68,.754,.115,2.72);
    box(steel,x,.855,-1.68,.71,.023,2.675); b.floor('#27272b',x,-2.39,.623,1.205,.881);
    b.floor('#212637',x,-1.52,.367,.321,.883);
    for(const k of pair) box(ink,x+k*.36,.84,-1.68,.032,.066,2.7);
    box(ink,x,.825,-.33,.75,.084,.042); box('#f3e9d7',x,.665,-.295,.415,.213,.019);
    face('#934a41',x,.701,-.28,.347,.045); face('#776b60',x,.79,-.28,.28,.014);
    line(coal,[x,.878,-1.17],[x,1.38,-1.17],.031);
    box(ink,x,1.21,-1.17,.392,.283,.073); face('#264670',x,1.229,-1.13,.358,.242);
    face('#b1d5e0',x,1.371,-1.124,.34,.087);
    for(let j=0;j<4;j++) face('#6392be',x-.04,1.246+j*.026,-1.122,.245,.01);
    box(coal,x+.263*side,.88,-1.18,.08,.15,.068); box(side<0?'#b91f34':white,x+.263*side,1.02,-1.18,.121,.189,.069);
    face(ink,x+.263*side,1.129,-1.14,.093,.065);
    for(let j=0;j<3;j++) face('#535761',x+.263*side,1.046+.025*j,-1.14,.08,.012);
  }
  for(const x of [-4.06,0,4.06]) {
    box(ink,x,.04,-1.74,.835,1.86,.34); box('metal:#9d9c99',x,1.883,-1.73,.886,.357,.51);
    for(let j=0;j<6;j++) face(coal,x,1.886+.03*j,-1.469,.772,.012);
    for(const y of [1.18,1.398,1.616]) {
      box(ice,x,y,-1.485,.785,.02,.165);
      for(let j=-4;j<=4;j++) box([white,'#712e53','#51aca1','#b06438'][(j+4)%4],x+j*.084,y+.02,-1.473,.077,.151,.093);
    }
    if(x===0) {
      b.disc(coal,0,-.875,.01,.215,.215,.04); b.disc(steel,0,-.875,.05,.042,.042,.46);
      b.disc(ink,0,-.875,.51,.221,.221,.066);
    }
  }
  // Portal sensors and the clear one-way leaf.
  for(const s of pair) {
    const x=2.057*s;
    for(const z of [-.12,-.545,-2.6]) {
      b.disc(steel,x,z,0,.069,.069,.036,10); line(steel,[x,.035,z],[x,.97,z],.032);
      if(z>-.6) box(ink,x,0,z,.063,1.49,.067);
    }
    box(ink,x,1.47,-.332,.073,.059,.49);
    for(const h of [.33,.96]) line(steel,[x,h,-.55],[x,h,-2.61],.023);
  }
  box('glass:#c5e1d7',1.61,.565,-.53,.843,.234,.021); line(steel,[1.18,.799,-.53],[2.04,.799,-.53]);
  badge('#b32624',1.61,.682,-.516,.093); face(white,1.61,.664,-.497,.13,.035);
  for(const x of [-3.34,-2.03]) {
    line(steel,[x,2.625,-1.22],[x,3.22,-1.22],.008); box('#352955',x,2.21,-1.22,.463,.429,.073);
    for(const k of pair) line(ice,[x,2.265,-1.17],[x+.06*k,2.326,-1.17],.012);
    face(white,x,2.262,-1.17,.023,.132); face(white,x,2.49,-1.17,.256,.023);
  }
  // Wire trolley at the left opening. The basket narrows and rises towards the front.
  const cart=(x,y,z)=>[x-1.534,y,z+.12];
  const wire=(a,c,r=.006)=>b.rod(steel,cart(...a),cart(...c),r,r,4);
  for(const s of pair) {
    for(const z of [-.328,.324]) {
      line(ink,cart(.19*s,.065,z),cart(.234*s,.065,z),.065);
      wire([.218*s,.065,z],[.218*s,.19,z+.028],.017);
    }
    wire([.22*s,.182,.366],[.22*s,.182,-.341],.02); wire([.22*s,.182,-.33],[.273*s,.968,-.45],.018);
    for(let i=0;i<=12;i++) {
      const t=i/12, x=s*(.255-t*.039), z=-.34+t*.737;
      wire([x,.487+.077*t,z],[x,.883-.035*t,z]);
    }
    for(let j=0;j<=4;j++) {
      const t=j/4;
      wire([s*.255,.487+.396*t,-.34],[s*.216,.564+.284*t,.397],j===4?.013:.006);
      wire([-.216,.564+.284*t,.397],[.216,.564+.284*t,.397]);
      wire([-.255,.487+.396*t,-.34],[.255,.487+.396*t,-.34]);
    }
  }
  for(let i=-4;i<=4;i++) wire([i*.043,.564,.397],[i*.043,.848,.397]);
  line('#c42a46',cart(-.282,.969,-.45),cart(.282,.969,-.45),.02);

  // Suspended oak lattice, tiled piers, produce islands and the distant cooler banks.
  for(let i=-5;i<=5;i++) box(oak,i*1.21,2.977,-5.535,.092,.177,5.83);
  for(let j=0;j<6;j++) box(oak,0,2.968,-3.05-j*1.026,13.88,.18,.099);
  for(const x of [-5.64,-2.47,0,2.47,5.64]) {
    box(coal,x,2.932,-3.05,1.47,.04,.05);
    for(const u of [-.5,0,.5]) {
      b.disc(steel,x+u,-3.05,2.766,.054,.054,.172,8);
      b.disc(light,x+u,-3.05,2.74,.056,.056,.026,8);
    }
  }
  const colors=['#5e3242','#a13d28','#dd8026','#e9bb48','#677f34'];
  for(const x of [-2.47,2.47]) {
    box('tile:#bb9079',x,0,-5.68,.86,3.56,.86); box('#66ab83',x,1.871,-5.68,1.2,.09,1.2);
    b.floor('stone:#938873',x,-5.35,2.36,2.22,.004);
    for(const s of pair) {
      line(ink,[x+s*.91,0,-4.53],[x+s*.91,.33,-4.53],.031);
      line(steel,[x+s*1.245,.18,-4.12],[x+s*1.245,.18,-6.285]);
      line(steel,[x+s*.78,2.15,-4.35],[x+s*.78,3.56,-4.35],.007);
    }
    line(steel,[x-1.245,.18,-4.12],[x+1.245,.18,-4.12]); box(white,x,2.139,-4.35,1.63,.042,.05);
    for(let i=-2;i<=2;i++) {
      box(white,x+.31*i,1.885,-4.35,.233,.267,.014); face('#90ae51',x+.31*i,1.98,-4.337,.222,.066);
    }
    for(let j=0;j<5;j++) box(oak,x,.25+.108*j,-5.32,2.31,.102,2.026);
    box(ink,x,.795,-5.32,2.338,.109,2.045);
    for(let t=0;t<3;t++) {
      const z=-4.357-.26*t, y=.919+.244*t;
      box(coal,x,y-.029,z-.222,2.236,.237,.29);
      for(let i=-4+t;i<=4-t;i++) {
        const u=x+i*.241;
        b.quad(white,[u-.115,y,z],[u+.115,y,z],[u+.115,y+.255,z-.111],[u-.115,y+.255,z-.111]);
        for(const k of pair) for(let j=0;j<2;j++)
          b.lathe(colors[(i+5+(x>0?2:0)+t)%5],u+k*.05,z-.024-.053*j,y+.017+.112*j,[[0,0],[.059,.049],[0,.102]],5,.91);
        face(white,u+.041,y+.206,z-.043,.065,.037);
      }
    }
  }
  box(coal,0,0,-8.71,17.92,3.56,.18);
  for(let j=0;j<6;j++) {
    const y=.18+.322*j;
    box(steel,0,y,-8.38,17.92,.048,.42); box(light,0,y+.045,-8.198,17.92,.019,.04);
    for(let i=0;i<84;i++) {
      const x=(i-41.5)*.21;
      face(colors[(Math.floor(i/4)+3*j)%5],x,y+.063,-8.24,.202,.22);
      face(white,x,y+.127,-8.233,.178,.057);
    }
  }
}
