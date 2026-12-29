import * as T from './vendor/three.module.min.js';
import { mesh, lambert, Batch, mats } from './scenery.js';

const level = 0.27;
const tau = Math.PI * 2;

function channels(parent, water, maps) {
  const b = new Batch();
  mats.poolTile = lambert(0x5b8581, maps.faience);
  const positions = [],
    indices = [],
    uv = [];
  function basin(x, z, w, d, folded) {
    const l = x - w / 2,
      r = x + w / 2,
      n = z - d / 2,
      s = z + d / 2;
    // Nothing goes across the top of the basin. The water has a clear
    // 17 cm of depth and is 9 cm below the stone coping on every edge.
    b.floor('poolTile', x, z, w, d, 0.097, 0.96);
    for (const sign of [-1, 1]) {
      b.box('limestone', x, 0.066, z + sign * (d / 2 + 0.129), w + 0.52, 0.294, 0.26);
      b.box('limestone', x + sign * (w / 2 + 0.129), 0.066, z, 0.26, 0.294, d - 0.004);
      if (folded) {
        const q = z + sign * (d / 2 - 0.022);
        b.quad(
          'limestone',
          [x - 0.78, 0.194, z],
          [x + 0.78, 0.194, z],
          [x + 0.78, 0.67, q],
          [x - 0.78, 0.67, q],
        );
        b.wall('limestone', [x - 0.78, q], [x + 0.78, q], 0.15, 0.52);
        for (const a of [-0.78, 0.78]) {
          b.quad('limestone', [x + a, 0.194, z], [x + a, 0.67, q], [x + a, 0.18, q], [x + a, 0.194, z]);
        }
      }
    }
    if (!folded) b.box('limestone', x - w * 0.4, 0.106, z, 0.34, 0.51, d - 0.006);
    const i = positions.length / 3;
    positions.push(l, level, s, r, level, s, r, level, n, l, level, n);
    indices.push(i, i + 1, i + 2, i, i + 2, i + 3);
    uv.push(0, 0, w, 0, w, d, 0, d);
  }
  for (const side of [-1, 1])
    for (let i = 0; i < 8; i++) {
      const x = -76 - i * 20;
      basin(x, -0.021 * x + side * 5, 10, 1.96, false);
    }
  for (let i = 0; i < 9; i++) {
    const x = 41 + i * 8.6;
    basin(x, -0.021 * x, 5.65, 3.28, true);
  }
  b.finish(parent);
  const g = new T.BufferGeometry();
  g.setIndex(indices);
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  const channel = new T.ShaderMaterial({
    vertexShader: water.vertexShader,
    fragmentShader: water.fragmentShader,
    uniforms: water.uniforms,
    defines: { RILL: 1 },
  });
  mesh(parent, g, channel);
}

