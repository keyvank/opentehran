// [name, Persian name, centre X/Z, landscaped half-axes, clockwise degrees,
//  centrepiece, local camera X/Z, search aliases, guide caption].
// The centres describe the public space, not the bus stop carrying its name.
// Where a flyover now occupies the junction, use the adjoining public garden.
const plans = [
  ['Azadi','آزادی',-5652,30,186,95,0,'azadi',0,0,'Shahyad شهیاد','Tower vault, reflecting pools and formal gardens'],
  ['Enghelab','انقلاب',-799,-106,28,28,0,'relief',17,39,'Enqelab Revolution Enghelab-e Eslami میدان انقلاب اسلامی','Bronze relief cube and stepped flower beds'],
  ['Ferdowsi','فردوسی',1728,-169,35,22,0,'poet',-16,27,'Ferdosi Ferdousi Hakim','White stone poet and a crescent of water'],
  ['Valiasr','ولیعصر',637,-1291,39,39,0,'terrace',14,51,'Vali Asr Vali-e Asr Vali Asr ولی عصر ولی‌عصر میدان حضرت ولی عصر','Circular terraces, glass balustrades and calligraphy'],
  ['Vanak','ونک',902,-6383,38,38,0,'vanak',-13,48,'','Radial garden walks, clipped hedges and jets'],
  ['Tajrish','تجریش',2607,-11883,32,17,0,'taj',0,0,'Tajreesh','Bird relief, glazed tiles and Darband watercourse'],
  ['Hasan Abad','حسن آباد',917,1536,40,40,7,'domes',-8,7,'Hassan Abad Hasanabad Hassanabad حسن‌آباد هشت گنبد','Four curved arcades and eight metal domes'],
  ['Imam Khomeini','امام خمینی',1950,1587,65,21,-4,'cannon',-31,28,'Toopkhaneh Tupkhaneh Toop Khaneh Sepah توپخانه توپ خانه سپه','Toopkhaneh pool, fountain rows and period cannon'],
  ['Baharestan','بهارستان',2848,1038,60,11,17,'parliament',-10,23,'Majles مجلس','Parliament gates, bronze figure and formal parterre'],
  ['Haft-e Tir','هفت تیر',2338,-1800,26,13,-57,'seven',6,20,'Haft Tir Hafte Tir 7 Tir هفتم تیر ۷ تیر 7 تیر','Seven stone fins and rose terraces'],
  ['Imam Hossein','امام حسین',4356,-254,35,16,-7,'procession',9,23,'Imam Hussein Emam Hosein Fowzieh فوزیه','Ceremonial court, light towers and banners'],
  ['Argentina','آرژانتین',1394,-4114,29,19,-43,'trio',-9,31,'Arjantin Argentine','Three fountain bowls beneath a tree canopy'],
  ['Madar','مادر',3871,-6490,12,12,0,'mother',-6,19,'Mohseni Mother Mohseni Davoodieh محسنی میدان محسنی','Mother and child in a garden of bronze and roses'],
  ['Nabovat','نبوت',8478,-3323,24,105,6,'sevenPools',12,44,'Nabovvat Narmak Haft Hoz Haft Howz Haft Hows هفت حوض هفت‌حوض','Narmak’s seven pools and flag-lined promenade'],
  ['Sarband','سربند',2414,-14194,5.5,5.5,0,'climber',2,13,'Darband Mountaineer دربند کوهنورد','Copper mountaineer on a rocky plinth'],
  ['Hor','حر',-646,1310,18,18,0,'horse',11,30,'Horr Hurr Bagh Shah حُر باغشاه','Horse, spear and dragon on a fluted base'],
  ['Palestine','فلسطین',325,-716,15,15,0,'leaves',7,24,'Felestin Falastin Palestine','Folded bronze leaves, white ring and cypress'],
  ['Fatemi','فاطمی',500,-2207,36,5,-23,'twin',-6,14,'Jahad Jihad میدان جهاد','Twin blue pools along the garden axis'],
  ['Rah Ahan','راه آهن',-182,4516,20,30,7,'rail',-7,-23,'Railway Railway Station Rahahan راه‌آهن','Station clock, railway lamps and stone forecourt'],
  ['Shush','شوش',2793,4465,20,21,0,'clock',-10,29,'Shoush Susa','White clock tower and turquoise dials'],
  ['Qazvin','قزوین',-489,2746,23,21,0,'gate',-9,28,'Ghazvin Qazveen','Tiled city gate with twin minarets'],
  ['Mohammadiyeh','محمدیه',1428,3588,37,37,0,'bazaarGate',6,28,'Mohammadieh Edaam Edam اعدام','Brick portal, blue arch and bazaar shutters'],
  ['Razi','رازی',-364,3661,14,13,-9,'physician',-9,22,'Gomrok Ghomrok گمرک','Bronze physician and cylindrical stone column'],
  ['Arg','ارگ',1756,2239,15,33,8,'citadel',-8,20,'Citadel Ark Golestan','Palace garden, tiled channel and Qajar lamps'],
  ['Sabzeh','سبزه میدان',1844,2560,41,16,12,'market',-9,14,'Sabze Meydan Sabzeh Meydan Sabzemeydan سبزه‌میدان','Bazaar courtyard with striped market awnings'],
  ['Mokhber al-Dowleh','مخبرالدوله',2200,742,7,6,9,'kiosk',3,13,'Mokhber al-Dawla Mokhberoddowleh مخبر الدوله','Turreted corner shop and ceramic frieze'],
  ['Moniriyeh','منیریه',171,2093,8,8,6,'urns',8,13,'Monirieh Moniryeh','Cast urns, lantern and clipped planting'],
  ['Pasteur','پاستور',-678,1016,20,20,0,'garden',9,27,'Pastor Pasteur','Star garden and scalloped stone basin'],
  ['Shohada','شهدا',4269,1162,4.6,4.4,0,'beacon',3,13,'Jaleh Shohada Jale ژاله','Memorial lights and blue-glazed paving'],
  ['Ghiyam','قیام',3290,3366,11.5,11.5,0,'tulip',6,20,'Ghiam Qiam','Red tulip sculpture and concentric beds'],
  ['Khorasan','خراسان',4128,3840,7,7,0,'flags',5,16,'Khorassan','Flag circle and turquoise rosette'],
  ['Bahman','بهمن',-111,5566,12,10,22,'lantern',5,17,'','Lantern walk near the southern terminal'],
  ['Jomhuri','جمهوری',-1917,321,9,9,0,'chandeliers',-5,21,'Jomhouri Jomhuri Eslami جمهوری اسلامی','Stacked globe lamps on the tunnel axis'],
  ['Tohid','توحید',-1992,-662,8,6,-13,'arches',-8,11,'Towhid Tohid','Twin stone arches at the tunnel approach'],
  ['Sepah','سپاه',3644,-728,15,12,-16,'mast',6,21,'Eshrat Abad Eshratabad عشرت آباد','Tall tricolour over a sloped parterre'],
  ['Ibn Sina','ابن سینا',3408,118,23,9,29,'metro',-6,17,'Avicenna Darvazeh Shemiran دروازه شمیران','Stone colonnade by Darvazeh Shemiran'],
  ['San’at','صنعت',-2962,-6020,16,34,-23,'industry',10,22,"Sanat San'at Meydan Sanat Shahrak Gharb شهرک غرب",'Machined bronze rings in the western garden'],
  ['First Sadeghiyeh','فلکه اول صادقیه',-5346,-2426,40,19,0,'cafe',7,18,'Sadeghieh Sadeqiye 1st Aryashahr آریاشهر','Shaded café tables and three water dishes'],
  ['Second Sadeghiyeh','فلکه دوم صادقیه',-5860,-2459,25,25,0,'column',-8,37,'Sadeghieh Sadeqiye 2nd Aryashahr آریاشهر','Slender illuminated column and radial hedges'],
  ['Punak','پونک',-5897,-6640,5,5,19,'pines',2,14,'Poonak','Stone rill and pines beside Ashrafi Esfahani'],
  ['Olympic','المپیک',-12296,-5154,23,23,0,'torch',-11,31,'Olympiad Dehkadeh Olympic دهکده المپیک','Sculptural torch on a stepped mosaic podium'],
  ['Ketab','کتاب',-3922,-8538,17,17,0,'book',10,22,'Book Square','Open book, colonnade and library garden'],
  ['Sheikh Bahai','شیخ بهایی',-428,-7316,20,61,-4,'aqueduct',-10,35,'Sheikh Bahaei Sheikh Bahayi شیخ بهائی','Arched pavilion and descending fountain basins'],
  ['Asadabadi','اسدآبادی',512,-4122,29,15,-5,'tulips',8,22,'Seyyed Jamal Youssef Abad سید جمال الدین اسدآبادی','Tulip carpets and a turquoise flower pool'],
  ['Salmas','سلماس',210,-2620,12,49,-2,'cinema',-6,22,'Farahbakhsh فرحبخش','Sculptural film reels and a shaded promenade'],
  ['Golha','گلها',-2,-2418,49,7,-16,'roses',7,12,'Flowers Golha گل‌ها','Long rose beds and a fountain avenue'],
  ['Darband','دربند',2346,-13357,5,5,0,'spring',-4,12,'','Mountain spring and stacked rock basin'],
  ['Darakeh','درکه',-1466,-11766,3.2,3.2,0,'trail',4,10,'Darake Darakeh','Trail sign, rockery and drinking fountain'],
  ['Bahonar','باهنر',6354,-12308,46,29,3,'niavaran',-11,33,'Niavaran نیاوران','Cypress allée and octagonal garden pavilion'],
  ['Ekhtiarieh','اختیاریه',6022,-9641,11,11,0,'plane',-6,18,'Ekhtiyariyeh','Plane-tree court, stone seating and a low rill'],
  ['Heravi','هروی',6912,-7465,10,10,0,'shell',-5,18,'Heravy','Shell fountain with fan-shaped sprays'],
  ['Nobonyad','نوبنیاد',7166,-10000,8,6,11,'terraceGarden',5,-14,'Noboniad Now Bonyad','Tiered planting and shaded stone steps'],
  ['Resalat','رسالت',7942,-4048,15,4,10,'ribbons',0,15,'Resaalat','Blue steel ribbons beside the bridge'],
  ['Sabalan','سبلان',5333,-3405,10,14,16,'peaks',6,17,'','Three folded mountain peaks in a pocket garden'],
  ['First Tehranpars','فلکه اول تهرانپارس',11331,-2972,28,41,19,'pond',10,32,'1st Tehran Pars','Willow-green island and scalloped pond'],
  ['Second Tehranpars','فلکه دوم تهرانپارس',11685,-3912,9,4,0,'junction',0,12,'2nd Tehran Pars','Striped canopy, blue wayfinding and street lamps'],
  ['Third Tehranpars','فلکه سوم تهرانپارس',12124,-4794,28,38,19,'orchard',-2,21,'3rd Tehran Pars Sajjadieh سجادیه','Plane-tree grove and fruit sellers’ awnings'],
  ['Fourth Tehranpars','فلکه چهارم تهرانپارس',12473,-5628,4.5,4.5,4,'marker',5,14,'4th Tehran Pars Zeinoddin زین الدین','Blue tile marker and uplights'],
  ['Qods','قدس',3137,-11667,5.5,4.5,16,'taxi',-1,14,'Quds Tajrish Metro','Taxi shelter and signs facing Shahrdari'],
  ['Shahr-e Rey','شهر ری',3396,12114,7,7,0,'star',5,15,'Shahr Rey Ray شهرری','Glazed star and brass lanterns on the shrine approach'],
  ['Nazi Abad Second Bazaar','بازار دوم نازی آباد',140,6903,15,46,3,'fruit',7,20,'Naziabad Bazar Dovom بازار دوم','Produce stalls and a long tiled walk'],
  ['Khabarnegar','خبرنگار',-4583,-2064,10,10,0,'press',-5,16,'Journalist','Folded newsprint and brass pen sculpture'],
  ['Shohadaye Artesh','شهدای ارتش',7862,-11286,24,12,-30,'cedars',5,18,'Shohada-ye Artesh','Evergreen terraces with paired flagpoles'],
];

