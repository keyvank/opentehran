import * as T from './vendor/three.module.min.js';
import {mats,graphic,lambert} from './scenery.js';
import {beam} from './architecture.js';
import {photo} from './tajrish-materials.js';

// Small stock uses the same spatially culled instance batches as the fruit.
export function provisionKit(shapes,materials){
  const turned=(name,profile,material,n=12)=>{
    shapes[name]=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),n);
    materials[name]=material;
  };
  const glossy=(color,roughness,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide});
  for(const [name,color,roughness]of [
    ['kernel',0x78932a,.8],['shell',0xe8cda3,.83],['date',0x461e10,.21],
    ['raisin',0x71321e,.52],['berry',0xb21221,.45],['gaz',0xf3ebd7,.94],
  ]){
    shapes[name]=new T.SphereGeometry(1,7,5);materials[name]=glossy(color,roughness);
  }
  const sack=lambert(0xffe6bc,mats.tajribs.map);
  turned('sack',[[0,0],[.85,0],[1,.43],[.87,.9],[.97,1],[.85,1.04],[.76,.92]],sack,22);
  turned('roll',[[0,0],[1,0],[1,1],[0,1]],glossy(0x7d2010,.29));
  turned('bottle',[[0,0],[.95,.02],[1,.15],[1,.78],[.92,.88],[.71,.91],[.71,1],[.63,1],[.63,.88],[.87,.8]],mats.clear,20);
  for(const [id,tint]of [['brine',0x9ca237],['honey',0xb25709]]){
    const mat=glossy(tint,.21);
    mat.transparent=true;mat.opacity=id==='honey'?.92:.46;mat.depthWrite=false;
    turned(id,[[0,0],[1,0],[1,.97],[.96,1],[0,1]],mat);
  }
  turned('cap',[[.96,0],[1,.22],[1,.8],[.9,1],[0,1]],glossy(0xcba053,.34,.45));
  turned('cone',[[0,0],[.97,1],[1,.97],[.01,.04]],mats.ivory);
  turned('cup',[[0,0],[.68,0],[1,1],[.93,1],[.59,.07]],mats.ivory,32);
  const edge=shapes.cup.attributes.position;
  for(let i=0;i<edge.count;i+=2){edge.setX(i,edge.getX(i)*.863);edge.setZ(i,edge.getZ(i)*.863);}
  shapes.cup.computeVertexNormals();
  for(const [name,color]of [['sumac',0xa12f15],['turmeric',0xfbb014]]){
    const g=new T.ConeGeometry(1,1,32,14);
    const v=g.attributes.position;
    for(let i=0;i<v.count;i++){
      const x=v.getX(i),z=v.getZ(i);
      if(v.getY(i)>-.49)v.setY(i,v.getY(i)-.44*Math.exp(-32*((x+.1)**2+(z-.32)**2)));
    }
    g.computeVertexNormals();shapes[name]=g;materials[name]=lambert(color,mats.curb.map);
  }
  mats.saffron=lambert(0x8e1115);
  mats.stained=lambert(0xbc4836,mats.tajwood.map);
  mats.scalePan=glossy(0xbdb9b6,.26,.7);
  mats.scalePan.roughnessMap=mats.tajslab.roughnessMap;
  mats.scaleDigits=new T.MeshBasicMaterial({side:T.DoubleSide,map:graphic(512,96,c=>{
    c.fillStyle='#061610';c.fillRect(0,0,512,96);
    c.fillStyle='#84ff94';c.font='bold 54px monospace';c.textAlign='center';
    c.shadowBlur=8;c.shadowColor='#12cc6c';
    c.fillText('1.260  85  107',256,65);
  })});
  mats.cartonPrint=lambert(0xffffff,graphic(320,128,c=>{
    c.fillStyle='#ab833d';c.fillRect(0,0,320,128);
    c.fillStyle='#563211';c.font='bold 52px Vazir';c.textAlign='center';
    c.fillText('میوه ممتاز',160,78);
    c.strokeStyle='#523618';c.lineWidth=5;c.strokeRect(4,4,312,118);
  }));
}

