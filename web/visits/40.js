// https://www.openstreetmap.org/#map=18/35.63528/51.47330 — west turn, Pardis Women's Park.
// OSM مسیر دوچرخه سواری in data/graph.gz (name 18291); paths and lake checked in scene.pack.
// Track colours, lap arch, shade shelter and planting are interpretations.
export const site = {
  name: "Pardis Women's Park Cycle Track", fa: 'پیست دوچرخه‌سواری بوستان پردیس بانوان', kind: 'park',
  x: 6634, z: 7181, angle: 0.1111, arrival: [-0.6, 11.8, 0.026], aim: [0.35, 0],
  caption: 'District 15 · The western bend of a 1.54 km cycling loop',
  aliases: 'Pardis Banovan cycling circuit bicycle trail Azadegan مسیر دوچرخه سواری پارک پردیس بانوان',
  extent: [-17, -70, 97, 80],
  lots: [[1, 0, 10, 12]],
  solids: [[-2.85,-2,0.31,0.55],[2.85,-2,0.31,0.55],[-4.8,2,1.42,0.21],
    [5.8,-0.65,2.77,0.17],[5.6,2.12,2.58,0.96],[-4,-9,0.34,1],[4,-9,0.34,1]],
};

const { cos, sin, PI } = Math;
const sides = [-1, 1];
// Metre offsets east/south. The trail board shows the entire circuit, north up.
const loop = [
  [550,80],[541,100],[528,136],[515,170],[509,194],[506,221],[500,240],[492,256],
  [476,272],[469,278],[450,287],[426,293],[402,294],[378,287],[348,273],[331,262],
  [260,224],[254,220],[243,213],[234,207],[183,168],[145,128],[125,109],[98,92],
  [55,65],[30,56],[10,39],[-1.4,12.6],[1.4,-12.5],[12,-32],[31,-48],[62,-67],
  [82,-77],[104,-86],[137,-92],[161,-97],[186,-104],[208,-113],[224,-123],[236,-134],
  [248,-137],[337,-134],[359,-126],[382,-114],[401,-109],[423,-109],[447,-106],[473,-95],
  [494,-83],[508,-69],[520,-55],[533,-35],[542,-12],[548,9],[550,35],[550,59],[550,80],
];

function bend(b) {
  const c = cos(site.angle), s = sin(site.angle), points = [];
  for (const [x, z] of loop.slice(23, 32)) {
    const u = c*x + s*z, v = c*z - s*x, last = points.at(-1);
    if (last) points.push([(u+last[0])/2, (v+last[1])/2]);
    points.push([u,v]);
  }
  // Quadratic fillets at the turns; offset each band along the same normal.
  for (let i = 1; i < points.length - 1; i++) {
    const [x,z] = points[i], [a,d] = points[i-1], [e,f] = points[i+1];
    const at = (t, w, h = 0.12) => {
      const r = 1-t, dx = r*(x-a) + t*(e-x), dz = r*(z-d) + t*(f-z);
      const k = w / Math.hypot(dx,dz);
      return [x + ((a-x)*r*r + (e-x)*t*t)/2 - k*dz, h, z + ((d-z)*r*r + (f-z)*t*t)/2 + k*dx];
    };
    for (let j = 0; j < 6; j++) {
      const u = j/6, v = (j+1)/6;
      const strip = (key, l, r, h) => b.quad(key, at(u,l,h), at(v,l,h), at(v,r,h), at(u,r,h));
      strip('brick', -2.13, 2.13, 0.12);
      if (j % 2) strip('ivory', -0.056, 0.056, 0.135);
      for (const k of sides) {
        strip('white', k*1.94, k*2.03, 0.134);
        const key = j % 2 ? 'teal' : 'ivory', w = k*2.33;
        strip(key, k*2.13, w, 0.12);
        b.quad(key, at(u,w), at(v,w), at(v,w,-0.03), at(u,w,-0.03));
      }
    }
    if (Math.abs(z) < 14) continue;
    for (const k of sides) {
      const [tx,,tz] = at(0.5, k*(7.6 + 1.5*sin(5*i+k)));
      b.tree(tx,tz,8.7 + 2*cos(i*7+k), i%3 ? 'plane' : 'cedar');
      const [hx,,hz] = at(0.24, k*4.55);
      b.tree(hx,hz,1.45 + 0.33*cos(i*4),'hedge');
    }
    if (i%2) {
      const [lx,,lz] = at(0.58, i%4 === 1 ? 3.2 : -3.2);
      b.box('carved',lx,-0.08,lz,0.49,0.26,0.49);
      b.lamp(lx,lz);
    }
  }
}

