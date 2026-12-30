// Balad, Rosha Department Store, Dezashib — poi_photo-856515 (25 February 2022).
export const section = {
  title: 'Twin escalator well · women’s floor landing', fa: 'چاهک پله‌برقی‌های دوقلو و پاگرد بخش بانوان',
  photos: ['https://cdn.balad.ir/crowd-images/all/original/fe1a87aaa90043f69dd0dae1a3609bc6-ei_1645813786788.jpg'],
  observed: 'Two glass-sided flights flatten into ribbed steel plates. Black handrail returns frame red and green indicators and a narrow safety board. Beyond the well are a black arched screen, three mannequins on a timber raft, pendant bulbs and foliage flanking a doorway.',
  estimated: 'Eye height is relative to a descending tread. Pitch, clearances, slab edges and distances across the sales floor are scaled from the lower landing. The flights are cut off uphill; distant rails, garments and safety symbols are simplified.',
  camera: [.47, 2.44, 2.43], target: [.11, 1.03, -1.03]
};

export function draw(b, sign) {
  const steel = 'metal:#b4aaa0', edge = 'metal:#dfd7c9', ink = '#19181a', rubber = '#121116';
  const glass = 'glass:#b3d5d3', white = 'plaster:#eee8df', nut = 'wood:#77533f', gold = 'metal:#c09a5e';
  const light = 'glow:#fff1cf', black = 'metal:#353234', base = '#84786a', red = '#981c2d';
  const {sin, cos, PI} = Math;
  // z=0 is the comb. Each pair is [run, lift] on the skirt, including the easing curve.
  const run = [[-.36,0],[.44,0],[.61,.01],[.77,.04],[.93,.09],[1.09,.15],[1.25,.23],[1.41,.32],[4.68,2.19]];
  const strip = (m, x, y, w, h) => {
    for (let i=1;i<run.length;i++) {
      const [a,u] = run[i-1], [c,v] = run[i];
      b.quad(m,[x,y+u,a],[x+w,y+u+h,a],[x+w,y+v+h,c],[x,y+v,c]);
    }
  };
  // Sweep the flat, bevel-edged rubber continuously around each newel.
  function belt(x) {
    const profile = [[-.039,-.019],[-.039,.009],[-.029,.018],[.029,.018],[.039,.009],[.039,-.019]];
    let prev;
    function sectionAt(z,y,a) {
      const pts = profile.map(([w,h]) => [x+w,y+h*cos(a),z-h*sin(a)]);
      if (prev) pts.forEach((p,i) => {
        const k = (i+1)%pts.length;
        b.quad(i===1||i===3?'metal:#474349':rubber,prev[i],prev[k],pts[k],p);
      });
      prev = pts;
    }
    for (let i=16;i>=0;i--) sectionAt(-.36-.4*sin(i*PI/16),.55+.4*cos(i*PI/16),i*PI/16);
    for (const [z,y] of run.slice(1)) sectionAt(z,y+.95,Math.min(.52,Math.max(0,(z-.44)*.55)));
    const tip = (i,s) => [x,.55+s*.39*cos(i*PI/16),-.36-.39*sin(i*PI/16)];
    for (let i=0;i<8;i++) b.quad(glass,tip(i,1),tip(i+1,1),tip(i+1,-1),tip(i,-1));
    strip(glass,x,.177,0,.75);
    strip(steel,x-.012,.916,.024,0);
    for (const [z,y] of [ [1.41,.32],[2.5,.943],[3.59,1.57] ]) b.box('#81918b',x,y+.18,z,.009,.737,.006);
  }
  for (const side of [-1,1]) {
    const x = side*.72;
    b.box(black,x,-.16,-.67,1.44,.152,1.34);
    for (let j=0;j<4;j++) b.box(steel,x,-.008,-.1675-j*.335,1.421,.01,.331);
    for (let j=1;j<76;j++) b.floor(j%3?'#a29a8f':'#ccc0af',x,-.0175*j,1.417,.004,.003);
    b.box(edge,x,0,-.013,1.04,.012,.06);
    for (let j=-5;j<=5;j++) b.disc(black,x+j*.093,-.018,.012,.004,.004,.001,6);
    strip(black,x-.72,-.44,1.44,0);
    let z=0, y=0;
    for (let j=0;j<13;j++) {
      const dy = [0,0,.06,.13][j]??.2, d = Math.sqrt(.16-dy*dy);
      y += dy;
      b.box('#242327',x,y-.235,z+d/2,1.004,.235,d-.004);
      const ribs = j<3 ? 28 : 18;
      for (let g=-ribs;g<=ribs;g++) b.floor('metal:#585454',x+g*.486/ribs,z+d/2,.006,d-.005,y+.001);
      b.floor('#888078',x,z+.004,1,.005,y+.002);
      z += d;
    }
    for (const s of [-1,1]) {
      const a = x+s*.502, rail = x+s*.61;
      belt(rail);
      strip(ink,a,-.43,0,.577);
      strip(steel,a,.147,s*.1,.031);
      strip(ink,rail-s*.008,.178,s*.019,0);
      strip(steel,rail+s*.011,.178,s*.099,-.031);
      strip('#69615c',x+s*.72,.147,0,-.587);
      b.box(black,rail,-.003,-.363,.215,.157,.02);
      b.disc(black,rail-s*.056,.164,.167,.033,.039,.006,12);
      b.disc(side<0?'glow:#2cfa9c':'glow:#ff2045',rail-s*.056,.164,.174,.025,.03,.004,12);
      b.floor('#fff4dd',rail-s*.056,.164,.033,.007,.179);
      for (let j=0;j<50;j++) {
        const z = -.29+j*.099, h = z<.44?0:z<1.38?.35*(z-.44)**2:.573*(z-.85);
        b.floor('glow:#b5d7ff',a-s*.004,z,.012,.013,h+.125);
      }
    }
    b.box(white,side*1.573,0,-.48,.26,1,.99);
    b.box(steel,side*1.573,1,-.48,.27,.026,1.01);
    b.box(edge,side*1.61,1.026,-.48,.018,.002,.99);
    b.box(black,side*1.52,-.092,1.67,.16,.092,6.02);
    b.box(glass,side*1.59,0,2.34,.017,1.02,4.68);
    b.box(steel,side*1.59,1.02,2.34,.046,.039,4.68);
  }
  b.floor('#e1b54f',-.72,-.59,.32,.38,.006);
  b.box(white,-.016,0,-.175,.178,.745,.023);
  for (let i=0;i<4;i++) {
    const y = .21+.147*i, ring = (a,r) => [r*cos(a)-.016,y+r*sin(a),-.162];
    for (let j=0;j<16;j++) {
      const a=j*PI/8, c=a+PI/8;
      b.quad(red,ring(a,.05),ring(a,.061),ring(c,.061),ring(c,.05));
    }
    b.box(ink,-.016,y-.03,-.16,.017,.043,.004);
    b.ball(ink,-.016,y+.024,-.16,.01,.01,.004,5);
    b.rod(red,[-.056,y+.04,-.154],[.024,y-.04,-.154],.006);
  }
  b.box(black,0,0,-1.77,.025,1.3,.51);
  b.box(white,.014,.12,-1.77,.006,1.12,.47);
  // Cutaway at the well: tile aisle, wood concession floors and a narrow strip of the upper slab.
  b.box('#a79d91',0,-.24,-7.34,16,.235,12);
  for (let i=-10;i<10;i++) for (let j=0;j<15;j++) {
    const x=.8*i+.4, z=-1.74-.8*j;
    b.floor(j>=5&&Math.abs(x-.8)>1.6?'wood:#bd9069':['#ded6ca','#e4dcd1','#e9e1d6'][(j+30+i*i)%3],x,z,.794,.794,0);
  }
  b.box(white,0,0,-13.37,16,3.54,.1);
  b.box(white,0,3.4,-7.34,16,.29,12);
  for (const s of [-1,1]) {
    b.box(white,4.8*s,-.24,1.67,6.4,.24,6.02);
    b.box(white,4.8*s,3.4,1.67,6.4,.29,6.02);
    b.box(white,7.99*s,0,-4.3,.14,3.5,18);
    for (let i=0;i<38;i++) b.box(nut,4.6*s,3.28,-2.62-.28*i,6.8,.12,.064);
    for (let i=0;i<7;i++) {
      const x=s*(2+i*.8);
      b.disc(ink,x,-6.5,3.1,.063,.063,.23,8);
      b.disc(light,x,-6.5,3.096,.051,.051,.006,8);
    }
  }
  // Pierced charcoal screen alongside the right-hand return.
  b.box(ink,1.84,1.99,-1.1,.18,.14,4.6);
  b.box('#493f3b',1.84,2.13,-1.1,.205,.018,4.61);
  b.box(ink,3.98,1.99,-3.31,4.1,.14,.18);
  b.box(ink,1.84,0,-1.1,.18,.67,4.6);
  for (let j=0;j<5;j++) {
    const z=-2.94+.92*j;
    for (const s of [-1,1]) b.box(ink,1.84,.67,z+s*.404,.18,1.32,.112);
    const arc = (x,k) => [x,1.61+.38*sin(k*PI/12),z+.348*cos(k*PI/12)];
    for (let i=0;i<12;i++) {
      b.quad('#302d2c',arc(1.75,i),arc(1.93,i),arc(1.93,i+1),arc(1.75,i+1));
      for (const x of [1.75,1.93]) {
        const a=arc(x,i), c=arc(x,i+1);
        b.quad(ink,a,c,[x,1.99,c[2]],[x,1.99,a[2]]);
      }
    }
  }
  for (const [x,z,w,d] of [[-1.56,-3.35,.61,1.64],[-2.64,-4.07,1.56,.54],[2.14,-4.46,.63,2.09]]) {
    b.floor(base,x,z,w+.14,d+.12,.005);
    b.box(x>0?ink:'metal:#a78f80',x,0,z,w,.73,d);
    b.box(edge,x,.73,z,w+.018,.035,d+.018);
    b.box(glass,x,.765,z,w,.37,d);
    for (let i=-2;i<=2;i++) b.disc(i%2?edge:gold,x+i*w*.13,z+i*d*.15,.766,.061,.045,.055,8);
  }
  b.disc(gold,2.11,-3.83,1.135,.015,.015,.23,8);
  b.lathe(ink,2.11,-3.83,1.33,[[.13,0],[.105,.18]],12);
  b.disc(light,2.11,-3.83,1.505,.102,.102,.006,12);
  b.box(white,-3.91,0,-3.85,1.11,3.4,.62);
  b.box('glow:#e9e5ff',-3.91,1.26,-3.52,.83,.97,.053);
  b.box('#b4a2bb',-3.91,1.27,-3.49,.78,.95,.012);
  b.ball('#90687a',-3.8,1.95,-3.48,.127,.22,.022,10);
  b.box(edge,-3.83,1.65,-3.451,.045,.174,.015);
  b.ball('glow:#f5f2ff',-3.83,1.639,-3.442,.035,.041,.018,6);
  // The offset timber raft, gold figure in red, camel cape and spotted top on a cream drum.
  b.floor('#ab9c89',.26,-4.02,1.67,1.43,.004);
  b.box(ink,.26,0,-4.02,1.22,.125,1.08);
  b.box(nut,.26,.125,-4.02,1.53,.1,1.32);
  b.disc(white,.61,-4.16,.225,.275,.245,.238,8);
  for (const [i,x,z,h,coat] of [[0,-.1,-3.69,.225,'fabric:#9b323b'],[1,.06,-4.41,.225,'fabric:#b3875d'],[2,.61,-4.16,.463,'fabric:#583427']]) {
    const skin=i?'#dac9b3':'metal:#e4ba60';
    b.disc(base,x,z,h,.19,.141,.008,10);
    for (const s of [-1,1]) {
      const foot=x+s*(i ? .084 : .17);
      b.rod(i===2?ink:skin,[foot,h+.037,z],[x+s*.09,h+.87,z],i===2 ? .114 : .036,.09,9);
      b.ball(skin,foot,h+.037,z+.041,.055,.038,.113,7);
      b.rod(i===2?ink:coat,[x+s*.15,h+1.4,z],[x+s*.252,h+.94,z+.04],.085,.065,8);
      b.ball(skin,x+s*.255,h+.89,z+.05,.041,.092,.048,7);
    }
    if (!i) b.lathe(ink,x,z,h,[[.228,.72],[.17,1.06],[.184,1.35]],12,.65);
    b.lathe(coat,x,z,h,[[i ? .242 : .19,i ? .73 : 1],[.166,1.12],[.209,1.38],[.162,1.45],[.061,1.49]],14,.7);
    b.disc(skin,x,z,h+1.46,.057,.055,.13,9);
    b.ball(skin,x,h+1.66,z,.096,.134,.109,10);
    if (i===1) b.lathe(ink,x,z,h,[[.151,1.59],[.115,1.77],[.05,1.8],[0,1.8]],12);
    if (!i) b.quad(ink,[x-.02,h+1,z+.14],[x+.02,h+1,z+.14],[x+.086,h+1.447,z+.15],[x-.081,h+1.447,z+.15]);
    if (i===2) for (let j=0;j<108;j++) {
      const a=j*2.4, t=j/170, r=.17+Math.abs(.37-t)*.195;
      const spot=(u,v)=>[x+r*sin(a+u),h+.75+t+v,z+r*.7*cos(a+u)];
      b.quad(j%3?ink:'#ba9057',spot(-.11,0),spot(.01,.027),spot(.087,0),spot(-.02,-.023));
    }
  }
  // Low hanging clusters ahead of the exit and its two planting panels.
  for (let i=0;i<15;i++) {
    const x=.24+.453*cos(2.4*i), z=-3.91+.49*sin(2.4*i), y=2.38+.104*(i%5);
    b.rod(gold,[x,y,z],[x,3.4,z],.005,.005,5);
    b.disc(gold,x,z,y+.038,.02,.02,.047,6);
    b.ball(light,x,y,z,.048,.054,.048,7);
  }
  b.box(black,1.33,0,-13.23,1.85,2.35,.1);
  b.box('glow:#c7d4dc',1.33,.02,-13.16,1.7,2.22,.03);
  b.box(glass,1.33,0,-13.1,1.7,2.27,.021);
  b.box(steel,1.33,0,-13.06,.049,2.3,.039);
  b.box('glow:#258056',1.33,2.49,-13.21,.26,.093,.02);
  for (const x of [-1.17,3.85]) {
    b.box('#1c3727',x,0,-13.04,2.67,3.34,.48);
    for (let j=0;j<310;j++) {
      const a=x+1.22*sin(j*5.25), h=.21+(j*1.238)%3, z=-12.77+.13*cos(j*22.2);
      b.quad(['#275738','#53753f','#819646','#1f4826'][j%4],[a,h+.11,z],[a+.09,h,z+.1],[a+.12*sin(j),h-.23,z+.13],[a-.092,h,z+.05]);
    }
  }
  // Receding rails framing the landing.
  const cloth = ['#e7d8ca','#232129','#72424a','#303448','#cba269','#f2e9df','#3c3537'];
  for (const [x,z] of [[-2.53,-1.24],[-2.51,-5.75],[-1.16,-7.7],[-2.9,-8.4],[-4.86,-9],[-4.7,-11.65],[2.78,-6.73],[4.48,-7.4],[2.99,-9.6],[3.62,-2.62]]) {
    const frame=x>0?gold:black;
    b.floor(base,x,z,1.53,.59,.006);
    for (const s of [-1,1]) b.box(frame,x+s*.68,0,z,.026,1.63,.026);
    b.box(frame,x,1.6,z,1.4,.034,.034);
    for (let i=0;i<16;i++) {
      const a=x-.59+.079*i, h=.21+.11*(i%4);
      b.quad(steel,[a-.008,1.61,z],[a+.008,1.61,z],[a+.008,1.46,z],[a-.008,1.46,z]);
      b.lathe('fabric:'+cloth[(i+Math.floor(-z))%7],a,z,0,[[.061,h],[.044,1.37],[.014,1.495]],5,4);
    }
  }
  for (const x of [2.4,4.32]) b.box(ink,x,3.06,-6.55,.016,.34,.016);
  sign(3.36,2.963,-6.55,2.13,.53,'','NiMoti','transparent','#f9d99d');
  sign(-2.53,1.688,-1.2,.69,.126,'','PUNT ROMA','#eddfc7','#65534c');
  sign(-2.87,1.76,-5.74,.34,.189,'','20%','#bd2936','#ffffff');
  sign(-1.1,1.76,-7.7,.45,.21,'','NEW COLLECTION','#13877e','#ffffff');
}
