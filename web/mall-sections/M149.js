// Behtarino, Tandis Centre: https://behtarino.com/p/uamoujddky~رستوران-ربلان
// and https://behtarino.com/p/vczljtseqc~کافه-رستوران-ربلان
export const section = {
  title: 'Rebelan · Chandelier dining room', fa: 'رستوران ربلان · تالار چلچراغ',
  photos: [
    'https://hs3.behtarino.com/media/business_images/119/unnamed_80_u5aaTu0.jpg',
    'https://hs3.behtarino.com/media/business_images/119/522635383_1267158674818783_8614366669888499628_n_VbI0rFE.jpg',
    'https://hs3.behtarino.com/media/business_images/486/33056b19-ec21-48f7-a853-7bb20b09e2a9.jpg_new.jpg',
    'https://hs3.behtarino.com/media/business_images/486/video_image_614898.jpg'
  ],
  observed: 'Rebelan’s circular upholstered island, round stone tables and dark buttoned chairs beneath a two-tier prism chandelier. Crossing gold arches, square-key ceiling lattice, greenery, herringbone parquet and a black hanging hexagon with a luminous monogram.',
  estimated: 'Scaled from the chairs. Octagonal bay spacing, ceiling pitch, planting and number of settings are approximated; the outer dining bays are shortened and the hanging sign placed in the right-hand opening.',
  camera: [0, 1.64, 4.65], target: [0, 1.56, 0]
};

