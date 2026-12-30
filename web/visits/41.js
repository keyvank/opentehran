// OSM scene.pack: 110 × 70 m grass rectangle centred at 35.67046 N, 51.512 E; west approach.
// https://fa.wikipedia.org/wiki/ورزشگاه_تختی_تهران — Darvish's horseshoe, 72 m pylons and saddle.
// https://commons.wikimedia.org/wiki/File:Takhti_Tehran_Stadium.jpg — west elevation.
// Rakes, cable curves, passage and gate furniture are approximations. Local +X runs downfield.
const sides = [-1, 1];
export const site = {
  name: 'Takhti Stadium', fa: 'ورزشگاه تختی تهران', kind: 'stadium',
  x: 10136, z: 3317, angle: Math.PI / 2 + 0.02,
  arrival: [-3, 191, 0.22], aim: [0, 117],
  caption: 'West entrance · Two 72 m pylons suspend the roof over the horseshoe stand.',
  aliases: 'Takhti Sport Complex Tehran Farah Stadium Jahangir Darvish ورزشگاه فرح مجموعه ورزشی تختی',
  extent: [-169, -48, 169, 210],
  lots: [[0, 61, 128, 95], [0, 205, 45, 28]],
  solids: sides.flatMap(s => [
    [s*12, 110, 8, 40.5], [s*28, 107, 8, 39.5], [s*44, 100, 8, 37],
    [s*58, 85, 6, 27], [s*70, 78, 6, 26], [s*81, 69, 5, 25],
    [s*89, 59, 3, 26], [s*95, 48, 3, 29], [s*102, 29, 4, 42],
    [s*108.5, 24, 2.5, 34], [s*113, 21, 2, 21], [s*99, -19, 5, 7],
    [s*125, 22, 2, 2],
  ]),
};

const mix = (a, c, t) => a.map((v, i) => v + (c[i] - v)*t);
const lift = ([x, y, z], h) => [x, y+h, z];

// Each radial section gives the trackside lip, cross aisle, and back of the upper tier.
const sections = [
  [4,70, 4,89, 4,132, 28], [15,69, 17,88, 18,130, 27.8],
  [30,67, 34,85, 35,125, 26.4], [43,64, 49,81, 50,118, 25],
  [55,60, 62,75, 64,110, 23], [66,54, 74,68, 77,101, 21],
  [76,48, 84,60, 88,90, 19], [84,40, 94,51, 98,79, 17],
  [91,31, 101,42, 106,66, 15], [96,21, 107,32, 112,51, 13],
  [99,10, 112,18, 116,33, 12], [99,-2, 113,3, 117,14, 11],
  [96,-14, 110,-11, 113,-7, 10], [90,-26, 100,-26, 103,-26, 9],
];

