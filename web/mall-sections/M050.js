export const section = {
  title: 'Arg at night · violet washes and scalloped gold',
  fa: 'ارگ تجریش در شب؛ نور بنفش و بازتاب‌های طلایی',
  photos: [
    'https://argcenter.com/pic/aboutus6.jpg', // Arg Center, Features: night view from the forecourt
    'https://argcenter.com/pic/aboutus.jpg', // About Us: paving, entry, rising screen
    'https://argcenter.com/pic/s4-bg.jpg', // Arg Center: elevation panorama
    'https://argcenter.com/pic/aboutus7.jpg', // Features: roof-edge frame
    'https://cdn.balad.ir/crowd-images/all/original/ei_1624783626860.jpg', // Balad poi_photo-351811
    'https://cdn.balad.ir/crowd-images/all/original/4jal8f9Efk1DFS-2bfbcadeae604313b5f9874988b0c006.jpg', // Balad poi_photo-261701
  ],
  observed: 'In Arg’s aboutus6 the upper screen glows rose and violet between dark transoms. A gold reflection breaks into scallops at each upright on the bronze sweep below. Cool poster boxes and orange, white-edged ارگ تجاری letters light the foot of the curve; palms in fluted pots catch amber light.',
  estimated: 'A central arc only. Radius, panel pitch, depths and colour falloff estimated from the door and people. The luminous bands and glints model one exposure, not a known lamp layout. Paving grades flattened; poster art and the view through the doors abbreviated.',
  camera: [10.55, 1.67, 20.25], target: [.7, 9.15, 0],
};

