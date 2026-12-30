export const section = {
  title: 'Charsou · folded lattice above the suspended receivers',
  fa: 'چارسو · پوستهٔ مشبک بالای گوشی‌های آویخته',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/22f28856fc214d568477b8ffaca9a9d6-1MyZuCOW2WCTLz.jpg', // Balad poi_photo-832714
    'https://cdn.balad.ir/crowd-images/all/original/21f32541b9654469af684c7368383d3d-image_pickerddcb4f5f-2c2e-48a4-9adf-5de323bb761d.jpg', // poi_photo-3118155
    'https://cdn.balad.ir/crowd-images/all/original/e32d9df12d7b43d9868d272969efe364-1MyZuCOW2WCTLz.jpg', // poi_photo-832716
    'https://cdn.balad.ir/crowd-images/all/original/dbdc22b548514abaa794c6f3821b3b24-image_pickera6b67248-e5d1-497e-a271-f9fdaefe7421.jpg', // poi_photo-3118156
    'https://cdn.balad.ir/crowd-images/all/original/3c66fcc45b92426f849d387208c97ac2-image_pickere716d7e9-5b3d-4be7-9b7d-2ca6c39b7770.jpg', // poi_photo-3241835
    'https://cdn.balad.ir/crowd-images/all/original/10a3bb1b49014bf6a16a239c60255718-1MyZuCOW2WCTLz.jpg', // poi_photo-832725
    'https://cdn.balad.ir/crowd-images/all/original/4f34ad40a0374e8287050767428786ca-1MyZuCOW2WCTLz.jpg' // poi_photo-832693
  ],
  observed: 'Seven projecting bays, three courses high. Large cut rosettes, narrow vertical pleats and horizontal bands change places from square to square. The mesh turns under the overhang. The blue glass crosses it at an angle; three yellow telephone receivers hang below.',
  estimated: 'Raised street view. Bay pitch, folds, rail depths and setbacks scaled from the glazing. The finest perforations are grouped into crossed strips; side wings and lower shopfronts are cut short and LED content reduced to colour.',
  camera: [2.05, 4, 10.25], target: [0, 12.9, 0]
};