function stands(b) {
  const section = (s, [a,z,c,d,e,f,h]) => {
    const top = [s*e,h,f], rim = lift(top, 1.5 + (h-9)*0.34);
    return [[s*a,3.8,z], [s*c,Math.min(11,h-1),d], top, rim];
  };
  const arc = [...sections.map(q => section(-1,q)).reverse(), ...sections.map(q => section(1,q))];
  for (let i=1; i<arc.length; i++) {
    const [a,c,e,g] = arc[i-1], [p,r,t,u] = arc[i], centre = a[0] === -4 && p[0] === 4;
    const band = (key,l,m,y,h) => b.quad(key,lift(l,y),lift(m,y),lift(m,y+h),lift(l,y+h),4,1);
    if (!centre) band('carved',a,p,-4.4,4.4);
    for (const [l,m,v,w,n,key] of [[a,p,c,r,11,'orange'],[c,r,e,t,14,'teal']]) {
      const stair = centre || (Math.abs(l[0]+m[0]) < 36 && key === 'teal');
      for (let j=0; j<n; j++) {
        const f=mix(l,v,j/n), k=mix(m,w,j/n), y=mix(l,v,(j+1)/n), z=mix(m,w,(j+1)/n);
        const q=[y[0],f[1],y[2]], o=[z[0],k[1],z[2]];
        b.quad(stair ? 'carved' : key,f,k,o,q);
        b.quad(stair ? 'metal' : key === 'teal' ? 'azure' : 'lemon',q,o,z,y);
      }
      b.quad('steel',lift(l,.2),lift(mix(l,m,.09),.2),lift(mix(v,w,.09),.2),lift(v,.2));
    }
    band('slate',c,r,0,.74);
    const back = v => [v[0],centre ? 3.65 : -.6,v[2]-2.2];
    b.quad('iron',back(e),back(t),t,e);
    // Exposed ramp ribbons, recessed galleries and deep concrete perimeter beam.
    for (const h of [.48,.75,.97]) {
      const balcony = (v,odd) => [v[0],h*v[1]+(h===.48 && odd ? 2.6 : 0),v[2]+.32];
      const l=balcony(e,i%2), m=balcony(t,!(i%2));
      band('carved',l,m,-.4,1.86);
      b.quad('metal',lift(l,-.4),lift(m,-.4),[m[0],m[1]-.4,m[2]-3],[l[0],l[1]-.4,l[2]-3]);
      if (h===.75 && e[1]>20) {
        band('steel',mix(l,m,.35),mix(l,m,.82),1.46,1.68);
        const slit = f => { const [x,y,z]=mix(l,m,f); return [x,y,z+.08]; };
        for (const f of [.4,.54,.68]) band('slate',slit(f),slit(f+.05),1.46,1.24);
      }
    }
    band('carved',g,u,-2.8,2.8);
    for (const f of [.24,.49,.74])
      b.rod('iron',lift(mix(g,u,f),-1.6),lift(mix(g,u,f+.016),-1.6),.115,.115,4);
    b.rod('carved',back(e),g,1,.62,5);
    if (i===1 || i===arc.length-1) {
      const [l,m,v]=i===1 ? arc[0] : arc[i];
      b.quad('carved',lift(l,-4.4),l,m,[m[0],-.6,m[2]]);
      b.quad('carved',[m[0],-.6,m[2]],m,v,back(v));
    }
  }
  b.box('carved',0,16.9,132,17,13,1.4);
  for (const x of [-6,-5,-4])
    b.quad('slate',[x,24,132.73],[x+.48,24,132.73],[x+.23,26.3,132.73],[x+.21,26.3,132.73]);
  for (let j=0;j<20;j++) b.box('carved',-3+j*.33,16.5+j*.19,133.25,.4,.32,1.34);
  b.box('glass',4.6,20.8,132.79,1.44,2.27,.28);
  b.box('carved',4.6,20.23,133.2,2.4,.84,1.55);
  b.box('carved',4.6,23,133.2,3,.54,1.55);
  b.box('iron',0,35.86,132.3,18,.24,.3);
  for (let i=-4;i<=4;i++) {
    b.rod('steel',[i*2,35.9,132.3],[i*2,36.86,133.1],.053,.053,4);
    b.box('fluorescent',i*2,36.8,133.1,.38,.16,.29);
  }
}

function suspension(b) {
  // A sagging edge cable bowed out towards the seats; the opposite edge follows the rising rim.
  const cable = t => [125*t,32+40*t*t,78-56*t*t];
  const roof = (t,v) => {
    const p=mix(cable(t/2),[64*t,35.8-6*t*t,132-22*t*t],v);
    return [p[0]*(1-.52*v*(1-v)),p[1]-7*v*(1-v),p[2]];
  };
  for (let i=-36;i<36;i++) {
    b.rod('iron',cable(i/36),cable((i+1)/36),.26,.26,5);
    if (i < -18 || i >= 18) continue;
    for (let j=0;j<4;j++) {
      const at = (k,f) => roof((i+k)/18,(j+f)/4);
      b.quad('metal',at(0,0),at(1,0),at(1,1),at(0,1));
      b.quad('steel',at(0,0),at(.036,0),lift(at(.036,1),-.09),lift(at(0,1),-.09));
      if (i===-18 || i===17) b.rod('iron',at(i>0?1:0,0),at(i>0?1:0,1),.2);
    }
  }
  for (const s of sides) {
    const x=125*s, tip=cable(s);
    b.disc('carved',x,22,-.6,2.2,2.2,2,12);
    b.rod('honey',[x,1,22],tip,1.54,1.37,12);
    for (const z of [-17,-10,51]) b.rod('iron',tip,[s*169,-.4,z],.12,.12,5);
    for (const k of sides) {
      const u=x+k*1.86;
      b.box('iron',u,32,22,1.7,30,3.8);
      for (let j=0;j<12;j++) {
        b.box('steel',u,32+j*2.5,22,2,.22,4.2);
        b.wall('fluorescent',[u-.69,20.06],[u+.69,20.06],32.5+j*2.5,1.72);
      }
    }
    b.box('red',125*s,71.7,22,1.3,.6,1.3);
  }
}

