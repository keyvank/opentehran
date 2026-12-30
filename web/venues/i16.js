const bays = [-1, .92, 2.84], tables = [-1.46, -4.46, -7.18].flatMap(z => [-1.14, 1.98].map(x => [x, z]));
export const venue = {
  name: 'Nayeb Kabab', fa: 'رستوران نایب',
  photos: ['https://balad.ir/p/1hdi7tnxdWZKxC/gallery'], // poi_photo-1663748 (street), -1663749 (hall), review_photo-122049 (table)
  observed: 'Balad رستوران نایب on Tor off South Mofatteh, Iranshahr, 10 m from the pin. The blade reads چلوکباب and نایب with a small محمد. Three cream bell shades, oval scroll guards, lanterns and another tier above. Inside: tied patterned curtains, dark display wall, cream panels, gilt frame, scalloped cloths and gold diamonds, ladder chairs and flower vases.',
  estimated: 'Oblique, cropped street view: bay widths, entrance at near end and upper extent inferred. Room depth, repeat of wall details and seating plan estimated from two interior views.',
  width: 7.8, depth: 8.6, entry: -2.82, eye: [-3.43, 2.64, .117], aim: [-.66, -.09],
  solids: [[0,-8.52,3.9,.08], [3.8,-4.22,.1,4.22], [-3.68,-4.22,.22,4.22],
    [.92,-.16,2.98,.16], ...tables.map(([x,z]) => [x,z,.92,.92])],
};

const iron = 'metal:#352e2a', bronze = 'metal:#987149', gold = 'metal:#c7a361', oak = 'wood:#392726',
  trim = 'wood:#281e1d', pale = 'stone:#cfb897', cloth = 'fabric:#f8eed9', ivory = '#fff6db', flower = '#6e872e';
const { sin, cos, PI, hypot } = Math, sides = [-1, 1];
const arc = (n, f) => Array.from({length: n + 1}, (_,i) => f(i / n));

