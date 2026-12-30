import { walks } from './street.js';

// Enghelab Square to the book row. Viewer-left to right edges from the
// OSM-derived scene.pack, then number of storeys to detail, gallery bay
// (zero-based), stone/brick and optional clear interval along the edge.
// The three short intervals after Jeihoon skirt the authored shop fronts.
const offices = [
  [-758,-153, -743,-147, 2,0,'porcelain'],
  [-690,-84, -704,-78, 1,3,'bond'],
  [-669,-88, -682,-88, 2,1,'porcelain'],
  [-615,-90, -629,-89, 3,3,'porcelain'],
  [-593,-90, -604,-90, 2,0,'bond'],
  [-557,-91, -570,-90, 2,2,'porcelain'],
  [-544,-91, -557,-91, 1,0,'bond'],
  [-486,-92, -502,-92, 3,3,'porcelain'],
  [-448,-93, -468,-92, 3,0,'porcelain',15.1,19.87],
  [-429,-94, -448,-94, 2,1,'bond',.3,6.1],
  [-409,-95, -429,-94, 1,0,'porcelain',.3,9.1],
  [-317,-98, -327,-98, 2,2,'bond'],
  [-298,-98, -317,-98, 1,1,'porcelain',2.4,18.86],
];

// Local reference for travertine, split transoms, coolers and open rails:
// Ninara, Enghelab Square, Tehran (2018), Commons 42453575204, CC BY 2.0
// (office.webp). Bay spacing, fittings and publishers' stock are estimates.
function office(b, [x,z,a,t,rows,gallery,skin,start=.14,end]) {
  const length = Math.hypot(a-x,t-z), c = (a-x)/length, s = (t-z)/length;
  const span = (end ?? length-.14)-start, n = Math.round(span/3.42), w = span/n;
  const p = (u,y,v) => [x+c*u-s*v,y,z+s*u+c*v];
  const panel = (key,u,y,v,width,h) => {
    const l = u-width/2, r = u+width/2;
    b.quad(key,p(l,y,v),p(r,y,v),p(r,y+h,v),p(l,y+h,v));
  };
  // Open back against the wall, with a visible soffit from the footway.
  const ledge = (key,u,y,width,h,v) => {
    const l = u-width/2, r = u+width/2;
    panel(key,u,y,v,width,h);
    for (const k of [l,r]) b.quad(key,p(k,y,0),p(k,y,v),p(k,y+h,v),p(k,y+h,0));
    for (const k of [y,y+h]) b.quad(key,p(l,k,v),p(r,k,v),p(r,k,0),p(l,k,0));
  };
  const metal = skin === 'bond' ? 'bronze' : 'steel';
  const spines = ['ivory','teal','cherry','steel','earth','enamelBlue','stoneRose'];
  for (let j=0;j<rows;j++) {
    const y = 4.18+j*3.04;
    for (let i=0;i<n;i++) {
      const u = start+(i+.5)*w, open = i===gallery;
      const glass = w*(open ? .89 : .71), sill = y+(open ? .18 : .5);
      panel(skin,u,y,.046,w-.012,2.54);
      panel('slate',u,sill,.075,glass,y+2.13-sill);
      panel(metal,u,sill,.11,.056,y+2.13-sill);
      panel(metal,u,y+1.74,.116,glass,.042);
      for (const d of [-1,1]) panel(metal,u+d*glass*.28,y+1.79,.11,.039,.34);
      if (!open) {
        ledge(metal,u,sill-.09,glass+.14,.087,.245);
        const k = i+5*j-x;
        if (k%3===0) {
          for (let r=0;r<4+k%4;r++) panel('ivory',u,y+1.65-r*.09,.13,glass,.072);
        } else if (k%3===1) {
          // Bound volumes in the workroom window, a little out of square.
          const dx = (glass*.5-.09)/9;
          for (let m=0;m<9;m++) {
            const l = u+.05+m*dx, r = l+dx-.012;
            const top = sill+.26+(k+3*m)%5*.041, lean = m<2 ? -.031 : 0;
            b.quad(spines[(k+m)%spines.length],p(l,sill,.093),p(r,sill,.093),
              p(r+lean,top,.093),p(l+lean,top,.093));
          }
        }
        continue;
      }

      const half = glass/2;
      ledge('stoneRose',u,y,glass+.1,.17,.79);
      panel(metal,u,y+.21,.739,glass,.054);
      const rail = (a,t) => b.rod('iron',a,t,.031,.031,5);
      rail(p(u-half,y+1.04,.74),p(u+half,y+1.04,.74));
      for (const d of [-half,half]) {
        rail(p(u+d,y+1.04,.09),p(u+d,y+1.04,.74));
        rail(p(u+d,y+.16,.74),p(u+d,y+1.04,.74));
      }
      const bars = Math.ceil(glass/.21);
      for (let r=1;r<bars;r++) panel('iron',u-half+glass*r/bars,y+.17,.745,.032,.87);
      if ((j+gallery)%2===0) {
        // A louvred box cooler behind the railing, with its drain elbow.
        const k = u-half+.63;
        ledge('ivory',k,y+.91,.78,.76,.59);
        panel('metal',k,y+1,.602,.62,.56);
        for (let r=0;r<6;r++) panel('steel',k,y+1.04+.087*r,.615,.6,.038);
        rail(p(k+.39,y+1.23,.37),p(k+.54,y+1.16,.37));
        rail(p(k+.54,y+1.16,.37),p(k+.54,y+.17,.37));
      } else {
        // Short woven throw folded over the rail.
        panel('cherry',u,y+.43,.782,1.14,.65);
        b.quad('cherry',p(u-.57,y+1.08,.782),p(u+.57,y+1.08,.782),
          p(u+.57,y+1.08,.68),p(u-.57,y+1.08,.68));
        for (const h of [.46,.96]) panel('stoneRose',u,y+h,.796,1.13,.052);
        for (const d of [-.35,0,.35]) {
          const k = u+d;
          b.quad('ivory',p(k-.13,y+.74,.796),p(k,y+.58,.796),
            p(k+.13,y+.74,.796),p(k,y+.9,.796));
        }
      }
    }
  }
}

