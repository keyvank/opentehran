import { beam } from '../architecture.js';
import { world } from './venues.js';

// Draw many differently oriented windows in one world-space batch.
// +u follows the facade, +v points out to the pavement, y is above grade.
export function joinery(b, q) {
  const p = (u, y, v) => [q.x + u * q.c - v * q.s, y, q.z + u * q.s + v * q.c];
  const panel = (key, u, y, v, w, h, repeat = 0) => {
    const l = u - w / 2, r = u + w / 2;
    b.quad(key,p(l,y,v),p(r,y,v),p(r,y+h,v),p(l,y+h,v),repeat ? w/repeat : 1,repeat ? h/repeat : 1);
  };
  const slab = (key,u,y,v,w,d,repeat = 0) => {
    const l = u - w/2, r = u + w/2, a = v - d/2, t = v + d/2;
    b.quad(key,p(l,y,t),p(r,y,t),p(r,y,a),p(l,y,a),repeat ? w/repeat : 1,repeat ? d/repeat : 1);
  };
  const box = (key,u,y,v,w,h,d) => {
    const l = u - w/2, r = u + w/2, a = v - d/2, t = v + d/2;
    slab(key,u,y+h,v,w,d);
    panel(key,u,y,t,w,h);
    panel(key,u,y,a,-w,h);
    for (const x of [l,r]) b.quad(key,p(x,y,a),p(x,y,t),p(x,y+h,t),p(x,y+h,a));
  };
  const sign = (u,y,v,w,h,fa,en,kind = 'shop') => {
    const l = u - w/2, r = u + w/2;
    b.signs.push({ text:[en,fa,kind], corners:[p(l,y,v),p(r,y,v),p(r,y+h,v),p(l,y+h,v)] });
  };
  const bar = (key, a, end, size) => beam(b,key,p(...a),p(...end),size);
  return { b, q, p, panel, slab, box, sign, bar };
}

const bindings = ['cherry','cobalt','ivory','teal','lemon','plum','brick','slate','jade'];
export function shelves({ panel, box, q }, x, y, v, w, rows = 3) {
  const n = Math.min(20,Math.floor(w / .105));
  for (let j = 0; j < rows; j++) {
    const h = y + j * .385;
    box('umber',x,h,v,w,.05,.22);
    for (let i = 0; i < n; i++) {
      const a = x + w*((i + .5)/n - .5);
      const k = Math.abs(Math.round(q.x) + 7*i + j*13);
      const title = bindings[k % bindings.length];
      const width = w/n - .012, height = .22 + (k % 5)*.021;
      panel(title,a,h+.05,v+.09,width,height);
      if (i % 3 === 0) panel('ivory',a,h+.11,v+.096,width*.76,.019);
    }
  }
}

function poster({ panel, b, p }, x, y, z, w, h, i) {
  panel('ivory',x,y,z,w,h);
  panel(i % 2 ? 'slate' : 'teal',x,y+.05,z+.01,w-.1,h-.1);
  const pt = (a,b) => p(x+a*w,y+b*h,z+.022);
  b.quad('stoneRose',pt(-.37,.21),pt(.38,.21),pt(.38,.32),pt(-.37,.63));
  b.quad('cherry',pt(-.3,.24),pt(.26,.26),pt(.31,.86),pt(.12,.87));
  for (let j=0;j<3;j++) panel('ivory',x,y+.1+j*.05,z+.03,w*(.48-j*.07),.022);
}

function coffee({ b, box, p, q }, x,y,z, w, style) {
  box('earth',x,y,z,w,.09,.26);
  if (style === 'tea' || style === 'roaster') {
    const [a,t] = world(q,x,z);
    b.lathe('bronze',a,t,y+.09,[[.17,0],[.09,.12],[.2,.19],[.24,.47],[.16,.54],[.19,.6],[.05,.64]],10);
    b.rod('bronze',p(x,y+.35,z+.1),p(x+.29,y+.32,z+.14),.045,.025,5);
    box('umber',x+.27,y+.23,z+.14,.042,.1,.047);
  } else {
    box('steel',x,y+.09,z,.74,.36,.25);
    box('iron',x,y+.12,z+.14,.61,.18,.04);
    box('cherry',x,y+.34,z+.132,.76,.092,.063);
    for (const d of [-.21,0,.21]) box('goldLight',x+d,y+.36,z+.17,.05,.034,.01);
  }
  for (const side of [-1,1]) {
    const u = x + side*.42*w;
    box('ivory',u,y+.09,z,.22,.022,.17);
    box('ivory',u,y+.11,z,.13,.12,.13);
    box('ivory',u+.075,y+.14,z,.055,.058,.066);
  }
}

