// Opal's About Us photographs (night); Alibaba Magazine, Opal Shopping Center
// photographs 30 (credited there to Mosbat News) and 2 (Alibaba) for the daylight sections.
export const section = {
  title: 'Opal’s bowed skybridge and terrace light well',
  fa: 'پل شیشه‌ای قوسی اپال و نورگیر تراس',
  photos: [
    'https://opalshoppingcenter.com/opal-storage/public/website/images/website-image-1777813573477.jpg',
    'https://opalshoppingcenter.com/opal-storage/public/website/images/website-image-1782111686594.webp',
    'https://cdn.alibaba.ir/ostorage/alibaba-mag/wp-content/uploads/2022/06/Opal-Shopping-Center-30.jpg',
    'https://cdn.alibaba.ir/ostorage/alibaba-mag/wp-content/uploads/2022/06/Opal-Shopping-Center-2.jpg'
  ],
  observed: 'A blue glazed link spans the open terrace beside the OPAL lettering. A double white lip runs under the windows. The panelled soffit opens around a rectangular well with lit windows above the canopy, palms and clipped shrubs.',
  estimated: 'Only this upper crossing is clear in the photographs. The span and floor heights are scaled from the curtain wall. The passage depth, inner glazing, terrace enclosure and planting are approximations; both wings are cropped.',
  camera: [11.6,-12.9,19.5], target: [1.65,-1.7,0]
};

