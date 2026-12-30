import { beam } from '../architecture.js';
import { tau } from '../plaza.js';

const sides=[-1,1];
const { sin, cos, abs, round }=Math;
const bays = w => Math.max(2,round(w/1.82))/8;
export const soffit = id => id==='pasargad' ? 13 : id==='modern' ? 8 : id==='royal' ? 5.3 : 6.35;

function slab(p,key,x,y,z,w,h,d) {
  p.box(key,x,y,z,w,h,d);
  p.floor(key,x,z,w,d,y);
}
function skin(p,key,w,d,y,h,rows,front=true) {
  if (front) p.wall(key,[-w,d],[w,d],y,h,bays(2*w),rows/4);
  p.wall(key,[w,-d],[-w,-d],y,h,bays(2*w),rows/4);
  for (const s of sides) p.wall(key,[s*w,s*d],[s*w,-s*d],y,h,bays(2*d),rows/4);
}
function penthouse(p,w,d,h) {
  p.box('stone',0,h,-d*0.24,w*0.78,1.51,d*0.85);
  p.box('nickel',0,h+1.5,-d*0.24,w*0.82,0.17,d*0.89);
  for (const s of sides) p.box('iron',s*w*0.58,h,0,1.3,1.2,3.8);
}

// Projected curving front, with continuous window UVs around the curve.
function bow(p,w,d,lo,hi,rise,rows,glass) {
  const N=16, n=bays(w*2);
  const at=t=>[w*t,d+rise*(1-t*t)];
  for (let i=0;i<N;i++) {
    const a=at(2*i/N-1), b=at(2*(i+1)/N-1);
    p.quad(glass,[a[0],lo,a[1]],[b[0],lo,b[1]],[b[0],hi,b[1]],[a[0],hi,a[1]],n/N,rows/4,i*n/N);
    p.box('nickel',a[0],lo,a[1],0.105,hi-lo,0.16);
    for (let j=0;j<=rows;j++) {
      const y=lo+(hi-lo)*j/rows;
      const end=j===rows || !j;
      beam(p,end ? 'chalk' : 'silver',[a[0],y,a[1]],[b[0],y,b[1]],end ? 1.15 : 0.4,end ? 0.52 : 0.16);
      if (j%2) p.wall('frost',[a[0],a[1]+0.24],[b[0],b[1]+0.24],y-0.045,0.09);
    }
    for (const y of [lo,hi])
      p.quad('iron',[a[0],y,d-0.15],[b[0],y,d-0.15],[b[0],y,b[1]],[a[0],y,a[1]]);
  }
}

// A cast stone surround; unlike a flat decal the reveals catch sunlight.
function vault(p,x,y,z,r,rise,width,tone,pointed) {
  const point=(i,a,b)=>{
    const t=i*Math.PI/16-Math.PI/2;
    return [x+(r+a)*sin(t),y+(rise+a)*cos(t)*(pointed ? 1-0.25*abs(sin(t)) : 1),z+b];
  };
  for (let i=0;i<16;i++) {
    p.quad(tone,point(i,0,0),point(i+1,0,0),point(i+1,width,0),point(i,width,0));
    p.quad('sandstone',point(i,0,-0.28),point(i+1,0,-0.28),point(i+1,0,0),point(i,0,0));
    p.quad('pearl',point(i,width,0),point(i+1,width,0),point(i+1,width+0.052,0),point(i,width+0.052,0));
  }
}

