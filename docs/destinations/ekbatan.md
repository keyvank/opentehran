# Ekbatan · شهرک اکباتان

The pack has 27 bilingual stops. The **Ekbatan** guide entry starts in
Phase 1's A4 court, looking across the pools at the three-step skyline.
Try sunset for the contrast between the concrete bands and the lit windows.

## Walks

- **A4 to the neighbourhood bazaars.** Leave the A4 garden to the east,
  cross the service lane, then enter Bazaar 8 through its middle opening.
  Follow the covered aisles north via 9 and 10 to Bazaar 11. Turn west for
  the B4 courts. The passages beneath the diagonal links run through the
  housing, between the gardens.
- **The southern courts.** Walk south from Bazaar 7 past Bazaar 6, 5,
  Besat Mosque and 4. Turn west for A2's water garden or head east for
  the basketball court at A3. Between the two groups of housing, try the
  pitches at Dastgerdi (PAS) and Rah Ahan (Ekbatan Stadium).
- **Metro to Mega Mall.** Exit Shahrak-e Ekbatan on Line 4. Walk south
  under the marker, cross the access lane, turn east below the barrel roof
  and pass HyperMe. Circle the fountain; the cinema is east, the café
  gallery south. Walk north between the kiosks and the shops to emerge
  beneath the two forked columns. For the reverse view, choose **Mega Mall**.
- **Phase 2.** Look for the tree-lined path between the odd and even
  numbered blocks. Follow the northern section south from Pasargad towards
  Blocks 7 and 9. On the southern section, walk from Block 11 past 13 to
  Kowsar Bazaar, west of Saremi Boulevard.

## Geography and interpretation

- Placement follows the repository's local extract: OpenStreetMap
  contributors ([ODbL](https://www.openstreetmap.org/copyright)) and
  imagery-derived building outlines in `data/scene.pack` and `detail.pack`,
  served as `/api/scene/{u}/{v}?buildings=2`. Axes were measured from
  the mapped wings, roads and courts. `data/search.gz`, `web/assets/metro.json`
  and `web/assets/shop-signs.json` supplied names, phase and block labels,
  market locations, selected shops and the station exit. Elevations use
  `web/assets/terrain.bin` through the shared sampler and ground draper.
- The [Ekbatan overview](https://en.wikipedia.org/wiki/Ekbatan#Phases)
  describes the 5/9/12-storey steps and the different angled twelve-storey
  duplex blocks in Phase 2. Visual references:
  [Ekbatan 1397](https://commons.wikimedia.org/wiki/File:Ekbatan_1397_Tehran_(6).jpg),
  [winter skyline](https://commons.wikimedia.org/wiki/File:Tehran%27s_Ekbatan_Town_in_snow.jpg),
  [Mega Mall exterior](https://en.wikipedia.org/wiki/File:Ekbatan_Mega_Mall.jpg).
  Geometry, facade artwork and signs are generated locally; the reference
  photos are not bundled or fetched by the game.
- The model covers eight stepped blocks in Phase 1 and Blocks 1–17 in
  Phase 2. The 35 planted or recreation courts, terraces, commercial
  passages, mosque, stands, tenant arrangement and entrance locations are
  approximations for walking, not a survey or a current retail directory.
  Private apartments, upper storeys and shop windows are scenery.
  Columns and principal solids block movement; small furniture, vegetation
  and nets are decorative.

## Checks

Node checks against locally served packets covered the 27 arrival
positions, remaining generic lots, housing and retail solids, sampled road
widths and 35 walking-route segments. A Three.js geometry check with a
stub canvas exercised lazy loading, finite vertex data, culling and
departure. These checks do not cover the integrated browser renderer,
traffic or parked vehicles.
