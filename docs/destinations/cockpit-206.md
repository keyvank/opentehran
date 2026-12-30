# Peugeot 206 · Iranian hatchback

The reference car is the Iran Khodro **تیپ ۲ (Type 2)** five-door with left-hand drive, five-speed manual transmission, the white Crouse instrument faces and the patterned light centre fascia. Iranian 206s have several instrument and switch layouts. This one has the three manual HVAC controls and the IKCO single-DIN radio.

## Photo references

- Khodrobank [Type 2 gallery](https://www.khodrobank.com/cars/پژو/58/پژو-206-تیپ-2): [straight-on cockpit](https://cdn.khodrobank.com/Gallery/19065_97481_Peugeot-206-Type5-vs-Type2-7.jpg) for the airbag pad, centre display, paired registers, handles and shelf; [instrument close-up](https://cdn.khodrobank.com/Gallery/71772_68327_Peugeot-206-Type5-vs-Type2-5.jpg) for the scalloped dials, red pointers, upper odometer, 0–7 tachometer and 10–210 speed scale.
- Same car: [manual air controls and fascia pattern](https://cdn.khodrobank.com/Gallery/31921_21613_Peugeot-206-Type5-vs-Type2-11.jpg), [shift pattern and gaiter](https://cdn.khodrobank.com/Gallery/26921_52333_Peugeot-206-Type5-vs-Type2-8.jpg), [visors and reading light](https://cdn.khodrobank.com/Gallery/57343_37904_Peugeot-206-Type5-vs-Type2-6.jpg).
- Khodrobank [Type 5 gallery](https://www.khodrobank.com/cars/پژو/153/پژو-206-تیپ-5): [driver's view](https://cdn.khodrobank.com/Gallery/57159_Peugeot-206-vs-Tiba-2-31.jpg), [open door](https://cdn.khodrobank.com/Gallery/54021_Peugeot-206-vs-Tiba-2-34.jpg) and [roof and mirror](https://cdn.khodrobank.com/Gallery/72434_68744_Peugeot-206-vs-Tiba-2-2.jpg). Secondary references for the common mouldings, stalks, steering wheel and depth of the hoods. That trim's dark gauges and digital HVAC differ.
- Wikimedia Commons [206 instrument cluster](https://commons.wikimedia.org/wiki/File:Kom_ins_206.JPG) and [oblique LHD dashboard](https://commons.wikimedia.org/wiki/File:2006Peugeot206SWUrbanInterieurAvant.jpg) for bezel depth, vents and shell cross-sections.

The photographs were visual references only. The lofts, emblem, instrument artwork, legends and material textures are generated locally in the `web/cockpits/206*.js` modules.

## Integration

`cockpit()` builds a separate overlay group synchronously. Internal dimensions are millimetres, scaled once at the root for metre-based placement. The eye is at the origin looking down −Z. `update` drives the wheel (14:1), speed and RPM pointers, brake pedal, gear lever, odometer, clock and lighting. Fuel and coolant are fixed readings; time and ambient temperature are illustrative per sky preset. `mirror` is the rounded central rearview glass, with standard UVs over its 224 × 60 mm face, ready for the driving camera's texture. The side glass uses environment reflections.
