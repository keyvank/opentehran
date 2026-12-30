# IKCO Samand LX — driver’s view

The model represents a **left-hand-drive LX with beige trim, the four-spoke
airbag wheel, rotary heater controls and a Crouse instrument panel**. Samands
were built with several combinations of wheel, instrument panel and heater
controls. The Iranian-market cabin and instrument photographs below take
precedence over the export pictures.

## Photographs studied

- [Bama, Samand LX EF7](https://bama.ir/car-reviews/samand/lx-specs-1111-ef7cng) —
  [cabin photograph](https://cdn-sth1.bama.ir/uploads/BamaImages/Research/49fd1788-e79f-4e4b-8773-eacee4272dc1/research_49fd1788-e79f-4e4b-8773-eacee4272dc1.jpg).
  Main reference for the padded wheel and horse-head shield, continuous
  brow, walnut-effect belt, door switches, clock and centre stack.
- [Khodrobank, سمند LX سال](https://www.khodrobank.com/cars/ایران-خودرو/51/سمند-LX-سال) —
  [Crouse cluster](https://cdn.khodrobank.com/Gallery/41175_Peugeot-206sd-vs-Samand-30.jpg).
  The silver scales read 0–80 × 100 rpm on the left and 0–220 km/h on the
  right. The fuel and coolant hands sit lower and outboard. The odometer
  sits beneath the speedometer, with the reset pin to its right.
- Khodrobank — [switch row and clock](https://cdn.khodrobank.com/Gallery/41748_Peugeot-206sd-vs-Samand-33.jpg),
  [coded voice alarm](https://cdn.khodrobank.com/Gallery/80335_18430_Peugeot-206sd-vs-Samand-31.jpg)
  and [overhead console](https://cdn.khodrobank.com/Gallery/68457_76434_Peugeot-206sd-vs-Samand-29.jpg).
  The switch photograph shows the alternative slider heater; the model
  follows Bama’s three rotary controls below that row.
- [Drom, Samand catalogue](https://www.drom.ru/catalog/iran_khodro/samand/g_200301_6179/) —
  [driver’s side](https://s.auto.drom.ru/i24198/c/photos/fullsize/iran_khodro/samand/iran_khodro_samand_565733.jpg)
  and [passenger side](https://s.auto.drom.ru/i24198/c/photos/fullsize/iran_khodro/samand/iran_khodro_samand_565735.jpg).
  Secondary references for the lens recess, demister vents, pillar angle,
  glovebox, door pull and transmission tunnel. These trims have different
  steering wheels and clusters.

The meshes, grain tiles, dial artwork, iconography and simulated displays
are generated locally. No reference photograph is shipped or fetched at
runtime. Dimensions and light levels are visual estimates.

## Integration

`web/cockpits/samand.js` exports `cockpit()`. Its group converts the model’s
millimetres to metres with the driver’s eye at the origin. `update` moves
the steering wheel, main needles and five-speed gear lever, and adjusts
the brake telltale and panel lighting. Fuel and temperature show typical
running levels. The rounded rear-view mesh has normalised UVs for the
host’s mirrored render target. The windscreen opening is clear.
