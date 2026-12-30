// Balad, Fereshteh, Sam Center (2cvpznNGTiCqSy) — حسین کجباف, poi_photo-280018/17/20/19.
export const section = {
  title: 'Fereshteh Street · Sam Center shopfronts', fa: 'نمای سام سنتر در خیابان فرشته',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-2ec55e3a54084c9b99ed01aabe1437a4.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-78ffb3b9d568443a8acb48e21ac04892.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-3bad2de94103418db66c3c0fbfdd213d.png',
    'https://cdn.balad.ir/crowd-images/all/original/2cvpznNGTiCqSy-ba87dab2eb13493a94c83cabe112376c.jpg',
  ],
  observed: 'Three courses of dark panels carry raised SAM CENTER letters below the vitra. window. Pale covered bays face the street on the left; a blue pen poster and lit Montblanc cases flank the right. A zebra crossing leads between plane trees to the lit steps.',
  estimated: 'Two-storey street section cut at the upper window rail. Scale from pedestrians and steps; end bays, display depths, foliage and street grade approximated. Traffic omitted.',
  camera: [-3.6, 2.15, 13.4], target: [0, 4.23, 0],
};

// Letter returns meet the panel; mitre the corners of the individual metal strokes.
function lettering(b) {
  const paths = {
    S:[[[7,8],[5.8,9],[1.5,9],[0,7.6],[0,6],[1.4,5],[5.7,4],[7,2.9],[7,1.3],[5.5,0],[1.2,0],[0,1]]],
    A:[[[0,0],[3.3,9],[3.9,9],[7,0]],[[1.25,3],[5.9,3]]],
    M:[[[0,0],[.4,9],[3.5,1.2],[6.6,9],[7,0]]],
    C:[[[7,8.1],[5.6,9],[2.1,9],[.5,7.3],[0,5.6],[0,3.2],[.6,1.6],[2.1,0],[5.5,0],[7,1]]],
    E:[[[7,9],[.4,9],[.4,0],[7,0]],[[.4,4.6],[6.3,4.6]]],
    N:[[[0,0],[0,9],[7,0],[7,9]]], T:[[[0,9],[7,9]],[[3.5,9],[3.5,0]]],
    R:[[[.4,0],[.4,9],[5.2,9],[6.7,7.6],[6.7,6],[5.2,4.6],[.4,4.6]],[[3.7,4.6],[7,0]]],
  };
  [...'SAM CENTER'].forEach((letter,i) => {
    for (const stroke of paths[letter] || []) {
      const angles = stroke.slice(1).map(([x,y],j) => Math.atan2(y-stroke[j][1],x-stroke[j][0]));
      let prev;
      stroke.forEach(([x,y],j) => {
        const a = angles[j-1] ?? angles[j], c = angles[j] ?? a, k = .034 / Math.max(.15,1+Math.cos(a-c));
        const point = (s,z) => [(i-4.5)*.57+(x-3.5)*.061-s*k*(Math.sin(a)+Math.sin(c)),
          4.76+y*.061+s*k*(Math.cos(a)+Math.cos(c)), z];
        const next = [point(-1,.34),point(1,.34),point(1,.246),point(-1,.246)];
        if (prev) for (let m=0;m<3;m++) b.quad(m===0?'metal:#faeacb':'metal:#90785b',prev[m],next[m],next[m+1],prev[m+1]);
        if (!j || j===angles.length) b.quad('metal:#c7af8c',...next);
        prev = next;
      });
    }
  });
}

