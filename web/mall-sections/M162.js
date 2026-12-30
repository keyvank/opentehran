// Balad: https://balad.ir/p/آوا-سنتر-tehran-nei-kashanak_shopping-mall-1RzabtOgpbqqlX/gallery
export const section = {
  title: 'Planted terrace in the fold of the parking decks',
  fa: 'تراس سبز میان قوس‌های پارکینگ آوا سنتر',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/d7da15a644ad440fbf897d4d3daf827b-ei_1653111649826.jpg', // poi_photo-970533
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658369.jpg', // poi_photo-374962
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658303.jpg', // poi_photo-374961
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658559.jpg'  // poi_photo-374966
  ],
  observed: 'In the May 2022 view, uneven sprays of green and straw-coloured foliage break the white parapet line above the glazed shops. Behind them two concrete deck edges curve inward, with sloping supports, wire rails and tapered stops.',
  estimated: 'Only this pocket shows planting clearly. The parapet hides the roots; the bed, species, spacing and deck setbacks are estimates. The earlier views inform the exposed structure and glazing.',
  camera: [2.05, 2.32, 6.35], target: [-.15, 1.44, 0]
};

export function draw(b) {
  const steel = 'metal:#989b98', trim = 'metal:#49545a', pale = 'concrete:#c6bdab';
  const shadow = 'concrete:#736e63', edge = 'concrete:#aea494';
  // Four faces of a raking rectangular member, with its ends let into the slabs.
  function rake(x, y, z, X, Y, Z, width, depth, face, side) {
    const ring = (u, v, w) => [1,-1].flatMap(s => [s,-s].map(t => [u+t*width/2,v,w+s*depth/2]));
    const a = ring(x,y,z), c = ring(X,Y,Z);
    for (let i=0; i<4; i++) {
      const j = (i+1)%4;
      b.quad(i%2 ? side : face, a[i],a[j],c[j],c[i]);
    }
  }

  // The straight silver fascia passes uninterrupted across the notch.
  b.box('concrete:#87827a',0,-.52,-4.55,28.8,.52,11.1);
  b.box('metal:#9ca4a7',0,-.55,.91,28.8,1.54,.23);
  b.box(trim,0,.99,.915,28.8,.032,.21);
  b.box('metal:#e4e6e3',0,1.022,.92,28.8,.066,.296);
  for (let i=-12; i<12; i++) {
    b.box(i%3 ? 'metal:#e4e5e3' : 'metal:#dce1e2',1.2*i+.6,-.54,1.036,1.19,1.526,.038);
  }
  b.box('metal:#212e35',0,-.62,.955,28.8,.076,.16);
  // A slice of the blue-green shop wall below the cap, with a second diagonal grid behind it.
  b.box('#1d3035',0,-4,-1.4,28.8,3.48,.2);
  for (let i=-8; i<8; i++) {
    const x = 1.8*i, s = i%2 ? 1 : -1;
    b.box(trim,x,-4,.988,.046,3.39,.102);
    rake(x+.9-s*.72,-4,.46,x+.9+s*.72,-.52,.46,.39,.33,'concrete:#799192',trim);
    rake(x+.9-s*.72,-4,1.01,x+.9+s*.72,-.62,1.01,.036,.04,steel,trim);
    for (let j=0; j<2; j++) {
      const y = -4+1.69*j;
      b.quad(j ? 'glass:#7fa8bd' : 'glass:#467684',[x,y,.97],[x+1.8,y,.97],[x+1.8,y+1.69,.97],[x,y+1.69,.97]);
      b.box('metal:#69767c',x+.9,y,.99,1.8,.045,.089);
    }
  }

  // Faceted returns of the two lobes; the terrace floor is the local datum.
  const front = x => -1.24-.071*(Math.abs(x)-8.64)**2;
  b.box('#252729',0,0,-9.98,28.8,9.5,.1);
  for (let level=0; level<3; level++) {
    const y = level*3.18;
    for (let i=-10; i<10; i++) {
      const x = i*1.44, X = x+1.44, z = front(x), Z = front(X);
      const strip = (key,h,H,d=0) => b.quad(key,[x,y+h,z+d],[X,y+h,Z+d],[X,y+H,Z+d],[x,y+H,z+d]);
      const slab = (key,h) => b.quad(key,[x,y+h,z],[X,y+h,Z],[X,y+h,-9.94],[x,y+h,-9.94]);
      slab('concrete:#555451',level ? 0 : .006);
      if (level) {
        slab('concrete:#706b62',-.42);
        strip(i%3 ? edge : 'concrete:#b6ac9c',-.42,0);
        strip('concrete:#746e63',-.043,-.012,.003);
      }
      if (i%2===0) {
        const s = ((i/2+level)%2) ? 1 : -1, a = x+1.44-s*1.06, c = x+1.44+s*1.06;
        rake(a,y,front(a)-.45,c,y+2.76,front(c)-.45,.64,.59,pale,shadow);
      }
      // Paired cheek plates project beyond the deck edge and crank in to the handrail.
      if (level) b.box(trim,x,y-.3,z+.033,.164,.25,.074);
      for (const dx of [-.055,.055]) {
        rake(x+dx,y-(level?.22:0),z+.095,x+dx,y+.9,z+.095,.024,.094,steel,trim);
        rake(x+dx,y+.9,z+.095,x+dx,y+1.065,z-.034,.024,.085,steel,trim);
      }
      b.rod('metal:#c3c4bd',[x,y+1.065,z-.034],[X,y+1.065,Z-.034],.031,.031,6);
      for (let h=.1; h<.96; h+=.11) strip(steel,h,h+.012,.103);
      const u=x+.72, w=(z+Z)/2-.27;
      const corners = (h,r) => [[u-r,y+h,w+r],[u+r,y+h,w+r],[u+r,y+h,w-r],[u-r,y+h,w-r]];
      const foot=corners(0,.172), top=corners(.72,.087);
      for (let n=0; n<4; n++) b.quad(n%2 ? shadow : edge,foot[n],foot[(n+1)%4],top[(n+1)%4],top[n]);
      b.quad(pale,...top);
    }
    if (level) {
      b.rod('metal:#292a28',[-14.4,y-.62,-7.2],[14.4,y-.62,-7.2],.053,.053,6);
      for (let x=-12; x<=12; x+=3) {
        b.box(trim,x,y-.57,-8.25,2.98,.095,.34);
        b.box('glow:#ffdfaa',x,y-.595,-8.25,1.06,.029,.08);
      }
    }
  }

  // Low bed hidden by the upstand. Leave daylight between the individual sprays.
  b.floor('#524e44',0,.02,9.55,1.45,.009);
  b.box('concrete:#847e71',0,.01,0,9.18,.43,1.12);
  b.floor('#483928',0,0,9.03,.98,.446);
  let state = 162;
  const rand = () => (state = (Math.imul(state,1664525)+1013904223)>>>0)/4294967296;
  const leaf = ['#414e25','#56652d','#748436','#8f9b41','#a8ac55','#c0b669','#c9bb81','#d7c999'];
  function cane(x,z,h,tone) {
    const dx = (rand()-.5)*.49, dz = (rand()-.5)*.37;
    const at = t => [x+t*dx,.446+h*t,z+t*dz];
    b.rod(tone>2 ? '#a6955c' : '#68652f',at(0),at(1),.012,.003,4);
    const phase=rand()*6.28;
    for (let j=0; j<9; j++) {
      const t=.19+(j+rand())*.086, [u,v,w]=at(t);
      const a=phase+j*2.39, l=(.22+rand()*.31)*(1.26-t), rise=.12+rand()*.21;
      const p=Math.cos(a)*l, q=Math.sin(a)*l;
      b.quad(leaf[tone+1],[u-.005,v,w],[u+.005,v,w],[u+p+.002,v+rise,w+q],[u+p-.002,v+rise,w+q]);
      for (let k=0; k<7; k++) {
        const f=.17+k*.13, r=u+p*f, s=v+rise*f, d=w+q*f;
        const angle=a+(k%2?1:-1)*(.49+rand()*.92), length=.075+rand()*.129;
        const m=Math.cos(angle)*length, n=Math.sin(angle)*length, dy=(rand()-.48)*.17;
        const color=leaf[tone+Math.floor(t*2+rand()*2)];
        b.quad(color,[r,s,d],[r+.38*m-.13*n,s+.025+.38*dy,d+.38*n+.13*m],
          [r+m,s+dy,d+n],[r+.5*m+.13*n,s-.01+.5*dy,d+.5*n-.13*m]);
      }
    }
  }
  // Centre, spread, maximum cane height, colour offset, count.
  for (const [x,span,height,tone,count] of [
    [-3.6,1.38,1.92,0,11],[-2.65,.98,2.18,1,7],[-1.85,.72,1.31,2,4],
    [-.94,1.06,2.28,3,11],[-.08,.88,1.89,2,8],[.72,1.22,2.12,3,9],
    [1.55,.8,1.5,4,4],[2.65,.84,1.92,3,5],[3.82,.64,1.32,1,3]
  ]) {
    for (let i=0; i<count; i++) cane(x+(rand()-.5)*span,(rand()-.5)*.82,height*(.64+.36*rand()),tone);
  }
}
