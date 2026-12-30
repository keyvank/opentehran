export const section = {
  title: 'G1 gallery · paired triangular light wells', fa: 'نورپردازی مثلثی راهروی طبقه همکف سانا',
  photos: [
    'https://cdn.balad.ir/crowd-images/review-photo/1rSmJUx6OiE0qr.jpg', // Balad review_photo-66159
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-a5e4a9ba01fe40db8a91d7e97d4e76ac.jpg', // poi_photo-281979
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-4865015d3b18412396b05e0f5f21a856.jpg' // poi_photo-281982
  ],
  observed: 'The triangles point outwards from a plain spine, with the straight edges on opposite sides of each pair. Two steps of warm cove lighting turn across the gallery above the G1 sign. Small ceiling fittings and square hatches sit between the rows. Gold-framed windows face Springfield across flecked stone.',
  estimated: 'Bay pitch, ceiling height and the concealed lamp and reflector profiles are estimated. Shallow shop interiors and the far crossing are compressed. Slatted seating follows the entrance view; the temporary car display is omitted.',
  camera: [-0.24, 1.65, 9.7], target: [-0.12, 4.1, 0]
};

export function draw(b, sign) {
  const plaster = 'plaster:#e1dad2', white = 'plaster:#f5eee4', dark = 'metal:#252224', gold = 'metal:#d6ad70';
  const lamp = 'glow:#fff7de', cool = 'glow:#e3f7ff', pane = 'glass:#b9c9cc', H = 4.14, sides = [-1, 1];
  const box = (...args) => b.box(...args), floor = (...args) => b.floor(...args);
  const mid = (a, c) => a.map((v, i) => (v + c[i]) / 2);
  function tri(key, a, c, d) {
    const m = a.map((v, i) => (v + c[i] + d[i]) / 3);
    for (const [p,q,r] of [[a,c,d],[c,d,a],[d,a,c]]) b.quad(key,p,mid(p,q),m,mid(p,r));
  }

  // Open the soffit all the way through. u runs in from the point, t away from the hidden lamp.
  const wash = [lamp,lamp,lamp,'glow:#fff2cf','glow:#ffebbe','glow:#ffe4b2','glow:#ffdfab',
    '#ffedc8','#fce7bf','#f9e1b9','#f4ddb6','#efd8b2','#ebd3af','#e5cead','#e1caa9','#ddc6a8','#d6bfa1'];
  floor(plaster,0,0,.96,21.6,H);
  for (const s of sides) {
    floor(plaster,s*2.97,0,.86,21.6,H);
    for (let i=0; i<12; ++i) {
      const z = i*1.8-9.9;
      const p = (u,t,lift=1) => [s*(2.54-2.06*u), H+lift*(.012+u*(.072-.054*t)), z+.4*(s*(1-u)+u*(1-2*t))];
      for (const j of sides) floor(plaster,s*1.51,z+j*.65,2.06,.5,H);
      tri(plaster,p(0,0,0),[s*2.54,H,z-.4*s],p(1,(1+s)/2,0));
      for (const t of [0,1]) b.quad(t?'#bda98f':lamp,p(0,t,0),p(1,t,0),p(1,t),p(0,t));
      b.quad('#d6b989',p(1,0,0),p(1,1,0),p(1,1),p(1,0));
      // Fan the falloff bands into the tip so the bright strip tapers along the illuminated edge.
      for (let j=0; j<wash.length; ++j) {
        const a=j/wash.length, c=(j+1)/wash.length;
        if (!j) tri(wash[j],p(1,0),p((1-c)**3,0),p(1,c));
        else b.quad(wash[j],p((1-a)**3,0),p((1-c)**3,0),p(1,c),p(1,a));
      }
      const x = s*1.45, f = z-.68;
      b.disc('#958a80',x,f,H-.009,.039,.039,.009,8);
      b.rod(dark,[x,H-.055,f],[x,H-.009,f],.013,.018,6);
      if (i%4 === 1) {
        floor('#b6aea4',s*2.22,f,.49,.39,H-.003);
        floor(plaster,s*2.22,f,.477,.376,H-.006);
        b.lathe(white,s*2.66,f,H-.054,[[.048,0],[.069,.023],[.052,.03],[.078,.04],[.078,.054]],10);
        b.disc('#845848',s*2.66,f,H-.057,.012,.012,.004,8);
      }
    }
  }

  // Miter the two continuous light troughs at both ends, including the thin projecting plaster lips.
  const profile = [[3.4,H],[3.4,4.23,'#f1d7bc'],[3.56,4.23,lamp],[3.56,4.07,'glow:#ffe4b2'],
    [3.53,4.07,white],[3.53,4.01,white],[3.99,4.01,plaster],[3.99,4.12,'#f6dfc7'],
    [4.36,4.12,lamp],[4.36,3.95,'glow:#ffe8bc'],[4.31,3.95,white],[4.31,3.89,white],[4.8,3.89,'#ddd3c8']];
  const corner = ([w,y],s,t) => [s*w,y,t*(w+7.4)];
  for (let i=1; i<profile.length; ++i) for (const s of sides) {
    const a=profile[i-1], c=profile[i], k=c[2];
    b.quad(k,corner(a,s,-1),corner(c,s,-1),corner(c,s,1),corner(a,s,1));
    b.quad(k,corner(a,-1,s),corner(c,-1,s),corner(c,1,s),corner(a,1,s));
  }
  box('#9e876a',0,-.105,0,13.8,.1,27.6);
  let seed = 115;
  const rand = () => (seed = seed*16807%2147483647)/2147483647;
  for (let i=-4; i<4; i++) for (let j=-11; j<11; j++) {
    const x=1.2*i+.6, z=1.2*j+.6;
    floor(['stone:#d8b990','stone:#d4b68f','stone:#dbbc93'][Math.floor(rand()*3)],x,z,1.196,1.196,0);
    for (let n=0;n<6;n++) {
      const u=x+rand()-.5, v=z+rand()-.5, r=.012+rand()*.07, d=rand()*.1-.05;
      b.quad(['#af8e6e','#f2d5a9','#947255'][n%3],[u-r,.002,v],[u,.002,v+d-r*.22],[u+r,.002,v+d],[u,.002,v+d+r*.25]);
    }
  }
  for (const z of [-1.6,5.8]) {
    floor('#b59b79',0,z,.74,2.1,.003);
    floor('#91785b',0,z,.57,1.91,.004);
    for (const s of sides) {
      box('metal:#8aa3ac',0,0,z+s*.85,.54,.41,.18);
      box(dark,0,.325,z+s*.943,.2,.04,.008);
    }
    for (let i=-3;i<=3;i++) box('wood:#a57548',i*.077,.41,z,.064,.043,1.88);
  }

  // The grazing lines of light in the glazing are separate from the deep-set window spots.
  for (const s of sides) {
    box(white,5.85*s,3.82,0,2.1,.17,24.4);
    box('#343033',5.85*s,0,0,2.1,.16,24.4);
    box(dark,4.85*s,.09,0,.21,.115,24.4);
    box(white,4.87*s,3.55,0,.16,.34,24.4);
    box(s<0?'#605658':'wood:#8c4c36',6.9*s,.16,0,.1,3.66,24.4);
    for (const t of sides) box(white,5.86*s,.16,t*12.14,2.1,3.66,.12);
    box(white,5.86*s,.16,-5.88,2.1,3.66,.12);
    box('metal:#c8b697',5.81*s,.16,-8.92,.74,.91,4.27);
    box(pane,5.81*s,1.07,-8.92,.74,.35,4.27);
    box(cool,5.81*s,1.42,-8.92,.75,.03,4.28);
    box(dark,5.39*s,3.78,0,.054,.04,24.4);
    box(lamp,5.97*s,3.793,0,.045,.03,24.4);
    for (const z of [-12,-6,-4.5,.1,5.6,9,12]) {
      if (s<0 && (z===.1 || z===-6)) continue;
      box('stone:#211f21',4.8*s,0,z,.25,3.65,.43);
      box('metal:#534749',4.668*s,.18,z+.19,.017,3.46,.015);
      floor('#90755e',4.63*s,z,.19,.53,.003);
    }
    for (let j=-8;j<8;j++) {
      const z=j*1.5;
      b.quad(pane,[4.81*s,.2,z],[4.81*s,.2,z+1.49],[4.81*s,3.55,z+1.49],[4.81*s,3.55,z]);
      b.disc(dark,s*5.39,z+.6,3.61,.075,.075,.17,9);
      b.disc(cool,s*5.39,z+.6,3.603,.061,.061,.008,9);
    }
  }
  // Matte-on-black interlocking G relief over the projecting gold display frames.
  box('#201e21',-4.7,2.56,.55,.24,1.24,10.15);
  box('#372f32',-6.15,.16,.55,.81,.94,9.73);
  box(gold,-6.15,1.1,.55,.83,.03,9.73);
  box(lamp,-6.24,2.77,.55,.048,.045,9.73);
  for (const z of [-3.9,-3.04,-2.18,-1.32,2.42,3.28,4.14,5]) {
    const arc = (a,r) => [-4.568,3.18+r*Math.sin(a),z-r*.77*Math.cos(a)];
    for (let i=0;i<16;i++) {
      const a=.52+i*.33;
      b.quad('#39363a',arc(a,.48),arc(a,.4),arc(a+.33,.4),arc(a+.33,.48));
    }
    box('#373438',-4.57,3.105,z-.155,.03,.08,.36);
  }
  sign(-4.55,3.16,.55,2.08,.94,'گوهربین','GoharBin','transparent','#f6dca3',Math.PI/2);
  for (const [z,w] of [[-3.68,.96],[-2.44,1.35],[-1.2,.96],[1.68,1.04],[3.11,1.68],[4.63,1.18]]) {
    for (const s of sides) {
      box(gold,-4.67,1.13,z+s*(w/2-.05),.26,1.03,.1);
      box(gold,-4.67,1.59+s*.46,z,.26,.11,w);
      box('metal:#ab8658',-4.72,.17,z+s*(w/2-.04),.048,2.39,.032);
    }
    box(lamp,-4.68,1.977,z,.038,.019,w-.22);
    box('#282229',-5,1.15,z,.48,.16,w);
    for (let i=-1;i<=1;i++) {
      b.lathe('#eee3ce',-4.96,z+i*w*.245,1.31,[[.09,0],[.12,.115],[.083,.145],[.06,.26]],8);
      b.ball(gold,-4.84,1.42,z+i*w*.245,.022,.032,.022,6);
    }
  }
  // Red tee in the timber-lined display opposite; illuminated neighbouring fascia.
  sign(4.72,3.12,2.76,3.5,.43,'اسپرینگ‌فیلد','','transparent','#e2f6ff',-Math.PI/2);
  sign(4.72,3.12,-2.2,3.53,.39,'','SPRINGFIELD','transparent','#e2f6ff',-Math.PI/2);
  box('metal:#bfae92',4.8,2.75,-9,.19,.84,5.66);
  for (let j=0;j<37;j++) {
    const z=-11.76+j*.15, x=4.702;
    tri(j%2?'metal:#dbcca8':'metal:#e7dfd0',[x,2.75,z],[x,3.59,z+.12],[x,2.75,z+.15]);
  }
  sign(4.685,3.17,-9,4.12,.43,'','SWAROVSKI','transparent','#e5f8ff',-Math.PI/2);
  box(white,6.59,.16,-9,.2,3.57,5.86);
  box('glow:#83bce3',-4.8,3,-8.4,.15,.27,4.41);
  const red='fabric:#cc303c', ivory='#f2e7d5';
  box('#3c302c',5.43,.16,2.34,.66,.05,.79);
  box('wood:#9c684e',5.14,.16,1.36,.52,.57,.99);
  for (let i=0;i<4;i++) box(i===3?red:ivory,5.13,.73+i*.045,1.36,.38,.042,.56);
  for (const s of sides) {
    box(dark,5.37,.21,2.34+s*.15,.27,.078,.152);
    b.rod(dark,[5.42,.21,2.34+s*.15],[5.42,1.14,2.34+s*.095],.065,.104,9);
    b.rod(ivory,[5.4,1.02,2.34+s*.28],[5.42,1.58,2.34+s*.24],.042,.059,8);
    b.rod(red,[5.42,1.4,2.34+s*.25],[5.42,1.64,2.34+s*.18],.081,.093,8);
  }
  b.lathe(red,5.42,2.34,1.01,[[.126,0],[.11,.34],[.14,.55],[.115,.64],[.072,.66]],12,1.7);
  b.disc(ivory,5.42,2.34,1.67,.065,.065,.12,10);
  b.ball(ivory,5.405,1.87,2.34,.116,.147,.097);
  for (let i=0;i<15;i++) box(['fabric:#e1c4a4',red,'fabric:#303645'][i%3],6.1,.61,-3.72+i*.21,.48,.83,.183);
  box('metal:#a28970',6.1,1.47,-2.25,.04,.04,3.42);

  // G1 crossing: the lower illuminated lintel and suspended wayfinding behind the return.
  box(white,0,3.33,-12.15,9.6,.57,.53);
  box(lamp,0,3.45,-11.874,9.56,.095,.028);
  box('plaster:#aa9984',0,0,-13.68,10,4,.13);
  box('#463931',0,.02,-13.47,8.5,.9,.22);
  box('stone:#e4d7bf',0,.92,-13.44,8.55,.085,.29);
  box(dark,0,2.86,-13.3,8.61,.076,.15);
  box(dark,0,2.42,-13.35,7,.055,.12);
  box('#dbcaad',-2,.01,-12.97,1.38,1.97,.09);
  for (let j=-34;j<=34;j++) box('wood:#805940',j*.123,2.88,-13.55,.064,.46,.085);
  for (let i=-3;i<=3;i++) {
    box(dark,i*1.26,0,-13.22,.037,3.33,.055);
    b.disc(lamp,i*1.26,-12.13,3.319,.072,.072,.016,10);
  }
  for (const s of sides) {
    for (const x of [2.4,3.17]) b.rod(white,[s*x,3.36,-13.21],[s*(x+.72),2.88,-13.21],.046,.046,6);
    for (const x of [.89,1.82,2.95]) {
      box(dark,s*x,2.05,-13.33,.018,.37,.018);
      b.disc(lamp,x*s,-13.33,1.94,.054,.054,.12,8);
    }
    b.disc(plaster,4.35*s,-12.63,0,.35,.35,3.53,20);
    box('metal:#a89881',.92*s,3.01,-11.8,.025,.42,.025);
  }
  box(dark,0,2.62,-11.8,2.48,.43,.082);
  sign(-.994,2.835,-11.745,.36,.33,'','G₁','transparent','#ffffff');
  for (const x of [-.55,-.12,.31,.74]) b.rod(x<-.2?'#736293':'#366caf',[x,2.84,-11.76],[x,2.84,-11.74],.104,.104,14);
  box('#211f20',.52,2.14,-11.63,.98,.79,.084);
  sign(.52,2.53,-11.574,.84,.59,'کارمان','KARMAN','transparent','#ebdfce');
}
