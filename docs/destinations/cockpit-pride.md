# SAIPA Pride 131 SE — driver’s station

The model represents a late Iranian **پراید ۱۳۱ SE**, left-hand drive, with the X100 dashboard, two airbags and five-speed manual. The principal reference was a 1399 SE. Dimensions are estimated from photographs; the eye point and sightline under the instrument hood are tuned to the driving camera. All geometry, textures, instrument lettering, logos and light charts are drawn locally. The photographs are visual references only.

## Photographic references

- [Hamrah Mechanic, 1399 SE, listing 3760867](https://www.hamrah-mechanic.com/cars-for-sale/saipa/pride131/3760867/):
  [whole dashboard](https://ncdn.hamrah-mechanic.com/119b3fcba9994386bbea93dbde3a620f.jpg),
  [instrument face](https://ncdn.hamrah-mechanic.com/253847cc80ff4d7ea71b29c23cd69baa.jpg),
  [switch bank, speaker and fuse hatch](https://ncdn.hamrah-mechanic.com/9279fb1109db45d5a3ea9da065170d8a.jpg),
  [driver’s door](https://ncdn.hamrah-mechanic.com/f1bc6ec590334e4d813b39f8cd31f81c.jpg),
  [roof, visors and mirror](https://ncdn.hamrah-mechanic.com/be6a48f1e0ac42f0b2ccc2a2dc2907de.jpg).
- [1399 SE, listing 3733436](https://www.hamrah-mechanic.com/cars-for-sale/saipa/pride131/3733436/):
  [wheel and centre stack](https://ncdn.hamrah-mechanic.com/d177f63375bc4b90bf97b9399cd76375.jpg),
  [driver’s sightline](https://ncdn.hamrah-mechanic.com/8e40a56b1cd5481387e9058cb07aed7a.jpg),
  [column, stalks, pedals and console in profile](https://ncdn.hamrah-mechanic.com/ee3acdeba1fb4288ba86dcc6c2cb8135.jpg).
- [1397 SE, listing 3767787](https://www.hamrah-mechanic.com/cars-for-sale/saipa/pride131/3767787/):
  [open vent shutters, clock, climate controls and shift pattern](https://ncdn.hamrah-mechanic.com/05c3d84163524f898ff365791839681e.jpg),
  [recessed cluster and warning lamps](https://ncdn.hamrah-mechanic.com/3a8d890ea7a948969ba6b56457e13630.jpg).
- [Pride 131 model review](https://www.hamrah-mechanic.com/carreview/saipa/pride131/):
  [passenger-side view](https://cdn.hamrah-mechanic.com/f25d4ac688014fb5a45c735bf8d8146b.jpg) for the vent profile, dash sections and green single-DIN radio.

## Integration

`web/cockpits/pride.js` exports synchronous `cockpit()`. Add `root` directly at the origin of the metre-scale overlay scene. Its children are authored in millimetres. `mirror` is the UV-mapped glass inside the overhead bezel. Replace its material or bind the mirrored rear feed to its map. The side glass reflects the supplied environment.

`update({speed,rpm,gear,steer,brake,sky,time})` drives the two independent needles (left 0–8 × 1000 rpm, right 0–180 km/h), wheel, gear lever, warning lamp, clock and illumination. Fuel, temperature, odometer and radio are illustrative readings. The clock advances in game seconds from a preset for each lighting period.

Checked in isolated Three.js views in Chromium at 16:9 and 3:2, including the default 64° vertical field of view, down and side glances, steering and night lighting.
