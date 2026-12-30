import { walks } from './street.js';

// 4.5–5 km. Street-facing edges from the local OSM scene.pack; the appliance
// house is the 6 m shell at the Fire Station 2 pin in search.gz. Dimensions of
// fittings, colours and paving are estimates. Reference for the stone reveals,
// transoms and exposed A/C: Ninara, Enghelab Square, Tehran (Commons 42453575204,
// also cropped in assets/azadi/office.webp), further west on the avenue.

// Work along each surveyed edge; depth is measured to the face of the trim.
function wall(b, x, z, endX, endZ) {
  const w = Math.hypot(endX-x, endZ-z), c = (endX-x)/w, s = (endZ-z)/w;
  const p = (u,y,v) => [x+c*u-s*v,y,z+s*u+c*v];
  function trim(key,u,y,v,width,h,d = 0) {
    const l = u-width/2, r = u+width/2;
    const front = [p(l,y,v),p(r,y,v),p(r,y+h,v),p(l,y+h,v)];
    b.quad(key,...front);
    if (!d) return;
    const back = [p(l,y,v-d),p(r,y,v-d),p(r,y+h,v-d),p(l,y+h,v-d)];
    for (let i=0;i<4;i++) {
      const j = (i+1)%4;
      b.quad(key,front[j],front[i],back[i],back[j]);
    }
  }
  return { b, w, p, trim };
}

// A pair of hooded, faceted lenses on each outer pier. Keep both the door
// glazing and the bilingual fascia clear in the oblique view from the west.
function lamps({b,p,trim}, u) {
  trim('iron',u,3.54,.32,.49,1.08,.22);
  for (const [y,key] of [[3.81,'orange'],[4.32,'red']]) {
    const ring = (i,r,d) => p(u+r*Math.cos(i*Math.PI/4),y+r*Math.sin(i*Math.PI/4),d);
    for (let i=0;i<8;i++) {
      b.quad('steel',ring(i,.196,.326),ring(i+1,.196,.326),ring(i+1,.16,.39),ring(i,.16,.39));
      b.quad(key,ring(i,.16,.39),ring(i+1,.16,.39),ring(i+1,.097,.45),ring(i,.097,.45));
      if (i%2 === 0)
        b.quad(key,p(u,y,.47),ring(i,.097,.45),ring(i+1,.097,.45),ring(i+2,.097,.45));
    }
    trim('goldLight',u-.047,y+.047,.469,.056,.026);
    trim('metal',u,y+.194,.535,.44,.037,.22);
  }
}

function engineHouse(b) {
  // The full diagonal is longer than street.js's 19 m twin-bay treatment.
  const f = wall(b,4093,-235,4110,-260), { p, trim } = f, mid = f.w/2;
  trim('stoneRose',mid,5.864,.24,19,.081,.235);
  trim('cherry',mid,5.945,.29,19,.048,.282);
  trim('steel',mid,3.54,.27,.25,1.27,.17);
  for (const side of [-1,1]) {
    const x = mid+side*4.3, vent = mid+side*7.32;
    lamps(f,mid+side*8.83);
    // Recessed exhaust grilles with downturned blades beside the fascia.
    trim('slate',vent,4.986,.174,1.88,.75,.072);
    for (let i=0;i<6;i++) {
      const y = 5.025+i*.117;
      b.quad('steel',p(vent-.88,y,.294),p(vent+.88,y,.294),
        p(vent+.88,y+.084,.18),p(vent-.88,y+.084,.18));
    }
    trim('metal',vent,4.98,.305,.049,.76,.14);
    // Folded drip edge on the existing shutter box, braced from the jambs.
    trim('red',x,4.64,.681,8.12,.061,.048);
    trim('steel',x,4.64,.691,8.12,.019);
    for (const hand of [-1,1]) {
      const rail = x+hand*3.92;
      trim('metal',rail,3.54,.258,.115,1.12,.1);
      b.rod('steel',p(rail,4.29,.243),p(rail,4.646,.64),.034,.034,5);
      for (let i=0;i<3;i++) trim('steel',rail,3.67+i*.27,.273,.058,.056);
      for (let i=0;i<3;i++) {
        const u = x+hand*(.84+i*1.35);
        trim('cherry',u,3.53,.218,.048,.9,.04);
        for (const y of [3.854,4.159]) trim('steel',u,y,.236,.103,.071,.025);
      }
    }
  }
}

// Split condenser on short angle irons: bent feed, radial fan behind a
// grille, and a smaller bank of vents over the compressor.
function condenser({ b, p, trim },u,y) {
  for (const s of [-1,1]) trim('iron',u+s*.36,y-.071,.52,.057,.071,.5);
  trim('ivory',u,y,.48,1.08,.68,.39);
  trim('metal',u-.173,y+.045,.489,.59,.59);
  for (let i=0;i<6;i++) {
    const point = (r,a) => p(u-.173+r*Math.cos(a),y+.34+r*Math.sin(a),.499);
    const a = i*Math.PI/3;
    b.quad('steel',point(.071,a),point(.25,a+.21),point(.241,a+.84),point(.071,a+.45));
    trim('iron',u-.173,y+.105+i*.091,.51,.575,.019);
    trim('metal',u+.318,y+.185+i*.065,.492,.26,.026);
  }
  trim('ivory',u-.173,y+.276,.52,.124,.128);
  const pipe = [p(u+.51,y+.18,.245),p(u+.69,y+.18,.245),p(u+.78,y+.26,.235),
    p(u+.78,y+.51,.225),p(u+.78,y+.61,.018)];
  for (let i=1;i<pipe.length;i++) b.rod('metal',pipe[i-1],pipe[i],.027,.027,5);
}