function retail(p) {
  const {w,d,h,id}=p.b, y=soffit(id), rise=h-y, rows=Math.max(1,round(rise/4.2));
  const royal=id==='royal', modern=id==='modern', books=id==='farhangan';
  const dark=id==='sam' || id==='utopia' || id==='dastan';
  const trim=dark ? 'carbon' : books ? 'coffee' : 'chalk';
  const glass=({sam:'smoked',melal:'bottle',fereshteh:'bronze',utopia:'blue',royal:'bottle',
    namad:'smoked',ariana:'ice',dastan:'bottle',farhangan:'bronze'})[id] || 'blue';
  skin(p,glass,w-0.28,d-0.26,y,rise,rows,!modern);
  slab(p,trim,0,h-0.28,0,2*w,0.54,2*d);
  penthouse(p,w,d,h+0.26);
  for (const s of sides) {
    p.box(trim,s*(w-0.5),y,d-0.29,1.04,rise,1.1);
    p.box(trim,s*(w-0.75),y,-d+0.52,1.48,rise,1.08);
    p.box('pearl',s*(w-0.69),y,d+0.29,0.1,rise,0.08);
  }
  for (let i=1;i<rows;i++) for (const s of sides)
    p.box(trim,s*(w-0.2),y+rise*i/rows,0,0.39,0.23,d*2-0.59);

  if (id==='sam') {
    // Three recessed glazed bands. Uneven blade depth changes the silhouette
    // and gives the bronze veil a ripple seen obliquely from Fayyazi.
    for (let i=-27;i<=27;i++) {
      const x=i*(w-0.95)/27;
      const wave=0.46+0.43*cos(i*0.37);
      const base=y+0.7+6.6*Math.exp(-x*x/27);
      p.box(i%3 ? 'brass' : 'champagne',x,base,d-0.09+wave*0.47,0.13,h-base,0.56+wave);
      if (i%3===0) p.box('amber',x,base,d+0.21+wave,0.083,(h-base)*0.71,0.074);
    }
    for (let i=1;i<=3;i++) p.box('carbon',0,y+i*rise/3-0.57,d+0.46,w*2,0.57,1.5);
    p.box('coffee',0,h,d-2.5,w*1.6,2.1,4.2);
    p.box('amber',0,h+2.09,d-0.3,w*1.62,0.14,0.24);
    p.plaque(0,0,y+1.28,d+1.52,4.85,4.85);
  } else if (id==='melal') {
    // A folded ribbon wraps the shops. It lifts clear of the central portal.
    for (const s of sides) {
      for (let i=0;i<12;i++) {
        const point=(j,m,t) => {
          const x=5.1+j*(w-5.3)/12;
          return [s*x,y+4.8+3.1*cos(j*0.39)+m*(3.25+0.7*sin(j*0.48)),
            d+1.55+0.47*sin(j*0.76)+t];
        };
        for (const level of [0,2.15]) {
          p.quad('porcelain',point(i,level,0),point(i+1,level,0),point(i+1,level+0.83,0),point(i,level+0.83,0));
          beam(p,'champagne',point(i,level,0),point(i+1,level,0),0.4,0.24);
          beam(p,'pearl',point(i,level,-0.02),point(i+1,level,-0.02),0.44,0.083);
          beam(p,'brass',point(i,level+0.83,0),point(i+1,level+0.83,0),0.26,0.16);
        }
        p.box('silver',point(i,0,0)[0],y,d+0.07,0.17,rise,0.7);
      }
      p.box('chalk',s*5.12,y,d+0.73,0.93,rise,2.26);
      p.box('amber',s*4.76,y,d+1.91,0.12,rise,0.08);
    }
    slab(p,'chalk',0,h-0.9,d+0.74,11.38,1.43,2.41);
    for (let i=-3;i<=3;i++) p.box('champagne',i*1.12,y+2,d+0.68,0.12,rise-3,1.45);
  } else if (modern) {
    bow(p,w-0.32,d-0.26,y,h,4.3,rows,'ice');
    for (const s of sides) for (let j=0;j<3;j++)
      p.box(j===1 ? 'petrol' : 'chalk',s*(w-0.65-j*0.86),y,d+0.4+j*0.32,0.53,rise+0.7,1.78);
  } else if (id==='utopia') {
    const step=w/4;
    for (let row=0;row<3;row++) for (let col=0;col<8;col++) {
      const a=-w+col*step, r=rise/3;
      const lo=y+row*r, hi=lo+r;
      for (const i of [0,1]) beam(p,(col+row+i)%3 ? 'porcelain' : 'champagne',
        [a,i ? lo : hi,d+0.5],[a+step,i ? hi : lo,d+0.5],0.48,0.57);
      p.box('frost',a+step/2,lo+r/2-0.1,d+0.84,0.3,0.2,0.12);
    }
    slab(p,'carbon',0,h,d-1.6,w*1.45,0.7,4.3);
  } else if (royal || id==='fereshteh') {
    const count=royal ? 7 : 5, pitch=2*w/count;
    const end=royal ? y+0.8 : h-3.85;
    for (let j=0;j<count;j++) {
      const x=-w+pitch*(j+0.5);
      vault(p,x,end,d+0.65,pitch/2-0.52,royal ? 2.43 : 2.8,0.42,royal ? 'tile' : 'limestone',royal);
      p.box('limestone',x-pitch/2,y,d+0.18,0.69,end-y+0.14,0.99);
      if (!royal) {
        p.box('chalk',x,y+4,d+0.5,pitch-0.5,0.36,1.45);
        for (let k=-4;k<=4;k++) p.box('iron',x+0.71*k,y+4.36,d+1.1,0.08,1.18,0.08);
        p.box('brass',x,y+5.52,d+1.1,pitch-0.6,0.1,0.12);
      }
    }
    if (royal) {
      p.box('petrol',0,h,d-0.15,w*2,0.38,1.21);
      vault(p,0,h-1.4,d+1.04,4.46,3.1,0.64,'tile',true);
      p.plaque('hes',-w*0.61,y+0.5,d+0.8,5.25);
    }
  } else if (books || id==='maryam' || id==='namad') {
    const n=books ? 15 : id==='maryam' ? 12 : 22;
    for (let i=0;i<=n;i++) {
      const x=(i/n-0.5)*(2*w-1);
      const tone=books ? ['clay','moss','brass','silver','indigo'][i%5] : i%2 ? 'brass' : trim;
      const height=rise+(books ? 0.82*cos(i*1.9) : 0.25);
      p.box(tone,x,y,d+0.09,books ? 0.53 : 0.39,height,0.96);
      p.box('pearl',x,y+height-0.6,d+0.596,books ? 0.42 : 0.12,0.14,0.066);
    }
    for (let i=1;i<rows;i++) {
      p.box(trim,0,y+rise*i/rows,d+0.32,w*2,0.41,1.25);
      p.box('pearl',0,y+rise*i/rows,d+0.96,w*2,0.076,0.055);
    }
    if (id==='maryam') for (let j=0;j<3;j++)
      slab(p,'limestone',0,h+j*0.65,d-1.9,16-4*j,0.65,4.7);
  } else {
    const red=id==='dastan';
    p.box(red ? 'clay' : 'porcelain',-w*0.22,y,d+0.1,w*1.43,rise,0.59);
    for (let j=0;j<(red ? 19 : 6);j++)
      p.box(red ? 'coffee' : 'nickel',-w*0.24,y+0.05+j*rise/(red ? 19 : 6),d+0.4,w*1.41,0.046,0.12);
    p.plaque(red ? 4 : 7,-w*0.36,y+0.24,d+0.54,rise-0.6,rise-0.6);
  }
}

