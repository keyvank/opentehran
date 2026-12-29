// East / south metres. Ride centres, the two lake crossings and animal
// locations are based on OSM; see docs/destinations/eram.md for the survey.
export const bounds = [-10436, -3034, -9370, -1957];

// Keep the narrow hook at the west end and the inlet behind the zoo.
// Simplified outer ring of relation 4108418, clockwise on a street map.
export const bank = [
  [-9806,-2254], [-9822,-2288], [-9834,-2320], [-9846,-2333], [-9906,-2380],
  [-9919,-2394], [-9926,-2406], [-9921,-2419], [-9922,-2433], [-9928,-2443],
  [-9940,-2452], [-9945,-2472], [-9951,-2476], [-9960,-2474], [-9972,-2460],
  [-9977,-2452], [-9979,-2438], [-9975,-2399], [-9988,-2387], [-9996,-2389],
  [-10001,-2393], [-10128,-2540], [-10087,-2585], [-10063,-2605], [-10037,-2615],
  [-10007,-2622], [-9987,-2620], [-9965,-2615], [-9937,-2603], [-9886,-2567],
  [-9879,-2556], [-9866,-2497], [-9853,-2406], [-9834,-2390], [-9792,-2359],
  [-9761,-2335], [-9733,-2331], [-9702,-2322], [-9679,-2307], [-9645,-2296],
  [-9622,-2286], [-9603,-2275], [-9594,-2261], [-9581,-2236], [-9556,-2222],
  [-9546,-2218], [-9525,-2200], [-9514,-2176], [-9507,-2147], [-9505,-2128],
  [-9508,-2108], [-9521,-2081], [-9550,-2012], [-9549,-2005], [-9579,-2000],
  [-9583,-2006], [-9595,-2063], [-9596,-2099], [-9592,-2117], [-9595,-2123],
  [-9609,-2132], [-9632,-2154], [-9642,-2164], [-9666,-2162], [-9677,-2151],
  [-9684,-2149], [-9690,-2154], [-9687,-2175], [-9707,-2192], [-9731,-2204],
  [-9780,-2228], [-9786,-2235], [-9796,-2241],
];
export const island = Array.from({ length: 28 }, (_, i) =>
  [-9745 + 20.6 * Math.cos(i * Math.PI / 14), -2280 + 20.9 * Math.sin(i * Math.PI / 14)]);
export const pond = [
  [-9627,-2060], [-9645,-2083], [-9643,-2087], [-9666,-2115], [-9665,-2123],
  [-9651,-2131], [-9626,-2105], [-9623,-2099], [-9625,-2095], [-9618,-2077], [-9618,-2060],
];
// Centreline endpoints, half-width, bridge (otherwise rental / fishing pier).
export const decks = [
  [[-9737,-2338], [-9743,-2295], 2.45, true],
  [[-9760,-2276], [-9805,-2251], 2.45, true],
  [[-9859,-2483], [-9878,-2483], 2.25, false],
  [[-10075,-2470], [-10055,-2488], 2.15, false],
];

// x, z, half extents, counterclockwise rotation on the map. A single
// radius denotes a circular enclosure. These also set the ride foundations.
export const rides = {
  wheel: [-9608,-2426, 14,7.6,0],
  drop: [-9624,-2464, 6.7],
  tower: [-9671,-2481, 6.7],
  swings: [-9553,-2428, 11.6],
  train: [-9496,-2344, 23.8,11.3,0.66],
  spin: [-9552,-2379, 17.8,9.3,0.04],
  horses: [-9469,-2400, 9.5],
  ship: [-9722,-2434, 16.4,6.6,-0.27],
  cars: [-9652,-2394, 12.5,8,0],
  star: [-10373,-2902, 14,6,0.12],
  frisbee: [-10365,-2966, 18.6,8.5,-0.25],
};

// Counter faces local +Z. Position signs above the actual serving windows.
export const kiosks = [
  [-9625,-2380,0,'ticket'], [-9601,-2380,0,'ticket'],
  [-9632,-2414,1.57,'ice'], [-9632,-2407,1.57,'pop'],
  [-9587,-2416,0,'corn'], [-9578,-2416,0,'juice'],
  [-9576,-2395,3.14,'candy'], [-9585,-2395,3.14,'tea'],
  [-9689,-2433,-0.3,'ice'], [-9739,-2406,0,'juice'],
  [-9476,-2368,3.14,'candy'], [-9437,-2402,3.14,'ice'],
  [-9591,-2341,0,'tea'], [-9599,-2341,0,'pop'],
];
export const waterfront = [
  [-9853,-2490,1.57,'boats'], [-9840,-2475,3.14,'tea'],
  [-9801,-2360,0.56,'juice'], [-10085,-2473,2.4,'fish'],
  [-9757,-2351,0.37,'ice'],
];
export const westStalls = [
  [-10323,-2887,0,'ticket'], [-10324,-2928,-1.57,'tea'],
  [-10324,-2936,-1.57,'corn'], [-10397,-2930,1.57,'pop'],
];
export const habitats = [
  [-9742,-2095,14,10,'elephant'],
  [-9721,-2158,14,9,'tiger'],
  [-9605,-2021,10,9,'lion'],
  [-9506,-2034,10,8,'bear'],
  [-9467,-2041,8,6,'deer'],
];

