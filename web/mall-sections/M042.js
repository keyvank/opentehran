export const section = {
  title: 'Arg Tajrish · Planted granite steps from the street',
  fa: 'ارگ تجریش · سکوهای سنگی و گلدان‌های ورودی',
  photos: [
    'https://cdn.balad.ir/crowd-images/review-photo/4tM9hzGABXh1Gv.jpg', // Balad review_photo-1339
    'https://cdn.balad.ir/crowd-images/all/original/ei_1624783626860.jpg', // poi_photo-351811, @marco_polo.ir
    'https://cdn.balad.ir/crowd-images/all/original/4jal8f9Efk1DFS-2bfbcadeae604313b5f9874988b0c006.jpg' // poi_photo-261701
  ],
  observed: 'Deep seating tiers have jointed grey granite fronts, projecting caps and dark recessed toes. A climbing row of evergreens in square slatted tubs separates them from a lighter, diagonally patterned strip. The orange Arg lettering appears over the crest.',
  estimated: 'Nine rises, tread depths, planting heights and the setback to the doors are scaled from people in the photos. The left diagonals are treated as stone inlay. The forecourt edges are cropped; the screen mesh and displays above the landing are simplified.',
  camera: [.96, 1.65, 9.12], target: [-.54, 2.91, 0]
};

