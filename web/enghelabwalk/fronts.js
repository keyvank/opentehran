import { polygon } from '../scenery.js';
import { joinery, stock } from './craft.js';
import { world } from './venues.js';

const sides = [-1, 1];

// Cut a real opening rather than painting black rectangles on existing
// walls. The public room lies inside the retained packet perimeter.
function building(f) {
  const { b, q, p, box, slab, panel } = f;
  const { height, front, outline, half, depth } = q.room;
  const masonry = ['pastry','gallery'].includes(q.style) ? 'porcelain' : 'bond';
  const side = Math.sign(outline.reduce((a,[x,z],i) => {
    const [u,v] = outline[(i+1) % outline.length];
    return a + u*z - x*v;
  }, 0));
  polygon(b,'roof',outline,height,4);
  for (let i=0;i<outline.length;i++) {
    const a=outline[i], t=outline[(i+1)%outline.length];
    const length = Math.hypot(a[0]-t[0], a[1]-t[1]);
    if (length < .01) continue;
    b.wall('cladding',a,t,height,.32,length/3,.16);
    if (i !== front) {
      b.wall(masonry,a,t,-1,height+1,length/3,height/3);
      if (length > 8) {
        const c = (t[0]-a[0])/length, s = (t[1]-a[1])/length;
        // Packet outlines include both windings.
        const pt = u => [a[0]+u*c-.04*side*s,a[1]+u*s+.04*side*c];
        for (let y=4.5;y<height-1.6;y+=3.1)
          for (let u=1.5;u<length-2.6;u+=3.7) b.wall('glass',pt(u),pt(u+1.94),y,1.52);
      }
      continue;
    }
    b.wall(masonry,a,t,3.55,height-3.55,length/2.5,height/2.5);
    const along = ([x,z]) => (x-q.x)*q.c + (z-q.z)*q.s;
    const left=Math.min(along(a),along(t)), right=left+length;
    for (const [l,r] of [[left,-1.34],[1.34,right]]) {
      panel('cladding',(l+r)/2,-.55,0,r-l,4.11,2.4);
      if (r-l > 8) {
        const start = l < 0 ? l : q.w/2;
        const end = l < 0 ? -q.w/2 : r;
        for (let u=start+1.65;u<end-1.35;u+=3.3) {
          panel('laneShutter',u,.15,.035,3,2.93,2.6);
          box('slate',u,3.08,.12,3,.18,.27);
        }
      }
    }
    const bays=Math.max(2,Math.floor(length/3.3)), dx=length/bays;
    const floors=Math.max(1,Math.floor((height-3.5)/3)), dy=(height-3.5)/floors;
    for (let row=0; row<floors; row++) {
      const y=4.47+row*dy;
      for (let j=0;j<bays;j++) {
        const u=left+(j+.5)*dx;
        panel('slate',u,y,.065,dx*.79,dy*.58);
        panel('glass',u,y+.1,.085,dx*.72,dy*.53);
        panel('steel',u,y+.08,.106,.066,dy*.56);
        box('cladding',u,y-.16,.16,dx*.83,.14,.38);
        if (q.style === 'playhouse') box('cherry',u-dx*.46,y-.38,.14,.19,dy,.31);
        if ((row*3+j)%7===2) {
          box('ivory',u,y+.13,.34,.91,.52,.48);
          for (let k=0;k<4;k++) panel('metal',u,y+.2+k*.09,.59,.78,.032);
        }
      }
    }
    box('cladding',(left+right)/2,height-.15,.19,length,.24,.63);
  }
  slab('porcelain',0,.168,-depth/2,half*2,depth,1.2);
  slab('stucco',0,3.52,-depth/2,half*2,depth,2);
  panel(masonry,0,.05,-depth,half*2,3.52,2.4);
  for (const s of sides) {
    const x = half*s;
    b.wall(masonry,world(q,x,0),world(q,x,-depth),0,3.6,depth/2,1.8);
    b.wall('faience',world(q,x*.99,0),world(q,x*.99,-depth),.19,.95,depth/1.6,.6);
    box('bronze',1.31*s,.14,.04,.12,3.39,.42);
    for (let y=.63;y<2.5;y+=.53) {
      box('earth',s*(half-.24),y,-depth/2,.45,.065,depth-.8);
      for (let i=0;i<9;i++) {
        const z=-(.69+i*(depth-1.44)/8);
        const title=['teal','cherry','cobalt','ivory','stoneRose'][i%5];
        if (q.style === 'books') box(title,s*(half-.31),y+.066,z,.22,.33,.31);
        else if (['coffee','pastry','gallery'].includes(q.style)) {
          const [a,t]=world(q,s*(half-.28),z);
          b.disc(title,a,t,y+.066,.107,.107,.14,6);
        } else box(title,s*(half-.28),y+.066,z,.22,.18,.2);
      }
    }
    for (let i=1;i<=3;i++) {
      const z=-depth*i/4;
      b.rod('iron',p(s*1.12,3.52,z),p(s*1.12,3.02,z),.017,.017,4);
      const [a,t]=world(q,s*1.12,z);
      b.lathe(q.colour,a,t,2.82,[[.25,0],[.085,.21]],8);
      b.disc('goldLight',a,t,2.804,.225,.225,.026,8);
    }
  }
  box(q.colour,0,.15,-depth+.52,6,.86,.75);
  box('ivory',0,1.01,-depth+.52,6.12,.1,.84);
  panel('bronze',0,.83,-depth+.903,5.84,.045);
  if (q.style === 'playhouse') {
    for (const s of sides) for (let j=0;j<7;j++)
      box(j%2?'cherry':'red',s*(2.2+j*.145),1.1,-depth+.19,.16,2.43,.16+j%2*.22);
    f.sign(0,2.57,-depth+.29,4,.65,'گیشه هامون','BOX OFFICE','theater');
    stock(f,0,1.13,-depth+.24,3);
  } else {
    for (const s of sides) stock(f,s*1.46,1.2,-depth+.29,2.46);
  }
}

