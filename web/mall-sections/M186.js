// Pasaj-e Ghaem, Tajrish — upper gallery curve, steel/glass balustrade and waiting bench.
// Viewed in Balad poi_photo-280025 (target/mallrefs/ghaem/3.jpg); context from 280026/280027/3304544.
export const section = {
  title: 'Upper galleries · curved balustrade, waiting bench and clerestory slots',
  fa: 'طبقات بالا · نردهٔ فلزی و شیشه‌ای، نیمکت انتظار و پنجره‌های زیر سقف',
  photos: [
    // Balad gallery: https://balad.ir/p/پاساژ-قائم-tehran-nei-tajrish_shopping-mall-47dyqRwkHAfNDn/gallery
    // poi_photo-280025 = 47dyqRwkHAfNDn-5a5dde1e9a594b90b9fc2f749cc8abfa.png (main view)
    // poi_photo-280026 = 47dyqRwkHAfNDn-572dd4bce6764d1d839c69132b6cc4b5.jpg (guard detail)
    // poi_photo-280027 = 47dyqRwkHAfNDn-613bc3030e114ccb866e38d1a6afe54b.png (upper gallery turn)
    // poi_photo-3304544 = 5fe01494e22443caad714a5e3249d2ec-image_pickerc0926bd6-e408-4230-9716-844cbdc0fc94.jpg (curve)
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-5a5dde1e9a594b90b9fc2f749cc8abfa.png',
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-572dd4bce6764d1d839c69132b6cc4b5.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-613bc3030e114ccb866e38d1a6afe54b.png',
    'https://cdn.balad.ir/crowd-images/all/original/5fe01494e22443caad714a5e3249d2ec-image_pickerc0926bd6-e408-4230-9716-844cbdc0fc94.jpg'
  ],
  observed: 'Upper-floor walks wrap a rectangular floor opening lined with brushed stainless posts, paired tubular rails and clear glass panels. The far side houses warm art and print shops under a sweeping white curved wall with a row of small dark clerestory slots. Pale marble paving with grey joints, a leaning carved-gilt frame on the left, large monochrome portrait canvases near the right pier, a gridded black-and-white photo window, and a row of three perforated steel waiting chairs beside the front rail.',
  estimated: 'Wide-angle study from the gallery end. Bay spacing, shop depths, lower-floor shelves, photo-grid cells, sitters and the abstract portrait/canvas imagery are compressed or approximated from the photos; the blurred fascia marks are left unlettered. Lower gallery level and ceiling above are suggested only where the well reveals them.',
  camera: [-2.2, 1.65, 5.25],
  target: [.35, 1.95, -1.6]
};

