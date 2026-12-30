export const section = {
  title: 'Main atrium under the diamond skylight', fa: 'آتریوم مرکزی زیر نورگیر لوزی‌شکل',
  photos: [
    'https://www.kouroshmall.com/assets/images/about/A001.jpg',
    'https://www.kouroshmall.com/assets/images/about/S002.jpg',
    'https://www.kouroshmall.com/assets/images/banner/K002.jpg',
    'https://www.kouroshmall.com/assets/images/banner/K003.jpg'
  ],
  observed: 'Crossed white roof ribs over a faceted well. Narrow black stripes run below the glass guards. Stainless drum columns frame the ends; bowed red, orange and yellow panels, inset seats and screens line the upper walks.',
  estimated: 'View from an upper bridge. Heights, glazing pitch and splay estimated from guards and column bays. The rear bridge and counters are compressed, indistinct logos simplified and the lower retail void cut off.',
  camera: [-2.7, 1.65, 11.55], target: [0.45, 0.58, -2.35]
};

export function draw(b, sign) {
  const steel = 'metal:#b9babc', reveal = 'metal:#373136', white = 'stone:#f5f2eb';
  const ivory = 'plaster:#e4ddd0', light = 'glow:#fff1cf', glass = 'glass:#b3d4d7';
  const sides = [-1, 1], pitch = 4.35;
  const box = (...args) => b.box(...args), quad = (...args) => b.quad(...args);
  const beam = (key, a, c, r) => b.rod(key, a, c, r, r, 6);
  const face = (key,x,y,z,w,h) => quad(key,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);

  // S002: the diagonals cross at three nodes along the ridge. Smaller diamonds
  // repeat in the glazing between the full-depth tubular ribs.
  const roof = (x, z, drop = 0) => [x, 7.28 - Math.abs(x) * .39 - drop, z];
  for (const s of sides) {
    const e = s * 7.2;
    box(white, s * 8.95, 3.08, 0, 3.5, 1.14, 30.4);
    box(white, 0, 3.08, s * 13, 14.4, 1.14, 4.4);
    box('metal:#918c82', e, 4.2, 0, .13, .2, 21.6);
    for (let j = 0; j < 3; j++) {
      const z = (j - 1) * 7.2;
      quad('glow:#badcf8', roof(0,z-3.6), roof(e,z-3.6), roof(e,z+3.6), roof(0,z+3.6));
      for (const k of sides) {
        beam('metal:#fff8dc', roof(0,z,.21), roof(e,z+k*3.6,.21), .155);
        for (const x of [0, 3.6]) beam(steel, roof(s*x,z+k*1.8,.08), roof(s*(x+3.6),z-k*1.8,.08), .042);
      }
      beam(white, roof(0,z,.18), roof(e,z,.18), .112);
      quad('glow:#c4e0fa', [e,4.2,z-3.6], [e,4.2,z+3.6], roof(e,z+3.6), roof(e,z-3.6));
    }
    for (const z of [-10.8,10.8]) quad('glow:#d7eaff', [0,4.2,z], [e,4.2,z], roof(e,z), roof(0,z));
    for (let j = -12; j <= 12; j++) beam(steel, roof(0,j*.9,.05), roof(e,j*.9,.05), .033);
    for (let i = 1; i <= 4; i++) beam(steel, roof(e*i/4,-10.8,.05), roof(e*i/4,10.8,.05), .049);
    for (let i = -3; i <= 3; i++) box(steel, i*1.8, 4.2, s*10.8, .075, 3.08-Math.abs(i)*.702, .09);
    box(steel, e, 3.18, 0, .04, .055, 21.6);
  }
  // Shadows of the diagonal ribs across the sunlit upstand.
  for (let z=-9; z<10; z+=3.6)
    quad('stone:#c5bfb6',[7.19,3.24,z],[7.19,3.24,z+.32],[7.19,4.19,z+1.49],[7.19,4.19,z+1.17]);
  beam(white, roof(0,-10.8,.15), roof(0,10.8,.15), .12);

  // Radial sections through the balustrade, polished cap, stripe and soffit.
  function ring(y, w, shoulder) {
    const path = [[-5.3,-10.6], [5.3,-10.6], [w,-shoulder], [w,shoulder],
      [5.3,10.6], [-5.3,10.6], [-w,shoulder], [-w,-shoulder]];
    for (let i = 0; i < path.length; i++) {
      const [x,z] = path[i], [u,v] = path[(i+1)%8];
      const step = (a,c,t,d) => a+(c-a)*t+d*((1-t)*Math.sign(a)+t*Math.sign(c));
      const p = (h,t=0,d=0) => [step(x,u,t,d), y+h, step(z,v,t,d)];
      const out = ([a,c],h) => [10.7*Math.sign(a), y+h, Math.abs(c)>10 ? 15.2*Math.sign(c) : c];
      const slab = (key,h) => quad(key,p(h),p(h,1),out([u,v],h),out([x,z],h));
      const band = (key,lo,hi,d=0) => quad(key,p(lo,0,d),p(lo,1,d),p(hi,1,d),p(hi,0,d));
      slab('tile:#e9dfd0',0); slab(ivory,-1.27);
      band('stone:#e5ded6',-1.27,-.46); band(reveal,-.46,-.325); band(white,-.325,.025);
      quad(white,p(.025),p(.025,1),p(.025,1,.36),p(.025,0,.36));
      band(reveal,.025,.065,.31); band(glass,.065,1.12,.31);
      band('metal:#8aa6a6',1.112,1.13,.31);
      beam(steel,p(.89,0,.4),p(.89,1,.4),.034);
      const n = Math.round(Math.hypot(u-x,v-z)/1.28);
      for (let j = 0; j < n; j++) {
        const t = j/n, r = (j+.5)/n;
        quad('#95a8a5',p(.065,t,.308),p(.065,t+.002,.308),p(1.12,t+.002,.308),p(1.12,t,.308));
        quad('#c1bdb7',p(-1.27,r,-.003),p(-1.27,r+.001,-.003),p(-.46,r+.001,-.003),p(-.46,r,-.003));
        quad(steel,p(.83,r-.004,.31),p(.83,r+.004,.31),p(.89,r+.004,.4),p(.89,r-.004,.4));
      }
    }
  }

  // Three horizontal courses of projecting curved panels interrupted by doors
  // and a seat recess. The dark spaces between rows expose the backing wall.
  function wall(s,y,level) {
    const x = s*10.55, seat = s * [-3,4,0,-5][level];
    box('plaster:#625f5e',x+s*.08,y,0,.16,3.08,30.4);
    box('#280f12',x-s*.03,y,0,.16,.17,30.4);
    box('metal:#ab1a17',x-s*.22,y+2.86,0,.57,.21,30.4);
    box('#665247',x-s*.3,y+.007,0,.69,.012,30.4);
    const colors = ['#b42723','#d43920','#e5551c','#f57919','#ffa51b','#ffb520','#ee7613','#ce351b'];
    const profile = [[.31,.11],[1.13,.245],[1.23,.25],[2.03,.22],[2.14,.2],[2.8,.055]];
    for (let j=-12; j<12; j++) {
      const z = j+.5, bench = Math.abs(z-seat)<1.1, door = j===-9 || j===6;
      if (door) {
        box(reveal,x-s*.026,y,z,.06,2.1,1);
        box('metal:#595655',x-s*.065,y,z,.046,2.05,.89);
        box(steel,x-s*.124,y+.92,z+.32,.1,.047,.16);
      }
      for (let i = bench || door ? 4 : 0; i<6; i+=2) {
        const a = (k,f) => [x-s*profile[k][1],y+profile[k][0],z+f*.466];
        quad(colors[(j+16+level+s*2)&7],a(i,-1),a(i,1),a(i+1,1),a(i+1,-1));
        for (const f of sides) quad('#962619',a(i,f),a(i+1,f),[x,y+profile[i+1][0],z+f*.466],[x,y+profile[i][0],z+f*.466]);
        quad('#802318',a(i,-1),a(i,1),[x,y+profile[i][0],z+.466],[x,y+profile[i][0],z-.466]);
        if (i===0) quad('#bf5130',a(1,-1),a(1,1),[x,y+1.13,z+.466],[x,y+1.13,z-.466]);
      }
    }
    box('#352527',x-s*.35,y+.04,seat,.57,.38,1.97);
    for (const k of sides) {
      box('fabric:#851e22',x-s*.36,y+.42,seat+k*.49,.61,.09,.96);
      box('fabric:#a62c2c',x-s*.13,y+.6,seat+k*.49,.15,.34,.96);
    }
    box(reveal,x-s*.11,y+1.26,seat,.16,.71,1.35);
    box('metal:#384050',x-s*.2,y+1.29,seat,.018,.65,1.28);
  }

  for (let level=0; level<5; level++) {
    const y = -pitch*level;
    ring(y, [7.6,7.3,7.72,7.45,7.18][level], [4.1,3.6,4.7,3.8,5.1][level]);
    for (const s of sides) {
      if (level<4) wall(s,y,level);
      else box('glow:#bdd7df',s*10.62,y,0,.08,3.08,30.4);
      for (const z of [-11.4,11.4]) {
        b.disc(steel,5.21*s,z,y,.39,.39,3.08,16);
        for (const h of [.08,1.41,2.92]) b.disc(reveal,5.21*s,z,y+h,.395,.395,.018,16);
        face('metal:#ebdfd0',5.21*s,y+.025,z-Math.sign(z)*.391,.05,2.99);
      }
      for (let z=-12;z<=12;z+=2) {
        b.floor('#a6a199',s*8.58,z,.24,.24,y+3.074);
        b.floor(light,s*8.58,z,.184,.184,y+3.067);
        if (z%4===0) b.floor('#77726c',s*9.67,z,.39,.34,y+3.068);
      }
      if (level===1 || level===2) for (const x of [3.95*s,5.97*s]) {
        b.disc(reveal,x,-12.43,y,.21,.21,.5,8);
        for (let k=0;k<8;k++) {
          const a=k*Math.PI/4, dx=Math.cos(a)*.37, dz=Math.sin(a)*.37;
          quad(k%2?'#527047':'#364e36',[x,y+.44,-12.43],[x+dx*.5-dz*.3,y+.91,-12.43+dz*.5],
            [x+dx,y+1.18+k%3*.16,-12.43+dz],[x+dx*.5+dz*.3,y+.91,-12.43+dz*.5+.09]);
        }
      }
    }
    // Glazing behind the end bays, counters set back from the rail.
    box(level===2 || level===4?'glow:#e9f4f4':'#665356',0,y,-15.27,21.4,3.09,.15);
    box('#37383d',0,y,15.28,21.4,3.08,.16);
    for (let i=-7;i<=7;i++) {
      face(steel,i*1.45,y,-14.92,.057,3.08);
      face(i%3?'glass:#93b7c2':'metal:#706c68',i*1.45,y,15.13,1.38,3.08);
      if (i%2===0) b.floor(light,i*1.28,-12.6,.18,.18,y+3.063);
    }
    face(glass,0,y+.1,-14.88,20.8,2.1);
    const z = [-13.48,-13.1,-12.13,-13.44,-13.5][level];
    box(['#a6151b','#db800f',reveal,'#492d21','wood:#856042'][level],0,y+2.01,z-.2,9.45,1.07,.4);
    if (level===2) {
      for (let i=-3;i<=3;i++) {
        box('wood:#3f3531',i*1.32,y,-13.2,.085,.73,.11);
        box('wood:#715142',i*1.32,y+.73,-13.2,1.14,.055,.73);
        for (const s of sides) box('#403a30',i*1.32+s*.34,y+.13,-12.64,.42,.8,.07);
      }
    } else if (level===4) {
      box('fabric:#424143',0,y,-13.98,9.5,.41,.76);
      box('fabric:#525052',0,y+.41,-14.25,9.5,.55,.18);
      for (let i=-4;i<=4;i++) box('#393738',i,y+.88,-13.97,.016,.09,.75);
    } else {
      box(level===1?'metal:#a28458':'wood:#574342',0,y,-13.98,9.5,.87,.79);
      box(white,0,y+.87,-13.98,9.65,.09,.9);
      for (let i=-3;i<=3;i++) {
        const x=i*1.26;
        face(i%2?'glow:#ffe5bd':'glow:#fff3dd',x,y+1.15,-14.86,1.15,1.25);
        if (level!==1) for (let j=0;j<4;j++) face(j===0?'#b74428':'#d7ad75',x,y+1.42+j*.14,-14.84,.93-.11*j,.06);
        box(reveal,x,y+.97,-13.9,.37,.31,.16);
      }
    }
  }
  // K002: red neon surround and centre medallion above a bulb-edged marquee.
  for (const s of sides) {
    for (let i=0;i<36;i++) {
      const p = (j,d) => [s*(.95+j*.052+.125*Math.sin(j*1.1)),2.51+.122*Math.cos(j*1.1)+.056*Math.sin(j*.2)+d,-13.45];
      quad('glow:#ff7760',p(i,0),p(i+1,0),p(i+1,.046),p(i,.046));
    }
    beam(light,[s*3.93,2.45-pitch,-13.11],[s*3.93,2.45-pitch,-13.05],.235);
    for (let x=-4.58;x<4.68;x+=.18) face(light,x,2.42+s*.38-pitch,-13.085,.06,.06);
  }
  beam(light,[0,2.46,-13.47],[0,2.46,-13.37],.36);
  beam('glow:#fad162',[0,2.4-pitch,-13.1],[0,2.4-pitch,-13.03],.43);
  sign(1.84,2.41-pitch,-13.07,2.4,.64,'بی بی','','transparent','#fffcc4');
  sign(0,2.44-2*pitch,-12.1,3.9,.82,'نایب','','transparent','#fffefa');
  sign(0,2.44-3*pitch,-13.41,3.6,.61,'','BURGER LAND','transparent','#fff9ec');
  sign(-3.52,2.44-3*pitch,-13.41,1.8,.53,'','PIZZA','transparent','#ffc537');
  sign(0,2.44-4*pitch,-13.47,6,.83,'','FOOD COURT','transparent','#ffdc91');
  for (const s of sides) {
    box('#6e6660',s*10.64,-5*pitch,0,.12,3.08,30.4);
    box('#675648',0,-5*pitch,s*15.14,21.4,3.08,.12);
  }
  box('tile:#c0aea2',0,-5*pitch-.1,0,21.4,.1,30.4);
}
