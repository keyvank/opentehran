// Balad 7mhzdHWaOIV3J2: poi_photo-3360005 (day), poi_photo-869345 (night).
// Diagonal between the street line and the offices: Sana plans, floors 11 and 04.
export const section = {
  title: 'Andarzgoo elevation — five banner bays and the stepped crown',
  fa: 'نمای اندرزگو؛ پنج دهانهٔ تبلیغاتی و طبقات پلکانی سانا',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/4f6a4f7114684e77b62d26af51b1bca0-image_picker8b06f0ed-5904-4617-b8ef-af0e0037d2d0.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/c667349ce44641dd81a2947845f526f8-ei_16464961622304961073091450469672.jpg',
    'https://sanashoppingcenter.com/plans-guide/#floor-11',
    'https://sanashoppingcenter.com/plans-guide/#floor-4'
  ],
  observed: 'Two double-height poster bays left of the recessed bilingual entrance, three at right. Paired round shafts, narrow pilasters, stepped cornices, segmental shop arches, a hedge and slatted terrace edge, then four tall round-headed blue windows on an oblique upper façade.',
  estimated: 'Proportions from a rectified street photograph; absolute scale, setbacks, street furniture and planting approximate. The right shop arches continue the visible left rhythm behind the trees. Poster art and shop lighting simplified; rear wings cut short.',
  camera: [-16.5, 4, 35.8], target: [-4.25, 11.6, 0]
};

