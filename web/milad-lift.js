import { $, point } from './hud.js';
import { axis, milad, towerLocal, towerWorld, cabin, deckHeight, inCabin, insideBlocked, miladPlaces } from './milad-plan.js';
import { interior } from './milad-interior.js';
import { miladPanorama } from './milad-view.js';

const travel = 13, doorTime = 1.15;
const ease = t => t * t * (3 - 2 * t);

export class MiladLift {
  constructor(game) {
    this.game = game;
    this.panorama = miladPanorama(game);
    this.reset();
    $('liftAction').onclick = () => this.action();
  }
  reset() {
    this.top = this.moving = false;
    this.time = this.rise = 0;
    this.open = 1;
    $('liftPanel').hidden = true;
  }
  get local() {
    return towerLocal(this.game.x, this.game.z);
  }
  get active() {
    const g = this.game;
    return !g.drive && !g.metro.inside && !g.deck && Math.hypot(g.x - milad[0], g.z - milad[1]) < 40;
  }
  get label() {
    if (this.moving) return 'Milad · Elevator';
    if (this.top) return 'Milad · Observation deck';
    if (this.active) return 'Milad · Lobby';
  }
  get step() {
    const g = this.game;
    if (g.drive || g.deck || g.metro.inside) return;
    const [u, v] = this.local;
    if (inCabin(u, v)) return 'ride';
    if (this.active) {
      if (Math.abs(u) < 4 && v >= -28 && v < cabin.door + 0.3) return 'board';
      return 'approach';
    }
    if (Math.abs(u) < 15 && v < -36 && v > -109) return v < -55 ? 'entrance' : 'lobby';
    if (Math.hypot(g.x + 2180, g.z + 4678) < 7) return 'entrance';
  }
  blocked(x, z) {
    return insideBlocked(...towerLocal(x, z), this.top);
  }
  action() {
    const g = this.game;
    const step = this.step;
    if (!step) return false;
    if (this.moving || g.loading) return true;
    if (step === 'entrance') {
      g.jump(point(miladPlaces[3]));
      return true;
    }
    if (step !== 'ride') {
      // The guided path is also usable on screens without strafing controls.
      [g.x, g.z] = towerWorld(0, step === 'board' ? -13.91 : this.top ? -19.2 : -25.5);
      g.heading = axis + Math.PI;
      g.pitch = 0;
      g.followSurface();
    } else {
      [g.x, g.z] = towerWorld(0, -13.74);
      this.moving = true;
      this.time = 0;
      this.turn = Math.atan2(Math.sin(g.heading - axis), Math.cos(g.heading - axis));
      g.pitch = -0.07;
    }
    g.speed = g.yaw = 0;
    g.keys.clear();
    g.dirty = true;
    return true;
  }
  advance(dt) {
    if (!this.moving) return;
    const g = this.game;
    this.time += dt;
    const t = this.time - doorTime;
    if (t <= 0) {
      this.open = 1 - ease(this.time / doorTime);
      g.heading = axis + this.turn * this.open;
    } else if (t < travel) {
      this.open = 0;
      const f = ease(t / travel);
      this.rise = deckHeight * (this.top ? 1 - f : f);
    } else {
      this.rise = this.top ? 0 : deckHeight;
      this.open = ease(Math.min(1, (t - travel) / doorTime));
      if (this.open === 1) {
        this.moving = false;
        this.top = !this.top;
        g.heading = axis;
        g.pitch = this.top ? -0.205 : 0;
        g.keys.clear();
      }
    }
    g.dirty = true;
  }
  hud() {
    const step = this.step;
    $('liftPanel').hidden = !step;
    if (!step) return;
    const button = $('liftAction');
    button.hidden = this.moving;
    const riding = this.time > doorTime && this.time < doorTime + travel;
    $('liftTitle').textContent = this.moving ? `Milad Tower  ${this.top ? '↓' : '↑'}  ${Math.round(this.rise)} m`
      : this.top ? 'Observation deck · 280 m' : 'Milad Tower · برج میلاد';
    $('liftStatus').textContent = this.moving ?
      (riding ? 'Glass elevator · Look around' : this.time < doorTime ? 'Doors closing' : 'Doors opening')
      : step === 'ride' ? 'Walk out or select a floor' : this.top ? 'Walk the panoramic gallery' :
        this.active ? 'Follow the teal path into the elevator' : 'Visit the observation deck';
    button.textContent = {
      entrance: 'Go to entrance · X', lobby: 'Enter lobby · X',
      approach: 'Go to elevator · X', board: 'Enter elevator · X',
      ride: this.top ? '↓ Lobby · X' : '↑ Go up to 280 m · X',
    }[step];
    if (this.moving) $('liftProgress').value = this.rise;
    $('liftProgress').hidden = !this.moving;
  }
  draw() {
    const g = this.game;
    const near = Math.hypot(g.x - milad[0], g.z - milad[1]) < 124;
    if (near && !this.render) this.render = interior(g.scene);
    this.render?.(near, this.rise, this.open, this.moving ? (this.top ? '↓' : '↑') : '');
    this.panorama(this.rise, near);
  }
}
