// Sana, south ground floor, unit 03: https://sanashoppingcenter.com/profile/goharbin/
// hor-013 is the frontal elevation; Balad review_photo-66159 gives the projection into the mall.
export const section = {
  title: 'Goharbin · suspended jewellery windows', fa: 'ویترین‌های معلق جواهری گوهربین',
  photos: [
    'https://sanashoppingcenter.com/wp-content/uploads/2023/11/hor-013-1024x0-c-default.webp',
    'https://sanashoppingcenter.com/wp-content/uploads/2023/11/hor-002-1024x0-c-default.webp',
    'https://sanashoppingcenter.com/wp-content/uploads/2023/11/hor-001-1024x0-c-default.webp',
    'https://sanashoppingcenter.com/wp-content/uploads/2023/11/hor-003-1024x0-c-default.webp',
    'https://sanashoppingcenter.com/wp-content/uploads/2023/11/hor-007-1024x0-c-default.webp',
    'https://sanashoppingcenter.com/wp-content/uploads/2023/11/hor-004-1024x0-c-default.webp',
    'https://sanashoppingcenter.com/wp-content/uploads/2023/11/hor-024-1024x0-c-default.webp',
    'https://cdn.balad.ir/crowd-images/review-photo/1rSmJUx6OiE0qr.jpg',
  ],
  observed: 'Five blue-lit cases project between champagne uprights, one nearly twice as wide. Pier 3 interrupts the glazing; the double doors sit back on the right. Two spotlights rake the gold lettering among oversized black G reliefs.',
  estimated: 'Scaled from the door leaves. Case depth, jewellery arrangements, monogram curves and lighting are approximations. The interior is cut short behind the counters; only slivers of the adjoining bays are shown.',
  camera: [-1.38, 1.65, 5.67], target: [-.48, 1.88, 0],
};

