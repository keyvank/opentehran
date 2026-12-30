// Azadi Sports Complex. X east, Z south. Each court has its own survey
// frame: the old campus is skew to north, and the Five Halls turn again.
export const bounds = [-12560, -3760, -10725, -2030];
const pi = Math.PI;
export function frame(x, z, angle = 0.232) {
  return { x, z, angle, c: Math.cos(angle), s: Math.sin(angle) };
}
export const point = (f, u, v) => [f.x + u*f.c + v*f.s, f.z - u*f.s + v*f.c];

export const east = frame(-10832, -2874, 1.975);
export const west = frame(-12065, -2533, -1.34);
export const boulevard = frame(-11945,-2564);
export const indoor = frame(-11796, -2479, pi + 0.232);
export const pool = frame(-11778, -2696);
export const hotel = frame(-12054, -2620);
export const velo = frame(-11527, -2470);
export const skate = frame(-11157, -3231, 0.267);
export const archery = frame(-11501, -3544, 0.47);
export const kart = frame(-11322, -3397, 0);
export const pier = frame(-11895, -3194, -1.029);
export const rowing = frame(-11582, -2842, -pi/4);
export const halls = [
  [frame(-12400,-3281,0.464), 'basket', 'سالن بسکتبال آزادی', 'Basketball Hall'],
  [frame(-12335,-3143,pi+0.459), 'volley', 'سالن والیبال آزادی', 'Volleyball Hall'],
  [frame(-12470,-3212,0.443), 'wrestle', 'سالن کشتی ابراهیم هادی', 'Ebrahim Hadi Wrestling Hall'],
  [frame(-12429,-3129,pi+0.448), 'second', 'سالن شماره دو کشتی', 'Wrestling Hall No. 2'],
  [frame(-12310,-3240,0.464), 'weights', 'سالن همایش ایرانیان', 'Iranian Conference Hall'],
];
export const fields = [
  [frame(-12019,-2946), 'کمپ تیم‌های ملی', 'National Teams Camp'],
  [frame(-11198,-2229), 'زمین شماره ۲', 'Football Ground No. 2'],
  [frame(-11033,-2236), 'زمین شماره ۳', 'Football Ground No. 3'],
  [frame(-10901,-2128), 'زمین شماره ۴', 'Football Ground No. 4'],
];
export const courts = [
  [-12061,-3074],[-12080,-3070],[-12100,-3065],[-12119,-3061],[-12042,-3079],
  [-12053,-3129],[-12072,-3125],[-12092,-3120],[-12112,-3116],[-12131,-3111],
  [-12165,-3126],[-12182,-3122],[-12202,-3117],[-12157,-3094],[-12175,-3089],[-12194,-3085],
  [-12238,-3025],[-12223,-3028],[-12208,-3032],[-12252,-3021],[-12267,-3018],
].map(([x,z]) => frame(x,z));

// Shoreline from the local large-areas pack. Keep the notch by the rowing
// clubhouse and the taper all the way to the north-west end.
export const bank = [
  [-11579,-2876],[-11592,-2905],[-11617,-2930],[-11619,-2936],[-11639,-2940],
  [-11680,-2967],[-11715,-2983],[-11770,-3020],[-11861,-3138],[-11908,-3216],
  [-11940,-3256],[-11967,-3282],[-11985,-3296],[-12009,-3308],[-12082,-3369],
  [-12097,-3386],[-12151,-3476],[-12212,-3552],[-12225,-3564],[-12264,-3584],
  [-12351,-3688],[-12383,-3715],[-12389,-3729],[-12307,-3720],[-12294,-3722],
  [-12270,-3735],[-12262,-3734],[-12245,-3720],[-12197,-3665],[-12169,-3642],
  [-12125,-3617],[-12102,-3589],[-12059,-3551],[-12001,-3480],[-11959,-3440],
  [-11910,-3406],[-11881,-3400],[-11853,-3402],[-11834,-3392],[-11799,-3317],
  [-11762,-3273],[-11719,-3244],[-11649,-3213],[-11610,-3176],[-11566,-3157],
  [-11533,-3122],[-11507,-3107],[-11472,-3108],[-11476,-3074],[-11459,-3053],
  [-11424,-3027],[-11401,-3000],[-11351,-2974],[-11320,-2953],[-11318,-2947],
  [-11390,-2914],[-11440,-2871],[-11470,-2834],[-11482,-2809],[-11494,-2747],
  [-11576,-2727],[-11599,-2822],[-11564,-2830],[-11576,-2877],
];
// Pier center, width, outer end and landward end along local Z.
export const docks = [[pier, 0, 5, -19, 3], [rowing, 13, 4, -30, 2]];
export const turns = [
  [-11379,-3380],[-11365,-3399],[-11355,-3415],[-11330,-3447],[-11308,-3475],
  [-11299,-3483],[-11292,-3482],[-11273,-3471],[-11258,-3464],[-11252,-3458],
  [-11251,-3449],[-11254,-3440],[-11280,-3404],[-11288,-3399],[-11296,-3398],
  [-11306,-3407],[-11307,-3414],[-11301,-3421],[-11292,-3421],[-11280,-3430],
  [-11278,-3445],[-11284,-3458],[-11294,-3465],[-11303,-3460],[-11316,-3437],
  [-11327,-3414],[-11328,-3405],[-11312,-3387],[-11319,-3368],[-11321,-3352],
  [-11334,-3340],[-11347,-3337],[-11360,-3341],[-11373,-3349],[-11381,-3360],[-11382,-3371],
];

