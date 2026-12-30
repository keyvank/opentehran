export const venue = {
  name: 'Tour Café', fa: 'کافه تور',
  photos: ['https://balad.ir/p/P77i8jbMCSndzt/gallery'], // poi_photo-1031339
  observed: 'Balad کافه تور, 19 Razi St, Enghelab, Tehran (15 m from pin; Cafe_toure). Street glass with a dark border, cup graphic and coach lights beside a parchment London clock-tower mural with a scarlet tree. Dark striped table with five tiers of Hype cans, sky-blue balloons, Esteghlal foil balloon and football party cone.',
  estimated: 'Single 2022 celebration view. Table scaled from cans, window at left taken as street front. Lamp supports and reflections, continuation of mural, legs, shell, door and room extent inferred. Foil balloon tethered in place of its holder. Party dressing is temporary; exterior not shown.',
  width: 3.96, depth: 3.6, entry: .97,
  eye: [.435, -1.4, -.18], aim: [-1.84, -.88],
  solids: [[0,-3.53,1.98,.07],[-1.91,-1.73,.07,1.73],[1.91,-1.73,.07,1.73],
    [-.76,-.07,1.08,.07],[1.73,-.07,.11,.07],[-.72,-1.01,.51,.74],[-1.56,-.34,.16,.16]]
};

const { cos, sin, PI } = Math, tau = 2*PI;
const variation = i => { const f = sin(i*87.354+3.46)*4759.36; return f-Math.floor(f); };
const iron = 'metal:#211e20', ink = '#34232a', brass = 'metal:#ae9056', pearl = '#faf3d8';
const royal = '#102699', sky = '#51bfff', gold = 'glow:#ffe452';

// Flat art on planes facing right: u increases into the room; the last coordinate
// separates overlapping layers of paint, foil printing and trim.
function pen(b, point) {
  function line(c,x,y,u,v,r,k,s=r) {
    const t = Math.atan2(v-y,u-x), a = -sin(t), d = cos(t);
    b.quad(c,point(x+a*r,y+d*r,k),point(u+a*s,v+d*s,k),point(u-a*s,v-d*s,k),point(x-a*r,y-d*r,k));
  }
  function ring(c,x,y,r,w,k,n=24,h=1) {
    const p = (i,l) => point(x+l*cos(i*tau/n),y+l*h*sin(i*tau/n),k);
    for (let i=0;i<n;i++) b.quad(c,p(i,r),p(i+1,r),p(i+1,r-w),p(i,r-w));
  }
  return {line,ring};
}

