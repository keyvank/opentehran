# Book Garden discovery walk · گردش علمی باغ کتاب

The five stops form a playable outdoor exhibition east of the existing
Tehran Book Garden arrival. Follow the gold-edged walk along the south
façade. The round footprint plates work on foot, without a separate button.

1. **Flight of the Paper Cranes** — circle the open folio and look up at
   the moving flock.
2. **Sarvestan Reading Terrace** — browse the jacket displays. Step onto
   the red plate to turn a page of *From Abbasabad to the Sea*. Stay on
   it for the next spread. The bilingual picture book reads right to left.
3. **Children’s Science Garden · Wind City** — walk across the three plates.
   Each speeds up a rotor and lights one part of miniature Tehran for ten
   seconds. Find Azadi Tower and Milad Tower.
4. **Teen Science Garden · Orca Gallery** — cross the walk and stand on
   the turquoise plate. A scan reveals the animal around the skeleton.
5. **Book Garden Pendulum Wave** — step on the violet plate to release the
   thirteen weights together. The lengths give 16 through 28 small-angle
   oscillations in 58 seconds, so the wave separates and reforms.

## References and limits

- `data/search.gz` and `data/scene.pack` (© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)):
  Book Garden, first entrance `[2918,-5749]`, walks, planting, roads and
  neighbours. The in-game hall in `web/sites.js` and `web/sights.js` has
  a different orientation and a shorter footprint than the mapped complex.
  The exhibition fits that model, south of the windows, with an open aisle
  to the mapped entrance. No lot replacement. Heights use `web/terrain.js`.
- The venue's [children’s science programme](https://bagheketab.com/places/ID/120/باغ-علم-کودک)
  includes the story of the city. Its [teen programme](https://bagheketab.com/places/ID/121/باغ-علم-نوجوان)
  and [photograph and account of the printed orca skeleton](https://bagheketab.com/content/7-نکته-درباره-نهنگ-قاتل-مهمان-عظیمالجثه-باغ-کتاب)
  informed the open trusses, lamps, display ropes and skeleton.
- The [crane installation in Block C](https://bagheketab.com/content/درناهای-باغ-کتاب-نمادی-از-امید-و-صلح)
  inspired the paper mobiles. The venue's photographs of
  [Sarvestan](https://bagheketab.com/Portals/0/Images/places/_TLB2638.JPG)
  and [children’s books](https://bagheketab.com/Portals/0/Images/places/4S8A0413.JPG)
  informed the yellow floor, white shelving and face-out tiers.

The real programmes and displays are indoors. The outdoor arrangement,
sculptures, booklet, illustrations, city model, pendulums and scan are
original game interpretations. The skeleton and energy displays are
illustrative, not measured anatomical or engineering models. All lettering,
art and geometry are generated locally.

## Checks

Checked syntax, names, bounds, geometry attributes and indices, and
day/sunset/night updates in Node with Three.js, local terrain and a canvas
stub. Checked the five views with a software projection. A half-metre
walkability search from the existing arrival reached each camera, all six
plates and the mapped entrance with retained street lots in place. Sampled
street-packet widths against vehicle collision; the nearest vehicle lane
is over 21 m beyond the bounds.