function residential(p) {
  const {w,d,h,id}=p.b, base=soffit(id);
  const twin=id==='west' || id==='east', classical=id==='chenaran', afra=id==='afra';
  const finish=afra ? 'ink' : classical ? 'limestone' : 'chalk';
  const stories=round((h-base-1.5)/3.7), dy=(h-base-1.5)/stories;
  const width=w-1.2, depth=d-1.75;
  skin(p,afra ? 'bottle' : classical ? 'bronze' : twin ? 'blue' : 'smoked',
    width,depth,base,h-base-1.5,stories,id!=='parsa');
  if (id==='parsa') bow(p,width,depth,base,h-1.5,1.94,stories,'bottle');
  for (const s of sides) {
    p.box(finish,s*width,base,-depth+0.81,1.61,h-base,2.91);
    p.box(finish,s*width,base,depth-0.71,1.67,h-base,3.12);
    p.box('amber',s*width,base,depth+0.88,0.16,h-base,0.11);
    if (twin) {
      p.box('sandstone',s*(width-1.01),base,depth+0.52,1.61,h-base+3,1.55);
      p.box('frost',s*(width-1.01),base,depth+1.34,0.14,h-base+2.85,0.12);
    }
    if (classical || id==='hermes') {
      const n=classical ? 6 : 3;
      for (let j=0;j<n;j++) {
        const x=s*width*(j+0.48)/n;
        p.box(finish,x,base,depth+0.51,0.84,h-base,1.14);
        if (classical) {
          p.box('chalk',x,base,depth+1.15,0.58,h-base,0.42);
          p.box('sandstone',x,h-2.5,depth+1.1,1.53,1.52,0.93);
        }
      }
    }
  }
  for (let j=0;j<stories;j++) {
    const y=base+dy*j;
    const alt=j%2 ? 1 : -1;
    for (const s of sides) {
      const edge=classical || j%3!==2 ? finish : 'stone';
      p.box(edge,s*width,y,0,1.65,0.41,depth*2);
      if (id==='parsa') continue;
      const run=width*(twin ? 1.56 : 1.97);
      const x=(id==='hermes' || afra) ? alt*0.66 : 0;
      const length=id==='hermes' ? 2.76+alt*0.47 : twin ? 1.75 : 2.45;
      const z=s*(depth+length-0.33);
      slab(p,finish,x,y,s*(depth+length*0.5-0.36),run,0.38,length);
      p.wall('clear',[x-run/2,z],[x+run/2,z],y+0.38,1.07);
      p.box(classical ? 'brass' : 'nickel',x,y+1.4,z,run,0.095,0.13);
      if ((j+1)%3===0) p.wall('pearl',[x-run/2,z+s*0.056],[x+run/2,z+s*0.056],y+0.13,0.105);
      if (s>0 && !twin) {
        const bx=alt*width*0.45;
        p.box('stone',bx,y+0.37,z-0.32,width*0.55,0.58,0.79);
        p.box(j%3 ? 'laurel' : 'moss',bx,y+0.91,z-0.29,width*0.55+0.14,0.49,0.77);
      }
    }
  }
  if (afra) for (const s of sides) for (let i=0;i<3;i++) {
    const x=s*(width-0.64-i*0.92);
    beam(p,i===1 ? 'amber' : 'champagne',[x,base,d+0.95],[x*0.4,h,d+1.5],0.37,0.46);
  }
  if (classical) {
    for (let i=-2;i<=2;i++) vault(p,i*15.3,h-7.3,d+0.75,6.35,5.8,0.93,'chalk',false);
    p.box('coffee',0,h,d*0.55,23,1.96,9);
    slab(p,'limestone',0,h+1.96,d*0.55,25,0.71,10);
  }
  slab(p,finish,0,h-1.59,0,2*w,1.59,2*d);
  p.box('pearl',0,h-1.06,d+0.1,2*w,0.21,0.23);
  if (twin) {
    for (let j=0;j<3;j++)
      slab(p,j===1 ? 'indigo' : 'chalk',0,h+j*0.68-1,0,1.7*w-3*j,0.61,d*1.74);
    p.box('redLED',0,h+1.11,0,0.23,0.32,0.23);
  } else penthouse(p,w,d,h);
}

