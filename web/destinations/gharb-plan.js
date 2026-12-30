// Shahrak-e Gharb / Shahrak-e Qods, District 2. Positive local Z points
// out of a south-facing facade; rotations use Three's Y convention.
export const bounds = [-3440, -6500, -2210, -5730];
export const noor = [-3385, -5950, -0.497];
export const golestan = [-2285, -5913, -0.48];
export const jame = [-3232, -5958, -0.443];
export const platin = [-3122, -5787, 0];
export const fadak = [-2593, -6356, 0];
export const koodak = [-2538.5, -6169, 0];
export function world([x,z,a], u,v) {
  return [x + u*Math.cos(a) + v*Math.sin(a), z + v*Math.cos(a) - u*Math.sin(a)];
}

// Each pair has a separate turning court. The long southern slabs are
// stepped down twice towards Hormozan Street. Full widths, depths, floors.
export const pairs = [
  [['nezami',-2900.5,-6437.5,-0.064,39.6,15.2,19], ['nezami',-2859,-6458,0.75,40.5,15.4,19]],
  [['hafez',-2908.4,-6299.4,0.736,42.6,15.7,19], ['hafez',-2865,-6322.5,-0.032,39,17.4,13]],
  [['saadi',-2887,-6193,0.758,58.8,14,19], ['saadi',-2837,-6223.2,-0.032,39,17.4,13]],
  [['khayyam',-2842,-6109,0.75,59.3,13.4,19], ['khayyam',-2790.7,-6138.5,-0.032,39,17.5,13]],
];

// [local camera X/Z, local look-at X/Z, elevation angle]. In particular
// Milad Noor is seen from the *other* pavement of the divided boulevard.
const visits = [
  ['Milad Noor Mall','مرکز خرید میلاد نور',-3387,-5944,'shop',
    'Shahrak-e Gharb · Green glass facade and walk-in gallery',
    'Milad-e Noor Shopping Centre Milad Nour مجتمع تجاری میلاد نور شهرک غرب',noor,[16,-46,0,-1,0.265]],
  ['Zhovan Music Store','گالری موسیقی ژوان',-3405,-5934,'shop',
    'Milad Noor · Instruments in the west gallery','Zhuvan Music ساز و موسیقی میلاد نور',noor,[2,22,-9,21.5,0.056]],
  ['Shahrak Gharb Central Mosque','مسجد جامع شهرک غرب',-3227,-5966,'landmark',
    'Qods Town · The intersecting vaults and twin minarets',
    'Masjed Jame Shahrak-e Gharb مسجد جامع شهرک قدس',jame,[-17,41,-2,7,0.268]],
  ['Platin Shopping Center','مرکز خرید پلاتین',-3146,-5792,'shop',
    'Shahrak-e Gharb · Curved metal canopy on the corner',
    'Platin Center Platinum Shopping Centre مجتمع تجاری پلاتین',platin,[-60,-78,-39,-44,0.275]],
  ['Platin Food Garden','پلاتین فود گاردن',-3182,-5758,'food',
    'Platin · South terrace under the silver roof','فودگاردن پلاتین',platin,[-40,40,-46,24,0.088]],
  ['Golestan Shopping Centre','مرکز خرید گلستان',-2310,-5916,'shop',
    'Iran Zamin · Brick arcades and green roof lanterns',
    'Golestan Shopping Center Golestan Mall مجتمع تجاری گلستان ایران زمین',golestan,[9,23,2,2,0.245]],
  ['Nezami Ganjavi Complex','مجتمع مسکونی نظامی گنجوی',-2865,-6462,'tower',
    'Hormozan · The first pair of high-rises','Nezami Ganjavi Nizami Ganjevi شهرک غرب',towerSite(0),[-27,51,-2,0,0.36]],
  ['Hafez Residential Complex','مجتمع مسکونی حافظ',-2914,-6303,'tower',
    'Shahrak-e Gharb · Garden face of the Hafez towers','Hafiz Towers برج حافظ شهرک قدس',towerSite(1),[22,45,2,0,0.408]],
  ['Saadi Residential Complex','مجتمع مسکونی سعدی',-2841,-6222,'tower',
    'Hormozan · The stepped eastern wing','Sadi Towers برج سعدی شهرک غرب',towerSite(2),[35,32,12,0,0.385]],
  ['Khayyam Residential Complex','مجتمع مسکونی خیام',-2849,-6112,'tower',
    'Shahrak-e Gharb · Southern approach to the tower gardens',
    'Khayam Towers برج خیام شهرک غرب',towerSite(3),[-28,50,-2,0,0.377]],
  ['Fadak Park','بوستان فدک',-2593,-6356,'park',
    'Iran Zamin · Flower terrace and timber garden walk','Fadak Park Shahrak Gharb پارک فدک شهرک غرب',
    fadak,[14,-6,-10,-11,0.079]],
  ['Liv Skate Park','اسکیت پارک لیو',-2570,-6392,'fair',
    'Fadak Park · Ramps beside the tennis court','Live Skatepark Fadak اسکیت پارک لیو شعبه شهرک غرب',
    fadak,[9,-20,20,-36,0.045]],
  ['Hormozan Tennis Club','باشگاه تنیس هرمزان',-2540,-6372,'stadium',
    'Fadak Park · The fenced court on the upper walk','Hormozan Tennis زمین تنیس فدک',
    fadak,[36,-8,50,-17,0.06]],
  ['Koodak Park','بوستان کودک',-2536,-6126,'park',
    'Iran Zamin · Sailboats, fountains and the play circle','Kudak Park Children’s Park پارک کودک شهرک غرب',
    koodak,[11,20,-3,-1,-0.018]],
  ['Koodak Park · Playground','زمین بازی بوستان کودک',-2591,-6160,'fair',
    'Koodak Park · Castle and slides on the circular walk','پارک بازی کودک ایران زمین',
    koodak,[-56,26,-52,7,0.11]],
];
function towerSite(i) {
  const [,x,z] = pairs[i][i === 2 ? 1 : 0];
  return [x,z,0];
}
export const places = visits.map(v => v.slice(0,7));
export function view([x,z]) {
  const stop = visits.find(v => v[2] === x && v[3] === z);
  if (!stop) return;
  const [, , , , , , , site, [a,b,u,v,pitch]] = stop;
  const p = world(site,a,b), target = world(site,u,v);
  return { p, heading: Math.atan2(target[0]-p[0],p[1]-target[1]), pitch };
}

