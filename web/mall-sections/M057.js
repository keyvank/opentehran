// Balad: HyperMe Ekbatan (1hDk3QLQI4DtVI), poi_photo-307554.
// The same window bay before completion: Mega Mall (5vKUOvvLsgGUNM), poi_photo-3763653.
export const section = {
  title: 'HyperMe side · sliding doors and trolley queue',
  fa: 'ورودی سمت هایپرمی و ردیف چرخ‌های خرید',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/1hDk3QLQI4DtVI-4a85a41a523844eaa870feff535283f7.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/40a7be210aea40f2b81f10168e6a4df2-image_pickera2761886-8c76-449e-a07b-0846f2d275f5.jpg'
  ],
  observed: 'Two open passages between silver-framed panes with yellow bands and blue notices. A rounded silver apron under five dark window lights, paired lamps on outriggers, low planted islands and a line of red-handled trolleys on the left.',
  estimated: 'The HyperMe gallery shows the outside approach, not a separate shopfront inside. Scale from pedestrians and carts. The apron profile, trolley count, planting and shallow view into the lit passage are estimates. Notice text is illegible.',
  camera: [-0.9, 1.82, 10.15], target: [0, 2.23, 0.6]
};

export function draw(b) {
  const box = (...args) => b.box(...args), rod = (...args) => b.rod(...args);
  const silver = 'metal:#c8cbd0', rail = 'metal:#e3e5e2', steel = 'metal:#899099';
  const seam = 'metal:#464750', rubber = '#25242c', red = '#b02a3b', sides = [-1, 1];
  const pane = (key, x, y, z, w, h) => b.quad(key,
    [x-w/2,y,z], [x+w/2,y,z], [x+w/2,y+h,z], [x-w/2,y+h,z]);

  // Pale paved apron meeting the redder forecourt, flanked by low planting.
  box('concrete:#79777b', 0,-.18,6, 25.3,.175,12);
  for (let i = -11; i <= 11; i++) for (let j = 0; j < 15; j++) {
    const stone = j >= 7 ? ['#a88679','#ad8a80','#a28279'] : ['#b2b0b0','#afafb3','#b7b6b9'];
    b.floor('stone:' + stone[(i+22+j*j)%3], i*1.1,.375+j*.75, 1.09,.742,0);
  }
  for (const s of sides) {
    b.floor('stone:#64646a', s*6.05,2.62, .05,5.24,.003);
    const x = s*8.95;
    b.disc('stone:#d8cebb', x,2.57,0, 2.72,1.14,.11,32);
    b.disc('concrete:#51473d', x,2.57,.108, 2.62,1.05,.012,32);
    for (let i = -2; i <= 2; i++) {
      b.ball(i%2 ? '#526039' : '#40512e', x+i, .49,2.3, .25,.41+.04*i,.27,8);
      for (let k = 0; k < 3; k++) b.ball(k === 1 ? '#697962' : '#586859',
        x+i*.85+.28*(k-1), .28, 2.8+.25*Math.cos(i+k), .34,.23+.045*k,.33,6);
    }

    // Three distinct depths: coursed base, panel field and proud window jamb.
    box('stone:#24252c', s*8.8,0,-.23, 7.7,.76,1.13);
    box('stone:#817876', s*8.8,.76,-.22, 7.7,.16,1.23);
    box('concrete:#9c928a', s*8.8,.92,-.27, 7.7,1.68,.9);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++)
      box('stone:#e0d4c6', s*(5.5+1.1*i),.92+.42*j,.22, 1.094,.413,.105);
    box(steel, s*8.8,2.6,-.13, 7.7,8.1,1.08);
    for (let j = 0; j < 3; j++) {
      box(silver, s*5.45,2.61+2.7*j,.72, .995,2.68,.69);
      for (let i = 0; i < 5; i++)
        box('metal:#cfd3db', s*(6.62+1.34*i),2.61+2.7*j,.48, 1.326,2.68,.17);
    }

    // Cantilevered twin light heads and tapered bracket cheek plates.
    const u = s*5.45;
    box(seam, u,5.04,1.08, .27,.76,.08);
    for (const dx of [-.09,.09]) {
      const a = u+dx;
      b.quad(silver, [a,5.06,1.1],[a,5.18,2.26],[a,5.31,2.26],[a,5.78,1.1]);
      rod(rail, [a,5.78,1.1],[a,5.31,2.26], .024);
    }
    rod(seam,[u-.86,5.27,2.24],[u+.86,5.27,2.24],.035);
    for (const dx of [-.87,.87]) {
      b.lathe(steel,u+dx,2.24,5.19, [[0,0],[.21,0],[.225,.09],[.145,.17],[0,.18]],12,1.42);
      b.disc(s*dx > 0 && s > 0 ? 'glow:#d6f5ff' : 'glow:#fff1c8',u+dx,2.24,5.16,.19,.27,.04,12);
    }
  }
  // A sliver of the projecting copper-coloured frame on the right.
  box('metal:#995b3d', 11.08,4.48,1.06, 3.14,6.22,1.07);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++)
    box('metal:#ce8a63',9.93+.84*i,4.49+j*1.55,1.65,.83,1.54,.18);
  box('stone:#ede5d8',11.92,4.49,1.59,1.45,6.2,.09);

  // The rolled lower lip of the tall smoke-glass bay.
  box(seam,0,3.98,-.38,9.9,6.72,.84);
  const lip = (x,t) => [x,5.8-1.83*Math.cos(t),.04+.95*Math.sin(t)];
  for (let j = 0; j < 18; j++) {
    const t = j*Math.PI/36, v = (j+1)*Math.PI/36;
    b.quad(j < 5 ? steel : silver,lip(-4.95,t),lip(4.95,t),lip(4.95,v),lip(-4.95,v));
  }
  box(rail,0,5.8,.56, 9.9,.14,1.04);
  for (let i = -2; i <= 2; i++) for (const [y,h] of [[5.94,1.64],[7.58,3.12]]) {
    box(i%2 ? 'metal:#373948' : 'metal:#303341',i*1.98,y,.35,1.96,h-.02,.53);
    pane('glass:#464859',i*1.98,y,.65,1.95,h-.025);
  }

  // A short, shadowed threshold with the warmer band of light beyond.
  box('stone:#504e50',0,-.16,-3.6, 11,.16,7.2);
  box('plaster:#918675',0,3.93,-3.62, 11,.16,7.2);
  box('stone:#61574b',0,0,-7.2, 11,4,.15);
  for (const s of sides) {
    box('stone:#baad97',5.26*s,0,-3.91,.54,4,6.25);
    box('stone:#807665',.76*s,0,-4.65,.72,3.94,.76);
    box('stone:#dfc59c',3.04*s,0,-7.08,3.16,3.8,.12);
    for (let i = 0; i < 4; i++) {
      box(i%2 ? 'metal:#685649' : 'metal:#3f3934',s*(1.9+i*.76),0,-6.93,.11,3.45,.19);
      box('glow:#ffdfaa',s*2.9,3.84,-2.62-i*1.4,3.95,.095,.15);
    }
    box('glow:#ffe6b4', s*3.04,3.25,-6.91,3.12,.065,.09);
  }

  // Each slider is parked over a fixed pane; leave both passages open.
  box(seam,0,2.54,.03, 9.9,.16,.28);
  box(rail,0,2.59,.18, 9.9,.095,.07);
  box(silver,0,3.78,0, 9.9,.19,.34);
  for (const x of [-4.91,0,4.91]) box(rail,x,0,.03,.075,3.86,.18);
  for (const s of sides) {
    pane('glass:#958b7e',s*2.475,2.7,.015,4.87,1.08);
    box(rubber,2.475*s,2.57,.24, .24,.095,.092);
    b.floor(steel,2.475*s,.06,4.92,.3,.004);
    for (const x of [.825*s,4.125*s]) {
      pane('glass:#75868d',x,.08,.04,1.57,2.4);
      for (const z of [-.045,.14]) {
        for (const dx of [-.79,.79]) box(rail,x+dx,.03,z,.06,2.49,.067);
        for (const y of [.03,2.44]) box(silver,x,y,z,1.55,.085,.075);
      }
      box('#ccc254',x,1.17,.085,1.55,.083,.012);
      box('#828c41',x,1.17,.093,1.55,.014,.008);
    }
    const x = s*1.07;
    pane('#d8eff3',x,1.36,.1,.76,.45);
    pane('#3999bf',x-.15,1.38,.104,.43,.39);
    pane('#296699',x-.15,1.59,.108,.43,.085);
    pane('#76c6db',x+.21,1.41,.108,.29,.12);
    pane('#fffef3',s*.67,1.82,.1,.46,.32);
    for (let j = 0; j < 3; j++) pane('#abaeb1',s*.67,1.9+.064*j,.104,.32,.014);
  }

  // Taper both the chassis and wire basket so successive carts can nest.
  function cart(x,z,angle) {
    const c = Math.cos(angle), d = Math.sin(angle);
    const p = (a,y,w) => [x+c*a-d*w,y,z+d*a+c*w];
    const tube = (a,e,r=.014,key=rail) => rod(key,a,e,r,r,5);
    for (const s of sides) {
      for (const a of [-.35,.35]) {
        const w = s*(a < 0 ? .26 : .172);
        rod(rubber,p(a,.065,w-.022),p(a,.065,w+.022),.065,.065,8);
        rod(steel,p(a,.065,w-.026),p(a,.065,w+.026),.033,.033,6);
        tube(p(a,.07,w),p(a+.042,.19,w),.022,steel);
      }
      tube(p(-.34,.19,s*.26),p(.41,.19,s*.17),.019);
      tube(p(-.34,.18,s*.26),p(-.51,1.01,s*.294),.019);
      tube(p(-.31,.19,s*.26),p(.26,.55,s*.216),.016);
      tube(p(-.51,1.01,s*.294),p(-.33,.91,s*.29),.023,red);
      const side = (t,h) => p(-.36+.84*t,.49+.07*t+h*(.43-.13*t),s*(.29-.08*t));
      for (const h of [0,1]) tube(side(0,h),side(1,h),.011);
      for (let i = 0; i <= 14; i++) {
        const t = i/14;
        b.quad(steel,side(t,0),side(t+.01,0),side(t+.01,1),side(t,1));
      }
      for (const h of [.24,.49,.74]) b.quad(rail,side(0,h),side(1,h),side(1,h+.022),side(0,h+.022));
      tube(side(0,0),side(0,1),.01);
    }
    tube(p(-.51,1.01,-.31),p(-.51,1.01,.31),.027,red);
    tube(p(.39,.19,-.17),p(.39,.19,.17),.018);
    for (let i = -4; i <= 4; i++) {
      const w = i*.05;
      b.quad(rail,p(.48,.56,w),p(.48,.56,w+.009),p(.48,.86,w+.009),p(.48,.86,w));
      b.quad(steel,p(-.36,.49,w*1.4),p(.48,.56,w),p(.48,.56,w+.009),p(-.36,.49,w*1.4+.009));
    }
    for (const h of [.56,.66,.76,.86]) tube(p(.48,h,-.21),p(.48,h,.21),.008);
    b.quad(red,p(.49,.59,-.18),p(.49,.59,.18),p(.49,.84,.18),p(.49,.84,-.18));
    b.quad('#f4ece2',p(.494,.59,-.18),p(.494,.59,.18),p(.494,.76,.18),p(.494,.65,-.18));
  }
  for (let i = 0; i < 14; i++) cart(-3.96+.235*i,4.62,0);
  cart(.38,4.46,1.29);
}