// A pin indicates the feature. Spawn a little way back, at eye level, on
// its pedestrian approach. Heading convention: north = 0, east = pi/2.
const visits = [
  ['Eram Park','پارک ارم',-9613,-2380,'fair','Eram-e Sabz · The midway gates',
    'Khorram Park Luna Park شهربازی ارم سبز پارک خرم', -9617,-2359,0.205],
  ['Eram · Ferris Wheel','چرخ و فلک ارم', ...rides.wheel.slice(0,2),'fair','The big wheel above the lake',
    'چرخ‌وفلک شهربازی ارم فلک', -9605,-2386,0.413],
  ['Eram · Free Fall','سقوط آزاد ارم',-9624,-2464,'fair','Lattice drop tower and rotating tower',
    'Drop tower اسکای فال', -9579,-2453,0.422],
  ['Eram · Chain Swings','تاب زنجیری ارم',-9553,-2428,'fair','Flying chairs on the midway',
    'Swing carousel', -9531,-2415,0.198],
  ['Eram · Roller Coaster','ترن هوایی ارم',-9496,-2344,'fair','Steel coaster · Eastern fairground',
    'ترن بزرگسالان شهربازی سه', -9473,-2314,0.187],
  ['Eram · Spinning Coaster','ترن چرخشی ارم',-9552,-2379,'fair','Spinning cars on the family track',
    'ترن گردان', -9547,-2352,0.134],
  ['Eram · Carousel','اسب گردان ارم',-9469,-2400,'fair','Galloping horses and painted canopy',
    'مری گوراند Merry-go-round', -9482,-2387,0.122],
  ['Eram · Saba Ship','کشتی صبا ارم',-9722,-2434,'fair','Pendulum ship above the western path',
    'Pirate ship کشتی پرنده', -9729,-2408,0.217],
  ['Eram · Bumper Cars','ماشین برقی ارم',-9652,-2394,'fair','Under the lights of the dodgems pavilion',
    'ماشین کوبنده Dodgems', -9655,-2372,0.065],
  ['Eram Park Lake','دریاچه پارک ارم',-9866,-2483,'lake','Boat hire · Swan boats on the west basin',
    'قایقرانی دریاچه ارم Eram Lake', -9850,-2481,0.048],
  ['Eram · Fishing Pier','اسکله ماهیگیری ارم',-10055,-2488,'view','Across the fishing lake to the fountains',
    'ماهیگیری ورزشی', -10065,-2479,-0.057],
  ['Eram · Lake Island','جزیره دریاچه ارم',-9745,-2280,'view','Two footbridges and a lakeside pavilion',
    'پل دریاچه ارم', -9739,-2324,0.041],
  ['Eram · Magic Castle','قلعه شادی ارم',-10271,-2921,'fair','Indoor amusement arcade · North fairground',
    'قلعه سحر آمیز قلعه سحرآمیز Happy Castle شهربازی سرپوشیده', -10275,-2887,0.232],
  ['Eram · Spinning Star','ستاره گردان ارم',-10373,-2902,'fair','Six arms on the north midway',
    'ستاره چرخان Luna Park', -10368,-2875,0.342],
  ['Eram · Frisbee','فریزبی ارم',-10365,-2966,'fair','Giant swinging disc at the north fairground',
    'تاب دیسکی', -10374,-2938,0.267],
  ['Eram Park Zoo','باغ وحش ارم',-9789,-2220,'park','Tehran Zoological Garden · Lakeside entrance',
    'باغ وحش تهران Eram Zoo', -9799,-2235,0.124],
  ['Eram Zoo · Elephants','فیل‌های باغ وحش ارم',-9742,-2095,'park','Elephant paddock and calf',
    'فیل', -9744,-2076,0.011],
  ['Eram Zoo · Tigers','ببرهای باغ وحش ارم',-9721,-2158,'park','The big cats trail · Tiger enclosure',
    'ببر بنگال ببر سیبری', -9718,-2140,0.012],
  ['Eram Zoo · Swan Pond','برکه قوهای باغ وحش ارم',-9634,-2091,'view','Waterfowl by the reptile house',
    'اردک قو پرندگان', -9653,-2084,-0.057],
  ['Eram Zoo · Persian Lion','شیر ایرانی باغ وحش ارم',-9605,-2021,'park','Asiatic lion · Southern loop',
    'شیر آسیایی', -9601,-2004,0.014],
  ['Eram Zoo · Brown Bears','خرس قهوه‌ای باغ وحش ارم',-9506,-2034,'park','Bears and Caspian deer · East garden',
    'خرس قهوه ای گوزن خزر', -9503,-2017,0.028],
];
export const places = visits.map(v => v.slice(0,7));
export function view([x,z]) {
  const v = visits.find(p => Math.abs(x - p[2]) < 0.6 && Math.abs(z - p[3]) < 0.6);
  if (v) return { p: [v[7],v[8]], heading: Math.atan2(v[2]-v[7], v[8]-v[3]), pitch: v[9] };
}

