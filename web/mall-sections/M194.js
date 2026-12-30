// Tirajeh II, Balad gallery 6IQSwag0LcGhui. The long view is from a bridge,
// two retail storeys (2 × 5.6 m) plus eye height above the palm planters.
export const section = {
  title: 'Palm atrium · from glass galleries to lattice railings',
  fa: 'بلندای آتریوم نخل‌ها؛ از نرده‌های شیشه‌ای تا حفاظ‌های مشبک',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-108d0c18e9fe4353a322f70070eab25f.jpg', // poi_photo-283698, axial section
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-d5798953dadf4d1cb846cbf0f8cf52c3.jpg', // poi_photo-283697, reverse
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-5a82013011594ff48c0bbdde52f7b37f.jpg', // poi_photo-283704, paving and palms
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-d8983b53330049dda36378ad1f82db2c.jpg', // poi_photo-283703, planters
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-f1224b20b4854e0ab39be344bf3250a7.jpg', // poi_photo-283705, shop plinths
    'https://cdn.balad.ir/crowd-images/all/original/2c5b41dd8ee6466ea4bf7b11370934f1-image_picker6f23d6df-d467-4663-a434-7fab5837fe38.jpg' // poi_photo-1728272, upper railing
  ],
  observed: 'Four tall fan palms below three glass-edged gallery bands. Stepped white soffits, dark horizontal slots and wood-clad piers give way to closer-spaced stone openings with patterned metal guards. Crossed flights and an ecco video wall close the long view.',
  estimated: 'Storey heights and span scaled from guards; longitudinal spacing fitted to the axial photo. Upper openings cut off at the last visible tier, not a reconstruction of the roof. Shop recesses, kiosk, lattice repeat and screen imagery simplified.',
  camera: [0, 12.85, 16.9], target: [0, 12.85, 0]
};

