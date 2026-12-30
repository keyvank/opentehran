export const section = {
  title: 'Bamland courtyard paving at the ramp',
  fa: 'سنگ‌فرش محوطهٔ بام‌لند کنار رمپ',
  photos: [
    // Balad, Bamland gallery: poi_photo-2869645, 2869644, 2869643.
    'https://cdn.balad.ir/crowd-images/all/original/1bb84348496144abaa3901ffed0257d5-image_picker1ffb678e-b212-4f42-9f35-6f142b454f09.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/793bcfc2543441acbe053dd4ccf46bd6-image_pickera9c5155d-056e-48e5-9f24-12367be91575.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/7ca8777654924883b6489393e1198649-image_picker2ba29fde-845d-4727-98fd-4da493bdd6f1.jpg',
  ],
  observed: 'Long grey flags change width and direction at the stair apron. Thin stone margins frame a ten-row band of square setts. A slotted drain runs past a hooded bin. A turning ramp, pale risers and dark three-bar rails lead to a lantern-lit landing beside the جلاتو لند kiosk.',
  estimated: 'The paving grid is scaled from the lamp feet and steps. Joint depths, cuts, lamp spacing, light spill and ramp gradients are approximate. The upper landing and planting are shortened; kiosk neon is simplified.',
  camera: [4.2, 1.72, 4.92], target: [-.82, .35, -1.15],
};