export function draw(b, sign) {
  const { sin, cos, exp, hypot, PI, max, min } = Math, R = 37;
  const ink = 'metal:#1b1924', rail = 'metal:#948992', brass = 'metal:#987951', stone = 'stone:#393540';
  const rgb = (...v) => '#' + v.map(c => Math.round(min(255, max(0, c))).toString(16).padStart(2, '0')).join('');
  const spot = (x, w) => exp(-((x / w) ** 2));
  // Arc length, level, stand-off. The glazing and the bronze veil are separate skins.
  const p = (s, y, d = 0) => [(R - d) * sin(s / R), y, R - (R - d) * cos(s / R)];
  const band = (k, a, c, y, h, d, Y = y, H = h) => b.quad(k, p(a,y,d), p(c,Y,d), p(c,H,d), p(a,h,d));
  const ledge = (k,a,c,y,d,e) => b.quad(k,p(a,y,d),p(c,y,d),p(c,y,e),p(a,y,e));
  const blade = (k,s,y,h,d,e) => b.quad(k,p(s,y,d),p(s,y,e),p(s,h,e),p(s,h,d));
  const crest = s => 11.4 - 6.52 * (.5 - .5 * cos(PI * min(1,max(0,(-s - 8) / 26))));
  const levels = [4.6, 5.66, 8.52, 11.4, 14.28, 17.16, 20.04, 21.45];
  for (let i = -38; i < 24; i++) {
    const a = i * .9, c = a + .9, m = a + .45, l = crest(a), r = crest(c);
    // Graded translucent bays, brightest off-centre; a short run of warm windows shows through.
    for (let j = 0; j < 7; j++) {
      const y = levels[j], top = levels[j+1], dy = (top-y)/8;
      if (top > min(l,r)) {
        const window = j === 5 && i >= 1 && i <= 7;
        const violet = spot(j - 4.65, 1.18) * (.8 + .2 * cos(m*.33)) + .66 * spot(m-9,3);
        for (let t = 0; t < 8; t++) {
          const v = (.5 + .5 * sin((t+.5)*PI/8)) * (.88 + .08*cos(m*.68) + .04*sin(i*7.7));
          const k = window ? rgb(68*v,70*v,36*v) : rgb(103*v,(46+32*violet)*v,(69+75*violet)*v);
          band('glow:'+k,a,c,y+t*dy,y+(t+1)*dy,-.32);
        }
        if (window) {
          band(brass,a,c,y+.53,y+.63,-.16);
          band('glow:#ffe59f',a+.33,a+.49,y+.65,y+1.05,-.21);
        }
        band(ink,a,c,y,y+.09,-.13);
        band('glass:#8c7392',a,c,y,top,-.075);
      }
      band(j < 3 ? rail : ink,a,c,y-.022,y+.023,.04);
    }
    band('metal:#574342',a,c,4.6,l,0,4.6,r);
    band(brass,a,c,l-.045,l+.018,.025,r-.045,r+.018);
    // Repeated convex glints, fading into the darker ends of the metal screen.
    const light = spot(m+5,10.6)*(.92+.08*cos(i*4.4)), peak = min(l,r,10.65);
    if (peak > 8.15) for (let f = 0; f < 4; f++) {
      const curve = t => .28 * sin(t*PI/4) + .061*cos((i+t/4)*2.5);
      const rows = t => [5.74, 7.86+curve(t), 8.17+curve(t), 8.51+curve(t), 8.61+curve(t),
        9.18+curve(t), 9.85+curve(t), 10.36+curve(t)].map(y => 5.74+(y-5.74)*(peak-5.74)/4.91);
      const A = rows(f), B = rows(f+1);
      [.11,.43,.13,.86,.53,1,.41].forEach((value,k) => {
        const v = value * light * (f === 0 || f === 3 ? .8 : 1);
        band('glow:'+rgb(43+171*v,32+151*v,32+104*v*v),a+.225*f,a+.225*(f+1),A[k],A[k+1],.012,B[k],B[k+1]);
      });
      if (light>.2) {
        const u=5.86+curve(f), v=5.86+curve(f+1);
        band('glow:#634e2f',a+.225*f,a+.225*(f+1),u,u+.057,.029,v,v+.057);
      }
    }
    // Folded mullions, projecting lower sill and open roof-edge maintenance frame.
    blade(ink,a,4.6,21.5,-.2,.115);
    band(rail,a-.024,a+.024,4.58,l,.117);
    band('metal:#47364b',a-.025,a+.025,l,21.53,.117);
    ledge(ink,a,c,4.59,-.84,.12);
    band(ink,a,c,21.44,21.57,.05);
    band(rail,a,c,21.77,21.83,.03);
    blade(rail,a,21.5,21.8,-.81,.035);
    ledge(ink,a,c,21.45,-1.4,.05);
    // The light coming through the two groups of sliding doors is much cooler.
    const main = i >= -8 && i < 2, side = i >= 12 && i < 15;
    if (main || side) {
      const h = main ? 3.61 : 2.56;
      band(i%3 ? '#355053' : '#81715a',a,c,0,h,-1.64);
      band('glow:#abdbec',a+.03,c-.03,h-.39,h-.23,-1.51);
      band('glow:#778977',a+.06,c-.06,.04,.68,-1.54);
      band('metal:#ded4c5',a+.5,a+.58,0,h-.23,-1.38);
      if (main) band('glow:#b8d3df',a+.12,c-.17,2.4,2.47,-1.25);
      ledge('stone:#858179',a,c,0,-1.65,-.42);
      band('glass:#8adbe1',a,c,0,h,-.62);
      band(rail,a,a+.052,0,h,-.59);
      band(rail,a,c,h-.91,h-.74,-.57);
      band(rail,a,c,0,.082,-.57);
      band('#a32d2e',a,c,1.15,1.2,-.55);
      band(stone,a,c,h,4.59,-.48);
      ledge(ink,a,c,h,-1.66,-.48);
    } else for (let j = 0; j < 3; j++)
      band((i+2*j)%3 ? stone : 'stone:#433c47',a,c,j*1.53,(j+1)*1.53,-.42);
  }
  for (const s of [-7.2,1.8,10.8,13.5]) blade(ink,s,0,4.59,-1.66,-.41);
  for (const [y, text] of [[4.13,'ورودی'],[3.28,'فودکورت - سینما']]) {
    band(ink,10.82,13.48,y-.41,y+.41,-.24);
    sign(...p(12.15,y,-.19),2.6,.69,text,'','transparent','#e5f4ff',-12.15/R);
  }
  // Backlit panels; simplified colours and figures, without speculative advertising copy.
  for (const s of [-27.4,-21.5,-15.6,-9.7,16.4]) {
    const strip = (k,u,v,y,h,d) => band(k,s+u,s+v,y,h,d);
    strip(ink,-2.36,2.36,.74,3.89,-.29);
    strip(s>0?'glow:#ffe64c':'glow:#b8dafa',-2.27,2.27,.83,3.8,-.24);
    if (s === -9.7) {
      for (let j=0;j<4;j++) strip('#4e485b',-1.42+j*.23,1.42-j*.23,3.19-.53*j,3.28-.53*j,-.18);
    } else if (s === -21.5) {
      for (let j=0;j<6;j++) strip(j%2?'#475e8b':'#8faebf',-2.27,2.27,.83+j*.17,.97+j*.17,-.11);
      for (let j=-1;j<2;j++) {
        strip('#264358',j-.45,j+.45,1.55,2.42,-.07);
        strip('#88a8ac',j-.42,j+.42,1.95,2.31,.01);
      }
    } else for (let j = -2; j <= 2; j++) {
      const u = j*.78, h = 2.8+.28*cos(s+j*2), d = -.11+.01*j;
      const k = ['#714278','#3f72a4','#182954','#9f324d','#4d468b'][j+2];
      const body = (x,y) => p(s+u+x,y,d);
      b.quad(k,body(-.35,.87),body(.36,.87),body(.46,h-.34),body(-.46,h-.34));
      b.quad(k,body(-.46,h-.34),body(.46,h-.34),body(.21,h-.04),body(-.21,h-.04));
      b.quad('#d6b698',p(s+u-.19,h-.05,d+.02),p(s+u+.17,h-.05,d+.02),p(s+u,h-.54,d+.02),p(s+u-.09,h-.38,d+.02));
      b.ball(k,...p(s+u,h+.13,-.1),.29,.37,.075,6);
      strip('glow:#c58c78',u-.15,u+.17,h+.01,h+.27,.018);
    }
  }
  // The orange script has a very narrow white luminous return. Sweep both contours.
  function stroke(path, width = .105) {
    for (const [k,d,r] of [[ink,-.22,width+.054],['glow:#d2e1ff',-.16,width+.029],['glow:#ff670c',-.09,width]]) {
      const edge = (j,side) => {
        const [u,v] = path[j], [x,y] = path[max(0,j-1)], [X,Y] = path[min(j+1,path.length-1)];
        const t = side*r/hypot(X-x,Y-y);
        return p(3.61+u-(Y-y)*t,3.09+v+(X-x)*t,d);
      };
      for (let j=1;j<path.length;j++) b.quad(k,edge(j-1,-1),edge(j,-1),edge(j,1),edge(j-1,1));
    }
  }
  stroke([[.19,.76],[.13,.37],[.15,.22],[.24,.09],[.43,.02],[.7,0],[.9,.05],[1,.16],[1,.27],[.92,.36],[.57,.46],[.51,.55],[.54,.68],[.64,.75],[.79,.77],[1.13,.75]]);
  for (const x of [1.01,5.76]) stroke([[x+.42,.61],[x+.26,.01],[x+.18,-.15],[x,-.26]]);
  stroke([[1.89,.98],[1.74,.26],[1.75,.11],[1.83,.04],[2,0],[3.3,0],[3.48,.06],[3.57,.16],[3.67,.55]]);
  stroke([[2.26,.55],[2.78,.55],[2.91,.51],[2.98,.42],[2.95,.23],[2.84,.08],[2.72,.035]]);
  stroke([[4.16,.33],[4.15,.18],[4.2,.06],[4.39,0],[5.58,0],[5.73,.04],[5.78,.16],[5.74,.27],[5.31,.53],[5.33,.59],[6.02,.71]]);
  stroke([[5.44,.81],[5.96,.9]],.044);
  stroke([[6.29,-.08],[6.4,.05],[6.6,.93]]);
  for (const [x,v] of [[2.34,-.42],[3.42,.97],[3.69,.97]]) {
    b.ball('glow:#e3edff',...p(x+3.61,3.09+v,-.15),.146,.146,.05,9);
    b.ball('glow:#ff690b',...p(x+3.61,3.09+v,-.094),.119,.119,.052,9);
  }
  band('glow:#c8d8ec',2.24,3.38,2.54,4.18,-.16);
  for (let j=0;j<3;j++) for (let t=0;t<6;t++) {
    const sail = (i,w) => p(2.27+j*.29+(1.05-j*.29)*sin(i*PI/12)-w*i*.018,2.94+(1.18-.19*j)*(1-cos(i*PI/12))+w*(6-i)*.024,-.1);
    b.quad('glow:#f56113',sail(t,0),sail(t+1,0),sail(t+1,1),sail(t,1));
  }
  sign(...p(2.81,2.73,-.08),1.1,.35,'','ARG Center','transparent','#282126',-2.81/R);

  // Shallow kiosk beneath the sail, and the red wall case alongside it.
  const steel = 'metal:#aaa8a1';
  b.box(steel,2.95,.05,.69,1.89,.91,1.34);
  b.box(ink,2.95,.96,.69,1.98,.065,1.42);
  for (const x of [2.06,3.84]) for (const z of [.06,1.31]) b.box(steel,x,0,z,.06,2.23,.06);
  b.box('glass:#c3d6e4',2.95,1.03,1.3,1.79,1.15,.011);
  b.box(steel,2.95,2.2,.69,2.15,.16,1.62);
  b.box('glow:#efdcb6',2.95,2.17,1.03,.82,.035,.15);
  band('metal:#bd2926',7.4,7.99,1.04,1.85,-.22);
  band(steel,7.45,7.54,1.35,1.52,-.2);

  // Reflected strips break up on the stone flags between the two lines of uplighted palms.
  b.box('stone:#211e2c',-4,-.17,9,54,.164,22);
  for (let i=-18;i<14;i++) for (let j=0;j<25;j++) {
    const x = i*1.68+.84*(j%2), z = j*.86-1.4, n = sin(i*87.7+j*3.4);
    const blue = spot(x+10-z*.91,3.6)*(.62+.27*n), gold = spot(x-7,4.4)*(.57+.23*n);
    b.floor('stone:'+rgb(74+9*n+54*gold+31*blue,65+9*n+40*gold+51*blue,68+9*n+17*gold+92*blue),x,z,1.668,.849,0);
    if (blue > .25) b.floor('glow:#666c86',x+.31*n,z,.06+.16*blue,.55,.005);
  }
  // Narrow pointed planting islands between the walks. Place the palms off the curbs.
  for (const [x,z,u,v] of [[-9.2,4.1,-7.2,9.15],[.44,4.31,5.43,9.48]]) {
    const tip = [u,.04,v], l = [x-.9,.24,z], r = [x+.9,.24,z];
    b.quad('stone:#635449',l,r,tip,tip);
    for (const [a,c] of [[l,r],[r,tip],[tip,l]]) b.quad('stone:#948779',a,c,[c[0],0,c[2]],[a[0],0,a[2]]);
    for (let j=0;j<52;j++) {
      const t = j/55, X=x+(u-x)*t+.66*sin(5*j)*(1-t), Z=z+(v-z)*t, y=.24-.2*t;
      const h = (.28+.13*cos(j*3.1))*(1-t);
      b.quad(j%2?'#646528':'#45491b',[X-.19,y,Z],[X,y+h,Z-.08],[X+.16,y,Z],[X,y+h,Z+.09]);
    }
  }
  for (const [x,z] of [[-7.8,4.6],[-8.26,9.54],[2.28,4.45],[4.18,9.09]]) {
    b.disc('#282330',x,z,.006,.79,.53,.008,14);
    b.lathe('stone:#939089',x,z,.014,[[.31,0],[.38,.18],[.46,.65],[.54,.71],[.55,.89],[.45,.89],[.43,.78]],16);
    b.disc('stone:#332522',x,z,.79,.44,.44,.028,12);
    const q = (a,r,y) => [x+r*cos(a),y,z+r*sin(a)];
    for (let j=0;j<16;j++) {
      const a = j*PI/8;
      b.rod('stone:#afa89a',q(a,.37,.2),q(a,.459,.66),.045,.061,4);
      const h = 2.28+.17*sin(j*4), w = .71+.21*sin(j*7.2);
      const leaf = (r,y,o=0) => q(a+o,w*r,h+y);
      const green = ['#466226','#6e7829','#303e18','#898433'][j%4];
      b.quad(green,leaf(0,-.31),leaf(.63,.09,-.21),leaf(1,.03),leaf(.63,.13,.2));
      b.quad(green,leaf(.63,.09,-.21),leaf(1.13,-.22),leaf(1,.03),leaf(.63,.13,.2));
    }
    b.lathe('wood:#88572d',x,z,.81,Array.from({length:16},(_,j)=>[j%2?.165:.111,j*.088]),7);
    b.ball('glow:#ffb656',x,.87,z+.24,.084,.057,.086,7);
  }
}
