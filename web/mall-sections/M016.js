export const section = {
  title: 'Palladium skylight · crossed ribs above the food court',
  fa: 'سازهٔ ضربدری نورگیر بالای فودکورت پالادیوم',
  photos: [
    // Balad, Palladium, Zaferanieh: poi_photo-3821508, 3821505, 3821513, 3864364, 3821503
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-34e20431eae04a2bb4083252281f6ff2.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-9cb302ea313e4af29b464116d681f3e6.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-ddfa2aa091494d5aa0053629df41b989.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-0fbc09195f724f15ad0989738cb29edd.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-05b408053483421a9b2f34825e8598d2.jpg'
  ],
  observed: 'Looking toward Koton and Tati Home, pairs of arched ribs cross under a pale seamed lining. Four stays fan from each suspended hub to scalloped plates on the ribs. Braces run out to lamp-lined tubular trusses.',
  estimated: 'Four bays reconstructed at an estimated 24 m span. Rise, steel sections and fittings are scaled from the galleries. The lining hides any glazing above it; the study stops at its visible face and crops the shops to the bridge.',
  camera: [-0.9, 1.65, 10.6], target: [-0.36, 10.62, 0]
};

export function draw(b, sign) {
  const steel = 'metal:#c8bda9', web = 'metal:#a2998a', lip = 'metal:#e4dac7', pin = 'metal:#655e54';
  const wire = 'metal:#8c8070', light = 'glow:#fff9e6', black = 'metal:#202226', ivory = 'plaster:#ede9e0';
  const sides = [-1, 1], end = 14.4, crown = t => 12.7 - 3 * t * t;
  const mix = (a, c, t) => a.map((v, i) => v + (c[i] - v) * t);

  // The seams run straight along the barrel, independent of the diagonal steelwork.
  for (let i = -16; i < 16; i++) {
    const edge = (t, z, drop = 0) => [12*t, crown(t) - drop, z];
    const a = i/16, c = (i+1)/16;
    const skin = Math.abs(i+.5) > 14 ? '#d8d5ca' : Math.floor(i/2)%2 ? '#efece4' : '#f3f0e9';
    b.quad(skin, edge(a,-end), edge(c,-end), edge(c,end), edge(a,end));
    if (!(i%2)) b.quad('#fffdf7',edge(a,-end,.012),edge(a+.002,-end,.012),edge(a+.002,end,.012),edge(a,end,.012));
    const sill = Math.abs(i+.5) < 11 ? 11.1 : 9.16;
    b.quad(ivory,edge(a,-end),edge(c,-end),[12*c,sill,-end],[12*a,sill,-end]);
  }

  // Sweep a flanged plate from the crown to one bearing. The extra depth
  // between the two pins makes a small, reverse-curved haunch in the soffit.
  function rib(s, z, skew) {
    const pt = (t, h, offset=0) => [s*12*t, crown(t)-h, z+skew*t+offset];
    const depth = t => .38 + .22*Math.sin(Math.PI*t) + .11*t;
    const bands = ['#b2aa9c',pin,web,steel,lip,steel,lip,steel,web,pin,'#b2aa9c'];
    for (let i = 0; i < 16; i++) {
      const lug = skew && i >= 8 && i < 12;
      const profile = t => {
        const h = depth(t) + (lug ? .05 + .24*((t-.625)*8)**2 : 0);
        return [[-.24,.014],[-.11,.014],[-.035,.069],[-.035,h-.065],[-.115,h-.065],[-.115,h],
                [.115,h],[.115,h-.065],[.035,h-.065],[.035,.069],[.11,.014],[.24,.014]]
          .map(([w, drop]) => pt(t,drop,w));
      };
      const a = profile(i/16), c = profile((i+1)/16);
      bands.forEach((key,j) => b.quad(key,a[j],a[j+1],c[j+1],c[j]));
      if (i%4 === 2) {
        const t = i/16;
        b.rod(lip,pt(t,.04,.085),pt(t,depth(t)+.115,.085),.014,.014,5);
      }
    }
    if (!skew) return;
    for (const t of [.5,.75]) {
      const h = depth(t), bolt = pt(t,h+.215);
      b.quad(steel,pt(t,h,-.05),pt(t,h+.29,-.05),pt(t,h+.29,.05),pt(t,h,.05));
      b.rod(pin,pt(t,h+.215,-.145),pt(t,h+.215,.145),.064,.064,8);
      const tie = t === .5, foot = tie ? [0,9.66,z] : [s*11.99,7.63,z+skew];
      b.rod(tie ? wire : steel,bolt,foot,tie ? .019 : .048);
      b.rod(steel,bolt,mix(bolt,foot,.062),.075,.046);
      if (tie) b.rod(steel,mix(foot,bolt,.04),mix(foot,bolt,.09),.06,.035);
    }
  }
  for (const s of sides) for (const z of [-end,end]) rib(s,z,0);
  for (const z of [-10.8,-3.6,3.6,10.8]) {
    for (const s of sides) for (const d of sides) rib(s,z,d*3.6);
    b.rod(steel,[0,9.7,z],[0,12.42,z],.063,.055,10);
    b.disc(pin,0,z,12.25,.17,.17,.09,10);
    b.lathe(steel,0,z,9.51,[[.01,0],[.31,.04],[.34,.08],[.34,.23],[.26,.27],[.085,.31]],12);
    b.disc(pin,0,z,9.485,.17,.17,.055,10);
    for (const x of [-.18,.18]) b.rod(pin,[x,9.67,z+.24],[x,9.67,z+.31],.032,.032,6);
    if (z === 3.6) {
      b.rod(pin,[0,9.55,z],[.18,9.34,z],.024);
      b.rod(pin,[.18,9.34,z],[-.12,9.34,z],.024);
      b.lathe(ivory,0,z,8.91,[[.132,0],[.128,.14],[.04,.21],[.04,.61]],10);
      b.ball('#252833',0,8.91,z,.097,.098,.097,8);
    } else if (z === 10.8) {
      b.box(pin,0,9.39,z,.62,.13,.62);
      for (const x of [-.15,.15]) for (const d of [-.15,.15]) b.box(light,x,9.36,z+d,.26,.04,.26);
    }
  }

  for (const s of sides) {
    // Outboard chord against the wall, two inward chords, diagonal webs and spot cans.
    const p = (x,y,z) => [s*x,y,z];
    b.box('#938b7c',12.23*s,7.52,0,.24,2.2,2*end);
    b.box(pin,12.1*s,9.58,0,.36,.13,2*end);
    for (const [x,y] of [[12,7.63],[11.84,9.07],[12.12,9.07]]) {
      b.rod(steel,p(x,y,-end),p(x,y,end),.147,.147,10);
    }
    for (let i = 0; i < 16; i++) {
      const z = i*1.8-end, mid = z+.9;
      const head = p(11.84,9.07,mid);
      for (const d of sides) b.rod(lip,p(12,7.63,mid+d*.9),head,.064,.064,6);
      b.rod(steel,p(12,7.63,z),p(12.12,9.6,z),.059,.059,6);
      b.rod(steel,p(12,7.63,z),p(12.12,9.07,z+1.8),.048,.048,6);
      b.rod(pin,p(11.98,7.65,z),p(11.74,7.49,z),.105,.168,9);
      b.rod(light,p(11.727,7.48,z),p(11.708,7.467,z),.141,.003,9);
    }

    // Glazed gallery strip with the green and white hexagons visible below the truss.
    b.box('#3d5150',s*12.39,5.55,0,.21,1.99,2*end);
    b.box(black,s*12.14,5.48,0,.52,.11,2*end);
    b.box(ivory,s*12.18,4.16,0,.56,1.32,2*end);
    b.box(steel,s*11.9,4.55,0,.025,.038,2*end);
    for (let i = 0; i < 16; i++) {
      const z = i*1.8-end;
      b.box(pin,s*12.16,5.57,z,.1,1.94,.04);
      b.quad('glass:#a7d6cf',p(12.19,5.57,z),p(12.19,5.57,z+1.8),p(12.19,7.51,z+1.8),p(12.19,7.51,z));
      for (let j = 0; j < 8; j++) {
        const col = j%5, u = z+.24+col*.33;
        const y = 6.24+.19*(col%2)+.38*Math.floor(j/5)+.28*Math.sin(i*2);
        const k = ['#91a947','#e2e8d2','#658866','#adcc83'][(j+i)%4];
        b.quad(k,p(12.24,y,u-.21),p(12.24,y+.182,u-.105),p(12.24,y+.182,u+.105),p(12.24,y,u+.21));
        b.quad(k,p(12.24,y,u-.21),p(12.24,y-.182,u-.105),p(12.24,y-.182,u+.105),p(12.24,y,u+.21));
      }
      if (!(i%4)) b.box('stone:#453b32',s*12,0,z+.18,.83,5.5,.87);
    }
    b.box('#413e38',12.55*s,0,0,.18,4.2,2*end);
    b.box(ivory,10.3*s,7.62,-14.5,4.1,1.54,.6);
  }

  // Short section through the opposite bridge, including the two bilingual fascias.
  b.box('#877969',0,7.49,-15.08,24,.24,2);
  for (let i = 0; i < 24; i++) b.floor(ivory,i-11.5,-15.08,.985,2,7.48);
  b.box('#15171b',0,7.62,-14.43,16.5,1.54,.5);
  b.box('#252527',0,9.16,-15.4,16.5,1.94,.22);
  for (let i = 0; i < 15; i++) {
    const x = (i-7)*1.1;
    b.box(black,x-.55,9.16,-14.44,i%3 ? .043 : .14,1.94,.12);
    b.box('glow:#ffe4b9',x,10.86,-14.91,.37,.075,.28);
    for (let j = 0; j < 4; j++) {
      const cloth = ['#3b3a42','#d1b795','#87766a','#5a5352','#ece5cd','#302e31','#a19b93'];
      const y = 9.23, h = 1.18-.08*((i+j)%3), cx = x-.36+j*.24;
      b.quad('fabric:'+cloth[(i*4+j)%7],[cx-.105,y,-14.84],[cx+.105,y,-14.84],
        [cx+.085,y+h,-14.94],[cx-.085,y+h,-14.94]);
    }
  }
  b.box('glass:#afc2c2',0,9.17,-14.5,16.5,1.91,.025);
  b.box(black,0,9.16,-14.33,16.5,.09,.16);
  sign(-5,10.04,-14.26,4.65,1.25,'','KOTON','transparent','#f2ffff');
  sign(5,10.04,-14.26,4.65,1.25,'کوتون','','transparent','#f2ffff');
  sign(-5.3,8.4,-14.15,5.3,.87,'','TATI HOME','transparent','#f5f4ed');
  sign(5.3,8.4,-14.15,5.3,.94,'تاتی هوم','','transparent','#f5f4ed');
  b.box('tile:#c0b29c',0,-.18,10.8,24,.18,7.2);
}