export function draw(b, sign) {
  const { sin, cos, PI } = Math, brass = 'metal:#d99a55', gilt = 'metal:#fac989', oak = 'wood:#693820';
  const velvet = 'fabric:#bd8757', hide = 'fabric:#392721', lit = 'glow:#fff3cf', green = '#132c24';
  const polar = (a, r, h) => [sin(a)*r, h, cos(a)*r];
  const bay = a => (x,y,z) => [cos(a)*x + sin(a)*z, y, cos(a)*z - sin(a)*x];
  const rail = (A,B,r=.027,k=brass) => b.rod(k,A,B,r,r,4);
  const edge = (k,p,q) => { for(let i=1;i<p.length;i++) b.quad(k,p[i-1],p[i],q[i],q[i-1]); };
  const shade = (x,z,r) => b.disc('#352119',x,z,.002,r,r,.002,16);

  // Two perpendicular sets of four-to-one boards, displaced one board width per step.
  b.floor('#321d16',0,0,13,13,-.004);
  const wood = ['#7b4126','#914f2d','#693723','#a65e36','#834529','#985634'];
  for(let i=-19;i<=19;i++) for(let j=-5;j<5;j++) for(const v of [0,1]) {
    const plank = (u,w) => [(i*2+u+w)*.167,0,(j*8+u-w)*.167];
    const x = v*4+.005, z = -v*3+.005, w = 3.99-3*v, d = .99+3*v;
    b.quad('wood:'+wood[Math.abs(19*i+37*j+11*i*j+v*5)%6],plank(x,z),plank(x+w,z),plank(x+w,z+d),plank(x,z+d));
  }

  function foliage(x,y,z,r,h,n) {
    const leaf = ['#245333','#426832','#678546','#1d4226'];
    for(let i=0;i<n;i++) {
      const a=i*2.4, m=.55+.45*sin(i*7.82), p=bay(a);
      const pt=(u,v,w) => { const [X,Y,Z]=p(u,v,w); return [x+X,y+Y,z+Z]; };
      b.quad(leaf[i%4],pt(0,0,0),pt(-.054,h*m*.55,r*.57),pt(0,h*m,r),pt(.05,h*m*.54,r*.55));
    }
  }

  for(let i=0;i<8;i++) {
    const p=bay(i*PI/4), beam=(a,c,r,k)=>rail(p(...a),p(...c),r,k);
    // Outer wall and recessed bench beyond the open screen.
    const face=(k,l,r,y,t,z)=>b.quad(k,p(l,y,z),p(r,y,z),p(r,t,z),p(l,t,z));
    face(i===2 ? 'tile:#21463e' : 'wood:#512e20',-2.45,2.45,0,3.54,5.86);
    for(let j=-3;j<=3;j++) face(j%2 ? oak : 'wood:#5a3020',j*.68-.334,j*.68+.334,.11,2.86,5.84);
    for(const y of [.09,2.87,3.02]) beam([-2.41,y,5.8],[2.41,y,5.8],.044);
    if(i!==0) {
      const bench=x=>[[.07,5.15],[.4,5.15],[.46,5.2],[.46,5.62],[1.01,5.75],[1.04,5.84]].map(([h,r])=>p(x,h,r));
      edge('fabric:#23392e',bench(-1.88),bench(1.88));
      for(const s of [-1,1]) {
        const [x,,z]=p(s*.85,0,4.88);
        b.disc(oak,x,z,0,.068,.068,.71,8);
        b.disc('stone:#b9b29b',x,z,.71,.46,.46,.05,16);
      }
    }
    // Three overlapping half-hoops spring from stepped ties on each pair of piers.
    for(const s of [-1,1]) {
      for(const x of [1.09,1.24,1.4]) beam([s*x,0,3.75],[s*x,2.8,3.75]);
      for(const y of [.06,1.31,1.42,1.55,1.66,2.7])
        beam([s*(y<1.5 || y>2 ? 1.03 : .76),y,3.72],[s*1.48,y,3.72],.024,gilt);
    }
    for(const j of [-1,0,1]) {
      const arc=t=>[[-.018,0],[.018,0],[.018,.044]].map(([u,d])=>{
        const r=1.09-Math.abs(j)*.15+u;
        return p(j*.15+r*cos(t),1.66+r*sin(t),3.7+.047*j+d);
      });
      for(let n=0;n<20;n++) edge(j ? brass : gilt,arc(n*PI/20),arc((n+1)*PI/20));
    }
    const [x,,z] = p(1.42,0,3.43);
    shade(x,z,.238);
    b.lathe('metal:#8b7248',x,z,0,[[.15,0],[.174,.61],[.186,.63],[.15,.66],[0,.66]],10);
    for(let j=0;j<7;j++) b.disc('metal:#b19260',x,z,.073+j*.084,.159+.0035*j,.159+.0035*j,.012,10);
    rail([x,.62,z],[x,2.74,z],.04,'wood:#503620');
    for(let j=0;j<6;j++) foliage(x,.6+j*.32,z,.21,.6,19);

    // Folded, planted cove. The same key motif continues horizontally into the ceiling.
    const span=(r,h)=>[p(-r*.4143,h,r),p(r*.4143,h,r)];
    edge(green,span(3.77,2.79),span(3.15,3.55));
    for(const [r,h] of [[3.76,2.75],[3.72,2.82],[3.65,2.89],[3.11,3.47],[2.99,3.5],[.68,3.49]])
      rail(...span(r,h),.032,gilt);
    for(const slope of [true,false]) {
      const f=(u,v)=>slope ? p(u,3.157+v*.78,3.414-v*.64) : p(u,3.49,2.06-v);
      const motif=(u,v)=>[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,c])=>f(u+a*v,c*v));
      for(const j of [-1,0,1]) for(const r of [.369,.256,.14]) {
        const scale=slope ? 1 : 1.45;
        if(!slope && j) continue;
        edge(brass,motif(j*.863,r*scale),motif(j*.863,r*scale-.035));
      }
      if(!slope) for(const s of [-1,1]) for(const u of [.54,.66])
        rail(f(s*u,-1.03),f(s*u,.55),.024);
    }
    const [u,,v]=p(0,0,1.34);
    foliage(u,3.53,v,.48,-.52,36);
    for(const s of [-1,1]) {
      const [x,,z]=p(s*.65,0,3.04);
      b.disc(lit,x,z,3.427,.053,.053,.073,8);
    }
  }
  b.floor('#10231c',0,0,12,12,3.54);

  // Button-back dining chairs and single-pedestal stone tables around a scalloped tête-à-tête.
  shade(0,0,1.31);
  b.disc(oak,0,0,.21,1.16,1.16,.126,48);
  for(let i=0;i<12;i++) {
    const a=i*PI/6, p=bay(a);
    const profile=t=>[[1.11,.32],[1.19,.365],[1.21,.426],[1.16,.47],[.765,.47],[.72,.56],
      [.63,.94],[.56,1.045+.045*sin(t*PI)],[.47,1.04],[.41,.94]].map(([r,h])=>polar(a+.515*t+.004,r,h));
    for(let j=0;j<4;j++) edge(velvet,profile(j/4),profile((j+1)/4));
    rail(p(0,0,1.11),p(0,.66,1.15),.041,oak);
    rail(p(0,.66,1.15),p(0,.8,.67),.038,oak);
    if(i%2===0) continue;
    const [x,,z]=p(0,0,1.57), [cx,,cz]=p(0,0,2.15);
    shade(x,z,.285); shade(cx,cz,.265);
    b.lathe(oak,x,z,0,[[.22,0],[.22,.043],[.094,.09],[.058,.2],[.077,.56],[.13,.7]],10);
    b.disc(gilt,x,z,.697,.404,.404,.038,24);
    b.disc('stone:#c1c4af',x,z,.735,.387,.387,.021,24);
    b.disc(brass,x,z,.756,.097,.097,.009,12);
    for(const dx of [-.04,.04]) b.lathe('stone:#f2ecdb',x+dx,z,.765,[[.029,0],[.032,.053],[.02,.087],[0,.09]],7);
    for(const s of [-1,1]) {
      for(const r of [1.97,2.33]) b.rod(oak,p(.19*s,0,r),p(.18*s,.46,r),.016,.028,6);
      rail(p(.185*s,.115,1.97),p(.185*s,.115,2.33),.018,oak);
    }
    const seat=u=>[[2.36,.41],[1.95,.41],[1.93,.48],[1.97,.5],[2.29,.5],[2.32,.93],[2.36,.97],[2.4,.94],[2.37,.41]].map(
      ([r,y])=>p(u,y+(y>.9?.045*(1-Math.abs(u)/.21):0),r));
    for(const s of [-1,1]) {
      const e=seat(.21*s);
      edge(hide,seat(0),e);
      b.quad(hide,e[0],e[1],e[2],e[4]); b.quad(hide,e[4],e[5],e[7],e[8]);
      rail(e[6],seat(0)[6],.009,brass);
      for(const y of [.65,.8]) rail(p(.09*s,y,2.3),p(.09*s,y,2.32),.013,gilt);
    }
  }
  b.disc(green,0,0,.85,.46,.46,.093,32);
  foliage(0,.94,0,.52,.45,64);

  // Fluted brass drums alternating with luminous pendant prisms.
  b.disc(brass,0,0,3.49,.72,.72,.05,8);
  rail([0,2.91,0],[0,3.5,0],.024);
  for(const [r,y,n] of [[.205,1.99,20],[.402,2.405,36]]) {
    b.disc(lit,0,0,y+.045,r-.025,r-.025,.216,n);
    b.disc(brass,0,0,y+.27,r,r,.168,n);
    for(let i=0;i<n;i++) {
      const a=i*2*PI/n;
      rail(polar(a,r,y),polar(a,r,y+.29),.032,i%3 ? 'glass:#fff2cb' : lit);
      rail(polar(a,r,y+.277),polar(a,r,y+.466),.03,i%2 ? brass : gilt);
    }
  }

  // Black enamel blade, with the two interlocking R outlines above the type.
  const X=2.74,Z=-2.52, badge=(x,y)=>[X+x,2.005+y,Z];
  for(const s of [-1,1]) {
    b.quad('#101312',badge(-.39,0),badge(-.39,s*.235),badge(0,s*.49),badge(.39,s*.235));
    b.quad('#101312',badge(-.39,0),badge(.39,s*.235),badge(.39,s*.12),badge(.39,0));
    rail(badge(s*.18,.36),badge(s*.18,1.1),.005,'#191714');
    const glyph=[[-.07,.04],[-.07,.305],[.015,.305],[.087,.26],[.092,.186],[.031,.126],[.08,.017],[.177,.075],[.177,.275],[0,.38],[-.102,.317],[-.06,.21]];
    const mark=([x,y])=>[X+s*x,2.2+s*(y-.199),Z+.009];
    for(let j=1;j<glyph.length;j++) rail(mark(glyph[j-1]),mark(glyph[j]),.006,lit);
  }
  sign(X,1.945,Z+.014,.732,.168,'','R E B E L A N','transparent','#f7c581');
  sign(X,1.827,Z+.014,.581,.075,'','CAFE & RESTAURANT','transparent','#f7c581');
}
