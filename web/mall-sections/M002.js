// Iran Mall, Mahan Garden (unit 1508): https://iranmall.com/en/branch/1508
export const section = {
  title: 'Mahan Garden · privet avenue and café terraces',
  fa: 'باغ ماهان · ردیف سروها و صفه‌های کافه',
  photos: [
    'https://panel.iranmall.com/uploads/2026-05-09-00-51-54.webp',
    'https://panel.iranmall.com/uploads/2026-04-26-02-32-26.jpg',
    'https://commons.wikimedia.org/wiki/File:Mahan_Garden_Interior_ETFE_Roof.jpg',
    'https://commons.wikimedia.org/wiki/File:Iran_Mall_Mahan_Garden_and_Hotel.jpg'
  ],
  observed: 'An avenue of privet clipped into cypress shapes flanks stepped café courts. Cream parasols, blue upholstery, turquoise mosaic walls and square tree pits sit below pale blue gallery fronts, a braced footbridge and a shallow vaulted ETFE roof.',
  estimated: 'An 84 m slice seen from the gallery handrail. Bay spacing, terrace rises and planting intervals are estimated from the railing and shop heights. Canopy fittings, café seating and the distant end of the hall are simplified.',
  camera: [16.5, 1.65, 25], target: [0, -2.8, -13.6]
};