export function draw(b, sign) {
  const {sin, cos} = Math, iron = 'metal:#303234', silver = 'metal:#cbc8be', joint = 'stone:#393d43';
  const granite = ['stone:#87888a', 'stone:#818288', 'stone:#8a8b8e', 'stone:#84868b'];
  const leaves = ['#364730', '#465939', '#495f3b', '#60774b', '#324632'];
  const wood = ['wood:#413c34', 'wood:#383531', 'wood:#464139'];
  const rise = .45, tread = .94, crest = 9 * rise;

  function tub(x, y, z, i) {
    b.floor(joint, x, z, .84, .83, y+.003);
    for (const dx of [-.29,.29]) b.box(iron, x+dx, y, z, .086, .09, .69);
    b.box('#24241e', x, y+.069, z, .725, .655, .725);
    for (let j=0; j<8; j++) b.box(wood[(j+i)%3], x, y+.075+j*.082, z, .768, .074, .768);
    for (const dz of [-.33,.33]) for (const h of [.115,.687])
      b.box('metal:#827364', x+.385, y+h, z+dz, .004, .017, .017);
    b.floor('#342c21', x, z, .692, .692, y+.725);
    for (let j=0; j<23; j++) {
      const a = 2.4*j, u = x+.31*sin(a), v = z+.31*cos(a), h = y+.76+.085*cos(12*j);
      b.quad('#89915a',[u-.025,y+.724,v],[u+.025,y+.724,v],[u+.04,h,v+.04],[u+.02,h,v+.04]);
    }
    // Narrow, uneven spires of foliage with separate fans on the outside.
    const h = 1.86+.25*sin(2.1*i), foot = y+.86, r = .34+.05*cos(3*i);
    b.rod('wood:#514236',[x,y+.71,z],[x,y+1.64,z],.05,.021);
    b.lathe('#273a27',x,z,foot,[[.05,0],[r,.17*h],[r*.89,.48*h],[r*.51,.75*h],[.015,h]],9);
    for (let j=0; j<62; j++) {
      const a = j*2.4+i, t = j/62, u = sin(a), v = cos(a);
      const w = r*(.85-.68*t+.33*sin(3.14*t))*(.92+.19*sin(14*a)), top = foot+h*(.2+.79*t+.055*cos(7*a));
      const p = [x+u*w*.58,top-.33,z+v*w*.58], q = [x+u*w*1.41,top,z+v*w*1.41];
      b.rod(leaves[(i+j)%5],p,q,.068+.078*(1-t),.009,5);
      for (const d of [-.12,.12]) {
        const tip = [q[0]+u*.07+v*d,top-.045,q[2]+v*.07-u*d];
        b.quad(leaves[(j+3)%5],p,[p[0]+u*.11,p[1],p[2]+v*.11],tip,[tip[0],top-.023,tip[2]]);
      }
    }
  }

  // Street paving and the sloped cheek of the flight.
  b.box(joint, 1, -.23, 7.5, 24, .225, 7);
  for (let j=0; j<10; j++) for (let k=0; k<17; k++)
    b.floor(granite[(j+3*k)%4], -10.2+1.4*k, 4.58+j*.7, 1.391, .693, 0);
  const high = z => .88 + (4.23-z)*rise/tread;
  for (let i=0; i<9; i++) {
    const front = 4.23-i*tread, back = front-tread, z = (front+back)/2, y = i*rise;
    b.box(joint, 2.25, 0, z-.026, 19.2, y+rise-.006, tread-.052);
    b.floor('stone:#53545a', 2.25, front+.048, 19.2, .098, y+.001);
    // Recessed plinth, separately bedded facing slabs and thin overhanging seats.
    for (let j=0; j<12; j++) {
      const x = -6.55+1.6*j, color = j<3 ? 'stone:#c1c6c8' : granite[(j*3+i)%4];
      b.box(color, x, y+.089, front-.035, 1.594, .322, .07);
      b.box(color, x, y+.415, z+.022, 1.593, .035, tread);
      b.quad('stone:#acacac',[x-.795,y+.441,front+.023],[x+.795,y+.441,front+.023],
        [x+.795,y+.45,front+.023],[x-.795,y+.45,front+.023]);
      if (j>=3) {
        const f = front+.002;
        b.quad('stone:#66686d',[x-.797,y+.398,f],[x+.797,y+.398,f],[x+.797,y+.411,f],[x-.797,y+.411,f]);
        if (cos(3*i+5*j)>.42) for (let k=0; k<4; k++) {
          const u = x+.68+.097*sin(17*j+i+5*k), h = .012+.091*cos(i+4*j+k)**4;
          b.quad('stone:#707175',[u-.011,y+.398,f],[u+.012,y+.398,f],
            [u+.006,y+.398-h*.93,f],[u-.005,y+.398-h,f]);
        }
      }
    }
    const f = front+.003;
    b.quad('stone:#656978',[-7.35,y+.089,f],[-2.55,y+.089,f],[-2.55,y+.411,f],[-7.35,y+.092,f]);
    b.quad('stone:#b2b5b9',[-7.35,0,front],[-7.35,0,back],[-7.35,high(back),back],[-7.35,high(front),front]);
    b.quad(joint,[-7.35,high(front),front],[-8,high(front),front],[-8,high(back),back],[-7.35,high(back),back]);
    for (let j=0; j<5; j++) {
      const v = z+.18*(j-2), h = high(v);
      if (j%2) b.ball(leaves[(i+j)%5],-7.58,h,v,.37,.17+.095*sin(i+j),.35,6);
      const long = .28+.8*cos(4*i+j*7)**6;
      b.rod(leaves[j],[-7.28,h+.05,v],[-7.31,h-long,v+.07],.022,.007,4);
      for (let k=0; k<11; k++) {
        const a = h+.05-k*long/11, s = v+.007*k, d = (k%2?1:-1)*(.08+.06*sin(j+k));
        b.quad(leaves[(i+k)%5],[-7.31,a,s],[-7.25,a+.015,s+d*.8],[-7.23,a-.092,s+d],[-7.28,a-.061,s]);
      }
    }
    tub(-2.075, y+rise, z+.015, i);
  }

  // Glimpse of the landing behind the highest tier. The dark openings are recessed.
  b.box('stone:#747579', 0, 0, -6.65, 30, crest, 4.84);
  const wall = x => -8.92+Math.max(0, Math.abs(x)-9)**2/20, veil = x => -8.35+x*x/65;
  const metal = ['metal:#695b51','metal:#907567','metal:#af9274','metal:#cdb491','metal:#c9b999','metal:#849da9','metal:#91b5ca'];
  const bands = [8.52,9.28,10.06,10.85,11.86,13,15.4,17.8];
  for (let x=-18; x<18; x++) {
    const z = veil(x), v = veil(x+1), w = wall(x), u = wall(x+1);
    if (x < -9 || (x>=-3 && x<3) || x>=6)
      b.quad(['stone:#494d54','stone:#4d535b','stone:#464b54'][(x+18)%3],
        [x,crest,w],[x+1,crest,u],[x+1,8.52,u],[x,8.52,w]);
    b.quad(iron,[x,8.52,w],[x+1,8.52,u],[x+1,8.52,v],[x,8.52,z]);
    for (let j=0; j<7; j++) {
      const a = bands[j], c = bands[j+1];
      b.quad(metal[j],[x,a,z],[x+1,a,v],[x+1,c,v],[x,c,z]);
      if ([0,1,3,5,6].includes(j))
        b.quad(silver,[x,a,z+.02],[x+1,a,v+.02],[x+1,a+.027,v+.02],[x,a+.027,z+.02]);
    }
    b.box(silver, x, 8.52, z+.027, .031, 9.28, .064);
    for (let k=1; k<8; k++) {
      const r = k/8, t = z+(v-z)*r+.008;
      b.quad('metal:#867365',[x+r,8.52,t],[x+r+.012,8.52,t],[x+r+.012,13,t],[x+r,13,t]);
    }
  }
  for (const [left,n] of [[-9,6],[3,3]]) {
    const x = left+n/2;
    b.box('#172127', x, crest, -9.04, n, 4.47, .08);
    for (let j=0; j<=n; j++) b.box(silver,left+j,crest,-8.91,.039,3.55,.085);
    b.box('glass:#59717a',x,crest,-8.963,n,3.55,.018);
    b.box(silver,x,6.83,-8.89,n,.21,.115);
    b.box(iron,x,7.60,-8.94,n,.92,.19);
    b.box('glow:#fff9de',x,7.51,-8.94,n-.22,.039,.08);
    if (left>0) {
      sign(x,8.04,-8.83,2.44,.72,'ورودی','','transparent','#f7f6ef');
      sign(x,7.31,-8.82,2.74,.47,'فودکورت','','#202126','#f7f6ef');
    }
  }
  b.box(iron,8.35,5.05,-8.86,3.98,2.24,.15);
  b.box('glow:#87b7cd',8.35,5.1,-8.765,3.88,2.14,.045);
  b.quad('glow:#739ebc',[6.41,5.1,-8.73],[10.29,5.1,-8.73],[10.29,6.99,-8.73],[6.41,5.47,-8.73]);
  b.quad('glow:#537ea0',[7.56,5.1,-8.72],[10.29,5.1,-8.72],[10.29,6.72,-8.72],[9.43,6.68,-8.72]);
  b.lathe('stone:#eee5d8',-7.14,-4.89,crest,[[.19,0],[.1,.2],[.21,.36],[.29,.68],[.34,.73]],14);
  b.ball('#345232',-7.14,crest+.77,-4.89,.32,.22,.33,8);

  // The elongated ارگ تجاری channel lettering: dark return, lit rim, orange face.
  function ribbon(points, width, z, key) {
    let last;
    points.forEach(([x,y],j) => {
      const a = points[j-1] || points[j], c = points[j+1] || points[j];
      const dx = c[0]-a[0], dy = c[1]-a[1], r = width/Math.hypot(dx,dy);
      const edge = [-1,1].map(s=>[(x-510+s*r*dy)*.005,7.97-(y-s*r*dx)*.005,z]);
      if (j) {
        b.quad(key,last[0],edge[0],edge[1],last[1]);
        if (key===iron) for (const k of [0,1]) {
          const [u,h] = last[k], [v,t] = edge[k];
          b.quad(iron,last[k],edge[k],[v,t,-8.8],[u,h,-8.8]);
        }
      }
      last = edge;
    });
  }
  const orange = '#f46020';
  for (const p of [
    [[210,103],[201,158],[206,182],[229,200],[281,205],[305,193],[312,171],[300,153],[254,137],[242,120],[247,94],[270,81],[312,86]],
    [[362,104],[340,196],[323,225],[295,239]], [[420,59],[396,169],[401,188],[425,203],[589,203],[613,192],[625,174],[640,105]],
    [[465,104],[530,111],[549,123],[556,146],[549,178],[530,195],[493,203]], [[489,255],[486,277]],
    [[594,46],[591,67]], [[635,46],[632,67]],
    [[697,135],[695,169],[704,188],[727,203],[865,203],[886,194],[896,175],[887,151],[827,108],[842,96],[923,82]],
    [[848,55],[914,44]], [[955,105],[932,202],[916,225],[889,240]], [[1000,60],[969,204]]
  ]) {
    const w = p[0][0] === 848 ? 7 : 15;
    ribbon(p,w+4,-8.917,iron);
    ribbon(p,w+3,-8.794,'glow:#ffeacd');
    ribbon(p,w,-8.787,orange);
  }
  b.box(iron,-2.16,6.37,-8.84,.81,1.64,.15);
  b.box('metal:#ece9df',-2.16,6.395,-8.748,.76,1.59,.04);
  ribbon([[8,218],[51,197],[87,164],[116,116],[141,28]],14,-8.719,orange);
  ribbon([[63,226],[102,193],[133,135]],9,-8.718,orange);
  ribbon([[105,224],[130,194],[142,166]],6,-8.718,orange);
  sign(-2.16,6.56,-8.713,.754,.271,'','ARG Center','transparent','#202432');
}
