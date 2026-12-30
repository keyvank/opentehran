export const section = {
  title: 'Arg Tajrish • curved glass and bronze façade',
  fa: 'نمای منحنی شیشه‌ای و برنزی ارگ تجریش',
  photos: [
    // Balad, Arg Tajrish: poi_photo-351811 (@marco_polo.ir), review_photo-1339, poi_photo-261701
    'https://cdn.balad.ir/crowd-images/all/original/ei_1624783626860.jpg',
    'https://cdn.balad.ir/crowd-images/review-photo/4tM9hzGABXh1Gv.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/4jal8f9Efk1DFS-2bfbcadeae604313b5f9874988b0c006.jpg'
  ],
  observed: 'Above the grey stone plinth, slender silver fins run through a short panel course, two tall bronze screen courses and four tiers of blue glazing. The rim has a raised rail. The orange ارگ تجاری lettering sits between two glazed openings, with poster cases farther right.',
  estimated: 'The curve and bay pitch are fitted by eye against the doors. The study ends on the flanks. Screen perforations and reflections are suggested by tonal bands; the glazing cavity, poster graphics and stepped forecourt are simplified.',
  camera: [-2.7, 2.2, 26.8], target: [-.8, 10.3, -5]
};

export function draw(b, sign) {
  // One metre stations around the court; d measures out from the curtain wall.
  const R = 22.5, angle = s => Math.max(-22, Math.min(17, s)) / R;
  const p = (s, y, d = 0) => {
    const a = angle(s), u = s - a * R, c = Math.cos(a), t = Math.sin(a);
    return [(R - d) * t + u * c, y, R - 5 - (R - d) * c + u * t];
  };
  const face = (k, l, r, y, h, d) => b.quad(k, p(l,y,d), p(r,y,d), p(r,y+h,d), p(l,y+h,d));
  const shelf = (k, l, r, y, f, back) => b.quad(k, p(l,y,f), p(r,y,f), p(r,y,back), p(l,y,back));
  const side = (k, s, y, h, f, back) => b.quad(k, p(s,y,f), p(s,y,back), p(s,y+h,back), p(s,y+h,f));
  const label = (s,y,d,w,h,fa,en,ink) => sign(...p(s,y,d),w,h,fa,en,'transparent',ink,-angle(s));
  const silver = 'metal:#dbe0de', steel = 'metal:#828c96', dark = 'metal:#273340', light = 'glow:#fff3d4';
  const mix = (lo, hi, t) => '#' + lo.map((v,i) =>
    Math.round(v + (hi[i]-v) * Math.round(48*Math.max(0,Math.min(1,t)))/48).toString(16).padStart(2,'0')).join('');
  const levels = [4.7,5.8,8.75,11.7,14.65,17.6,20.55,24.3];
  for (let i = -28; i < 28; i++) {
    const j = i + 1, sun = .45 + .35*Math.sin(i*.115) + .05*Math.sin(i*2.7);
    face('concrete:#5a626b',i,j,0,24.3,-4.4);
    shelf('concrete:#74777c',i,j,24.3,.04,-4.4);
    shelf(dark,i,j,4.7,.06,-1.2);
    // Warm low reflections on the screened belt, cool sky on the set-back inner skin.
    for (let q = 0; q < 28; q++) {
      const tone = sun*.52 + q*.0285 - .21 + .05*Math.cos(q*.245+i*.28);
      face('metal:'+mix([83,69,67],[248,217,169],tone),i,j,4.7+q*.25,.25,0);
    }
    for (let k = 3; k < 7; k++) {
      const y = levels[k], h = levels[k+1]-y, shade = sun*.65 + [.32,.21,-.05,.14][k-3];
      face(mix([46,92,139],[158,208,231],shade),i,j,y,h,-.97);
      face('metal:#7294af',i,j,y+h-.36,.36,-.56);
      shelf('metal:#566f88',i,j,y+h-.36,-.14,-1);
      face('glass:#87c5ed',i,j,y,h,0);
    }
    if (i%7===0 || i===-3) face(light,i+.12,i+.86,18.86,.04,-.65);
    shelf(steel,i,j,11.7,0,-1);
    for (const y of levels) {
      face(y<=11.7 ? steel : dark,i,j,y-.022,.044,.024);
      shelf(steel,i,j,y-.022,.024,-.07);
    }
    // Projecting fin, recessed gasket, raised capping and parapet rail.
    face(dark,i-.053,i+.053,4.7,19.6,.01);
    for (const s of [i-.031,i+.031]) side(steel,s,4.7,19.96,.14,-.06);
    face(silver,i-.031,i+.031,4.7,19.96,.14);
    face(silver,i,j,24.31,.11,.08);
    b.rod(silver,p(i,24.67,.09),p(j,24.67,.09),.036,.036,6);
    // Base stone joints stop at the entrance and display windows.
    const entry = i>=-17 && i< -8, small = i>=2 && i<5, shop = i>=17 && i<24;
    if (entry || small || shop) {
      face(shop?'#a78e76':'#18232b',i,j,0,4.7,-2.5);
      face(steel,i,i+.045,0,3.8,-2.32);
      face(dark,i,j,0,.13,-.89);
      shelf(dark,i,j,3.8,-.72,-2.51);
      face(light,i+.08,i+.89,3.52,.053,-1.63);
      face('glass:#809aa4',i,j,0,3.8,-.94);
      face(silver,i,i+.048,0,3.8,-.9);
      face(steel,i,j,2.77,.16,-.88);
      if (entry) face('#c42826',i,j,1.03,.082,-.89);
      face('stone:#424952',i,j,3.8,.9,-.73);
    } else {
      face('#292e33',i,j,0,4.7,-.735);
      for (let n=0;n<4;n++) face('stone:'+['#505860','#545b63','#59606a'][(i+n*2+30)%3],
        i+.006,j-.006,n*1.17,1.159,-.71);
    }
    face(dark,i,j,4.58,.12,-.68);
  }
  for (const s of [-28,28]) side('concrete:#717781',s,0,24.3,.01,-4.4);
  for (const s of [-17,-8,2,5,17,24]) side('stone:#3a424c',s,0,3.8,-.7,-2.5);
  face('#1a2332',2,5,3.24,1.3,-.56);
  label(3.5,3.94,-.46,2.47,.86,'ورودی','','#ffffff');
  face('#161b20',21.6,24,2.86,.91,-.52);
  label(22.8,3.32,-.44,1.86,.6,'','adidas','#ffffff');
  // Shallow festoons above the sliding doors.
  for (let s=-17; s< -8; s+=3) for (let j=0;j<10;j++) {
    const wire = u => p(s+u*.3,4.69-.029*u*(10-u),.07);
    b.rod(dark,wire(j),wire(j+1),.012,.012,4);
    b.ball('glow:#d6edff',...wire(j),.055,.073,.055,5);
  }
  // Hooded counter beside the narrow door.
  b.box(dark,1.35,0,-4.76,1.57,1.04,.83);
  for (const x of [.64,2.06]) b.box(steel,x,1,-4.86,.055,1.56,.055);
  for (const x of [.84,1.35,1.86]) b.box(steel,x,.09,-4.33,.49,.95,.05);
  for (const y of [1.04,2.52]) b.box(silver,1.35,y,-4.76,1.75,y>2 ? .17 : .05,1.03);

  // Channel letters: paths in cm from the upper left of the sign wall (ارگ تجاری).
  const orange = 'glow:#e75317', white = '#fff6e2';
  function stroke(path, width=9) {
    const pts = path.map(([x,y],i) => {
      const [a,c]=path[Math.max(0,i-1)], [u,v]=path[Math.min(path.length-1,i+1)];
      const len = Math.hypot(u-a,v-c);
      return (r,d) => p(-8+(x+(v-c)*r/len)/100,4.7-(y-(u-a)*r/len)/100,d);
    });
    for (let i=1;i<pts.length;i++) {
      const a=pts[i-1], c=pts[i], w=width+2.3;
      for (const r of [-w,w]) b.quad(dark,a(r,-.7),c(r,-.7),c(r,-.45),a(r,-.45));
      b.quad(white,a(-w,-.45),c(-w,-.45),c(w,-.45),a(w,-.45));
      b.quad(orange,a(-width,-.438),c(-width,-.438),c(width,-.438),a(width,-.438));
    }
  }
  stroke([[944,61],[922,127],[911,138]]);
  stroke([[900,86],[883,135],[868,147],[846,155]]);
  stroke([[886,76],[811,86],[806,91],[853,108],[861,119],[854,131],[835,137],[727,138],[705,134],[696,124],[699,104]]);
  stroke([[817,70],[875,60]],3);
  stroke([[646,88],[636,119],[628,129],[609,136],[570,137],[462,137],[440,134],[436,127],[454,70]]);
  stroke([[492,97],[548,97],[564,100],[571,109],[567,122],[548,134]]);
  stroke([[410,89],[394,134],[384,145],[345,158]]);
  stroke([[379,85],[332,85],[315,88],[305,94],[305,103],[316,108],[350,114],[361,121],[359,130],[338,136],[313,138],[283,135],[268,129],[265,118],[274,89]]);
  for (const [s,y] of [[-1.88,4.07],[-1.59,4.07],[-2.94,2.97]]) {
    b.ball(white,...p(s,y,-.485),.146,.126,.055,8);
    b.ball(orange,...p(s,y,-.445),.124,.105,.04,8);
  }
  face(dark,-7.22,-5.75,2.77,1.43,-.5);
  face('#f2f1e9',-7.18,-5.77,2.82,1.36,-.4);
  for (let i=0;i<3;i++) for (let j=0;j<8;j++) {
    const arc = (v,r) => p(-5.84-(1.29-.39*i)*(1-Math.sqrt(v))+.23*r*(1-v*.93),3.17+(.96-i*.24)*v,-.36);
    b.quad('#e35424',arc(j/8,0),arc(j/8,1),arc((j+1)/8,1),arc((j+1)/8,0));
  }
  label(-6.48,2.98,-.33,1.28,.25,'','ARG Center','#29344a');

  // Flat poster cases on the curved pier; colour blocks suggest the photographed prints.
  for (const s of [5.8,11.6]) {
    const a=angle(s+2.5), [x,,z]=p(s+2.5,0,-.46), sn=Math.sin(a), cs=Math.cos(a);
    const at = (u,y,d) => [x+cs*(u-2.5)-sn*d,y,z+sn*(u-2.5)+cs*d];
    const panel = (k,l,r,y,h,d) => b.quad(k,at(l,y,d),at(r,y,d),at(r,y+h,d),at(l,y+h,d));
    panel(dark,-.08,5.08,.77,2.95,0);
    for (const u of [-.08,5.08]) b.quad(steel,at(u,.77,0),at(u,.77,-.46),at(u,3.72,-.46),at(u,3.72,0));
    const film=s<10;
    const oval = (k,u,y,r,h,d) => {
      const edge = n => at(u+r*Math.sin(n*Math.PI/8),y+h*Math.cos(n*Math.PI/8),d);
      for (let i=0;i<16;i+=2) b.quad(k,at(u,y,d),edge(i),edge(i+1),edge(i+2));
    };
    panel(film?'#dce4e6':'#167fb2',0,5,.85,2.79,.015);
    for (let j=0;j<(film?3:1);j++) {
      const u=film ? .84+j*1.65 : 1.75, y=film ? [2.26,2.76,1.88][j] : 2.71, r=film ? [.19,.32,.24][j] : .44;
      if (film) panel(['#a22e42','#849fbd','#d9b6b9'][j],u-.8,u+.8,2.36,1.27,.023);
      else oval('#dd9f4d',3.75,3,.94,.33,.023);
      b.quad(['#343753','#3d5f87','#832845'][j],at(u-.68,.86,.04),at(u+.71,.86,.04),at(u+r,y-r,.04),at(u-r,y-r,.04));
      oval('#252b4c',u,y,r*1.24,r*1.55,.043);
      oval('#ce9378',u+.075,y-.035,r*.86,r*1.04,.048);
      for (let n=0;n<3;n++) panel(white,u-.56,u+.55-.13*n,1.18-.09*n,.047,.051);
    }
    panel('glass:#c2d7de',0,5,.85,2.79,.065);
  }
  // Granite court and terraced edge. The entrance landing is the datum.
  b.box('stone:#8b9196',0,-.42,-2,54,.42,16);
  for (let i=-18;i<=18;i++) b.floor('#636970',i*1.4,0,.014,12,.003);
  for (let i=-4;i<=4;i++) b.floor('#636970',0,i*1.4,51,.014,.004);
  b.quad('fabric:#a71925',p(-13,.012,-.89),p(-11,.012,-.89),[8,.012,1.13],[7,.012,2.47]);
  b.box('stone:#74787b',0,-2.4,18,54,.3,25);
  for (const x of [-19.5,19.5]) b.box('stone:#888e94',x,-2.1,9,15,2.1,6);
  for (const [x,w,n] of [[-9.2,5.6,12],[2.8,18.4,6]]) for (let j=0;j<n;j++) {
    const y=-(j+1)*2.1/n, z=6+(j+.5)*6/n;
    b.box('stone:#646973',x,y-.35,z,w,.348,6/n);
    b.box('stone:#a4a8aa',x,y-.052,z+.022,w,.052,6/n);
    if (n===12 || j%2) continue;
    for (const u of [-5.95,11.55]) {
      b.box('wood:#302c28',u,y,z,.82,.77,.82);
      for (let k=0;k<6;k++) b.box('wood:#554637',u,y+.04+k*.123,z,.86,.111,.86);
      b.rod('wood:#4c3b2b',[u,y+.73,z],[u,y+1.7,z],.05,.036);
      for (let k=0;k<4;k++) b.ball(k%2?'#405931':'#344d2d',u+.075*Math.sin(k*4),y+1.62+k*.31,z,
        .56-.074*k,.64,.49-.07*k,8);
    }
  }
}