function awning({ q, panel, slab, box, b, p }) {
  const { colour, style, w } = q, half = w/2;
  if (style === 'hotel' || style === 'playhouse') {
    box(colour,0,2.87,.86,w+.06,.4,1.84);
    slab('ivory',0,2.86,.86,w,1.84);
    for (let i=-half+.25;i<half;i+=.4) panel('goldLight',i,3.04,1.795,.09,.09);
  } else if (['pastry','produce','sandwich','leather','gallery'].includes(style)) {
    const n = Math.ceil(w/.41), span = w/n;
    for (let i=0;i<n;i++) {
      const l=-half+i*span, r=l+span, cloth=i%2 ? 'ivory' : colour;
      b.quad(cloth,p(l,2.73,1.38),p(r,2.73,1.38),p(r,3.03,.22),p(l,3.03,.22));
      panel(cloth,l+span/2,2.56,1.38,span,.17);
    }
  } else {
    box(colour,0,2.86,.63,w,.13,1.26);
    slab('ivory',0,2.85,.63,w,1.24);
    panel('bronze',0,2.88,1.27,w,.038);
  }
}

export function shop(b, q) {
  const f=joinery(b,q), { panel, box, slab, sign }=f;
  if (q.room) building(f);
  if (q.kiosk) {
    box('earth',0,.025,-1.15,q.w,4.04,2.3);
    box(q.colour,0,4.06,-1.09,q.w+.2,.13,2.52);
  }
  const { w, colour, place: [en,fa,,,kind] }=q;
  const door = q.room ? 1.34 : Math.min(.95,w*.22);
  const pane = w/2 - door;
  if (!q.room) {
    panel('iron',0,.03,.19,w,3.34);
    panel('glass',0,.14,.286,door*2,2.63);
    for (const side of sides) {
      box('bronze',side*.12,1,.37,.056,.55,.09);
      box('steel',side*.038,.13,.32,.045,2.66,.08);
    }
  }
  for (const side of sides) {
    const x=side*(door+pane/2);
    panel('slate',x,.04,.216,pane,2.86);
    box(colour,x,.09,.352,pane,.43,.42);
    if (pane>1.1) stock(f,x,.55,.365,pane-.25);
    panel('clear',x,.53,.564,pane,2.13);
    box('goldLight',x,2.64,.42,pane*.91,.035,.15);
    for (const u of [side*door,side*(w/2-.055)])
      box('bronze',u,.045,.36,.106,2.81,.44);
    if (pane>3) box('iron',x,.55,.56,.052,2.11,.04);
  }
  box(colour,0,2.94,.27,w,.99,.51);
  sign(0,3.03,.542,Math.min(w-.2,8.5),.82,fa,en,kind);
  awning(f);
  slab('walk',0,.159,1.04,w,2.08,1.4);
  slab('pavers',0,.174,.67,door*2.08,1.34,.84);
  if (q.room) slab('lampPool',0,.19,1,6,6);
}
