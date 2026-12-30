import { walks } from './street.js';

// Ferdowsi east to Lalehzar-e Now. South wall edges, west to east, from
// scene.pack; search.gz clusters the men's shoe shops at x=1878–2063.
// Commons: File:Enqelab (Shah Reza) Street 10.jpg (Oct 2019, looking west)
// for the contrast of pale horizontal bands and shaded openings. Bay counts,
// opening lights, ironwork and the stitched paving border are interpretations.
// Last two fields limit the bays at balconies, coolers and the section cut.
const rows = [
  [1798,-151,1811,-151,4,'steel'],
  [1811,-151,1820,-151,3,'metal',1,3],
  [1822,-153,1838,-153,5,'ivory',1,4],
  [1847,-153,1854,-153,2,'steel'],
  [1854,-153,1862,-153,2,'metal'],
  [1869,-153,1896,-153,8,'bronze',2,7],
  [1898,-148,1910,-148,3,'ivory'],
  [1910,-153,1951,-154,12,'bronze'],
  [1961,-155,1972,-155,3,'earth'],
  [1975,-152,2002,-152,8,'steel'],
  [2002,-154,2008,-154,2,'earth'],
  // Keep the teahouse and Gando's own frontages free.
  [2022,-154,2071,-155,14,'earth',8,14],
  [2072,-154,2088,-155,5,'bronze'],
  [2091,-154,2113,-154,6,'ivory'],
  [2124,-155,2168,-157,12,'metal'],
  [2184,-157,2204,-155,6,'steel',0,4],
];

function workshops(b, [x,z,end,back,n,trim,first=0,last=n]) {
  const length = Math.hypot(end-x,back-z), pitch = length/n;
  const c = (end-x)/length, s = (back-z)/length;
  // u increases eastwards; d projects north from this particular wall.
  const p = (u,y,d) => [x+c*u+s*d,y,z+s*u-c*d];
  const face = (key,l,r,y,h,d,t=d) =>
    b.quad(key,p(r,y,d),p(l,y,d),p(l,h,t),p(r,h,t));
  const lip = (key,l,r,y,d,t) =>
    b.quad(key,p(l,y,d),p(r,y,d),p(r,y,t),p(l,y,t));
  const leather = trim === 'bronze' || trim === 'earth';
  const y = leather ? 4.12 : 4.27, head = y + (leather ? 1.69 : 1.51);
  for (let j=first;j<last;j++) {
    const mid = pitch*(j+.5), half = pitch*(leather ? .416 : .377);
    const l = mid-half, r = mid+half, k = x+j*7;
    // Recessed paired lights. The top-hung pane tips out into the street.
    face('iron',l,r,y,head,.035);
    face('slate',l+.07,r-.07,y+.06,head-.46,.078);
    const open = k%3 === 1, out = open ? .38 : .14;
    face(open ? 'steel' : 'slate',l+.07,r-.07,head-.39,head-.05,out,.12);
    face(trim,l,r,head-.45,head-.39,out+.015);
    for (const u of [l,r]) {
      b.quad('metal',p(u,y,.009),p(u,y,.22),p(u,head,.22),p(u,head,.009));
      if (open) b.quad('iron',p(u,head-.45,.11),p(u,head-.45,out),
        p(u,head-.39,out),p(u,head-.05,.12));
      face(trim,u-.045,u+.045,y,head,.23);
    }
    face(trim,mid-.036,mid+.036,y,head-.45,.16);

    // Partially lowered slatted blinds; vary both the side and the drop.
    if (k%4 !== 0) {
      const a = k%2 ? l+.11 : mid+.065, w = half-.175;
      const top = head-.49, low = top-.13*(2+k%4);
      face(leather ? 'stoneRose' : 'steel',a,a+w,low,top,.104);
      for (let v=low+.02;v<top-.04;v+=.13) face(trim,a,a+w,v,v+.025,.13);
    }

    // Folded drip cap, soffit and splayed sill, returned at both ends.
    const left = l-.13, right = r+.13, depth = leather ? .63 : .48;
    lip('ivory',left,right,head+.12,.005,depth);
    face(trim,left,right,head,head+.12,depth);
    lip('metal',left,right,head,.005,depth);
    lip('ivory',left,right,y,.005,.42);
    face('stoneRose',left,right,y-.13,y,.29,.42);
    for (const u of [left,right]) {
      b.quad('steel',p(u,head,.005),p(u,head,depth),p(u,head+.12,depth),p(u,head+.12,.005));
      b.quad('metal',p(u,y-.13,.005),p(u,y-.13,.29),p(u,y,.42),p(u,y,.005));
    }
    if (!leather) continue;

    // Brass diamonds in low iron guards above the leather windows. Cross
    // the two flat straps at different depths, as on a riveted grille.
    const rail = y+.53;
    face('iron',l,r,rail,rail+.055,.405);
    for (const u of [l,r]) {
      face('iron',u-.03,u+.03,y,rail,.395);
      lip('iron',u-.03,u+.03,rail+.055,.015,.405);
    }
    for (let i=0;i<4;i++) {
      const a = l+i*half/2+.03, t = a+half/2-.06;
      b.quad('bronze',p(a,y,.36),p(a+.06,y,.36),p(t,rail,.36),p(t-.06,rail,.36));
      b.quad('bronze',p(t-.06,y,.38),p(t,y,.38),p(a+.06,rail,.38),p(a,rail,.38));
      const m = (a+t)/2;
      b.quad('ivory',p(m,y+.19,.4),p(m-.078,y+.265,.4),p(m,y+.34,.4),p(m+.078,y+.265,.4));
    }
  }
}

export function detail(b,q) {
  for (const row of rows) workshops(b,row);
  // Two interlocking courses cut like saddle stitches. The original stone
  // shows through the joints. Stay on the shop side of the tactile strip.
  for (const {x,z,c,s,w} of walks) {
    if (x<q.a[0] || x>q.b[0]) continue;
    const p = (u,v) => [x+c*u-s*v,.177,z+s*u+c*v];
    const n = Math.floor(w/.64), step = (w-.24)/n;
    for (let j=0;j<n;j++) {
      const l = (j-n/2)*step+.02, r = l+step-.04;
      const accent = x<1900 ? 'metal' : x<2100 ? 'brick' : 'teal';
      b.quad(j%4 ? 'bronze' : accent,p(l+.12,.645),p(r,.645),p(r-.12,.49),p(l,.49));
      b.quad(j%4 ? 'stoneRose' : accent,p(l,.82),p(r-.12,.82),p(r,.665),p(l+.12,.665));
    }
  }
}
