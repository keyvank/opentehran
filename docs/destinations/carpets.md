# Carpet Museum of Iran · موزه فرش ایران

The **Carpet Museum of Iran** guide pin opens on the park side of the
loom façade. Follow the inlaid borders to the open doors on the right
at `[-824, -1531]`. The **Persian Carpet Gallery** faces three hangings:
Herati leaves, a Kashan-style corner-and-medallion design and a radial
Isfahan dome. Walk around either end of the angled display. On the right
is the **Four Gardens Carpet**, laid flat so you can follow the water
channels around the cypresses. On the left, the **Carpet Weaving Studio**
shows the same diamond pattern on squared paper and partway up the loom.

## References and limits

- `data/search.gz` supplies the museum pin. The local scene packets
  `/api/scene/-3/-4?buildings=2` and `/api/scene/-3/-5?buildings=2` give the
  park paths and angled museum footprint. [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
  (ODbL); see the [project credits](../../README.md#data-pipeline-and-credits).
  The existing `sites.js` / `sights.js` model occupies the west of this
  area and already suppresses the generic museum shell. The new plinth and
  crossheads fit its existing sloping blades. The broad paved court takes
  walkers around their projecting ends. There are no additional lot cuts.
- [Contemporary Architecture of Iran: Carpet Museum of Iran](https://caoi.ir/en/projects/item/38-carpet-museum.html)
  documents Abdol Aziz Farman Farmaian’s building. Exterior photos 3, 5
  and 7 in the collection informed the pale flared bays, recessed entrance
  and turquoise upper tier. Interior photos 08, 8 and 17 show the gridded
  light ceiling, dark baffles, angled displays and low carpet platforms.
  The playable hall is a compressed interpretation alongside the closed
  model, aligned with it at the end of the mapped path. The exact layout,
  garden beds, banners, lights, studio and exhibition are interpretive.
- The [V&A’s design notes on the Ardabil Carpet](https://www.vam.ac.uk/articles/the-ardabil-carpet)
  explain guard bands, medallions, corner pieces, scrollwork and variation
  between batches of dyed yarn. [Encyclopædia Iranica, *Carpets vii*](https://www.iranicaonline.org/articles/carpets-vii/)
  discusses lozenges, birds, palmettes and lattice motifs. All twelve
  drawings in `carpets-patterns.js` are original compositions. The regional
  labels describe design traditions, not provenances or a claim that the
  museum owns particular carpets. No photographs are used as assets.

Node checks used the local terrain, nearby collision lots, a 2D canvas and
Three.js ray tests. They covered all four arrivals, both park approaches,
the gallery aisles, floor case circuit and loom, plus mesh bounds, indices,
UVs and visibility. Software projections informed the camera angles;
browser review is part of central integration.
