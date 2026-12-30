import * as T from '../vendor/three.module.min.js';

export const supportsCabin = id => id === '206' || id === 'pride' || id === 'samand';

// Draw a centimetre-scale cabin with its own depth range. The road and the
// dashboard share the same eye, projection and look direction, even on hills.
export class DriverView {
  constructor(game) {
    this.game = game;
    this.models = new Map();
    this.scene = new T.Scene();
    this.fill = new T.HemisphereLight(0xfffcf5, 0xd7cac0, 2);
    this.key = new T.DirectionalLight(0xffefd7, 1.6);
    this.key.position.set(-4, 6, -3);
    this.scene.add(this.fill, this.key);
    this.camera = new T.PerspectiveCamera(64, 1, 0.012, 6);
    this.rear = new T.PerspectiveCamera(25, 3.75, 0.4, 1500);
  }
  get active() {
    const g = this.game;
    return g.drive && g.cameraMode === 3 && supportsCabin(g.car.id);
  }
  load(id) {
    if (!supportsCabin(id) || this.models.has(id)) return;
    this.models.set(id, null);
    import(`./${id}.js`).then(module => {
      const cabin = module.cockpit();
      this.models.set(id, cabin);
      cabin.root.visible = false;
      this.scene.add(cabin.root);
      this.game.dirty = true;
    }).catch(err => {
      this.models.delete(id);
      console.warn('Driver view unavailable', err);
      if (this.active && this.game.car.id === id) {
        this.game.cameraMode = 0;
        this.game.dirty = true;
        this.game.toast('Cockpit could not load · try again');
      }
    });
  }
  reflect(mirror, time) {
    const g = this.game;
    if (!this.target) {
      this.target = new T.WebGLRenderTarget(360, 96, { generateMipmaps: false });
      this.target.texture.repeat.x = -1;
      this.target.texture.offset.x = 1;
    }
    if (mirror.material.map !== this.target.texture) {
      mirror.material.map = this.target.texture;
      mirror.material.color.setHex(0xffffff);
      mirror.material.needsUpdate = true;
      this.lastRear = null;
    }
    if (time - (this.lastRear ?? -1) < (g.software ? 450 : 100)) return;
    this.lastRear = time;
    this.rear.position.copy(g.camera.position);
    this.rear.rotation.set(-0.055 - this.slope, -g.heading + Math.PI, 0, 'YXZ');
    const prior = g.renderer.getRenderTarget();
    g.renderer.setRenderTarget(this.target);
    g.renderer.render(g.scene, this.rear);
    g.renderer.setRenderTarget(prior);
  }
  draw(time) {
    const g = this.game;
    const cabin = this.models.get(g.car.id);
    if (!cabin) {
      this.load(g.car.id);
      return;
    }
    if (this.current !== cabin) {
      if (this.current) this.current.root.visible = false;
      this.current = cabin;
      cabin.root.visible = true;
    }
    const { renderer, power } = g;
    const sky = g.scene.userData.sky;
    this.scene.environment = g.scene.environment;
    this.scene.environmentIntensity = sky === 'night' ? 0.33 : 0.77;
    this.fill.intensity = sky === 'day' ? 2 : sky === 'sunset' ? 1.17 : 0.35;
    this.key.intensity = sky === 'day' ? 1.6 : sky === 'sunset' ? 0.94 : 0.23;
    this.key.color.setHex(sky === 'night' ? 0x94acff : sky === 'sunset' ? 0xffb16e : 0xffefd7);
    this.key.position.set(-4, 6, -3).applyAxisAngle(this.scene.up, g.heading);
    this.camera.aspect = g.camera.aspect;
    this.camera.fov = g.camera.fov;
    this.camera.updateProjectionMatrix();
    this.camera.rotation.set(g.pitch - 0.105 + power.dive, -g.yaw, power.roll, 'YXZ');
    cabin.update({ speed: Math.abs(g.speed) * 3.6, rpm: power.rpm, gear: power.gear,
      brake: power.brake > 0.08, steer: power.steer, sky, time: time * 0.001 });
    if (cabin.mirror?.material) this.reflect(cabin.mirror, time);
    const auto = renderer.autoClear;
    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(this.scene, this.camera);
    renderer.autoClear = auto;
  }
}