export const squares = plans.map(([en, fa, x, z, a, b, degrees, design, u, v, alias, caption]) => {
  const angle = degrees * Math.PI / 180;
  const name = en + ' Square';
  const persian = fa.startsWith('فلکه') || fa === 'سبزه میدان' ? fa : 'میدان ' + fa;
  return { name, persian, x, z, a, b, c: Math.cos(angle), s: Math.sin(angle), design, u, v,
    place: [name, persian, x, z, 'square', caption, alias], caption };
});

export function localSquare(q, x, z) {
  return [(x - q.x) * q.c + (z - q.z) * q.s, (z - q.z) * q.c - (x - q.x) * q.s];
}

export function squareAt(x, z, pad = 0) {
  return squares.find(q => {
    if (Math.abs(q.x - x) > q.a + q.b + pad || Math.abs(q.z - z) > q.a + q.b + pad) return false;
    const [u, v] = localSquare(q, x, z);
    return (u / (q.a + pad)) ** 2 + (v / (q.b + pad)) ** 2 <= 1;
  });
}

export function squareView([x, z]) {
  const q = squares.find(q => Math.hypot(x - q.x, z - q.z) < 2);
  if (!q || q.design === 'taj') return;
  if (q.design === 'azadi') return { p: [-5679, 42.6], heading: 1.398, pitch: 0.224 };
  const { u, v, c, s } = q;
  const dx = u * c - v * s, dz = u * s + v * c;
  const pitch = { domes: 0.16, horse: 0.19, column: 0.21, relief: 0.13, clock: 0.16, climber: 0.19,
    terrace: 0.045, physician: 0.2, mast: 0.25, gate: 0.18 }[q.design] ?? 0.09;
  return { p: [x + dx, z + dz], heading: Math.atan2(-dx, dz), pitch };
}

