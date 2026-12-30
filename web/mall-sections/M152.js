export const section = {
  title: 'Rosha · Winter Sale display below the right-hand glazing',
  fa: 'روشا · تابلوی حراج زمستانی زیر شیشه‌های سمت راست',
  photos: [
    // Balad, Tehran, Dezashib · 479wHAiiQxMWNl · poi_photo-730696
    'https://cdn.balad.ir/crowd-images/all/original/7melOyucSixvU3-b73f67953f64493e8e45d678dbaedf9d.jpg'
  ],
  observed: 'Balad 730696 shows a red GO SPORT panel spanning three cladding bays, a tilted speech balloon, black حراج with a white offset, and Winter Sale. A young tree stands by the left edge, beside the recessed glass doors and vertical strings of lights.',
  estimated: 'Reflections hide any merchandise behind the glass. This frames the photographed street display below it. Panel dimensions follow an estimated 1.2 × 0.6 m joint grid; projection, branch cover and the obscured end of the graphic are approximate. Small print omitted.',
  camera: [-1.28, 1.48, 4.24], target: [-0.08, 2.37, 0]
};

function artwork(b, sign) {
  const ink = '#25171f', paper = '#fff6ec', red = '#ee3435';
  // Coordinates on the rectified 2:1 panel, measured down from its top left.
  const p = (u,v,k) => [(u-540)/300, 3.36-v/300, .081+k*.0012];
  const fill = (m,k,a,c,d,e) => b.quad(m,p(...a,k),p(...c,k),p(...d,k),p(...e,k));
  function stroke(m,k,w,path,dx=0,dy=0) {
    let a,c;
    for (let i=0; i<path.length; i+=2) {
      const lo = Math.max(i-2,0), hi = Math.min(i+2,path.length-2);
      const x = path[i]+dx, y = path[i+1]+dy, u = path[hi]-path[lo], v = path[hi+1]-path[lo];
      const r = w/(2*Math.hypot(u,v)), d = p(x-v*r,y+u*r,k), e = p(x+v*r,y-u*r,k);
      if (i) b.quad(m,c,a,d,e);
      a=d; c=e;
    }
  }
  b.box('metal:#c7ac93',0,1.55,.038,3.624,1.82,.076);
  b.box('#c41d29',0,1.56,.078,3.60,1.8,.004);
  const bubble = [306,120,308,93,314,78,326,71,345,70,888,123,910,127,920,136,923,154,
    911,387,907,400,898,407,880,409,458,362,463,400,436,371,419,361,401,358,
    317,353,304,349,298,341,296,327,306,120];
  stroke('#791823',1,21,[308,346,338,378,445,385,468,414,471,390,889,429,910,397]);
  for (let i=323;i<891;i+=7) {
    const y = 353+(i-323)*.092;
    stroke(ink,2,2,[i,y,i+21,y+23]);
  }
  fill(red,3,[310,89],[299,344],[905,401],[922,148]);
  fill(red,3,[310,89],[922,148],[910,128],[326,71]);
  fill(red,3,[299,344],[317,353],[880,409],[905,401]);
  fill(red,4,[406,350],[462,400],[458,362],[457,352]);
  stroke(ink,5,7,bubble);
  stroke('#561626',6,2,[315,77,338,67,892,119,916,129,921,145]);
  stroke(ink,6,3,[313,82,308,108,311,337,316,348,417,357,438,369]);
  stroke(ink,6,10,[309,351,343,383,444,388,467,412,466,386,881,430,905,406]);
  fill('#eadbd7',4,[513,426],[514,446],[705,467],[704,447]);
  // The stretched join, diamond dot and dropped white impression of حراج.
  for (const [m,k,x,y] of [[paper,7,3,7],[ink,8,0,0]]) {
    const pen = (w,...points) => stroke(m,k,w,points,x,y);
    pen(21,352,138,363,127,376,120,387,118,400,121,414,130,434,144,460,156);
    pen(19,459,156,419,156,392,159,370,166,356,175,347,187,344,202,347,216,355,228,367,236,383,242,404,245,424,244,450,240);
    pen(22,396,190,412,207);
    pen(22,483,200,491,148,498,91);
    pen(21,481,236,501,232,516,225,529,213,536,199,538,184,533,153);
    pen(21,536,173,546,186,561,192,739,215,789,221,825,221,854,217,877,209);
    pen(21,875,210,847,198,823,184,806,178,794,178,782,183,769,194);
  }
  sign(.55,2.37,.094,1.37,.202,'','Winter Sale','transparent',ink);
  // Small square GO mark with a double, grey-edged loop.
  fill('#18121a',1,[122,335],[122,450],[250,450],[250,335]);
  for (const x of [125,247]) stroke('#a2bb53',2,5,[x,335,x,450]);
  for (const [m,k,w] of [['#92808a',3,34],[paper,4,17]]) {
    for (const x of [159,215]) {
      const loop=[];
      for (let i=0;i<=36;i++) {
        const t=x===159 ? -.89-i*.15 : i*Math.PI/18;
        loop.push(x+24*Math.cos(t),380+24*Math.sin(t));
      }
      stroke(m,k,w,loop);
    }
    stroke(m,k,w,[158,382,189,382]);
  }
  sign(-1.18,1.901,.092,.38,.068,'','S P O R T','transparent',paper);
}

