import { frame, venues } from './venues.js';
import { branchAt } from '../venues/index.js';

// Original scene.pack vertices, height, index of the street edge. Keep even
// the little back-yard jogs. Only these shells acquire recessed interiors.
const halls = [
  [-729,16,0,[[-729,-66],[-752,-58],[-746,-41],[-723,-50]]],
  [-473,7,0,[[-468,-92],[-486,-92],[-485,-77],[-477,-77],[-467,-78],[-468,-92]]],
  [32,19,4,[[32,-82],[24,-83],[25,-92],[20,-93],[19,-104],[31,-105],[33,-104],[33,-100]]],
  [230,17,14,[[234,-96],[232,-94],[218,-94],[217,-95],[217,-100],[206,-101],
    [205,-89],[205,-88],[204,-88],[201,-60],[192,-61],[192,-59],[223,-56],[220,-28],[229,-27],[236,-96]]],
  [602,13,2,[[596,-177],[612,-177],[612,-160],[596,-160]]],
  [919,16,1,[[908,-106],[908,-128],[930,-130],[934,-124],[932,-106]]],
  [1343,10,3,[[1329,-139],[1329,-117],[1358,-118],[1358,-139]]],
  [2342,10,0,[[2338,-280],[2337,-299],[2331,-299],[2331,-290],[2327,-289],
    [2327,-298],[2315,-298],[2315,-291],[2309,-290],[2309,-280]]],
  [3718,16,2,[[3734,-280],[3757,-267],[3734,-231],[3694,-231]]],
];
const rooms = new Map(halls.map(([pin, height, front, outline]) => [
  pin, { height, front, outline, half: 3.3, depth: pin === 230 ? 7.6 : 5.2 },
]));
export const frames = venues.map(q => ({
  ...q, room: rooms.get(q.place[2]), kiosk: q.place[2] === 1401,
}));
export const shops = frames.filter(q => !branchAt(q.place[2],q.place[3]));

// Extra trades on actual packet edges between the named stops. These are
// street details rather than new guide destinations.
const trades = [
  [-582,-90,-1,0,9,'چاپ و صحافی','BINDERY','books','umber'],
  [-494,-92,-1,0,11,'نشر و پخش','PUBLISHING','books','teal'],
  [938.5,-166,1,0,10,'برگر','BURGER','sandwich','cherry'],
  [1506.5,-144,-1,0,10,'چرم','LEATHER','leather','slate'],
  [1599.5,-145,-1,0,10,'غذای ایرانی','KITCHEN','grill','rail'],
  [1879,-153,-1,0,16,'کفش مردانه','MENSWEAR','leather','cherry'],
  [1920,-153.24,-41,1,17,'کیف و کفش','BAGS & SHOES','leather','slate'],
  [1940,-153.73,-41,1,18,'کفش دست‌دوز','HANDMADE','leather','umber'],
  [1966.5,-155,-1,0,10,'چرم طبیعی','LEATHER','leather','rail'],
  [2080,-154.5,-16,1,14,'کفش چرمی','SHOES','leather','cherry'],
  [2146,-156,-44,2,14,'چرم باربارا','BARBARA','leather','umber'],
  [2212,-156.63,-19,-1,11,'کفش طاها','TAHA','leather','rail'],
  [2261,-158.76,-38,1,14,'کفش اگزیست','EXIST','leather','slate'],
  [2590,-167,-1,0,15,'حکاکی','ENGRAVING','gallery','teal'],
  [2789,-169,-1,0,14,'سفال و سرامیک','CERAMICS','ceramics','cobalt'],
  [3053,-217,1,0,12,'نان بربری','BARBARI','bread','umber'],
  [3269,-182,-1,0,17,'پارچه مبلی','UPHOLSTERY','textile','plum'],
  [3357.5,-169,-23,-8,15,'نئون','NEON','gallery','slate'],
  [3519,-185,-14,-8,12,'حصیربافی','WOVEN MATS','textile','umber'],
  [3537.5,-189.5,-11,-5,9,'نان بربری','BARBARI','bread','rail'],
  [3930,-184.3,-17,-8,12,'پارچه و پرده','FABRICS','textile','plum'],
  [4007,-198,-1,0,16,'لوازم خانگی','HOMEWARE','ceramics','teal'],
];
export const windows = trades.map(([x,z,dx,dz,w,fa,en,style,colour]) => ({
  ...frame(x,z,dx,dz,w), place: [en,fa], style, colour,
}));

// Ground items occupy only the furniture strip, leaving through paths
// alongside. For items on the south side, positive v faces north.
const items = [
  [-568,-92,'stall'], [-195,-102,'stall'], [189,-112,'rack'],
  [394,-118,'playbill'], [585,-160,'playbill',1], [754,-129,'rack'],
  [1060,-136,'bench'], [1288,-141,'rack'], [1466,-148,'bench'],
  [1571,-150,'planter'], [1873,-157,'bench'], [2109,-163,'rack'],
  [2214,-166,'planter'], [2293,-168,'bench'], [2650,-171,'rack'],
  [2798,-175,'planter'], [2877,-178,'bench'], [3119,-174,'rack'],
  [3267,-186,'bench'], [3367,-183,'planter'], [3556,-191,'rack'],
  [3692,-227,'planter',1], [3774,-227,'bench',1], [3912,-196,'rack'],
  [4083,-235,'bench',1], [4261,-241,'planter',1], [4291,-250,'bench',1],
  [4318,-259,'planter',1],
];
export const furniture = items.map(([x,z,type,side = -1]) => {
  const [w,d] = { bench:[2,.62], rack:[1.75,.7], planter:[1.9,.76],
    playbill:[1.45,.38], stall:[3,.92] }[type];
  return { ...frame(x,z,side,(x > 4250 ? -.38 : -.024) * side,w), d, type };
});