export function draw(b,sign) {
  const black='metal:#1b1b20', steel='metal:#c6c6bf', gold='metal:#bfa173', pale='stone:#e4ddd0';
  const glow='glow:#ffe1a3', dark='stone:#28272b', glass='glass:#9eafba';
  const box=(...v)=>b.box(...v), rod=(a,c,r,k=steel)=>b.rod(k,a,c,r,r,6);
  const pane=(k,x,y,z,w,h)=>b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  // Back cut, fascia and reveals. Long ribbon of charcoal metal with fine open joints.
  box(dark,0,0,-6.47,31.2,9.34,.26);
  box(black,0,4.12,-3.1,31.2,1.72,6.6);
  const panels=['metal:#343438','metal:#302e30','metal:#393637','metal:#353338'];
  for(let i=0;i<24;i++) for(let j=0;j<3;j++)
    box(panels[(i*i+3*j+i)%4],(i-11.5)*1.3,4.135+.56*j,.224,1.284,.545,.062);
  lettering(b);
  for(const s of [-1,1]) {
    box(black,15.54*s,0,-3.16,.12,9.3,6.4);
    box(black,9.3*s,3.78,-3.07,12.6,.34,6.4);
    box(dark,9.3*s,0,-3.21,12.6,.87,6.4);
    box('stone:#53545a',9.3*s,.86,-.09,12.6,.31,.41);
    for(let i=0;i<10;i++) box(black,9.3*s,.05+.08*i,.016,12.6,.048,.095);
    box(steel,9.3*s,3.79,.15,12.6,.04,.055);
  }
  // Upper showroom, bright shelves, curved-window graphic and silver frame.
  box('plaster:#706763',0,5.84,-4.15,31,3.4,.3);
  box('plaster:#d1ccc1',0,9.11,-3.17,31.2,.23,6.52);
  for(const x of [-15.48,-5.2,5.2,15.48]) box(steel,x,5.81,.03,.24,3.55,.38);
  for(const y of [5.8,9.14]) box(steel,0,y,.09,31.2,.2,.34);
  for(let i=0;i<18;i++) {
    const x=(i-8.5)*31.2/18;
    pane(glass,x,5.99,.105,31.2/18,3.15);
    box('metal:#69767c',x-.867,6,.06,.025,3.14,.11);
    box(i<6?'metal:#75838b':'metal:#9ba9ad',x,8.32,-.48,1.725,.83,.09);
    box(i<6?'metal:#475966':'wood:#94734d',x,5.88,-3.85,1.72,2.6,.12);
    if(i>5) box(glow,x,8.77,-1.7,.044,.043,2.35);
    if(i>12) {
      box('metal:#875635',x,6,-2.61,1.56,2.87,.13);
      box('wood:#b2845d',x,6,-2.49,1.44,2.77,.19);
      box(glow,x,8.61,-2.33,1.4,.046,.09);
      box(gold,x-.75,6,-2.28,.058,2.85,.2);
    }
  }
  for(let j=0;j<4;j++) {
    const y=6.04+j*.5;
    box('wood:#cbaf77',-1.89,y,-1.67,4.72,.068,.62);
    box(glow,-1.89,y,-1.35,4.72,.034,.03);
    for(let n=0;n<6;n++) box(['#dbb930','#73644d','#ded8c4','#886439'][(n+j)%4],-3.66+n*.646,y+.068,-1.69,.55,.18+(n+j)%3*.078,.39);
  }
  box(black,2.32,6.36,-.62,3.39,1.21,.085);
  sign(2.32,6.99,-.56,3.35,1.32,'','vitra.','transparent','#f2f4ee');
  box('plaster:#dddcdc',6.41,6,-.4,1.99,3.1,.08);
  const arch=t=>[6.41+.7*Math.cos(t),8.09+.7*Math.sin(t),-.34], edging='metal:#80818a';
  for(let i=0;i<14;i++) rod(arch(i*Math.PI/14),arch((i+1)*Math.PI/14),.022,edging);
  for(const x of [5.71,6.41,7.11]) box(edging,x,6.32,-.34,.045,x===6.41?2.45:1.78,.05);
  for(let j=0;j<4;j++) box(edging,6.41,6.32+.52*j,-.34,1.39,.039,.037);
  for(let i=0;i<9;i++) box(steel,5.71+i*.175,6,-.34,.064,.3,.04);
  // Papered left-hand windows. On the other side the blue poster turns the corner.
  for(const [x,w] of [[-11.85,7.5],[-6.52,3.16],[-3.97,1.94]]) {
    box('plaster:#d8d8dc',x,1.16,-.24,w,2.65,.17);
    pane(glass,x,1.17,.01,w,2.62);
    for(let i=1;i<Math.round(w);i++) box(steel,x-w/2+i*w/Math.round(w),1.17,-.02,.022,2.61,.055);
    if(x<-4) sign(x+.4,2.34,-.13,2.07,.39,'','S O O N','transparent','#55525a');
  }
  for(const x of [-15.45,-8.1,-4.94,-3.12,3.12,4.91,10.54,15.46]) box(gold,x,1.16,0,.24,2.64,.29);
  for(const s of [-1,1]) rod([-4.02+s*.38,3.43,-.12],[-4.02-s*.3,2.66,-.12],.019,gold);
  box('metal:#685743',-4.02,2.91,-.09,.27,.32,.045);
  const blue=['#27384f','#3c5774','#55728b','#728ea1','#92a9b5','#b0c1c6'];
  for(let j=0;j<11;j++) {
    const color=blue[5-Math.abs(j-5)], y=1.16+j*.24;
    pane(color,4.01,y,.01,1.6,.24);
    b.quad(color,[2.97,y,-.11],[2.97,y,-1.61],[2.97,y+.24,-1.61],[2.97,y+.24,-.11]);
  }
  rod([2.952,1.58,-.8],[2.952,3.26,-.95],.047,black);
  rod([2.952,1.58,-1.08],[2.952,2.53,-1.24],.052);
  box(gold,2.96,1.12,-.84,.052,.09,1.61);
  box('metal:#434745',3.81,1.62,.043,.125,1.29,.042);
  box(steel,3.78,1.66,.07,.036,1.2,.025);
  b.quad('metal:#fff2c9',[3.81,2.68,.083],[3.95,3.01,.083],[3.81,3.43,.083],[3.67,3.01,.083]);
  box(black,3.81,2.98,.09,.014,.41,.01);
  rod([4.24,1.58,.044],[4.24,2.73,.044],.102,steel);
  b.ball(black,4.24,2.69,.066,.14,.12,.08,9);
  b.ball(pale,4.24,2.69,.145,.082,.068,.013,8);
  // Deep, warm sales cases behind the cooler window plane.
  for(const [x,w] of [[7.73,5.35],[13.04,4.76]]) {
    box('wood:#342620',x,1.17,-3.32,w,2.61,.2);
    box(black,x,3.27,-.23,w,.54,.27);
    box('wood:#432e1f',x,1.17,-1.48,w-.47,.53,.78);
    for(let j=0;j<7;j++) {
      const u=x+(j-3)*(w-.5)/7;
      box('glow:#efd199',u,1.64,-2.14,(w-.91)/7,.88,.045);
      box(gold,u,1.77,-1.77,.57,.047,.71);
      box(black,u,1.82,-1.6,.21+j%3*.07,.16+.06*(j%2),.24);
      box(gold,u,1.9,-1.473,.056,.037,.021);
    }
    for(let j=0;j<4;j++) box(gold,x+w/2-.14-j*.093,1.16,-.34,.047,2.4,.47);
    pane(glass,x,1.16,.012,w,2.62);
  }
  sign(7.46,3.52,-.077,2.57,.45,'','MONTBLANC','transparent','#fffde8');
  b.ball('glow:#fffbe8',8.74,3.65,-.07,.088,.088,.018,8);
  // Recess: light-edged stair flight and mirrored canopy discs over the black mat.
  box('plaster:#dcd3c0',0,4.025,-3.14,6,.095,6.32);
  box('metal:#282823',0,0,-5,6,1.05,2.66);
  box('stone:#544f47',0,1.05,-6.1,6,3,.13);
  box(black,0,1.05,-5.95,2.52,2.85,.15);
  for(let j=-2;j<=2;j++) {
    box('wood:#725c45',j*1.05,1.05,-5.71,.16,2.72,.22);
    box(glow,j*1.05,3.62,-5.49,.064,.03,.69);
  }
  pane(glass,0,1.05,-4.82,5.87,2.91);
  for(let i=-3;i<=3;i++) box(black,i*.96,1.05,-4.81,.064,2.98,.14);
  for(const y of [1.06,3.42,3.92]) box(steel,0,y,-4.82,5.98,.052,.11);
  for(let i=0;i<7;i++) {
    box(pale,0,0,-1.72-i*.3,5.66,.15*(i+1),.3);
    box(glow,0,.15*i+.089,-1.56-i*.3,5.61,.031,.023);
  }
  for(const s of [-1,1]) {
    box(s<0?'stone:#b9b2a7':'metal:#273443',s*3.1,0,-3.19,.23,4.03,6.17);
    rod([s*.09,1.78,-4.71],[s*.09,2.56,-4.71],.022,gold);
    rod([s*2.82,.91,-1.51],[s*2.82,1.99,-3.85],.027);
    b.quad(glass,[s*2.82,0,-1.51],[s*2.82,1.05,-3.85],[s*2.82,1.99,-3.85],[s*2.82,.91,-1.51]);
    b.lathe(black,s*2.36,-1,0,[[.217,0],[.31,.53],[.31,.57],[.28,.57]],12);
    b.ball('#526432',s*2.36,.786,-1,.4,.36,.4,10);
  }
  for(let i=0;i<18;i++) {
    const x=1.38*Math.cos(2.4*i)*Math.sqrt(i/18), z=-1.87+1.57*Math.sin(2.4*i)*Math.sqrt(i/18);
    b.ball(steel,x,3.954,z,.245,.116,.22,7);
    b.disc(glow,x,z,3.826,.068,.068,.027,7);
  }
  // Fereshteh kerb, crossing, inset paving, cabinet and short chains.
  box('concrete:#505357',0,-.34,8.4,33,.12,11.8);
  for(let i=0;i<10;i++) b.floor('concrete:#d7d2c8',0,2.85+i*.95,4.86,.46,-.214);
  box('stone:#4a4b4c',0,-.22,-.79,31.2,.22,6.58);
  for(let i=0;i<25;i++) {
    const x=(i-12)*1.248;
    box(i%2||Math.abs(x)<2?'concrete:#d4d1c6':'concrete:#597954',x,-.22,2.47,1.235,.22,.21);
    for(let j=0;j<3;j++) b.floor(j?'stone:#787776':'stone:#59585a',x,.395+.79*j,1.235,.774,.003);
  }
  b.floor('fabric:#303239',0,-.59,2.36,1.92,.012);
  box('metal:#acaca6',-3.42,0,1.17,1.02,1.18,.5);
  box(steel,-3.42,1.17,1.17,1.09,.047,.55);
  b.quad('#67392c',[-3.52,.68,1.43],[-3.32,.68,1.43],[-3.41,.84,1.43],[-3.43,.84,1.43]);
  for(const s of [-1,1]) {
    for(const z of [.53,2.33]) b.lathe(steel,s*2.26,z,0,[[.12,0],[.12,.04],[.04,.078],[.04,.82],[.06,.86],[.014,.91]],8);
    const p=t=>[s*2.26,.79-.31*Math.sin(t*Math.PI),.53+1.8*t];
    for(let i=0;i<10;i++) rod(p(i/10),p((i+1)/10),.026,black);
  }
  for(const [i,x] of [-13,-9.6,-5.7,2.92,5.09,10.71,14.4].entries()) tree(b,x,i);
}