export function draw(b,sign) {
  const silver = 'metal:#ccc8bf', chrome = 'metal:#ad9681', gasket = '#322f30';
  const box = (...args) => b.box(...args);
  // Warm, open-jointed rainscreen; cut stones at the jamb and at grade.
  box('#6e625d',2.025,0,-.8,9.15,4.78,1.50);
  const levels = [0,.36,.96,1.56,2.16,2.76,3.36,3.96,4.56,4.78];
  for (let i=0;i<levels.length-1;i++) {
    const y=levels[i]+.005, h=levels[i+1]-y-.005;
    for (let j=-1;j<7;j++) {
      const color=['stone:#dfd3c4','stone:#e4d7c9','stone:#e2d5c8','stone:#dccfc0'][(j+1+3*i)%4];
      box(color,j===-1?-2.175:-1.2+j*1.2,y,-.028,j===-1?.736:1.188,h,.056);
    }
    box('stone:#b9a998',-2.552,y,-.79,.024,h,1.56);
  }
  for (let i=0;i<3;i++) box(['#c9b8a7','#b8a592','#958173'][i],.01,1.478+i*.022,.002,3.59,.024,.003+i*.001);
  artwork(b,sign);

  // Sill and alternate capped and recessed verticals of the reflective upper band.
  box(gasket,.225,4.77,-.49,12.75,.09,1.09);
  box(silver,.225,4.802,.064,12.75,.054,.096);
  for (let i=-3;i<7;i++) {
    const x=-2.1+i*1.2;
    box(i%2?'#536776':'#607483',x+.6,4.85,-.22,1.2,2.85,.1);
    box(i%2?silver:gasket,x,4.85,-.045,.047,2.85,.17);
    b.quad('glass:#7894a4',[x,4.85,.01],[x+1.2,4.85,.01],[x+1.2,7.7,.01],[x,7.7,.01]);
    box(gasket,x+.6,6.91,.02,1.2,.027,.02);
  }
  // Last bay of the entrance: mitred nosings, dark glass, festoon wires and canopy.
  for (let i=0;i<4;i++) {
    box('stone:#b4a99e',-4.35,0,-.8-i*.151,3.6,.17*(i+1),1.6-i*.302);
    box('stone:#cec2b4',-4.35,.17*(i+1)-.03,-.302*i-.135,3.6,.03,.316);
    box('#786f67',-4.35,.17*(i+1)-.042,-.302*i-.005,3.6,.012,.02);
  }
  box('#382b27',-4.35,.68,-1.62,3.6,2.24,.04);
  for (let i=0;i<4;i++) {
    const x=-3-i*.9;
    box('glass:#887667',x,.68,-1.35,.88,2.24,.02);
    for (const a of [-.424,.424]) box(chrome,x+a,.68,-1.318,.038,2.24,.064);
    for (const y of [.68,2.86]) box(silver,x,y,-1.325,.85,.059,.068);
    box('glow:#efcb8a',x,2.48,-1.54,.21,.019,.02);
  }
  box('stone:#c1ac94',-4.35,2.92,-1.42,3.6,1.86,.24);
  for (let i=0;i<42;i++) {
    const x=-2.62-.084*i;
    box('#67544a',x,3.02,-1.29,.007,.77,.007);
    for(let n=0;n<12;n++) box(n%3?'#a3845f':'glow:#ffd89f',x+.008,3.03+n*.064,-1.285,.018,.012,.011);
  }
  for (const y of [3.02,3.785]) box('#5a4a43',-4.35,y,-1.29,3.59,.012,.012);
  box('stone:#c8b9a4',-4.35,4.59,-.76,3.6,.19,1.55);
  for (let i=0;i<4;i++) box(silver,-2.65-i*1.08,4.53,.1,.152,.19,2.84);
  box('glass:#89a9ab',-4.35,4.74,.81,3.6,.025,1.43);

  // Paver grid, narrow square tree pit and alternating painted kerb stones.
  box('concrete:#635d5a',0,-.29,.9,12,.24,1.8);
  for(let i=-20;i<20;i++) for(let j=0;j<6;j++) {
    if ((i===-8||i===-7) && j>=4) continue;
    b.floor((i+2*j)%3?'concrete:#9c9791':'concrete:#938f89',.3*i+.15,.3*j+.15,.294,.294,0);
  }
  for (let i=-10;i<10;i++) box(i&2?'concrete:#215746':'concrete:#efeae1',i*.6+.3,-.29,1.89,.596,.297,.18);
  box('concrete:#55545a',0,-.4,4,12,.11,4.05);
  b.floor('#695241',-2.1,1.5,.595,.595,-.027);
  const bark='wood:#81756a';
  b.rod(bark,[-2.1,-.03,1.5],[-2.18,2.41,1.48],.026,.012);
  for(let i=0;i<5;i++) {
    const y=1.94+i*.116, dx=i%2?-.15:.19;
    const end=[-2.17+dx,y+.20+.045*i,1.46+i*.016];
    b.rod(bark,[-2.165,y,1.48],end,.012,.004);
    for (let j=0;j<4;j++) b.ball('#768049',end[0]+j*.014-.02,end[1]+(j%2)*.025,end[2],.013,.024,.009,5);
  }
  // Overhanging conifer sprays on the far edge of the view.
  for(let i=0;i<9;i++) {
    const y=1.1+i*.54, length=1.76+.53*Math.cos(i*2.7), z=1.04+.26*Math.cos(i);
    b.rod('wood:#534337',[3.68,y,1.1],[3.68-length,y-.58,z],.053,.009);
    for(let j=1;j<=16;j++) {
      const x=3.68-length*j/16, h=y-.58*j/16, a=1.1+(z-1.1)*j/16;
      const d=.29+.13*Math.sin(i+j), r=j%2?.24:-.24;
      b.rod(bark,[x,h,a],[x-d,h-.12,a+r],.011,.003,5);
      for (let f=0;f<10;f++) {
        const u=x-d*f/10,v=h-.012*f,w=a+r*f/10,s=f%2?1:-1;
        b.quad(['#284337','#3c543e','#4c6446','#253b32'][(i+j+f)%4],
          [u,v,w],[u-.12,v+.13*s,w+.07],[u-.19,v+.14*s,w+.09],[u-.06,v-.023,w]);
      }
    }
  }
}
