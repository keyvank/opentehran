import { walks } from './street.js';

// College Bridge, 1,500–2,000 m. Wall endpoints below are OSM scene.pack
// edges, ordered with the street on the +v side. Bank, calligraphers' and
// hotel locations are from search.gz. For context: Commons, Ensie & Matthias,
// College_Bridge_of_Tehran.jpg (2006). The stone bays and window coolers take
// cues from Ninara's Enghelab Square photo (azadi/office.webp); the depths,
// fittings and metalwork patterns are estimates, not surveyed elevations.
function wall(x,z,a,t) {
  const w=Math.hypot(a-x,t-z), c=(a-x)/w, s=(t-z)/w;
  return { w, p:(u,y,v) => [x+c*u-s*v,y,z+s*u+c*v] };
}

// Closed soffits and narrow end returns are visible looking up the ramp.
function project(b,p,key,l,r,y,h,d) {
  b.quad(key,p(l,y,d),p(r,y,d),p(r,y+h,d),p(l,y+h,d));
  b.quad(key,p(l,y,0),p(r,y,0),p(r,y,d),p(l,y,d));
  b.quad(key,p(l,y+h,d),p(r,y+h,d),p(r,y+h,0),p(l,y+h,0));
  for (const x of [l,r]) b.quad(key,p(x,y,0),p(x,y,d),p(x,y+h,d),p(x,y+h,0));
}

// Thin projecting travertine shades with a coloured drip edge. The vertical
// blades sit on the piers of the street-house texture's 3.45 m bay grid.
function shades(b,{p,w},first,step,rows,trim,blades=false,inset=.44) {
  const l=inset, r=w-inset, bays=Math.round(w/3.45);
  for (let j=0;j<rows;j++) {
    const y=first+j*step, d=j===0?.62:.44;
    project(b,p,'ivory',l,r,y,.18,d);
    b.quad(trim,p(l,y+.02,d+.008),p(r,y+.02,d+.008),p(r,y+.08,d+.008),p(l,y+.08,d+.008));
    if (!blades || !j) continue;
    for (let i=1;i<bays;i++) {
      const u=w*i/bays;
      project(b,p,'stoneRose',u-.095,u+.095,y-step+.19,step-.20,.38);
      b.quad('bronze',p(u-.025,y-step+.2,.39),p(u+.025,y-step+.2,.39),
        p(u+.025,y-.03,.39),p(u-.025,y-.03,.39));
    }
  }
}

// A cut pen's rhombic dot: a shared detail on the paving by the Iranian
// Calligraphers' Association and the two clipped corners across Hafez.
function lozenge(b,p,x,y,rx,ry,rim,centre) {
  const points=r => [p(x+rx*r,y),p(x,y+ry*r),p(x-rx*r,y),p(x,y-ry*r)];
  const outer=points(1), inner=points(.79);
  for (let i=0;i<4;i++) {
    const j=(i+1)%4;
    b.quad(rim,outer[i],outer[j],inner[j],inner[i]);
  }
  b.quad(centre,...points(.36));
}

function grille(b,{p,w},cols,metal,enamel) {
  const pitch=(w-.64)/cols, bottom=4.32, top=10.72;
  for (const y of [bottom-.17,top]) project(b,p,'ivory',.23,w-.23,y,.17,.48);
  const face=(x,y)=>p(x,y,.345);
  for (let i=0;i<=cols;i++) {
    const x=.32+i*pitch;
    b.rod(metal,p(x,bottom,.30),p(x,top,.30),.049,.049,6);
    if (i===cols) break;
    const mid=x+pitch/2;
    b.rod('iron',p(mid,bottom,.31),p(mid,top,.31),.029,.029,5);
    for (let j=0;j<5;j++) {
      const y=bottom+(j+.5)*1.28;
      lozenge(b,face,mid,y,pitch/2,.64,metal,(i+j)%2?enamel:'stoneRose');
    }
  }
}

