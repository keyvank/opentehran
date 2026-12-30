export const section = {
  title: 'Atlas Mall · the louvred skyline through the park trees',
  fa: 'اطلس مال از میان درختان پارک نیاوران',
  photos: [
    // Balad poi_photo-1234702 — narrow return, planted corner and open crown
    'https://cdn.balad.ir/crowd-images/all/original/cfc3b89cc4944f208b68e032e89c2c9c-20221002084515_IMG_4414.jpg',
    // Balad poi_photo-374955 and poi_photo-374956 (@marco_polo.ir) — sweep down to the steps
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605376973.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605377041.jpg',
    // Balad poi_photo-970504 — adjoining glazed volume
    'https://cdn.balad.ir/crowd-images/all/original/142850c749d24dc88e3ccaa2aadbbff2-ei_1653111198244.jpg'
  ],
  observed: 'A slatted silver screen rounds the roof. A narrow green stack and a full-height planted corner enclose three lights of blue glass. The pale bands break across the curved curtain wall; below, a projecting terrace shelters a planted wall pierced by brown box windows.',
  estimated: 'Park-facing end only. Bay widths, radii, setback to the next wing and tree positions are estimated. The stair and podium are pieced together from closer views; the rear is a cut face.',
  camera: [27, 5, 60], target: [2, 26.8, 0]
};