// Vertex means of the particular shells in scene.pack, not a district-wide
// clearing. Includes the narrow duplicate skirts wrapping Saadi and Khayyam.
const shells = [
  [-3386.32,-5943.97],[-3228.45,-5964.45],[-3147.37,-5792.91],[-2298.77,-5950.73],
  [-2291.25,-5893],[-2250.25,-5891.75], // planter and awning in Golestan court
  [-2900.21,-6445],[-2864.36,-6463.71],[-2913.5,-6305],[-2865,-6322.5],
  [-2840,-6321.75],[-2829.5,-6321.25],[-2892.69,-6198.88],[-2837,-6223.25],
  [-2812,-6222.5],[-2801.25,-6221.75],[-2848.12,-6114],[-2790.75,-6138.5],
  [-2766,-6137.5],[-2755.25,-6137],[-2872.12,-6202.12],[-2842.69,-6106.15],
];
const outside = (x,z) => x<bounds[0] || z<bounds[1] || x>bounds[2] || z>bounds[3];
export function lot(x,z,points) {
  if (outside(x,z)) return false;
  return shells.some(([a,b]) => Math.abs(x-a)<0.6 && Math.abs(z-b)<0.6);
}

// Local outlines double as the building plans. Arcade openings are cut
// from these before adding the individual columns and showroom furniture.
export const green = [[-29.5,-4.6],[-8,-4.6],[-5,-0.5],[11.5,-0.5],[16,3.8],
  [33,3.8],[42.6,11.4],[42.6,53],[26.5,71.5],[-29.5,15.9]];
export const bazaar = [[-34.25,47.5],[-34.25,-7.7],[-47.7,-19.5],[-47.7,-32],
  [-64,-32],[-66,-35],[-66,-45],[-63,-48],[-49,-48],[-49,-63],[-46,-65],
  [-35,-65],[-33,-63],[-33,-48],[-21,-48],[-9,-36.7],[47,-36.7],[47,-2.5],
  [9.6,-2.5],[-2.5,9.6],[-2.5,47.5]];
export const prayer = [[-21,-14],[14,-14],[17,-6],[23,-3],[23,14],[18,17],
  [-21,17],[-27,13],[-27,4]];
export const arc = [[1.13,44],[1.84,45],[2.25,46],[2.52,61],[2.78,67],
  [3.15,67],[3.6,66],[3.97,65],[4.32,58],[4.68,62],[5.01,62]];
export function radius(angle) {
  for (let i=1; i<arc.length; i++) {
    const [a,r] = arc[i-1], [b,s] = arc[i];
    if (angle<=b) return r+(s-r)*(angle-a)/(b-a);
  }
  return arc.at(-1)[1];
}
export const foodTables = [[-57,26],[-51,27],[-45,30]];
export const depth = a => 6.2 + 5.8*Math.max(0,Math.min(1,(a-2.27)*6,(3-a)*6));
export const skate = [19.5,-36,-0.48], tennis = [49,-18,-0.48];
export const pavilion = [-25,-14], sailPool = [0,0,-0.446];
export const castle = [-52.5,9,0];