function queen(p) {
  const {w,d,h}=p.b;
  for (const [y,high,inset,rows] of [[6.35,19,0.25,3],[19,82,1.37,16],[82,h,2.37,3]]) {
    const a=w-inset, b=d-inset;
    skin(p,'smoked',a,b,y,high-y,rows,false);
    bow(p,a,b,y,high,1.54,rows,'blue');
    for (const s of sides) {
      p.box('chalk',s*a,y,0,0.63,high-y,4.9);
      p.box('brass',s*(a-0.92),y,b+0.63,0.98,high-y,2.23);
      p.box('pearl',s*(a-0.92),y,b+1.78,0.19,high-y,0.15);
    }
    slab(p,'limestone',0,high-0.36,0,a*2+1.28,0.74,b*2+1.74);
  }
  for (let i=-5;i<=5;i++) {
    const x=i*1.42, rise=2.8+3*abs(sin(0.61*i));
    p.box('brass',x,h-4,d-1,0.48,rise+4,0.91);
    p.box('amber',x,h+rise,d-1,0.45,0.34,0.78);
  }
}

// Preview of the Pasargad project. A continuous waist, broadening crown and
// two travelling groups of fins are lofted, rather than stacking box floors.
function pasargad(p) {
  const {w,d,h}=p.b, n=32, floors=38;
  const point=(i,j,pad=0)=>{
    const t=j/floors, a=i*tau/n+0.57*t;
    const k=1-0.22*sin(t*Math.PI)-0.07*t;
    return [(w*k+pad)*cos(a)+2.5*sin(t*tau),13+t*(h-13)-Math.max(0,j-floors+3)*1.99*(1+sin(a)),
      (d*k+pad)*sin(a)-1.9*sin(t*tau)];
  };
  for (let i=0;i<n;i++) {
    for (let j=0;j<floors;j++) {
      p.quad('ice',point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),0.25,0.25,(i%4)/4);
      const a=point(i,j,0.42), b=point(i+1,j,0.42);
      const deep=j%6===0 || j<4;
      beam(p,deep ? 'chalk' : 'silver',a,b,deep ? 1.55 : 0.93,deep ? 0.67 : 0.28);
      if (j%6===0) beam(p,'pearl',point(i,j,1.22),point(i+1,j,1.22),0.16,0.21);
    }
    if (i%16<5 || i%16>13) for (let j=0;j<floors;j+=2) {
      const rib=q=>point(i+2.6*sin(q/floors*tau),q,1.5);
      beam(p,i%4===0 ? 'pearl' : 'porcelain',rib(j),rib(j+2),i%4===0 ? 0.66 : 1.43,0.97);
    }
    beam(p,'frost',point(i,floors,0.61),point(i+1,floors,0.61),1.22,0.74);
    p.quad('nickel',point(i,floors),point(i+1,floors),[0,h-7,0],[0,h-7,0]);
  }
}

