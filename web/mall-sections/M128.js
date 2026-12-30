// Vali Mohseni / Mehr, opening of Charsou Cinema, KhabarOnline 397431,
// frames 2 (passage), 8 (stair from above) and 10 (folded screen).
// https://www.khabaronline.ir/news/397431/افتتاح-پردیس-سینمایی-چارسو
export const section = {
  title: 'Cinema concourse · red carpet and spiral stair',
  fa: 'راهروی پردیس سینمایی چارسو، فرش قرمز و پلکان پیچ',
  photos: [
    'https://cdn.khabaronline.ir/servev2/NjEwNzcwH4pv/3JZJvp7AawT95AFT5lR2DbuE9FoK0XM5YZYW6BxszaZjdhqzTCpdsAcI5SFHybRodiaGoUlSoQzaltFslkxzWw,,/file.jpg',
    'https://cdn.khabaronline.ir/servev2/NjEwNzcvQAi6/xS5dsHXCpZgQXyyTmnEZ0TsuL5xdu2NevO2MAziuWEsyCUGW30qf3MD9m_HSlmllEsVDd-HBs-Oa8Rszb9eeIw,,/file.jpg',
    'https://cdn.khabaronline.ir/servev2/NjEwNzc8xrAJ/9w1V7RDCAPLGCoQ6tGE-bjZ82yYwVonfyWlDe__MMJRlvR3DLfnax3X98kQWrsDESIrt_2c3pftcwrR3hawRjw,,/file.jpg',
  ],
  observed: 'At the cinema opening, a red-carpeted bridge led between white pierced panels to a backlit spiral stair. Open wedge treads link two smooth white ribbons around a hollow centre. Round lights flank a narrow ceiling slot.',
  estimated: 'A close view from inside the passage. Width, pitch and landing are scaled from people in the photographs. The folded pattern is simplified, the hidden right wall echoes the left and the view through the glazing is washed out.',
  camera: [.22, 1.65, 5.18], target: [0, 1.6, 0],
};