// Two actual street-packet shells: the indoor fair and the zoo entrance.
export function lot(x, z, points) {
  const replaces = (a,b) => (Math.abs(a+10270) < 44 && Math.abs(b+2951) < 40) ||
    (Math.abs(a+9788) < 6 && Math.abs(b+2220) < 7);
  return replaces(x,z) || !!points?.some(([a,b]) => replaces(a,b));
}

function inside(p, x, z) {
  let hit = false;
  for (let i=0, j=p.length-1; i<p.length; j=i++) {
    const [a,b] = p[i], [u,v] = p[j];
    if ((b>z) !== (v>z) && x < a + (z-b)*(u-a)/(v-b)) hit = !hit;
  }
  return hit;
}
export function water(x,z) {
  if (x < -10128 || x > -9505 || z < -2622 || z > -2000) return false;
  if (x >= -9666 && x <= -9618 && z >= -2131 && z <= -2060 && inside(pond,x,z)) return true;
  return inside(bank,x,z) && !inside(island,x,z);
}
export const zooGate = [-9789,-2220, -2.55];
export const palace = [-10271,-2945, 28,21];
export const arcade = [-24,-16,-8,8,16,24];
export const picnic = [
  [-9590,-2328],[-9600,-2328],[-9754,-2345],[-9845,-2471],
  [-10309,-2901],[-10243,-2896],[-9780,-2188],[-9697,-2099],
];
const pads = [
  ...Object.values(rides),
  ...[...kiosks,...waterfront,...westStalls].map(([x,z,a]) => [x,z,2.25,1.62,a]),
  ...habitats.map(h => h.slice(0,4)),
  ...picnic.map(([x,z]) => [x,z,1.46]),
  [-9749,-2277,0.2], // pavilion mast
  [-9861,-2483+2.88,0.15],[-9861,-2483-2.88,0.15],
  [-10271,-2966,28,0.3],
];
for (const s of [-1,1]) {
  pads.push([-9613+s*8,-2380,0.77], [-10271+s*28,-2945,0.3,21],
    [-10271+s*16.5,-2924,11.5,0.52], [-10271+s*6.9,-2924,2.65],
    [-10271+s*27,-2924,3.9], [-10271+s*27,-2966,3.9],
    [zooGate[0]+s*5.5*Math.cos(zooGate[2]),zooGate[1]-s*5.5*Math.sin(zooGate[2]),2.15,1.7,zooGate[2]]);
}
for (const u of arcade) for (const z of [-2934,-2955]) pads.push([-10271+u,z,2.6,0.8]);
export function blocked(x,z,drive=false) {
  if (x < bounds[0] || z < bounds[1] || x > bounds[2] || z > bounds[3]) return false;
  const margin = drive ? 0.75 : 0.13;
  if (drive && Math.abs(x-palace[0]) < 28 && Math.abs(z-palace[1]) < 21) return true;
  for (const [a,b,w,d,r=0] of pads) {
    const dx=x-a, dz=z-b;
    if (Math.abs(dx)>32 || Math.abs(dz)>32) continue;
    if (!d) {
      if (dx*dx+dz*dz < (w+margin)**2) return true;
    } else if (Math.abs(dx*Math.cos(r)-dz*Math.sin(r)) < w+margin &&
               Math.abs(dx*Math.sin(r)+dz*Math.cos(r)) < d+margin) return true;
  }
  if (!water(x,z)) return false;
  if (!drive) for (const [[a,b],[u,v],r,bridge] of decks) {
    const dx=u-a, dz=v-b, d=Math.hypot(dx,dz);
    const along=((x-a)*dx+(z-b)*dz)/d;
    if (along >= 0 && along <= d-(bridge?0:0.23) &&
        Math.abs((x-a)*dz-(z-b)*dx) < (r-0.18)*d) return false;
  }
  return true;
}
