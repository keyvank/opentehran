import * as T from './vendor/three.module.min.js';
import { graphic, lambert } from './scenery.js';

// Special stock for the central tables. Keep skin relief, stems and bloom
// in the shared meshes rather than creating scene nodes for individual fruit.
export function produceKit() {
  const shapes = {},
    materials = {};
  function skin(name, col, profile, spots, roughness) {
    const g = new T.LatheGeometry(
      profile.map((p) => new T.Vector2(...p)),
      13,
    );
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        z = pos.getZ(i),
        a = Math.atan2(x, z);
      const s = 1 + Math.cos(a * 5) * (0.022 + 0.033 * pos.getY(i));
      pos.setX(i, x * s);
      pos.setZ(i, z * s);
    }
    g.computeVertexNormals();
    shapes[name] = g;
    const map = graphic(256, 128, (c) => {
      const grad = c.createLinearGradient(0, 0, 0, 128);
      grad.addColorStop(0, '#45230b');
      grad.addColorStop(0.15, col);
      grad.addColorStop(0.63, col);
      grad.addColorStop(1, name === 'plum' ? '#9984ad' : '#66351d');
      c.fillStyle = grad;
      c.fillRect(0, 0, 256, 128);
      for (let i = 0; i < spots; i++) {
        c.fillStyle = name === 'apple' ? '#653c2090' : '#86260a56';
        c.fillRect((i * 97) % 256, 64 + Math.sin(i * 81.3) * 60, 1.3, 1.2);
      }
      if (name === 'orange') {
        c.fillStyle = '#653e0e';
        c.fillRect(0, 0, 256, 9);
      }
    });
    materials[name] = new T.MeshStandardMaterial({ map, roughness, bumpMap: map, bumpScale: 0.035 });
  }
  skin(
    'anar',
    '#ae1722',
    [
      [0, -0.96],
      [0.58, -0.91],
      [0.91, -0.56],
      [1, 0.09],
      [0.86, 0.63],
      [0.58, 0.87],
      [0.26, 0.91],
      [0.18, 0.72],
      [0, 0.69],
    ],
    230,
    0.42,
  );
  skin(
    'apple',
    '#ddcb5e',
    [
      [0, -0.8],
      [0.44, -0.91],
      [0.82, -0.57],
      [1, 0.15],
      [0.94, 0.55],
      [0.69, 0.86],
      [0.34, 0.9],
      [0, 0.66],
    ],
    680,
    0.47,
  );
  skin(
    'orange',
    '#ed7414',
    [
      [0, -0.96],
      [0.5, -0.87],
      [0.87, -0.5],
      [1, 0],
      [0.87, 0.55],
      [0.54, 0.87],
      [0.14, 0.99],
      [0, 0.86],
    ],
    3200,
    0.68,
  );
  skin(
    'persimmon',
    '#df4d11',
    [
      [0, -1],
      [0.71, -0.86],
      [1, -0.28],
      [0.98, 0.44],
      [0.77, 0.84],
      [0.46, 0.95],
      [0, 0.72],
    ],
    88,
    0.48,
  );
  skin(
    'plum',
    '#572452',
    [
      [0, -1],
      [0.71, -0.77],
      [0.94, -0.3],
      [1, 0.18],
      [0.77, 0.76],
      [0.46, 0.92],
      [0, 0.82],
    ],
    260,
    0.79,
  );
  skin(
    'bruised',
    '#9e953a',
    [
      [0, -0.84],
      [0.64, -0.83],
      [1, -0.13],
      [0.93, 0.62],
      [0.44, 0.94],
      [0, 0.55],
    ],
    1470,
    0.78,
  );
  for (const [name, col] of [
    ['calyx', 0x5b6924],
    ['crown', 0x732313],
  ]) {
    const g = new T.BufferGeometry(),
      v = [];
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const p = (angle, r, y) => [Math.cos(angle) * r, y, Math.sin(angle) * r];
      const leaf = name === 'calyx';
      v.push(
        ...p(a - 0.56, 0.21, 0),
        ...p(a + 0.56, 0.21, 0),
        ...p(a, leaf ? 0.73 : 0.29, leaf ? 0.089 : 0.33),
        ...p(a - 0.56, 0.21, 0),
        ...p(a, 0.12, -0.12),
        ...p(a + 0.56, 0.21, 0),
      );
    }
    g.setAttribute('position', new T.Float32BufferAttribute(v, 3));
    g.computeVertexNormals();
    shapes[name] = g;
    materials[name] = lambert(col);
  }
  shapes.aril = new T.SphereGeometry(1, 6, 5);
  materials.aril = new T.MeshPhysicalMaterial({
    color: 0xb00622,
    clearcoat: 1,
    roughness: 0.19,
    transparent: true,
    opacity: 0.84,
  });
  shapes.rind = new T.SphereGeometry(1, 14, 7, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  materials.rind = lambert(0xa51126);
  shapes.pith = new T.CylinderGeometry(0.96, 0.96, 0.08, 18);
  materials.pith = lambert(0xffde9d);
  // A ridged blade with a rolled tip. The vertex tint makes the fold read
  // as a vein even when the plant is backlit from the opposite counter.
  const blade=new T.PlaneGeometry(1,1,4,9),pos=blade.attributes.position,tones=[];
  for(let i=0;i<pos.count;i++){
    const u=pos.getX(i)*2,t=pos.getY(i)+.5;
    const edge=(1+Math.cos(t*28)*.14)*Math.sin(Math.PI*t)**.68;
    pos.setXYZ(i,u*edge,.98*t-.28*t**6,.39*t**3+.117*Math.abs(u)*edge);
    const tint=(u===0?1.28:.76)+.23*t;
    tones.push(tint,tint,tint*.8);
  }
  blade.setAttribute('color',new T.Float32BufferAttribute(tones,3));blade.computeVertexNormals();
  shapes.herb=blade;
  materials.herb=new T.MeshStandardMaterial({color:0xb1b598,side:T.DoubleSide,roughness:.66,vertexColors:true});
  shapes.dew=new T.SphereGeometry(1,6,4);
  materials.dew=new T.MeshPhysicalMaterial({color:0xbcecd8,transparent:true,opacity:.68,roughness:.07,clearcoat:1});
  shapes.cucumber=new T.CapsuleGeometry(.22,1.3,4,9);
  materials.cucumber=lambert(0x35621f);
  shapes.gourd=new T.TorusGeometry(.144,.058,8,18,Math.PI);
  materials.gourd=lambert(0xff9b24);
  return { shapes, materials };
}