export function skyline(p) {
  const {w,d,id,use}=p.b, y=soffit(id);
  slab(p,use==='tower' ? 'limestone' : 'iron',0,y-0.32,0,w*2,0.34,d*2);
  if (id==='pasargad') pasargad(p);
  else if (id==='queen') queen(p);
  else if (use==='tower') residential(p);
  else retail(p);
  if (use==='tower') {
    skin(p,'smoked',w,d,-10,y+9.68,3);
    // Separate door lights from the foundation; the uphill and downhill
    // entrances can differ by more than the height of a storey.
    for (const s of sides) {
      const count=Math.ceil(w/4.7);
      for (let j=0;j<count;j++) {
        const x=s*(3.7+(w-4.3)*j/Math.max(1,count-1));
        p.box(id==='afra' ? 'ink' : 'limestone',x,-9,d-0.34,0.84,y+9,1.32);
        p.box('pearl',x,-9,d+0.35,0.093,y+8.7,0.082);
      }
    }
    p.box('ink',0,-9,d+0.08,6.55,y+8.25,0.19);
    for (let j=-2;j<=2;j++) {
      p.box('brass',j*1.3,-9,d+0.28,0.15,y+8.36,0.13);
      if (abs(j)===1) p.box('pearl',j*0.44,p.base(0,d)+1,d+0.33,0.07,1.34,0.13);
    }
  } else {
    for (const s of sides) p.wall('stone',[s*w,d],[s*w,-d],-5,y+4.73);
    p.wall('iron',[w,-d],[-w,-d],-5,y+4.73);
  }
}
