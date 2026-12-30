// Atlas Mall, Tehran. Balad poi_photo-374955, poi_photo-374956 (@marco_polo.ir),
// poi_photo-1234702 (right return and roof screen), poi_photo-1883513 (panel and sill detail).
export const section = {
  title: 'Atlas Mall · Interrupted ribbons of the curved façade',
  fa: 'اطلس مال؛ نوارهای گسستهٔ نمای منحنی',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605376973.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605377041.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/cfc3b89cc4944f208b68e032e89c2c9c-20221002084515_IMG_4414.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/707e7a821b3c4b82aa43c04e2b85fa91-image_picker97e7d6cb-236d-4a72-af38-3d4f60d16383.jpg'
  ],
  observed: 'Four cream bands stop on one mullion of the blue glass curve. Each has three courses, a projecting lip and a dark underside. Two bays of greenery, three of glass and a planted corner sit below an open slatted crown.',
  estimated: 'A slice from the podium terrace up. Bay width, floor pitch, radii, joint depths and the short return are scaled by eye. Reflections and foliage are simplified; the flat back is a section cut.',
  camera: [-8, 3.5, 35], target: [0, 16.9, -1]
};

export function draw(b) {
  const bay = 1.24, pitch = 3.96, pane = 2.58, crown = 8 * pitch + pane, roof = crown + 2.24;
  const R = bay * 32 / Math.PI, r = bay * 6 / Math.PI, back = -R - .34;
  const dark = 'metal:#303947', silver = 'metal:#bcc5c8', ivory = 'metal:#deddda';
  const stone = ['stone:#dfd3bf','stone:#e4d8c6','stone:#e1d5c5','stone:#e6dac9'];
  let seed = 132;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  // Station zero is the stopped edge. Straight chords between glazing bars;
  // the two different quarter circles share a tangent with the flat run.
  function p(u, y, d = 0) {
    if (!Number.isInteger(u)) {
      const i = Math.floor(u), a = p(i,y,d), c = p(i+1,y,d);
      return [a[0]+(c[0]-a[0])*(u-i), y, a[2]+(c[2]-a[2])*(u-i)];
    }
    if (u < 4) {
      const t = (u-4) * Math.PI / 32;
      return [(R+d)*Math.sin(t), y, (R+d)*Math.cos(t)-R];
    }
    if (u <= 13) return [(u-4)*bay,y,d];
    const t = (Math.min(u,16)-13)*Math.PI/6;
    return [9*bay+(r+d)*Math.sin(t), y, (r+d)*Math.cos(t)-r+Math.max(0,u-16)*(back+r)/8];
  }
  const face = (k,i,j,y,h,d) => b.quad(k,p(i,y,d),p(j,y,d),p(j,y+h,d),p(i,y+h,d));
  const shelf = (k,i,y,d,e) => b.quad(k,p(i,y,d),p(i+1,y,d),p(i+1,y,e),p(i,y,e));
  const end = (k,i,y,h,d,e) => b.quad(k,p(i,y,d),p(i,y,e),p(i,y+h,e),p(i,y+h,d));
  function courses(i,y,h,n,d) {
    face('metal:#716960',i,i+1,y,h,d-.025);
    for (let j=0; j<n; j++)
      face(stone[Math.floor(random()*4)],i+.007,i+.993,y+j*h/n+.011,h/n-.022,d);
  }
  function band(i,y,h,n,d=.17) {
    courses(i,y+.06,h-.1,n,d);
    face('metal:#948579',i,i+1,y,.06,d-.015);
    face('metal:#e7e1d6',i,i+1,y+h-.04,.04,d+.045);
    if (y<0) return shelf(silver,i,y+h,d+.045,d);
    shelf('metal:#5b5147',i,y,d,-.12);
    shelf(silver,i,y+h,d+.045,-.06);
    if (i===0 || i===-12) end('metal:#93877a',i,y,h,d,-.06);
    if (i===5 || i===10) end('metal:#93877a',i+1,y,h,d,-.06);
  }

  const blue = ['#93b7d9','#81a9d1','#799fca','#739ac7','#7194c2','#678cba','#6083ad'];
  function glazing(i,y,h,f,spandrel=false) {
    const tint = Math.min(6,Math.floor(f*.44 + Math.abs(i-2)*.18 + random()*1.55));
    face(spandrel ? '#526f96' : blue[tint],i+.014,i+.986,y+.027,h-.05,-.16);
    if (!spandrel && (f<3 || random()<.24)) {
      const drop = (.16+random()*.34)*h;
      face(blue[Math.max(0,tint-2)],i+.014,i+.986,y+h-drop,drop-.029,-.14);
    }
    if (i>=8 && i<11 && (f===1 || f===2 || f===6)) {
      for (let j=0; j<3; j++) {
        face('#c9dcee',i+.05,i+.97,y+.5+j*.38,.015,-.09);
        b.disc('glow:#fff1cd',(i-3.5)*bay,-.08,y+.64+j*.38,.049,.049,.023,7);
      }
    }
    face('glass:#80ace2',i+.01,i+.99,y+.014,h-.028,0);
    face(dark,i,i+.024,y,h,.006);
    face(dark,i,i+1,y,.027,.008);
    face('metal:#a7bacb',i+.024,i+.031,y,h,.007);
  }

  // Overlapping folded sprays in front of the planting substrate.
  const leaf = ['#192f24','#223d25','#314a2b','#486332','#667f3e','#87914f'];
  function planted(i,y,h) {
    face('#213324',i,i+1,y,h,.09);
    for (let n=0; n<h*9; n++) {
      const u=i+random(), v=y+random()*h, w=.16+random()*.18, l=.18+random()*.36;
      const d=.16+random()*.21, tone=Math.floor(2.3+Math.sin(v*1.7+u)*.88+random()*1.62);
      const a=p(u-w,v+.09,d-.1), c=p(u+w,v-.02,d-.09), tip=p(u+.06,v-l,d);
      const mid=p(u,v,d+.1);
      const pale = Math.hypot(u-6.85,v-13.2)<.83;
      b.quad(pale ? '#81947a' : leaf[tone],a,mid,c,p(u-.05,v+l*.5,d-.055));
      b.quad(leaf[tone-1],a,tip,c,mid);
    }
  }
  // Trailing stems over the wood-lined lintel of the three upper lights.
  for (let k=0; k<36; k++) {
    const u=9.76+random()*.72, l=.34+random()*.92;
    for (let j=0; j<4; j++) {
      const v=crown+.22-l*j/4, t=u+.04*Math.sin(j+k);
      face(leaf[1+k%4],t,t+.042,v-l/4,l/4+.03,.29+.022*j);
    }
  }

  for (let i=-12; i<24; i++) {
    face(dark,i,i+1,0,roof,-.19);
    if (i>=16) {
      const opening = i===17 || i===21 || i===22;
      for (let f=0; f<9; f++) {
        const y=f*pitch;
        if (opening) {
          glazing(i,y,pane,f);
          for (const j of [i,i+1]) if (j!==22) end('stone:#b9a891',j,y,pane,.18,-.15);
          shelf('stone:#b9a891',i,y,.18,-.15);
        } else courses(i,y,pane,6,.18);
        courses(i,y+pane,f===8 ? 2.24 : pitch-pane,f===8 ? 5 : 3,.18);
      }
    } else if (i>=11) planted(i,0,roof);
    else for (let f=0; f<9; f++) {
      const y=f*pitch, s=y+pane;
      if (f>0 && i>=6 && i<8) planted(i,y,pane);
      else glazing(i,y,pane,f);
      if (i>=6 && (f===8 || f===0)) {
        planted(i,s,f===8 ? 2.24 : pitch-pane);
        if (f===8 && i>=8) face('wood:#895f43',i,i+1,s,.17,.19);
      } else if (i<0 && f>=3 && f<=6) glazing(i,s,pitch-pane,f,true);
      else band(i,s,f===8 ? 2.24 : pitch-pane,f===8 ? 5 : 3);
    }

    // See-through roof screen, with darker setback stanchions and a folded coping.
    face(silver,i,i+.093,roof,3.54,-.055);
    face('metal:#8d9496',i+.46,i+.51,roof,3.54,-.085);
    for (let j=0; j<9; j++) {
      const y=roof+.13+j*.34;
      face(ivory,i,i+1,y,.174,.18);
      shelf('metal:#969fa3',i,y,.18,-.12);
    }
    courses(i,roof+3.1,.44,3,.18);
    shelf(ivory,i,roof+3.54,.18,-.14);

    // Terrace fascia and clear low rail on the projecting podium edge.
    band(i,-2.36,2.36,6,2.42);
    face('glass:#8daeba',i+.009,i+.991,.01,1.08,2.36);
    face(silver,i,i+1,1.065,.047,2.39);
    face('metal:#829097',i,i+1,.01,.095,2.39);
    face(silver,i,i+.017,.04,1.04,2.375);
    end(dark,i,-.15,.22,2.34,2.54);
    if (i<16) {
      for (const [y,d,key] of [[roof,.17,'concrete:#96928a'],[0,2.42,'stone:#a49e94'],[-2.36,2.42,'concrete:#aca598']]) {
        const a=p(i,y,d), c=p(i+1,y,d);
        b.quad(key,a,c,[c[0],y,back],[a[0],y,back]);
      }
    }
  }
  for (const [y,h,d] of [[0,roof,.17],[-2.36,2.36,2.42]]) {
    const x=p(-12,y,d)[0], z=p(16,y,d)[0];
    b.quad('concrete:#989792',[x,y,back],[x,y+h,back],[z,y+h,back],[z,y,back]);
    b.quad(dark,[x,y,back],p(-12,y,d),p(-12,y+h,d),[x,y+h,back]);
  }
}