export function draw(b, sign) {
  const wood = 'wood:#674132', trim = 'wood:#8d593f', dark = '#251f20', pale = 'plaster:#f6f2ec';
  const sand = 'stone:#cbb49e', glass = 'glass:#99c9cd', inox = 'metal:#c3c4b8', light = 'glow:#fff1cf';
  const box = (...args) => b.box(...args), tile = 'tile:#e9dfcf';
  box(tile,0,-.28,-4.5,23,.28,43.2);
  box(tile,0,10.26,17.92,11.4,.94,2.88);
  box(inox,0,12.17,16.58,11.4,.062,.1);
  b.quad(glass,[-5.7,11.2,16.58],[5.7,11.2,16.58],[5.7,12.17,16.58],[-5.7,12.17,16.58]);
  b.floor('#a68471',0,-12.97,8.06,5.57,.026);
  for (let i=0;i<5;i++) b.floor(i%2 ? '#855444':'#ac7460',0,-9.6+i*.74,7.88,.5,.018);
  for (const s of [-1,1]) {
    for (const [x,w,z,l] of [[.33,.29,-2,31],[.82,.38,0,27],[1.29,.19,-1,25],[3.1,2.4,-7,.6],[3.1,2.4,6,.6]])
      b.floor(x===.82 ? 'stone:#835444' : 'stone:#b0836a',s*x,z,w,l,.012);
    for (const z of [-17.1,-5.7,5.7,17.1]) {
      box(wood,s*5.82,0,z,.8,22.64,.94);
      box('stone:#e4d7c7',s*5.56,0,z+.48,.28,22.64,.035);
      box(dark,s*5.42,0,z+.46,.025,22.64,.036);
      for (let j=1;j<16;j++) box('#a29184',s*5.56,1.4*j,z+.501,.28,.012,.01);
      box('metal:#352f2d',s*5.32,22.45,z,.24,.14,.35);
      box(light,s*5.32,22.59,z,.18,.023,.24);
    }
  }
  // Develop the three inner elevations in (run, height, setback) coordinates.
  for (const s of [-1,0,1]) {
    const span = s ? 34.2 : 11.4, edge = span/2;
    const p = (u,y,d) => s ? [s*(5.7+d),y,u] : [u,y,-17.1-d];
    const beam = (k,u,y,d,w,h,t) => box(k,...p(u,y,d),s?t:w,h,s?w:t);
    const strip = (k,a,y,c,v,d,h) => b.quad(k,p(a,y,d),p(c,v,d),p(c,v+h,d),p(a,y+h,d));
    for (const y of [5.6,11.2,16.8,22.6]) {
      const top = y===22.6, run = s ? 5.8 : 3.35;
      beam(tile,0,y-.92,run/2,span,.92,run);
      beam(wood,0,y-.16,0,span,.17,.13);
      beam(pale,0,y-.93,-.016,span,.77,.1);
      if (s || top) {
        beam(s ? dark : pale,0,y-1.11,run/2+.065,span,.18,run-.13);
        beam(pale,0,y-1.38,run/2+.02,span,.27,run-.04);
        beam('plaster:#e1dbd0',0,y-1.58,run/2+.18,span,.2,run-.36);
        beam('glow:#fff9ed',0,y-1.414,.22,span,.03,.13);
      }
      if (!top) {
        strip(glass,-edge,y,edge,y,.075,1);
        beam(inox,0,y+.97,.075,span,.065,.09);
        beam('#51403a',0,y+.932,.075,span,.038,.06);
        for (let i=1;i<span/1.425;i++) {
          const x = i*1.425-edge;
          strip('metal:#706963',x-.016,y,x+.016,y,.055,.97);
          strip(inox,x-.033,y+.04,x+.033,y+.04,.046,.16);
          for (let j=0;j<3;j++) {
            const a=x+.38*j, h=.21+.44*Math.sin(13*a)**2;
            strip(j ? '#d9d4c7' : 'glow:#fff9ed',a,y-.16-h,a+.019,y-.16-h,-.075,h);
          }
        }
      }
      if (!s) continue;
      const floor = y===22.6 ? 16.8 : y-5.6;
      beam(dark,0,floor,5.65,span,y-floor-1.58,.2);
      beam(wood,0,y-2.16,4.35,span,.58,.47);
      beam(light,0,y-2.19,4.23,span,.03,.05);
      beam(dark,0,y-1.612,2.98,span,.034,1.46);
      for (let j=-8;j<=8;j++) beam(pale,2*j,y-1.646,2.98,.17,.036,1.54);
      strip(glass,-edge,floor,edge,floor,4.26,y-floor-2.19);
      for (let i=0;i<6;i++) {
        const u = -14.25+i*5.7, m = (i+(s+1)+Math.round(floor/5.6))%4;
        strip(['#55423b','#ad7250','#ead3ae','#baa994'][m],u-2.7,floor,u+2.7,floor,5.52,3.38);
        beam('stone:#9f8875',u-2.72,floor,4.57,.26,3.49,.72);
        beam(m===2 ? pale : wood,u,floor,4.99,4.4,.33,.79);
        for (let a=-1;a<=1;a++) {
          const x = u+a*1.67;
          strip(['#271e22','#513736',light,'#f3d9af'][m],x-.64,floor+.37,x+.64,floor+.37,5.46,2.45);
          strip(inox,x-.81,floor,x-.79,floor,4.244,3.38);
          const h=floor+.47+(1+a)*.25;
          strip(a ? '#f5ece1' : '#9d3430',x-.58,floor+.32,x+.58,floor+.32,4.54,h-floor-.32);
          strip(['#ab462d','#252529','#c78648','#625240'][m],x-.35,h,x+.28,h,4.56,.31);
          strip(light,x-.33,h+.22,x+.26,h+.22,4.55,.025);
          b.floor(light,s*(6.76+(i%2)*.5),x,.14,.14,y-1.59);
          b.floor(light,s*8.46,x,.09,.09,y-1.627);
        }
      }
    }
    // Narrower, recessed upper tiers. Two-, three-, two-light window rhythm.
    for (const y of [22.6,26,29.4]) {
      beam(sand,0,y-.76,1.05,span,.76,2.04);
      beam(trim,0,y-.81,.08,span,.05,.18);
      strip(y===29.4 ? 'glow:#dfedf2' : '#292427',-edge,y,edge,y,2,2.66);
      if (!s) for (const d of [-1,1]) strip(y===29.4 ? '#b1c6c8':'#74665c',d*3,y+.18,-d*1.1,y+2.55,1.91,.1);
      beam('metal:#bfae97',0,y+.82,.15,span,.063,.065);
      for (let u=5.7-edge;u<edge;u+=11.4) {
        for (const x of [-5.47,-1.98,1.98,5.47]) beam(sand,u+x,y,.46,.44,2.64,.84);
        for (const x of [-3.67,-.59,.59,3.67]) beam('stone:#b9a693',u+x,y,.51,.144,2.64,.56);
        for (let i=0;i<14;i++) {
          const a=u-5.25+.75*i;
          for (const f of [-1,1]) {
            strip(inox,a,y+.4-f*.36,a+.75,y+.4+f*.36,.16,.032);
            strip(inox,a,y+.4,a+.375,y+.4+f*.36,.17,.032);
            strip(inox,a+.375,y+.4+f*.36,a+.75,y+.4,.17,.032);
          }
        }
      }
    }
    beam(sand,0,32.04,.68,span,.21,1.3);
  }
  // Landing beyond the bridges: crossed silver undersides and black handrails.
  box(dark,0,0,-26,23,22.7,.32);
  box('#574e48',0,21.13,-21.6,23,1.44,9);
  for (const s of [-1,1]) box(wood,s*11.37,0,-21.52,.23,21.13,8.84);
  for (const y of [0,5.6,11.2,16.8]) {
    for (const x of [-8,8]) box(tile,x,y-.7,-21.5,6.1,.7,8.8);
    for (let i=-3;i<=3;i++) {
      box(i%2 ? '#744631':'#b38b62',i*3,y,-25.72,2.84,3.6,.16);
      box(i%2 ? dark : '#efcf97',i*3,y+.17,-25.54,2.57,2.56,.08);
    }
    box(light,0,y+3.45,-25.54,21,.07,.07);
    if (!y) continue;
    for (const d of [-1,1]) {
      const z = -22.68+d*.9, a = -5.08*d, c = -a;
      b.quad('#413f3c',[a,y-.8,z-.72],[a,y-.8,z+.72],[c,y+4.8,z+.72],[c,y+4.8,z-.72]);
      box(inox,a,y,z+.72,.07,.87,.054);
      box(inox,c,y+5.6,z+.72,.07,.87,.054);
      for (const [h,t,k] of [[-.8,.67,'metal:#888d85'],[-.13,.14,dark],[.01,.83,glass],[.84,.08,dark]])
        b.quad(k,[a,y+h,z+.72],[c,y+5.6+h,z+.72],[c,y+5.6+h+t,z+.72],[a,y+h+t,z+.72]);
    }
  }
  box('metal:#232027',0,4.21,-16.93,10.72,2.34,.38);
  box('glow:#243c85',-1.65,4.42,-16.719,6.55,1.9,.05);
  for (let i=0;i<84;i++) {
    const x=-4.85+Math.cos(i*13.9)**2*6.02, y=4.49+(i*.41)%1.48, z=-16.69+i*.00017;
    b.quad(['#696ec5','glow:#4296ce','#133871','#4d388b'][i%4],[x,y,z],[x+.28,y,z],[x+.42,y+.26,z],[x+.1,y+.22,z]);
  }
  box('glow:#a5c9f1',3.3,4.42,-16.719,3.35,1.9,.05);
  sign(3.3,5.39,-16.646,2.23,.86,'','ecco','transparent','#243769');
  for (let j=-3;j<=3;j++) box('#31415c',1.64*j,4.42,-16.674,.014,1.9,.012);
  box('#31415c',0,5.37,-16.674,9.87,.016,.012);
  box(wood,0,0,-13,7.44,2.98,4.56);
  box(dark,0,2.46,-12.95,7.86,.55,4.85);
  for (let j=-6;j<=6;j++) box(trim,j*.144,.06,-10.692,.11,2.38,.06);
  for (const s of [-1,1]) {
    for (let i=0;i<4;i++) box(trim,s*(2.18+.53*i),3.01,-13,.075,.15,4.72);
    for (let i=0;i<8;i++) box(trim,s*3,3.1,-15.27+i*.66,1.76,.11,.08);
    box('#cf7f46',s*2.35,.46,-10.66,2.42,1.95,.18);
    box(wood,s*2.35,1.06,-10.55,2.19,1.2,.06);
    box(light,s*2.35,2.16,-10.47,2.2,.046,.15);
    box(trim,s*2.35,.75,-10.39,2.54,.12,.48);
  }
  // Two swags of short pendant lights below the first gallery.
  for (const z of [-5.59,-5.82]) for (let i=-15;i<15;i++) {
    const x=i*.37, y=t=>5.56-(z===-5.59?1.27:.66)*(1-(t/5.55)**2), h=.21+.63*Math.cos(i*34+z)**2;
    b.quad(inox,[x,y(x),z],[x+.37,y(x+.37),z],[x+.37,y(x+.37)-.02,z],[x,y(x)-.02,z]);
    if (i%2) for (const dx of [-.08,0,.08]) {
      const a=x+dx, c=y(a), d=c-h+Math.abs(dx);
      b.quad(dx ? '#98a277':light,[a,c,z],[a+.03,c,z],[a+.03,d,z],[a,d,z]);
    }
  }
  // Palm trunks, square slatted tubs, tapered fans folding around a long rib.
  for (const x of [-4.25,4.25]) for (const z of [-6.4,5.9]) {
    box('#97836d',x,0,z,2.18,.024,2.16);
    box(wood,x,.022,z,1.76,.44,1.76);
    for (let j=0;j<3;j++) box(trim,x,.088+.13*j,z,1.78,.09,1.78);
    box('#355333',x,.462,z,1.66,.08,1.66);
    const trunk = Array.from({length:14},(_,j)=>[.35-.005*j-(j%2)*.044,.48+j*.68]);
    b.lathe('wood:#493229',x,z,.48,[[.41,0],...trunk,[.26,9.5],[.36,9.9]],9);
    for (let i=0;i<26;i++) {
      const a=i*2.4+x+z, dx=Math.cos(a), dz=Math.sin(a);
      const point=(r,y,w=0)=>[x+r*dx-w*dz,y,z+r*dz+w*dx];
      const h=10.8+(i%4)*.49+.24*Math.cos(i*5), r=2.15-(i%4)*.31, base=point(.1,10.07);
      b.quad('#685841',base,point(r*.42,h-.68,-.04),point(r*.42,h-.68,.04),point(.15,10.04,.04));
      for (let f=-4;f<=4;f++) {
        const tip = t => point(r-.014*t*t,h-.025*t*t,t*.22);
        b.quad(['#204332','#416043','#688061','#8b987c'][(i+f+4)%4],point(r*.39,h-.69,f*.045),tip(f-.29),tip(f+.28),point(r*.39,h-.69,f*.045+.041));
      }
    }
  }
}
