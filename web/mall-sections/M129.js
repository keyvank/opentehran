// Charsou's gallery, frames f1 (along the tables) and f2 (across the atrium).
// Also published as foodcourt2 and foodcourt at https://charsou.com/فودکورت-بازار-چارسو/
export const section = {
  title: 'Fifth-floor food hall · Mood Café and the communal tables',
  fa: 'فودکورت طبقهٔ پنجم، کافه مود و میزهای جمعی',
  photos: [
    'https://charsou.com/wp-content/uploads/2021/09/f1.jpg',
    'https://charsou.com/wp-content/uploads/2021/09/f2.jpg'
  ],
  observed: 'Long white tables meet dark square columns. Wire chairs have pads in groups of three; the four-tops by the glass rail have matching sets of coloured chairs. Mood’s black counter has a projecting lit cake case, four dark pendants and a timber backdrop next to the red serving bay.',
  estimated: 'A slice of the hall in the gallery photos. Heights and spacing scaled from diners and furniture; cropped outer bays, kitchen depth, food, menu graphics and light spill are approximations.',
  camera: [-2.94, 1.74, 4.12], target: [-2.04, 1.08, -1.73]
};

export function draw(b, sign) {
  const white='plaster:#f3f0e9', milk='#faf9f5', dark='metal:#212027', steel='metal:#a1a1a6', wire='metal:#48494e';
  const glass='glass:#c0d3d8', ice='glow:#d7eaff', light='glow:#fff6dd', red='#b71c29', wood='wood:#69432e';
  const box=(...a)=>b.box(...a), rod=(k,a,c,r)=>b.rod(k,a,c,r,r,4);
  const shade=(x,z,w,d,y=.003)=>b.floor('#a39b95',x,z,w,d,y);

  // Pale jointed paving and the lip of the gallery above the service apertures.
  box('concrete:#978e86',-2.7,-.22,-.75,16.2,.218,10.2);
  for(let i=0;i<18;i++) for(let j=0;j<17;j++)
    b.floor(['stone:#d3ccc5','stone:#d8d0ca','stone:#d4cec9'][(i*7+j*j)%3],-10.35+i*.9,-5.55+j*.6,.893,.595,0);
  box('plaster:#c2b9ae',-2.7,0,-5.74,16.2,7.6,.2);
  box(white,-2.7,2.64,-4.19,16.2,1.48,3.3);
  box(white,-2.7,7.55,-.75,16.2,.18,10.2);
  for(const x of [-10.68,-7.19,-2.69,4.44,5.28]) box(white,x,0,-4.12,.24,2.64,3.13);
  for(let i=0;i<15;i++){
    const x=-10.26+1.08*i;
    box(white,x,3.21,-2.52,1.073,.90,.05);
    for(const [z,y] of [[4.29,0],[-2.56,4.12]]){
      b.quad(glass,[x-.536,y,z],[x+.536,y,z],[x+.536,y+1.06,z],[x-.536,y+1.06,z]);
      box(steel,x-.54,y,z,.012,1.06,.02);
      box(wire,x,y+1.06,z,1.08,.046,.062);
      box(steel,x,y,z,1.08,.054,.04);
    }
  }
  for(const x of [-3.63,3.63]){
    box(wire,x,0,0,.79,7.56,.79);
    for(let i=0;i<5;i++) box('metal:#343541',x,i*1.51+.012,0,.8,1.495,.8);
    box(dark,x,0,0,.813,.073,.813);
  }
  for(const x of [-8,-4,0,4]) {
    b.disc(steel,x,1,7.48,.46,.46,.08,24);
    b.lathe(light,x,1,7.46,[[.001,0],[.433,0],[.433,.03]],24);
  }

  // Recessed serving line; the black cake cabinet sits proud of the counter.
  for(const [x,w,k,top] of [[-8.99,3.36,wood,milk],[-4.94,4.26,red,milk],[.875,6.89,'#1c191c',dark],[4.86,.6,wire,milk]]){
    shade(x,-2.77,w,.76);
    box(dark,x,0,-2.99,w,.11,.73); box(k,x,.065,-2.98,w,.9,.79);
    box(top,x,.965,-2.965,w+.014,.088,.87);
  }
  for(let i=0;i<10;i++) box(wood,.82,i*.259,-4.88,4.98,.25,.16);
  box(dark,-2.16,.025,-4.77,.76,2.38,.67);
  for(const x of [-2.34,-1.98]) box(wire,x,.42,-4.42,.321,1.835,.034);
  for(const x of [1.86,2.57]){
    box(dark,x,1.72,-4.67,.73,.027,.29);
    b.lathe(milk,x,-4.65,1.747,[[.046,0],[.063,.11]],9);
    b.ball('#385433',x,1.88,-4.65,.079,.081,.078,7);
  }
  for(const [x,k] of [[-1.23,'#437e8b'],[-.48,'#a89372'],[.27,'#27262b']]){
    box(k,x,1.23,-4.76,.718,1.3,.063);
    for(let i=0;i<11;i++) box('#d7cdb7',x-.03,2.36-i*.096,-4.724,i%3===0?.34:.53,i%3===0?.031:.009,.008);
  }
  for(const x of [-1.7,-.21,1.28,2.77,-5.92,-3.96]){
    const r=x< -2?.245:.143;
    rod(dark,[x,1.93,-3.12],[x,2.64,-3.12],.009);
    b.lathe(x< -2?milk:wire,x,-3.12,1.78,[[r,0],[r*.9,.09],[.062,.193],[.04,.2],[.035,.25]],16);
    b.lathe(light,x,-3.12,1.787,[[.001,0],[r*.96,0]],16);
  }
  box(ice,.875,2.65,-2.485,1.16,.491,.104);
  for(const x of [.33,.875,1.42]) box(dark,x,2.678,-2.422,.018,.411,.026);
  for(const y of [2.67,2.883,3.102]) box(dark,.875,y,-2.422,1.11,.019,.026);
  for(const [y,en,fa] of [[3,'MOOD','مود'],[2.778,'C A F E','کافه']]){
    sign(.6,y,-2.4,.51,.19,'',en,'transparent','#15161f');
    sign(1.145,y,-2.4,.51,.2,fa,'','transparent','#15161f');
  }
  for(const [w,d,z,k,y] of [[2.34,.88,-2.02,'#c7c4c6',.002],[1.84,.77,-2.17,'#c8d4e4',.004],[1.39,.67,-2.3,'#d4e3fb',.006]])
    b.floor(k,.08,z,w,d,y);
  box(dark,.08,.19,-2.48,1.43,.55,.44); box(steel,.08,.27,-2.413,1.39,.39,.61);
  for(let i=0;i<7;i++) box(wire,.46,.33+i*.036,-2.1,.48,.012,.014);
  for(const y of [.65,.98,1.34]){
    box(y>1?dark:ice,.08,y,-2.44,1.41,.039,.672);
    box(ice,.08,y-.012,-2.097,1.38,.02,.018);
  }
  for(const x of [-.61,.77]){
    box(glass,x,.689,-2.44,.009,.65,.64);
    for(const z of [-2.76,-2.115]) box(steel,x,.646,z,.019,.709,.022);
  }
  b.quad(glass,[-.6,.69,-2.106],[.76,.69,-2.106],[.76,1.34,-2.106],[-.6,1.34,-2.106]);
  for(const y of [.69,1.02,1.38]) for(const [x,k] of [[-.35,'#9b5031'],[.08,'#f1bd76'],[.51,'#623927']]){
    b.disc(milk,x,-2.34,y,.16,.154,.014,10);
    b.lathe(k,x,-2.34,y+.014,[[.114,0],[.118,.074],[.108,.082]],10);
    b.disc(y<1?'#e68487':'#fff0d9',x,-2.34,y+.096,.109,.109,.018,10);
    b.disc('#bf2b36',x-.04,-2.33,y+.114,.026,.026,.027,7);
  }
  box(steel,3.72,1.054,-3.31,.83,.5,.49); box(dark,3.72,1.13,-3.04,.78,.27,.15);
  for(const x of [3.51,3.73,3.95]) rod(steel,[x,1.42,-2.94],[x+.086,1.4,-2.81],.024);
  box('#28a6ac',4.08,1.055,-2.79,.32,.21,.23);
  for(const x of [2.18,-3.28]){
    box(dark,x,1.054,-2.97,.28,.155,.235); box(dark,x,1.199,-2.93,.34,.256,.07);
    box(ice,x,1.23,-2.889,.273,.186,.018);
  }

  // The neighbouring red hatch, illuminated menu panels and blue drinks cooler.
  box('#901821',-4.94,2.64,-2.505,4.26,.52,.085);
  sign(-5.96,2.9,-2.452,1.65,.46,'','Zhillemo','transparent','#fffaf0');
  box('glow:#ffc2dc',-4.69,2.804,-2.447,.75,.19,.04);
  box(light,-4.69,.073,-2.57,.82,.884,.05);
  box('#ed5092',-4.69,.247,-2.538,.54,.54,.021);
  box(red,-4.94,0,-4.77,4.27,2.64,.2); box(milk,-4.94,1.29,-4.62,3.21,.82,.14);
  box(dark,-4.94,1.355,-4.534,3.08,.69,.05); box(steel,-4.94,1.639,-4.47,3.05,.048,.29);
  for(const x of [-5.94,-4.94,-3.94]){
    box(light,x,2.124,-4.52,.958,.485,.08);
    for(let i=0;i<3;i++) b.ball(['#dc852e','#c13c1d','#dbad59'][i],x-.26+i*.26,2.34,-4.48,.138,.123,.032,7);
    for(let i=0;i<4;i++) box(steel,x-.31+i*.197,1.395,-4.481,.158,.092,.078);
  }
  box('#173477',-8.56,.06,-4.73,1.47,2.17,.72);
  for(const x of [-8.916,-8.204]){
    box(ice,x,.19,-4.361,.63,1.82,.031);
    for(let i=0;i<5;i++){
      box(steel,x,.22+i*.34,-4.23,.636,.03,.228);
      for(let j=0;j<4;j++) b.disc(['#3077aa','#6ea44a','#d5ac42','#cd412c','#569993'][i],x-.22+j*.146,-4.23,.25+i*.34,.052,.055,.26,7);
    }
    box(glass,x,.19,-4.11,.65,1.82,.012);
  }

  // Chair-local coordinates keep the bow in the backs on all four sides.
  function chair(x,z,dx,dz,k,mesh=false){
    const p=(u,y,v)=>[x+dz*u+dx*v,y,z-dx*u+dz*v], frame=mesh?wire:k;
    const back=(u,h)=>p(u,.46+.365*h-.024*h*Math.abs(u/.21)**4,.206+.057*h-.89*u*u);
    for(const [color,r,h] of [['#b4aca5',.287,.004],['#958e89',.215,.006]])
      for(const s of [-1,1]) b.quad(color,p(-r,h,0),p(r,h,0),p(r*.61,h,r*s*.84),p(-r*.61,h,r*s*.84));
    for(const i of [-1,1]){
      for(const j of [-1,1]) rod(frame,p(i*.197,.009,j*.199),p(i*.172,.444,j*.163),mesh?.01:.018);
      if(mesh) rod(frame,p(i*.197,.011,-.2),p(i*.197,.011,.2),.01);
      rod(frame,p(i*.176,.432,.161),back(i*.205,1),mesh?.009:.015);
    }
    if(mesh){
      b.disc(wire,x,z,.411,.224,.205,.022,10); b.disc(k,x,z,.433,.214,.199,.027,10);
      for(let i=-5;i<=5;i++) b.quad(wire,back(i*.034,0),back(i*.034+.005,0),back(i*.034+.005,1),back(i*.034,1));
    }else box(k,x,.416,z,.426,.044,.426);
    const segments=mesh?3:6;
    for(let i=0;i<segments;i++){
      const u=-.21+i*.42/segments,v=u+.42/segments;
      rod(frame,back(u,1),back(v,1),mesh?.008:.013);
      if(mesh) for(let j=1;j<7;j++) b.quad(wire,back(u,j*.146),back(v,j*.146),back(v,j*.146+.014),back(u,j*.146+.014));
      else b.quad(k,back(u,.35),back(v,.35),back(v,1),back(u,1));
    }
  }
  const pads=['#ff895c','#477b79','#b6cb38'];
  for(const [mid,n] of [[-7.26,9],[0,9],[4.67,2]]){
    const w=mid>0?1.27:6.455;
    shade(mid,0,w,.7); box(wire,mid,.717,0,w,.042,.62); box(milk,mid,.759,0,w,.046,.788);
    for(let i=0;i<=Math.ceil(n/3);i++) box(dark,mid+(w-.29)*(i/Math.ceil(n/3)-.5),0,0,.07,.718,.46);
    for(let i=0;i<n;i++) for(const s of [-1,1]) chair(mid+(i-(n-1)/2)*w/n,.556*s,0,s,pads[Math.floor(i/3)],true);
  }
  // Child's chair parked at the column.
  for(const i of [-1,1]) for(const j of [-1,1]) rod(steel,[-3.63+i*.24,.01,.77+j*.26],[-3.63+i*.139,.624,.77+j*.13],.017);
  box(red,-3.63,.559,.73,.322,.07,.32); box(red,-3.63,.61,.565,.31,.29,.05); box(milk,-3.63,.708,.97,.45,.05,.255);
  for(const i of [-1,1]) box(red,-3.63+i*.143,.61,.742,.04,.098,.33);
  for(const [x,k] of [[-8.96,'#27312f'],[-6.44,'#309536'],[-3.92,'#ed4b23'],[-1.4,'#e1dfc2'],[1.12,'#27312f'],[3.64,'#319342']]){
    shade(x,2.22,.91,.89); box(dark,x,.008,2.22,.5,.041,.5); box(dark,x,.049,2.22,.099,.654,.099);
    box('#c9c4bd',x,.703,2.22,.78,.018,.78); box(milk,x,.721,2.22,.815,.047,.815);
    for(const [u,v] of [[1,0],[0,1],[-1,0],[0,-1]]) chair(x+u*.536,2.22+v*.536,u,v,k);
  }
  for(const [x,z,y,k] of [[-5.22,.02,.805,'#258f9e'],[-1.92,-.1,.805,pads[2]],[2.28,.116,.805,'#258f9e'],[-1.4,2.25,.768,'#553e37']]){
    box(k,x,y,z,.415,.019,.29); box(milk,x,y+.019,z,.37,.005,.252);
    b.disc('#f3e7d5',x-.055,z,y+.024,.106,.106,.02,10);
    b.disc('#d79544',x-.055,z,y+.044,.08,.08,.021,10);
    b.disc('#623927',x-.055,z,y+.065,.083,.083,.018,10);
    b.lathe('#d79544',x-.055,z,y+.083,[[.081,0],[.085,.016],[.057,.047],[.001,.051]],10);
    b.lathe(milk,x+.121,z-.05,y+.024,[[.033,0],[.045,.123],[.043,.133],[.001,.133]],10);
    rod('#c3423f',[x+.12,y+.154,z-.05],[x+.148,y+.231,z-.054],.004);
  }
}