function london(b) {
  const {line,ring} = pen(b,(u,y,k)=>[-1.84+.00065*k,y,-u]);
  const wash = '#b79266', paper = '#ebd4a0', shade = '#68473d';
  // Dry-brushed horizontal clouds and layered banks of trees below the clock.
  for (let i=0;i<315;i++) {
    const x = .38+variation(i)*2.73, y = 1.08+.208*(i%7)+.16*variation(i+21)+.063*sin(5*x+i%7);
    line([paper,'#caa373',wash,'#d7b884'][i%4],x,y,x+.31*variation(i+12),y+.062*variation(i+2)-.018,.002+.013*variation(i+16),1+i%4,.001);
  }
  // Sketched Gothic stages: two elevations, canted string courses and lancets.
  const left = y => 1.46+.085*(y-1), face = y => 1.77+.023*(y-1);
  for (const [a,d,col] of [[left,face,'#cbb088'],[face,y=>1.90-.008*y,'#967056']]) {
    const at = (u,y) => a(y)+(d(y)-a(y))*u;
    for (const [y,h] of [[.77,.28],[1.05,.17],[1.22,.19],[1.41,.2],[1.61,.21],[1.82,.26],[2.08,.105]]) {
      line(col,at(.5,y),y,at(.5,y+h),y+h,(d(y)-a(y))/2,5,(d(y+h)-a(y+h))/2);
      line(ink,a(y)-.012,y,d(y)+.012,y,.011,6);
      line(paper,a(y),y+.013,d(y),y+.013,.003,7);
      line(shade,a(y),y+.022,d(y),y+.022,.003,7);
      const n = y===1.82 ? 1 : a===left ? 7 : 4;
      for (let i=0;i<=n;i++) {
        line(i%2 ? shade : ink,at(i/n,y+.02),y+.019,at(i/n,y+h),y+h,.004,8,.007);
        if (n<2 || i===n) continue;
        const mid = at((i+.5)/n,y+h), w = (d(y)-a(y))*.4/n;
        line(shade,mid,y+h-.019,mid,y+h-.054-.024*variation(i+y),w,9,.002);
        line(paper,at((i+.18)/n,y+.03),y+.03,at((i+.18)/n,y+h),y+h-.026,.002,10,.001);
      }
    }
    const r = (d(1.95)-a(1.95))*.46, x = at(.5,1.95);
    ring(paper,x,1.95,r,r,9,32,.114/r);
    ring(ink,x,1.95,r,.006,10,32,.114/r);
    for (let i=0;i<12;i++) {
      const t = i*PI/6;
      line(shade,x+r*.9*cos(t),1.95+.104*sin(t),x+r*.71*cos(t),1.95+.079*sin(t),.003,11);
    }
    for (const t of [-1.95,-1.35]) line(ink,x,1.96,x+r*.71*cos(t),1.95+.079*sin(t),.006,12,.002);
  }
  for (const u of [1.565,1.796,1.883]) line(ink,u,2.13,u,2.32,.014,9,.001);
  line(shade,1.726,2.18,1.753,2.41,.173,6,.067);
  for (let i=-3;i<=3;i++) line(ink,1.726+.052*i,2.18,1.753+.021*i,2.41,.005,7);
  line(ink,1.67,2.41,1.843,2.41,.014,8);
  line(ink,1.752,2.4,1.76,2.64,.064,9,.001);
  line('#785946',1.8,.12,1.8,.85,1.66,10);
  line(paper,.14,.76,3.456,.76,.045,11);
  // Ragged, drooping vermilion canopy framing the lights.
  const red = ['#77201c','#ac261c','#cb301d','#e85a38','#99211c','#e24421'];
  const grove = ['#715041','#483538','#a68063','#bea384',paper,'#8e6e55'];
  const fringe = x => 1.08+.78*x+.096*sin(16*x)-.09*cos(22*x);
  for (let i=0;i<160;i++) {
    const x = .18+variation(i)*.97, y = fringe(x)+.06+variation(i+31)*.31;
    line(red[i%3],x,y,.2+(x-.18)*1.08,2.69,.003,12+i%3,.06);
  }
  for (let i=0;i<15;i++) {
    const x = .21+.044*i, y = 1.99+.47*variation(i);
    line('#581f1c',.19,2.67,x,y,.025,15,.005);
    line('#581f1c',x,y,x+.11,y+.08-.33*variation(i+5),.01,15,.002);
  }
  for (let i=0;i<3250;i++) {
    const leaf = i<1610, x = .195+variation(i)*(leaf?1.08:3.2);
    const base = leaf ? fringe(x)-.105 : .78;
    const y = base+variation(i+23)*(leaf ? 2.565-base : .38+.115*sin(x*6)+.045*sin(16*x));
    const r = .005+.024*variation(3*i), d = (leaf ? .121 : .075)*variation(i+7);
    line((leaf?red:grove)[i%6],x,y,x+.051*variation(i+76)-.025,y+d,r*.23,(leaf?22:16)+i%6,r);
  }
}

function lamps(b) {
  const x = -1.56, z = -.34, rim = 'metal:#433835';
  b.lathe(iron,x,z,0,[[.15,0],[.15,.036],[.075,.068],[.059,.22],[.021,.285],[.021,1.93]],10);
  for (const [u,v,h] of [[x,z,1.96],[-1.39,-.27,1.76],[-1.729,-.49,1.76]]) {
    if (u!==x) {
      b.rod(iron,[x,1.43,z],[u,1.535,v],.018);
      b.rod(iron,[u,1.53,v],[u,1.63,v],.016);
    }
    b.lathe(iron,u,v,h,[[.02,-.16],[.056,-.118],[.056,-.1],[.046,-.093]],6);
    b.lathe('glow:#fff9de',u,v,h,[[.046,-.1],[.085,.087]],6);
    for (let i=0;i<6;i++) {
      const p = (r,y)=>[u+r*cos(i*PI/3),h+y,v+r*sin(i*PI/3)];
      b.rod(rim,p(.046,-.098),p(.085,.087),.004,.005,4);
    }
    b.lathe(iron,u,v,h,[[.083,.084],[.1,.089],[.097,.104],[.076,.12],[.054,.151],[.014,.167],[.017,.19],[.001,.219]],6);
    b.lathe(rim,u,v,h,[[.1,.094],[.1,.099]],6);
  }
}

