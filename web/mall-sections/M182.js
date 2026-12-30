export const section = {
  title: 'Ghaem · Red channel letters over the sliding street doors',
  fa: 'بازار قائم · حروف قرمز سردر و درهای کشویی ورودی',
  photos: [
    // Balad, پاساژ قائم, poi_photo-280024
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-420dcdff64c84c6f95e49699fa1eb90b.png',
  ],
  observed: 'Raised بازار قائم lettering on eleven silver ribs, staggered depth at the soffit, three square lights, a clear transom, sensor and two stickered leaves. Chrome rails and a dark jewellery window show through the glass.',
  estimated: 'Scaled from the door stiles. The crop cuts off both jambs; brick returns continue the visible upper brickwork. Reflections obscure the depth of the window, steps and rear gallery.',
  camera: [0.68, 1.65, 5.85], target: [0, 2.43, 0.26],
};

// Hand-plotted strokes in the enlarged fascia detail. The two enclosed counters
// run in reverse; slice each face between successive vertices to preserve them.
function letters(b) {
  function channel(dx, dy, ...paths) {
    const point = (u, v, z) => {
      const x = u + dx - 792;
      return [x * .00205, 3.21 + (716 - v - dy - .035 * x) * .00221, z];
    };
    const edges = [], levels = new Set();
    for (const path of paths) {
      const rim = (i, z) => {
        const n = path.length, x = path[i], y = path[i+1];
        const u = path[(i+2)%n] - path[(i+n-2)%n], v = path[(i+3)%n] - path[(i+n-1)%n];
        const r = z === .892 ? 0 : 2.5 / Math.hypot(u,v);
        return point(x + v*r, y - u*r, z);
      };
      for (let i = 0; i < path.length; i += 2) {
        const j = (i+2) % path.length, x = path[i], y = path[i+1], u = path[j], v = path[j+1];
        b.quad('metal:#c3212c', rim(i,.785), rim(j,.785), rim(j,.886), rim(i,.886));
        b.quad('#ff8273', rim(i,.886), rim(j,.886), rim(j,.892), rim(i,.892));
        levels.add(y);
        if (v !== y) edges.push({lo: Math.min(y,v), hi: Math.max(y,v), x: h => x+(u-x)*(h-y)/(v-y)});
      }
    }
    const cuts = [...levels].sort((a,b) => a-b);
    for (let i = 1; i < cuts.length; i++) {
      const y = cuts[i-1], v = cuts[i], h = (y+v)/2;
      const row = edges.filter(e => h>e.lo && h<e.hi).sort((a,b) => a.x(h)-b.x(h));
      for (let k = 0; k < row.length; k += 2) {
        const l = row[k].x, r = row[k+1].x;
        const face = (key,z) => b.quad(key, point(l(y),y,z), point(l(v),v,z), point(r(v),v,z), point(r(y),y,z));
        face('#ff484e',.892);
        face('#751927',.785);
      }
    }
  }
  channel(0,0,[1277,135,1322,98,1328,99,1346,264,1352,281,1365,288,1454,290,1471,288,1481,280,1480,269,
    1470,256,1434,230,1462,176,1471,172,1482,181,1500,209,1516,248,1522,282,1518,316,1506,345,1494,360,
    1477,371,1451,377,1417,380,1376,379,1352,376,1329,368,1311,356,1301,339,1295,312]);
  const dot = [0,-30,35,0,0,31,-35,0];
  channel(1469,448,dot);
  channel(1186,167,dot);
  const re = [862,309,892,252,900,247,908,253,927,282,941,319,949,357,951,393,948,436,940,466,929,482,
    913,493,895,499,862,501,810,498,789,493,788,483,802,475,845,443,900,398,912,384,915,368,909,351,891,332];
  channel(290,-6,re);
  channel(0,0,[993,159,1060,96,1070,97,1076,177,1077,256,1073,317,1063,375,1055,389,1043,392,1032,386,
    1023,367,1011,318,1002,262]);
  channel(0,0,re);
  channel(0,0,[473,163,517,127,525,128,529,144,527,293,532,305,543,310,667,308,685,305,690,299,685,292,
    673,289,638,289,622,283,614,273,612,256,618,206,626,180,638,164,653,156,673,154,692,160,707,174,
    720,198,728,230,732,274,730,309,722,337,709,356,685,373,657,385,615,395,560,399,523,397,501,391,
    487,380,477,363,472,341,471,307],[640,213,641,226,653,232,699,238,702,234,694,223,677,211,661,205,648,205]);
  channel(0,0,[610,101,643,73,669,90,694,71,727,98,694,127,669,109,644,129]);
  channel(0,0,[61,527,71,401,80,338,89,305,103,283,122,270,144,264,160,264,175,270,184,253,193,256,
    211,281,232,301,254,315,280,324,315,326,352,323,368,319,376,310,374,300,363,286,340,265,374,208,
    382,205,391,211,406,240,417,276,420,311,414,341,402,365,385,383,365,397,342,407,317,412,295,411,
    276,406,276,426,269,442,254,452,237,457,219,456,201,449,183,432,169,409,158,379,152,357,145,350,
    132,350,121,356,114,373,104,503,72,528],[175,341,176,355,183,373,197,387,212,393,226,390,235,381,
    236,369,228,357,212,346,193,335,181,334]);
  channel(0,0,[316,184,344,163,333,155,330,141,336,128,349,115,366,107,382,105,391,110,395,120,367,126,
    354,132,355,140,365,144,399,134,406,150,382,159,347,176,322,193]);
}