// Flush double leaves of coloured stone on the four surveyed paving runs.
// Keep to the narrow strip between the existing grates and tactile tiles.
function inlay(b, {x,z,c,s,w,side}) {
  const p = (u,v) => [x+c*u-s*v,.177,z+s*u+c*v];
  const v = -.16*side, count = Math.floor(w/1.6), step = (w-.24)/count;
  for (let i=0;i<count;i++) {
    const u = step*(i+.5-count/2);
    for (const d of [-1,1]) {
      const l = u-step/2+.009, r = u+step/2-.009, t = v+.194*d;
      b.quad('bronze',p(l,t+.017),p(r,t+.017),p(r,t-.017),p(l,t-.017));
      if (i%3!==1) continue;
      for (let k=0;k<3;k++) {
        const a = u+d*.018, end = u+d*(.38-.04*k), h = v-.145+.088*k;
        const leaf = [p(a,h+.064),p(end,h+.138),p(end,h+.074),p(a,h)];
        if (d<0) leaf.reverse();
        b.quad(['teal','stoneRose','ivory'][k],...leaf);
      }
    }
  }
}

// Centres from the six plane trees already planted in cells/west.js.
// Segmented cast-iron collars with radial slots, all in one paving plane.
function grille(b,x,z) {
  const p = (i,r) => [x+r*Math.cos(i*Math.PI/10),.177,z+r*Math.sin(i*Math.PI/10)];
  for (let i=0;i<20;i++) {
    // End each spoke on the chord of the ring rather than inside its face.
    const cut = r => {
      const a = p(i,r), t = p(i+1,r);
      return [a[0]*.37+t[0]*.63,.177,a[2]*.37+t[2]*.63];
    };
    b.quad('iron',p(i,.22),p(i,.17),p(i+1,.17),p(i+1,.22));
    b.quad('metal',p(i,.368),p(i,.22),cut(.22),cut(.368));
    b.quad('iron',p(i,.414),p(i,.368),p(i+1,.368),p(i+1,.414));
  }
}

export function detail(b,q) {
  for (const edge of offices) office(b,edge);
  for (const walk of walks) if (walk.x>q.a[0] && walk.x<q.b[0]) inlay(b,walk);
  for (const [x,z] of [[-463,-96.71],[-449,-97.12],[-415,-97.85],
    [-370,-99.31],[-328,-100.84],[-309,-101.29]]) grille(b,x,z);
}