export function draw(b, sign) {
  const box = (...args) => b.box(...args), sides = [-1, 1], { sin, cos, PI } = Math;
  const cream = 'stone:#eadcc7', paving = 'tile:#d4c7b5', tile = 'tile:#388a98', pane = 'glass:#92deec';
  const nickel = 'metal:#b4bab6', steel = 'metal:#59616a', bronze = 'wood:#bf843d', ink = '#232932';
  const ice = '#b7dcea', light = 'glow:#ffe6bb', leaf = ['#165333','#276c32','#488336','#80a445'];
  const side = (m,x,y,z,h,d) => b.quad(m,[x,y,z],[x,y,z+d],[x,y+h,z+d],[x,y+h,z]);
  const front = (m,x,y,z,w,h) => b.quad(m,[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]);

  // Shallow bow of the light roof; dark transverse rails below and ghosted purlins above.
  const roof = x => 15.65 - x*x/112;
  for (let x = -16; x < 16; x += 4) {
    const h = roof(x), k = roof(x+4);
    b.quad('glow:#b8cce1',[x,h,32],[x+4,k,32],[x+4,k,-52],[x,h,-52]);
    b.quad('glow:#8295af',[x,h-.02,32],[x+.19,h-.02,32],[x+.19,h-.02,-52],[x,h-.02,-52]);
    for (let z = -52; z <= 32; z += 3) {
      b.quad(steel,[x,h,z],[x+4,k,z],[x+4,k-.14,z],[x,h-.14,z]);
      b.quad(ink,[x,h-.14,z],[x+4,k-.14,z],[x+4,k-.14,z+.13],[x,h-.14,z+.13]);
      if (x === -8 || x === 4) for (let i = 0; i < 7; i++)
        b.floor(ink,x+1+i*.32,z+.1,.22,.38,h-.18+(k-h)*(1+i*.32)/4);
    }
    front('glow:#b0c2cf',x,11.2,-52,4,h-11.2);
  }
  box(paving,0,-11.6,-10,44,.4,84);
  for (const s of sides) {
    side('glow:#a8bed7',s*16,11.2,-52,2.17,84);
    for (let z=-52; z<32; z+=2) side(steel,s*15.97,11.2,z,2.17,.085);
    for (let i=0; i<5; i++) side(steel,s*15.94,12.4+i*.2,-52,.05,84);
    // Balconies with lacquered handrails, frosted apron panels and clear upper panes.
    for (const y of [-5.6,0,5.6,11.2]) {
      box('plaster:#e7e1d3',s*19,y-1.45,-10,6,1.45,84);
      side(ice,s*15.98,y-1.44,-52,1.44,84);
      box(nickel,s*16,y-1.47,-10,.18,.07,84);
      if (y < 11) {
        b.floor(paving,s*19,-10,6,84,y+.005);
        side(pane,s*15.92,y-1.41,-52,2.47,84);
        box(nickel,s*15.94,y+.97,-10,.13,.06,84);
        box(bronze,s*15.94,y+1.03,-10,.17,.065,84);
        b.floor(light,s*20,-10,.065,84,y-1.46);
      }
      for (let z=-52; z<32; z+=2) {
        side('#88b2c3',s*15.96,y-1.44,z,y<11?2.45:1.44,.024);
        if (y>11) b.rod(steel,[s*15.97,y-.43,z+1],[s*15.91,y-.43,z+1],.13,.09,6);
      }
      // Recessed windows, alternating pale and dark fascias, lit displays.
      for (let i=0; i<10; i++) {
        const z=8.4*i-52, base=y-5.6, trim=[ink,cream,steel,ink][(i+(y===0?2:0))%4];
        side(trim,s*22,base,z,4.15,8.4);
        side(['#5c6872','#c9a677','#374e55','#998577'][i%4],s*21.96,base+.1,z+.4,3.05,7.6);
        side(pane,s*21.63,base+.1,z+.4,3.05,7.6);
        for (const a of [.4,3,5.4,8]) side(nickel,s*21.6,base,z+a,3.25,.075);
        side(light,s*21.59,base+3.13,z+.4,.055,7.6);
        side(trim,s*21.58,base+3.21,z, .94,8.4);
      }
    }
  }
  sign(-21.54,9.24,1.25,2.2,.65,'','TARTAN','transparent','#f9faff',PI/2);
  sign(-21.54,9.24,-3.15,1.8,.65,'تارتن','','transparent','#f9faff',PI/2);
  sign(-21.55,-3.55,11,5.8,2.9,'','-70%','#bd131c','#ffffff',PI/2);
  sign(-21.51,-4.58,11,1.5,.38,'','MANGO','transparent','#ffffff',PI/2);
  front('#5c717b',-22,-11.2,-52,44,22.4);
  for (let x=-16; x<=16; x+=2) box(steel,x,-11.2,-51.9,.09,roof(x)+11.2,.13);
  for (const y of [-5.6,0,5.6,11.2]) box(ice,0,y-1.45,-50,32,1.45,4);

  // Whorls of pointed foliage in the square beds and on the bridge.
  function crown(x,y,z,r) {
    for (let i=0; i<15; i++) {
      const a=i*2.4, u=r*cos(a), v=r*sin(a), h=r*(.48+i%4*.19);
      b.quad(leaf[1+i%3],[x,y,z],[x+.48*u-.15*v,y+h*.8,z+.48*v+.15*u],
        [x+u,y+h,z+v],[x+.48*u+.15*v,y+h*.8,z+.48*v-.15*u]);
    }
  }
  box(ice,0,2.6,-28,32,.87,4);
  box('#718b90',0,3.47,-28,32,1.88,3.6);
  box(nickel,0,5.35,-28,32,.25,4);
  front(pane,-16,5.6,-26,32,1.05);
  box(nickel,0,6.65,-26,32,.06,.09);
  for (let x=-16; x<16; x+=3.2) {
    box(nickel,x,3.47,-26,.21,1.88,.34);
    const y=x<0?5.32:3.47;
    b.rod(nickel,[x,y,-26],[x+3.2,8.79-y,-26],.21,.21,4);
  }
  for (let x=-12; x<=12; x+=6) {
    box(cream,x,5.6,-26.55,.65,.55,.65);
    b.rod(bronze,[x,6.15,-26.55],[x,6.65,-26.55],.05,.035,5);
    crown(x,6.6,-26.55,.56);
  }

  // Stagger the facets and vary the cut of each clipped privet.
  for (const s of sides) for (let j=0; j<14; j++) {
    const x=12.1*s, z=28-5.8*j, h=9.6+.58*sin(j*4+s), r=1.91+.14*cos(j*2);
    b.floor('#584c41',x,z,3.65,3.65,-11.185);
    const profile=[.38,.8,1,1,.96,.93,.85,.66,.28];
    function point(i,k) {
      const a=PI*i/5+.19*(k%2), d=profile[k]*r*(1+.07*sin(8*a+k+j));
      return [x+d*cos(a),-11.18+h*k/8+.095*sin(4*a+j),z+d*sin(a)];
    }
    for (let i=0;i<10;i++) for (let k=0;k<8;k++) {
      const shade=k<2?0:(i+2*k+j)%3;
      b.quad(leaf[shade],point(i,k),point(i+1,k),point(i+1,k+1),point(i,k+1));
    }
    b.disc(leaf[2],x,z,h-11.28,r*.34,r*.34,.14,8);
  }

  // The courts rise away from the viewer; each retaining wall contains a café counter.
  for (let t=0;t<3;t++) {
    const y=-10.56+t*4.48, z=15-t*24, back=t===2?-52:z-24;
    box(tile,0,-11.19,(z+back)/2,16.4,y+11.19,z-back);
    b.floor(paving,0,(z+back)/2,16.4,z-back,y+.01);
    if (t) {
      front(cream,-5.7,y-4.47,z+.03,11.4,3.45);
      front('#674935',-1.55,y-4.47,z+.06,3.1,2.58);
      front(light,-1.45,y-2.12,z+.08,2.9,.14);
      box(ink,0,y-1.85,z+.09,2.6,.79,.12);
      for (let x=-5.4;x<6;x+=1.8) box(nickel,x,y-4.47,z+.12,.045,3.45,.06);
    }
    for (const s of sides) {
      const n=t?28:4;
      for (let i=0;i<n;i++) {
        const x=s*(t?9.25:5.7), d=z+.31*i, w=t?2.1:3.3;
        b.floor(cream,x,d+.155,w,.31,y-.16*i);
        front('#bfae97',x-w/2,y-.16*(i+1),d+.31,w,.16);
      }
      for (const q of [1.35,4.35]) {
        box(cream,s*q,y,z-1,1.85,.38,1.8);
        b.floor('#625b41',s*q,z-1,1.57,1.52,y+.39);
        crown(s*q,y+.39,z-1,.98);
      }
      if (t===2) continue;
      for (let i=0;i<3;i++) {
        const p=z-6-i*5, x=s*4.8, fabric=t?'fabric:#c68b4d':'fabric:#3f7592';
        box(fabric,x+s*1.52,y,p,1,.49,3.8);
        box(fabric,x+s*1.93,y+.49,p,.22,.48,3.8);
        for (const a of sides) {
          box('fabric:#c2d4d7',x+s*1.72,y+.49,p+a*.85,.24,.36,.48);
          box(fabric,x-s*1.12,y,p+a*.56,.65,.5,.65);
          box(fabric,x-s*1.39,y+.5,p+a*.56,.12,.38,.65);
        }
        b.rod(steel,[x,y,p],[x,y+.72,p],.07,.05,6);
        box(cream,x,y+.72,p,1,.075,1.5);
        if (t) continue;
        b.rod(steel,[x+s*2.24,y,p],[x+s*2.24,y+2.86,p],.04,.04,5);
        b.rod(steel,[x+s*2.24,y+2.86,p],[x,y+3,p],.04,.04,5);
        b.lathe('fabric:#fff1cf',x,p,y+2.44,[[1.83,0],[1.83,.11],[1,.39],[0,.56]],10);
      }
    }
  }
  box(tile,0,-11.2,22,17,5.6,3);
  for (const x of [-6,-2,2,6]) {
    box(cream,x,-5.6,22,2.3,.24,2.3);
    b.floor('#494035',x,22,1.96,1.96,-5.35);
    for (const a of [-1,0,1]) {
      b.rod('wood:#785b3f',[x,-5.36,22],[x+a*.74,-3.1-Math.abs(a)*.67,22+a*.4],.12,.07,6);
      crown(x+a*.74,-3.1-Math.abs(a)*.67,22+a*.4,1.18);
    }
  }
}
