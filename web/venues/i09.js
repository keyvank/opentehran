// Arnoosh Home, Malekian alley. The courtyard view is from above the two square tables.
const { sin, cos, PI } = Math, Z = -5.3, sides = [-1, 1];
// Each setting: top centre, then the pull-out and bearing of each cross-back chair.
const settings = [
  [-.91, -3.18, [[.74,-1.56],[.6,-.05],[.61,1.66]]],
  [1.52, -3.4, [[.56,-1.45],[.53,.1],[.55,1.87]]],
  [-1.4, -7.81, [[.46,-1.53],[.48,-2.83],[.47,1.44]]],
  [1.47, -7.82, [[.46,-2.8],[.45,1.84]]],
  [-1.64, -11.64, [[.49,-1.43],[.52,1.95]]],
];
const pots = [[-2.27,-4,.16],[-1.9,-4.09,.15],[-1.42,-4,.18],[-.27,-4.09,.14],[.83,-4.04,.14]];

export const venue = {
  name: 'Arnoosh Mansion', fa: 'عمارت آرنوش',
  photos: ['https://www.cafeyab.com/guide/arnoosh-home'], // 3--299.jpg courtyard; 1--387.jpg dining room
  observed: 'CaféYab names عمارت آرنوش at 18 Malekian off Mahshahr, between Iranshahr and South Kheradmand. Turquoise rectangular pool with jet and two melons, scalloped edging, twin garden light, bentwood chairs at two square and two round tables. Green room with a figured wood console, scalloped mirror, cut-glass candle lamps and Forugh Farrokhzad book; tied sheers and radiator in reflection.',
  estimated: 'Models the photographed Arnoosh period; the directory pin is ~70 m east and Balad lists another name at no. 18. Scale from pool tiles and chairs. The street gate is unseen; court limits, pole tops, tree crown, room and window placement are inferred. Mirror reflection simplified; basin made shallow for level paving.',
  width: 8.4, depth: 12.8, entry: 0, eye: [.88,-1.23,-.369], aim: [.14,Z],
  solids: [[0,-12.72,4.2,.08],[0,-5.65,2.38,1.4],[1.3,-12.4,.89,.24],[.075,-4.12,.025,.025],
    [3.96,-10.85,.08,.91],
    ...sides.flatMap(s=>[[4.12*s,-6.32,.08,6.32],[3.65*s,-9.17,.39,.09]]),
    ...pots.map(([x,z,r])=>[x,z,r,r]),
    ...settings.flatMap(([x,z,seats],i)=>[[x,z,i<2 ? .41 : .29,i<2 ? .41 : .29],
      ...seats.map(([r,a])=>[x+r*sin(a),z+r*cos(a),.24,.24])])],
};

