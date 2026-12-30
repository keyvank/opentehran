// Alibaba Mag, Fatemeh Mehrasbi, https://www.alibaba.ir/mag/tehran/tehran-ci/opal-shopping-center/
// Opal 18 (attachment 101985), 19 (101988), 16 (101979) and 20 (101991).
export const section = {
  title: 'Opal food hall · the oval planter banquette',
  fa: 'فودکورت اپال، نشیمن کنار گلدان‌های بیضی',
  photos: [
    'https://www.alibaba.ir/mag/wp-content/uploads/2022/06/Opal-Shopping-Center-18.jpg',
    'https://www.alibaba.ir/mag/wp-content/uploads/2022/06/Opal-Shopping-Center-19.jpg',
    'https://www.alibaba.ir/mag/wp-content/uploads/2022/06/Opal-Shopping-Center-16.jpg',
    'https://www.alibaba.ir/mag/wp-content/uploads/2022/06/Opal-Shopping-Center-20.jpg',
  ],
  observed: 'Level nine: two sloping planter loops on an amber grid above buttoned seating. Mustard and grey chairs have twin dark rails and splayed wood legs. Rings of bare bulbs hang below a rounded timber-slat soffit. A white floor line turns around the tables.',
  estimated: 'One seating bay scaled from table height. Chair spacing, planter sections, soffit curve and distances to the video wall and café are approximate. Screen image simplified; only the legible café lettering is shown.',
  camera: [-3.65, 1.65, 5.66], target: [-0.62, 1.5, -0.5]
};