export function greens(b,add,p,box,beam,centre,base){
  const y=base+.094;
  const seed=n=>Math.sin(57.21*n+16.02);
  const ball=(x,r,h,s,c,rot=[0,0,0])=>add('fruit',p(x,r,h),s,new T.Color(c),rot);
  const leaf=(x,r,h,length,width,angle,tilt,color)=>{
    add('herb',p(x,r,h),[width,length,length],new T.Color(color),[tilt,angle,.35*seed(x*100)]);
  };
  // Woven trays at the customer edge, green bunches spreading over the lip.
  for(let i=0;i<5;i++){
    const x=centre-1.28+i*.64;
    box(b,'earth',p,x,.9,y,.624,.58,.094);
    for(let n=0;n<3;n++)beam(b,'kraft',p(x-.31,1.2,y+.04+n*.041),p(x+.31,1.2,y+.04+n*.041),.026,.028);
    for(let n=0;n<12;n++)box(b,'brownCrate',p,x-.3+n*.052,1.193,y,.017,.024,.17);
    if(i<2){
      for(let j=0;j<4;j++){
        const d=x-.222+j*.149;
        for(let l=0;l<12;l++){
          const a=d+.022*seed(l);
          beam(b,'leaf',p(a,1.17,y+.138),p(a+.043*seed(l+7),.91,y+.19),.008,.009);
          leaf(a,.94,y+.182,.218+.063*seed(l),i?.044:.028,l*2.39,-1+.65*seed(l+j),i?0x389041:0x528a23);
        }
        box(b,i?'red':'azure',p,d,1.047,y+.119,.081,.017,.087);
        for(let l=0;l<5;l++)add('dew',p(d+.046*seed(l+j),.785+.065*seed(j*l),y+.296+.035*seed(l)),[.006,.005,.006]);
      }
    }else if(i===2){
      for(let j=0;j<22;j++){
        const d=x+.234*seed(j),z=.877+seed(j+21)*.17;
        ball(d,z,y+.162,[.04,.061,.04],0xce1a43);
        leaf(d,z,y+.2,.32,.052,j*2.39,1.13+.44*seed(j),0x6ab238);
      }
    }else if(i===3){
      for(let n=0;n<5;n++){
        const a=x-.245+n*.12;
        for(let i=0;i<6;i++){
          const d=a+.024*seed(i),h=y+.178+.023*seed(i+2);
          beam(b,'ivory',p(d,1.18,h),p(d,1,h+.015),.013,.018);
          beam(b,'leaf',p(d,1,h+.015),p(d+.07*seed(i*13),.609,h+.133),.011,.016);
          for(let j=0;j<3;j++)beam(b,'ivory',p(d,1.18,h),p(d+seed(j+i)*.013,1.24,h-.014*j),.002,.003);
        }
        box(b,'red',p,a,.985,y+.162,.083,.012,.075);
      }
    }else{
      for(let j=0;j<26;j++)add('cucumber',p(x+(j%5-2)*.108,.78+.22*(j%2),y+.15+.051*Math.floor(j/10)),[.128,.134,.128],0xffffff,[1.27+.11*seed(j),.58*seed(j+12),.41*seed(j+2)]);
    }
  }
  for(let j=0;j<4;j++){
    const x=centre-.02+j*.368;
    box(b,'brownCrate',p,x,.341,y,.36,.33,.15);
    add('gourd',p(x,.341,y+.356),[.9,1,1],0xffffff,[0,.12*seed(j),Math.PI]);
    for(let i=0;i<10;i++){
      const a=i*Math.PI/10;
      ball(x+.081*Math.cos(a),.38,y+.35-.085*Math.sin(a),[.011,.017,.007],0xffdea1,[0,0,a]);
    }
  }
  for(let i=0;i<5;i++){
    const x=centre-1.374+i*.283;
    ball(x,.337,y+.235,[.139,.146,.14],0xc2dc75);
    for(let j=0;j<13;j++){
      const a=j*2.39;
      leaf(x+Math.sin(a)*.126,.337+.13*Math.cos(a),y+.113,.29,.098,a,.18+.18*seed(j),j%2?0x65a343:0x91bc4f);
    }
  }
}