function inside(x,z,p) {
  let hit = false;
  for (let i=0, j=p.length-1; i<p.length; j=i++) {
    const [a,b]=p[i], [u,v]=p[j];
    if ((b>z)!==(v>z) && x<a+(z-b)*(u-a)/(v-b)) hit=!hit;
  }
  return hit;
}
const zones = [];
function zone([x,z,a],reach,test) {
  zones.push({ x,z,c:Math.cos(a),s:Math.sin(a),reach,test });
}
const rect = (x,z,a,b,w,d) => Math.abs(x-a)<w && Math.abs(z-b)<d;
const round = (x,z,a,b,r) => (x-a)**2+(z-b)**2<r*r;
zone(noor,82,(x,z,drive) => {
  if (round(x,z,-13,-10,2.1) || round(x,z,17,-4,2.1)) return true;
  if (!inside(x,z,green)) return false;
  if (drive) return true;
  if (z<2.8) return Math.abs(x-2.5)>3.38;
  if (rect(x,z,2.5,16,6.8,13.3)) return false;
  if (x<=-4.3 && x>-12.6 && z>16.5 && z<26.7)
    return rect(x,z,-10.9,21.5,0.88,2.1);
  return true;
});
zone(golestan,88,(x,z,drive) => {
  if (round(x,z,-3.45,10,1.48) || round(x,z,10,-3.45,1.48) || round(x,z,3.7,20.5,1.85)) return true;
  if (!inside(x,z,bazaar)) return false;
  if (drive) return true;
  if (x>-24 && z>-24 && ((x<-12 && z<48) || (z<-12 && x<48))) return false;
  return !(x>=-12 && z>=-12 && Math.abs(x-z)<11);
});
zone(jame,44,(x,z,drive) => inside(x,z,prayer) || (drive && rect(x,z,-4,24,21,9)) ||
  rect(x,z,-3,19,6.6,2.1) || round(x,z,-18,27,3.15) || round(x,z,12,25,3.1));
zone(platin,78,(x,z,drive) => {
  const a = (Math.atan2(z,x)+2*Math.PI)%(2*Math.PI);
  if (a<arc[0][0] || a>arc.at(-1)[0]) return false;
  const r = Math.hypot(x,z), end = radius(a);
  if (r<20.4 || r>end+0.2) return false;
  if (drive || r<end-depth(a)+0.1) return true;
  return foodTables.some(([u,v]) => round(x,z,u,v,1.18)) ||
    (Math.abs(r-end+1.15)<0.52 && Math.abs(Math.sin((a-1.13)*Math.PI*32/3.88))*end<13);
});
for (const pair of pairs) for (const [,u,v,a,w,d,f] of pair) {
  zone([u,v,a],46,(x,z) => {
    if (z<d/2+0.24 && z>-d/2-0.24 && x>-w/2-0.2 && x<w/2+(f===13?20.6:0.2)) return true;
    if (Math.abs(x)<4 && z>d/2 && z<d/2+1.6) return true;
    if (f===13 || z<-d/2-5.3 || z>=-d/2) return false;
    return Math.abs(Math.abs(x)-(w>50?17.4:7.7))<2.1 || (w>50 && Math.abs(x)<2.9);
  });
}
function nested(site, [u,v,a], reach, test) {
  zone([...world(site,u,v),site[2]+a],reach,test);
}
nested(fadak,skate,18,(x,z,drive) =>
  rect(x,z,0,0,13.5,7.1) && (drive || rect(x,z,0,0,2.5,2) ||
    rect(x,z,-11.3,-1.2,2.3,4.6) || rect(x,z,11,1,2.5,4.4) || rect(x,z,2,-4.3,3.5,0.32)));
nested(fadak,tennis,21,(x,z,drive) => rect(x,z,0,0,14.95,7.65) &&
  (drive || Math.abs(x)>14.4 || z<-7.15 || (z>7.15 && Math.abs(x+7.5)>1.24) ||
    (Math.abs(x)<0.2 && Math.abs(z)<5.95)));
zone(fadak,47,(x,z,drive) => {
  if (round(x,z,-8,-10,3.3) || (drive && round(x,z,-15,-13,15))) return true;
  for (const s of [-1,1]) for (const t of [-1,1])
    if (round(x,z,pavilion[0]+s*4,pavilion[1]+t*3,0.3)) return true;
  return false;
});
nested(koodak,sailPool,19,(x,z,drive) => rect(x,z,0,0,drive?16:13.9,drive?12:10.35));
nested(koodak,castle,17,(x,z,drive) => {
  if (drive) return round(x,z,0,0,14);
  return rect(x,z,0,-1,6.25,1.85) || rect(x,z,4.5,3.4,1.02,2.65) ||
    rect(x,z,-4.5,3.4,1.02,2.65) || rect(x,z,0,-7.2,4.3,1.3);
});
export function blocked(x,z,drive=false) {
  if (outside(x,z)) return false;
  for (const q of zones) {
    const u=x-q.x, v=z-q.z;
    if (Math.abs(u)>q.reach || Math.abs(v)>q.reach) continue;
    if (q.test(u*q.c-v*q.s,v*q.c+u*q.s,drive)) return true;
  }
  return false;
}