export function draw(b, sign) {
  const iron = 'metal:#303238', rim = 'metal:#50565c', joint = 'concrete:#756f69';
  const cream = 'plaster:#e1d6c6', warm = 'glow:#ffe4a0', trim = 'stone:#938b80';
  const grey = ['stone:#b9b1a6', 'stone:#b2aba3', 'stone:#bdb7ae', 'stone:#afa89e'];
  const cool = ['stone:#bec4c8', 'stone:#b3b8bd', 'stone:#c8c9c8'];
  const honey = ['stone:#cdb6a0', 'stone:#c3ab93', 'stone:#d2beab'];
  const setts = ['stone:#999188', 'stone:#a59b90', 'stone:#a79f97', 'stone:#928e8b'];
  let seed = 66;
  const pick = a => a[(seed = seed * 16807 % 2147483647) % a.length];
  // The cut flags and the near setts have a little arris down to the bedding.
  function pave(x, z, w, d, small = false, y = 0) {
    const stone = pick(small || (!y && z < -1.92 && x > -5.7 && x < 2.7) ? setts
      : x > 2.7 ? cool : x < -5.4 || y ? honey : grey);
    const gap = small ? .005 : .0025, bevel = small ? .004 : .003;
    const corners = (inset, h) => [[-1,1],[1,1],[1,-1],[-1,-1]].map(([i,j]) =>
      [x + i*(w/2-inset), h, z + j*(d/2-inset)]);
    const top = corners(gap + bevel, y);
    b.quad(stone, ...top);
    if (small && (x < -1.6 || x > 4.32)) return;
    const foot = corners(gap, y-.006);
    for (let i=0; i<4; i++) {
      const j = (i+1)%4;
      b.quad(stone, foot[i], foot[j], top[j], top[i]);
    }
  }
  // Use 120 mm pitches so border stones, the cross strip and rotated fields meet.
  function courses(x, z, width, length, turn, y = 0) {
    for (let i=0, row=0; i<width; row++) {
      const depth = Math.min(width-i, row === 0 || width-i === 1 ? 1 : [4,2,2,3,4,4,2,2,2,4,3,2][(row-1)%12]);
      for (let j=0; j<length;) {
        let run = Math.min(length-j, pick(j ? [9,11,13,16,19] : [5,7,10,14]));
        if (length-j-run < 4) run = length-j;
        const u=(j+run/2)*.12, v=(i+depth/2)*.12;
        pave(x+(turn?v:u), z+(turn?u:v), .12*(turn?depth:run), .12*(turn?run:depth), false, y);
        j+=run;
      }
      i+=depth;
    }
  }
  b.box(joint, -1.56,-.18,1.56,16.08,.174,7.44);
  courses(-9.6,-2.16,39,36,true);
  courses(-3.72,-2.16,36,54,false);
  courses(2.76,-2.16,31,36,true);
  courses(-9.6,3.36,134,16,true);
  for (let i=0; i<134; i++) for (let j=0; j<10; j++)
    pave(-9.54+i*.12, 2.22+j*.12, .12,.12,true);
  for (let i=0; i<36; i++) for (let j=0; j<10; j++)
    pave(-4.86+j*.12, -2.10+i*.12, .12,.12,true);

  // Twin lantern on the band of setts, looking along the court in poi_photo-2869644.
  const post = -5.4;
  b.lathe(iron,post,2.76,0,[[.17,0],[.17,.055],[.131,.08],[.127,.18],[.1,.23],[.076,.65],
    [.055,.7],[.044,3.54],[.068,3.58],[0,3.76]],8);
  for (const s of [-1,1]) {
    const z=2.76+s*.35;
    for (let i=0; i<7; i++) {
      const arc=t=>[post,3.46+.158*Math.sin(t),2.76+s*.175*(1-Math.cos(t))];
      b.rod(iron,arc(i*Math.PI/7),arc((i+1)*Math.PI/7),.018);
    }
    b.lathe(warm,post,z,3.02,[[.105,0],[.165,.32]],4);
    b.lathe(iron,post,z,2.92,[[0,0],[.125,.1],[.11,.115],[.115,.12]],4);
    b.lathe(iron,post,z,3.34,[[.195,0],[.195,.03],[.042,.125],[0,.16]],4);
    for (let i=0;i<4;i++) b.rod(iron,[post+.105*Math.cos(i*1.571),3.02,z+.105*Math.sin(i*1.571)],
      [post+.165*Math.cos(i*1.571),3.34,z+.165*Math.sin(i*1.571)],.011);
  }
  // Slot drain at the stair cheek and open bin under a square hood.
  b.box(trim,4.68,-.18,-2.79,3.6,.18,1.26);
  b.box('metal:#acb3b9',4.68,0,-2.43,3.6,.006,.235);
  for (let i=0; i<80; i++) b.floor(iron,2.9025+i*.045,-2.43,.019,.19,.007);
  b.box('brick:#a36a4c',4.68,0,-3.36,3.6,.135,.21);
  b.floor('#6c6661',3.34,-2.89,.61,.62,.002);
  b.box(iron,3.34,0,-2.89,.5,.715,.5);
  b.box('#171b21',3.34,.715,-2.89,.44,.012,.44);
  for (const x of [3.1,3.58]) for (const z of [-3.13,-2.65]) b.box(rim,x,0,z,.045,1.06,.045);
  for (const y of [.01,.68,1.02]) b.box(rim,3.34,y,-2.89,.535,.059,.535);

  // Slab nosings on eight low risers and the quarter-turn ramp alongside them.
  b.box(joint,.96,0,-6.62,9.12,1.034,3.6);
  courses(-3.6,-8.42,30,76,false,1.04);
  b.floor(joint,-.36,-2.131,6.48,.06,.001);
  for (let i=0; i<8; i++) {
    const z=-2.16-i*.38, h=.13*(i+1);
    b.box(trim,.24,0,z-(i===7?.009:.19),5.28,h-.05,i===7?.018:.38);
    for (let k=0; k<4; k++)
      b.box(pick(grey),-1.74+1.32*k,h-.05,z-(i===7?0:.18),1.316,.05,i===7?.036:.393);
  }
  const wedge = (a,c,d,e) => {
    b.quad(grey[0],a,c,d,e);
    for (const [p,q] of [[a,c],[c,d],[d,e],[e,a]])
      if (p[1] || q[1]) b.quad(trim,[p[0],0,p[2]],[q[0],0,q[2]],q,p);
  };
  wedge([-5.76,.006,-2.16],[-3.6,.52,-2.16],[-3.6,.52,-3.36],[-5.76,.006,-3.36]);
  b.box(grey[1],-3,0,-2.76,1.2,.52,1.2);
  wedge([-3.6,.52,-3.36],[-2.4,.52,-3.36],[-2.4,1.04,-4.82],[-3.6,1.04,-4.82]);
  function railing(points) {
    points.forEach(([x,y,z],i) => {
      b.box(rim,x,y,z,.105,.019,.105);
      b.box(iron,x,y,z,.043,.94,.043);
      if (!i) return;
      const [u,h,v]=points[i-1];
      for (const r of [.32,.62,.94]) b.rod(iron,[u,h+r,v],[x,y+r,z],r===.94?.036:.021,undefined,4);
    });
  }
  railing([[-5.72,0,-2.14],[-4.66,.26,-2.14],[-3.6,.52,-2.14],[-2.42,.52,-2.14],[-2.42,.52,-3.36],[-2.42,1.04,-4.9]]);
  railing([[2.66,.13,-2.22],[2.66,.39,-2.99],[2.66,.65,-3.74],[2.66,.91,-4.5],[2.66,1.04,-4.88],[4.06,1.04,-4.88],[5.45,1.04,-4.88]]);
  b.box(iron,4.2,.94,-4.8,2.64,.105,.06);
  b.box('wood:#9c8063',4.2,0,-4.815,2.64,.94,.04);
  // Far magenta booth under the right row of lights; no readable lettering.
  b.box('metal:#9d365f',4.13,1.04,-7.3,1.93,2.06,2.1);
  b.box('glow:#ff9bd1',4.13,1.96,-6.239,1.62,.84,.025);
  b.box('metal:#9d365f',4.13,2.79,-6.09,1.85,.074,.44);
  b.box(iron,4.13,1.92,-6.14,1.76,.055,.32);
  b.box(cream,-4.68,0,-4.2,2.16,1.93,1.68);
  b.box(cream,-3.86,0,-6.73,.52,1.93,3.38);
  b.box(cream,-7.07,0,-4.2,.7,1.93,1.68);
  b.box(iron,-5.51,1.93,-3.57,3.87,.09,.46);
  b.box(cream,-.24,1.04,-8.02,6.72,.38,.76);
  b.box(iron,-.24,1.42,-8.02,6.74,.08,.8);
  b.box(cream,-.35,1.42,-8,.7,.42,.8);
  b.box(warm,-.35,1.58,-7.59,.135,.135,.03);
  b.box(warm,-3.59,1.45,-4.58,.03,.13,.13);
  railing(Array.from({length:6},(_,i)=>[-3.55+i*1.32,1.44,-8.29]));

  for (const side of [-1,1]) for (const z of [-5.12,-6.58,-8.04]) {
    const x=side<0?-3.51:3, u=x-side*.35;
    b.box(rim,x,1.04,z,.138,.025,.138);
    b.box(iron,x,1.04,z,.069,3.27,.069);
    b.box(iron,(x+u)/2,4.13,z,.43,.055,.07);
    b.box(warm,u,3.78,z,.253,.3,.253);
    for (const h of [3.75,4.08]) b.box(iron,u,h,z,.31,.05,.31);
    b.lathe(iron,u,z,4.13,[[.22,0],[.05,.08],[0,.105]],4);
  }
  b.box('brick:#986143',-.45,0,-9.41,12.6,1.05,1.98);
  for (let i=0; i<12; i++) {
    const x=i*1.03-6.2, z=-8.93-(i%3)*.33, h=3.7+(i*7%5)*.37;
    b.rod('wood:#614738',[x,0,z],[x,h,z],.085,.024);
    for (let k=-2; k<=2; k++) {
      const u=x+k*.21, y=h-Math.abs(k)*.61, v=z+Math.sin(k+i)*.3;
      b.rod('wood:#614738',[x,1.45,z],[u,y,v],.04,.013,5);
      b.ball(pick(['#465b40','#607348','#374f38']),u,y,v,.42,.97,.45,5);
    }
  }
  // Side of the ice cream kiosk: backlit fascia, cup emblem, striped door and neon panel.
  b.box(grey[2],-7.68,-.18,-2.76,3.84,.18,1.2);
  b.box(cream,-8.52,0,-2.19,2.04,2.26,2.44);
  const berry='metal:#9d2440', white='glow:#fff3ec';
  b.box(berry,-8.52,2.26,-2.19,2.08,.45,2.48);
  sign(-7.467,2.49,-1.78,1.36,.34,'جلاتو لند','','transparent','#fffaf2',Math.PI/2);
  b.lathe(white,-7.47,-2.92,2.33,[[.14,0],[.23,.18],[.16,.19],[.12,.33],[0,.46]],10);
  b.box(trim,-7.49,.065,-2.67,.07,2.1,.78);
  for (let i=0; i<17; i++) b.box(i%2?'wood:#b75a3b':'wood:#e88752',-7.44,.16+i*.112,-2.67,.035,.111,.622);
  b.box(rim,-7.39,1.04,-2.47,.07,.032,.17);
  b.box(berry,-7.48,.15,-1.62,.06,2,.92);
  const neon = (key,pts) => pts.slice(1).forEach(([z,y],i)=>b.rod(key,[-7.43,pts[i][1],pts[i][0]],[-7.43,y,z],.016));
  neon('glow:#ff64ca',[[-1.28,1.2],[-1.62,.36],[-1.96,1.2],[-1.28,1.2],[-1.74,.68]]);
  neon('glow:#63edff',[[-1.3,1.32],[-1.93,1.42],[-1.4,1.55],[-1.85,1.67],[-1.59,1.85]]);
  b.box(warm,-8.52,.92,-.968,1.8,1.1,.035);
  for (let i=0; i<5; i++) b.box(trim,-9.42+i*.45,.92,-.94,.035,1.1,.036);
  b.box(berry,-8.52,.84,-.86,1.91,.08,.38);
  b.quad(berry,[-9.56,1.83,-.44],[-7.48,1.83,-.44],[-7.48,2.21,-.97],[-9.56,2.21,-.97]);
}