export function draw(b) {
  const box = (...args) => b.box(...args), q = (...args) => b.quad(...args);
  const cream = 'plaster:#f5eee2', white = '#fffaf1', steel = 'metal:#777171';
  const soffit = 'plaster:#decac1', dark = '#453d40', ruby = 'fabric:#a80e26';
  const H = 3.24, top = 3.52, tau = Math.PI * 2;

  // Carpet continues out over the bridge. Shaded nap under the flight and along the reveals.
  box('concrete:#b1a39c', 0, -.22, 2.08, 3.84, .21, 8.08);
  box(ruby, 0, -.01, 2.08, 3.84, .01, 8.08);
  for (const [i, tone] of ['#9e0a21','#940a20','#86091f','#75091c'].entries())
    b.disc('fabric:' + tone, .05, .39 - i*.07, .0006*i, 1.33 - i*.08, 1.66 - i*.18, .0006, 40);
  for (const z of [2.59, 4.52, 5.94]) box('#670a19', 0, 0, z, 3.5, .004, .013);
  for (const x of [-1.67,1.67]) b.floor('fabric:#770e21', x, 1.2, .17, 6.08, .002);
  for (const z of [4.71,5.65]) box('glass:#c7e0e1', 1.75, .04, z, .015, 1.02, .934);
  box(steel, 1.75, 0, 5.18, .065, .085, 1.88);
  box('metal:#a7a4a4', 1.75, 1.04, 5.18, .075, .05, 1.88);

  // Curtain wall behind the stair, with narrow glazing beads and bolted intersections.
  box('glow:#f5f7ef', 0, .03, -1.958, 3.64, H, .02);
  box('glass:#d7e5e9', 0, .075, -1.92, 3.56, 3.135, .013);
  for (const y of [.08,1.07,1.89,3.14]) {
    box(steel, 0, y, -1.879, 3.6, .045, .081);
    box('#413e42', 0, y+.006, -1.835, 3.6, .023, .008);
  }
  for (const x of [-1.17,.35,1.69]) {
    box(steel, x, .026, -1.868, .052, H-.026, .112);
    for (const y of [1.09,1.91]) {
      box('metal:#9d9691', x, y-.064, -1.8, .108, .128, .034);
      for (const dx of [-.03,.03]) box(dark, x+dx, y-.009, -1.779, .018, .018, .01);
    }
  }
  box(cream, 0, 0, -1.86, 3.57, .088, .15);

  // Two courses of pleated screen. Each pair of chevrons folds back to a
  // recessed spine; their short return faces leave real diamond-shaped voids.
  function screen(side, start, count) {
    const length = count*.16, mid = start + length/2;
    box('plaster:#ac9891', side*1.86, .054, mid, .12, H-.054, length);
    box('#3a2325', side*1.835, 0, mid, .117, .055, length);
    for (const y of [.055,1.638,3.218]) box(cream, side*1.741, y, mid, .132, .02, length);
    for (let i=0; i<count; i++) {
      const z = start + i*.16, P = (d,h,u) => [side*(1.68+d), h, z+u];
      const rib = (m,d,u,e,v) => q(m,P(d,.05,u),P(e,.05,v),P(e,H,v),P(d,H,u));
      rib(cream, 0,0, 0,.027);
      rib('#e6d9cd', 0,.027, .032,.036);
      rib('#cbbaaf', .032,.036, .081,.036);
      rib('#f7ead9', .081,.076, .081,.109);
      rib('#d0c1ba', .081,.109, .12,.122);
      for (let j=0; j<8; j++) for (const dir of [-1,1]) {
        const cy = .25 + j*.397, y = cy + dir*.034, peak = cy + dir*.14;
        const edge = (u,h=0,t=0) => P((u===1 ? .081 : .004)+t, (u===1 ? peak : y)+h, .014+u*.08);
        for (let k=0; k<2; k++) {
          q(k ? cream : '#f1e4d7', edge(k,-.024), edge(k+1,-.024), edge(k+1,.024), edge(k,.024));
          const lip = cy<1.65 ? .024 : -.024;
          q(lip>0 ? white : '#bfaeaa', edge(k,lip), edge(k+1,lip), edge(k+1,lip,.025), edge(k,lip,.025));
        }
      }
    }
  }
  screen(1, -1.84, 38);
  screen(-1, -1.84, 19);
  screen(-1, 2.32, 12);
  box('#33272a', -2.42, 0, 1.76, .12, H, 1.12);
  for (const z of [1.163,2.357]) box('plaster:#927c77', -2.1, 0, z, .6, H, .08);
  box(ruby, -2.14, -.08, 1.76, .44, .08, 1.12);
  box(soffit, -2.17, H, 1.76, .66, .28, 1.12);

  // Slab cut around the spiral, with a circular reveal rather than a solid lid.
  const polar = (a,r,h) => [r*Math.cos(a), h, -r*Math.sin(a)];
  box(soffit, 0, H, 3.04, 3.68, top-H, 2.4);
  for (let i=0; i<64; i++) {
    const a = i*tau/64, c = (i+1)*tau/64;
    const square = (t,h) => polar(t,1.84/Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t))),h);
    for (const h of [H,top]) q(h===H ? soffit : cream, polar(a,1.22,h), polar(c,1.22,h), square(c,h), square(a,h));
    q('#c4b8ad', polar(a,1.22,H), polar(c,1.22,H), polar(c,1.22,top), polar(a,1.22,top));
  }
  box('#867674', -.32, H-.012, 2.93, .097, .012, 1.99);
  for (const x of [-.355,-.285]) box(dark, x, H-.018, 2.93, .017, .011, 1.99);
  for (const [x,z] of [[-.36,1.67],[-1.31,2.44],[1.29,2.44],[-.32,3.07],[-.32,3.91]]) {
    b.lathe(steel, x,z,H-.025, [[.074,0],[.107,0],[.106,.025]], 20);
    b.lathe('glow:#fff7d9', x,z,H-.023, [[.0001,0],[.075,0],[.075,.01]], 20);
  }

  // Fifteen treads per revolution. Four facets per tread keep the two
  // hand-height steel ribbons continuous past the edges of the open risers.
  const turn = tau/60, rise = top/80, inner = .321, outer = 1.133;
  for (let i=0; i<80; i++) {
    const a = i*turn, c = a+turn, h = (Math.floor(i/4)+1)*rise*4;
    const span = (m,r,s,y,t) => q(m,polar(a,r,y),polar(a,s,t),polar(c,s,t),polar(c,r,y));
    span(white, inner, outer, h, h);
    span('#978784', inner, outer, h-.05, h-.05);
    for (const angle of [a,c]) if (angle===a ? !(i%4) : i%4===3)
      q(cream, polar(angle,inner,h-.05), polar(angle,outer,h-.05), polar(angle,outer,h), polar(angle,inner,h));
    for (const [r,s] of [[inner,inner-.024],[outer,outer+.024]]) {
      const height = (j,y) => y ? rise*j+y : Math.max(0, rise*j-.055);
      const A = (d,y) => polar(a,d,height(i,y)), C = (d,y) => polar(c,d,height(i+1,y));
      const shade = i<6 ? '#b7a09c' : i<27 ? '#e2d3c9' : '#f8eee5';
      q('#ded7cf', A(r,0), C(r,0), C(r,1.06), A(r,1.06));
      q(shade, A(s,0), C(s,0), C(s,1.06), A(s,1.06));
      q(white, A(r,1.06), C(r,1.06), C(s,1.06), A(s,1.06));
      q('#907a76', A(r,0), C(r,0), C(s,0), A(s,0));
      if (!i) q(white, A(r,0), A(s,0), A(s,1.06), A(r,1.06));
      if (i===79) q(white, C(r,0), C(s,0), C(s,1.06), C(r,1.06));
    }
  }
  for (let i=80; i<90; i++) {
    const a = i*turn, c = a+turn;
    for (const h of [top,top-.09]) q(cream, polar(a,inner,h), polar(a,1.22,h), polar(c,1.22,h), polar(c,inner,h));
    q(steel, polar(a,inner,top), polar(c,inner,top), polar(c,inner,top-.09), polar(a,inner,top-.09));
  }
}
