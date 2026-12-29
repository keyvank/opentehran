import * as T from './vendor/three.module.min.js';
import { graphic, mats } from './scenery.js';
import { $ } from './hud.js';

const modes = {
  day: [0xffedd4, 2.38, 0xcfe8ff, 1.66, 0xe2e1de, 1.13, 1.34, 2.96],
  sunset: [0xffb16e, 1.75, 0xffdbdb, 1.08, 0xe8b898, 0.87, 1.15, 1.7],
  night: [0xb0cbff, 0.43, 0x899fdb, 0.59, 0x1a243a, 0.86, 0.75, 2.5],
};

// Keep a small filtered version for glossy paint and glass. The full panorama
// is only needed by the background and the planar fountain reflection.
export async function daylight(game) {
  const { scene, sun, hemi, mountains } = game,
    loader = new T.TextureLoader();
  const skies = {};
  await Promise.all(
    Object.keys(modes).map(async (key) => {
      const [sky, street] = await Promise.all([
        loader.loadAsync(`/assets/sky/${key}.webp`),
        loader.loadAsync(`/assets/sky/street-${key}.webp`),
      ]);
      sky.colorSpace = street.colorSpace = T.SRGBColorSpace;
      const env = graphic(512, 256, (c, w, h) => c.drawImage(sky.image, 0, 0, w, h));
      sky.mapping = env.mapping = street.mapping = T.EquirectangularReflectionMapping;
      skies[key] = [sky, env, street];
    }),
  );
  const headlight = new T.SpotLight(0xffedcf, 0, 55, 0.51, 0.66, 1.45);
  scene.add(headlight, headlight.target);
  // Vehicles sit below the roofline. Use the panorama captured at car-window
  // height instead of reflecting bright open sky all the way to the sills.
  game.vehicleFinish = body => {
    body.traverse(child => {
      if (!child.isMesh) return;
      for (const mat of Array.isArray(child.material) ? child.material : [child.material]) {
        if (mat?.isMeshStandardMaterial) mat.envMap = skies[key][2];
      }
    });
  };
  // Give individual windows an emission mask, leaving frames and stucco dark.
  for (let i = 0; i < 4; i++) {
    const m = mats['wall' + i];
    m.emissiveMap = graphic(512, 512, (c) => {
      c.fillStyle = '#000';
      c.fillRect(0, 0, 512, 512);
      for (let j = 0; j < 16; j++) {
        if ((j * 13 + i * 5) % 17 > 7) continue;
        const x = (j % 4) * 128,
          y = (j >> 2) * 128,
          w = [86, 100, 66, 120][i];
        c.fillStyle = (j + i) % 3 ? '#ffc282' : '#bde6ff';
        for (const offset of [64 - w / 2 + 5, 68]) {
          c.fillRect(x + offset, y + 24, w / 2 - 8, 11);
          c.fillRect(x + offset, y + 40, w / 2 - 8, i === 0 || i === 3 ? 45 : 27);
        }
      }
    });
    m.emissive.set(0xffffff);
    m.needsUpdate = true;
  }
  let key = 'day';
  try {
    const saved = localStorage.getItem('tehran.sky');
    if (Object.hasOwn(modes, saved)) key = saved;
  } catch {}
  function apply() {
    const [sunColor, , skyColor, , , intensity, reflection, rotation] = modes[key];
    [scene.background, scene.environment] = skies[key];
    scene.backgroundIntensity = intensity;
    scene.environmentIntensity = reflection;
    scene.environmentRotation.y = scene.backgroundRotation.y = rotation;
    const night = key === 'night',
      dusk = key === 'sunset';
    mountains.material.color.setHex(night ? 0x2a3656 : dusk ? 0xf9bd94 : 0xffffff);
    sun.color.setHex(sunColor);
    hemi.color.setHex(skyColor);
    hemi.groundColor.setHex(night ? 0x84718d : 0xe5c2a8);
    for (let i = 0; i < 4; i++) mats['wall' + i].emissiveIntensity = night ? 0.9 : dusk ? 0.23 : 0;
    mats.laneFlats.emissiveIntensity = mats.laneOffices.emissiveIntensity =
      night ? 0.92 : dusk ? 0.22 : 0;
    mats.laneShop.emissiveIntensity = night ? 2.6 : dusk ? 1.1 : 0.35;
    mats.light.color.setHex(night ? 0xffdda2 : 0xd9d3c4);
    mats.lampPool.opacity = night ? 0.29 : dusk ? 0.09 : 0;
    mats.lampPool.visible = night || dusk;
    game.streets.district.pool.material.emissiveIntensity = night ? 1.65 : 0.23;
    game.streets.district.pool.material.envMapIntensity = night ? 0.14 : dusk ? 0.64 : 1.16;
    game.streets.district.pool.material.envMap = skies[key][2];
    for (const car of game.fleet?.values() || []) {
      game.vehicleFinish(car.body);
      if (car.lights.envMap)
        car.lights.envMapIntensity = game.streets.district.pool.material.envMapIntensity;
    }
    scene.userData.sky = key;
    game.shadowPoint = null;
    game.dirty = true;
    const button = $('sky');
    button.textContent = night ? '☾' : dusk ? '◒' : '☀';
    button.title = `${key} · Change time of day (N)`;
    button.ariaLabel = button.title;
  }
  apply();
  $('sky').onclick = () => {
    key = { day: 'sunset', sunset: 'night', night: 'day' }[key];
    try {
      localStorage.setItem('tehran.sky', key);
    } catch {}
    apply();
    game.toast({ day: 'Day · روز', sunset: 'Sunset · غروب', night: 'Night · شب' }[key]);
  };
  return (floor, tunnel) => {
    const [, direct, , ambient, fog] = modes[key];
    scene.fog.color.setHex(tunnel ? 0x50443c : fog);
    sun.intensity = tunnel ? 0.26 : direct;
    hemi.intensity = tunnel ? 1.52 : ambient;
    headlight.intensity = game.drive && (tunnel || key !== 'day') ? 185 : 0;
    if (headlight.intensity) {
      const { x, z, heading: h } = game;
      headlight.position.set(x + Math.sin(h) * 2, floor + 0.82, z - Math.cos(h) * 2);
      headlight.target.position.set(x + Math.sin(h) * 18, floor - 0.35, z - Math.cos(h) * 18);
    }
  };
}