export function draw(b, sign) {
  const stone='stone:#e3d7c6', light='stone:#f5eada', joint='stone:#ad9e8d', shade='stone:#bfb5a7';
  const steel='metal:#353338', gold='metal:#775345', lamp='glow:#ffedc5', chalk='#eee3c5';
  const box=(...a)=>b.box(...a), face=(m,x,y,z,w,h)=>b.quad(m,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  const sides=[-1,1], bays=[-19,-13,4.8,10.7,16.6], entry=-4.5;
  const pillar=(x,y,z,h)=>{
    b.lathe(stone,x,z,y,[[.37,0],[.37,.13],[.315,.19],[.267,h-.51],[.3,h-.46],[.3,h-.39],[.37,h-.32],[.405,h-.26]],12);
    box(light,x,y+h-.26,z,1.04,.22,.93); box(joint,x,y+h-.04,z,1.1,.07,.99);
    box(steel,x,y+h+.035,z,.45,.08,.2); box(lamp,x,y+h+.107,z,.4,.018,.13);
  };
  // The head of each display is a shallow segment with a deep, continuous intrados.
  box(shade,0,0,-18.95,48,17.85,26.1);
  for(const [x,w] of [[-15.35,17.3],[12.35,23.3]]) box(joint,x,0,-4.21,w,6,3.38);
  for(const [x,w] of [[-22.72,2.56],[-16,1.12],[-9.32,2.48],[1.08,2.56],[7.75,1.02],[13.65,1.02],[21.52,4.96]]) {
    box(stone,x,0,-1.23,w,5.84,2.6); box(shade,x,0,-1.2,w+.08,.28,2.76);
  }
  for(const x of bays) {
    face('#322e2b',x,0,-2.49,4.88,5.4);
    for(let i=-1;i<=1;i++) {
      box(i===0?'wood:#916447':'wood:#ba9670',x+i*1.52,.23,-2.34,1.4,3.63,.18);
      box(lamp,x+i*1.52,3.84,-2.2,1.44,.065,.09); box(lamp,x+i*1.52-.71,.25,-2.2,.045,3.64,.09);
      box(steel,x+i*1.52,.22,-1.55,1.29,.49,.79); box(lamp,x+i*1.52,.71,-1.54,1.31,.048,.8);
      box(steel,x+i*1.53,0,-.55,.038,4.8,.075);
    }
    box(steel,x,4.1,-.58,4.87,.09,.13); face('glass:#647986',x,0,-.59,4.88,5.19);
    for(const s of sides) box(light,x+s*2.52,0,.1,.16,4.24,.19);
    for(let i=-8;i<8;i++){
      const p=(j,d,z)=>[x+j*.305,5.12-.88*(j/8)**2+d,z];
      b.quad(stone,p(i,0,.07),p(i+1,0,.07),[x+(i+1)*.305,5.84,.07],[x+i*.305,5.84,.07]);
      b.quad(shade,p(i,0,-.63),p(i+1,0,-.63),p(i+1,0,.17),p(i,0,.17));
      b.quad(light,p(i,0,.17),p(i+1,0,.17),p(i+1,.16,.17),p(i,.16,.17));
      b.quad(joint,p(i,.16,.07),p(i+1,.16,.07),p(i+1,.16,.17),p(i,.16,.17));
    }
  }
  // Each projecting wing has two cornices. The shadow beneath the upper one runs behind the capitals.
  for(const [x,w] of [[-16.5,15],[12.5,23]]) {
    box(stone,x,5.84,-2.95,w,12.01,5.9);
    for(const [m,y,h,d] of [[shade,5.84,.32,.44],[light,6.16,.11,.61],[shade,6.27,.45,.44],[stone,6.72,.21,.56],[light,6.93,.11,.66],
      [shade,14.98,1.11,.02],[joint,16.09,.17,.29],[stone,16.26,.14,.42],[light,16.4,.11,.53],[stone,16.51,.32,.37],[shade,16.83,.56,.14],[joint,17.39,.07,.25],[stone,17.46,.38,.31],[light,17.84,.17,.56]])
      box(m,x,y,d/2-.01,w+d*.22,h,d+.02);
  }
  for(const x of [-22,-16,-10,1.85,7.75,13.65,19.55]){
    box(light,x,7.04,.08,.72,8.98,.28); box(stone,x,7.04,.24,.44,8.93,.12);
    for(const y of [15.55,15.92,16.04]) box(light,x,y,.21,.8,.1,.44);
    pillar(x,0,.11,5.78);
  }
  for(const [x,w] of [[-23.2,1.6],[21.94,4.12],[-8.55,.87],[.43,1.1]])
    for(let i=0;i<24;i++) face(joint,x,7.16+i*.36,.026,w,.022);
  const tops=['#935362','#d4d5e0','#181928','#85b6de','#623e32'], bases=['#493061','#111320','#456078','#84222b','#1d3161'];
  for(const [i,x] of bays.entries()) {
    box(joint,x,7.04,.036,3.65,8.34,.1); box(steel,x,7.04,.103,3.24,7.99,.084);
    face('fabric:'+tops[i],x,11.06,.152,3.16,3.92); face('fabric:'+bases[i],x,7.08,.152,3.16,3.84);
    for(const s of sides) {
      pillar(x+s*2.04,7.04,.37,7.6); box(light,x+s*2.04,14.63,.17,.51,1.06,.35);
      box(stone,x+s*2.32,7.04,.05,.083,8.65,.18);
    }
    box(light,x,15.29,.175,4.58,.39,.36); box(joint,x,15.69,.2,4.66,.08,.44);
  }
  // Print motifs in the day view: jewellery, tall hairline lettering, carpet, travel and tableware.
  function stroke(col,points,w=.055,z=.177) {
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[u,v]=points[i],k=.5*w/Math.hypot(u-x,v-y),a=(v-y)*k,d=(x-u)*k;
      b.quad(col,[x-a,y-d,z],[u-a,v-d,z],[u+a,v+d,z],[x+a,y+d,z]);
    }
  }
  const oval=(x,y,r,h)=>Array.from({length:21},(_,j)=>[x+r*Math.cos(j*Math.PI/10),y+h*Math.sin(j*Math.PI/10)]);
  for(let i=0;i<8;i++){
    const x=-19.73+1.47*(i%2),y=8+1.95*Math.floor(i/2);
    if((i+i%3)%4<2) stroke(chalk,[[x-.64,y+.24],[x-.32,y+.53],[x+.34,y+.53],[x+.64,y+.24],[x-.64,y+.24],[x,y-.53],[x+.64,y+.24]]);
    else {stroke(chalk,oval(x,y,.49,.57));stroke(chalk,oval(x+.12,y,.49,.57));}
  }
  for(const x of [-14.14,-13.93,-13.72]) {face('#202431',x,11.06,.179,.047,3.02);face('#e4e6ed',x,7.08,.179,.047,3.84);}
  stroke('#202431',[[-14.14,14.07],[-13.72,14.07],[-13.72,12],[-13.55,12],[-13.55,14.07],[-13.17,14.07],[-13.17,12],[-13,12],[-13,14.07],[-12.6,14.07],[-12.6,12]]);
  stroke('#202431',[[-12.42,12],[-12.42,14.07],[-12.15,14.07]]); stroke('#202431',[[-11.66,12],[-12,12],[-12,14.07],[-11.66,14.07]]);
  stroke('#202431',[[-13,13],[-11.66,13]]);
  sign(-12.4,8.1,.19,1.47,.53,'مونایی','','transparent','#eae9f0');
  stroke(chalk,[[3.99,12.25],[4.34,12.91],[4.75,12.25]],.089);stroke(chalk,[[4.21,12.25],[4.34,12.55],[4.51,12.25]],.078);
  sign(4.4,11.8,.19,1.78,.74,'عرسین','ARSIN RUG GALLERY','transparent',chalk);
  face('#171a25',4.8,8.65,.18,2,1.69); face('#94afa9',4.8,8.65,.19,1.09,1.45);
  face('fabric:#ad521d',4.8,7.36,.2,2.86,1.49);
  for(let i=0;i<6;i++) stroke('#f2b747',oval(3.64+i*.46,8.12,.19,.63),.055,.217);
  face('#ce906e',10.7,11.17,.17,3.16,1.9);
  for(let i=0;i<3;i++){
    face('#a68a73',11.02,11.29+i*.42,.18,2.04-i*.24,.41);
    for(let j=0;j<7-i;j++) face('#443833',11.02+(j-3+i*.5)*.28,11.29+i*.42,.19,.14,.31);
  }
  stroke(chalk,[[10.38,13.19],[11.88,14.37],[11.16,13.52],[10.27,13.09]],.14,.2);
  face('#8d1c30',9.74,11.55,.204,.54,1.99); face('#671b23',9.74,13.54,.21,.39,.5);
  sign(10.7,9.52,.19,2.86,.94,'سفر آغاز با تو بودن است','ariakiasafar','transparent','#fff4eb');
  for(let i=0;i<7;i++) stroke('#a2c2d5',oval(16.6+1.03*Math.cos(i*.9),13.02+1.35*Math.sin(i*.9),.33,.35),.059);
  for(const y of [9.47,12.95]) stroke('#d6e5f4',[[16,y-.29],[16,y+.28],[16.91,y+.28],[16.91,y+.09],[16,y+.09],[17.12,y+.09],[17.25,y-.26]],.063);
  sign(16.6,8.76,.19,2.11,.6,'رست هوم','','transparent','#e5e9f4');

  // Recessed portal. The curtain wall turns away from the straight lintel toward the left jamb.
  box(stone,-1.1,10.3,-3.15,13,7.54,5.99); box(stone,entry,10.3,-2.95,9,7.55,5.74);
  for(const [y,h,d] of [[10.92,.17,.12],[11.09,.48,.06],[11.57,.14,.18],[16.01,.22,.32],[16.23,.19,.49],[16.42,.73,.19],[17.15,.12,.27],[17.84,.29,.43]])
    box(light,entry,y,d/2-.08,y<12?8.23:10.99,h,d+.12);
  for(const s of sides) {
    const x=entry+3.68*s;
    box(shade,x,0,-3.07,.42,10.3,6.04); pillar(x,0,.21,10.23);
    box(light,x,10.27,.034,.6,.77,.24); box(lamp,x-s*.24,1.92,-.62,.11,.66,.16);
  }
  const pane=(i,y,z=0)=>[entry+(i-2)*1.75,y,-5.23+1.06*i+z];
  for(let i=0;i<5;i++){
    if(i<4) {
      b.quad(['#273136','#415366','#57799a','#6585a6'][i],pane(i,0),pane(i+1,0),pane(i+1,10.3),pane(i,10.3));
      b.quad('glass:#83a2bf',pane(i,0,.08),pane(i+1,0,.08),pane(i+1,10.3,.08),pane(i,10.3,.08));
    }
    b.rod(steel,pane(i,0,.12),pane(i,10.3,.12),.051);
    for(let j=0;j<3;j++) b.ball(lamp,...pane(i*.58+1,4.5+j*.33+Math.sin(i+j)*.28,.19),.056,.087,.056,5);
  }
  for(let j=0;j<=5;j++) b.rod(steel,pane(0,2.4+j*1.56,.12),pane(4,2.4+j*1.56,.12),.051);
  box(joint,entry,12.45,.045,8.04,1.75,.28); box(light,entry,12.56,.15,7.86,1.54,.17);
  sign(entry+1,13.34,.27,4.93,1.39,'مرکز خرید سانا','SANA SHOPPING CENTER','transparent','#4c352a');
  stroke(gold,oval(-7.07,13.32,.41,.42),.095,.27);
  stroke(steel,[[-6.84,13.63],[-7.16,13.75],[-7.35,13.55],[-6.82,13.14],[-7.01,12.92],[-7.32,13.02]],.155,.296);
  upper(b);
  street(b);
}

