// Relative weights: travertine, weathered brick, warm stone, grey render.
// The numbers are art direction, not surveyed façade materials.
const palette = {
  1: [54, 9, 24, 13],   // Shemiran, Niavaran
  2: [38, 17, 26, 19],  // Marzdaran, Sattar Khan
  3: [44, 11, 23, 22],  // Gholhak, Darus
  4: [31, 19, 32, 18],  // Lavizan, Pasdaran
  5: [41, 12, 26, 21],  // Punak, Jannat Abad
  6: [29, 21, 28, 22],  // Yousef Abad, Fatemi
  7: [22, 30, 30, 18],  // Abbas Abad, Nezam Abad
  8: [26, 24, 37, 13],  // Narmak
  9: [18, 30, 23, 29],  // Ostad Moein, South Mehrabad
  A: [19, 37, 32, 12],  // 10 Salsabil
  B: [17, 43, 26, 14],  // 11 Monirieh, Gomrok
  C: [11, 54, 26, 9],   // 12 Old Tehran
  D: [25, 30, 30, 15],  // 13 Tehran No, Piruzi
  E: [20, 32, 35, 13],  // 14 Dulab, Ahang
  F: [15, 39, 26, 20],  // 15 Shush, Afsarieh
  G: [18, 34, 24, 24],  // 16 Javadieh, Khazaneh
  H: [13, 42, 31, 14],  // 17 Yaft Abad
  I: [14, 28, 20, 38],  // 18 Shad Abad
  J: [19, 26, 28, 27],  // 19 Khani Abad
  K: [15, 39, 28, 18],  // 20 Rey
  L: [17, 19, 20, 44],  // 21 Karaj road
  M: [33, 9, 18, 40],   // 22 Chitgar lakeside
  a: [29, 34, 27, 10],  // old foothill settlements: Darband, Kan
  b: [9, 65, 20, 6],    // Bazaar, Pamenar, historic Rey
  c: [31, 18, 30, 21],  // planned residential grids: Tehransar, Tehranpars
  d: [19, 11, 15, 55],  // slab estates: Ekbatan, Apadana
  e: [24, 33, 29, 14],  // campus and older commercial streets: Enghelab, Tarasht
  f: [35, 9, 15, 41],   // Vanak, Mirdamad offices
  g: [48, 9, 25, 18],   // Saadat Abad, Shahrak-e Ghods
  h: [12, 18, 15, 55],  // airport and factory belts
  '.': [20, 28, 26, 26], // wider extract
};

// 1 km samples of assets/districts.json, X -28..18, Z -14..14 km.
// Lowercase samples are neighbourhood accents from data/districts.json.
const districts = [
  '..................................1............',
  '..............................1aaa111..........',
  '..........................a11111111111111......',
  '...........................a111a111111111......',
  '.....................55a2gg2331113341111.......',
  '................555.a552g2223f3333344441.......',
  '................55555552gg2gf3333344444444.....',
  '.......MMMMM.MMM5a55555222g33f3f344444444444...',
  '....MMMMMMMMMMMMM55555222223333f3444444444444..',
  'LMMMMMMMMMMMMMMM555555222226666334444444cc44c44',
  '...LLLLhdMMMMMMMM555552222266677778884444444444',
  '....LLLLLhMMMMMMMM5555522226666777888888844444.',
  '.....LhhLLLLLMMMMMM5555222266667778888DDDDDDDD.',
  '.......LLLLLLLLLLLLd5d5e22e6ee67777DDDD........',
  '..........LLLLLcLLL55552AAAeeBCCCDDDDD.........',
  '............LLccLL99h9999AABBBeeCDDEEE.........',
  '.............ILLLL999999AAABBCbbCEEEEEE........',
  '.............IIIIIII9999AAABBbbCCEEEEEE........',
  '..............IIIIIIIIhHHHHBBCCCCEEEEEE........',
  '................IIIhIIIIHHHGGGGFFFFFFFE........',
  '..................IIIIIIHHJJcGGGFFFFFE.........',
  '....................IIIIIJJJGGGGFFFFFFF........',
  '.....................IIJJJJJGGGGKFFFFF.........',
  '......................JJJJJJJGKKKcKFFF.........',
  '.......................JJ....KKKKK...F.........',
  '..............................KKK..............',
  '..............................KbKK.............',
  '..............................KbKK.............',
  '..............................K...K............',
];