// Split systems: cantilever brackets, dark fan wells, guards and a short
// refrigerant line turning back into the masonry beside the service hatch.
function cooler(b,{p},x,y) {
  project(b,p,'ivory',x-.55,x+.55,y,.69,.49);
  for (const u of [x-.39,x+.39])
    b.rod('iron',p(u,y-.31,.01),p(u,y+.02,.47),.038,.038,4);
  b.rod('metal',p(x+.52,y+.18,.29),p(x+.75,y+.18,.29),.032,.032,5);
  b.rod('metal',p(x+.75,y+.18,.29),p(x+.87,y+.53,0),.033,.033,5);
  const centre=x-.135;
  const fan=i=>p(centre+.285*Math.cos(i*Math.PI/8),y+.345+.285*Math.sin(i*Math.PI/8),.501);
  for (let i=0;i<16;i+=2)
    b.quad('slate',p(centre,y+.345,.501),fan(i),fan(i+1),fan(i+2));
  for (let j=-3;j<=3;j++) {
    const v=y+.345+j*.071, r=Math.sqrt(.285**2-(j*.071)**2);
    b.quad('steel',p(centre-r,v,.513),p(centre+r,v,.513),
      p(centre+r,v+.018,.513),p(centre-r,v+.018,.513));
    b.quad('metal',p(x+.25,v,.502),p(x+.46,v,.502),p(x+.46,v+.031,.502),p(x+.25,v+.031,.502));
  }
}

// Flush inset strips in the *inside* margin of the five south pavement
// runs. Keep clear of the tactile line, kerb, drain slots and side streets.
function inlay(b,{x,z,c,s,w}) {
  const p=(u,v)=>[x+c*u-s*(.65-v),.177,z+s*u+c*(.65-v)];
  const pitch=(w-.4)/8;
  for (let i=0;i<8;i++) {
    const u=(i-3.5)*pitch;
    lozenge(b,p,u,0,.225,.17,'metal',i%2?'teal':'bronze');
    for (const side of [-1,1]) {
      const a=u+side*.31, l=u+side*.45, r=u+side*(pitch/2-.022);
      b.quad('stoneRose',p(a-.067,0),p(a,.064),p(a+.067,0),p(a,-.064));
      for (const v of [-.072,.072])
        b.quad('steel',p(l,v),p(r,v),p(r,v+.036),p(l,v+.036));
    }
  }
}

export function detail(b,q) {
  for (const run of walks) if (run.x>q.a[0] && run.x<q.b[0]) inlay(b,run);

  // Razi, Maskan and the calligraphy / print block west of the incline.
  cooler(b,wall(726,-124,710,-124),12.8,4.76);
  shades(b,wall(776,-122,728,-120),6.31,3.2,2,'brick');
  const pen=wall(829,-122,803,-119);
  shades(b,pen,5.61,3,2,'teal');
  cooler(b,pen,21.2,6.43);
  const dorm=wall(858,-126,847,-126);
  cooler(b,dorm,2.4,4.68);
  cooler(b,dorm,8.2,7.77);
  shades(b,wall(860,-168,877,-168),6.43,3.25,2,'enamelBlue',true);
  cooler(b,wall(901,-126,872,-122),5.8,7.5);
  cooler(b,wall(877,-166,898,-166),4.8,4.42);
  cooler(b,wall(911,-168,929,-168),10.4,7.45);

  // Offset north and south service streets below the College flyover.
  shades(b,wall(945,-166,982,-166),6.84,3.33,3,'steel');
  const pol=wall(982,-130,964,-129);
  cooler(b,pol,2.3,4.28);
  cooler(b,pol,2.3,7.42);
  cooler(b,wall(983,-166,1022,-166),24.7,4.17);
  shades(b,wall(1036,-127,1019,-127),4.23,3.1,2,'bronze',true,1.88);
  cooler(b,wall(1057,-128,1036,-128),8.83,6.85);
  cooler(b,wall(1058,-172,1075,-172),3.49,4.66);
  cooler(b,wall(1086,-132,1062,-132),17.66,4.45);
  cooler(b,wall(1091,-172,1108,-172),13.3,4.32);

  // Publisher and bank returns, then Persia Hotel on the far corner.
  shades(b,wall(1145,-126,1111,-128),5.78,3.45,2,'bronze',true);
  shades(b,wall(1144,-108,1145,-126),6.16,3.45,2,'bronze');
  shades(b,wall(1126,-173,1140,-174),6.42,3.25,2,'teal',true);
  grille(b,wall(1140,-174,1143,-177),3,'bronze','teal');
  shades(b,wall(1143,-177,1141,-204),5.98,3.25,2,'teal');
  shades(b,wall(1175,-207,1176,-192),5.53,3.2,2,'cherry');
  shades(b,wall(1175,-192,1176,-179),6.03,3.2,2,'cherry');
  grille(b,wall(1178,-178,1182,-173),4,'metal','bronze');
  shades(b,wall(1197,-129,1182,-129),6.27,3.4,3,'steel',false,2);
}