export function draw(b) {
  const steel = 'metal:#c2c5c6', chrome = 'metal:#e4e6e3', joint = '#363438', glass = 'glass:#758892';
  const pane = (x,y,z,w,h) => b.quad(glass,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  // Pale narrow paving laid towards the threshold; dark break under the stone nosing.
  b.box('concrete:#827b74',0,-.17,2.75,8.58,.116,5.5);
  for (let i = 0; i < 66; i++) for (let j = 0; j < 11; j++) {
    const z = .37 + j*.44 - (i%2)*.22;
    b.floor(['stone:#c8bfb6','stone:#d4cbc5','stone:#c0b9b6','stone:#d8d2cc'][(i*3+j*j+i*j)%4],
      (i-32.5)*.13,z,.126,.435,-.052);
  }
  b.box(joint,0,-.095,.06,4.3,.069,.62);
  for (let i = -3; i <= 3; i++) b.box('stone:#b9afb0',i*.61,-.034,.06,.607,.034,.657+.012*Math.sin(5*i));
  for (const s of [-1,1]) {
    b.box('brick:#ddc8a9',s*3.23,-.055,-.01,2.12,6.1,1.08);
    b.box('stone:#a79986',s*3.22,-.052,.08,2.14,.36,1.11);
    for (let j = 0; j < 80; j++)
      b.box(j%3 ? 'stone:#e2cfae':'stone:#d7c19f',s*2.236,.31+j*.071,.49,.204,.066,.235);
    b.box(steel,s*2.111,0,-.06,.062,3.22,.22);
  }
  // Soldier course and a strip of the upper bronze-tinted window.
  b.box('stone:#9a8b75',0,4.86,-.02,4.4,1.18,1.05);
  for (let i = -55; i <= 55; i++) b.box('stone:#e3d3be',i*.039,4.91,.558,.036,.16,.17);
  for (const y of [4.87,5.07]) b.box('metal:#766f58',0,y,.613,4.38,.04,.17);
  b.box('#906e67',0,5.11,.515,4.34,.93,.018);
  pane(0,5.11,.56,4.34,.93);
  for (let i = -4; i <= 4; i++) b.box('#e2d9c8',i*.535,5.11,.564,.052,.93,.079);
  b.box('#ded5c5',0,5.41,.57,4.33,.034,.08);
  // Folded metal trays, open horizontal reveals and a return divided on the same joints.
  b.box('metal:#504d52',0,3.22,.264,4.308,1.65,.892);
  for (let i = -2; i <= 2; i++) {
    const x = Math.abs(i) === 2 ? Math.sign(i)*1.83 : i, w = Math.abs(i) === 2 ? .652 : .993;
    b.box('metal:#949393',x,3.19,.297,w,.03,.972);
    for (let j = 0; j < 11; j++) {
      const y = 3.22 + j*.15;
      b.box('metal:#a7a5a7',x,y,.747,w,.098,.082);
      b.box('metal:#d1cecd',x,y+.091,.788,w,.007,.006);
    }
    if (Math.abs(i) < 2) {
      b.box(joint,x,3.174,.346,.196,.016,.196);
      b.box(steel,x,3.17,.346,.184,.01,.184);
      b.floor('glow:#ffebcb',x,.346,.151,.151,3.168);
    }
  }
  letters(b);
  // Fixed sidelights behind the sliding pair; brush seal, sensor and safety stickers.
  pane(0,2.4,-.038,4.18,.79);
  b.box('metal:#585454',0,3.151,-.035,4.22,.04,.084);
  b.box(joint,0,2.205,-.012,4.2,.2,.17);
  b.box('metal:#dbdcdd',0,2.23,.035,4.23,.17,.148);
  b.box(steel,0,2.395,.015,4.23,.012,.2);
  b.ball('metal:#5a6162',0,2.337,.121,.055,.033,.039,12);
  b.ball('#19222a',0,2.33,.147,.036,.024,.021);
  b.ball('glow:#82c3bf',.023,2.336,.164,.004);
  for (const s of [-1,1]) {
    const x = .486*s;
    pane(1.515*s,.115,-.058,1.157,2.094);
    pane(x,.114,.047,.92,2.08);
    b.box(steel,1.52*s,.002,-.057,1.14,.114,.083);
    b.box(steel,x,.006,.048,.96,.11,.08);
    b.box(steel,x,2.172,.048,.96,.049,.08);
    for (const u of [.035,.937]) b.box(steel,u*s,.116,.048,.058,2.056,.08);
    b.box(joint,s*.003,.01,.041,.006,2.18,.055);
    b.box('#f5f2e9',x,1.642,.054,.127,.127,.003);
    const ring = (i,r) => [x+r*Math.cos(i*Math.PI/12),1.717+r*Math.sin(i*Math.PI/12),.057];
    for (let i=0; i<24; i++) b.quad('#953744',ring(i,.044),ring(i+1,.044),ring(i+1,.04),ring(i,.04));
    b.ball(joint,x,1.734,.058,.011,.011,.002,6);
    for (const k of [-1,1]) b.rod(joint,[x+k*.025,1.707,.059],[x,1.718,.059],.005,.009,5);
  }
  vestibule(b,chrome,pane);
}

function vestibule(b, chrome, pane) {
  b.box('plaster:#625f59',0,-1.7,-5.45,4.4,5.16,.16);
  b.box('plaster:#ddd8ce',0,3.2,-2.8,4.43,.23,5.5);
  for (const s of [-1,1]) {
    b.box('plaster:#bab1a6',s*2.19,-1.7,-2.75,.15,4.89,5.33);
    for (let i = 1; i <= 4; i++) b.disc('glow:#fff7e2',s*.81,-i*1.12,3.192,.057,.057,.01);
  }
  b.box('stone:#e0d9c7',0,-.17,-.55,4.3,.17,1.12);
  for (const x of [-1.22,1.62]) b.box('tile:#b6aaa0',x,-.2,-3.25,x<0?1.86:1.04,.2,4.3);
  for (let i = 0; i < 10; i++) b.box('stone:#a6a097',.405,-.165*(i+2),-1.25-i*.29,1.39,.165,.29);
  b.box('#443e38',.405,-1.7,-4.7,1.39,.05,1.45);
  function rail(x,z,u,v,y,n) {
    for (let i=0; i<=n; i++) {
      const a = x+(u-x)*i/n, c = z+(v-z)*i/n;
      b.rod(chrome,[a,y,c],[a,y+.916,c],.018);
      b.disc(chrome,a,c,y,.042,.042,.036,10);
    }
    for (const h of [.21,.395,.58,.915]) b.rod(chrome,[x,y+h,z],[u,y+h,v],h>.9?.03:.011);
  }
  for (const x of [-.32,1.13]) {
    rail(x,-1.16,x,-3.94,0,3);
    rail(x,-1.16,x<0?-1.35:2.08,-1.16,0,1);
  }
  b.box('stone:#c4bcb0',.41,1.37,-4.72,3.45,.247,1.4);
  b.box('stone:#8c857b',-.535,-1.65,-4.65,.23,3.02,1.27);
  b.box('metal:#736d66',.41,1.592,-4.02,3.45,.035,.038);
  rail(-1.26,-4.08,2.06,-4.08,1.617,4);
  // The left display turns the corner: cream lining, white pads, dark necklace forms.
  b.box('wood:#31221f',-2.05,0,-1.49,.18,2.68,2.54);
  b.box('plaster:#e1cfa6',-1.955,.73,-1.49,.022,1.25,2.42);
  for (const y of [.65,1.96]) b.box('wood:#352825',-1.84,y,-1.49,.43,.11,2.54);
  for (const y of [1.12,1.41,1.7]) b.box('wood:#997960',-1.941,y,-1.84,.022,.057,1.74);
  for (const z of [-.26,-1.5,-2.72]) b.box('wood:#352825',-1.65,.76,z,.043,1.2,.05);
  b.quad('glass:#819593',[-1.65,.76,-.26],[-1.65,.76,-2.72],[-1.65,1.96,-2.72],[-1.65,1.96,-.26]);
  b.floor('glow:#f6e8d1',-1.82,-1.49,.084,2.32,1.955);
  for (let i=0; i<10; i++) b.box('#efe9dc',-1.795,.76,-.435-.232*i,.19,.09+(i%3)*.06,.169);
  b.box('wood:#382823',-1.226,0,-3.48,1.76,2.68,.64);
  b.box('plaster:#e1cfa6',-1.226,.72,-3.15,1.6,1.25,.04);
  for (const y of [.65,1.96]) b.box('wood:#352825',-1.226,y,-2.95,1.76,.11,.52);
  b.floor('glow:#ffeac4',-1.22,-2.95,1.51,.1,1.954);
  pane(-1.226,.76,-2.72,1.62,1.2);
  for (let i=0; i<5; i++) {
    const x = -1.84+i*.303, h = .95+(i%3)*.039;
    b.box('#f4e3ce',x,.76,-2.805,.188,.064,.11);
    b.lathe('fabric:#302931',x,-2.974,.76,[[.09,0],[.055,.061],[.119,h-.81],[.062,h-.75],[.061,h-.692]],12,.65);
    for (const s of [-1,1]) b.rod('metal:#ffce72',[x+s*.083,h-.016,-2.92],[x,h-.109,-2.902],.005);
  }
}
