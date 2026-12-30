// Metres, seconds and radians. The control response and steering lock are
// speed-sensitive; the wheelbase comes from the actual rendered axles.
const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
const ratios = [3.45, 1.94, 1.34, 1.03, 0.79];
export class Drivetrain {
  constructor() { this.reset(); }
  reset() {
    this.throttle = this.steer = this.shift = this.brake = this.roll = this.dive = 0;
    this.gear = 1;
    this.rpm = 850;
  }
  step(game, dt, pedal, turn, stop, grade) {
    const { car, speed } = game;
    const v = Math.abs(speed);
    const direction = Math.sign(speed);
    const ease = (rate) => 1 - Math.exp(-dt * rate);
    const axle = car.axles ? car.axles[1] - car.axles[0] : 2.65;
    const limit = 0.535 / (1 + (v / 7.6) ** 2);
    this.steer += (turn * limit - this.steer) * ease(turn ? 6.3 : 10);
    if (Math.abs(this.steer) < 0.0001) this.steer = 0;
    const yawRate = clamp(speed * Math.tan(this.steer) / axle, -1.32, 1.32);
    game.heading += yawRate * dt;
    this.roll += (clamp(speed * yawRate * 0.005, -0.045, 0.045) - this.roll) * ease(5);

    // Let the opposite pedal brake to a complete stop before changing direction.
    const brake = stop || (pedal && speed * pedal < 0);
    this.brake += ((brake ? 1 : 0) - this.brake) * ease(brake ? 15 : 10);
    this.throttle += ((pedal && !brake ? 1 : 0) - this.throttle) * ease(pedal ? 7 : 12);
    let gear = this.gear;
    const rev = n => v * (n < 0 ? 3.28 : ratios[n - 1]) * 4.05 * 60 / (Math.PI * 2 * car.R);
    if (speed < 0 || (!speed && pedal < 0)) gear = -1;
    else if (gear < 1 || v < 1) gear = 1;
    else if (gear < 5 && rev(gear) > 5000 && !this.shift) gear++;
    else if (gear > 1 && rev(gear) < 1850 && !this.shift) gear--;
    if (gear !== this.gear) this.shift = 0.2;
    this.gear = gear;
    this.shift = Math.max(0, this.shift - dt);
    const rpm = Math.max(850 + 640 * this.throttle, rev(gear));
    this.rpm += (Math.min(6700, rpm) - this.rpm) * ease(9);

    const torque = gear < 0 ? 0.65 : [1, 0.81, 0.6, 0.45, 0.34][gear - 1];
    const thrust = !brake && !this.shift ? pedal * car.accel * this.throttle * torque : 0;
    const drag = 0.19 + 0.00072 * v * v + (!pedal ? 0.43 : 0) + Math.abs(yawRate) * 0.26;
    const hill = clamp(grade, -0.18, 0.18) * 9.81;
    const acceleration = thrust - (v > 0.4 || thrust ? hill : 0);
    const next = speed + acceleration * dt;
    const loss = (drag + this.brake * (stop ? 11.6 : 8.3)) * dt;
    const cap = car.id === 'minibus' ? 31 : car.id === 'pride' ? 44 : 48;
    game.speed = brake && next * direction <= 0 ? 0 :
      clamp(Math.sign(next) * Math.max(0, Math.abs(next) - loss), -10.5, cap);
    this.dive += (clamp((game.speed - speed) / dt * 0.003, -0.035, 0.018) - this.dive) * ease(6.7);
    car.lights.emissiveIntensity = brake ? 3.2 : game.scene.userData.sky === 'night' ? 0.95 : 0.34;
    for (const wheel of car.wheels) {
      wheel.rotation.x -= game.speed * dt / car.R;
      if (car.axles && wheel.position.z < 0) {
        wheel.rotation.order = 'YXZ';
        wheel.rotation.y = -this.steer;
      }
    }
    if (turn || pedal || this.brake > 0.01 || this.steer || speed !== game.speed ||
      Math.abs(this.rpm - rpm) > 12 || Math.abs(this.dive) > 0.0001) game.dirty = true;
  }
}
