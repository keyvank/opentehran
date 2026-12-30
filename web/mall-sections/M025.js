// Transverse span in the centre of Alirezabar's 2017 Commons view (M57839403).
export const section = {
  title: 'Escalator crossing beside the arcade bridge',
  fa: 'تقاطع پله‌برقی‌ها کنار پل شهربازی',
  photos: [
    'https://commons.wikimedia.org/wiki/File:نمای_داخلی_مجتمع.jpg',
    'https://www.kouroshmall.com/assets/images/banner/K002.jpg',
    'https://www.kouroshmall.com/assets/images/about/A001.jpg',
    'https://www.kouroshmall.com/assets/images/about/S002.jpg'
  ],
  observed: 'The pale-sided escalators rise to the left across the well. Two more run at right angles, straddling a round metal column. Glass guards, the black line in the white fascia, orange wall panels and the blue arcade bridge frame the crossing.',
  estimated: 'The 2017 view is from above. The eye-level view uses an estimated 4.8 m rise, paired tracks and reconstructed newels and combs. The surrounding decks are cropped and the distant games simplified.',
  camera: [8.52, 1.69, 4.25], target: [0.65, 2.12, -0.3]
};

export function draw(b) {
  const H = 4.8, sides = [-1, 1], steel = 'metal:#b4b1a6', chrome = 'metal:#dae1e0';
  const belt = '#161923', tread = 'metal:#424758', dark = 'metal:#343742';
  const glass = 'glass:#94cbd0', pearl = 'metal:#f1eee9', light = 'glow:#fff3d2';

  // The local s axis follows the uphill run; w crosses the tread.
  function flight(p, close) {
    const across = (m,s,y,t,h,a,c) => b.quad(m,p(s,y,a),p(t,h,a),p(t,h,c),p(s,y,c));
    const side = (m,w,s,y,t,h,a,c) => b.quad(m,p(s,y,w),p(t,h,w),p(t,c,w),p(s,a,w));
    for (let i=0; i<24; i++) {
      const s=-4.025+i*.35, y=.014+(i+1)*.2;
      across(dark,s,y-.2,s,y,-.52,.52);
      across(tread,s,y,s+.35,y,-.52,.52);
      across(steel,s,y+.002,s+.018,y+.002,-.516,.516);
      across('metal:#878892',s-.003,y-.014,s-.003,y,-.516,.516);
      if (close) for (let j=-.475; j<.49; j+=.05) {
        across('#252b36',s+.02,y+.003,s+.35,y+.003,j,j+.011);
        across('#262634',s-.002,y-.193,s-.002,y-.009,j,j+.012);
      }
    }
    for (const d of sides) {
      const y=(d>0?H:0)+.014, start=d>0?4.375:-4.025;
      across(tread,start,y,d*5.46,y,-.52,.52);
      across(dark,d*5.38,y-.007,d*6.58,y-.007,-.764,.764);
      across(steel,d*5.46,y,d*6.54,y,-.751,.751);
      for (let j=0;j<35;j+=close?1:2) {
        const w=j*.03-.52;
        across(chrome,d*5.4,y+.003,d*5.53,y+.003,w,w+.014);
        across(dark,d*5.57,y+.002,d*6.44,y+.002,w,w+.009);
      }
      across(dark,d*6.44,y+.002,d*6.46,y+.002,-.75,.75);
      for (const k of sides) {
        across('metal:#656973',d*5.38,y-.012,d*5.38,y+.188,k*.517,k*.75);
        across(belt,d*5.38,y+.185,d*5.38,y+.259,k*.56,k*.69);
      }
    }
    const line=[[-5.38,.014],[-4.6,.014],[-4.2,.066],[-3.8,.243],[3.8,4.585],[4.2,4.762],[4.6,4.814],[5.38,4.814]];
    // Closed rectangular rubber section swept over the glazing and around the end drums.
    function grip([s,y,a,c],[t,h,e,f],w) {
      across(belt,s,y,t,h,w-.044,w+.044);
      across(belt,a,c,e,f,w-.044,w+.044);
      for (const k of sides) {
        const u=w+k*.044;
        b.quad(belt,p(s,y,u),p(t,h,u),p(e,f,u),p(a,c,u));
      }
    }
    for (let i=1;i<line.length;i++) {
      const [s,y]=line[i-1], [t,h]=line[i];
      across('metal:#8a9197',s,y-1,t,h-1,-.75,.75);
      for (const d of sides) {
        side('metal:#dddcd8',d*.75,s,y-1,t,h-1,y-.105,h-.105);
        side('metal:#77818a',d*.75,s,y-.105,t,h-.105,y+.188,h+.188);
        side(dark,d*.517,s,y-.15,t,h-.15,y+.188,h+.188);
        across(chrome,s,y+.188,t,h+.188,d*.517,d*.75);
        side(glass,d*.625,s,y+.188,t,h+.188,y+1,h+1);
        side(chrome,d*.625,s,y+.952,t,h+.952,y+.996,h+.996);
        side('glow:#b8e3ef',d*.751,s,y+.121,t,h+.121,y+.154,h+.154);
        grip([s,y+1.053,s,y+.992],[t,h+1.053,t,h+.992],d*.625);
      }
    }
    for (const d of sides) for (const k of sides) {
      const y=(d>0?H:0)+.634, s=d*5.38, w=k*.625;
      const arc = a => [s+d*.433*Math.sin(a),y+.433*Math.cos(a),s+d*.372*Math.sin(a),y+.372*Math.cos(a)];
      const edge = a => [s+d*.385*Math.sin(a),.385*Math.cos(a)];
      const n=close?16:10;
      for (let i=0;i<n;i++) grip(arc(i*Math.PI/n),arc((i+1)*Math.PI/n),w);
      for (let i=0;i<8;i++) {
        const [u,r]=edge(i*Math.PI/16),[v,q]=edge((i+.997)*Math.PI/16);
        side(glass,w,u,y-r,v,y-q,y+r,y+q);
      }
      if (close && d>0) for (let i=-3;i<=3;i++) {
        const x=i*1.1, h=2.414+x*4/7;
        side('#79949a',w+.002*k,x,h+.19,x+.009,h+.195,h+.97,h+.975);
        side('#b9bcbb',k*.752,x,h-1,x+.009,h-.995,h-.108,h-.103);
      }
    }
  }
  for (const d of sides) {
    flight((s,y,w)=>[-s,y,.775*d+w],true);
    flight((s,y,w)=>[-5.36+1.16*d+w,y-H,s],false);
  }

  // Slab returns: the bevel under the fascia, recessed black course and forked rail fixings.
  function rim(x,z,dx,dz,y,gapA=0,gapB=0) {
    const L=Math.hypot(dx,dz), p=(u,v,r=0)=>[x+(u*dx-r*dz)/L,y+v,z+(u*dz+r*dx)/L];
    b.quad(pearl,p(0,-1.08),p(L,-1.08),p(L,-1.4,-.33),p(0,-1.4,-.33));
    b.quad('#24212a',p(0,-.335,.008),p(L,-.335,.008),p(L,-.216,.008),p(0,-.216,.008));
    for (let i=1;i<L;i++) b.quad('#c1bfbe',p(i,-1.08,.005),p(i+.009,-1.08,.005),p(i+.009,0,.005),p(i,0,.005));
    for (const [a,c] of [[0,gapA],[gapB,L]]) {
      if (c<=a) continue;
      const n=Math.ceil((c-a)/1.28);
      b.rod(steel,p(a,1,-.17),p(c,1,-.17),.03);
      for (let i=0;i<n;i++) {
        const s=a+(c-a)*i/n, t=s+(c-a)/n-.009;
        b.quad(glass,p(s,0,-.09),p(t,0,-.09),p(t,1.075,-.09),p(s,1.075,-.09));
        b.rod('#547775',p(s,1.075,-.09),p(t,1.075,-.09),.008,.008,4);
        for (const d of sides) b.rod(chrome,p(s+.14,1,-.17),p(s+.14+d*.105,.909,-.09),.014,.019,5);
      }
    }
  }
  for (const y of [-H,0,H,2*H]) {
    const left=y>0?-4.65:-7.35, end=y===H?9.5:5.15;
    function deck(x1,x2,z1,z2,ix,iz) {
      const x=(x1+x2)/2, z=(z1+z2)/2, w=x2-x1, d=z2-z1;
      b.box('plaster:#f3f0ef',x,y-1.08,z,w,1.075,d);
      b.floor('tile:#e5dccb',x,z,w,d,y);
      b.box('plaster:#e2dcd4',x+ix/2,y-1.4,z+iz/2,w-Math.abs(ix),.32,d-Math.abs(iz));
    }
    deck(-10,10,-9.5,-5.15,0,-.33);
    deck(-10,left,-5.15,end,-.33,0);
    deck(4.65,10,-5.15,end,.33,0);
    rim(left,-5.15,4.65-left,0,y,0,y===-H?4:0);
    rim(4.65,-5.15,0,end+5.15,y,y===0?3.6:0,y===0?6.7:0);
    rim(left,end,0,-end-5.15,y,y===H?end-1.55:0,y===H?end+1.55:0);
    if (y!==H) {
      deck(-10,10,5.15,9.5,0,.33);
      rim(4.65,5.15,left-4.65,0,y,y===0?8.05:0,y===0?12:0);
    }
  }
  for (const d of sides) {
    for (const z of [-5.78,5.78]) {
      const x=d*5.36;
      b.lathe(steel,x,z,-H,[[.37,0],[.37,13]],20);
      for (const y of [-H,0,H]) {
        for (const v of [1.2,2.4]) b.lathe(dark,x,z,y+v,[[.373,0],[.373,.017]],20);
        b.lathe(chrome,x,z,y,[[.4,0],[.4,.09],[.37,.115]],20);
        b.disc('#8b8480',x,z,y+.001,.444,.444,.005,16);
      }
    }
    b.box('stone:#c1ab91',d*9.94,-H,0,.12,3.4,19);
    b.floor('#82776b',d*5.9,1.9,.064,14,3.396);
    for (const z of [-3.6,.2,4]) {
      b.floor('#686564',d*7.52,z,.47,.47,3.395);
      for (let i=1;i<=4;i++) b.floor(chrome,d*7.52,z-.25+i*.1,.415,.046,3.39);
      b.disc(light,d*6.44,z,3.382,.098,.098,.015,12);
    }
    // Three courses of bowed red-to-amber cinema panels on graphite backing.
    for (const y of [0,H]) {
      b.box(y===0&&d<0?'#1656a1':'#4b4c52',d*9.94,y,0,.12,3.4,19);
      b.box('#ae2121',d*9.66,y+3.13,0,.48,.27,19);
      for (let j=0;j<23;j++) {
        const z=-9.48+j*.824, col=['#c42726','#e44820','#ee7120','#f59016','#f5ae18'][Math.abs(4-j%8)];
        if (!(y===0&&d<0) && j!==7 && j!==8) for (let k=0;k<3;k++) {
          const point=(v,w,a=0)=>[d*(9.48+.125*(v-1.5)**2+a),y+.18+v*.95,z+w];
          const t=k+.89;
          b.quad(col,point(k,0),point(k,.755),point(t,.755),point(t,0));
          for (const w of [0,.755]) b.quad('#a72720',point(k,w),point(t,w),point(t,w,.16),point(k,w,.16));
        }
        if (j%2) b.disc(light,d*8.15,z,y+3.385,.09,.09,.012,10);
      }
      b.box('#28252b',d*9.49,y,0,.79,.135,19);
      b.box('#3b4939',d*9.12,y+.01,-2.87,.69,.36,1.67);
      b.box('#ad2527',d*9.1,y+.37,-2.87,.71,.098,1.75);
      b.box('#af2624',d*9.39,y+.55,-2.87,.125,.32,1.75);
    }
  }
  // Coloured dots on the blue return and the tiered striped stand on the near bridge.
  for (let j=0;j<25;j++) {
    const z=-9+j*.73, y=1.77+Math.sin(j*4)*.95, r=.14+(j%4)*.076;
    const p=(i,t)=>[-9.86,y+r*Math.cos(i),z+r*t*Math.sin(i)];
    for (let i=0;i<8;i++) {
      const a=.01+i*.39, c=a+.39;
      b.quad(['#ffc522','#bc2024','#81b431','#f1631c'][j%4],p(a,1),p(c,1),p(c,-1),p(a,-1));
    }
  }
  const sx=-1.87, sz=6.18;
  b.box(pearl,sx,.013,sz-.41,1.79,1.98,.16);
  b.disc('#f3f1e8',sx,sz,.01,.9,.57,.53,40);
  for (let i=0;i<40;i+=2) {
    const p=(j,y)=>[sx+.906*Math.cos(j*Math.PI/20),y,sz+.577*Math.sin(j*Math.PI/20)];
    b.quad('#d21f58',p(i,.052),p(i+1,.052),p(i+1,.511),p(i,.511));
  }
  for (let i=0;i<5;i++) b.disc(pearl,sx,sz,.53+.26*i,.91,.58,.045,24);
  // Recesses behind the arcade bridge and the small machines seen through the handrails.
  b.box('plaster:#eeeae6',0,-H,-9.58,20,14.4,.16);
  for (const x of [-4.6,-3.45,3.45,4.6]) {
    b.box('#21222b',x,-H,-9.38,.72,13,.22);
    for (const d of sides) b.box(steel,x+.28*d,-H,-9.25,.04,13,.06);
  }
  b.floor('#244872',0,-7.45,13,4.02,.009);
  b.disc('#db471e',.05,-6.94,.01,1.58,1.48,.008,32);
  b.box('fabric:#af1921',0,1.97,-5.11,.62,1.57,.026);
  for (const x of [-3.34,-2.44,-1.54,1.48]) {
    const m=x>0?'#bf301c':'#293373', h=x>0?1.95:1.62;
    b.box(m,x,.014,-7.44,.78,h,.86);
    b.box('#1b1b2f',x,.89,-6.99,.64,.59,.056);
    b.box('glow:#657ab8',x,.99,-6.95,.5,.38,.034);
    b.box('glow:#ffac34',x,h-.1,-6.99,.72,.066,.055);
    b.box(m,x,.74,-6.87,.77,.13,.33);
    b.lathe(m,x,-7.44,h,[[.39,0],[.3,.19],[.04,.29]],10);
    for (const k of sides) b.disc(k<0?'#d42d22':light,x+.17*k,-6.8,.87,.044,.044,.02,8);
  }
}
