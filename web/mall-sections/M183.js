export const section = {
  title: 'Level 2 turn by units 214 and 218', fa: 'پیچ راهروی طبقهٔ دوم، کنار واحدهای ۲۱۴ و ۲۱۸',
  photos: [
    // Balad, Ghaem Mall, Tajrish — poi_photo-280027 (junction), poi_photo-280026 (guard detail).
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-613bc3030e114ccb866e38d1a6afe54f.png',
    'https://cdn.balad.ir/crowd-images/all/original/47dyqRwkHAfNDn-572dd4bce6764d1d839c69132b6cc4b5.jpg'
  ],
  observed: 'The walk turns under a suspended black directory with a red 2. Brown glass guards with paired bright rails, gold and green hanging tags, a silver panel grid over a rolled gold edge, the black LOUIS VUITTON window lettering at 214 and a projecting white corner at 218.',
  estimated: 'Widths and heights scaled from the guards and people. The angle of the turn, shop depths and continuation of the opening are approximate. Neighbouring levels are shallow backdrops; small print, display outfits and pendant designs are simplified.',
  camera: [-1.62,1.64,6.37], target: [.94,2.28,.14]
};

export function draw(b,sign) {
  const white='plaster:#faf8f3', edge='stone:#edeae4', chrome='metal:#c7c7c4', steel='metal:#807e7b';
  const dark='metal:#242229', black='#13131a', light='glow:#fffdf1', brass='metal:#d9aa62', pane='glass:#d7e7e9';
  const box=(...a)=>b.box(...a), rod=(...a)=>b.rod(...a);
  function down(x,z,y=3.36) {
    b.disc(steel,x,z,y-.016,.117,.117,.018,12);
    b.disc(light,x,z,y-.021,.096,.096,.009,12);
  }
  // Two parallel walks fold around an open elbow. Keep the soffits white right down the cut.
  for (const [x0,x1,z0,z1] of [[-3.6,-.8,-.8,7.6],[.8,5.6,.8,7.6],[-3.6,5.6,-4.6,-.8]]) {
    const x=(x0+x1)/2,z=(z0+z1)/2;
    box(white,x,-.4,z,x1-x0,.39,z1-z0); box(white,x,3.36,z,x1-x0,.4,z1-z0);
    b.floor('#bab8b4',x,z,x1-x0,z1-z0,-.005);
    for(let i=0;i<Math.floor((x1-x0+.01)/.6);i++) for(let j=0;j<Math.floor((z1-z0+.01)/.4);j++)
      b.floor(['stone:#ecebea','stone:#e7e6e4','stone:#eaeae9'][(i*7+j*j)%3],x1-.3-i*.6,z1-.2-j*.4,.597,.397,0);
  }
  box(white,0,3.36,5.96,1.6,.4,3.28);
  box(white,1,7.12,1.5,9.2,.22,12.2); box(edge,1,-3.96,1.5,9.2,.2,12.2);
  for(const z of [-1.89,.12,2.15,4.18,6.21]) {
    down(-1.72,z); if(z>1) down(1.7,z);
  }
  for(const x of [.55,2.45,4.35]) down(x,-1.72);
  for(const z of [-1,1.4,3.8]) down(0,z,7.12);
  b.disc(white,1.063,1.36,3.311,.088,.088,.05,12); b.ball(dark,1.063,3.311,1.36,.055,.063,.055,8);
  box('#695d53',5.55,-3.76,-1.86,.1,10.88,5.48);
  for(const y of [-3.76,3.76]) {
    box('#49404a',1,y,-2.36,9.2,3.36,.1);
    for(const x of [-2.4,-1.2,0,1.2,2.4,3.6,4.8]) {
      box(x===0?'#34292b':'#9e8e7c',x,y+.16,-2.27,1.14,2.19,.1);
      box(light,x,y+2.25,-2.208,1.09,.046,.026);
      box(dark,x,y+2.36,-2.24,1.18,.34,.16);
    }
    for(const x of [-2.7,2.7]) box('#b3aaa4',x,y,3.7,.1,3.36,7.8);
  }
  // Bronze-tinted infill in a steel shoe, square uprights and twin tubular rails.
  function guard(y,x,z,dx,dz,n,skip=false) {
    const w=dx||.12,d=dz||.12,m=x+dx/2,p=z+dz/2;
    box(edge,m,y,p,w,.046,d);
    if(!y) b.floor('stone:#c8c4c0',m,p,w+.075,d+.075,.003);
    for(const [h,r] of [[1.035,.037],[.861,.021],[.103,.017]])
      rod(chrome,[x,y+h,z],[x+dx,y+h,z+dz],r,r,10);
    box('#f5f4ed',m-(dz?.032:0),y+1.05,p+(dx?.032:0),dx||.006,.007,dz||.006);
    for(let i=0;i<=n;i++) {
      const a=x+i*dx/n,c=z+i*dz/n;
      if((i || !skip) && !(i===n && z===4.41)) {
        box(steel,a,y+.045,c,.052,1.033,.052); box(chrome,a,y+.046,c,.091,.069,.091);
        box(chrome,a,y+1.002,c,.079,.081,.079);
        if(!y) for(const h of [.145,.746]) box(chrome,a,h,c,dx?.115:.061,.039,dz?.115:.061);
      }
      if(i<n) box('glass:#694434',a+dx/(2*n),y+.116,c+dz/(2*n),dx/n||.014,.73,dz/n||.014);
    }
  }
  for(const y of [0,3.76]) {
    const end=y?4.41:7.52;
    guard(y,-.89,-.89,0,end+.89,y?5:8); guard(y,-.89,-.89,6.4,0,6,true);
    guard(y,.89,.89,0,end-.89,y?3:6); guard(y,.89,.89,4.62,0,4,true);
  }
  guard(3.76,-.89,4.41,1.78,0,2,true);

  // End bay: three pools of light, eight inset panels and a four-part curved valance.
  box(dark,-.62,0,-3.78,3.96,3.36,.4);
  for(let i=0;i<4;i++) {
    const x=-2.03+i*.94;
    box('metal:#939ba2',x,2.56,-3.55,.928,.764,.08); box('metal:#869099',x,2.12,-3.55,.928,.426,.08);
    for(let j=0;j<6;j++) {
      const arc=t=>[2.12+.223*Math.cos(t*Math.PI/6),-3.54+.26*Math.sin(t*Math.PI/6)];
      const a=arc(j),c=arc(j+1);
      b.quad('metal:'+['#fff2c3','#edcf96','#d7ad71','#bc9059','#9b6b43','#745234'][j],
        [x-.465,...a],[x+.465,...a],[x+.465,...c],[x-.465,...c]);
    }
    box('#ede9e2',x,.04,-3.55,.935,1.846,.1);
    if(i<3) {
      down(x+.47,-3.26);
      for(const s of [-1,1]) for(let j=0;j<3;j++) {
        const q=x+.47+s*.006,z=-3.505+j*.002,tip=2.77+j*.2;
        b.quad(['#9ca8b0','#aab8bf','#c8d6db'][j],[q,3.31,z],[q+s*.063,3.31,z],
          [q+s*(.321-.106*j),tip,z],[q,tip,z]);
      }
    }
  }
  for(let j=0;j<11;j++) box('#d7d4d0',-.62,.22+j*.14,-3.495,3.76,.011,.012);
  box(dark,-.04,0,-3.19,.92,2.08,.12); box(brass,-.04,1.83,-3.12,.86,.036,.02);
  for(let i=0;i<12;i++) {
    const point=t=>[-.04+.305*Math.cos(t),1.31+.29*Math.sin(t),-3.115];
    rod(brass,point(i*.4),point(i*.4+.4),.012,.012,5);
  }
  // Black suspended level marker with amber pictograms.
  for(const x of [-1.14,-.27]) rod(steel,[x,3.26,-.906],[x,3.36,-.906],.008);
  box(dark,-.7,2.836,-.906,1.56,.441,.074); box('#511b18',-1.25,2.86,-.865,.407,.39,.012);
  sign(-1.25,3.054,-.852,.29,.357,'','2','transparent','#ff7b32');
  for(const x of [-1,-.65,-.3]) box(steel,x,2.862,-.865,.008,.39,.01);
  function icon(x,points) {
    const pt=([a,h])=>[x+a,3.035+h,-.849];
    for(let i=1;i<points.length;i++) rod('glow:#e3a65b',pt(points[i-1]),pt(points[i]),.013,.013,6);
  }
  icon(-.826,[[-.128,-.02],[-.07,-.02],[.065,.12],[.13,.12]]); icon(-.85,[[0,.013],[0,.126]]);
  icon(-.475,[[-.086,0],[-.086,.164],[.086,.164],[.086,0],[-.086,0]]); icon(-.475,[[0,0],[0,.16]]);
  icon(-.12,[[-.1,-.04],[-.1,.077],[0,.19],[.1,.077],[.1,-.04]]);
  for(const x of [-.825,-.475]) for(const y of [2.91,2.957]) box(brass,x,y,-.854,.175,.012,.014);

  // Faceted diamond crowns and hanging roundels, repeated along the slot.
  for(const [x,y,z,green] of [[0,3.68,-.64],[0,3.82,.92],[0,3.91,2.45],[1.83,3.045,.04,true]]) {
    const face=green?'#90b93b':'#e5b755',rim=green?'#548136':'#865126';
    rod(steel,[x,y+.22,z],[x,7.12,z],.005,.005,5);
    rod(rim,[x,y,z-.02],[x,y,z+.016],.236,.236,20);
    rod(face,[x,y,z+.016],[x,y,z+.024],.222,.222,20);
    box(rim,x,y-.259,z,.465,.101,.063); box(face,x,y-.251,z+.014,.447,.083,.045);
    b.quad(face,[x-.19,y+.277,z+.034],[x-.12,y+.354,z+.034],[x+.12,y+.354,z+.034],[x+.19,y+.277,z+.034]);
    b.quad(face,[x-.19,y+.277,z+.034],[x+.19,y+.277,z+.034],[x+.012,y+.112,z+.034],[x-.012,y+.112,z+.034]);
    for(const s of [-1,1]) {
      rod(rim,[x+s*.173,y+.277,z+.04],[x,y+.124,z+.04],.006,.006,5);
      rod(rim,[x+s*.144,y+.28,z+.04],[x,y+.169,z+.04],.005,.005,5);
      box(rim,x+s*.109,y-.219,z+.04,.139,.009,.006);
    }
    if(!green && z>0) sign(x,y,z+.032,.395,.185,'طلا و جواهر','','transparent','#5a2a12');
  }

  // Shop 214, looking into a lit black menswear window across the turn.
  box('#26242a',4.38,0,4.2,.16,3.36,6.8); box(dark,3.47,0,.865,1.8,2.5,.13);
  box(white,3.45,2.47,4.2,1.9,.89,6.8); box(edge,2.49,2.58,4.2,.09,.19,6.8);
  box(dark,2.435,2.845,2.19,.1,.497,1.2); box('#814433',2.378,3.11,2.19,.02,.027,.311);
  box(black,2.63,2.22,2.61,.24,.25,3.58); box(light,2.79,2.201,2.23,.54,.028,2.42);
  box(dark,3.15,0,2.23,1.1,.134,2.56); box(pane,2.623,.135,2.23,.012,2.089,2.45);
  for(const z of [1,3.46,4.41]) box(dark,2.64,.01,z,.154,2.22,.079);
  box('wood:#b77942',2.72,0,4.57,.28,2.47,.245);
  sign(2.435,2.68,2.19,.31,.169,'','214','transparent','#201d1c',-Math.PI/2);
  sign(2.499,2.349,2.23,1.73,.19,'','LOUIS VUITTON','transparent','#e5c193',-Math.PI/2);
  function form(x,z,shirt,pants,cuff) {
    const top='fabric:'+shirt,leg='fabric:'+pants;
    b.lathe(top,x,z,1.05,[[.13,0],[.107,.172],[.134,.431],[.12,.529],[.055,.565]],10,1.66);
    b.disc(cuff,x,z,1.61,.085,.099,.049,10); b.disc(black,x,z,1.658,.067,.067,.064,10);
    for(const s of [-1,1]) {
      const a=z+s*.114,c=z+s*.268;
      rod(leg,[x,1.097,z+s*.09],[x,.63,a],.106,.084,8); rod(leg,[x,.63,a],[x,.221,a],.084,.072,8);
      b.disc(black,x-.065,a,.134,.149,.063,.091,10);
      rod(top,[x,1.512,z+s*.201],[x-.06,.992,c],.081,.058,8);
      rod(cuff,[x-.06,.994,c],[x-.065,.948,c],.058,.052,8);
      b.quad(cuff,[x-.07,1.625,z+s*.06],[x-.137,1.527,z+s*.124],[x-.145,1.308,z],[x-.143,1.49,z]);
    }
    for(let j=0;j<3;j++) box(chrome,x-.125,1.142+j*.08,z,.013,.012,.012);
  }
  form(2.99,1.53,'#bcceda','#b2a898','#e1e4db'); form(3.06,2.28,'#242c38','#151a23','#dee3e9');
  form(2.99,3.038,'#464656','#23222a','#ded7d1');
  for(const z of [1.048,3.4]) box(chrome,2.638,.135,z,.028,2.06,.02);
  for(let i=0;i<5;i++) box(i%2?'fabric:#c9cbd1':'fabric:#343443',2.797,.135+i*.062,1.945,.265,.059,.322);
  for(const h of [.89,1.41,1.96]) {
    box(steel,4.065,h,2.95,.49,.034,3.72); box(light,3.825,h-.022,2.95,.02,.02,3.72);
  }

  // Projecting return at 218; white corner wraps both faces above the glazing.
  box(white,3.56,2.36,-3.59,4.08,1,2.02); box(edge,3.51,2.42,-3.54,4.18,.145,2.12);
  box('#36313a',3.56,0,-4.51,4.08,2.36,.18); box(dark,1.571,0,-2.65,.134,2.36,.136);
  box(dark,2.55,2.829,-2.536,1.24,.39,.102); box(brass,2.55,2.927,-2.476,.57,.018,.02);
  sign(2.55,2.673,-2.56,.34,.18,'','218','transparent','#1e1b1a');
  box(pane,1.541,0,-3.55,.018,2.36,1.73); box(pane,2.45,0,-2.643,1.62,2.36,.018);
  box(dark,1.997,0,-3.47,.87,.134,1.61); form(1.919,-3.113,'#f5f2e7','#2d2c30','#e7e5df');
  box(light,2.95,2.305,-2.921,2.8,.051,.172);
  rod(chrome,[2.27,1.97,-3.43],[5.49,1.97,-3.43],.022);
  for(let i=0;i<16;i++) {
    const x=2.44+i*.18,cloth='fabric:'+['#292b35','#e5d6be','#671e2d','#c6bdab','#23202a','#393648'][i%6];
    rod(steel,[x,1.97,-3.43],[x,1.8,-3.43],.013);
    b.lathe(cloth,x,-3.43,.88,[[.083,(i%3)*.07],[.066,.56],[.081,.831],[.026,.96]],7,3.41);
    rod(cloth,[x,1.705,-3.63],[x-.061,1.085+(i%3)*.07,-3.725],.063,.054,7);
  }
  box('stone:#e0cdb7',-3.08,2.42,2,.96,.94,11.2); box(edge,-3.545,0,2,.11,2.42,11.2);
  box(edge,-3.085,0,-3.63,.994,2.42,.09);
  box(pane,-2.664,0,2,.018,2.41,11.2);
  for(const z of [-3.57,-1.32,.93,3.18,5.43,7.58]) box(chrome,-2.646,0,z,.075,2.42,.045);
  for(const h of [.16,.91,1.66,2.37]) {
    box(edge,-3.09,h-.041,2,.74,.041,11.2); box(light,-2.743,h-.056,2,.038,.024,11.2);
    if(h<2) for(let j=0;j<16;j++) {
      const z=-3.285+j*.46,c=['#cab49e','#907464','#ded6cf','#434241','#b44759'][(j+Math.floor(h*3))%5];
      box('fabric:'+c,-3.043,h,z,.375,.148+(j%3)*.049,.366);
      box('fabric:'+c,-3.081,h+.148+(j%3)*.049,z,.318,.074,.331);
    }
  }
}