export const places = [];
const cameras = [];
function stop(f, name, fa, subtitle, aliases, u, v, pitch, kind = 'stadium',
              pin = [f.x, f.z], aim = [0,0]) {
  const p = point(f,u,v), [x,z] = point(f,...aim);
  places.push([name, fa, ...pin, kind, subtitle, aliases]);
  cameras.push({ p, heading: Math.atan2(x-p[0],p[1]-z), pitch });
}
stop(east, 'Azadi Sports Complex','مجموعه ورزشی آزادی','East gate · Flag court on the stadium approach',
  'Azadi Sport Complex Aryamehr East Gate ورودی شرقی ورزشگاه آزادی آریامهر', 0,35,0.163,'landmark');
stop(west,'Azadi · West Gate','ورودی غربی ورزشگاه آزادی','West boulevard · Walk in towards the pool and arena',
  'Azadi Sports Complex Olympic Hotel در غربی', 0,43,0.13,'landmark');
stop(pier,'Azadi Lake','دریاچه ورزشگاه آزادی','Rowing course · West bank spectator pier',
  'Azadi Rowing Lake قایقرانی دریاچه مصنوعی آزادی',0,-14,-0.072,'lake',[-11833,-3279], [9,-51]);
stop(rowing,'Azadi Rowing Club','فدراسیون قایقرانی','Boat racks and launching pontoon · South basin',
  'Canoe kayak sculling Azadi Lake اسکله قایقرانی آزادی',13,-22,-0.065,'view',[-11586,-2848],[23,-50]);
stop(velo,'Azadi Velodrome','پیست دوچرخه‌سواری آزادی','Infield · The banked cycle track',
  'Aryamehr cycling track پیست دوچرخه سواری', -12,12,0.082,'stadium',undefined,[-30,-14]);
stop(indoor,'Azadi Indoor Stadium','سالن دوازده هزار نفری آزادی','Historic 12,000-seat hall · North entrance',
  '12 Thousands Hall Aryamehr Arena سالن ۱۲۰۰۰ نفری',-9,85,0.235,'stadium',[-11788,-2492],[0,42]);
stop(indoor,'Azadi · Arena Court','زمین والیبال سالن دوازده هزار نفری','Inside the historic indoor arena · Courtside',
  'World League volleyball سالن ۱۲ هزار نفری آزادی',9,16,0.091,'view',[-11795,-2500]);
stop(pool,'Azadi Championship Pool','استخر قهرمانی آزادی','Qahramani · Starting blocks and diving tower',
  'Azadi Swimming Pool Hall شنای آزادی استخر المپیک',9,32,0.049,'stadium',[-11770,-2709]);
stop(hotel,'Olympic Hotel','هتل المپیک تهران','Garden frontage · West approach to Azadi',
  'Hotel Olympic Tehran مجموعه ورزشی آزادی', -10,53,0.284,'hotel',[-12056,-2614],[0,31]);
for (const [i,[f,type,fa,en]] of halls.entries()) {
  const [u,v,pitch] = [[13,13,0.061],[7,15,0.049],[-10,11,0.052],[1,38,0.28],[-8,10,0.075]][i];
  stop(f,'Azadi · '+en,fa,'Five Halls · '+['Centre court','At the net','Competition mats','Training hall entrance','Weightlifting platform'][i],
    'Five Halls سالن‌های پنج‌گانه آزادی ' + (type === 'weights' ? 'وزنه برداری Weightlifting' : en),
    u,v,pitch,'stadium',undefined,type === 'second' ? [0,24] : [0,0]);
}
stop(courts[0],'Azadi Tennis Courts','زمین‌های تنیس آزادی','Hard courts · Beside the national team camp',
  'Tennis club زمین های تنیس',6,13,-0.039);
stop(courts[16],'Azadi · Clay Courts','زمین‌های خاکی تنیس آزادی','Tennis · The western clay courts',
  'Clay tennis خاک رس',-5,12,-0.048);
