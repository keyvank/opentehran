// Arg Tajrish, Balad poi_photo-351812, @marco_polo.ir, 11 June 2021.
export const section = {
  title: 'Atrium well and seven-spoke skylight', fa: 'میان‌سرای ارگ تجریش و نورگیر هفت‌پَر',
  photos: ['https://cdn.balad.ir/crowd-images/all/original/ei_1624783630972.jpg'],
  observed: 'Four white gallery rims circle the well. A twin lift pier reaches the flared skylight reveal. Seven ribs meet at the centre of the triangular glazing; four round perforated grilles punctuate the ceiling.',
  estimated: 'Radii, storey heights, skylight camber and sun angle are estimates from the upward view. The galleries continue around behind the camera by symmetry; shop interiors and screen imagery are abbreviated.',
  camera: [-2.7, 1.65, 5.85], target: [.9, 18.2, -1.6]
};

export function draw(b, sign) {
  const { cos, sin, PI } = Math, tau = 2 * PI, H = 4.7, roof = 22.65;
  const nickel = 'metal:#9ca7ac', dark = 'metal:#302e31', white = 'plaster:#e7e6df', light = 'glow:#ffe5bd';
  const ring = (key, y, profile) => b.lathe(key, 0, 0, y, profile, 64);
  const polar = (a, r, y, t = 0) => [r*cos(a) - t*sin(a), y, r*sin(a) + t*cos(a)];
  const strip = (key, a, r, y, w, d) => {
    const p = (s,t) => polar(a, r+s*d/2, y, t*w/2);
    b.quad(key,p(-1,-1),p(1,-1),p(1,1),p(-1,1));
  };
  // Seven fans with 1, 3 and 5 triangles in successive courses. The outer
  // chords tuck into the circular rebate; the inner two rings rise slightly.
  const node = (k,i) => polar(.43+((k ? i/k : 0)-.5)*tau/7, 1.45*k, roof+1.53-.052*k*k);
  const bar = (a,c) => b.rod('metal:#607381',a,c,.035,.035,5);
  const sky = ['glow:#8bc0f4','glow:#a2d4fb','glow:#b8e3fc','glow:#d6f2ff'];
  const pane = (a,c,d) => {
    const k = Math.min(3, Math.floor(4.1 - Math.hypot(a[0]+c[0]+d[0]-2, a[2]+c[2]+d[2]+3)/4));
    const mid = c.map((v,i) => (v+d[i])/2);
    b.quad(sky[Math.max(0,k)], a,c,mid,d);
  };
  for (let k=1; k<=3; k++) for (let i=0; i<7*k; i++) {
    const j = i-Math.floor(i/k), u = node(k,i), v = node(k,i+1), w = node(k-1,j);
    pane(u,v,w); bar(u,v); bar(u,w);
    if (i%k) { const t = node(k-1,j-1); pane(u,w,t); bar(u,t); }
    if (k<3) b.disc('metal:#61737a',u[0],u[2],u[1]-.065,.086,.086,.11,7);
  }
  b.disc(nickel,0,0,roof+1.44,.115,.115,.16,10);
  ring(nickel,roof,[[4.16,1.02],[4.16,1.09],[4.4,1.09]]);
  ring('plaster:#a3a29d',roof,[[5.08,0],[8.28,0]]);
  ring(nickel,roof,[[8.28,0],[8.3,.055]]);
  ring('plaster:#786c64',roof,[[8.3,.055],[12.4,.055]]);
  // Lit crescent along the near reveal and oblique shadows of the glazing bars.
  for (let i=0; i<64; i++) {
    const a = i*tau/64, c = a+tau/64, sun = cos(a-2.63);
    const rim = (t,h) => polar(t,5.08-.92*h,roof+1.02*h);
    const key = sun>.48 ? 'glow:#fffbe2' : sun>0 ? 'plaster:#e3f1ed' : 'plaster:#b7d5da';
    b.quad(key,rim(a,0),rim(c,0),rim(c,1),rim(a,1));
    if (sun>.5 && i%4===0) for (const skew of [-.16,.16]) {
      const p = (t,h) => polar(t+skew*h,5.072-.92*h,roof+1.02*h);
      b.quad('plaster:#bfceca',p(a,0),p(a+.015,0),p(a+.015,1),p(a,1));
    }
    if (i%2) strip(dark,a,7.44,roof-.005,.048,.048);
    if (i%2===0) {
      for (const [r,h,key] of [[.155,.047,dark],[.117,.04,'metal:#bd885d'],[.084,.034,light]]) {
        const p = j => polar(a,8.85+r*cos(j*PI/4),roof+h,r*sin(j*PI/4));
        for (let j=1; j<=5; j+=2) b.quad(key,p(0),p(j),p(j+1),p(j+2));
      }
    }
  }
  for (let i=0; i<4; i++) {
    const [x,y,z] = polar(.9+i*PI/2,5.75,roof-.012);
    b.disc('metal:#989995',x,z,y,.445,.445,.009,24);
    for (let j=-4; j<=4; j++) for (let l=-4; l<=4; l++) {
      const u = (j+(l%2)*.5)*.099, v = l*.086;
      if (u*u+v*v>.16) continue;
      const p = (s,t) => [x+u+s*.033,y-.005,z+v+t*.033];
      b.quad('#242329',p(1,0),p(0,1),p(-1,0),p(0,-1));
    }
  }
  // Shadowed annular walks. The rims catch progressively more skylight above.
  b.disc('stone:#bba998',0,0,-.17,12.5,12.5,.17,64);
  for (const r of [7.95,8.12,11.65]) ring('stone:#655448',.004,[[r,0],[r+.06,0]]);
  for (let level=0; level<5; level++) {
    const y = level*H, top = level===4 ? roof+.055 : y+H-.88;
    if (level) {
      const rim = ['','#b9aaa0','#c7bdb5','#d5d6d4','#e7edf0'][level];
      ring('plaster:'+rim,y,[[8.77,-.94],[8.14,-.94],[8.14,-.04]]);
      ring('plaster:#a09184',y,[[8.77,-.94],[8.85,-.88],[12.4,-.88]]);
      ring('stone:#c4b8aa',y,[[8.14,-.04],[8.14,0],[12.4,0]]);
      ring(dark,y,[[8.15,.005],[8.15,.085],[8.24,.085]]);
      ring('glass:#83aab8',y,[[8.2,.085],[8.2,1.065]]);
      ring('metal:#6e645b',y,[[8.25,1.05],[8.15,1.05],[8.15,1.11]]);
      ring(nickel,y,[[8.15,1.11],[8.25,1.11]]);
      for (let i=0; i<32; i++) {
        const p = (h,t) => polar(i*tau/32,8.192,y+h,t);
        b.quad(nickel,p(.08,-.013),p(.08,.013),p(1.05,.013),p(1.05,-.013));
        if (level>=3) for (const s of [-1,1]) {
          const v = (h,t) => polar((2*i+s*t)*tau/64,8.178,y+h);
          b.quad('glass:#c0e8ff',v(.09,0),v(.41,0),v(.81,1),v(.09,1));
          b.quad('metal:#dcebed',v(.40,0),v(.43,0),v(.83,1),v(.8,1));
        }
      }
    }
    ring('metal:#37302c',top,[[11.46,0],[11.46,-.24],[12.4,-.24]]);
    for (let i=0; i<64; i++) {
      const a=i*tau/64, c=a+tau/64, bay = (i+14+level)%8;
      const p = (t,h,r=12.4) => polar(t,r,h);
      const amber = level<2 ? ['#d59158','#b96334','#f3ad6c'] : ['#627582','#43454d','#927159'];
      b.quad(bay<2 ? dark : 'plaster:'+amber[(i>>2)%3],p(a,y),p(c,y),p(c,top),p(a,top));
      b.quad(dark,p(a,y,12.34),p(a+.007,y,12.34),p(a+.007,top,12.34),p(a,top,12.34));
      if (level<2 && bay>=2) {
        b.quad('glass:#eab984',p(a,y,12.32),p(c,y,12.32),p(c,y+2.7,12.32),p(a,y+2.7,12.32));
        b.quad(dark,p(a,y+2.67,12.31),p(c,y+2.67,12.31),p(c,y+2.71,12.31),p(a,y+2.71,12.31));
      }
      if (i%2===0) strip(light,a,11.84,top-.25,.083,.46);
      if (level<4 && i%2) {
        strip('metal:#67594f',a,9.3,top-.006,.17,.19);
        strip(light,a,9.3,top-.012,.096,.105);
      }
      if (level<4 && i%8===4) {
        strip(dark,a,10.22,top-.009,.51,.51);
        for (let j=-2; j<=2; j++) strip(nickel,a,10.22+j*.095,top-.014,.48,.036);
      }
    }
    for (let i=0; i<8; i++) {
      const [x,,z] = polar(i*tau/8,9.68,0);
      b.lathe(level===3 ? 'metal:#424047' : 'stone:#c4b9ab',x,z,y,[[.42,0],[.42,top-y]],12);
      b.lathe('metal:#896947',x,z,top,[[.42,-.07],[.51,-.015],[.57,-.005]],12);
    }
  }
  sign(5.5,3.18,-10.93,3.75,.65,'','LC Waikiki','transparent','#315be9',-.46);
  sign(5.5,7.88,-10.93,3.75,.65,'ال سی وایکیکی','','transparent','#315be9',-.46);
  // The lift pier interrupts the circular section just outside the skylight.
  b.box('#14171c',0,0,-8.04,4.75,roof,.57);
  b.box(white,0,roof-.46,-6.77,4.75,.46,2.2);
  for (const x of [-2.065,0,2.065]) b.box(white,x,0,-7,.62,roof-.46,2.66);
  for (const x of [-1.03,1.03]) {
    const y = x<0 ? 18.98 : 18.38;
    for (let j=1; j<4; j++) {
      b.box(['','#a2ada4','#766c5b','#416e8b'][j],x,j*H+.08,-7.72,1.37,2.36,.06);
      b.box(dark,x,j*H+.08,-7.67,.04,2.36,.045);
      b.box(dark,x,j*H+1.95,-7.67,1.38,.05,.05);
    }
    for (const d of [-.65,.65]) b.box('metal:#48494c',x+d,0,-7.42,.042,roof-.46,.1);
    b.disc('metal:#26769d',x,-6.49,y,.677,.68,2.34,20);
    for (const h of [0,2]) {
      b.lathe(nickel,x,-6.49,y+h,[[.58,-.06],[.69,0],[.69,.32],[.64,.36]],20);
      b.disc('#20252a',x,-6.49,y+h-.075,.6,.6,.02,16);
    }
    for (let i=1; i<6; i++) {
      const a = i*PI/6, u = x+.681*cos(a), v = -6.49+.681*sin(a);
      b.rod(nickel,[u,y+.3,v],[u,y+2,v],.018,.018,5);
      b.disc(light,u,v,y+.1,.027,.027,.024,6);
    }
  }
  for (let j=0; j<4; j++) {
    const z = -4.55-j*.18, y = j*.77;
    b.box('stone:#d8cab7',0,y,z-.62,5.14,.77,1.24);
    for (let i=0; i<36; i++) {
      const x = (i-17.5)*.135;
      if ((j===0 && x<-.5) || (j===1 && x>0) || (j===3 && Math.abs(x)<1.56)) continue;
      for (let k=0; k<3; k++) {
        const u=x+.19*sin(i*7+k*2), h=y+.78+.17*cos(k*8+i*5);
        b.quad(k===1?'#253c2b':'#426047',[x-.04,y+.76,z],[x+.04,y+.76,z],
          [u+.05,h,z+.19],[u,h+.13,z+.16]);
      }
    }
  }
  // The screen over the stepped planting: a table and leaves in the photo.
  b.box(white,0,3.08,-5.51,4.98,1.1,.84);
  b.box(dark,0,2.66,-5.02,3.08,1.84,.19);
  b.box('glow:#594864',0,2.69,-4.918,3.02,1.78,.014);
  for (let i=0; i<8; i++) {
    const y=2.7+i*.115;
    b.quad('glow:#ad726f',[-1.49,y,-4.90],[-1.49,y+.09,-4.90],[1,y+.47,-4.90],[1,y+.39,-4.90]);
  }
  for (const x of [-.75,.16]) b.box('#272534',x,2.93,-4.883,.047,.98,.014);
  b.disc('glow:#92a4bf',-.3,-4.849,3.78,.73,.021,.12,20);
  for (let i=0; i<49; i++) {
    const x=.91+.38*sin(i*3)+.09*cos(i), y=2.82+i*.031, z=-4.82+.001*i;
    b.quad(i%2?'glow:#87ad43':'#3e6132',[x-.12,y,z],[x+.02,y-.10,z],[x+.12,y,z],[x-.025,y+.1,z]);
  }
}