export function draw(b, sign) {
  const W = 4.2, H = 4.8, edge = 3.5 * W, foot = 9.6;
  const ivory = 'metal:#eee5d6', sand = 'metal:#d4c8b7', shade = 'metal:#867a6d';
  const joint = 'metal:#2b363d', iron = 'metal:#474339', black = 'metal:#191d21';
  const face = (k,l,r,a,h,z) => b.quad(k,[l,a,z],[r,a,z],[r,h,z],[l,h,z]);

  // The glass grid runs on a different bearing from the metal skin.
  const plane = x => -.128 * (x + edge);
  b.box(joint,-3,0,-7.7,42,33.4,4);
  function curtain(l,r,y,rows,upper) {
    const pane = (k,L,R,B,T,d) => b.quad(k,[L,B,plane(L)+d],[R,B,plane(R)+d],
      [R,T,plane(R)+d],[L,T,plane(L)+d]);
    const blue = upper ? ['#7797b2','#89a6bf','#92acc2','#7d9bb4'] : ['#30454e','#52656b','#6d8388','#43575d'];
    pane(joint,l,r,y,y+rows*.8,-.028);
    for (let j=0; j<rows; j++) {
      const a = y+j*.8;
      for (let x=l; x<r; x+=1.5) {
        const i = Math.floor(4+1.4*Math.cos(x*.43+j*.34)+.65*Math.sin(j*3+x*2)) % 4;
        pane(!upper && j<6 ? '#20353c' : blue[i],x+.022,x+1.478,a+.019,a+.781,0);
      }
      pane('metal:#627b8a',l,r,a+.021,a+.039,.006);
    }
    pane(upper ? 'glass:#a7c7e5' : 'glass:#6697ab',l,r,y,y+rows*.8,.02);
  }
  curtain(-24,18,22.2,14,true);
  curtain(-24,-3,0,13,false);
  curtain(3,18,0,13,false);
  b.rod(joint,[-24,33.87,plane(-24)+.26],[18,33.87,plane(18)+.26],.03,.03,5);
  for (let x=-24;x<=18;x+=1.5)
    b.rod(joint,[x,33.36,plane(x)],[x,33.87,plane(x)+.26],.019,.019,4);

  // G = coarse wheel; g = wheel behind deeper fins; R = half-pitch wheel.
  // H, D, V and F are the banded, tight, dark and pleated meshes respectively.
  const quilt = ['VGFFHRV','FHDRgGF','gFVgDHF'];
  b.box(iron,-2.1,foot+.1,-3.11,33.6,12.5,5.18);
  function cassette(x,y,type) {
    const point = (u,v,z) => [x+W*u,y+H*v,z];
    function band(k,u,v,U,V,t,z) {
      const s=t/(2*Math.hypot(U-u,V-v)), a=(V-v)*s, c=(u-U)*s;
      b.quad(k,point(u+a,v+c,z),point(U+a,V+c,z),point(U-a,V-c,z),point(u-a,v-c,z));
    }
    for (let j=0;j<4;j++) {
      const a=y+j*H/4;
      if (a<22.2) face(j%2 ? '#58534e' : '#413e3a',x,x+W,a,a+1.19,-.49);
      face(iron,x,x+W,a+.01,a+.085,-.19);
      face(type==='H' ? ivory : sand,x,x+W,a,a+.027,.004);
      for (let n=0;n<5;n++) face(shade,x+.06+n,x+.107+n,a+.024,a+.085,.007);
    }
    // Standing folds: the cut face, the sunlit arris and the return catch different light.
    function fold(u,w,d) {
      b.quad(shade,point(u-w,0,-.015),point(u,0,d),point(u,1,d),point(u-w,1,-.015));
      b.quad(sand,point(u+w*.34,0,d),point(u+w,0,-.015),point(u+w,1,-.015),point(u+w*.34,1,d));
      face(ivory,x+W*u,x+W*(u+.34*w),y,y+H,d);
    }
    if ('GgR'.includes(type)) {
      const n=type==='R' ? 8 : 4;
      for (let i=0;i<n;i++) for (let j=0;j<n;j++) {
        const cut = (a,c,d,e,z) => band(ivory,(i+.5+a)/n,(j+.5+c)/n,(i+.5+d)/n,(j+.5+e)/n,.068/n,z);
        // Six spokes continue into the adjacent cell. A notched twelve-sided
        // ring leaves a second, smaller set of lozenge openings between cells.
        for (let t=0;t<12;t++) {
          const a=t*Math.PI/6, c=a+Math.PI/6, r=t%2 ? .373 : .455, s=.828-r;
          cut(r*Math.cos(a),r*Math.sin(a),s*Math.cos(c),s*Math.sin(c),.012);
        }
        cut(-.5,0,.5,0,.014);
        for (const dir of [-1,1]) {
          cut(-.29*dir,-.5,.29*dir,.5,.017+dir*.001);
          if (n===4) for (const up of [-1,1]) cut(dir*.5,up*.21,dir*.285,up*.5,.009);
        }
      }
      const count=type==='g' ? 20 : 2*n;
      for (let i=0;i<count;i++) fold((i+.5)/count,.19/count,type==='g' ? .138 : .068);
      return;
    }
    // Clip long diagonal webs to a cassette; crossings sit on separate planes.
    const count=type==='D' ? 44 : type==='H' ? 29 : 24;
    for (let j=1-count;j<count;j++) {
      const lo=Math.max(0,-j/count), hi=Math.min(1,1-j/count);
      band(sand,lo,lo+j/count,hi,hi+j/count,.148/count,.011);
      band(type==='V' ? shade : ivory,lo,1-lo-j/count,hi,1-hi-j/count,.148/count,.014);
    }
    if (type==='H') {
      for (let i=0;i<42;i++) band(sand,(i+.5)/42,0,(i+.5)/42,1,.009,.021);
      for (let i=0;i<24;i++) {
        const v=i/24;
        b.quad(shade,point(0,v,0),point(1,v,0),point(1,v+.018,.085),point(0,v+.018,.085));
        band(i%6 ? sand : ivory,0,v+.018,1,v+.018,i%6 ? .006 : .016,.086);
      }
    } else for (let i=0;i<count;i++) fold((i+.5)/count,.36/count,type==='V' ? .055 : .11);
  }
  quilt.forEach((row,j) => [...row].forEach((type,i) => cassette(i*W-edge,foot+j*H,type)));
  // Cropped continuation to the left, right return and shadowed underside.
  for (let i=0;i<2;i++) for (let j=0;j<3;j++) {
    const x=-edge-W*(i+1), y=foot+H*j;
    face(shade,x,x+W,y,y+H,-.18);
    for (let k=0;k<36;k++) {
      const u=x+k*W/36, v=y+k*H/36;
      if ((i+j)%2) face(sand,u,u+.071,y,y+H,-.14);
      else face(sand,x,x+W,v,v+.087,-.14);
    }
  }
  for (let i=0;i<50;i++) {
    const z=-i*.114;
    b.quad(sand,[edge,foot,z],[edge,foot,z-.08],[edge,24,z-.08],[edge,24,z]);
  }
  b.box(black,0,foot+.04,-2.85,29.4,.09,5.7);
  for (let i=0;i<168;i++) {
    const x=i*.175-edge;
    b.quad('metal:#514b43',[x,foot,-5.7],[x+.075,foot,-5.7],[x+.075,foot,0],[x,foot,0]);
    b.quad(iron,[x,foot,-5.7],[x,foot,0],[x,foot+.08,0],[x,foot+.08,-5.7]);
  }
  // The displays stand forward of the glass on either side of the recess.
  for (const side of [-1,1]) {
    const x=6.5*side, z=plane(x)+.69;
    b.box(black,x,4.35,z-.59,7,5,1.14);
    b.box('metal:#949696',x,4.35,z,6.98,5,.075);
    face(black,x-3.32,x+3.32,4.56,9.12,z+.045);
    const led=['#2346a1','#175bcb','#166fdc','#0c87e8','#119ef1','#18aff6'];
    for (let i=0;i<12;i++) face('glow:'+led[Math.min(i,11-i)],x-3.31+i*.55,x-2.76+i*.55,5.21,8.79,z+.05);
    for (let i=0;i<32;i++) face('#2459b5',x-3.31,x+3.29,5.21+.11*i,5.22+.11*i,z+.054);
    b.box(joint,3*side,0,-3.04,.12,foot,5.28);
  }
  for (let i=0;i<=6;i++) b.box(black,i-3,0,-5.61,.045,foot,.12);
  for (let i=1;i<10;i++) b.box(black,0,i-.12,-5.61,6,.05,.12);
  face('glass:#537890',-3,3,0,foot,-5.53);
  sign(0,4.38,-5.46,5.35,.67,'بازار چارسو','','transparent','#e4efff',0);
  sign(12.1,3.54,plane(12.1)+.07,1.65,.53,'','Gplus','transparent','#cbecff',.127);
  const gold='metal:#ffb223';
  function phone(x,y,z,tilt) {
    const p=t => [x+.77*t,y+tilt*t+.175*(1-t*t),z+.12*t];
    for (let i=-3;i<3;i++) b.rod(gold,p(i/3),p((i+1)/3),.113,.113,7);
    for (const d of [-1,1]) {
      const [u,v,w]=p(d), a=p(.66*d);
      b.rod(iron,a,[a[0],foot,a[2]],.009,.009,4);
      b.rod(gold,[u,v+.05,w],[u,v-.2,w+.09],.16,.237,10);
      b.rod('metal:#995810',[u,v-.19,w+.09],[u,v-.21,w+.10],.165,.165,10);
    }
  }
  phone(-.87,7.61,-2.24,.26);
  phone(-.52,7.04,-1.34,-.16);
  phone(1.25,7.67,-1.99,-.48);
  b.box('stone:#868685',-3,-.17,-1,42,.17,14);
}
