export const section = {
  title: 'Night silhouettes — twin lanterns by Gelato Land',
  fa: 'سایه‌روشن شب بام‌لند؛ چراغ‌های دوقلو کنار جلاتو لند',
  photos: [
    // Balad, Bamland: poi_photo-2869644 (sightline), poi_photo-2869643 (lantern and pavilion), poi_photo-2869645 (kiosk).
    'https://cdn.balad.ir/crowd-images/all/original/793bcfc2543441acbe053dd4ccf46bd6-image_pickera9c5155d-056e-48e5-9f24-12367be91575.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/7ca8777654924883b6489393e1198649-image_picker2ba29fde-845d-4727-98fd-4da493bdd6f1.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/1bb84348496144abaa3901ffed0257d5-image_picker1ffb678e-b212-4f42-9f35-6f142b454f09.jpg',
  ],
  observed: 'Paired amber lanterns on scroll arms and stepped hexagonal feet recede along a band of small pavers. Opposite the brick piers and lit billboard, a cold phone lightbox and folded yellow ladder precede a red kiosk with a striped door, crown neon and glowing ice-cream emblem.',
  estimated: 'Lamp spacing and stall depths are scaled from pedestrians and compressed in the distance. The sky is a dark backdrop; paving tints approximate light spill. Walkers, poster art, unreadable neon and distant stalls are simplified silhouettes.',
  camera: [1.38, 1.63, 5.25], target: [1.15, 1.79, 0],
};