for (const [i,[f,fa,en]] of fields.entries())
  stop(f,'Azadi · '+en,fa+' آزادی',['Training pitch','Running track · South bend','Training pitch · West touchline','Training pitch · East goal'][i],
    'Football pitch soccer athletics فوتبال دو و میدانی', [25,16,-32,23][i], [46,53,6,46][i],0.007,
    'stadium',[[-12028,-2955],[-11201,-2224],[-11023,-2226],[-10911,-2136]][i]);
stop(archery,'Azadi Archery Complex','باشگاه تیراندازی با کمان آزادی','Target field · North lawns',
  'Azadi archery تیر اندازی با کمان', 9,-7,0.008,'stadium',[-11497,-3558],[1,-37]);
stop(kart,'Azadi Karting Circuit','پیست کارتینگ آزادی','Karting · Hairpins and chequered line',
  'Go kart kart racing پیست کارتینگ', -29,-4,0.058,'stadium',[-11326,-3391],[-28,-24]);
stop(skate,'Azadi Skating Track','پیست اسکیت آزادی','Roller track · East park',
  'Speed skate skating federation فدراسیون اسکیت', 9,40,0.013,'stadium',[-11157,-3225],[-6,0]);
export function view([x,z]) {
  const i = places.findIndex(p => p[2]===x && p[3]===z);
  if (i>=0) return cameras[i];
}

// Replace only these packet shells and the small imagery fragments belonging
// to the same roofs, courts, or track grandstands. No stadium footprint here.
const shells = [
  [indoor,61,65], [pool,55,55], [hotel,61,32], [rowing,9,9],
  ...halls.map(([f]) => [f,39,26]), [courts[5],9,19],
];
const fragments = [
  [-11572,-2466],[-11562,-2477],[-11476,-2393],[-11730,-2494],[-11723,-2489],
  [-11857,-2482],[-11852,-2464],[-11815,-2411],[-11733,-2433],[-11776,-2412],[-11808,-2544],
  [-11772,-2403],[-12014,-2620],[-12459,-3187],[-12297,-3160],[-12274,-3259],
  [-11180,-3214],[-11361,-3424],
];
export function lot(x,z,points) {
  if (x<bounds[0] || x>bounds[2] || z<bounds[1] || z>bounds[3]) return false;
  for (const [f,w,d] of shells) {
    const dx=x-f.x, dz=z-f.z;
    if (Math.abs(dx*f.c-dz*f.s)<w && Math.abs(dx*f.s+dz*f.c)<d) return true;
  }
  // Fragment IDs use the box centre, independent of vertex count.
  if (!points?.length) return false;
  let l=Infinity, r=-Infinity, n=Infinity, s=-Infinity;
  for (const [a,b] of points) {
    l=Math.min(l,a); r=Math.max(r,a); n=Math.min(n,b); s=Math.max(s,b);
  }
  return fragments.some(([a,b]) => Math.floor((l+r)/2)===a && Math.floor((n+s)/2)===b);
}
export function water(x,z) {
  if (x < -12389 || x > -11318 || z < -3735 || z > -2727) return false;
  let hit = false;
  for (let i=0,j=bank.length-1;i<bank.length;j=i++) {
    const [a,b] = bank[i], [u,v] = bank[j];
    if ((b>z)!==(v>z) && x<a+(z-b)*(u-a)/(v-b)) hit=!hit;
  }
  return hit;
}

