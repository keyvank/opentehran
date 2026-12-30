// Karnaval, Sam Center, Fereshteh: https://www.karnaval.ir/things-to-do/sam-center-tehran
export const section = {
  title: 'Sam Center · Chrome cloud over the oval atrium',
  fa: 'سام سنتر · ابر کرومی بر فراز آتریوم بیضی',
  photos: [
    'https://media.karnaval.ir/uploads/2018/10/CxKv4Ohf4SSfxkrh-1540189940164.jpg',
    'https://media.karnaval.ir/uploads/2018/10/3t5NQZjpz5g1zpq8-1540189932135.jpg'
  ],
  observed: 'A band of hanging silver pebbles beneath a dark mirrored ceiling, jointed ivory drums with chrome collars, glass above a deep black balcony edge and a striped black stone oval. The gallery view shows folded seats, watch displays and Ermenegildo Zegna on the right.',
  estimated: 'Two views, with the seating taken from the furnished one. Oval radii, column grid, heights, pendant spacing and display contents are estimated. Reflections are suggested in the finishes; the shops are cut back to their first display bays.',
  camera: [0, 1.65, 8.05], target: [0, 3.5, 0]
};

export function draw(b, sign) {
  const ivory = 'stone:#f2eade', soffit = 'plaster:#fff1dc', jet = 'metal:#15141b', ink = '#100f15';
  const steel = 'metal:#989291', silver = 'metal:#e2ded6', brass = 'metal:#c49457';
  const light = 'glow:#fff1d2', glass = 'glass:#c7cdd0', oak = 'wood:#b87643';
  const {sin, cos, PI} = Math, half = 4.5, outer = 10.2, path = [];
  // Two tangent semicircles. All the floor, fascia, rail and cove edges share this stationing.
  for (const s of [1, -1]) {
    for (let j = 0; j <= 24; j++) path.push([s * half, s * sin(j*PI/24), -s * cos(j*PI/24)]);
    for (let j = 1; j < 8; j++) path.push([s * half * (1-j/4), 0, s]);
  }
  const at = (i,r,y) => {
    const [x,u,v] = path[i % path.length];
    return [x+r*u,y,r*v];
  };
  function band(k,r,y,R,Y) {
    path.forEach((_,i) => b.quad(k, at(i,r,y), at(i+1,r,y), at(i+1,R,Y), at(i,R,Y)));
  }
  function oval(k,r,y) {
    b.floor(k,0,0,2*half,2*r,y);
    for (const j of [0,32]) for (let i=j; i<j+24; i+=2)
      b.quad(k, at(i,r,y), at(i+1,r,y), at(i+2,r,y), at(j,0,y));
  }
  oval('concrete:#565155',outer,-.22);
  band(ivory,outer,-.22,outer,0);
  band(ivory,5.65,0,outer,0);
  oval('stone:#16141b',5.65,0);
  for (let i=-5; i<5; i++) {
    const x = (i+.5)*2.06, d = Math.max(0,Math.abs(x)-half);
    b.floor(ivory,x,0,.098,2*Math.sqrt(5.65**2-d*d)-.025,.003);
  }

  // Black glass spandrel, recessed continuous light slots, slim shoe and cap rail.
  for (const [y,r] of [[3.18,6.35],[7.74,5.92]]) {
    band(soffit,r,y,r+.38,y);
    band(light,r+.38,y,r+.57,y);
    band(soffit,r+.57,y,outer,y);
    band(jet,r,y,r,y+(y<4 ? 1.04 : .24));
    for (let i=0; i<64; i+=4) {
      const [x,,z] = at(i,7.8,y);
      b.disc(steel,x,z,y-.016,.093,.093,.014,8);
      b.disc(light,x,z,y-.022,.066,.066,.009,8);
    }
  }
  band(ivory,6.35,4.22,outer,4.22);
  band(jet,outer,3.18,outer,4.22);
  band(steel,6.36,4.22,6.36,4.28);
  band(glass,6.36,4.28,6.36,5.28);
  band(steel,6.36,5.28,6.36,5.316);
  band(silver,6.36,5.316,6.41,5.316);
  for (let i=0; i<64; i+=2) b.rod(steel,at(i,6.36,4.26),at(i,6.36,5.29),.006,.006,4);
  oval('metal:#19161c',5.92,7.98);
  for (let i=-4; i<=4; i++) {
    b.floor('#383239',2*i,0,.018,2*Math.sqrt(5.92**2-Math.max(0,2*Math.abs(i)-half)**2),7.973);
    for (const z of [-3.6,3.6]) b.floor(light,2*i,z,.095,.46,7.965);
  }
  for (const x of [-4.12,4.12]) for (const z of [-2.94,2.94]) {
    b.disc('#0a090e',x,z,.004,.58,.58,.003,24);
    b.disc(steel,x,z,.007,.432,.432,7.973,24);
    for (let j=0; j<6; j++) b.lathe(ivory,x,z,.18+1.25*j,[[.438,0],[.438,1.239]],24);
    for (const y of [.167,7.68]) b.disc(silver,x,z,y,.44,.44,.014,24);
  }

  // Faceted oblate pendants: dark reflected belly, silver shoulder and a hot edge.
  for (const group of [-1,0,1]) for (let j=0; j<51; j++) {
    const a = j*2.39996+group, r = Math.sqrt((j+.5)/51);
    const x = group*6.05+2.86*r*cos(a), z = 1.11*r*sin(a), y = 5.97+.39*sin(13*a)+.19*r;
    const w = .171+.043*cos(9*a), h = .078+.017*sin(7*a);
    const rim = (q,t) => Array.from({length:6},(_,i) => {
      const u = q*w*cos(i*PI/3), v = q*w*.72*sin(i*PI/3);
      return [x+u*cos(a)-v*sin(a), y+h*t+.18*u, z+u*sin(a)+v*cos(a)];
    });
    const rings = [rim(.47,-1),rim(.97,-.38),rim(1,.22),rim(.59,.95)];
    for (const p of [rings[0],rings[3]]) for (const i of [0,3])
      b.quad(steel,p[i],p[i+1],p[i+2],p[(i+3)%6]);
    for (let l=0; l<3; l++) for (let i=0; i<6; i++) {
      const m = (i+1)%6, p = rings[l], q = rings[l+1];
      b.quad([j%6 ? silver : light, i%3 ? jet : steel, i%2 ? silver : light][l],p[i],p[m],q[m],q[i]);
    }
    b.quad(steel,[x-.004,y,z],[x+.004,y,z],[x+.004,7.98,z],[x-.004,7.98,z]);
  }

  // Longitudinal folded benches; the back changes sides at the elbow of the white pair.
  function seat(x,z,d,side,k) {
    const profile = [[-.46,.08],[.44,.08],[.55,.35],[.52,.71],[.26,.84],[.15,.46],[-.5,.46],[-.55,.35]];
    const ends = [0,1].map(t=>profile.map(([u,y])=>[x+side*(u+.46*t),y,z+t*d+.24*u]));
    const [p,q] = ends;
    profile.forEach((_,i)=>b.quad(k,p[i],p[(i+1)%8],q[(i+1)%8],q[i]));
    for (const e of ends) for (const ids of [[0,1,2,7],[7,2,5,6],[2,3,4,5]]) b.quad(k,...ids.map(i=>e[i]));
    b.box(ink,x+side*.23,0,z+d/2,.55,.09,d-.33);
    b.floor('#09080d',x+side*.23,z+d/2,1.21,d,.008);
  }
  seat(.96,-3.85,2.98,-1,'fabric:#e7daca');
  seat(.5,-.87,2.89,1,'fabric:#f5e6d5');
  seat(2.94,-.32,2.82,1,'fabric:#231f24');
  for (const [x,z] of [[-2.83,-4.63],[-2.15,-3.52]]) {
    b.disc(ink,x,z,.004,.29,.29,.005,12);
    b.lathe(steel,x,z,.01,[[.18,0],[.23,.1],[.12,.46],[.21,.7],[.18,.78],[.01,.8]],12);
  }

  // Chordal shop windows, in local coordinates measured from the glazing into shallow display rooms.
  function bay(s,j) {
    const a = s*(j+.5)*PI/8, r = 8.52*(s ? cos(PI/16) : 1), w = s ? 2*8.52*sin(PI/16) : 2*half;
    const P = (x,y,z=0) => [s*half+(r-z)*sin(a)+x*cos(a),y,(z-r)*cos(a)+x*sin(a)];
    const pane = (k,x,y,u,h,z=0) => b.quad(k,P(x-u/2,y,z),P(x+u/2,y,z),P(x+u/2,y+h,z),P(x-u/2,y+h,z));
    for (const [base,h] of [[0,3.18],[4.22,3.52]]) {
      pane(s>0 ? (j===0 && !base ? oak : ivory) : '#31282b',0,base,w,h,-1.45);
      for (const u of [-w/2,w/2]) {
        b.quad(jet,P(u,base),P(u,base+h),P(u,base+h,-1.45),P(u,base,-1.45));
        pane(jet,u,base,.135,h,.025);
      }
      pane(jet,0,base+h-.25,w,.25,.012);
      pane(brass,0,base,w,.052,.014);
      pane(glass,0,base+.052,w-.12,h-.31);
      for (let i=1;i<Math.round(w/1.1);i++) pane(steel,(i/Math.round(w/1.1)-.5)*w,base,.019,h-.25,.017);
      if (s || base) for (let row=0;row<5;row++) {
        const y = base+.58+row*.43;
        pane(s || !row ? brass : light,0,y,w-.42,.045,-1.02);
        for (let m=0;m<(s ? 7 : 31);m++) {
          const x = (w-.6)*((m+.5)/(s ? 7 : 31)-.5);
          pane([ivory,brass,'#735459',steel,'#b64430'][(m+row*3)%5],x,y+.045,.18,.17+.12*cos(m+row)**2,-1.17);
        }
      }
    }
    if (!s) {
      pane('#1b181e',-2,.06,4.95,2.85,-.46);
      for (const x of [-3.38,-.82]) pane(brass,x,.48,.046,.74,.042);
      b.box(oak,2.92,0,-8.99,2,.75,.68);
      b.box(glass,2.92,.75,-8.99,1.98,.65,.66);
      for (const y of [.73,1.37]) b.box(brass,2.92,y,-8.99,2.06,.06,.71);
      for (let i=-3;i<=3;i++) {
        b.box(ink,2.92+i*.26,.8,-8.93,.155,.23,.17);
        b.ball(brass,2.92+i*.26,.96,-8.83,.061,.061,.023,6);
      }
      for (const x of [-3.17,3.17]) {
        b.box(jet,x,4.22,-8.9,1.74,2.1,.64);
        pane(light,x,4.81,1.41,.7,-.04);
        pane(ivory,x,5.82,1.71,.49,-.04);
      }
      for (let i=0;i<4;i++) b.box('glow:#db4739',0,7.1+i*.12,-8.97,7.8,.038,.045);
    } else if (s<0 && j===0) {
      pane(jet,0,.05,w-.12,2.87,-.25);
      for (const x of [-.74,.74]) {
        pane(ivory,x,.31,1.23,2.34,-.21);
        pane('#342326',x,.68,.46,1.59,-.18);
        pane(brass,x,1.04,.67,.87,-.15);
        pane(jet,x,1.1,.55,.74,-.13);
        for (let n=0;n<12;n++) pane(silver,x+.22*sin(n*PI/6),1.49+.24*cos(n*PI/6),.036,.046,-.1);
      }
    } else if (s>0 && j===1) {
      pane(ivory,0,.13,1.83,2.62,-.13);
      pane('#2a2123',0,.82,1.39,.86,-.11);
      for (const x of [-.32,.32]) pane(ink,x,1.66,.044,.33,-.1);
      pane(ink,0,1.96,.68,.04,-.1);
      pane(jet,0,2.55,2.8,.36,.04);
      sign(...P(0,2.73,.062),2.68,.3,'','Ermenegildo Zegna','transparent','#fffaf0',-a);
    }
  }
  bay(0,0);
  for (const s of [-1,1]) for (let j=0;j<4;j++) bay(s,j);
}
