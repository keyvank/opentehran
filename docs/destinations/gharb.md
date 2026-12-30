# Shahrak-e Gharb · شهرک غرب (Qods Town)

`gharb` covers three clusters in District 2: the commercial strip west of
San’at, the paired housing slabs along Hormozan, and the Iran Zamin parks
and shopping arcades. The Milad Noor entry upgrades the existing pin. It
frames the folded mirror wall from across the boulevard; walk in below the
gold lettering and turn right for Zhovan. Golestan’s corner entrance leads
to two perpendicular shopping galleries. Platin has a walkable outer
arcade and a deeper food terrace on its south side.

## Survey and references

- Local OpenStreetMap extract (`data/search.gz`, `data/scene.pack`, 384 m
  packets) for positions, names, street tangents, turns, service lanes,
  footprints, the Fadak sports plots and Koodak’s rectangular pool and
  circular walk. The 15 pins use the project’s east/south metre grid.
  The playground is a sub-location on the mapped circle, rather than a
  separately named OSM venue. Existing square, station and hospital
  approaches are outside the replacement footprints.
- [Shahrak-e Gharb](https://en.wikipedia.org/wiki/Shahrak-e_Gharb) for
  neighbourhood names and development context. The following Wikimedia
  Commons photographs informed the original 3D geometry; no photographs
  are copied into the destination.
- [Milad Noor from Milad Tower](https://commons.wikimedia.org/wiki/File:مجتمع_تجاری_میلاد_نور_از_برج_میلاد_-_panoramio.jpg):
  green mirror wall, high ribbon glazing, roof shade and gold Persian name.
  [View from Milad Noor](https://commons.wikimedia.org/wiki/File:Shahrak_Gharb_from_Milad_Noor.JPG):
  central mosque’s overlapping white vaults and twin minarets.
- [Golestan](https://commons.wikimedia.org/wiki/File:Golestan_Shopping_Center_%28Shahrak-e_Gharb%29.jpg):
  low brick L, courtyard loggias and green rooflights.
  [Platin](https://commons.wikimedia.org/wiki/File:Platin_Shopping_Center.jpg):
  irregular reflective panels, sweeping ribs and recessed shopfronts.
- [Hormozan Street](https://commons.wikimedia.org/wiki/File:Hormozan_street,_Shahrake_Gharb.jpg)
  and [the tower groups](https://commons.wikimedia.org/wiki/File:Shahrah-e_Gharb_district,_Tehran_IMG_0338.JPG):
  pale structural grids, recessed reddish panels, solid end walls and
  staggered heights.

## Interpretation and checks

These are exterior studies with selected pedestrian interiors, not measured
floor plans. Heights, glazing modules, store displays, entrance widths and
the placement of equipment, lights, trees, water jets and miniature boats
are illustrative. The mosque and apartments are exterior visits. The sports
areas and play equipment are scenery, not ride physics. Low furniture,
plantings and rail details do not all have individual collisions.

Lot matching is limited to 22 vertex means, including two thin duplicate
building skirts and two small courtyard infills. Terrain-draped paving and
level superstructures use the shared height field. Checks use Node syntax
validation, scene packets and terrain data: pin uniqueness and camera
clearance, sampled street and path widths, mesh indices, world bounds and
unloading after leaving the neighbourhood.