export function draw(b, sign) {
  const oak='wood:#975329', dark='wood:#522d20', honey='wood:#be7c3e', bronze='metal:#302e27';
  const ivory='plaster:#eee8dc', glass='glass:#d7f6f7', crystal='metal:#d3d5ce';
  const line=(m,a,c,r=.012,s=r,n=5)=>b.rod(m,a,c,r,s,n);
  const span=(n,f)=>{ for(let i=0;i<n;i++) f(i); };
  // Dusty rose paving, diagonal scoring across the flags, and a wide joint between the tables.
  b.box('stone:#a88678',0,-.12,-4.6,8.4,.12,9.2);
  span(20,i=>span(23,j=>b.floor(['stone:#d1aba0','stone:#d7b3a5','stone:#d4afa2'][(7*i+j*j)%3],
    i*.4-3.8,-.2-j*.4,.396,.396,.001)));
  for(const s of sides) {
    span(110,i=>{
      const t=.112*i, a=Math.max(0,t-4.1), c=Math.min(t,8);
      const p=(u,v)=>[s*(u-4),.002,u-t+v-.01];
      if(c>a) b.quad('#e0bfb1',p(a,0),p(c,0),p(c,.004),p(a,.004));
    });
    b.box('plaster:#c4ae96',s*4.12,0,-4.55,.16,2.65,9.1);
    b.box('stone:#978373',s*4.01,0,-4.55,.08,.23,9.1);
    b.box(ivory,s*4.12,0,-10.87,.16,3.2,3.54);
    b.box(ivory,s*3.65,0,-9.17,.78,2.68,.18);
  }
  b.floor('#735340',.51,-2.05,.014,4.1,.003);
  b.box(ivory,0,2.68,-9.17,8.08,.52,.18);
  b.box(ivory,0,3.2,-10.95,8.4,.16,3.7);
  b.box('plaster:#547967',0,0,-12.72,8.4,3.2,.16);
  b.box(dark,0,0,-12.62,8.07,.09,.04);
  b.box('wood:#785b4a',0,-.12,-11,8.4,.12,3.6);
  span(20,i=>b.floor(['wood:#a48974','wood:#947966','wood:#b09480'][(i*5)%3],0,-9.29-i*.18,8.07,.177,.001));

  // 22 x 14 tile lip. Dark strips inside the coping, with a much paler floor under the water.
  b.box('#267576',0,.002,Z,3.30,.009,2.10);
  span(22,i=>span(14,j=>{
    const rim=!i||i===21||!j||j===13;
    const x=(i-10.5)*.15,z=Z+(j-6.5)*.15;
    if(rim) b.box((i+j)%3?'#8acfd1':'#a2dbd8',x,.011,z,.148,.085,.148);
    else b.floor(['#35bdc0','#49c3c4','#50c8c9','#62cacc'][(3*i+j*j)%4],x,z,.147,.147,.012);
  }));
  b.floor('glass:#83e7e5',0,Z,3,1.8,.047);
  b.disc(bronze,0,Z,.048,.045,.045,.036,10);
  line(bronze,[0,.08,Z],[0,.197,Z],.02,.014);
  line('glow:#d6fffa',[0,.197,Z],[.008,.351,Z],.008,.015);
  span(9,i=>{
    const p=t=>[sin(2.4*i)*.049*t,.355-.29*t*t,Z+.043*t*cos(2.4*i)];
    line('#a2eeea',p(0),p(.41),.004,.003,4);
    line('#d4f7f1',p(.42),p(.77+.21*sin(i)),.003,.0015,4);
  });
  span(6,k=>span(19,i=>{
    const arc=(t,r)=>[(r+.006*sin(7*t))*sin(t),.05+.001*k,Z+r*cos(t)];
    const t=i*.33+k*.6, r=.067+k*.112;
    b.quad((i+2*k)%5?'#90dcda':'#e3fbef',arc(t,r),arc(t+.27,r),arc(t+.27,r+.002),arc(t,r+.009));
  }));
  for(const [x,z,r] of [[1.29,Z-.69,.106],[1.32,Z-.46,.122]]) {
    b.ball(r<.11?'#c9d86b':'#98bd4e',x,.079,z,r,.082,.086,12);
    const stripe=(a,t)=>[x+1.01*r*cos(t),.079+.084*sin(t)*sin(a),z+.088*sin(t)*cos(a)];
    span(5,j=>span(7,i=>{
      const a=.1+j*.73,t=i*PI/7,u=t+PI/7;
      b.quad(r<.11?'#aec554':'#547d2d',stripe(a,t),stripe(a+.21,t),stripe(a+.21,u),stripe(a,u));
    }));
  }
  line(crystal,[-.25,.25,Z-1.11],[-.25,.24,Z-.85],.013);
  line(bronze,[-.25,.24,Z-.85],[-.25,.173,Z-.85],.009);

  // Fluted terracotta border, dense planting on three sides and the lighter row of pots in front.
  const terra='stone:#96563b', clay='stone:#ba7551';
  b.box('#48372a',0,0,Z-1.42,4.72,.18,.61);
  span(24,i=>{
    const x=(i-11.5)*.14;
    b.box(i%3?terra:clay,x,0,Z-1.09,.137,.216,.072);
    const cap=(j,z)=>[x-.068*cos(j*PI/6),.216+.068*sin(j*PI/6),Z+z];
    span(6,j=>b.quad(clay,cap(j,-1.126),cap(j+1,-1.126),cap(j+1,-1.054),cap(j,-1.054)));
    for(const z of [-1.126,-1.054]) span(3,j=>b.quad(terra,[x,.216,Z+z],cap(j*2,z),cap(j*2+1,z),cap(j*2+2,z)));
    b.box(clay,x,.055,Z-1.049,.056,.132,.007);
  });
  function shrub(x,y,z,r,h,count) {
    b.ball('#345323',x,y+h*.49,z,r*.93,h*.51,r*.93,7);
    span(count,i=>{
      const a=i*2.4+x, t=(i+.5)/count, d=r*Math.sqrt(1-(1.62*t-.64)**2);
      const u=x+d*sin(a), v=z+d*cos(a), w=y+h*(.17+.81*t), size=r*(.185+.048*sin(i));
      const tint=['#638238','#527431','#7c9a4c','#375f2c','#96a948'][i%5];
      b.quad(tint,[x+.63*d*sin(a),w-.12*h,z+.63*d*cos(a)],[u+size*cos(a),w,v-size*sin(a)],
        [u+size*sin(a+i),w+size*1.08,v+size*cos(a+i)],[u-size*cos(a),w,v+size*sin(a)]);
    });
  }
  span(10,i=>shrub(-2.04+.45*i,.2,Z-1.45,.34,.48+.17*sin(i*2.8),52));
  for(const s of sides) {
    b.box(terra,s*2.02,.003,Z,.72,.232,2.1);
    b.floor('#34261b',s*2.02,Z,.63,2.04,.236);
    span(4,i=>shrub(s*2.02,.23,Z-.8+.51*i,.36,.52+.11*sin(4*i+s),58));
  }
  pots.forEach(([x,z,r],i)=>{
    if(i===2) b.box('#352e28',x,0,z,.31,.277,.31);
    else b.lathe(i===4?clay:terra,x,z,.002,[[r*.71,0],[r,.212],[r*1.05,.226],[r,.241],[r*.89,.241],[r*.88,.212]],10);
    b.disc('#483625',x,z,.197,r*.88,r*.88,.018,10);
    if(i<3) shrub(x,.235,z,r*1.35,.49,88);
    else {
      line('#47512e',[x,.213,z],[x+.026,.61,z-.014],.009,.005);
      span(11,j=>{ const a=2.4*j, h=.25+.032*j;
        b.quad('#608030',[x,h,z],[x+.024*cos(a),h+.04,z-.025*sin(a)],
          [x+.088*sin(a),h+.081,z+.088*cos(a)],[x-.025*cos(a),h+.037,z+.025*sin(a)]); });
    }
  });
  const bark='wood:#514134', root=[.44,2.31,Z-1.65];
  line(bark,[.36,.1,Z-1.61],root,.172,.12,9);
  span(6,i=>{
    const a=2.4*i, t=[.44+1.07*cos(a),3.7+.35*sin(i*3),Z-1.65+sin(a)];
    line(bark,root,t,.086,.038,6);
    shrub(t[0],t[1]-.3,t[2],.97,1.11,65);
  });
  const pipe='metal:#918e7f';
  for(const x of [-2.32,.075,2.32]) {
    for(const z of [Z-1.6,x===.075?Z+1.18:Z+.92]) line(pipe,[x,0,z],[x,3.03,z],.015);
    line(pipe,[x,3.03,Z-1.6],[x,3.03,Z+1.18],.016);
  }
  for(const z of [Z-1.6,Z+1.18]) line(pipe,[-2.32,3.03,z],[2.32,3.03,z],.016);
  function lantern(x,y,z) {
    b.box(bronze,x,y,z,.143,.032,.143);
    b.box('glass:#b5cfb6',x,y+.03,z,.128,.145,.128);
    b.box('glow:#ffdf9a',x,y+.033,z,.061,.118,.061);
    for(const u of sides) for(const v of sides)
      line(bronze,[x+.06*u,y,z+.06*v],[x+.083*u,y+.18,z+.083*v],.009);
    b.box(bronze,x,y+.17,z,.201,.018,.201);
    b.lathe(bronze,x,z,y+.187,[[.13,0],[.045,.061],[.023,.061],[0,.106]],4);
  }
  for(const s of sides) {
    line(bronze,[s*2.13,.19,Z],[s*2.13,.73,Z],.026);
    lantern(s*2.13,.73,Z);
    line(bronze,[-.19,1.11,Z-1.33],[-.19+s*.23,1.036,Z-1.33],.016);
    lantern(-.19+s*.23,1.035,Z-1.33);
  }
  b.lathe(bronze,-.19,Z-1.33,.16,[[.064,0],[.035,.32],[.021,.94],[.037,.98],[0,1.04]],8);

  function chair(x,z,a) {
    const p=(u,y,v)=>[x+u*cos(a)+v*sin(a),y,z-u*sin(a)+v*cos(a)];
    for(const s of sides) {
      for(const d of sides) line(oak,p(.188*s,.004,.205*d),p(.158*s,.44,.144*d),.014,.021);
      line(oak,p(.158*s,.425,.145),p(.174*s,.855,.172),.021,.016);
      line(oak,p(.17*s,.286,-.162),p(.17*s,.286,.165),.014);
      line(oak,p(.189*s,.448,-.084),p(.205*s,.55,.055),.012,.013,4);
      line(oak,p(.205*s,.55,.055),p(.174*s,.688,.166),.013,.011,4);
      line(dark,p(s*.15,.465,.156),p(0,.66,.205),.019,.014,4);
      line(dark,p(0,.66,.205),p(-s*.166,.828,.176),.014,.02,4);
    }
    line(oak,p(-.167,.285,.165),p(.167,.285,.165),.014);
    const rim=(i,y)=>{const a=i*PI/6,f=v=>Math.sign(v)*Math.sqrt(Math.abs(v));
      return p(.21*f(sin(a)),y,.199*f(cos(a)));};
    span(12,i=>b.quad(oak,rim(i,.414),rim(i+1,.414),rim(i+1,.454),rim(i,.454)));
    const bow=(i,h)=>p(.32*sin(i*.27),h,.219-.31*(1-cos(i*.27)));
    span(6,j=>{
      const i=j-3;
      b.quad(honey,rim(j*2,.454),rim(j*2+1,.454),rim(j*2+2,.454),p(0,.451,0));
      b.quad(oak,bow(i,.805),bow(i+1,.805),bow(i+1,.874),bow(i,.874));
      line(honey,bow(i,.871),bow(i+1,.871),.012,.012,4);
    });
  }
  settings.forEach(([x,z,seats],i)=>{
    seats.forEach(([r,a])=>chair(x+r*sin(a),z+r*cos(a),a));
    b.lathe(dark,x,z,0,[[.087,.041],[.123,.111],[.087,.154],[.068,.18],[.114,.237],
      [.114,.276],[.053,.346],[.046,.58],[.095,.633],[.094,.72]],9);
    for(const s of sides) for(const d of sides) {
      const knee=[x+.14*s,.078,z+.14*d];
      line(dark,[x,.15,z],knee,.055,.033,4);
      line(dark,knee,[x+.196*s,.014,z+.196*d],.033,.026,4);
    }
    if(i<2) {
      b.box(dark,x,.711,z,.826,.038,.826);
      b.box(i?'wood:#d49754':honey,x,.748,z,.82,.014,.82);
    } else b.disc(honey,x,z,.718,.292,.292,.044,20);
    const u=x+(i<2 ? .317 : 0),v=z+(i<2 ? -.327 : .13);
    b.box('#e7e2ca',u,.762,v,.093,.003,.084);
    b.lathe('#4b9dbe',u,v,.766,[[.017,0],[.017,.053],[.006,.064],[.006,.073]],7);
    b.box('#fff3dd',u+.007,.839,v,.028,.009,.012);
  });
  // Open black menu, small folded item and square cut-glass ashtray.
  b.box('#39302a',-.79,.762,-3.033,.225,.008,.286);
  b.box('#554e49',-.737,.77,-3.033,.106,.002,.274);
  b.box('#e5d8bb',-.737,.772,-3.13,.087,.002,.038);
  b.box(dark,-.862,.772,-3.166,.102,.018,.073);
  b.box('#b5bc44',-.862,.79,-3.166,.048,.006,.04);
  b.lathe(glass,-1.06,-3.22,.763,[[.059,0],[.08,.031],[.06,.031],[.04,.008],[0,.008]],4);
  b.disc('#714631',-1.06,-3.22,.771,.032,.029,.006,5);
  for(const s of sides) {
    const x=-1.064+.052*s;
    b.box('glass:#a46028',x,.765,-3.057,.086,.009,.057);
    line(terra,[x-.043,.778,-3.09],[x+.043,.778,-3.088],.005);
    line(terra,[x+s*.043,.778,-3.09],[x-s*.06,.784,-3.028],.004);
  }

  // Right-hand window from the mirror: gathered pairs of white sheers, deep sill and column radiator.
  const wz=-10.85;
  b.box('#d0cfc4',4.022,.88,wz,.022,1.74,1.78);
  b.box(ivory,3.955,.86,wz,.182,.056,1.87);
  span(26,j=>b.box('#dad7cd',3.964,.145,wz-.625+j*.05,.104,.622,.042));
  for(const s of sides) {
    const z=wz+.427*s;
    b.box('glow:#dce7ed',4,.939,z,.026,1.61,.812);
    const pleat=(u,d)=>[3.958+.018*cos(PI*u),1.746+.782*d,z+(u-4)*(d ? .092 : .034)];
    for(const d of sides) span(8,j=>b.quad('fabric:#fffaf0',pleat(j,d),pleat(j+1,d),pleat(j+1,0),pleat(j,0)));
    b.box('fabric:#e1dbcc',3.928,1.721,z,.032,.052,.298);
  }
  b.lathe('#d6c6ab',3.932,wz,.916,[[.061,0],[.088,.072],[.091,.095],[.068,.095]],12);
  shrub(3.932,1.01,wz,.111,.144,20);

  // The polished sideboard with three drawers; mirror on the green wall.
  const cx=1.3, walnut='wood:#904324', relief='wood:#542719', top=.771;
  b.box(relief,cx,.202,-12.391,1.67,.525,.436);
  b.box(walnut,cx,.724,-12.385,1.75,.047,.481);
  line(relief,[cx-.872,.741,-12.142],[cx+.872,.741,-12.142],.014);
  for(const s of sides) {
    for(const z of [-12.55,-12.23]) b.lathe(relief,cx+.69*s,z,0,
      [[.028,0],[.043,.032],[.019,.053],[.047,.128],[.037,.16],[.056,.202]],8);
    b.box(walnut,cx+s*.571,.225,-12.162,.45,.497,.036);
    b.box(bronze,cx+s*.392,.442,-12.137,.018,.06,.012);
    const p=t=>[cx+s*(.458+t*.245),.504+.107*cos(4.24*t)-.059*t,-12.13];
    span(7,j=>line(relief,p(j/7),p((j+1)/7),.018));
  }
  span(3,i=>{
    b.box(walnut,cx,.227+.166*i,-12.161,.668,.162,.04);
    b.disc(bronze,cx,-12.122,.286+.166*i,.024,.021,.027,7);
  });
  b.box(relief,cx,.771,-12.548,1.25,.09,.091);
  const arch=[[0,.812],[.29,.818],[.38,.872],[.406,.948],[.423,1.01],[.498,1.055],[.51,1.13],
    [.486,1.36],[.501,1.571],[.543,1.741],[.536,1.81],[.481,1.856],[.448,1.937],[.43,2.036],
    [.372,2.119],[.302,2.166],[.225,2.177],[.136,2.149],[.083,2.113],[.048,2.157],[0,2.172]];
  const mp=([u,y],s)=>[cx+s*u,y,-12.526];
  // A continuous carved rim; the tangent bisects adjacent segments at the bends.
  const bead=(i,s,j)=>{
    const [u,y]=arch[i],a=arch[Math.max(0,i-1)],c=arch[Math.min(arch.length-1,i+1)];
    const theta=(!i||i===arch.length-1) ? (i?PI:0) : Math.atan2(c[1]-a[1],c[0]-a[0]);
    const r=.031*cos(j*PI/3);
    return [cx+s*(u+r*sin(theta)),y-r*cos(theta),-12.525+.032*sin(j*PI/3)];
  };
  span(arch.length-1,i=>{
    const a=arch[i],c=arch[i+1];
    if(i<13) b.quad('#b7c1bc',mp(a,-1),mp(a,1),mp(c,1),mp(c,-1));
    for(const s of sides) {
      if(i>=13) b.quad('#b7c1bc',mp(a,s),mp(c,s),mp([c[0],2.036],s),mp([a[0],2.036],s));
      span(6,j=>b.quad(j===1?'wood:#6a3827':relief,bead(i,s,j),bead(i,s,j+1),bead(i+1,s,j+1),bead(i+1,s,j)));
    }
  });
  // Inlaid suggestion of the reflected window, tied curtains, radiator and stacked frames.
  b.box('#e5e3d9',cx-.185,1.179,-12.521,.445,.636,.006);
  b.box('#e6e1d6',cx-.185,1.168,-12.51,.491,.022,.038);
  for(const s of sides) {
    const x=cx-.185+.109*s;
    for(const d of sides) b.quad('#fffef6',[x-.083,1.48+d*.298,-12.508],[x+.083,1.48+d*.298,-12.508],
      [x+.032,1.48,-12.508],[x-.032,1.48,-12.508]);
    b.box('#cfc8ad',x,1.468,-12.502,.088,.024,.008);
  }
  span(12,i=>b.box('#8f9089',cx-.336+.023*i,.938,-12.512,.017,.19,.021));
  b.box('#dbc6a7',cx-.161,1.19,-12.49,.088,.046,.026);
  b.ball('#345323',cx-.161,1.258,-12.488,.053,.036,.025,7);
  span(3,i=>{
    b.box(i===1?'#8b8b80':dark,cx+.315,1.44+i*.119,-12.518,.122,.092,.008);
    b.box('#757983',cx+.315,1.452+i*.119,-12.51,.094,.069,.009);
  });
  const book=(x,y)=>[cx+x,y,-12.323-(y-top)*.72];
  b.quad('#24212a',book(-.082,top),book(.082,top),book(.082,.989),book(-.082,.989));
  b.quad('#141317',book(-.082,.989),book(.082,.989),[cx+.082,top,-12.55],[cx-.082,top,-12.55]);
  line('#c1bba8',book(-.08,.989),book(.08,.989),.007);
  const cover=(x,y)=>[cx+x,y,-12.321-(y-top)*.72];
  b.quad('#45444b',cover(-.031,.798),cover(.031,.83),cover(.047,.916),cover(-.038,.929));
  b.quad('#747276',cover(.004,.848),cover(.034,.834),cover(.05,.914),cover(.022,.92));
  for(const s of sides) line('#19191c',cover(.021*s,.879),cover(.041*s,.876),.005,.002);
  sign(cx,.96,-12.443,.147,.031,'فروغ فرخزاد','','transparent','#e691ac',0);
  for(const s of sides) {
    const x=cx+.54*s, z=-12.358;
    b.lathe(crystal,x,z,top,[[.103,0],[.117,.012],[.07,.034],[.031,.076],[.024,.231],
      [.081,.251],[.088,.266],[.038,.269],[.051,.336]],10);
    span(7,j=>{
      const a=j*2*PI/7,u=x+.071*sin(a),v=z+.071*cos(a);
      b.lathe('glass:#cfdee0',u,v,top+.078,[[0,0],[.018,.021],[.016,.138],[0,.159]],5);
      line(crystal,[u,top+.229,v],[u,top+.26,v],.004);
    });
    b.lathe(glass,x,z,top,[[.039,.332],[.071,.39],[.073,.48],[.061,.6],[.093,.687]],12);
    span(12,i=>{
      const point=(j,h,r)=>[x+r*sin(j*PI/6),top+h,z+r*cos(j*PI/6)];
      line(crystal,point(i,.686,.093),point(i+1,.686,.093),.004,.004,4);
      for(const d of sides) line(crystal,point(i,.397,.073),point(i+d*2,.528,.071),.002,.002,4);
    });
    b.disc('#ffefca',x,z,top+.34,.016,.016,.235,8);
    b.ball('glow:#ffbd66',x,top+.597,z,.012,.026,.012,6);
  }
}
