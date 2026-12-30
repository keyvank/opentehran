// The two little grounds between the north and south groups in Phase 1.
import { rect } from './ekbatan-plan.js';
import { white, concrete, dark, iron, glow, form, shutter, pane } from './ekbatan-kit.js';

function tribune(b, f, home, color, detail) {
  const {w,d,rows} = f;
  b.use(f);
  const base = home + 2.26, top = base + rows * 0.465;
  const at = i => d * (0.5 - i / rows);
  if (!detail) {
    b.wall(concrete,0,home-5,-d/2,w,top-home+5.9,form,-1);
    b.wall(concrete,0,home-5,d/2,w,base-home+5,form);
    b.wall(color,0,top,-d/2+0.07,w,0.9);
    for (const s of [-1,1]) {
      const x = w*s/2;
      b.quad(concrete,[x,home-5,d/2],[x,home-5,-d/2],[x,top,-d/2],[x,base,d/2],form);
    }
    for (let j=0;j<rows;j++) {
      const a=at(j), h=base+j*0.465;
      b.floor(color,0,h,(a+at(j+1))/2,w,d/rows);
      b.wall(j%5 ? color : white,0,h,at(j+1),w,0.465);
    }
    if (f.roof) {
      b.box(silver,0,top+6.1,1.5,w+2,0.64,d+4,undefined,true);
      b.box(color,0,top+5.6,d/2+3.45,w+2,0.82,0.21);
      b.box(iron,0,top+0.5,-d/2+1.6,26,3.8,4,form);
      b.wall(white,0,top+1.05,-d/2+3.63,25,2.77,pane);
      for (let i=-3;i<=3;i++) {
        const x=i*(w-2)/6;
        b.box(iron,x,top-0.1,-d/2+0.36,0.68,6.41,0.72);
        b.beam(iron,[x,top+4,-d/2+0.36],[x,top+6.15,d/2+3],0.27);
        b.box(white,x,top+5.8,d/2,4.33,0.31,0.52,glow);
      }
    }
    return;
  }
  const lanes = Math.max(1,Math.round(w/10));
  for (let j=0;j<rows;j++) {
    const z=at(j), h=base+j*0.465;
    for (let i=0;i<lanes;i++) {
      const u=w*((i+0.5)/lanes-0.5);
      b.floor(concrete,u-w/(2*lanes)+0.55,h+0.014,z-d/(2*rows),1.1,d/rows);
      b.wall(j%6===0 ? white : color,u+0.5,h,z-0.097,w/lanes-1.6,0.25,shutter);
    }
  }
}
const silver = 0xbfc6bf;

function marks(b, { w,d }) {
  // Subdivide the painted markings, keeping them close to the draped turf.
  const p = (x,z) => [x,b.y(x,z)+0.16,z];
  function line(a,t,x,z,r=0.075) {
    const n=Math.ceil(Math.hypot(x-a,z-t)/1.8);
    const h=Math.atan2(z-t,x-a), s=Math.sin(h)*r, c=Math.cos(h)*r;
    const l=(i,k)=>p(a+(x-a)*i/n+s*k,t+(z-t)*i/n-c*k);
    for(let i=0;i<n;i++) b.quad(white,l(i,1),l(i+1,1),l(i+1,-1),l(i,-1));
  }
  const arc=(angle,r,z0=0)=>[r*Math.sin(angle),r*Math.cos(angle)+z0];
  line(-w/2,0,w/2,0);
  for(let i=0;i<40;i++) line(...arc(Math.PI*i/20,9.15),...arc(Math.PI*(i+1)/20,9.15));
  for(const s of [-1,1]) {
    const z=s*d/2;
    line(-w/2,z,w/2,z);
    line(s*w/2,-d/2,s*w/2,d/2);
    for(const [a,t] of [[20.16,16.5],[9.16,5.5]]) {
      line(-a,z-s*t,a,z-s*t);
      for(const r of [-a,a]) line(r,z,r,z-s*t);
    }
    const spot=z-s*11;
    line(-0.15,spot,0.15,spot,0.15);
    for(let i=-6;i<6;i++) line(...arc(i*0.15,-s*9.15,spot),...arc((i+1)*0.15,-s*9.15,spot));
  }
}

export function grounds(b, q, detail) {
  const pas = q.name==='PAS', color = pas ? 0x208057 : 0xe7a834;
  const frame = rect(q.x,q.z,q.w,q.d);
  b.use(frame);
  const base=b.y();
  for(const f of q.walls) tribune(b,f,base,color,detail);
  b.use(frame);
  if (detail) {
    marks(b,q);
    for (const s of [-1,1]) {
      const z=q.d/2*s, y=b.y(0,z);
      for (let i=-12;i<=12;i++) {
        const x=i*0.3;
        b.beam(0xe0ded8,[x,y+2.56,z],[x,y+0.12,z+s*1.93],0.018);
      }
      for (let i=1;i<=9;i++) {
        const t=i/10;
        b.box(0xe0ded8,0,y+2.56-2.44*t,z+s*1.93*t,7.23,0.016,0.018);
      }
    }
    return;
  }
  b.pad('grass',0,0,q.w+10,q.d+9,0.094,7);
  for(const s of [-1,1]) {
    const z=q.d*s/2,y=b.y(0,z);
    for(const x of [-3.66,3.66]) {
      b.box(white,x,y-0.25,z,0.13,2.82,0.13);
      b.beam(white,[x,y+2.54,z],[x,y+0.14,z+s*1.94],0.06);
    }
    b.box(white,0,y+2.54,z,7.45,0.13,0.13);
    for(const x of [-38,38]) {
      b.box(iron,x,base-4,z+s*3,0.65,33,0.65);
      b.box(dark,x,base+27,z+s*3,6.4,3.8,0.58);
      for(let j=0;j<3;j++) for(let i=0;i<6;i++)
        b.box(white,x+i-2.5,base+27.3+j*1.1,z+s*2.7,0.81,0.96,0.35,glow);
    }
  }
  const fa=pas?'ورزشگاه شهید دستگردی':'ورزشگاه راه آهن';
  const en=pas?'PAS   •   DASTGERDI':'RAH AHAN   •   EKBATAN';
  const bg=pas?'#205146':'#74492c';
  const z=pas?-87:65, s=pas?1:-1;
  b.box(iron,0,base+5,z,16.4,6.55,1.8);
  b.sign(0,base+6.1,z+s*0.93,15.92,4.28,fa,en,bg,s);
  b.sign(0,base+6.1,z-s*0.93,15.92,4.28,fa,en,bg,-s);
}
