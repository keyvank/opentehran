import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { Exhibit, both } from './bookgarden-print.js';

const { cos, sin } = Math;
const jackets = ['blue','coral','cream','aqua','plum','orange','pine','red','lime','violet'];

// Each side has a pleated wing, a contrasting reverse fold and a narrow neck.
function crane(b,x,y,z,r,a,ink,lining) {
  const p = (u,h,v=0) => [x+r*(u*cos(a)-v*sin(a)),y+r*h,z+r*(v*cos(a)+u*sin(a))];
  const base = p(0,-0.23), crest = p(0,0.44);
  const front=p(-0.46,0), tail=p(0.42,0), head=p(-0.88,1.24);
  b.tri(lining,head,p(-0.68,1.09),p(-1.06,0.88));
  for (const s of both) {
    const side = p(0,0.06,s*0.36), wing = p(0.45,1.13,s*1.72);
    b.quad(ink,p(-0.68,1.09),head,p(-0.38,0,s*0.16),base);
    b.tri(ink,tail,p(1.47,1.14),side);
    b.tri(lining,front,crest,side);
    b.tri(lining,crest,tail,side);
    b.tri(ink,front,side,wing);
    b.tri(lining,side,tail,wing);
    b.tri(ink,front,base,side);
    b.tri(ink,base,tail,side);
  }
}

export function cranes(b,root,m) {
  b.disc('peacock',0,0,-0.13,3.55,3.55,0.53,48);
  b.ring('led',0,0,0.416,3.43,3.43,0.05);
  b.ring('gold',0,0,0.415,3.25,3.25,0.13);
  // Cloth bindings, gilt ribs and exposed paper edges on the short sides.
  for (const [i,color] of ['red','aqua','navy'].entries()) {
    const y = 0.4+i*0.35, x = 0.2*sin(i*3.8), z = 0.1*i;
    b.box(color,x,y,z,4.8,0.34,2.85);
    b.box('cream',x,y+0.052,z-0.04,4.83,0.231,2.64);
    for (const s of both) for (const d of [1.75,1.91])
      b.box('gold',x+s*d,y,z+1.43,0.061,0.34,0.08);
  }
  b.plate('cranes',0,1.04,1.685,3.32,0.734);
  // Curled open folio with a red ribbon running down the gutter.
  for (const s of both) {
    const p = (i,h,z) => [s*i*0.405,1.69+h+0.32*sin(i*0.51)+0.06*i,z];
    for (let i=0;i<8;i++) {
      b.quad('page',p(i,0,1.47),p(i+1,0,1.47),p(i+1,0,-1.47),p(i,0,-1.47));
      b.quad('red',p(i,-0.24,1.49),p(i+1,-0.24,1.49),p(i+1,-0.24,-1.49),p(i,-0.24,-1.49));
      for (const z of [-1.47,1.47]) for (let j=0;j<4;j++) {
        const h=-j*0.06;
        b.quad(j===3?'red':j===1?'bone':'cream',p(i,h,z),p(i+1,h,z),p(i+1,h-0.06,z),p(i,h-0.06,z));
      }
      if (i===0 || i===7) continue;
      for (let j=0;j<9;j++) {
        const z=1.08-0.27*j;
        if (j%3 || i<5) b.quad(j?'peacock':'gold',p(i,0.01,z),p(i+1,0.01,z),
          p(i+1,0.01,z-0.05),p(i,0.01,z-0.05));
      }
    }
    b.quad('bone',p(8,0,1.47),p(8,0,-1.47),p(8,-0.24,-1.47),p(8,-0.24,1.47));
  }
  b.box('red',0,1.53,0.02,0.13,0.2,3);
  b.rod('gold',[0,1.64,0],[0,4.92,0],0.08,0.03);
  crane(b,0,4.48,0,2.05,-0.85,'coral','sun');
  // A helical, wire-supported mobile rises from the spine.
  const flock = new Exhibit();
  for (let i=0; i<17; i++) {
    const a=0.86*i, r=1.27+0.16*i, h=i<7 ? 2.44+0.114*i : 7.24+0.127*(i-7);
    const x=r*cos(a),z=r*sin(a);
    flock.rod('gold',[0,h-0.54,0],[x,h,z],0.012,0.009,4);
    crane(flock,x,h,z,0.25+(i%3)*0.07,a+1.57,jackets[i%10],'cream');
  }
  flock.rod('gold',[0,1.74,0],[0,7.85,0],0.033,0.018);
  const mobile = flock.group(m);
  root.add(mobile);
  return t => { mobile.rotation.y=0.16*t; return true; };
}

// Persian page order: the left leaf lifts and settles on the right, exposing
// the next caption and carrying the next picture on its reverse.
function storybook(b,root,m) {
  b.box('ink',0,-0.15,1.1,2.31,1.17,0.83);
  b.box('oak',0,0.33,1.1,2.38,0.67,0.92);
  b.plate('turn',0,0.7,1.61,2.24,0.56);
  const foot = b.pad(0,4.3,'coral');
  const board = new Exhibit(), spreads = new Exhibit(), turning = new Exhibit();
  board.box('red',0,-0.934,-0.165,2.98,1.868,0.091);
  board.box('bone',0,-0.9,-0.076,2.91,1.8,0.074);
  const book=board.group(m);
  book.position.set(0,1.83,1.08);
  book.rotation.x=-0.52;
  root.add(book);
  function leaf(batch,id,x1,x2,z=0) {
    batch.art(id,[x1,-0.89,z],[x2,-0.89,z],[x2,0.89,z],[x1,0.89,z]);
  }
  for (let i=0; i<8; i++) {
    const next=(i+1)%8;
    for (const page of [i,next]) {
      leaf(spreads,'leaf'+page,-1.43,-0.012);
      leaf(spreads,'jacket'+i,0.012,1.43);
    }
    leaf(turning,'leaf'+i,-1.43,-0.012,0.004);
    leaf(turning,'jacket'+next,-0.012,-1.43,-0.004);
  }
  const flat = spreads.group(m), folding = turning.group(m);
  folding.position.z=0.018;
  book.add(flat,folding);
  let page=0, start=-10, pressed=false;
  return (t,x,z) => {
    const down = foot(x,z);
    if (t-start>=1 && folding.visible && start>=0) page=(page+1)%8;
    if (down && t-start>=1 && (!pressed || t-start>4.5)) start=t;
    pressed=down;
    const f=t-start;
    folding.visible=f<1;
    flat.children[0].geometry.setDrawRange(page*24+(f<1?12:0),12);
    if (f<1) {
      folding.children[0].geometry.setDrawRange(page*12,12);
      folding.rotation.y=Math.PI*f*f*(3-2*f);
    }
    return down || f<1;
  };
}

