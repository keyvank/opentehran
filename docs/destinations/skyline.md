# Chitgar skyline · برج‌های چیتگر

`skyline` covers individual plots north and west of the lake in District 22.
The 14 guide stops use the local search pins, with separate street-level
viewpoints. From west to east:

- **Kharazi Town / Shahid Kharrazi Residential Complex** — two views of
  the 32 A and B blocks. The A towers splay between the wider B slabs.
- **Chitgar Town** — Almas (B1), B3 and the four G towers. The folded
  wings and their narrow waists leave the intervening courts open.
- **Tritium Twin Towers**, **Setareh Gharb Tower** and **Persian Gulf
  Shopping Center** — the diagonal tower pair, the star over the portico
  and the long furniture arcade at Sayyad Shirazi.
- **Tamas Tower**, **Rose Mall** and **Trita Hospital** — electronics
  displays, a rotating rose above the Nahavand Boulevard entrance and
  the hospital’s blue stair shaft. Look for the changes in the room lights
  and backlit bilingual signs at sunset and night.

## References and limits

- The local OpenStreetMap extract (`data/search.gz`, `data/scene.pack`,
  served as `/api/scene/{u}/{v}?buildings=2`) supplies names, block IDs,
  street alignments and dimensions. [Kharrazi](https://www.openstreetmap.org/#map=17/35.7556/51.1618),
  [Chitgar Town](https://www.openstreetmap.org/#map=17/35.7557/51.1787),
  [Sayyad Shirazi](https://www.openstreetmap.org/#map=17/35.7542/51.2012)
  and [Rose Mall / Trita](https://www.openstreetmap.org/#map=17/35.7577/51.2226)
  are useful map references. Attribution: © OpenStreetMap contributors.
- The plan follows 46 mapped roof outlines and reshapes one supplemental
  frontage at Tamas to leave room for a canopy walk. Roof replacement
  matches the packet vertex mean and count. Heights are packet estimates;
  floor counts, materials, entrance locations, signs, shutters, lighting,
  ornament and the kinetic flower are original interpretations. These are
  exterior models; the hospital signs are scenery, not wayfinding advice.
- `web/assets/terrain.bin` supplies the grade. Floors stay level above
  stepped plinths; the entrance paving follows the terrain. The existing
  `web/assets/chitgar.json` distant towers and `web/chitgar-shore.js`
  determine the handoff for Rose Mall, Trita and Setareh Gharb. The area
  bounds include large gaps; the street layer retains the intervening lots.

## Checks

Run `node --check` on the two modules. Compare the plan against the local
scene packets, including the surrounding street cells: 47 roof matches;
check both pedestrian and vehicle clearance on road centrelines. Use
`view([x,z])` rather than the POI centre for arrival checks. Useful visual
checks are the two Kharrazi courts, the G4 waist, Almas across the road,
the furniture windows, Rose Mall at night and the Trita entrance. Moving
away from the rose should stop animation requests.
