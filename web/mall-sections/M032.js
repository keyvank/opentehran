export const section = {
  title: 'Opal entrance steps during Festipal', fa: 'پله‌های ورودی اپال در فستیپال',
  photos: [
    'https://upload.wikimedia.org/wikipedia/commons/3/31/Opal_Mall_outside.jpg', // LE.B.B, Wikimedia Commons M170317133, 4 September 2022
    'https://www.flytoday.ir/blog/wp-content/uploads/2023/07/opal2.jpg',
    'https://opalshoppingcenter.com/opal-storage/public/website/images/website-image-1782111686594.webp',
  ],
  observed: 'The steps wrap the street corner, with dark square planters, clusters of fan palms and two-height lamps. In September 2022 a golden light balloon, freestanding letters and orange balloon pennants filled this apron below the curved bands of light.',
  estimated: 'The uncovered stairs in opal2 guide the layout behind the temporary display. Riser count, letter shapes obscured by traffic, balloon support and lamp spacing are approximate. Only the lower entrance block is included.',
  camera: [-7.3, 3.35, 11.4], target: [.35, 4.22, 0],
};

export function draw(b, sign) {
  const {sin, cos, PI, hypot} = Math, dark = 'stone:#303237', rim = 'metal:#a7afad', post = 'metal:#424851';
  const cream = 'stone:#e6d9c2', light = 'glow:#fff3d4', gold = 'glow:#ffb229';
  let seed = 32;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  // Chamfered corner: the two lower treads run past the ends of the main flight.
  function course(y, h, z, k, top, face) {
    const xs = [-14,-k,k,14], p = (i,v) => [xs[i],v,z-Math.max(0,Math.abs(xs[i])-k)];
    for (let i=0;i<3;i++) {
      const a=p(i,y+h), c=p(i+1,y+h);
      b.quad(face,p(i,y),p(i+1,y),c,a);
      b.quad(top,a,c,[c[0],y+h,-14],[a[0],y+h,-14]);
    }
    for (const i of [0,3]) b.quad(face,p(i,y),p(i,y+h),[xs[i],y+h,-14],[xs[i],y,-14]);
    b.quad(face,[-14,y,-14],[14,y,-14],[14,y+h,-14],[-14,y+h,-14]);
  }
  b.box('concrete:#48484c',0,-.38,1,39,.2,31);
  course(-.18,.18,7.3,3.2,'tile:#d4ccbf','stone:#aaa49d');
  for (let i=0;i<8;i++) {
    const p=(u,v)=>[5+i*.86+u+v,-.174,5.75-i*.86-u+v];
    b.quad('#d6d3bf',p(0,0),p(.41,0),p(.41,3.2),p(0,3.2));
  }
  for (let j=0;j<12;j++) {
    const z=j<2 ? 3.2-.36*j : .55-.35*(j-2), k=j<2 ? 4.5 : 6.3;
    course(.16*j,.115,z,k,dark,'stone:#686862');
    course(.16*j+.115,.045,z+.025,k,'stone:#b9b5af','stone:#dbd4c7');
  }
  // Shallow glazed recess; the splayed walls of the podium meet the drum in deep reveals.
  b.box('stone:#b9a98e',0,1.92,-10.8,12,17.92,6.4);
  b.box('#473a36',0,1.92,-7.56,6.1,3.32,.1);
  for(let i=-5;i<=5;i++) {
    b.box(i%2 ? 'glow:#bf9363' : 'glow:#bdb9ac',i*.54,1.95,-7.45,.49,3.21,.04);
    b.box('glass:#89b5c5',i*.54,1.92,-7.15,.532,3.28,.032);
    b.box('metal:#65544b',i*.54+.27,1.92,-7.14,.043,3.32,.09);
  }
  b.box('metal:#65544b',0,5.18,-7.23,6.15,.14,.4);
  for (const s of [-1,1]) {
    b.box(cream,6*s,1.92,-6.5,.4,17.92,2.4);
    const w=(d,y,r=0)=>[s*(6+d),y,-5.3-d+r];
    b.quad('stone:#aa9e89',w(0,1.92),w(8,1.92),w(8,19.84),w(0,19.84));
    b.quad(cream,w(0,19.84),w(8,19.84),[14*s,19.84,-14],[6*s,19.84,-14]);
    b.quad(cream,w(8,1.92),w(8,19.84),[14*s,19.84,-14],[14*s,1.92,-14]);
    b.quad(cream,[6*s,1.92,-14],[6*s,19.84,-14],[14*s,19.84,-14],[14*s,1.92,-14]);
    for(let i=0;i<8;i++) for(let j=0;j<32;j++) {
      const y=1.92+j*.56, p=(x,h)=>w(i+x,y+h,.015);
      b.quad(j<2?dark:cream,p(.005,.007),p(.995,.007),p(.995,.553),p(.005,.553));
    }
  }
  sign(9.98,16.9,-9.21,7,.98,'مرکز تجاری اپال','','transparent','#5553e3',PI/4);
  for(const [a,h,c,d] of [[-1.18,1,'#a1ce56',.08],[.84,1.23,'#fecd37',.11],[.35,1.35,'#d24898',.14],[-.48,1.61,'#45bde8',.17]]) {
    const p=(t,s)=>{
      const offset=s*(.01+.33*sin(PI*t)), u=7.62+.707*(t*h*sin(a)+offset*cos(a));
      return [u,17.53+t*h*cos(a)-offset*sin(a),.7-u+d];
    };
    for(let i=0;i<8;i++) b.quad('glow:'+c,p(i/8,-1),p(i/8,1),p((i+1)/8,1),p((i+1)/8,-1));
  }
  // Undercut, warm-lit lips of the rounded canopy, above the palm beds.
  for (let i=0;i<22;i++) {
    const p=(j,y,r=0)=>[(10.4+r)*sin((i+j-11)*.056),y,(10.4+r)*cos((i+j-11)*.056)-14.5];
    b.quad(cream,[p(0,7)[0],7,-7.6],[p(1,7)[0],7,-7.6],p(1,7),p(0,7));
    b.quad(cream,[p(0,19.84)[0],19.84,-7.6],[p(1,19.84)[0],19.84,-7.6],p(1,19.84),p(0,19.84));
    let y=7;
    for(const h of [1.5,2.18,2.44,1.54,2.4,1.54,1.24]) {
      b.quad('stone:#dccaab',p(0,y),p(1,y),p(1,y+h-.12,-.17),p(0,y+h-.12,-.17));
      b.quad('glow:#ffcc7c',p(0,y+h-.12,-.17),p(1,y+h-.12,-.17),p(1,y+h),p(0,y+h));
      y+=h;
    }
  }
  // Layered crowns: radial folded leaves, drawn down to split tips.
  function leaves(x,y,z,r,n,small) {
    for(let i=0;i<n;i++) {
      const a=i*2.4+x, dx=sin(a), dz=cos(a), l=r*(.49+.59*rnd()), h=r*(.33+.53*rnd());
      const p=(t,w,v)=>[x+l*(dx*t+dz*w),y+v,z+l*(dz*t-dx*w)];
      const c=small?['#687d37','#a1b950','#889b3f']:['#234936','#4f7736','#729043'];
      for (const s of [-1,1]) {
        b.quad(c[(i+s+1)%3],p(0,0,0),p(.55,0,h),p(.68,.16*s,h*.8),p(.25,.07*s,h*.33));
        b.quad(c[i%3],p(.55,0,h),p(.96,.055*s,h-.48*l),p(1,.061*s,h-.54*l),p(.68,.16*s,h*.8));
      }
    }
  }
  for(const s of [-1,1]) {
    for(const [x,z,y,w] of [[4.82,1.84,.32,1.21],[6.71,.69,0,1.01],[8.02,-.62,0,1.01],[9.33,-1.93,0,1.01],[5.49,-4.28,1.92,2.27]]) {
      b.box(dark,x*s,y,z,w,.83,w);
      b.box('stone:#49484a',x*s,y+.83,z,w+.055,.07,w+.055);
      b.box('#473628',x*s,y+.9,z,w-.125,.018,w-.125);
      leaves(x*s,y+.91,z,w*.64,26,true);
    }
    for(let j=0;j<3;j++) {
      const x=s*(4.88+j*.59),z=-4.12-.34*(j%2),h=2.28+.56*rnd();
      b.rod('wood:#67503a',[x,2.82,z],[x,2.82+h,z],.103,.14,8);
      for(let k=1;k<10;k++) b.rod('#897259',[x,2.82+h*k/10,z],[x,2.89+h*k/10,z],.115,.137,6);
      leaves(x,2.82+h,z,1.16,22,false);
    }
  }
  // Street standards. The banners hang parallel to the long, high arms.
  for (const s of [-1,1]) for(let i=0;i<5;i++) {
    const x=s*(s<0?5.33+i*1.98:4.68+i*2.13), z=9.15-Math.abs(x);
    b.box(post,x,0,z,.215,5.64,.215);
    b.box('metal:#555764',x,0,z,.34,.105,.34);
    b.box(rim,x,.11,z+.11,.027,5.48,.012);
    for(const a of [-1,1]) {
      const y=a===1?5.55:4.08, d=a===1?.93:-.44;
      b.rod(post,[x,y,z],[x+s*d,y,z+d],.12,.12,4);
      b.box(post,x+s*d,y-.125,z+d,.42,.18,.4);
      b.box(light,x+s*d,y-.148,z+d,.36,.025,.345);
    }
    if(s<0) continue;
    const p=(u,v,d=0)=>[x+.707*u-d,v,z+.707*u+d+.035*sin(16*u+v)];
    for (const y of [2.28,5.23]) b.rod(rim,p(.05,y),p(1.34,y),.031,.031,6);
    for(let k=0;k<12;k++) {
      const u=.18+k*.095;
      b.quad('fabric:#f06d28',p(u,2.29),p(u+.095,2.29),p(u+.095,5.22),p(u,5.22));
    }
    const widths=[.07,.15,.32,.44,.47,.44,.34,.21,.03];
    for(let j=0;j<8;j++) for(let k=0;k<7;k++) {
      const g=(i,t)=>p(.75+widths[i]*sin((t/7-.5)*PI),3.49+i*.13,.072);
      b.quad(k%2?'#313d86':'#fff4df',g(j,k),g(j,k+1),g(j+1,k+1),g(j+1,k));
    }
    b.quad('#49344c',p(.69,3.34,.07),p(.81,3.34,.07),p(.84,3.45,.07),p(.66,3.45,.07));
  }
  // Temporary Festipal installation: plinth and extruded ribbon lettering.
  b.box(dark,0,.32,1.51,7.92,.27,1.7);
  b.box('stone:#b0a7a4',0,.59,1.51,7.95,.065,1.73);
  b.box(post,0,.48,0,1.15,1.55,1.46);
  for(const s of [-1,1]) b.rod(rim,[s*3.59,.65,1.24],[s*3.01,7.22,0],.014,.014,5);
  function stroke(x,path,violet=false) {
    const axis=path.slice(1).map(([a,h],i)=>{
      const u=a-path[i][0], v=h-path[i][1], l=hypot(u,v);
      return [-v/l,u/l];
    });
    const pt=(i,d,z)=>{
      const [a,c]=axis[i-1]||axis[0], [e,f]=axis[i]||axis[i-1], t=d*.116/(1+a*e+c*f);
      return [x+path[i][0]+t*(a+e),.655+path[i][1]+t*(c+f),z];
    };
    for(let i=0;i<path.length;i++) {
      const q=(j,d)=>pt(j,d,1.98), r=(j,d)=>pt(j,d,1.55);
      if(!i||i===path.length-1) b.quad('#756199',q(i,-1),q(i,1),r(i,1),r(i,-1));
      if(!i) continue;
      b.quad(violet?'#9883d4':'#ffbf21',q(i-1,-1),q(i,-1),q(i,1),q(i-1,1));
      b.quad('#bb7725',r(i-1,-1),r(i,-1),r(i,1),r(i-1,1));
      for(const d of [-1,1]) b.quad(violet?'#e59e1b':'#7965ac',q(i-1,d),q(i,d),r(i,d),r(i-1,d));
    }
  }
  for(const x of [-3.34,-2.36]) {
    stroke(x,[[0,0],[0,1.12],[.72,1.12]]); stroke(x,[[.116,.63],[.62,.63]]);
  }
  stroke(-2.36,[[.116,.116],[.73,.116]]);
  stroke(-1.35,[[.68,1.04],[.51,1.12],[.23,1.12],[.065,1.04],[0,.87],[.08,.72],[.57,.54],[.68,.4],[.65,.24],[.48,.116],[.2,.116],[0,.21]]);
  stroke(-.45,[[0,1.12],[.87,1.12]]); stroke(-.015,[[0,0],[0,1.004]]);
  stroke(.68,[[0,0],[0,1.23]]);
  stroke(1.13,[[0,0],[0,1.12],[.41,1.12],[.57,1.05],[.64,.87],[.58,.66],[.42,.58],[.116,.58]],true);
  stroke(1.96,[[0,.037],[.37,1.12],[.48,1.12],[.86,.037]]); stroke(2.17,[[0,.37],[.44,.37]]);
  stroke(3.13,[[0,1.23],[0,.116],[.62,.116]]);
  // Gold shell with individually angled points of light scattered by surface area.
  const profile=[[.36,2.03],[.77,2.84],[1.68,4.03],[2.43,5.22],[2.91,6.4],[3.04,7.26],[2.94,8.05],[2.64,8.78],[2.14,9.41],[1.54,9.87],[.81,10.18],[0,10.29]];
  b.lathe('glow:#eeaa15',0,0,0,profile,52);
  b.lathe('glow:#ffe591',0,0,0,[[3.041,7.17],[3.049,7.28],[3.042,7.32]],52);
  for(let i=1;i<profile.length;i++) {
    const [r,y]=profile[i-1], [R,Y]=profile[i], l=hypot(R-r,Y-y);
    for(let j=0;j<26;j++) {
      const p=(v,h,s)=>[(v+.012)*sin(j*PI/13+s*.005),h,(v+.012)*cos(j*PI/13+s*.005)];
      b.quad(gold,p(r,y,-1),p(r,y,1),p(R,Y,1),p(R,Y,-1));
    }
    for(let j=0;j<34*(R+r)*PI*l;j++) {
      const a=rnd()*2*PI, t=rnd(), w=.021+.055*rnd();
      const p=(u,v)=>{
        const k=t+v*w/l, d=r+(R-r)*k+.018;
        return [d*sin(a)+u*w*cos(a),y+k*(Y-y),d*cos(a)-u*w*sin(a)];
      };
      b.quad([light,gold,'glow:#fff471','glow:#ef890e'][j%4],p(-1,0),p(.12,1),p(1,0),p(-.12,-1));
    }
  }
}