export function draw(b,sign) {
  const {sin,cos,PI} = Math, stone='stone:#e7dfce', trim='metal:#f3ecdb', joint='metal:#837e75';
  const frame='metal:#152330', blue='metal:#173851', glass='glass:#64b0cc', lamp='glow:#d7f8ff';
  const X=i=>29*sin(i*.0385), Z=i=>2.8+29*(cos(i*.0385)-1);
  const end=X(16), well=X(5), deck=-7.72, base=-16.96;
  const wall=(k,x,z,u,v,y,h)=>b.quad(k,[x,y,z],[u,y,v],[u,y+h,v],[x,y+h,z]);

  // The crossing has a second, inward-facing curtain wall around the hole in the slab.
  function windowBay(x,z,u,v,y,open) {
    const pane=(k,a,h)=>wall(k,x,z,u,v,y+a,h);
    pane(blue,-.28,.67); pane(blue,3.69,.65);
    pane(glass,.39,3.30);
    if(!open) wall('metal:#35617d',x,z-.32,u,v-.32,y+.38,3.32);
    b.box(frame,x,y-.28,z,.067,4.62,.12);
    const dx=x===u ? .03 : 0, dz=x===u ? 0 : .03;
    for(const a of [.39,2.77,3.69]) {
      wall(frame,x+dx,z+dz,u+dx,v+dz,y+a-.033,.066);
      b.quad('metal:#4e6574',[x+dx,y+a+.033,z+dz],[u+dx,y+a+.033,v+dz],
        [u-dx,y+a+.033,v-dz],[x-dx,y+a+.033,z-dz]);
    }
  }
  for(let i=-16;i<23;i++) {
    const x=X(i), z=Z(i), u=X(i+1), v=Z(i+1);
    const face=(k,y,h,d=0)=>wall(k,x,z+d,u,v+d,y,h);
    const shelf=(k,y,d,f)=>b.quad(k,[x,y,z+d],[u,y,v+d],[u,y,v+f],[x,y,z+f]);
    const fill=(k,y,d,back)=>b.quad(k,[x,y,z+d],[u,y,v+d],[u,y,back],[x,y,back]);
    const lip=(k,y,h,d)=>{face(k,y,h,d); shelf(k,y,d,0); shelf(k,y+h,d,0);};
    for(const y of [-16.68,-12.06]) windowBay(x,z,u,v,y,false);
    if(i>=16) {
      for(const y of [-7.44,-2.82,1.8]) windowBay(x,z,u,v,y,false);
      lip(trim,6.14,.36,.19);
      fill(stone,6.5,.19,-13);
      continue;
    }

    // Two projecting courses, separated by a continuous shadow reveal.
    windowBay(x,z,u,v,0,true);
    face(joint,-.67,.17);
    lip(trim,-.94,.27,.25); lip(stone,-.5,.22,.21); lip(stone,4.34,.73,.11);
    face(stone,deck,1.01,.12); shelf(stone,deck,.12,0);
    face(trim,deck+1.01,.07,.17); shelf(trim,deck+1.08,.17,-.14);
    face('metal:#aea795',deck,1.08,-.14); shelf(trim,deck+1.01,.17,.12);
    fill('tile:#998f7d',deck,0,-13);
    b.box(joint,x,deck,z+.13,.018,1.01,.018);
    b.box(joint,x,4.34,z+.116,.016,.73,.015);

    const inner=i>=-5 && i<5, back=inner ? -2.55 : -13;
    fill('stone:#b89e79',0,0,back);
    fill('plaster:#809cab',3.69,0,back);
    fill('stone:#c8bda8',5.07,0,back);
    fill(i%3 ? 'stone:#c8beaa' : 'stone:#d3c8b6',-.94,0,back);
    b.floor('#867f72',x,(z+back)/2,.018,z-back,-.947);
    b.floor('#928b81',x,(z+back)/2,.014,z-back,.003);
    for(const d of [1.05,3.6]) {
      const a=(x+u)/2, c=(z+v)/2-d;
      b.disc(frame,a,c,3.636,.119,.119,.054,8);
      b.disc(lamp,a,c,3.626,.088,.088,.01,8);
    }
  }
  // Glazed returns and the narrower rear strip of the bridge around the well.
  for(const [k,y] of [['stone:#b7ab96',-.94],['stone:#b89e79',0],['plaster:#809cab',3.69],[stone,5.07]])
    b.floor(k,0,-10.75,2*well,4.5,y);
  function reveal(x,z,u,v,n) {
    wall(stone,x,z,u,v,-.94,.66); wall(stone,x,z,u,v,4.34,.73);
    for(let i=0;i<n;i++) {
      const p=i/n, q=(i+1)/n;
      windowBay(x+(u-x)*p,z+(v-z)*p,x+(u-x)*q,z+(v-z)*q,0,true);
    }
  }
  for(const z of [-2.55,-8.5]) reveal(-well,z,well,z,10);
  for(const x of [-well,well]) reveal(x,-8.5,x,-2.55,5);
  b.box('glow:#8cdfff',0,3.59,-8.58,2*well,.09,.08);
  b.box('glow:#8cdfff',-well-.07,3.59,-5.52,.08,.09,5.95);
  b.box('metal:#315f72',0,0,-13.1,end*2,3.69,.2);
  for(let i=-8;i<=8;i++) {
    b.box(frame,2*i,0,-12.94,.09,3.69,.14);
    b.disc(lamp,2*i,-9.26,3.64,.112,.112,.05,8);
  }

  // Terrace frame and the dark glass room behind it, visible through the slot.
  b.box('stone:#aaa290',0,deck,-13.14,2*end,6.78,.28);
  b.box('metal:#294653',0,deck,-9.85,15.1,3.25,6);
  b.box(frame,0,deck+3.25,-9.85,15.36,.14,6.18);
  for(let i=-5;i<=5;i++) {
    b.box(frame,i*1.49,deck,-6.8,.07,3.25,.12);
    if(i<5) wall(glass,i*1.49,-6.74,(i+1)*1.49,-6.74,deck,3.25);
  }
  for(const z of [-6.5,-1.35]) b.box(trim,0,deck+2.9,z,13.35,.14,.12);
  for(let i=-3;i<=3;i++) {
    const x=i*2.2;
    b.box(trim,x,deck+2.9,-3.925,.115,.14,5.15);
    b.box(trim,x,deck,-1.35,.095,2.9,.095);
    if(i<3) b.box('fabric:#626363',x+1.1,deck+2.91,-4.95,2.09,.04,2.95);
  }
  for(const i of [-14,-12,-11,-9,-6,-5,5,6,9,11,12,14]) {
    const x=X(i), z=Z(i)-.78, palm=i%2===0 && Math.abs(i)!==12;
    b.disc('#696153',x,z,deck,.51,.51,.016,9);
    b.lathe('stone:#584f46',x,z,deck,[[.29,0],[.43,.68],[.46,.75],[0,.75]],9);
    if(!palm) { b.ball('#445429',x,deck+1.26,z,.43,.48,.43,7); continue; }
    const top=deck+2.34+.24*sin(i);
    b.rod('wood:#856247',[x,deck+.71,z],[x,top,z],.112,.066,7);
    for(let j=0;j<13;j++) {
      const a=j*2.4+i, h=.27+.38*(j%3);
      const leaf=(r,y,w)=>[x+r*cos(a)-w*sin(a),top+y,z+r*sin(a)+w*cos(a)];
      const tip=leaf(1.02,h-.45,0), root=leaf(.01,0,0);
      for(const s of [-1,1]) b.quad(s<0?'#587738':'#779650',root,leaf(.57,h,.14*s),tip,leaf(.56,h+.065,0));
    }
  }

  // Cropped stone abutments, the projecting right blade and the left louvre stack.
  for(const [x,w,front] of [[end+.68,1.36,-1],[-end-2.2,4.4,7.68]]) {
    b.box(stone,x,base,(front-3.1)/2,w,25.9,front+3.1);
    b.box(stone,x,base,-10.65,w,25.9,4.7);
    b.box(stone,x,base,-5.7,w,-base,5.2);
    b.box(stone,x,3.69,-5.7,w,5.25,5.2);
    b.box('#263f49',x+Math.sign(x)*(w/2-.06),0,-5.7,.1,3.69,5.2);
    b.disc(lamp,x,-5.7,3.65,.14,.14,.04,8);
  }
  wall(frame,X(23),Z(23),X(23),-13,base,6.5-base);
  wall(frame,-end,-13,end,-13,base,deck-base);
  b.box('metal:#65594b',-end-2.22,base,8.48,4.34,25.9,1.6);
  for(let i=0;i<99;i++) {
    const y=base+.26*i;
    b.box('metal:#bcaa8f',-end-2.17,y,8.56,4.51,.115,1.64);
    b.box('glow:#ed994b',-end+.094,y+.06,8.55,.026,.037,1.61);
  }
  for(let i=0;i<44;i++) {
    const y=base+i*.59;
    b.box('#cabea9',-end+.004,y,2.29,.011,.014,10.76);
    b.box('#cabea9',end+.68,y,-.99,1.36,.014,.013);
  }
  for(let i=0;i<8;i++) b.box('#ccc3b3',-end+.007,base,-2.6+i*1.42,.012,25.9,.015);

  // The blue overlap is a separate inset in the five-lobed mark.
  const petals=[[-2.25,1.95,.86,'#efa634'],[2.26,.85,.53,'#95bb29'],[2.04,1.54,.47,'#e95128'],
    [.95,3.04,.93,'#08b8c5'],[-.83,2.42,.86,'#bd2363'],[-.38,1.99,.64,'#174996']];
  petals.forEach(([w,h,r,k],j)=>{
    const p=(a,s,d=0)=>{
      const t=sin(PI*a/2), f=r*s*2.35*t*Math.sqrt(1-t);
      return [-end+.068+j*.028+d,2.87+h*t-w*f/3,3.78+w*t+h*f/3];
    };
    for(let i=0;i<12;i++) {
      const a=i/12, c=(i+1)/12;
      b.quad(k,p(a,-1),p(c,-1),p(c,1),p(a,1));
      for(const s of [-1,1]) b.quad(frame,p(a,s),p(c,s),p(c,s,-.065-j*.028),p(a,s,-.065-j*.028));
    }
  });
  sign(-end+.13,2.06,3.8,5.22,1.54,'','OPAL','transparent','#24395e',PI/2);
  sign(-end+.13,1.14,3.8,5.28,.51,'','SHOPPING CENTER','transparent','#24395e',PI/2);
}
