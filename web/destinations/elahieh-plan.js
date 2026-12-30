// Metres east / south. In a building frame +v points out of the street door.
// The apron ends short of the carriageway, even on the inside of a bend.
export const bounds = [1672, -10399, 2810, -9275];
const blocks = [
  // id, centre x/z, yaw, half-width/depth, roof, apron depth, use
  ['maryam', 1700,-10094, 2.96, 11.6,31, 16,8,'arcade'],
  ['sam', 1777,-10071, 2.66, 16.1,14.4, 33,6.3,'arcade'],
  ['melal', 1883.5,-10101.75, 0.895, 32,8.35, 29,4.35,'arcade'],
  ['fereshteh', 1947,-10012, -0.852, 18.5,8.9, 19,5.2,'arcade'],
  ['hermes', 1904,-10233, 2.48, 20,22, 64,15.2,'tower'],
  ['dastan', 1892,-9834, 1.19, 5.5,6.6, 13,2.7,'gallery'],
  ['afra', 2250,-10329.5, 3.09, 18.3,19.5, 50,25,'tower'],
  ['parsa', 2372,-10313, 0, 12,15, 40,19.7,'tower'],
  ['royal', 2129,-9700.3, 1.13, 22.8,11.3, 9.5,5.55,'arcade'],
  ['utopia', 2183,-9731, -2.01, 20,8.25, 21,3.2,'arcade'],
  ['queen', 2187,-9603, 2.73, 11.1,17, 96,4.85,'arcade'],
  ['namad', 2208,-9592, 1.16, 21.6,9, 15,6.2,'arcade'],
  ['modern', 2131,-9484, 1, 19.8,17.4, 30,16,'arcade'],
  ['farhangan', 2314,-9675, 2.72, 9,10.6, 18,10.65,'books'],
  ['chenaran', 2472,-9883, 3.13, 41,14.7, 48,16,'tower'],
  ['ariana', 2575,-9610, -0.43, 14.8,10.5, 9.7,6.25,'gallery'],
  ['west', 2517.5,-9333, Math.PI, 11.7,10.6, 105,0.5,'tower'],
  ['east', 2555,-9333, Math.PI, 12,13, 105,13.7,'tower'],
  ['pasargad', 2705,-9336, Math.PI/2, 24.5,22, 235,5,'tower'],
];

export const buildings = blocks.map(([id,x,z,angle,w,d,h,apron,use]) => {
  const c = Math.cos(angle), s = Math.sin(angle);
  const world = (u,v) => [x + c*u + s*v, z - s*u + c*v];
  // Narrow fronts have a long central aisle. At the wide shopping galleries
  // it opens into a cross hall behind the display cases on the street.
  const aisle = Math.min(4.4, w-1.6);
  const hall = w > d ? w-2.2 : aisle;
  const door = w < 8 ? 1.6 : 2.65;
  const beds = [];
  for (const sign of [-1,1]) {
    if (apron < 2) continue;
    const u = sign * (w < 8 ? w-1.42 : w*0.68);
    beds.push([u, d + Math.min(apron*0.55,3.6), Math.min(w*0.19,4.1), 0.68]);
    if (apron >= 10) beds.push([u, d + apron-2.5, Math.min(w*0.26,5.1), 0.93]);
  }
  return { id,x,z,angle,w,d,h,apron,use,c,s,world,aisle,hall,door,beds };
});