function mound(add,p,x,r,y,type){
  for(let i=0;i<112;i++){
    const a=2.4*i,d=.238*Math.sqrt(i/111);
    const u=x+d*Math.cos(a),v=r+d*Math.sin(a),h=y+.154-.59*d;
    if(type==='kernel'){
      add('kernel',p(u,v,h),[.018,.021,.029],null,[0,a,.25]);
      for(const s of [-1,1])add('shell',p(u+.016*s,v,h),[.013,.028,.034],null,[.22,0,-s*.33]);
    }else if(type==='walnut'){
      add('fruit',p(u,v,h),[.024,.029,.03],new T.Color(0xac7336),[a,0,a]);
      add('shell',p(u,v,h+.011),[.012,.024,.024],null,[a+.09,0,0]);
      if(i%3===0)add('shell',p(u,v,h+.041),[.008,.004,.013],null,[a,.4,0]);
    }else add(type,p(u,v,h),[.021,.02,.027],null,[.2,a,.35]);
  }
}

export function spiceStand(b,p,add,box,m,r,y){
  // Two ranks of stock: open sacks and red drawers facing the customer,
  // delicate pastries behind, with powder bowls on the upper step.
  box(b,'tajwood',p,m,r+.86,y,3.8,.59,.22);
  for(let i=0;i<6;i++){
    const x=m+(i-2.5)*.62,v=r+.266;
    if(i===2){
      for(let j=0;j<4;j++)for(let n=0;n<3;n++){
        const u=x-.21+j*.14,d=r+.11+n*.156;
        box(b,'goldLight',p,u,d,y+.003,.124,.14,.026);
        for(let q=0;q<16;q++){
          const a=u+.027*Math.sin(q*13);
          beam(b,'saffron',p(a,d-.05,y+.033),p(a+.026*Math.cos(q*8),d+.045,y+.036),.005,.005);
        }
        box(b,'clear',p,u,d,y+.02,.13,.145,.045);
      }
    }else{
      if(i===3){
        box(b,'stained',p,x,v,y,.577,.54,.24);
        box(b,'bronze',p,x,r-.006,y+.12,.074,.042,.037);
      }else add('sack',p(x,v,y),[.286,.279,.27]);
      const type=['kernel','walnut',null,'berry','raisin','kernel'][i];
      mound(add,p,x,v,y+.268,type);
      if(i===4){
        add('bowl',p(x,v,y+.33),[.087,.064,.125],null,[.19,.25,.44]);
        beam(b,'steel',p(x+.01,v,y+.35),p(x+.178,v+.104,y+.519),.032);
      }
    }
    const z=r+.84,h=y+.227;
    if(i<2){
      for(let j=0;j<4;j++){
        box(b,'ivory',p,x-.21+j*.136,z,h+.016,.121,.46,.017);
        for(let n=0;n<5;n++)add('date',p(x-.21+j*.136,z-.19+n*.091,h+.058),[.054,.031,.033]);
      }
    }else if(i<4){
      for(let j=0;j<4;j++)for(let n=0;n<3;n++){
        const v=x-.189+j*.13,d=z-.15+n*.15;
        add('cup',p(v,d,h),[.063,.052,.063]);
        add('gaz',p(v,d,h+.051),[.044,.033,.043]);
      }
    }else{
      for(let j=0;j<5;j++){
        const u=x-.22+j*.11;
        add('roll',p(u,z-.19,h+.055),[.052,.39,.052],null,[Math.PI/2,0,0]);
        for(let n=0;n<6;n++)box(b,'clear',p,u,z-.16+.065*n,h,.117,.069,.11+.018*Math.sin(n));
      }
    }
  }
  box(b,'tajwood',p,m,r+1.36,y-.08,3.8,.56,.41);
  for(let j=0;j<4;j++){
    const x=m-.87+j*.56;
    add('bowl',p(x,r+1.36,y+.33),[.26,.185,.266]);
    add(j%2?'sumac':'turmeric',p(x,r+1.36,y+.575),[.231,.23,.232],null,[0,Math.PI,0]);
  }
}