export function draw(b, sign) {
  const box = (...a) => b.box(...a), sides = [-1, 1], { sin, cos, PI } = Math;
  const brass = 'metal:#d8b576', light = 'metal:#f1dbab', bronze = 'metal:#987139', gilt = 'metal:#ecb047';
  const satin = 'metal:#c6b99b', black = 'metal:#19171a', marble = 'stone:#262328', velvet = 'fabric:#101921';
  const ice = 'glow:#c6f7ff', pane = 'glass:#a0bfca', milk = 'plaster:#eee8df';
  const glass = (x,y,z,w,h) => b.quad(pane,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  function frame(key,x,y,z,w,h,t,d) {
    for (const s of sides) {
      box(key,x,y+(s>0?h-t:0),z,w,t,d);
      box(key,x+s*(w-t)/2,y+t,z,t,h-2*t,d);
    }
  }

  // Polished granite outside, charcoal marble with a double brass key line inside.
  box('stone:#b69c78',0,-.17,3.54,13,.157,6);
  for (let i=0;i<10;i++) for (let j=0;j<5;j++)
    box('stone:#dcc29b',i*1.3-5.85,-.013,1.14+j*1.2,1.295,.013,1.196);
  for (let i=1;i<=360;i++) {
    const x=6.33*sin(i*8.64), z=.57+3.1*(1+sin(i*1.02)), r=.008+.03*sin(i)**4;
    b.quad(i%3?'#b29877':'#78614b',[x-r,.001,z],[x+.6*r,.001,z+r],[x+r,.001,z],[x+.5*r,.001,z-r*.38]);
  }
  box(marble,0,-.16,-3.3,13,.16,7.68);
  for (const t of [0,.16]) {
    b.floor(brass,0,-.63-t,9.3-2*t,.018,.002);
    for (const s of sides) b.floor(brass,s*(4.65-t),-3.63-t/2,.018,6-t,.002);
  }
  box(milk,0,4.2,3.26,13,.14,6.52);
  box(milk,0,3.95,.28,13,.25,.56);
  box('glow:#fff1cf',0,4.17,.75,13,.03,.35);
  box(milk,0,4,1.82,13,.2,1.82);
  for (const s of sides) {
    box(marble,s*5.04,0,-3.45,.2,4.2,6.9);
    box(black,s*5.23,0,-.25,.58,3.95,.77);
    box(milk,s*6.01,0,-1.03,.98,3.95,.18);
    box(black,s*6.01,3.21,-.5,.98,.74,1);
    glass(s*6.01,0,0,.98,3.21);
  }

  // Glimpses through the clear lights above and below each cabinet.
  box(marble,0,0,-6.97,10,3.55,.14);
  box('#363438',0,3.5,-3.5,10,.5,7);
  for (const x of [-4,-2,0,2,4]) {
    box(brass,x,3.45,-3.5,.035,.05,6.7);
    for (const z of [-1.25,-3.4,-5.7]) {
      box(black,x+.23,3.38,z,.11,.12,.11);
      b.floor('glow:#fff4d8',x+.23,z,.077,.077,3.377);
    }
    box(brass,x,0,-6.85,.025,3.47,.05);
    frame(brass,x,1.03,-6.73,.92,1.04,.077,.26);
    box('fabric:#123447',x,1.1,-6.78,.78,.9,.03);
    box(ice,x,1.966,-6.7,.45,.016,.045);
  }
  for (const x of [-3.35,-.28,2.77]) {
    box('#141317',x,0,-3.2,1.27,.77,2.5);
    box(brass,x,.77,-3.2,1.42,.09,2.62);
    box(velvet,x,.86,-3.2,1.33,.034,2.52);
    for (const z of [-4.47,-3.2,-1.93]) for (const s of sides)
      box(brass,x+s*.68,0,z,.052,1.21,.055);
    glass(x,.86,-1.91,1.31,.33);
    for (const s of sides) {
      box(brass,x+s*.68,1.19,-3.2,.06,.05,2.59);
      box(brass,x,1.19,-3.2+s*1.27,1.31,.05,.05);
      box(ice,x,1.176,-3.2+s*1.24,1.28,.014,.025);
      for (let j=0;j<5;j++) box(velvet,x+s*.33,.894,-2.1-j*.39,.43,.045,.27);
    }
    b.floor(pane,x,-3.2,1.3,2.48,1.22);
  }

  // Faceted gold mitres, pierced leaf returns, pools of blue light on the velvet.
  function showcase(x,w,index) {
    const a=w/2, y=1.37;
    for (const s of sides) {
      box(satin,x+s*(a+.012),.049,-.08,.054,2.4,.17);
      box(light,x+s*(a+.012),.05,.011,.014,2.38,.014);
      box(bronze,x+s*(a-.026),.87,.08,.05,1,.34);
      for (let j=0;j<7;j++) for (const k of sides) for (const arc of sides) {
        const p=(t,d)=>[x+s*(a+.004),.87+(j+t)/7,.098+k*(.109*t+arc*d*sin(PI*t))];
        for (let n=0;n<4;n++) {
          const t=n/4,v=t+.25;
          b.quad(arc===s?light:gilt,p(t,.029),p(v,.029),p(v,.016),p(t,.016));
        }
      }
    }
    frame(brass,x,.87,.077,w-.005,1,.067,.357);
    frame(bronze,x,.94,.226,w-.14,.86,.021,.046);
    box('fabric:#102539',x,.938,-.085,w-.14,.864,.024);
    for (let j=0;j<4;j++) {
      const p=(n,t)=>[x+[-1,1,1,-1][n%4]*(a-t),y+[-1,-1,1,1][n%4]*(.5-t),.256+t*.3];
      b.quad([brass,light,'metal:#f8df9f','metal:#bd994f'][j],p(j,0),p(j+1,0),p(j+1,.077),p(j,.077));
    }
    for (const s of sides) {
      const u=x+s*w*.16;
      b.quad('#16425a',[u-.185,.95,-.071],[u+.185,.95,-.071],[u+.048,1.8,-.071],[u-.048,1.8,-.071]);
      box(ice,u,1.776,.22,.084,.013,.046);
    }
    box('fabric:#254358',x,.937,.07,w-.14,.019,.296);
    box('glow:#7cceda',x,.956,.213,w-.181,.005,.014);
    glass(x,.955,.253,w-.174,.83);
    const busts=w>1?[-.32,.32]:[0];
    for (const dx of busts) {
      const u=x+dx, chain=index===2?gilt:ice;
      box(velvet,u,.956,.007,.255,.089,.147);
      b.lathe(index===2?'fabric:#eee4d6':velvet,u,.02,1.045,
        [[.075,0],[.071,.13],[.151,.217],[.145,.304],[.079,.369],[.062,.456],[.065,.482],[0,.482]],16,.62);
      for (const s of sides) {
        const line=[[0,1.265,.121],[.065,1.299,.108],[.118,1.351,.079],[.085,1.416,.041],[.064,1.465,.012]];
        const p=j=>[u+s*line[j][0],line[j][1],line[j][2]];
        for (let j=1;j<line.length;j++) b.rod(chain,p(j-1),p(j),.005,.005,5);
        b.ball(ice,...p(1),.01,.01,.009,5);
        if (index===4 || dx<0) for (let n=0;n<8;n++) {
          const t=n/8;
          b.ball(ice,u+s*t*.119,1.306+.055*t*t,.119-.048*t*t,.008,.008,.007,5);
        }
      }
      b.ball(gilt,u,1.243,.125,.02,.031,.011,7);
      b.ball(index%2?'glow:#40e5e8':ice,u,1.24,.134,.013,.02,.008,6);
    }
    const n=w>1?8:4;
    for (let j=0;j<n;j++) {
      const u=x+(j-(n-1)/2)*(w-.28)/n, h=.04+.024*((j+index)%3);
      box(velvet,u,.956,.159,.089,h,.082);
      b.lathe(j%2?gilt:light,u,.16,.956+h,[[.02,0],[.015,.017],[.02,.024]],7);
      b.ball(ice,u,.98+h,.163,.012,.013,.01,5);
    }
  }
  for (const [l,r] of [[-4.94,-.5],[.5,1.73],[3.72,4.94]]) {
    glass((l+r)/2,.043,-.178,r-l,2.4);
    for (const y of [2.26,2.36]) b.quad('glass:#fff5e0',[l,y,-.172],[r,y,-.172],[r,y+.024,-.172],[l,y+.024,-.172]);
    b.floor('#131217',(l+r)/2,.055,r-l,.057,.003);
    box(satin,(l+r)/2,0,-.08,r-l,.049,.21);
  }
  [[-4.31,.88],[-2.81,1.47],[-1.28,.88],[1.11,.88],[4.34,.88]].forEach(([x,w],i)=>showcase(x,w,i));

  // Glossy centre pier, unit plate and brushed pedal bin.
  box(marble,0,0,-.21,1,2.45,.67);
  sign(-.31,2.2,.13,.177,.22,'','3','#d8cbb8','#302e31');
  b.floor('#151216',0,.352,.583,.418,.003);
  box('#121012',0,0,.334,.51,.092,.35);
  box('metal:#c1b6ab',0,.092,.334,.5,.65,.34);
  box('metal:#e1d7c8',0,.745,.334,.514,.035,.356);
  box(satin,0,.034,.543,.25,.02,.112);
  for (const s of sides) {
    const x=2.58+s*.378;
    const jamb=2.58+s*.808;
    for (const z of [-.865,-.445,0]) box(satin,jamb,0,z,.093,2.445,.1);
    for (const y of [0,2.39]) box(satin,jamb,y,-.43,.094,.055,.87);
    b.quad(pane,[jamb,.05,0],[jamb,.05,-.86],[jamb,2.41,-.86],[jamb,2.41,0]);
    frame(satin,x,.023,-.887,.751,2.36,.1,.091);
    frame(light,x,.116,-.837,.568,2.177,.012,.012);
    glass(x,.113,-.887,.57,2.18);
    for (const y of [.15,1.2,2.17]) box(black,2.58+s*.756,y,-.833,.016,.087,.017);
  }
  box(brass,3.567,0,-.44,.306,2.45,.978);
  box(satin,2.58,2.383,-.463,1.53,.067,.954);
  for (const y of [.99,1.38]) b.rod(gilt,[2.636,y,-.845],[2.685,y,-.734],.014);
  b.lathe(gilt,2.685,-.734,.914,[[0,0],[.019,.02],[.012,.05],[.015,.46],[.022,.49],[0,.51]],10);
  box('#962055',2.776,1.276,-.828,.133,.097,.005);

  // Double G cutouts stand in relief, cropped by the top and bottom of the black frieze.
  box('#302d2c',0,2.45,-.08,9.9,1.5,.51);
  const letters=[[-4.7,3.46,.32],[-4.15,3.48,.35],[-3.46,3.66,.44],[-2.39,3.92,.52],[-1.42,3.91,.68],
    [-4.49,2.68,.56],[-4.21,2.81,.39],[-3.52,2.75,.31],[-2.66,3.02,.55],[-2,2.59,.41],
    [1.18,3.89,.49],[1.59,3.79,.4],[2.62,3.9,.47],[3.33,3.49,.47],[4.5,3.7,.85],
    [1.57,2.65,.43],[2.14,3.08,.46],[2.87,2.69,.32],[3.96,2.71,.41]];
  letters.forEach(([x,y,r],i)=>{
    const z=.209+i*.0027;
    for (const k of [1,.76]) {
      const p=(t,d,h)=>[Math.min(4.947,x+.84*(r*k-d)*cos(t)),Math.max(2.455,Math.min(3.945,y+(r*k-d)*sin(t))),h];
      for (let j=0;j<22;j++) {
        const t=.54+(2*PI-.54)*j/22, v=.54+(2*PI-.54)*(j+1)/22;
        const a=p(t,0,z), c=p(v,0,z), d=p(v,.046,z), e=p(t,.046,z);
        if (a[1]===c[1] && c[1]===d[1] && d[1]===e[1]) continue;
        b.quad('#211f20',a,c,d,e);
        b.quad('#0b0a0a',p(t,0,.175),p(v,0,.175),c,a);
        b.quad('#111011',p(t,.046,.175),p(v,.046,.175),d,e);
      }
    }
    const bar=Math.min(.94*r,4.945-x+.13*r);
    box('#211f20',x-.13*r+bar/2,y-.022,(z+.175)/2,bar,.05,z-.173);
  });
  for (const s of sides) {
    b.rod(black,[s*1.16,2.6,.175],[s*1.16,2.62,.345],.022,.026);
    b.rod(black,[s*1.17,2.6,.36],[s*1.096,2.661,.297],.047,.048,10);
    b.ball('glow:#fff4bf',s*1.094,2.664,.295,.032,.03,.031,7);
  }
  sign(-.12,3.29,.205,1.92,.67,'گوهربین','','transparent','#ffdc82');
  sign(.23,2.856,.207,1.14,.28,'','Goharbin','transparent','#ffe8a8');
}