// OSM POI, then camera in the building frame. Keeping these separate allows
// map search, e.g. for Sam, and the guide to use the same public entrance.
const visits = [
  ['sam','Sam Center','مرکز خرید سام',1775,-10076,'shop','Fereshteh · Bronze screens and a watch arcade',
    'Sam Centre Sam Mall Sam Cafe Diwan سام سنتر فرشته', 9,36,0.34],
  ['melal','Melal Boutique Mall','بوتیک مال ملل',1889,-10106,'shop','Long glass gallery at the Koohyar end of Fereshteh',
    'Melal Mall Boutik Mall Elahieh مرکز خرید ملل فرشته', -9,29,0.33],
  ['maryam','Maryam Shopping Center','مرکز خرید مریم',1715,-10129,'shop','West Fereshteh · Pastry and jewellers’ windows',
    'Maryam Passage مریم فرشته پاساژ مریم', 6,49,0.25],
  ['fereshteh','Fereshteh Shopping Center','پاساژ فرشته',1948,-10009,'shop','Stone arcades at the bend in Fayyazi',
    'Fereshte Passage Fereshteh Mall مرکز خرید فرشته', -9,29,0.26],
  ['hermes','Hermes Garden Tower','برج باغ هرمس',1904,-10239,'tower','Namazi · Stacked garden balconies',
    'Hermes Tower Koohyar برج هرمس نمازی', -12,49,0.455],
  ['dastan',"Dastan’s Basement",'زیرزمین دستان',1898,-9833,'landmark','Bidar · A small contemporary art space',
    "Dastan's Basement Dastan Gallery گالری دستان بیدار", -3.4,15,0.18],
  ['royal','Royal Address Complex','مجتمع رویال آدرس',2131,-9696,'shop','Niloofar · Tilework, arches and the Hestooran frontage',
    'Royal Address Mall Hestooran Hes Cafe حس توران رویال ادرس نیلوفر', -16,28,0.145],
  ['utopia','Utopia Department Store','مجتمع تجاری یوتوپیا',2187,-9738,'shop','Fereshteh at Niloofar · Diamond screen',
    'Utopia Mall یوتوپیا فرشته', -13,22,0.32],
  ['queen','Queen Center','کوئین سنتر',2179,-9602,'tower','West Maryam · High-rise with a shopping gallery',
    'Queen Centre Queen Tower برج کویین سنتر مریم غربی', 7,35,0.43],
  ['namad','Namad Elahieh Complex','مجتمع نماد الهیه',2206,-9575,'shop','Elahieh · Corner shopping gallery',
    'Namad Elahiyeh نماد الهیه مرکز خرید نماد', 1,33.6,0.18],
  ['modern','Modern Elahiyeh Shopping Center','مرکز خرید الهیه مدرن',2131,-9479,'shop','Curved glass and a garden forecourt',
    'Modern Elahieh Mall مجتمع مدرن الهیه', 4,50,0.34],
  ['farhangan','Farhangan Fereshteh','فرهنگان فرشته',2316,-9687,'shop','Books, prints and the shaded reading court',
    'Farhangan Fereshte Bookstore کتابفروشی فرهنگان', 1,20.5,0.225],
  ['ariana','Ariana Art Gallery','گالری آریانا',2575,-9606,'landmark','East Fereshteh · A sculpture and painting hall',
    'Ariana Art Center Ariana Gallery نگارخانه آریانا', 5.5,31,0.155],
  ['chenaran','Chenaran Park Residence','مجتمع مسکونی چناران پارک',2464,-9880,'tower','Sarvestan · Planted forecourt and limestone colonnades',
    'Chenaran Park Elahiyeh برج چناران پارک سروستان', 4,34,0.395],
  ['afra','Afra Tower','برج افرا',2254,-10325,'tower','Alborz Street · Glass balconies and a cypress walk',
    'Afra Elahieh برج باغ افرا البرز', -6,43,0.425],
  ['parsa','Parsa Tower','برج پارسا',2370,-10315,'tower','The garden approach from Parsa Street',
    'Parsa Elahieh پارسا الهیه', 2,33.5,0.405],
  ['east','Elahieh Twin Towers','برج‌های دوقلوی الهیه',2557,-9333,'tower','Aftabgardan · The paired residential towers',
    'Elahiyeh Twin Towers برج های دوقلو الهیه آفتابگردان', 16,34,0.55],
  ['pasargad','Fereshteh Pasargad Hotel','هتل فرشته پاسارگاد',2706,-9341,'hotel','Mahdieh · Architectural preview of the 235 m tower',
    'Pasargad Tower Fereshteh Hotel Zaha Hadid برج فرشته پاسارگاد مهدیه', 12,76,0.67],
];
const views = new Map();
const key = (x,z) => x*65536 + z;
export const places = visits.map(([id,en,fa,x,z,kind,subtitle,aliases,u,v,pitch]) => {
  const b = buildings.find(q => q.id===id);
  b.label = [fa,en.toUpperCase()];
  const p = b.world(u,v);
  const [a,t] = b.world(id==='east' ? 13 : 0, b.d);
  views.set(key(x,z), { p, heading: Math.atan2(a-p[0],p[1]-t), pitch });
  return [en,fa,x,z,kind,subtitle,aliases];
});
places.push(
  ['Fereshteh Street','خیابان فرشته',1822,-10067,'street','Fayyazi · From Sam Center towards Melal',
    'Fereshte St Morteza Fayyazi Fayazi Elahieh Elahiyeh مرتضی فیاضی الهیه'],
  ['Agha Bozorgi Park','بوستان آقابزرگی',2321,-10140,'park','Footpaths to the tiled fountain and garden pavilion',
    'Aghabozorgi Park Agha Bozorgi Elahieh پارک آقا بزرگی'],
);
views.set(key(1822,-10067), { p:[1805,-10077.5], heading:1.606, pitch:0.107 });
views.set(key(2321,-10140), { p:[2238,-10125.5], heading:0.80, pitch:0.055 });

