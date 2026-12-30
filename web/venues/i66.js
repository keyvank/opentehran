// Arayeh Alley.  The door in the white surround and the door *beside* the
// round corner are different doors. Follow the runner through the latter.
const gate = -4.89, inside = [[-1.08,-1.89],[.97,-1.89],[4.86,-1.89],
  [.55,-6.18],[2.5,-6.18],[4.86,-6.18]], garden = [-4.85,-1.28,1.58,4.52];
export const venue = {
  name: 'Swiss Restaurant', fa: 'رستوران سوئیس',
  photos: [
    // poi_photo-3974904/00, 3974899/98/92, 3808970: both approaches; 3974896,
    // 3974903, 3974932: dining room; 3974934/31, 3974902/01, 3974897/94/93: garden.
    'https://balad.ir/p/3sb5TbUpWwI0tc/gallery',
    // 2--529, 7--220, 13--58, 4--367, 15--46: corner, garden gate, grape walk, court, booth.
    'https://www.cafeyab.com/guide/swissrestaurant',
  ],
  observed: 'Swiss Restaurant in gold script, Balad pin 16 m from the roster point on Mousavi / Arayeh, Tehran; CafeYab confirms the address beside Eskan and shows the same curved brickwork. Paired tiers of corner lights, three narrow bird grilles then ironwork door and triplet, scalloped green hoods, topiaries, bench and vine-covered passage. Red and teal garden settings; bentwood, white linen, coloured curtain and black hexagons indoors.',
  estimated: 'Scaled from the arches and brick courses. Later gold lettering and green awning rather than the older projecting sign and yellow hood. Garden gate swung wider; passage, garden and table count compressed. Dining room orientation, connection off the court, roof depth and service wing inferred; upper floor exterior only.',
  width: 13, depth: 12, entry: gate, eye: [-6.18,6.11,.16], aim: [-1.85,-1.03],
  solids: [
    [-6.43,-7.55,.07,4.45],[6.4,-6,.1,6],[0,-11.89,6.5,.11],
    [-6.03,-3.1,.45,.17],[-3.72,-3.1,.47,.17],[-4.18,-3.9,.06,.69],
    [-6.04,-2.43,.34,.34],[-3.84,-2.58,.33,.31],[-3.62,-1.59,.31,.64],
    [-6.04,-5.56,.36,2.24],[-3.17,-4.65,.12,3.04],[-2.98,-1.37,.26,.48],
    [-2.7,-.78,.26,.32],[-2.32,-.4,.28,.22],[2.26,-.21,4.43,.16],[2.8,-.4,.6,.21],
    [-2.92,-7.6,.34,.1],[2.91,-7.6,3.56,.1],[1.68,-7.14,1.95,.32],[6.13,-4.1,.18,1.5],
    ...inside.map(([x,z])=>[x,z,.7,.97]), ...garden.map(x=>[x,-10.51,1.04,.55]),
    [-3.046,-10.41,.4,.46],[.13,-10.41,.13,.13],[5.92,-10.41,.13,.13],
  ],
};