// One frame pattern for the parked bicycles, the road stencils and the illuminated crest.
function cycle(b, p, paint, icon = false) {
  const tube = (a, c, key = paint, r = 0.028) => {
    const radius = icon ? 0.041 : r;
    b.rod(icon ? paint : key, p(...a), p(...c), radius, radius, 4);
  };
  for (const s of sides) {
    const x = s*0.55, n = icon ? 14 : 20;
    const rim = (i,r=0.34,v=0) => [x + r*cos(2*PI*i/n), r*sin(2*PI*i/n), v];
    for (let i = 0; i < n; i++) {
      tube(rim(i), rim(i+1), 'iron', 0.034);
      if (icon) continue;
      if (i%2) tube([x,0], rim(i), 'steel', 0.006);
      b.quad('steel',p(...rim(i,0.316)),p(...rim(i+1,0.316)),p(...rim(i+1,0.29)),p(...rim(i,0.29)));
      if (i >= 2 && i < 9)
        b.quad(paint,p(...rim(i,0.391,-0.045)),p(...rim(i+1,0.391,-0.045)),
          p(...rim(i+1,0.391,0.045)),p(...rim(i,0.391,0.045)));
    }
    if (!icon) tube([x,0,-0.061], [x,0,0.061], 'metal', 0.048);
  }
  const rear = [-0.55,0], crank = [-0.07,-0.05], seat = [-0.23,0.46], fork = [0.36,0.47];
  tube(rear,seat); tube(rear,crank); tube(crank,seat); tube(seat,fork);
  tube(crank,fork); tube([0.55,0],fork); tube(fork,[0.31,0.65],'steel');
  tube([0.31,0.65],[0.44,0.69],'iron');
  tube(seat,[-0.26,0.57],'steel'); tube([-0.38,0.57],[-0.12,0.57],'umber',0.065);
  if (icon) return;
  tube([0.44,0.69,-0.32],[0.44,0.69,0.32],'iron');
  tube([-0.07,-0.05,-0.065],[-0.07,-0.05,0.065],'slate',0.086);
  tube([-0.37,0.56,-0.055],[-0.37,0.56,0.055],'red',0.035);
  for (const s of sides) {
    tube([-0.55,s*0.023,0.053],[-0.07,-0.05+s*0.083,0.053],'metal',0.009);
    const pedal = [-0.07, -0.05+s*0.15, s*0.085];
    tube(crank,pedal,'steel',0.014);
    tube(pedal,[pedal[0],pedal[1],s*0.18],'iron',0.025);
    tube([0.44,0.69,s*0.21],[0.44,0.69,s*0.32],'umber',0.035);
  }
}

function arch(b, sign) {
  for (const s of sides) {
    const x = s*2.85;
    b.box('carved',x,-0.13,-2,0.62,0.64,1.08);
    b.box('teal',x,0.51,-2,0.53,0.16,0.98);
    for (const z of [-2.32,-1.68]) {
      b.rod('teal',[x,0.62,z],[x,3.36,z],0.14,0.105,8);
      for (const y of [0.79,2.85]) b.disc('honey',x,z,y,0.15,0.15,0.09,8);
    }
    for (let i = 0; i < 5; i++) b.box('jade',x,1+i*0.39,-2,0.086,0.073,0.61);
    cycle(b,(u,h) => [s*(1.2-h),0.142,3.3-s*u*1.68],'white',true);
    const z = 3.3-s*2.53;
    for (const d of sides)
      b.quad('white',[s,0.14,z],[s+d*0.44,0.14,z+s*0.5],
        [s+d*0.44,0.14,z+s*0.74],[s,0.14,z+s*0.24]);
  }
  const rib = (i,z) => [2.85*cos(i*PI/20),3.36+1.79*sin(i*PI/20),z];
  for (let i = 0; i < 20; i++) {
    for (const z of [-2.32,-1.68]) b.rod('teal',rib(i,z),rib(i+1,z),0.106,0.106,6);
    b.rod('ivory',rib(i,-2.39),rib(i,-1.61),0.054,0.054,5);
  }
  b.box('slate',0,2.99,-1.78,5.75,1.08,0.45);
  b.box('goldLight',0,2.95,-1.84,5.56,0.055,0.32);
  b.floor('lampPool',0,-2,8,7,0.21);
  sign(0,3.53,-1.526,5.3,1,site.fa,site.name,'#0c504f','#fff2c9');
  cycle(b,(x,y) => [x,4.42+y,-1.84],'goldLight',true);
  for (let j = 0; j < 20; j++) for (let k = 0; k < 2; k++)
    b.floor((j+k)%2 ? 'slate' : 'white', (j-9.5)*0.19,-2+k*0.19,0.19,0.19,0.151);
}