export function draw(b, sign) {
  const box = (...a) => b.box(...a), quad = (...a) => b.quad(...a);
  // Flat bar bent in the local plane; use for both the window irons and the blade filigree.
  function ribbon(key, project, points, w, depth=0) {
    let a, d;
    points.forEach(([x,y],i) => {
      const [u,v] = points[i-1] || points[i], [s,t] = points[i+1] || points[i];
      const k = w / (2 * hypot(s-u,t-v)), dx = k*(t-v), dy = k*(u-s);
      const c = project(x+dx,y+dy), e = project(x-dx,y-dy);
      if (i) {
        quad(key,a,c,e,d);
        if (depth) quad(key,a,c,[c[0],c[1],c[2]-depth],[a[0],a[1],a[2]-depth]);
      }
      a=c; d=e;
    });
  }
  // Travertine shopfront. The door leaf is open against the end wall.
  box('tile:#dac9ae',0,-.12,-4.3,7.8,.12,8.6);
  box('plaster:#e7d8bd',0,2.73,-4.3,7.8,.16,8.6);
  box(pale,0,2.89,-4.418,7.8,2.86,8.364);
  box(pale,0,2.89,-.118,7.8,.45,.236);
  box(pale,-2.978,3.34,-.118,1.844,1.84,.236);
  box(pale,0,5.18,-.118,7.8,.57,.236);
  box('plaster:#e4d1ad',0,0,-8.52,7.8,2.73,.16);
  for (const s of sides) box('plaster:#e4d1ad',s*3.82,0,-4.22,.16,2.73,8.44);
  box(pale,.92,0,-.156,5.96,.68,.288);
  box(pale,0,2.53,-.15,7.8,.2,.3);
  box(trim,-3.65,0,-.17,.23,2.53,.28);
  box(trim,-2.83,2.22,-.16,1.52,.092,.2);
  box('glass:#a8c0c6',-2.83,2.312,-.17,1.52,.218,.025);
  box('metal:#83766b',-2.833,0,-.181,1.518,.014,.35);
  box('glass:#739097',-3.56,0,-.94,.027,2.2,1.28);
  for (const z of [-.32,-1.56]) box(trim,-3.56,0,z,.075,2.2,.068);
  for (const y of [0,2.12]) box(trim,-3.56,y,-.94,.075,.08,1.28);
  box(bronze,-3.49,.81,-1.42,.036,.36,.036);
  for (const x of [-1.96,-.04,1.88,3.8]) {
    box(pale,x,.68,x>3 ? -.204 : -.15,.194,1.85,x>3 ? .192 : .3);
    box(pale,x,3.34,-.118,.194,1.84,.236);
    box(trim,x,0,-.317,.16,2.73,.047);
    // Patinated, peaked hexagonal wall lanterns.
    if (x < 3) {
      box(iron,x,2.91,.083,.045,.045,.19);
      b.lathe('glow:#f3c682',x,.175,2.68,[[.048,0],[.094,.226]],6);
      b.lathe(iron,x,.175,2.65,[[.02,0],[.055,.035],[.05,.05]],6);
      b.lathe(iron,x,.175,2.90,[[.116,0],[.11,.02],[.025,.128],[.004,.178]],6);
      for (let a=0;a<6;a++) {
        const p = (r,y) => [x+r*cos(a*PI/3),y,.175+r*sin(a*PI/3)];
        b.rod(iron,p(.05,2.683),p(.095,2.91),.008,.008,4);
      }
    }
  }
  b.rod('metal:#91877b',[3.824,.016,-.057],[3.824,2.56,-.057],.047,.047,8);
  for (const y of [.728,1.832]) b.disc(iron,3.824,-.057,y,.055,.055,.026,10);
  for (const x of bays) for (const high of [0,2.65]) {
    const y = high+.69;
    if (high) box('#342d2a',x,y,-.228,1.72,1.84,.013);
    box('glass:#708689',x,y,-.191,1.72,1.84,.017);
    const f = -.146;
    for (const dx of [-.828,0,.828]) box(trim,x+dx,y,f,.068,1.84,.062);
    for (const h of [0,1.53,1.78]) box(trim,x,y+h,f,1.72,.06,.062);
    box('stone:#af9675',x,y-.039,-.164,1.76,.048,.324);
    // A broad lower valance, piping and the change in curvature at the flare.
    const profile = [[.94,0],[.94,.022],[.94,.234],[1,.258],[1,.276],[.83,.38],[.67,.579],[.43,.681],[.009,.724]];
    const hood = (i,j) => [x+.952*profile[j][0]*cos(i*PI/18),high+2.322+profile[j][1],.79*profile[j][0]*sin(i*PI/18)];
    for (let i=0;i<18;i++) for (let j=0;j<8;j++)
      quad(j===0 || j===3 ? 'fabric:#c3b699' : j===2 ? '#8b7f69' : 'fabric:#eee4ce',
        hood(i,j),hood(i+1,j),hood(i+1,j+1),hood(i,j+1));
    const z = -.023, guard = (u,h) => [x+u,y+h,z];
    for (const s of sides) {
      box(iron,x+s*.822,y,z,.026,.713,.029);
      box(iron,x+s*.82,y+.677,z-.067,.019,.027,.14);
      ribbon(iron,guard,[[s*.83,.693],[s*.393,.693],[s*.275,.72],[s*.146,.81],[0,.847]],.027,.023);
      ribbon(iron,guard,[[s*.825,.021],[s*.647,.021],[s*.59,.15],[s*.439,.212],[s*.285,.129],[s*.185,.15],[0,.054]],.023);
      for (const v of sides) ribbon(iron,guard,arc(17,t => {
        const a = 1.98+t*7.61, r = .167-.151*t;
        return [s*(.53+r*cos(a)),.367+v*(.134+1.245*r*sin(a))];
      }),.02);
      ribbon(iron,guard,arc(11,t => [s*(.729+(.105-.093*t)*cos(3.13+7*t)),.116+(.107-.09*t)*sin(3.13+7*t)]),.024);
      ribbon(iron,guard,arc(18,t => [s*(.071+.098*sin(1.46*PI*t)),.337+.265*cos(PI*t)]),.024);
      if (!high) ribbon(iron,guard,arc(14,t => [s*(.103+(.088-.078*t)*cos(3.14+7*t)),.546+(.091-.081*t)*sin(3.14+7*t)]),.021);
    }
    for (const r of [.286,.333]) ribbon(iron,guard,arc(36,t => [r*cos(2*PI*t),.438+1.10*r*sin(2*PI*t)]),.026,.022);
    if (high) continue;
    // Paired curtains gathered into brass ties over a polished sill.
    box(oak,x,.682,-.278,1.77,.061,.159);
    for (const s of sides) {
      const pleat = (i,j) => [x+s*([.85,.863,.854][j]-i*[.035,.021,.085][j]),[.739,1.18,2.58][j],-.27-(i%2)*.074];
      for (let i=0;i<9;i++) for (let j=0;j<2;j++)
        quad(['fabric:#67422d','fabric:#c29461','fabric:#3c2923','fabric:#dab785'][i%4],pleat(i,j),pleat(i+1,j),pleat(i+1,j+1),pleat(i,j+1));
      for (let i=0;i<8;i+=2) for (let j=0;j<6;j++) {
        const brocade = (a,v) => [x+s*(.864-a*(.021+.064*v)),1.18+v*1.4,-.347];
        const t = .11+.155*j;
        quad('fabric:#af8752',brocade(i+1,t-.059),brocade(i+1.52,t),brocade(i+1,t+.059),brocade(i+.48,t));
      }
      box(gold,x+s*.77,1.153,-.328,.218,.052,.061);
    }
  }

  // Double-sided blade. Coordinates on its faces are measured from the wine-coloured oval.
  const blade = 3.772;
  box('wood:#252329',blade,2.61,.592,.109,1.93,1.184);
  for (const z of [.026,1.161]) box(iron,blade,2.61,z,.146,1.93,.047);
  for (const y of [2.608,4.498]) box('metal:#605653',blade,y,.592,.15,.046,1.19);
  for (const s of sides) {
    const logo = (u,v,d=.082) => [blade+s*d,3.354+v,.592-s*u];
    for (let i=-5;i<=5;i++) box('wood:#353137',blade+s*.058,2.66,.592+i*.102,.013,1.83,.098);
    for (const v of sides) for (const t of sides) {
      const curl = [[t*.212,v*.241],[t*.278,v*.311],[t*.259,v*.329],...arc(22,i => {
        const a=-1.35-i*8, r=.112-.102*i;
        return [t*(.09+r*cos(a)),v*(.394+r*.78*sin(a))];
      })];
      ribbon(gold,logo,curl,.061);
      ribbon(ivory,(x,y) => logo(x,y,.084),curl,.019);
    }
    const oval = arc(44,t => [.512*cos(2*PI*t),.307*sin(2*PI*t)]);
    const front = (u,v) => logo(u,v,.09);
    for (let i=0;i<22;i++) quad('#793749',front(...oval[i]),front(...oval[i+1]),front(...oval[43-i]),front(...oval[44-i]));
    for (const r of [1,.869]) ribbon(ivory,(u,v)=>logo(u*r,v*r,.095),oval,.014);
    // The long bowl and lozenge dots of the painted نایب, not plain typeset letters.
    const nib = (x,y) => logo(x,y,.1);
    for (const pen of [
      [[-.327,.04,-.048],[-.315,.008,-.064],[-.273,-.004,-.074],[-.201,-.008,-.073],[-.093,-.002,-.059],[-.006,.012,-.028],[.045,.04,.013],[.073,.089,.056],[.106,.094,.059],[.124,.126,.121]],
      [[.149,.016,-.016],[.16,.11,-.037],[.18,.174,-.046],[.197,.19,-.04],[.18,.043,-.043],[.21,.016,-.023],[.239,.014,.006],[.255,.064,.06]]
    ]) for (let i=1;i<pen.length;i++) {
      const [a,c,d]=pen[i-1], [f,g,h]=pen[i];
      quad(ivory,nib(a,c),nib(f,g),nib(f,h),nib(a,d));
    }
    for (const [u,v] of [[-.176,-.154],[.044,-.125],[.106,-.119],[.26,.166]])
      quad(ivory,nib(u-.033,v-.012),nib(u-.013,v+.034),nib(u+.031,v+.015),nib(u+.011,v-.034));
    box('#783e4c',blade+s*.075,2.694,.592,.017,.142,1.042);
    const text = (u,v,w,h,fa) => sign(...logo(u,v,.109),w,h,fa,'','transparent','#fff1d2',s*PI/2);
    text(0,.841,1.038,.402,'چلوکباب');
    text(-.213,.068,.174,.098,'محمد');
    text(0,-.588,1.018,.15,'تلفن ۸۸۸۲۱۵۵۰');
  }

  // Dining room dado, dark boxed cross-beam and framed floral relief.
  for (const s of sides) {
    box(pale,s*3.726,0,-4.35,.043,1.23,8.17);
    box(trim,s*3.661,0,-4.29,.165,2.73,.359);
    for (const y of [0,1.18,2.61]) box(trim,s*3.698,y,-4.35,.106,.114,8.17);
  }
  box(oak,0,2.561,-4.29,7.43,.169,.364);
  for (let i=-5;i<=5;i++) box(pale,i*.663,0,-8.416,.66,1.198,.054);
  for (const y of [0,1.18,2.61]) box(trim,0,y,-8.393,7.48,.114,.106);
  for (const [k,r,z] of [[gold,.683,-8.374],['#927251',.599,-8.35],[gold,.455,-8.323],['#6f7062',.404,-8.311]])
    box(k,0,1.962-r/2,z,r,r,.041);
  for (const s of [-1,0,1]) {
    b.rod(iron,[0,1.763,-8.28],[s*.116,2.006+s*.057,-8.28],.012,.003,5);
    b.ball('#c6baa0',s*.116,2.006+s*.057,-8.268,.065,.057,.027,5);
  }
  for (const s of sides) for (const x of [1.035,3.166]) {
    b.ball(bronze,s*x,1.91,-8.383,.074,.074,.041,6);
    for (let i=0;i<8;i++) {
      const p = j => [s*x,1.91+.191*sin(PI*j/8)+j*.014,-8.348+.087*(1-cos(PI*j/8))];
      b.rod(bronze,p(i),p(i+1),.008,.008,4);
    }
    b.ball('glow:#fff1b7',s*x,1.982,-8.175,.069,.083,.069,8);
  }
  for (const z of [-2.114,-6.162]) {
    b.ball(bronze,3.69,1.91,z,.045,.077,.077,6);
    for (let i=0;i<8;i++) {
      const p = j => [3.65-.087*(1-cos(PI*j/8)),1.91+.191*sin(PI*j/8)+j*.014,z];
      b.rod(bronze,p(i),p(i+1),.008,.008,4);
    }
    b.ball('glow:#fff1b7',3.475,1.982,z,.069,.083,.069,8);
  }
  box(oak,-3.622,0,-3.45,.22,2.73,3.62);
  for (const z of [-2.275,-3.05]) {
    box('#6e787a',-3.508,.39,z,.015,2.03,.557);
    box('glass:#a8c6ce',-3.496,.39,z,.006,2.03,.557);
  }
  box('tile:#e9dfcc',-3.509,.39,-4.616,.012,2.03,.773);
  for (const y of [.425,1.081,1.747,2.359]) box(trim,-3.43,y,-4.616,.153,.08,.787);
  box(iron,-3.418,2.087,-4.616,.009,.274,.009);
  b.ball('fabric:#497331',-3.418,2.084,-4.616,.122,.129,.124,8);
  b.lathe(ivory,-3.436,-4.616,1.16,[[.066,0],[.084,.124],[.043,.213]],8);
  b.ball('#942843',-3.436,1.423,-4.616,.081,.082,.107,6);
  b.ball('glow:#fff6c1',-3.465,2.126,-3.818,.093,.092,.091,8);

  for (const [i,[x,z]] of tables.entries()) {
    box(cloth,x,.734,z,1.01,.038,1.01);
    quad('fabric:#deba78',[x-.505,.775,z],[x,.775,z+.505],[x+.505,.775,z],[x,.775,z-.505]);
    // Four matched drops, longer at the corners, with a scalloped edge.
    for (const [u,v] of [[1,0],[0,1],[-1,0],[0,-1]]) {
      const at = (a,h,d) => [x+u*d-v*a,h,z+v*d+u*a];
      const part = (k,a,h,d,w,H,D) => box(k,...at(a,h,d),u?D:w,H,u?w:D);
      part(oak,.391,0,.391,.085,.734,.085);
      for (let n=0;n<28;n++) {
        const hem = j => at((j-14)*.038,.52-.15*(Math.abs(j-14)/14)**6-(j%2)*.018,.532);
        quad(cloth,at((n-14)*.505/14,.771,.505),at((n-13)*.505/14,.771,.505),hem(n+1),hem(n));
      }
      quad('fabric:#caa561',at(-.108,.774,.506),at(.108,.774,.506),at(.006,.662,.525),at(-.006,.662,.525));
      for (const s of sides) {
        part(trim,s*.198,0,.875,.036,.93,.039);
        part(trim,s*.18,0,.523,.036,.435,.039);
        part(oak,s*.181,.148,.699,.025,.03,.35);
      }
      part(oak,0,.383,.689,.425,.057,.409);
      part('fabric:#ecdbbd',0,.44,.68,.406,.043,.368);
      if (u) for (const h of [.542,.693,.83]) part(oak,0,h,.878,.401,.086,.03);
      else for (const h of [.58,.778]) for (let n=-3;n<3;n++) {
        const slat = (j,H,d) => at(j*.067,h+H,.933-.006*j*j+d);
        quad(oak,slat(n,0,0),slat(n+1,0,0),slat(n+1,.134,0),slat(n,.134,0));
        quad(oak,slat(n,.134,0),slat(n+1,.134,0),slat(n+1,.134,-.026),slat(n,.134,-.026));
      }
      if ((v && i%2) || (u && !(i%2))) continue;
      b.lathe(ivory,x+u*.323,z+v*.323,.778,[[.001,0],[.076,.002],[.123,.023],[.127,.021]],10);
      part('metal:#abac9f',.151,.779,.318,.016,.009,.194);
      const [gx,,gz] = at(.217,0,.225);
      b.lathe('glass:#e2ece4',gx,gz,.776,[[.043,0],[.006,.009],[.006,.067],[.046,.102],[.052,.143],[.046,.188]],8);
    }
    const nx = x+.31*(1-i%2), nz = z+.31*(i%2);
    b.disc(ivory,nx,nz,.776,.048,.077,.034,8);
    for (const s of sides) for (let j=0;j<4;j++) {
      const napkin = (a,h) => [nx+a,.78+h,nz+s*(h ? 0 : .072)+j*.009];
      quad(cloth,napkin(-.081,0),napkin(.081,0),napkin(.01,.132+j*.004),napkin(-.01,.132+j*.004));
    }
    b.lathe(ivory,x,z,.779,[[.065,0],[.038,.061],[.035,.134],[.058,.173]],9);
    const petal = ['#9a2c60','#edc82b','#ed98a5'][i%3];
    for (let j=0;j<5;j++) {
      const a=2*PI*j/5, X=x+.121*cos(a), Z=z+.121*sin(a), h=1.294-(j%2)*.077;
      b.rod(flower,[x,.917,z],[X,h,Z],.005,.004,4);
      quad('#456a23',[x,.959,z],[x+.46*(X-x)-.035*sin(a),1.01,z+.46*(Z-z)+.035*cos(a)],[X,1.08,Z],[x+.46*(X-x)+.035*sin(a),1.01,z+.46*(Z-z)-.035*cos(a)]);
      b.lathe(petal,X,Z,h-.021,[[.005,0],[.046,.026],[.032,.045],[.003,.053]],7);
      for (let k=0;k<8;k++) {
        const tip = (r,t,y) => [X+r*cos(a+k*PI/4+t),h+y,Z+r*sin(a+k*PI/4+t)];
        quad(petal,tip(.013,0,.026),tip(.05,-.36,.018),tip(.066,0,.014*(k%2)),tip(.05,.36,.018));
      }
    }
  }
}
