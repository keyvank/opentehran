export const section = {
  title: 'Opal from the street corner · curved wings and lantern',
  fa: 'نمای نبش خیابان اپال، بال‌های منحنی و برج نور',
  photos: [
    'https://opalshoppingcenter.com/opal-storage/public/website/images/website-image-1782111686594.webp',
    'https://opalshoppingcenter.com/opal-storage/public/website/images/website-image-1777813573477.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/3/31/Opal_Mall_outside.jpg',
    'https://www.flytoday.ir/blog/wp-content/uploads/2023/07/opal2.jpg',
    'https://780.ir/mag/wp-content/smush-webp/2024/01/مرکز-خرید-اپال-تهران-780x470.jpg.webp',
    'https://safarmarket.com/blog/data/uploaded_files/04ec3bf0b2d6b55e68b1a175.jpg'
  ],
  observed: 'A banded corner drum between two pale street walls, the bronze louvred corner beside the OPAL lettering, bowed blue curtain walls, a planted gap below the high glazed link, a projecting stone fin and a lit circular crown.',
  estimated: 'Heights and radii scaled from window bays and street furniture; the hidden rear volumes, crown supports and street grade are simplified. Lighting freezes a warm frame of the changing façade display.',
  camera: [66.5, 3.6, 84.5], target: [-2, 36, 0]
};