function shelves(b) {
  b.box('jade',0,-0.19,-4.06,15.2,3.16,0.17);
  for (let i=0; i<9; i++) {
    const x=-7.55+i*1.888;
    b.box('page',x,-0.17,-3.77,0.088,3.14,0.62);
    if (i===8) break;
    for (let j=0;j<6;j++) {
      const y=0.33+j*0.506;
      b.box('page',x+0.94,y,-3.75,1.87,0.062,0.66);
      if (!j) b.box('jade',x+0.94,-0.21,-3.75,1.87,0.54,0.55);
      if (j===5) break;
      for (let k=0;k<12;k++) {
        const n=i*25+j*15+k, u=x+0.119+k*0.15;
        const h=0.353+0.062*sin(n*14), z=-3.54+0.026*sin(n*5);
        b.box(jackets[(n*3+j)%10],u,y+0.064,z-0.107,0.142,h,0.272);
        if (k%3) b.box(k%2?'cream':'gold',u,y+h-0.07,z+0.034,0.105,0.035,0.01);
      }
    }
  }
  for (const s of both) {
    for (const [i,u] of [3.36,5,6.78].entries()) {
      b.disc('ink',s*u,-1.32,-0.21,0.405,0.405,0.51,12);
      b.disc(['sun','aqua','coral'][i],s*u,-1.32,0.26,0.49,0.49,0.39,14);
      b.ring('cream',s*u,-1.32,0.655,0.428,0.428,0.014,14);
    }
    const x=s*4.86;
    b.box('jade',x,-0.25,1.16,3.92,0.91,1.29);
    for (let j=0;j<3;j++) {
      const y=0.66+j*0.302, z=1.89-j*0.437;
      b.box('cream',x,y-0.27,z-0.22,4.12,0.283,0.45);
      b.box('oak',x,y,z,4.15,0.085,0.067);
      for (let i=0;i<8;i++) {
        const u=x-1.955+i*0.5, h=0.482+0.052*sin(i*4+j);
        b.box('navy',u+0.21,y,z-0.235,0.445,h,0.297);
        b.art('jacket'+(i+3*j+s+1)%8,[u,y+0.018,z-0.035],[u+0.42,y+0.018,z-0.035],
          [u+0.42,y+h,z-0.08],[u,y+h,z-0.08]);
      }
    }
  }
}

export function books(b,root,m) {
  shelves(b);
  // Folded roof leaves, steel trusses, a coloured curtain of paper cranes.
  for (const s of both) for (const z of [-4,3.9]) {
    const x=s*8;
    b.rod('iron',[x,-0.25,z],[x,4.83,z],0.185);
    for (const k of both) b.rod('iron',[x,3.1,z],[x+1.12*k,4.94,z],0.067);
    b.disc('sun',x,z,-0.23,0.264,0.264,0.91,10);
  }
  for (let i=0;i<8;i++) {
    const x=-9.2+2.3*i, y=i%2 ? 5.57:4.89, h=10.46-y;
    b.quad(i%2?'jade':'mint',[x,y,4.63],[x+2.3,h,4.63],[x+2.3,h,-4.91],[x,y,-4.91]);
    for (const z of [-4.84,4.61]) {
      beam(b,'cream',[x,y,z],[x+2.3,h,z],0.16,0.22);
      beam(b,'led',[x,y-0.13,z],[x+2.3,h-0.13,z],0.14,0.045);
    }
    b.box('iron',x,y-0.16,-0.12,0.09,0.158,9.34);
    b.box('pearl',x,y-0.18,-0.12,0.07,0.031,6.49);
  }
  for (const z of [-4,3.9]) b.box('iron',0,4.69,z,16.33,0.21,0.21);
  b.plate('books',0,4.27,4.16,5.3,1.08);
  b.plate('story',0,3.51,-3.83,4.1,0.92);
  for (const s of both) {
    b.plate(s<0?'birds':'garden',s*5.12,3.45,-3.83,3.22,0.74);
    for (const x of [1.71,4.04,6.11]) b.box('iron',x*s,2.89,-3.956,0.043,1.83,0.043);
  }
  for (const s of both) for (let i=0;i<9;i++) {
    const x=s*(2.91+0.52*i), z=3.79-0.38*(i%3), y=2.66+0.38*(1+sin(i));
    b.rod('gold',[x,y,z],[x,4.8,3.9],0.009,0.008,3);
    for (let j=0;j<4;j++) crane(b,x,y+0.33*j,z+(3.9-z)*j/6,0.167,1.2*j+i,jackets[i],'page');
  }
  return storybook(b,root,m);
}