function gates(b, sign) {
  const front = (x,h,d=0) => [x,h,151-.007*x*x+d];
  for (let x=-52;x<=52;x+=8) {
    const pier = (dx,h,d) => front(x+dx,h,d);
    for (const k of sides) {
      const side = (h,d) => pier(k*.34,h,d);
      b.quad('carved',side(-.6,1),side(-.6,-3.3),side(11.9,-3.3),side(11.9,.46),2,5);
    }
    b.quad('carved',pier(-.34,-.6,1),pier(.34,-.6,1),pier(.34,11.9,.46),pier(-.34,11.9,.46),.4,4);
    b.box('iron',x,11.85,front(x,0)[2],.54,.34,.43);
    b.box('light',x,11.92,front(x,0)[2]+.23,.42,.18,.07);
    if (x===52) continue;
    const panel = (key,y,h,d,w=8,l=x) => b.quad(key,front(l,y,d),front(l+w,y,d),
      front(l+w,y+h,d),front(l,y+h,d),w/2,h/2);
    if (x!==-4) {
      panel('glass',-.6,4.7,-2.9);
      panel('carved',-.6,1.6,-2.83);
      for (let j=1;j<5;j++) panel('steel',1,3,-2.8,.1,x+j*1.6);
      panel('goldLight',3.3,.13,-2.76,6.6,x+.7);
    }
    panel('carved',3.8,.87,-.35);
    panel('white',4.66,2.95,0);
    panel('teal',7.61,3.43,-1.23);
    panel('carved',11,.62,.04);
    for (let j=1;j<16;j++) {
      panel('steel',4.66,2.95,.13,.06,x+j*.5);
      panel('glass',7.61,3.43,-1.09,.075,x+j*.5);
    }
    for (const [y,d] of [[3.8,0],[7.6,0],[11.03,.04]])
      b.quad('carved',front(x,y,d),front(x+8,y,d),front(x+8,y,-3),front(x,y,-3),3,1);
    b.quad('carved',front(x,11.6,.04),front(x+8,11.6,.04),front(x+8,11.6,-23),front(x,11.6,-23),3,8);
  }
  b.box('slate',0,4.5,151.6,15,3.44,.55);
  sign(0,6.22,151.91,14.6,3.08,site.fa,'TAKHTI STADIUM','#123d47','#fff2ce');
  for (const s of sides) {
    sign(s*16,6.1,149.5,6.5,1.85,s<0?'بلیت‌فروشی':'ورودی تماشاگران',
      s<0?'Tickets':'Spectators','#155453','#fff6da',s*.22);
    b.wall('carved',[s*52,132],[s*52,109],-.6,12.2,8,4);
    b.wall('slate',[s*4,70],[s*4,150],-.6,4.4);
    b.wall('teal',[s*3.96,70],[s*3.96,150],.82,.38);
    for (const x of [6,11,16,21]) {
      for (const z of [155,163]) b.box('teal',s*x,0,z,.1,1.18,.1);
      for (const y of [.34,1.1]) b.box('teal',s*x,y,159,.09,.08,8);
    }
  }
  for (let z=75;z<150;z+=10) {
    b.floor('metal',0,z,8,10,3.7);
    b.floor('fluorescent',0,z,3.7,.32,3.62);
    b.floor('lampPool',0,z,8,12,.18);
  }
  for (let x=-36;x<=36;x+=6) for (let z=141;z<213;z+=6) {
    b.floor('pavers',x,z,6,6,.12,4);
    b.floor('porcelain',x,z,.22,6,.15,2);
    b.floor('porcelain',x,z,6,.22,.16,2);
  }
}

export function draw(b, sign) {
  stands(b);
  suspension(b);
  gates(b,sign);
  // Short paint strips follow the slope over the mapped grass. Keep the east side open.
  function stripe(key,x,z,w,d,y) {
    const n=Math.ceil(Math.max(w,d)/7);
    for (let i=0;i<n;i++) {
      const t=(i+.5)/n-.5;
      if (w>d) b.floor(key,x+t*w,z,w/n,d,y);
      else b.floor(key,x,z+t*d,w,d/n,y);
    }
  }
  for (const s of sides) {
    stripe('brick',0,s*43,84,10,.1);
    b.ring('brick',42*s,0,.1,48,48,10,24,s<0?Math.PI/2:-Math.PI/2,Math.PI);
    for (let j=0;j<=8;j++) {
      const r=38.1+j*1.22;
      stripe('ivory',0,s*r,84,.095,.16);
      b.ring('ivory',42*s,0,.15,r,r,.095,24,s<0?Math.PI/2:-Math.PI/2,Math.PI);
    }
    stripe('white',0,s*34,105,.14,.12);
    for (const [x,w] of [[52.5,68],[36,40.32],[47,18.32]]) {
      stripe('white',s*x,0,.14,w,.12);
      if (x<52) for (const k of sides) stripe('white',s*(x+52.5)/2,k*w/2,52.5-x,.14,.12);
    }
  }
  stripe('white',0,0,.14,68,.12);
  b.ring('white',0,0,.12,9.2,9.2,.14,36);
}
