export const section = {
  title: 'Arrival concourse · looking out through the twin sliders',
  fa: 'پیش‌ورودی بوستان از داخل، رو به درهای کشویی',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/3409f058c5704ecaad059b6fea6f09ad-ei_1661605045577.jpg', // Balad poi_photo-1124203
    'https://cdn.balad.ir/crowd-images/all/original/a8a329eeb7aa497db0dda14500569393-ei_1654353702803.jpg', // Balad poi_photo-990932
  ],
  observed: 'Two four-light door assemblies flank a dark central pane. Three frosted bands break around paired sloping monograms; the transoms show two rows of square lights. Burgundy planting and two spiky crowns frame the blue cascade outside.',
  estimated: 'Only the first bay is visible from outside. This reverse view uses a 2.12 m clear door height for scale, the court’s pale floor finish and an estimated recess depth. Inside hardware, opening travel, planting distances and the tree line seen in reflection are approximate.',
  camera: [1.32, 1.63, 4.85], target: [-0.32, 1.39, 0],
};

export function draw(b, sign) {
  const steel = 'metal:#344957', alloy = 'metal:#dae1de', edge = 'metal:#959f9f';
  const seal = '#293337', frost = '#d5eee4', pane = 'glass:#799e9f';
  const face = (k, x, y, z, w, h) => b.quad(k, [x-w/2,y,z], [x+w/2,y,z], [x+w/2,y+h,z], [x-w/2,y+h,z]);
  // Pale stone, darker towards the interior, separated by fine recessed joints.
  b.box('stone:#99988f', 0,-.17,3.6,18,.164,7.2);
  b.box('stone:#b9b19f', 0,-.18,-5,24,.17,10);
  for (let i = -10; i < 10; i++) for (let j = -5; j < 8; j++) {
    const tint = ['#e5e1d5','#e7e2d9','#d9d7cf','#dcd9cf','#d0cec6','#cbc9c3'];
    const k = j < 0 ? '#d2c7af' : tint[Math.min(2, Math.floor(j/2))*2 + ((i*3+j)&1)];
    b.floor('stone:'+k,(i+.5)*.9,(j+.5)*.9,.896,.896,j < 0 ? -.006 : 0);
  }
  b.box('plaster:#e3ddcf',0,2.74,3.55,18,.31,7.3);
  b.box(steel,0,2.69,-.02,18,.13,.28);
  for (let i=-5; i<=5; i++) b.box('#c3bcaf',i*1.6,2.736,3.65,.009,.005,7.1);
  for (let z=1.8; z<7; z+=1.8) b.box('#c3bcaf',0,2.736,z,18,.005,.009);
  for (const z of [.9,2.7]) for (const x of [-3.48,-1.92,0,1.92,3.48]) {
    b.box(edge,x,2.707,z,.536,.034,.536);
    b.box(seal,x,2.7,z,.489,.01,.489);
    b.box('glow:#fff3d4',x,2.694,z,.435,.009,.435);
    for (const d of [-.11,0,.11]) b.box(alloy,x+d,2.691,z,.008,.004,.44);
  }
  // The cut vinyl is on the outside: trace the slanted A and double bowl in reverse.
  function monogram(x,z) {
    const strokes = [
      [[-21,-24],[-20,-16],[-16,-6],[-10,4],[-3,13],[5,19],[12,21],[17,20],[20,17],[20,12],[18,8],[13,4],[8,3],[-9,1]],
      [[10,3],[15,1],[16,-4],[15,-9],[11,-14],[5,-17],[-2,-17],[-10,-13],[-17,-10]],
      [[8,20],[-4,-16]],
    ];
    for (const path of strokes) {
      const points = path.map(([u,v],i) => {
        const [a,c] = path[Math.max(0,i-1)], [d,e] = path[Math.min(path.length-1,i+1)];
        const s = .023/Math.hypot(d-a,e-c);
        return [-s,s].map(t => [x-u*.01+(e-c)*t,1.18+v*.01+(d-a)*t,z]);
      });
      for (let j=1; j<points.length; j++)
        b.quad(frost,points[j-1][0],points[j-1][1],points[j][1],points[j][0]);
    }
  }
  function leaf(x,sliding) {
    const z = sliding ? .072 : -.02;
    face(pane,x,.055,z,.86,2.035);
    for (const s of [-1,1]) {
      b.box(seal,x+s*.414,.055,z,.018,2.04,.028);
      b.box(alloy,x+s*.438,.018,z,.042,2.095,.058);
      b.box(edge,x+s*.453,.018,z+.031,.009,2.095,.005);
    }
    b.box(alloy,x,.018,z,.838,.083,.061);
    b.box(alloy,x,2.064,z,.838,.052,.061);
    for (const i of [-1,0,1]) {
      const h = i ? .055 : .106, y = 1.18+i*.123-h/2;
      if (!sliding) face(frost,x,y,z+.004,.818,h);
      else for (const s of [-1,1]) {
        const start = x+s*.409, end = x+s*(i ? .196 : .233)-i*.054;
        face(frost,(start+end)/2,y,z+.004,Math.abs(start-end),h);
      }
    }
    if (sliding) monogram(x,z+.005);
  }
  face('glass:#365565',0,.02,0,1.64,2.68);
  b.box(steel,0,0,0,1.67,.074,.125);
  for (const s of [-1,1]) {
    const x = s*2.7;
    for (const u of [.82,4.58,5.75,6.92,8.09]) {
      b.box(steel,s*u,0,0,.14,2.72,.219);
      b.box('metal:#627683',s*u,0,.114,.094,2.72,.012);
      b.box(edge,s*u,0,.008,.16,.13,.241);
      const shadow = (a,v) => [s*u+a+v*.31,.003,v];
      b.quad('stone:#b3b4b1',shadow(-.09,.12),shadow(.09,.12),shadow(.075,2.54),shadow(-.075,2.54));
    }
    face('glass:#709198',s*6.825,0,0,4.35,2.69);
    for (const y of [.04,1.23,2.41]) b.box(steel,s*6.825,y,0,4.35,.068,.12);
    face(pane,x,2.31,0,3.6,.38);
    b.box(edge,x,.002,.034,3.61,.011,.26);
    for (let j=-3;j<=3;j++) b.box(seal,x,.013,.03+j*.034,3.6,.004,.007);
    for (const t of [-1,1]) {
      leaf(x+t*1.35,false);
      leaf(x+t*(s<0 ? .459 : 1.286),true);
      b.box(alloy,x+t*1.78,2.29,0,.044,.4,.063);
    }
    b.box(seal,x,2.11,.031,3.62,.052,.227);
    b.box(alloy,x,2.132,.034,3.62,.18,.243);
    b.box(edge,x,2.279,.158,3.6,.009,.012);
    b.box('metal:#667478',x,2.133,.176,.318,.099,.058);
    b.box('#1c2428',x,2.14,.209,.266,.066,.028);
    b.box('glow:#92cdad',x+.091,2.164,.225,.016,.009,.004);
  }
  // Compressed exterior beyond the glass: the upper lip of the water and its planted banks.
  b.box('stone:#4385aa',0,0,-7.3,3.9,.27,4.7);
  b.floor('#56a9d1',0,-7.3,3.56,4.45,.275);
  b.box('stone:#dfc899',0,.27,-5.03,3.91,.068,.17);
  for (let i=0;i<36;i++) b.floor('#9bd8e9',1.45*Math.sin(i*17),-5.2-i*.113,.15+.04*(i%7),.018,.28);
  const {sin,cos} = Math;
  for (const s of [-1,1]) {
    b.box('stone:#b7a785',s*6.9,0,-7.3,10,.34,4.7);
    b.box('stone:#dfc899',s*6.9,.34,-5.04,10,.07,.19);
    b.box('stone:#dfc899',s*1.88,.27,-7.3,.19,.14,4.7);
    for (let i=0;i<42;i++) {
      const x = s*(2.26+i%14*.71), z = -5.6-Math.floor(i/14)*1.13;
      const y = .735+.135*cos(i*13.4+s), green = i%11===6;
      b.ball(green ? '#68752d' : '#632f37',x,y,z,.585,.52,.79,6);
      for (let j=0;j<20;j++) {
        const a = i+j*2.4, u = x+.39*sin(a), v = z+.48*cos(a), h = y+.34+.13*sin(5*a);
        const color = green ? '#9aab47' : ['#a34750','#88323e','#b4625c','#702432'][j%4];
        b.quad(color,[u,h-.17,v],[u+.115*cos(a),h,v-.115*sin(a)],
          [u+.18*sin(a),h+.21,v+.18*cos(a)],[u-.115*cos(a),h,v+.115*sin(a)]);
      }
    }
    const x=s*5.48, z=-2.46;
    b.lathe('stone:#a39680',x,z,0,[[.28,0],[.4,.51],[.43,.56],[.43,.63],[.34,.63]],16);
    b.disc('#50463b',x,z,.56,.35,.35,.035,16);
    b.rod('wood:#6b563e',[x,.58,z],[x,1.18,z],.115,.071);
    for (let j=0;j<62;j++) {
      const a=j*2.4, r=.19+.84*j/62, h=2.24-.94*r*r;
      const p=(d,y,w)=>[x+d*sin(a)+w*cos(a),y,z+d*cos(a)-w*sin(a)];
      const left=p(.47*r,h*.52+.63,-.048), right=p(.47*r,h*.52+.63,.048);
      b.quad(['#535a2c','#7a792e','#394620'][j%3],p(0,1.08,0),left,p(r,h,0),right);
    }
    for (let j=0;j<10;j++) b.ball(j%2 ? '#65764f' : '#7b8355',s*(.7+1.78*j),.49,-11.6+cos(j),1.69,1.47+.56*sin(j*77),1.51,7);
  }
}