// Shrink-wrapped six-packs. On the front rank, bend the print round each tin.
function pyramid(b,y) {
  const silver = 'metal:#c7c6bb', black = 'metal:#191c20', lime = '#9bcd26';
  for (const [j,n] of [9,6,3,3,3].entries()) for (let i=0;i<n;i++) for (let k=0;k<2;k++) {
    const x = -.764-.057*k, z = -.867-.057*(i-(n-1)/2), h = y+.136*j;
    b.lathe(black,x,z,h,[[.024,0],[.028,.009],[.028,.124],[.024,.133]],10);
    b.disc(silver,x,z,h+.132,.024,.024,.004,10);
    if (j===4 || (j<2 && Math.abs(i-(n-1)/2)>[2.5,1.5][j])) {
      b.disc('#62665f',x-.004,z,h+.136,.012,.007,.0008,6);
      b.disc(silver,x+.004,z,h+.1368,.008,.005,.0008,6);
    }
    if (k) continue;
    const front = (i+j*2)%3===0, trim = front?'#f88821':lime;
    b.lathe(trim,x,z,h,[[.0281,.121],[.0246,.132]],10);
    b.lathe(lime,x,z,h,[[.0242,.001],[.0283,.009]],10);
    const p = (u,v)=>[x+.0295*cos(u+.31),h+v,z-.0295*sin(u+.31)];
    const bar = (c,u,v,w,l)=>b.quad(c,p(u,v),p(u+w,v),p(u+w,v+l),p(u,v+l));
    bar(silver,.75,.008,.047,.115);
    if (front) {
      // Vertical HYPE lettering and the fine lime and ivory copy beside it.
      for (const [v,w] of [[17,5],[34,5],[64,5],[81,6],[91,5],[108,5]])
        bar(pearl,-.49,v/1000,.64,w/1000);
      for (const [u,v,w,l] of [[-.27,19,.17,18],[-.48,42,.39,5],[-.48,54,.43,5],[-.21,46,.18,10],[-.12,48,.26,5],[-.49,65,.16,19],[-.10,66,.15,18],[-.49,92,.16,19],[-.3,100,.42,4]])
        bar(pearl,u,v/1000,w,l/1000);
      bar(lime,.27,.078,.22,.036);
      for (let a=0;a<9;a++) bar(pearl,.27,.016+a*.006,.21,.0038);
    } else {
      bar(i%2?pearl:lime,-.36,.015,.29,.04);
      for (let a=0;a<8;a++) bar('#62665f',-.44,.065+a*.006,.54,.0015);
      bar('#54802b',.37,.011,.078,.108);
    }
    // Thin wavy horizontal glint where the clear wrap crosses the pack.
    const seam = (d,a)=>[x+.0285,h+.046+a+.002*sin(i*3+100*d),z+d];
    b.quad('#c3b9a1',seam(-.0285,0),seam(.0285,0),seam(.0285,.0013),seam(-.0285,.0013));
  }
}

function party(b,sign,y) {
  const x = -1.042, z = -1.023, h = y+.432;
  for (const [u,v,r,c] of [[-1.032,-.953,.119,sky],[-1.106,-1.183,.119,'#84cbff'],[-.893,-1.277,.121,sky],[-1.064,-1.472,.126,'#7dc1ff']]) {
    b.disc('#261f22',u,v,y+.002,r*.77,r*.77,.001,12);
    b.ball(c,u,y+r,v,r,r,r,16);
    b.ball('glow:#d7f4ff',u+.76*r,y+1.61*r,v-.16*r,.01,.006,.013,6);
  }
  b.rod(royal,[x-.09,y,z+.13],[x,h-.15,z],.005,.003);
  // Flattened foil face, puffed shoulders and a pinched, scalloped seam.
  const seam = [[-.064,0],[-.064,.126],[-.036,.159],[0,.168],[.038,.159],[.064,.15],[.064,0]];
  const foil = (i,j) => {
    const [u,r] = seam[j], d = r+(j===3 ? .003*(i%2) : 0);
    return [x+u,h+d*cos(i*PI/20),z+d*sin(i*PI/20)];
  };
  for (let i=0;i<40;i++) for (let j=0;j<6;j++)
    b.quad(j===3 && i%4===0?'#3260f4':royal,foil(i,j),foil(i,j+1),foil(i+1,j+1),foil(i+1,j));
  const {ring,line} = pen(b,(u,v,k)=>[x+.064+k*.0007,h+v,z-u]);
  ring('#f2efdc',0,-.021,.129,.129,1,36);
  ring('#141a6e',0,-.021,.121,.005,2,36);
  for (const a of [-1,0,1]) {
    if (a===1) ring(sky,.057,-.08,.036,.036,3);
    ring('#172181',a*.057,-.08,.037,.004,4);
  }
  for (const u of [-.04,.04]) for (let i=0;i<5;i++)
    line(gold,u,.125,u+.024*sin(i*tau/5),.125+.024*cos(i*tau/5),.009,3,.0001);
  sign(x+.069,h+.036,z,.165,.043,'استقلال','','transparent','#5099d1',PI/2);
  sign(x+.069,h-.009,z,.202,.036,'','ESTEGHLAL F.C','transparent','#221e32',PI/2);

  // Football-print conical hat with crinkled metallic fringe.
  const cx = -.723, cz = -1.46;
  b.lathe('#1544cc',cx,cz,y,[[.102,0],[.004,.331]],28);
  for (let i=0;i<91;i++) {
    const t = tau*i/91, p = (a,r,d)=>[cx+r*cos(a),y+d,cz-r*sin(a)];
    b.quad([royal,'#0e1687','#3260f4'][i%3],p(t,.096,.003),p(t+.095,.117,.016),p(t-.024,.11,.047*variation(i)),p(t+.05,.097,.03));
  }
  const crest = pen(b,(u,v,k)=>{
    const r = .102-v*.296+k*.0015, a = .89+u/r;
    return [cx+r*cos(a),y+v,cz-r*sin(a)];
  });
  crest.ring(pearl,0,.131,.035,.035,3,24,1.58);
  crest.ring(royal,0,.131,.031,.003,4,24,1.58);
  for (let i=0;i<5;i++) crest.line(gold,0,.207,.016*sin(i*tau/5),.207+.016*cos(i*tau/5),.006,5,.0001);
  for (let i=0;i<29;i++) {
    const v = .059+i%6*.043, t = i*2.4, r = .102-v*.296;
    if (v<.226 && v>.08 && cos(t-.89)>.76) continue;
    const badge = pen(b,(u,w,k)=>[cx+(r-w*.296+k*.0015)*cos(t+u/r),y+v+w,cz-(r-w*.296+k*.0015)*sin(t+u/r)]);
    const s = .02-v*.042;
    badge.ring(pearl,0,0,s,s,1,10);
    badge.ring(ink,0,0,s*.36,s*.36,2,5);
    for (let a=0;a<5;a++) {
      const u = s*cos(a*tau/5), w = s*sin(a*tau/5);
      badge.line(ink,u*.68,w*.68,u*.966,w*.966,s*.15,2,s*.32);
    }
  }
}