// Modified Copernicus Sentinel data 2026, from assets/roof-tones.bin.
// 1 km neighbourhood means, X -30..30, Z -23..23 km. One base-36 digit
// packs five brightness and seven warmth bins. See district-style.md.
const tones = [
  '.....2..2.........3..................322433..6333............',
  '...................6.....................23...444654.........',
  '.............13....6.....................12......66..........',
  '...............4a.......ta...............54..........6.......',
  '5..............445.....6..........................5..g.......',
  '..64.......5...44d..6.h....................d......5.44.625...',
  '...536...........6..6.............................56b..436...',
  '...4g...........................3..2........52.........4...53',
  '...5..............5.........5...3..3.........3.......54....62',
  '.........63......j3.........4...3a221.1...66..6.2444444564.54',
  '........6.h...4b6ia.........2c3323332a9aa58...6344344545...64',
  '........45.6...454......4...33a32a3333aahm3....cb2454666..d45',
  '..d......6............qo5a9a5223334333a39ga.k.6.dd..........6',
  '..r....654.......6..d5obomnga21333abaaa333a3d..........4.....',
  '..................4.23ohn9hhga93a344ba9224hh.c..........5....',
  '....k.........6.hk9gnooonhhhhagaabbaaah33.3..cj....c6...5....',
  'idr..d...jrqhhhhtv9nnooohaib3hahaabbba3.3g2abghbp........d...',
  'ti..upikppphbhnttuunoooogga3aaahahabbihiiiihihgnuppr..v..b.th',
  'shighguconug93btunnn9hoogg.4g9aaa3biiiiiijiiio3hnoqkd....nhgo',
  'finm9muggiad.hcghtnntnnohhoaoaibaibbcbcciiihhhagotgi.ro..nt..',
  'wpssssgnghmni.a36c9annuuhohhhaibbbacccjjiihhgfggaga......4...',
  'wwssstgn79nfngf9ghtngnnnhhohhhibijccjjjjb666.666a4.o.........',
  '.osssst99f80agffgnmmn3929hhohhhabijcjiip4qrk...d..6p.........',
  'vwvontfnogg8gegfttt8hh2n8hioihhaaijjiqph43.d...d..kcdk.......',
  'tvtstmg3.as4agfntttm...mfijqjihihijjjjjhhhk....66y.d6q...d...',
  'ls..tuhoms23ng5mnognnggnobcjiipiiijjjqpaih....6.66.kkj....d..',
  '72m.shc.fismhpuhhhthao9opiiiiiipupjjihhainot....66dd.........',
  's.hjsst.fnsshbofhttpnogpihpiiiiioijji9pibhioorr.6i..j.......6',
  'ssffmg33ahtn4jg3hitunvooiiipbjbahpqpoppphi.wor.......d.......',
  '8esbnttfvhuhlt2..4bbouonpppoaiaaibbpiiqiid.djq...............',
  'ss1apmsfh9phosjaana3gnoououtppiipnbi3bqqq....................',
  'ml2sr4ms34.9hsnhngbipngpuntuppohu3ai43pptqd..................',
  '28a384gass.umnab39ijnnaaoonnghpanhiiojqik....................',
  's2s1m9sass..ngbhiatwtttbng4nst9noppo.4jjj.i..................',
  'tssshbn2ss3atahpvustattnntskk.hopppp....c....................',
  'anhponhotka..3accbcmttuh.di4hbg4hpqikkk..bj..................',
  '3iossh344...wttt5ditsinnqchk5hbhiphnnbvdkxaok.k......dk......',
  '3ssntthssskk9shstsouoitjhd44um4ah4aanbo5444ckj.jv.p......wtu.',
  'anntigjssssmtvssssituhunx..jkbgahgibts46iv.dbrkk.............',
  '4a4bnttssssinpsssmob.k.5jcuad5hh9b5ynh44uuchohdkdt........kr.',
  '43bthsssutssunssssuju524pnonmhmoibsa5ms3mtdvovjjvpc.s.....xjo',
  '3ciupussunsssssstmctbta2aw9g.sssh4amnthf3a3huqjpypkpu........',
  'sahautmosssshtsuvsth4g333ttomnssh344s434aaodabtq.qucss.......',
  'sgc3hunosssstustssociam244stdjpia2334333nn53c4b4rvvktsvcsss..',
  '94n3shvtsssssussnmdhnnh33asovntsic3365.2ss3.4g56.uurkrrwtss..',
  'ptorksvhossssstopopltononnhniqjjnhbn3s9.5gsc.546.xvrrpppuv..v',
  'ssstttssnhtsustteb.ruquoosnnippd5537.h5.5nh3.g..nrxiivjoupkd.',
];

