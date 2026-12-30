// Small, indexed lofts. Part drawings are in mm, including the grain UVs.
import * as T from '../vendor/three.module.min.js';
import { BodyBatch } from '../garage/batch.js';

export const tau = 2 * Math.PI;
export const mix = (a, b, t) => a + (b - a) * t;
export const clamp = x => Math.max(0, Math.min(1, x));
export const bell = x => Math.exp(-x * x);
export const oval = (a, b = a, n = 32) => Array.from({length: n}, (_, i) =>
  [a * Math.cos(tau * i / n), b * Math.sin(tau * i / n)]);

export function round(w, h, r, n = 4) {
  const out = [];
  r = Math.min(r, w * .499, h * .499);
  for (let k = 0; k < 4; k++) {
    const x = (w / 2 - r) * (k === 0 || k === 3 ? 1 : -1);
    const y = (h / 2 - r) * (k < 2 ? 1 : -1);
    for (let j = 0; j <= n; j++) {
      const a = (k + j / n) * tau / 4;
      out.push([x + r * Math.cos(a), y + r * Math.sin(a)]);
    }
  }
  return out;
}

export function spline(points, n = 4, closed = true) {
  const curve = new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)), closed);
  const path = curve.getPoints(n * (points.length - (closed ? 0 : 1)));
  if (closed) path.pop();
  return path.map(p => p.toArray());
}

// Each subassembly draws into the same buffers as its parent. In addition
// to geometry, carry hand-authored cavity falloff across the section rings.
export class Mould extends BodyBatch {
  matrix = new T.Matrix4();

  at(x, y, z, rx = 0, ry = 0, rz = 0) {
    const b = new Mould();
    b.parts = this.parts;
    b.matrix.makeRotationFromEuler(new T.Euler(rx, ry, rz)).setPosition(x, y, z);
    b.matrix.premultiply(this.matrix);
    return b;
  }

  put(m, tint, g, shade) {
    g.applyMatrix4(this.matrix);
    const p = this.part(m);
    p.rgb ??= [];
    const c = new T.Color(tint);
    const {position,normal}=g.attributes;
    const reflect=m.normalMap || (m.isMeshStandardMaterial && m.roughness<.5 && !m.emissiveMap);
    const v=new T.Vector3(),n=new T.Vector3();
    for (let i = 0; i < g.attributes.position.count; i++) {
      let k = shade ? shade[i] : 1;
      let light=0;
      if(reflect) {
        // Bake diffuse bounce from the open sky through the two side
        // windows, and a broader reflected windscreen on the satin vinyl.
        n.fromBufferAttribute(normal,i);
        v.fromBufferAttribute(position,i).normalize();
        if(v.dot(n)>0)n.negate();
        v.reflect(n);
        const side=bell((v.y-.31)*3.2)*bell((v.z-.14)*2.1);
        const front=bell((v.y-.26)*2.6)*bell((v.z+.88)*4);
        const edge=.34+.66*bell((n.y-.67)*2.2);
        k*=.82+.37*clamp(n.y-.48*n.x+.23);
        light=(side*.57+front*.86)*edge*k;
      }
      p.rgb.push(c.r*(k+light),c.g*(k+light*1.12),c.b*(k+light*1.22));
    }
    super.add(m, g);
  }

  finish() {
    const group = super.finish();
    for (const mesh of group.children) {
      mesh.geometry.setAttribute('color',
        new T.Float32BufferAttribute(this.parts.get(mesh.material).rgb, 3));
      mesh.receiveShadow = false;
    }
    this.parts.clear();
    return group;
  }

