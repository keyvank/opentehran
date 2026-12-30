export const section = {
  title: 'Punak approach · blue basin and planted terraces',
  fa: 'پیش‌فضای بوستان در پونک؛ آب‌نما و باغچه‌های پلکانی',
  // Balad, مجتمع تجاری بوستان, Punak Shomali, poi_photo-1124203.
  photos: ['https://cdn.balad.ir/crowd-images/all/original/3409f058c5704ecaad059b6fea6f09ad-ei_1661605045577.jpg'],
  observed: 'A still pool with a silver standpipe runs between blue relief walls. Paired pipes follow the right return. Tan coping, banks of burgundy leaves and four blue ledges frame the view to the bilingual welcome board under nested glass arches.',
  estimated: 'Scaled from the sliding doors. Pool lip, bed plans, paving, approach length and glazing setbacks are estimates. HOLIDAY is pieced together from two cropped posters. The street edge is outside the photograph.',
  camera: [0, 1.65, 8.45], target: [0, 3.48, 0]
};

export function draw(b, sign) {
  const {sin, cos, PI, hypot} = Math, sides = [-1, 1];
  const iron = 'metal:#35424a', silver = 'metal:#c2cacc', blue = 'concrete:#408bcb';
  const pipe = 'metal:#3478ae', coping = 'stone:#c4b498', soil = 'stone:#473832';
  let seed = 171;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const line = (k, a, c, r) => b.rod(k, a, c, r, r, 5);
  b.box('tile:#bcb9af', 0, -.2, -3.5, 38, .2, 25);
  b.floor('stone:#948f85', 0, .28, 9.22, 7.44, .005);
  b.box(coping, 0, 0, 1.05, 8.48, .16, 5.54);
  b.floor('metal:#517882', 0, 1, 8.14, 5.24, .167);
  // Broken blue reflections below the steps, in the channel and across the near apron.
  for (let i = 0; i < 145; ++i) {
    const z = .08 + 3.48 * rand(), x = (rand() - .5) * (z > 2.48 ? 7.1 : 1.73);
    const w = .045 + .37 * rand(), y = .168 + rand() * .004;
    b.quad(['#758f92','#90b3b7','#294f62','#4d8bb1'][i % 4],
      [x-w,y,z], [x+.1,y,z-.03], [x+w,y,z], [x,y,z+.016]);
  }
  b.floor('glass:#78adcc', 0, 1, 8.14, 5.24, .175);
  for (const x of [0, .048]) line(silver, [x,.16,1.69], [x,.645,1.69], .016);
  b.disc(iron, 0, 1.69, .61, .032, .032, .02, 10);
  line(silver, [0,.62,1.69], [.17,.62,1.69], .015);
  b.disc('metal:#ae9165', .17, 1.69, .591, .026, .026, .066, 8);
  for (let j = 0; j < 4; ++j) {
    const z = -.12 - .36*j, y = .30 + .18*j;
    b.box(blue, 0, .16, z-.2, 3.04, y-.16, .4);
    b.box('stone:#265e91', 0, y-.072, z, 3.04, .03, .028);
    b.box('stone:#6ca9da', 0, y-.045, z, 3.08, .055, .074);
    for (let i = 0; i < 12; ++i) b.floor(i%4 ? '#437fa7':'#86b7d3', (i-5.5)*.24, z-.15, .12, .29, y+.002);
  }
  b.box(blue, 0, 0, -2.32, 8.74, .82, 1.54);
  b.box(soil, 0, .82, -2.32, 8.6, .045, 1.46);
  for (let i = -10; i <= 10; ++i) b.box(coping, i*.42, .82, -1.53, .415, .106, .22);

  // Mitered beds. Follow the chamfers with separate coping stones and exposed water lines.
  const plan = [[1.48,-1.55],[.87,1.88],[.97,2.18],[1.36,2.36],[3.57,2.36],
    [3.87,2.45],[4.21,2.45],[4.37,2.22],[4.37,-1.55]];
  const normal = plan.map(([x,z],i) => {
    const [u,v] = plan[(i+1)%plan.length], len = hypot(u-x,v-z);
    return [(z-v)/len,(u-x)/len];
  });
  const miter = normal.map(([a,c],i) => {
    const [u,v] = normal[(i+plan.length-1)%plan.length], scale = 1/(1+a*u+c*v);
    return [(a+u)*scale,(c+v)*scale];
  });
  for (const s of sides) {
    plan.forEach(([x,z],i) => {
      const next = (i+1)%plan.length, [u,v] = plan[next], len = hypot(u-x,v-z);
      const blend = (t,j) => (1-t)*miter[i][j]+t*miter[next][j];
      const at = (t,y,d=0) => [s*(x+(u-x)*t+blend(t,0)*d),y,z+(v-z)*t+blend(t,1)*d];
      b.quad(i<6 ? blue:coping, at(0,0),at(1,0),at(1,.48),at(0,.48));
      b.quad(soil, at(0,.466),at(1,.466),[s*2.7,.466,.3],[s*2.7,.466,.28]);
      b.quad('stone:#245387',at(0,.426,.001),at(1,.426,.001),at(1,.46,.001),at(0,.46,.001));
      const n = Math.ceil(len/.46);
      for (let j = 0; j < n; ++j) {
        const a = j/n, c = (j+1)/n, y = .562 + .011*rand();
        const cap = (t,d,h=y) => at(t,h,d);
        const k = j%3 ? coping : 'stone:#b3a68e';
        b.quad(k, cap(a,-.135),cap(c,-.135),cap(c,.04),cap(a,.04));
        for (const d of [-.135,.04]) b.quad(k, cap(a,d),cap(c,d),cap(c,d,.46),cap(a,d,.46));
      }
      if (s>0 && i<6) for (const h of [.31,.401]) {
        line(pipe, at(0,h,.024),at(1,h,.024),.023);
        if (i===5) line(pipe, at(1,h,.024),at(1,.122,.024),.023);
      }
      if (s<0 && i<5) for (let j = 0; j < 3; ++j) for (let t=.06; t<len-.03; t+=.117) {
        const p = (t+.032*rand())/len, h = .217+j*.09+.025*rand(), w = (.035+.021*rand())/len;
        const m = at(p,h+.011,.026), l = at(p-w,h,.002), r = at(p+w,h,.002);
        b.quad('stone:#599ad2', l, at(p,h+.045,.003),r,m);
        b.quad('stone:#3374a9', l,m,r,at(p,h-.043,.003));
      }
    });
  }

  // Dark shrub hearts with spirals of folded leaves, then two taller fans of sword leaves.
  const red = ['#522637','#722c42','#963949','#ad5859'], green = ['#48522b','#638239','#859247','#9eab52'];
  function shrub(x,y,z,h,r,colors) {
    b.lathe(colors[0],x,z,y,[[r*.43,0],[r,h*.48],[r*.67,h*.82],[.02,h]],6);
    for (let i=0; i<30; ++i) {
      const a=i*2.4+x+z, f=i/30, d=r*(1.02-f*f*.66), w=.05+.055*rand();
      const p=(u,v,t=0)=>[x+cos(a)*d*u-sin(a)*t,y+h*(.035+.91*f)+v,z+sin(a)*d*u+cos(a)*t];
      const root=p(.37,-.13), tip=p(1.46,.035+rand()*.125), ridge=p(1,.095);
      const tone=Math.floor(rand()*1.7+f*1.25);
      for(const s of sides) b.quad(colors[tone+(s>0?1:0)],root,p(.93,.04,w*s),tip,ridge);
    }
  }
  for (const s of sides) {
    for(let i=0; i<5; ++i) for(let j=0; j<5; ++j) {
      const z=1.93-j*.75+.1*rand(), x=1.31+i*.66+j*.085+.17*rand(), lime=i===0 && j%2===0;
      shrub(s*x,.465,z,(lime ? .39 : .64)+.39*rand(),.36+.08*rand(),lime?green:red);
    }
    for (let j=0; j<8; ++j) shrub(s*(.29+j*.53),.86,-2.16+.42*rand(),.2+.65*Math.sin(j*.48)**2,.35,j===5?green:red);
    const x=s*2.84, h=s<0?1.38:1.17;
    for(let i=0; i<36; ++i) {
      const a=2.4*i, t=.15+.98*i/36, length=.77+.31*rand();
      const leaf=(f,d,w)=>[x+sin(t)*cos(a)*length*f-sin(a)*w,h+cos(t)*length*f+d,-2.35+sin(t)*sin(a)*length*f+cos(a)*w];
      for(const s of sides) b.quad(s>0?'#84773e':'#504c2d',leaf(0,-.3,0),leaf(.42,0,.052*s),leaf(1,0,0),leaf(.47,.044,0));
    }
  }

  // Reflected sky and alternating deep reveals in the faceted entrance beyond the garden.
  b.floor('stone:#89877d',0,-12.5,37,5,.008);
  const ribs = [[8.9,0],[7.54,0],[7.54,.81],[6.26,.81],[6.26,1.55],[5,1.55],
    [5,2.34],[3.9,2.34],[3.9,3],[2.25,3],[.93,3]];
  const spring = 7.58;
  const arch = ([r,d],i) => {
    const a=PI*i/11;
    return [-r*cos(a),spring+1.068*r*sin(a),-12.47-d];
  };
  for (let j=1; j<ribs.length; ++j) {
    const outer=ribs[j-1], inner=ribs[j], recess=outer[0]===inner[0];
    for(let i=0;i<11;++i) {
      const a=arch(outer,i), c=arch(outer,i+1), d=arch(inner,i+1), e=arch(inner,i);
      b.quad(recess?'metal:#455056':i%3?'metal:#b9cbce':'metal:#adbec3',a,c,d,e);
      line(iron,a,c,.067); line(iron,a,e,.037);
      if(i===10) line(iron,c,d,.037);
      if(j===1) line('metal:#887e67',a,c,.101);
      if(j===10) {
        line(iron,e,d,.082);
        b.quad('metal:#bcc4bc',e,d,[d[0],spring,d[2]],[e[0],spring,e[2]]);
      }
    }
    for (const s of sides) {
      const col = ([r,d],i) => [s*r,i*spring/6,-12.47-d];
      line(iron,col(outer,0),col(outer,6),.072);
      for (let i=0; i<6; ++i) {
        const a=col(outer,i),c=col(inner,i);
        b.quad(recess?'metal:#455459':['#3e5150','#5b6860','#939c91','#b6b7a3','#bec2b2','#c6cdc4'][i],
          a,c,col(inner,i+1),col(outer,i+1));
        line(iron,a,c,.043);
      }
    }
  }
  b.box('metal:#b8c2bc',0,0,-15.54,1.86,spring,.105);
  for (const s of sides) {
    b.box(iron,s*.93,0,-15.46,.13,spring,.12);
    const bays=[[6.6,11.86],[9.35,11.86],[9.9,13.43],[9.9,13.43],[11.3,13.43],
      [12.69,13.43],[14.04,12.12],[15.4,10.8],[17,10.8],[18.7,10.8]];
    const p=(j,k)=>[s*bays[j][0],k<4?k*2.42:bays[j][1]-(6-k)*(bays[j][1]-7.26)/3,j<3?-14.7:-13.71];
    for(let i=1;i<bays.length;++i) {
      for (let k=0;k<6;++k) {
        b.quad(i===3?iron:['#415456','#687775','#acb5a9','#b5c5bf','#adc4ca','#aec7c9'][k],
          p(i-1,k),p(i,k),p(i,k+1),p(i-1,k+1));
        line(iron,p(i-1,k+1),p(i,k+1),.061);
      }
      line(iron,p(i,0),p(i,6),.084);
    }
  }

  // Two advertising panels at the edges of the photograph.
  for (const s of sides) {
    const x = s*11.18;
    b.floor('stone:#8c8a83',x,-8.51,2.12,1.05,.011);
    b.box(iron,x,0,-8.29,1.92,.1,.52);
    b.box('#242631',x,.1,-8.29,1.84,2.77,.14);
    for(const side of sides) b.box(silver,x+.92*side,.1,-8.29,.032,2.79,.16);
    sign(x,2.36,-8.19,1.72,.39,'','HOLIDAY','transparent','#fafafa');
    for(let i=0;i<6;++i) b.box(i===0?'#ab2635':'#e1e2e0',x-.76+i%3*.13,2.59+(i%2)*.12,-8.208,.095,.09,.024);
    const print = (a,y) => [x+a,y-s*.4*Math.abs(a),-8.198];
    for(let i=0;i<16;++i) for(const side of sides) {
      const y=2.09-i*.108, w=side*(i<5?.795:.57);
      b.quad(s<0?'#b83063':i%3?'#652739':'#ede7dd',print(0,y),print(w,y),print(w,y-.11),print(0,y-.11));
    }
  }

  // Twin sets of sliders and a dark open passage below the blue-and-white welcome fascia.
  b.box('#18211f',0,0,-15.26,9.34,3.26,.15);
  b.box(iron,0,2.93,-13.27,9.51,.19,3.92);
  for (const s of sides) {
    const x=2.75*s;
    b.box('glass:#456065',x,0,-11.91,3.66,2.94,.035);
    b.box(silver,x,2.17,-11.82,3.68,.22,.13);
    b.box(iron,x,2.33,-11.72,.35,.08,.08);
    for(let i=-2;i<=2;++i) b.box(silver,x+i*.915,.01,-11.84,.063,i%2?2.16:2.91,.094);
    for(const y of [.04,1.01,1.14,1.26,2.9]) b.box(silver,x,y,-11.87,3.64,.066,.028);
    for(let i=0;i<3;++i) b.box('glow:#ffefc2',x,2.89,-12-i*1.29,.55,.055,.32);
  }
  b.box(iron,0,3.11,-11.88,9.26,1.92,.52);
  b.box('#283c62',0,3.16,-11.59,9.17,1.81,.08);
  for(let i=0;i<20;++i) {
    const edge=t=>[-4.58+t*.458,4.23+.6*cos(PI*t/16),-11.54];
    b.quad('#d9dcd4',edge(i),edge(i+1),[edge(i+1)[0],4.96,-11.54],[edge(i)[0],4.96,-11.54]);
    line('#668db9',edge(i),edge(i+1),.042);
  }
  const logo=[[-4.17,3.56],[-3.97,4.25],[-3.63,4.69],[-3.18,4.79],[-3.01,4.58],[-3.12,4.31],
    [-3.88,4.06],[-3.24,4.24],[-3.07,4.02],[-3.25,3.73],[-3.58,3.66],[-4.03,3.91],[-4.17,3.56]];
  for(let i=1;i<logo.length;++i) line(silver,[...logo[i-1],-11.45],[...logo[i],-11.45],.043);
  line(silver,[-3.35,4.76,-11.45],[-3.68,3.7,-11.45],.041);
  sign(3.28,4.65,-11.39,1.92,.36,'خوش آمدید','','transparent','#946425');
  sign(.03,4.05,-11.4,5.75,.72,'مجتمع تجاری اداری بوستان','','transparent','#815322');
  sign(0,4.09,-11.36,5.75,.72,'مجتمع تجاری اداری بوستان','','transparent','#ffcd65');
  sign(0,3.48,-11.39,5.76,.36,'','WELCOME TO BUSTAN SHOPPING CENTER','transparent','#ffe276');
}
