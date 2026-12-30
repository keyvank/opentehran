// Balad, Boostan Mall, Punak: poi_photo-1124203 (daylight, facing the water steps).
export const section = {
  title: 'Boostan’s stepped glass arches and radial fanlight',
  fa: 'قوس‌های پلکانی و نورگیر شعاعی نمای بوستان',
  photos: ['https://cdn.balad.ir/crowd-images/all/original/3409f058c5704ecaad059b6fea6f09ad-ei_1661605045577.jpg'],
  observed: 'Four successively recessed bands of pale mirrored glass, dark paneled soffits, bronze-toned crown trim and a small sunburst around the round-headed central light. The flanking glass grids turn diagonally at the shoulders. The blue welcome board spells the name BUSTAN in English.',
  estimated: 'Scaled from the sliding doors and six courses below the arch. The frontal photo leaves the return depths, glass tint, roof profile behind the trim and vestibule depth uncertain. The side bays and planted water terrace are cropped to frame the elevation.',
  camera: [0.8, 2.15, 17.4], target: [0, 6.8, 0]
};

export function draw(b, sign) {
  const frame = 'metal:#303e46', edge = 'metal:#667981', silver = 'metal:#c7c9c4';
  const dusk = 'metal:#242e32', umber = 'metal:#544f43', glow = 'glow:#fff1c8';
  const beam = (a, c, r = .052, key = frame) => b.rod(key, a, c, r, r, 4);
  const move = ([x,y,z], dz) => [x,y,z+dz];
  const mix = (a, c, t) => a.map((v,i) => v+(c[i]-v)*t);
  // Silvered backing, with the daylight reflection changing from skyline to sky.
  const sky = ['#435552','#788277','#c5bfa2','#d5d0b5','#d8d6bf','#d5d7c6',
    '#c6d1c9','#becfcf','#b8cacf','#c2d4d7','#cededf','#c7dce0','#dae6e5','#d4e5e9'];
  function lite(a, c, d, e, tint) {
    const h = Math.floor((a[1]+c[1]+d[1]+e[1])/4);
    b.quad(tint || sky[Math.min(13,h)], a,c,d,e);
    if (!tint && h===1) {
      // Low, uneven line of reflections across the feet of the mirrored panels.
      const base = [a,c,d,e].filter(p=>p[1]<1.2).map(p=>move(p,.012));
      const top = ([x,,z]) => [x,1.87+.17*Math.sin(x*1.6),z];
      b.quad('#495855',base[0],base[1],top(base[1]),top(base[0]));
    }
    b.quad('glass:#a0bdc3', ...[a,c,d,e].map(p => move(p,.025)));
  }
  function ribbon(A, B, tint, outer = true) {
    for (let i=0; i<A.length; i++) {
      beam(A[i], B[i], .047);
      if (!i) continue;
      lite(A[i-1],A[i],B[i],B[i-1],tint);
      if (outer) beam(A[i-1],A[i],.065,edge);
      beam(B[i-1],B[i],.068);
    }
  }
  // The straight jambs continue into eleven chords, including one flat crown pane.
  const path = (r,z,rise=0) => Array.from({length:24}, (_,i) => {
    const t = Math.PI*Math.max(0,Math.min(11,i-6))/11;
    return [-r*Math.cos(t), (6.6+rise)*Math.min(i,23-i,6)/6 + r*Math.sin(t), z];
  });
  for (let k=0; k<4; k++) {
    const r=7.7-1.1*k, z=1.6-1.1*k;
    const A=path(r,z), B=path(r-1.1,z), C=path(r-1.1,z-1.1);
    ribbon(A,B);
    for (let i=0; i<24; i++) {
      beam(B[i],C[i],.047);
      if (!i) continue;
      const m=mix(B[i-1],C[i-1],.63), n=mix(B[i],C[i],.63);
      b.quad(i>6 && i<18 ? dusk : 'metal:#596567',B[i-1],B[i],n,m);
      b.quad(i%3 ? umber : 'metal:#726f61',m,n,C[i],C[i-1]);
      beam(m,n,.032,dusk);
      if (!k) b.quad('metal:#687277',A[i-1],A[i],move(A[i],-6.1),move(A[i-1],-6.1));
    }
  }
  // A smoother rolled flashing spans only the high part of the outer polygon.
  const rim = (t,r,z) => [-r*Math.cos(t),6.6+r*Math.sin(t),z];
  for (let i=0; i<42; i++) {
    const u=(12+i)*Math.PI/66, v=u+Math.PI/66;
    const a=rim(u,8.04,1.7), c=rim(v,8.04,1.7);
    b.quad(i%6 ? 'metal:#9d916e' : 'metal:#a99979',rim(u,7.6,1.7),rim(v,7.6,1.7),c,a);
    b.quad(edge,a,c,move(c,-.37),move(a,-.37));
    beam(a,c,.025,silver);
  }
  const fan=path(2.07,-2.62,.35), light=path(.88,-2.13,.53);
  ribbon(path(3.3,-2.8),fan,'#505d60');
  ribbon(fan,light,'#bac9c6',false);
  for (let i=7;i<=15;i+=2) lite(light[6],light[i],light[i+1],light[i+2],'#d2dcd3');
  beam(light[6],light[17]);
  lite(light[0],light[6],light[17],light[23],'#c2cac1');

  // Folded shoulders: three parallel mitred contours on each side, then
  // a narrow bay set back between the projecting wing and the arch drum.
  for (const s of [-1,1]) {
    const pt=(x,y,z=1.6) => [s*(8.25+x),y,z];
    const contours=[0,1.1,2.2].map(d => [pt(0,11-d),pt(1.1,11-d),
      pt(2.2-.414*d,11-d),pt(4.4-d,8.8-.414*d),pt(4.4-d,6.6)]);
    ribbon(contours[0],contours[1]);
    ribbon(contours[1],contours[2],undefined,false);
    const diagonal=contours.map(c=>mix(c[2],c[3],.5));
    beam(diagonal[0],diagonal[2]);
    ribbon([pt(0,8.8),pt(1.1,8.8)],[pt(0,6.6),pt(1.1,6.6)],undefined,false);
    const mitre=contours[2][3], middle=pt(1.1,mitre[1]);
    lite(pt(1.1,8.8),contours[2][2],mitre,middle,sky[7]);
    lite(middle,mitre,pt(2.2,6.6),pt(1.1,6.6),sky[7]);
    beam(pt(1.1,6.6),pt(2.2,6.6));
    const row=h=>Array.from({length:5},(_,i)=>pt(i*1.1,h));
    for (let i=0;i<3;i++) ribbon(row(6.6-2.2*i),row(4.4-2.2*i),undefined,false);
    const wing=[pt(0,0),...contours[0],pt(4.4,0)];
    for (let i=1;i<wing.length;i++)
      b.quad(dusk,wing[i-1],wing[i],move(wing[i],-6.1),move(wing[i-1],-6.1));
    const joint=[0,1.1,2.2,3.3,4.4,5.5,6.6,8.77,10.76];
    ribbon(joint.map(y=>pt(y>10?-1.77:y>8?-.86:-.55,y,-.55)),
      joint.map(y=>pt(0,y,-.55)),'#869c9e');
    beam(pt(0,11),pt(0,10.76,-.55),.075,silver);
  }

  // The two sliding-door banks and the cream wave on the blue fascia provide scale.
  b.box('stone:#b9b29f',0,-.32,.05,25.4,.32,9.1);
  b.box(dusk,0,0,-1.53,7.88,4.36,.18);
  b.box(frame,0,2.64,.3,8.02,1.72,3.84);
  b.box('metal:#242936',0,2.61,2.14,8.22,.11,.32);
  b.box('#29385f',0,2.74,2.24,8,1.58,.08);
  const wave = x => 3.51+.65*Math.cos((x+3.1)*.55);
  for (let i=0;i<20;i++) {
    const x=-4+i*.4, X=x+.4;
    b.quad('#ccd1cc',[x,wave(x),2.29],[X,wave(X),2.29],[X,4.31,2.29],[x,4.31,2.29]);
    beam([x,wave(x),2.3],[X,wave(X),2.3],.038,'#719bbf');
  }
  b.box(silver,0,4.32,2.25,8.08,.06,.15);
  sign(.03,3.52,2.361,5.08,.6,'مجتمع تجاری اداری بوستان','','transparent','#5a381e');
  sign(.01,3.56,2.375,5.08,.6,'مجتمع تجاری اداری بوستان','','transparent','#eebc5e');
  sign(2.98,3.99,2.35,1.55,.37,'خوش آمدید','','transparent','#966227');
  const welcome='WELCOME TO BUSTAN SHOPPING CENTER';
  sign(.05,3.025,2.35,5.04,.34,'',welcome,'transparent','#52371d');
  sign(.03,3.05,2.37,5.04,.34,'',welcome,'transparent','#ffdf77');
  function monogram(x,y,z,w,ink) {
    const hook=[[0,0],[.09,.45],[.32,.81],[.64,1],[.87,.98],[.98,.83],[.91,.63],
      [.7,.53],[.85,.43],[.82,.21],[.61,.09],[.39,.11],[.14,.28],[.39,.48],[.7,.53]];
    const p=([u,v])=>[x+u*w,y+v*w,z];
    for (let i=1;i<hook.length;i++) beam(p(hook[i-1]),p(hook[i]),w*.054,ink);
    beam(p([.39,.11]),p([.72,1]),w*.057,ink);
  }
  monogram(-3.66,3.06,2.35,1.1,silver);
  monogram(-3.64,3.08,2.42,1.06,frame);
  for (const s of [-1,1]) {
    const x=2.36*s;
    b.box('#283332',x,0,1.97,3.15,2.6,.02);
    b.box('glass:#7b9b98',x,0,2,3.15,2.6,.016);
    for (let j=-2;j<=2;j++) b.box(silver,x+.787*j,0,2.06,.062,2.58,.09);
    for (const h of [2.13,2.54]) b.box(silver,x,h,2.07,3.24,.115,.1);
    for (const h of [.94,1.07]) b.box('#a5b7a9',x,h,2.027,3.14,.065,.012);
    for (const dx of [-.4,.4]) monogram(x+dx-.19,.84,2.09,.39,'#a5b7a9');
    b.box(dusk,x,2.17,2.136,.32,.066,.06);
    for (const dx of [-.77,.77]) b.box(glow,x+dx,2.39,2.03,.4,.046,.026);
    b.box(frame,s*.82,0,.29,.12,2.64,3.55);
    b.box(dusk,s*3.96,0,.29,.08,2.64,3.55);
    for (let i=0;i<4;i++) b.box(glow,.43*s,2.605,1.65-i*.75,.38,.04,.16);
  }

  // Crop at the head of the blue cascade, retaining its paired burgundy beds.
  for (let i=0;i<3;i++) b.box('tile:#358dc1',0,-.17*(i+1),4.76+.32*i,5.2,.17,.32);
  for (const s of [-1,1]) {
    b.box('tile:#2e7fac',6.9*s,-.62,4.32,8.6,.93,2.48);
    b.box('stone:#ae997b',6.9*s,.31,4.32,8.69,.13,2.56);
    b.box('#423831',6.9*s,.44,4.32,8.35,.04,2.19);
    for (let i=0;i<29;i++) {
      const h=.31+.12*Math.cos(i*4+s), x=s*(2.94+.28*i), z=4.26+.5*Math.sin(i*2);
      const leaf=['#743945','#5c2e37','#7b4241','#49572b'][i%4];
      b.ball(leaf,x,.48+h*.62,z,.44,h,.45,5);
      for (let j=0;j<10;j++) {
        const t=j*2.4+i, u=Math.cos(t), v=Math.sin(t), y=.48+h;
        b.quad(j%3 ? leaf : '#963f4b',[x,y-.16,z],[x+.2*u-.12*v,y+.12,z+.2*v+.12*u],
          [x+.44*u,y+.18+h*Math.abs(v),z+.44*v],[x+.2*u+.12*v,y+.12,z+.2*v-.12*u]);
      }
    }
    for (let i=0;i<31;i++) {
      const a=i*2.4, x=4.66*s, d=.29+.016*i, z=3.46;
      b.quad(i%2?'#546029':'#737536',[x,.49,z],[x+.11*Math.cos(a),.99,z+.11*Math.sin(a)],
        [x+d*Math.cos(a),2.24-d,z+d*Math.sin(a)],[x-.1*Math.sin(a),.96,z+.1*Math.cos(a)]);
    }
  }
}