export function draw(b, sign) {
  const {sin, cos, PI, sqrt} = Math, tau = 2 * PI;
  const black = 'metal:#29252a', rail = 'metal:#463938', oak = 'wood:#bc824e', gold = 'fabric:#deb446';
  const grey = 'fabric:#847e85', slate = 'fabric:#4d4651', lamp = 'glow:#ffdf91';
  const box = (...args) => b.box(...args);
  const line = (a, c, r = .009, key = rail) => b.rod(key, a, c, r, r, 4);
  const shadow = (x, z, w, d) => b.disc('#958a7d', x, z, .001, w, d, .001, 10);
  box('stone:#877e75', 0, -.14, .6, 16, .134, 12);
  for (let i = 0; i < 16; i++) for (let j = 0; j < 12; j++)
    b.floor((i + 2*j)%5 ? 'stone:#b9ae9d' : 'stone:#b6ab9a', i-7.5, j-4.9, .996, .996, 0);
  b.floor('#efe7d9', 1.25, 2.58, 10.9, .064, .004);
  for (const x of [-4.17, 6.67]) b.floor('#efe7d9', x, -.01, .064, 5.24, .004);
  for (const [x,z] of [[.98,1.38],[5.86,-3.48]]) {
    shadow(x,z,.58,.58);
    b.disc('concrete:#a89c8c',x,z,0,.444,.444,3.8,28);
    for (const y of [.04,1.24,2.44]) b.disc('#83796e',x,z,y,.446,.446,.009,28);
  }
  box(black, 4.12, 0, .25, .62, 3.8, .64);
  box('#16151a',4.12,0,.25,.65,.105,.67);
  // Bronze panel grid behind the continuous bench.
  box('wood:#61442f', 0, 0, -2.83, 7.84, 3.78, .32);
  for (let i = 0; i <= 16; i++) {
    const x = (i-8)*.48;
    box(rail, x, 1, -2.594, .045, 2.67, .17);
    if (i < 16) for (let j = 0; j < 5; j++)
      b.quad(['metal:#936749','metal:#a47855','metal:#76594b','metal:#815e48'][(i*3+j*j)%4],
        [x,1.1+j*.5,-2.66],[x+.48,1.1+j*.5,-2.66],[x+.48,1.6+j*.5,-2.66],[x,1.6+j*.5,-2.66]);
  }
  for (let i = 0; i <= 5; i++) box(black, 0, 1.07+i*.5, -2.565, 7.83, .067, .198);
  box('#372e30', 0, 0, -2.34, 7.78, .35, .59);
  box(slate, 0, .35, -2.31, 7.78, .11, .65);
  // Pinch the upholstery into staggered rows of recessed buttons.
  box('fabric:#362f3c',0,.46,-2.519,7.78,.66,.23);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 35-row%2; i++) {
    const x = (i-17)*.22 + (row%2)*.11, y = .57+row*.22;
    const p = (a,h) => [x+a,y+h,-2.335-.085*(y+h-.46)];
    for (const d of [-1,1]) {
      b.quad(slate,p(-.11,d*.11),p(.11,d*.11),[x+.02,y,-2.4],[x-.02,y,-2.4]);
      b.quad('fabric:#433b48',p(d*.11,-.11),p(d*.11,.11),[x+d*.02,y+.018,-2.4],[x+d*.02,y-.018,-2.4]);
    }
  }
  // Tilted steel bands, with a level pocket of foliage across each opening.
  for (const y of [1.46, 2.69]) {
    const rim = (t,z) => [.61*cos(t)+.33*sin(t), y-.67*cos(t)+.29*sin(t), z-(y<2 ? .122 : 0)];
    for (let i = 0; i < 36; i++) {
      const a = i*tau/36, c = a+tau/36;
      b.quad(black,rim(a,-2.55),rim(c,-2.55),rim(c,-2.31),rim(a,-2.31));
      line(rim(a,-2.31),rim(c,-2.31),.019,'metal:#958083');
    }
    box('#343127',.12,y-.272,y<2 ? -2.53 : -2.41,1.03,.052,.21);
    for (let i = 0; i < 14; i++) {
      const p = rim(-1.673+i*.181,-2.324), q = rim(-1.673+(i+1)*.181,-2.324);
      b.quad(y>2 ? 'metal:#ab4b39' : black,p,q,[q[0],y-.22,q[2]],[p[0],y-.22,p[2]]);
    }
    for (let i = 0; i < 58; i++) {
      const x = -.37 + i*.017, h = y-.22, z = (y<2 ? -2.49 : -2.36)+.056*sin(i*4);
      b.quad(['#384a24','#709238','#4f682a'][i%3],[x-.025,h,z],[x+.023,h,z],
        [x+.08*cos(i),h+.14+.063*sin(i*6.7),z-.03],[x-.028,h+.07,z+.04]);
    }
  }
  function chair(x,z,a,key) {
    const p = (u,h,v) => [x+u*cos(a)+v*sin(a),h,z+v*cos(a)-u*sin(a)];
    const arc = (t,h,r) => p(r*sin(t),h,r*cos(t));
    shadow(x,z,.3,.28);
    for (const u of [-1,1]) for (const v of [-1,1])
      b.rod('wood:#9e613b',p(u*.192,.003,v*.182),p(u*.14,.428,v*.136),.013,.024,5);
    b.disc(key,x,z,.416,.244,.244,.059,12);
    for (let i = 0; i < 6; i++) {
      const t = (i-3)*.365, s = t+.365;
      for (const r of [.19,.239]) b.quad(key,arc(t,.46,r),arc(s,.46,r),arc(s,.816,r+.009),arc(t,.816,r+.009));
      b.quad(key,arc(t,.816,.199),arc(s,.816,.199),arc(s,.816,.248),arc(t,.816,.248));
      for (const h of [.65,.772]) line(arc((i-3)*.575,h,.266),arc((i-2)*.575,h,.266));
    }
    for (const d of [-1,1]) {
      const t = d*1.095;
      b.quad(key,arc(t,.46,.19),arc(t,.46,.239),arc(t,.816,.248),arc(t,.816,.199));
      line(arc(d*1.725,.772,.266),arc(d*1.725,.443,.239));
    }
  }
  function table(x,z,booth,index) {
    shadow(x,z,.47,.44);
    box(black,x,.01,z,.56,.035,.075);
    box(black,x,.01,z,.075,.035,.56);
    b.rod(black,[x,.04,z],[x,.71,z],.05,.05,8);
    box('wood:#835433',x,.69,z,.79,.035,.77);
    box(index%2 ? oak : 'wood:#d09a61',x,.725,z,.83,.048,.8);
    if (booth) for (const d of [-1,1]) chair(x+d*.29,z+.62+.07*sin(index),d*.16,index%2 ? grey : slate);
    else for (let i = 0; i < 4; i++) {
      const a = i*PI/2, r = .61+.064*cos(i+index);
      chair(x+r*sin(a),z+r*cos(a),a+.14*sin(x+i*5),(i+index)%2 ? grey : gold);
    }
    if (booth && index%2) {
      box(black,x,.775,z,.44,.024,.31);
      b.disc('#ede4ca',x-.065,z,.799,.112,.112,.017,14);
      b.lathe('#cb8733',x-.065,z,.816,[[.085,0],[.082,.04],[.06,.062],[0,.067]],10);
      b.disc('#b3432a',x+.145,z-.045,.799,.044,.044,.155,10);
      b.disc('#f3e8cf',x+.145,z-.045,.954,.049,.049,.008,10);
    }
  }
  for (let i = 0; i < 5; i++) table((i-2)*1.51,-1.55,true,i);
  [-3,-.59,2.53,5.36].forEach((x,i) => table(x,1.38,false,i));
  table(5.36,-1.38,false,1);

  // Black outer ceiling and the curved white-edged raft of individual battens.
  box('#211f22',0,3.78,.6,16,.14,12);
  for (let i = -33; i <= 33; i++)
    box(i%3 ? 'wood:#9e5e31' : 'wood:#aa703e',0,3.57,i*.12,13.7*sqrt(1-(i/34)**2),.2,.081);
  const edge = (i,y) => [6.9*cos(i*tau/64),y,4.12*sin(i*tau/64)];
  for (let i = 0; i < 64; i++) b.quad('#e2d4c3',edge(i,3.57),edge(i+1,3.57),edge(i+1,3.78),edge(i,3.78));
  for (const [x,z] of [[-3,-1.5],[-1.5,-1.5],[1.5,-1.5],[3,-1.5],[-3,1.38],[-.59,1.38],[2.53,1.38],[5.36,1.38]]) {
    const p = (a,y) => [x+.295*cos(a),y,z+.295*sin(a)];
    b.disc(black,x,z,3.525,.071,.071,.058,10);
    line([x,3.78,z],[x,3.19,z],.012,black);
    for (let i = 0; i < 16; i++) line(p(i*PI/8,3.19),p((i+1)*PI/8,3.19),.016,black);
    for (let i = 0; i < 4; i++) {
      const a = i*PI/2+.24, [u,,v] = p(a,3.19), h = 2.66+.055*cos(i*4+x);
      line([x,3.19,z],p(a,3.19),.008,black);
      line(p(a,3.19),p(a,h+.14),.006,black);
      b.rod(rail,p(a,h+.09),p(a,h+.15),.034,.03,6);
      b.lathe(lamp,u,v,h,[[0,-.077],[.053,-.046],[.06,.014],[.027,.092]],8);
    }
  }
  // Fragments on either side of the bay: café opening and blue video wall.
  box('plaster:#33282a',0,0,-5.27,16,3.78,.24);
  box('plaster:#3c3128',-7.91,0,-3.23,.18,3.78,4.08);
  box('wood:#71432b',-5.93,2.47,-3.36,3.96,.79,.35);
  for (const y of [2.54,3.17]) box(oak,-5.93,y,-3.165,3.96,.027,.05);
  sign(-5.03,2.856,-3.17,1.25,.56,'کافه','','transparent','#ffecb5');
  box('metal:#cda030',-4.29,1,-3.36,.27,1.48,.33);
  box('wood:#443329',-5.99,1,-5.12,3.77,1.64,.12);
  for (const y of [1.32,1.66]) box(rail,-6,y,-4.91,3.78,.042,.32);
  for (let i = 0; i < 8; i++) b.disc('#e3d8ba',-4.74-i*.118,-4.86,1.7,.045,.045,.093,8);
  for (const x of [-4.86,-5.68,-6.5]) {
    line([x,3.76,-4.17],[x,2.18,-4.17]);
    b.rod(black,[x,2.18,-4.17],[x,2.04,-4.17],.035,.112,10);
    b.lathe(lamp,x,-4.17,2.04,[[0,-.045],[.07,-.027],[.09,0]],8);
  }
  box('wood:#86502d',-5.95,0,-3.48,3.9,.94,.71);
  box(rail,-5.95,0,-3.115,3.9,.107,.04);
  box('stone:#e4d7b6',-5.95,.94,-3.48,3.96,.068,.8);
  box('glass:#a5c3c4',-6.12,1.01,-3.48,1.38,.47,.64);
  for (const y of [1.02,1.24,1.47]) box('glow:#f3e7d6',-6.12,y,-3.48,1.41,.016,.65);
  for (const x of [-6.81,-6.12,-5.43]) box(rail,x,1.01,-3.15,.023,.47,.022);
  for (let i = 0; i < 6; i++) for (const y of [1.04,1.26])
    b.lathe(i%2 ? '#cf924e' : '#804227',-5.56-i*.218,-3.35,y,[[.084,0],[.088,.054],[.055,.083],[0,.087]],8);
  box('#222027',7.83,0,.6,.32,3.78,11.7);
  box('glow:#75c5ed',7.64,.58,-.32,.08,2.46,4.28);
  // Large overlapping colour fields stand in for the plate on the video wall.
  for (const [x,y,z,h,w,key] of [[7.59,1.73,-.45,.91,1.9,'#def6fa'],[7.58,1.76,-.53,.81,1.69,'#284469'],
    [7.57,1.92,-.75,.65,1.18,'#f5c561'],[7.56,2.25,-.53,.31,.67,'#fff0c1'],[7.55,2.35,-.65,.21,.45,'#d65432']]) {
    const p = (t,d) => [x,y+h*d*sin(t)+.23*d*cos(t),z+w*d*cos(t)];
    for (let i = 0; i < 24; i++) b.quad(key,p(i*PI/12,1),p((i+1)*PI/12,1),p((i+1)*PI/12,.01),p(i*PI/12,.01));
  }
  box(black,7.4,0,-.32,.42,.31,4.24);
  for (let i = 0; i < 76; i++) {
    const z = i*.054-2.36;
    b.quad(i%2 ? '#455132' : '#667443',[7.28,.31,z],[7.34,.31,z+.1],[7.29+.12*sin(i),.66+.13*cos(i),z+.11],[7.26,.49,z]);
  }
}