function tree(b,x,i) {
  const bark='wood:#7b6957', z=1.77, lean=.31*Math.cos(3*i+.4);
  b.disc('stone:#444039',x,z,.006,.56,.52,.014,10);
  b.rod(bark,[x,0,z],[x+lean,3.35,z+.13],.227,.156,9);
  const fork=[x+lean*1.6,5.75+.41*Math.sin(i),z];
  b.rod('wood:#938271',[x+lean,3.29,z+.13],fork,.16,.1,8);
  const leaf=['#5c712e','#738340','#3d5a35','#999a4b'];
  for(let j=0;j<5;j++) {
    const a=1.26*j+i, q=[fork[0]+1.04*Math.sin(a),fork[1]+1.42+.4*(j%3),z+Math.cos(a)];
    b.rod(bark,fork,q,.081,.046,6);
    for(const s of [-1,1]) {
      const end=[q[0]+1.39*Math.sin(a+s*.7),q[1]+1.23+.46*s,q[2]+.92*Math.cos(a+s*.7)];
      b.rod(bark,q,end,.043,.011,5);
      for(let m=-1;m<=1;m++) {
        const d=a+2.1*m+s, dx=.97*Math.cos(d),dy=.33+.73*Math.sin(3.21*d),dz=.89*Math.sin(d);
        b.rod(bark,end,[end[0]+dx,end[1]+dy,end[2]+dz],.023,.008,4);
        for(let k=0;k<14;k++) {
          const t=k*2.4+d, f=k/13, u=end[0]+dx*f, v=end[1]+dy*f, w=end[2]+dz*f;
          const h=.14*Math.cos(t), r=.14*Math.sin(t), l=.15*Math.sin(t*4);
          b.quad(leaf[(k+j+i)%4],[u,v,w],[u+h-r*.6,v+l+.06,w+r+h*.6],[u+2*h,v+1.6*l,w+2*r],[u+h+r*.7,v+l-.035,w+r-h*.7]);
        }
      }
    }
  }
}