export function draw(b, sign) {
  const {sin,cos,PI:pi} = Math, both = [-1,1], seq = (n,f)=>Array.from({length:n},(_,i)=>f(i));
  const red='brick:#833e3d', white='plaster:#f5efdf', coal='metal:#242224', gold='metal:#e4b45c',
    oak='wood:#50291c', trim='wood:#34191a', honey='glow:#ffdf9a', turf='#3c632d', hood='fabric:#185658';
  const box=(...a)=>b.box(...a), rod=(k,a,c,r=.012,n=5)=>b.rod(k,a,c,r,r,n);
  const line=(k,points,r,n)=>{for(let i=1;i<points.length;i++) rod(k,points[i-1],points[i],r,n)};
  const plane=(k,p,l,y,r,h,d=0)=>b.quad(k,p(l,y,d),p(r,y,d),p(r,h,d),p(l,h,d));
  // Stations on the radius, with their outward normals. The caps, sills,
  // reveals, soffits and the inner skin all follow the same broken arc.
  const stations=[[-3.28,-3.1,-1,0],[-3.28,-1.86,-1,0],[-3.28,-1.34,-1,0],
    [-3.19,-.98,-.92,.38],[-3.04,-.66,-.81,.59],[-2.68,-.3,-.59,.81],[-2.36,-.16,-.35,.94]];
  for(const x of [-2,-1.48,-1,-.47,-.04,.49,.92,1.45,3.54,4.12,5.91,6.5]) stations.push([x,-.11,0,1]);
  function panel(i,j=i+1) {
    const [x,z,u,v]=stations[i],[X,Z,U,V]=stations[j];
    return (t,y,d=0)=>[x+t*(X-x)+d*(u+t*(U-u)),y,z+t*(Z-z)+d*(v+t*(V-v))];
  }
  function band(p,k,y,h,d=0,w=-.21) {
    for (const z of [w,d]) plane(k,p,0,y,1,h,z);
    for (const a of [y,h]) b.quad(k,p(0,a,w),p(1,a,w),p(1,a,d),p(0,a,d));
  }
  function light(p,y,h,n,grille,lit=false) {
    plane(lit?honey:grille?'glass:#96a49b':'#372a29',p,0,y,1,h,-.153);
    for(const t of [0,1]) b.quad(red,p(t,y),p(t,y,-.21),p(t,h,-.21),p(t,h));
    for(let i=0;i<=n;i++) plane(coal,p,(i-.03)/n,y,(i+.03)/n,h,-.1);
    for(let j=0;j<=(grille?1:4);j++){
      const a=y+(h-y)*j/(grille?1:4); plane(coal,p,0,a-.013,1,a+.013,-.092);
    }
    if(!grille) return;
    for(let i=0;i<n;i++){
      const q=(t,a,d=-.077)=>p((i+t)/n,a,d);
      for(const s of both) for(let j=-4;j<10;j++){
        const x=j/4, l=Math.max(0,-x*s), r=Math.min(1.7,(1-x)*s);
        const a=s>0?l:Math.max(0,x-1), c=s>0?r:Math.min(1.7,x);
        if(c<=a) continue;
        const f=(t,u)=>q(x+t*s+u,y+t*(h-y)/1.7);
        b.quad(coal,f(a,-.012),f(a,.012),f(c,.012),f(c,-.012));
      }
      const m=(h+y)/2, g=(u,t)=>q(u,m+t,-.051);
      b.quad(gold,g(.23,.015),g(.39,.026),g(.52,0),g(.51,-.041));
      b.quad(gold,g(.51,-.041),g(.51,0),g(.66,.09),g(.8,.12));
    }
  }
  for(let i=0;i<18;i++){
    const p=panel(i);
    if(i<14 || i>=16){
      band(p,coal,0,.1,.036); band(p,white,.1,1.36,.027); band(p,white,1.36,1.41,.072);
      const high=i<14?2.19:2.6;
      if([1,4,7,9,11,13,16].includes(i)) light(p,1.41,high,i===16?3:1,true);
      else band(p,red,1.41,high);
      if(i<14) band(p,white,2.19,2.27,.1);
    }
    if(i<=14){
      band(p,red,i<14?2.27:2.72,4.97);
      if([1,4,7,9,13].includes(i)){
        band(p,white,4.97,5.01,.04); light(p,5.01,5.58,2,false,i<8);
      }else if(i===14) light(p,4.97,5.58,12,false);
      else band(p,red,4.97,5.58);
      band(p,white,5.58,5.66,.28); band(p,red,5.66,6.01); band(p,white,6.01,6.052,.063);
    }else{
      band(p,red,i===15?2.72:2.6,4.4); band(p,white,4.4,4.457,.04);
    }
  }
  for(const x of [-1.46,-.27,.77]){
    box(coal,x,.058,-.07,.52,.33,.028);
    for(let j=0;j<5;j++) box('#403a3a',x,.106+j*.053,-.05,.48,.012,.02);
  }
  box(red,-3.17,0,-5.425,.22,6.02,4.65); box(red,6.4,0,-3.93,.2,4.4,7.64);
  box(red,3.47,4.36,-3.93,.14,1.67,7.63); box(red,.1,3.17,-7.62,6.72,2.84,.19);
  box('concrete:#a39789',4.89,4.26,-3.94,2.93,.14,7.49);
  for(const [k,h] of [[white,3.16],['concrete:#988b83',5.98]]){
    for(let i=0;i<15;i++){
      const p=panel(i), a=[3.45,h,-3.1];
      b.quad(k,p(0,h,-.093),p(1,h,-.093),a,a);
    }
    b.floor(k,.13,-5.37,6.64,4.54,h);
  }
  box(white,4.89,3.157,-3.93,2.93,.13,7.46);
  box(red,4.918,3.12,-7.605,2.876,1.28,.197);
  box('#a28959',6.192,1.67,-.06,.39,.45,.096); box('#b7a982',6.19,.02,-.058,.026,1.66,.03);
  line(coal,[[6.19,2,-.067],[6.04,2.05,-.067],[6,2.66,-.067],[4.18,2.66,-.067]],.009);

  // Two true round-headed recesses; on the street the glazed leaf stays shut.
  function arch(x,z,r,spring,top,k,reveal,depth) {
    const at=(i,d=0)=>[x-r*cos(i*pi/16),spring+r*sin(i*pi/16),z-d];
    for(let i=0;i<16;i++){
      const a=at(i),c=at(i+1);
      for(const d of [0,depth]) b.quad(k,at(i,d),at(i+1,d),[c[0],top,z-d],[a[0],top,z-d]);
      b.quad(reveal,a,c,at(i+1,depth),at(i,depth));
    }
    for(const s of both) box(reveal,x+s*(r+.033),0,z-depth/2,.066,top,depth);
  }
  const door=2.785, maroon='brick:#622e32', iron='metal:#191d21';
  for(const s of both) {
    box(white,door+.978*s,0,-.29,.714,2.72,.498);
    box(coal,door+.978*s,0,-.287,.716,.095,.518);
    box(white,door+1.3*s,.095,-.038,.072,2.625,.066);
  }
  arch(door,-.038,.555,1.82,2.72,white,maroon,.505);
  box(iron,door,0,-.576,1.24,2.716,.072);
  box('stone:#6b453a',door,0,-.283,1.11,.073,.53);
  const leaf=(x,y,d=-.53)=>[door+x,y,d];
  plane('#8c9482',leaf,-.49,.62,.49,1.82,-.53);
  for(let i=0;i<14;i++){
    const v=j=>.49*cos(j*pi/14), a=j=>leaf(v(j),1.82+.49*sin(j*pi/14));
    b.quad('#8c9482',leaf(v(i),1.82),leaf(v(i+1),1.82),a(i+1),a(i));
  }
  for(const s of both){
    for (const [y,r] of [[.85,.158],[1.31,.218],[1.76,.14],[2.01,.105]]){
      const curl=seq(15,i=>{const t=i*.49,rho=r*(1-i/17);return leaf(s*(r+rho*cos(t)),y+rho*sin(t),-.494)});
      line(iron,curl,.013,4); line(gold,curl.slice(7,11).map(([x,h,z])=>[x,h,z+.013]),.016,4);
    }
    rod(iron,leaf(.08*s,.61,-.49),leaf(.08*s,2.22,-.49),.013);
  }
  for(const y of [.14,.58]) box(iron,door,y,-.508,.99,.035,.063);
  rod(gold,leaf(-.42,.97,-.43),leaf(-.42,1.3,-.43),.022);
  sign(3.47,2.04,-.028,.138,.101,'۲۸','','#142d54','#e7ecdf',0);
  const sage='fabric:#45534a';
  b.quad(sage,[1.55,2.606,-.02],[4.02,2.606,-.02],[4.02,2.47,.72],[1.55,2.47,.72]);
  for(let i=0;i<56;i++){
    const edge=(j,y)=>[1.55+2.47*j/56,y,.72];
    b.quad(sage,edge(i,2.47),edge(i+1,2.47),edge(i+1,2.35+.041*cos((i+1)*pi/2)),edge(i,2.35+.041*cos(i*pi/2)));
  }
  for(const s of both){
    const x=door+s*1.235;
    b.quad(sage,[x,2.306,-.02],[x,2.606,-.02],[x,2.47,.72],[x,2.36,.72]);
    for(let i=0;i<4;i++) rod(coal,[x+s*.009,2.31,-.014],[x+s*.009,2.6-i*.046,.14+i*.19],.009);
  }

  // Cut brass script. Each centre line carries the width of the pen locally;
  // the swash is separate and turns back on itself below the S.
  function stroke(path,x,y) {
    const pair=path.map(([u,v,r=.74],i)=>{
      const a=path[Math.max(0,i-1)], c=path[Math.min(i+1,path.length-1)];
      const dx=c[0]-a[0], dy=c[1]-a[1], w=r/Math.hypot(dx,dy);
      return both.map(s=>[x+.042*(u-s*w*dy),y+.046*(v+s*w*dx)]);
    });
    for(const d of [0,1]) for(let i=1;i<pair.length;i++){
      const p=(j,s)=>[pair[j][s][0]+d*.013,pair[j][s][1]-d*.03,d?-.092:-.025];
      b.quad(d?trim:gold,p(i-1,0),p(i,0),p(i,1),p(i-1,1));
    }
  }
  const script={
    S:[9,[[7,8,.35],[7.3,9],[6,10],[3,9.9],[1,8.5],[1,7],[2,6],[5.9,4],[7,2.6],[6,1],[4,.3],[1,.4],[0,1.4],[.4,2.5,.4]]],
    w:[8,[[0,5.7],[.1,1],[.6,.3],[2,.8],[3.6,5.6]],[[3.5,4.8],[3.6,1],[4.3,.3],[6,1],[7.3,4],[7.1,5.6],[6.5,4],[7.6,3,.4],[8.7,4,.34]]],
    i:[3,[[0,5.5],[0,.8],[.8,.2],[3,2,.29]],[[0,7.2],[0,8.5]]],
    s:[5,[[0,1,.36],[2.5,5.9,.55],[3,4],[4,2],[3,.6],[1.6,.3],[.4,1.5,.38],[3,.2,.3],[5,1.4,.34]]],
    R:[9,[[.5,0],[.5,9]], [[-1.6,7.4,.45],[-1.3,9],[1,10],[5,10],[7.6,9],[8,7.3],[6.5,5.8],[3,4.6],[.6,4.4],[8,-.4,.9]]],
    e:[5,[[.3,2.4,.4],[2.3,2.7],[3.9,4.3],[3.4,5.5],[1.5,5.4],[.1,3.6],[0,1.2],[1,.3],[3,.4],[5,2,.4]]],
    t:[4,[[1,8.2],[1,1.2],[1.7,.3],[4,2,.36]],[[-.6,5.8,.45],[3.2,5.8,.58]]],
    a:[6,[[4.5,4.7],[3,5.5],[1,5],[0,3.3],[0,1],[1,.2],[2.6,.9],[4.4,4.8]],[[4.4,5.6],[4.4,.7],[5,.3],[6.4,2,.3]]],
    u:[6,[[0,5.6],[0,1],[.9,.3],[2,1],[4,5.3]],[[4,5.6],[4,.7],[4.7,.2],[6.5,2,.31]]],
    r:[5,[[-1,1,.35],[.7,5.9],[1,4.7],[3.4,5],[2.6,2],[3,.3],[5,2,.35]]],
    n:[6,[[0,5.6],[0,.2]],[[0,1,.42],[2.5,5.2],[4,5.4],[4,.6],[4.8,.3],[6,2,.3]]],
  };
  for(let [word,x,y] of [['Swiss',-1.22,4.04],['Restaurant',-.18,3.39]]){
    for(const letter of word){
      const [advance,...strokes]=script[letter];
      for(const path of strokes) stroke(path.map(([u,v,r])=>[u+v*.39,v,r]),x,y);
      x+=(advance+.21)*.042;
    }
  }
  stroke([[0,0,.1],[5,.36,.38],[11,.27,.54],[15,-.55],[17,-2],[17,-4],[15,-5.8],[6,-9,.45],[3,-11,.38],[2,-13,.5],[3,-15],[6,-17],[13,-18.5,.9],[22,-19.2,1],[35,-19.3,.94],[55,-18.6],[67,-17.5,.53],[78,-15.5,.09]],-1.26,3.93);

  // The garden door stands back behind the bench on a fan of grey setts.
  box('stone:#877f75',gate,-.13,-1.62,3.22,.13,3.24);
  const sett=(i,r,n)=>[gate+r*cos(i*pi/n),.004,-2.14+r*sin(i*pi/n)];
  for(let j=1;j<=9;j++){
    const r=j*.14,n=j*3;
    for(let i=0;i<n;i++) b.quad((i+j)%3?'stone:#a09889':'stone:#706a61',
      sett(i,r,n),sett(i+.91,r,n),sett(i+.91,r+.13,n),sett(i,r+.13,n));
  }
  arch(gate,-2.99,.69,1.825,2.77,oak,trim,.23);
  for(const s of both) box(red,gate+1.182*s,0,-3.11,.856,2.77,.24);
  box(red,gate,2.77,-3.12,3.22,1.21,.22);
  const wood=(u,y,v)=>[-4.224+v,y,-3.247-u];
  plane(oak,wood,0,.02,1.34,1.82);
  const curve=j=>wood(.67-.67*cos(j*pi/16),1.82+.67*sin(j*pi/16),0);
  for(let i=0;i<16;i++) b.quad(oak,curve(i),curve(i+1),wood(.67,1.82,0),wood(.67,1.82,0));
  for(const s of both){
    const path=seq(7,i=>wood(.67+s*(.05+.51*cos(i*pi/12)),1.82+.54*sin(i*pi/12),-.02));
    line(trim,[wood(.67+s*.56,.25,-.02),...path,wood(.67+s*.05,.25,-.02),wood(.67+s*.56,.25,-.02)],.026);
  }
  b.ball(gold,-4.285,1.04,-4.49,.05,.05,.05,6);
  sign(-5.96,1.71,-2.973,.47,.252,'','Swiss Restaurant','#c39859','#2c201d',0);
  // Six sewn gores and a wavy valance.
  const dome=(i,j,r=1.425)=>[gate+r*cos(i*pi/24)*cos(j*pi/14),2.644+r*.93*sin(j*pi/14),-2.975+r*sin(i*pi/24)*cos(j*pi/14)];
  for(let i=0;i<24;i++) for(let j=0;j<7;j++){
    b.quad(hood,dome(i,j),dome(i+1,j),dome(i+1,j+1),dome(i,j+1));
    if(i%4===0) b.quad('#113c42',dome(i,j,1.43),dome(i+.13,j,1.43),dome(i+.13,j+1,1.43),dome(i,j+1,1.43));
  }
  const hem=j=>{const [x,,z]=dome(j/3,0);return [x,2.423+.025*cos(j*pi/2),z]};
  for(let i=0;i<72;i++) b.quad(hood,dome(i/3,0),dome((i+1)/3,0),hem(i+1),hem(i));
  function leaves(x,y,z,rx,ry,rz,n){
    for(let i=0;i<n;i++){
      const t=2.4*i, u=(i+.5)*2/n-1,r=Math.sqrt(1-u*u), a=x+rx*r*cos(t),c=z+rz*r*sin(t),h=y+u*ry;
      const l=.067+.026*sin(74*i),dx=l*cos(t),dz=l*sin(t);
      b.quad([turf,'#24482c','#5c8136','#88a84a'][i%4],[a,h+l,c],[a-dz,h,c+dx],[a+dx,h-1.6*l,c+dz],[a+dz,h,c-dx]);
    }
  }
  for(const s of both){
    const x=gate+1.068*s, z=s<0?-2.41:-2.61;
    box(oak,x,0,z,.58,.624,.58); b.floor('#c5b9a2',x,z,.513,.513,.632);
    for(let i=-2;i<=2;i++) box('wood:#723d2d',x+i*.113,.04,z+.293,.105,.596,.023);
    rod(oak,[x,.61,z],[x,1.28,z],.037);
    b.ball(turf,x,1.28,z,.37,.407,.37,8); leaves(x,1.28,z,.39,.42,.39,105);
    b.lathe(coal,x,-2.844,2.034,[[.01,0],[.098,.091],[.109,.099]],6);
    b.lathe(honey,x,-2.844,2.034,[[.09,.09],[.121,.263]],6);
    b.lathe(coal,x,-2.844,2.034,[[.132,.26],[.026,.336]],6);
    for(let i=0;i<4;i++) rod(coal,[x+.092*cos(i*pi/3),2.12,-2.844+.092*sin(i*pi/3)],
      [x+.12*cos(i*pi/3),2.305,-2.844+.12*sin(i*pi/3)],.008,4);
    rod(coal,[x,2.06,-2.85],[x,2.123,-3],.019);
    leaves(x,3.91,-2.983,.406,.6,.114,54);
  }
  for(let i=0;i<9;i++){
    const x=-6.085+i*.307;
    rod(coal,[x,3.8,-3.03],[x,4.58,-3.03],.014,4);
    leaves(x,4.196,-3,.309,.39,.204,31);
  }
  rod(coal,[-6.3,4.533,-3.03],[-3.4,4.533,-3.03],.021);
  for(let i=0;i<13;i++) box('wood:#a2572d',-3.871+.079*Math.min(i,6)+Math.max(i-6,0)*.007,
    i<6?.409+.016*sin(i):.436+(i-6)*.071,-1.528,i<6?.073:.042,i<6?.036:.064,1.27);
  for(const z of [-1,-2.052]) line(coal,[[-3.887,.012,z],[-3.875,.399,z],[-3.433,.378,z],[-3.342,.04,z],[-3.887,.012,z]],.023);

  // Carpeted grape walk with framed mirrors opposite the planting strip.
  box('tile:#ac6754',0,-.139,-7.62,13,.139,8.76);
  box(white,-6.43,0,-7.52,.14,2.53,8.92);
  box(white,0,0,-11.89,12.72,2.79,.22); box(white,6.4,0,-9.768,.2,2.67,4.06);
  box(red,-6.04,0,-5.62,.61,.18,4.76);
  box(turf,-6.04,.18,-5.632,.56,.27,4.689);
  b.floor('fabric:#af1438',gate,-6,1.373,5.55,.006);
  for(const s of both) {
    const x=gate+s*.52;
    b.floor('#e7c89f',x,-6,.12,5.55,.009);
    for(let i=0;i<28;i++){
      const z=-3.33-.198*i;
      b.floor('#913437',x,z,.081,.021,.012); b.floor('#913437',x+s*.031,z-.054,.019,.092,.012);
    }
  }
  for(const s of [-1,0,1]) rod(coal,[gate+s*.699,2.992-.197*Math.abs(s),-3.23],[gate+s*.699,2.992-.197*Math.abs(s),-7.75],.018,4);
  for(let i=0;i<9;i++){
    const z=-3.26-i*.552;
    line(coal,seq(9,j=>[-6.361+j*.386,2.51+.486*sin(j*pi/8),z]),.022,4);
    for(const s of both) leaves(gate+s*.91,2.876,z,.69,.197,.279,23);
    if(i%3===1){
      rod(coal,[gate,2.96,z],[gate,2.69,z]);
      b.lathe(honey,gate,z,2.38,[[.188,0],[.167,.183],[.103,.291],[0,.298]],9);
      for(let j=0;j<10;j++){
        const p=(u,r,y)=>[gate+r*cos(u*pi/5),y,z+r*sin(u*pi/5)];
        rod(oak,p(j,.193,2.371),p(j+1,.116,2.638),.009,4);
        rod(oak,p(j,.193,2.371),p(j-1,.116,2.638),.009,4);
      }
      box(trim,-3.308,1.455,z,.083,.614,.486); box('#728471',-3.355,1.493,z,.016,.538,.414);
      box(coal,-5.864,.391,z,.152,.364,.152); box(honey,-5.864,.474,z,.154,.242,.154);
    }else if(i>2) {
      b.ball(turf,-6.093,.736,z,.255,.37,.242,6);
      leaves(-6.092,.711,z,.247,.32,.242,37);
    }
  }

  // Dining room off the court. Black hexagonal insets on a red terrazzo field.
  const paper='plaster:#deb484', linen='fabric:#fff8ee', russet='stone:#a25945';
  box(russet,1.61,-.125,-4.715,9.78,.121,5.785);
  b.floor(russet,1.59,-4.679,9.51,5.791,.003);
  b.floor(russet,2.185,-1.007,8.48,1.554,.003);
  for(let i=1;i<7;i++){
    const p=panel(i), a=[-2,.003,-1.823];
    b.quad(russet,p(0,.003,-.095),p(1,.003,-.095),a,a);
  }
  b.floor(russet,-1.965,-1.007,.082,1.554,.002);
  for(let i=0;i<19;i++) for(let j=0;j<15;j++){
    const x=-2.867+i*.48+.24*(j%2), z=-.598-.478*j;
    if(x<-2.1 && z>-.96) continue;
    const p=t=>[x+.139*cos(pi*t/3),.006,z+.139*sin(pi*t/3)];
    for(const s of [0,3]) b.quad('#251e23',p(s),p(s+1),p(s+2),p(s+3));
  }
  for(const s of both){
    const x=1.62+s*4.64;
    const a=s>0?-3.9:-5.235, length=s>0?7.34:4.67;
    box(paper,x,.01,a,.074,3.15,length);
    box(oak,x-s*.043,.01,a,.061,.74,length);
    for(const y of [.68,3.026]) box(trim,x-s*.054,y,a,.087,.104,length);
    const z=-4.065+s*1.942;
    box(gold,6.169,1.909,z,.044,.19,.09);
    for(const j of both) {
      line(gold,[[6.155,1.973,z],[6.017,1.89,z+j*.106],[6.017,2.087,z+j*.128]],.011,4);
      b.lathe('glow:#fff1cd',6.017,z+j*.128,2.051,[[.089,0],[.052,.114],[0,.114]],7);
    }
  }
  for(let i=0;i<18;i++) if(i!==14 && i!==15){
    const p=panel(i);
    plane(oak,p,0,.012,1,.913,-.221);
    plane(trim,p,0,.91,1,.986,-.225);
    plane(paper,p,0,.986,1,1.411,-.221);
    if(![1,4,7,9,11,13,16].includes(i)) plane(paper,p,0,1.41,1,2.6,-.221);
    plane(paper,p,0,i===16?2.59:2.182,1,3.072,-.223);
    plane(trim,p,0,3.051,1,3.16,-.235);
  }
  box(oak,2.785,.005,-.646,2.696,3.14,.095);
  for(const x of [1.525,2.159,3.4,4.045]) box(trim,x,.004,-.699,.094,2.769,.095);
  box(trim,2.785,2.736,-.71,2.695,.375,.138);
  box(red,-2.92,0,-7.6,.68,3.18,.2); box(red,-1.613,2.542,-7.6,1.94,.634,.2);
  for(const x of [-2.603,-.63]) box(trim,x,0,-7.628,.112,2.61,.251);
  box(trim,-1.617,2.478,-7.628,2.072,.125,.25);
  box(red,-.198,0,-7.6,.896,3.152,.21); box(red,4.901,0,-7.6,2.8,3.149,.21);
  box(red,1.875,0,-7.6,3.25,1.15,.213); box(red,1.875,2.76,-7.6,3.25,.4,.213);
  box('glass:#c8e3df',1.875,1.15,-7.604,3.25,1.61,.02);
  box(oak,2.826,.005,-7.466,6.996,1.141,.135);
  box(trim,2.826,2.749,-7.476,6.996,.406,.16);
  for(const x of [.25,1.875,3.5]) box(oak,x,1.093,-7.57,.074,1.7,.16);
  box(oak,1.872,1.057,-7.309,3.38,.096,.278);
  for(const s of both){
    const curtain=(i,j)=>[1.875+s*([1.66,1.68,1.875][j]-i*[.55,.396,1.034][j]/12),[.25,1.39,2.87][j],-7.25+.047*(i%2)];
    for(let i=0;i<12;i++) for(const j of [0,1]) b.quad(i%2?'fabric:#c18142':'fabric:#ad682d',
      curtain(i,j),curtain(i+1,j),curtain(i+1,j+1),curtain(i,j+1));
    box(gold,1.875+s*1.467,1.359,-7.206,.462,.056,.068);
  }
  box('fabric:#3c3030',1.65,.032,-6.99,3.928,.433,.533);
  box('fabric:#3c3030',1.65,.45,-7.19,3.928,.501,.133);
  // Seven rows of jewel-coloured ruffles, carved sill and two flower boxes.
  box(trim,6.139,.747,-4.067,.143,1.978,2.85);
  const glass=['glow:#63cdd9','glow:#ffdc95','glow:#de5366','glow:#8b7cc8'];
  for(let i=0;i<12;i++) for(let j=0;j<7;j++){
    const z=-5.407+i*.223,y=.835+j*.255, k=glass[(i+j*2+Math.floor(i/4)+Math.floor(j/3))%4];
    for(const s of both) b.quad(k,[6.072,y,z+.109],[6.033,y,z+.109+s*.106],
      [6.033,y+.255,z+.109+s*.106],[6.072,y+.255,z+.109]);
  }
  for(const z of [-5.41,-4.52,-3.62,-2.733]) box(trim,6.027,.757,z,.095,1.915,.067);
  box(oak,6.05,.728,-4.07,.445,.11,2.976); box('#ece2d2',6.132,2.775,-4.07,.161,.28,1.225);
  box(coal,6.041,2.804,-4.07,.029,.036,1.132);
  for(const s of both) box('tile:#9e4930',5.974,.838,-4.07+s*.856,.201,.232,.719);
  for(let i=0;i<24;i++){
    const [x,y,z]=i<12?[1.064+i*.157,1.17,-7.31]:[5.94,1.12,-4.07+(i<18?-.851:.851)+(i%6-2.5)*.117];
    leaves(x,y,z,.076,.064,.043,5);
    b.disc(i%4?'#b52132':'#f3bf49',x,z,y+.06,.049,.048,.041,5);
  }
  // White leaded shades on drops, with exposed dark ribs and scalloped rims.
  for(const x of [-.35,2.88,4.95]){
    const z=x===2.88?-5.62:-2.75;
    rod(coal,[x,3.16,z],[x,2.55,z]);
    b.lathe('glow:#fff1cd',x,z,2.184,[[.224,.035],[.209,.167],[.088,.311],[.073,.386],[0,.386]],12);
    for(let i=0;i<12;i++){
      const p=(j,y,r=.224)=>[x+r*cos(j*pi/6),y,z+r*sin(j*pi/6)];
      b.quad(honey,p(i,2.219),p(i+.5,2.164),p(i+1,2.219),p(i+.5,2.237));
      if(i%2===0) line(trim,[p(i,2.207),p(i,2.352,.212),p(i,2.555,.074)],.005,4);
    }
  }

  // Two chair patterns: double loops of steamed wood inside, woven armchairs
  // with pink seat pads in the court. Pointed corners hang below the hems.
  const cane='fabric:#b08a54', greens='fabric:#006357';
  function table(x,z,out=false,booth=false) {
    const cloth=out?'fabric:#c31b31':linen,napkin=out?greens:linen,w=out?.48:.613;
    box(cloth,x,.725,z,2*w,.05,.92);
    for(const s of both) for(const [a,d] of [[w,.46],[.46,-w]]){
      const p=(u,v,h)=>a===w?[x+u,h,z+s*v]:[x+s*v,h,z+u];
      for(const j of both) {
        b.quad(cloth,p(0,d,.775),p(a*j,d,.775),p((a+.064)*j,d+.03*Math.sign(d),.392),p(0,d+.013*Math.sign(d),.581));
        if(out) b.quad(greens,p(0,d,.778),p(j*.224,d,.778),p(0,d+.027*Math.sign(d),.57),p(0,d+.027*Math.sign(d),.57));
      }
    }
    if(out) for(const s of both) for(const j of both) {
      b.quad(greens,[x,.778,z],[x,.778,z+j*.46],[x+s*.224,.778,z+j*.46],[x+s*.48,.778,z+j*.217]);
      b.quad(greens,[x,.778,z],[x+s*.48,.778,z+j*.217],[x+s*.48,.778,z],[x,.778,z]);
    }
    for(const s of both) {
      for(const j of both) rod(oak,[x+s*(w-.071),0,z+j*.382],[x+s*(w-.071),.73,z+j*.382],.037,4);
      const X=out?x+s*.307:x, Z=out?z:z+s*.288;
      b.disc('#678368',X,Z,.781,.124,.124,.011,9);
      b.floor(napkin,X,Z,.149,.111,.797);
      for(const j of both) b.floor('metal:#c5b9ab',X+(out?0:j*.141),Z+(out?j*.141:0),out?.162:.017,out?.017:.162,.785);
      const cx=out?X:x+s*.163,cz=out?z+s*.155:Z-s*.098;
      b.lathe('glass:#c5e0e0',cx,cz,.781,[[.045,0],[.041,.056],[.005,.091],[.005,.136],[.033,.143]],6);
      b.floor('#e7e4db',cx,cz,.023,.023,.926);
      if(booth && s<0) continue;
      const a=out?x+s*.715:x,d=out?z:z+s*.709;
      const pt=(u,h,v)=>out?[a+s*v,h,d+u]:[a+u,h,d+s*v];
      for(const j of both) for(const k of both) rod(out?cane:oak,pt(.183*j,.005,.186*k),pt(.146*j,.413,.139*k),.019,4);
      if(out) {
        box(cane,a,.362,d,.44,.066,.475); box('fabric:#c39587',a,.428,d,.419,.042,.448);
        for(const j of both) {
          b.quad(cane,pt(0,.397,.179),pt(j*.237,.397,.16),pt(j*.253,.96,.272),pt(0,.96,.309));
          line(cane,[pt(.231*j,.417,-.19),pt(.231*j,.61,-.19),pt(.231*j,.659,.037),pt(.231*j,.62,.22)],.023,4);
        }
      }else{
        b.disc(trim,a,d,.392,.216,.213,.049,9);
        for(const r of [.119,.207]) {
          const arc=seq(7,i=>pt(-r*cos(i*pi/6),.804+(r*.84-.018)*sin(i*pi/6),.235));
          line(oak,[pt(-.64*r,.43,.143),...arc,pt(.64*r,.43,.143)],r>.2?.019:.013,4);
        }
      }
    }
  }
  for(const [x,z] of inside) table(x,z,false,z<-5 && x<4);
  for(const x of garden) table(x,-10.51,true);

  // Trained tree in the square bed, green lattice and the covered end of the court.
  box(red,-3.046,.01,-10.41,.823,.21,.873);
  box(turf,-3.046,.22,-10.41,.728,.159,.776);
  b.rod('wood:#856651',[-3.048,.29,-10.41],[-3.134,2.69,-10.51],.143,.085,7);
  for(const s of both){
    rod(oak,[-3.107,1.54,-10.46],[-3.1+s*.822,2.419,-10.34],.052);
    b.ball(turf,-3.098+s*.629,2.62,-10.41,1.57,.474,1.097,8);
    leaves(-3.098+s*.629,2.613,-10.41,1.59,.523,1.097,104);
  }
  for(const x of [.13,5.92]){
    box('#284a38',x,0,-10.41,.102,2.69,.105);
    leaves(x,1.834,-10.39,.158,.877,.122,45);
  }
  box('fabric:#bc885b',3,2.651,-10.563,6.294,.047,2.52);
  for(const z of [-11.679,-10.41,-9.438]) box(coal,3,2.58,z,6.24,.081,.072);
  for(let i=0;i<34;i++) for(const s of both) {
    const x=.238+i*.16;
    b.quad('#234837',[x,.16,-11.734],[x+.043,.16,-11.734],[x+s*.653+.043,2.635,-11.734],[x+s*.653,2.635,-11.734]);
  }
  for(const x of [-4.842,1.58,4.52]){
    rod(coal,[x,2.61,-10.5],[x,2.35,-10.5]);
    b.lathe(honey,x,-10.5,2.042,[[.127,0],[.133,.162],[.086,.303],[0,.306]],8);
  }
  for(let i=0;i<15;i++) {
    const u=i/7-1,x=-4.85+u*.846, h=2.304-.324*u*u;
    plane('#234837',(x,y)=>[x,y,-11.76],x-.037,.027,x+.037,h);
    for(let j=0;j<10;j++) b.quad('#234837',[x,.073+j*.191,-11.724],[x+.12,.168+j*.191,-11.724],
      [x+.12,.224+j*.191,-11.724],[x,.129+j*.191,-11.724]);
  }
  for(const x of [-6.022,-3.641]){
    box(oak,x,0,-11.528,.405,.363,.362);
    b.rod(oak,[x,.32,-11.531],[x,1.846,-11.544],.035,.015,4);
    b.ball(turf,x,1.27,-11.531,.248,.835,.244,7);
    leaves(x,1.298,-11.527,.26,.803,.245,58);
  }
}
