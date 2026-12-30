export const section = {
  title: 'Ghaem · curved clerestory and three pendant lamps',
  fa: 'بازار قائم · پنجره‌های زیر سقف قوسی و سه چراغ آویز',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-5a5dde1e9a594b90b9fc2f749cc8abfa.png',
    'https://cdn.balad.ir/crowd-images/all/original/5fe01494e22443caad714a5e3249d2ec-image_pickerc0926bd6-e408-4230-9716-844cbdc0fc94.jpg'
  ],
  observed: 'Balad poi_photo-280025: narrow dark lights in deep white reveals turn around the end of the art passage. The soffit steps up on the right. Three bare white pendants hang above the opening in the floor. A similar band is visible behind the blossoms in poi_photo-3304544.',
  estimated: 'The photos show the high side openings from below, not roof glazing or the source of light beyond them. The rounded vault profile, extent of the return, bay spacing, grey infill and suspension heights are estimates. Framed works are reduced to colour studies.',
  camera: [-2.2, 1.65, 5.65], target: [0, 4.12, -.75]
};

export function draw(b) {
  const white = 'plaster:#f5f3ed', shade = 'plaster:#d8d1c5', steel = 'metal:#b9b6ae';
  const bronze = 'metal:#62554a', rebate = 'metal:#373433', pearl = 'glow:#f6fcff';
  const {sin, cos, PI, max, abs} = Math;
  const R = 3.6, spring = 4.48, rise = 2.64;
  // One continuous run: straight flank, twelve bays round the apse, opposite flank.
  function point(u, y, r = R) {
    if (u < 0) return [-r, y, -.9*u];
    if (u > 12) return [r, y, .9*(u-12)];
    return [-r*cos(u*PI/12), y, -r*sin(u*PI/12)];
  }
  function outer(u, y) {
    const [x,,z] = point(u,y);
    if (u < 0 || u > 12) return [Math.sign(x)*4.2, y, z];
    const scale = max(abs(x),abs(z));
    return [4.2*x/scale, y, 4.5*z/scale];
  }
  function vault(u, j) {
    const t = j*PI/36;
    return point(u, spring+rise*sin(t), j === 18 ? 0 : R*cos(t));
  }
  for (let i=-9; i<21; ++i) {
    const base = i<9 ? 3.29 : 3.56;
    const p = (t,y,d=0) => point(i+t,y,R+d);
    const panel = (key,l,r,y,h,d=0) =>
      b.quad(key,p(l,y,d),p(r,y,d),p(r,h,d),p(l,h,d));
    const splits = i>=0 && i<12 ? [0,.09,.295,.5,.705,.91,1] : [0,.09,.91,1];
    for (let s=1; s<splits.length; s++) {
      const a=splits[s-1], c=splits[s], u=i+a, v=i+c;
      panel(white,a,c,base,3.98);
      panel(white,a,c,4.32,spring);
      b.quad(shade,p(a,base),p(c,base),outer(v,base),outer(u,base));
      if (s===1 || s===splits.length-1) panel(white,a,c,3.98,4.32);
      else {
        b.quad(shade,p(a,3.98),p(c,3.98),p(c,3.98,.14),p(a,3.98,.14));
        b.quad('plaster:#a79c8f',p(a,4.32),p(c,4.32),p(c,4.32,.14),p(a,4.32,.14));
      }
      if (i>=0 && i<12) for (let j=0; j<18; j++)
        b.quad(white,vault(u,j),vault(v,j),vault(v,j+1),vault(u,j+1));
    }
    if (i===9) b.quad(shade,p(0,3.29),outer(i,3.29),outer(i,base),p(0,base));
    for (const t of [.09,.91])
      b.quad(shade,p(t,3.98),p(t,4.32),p(t,4.32,.14),p(t,3.98,.14));
    // Flat panes behind a curved plaster arris; stepped stops, gasket and sill.
    panel(rebate,.09,.91,3.98,4.32,.138);
    panel(steel,.09,.91,3.98,3.999,.104);
    panel(bronze,.09,.91,4.285,4.32,.111);
    panel(['#797b76','#707575','#777876','#797e7e'][abs(i)%4],.12,.88,4.01,4.28,.12);
    panel('glass:#b2bdbc',.12,.88,4.01,4.28,.11);
    for (const t of [.094,.881]) panel(steel,t,t+.025,4,4.29,.108);
  }
  for (const [u,v] of [[-9,0],[12,21]]) for (let j=0; j<18; j++) {
    b.quad(white,vault(u,j),vault(v,j),vault(v,j+1),vault(u,j+1));
    const seam = v===0 ? 0 : 12;
    b.rod('plaster:#e1ded6',vault(seam,j),vault(seam,j+1),.014,.014,5);
  }
  // Bare pendants: ceiling cups, flexible drops, stepped sockets and opal envelopes.
  for (const [x,z,length] of [[-1.08,.46,.54],[.02,-.58,.69],[1.55,-1.27,.52]]) {
    const top = spring+rise*Math.sqrt(1-(x*x+Math.min(0,z)**2)/(R*R)), y=top-length;
    b.lathe(shade,x,z,top-.045,[[0,0],[.052,0],[.085,.024],[.085,.08],[0,.08]],14);
    b.rod('metal:#756d63',[x,top-.04,z],[x,y+.1,z],.007);
    b.lathe(steel,x,z,y,[[.048,0],[.044,.05],[.031,.066],[.026,.111],[.012,.12],[0,.12]],12);
    for (const h of [.014,.033]) b.disc(bronze,x,z,y+h,.047,.047,.008,12);
    b.lathe(pearl,x,z,y,[[0,-.254],[.055,-.245],[.093,-.209],[.111,-.145],[.105,-.095],[.048,0],[0,0]],18);
  }

  // Warm display bays and a cooler grid of small monochrome pictures on the right.
  function bay(x,z,w,side,prints) {
    function box(key,u,y,d,a,h,c) {
      if (!side) b.box(key,x+u,y,z-d,a,h,c);
      else b.box(key,x+side*d,y,z+side*u,c,h,a);
    }
    box(white,0,2.4,.08,w,side>0?1.16:.89,.16);
    box(white,-w/2+.083,0,.24,.166,2.4,.48);
    box(prints?'#383534':'wood:#885e44',0,.01,.79,w,2.39,.06);
    box('wood:#45312b',.08,0,.395,w-.18,.48,.76);
    box('stone:#bda792',.08,.48,.395,w-.18,.05,.76);
    box('glass:#c7e0e2',.08,.53,.018,w-.177,1.84,.012);
    box(bronze,.08,2.33,.06,w-.17,.07,.095);
    box(prints?'glow:#e3efff':'glow:#ffdc9e',.08,2.29,.38,w-.32,.045,.086);
    box(shade,0,2.4,.48,w,.08,.64);
    const n=prints?5:3, m=prints?4:2, a=(w-.28)/n, h=1.69/m;
    for (let r=0; r<m; r++) for (let k=0; k<n; k++) {
      const u=.08+(k-(n-1)/2)*a, y=.57+r*h, j=(k+3*r+(side+1))%5;
      box(prints?rebate:'metal:#c49c64',u,y,.692,a-.02,h-.025,.082);
      box(prints?'#c5ced1':'#eccea2',u,y+.042,.643,a-.09,h-.113,.018);
      const inks=prints?['#41474c','#98a6ae','#66727c','#777976','#434d58']:['#8e4629','#44544e','#a5814b','#745046','#713e31'];
      box(inks[j],u,y+.064,.626,a-.13,(h-.15)*(.53+.08*j),.018);
      box(inks[(j+3)%5],u-.065*a,y+.067,.612,a*.31,(h-.15)*.71,.015);
    }
  }
  for (const x of [-2.8,0,2.8]) bay(x,-4.5,2.8,0,false);
  for (const side of [-1,1]) for (let i=0; i<4; i++)
    bay(side*4.2,-2.925+3.15*i,3.15,side,side>0 && i>0);

  // Cut back the gallery slab around the stairwell; smoke panels and twin tubes.
  for (const s of [-1,1]) b.box('tile:#d6cec3',s*2.7,-.31,1.8,3,.31,12.6);
  for (const z of [-3.15,6.75]) b.box('tile:#d6cec3',0,-.31,z,2.4,.31,2.7);
  b.floor('#58473e',0,1.8,2.4,7.2,-1.95);
  function rail(x,z,dx,dz,count) {
    const pos = (i,h) => [x+dx*i,h,z+dz*i];
    for (let i=0; i<count; i++) {
      const [a,,c]=pos(i,0);
      b.box(steel,a,0,c,.112,.058,.112);
      b.box(steel,a,.058,c,.056,1.016,.056);
      b.quad('glass:#855b3d',pos(i+.026,.11),pos(i+.974,.11),pos(i+.974,.84),pos(i+.026,.84));
    }
    for (const [y,r] of [[.096,.015],[.865,.021],[1.052,.038]])
      b.rod(steel,pos(0,y),pos(count,y),r,r,12);
    b.ball(steel,x,1.052,z,.04);
  }
  rail(-1.25,5.46,0,-1.22,6);
  rail(-1.25,-1.86,1.25,0,2);
  rail(1.25,-1.86,0,1.22,6);
  rail(1.25,5.46,-1.25,0,2);
}
