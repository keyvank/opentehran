import { frame, world } from './venues.js';
import { at } from './route.js';
import { joinery, shelves } from './craft.js';

// Short, clear runs between side lanes. Numbers are chainages, not X.
// Leave the existing UT paving, park, median railings and all bridge ramps.
const paths = [
  [144,192,18], [200,248,17.5], [300,329,17], [400,448,-17], [500,548,17],
  [1000,1048,-17], [1100,1148,17], [1200,1248,17], [1500,1548,17],
  [1602,1650,17], [1744,1792,17], [1800,1848,17], [1900,1948,17],
  [2000,2048,17], [2100,2148,17], [2242,2290,17.5], [2338,2384,17.5],
  [2400,2448,17], [2600,2648,17], [2700,2748,17], [2800,2848,17],
  [2912,2960,17], [3016,3064,17], [3100,3140,17], [3200,3248,17],
  [3300,3348,20], [3422,3470,20], [3532,3572,19.5], [3602,3650,-17],
  [3700,3738,17.5], [3824,3872,17], [3948,3996,17], [4054,4098,16.5],
  [4140,4186,-15.5], [4204,4240,17], [4358,4398,-16], [4466,4498,17],
  [4534,4582,17], [4658,4698,17], [4726,4748,17], [4840,4868,-17],
  [4932,4980,17], [5072,5090,-19],
];
export const walks = paths.map(([m,n,side]) => {
  const [a,b]=at(m), [u,v]=at(n);
  return {
    ...frame((a+u)/2,(b+v)/2+side,u-a,v-b,Math.hypot(u-a,v-b)),
    side: Math.sign(side), lane: [a,b+side,u,v+side,.175],
  };
});

export function pavement(b,q) {
  const { slab }=joinery(b,q), {w,side}=q;
  slab('walk',0,.151,0,w,1.8,1.7);
  slab('tactile',0,.158,side*.26,w,.29,.31);
  // Thin stone strip, inspection covers and slotted drain gratings.
  slab('avenueKerb',0,.161,-side*.78,w,.21,2.1);
  for (let x=2-w/2;x<w/2-.6;x+=12.5) {
    slab('iron',x,.166,-side*.58,.64,.34);
    for (let i=0;i<6;i++) slab('steel',x-.255+i*.102,.173,-side*.58,.034,.32);
  }
}

export function streetItem(b,q) {
  const f=joinery(b,q), { box, slab, panel, sign, p }=f;
  slab('shadow',0,.181,0,q.w+.84,q.d+.9);
  if (q.type === 'bench') {
    b.bench(q.x,q.z,Math.atan2(q.s,q.c));
  } else if (q.type === 'rack') {
    // Galvanised U-racks, with an enamel blue marker on only the end loop.
    for (let i=-1;i<2;i++) {
      for (const v of [-.31,.31]) b.rod('steel',p(i*.72,.14,v),p(i*.72,.94,v),.036);
      b.rod('steel',p(i*.72,.94,-.31),p(i*.72,.94,.31),.039);
    }
    box('enamelBlue',-.72,.74,0,.068,.18,.41);
  } else if (q.type === 'planter') {
    box('brick',0,.09,0,1.86,.51,.74);
    box('ivory',0,.6,0,1.91,.068,.79);
    slab('earth',0,.672,0,1.77,.67);
    for (let i=-3;i<=3;i++) {
      const [x,z]=world(q,i*.23,0);
      b.ball('leaf',x,.8,z,.23,.19+.035*(i%2),.24,6);
      b.ball(i%2?'cherry':'lemon',x,.99,z,.077,.054,.072,5);
    }
  } else if (q.type === 'playbill') {
    for (const s of [-1,1]) box('iron',s*.61,.14,0,.086,2.37,.14);
    box('slate',0,.51,0,1.37,2,.19);
    for (let i=0;i<3;i++) {
      panel(i%2?'cherry':'teal',0,.61+i*.51,.116,1.17,.42);
      panel('ivory',-.23,.77+i*.51,.12,.58,.049);
      panel('stoneRose',.34,.66+i*.51,.123,.27,.31);
    }
    sign(0,2.16,.11,1.22,.28,'نمایش','THEATRE','theater');
    box('goldLight',0,2.49,.08,1.28,.046,.16);
  } else {
    box('earth',0,.15,0,2.9,.86,.89);
    box('umber',0,1,-.28,2.94,1.06,.14);
    shelves(f,0,1,-.14,2.86,2);
    sign(0,1.79,-.19,2.84,.4,'بازار کتاب انقلاب','ENGHELAB BOOK MARKET');
    for (let j=-3;j<=3;j++) for (let i=0;i<3+(j&1);i++) {
      box(['slate','ivory','teal','cherry'][i],j*.37,1.016+i*.048,.24,.31,.045,.36);
    }
  }
}

// Original exterior treatments on the packet shell: two appliance bays
// across the angle of station 2, and the mosque overlooking the west court.
export const landmarks = [
  frame(4101.5,-247.5,17,-25,19),
  frame(4272,-276.5,20,-7,18),
];
export function landmark(b,q) {
  const { box, panel, sign, p }=joinery(b,q);
  if (q === landmarks[0]) {
    panel('brick',0,0,.11,19,5.92);
    for (const x of [-4.3,4.3]) {
      panel('cherry',x,.16,.17,7.88,4.43);
      for (let j=0;j<14;j++) panel('red',x,.23+j*.305,.185,7.63,.268);
      for (let i=-3;i<4;i++) panel('glass',x+i,2.67,.2,.86,.57);
      panel('white',x,1.42,.206,7.58,.15);
      box('iron',x,4.66,.35,8.06,.17,.63);
      box('goldLight',x,4.59,.48,5.8,.048,.22);
    }
    sign(0,4.96,.21,12,.87,'ایستگاه آتش‌نشانی شماره ۲','FIRE STATION No. 2','food');
  } else {
    panel('porcelain',0,.03,.096,18,18.75,2.1);
    panel('faience',0,.1,.152,10.8,12.7,1.7);
    panel('slate',0,.15,.216,7,6.52);
    for (const side of [-1,1]) {
      for (let i=0;i<10;i++) {
        const x=i*.35, a=6.67+4.18*(1-(x/3.5)**1.62);
        const t=x+.35, h=6.67+4.18*(1-(t/3.5)**1.62);
        b.quad('slate',p(side*x,6.61,.216),p(side*t,6.61,.216),p(side*t,h,.216),p(side*x,a,.216));
        b.rod('ivory',p(side*x,a,.29),p(side*t,h,.29),.105,.105,6);
      }
      box('ivory',3.5*side,.02,.22,.21,6.7,.25);
      panel('umber',1.45*side,.16,.26,2.87,4.58);
      for (let i=0;i<5;i++) panel('bronze',side*(.35+i*.55),.26,.29,.065,4.34);
      box('teal',side*5.2,.03,.25,.58,13.13,.37);
      for (let i=0;i<3;i++) {
        panel('cobalt',side*7.1,1.21+i*4.33,.16,2.53,3.54);
        for (let j=-2;j<3;j++) panel('ivory',side*7.1+j*.41,1.21+i*4.33,.18,.055,3.54);
      }
    }
    sign(0,11.27,.31,8.1,1.14,'مسجد امام حسین (ع)','IMAM HOSSEIN MOSQUE');
    box('teal',0,13,.4,11.1,.38,1.04);
    for (let j=0;j<18;j++) box('ivory',j*.59-5,13.4,.31,.28,.47,.47);
  }
}