export function view([x,z]) {
  if (!Number.isInteger(x) || !Number.isInteger(z) || z<bounds[1] || z>bounds[3]) return;
  return views.get(key(x,z));
}

// First corners of the exact street-packet shells. Narrow imagery fragments
// around several OSM outlines describe the same roof, not another property.
const shells = new Set([
  [1682,-10063],[1764,-10099],[1913,-10122],[1953,-9984],[1971,-10020],
  [1903,-10266],[1906,-10277],[1886,-9843],[2268,-10308],[2252,-10302],
  [2360,-10299],[2366,-10285],
  [2130,-9674],[2203,-9748],[2167,-9587],[2191,-9577],[2124,-9514],
  [2318,-9672],[2430,-9868],[2510,-9866],[2568,-9598],[2531,-9350],
  [2568,-9349],[2733,-9371],
].map(([x,z]) => key(x,z)));
export function lot(x,z,points) {
  return x>=bounds[0] && z>=bounds[1] && x<=bounds[2] && z<=bounds[3] &&
    !!points?.length && shells.has(key(...points[0]));
}

export const fountain = [2251,-10138];
export const pavilion = [2342,-10145];
export const parkTrees = [
  [2217,-10132],[2215,-10110],[2229,-10108],[2236,-10138],[2240,-10154],
  [2246,-10107],[2258,-10127],[2266,-10146],[2287,-10157],[2285,-10130],
  [2295,-10150],[2306,-10127],[2317,-10101],[2327,-10150],[2343,-10113],
  [2356,-10125],[2364,-10152],[2376,-10117],[2386,-10138],[2391,-10125],
];
const near = buildings.map(b => ({ b, r:Math.hypot(b.w,b.d+b.apron)+2 }));
export function blocked(x,z,drive=false) {
  if (x<bounds[0] || z<bounds[1] || x>bounds[2] || z>bounds[3]) return false;
  const pad = drive ? 0.68 : 0.17;
  for (const { b,r } of near) {
    const dx=x-b.x, dz=z-b.z;
    if (Math.abs(dx)>r || Math.abs(dz)>r) continue;
    const u=dx*b.c-dz*b.s, a=Math.abs(u), v=dx*b.s+dz*b.c;
    if (a>b.w+pad || v< -b.d-pad || v>b.d+b.apron+pad) continue;
    if (drive) return true;
    if (v<=b.d+pad) {
      if (b.use==='tower' || v< -b.d+2+pad) return true;
      if (a > (v>b.d-0.45 ? b.door : v>b.d-2.5 ? b.aisle : b.hall)-pad) return true;
    }
    for (const [a,t,w,d] of b.beds)
      if (Math.abs(u-a)<w+pad && Math.abs(v-t)<d+pad) return true;
  }
  if (x>2214 && x<2392 && z> -10158 && z< -10096) {
    if (drive || (x-fountain[0])**2+(z-fountain[1])**2 < 3.24**2) return true;
    const u=Math.abs(x-pavilion[0]), v=Math.abs(z-pavilion[1]);
    if (Math.abs(u-4.9)<0.42 && Math.abs(v-4.9)<0.42) return true;
    for (const [a,b] of parkTrees) if ((x-a)**2+(z-b)**2<0.21) return true;
  }
  return false;
}