export function juiceCounter(add, b, p, box, beam, x) {
  box(b, 'ivory', p, x, 1.15, 0.88, 1.08, 0.38, 0.064);
  for (const dx of [-0.35, -0.11, 0.12, 0.34]) {
    const u = x + dx;
    add('rind', p(u, 1.15, 1.021), [0.095, 0.079, 0.095]);
    add('pith', p(u, 1.15, 1.022), [0.095, 0.079, 0.095]);
    for (let i = 0; i < 46; i++) {
      const a = i * 2.39,
        r = 0.077 * Math.sqrt(i / 46);
      add('aril', p(u + r * Math.sin(a), 1.15 + r * Math.cos(a), 1.031), [0.01, 0.012, 0.008]);
    }
  }
  for (let i = 0; i < 4; i++) {
    const u = x + 0.64 + i * 0.23;
    beam(b, 'earth', p(u, 0.82, 2.88), p(u, 0.88, 2.43), 0.014);
    for (let j = 0; j < 5; j++) {
      const ang = j * 2.51;
      const q = [u + 0.07 * Math.sin(ang), 0.88 + 0.07 * Math.cos(ang), 2.71 - 0.048 * j];
      beam(b, 'leaf', p(u, 0.88, q[2] + 0.066), p(...q), 0.009);
      for (let k = 0; k < 12; k++) {
        const a = k * 2.39,
          scale = 0.018 + 0.006 * Math.sin(k * 17 + j);
        add(
          'fruit',
          p(q[0] + 0.038 * Math.cos(a), q[1] + 0.038 * Math.sin(a), q[2] - 0.009 * k),
          [scale, scale * 1.14, scale],
          new T.Color(i % 2 ? 0xa9b63b : 0x492139),
        );
      }
    }
  }
}