export function draw(b, sign) {
  const iron = 'metal:#23212a', rim = 'metal:#755135', coal = '#15141c', cream = '#bcaa99';
  const amber = 'glow:#ffcc74', white = 'glow:#e3f5ff', sides = [-1, 1];
  const box = (...p) => b.box(...p);
  const line = (m, points, r) => points.slice(1).forEach((p,i) => b.rod(m,points[i],p,r,r,4));
  // Open-backed night surround, swept in above the vanishing point.
  for (const s of sides) {
    const x = s*9.2;
    b.quad('#10121e',[x,-.3,6],[x,-.3,-39],[x,12,-39],[x,12,6]);
  }
  b.quad('#121320',[-9.2,-.3,-39],[9.2,-.3,-39],[9.2,4.5,-39],[-9.2,4.5,-39]);
  b.quad('#10121e',[-9.2,4.5,-39],[9.2,4.5,-39],[9.2,12,-12],[-9.2,12,-12]);
  box('#262129',0,-.17,-16.5,18.4,.163,45);
  const pitch = 5.76;
  function paver(x,z,w,d) {
    const pool = (u,v,a,c) => Math.exp(-(((x-u)/a)**2+((z-v)/c)**2));
    const light = pool(0,Math.round(z/pitch)*pitch,2.4,2.4);
    const cool = pool(3.08,.88,1.94,1.95);
    const gold = pool(2.55,-11.2,1.95,2.8) + .58*pool(-5.9,-4,2.8,2.25);
    const base = 54 + 5*Math.sin(91*x+49*z) + Math.max(-28,Math.min(0,z+8)*1.5);
    const tint = [base+63*light+141*cool+162*gold, base+33*light+163*cool+93*gold, base+4*light+205*cool+27*gold];
    b.floor('stone:#'+tint.map(c=>Math.min(255,5*Math.round(c/5)).toString(16).padStart(2,'0')).join(''),x,z,w-.006,d-.005,0);
  }
  for (let j=-108;j<16;j++) {
    const z = .36*j+.18;
    if (j < -45) { for (let k=-4;k<=4;k++) paver(2*k,z,2,.36); continue; }
    for (const s of sides) for (let i=0;i<7;i++) {
      if (s>0 && i<3 && z>-14) for (let k=0;k<3;k++) paver(.92+1.2*i+.4*k,z,.4,.36);
      else paver(s*(1.32+1.2*i),z,1.2,.36);
    }
    if (j < -17 || j >= 10) paver(0,z,1.44,.36);
    else for (let i=-6;i<6;i++) for (let k=-1;k<=1;k++) paver(.12*i+.06,z+.12*k,.12,.12);
  }
  // One casting per standard. The tapered square panes hang from the scrolls, not from below.
  for (let j=0;j<7;j++) {
    const z = -pitch*j, near = j<3;
    b.disc('#30252a',-.17,z,.003,.34,.127,.002,10);
    b.lathe(iron,0,z,0,[[.13,0],[.13,.034],[.105,.045],[.1,.132],[.107,.145],[.091,.18],
      [.095,.2],[.071,.55],[.076,.565],[.059,.61],[.056,.65],[.042,.66]],6);
    b.lathe(iron,0,z,.65,[[.05,0],[.04,2.51],[.058,2.52],[.049,2.55],[.047,2.85],[.065,2.9],[.036,2.94],[0,3.065]],10);
    for (const s of sides) {
      const x = .27*s;
      const path = near ? [[0,3.28],[.08,3.4],[.15,3.47],[.225,3.48],[.27,3.44],[.27,3.365]]
        : [[0,3.3],[.17,3.47],[.27,3.43],[.27,3.36]];
      line(iron,path.map(([u,y])=>[u*s,y,z]),.015);
      if (near) {
        line(rim,[[x,3.37,z],[s*.23,3.325,z],[s*.145,3.33,z],[s*.115,3.39,z],[s*.15,3.406,z]],.008);
        b.rod(rim,[s*.04,2.5,z+.01],[s*.04,3.26,z+.01],.003,.009,4);
      }
      b.lathe(iron,x,z,3.195,[[0,0],[.174,0],[.176,.015],[.064,.087],[.055,.15],[.07,.16],[0,.18]],4);
      b.lathe(amber,x,z,2.96,[[0,0],[.085,0],[.153,.236],[0,.236]],4);
      b.lathe(rim,x,z,2.84,[[0,0],[.022,.038],[.016,.057],[0,.06]],4);
      b.lathe(iron,x,z,2.95,[[.085,0],[.091,.015]],4);
      if (near) for (const [a,c] of [[1,0],[0,1],[-1,0],[0,-1]]) {
        const corner = (r,y) => [x+a*r,y,z+c*r];
        line(iron,[corner(.021,2.88),corner(.065,2.9),corner(.087,2.96),corner(.157,3.2)],.007);
      }
    }
  }

  // Cold end of the walk: recessed LED ceiling, display counter and folded ladder behind glass.
  box(iron,4.66,0,.98,3.26,.105,4.52);
  box('#c9cdd5',4.66,.105,.98,3.15,.025,4.46);
  box(iron,4.52,2.59,.98,3.72,.47,4.89);
  box('#3a4050',6.23,.12,.98,.12,2.47,4.5);
  box('#313342',4.66,.12,-1.23,3.21,2.47,.1);
  for (const z of [-1.22,.04,1.32,3.18]) box(iron,3.07,.105,z,.08,2.49,.072);
  for (const z of [-.64,.52,1.68,2.84]) box(white,4.6,2.556,z,2.64,.035,.43);
  b.quad('glass:#c3d6e5',[3.06,.12,-1.22],[3.06,.12,.04],[3.06,2.59,.04],[3.06,2.59,-1.22]);
  box(iron,3.07,.11,.68,.115,2.49,1.27);
  box(white,3.003,.23,.68,.023,2.22,1.14);
  for (const [z,y,hue] of [[.5,.68,'#b3b0bb'],[.85,.53,'#d0d9df']]) {
    box(hue,2.976,y,z,.025,1.03,.47);
    for (let i=0;i<3;i++) {
      const v=z-.145+.136*i;
      b.rod(iron,[2.962,y+.91,v],[2.942,y+.91,v],.056,.056,12);
      b.rod('#75879a',[2.94,y+.91,v],[2.937,y+.91,v],.026,.026,10);
    }
  }
  box('#353846',4.5,.13,1.16,.93,.82,2.25);
  box(white,4.5,.95,1.16,.96,.115,2.29);
  for (const z of [-1.105,-.711]) {
    b.rod('#edab21',[3.145,.13,z],[3.19,1.45,z],.038,.031,4);
    b.rod(iron,[3.245,.13,z],[3.25,1.24,z],.023,.022,5);
    b.rod('#dea034',[3.155,1.162,z],[3.266,1.162,z],.053,.053,8);
  }
  for (let i=0;i<6;i++) box(i===5?iron:'metal:#c59245',3.16+.008*i,.285+i*.23,-.908,.088,.041,.431);

  // Gelato kiosk: its narrow end faces the approach; the service hatch faces the lamps.
  box(cream,4.14,0,-11.58,2.68,2.16,3.16);
  box('#a61f40',4.14,2.16,-11.58,2.77,.483,3.25);
  box('#ece0c9',4.14,2.115,-11.58,2.79,.059,3.27);
  sign(3.68,2.405,-9.936,1.39,.31,'جلاتو لند','','transparent','#fffdf7');
  b.lathe(white,4.84,-9.92,2.24,[[.27,0],[.363,.2],[0,.2]],12,.16);
  for (let i=0;i<3;i++) b.ball(white,4.84,2.535+i*.108,-9.92,.193-i*.045,.126,.05,8);
  box('#ddd0b6',4.53,.042,-9.983,.84,1.968,.055);
  for (let i=0;i<16;i++) box(i%2?'#a04837':'#72382d',4.53,.165+.11*i,-9.948,.61,.11,.023);
  box(iron,4.293,.976,-9.91,.176,.027,.066);
  box('#541732',3.49,.18,-9.971,1,1.843,.065);
  const neon = (color,path) => line('glow:'+color,path.map(([u,y])=>[3.49+u,y,-9.91]),.018);
  neon('#ffb8da',[[-.34,1.78],[-.34,1.9],[-.19,1.83],[-.12,1.92],[-.05,1.83],[0,1.99],[.12,1.83],[.2,1.92],[.28,1.83],[.37,1.9],[.37,1.78]]);
  neon('#76e6ff',[[-.3,1.67],[.29,1.7],[.19,1.52],[-.28,1.48],[-.2,1.31],[.22,1.35]]);
  neon('#ffbc36',[[.06,1.16],[.27,1.23],[.4,1.11],[.35,.96],[.12,.91],[.22,.84]]);
  neon('#ff42c9',[[-.34,1.17],[-.22,1.13],[-.08,.86],[.32,.73],[.39,.63],[-.34,.73],[-.27,.63],[.31,.53],[.08,.29],[-.27,.47],[.14,.44]]);
  box('#592825',2.78,.79,-11.58,.08,1.33,2.88);
  box(amber,2.723,.99,-11.58,.05,1.08,2.68);
  box('#9e3325',2.68,.81,-11.58,.4,.113,2.95);
  b.quad('fabric:#c22843',[2.785,2.114,-10],[2.785,2.114,-13.16],[2.195,1.85,-13.16],[2.195,1.85,-10]);
  box('#7a172a',2.2,1.785,-11.58,.036,.078,3.16);
  for (const z of [-10.095,-13.065]) {
    box('#961a32',2.726,0,z,.151,2.11,.12);
    for (let i=0;i<11;i++) b.disc(amber,2.645,z,.075+i*.16,.046,.046,.06,6);
  }
  box('stone:#897366',7.29,0,-10.65,3.48,1.17,.35);
  box(iron,7.29,1.17,-10.65,3.52,.05,.38);

  // Opposite: dark cornice and brick cheeks behind the freestanding backlit print.
  for (const x of [-8.59,-3.47]) for (const z of [-4.94,-10.24]) {
    box('brick:#874d36',x,0,z,.81,3.1,.94);
    box('#594038',x,3.1,z,.86,.06,.99);
  }
  box('#27232a',-6.03,2.762,-7.59,5.83,.34,6.14);
  box('#211f27',-6.2,.09,-7.61,4.93,2.68,5.1);
  for (let i=0;i<6;i++) {
    const z=-5.35-i*.88;
    box('wood:#462e2c',-3.49,.12,z,.215,2.65,.17);
    box(amber,-3.55,2.72,z,.116,.048,.12);
  }
  box('stone:#947662',-3.37,0,-7.59,.53,.144,5.28);
  box(iron,-6.04,.5,-4.47,4.21,1.988,.182);
  box('glow:#d7c6a9',-6.04,.574,-4.371,4.054,1.843,.035);
  box('glow:#d39648',-5.406,1.09,-4.344,1.73,1.318,.032);
  for (let i=0;i<16;i++) b.ball(['#b98374','#e5bba4','#765b4a','#d7b791'][i%4],-7+.433*Math.sin(i*2.7),1.04+i*.074,-4.31,.23,.137,.018,6);
  for (let i=0;i<4;i++) box('#8b6954',-5.347,1.48-i*.14,-4.321,1.1-.14*i,.038,.023);
  box('stone:#69534b',-6.045,0,-4.107,5.85,.158,.25);
  for (let i=0;i<=6;i++) box(iron,-8.88+i*.948,.158,-4.094,.045,.926,.051);
  for (const y of [.5,.8,1.076]) box(iron,-6.036,y,-4.094,5.732,.041,.052);

  // Silhouettes against the service lights at the far end of the row.
  box('#383023',2.85,0,-24.3,3.38,2.95,2.56);
  box('glow:#aad7e1',2.85,.91,-23,2.73,1.22,.064);
  box('fabric:#986a40',2.85,2.045,-22.87,3.03,.154,.62);
  for (const [x,z] of [[-.95,-14.5],[-5.68,-17],[-3.61,-22]]) {
    b.rod('#362c2c',[x,0,z],[x,4.5,z],.085,.033);
    for (const s of sides) {
      b.rod('#392f32',[x,2.27,z],[x+s*.82,4.008,z],.05,.021);
      b.ball('#151b20',x+s*.491,4.309+s*.33,z,.982,1.67,.943,8);
    }
  }
  for (const [x,z,s] of [[.831,-6.65,1],[1.592,-6.39,.958],[-1.109,-10,.932],[-1.84,-10.13,.986],[2.12,-14.5,.966]]) {
    const p = (u,y,v=0) => [x+u*s,y*s,z+v*s], coat = x<0?'fabric:#5d443c':'fabric:#191822';
    b.disc('#30222a',x-.09,z+.14,.004,.279,.46,.003,10);
    b.lathe(coat,x,z,0,[[.19,.79*s],[.211,1.288*s],[.24,1.394*s],[.075,1.487*s]],9,.6);
    b.rod('#643f32',p(0,1.42),p(0,1.633),.069,.091);
    b.ball('#382321',x,1.609*s,z,.101,.137,.112,8);
    b.ball('#1c171c',x,1.662*s,z+.022,.108,.103,.119,8);
    if (x<0) b.lathe(x<-1.5?'fabric:#262434':'fabric:#ab8565',x,z,0,[[.281,.34],[.19,.8],[.226,1.25],[.102,1.355]],9,.75);
    for (const a of sides) {
      const step = a*(s>.97?1:-1);
      b.rod('#21202d',p(a*.096,.835),p(a*.093,.47,step*.077),.098,.073);
      b.rod('#252434',p(a*.093,.47,step*.077),p(a*.071,.073,step*.21),.076,.054);
      b.ball('#443939',x+a*.071*s,.046,z+(step*.21-.05)*s,.065,.046,.136,7);
      b.rod(coat,p(a*.19,1.36),p(a*.269,1.102,-step*.069),.074,.069);
      b.rod('#805344',p(a*.269,1.102,-step*.069),p(a*.28,.812,-step*.139),.057,.039);
      b.ball('#744637',...p(a*.28,.785,-step*.139),.044,.076,.045,6);
    }
  }
}
