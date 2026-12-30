export const section = {
  title: 'Ava Center · The amber corner at dusk', fa: 'نمای نورانی کنج آوا سنتر در شب',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/1RzabtOgpbqqlX-fcef4030a17c4badae028666feae01e3.jpg', // Balad poi_photo-239500, dusk
    'https://cdn.balad.ir/crowd-images/all/original/d7da15a644ad440fbf897d4d3daf827b-ei_1653111649826.jpg', // poi_photo-970533
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658369.jpg', // poi_photo-374962, deck recess
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658235.jpg', // poi_photo-374960, crown
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605658431.jpg', // poi_photo-374964, light trays
    'https://cdn.balad.ir/crowd-images/review-photo/5s7z7JTLknFXKO.png' // review_photo-254142, entrance
  ],
  observed: 'Warm lamps show through six open tiers between two cool glazed bands. Light grazes the splayed concrete legs above cable rails. The decks draw back sharply at the left; spaced white AVA CENTER letters follow the upper glazing above the A|X corner.',
  estimated: 'Scaled from railings and glazing bays. Deck setbacks, lighting positions and colours are approximate. The cut ends, depth behind the lamps, advertising panels, trees and sloping approach are simplified.',
  camera: [0, 9.4, 47.5], target: [-1, 21, 0]
};