function counter({ b, q, box, panel }, x,y,z,w,style) {
  box('steel',x,y,z,w,.09,.3);
  for (let j = 0; j < 2; j++) {
    const h = y + .11 + j * .44;
    if (j) box('bronze',x,h-.04,z,w,.04,.3);
    const count = Math.min(7,Math.floor(w / .37));
    for (let i=0;i<count;i++) {
      const u = x + ((i+.5)/count-.5)*w;
      const [a,t] = world(q,u,z);
      if (style === 'pastry') {
        const colour = (i+j)%3 ? 'stoneRose' : 'umber';
        box(colour,u,h,z,.29,.12,.21);
        box('ivory',u,h+.05,z,.3,.03,.22);
        box('ivory',u,h+.12,z,.3,.044,.22);
        box(i%2 ? 'cherry':'lemon',u,h+.169,z,.057,.043,.052);
      } else if (style === 'grill' || style === 'hall') {
        b.disc('bronze',a,t,h,.18,.14,.045,7);
        box('ivory',u,h+.04,z,.2,.08,.17);
        box('orange',u-.047,h+.12,z,.18,.068,.14);
        box('cherry',u+.087,h+.124,z,.058,.062,.07);
      } else if (style === 'produce') {
        for (let k=0;k<3;k++) {
          box(['leaf','orange','red'][(i+j)%3],u+(k-1)*.117,h,z,.107,.116,.12);
        }
        panel('earth',u,h,z+.095,w/count-.01,.047);
      } else {
        box('stoneRose',u,h,z,.32,.15,.21);
        if (style !== 'bread') panel('leaf',u,h+.06,z+.112,.33,.041);
        else for (const offset of [-.11,-.04,.04,.11]) panel('earth',u+offset,h,z+.112,.015,.15);
      }
    }
  }
}

// Recessed stock sits in front of a dark reveal, with a transparent
// outer pane on the street side. No individual meshes per book or plate.
export function stock(f, x, y, z, width) {
  const { q: { style }, panel, box } = f;
  const w = Math.min(width, 3.2);
  if (style === 'books' || style === 'children') {
    shelves(f,x,y,z,w,style === 'books' ? 4 : 2);
    if (style === 'children') for (const i of [-1,0,1])
      poster(f,x+i*w*.29,y+.84,z+.08,w*.24,.71,i);
  } else if (style === 'gallery' || style === 'playhouse') {
    for (const i of [-1,1]) poster(f,x+i*w*.23,y+.18,z,w*.42,1.36,i+1+(i>0));
    if (style === 'gallery') coffee(f,x,y-.09,z+.09,w,'coffee');
  } else if (style === 'leather') {
    for (let j=0;j<3;j++) {
      const h=y+j*.46;
      box('bronze',x,h,z,w,.05,.25);
      for (const i of [-1,0,1]) {
        const u=x+i*w*.3, finish=['umber','earth','slate'][i+1];
        box('ivory',u,h+.05,z,.42,.04,.15);
        box(finish,u,h+.09,z,.4,.09,.14);
        box(finish,u-.074,h+.18,z,.221,.115,.145);
        panel('bronze',u-.066,h+.21,z+.076,.084,.025);
      }
    }
  } else if (style === 'ceramics' || style === 'textile') {
    for (const j of [0,1]) {
      box('earth',x,y+j*.68,z,w,.048,.29);
      for (let i=0;i<5;i++) {
        const [u,v] = world(f.q,x+(i-2)*w*.19,z);
        const profile = style === 'ceramics'
          ? [[.095,0],[.15,.22],[.06,.37],[.08,.46]] : [[.125,0],[.125,.57]];
        f.b.lathe(bindings[2*j+i],u,v,y+j*.68+.05,profile,7);
      }
    }
  } else if (style === 'hotel') {
    panel('porcelain',x,y,z,w,1.55,1.8);
    for (let k=-2;k<=2;k++) box('bronze',x+w*k*.16,y,z+.03,.045,1.55,.089);
    panel('goldLight',x,y+.74,z+.084,w*.87,.036);
  } else if (['coffee','tea','roaster'].includes(style)) {
    coffee(f,x,y+.23,z,w,style);
    for (let i=-3;i<=3;i++)
      panel(bindings[i+4],x+i*w*.128,y+1.15,z,w*.079,.25+.04*(i&1));
    box('earth',x,y+1.1,z,w,.05,.19);
  } else counter(f,x,y+.21,z,w,style);
}