// Measured wall ends, first bay, count, condenser bay or sunshade, finish.
// The three south-facing runs with shades get sloping aluminium blades.
// Match the 3.45 m division in street-houses; skip balconies and service bays.
const rows = [
  [3722,-189,3713,-189,0,3,1,'bronze'], // opposite Mehraban
  [3749,-236,3763,-230,0,4,null,'teal'],
  [3781,-189,3763,-189,1,3,3,'earth'],
  [3807,-229,3818,-227,0,3,null,'bronze'],
  [3854,-183,3846,-187,0,3,0,'teal'],
  [3903,-229,3931,-230,1,5,null,'earth'],
  [3978,-198,3965,-198,0,4,2,'bronze'],
  [4026,-198,3990,-198,3,4,5,'teal'], // above the homeware display
  [4058,-198,4041,-198,1,4,2,'slate'],
  [4129,-198,4096,-190,2,4,3,'bronze'],
  [4165,-193,4137,-194,1,5,4,'earth'],
  [4199,-198,4179,-198,1,4,2,'teal'],
];

function transoms(b,[x,z,a,t,start,n,unit,key]) {
  const f = wall(b,x,z,a,t), { w, p, trim } = f;
  const bay = w/Math.round(w/3.45);
  for (let i=start;i<start+n;i++) {
    const u = (i+.5)*bay, span = bay*.74;
    trim(key==='teal'?'ivory':'stoneRose',u,4.07,.104,span+.24,1.96,.098);
    trim('slate',u,4.19,.124,span,1.7);
    trim(key,u,4.17,.179,.065,1.74,.061);
    trim('steel',u,5.42,.192,span,.058,.068);
    trim('ivory',u,4.01,.324,span+.34,.116,.314);
    for (const side of [-1,1]) {
      const c = u+side*span*.25;
      trim('metal',c,4.23,.143,span*.5-.108,1.14);
      trim(i%3?'teal':'bronze',c,5.5,.143,span*.5-.108,.332);
      // Narrow diagonal glints, and some partly lowered indoor blinds.
      const l = c-span*.25+.1;
      b.quad('steel',p(l,4.33,.154),p(l+.095,4.33,.154),p(l+.35,5.32,.154),p(l+.255,5.32,.154));
      if ((i+side*2)%3 === 0 && unit!==null) {
        for (let j=0;j<4;j++) trim('ivory',c,5.03+j*.084,.166,span*.5-.11,.063);
      }
    }
    if (i===unit) condenser(f,u,4.222);
    if (unit===null) {
      const l = u-span*.5-.072, r = u+span*.5+.072;
      for (const edge of [l,r]) trim(key,edge,5.31,.514,.046,.68,.422);
      for (let j=0;j<4;j++) {
        const y = 5.34+j*.16;
        b.quad('steel',p(l,y,.50),p(r,y,.50),p(r,y+.125,.21),p(l,y+.125,.21));
        trim('ivory',u,y-.022,.512,r-l,.027);
      }
    }
  }
}

// A narrow woven lozenge border on the building side of the five existing
// walks. All pieces share the same plane but have separate beds; the nearest
// edge is 5 cm beyond the tactile strip, across the path from the iron drains.
function inlay(b,{x,z,c,s,w,side}) {
  const p = (u,v) => [x+c*u-s*(side*.65+v),.177,z+s*u+c*(side*.65+v)];
  const n = Math.round(w/1.82), step = (w-.18)/n;
  for (let i=0;i<n;i++) {
    const u = (i+.5-n/2)*step, r = step/2-.012;
    const key = i%3 ? 'brick' : side>0 ? 'teal' : 'slate';
    const diamond = (k,x,a,h) => b.quad(k,p(x-a,0),p(x,h),p(x+a,0),p(x,-h));
    for (const sign of [-1,1]) {
      const v = sign*.178;
      b.quad('bronze',p(u-r,v+.015),p(u+r,v+.015),p(u+r,v-.015),p(u-r,v-.015));
      diamond('stoneRose',u+sign*.632,.194,.081);
      const t = sign*.145;
      b.quad(key,p(u-sign*.386,0),p(u,t),p(u,t*.64),p(u-sign*.25,0));
      b.quad(key,p(u+sign*.386,0),p(u+sign*.25,0),p(u,t*.64),p(u,t));
    }
    diamond('ivory',u,.194,.069);
  }
}

export function detail(b,q) {
  for (const path of walks) if (path.x>q.a[0] && path.x<q.b[0]) inlay(b,path);
  for (const row of rows) transoms(b,row);
  engineHouse(b);
}
