// The street wall faces south, but the long sides of Sana run NE up the hill.
// Each frame has +z pointing out of the entrance.
function frame(x,z,c=1,s=0) {
  return { x,z,c,s, at:(u,v)=>[x+c*u+s*v,z-s*u+c*v] };
}
export const mall = frame(5166,-11334);
export const hall = frame(5162.8,-11336.4,0.8,-0.6);
export const avli = frame(5244,-11332);
const l = Math.hypot(43,5);
export const juice = frame(5248,-11288,-43/l,5/l);

export const bounds = [5129,-11439,5278,-11249];
export const places = [
  ['Sana Shopping Center','مرکز خرید سانا',5193,-11374,'shop',
    'Andarzgoo · Walk through the glass portal to the circular galleries',
    "Sana Center San'a Sana Centre Sana Mall Sana Shopping Centre Andarzgoo Boulevard Andarzgou سانا سنتر پاساژ سانا بلوار اندرزگو"],
  ['Sana Food Court','فودکورت سانا',5185,-11365,'food',
    'Under the slatted oval lights · Tahchin, grill and pizza counters',
    'Sana Food Hall Foodcourt Andarzgoo فود کورت سانا سنتر ته چین'],
  ['Avli Café Restaurant','کافه رستوران آولی',5250,-11342,'cafe',
    'Alavi corner · Garden tables under limewashed arches',
    'Avli Cafe Restaurant Andarzgoo Andarzgou آولی اندرزگو علوی'],
  ['Sindbad Juice & Ice Cream','آبمیوه بستنی سندباد',5235,-11289,'food',
    'South side of Andarzgoo · Pistachio milk, fruit and majoon',
    'Sandbad Sinbad Vitamin Bar Andarzgoo ویتامینه سندباد سند باد شیر پسته معجون'],
];

function look(p,[x,z],pitch) {
  return {p,heading:Math.atan2(x-p[0],p[1]-z),pitch};
}
const views = [
  look([5145,-11296.2],mall.at(0,0),0.215),
  look(hall.at(-0.75,-34.9),hall.at(0,-51),0.115),
  look(avli.at(-5.65,7.7),avli.at(-1.5,-1.1),0.247),
  look(juice.at(15.4,5.35),juice.at(12.8,-0.8),0.144),
];
export function view([x,z]) {
  const i=places.findIndex(p=>p[2]===x && p[3]===z);
  if (i>=0) return views[i];
}

// Exact pairs of initial corners, not a radius or a whole-block exclusion.
export function lot(x,z,points) {
  if (x<5130 || x>5276 || z< -11436 || z> -11250 || !points || points.length<3) return false;
  const [[u,v],[a,b]]=points;
  return (u===5244 && v===-11398 && a===5238 && b===-11413) ||
    (u===5240 && v===-11377 && a===5221 && b===-11353) ||
    (u===5228 && v===-11293 && a===5271 && b===-11288);
}

// Inset shells, in each building's frame. First edge is the public frontage.
export const outlines = {
  mall:[[-25,0],[29,0],[76,-64.5],[70.7,-78.3],[42.4,-99.5],[-29,-3.3]],
  avli:[[-14,0],[10,0],[8.1,-13],[1,-42],[-4,-43],[-21,-21],[-15,-15],[-12,-17],[-11.6,-13]],
  juice:[[-22,0],[20,0],[24,-18],[-17,-32],[-27,-5]],
};
// Vestibule end points coincide with u=±5.4, v=-10 in the hall frame.
export const entry = [[-4.6,-2.2],[4.6,-2.2],[7.12,-7.16],[-1.52,-13.64]];
export const tables = [];
for (const s of [-1,1]) for (const v of [-38.4,-42.7,-47])
  for (const u of [3.65,8.85]) tables.push([s*u,v]);
export const bistro = [[-7.9,-3.1],[-6.9,-8.2],[3.3,-3.1],[4.8,-8.2]];
export const pots = [[-10,-0.35],[-4.3,-0.4],[2.25,-0.4],[7.45,-0.35]];
export const median = [-20,-5,9,23];

function inside(x,z,points) {
  let hit=false;
  for (let i=0,j=points.length-1;i<points.length;j=i++) {
    const [a,b]=points[i], [c,d]=points[j];
    if ((b>z)!==(d>z) && x<(c-a)*(z-b)/(d-b)+a) hit=!hit;
  }
  return hit;
}
function occupied(x,z,list,w,d) {
  for (const [u,v] of list) if (Math.abs(x-u)<w && Math.abs(z-v)<d) return true;
  return false;
}
function inSana(x,z) {
  if (z>=-2.2) return Math.abs(x)>(z< -1.05 ? 2.45 : 4.2);
  if (inside(x,z,entry)) return false;
  const u=x*0.8+z*0.6+4, v=z*0.8-x*0.6, a=Math.abs(u);
  if (v> -10 || v< -51 || a>12.05) return true;
  if (v< -34) return occupied(u,v,tables,1.32,0.67) || a>11.1;
  if (v< -33.45 && a>5.18) return true;
  if (u< -9.48 && v> -24.4 && v< -12.3) return true; // escalator
  if (Math.abs(a-8.4)<0.58 && (Math.abs(v+14)<0.58 || Math.abs(v+30)<0.58)) return true;
  return Math.abs(a-5.8)<0.98 && Math.abs(v+22)<2.78;
}

export function blocked(x,z,drive=false) {
  if (x<5129 || x>5278 || z< -11439 || z> -11249) return false;
  const u=x-mall.x, v=z-mall.z;
  if (u> -28 && u<33) {
    // Both carriageways remain open. The planted strip follows their camber.
    const d=Math.abs(v-21.4-u*0.0374);
    if (drive && d<1.72) return true;
    if (d<0.92) for (const i of median) if (Math.abs(u-i)<4.4) return true;
    if (drive && v>=0 && v<7.7+u*0.0374) return true;
  }
  if (v<1.1 && u>=-29 && u<=76) {
    if (v>=0 && u>=-25 && u<=29) return Math.abs(u)>4.2 && v<0.84;
    if (inside(u,v,outlines.mall)) return drive || inSana(u,v);
  }
  if (x>=5223 && z>=-11375 && z< -11321) {
    const a=x-avli.x, b=z-avli.z;
    if (drive && a> -14 && a<11 && b>=0 && b<8.88+0.096*a) return true;
    if (occupied(a,b,pots,0.72,0.74)) return true;
    if (inside(a,b,outlines.avli)) {
      if (drive || a< -10.45 || a>7.45 || b< -10.45) return true;
      if (b> -0.64 && (Math.abs(a+4.5)<0.72 || Math.abs(a-1.5)<0.72)) return true;
      return occupied(a,b,bistro,1.36,0.67);
    }
  }
  if (z> -11299 && x>5219) {
    const dx=x-juice.x, dz=z-juice.z;
    const a=dx*juice.c-dz*juice.s, b=dx*juice.s+dz*juice.c;
    if (drive && a> -22 && a<20 && b>=0 && b<5.24+0.047*a) return true;
    if (inside(a,b,outlines.juice)) return drive || b< -4.72 ||
      (Math.abs(a-12.8)>4.26 && Math.abs(a)>4.26);
  }
  return false;
}
