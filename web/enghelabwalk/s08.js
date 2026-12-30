import { walks } from './street.js';

// Pich-e Shemiran, 3.5–4 km. Edges below are scene.pack vertices, ordered
// so (-dz,dx) points out to the pavement. search.gz locates the pottery
// shop, rehabilitation faculty, barbari bakery, Serat and Coyote. The blue
// roundels and metalwork take cues from Ninara's Enghelab Square photo
// (azadi/credits.txt m21, tileglass.webp and office.webp); designs and
// projections here are estimates, not a survey of these particular windows.
function wall(b, x, z, a, t) {
  const w = Math.hypot(a-x, t-z), c = (a-x)/w, s = (t-z)/w;
  const p = (u,y,d) => [x+c*u-s*d, y, z+s*u+c*d];
  // Return the reveals to the wall, including the soffit seen from below.
  function trim(key, u, y, width, h, out) {
    const l = u-width/2, r = u+width/2;
    b.quad(key,p(l,y,out),p(r,y,out),p(r,y+h,out),p(l,y+h,out));
    for (const v of [y,y+h]) b.quad(key,p(l,v,0),p(r,v,0),p(r,v,out),p(l,v,out));
    for (const v of [l,r]) b.quad(key,p(v,y,0),p(v,y,out),p(v,y+h,out),p(v,y+h,0));
  }
  return { b, w, p, trim };
}

// Eight kites share their inside edges. Use the same cut for the flat
// stone inlays and the glazes inside the raised ceramic rims.
function star(b, point, light, dark) {
  for (let i=0; i<16; i+=2)
    b.quad(i%4 ? light : dark,point(0,0),point(i-1,.52),point(i,1),point(i+1,.52));
}
const dx = i => Math.cos(i*Math.PI/8);
const dy = i => Math.sin(i*Math.PI/8);

function pottery({ b, p, trim }, start, count) {
  const mid = start+count/2;
  trim('slate',mid,5.13,count,.85,.155);
  trim('bronze',mid,5.04,count+.05,.085,.29);
  trim('ivory',mid,5.99,count+.09,.12,.38);
  for (let j=0; j<count; j++) {
    const u = start+j+.5;
    const point = (i,r,d) => p(u+r*dx(i),5.555+r*dy(i),d);
    const petal = (i,r=i%2 ? .52 : 1) => point(i,.255*r,.24);
    for (let i=0; i<16; i++) {
      b.quad('jade',point(i,.38,.155),point(i+1,.38,.155),point(i+1,.327,.308),point(i,.327,.308));
      b.quad(j%3 ? 'cobalt' : 'teal',point(i,.327,.308),point(i+1,.327,.308),petal(i+1),petal(i));
    }
    star(b,petal,'ivory',j%3 ? 'azure' : 'stoneRose');
    if (j) trim('steel',u-.5,5.14,.043,.83,.198);
  }
}

// Aluminium hoods with varying drops of angled slats. Use the packet
// shell's 3.45 m bay divisions, skipping furnished balconies and plant.
function shades({ b, w, p, trim }, y, bays, frame) {
  const pitch = w/Math.round(w/3.45);
  for (const i of bays) {
    const u = pitch*(i+.5), r = pitch*.347, n = 2+(i*7%5);
    trim(frame,u,y,2*r+.12,.105,.36);
    for (const v of [u-r,u+r]) trim('iron',v,y-.15*n-.03,.042,.15*n+.02,.153);
    for (let j=0; j<n; j++) {
      const h = y-.04-j*.15;
      b.quad('ivory',p(u-r,h-.106,.265),p(u+r,h-.106,.265),p(u+r,h,.114),p(u-r,h,.114));
      b.quad('steel',p(u-r,h-.128,.265),p(u+r,h-.128,.265),p(u+r,h-.106,.265),p(u-r,h-.106,.265));
    }
  }
}

