// Iran Mall, G2, official branch 512: https://www.iranmall.com/branch/512
export const section = {
  title: 'Mirror Hall · chandeliers and orsi screens', fa: 'تالار آیینه و ارسی‌های رنگی',
  photos: [
    'https://panel.iranmall.com/uploads/2026-05-09-00-50-47.webp',
    'https://panel.iranmall.com/uploads/2026-04-26-03-02-56.jpg',
  ],
  observed: 'Three tiers of red-tipped lamps repeat down the hall. Cut mirrors cover the beams and walls above timber panelling. Six coloured-glass leaves face gilded striped seats across a red carpet. Two curtained doors flank the far mantel.',
  estimated: 'Open cut behind the camera. Room dimensions and furniture spacing scaled from doors and chairs. The mirror cuts, carpet flowers and crystal arms are grouped; tinted facets stand in for reflections.',
  camera: [-2.52, 1.65, 8.05], target: [0.83, 2.03, 0],
};

export function draw(b) {
  const { cos, sin, PI } = Math, both = [-1, 1];
  const gold = 'metal:#e2aa4d', bronze = 'metal:#996024', ivory = 'stone:#efdbc2';
  const oak = 'wood:#a45a2c', dark = 'wood:#562410', amber = 'wood:#cc8544';
  const silver = 'metal:#e5ded8', pearl = 'metal:#fff9ef', shade = 'metal:#968589';
  const cuts = [silver, 'metal:#d2c0b9', pearl, 'metal:#a7a5a9', 'metal:#ffefe0', 'metal:#c8ccce', shade];
  // Each elevation has its own right / up / into-room coordinates.
  const end = (u,y,d) => [u,y,d-8.7], left = (u,y,d) => [d-4.2,y,-u], right = (u,y,d) => [4.2-d,y,u];
  const flat = (u,v,h) => [u,h,-v], overhead = (u,v,d) => [u,4.47-d,v];
  const glassCut = (x,y,z) => [x,y,z];
  function block(p,k,u,y,d,w,h,t) {
    b.box(k,...p(u,y,d),p === end ? w : t,h,p === end ? t : w);
  }
  const panel = (p,k,u,y,d,w,h) => b.quad(k,p(u-w/2,y,d),p(u+w/2,y,d),p(u+w/2,y+h,d),p(u-w/2,y+h,d));
  const gem = (p,k,u,y,d,w,h,r=0) => b.quad(k,p(u+w,y,d+r),p(u,y+h,d+r),p(u-w,y,d),p(u,y-h,d));
  function flower(p,u,y,d,r,base,petal,heart) {
    const tip = (i,t,h) => p(u+r*t*cos(i*PI/8),y+r*t*sin(i*PI/8),d+h);
    for (let i=0;i<16;i+=2) {
      b.quad(base,tip(i,1,0),tip(i+1,.78,0),p(u,y,d),tip(i-1,.78,0));
      if (petal) b.quad(petal,tip(i,.89,.002),tip(i+1,.5,.002),tip(i,.3,.002),tip(i-1,.5,.002));
    }
    gem(p,heart,u,y,d+.004,r*.29,r*.29);
  }

  // Continuous rug with guard stripes and two interlocking scales of medallions.
  b.box(ivory,0,-.14,0,8.4,.14,17.4);
  const wine = 'fabric:#99132b', ink = 'fabric:#251428', flax = 'fabric:#f5ce92', rose = 'fabric:#d78a73';
  [wine,flax,ink,rose,wine].forEach((k,i) => b.floor(k,0,0,7.56-i*.18,16.56-i*.18,.009+i*.002));
  for (let i=-2;i<=2;i++) for (let j=-5;j<=5;j++) {
    flower(flat,i*1.32,j*1.36,.02,.56,ink,rose,flax);
    if (i<2 && j<5) flower(flat,i*1.32+.66,j*1.36+.68,.02,.29,flax,null,wine);
  }

  function mirrors(p,u,y,w,h) {
    block(p,silver,u,y,-.066,w,h,.132);
    const nx = Math.round(w/.2), ny = Math.round(h/.19), a = (w-.1)/nx, c = (h-.1)/ny;
    for (let i=0;i<nx;i++) for (let j=0;j<ny;j++) {
      const m = (17*i+9*j+3*i*j+i*i)%cuts.length;
      gem(p,cuts[m],u+(i-(nx-1)/2)*a,y+h/2+(j-(ny-1)/2)*c,.004,a*.5,c*.5,.007+m*.002);
    }
    for (const s of both) {
      block(p,pearl,u+s*(w/2-.036),y,.023,.047,h,.046);
      panel(p,pearl,u,y+h/2+s*(h/2-.046)-.023,.03,w-.1,.046);
    }
    if (h>2 && w>1.3) flower(p,u,y+h*.54,.038,.39,shade,pearl,silver);
  }
  function dado(p,lo,hi) {
    const w = hi-lo, n = Math.round(w/.59), a = w/n;
    block(p,dark,(hi+lo)/2,0,.029,w,1,.12);
    block(p,oak,(hi+lo)/2,.96,.08,w,.07,.17);
    for (let i=0;i<n;i++) {
      const u = lo+(i+.5)*a;
      for (const [y,h] of [[.06,.65],[.74,.19]]) {
        panel(p,oak,u,y,.092,a-.023,h);
        panel(p,amber,u,y+.03,.096,a-.095,h-.064);
        if (h>.2) panel(p,oak,u,y+.052,.101,a-.132,h-.1);
      }
    }
  }
  function door(p,u) {
    if (p === right) {
      block(p,oak,u,2.32,-.4,1.3,.12,.8);
      panel(p,'glow:#ffebc6',u,0,-.8,1.3,2.32);
      b.floor(wine,4.57,u,.87,1.19,.008);
      panel(p,'#087451',u,2.73,.038,.38,.16);
      for (const s of both) {
        block(p,oak,u+s*.61,0,-.36,.08,2.32,.88);
        b.quad('#ffffff',p(u,2.75,.042),p(u+s*.07,2.82,.042),p(u+s*.07,2.86,.042),p(u,2.79,.042));
        for (let j=0;j<5;j++) block(p,amber,u+s*.545,.56+j*.35,-.29,.04,.031,.61);
        block(p,oak,u+s*.55,0,-.568,.07,2.32,.066);
        block(p,oak,u+s*.55,0,-.3,.07,.56,.58);
        b.lathe(gold,4.72,u+s*.32,0,[[.09,0],[.016,.055],[.016,.8],[.043,.835],[0,.91]],6);
      }
      return;
    }
    block(p,oak,u,0,-.1,1.3,2.44,.2);
    panel(p,'#ac9886',u,.02,.006,1.15,2.29);
    block(p,oak,u,0,.03,.072,2.34,.04);
    for (const s of both) {
      block(p,amber,u+s*.56,0,.05,.06,2.32,.08);
      block(p,gold,u+s*.07,.91,.06,.026,.26,.04);
      for (let i=0;i<7;i++) {
        const x = t => p(u+s*(.02+.078*t),2.29,.072+.032*(t%2));
        const tie = t => p(u+s*(.41+.024*t),.78,.114+.016*(t%2));
        const hem = t => p(u+s*(.32+.036*t),.025,.072+.03*(t%2));
        const k = i===0 ? gold : i%2 ? 'fabric:#ce805c' : 'fabric:#91402f';
        b.quad(k,x(i),tie(i),tie(i+1),x(i+1));
        b.quad(k,tie(i),hem(i),hem(i+1),tie(i+1));
      }
    }
  }
  function vase(x,y,z,k) {
    b.lathe(gold,x,z,y,[[.128,0],[.12,.04],[.049,.085],[.092,.15],[.095,.37],[.124,.41]],7);
    b.lathe(k,x,z,y,[[.09,.135],[.149,.23],[.124,.33],[.094,.37]],8);
  }
  for (const [p,half,core,doorAt] of [[end,4.2,.82,2.61],[left,8.7,.82,4.55],[right,8.7,2.7,4.86]]) {
    block(p,silver,0,3.7,-.08,2*half,.82,.16);
    for (const s of both) {
      for (const [a,c] of [[core,doorAt-.65],[doorAt+.65,half]]) {
        dado(p,s<0 ? -c : a,s<0 ? -a : c);
        const n = Math.ceil((c-a)/2.5);
        for (let i=0;i<n;i++) mirrors(p,s*(a+(i+.5)*(c-a)/n),1,(c-a)/n,2.7);
      }
      mirrors(p,s*doorAt,2.44,1.3,1.26);
      door(p,s*doorAt);
    }
    if (p === right) continue;
    block(p,silver,0,0,.018,1.64,3.7,.21);
    panel(p,shade,0,1.3,.13,1.39,2.02);
    panel(p,'metal:#cbbcb0',0,1.36,.134,1.25,1.88);
    block(p,pearl,0,1.14,.18,1.78,.105,.48);
    for (const s of both) {
      b.quad(bronze,p(0,.04,.14),p(s*.5,.04,.14),p(s*.5,.56,.14),p(0,.86,.14));
      const [x,,z] = p(s*.45,0,.245);
      vase(x,1.245,z, p === left ? '#17589d' : bronze);
    }
  }

  // Six latticed leaves, jewelled margins, warm transom and paired pedestal urns.
  block(right,oak,0,0,-.1,5.4,3.7,.2);
  panel(right,amber,0,2.59,.01,5.2,.98);
  for (const u of [-1.72,0,1.72]) flower(right,u,3.08,.023,.45,dark,oak,bronze);
  const glass = ['#2645a6','#be1728','#169751','#472086'];
  for (let i=0;i<6;i++) {
    const u = (i-2.5)*.88;
    panel(right,dark,u,.24,.012,.82,2.26);
    panel(right,amber,u,.31,.016,.751,2.1);
    panel(right,i<3 ? '#805238' : '#ffe3ad',u,.47,.02,.48,1.78);
    for (let j=-2;j<=2;j++) {
      panel(right,oak,u+j*.12,.46,.032,.024,1.81);
      for (const s of both) gem(right,glass[(j+2)%4],u+j*.144,1.36+s*.945,.035,.067,.067);
    }
    for (let j=-6;j<=6;j++) {
      panel(right,oak,u,1.35+j*.137,.034,.5,.024);
      for (const s of both) gem(right,glass[(j+6)%4],u+.304*s,1.36+j*.136,.035,.072,.064);
    }
  }
  for (const s of both) {
    b.lathe(gold,3.81,s*2.7,0,[[.22,0],[.22,.07],[.13,.14],[.13,.85],[.21,.97],[.21,1.03],[0,1.03]],9);
    vase(3.81,1.03,s*2.7,'#124eae');
  }

  // Projecting cells under the cross-beams and along the cove.
  b.box(silver,0,4.47,0,8.4,.08,17.4);
  function fringe(p,w) {
    const n = Math.round(w/.35), a = w/n;
    for (let i=0;i<n;i++) {
      const u = -w/2+(i+.5)*a, nose = p(u,3.73,.25), drop = p(u,3.51,.13);
      for (const s of both) {
        const shoulder = p(u+s*a/2,3.79,.16), crown = p(u+s*a/2,4.47,.53);
        b.quad(cuts[(i+3*s+7)%7],nose,shoulder,crown,p(u,4.47,.53));
        b.quad(s<0 ? 'metal:#695d61' : pearl,shoulder,nose,drop,drop);
      }
      gem(p,i%2 ? silver : shade,u,3.97,.41,a*.47,.185,.045);
    }
  }
  for (const p of [left,right,end]) fringe(p,p===end ? 8.4 : 17.4);
  for (const z of [-2.9,2.9]) {
    b.box(pearl,0,3.81,z,8.4,.66,.54);
    for (const s of both) fringe((u,y,d) => [u,y,z+s*(.24+d)],8.4);
  }

  // Gilt frames with striped upholstery; widths vary between chair and settee.
  function seat(p,u,w=.67) {
    block(p,gold,u,.34,.62,w,.08,.56);
    block(p,'fabric:#be6854',u,.42,.62,w-.03,.09,.55);
    block(p,gold,u,.46,.36,w,.64,.086);
    panel(p,'fabric:#c7765c',u,.51,.406,w-.08,.54);
    const n = w>.8 ? 7 : 3;
    for (let i=0;i<n;i++) panel(p,'fabric:#dba173',u+((i+.5)/n-.5)*(w-.08),.51,.41,.075,.54);
    for (const s of both) {
      const x = u+s*(w/2-.038);
      for (const d of [.385,.86]) b.rod(gold,p(x,.022,d),p(x,.36,d),.014,.031,3);
      b.rod(gold,p(x,.49,.8),p(x,.655,.8),.017,.022,3);
      b.rod(gold,p(x,.72,.38),p(x,.65,.82),.028,.02,4);
      b.quad(gold,p(x,1.068,.392),p(x,1.1,.392),p(u,1.164,.392),p(u,1.095,.392));
    }
  }
  for (const s of both) {
    seat(end,s*.91);
    seat(end,s*2.59);
    b.box(dark,s*3.47,.02,-8.24,.61,.98,.5);
    vase(s*3.47,1,-8.24,bronze);
  }
  for (const u of [-5.37,-1.69,1.26,2.44,3.54,5.27,6.21]) seat(left,u);
  seat(left,-3.63,1.72);
  for (const [x,z,r] of [[-1.72,-7.89,.32],[1.72,-7.89,.32],[-3.13,2.32,.34],[-3.13,-1.9,.34],[-3.13,-3.04,.34],[0,0,.7]]) {
    const y = r>.4 ? .74 : .55;
    b.disc(gold,x,z,y-.09,r,r,.09,12);
    b.disc(ivory,x,z,y,r+.012,r+.012,.036,12);
    for (const i of both) for (const j of both)
      b.rod(gold,[x+i*r*.53,.022,z+j*r*.53],[x+i*r*.53,y,z+j*r*.53],.014,.03,4);
  }
  b.lathe(gold,0,0,.78,[[0,0],[.26,.025],[.1,.06],[.055,.16],[.15,.18]],9);
  for (const z of [-5.4,5.4]) {
    b.box(bronze,0,.58,z,.65,.15,1.49);
    b.box(ivory,0,.73,z,.76,.068,1.63);
    for (let i=-3;i<=3;i++) gem(right,gold,z+i*.19,.641,4.53,.1,.092,.012);
    for (const s of both) for (const t of both) {
      const a = [s*.31,.32,z+t*.67];
      b.rod(gold,[s*.32,.022,z+t*.71],a,.027,.039,4);
      b.rod(gold,a,[s*.32,.68,z+t*.72],.039,.072,5);
    }
    b.lathe(gold,0,z,.8,[[.16,0],[.1,.04],[.052,.18],[.121,.22]],8);
    b.lathe('glass:#eae6ed',0,z,1,[[.09,0],[.24,.09],[.04,.1],[.055,.33],[.162,.55]],10);
  }

  // Red-tipped glass shades in three diminishing rings, with pendant prisms.
  function shadeGlass(x,y,z) {
    b.lathe('glow:#fff6e8',x,z,y,[[0,0],[.063,0],[.09,.17]],5);
    b.lathe('#df3038',x,z,y+.17,[[.09,0],[.097,.057]],5);
  }
  for (const z of [-3,3]) {
    b.rod(silver,[-4.18,2.35,z],[-3.92,2.46,z],.05,.034,4);
    shadeGlass(-3.92,2.46,z);
  }
  for (const z of [-5.4,0,5.4]) {
    flower(overhead,0,z,.014,1.87,shade,pearl,silver);
    for (const s of both) for (let i=-6;i<=6;i++)
      gem(overhead,cuts[(i+6)%7],i*.52,z+s*1.77,.006,.26,.4,.022);
    b.lathe(pearl,0,z,2.5,[[0,0],[.11,.15],[.06,.22],[.26,.32],[.09,.49],[.038,1.86],[.19,1.98]],9);
    for (const [n,r,y] of [[10,.7,2.98],[6,.44,3.25],[4,.22,3.51]]) for (let i=0;i<n;i++) {
      const a = i*2*PI/n, x = r*cos(a), v = r*sin(a);
      const bend = [x*.69,y-.185,z+v*.69];
      b.rod(silver,[0,y+.024,z],bend,.036,.022,3);
      b.rod(pearl,bend,[x,y,z+v],.022,.032,3);
      shadeGlass(x,y,z+v);
      gem(glassCut,pearl,x*.69,y-.25,z+v*.69,.042,.092,.03);
    }
  }
}
