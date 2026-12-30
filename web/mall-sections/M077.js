export const section = {
  title: 'Galleria · ivory lift portal and fluted return',
  fa: 'گالریا · قاب سنگی آسانسور و ستون‌های شیاردار',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/ad5df94202764d52a8a066585ed0e88f-IMG_20220908_114012.jpg', // Balad poi_photo-1171984, right edge
    'https://cdn.balad.ir/crowd-images/all/original/29444c138dbd465a856ff6a576515c36-IMG_20220908_115623.jpg', // poi_photo-1171981, return and planter
    'https://cdn.balad.ir/crowd-images/all/original/3f29070a25c6407ba3bdc6ca982a4d5c-IMG_20220908_114048.jpg', // poi_photo-1171982, pier profiles
    'https://galleriatehran.com/wp-content/uploads/2026/05/54354365868-scaled.jpg', // official gallery 54354365868, blue screen artwork
    'https://cdn.balad.ir/crowd-images/all/original/ei_1622452438245.jpg', // poi_photo-336553, Galleria wordmark
  ],
  observed: 'At the right edge of the atrium views a pale rectangular stone frame stands proud of black cladding. There is a deep reveal to a silver door, a light strip and blue screen above, a ceiling grille and a red-fronted cabinet beside the fluted pier.',
  estimated: 'One bay only. The photos crop the right side: jamb mirrored, door split, buttons and pier spacing estimated. Planting follows the lower landing; the screen uses a blue ident seen elsewhere in Galleria.',
  camera: [1.58, 1.65, 3.86], target: [-0.19, 1.72, 0.14],
};