  // f returns [x,y,z,ambient occlusion,grain u,grain v]; duplicate a seam
  // for UV continuity but weld its two normals.
  grid(m, tint, nx, ny, f, closed = false) {
    const pos = [], uv = [], idx = [], shade = [];
    for (let j = 0; j <= ny; j++) {
      for (let i = 0; i <= nx; i++) {
        const [x,y,z,s=1,u=i/nx,v=j/ny] = f(i/nx, j/ny, i, j);
        pos.push(x,y,z);
        shade.push(s);
        uv.push(u,v);
        const a = (nx + 1) * j + i, b = a + nx + 1;
        if (i < nx && j < ny) idx.push(a,a+1,b,b,a+1,b+1);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    if (closed) {
      const normal = g.attributes.normal, a = new T.Vector3(), b = new T.Vector3();
      for (let j = 0; j <= ny; j++) {
        const l = j * (nx + 1), r = l + nx;
        a.fromBufferAttribute(normal, l).add(b.fromBufferAttribute(normal, r)).normalize();
        normal.setXYZ(l, a.x, a.y, a.z);
        normal.setXYZ(r, a.x, a.y, a.z);
      }
    }
    this.put(m, tint, g, shade);
  }

  // The convention for section lists is [x scale, y scale, depth, shading,
  // optional y-offset, optional x-offset].
  loft(m, tint, loop, rings, map = (x,y,z,s) => [x,y,z,s,x/88,y/88]) {
    this.grid(m, tint, loop.length, rings.length - 1, (u,v,i,j) => {
      const [x,y] = loop[i % loop.length];
      const [a,b,z,s=1,dy=0,dx=0] = rings[j];
      return map(x*a+dx, y*b+dy, z, s, u, v);
    }, true);
  }

  face(m, tint, loop, z, w, h, uv = [0,0,1,1]) {
    const g = new T.ShapeGeometry(new T.Shape(loop.map(p => new T.Vector2(...p))));
    const tex = g.attributes.uv;
    for (let i=0; i<tex.count; i++) {
      const x = tex.getX(i), y = tex.getY(i);
      tex.setXY(i, (x/(w || 88) + .5)*uv[2]+uv[0], (y/(h || 88)+.5)*uv[3]+uv[1]);
    }
    this.put(m,tint,g.translate(0,0,z));
  }

  pad(m, tint, loop, depth, bevel = .08) {
    const k = 1 - bevel;
    this.loft(m, tint, loop, depth<6?
      [[1,1,-depth,.26],[1,1,-depth*.25,.8],[k,k,0]]:
      [[1,1,-depth,.31],[1,1,-depth*.27,.8],[k+.57*bevel,k+.57*bevel,-depth*.06],[k,k,0]],
      (x,y,z,s,u,v)=>[x,y,z,s,(x+z*.37)/88,(y+z*.61)/88]);
    this.face(m, tint, loop.map(([x,y])=>[x*k,y*k]), 0);
  }

  rect(m, tint, x,y,z, w,h,d, r=2) {
    if(Math.min(w,h)<2.1) {
      this.solid(m,tint,x,y,z-d/2,w,h,d);
      return;
    }
    this.at(x,y,z).pad(m,tint,round(w,h,r,r<1.6?1:r<6?2:4),d,Math.min(.2,2*r/Math.max(w,h)));
  }

  disc(m, tint, x,y,z, r,d, sides=24) {
    this.at(x,y,z).pad(m,tint,oval(r,r,sides),d);
  }

  tube(m, tint, points, r, closed = false, sides = 6) {
    const path = new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)), closed);
    const segments=points.length*(points.length>=16?1:2);
    this.put(m, tint, new T.TubeGeometry(path, segments, r, sides, closed));
  }

  solid(m, tint, x,y,z, w,h,d) {
    this.put(m,tint,new T.BoxGeometry(w,h,d).translate(x,y,z));
  }

  ball(m, tint, x,y,z, w,h,d) {
    this.put(m,tint,new T.SphereGeometry(1,18,9).scale(w,h,d).translate(x,y,z));
  }
}

