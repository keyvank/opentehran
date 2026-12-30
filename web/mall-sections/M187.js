export const section = {
  title: 'Third-floor galleries by the balloon window',
  fa: 'راهروهای طبقهٔ سوم کنار ویترین بادکنک‌ها',
  photos: [
    // Balad, Pasaj-e Ghaem, Tajrish: poi_photo-280026 (view across the slot),
    // poi_photo-280027 (stacked gallery edges), poi_photo-280025 (rail returns).
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-572dd4bce6764d1d839c69132b6cc4b5.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-613bc3030e114ccb866e38d1a6afe54f.png',
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-5a5dde1e9a594b90b9fc2f749cc8abfa.png'
  ],
  observed: 'A long narrow opening separates parallel walks. Bronze-tinted panels, paired bright tubes and square posts run past the lit bag and shoe shelves. A dark overhead board with an amber 3 faces the walk at the balloon display.',
  estimated: 'Widths and level heights scaled from the handrail. The near-side shop backs and glimpses of adjacent floors are simplified; shelf stock and pictograms are approximate. Only the visible NAZ fragment is shown.',
  camera: [1.37, 1.62, 4.32], target: [-1.76, .66, -.94]
};

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  const steel = 'metal:#b9bdbe', glint = 'metal:#eff1ef', dark = 'metal:#484441';
  const white = 'plaster:#f6f5f2', black = 'metal:#242328', bronze = 'glass:#734b32';
  const light = 'glow:#fffdf1', gold = 'metal:#c39753', cream = 'wood:#e5c597';
  const sides = [-1, 1], pitch = 3.2;
  const tube = (m, a, c, r, n = 6) => b.rod(m, a, c, r, r, n);
  const pane = (m, x, z, dx, dz, y, h) => b.quad(m, [x,y,z], [x+dx,y,z+dz], [x+dx,y+h,z+dz], [x,y+h,z]);

  // Floor returns leave a 1.56 x 10.8 m opening. Marble courses run along the slot.
  box(white, 0, 6.04, 0, 5.6, .18, 14.4);
  box('stone:#b9aea3', 0, -3.4, 0, 5.6, .2, 14.4);
  for (const s of sides) {
    for (const y of [0, pitch]) {
      box(white, s*1.77, y-.36, 0, 1.98, .35, 14.4);
      box(white, 0, y-.36, s*6.3, 1.56, .35, 1.8);
      box(steel, s*.78, y-.346, 0, .012, .04, 10.8);
      box(steel, 0, y-.346, s*5.4, 1.56, .04, .012);
    }
    const stone = ['stone:#e7e5df','stone:#e1dfdc','stone:#eeede7','stone:#deddd9','stone:#ebeae8'];
    for (let i=0; i<6; i++) for (let j=0; j<24+(i%2); j++) {
      const z = .6*j - 7.2 - (i%2)*.3, start = Math.max(-7.2,z), end = Math.min(7.2,z+.6);
      b.floor(stone[(i*3+j*j+j)%5], s*(.945+.33*i), (start+end)/2, .327, end-start-.003, 0);
    }
    for (let i=-2; i<=2; i++) for (let j=0; j<3; j++)
      b.floor(stone[i+2], .312*i, s*(5.7+.6*j), .309, .597, 0);
    for (let j=-3; j<=3; j++) {
      b.disc(steel, s*1.76, j*2, 2.826, .102, .102, .016, 12);
      b.disc(light, s*1.76, j*2, 2.822, .084, .084, .006, 12);
    }
    // Receding windows above, below, and on the camera side of the walk.
    for (const y of [-pitch,0,pitch]) {
      if (y===0 && s<0) continue;
      box(dark, s*2.85, y, 0, .16, 2.85, 14.4);
      box(white, s*2.76, y+2.35, 0, .09, .49, 14.4);
      for (let j=0; j<8; j++) {
        const z = (j-3.5)*1.8;
        box(j%3 ? 'stone:#968474' : 'stone:#d1beb0', s*2.76, y+.14, z, .04, 2.21, 1.74);
        pane('glass:#a8b4b8', s*2.72, z-.87, 0, 1.74, y+.14, 2.21);
        box(black, s*2.73, y, z-.88, .08, 2.36, .05);
        box(light, s*2.718, y+2.26, z, .014, .017, 1.64);
      }
    }
  }
  box('plaster:#d1c7bb', 0, -pitch, 7.29, 5.6, 9.24, .18);
  box('stone:#9a8370', 0, -pitch, -7.54, 6.95, 9.24, .14);
  for (const y of [0,pitch]) box(white,0,y-.36,-7.34,5.6,.36,.28);
  for (const y of [-pitch,pitch]) for (const x of [-1.8,0,1.8]) {
    box(black,x,y,-7.39,1.79,2.52,.17);
    box('glass:#c3b4a1',x,y+.16,-7.29,1.71,2.04,.02);
    box(light,x,y+2.42,-7.28,1.67,.04,.05);
  }

  // Stainless rails with bent elbows and plate-mounted glass clamps.
  for (const y of [0,pitch]) for (const s of sides) {
    const post = (x,z) => {
      box(steel, x, y, z, .048, 1.073, .049);
      if (y) return;
      b.floor('stone:#afa69d', x+.012, z+.012, .133, .143, .002);
      box(dark, x, .003, z, .104, .015, .104);
      box(steel, x, .018, z, .09, .033, .09);
      for (const h of [.14,.765]) {
        box(dark, x, h, z, .061, .044, .115);
        box(glint, x, h+.003, z, .064, .038, .107);
      }
    };
    for (let j=-4; j<=4; j++) post(s*.9,j*1.2);
    for (const t of sides) post(t*.52,s*5.52);
    pane(bronze, s*.9, -5.39, 0, 10.78, y+.077, .774);
    pane(bronze, -.77, s*5.52, 1.54, 0, y+.077, .774);
    for (const h of [.074,.85]) {
      box(steel, s*.9, y+h, 0, .021, .015, 10.8);
      box(steel, 0, y+h, s*5.52, 1.56, .015, .021);
    }
    for (const [h,r] of [[y+1.035,.032],[y+.916,.017]]) {
      tube(steel, [s*.9,h,-5.4],[s*.9,h,5.4], r, 12);
      tube(steel, [-.78,h,s*5.52],[.78,h,s*5.52], r, 10);
      for (const t of sides) {
        const arc = a => [s*(.78+.12*Math.cos(a)), h, t*(5.4+.12*Math.sin(a))];
        for (let j=0; j<4; j++) tube(steel,arc(j*Math.PI/8),arc((j+1)*Math.PI/8),r);
      }
      if (!y) for (const t of sides) {
        pane(glint, s*.9+t*r*.8,-5.4,0,10.8,h+.55*r,.21*r);
        pane(dark, s*.9+t*r,-5.4,0,10.8,h-.21*r,.24*r);
      }
    }
  }

  // Opposite windows: stepped shoe stands and top row of handled bags.
  const leather = ['#32272a','#b75028','#252329','#f1dfbf','#683323','#211d21','#9f8871'];
  box(cream, -3.53, 0, 0, .1, 2.86, 14.4);
  box(white, -3.13, 2.82, 0, .75, .1, 14.4);
  for (const z of [-7.16,-5.53,-3.39,-.19,3.01,5.16,7.16]) {
    box(black, -2.78, 0, z, .135, 2.84, .1);
    box('wood:#9e7854', -3.16, 0, z, .61, 2.8, .045);
  }
  box('metal:#9d805e', -3.12, 0, 0, .73, .22, 14.4);
  pane('glass:#eddac1', -2.77,-7.2,0,14.4,.22,2.58);
  for (const [z,w] of [[-6.35,1.56],[-4.46,2.05],[-1.79,3.08],[1.41,3.08],[4.09,2.05],[6.16,1.92]]) {
    for (const h of [.55,.94,1.33,1.72]) {
      box('wood:#fae4be', -3.19,h,z,.56,.052,w);
      box('glow:#ffdf9a', -2.93,h-.022,z,.03,.022,w-.06);
    }
    for (const t of sides) {
      b.disc(steel,-3,z+t*w*.32,2.7,.063,.063,.126,8);
      b.disc(light,-3,z+t*w*.32,2.696,.05,.05,.007,8);
    }
    if (w<3) {
      for (let i=0; i<15; i++) box(leather[i%7],-3.16,.602+.39*(i%3),z+.29*(Math.floor(i/3)-2),.2,.15+(i%4)*.03,.22);
      continue;
    }
    for (let i=0; i<7; i++) {
      const u=z+(i-3)*.417, m=leather[z<0?6-i:i], h=1.98+.03*(i%3);
      box(m,-3.1,1.772,u,.145,h-1.772,.31);
      box(gold,-3.024,h-.078,u,.017,.024,.044);
      const handle = a => [-3.06,h-.008+.143*Math.sin(a),u+.085*Math.cos(a)];
      for (let j=0; j<5; j++) tube(m,handle(j*Math.PI/5),handle((j+1)*Math.PI/5),.011,4);
      box(leather[(i+3)%7],-3.06,.22,u,.19,.243,.29);
    }
    for (let i=0; i<10; i++) for (let j=0; j<3; j++) {
      const h=.602+.39*j, u=z+(i-4.5)*.298, m=leather[(i*3+j)%7];
      const heel=.076+.023*((i+3*j)%4), v=u+.05*((i+j)%3-1);
      box(m,-3.05,h,u,.14,.053,.107);
      b.quad(m,[-3.1,h+.042,u-.05],[-3.21,h+heel,v-.04],[-3.21,h+heel,v+.04],[-3.1,h+.042,u+.05]);
      box(dark,-3.21,h,v,.022,heel,.024);
      box(m,-3.21,h+heel-.005,v,.056,.054,.091);
      if ((j+i)%3===0) box(gold,-3.076,h+.052,u,.026,.015,.082);
    }
  }
  box(black,-2.784,2.06,-.35,.46,.51,.035);
  sign(-2.687,2.205,-.326,.238,.118,'','NAZ','transparent','#f2f8ff');
  for (const t of sides) tube(light,[-2.69,2.46,-.324],[-2.69+t*.067,2.35,-.324],.014);

  // Balloon wall at the cross-gallery, stepped packages, and suspended wayfinding.
  box(cream,0,0,-7.425,5.55,2.85,.08);
  box(dark,-.42,0,-7.36,1.25,2.48,.06);
  for (const x of [-2.7,-1.14,.21,1.69,2.71]) box('wood:#824831',x,0,-7.15,.087,2.84,.49);
  const latex = ['#efda29','#2e4faf','#f2e7dd','#6360b7','#e85237','#224642'];
  for (let i=0; i<5; i++) for (const x of [-1.94,.97,2.2]) {
    box(white,x,.17+i*.366,-7.165,.94,.045,.36);
    for (let j=-2; j<=2; j++) {
      const m=x<0 ? leather[(i+2*j+7)%7] : latex[(i+2*j+6)%6];
      box(m,x+j*.172,.215+i*.366,-7.14,.15,.17+.034*((i+j+3)%4),.15);
    }
  }
  for (let i=0; i<6; i++) for (let j=i>3?3:0; j<6; j++) {
    const x=-.91+i*.272+(i>3?.35:0), y=.48+j*.337+.04*(i%2), z=i>3?-6.83:-7.12;
    const m=latex[(i*3+j*5+i*j)%6];
    b.ball(m,x,y,z,.13,.159,.119,6);
    b.rod(m,[x,y-.144,z],[x,y-.185,z],.007,.023,4);
  }
  box(black,-1.9,2.18,-7.09,1.15,.47,.12);
  box('glow:#d7bdeb',-1.9,2.34,-7.021,.94,.106,.022);
  // Cloth pennants hang from the edge of the opening one floor up.
  box('fabric:#c98938',0,2.94,-5.368,1.36,.34,.018);
  for (const s of sides) {
    const x=s*.62;
    box('fabric:#dedbe6',x,2.8,-3.68,.37,.436,.01);
    box('fabric:#2a316a',x,3.126,-3.672,.37,.11,.008);
    box('fabric:#af2829',x,2.99,-3.672,.37,.134,.008);
    b.quad('fabric:#6a709f',[x-.185,2.8,-3.68],[x+.185,2.8,-3.68],[x+.045,2.67,-3.68],[x-.045,2.67,-3.68]);
  }
  box(black,0,2.34,-5.57,1.69,.5,.09);
  box('#6e251e',-.616,2.384,-5.517,.355,.41,.026);
  sign(-.616,2.56,-5.498,.263,.327,'','3','transparent','#ffb43d');
  for (const x of [-.22,.19,.595]) {
    box(dark,x-.19,2.37,-5.519,.012,.44,.012);
    box(gold,x,2.403,-5.514,.173,.018,.019);
    tube(gold,[x,2.676,-5.502],[x,2.779,-5.502],.011);
    for (const t of sides) tube(gold,[x+.041*t,2.73,-5.502],[x,2.779,-5.502],.011);
  }
  tube(gold,[-.336,2.475,-5.5],[-.12,2.615,-5.5],.024);
  for (let i=0; i<4; i++) box(gold,.1+.053*i,2.47+.044*i,-5.5,.063,.038,.03);
  box(gold,.595,2.473,-5.5,.166,.152,.025);
  box(black,.595,2.473,-5.482,.107,.116,.012);
}