// Index the test in the same frame used to build the model. In particular
// the collision does not depend on loading a street or a rendering module.
const index = new Map();
const cell = (x,z) => Math.floor(x/64)*2048 + Math.floor(z/64);
function zone(f, r, hit) {
  for (let x=f.x-r;x<f.x+r+64;x+=64) for (let z=f.z-r;z<f.z+r+64;z+=64) {
    const key=cell(x,z);
    if (!index.has(key)) index.set(key,[]);
    index.get(key).push([f,hit]);
  }
}
function box(f,u,v,w,d) {
  zone(f,Math.hypot(Math.abs(u)+w,Math.abs(v)+d)+1,
    (x,z,drive,m) => Math.abs(x-u)<w+m && Math.abs(z-v)<d+m);
}
for (const f of [east,west]) {
  const w=f===east?16:21;
  box(f,0,0,0.59,1.7);
  for (const s of [-1,1]) {
    box(f,s*w,0,1.4,2.4);
    box(f,s*(w+6),0,2.35,2.3);
    box(f,s*(w+11),0,0.44,1.1);
  }
}
box(hotel,0,0,60,31);
box(rowing,0,0,8.5,8.4);
zone(boulevard,114,(x,z,drive)=>drive && Math.abs(z)<9.3 && Math.abs(x)>6 && Math.abs(x)<109);
for (const s of [-1,1]) {
  box(hotel,s*13,37,0.6,0.6);
  box(indoor,s*13,66,0.32,0.38);
  box(boulevard,s*30,-4,1.05,0.37);
  box(boulevard,s*70,4,1.05,0.37);
  box(pier,s*10.8,3.2,1.04,0.37);
}
zone(indoor,66,(x,z,drive,m) => {
  const r=Math.hypot(x,z);
  if (drive && r<48) return true;
  if (Math.abs(x)<4.5-m && z>0) return false;
  return r>22-m && (r<47.7+m || (r<55.5+m && z>0 && Math.abs(x)>8 && Math.abs(x)<39));
});
box(indoor,0,0,5.75,0.15);
for(const s of [-1,1]) box(indoor,s*10.4,7.64,0.34,4.1);
function hall(f,w,d,seats) {
  zone(f,Math.hypot(w,d)+2,(x,z,drive,m) => {
    if (Math.abs(x)>w+m || Math.abs(z)>d+m) return false;
    if (drive || Math.abs(x)>seats-m || z<-d+0.8+m) return true;
    return z>d-0.8-m && Math.abs(x)>3.6-m;
  });
}
hall(pool,53,53,30);
box(pool,0,0,12.65,25.3);
box(pool,0,-36,10.2,8.5);
box(pool,0,-46,3.8,1.65);
for (let i=0;i<10;i++) box(pool,(i-4.5)*2.5,25.75,0.35,0.49);
for (const [f,type] of halls) {
  hall(f,36.5,24,25);
  if (type==='volley') box(f,0,0,5.75,0.15);
  if (type==='volley') for(const s of [-1,1]) box(f,s*10.4,7.64,0.34,4.1);
  if (type==='basket') for (const s of [-1,1]) box(f,s*15.3,0,0.6,0.8);
  if (type==='weights') box(f,0,-3,6,4.2);
}
zone(velo,83,(x,z,drive,m)=>{
  const r=Math.hypot(x,Math.max(0,Math.abs(z)-34));
  if (drive && r<36) return true;
  if (r>25.4-m && r<35.5+m && !(z>45 && Math.abs(x)<4.4-m)) return true;
  return (Math.abs(x+43)<7+m && Math.abs(z)<43+m) ||
    (Math.abs(x-41)<5+m && Math.abs(z)<31+m);
});
for (const [i,f] of courts.entries()) {
  const half = i>=16?7:i>=10?8:9.35, end = i>=16?14.8:i>=10?15:19;
  zone(f,25,(x,z,drive,m) => {
    if (drive && Math.abs(x)<half && Math.abs(z)<end) return true;
    return (Math.abs(x)<6.4+m && Math.abs(z)<0.12+m) ||
      (Math.abs(x)<half-0.14 && Math.abs(Math.abs(z)-end)<0.1+m);
  });
}
for (const [i,[f]] of fields.entries()) {
  zone(f,94,(x,z,drive) => drive && (i===1 ?
    Math.hypot(x,Math.max(0,Math.abs(z)-42))<46 : Math.abs(x)<36 && Math.abs(z)<54));
  for (const s of [-1,1]) {
    box(f,0,s*53.7,3.73,0.13);
    for (const u of [-3.65,3.65]) box(f,u,s*52.35,0.1,1.36);
  }
}
zone(archery,70,(x,z,drive)=>drive && Math.abs(x)<48 && Math.abs(z)<49);
for (let i=-4;i<=4;i++) box(archery,i*8,-37,0.9,0.66);
zone(skate,58,(x,z,drive) => drive && Math.hypot(x,Math.max(0,Math.abs(z)-30))<19);
zone(kart,130,(x,z,drive)=>drive && Math.abs(x*0.794+z*0.608)<39 && Math.abs(z*0.794-x*0.608)<91);
export function blocked(x,z,drive=false) {
  if (x<bounds[0] || x>bounds[2] || z<bounds[1] || z>bounds[3]) return false;
  const tests=index.get(cell(x,z)), margin=drive?0.83:0.14;
  if (tests) for (const [f,hit] of tests) {
    const u=x-f.x,v=z-f.z;
    if (hit(u*f.c-v*f.s,u*f.s+v*f.c,drive,margin)) return true;
  }
  if (!water(x,z)) return false;
  if (!drive) for (const [f,u,w,end,start] of docks) {
    const dx=x-f.x, dz=z-f.z, v=dx*f.s+dz*f.c;
    if (v>end+0.23 && v<start && Math.abs(dx*f.c-dz*f.s-u)<w/2-0.15) return false;
  }
  return true;
}