function upper(b) {
  // Front axis follows the 410 : 550.5 rake in the floor plans. Local positive depth projects outwards.
  const p=(x,y,z)=>[8.5+.802*x-.597*z,y,-19.8+.597*x+.802*z];
  const ivory='stone:#ecdfc9', trim='stone:#fff1d9', frame='metal:#d8e1e2';
  function slab(m,x,y,z,w,h,d){
    const a=x-w/2,c=x+w/2,f=y+h;
    const A=p(a,y,z),B=p(c,y,z),C=p(c,f,z),D=p(a,f,z),E=p(a,y,z-d),F=p(c,y,z-d),G=p(c,f,z-d),H=p(a,f,z-d);
    b.quad(m,A,B,C,D); b.quad(m,D,C,G,H); b.quad(m,E,F,B,A);
    b.quad(m,A,D,H,E); b.quad(m,F,G,C,B); b.quad(m,H,G,F,E);
  }
  for(const [x,w,top,z] of [[0,15.2,39,0],[-11.8,8.4,37.35,-.4],[11.8,8.4,37.35,-.4],[18.1,4.2,32.1,-1.5]]){
    slab(ivory,x,17.85,z,w,top-17.85,6.2);
    for(const y of (x?[top,top-4.1]:[top,top-10.2])) {
      slab(trim,x,y-1.25,z+.34,w+.42,.26,.61); slab('stone:#cbbfa9',x,y-.99,z+.21,w+.3,.79,.51); slab(trim,x,y-.2,z+.49,w+.75,.2,.9);
    }
    const n=x?Math.round(w/4):4;
    for(let i=0;i<=n;i++){
      const u=x-w/2+w*i/n;
      slab(ivory,u,18,z+.19,.57,top-19.25,.25); slab(trim,u,18,z+.28,.34,top-19.25,.14);
      if(i===n) continue;
      const cx=u+w/n*.5, cols=Math.abs(cx)>8&&Math.abs(cx)<11?3:2, r=cols*.47;
      const y=top-(x?1.91:2.72);
      slab(trim,cx,20,z+.08,2*r+.37,y-19.86,.11); slab('#4875a6',cx,20,z+.105,r*2,y-20,.05);
      for(let j=0;j<14;j++){
        const v=y-j*1.01;
        if(!x && (j===2||j===6)) slab((i+j)%3?'#1f2c37':'#294968',cx+((i+j)%2-.5)*r,v-.93,z+.13,r,.94,.04);
        slab(frame,cx,v,z+.16,r*2,.062,.07);
      }
      for(let j=1;j<cols;j++) slab(frame,cx-r+j*.94,20,z+.17,.061,y-20+(x?0:.64),.055);
      if(!x) for(let j=0;j<12;j++) {
        const q=(k,t)=>p(cx+(r+t)*Math.cos(k*Math.PI/12),y+(.67+t)*Math.sin(k*Math.PI/12),.109);
        b.quad('#527fb0',q(j,0),q(j+1,0),p(cx+r*Math.cos((j+1)*Math.PI/12),y-.04,.109),p(cx+r*Math.cos(j*Math.PI/12),y-.04,.109));
        b.quad(trim,q(j,0),q(j,.17),q(j+1,.17),q(j+1,0));
      }
    }
  }
  b.box('wood:#4f3826',-4,18.43,-1.97,13.5,.14,.2);
  for(let i=-26;i<=26;i++) b.box('wood:#614534',-4+i*.25,18.57,-2.1,.108,.18,2.52);
  for(const [x,w] of [[-17.25,13.35],[13.16,21.5]]) {
    b.box('#3e492e',x,17.85,-.91,w,.83,1.47);
    for(let i=0;i<w;i++) b.ball(i%3?'#576035':'#666336',x-w/2+.5+i,18.59,-.98,.83,.44+.1*Math.sin(i),.76,6);
  }
}

