export const section = {
  title: 'Iran Mall · North entrance and folded-metal portal',
  fa: 'ورودی شمالی ایران‌مال و سردر فلزی آن',
  photos: [
    'https://upload.wikimedia.org/wikipedia/commons/1/13/Iran_mall.jpg',
    'https://toptourist.ir/wp-content/uploads/2019/10/60x150-R.jpg',
    'https://media.karnaval.ir/uploads/2023/08/b861240c-2746-4d4e-9b34-c4b35b97617d.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/9/97/Iran_Mall_Mahan_Garden_and_Hotel.jpg'
  ],
  observed: 'On the Kharrazi Expressway side, the central gate aligns with the long barrel roof. A tall silver frame with rows of triangular folds surrounds recessed dark glass. The stone bays have staggered amber light strips, with two flagpoles and lines of clipped trees on the approach.',
  estimated: 'Portal scale and fold depth are estimated from the oblique and aerial views. Door divisions, glazing supports, planting and paving are approximate. The blue banners follow the earlier panorama; their small lettering is illegible. The wings and roof are cut short.',
  camera: [-6.5, 3.2, 34], target: [0, 11.6, 0]
};

export function draw(b) {
  const limestone = 'stone:#d2b798', trim = 'stone:#e5d1b3', shade = 'stone:#967e68';
  const silver = 'metal:#c7c7c3', pewter = 'metal:#81878b', dark = 'metal:#30393e';
  const lamp = 'glow:#ffdf9a', glass = 'glass:#81a6ab';
  const panel = (key,x,y,z,w,h) => b.quad(key,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  const tube = (a,c,r=.07,key=silver) => b.rod(key,a,c,r,r,6);

  // The sheltered paving darkens in two steps towards the curtain wall.
  b.box('concrete:#a89e91',0,-.44,12,88,.43,64);
  for (let i=-22;i<22;i++) for (let j=-10;j<22;j++) {
    const key = j < 0 ? 'stone:#978d84' : j < 3 && Math.abs(i+.5)<7 ? 'stone:#b9ac9d'
      : j%4===0 || i===-7 || i===6 ? 'stone:#c2b19b' : (i+j)%3 ? 'stone:#dfcdb4' : 'stone:#d9c5ab';
    b.floor(key,2*i+1,2*j+1,1.98,1.98,0);
  }
  for (let z=8;z<=32;z+=8) b.floor(trim,0,z,24,.24,.017);

  // Each downward-pointing scale has a proud ridge and two differently lit cheeks.
  function folds(point, cols, rows, light, shadow) {
    for (let i=0;i<cols;i++) for (let j=0;j<rows;j++) {
      const p = (u,v,d) => point(i+u,j+v,d);
      const toe=p(.5,.015,.04), crown=p(.5,.99,.54);
      b.quad(light, crown, p(.01,.99,.02), p(.49,.015,.02), toe);
      b.quad(shadow, toe, p(.51,.015,.02), p(.99,.99,.02), crown);
      b.quad(pewter, p(.01,.99,.02), crown, p(.99,.99,.02), p(.5,.99,.005));
    }
  }
  for (const s of [-1,1]) {
    b.box(dark,s*13.8,0,0,1.2,24,12);
    folds((u,v,d)=>[s*(13.2-d),v*24/13,6-2*u],6,13,'metal:#f3e7d4',pewter);
    for (let j=0;j<14;j++) {
      b.box(silver,s*13.85,j*24/13,6.06,1.14,1.83,.14);
      b.box('metal:#b0aaa2',s*14.43,j*24/13,0,.1,1.83,12);
    }
    b.box(silver,s*13.23,0,6.14,.085,24.1,.09);
    b.box(dark,s*28.8,0,-12.95,29.3,22.4,14.1);
    // Narrow, deeply recessed slots separate the projecting stone piers.
    for (let bay=0;bay<3;bay++) {
      const x=s*(18.95+10*bay), z=3.6-bay*.3, w=8.05;
      b.box(shade,x,0,(z-6)/2,w,22.6,z+6);
      for (let j=0;j<14;j++) b.box(j%3 ? limestone : 'stone:#ceb18e',x,j*1.61,z,w,1.59,.18);
      b.box(trim,x,22.54,z-3.5,w+.08,.14,7.3);
      b.box('stone:#615449',x,0,z+.1,w,.34,.15);
      if (bay===1) {
        b.box(dark,x,7.65,z+.15,5.08,14.92,.17);
        panel('fabric:#163965',x,7.75,z+.255,4.92,14.72);
        // Interlocking loops on the high navy banner.
        for (let a=0;a<3;a++) {
          const angle=a*Math.PI/3, path=(t,r)=>[x+r*Math.cos(t)*Math.cos(angle)-.57*r*Math.sin(t)*Math.sin(angle),
            20.3+r*Math.cos(t)*Math.sin(angle)+.57*r*Math.sin(t)*Math.cos(angle),z+.28+a*.008];
          for (let i=0;i<24;i++) {
            const t=i*Math.PI/12, u=t+Math.PI/12;
            b.quad('#e2e5e3',path(t,1.47),path(u,1.47),path(u,1.33),path(t,1.33));
          }
        }
        continue;
      }
      for (let i=-2;i<=2;i++) {
        const cx=x+i*1.43, base=[3.2,6.4,9.6,4.8,1.6][i+2];
        b.box(trim,cx,0,z+.21,1.31,22.54,.27);
        b.box('metal:#765744',cx,base,z+.38,.63,22.5-base,.18);
        for (let y=base;y<22.4;y+=1.6) panel(lamp,cx,y+.055,z+.48,.435,1.47);
        for (const side of [-1,1]) b.box('metal:#c19057',cx+side*.28,base,z+.49,.055,22.5-base,.09);
      }
    }
  }
  b.box(dark,0,24,0,28.8,1.82,12);
  folds((u,v,d)=>[u*2.2-13.2,24-d,6-v*2],12,6,pewter,'metal:#545759');
  b.box(silver,0,24,6.06,26.5,1.83,.14);
  b.box(pewter,0,23.94,6.1,26.44,.085,.16);
  b.box('metal:#e3e1da',0,25.83,0,28.95,.09,12.28);
  for (const x of [-7,7]) for (const dx of [-.38,.38]) for (const z of [1.4,2.2]) {
    b.disc(dark,x+dx,z,23.39,.23,.23,.58,10);
    b.disc('glow:#fff7ce',x+dx,z,23.37,.17,.17,.03,10);
  }

  // A short section of the steel barrel roof rises behind the lower glazed screen.
  const arch=(i,z)=>[i*2.2,24.8-.105*i*i,z];
  for (let i=-6;i<6;i++) {
    for (const z of [-6.4,-12.9,-19.4]) tube(arch(i,z),arch(i+1,z),.135);
    tube(arch(i,-6.4),arch(i,-19.4));
    b.quad('glass:#c5d8de',arch(i,-6.4),arch(i+1,-6.4),arch(i+1,-19.4),arch(i,-19.4));
    tube(arch(i,-6.4),[i*2.2,19.8,-6.4]);
    tube(arch(i,-6.4),[(i+1)*2.2,19.8,-6.4],.045);
  }
  tube(arch(6,-6.4),arch(6,-19.4));
  b.box('metal:#253439',0,0,-19.74,28,21,.4);
  for (const y of [5.4,11.3,17.2]) {
    b.box('stone:#877c6d',0,y,-15.65,27.5,.85,7.9);
    b.box(lamp,0,y-.06,-11.65,27,.085,.16);
  }
  for (let i=-6;i<=6;i++) {
    b.box(dark,i*2.2,0,-6.12,.11,19.8,.26);
    if (i===6) break;
    for (let j=0;j<8;j++) {
      const y=3+j*2.1, x=i*2.2+1.1;
      const tint=['#334449','#445a5e','#50676a','#5c737b'][Math.min(3,Math.floor((j+(i+6)%3)/3))];
      panel(tint,x,y,-9.6,2.2,2.1);
      panel(glass,x,y,-6,2.17,2.08);
    }
  }
  for (let j=0;j<=8;j++) b.box(dark,0,3+j*2.1,-5.98,26.45,.085,.14);
  for (const x of [-8.8,0,8.8]) {
    b.box(pewter,x,2.83,-5.59,6.55,.18,1.38);
    b.box(lamp,x,2.79,-5.02,6.31,.045,.095);
    b.floor('concrete:#494441',x,-4.7,4.4,2.3,.018);
    for (let i=-4;i<4;i++) {
      const z=Math.abs(i+.5)<1 ? -5.72 : -5.89, cx=x+(i+.5)*1.1;
      panel('glass:#729191',cx,.09,z,1.08,2.68);
      b.box(pewter,cx-.55,0,z,.06,2.82,.095);
      b.box(silver,cx,.07,z,1.09,.12,.08);
      b.box(trim,cx,1.17,z+.04,1.08,.04,.025);
    }
  }

  // Paired lines of narrow planted beds on the approach from the flag court.
  for (const s of [-1,1]) {
    for (const z of [10,17,24,31]) {
      const x=s*13.45;
      b.box(trim,x,0,z,1.8,.31,5.4);
      b.box('stone:#504738',x,.31,z,1.51,.045,5.11);
      for (const dz of [-1.25,1.25]) {
        b.disc('wood:#594334',x,z+dz,.35,.115,.115,.65,8);
        b.lathe('#334b34',x,z+dz,.65,[[.28,0],[.67,.4],[.59,1.55],[.31,2.55],[.055,3.05]],10);
        b.lathe('#51613b',x+.08,z+dz+.08,1.14,[[.61,0],[.52,1.1],[.25,2.16],[.03,2.64]],9);
      }
    }
    const x=s*4.4;
    b.disc(shade,x,39,0,.65,.65,.42,12);
    b.rod(silver,[x,.42,39],[x,19,39],.155,.07,10);
    b.ball(pewter,x,19,39,.134);
    const flag=(i,k)=>[x+.12+.54*k+.68*Math.sin(i*.32),18.6-i*.78-.32*k,39+.31*Math.sin(k*2+i*.67)];
    for (let i=0;i<13;i++) for (let k=0;k<3;k++)
      b.quad(s>0 || k===1 ? 'fabric:#eeeae2' : k ? 'fabric:#bb3535' : 'fabric:#238052',
        flag(i,k),flag(i,k+1),flag(i+1,k+1),flag(i+1,k));
  }
}