export function print(w,h,paint) {
  const canvas = document.createElement('canvas');
  canvas.width=w; canvas.height=h;
  paint(canvas.getContext('2d'),w,h);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

// Tileable pebbled vinyl: the gap between the two closest pores defines
// the pressed grain. Retain some tonal noise even on the coarser mip levels.
function grain() {
  const size=256, cells=46, height=new Float32Array(size*size);
  let seed=206;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const seeds = Array.from({length:cells*cells},()=>[rand(),rand(),rand()]);
  const map=print(size,size,c=>{
    const a=c.createImageData(size,size);
    for (let i=0;i<height.length;i++) {
      const u=(i%size)*cells/size, v=Math.floor(i/size)*cells/size;
      let first=8, second=8, pore=0;
      for(let y=Math.floor(v)-1;y<=Math.floor(v)+1;y++) {
        for(let x=Math.floor(u)-1;x<=Math.floor(u)+1;x++) {
          const [sx,sy,t]=seeds[(y+cells)%cells*cells+(x+cells)%cells];
          const d=(x+sx-u)**2+(y+sy-v)**2;
          if (d<first) { second=first; first=d; pore=t; }
          else if (d<second) second=d;
        }
      }
      const ridge=1-Math.exp(-7*(second-first));
      height[i]=ridge*.68+pore*.26+rand()*.16;
      const tone=164+57*height[i]+41*rand();
      a.data[4*i]=a.data[4*i+1]=a.data[4*i+2]=tone;
      a.data[4*i+3]=255;
    }
    c.putImageData(a,0,0);
  });
  const data = new Uint8ClampedArray(size*size*4);
  for (let i=0;i<height.length;i++) {
    const x=i%size, y=Math.floor(i/size);
    const dx=height[y*size+(x+1)%size]-height[y*size+(x+size-1)%size];
    const dy=height[(i+size)%height.length]-height[(i+height.length-size)%height.length];
    data[4*i]=128-110*dx;data[4*i+1]=128-110*dy;
    data[4*i+2]=244;data[4*i+3]=255;
  }
  const normalMap=new T.DataTexture(new Uint8Array(data.buffer),size,size);
  normalMap.flipY=true;
  normalMap.generateMipmaps=true;
  normalMap.minFilter=T.LinearMipmapLinearFilter;
  normalMap.magFilter=T.LinearFilter;
  normalMap.needsUpdate=true;
  map.wrapS=map.wrapT=normalMap.wrapS=normalMap.wrapT=T.RepeatWrapping;
  return {map,normalMap,normalScale:new T.Vector2(.58,.58)};
}

export function standard(roughness,metalness=0,opts={}) {
  return new T.MeshStandardMaterial({roughness,metalness,vertexColors:true,
    side:T.DoubleSide,envMapIntensity:.54,...opts});
}

export function finishes() {
  const pebble=grain();
  const textile=print(128,128,c=>{
    const data=c.createImageData(128,128);
    let seed=97;
    for(let i=0;i<data.data.length;i+=4) {
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const tone=182+49*seed/4294967296;
      data.data[i]=data.data[i+1]=data.data[i+2]=tone;
      data.data[i+3]=255;
    }
    c.putImageData(data,0,0);
  });
  textile.wrapS=textile.wrapT=T.RepeatWrapping;
  const weave=print(128,128,c=>{
    c.fillStyle='#78787c'; c.fillRect(0,0,128,128);
    for(let i=0;i<32;i++) for(let j=0;j<16;j++) {
      c.fillStyle=(i+j)%2?'#d8d9dc':'#8c8f93';
      c.fillRect(i*4,j*8,4,8);
      c.fillStyle='#ffffff38'; c.fillRect(i*4,j*8,1,7);
    }
  });
  weave.wrapS=weave.wrapT=T.RepeatWrapping;
  weave.repeat.set(2.7,2.7);
  return {
    dash: standard(.48,.03,pebble),
    grip: standard(.4,.055,pebble),
    cloth: standard(.96,0,{map:textile,envMapIntensity:.15}),
    abs: standard(.38,.035),
    dark: standard(.94,0,{envMapIntensity:.04}),
    trim: standard(.37,.32,{map:weave,envMapIntensity:.76}),
    chrome: standard(.18,.79,{envMapIntensity:1.13}),
    paint: standard(.23,.41,{envMapIntensity:1}),
    ink: new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),
    lamp: standard(.27,.08,{emissive:0xd30903}),
    red: standard(.24,.24,{emissive:0xee1707}),
  };
}
