export const section = {
  title: 'Tirajeh · three balconies beside the glass lift',
  fa: 'تیراژه · سه بالکن کنار آسانسور شیشه‌ای',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/ei_1631708948153.jpg', // Balad poi_photo-411315, lift end
    'https://cdn.balad.ir/crowd-images/all/original/61b3b4b51fd8413a87c97df8dffd88a0-image_pickera806cbbf-00b1-4ea6-b36d-3cac1576b92d.jpg', // poi_photo-1884013, rail sections
    'https://cdn.balad.ir/crowd-images/all/original/f7dc6fc98bcf40919917ecbc95ec7224-image_picker38642c40-642a-43c8-af34-3bc464269eb3.jpg', // poi_photo-1884097, upper glazing
    'https://cdn.balad.ir/crowd-images/all/original/c34a5cbaf2854c41b6ea308b848db71f-image_picker89b59393-d9e3-4946-9535-db45282d9aa5.jpg', // poi_photo-3667509, grass detail
  ],
  observed: 'Right of the lift, the cream balcony fronts turn at honey-coloured piers. The middle pier stops at the highest deck. Potted trees line the clear lower rails; the top glass carries tall green grass motifs below the digital games sign.',
  estimated: 'First gallery used as local floor. Bay angles, floor heights, rail profiles and pot spacing scaled by eye. Shop displays and arcade cabinets are simplified backdrops; the study cuts off at the roof beams and lift bay.',
  camera: [-4.6, 1.65, 11.1], target: [-.4, 5.4, 0],
};