// Reflect the tower and sky through the water plane. Compute only when
// the camera moves, and animate the ripples independently of that pass.
export function makeFountain(parent, maps, software) {
  const basin = new T.Group();
  basin.position.set(-56.5, 0, 1.3);
  parent.add(basin);
  const rim = new T.LatheGeometry(
    [
      [10.06, 0.067],
      [9.98, 0.14],
      [9.65, 0.16],
      [9.19, 0.47],
      [8.93, 0.48],
      [8.86, 0.42],
      [8.86, 0.083],
    ].map(([x, y]) => new T.Vector2(x, y)),
    128,
  );
  const uv = rim.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 20, uv.getY(i) * 0.45);
  mesh(basin, rim, lambert(0xfffaf0, maps.stone)).castShadow = true;
  const tiles = maps.faience.clone();
  tiles.repeat.set(28, 1);
  mesh(
    basin,
    new T.CylinderGeometry(8.852, 8.852, 0.15, 128, 1, true),
    lambert(0x87fcff, tiles),
    0,
    0.348,
  );
  const target = new T.WebGLRenderTarget(software ? 512 : 1024, software ? 320 : 640);
  const camera = new T.PerspectiveCamera();
  camera.layers.set(1);
  const matrix = new T.Matrix4();
  const clock = { value: 0 };
  const water = new T.ShaderMaterial({
    uniforms: {
      project: { value: matrix },
      mirror: { value: target.texture },
      time: clock,
      normalTex: { value: maps.normal },
      tiles: { value: maps.faience },
    },
    vertexShader: `
      varying vec4 projected;
      varying vec3 local,eye;
      varying vec2 metres;
      uniform mat4 project;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        eye=cameraPosition-p.xyz;
        local=position;
        metres=uv;
        projected=project*p;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader: `
      varying vec4 projected;
      varying vec3 local,eye;
      varying vec2 metres;
      uniform sampler2D normalTex,mirror,tiles;
      uniform float time;
      void main(){
        #ifdef RILL
          vec2 p=local.xz;
          vec2 span=vec2(local.x>0.?5.65:10.,local.x>0.?3.28:1.96);
          vec2 edge=min(metres,span-metres);
          float border=min(edge.x,edge.y);
          float r=length(metres-span*.5);
        #else
          vec2 p=local.xy;
          float r=length(p);
          float border=8.86-r;
        #endif
        vec2 uv=projected.xy/projected.w*.5+.5;
        vec3 view=normalize(eye);
        vec2 wave=vec2(sin(p.x*5.+p.y*3.2+time*1.2),sin(p.y*7.-p.x*4.+time));
        vec2 swirl=texture2D(normalTex,p*.11+time*.011+wave*.008).xy-.5;
        float fade=1.-smoothstep(8.,40.,length(eye));
        vec2 ripples=vec2(sin(r*15.-time*2.7)+sin(p.y*21.+p.x*7.+time),
          sin(p.x*19.+time*2.+p.y*6.)+sin(r*9.+time*1.7));
        vec2 slope=(.0019*wave+.0015*ripples+swirl*.039)*(.13+.87*fade);
        vec3 normal=normalize(vec3(slope.x*6.,1.,slope.y*6.));
        float facing=clamp(dot(view,normal),0.,1.);
        float fresnel=.025+.92*pow(1.-facing,4.4);
        vec3 col=texture2D(mirror,clamp(uv+slope*vec2(1.7,2.6),.001,.999)).rgb;
        vec2 bed=p+(.17*view.xz)/(facing+.55)+slope*5.;
        vec3 grout=texture2D(tiles,bed*.75).rgb;
        float caustic=pow(.5+.5*sin(bed.x*14.+wave.y*3.+time)*cos(bed.y*11.+time),3.);
        vec3 base=(vec3(.075,.143,.12)+grout*.31)*(.65+.39*caustic);
        col=mix(base,col,fresnel);
        col+=vec3(1.,.92,.76)*pow(max(0.,dot(normal,normalize(view+normalize(vec3(-.83,.67,-.55))))),180.);
        col*=.32+.68*smoothstep(0.,.18,border);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`,
  });
  const pool = mesh(basin, new T.CircleGeometry(8.88, 128), water, 0, level, 0);
  pool.rotation.x = -Math.PI * 0.5;
  channels(parent, water, maps);
  const drops = [];
  let seed = 127;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 21; i++) {
    const a = (i / 20) * tau,
      r = i < 20 ? 5.76 : 0;
    const h = i < 20 ? 1.36 + 0.5 * Math.cos(a * 4) : 2.48;
    for (let j = 0; j < (i === 20 ? 2100 : 730); j++) {
      drops.push(a, r, h * (0.45 + 0.56 * random()), random(), random() - 0.5, random() - 0.5);
    }
  }
  const g = new T.BufferGeometry(),
    attrs = new T.InterleavedBuffer(new Float32Array(drops), 6);
  g.setAttribute('position', new T.InterleavedBufferAttribute(attrs, 3, 0));
  g.setAttribute('seed', new T.InterleavedBufferAttribute(attrs, 3, 3));
  const spray = new T.Points(
    g,
    new T.ShaderMaterial({
      uniforms: { time: clock },
      transparent: true,
      depthWrite: false,
      vertexShader: `
      uniform float time;
      attribute vec3 seed;
      varying float strength;
      void main(){
        float a=position.x;
        float t=fract(seed.x+time*(.79+seed.z*.23));
        float y=4.*t*(1.-t)*position.z;
        float r=position.y-t*(1.9+seed.z*.42);
        if(position.y<1.)r=t*.55*seed.y;
        vec3 q=vec3(r*cos(a),y+.275,r*sin(a))+vec3(seed.y,0.,seed.z)*t*t*.9;
        vec4 v=modelViewMatrix*vec4(q,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(36./max(.1,-v.z),1.,4.);
        strength=.30+.59*abs(seed.y);
      }`,
      fragmentShader: `varying float strength;void main(){
      gl_FragColor=vec4(.95,.97,1.,strength*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));}`,
    }),
  );
  spray.frustumCulled = false;
  basin.add(spray);
  let pose = '';
  return (scene, renderer, eye, t) => {
    clock.value = t * 0.001;
    if (
      Math.abs(eye.position.z - parent.position.z) > 146 ||
      Math.abs(eye.position.x - parent.position.x) > 320
    )
      return;
    const key = [
      scene.userData.sky,
      ...eye.position.toArray(),
      ...eye.quaternion.toArray(),
      eye.aspect,
      eye.fov,
    ].join();
    if (pose === key) return;
    pose = key;
    camera.position.copy(eye.position);
    camera.position.y = 2 * level - eye.position.y;
    camera.rotation.set(-eye.rotation.x, eye.rotation.y, 0, 'YXZ');
    camera.projectionMatrix.copy(eye.projectionMatrix);
    camera.updateMatrixWorld();
    matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const prev = renderer.getRenderTarget(),
      shadows = renderer.shadowMap.needsUpdate;
    renderer.shadowMap.needsUpdate = false;
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(prev);
    renderer.shadowMap.needsUpdate = shadows;
  };
}