export function draw(b, sign) {
  // Station s runs along the two street faces, one half-chevron per 3.1 m.
  const R = 31 / Math.PI, silver = 'metal:#98a1b5', frame = 'metal:#343b51', lit = 'glow:#ffefb9';
  const p = (s,y,d=0) => {
    const u = Math.abs(s), run = Math.min(u,s<0?13:10), a = (Math.min(run,2.5)+u-run)*Math.PI/10;
    const l = Math.max(0,run-2.5)*3.1*Math.SQRT1_2;
    return [Math.sign(s)*((R-d)*Math.sin(a)+l), y, (R-d)*Math.cos(a)-R-l];
  };
  const wall = (m,s,t,y,h,d=0,e=d) => b.quad(m,p(s,y,d),p(t,y,e),p(t,y+h,e),p(s,y+h,d));
  const ledge = (m,s,t,y,d,e,D=d,E=e) => b.quad(m,p(s,y,d),p(t,y,D),p(t,y,E),p(s,y,e));
  // Square-section struts. Two small facets on the inside arris pick up the uplights.
  function leg(s,t,y,Y,d,e,m,edge,wash=false) {
    const f = (a,v) => p(s+a,y,d+v), g = (a,v) => p(t+a,Y,e+v);
    b.quad(m,f(-.105,0),f(.105,0),g(.105,0),g(-.105,0));
    b.quad('#473738',f(-.105,.62),f(.105,.62),g(.105,.62),g(-.105,.62));
    for (const a of [-.105,.105]) {
      b.quad(a*(t-s)>0?edge:'#57424a',f(a,0),f(a,.62),g(a,.62),g(a,0));
      if (wash && a*(t-s)>0) {
        const mix = (v,h) => f(a,v).map((x,i)=>x+(g(a,v)[i]-x)*h);
        b.quad('glow:#ffb767',f(a,-.008),f(a*.24,-.008),mix(-.009,.61),mix(-.009,.8));
        b.quad(lit,f(a,-.018),f(a*.46,-.018),mix(-.02,.16),mix(-.02,.36));
      }
    }
  }
  const deck = [13.6,16.68,19.76,22.84,25.92,29,33.08];
  const recess = (k,s) => k===6 ? 0 : .35+[0,2.5,5.1,5.55,3.8,0][k]*Math.cos(Math.min(1,Math.abs(s+6.4)/4.3)*Math.PI/2)**2;
  for (let i=-15; i<12; ++i) {
    const j=i+1, left=i<-2, cool=left?'#586581':'#28314c';
    function lights(y,d,e) {
      // Cable tray, burnt-orange reflector and a bright rectangular diffuser.
      const a=d*.68+e*.32, c=d*.32+e*.68;
      wall('#452d36',i,j,y+.08,.1,d,e);
      wall('glow:#ffa64b',i+.32,i+.68,y,.15,a,c);
      ledge(lit,i+.32,i+.68,y,a-.07,a+.36,c-.07,c+.36);
      wall(lit,i+.36,i+.64,y-.022,.106,a-.07,c-.07);
    }
    for (let k=0;k<6;k++) {
      const y=deck[k], top=deck[k+1], Y=top-(k===5?.63:.5);
      const a=recess(k,i), c=recess(k,j), d=recess(k+1,i), e=recess(k+1,j);
      const hot = k===0 || (i>=-3 && i<4 && k<3);
      wall(hot?'glow:#ffbf59':(i+k)%4?'#a84629':'#772a27',i,j,y,Y-y,8.35);
      wall(k===0?'#be6948':'#603437',i,j,y,.47,8.27);
      wall('glow:#ff983d',i,j,Y-.51,.16,8.24);
      wall((k===2 && i===1)?'#bc1f26':'#602f2f',i+.2,i+.39,y,Y-y,6.88);
      ledge('#71413a',i,j,y,a,8.35,c,8.35);
      ledge('concrete:#864130',i,j,Y,d,d+1.45,e,e+1.45);
      ledge(hot?'glow:#e68b38':'#bf5b2e',i,j,Y,d+1.45,8.35,e+1.45,8.35);
      wall('#743723',i,i+.068,Y-.23,.22,d+1.1,7.91);
      wall(k===5?'metal:#c5ccdf':'concrete:#967672',i,j,Y,top-Y,d,e);
      wall('glow:#ffbf78',i,j,Y,.055,d-.018,e-.018);
      lights(Y-.37,d+1.97,e+1.97);
      const u=(i+k)%2 ? i+.18:j-.18, v=i+j-u;
      leg(u,v,y,Y,recess(k,u)+.18,recess(k+1,v)+.18,'concrete:#9e8484','#e49d63',true);
      if (!k) continue;
      for (const r of [.22,.39,.56,.73,.92]) wall(r===.92?'metal:#b09a8e':frame,i,j,y+r,r===.92?.05:.022,a-.045,c-.045);
      for (const s of [i,i+.5]) {
        const q=a+(c-a)*(s-i);
        wall(frame,s-.014,s+.014,y-.34,1.31,q-.076);
        b.quad('concrete:#917377',p(s+.17,y,q+.09),p(s+.3,y,q+.09),p(s+.27,y+.62,q+.09),p(s+.21,y+.62,q+.09));
      }
    }
    // Two storeys behind each curtain wall, the lower one in the crown still lit.
    const flip=i%2?i+.15:j-.15, other=i+j-flip, entry=i>=-2 && i<2;
    wall('#41333e',i,j,33.08,4.5,5.3);
    wall(cool,i,j,37.58,5.24,2.6);
    ledge('#96583f',i,j,37.58,.08,5.3);
    lights(37.12,2.28,2.28);
    leg(flip,other,33.08,37.58,.31,.31,'#92777a','#ffca89',true);
    leg(other,flip,37.58,42.82,.31,.31,left?'#65708a':'#38425a','#293449');
    ledge('#161c29',i,j,6.2,0,5);
    wall(entry?'glow:#efb877':i%4?'#442935':'glow:#d88343',i,j,0,6.2,4.8);
    wall(left?'#4b484a':'#142d35',i,j,6.2,5.28,3.15);
    leg(flip,other,0,6.2,.36,.36,'concrete:#8c7770','#ffc887',entry);
    leg(other,flip,6.2,11.48,.33,.33,left?'#928579':'#35504e','#425660');
    if (i>=-2 && i<=0) wall('#140f1b',i,j,6.2,5.28,.25);
    if (i===-3 || i===1) wall('#797886',i,j,6.2,5.28,.23);
    for (const s of [i,i+.5]) {
      const t=s+.5, q=entry?3.2:0;
      wall('glass:#466377',s,t,0,6.2,q);
      wall('glass:#34515b',s,t,6.2,5.28);
      wall('glass:#6d7291',s,t,33.08,9.74);
      for (const h of [1.9,3.8,5.65]) wall(frame,s,t,h,.059,q-.025);
      for (const h of [6.8,8.36,9.92]) wall(frame,s,t,h,.045,-.025);
      for (const h of [34.57,36.06,39.75,41.28]) wall(frame,s,t,h,.045,-.025);
      wall('metal:#405066',s,t,37.56,.79,-.025);
      wall('metal:#414358',s,t,6.2,.6,-.025);
      wall(frame,s,s+.019,0,6.2,q-.052);
      wall(frame,s,s+.019,6.2,5.28,-.052);
      wall(frame,s,s+.016,33.08,9.74,-.052);
      wall(left?'metal:#796672':'metal:#83899a',s,t,11.48,2.12,-.05);
      wall(silver,s,t,42.82,1.3,-.05);
    }
    ledge('#202535',i,j,44.12,-.05,8.35);
    wall(frame,i,j,44.5,.052,-.32);
    wall(frame,i,i+.035,44.05,.5,0,-.32);
    if (i>=6) {
      wall(silver,i,j,45.46,.39,3);
      if (!(i%2)) wall(silver,i,i+.16,44.12,1.34,3);
    }
    ledge('stone:#535360',i,j,0,-5,4.8);
    ledge('#252734',i,j,-.15,-9,-5);
    wall('#909095',i,j,-.15,.15,-5);
  }
  // Spaced luminous channel letters wrap the bend rather than sitting on a flat billboard.
  const paths = {A:'0680068654',V:'006386',C:'80000686',E:'80000686 0353',N:'06008680',T:'0080 4046',R:'060080838303 4386'};
  [...'AVA CENTER'].forEach((ch,n)=>{
    for (const path of (paths[ch]||'').split(' ')) for(let r=2;r<path.length;r+=2) {
      const pt = (u,v)=>p(.22+n*.44+u*.026,38.27-v*.109,-.155);
      const a=+path[r-2], h=+path[r-1], c=+path[r], k=+path[r+1], l=Math.hypot(c-a,k-h);
      if(l<.5) continue;
      const x=(k-h)*.94/l, y=(a-c)*.65/l;
      b.quad('glow:#fffbef',pt(a+x,h+y),pt(c+x,k+y),pt(c-x,k-y),pt(a-x,h-y));
    }
  });
  const [x,,z]=p(-.68,0,-.17);
  sign(x,9.94,z,3.6,1.7,'','A | X','transparent','#ebe7df',-.214);
  sign(x,8.13,z,6.1,.84,'','ARMANI EXCHANGE','transparent','#c5c4ca',-.214);
  for(let n=0;n<10;n++) {
    const d=-3.6+n*.355, y=n*.156;
    for(let i=-3;i<3;i++) {
      wall('stone:#393948',i*.5,(i+1)*.5,y,.156,d);
      ledge('stone:#686777',i*.5,(i+1)*.5,y+.156,d,n===9?3.3:d+.355);
    }
  }
}