export function draw(b, sign) {
  const { cos, sin, SQRT1_2: q } = Math, mitre = Math.SQRT2 - 1;
  const front = (u,y,z) => [u,y,z], left = (u,y,z) => [-6+q*(u+z),y,q*(z-u)];
  const right = (u,y,z) => [6+q*(u-z),y,q*(z+u)];
  const chrome = 'metal:#c7cdd0', steel = 'metal:#68737b', ivory = 'plaster:#ffefd6';
  const glass = 'glass:#b3d9d3', lamp = 'glow:#fff7d8', bronze = 'metal:#463734';
  // A local X run along each face; the long slab courses meet on mitred ends.
  function block(p, key, x,y,z,w,h,d, l=0,r=0) {
    if (p === front && !l && !r) return b.box(key,x,y,z,w,h,d);
    const side = (t, v) => [p(x-w/2+l*t,v,t),p(x+w/2+r*t,v,t)];
    const ring = v => [...side(z+d/2,v), ...side(z-d/2,v).reverse()];
    const a=ring(y), c=ring(y+h);
    b.quad(key,...a); b.quad(key,...c);
    for (let i=0;i<4;i++) b.quad(key,a[i],a[(i+1)%4],c[(i+1)%4],c[i]);
  }
  function pane(p,key,u,y,z,w,h) {
    b.quad(key,p(u-w/2,y,z),p(u+w/2,y,z),p(u+w/2,y+h,z),p(u-w/2,y+h,z));
  }
  function rail(p,x,y,end,count) {
    const span = (end-x)/count;
    block(p,steel,(x+end)/2,y,-.08,end-x,.09,.135);
    for (const [v,r] of [[.915,.015],[.966,.018],[1.04,.037]])
      b.rod(chrome,p(x,y+v,-.08),p(end,y+v,-.08),r,r,8);
    for (let i=0; i<=count; i++) {
      const u=x+i*span;
      b.rod(chrome,p(u,y+.08,-.08),p(u,y+1.05,-.08),.028,.028,8);
      block(p,chrome,u,y+.066,-.08,.085,.08,.096);
      if (i===count) break;
      pane(p,glass,u+span/2,y+.09,-.08,span-.044,.88);
      if (y<8) continue;
      // Alternating printed ribbons with different sweep and taper on each pane.
      for (let j=0; j<12; j++) {
        const n=i*12+j, hue=['#288431','#59ac33','#136339'][n%3];
        const edge = (t,s) => p(u+span*(j+.5)/12+.085*(sin(5*t+n)-sin(n))*t+s*(.043-.04*t),
          y+.091+t*(.75+.09*cos(n*1.7)),-.069+j*.0006);
        for (let t=0;t<1;t+=.2) b.quad(hue,edge(t,-1),edge(t,1),edge(t+.2,1),edge(t+.2,-1));
      }
    }
  }
  function tree([x,y,z],seed) {
    b.disc('#867261',x,z,y+.002,.49,.42,.004,12);
    b.lathe('stone:#a7886a',x,z,y,[[.19,.01],[.21,.06],[.27,.1],[.36,.41],[.38,.46],[.37,.51],[.32,.51]],12);
    b.disc('#3d2c22',x,z,y+.48,.33,.33,.01,12);
    const h=1.72+.29*sin(seed);
    b.rod('wood:#6b4633',[x,y+.45,z],[x+.06,y+h,z],.05,.021,6);
    for (let i=0;i<7;i++) {
      const a=i*2.4+seed, r=i===6?.06:.33+.09*sin(i);
      const X=x+r*cos(a), Z=z+r*sin(a), Y=y+h+.064*i;
      b.rod('wood:#79533d',[x+.04,y+h-.55+.06*i,z],[X,Y,Z],.022,.009,5);
      for (let j=0;j<27;j++) {
        const t=j*2.4+a, l=.19+.12*cos(j*3), k=.16*sin(j*4);
        const leaf=(f,s,v)=>[X+f*cos(t)-s*sin(t),Y+v,Z+f*sin(t)+s*cos(t)];
        b.quad(['#244331','#386037','#60793f','#214d37'][j%4],leaf(0,0,0),
          leaf(l,.06,k),leaf(l+.19,0,k-.17),leaf(l,-.06,k-.035));
      }
    }
  }
  for (const [p,start,end,l,r] of [[front,-6,6,mitre,-mitre],[left,-8,0,0,-mitre],[right,0,8,mitre,0]]) {
    const mid=(start+end)/2, w=end-start;
    const course = (key,y,h,back,lip) => block(p,key,mid,y,(back+lip)/2,w,h,lip-back,l,r);
    for (const y of [0,4,8]) {
      course(ivory,y-.73,.73,-5.2,.04);
      course('plaster:#dfc7a6',y-1.06,.33,-5.2,-.18);
      course('stone:#b89a7b',y-.79,.06,-.195,-.16);
      course('stone:#b8745d',y+.001,.005,-.46,-.13);
      course('plaster:#baa585',y+2.918,.022,-1.06,-.6);
      for (let i=0;i<4;i++) course(bronze,y+2.91,.01,-.96+i*.077,-.92+i*.077);
      if (p===front) rail(p,-5.72,y,5.72,5);
      else if (p===right) rail(p,.25,y,7.94,4);
      else rail(p,-1.19,y,-.23,1);
      const upper=y===8;
      course(upper?'#21182e':'#30282b',y,2.95,-5.2,-5.12);
      course(upper?'plaster:#55414c':'stone:#c49b71',y+2.62,.32,-5.12,-3.69);
      for (let u=start+.85;u<end;u+=1.75) {
        for (const d of [-1.52,-3.32]) {
          const [x,,z] = p(u,y,d);
          b.lathe(steel,x,z,y+2.902,[[.138,.04],[.103,.005],[.085,.005]],8);
          b.disc(upper?'glow:#ffd4a7':lamp,x,z,y+2.901,.089,.089,.007,8);
        }
        if (upper) {
          const color = u<0?'#ab3959':'#207353', h=1.45+.32*cos(u*1.6);
          block(p,color,u,y,-3.74,.94,h,.86);
          block(p,'#141422',u,y+h-.45,-3.3,.74,.36,.065);
          block(p,'glow:#73bace',u,y+h,-3.62,.75,.19,.22);
          continue;
        }
        // Alternating dark piers, luminous display returns and hanging garments.
        block(p,'stone:#302932',u-.87,y,-3.92,.17,2.65,.39);
        pane(p,y===0?'#b4b5df':u<0?'#8f222a':'#d7aa6f',u,y+.14,-5.1,1.63,2.34);
        block(p,lamp,u,y+2.48,-4.24,1.48,.055,.09);
        for (let j=0;j<3;j++) {
          const a=u+.49*(j-1), key=['fabric:#453949','fabric:#eee4ca','fabric:#797a89'][j];
          b.rod(steel,p(a,y+2.52,-4.24),p(a,y+2,-4.24),.012,.012,4);
          block(p,key,a,y+.81,-4.22,.31,1.21,.23);
          for (const s of [-1,1]) b.rod(key,p(a+s*.105,y+1.92,-4.22),p(a+s*.211,y+1.32,-4.17),.094,.06,5);
        }
        pane(p,glass,u,y+.08,-3.78,1.58,2.54);
      }
      if (!upper) for (const u of p===front?[-4.7,-1.25,1.14,4.92]:p===right?[2.1,5.86]:[])
        tree(p(u,y,-.66),u+y);
    }
    course('plaster:#e1cdb1',10.94,1.49,-5.2,-.87);
    course(ivory,12.42,.27,-5.2,.63);
    course('plaster:#a4856a',11.13,.09,-.87,-.74);
    for (let j=0;j<5;j++) course(bronze,12.406,.014,.1+j*.071,.136+j*.071);
  }
  // Sandstone veneers: only the two corner piers carry on to flared capitals.
  for (const x of [-6,0,6]) {
    const h=x?11.2:8;
    b.box('stone:#e4b780',x,-1.06,-.12,.748,h+1.06,.748);
    for (let i=-1;i<h;i++) b.box(i%2?'stone:#c98945':'stone:#cf904a',x,i,-.12,.76,.993,.76);
    if (!x) continue;
    b.box(ivory,x,11.19,-.12,.69,1.24,.69);
    b.box('stone:#b8793e',x,11.19,-.12,.89,.06,.89);
    for (const s of [-1,1]) {
      const pt=(i,j,t)=>[x+i*(.43+.235*t),11.25+t*.24,-.12+j*(.43+.235*t)];
      b.quad('stone:#d6984e',pt(s,-1,0),pt(s,1,0),pt(s,1,1),pt(s,-1,1));
      b.quad('stone:#c88941',pt(-1,s,0),pt(1,s,0),pt(1,s,1),pt(-1,s,1));
    }
    b.box('stone:#e3a65c',x,11.49,-.12,1.34,.05,1.34);
  }
  b.box('#16283f',0,11.33,-.77,4.8,.93,.21);
  for (let i=0;i<15;i++) b.ball(i%2?'#164962':'#213961',i*.31-2.17,11.8+.29*sin(i*2),-.655,.24,.21,.045,5);
  sign(.03,11.79,-.593,4.49,.78,'بازیهای دیجیتالی','','transparent','#ff8a2c',0);

  // Lift bay: paired rows of white squares and green stems frame a V-front car.
  const lift = (m,u,y,z,w,h,d) => block(left,m,u-4,y,z,w,h,d);
  lift('metal:#121626',0,-1.06,.22,5.65,13.47,.34);
  for (let i=0;i<2;i++) {
    const s=i*2-1, a=2.08*s;
    lift('metal:#192244',a,-1.06,.49,1.43,13.47,.36);
    lift(steel,s*1.19,-1.06,.42,.075,13.47,.065);
    for (const t of [-1,1]) {
      for (let j=0;j<21;j++) pane(left,'#dbe6eb',a-4+t*.267,j*.578-.43,.675,.314,.322);
      const stem = (u,v)=>left(a-4+u,v,.706);
      b.quad('#098139',stem(-.16,.5),stem(.04,.5),stem(t*.31+.09,11+t*.52),stem(t*.31-.09,11+t*.52));
      for (const h of [1.32,4.48,9.17]) {
        const petal=(u,v)=>left(a-4+t*u,h+v,.73);
        b.quad('#be1b1b',petal(0,-.55),petal(.49,-.22),petal(.5,.31),petal(.13,.12));
        b.quad('#eb4d16',petal(.49,-.22),petal(.64,.22),petal(.58,.54),petal(.5,.31));
      }
    }
    const car = (u,v,z) => left(-4+s*u,v,z);
    for (const [y,h,m] of [[4,.51,chrome],[4.51,1.89,glass],[6.4,.51,chrome]])
      b.quad(m,car(0,y,1.48),car(1.34,y,.73),car(1.34,y+h,.73),car(0,y+h,1.48));
    lift(chrome,1.31*s,4,.72,.088,2.9,.09);
    for (let j=1;j<=4;j++) lift(lamp,s*j*.235,6.32,.82,.1,.047,.09);
  }
  lift(chrome,0,4,1.48,.11,2.91,.1);
  for (const y of [4,6.4]) lift(steel,0,y,.628,2.65,.51,.39);
}
