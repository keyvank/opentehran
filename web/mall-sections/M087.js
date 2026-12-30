// Karnaval, Sam Center, Fereshteh: 3t5NQZjpz5g1zpq8 (far end of the oval),
// CxKv4Ohf4SSfxkrh (column cladding, floor inlay and balcony finishes).
export const section = {
  title: 'Sam Center · Twin escalators at the end of the oval',
  fa: 'سام سنتر · پله‌های برقی در انتهای آتریوم بیضی',
  photos: [
    'https://media.karnaval.ir/uploads/2018/10/3t5NQZjpz5g1zpq8-1540189932135.jpg',
    'https://media.karnaval.ir/uploads/2018/10/CxKv4Ohf4SSfxkrh-1540189940164.jpg'
  ],
  observed: 'Dark escalator steps and bright parallel rails behind a round white column. A black gallery band curves above the approach; the pale wall at right has a narrow metal foot. White stripes cross the black floor between metal column collars.',
  estimated: 'The left flight is partly masked by the column. Widths, 4.14 m rise, glass sides, combs, handrail returns and the depth of the upper landing are estimated from the distant view. No legible signs in this bay.',
  camera: [.88, 1.63, 9.18], target: [-.14, 1.93, .4]
};

export function draw(b) {
  const steel = 'metal:#abb0af', silver = 'metal:#dadbd5', pewter = 'metal:#727779';
  const black = '#131317', rubber = '#262529', shadow = '#090a0d', amber = 'metal:#d3b367';
  const ivory = 'stone:#f4efe4', warm = 'glow:#fff3d4', glass = 'glass:#a5b7ba';
  const rise = 4.14, sides = [-1, 1];
  const face = (k, x, y, z, w, h) => b.quad(k, [x-w/2,y,z], [x+w/2,y,z], [x+w/2,y+h,z], [x-w/2,y+h,z]);

  // Carry a folded sheet or belt section around a path in the Z,Y plane.
  // nz,ny are the radial offsets on the curved parts of the handrail.
  function sweep(x, side, path, profile) {
    const at = ([z,y,nz=0,ny=1], [u,v]) => [x+side*u, y+ny*v, z+nz*v];
    for (let i=1; i<path.length; i++) {
      const a = path[i-1], c = path[i];
      for (let j=1; j<profile.length; j++) {
        const p = profile[j-1], q = profile[j];
        b.quad(p[2], at(a,p), at(a,q), at(c,q), at(c,p));
      }
    }
  }
  const run = [[4.32,0],[4,0],[3.8,.015],[3.6,.065],[3.4,.158]];
  const slope = [...run, [1.7,1.114], [0,2.07], [-1.7,3.026], ...run.slice().reverse().map(([z,y])=>[-z,rise-y])];
  const wheel = (s,i) => {
    const a = Math.PI*i/14, nz = s*Math.sin(a), ny = -Math.cos(a);
    return [s*(4.32+.38*Math.sin(a)), (s>0?0:rise)+.615+.38*ny, nz, ny];
  };
  const belt = slope.map(([z,y],i) => {
    const a = slope[Math.max(i-1,0)], c = slope[Math.min(i+1,slope.length-1)];
    const t = Math.atan2(c[1]-a[1],a[0]-c[0]);
    return [z,y+.995,Math.sin(t),Math.cos(t)];
  });
  for (let i=13; i>=0; i--) {
    belt.unshift(wheel(1,i));
    belt.push(wheel(-1,i));
  }
  for (const dir of sides) {
    const x = dir*.76;
    sweep(x,1,slope,[[-.755,-.36,shadow],[.755,-.36]]);
    // Two flat treads, a half riser and a succession of full-height risers.
    let prev = .016;
    for (let i=0; i<27; i++) {
      const z = 4.32-.32*i, y = .016+Math.max(0,Math.min(rise,(i-1.5)*.18));
      b.floor('#484949',x,z-.16,1.02,.32,y);
      if (y>prev) face('#28292c',x,prev,z,1.02,y-prev);
      for (let j=-18; j<=18; j++) {
        const u = x+j*.0265;
        b.floor(pewter,u,z-.165,.012,.301,y+.001);
        if (y>prev) face('#47474a',u,prev,z+.001,.009,y-prev);
      }
      b.floor(steel,x,z-.008,1.01,.013,y+.002);
      for (const s of sides) b.floor(amber,x+s*.494,z-.16,.015,.309,y+.002);
      prev = y;
    }
    for (const s of sides) {
      const h = s>0?0:rise;
      b.box(pewter,x,h+.002,s*4.90,1.505,.012,1.16);
      for (let i=0; i<3; i++) {
        const z = s*(4.52+i*.38);
        b.floor(steel,x,z,1.45,.372,h+.016);
        for (let j=-7; j<=7; j++) b.floor(pewter,x,z+j*.022,1.35,.005,h+.017);
        for (const d of sides) b.disc(black,x+d*.696,z,h+.017,.009,.009,.002,6);
      }
      b.floor(amber,x,s*4.342,1.025,.058,h+.019);
      for (let j=-18; j<=18; j++) b.floor(pewter,x+j*.0265,s*4.326,.011,.054,h+.02);

      // Skirt, brush channel, stainless decking, glass shoe and glass balustrade.
      sweep(x,s,slope,[[.507,-.36,black],[.507,.112,shadow],[.504,.138,pewter],[.512,.19,silver],
        [.61,.236,black],[.624,.236,glass],[.624,.983]]);
      sweep(x,s,slope,[[.636,.24,steel],[.73,.20,pewter],[.754,.165,'metal:#43454b'],[.754,-.36]]);
      for (const [z,y] of [slope[4],slope[5],slope[6],slope[7],slope[8]]) {
        const u = x+s*.624;
        b.rod(steel,[u,y+.235,z],[u,y+.974,z],.005,.005,5);
      }
      for (const end of sides) {
        const u = x+s*.624, base = end>0?0:rise;
        for (let i=0; i<14; i++) {
          const [z,y] = wheel(end,i), [zz,yy] = wheel(end,i+1);
          b.quad(glass,[u,y,end*4.32],[u,y,z],[u,yy,zz],[u,yy,end*4.32]);
        }
        b.box(pewter,u,base+.015,end*4.50,.24,.188,.37);
        b.box(silver,u,base+.203,end*4.50,.24,.03,.37);
        b.box(black,u,base+.186,end*4.352,.109,.068,.084);
      }
      sweep(x,s,belt,[[.604,-.039,silver],[.604,-.013,black],[.584,-.01,black],[.584,.017,rubber],
        [.593,.027,rubber],[.655,.027,'#444347'],[.664,.017,black],[.664,-.01,steel],[.644,-.013,steel],[.644,-.039]]);
    }
  }

  // Stone apron and the curved end of the inlaid central field.
  b.box('#bcb7b0',0,-.19,3.4,16,.184,15);
  for (let i=-8; i<8; i++) for (let j=-4; j<11; j++) b.floor(ivory,i+.5,j+.5,.996,.996,0);
  for (let i=-18; i<18; i++) {
    const l=i*.25, r=l+.25, edge = u => 4.72+.036*u*u;
    b.quad('stone:#16151a',[l,.003,edge(l)],[l,.003,11],[r,.003,11],[r,.003,edge(r)]);
  }
  for (const z of [5.59,7.23,8.87,10.51]) b.floor('stone:#f0e9d8',0,z,9,.095,.006);
  for (const s of sides) {
    const x = s*2.88, z = 5.34;
    b.disc('#101014',x,z,.006,.56,.56,.002,36);
    b.disc(black,x,z,.008,.476,.476,.22,36);
    b.disc(pewter,x,z,.025,.478,.478,.162,36);
    b.disc(silver,x,z,.185,.481,.481,.023,36);
    b.disc('#a9a092',x,z,.21,.488,.488,7.8,36);
    for (let j=0; j<6; j++) b.disc(ivory,x,z,.22+j*1.3,.49,.49,1.288,36);
    b.box('plaster:#e7dfd1',s*4.765,0,1.09,6.47,3.47,.22);
    b.box(pewter,s*4.765,.016,1.212,6.47,.10,.03);
    b.box(black,s*1.62,0,1.245,.19,3.47,.16);
    b.box(silver,s*1.536,0,1.34,.022,3.47,.045);
    b.box('stone:#363338',s*1.63,0,-3.65,.18,7.9,9.5);
    for (let j=0; j<6; j++) b.box(pewter,s*1.533,0,.94-j*1.56,.017,7.86,.014);
    b.box(warm,s*1.525,5.91,-3.65,.015,.041,9.5);
  }
  // Lit glazing to the left of the escalator; pale return on the other side.
  for (let i=0; i<5; i++) {
    const x = -2.72-i*1.13;
    face(i<2?'#665a52':'glow:#ffeac4',x,.13,1.214,1.11,3.23);
    for (const y of [.64,1.28,1.92,2.56]) face(i<2?'#aaa59e':'#f6d8b2',x,y,1.22,1.08,.04);
    face(glass,x,.13,1.247,1.11,3.23);
    b.box(black,x+.558,.11,1.24,.037,3.29,.08);
  }
  b.box(ivory,0,3.69,-6.36,16,.45,4.1);
  b.box('stone:#29272a',0,4.14,-8.44,16,3.85,.13);
  b.box('plaster:#ece6dc',0,7.88,1.06,16,.14,19);
  // Curving mezzanine lip, inset luminous strip and slender glazed guard.
  for (let i=-20; i<20; i++) {
    const l = i*.40, r=l+.40, a=3.74+.044*l*l, c=3.74+.044*r*r;
    const band = (k,y,h) => b.quad(k,[l,y,a],[r,y,c],[r,y+h,c],[l,y+h,a]);
    b.quad('plaster:#f3ecdf',[l,3.42,2.46],[r,3.42,2.46],[r,3.42,c],[l,3.42,a]);
    b.quad(ivory,[l,4.14,2.46],[l,4.14,a],[r,4.14,c],[r,4.14,2.46]);
    band(warm,3.42,.059);
    band(i%4===0?'metal:#242229':'metal:#141319',3.479,.628);
    band(silver,4.107,.033);
    band(glass,4.14,1);
    band(pewter,5.14,.033);
    if (i%3===0) b.rod(steel,[l,4.13,a],[l,5.15,a],.009,.009,5);
    if (i%4===1) b.disc(warm,l,3.04,3.407,.062,.062,.014,10);
  }
  face(black,0,3.42,2.46,16,.72);
}
