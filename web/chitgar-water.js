import * as T from './vendor/three.module.min.js';
import { mesh, mats } from './scenery.js';
import { level, lake } from './chitgar-plan.js';

// Reflect the mountains, the distant skyline and waterfront models on
// layer 2, without rendering the road tiles or the lake into its own mirror.
export function lakeSurface(game, parent) {
  const { scene, renderer, camera: eye, software } = game;
  for (const o of [game.mountains, game.sun, game.hemi]) o.layers.enable(2);
  const mirror = new T.WebGLRenderTarget(software ? 512 : 1024, software ? 288 : 576);
  const camera = new T.PerspectiveCamera();
  camera.layers.set(2);
  const projection = new T.Matrix4();
  const normal = mats.rippleNormal;
  const water = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      mirror: { value: mirror.texture }, clock: { value: 0 }, projection: { value: projection },
      normalMap: { value: normal }, tint: { value: new T.Color() }, light: { value: new T.Color() },
    },
    vertexShader: `
      uniform mat4 projection;
      varying vec4 projected;
      varying vec3 eye;
      varying vec2 uvLake;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        eye=cameraPosition-p.xyz;
        uvLake=p.xz+vec2(16800.,5100.);
        projected=projection*p;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader: `
      uniform sampler2D mirror,normalMap;
      uniform vec3 tint,light;
      uniform float clock;
      varying vec4 projected;
      varying vec3 eye;
      varying vec2 uvLake;
      void main(){
        float distanceEye=length(eye);
        vec3 view=normalize(eye);
        vec2 p=uvLake;
        vec2 tide=vec2(.023,-.014)*clock;
        vec2 wind=texture2D(normalMap,p*.056+tide).xy-.5;
        vec2 chop=texture2D(normalMap,p.yx*.187-tide.yx).xy-.5;
        vec2 swell=texture2D(normalMap,p*.009-tide*.31).xy-.5;
        vec2 slope=(swell*.29+wind*.58+chop*.39);
        slope+=vec2(.008*sin(p.x*3.1+clock+chop.y*5.),.013*sin(p.y*8.+p.x*1.6-clock*2.+wind.x*7.));
        float farFade=1.-smoothstep(80.,660.,distanceEye);
        slope*=.23+.77*farFade;
        vec3 n=normalize(vec3(slope.x,1.,slope.y));
        float facing=clamp(dot(view,n),0.,1.);
        float fresnel=.12+.59*pow(1.-facing,4.);
        vec2 uv=projected.xy/projected.w*.5+.5;
        vec2 distortion=vec2(.069,.31)*slope;
        vec3 sky=texture2D(mirror,clamp(uv+distortion,vec2(.002),vec2(.998))).rgb;
        vec3 base=tint*(.72+1.6*slope.y+.18*swell.x);
        vec3 halfVector=normalize(view+normalize(vec3(-.84,.48,-.56)));
        float glint=pow(max(0.,dot(halfVector,n)),220.);
        vec3 color=mix(base,sky*vec3(.69,.85,.96),fresnel)+light*glint*2.;
        color+=light*.032*smoothstep(.15,.26,abs(slope.y));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`,
  });
  const shape = new T.Shape(lake.shore.map(([x, z]) => new T.Vector2(x, -z)));
  const pool = mesh(parent, new T.ShapeGeometry(shape), water, 0, level + 0.091, 0);
  pool.rotation.x = -Math.PI / 2;
  let pose = '', last = -Infinity;
  return t => {
    const key = scene.userData.sky;
    water.uniforms.clock.value = t / 1000;
    water.uniforms.tint.value.setHex({ day: 0x2d8197, sunset: 0x39536c, night: 0x071325 }[key]);
    water.uniforms.light.value.copy(mats.light.color).multiplyScalar(key === 'night' ? 0.018 : 1);
    const at = [key, ...eye.position.toArray(), ...eye.quaternion.toArray(), eye.aspect, eye.fov].join();
    if (at === pose && t - last < (software ? 450 : 85)) return;
    pose = at;
    last = t;
    camera.position.copy(eye.position);
    camera.position.y = 2 * pool.position.y - eye.position.y;
    camera.rotation.set(-eye.rotation.x, eye.rotation.y, 0, 'YXZ');
    camera.projectionMatrix.copy(eye.projectionMatrix);
    camera.updateMatrixWorld();
    projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const old = renderer.getRenderTarget(), shadows = renderer.shadowMap.needsUpdate;
    renderer.shadowMap.needsUpdate = false;
    renderer.setRenderTarget(mirror);
    renderer.render(scene, camera);
    renderer.setRenderTarget(old);
    renderer.shadowMap.needsUpdate = shadows;
  };
}
