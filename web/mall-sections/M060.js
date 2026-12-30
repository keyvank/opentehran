// Flytoday, Mega Mall Tehran, wp-image-71149 (night); Tasnim 1939195, photo 1
// (daylight view of the same slats and portico, via the Ekbatan article).
export const section = {
  title: 'Mega Mall at night · the wraparound light screen',
  fa: 'مگامال در شب؛ نمایشگر نورانی کنج نما',
  photos: [
    'https://www.flytoday.ir/blog/wp-content/uploads/2024/08/راه_ها-و-روش_های-دسترسی-به-مگامال.jpg',
    'https://www.flytoday.ir/blog/megamall-tehran/',
    'https://upload.wikimedia.org/wikipedia/en/4/4a/Ekbatan_Mega_Mall.jpg',
    'https://www.tasnimnews.com/fa/news/1397/12/08/1939195/محله-های-تهران-محله-اکباتان/photo/1'
  ],
  observed: 'Pink and violet light runs across roughly 35 horizontal blades and turns the corner under a dark ribbon window. HyperMe’s square grid sparkles to the left; four magenta lines on each silver pier flank the white forked columns.',
  estimated: 'One still of the light pattern, redrawn as coloured strips. Blade depth, building height, setbacks and the spacing of the roof supports are estimated from the two views. The drive, traffic and far wings are shortened.',
  camera: [-21.5, 7.7, 36.8], target: [.6, 14, 0]
};

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  const face = (k,x,y,z,w,h) => b.quad(k,[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]);
  const dark = 'metal:#262438', alloy = 'metal:#a7a5b2', copper = '#b46b47', joint = '#593344';
  const white = 'glow:#ffefd7', lilac = 'glow:#bc4cf9';

  // The cantilever is an L in plan. The lower wall and dark glazing sit well back from the fins.
  box('stone:#938498',2,0,-8.6,24,29.88,14);
  box('#241e30',2,0,-8.5,24.3,1.15,14.2);
  box('#1c1931',1.25,6.6,-6.2,23.5,20.5,11);
  face('glass:#624c8a',-10.5,22.8,-.66,23.5,4.5);
  for (let x=-10.5;x<=13;x+=1.55) box(dark,x,22.9,-.6,.076,4.2,.18);
  for (let x=-9;x<13;x+=4) box('metal:#665d73',x,1.15,-1.35,.24,3.8,.44);
  box(copper,14,0,-5.7,3,30,11.8);
  for (const [y,h] of [[4.8,1.95],[20.75,2.24],[26.95,3.05]]) {
    box(copper,.55,y,-5.65,23.9,h,11.9);
    box(joint,.55,y-.075,-5.65,23.92,.08,11.92);
    for (let i=1;i<16;i++) face(joint,-11.4+i*1.494,y,.31,.029,h);
    for (let z=-10.5;z<0;z+=1.5) box(joint,-11.405,y,z,.025,h,.025);
  }
  for (let i=0;i<20;i++) face(joint,12.5,i*1.5,.21,3,.035);
  for (let i=0;i<=8;i++) box(dark,-11.12+2.78*i,6.75,-.3,.13,14,.49);
  for (let i=1;i<=4;i++) box(dark,-10.85,6.75,-2.62*i,.5,14,.13);

  // An oblique swirl with a pink foot and a blue trailing edge. Separate luminous
  // lenses and deep metal housings preserve the open gaps even from the side.
  const lens = (u,v) => {
    const a=3.55*(u+.19*v), c=1.38*v, r=Math.hypot(a,c);
    const pink=Math.round(8*Math.max(0,Math.min(1,.21-.55*u-.54*v)));
    const light=Math.round(16*Math.exp(-.46*r*r)*(.78-.55*Math.cos(9*r-Math.atan2(c,a))));
    const rgb=[73+pink*11+light*8,53+light*9,163-pink*6+light*4];
    return 'glow:#'+rgb.map(k=>Math.min(255,k).toString(16).padStart(2,'0')).join('');
  };
  for (let i=0;i<35;i++) {
    const y=6.95+.4*i, v=(i-17)/17;
    box('metal:#46365d',0,y-.156,.015,22.4,.312,.4);
    box('metal:#493f65',-11,y-.156,-5.69,.4,.312,11.01);
    for (let j=0;j<90;j++) {
      const step=22.4/90, x=j*step-11.2;
      const k=j>79 && i<7 ? 'glow:#c88346' : lens((j-44.5)/45,v);
      face(k,x,y-.122,.224,step,.244);
    }
    for (let j=0;j<8;j++) {
      const z=.224-1.4*j, x=-11.208;
      b.quad(lens(-1+j*.088,v),[x,y-.122,z-1.4],[x,y-.122,z],[x,y+.122,z],[x,y+.122,z-1.4]);
    }
  }

  // HyperMe return: flush square panels, points of light and crossed fine ties.
  box('stone:#947892',-24,0,-14,28,27.7,5.6);
  box('#322640',-24,0,-11.1,28,3.5,.28);
  for (let i=0;i<5;i++) {
    const x=-27.4+i*1.28;
    face(i===3?'glow:#ffa058':'glow:#9c572d',x,.08,-10.93,1.18,2.4);
    box(dark,x+.59,1.22,-10.85,1.2,.09,.13);
  }
  box('#833c34',-24.25,2.58,-10.55,6.6,.64,1.05);
  box(white,-24.25,2.5,-10.1,6.4,.09,.14);
  box(copper,-24.3,5.7,-10.95,16.9,15.95,.84);
  box(dark,-24.3,6.6,-10.48,15.2,14.15,.12);
  for (let i=0;i<5;i++) for (let j=0;j<5;j++) {
    const x=-31.8+3*i, y=6.7+2.79*j;
    face(['glow:#672676','glow:#702981','glow:#6b288c','glow:#582685','glow:#51227a'][j],x,y,-10.4,2.92,2.71);
    if (i && j) {
      for (const s of [-1,1]) b.rod('glow:#a554b7',[x-1.45,y-s*1.35,-10.31],[x+1.45,y+s*1.35,-10.31],.026,.026,4);
      box(white,x-.04,y-.12,-10.26,.15,.16,.12);
    }
  }
  box('#342048',-21.15,21.8,-10.72,10.7,4.2,.62);
  sign(-19.42,24.84,-10.32,6.7,2.12,'هایپرمی','','transparent','#c2ffdf');
  sign(-21.12,22.85,-10.32,9.95,1.68,'','HyperMe','transparent','#f7eaff');
  const loop=t=>[-24.55+1.26*Math.sin(t),24.76+.52*Math.sin(2*t),-10.28];
  for (let j=0;j<24;j++) b.rod(j<12?'glow:#ffab25':'glow:#fa4020',loop(j*Math.PI/12),loop((j+1)*Math.PI/12),.14,.14,6);

  // Recessed entrance. The piers carry four level lines; the canopy projects
  // forward beyond its paired ranks of forked tubes.
  box('#292338',35,0,-13,25,29.4,9);
  for (const x of [19,51]) {
    box('metal:#c5c6d3',x,0,-8.3,7,29.65,14.6);
    box('stone:#81727e',x,0,-.96,7,4.85,.13);
    for (let j=0;j<4;j++) {
      const y=9.45+5*j;
      box(dark,x,y-.12,-.84,7,.54,.39);
      box(lilac,x,y,-.61,7.08,.32,.11);
      for (let i=1;i<=4;i++) face('#777182',x-3.5+1.4*i,y-4.58,-.99,.028,4.41);
    }
  }
  for (let j=0;j<4;j++) for (let i=0;i<8;i++)
    face(i%3===0?'glow:#9c8a70':'glow:#c4ad8e',22.54+3.12*i,5.15+j*3,-8.31,3.04,2.91);
  for (let i=0;i<8;i++) {
    const x=22.5+(i+.5)*3.125;
    box('#93222d',x,3.92,-8.05,3.11,1.16,.5);
    face('glow:#da1926',x-1.52,4.1,-7.77,3.04,.71);
    face('glass:#a88379',x-1.47,0,-7.92,2.94,3.85);
    for (const dx of [-1.52,0]) box(alloy,x+dx,0,-7.83,.098,3.91,.13);
    box('glow:#ffc77a',x,3.38,-7.96,2.52,.087,.11);
    box(dark,x,17,-8.28,.14,12,.28);
  }
  box('#a7a6b0',35,28.27,-1.45,29.6,2.24,15.1);
  box(dark,35,28.1,-1.43,29.7,.18,15.18);
  for (const z of [-3.6,.9]) {
    for (let i=0;i<12;i++)
      b.rod(alloy,[20.3+i*2.45,i%2?26.7:28.2,z],[22.75+i*2.45,i%2?28.2:26.7,z],.081);
    b.rod(alloy,[20.3,26.67,z],[49.7,26.67,z],.16);
    for (const x of [28,42]) {
      b.lathe(dark,x,z,0,[[1.18,0],[1.18,.25],[.8,.35],[.8,1.3],[.58,1.52]],12);
      b.disc(white,x,z,1.47,.65,.65,.14,12);
      b.rod('glow:#c4c0b4',[x,1.57,z],[x,15.55,z],.48,.41,12);
      b.rod('glow:#d6d3d9',[x-.22,1.6,z+.39],[x-.22,15.5,z+.33],.103,.067);
      for (const s of [-1,1]) {
        b.rod('glow:#a19ca2',[x,15.25,z],[x+4.4*s,28.1,z],.38,.26,10);
        b.rod('glow:#afacb8',[x-.15,15.26,z+.3],[x+4.4*s-.15,28.1,z+.2],.067,.04);
      }
    }
  }
  box('metal:#6e6a76',60,0,-8.8,11,27.3,14);
  for (let i=0;i<40;i++) box(alloy,60,7+.45*i,-1.35,10.85,.22,1.05);

  // Flagstones in coloured spill, twin floodlights, guard rail and drop-off lane.
  box('concrete:#413850',13,-.48,5,106,.33,40);
  box('stone:#787281',13,-.18,-2.1,106,.18,20.2);
  for (let i=-18;i<30;i++) for (let j=0;j<6;j++) {
    const k=['#73637e','#846e90','#886ca1','#9569b1','#895996','#836782'][j];
    b.floor('stone:'+(i>=-8&&i<6?k:'#827f8b'),2.1*i,1.19+j*1.22,2.07,1.19,.012);
  }
  for (let i=-15;i<15;i++) box('stone:#b2a1b4',i*2.4,-.14,8,2.38,.23,.27);
  for (let i=0;i<13;i++) {
    const x=-16+2.3*i;
    box(alloy,x,.08,7.96,.07,.87,.07);
    for (const y of [.44,.89]) box(alloy,x+1.14,y,7.96,2.3,.055,.05);
  }
  for (const [x,z,h] of [[-20,-6,3.6],[-20,1,3.6],[-16,3,8.5],[-10,6,3.6],[-1,6,3.6],[9,6,3.6],[12,3,8.5],[17,5,8.5],[23,6,3.6],[31,6,8.5],[43,6,8.5]]) {
    b.rod(alloy,[x,0,z],[x,h,z],.093,.055);
    box(dark,x,h-.1,z,1.84,.12,.19);
    for (const s of [-.54,.54]) {
      box(dark,x+s,h,z,.94,h>4 ? .56 : .26,.27);
      box(h>4?'glow:#b8addb':white,x+s,h-.09,z-.04,.84,.09,.39);
    }
  }
  b.disc('stone:#817787',8,16,-.15,11.7,1.8,.2,28);
  b.disc('concrete:#3e3742',8,16,.05,11.38,1.57,.055,28);
  for (let i=0;i<9;i++) b.ball('#273935',i*2.24-1,.24,16,1.47,.38+.1*Math.sin(i),1,7);
  for (const [x,z,k] of [[-18,10,'#edb744'],[-9,10.8,'#dedce4'],[2,10.7,'#444052'],[17,10.8,'#272435'],[31,10.1,'#e1e3ee']]) {
    b.floor('#191625',x,z,4.72,1.94,-.139);
    box(k,x,.17,z,4.36,.62,1.76);
    box(dark,x-2.187,.33,z,.032,.31,.73);
    box(alloy,x,.28,z,4.41,.065,1.78);
    box('#29293b',x+.14,.77,z,2.38,.53,1.64);
    box(k,x+.14,1.3,z,2.42,.09,1.68);
    for (const s of [-1,1]) {
      const a=x+.14+s*1.19, c=a+s*.64;
      b.quad('metal:#45425a',[a,1.3,z-.81],[c,.78,z-.81],[c,.78,z+.81],[a,1.3,z+.81]);
      for (const side of [z-.81,z+.81])
        b.quad('#302e43',[a,.78,side],[a,1.3,side],[c-.06*s,.829,side],[c,.78,side]);
      box(k,x+.22,.78,z+s*.825,.09,.52,.06);
      for (const dx of [-1.38,1.38]) {
        b.rod('#1c1c24',[x+dx,.18,z+s*.74],[x+dx,.18,z+s*.93],.33,.33,10);
        b.rod(alloy,[x+dx,.18,z+s*.93],[x+dx,.18,z+s*.96],.18,.18,8);
      }
      box(white,x-2.19,.49,z+s*.59,.06,.15,.46);
      box('glow:#d12333',x+2.19,.49,z+s*.59,.06,.15,.46);
    }
  }
}