export function draw(b, sign) {
  const limestone='stone:#e6d5bd', shade='stone:#b49e85', pale='stone:#f3e4cb', bronze='metal:#725542';
  const ink='metal:#152330', frame='metal:#283843', gold='glow:#ffbd63', ice='glow:#e3f7ff', pi=Math.PI;
  const box=(...a)=>b.box(...a), quad=(...a)=>b.quad(...a);
  const joint=(x,y,z,dx,dz)=>quad('stone:#c1b09c',[x,y,z],[x+dx,y,z+dz],[x+dx,y+.035,z+dz],[x,y+.035,z]);
  // Each run gives centre X,Z, first and last azimuth, and number of bays.
  const pt=([x,z,a,c,n],i,r,h)=>[x+r*Math.sin(a+(c-a)*i/n),h,z+r*Math.cos(a+(c-a)*i/n)];
  function sweep(run,r,y,h,key,depth=0) {
    for(let i=0;i<run[4];i++){
      const p=(j,H,R=r)=>pt(run,i+j,R,y+H);
      quad(key,p(0,0),p(1,0),p(1,h),p(0,h));
      if(depth) for(const H of [0,h]) quad(H?key:shade,p(0,H),p(1,H),p(1,H,r-depth),p(0,H,r-depth));
    }
  }
  function windows(run,r,y,rows,step) {
    for(let j=0;j<rows;j++){
      const base=y+step*j;
      sweep(run,r,base,step*.24,ink);
      for(let i=0;i<run[4];i++){
        const k=(i*17+j*31+i*j)%13, p=(u,v,d)=>pt(run,i+u,r+d,base+v*step);
        const panel=(m,u,v,a,c,d)=>quad(m,p(u,v,d),p(a,v,d),p(a,c,d),p(u,c,d));
        panel(['#47647a','#638395','#7e9da9','#4f7a94','#285273'][k%5],0,.16,1,1.08,-.38);
        if(k>1) panel(k===9?'glow:#ffde9a':ice,.42,.76,.55,.799,-.16);
        panel('glass:#699aba',0,.24,1,1,0);
        panel(frame,0,.24,.055,1,.028);
        panel(ink,0,.795,1,.817,.045);
      }
    }
  }
  function coves(run,r,start,heights) {
    for(const [i,h] of heights.entries()){
      const R=r-.16*(i%2);
      sweep(run,R,start,h-.17,limestone,.55);
      sweep(run,R-.19,start+h-.17,.17,gold);
      start+=h;
    }
  }
  // Horizontal blades on both faces of the corner screens; a travelling amber highlight.
  function blades(x,z,w,d,y,h,n) {
    box(bronze,x-w/2,y,z-d/2,w,h,d);
    for(let i=0;i<n;i++) for(let side=0;side<2;side++){
      const p=(u,v,t)=>side?[x+t,v,z-u*d]:[x-(1-u)*w,v,z+t], H=y+h*i/n;
      quad(shade,p(0,H+.05,.03),p(1,H+.05,.03),p(1,H+.16,.23),p(0,H+.16,.23));
      const count=w<4||x<0?1:3;
      for(let a=0;a<count;a++){
        const k=Math.cos(i*.175-(a+3*side)*.52+1.6*Math.sin(i*.08));
        const m=k>.82?'glow:#ffdeb6':k>.22?'glow:#ee9161':k>-.3?'glow:#c56740':bronze;
        quad(m,p(a/count,H+.16,.23),p((a+1)/count,H+.16,.23),p((a+1)/count,H+.25,.23),p(a/count,H+.25,.23));
      }
    }
  }
  // Dark upper block behind the two lobes; continuous narrow return on the far street.
  box('metal:#173043',-20.5,0,-12,45,75,60);
  for(let i=0;i<21;i++) box(frame,1.99,48,-41+i*2.9,.12,27,.085);
  for(let i=0;i<6;i++) box(ink,-20.4,53+i*4,-11.9,45.05,.11,60.05);
  box(limestone,-45.5,0,0,5,74,34);
  box(shade,-48.3,0,-5,1,71,22);
  box(limestone,-44,0,24,16,15,12);
  blades(-36,28,12,11,15,43,86);
  sign(-44,9,30.1,10,2.4,'','Hyperstar','transparent','#127755');
  const left=[-20,14,-.91,.115,19], cheek=[-20,14,.115,1.02,13];
  b.disc(shade,-20,14,0,22.95,22.95,58.4,56);
  sweep(left,23.5,0,12,limestone,.95);
  windows(left,23.5,12,8,5.25);
  sweep(left,23.6,54,1,pale,1);
  sweep(left,23.3,55,2.4,ink);
  sweep(left,23.65,57.4,1.15,limestone,1);
  sweep(cheek,23.5,0,9.85,limestone,.8);
  sweep(cheek,23.5,9.85,2.15,ink);
  sweep([-20,14,.18,.425,5],23.62,2.7,4.4,frame);
  sweep([-20,14,.19,.415,5],23.67,2.95,3.9,ice);
  coves(cheek,23.5,12,Array(8).fill(5.25));
  sweep(cheek,23.6,54,4.55,limestone,1);
  sweep([-20,14,.43,.78,6],23.63,55.55,1.5,frame);
  box(limestone,-3,0,16.3,14,59.7,31.4);
  blades(4.2,32,8.2,8,21,38.7,92);
  // The cut-out between the right wing and the high bridge opens onto a planted terrace.
  const link=[7.5,-22,-.112,.927,26], east=[7.5,-22,.955,1.76,16], end=[7.5,-22,1.76,2.22,8];
  box(shade,17,0,-23,30,55,37);
  sweep(link,31.36,0,41.5,ink,30);
  windows(link,32,14.5,5,5.4);
  sweep(link,32.25,41.5,1.05,limestone,31);
  windows(link,20,42.55,1,4.65);
  sweep(link,32.3,47.2,.82,pale,14);
  // Lit reveal in the underside of the glazed link.
  for(let i=8;i<17;i++){
    const p=(u,r)=>pt(link,i+u,r,47.16);
    quad('glow:#99c5dc',p(.03,23),p(.97,23),p(.97,28),p(.03,28));
  }
  windows(link,32,48.02,1,5.4);
  sweep(link,32.3,53.42,.98,limestone,14);
  for(let i=1;i<26;i+=2){
    const [x,y,z]=pt(link,i,31.35,42.55);
    b.disc(bronze,x,z,y,.32,.32,.46,6);
    b.rod(bronze,[x,y+.4,z],[x,y+1.1,z],.085,.06,4);
    b.ball(i%4===1?'#566131':'#364929',x,y+1.16,z,.57,.45,.54,5);
  }
  sweep(east,32,0,10.5,shade,31);
  sweep(east,30,10.5,3.6,ink);
  for(let i=1;i<16;i+=4){
    const [x,,z]=pt(east,i,31.85,0);
    b.disc(pale,x,z,10.5,.48,.48,4.1,9);
  }
  sweep(east,32.3,14.1,.4,pale,4);
  windows(east,32,14.5,7,5.56);
  sweep(east,32,53.42,1.05,limestone,5);
  sweep(east,30.8,54.47,2.75,ink);
  sweep(east,32.25,57.22,1.4,limestone,31);
  coves(end,32,0,[14.5,...Array(7).fill(5.56),5.2]);
  box(pale,34,0,-10.65,3.8,59.9,18.3);
  box(shade,35.94,14,-4.2,.1,41,2.65);
  for(let j=0;j<7;j++) box(frame,36.03,14.5+j*5.56,-4,.09,4.98,1.85);
  // Two narrow strips rise to the round platform above the bridge.
  b.disc(limestone,7,-1,50,7.5,9,26.8,26);
  box(pale,6,54,6,4,22,6);
  blades(7.5,9.3,3.6,2.2,54.4,22.4,50);
  blades(14.55,.6,2,2.45,54.4,22,48);
  b.lathe(shade,7,-1,75,[[4,0],[6,2.5],[10.8,4.1],[10.8,5]],40);
  b.disc(gold,7,-1,79.18,10.93,10.93,.35,48);
  const ring=[7,-1,0,2*pi,48];
  sweep(ring,12.6,79.9,.45,bronze,1.86);
  for(let i=0;i<48;i++){
    const tip=pt(ring,i,12.65,80);
    if(i%3===0) b.rod(gold,pt(ring,i,10.77,79.3),tip,.115,.115,5);
    b.disc(ice,tip[0],tip[2],80.31,.13,.13,.28,5);
  }
  // Low corner walls, recessed shop glazing, interleaved cove bands.
  box(limestone,7.5,0,21,35,21,24.8);
  box(limestone,30.5,0,9.7,11,21,25.4);
  const door=[25,22.4,0,pi/2,16];
  sweep(door,10.48,5.9,15.1,shade,10);
  coves(door,11,5.9,[2,2.5,2.7,1.8,2.65,1.85,1.6]);
  sweep(door,11.02,5.48,.42,ice,10.95);
  windows(door,9.9,1.43,1,4.05);
  for(let i=0;i<9;i++) sweep(door,15-i*.4,i*.16,.16,i%2?shade:'stone:#9b8e7c',i===8?11.7:.4);
  for(let i=0;i<34;i++){
    const y=.5+i*.61;
    joint(-10,y,33.43,35,0);
    joint(36.03,y,-3,0,25.4);
    joint(4.03,21.5+i*1.1,9,0,15);
  }
  box(shade,7.5,0,33.45,35,1.26,.14);
  box(shade,36.03,0,9.7,.14,1.26,25.4);
  // Five overlapping petals, drawn on the two perpendicular sign walls.
  function emblem(x,y,z,s) {
    ['#abe280','#ffe98d','#41c5fa','#fff066','#cf6ac3'].forEach((col,j)=>{
      const tip=[-1.6,-1.62,-.8,1.55,.64][j], h=[.85,1.45,2.9,1.95,2.4][j];
      const p=(u,d,t=Math.sin(pi*u)+.01)=>[x+j*.026,y+s*(u*h+.22*d*t),z-s*(tip*u+d*.54*t)];
      for(let i=0;i<7;i++) quad('glow:'+col,p(i/7,-1),p(i/7,1),p((i+1)/7,1),p((i+1)/7,-1));
    });
  }
  emblem(4.18,51.25,18.3,1.78);
  sign(4.37,49.34,18.3,8.85,3.3,'','OPAL','transparent','#e1faff',pi/2);
  sign(4.37,47.56,18.3,8.85,1.02,'','SHOPPING CENTER','transparent','#bcf3ff',pi/2);
  emblem(36.15,17.84,20.2,.89);
  sign(36.3,16.48,15.95,12.85,2.85,'مرکز تجاری اپال','','transparent','#5551cf',pi/2);
  sign(10,11,33.56,10.5,2.25,'هایپراستار','','transparent','#109c97');
  sign(7.6,9.56,33.56,4.45,1.33,'مارکت','','transparent','#cb4040');
  for(const s of [-1,1]) {
    const x=3.33+.53*s, z=33.54+s*.02;
    quad(s<0?'#d6454a':'#139b98',[x-.94,10.7,z],[x,11.6,z],[x+.94,10.7,z],[x,9.8,z]);
  }
  // Corner approach: dark kerb, pedestrian stripes, twin street fittings and clipped planting.
  box('concrete:#50525a',0,-.52,0,210,.34,210);
  box('concrete:#a6a199',-7,-.18,-5,102,.18,94);
  for(let i=-9;i<=8;i++) b.floor('#efebe1',i*8,49,4,.18,-.171);
  for(let i=0;i<8;i++) b.floor('#e1ded4',45.3+i*1.6,39,.79,5.6,-.168);
  for(let i=0;i<19;i++){
    const x=i<12?-48+i*7.4:42, z=i<12?40:32-(i-12)*6;
    b.floor('#827e79',x-.28,z-.33,.8,1,.012);
    box(frame,x,0,z,.21,5.4,.21);
    for(const d of [-1,1]){
      box(frame,x+d*.38,5.22,z,.83,.18,.39);
      box(ice,x+d*.55,5.14,z,.45,.09,.35);
    }
    if(i%3===1){
      box(ink,x-.85,0,z-.9,1.45,.72,1.45);
      b.ball('#52632b',x-.85,.89,z-.9,.92,.59,.85,7);
    }
  }
  for(const [x,z] of [[22,36],[23.6,36],[38.7,20.8],[38.7,19.1]]){
    box(frame,x,0,z,1.34,.73,1.34);
    b.rod('wood:#815d3b',[x,.73,z],[x,4.72,z],.17,.11,6);
    for(let i=0;i<12;i++){
      const leaf=(a,r,h)=>[x+r*Math.cos(a),h,z+r*Math.sin(a)], a=i*pi/6;
      quad(i%2?'#627135':'#4a592b',leaf(a,.03,4.68),leaf(a-.32,.78,5),leaf(a,1.5,4.29+i%3*.24),leaf(a+.32,.78,5));
    }
  }
}