function condenser({ b, p, trim }, u, y) {
  for (const x of [u-.39,u+.39]) {
    trim('iron',x,y-.08,.058,.07,.53);
    b.rod('iron',p(x,y-.39,.012),p(x,y-.06,.421),.023,.023,4);
  }
  trim('ivory',u,y,1.08,.72,.48);
  const rim = (i,r) => p(u-.166+r*dx(i),y+.36+r*dy(i),.495);
  for (let i=0; i<16; i++) {
    b.quad('steel',rim(i,.316),rim(i+1,.316),rim(i+1,.27),rim(i,.27));
    if (i%2===0) b.quad('slate',rim(i,0),rim(i,.27),rim(i+1,.27),rim(i+2,.27));
  }
  for (let i=-3; i<=3; i++) {
    const r = Math.sqrt(.27**2-(i*.065)**2), h = y+.36+.065*i, x = u-.166;
    b.quad('steel',p(x-r,h,.51),p(x+r,h,.51),p(x+r,h+.017,.51),p(x-r,h+.017,.51));
  }
  for (let i=0; i<5; i++) {
    const h = y+.14+.067*i;
    b.quad('bronze',p(u+.24,h,.494),p(u+.46,h,.494),p(u+.46,h+.028,.494),p(u+.24,h+.028,.494));
  }
  b.rod('steel',p(u+.45,y+.6,.29),p(u+.77,y+.77,.17),.031);
  b.rod('steel',p(u+.77,y+.77,.17),p(u+.77,y+1.21,0),.031);
}

// A zigzag of fired stretchers above the bread window; a shorter, dark
// timber version follows the diagonal wall on the lane to the café.
function lintel({ b, p, trim }, u, w, key) {
  trim('umber',u,4.08,w,.39,.175);
  trim('bronze',u,4,w+.1,.071,.32);
  trim('stoneRose',u,4.48,w+.18,.125,.43);
  const n = Math.round(w/.52);
  for (let i=0; i<n; i++) {
    const x = u+w*((i+.5)/n-.5);
    for (const s of [-1,1]) {
      const end = x+s*(w/n*.46);
      b.quad(key,p(x,4.112,.3),p(end,4.259,.18),p(end,4.439,.18),p(x,4.292,.3));
    }
  }
}

// Set into the outermost 35 cm of each existing paving run, clear of the
// tactile path on one side and the joob gratings on the other.
function inlays(b, { x,z,c,s,w,side }) {
  const v = side*.64;
  const p = (u,d) => [x+u*c-d*s,.177,z+u*s+d*c];
  const n = Math.floor(w/3.2);
  for (let i=0; i<n; i++) {
    const u = w*((i+.5)/n-.5);
    star(b,(k,r) => p(u+.137*r*dx(k),v+.137*r*dy(k)),'ivory',x<2860 ? 'teal' : 'brick');
    for (const sign of [-1,1]) {
      const a = u+.21*sign, t = u+1.34*sign;
      b.quad(i%3 ? 'stoneRose' : 'steel',p(a,v+.04),p(t,v+.04),p(t,v-.04),p(a,v-.04));
    }
  }
}

export function detail(b,q) {
  for (const run of walks) if (run.x>q.a[0] && run.x<q.b[0]) inlays(b,run);
  const shariati = wall(b,2698,-212,2717,-211);
  shades(shariati,6.52,[1,3,4],'slate');
  condenser(shariati,16.3,4.35);
  const west = wall(b,2763,-171,2730,-171);
  shades(west,7.47,[1,2,3,6,7,9],'bronze');
  condenser(west,16.5,5.15);

  // The shop is recessed six metres behind the eastern wing. Turn the
  // frieze around the exposed west end, visible from the Shariati approach.
  pottery(wall(b,2801,-169,2781,-169),5,14);
  pottery(wall(b,2781,-169,2770,-128),.5,4);
  for (let i=0; i<14; i++)
    star(b,(k,r) => [2782.5+i+.25*r*dx(k),.177,-170.71-.25*r*dy(k)],'teal','cobalt');
  const wing = wall(b,2829,-175,2801,-175);
  shades(wing,5.08,[0,1,3,4,6,7],'teal');
  condenser(wing,9.75,7.45);
  const north = wall(b,2881,-213,2900,-213);
  shades(north,5.21,[0,2,3,4,5],'slate');
  condenser(north,5.7,6.34);

  shades(wall(b,2982,-183,2938,-181),5.98,[0,1,3,4,5,6,7,9,10,11,12],'teal');
  shades(wall(b,3006,-183,2982,-183),5.75,[0,1,2,4,5],'teal');
  const bakery = wall(b,3042,-217,3063,-217);
  lintel(bakery,11,12,'brick');
  condenser(bakery,18.1,5.82);
  shades(wall(b,3082,-217,3094,-217),6.47,[0,1,2],'bronze');
  const ramp = wall(b,3163,-219,3201,-219);
  shades(ramp,5.86,[1,2,3,5,6,8,9],'slate');
  condenser(ramp,15.2,6.35);
  lintel(wall(b,3186,-147,3175,-133),6.475,8,'bronze');
}