export function draw(b,sign) {
  const plaster = 'plaster:#473734', y = .925;
  b.box('concrete:#63524b',0,-.11,-1.8,3.96,.11,3.6);
  b.box('plaster:#564640',0,2.7,-1.8,3.96,.15,3.6);
  b.box(plaster,0,0,-3.53,3.96,2.7,.14);
  for (const s of [-1,1]) {
    b.box(s===1?plaster:'plaster:#e4c28a',1.91*s,0,-1.73,.14,2.7,3.46);
    b.box(iron,1.827*s,0,-1.8,.025,.115,3.32);
  }
  b.box(iron,0,2.35,-.07,3.68,.35,.14);
  b.box(iron,-.76,0,-.07,2.16,1.055,.14);
  b.box(iron,1.73,0,-.07,.22,2.35,.14);
  for (const u of [-1.75,.23]) b.box(iron,u,1.055,-.07,.18,1.295,.14);
  b.quad('glass:#544747',[-1.66,1.055,-.063],[.14,1.055,-.063],[.14,2.35,-.063],[-1.66,2.35,-.063]);
  for (const u of [-1.656,.136]) b.box(brass,u,1.055,-.122,.008,1.295,.014);
  for (const v of [1.055,2.34]) b.box(brass,-.76,v,-.122,1.792,.01,.014);
  const cup = pen(b,(u,v,k)=>[-1.37-u,v,-.14-k*.001]);
  cup.ring('#9b7f69',0,.859,.16,.015,1,24,.24);
  cup.ring('#9b7f69',.15,.801,.053,.01,1);
  cup.line('#9b7f69',0,.84,0,.706,.149,2,.079);
  for (const u of [-.032,.023]) for (let i=0;i<10;i++)
    cup.line('#9b7f69',u+.016*sin(i*.66),.914+i*.012,u+.016*sin((i+1)*.66),.926+i*.012,.004,2);
  london(b);
  lamps(b);

  for (const x of [-1.164,-.276]) for (const z of [-1.68,-.34]) b.box(iron,x,0,z,.056,.87,.056);
  b.box('wood:#31221e',-.72,.812,-1.01,.948,.08,1.393);
  b.box('wood:#3d2c25',-.72,y-.052,-1.01,1.02,.052,1.48);
  for (let i=0;i<250;i++) {
    const x = -1.225+i*.0071, r = .00055+.0023*variation(i);
    const a = Math.max(0,(x+.214)/.52), d = Math.min(1.48,(x+1.226)/.52);
    const p = (t,w)=>[x+w-.52*t,y+.0007,-.27-t];
    b.quad(['#2e211d','#654638','#92684c','#392722','#291d1b'][i%5],p(a,-r),p(a,r),p(d,r*.46),p(d,-r*.46));
  }
  pyramid(b,y);
  party(b,sign,y);
}