// Replace only the generic shells on the islands and Hasan Abad's corners.
// The same test is used by visual tiles and the collision-only packet reader.
const remodel = squares.filter(q => ['domes', 'relief', 'vanak', 'terrace'].includes(q.design));
export function plazaLot(points) {
  for (const q of remodel) {
    if (Math.abs(points[0][0] - q.x) > 95 || Math.abs(points[0][1] - q.z) > 95) continue;
    if (points.some(([x, z]) => Math.hypot(x - q.x, z - q.z) <
        (q.design === 'domes' ? 41 : q.a))) return true;
  }
  return false;
}

export function squareBlocked(x, z, drive) {
  const q = squareAt(x, z, 10);
  if (!q || q.design === 'azadi' || q.design === 'taj') return false;
  const [u, v] = localSquare(q, x, z);
  if (q.design === 'domes')
    return Math.min(Math.abs(u), Math.abs(v)) > 12 && Math.hypot(u, v) > 36;
  if (drive && Math.hypot(u / q.a, v / q.b) < 1) return true;
  const radius = { relief: 8.5, terrace: 22, horse: 3.5, poet: 3.8, cannon: 0,
    gate: 0, bazaarGate: 0, arches: 0, metro: 0, sevenPools: 0, market: 0,
    cafe: 0, fruit: 0, orchard: 0, twin: 0, trio: 0, procession: 0,
    industry: 2, mast: 1, column: 3.3, plane: 0.8, pines: 0 }[q.design] ?? 1.65;
  if (Math.hypot(u, v) < radius) return true;
  return q.solids?.some(([a, b, w, d]) => ((u - a) / w) ** 2 + ((v - b) / d) ** 2 <= 1) ?? false;
}
