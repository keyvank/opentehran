// Sepid Pardaz, Balad gallery 5ykgH6hkKXZ2jj (Milad Noor, third floor, 35 & 38).
export const section = {
  title: 'Bakhtiari 110 · gold and diamond window', fa: 'ویترین طلا و جواهر بختیاری ۱۱۰',
  photos: [
    'https://balad.ir/p/جواهری-بختیاری-۱۱۰-tehran-nei-eivanak_jewelry-store-5ykgH6hkKXZ2jj/gallery',
    'https://cdn.balad.ir/crowd-images/all/original/23f03e0c49e84d448b554b8296caba71-ei_1694607386276.jpg', // poi_photo-1756701
    'https://cdn.balad.ir/crowd-images/all/original/589061931e234f6e8690a9480b108c2c-ei_1694607377996.jpg', // poi_photo-1756699
    'https://cdn.balad.ir/crowd-images/all/original/70bb777599e14cacb18722e865f32e2e-ei_1694607355320.jpg', // poi_photo-1756696
    'https://cdn.balad.ir/crowd-images/all/original/7d592e9f01e74b46b3e655e49f919434-ei_1694607320937.jpg', // poi_photo-1756695
    'https://cdn.balad.ir/crowd-images/all/original/dab45e7008194b85962fbaa303581875-ei_1694607270385.jpg', // poi_photo-1756693
  ],
  observed: 'Tall charcoal necklace forms above two ranks of smaller grey and ivory busts. Pendant pads, bangle strips and tagged rings fill the stepped trays. The consultation table has a glass case and two honeycomb-print chairs.',
  estimated: 'Widths and heights scaled from the chairs and ring mounts. Jewellery patterns simplified, chains thickened and the partly hidden stock repeated. Shop depth and relative placement of the wall case estimated.',
  camera: [.38,1.61,1.74], target: [0,1.24,0],
};

export function draw(b,sign) {
  const dark='fabric:#353343', grey='fabric:#686573', cream='fabric:#fff5e0', trim='metal:#d1b987';
  const gold='metal:#ffbd52', white='metal:#eceaff', bright='#fff9e7', glass='glass:#d6e8ed';
  const jewels=['#e5f4ff','#9e153f','#5b8c99','#ffcd70','#5256a2'], both=[-1,1];
  const box=(...args)=>b.box(...args);
  // Four bevels around a raised table, also used for the little stones on ring claws.
  function gem(x,y,z,r,i) {
    const rim=[[x,y+r*1.35,z],[x+r,y,z],[x,y-r*1.5,z],[x-r,y,z]];
    const face=rim.map(([u,v])=>[(u+x)/2,(v+y)/2,z+r*.56]);
    rim.forEach((v,j)=>b.quad([white,bright,i%2?gold:white,'#9b9091'][j],v,rim[(j+1)%4],face[(j+1)%4],face[j]));
    b.quad(jewels[i%5],...face);
  }
  function bust(x,y,z,w,h,i,cloth=grey) {
    b.lathe(cloth,x,z,y,[[.58*w,0],[w,.7*h],[.45*w,.86*h],[.45*w,.98*h],[.47*w,h],[0,h]],12,.58);
    // Piecewise shoulder radius follows the velvet form. Each drape has a bright
    // bevel along one edge and runs back up behind the sides of the collar.
    const metal=i%3===0?gold:white, band=i%4===0?.009:.005;
    function chain(t) {
      const v=.85-(.22+.055*(i%4))*(1-Math.pow(Math.abs(t),1.42));
      const u=.47*t, radius=v<.7?.58+.6*v:1-.55*(v-.7)/.16;
      return [x+w*u,y+h*v,z+.58*w*Math.sqrt(Math.max(0,radius*radius-u*u))+.002];
    }
    const hem=([u,v,s],d)=>[u,v-band*d,s+.002*d];
    for(let j=0;j<14;j++){
      const a=chain(j/7-1), c=chain((j+1)/7-1);
      b.quad(metal,a,c,hem(c,.7),hem(a,.7));
      b.quad(j%3===0?metal:bright,hem(a,.7),hem(c,.7),hem(c,1),hem(a,1));
    }
    if(i%4){
      const [,v,s]=chain(0), r=Math.min(.016,.14*w);
      gem(x,v-r-band*.45,s+.002,r,i%3?0:i);
      if(i%4===3) for(const side of both) {
        const [u,q,d]=chain(side*.36);
        gem(u,q-r,d+.002,r*.61,i);
      }
    }
  }
  function stock(x,y,z,i,ring) {
    const mat=i%3?white:gold, w=ring?.039:.069;
    box(i%7===0?cream:i%3?grey:dark,x,y,z,w,.028,w+.006);
    if(ring){
      const p=(j,d)=>[x+.012*Math.cos(j*Math.PI/6),y+.029+.012*Math.sin(j*Math.PI/6),z+d];
      for(let j=0;j<6;j++) b.quad(mat,p(j,-.003),p(j+1,-.003),p(j+1,.003),p(j,.003));
      b.quad(bright,[x-.005,y+.033,z-.008],[x+.005,y+.033,z-.008],[x+.009,y+.058,z-.015],[x-.001,y+.058,z-.015]);
      gem(x,y+.042,z+.002,.007,i);
    }else{
      for(const s of both) b.quad(mat,[x+s*.021,y+.029,z-.033],[x,y+.029,z],[x,y+.029,z+.004],[x+s*.024,y+.029,z-.033]);
      b.lathe(jewels[i%5],x,z+.009,y+.028,[[.009,0],[.011,.005],[.006,.011],[0,.011]],6);
    }
  }
  // Three adjoining cases, lower in the middle; each has a tall back row,
  // two banks of five smaller stands, and long bracelet boards down the aisles.
  for(let n=-1;n<=1;n++){
    const x=.91*n, base=n?.93:.85;
    box('metal:#b4a07e',x,.13,0,.906,base-.17,.9);
    box(dark,x,base-.04,0,.906,.04,.9);
    box(dark,x,base,-.19,.902,.135,.52);
    box(dark,x,base+.135,-.347,.9,.09,.204);
    for(const [v,s] of [[base-.012,.451],[base+.12,.071],[base+.21,-.244]]) box(trim,x,v,s,.894,.003,.003);
    bust(x,base+.225,-.35,.124,.442,7+n,grey);
    for(const side of both){
      bust(x+side*.274,base+.225,-.347,.109,.18,4+side+n);
      const a=x+side*.162;
      box(dark,a,base+.225,-.34,.048,.014,.046);
      box(trim,a,base+.239,-.34,.007,.13,.008);
      box(trim,a,base+.366,-.34,.068,.005,.009);
      for(const s of both) gem(a+s*.024,base+.352,-.335,.01,2+n);
    }
    for(let row=0;row<2;row++){
      const y=base+.135*row, z=.166-.33*row;
      for(let j=-2;j<=2;j++) bust(x+j*.169,y,z,j?.076:.088,j?.146:.156,10+3*n+row+j,j?grey:cream);
      for(const s of both){
        const a=x+s*.225;
        box(n===0?cream:grey,a,y,z+.168,.041,.019,.177);
        for(let j=0;j<13;j++) b.floor(j%3?gold:bright,a+s*.002*(j%2),z+.099+.012*j,.012,.011,y+.02);
      }
      for(let j=-5;j<=5;j++) for(let k=0;k<2;k++){
        const offset=j*.077;
        if(Math.abs(j)!==3) stock(x+offset,y,z+.132+.083*k,25+n*6+j+row*7+k,Math.abs(j)===5||j%2!==0&&k);
      }
    }
  }
}