// Decode once (~67 KiB). Roof colour is a weak prior, not a wall swatch.
const field = tones.map((row, j) => {
  const data = new Float32Array(6 * row.length);
  for (let i = 0; i < row.length; i++) {
    const [cream, brick, stone, grey] = palette[districts[j - 9]?.[i - 2] ?? '.'];
    const bin = row[i] === '.' ? 17 : parseInt(row[i], 36);
    const light = (Math.floor(bin / 7) - 2) / 2;
    const warm = (bin % 7 - 3) / 3;
    const k = i * 6;
    data[k] = cream * (1 + 0.14 * light);
    data[k + 1] = brick * (1 + 0.26 * warm - 0.1 * light);
    data[k + 2] = stone * (1 + 0.13 * warm);
    data[k + 3] = grey * (1 - 0.25 * warm);
    data[k + 4] = light;
    data[k + 5] = warm;
  }
  return data;
});

function blend(a, b, c, d, u, v) {
  return (a + u * (b - a)) * (1 - v) + (c + u * (d - c)) * v;
}

function sample(top, bottom, k, u, v) {
  return blend(top[k], top[k + 6], bottom[k], bottom[k + 6], u, v);
}

// Mix both coordinates: scenery's linear seed repeats along parallel streets.
function hash(x, z, seed) {
  let h = (Math.imul(x, 0x9e3779b1) + Math.imul(z, 0x85ebca77)) ^ seed ^ 0x51ed270b;
  h = Math.imul(h ^ (h >>> 16), 0x7feb352d);
  h = Math.imul(h ^ (h >>> 15), 0x846ca68b);
  return (h ^ (h >>> 16)) >>> 0;
}

// World metres (+X east, +Z south). Call once per footprint, not per face.
export function districtStyle(x, z, height, seed) {
  const east = Math.max(0, Math.min(60, x / 1000 + 30));
  const south = Math.max(0, Math.min(46, z / 1000 + 23));
  const i = Math.min(59, Math.floor(east)), j = Math.min(45, Math.floor(south));
  const top = field[j], bottom = field[j + 1], k = i * 6;
  const u = east - i, v = south - j;

  // Two continuous block-scale variations, independent of streamed tile edges.
  const bx = (x + 0.14 * z) / 210, bz = (z - 0.14 * x) / 165;
  const ix = Math.floor(bx), iz = Math.floor(bz), dx = bx - ix, dz = bz - iz;
  const a = hash(ix, iz, 0), b = hash(ix + 1, iz, 0);
  const c = hash(ix, iz + 1, 0), d = hash(ix + 1, iz + 1, 0);
  const age = blend(a >>> 16, b >>> 16, c >>> 16, d >>> 16, dx, dz) / 32767.5 - 1;
  const sand = blend(a & 65535, b & 65535, c & 65535, d & 65535, dx, dz) / 32767.5 - 1;

  // WSF3D is a neighbourhood mean. Tilt the odds; keep infill and older
  // neighbours possible even where a whole street has the same height byte.
  const rise = Math.max(-0.5, Math.min(1, (height - 11) / 16));
  const renewal = 0.53 * rise - 0.39 * age;
  const cream = sample(top, bottom, k, u, v) * (1 + 0.72 * renewal);
  const brick = sample(top, bottom, k + 1, u, v) * (1 - renewal);
  const stone = sample(top, bottom, k + 2, u, v) * (1 - 0.13 * rise + 0.29 * sand);
  const grey = sample(top, bottom, k + 3, u, v) * (1 + 0.8 * rise - 0.34 * sand);
  const lot = hash(Math.round(x * 4), Math.round(z * 4), seed);
  const pick = (lot & 65535) / 65536 * (cream + brick + stone + grey);
  const style = pick < cream ? 0 : pick < cream + brick ? 1 : pick < cream + brick + stone ? 2 : 3;

  // Remaining bytes vary value and temperature independently of the draw.
  // Linear multipliers around unity; the warm stone is already quite ochre.
  const light = sample(top, bottom, k + 4, u, v);
  const warm = sample(top, bottom, k + 5, u, v);
  const value = 1 + 0.035 * light - 0.025 * age + 0.012 * rise +
    0.09 * (((lot >>> 16) & 255) / 127.5 - 1);
  const heat = 0.022 * warm + 0.012 * sand + 0.027 * ((lot >>> 24) / 127.5 - 1) +
    (style === 1 ? 0.03 : style === 2 ? -0.015 : 0);
  return { style, tint: [value + 0.75 * heat, value, value - heat] };
}