export function draw(b, sign) {
  const white='plaster:#f4f1e9', shade='plaster:#ddd6ca', deep='plaster:#c9c1b4';
  const marble=['stone:#ebe5da','stone:#e3ddd1','stone:#f0ece3','stone:#ddd7cb','stone:#e7e0d4'];
  const steel='metal:#c8cac9', bright='metal:#f1f2ef', dull='metal:#898d8e', copper='metal:#9b6e44';
  const glass='glass:#a7c1c5', darkGlass='glass:#62696c', gap='stone:#8b867d';
  const wood='wood:#c39a6e', darkWood='wood:#4a2f22', gold='metal:#d0a45a', dark='#25242a';
  const warm='glow:#ffe9c4', lamp='glow:#fff8e6', cool='glow:#f4fbff';
  const q=(m,a,c,d,e)=>b.quad(m,a,c,d,e), box=(...a)=>b.box(...a), rod=(...a)=>b.rod(...a);
  const flat=(m,x,y,z,w,h)=>q(m,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  let seed=186; const rnd=()=>((seed=seed*16807%2147483647)/2147483647);

  // Marble paving around the opening; narrow grey joints read as individual stone tiles.
  const x0=-.75,x1=2.45,z0=-.9,z1=2.05;
  box('stone:#a39c91',-2.6,-.20,.8,3.7,.19,9.7);
  box('stone:#a39c91',3.42,-.20,.8,2.0,.19,9.7);
  box('stone:#a39c91',.85,-.20,-2.45,3.3,.19,3.2);
  box('stone:#a39c91',.85,-.20,3.82,3.3,.19,3.6);
  function tiles(xa,xb,za,zb,y=0){
    const step=.56;
    for(let x=xa;x<xb-.001;x+=step){ const xe=Math.min(xb,x+step);
      for(let z=za;z<zb-.001;z+=step){ const ze=Math.min(zb,z+step);
        b.floor(marble[Math.floor(rnd()*marble.length)],(x+xe)/2,(z+ze)/2,xe-x-.006,ze-z-.006,y);
      }
    }
  }
  tiles(-4.38,-.75,-4.0,5.55); tiles(-.75,2.45,-4.0,-.9);
  tiles(2.45,4.38,-4.0,5.55); tiles(-.75,2.45,2.05,5.55);
  // rim nosing and inner well lining on both levels
  for(const [cx,cz,w,d] of [[(x0+x1)/2,z0,x1-x0+.18,.18],[(x0+x1)/2,z1,x1-x0+.18,.18],
    [x0,(z0+z1)/2,.18,z1-z0],[x1,(z0+z1)/2,.18,z1-z0]])
    box('stone:#d8d1c5',cx,.0,cz,w,.042,d);
  box(shade,x0-.045,-3.58,(z0+z1)/2,.09,3.54,z1-z0+.18);
  box(shade,x1+.045,-3.58,(z0+z1)/2,.09,3.54,z1-z0+.18);
  box(shade,(x0+x1)/2,-3.58,z0-.045,x1-x0,.09,3.54);
  box(shade,(x0+x1)/2,-3.58,z1+.045,x1-x0,.09,3.54);
  // Lower floor glimpsed through the well: lit shelves, pastel stock and a gold-lit column.
  box('stone:#b7afa1',(x0+x1)/2,-3.78,(z0+z1)/2,x1-x0,.19,z1-z0);
  tiles(x0+.05,x1-.05,z0+.05,z1-.05,-3.58);
  box('plaster:#e7d7bc',.85,-3.45,z0+.16,x1-x0,2.7,.10);
  for(const yy of [-3.16,-2.62,-2.08,-1.54]) box(wood,.85,yy,z0+.245,3.05,.055,.22);
  const stock=['#e79aae','#8fc7c4','#e7cf6f','#f1e7d0','#c47c9a','#7fa6c9'];
  for(let r=0;r<3;r++) for(let c=0;c<15;c++){
    if(rnd()<.18) continue;
    box(stock[(r*5+c*3)%stock.length],-.57+c*.195,-3.13+r*.54,z0+.25,.12,.22+rnd()*.08,.12);
  }
  box(warm,x0+.16,-3.5,(z0+z1)/2,.035,2.4,z1-z0-.32);
  box(warm,x1-.16,-3.5,(z0+z1)/2,.035,2.4,z1-z0-.32);
  box('metal:#c09a58',x1-.42,-3.58,z0+.35,.28,2.95,.28);
  for(const zz of [-.45,.48,1.38]) { box(warm,x1-.43,-1.8,zz,.05,1.1,.07); }

  // Balustrade: square stainless posts, paired bright tubes, glass infill, shoe channel.
  const map=new Map(), key=(x,z)=>`${x.toFixed(3)}:${z.toFixed(3)}`;
  const edgePosts=[];
  function edge(axis,fixed,a,c){
    const pts=[]; const n=axis==='z'?3:4;
    for(let i=0;i<=n;i++){ const t=a+(c-a)*i/n, x=axis==='z'?fixed:t, z=axis==='z'?t:fixed;
      pts.push([x,z]); if(!map.has(key(x,z))) map.set(key(x,z),[x,z]);
    }
    edgePosts.push({axis,fixed,a,c,pts});
  }
  edge('z',x0,z0,z1); edge('z',x1,z0,z1); edge('x',z0,x0,x1); edge('x',z1,x0,x1);
  const base=.042;
  for(const [px,pz] of map.values()) {
    box(steel,px,base,pz,.046,1.08,.046);
    box(bright,px,base+1.08,pz,.056,.016,.056);
    box(dull,px,base,pz,.082,.03,.082);
  }
  for(const e of edgePosts){
    for(let i=0;i<e.pts.length-1;i++){
      const [ax,az]=e.pts[i], [cx,cz]=e.pts[i+1];
      if(e.axis==='z'){
        rod(bright,[e.fixed,1.085,az+.02], [e.fixed,1.085,cz-.02],.022,.022,7);
        rod(steel,[e.fixed,.80,az+.02],[e.fixed,.80,cz-.02],.019,.019,7);
        q(glass,[e.fixed,.085,az+.045],[e.fixed,.085,cz-.045],[e.fixed,.762,cz-.045],[e.fixed,.762,az+.045]);
        box(dull,e.fixed,base+.008,(az+cz)/2,.078,.052,Math.abs(cz-az)-.06);
        box(steel,e.fixed,.78,(az+cz)/2,.065,.036,.085);
      }else{
        rod(bright,[ax+.02,1.085,e.fixed],[cx-.02,1.085,e.fixed],.022,.022,7);
        rod(steel,[ax+.02,.80,e.fixed],[cx-.02,.80,e.fixed],.019,.019,7);
        q(glass,[ax+.045,.085,e.fixed],[cx-.045,.085,e.fixed],[cx-.045,.762,e.fixed],[ax+.045,.762,e.fixed]);
        box(dull,(ax+cx)/2,base+.008,e.fixed,Math.abs(cx-ax)-.06,.052,.078);
        box(steel,(ax+cx)/2,.78,e.fixed,.085,.036,.065);
      }
    }
  }
  for(const [px,pz] of [[x0,z0],[x0,z1],[x1,z0],[x1,z1],[(x0+x1)/2,z0],[(x0+x1)/2,z1]]){
    b.ball(bright,px,1.085,pz,.023,.023,.023,8);
    b.ball(steel,px,.80,pz,.020,.020,.020,8);
  }

  // Three linked perforated stainless waiting chairs on the near gallery edge.
  function chair(cx,cz,shadeShift){
    const shell='metal:#d3d5d4', tube='metal:#c5c8c8', hole='#5b5f61';
    for(const sx of [-1,1]){
      const x=cx+sx*.245;
      rod(tube,[x,.02,cz-.19],[x,.61,cz-.17],.016);
      rod(tube,[x,.02,cz+.23],[x,.64,cz+.19],.016);
      rod(tube,[x,.425,cz-.19],[x,.435,cz+.20],.012);
      rod(tube,[x,.62,cz-.185],[x,.665,cz+.14],.016);
      rod(tube,[x,.665,cz+.14],[x,.90,cz+.33],.015);
      box('metal:#8f9394',x,.635,cz+.02,.035,.022,.24);
    }
    box(tube,cx,.255,cz+.02,1.02,.055,.055);
    // curved seat pan and rolled front edge
    for(let k=0;k<4;k++){
      const za=cz-.19+k*.102, zb=za+.10, ya=.447-.008*Math.abs(k-1.5), yb=.449-.008*Math.abs(k-1.5);
      q(shell,[cx-.245,ya,za],[cx+.245,ya,za],[cx+.245,yb,zb],[cx-.245,yb,zb]);
    }
    rod(tube,[cx-.245,.445,cz-.195],[cx+.245,.445,cz-.195],.014);
    rod(tube,[cx-.245,.452,cz+.20],[cx+.245,.452,cz+.20],.014);
    // reclined perforated back shell, rounded corners and perimeter tube
    const P=(u,v)=>[cx+u*.25,.465+v*.465,cz+.19+v*.155];
    q(shell,P(-1,0),P(1,0),P(1,1),P(-1,1));
    rod(tube,P(-1,0),P(-1,1),.016);
    rod(tube,P(1,0),P(1,1),.016);
    rod(tube,P(-1,1),P(1,1),.019);
    rod(tube,P(-.93,.985),P(.93,.985),.011);
    for(let r=0;r<9;r++) for(let c=0;c<11;c++){
      if((r===0||r===8)&&(c===0||c===10)) continue;
      const u=-.78+c*.156, v=.10+r*.098, x=cx+u*.25, y=.465+v*.465+.008,
            z=cz+.19+v*.155+.008, dx=.0085+shadeShift*.0008, dy=.011;
      q(hole,[x-dx,y-dy,z],[x+dx,y-dy,z],[x+dx,y+dy,z],[x-dx,y+dy,z]);
    }
    for(let r=0;r<5;r++) for(let c=0;c<9;c++){
      const x=cx-.20+c*.05, z=cz-.15+r*.07, y=.452;
      q(hole,[x-.008,y,z-.009],[x+.008,y,z-.009],[x+.008,y,z+.009],[x-.008,y,z+.009]);
    }
  }
  chair(.72,2.78,0); chair(1.33,2.78,1); chair(1.94,2.78,0);

  // Curved white upper wall with a continuous row of small dark clerestory slots.
  const wallZ=x=>-4.35+.75*Math.pow(x/4.4,2);
  const seg=18;
  for(let i=0;i<seg;i++){
    const xa=-4.4+8.8*i/seg, xb=-4.4+8.8*(i+1)/seg;
    q(white,[xa,2.95,wallZ(xa)],[xb,2.95,wallZ(xb)],[xb,6.32,wallZ(xb)],[xa,6.32,wallZ(xa)]);
  }
  for(let i=0;i<seg;i++){
    const xa=-4.4+8.8*i/seg, xb=-4.4+8.8*(i+1)/seg;
    q(shade,[xa,2.95,wallZ(xa)+.035],[xb,2.95,wallZ(xb)+.035],[xb,3.28,wallZ(xb)+.035],[xa,3.28,wallZ(xa)+.035]);
    q(white,[xa,4.31,wallZ(xa)+.02],[xb,4.31,wallZ(xb)+.02],[xb,4.93,wallZ(xb)+.02],[xa,4.93,wallZ(xa)+.02]);
  }
  const wq=(m,xa,xb,ya,yb,off)=>q(m,[xa,ya,wallZ(xa)+off],[xb,ya,wallZ(xb)+off],
    [xb,yb,wallZ(xb)+off],[xa,yb,wallZ(xa)+off]);
  for(let k=-6;k<=6;k++){
    const xc=k*.55, w=.43, y=4.49, h=.345, xa=xc-w/2, xb=xc+w/2;
    wq(white,xa-.035,xb+.035,y-.035,y+h+.035,.045);
    wq(k%3===0?'glass:#858d8f':darkGlass,xa,xb,y,y+h,.060);
    wq('glass:#b9c9cb',xa+.04,xb-.04,y+.05,y+.19,.070);
    box(steel,xc,y-.052,wallZ(xc)+.035,w+.095,.022,.13);
  }
  box(white,0,6.30,0,8.8,.16,9.8);
  for(const [lx,lz] of [[-2.4,3.2],[-.4,3.2],[1.7,3.2],[-3,1.1],[1.9,.6],[-1,-2.4],[2.9,-2.5]]){
    b.disc(dull,lx,lz,6.285,.105,.105,.018,12);
    b.disc(lamp,lx,lz,6.282,.082,.082,.007,12);
  }

  // Side walls and rear enclosure.
  box(white,-4.42,0,0,.14,6.35,9.8);
  box(white,4.42,0,0,.14,6.35,9.8);
  box(shade,0,0,5.62,8.9,6.35,.14);
  box(white,0,3.04,-3.33,8.8,.42,.58);
  for(const lx of [-3.2,-1.3,.65,2.7]){
    b.disc(dull,lx,-3.28,3.014,.085,.085,.03,12);
    b.disc(warm,lx,-3.28,3.012,.063,.063,.008,12);
  }

  // Back shops: white piers frame the left craft/frame shop, centre art studio and right print wall.
  for(const px of [-4.33,-1.72,1.77,4.33]) box(white,px,0,-3.35,.34,3.06,.68);
  box('plaster:#e7d5b8',-2.95,0,-4.27,2.6,3.02,.12);
  box('plaster:#f0e5d3',-2.95,2.92,-3.72,2.6,.14,1.36);
  box(wood,-2.95,.0,-3.72,2.5,.03,1.1);
  box(glass,-2.95,.25,-3.18,2.35,2.55,.012);
  box(warm,-2.95,2.82,-3.42,2.35,.05,.08);
  for(const [fx,fy,fw,fh] of [[-3.55,1.72,1.0,.75],[-2.55,1.82,.7,.9],[-3.2,.7,1.25,.65]]){
    flat(gold,fx,fy,-4.195,fw+.14,fh+.14); flat('wood:#3b2a23',fx,fy+.04,-4.185,fw,fh);
    flat(['#c8874e','#8f5a3f','#d8b47a'][Math.floor(rnd()*3)],fx,fy+.09,-4.178,fw-.14,fh-.14);
  }
  box(warm,-3.7,1.4,-4.16,.04,1.2,.05); box(warm,-2.15,1.4,-4.16,.04,1.2,.05);

  // Leaning carved-gilt frame against the left wall (extreme left of the photo).
  function leanFrame(zc,w,h,mb){
    const bw=.055;
    const Bx=-3.84, Tx=-4.14, yb=.02, yt=h;
    const P=(s,t)=>[Bx+(Tx-Bx)*t, yb+(yt-yb)*t, zc+s];
    q(mb,P(-w/2,0),P(w/2,0),P(w/2,1),P(-w/2,1));
    const inW=.13;
    q('stone:#e8dfce',P(-w/2+inW,.07),P(w/2-inW,.07),P(w/2-inW,.95),P(-w/2+inW,.95));
    q('wood:#7a5c45',P(-w/2+inW,.07),P(-w/2+inW+bw,.12),P(-w/2+inW+bw,.92),P(-w/2+inW,.95));
    q('wood:#7a5c45',P(w/2-inW-bw,.07),P(w/2-inW,.07),P(w/2-inW,.95),P(w/2-inW-bw,.92));
  }
  leanFrame(-1.42,1.18,1.68,'metal:#b8924f');
  leanFrame(-2.62,.86,1.3,'wood:#7e5633');

  // Centre art studio: warm interior, salon-style canvases, sunburst, easel and stool.
  box('plaster:#eddfc9',-0.0,0,-4.31,3.35,3.02,.10);
  box('wood:#b78a5c',0,.0,-3.68,3.3,.035,1.22);
  box(white,0,2.86,-3.62,3.3,.14,1.3);
  box(warm,-.6,2.82,-3.9,.06,.04,1.2); box(warm,1.0,2.82,-3.9,.06,.04,1.2);
  const canvas=['#c96838','#e0a045','#9d3f2c','#d98c45','#7a4b35','#e6c27a'];
  for(const [cx,cy,cw,ch,k] of [[-.92,1.72,1.0,.68,0],[.22,1.66,.82,.74,1],[1.18,.98,.55,.72,4],[-1.1,.82,.45,.55,2],
    [.02,.88,.46,.6,5],[1.03,1.8,.6,.5,3],[-.1,2.47,.55,.3,1]]){
    flat('wood:#5c3c2a',cx,cy-.04,-4.245,cw+.08,ch+.08);
    flat(canvas[k],cx,cy,-4.232,cw,ch);
    flat('#f3d6a0',cx-.1,cy+.12,-4.225,cw*.35,ch*.3);
    flat('#7d3d2b',cx+cw*.18,cy+.06,-4.222,cw*.25,ch*.42);
  }
  b.ball(gold,1.16,1.76,-4.18,.34,.34,.06,16);
  b.ball('wood:#7b4a2b',1.16,1.76,-4.155,.20,.20,.04,12);
  box('metal:#c7a75d',-.05,1.02,-3.75,.05,.025,1.1);
  // easel with dark board
  for(const dx of [-.25,.25]){
    rod(wood,[dx,0,-3.42],[dx*.35,1.32,-3.66],.017);
    rod(wood,[dx*.35,1.32,-3.66],[dx*.1,1.55,-3.7],.015);
  }
  q('#2d2b2e',[-.2,1.02,-3.62],[.22,1.02,-3.62],[.17,1.48,-3.66],[-.25,1.48,-3.66]);
  box(wood,-.04,1.0,-3.62,.52,.03,.12);
  // stool
  b.disc(wood,-1.18,-3.42,.42,.19,.19,.045,14);
  for(const a of [0,1,2]){
    const t=a*2.094, x=-1.18+.14*Math.cos(t), z=-3.42+.14*Math.sin(t);
    rod('metal:#aeb1b0',[x,.01,z],[-1.18,.42,-3.42],.013);
  }

  // Two large monochrome portrait canvases leaning near the right pier.
  function portrait(cx,cz,w,h,tilt,style){
    const zb=cz-tilt, zt=cz;
    const P=(u,v)=>[cx+u*w/2,.02+v*h,zb+(zt-zb)*v];
    q('wood:#e5dfd2',P(-1,0),P(1,0),P(1,1),P(-1,1));
    q('#242529',P(-.94,.03),P(.94,.03),P(.94,.97),P(-.94,.97));
    // tonal face built from flat grey patches
    const face='stone:#bfbcb4', lightf='stone:#dedbd3', shadow='stone:#6d6d6e';
    q(face,P(-.34,.38),P(.34,.38),P(.27,.71),P(-.27,.71));
    q(lightf,P(-.24,.43),P(-.02,.43),P(-.04,.61),P(-.22,.61));
    q(shadow,P(.05,.44),P(.22,.44),P(.20,.62),P(.06,.62));
    q('#2c2b2d',P(-.46,.70),P(.46,.70),P(.38,.92),P(-.38,.92));
    q(face,P(-.2,.30),P(.2,.30),P(.17,.41),P(-.17,.41));
    if(style===0){
      q('#383739',P(-.27,.58),P(-.09,.58),P(-.09,.66),P(-.26,.66));
      q('#383739',P(.09,.58),P(.27,.58),P(.26,.66),P(.09,.66));
      q('#5e5957',P(-.12,.34),P(.12,.34),P(.09,.37),P(-.1,.37));
      q(lightf,P(-.37,.02),P(.38,.02),P(.30,.28),P(-.29,.28));
    }else{
      q('#1e1d20',P(-.45,.05),P(-.48,.95),P(-.33,.95),P(-.31,.05));
      q('#1e1d20',P(.36,.05),P(.33,.95),P(.48,.95),P(.46,.05));
      q('#4a4747',P(-.26,.55),P(-.06,.55),P(-.07,.60),P(-.25,.60));
      q('#4a4747',P(.08,.55),P(.27,.55),P(.26,.60),P(.09,.60));
      q('#6f605c',P(-.11,.37),P(.12,.37),P(.10,.41),P(-.10,.41));
    }
  }
  portrait(1.02,-2.65,.82,1.55,.15,0);
  portrait(1.63,-2.5,.9,1.7,.18,1);

  // Right print-shop wall: white-framed grid of small black-and-white prints, one wide view.
  box('wood:#2b2b2d',3.08,.32,-3.17,2.02,2.48,.12);
  box(white,3.08,.28,-3.08,2.10,.08,.16); box(white,3.08,2.78,-3.08,2.10,.08,.16);
  box(white,2.08,.32,-3.08,.09,2.48,.16); box(white,4.08,.32,-3.08,.09,2.48,.16);
  const gx=7,gy=5;
  for(let r=0;r<gy;r++) for(let c=0;c<gx;c++){
    if(c===3&&(r===2||r===3)) continue;
    const x=2.27+c*.23, y=.44+r*.47, w=.19, h=.40;
    const tone=['#d6d5d2','#8d8e8f','#b9b9b6','#5d6063','#e3e1dc','#737678'][Math.floor(rnd()*6)];
    flat(tone,x,y,-3.10,w,h);
    flat('#f2f1ed',x-.03,y+.21,-3.095,w*.55,h*.12);
    flat('#44474a',x+w*.18,y-.03,-3.092,w*.25,h*.18);
  }
  flat('#54575a',3.08,1.02,-3.085,.46,1.05);
  flat('#deddd9',3.0,1.68,-3.08,.32,.14);
  flat('#bfc0be',3.16,1.38,-3.078,.22,.32);
  flat('#777a7c',3.02,1.14,-3.076,.2,.18);
  box(warm,3.08,2.80,-3.32,1.95,.04,.12);

  // Small display case and floor light strip by the left pier.
  box(dark,-1.72,.0,-2.72,.42,.78,.34);
  box(glass,-1.72,.79,-2.72,.4,.04,.32);
  box(warm,-1.72,.74,-2.54,.32,.03,.015);
  box(warm,3.7,.02,-2.95,.5,.025,.06);
}