function street(b) {
  b.box('concrete:#5a5857',0,-.35,17,88,.19,36); b.box('stone:#c7bcac',0,-.16,.52,59,.16,11.1);
  for(let i=-29;i<=29;i++) {
    b.box('concrete:#aaa497',i,-.16,6.19,.99,.17,.24);
    b.box(i%2?'concrete:#427064':'concrete:#ded7c9',i,-.16,15,.996,.23,1.08);
  }
  for(const x of [-20,-9,.5,8,14.5,21]){
    const h=3.15+.45*Math.sin(x);
    b.box('stone:#817569',x,0,5.1,2.08,.42,1.22); b.box('#544832',x,.42,5.1,1.88,.04,1.09);
    b.rod('wood:#604938',[x,.44,5.1],[x+.1,h,5],.15,.077);
    for(let i=0;i<6;i++){
      const a=i*2.4,dx=1.09*Math.sin(a),dz=.76*Math.cos(a);
      b.rod('wood:#695340',[x+.08,h-.9,5],[x+dx,h+.5,5+dz],.069,.029,5);
      b.ball(['#536b2d','#668132','#759140'][i%3],x+dx,h+.48+i*.18,5+dz,1.23,.82,1,7);
    }
  }
  const metal='metal:#214b40';
  b.rod(metal,[-13,0,5.83],[-13,13.25,5.83],.136,.069);
  for(const s of [-1,1]) {
    b.rod(metal,[-13,13.19,5.83],[-13,12.94,5.83+s*1.81],.051);
    b.ball('metal:#2c3537',-13,12.84,5.83+s*1.85,.22,.15,.41,8);
    b.disc('glow:#fff7d9',-13,5.83+s*1.85,12.69,.12,.29,.041,8);
  }
}