function shelter(b, sign) {
  b.floor('pavers',5.75,1.6,7.1,5.7,0.1,2.5);
  for (const x of [3.15,8.45]) {
    b.box('iron',x,0,-0.65,0.16,2.95,0.18);
    b.rod('steel',[x,1.36,-0.65],[x,3,3.58],0.076);
    b.box('iron',x,2.95,1.46,0.13,0.12,5.16);
  }
  for (const z of [-0.65,3.58]) b.box('steel',5.8,2.92,z,6.42,0.13,0.15);
  for (let i = 0; i < 17; i++) b.box('earth',5.8,0.28+i*0.16,-0.73,5.5,0.115,0.073);
  b.box('slate',5.8,2.18,-0.64,2.84,0.68,0.12);
  // Scalloped twin bays with a bright strip beneath each crest.
  const eave = (i,z) => [2.6+i*0.4,3.05+0.57*Math.abs(sin(i*PI/8)),z];
  for (let i = 0; i < 16; i++) {
    b.quad(i%4 ? 'teal' : 'jade', eave(i,4),eave(i+1,4),eave(i+1,-1.1),eave(i,-1.1));
    b.rod('ivory',eave(i,4),eave(i+1,4),0.057,0.057,5);
    if (!(i%4)) b.rod('steel',eave(i,4),eave(i,-1.1),0.045);
  }
  for (const x of [4.2,7.4]) b.box('fluorescent',x,3.48,1.1,0.11,0.085,2.75);
  b.floor('lampPool',5.8,1.5,7,6,0.18);
  sign(5.8,2.52,-0.55,2.73,0.6,'ایستگاه دوچرخه','Cycle Stand','#793153','#fff4d9');
  for (let i = 0; i < 3; i++) {
    const x = 3.88+1.73*i, z = 1.74+0.4*i, t = 0.56-0.085*i;
    const p = (u,h,v=0) => [x+u*cos(t)-v*sin(t),0.475+h,z+u*sin(t)+v*cos(t)];
    cycle(b,p,['honey','rose','azure'][i]);
    for (const s of sides) b.rod('steel',p(s*0.32,-0.39,-0.18),p(s*0.32,0.34,-0.18),0.033);
    b.rod('steel',p(-0.32,0.34,-0.18),p(0.32,0.34,-0.18),0.033);
  }
}

function board(b, sign) {
  for (const x of [-6.09,-3.51]) b.box('umber',x,0,2,0.16,2.87,0.18);
  b.box('teal',-4.8,0.32,2,2.64,2.47,0.15);
  b.box('ivory',-4.8,0.4,2.08,2.51,1.84,0.037);
  b.box('earth',-4.8,2.8,2,2.96,0.1,0.53);
  sign(-4.8,2.49,2.12,2.52,0.47,'مسیر ۱٫۵۴ کیلومتری','1.54 km · Cycle Loop','#105154','#fff4d9');
  const pin = ([x,z]) => [-5.9+x/250,1.62-z/250,2.13];
  // Four spoke walks meet at the round plaza east of the water.
  const hub = pin([321,107]);
  for (const end of [[427,-62],[462,200],[248,215],[150,-2]])
    b.rod('bronze',hub,pin(end),0.018,0.018,4);
  b.ball('bronze',...hub,0.083,0.083,0.03,8);
  for (let i = 1; i < loop.length; i++) b.rod('teal',pin(loop[i-1]),pin(loop[i]),0.022,0.022,4);
  b.ball('azure',...pin([207,109]),0.194,0.107,0.036,8);
  b.ball('red',...pin([0,0]),0.079,0.079,0.05,8);
}

export function draw(b, sign) {
  bend(b);
  arch(b, sign);
  shelter(b, sign);
  b.floor('pavers',-5.3,2.85,6.3,4.7,0.098,2);
  board(b, sign);
  for (const s of sides) {
    b.floor('pavers',s*3.47,-9,2.6,4.4,0.15,2);
    b.bench(s*4,-9,s*PI/2);
    for (let i = 0; i < 6; i++)
      b.tree(s*(10.8+1.8*sin(3*i+s)),i*5.4-14,8+2*cos(4*i+s),i%2 ? 'plane' : 'cedar');
    for (const z of [-12,-5.7,8.7]) b.tree(s*5.3,z,5.9+cos(z),'cypress');
    for (const z of [-5,6.25]) {
      b.disc('carved',s*4,z,-0.05,1.38,0.74,0.27,18);
      b.flowerBed(s*4,z,1.26,0.63,s*z>0 ? 'rose' : 'honey');
    }
  }
}