export function draw(b) {
  let seed = 131;
  const rand = () => (seed = 16807 * seed % 2147483647) / 2147483647;
  const stone = 'stone:#e4dac9', joint = 'metal:#978e84', trim = 'metal:#c5bcae';
  const shadow = '#443d38', frame = 'metal:#203746', rail = 'metal:#c6d1d2';
  const leaves = ['#223c28','#405728','#4a642e','#364829','#5d7437','#304f31','#77803b'];
  const pane = ['#375870','#416987','#457599','#5384aa','#638fb2','#6e99bc','#81a5c2','#90b1c9'];

  // Stations on the curtain wall, with outward normals for the parallel cornices.
  const path = [[-33,-20,-1,0],[-33,-18.25,-1,0]];
  const arc = (cx,cz,r,a,c,n,start=1) => {
    for (let j=start;j<=n;j++) {
      const t=a+(c-a)*j/n, x=Math.sin(t), z=Math.cos(t);
      path.push([cx+r*x,cz+r*z,x,z]);
    }
  };
  const half = Math.PI/2, bend = Math.atan2(4,3);
  arc(-27,-16.5,6,-half,0,7,0);
  path.push([-25.65,-10.5,0,1],[-24.3,-10.5,0,1]);
  arc(-24.3,-13.75,3.25,0,bend,3);
  arc(-19.1,-9.85,-3.25,bend,0,3);
  arc(-19.1,-9.5,-3.6,0,-half,5);
  const start = path.length-1;
  arc(3.5,-9.5,19,-half,0,22);
  for (let j=1;j<=8;j++) path.push([3.5+1.35*j,9.5,0,1]);
  arc(14.3,7.3,2.2,0,half,4);
  for (let j=1;j<=11;j++) path.push([16.5,7.3-1.35*j,1,0]);
  arc(18.3,-7.55,-1.8,half,0,3);
  arc(18.3,-11.75,2.4,0,half,3);
  for (let j=1;j<=6;j++) path.push([20.7,-11.75-j*1.375,1,0]);

  const pitch=3.55, deck=14, roof=deck+9*pitch+.85;
  b.box('concrete:#a69f95',-6.15,2.24,-20.1,51.3,9.56,.2);
  b.box('concrete:#c6bdad',-6.15,11.8,-20.1,53.7,roof-11.8,.2);
  for (let i=0;i<path.length-1;i++) {
    const [x,z,n,m]=path[i], [X,Z,N,M]=path[i+1], k=i-start;
    const p=(u,y,d)=>[x+u*(X-x)+d*(n+u*(N-n)), y, z+u*(Z-z)+d*(m+u*(M-m))];
    const face=(mat,y,h,d,u=0,v=1)=>b.quad(mat,p(u,y,d),p(v,y,d),p(v,y+h,d),p(u,y+h,d));
    const ledge=(mat,y,a,c)=>b.quad(mat,p(0,y,a),p(1,y,a),p(1,y,c),p(0,y,c));
    const band=(y,h,d,count,back=0)=>{
      face(joint,y,h,d);
      for (let j=0;j<count;j++) face(stone,y+h*j/count+.014,h/count-.025,d+.018,.01,.99);
      ledge(back?'concrete:#b5aba1':shadow,y,back,d);
    };
    const garden=(y,h,d,tufts)=>{
      face('#253d25',y,h,d);
      for (let t=0;t<tufts;t++) {
        const u=rand(), a=y+rand()*h, w=.12+rand()*.19, r=.14+rand()*.31;
        const l=p(u-w,a+.07,d), s=p(u+w,a,d);
        const top=p(u,a+r,d), v=p(u+.03,a,d+.15+rand()*.16);
        b.quad(leaves[1+Math.floor(rand()*6)],l,top,s,v);
        b.quad(leaves[Math.floor(rand()*4)],l,v,s,p(u-.05,a-r*1.65,d+.02));
      }
    };

    // Deep terrace fascia, clear parapet and the planted base in its shadow.
    const base=k>=9&&k<24;
    face(base?'#263827':'#253943',2.24,9.56,-1.2);
    face('stone:#393e40',2.24,.98,-1.04);
    for (let j=0;j<3;j++) {
      const y=3.24+j*2.85;
      if (base) {
        garden(y,2.85,-1.12,8);
        if ((k-9+j)%3===1) {
          const r=.29+.35*rand();
          face('wood:#784632',y+.35,1.35+r,-.82,.5-r,.5+r);
          face('#141c20',y+.48,1.09+r,-.8,.6-r,.4+r);
          face('#405052',y+.48,.53+r,-.78,.65-r,.35+r);
        }
      } else face('#38505a',y+.08,2.65,-1.17,.026,.974);
    }
    band(11.8,2.2,1.36,k>=0&&k<34?6:3,-1.2);
    ledge(trim,deck,0,1.38);
    face('glass:#89b9c9',deck,1.06,1.3,.005,.995);
    face(rail,deck+1.03,.052,1.3);
    face(trim,deck,.12,1.34);
    if (k>=6&&k<29) {
      const [a,y,c]=p(.5,11.76,.75);
      b.floor('glow:#fff3ce',a,c,.145,.145,y);
    }

    const flank=k>=34, ivy=k>=27&&k<34;
    face(flank?joint:frame,deck,roof-deck,0);
    for (let j=0;j<9;j++) {
      const y=deck+j*pitch, h=j===8?1.99:1.14;
      if (flank) {
        if ([36,40,41,44].includes(k)) {
          face('#384c59',y,2.41,.016,.06,.94);
          face('#688394',y+.18,2.04,.024,.14,.86);
          face(stone,y+2.41,h,.17);
          ledge(shadow,y+2.41,.01,.17);
        } else {
          const rows=k<48?3:2;
          for (let r=0;r<rows;r++) face(stone,y+r*pitch/rows,pitch/rows-.027,.16,.008,.992);
          if (j===8) face(stone,y+pitch,.85,.16);
        }
      } else if (ivy) garden(y,pitch,.24,k<31?11:6);
      else {
        const stripe=j===0||j>=7||(k>=15||k<4)&&(k<-8||k>=0);
        const tint=Math.floor(2.6+1.4*Math.cos(k*.21+1)+j*.34+rand());
        if (k===22||k===23) garden(y,2.41,.23,13);
        else {
          face(pane[tint],y+.026,2.36,.029,.016,.984);
          if (j<3&&k>9&&rand()<.33) face('glow:#fff6cc',y+1.86,.042,.044,.39,.5);
        }
        if (j===8&&k>=22) garden(y+2.41,h,.24,9);
        else if (stripe) band(y+2.41,h,.19,j===8?5:k<0?2:3);
        else face(pane[tint-1],y+2.43,h-.045,.029,.016,.984);
      }
    }
    // The daylight slots between blades are open, not stripes on a solid parapet.
    if (X>x+.001) b.quad('concrete:#a29e94',[x,roof,-20],p(0,roof,0),p(1,roof,0),[X,roof,-20]);
    face('metal:#635f5a',roof,3.33,-.065,.01,.113);
    for (let s=0;s<10;s++) {
      const y=roof+.07+s*.317;
      b.quad(rail,p(0,y,0),p(1,y,0),p(1,y+.134,.09),p(0,y+.134,.09));
    }
    face(trim,roof+3.19,.2,.08);
    ledge(joint,roof+3.19,-.12,.08);
  }

  b.box('stone:#928e80',-4,-.17,10,108,.17,94);
  b.box('stone:#555755',-5,0,-3.4,60,2.24,35.6);
  for (let i=0;i<14;i++) {
    const z=14.4+i*.39+(i>=7?2.45:0), d=i===6?2.84:.39;
    b.box('stone:#616263',4,0,z+d/2,21,(14-i)*.16,d);
    b.box('stone:#c1b8aa',4,(14-i)*.16-.034,z+d,21,.034,.07);
  }

  // The park view has a dark conifer close to the eye and warmer, lower crowns.
  const pine=['#192e29','#233c34','#2e4a3e','#395b44'];
  const plane=['#3c4e28','#637431','#82953f','#a4a942'];
  const ochre=['#514923','#826336','#b18a3d','#cbab4e'];
  function tree(x,z,h,col,count=8) {
    const trunk='wood:#514235', r=h*.014;
    b.rod(trunk,[x,0,z],[x,h*.95,z],r,.034,6);
    for (let j=0;j<count;j++) {
      const a=j*2.4+x, t=j/(count-1), w=h*(.25-.21*t);
      const y=h*(.36+t*.59), X=x+w*Math.sin(a), Z=z+w*Math.cos(a);
      b.rod(trunk,[x,y-h*.15,z],[X,y,Z],r*.38,.026,4);
      for (let i=0;i<3;i++) {
        const f=.55+.3*i, R=h*(.083+rand()*.062), H=R*(col===pine?.55:1);
        const u=x+(X-x)*f+rand()*R-R/2, v=z+(Z-z)*f+rand()*R-R/2, Y=y+H*(rand()-.6);
        const top=[u,Y+H,v], foot=[u,Y-H*.68,v], rim=[];
        for (let l=0;l<8;l++) {
          const angle=a+l*Math.PI/4, s=R*(.71+rand()*.58);
          rim.push([u+Math.sin(angle)*s,Y+H*(rand()-.5),v+Math.cos(angle)*s]);
        }
        for (let l=0;l<8;l+=2) {
          const c=rim[l], d=rim[l+1], e=rim[(l+2)%8];
          b.quad(col[1+Math.floor(rand()*3)],top,c,d,e);
          b.quad(col[Math.floor(rand()*2)],foot,e,d,c);
        }
      }
    }
  }
  tree(8.2,49.3,25,pine,17);
  tree(35.5,36.5,22,plane,15);
  tree(-9,33,17,ochre);
  tree(-16,21,19,pine);
  tree(-1,26,10,plane);
  tree(22,27,13,plane);
  tree(29,20,16,pine);
  tree(26,35,10,ochre);
  tree(18.5,31,7,pine);
}