export function preserves(add,p,x,r,y,i){
  const honey=i%3===0;
  add('bottle',p(x,r,y),[.108,.333,.108]);
  add('cap',p(x,r,y+.319),[.087,.042,.087]);
  add(honey?'honey':'brine',p(x,r,y+.014),[.098,.213+.049*Math.sin(i*17),.098]);
  if(!honey)for(let k=0;k<6;k++){
    const a=k*2.39;
    add('fruit',p(x+.051*Math.sin(a),r+.049*Math.cos(a),y+.104),[.023,.081,.023],new T.Color(i%2?0x719923:0xae4a1f),[.224,a,.17]);
  }
}

export function counterTools(b,p,add,box,x,r,y,side){
  box(b,'scalePan',p,x,r,y+.201,.596,.449,.037);
  for(let j=0;j<13;j++){
    const a=x+.23*Math.cos(j*2.4);
    beam(b,'chrome',p(a,r-.128,y+.24),p(a-.043,r+.046,y+.24),.0014,.002);
  }
  const u=x+.07;
  const a=p(u-.197,r+.077,y+.6),t=p(u+.197,r+.077,y+.6);
  const c=p(u+.197,r+.077,y+.725),d=p(u-.197,r+.077,y+.725);
  if(side>0)b.quad('scaleDigits',t,a,d,c);else b.quad('scaleDigits',a,t,c,d);
  box(b,'clear',p,u,r+.067,y+.59,.42,.012,.15);
  box(b,'iron',p,x,r+.51,y,.45,.28,.14);
  for(let j=0;j<5;j++){
    const a=x-.15+j*.051;
    b.quad('ivory',p(a,r+.403,y+.15),p(a+.094,r+.42,y+.15),p(a+.076,r+.61,y+.152),p(a-.021,r+.6,y+.159));
    for(let l=0;l<7;l++)beam(b,'metal',p(a,r+.456+l*.014,y+.158),p(a+.04,r+.458+l*.014,y+.158),.002);
  }
  box(b,'tajwood',p,x,r+.78,y,.29,.2,.17);
  for(let j=-1;j<2;j++)add('cone',p(x+.067*j,r+.78,y+.085),[.067,.309,.069],null,[0,0,-.22*j]);
  const z=r+.2;
  beam(b,'metal',p(x,z,2.95),p(x,z,2.25),.025);
  beam(b,'metal',p(x,z,2.25),p(x+.104,z,2.34),.023);
  for(let j=0;j<6;j++){
    const a=x+.012*j,d=z-.018*j;
    for(const s of [-1,1])beam(b,'clear',p(x+.04,z,2.28),p(a+.12*s,d,2.13),.04);
    b.quad('clear',p(a-.182,d,1.79),p(a+.192,d+.034,1.81),p(a+.126,d,2.16),p(a-.12,d,2.14));
  }
}

export function trolley(b,p,box,x,r){
  for(const s of [-1,1]){
    const u=x+s*.28;
    beam(b,'red',p(u,r,.29),p(u,r+.35,1.54),.048);
    beam(b,'iron',p(u,r+.35,1.54),p(u,r+.2,1.64),.068);
    for(let j=0;j<14;j++){
      const rim=(k,h)=>p(u+h,r+.14*Math.sin(k*Math.PI/7),.34+.14*Math.cos(k*Math.PI/7));
      b.quad('iron',rim(j,-.046),rim(j+1,-.046),rim(j+1,.046),rim(j,.046));
      for(const v of [-.046,.046])b.quad('metal',rim(j,v),rim(j+1,v),p(u+v,r,.34),p(u+v,r,.34));
    }
  }
  for(let j=0;j<4;j++)beam(b,'red',p(x-.28,r+j*.086,.35+j*.32),p(x+.28,r+j*.086,.35+j*.32),.046);
  box(b,'chrome',p,x,r-.143,.24,.68,.39,.061);
}