export function draw(b, sign) {
  const box = (...p) => b.box(...p), { sin, cos, PI } = Math;
  const cream = 'stone:#ebdfcd', light = 'stone:#fbf2df', sand = 'stone:#d2c2ac', black = 'stone:#201f23';
  const dark = '#15151a', chrome = 'metal:#dedcd6', steel = 'metal:#8d8986', lamp = 'glow:#fff9e6';
  const ceil = 'plaster:#f5ece1', skirting = 'stone:#352a29', H = 3.65;

  // The coffee-coloured landing passes into honey stone across a narrow dark inlay.
  box('stone:#826958', 0, -.16, 2.2, 6.4, .154, 5.4);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) {
    const tint = (i * 3 + j * 7) % 5 < 2;
    b.floor(j < 3 ? (tint ? 'stone:#926e59' : 'stone:#977460') : (tint ? 'stone:#dbc4a1' : 'stone:#e0caaa'),
      -2.8 + .8 * i, -.05 + j * .9, .797, .897, 0);
  }
  b.floor(skirting, 0, 2.2, 6.4, .045, .002);
  b.floor('stone:#60483e', 0, .057, 2.9, .142, .001);
  box(black, 0, 0, -.327, 2.96, H, .174);
  for (const s of [-1, 1]) box(black, s * 1.074, 0, -.12, .812, H, .24);
  box(black, 0, 2.13, -.12, 1.336, H - 2.13, .24);
  for (const y of [1.18, 2.365, 3.51]) for (const s of [-1, 1])
    box(dark, s * (y < 2 ? 1.187 : .74), y, .001, y < 2 ? .586 : 1.48, .003, .002);

  // A continuous mitred section: shadow joint, projecting fascia, arris, reveal and folded steel liner.
  const edge = (r, h, z) => [[-r, 0, z], [-r, h, z], [r, h, z], [r, 0, z]];
  let prev = edge(.906, 2.355, 0);
  for (const [k, r, h, z] of [[dark,.898,2.347,.011], [sand,.898,2.347,.049], [light,.889,2.338,.058],
    [cream,.681,2.13,.058], [light,.669,2.118,.046], [sand,.669,2.118,-.082], [dark,.66,2.11,-.086],
    [chrome,.606,2.084,-.086], [steel,.596,2.074,-.096], ['metal:#66625f',.596,2.074,-.158]]) {
    const next = edge(r, h, z);
    for (let i = 0; i < 3; i++) b.quad(k, prev[i], prev[i+1], next[i+1], next[i]);
    prev = next;
  }
  box(dark, 0, .008, -.204, 1.245, 2.08, .069);
  for (const s of [-1, 1]) {
    box(steel, s * .3, .017, -.184, .588, 2.05, .044);
    box(s < 0 ? 'metal:#c2b9ae' : 'metal:#bbb3a8', s * .3, .022, -.159, .581, 2.039, .006);
    box(chrome, s * .011, .026, -.155, .003, 2.031, .002);
    for (const x of [.58, .586]) box(steel, s*x, .022, -.154, .003, 2.039, .002);
  }
  box(steel, 0, 0, -.057, 1.335, .012, .218);
  for (let i = 0; i < 12; i++) b.floor(i === 1 ? dark : chrome, 0, -.151 + i*.017, 1.333, .008, .013);
  // Recessed call plate and stainless push rings.
  box(dark, 1.087, .931, .008, .122, .403, .016);
  box(steel, 1.087, .937, .018, .112, .391, .009);
  for (const s of [-1, 1]) {
    const y = 1.13 + s*.075;
    for (const [r,z,k] of [[.039,.021,chrome],[.034,.027,dark],[.029,.032,steel]])
      b.ball(k, 1.087, y, z, r, r, .008, 16);
    for (const a of [-1,1]) b.rod(s > 0 ? 'glow:#a5ecff' : dark, [1.087+a*.015,y-s*.007,.04],
      [1.087,y+s*.009,.04], .0025);
  }

  // Screen over the stone bar. Broken ring and two swept nibs of the Galleria device.
  box(sand, .30, 2.458, .025, 1.29, .137, .05);
  box(cream, .30, 2.466, .052, 1.276, .122, .006);
  box(dark, .30, 2.657, .042, 1.16, .661, .084);
  box('glow:#1539a5', .30, 2.676, .086, 1.124, .623, .006);
  const ring = (a,r) => [.426 + r*cos(a), 2.986 + r*sin(a), .092];
  for (let i = 0; i < 32; i++) {
    const a = 1.05 + i*.17, c = a+.17;
    b.quad(lamp, ring(a,.093), ring(c,.093), ring(c,.068), ring(a,.068));
  }
  for (let n = 0; n < 2; n++) {
    const tip = (t,s) => [.4 + .145*t + n*.014, 2.978 - n*.035 + .115*t + .009*sin(2*PI*t) + s*.014*sin(PI*t), .094];
    for (let i = 0; i < 14; i++) b.quad(lamp, tip(i/14,-1), tip((i+1)/14,-1), tip((i+1)/14,1), tip(i/14,1));
  }
  sign(.182, 2.988, .095, .296, .094, 'مرکز خرید گالریا', '', 'transparent', '#fdf9ff');

  // Square marble pilasters with shallow concave channels and stepped necks and bases.
  function pier(x,z,w) {
    const a = w/2, count = Math.round(w/.057), step = (w-.064)/count;
    box(cream, x, .234, z, w-.032, H-.44, w-.032);
    for (let f = 0; f < 4; f++) {
      const u = cos(f*PI/2), v = sin(f*PI/2);
      const p = (t,d,y) => [x+t*u+(a-d)*v, y, z-t*v+(a-d)*u];
      const cut = (t,d,T,D,k) => b.quad(k,p(t,d,.228),p(T,D,.228),p(T,D,H-.2),p(t,d,H-.2));
      cut(-a,0,-a+.032,0,cream); cut(a-.032,0,a,0,cream);
      for (let i = 0; i < count; i++) {
        const l = -a+.032+i*step;
        for (let j = 0; j < 6; j++) cut(l+j*step*.15,.011*sin(j*PI/6), l+(j+1)*step*.15,
          .011*sin((j+1)*PI/6), j === 0 ? sand : cream);
        cut(l+.9*step,0,l+step,0,light);
      }
    }
    for (const [y,h,r,k] of [[0,.105,.115,skirting],[.105,.031,.111,light],[.136,.032,.082,cream],
      [.168,.037,.036,sand],[.205,.031,.067,light],[H-.207,.026,.034,cream],[H-.181,.041,.067,light],
      [H-.14,.027,.049,sand],[H-.113,.048,.101,cream],[H-.065,.065,.157,light]]) box(k,x,y,z,w+r,h,w+r);
    b.floor('stone:#553e35', x,z,w+.19,w+.19,.003);
  }
  box(cream, -1.67, 0, 1.113, .46, H, 2.746);
  box(skirting, -1.421, 0, 1.11, .047, .098, 2.5);
  box(cream, -2.488, 0, 2.207, 1.424, H, .406);
  box(cream, 2.34, 0, -.122, 1.72, H, .272);
  box(skirting, 2.34, 0, .031, 1.72, .105, .055);
  pier(-1.415,.185,.468); pier(-1.527,2.13,.746); pier(1.71,.161,.562);

  // Service return, cabinet, inset red panel, alarm and wall box.
  box('#75675e', -1.434, .905, 1.084, .018, 1.194, .901);
  for (const s of [-1,1]) {
    box('metal:#e3ddcf', -1.406, .91, 1.084+s*.223, .041, 1.185, .441);
    box(chrome, -1.374, 1.236, 1.084+s*.039, .025, .117, .014);
  }
  box('metal:#a22c25', -1.382, 1.147, .848, .012, .315, .186);
  box('glass:#dd7a63', -1.368, 1.17, .848, .015, .27, .146);
  for (const y of [1.305,3.398]) box('metal:#ad312c', -1.399,y,.536,.091,.108,.102);
  box('#f3ece0', -1.342, 2.61, 1.07, .21, .235, .282);
  for (let j=0; j<7; j++) box('#a6988b', -1.233,2.679+j*.012,1.07,.009,.005,.135);
  box('#1c6248', -1.374, 2.134, 1.163, .031, .143, .249);
  box(light, -1.354, 2.197, 1.162, .01, .02, .133);
  for (const s of [-1,1]) b.rod(light, [-1.349,2.207,1.242],[-1.349,2.207+s*.035,1.195],.01);

  // Tongued wooden planter with ridged, arching leaves.
  b.floor('stone:#513c32',-1.08,1.173,.682,.859,.004);
  box('#382d24',-1.08,.011,1.173,.53,.483,.715);
  for (let i=0;i<5;i++) box(i%2 ? 'wood:#894b36':'wood:#95553b',-1.08,.043+i*.098,1.173,.566,.095,.747);
  b.floor('#433526',-1.08,1.173,.515,.68,.532);
  for (let i=0;i<44;i++) {
    const t=i*2.4, h=.25+.22*sin(i*8)**2, r=.39-.17*(i%3)/2;
    const leaf=(j,s) => {
      const a=j/6, d=r*a, w=.058*s*sin(a*PI)**.8;
      return [-1.08+.83*d*cos(t)-w*sin(t), .53+h*sin(a*2.31)-.47*Math.abs(w), 1.173+d*sin(t)+w*cos(t)];
    };
    for (let j=0;j<6;j++) for (const s of [-1,1])
      b.quad(s>0 ? '#3f6744' : '#68905a',leaf(j,0),leaf(j,s),leaf(j+1,s),leaf(j+1,0));
  }

  // Reflected ceiling plan: shadow line, stepped plaster edges, return grille and downlights.
  box(ceil, 0,H,2.2,6.4,.15,5.4);
  for (const [w,d,y,k] of [[2.3,1.27,H-.018,sand],[2.22,1.19,H-.03,light],[2.14,1.11,H-.038,ceil]])
    box(k,0,y,.81,w,.019,d);
  box(steel,0,H-.049,.79,1.29,.016,.65);
  box('#454040',0,H-.053,.79,1.234,.01,.59);
  for (let i=0;i<24;i++) box('metal:#b8b2a7',-.586+i*.051,H-.064,.79,.023,.013,.59);
  for (const x of [-.882,.882]) for (const z of [.716,2.19,3.6]) {
    b.lathe(chrome,x,z,H-.057,[[.104,.052],[.104,.003],[.084,0],[.077,.014]],18);
    b.ball(lamp,x,H-.045,z,.078,.011,.078,16);
  }
}
